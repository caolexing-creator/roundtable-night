import test from 'node:test'
import assert from 'node:assert/strict'
import { makeRoom, packet, processRoom, profile, AWAY_MS, GRACE_MS } from '../src/room.js'
import { OUT } from '../src/sim.js'
import { carryRoad } from '../src/carry.js'

// Exercise the public operation format on a controlled clock. Authentication
// follows a participant's token as seats shift in the waiting room.
function table(count, game = 'clock') {
  let time = 10000,
    serial = 1,
    seq = 0,
    seed = 9125
  const host = 'chair-0'
  const room = makeRoom('135790', host, time, seed, { count, game, name: '阿星', avatar: 3 })
  function request(op, token, data = {}, delta = 0) {
    time += delta
    const msg = { op, code: room.code, token, round: room.g.round, seq: ++seq, ...data }
    const seat = processRoom(
      room,
      msg,
      time,
      () => 'chair-' + serial++,
      () => ++seed,
    )
    return packet(room, seat, time, ['join', 'resume'].includes(op))
  }
  const join = (name, avatar) => request('join', undefined, { name, avatar })
  const ready = (token, value = true) => request('ready', token, { ready: value })
  const start = () => request('start', host)
  const sync = (token, delta, input = {}) => request('sync', token, { input }, delta)
  function seatAll() {
    const keys = [host]
    while (keys.length < room.count) {
      const guest = join('旅客' + keys.length, 8)
      keys.push(guest.token)
      ready(guest.token)
    }
    start()
    return keys
  }
  return { room, host, request, join, ready, start, sync, seatAll }
}

test('seating validates names, avatars and game capacity without binding them to toy appearances', () => {
  assert.deepEqual(profile({ name: ' <小&熊>\n\u202E ', avatar: 88 }, 2), { name: '小熊', avatar: 2 })
  assert.equal(profile({ name: '🐱'.repeat(13) }).name, '🐱'.repeat(12))
  assert.deepEqual(profile({ name: '\t\u0000 ', avatar: 4.5 }, 1), { name: '玩家2', avatar: 1 })
  assert.equal(table(9).room.count, 2)
  assert.equal(table(-1).room.count, 2)
  assert.equal(table(5, 'carry').room.count, 2)
  const { join, ready, request, host, start } = table(2)
  const guest = join('Nova', 8)
  assert.equal(guest.phase, 'lobby')
  assert.deepEqual(
    guest.roster.map((p) => [p.name, p.avatar]),
    [
      ['阿星', 3],
      ['Nova', 8],
    ],
  )
  assert.equal(guest.roster[0].ready, true)
  assert.equal(guest.roster[1].ready, false)
  assert.ok(guest.roster.every((p) => !('token' in p) && !('id' in p)))
  assert.throws(() => request('start', guest.token), /host/)
  assert.throws(() => start(), /waiting/)
  request('ready', guest.token, { ready: true, round: 0 })
  assert.throws(() => start(), /waiting/)
  assert.equal(ready(guest.token).ready, true)
  assert.equal(ready(guest.token, false).ready, false)
  assert.throws(() => start(), /waiting/)
  assert.equal(ready(host, false).ready, true)
  ready(guest.token)
  assert.equal(request('start', host, { round: 0 }).phase, 'lobby')
  const match = start()
  assert.equal(match.phase, 'count')
  assert.equal(match.round, 2)
  assert.equal(match.roster, undefined)
  assert.ok(match.actors.every((a) => a[3] === 0))
})

test('each capacity from two to five seats has one shared crowd, private actors and the same public action events', () => {
  for (let count = 2; count <= 5; ++count) {
    const { room, host, request, join, start, sync, seatAll } = table(count)
    assert.throws(() => start(), /waiting/)
    const keys = seatAll()
    assert.equal(room.g.players.length, count)
    assert.throws(() => join('迟到', 4), /full/)
    const first = keys.map((k) => request('resume', k))
    assert.equal(new Set(first.map((p) => p.me.id)).size, count)
    for (const [i, p] of first.entries()) {
      assert.equal(p.phase, 'count')
      assert.equal(p.capacity, count)
      assert.equal(p.alive, count)
      assert.equal(p.seats, count)
      assert.equal(p.token, keys[i])
      assert.equal(p.roster, undefined)
      assert.equal(p.results, undefined)
      assert.equal(p.other, null)
      assert.ok(p.actors.length === 40 && p.actors.every((a) => a[3] === 0))
      assert.deepEqual(p.actors, first[0].actors)
      assert.ok(!('players' in p) && !('seed' in p))
    }
    for (let i = 0; i < 12; ++i) sync(host, 300)
    for (const [i, key] of keys.entries()) sync(key, 0, { roll: 1, face: i })
    sync(host, 100, { roll: 1 })
    const all = keys.map((key) => request('resume', key))
    for (const p of all) {
      assert.equal(p.phase, 'live')
      assert.equal(p.me.charges, 1)
      assert.equal(p.events.filter((e) => e.type === 'roll').length, count)
      assert.deepEqual(p.actors, all[0].actors)
    }
  }
})

test('leaving or timing out in a lobby frees the right seat and preserves other guests’ tokens', () => {
  const { host, join, request, ready, sync, start } = table(3)
  const a = join('A', 2),
    b = join('B', 6)
  ready(b.token)
  assert.deepEqual(request('leave', a.token), { left: true })
  const moved = request('resume', b.token)
  assert.equal(moved.seat, 1)
  assert.ok(moved.ready)
  assert.equal(moved.roster[1].name, 'B')
  assert.throws(() => request('resume', a.token), /lost/)
  const c = join('C', 9)
  ready(c.token)
  const stale = sync(host, AWAY_MS + 1)
  assert.ok(stale.roster[2].away)
  assert.throws(() => start(), /waiting/)
  sync(b.token, 0)
  sync(host, GRACE_MS - AWAY_MS + 1)
  assert.throws(() => request('resume', c.token), /lost/)
  assert.equal(request('resume', b.token).seat, 1)
  const d = join('D', 0)
  ready(d.token)
  assert.equal(start().phase, 'count')
  const closed = table(2)
  const guest = closed.join('A', 2)
  closed.request('leave', closed.host)
  assert.throws(() => closed.request('resume', guest.token), /missing/)
  const abandoned = table(2)
  assert.throws(() => abandoned.request('join', undefined, {}, GRACE_MS + 1), /missing/)
})

test('both modes keep a returning host in the original seat and resolve a permanent host departure', () => {
  for (const game of ['clock', 'carry']) {
    const { request, seatAll, sync } = table(2, game)
    const [host, guest] = seatAll()
    const initial = request('resume', host)
    for (let i = 0; i < 32; ++i) sync(guest, 250)
    const frozen = sync(guest, 300)
    assert.ok(frozen.paused)
    assert.equal(frozen.t, sync(guest, 1000).t)
    const resumed = request('resume', host)
    assert.equal(resumed.token, host)
    assert.equal(resumed.seat, 0)
    assert.equal(resumed.me.id, initial.me.id)
    assert.equal(resumed.t, frozen.t)
    assert.equal(sync(host, 100).paused, false)
    request('leave', host)
    const end = request('resume', guest)
    assert.equal(end.phase, 'end')
    assert.equal(end.winner, game === 'carry' ? 'loss' : 'win')
    assert.equal(end.reason, 'left')
    assert.throws(() => request('resume', host), /lost/)
  }
})

test('a timeout draw includes only the top survivors', () => {
  const { room, request, seatAll, sync } = table(4)
  const keys = seatAll()
  room.g.finish = 3.8
  room.g.players[0].hp = 0
  room.g.players[1].hp = 1
  for (let i = 0; i < 14; ++i) sync(keys[2], 300)
  const results = keys.map((token) => request('resume', token).winner)
  assert.deepEqual(results, ['loss', 'loss', 'tie', 'tie'])
})

test('a five-seat game continues when a guest drops, retires that seat and ends only with one survivor', () => {
  const { host, request, sync, seatAll } = table(5)
  const keys = seatAll(),
    connected = keys.slice(0, 4)
  let p
  for (let ms = 0; ms < GRACE_MS + 300; ms += 300) {
    p = sync(host, 300)
    for (const k of connected.slice(1)) sync(k, 0)
    assert.equal(p.paused, false)
  }
  assert.equal(p.phase, 'live')
  assert.ok(p.t > 40 && p.gone)
  assert.equal(p.alive, 4)
  assert.equal(p.actors.filter((a) => a[4] === OUT).length, 1)
  assert.throws(() => request('resume', keys[4]), /lost/)
  request('leave', keys[1])
  request('leave', keys[2])
  assert.equal(sync(host, 100).alive, 2)
  request('leave', keys[3])
  const end = request('resume', host)
  assert.equal(end.phase, 'end')
  assert.equal(end.winner, 'win')
  assert.equal(end.reason, 'left')
  assert.equal(end.results.length, 5)
  assert.ok(end.results[0].won && end.results.slice(1).every((row) => row.hp === 0))
  assert.throws(() => request('again', host), /missing/)
})

test('a complete rematch vote is required and prior-round controls cannot enter the new five-seat game', () => {
  const { room, host, request, sync, seatAll } = table(5)
  const keys = seatAll()
  room.g.finish = 3.8
  for (let i = 0; i < 14; ++i) sync(host, 300)
  const ended = request('resume', host)
  assert.equal(ended.reason, 'time')
  assert.equal(ended.results.length, 5)
  assert.equal(ended.roster.length, 5)
  const round = ended.round
  for (const key of keys.slice(0, 4)) {
    const voted = request('again', key)
    assert.equal(voted.phase, 'end')
    assert.equal(voted.ready, true)
  }
  const newRound = request('again', keys[4])
  assert.equal(newRound.round, round + 1)
  assert.equal(newRound.phase, 'count')
  assert.equal(newRound.alive, 5)
  const stale = request('sync', host, { round, input: { shot: 22, roll: 5, act: 7 }, seq: 800 })
  assert.equal(stale.ack, -1)
  assert.ok(room.players.every((p) => !p.ready && !p.input.shot && !p.input.roll && !p.input.act))
  assert.ok(room.g.players.every((p) => p.hp === 2 && p.ammo === 4 && p.charges === 2))
})

test('both carriers share a climb, pause together, resume, and receive the same verdict after an early exit', () => {
  const { host, request, seatAll, sync } = table(5, 'carry')
  const [, guest] = seatAll()
  for (let i = 0; i < 22; ++i) {
    sync(host, 240, { z: -1 })
    sync(guest, 0, { z: -1 })
  }
  let p = sync(host, 0, { z: -1 })
  assert.equal(p.mode, 'carry')
  assert.equal(p.phase, 'live')
  assert.equal(p.actors.length, 2)
  assert.ok(p.progress > 3)
  p = sync(host, AWAY_MS + 1)
  assert.ok(p.paused)
  assert.equal(sync(host, 1200).progress, p.progress)
  request('resume', guest)
  const after = sync(guest, 50, { z: -1 })
  assert.equal(after.paused, false)
  assert.ok(after.t - p.t < 0.06)
  request('leave', guest)
  const end = request('resume', host)
  assert.equal(end.reason, 'left')
  assert.equal(end.winner, 'loss')
  assert.equal(end.gone, true)
})

test('a networked carry run crosses the four bridge sections and resets both grips on rematch', () => {
  const { request, sync, seatAll } = table(2, 'carry')
  const keys = seatAll()
  let frame = request('resume', keys[0])
  const calls = new Set()
  for (let i = 0; i < 1400 && frame.phase !== 'end'; ++i) {
    for (const [id, key] of keys.entries()) {
      const a = frame.actors[id]
      const point = carryRoad(-a.z + 2)
      frame = sync(key, id ? 0 : 125, {
        x: (point.x - a.x) * 0.45,
        z: -1,
        jumpHeld: true,
        brace: frame.danger > 0.52,
      })
      for (const e of frame.events) if (e.type === 'jump') calls.add(e.who)
    }
  }
  assert.equal(frame.winner, 'win')
  assert.equal(request('resume', keys[0]).winner, 'win')
  assert.equal(frame.progress, frame.length)
  assert.equal(frame.checkpoint, 81)
  assert.equal(calls.size, 2)
  assert.equal(request('again', keys[1]).phase, 'end')
  const restart = request('again', keys[0])
  assert.equal(restart.phase, 'count')
  assert.equal(restart.progress, 0)
  assert.equal(restart.falls, 0)
  assert.equal(restart.checkpoint, 0)
  assert.equal(restart.round, frame.round + 1)
  assert.equal(restart.me.jump, 0)
})
