import { test } from 'node:test'
import { strict as assert } from 'node:assert'

globalThis.location = { protocol: 'https:' }
globalThis.document = { documentElement: { hasAttribute: () => false } }
const { Link } = await import('../src/link.js')
const turn = () => new Promise((resolve) => setImmediate(resolve))
function slowLink(phase = 'live') {
  const received = [],
    requests = [],
    errors = []
  const link = new Link(
    (p) => received.push(p),
    (e) => errors.push(e),
  )
  Object.assign(link, { key: 'token', code: '100012', round: 2, phase, revision: 6, lastTime: 2 })
  link.request = (body) => new Promise((resolve, reject) => requests.push({ body, resolve, reject }))
  function complete(i, overrides = {}) {
    const { body, resolve } = requests[i]
    resolve({ round: 2, phase, t: 3 + i / 10, ack: body.seq, revision: 7 + i, ...overrides })
  }
  return { link, received, requests, complete, errors }
}
test('HTTP action bypasses one lagging poll, coalesces rapid releases and ignores stale results', async () => {
  const { link, requests, complete, received, errors } = slowLink()
  link.pump()
  link.set({ shot: 1, x: 1 }, true)
  link.set({ shot: 1, x: 0 }, true)
  link.set({ shot: 1, x: -1, roll: 1 }, true)
  assert.equal(requests.length, 2)
  assert.equal(requests[1].body.input.shot, 1)
  complete(1)
  await turn()
  assert.equal(requests.length, 3)
  assert.deepEqual(requests[2].body.input, { shot: 1, x: -1, roll: 1 })
  complete(2)
  complete(0)
  await turn()
  assert.deepEqual(
    received.map((p) => p.ack),
    [2, 3],
  )
  assert.deepEqual(errors, [])
  assert.equal(link.inFlight, 0)
  link.close()
})
test('HTTP keeps the lobby and rematch ordered even when a reply is slow', async () => {
  const a = slowLink('lobby')
  a.link.pump()
  a.link.ready(true)
  a.link.ready(false)
  assert.equal(a.requests.length, 1)
  a.complete(0, { ready: true })
  await turn()
  assert.equal(a.requests.length, 2)
  assert.equal(a.requests[1].body.op, 'ready')
  assert.equal(a.requests[1].body.ready, false)
  a.complete(1, { ready: false })
  await turn()
  assert.equal(a.link.op, null)
  a.link.close()
  const b = slowLink()
  b.link.pump()
  b.link.set({ roll: 1 }, true)
  b.complete(1, { phase: 'end' })
  await turn()
  b.link.again()
  assert.equal(b.requests.length, 2)
  b.complete(0)
  await turn()
  assert.equal(b.requests[2].body.op, 'again')
  b.complete(2, { round: 3, phase: 'count', t: 0 })
  await turn()
  assert.equal(b.link.op, null)
  assert.deepEqual(b.link.lastInput, {})
  b.link.close()
})
