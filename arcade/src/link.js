import { makeRoom, processRoom, packet, RoomError } from './room.js'
const now = () => Date.now()
const uid = () => Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
const seed = () => crypto.getRandomValues(new Uint32Array(1))[0]
const fail = (key) => {
  throw new Error(key)
}
const file = location.protocol === 'file:' || document.documentElement.hasAttribute('data-local')
// The downloadable file can be used in several windows on the same computer.
// Only the host owns the simulation. LAN/hosted versions keep it on the server.
class LocalHub {
  constructor() {
    this.route = uid()
    this.pending = new Map()
  }
  open(code) {
    this.channel = new BroadcastChannel('roundtable-clock-' + code)
    this.channel.onmessage = ({ data: m }) => {
      if (m.answer && m.route === this.route) {
        const fn = this.pending.get(m.id)
        if (fn) {
          fn(m.result)
          this.pending.delete(m.id)
        }
      } else if (!m.answer && this.room) {
        let result
        try {
          const seat = processRoom(this.room, m.body, now(), uid, seed)
          result = packet(this.room, seat, now(), true)
        } catch (e) {
          result = { error: e.message }
        }
        this.channel.postMessage({ answer: 1, route: m.route, id: m.id, result })
      }
    }
  }
  request(body) {
    if (body.op === 'create') {
      const code = String(100000 + (seed() % 900000))
      this.open(code)
      this.room = makeRoom(code, uid(), now(), seed(), body)
      return packet(this.room, 0, now(), true)
    }
    if (this.room) {
      const seat = processRoom(this.room, body, now(), uid, seed)
      return packet(this.room, seat, now(), true)
    }
    if (!this.channel) this.open(body.code)
    return new Promise((ok, bad) => {
      const id = uid()
      this.pending.set(id, ok)
      this.channel.postMessage({ body, route: this.route, id })
      setTimeout(() => {
        if (this.pending.delete(id)) bad(new Error('local'))
      }, 1800)
    })
  }
  close() {
    this.channel?.close()
    this.pending.clear()
  }
}
export class Link {
  constructor(receive, onError) {
    this.receive = receive
    this.error = onError
    this.local = file ? new LocalHub() : null
    this.info = { ws: false, lan: [] }
    this.key = ''
    this.last = 0
    this.seq = 0
    this.confirmed = 0
    this.sent = 0
    this.op = null
    this.latency = 0
    this.inFlight = 0
    this.mutating = false
    this.lastInput = {}
    this.code = null
    this.closed = false
  }
  async request(body, delay = 5500) {
    if (file) {
      // The offline host calls the room directly. Return the same response
      // as the other transports so a refused start is not queued for later.
      try {
        return await this.local.request(body)
      } catch (e) {
        if (e instanceof RoomError) return { error: e.message }
        throw e
      }
    }
    const controller = new AbortController(),
      limit = setTimeout(() => controller.abort(), delay)
    try {
      const response = await fetch('/api/room', {
        method: 'POST',
        body: JSON.stringify(body),
        headers: { 'content-type': 'application/json' },
        signal: controller.signal,
      })
      if (!response.ok) fail('network')
      return await response.json()
    } finally {
      clearTimeout(limit)
    }
  }
  async open(op, code, key, options = {}) {
    if (!file) {
      try {
        this.info = await (await fetch('/api/info', { signal: AbortSignal.timeout(3500) })).json()
      } catch {}
    }
    if (this.closed) return
    const info = await this.request({ ...options, op, code, token: key })
    if (info.error) fail(info.error)
    this.code = info.code
    this.key = info.token
    this.seq = Math.max(0, info.ack)
    if (this.closed) {
      this.quit()
      return
    }
    this.update(info)
    if (this.info.ws) this.connect()
    this.interval = setInterval(() => this.pump(), file ? 30 : 25)
  }
  update(p) {
    if (this.closed) return
    if (p.error) {
      if (['missing', 'full', 'lost', 'local'].includes(p.error)) this.error(p.error)
      if (p.error === 'waiting' || p.error === 'host') {
        this.op = null
        this.error(p.error)
      }
      return
    }
    if (
      p.round < this.round ||
      (p.round === this.round && (p.t < this.lastTime || p.revision < this.revision))
    )
      return
    // The older of two HTTP polls can read the result of the newer one.
    // Keep the connection alive without restarting the extrapolation clock.
    if (
      !this.up &&
      p.phase === 'live' &&
      this.phase === 'live' &&
      p.round === this.round &&
      p.revision === this.revision &&
      p.t === this.lastTime &&
      p.ack === this.confirmed
    ) {
      this.last = now()
      return
    }
    this.revision = p.revision
    this.confirmed = Math.max(this.confirmed, p.ack ?? 0)
    this.seq = Math.max(this.seq, this.confirmed)
    if (p.round !== this.round) {
      this.lastInput = {}
      // A resumed tab may send a heartbeat before its first animation frame.
      // Zero would look like a new press to an existing seat with counters.
      if (p.phase === 'live' && p.me) {
        for (const key of ['roll', 'shot', 'hide', 'act', 'blend', 'jump'])
          if (Number.isInteger(p.me[key])) this.lastInput[key] = p.me[key]
      }
      this.op = null
    }
    if ((this.op === 'again' && p.ready) || (this.op === 'ready' && p.ready === this.choice)) this.op = null
    this.last = now()
    this.phase = p.phase
    this.round = p.round
    this.lastTime = p.t
    this.receive(p)
  }
  connect() {
    if (this.closed || !this.info.ws) return
    let ws
    try {
      ws = this.ws = new WebSocket(
        (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/socket',
      )
    } catch {
      return
    }
    let good = false
    ws.onopen = () => {
      if (this.closed) {
        ws.close()
        return
      }
      ws.send(JSON.stringify({ op: 'resume', code: this.code, token: this.key }))
    }
    ws.onmessage = (e) => {
      if (ws !== this.ws || this.closed) return
      good = true
      this.up = true
      const msg = JSON.parse(e.data)
      this.update(msg)
    }
    ws.onclose = () => {
      if (ws !== this.ws) return
      this.up = false
      if (good && !this.closed) this.retry = setTimeout(() => this.connect(), 2000)
    }
    ws.onerror = () => {}
  }
  set(i, urgent = false) {
    this.lastInput = i
    if (urgent) this.pump(true)
  }
  ready(value) {
    this.choice = value
    this.op = 'ready'
    this.pump(true)
  }
  start() {
    this.op = 'start'
    this.pump(true)
  }
  again() {
    this.op = 'again'
    this.pump(true)
  }
  body() {
    return {
      op: this.op || 'sync',
      token: this.key,
      code: this.code,
      round: this.round,
      seq: ++this.seq,
      ready: this.choice,
      input: this.lastInput,
    }
  }
  pump(urgent = false) {
    if (this.closed || !this.key) return
    if (now() - this.last > 3400 && this.up) {
      this.up = false
      this.ws?.close()
    }
    if (!urgent && this.phase === 'lobby' && now() - this.sent < (this.up ? 770 : 430)) return
    if (!urgent && this.phase === 'end' && now() - this.sent < 580) return
    if (this.up && this.ws?.readyState === 1) {
      if (urgent || now() - this.sent >= 40) {
        this.ws.send(JSON.stringify(this.body()))
        this.sent = now()
      }
      return
    }
    // One new input may pass a slow HTTP poll. Never pipeline lobby actions,
    // ready votes or the offline host. Revisions make late responses harmless.
    const live = !file && !this.op && !this.mutating && this.phase === 'live'
    if (this.inFlight && (!live || this.inFlight >= 2 || (!urgent && now() - this.sent < 110))) {
      if (urgent) this.flushAgain = true
      return
    }
    if (this.info.ws && this.ws?.readyState === 0 && now() - this.last < 380) return
    if (!urgent && now() - this.sent < (file ? 26 : 65)) return
    this.inFlight++
    const body = this.body()
    this.mutating = body.op !== 'sync'
    this.sent = now()
    const start = now()
    this.request(body, 3500)
      .then((p) => {
        this.latency = this.latency ? 0.65 * this.latency + 0.35 * (now() - start) : now() - start
        if (!this.up && (!p.error || body.seq >= this.confirmed || this.mutating)) this.update(p)
      })
      .catch((e) => {
        if (e.message === 'local' && !this.closed) this.error('local')
        else if (body.seq >= this.seq) this.sent = now() + 500
      })
      .finally(() => {
        this.inFlight--
        if (body.op !== 'sync') this.mutating = false
        if (this.flushAgain) {
          this.flushAgain = false
          this.pump(true)
        }
      })
  }
  quit() {
    if (this.key) {
      const msg = { ...this.body(), op: 'leave' }
      if (this.up && this.ws?.readyState === 1) this.ws.send(JSON.stringify(msg))
      else if (file) {
        try {
          this.local.request(msg)?.catch?.(() => {})
        } catch {}
      } else
        try {
          navigator.sendBeacon('/api/room', JSON.stringify(msg))
        } catch {}
    }
    this.close()
  }
  close() {
    clearInterval(this.interval)
    clearTimeout(this.retry)
    this.closed = true
    this.ws?.close()
    this.local?.close()
  }
}
