import test from 'node:test'
import assert from 'node:assert/strict'
import { ActionCues } from '../src/action-cues.js'
import { GUN, ROLLING, IDLE, advance, snapshot, readInput, makeGame, unpack } from '../src/sim.js'
import { Mechanism } from '../src/sound.js'
import { Stage } from '../src/stage.js'
import { DRAW } from '../src/world.js'

function fixture() {
  const actions = [],
    particles = [],
    kicks = []
  const clip = new ActionCues({ event: (e) => actions.push(e.type) })
  const stage = { burst: (at) => particles.push(at), recoil: (id) => kicks.push(id) }
  const f = {
    phase: 'live',
    t: 6,
    me: { id: 9, hp: 2, ammo: 4, shot: 1, shots: 0, hide: 1, roll: 0, jam: 0, pending: 6.45, readyAt: 6.2 },
  }
  const input = { shot: 1, hide: 1, roll: 0 }
  const a = { mode: GUN, x: 1, z: -2 }
  const pose = (age) => clip.pose(f, a, input, stage, age)
  return { actions, particles, kicks, clip, stage, f, input, a, pose }
}
test('draw latch and tumble sound follow local poses on the same frame', () => {
  const { actions, pose, particles, a } = fixture()
  pose(0)
  pose(0.05)
  a.mode = ROLLING
  pose(0.1)
  pose(0.3)
  pose(0.44)
  a.mode = IDLE
  pose(0.65)
  assert.deepEqual(actions, ['draw', 'roll'])
  assert.equal(particles.length, 1)
  assert.deepEqual(particles[0].toArray(), [1, 0.24, -2])
})
test('accepted pending tap recoils after the draw, impact remains server-owned', () => {
  const { actions, pose, f, clip, kicks } = fixture()
  const source = structuredClone(f)
  pose(0)
  pose(0.19)
  assert.deepEqual(actions, ['draw'])
  pose(DRAW)
  pose(0.31)
  pose(0.49)
  assert.deepEqual(actions, ['draw', 'fire'])
  assert.deepEqual(kicks, [9])
  assert.deepEqual(f, source)
  f.events = [
    { type: 'fire', id: 1, who: 7 },
    { type: 'fire', id: 2, who: 9 },
    { type: 'fire', id: 3, who: 9 },
  ]
  f.me.shots = 2
  assert.deepEqual(
    f.events.map((e) => clip.confirm(f, e)),
    [false, true, false],
  )
  assert.equal(clip.preview, 0)
})
test('pending, cancellation, cooldown and disconnection guard the local gun sound', () => {
  for (const patch of [
    { pending: 0 },
    { reload: 7 },
    { ammo: 0 },
    { hp: 0 },
    { jam: 6.2 },
    { shot: 0 },
    { hide: 2 },
    { roll: 1 },
    { readyAt: 7 },
  ]) {
    const { f, kicks, pose } = fixture()
    Object.assign(f.me, patch)
    pose(0.26)
    assert.deepEqual(kicks, [], JSON.stringify(patch))
  }
  const { f, kicks, pose } = fixture()
  f.paused = true
  pose(0.27)
  f.paused = false
  pose(0.8)
  assert.deepEqual(kicks, [])
})
test('the confirmed shot keeps the hit sound and does not double the recoil', () => {
  const snd = new Mechanism(),
    tones = []
  snd.hit = (...args) => tones.push(args)
  snd.event({ type: 'fire', result: 'hit' }, 1, true)
  assert.deepEqual(
    tones.map((t) => t[0]),
    [1905, 640],
  )
  const rig = { players: [{ kick: 0 }], t: 8, jolt: 0 }
  Stage.prototype.recoil.call(rig, 0, true)
  assert.deepEqual([rig.players[0].kick, rig.jolt], [8, 1])
})
test('at 250ms HTTP, a single click on a real round sounds once before the hit arrives', () => {
  const { actions, clip, stage, kicks } = fixture()
  const g = makeGame(73, false, 2)
  advance(g, 4, [readInput(), readInput()])
  const i = readInput({ shot: 1, shotHide: 0, face: 0, tx: 1, ty: 1, tz: -2 })
  advance(g, 0.035, [i])
  const f = snapshot(g, 0),
    a = unpack(f.actors[f.me.id])
  assert.equal(a.mode, GUN)
  assert.equal(f.me.shots, 0)
  clip.pose(f, a, i, stage, 0.25)
  assert.deepEqual(actions, ['draw', 'fire'])
  advance(g, 0.29, [i])
  const ack = snapshot(g, 0)
  const fire = ack.events.find((e) => e.type === 'fire')
  assert.ok(fire)
  assert.ok(clip.confirm(ack, fire))
  clip.pose(ack, unpack(ack.actors[ack.me.id]), i, stage, 0.56)
  assert.equal(kicks.length, 1)
  assert.deepEqual(actions, ['draw', 'fire'])
})
