import * as T from 'three'
import { Parts, C, woodMaterial } from './geometry.js'
import { makeAnimal } from './animal-models.js'
import { clamp, turn, ROLL, DRAW, damp } from './world.js'
import { WALKING, ROLLING, GUN, WIND, DOZE, STUN, OUT, SALUTE, SNEEZE, FOX, actDuration } from './sim.js'
const geom = new Map()
const JOINT_COUNT = 14
const scale = 1 / 210,
  PI = Math.PI
const tmp = new T.Matrix4(),
  rot = new T.Euler()
const smooth = (x) => {
  x = clamp(x, 0, 1)
  return x * x * (3 - 2 * x)
}
function blaster(b) {
  b.box(-65, -16, 1, 16, 23, 47, C.brown)
  b.box(-65, -32, 0, 33, 59, 34, 0xe49432, 0.22)
  b.box(-65, -58, 0, 24, 61, 23, C.ocean)
  for (let i = 0; i < 5; i++) b.cyl(-65, -50 - i * 8, 0, 16, 4, C.gold, 10, 'y', 0.3)
  b.cyl(-65, -94, 0, 20, 19, 0x25bcb3, 10, 'y', 0.23)
  b.cyl(-65, -104, 0, 13, 3, C.black, 10, 'y')
  b.box(-65, -113, 0, 11, 16, 11, 0xfc9635)
  b.box(-65, -122, 0, 24, 5, 24, 0xffb23e)
}
// Against a tall wall the follow camera pushes to eye height. Reuse the
// physical toy gun at that distance so the player never loses the draw.
export function handBlaster() {
  const b = new Parts()
  b.at(65, 0, 0, 0, () => blaster(b), Math.PI / 2)
  b.box(0, -19, 3, 28, 29, 29, C.pale)
  b.box(0, -29, 28, 32, 32, 36, C.pine)
  b.box(0, -27, 16, 34, 35, 7, C.gold, 0.31)
  const gun = b.mesh(woodMaterial())
  gun.scale.setScalar(0.00178)
  gun.visible = false
  return gun
}
// The suit ships with eight authored joints. Reuse the fox's own stepped
// ears and six tail blocks, binding them without adding a separate draw call.
function boneOf(f, armed) {
  const base = f.bone?.[3] || 0
  if (base === 0 && f.center[2] < 0 && f.rgb[0] === 255) return 11
  if (base === 1 && f.vertices.every(([x, y, z]) => Math.abs(x) >= 23 && y >= 209 && Math.abs(z) <= 28))
    return f.center[0] < 0 ? 12 : 13
  // The visor joint is free when the weapon is stowed. Bind only the
  // eight eye voxels to it so the toys can blink and actually close their eyes.
  if (
    !armed &&
    base === 1 &&
    f.vertices.every(([x, y, z]) => Math.abs(x) <= 46 && Math.abs(x) >= 22 && y >= 151 && y <= 179 && z >= 62)
  )
    return 9
  return base
}
function piece(lod = 0, armed = false) {
  const key = lod + Number(armed) * 3
  if (geom.has(key)) return geom.get(key)
  const b = new Parts()
  for (const f of makeAnimal(FOX)) {
    const bone = boneOf(f, armed)
    if (lod && bone < 12) {
      // Keep both ear tips even at a distance. Head, suit and limb shapes
      // are always shared between players and bystanders, even in low quality.
      const size = [0, 1, 2]
        .map((j) => {
          const a = f.vertices.map((v) => v[j])
          return Math.max(...a) - Math.min(...a)
        })
        .sort((a, b) => b - a)
      if (size[0] * size[1] < (lod === 1 ? 128 : 380) && !(f.double || f.material === 1)) continue
    }
    if (f.double)
      b.face(
        [...f.vertices].reverse(),
        f.rgb.map((x) => x / 255),
        0.35,
        f.normal.map((x) => -x),
        bone,
      )
    b.face(
      f.vertices,
      f.rgb.map((x) => x / 255),
      f.material === 1 ? 0.63 : f.material === 2 ? 0.18 : 0,
      f.normal,
      bone,
    )
  }
  // A brass shank and a real double loop.
  b.box(0, 28, -43, 48, 38, 13, C.brown)
  b.box(0, 28, -53, 38, 29, 11, C.gold, 0.12)
  if (!lod) b.cyl(0, 28, -60, 13, 8, C.iron, 10, 'z')
  b.bone = 8
  b.cyl(0, 28, -78, 8, 40, C.gold, lod ? 5 : 10, 'z', 0.38)
  if (!lod) b.cyl(0, 28, -94, 11, 10, 0xffcc69, 10, 'z', 0.5)
  for (const s of [-1, 1]) {
    b.ring(s * 20, 28, -100, 19, 9, 9, 0xffc55b, lod ? 7 : 14, 0.21)
    if (!lod) b.ring(s * 20, 28, -104, 18, 2, 2, C.pale, 14, 0.5)
  }
  if (armed) {
    // The visor springs down from the hairline.
    b.bone = 9
    const visor = 87
    b.box(0, 167, visor - 3, 159, 39, 15, 0x17162b)
    b.box(0, 185, visor + 2, 156, 5, 10, C.gold, 0.4)
    // The back strap and brass clasp make the snap legible from behind.
    b.box(0, 167, -70, 162, 20, 9, 0x17162b)
    b.box(0, 174, -75, 158, 3, 2, C.gold, 0.31)
    b.box(0, 167, -76, 31, 23, 5, C.gold, 0.35)
    b.box(0, 167, -79, 19, 13, 3, C.night)
    for (const s of [-1, 1]) {
      b.box(s * 76, 167, 9, 11, 19, 163, 0x18172d)
      b.box(s * 80, 168, 53, 6, 24, 23, C.gold)
      b.box(s * 36, 163, visor + 5, 63, 36, 8, 0x262440)
      b.box(s * 36 - 7, 173, visor + 10, 31, 4, 2, 0x827fa2, 0.7)
    }
    // The blaster is attached to the actor's right wrist.
    b.bone = 10
    blaster(b)
  }
  const built = b.geo()
  built.boundingSphere = new T.Sphere(new T.Vector3(0, 90, 0), 245)
  built.userData.contact = contacts(built)
  geom.set(key, built)
  return built
}
function hinge(target, parent, x, y, z, a = 0, b = 0, c = 0) {
  target.makeRotationFromEuler(rot.set(a, b, c, 'YXZ'))
  const m = target.elements
  target.setPosition(
    x - m[0] * x - m[4] * y - m[8] * z,
    y - m[1] * x - m[5] * y - m[9] * z,
    z - m[2] * x - m[6] * y - m[10] * z,
  )
  if (parent) target.premultiply(parent)
  return target
}
// A time window with an eased attack, hold and release. Its time argument
// comes from the public action record, never the local controls or camera.
const beat = (t, start, peak, release, end) =>
  smooth((t - start) / (peak - start)) * smooth((end - t) / (end - release))
const pulse = (t, start, peak, end) => beat(t, start, peak, peak, end)
const cycle = (t, start, end) => clamp((t - start) / (end - start), 0, 1)
const tmpVector = new T.Vector3(),
  tmpVector2 = new T.Vector3(),
  basis = new T.Matrix4()

// Most of the time only a boot can touch the ground. Tumbles and comic
// knockdowns can land on *any* part of the doll, including the ear tips.
// Cache unique vertices per bone when the shared geometry is built.
function contacts(geo) {
  const bins = Array.from({ length: JOINT_COUNT }, () => new Map())
  const { position: p, dataFx } = geo.attributes
  for (let i = 0; i < p.count; i++) {
    const pt = [p.getX(i), p.getY(i), p.getZ(i)]
    bins[dataFx.getX(i)].set(pt.join(','), pt)
  }
  return bins.map((bin) => Float32Array.from([...bin.values()].flat()))
}
function grounding(d, rotation, all = !!rotation) {
  const points = d.obj.geometry.userData.contact
  let floor = Infinity
  for (let b = all ? 0 : 6; b < (all ? points.length : 8); b++) {
    const m = (rotation ? tmp.multiplyMatrices(rotation, d.joints[b]) : d.joints[b]).elements
    const vertices = points[b]
    for (let n = 0; n < vertices.length; n += 3) {
      floor = Math.min(floor, m[1] * vertices[n] + m[5] * vertices[n + 1] + m[9] * vertices[n + 2] + m[13])
    }
  }
  return -floor
}

// Both endpoints of the two rails use the same physical grip. Solve the arm
// from the posed shoulder to the palm centre without moving either endpoint.
const palmAxis = new T.Vector3(),
  armTurn = new T.Quaternion()
function grip(arm, torso, side, height, lag, pitch) {
  const shoulder = tmpVector.set(65 * side, 66, 0).applyMatrix4(torso)
  const offset = (side * 0.49) / scale
  const tilt = offset * Math.sin(lag)
  const delta = tmpVector2
    .set(offset * Math.cos(lag), height - tilt * Math.cos(pitch), tilt * Math.sin(pitch))
    .sub(shoulder)
  // Palm centre in the authored model is (±65, -11, 5), 77 below its hinge.
  const reach = Math.sqrt(Math.max(1, delta.lengthSq() - 25))
  armTurn.setFromUnitVectors(palmAxis.set(0, -reach, 5).normalize(), delta.normalize())
  arm.makeRotationFromQuaternion(armTurn).scale(palmAxis.set(1, reach / 77, 1))
  const origin = tmpVector2.set(65 * side, 66, 0).applyMatrix4(arm)
  arm.setPosition(shoulder.sub(origin))
}
function bearer(d, a, time, dt, lod) {
  const { front, pitch = 0, roll = 0, jump = 0, brace = false, shake = 0 } = a.carry
  const j = d.joints,
    obj = d.obj
  obj.geometry = piece(lod)
  d.mat.uniforms.flash.value = 0
  const air = smooth(jump / 0.96)
  const tremor = Math.sin(24 * time + (front ? 0 : 1.34)) * shake
  const speed = clamp(a.speed || 0, 0, 4)
  d.brace += ((brace ? 1 : 0) - d.brace) * damp(dt, 16)
  d.stride += (clamp(speed / 1.92, 0, 1) - d.stride) * damp(dt, 21)
  d.stepPhase += dt * Math.min(16, 6.8 * speed)
  const march = d.stride * (1 - air) * (0.99 - 0.32 * d.brace)
  const step = Math.sin(d.stepPhase) * march
  const flick = Math.sin(2 * d.stepPhase) * march
  const bob = Math.sin(2.9 * time + (front ? 0 : 1.8))
  const crouch = 1.48 * d.brace * (1 - air) + 1.04 * air
  for (let k = 0; k < 2; k++) {
    const s = k === 0 ? -1 : 1
    const lift = Math.max(0, s * Math.cos(d.stepPhase)) * march
    hinge(
      j[4 + k],
      null,
      s * 24,
      -20,
      0,
      -0.69 * step * s - 0.61 * lift - crouch + s * 0.21 * air,
      s * (0.07 + 0.08 * d.brace),
      s * (0.09 + 0.38 * d.brace + 0.18 * air + 0.13 * shake),
    )
    hinge(j[6 + k], j[4 + k], s * 24, -47, 0, 0.9 * lift + crouch + (0.23 + 0.11 * s) * air)
  }
  // Rotate about the long axis of the poles. The inverse pitch leaves the
  // bearers upright on a slope, even when only one end is airborne.
  // On small wobbles the arms absorb some of the roll to plant the boots.
  // A tipping load pulls the whole body around, still anchored at both palms.
  const lag = 0.54 * roll * (1 - smooth((Math.abs(roll) - 0.13) / 0.66))
  obj.rotation.set(-pitch, PI - a.face, -roll + lag, 'YXZ')
  obj.rotateX(pitch)
  basis.makeRotationFromQuaternion(obj.quaternion)
  const floor = grounding(d, basis, false)
  const up = basis.elements[5]
  // Support the feet on normal slopes. When the load tips right over, stay
  // attached to the rails instead of stretching the toy through the deck.
  const height = clamp((1 / scale - floor - 18 * air) / Math.max(0.1, up), 99, 155)
  const torso = hinge(
    j[0],
    null,
    0,
    -20,
    0,
    0.078 + (front ? 0.06 : 0) + 0.17 * d.brace + 0.09 * air + 0.027 * bob + 0.06 * tremor,
    -0.04 * step,
    0.062 * step + 0.057 * tremor,
  )
  hinge(
    j[1],
    torso,
    0,
    98,
    0,
    -0.032 + 0.045 * flick - 0.16 * air + 0.06 * d.brace - 0.15 * pitch,
    0.09 * bob + 0.056 * step,
    -0.08 * step + 0.1 * tremor + 0.13 * Math.sin(roll),
  )
  for (let k = 0; k < 2; k++) {
    const s = k === 0 ? -1 : 1
    grip(j[2 + k], torso, s, height, lag, pitch)
    hinge(
      j[12 + k],
      j[1],
      s * 50,
      216,
      0,
      -0.13 + 0.14 * flick - 0.3 * air + 0.19 * tremor,
      0,
      -s * (0.44 * d.brace + 0.37 * air + 0.39 * shake + 0.05 * bob),
    )
  }
  d.keyAngle += dt * (0.84 + march * 5.8 + shake * 11 - 2.1 * d.brace)
  hinge(j[8], torso, 0, 28, -52, 0, 0, d.keyAngle)
  hinge(
    j[11],
    torso,
    19,
    -28,
    -36,
    0.12 * step - 0.32 * d.brace + 0.14 * air,
    0.32 * step + 0.12 * bob + 0.38 * tremor,
    0.3 * air,
  )
  const blink = pulse((time + d.i * 0.73) % 3.97, 0, 0.055, 0.14)
  const shut = Math.max(0.92 * blink, 0.35 * d.brace, 0.75 * shake)
  j[9].copy(j[1]).multiply(tmp.makeScale(1, 1 - shut, 1).setPosition(0, 164 * shut, 0))
  const midpoint = tmpVector.set(0, height * scale, 0).applyQuaternion(obj.quaternion)
  obj.position.set(a.x - midpoint.x, 1 - midpoint.y, a.z - midpoint.z)
}

export class Doll {
  constructor(scene, a, index, lod = 0) {
    this.skin = FOX
    this.i = index
    this.joints = Array.from({ length: JOINT_COUNT }, () => new T.Matrix4())
    this.mat = woodMaterial(this.joints)
    this.obj = new T.Mesh(piece(lod), this.mat)
    this.visibility = 1
    this.obj.scale.setScalar(scale)
    scene.add(this.obj)
    this.keyAngle = (index * 1.87) % (2 * PI)
    this.stepPhase = index * 4.1
    this.brace = 0
    this.gun = this.stride = this.sleep = this.wind = this.fallen = 0
    this.yaw = a.face
    this.kick = this.lastTime = -200
  }
  update(a, time, dt, lod = 0, shown = 1) {
    this.mat.uniforms.shown.value = shown
    if (a.carry) return bearer(this, a, time, dt, lod)
    const j = this.joints
    const aiming = a.mode === GUN,
      rolling = a.mode === ROLLING
    const flop = a.mode === STUN || a.mode === OUT
    const down = this.i % 2 ? 1 : -1
    const age = time - a.hitAt
    // The winning shot freezes the server clock at the moment of impact.
    this.fallen = a.mode === OUT ? Math.max(age, this.fallen + dt) : 0
    const hitAge = a.mode === OUT ? this.fallen : age
    const hit = clamp(1 - hitAge / 0.28, 0, 1)
    const fall = flop
      ? smooth((hitAge - 0.04) / 0.27) * (a.mode === OUT ? 1 : smooth((1.12 - hitAge) / 0.28))
      : 0
    const cold = Math.abs(time - this.lastTime) > 0.25
    this.lastTime = time
    const wheel = rolling ? clamp(1 - (a.rollEnd - time) / ROLL, 0, 1) : 0
    const tuck = beat(wheel, 0, 0.24, 0.7, 0.98)
    const land = pulse(wheel, 0.72, 0.88, 1)
    const spin = cycle(wheel, 0.045, 0.91)
    const armedRoll = rolling && a.armedRoll
    // Compress, snap, lock. The muzzle has settled by the simulation's DRAW.
    const draw = aiming ? (time - a.gunAt) / DRAW : -1
    const load = pulse(draw, 0, 0.2, 0.48)
    const snap = pulse(draw, 0.34, 0.67, 0.96)
    if (aiming) this.gun = smooth((draw - 0.14) / 0.51)
    else if (rolling || cold || flop) this.gun = armedRoll ? 1 : 0
    else this.gun = Math.max(0, this.gun - dt * 9)
    const gun = this.gun
    const recoil = (aiming ? 1 : 0) * clamp(1 - (time - this.kick) / 0.23, 0, 1) ** 2
    const armed = gun > 0.01
    this.obj.geometry = piece(lod, armed)
    const quiet = !(aiming || rolling || flop)
    const salute = a.mode === SALUTE ? (time - a.actAt) / actDuration(SALUTE) : -1
    const attention = beat(salute, 0.02, 0.16, 0.78, 1)
    const paw = beat(salute, 0.11, 0.24, 0.8, 0.965)
    const saluteSnap = pulse(salute, 0.19, 0.26, 0.37)
    const cock = beat(salute, 0.4, 0.51, 0.66, 0.82)
    // A hiccup has a conspicuous wind-up. A shot skips straight to the
    // spring release for everybody nearby, including a disguised player.
    const hiccup = a.mode === SNEEZE ? (time - a.actAt) / actDuration(SNEEZE) : -1
    const surprise = quiet && a.surpriseAt >= 0 ? (time - a.surpriseAt) / 0.65 : -1
    const startled = surprise >= 0 && surprise < 1
    const hic = startled ? 0.23 + 0.77 * surprise : hiccup
    const breath = pulse(hic, 0.0, 0.13, 0.25)
    const pop = beat(hic, 0.22, 0.36, 0.56, 0.76)
    const bounce = cycle(hic, 0.26, 0.725)
    const hop = 4 * bounce * (1 - bounce)
    const squash = pulse(hic, 0.56, 0.73, 0.88)
    const wobble = pulse(hic, 0.72, 0.855, 1)
    // The winding key drives an intentionally stop-start march. Individual
    // offsets belong to anonymous toys, and never depend on seat identity.
    const moving = a.mode === WALKING || aiming
    const travel = moving ? clamp(a.speed / 1.85, 0, 1) : 0
    this.stride += (travel - this.stride) * (cold ? 1 : damp(dt, 21))
    this.stepPhase += dt * Math.min(16, 6.94 * a.speed)
    this.wind += ((a.mode === WIND ? 1 : 0) - this.wind) * (cold ? 1 : damp(dt, 14))
    this.sleep += ((a.mode === DOZE ? 1 : 0) - this.sleep) * (cold ? 1 : damp(dt, a.mode === DOZE ? 12 : 22))
    const sleep = this.sleep * (1 - pop)
    const wind = this.wind * (1 - pop)
    const stride = this.stride * (1 - tuck) * (1 - pop) * (1 - fall)
    const s = Math.sin(this.stepPhase),
      c = Math.cos(this.stepPhase)
    const step = stride * (1.35 * s - 0.35 * s * s * s)
    const sway = Math.sin(time * 1.67 + this.i * 2.41)
    const watch = (1 - sleep) * (1 - wind) * (1 - gun) * (1 - tuck) * (1 - fall) * (1 - attention) * (1 - pop)
    const scan = clamp(Math.sin(time * 1.84 + this.i * 4.23) * 2.4, -1, 1) * watch
    const crank = Math.sin(time * 13 + this.i)
    const tick = clamp(Math.sin(this.stepPhase * 2) * 1.7, -1, 1)
    const spring = (1 - sleep) * (1 - fall)
    this.keyAngle +=
      dt *
      spring *
      (0.91 + stride * (4.62 + 3.33 * tick) - wind * 18 + pop * 32 + gun * 6.1 + attention * 2.4)
    this.yaw = turn(this.yaw, rolling ? a.rollDir : a.face, cold ? 1 : damp(dt, rolling ? 45 : 26))

    const bend = 0.14 * step + 0.032 * sway * watch - 0.23 * recoil + 0.16 * wind * crank
    const bow =
      0.31 * sleep + 0.19 * wind + 0.18 * load + 0.25 * tuck + 0.21 * land + 0.28 * squash + 0.085 * breath
    const torso = hinge(
      j[0],
      null,
      0,
      -20,
      0,
      bow + 0.055 * stride - 0.09 * pop - 0.13 * recoil - 0.16 * hit - 0.11 * attention - 0.08 * snap,
      -0.09 * step + 0.1 * wind * crank - 0.07 * recoil,
      -0.64 * bend + 0.16 * pop * sway - 0.045 * fall * down,
    )
    hinge(
      j[1],
      torso,
      0,
      98,
      0,
      0.46 * sleep +
        0.15 * wind +
        0.087 * wind * crank +
        0.34 * tuck -
        0.085 * attention +
        0.06 * gun -
        0.22 * breath -
        0.09 * pop -
        0.17 * recoil +
        0.26 * squash -
        0.09 * wobble +
        0.125 * tick * stride * (1 - gun),
      0.31 * scan + 0.13 * step * (1 - gun) - 0.39 * cock + 0.18 * breath,
      0.16 * sleep +
        0.08 * sway * watch -
        0.59 * bend -
        0.34 * cock +
        0.13 * saluteSnap -
        0.23 * wobble +
        0.045 * fall * down,
    )
    // Move just the head a little on alternate ticks, like a loose neck peg.
    const peck = (1 - gun) * stride * (0.5 + 0.5 * tick)
    j[1].multiply(tmp.makeTranslation(0, -4 * peck, 16 * peck))
    const wide = 0.094 + 0.12 * stride + 0.23 * wind + 0.29 * gun + 0.18 * sleep
    const reach = gun * (1 - tuck)
    const crouch = Math.min(
      1.78,
      1.47 * sleep + 0.94 * load + 1.26 * squash + 0.33 * wind + 0.21 * reach + 1.12 * land,
    )
    for (let k = 0; k < 2; k++) {
      const side = k === 0 ? -1 : 1
      const lift = Math.max(0, c * side) * stride
      const wave = Math.sin(hic * 27 + side * 1.35) * pop
      const saluteArm = k === 0 ? paw * (1 - pop) : 0
      const armSwing = side * (0.85 * step + 0.56 * wind * crank)
      const armPitch = armSwing * (1 - gun) - 0.09 - 1.24 * wind + 0.23 * sleep - 0.29 * breath
      hinge(
        j[2 + k],
        torso,
        side * 65,
        66,
        0,
        armPitch * (1 - reach) * (1 - saluteArm) * (1 - pop) +
          reach * (k === 0 ? -2.5 - 0.19 * snap - 0.2 * recoil : -1.44) -
          1.03 * tuck -
          0.31 * fall +
          0.41 * wave,
        0.12 * step - 0.18 * reach * (k === 0 ? 0 : 1),
        side *
          (wide +
            2.53 * saluteArm +
            0.22 * saluteSnap +
            2.36 * pop +
            0.32 * wave +
            (side === down ? 0.64 : -0.12) * fall +
            0.18 * load),
      )
      // Spring-loaded sleeves extend from the shoulders for the salute
      // and the flailing-paws phase of a hiccup.
      const extend = 0.23 * saluteArm + 0.46 * pop
      if (extend) j[2 + k].multiply(tmp.makeScale(1, 1 + extend, 1).setPosition(0, -66 * extend, 0))
      const high = lift * (1 - 0.44 * reach)
      hinge(
        j[4 + k],
        null,
        side * 24,
        -20,
        0,
        -0.75 * step * side - 0.88 * high - crouch - 1.57 * tuck - pop * (0.26 + 0.47 * side) - 0.33 * fall,
        side * (0.048 + 0.11 * reach),
        side * (0.032 + 0.21 * reach + 0.47 * pop + 0.18 * hit + 0.06 * wind + 0.39 * fall),
      )
      hinge(
        j[6 + k],
        j[4 + k],
        side * 24,
        -47,
        0,
        1.13 * high + 1.05 * crouch + 1.27 * tuck + 0.46 * pop + 0.21 * fall,
      )
      // The ears lag the torso, flop at a sudden stop and flatten in a roll.
      const flick = pulse((time + this.i * 0.61 + k * 0.15) % 2.8, 0, 0.074, 0.24)
      hinge(
        j[12 + k],
        j[1],
        side * 50,
        216,
        0,
        0.12 * step -
          0.96 * tuck -
          1.09 * fall -
          0.35 * gun -
          0.8 * recoil +
          0.25 * flick * watch -
          0.64 * breath +
          0.43 * wave +
          0.31 * wind * crank,
        side * 0.04 * sway,
        -side *
          (1.07 * sleep + 0.42 * squash + 0.21 * pop + 0.52 * flick * watch + (k === 0 ? 0.49 : 0.08) * cock),
      )
    }
    hinge(j[8], torso, 0, 28, -52, 0, 0, this.keyAngle)
    if (tuck) j[8].multiply(tmp.makeTranslation(0, 0, 45 * tuck))
    hinge(
      j[11],
      torso,
      19,
      -28,
      -36,
      0.24 * step - 0.43 * sleep + 0.45 * pop - 0.51 * tuck + 0.12 * wind * crank,
      0.44 * step + 0.17 * sway * watch + 0.36 * wind * crank - 0.47 * recoil,
      0.36 * attention + 0.52 * pop - 0.26 * fall,
    )
    if (armed) {
      j[9].copy(j[1]).multiply(tmp.makeTranslation(0, 57 * (1 - gun) - 6 * snap + 4 * recoil, -2 * (1 - gun)))
      // Keep the barrel level independent of the shoulder. Lock its grip to
      // the moving paw, then fold it against the sleeve while somersaulting.
      const hand = tmpVector.set(-65, -13, 0).applyMatrix4(j[2])
      const barrel = j[10].makeRotationFromEuler(
        rot.set(-gun * (PI * 0.5 + 0.11 * snap + 0.36 * recoil) + 1.14 * tuck, 0.06, -0.11 * tuck, 'YXZ'),
      )
      const e = barrel.scale(tmpVector2.setScalar(gun * (1.24 + 0.12 * snap - 0.7 * tuck))).elements
      barrel.setPosition(
        hand.x + 65 * e[0] + 13 * e[4],
        hand.y + 65 * e[1] + 13 * e[5],
        hand.z + 65 * e[2] + 13 * e[6],
      )
    } else {
      const blink = pulse((time + this.i * 0.73) % 3.97, 0, 0.055, 0.14)
      const shut = 0.91 * Math.max(blink, sleep, fall, pop, hit)
      j[9].copy(j[1]).multiply(tmp.makeScale(1, 1 - shut, 1).setPosition(0, 164 * shut, 0))
    }
    const roll = 2 * PI * (0.51 * spin + 0.49 * smooth(spin))
    const topple = fall * (1.56 + 0.13 * pulse(hitAge, 0.22, 0.32, 0.47))
    this.obj.rotation.set(roll, PI - this.yaw, topple * down, 'YXZ')
    const floor = grounding(
      this,
      rolling || flop ? basis.makeRotationFromQuaternion(this.obj.quaternion) : null,
    )
    const center = tmpVector.set(0, 88 * scale, 45 * tuck * scale).applyQuaternion(this.obj.quaternion)
    const rise =
      hop * (startled ? 40 : 56) +
      tuck * 18 +
      12 * saluteSnap +
      7 * wobble +
      6 * snap +
      9 * pulse(hitAge, 0, 0.087, 0.19)
    this.obj.position.set(a.x - center.x, (floor + rise) * scale, a.z - center.z)
    this.mat.uniforms.flash.value = hit * 0.85
  }
  dispose() {
    this.obj.removeFromParent()
    this.mat.dispose()
  }
}
