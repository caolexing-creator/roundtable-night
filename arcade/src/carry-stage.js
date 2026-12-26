// The mountaintop is a separate scene, sharing a single WebGL context with
// the playroom. The camera follows the deck so a jump never jolts the other player.
import * as T from 'three'
import { Doll } from './toys.js'
import { createMountain } from './moonrise.js'
import { createCoffin } from './palanquin.js'
import { carryRoad, carryHazards } from './carry.js'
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
  frame(p, dt, time = p.t, rawDt = 0) {
    const { cam, stage } = this
    if (stage.canvas.clientWidth !== stage.width || stage.canvas.clientHeight !== stage.height) stage.resize()
    const prev = this.last
    const jumpCut =
      !prev || Math.abs(p.rig.z - prev.rig.z) > 3 || (!!prev.fall && !p.fall) || p.round !== prev.round
    // Smooth both grips with the same coefficient. Independent easing makes the
    // hands slide off their poles at the instant either carrier jumps.
    const k = jumpCut ? 1 : damp(dt, p.fall || p.struggle ? 31 : 24)
    const blend = (a, b, keys) => {
      if (!a || k === 1) return { ...b }
      const v = { ...b }
      for (const key of keys) v[key] = mix(a[key], b[key], k)
      return v
    }
    const rig = blend(prev?.rig, p.rig, ['x', 'y', 'z', 'pitch', 'roll', 'yaw'])
    const actors = p.actors.map((a, i) => blend(prev?.actors[i], a, ['x', 'y', 'z', 'face', 'jump', 'speed']))
    const progress = clamp(-rig.z, 0, p.length)
    const display = (this.last = { ...p, t: time, actors, rig, progress, obstacles: carryHazards(time) })
    if (jumpCut) {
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
      this.shadows[i](a, a.jump, rig.yaw, p.fall)
    }
    this.shadows[2](rig, Math.max(0, rig.y - ground - 0.3), rig.yaw, p.fall)
    stage.r.render(this.scene, cam)
    stage.adapt(rawDt)
  }
}
