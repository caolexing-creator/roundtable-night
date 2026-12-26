// Midnight crossing. Distances are toy metres. Both screens look down -Z.
// The server owns both grips, the suspended load and all contact decisions.
export const CARRY_LENGTH = 108,
  CARRY_LIMIT = 180,
  CARRY_SPAN = 3.6,
  CARRY_CHECKPOINTS = [0, 27, 54, 81]

export const CARRY_JUMP = 0.82,
  CARRY_FALL = 1.14,
  CARRY_MAX_LEAD = 0.54
const START = 3.1,
  SPEED = 2.95,
  RECOVER = 0.6,
  GRAB = 1.95,
  GRIP = 1.0
const clamp = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n))
const smooth = (t) => t * t * (3 - 2 * t)
const damp = (dt, rate) => 1 - Math.exp(-rate * dt)
const round = (n) => Math.round(n * 1000) / 1000
const side = (id) => (id === 0 ? 1 : -1)
const sectionOf = (s) => clamp(Math.floor(s / 27), 0, 3)

// Distance, lateral centre, clear deck width, elevation. The broad landings
// give both players room to recover before the next change in direction.
const knots = [
  [0, 0, 7.4, 0],
  [7, 0, 6.3, 0.35],
  [16, 2.75, 5.3, 1.9],
  [24, 0, 5.15, 3.1],
  [27, 0, 6.6, 3.1],
  [33, -1.25, 5.2, 3.55],
  [40, -4.25, 4.65, 4.9],
  [48, -0.7, 5.0, 6.5],
  [54, 0.2, 6.3, 6.95],
  [61, 3.9, 4.65, 8.2],
  [68, 1.95, 4.05, 9.8],
  [75, -2.15, 4.15, 11],
  [81, -1.25, 6.2, 11.4],
  [89, 2.7, 4.05, 12.7],
  [96, -0.9, 3.75, 14.4],
  [101, -2.2, 3.95, 15.2],
  [CARRY_LENGTH, 0, 7.5, 15.9],
]
export function carryRoad(s) {
  let i = 1
  while (i < knots.length - 1 && knots[i][0] < s) ++i
  const a = knots[i - 1],
    b = knots[i]
  const p = smooth(clamp((s - a[0]) / (b[0] - a[0])))
  const mix = (k) => a[k] + (b[k] - a[k]) * p
  return { x: mix(1), y: mix(3), z: -s, width: mix(2), section: sectionOf(s) }
}

// A crossbar tests each pair of feet separately. A sliding mallet strikes
// the entire stretcher, so the pair can wait for it or brace for the blow.
const bars = [13.5, 35.5, 60, 73, 88, 99.5]
const mallets = [
  [44.5, 7.5, 0.15],
  [66.5, 6.85, 0.55],
  [93.7, 6.25, 0.8],
  [104.5, 5.85, 0.28],
]
const fixedBars = bars.map((s, id) => {
  const r = carryRoad(s)
  return { id, kind: 'bar', x: r.x, y: r.y, z: -s, w: r.width, h: 0.34, d: 0.24 }
})
function malletAt(i, t) {
  const [s, period, offset] = mallets[i]
  const r = carryRoad(s)
  // Linger at the outside of each swing long enough for both grips to pass.
  const phase = Math.sin(2 * Math.PI * (t / period + offset))
  const offsetX = phase * (1.48 - 0.48 * phase * phase) * (r.width * 0.435 + 0.28)
  return { id: bars.length + i, kind: 'bumper', x: r.x + offsetX, y: r.y, z: -s, w: 1.31, h: 1.65, d: 0.91 }
}
export function carryHazards(t = 0) {
  return fixedBars.map((b) => ({ ...b })).concat(mallets.map((_, i) => malletAt(i, t)))
}
function event(g, type, data = {}) {
  g.events.push({ id: ++g.seq, t: round(g.t), type, ...data })
}
function reset(g) {
  const r = carryRoad(g.checkpoint)
  Object.assign(g, {
    x: r.x,
    z: r.z,
    vx: 0,
    vz: 0,
    driveX: 0,
    driveZ: 0,
    steer: 0,
    yaw: 0,
    spin: 0,
    roll: 0,
    sway: 0,
    danger: 0,
    rescue: 0,
    stumble: 0,
    falling: 0,
    edge: 0,
    strain: 0,
    safeX: r.x,
    safeZ: r.z,
    safeYaw: 0,
    guard: g.t + 0.7,
    contacts: {},
    cooperating: false,
  })
  for (const p of g.players) {
    p.leapt = -10
    p.windup = false
    p.buffer = 0
    p.brace = false
    p.moving = false
    p.bumped = -10
  }
}
export function makeCarry(seed = 1) {
  const g = {
    mode: 'carry',
    t: 0,
    start: START,
    finish: START + CARRY_LIMIT,
    round: seed >>> 0,
    phase: 'count',
    practice: false,
    seq: 0,
    events: [],
    players: [
      { id: 0, jump: 0 },
      { id: 1, jump: 0 },
    ],
    winner: null,
    reason: '',
    best: 0,
    checkpoint: 0,
    falls: 0,
    saves: 0,
  }
  reset(g)
  return g
}
function control(input) {
  let x = Number.isFinite(input?.x) ? clamp(input.x, -1, 1) : 0
  let z = Number.isFinite(input?.z) ? clamp(input.z, -1, 1) : 0
  const length = Math.hypot(x, z)
  const mag = length < 0.12 ? 0 : Math.min(1, length)
  x = mag ? (x / length) * mag : 0
  z = mag ? (z / length) * mag : 0
  return {
    x,
    z,
    mag,
    brace: !!input?.brace,
    held: !!input?.jumpHeld,
    jump: Number.isSafeInteger(input?.jump) ? input.jump : 0,
  }
}
export function carryJumpHeight(age) {
  const t = clamp(age / CARRY_JUMP)
  return 4 * t * (1 - t) * 0.96
}
export function carryApproaching(g, z, lead = 0.53, maxReach = 1.85) {
  // Predict the near foot's arrival. The extra lead leaves time for an HTTP poll.
  const reach = clamp(-g.vz * lead + 0.16, 0.47, maxReach)
  return bars.some((s) => z + s > 0.06 && z + s < reach)
}
// Project the grip separation onto the deck after solving their height
// difference. Even a one-sided hop keeps a rigid 3.6 m span in 3D.
export function carryGripPose(g, jumps, fall = 0, baseFall = 0) {
  const sin = Math.sin(g.yaw),
    cos = Math.cos(g.yaw)
  const [up, down] = jumps
  let half = CARRY_SPAN / 2,
    y0,
    y1
  for (let i = 0; i < 3; ++i) {
    y0 = carryRoad(-g.z + cos * half).y + up
    y1 = carryRoad(-g.z - cos * half).y + down
    half = Math.sqrt(CARRY_SPAN * CARRY_SPAN - (y0 - y1) ** 2) / 2
  }
  const sink = 0.42 * Math.sin(Math.PI * fall) - 4.8 * fall ** 2
  const rig = {
    x: g.x,
    y: GRIP + (y0 + y1) / 2 + sink,
    z: g.z,
    yaw: g.yaw,
    pitch: Math.atan2(y0 - y1, 2 * half),
    roll: g.roll + (g.roll < 0 ? -1 : 1) * (fall - baseFall) * 3.96,
  }
  const actors = jumps.map((jump, id) => {
    const offset = half * side(id)
    return {
      id,
      x: g.x + offset * sin,
      z: g.z - offset * cos,
      y: (id ? y1 : y0) + sink,
      face: g.yaw,
      speed: Math.hypot(g.vx + offset * g.spin * cos, g.vz + offset * g.spin * sin),
      skin: 0,
      jump,
    }
  })
  return { actors, rig, fall }
}
function pose(g) {
  const heights = g.players.map((p) => carryJumpHeight(g.t - p.leapt))
  const fall = g.falling ? clamp((g.t - g.falling) / CARRY_FALL) : 0
  const result = carryGripPose(g, heights, fall)
  for (const a of result.actors) {
    const p = g.players[a.id]
    a.brace = p.brace
    a.moving = p.moving
    a.jumpHint =
      g.phase === 'live' && !g.stumble && !g.falling && g.t - p.leapt > CARRY_JUMP && carryApproaching(g, a.z)
    a.bump = clamp(1 - (g.t - p.bumped) / 0.52)
  }
  return result
}
function takeStep(g, p, input, active) {
  if (input.jump > p.jump) {
    p.jump = input.jump
    p.buffer = active ? g.t + 0.2 : 0
  }
  p.brace = active && input.brace
  p.moving = active && input.mag > 0
  p.windup = active && input.held
  if (!active || g.t - p.leapt < CARRY_JUMP + 0.035) return
  const z = g.z - (Math.cos(g.yaw) * side(p.id) * CARRY_SPAN) / 2
  if (p.buffer > g.t || (input.held && g.vz < -0.2 && carryApproaching(g, z, 0.41))) {
    p.buffer = 0
    p.leapt = g.t
    event(g, 'jump', { who: p.id })
  }
}
function move(g, dt, a, b, both) {
  const drive = Math.min(1, Math.min(a.mag, b.mag) * 1.65)
  const speed = SPEED * (both ? 0.48 : a.brace || b.brace ? 0.76 : 1)
  const forward = ((a.z + b.z) * drive) / 2,
    lateral = ((a.x + b.x) * drive) / 2
  g.cooperating = Math.hypot(forward, lateral) > 0.09
  g.driveX = lateral * speed
  g.driveZ = forward * speed
  // Equal inputs translate the load. The difference of the two grip
  // velocities turns it. Moving in opposite directions twists the poles.
  const dx = a.x - b.x,
    dz = a.z - b.z
  const twist = dx * Math.cos(g.yaw) + dz * Math.sin(g.yaw)
  g.steer = clamp(lateral * 0.64 + twist * 0.43, -0.9, 0.9)
  integrateDrive(g, dt, both)
  const effort = Math.max(Math.hypot(dx, dz) - 0.85, Math.abs(a.mag - b.mag) - 0.4)
  g.strain += (clamp(effort * 1.4) - g.strain) * damp(dt, 5)
}
// The client may advance the last observed drive, never collisions, balance,
// checkpoint selection or any other rule that changes the round.
function integrateDrive(g, dt, both) {
  const response = damp(dt, both ? 10.5 : 7.3)
  g.vx += (g.driveX - g.vx) * response
  g.vz += (g.driveZ - g.vz) * response
  g.x += g.vx * dt
  g.z = clamp(g.z + g.vz * dt, -CARRY_LENGTH, -g.checkpoint + 2.25)
  if (g.z >= -g.checkpoint + 2.25) g.vz = Math.min(0, g.vz)

  g.spin += ((g.steer - g.yaw) * 23 - g.spin * 8) * dt
  g.yaw = clamp(g.yaw + g.spin * dt, -0.94, 0.94)
}

export function projectCarryDrive(p, lead) {
  lead = clamp(lead, 0, CARRY_MAX_LEAD)
  const { x, z, yaw, roll } = p.rig
  const body = { ...p.motion, x, z, yaw, roll, checkpoint: p.checkpoint }
  if (p.phase !== 'live' || p.paused || p.struggle || p.fall) return body
  const braced = p.actors.every((a) => a.brace)
  for (let left = lead; left > 1e-6; left -= 0.025) integrateDrive(body, Math.min(0.025, left), braced)
  body.roll = clamp(roll + (body.sway * damp(lead, 6)) / 6, -1.12, 1.12)
  // Only a confirmed finish can put the distance readout at the summit.
  body.z = Math.max(body.z, -p.length + 0.001)
  return body
}
function impacts(g, actors, both) {
  if (g.t < g.guard) return
  const hit = (kind, p, direction, force) => {
    p.bumped = g.t
    g.danger += force * (both ? 0.52 : p.brace ? 0.8 : 1)
    g.sway += direction * (both ? 1.7 : 3.35)
    if (kind === 'bumper') {
      g.vx += direction * (both ? 0.85 : 2.7)
      g.spin += direction * side(p.id) * 1.16
    } else {
      g.vz *= 0.42
    }
    event(g, 'bump', { who: p.id, kind })
  }
  for (const a of actors) {
    for (const b of fixedBars) {
      const gap = Math.abs(b.z - a.z),
        key = b.id * 2 + a.id
      if (gap > 0.5) delete g.contacts[key]
      if (gap > 0.16 || g.contacts[key]) continue
      g.contacts[key] = true
      if (a.jump < b.h - 0.05) hit('bar', g.players[a.id], side(a.id), 0.67)
    }
  }
  for (let i = 0; i < mallets.length; ++i) {
    const key = 'm' + i
    if (Math.abs(mallets[i][0] + g.z) > 2.9) {
      delete g.contacts[key]
      continue
    }
    if (g.contacts[key]) continue
    const b = malletAt(i, g.t)
    const offset = clamp((g.z - b.z) / Math.cos(g.yaw), -CARRY_SPAN / 2, CARRY_SPAN / 2)
    const dx = g.x + Math.sin(g.yaw) * offset - b.x
    const dz = g.z - Math.cos(g.yaw) * offset - b.z
    const halfWidth = Math.abs(offset) > 1.35 ? 0.34 : 0.59
    if (Math.abs(dz) > b.d / 2 + 0.25 || Math.abs(dx) > b.w / 2 + halfWidth) continue
    g.contacts[key] = true
    hit('bumper', g.players[Number(offset < 0)], dx < 0 ? -1 : 1, 0.62)
  }
}
function balance(g, dt, actors, both) {
  let edge = 0
  for (const a of actors) {
    const r = carryRoad(-a.z)
    const offset = a.x - r.x
    const risk = clamp((Math.abs(offset) - r.width / 2 + 0.54) / 0.74)
    if (risk > Math.abs(edge)) edge = Math.sign(offset) * risk
  }
  g.edge = edge
  // Remember the last solid footing. A save pulls the pair back to that
  // position, so holding forward and brace cannot steer around the bends.
  if (!edge) {
    g.safeX = g.x
    g.safeZ = g.z
    g.safeYaw = g.yaw
  }
  const strain = Math.max(0, g.strain - 0.12)
  const pressure = strain * 0.92 + Math.abs(edge) * 1.8
  const relief = both ? 0.88 : 0.19
  g.danger = clamp(g.danger + dt * (pressure > 0.05 ? pressure : -relief))
  const tilt = -edge * 0.56 + g.spin * 0.12 - g.vx * 0.043
  const rattle = (g.strain * 0.22 + g.danger * 0.18) * Math.sin(g.t * 9)
  g.sway += ((tilt + rattle - g.roll) * 26 - g.sway * (both ? 10.2 : 5.9)) * dt
  g.roll = clamp(g.roll + g.sway * dt, -1.12, 1.12)
  if (g.danger < 1) return
  g.stumble = g.t
  g.rescue = 0
  g.cooperating = false
  g.vx = g.vz = g.spin = 0
  g.driveX = g.driveZ = 0
  g.steer = g.yaw
}
function save(g, dt, both) {
  const t = g.t - g.stumble
  g.rescue = clamp(g.rescue + dt * (both ? 1 / RECOVER : -0.9))
  const sign = Math.sign(-g.edge || g.roll || 1)
  const tip = sign * (0.73 + 0.17 * Math.sin(14 * t)) * (1 - g.rescue)
  g.roll += (tip - g.roll) * damp(dt, 11)
  if (both && g.edge) {
    const pull = damp(dt, 12)
    g.x += (g.safeX - g.x) * pull
    g.z += (g.safeZ - g.z) * pull
    g.yaw += (g.safeYaw - g.yaw) * pull
  }
  if (g.rescue >= 1 - 1e-6) {
    g.stumble = g.rescue = g.strain = g.sway = g.edge = 0
    g.guard = g.t + 1.1
    g.danger = 0.14
    ++g.saves
    event(g, 'rescue')
  } else if (t >= GRAB) {
    g.stumble = g.rescue = 0
    g.falling = g.t
    ++g.falls
    event(g, 'fall')
  }
}
function update(g, dt, inputs) {
  g.t = Math.min(g.finish, g.t + dt)
  if (g.phase === 'count' && g.t >= g.start - 1e-8) g.phase = 'live'
  const active = g.phase === 'live' && !g.falling
  for (const p of g.players) takeStep(g, p, inputs[p.id], active && !g.stumble)
  if (g.phase === 'count') return
  const both = inputs[0].brace && inputs[1].brace
  if (g.falling) {
    if (g.t - g.falling >= CARRY_FALL) reset(g)
  } else if (g.stumble) {
    for (const p of g.players) p.brace = inputs[p.id].brace
    save(g, dt, both)
  } else {
    move(g, dt, inputs[0], inputs[1], both)
    const { actors } = pose(g)
    impacts(g, actors, both)
    balance(g, dt, actors, both)
    g.best = Math.max(g.best, Math.min(-g.z, CARRY_LENGTH))
    const next = CARRY_CHECKPOINTS[sectionOf(-g.z)]
    if (next > g.checkpoint && !g.stumble) {
      g.checkpoint = next
      g.safeX = carryRoad(next).x
      g.safeZ = -next
      g.safeYaw = 0
      event(g, 'checkpoint', { checkpoint: next })
    }
  }
  const goal = -g.z >= CARRY_LENGTH && !g.stumble && !g.falling
  if (goal || g.t >= g.finish - 1e-8) {
    g.phase = 'end'
    g.reason = goal ? 'goal' : 'time'
    g.winner = goal ? 1 : -1
    if (goal) event(g, 'goal')
  }
  while (g.events.length && g.events[0].t < g.t - 1.6) g.events.shift()
}
export function advanceCarry(g, seconds, inputs = []) {
  if (!Number.isFinite(seconds) || seconds <= 0 || g.phase === 'end') return
  const controls = [control(inputs[0]), control(inputs[1])]
  while (seconds > 1e-7 && g.phase !== 'end') {
    const dt = Math.min(0.025, seconds)
    update(g, dt, controls)
    seconds -= dt
  }
}
export function carrySnapshot(g, seat) {
  const { actors, rig, fall } = pose(g)
  const progress = clamp(-g.z, 0, CARRY_LENGTH)
  for (const a of actors) {
    const bearer = g.players[a.id]
    a.jumpAt = round(bearer.leapt)
    // A visible wind-up lets a partner animate the next assisted hop
    // without receiving a copy of the other player's controls.
    a.windup = !!bearer.windup && g.vz < -0.2 && carryApproaching(g, a.z, 1, 3.3)
  }
  return {
    mode: 'carry',
    t: round(g.t),
    round: g.round,
    phase: g.phase,
    start: g.start,
    finish: g.finish,
    seq: g.seq,
    events: g.events.map((e) => ({ ...e })),
    winner: g.phase === 'end' ? (g.reason === 'goal' ? 'win' : 'loss') : null,
    reason: g.reason,
    me: { id: seat, jump: g.players[seat].jump, brace: g.players[seat].brace },
    actors,
    rig,
    motion: {
      vx: round(g.vx),
      vz: round(g.vz),
      spin: round(g.spin),
      sway: round(g.sway),
      driveX: round(g.driveX ?? g.vx),
      driveZ: round(g.driveZ ?? g.vz),
      steer: round(g.steer ?? g.yaw),
    },
    obstacles: carryHazards(g.t),
    progress: Math.floor(progress * 1000) / 1000,
    length: CARRY_LENGTH,
    best: round(g.best),
    checkpoint: g.checkpoint,
    section: sectionOf(progress),
    falls: g.falls,
    saves: g.saves,
    danger: round(g.danger),
    rescue: round(g.rescue),
    fall: g.falling ? Math.max(0.001, round(fall)) : 0,
    struggle: g.stumble ? round(Math.max(0, GRAB - (g.t - g.stumble))) : 0,
    cooperating: g.cooperating,
  }
}
