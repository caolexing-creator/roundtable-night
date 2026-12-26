// Unit-test the actual markup and event handlers using an inert document.
// No browser, GPU or network. Rendering and transport have their own tests.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { build } from 'esbuild'
import { Script, createContext } from 'node:vm'
import { makeRoom, processRoom, packet } from '../src/room.js'
const source = readFileSync('index.html', 'utf8')
const entry = readFileSync('src/app.js', 'utf8')
  .replace(/import\s*\{\s*Stage\s*\}\s*from\s*['"].\/stage.js['"]/, 'const Stage = globalThis.Stage')
  .replace(
    /import\s*\{\s*CarryStage\s*\}\s*from\s*['"].\/carry-stage.js['"]/,
    'const CarryStage = globalThis.CarryStage',
  )
const compiled = await build({
  stdin: { contents: entry, resolveDir: process.cwd() + '/src' },
  bundle: true,
  format: 'iife',
  write: false,
  platform: 'browser',
  target: 'es2020',
})
const script = new Script(compiled.outputFiles[0].text, { filename: 'game-ui.js' })

function server() {
  let table,
    serial = 0,
    time = 10000
  const token = () => String(++serial).padStart(22, '0')
  return {
    get table() {
      return table
    },
    advance(ms) {
      time += ms
    },
    async fetch(url, data) {
      if (url === '/api/info') return { ok: true, json: async () => ({ ws: false, lan: [], download: true }) }
      assert.equal(url, '/api/room')
      const req = JSON.parse(data.body)
      let body
      try {
        if (req.op === 'create') table = makeRoom('260041', token(), time, 711, req)
        const seat = req.op === 'create' ? 0 : processRoom(table, req, time, token, () => 34)
        body = JSON.parse(JSON.stringify(packet(table, seat, time, req.op !== 'sync')))
      } catch (e) {
        body = { error: e.message }
      }
      return { ok: true, json: async () => body }
    },
  }
}
function session(origin, search = '', store = new Map()) {
  const { window, document } = parseHTML(source)
  const get = (id) => document.getElementById(id)
  const modal = get('modal')
  modal.showModal = () => {
    modal.open = true
    modal.setAttribute('open', '')
  }
  modal.close = () => {
    modal.open = false
    modal.removeAttribute('open')
  }
  Object.defineProperty(window.HTMLSelectElement.prototype, 'value', {
    configurable: true,
    get() {
      return this.getAttribute('value')
    },
    set(v) {
      this.setAttribute('value', v)
    },
  })
  const frames = new Map(),
    timers = new Map(),
    repeat = new Map(),
    rendered = []
  let serial = 0,
    ms = 11020,
    href = '',
    clipboard = ''
  class Stage {
    constructor() {
      this.aimDepth = 5
    }
    setQuality() {}
    resize() {}
    reset() {
      this.actors = null
    }
    playroom() {}
    burst() {}
    projectile() {}
    point() {
      return { x: 0, y: 1, z: -5 }
    }
    project() {
      return { x: 232, y: 186, in: true }
    }
    frame(a, id, t) {
      this.actors = a
      this.myId = id
      rendered.push(['clock', t, id, a.length])
    }
  }
  class CarryStage {
    reset() {}
    frame(p, dt, t) {
      rendered.push(['carry', t, p.me.id, p.actors.length])
    }
    marker() {
      return { x: 195, y: 215, in: true }
    }
  }
  function storage(map) {
    return {
      getItem: (k) => map.get(k) ?? null,
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    }
  }
  const context = createContext({
    window,
    document,
    console,
    Stage,
    CarryStage,
    AbortSignal,
    AbortController,
    URLSearchParams,
    fetch: origin.fetch,
    location: {
      protocol: 'https:',
      hostname: 'test.invalid',
      pathname: '/',
      origin: 'https://test.invalid',
      search,
    },
    navigator: {
      maxTouchPoints: 0,
      clipboard: {
        async writeText(v) {
          clipboard = v
        },
      },
    },
    innerWidth: 390,
    innerHeight: 844,
    devicePixelRatio: 1,
    localStorage: storage(new Map()),
    sessionStorage: storage(store),
    history: {
      replaceState(a, b, v) {
        href = v
      },
    },
    matchMedia: () => ({ matches: false }),
    performance: { now: () => ms },
    Date: class extends Date {
      static now() {
        return ms
      }
    },
    requestAnimationFrame: (fn) => {
      frames.set(++serial, fn)
      return serial
    },
    cancelAnimationFrame: (id) => frames.delete(id),
    setTimeout: (fn, d) => {
      timers.set(++serial, [fn, ms + d])
      return serial
    },
    clearTimeout: (id) => timers.delete(id),
    setInterval: (fn) => {
      repeat.set(++serial, fn)
      return serial
    },
    clearInterval: (id) => repeat.delete(id),
  })
  // Each VM represents a distinct document. linkedom shares the Node global proxy.
  delete window.__THREE__
  script.runInContext(context)
  function node(id) {
    const el = get(id)
    assert.ok(el, 'Expected #' + id + ' in ' + modal.dataset.kind)
    return el
  }
  function click(id) {
    const el = node(id)
    assert.ok(!el.disabled, '#' + id + ' disabled')
    el.onclick?.({ target: el })
  }
  const settle = () => new Promise((r) => setImmediate(r))
  const advance = async (n = 1, delta = 100) => {
    for (let i = 0; i < n; i++) {
      ms += delta
      for (const [id, [cb, due]] of [...timers])
        if (ms >= due) {
          timers.delete(id)
          cb()
        }
      for (const [id, fn] of [...frames]) {
        frames.delete(id)
        fn(ms)
      }
      for (const fn of [...repeat.values()]) fn()
      await settle()
    }
  }
  return {
    get,
    node,
    click,
    modal,
    advance,
    rendered,
    store,
    settle,
    document,
    get url() {
      return href
    },
    get clipboard() {
      return clipboard
    },
    pick(m) {
      const el = document.querySelector('[data-game="' + m + '"][data-act="choose"]')
      assert.ok(el)
      el.onclick()
    },
    join() {
      node('join-form').onsubmit({ preventDefault() {} })
    },
  }
}
test('native atlas, local name card, settings, rules, practice exit and local pair', async () => {
  const s = session(server())
  assert.equal(s.document.querySelectorAll('.gateways [data-act=choose]').length, 3)
  s.click('account')
  s.node('nick').value = '小船长'
  s.document.querySelector('[data-avatar="6"]').onclick()
  s.click('save-name')
  assert.equal(s.node('account').querySelector('img').alt, '棕熊')
  s.click('more')
  s.click('setup-more')
  s.click('dialog-sound')
  s.click('resume')
  s.click('cross')
  s.pick('classic')
  assert.ok(s.modal.querySelector('a[href^="https://caolexing-creator.github.io/roundtable-night"]'))
  s.click('cross')
  s.pick('clock')
  assert.equal(s.document.querySelectorAll('[data-capacity]').length, 4)
  s.document.querySelector('[data-capacity="5"]').onclick()
  assert.match(s.node('number-hint').textContent, /35 只/)
  s.click('see')
  s.click('restore-config')
  s.click('how')
  s.click('resume')
  s.click('practice')
  await s.advance(5)
  assert.equal(s.node('match').hidden, false)
  assert.deepEqual(s.rendered.at(-1).slice(2).slice(-1), [40])
  assert.equal(s.get('sandbox').hidden, false)
  s.click('signal')
  await s.advance(6)
  assert.match(s.get('band').textContent, /试听/)
  s.click('menu')
  s.click('guide')
  s.click('resume')
  s.click('menu')
  s.click('exit')
  assert.equal(s.get('match').hidden, true)
  s.pick('carry')
  assert.equal(s.get('capacities'), null)
  s.click('practice')
  s.click('begin-pair')
  await s.advance(5)
  assert.equal(s.rendered.at(-1)[0], 'carry')
  assert.equal(s.get('match').classList.contains('pair'), true)
  assert.match(s.get('keytips').textContent, /右 Shift/)
  s.click('menu')
  s.click('exit')
  assert.equal(s.get('match').hidden, true)
})
for (const [mode, n] of [
  ['clock', 5],
  ['carry', 2],
]) {
  test('seat confirmation and manual start through actual UI handlers · ' + mode, async () => {
    const svc = server(),
      host = session(svc)
    host.pick(mode)
    if (n > 2) host.document.querySelector('[data-capacity="' + n + '"]').onclick()
    host.click('create')
    await host.advance(4)
    assert.equal(host.modal.dataset.view, 'seats')
    assert.equal(host.url, '/?playing=260041')
    assert.equal(host.node('start').disabled, true)
    host.click('invite')
    assert.equal(host.node('url').value, 'https://test.invalid/?room=260041')
    host.click('copy')
    await host.settle()
    assert.equal(host.clipboard, 'https://test.invalid/?room=260041')
    host.click('resume')
    const clients = [host]
    host.modal.scrollTop = 130
    for (let seat = 1; seat < n; seat++) {
      const s = session(svc, seat === 1 ? '?room=260041' : '')
      if (seat !== 1) {
        s.click('join')
        s.node('pin').value = '260041'
      }
      assert.equal(s.node('pin').value, '260041')
      s.node('nick').value = '<搭档' + seat + '>'
      s.join()
      await s.advance(5)
      assert.equal(s.modal.dataset.view, 'seats')
      assert.ok(s.node('dialog-content').textContent.includes('搭档' + seat))
      assert.equal(s.node('dialog-content').querySelector('搭档' + seat), null)
      s.click('ready')
      await s.advance(3)
      clients.push(s)
    }
    await host.advance(6)
    assert.equal(host.node('start').disabled, false)
    assert.equal(
      host.modal.scrollTop,
      130,
      'ready updates preserve the host’s scroll on a short landscape display',
    )
    assert.equal(svc.table.g.phase, 'lobby')
    host.click('start')
    for (const s of clients) await s.advance(6)
    for (const s of clients) {
      assert.equal(s.modal.open, false)
      assert.equal(s.node('match').hidden, false)
      assert.equal(s.rendered.at(-1)[3], mode === 'clock' ? 40 : 2)
      assert.ok(!s.node('match').textContent.includes('搭档'))
      assert.equal(
        s.get('dialog-content').textContent.includes('搭档1'),
        false,
        'roster must leave DOM after start',
      )
    }
    for (let step = 0; step < 53; step++) {
      svc.advance(100)
      for (const s of clients) await s.advance()
    }
    assert.equal(svc.table.g.phase, 'live')
    assert.equal(host.node('count').hidden, true)
    assert.equal(host.get('replay'), null)
    assert.equal(host.node('review-labels').children.length, 0)
    assert.equal(host.node('review').hidden, true)
    const saved = session(svc, '?playing=260041', clients[1].store)
    await saved.advance(5)
    assert.equal(saved.get('match').hidden, false)
    assert.equal(saved.rendered.at(-1)[2], clients[1].rendered.at(-1)[2])
    clients[1] = saved
    svc.table.g.finish = svc.table.g.t + 0.125
    for (let step = 0; step < 19; step++) {
      svc.advance(100)
      for (const s of clients) await s.advance()
    }
    if (mode === 'clock') {
      assert.equal(host.modal.dataset.kind, 'end')
      const local = host.rendered.at(-1)[2]
      host.click('replay')
      await host.advance(1)
      assert.equal(host.node('review').hidden, false)
      assert.equal(host.modal.open, false)
      assert.equal(host.node('review-labels').children.length, n)
      assert.ok(host.node('review-labels').textContent.includes('搭档'))
      assert.equal(host.rendered.at(-1)[2], local)
      host.click('review-names')
      assert.equal(host.node('review-labels').hidden, true)
      host.click('review-follow')
      await host.advance(3)
      assert.notEqual(host.rendered.at(-1)[2], local)
      assert.doesNotMatch(host.node('review-follow').textContent, /搭档/)
      host.click('review-toggle')
      const bar = host.node('review-bar')
      bar.value = '250'
      bar.oninput()
      await host.advance(3)
      assert.equal(bar.value, '250')
      const frozen = host.rendered.length
      await host.advance(5)
      assert.equal(host.rendered.length, frozen, 'paused replay does not drift')
      host.click('review-names')
      assert.match(host.node('review-follow').textContent, /搭档/)
      host.click('review-toggle')
      await host.advance(4)
      assert.ok(Number(bar.value) > 250)
      host.click('review-back')
      assert.equal(host.modal.dataset.kind, 'end')
      assert.equal(host.node('review-labels').children.length, 0)
      assert.equal(host.node('review').hidden, true)
      assert.ok(!host.node('match').textContent.includes('搭档'))
    } else assert.equal(host.get('replay'), null)
    for (const s of clients) {
      assert.equal(s.modal.dataset.kind, 'end')
      s.click('again')
      await s.advance()
    }
    for (const s of clients) {
      await s.advance(8)
      assert.equal(s.modal.open, false)
      assert.equal(s.node('count').hidden, false)
      assert.equal(s.node('review-labels').children.length, 0)
      assert.ok(!s.node('match').textContent.includes('搭档'))
      assert.equal(s.get('replay'), null)
    }
    host.click('menu')
    host.click('exit')
    host.click('confirm')
    assert.equal(host.get('hall').hidden, false)
    assert.equal(host.get('match').hidden, true)
    assert.equal(host.url, '/')
  })
}
