import { clamp, turn, damp } from './world.js'
import { $, visible, text } from './ui.js'
import { OUT, ROLLING, DOZE } from './sim.js'

import { LastMoments, hasLabelSight } from './clip.js'

// The only identity source is the server's final scoreboard. Until then
// neither the labels nor the follow buttons have any player information.
export class Replay {
  constructor(audio) {
    this.audio = audio
    this.clip = new LastMoments()
    this.active = false
    $('review-back').onclick = () => this.close()
    $('review-names').onclick = () => this.names(!this.reveal)
    $('review-follow').onclick = () => {
      if (!this.active) return
      this.index = (this.index + 1) % this.seats.length
      this.track()
    }
    $('review-toggle').onclick = () => {
      if (this.position >= this.clip.duration) this.seek(0)
      this.playing = !this.playing
      this.buttons()
    }
    $('review-bar').oninput = () => {
      this.playing = false
      this.seek(Number($('review-bar').value) / 1000)
      this.buttons()
    }
    window.addEventListener('keydown', (e) => {
      if (!this.active || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.code === 'Escape') {
        e.preventDefault()
        this.close()
      } else if (e.code === 'Space' && e.target?.tagName !== 'BUTTON') {
        e.preventDefault()
        $('review-toggle').onclick()
      }
    })
  }
  reset(round) {
    this.hide()
    this.clip.reset(round)
  }
  hide() {
    this.active = false
    this.done = null
    this.stage = null
    this.seats = null
    this.frozen = null
    $('match').removeAttribute('data-review')
    visible('review', false)
    $('review-labels').replaceChildren()
    text('review-follow', '切换跟拍')
  }
  close() {
    if (!this.active) return
    const done = this.done
    this.stage.reset()
    this.hide()
    done()
  }
  start(p, stage, done) {
    if (!this.clip.ready(p)) return false
    this.active = true
    this.stage = stage
    this.done = done
    this.me = p.me.id
    this.index = 0
    this.seats = p.results
      .slice()
      .sort((a, b) => Number(b.id === this.me) - Number(a.id === this.me))
      .map(({ id, seat }) => {
        const el = document.createElement('span')
        const name = id === this.me ? '你' : p.roster[seat].name
        el.textContent = name
        if (id === this.me) el.classList.add('self')
        el.hidden = true
        $('review-labels').appendChild(el)
        return { id, name, el }
      })
    $('match').setAttribute('data-review', '')
    visible('review', true)
    this.names(true)
    this.playing = true
    this.position = 0
    $('review-bar').max = String(Math.round(this.clip.duration * 1000))
    this.track()
    this.buttons()
    $('review-back').focus()
    return true
  }
  buttons() {
    text('review-toggle', this.playing ? '暂停' : this.position >= this.clip.duration ? '重播' : '播放')
  }
  names(on) {
    this.reveal = on
    visible('review-labels', on)
    text('review-names', on ? '隐藏身份' : '揭晓身份')
    $('review-names').setAttribute('aria-pressed', String(on))
    this.followLabel()
    if (on && this.frozen) this.placeLabels(this.frozen)
  }
  followLabel() {
    if (!this.seats) return
    const target = this.seats[this.index]
    text(
      'review-follow',
      target.id === this.me
        ? '我的视角'
        : this.reveal
          ? '跟拍 · ' + target.name
          : '跟拍 · 特工 ' + this.index,
    )
  }
  track() {
    this.followLabel()
    if (this.position >= this.clip.duration) {
      this.position = 0
      this.playing = true
      this.buttons()
    }
    this.seek(this.position)
  }
  seek(seconds) {
    this.position = clamp(seconds, 0, this.clip.duration)
    this.stage.clearFX?.()
    this.stage.jolt = this.stage.watch = this.stage.zoom = 0
    this.stage.side = 1
    this.stage.aimDepth = 5.09
    this.frozen = null
    this.last = -1
    this.heading = null
  }
  draw(dt, raw) {
    const { canvas, width, height } = this.stage
    const resized = canvas && (canvas.clientWidth !== width || canvas.clientHeight !== height)
    if (!this.playing && this.frozen && !resized) return
    if (this.playing) this.position = Math.min(this.clip.duration, this.position + dt)
    const f = this.clip.sample(this.position)
    const id = this.seats[this.index].id
    if (id !== this.me) {
      // Reconstruct a chase camera from public poses. No private view angles.
      const target = f.actors[id].face
      this.heading = this.heading == null ? target : turn(this.heading, target, damp(dt, 6.5))
      f.control = { yaw: this.heading, pitch: -0.18, observe: false, aim: false }
    }
    if (this.playing) {
      for (let i = this.last < 0 ? f.index : this.last + 1; i <= f.index; i++)
        for (const e of this.clip.frames[i].events) {
          if (e.type === 'fire') this.stage.projectile(e, e.who === id)
          this.audio.event(e, e.who === id ? 0.85 : 0.32)
        }
    }
    // Resolve view smoothing in a single pass after a seek. A paused frame
    // must stay pixel-still even while a zoom or a turn was in progress.
    const step = this.last < 0 || !this.playing ? 0.8 : dt
    this.last = f.index
    this.stage.frame(f.actors, id, f.time, step, f.control, raw)
    this.frozen = f.actors
    this.placeLabels(f.actors)
    $('review-bar').value = String(Math.round(this.position * 1000))
    text('review-time', this.position.toFixed(1) + ' / ' + this.clip.duration.toFixed(1) + 's')
    if (this.playing && this.position >= this.clip.duration) {
      this.playing = false
      this.buttons()
    }
  }
  placeLabels(actors) {
    const stage = this.stage
    const used = []
    for (const { id, el } of this.seats) {
      const a = actors[id],
        d = stage.players?.[id]
      if (
        !this.reveal ||
        !d?.obj.visible ||
        d.visibility < 0.4 ||
        !hasLabelSight(stage.cam?.position, a, stage.colliders)
      ) {
        el.hidden = true
        continue
      }
      const y = a.mode === OUT ? 0.78 : a.mode === ROLLING || a.mode === DOZE ? 1.33 : 2
      const pt = stage.project({ x: a.x, y, z: a.z })
      if (!pt.in || pt.x < 6 || pt.x > stage.width - 6 || pt.y < 10 || pt.y > stage.height - 7) {
        el.hidden = true
        continue
      }
      const x = clamp(pt.x, 52, stage.width - 52)
      let top = Math.min(pt.y, stage.height - 96)
      while (used.some((k) => Math.abs(x - k.x) < 96 && Math.abs(top - k.top) < 25)) top -= 26
      used.push({ x, top })
      el.hidden = top < 64
      el.style.left = x + 'px'
      el.style.top = top + 'px'
    }
  }
}
