// The mountaintop is a separate scene, sharing a single WebGL context with
// the playroom. The camera follows the deck so a jump never jolts the other player.
import * as T from 'three'
import { Doll } from './toys.js'
import { createMountain } from './moonrise.js'
import { createCoffin } from './palanquin.js'
import {
  carryRoad,
  carryHazards,
  CARRY_SPAN,
  CARRY_JUMP,
  CARRY_FALL,
  CARRY_MAX_LEAD,
  carryJumpHeight,
  carryApproaching,
  carryGripPose,
  projectCarryDrive,
} from './carry.js'
import { damp, clamp } from './world.js'

const mix = (a, b, t) => a + (b - a) * t
const project = new T.Vector3()
const sheet = new T.PlaneGeometry(2, 2)
function groundShadow(scene, width, depth) {
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    uniforms: { shade: { value: 0.52 } },
    vertexShader: `varying vec2 coord;
      void main(){coord=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 coord;
      uniform float shade;
      void main(){gl_FragColor=vec4(.035,.028,.106,shade*(1.-smoothstep(.11,1.,dot(coord,coord))));}`,
  })
  const shadow = new T.Mesh(sheet, mat)
  scene.add(shadow)
  return (target, clearance, angle, fall) => {
    const s = -target.z,
      r = carryRoad(s)
    shadow.visible = fall < 0.3 && Math.abs(target.x - r.x) < r.width * 0.5 - 0.02
    if (!shadow.visible) return
    const slope = Math.atan((carryRoad(s + 0.33).y - carryRoad(s - 0.33).y) / 0.66)
    shadow.position.set(target.x, r.y + 0.046, target.z)
    shadow.rotation.set(-Math.PI / 2 + slope, 0, -angle, 'XYZ')
    shadow.scale.set(width + clearance * 0.11, depth + clearance * 0.12, 1)
    mat.uniforms.shade.value = 0.56 / (1 + clearance)
  }
}
// The HTTP relay may deliver only three snapshots per second. Advance the last
// observed drive on a short, continuous clock. Contacts and outcomes are read
// only from the packet. A stalled link coasts to a stop instead of playing on.
const correct = (v, target, dt, rate, limit) =>
  v + clamp((target - v) * damp(dt, rate), -limit * dt, limit * dt)

function trackJump(track, a, clock, tick, press, assisted) {
  if (a.jumpAt > track.confirmed) {
    // A delayed acknowledgement retimes the current arc. Restarting the
    // animation here would show two jumps for a single button press.
    if (!track.pending || Math.abs(a.jumpAt - track.start) > 0.7) track.phase = 0
    track.start = track.confirmed = a.jumpAt
    track.pending = false
    track.buffer = 0
  }
  if (press) track.buffer = clock + 0.2
  if (clock - track.start >= CARRY_JUMP + 0.035 && (assisted || track.buffer > clock)) {
    track.start = clock - tick
    track.pending = true
    track.phase = track.buffer = 0
  }
  // Never reverse through the apex while catching up with a partner's jump.
  const error = clock - track.start - (track.phase + tick)
  track.phase = Math.min(CARRY_JUMP, track.phase + tick * clamp(1 + error * 7, 0.32, 1.72))
  return carryJumpHeight(track.phase)
}

export class CarryMotion {
  sample(p, dt, time = p.t, network = null) {
    const prev = this.last
    const cut = (this.cut =
      !prev ||
      p.round !== prev.round ||
      p.phase !== prev.phase ||
      !!p.paused !== !!prev.paused ||
      Math.abs(p.rig.z - prev.rig.z) > 3 ||
      (prev.fall && !p.fall) ||
      (p.falls !== prev.falls && !p.fall))
    // The shared-keyboard path already runs the actual simulation every frame.
    if (!network || !p.motion || p.paused || p.phase !== 'live') {
      this.jumps = null
      const t = p.paused ? p.t : time
      return (this.last = { ...p, t, obstacles: carryHazards(t) })
    }
    const { input = {}, age = 0, delay = 0 } = network
    const desired = p.t + clamp(age + delay, 0, CARRY_MAX_LEAD)
    let clock = desired
    if (!cut && this.jumps) {
      // Slew into changes of RTT instead of rewinding the camera at each reply.
      const next = prev.t + dt
      clock = clamp(correct(next, desired, dt, 8, 0.45), p.t, p.t + CARRY_MAX_LEAD)
    }
    const lead = clock - p.t
    const tick = cut ? dt : clamp(clock - prev.t, 0, dt * 1.45)
    const body = projectCarryDrive(p, lead)
    const running = !p.fall && !p.struggle && age < CARRY_MAX_LEAD
    const feed = running ? tick : 0
    if (!cut) {
      body.x = correct(prev.rig.x + body.vx * feed, body.x, dt, 13, 4.4)
      body.z = correct(prev.rig.z + body.vz * feed, body.z, dt, 13, 4.4)
      body.yaw = correct(prev.rig.yaw + body.spin * feed, body.yaw, dt, 14, 2.1)
    }
    body.z = clamp(body.z, -p.length + 0.001, -p.checkpoint + 2.25)
    const freshness = clamp((CARRY_MAX_LEAD - age) / 0.12, 0, 1)
    body.vx *= freshness
    body.vz *= freshness
    body.spin *= freshness
    // A fall can only animate after confirmation. Respawning snaps to the
    // saved landing, with no interpolation through the intervening mountain.
    let fall = 0
    if (p.fall) {
      fall = clamp(p.fall + lead / CARRY_FALL, 0, 1)
      if (!cut) fall = correct(prev.fall, fall, dt, 22, 2)
    }
    if (cut || !this.jumps) {
      this.pressed = p.me.jump
      this.jumps = p.actors.map((a) => ({
        start: a.jumpAt,
        confirmed: a.jumpAt,
        phase: clamp(p.t - a.jumpAt, 0, CARRY_JUMP),
        pending: false,
        buffer: 0,
      }))
    }
    const press = input.jump > this.pressed
    this.pressed = Math.max(this.pressed, p.me.jump, input.jump || 0)
    const heights = p.actors.map((a, i) => {
      const local = i === p.me.id
      const z = body.z + ((i ? 1 : -1) * Math.cos(body.yaw) * CARRY_SPAN) / 2
      const assisted =
        running && (local ? input.jumpHeld : a.windup) && body.vz < -0.2 && carryApproaching(body, z, 0.41)
      if (!running) this.jumps[i].buffer = 0
      return trackJump(this.jumps[i], a, clock, tick, running && local && press, assisted)
    })
    // Rebuild both ends from one rigid pose. Interpolating each actor in
    // world space separately would detach its palms on a corner or a hop.
    const layout = carryGripPose(body, heights, fall, p.fall)
    if (!cut) layout.rig.roll = correct(prev.rig.roll, layout.rig.roll, dt, 20, 8.4)
    const actors = layout.actors.map((a, i) => {
      const source = p.actors[i]
      const local = i === p.me.id
      // Leave enough time to react and send a tap on the next poll. This
      // changes the local cue only, not the crossing or assisted jump rules.
      const warning = 0.53 + (local ? Math.min(0.27, delay * 2.08) : 0)
      return {
        ...source,
        ...a,
        brace: local && !p.fall && input.brace !== undefined ? input.brace : source.brace,
        bump: Math.max(0, source.bump - lead / 0.52),
        jumpHint:
          running && clock - this.jumps[i].start > CARRY_JUMP && carryApproaching(body, a.z, warning, 2.55),
      }
    })
    return (this.last = {
      ...p,
      t: clock,
      rig: layout.rig,
      fall,
      actors,
      progress: clamp(-body.z, 0, p.length - 0.001),
      obstacles: carryHazards(clock),
    })
  }
}

export class CarryStage {
  constructor(stage) {
    this.stage = stage
    this.scene = new T.Scene()
    this.cam = new T.PerspectiveCamera(53, 1, 0.06, 185)
    this.mountain = createMountain(this.scene)
    this.coffin = createCoffin(this.scene)
    this.actors = [0, 1].map((i) => new Doll(this.scene, { face: 0 }, i))
    this.shadows = [
      groundShadow(this.scene, 0.6, 0.53),
      groundShadow(this.scene, 0.6, 0.53),
      groundShadow(this.scene, 0.76, 1.52),
    ]
    this.reset()
  }
  reset() {
    this.motion = new CarryMotion()
    this.last = null
    this.camX = null
    this.outro = 0
    this.shake = 0
  }
  marker(i) {
    const a = this.last.actors[i]
    project.set(a.x, a.y + 2.12, a.z).project(this.cam)
    return {
      x: (project.x + 1) * 0.5 * this.stage.width,
      y: (1 - project.y) * 0.5 * this.stage.height,
      in: Math.abs(project.x) < 1 && Math.abs(project.y) < 1,
    }
  }
  frame(p, dt, time = p.t, rawDt = 0, network = null) {
    const { cam, stage } = this
    if (stage.canvas.clientWidth !== stage.width || stage.canvas.clientHeight !== stage.height) stage.resize()
    const display = (this.last = this.motion.sample(p, dt, time, network))
    const { rig, actors, progress } = display
    time = display.t
    if (this.motion.cut) {
      this.camX = rig.x
      this.outro = 0
    }
    if (p.reason === 'goal') this.outro = Math.min(1, this.outro + dt * 0.74)
    const pan = this.outro ** 2 * (3 - 2 * this.outro)
    const aspect = stage.width / stage.height
    const portrait = clamp((1.04 - aspect) / 0.58, 0, 1)
    const wide = clamp((aspect - 1.95) / 0.85, 0, 1)
    const ground = carryRoad(progress).y
    this.camX = mix(this.camX, rig.x, damp(dt, 12))
    const targetX = rig.x * 0.9 + carryRoad(progress + 4).x * 0.1
    const shaft = 8.44 + portrait * 1.28 + wide * 0.68 - pan * 1.28
    const camYaw = -pan * 0.52
    const reveal = T.MathUtils.smoothstep(progress, 99, p.length)
    this.shake = Math.max(this.shake - dt * 2.45, 0)
    cam.position.set(
      this.camX + Math.sin(camYaw) * shaft + Math.sin(time * 65) * 0.07 * this.shake,
      ground + 6.04 + portrait * 0.85 - pan * 0.78,
      rig.z + Math.cos(camYaw) * shaft,
    )
    cam.fov = 53 + portrait * 11
    cam.aspect = aspect
    cam.updateProjectionMatrix()
    cam.lookAt(
      targetX,
      ground + 0.33 + portrait * 0.14 + reveal * (0.95 - 0.62 * portrait) + pan * 0.62,
      rig.z - 2.37 + pan * 1.87,
    )
    this.mountain(display, dt, cam)
    this.coffin(display, dt)
    for (const [i, doll] of this.actors.entries()) {
      const a = actors[i]
      const carry = {
        front: i === 0,
        pitch: rig.pitch,
        roll: rig.roll,
        brace: a.brace,
        jump: a.jump,
        shake: Math.max(a.bump, p.struggle ? 0.86 : p.danger * 0.36),
      }
      doll.update({ ...a, carry }, time, dt)
      doll.obj.position.y += a.y
      this.shadows[i](a, a.jump, rig.yaw, display.fall)
    }
    this.shadows[2](rig, Math.max(0, rig.y - ground - 0.3), rig.yaw, display.fall)
    stage.r.render(this.scene, cam)
    stage.adapt(rawDt)
    return display
  }
}
