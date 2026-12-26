import test from 'node:test'
import assert from 'node:assert/strict'
import { Raycaster, Vector3 } from 'three'
import {
  HALF_X,
  HALF_Z,
  R,
  collisionSet,
  distance,
  firstWall,
  hitBox,
  moveOut,
  solids,
  stations,
  trainAt,
  trainCenter,
  trainFront,
  trainPeriod,
  vector,
} from '../src/world.js'
import { trainModel } from '../src/playroom.js'

test('each major hiding place blocks shots and the entire standing fox from every side', () => {
  const cover = solids.filter((b) => b.y === 0 && b.h >= 2.3 && Math.min(b.w, b.d) >= 2.2)
  assert.ok(cover.length >= 10)
  for (const b of cover) {
    // The corners of a conservative box around a walking or dozing fox, including
    // the ears, tail and brass key. Test gun height and a raised camera.
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const depth = (dx ? b.w : b.d) / 2
      const fox = { x: b.x - dx * (depth + 0.72), z: b.z - dz * (depth + 0.72) }
      const moved = { ...fox }
      moveOut(moved, solids)
      assert.ok(distance(fox, moved) < 1e-6, 'no room to stand behind ' + b.kind)
      for (const y of [1.03, 2.86])
        for (const offset of [-1.5, 0, 1.5]) {
          const eye = { x: b.x + dx * (depth + 3) + dz * offset, y, z: b.z + dz * (depth + 3) - dx * offset }
          for (const x of [-0.88, 0.88])
            for (const z of [-0.88, 0.88])
              for (const high of [0.04, 1.94]) {
                const corner = { x: fox.x + x, y: high, z: fox.z + z }
                const wall = hitBox(eye, vector(eye, corner), b)
                assert.ok(
                  wall < Math.hypot(distance(eye, corner), eye.y - corner.y),
                  b.kind + ' leaves a silhouette',
                )
              }
        }
    }
  }
})

test('the back lanes and both platforms remain connected even when the train crosses the room', () => {
  assert.ok(solids.every((b) => Math.abs(b.z) - b.d / 2 > 1.8))
  assert.equal(stations.length, 2)
  for (const t of [0, trainCenter - 2, trainCenter, trainCenter + 2]) {
    const boxes = collisionSet(t)
    const free = new Set()
    // Leave a little extra beyond collision radius for a practical route.
    const stride = 256
    for (let col = 0; col < HALF_X * 8; col++)
      for (let row = 0; row < HALF_Z * 8; row++) {
        const a = { x: col * 0.25 - HALF_X, z: row * 0.25 - HALF_Z }
        const p = { ...a }
        moveOut(p, boxes, R + 0.06)
        if (distance(p, a) < 1e-5) free.add(row * stride + col)
      }
    assert.ok(free.size > 5000)
    const queue = [free.values().next().value]
    free.delete(queue[0])
    for (let i = 0; i < queue.length; i++)
      for (const d of [-1, 1, -stride, stride]) if (free.delete(queue[i] + d)) queue.push(queue[i] + d)
    assert.equal(free.size, 0, 'isolated floor behind a prop at t=' + t)
  }
})

test('a train at the whistle is solid between carriages at foot, gun and ear height', () => {
  const { root } = trainModel()
  const hull = trainAt(trainCenter)
  assert.equal(hull.x, 0)
  assert.deepEqual(trainAt(trainCenter + trainPeriod), hull)
  assert.equal(trainAt(trainCenter + 6), null)
  root.position.x = trainFront(trainCenter)
  root.updateMatrixWorld(true)
  const ray = new Raycaster()
  for (let i = 1; i < 48; i++)
    for (const s of [-1, 1])
      for (const y of [0.12, 0.35, 1.03, 1.8, 2.25]) {
        const eye = new Vector3(hull.x0 + (i * hull.w) / 48, y, 3 * s),
          dir = new Vector3(0, 0, -s)
        ray.set(eye, dir)
        const visible = ray.intersectObject(root, false)[0]
        assert.ok(visible, 'visible gap at x=' + eye.x + ' y=' + y)
        const physical = firstWall(eye, dir, [hull])
        assert.ok(Math.abs(visible.distance - physical) < 0.115)
      }
})
