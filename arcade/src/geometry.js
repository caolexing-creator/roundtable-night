// Flat-shaded, vertex-coloured wood and brass. Pack a scenery group into one draw.
import * as T from 'three'
export const C = {
  red: 0xc83832,
  darkred: 0x722438,
  ocean: 0x10706d,
  pine: 0x124156,
  teal: 0x26998d,
  gold: 0xebb352,
  pale: 0xffdd8b,
  white: 0xffe7c8,
  night: 0x172646,
  iron: 0x283044,
  brown: 0x643239,
  black: 0x16192d,
}
const tau = Math.PI * 2
const rgb = (c) => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255]
export const bright = (c, f) =>
  rgb(c)
    .map((v) => Math.max(0, Math.min(255, Math.round(v * 255 * f))))
    .reduce((a, b) => a * 256 + b)
const norm = (a, b, c) => {
  const u = b.map((x, i) => x - a[i]),
    v = c.map((x, i) => x - a[i])
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const l = Math.hypot(...n) || 1
  return n.map((x) => x / l)
}
const plane = (x, y, z, w, d) => [
  [x - w, y, z - d],
  [x + w, y, z - d],
  [x + w, y, z + d],
  [x - w, y, z + d],
]
export class Parts {
  constructor() {
    this.indices = []
    this.p = []
    this.n = []
    this.c = []
    this.fx = []
    this.bone = 0
    this.mat = new T.Matrix4()
    this.v = new T.Vector3()
  }
  at(x, y, z, ry, fn, rx = 0, rz = 0) {
    const old = this.mat
    this.mat = old
      .clone()
      .multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z))
    fn(this)
    this.mat = old
  }
  face(v, c, glow = 0, normal = null, bone = this.bone) {
    if (v.length < 3) return
    const geometric = norm(...v),
      n = normal || geometric,
      col = Array.isArray(c) ? c : rgb(c)
    const world = this.v.fromArray(n).transformDirection(this.mat).toArray()
    const pts = v.map((a) => this.v.fromArray(a).applyMatrix4(this.mat).toArray())
    const start = this.p.length / 3
    const reverse = normal && n[0] * geometric[0] + n[1] * geometric[1] + n[2] * geometric[2] < 0
    for (const pt of pts) {
      this.p.push(...pt)
      this.n.push(...world)
      this.c.push(...col)
      this.fx.push(bone, glow)
    }
    for (let j = 1; j < v.length - 1; j++) {
      const a = start + j
      this.indices.push(start, reverse ? a + 1 : a, reverse ? a : a + 1)
    }
  }
  box(x, y, z, w, h, d, c, g = 0) {
    const a = plane(x, y - h / 2, z, w / 2, d / 2),
      b = plane(x, y + h / 2, z, w / 2, d / 2)
    this.face(a, c, g)
    this.face([...b].reverse(), c, g)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      this.face([a[i], b[i], b[j], a[j]], c, g)
    }
  }
  // Segment is always centred. Axis y, z or x.
  cyl(x, y, z, r, h, c, n = 12, axis = 'y', g = 0, r2 = r) {
    const pt = (a, b, level) =>
      axis === 'x'
        ? [x + level, y + a, z - b]
        : axis === 'z'
          ? [x + a, y - b, z + level]
          : [x + a, y + level, z + b]
    const base = [],
      top = []
    for (let i = 0; i < n; i++) {
      const th = ((i + 0.5) * tau) / n
      base.push(pt(Math.cos(th) * r, Math.sin(th) * r, -h / 2))
      top.push(pt(Math.cos(th) * r2, Math.sin(th) * r2, h / 2))
    }
    this.face(base, c, g)
    if (r2) this.face([...top].reverse(), c, g)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      this.face([base[i], top[i], top[j], base[j]], c, g)
    }
  }
  ring(x, y, z, r, width, depth, c, n = 14, glow = 0) {
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n,
        b = ((i + 1) * tau) / n
      const p = (u, s, k) => [
        x + Math.cos(u) * (r + (s * width) / 2),
        y + Math.sin(u) * (r + (s * width) / 2),
        z + (k * depth) / 2,
      ]
      for (const u of [-1, 1]) {
        this.face([p(a, -1, u), p(a, 1, u), p(b, 1, u), p(b, -1, u)], c, glow, [0, 0, u])
        this.face([p(a, u, -1), p(b, u, -1), p(b, u, 1), p(a, u, 1)], c, glow, [
          Math.cos((a + b) / 2) * u,
          Math.sin((a + b) / 2) * u,
          0,
        ])
      }
    }
  }
  line(a, b, r, c, glow = 0) {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      mid = A.clone().lerp(B, 0.5)
    const mat = this.mat
    this.mat = mat
      .clone()
      .multiply(
        new T.Matrix4()
          .makeRotationFromQuaternion(
            new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize()),
          )
          .setPosition(mid),
      )
    this.box(0, 0, 0, r, A.distanceTo(B), r, c, glow)
    this.mat = mat
  }
  star(x, y, z, r, c, g = 0.4) {
    const pts = []
    for (let i = 0; i < 8; i++) {
      const a = (i * tau) / 8,
        s = i % 2 ? 0.315 : 1
      pts.push([x + r * s * Math.cos(a), y + r * s * Math.sin(a), z])
    }
    for (let i = 0; i < 8; i++) this.face([[x, y, z + r * 0.2], pts[i], pts[(i + 1) % 8]], c, g)
  }
  geo() {
    const g = new T.BufferGeometry()
    for (const [key, arr, size] of [
      ['position', this.p, 3],
      ['normal', this.n, 3],
      ['tint', this.c, 3],
      ['dataFx', this.fx, 2],
    ]) {
      g.setAttribute(key, new T.Float32BufferAttribute(arr, size))
    }
    g.setIndex(this.indices)
    g.computeBoundingSphere()
    return g
  }
  mesh(mat) {
    return new T.Mesh(this.geo(), mat)
  }
}
// Compute diffuse light once per vertex. Faces remain flat and fine detail
// remains stable during a turn, even on mobile software renderers.
const vertex = `
 attribute vec3 tint;
 attribute vec2 dataFx;
 varying vec3 vColor;
 varying vec3 vP;
 #ifdef DOLL
 uniform mat4 joints[14];
 #endif
 uniform float flash;
 void main(){
   vec4 p=vec4(position,1.);
   vec3 n=normal;
   #ifdef DOLL
      mat4 skin=joints[int(dataFx.x+.5)];
      p=skin*p; n=mat3(skin)*n;
   #endif
   vec4 world=modelMatrix*p;
   vP=world.xyz;
   n=normalize(mat3(modelMatrix)*n);
   vec3 L=vec3(8.,7.,-6.)-vP;
   float fall=1./(1.+.0045*dot(L,L));
   float sun=max(0.,dot(n,normalize(L)));
   float blue=max(0.,dot(n,normalize(vec3(-9.,7.,-11.)-vP)));
   float side=max(0.,dot(n,vec3(-.393,.6,.697)));
   vec3 amb=vec3(.525,.505,.58)+n.y*vec3(.17,.16,.145);
   vec3 lit=amb+vec3(.67,.46,.24)*sun*(.26+fall)+vec3(.14,.29,.57)*blue+vec3(.325,.23,.225)*side;
   lit*=.73+.27*smoothstep(-.1,.55,vP.y);
   #ifdef DOLL
    lit+=vec3(.106,.10,.112);
   #endif
   vec3 base=tint*lit;
   base-=.62*max(base-vec3(.82),vec3(0.));
   vec3 eye=normalize(cameraPosition-vP);
   float rim=1.-abs(clamp(dot(eye,n),-1.,1.));
   vec3 col=mix(base+rim*rim*rim*(vec3(.145,.093,.057)*sun+vec3(.039,.09,.165)*blue),tint,dataFx.y);
   col+=flash*vec3(.98,.71,.33);
   float fog=smoothstep(9.,35.,distance(cameraPosition,vP));
   vColor=mix(col,vec3(.165,.205,.36),fog*.5*(1.-dataFx.y*.7));
   gl_Position=projectionMatrix*viewMatrix*world;
 }`
const fragment = `
 uniform float opacity;
 varying vec3 vColor;
 varying vec3 vP;
 #ifdef DOLL
 uniform float shown;
 #endif
 void main(){
   #ifdef DOLL
     if(shown<.995){
       vec2 pixel=floor(gl_FragCoord.xy);
       if(fract(52.982*fract(dot(pixel,vec2(.06711,.00583))))>shown)discard;
     }
   #endif
   vec3 cell=floor(vP*25.);
   float grain=fract(52.982*fract(dot(cell,vec3(.06711,.00583,.0282))));
   gl_FragColor=vec4(vColor*(.98+grain*.04),opacity);
 }`
export function woodMaterial(joints = null) {
  return new T.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    defines: joints ? { DOLL: 1 } : {},
    side: T.FrontSide,
    uniforms: { opacity: { value: 1 }, joints: { value: joints }, flash: { value: 0 }, shown: { value: 1 } },
  })
}
