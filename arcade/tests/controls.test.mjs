import test from 'node:test'
import assert from 'node:assert/strict'
import { Controls } from '../src/controls.js'

// Deliver the same input samples with and without compatibility mouse events.
// No rendering or animation frame is needed to flush an urgent change.
function setup(t) {
  function target() {
    const events = {}
    return {
      addEventListener(name, fn) {
        events[name] = fn
      },
      emit(type, fields = {}) {
        const fn = events[type] ?? this['on' + type]
        fn?.({ type, preventDefault() {}, ...fields })
      },
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }),
      setPointerCapture() {},
      setAttribute() {},
      classList: { add() {}, remove() {}, toggle() {} },
      style: {},
      lastElementChild: {},
    }
  }
  const ids = new Map()
  const el = (id) => {
    if (!ids.has(id)) ids.set(id, target())
    return ids.get(id)
  }
  const doc = { ...target(), getElementById: el, body: target() }
  const win = target()
  el('loading').hidden = true
  const globals = {
    document: doc,
    window: win,
    innerWidth: 400,
    innerHeight: 800,
    matchMedia: () => ({ matches: false }),
  }
  if (!globalThis.navigator) globals.navigator = { maxTouchPoints: 0 }
  for (const [key, value] of Object.entries(globals)) {
    const before = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { value, configurable: true })
    t.after(() => (before ? Object.defineProperty(globalThis, key, before) : delete globalThis[key]))
  }
  const sent = []
  const ctl = new Controls(
    { unlock() {} },
    (type) => sent.push({ type, ...ctl.input() }),
    () => {},
    () => {},
  )
  const key = (code, down = true) => win.emit(down ? 'keydown' : 'keyup', { code })
  const mouse = (type, buttons, button, x = 200) => {
    const dest = ['pointerdown', 'mousedown', 'lostpointercapture'].includes(type) ? el('view') : doc
    dest.emit(type, {
      pointerType: 'mouse',
      pointerId: 1,
      buttons,
      button,
      clientX: x,
      clientY: 100,
      movementX: 0,
      movementY: 0,
    })
  }
  const touch = (dest, type, pointerId, x = 200, y = 100) =>
    (dest ? el(dest) : doc).emit(type, {
      pointerType: 'touch',
      pointerId,
      button: 0,
      clientX: x,
      clientY: y,
    })
  return { ctl, sent, el, key, mouse, touch, win, doc }
}

for (const compatibility of [false, true]) {
  test(
    'right aim + left trigger fires once per press, compatibility mouse events ' +
      (compatibility ? 'on' : 'off'),
    (t) => {
      const { ctl, mouse, sent } = setup(t)
      mouse('pointerdown', 2, 2)
      for (let n = 1; n <= 2; n++) {
        mouse('pointermove', 3, 0)
        if (compatibility) mouse('mousedown', 3, 0)
        mouse('pointermove', 3, -1)
        assert.equal(ctl.input().shot, n)
        assert.equal(ctl.input().held, true)
        mouse('pointermove', 2, 0)
        if (compatibility) mouse('mouseup', 2, 0)
        assert.equal(sent.at(-1).held, false)
        assert.equal(ctl.input().aim, true)
      }
      mouse('pointerup', 0, 2)
      assert.equal(ctl.input().aim, false)
      assert.equal(sent.filter((e) => e.type === 'shot').length, 2)
    },
  )
}

test('releasing right aim first leaves a held trigger active, cancelling capture releases it', (t) => {
  const { ctl, mouse } = setup(t)
  mouse('pointerdown', 2, 2)
  mouse('mousedown', 3, 0)
  mouse('pointermove', 1, 2)
  assert.equal(ctl.input().aim, false)
  assert.equal(ctl.input().held, true)
  mouse('lostpointercapture', 0, -1)
  assert.equal(ctl.input().held, false)
})

test('starting right aim during a left drag, or rolling during fire, cannot create an extra tap', (t) => {
  const { ctl, mouse, key } = setup(t)
  mouse('pointerdown', 1, 0)
  mouse('pointermove', 3, 2)
  assert.equal(ctl.input().aim, true)
  mouse('pointermove', 2, 0)
  mouse('pointerup', 0, 2)
  assert.equal(ctl.input().shot, 0)
  mouse('pointerdown', 2, 2)
  mouse('pointermove', 3, 0)
  key('Space')
  mouse('pointermove', 3, -1)
  assert.equal(ctl.input().held, false)
  assert.equal(ctl.input().roll, 1)
  assert.equal(ctl.input().shot, 1)
})

test('keyboard aim and fire stay active until the last independent source releases', (t) => {
  const { ctl, mouse, key } = setup(t)
  key('ShiftLeft')
  key('ShiftRight')
  key('ShiftLeft', false)
  mouse('pointerdown', 1, 0)
  key('KeyF')
  mouse('pointerup', 0, 0)
  assert.equal(ctl.input().aim, true)
  assert.equal(ctl.input().held, true)
  key('KeyF', false)
  key('ShiftRight', false)
  assert.equal(ctl.input().held, false)
  assert.equal(ctl.input().aim, false)
})

test('blur and tab hiding send neutral input immediately, even if drawing stops', (t) => {
  const { key, mouse, win, doc, sent } = setup(t)
  key('KeyW')
  key('KeyF')
  assert.equal(sent.at(-1).z, -1)
  win.emit('blur')
  assert.equal(sent.at(-1).type, 'blur')
  assert.equal(sent.at(-1).z, 0)
  assert.equal(sent.at(-1).held, false)
  assert.equal(sent.at(-1).shot, 1)
  mouse('pointerdown', 2, 2)
  key('KeyD')
  doc.hidden = true
  doc.emit('visibilitychange')
  assert.equal(sent.at(-1).type, 'blur')
  assert.equal(sent.at(-1).x, 0)
  assert.equal(sent.at(-1).aim, false)
})

test('a short pan cannot reveal the fox, even if the finger returns to the same pixel', (t) => {
  const { ctl, touch, mouse } = setup(t)
  touch('view', 'pointerdown', 2)
  touch(null, 'pointermove', 2, 209)
  assert.notEqual(ctl.yaw, 0)
  touch(null, 'pointerup', 2)
  touch('view', 'pointerdown', 2)
  touch(null, 'pointerup', 2, 232)
  mouse('pointerdown', 1, 0)
  mouse('pointermove', 1, -1, 205)
  mouse('pointerup', 0, 0, 205)
  assert.equal(ctl.input().shot, 0)
  const yaw = ctl.yaw
  touch('view', 'pointerdown', 3)
  touch(null, 'pointermove', 3, 202)
  touch(null, 'pointerup', 3, 202)
  assert.equal(ctl.input().shot, 1)
  assert.equal(ctl.input().held, false)
  assert.equal(ctl.yaw, yaw)
})

test('each roll stores its world direction independently of movement and look updates', (t) => {
  const { ctl, key, touch } = setup(t)
  assert.equal(ctl.input().rollDir, null)
  ctl.yaw = Math.PI / 2
  key('KeyD')
  key('Space')
  key('Space', false)
  key('KeyD', false)
  ctl.yaw = 0
  key('KeyW')
  assert.equal(ctl.input().z, -1)
  assert.ok(Math.abs(ctl.input().rollDir - Math.PI) < 1e-9)
  key('KeyW', false)
  touch('joystick', 'pointerdown', 7, 1, 50)
  touch('dodge', 'pointerdown', 8)
  touch('joystick', 'pointerup', 7)
  assert.equal(ctl.input().rollDir, -Math.PI / 2)
  ctl.yaw = 0.64
  key('Space')
  assert.equal(ctl.input().rollDir, 0.64)
  ctl.reset(0)
  assert.equal(ctl.input().rollDir, null)
})

test('thumb movement and trigger aiming are independent, cancelled touches release both', (t) => {
  const { ctl, touch } = setup(t)
  touch('joystick', 'pointerdown', 2, 50, 5)
  touch('trigger', 'pointerdown', 3)
  touch('trigger', 'pointermove', 3, 240)
  assert.ok(ctl.yaw > 0)
  assert.ok(ctl.input().z < -0.8)
  touch('joystick', 'pointercancel', 2)
  assert.equal(Math.abs(ctl.input().z), 0)
  assert.equal(ctl.input().held, true)
  touch('trigger', 'lostpointercapture', 3)
  assert.equal(ctl.input().held, false)
})

test('keyboard and stick edges flush once, small thumb drift does not cancel the disguise', (t) => {
  const { ctl, sent, touch, key, win } = setup(t)
  key('KeyW')
  win.emit('keydown', { code: 'KeyW', repeat: true })
  key('KeyW', false)
  assert.deepEqual(
    sent.map((e) => e.z),
    [-1, 0],
  )
  touch('joystick', 'pointerdown', 7, 54, 47)
  assert.equal(Math.hypot(ctl.input().x, ctl.input().z), 0)
  touch('joystick', 'pointermove', 7, 50, 1)
  touch('joystick', 'pointermove', 7, 55, 8)
  touch('joystick', 'pointerup', 7)
  touch('joystick', 'lostpointercapture', 7)
  assert.deepEqual(
    sent.map((e) => e.z),
    [-1, 0, -1, 0],
  )
})

test('the action buttons can interrupt sleep and observation without leaking the previous trigger', (t) => {
  const { ctl, touch, key } = setup(t)
  touch('observe', 'pointerdown', 2)
  assert.equal(ctl.observe, true)
  touch('trigger', 'pointerdown', 3)
  assert.equal(ctl.observe, false)
  touch('copyact', 'pointerdown', 4)
  assert.equal(ctl.input().act, 1)
  assert.equal(ctl.input().held, false)
  touch('sleep', 'pointerdown', 4)
  assert.equal(ctl.input().sleep, true)
  key('KeyW')
  assert.equal(ctl.input().sleep, false)
  key('KeyW', false)
  touch('blend', 'pointerdown', 4)
  assert.equal(ctl.input().blend, 1)
  assert.equal(ctl.input().shot, 1)
})

test('local carry seats steer, jump and brace independently, touch releases cannot latch', (t) => {
  const { ctl, touch, key, win, sent } = setup(t)
  ctl.mode = 'carry'
  ctl.localPair = true
  for (const k of ['KeyW', 'ArrowLeft', 'Space', 'Enter', 'ShiftLeft', 'ShiftRight']) key(k)
  assert.deepEqual(ctl.input(), { x: 0, z: -1, jump: 1, jumpHeld: true, brace: true })
  assert.deepEqual(ctl.carryInput(true), { x: -1, z: 0, jump: 1, jumpHeld: true, brace: true })
  key('ShiftRight', false)
  assert.equal(ctl.input().brace, true)
  assert.equal(ctl.carryInput(true).brace, false)
  win.emit('blur')
  ctl.localPair = false
  touch('trigger', 'pointerdown', 4)
  touch('dodge', 'pointerdown', 3)
  assert.equal(ctl.input().jumpHeld, true)
  assert.equal(ctl.input().brace, true)
  win.emit('blur')
  assert.deepEqual(sent.at(-1), { type: 'blur', x: 0, z: 0, jump: 2, jumpHeld: false, brace: false })
})
