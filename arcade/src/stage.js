import * as T from 'three'
import { createRoom, shadowLayer } from './playroom.js'
import { Doll, handBlaster } from './toys.js'
import {
  clamp,
  damp,
  along,
  distance,
  firstWall,
  collisionSet,
  rayBody,
  vector,
  ROLL,
  DRAW,
  hitBox,
} from './world.js'
import { GUN, ROLLING, OUT, WALKING } from './sim.js'

const tmp = new T.Vector3()
// Keep shoulder peeking fair. Objects with partial cover are still drawn
// normally; full-height objects cannot be defeated by pitching up the camera.
export function occluded(eye, toy, boxes) {
  const dx = toy.x - eye.x,
    dz = toy.z - eye.z,
    len = Math.hypot(dx, dz)
  if (len < 0.9) return false
  const ux = dx / len,
    uz = dz / len
  const dir = { x: ux, y: 0, z: uz }
  for (const wall of boxes) {
    if (wall.y > 0 || wall.h < 1.85 || hitBox(eye, dir, wall) >= len - 0.21) continue
    let blocked = true
    for (const k of [-0.56, 0.56]) {
      const edge = { x: toy.x + k * uz, y: 1.79, z: toy.z - k * ux }
      if (hitBox(eye, vector(eye, edge), wall) > len - 0.17) {
        blocked = false
        break
      }
    }
    if (blocked) return true
  }
  return false
}
export class Stage {
  constructor(canvas) {
    this.canvas = canvas
    const probe = document.createElement('canvas').getContext('webgl2')
    if (!probe) throw Error('WebGL2')
    const debug = probe.getExtension('WEBGL_debug_renderer_info')
    this.software =
      !!debug &&
      /swiftshader|llvmpipe|software rasterizer/i.test(probe.getParameter(debug.UNMASKED_RENDERER_WEBGL))
    probe.getExtension('WEBGL_lose_context')?.loseContext()
    this.r = new T.WebGLRenderer({
      canvas,
      antialias: !this.software,
      alpha: false,
      powerPreference: 'high-performance',
    })
    document.body.classList.toggle('software', this.software)
    this.r.setClearColor(0x1c2240)
    this.scene = new T.Scene()
    this.cam = new T.PerspectiveCamera(56, 1, 0.047, 77)
    this.gun = handBlaster()
    this.cam.add(this.gun)
    this.scene.add(this.cam)
    this.room = null
    this.shadows = null
    this.players = []
    this.fx = []
    this.zoom = 0
    this.jolt = 0
    this.watch = 0
    this.side = 1
    this.aimDepth = 5.09
    this.density = 1
    this.drop = 0
    this.fast = 0
    this.quality = 'auto'
    this.cube = new T.BoxGeometry(1, 1, 1)
    this.resize()
  }
  playroom() {
    if (!this.room) {
      this.room = createRoom(this.scene)
      this.shadows = shadowLayer(this.scene)
    }
  }
  resize() {
    const width = this.canvas.clientWidth || innerWidth,
      height = this.canvas.clientHeight || innerHeight
    this.width = width
    this.height = height
    this.cam.aspect = width / height
    this.cam.updateProjectionMatrix()
    const cap =
      this.quality === 'high' ? 2300000 : this.software ? 265000 : this.quality === 'low' ? 480000 : 1320000
    const dpr = Math.min(1.75, devicePixelRatio, Math.sqrt(cap / (width * height))) * this.density
    this.r.setPixelRatio(Math.max(0.43, dpr))
    this.r.setSize(width, height, false)
  }
  setQuality(v) {
    this.quality = v
    this.density = 1
    this.resize()
  }
  reset() {
    for (const d of this.players) d.dispose()
    this.players = []
    this.clearFX()
    this.watch = 0
    this.side = 1
    this.aimDepth = 5.09
    this.zoom = 0
    this.actors = null
    this.jolt = 0
  }
  clearFX() {
    for (const f of this.fx) {
      f.m.removeFromParent()
      f.m.material.dispose()
    }
    this.fx = []
  }
  look(a, time, dt, control) {
    const { yaw, pitch } = control
    const ads = (control.aim || a.mode === GUN) && a.mode !== ROLLING
    this.zoom += ((ads ? 1 : 0) - this.zoom) * damp(dt, 13)
    this.jolt *= Math.exp(-18 * dt)
    this.watch =
      (this.watch || 0) +
      ((control.observe && !ads && a.mode !== ROLLING ? 1 : 0) - (this.watch || 0)) * damp(dt, 14)
    const watch = this.watch
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw)
    const sx = clamp(this.cam.aspect, 0.68, 1.24)
    const offset = (0.76 + this.zoom * 0.19 + watch * 0.21) * Math.min(1, sx)
    const back =
      5.05 -
      this.zoom * (2.06 - Math.max(0, 0.75 - this.cam.aspect) * 1.28) -
      watch * 1.75 +
      Math.max(0, 1 - this.cam.aspect) * 0.59
    const origin = { x: a.x, y: 1.51, z: a.z }
    // Shift shoulder only when a wall would force the lens into the
    // character. Test the whole camera boom on every intermediate frame.
    const clearance = (arm) => {
      const ideal = {
        x: a.x + cos * arm - sin * back * Math.cos(pitch),
        y: Math.max(0.38, 1.62 - back * Math.sin(pitch) + this.jolt * 0.035),
        z: a.z + sin * arm + cos * back * Math.cos(pitch),
      }
      const dir = vector(origin, ideal)
      const dist = Math.hypot(ideal.x - origin.x, ideal.y - origin.y, ideal.z - origin.z)
      const open = firstWall(origin, dir, this.colliders, dist + 0.17, 0.082) - 0.115
      return { dir, need: clamp(open, 0.1, dist) }
    }
    const right = clearance(offset)
    let side = 1
    if (right.need < 2.6) {
      const left = clearance(-offset)
      if (left.need > right.need + (this.side < 0 ? 0.16 : 0.72)) side = -1
    }
    this.side = (this.side ?? 1) + (side - (this.side ?? 1)) * damp(dt, 16)
    const { dir, need } = this.side > 0.995 ? right : clearance(offset * this.side)
    this.aimDepth = Math.min(need, this.aimDepth + (need - this.aimDepth) * damp(dt, 9.6))
    const position = along(origin, dir, this.aimDepth)
    const tight = clamp((3.92 - this.aimDepth) / 2.2, 0, 1)
    const fov =
      57.5 +
      (1 - Math.min(1, this.cam.aspect)) * 12.5 -
      this.zoom * 4.5 -
      watch * 21 +
      tight * (1 - this.zoom) * (1 - watch) * 9
    if (Math.abs(fov - this.cam.fov) > 0.006) {
      this.cam.fov = fov
      this.cam.updateProjectionMatrix()
    }
    this.cam.position.set(position.x, position.y, position.z)
    const close = clamp((1.82 - this.aimDepth) / 0.75, 0, 1)
    const rolling = a.mode === ROLLING ? Math.sin(clamp(1 - (a.rollEnd - time) / ROLL, 0, 1) * Math.PI) : 0
    this.cam.rotation.set(
      pitch + this.jolt * 0.025,
      -yaw,
      this.jolt * 0.013 - rolling * (0.032 + 0.071 * close),
      'YXZ',
    )
    this.cam.position.y -= rolling * (0.07 + 0.19 * close)
    this.gun.visible = a.mode === GUN && close > 0.28
    if (this.gun.visible) {
      const draw = clamp((time - a.gunAt) / 0.21, 0, 1)
      this.gun.position.set(
        0.097 * Math.min(this.cam.aspect * 0.9, 1),
        -0.077 - (1 - draw * close) * 0.135,
        -0.182 + this.jolt * 0.029,
      )
      this.gun.rotation.set(0.074 + this.jolt * 0.16 - (1 - draw) * 0.37, 0.194, -0.081, 'YXZ')
      this.gun.material.uniforms.flash.value = this.jolt * 0.52
    }
    this.cam.updateMatrixWorld()
  }
  // Aim assist is intentionally blind to the identity of the selected figure.
  point(u = 0, v = 0, tap = true) {
    const cam = this.cam,
      pos = cam.position
    const ray = tmp.set(u, v, 0.35).unproject(cam).sub(pos).normalize()
    const cut = firstWall(pos, ray, this.colliders, 45)
    let target = along(pos, ray, cut),
      nearest = Infinity,
      priority = 2
    const local = this.actors[this.myId]
    for (let i = 0; i < this.actors.length; i++) {
      const a = this.actors[i]
      if (i === this.myId || a.mode === OUT || this.players[i]?.visibility < 0.49) continue
      const rel = (a.x - local.x) * Math.sin(this.viewYaw) - (a.z - local.z) * Math.cos(this.viewYaw)
      if (rel < 0.01 && Math.abs(u) < 0.45) continue
      if ((a.x - pos.x) * ray.x + (a.z - pos.z) * ray.z < 0.34) continue
      const len = distance(a, pos)
      const padding = clamp(len * 0.018, 0.08, 0.29)
      // Generous touch padding may only assist a miss. Never steal an exact hit.
      const actualHit = rayBody(pos, ray, a, this.t)
      const tier = actualHit < cut + 0.01 ? 0 : 1
      if (tier > priority) continue
      const dist = tier === 0 ? actualHit : rayBody(pos, ray, a, this.t, padding)
      if (dist >= cut + 0.01 || (tier === priority && dist >= nearest)) continue
      const center = { x: a.x, y: a.mode === ROLLING ? 0.63 : 1.055, z: a.z }
      const actual = firstWall(pos, vector(pos, center), this.colliders, len + 1)
      if (actual < Math.hypot(len, center.y - pos.y) - 0.32) continue
      nearest = dist
      priority = tier
      target = center
      // A tap leads the current *public* motion during the mechanical
      // draw. It chooses one world point, never a player or a homing shot.
      // Scoped continuous fire follows the crosshair without snap tracking.
      if (tap && (a.mode === WALKING || a.mode === GUN) && a.speed > 0.12) {
        const inDraw = local.mode === GUN ? clamp(DRAW - (this.t - local.gunAt), 0, DRAW) : DRAW
        const lead = inDraw + 0.038 + clamp(this.latency || 0, 0, 0.128)
        const moving = Math.hypot(a.vx || 0, a.vz || 0) > 0.14
        const vx = moving ? a.vx : Math.sin(a.face) * a.speed
        const vz = moving ? a.vz : -Math.cos(a.face) * a.speed
        const travel = Math.hypot(vx, vz) * lead
        const dir = vector(target, { ...target, x: target.x + vx, z: target.z + vz })
        const room = firstWall(target, dir, this.colliders, travel, 0.25)
        target.x += dir.x * room
        target.z += dir.z * room
      }
    }
    return target
  }
  recoil(who, local) {
    if (this.players[who]) this.players[who].kick = this.t
    if (local) this.jolt = 1
  }
  projectile(e, local, played = false) {
    if (!played) this.recoil(e.who, local)
    const a = new T.Vector3(e.from.x, e.from.y, e.from.z),
      b = new T.Vector3(e.to.x, e.to.y, e.to.z)
    const dir = b.clone().sub(a),
      len = dir.length()
    dir.normalize()
    const muzzle = new T.Vector3(dir.x * 0.86 - dir.z * 0.41, 0, dir.z * 0.86 + dir.x * 0.41)
    const reach = Math.min(len * 0.72, muzzle.length())
    if (reach > 0) {
      muzzle.normalize()
      const limit = firstWall(a, muzzle, this.colliders || [], reach)
      a.addScaledVector(muzzle, Math.max(0, limit - 0.012))
    }
    const tracer = new T.Mesh(
      this.cube,
      new T.MeshBasicMaterial({ color: 0xffda72, transparent: true, depthWrite: false }),
    )
    this.scene.add(tracer)
    tracer.position.copy(a).lerp(b, 0.5)
    tracer.scale.set(0.024, 0.024, a.distanceTo(b))
    tracer.lookAt(b)
    this.fx.push({ m: tracer, life: 0.125, max: 0.125, fresh: true })
    this.burst(a, 6, 0xffe29b, 0.15)
    if (e.result === 'toy') {
      // A spray of mismatched clockwork parts marks a dud.
      this.burst(b, 7, 0x63e3ca, 0.47)
      this.burst(b, 6, 0xff9f63, 0.5)
    }
    this.burst(b, 12, e.result === 'hit' || e.result === 'out' ? 0xff7455 : 0xffcb67, 0.39)
  }
  burst(pos, n, color, life) {
    for (let i = 0; i < n; i++) {
      const m = new T.Mesh(
        this.cube,
        new T.MeshBasicMaterial({ color: i % 3 ? color : 0xfff1be, transparent: true, depthWrite: false }),
      )
      m.scale.setScalar(Math.random() * 0.064 + 0.035)
      m.position.copy(pos)
      this.scene.add(m)
      const v = new T.Vector3(Math.random() - 0.5, Math.random() * 0.75, Math.random() - 0.5).multiplyScalar(
        4.9,
      )
      this.fx.push({ m, max: life, life, v })
    }
  }
  updateFX(dt) {
    for (let j = this.fx.length - 1; j >= 0; j--) {
      const f = this.fx[j]
      // Input and drawing may be a frame apart. Always present the muzzle
      // tracer once at full strength, including on a slow phone.
      if (f.fresh) {
        f.fresh = false
        continue
      }
      f.life -= dt
      if (f.life <= 0) {
        f.m.removeFromParent()
        f.m.material.dispose()
        this.fx.splice(j, 1)
        continue
      }
      if (f.v) {
        f.v.y -= 13 * dt
        f.m.position.addScaledVector(f.v, dt)
        f.m.rotateX(9 * dt)
        f.m.rotateZ(14 * dt)
      }
      f.m.material.opacity = f.life / f.max
    }
  }
  project(p) {
    tmp.set(p.x, p.y, p.z).project(this.cam)
    return {
      x: (tmp.x + 1) * 0.5 * this.width,
      y: (1 - tmp.y) * 0.5 * this.height,
      in: tmp.z > 0 && tmp.z < 1,
    }
  }
  frame(actors, me, time, dt, controls, rawDt) {
    if (this.canvas.clientWidth !== this.width || this.canvas.clientHeight !== this.height) this.resize()
    this.playroom()
    this.myId = me
    this.t = time
    this.actors = actors
    this.viewYaw = controls.yaw
    this.colliders = collisionSet(time)
    const self = actors[me]
    this.look(self, time, dt, controls)
    const eye = { x: self.x, y: 1.43, z: self.z }
    const shade = []
    this.room(time, actors, self, this.cam.position, dt)
    const cam = this.cam.position,
      cos = Math.cos(controls.yaw),
      sin = Math.sin(controls.yaw)
    const back = (self.x - cam.x) * sin - (self.z - cam.z) * cos
    const horz = (self.x - cam.x) * cos + (self.z - cam.z) * sin
    const fov = Math.tan((this.cam.fov * Math.PI) / 360) * this.cam.aspect
    const lite = (this.software && this.quality !== 'high') || this.quality === 'low' || this.density < 0.82
    for (let i = 0; i < actors.length; i++) {
      const a = actors[i]
      const dx = a.x - cam.x,
        dz = a.z - cam.z,
        depth = dx * sin - dz * cos,
        lat = dx * cos + dz * sin
      const len = Math.hypot(dx, dz)
      const lod = i === me ? 0 : len > (lite ? 9 : 17) ? 2 : len > (lite ? 5 : 9) ? 1 : 0
      const d = (this.players[i] ||= new Doll(this.scene, a, i, lod))
      let shown = 1
      if (i === me) shown = clamp((this.aimDepth - 1.12) / 0.75, 0, 1)
      else {
        if (depth < -0.28 || Math.abs(lat) > fov * (Math.max(0, depth) + 1.8) + 0.9) shown = 0
        else if (occluded(eye, a, this.colliders)) shown = 0
        else if (depth < back - 0.05) {
          const axis = horz * (depth / Math.max(0.2, back))
          const edge = Math.abs(lat - axis)
          const limit = 0.46 + 0.49 * clamp(depth / Math.max(0.2, back), 0, 1)
          shown = Math.min(clamp((len - 1.35) / 0.69, 0, 1), clamp((edge - limit + 0.14) / 0.37, 0.025, 1))
        }
      }
      if (shown > 0.13) shade.push(a)
      d.visibility = shown
      d.obj.visible = shown > 0.029
      if (d.obj.visible) d.update(a, time, dt, lod, shown)
    }
    this.shadows(shade)
    this.updateFX(dt)
    this.r.render(this.scene, this.cam)
    this.adapt(rawDt)
  }
  adapt(rawDt) {
    if (this.quality === 'auto' && rawDt) {
      // Adapt resolution without slowing the simulation or changing controls.
      this.drop = rawDt > 0.033 ? this.drop + 1 : Math.max(0, this.drop - 1)
      this.fast = rawDt < 0.019 ? this.fast + 1 : Math.max(0, this.fast - 4)
      if (this.drop > 25 && this.density > 0.6) {
        this.density = Math.max(0.59, this.density * 0.82)
        this.drop = this.fast = 0
        this.resize()
      }
      if (this.fast > 145 && this.density < 0.99) {
        this.density = Math.min(1, this.density + 0.09)
        this.fast = this.drop = 0
        this.resize()
      }
    }
  }
}
