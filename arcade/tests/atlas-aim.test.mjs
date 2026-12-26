import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera } from 'three'
import { layout, miniature, timeOfDay } from '../src/atlas.js'
import { Stage } from '../src/stage.js'
import { box } from '../src/world.js'
import { WALKING, OUT } from '../src/sim.js'

test('three native atlas destinations stay inside the viewport and do not steal each other’s clicks', () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [412, 854],
    [768, 1024],
    [844, 390],
    [1366, 768],
    [1920, 1080],
  ]) {
    const top = h < 450 ? 46 : 105,
      foot = h < 450 ? 51 : 72
    const { zones } = layout(w, h, top, foot)
    assert.deepEqual(
      zones.map((z) => z.id),
      ['avalon', 'undercover', 'cipher'],
    )
    for (const a of zones) {
      assert.ok(a.left >= 0 && a.top >= top && a.left + a.width <= w && a.top + a.height < h - foot)
      assert.ok(a.height >= 44 && a.width >= 44)
      for (const b of zones)
        if (a !== b)
          assert.ok(
            a.left + a.width <= b.left ||
              b.left + b.width <= a.left ||
              a.top + a.height <= b.top ||
              b.top + b.height <= a.top,
          )
    }
  }
})
test('all hall dioramas and four times of day remain available', () => {
  for (const game of ['avalon', 'undercover', 'cipher']) {
    const { faces, glows } = miniature(game, true)
    assert.ok(faces.length > 500 && glows.length > 0)
    assert.ok(faces.every((f) => f.center.every(Number.isFinite)))
  }
  for (const [hour, name] of [
    [1, 'night'],
    [6, 'dawn'],
    [12, 'day'],
    [18, 'dusk'],
    [21, 'night'],
  ])
    assert.equal(timeOfDay(new Date(2026, 0, 2, hour)).id, name)
})
function view(actors) {
  const stage = Object.create(Stage.prototype)
  const cam = new PerspectiveCamera(56, 1, 0.047, 80)
  cam.position.set(0, 1.05, 6)
  cam.lookAt(0, 1.05, 0)
  cam.updateMatrixWorld()
  Object.assign(stage, {
    cam,
    colliders: [],
    players: [],
    actors: [{ x: 0, z: 4, mode: 0 }, ...actors],
    myId: 0,
    viewYaw: 0,
    t: 2,
    latency: 0.08,
  })
  return stage
}
test('a clear direct hit on the back row takes priority over padding on a nearer toy', () => {
  const a = { x: 0.448, z: 1, mode: 0 },
    b = { x: 0, z: -2, mode: 0 }
  for (const order of [
    [a, b],
    [b, a],
  ]) {
    const v = view(order)
    assert.equal(v.point().z, -2)
    v.colliders = [box(0, -0.5, 3, 0.6, 3, 'block')]
    assert.notEqual(v.point().z, -2)
  }
  assert.equal(view([a]).point().z, 1)
  assert.equal(view([{ ...a, x: 0, mode: OUT }, b]).point().z, -2)
})
test('tapping leads running targets only as far as their next obstacle, observing leaves the crosshair alone', () => {
  const v = view([{ x: 0, z: 0, face: 1.57, mode: WALKING, speed: 1.95, vx: 1.95, vz: 0 }])
  assert.ok(v.point().x > 0.5)
  assert.equal(v.point(0, 0, false).x, 0)
  v.colliders = [box(1, 0, 0.9, 1, 3, 'block')]
  assert.ok(v.point().x < 0.32)
})
