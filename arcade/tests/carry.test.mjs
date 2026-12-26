import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CARRY_LENGTH,
  CARRY_LIMIT,
  CARRY_SPAN,
  CARRY_CHECKPOINTS,
  makeCarry,
  advanceCarry,
  carryRoad,
  carryHazards,
  carrySnapshot,
} from '../src/carry.js'

const view = (g) => carrySnapshot(g, 0)
const repeat = (cmd) => [cmd, cmd]
const up = repeat({ z: -1 })
const hold = repeat({ brace: true })
const apart = [{ x: 1 }, { x: -1 }]
function until(g, inputs, stop, maximum = 6) {
  const end = g.t + maximum
  while (g.phase !== 'end' && g.t < end && !stop(view(g))) advanceCarry(g, 0.05, inputs)
  assert.ok(stop(view(g)), 'did not reach the expected carry state')
}
function checkGrips(s) {
  const [a, b] = s.actors
  const r = s.rig
  assert.ok(Math.abs(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) - CARRY_SPAN) < 1e-6)
  for (const p of [a, b]) {
    const half = ((p.id === 0 ? 1 : -1) * CARRY_SPAN) / 2
    assert.ok(Math.abs(p.x - (r.x + half * Math.sin(r.yaw) * Math.cos(r.pitch))) < 1e-6)
    assert.ok(Math.abs(p.z - (r.z - half * Math.cos(r.yaw) * Math.cos(r.pitch))) < 1e-6)
    assert.ok(Math.abs(p.y + 1 - (r.y + half * Math.sin(r.pitch))) < 1e-6)
    if (!s.fall) assert.ok(Math.abs(p.y - p.jump - carryRoad(-p.z).y) < 0.003)
  }
}

// Two separate controllers follow their own grip's view of the next bend.
// Each acts on an earlier snapshot, as when a network response is in flight.
function cross(g, end = CARRY_LENGTH, tap = false) {
  const pending = [[], []]
  const counts = [0, 0]
  const ready = [false, false]
  const events = []
  let last = g.seq
  while (g.phase !== 'end' && view(g).progress < end) {
    const inputs = [0, 1].map((id) => {
      const snap = carrySnapshot(g, id)
      const p = snap.actors[snap.me.id]
      const x = (p.x + snap.rig.x) / 2
      const ahead = carryRoad(-(p.z + snap.rig.z) / 2 + 1.9)
      const dx = ahead.x - x
      if (tap && p.jumpHint && !ready[id]) ++counts[id]
      ready[id] = p.jumpHint
      const keys = {
        z: -1,
        x: Math.abs(dx) < 0.6 ? 0 : Math.sign(dx),
        brace: snap.danger >= 0.54,
        jump: counts[id],
        jumpHeld: !tap,
      }
      pending[id].push(keys)
      return pending[id].length > id + 1 ? pending[id].shift() : {}
    })
    advanceCarry(g, 0.1, inputs)
    const s = view(g)
    checkGrips(s)
    for (const e of s.events) {
      if (e.id > last) {
        events.push(e)
        last = e.id
      }
    }
  }
  return events
}

test('a continuous ascending bridge has four landings, independent crossbars and laterally moving mallets', () => {
  let previous = carryRoad(-5)
  for (let distance = -5; distance <= CARRY_LENGTH + 6; distance += 0.25) {
    const r = carryRoad(distance)
    assert.equal(r.z, -distance)
    assert.ok(r.y >= previous.y && r.y - previous.y < 0.15)
    assert.ok(Math.abs(r.x - previous.x) < 0.28 && r.width > 3.4)
    previous = r
  }
  assert.ok(previous.y > 14)
  for (const s of CARRY_CHECKPOINTS) assert.ok(carryRoad(s).width >= 6)
  const initial = carryHazards(0.1),
    later = carryHazards(0.85)
  assert.equal(new Set(initial.map((o) => o.id)).size, initial.length)
  for (const o of initial) {
    assert.equal(o.y, carryRoad(-o.z).y)
    if (o.kind === 'bar') assert.deepEqual(o, later[o.id])
    else assert.notEqual(o.x, later[o.id].x)
  }
})

test('a jump counter is consumed once, including during countdown, and one rising grip tilts the load', () => {
  const g = makeCarry(1)
  const initial = [{ z: -1, jump: 1 }, { z: -1 }]
  advanceCarry(g, g.start - 0.3, initial)
  assert.equal(view(g).progress, 0)
  assert.equal(g.phase, 'count')
  assert.equal(g.seq, 0)
  advanceCarry(g, 0.48, initial)
  assert.equal(g.phase, 'live')
  assert.equal(g.seq, 0)
  const rise = [{ jump: 2 }, {}]
  advanceCarry(g, 0.42, rise)
  const s = view(g)
  checkGrips(s)
  assert.ok(s.actors[0].jump > 0.9 && !s.actors[1].jump)
  assert.ok(s.rig.pitch > 0.2)
  assert.equal(s.events[0].type, 'jump')
  assert.equal(s.events[0].who, 0)
  advanceCarry(g, 1.1, rise)
  advanceCarry(g, 0.2, [{ jump: 1 }, {}])
  assert.equal(g.seq, 1)
  assert.equal(view(g).actors[0].jump, 0)
})

test('neither end can drag the other to a checkpoint, and holding straight cannot steer a winding bridge', () => {
  for (const inputs of [[{ z: -1 }, {}], [{}, { z: -1 }], apart]) {
    const g = makeCarry(2)
    advanceCarry(g, g.start + 2.3, inputs)
    assert.equal(g.best, 0)
    assert.ok(view(g).struggle > 0)
    if (inputs === apart) assert.ok(Math.abs(g.yaw) > 0.55)
  }
  const straight = makeCarry(3)
  advanceCarry(straight, 38, repeat({ z: -1, brace: true, jumpHeld: true }))
  assert.equal(straight.checkpoint, 0)
  assert.ok(straight.saves > 0)
})

test('two delayed players clear the route by timing their own jumps or holding jump', () => {
  for (const tap of [true, false]) {
    const g = makeCarry(4)
    const events = cross(g, CARRY_LENGTH, tap)
    const a = view(g),
      b = carrySnapshot(g, 1)
    assert.equal(a.winner, 'win')
    assert.equal(b.winner, 'win')
    assert.equal(a.reason, 'goal')
    assert.equal(a.progress, CARRY_LENGTH)
    assert.equal(a.falls, 0)
    assert.ok(a.t < CARRY_LIMIT)
    assert.deepEqual(a.actors, b.actors)
    assert.notEqual(a.me.id, b.me.id)
    assert.deepEqual(
      events.filter((e) => e.type === 'checkpoint').map((e) => e.checkpoint),
      CARRY_CHECKPOINTS.slice(1),
    )
    const jumps = events.filter((e) => e.type === 'jump')
    assert.equal(jumps.length, carryHazards(0).filter((o) => o.kind === 'bar').length * 2)
    assert.equal(jumps[0].who, 0)
    assert.equal(jumps[1].who, 1)
    assert.ok(jumps[1].t - jumps[0].t > 0.6)
    assert.ok(events.some((e) => e.type === 'bump' && e.kind === 'bumper'))
    assert.equal(events.at(-1).type, 'goal')
    if (!tap) assert.ok(!events.some((e) => e.type === 'bump' && e.kind === 'bar'))
  }
})

test('one carrier missing the low rail stumbles, a second miss can be saved only by both players', () => {
  const g = makeCarry(5)
  cross(g, 8)
  until(g, up, (s) => s.events.some((e) => e.kind === 'bar'))
  assert.ok(view(g).danger > 0.5)
  assert.equal(view(g).events.find((e) => e.kind === 'bar').who, 0)
  until(g, up, (s) => s.struggle > 0)
  const before = view(g)
  assert.equal(before.danger, 1)
  advanceCarry(g, 0.72, [{ brace: true }, {}])
  assert.equal(view(g).rescue, 0)
  advanceCarry(g, 0.31, hold)
  assert.ok(view(g).rescue > 0.4 && view(g).rescue < 0.6)
  advanceCarry(g, 0.36, hold)
  assert.equal(view(g).struggle, 0)
  assert.equal(view(g).saves, 1)
  assert.equal(view(g).falls, 0)
  assert.ok(view(g).danger < 0.22)
  assert.ok(view(g).events.some((e) => e.type === 'rescue'))
})

test('an unrecovered edge slip animates and returns to the last landing without losing the clock or best distance', () => {
  const g = makeCarry(6)
  cross(g, 31)
  assert.equal(g.checkpoint, 27)
  until(g, repeat({ x: 1 }), (s) => s.struggle > 0)
  const before = view(g)
  until(g, [], (s) => s.fall > 0)
  advanceCarry(g, 0.58, [])
  const fall = view(g)
  assert.equal(fall.falls, 1)
  assert.ok(fall.fall > 0.45 && fall.fall < 0.8)
  checkGrips(fall)
  advanceCarry(g, 0.95, [])
  const after = view(g)
  assert.equal(after.progress, 27)
  assert.equal(after.best, before.best)
  assert.equal(after.danger, 0)
  assert.equal(after.finish, before.finish)
  assert.ok(after.t > before.t)
  cross(g)
  assert.equal(view(g).winner, 'win')
})

test('a serialized coop run keeps the same results, and timeout ends both seats together', () => {
  const g = makeCarry(7)
  advanceCarry(g, g.start + 1, up)
  const copy = JSON.parse(JSON.stringify(g))
  advanceCarry(g, 0.9, apart)
  advanceCarry(copy, 0.9, apart)
  assert.deepEqual(view(copy), view(g))
  const idle = makeCarry(8)
  advanceCarry(idle, CARRY_LIMIT + 10, [])
  assert.equal(view(idle).reason, 'time')
  for (const id of [0, 1]) assert.equal(carrySnapshot(idle, id).winner, 'loss')
  const before = JSON.stringify(idle)
  advanceCarry(idle, 0.75, up)
  assert.equal(JSON.stringify(idle), before)
})
