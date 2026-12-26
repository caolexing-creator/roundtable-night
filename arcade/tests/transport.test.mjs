import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dispatch } from '../src/worker-api.js'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:net'
import WebSocket from 'ws'
import { setTimeout as delay } from 'node:timers/promises'
const dbReady = Number(process.versions.node.split('.')[0]) >= 22
async function database() {
  const { DatabaseSync } = await import('node:sqlite')
  const sqlite = new DatabaseSync(':memory:')
  sqlite.exec(await readFile('./drizzle/0000_rooms.sql', 'utf8'))
  // Reproduce the async boundary of a D1 round-trip to exercise races.
  const db = {
    queries: 0,
    prepare(sql) {
      this.queries++
      const stmt = sqlite.prepare(sql)
      return {
        bind(...params) {
          return {
            async first() {
              const row = stmt.get(...params)
              await Promise.resolve()
              return row
            },
            async run() {
              const result = stmt.run(...params)
              await Promise.resolve()
              return { meta: result }
            },
          }
        },
      }
    },
    close() {
      sqlite.close()
    },
  }
  return db
}
test(
  'D1-compatible SQL serializes concurrent claims and inputs without losing a seat',
  { skip: !dbReady },
  async () => {
    const db = await database()
    let now = 127904015020
    try {
      const request = (op, body = {}) => dispatch(db, { op, ...body }, () => now)
      const host = await request('create'),
        code = host.code
      const seats = await Promise.allSettled([request('join', { code }), request('join', { code })])
      assert.deepEqual(seats.map((s) => s.status).sort(), ['fulfilled', 'rejected'])
      assert.equal(seats.find((s) => s.status === 'rejected').reason.message, 'full')
      const guest = seats.find((s) => s.status === 'fulfilled').value
      assert.equal(guest.phase, 'lobby')
      assert.notEqual(guest.token, host.token)
      await assert.rejects(request('start', { code, token: host.token, round: guest.round }), /waiting/)
      await assert.rejects(request('start', { code, token: guest.token, round: guest.round }), /host/)
      const ready = await request('ready', { code, token: guest.token, round: guest.round, ready: true })
      assert.ok(ready.ready)
      const start = await request('start', { code, token: host.token, round: ready.round })
      assert.equal(start.phase, 'count')
      const round = start.round
      assert.equal(round, guest.round + 1)
      let latest
      for (let seq = 1; seq <= 48; seq++) {
        now += 92
        latest = await Promise.all(
          [host, guest].map(({ token }, seat) =>
            request('sync', {
              code,
              round,
              seq,
              token,
              input: { roll: seq > 37 ? 1 : 0, shot: 0, face: seat * 2.9 },
            }),
          ),
        )
        assert.equal(latest[0].ack, seq)
        assert.equal(latest[1].ack, seq)
        assert.equal(latest[0].token, undefined)
      }
      assert.equal(latest[0].phase, 'live')
      for (const p of latest) {
        assert.equal(p.me.charges, 1)
        assert.equal(p.me.roll, 1)
      }
      await request('leave', { code, token: guest.token })
      const result = await request('resume', { code, token: host.token })
      assert.equal(result.winner, 'win')
      assert.equal(result.gone, true)
      const solo = await request('create')
      await request('leave', { code: solo.code, token: solo.token })
      await assert.rejects(request('join', { code: solo.code }), /missing/)
      await assert.rejects(request('join', { code: 'abcdef' }), /missing/)
      await assert.rejects(request('resume', { code, token: 'wrong' }), /lost/)
      now += 1250000
      await request('create')
      await assert.rejects(request('resume', { code, token: host.token }), /missing/)
    } finally {
      db.close()
    }
  },
)
test(
  'D1 settles competing seat claims, five concurrent inputs and a separate carry table',
  { skip: !dbReady },
  async () => {
    const db = await database()
    let time = 521876500
    const send = (op, params = {}) => dispatch(db, { op, ...params }, () => time)
    try {
      const host = await send('create', { name: 'A', count: 5, game: 'clock' })
      const { code } = host
      const candidates = await Promise.allSettled(
        Array.from({ length: 6 }, (_, i) => send('join', { code, name: 'guest' + i, avatar: i })),
      )
      const denied = candidates.filter((p) => p.status === 'rejected')
      assert.equal(denied.length, 2)
      assert.ok(denied.every((p) => p.reason.message === 'full'))
      const guests = candidates.filter((p) => p.status === 'fulfilled').map((p) => p.value)
      const seats = [host, ...guests]
      assert.equal(new Set(seats.map((p) => p.token)).size, 5)
      assert.equal(new Set(seats.map((p) => p.seat)).size, 5)
      await Promise.all(guests.map(({ token }) => send('ready', { code, token, ready: true, round: 1 })))
      const lobby = await send('resume', { code, token: host.token })
      assert.equal(lobby.roster.length, 5)
      assert.ok(lobby.roster.every((p) => p.ready))
      const start = await send('start', { code, token: host.token, round: 1 })
      assert.equal(start.phase, 'count')
      for (let seq = 1; seq <= 19; ++seq) {
        time += 225
        const queries = db.queries
        const frames = await Promise.all(
          seats.map(({ token }) =>
            send('sync', {
              code,
              token,
              round: start.round,
              seq,
              input: { roll: seq >= 16 ? 1 : 0 },
            }),
          ),
        )
        assert.equal(
          db.queries - queries,
          10,
          'five simultaneous inputs take exactly five reads and five writes',
        )
        assert.ok(frames.every((p) => p.ack === seq && !p.token && !p.roster))
        assert.equal(new Set(frames.map((p) => p.me.id)).size, 5)
        for (const frame of frames) assert.deepEqual(frame.actors, frames[0].actors)
        if (seq === 19) {
          assert.ok(frames.every((p) => p.phase === 'live' && p.me.charges === 1))
          assert.ok(frames.every((p) => p.events.filter((e) => e.type === 'roll').length === 5))
        }
      }
      // An urgent action can overtake an older movement poll for the same seat.
      const raced = await Promise.all(
        [21, 20, 21].map((seq, i) =>
          send('sync', {
            code,
            token: host.token,
            round: start.round,
            seq,
            input: { x: i === 0 ? -1 : 1, shot: 1, ignored: 'discard' },
          }),
        ),
      )
      assert.equal(raced.at(-1).ack, 21)
      const readBack = async () =>
        JSON.parse((await db.prepare('SELECT body FROM toy_rooms WHERE code=?').bind(code).first()).body)
      const after = await readBack()
      assert.equal(after.players[0].input.x, -1)
      assert.equal(after.players[0].input.ignored, undefined)
      assert.ok(after.players.slice(1).every((p) => p.seq === 19 && p.input.shot === 0))
      const late = await send('sync', {
        code,
        token: host.token,
        round: start.round,
        seq: 19,
        input: { x: 1 },
      })
      assert.equal(late.ack, 21)
      assert.equal(late.revision, after.rev)
      await assert.rejects(send('sync', { code, round: start.round, seq: 30, token: 'unseated' }), /lost/)
      assert.deepEqual(await readBack(), after)
      const first = await send('create', { game: 'carry', count: 5, name: '前端' })
      const second = await send('join', { code: first.code, name: '后端' })
      assert.notEqual(first.code, code)
      assert.equal(second.capacity, 2)
      await send('ready', { code: first.code, token: second.token, round: 1, ready: true })
      const begin = await send('start', { code: first.code, token: first.token, round: 1 })
      for (let seq = 1; seq <= 25; ++seq) {
        time += 225
        const [a, b] = await Promise.all(
          [first, second].map(({ token }) =>
            send('sync', {
              code: first.code,
              token,
              round: begin.round,
              seq,
              input: { z: -1, jumpHeld: true },
            }),
          ),
        )
        assert.equal(a.mode, 'carry')
        assert.deepEqual(a.rig, b.rig)
        assert.deepEqual(a.actors, b.actors)
        if (seq === 25) assert.ok(a.progress > 4)
      }
      const remaining = await send('resume', { code, token: host.token })
      assert.equal(remaining.mode, 'clock')
      assert.equal(remaining.alive, 5)
    } finally {
      db.close()
    }
  },
)
test('packed Worker serves the same assets and end-to-end HTTP room API', { skip: !dbReady }, async (t) => {
  let mod
  try {
    mod = await import('../dist/server/index.js')
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') return t.skip('use npm run build:worker for this check')
    throw e
  }
  const db = await database()
  const request = (path, op) =>
    mod.default.fetch(
      new Request('https://test.local' + path, op ? { method: 'POST', body: JSON.stringify(op) } : {}),
      { DB: db },
    )
  try {
    const home = await request('/')
    assert.equal(home.status, 200)
    assert.match(await home.text(), /发条特工/)
    const script = await request('/app.js')
    assert.equal(await script.text(), await readFile('./dist/app.js', 'utf8'))
    const img = await request('/midnight.webp')
    assert.ok(Buffer.from(await img.arrayBuffer()).equals(await readFile('./dist/midnight.webp')))
    assert.equal((await request('/not-here')).status, 404)
    const room = async (op) => (await request('/api/room', op)).json()
    const p = await room({ op: 'create', game: 'clock', count: 2, name: '云朵' })
    const q = await room({ op: 'join', code: p.code, name: '星星' })
    assert.equal(q.seats, 2)
    assert.equal(q.phase, 'lobby')
    assert.deepEqual(
      q.roster.map((m) => m.name),
      ['云朵', '星星'],
    )
    assert.equal((await room({ op: 'start', code: p.code, token: q.token, round: q.round })).error, 'host')
    await room({ op: 'ready', code: p.code, token: q.token, round: q.round, ready: true })
    const host = await room({ op: 'start', code: p.code, token: p.token, round: q.round })
    const guest = await room({ op: 'resume', code: p.code, token: q.token })
    assert.equal(host.phase, 'count')
    assert.equal(guest.other, null)
    assert.equal(guest.roster, undefined)
    const resume = await room({ op: 'resume', code: p.code, token: p.token })
    assert.notEqual(guest.me.id, resume.me.id)
    assert.equal(host.me.id, resume.me.id)
    await room({ op: 'leave', code: p.code, token: q.token })
    assert.equal((await room({ op: 'resume', code: p.code, token: p.token })).winner, 'win')
    const carrier = await room({ op: 'create', game: 'carry', count: 5 })
    const { code } = carrier
    const other = await room({ op: 'join', code })
    assert.equal(other.mode, 'carry')
    assert.equal(other.capacity, 2)
    await room({ op: 'ready', code, token: other.token, round: 1, ready: true })
    const crossing = await room({ op: 'start', code, token: carrier.token, round: 1 })
    assert.equal(crossing.phase, 'count')
    assert.equal(crossing.actors.length, 2)
    assert.ok(crossing.rig && crossing.length > 80)
    await room({ op: 'leave', code, token: other.token })
    assert.equal((await room({ op: 'resume', code, token: carrier.token })).reason, 'left')
  } finally {
    db.close()
  }
})
const timed = (f, ms = 5000) =>
  new Promise((res, rej) => {
    const start = Date.now()
    function attempt() {
      const a = f()
      if (a) return res(a)
      if (Date.now() - start > ms) return rej(new Error('Room response did not arrive'))
      setTimeout(attempt, 12)
    }
    attempt()
  })
test(
  'offline host cannot leave a rejected start pending while other windows get ready',
  { skip: !globalThis.BroadcastChannel || !globalThis.crypto, timeout: 9000 },
  async () => {
    // Use the native Node BroadcastChannel with the standalone transport.
    const original = globalThis.location
    const active = []
    try {
      globalThis.location = { protocol: 'file:' }
      const { Link } = await import('../src/link.js')
      const client = () => {
        const c = { frame: null, errors: [] }
        c.link = new Link(
          (p) => {
            c.frame = p
          },
          (e) => c.errors.push(e),
        )
        active.push(c)
        return c
      }
      const host = client(),
        a = client(),
        b = client()
      await host.link.open('create', undefined, undefined, { game: 'clock', count: 3 })
      host.link.start()
      await timed(() => host.errors.includes('waiting'))
      assert.equal(host.link.op, null)
      const { code } = host.link
      await Promise.all([a.link.open('join', code), b.link.open('join', code)])
      a.link.ready(true)
      b.link.ready(true)
      await timed(() => host.frame.roster?.length === 3 && host.frame.roster.every((p) => p.ready))
      const lobby = host.frame
      assert.equal(lobby.phase, 'lobby')
      assert.equal(host.link.op, null)
      host.link.start()
      await timed(() => active.every((c) => c.frame.phase === 'count'))
      host.link.update(lobby)
      assert.equal(host.frame.round, 2)
      assert.equal(new Set(active.map((c) => c.frame.me.id)).size, 3)
      assert.ok(active.every((c) => c.frame.actors.length === 40))
    } finally {
      for (const c of active) c.link.close()
      if (original === undefined) delete globalThis.location
      else globalThis.location = original
    }
  },
)
async function withServer(play) {
  const selector = createServer()
  selector.listen(0, '127.0.0.1')
  await once(selector, 'listening')
  const port = selector.address().port
  selector.close()
  await once(selector, 'close')
  const processNode = spawn(process.execPath, ['server.cjs', String(port)], {
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, PORT: String(port) },
  })
  const base = 'http://127.0.0.1:' + port
  const active = []
  const connect = async (data) => {
    const s = new WebSocket(base.replace('http:', 'ws:') + '/socket', { origin: base })
    const client = { s, frames: [], key: data.token, code: data.code }
    active.push(client)
    s.on('message', (buf) => {
      client.frames.push(JSON.parse(buf))
    })
    await once(s, 'open')
    s.send(JSON.stringify({ op: 'resume', code: data.code, token: data.token }))
    await timed(() => client.frames.length)
    return client
  }
  try {
    await once(processNode.stdout, 'data')
    assert.equal((await fetch(base)).status, 200)
    assert.equal((await (await fetch(base + '/api/info')).json()).ws, true)
    const send = async (msg) =>
      (await fetch(base + '/api/room', { method: 'POST', body: JSON.stringify(msg) })).json()
    await play(send, connect)
  } finally {
    for (const x of active) x.s.terminate()
    processNode.kill()
    await once(processNode, 'exit')
  }
}
test(
  'bundled Node server: HTTP lobby, two WebSockets, same crowd, real-time actions, leave and result',
  { timeout: 20000 },
  () =>
    withServer(async (send, connect) => {
      const host = await send({ op: 'create' })
      const A = await connect(host)
      assert.equal(A.frames.at(-1).phase, 'lobby')
      const gate = await send({ op: 'join', code: host.code })
      const B = await connect(gate)
      assert.equal((await send({ op: 'join', code: host.code })).error, 'full')
      B.s.send(JSON.stringify({ op: 'ready', code: B.code, token: B.key, round: gate.round, ready: true }))
      await timed(() => A.frames.at(-1).roster?.[1]?.ready && B.frames.at(-1).ready)
      A.s.send(JSON.stringify({ op: 'start', code: A.code, token: A.key, round: host.round }))
      await timed(() => A.frames.at(-1).phase === 'count' && B.frames.at(-1).phase === 'count')
      await timed(() => A.frames.at(-1).phase === 'live' && B.frames.at(-1).phase === 'live')
      const round = A.frames.at(-1).round
      assert.equal(round, gate.round + 1)
      let seq = 0
      for (const c of [A, B]) {
        c.s.send(
          JSON.stringify({
            op: 'sync',
            token: c.key,
            code: c.code,
            round,
            seq: ++seq,
            input: c === A ? { roll: 1 } : { shot: 1, face: 0 },
          }),
        )
      }
      await timed(() => A.frames.at(-1).me.charges === 1 && B.frames.at(-1).me.ammo === 3)
      const last = A.frames.at(-2)
      const same = B.frames.find((f) => f.t === last.t && f.round === last.round)
      assert.ok(same)
      assert.deepEqual(last.actors, same.actors)
      assert.ok(last.actors.length === 40 && last.actors.every((a) => a[3] === 0))
      assert.notEqual(last.me.id, same.me.id)
      assert.equal(last.other, null)
      assert.equal(same.other, null)
      for (const c of [A, B]) {
        for (const kind of ['roll', 'fire'])
          assert.ok(c.frames.some((f) => f.events.some((e) => e.type === kind)))
      }
      B.s.send(JSON.stringify({ op: 'leave', code: B.code, token: B.key }))
      await timed(() => A.frames.at(-1).phase === 'end')
      assert.equal(A.frames.at(-1).winner, 'win')
      assert.equal(A.frames.at(-1).other, same.me.id)
    }),
)
test(
  'WebSockets retain the right seats after a lobby departure, with a five-seat game and two carriers in parallel',
  { timeout: 20000 },
  () =>
    withServer(async (send, connect) => {
      const transmit = (c, op, fields = {}) =>
        c.s.send(
          JSON.stringify({
            op,
            code: c.code,
            token: c.key,
            round: c.frames.at(-1).round,
            ...fields,
          }),
        )
      const join = async (host, name) => connect(await send({ op: 'join', code: host.code, name }))
      const create = async (game) => connect(await send({ op: 'create', game, name: '房主', count: 5 }))
      const start = async (clients) => {
        const host = clients[0]
        for (const c of clients.slice(1)) transmit(c, 'ready', { ready: true })
        await timed(
          () =>
            host.frames.at(-1).roster?.length === clients.length &&
            host.frames.at(-1).roster.every((p) => p.ready),
        )
        transmit(host, 'start')
        await timed(() => clients.every((c) => c.frames.at(-1).phase === 'live'))
      }
      const host = await create('clock')
      const early = await join(host, '临时玩家')
      const next = await join(host, '长风')
      assert.equal(next.frames.at(-1).seat, 2)
      transmit(host, 'start')
      transmit(next, 'start')
      await timed(
        () => host.frames.some((p) => p.error === 'waiting') && next.frames.some((p) => p.error === 'host'),
      )
      await timed(() => [host, next].every((c) => c.frames.at(-1).phase === 'lobby'))
      assert.equal(host.s.readyState, WebSocket.OPEN)
      assert.equal(next.s.readyState, WebSocket.OPEN)
      transmit(early, 'leave')
      await timed(() => next.frames.at(-1).seat === 1)
      assert.equal(next.frames.at(-1).roster[1].name, '长风')
      const shooters = [host, next]
      for (const name of ['山', '海', '月']) shooters.push(await join(host, name))
      const front = await create('carry')
      const rear = await join(front, '后卫')
      const carriers = [front, rear]
      await Promise.all([start(shooters), start(carriers)])
      assert.equal(new Set(shooters.map((c) => c.frames.at(-1).me.id)).size, 5)
      for (const c of shooters) transmit(c, 'sync', { seq: 1, input: { roll: 1 } })
      for (let seq = 1; seq <= 6; seq++) {
        for (const c of carriers) transmit(c, 'sync', { seq, input: { z: -1, jumpHeld: true } })
        await delay(95)
      }
      await timed(() => carriers.every((c) => c.frames.at(-1).progress > 1))
      assert.deepEqual(
        carriers.map((c) => c.frames.at(-1).me.id),
        [0, 1],
      )
      const f = front.frames.at(-2)
      const r = rear.frames.find((p) => p.round === f.round && p.t === f.t)
      assert.ok(r)
      assert.deepEqual(f.rig, r.rig)
      assert.deepEqual(f.actors, r.actors)
      assert.ok(
        shooters.every((c) => c.frames.some((p) => p.events?.filter((e) => e.type === 'roll').length === 5)),
      )
      transmit(rear, 'leave')
      await timed(() => front.frames.at(-1).phase === 'end')
      assert.equal(front.frames.at(-1).winner, 'loss')
      assert.equal(front.frames.at(-1).reason, 'left')
      assert.equal(host.frames.at(-1).alive, 5)
      const hostId = host.frames.at(-1).me.id
      host.s.close()
      await once(host.s, 'close')
      const resumed = await connect({ code: host.code, token: host.key })
      assert.equal(resumed.frames.at(-1).me.id, hostId)
      assert.equal(resumed.frames.at(-1).seat, 0)
      for (const c of shooters.slice(1)) transmit(c, 'leave')
      await timed(() => resumed.frames.at(-1).phase === 'end')
      assert.equal(resumed.frames.at(-1).winner, 'win')
      assert.equal(resumed.frames.at(-1).results.length, 5)
    }),
)
test('the standalone release embeds every local asset and the LAN archive matches the hosted download', async (t) => {
  const html = await readFile('./Clockwork.html', 'utf8')
  assert.match(html, /<html lang="zh-CN" data-local>/)
  assert.match(html, /data:image\/webp;base64,/)
  assert.match(html, /data:font\/woff2;base64,/)
  assert.doesNotMatch(html, /<script src="app.js"|href="style.css"/)
  let mod
  try {
    mod = await import('../dist/server/index.js')
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') return t.skip('run npm run build:worker first')
    throw e
  }
  const live = await mod.default.fetch(new Request('https://test.local/Clockwork-LAN.zip'), {})
  assert.equal(live.headers.get('content-type'), 'application/zip')
  const zip = Buffer.from(await live.arrayBuffer())
  assert.ok(zip.equals(await readFile('release/Clockwork-LAN.zip')))
  const { unzipSync } = await import('fflate')
  const files = unzipSync(zip)
  assert.ok(Buffer.from(files['Clockwork-LAN/server.cjs']).equals(await readFile('server.cjs')))
  assert.ok(Buffer.from(files['Clockwork-LAN/dist/app.js']).equals(await readFile('dist/app.js')))
})
for (const [game, count] of [
  ['clock', 5],
  ['carry', 2],
]) {
  test('a live poll cannot block or undo simultaneous departures · ' + game, { skip: !dbReady }, async () => {
    const db = await database()
    let now = 1750000000000
    const send = (op, body = {}) => dispatch(db, { op, ...body }, () => now)
    try {
      const host = await send('create', { game, count })
      const { code } = host,
        guests = []
      for (let i = 1; i < count; i++) {
        const guest = await send('join', { code })
        guests.push(guest)
        await send('ready', { code, token: guest.token, round: 1, ready: true })
      }
      const { round } = await send('start', { code, token: host.token, round: 1 })
      const poll = (seq) => send('sync', { code, round, token: host.token, seq, input: { act: 1 } })
      for (let seq = 1; seq < 14; seq++) {
        now += 278
        await poll(seq)
      }
      now += 50
      const n = db.queries
      const [frame, ...out] = await Promise.all([
        poll(14),
        ...guests.map((g) => send('leave', { code, token: g.token })),
        poll(15),
      ])
      const last = out.pop()
      assert.ok(out.every((r) => r.left === true))
      assert.equal(
        db.queries - n,
        2 * (count + 1),
        'each simultaneous departure needs just one read and write',
      )
      assert.equal(frame.phase, 'live')
      assert.equal(last.phase, 'end')
      assert.equal(last.winner, game === 'clock' ? 'win' : 'loss')
      assert.equal(last.gone, true)
      assert.equal(last.reason, 'left')
      if (game === 'clock') {
        assert.equal(last.alive, 1)
        assert.equal(last.results.filter((s) => s.hp > 0).length, 1)
      }
      for (const g of guests) await assert.rejects(send('resume', { code, token: g.token }), /lost/)
      const check = await send('resume', { code, token: host.token })
      assert.equal(check.phase, 'end')
      assert.equal(check.winner, last.winner)
      assert.ok(check.roster.slice(1).every((p) => p.away))
      await assert.rejects(send('again', { code, round, token: host.token }), /missing/)
    } finally {
      db.close()
    }
  })
}
test(
  'briefly absent seats can resume a moving five-player room without blocking their peers',
  { skip: !dbReady },
  async () => {
    const db = await database()
    let now = 2000
    try {
      const request = (op, p = {}) => dispatch(db, { op, ...p }, () => now)
      const host = await request('create', { count: 5 })
      const { code } = host,
        clients = [host]
      for (let i = 1; i < 5; i++) {
        const s = await request('join', { code })
        await request('ready', { code, token: s.token, round: 1, ready: true })
        clients.push(s)
      }
      const { round } = await request('start', { code, token: host.token, round: 1 })
      const send = (seat, seq) =>
        request('sync', { code, round, seq, token: clients[seat].token, input: { act: 1 } })
      for (let i = 1; i <= 30; i++) {
        now += 289
        const reads = db.queries
        const players = await Promise.all([0, 1, 2, 3].map((seat) => send(seat, i)))
        assert.equal(db.queries - reads, 8)
        assert.ok(players.every((p) => !p.paused && !p.gone))
      }
      const reads = db.queries
      const [a, b] = await Promise.all([send(0, 31), request('resume', { code, token: clients[4].token })])
      assert.equal(db.queries - reads, 4)
      assert.equal(a.token, undefined)
      assert.equal(b.token, clients[4].token)
      assert.equal(b.seat, 4)
      assert.equal(b.phase, 'live')
      assert.equal(b.ack, -1)
      const [newer, resumed] = await Promise.all([
        send(4, 1),
        request('resume', { code, token: clients[4].token }),
      ])
      assert.equal(newer.ack, 1)
      assert.equal(resumed.ack, 1)
      assert.equal(resumed.token, clients[4].token)
      await assert.rejects(request('resume', { code, token: 'not-a-member' }), /lost/)
    } finally {
      db.close()
    }
  },
)
