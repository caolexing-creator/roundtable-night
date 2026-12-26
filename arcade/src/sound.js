// All sounds are short mechanical effects synthesized at runtime. No music files.
export class Mechanism {
  constructor() {
    this.enabled = true
    this.ctx = null
    this.nextStep = 0
    this.nextTrain = 0
    this.nextPing = 0
    this.level = 0
  }
  unlock() {
    if (!this.enabled) return
    try {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' })
        this.bus = this.ctx.createGain()
        this.bus.gain.value = 0.65
        const limiter = this.ctx.createDynamicsCompressor()
        limiter.threshold.value = -11
        this.bus.connect(limiter)
        limiter.connect(this.ctx.destination)
        this.noise = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.66), this.ctx.sampleRate)
        const a = this.noise.getChannelData(0)
        for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
      }
      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {})
    } catch {}
  }
  toggle(value) {
    this.enabled = value
    if (value) this.unlock()
    if (this.bus) this.bus.gain.setTargetAtTime(value ? 0.65 : 0, this.ctx.currentTime, 0.02)
  }
  hit(f, end, length, amp, delay = 0, wave = 'sine') {
    if (!this.enabled || !this.ctx) return
    const ctx = this.ctx,
      t = ctx.currentTime + delay
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, amp), t + 0.003)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
    gain.connect(this.bus)
    let src
    if (wave === 'noise') {
      src = ctx.createBufferSource()
      src.buffer = this.noise
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.value = 0.8
      filter.frequency.setValueAtTime(f, t)
      filter.frequency.exponentialRampToValueAtTime(end, t + length)
      src.connect(filter)
      filter.connect(gain)
    } else {
      src = ctx.createOscillator()
      src.type = wave
      src.frequency.setValueAtTime(f, t)
      src.frequency.exponentialRampToValueAtTime(end, t + length)
      src.connect(gain)
    }
    src.start(t)
    src.stop(t + length + 0.01)
  }
  clack(v = 0.31, delay = 0) {
    this.hit(960, 340, 0.051, v * 0.62, delay, 'triangle')
    this.hit(3510, 520, 0.063, v * 0.33, delay, 'noise')
  }
  // Same centred double click at every bearing. Cadence alone is useful.
  signal(level) {
    const v = 0.15 + level * 0.038
    this.hit(1660, 1290, 0.116, v, 0, 'sine')
    this.hit(2820, 2120, 0.064, v * 0.29, 0, 'noise')
    this.hit(1200, 938, 0.135, v * 0.8, 0.105, 'sine')
  }
  event(e, volume, played = false) {
    const v = volume
    if (e.type === 'fire') {
      if (!played) {
        this.hit(185, 58, 0.32, 0.67 * v, 0, 'triangle')
        this.hit(3200, 100, 0.21, 0.85 * v, 0, 'noise')
        this.hit(790, 190, 0.135, 0.17 * v, 0.025)
        this.clack(0.19 * v, 0.158)
      }
      if (e.result === 'toy') {
        this.hit(270, 96, 0.34, 0.28 * v, 0.122, 'triangle')
        this.clack(0.3 * v, 0.142)
      }
      if (['hit', 'out'].includes(e.result)) {
        this.hit(1905, 1300, 0.21, 0.35 * v, 0.08)
        this.hit(640, 260, 0.17, 0.2 * v, 0.11, 'triangle')
      }
    } else if (e.type === 'roll') {
      this.hit(480, 1890, 0.42, 0.38 * v, 0, 'noise')
      this.hit(154, 56, 0.2, v * 0.31, 0.28, 'triangle')
      this.clack(0.2 * v, 0.36)
    } else if (e.type === 'wind') {
      this.clack(0.37 * v)
      this.clack(0.31 * v, 0.09)
      this.clack(0.24 * v, 0.18)
    } else if (e.type === 'draw') {
      this.clack(0.37 * v)
      this.hit(1500, 4700, 0.19, 0.25 * v, 0.036, 'noise')
      this.clack(0.25 * v, 0.119)
    }
  }
  tick(t, me, front, level) {
    if (level !== this.level) {
      this.level = level
      this.nextPing = level ? t + 0.04 : 0
    }
    const ping = level > 0 && t >= this.nextPing
    if (ping) {
      this.signal(level)
      this.nextPing = t + [0, 2.65, 1.58, 0.81][level]
    }
    if (me.speed > 0.45 && t > this.nextStep) {
      this.hit(210, 96, 0.085, 0.067, 0, 'triangle')
      this.hit(1260, 330, 0.066, 0.042, 0, 'noise')
      this.nextStep = t + 0.275
    }
    if (front > -14 && front < 22 && t > this.nextTrain) {
      const diff = Math.hypot(me.x - front + 3, me.z)
      const v = clamp01(1 - diff / 18)
      this.hit(391, 111, 0.28, v * 0.13, 0, 'noise')
      this.hit(115, 62, 0.2, v * 0.098, 0.017, 'triangle')
      this.nextTrain = t + 0.245
    }
    return ping
  }
  // Short air whistles, a brass latch and a loose spring. No music.
  cue(waiting, mode) {
    if (waiting) {
      this.hit(560, 740, 0.29, 0.22, 0, 'triangle')
      this.hit(1680, 2160, 0.23, 0.12, 0, 'noise')
      this.hit(675, 770, 0.34, 0.17, 0.14, 'triangle')
    } else {
      this.clack(0.27)
      this.hit(2150, 1810, 0.48, 0.125)
      this.gag(mode, 0.11)
    }
  }
  gag(mode, delay = 0) {
    if (mode === 9) {
      this.hit(185, 790, 0.113, 0.28, delay, 'triangle')
      this.hit(561, 125, 0.19, 0.28, delay + 0.072, 'sine')
    } else if (mode === 2) {
      this.hit(545, 81, 0.33, 0.25, delay, 'triangle')
      this.clack(0.28, delay + 0.29)
    } else {
      this.clack(0.27, delay + 0.1)
      this.hit(173, 340, 0.124, 0.15, delay, 'noise')
    }
  }
  carry(event) {
    const { type, who, kind } = event
    switch (type) {
      case 'jump':
        this.hit(who ? 163 : 203, who ? 488 : 560, 0.19, 0.168, 0, 'triangle')
        this.hit(574, 1851, 0.13, 0.22, 0, 'noise')
        break
      case 'bump':
        this.hit(215, 62, 0.26, 0.56, 0, 'triangle')
        this.hit(870, 66, 0.23, 0.47, 0, 'noise')
        this.hit(325, 824, 0.16, 0.14, 0.05, 'sine')
        this.hit(780, 240, 0.22, 0.22, 0.18, 'sine')
        this.clack(kind === 'bumper' ? 0.35 : 0.18, 0.12)
        break
      case 'fall':
        this.hit(784, 66, 0.66, 0.28, 0.17, 'triangle')
        this.hit(470, 81, 0.41, 0.42, 0.6, 'noise')
        break
      case 'rescue':
        this.hit(167, 680, 0.22, 0.26, 0, 'triangle')
        this.clack(0.33, 0.14)
        this.clack(0.22, 0.21)
        break
      case 'checkpoint':
      case 'goal':
        for (const [f, v] of [
          [990, 0.21],
          [2124, 0.05],
          [3022, 0.036],
        ])
          this.hit(f, f * 0.99, 0.72, v, 0.025)
        if (type === 'goal') this.hit(630, 2800, 0.38, 0.28, 0.14, 'noise')
        break
    }
  }
  walking(p) {
    if (p.struggle && p.t >= this.nextPing) {
      this.hit(310, 132, 0.22, 0.4, 0, 'triangle')
      this.hit(248, 120, 0.14, 0.24, 0.114, 'triangle')
      this.nextPing = p.t + 0.26 + p.struggle * 0.11
    }
    if (p.cooperating && p.actors[0].speed > 0.25 && p.t > this.nextStep) {
      this.hit(156, 80, 0.102, 0.12, 0, 'triangle')
      this.hit(742, 386, 0.094, 0.096, 0.062, 'noise')
      this.nextStep = p.t + Math.max(0.186, 0.72 / (p.actors[0].speed + 0.3))
    }
  }
  reset() {
    this.nextPing = this.nextStep = this.nextTrain = 0
    this.level = 0
  }
}
const clamp01 = (x) => Math.min(1, Math.max(0, x))
