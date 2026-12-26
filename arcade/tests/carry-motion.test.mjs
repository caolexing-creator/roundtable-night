import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { makeCarry, advanceCarry, carrySnapshot, carryRoad, carryHazards, CARRY_SPAN } from '../src/carry.js'
import { CarryMotion, CarryStage } from '../src/carry-stage.js'

const dt = 1 / 60
const online = (age = 0, input = {}) => ({ age, input, delay: 0.13 })
const live = () => {
  const g = makeCarry(42)
  advanceCarry(g, g.start + 0.1)
  return g
}
const mean = (values) => values.reduce((v, x) => v + x, 0) / values.length
const again = (input) => [input, input]

// A recorded pair of controls drives an authoritative continuous trajectory.
// Only the display sees irregular 283–367 ms replies, with half that latency
// between sampling and arrival. All metres and jump heights use world units.
function journey(visit) {
  const g = makeCarry(94)
  const packets = []
  const intervals = [17, 19, 22, 18, 21, 17, 22, 19]
  let latest = carrySnapshot(g, 0),
    next = 0,
    index = 0,
    age = 0,
    inputs = []
  for (let frame = 0; g.phase !== 'end'; frame++) {
    if (frame % 6 === 0) {
      const s = carrySnapshot(g, 0)
      inputs = s.actors.map((a) => {
        const x = (a.x + s.rig.x) / 2
        const ahead = carryRoad(-(a.z + s.rig.z) / 2 + 1.9)
        return { z: -1, x: (ahead.x - x) / 1.9, jumpHeld: true, jump: 0, brace: s.danger > 0.54 }
      })
    }
    advanceCarry(g, dt, inputs)
    const actual = carrySnapshot(g, 0)
    if (frame === next) {
      const wait = intervals[index++ % intervals.length]
      packets.push({ at: frame + Math.round(wait / 2), value: actual })
      next += wait
    }
    if (packets.length && packets[0].at <= frame) {
      latest = packets.shift().value
      age = 0
    }
    visit(actual, latest, online(age, inputs[0]))
    age += dt
  }
  assert.equal(g.reason, 'goal')
}

test('irregular HTTP replies leave a continuous camera path and both assisted hops in phase', () => {
  const view = new CarryMotion()
  const gaps = [],
    air = [[], []],
    step = [],
    swing = []
  let old = null
  journey((actual, p, net) => {
    const v = view.sample(p, dt, p.t + Math.min(0.23, net.age), net)
    assert.equal(v.phase, p.phase)
    assert.equal(v.checkpoint, p.checkpoint)
    assert.equal(v.reason, p.reason)
    assert.equal(v.winner, p.winner)
    assert.equal(v.danger, p.danger)
    assert.equal(v.events, p.events)
    if (old && p.phase === 'live' && actual.motion.vz < -1.3 && actual.t > actual.start + 0.8) {
      assert.ok(v.t >= old.t)
      step.push(Math.abs(v.progress - old.progress))
      gaps.push(Math.hypot(v.rig.x - actual.rig.x, v.rig.z - actual.rig.z))
      swing.push(Math.abs(v.obstacles[6].x - actual.obstacles[6].x))
      const [a, b] = v.actors
      assert.ok(Math.abs(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) - CARRY_SPAN) < 1e-6)
      for (const i of [0, 1]) {
        const h = v.actors[i].jump,
          target = actual.actors[i].jump
        if (h > 0.01 || target > 0.01) air[i].push(Math.abs(h - target))
      }
    }
    old = v
  })
  assert.ok(step.length > 1900)
  assert.ok(step.filter((v) => v < 0.005).length < step.length * 0.015)
  assert.ok(Math.max(...step) < 0.12)
  assert.ok(mean(gaps) < 0.19)
  assert.ok(mean(swing) < 0.09)
  for (const values of air) assert.ok(values.length > 200 && mean(values) < 0.14)
})

test('a tap lifts the local end immediately and a late acknowledgement does not replay the arc', () => {
  for (const seat of [0, 1]) {
    const g = live(),
      motion = new CarryMotion()
    let packet = carrySnapshot(g, seat)
    const press = { jump: 1 }
    const inputs = [{}, {}]
    const heights = []
    for (let tick = 0; tick < 112; tick++) {
      if (tick === 20) inputs[seat] = press
      advanceCarry(g, dt, inputs)
      if (tick % 20 === 0) packet = carrySnapshot(g, seat)
      const shown = motion.sample(packet, dt, packet.t, online((tick % 20) * dt, tick >= 3 ? press : {}))
      heights.push(shown.actors[seat].jump)
      assert.equal(shown.actors[1 - seat].jump, 0)
      if (tick < 20) {
        assert.equal(packet.me.jump, 0)
        assert.equal(shown.events.length, 0)
      }
    }
    assert.ok(heights[3] > 0.04)
    assert.ok(Math.max(...heights) > 0.93)
    assert.equal(heights.at(-1), 0)
    const peak = heights.indexOf(Math.max(...heights))
    for (let j = 1; j < heights.length; j++) {
      assert.ok(Math.abs(heights[j] - heights[j - 1]) < 0.12)
      if (j > peak) assert.ok(heights[j] <= heights[j - 1] + 1e-5)
    }
    assert.equal(g.seq, 1)
  }
})

test('a single-centre reconstruction keeps the four animated palms exactly on the moving rails', () => {
  const fake = {
    width: 1280,
    height: 720,
    canvas: { clientWidth: 1280, clientHeight: 720 },
    r: { render() {} },
    adapt() {},
  }
  const stage = new CarryStage(fake)
  const g = live()
  const matrix = new T.Matrix4(),
    palm = new T.Vector3(),
    grip = new T.Vector3()
  let airborne = false,
    turn = false
  let p
  for (let frame = 0; frame < 135; frame++) {
    const controls = [
      { z: -1, x: 0.62, jump: frame >= 18 ? 1 : 0 },
      { z: -1, x: 0.15, brace: frame >= 45 },
    ]
    advanceCarry(g, dt, controls)
    if (frame % 20 === 0) p = carrySnapshot(g, 0)
    const v = stage.frame(p, dt, p.t, dt, online((frame % 20) * dt, controls[0]))
    const r = v.rig
    matrix.makeRotationFromEuler(new T.Euler(r.pitch, -r.yaw, r.roll, 'YXZ')).setPosition(r.x, r.y, r.z)
    if (v.actors[0].jump > 0.75) airborne = true
    if (Math.abs(r.yaw) > 0.2) turn = true
    for (const [index, doll] of stage.actors.entries()) {
      doll.obj.updateMatrixWorld()
      for (const dir of [-1, 1]) {
        palm
          .set(dir * 65, -11, 5)
          .applyMatrix4(doll.joints[dir < 0 ? 2 : 3])
          .applyMatrix4(doll.obj.matrixWorld)
        grip.set(-dir * 0.49, 0, ((index ? 1 : -1) * CARRY_SPAN) / 2).applyMatrix4(matrix)
        assert.ok(palm.distanceTo(grip) < 1e-6)
      }
    }
  }
  assert.ok(airborne && turn)
})

test('a stale reply coasts for a short bounded interval and cannot create hits, a checkpoint, or a win', () => {
  for (const distance of [26.8, 42.4, 107.9]) {
    const g = live()
    const road = carryRoad(distance)
    Object.assign(g, {
      x: road.x,
      z: -distance,
      vz: -2.95,
      driveZ: -2.95,
      checkpoint: Math.floor(distance / 27) * 27,
    })
    // No member, session data or per-key controls may be copied to the partner.
    g.players[1].token = 'private-seat'
    g.players[1].input = { arbitrary: 'private-control' }
    const packet = carrySnapshot(g, 0)
    assert.ok(!JSON.stringify(packet).includes('private-'))
    const was = structuredClone(packet),
      motion = new CarryMotion()
    let settled, last
    for (let i = 0; i < 155; i++) {
      last = motion.sample(packet, dt, packet.t, online(i * dt, { z: -1, brace: true, jump: i > 85 ? 1 : 0 }))
      assert.equal(last.checkpoint, packet.checkpoint)
      assert.equal(last.phase, 'live')
      assert.equal(last.winner, null)
      assert.ok(last.progress < last.length)
      assert.equal(last.fall, 0)
      assert.equal(last.danger, 0)
      assert.equal(last.seq, 0)
      assert.ok(last.t <= packet.t + 0.541)
      assert.deepEqual(last.obstacles, carryHazards(last.t))
      if (i === 120) settled = last
    }
    assert.ok(Math.abs(last.progress - settled.progress) < 1e-5)
    assert.equal(last.actors[0].jump, 0)
    assert.equal(last.actors[1].speed, 0)
    assert.deepEqual(packet, was)
    if (distance > 100) {
      advanceCarry(g, 0.1, again({ z: -1 }))
      const goal = carrySnapshot(g, 0)
      const finish = motion.sample(goal, dt, goal.t, online())
      assert.equal(finish.progress, finish.length)
      assert.equal(finish.winner, 'win')
      assert.equal(finish.reason, 'goal')
    }
  }
})

test('a fall starts only on a server cue and resets both grips to the landing in a single cut', () => {
  const g = live(),
    motion = new CarryMotion()
  for (let j = 0; j < 75 && !g.stumble; j++) advanceCarry(g, 0.05, again({ x: 1 }))
  const edge = carrySnapshot(g, 1)
  assert.ok(edge.struggle > 0)
  for (let i = 0; i < 180; i++) {
    const shown = motion.sample(edge, dt, edge.t + i * dt, online(i * dt, { brace: true }))
    assert.equal(shown.fall, 0)
    assert.equal(shown.rescue, edge.rescue)
    assert.equal(shown.saves, edge.saves)
  }
  for (let j = 0; j < 85 && !g.falling; j++) advanceCarry(g, 0.025)
  assert.ok(g.falling)
  for (let j = 0; j < 4; j++) {
    const packet = carrySnapshot(g, 1)
    assert.ok(packet.fall > 0)
    for (let frame = 0; frame < 18; frame++) {
      const v = motion.sample(packet, dt, packet.t, online(frame * dt))
      assert.ok(v.fall > 0)
      assert.equal(v.falls, packet.falls)
      assert.equal(v.checkpoint, packet.checkpoint)
    }
    advanceCarry(g, 0.3)
  }
  const restored = carrySnapshot(g, 1)
  const v = motion.sample(restored, dt, restored.t, online())
  assert.ok(motion.cut)
  assert.equal(v.fall, 0)
  assert.equal(v.progress, restored.checkpoint)
  assert.equal(v.rig.x, carryRoad(restored.checkpoint).x)
  assert.ok(v.actors.every((a) => a.jump === 0 && a.speed === 0))
})

test('local, paused and fresh-round frames never inherit speculative motion from the preceding pair', () => {
  const g = live(),
    motion = new CarryMotion()
  const initial = carrySnapshot(g, 0)
  const up = { z: -1, jump: 1 }
  const jump = motion.sample(initial, dt, initial.t, online(0, up))
  assert.ok(jump.actors[0].jump > 0)
  const paused = motion.sample({ ...initial, paused: true }, dt, initial.t + 0.35, online(0.35, up))
  assert.equal(paused.t, initial.t)
  assert.deepEqual(paused.actors, initial.actors)
  advanceCarry(g, 0.35, again(up))
  const next = carrySnapshot(g, 0)
  const local = motion.sample(next, dt, next.t)
  assert.deepEqual(local.rig, next.rig)
  assert.deepEqual(local.actors, next.actors)
  const restart = carrySnapshot(makeCarry(493), 1)
  const countdown = motion.sample(restart, dt, restart.t, online(0.37, up))
  assert.ok(motion.cut)
  assert.deepEqual(countdown.actors, restart.actors)
})

test('the local crossbar warning accounts for delivery delay without auto-jumping either fox', () => {
  const g = live()
  Object.assign(g, { x: carryRoad(9.4).x, z: -9.4, driveZ: -2.95, vz: -2.95 })
  const p = carrySnapshot(g, 0)
  const remote = carrySnapshot(g, 1)
  const fast = new CarryMotion().sample(p, dt, p.t, { delay: 0.018 })
  const slow = new CarryMotion().sample(p, dt, p.t, online())
  const rear = new CarryMotion().sample(remote, dt, remote.t, online())
  assert.equal(p.actors[0].jumpHint, false)
  assert.equal(fast.actors[0].jumpHint, false)
  assert.equal(slow.actors[0].jumpHint, true)
  assert.equal(slow.actors[1].jumpHint, false)
  assert.equal(rear.actors[0].jumpHint, false)
  assert.equal(rear.actors[1].jumpHint, false)
  assert.ok(slow.actors.every((a) => a.jump === 0))
  assert.equal(g.seq, 0)
})
