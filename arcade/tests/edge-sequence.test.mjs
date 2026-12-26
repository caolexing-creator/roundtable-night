import test from 'node:test'
import assert from 'node:assert/strict'
import { Controls } from '../src/controls.js'
import { makeRoom, processRoom, tickRoom } from '../src/room.js'
import { CLIP, GUN, OUT, SALUTE, predictBody, readInput } from '../src/sim.js'

// Advance the room once at a shared timestamp. A simultaneous second write
// records its controls but has no elapsed time in which to simulate them.
function session() {
  const room = makeRoom('100100', 'A', 0, 47)
  const send = (op, now = 0) =>
    processRoom(
      room,
      op,
      now,
      () => 'B',
      () => 47,
    )
  send({ op: 'join' })
  send({ op: 'ready', token: 'B', ready: true, round: 1 })
  send({ op: 'start', token: 'A', round: 1 })
  const g = room.g
  g.phase = 'live'
  const [p, opponent] = g.players
  const a = g.actors[p.id]
  for (const [id, toy] of g.actors.entries()) {
    if (id !== p.id && id !== opponent.id) toy.mode = OUT
  }
  p.auto = opponent.auto = false
  Object.assign(a, { x: -2, z: 0, face: Math.PI / 2 })
  Object.assign(g.actors[opponent.id], { x: 2, z: 0 })
  const write = (seq, input, now = 0) => send({ op: 'sync', token: 'A', round: 2, seq, input }, now)
  const tick = (now) => tickRoom(room, now)
  const predict = (input) => predictBody(a, p, readInput(input), g.t, 0.08, { shot: 0.04, aim: 1, roll: 1 })
  const events = (type) => g.events.filter((e) => e.type === type)
  return { write, tick, predict, events, p, a, opponent }
}

// Use real press, release and serialization paths with the UI hooks removed.
function controller() {
  const ctl = Object.assign(Object.create(Controls.prototype), {
    keys: new Set(),
    triggers: new Set(),
    x: 0,
    z: 0,
    clear() {},
    buttons() {},
    observeMode() {},
    onEvent() {},
  })
  ctl.reset(Math.PI / 2)
  return ctl
}

for (const action of ['copyAct', 'blendIn', 'holster', 'stop']) {
  test(action + ' followed by a quick tap draws once, even when both arrive on one tick', () => {
    const { write, tick, predict, events, p } = session()
    const ctl = controller()
    ctl[action]()
    write(35, ctl.input())
    assert.equal(p.hide, 0)
    ctl.fire()
    ctl.releaseTrigger('mouse')
    const tap = ctl.input()
    assert.equal(tap.held, false)
    assert.equal(predict(tap).mode, GUN)
    write(36, tap, 15)
    assert.equal(events('draw').length, 1)
    tick(315)
    write(37, tap, 400)
    tick(720)
    assert.equal(events('fire').length, 1)
    assert.equal(p.ammo, CLIP - 1)
  })

  test('a tap followed by ' + action + ' stays concealed on both client and server', () => {
    const { write, tick, predict, events, p, a } = session()
    const ctl = controller()
    ctl.fire(null, false)
    write(35, ctl.input())
    ctl[action]()
    const cancel = ctl.input()
    const pose = predict(cancel)
    assert.notEqual(pose.mode, GUN)
    write(36, cancel, 15)
    tick(315)
    assert.equal(p.shot, 1)
    assert.equal(p.ammo, CLIP)
    assert.equal(events('draw').length + events('fire').length, 0)
    if (action === 'copyAct') assert.equal(a.mode, SALUTE)
    if (action === 'blendIn') assert.equal(p.auto, true)
  })
}

test('late simulation releases continuous movement but preserves the original roll heading', () => {
  const { write, tick, events, p, a } = session()
  write(1, { roll: 1, rollDir: Math.PI / 2, face: 0, x: -1 })
  assert.equal(p.roll, 0)
  tick(500)
  assert.equal(a.rollDir, Math.PI / 2)
  assert.ok(a.x > -1 && Math.abs(a.z) < 0.001)
  tick(880)
  assert.equal(a.speed, 0)
  assert.equal(events('roll').length, 1)
})

test('a delayed shot keeps its target and order without retaining autofire or movement', () => {
  const { write, tick, events, p, opponent, a } = session()
  write(1, {
    shot: 1,
    hide: 1,
    shotHide: 1,
    held: true,
    x: 1,
    face: Math.PI / 2,
    tx: 2,
    ty: 1.03,
    tz: 0,
  })
  tick(500)
  tick(860)
  tick(1220)
  assert.equal(events('fire').length, 1)
  assert.equal(events('fire')[0].hit, opponent.id)
  assert.equal(p.ammo, CLIP - 1)
  assert.equal(a.x, -2)
})

test('legacy or invalid ordering fields preserve holster priority for simultaneous changes', () => {
  for (const shotHide of [undefined, null, '1', {}, -1, 1.1, NaN, Infinity, 2 ** 40]) {
    const { write, tick, events } = session()
    const combined = { shot: 1, hide: 1, shotHide }
    assert.equal(readInput(combined).shotHide, null)
    write(1, combined)
    tick(300)
    assert.equal(events('draw').length, 0)
    write(2, { shot: 2, hide: 1 }, 350)
    tick(650)
    assert.equal(events('fire').length, 1)
  }
})
