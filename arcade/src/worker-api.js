// The optional Sites deployment uses the same authority as the LAN server.
// The database only holds short-lived room states, not user accounts.
import {
  makeRoom,
  processRoom,
  packet,
  RoomError,
  EXPIRY_MS,
  AWAY_MS,
  GRACE_MS,
  operations,
  settleDepartures,
} from './room.js'
const random = () => crypto.getRandomValues(new Uint32Array(1))[0]
const id = () => crypto.randomUUID()
function validate(message) {
  if (!message || typeof message !== 'object' || !operations.includes(message.op))
    throw new RoomError('missing')
  if (message.op !== 'create' && (typeof message.code !== 'string' || !/^\d{6}$/.test(message.code)))
    throw new RoomError('missing')
  if (message.token != null && (typeof message.token !== 'string' || message.token.length > 95))
    throw new RoomError('lost')
}
// Publish at most one simulation per world revision. A concurrent sync can
// still deposit its own, already-sanitized controls. It cannot rewind the
// world, overwrite another seat or cross into the next round. World and row
// revisions are distinct so overlapping input writes cannot starve physics.
async function syncSeat(db, op, match, seat, previousWorld, now) {
  // Resuming a seat refreshes only the heartbeat if its input is unchanged.
  // Do not reset a newer action that arrived during the handshake.
  const resume = op.op === 'resume'
  const seq = resume ? match.players[seat].seq : op.seq
  // Derived by processRoom from the authenticated roster, never client JSON.
  const path = '$.players[' + seat + ']'
  const sql = `UPDATE toy_rooms SET rev=rev+1,touched=MAX(touched,?),
    body=json_set(
      CASE WHEN coalesce(json_extract(body,'$.world'),rev)=?
        THEN json_set(body,'$.world',rev+1,'$.g',json(?),'$.at',?)
        ELSE body END,
      '$.rev',rev+1,'$.touched',MAX(touched,?),
      '${path}.input',json(?),'${path}.last',MAX(json_extract(body,'${path}.last'),?),
      '${path}.seq',?)
    WHERE code=? AND json_extract(body,'$.g.round')=?
      AND json_extract(body,'$.g.phase') IN ('live','count')
      AND coalesce(json_extract(body,'$.paused'),0)=0
      AND json_extract(body,'${path}.token')=?
      AND coalesce(json_extract(body,'${path}.left'),0)=0
      AND json_extract(body,'${path}.seq')${resume ? '=' : '<'}?
    RETURNING body`
  const saved = await db
    .prepare(sql)
    .bind(
      now,
      previousWorld,
      JSON.stringify(match.g),
      match.at,
      now,
      JSON.stringify(match.players[seat].input),
      now,
      seq,
      op.code,
      match.g.round,
      op.token,
      seq,
    )
    .first()
  if (saved) return packet(settleDepartures(JSON.parse(saved.body)), seat, now, resume)
}
// In play, seat indexes are fixed. A closing tab must not compete against
// every animation poll. Commit the whole tick if possible, otherwise mark
// this seat alone. Bumping world prevents an earlier tick reviving the seat.
// The next read resolves the forfeit before simulation or presentation.
function commitDeparture(db, op, match, seat, revision, now) {
  const path = '$.players[' + seat + ']'
  const sql = `UPDATE toy_rooms SET rev=rev+1, touched=MAX(touched,?),
    body=CASE WHEN rev=? THEN ? ELSE json_set(body,
      '$.world',rev+1,'$.rev',rev+1,'$.touched',MAX(touched,?),
      '${path}.left',json('true')) END
    WHERE code=? AND json_extract(body,'$.g.round')=?
      AND json_extract(body,'${path}.token')=?
      AND coalesce(json_extract(body,'${path}.left'),0)=0`
  return db
    .prepare(sql)
    .bind(now, revision, JSON.stringify(match), now, op.code, match.g.round, op.token)
    .run()
}
export async function dispatch(db, op, when = Date.now) {
  validate(op)
  if (op.op === 'create') {
    const now = when()
    await db
      .prepare('DELETE FROM toy_rooms WHERE code IN (SELECT code FROM toy_rooms WHERE touched < ? LIMIT 100)')
      .bind(now - EXPIRY_MS)
      .run()
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = String(100000 + (random() % 900000))
      const match = makeRoom(code, id(), now, random(), op)
      const inserted = await db
        .prepare('INSERT OR IGNORE INTO toy_rooms (code,rev,touched,body) VALUES (?,0,?,?)')
        .bind(code, now, JSON.stringify(match))
        .run()
      if (inserted.meta.changes) return packet(match, 0, now, true)
    }
    throw new RoomError('busy')
  }
  // Lobby, rematches, timeouts and seat changes in the lobby require a full CAS.
  // Routine play needs only one read and one guarded write per client.
  for (let attempt = 0; attempt < 10; attempt++) {
    const row = await db.prepare('SELECT rev,body FROM toy_rooms WHERE code=?').bind(op.code).first()
    if (!row) throw new RoomError('missing')
    const match = settleDepartures(JSON.parse(row.body))
    const now = Math.max(match.at, match.touched, when())
    const leaving =
      op.op === 'leave' && match.g.phase !== 'lobby'
        ? match.players.findIndex((p) => p.token === op.token && !p.left)
        : -1
    const resume = op.op === 'resume'
    const active =
      (resume || (op.op === 'sync' && op.round === match.g.round && Number.isSafeInteger(op.seq))) &&
      (match.g.phase === 'live' || match.g.phase === 'count') &&
      !match.paused &&
      now - match.touched <= EXPIRY_MS
    const owner = active ? match.players.findIndex((p) => p.token === op.token && !p.left) : -1
    if (!resume && owner >= 0 && op.seq <= match.players[owner].seq && now - match.players[owner].last < 2000)
      return packet(match, owner, now)
    const quick =
      owner >= 0 &&
      (resume || op.seq > match.players[owner].seq) &&
      match.players.every(
        (p, i) =>
          p.left || match.g.players[i]?.hp === 0 || now - p.last < (match.count === 2 ? AWAY_MS : GRACE_MS),
      )
    const previousWorld = match.world ?? match.rev
    const seat = processRoom(match, op, now, id, random)
    if (quick && !match.paused && match.g.phase !== 'end') {
      const response = await syncSeat(db, op, match, seat, previousWorld, now)
      if (response) return response
      continue
    }
    match.world = match.rev
    if (leaving >= 0) {
      const saved = await commitDeparture(db, op, match, leaving, row.rev, now)
      if (saved.meta.changes) return { left: true }
      continue
    }
    const update = match.closed
      ? db.prepare('DELETE FROM toy_rooms WHERE code=? AND rev=?').bind(op.code, row.rev)
      : db
          .prepare('UPDATE toy_rooms SET rev=rev+1,touched=?,body=? WHERE code=? AND rev=?')
          .bind(now, JSON.stringify(match), op.code, row.rev)
    const saved = await update.run()
    if (saved.meta.changes) return packet(match, seat, now, op.op !== 'sync')
  }
  throw new RoomError('busy')
}
