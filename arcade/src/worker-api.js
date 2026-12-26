// The optional Sites deployment uses the same authority as the LAN server.
// The database only holds short-lived room states, not user accounts.
import { makeRoom, processRoom, packet, RoomError, EXPIRY_MS, operations } from './room.js'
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
  // Use compare-and-swap to preserve both inputs even if the two browsers hit
  // different Workers. Losing the race retries from the committed state.
  for (let attempt = 0; attempt < 10; attempt++) {
    const row = await db.prepare('SELECT rev,body FROM toy_rooms WHERE code=?').bind(op.code).first()
    if (!row) throw new RoomError('missing')
    const match = JSON.parse(row.body)
    const now = Math.max(match.at, when())
    const seat = processRoom(match, op, now, id, random)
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
