import test from 'node:test'
import assert from 'node:assert/strict'
import { box } from '../src/world.js'
import { ROLLING, IDLE } from '../src/sim.js'
import { LastMoments, hasLabelSight } from '../src/clip.js'

function pose(x = 0, face = 3) {
  const bodies = Array.from({ length: 40 }, (_, i) => ({ x: x + i, z: 5, face, speed: 1.5, mode: 1 }))
  const controls = {
    yaw: face,
    pitch: -0.2,
    aim: false,
    observe: false,
    stage: { key: 'private' },
    keys: ['KeyA'],
  }
  return [bodies, controls]
}
const end = { mode: 'clock', phase: 'end', round: 4, roster: [{}, {}], results: [{ id: 3 }, { id: 5 }] }
test('replay never has a scoreboard before the matching round is over and forgets on reset', () => {
  const clip = new LastMoments()
  clip.reset(4)
  for (let i = 0; i < 120; i++) clip.capture(1 / 60, i / 60, ...pose(i))
  assert.equal(clip.ready(end), true)
  for (const invalid of [
    { round: 5 },
    { mode: 'carry' },
    { phase: 'live' },
    { phase: 'count' },
    { results: null },
    { roster: null },
  ]) {
    assert.equal(clip.ready({ ...end, ...invalid }), false)
  }
  assert.ok(!JSON.stringify(clip).includes('private'))
  clip.reset(5)
  assert.deepEqual(clip.frames, [])
  assert.equal(clip.sample(0), null)
  assert.equal(clip.ready(end), false)
})
test('last six seconds use bounded samples at different presentation rates', () => {
  for (const fps of [12, 30, 60, 90, 120]) {
    const clip = new LastMoments()
    const [bodies, controls] = pose()
    for (let i = 0; i < 18 * fps; i++) {
      bodies[0].x = i / fps
      clip.capture(1 / fps, i / fps, bodies, controls)
    }
    assert.ok(clip.frames.length <= 121)
    assert.ok(clip.duration > 5.9 && clip.duration < 6.11)
    assert.ok(clip.sample(0).actors[0].x > 11.7)
    assert.ok(clip.sample(0).actors[0].x < 12.1)
    assert.ok(clip.sample(18).actors[0].x > 17.87)
    assert.equal(clip.sample(0).actors.length, 40)
  }
})
test('interpolation uses short turns and plays events on the first sampled frame', () => {
  const clip = new LastMoments()
  clip.capture(0.1, 22, ...pose(0, 3.1))
  clip.effect({ id: 1, type: 'roll' })
  clip.effect({ id: 2, type: 'wind' })
  clip.effect({ id: 3, type: 'fire' })
  clip.capture(0.1, 22.1, ...pose(1, -3.1))
  const m = clip.sample(0.05)
  assert.ok(Math.abs(m.actors[0].x - 0.5) < 1e-6)
  assert.ok(Math.abs(m.actors[0].face) > 3.13 && Math.abs(m.control.yaw) > 3.13)
  assert.deepEqual(
    clip.frames[1].events.map((e) => e.id),
    [1, 3],
  )
  assert.equal(clip.events.length, 0)
})

test('replay labels respect cover from the lens even if the player sees past a corner', () => {
  const lens = { x: 2, y: 1.6, z: 6 },
    eye = { x: -2, y: 1.43, z: 3 }
  const actor = { x: 0, z: 0, mode: IDLE }
  const wall = box(1, 3, 2, 1, 2.56, 'gift')
  assert.equal(hasLabelSight(lens, actor, [wall]), false)
  assert.equal(hasLabelSight(eye, actor, [wall]), true)
  assert.equal(hasLabelSight(lens, actor, []), true)
  const rail = box(1, 3, 2, 1, 1.44, 'box')
  assert.equal(hasLabelSight(lens, actor, [rail]), true)
  assert.equal(hasLabelSight(lens, { ...actor, mode: ROLLING }, [rail]), false)
})
