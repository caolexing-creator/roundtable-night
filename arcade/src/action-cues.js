import { GUN, ROLLING } from './sim.js'
import { DRAW } from './world.js'
import { Vector3 } from 'three'

// The viewer hears the mechanism together with their own animation. A
// confirmed pending shot may kick the stock at the end of the draw. Only the
// subsequent server event supplies the tracer, impact, ammunition and damage.
export class ActionCues {
  constructor(audio) {
    this.audio = audio
    this.reset()
  }
  reset() {
    this.mode = -1
    this.preview = 0
    this.tap = -1
  }
  pose(f, a, input, stage, shotAge) {
    const p = f.me
    if (f.phase !== 'live' || f.paused || p.hp <= 0) {
      this.mode = a.mode
      this.preview = 0
      return
    }
    if (this.mode !== a.mode) {
      if (a.mode === GUN) this.audio.event({ type: 'draw' }, 1)
      if (a.mode === ROLLING) {
        this.audio.event({ type: 'roll' }, 1)
        stage.burst(new Vector3(a.x, 0.24, a.z), 7, 0xe6b579, 0.21)
      }
      this.mode = a.mode
    }
    if (this.preview && (p.shots >= this.preview || p.pending <= f.t)) this.preview = 0
    if (
      a.mode !== GUN ||
      this.preview ||
      p.shot === this.tap ||
      input.shot !== p.shot ||
      p.shot < 1 ||
      input.hide !== p.hide ||
      input.roll !== p.roll ||
      input.sleep ||
      !p.ammo ||
      p.reload ||
      p.jam > f.t ||
      p.pending <= f.t ||
      p.readyAt >= p.pending ||
      p.readyAt - f.t > DRAW + 0.012 ||
      shotAge < DRAW ||
      shotAge > 0.65
    )
      return
    this.preview = p.shots + 1
    this.tap = p.shot
    this.audio.event({ type: 'fire' }, 1)
    stage.recoil(p.id, true)
  }
  // Two confirmed events can share a slow packet. Match by the owner's
  // cumulative round tally so only the shot we already heard is suppressed.
  confirm(f, e) {
    if (e.type !== 'fire' || !this.preview || e.who !== f.me.id) return false
    let index = f.me.shots
    for (const later of f.events) if (later.type === 'fire' && later.who === e.who && later.id > e.id) index--
    if (index !== this.preview) return false
    this.preview = 0
    return true
  }
}
