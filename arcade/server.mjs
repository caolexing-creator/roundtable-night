// Local LAN / Cloud preview. No connections to the production lobby or its accounts.
import { createServer } from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { randomBytes, randomInt } from 'node:crypto'
import os from 'node:os'
import { gzipSync } from 'node:zlib'
import { WebSocketServer } from 'ws'
import { makeRoom, processRoom, tickRoom, packet, RoomError, EXPIRY_MS } from './src/room.js'
const token = () => randomBytes(22).toString('hex')
const seed = () => randomInt(1, 2147483647)
const rooms = new Map()
const port = Number(process.env.PORT || process.argv[2] || 3000)
const root = existsSync('./dist/index.html') ? './dist' : './public'
const assets = new Map()
for (const file of [
  'index.html',
  'app.js',
  'style.css',
  'midnight.webp',
  'lanterns.webp',
  'jersey.woff2',
  'title.woff',
  'mark.svg',
  'notice.txt',
]) {
  const filePath = root + '/' + file
  if (!existsSync(filePath)) continue
  const data = readFileSync(filePath)
  const type = {
    html: 'text/html; charset=utf-8',
    css: 'text/css; charset=utf-8',
    js: 'text/javascript; charset=utf-8',
    webp: 'image/webp',
    woff: 'font/woff',
    woff2: 'font/woff2',
    svg: 'image/svg+xml',
    txt: 'text/plain; charset=utf-8',
  }[file.split('.').pop()]
  assets.set('/' + file, { data, type, z: gzipSync(data) })
}
if (!assets.has('/index.html')) throw Error('Run npm run build before starting')
function run(body) {
  const now = Date.now()
  if (body.op === 'create') {
    if (rooms.size > 250) throw new RoomError('busy')
    let code
    do {
      code = String(randomInt(100000, 1000000))
    } while (rooms.has(code))
    const room = makeRoom(code, token(), now, seed(), body)
    rooms.set(code, room)
    return [room, 0]
  }
  const room = rooms.get(body.code)
  const seat = processRoom(room, body, now, token, seed)
  if (room.closed) rooms.delete(room.code)
  return [room, seat]
}
function error(e) {
  return { error: e instanceof RoomError ? e.message : 'network' }
}
const server = createServer(async (req, res) => {
  let url
  try {
    url = new URL(req.url, 'http://localhost')
  } catch {
    res.writeHead(400)
    res.end()
    return
  }
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  if (req.method === 'POST' && url.pathname === '/api/room') {
    res.setHeader('Content-Type', 'application/json')
    try {
      let raw = ''
      for await (const chunk of req) {
        if (raw.length + chunk.length > 4096) throw Error()
        raw += chunk
      }
      const body = JSON.parse(raw),
        [r, i] = run(body)
      res.end(JSON.stringify(packet(r, i, Date.now(), true)))
    } catch (e) {
      res.end(JSON.stringify(error(e)))
    }
    return
  }
  if (req.method === 'GET' && url.pathname === '/api/info') {
    const priority = (x) => (x.address.startsWith('192.168.') ? 0 : x.address.startsWith('10.') ? 1 : 2)
    const internal = Object.values(os.networkInterfaces())
      .flat()
      .filter((x) => x.family === 'IPv4' && !x.internal)
      .sort((a, b) => priority(a) - priority(b))
      .map((x) => 'http://' + x.address + ':' + port + '/')
    res.setHeader('Content-Type', 'application/json')
    res.end(
      JSON.stringify({
        ws: true,
        lan: ['localhost', '127.0.0.1'].includes((req.headers.host || '').split(':')[0]) ? internal : [],
      }),
    )
    return
  }
  const a = assets.get(url.pathname === '/' ? '/index.html' : url.pathname)
  if (!a) {
    res.writeHead(404)
    res.end()
    return
  }
  res.setHeader('Content-Type', a.type)
  if (req.headers['accept-encoding']?.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip')
    res.setHeader('Vary', 'Accept-Encoding')
    res.end(a.z)
  } else res.end(a.data)
})
const wss = new WebSocketServer({ server, path: '/socket', maxPayload: 4096, perMessageDeflate: false })
wss.on('connection', (socket, req) => {
  socket.on('error', () => {})
  try {
    const host = req.headers.origin && new URL(req.headers.origin).host
    if (host && host !== req.headers.host && host !== req.headers['x-forwarded-host']) {
      socket.close(1008)
      return
    }
  } catch {
    socket.close(1008)
    return
  }
  let match
  const timeout = setTimeout(() => {
    if (!match) socket.terminate()
  }, 4000)
  socket.on('message', (data) => {
    try {
      const op = JSON.parse(data)
      if (!['resume', 'sync', 'ready', 'start', 'again', 'leave'].includes(op.op)) throw Error()
      if (match && op.token !== match.key) throw Error()
      if (!match && op.op !== 'resume') throw Error()
      const [r, i] = run(op)
      match = { r, i, key: op.token }
      socket.match = match
      clearTimeout(timeout)
      if (['resume', 'ready', 'start'].includes(op.op)) socket.send(JSON.stringify(packet(r, i, Date.now())))
      if (op.op === 'leave') socket.close()
    } catch (e) {
      if (socket.readyState === 1) socket.send(JSON.stringify(error(e)))
      // A ready state can change between a button press and the server's
      // decision. The seated client should still receive the new roster.
      if (match && e instanceof RoomError && ['waiting', 'host'].includes(e.message)) return
      socket.close()
    }
  })
  socket.on('close', () => clearTimeout(timeout))
})
setInterval(() => {
  const now = Date.now(),
    frames = new Map()
  for (const s of wss.clients) {
    const m = s.match
    if (!m || s.readyState !== 1 || s.bufferedAmount > 18000) continue
    // During seating another guest can leave, shifting the seat indices.
    m.i = m.r.players.findIndex((p) => p.token === m.key && !p.left)
    if (m.i < 0 || m.r.closed) {
      s.send(JSON.stringify({ error: m.r.closed ? 'missing' : 'lost' }))
      s.close()
      continue
    }
    if (now - m.r.touched > EXPIRY_MS) {
      s.close()
      continue
    }
    if (m.r.g.phase === 'lobby' && now - (m.published || 0) < 250 && m.rev === m.r.rev) continue
    if (!frames.has(m.r)) {
      tickRoom(m.r, now)
      frames.set(m.r, [])
    }
    const f = frames.get(m.r)
    f[m.i] ||= JSON.stringify(packet(m.r, m.i, now))
    s.send(f[m.i])
    m.published = now
    m.rev = m.r.rev
  }
}, 40).unref()
setInterval(() => {
  const now = Date.now()
  for (const [id, r] of rooms) if (now - r.touched > EXPIRY_MS || r.closed) rooms.delete(id)
}, 60000).unref()
server.listen(port, '0.0.0.0', () => {
  console.log('圆桌密令 · 动作剧场  http://localhost:' + port + '/')
  for (const a of Object.values(os.networkInterfaces()).flat())
    if (a.family === 'IPv4' && !a.internal) console.log('局域网  http://' + a.address + ':' + port + '/')
})
