import { clamp, wrap, yawTo } from './world.js'
const el = (id) => document.getElementById(id)
const blocked = () =>
  el('modal').open || !el('loading').hidden || el('match').hidden || el('match').hasAttribute?.('data-review')
const movement = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD'])
export class Controls {
  constructor(audio, onEvent, onMenu, onTip) {
    this.onEvent = onEvent
    this.audio = audio
    this.onMenu = onMenu
    this.onTip = onTip
    this.canvas = el('view')
    this.mode = 'clock'
    this.localPair = false
    this.sensitivity = 1
    this.keys = new Set()
    this.triggers = new Set()
    this.reset(0)
    if (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches)
      document.body.classList.add('mobile')
    this.bind()
  }
  reset(yaw, snapshot = {}) {
    this.yaw = yaw
    this.pitch = -0.157
    this.roll = snapshot.roll || 0
    this.rollDir = null
    this.shot = snapshot.shot || 0
    this.shotHide = null
    this.hide = snapshot.hide || 0
    this.act = snapshot.act || 0
    this.blend = snapshot.blend || 0
    this.jump = snapshot.jump || 0
    this.jump2 = 0
    this.clear()
  }
  clear() {
    this.keys.clear()
    this.observe = false
    this.jumpTouch = null
    this.braceTouch = null
    this.locating = false
    for (const id of ['observe', 'dodge', 'trigger']) el(id).classList.remove('active')
    this.drag = null
    this.stick = null
    this.x = 0
    this.z = 0
    this.aim = false
    this.triggers.clear()
    this.sleep = false
    this.forced = null
    this.triggerTouch = null
    this.mouseId = null
    this.mouseButtons = 0
    this.firedAt = -1000
    this.rolledAt = -1000
    this.aimAt = -1000
    el('knob').style.transform = ''
    this.buttons()
  }
  buttons() {
    el('aim').classList.toggle('active', this.aim)
    el('sleep').classList.toggle('active', this.sleep)
    el('aim').lastElementChild.textContent = this.aim ? '收枪' : '举枪'
  }
  look(dx, dy, touch) {
    const k = touch ? 3.22 / Math.max(380, Math.min(innerWidth, innerHeight) * 1.23) : 0.0035
    this.yaw = wrap(this.yaw + dx * k * this.sensitivity * (this.aim ? 0.72 : 1))
    this.pitch = clamp(this.pitch - dy * k * 0.79 * this.sensitivity * (this.aim ? 0.7 : 1), -0.78, 0.36)
    if (this.held) this.forced = null
  }
  observeMode(value) {
    this.observe = value
    el('observe').classList.toggle('active', this.observe)
  }
  copyAct() {
    this.act++
    this.holster()
  }
  blendIn() {
    this.blend++
    this.holster()
  }
  draw(down) {
    if (down) this.observeMode(false)
    this.aim = down
    this.sleep = false
    if (down) this.aimAt = performance.now()
    if (!down && !this.held && performance.now() - this.firedAt > 330) {
      this.hide++
      this.forced = null
    }
    this.buttons()
    this.onEvent()
  }
  holster() {
    this.triggers.clear()
    this.aim = false
    this.sleep = false
    this.forced = null
    this.hide++
    this.buttons()
    this.onEvent()
  }
  stop() {
    this.hide++
    this.triggers.clear()
    this.aim = false
    this.sleep = !this.sleep
    this.forced = null
    this.buttons()
    this.onEvent()
  }
  tumble() {
    // Keep the direction with the press until it reaches the room, even if
    // the player releases the key or turns the camera between two polls.
    const { x, z, face } = this.input()
    const direction = Math.hypot(x, z) > 0.12 ? yawTo(x, z) : face
    this.rollDir = Number.isFinite(direction) ? direction : null
    this.observeMode(false)
    this.aim = false
    this.sleep = false
    this.triggers.clear()
    this.roll++
    this.rolledAt = performance.now()
    this.forced = null
    this.firedAt = -1000
    this.buttons()
    this.onEvent('roll')
  }
  get held() {
    return this.triggers.size > 0
  }
  releaseTrigger(source) {
    if (this.triggers.delete(source) && !this.held) this.onEvent('release')
  }
  fire(point = null, source = 'mouse') {
    this.observeMode(false)
    this.sleep = false
    this.firedAt = performance.now()
    this.shot++
    // A tap and a holster can share a network sample. Remember which came last.
    this.shotHide = this.hide
    if (source) this.triggers.add(source)
    this.buttons()
    if (point && this.stage?.actors) {
      const x = point.clientX / innerWidth,
        y = point.clientY / innerHeight
      this.forced = { p: this.stage.point(x * 2 - 1, 1 - y * 2), at: performance.now() }
      const hit = el('indicator')
      hit.style.left = x * 100 + '%'
      hit.style.top = y * 100 + '%'
      hit.classList.remove('show')
      void hit.offsetWidth
      hit.classList.add('show')
    } else this.forced = null
    this.onEvent('shot')
  }
  toggleLock() {
    if (document.pointerLockElement) {
      document.exitPointerLock()
      return
    }
    try {
      if (!this.canvas.requestPointerLock) throw new Error()
      this.canvas.requestPointerLock()?.catch(() => this.onTip('可直接拖动画面观察'))
    } catch {
      this.onTip('可直接拖动画面观察')
    }
  }
  bind() {
    const c = this.canvas
    const interrupt = () => {
      this.clear()
      // A hidden tab can stop drawing frames while its link still polls.
      this.onEvent('blur')
    }
    const shiftHeld = () => this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')
    // A mouse chord changes the buttons mask on pointermove. Compatibility
    // mouse events can repeat that change or be absent altogether.
    const mouse = (buttons) => {
      const pressed = buttons & ~this.mouseButtons
      const released = this.mouseButtons & ~buttons
      this.mouseButtons = buttons
      if (pressed & 2) {
        this.drag = null
        if (!this.aim) this.draw(true)
      }
      if (pressed & 1 && (buttons & 2 || this.aim || document.pointerLockElement === c)) this.fire()
      if (released & 1) this.releaseTrigger('mouse')
      if (released & 2 && this.aim && !shiftHeld()) this.draw(false)
      if (!buttons) this.mouseId = null
    }
    c.addEventListener('contextmenu', (e) => e.preventDefault())
    document.addEventListener('pointerlockchange', () => {
      interrupt()
      el('pointer').setAttribute('aria-label', document.pointerLockElement ? '松开鼠标' : '锁定鼠标')
      if (document.pointerLockElement) this.onTip('鼠标已锁定，按 Esc 解除', 1600)
    })
    c.addEventListener('pointerdown', (e) => {
      if (blocked()) return
      this.audio.unlock()
      const mobile = e.pointerType !== 'mouse'
      if (mobile) {
        e.preventDefault()
        document.body.classList.add('mobile')
      }
      if (this.mode === 'carry') return
      if (!document.pointerLockElement)
        try {
          c.setPointerCapture(e.pointerId)
        } catch {}
      if (!mobile) {
        this.mouseId = e.pointerId
        mouse(e.buttons)
        if (this.triggers.has('mouse')) return
      }
      if (e.button !== 0 || this.drag) return
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, mobile, at: performance.now(), moved: false }
    })
    document.addEventListener('pointermove', (e) => {
      if (blocked()) return
      if (e.pointerId === this.mouseId) mouse(e.buttons)
      if (document.pointerLockElement === c || (this.mouseId === e.pointerId && this.mouseButtons & 2)) {
        this.look(e.movementX, e.movementY, false)
        return
      }
      if (this.drag?.id !== e.pointerId) return
      const d = this.drag,
        dx = e.clientX - d.x,
        dy = e.clientY - d.y
      // A tap must never both turn the camera and expose a disguised toy.
      if (!d.moved && Math.hypot(dx, dy) < (d.mobile ? 8 : 4)) return
      d.moved = true
      this.look(dx, dy, d.mobile)
      d.x = e.clientX
      d.y = e.clientY
    })
    const release = (e) => {
      if (this.drag?.id === e.pointerId) {
        const d = this.drag
        this.drag = null
        if (
          !blocked() &&
          !d.moved &&
          Math.hypot(e.clientX - d.x, e.clientY - d.y) < (d.mobile ? 8 : 4) &&
          performance.now() - d.at < 630 &&
          e.type === 'pointerup'
        )
          this.fire(e, false)
      }
      if (this.mouseId === e.pointerId) mouse(0)
    }
    document.addEventListener('pointerup', release)
    document.addEventListener('pointercancel', release)
    c.addEventListener('lostpointercapture', release)
    c.addEventListener('mousedown', (e) => {
      if (!blocked() && this.mouseId != null) mouse(e.buttons)
    })
    document.addEventListener('mouseup', (e) => {
      if (this.mouseId != null) mouse(e.buttons)
    })
    window.addEventListener('keydown', (e) => {
      if (blocked() || e.metaKey || e.altKey || e.ctrlKey) return
      const k = e.code
      if (
        ![
          'Space',
          'KeyW',
          'KeyA',
          'KeyS',
          'KeyD',
          'KeyF',
          'KeyQ',
          'KeyC',
          'KeyT',
          'Enter',
          'NumpadEnter',
          'KeyE',
          'KeyR',
          'KeyV',
          'KeyH',
          'KeyM',
          'Escape',
          'ShiftLeft',
          'ShiftRight',
          'ArrowLeft',
          'ArrowRight',
          'ArrowUp',
          'ArrowDown',
        ].includes(k)
      )
        return
      e.preventDefault()
      if (e.repeat) return
      this.audio.unlock()
      this.keys.add(k)
      if (this.mode === 'carry' && !['KeyM', 'KeyH', 'Escape'].includes(k)) {
        if (k === 'Space') this.jump++
        if (k === 'Enter' || k === 'NumpadEnter') {
          if (this.localPair) this.jump2++
          else this.jump++
        }
        this.onEvent()
        return
      }
      if (movement.has(k)) this.onEvent('move')
      else if (k === 'Space') this.tumble()
      else if (k === 'KeyF') this.fire(null, 'key')
      else if (k === 'KeyE') this.stop()
      else if (k === 'KeyR') this.blendIn()
      else if (k === 'KeyQ') this.copyAct()
      else if (k === 'KeyT') this.locating = true
      else if (k === 'KeyC') this.observeMode(true)
      else if (k === 'KeyV') this.toggleLock()
      else if (k.startsWith('Shift') && !this.aim) this.draw(true)
      else if (k === 'KeyH' || (k === 'Escape' && !document.pointerLockElement)) this.onMenu()
      else if (k === 'KeyM') el('match-actions').querySelector('.sound').click()
    })
    window.addEventListener('keyup', (e) => {
      if (!this.keys.delete(e.code)) return
      if (e.code === 'KeyT') this.locating = false
      if (e.code === 'KeyC') this.observeMode(false)
      if (this.mode === 'carry') {
        if (!blocked()) this.onEvent()
        return
      }
      if (movement.has(e.code) && !blocked()) this.onEvent('move')
      if (e.code === 'KeyF') this.releaseTrigger('key')
      if (e.code.startsWith('Shift') && this.aim && !shiftHeld() && !(this.mouseButtons & 2)) this.draw(false)
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) interrupt()
    })
    window.addEventListener('blur', interrupt)
    el('pointer').onclick = () => this.toggleLock()
    const joystick = el('joystick')
    const setStick = (e) => {
      if (e.pointerId !== this.stick) return
      const rect = joystick.getBoundingClientRect(),
        radius = rect.width * 0.371
      if (!radius) return
      let x = (e.clientX - rect.left - rect.width * 0.5) / radius,
        y = (e.clientY - rect.top - rect.height * 0.5) / radius
      // Let a resting thumb stay on autopilot. Flush only starts and stops,
      // leaving intermediate directions to the normal frame cadence.
      const wasMoving = !!(this.x || this.z)
      const length = Math.hypot(x, y)
      const gain = length < 0.16 ? 0 : 1 / Math.max(1, length)
      this.x = x * gain
      this.z = -y * gain
      el('knob').style.transform = 'translate(' + this.x * radius + 'px,' + -this.z * radius + 'px)'
      if (wasMoving !== !!(this.x || this.z)) this.onEvent('move')
    }
    joystick.onpointerdown = (e) => {
      if (blocked()) return
      e.preventDefault()
      this.audio.unlock()
      joystick.setPointerCapture(e.pointerId)
      this.stick = e.pointerId
      setStick(e)
    }
    joystick.onpointermove = setStick
    joystick.onpointerup =
      joystick.onpointercancel =
      joystick.onlostpointercapture =
        (e) => {
          if (e.pointerId === this.stick) {
            this.stick = null
            const moving = this.x || this.z
            this.x = this.z = 0
            el('knob').style.transform = ''
            if (moving) this.onEvent('move')
          }
        }
    const button = (id, fn) => {
      el(id).onpointerdown = (e) => {
        if (blocked()) return
        e.preventDefault()
        this.audio.unlock()
        fn(e)
      }
    }
    button('aim', () => this.draw(!this.aim))
    button('sleep', () => this.stop())
    button('copyact', () => this.copyAct())
    button('blend', () => this.blendIn())
    button('observe', () => this.observeMode(!this.observe))
    const dodge = el('dodge')
    button('dodge', (e) => {
      if (this.mode !== 'carry') return this.tumble()
      this.braceTouch = e.pointerId
      dodge.setPointerCapture(e.pointerId)
      dodge.classList.add('active')
      this.onEvent()
    })
    dodge.onlostpointercapture =
      dodge.onpointercancel =
      dodge.onpointerup =
        (e) => {
          if (this.braceTouch === e.pointerId) {
            this.braceTouch = null
            dodge.classList.remove('active')
            this.onEvent()
          }
        }
    const trigger = el('trigger')
    button('trigger', (e) => {
      trigger.setPointerCapture(e.pointerId)
      if (this.mode === 'carry') {
        this.jumpTouch = e.pointerId
        this.jump++
        trigger.classList.add('active')
        this.onEvent()
        return
      }
      this.triggerTouch = { id: e.pointerId, x: e.clientX, y: e.clientY }
      this.fire(null, 'touch')
    })
    trigger.onpointermove = (e) => {
      const a = this.triggerTouch
      if (a?.id !== e.pointerId) return
      this.look(e.clientX - a.x, e.clientY - a.y, true)
      a.x = e.clientX
      a.y = e.clientY
    }
    trigger.onpointerup =
      trigger.onpointercancel =
      trigger.onlostpointercapture =
        (e) => {
          if (this.jumpTouch === e.pointerId) {
            this.jumpTouch = null
            trigger.classList.remove('active')
            this.onEvent()
          }
          if (this.triggerTouch?.id === e.pointerId) {
            this.releaseTrigger('touch')
            this.triggerTouch = null
          }
        }
  }
  update(dt) {
    if (this.mode === 'carry') return
    const k = (key) => Number(this.keys.has(key))
    const dx = k('ArrowRight') - k('ArrowLeft'),
      dy = k('ArrowDown') - k('ArrowUp')
    if (dx || dy) this.look(dx * dt * 656, dy * dt * 463, false)
  }
  // The two local seats must be able to steer, jump and brace on the same frame.
  carryInput(rear = false) {
    const k = (key) => Number(this.keys.has(key))
    const arrows = rear || !this.localPair
    const x = (rear ? 0 : this.x + k('KeyD') - k('KeyA')) + (arrows ? k('ArrowRight') - k('ArrowLeft') : 0)
    const z = (rear ? 0 : -this.z + k('KeyS') - k('KeyW')) + (arrows ? k('ArrowDown') - k('ArrowUp') : 0)
    const mag = Math.max(1, Math.hypot(x, z))
    return {
      x: x / mag,
      z: z / mag,
      jump: rear ? this.jump2 : this.jump,
      jumpHeld: !!(
        (!rear && (this.jumpTouch != null || k('Space'))) ||
        (arrows && (k('Enter') || k('NumpadEnter')))
      ),
      brace: !!(
        (!rear && (this.braceTouch != null || k('ShiftLeft') || k('KeyE'))) ||
        (arrows && k('ShiftRight'))
      ),
    }
  }
  input() {
    if (this.mode === 'carry') return this.carryInput()
    const k = (key) => Number(this.keys.has(key)),
      sx = this.x + k('KeyD') - k('KeyA'),
      sz = this.z + k('KeyW') - k('KeyS')
    if (this.sleep && Math.hypot(sx, sz) > 0.1) {
      this.sleep = false
      this.buttons()
    }
    const dx = Math.cos(this.yaw) * sx + Math.sin(this.yaw) * sz,
      dz = Math.sin(this.yaw) * sx - Math.cos(this.yaw) * sz
    const n = Math.max(1, Math.hypot(dx, dz))
    const pinned = !!this.forced && performance.now() - this.forced.at < 620
    const pt = pinned
      ? this.forced.p
      : this.stage?.actors
        ? this.stage.point(0, 0, false)
        : { x: 0, y: 0, z: 0 }
    const a = this.stage?.actors?.[this.stage.myId]
    const face = a && pinned ? yawTo(pt.x - a.x, pt.z - a.z) : this.yaw
    return {
      x: dx / n,
      z: dz / n,
      face,
      aim: this.aim,
      sleep: this.sleep,
      held: this.held,
      shot: this.shot,
      shotHide: this.shotHide,
      roll: this.roll,
      rollDir: this.rollDir,
      hide: this.hide,
      act: this.act,
      blend: this.blend,
      tx: pt.x,
      ty: pt.y,
      tz: pt.z,
    }
  }
}
