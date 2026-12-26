import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Raycaster, Vector3, Box3 } from 'three'
import { carryRoad, carryHazards, CARRY_LENGTH, CARRY_CHECKPOINTS } from '../src/carry.js'
import { createMountain } from '../src/moonrise.js'

const scene = new Scene()
const update = createMountain(scene)
const setStage = (s, t, actors = []) => {
  const checkpoint = CARRY_CHECKPOINTS[carryRoad(s).section]
  update({ t, actors, checkpoint, progress: s, obstacles: carryHazards(t) }, 1 / 60)
  scene.updateMatrixWorld(true)
}

test('the rendered deck and its two unguarded edges follow the entire playable route', () => {
  const ray = new Raycaster()
  const down = new Vector3(0, -1, 0)
  const staticMeshes = scene.children.filter((m) => m.name && !/^(bar|bumper) /.test(m.name))
  for (const m of staticMeshes) m.geometry.computeBoundingBox()
  for (let s = -4; s <= CARRY_LENGTH + 3; s += 0.75) {
    setStage(s, s / 2)
    const road = carryRoad(s)
    const deck = scene.getObjectByName('Bridge ' + road.section)
    assert.ok(deck.visible)
    for (const side of [-1, 0, 1]) {
      const x = road.x + side * (road.width / 2 - 0.14)
      ray.set(new Vector3(x, road.y + 2.61, road.z), down)
      const hit = ray.intersectObjects(staticMeshes, false)[0]
      assert.ok(hit && Math.abs(hit.point.y - road.y) < 0.08, 'unexpected step or decoration at ' + s)
    }
  }
})

test('the warning strip lights only on the exposed side of an off-centre carrier', () => {
  const s = 60,
    road = carryRoad(s)
  const edge = scene.getObjectByName('Bridge ' + road.section).material.uniforms.edgeRisk.value
  for (const side of [-1, 0, 1]) {
    setStage(s, 35, [{ x: road.x + (side * road.width) / 2, z: road.z }])
    assert.equal(edge.x > 0.99, side === -1)
    assert.equal(edge.y > 0.99, side === 1)
  }
})

test('low bars and moving mallets retain the authoritative course position and footprint', () => {
  for (const t of [0, 1.6, 4.22, 27.74])
    for (const o of carryHazards(t)) {
      setStage(-o.z, t)
      const mesh = scene.getObjectByName(o.kind + ' ' + o.id)
      assert.ok(mesh.visible)
      assert.deepEqual(mesh.position.toArray(), [o.x, o.y, o.z])
      const size = new Box3().setFromObject(mesh).getSize(new Vector3())
      assert.ok(
        Math.abs(size.x - o.w) < 0.22 && Math.abs(size.y - o.h) < 0.12 && Math.abs(size.z - o.d) < 0.15,
      )
    }
})

test('only a confirmed mallet hit compresses the local spring, which returns to shape', () => {
  const [here, other] = carryHazards(0).filter((o) => o.kind === 'bumper')
  const find = (o) => scene.getObjectByName('bumper ' + o.id)
  const at = (t, kind) =>
    update({ t, progress: -here.z, checkpoint: 27, events: [{ type: 'bump', kind, t: 6 }] }, 1 / 60)
  at(6.15, 'bar')
  assert.equal(find(here).scale.y, 1)
  at(6.15, 'bumper')
  assert.ok(find(here).scale.y < 0.8)
  assert.equal(find(here).scale.x, 1)
  assert.equal(find(other).scale.y, 1)
  at(6.63, 'bumper')
  assert.equal(find(here).scale.y, 1)
})
