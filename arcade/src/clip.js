import { clamp, turn, vector, firstWall } from './world.js'
import { DOZE, ROLLING, OUT } from './sim.js'

// The follow camera can be behind a prop even when the toy's eyes are clear.
// DOM labels do not participate in the 3D depth test, so check the lens too.
export function hasLabelSight(from, actor, boxes) {
  if (!from || !boxes) return false
  const h = actor.mode === OUT ? 0.52 : actor.mode === ROLLING || actor.mode === DOZE ? 1.04 : 1.65
  for (const k of [0.94, 0.52, 0.17]) {
    const at = { x: actor.x, y: h * k, z: actor.z }
    const len = Math.hypot(from.x - at.x, from.y - at.y, from.z - at.z)
    if (firstWall(from, vector(from, at), boxes, len) >= len - 0.035) return true
  }
  return false
}

// A local rolling window of visible state, not a screen or audio recording.
// No session data, control targets, player mapping or persistent storage.
export class LastMoments {
  constructor() {
    this.reset()
  }
  reset(round = -1) {
    this.round = round
    this.frames = []
    this.events = []
    this.at = 0
  }
  effect(e) {
    if (e.type === 'fire' || e.type === 'roll' || e.type === 'draw') this.events.push(e)
  }
  capture(dt, time, actors, control) {
    this.at += Math.min(0.24, Math.max(0, dt))
    const frames = this.frames
    if (frames.length && this.at - frames[frames.length - 1].at < 0.05 - 1e-6) return
    const { yaw, pitch, aim, observe } = control
    frames.push({
      at: this.at,
      time,
      actors: actors.map((a) => ({ ...a })),
      control: { yaw, pitch, aim, observe },
      events: this.events,
    })
    this.events = []
    while (frames.length > 121 || frames[1]?.at <= this.at - 6) frames.shift()
  }
  get duration() {
    return this.frames.length > 1 ? this.frames[this.frames.length - 1].at - this.frames[0].at : 0
  }
  ready(p) {
    return !!(
      p?.mode === 'clock' &&
      p.phase === 'end' &&
      p.round === this.round &&
      p.results?.length >= 2 &&
      p.roster?.length === p.results.length &&
      this.duration >= 1
    )
  }
  sample(at) {
    const rows = this.frames
    if (!rows.length) return null
    const t = rows[0].at + clamp(at, 0, this.duration)
    let i = rows.length - 1
    while (i > 0 && rows[i].at > t + 1e-6) --i
    const a = rows[i],
      b = rows[i + 1]
    if (!b) return { ...a, index: i }
    const k = clamp((t - a.at) / (b.at - a.at), 0, 1)
    const mix = (u, v) => u + (v - u) * k
    const actors = a.actors.map((p, index) => {
      const q = b.actors[index]
      return {
        ...p,
        x: mix(p.x, q.x),
        z: mix(p.z, q.z),
        face: turn(p.face, q.face, k),
        speed: mix(p.speed, q.speed),
      }
    })
    const control = {
      ...a.control,
      yaw: turn(a.control.yaw, b.control.yaw, k),
      pitch: mix(a.control.pitch, b.control.pitch),
    }
    return { index: i, time: mix(a.time, b.time), actors, control }
  }
}
