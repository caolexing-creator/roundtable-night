import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { Doll } from '../src/toys.js'
import { ROLL, DRAW } from '../src/world.js'
import {
  IDLE,
  WALKING,
  DOZE,
  WIND,
  GUN,
  ROLLING,
  STUN,
  OUT,
  SALUTE,
  SNEEZE,
  actDuration,
} from '../src/sim.js'

const actor = (mode, extra = {}) => ({
  x: 0,
  z: 0,
  face: 0,
  mode,
  speed: mode === WALKING ? 1.95 : 0,
  hitAt: mode === STUN || mode === OUT ? 0 : -50,
  gunAt: 0,
  rollEnd: ROLL,
  rollDir: 0,
  actAt: 0,
  surpriseAt: -50,
  armedRoll: false,
  skin: 0,
  ...extra,
})
const doll = (a, index = 5, lod = 0) => new Doll(new T.Scene(), a, index, lod)
function at(d, bone, x, y, z) {
  d.obj.updateMatrixWorld()
  return new T.Vector3(x, y, z).applyMatrix4(d.joints[bone]).applyMatrix4(d.obj.matrixWorld)
}
// Independently apply every joint as the vertex shader would. Checking
// geometry.boundingBox would miss ears and boots after articulation.
function bounds(d) {
  d.obj.updateMatrixWorld()
  const m = d.joints.map((joint) => new T.Matrix4().multiplyMatrices(d.obj.matrixWorld, joint))
  const { position, dataFx } = d.obj.geometry.attributes
  const p = new T.Vector3()
  let low = Infinity,
    high = -Infinity,
    gun = false
  for (let i = 0; i < position.count; i++) {
    const bone = dataFx.getX(i)
    if (bone === 10) gun = true
    p.fromBufferAttribute(position, i).applyMatrix4(m[bone])
    low = Math.min(low, p.y)
    high = Math.max(high, p.y)
  }
  return { low, high, gun }
}

test('Players and bystanders use the same fox geometry and gestures at every detail level', () => {
  for (const lod of [0, 1, 2]) {
    const a = actor(IDLE),
      player = doll(a, 4, lod),
      bystander = doll({ ...a, skin: 7 }, 4, lod)
    for (const mode of [IDLE, WALKING, DOZE, WIND, SALUTE, SNEEZE]) {
      const input = actor(mode)
      player.update(input, 0.4, 1 / 60, lod)
      bystander.update({ ...input, skin: 7, ai: { kind: 'walk' } }, 0.4, 1 / 60, lod)
      assert.equal(player.obj.geometry, bystander.obj.geometry)
      assert.deepEqual(player.joints, bystander.joints)
      assert.equal(bounds(player).gun, false)
    }
  }
})
test('The three impersonations have readable silhouettes, and a shot startles a sleeping toy too', () => {
  const a = actor(SALUTE),
    d = doll(a)
  d.update(a, 0.47 * actDuration(SALUTE), 1 / 60)
  assert.ok(at(d, 2, -65, -11, 5).y > 1.05, 'salute lifts the right paw to cheek level')
  assert.ok(at(d, 3, 65, -11, 5).y < 0.52)
  d.update(actor(DOZE), 1.1, 1 / 60)
  assert.ok(bounds(d).high < 1.53, 'the ears slump as the key runs down')
  const stopped = d.keyAngle
  d.update(actor(DOZE), 1.2, 0.1)
  assert.equal(d.keyAngle, stopped)
  d.update(actor(DOZE, { surpriseAt: 1.2 }), 1.42, 1 / 60)
  assert.ok(bounds(d).low > 0.16, 'surprised toys spring into the air')
  d.update(actor(SNEEZE), 0.49 * actDuration(SNEEZE), 1 / 60)
  assert.ok(bounds(d).low > 0.24)
  assert.ok(at(d, 2, -65, -11, 5).y > 1.16 && at(d, 3, 65, -11, 5).y > 1.16)
})
test('The visor and gun snap into place before firing, then stow completely', () => {
  const a = actor(GUN),
    d = doll(a)
  d.update(a, 0, 1 / 60)
  assert.equal(bounds(d).gun, false)
  d.update(a, DRAW, 1 / 60)
  assert.equal(bounds(d).gun, true)
  const tip = at(d, 10, -65, -124, 0)
  assert.ok(Math.abs(tip.y - 1.03) < 0.04)
  assert.ok(tip.x > 0.36 && tip.z < -0.8)
  d.kick = DRAW
  d.update(a, DRAW + 0.02, 1 / 60)
  assert.ok(at(d, 10, -65, -124, 0).y > tip.y + 0.11, 'the muzzle kicks above the resting shot line')
  for (let i = 1; i <= 8; i++) d.update(actor(IDLE), DRAW + 0.02 + i / 60, 1 / 60)
  assert.equal(bounds(d).gun, false)
})
test('Rolling keeps the gun only when drawn and never clips the ears or muzzle into the floor', () => {
  for (const armedRoll of [false, true]) {
    const a = actor(ROLLING, { armedRoll, rollDir: 1.2 }),
      d = doll(a)
    for (let i = 0; i <= 36; i++) {
      d.update(a, (ROLL * i) / 36, ROLL / 36, i % 3)
      const { low, high, gun } = bounds(d)
      assert.equal(gun, armedRoll)
      assert.ok(low >= -1e-6 && low < 0.1)
      assert.ok(high < 1.92)
      if (i === 18) assert.ok(at(d, 1, 0, 170, 0).y < at(d, 6, -24, -70, 6).y)
    }
  }
})
test('A final hit topples the toy even when the round clock freezes at impact', () => {
  for (const index of [0, 1]) {
    const a = actor(OUT),
      d = doll(a, index)
    for (let i = 0; i < 35; i++) d.update(a, 0, 1 / 60)
    const { low, high } = bounds(d)
    assert.ok(Math.abs(low) < 1e-6 && high < 1.2)
    assert.ok(Math.abs(d.obj.rotation.z) > 1.5)
  }
})

test('Both palms stay on the rails through a turn, a one-sided jump and a toppling load', () => {
  for (const front of [true, false]) {
    const d = doll({ face: 0 }, front ? 0 : 1)
    for (const roll of [0, 0.22, -0.38, 0.78, -1.05, 3.8]) {
      const pitch = front ? 0.34 : -0.17,
        face = 0.65
      const turn = new T.Matrix4()
        .makeRotationFromEuler(new T.Euler(pitch, -face, roll, 'YXZ'))
        .setPosition(0.6, 3.7, -21)
      const along = front ? -1.8 : 1.8
      const center = new T.Vector3(0, 0, along).applyMatrix4(turn)
      const a = {
        x: center.x,
        z: center.z,
        face,
        speed: 1.85,
        carry: { front, pitch, roll, brace: true, jump: front ? 0.88 : 0, shake: 0.67 },
      }
      d.update(a, 12, 0.04)
      d.obj.position.y += center.y - 1
      for (const side of [-1, 1]) {
        const palm = at(d, side < 0 ? 2 : 3, side * 65, -11, 5)
        const target = new T.Vector3(-side * 0.49, 0, along).applyMatrix4(turn)
        assert.ok(palm.distanceTo(target) < 1e-6)
      }
      if (!front && Math.abs(roll) < 0.45) assert.ok(Math.abs(bounds(d).low - (center.y - 1)) < 0.001)
    }
  }
})
