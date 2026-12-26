// The optional Sites deployment uses the same authority as the LAN server.
// The database only holds short-lived room states, not user accounts.
import { makeRoom, processRoom, packet, RoomError, EXPIRY_MS, AWAY_MS, operations } from './room.js'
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
      AND json_extract(body,'${path}.seq')<?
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
      op.seq,
      op.code,
      op.round,
      op.token,
      op.seq,
    )
    .first()
  if (saved) return packet(JSON.parse(saved.body), seat, now)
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
  // Lobby, end, timeouts and membership changes require a complete CAS.
  // Routine play needs only one read and one guarded write per client.
  for (let attempt = 0; attempt < 10; attempt++) {
    const row = await db.prepare('SELECT rev,body FROM toy_rooms WHERE code=?').bind(op.code).first()
    if (!row) throw new RoomError('missing')
    const match = JSON.parse(row.body)
    const now = Math.max(match.at, when())
    const active =
      op.op === 'sync' &&
      op.round === match.g.round &&
      (match.g.phase === 'live' || match.g.phase === 'count') &&
      !match.paused &&
      Number.isSafeInteger(op.seq) &&
      now - match.touched <= EXPIRY_MS
    const owner = active ? match.players.findIndex((p) => p.token === op.token && !p.left) : -1
    if (owner >= 0 && op.seq <= match.players[owner].seq && now - match.players[owner].last < 2000)
      return packet(match, owner, now)
    const quick =
      owner >= 0 &&
      op.seq > match.players[owner].seq &&
      match.players.every((p) => p.left || now - p.last < AWAY_MS)
    const previousWorld = match.world ?? match.rev
    const seat = processRoom(match, op, now, id, random)
    if (quick && !match.paused && match.g.phase !== 'end') {
      const response = await syncSeat(db, op, match, seat, previousWorld, now)
      if (response) return response
      continue
    }
    match.world = match.rev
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
