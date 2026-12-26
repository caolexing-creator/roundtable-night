// Midnight Crossing • the seesaw throne. The litter, its passenger and his
// loose crown share a single draw, with the same rig transform as both grips.
import * as T from 'three'
import { Parts } from './geometry.js'
import { makeAnimal } from './animal-models.js'
import { CARRY_SPAN } from './carry.js'

const gold = 0xf3ac42,
  pale = 0xffdd78,
  copper = 0xa9562c,
  ruby = 0xd52d50,
  rose = 0xff7988,
  midnight = 0x1e2140,
  violet = 0x453376,
  jade = 0x12b5a3,
  cream = 0xffefc9
const PI = Math.PI,
  SIDES = [-1, 1],
  scale = 0.00423
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x))
const ease = (a, b, t) => a + (b - a) * t

// Directional lights stay with the mountain at every checkpoint. Metal
// catches a small moving highlight, velvet has a soft blue edge.
function enamel(joints) {
  return new T.ShaderMaterial({
    uniforms: { pose: { value: joints } },
    vertexShader: `
      attribute vec3 tint;
      attribute vec2 dataFx;
      uniform mat4 pose[13];
      varying vec3 paint;
      varying vec3 cell;
      void main(){
        mat4 link=modelMatrix*pose[int(dataFx.x+.5)];
        vec4 p=link*vec4(position,1.);
        vec3 n=normalize(mat3(link)*normal);
        vec3 key=normalize(vec3(.76,1.,-.49));
        vec3 fill=normalize(vec3(-.48,.42,.86));
        vec3 view=normalize(cameraPosition-p.xyz);
        float metal=dataFx.y;
        float rim=1.-abs(dot(n,view));
        float glint=max(0.,dot(n,normalize(view+fill)));
        vec3 light=vec3(.56,.535,.674)+n.y*vec3(.15,.15,.117)
          +vec3(.40,.47,.60)*max(0.,dot(n,key))
          +vec3(.59,.435,.30)*max(0.,dot(n,fill));
        vec3 base=mix(tint*light,tint,metal*.46);
        paint=base-.54*max(base-.83,vec3(0.));
        paint+=rim*rim*rim*vec3(.092,.10,.19)+vec3(1.,.9,.69)*pow(glint,18.)*metal*.38;
        cell=position*61.;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec3 paint;
      varying vec3 cell;
      void main(){
        float fleck=fract(52.982*fract(dot(floor(cell),vec3(.06711,.00583,.0282))));
        gl_FragColor=vec4(paint*(.977+.046*fleck),1.);
      }`,
  })
}

// The head end is wider than the foot. Follow the same outline through the
// stepped plinth, recessed panels, brass lip and velvet lining.
function shell(b) {
  const contour = [
    [-0.41, -1.083],
    [0.41, -1.083],
    [0.658, -0.653],
    [0.658, -0.18],
    [0.477, 0.897],
    [0.36, 1.044],
    [-0.36, 1.044],
    [-0.477, 0.897],
    [-0.658, -0.18],
    [-0.658, -0.653],
  ]
  const ring = (size, y) => contour.map(([x, z]) => [x * size, y, z * size])
  function edge(y1, r1, y2, r2, color, metal = 0) {
    const a = ring(r1, y1),
      c = ring(r2, y2)
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      b.face([a[i], c[i], c[j], a[j]], color, metal)
    }
  }
  b.face(ring(0.84, -0.44), midnight)
  edge(-0.44, 0.84, -0.406, 0.94, copper, 0.35)
  edge(-0.406, 0.94, -0.375, 0.94, gold, 0.75)
  edge(-0.375, 0.94, -0.338, 0.912, midnight)
  edge(-0.338, 0.912, -0.262, 0.962, violet)
  edge(-0.262, 0.962, -0.237, 0.978, gold, 0.51)
  edge(-0.237, 0.978, 0.037, 0.978, 0x322e69)
  edge(0.037, 0.978, 0.079, 1.026, copper, 0.3)
  edge(0.079, 1.026, 0.129, 1.026, gold, 0.64)
  edge(0.129, 1.026, 0.143, 0.996, pale, 0.85)
  edge(0.143, 0.996, 0.143, 0.905, 0xc07635, 0.4)
  edge(0.143, 0.905, 0.113, 0.86, pale, 0.58)
  edge(0.113, 0.86, -0.065, 0.856, 0x145c68)
  b.face(ring(0.856, -0.065).reverse(), 0x177b81)
  for (let i = 0; i < contour.length; i++) {
    const [x, z] = contour[i],
      [u, v] = contour[(i + 1) % contour.length]
    const angle = Math.atan2(v - z, x - u)
    const span = 0.978 * Math.hypot(u - x, v - z)
    b.at((x + u) * 0.489, -0.1, (v + z) * 0.489, angle, () => {
      b.box(0, 0, 0.006, span - 0.038, 0.218, 0.017, 0x193255)
      b.box(-span * 0.5, 0, 0.02, 0.041, 0.282, 0.039, gold, 0.6)
      if (span < 0.35) return
      if (i === 5 || i === 0) {
        // Pixel crescent on both end plates.
        const moon = ['01110', '11100', '11000', '11000', '11100', '01111']
        for (let y = 0; y < moon.length; y++)
          for (let a = 0; a < 5; a++)
            if (moon[y][a] === '1')
              b.box((a - 2) * 0.034, (2.5 - y) * 0.032, 0.027, 0.034, 0.032, 0.022, pale, 0.53)
        for (let s of SIDES) b.star(s * 0.216, 0, 0.035, 0.064, gold, 0.6)
      } else {
        b.star(0, 0, 0.041, 0.101, pale, 0.73)
        if (span > 0.65)
          for (let s of SIDES) {
            b.star(s * 0.352, 0, 0.035, 0.051, gold, 0.56)
            b.box(s * 0.213, 0.0, 0.026, 0.14, 0.014, 0.014, gold, 0.4)
          }
      }
    })
  }
  // Tufted mattress, gilded headboard and two plump velvet bolsters.
  b.box(0, -0.033, 0.04, 0.794, 0.106, 1.65, 0x138d88)
  b.box(0, 0.023, -0.31, 1.02, 0.16, 0.69, jade)
  b.box(0, 0.082, -0.31, 0.898, 0.087, 0.615, 0x45c5ac)
  for (const s of SIDES) {
    b.box(s * 0.506, 0.073, -0.346, 0.094, 0.133, 0.71, 0x29b0a1)
    b.at(s * 0.418, 0.052, 0.366, -s * 0.155, () => b.box(0, 0, 0, 0.084, 0.105, 1.01, 0x1fb19a))
    b.box(0, 0.046, 0.59 + s * 0.153, 0.74, 0.042, 0.286, 0x1ea59b)
    for (let i = 0; i < 3; i++) b.box(s * 0.303, 0.074, 0.32 + i * 0.198, 0.044, 0.018, 0.044, 0xffcf71, 0.43)
  }
  b.box(0, 0.155, -0.916, 0.773, 0.16, 0.119, 0x274575)
  b.box(0, 0.252, -0.916, 0.815, 0.045, 0.142, gold, 0.68)
  for (const s of SIDES) b.box(0.374 * s, 0.281, -0.916, 0.071, 0.075, 0.083, pale, 0.65)
  const length = CARRY_SPAN + 0.79
  for (const s of SIDES) {
    const x = s * 0.49
    b.cyl(x, 0, 0, 0.055, length, 0xb6693b, 8, 'z', 0.48)
    for (const t of SIDES) {
      const grip = (t * CARRY_SPAN) / 2
      b.cyl(x, 0, grip, 0.059, 0.373, 0x623344, 8, 'z')
      for (let k = -3; k <= 3; k++) b.cyl(x, 0, grip + k * 0.05, 0.061, 0.014, 0xb06840, 8, 'z', 0.32)
      for (let k of SIDES) b.cyl(x, 0, grip + k * 0.204, 0.074, 0.047, pale, 8, 'z', 0.6)
      b.cyl(x, 0, t * (length / 2 - 0.07), 0.071, 0.123, gold, 8, 'z', 0.68)
      b.box(x, 0, (t * length) / 2, 0.104, 0.104, 0.075, 0xffcc67, 0.64)
      b.box(x, 0, t * (length / 2 + 0.042), 0.075, 0.075, 0.023, jade, 0.6)
      b.box(x, -0.087, t * 0.917, 0.151, 0.276, 0.116, copper, 0.41)
      b.cyl(x, 0, t * 1.086, 0.091, 0.081, gold, 8, 'z', 0.56)
      b.cyl(x, 0, t * 1.135, 0.075, 0.027, pale, 8, 'z', 0.69)
    }
  }
}
function coronet(b) {
  b.bone = 5
  b.box(0, -0.025, 0, 0.598, 0.068, 0.466, 0x731c40)
  b.box(0, 0.002, 0, 0.605, 0.032, 0.463, 0xd12049)
  b.box(0, 0.012, 0, 0.594, 0.063, 0.428, copper, 0.42)
  b.box(0, 0.048, 0, 0.614, 0.072, 0.443, gold, 0.73)
  b.box(0, 0.087, 0, 0.614, 0.025, 0.446, pale, 0.63)
  b.box(0, 0.133, 0, 0.486, 0.094, 0.347, 0xa3204d)
  b.box(0, 0.181, 0, 0.367, 0.051, 0.252, 0xd62a52)
  for (const s of SIDES) {
    b.box(s * 0.254, 0.125, 0, 0.089, 0.108, 0.421, gold, 0.61)
    for (const t of SIDES) {
      b.box(s * 0.26, 0.188, t * 0.167, 0.101, 0.173, 0.111, gold, 0.62)
      b.box(s * 0.268, 0.271, t * 0.178, 0.084, 0.101, 0.087, pale, 0.91)
      b.box(s * 0.196, 0.142, t * 0.172, 0.094, 0.098, 0.086, gold, 0.64)
      b.box(s * 0.22, 0.081, t * 0.227, 0.047, 0.048, 0.021, jade, 0.83)
    }
    b.box(0, 0.173, 0.164 * s, 0.116, 0.19, 0.103, gold, 0.66)
    b.box(0, 0.268, 0.173 * s, 0.077, 0.12, 0.083, pale, 0.76)
    b.box(0, 0.321, 0.173 * s, 0.112, 0.087, 0.105, pale, 0.94)
    b.at(
      0,
      0.125,
      s * 0.232,
      0,
      () => {
        b.box(0, 0, 0, 0.152, 0.152, 0.035, pale, 0.84)
        b.box(0, 0, 0.024 * s, 0.116, 0.116, 0.032, 0xca133d, 0.51)
        b.box(-0.016, 0.014, 0.044 * s, 0.028, 0.026, 0.014, rose, 0.91)
      },
      0,
      PI / 4,
    )
  }
}
// The lion comes from the same voxel wardrobe as both foxes. Keep his
// square mane, paws and muzzle, and trade his jacket for an ermine robe.
function king(b) {
  const cloth = new Map([
    [0x226264, 0xb22a53],
    [0x2b8080, 0xe2444d],
    [0x242137, 0x712548],
  ])
  for (const f of makeAnimal(9)) {
    const bone = f.bone?.[3] || 0
    if (
      bone === 1 &&
      f.vertices.every(
        ([x, y, z]) => Math.abs(x) <= 46 && Math.abs(x) >= 22 && y >= 151 && y <= 179 && z >= 62,
      )
    )
      continue
    if (
      bone === 1 &&
      f.vertices.every(
        ([x, y, z]) => Math.abs(x) >= 18 && Math.abs(x) <= 50 && y >= 183 && y <= 191 && z >= 60 && z <= 70,
      )
    )
      continue
    b.bone = bone < 4 ? bone + 1 : 8 + (bone % 2)
    const [r, g, k] = f.rgb
    const color = (r << 16) + (g << 8) + k
    const tint = bone === 1 ? color : (cloth.get(color) ?? color)
    const points = f.vertices.map(([x, y, z]) => [x * scale, (y - 98) * scale, z * scale])
    const glow = f.material === 1 ? 0.65 : f.material === 2 ? 0.26 : 0
    b.face(points, tint, glow, f.normal)
    if (f.double)
      b.face(
        [...points].reverse(),
        tint,
        glow,
        f.normal.map((n) => -n),
      )
  }
  for (const s of SIDES) {
    b.bone = 1
    b.box(s * 0.188, -0.294, 0.136, 0.143, 0.488, 0.104, ruby)
    b.box(s * 0.251, -0.282, 0.151, 0.047, 0.429, 0.099, gold, 0.48)
    b.box(s * 0.162, -0.139, 0.209, 0.222, 0.121, 0.112, cream)
    b.box(s * 0.174, -0.138, 0.273, 0.033, 0.031, 0.018, midnight)
    b.box(s * 0.138, -0.511, 0.151, 0.312, 0.087, 0.089, cream)
    b.bone = s === -1 ? 3 : 4
    b.box(s * 0.275, -0.38, 0.01, 0.172, 0.072, 0.205, cream)
    b.box(s * 0.275, -0.336, 0.01, 0.176, 0.024, 0.209, gold, 0.51)
    b.bone = 2
    b.box(s * 0.202, 0.18, 0.312, 0.106, 0.041, 0.032, 0xf87554)
    b.box(s * 0.159, 0.405, 0.313, 0.131, 0.031, 0.051, 0x713320)
    // Big open eyes and a separate curved sleeping eyelid.
    b.bone = 6
    b.box(s * 0.147, 0.292, 0.307, 0.164, 0.174, 0.066, cream)
    b.box(s * 0.14, 0.29, 0.347, 0.098, 0.146, 0.039, midnight)
    b.box(s * 0.14 - 0.021, 0.321, 0.369, 0.037, 0.043, 0.018, 0xfff5c8, 0.9)
    b.bone = 7
    b.box(s * 0.149, 0.282, 0.326, 0.124, 0.041, 0.027, midnight)
    b.box(s * 0.21, 0.308, 0.323, 0.044, 0.042, 0.03, midnight)
    b.box(s * 0.088, 0.303, 0.318, 0.039, 0.037, 0.031, midnight)
  }
  b.bone = 1
  b.box(0, -0.232, 0.27, 0.153, 0.126, 0.066, gold, 0.55)
  b.box(0, -0.232, 0.316, 0.098, 0.082, 0.037, jade, 0.46)
  b.bone = 12
  b.box(0, 0.054, 0.38, 0.078, 0.078, 0.041, midnight)
  b.box(0, 0.037, 0.404, 0.052, 0.024, 0.018, rose)
  coronet(b)
  // A pair of floating hand-cut Zs. They vanish as soon as he wakes.
  for (let i = 0; i < 2; i++) {
    b.bone = 10 + i
    for (const s of SIDES) b.box(0, s * 0.08, 0, 0.185, 0.039, 0.036, cream, 0.89)
    for (let j = -1; j <= 1; j++) b.box(j * 0.041, j * 0.041, 0, 0.05, 0.046, 0.036, cream, 0.87)
  }
}
const axis = new T.Vector3(),
  angles = new T.Euler(),
  aux = new T.Matrix4()
function pose(m, parent, x, y, z, rx = 0, ry = 0, rz = 0) {
  m.makeRotationFromEuler(angles.set(rx, ry, rz, 'YXZ')).setPosition(x, y, z)
  if (parent) m.premultiply(parent)
  return m
}
function limb(j, parent, x, y, rx, ry, rz, stretch = 1) {
  pose(j, null, x, y, 0, rx, ry, rz)
  j.scale(axis.set(1, stretch, 1))
    .multiply(aux.makeTranslation(-x, -y, 0))
    .premultiply(parent)
}
export function createCoffin(scene) {
  const b = new Parts()
  shell(b)
  king(b)
  const joints = Array.from({ length: 13 }, () => new T.Matrix4())
  const obj = b.mesh(enamel(joints))
  obj.name = 'Moonlit royal litter'
  obj.geometry.boundingSphere = new T.Sphere(new T.Vector3(), 3.3)
  scene.add(obj)
  let round,
    clock = 0,
    phase = 0,
    awake = 0,
    spring = 0,
    velocity = 0,
    lift = 0,
    launch = 0,
    wasHit = 0,
    lastAlert = false,
    cheer = 0,
    side = 1
  return (f, delta) => {
    const dt = clamp(delta || 0, 0, 0.1)
    if (round !== f.round) {
      round = f.round
      clock = phase = awake = spring = velocity = lift = launch = wasHit = cheer = 0
      lastAlert = false
    }
    clock += dt
    const rig = f.rig,
      [front, rear] = f.actors
    obj.position.set(rig.x, rig.y, rig.z)
    obj.rotation.set(rig.pitch, -rig.yaw, rig.roll, 'YXZ')
    const impact = Math.max(front.bump || 0, rear.bump || 0)
    const jump = ((front.jump ?? 0) + (rear.jump ?? 0)) * 0.5
    const speed = clamp(((front.speed ?? 0) + (rear.speed ?? 0)) / 5.6)
    phase += dt * speed * 14
    const goal = f.reason === 'goal'
    // Hysteresis keeps a wobble from repeatedly launching the crown.
    const precarious =
      (f.danger ?? 0) > (lastAlert ? 0.57 : 0.82) || Math.abs(rig.roll) > (lastAlert ? 0.55 : 0.75)
    const alarm = precarious || f.struggle > 0 || f.fall > 0
    const danger = Math.max(
      goal || alarm ? 1 : 0,
      clamp(impact * 1.8),
      clamp(((f.danger ?? 0) - 0.46) * 2.45),
    )
    const hit = impact > wasHit + 0.18 || (alarm && !lastAlert) || (goal && !cheer)
    wasHit = impact
    lastAlert = alarm
    cheer = goal ? cheer + dt : 0
    if (hit && lift < 0.125) {
      side = rig.yaw + rig.roll * 0.6 > 0.07 ? -1 : 1
      launch = 3.35
      velocity = 1.72
    }
    awake = ease(awake, danger, 1 - Math.exp(-dt * (danger > awake ? 21 : 5.8)))
    const breath = Math.sin(clock * 2.85)
    const stride = Math.sin(phase) * speed
    const target = 0.016 * breath + 0.021 * stride + 0.067 * jump + 0.022 * Math.sin(rig.pitch * 5)
    // Integrate the short mattress spring and the separate crown fall
    // at a bounded timestep so a late packet cannot send either flying.
    for (let left = dt; left > 1e-5;) {
      const step = Math.min(left, 1 / 90)
      velocity += ((target - spring) * 156 - velocity * 13) * step
      spring += velocity * step
      launch -= step * 13.9
      lift += launch * step
      if (lift < 0) {
        lift = 0
        launch = launch < -0.68 ? -launch * 0.28 : 0
      }
      left -= step
    }
    const shimmy = Math.sin(clock * (goal ? 9 : 15)) * awake
    const y = 0.133 + spring + 0.14 * awake + (goal ? 0.047 * Math.sin(cheer * 13) : 0)
    const z = 0.064 - 0.051 * awake
    const body = pose(joints[1], null, 0, y, z, -1.46 + 0.43 * awake, 0.035 * shimmy, 0.019 * stride)
    const head = pose(
      joints[2],
      null,
      0,
      y,
      z,
      -0.84 + 0.34 * awake - 0.3 * rig.pitch + 0.043 * breath + 0.084 * shimmy,
      0.038 * breath + 0.125 * shimmy,
      -0.073 + 0.084 * stride + 0.12 * shimmy + 0.22 * rig.roll,
    )
    for (let k = 0; k < 2; k++) {
      const s = SIDES[k]
      const flail = (goal ? -0.42 + 0.58 * Math.sin(cheer * 13) : Math.sin(clock * 19 + s * 1.91)) * awake
      limb(
        joints[3 + k],
        body,
        s * 65 * scale,
        -32 * scale,
        -1.36 - 0.63 * awake,
        -s * 0.71 * (1 - awake),
        s * (0.01 + 1.12 * awake + 0.53 * flail),
        1.04 + 0.43 * awake,
      )
      limb(
        joints[8 + k],
        body,
        s * 24 * scale,
        -118 * scale,
        -0.16 - 0.48 * awake + 0.33 * flail,
        0,
        s * 0.115,
      )
    }
    const crown = pose(
      joints[5],
      head,
      0.011,
      0.656,
      0.088,
      0.18 + 0.13 * shimmy,
      0.09 * breath,
      -0.093 + 0.068 * shimmy,
    )
    crown.elements[12] += side * 1.08 * lift
    crown.elements[13] += lift
    crown.multiply(aux.makeRotationZ(-side * 1.98 * lift))
    const eyes = clamp(awake * 1.76)
    // Switch from eyelids to pupils while both read as a single dark line.
    const happy = cheer > 0.27
    const open = eyes > 0.24 && !happy
    const aperture = open ? eyes : 0.001
    joints[6]
      .copy(head)
      .multiply(aux.makeScale(1, aperture, 1).setPosition(0, 0.29 * (1 - aperture), open ? 0 : -0.29))
    pose(joints[7], head, 0, happy ? 0.598 : 0, open ? -0.45 : 0, 0, 0, happy ? PI : 0)
    const jaw = 0.38 + awake * 0.72
    joints[12]
      .copy(head)
      .multiply(aux.makeScale(happy ? 2.25 : 1, jaw, 1).setPosition(0, 0.054 * (1 - jaw), 0))
    for (let k = 0; k < 2; k++) {
      const w = (clock * 0.7 + k * 0.5) % 1
      const fade = Math.sin(w * PI) * (1 - eyes)
      pose(
        joints[10 + k],
        null,
        -0.44 - w * 0.32,
        0.62 + w * 0.51 + 0.07 * breath,
        -0.17,
        -0.64,
        0,
        0.24 * Math.sin(w * 5),
      ).scale(axis.setScalar(Math.max(0.0001, fade) * (1 + w * 0.34)))
    }
  }
}
