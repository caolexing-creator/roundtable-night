// Units are toy metres. +Z is toward the wardrobe, world yaw 0 faces -Z.
export const HALF_X = 14.6,
  HALF_Z = 11,
  R = 0.48
export const SKINS = ['赤狐', '墨猫', '雪鸮', '灰狼', '白兔', '夜鸦', '棕熊', '浣熊', '白虎', '雄狮']
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
export const wrap = (n) => Math.atan2(Math.sin(n), Math.cos(n))
export const turn = (a, b, t) => a + wrap(b - a) * t
export const yawTo = (x, z) => Math.atan2(x, -z)
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const damp = (t, n) => 1 - Math.exp(-n * t)
export const solids = [],
  stations = []
export function box(x, z, w, d, h, kind, color = 0, y = 0) {
  return { x, z, w, d, h, kind, color, y, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }
}
const prop = (...a) => {
  const b = box(...a)
  solids.push(b)
  return b
}
const arch = (x, z, c = 0) => {
  prop(x - 2.35, z, 1.68, 1.88, 2.62, 'pillar', c)
  prop(x + 2.35, z, 1.68, 1.88, 2.62, 'pillar', c + 1)
  prop(x, z, 6.4, 1.9, 1.11, 'lintel', c + 2, 2.62)
  prop(x, z, 1.88, 1.88, 1.33, 'roof', 0, 3.73)
}
const wind = (x, z) => stations.push(prop(x, z, 1.32, 1.32, 1.05, 'wind'))
// Rotate the layout a half-turn for the opposite platform. A player can
// circle each large prop, cut across the open tracks or use the rear lane.
// Keep the controls low, with full-height cover on either side of them.
for (const s of [1, -1]) {
  const alt = Number(s < 0)
  arch(7.45 * s, -6.98 * s, alt * 2)
  prop(4.42 * s, -3.25 * s, 2.44, 2.32, 2.5, 'block', alt ? 2 : 0)
  prop(-8.98 * s, -3.85 * s, 2.52, 2.52, 2.56, 'gift', alt)
  prop(-10.88 * s, -8.15 * s, 1.64, 1.7, 1.28, 'block', alt ? 3 : 4)
  prop(-4.55 * s, -7.58 * s, 3.85, 2.52, 2.62, 'chest', alt)
  prop(0, -4.05 * s, 2.36, 2.36, 2.36, 'dice', alt)
  prop(11.62 * s, -3.32 * s, 2.28, 2.4, 2.42, 'books', 1 - alt)
  wind(-3.66 * s, -3.15 * s)
}
export const trainSpeed = 4.6,
  trainLength = 10.4,
  trainWidth = 1.48,
  trainHeight = 2.3,
  trainCenter = 7,
  trainPeriod = 18
export function trainFront(t) {
  return ((t % trainPeriod) - trainCenter) * trainSpeed + trainLength / 2
}
export function trainAt(t) {
  const f = trainFront(t)
  if (f < -HALF_X - 1 || f > HALF_X + trainLength + 1) return null
  return box(f - trainLength / 2, 0, trainLength, trainWidth, trainHeight, 'train')
}
export function collisionSet(t) {
  const tr = trainAt(t)
  return tr ? [...solids, tr] : solids
}
export function moveOut(a, boxes, r = R) {
  a.x = clamp(a.x, -HALF_X + r, HALF_X - r)
  a.z = clamp(a.z, -HALF_Z + r, HALF_Z - r)
  for (const b of boxes) {
    if (b.y > 1.62 || a.x <= b.x0 - r || a.x >= b.x1 + r || a.z <= b.z0 - r || a.z >= b.z1 + r) continue
    if (b.kind === 'train') {
      a.z = a.z < 0 ? b.z0 - r : b.z1 + r
      continue
    }
    const u = a.x - clamp(a.x, b.x0, b.x1),
      v = a.z - clamp(a.z, b.z0, b.z1),
      d = u * u + v * v
    if (d > 0 && d < r * r) {
      const k = r / Math.sqrt(d) - 1
      a.x += u * k
      a.z += v * k
    } else if (!d) {
      const m = Math.min(a.x - b.x0, b.x1 - a.x, a.z - b.z0, b.z1 - a.z)
      if (m === a.x - b.x0) a.x = b.x0 - r
      else if (m === b.x1 - a.x) a.x = b.x1 + r
      else a.z = m === a.z - b.z0 ? b.z0 - r : b.z1 + r
    }
  }
}
// Direction is normalized. Positive offsets also serve as camera clearance.
export function hitBox(o, dir, b, pad = 0) {
  let x = dir.x || 1e-9,
    y = dir.y || 1e-9,
    z = dir.z || 1e-9
  let ax = (b.x0 - pad - o.x) / x,
    bx = (b.x1 + pad - o.x) / x
  let ay = (b.y - pad - o.y) / y,
    by = (b.y + b.h + pad - o.y) / y
  let az = (b.z0 - pad - o.z) / z,
    bz = (b.z1 + pad - o.z) / z
  const entry = Math.max(Math.min(ax, bx), Math.min(ay, by), Math.min(az, bz), 0)
  const exit = Math.min(Math.max(ax, bx), Math.max(ay, by), Math.max(az, bz))
  return exit < entry ? Infinity : entry
}
export function firstWall(o, d, boxes, max = 36, pad = 0) {
  let dist = max
  for (const b of boxes) dist = Math.min(dist, hitBox(o, d, b, pad))
  if (d.y < 0) dist = Math.min(dist, -o.y / d.y)
  if (Math.abs(d.x) > 1e-5) dist = Math.min(dist, (Math.sign(d.x) * (HALF_X + 0.42) - o.x) / d.x)
  if (Math.abs(d.z) > 1e-5) dist = Math.min(dist, (Math.sign(d.z) * (HALF_Z + 0.42) - o.z) / d.z)
  return Math.max(0, dist)
}
export const ROLL = 0.49,
  DRAW = 0.225
export function rayBody(o, d, a, t, extra = 0) {
  const h = a.rollEnd > t ? 0.92 : 1.69
  const r = 0.397 + extra
  const ox = a.x - o.x,
    oz = a.z - o.z,
    A = d.x * d.x + d.z * d.z
  if (A < 1e-6) return Infinity
  const at = (d.x * ox + d.z * oz) / A
  const disc = (r * r - ox * ox - oz * oz + at * at * A) / A
  if (disc < 0) return Infinity
  const dx = Math.sqrt(disc)
  const near = Math.max(at - dx, 0),
    far = at + dx
  if (near > far) return Infinity
  if (Math.abs(d.y) < 1e-5) return o.y <= h && o.y >= 0 ? near : Infinity
  const a0 = -o.y / d.y,
    a1 = (h - o.y) / d.y
  const start = Math.max(near, Math.min(a0, a1))
  return start > Math.min(far, Math.max(a0, a1)) ? Infinity : start
}
export function vector(from, to) {
  const x = to.x - from.x,
    y = to.y - from.y,
    z = to.z - from.z
  const l = Math.hypot(x, y, z) || 1
  return { x: x / l, y: y / l, z: z / l }
}
export const along = (o, d, l) => ({ x: o.x + d.x * l, y: o.y + d.y * l, z: o.z + d.z * l })
export function closestStation(a) {
  return stations.find((b) => distance(a, b) < 1.61)
}
