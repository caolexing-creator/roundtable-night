import {
  R,
  HALF_X,
  HALF_Z,
  trainCenter,
  trainPeriod,
  hitBox,
  stations,
  solids,
  moveOut,
  distance,
  collisionSet,
  closestStation,
  clamp,
  yawTo,
  wrap,
  ROLL,
  DRAW,
  firstWall,
  rayBody,
  vector,
  along,
  trainFront,
  trainLength,
} from './world.js'
export const COUNT = 40,
  DURATION = 150,
  HP = 2,
  CLIP = 4,
  WALK = 1.95,
  ROLL_DISTANCE = 2.52
export const IDLE = 0,
  WALKING = 1,
  DOZE = 2,
  WIND = 3,
  GUN = 4,
  ROLLING = 5,
  STUN = 6,
  OUT = 7,
  SALUTE = 8,
  SNEEZE = 9
export const FOX = 0
export const actDuration = (mode) => (mode === SALUTE ? 1.12 : mode === SNEEZE ? 0.83 : 1.55)
export const actLabel = (mode) => (mode === SALUTE ? '敬礼' : mode === SNEEZE ? '打嗝' : '断电')
// One station clock drives the train, warning lamps, HUD and the crowd.
// Only the call is public. Which toys chose to respond remains unmarked.
export function paradeCue(t) {
  const index = Math.max(0, Math.floor((t - trainCenter + trainPeriod - 2.25) / trainPeriod))
  const at = trainCenter + index * trainPeriod
  const mode = [SALUTE, SNEEZE, DOZE][index % 3]
  return { at, mode, index, wait: at - t, active: t >= at - 1.75 && t <= at + 0.82 }
}

const rnd = (g) => (g.seed = (Math.imul(1664525, g.seed) + 1013904223) >>> 0) / 4294967296
const range = (g, a, b) => a + (b - a) * rnd(g)
const choose = (g, list) => list[Math.floor(rnd(g) * list.length)]
function shuffle(g, list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rnd(g) * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}
const num = (v, lim = 1) => (Number.isFinite(v) ? clamp(v, -lim, lim) : 0)
const counter = (v) => Math.floor(num(v, 0x7fffffff))
export function readInput(p = {}) {
  if (p === null || typeof p !== 'object') p = {}
  return {
    x: num(p.x),
    z: num(p.z),
    face: wrap(num(p.face, 1e6)),
    tx: num(p.tx, 80),
    ty: num(p.ty, 50),
    tz: num(p.tz, 80),
    aim: !!p.aim,
    held: !!p.held,
    sleep: !!p.sleep,
    roll: counter(p.roll),
    rollDir: Number.isFinite(p.rollDir) ? wrap(num(p.rollDir, 1e6)) : null,
    shot: counter(p.shot),
    shotHide: Number.isInteger(p.shotHide) && p.shotHide >= 0 && p.shotHide <= 0x7fffffff ? p.shotHide : null,
    hide: counter(p.hide),
    act: counter(p.act),
    blend: counter(p.blend),
    jump: counter(p.jump),
    jumpHeld: !!p.jumpHeld,
    brace: !!p.brace,
  }
}
const idle = readInput()
function pilot(index) {
  return {
    id: index,
    hp: HP,
    ammo: CLIP,
    charges: 2,
    nextCharge: 0,
    readyAt: 0,
    reload: 0,
    jam: 0,
    shield: 0,
    holster: 0,
    shot: 0,
    roll: 0,
    hide: 0,
    pending: 0,
    auto: true,
    act: 0,
    blend: 0,
    queued: 0,
    lastBeat: -1,
    gags: 0,
    hits: 0,
    mistakes: 0,
    shots: 0,
    kos: 0,
    winding: 0,
    near: 0,
    check: 0,
  }
}
// Choose an initial over-the-shoulder view with room for the camera and
// a few toys in front. This does not depend on the other seat's identity.
function initialView(a, actors) {
  const center = yawTo(-a.x, -a.z)
  let best = -Infinity,
    view = center
  for (let j = -8; j < 8; j++) {
    const yaw = center + (j * Math.PI) / 8
    const s = Math.sin(yaw),
      c = Math.cos(yaw)
    const o = { x: a.x, y: 1.51, z: a.z }
    const front = firstWall(o, { x: s, y: -0.06, z: -c }, solids, 8.5, 0.08)
    const back = firstWall(
      o,
      { x: c * 0.145 - s * 0.968, y: 0.19, z: s * 0.145 + c * 0.968 },
      solids,
      5.14,
      0.1,
    )
    let crowd = 0,
      blocked = 0
    for (const b of actors) {
      if (b === a) continue
      const dx = b.x - a.x,
        dz = b.z - a.z,
        depth = dx * s - dz * c,
        side = Math.abs(dx * c + dz * s)
      if (depth > 0 && depth < 10.8 && side < 0.72 * (depth + 4.4)) {
        const len = Math.hypot(dx, dz)
        if (firstWall(o, { x: dx / len, y: 0, z: dz / len }, solids, len) >= len - 0.2)
          crowd += side < 0.28 * (depth + 4.4) ? 1.6 : 0.78
      }
      if (depth < -0.22 && depth > -4.7 && side < 1.13) blocked += 0.45
    }
    const score =
      Math.min(5.08, back) * 2.7 +
      front * 0.83 +
      Math.min(12, crowd) * 0.42 +
      0.9 * Math.cos(yaw - center) -
      blocked
    if (score > best) {
      view = yaw
      best = score
    }
  }
  return wrap(view)
}
function event(g, type, data) {
  g.events.push({ id: ++g.seq, t: +g.t.toFixed(3), type, ...data })
}
export function makeGame(seed = 17, practice = false, seats = 2) {
  const g = {
    t: 0,
    mode: 'clock',
    seed: seed >>> 0,
    round: seed >>> 0,
    practice,
    phase: practice ? 'warm' : 'count',
    start: practice ? 0 : 3.1,
    finish: practice ? 0 : DURATION + 3.1,
    actors: [],
    players: [],
    seq: 0,
    events: [],
    winner: null,
    reason: '',
  }
  for (let i = 0; i < COUNT; i++) {
    let a
    for (let k = 0; k < 400; k++) {
      a = { x: range(g, 1 - HALF_X, HALF_X - 1), z: range(g, 0.88 - HALF_Z, HALF_Z - 0.88) }
      const test = { ...a }
      moveOut(test, solids, 0.61)
      if (Math.abs(a.z) > 0.95 && distance(test, a) < 1e-4 && g.actors.every((b) => distance(b, a) > 1.25))
        break
    }
    g.actors.push({
      ...a,
      skin: FOX,
      actAt: -50,
      actEnd: 0,
      actMode: 0,
      armedRoll: false,
      surpriseAt: -50,
      vx: 0,
      vz: 0,
      face: range(g, -Math.PI, Math.PI),
      speed: 0,
      mode: 0,
      gunAt: -50,
      rollEnd: -50,
      rollDir: 0,
      hitAt: -50,
      stun: 0,
      still: range(g, 0, 2),
      ai: {
        until: 0,
        kind: 'stop',
        x: 0,
        z: 0,
        bump: 0,
        trait: Math.floor(rnd(g) * 6),
        interest: range(g, 0, 1),
      },
    })
  }
  // Draw both sides from compatible pairs. A random fallback must never
  // place the two players shoulder to shoulder in a crowded alcove.
  const ids = shuffle(
    g,
    g.actors.map((_, i) => i),
  )
  const two = []
  const fits = ids
    .map((_, i) => i)
    .map((i) => {
      const a = g.actors[i]
      if (Math.abs(a.x) > 10.7 || Math.abs(a.z) < 1.62 || Math.abs(a.z) > 8.55 || closestStation(a))
        return false
      const o = { x: a.x, y: 1.3, z: a.z }
      return firstWall(o, vector(o, { x: 0, y: 1.3, z: 0 }), solids, 6) > 1.65
    })
  let score = -Infinity
  for (const [j, i] of ids.entries()) {
    for (let k = 0; k < j; k++) {
      const h = ids[k]
      const len = distance(g.actors[i], g.actors[h])
      if (len < 6.35) continue
      const rank =
        (fits[i] ? 1 : 0) +
        (fits[h] ? 1 : 0) +
        range(g, 0, 1.1) -
        Math.max(0, len - 9.3) * 0.55 -
        Math.max(0, 7.4 - len) * 0.6
      if (rank > score) {
        score = rank
        two[0] = i
        two[1] = h
      }
    }
  }
  const selected = two.length ? two : ids.slice(0, 2)
  const n = practice ? 1 : clamp(Math.floor(seats) || 2, 2, 5)
  while (selected.length < n) {
    let best = -Infinity,
      next = -1
    for (const i of ids) {
      if (selected.includes(i)) continue
      const closest = Math.min(...selected.map((k) => distance(g.actors[i], g.actors[k])))
      const rank = Math.min(8, closest) - Math.abs(8 - closest) * 0.4 + (fits[i] ? 0.64 : 0) + rnd(g)
      if (rank > best) {
        best = rank
        next = i
      }
    }
    selected.push(next)
  }
  g.players = selected.slice(0, n).map(pilot)
  // No fixed "human" pose on the starting bell. All forty get a real
  // wandering plan; only the owner can override their own toy.
  for (const a of g.actors) {
    plan(g, a)
    if (a.ai.kind === 'walk') a.face = yawTo(a.ai.x - a.x, a.ai.z - a.z)
  }
  for (const p of g.players) {
    const a = g.actors[p.id]
    p.view = initialView(a, g.actors)
    if (practice) {
      p.auto = false
      a.face = p.view
      a.ai.kind = 'stop'
      a.ai.until = 3
    }
  }
  return g
}
function setAct(a, mode, t) {
  a.actAt = t
  a.actMode = mode
  a.actEnd = t + actDuration(mode)
}
function copyCue(g, a, mode) {
  setAct(a, mode, g.t)
  // Autopilot and the crowd take the same short breath after a trick.
  a.ai.until = a.actEnd + range(g, 0.008, 0.52)
  a.ai.kind = 'stop'
}
// Pick a clear path around the first obstacle, with mild oversteer. Small
// loops and an occasional about-face are part of the clockwork gait.
function steer(a, n) {
  const o = { x: a.x, y: 1, z: a.z }
  const dx = n.x - a.x,
    dz = n.z - a.z,
    len = Math.hypot(dx, dz)
  if (len < 0.3) return
  const d = { x: dx / len, y: 0, z: dz / len }
  let near = len,
    wall
  for (const b of solids) {
    if (b.y > 0 || (n.kind === 'seek' && b.kind === 'wind')) continue
    const q = hitBox(o, d, b, R + 0.053)
    if (q < near) {
      near = q
      wall = b
    }
  }
  if (!wall || near > 3.1) return
  let cost = Infinity,
    dest
  for (const x of [wall.x0 - 0.68, wall.x1 + 0.68]) {
    for (const z of [wall.z0 - 0.68, wall.z1 + 0.68]) {
      const pos = { x, z },
        test = { x, z }
      moveOut(test, solids, R + 0.07)
      if (distance(test, pos) > 0.05) continue
      const l = distance(a, pos)
      if (l < 0.52) continue
      const turn = vector(o, { x, y: 1, z })
      if (hitBox(o, turn, wall, R - 0.025) < l - 0.04) continue
      const score = l + Math.hypot(n.x - x, n.z - z) * 1.16
      if (score < cost) {
        cost = score
        dest = pos
      }
    }
  }
  if (dest) {
    n.x = dest.x
    n.z = dest.z
  }
}
function plan(g, a) {
  const n = a.ai,
    t = g.t
  const pick = rnd(g)
  n.bump = 0
  const station = choose(g, stations)
  n.follow = -1
  if (pick < 0.06 || (n.trait === 2 && pick < 0.16)) {
    n.x = station.x
    n.z = station.z
    n.kind = 'seek'
    n.until = t + range(g, 2.3, 4.3)
  } else if (pick < 0.35) {
    n.kind = rnd(g) < 0.69 ? 'stop' : 'sleep'
    n.until = t + range(g, 0.58, 3.35)
    if (rnd(g) < 0.16) n.until += range(g, 1, 2.85)
  } else if (pick < 0.425 && t > 1.8) {
    n.kind = 'stop'
    const mode = choose(g, [SNEEZE, SALUTE])
    setAct(a, mode, t)
    n.until = a.actEnd + range(g, 0, 0.57)
  } else {
    n.kind = 'walk'
    n.until = t + range(g, 1.08, 3.75)
    const heading = a.face + range(g, -2.4, 2.4)
    const roam = range(g, 2.5, 6.5)
    n.x = a.x + Math.sin(heading) * roam
    n.z = a.z - Math.cos(heading) * roam
    if (pick < 0.55 || (n.trait === 5 && rnd(g) < 0.33)) {
      // A procession can form behind any walking toy, including a player.
      const friends = g.actors.filter(
        (b) => b !== a && b.mode === WALKING && distance(a, b) < 4.6 && distance(a, b) > 1.2,
      )
      if (friends.length) {
        const b = choose(g, friends)
        n.x = b.x + Math.sin(b.face) * 1.8
        n.z = b.z - Math.cos(b.face) * 1.8
        n.until = t + range(g, 0.98, 2.48)
      }
    } else if (pick < 0.675 || (n.trait === 3 && Math.abs(a.z) > 3.3 && rnd(g) < 0.435)) {
      n.x = clamp(a.x + range(g, -4.1, 4.1), -10.8, 10.8)
      n.z = Math.sign(a.z || 1) * 1.48
    } else if (n.trait === 0 || rnd(g) < 0.325) {
      // A second stream browses the shelves on each side. Choosing a
      // nearby shelf keeps return paths from all converging on the tracks.
      n.x = a.x + range(g, -4.4, 4.4)
      n.z = Math.sign(a.z || 1) * range(g, 5.8, HALF_Z - 1.2)
    }
    n.x = clamp(n.x, 1 - HALF_X, HALF_X - 1)
    n.z = clamp(n.z, 0.87 - HALF_Z, HALF_Z - 0.87)
  }
  if (n.kind === 'walk' || n.kind === 'seek') steer(a, n)
}
function think(g, a) {
  const n = a.ai,
    t = g.t
  if (a.stun > t || (a.actEnd > t && a.actAt <= t)) return idle
  if (t >= n.until) plan(g, a)
  const f = trainFront(t)
  if (Math.abs(a.z) < 1.52 && f > a.x - 2.3 && f < a.x + trainLength && n.kind !== 'train') {
    n.kind = 'train'
    n.x = a.x + range(g, -0.25, 0.7)
    n.z = Math.sign(a.z || 1) * 2.15
    n.until = t + range(g, 0.34, 0.73)
  }
  if (n.kind === 'stop' || n.kind === 'sleep') return n.kind === 'sleep' ? { ...idle, sleep: true } : idle
  const dx = n.x - a.x,
    dz = n.z - a.z,
    len = Math.hypot(dx, dz)
  if (len < (n.kind === 'seek' ? 1.36 : 0.32)) {
    n.until = t + (n.kind === 'seek' ? 2 : range(g, 0.45, 2.4))
    n.kind = 'stop'
    return idle
  }
  return { x: dx / len, z: dz / len }
}
// All toys, including human seats, use this same locomotion path.
function moveBody(g, a, p, i, dt, boxes) {
  const t = g.t
  let x = i.x,
    z = i.z,
    mag = Math.hypot(x, z)
  const gun = p && p.holster > t,
    roll = a.rollEnd > t
  if (a.mode === OUT) {
    a.speed = 0
    return
  }
  if (roll) {
    const pct = clamp(1 - (a.rollEnd - t) / ROLL, 0, 1)
    const speed = (ROLL_DISTANCE / ROLL) * (0.65 + 0.55 * Math.sin(pct * Math.PI))
    a.x += Math.sin(a.rollDir) * dt * speed
    a.z -= Math.cos(a.rollDir) * dt * speed
    a.mode = ROLLING
    a.speed = 0
    a.face = a.rollDir
    a.still = 0
  } else if (a.stun > t) {
    a.speed = 0
    a.mode = STUN
  } else if (a.actEnd > t && a.actAt <= t && !gun) {
    a.speed = 0
    a.still = 0
    a.mode = a.actMode
  } else {
    const beforeX = a.x,
      beforeZ = a.z
    const moving = mag > 0.09
    const spot = !moving && !gun && closestStation(a)
    a.still = moving || gun ? 0 : a.still + dt
    const wanted = gun ? i.face : moving ? yawTo(x, z) : spot ? yawTo(spot.x - a.x, spot.z - a.z) : a.face
    const limit = dt * (gun ? 23 : 7.6)
    a.face = wrap(a.face + clamp(wrap(wanted - a.face), -limit, limit))
    const speed = moving ? (gun ? 2.65 * clamp(mag * 0.5 + 0.5, 0, 1) : WALK) : 0
    a.speed += (speed - a.speed) * (1 - Math.exp(-(moving ? 16 : 20) * dt))
    if (a.speed < 0.04) a.speed = 0
    const heading = gun && moving ? wanted + wrap(yawTo(x, z) - wanted) : a.face
    const gain = !gun && moving ? Math.max(0.12, Math.cos(wrap(wanted - a.face))) : 1
    a.x += a.speed * dt * Math.sin(heading) * gain
    a.z -= a.speed * dt * Math.cos(heading) * gain
    a.mode = gun ? GUN : moving || a.speed > 0.17 ? WALKING : spot ? WIND : i.sleep ? DOZE : IDLE
    // Untimed sleep (manual or AI) must not inherit a previous trick's clock.
    if (a.mode === DOZE) a.actAt = -50
    moveOut(a, boxes)
    if (a.mode === WALKING) {
      if (!p || (p.auto && a.ai)) {
        if (Math.hypot(a.x - beforeX, a.z - beforeZ) < dt * 0.48) a.ai.bump += dt
        else a.ai.bump = 0
        if (a.ai.bump > 0.56) {
          a.ai.kind = 'walk'
          a.ai.x = a.x - Math.sin(a.face) * 2.5 + range(g, -1.5, 1.5)
          a.ai.z = a.z + Math.cos(a.face) * 2.5 + range(g, -1.5, 1.5)
          a.ai.until = t + range(g, 0.7, 1.55)
          a.ai.bump = 0
        }
      }
    }
  }
  moveOut(a, boxes)
}
// A hide after the tap cancels it. A tap after a hide must still draw when
// both counters arrive together. Legacy clients gave the hide priority.
const tapIntent = (p, i) => i.shot !== p.shot && (i.shotHide ?? p.hide) === i.hide
const combatIntent = (p, i, tap) => i.aim || i.held || tap || i.roll !== p.roll
const rollHeading = (i) =>
  Number.isFinite(i.rollDir) ? i.rollDir : Math.hypot(i.x, i.z) > 0.12 ? yawTo(i.x, i.z) : i.face
const manualAct = (count) => [SALUTE, SNEEZE, DOZE][(count - 1) % 3] || SALUTE
// Local-only presentation between authoritative samples. Reuse collision,
// steering, stride timing and roll displacement. HP, ammo, hit tests and
// proximity are never decided by this visual prediction.
export function predictBody(source, p, input, t, elapsed, actionAge) {
  const a = { ...source, still: source.mode === DOZE ? 3 : 0, stun: 0, actEnd: 0 }
  if (source.mode === OUT) return a
  const moving = Math.hypot(input.x, input.z) > 0.09
  const tap = tapIntent(p, input)
  const combat = combatIntent(p, input, tap)
  const blend = input.blend !== p.blend && !moving && !combat && t >= p.jam
  const allowAct = !combat && !input.sleep && !blend
  let queued = allowAct ? p.queued : 0
  let lead = clamp(elapsed, 0, 0.24)
  const local = { holster: p.holster }
  if (input.hide !== p.hide) local.holster = Math.min(p.holster, Math.max(t, p.jam))
  if (blend) local.holster = 0
  if (allowAct && a.actAt >= 0 && (a.mode === SALUTE || a.mode === SNEEZE || a.mode === DOZE)) {
    setAct(a, a.mode, a.actAt)
  }
  if (allowAct && input.act !== p.act && t >= p.jam && t >= a.rollEnd) {
    local.holster = 0
    const cue = paradeCue(t)
    // A pre-press must wait for the server's individual reaction delay.
    if (cue.active && cue.wait <= 0 && p.lastBeat !== cue.index && !queued) queued = cue.at
    else if (!cue.active && !paradeCue(t + lead).active && t >= a.actEnd) setAct(a, manualAct(input.act), t)
  }
  if (p.auto && allowAct && !moving && !a.actEnd) {
    if (source.mode === WALKING) {
      const coast = Math.min(0.22, lead, queued ? Math.max(0, queued - t) : Infinity)
      a.x += (source.vx ?? Math.sin(a.face) * a.speed) * coast
      a.z += (source.vz ?? -Math.cos(a.face) * a.speed) * coast
      moveOut(a, collisionSet(t + lead))
    }
    if (queued && t + lead >= queued) {
      setAct(a, paradeCue(queued).mode, Math.max(t, queued))
      a.mode = a.actMode
      a.speed = 0
    }
    return a
  }
  const earlyRoll =
    input.roll !== p.roll && p.charges > 0 && t >= source.rollEnd + 0.12 && actionAge.roll < 0.49
  if (earlyRoll) {
    a.rollDir = rollHeading(input)
    a.rollEnd = t + ROLL
    a.armedRoll = source.mode === GUN
    lead = Math.max(0.002, actionAge.roll)
    local.holster = 0
  } else if (a.mode === ROLLING && a.rollEnd > t && actionAge.roll < 0.71) {
    // Reconciliation cannot wind a tumble backwards when an ack is late.
    lead = Math.min(a.rollEnd - t, Math.max(lead, actionAge.roll - (t - a.rollEnd + ROLL)))
  }
  const drawing =
    (input.aim || input.held || (tap && actionAge.shot < 0.46)) &&
    t >= p.jam &&
    a.rollEnd <= t &&
    local.holster <= t
  if (drawing) {
    local.holster = t + 0.52
    a.gunAt = t - Math.min(0.26, input.aim ? actionAge.aim : actionAge.shot)
  }
  let dt = 0
  while (dt < lead - 0.00001) {
    const step = Math.min(0.025, lead - dt)
    dt += step
    if (queued && t + dt >= queued) {
      setAct(a, paradeCue(queued).mode, Math.max(t, queued))
      queued = 0
    }
    moveBody({ t: t + dt }, a, local, input, step, collisionSet(t + dt))
  }
  if (earlyRoll) a.rollEnd = t + elapsed + ROLL - lead
  else if (a.mode === ROLLING) a.rollEnd = source.rollEnd + elapsed - lead
  if (a.mode === GUN && drawing) a.gunAt += elapsed
  return a
}
function action(g, p, a, i, dt, cue) {
  const t = g.t
  const move = Math.hypot(i.x, i.z) > 0.09
  const tap = tapIntent(p, i)
  const active = combatIntent(p, i, tap)
  if (p.blend !== i.blend) {
    p.blend = i.blend
    if (!active && !move && t >= p.jam) {
      p.auto = true
      a.ai.until = 0
      p.queued = 0
      p.pending = 0
      p.holster = 0
      a.actEnd = 0
    }
  }
  if (move || active || i.sleep) p.auto = false
  if (active || i.sleep) {
    p.queued = 0
    a.actEnd = 0
  }
  if (i.act !== p.act) {
    p.act = i.act
    if (!active && !i.sleep && t >= p.jam && t >= a.rollEnd && a.stun <= t) {
      p.pending = p.holster = 0
      if (cue.active && !p.queued && p.lastBeat !== cue.index) {
        p.queued = cue.at + (cue.wait > 0 ? range(g, 0.018, 0.39) : 0)
      } else if (!cue.active && t >= a.actEnd) {
        setAct(a, manualAct(i.act), t)
      }
    }
  }
  if (p.queued && p.queued <= t) {
    p.queued = 0
    if (cue.active && !active && a.rollEnd <= t && p.lastBeat !== cue.index) {
      copyCue(g, a, cue.mode)
      p.gags++
      p.lastBeat = cue.index
      // A well-timed imitation earns a private spring charge.
      p.charges = Math.min(2, p.charges + 1)
    }
  }
  if (p.hide !== i.hide) {
    p.hide = i.hide
    p.pending = 0
    p.holster = Math.min(p.holster, Math.max(t, p.jam))
  }
  p.shot = i.shot
  if (tap) p.pending = t + 0.47
  if (i.held) p.pending = Math.max(p.pending, t + 0.12)
  if (p.reload && p.reload <= t) {
    p.ammo = CLIP
    p.reload = 0
  }
  if (p.charges < 2 && p.nextCharge <= t) {
    p.charges++
    p.nextCharge = t + 3.5
  }
  if (i.roll !== p.roll) {
    p.roll = i.roll
    if (p.charges > 0 && t >= a.rollEnd + 0.12 && t >= a.stun) {
      p.charges--
      if (p.charges === 1) p.nextCharge = t + 3.5
      a.rollDir = rollHeading(i)
      a.armedRoll = p.holster > t || a.mode === GUN
      a.rollEnd = t + ROLL
      p.pending = 0
      p.holster = 0
      event(g, 'roll', { who: p.id, x: a.x, z: a.z })
    }
  }
  if (a.rollEnd > t || a.stun > t) {
    if (a.rollEnd - t > 0.14 || a.stun > t) p.pending = 0
    return false
  }
  if ((i.aim || p.pending > t) && p.jam <= t) {
    if (p.holster <= t) {
      a.gunAt = t
      p.readyAt = Math.max(p.readyAt, t + DRAW)
      event(g, 'draw', { who: p.id, x: a.x, z: a.z })
    }
    p.holster = Math.max(p.holster, t + (i.aim ? 0.32 : 0.48))
    if (p.pending > t && p.ammo && !p.reload && t >= p.readyAt) {
      p.pending = 0
      p.readyAt = t + 0.46
      p.holster = t + 1.24
      p.shots++
      p.ammo--
      if (!p.ammo) p.reload = t + 1.65
      return true
    }
  }
  return false
}
function fire(g, p, i, boxes) {
  const a = g.actors[p.id],
    t = g.t
  const o = { x: a.x, y: 1.03, z: a.z }
  let d = vector(o, { x: i.tx, y: i.ty, z: i.tz })
  if (Math.hypot(i.tx - a.x, i.tz - a.z) < 0.2 || Math.abs(wrap(yawTo(d.x, d.z) - i.face)) > 1.35)
    d = { x: Math.sin(i.face), y: 0, z: -Math.cos(i.face) }
  let nearest = firstWall(o, d, boxes)
  let hit = -1
  for (let j = 0; j < g.actors.length; j++) {
    if (j === p.id) continue
    const b = g.actors[j]
    if (b.mode === OUT) continue
    if (b.rollEnd - t > 0.09 && b.rollEnd - t < ROLL - 0.035) continue
    const at = rayBody(o, d, b, t)
    if (at < nearest) {
      hit = j
      nearest = at
    }
  }
  const end = along(o, d, nearest)
  const ev = { who: p.id, from: o, to: end, hit, result: 'miss' }
  if (hit !== -1) {
    const target = g.actors[hit],
      q = g.players.find((item) => item.id === hit)
    if (q) {
      if (q.shield > t) {
        ev.result = 'shield'
      } else {
        q.hp--
        p.hits++
        if (q.hp <= 0) {
          p.kos++
          q.near = 0
          q.eliminated = g.t
        }
        q.shield = t + 0.93
        target.hitAt = t
        ev.result = q.hp > 0 ? 'hit' : 'out'
        if (q.hp <= 0) target.mode = OUT
      }
    } else {
      p.mistakes++
      target.hitAt = t
      target.actEnd = 0
      target.stun = t + 1.12
      p.jam = t + 1.15
      p.readyAt = Math.max(p.jam, p.readyAt)
      p.holster = p.jam + 0.2
      ev.result = 'toy'
    }
  }
  for (const actor of g.actors) {
    if (
      actor === a ||
      actor === g.actors[hit] ||
      actor.mode === OUT ||
      actor.mode === GUN ||
      actor.rollEnd > t
    )
      continue
    const radius = Math.min(distance(actor, end), distance(actor, a))
    if (radius > 4.35) continue
    // Including other unarmed seats avoids a tell when a crowd flinches.
    actor.surpriseAt = t + radius * 0.036 + range(g, 0, 0.065)
    const k = rnd(g)
    if (k < 0.34) {
      actor.ai.kind = 'sleep'
      actor.ai.until = t + range(g, 0.45, 1.45)
    } else if (k < 0.77) {
      const n = actor.ai
      n.kind = 'walk'
      n.until = t + range(g, 0.6, 1.7)
      n.x = actor.x + (actor.x - end.x) + range(g, -1.6, 1.6)
      n.z = actor.z + (actor.z - end.z) + range(g, -1.6, 1.6)
    }
  }
  event(g, 'fire', ev)
}
export function endRound(g, reason = 'ko') {
  g.phase = 'end'
  const value = (p) => p.hp * 1000 + (g.players.length > 2 && reason === 'time' && p.hp > 0 ? p.hits : 0)
  const top = Math.max(...g.players.map(value))
  const tied = g.players.filter((p) => value(p) === top)
  g.winner = tied.length === 1 ? g.players.indexOf(tied[0]) : -1
  g.drawSeats = tied.map((p) => g.players.indexOf(p))
  g.reason = reason
}
// Thresholds are deliberately broad. No per-frame, directional or exact range output.
export function bandFor(distance, previous = 0) {
  if (distance < (previous === 3 ? 3.65 : 3.1)) return 3
  if (distance < (previous >= 2 ? 6.45 : 5.8)) return 2
  if (distance < (previous >= 1 ? 10.05 : 9.25)) return 1
  return 0
}
export function step(g, dt, inputs = []) {
  if (g.phase === 'end') return
  g.t += dt
  const t = g.t,
    boxes = collisionSet(t)
  if (g.phase === 'count' && t >= g.start) g.phase = 'live'
  const counting = g.phase === 'count'
  const pending = []
  const cue = paradeCue(t)
  const byId = []
  for (const [j, p] of g.players.entries()) {
    byId[p.id] = j
    const a = g.actors[p.id],
      i = inputs[j] || idle
    if (p.hp <= 0) {
      a.speed = 0
      a.mode = OUT
      continue
    }
    if (counting) {
      p.roll = i.roll
      p.hide = i.hide
      p.shot = i.shot
      p.act = i.act
      p.blend = i.blend
      continue
    }
    if (action(g, p, a, i, dt, cue)) pending.push([p, i])
  }
  for (let j = 0; j < COUNT; j++) {
    const a = g.actors[j],
      seat = byId[j],
      p = g.players[seat]
    a.lastX = a.x
    a.lastZ = a.z
    if (a.mode === OUT) continue
    // Some toys miss the cue, and a few react a little late. Skipping a
    // gesture is a clue, never proof. Calls are never auto-played by a user.
    if (!p && cue.wait <= 0 && cue.wait > -0.62 && a.cue !== cue.index) {
      a.cue = cue.index
      if (rnd(g) < 0.81 && a.stun <= t) {
        const at = t + range(g, 0.018, 0.39)
        a.scheduled = at
        a.scheduledMode = cue.mode
      }
    }
    if (!p && a.scheduled && t >= a.scheduled) {
      if (a.stun <= t) {
        copyCue(g, a, a.scheduledMode)
      }
      a.scheduled = 0
    }
    const brain = counting || !p || p.auto
    const motion = brain ? think(g, a) : inputs[seat] || idle
    moveBody(g, a, counting ? null : p, motion, dt, boxes)
    if (p) {
      if (a.mode === WIND) {
        p.winding += dt
        if (p.winding >= 0.72 && p.winding - dt < 0.72) {
          if (p.charges < 2 || p.ammo < CLIP) event(g, 'wind', { who: p.id, x: a.x, z: a.z })
          p.charges = 2
          p.ammo = CLIP
          p.reload = 0
        }
      } else p.winding = 0
    }
  }
  // Identical soft separation for the whole crowd; no bump test for identifying a human.
  for (let j = 0; j < COUNT; j++) {
    const a = g.actors[j]
    for (let k = 0; k < j; k++) {
      const b = g.actors[k],
        dx = b.x - a.x,
        dz = b.z - a.z,
        r2 = dx * dx + dz * dz
      if (r2 > 0.83 * 0.83 || a.mode === OUT || b.mode === OUT || a.mode === ROLLING || b.mode === ROLLING)
        continue
      const len = Math.sqrt(r2) || 0.0001,
        kick = ((0.83 - len) * 0.46) / len
      a.x -= dx * kick
      a.z -= dz * kick
      b.x += dx * kick
      b.z += dz * kick
    }
  }
  for (const a of g.actors) {
    if (a.mode !== OUT) moveOut(a, boxes, R)
    const vx = clamp((a.x - a.lastX) / Math.max(0.001, dt), -3, 3)
    const vz = clamp((a.z - a.lastZ) / Math.max(0.001, dt), -3, 3)
    const follow = 1 - Math.exp(-dt * 32)
    a.vx = (a.vx || 0) * (1 - follow) + vx * follow
    a.vz = (a.vz || 0) * (1 - follow) + vz * follow
  }
  for (const [p, i] of pending) fire(g, p, i, boxes)
  if (!g.practice && !counting) {
    const alive = g.players.filter((p) => p.hp > 0)
    // Shrink the listening area in a full room, then open it back up as
    // the crowd thins. The last bell samples more often, never invents a foe.
    const finale = g.finish - t <= 24
    const radius = Math.sqrt(2 / Math.max(2, alive.length))
    const reach = finale ? radius + (1 - radius) * 0.32 : radius
    for (const p of alive) {
      if (t < p.check) continue
      let d = Infinity
      for (const q of alive) if (q !== p) d = Math.min(d, distance(g.actors[p.id], g.actors[q.id]))
      p.check = t + (finale ? range(g, 0.36, 0.56) : range(g, 0.68, 1.03))
      p.near = bandFor(d / reach, p.near)
    }
    if (alive.length < 2 || t >= g.finish) endRound(g, alive.length < 2 ? 'ko' : 'time')
  }
  while (g.events.length && g.events[0].t < t - 1.45) g.events.shift()
}
export function advance(g, seconds, inputs) {
  let rem = seconds
  while (rem > 0.000001) {
    const dt = Math.min(rem, 1 / 40)
    step(g, dt, inputs)
    rem -= dt
  }
}
const round = (n) => Math.round(n * 100) / 100
const frame = (a) => [
  round(a.x),
  round(a.z),
  round(a.face),
  FOX,
  a.mode,
  round(a.speed),
  round(a.gunAt),
  round(a.rollEnd),
  round(a.hitAt),
  round(a.rollDir),
  round(a.actAt ?? -50),
  Number(a.mode === ROLLING && a.armedRoll === true),
  round(a.surpriseAt ?? -50),
  round(a.vx || 0),
  round(a.vz || 0),
]
export function unpack(r) {
  return {
    x: r[0],
    z: r[1],
    face: r[2],
    skin: FOX,
    mode: r[4],
    speed: r[5],
    gunAt: r[6],
    rollEnd: r[7],
    hitAt: r[8],
    rollDir: r[9],
    actAt: r[10] ?? -50,
    armedRoll: !!r[11],
    surpriseAt: r[12] ?? -50,
    vx: r[13] ?? 0,
    vz: r[14] ?? 0,
  }
}
// The opponent's identity is not tagged in the crowd. Winding is private,
// so use of the shared station cannot reveal a human via events or audio.
export function snapshot(g, seat) {
  const p = g.players[seat]
  const done = g.phase === 'end'
  return {
    mode: 'clock',
    t: round(g.t),
    round: g.round,
    phase: g.phase,
    start: g.start,
    finish: g.finish,
    seq: g.seq,
    winner: done
      ? g.winner === seat
        ? 'win'
        : g.winner === -1 && (!g.drawSeats || g.drawSeats.includes(seat))
          ? 'tie'
          : 'loss'
      : null,
    reason: g.reason,
    me: { ...p, winding: round(p.winding), view: round(p.view) },
    actors: g.actors.map(frame),
    events: g.events.filter((e) => e.type !== 'wind' || e.who === p.id),
    alive: g.players.filter((m) => m.hp > 0).length,
    other: done && g.players.length === 2 ? g.players[1 - seat].id : null,
    results: done
      ? g.players.map((m, seat) => ({
          seat,
          id: m.id,
          hp: m.hp,
          hits: m.hits,
          kos: m.kos,
          shots: m.shots,
          gags: m.gags,
          mistakes: m.mistakes,
          won: g.winner === seat,
        }))
      : undefined,
  }
}
