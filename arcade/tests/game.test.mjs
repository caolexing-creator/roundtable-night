import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advance,
  makeGame,
  readInput,
  snapshot,
  step,
  bandFor,
  HP,
  CLIP,
  DOZE,
  COUNT,
  GUN,
  WIND,
  OUT,
  ROLLING,
  STUN,
  IDLE,
  WALKING,
} from '../src/sim.js'
import { solids, trainAt, stations, firstWall, moveOut, distance, ROLL, DRAW } from '../src/world.js'
import { makeAnimal } from '../src/animal-models.js'
import { makeRoom, packet, processRoom, tickRoom, GRACE_MS, EXPIRY_MS } from '../src/room.js'
const makeInputs = (first = {}, second = {}) => [readInput(first), readInput(second)]
const fight = () => {
  const g = makeGame(208691)
  g.phase = 'live'
  // Use an open shooting lane at t=0, when the train is outside the room.
  for (const [i, a] of g.actors.entries()) {
    Object.assign(a, {
      x: -11 + (i % 19) * 1.17,
      z: 5.1 + Math.floor(i / 19) * 1.44,
      face: 0,
      speed: 0,
      mode: IDLE,
      still: 0,
    })
    a.ai.until = 1000
    a.ai.kind = 'stop'
  }
  const [a, b] = g.players.map((p) => g.actors[p.id])
  Object.assign(a, { x: -2, z: 0, face: Math.PI / 2 })
  Object.assign(b, { x: 2, z: 0, face: -Math.PI / 2 })
  return { g, a, b, p: g.players[0], q: g.players[1] }
}
const shoot1 = { shot: 1, face: Math.PI / 2, tx: 2, ty: 1.03, tz: 0 }
const shoot2 = { shot: 1, face: -Math.PI / 2, tx: -2, ty: 1.03, tz: 0 }
const fire = (g) => g.events.filter((e) => e.type === 'fire')
test('the ten original animal models have independent hands, hinged legs and no shared lower pedestal', () => {
  const signatures = new Set()
  for (let id = 0; id < 10; id++) {
    const faces = makeAnimal(id)
    const bones = new Set(faces.map((p) => p.bone?.[3]))
    for (let j = 1; j <= 7; j++) assert.ok(bones.has(j))
    assert.ok(Math.min(...faces.flatMap((f) => f.vertices.map((v) => v[1]))) >= -88)
    signatures.add(JSON.stringify(faces.map((f) => f.rgb)))
  }
  assert.equal(signatures.size, 10)
})
test('forty identical foxes, separated real seats, no identifying opponent data in live snapshots', () => {
  const hostIds = new Set(),
    guestIds = new Set()
  for (let k = 0; k < 120; k++) {
    const g = makeGame(k)
    assert.equal(g.actors.length, 40)
    assert.ok(g.actors.every(a=>a.skin===0))
    const [p, q] = g.players
    assert.notEqual(p.id, q.id)
    hostIds.add(p.id)
    guestIds.add(q.id)
    assert.ok(distance(g.actors[p.id], g.actors[q.id]) > 6)
    for (const seat of [0, 1]) {
      const s = snapshot(g, seat)
      assert.equal(s.other, null)
      assert.ok(!s.players && !s.seed)
      assert.ok(s.actors.every((row) => row.length === 15 && row[3]===0 && row.every(Number.isFinite)))
      assert.equal(s.me.id, g.players[seat].id)
      assert.deepEqual(s.actors, snapshot(g, 1 - seat).actors)
    }
  }
  assert.ok(hostIds.size > 30 && guestIds.size > 30)
})
test('same locomotion equations: running the same motion plan produces the exact same gait on human and NPC', () => {
  const { g, a } = fight()
  const d = g.actors.find((b) => b !== a && !g.players.some((p) => g.actors[p.id] === b))
  Object.assign(d, { x: a.x, z: a.z + 1.25, face: a.face })
  Object.assign(d.ai, { kind: 'walk', x: 7, z: 1.25, until: 1 })
  advance(g, 0.55, makeInputs({ x: 1, face: -Math.PI / 2 }))
  assert.equal(d.mode, WALKING)
  assert.equal(a.mode, WALKING)
  assert.equal(d.speed, a.speed)
  assert.equal(d.face, a.face)
  assert.ok(Math.abs(a.x - d.x) < 1e-5)
})
test('looking around is private, dozing can be imitated, combat is disabled during count-in', () => {
  const { g, a } = fight(),
    face = a.face
  advance(g, 0.3, makeInputs({ face: -1.8, sleep: true }))
  assert.equal(a.mode, DOZE)
  assert.equal(a.face, face)
  const starting = makeGame(86211)
  advance(starting, 1.25, makeInputs({ ...shoot1, roll: 1 }))
  assert.equal(starting.phase, 'count')
  assert.equal(starting.events.length, 0)
  advance(starting, 2.4, makeInputs({ ...shoot1, roll: 1 }))
  assert.equal(starting.phase, 'live')
  assert.equal(starting.players[0].ammo, CLIP)
  assert.equal(starting.players[0].charges, 2)
})
test('a quick press and release still draws; shots have a real delay, shield, second hit, results', () => {
  const { g, p, q, a, b } = fight()
  step(g, 0.01, makeInputs({ ...shoot1, held: true }))
  advance(g, DRAW - 0.015, makeInputs(shoot1))
  assert.equal(a.mode, GUN)
  assert.equal(q.hp, HP)
  assert.equal(fire(g).length, 0)
  advance(g, 0.06, makeInputs(shoot1))
  assert.equal(q.hp, 1)
  assert.equal(p.ammo, CLIP - 1)
  advance(g, 0.48, makeInputs({ ...shoot1, shot: 2 }))
  assert.equal(q.hp, 1)
  assert.equal(fire(g).at(-1).result, 'shield')
  advance(g, 0.52, makeInputs({ ...shoot1, shot: 3 }))
  assert.equal(q.hp, 0)
  assert.equal(b.mode, OUT)
  assert.equal(g.phase, 'end')
  assert.equal(snapshot(g, 0).winner, 'win')
  assert.equal(snapshot(g, 1).winner, 'loss')
  assert.equal(snapshot(g, 0).other, q.id)
})
test('simultaneous decisive shots can tie, and timeout compares remaining HP', () => {
  const { g, p, q } = fight()
  p.hp = 1
  q.hp = 1
  advance(g, 0.31, makeInputs(shoot1, shoot2))
  assert.equal(g.phase, 'end')
  assert.equal(g.reason, 'ko')
  assert.equal(g.winner, -1)
  const timed = fight()
  timed.g.finish = 0.15
  timed.p.hp = 1
  advance(timed.g, 0.2, makeInputs())
  assert.equal(timed.g.reason, 'time')
  assert.equal(snapshot(timed.g, 1).winner, 'win')
})
test('misidentification gives a jam, briefly stuns the toy and leaves the crowd intact', () => {
  const { g, p, q } = fight()
  const target = g.actors.find((_, j) => j !== p.id && j !== q.id)
  Object.assign(target, { x: 0, z: 0 })
  advance(g, 0.34, makeInputs(shoot1))
  assert.equal(fire(g)[0].result, 'toy')
  assert.ok(p.jam > g.t + 1)
  assert.equal(target.mode, STUN)
  assert.equal(q.hp, HP)
  advance(g, 0.68, makeInputs({ ...shoot1, shot: 2 }))
  assert.equal(p.ammo, CLIP - 1)
  advance(g, 0.5, makeInputs({ ...shoot1, shot: 2 }))
  assert.notEqual(target.mode, STUN)
  assert.equal(g.actors.length, COUNT)
})
test('a player may roll before firing, can dodge active shots, and cannot chain a third roll without winding', () => {
  const { g, a, p, q } = fight()
  const first = { roll: 1, face: Math.PI / 2 }
  advance(g, 0.325, makeInputs(first, shoot2))
  assert.equal(a.mode, ROLLING)
  assert.equal(p.hp, HP)
  assert.equal(fire(g)[0].result, 'miss')
  assert.equal(p.charges, 1)
  assert.equal(p.ammo, 4)
  advance(g, 0.36, makeInputs(first, shoot2))
  assert.ok(a.x > 0.39 && a.x < 0.69)
  advance(g, 0.68, makeInputs({ ...first, roll: 2 }, shoot2))
  assert.equal(p.charges, 0)
  advance(g, 0.2, makeInputs({ ...first, roll: 3 }, shoot2))
  assert.notEqual(a.mode, ROLLING)
  advance(g, 2.12, makeInputs({ ...first, roll: 3 }, shoot2))
  assert.equal(p.charges, 1)
  assert.equal(q.hp, HP)
})
test('a roll interrupts combat instantly, late taps queue a shot on landing and holstering restores disguise', () => {
  const { g, a, p } = fight()
  advance(g, 0.1, makeInputs({ aim: true, face: Math.PI / 2 }))
  assert.equal(a.mode, GUN)
  advance(g, ROLL - 0.06, makeInputs({ roll: 1, face: Math.PI / 2 }))
  assert.equal(a.mode, ROLLING)
  advance(g, 0.39, makeInputs({ ...shoot1, roll: 1 }))
  assert.equal(a.mode, GUN)
  assert.equal(p.ammo, 3)
  advance(g, 0.09, makeInputs({ ...shoot1, roll: 1, hide: 1 }))
  assert.notEqual(a.mode, GUN)
})
test('stations use the same visible pose and conceal private supply events from the other seat', () => {
  const { g, p, q, a, b } = fight(),
    station = stations[0]
  Object.assign(a, { x: station.x + 1.18, z: station.z })
  const npc = g.actors.find((v) => v !== a && v !== b)
  Object.assign(npc, { x: station.x - 1.16, z: station.z })
  p.charges = 1
  p.nextCharge = 9
  p.ammo = 2
  advance(g, 0.85, makeInputs())
  assert.equal(a.mode, WIND)
  assert.equal(npc.mode, WIND)
  assert.equal(p.ammo, 4)
  assert.equal(p.charges, 2)
  assert.equal(snapshot(g, 0).events.filter((e) => e.type === 'wind').length, 1)
  assert.equal(snapshot(g, 1).events.filter((e) => e.type === 'wind').length, 0)
})
test('coarse signal changes only on samples, with hysteresis and no angle; practice has no phantom opponent', () => {
  assert.deepEqual(
    [14, 8, 4, 2].map((d) => bandFor(d)),
    [0, 1, 2, 3],
  )
  assert.equal(bandFor(3.4, 3), 3)
  assert.equal(bandFor(3.4, 2), 2)
  assert.equal(bandFor(6.1, 2), 2)
  assert.equal(bandFor(6.1, 1), 1)
  const { g, a, b, p } = fight()
  step(g, 0.02, makeInputs())
  assert.equal(p.near, 2)
  b.x = a.x + 2
  advance(g, 0.5, makeInputs())
  assert.equal(p.near, 2)
  advance(g, 0.59, makeInputs())
  assert.equal(p.near, 3)
  const warm = makeGame(412501, true)
  advance(warm, 3.5, makeInputs())
  assert.equal(warm.players.length, 1)
  assert.equal(warm.players[0].near, 0)
  assert.equal(warm.actors.length, 40)
})
test('block and passing train stop movement and fire; the corridor reopens behind the train', () => {
  const { g, a, b, q } = fight()
  Object.assign(a, { x: 0, z: 0, face: Math.PI })
  Object.assign(b, { x: 0, z: 6, face: 0 })
  advance(g, 0.362, makeInputs({ face: Math.PI, shot: 1, tx: 0, ty: 1, tz: 6 }))
  assert.equal(q.hp, HP)
  assert.equal(fire(g)[0].result, 'miss')
  assert.ok(fire(g)[0].to.z < 3.2)
  const train = trainAt(7)
  assert.ok(train && train.x0 < 0 && train.x1 > 0)
  const origin = { x: 0, y: 1, z: 2 },
    dir = { x: 0, y: 0, z: -1 }
  assert.ok(firstWall(origin, dir, [train]) < 1.31)
  assert.ok(firstWall(origin, dir, []) > 10)
  assert.equal(trainAt(13), null)
  const test = { x: 0, z: 0.05 }
  moveOut(test, [train])
  assert.ok(test.z >= 1.07)
})
test('network round number does not contain the random seed; full rooms, token and sequence checks, pause/reconnect', () => {
  const r = makeRoom('777777', 'host', 0, 81892),
    op = (msg, t) =>
      processRoom(
        r,
        msg,
        t,
        () => 'guest',
        () => 817,
      )
  const j = op({ op: 'join' }, 10)
  assert.equal(j, 1)
  assert.equal(r.g.phase, 'lobby')
  assert.equal(r.g.round, 1)
  assert.equal(packet(r, 0, 10).token, undefined)
  assert.equal(packet(r, 1, 10, true).token, 'guest')
  assert.throws(() => op({ op: 'join' }, 11), /full/)
  assert.throws(() => op({ op: 'sync', token: 'bad' }, 12), /lost/)
  op({ op: 'ready', token: 'guest', round: 1, ready: true }, 13)
  op({ op: 'start', token: 'host', round: 1 }, 14)
  assert.equal(r.g.round, 2)
  assert.equal(r.g.phase, 'count')
  assert.equal(packet(r, 0, 14).token, undefined)
  op({ op: 'sync', token: 'host', seq: 3, input: { x: 5, face: 0 }, round: 2 }, 50)
  op({ op: 'sync', token: 'host', seq: 2, input: { x: -1 }, round: 2 }, 60)
  assert.equal(r.players[0].input.x, 1)
  for (let t = 75; t < 8100; t += 200) op({ op: 'sync', token: 'host' }, t)
  assert.ok(r.paused)
  const frozen = r.g.t
  op({ op: 'resume', token: 'guest' }, 8300)
  tickRoom(r, 8330)
  assert.equal(r.paused, 0)
  assert.ok(r.g.t - frozen < 0.04)
  for (let t = 8500; t < GRACE_MS + 9000; t += 300) op({ op: 'sync', token: 'host' }, t)
  assert.equal(r.g.phase, 'end')
  assert.equal(packet(r, 0, 55000).winner, 'win')
  assert.throws(() => op({ op: 'resume', token: 'host' }, EXPIRY_MS + 60000), /missing/)
})
test('voting for rematch resets the two avatars, both scores and stale action inputs', () => {
  const r = makeRoom('222222', 'A', 0, 781)
  const act = (op, t) =>
    processRoom(
      r,
      op,
      t,
      () => 'B',
      () => t,
    )
  act({ op: 'join' }, 1)
  act({ op: 'ready', token: 'B', round: 1, ready: true }, 1)
  act({ op: 'start', token: 'A', round: 1 }, 1)
  r.g.phase = 'end'
  r.g.winner = 0
  r.g.players[1].hp = 0
  act({ token: 'A', op: 'again', round: 2 }, 2)
  assert.equal(r.g.phase, 'end')
  assert.ok(packet(r, 1, 2).peerReady)
  act({ token: 'B', op: 'again', round: 2 }, 3)
  assert.equal(r.g.phase, 'count')
  assert.equal(r.g.round, 3)
  assert.equal(r.g.players[1].hp, 2)
  act({ token: 'A', op: 'sync', round: 2, input: { roll: 1 }, seq: 9 }, 4)
  assert.equal(r.players[0].input.roll, 0)
  act({ token: 'B', op: 'leave' }, 5)
  assert.equal(packet(r, 0, 5).reason, 'left')
  assert.equal(packet(r, 0, 5).gone, true)
  assert.throws(() => act({ token: 'B', op: 'resume' }, 6), /lost/)
})
test('render prediction starts a roll and a draw without changing the authoritative room or identifying targets', async () => {
  const { predictBody, unpack } = await import('../src/sim.js')
  const { g, p } = fight(),
    s = snapshot(g, 0)
  const state = JSON.stringify(s)
  const a = unpack(s.actors[p.id])
  const roll = predictBody(a, s.me, readInput({ roll: 1, face: Math.PI / 2 }), s.t, 0.12, {
    roll: 0.12,
    shot: 2,
    aim: 2,
  })
  assert.equal(roll.mode, ROLLING)
  assert.ok(roll.x > a.x + 0.35)
  const draw = predictBody(a, s.me, readInput(shoot1), s.t, 0.16, { roll: 2, shot: 0.15, aim: 2 })
  assert.equal(draw.mode, GUN)
  assert.equal(JSON.stringify(s), state)
})
test('the three cadence levels play at the specified intervals, independent of direction or mute state', async () => {
  const { Mechanism } = await import('../src/sound.js')
  for (const level of [0, 1, 2, 3]) {
    const mechanism = new Mechanism(),
      pings = []
    mechanism.enabled = false
    for (let i = 0; i < 740; i++) {
      const t = i * 0.01
      if (mechanism.tick(t, { x: 0, z: 0, speed: 0 }, -40, level)) pings.push(t)
    }
    if (!level) {
      assert.equal(pings.length, 0)
      continue
    }
    assert.ok(pings.length >= 2)
    for (let j = 1; j < pings.length; j++)
      assert.ok(Math.abs(pings[j] - pings[j - 1] - [0, 2.65, 1.58, 0.81][level]) < 0.011)
  }
})
