// The Worker, LAN server and downloadable edition share the exact same table.
// Public names belong to seats. Never attach the roster to a toy on the floor.
import { makeGame, snapshot, advance, readInput, endRound, OUT } from './sim.js'
import { makeCarry, carrySnapshot, advanceCarry } from './carry.js'

export const AWAY_MS = 7500,
  GRACE_MS = 45000,
  EXPIRY_MS = 1000 * 60 * 20
export const operations = ['create', 'join', 'resume', 'sync', 'ready', 'start', 'again', 'leave']
export class RoomError extends Error {
  constructor(code) {
    super(code)
    this.name = 'RoomError'
  }
}
function fail(code) {
  throw new RoomError(code)
}
// Input may have been saved without a physics step. Release held controls
// after a gap, but keep the direction and target of each pending press.
const neutral = (i) =>
  readInput({
    roll: i?.roll,
    rollDir: i?.rollDir,
    hide: i?.hide,
    shot: i?.shot,
    shotHide: i?.shotHide,
    face: i?.face,
    tx: i?.tx,
    ty: i?.ty,
    tz: i?.tz,
    act: i?.act,
    blend: i?.blend,
    jump: i?.jump,
  })
export function profile(input, seat = 0) {
  const name =
    typeof input?.name === 'string'
      ? input.name.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069<>&]/gu, '').trim()
      : ''
  return {
    name: Array.from(name).slice(0, 12).join('') || '玩家' + (seat + 1),
    avatar: Number.isInteger(input?.avatar) && input.avatar >= 0 && input.avatar < 10 ? input.avatar : seat,
  }
}
const member = (token, now, data, index) => ({
  ...profile(data, index),
  token,
  last: now,
  ready: index === 0,
  seq: -1,
  input: readInput(),
})
export function makeRoom(code, token, now, seed, options = {}) {
  const game = options.game === 'carry' ? 'carry' : 'clock'
  const count =
    game === 'carry'
      ? 2
      : Number.isInteger(options.count) && options.count >= 2 && options.count <= 5
        ? options.count
        : 2
  return {
    code,
    game,
    count,
    at: now,
    touched: now,
    paused: 0,
    joined: 0,
    rev: 0,
    players: [member(token, now, options, 0)],
    g: { phase: 'lobby', t: 0, round: 1 },
  }
}
function init(r, now, seed) {
  const round = r.g.round + 1
  r.g = r.game === 'carry' ? makeCarry(seed) : makeGame(seed, false, r.count)
  r.g.round = round
  r.at = now
  r.joined = now
  r.paused = 0
  r.players.forEach((p) => {
    p.ready = false
    p.input = readInput()
    p.seq = -1
    p.last = now
  })
}
function forfeit(r, seat) {
  if (r.g.phase === 'end') return
  const g = r.g
  if (r.game === 'carry') {
    g.phase = 'end'
    g.reason = 'left'
    g.winner = -1
  } else {
    const p = g.players[seat]
    if (p.hp > 0) {
      p.hp = 0
      p.eliminated = g.t
      const a = g.actors[p.id]
      a.hitAt = g.t
      a.mode = OUT
      a.speed = 0
    }
    if (g.players.filter((p) => p.hp > 0).length < 2) endRound(g, 'left')
  }
  r.paused = 0
}
// A leave can be durably marked between physics ticks. Settle it before
// serving the next observation, with the exact same rules as a normal exit.
// Reapplying this to an already eliminated participant is a no-op.
export function settleDepartures(r) {
  if (r.g.phase === 'live' || r.g.phase === 'count') {
    for (const [seat, p] of r.players.entries()) {
      if (p.left && (r.game === 'carry' || r.g.players[seat].hp > 0)) forfeit(r, seat)
    }
  }
  return r
}
export function tickRoom(r, now) {
  const elapsed = Math.min(0.36, Math.max(0, (now - r.at) * 0.001))
  r.at = now
  if (r.g.phase === 'end' || r.g.phase === 'lobby') return
  let pause = false
  for (const [seat, p] of r.players.entries()) {
    if (p.left || r.g.players[seat]?.hp === 0) continue
    if (now - p.last > GRACE_MS) {
      p.left = true
      forfeit(r, seat)
      if (r.g.phase === 'end') return
    } else if (r.count === 2 && now - p.last > AWAY_MS) pause = true
  }
  if (pause) {
    r.paused ||= now
    return
  }
  r.paused = 0
  const inputs = r.players.map((p) => (p.left || now - p.last > 440 ? neutral(p.input) : p.input))
  if (r.game === 'carry') advanceCarry(r.g, elapsed, inputs)
  else advance(r.g, elapsed, inputs)
}
export function processRoom(r, op, now, randomToken, randomSeed) {
  if (!r || r.closed || now - r.touched > EXPIRY_MS) fail('missing')
  if (!operations.includes(op.op)) fail('missing')
  const waiting = r.g.phase === 'lobby'
  if (waiting) {
    if (now - r.players[0].last > GRACE_MS) fail('missing')
    r.players = r.players.filter((m, index) => index === 0 || now - m.last <= GRACE_MS)
  }
  let seat = r.players.findIndex((p) => p.token === op.token)
  if (op.op === 'join' && seat < 0) {
    if (!waiting || r.players.length >= r.count) fail('full')
    seat = r.players.length
    r.players.push(member(randomToken(), now, op, seat))
  }
  if (seat < 0 || !r.players[seat].token || r.players[seat].left) fail('lost')
  const p = r.players[seat]
  const current = op.round === r.g.round
  const fresh = op.op === 'sync' && current && Number.isSafeInteger(op.seq) && op.seq > p.seq
  const slice =
    fresh && !waiting && !r.paused && now - p.last < 440 ? Math.max(0, Math.min(36, now - r.at)) : 0
  tickRoom(r, now - slice)
  if (p.left) fail('lost')
  r.touched = now
  p.last = now
  r.rev++
  if (op.op === 'leave') {
    p.left = true
    if (waiting) {
      if (seat === 0) r.closed = true
      else r.players.splice(seat, 1)
    } else forfeit(r, seat)
    return -1
  }
  if (waiting && current) {
    if (op.op === 'ready' && seat !== 0) p.ready = !!op.ready
    if (op.op === 'start') {
      if (seat !== 0) fail('host')
      if (r.players.length !== r.count || r.players.some((m) => !m.ready || now - m.last > AWAY_MS))
        fail('waiting')
      init(r, now, randomSeed())
    }
  } else if (op.op === 'again' && current && r.g.phase === 'end') {
    if (r.players.some((q) => q.left || now - q.last > GRACE_MS)) fail('missing')
    p.ready = true
    if (r.players.every((q) => q.ready)) init(r, now, randomSeed())
  }
  if (fresh) {
    p.seq = op.seq
    if (!waiting) p.input = readInput(op.input)
    if (slice > 0) tickRoom(r, now)
  }
  return seat
}
export function packet(r, seat, now, handshake = false) {
  if (seat === -1) return { left: true }
  if (r.closed) return { error: 'missing' }
  const player = r.players[seat]
  if (!player || player.left) return { error: 'lost' }
  const lobby = r.g.phase === 'lobby',
    end = r.g.phase === 'end'
  const state = lobby
    ? {
        mode: r.game,
        t: 0,
        phase: 'lobby',
        round: r.g.round,
        me: { id: seat },
        seq: 0,
        events: [],
        actors: [],
      }
    : r.game === 'carry'
      ? carrySnapshot(r.g, seat)
      : snapshot(r.g, seat)
  const peers = r.players.filter((p) => p !== player)
  return {
    ...state,
    code: r.code,
    ack: player.seq,
    revision: r.rev,
    token: handshake ? player.token : undefined,
    seat,
    seats: r.players.length,
    capacity: r.count,
    paused: r.paused > 0,
    ready: player.ready,
    peerReady: peers.some((p) => p.ready),
    gone: peers.some((p) => p.left || now - p.last > GRACE_MS),
    roster:
      lobby || end
        ? r.players.map((m) => ({
            name: m.name,
            avatar: m.avatar,
            ready: m.ready,
            away: m.left || now - m.last > AWAY_MS,
          }))
        : undefined,
  }
}
