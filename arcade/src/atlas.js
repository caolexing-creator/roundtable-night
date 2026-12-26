// 圆桌密令 • published 3D atlas (c839f6c). Generated via tools/hall.mjs.
import {
  Vector3 as q,
  Color as je,
  BoxGeometry as ho,
  IcosahedronGeometry as qm,
  Matrix4 as Ft,
  Quaternion as yr,
  Euler as kr,
  MeshLambertMaterial as po,
  DoubleSide as ui,
  MeshBasicMaterial as hn,
  ShaderMaterial as Mi,
  Vector2 as ut,
  Mesh as Ot,
  PlaneGeometry as Mr,
  CylinderGeometry as ud,
  BufferGeometry as ri,
  Float32BufferAttribute as Vt,
  Group as Za,
  SRGBColorSpace as ci,
  Vector4 as Ct,
  DataTexture as Gm,
  LinearFilter as or,
  Sprite as Vm,
  SpriteMaterial as ld,
  AdditiveBlending as Dr,
  NormalBlending as Pr,
  SphereGeometry as Vl,
  BackSide as bi,
  DirectionalLight as as,
  HemisphereLight as $l,
  OrthographicCamera as zn,
  Scene as ns,
  WebGLRenderer,
  PCFSoftShadowMap,
} from 'three'
import { makeAnimal } from './animal-models.js'
import { towerClock, wakeIsland } from './landmarks.js'
const hi = (i) => ({ model: i })
const tc = (i) => ({
  faces: makeAnimal(i).map((f) => {
    const bone = f.bone?.slice()
    if (bone?.[3] > 5) bone[3] -= 2
    return { ...f, bone }
  }),
})
function _c(canvas, fallback) {
  if (fallback) throw Error('WebGL 2 unavailable')
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  r.shadowMap.enabled = true
  r.shadowMap.type = PCFSoftShadowMap
  r.setClearColor(0x0b1424, 1)
  return [r, (scene, cam) => r.render(scene, cam)]
}
export { Z1 as createAtlas, X1 as atlasScene, Mc as miniature, Sc as layout, Do as timeOfDay }
function s0(e, t, i, r, n, a = 0) {
  if (!e || a >= 0.52) return null
  let s = i < 670,
    o = t / i < 0.815,
    l = i / e.height,
    h = i * e.offset - l * (8.09 * Math.sin(e.pitch) + 2.38 * Math.cos(e.pitch)) - r,
    d = Math.max(0.29, Math.min(o ? 0.548 : 0.654, (h - 5) / (l * 1.72))),
    p = r + Math.max((s ? 7 : 8) + d * l * 0.8, h * (o ? 0.415 : 0.407)),
    x = (o ? (s ? 3.71 : 2.54) : 4.05) + Math.sin(e.angle) * (o ? 1.75 : 3.38),
    v = ((p / i - e.offset) * e.height + (n - e.ty) * Math.cos(e.pitch)) / Math.sin(e.pitch),
    m = Math.cos(e.angle),
    g = Math.sin(e.angle),
    u = e.tx + x * m + v * g,
    y = e.tz - x * g + v * m
  return { x: u, z: Math.min(-8.91, y), r: d, energy: (1 - Math.min(1, a / 0.52)) ** 2 }
}
var o0 = `
  uniform vec4 poolMoon;
  vec3 bay(vec3 main,float wave,float st,float s){
    if(pt.z>-8.35)return main;
    float z=pt.z;
    float stripe=floor(pt.z*25.);
    float xd=floor(pt.x*17.)/17.;
    float grain=hash(vec2(stripe,7.));
    float flake=hash(vec2(floor(xd*2.+wave*.24),stripe));
    float chop=sin(stripe*.63+1.12*time)*.66+sin(stripe*1.09-time*1.5)*.34;
    float sweep=sin(xd*3.2+s+stripe*.135)*.28;
    float silver=smoothstep(.49,1.05,grain*.67+wave*.22+flake*.28+sweep);
    vec3 ocean=vec3(.0034,.014,.034);
    vec3 foamTint=vec3(.025,.081,.132);
    vec3 surface=ocean+foamTint*(.019+.417*silver+.052*(wave+.8));
    float along=abs(pt.z+12.);
    surface+=vec3(.006,.012,.031)*exp(-.14*along);
    // Short streaks of reflected light, well below the foreground lamps.
    float ripple=fract(.248*pt.x+.072*chop);
    surface+=vec3(.128,.069,.018)*smoothstep(.84,1.,ripple)*silver*exp(-.13*along);
    if(poolMoon.w>.001){
      float tear=(.039+.109*grain)*chop+.024*wave;
      vec2 m=vec2(xd-poolMoon.x+tear,(z-poolMoon.y)*.81+.017*chop)/poolMoon.z;
      float d=length(m);
      float disc=(1.-smoothstep(.87,1.018,d));
      float crack=smoothstep(.52,.98,grain*.63+.44*flake+.19*chop);
      float density=(.84-.54*crack)*(.946+.07*wave);
      float glow=exp(-1.62*d);
      vec3 color=mix(vec3(.30,.599,.638),vec3(.72,.86,.62),clamp(.55-.38*m.y+grain*.18,.0,1.));
      float tail=exp(-abs(m.x+.28*chop)*1.13)*exp(-abs(m.y)*.414);
      float streak=tail*smoothstep(.61,1.02,grain+.33*chop)*smoothstep(.39,1.12,m.y);
      surface+=color*(.158*glow+.71*streak+disc*density)*.564*poolMoon.w;
    }
    surface+=foamTint*flash*.41;
    return mix(main,surface,smoothstep(8.35,9.60,-z));
  }`
var dt = 2 * Math.PI,
  Qe = 1,
  B = 2,
  vo = 3,
  Jt = 4,
  Xl = 5,
  jl = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  qM = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  md = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  gd = (e) => {
    let t = Math.hypot(...e)
    return t < 1e-7 ? null : e.map((i) => i / t)
  },
  l0 = (e) => [0, 1, 2].map((t) => e.reduce((i, r) => i + r[t], 0) / e.length),
  c0 = (e, t, i, r, n, a) =>
    Array.from({ length: n }, (s, o) => {
      let l = (o * dt) / n + a
      return [e + Math.cos(l) * r, t, i + Math.sin(l) * r]
    }),
  ql = (e, t, i, r, n) => [
    [e - r / 2, t, i - n / 2],
    [e + r / 2, t, i - n / 2],
    [e + r / 2, t, i + n / 2],
    [e - r / 2, t, i + n / 2],
  ],
  XM = (e) => [(e >> 16) & 255, (e >> 8) & 255, e & 255]
function On(e) {
  let t = e >>> 0
  return () => ((t = (Math.imul(1664525, t) + 1013904223) >>> 0), t / 4294967296)
}
function ls(e, t) {
  let i = [],
    r = [],
    n = [],
    a = [],
    s = [0, 0, 0, 0],
    o = null,
    l = ([b, w, E]) => {
      let [S, T, C, R] = s,
        A = Math.cos(R),
        L = Math.sin(R)
      return [S + b * A - E * L, T + w, C + b * L + E * A]
    },
    c = (b, w, E, S, T) => {
      let C = s
      ;((s = [...l([b, w, E]), S + C[3]]), T(), (s = C))
    }
  function h(b, w, E, S, T) {
    let C = o
    ;((o = [...l([w, E, S]), b]), T(), (o = C))
  }
  function d(b, w, E = 0, S = null) {
    let T = b.map(l),
      C = l0(T),
      R = gd(md(jl(T[1], T[0]), jl(T[2], T[0])))
    R &&
      (S && qM(R, jl(C, l(S))) < 0 && (T.reverse(), (R = R.map((A) => -A))),
      i.push({ vertices: T, normal: R, center: C, rgb: XM(w), material: E, double: !S, bone: o }))
  }
  function p(b, w, E, S = 0, T = E) {
    let C = l0(b.concat(w)),
      R = b.length
    ;(R > 2 && d(b, E, S, C), w.length > 2 && d(w, T, S, C))
    for (let A = 0; A < R; A++) {
      let L = (A + 1) % R,
        D = w.length === 1 ? [b[A], b[L], w[0]] : [b[A], b[L], w[L], w[A]]
      d(D, E, S, C)
    }
  }
  function x(b, w, E, S, T, C, R, A = 0, L = R) {
    p(ql(b, w, E, S, C), ql(b, w + T, E, S, C), R, A, L)
  }
  function v(b, w, E, S, T, C, R, A, L, D = 0) {
    p(ql(b, w, E, S, C), R && A ? ql(b, w + T, E, R, A) : [[b, w + T, E]], L, D)
  }
  function m(b, w, E, S, T, C, R = 12, A = S, L = 0, D = C, k = 0) {
    p(c0(b, w, E, S, R, k), A > 0 ? c0(b, w + T, E, A, R, k) : [[b, w + T, E]], C, L, D)
  }
  function g(b, w, E, S, T = 5, C = 0) {
    let R = gd(jl(w, b))
    if (!R) return
    let A = gd(md(R, Math.abs(R[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0])),
      L = md(R, A),
      D = [b, w].map((k) =>
        Array.from({ length: T }, (O, I) => {
          let F = (I * dt) / T
          return k.map((V, G) => V + E * (Math.cos(F) * A[G] + Math.sin(F) * L[G]))
        }),
      )
    p(D[0], D[1], S, C)
  }
  function u(b, w, E, S, T, C, R = Qe) {
    d(
      [
        [b - S / 2, w, E],
        [b + S / 2, w, E],
        [b + S / 2, w + T, E],
        [b - S / 2, w + T, E],
      ],
      C,
      R,
    )
  }
  function y(b, w, E, S, T, C = 0.7) {
    r.push({ at: l([b, w, E]), r: S, color: T, strength: C })
  }
  function f(b, w, E, S, T) {
    n.push({ at: l([b, w, E]), length: S, color: T })
  }
  function _(b, w, E, S, T = {}) {
    a.push({ type: b, at: l([w, E, S]), ...T })
  }
  function M(b, w, E, S, T, C, R = la) {
    let A = Math.cos(T + s[3]),
      L = Math.sin(T + s[3]),
      D = l([w, E, S]),
      k = ([I, F, V]) => [I * A - V * L, F, I * L + V * A],
      O = (I) => k(I).map((F, V) => D[V] + C * F)
    for (let I of b.faces) {
      let F = I.vertices.map((G) => O(os(G, I.bone, R))),
        V = k(os(I.normal, I.bone, R, true))
      i.push({ ...I, vertices: F, normal: V, center: O(os(I.center, I.bone, R)), bone: null })
    }
    for (let I of b.glows) r.push({ ...I, at: O(I.at), r: I.r * C })
    for (let I of b.flags) n.push({ ...I, at: O(I.at), length: I.length * C })
  }
  return (
    t({
      at: c,
      joint: h,
      place: M,
      face: d,
      loft: p,
      drum: m,
      box: x,
      roof: v,
      beam: g,
      pane: u,
      glow: y,
      flag: f,
      accent: _,
    }),
    { id: e, faces: i, glows: r, flags: n, accents: a }
  )
}
var la = Object.freeze([0, 0, 0, 0])
function os(e, t, i, r = false) {
  if (t && t[3] === 5) return r || !i[3] ? e : [e[0], e[1] + i[3], e[2]]
  if (!t || !i[t[3] - 1]) return e
  let n = i[t[3] - 1],
    a = Math.cos(n),
    s = Math.sin(n),
    o = r ? 0 : t[0],
    l = r ? 0 : t[1],
    c = r ? 0 : t[2],
    h = e[0] - o,
    d = e[1] - l,
    p = e[2] - c
  return t[3] === 1
    ? [o + h * a - p * s, e[1], c + h * s + p * a]
    : [o + h * a - d * s, l + h * s + d * a, e[2]]
}
var Rt = Math.PI,
  Lt = 2 * Rt,
  Et = (e = 0, t = 0, i = 0) => new q(e, t, i),
  Gt = (e, t = 0, i = 1) => Math.min(i, Math.max(t, e)),
  ct = (e, t, i) => e + (t - e) * i
function ze(e) {
  return ((e = Gt(e)), e * e * (3 - 2 * e))
}
function ni(e) {
  let t = e
  return () => ((t = (Math.imul(t, 1664525) + 1013904223) >>> 0), t / 4294967296)
}
function kt(e, t) {
  return new je(e).multiplyScalar(t)
}
var y0 = new ho(),
  t4 = new qm(1, 0),
  Sd = /* @__PURE__ */ new Map(),
  b0 = Et(0, 1, 0)
function M0(e, t) {
  return (Sd.has(e) || Sd.set(e, t()), Sd.get(e))
}
var S0 = new Ft(),
  yo = Et(),
  i4 = Et(),
  ic = new yr(),
  Bn = new je(),
  r4 = new kr(),
  fs = new po({ vertexColors: true, flatShading: true, side: ui })
fs.onBeforeCompile = (e) => {
  ;((e.vertexShader =
    `varying vec3 vPatina;
` +
    e.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
vPatina=position;`,
    )),
    (e.fragmentShader =
      `varying vec3 vPatina;
` +
      e.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `,
      )))
}
var Ad = new hn({ vertexColors: true, side: ui })
function Hn(e) {
  if (!e.isMesh || e.material.map || e.material.isShaderMaterial) return
  let t = e.material
  ;((t === fs || t === Ad) &&
    ((e.material = t.clone()), (e.material.onBeforeCompile = t.onBeforeCompile), (t = e.material)),
    (e.userData.beamBlocker = true),
    (e.renderOrder = 3),
    (t.transparent = true),
    (t.blending = 0),
    (t.depthTest = t.depthWrite = t.forceSinglePass = true))
}
function rc(e, t, i, r = 0.84) {
  let n = new Mi({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: ui,
    uniforms: {
      power: { value: i },
      radii: { value: new ut(e, t) },
      fadeStart: { value: r },
      direct: { value: 0 },
    },
    vertexShader: `uniform vec2 radii;varying vec3 span;
    void main(){
      vec4 centre=modelViewMatrix*vec4(0.,position.y,0.,1.);
      vec4 ray=modelViewMatrix[1];
      vec2 axis=ray.xy*(projectionMatrix*centre).w-centre.xy*(projectionMatrix*ray).w;
      vec2 side=vec2(-axis.y,axis.x)/max(.0001,length(axis));
      float along=.5-position.y;
      float r=mix(radii.x,radii.y,along)*length(modelViewMatrix[0].xyz);
      span=vec3(along,position.x*r,r);
      centre.xy+=side*span.y;
      gl_Position=projectionMatrix*centre;
    }`,
    fragmentShader: `uniform float power,fadeStart,direct;varying vec3 span;
    void main(){
      float x=abs(span.y)/max(span.z,.0001);
      float t=span.x;
      float fog=(.44+.56*(1.-t)*(1.-t))*(1.-smoothstep(fadeStart,1.,t));
      float a=power*fog*(1.-smoothstep(.50,1.,x));
      gl_FragColor=mix(vec4(1.,.717,.36,a*(.20+.56*a)),vec4(1.,.87,.627,a),direct);
    }`,
  })
  n.forceSinglePass = true
  let a = new Ot(new Mr(2, 1), n)
  return (
    (a.userData.harbour = true),
    (a.renderOrder = 6),
    (a.onBeforeRender = (s) => {
      n.uniforms.direct.value = s.getRenderTarget() ? 0 : 1
    }),
    a
  )
}
function mt(e) {
  let t = [[], []],
    i = [[], []]
  function r(p, x, v, m, g, u, y) {
    ;(t[p].push(x, v, m), i[p].push(g, u, y))
  }
  function n(p, x, v, m, g, u, y, f, _ = 0, M = false) {
    let b = +!!M,
      w = p.attributes.position,
      E = p.index,
      S = E ? E.count : w.count
    ;(typeof _ == 'number'
      ? ic.setFromAxisAngle(b0, _)
      : _?.isQuaternion
        ? ic.copy(_)
        : ic.setFromEuler(r4.set(..._)),
      S0.compose(yo.set(x, v, m), ic, i4.set(g, u, y)),
      Bn.set(f))
    for (let T = 0; T < S; T++)
      (yo.fromBufferAttribute(w, E ? E.getX(T) : T).applyMatrix4(S0),
        r(b, yo.x, yo.y, yo.z, Bn.r, Bn.g, Bn.b))
  }
  function a(p, x, v = false) {
    Bn.set(x)
    for (let m = 2; m < p.length; m++) for (let g of [p[0], p[m - 1], p[m]]) r(+v, ...g, Bn.r, Bn.g, Bn.b)
  }
  function s(p, x, v, m, g, u, y, f = 0, _ = false) {
    n(y0, p, x + g * 0.5, v, m, g, u, y, f, _)
  }
  function o(p, x, v, m, g, u, y = 12, f = m, _ = false, M = 0) {
    let b = f / m,
      w = M0('d' + y + '_' + b, () => new ud(b, 1, 1, y))
    n(w, p, x + g / 2, v, m, g, m, u, M, _)
  }
  function l(p, x, v, m, g, u, y, f = 0) {
    n(t4, p, x, v, m, g, u, y, [0.13 + Math.sin(f * 2) * 0.32, f, 0.14])
  }
  function c(p, x, v, m, g = false, u = false) {
    let y = Et(...p),
      f = Et(...x),
      _ = f.clone().sub(y),
      M = _.length()
    if (M < 1e-4) return
    let b = y.lerp(f, 0.5),
      w = new yr().setFromUnitVectors(b0, _.normalize()),
      E = u ? y0 : M0('beam', () => new ud(1, 1, 1, 6))
    n(E, b.x, b.y, b.z, v, M, v, m, w, g)
  }
  function h(p, x, v, m, g, u, y, f, _, M = 0) {
    let b = Math.sin(M),
      w = Math.cos(M)
    function E(C, R, A) {
      return [
        [-C, -R],
        [C, -R],
        [C, R],
        [-C, R],
      ].map(([L, D]) => [p + 0.5 * (L * w + D * b), A, v + 0.5 * (D * w - L * b)])
    }
    let S = E(m, u, x),
      T = E(y, f, x + g)
    for (let C = 0; C < 4; C++) {
      let R = (C + 1) % 4
      a([S[R], S[C], T[C], T[R]], _)
    }
    a(T.slice().reverse(), _)
  }
  function d(p = true) {
    for (let x = 0; x < 2; x++) {
      if (!t[x].length) continue
      let v = new ri()
      ;(v.setAttribute('position', new Vt(t[x], 3)),
        v.setAttribute('color', new Vt(i[x], 3)),
        v.computeVertexNormals())
      let m = new Ot(v, x ? Ad : fs)
      ;((m.castShadow = p && x === 0), (m.receiveShadow = x === 0), e.add(m), (t[x].length = i[x].length = 0))
    }
  }
  return { block: s, drum: o, beam: c, roof: h, stone: l, tri: a, geom: n, flush: d }
}
function et(e, t = 0, i = 0, r = 0) {
  let n = new Za()
  return (e.add(n), n.position.set(t, i, r), n)
}
var wd = /* @__PURE__ */ new Map()
function nc(e, t, i = 1, r = false) {
  let n = hi(t).model,
    a = et(e),
    s = et(a),
    o = 558e-5
  if (!wd.has(n)) {
    let x = Array.from({ length: 6 }, () => ({ p: [], colors: [], origin: null }))
    for (let v of tc(n).faces) {
      if (v.center[1] < -78) continue
      let m = v.bone?.[3] || (v.center[1] < -36 ? (v.center[0] < 0 ? 4 : 5) : 0),
        g = x[m]
      g.origin || (g.origin = v.bone?.slice(0, 3) || (m >= 4 ? [m === 4 ? -23 : 23, -27, 0] : [0, 0, 0]))
      let u = new je().setRGB(...v.rgb.map((y) => y / 255), ci).multiplyScalar(1.2)
      for (let y = 2; y < v.vertices.length; y++)
        for (let f of [v.vertices[0], v.vertices[y - 1], v.vertices[y]])
          (g.p.push(...f.map((_, M) => (_ - g.origin[M]) * o)), g.colors.push(u.r, u.g, u.b))
    }
    wd.set(
      n,
      x.map((v) => {
        let m = new ri()
        return (
          m.setAttribute('position', new Vt(v.p, 3)),
          m.setAttribute('color', new Vt(v.colors, 3)),
          m.computeVertexNormals(),
          (m.userData.player = true),
          { g: m, origin: (v.origin || [0, 0, 0]).map((g) => g * o) }
        )
      }),
    )
  }
  let l = fs.clone(),
    c = { value: 1 },
    h = { value: r ? 1 : 0 },
    d = new Ct(0, 1, 0, 0)
  ;((l.userData.keyLight = d),
    (l.onBeforeCompile = (x) => {
      ;(fs.onBeforeCompile(x),
        (x.uniforms.matte = c),
        (x.uniforms.harbourRim = h),
        (x.uniforms.pawnLight = { value: d }),
        (x.fragmentShader =
          `uniform vec4 pawnLight; uniform float harbourRim;
` +
          x.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      // Light only facets facing the glass. Preserve the colour of the
      // costume and leave the opposite face in shadow.
      vec3 towardLamp=mat3(viewMatrix)*pawnLight.xyz;
      float incident=max(0.,dot(normal,towardLamp));
      float reflected=.026*shade+.054*edge*edge;
      outgoingLight+=pawnLight.w*vec3(1.,.695,.31)*(incident*(.084+diffuseColor.rgb*.53+edge*.10)+reflected);
      #include <opaque_fragment>`,
          )),
        (x.fragmentShader =
          `uniform float matte;
` +
          x.fragmentShader.replace(
            '#include <dithering_fragment>',
            `
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`,
          )))
    }))
  let p = wd.get(n).map(({ g: x, origin: v }) => {
    let m = new Ot(x, l)
    return (
      m.position.set(...v),
      (m.position.y += 0.432),
      (m.castShadow = m.receiveShadow = true),
      s.add(m),
      m
    )
  })
  return (
    a.scale.setScalar(i),
    (l.userData.matte = c),
    {
      root: a,
      body: s,
      fade: (x) => {
        c.value = x
      },
      head: p[1],
      left: p[2],
      right: p[3],
      footA: p[4],
      footB: p[5],
    }
  )
}
function Ed(e = false) {
  let t = new Uint8Array(65536),
    i = e
      ? [
          [0, 1],
          [0.48, 0.84],
          [0.86, 0.26],
          [1, 0],
        ]
      : [
          [0, 1],
          [0.13, 0.76],
          [0.38, 0.21],
          [0.74, 0.043],
          [1, 0],
        ]
  for (let n = 0; n < 128; n++)
    for (let a = 0; a < 128; a++) {
      let s = Math.min(1, Math.hypot(a - 63.5, n - 63.5) / 64),
        o = (a + 128 * n) * 4,
        l = Math.max(
          1,
          i.findIndex((d) => d[0] >= s),
        ),
        c = i[l - 1],
        h = i[l]
      ;((t[o] = t[o + 1] = t[o + 2] = 255),
        (t[o + 3] = Math.round(255 * ct(c[1], h[1], (s - c[0]) / (h[0] - c[0])))))
    }
  let r = new Gm(t, 128, 128)
  return ((r.magFilter = r.minFilter = or), (r.needsUpdate = true), r)
}
var ds,
  Td,
  w0 = new Mr()
function Xt(e, t, i, r, n, a, s = 0.6) {
  ds || (ds = Ed())
  let o = new Vm(
    new ld({ map: ds, color: a, transparent: true, blending: Dr, depthWrite: false, opacity: s, fog: false }),
  )
  return (o.position.set(t, i, r), o.scale.set(n, n, 1), e.add(o), o)
}
function ai(e, t, i, r, n, a, s, o = 0.54, l = false) {
  ;(ds || (ds = Ed()), Td || (Td = Ed(true)))
  let c = new hn({
      map: l ? Td : ds,
      color: s,
      transparent: true,
      blending: l ? Pr : Dr,
      depthWrite: false,
      opacity: o,
    }),
    h = new Ot(w0, c)
  return ((h.rotation.x = -Rt / 2), h.scale.set(n, a, 1), h.position.set(t, i, r), e.add(h), h)
}
function Vn(e, t, i, r, n, a = 0.6, s = 16761968, o = true, l = false) {
  let c = a
  ;(o &&
    (t.drum(i, r, n, 0.18 * c, 0.18 * c, 3747640, 6, 0.13 * c),
    t.drum(i, r + 0.16 * c, n, 0.064 * c, 1.16 * c, 4665913, 6),
    (r += c * 1.27)),
    t.block(i, r, n, c * 0.3, 0.09 * c, c * 0.3, 4992032),
    t.block(i, r + 0.09 * c, n, c * 0.22, 0.36 * c, c * 0.22, s, 0, true))
  for (let d of [-1, 1])
    t.block(i + 0.12 * c * d, r + 0.04 * c, n + 0.09 * c, 0.025 * c, 0.41 * c, 0.03 * c, 6829354)
  return (
    t.roof(i, r + 0.45 * c, n, 0.39 * c, 0.18 * c, 0.39 * c, 0.09 * c, 0.09 * c, 11037490),
    t.drum(i, r + 0.59 * c, n, 0.031 * c, 0.09 * c, 16760158, 6),
    Xt(e, i, r + (l ? 0.27 : 0.24) * c, n + (l ? 0 : 0.14 * c), 2.3 * c, s, 0.84)
  )
}
function ps(e, t, i, r, n = -0.63, a = -11, s = false, o = false) {
  let l = o,
    c = l ? 125 : 70,
    h = new Mr(110, c, 8, 14)
  h.rotateX(-Rt * 0.5)
  let d = {
      time: { value: 0 },
      storm: { value: s ? 1 : 0 },
      deep: { value: l ? 1 : 0 },
      poolMoon: { value: new Ct() },
      flash: { value: 0 },
      dark: { value: new je(t) },
      foam: { value: new je(i) },
      spec: { value: new je(r) },
    },
    p = new Mi({
      transparent: true,
      depthWrite: true,
      uniforms: d,
      vertexShader: `
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,
      fragmentShader: `
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${o0}
    void main(){
      vec2 q=floor(pt.xz*vec2(8.,25.))/vec2(8.,25.);
      float s=time*.52;
      float wave=sin(q.x*1.7+sin(q.y*5.1-s))*.5+sin(q.y*9.-s*2.+sin(q.x*.93+s))*.35+sin(q.x*3.7+q.y*2.+s)*.12;
      float st=hash(vec2(floor(q.x*1.25+wave*.6),floor(q.y*19.)));
      float k=smoothstep(.6,1.,wave+st*.37);
      float bands=step(.78,st)*step(.35,wave);
      float d=abs(q.x+1.19+sin(q.y*2.68-s)*.39);
      float l=exp(-d*.74)*max(0.,wave*.82+st*.48-.26)*.81;
      vec3 rgb=mix(dark,foam,.10+.29*k+.13*wave)+foam*bands*.46+spec*floor(l*7.)/8.;
      if(storm>.5){
        vec2 loc=pt.xz*vec2(.91,.95);
        vec2 cell=floor(loc),dv=fract(loc)-.5;
        float seed=hash(cell);
        float age=fract(time*.98+seed*9.);
        float ring=length(dv+vec2(seed-.5,hash(cell+3.)-.5)*.31);
        float rip=(1.-smoothstep(.007,.021,abs(ring-age*.291)))*(1.-age);
        rgb+=vec3(.065,.122,.18)*rip*(.34+k);
        rgb+=vec3(.08,.147,.298)*flash*(.36+k*.67);
        rgb+=vec3(.022,.057,.089)*exp(-abs(q.x-.87)*.94)*bands;
      }
      if(deep>.5)rgb=bay(rgb,wave,st,s);
      gl_FragColor=vec4(rgb,deep>.5?1.:smoothstep(-9.6,-4.7,pt.z));
      #include <colorspace_fragment>
    }
  `,
    }),
    x = new Ot(h, p)
  return (
    x.position.set(0, n, l ? -4.2 : a + 35),
    (x.renderOrder = -1),
    e.add(x),
    (v, m = 0, g = null) => {
      ;((d.time.value = v), (d.flash.value = m))
      let u = l && g ? s0(g.eye, g.w, g.h, g.header, n, g.shot) : null
      d.poolMoon.value.set(u?.x || 0, u?.z || 0, u?.r || 1, u?.energy || 0)
    }
  )
}
function bo(e, t, i, r, n, a = 0.9, s = 0.42, o = 1) {
  let l = new Mr(a, s, 9, 3)
  l.translate(a * 0.5, -s * 0.5, 0)
  let c = new Ot(l, new po({ color: n, side: ui }))
  ;(e.add(c), c.position.set(t, i, r), (c.scale.x = o))
  let h = l.attributes.position,
    d = h.array.slice()
  return (p) => {
    for (let x = 0; x < h.count; x++) {
      let v = d[x * 3],
        m = v / a
      ;(h.setY(x, d[x * 3 + 1] + m * 0.063 * Math.sin(4 * m + p * 1.85)),
        h.setZ(x, 0.128 * m * Math.cos(6 * m + p * 2.32 + v + r)))
    }
    h.needsUpdate = true
  }
}
function ms(e, t, i, r, n, a, s, o, l = 15) {
  for (let c = 0; c < l; c++) {
    let h = (c * Rt) / l,
      d = ((c + 1) * Rt) / l,
      p = (g, u, y) => [t + Math.cos(g) * u, i + Math.sin(g) * u, r + (y * s) / 2],
      x = p(d, n + a, 1),
      v = p(h, n + a, 1),
      m = kt(o, 0.84 + ((c * 17) % 5) * 0.047)
    ;(e.tri([p(h, n, 1), v, x, p(d, n, 1)], m),
      e.tri([p(h, n, -1), p(h, n, 1), p(d, n, 1), p(d, n, -1)], m),
      e.tri([v, p(h, n + a, -1), p(d, n + a, -1), x], m))
  }
}
function gs(e) {
  ;(e.traverse((t) => {
    ;(!t.isMesh && !t.isSprite && !t.isLineSegments) ||
      (!t.isSprite && t.geometry !== w0 && !t.geometry.userData.player && t.geometry.dispose(),
      t.material !== fs && t.material !== Ad && t.material.dispose())
  }),
    e.removeFromParent())
}
function Pd(e, t = false) {
  if ((t && (e *= 1.45), e < 0 || e >= 1.39)) return null
  let i = ze(e / 0.296) * (1 - ze((e - 0.924) / 0.466)),
    r = ze((e - 0.101) / 0.307) * (1 - ze((e - 0.804) / 0.391)),
    n = ze((e - 0.301) / 0.59) * Math.PI * (t ? 2 : 2.8)
  return {
    look: i,
    arm: r,
    bend: r * ((t ? 2.1 : 2.261) + 0.238 * Math.sin(n - 0.66)),
    nod: i * (0.049 * Math.sin((e - 0.095) * 6.4)),
    turn: r * (0.29 + 0.113 * Math.cos(n)),
  }
}
function Dd(e, t, i, r = 1) {
  let n = i.arm * r
  ;((e.rotation.z = e.rotation.z * (1 - n) + t * i.bend * r),
    (e.rotation.y = -t * i.turn * r),
    (e.rotation.x = ct(e.rotation.x, 0.073, n)))
}
function uc(e = /* @__PURE__ */ new Date()) {
  let t = e.getHours() + (e.getMinutes() + e.getSeconds() / 60) / 60,
    i = ((t - 12.5) * Math.PI) / 12,
    r = (o) => ((o = Math.min(1, Math.max(0, o))), o * o * (3 - 2 * o)),
    n = r((t - 4.9) / 1.95) * r((20 - t) / 1.85),
    a = Math.max(0, Math.cos(i * 0.825)),
    s = n * r((a - 0.53) / 0.39)
  return { x: Math.sin(i - 0.565), altitude: a, day: n, warmth: (1 - s) * n, white: s }
}
var bc = 10380867,
  hr = 15841890,
  Di = 16767627,
  Ao = 1842476,
  Wi = 16764530,
  ma = 8384228,
  yc = 16734012,
  V4 = {
    avalon: {
      rock: 5588545,
      stone: 15055475,
      base: 3616836,
      edge: 16300370,
      water: 4032143,
      bright: 16767866,
    },
    undercover: {
      rock: 2114635,
      stone: 7391930,
      base: 1125434,
      edge: 14791533,
      water: 1402741,
      bright: 9764850,
    },
    cipher: {
      rock: 2434619,
      stone: 13396818,
      base: 2236727,
      edge: 13533271,
      water: 3159628,
      bright: 16740430,
    },
  },
  Gn = {
    avalon: {
      title: '日蚀王庭',
      name: '阿瓦隆',
      yaw: -0.42,
      pitch: 0.4,
      sky: '#ffb44b',
      light: '#ffdc85',
      dark: '#54251b',
    },
    undercover: {
      title: '假面之夜',
      name: '谁是卧底',
      yaw: -0.35,
      pitch: 0.37,
      sky: '#46dfd3',
      light: '#b2fff5',
      dark: '#0a464e',
    },
    cipher: {
      title: '雾港警署',
      name: '无间风云',
      yaw: 0.38,
      pitch: 0.38,
      sky: '#ff5049',
      light: '#ffd7a2',
      dark: '#641525',
    },
  }
function G4(e, t) {
  let { drum: i, at: r, box: n } = e,
    a = V4[t]
  ;(i(0, -57, 0, 123, 13, bc, 24, 153, B),
    i(0, -44, 0, 156, 7, a.base, 24, 158),
    i(0, -37, 0, 160, 4, hr, 32, 171, B),
    i(0, -33, 0, 171, 20, a.base, 32, 187),
    i(0, -16, 0, 185, 4, a.edge, 32, 190, B),
    i(0, -12, 0, 189, 10, Ao, 40, 189),
    i(0, -3, 0, 190, 3, Di, 48, 188, B),
    i(0, 0, 0, 184, 1, a.water, 48, 184, vo))
  let s = On(208),
    o = {
      avalon: [8436653, 2910580, 3571856, 16109193],
      undercover: [3185049, 1261399, 1997184, 16502149],
      cipher: [6699077, 1910585, 8533048, 16747097],
    }[t]
  for (let l = 0; l < 320; l++) {
    let c = s() * dt,
      h = 60 + s() * 112,
      d = Math.cos(c) * h,
      p = Math.sin(c) * h,
      x = 2 + s() * 14,
      v = 0.5 + s() * 1.6,
      m = o[l % 13 === 0 ? 3 : l % 3]
    e.face(
      [
        [d - x, 1.2, p],
        [d, 1.2, p + v],
        [d + x, 1.2, p],
        [d, 1.2, p - v],
      ],
      m,
      l % 13 === 0 ? Qe : 0,
    )
  }
  for (let l = 0; l < 36; l++)
    r(0, 0, 0, (dt * l) / 36, () => {
      let c = l % 3 === 0
      ;(n(0, c ? -11 : -9, 189, c ? 5 : 2, c ? 7 : 3, 2, c ? a.bright : a.edge, c ? Qe : B),
        c && n(0, -29, 180, 17, 8, 3, a.edge, B))
    })
}
function ys(e, t, i, r, n, a = 3233600) {
  let { drum: s } = e
  s(t, i, r, n * 0.05, n * 0.45, 5718832, 5)
  for (let o = 0; o < 3; o++)
    s(t, i + n * (0.18 + o * 0.2), r, n * (0.23 - o * 0.035), n * 0.42, o === 2 ? a + 791046 : a, 7, 0)
}
function mn(e, t, i, r, n = 1, a = Wi) {
  let { drum: s, glow: o } = e
  ;(s(t, i, r, 3 * n, 20 * n, bc, 6, 1.4 * n, B),
    s(t, i + 18 * n, r, 3 * n, 8 * n, a, 6, 4 * n, Qe),
    s(t, i + 26 * n, r, 5 * n, 5 * n, hr, 6, 0, B),
    o(t, i + 22 * n, r, 24 * n, a, 0.77))
}
function Eo(e, t, i, r, n, a, s, o, l = false) {
  for (let c = 0; c < n; c++)
    e.at(0, 0, 0, (dt * c) / n, () => {
      ;(e.pane(0, t, i, a + 3, s + 2, Ao, 0),
        e.pane(0, t + 1, i + 0.6, a, s, o),
        l &&
          e.face(
            [
              [-a / 2, t + s, i + 0.6],
              [a / 2, t + s, i + 0.6],
              [0, t + s + 6, i + 0.6],
            ],
            o,
            Qe,
          ),
        c % 2 === 0 && e.glow(0, t + s * 0.5, r, a * 2.3, o, 0.42))
    })
}
function $4(e, t) {
  let { at: i, drum: r, box: n, glow: a, beam: s, flag: o, accent: l } = e,
    c = On(781),
    h = 3360090,
    d = 14069369,
    p = 15648130
  r(0, 1, -13, 127, 43, 6837579, 14, 114, 0, 9275991)
  for (let v = 0; v < 18; v++) {
    let m = (v * dt) / 18,
      g = 112 + c() * 19,
      u = 15 + c() * 28,
      y = Math.cos(m) * g,
      f = Math.sin(m) * g - 13
    ;(f > 58 && Math.abs(y) < 42) ||
      (r(y, 1, f, 24 + c() * 10, u, c() > 0.4 ? 10188628 : 7561547, 6, 18 + c() * 11, 0, 8881736, m),
      v % 3 !== 1 && ys(e, y, u, f, 27 + c() * 24))
  }
  ;(r(0, 42, -14, 108, 5, p, 12, 106, B), r(0, 47, -14, 100, 4, 8546379, 12, 99, 0, 13738352))
  function x(v, m, g, u, y, f, _ = Wi, M = false) {
    i(v, g, m, 0, () => {
      let b = u >= 20 ? 10 : 8
      ;(r(0, 0, 0, u + 4, 7, bc, b, u + 2, B),
        r(0, 7, 0, u, y - 7, d, b, u * 0.88),
        r(0, y - 8, 0, u, 4, Di, b, u, B),
        r(0, y - 4, 0, u, 5, 6638404, b, u + 3),
        r(0, y, 0, u + 4, 4, p, b, u + 3, B),
        Eo(e, y - 27, u * 0.93, u, b, u * 0.19, 12, _, true),
        y > 80 &&
          (r(0, y - 50, 0, u, 3, hr, b, u, B), Eo(e, y - 81, u * 0.94, u, b, u * 0.17, 17, 16689225, true)),
        r(0, y + 4, 0, u + 6, f * 0.78, h, b, u * 0.21),
        r(0, y + 4 + f * 0.78, 0, u * 0.27, f * 0.22, hr, b, 0, B))
      for (let w = 0; w < b; w += 2) {
        let E = (dt * w) / b
        s([Math.sin(E) * (u + 5), y + 5, Math.cos(E) * (u + 5)], [0, y + f + 5, 0], 0.95, Di, 3, B)
      }
      ;(r(0, y + f + 3, 0, 1.3, M ? 24 : 8, Di, 5, 1, B),
        M ? o(0, y + f + 26, 0, 36, '#c23c28') : a(0, y + f + 11, 0, 8, Di, 0.53))
    })
  }
  ;(r(-7, 50, -34, 56, 56, 9855821, 8, 51),
    r(-7, 106, -34, 54, 6, Di, 8, 55, B),
    x(-7, -34, 109, 30, 75, 59, Wi, true))
  for (let v = 0; v < 10; v++)
    i(-7, 0, -34, (v * dt) / 10, () => {
      ;(n(0, 109, 28, 4, 46, 4, 15122291, B),
        n(0, 51, 54, 6, 58, 6, 14724200),
        e.pane(7, 65, 54, 4, 25, 16767857))
    })
  ;(x(46, -48, 52, 16, 92, 44),
    x(-58, -31, 50, 19, 77, 48),
    x(12, -80, 52, 15, 85, 46),
    x(-87, 10, 42, 14, 53, 36),
    x(76, 16, 47, 20, 63, 54))
  for (let v = -3; v <= 3; v++)
    v &&
      i(0, 0, -11, v * 0.355, () => {
        ;(n(0, 49, 82, 30, 26, 12, d), n(0, 74, 82, 32, 3, 15, hr, B))
        for (let m = -1; m <= 1; m++) n(m * 10, 77, 83, 5, 6, 11, p)
        e.pane(0, 56, 88.4, 4, 12, 16752190)
      })
  for (let v of [-1, 1]) x(25 * v, 61, 49, 14, 45, 31)
  ;(n(0, 50, 55, 29, 40, 17, 10972479),
    n(0, 87, 55, 30, 4, 19, hr, B),
    e.pane(0, 50, 64, 17, 25, 16756032),
    e.face(
      [
        [-8.5, 75, 64],
        [8.5, 75, 64],
        [0, 83, 64],
      ],
      Wi,
      Qe,
    ),
    a(0, 65, 68, 47, 16757572, 0.92),
    t?.gate && t.gate(e))
  for (let v = 0; v < 11; v++) n(0, 42 - v * 3.5, 76 + 8.4 * v, 28, 7, 9, 10519392, 0, 15715205)
  for (let v of [-17, 17])
    if ((s([v, 55, 75], [v, 20, 163], 2.4, hr, 5, B), !t?.gate))
      for (let m = 0; m < 4; m++) mn(e, v, 48 - m * 11, 81 + 25 * m, 0.64)
  for (let [v, m, g] of [
    [-99, 47, 41],
    [85, 57, 42],
    [-58, 62, 50],
    [26, 84, 34],
    [-95, -60, 45],
  ])
    (ys(e, v, 43, m, g), ys(e, v - 12, 44, m + 4, g * 0.7, 4744522))
  for (let v = 0; v < 8; v++) {
    let m = v * 2.41
    r(160 * Math.cos(m), 0.8, 160 * Math.sin(m), 9 + (v % 3), 7, 6447187, 5, 4)
  }
  l('birds', 0, 0, 0, { count: 5 })
}
function W4(e, t) {
  let { at: i, drum: r, box: n, roof: a, beam: s, pane: o, flag: l, glow: c, accent: h } = e,
    d = 15190943,
    p = 3310983,
    x = 9684910,
    v = 1324617
  function m(y, f, _, M, b, w) {
    ;(n(y, f, _, M, b, w, v), n(y, f + b, _, M + 4, 4, w + 5, hr, B, x))
  }
  function g(y, f, _, M) {
    let b = 0
    for (let w = 1; w <= 5; w++) {
      let E = (w * Math.PI) / 10,
        S = M * (Math.sin(E) - Math.sin(b))
      r(y, f + M * Math.sin(b), _, M * Math.cos(b), S, p, 16, w === 5 ? 0 : M * Math.cos(E), Jt)
      for (let T = 0; T < 8; T++) {
        let C = (T * dt) / 8,
          R = (A) => [
            y + (M + 1) * Math.cos(C) * Math.cos(A),
            f + (M + 1) * Math.sin(A),
            _ + (M + 1) * Math.sin(C) * Math.cos(A),
          ]
        s(R(b), R(E), 1.15, Di, 4, B)
      }
      b = E
    }
    ;(r(y, f + M, _, M * 0.22, 4, hr, 10, M * 0.24, B),
      r(y, f + M + 4, _, M * 0.15, 10, ma, 8, M * 0.13, Qe),
      r(y, f + M + 14, _, M * 0.18, 13, Di, 8, 0, B),
      c(y, f + M + 10, _, 22, ma, 0.75))
  }
  function u(y, f, _, M, b, w) {
    for (let E = 0; E <= M; E++) {
      let S = y + b * E
      ;(r(S, f, _, 3, w, d, 8, 2.7),
        n(S, f + w - 6, _, 8, 6, 8, Di, B),
        E < M &&
          (s([S, f + w - 6, _], [S + b * 0.5, f + w + 1, _], 2, d),
          s([S + b * 0.5, f + w + 1, _], [S + b, f + w - 6, _], 2, d),
          o(S + b / 2, f + 4, _ - 5, 7, w * 0.54, Wi),
          c(S + b / 2, f + 11, _, 17, Wi, 0.64)))
    }
    n(y + (M * b) / 2, f + w, _, M * b + 8, 5, 8, d, B)
  }
  ;(m(0, 1, -36, 209, 15, 131),
    m(-74, 1, 11, 88, 9, 74),
    m(93, 1, 5, 58, 9, 61),
    r(8, 20, -42, 64, 65, v, 12, 62),
    r(8, 82, -42, 65, 6, d, 16, 65, B),
    r(8, 88, -42, 58, 29, 6068114, 16, 57),
    i(8, 88, -42, 0, () => Eo(e, 4, 58, 58, 16, 7, 17, ma, true)),
    r(8, 115, -42, 61, 6, Di, 16, 61, B),
    g(8, 121, -42, 57),
    n(2, 19, 6, 118, 46, 54, v),
    n(2, 63, 6, 128, 7, 61, d),
    a(2, 70, 6, 122, 25, 59, 27, 8, p, Jt),
    u(-50, 20, 42, 6, 18, 38))
  for (let y of [-46, 54])
    (r(y, 62, 16, 22, 31, v, 12, 21),
      i(y, 62, 16, 0, () => Eo(e, 7, 22, 22, 8, 5, 15, Wi)),
      r(y, 90, 16, 24, 5, Di, 12, 24, B),
      g(y, 95, 16, 22))
  ;(i(-81, 13, 4, 0, () => {
    n(0, 0, 0, 31, 138, 31, 10450519)
    for (let y of [-15, 15]) for (let f of [-15, 15]) n(y, 0, f, 4, 140, 4, d)
    for (let y = 0; y < 4; y++)
      i(0, 0, 0, (y * dt) / 4, () => {
        for (let f = 0; f < 3; f++) o(0, 35 + 27 * f, 15.7, 5, 12, 3288120, 0)
        o(0, 109, 15.7, 14, 14, ma)
      })
    ;(n(0, 135, 0, 40, 7, 40, Di, B), t?.bell ? t.bell(e) : n(0, 142, 0, 22, 37, 22, Wi, Qe))
    for (let y of [-13, 13]) for (let f of [-13, 13]) n(y, 141, f, 5, 34, 5, d)
    ;(n(0, 174, 0, 38, 6, 38, Di, B),
      a(0, 180, 0, 43, 56, 43, 0, 0, 2653053, Jt),
      s([0, 236, 0], [0, 254, 0], 1.5, Di, 5, B),
      l(0, 253, 0, 27, '#50dfbc'),
      c(0, 156, 0, 54, Wi, 0.86))
  }),
    i(83, 19, -39, 0, () => {
      ;(n(0, 0, 0, 36, 58, 55, v), u(-14, 0, 33, 2, 14, 34), g(0, 58, 0, 27))
    }),
    i(8, 0, -42, Math.PI, () => {
      Eo(e, 33, 63, 64, 16, 7, 27, Wi, true)
      for (let y = 0; y < 16; y++)
        i(0, 0, 0, ((y + 0.5) * dt) / 16, () => {
          ;(n(0, 20, 63, 4, 62, 4, d), n(0, 66, 63, 7, 9, 7, hr, B))
        })
    }))
  for (let y of [-112, -124, -135]) mn(e, -42, 1, y, 0.95, ma)
  for (let y of [-77, -50, 32, 58]) ys(e, y, 9, -99, 31 + Math.abs(y) / 4, 1527372)
  for (let y = -6; y <= 6; y++) {
    let f = 14 + 28 * Math.cos(((y / 6) * Math.PI) / 2),
      _ = y * 15
    ;(n(_, f - 5, 75, 15.5, 6, 28, 7180162, 0, d), y % 3 === 0 && n(_, 1, 75, 11, f - 5, 22, 4681841))
    for (let M of [62, 88])
      (n(_, f, M, 2.7, 9, 2.7, hr, B),
        y < 6 &&
          s([_, f + 9, M], [_ + 15, 23 + 28 * Math.cos((((y + 1) / 6) * Math.PI) / 2), M], 1.7, hr, 4, B))
    y % 4 === 0 && mn(e, _, f, 88, 0.72, ma)
  }
  for (let y = 0; y < 5; y++)
    (ys(e, 115 + y * 6, 1, 45 - y * 20, 37 + (y % 2) * 17, 1267546),
      ys(e, -128 + y * 5, 1, -45 - y * 13, 28 + y * 4, 2313549))
  for (let y of [-120, 125]) {
    let f = () => {
      let _ = [
        [-48, 20, 0],
        [-38, 7, 0],
        [-19, 5, 0],
        [19, 5, 0],
        [38, 8, 0],
        [47, 19, 0],
      ]
      for (let M = 0; M < _.length - 1; M++) {
        let [b, w] = _[M],
          [E, S] = _[M + 1]
        n((b + E) / 2, 0, 0, E - b, Math.min(w, S), 10, Ao)
        for (let T of [-1, 1]) s([b, w, T * 5], [E, S, T * 5], 1.4, Di, 4, B)
      }
      ;(n(0, 5, 0, 18, 6, 12, 10631232), mn(e, 27, 8, 0, 0.62))
    }
    y === 125 && t?.gondola ? t.gondola(e, f) : i(y === 125 ? 10 : 0, 1, y, 0.12, f)
  }
  for (let y = 0; y < 5; y++)
    mn(e, Math.cos(y * 1.25) * 149, 2, Math.sin(y * 1.25) * 147, 0.77, y % 2 ? Wi : ma)
  h('lanterns', 0, 0, 0, { count: 12 })
}
function j4(e, t) {
  let { at: i, drum: r, box: n, beam: a, roof: s, pane: o, face: l, glow: c, accent: h } = e,
    d = 4666949,
    p = 2639448,
    x = 2368314,
    v = On(218),
    m = 16733006
  function g(u, y, f, _, M, b, w, E = 0) {
    i(u, 0, y, 0, () => {
      if (
        (n(0, 6, 0, f, M - 6, _, b, 0, 6636372),
        n(0, M - 5, 0, f + 1.6, 4, _ + 1.6, Ao),
        n(0, M, 0, f * 0.74, 5, _ * 0.78, 4999256),
        E === 1)
      ) {
        for (let S = 0; S < 3; S++) n(0, M + S * 8, 0, f * (0.8 - 0.18 * S), 9, _ * (0.8 - 0.18 * S), 8606036)
        ;(a([0, M + 20, 0], [0, M + 48, 0], 1.1, bc, 5, B),
          r(0, M + 45, 0, 2.3, 4, m, 5, 1, Qe),
          c(0, M + 47, 0, 19, yc, 0.85))
      } else if (E === 2) {
        n(0, M - 0.4, 0, f + 1.2, 2, _ + 1.2, m, Qe)
        for (let S of [-1, 1]) n(S * f * 0.47, 13, _ * 0.501, 1.5, M - 12, 2, m, Qe)
      }
      for (let S = 0; S < 4; S++)
        i(0, 0, 0, (dt * S) / 4, () => {
          let T = S % 2 === 0 ? f : _,
            C = (S % 2 === 0 ? _ : f) / 2 + 0.28
          for (let R = 0; R < w; R++) {
            let A = ((R - (w - 1) / 2) * (T - 6)) / w
            o(A, 12, C - 0.18, ((T - 8) / w) * 0.76, M - 18, 1515055, 0)
            for (let L = 19; L < M - 9; L += 11) {
              if (v() < 0.51) continue
              let D = v()
              o(A, L, C, ((T - 6) / w) * 0.59, 4.5, D < 0.56 ? 16757607 : D < 0.8 ? m : 7061217, Qe)
            }
          }
          if (E === 3)
            for (let R = 0; R < 2; R++) {
              let A = R * M * 0.41 + 11,
                L = (R + 1) * M * 0.41 + 11
              for (let D of [-1, 1])
                a([-D * T * 0.49, A, C + 1], [D * T * 0.49, L, C + 1], 1.17, 16762020, 4, Qe)
            }
        })
    })
  }
  ;(r(0, 1, -52, 112, 9, d, 14, 111), n(0, 1, -9, 254, 12, 84, p), n(0, 11, -9, 253, 2.6, 84, 15114861, B))
  for (let u of [
    [-101, -42, 28, 33, 107, p, 3, 1],
    [-68, -82, 31, 30, 161, d, 4, 2],
    [-31, -56, 37, 37, 210, x, 4, 3],
    [7, -95, 24, 28, 134, p, 3, 0],
    [51, -64, 46, 43, 221, d, 5, 1],
    [94, -42, 29, 32, 150, x, 3, 2],
    [2, -38, 33, 39, 103, d, 4, 0],
    [-75, -20, 34, 30, 72, d, 3, 0],
    [61, -14, 35, 36, 94, p, 4, 2],
    [112, -11, 26, 35, 63, d, 3, 0],
    [-100, 15, 22, 21, 44, p, 3, 2],
    [22, 1, 33, 28, 61, Ao, 3, 1],
  ])
    g(...u)
  for (let u = -5; u <= 5; u += 2) mn(e, u * 22, 13, 33, 0.69, 16760691)
  ;(n(0, 13, 28, 247, 3, 3, m, Qe),
    i(t?.landscape ? 62 : -33, 13, t?.landscape ? 24 : 8, 0, () => {
      r(0, 0, 0, 16, 63, 11301203, 8, 11)
      for (let u = 0; u < 3; u++) r(0, 15 + u * 17, 0, 15 - u, 4, yc, 8, 14 - u, Qe)
      ;(r(0, 61, 0, 15, 6, x, 10),
        r(0, 67, 0, 9, 14, 16768151, 10, 10, Qe),
        r(0, 81, 0, 15, 17, 8731445, 8, 0),
        c(0, 74, 0, 50, 16760696, 0.96),
        h('beacon', 0, 75, 0),
        t?.lens && t.lens(e))
    }),
    t?.landscape ||
      i(-16, 1, 98, -0.09, () => {
        let u = [
            [-55, 0, -9],
            [46, 0, -9],
            [51, 0, 0],
            [46, 0, 9],
            [-55, 0, 9],
            [-58, 0, 0],
          ],
          y = [
            [-72, 15, -15],
            [58, 15, -15],
            [71, 15, 0],
            [58, 15, 15],
            [-72, 15, 15],
            [-78, 15, 0],
          ]
        ;(e.loft(u, y, 5317677, 0, 13398336),
          n(26, 15, 0, 38, 13, 21, 8860466),
          n(26, 28, 0, 46, 4, 25, 2367795))
        for (let _ = 0; _ < 6; _++) o(_ * 6 + 11, 19, 11, 3.8, 5, Wi, Qe)
        function f(_, M, b, w) {
          a([_, 14, 0], [_, M + 7, 0], 1.8, 3941669, 6)
          let E = 6
          for (let S = 0; S < E; S++) {
            let T = (D, k) => {
                let O = D / E
                return [
                  _ + (k ? 1 : -0.21) * b * (1 - 0.62 * O) + Math.sin(O * 3.14) * 6,
                  w + O * (M - w) + (k ? -10 : 2),
                  5 + Math.sin(O * 3.14) * 4,
                ]
              },
              C = T(S, false),
              R = T(S, true),
              A = T(S + 1, true),
              L = T(S + 1, false)
            ;(l([C, R, A, L], S % 2 ? 15418932 : 16738112, Xl),
              a(C, R, 1.25, 8267811, 4),
              a(C, L, 1, Di, 4, B),
              a(R, A, 0.9, Wi, 4, B))
          }
          c(_, M + 5, 0, 12, Wi, 0.72)
        }
        ;(f(-45, 94, 24, 34), f(-13, 131, 35, 38), mn(e, -62, 16, 4, 0.72, yc), mn(e, 51, 16, 1, 0.68))
      }))
  for (let u = 0; u < 4; u++) {
    let y = 121 + u * 10,
      f = 77 - u * 16
    t?.dock ? t.dock(e, y, f, u) : mn(e, y, 1, f, 0.67, yc)
  }
  h('storm', 0, 0, 0)
}
var I1 = {
    avalon: (e, t) => {
      $4(e, t)
      towerClock(e)
    },
    undercover: (e, t) => {
      W4(e, t)
      wakeIsland(e)
    },
    cipher: j4,
  },
  $d = /* @__PURE__ */ new Map()
function P1(e, t) {
  if (!Object.hasOwn(I1, e)) throw Error('Unknown miniature')
  return ls(e, (i) => {
    ;(t?.landscape || G4(i, e), I1[e](i, t))
  })
}
function Mc(e, t = false) {
  return t ? P1(e, { landscape: true }) : ($d.has(e) || $d.set(e, P1(e)), $d.get(e))
}
var Co = ['avalon', 'undercover', 'cipher']
function Sc(e, t, i = 0, r = 0) {
  let n = Math.max(120, t - i - r),
    a = e / n > 1.18,
    s = Math.max(1, Math.min(e / (a ? 17.6 : 10), n / (a ? 10.2 : 14.9))),
    o = Math.min(e, s * (a ? 23 : 12.25)),
    l = a ? o * 0.313 : o * 0.266,
    c = Math.max(0, 520 - n) * 0.039
  return {
    zones: Co.map((d, p) => {
      let x = e * 0.5 + (p === 1 ? -l : p === 2 ? l : 0),
        v = i + n * (a ? (p ? 0.49 : 0.346) : p ? 0.566 : 0.253),
        m = i + n * (a ? (p ? 0.685 : 0.536) : p ? 0.706 : 0.38) + c,
        g = i + n * (a ? (p ? 0.153 : 0) : p ? 0.384 : 0) + (!a && p ? c : 0),
        u = Math.floor(
          Math.min(
            e * (a ? 0.303 : p ? 0.462 : 0.654),
            a ? l - 4 : p ? l * 2 - 4 : e,
            Math.max(138, s * (a ? 6.33 : p ? 5.33 : 6.3)),
          ),
        ),
        y = Math.round(x - u / 2)
      return { id: d, left: y, top: Math.round(g), width: u, height: Math.round(m) - Math.round(g), x, y: v }
    }),
    wide: a,
    unit: s,
    hub: i + n * (a ? 0.857 : 0.865),
    area: n,
    top: i,
    bottom: r,
    w: e,
    h: t,
  }
}
var wc = [16763496, 7667686, 16744544],
  Ro = 2502727,
  Wd = 11893828,
  U1 = 16768914,
  ga = 12619089,
  D1 = [4732997, 1459802, 2439253],
  q4 = [6848845, 2722424, 4547703],
  X4 = new je()
function Z4(e, t, i, r, n, a) {
  e.drum(t, i, r, n * 0.048, n * 0.47, 5652552, 5)
  for (let s = 0; s < 3; s++)
    e.drum(
      t,
      i + n * (0.13 + 0.213 * s),
      r,
      n * (0.266 - s * 0.046),
      n * 0.46,
      kt(a, 0.67 + 0.22 * s),
      6,
      0,
      false,
      s * 0.42,
    )
}
function k1(e, t, i, r, n, a, s = 0.9) {
  return (
    t.drum(i, 0.035, r, 0.106, n, Ro, 6, 0.076),
    t.drum(i, 0.035 + n - 0.06, r, 0.1, 0.046, ga, 6),
    t.drum(i, 0.035 + n, r, 0.074, 0.165 * s, a, 6, 0.085, true),
    t.drum(i, 0.035 + n + 0.165 * s, r, 0.105, 0.082, Wd, 6, 0.019),
    Xt(e, i, 0.035 + n + 0.084, r, 0.95, a, 0.81)
  )
}
function Lo(e) {
  let t = /* @__PURE__ */ new Map(),
    i = [],
    r = []
  e.traverse((a) => {
    let s = a.material
    if (s) {
      if (a.userData.beamBlocker) {
        ;((s.userData.atlasFade = true), r.push(s))
        return
      }
      if (s.transparent) {
        i.push([s, s.opacity, s.uniforms?.power?.value])
        return
      }
      if (!t.has(s)) {
        let o = s.clone()
        ;((o.userData.atlasFade = true), (o.onBeforeCompile = s.onBeforeCompile), t.set(s, o))
      }
      a.material = t.get(s)
    }
  })
  let n = -1
  return (a) => {
    if (n !== a) {
      ;((n = a), (e.visible = a > 0))
      for (let s of t.values())
        ((s.opacity = a), s.transparent !== a < 1 && ((s.transparent = a < 1), (s.needsUpdate = true)))
      for (let s of r) ((s.opacity = a), (s.blending = a < 1 ? Pr : 0))
      for (let [s, o, l] of i) ((s.opacity = o * a), l != null && (s.uniforms.power.value = l * a))
    }
  }
}
function Y4(e, t, i, r) {
  let n = [],
    a = r.end,
    s = Math.hypot(r.x - a.x, r.z - a.z),
    o = [76, 75, 38][t] * i
  function l(h, d, p, x, v) {
    let m = (h + d) * i * 0.5,
      g = (h - d) * i
    ;(e.block(0, -0.036, m, x * i, p * i + 0.036, g, v), n.push([h * i, p * i]))
  }
  if (t === 0) {
    ;(l(181, 173, 7, 28, 12293734), l(173, 164.5, 10.5, 28, 13346929))
    for (let h = 0; h < 7; h++) n.push([(164.5 - h * 8.4) * i, (14 + h * 3.5) * i])
    ;(l(109.4, 104.9, 38.7, 28, 14728577),
      l(104.9, 100.5, 41.5, 28, 13609584),
      l(100.5, 94, 44.3, 28, 14728577),
      l(94, 87, 47.4, 28, 13609584),
      l(87, 70, 51.4, 28, 14728577))
  } else if (t === 1) {
    for (let h = 0; h < 7; h++) l(138 - h * 7, 131 - h * 7, 10 + h * 4.75, 28, h % 2 ? 12957586 : 15190943)
    n.push([89 * i, 43 * i])
  } else
    for (let h = 0; h < 9; h++)
      l(132 - h * 11, 121 - h * 11, Math.min(13.6, 7 + h * 1.1), 42, h % 2 ? 7951434 : 9069394)
  function c(h, d = 0.088) {
    let p = 0.065
    for (let [x, v] of n) {
      if (h >= x + d) break
      p += (v - p) * ze((x + d - h) / d)
    }
    return p
  }
  return (h) => {
    let d = h * (1 - o / s),
      p = s * (1 - d)
    return { x: a.x + (r.x - a.x) * d, y: c(p), z: a.z + (r.z - a.z) * d, depth: p, heightAt: c }
  }
}
function N1(e, t, i, r, n, a, s) {
  let o = et(e),
    l = et(o)
  ;((l.rotation.y = a), (l.userData.atlasPort = i))
  let c = mt(l),
    h = mt(l),
    d = [],
    p = t(i, true),
    x = n * (r === 0 ? 0.0158 : 0.0133),
    v = ni(113 + r)
  for (let y of p.faces) {
    let [f, _, M] = y.center
    if (r === 1 && Math.abs(f) < 12 && M > 84 && M < 93 && _ >= 42) continue
    let b = r === 1 && Math.abs(f) < 61 && M > 110 && M < 136,
      w = y.vertices.map((R) =>
        b
          ? [((R[0] - 10) * 0.67 - 58) * x, R[1] * 0.67 * x, ((R[2] - 125) * 0.67 + 103) * x]
          : [R[0] * x, R[1] * x, R[2] * x],
      ),
      [E, S, T] = y.rgb,
      C = X4.setRGB(E / 255, S / 255, T / 255, ci)
    ;(y.material === 2 && C.multiplyScalar(1.03),
      y.material === 1 && C.multiplyScalar(0.83),
      y.material === 4 && C.multiplyScalar(1.15),
      c.tri(w, C, y.material === 1))
  }
  c.flush()
  for (let { at: y, color: f, r: _, strength: M } of p.glows) {
    if (_ < 19) continue
    let b = Xt(l, y[0] * x, y[1] * x, y[2] * x, x * _ * 2.04, f, M * (r === 0 ? 0.5 : 0.82))
    r === 0 && (b.userData.gateLamp = true)
  }
  for (let { at: y, color: f, length: _ } of p.flags)
    (d.push(bo(l, y[0] * x, y[1] * x, y[2] * x, f, _ * x * 1.45, _ * x * 0.66)),
      Hn(l.children[l.children.length - 1]))
  let m = n * (r ? 1.79 : 2.2),
    g = r === 0 ? 7631705 : r === 1 ? 5605762 : 5268859
  ;(h.drum(0, -0.94, 0, m * 0.93, 0.89, D1[r], 14, m),
    h.drum(0, -0.13, 0, m + 0.016, 0.103, g, 14, m),
    r === 1 && h.drum(0, -0.07, 0, m, 0.085, 1469817, 16, m))
  for (let y = 0; y < 21; y++) {
    let f = (y * Lt) / 21,
      _ = Math.cos(f),
      M = Math.sin(f)
    if (M > 0.55 && Math.abs(_) < 0.58) continue
    let b = 0.26 + v() * 0.42,
      w = _ * m,
      E = M * m
    ;(h.stone(w, -0.35, E, 0.19 + v() * 0.26, b, 0.32, kt(D1[r], 1 + v() * 0.45), f),
      y % 3 !== 2 &&
        r !== 2 &&
        (h.stone(w, b - 0.41, E, 0.24, 0.17, 0.23, kt(q4[r], 0.88 + v() * 0.33), f + 0.3),
        M < 0.28 && Z4(h, w, b - 0.31, E, 0.52 + v() * 0.93, r ? 1532513 : 2382935)))
  }
  if (r === 2) {
    for (let f of [-1, 1]) {
      h.block(0.97 * f, 0, 0.62, 1.07, 0.09, 0.19, 9919822)
      for (let _ = 0; _ < 6; _++)
        h.block((0.56 + _ * 0.157) * f, 0.089, 0.62, 0.105, 0.025, 0.09, 16755815, 0, true)
    }
    let y = p.accents.find((f) => f.type === 'beacon')
    if (y) {
      let [f, _, M] = y.at,
        b = et(l, f * x, (_ - 1) * x, M * x),
        w = et(b, 0, 0, 10 * x),
        E = -f * x,
        S = Math.hypot(s.end.x - s.x, s.end.z - s.z) - M * x,
        T = Math.atan2(E, S),
        C = rc(0.022, 0.3, 0.59),
        R = b.position.y - (0.065 + 0.515 * 0.36)
      ;((C.rotation.x = -Math.atan2(Math.hypot(E, S) - w.position.z, R)),
        (C.scale.y = (b.position.y + 0.514) / Math.cos(C.rotation.x)),
        C.position.set(0, -C.scale.y / 2, 0).applyQuaternion(C.quaternion),
        w.add(C),
        Xt(w, 0, 0, 4e-3, 0.53, 16772530, 0.81),
        d.push((A) => {
          b.rotation.y = T + (0.75 - T) * (0.5 + 0.5 * Math.sin(A * 0.55))
        }))
    }
  }
  let u = Y4(h, r, x, s)
  return (
    h.flush(),
    (ai(o, 0, -0.505, 0, m * 3.5, m * 3.25, 464425, 0.83, true).userData.waterShadow = true),
    {
      root: o,
      radius: m,
      gate: u,
      dim: Lo(o),
      update(y) {
        for (let f of d) f(y)
      },
    }
  )
}
function F1(e, t, i, r) {
  let n = et(e, t, 0, i),
    a = mt(n)
  n.scale.setScalar(r)
  let s = (o, l, c, h, d = 36, p = false) => a.drum(0, l, 0, o, c, h, d, o, p)
  ;(s(1.94, -0.84, 0.53, Ro),
    s(2.03, -0.33, 0.09, Wd),
    s(2.08, -0.25, 0.12, 2371914),
    s(2.075, -0.134, 0.065, ga),
    s(2.025, -0.074, 0.07, 3621206),
    s(1.8, -3e-3, 0.017, ga),
    s(1.765, 0.014, 9e-3, 2175048),
    s(1.48, 0.023, 8e-3, 9856063),
    s(1.45, 0.031, 8e-3, 2306894))
  for (let o = 0; o < 24; o++) {
    let l = (o * Lt) / 24,
      c = Math.sin(l),
      h = Math.cos(l)
    if (
      (a.block(
        c * 1.912,
        2e-3,
        h * 1.912,
        o % 3 ? 0.036 : 0.09,
        0.018,
        o % 3 ? 0.095 : 0.135,
        o % 3 ? ga : U1,
        l,
        o % 3 === 0,
      ),
      o % 3)
    )
      continue
    let d = (x, v) => [h * x + c * v, 0.045, -c * x + h * v],
      p = d(0, o % 2 ? 1.04 : 1.42)
    ;(a.tri([d(-0.31, 0.43), p, d(0, 0.256)], 9922111), a.tri([d(0, 0.256), p, d(0.31, 0.43)], 14921065))
  }
  ;(s(0.6, 0.046, 0.016, ga, 16), s(0.536, 0.062, 0.01, Ro, 16))
  for (let o of [-1, 1]) {
    k1(n, a, o * 1.76, 0.79, 0.34, 16761434)
    for (let l = 0; l < 4; l++) {
      let c = 0.72 + l * 0.161
      ;(a.block(Math.sin(c) * o * 1.97, 0, Math.cos(c) * 1.97, 0.27, 0.18, 0.105, 5325137, o * c),
        a.block(Math.sin(c) * o * 1.97, 0.18, Math.cos(c) * 1.97, 0.28, 0.038, 0.118, ga, o * c))
    }
  }
  return (
    a.flush(),
    (ai(n, 0, -0.51, 0, 6, 5.82, 398374, 0.9, true).userData.waterShadow = true),
    (n.dim = Lo(n)),
    n
  )
}
var z1 = [6180945, 7100243, 7494740, 6312022]
function K4(e, t, i, r) {
  let n = et(e),
    a = et(e),
    s = mt(n),
    o = mt(a),
    l = 34,
    c = (i - 0.1) * 0.5,
    h = t
  for (let m = 0, g = 0; g < l; m++) {
    let u = Math.min(l, g + r * (1 + 1.5 * ze(g / 20))),
      y = t - g,
      f = t - u + Math.min(0.012, (u - g) * 0.5),
      _ = t - u >= -1.6 ? s : o
    _ === s && (h = t - u)
    let M = kt(z1[3 - (m % 4)], 1 - 0.76 * ze(g / 14))
    ;(_.tri(
      [
        [-c, 9e-3, y],
        [c, 9e-3, y],
        [c, 9e-3, f],
        [-c, 9e-3, f],
      ],
      M,
    ),
      (g = u))
  }
  function d(m, g, u) {
    let y = (g + u) * 0.5,
      f = g - u
    m.block(0, -0.233, y, i, 0.233, f, 2629943)
    for (let _ of [-1, 1]) m.block(_ * i * 0.5, -0.07, y, 0.096, 0.081, f, 8542264)
    m.flush(false)
  }
  ;(d(s, t, h), d(o, h, t - l))
  let p = Lo(n),
    x = Lo(a)
  function v(m, g = m) {
    ;(p(m), x(g), (a.renderOrder = g > 0.7 && g < 1 ? -1 : 0))
  }
  return (v(0), v)
}
function O1(e, t, i, r, n, a) {
  let s = i.x - t.x,
    o = i.z - t.z,
    l = Math.hypot(s, o),
    c = et(e, t.x, 0, t.z),
    h = mt(c)
  ;((c.userData.atlasRoad = Co[a]), (c.rotation.y = Math.atan2(s, o)))
  let d = Math.min(l * 0.36, r * 0.96),
    p = Math.max(d + 0.42, l - n),
    x = p - d,
    v = a ? 0.919 : 1.04,
    m = (p + d) / 2,
    g = Math.ceil(x / 0.312),
    u = x / g
  ;(h.block(0, -0.233, m, v, 0.235, x + 0.11, 2629943),
    h.block(0, -0.182, m, v + 0.026, 0.05, x + 0.08, 11301185))
  for (let w = 0; w < g; w++) {
    let E = d + (w + 0.5) * u
    ;(h.block(0, 5e-3, E, v - 0.1, 0.037, u * 0.956, z1[w % 4]),
      w % 3 === 1 && h.block(0, 0.043, E, 0.068, 0.012, 0.068, 16764281, Rt / 4, true))
  }
  let y = p - 0.87,
    f = Math.min(y, a ? Math.max(2.43, (1.32 * l) / Math.abs(s)) : 4.1),
    _ = Math.round((y - f) / 2.8)
  for (let w of [-1, 1]) {
    let E = w * v * 0.5
    ;(h.block(E, 8e-3, m, 0.096, 0.069, x + 0.039, Wd),
      h.block(E, 0.078, m, 0.025, 0.012, x, 16764281, 0, true))
    for (let S = 0; S <= _; S++) {
      let T = _ ? f + (S * (y - f)) / _ : (f + y) / 2
      ;(h.block(E, -0.92, T, 0.18, 0.997, 0.192, Ro), k1(c, h, E, T, 0.22, wc[a], 0.9))
    }
  }
  ;(h.drum(0, -0.55, p, 0.67, 0.56, Ro, 12, 0.715),
    h.drum(0, 9e-3, p, 0.733, 0.036, ga, 12),
    h.drum(0, 0.046, p, 0.664, 0.019, 7493446, 12))
  for (let w of [-1, 1]) h.drum(w * 0.523, 0.065, p, 0.068, 0.014, U1, 8, 0.068, true)
  ;(h.flush(), (ai(c, 0, -0.506, m, v * 2.36, x + 1.1, 331294, 0.68, true).userData.waterShadow = true))
  let M = Lo(c),
    b = ai(c, 0, 0.068, 0, 1.38, 1.87, wc[a], 0)
  return {
    dim: M,
    extend: K4(c, d, v, u),
    focus(w, E) {
      ;((b.position.z = Math.min(p, Math.max(d, w * (l - n + 0.047) + 0.16))),
        (b.material.opacity = E * 0.74))
    },
  }
}
var jd = {
  dawn: [2434643, 16757654, 1586523, 5277088, 6444413, 16767428],
  day: [1059157, 10216427, 735590, 2394513, 3235449, 16773071],
  dusk: [2366280, 16749146, 2105418, 5455475, 6437203, 16761991],
  night: [527910, 4282763, 464942, 737618, 1518920, 16768416],
}
function H1(e, t) {
  return (
    t === 1
      ? [268842, 5622713, 333609, 942439, 1065554, 16771001]
      : t === 2
        ? [658724, 14576216, 725032, 2701136, 2369340, 16764598]
        : t === 0
          ? jd.dusk
          : jd[e] || jd.night
  ).map((r) => new je(r))
}
var B1 = `
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,
  V1 = `
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,
  J4 =
    V1 +
    `
 void main(){
  vec2 q=vec2(pt.x,pt.y);
  float h=smoothstep(.69,1.,clip.y);
  vec3 col=mix(rim,zenith,h);
  vec2 cell=floor(q*18.);
  float stars=hash(cell);
  col+=smoothstep(.9975,1.,stars)*(.55+.45*sin(2.*time+cell.x))*vec3(.81,.93,1.)*night;
  vec2 u=floor(q*16.)/16.*vec2(.29,.7)+vec2(time*.021,0.);
  float f=.65*noise2(u)+.28*noise2(u*2.51)+.07*noise2(u*4.15);
  col=mix(col,rim,smoothstep(.48,.77,f)*.44);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`,
  Q4 =
    V1 +
    `
 uniform vec3 ports[3];uniform vec3 neon[3];
 uniform vec4 solar;uniform vec3 shine;
 void main(){
  vec2 cell=floor(pt.xz*vec2(10.,23.));
  vec2 q=cell/vec2(10.,23.);
  vec2 u=vec2(q.x*.66,q.y*2.5-time*.53);
  float band=noise2(u)*.74+noise2(vec2(q.x*1.7+time*.14,q.y*8.+time*.31))*.26;
  vec3 col=mix(deep,lagoon,.13+noise2(q*.39+time*.015)*.73);
  col*=.68+.49*band;
  float glimmer=.8*smoothstep(.79,.95,band)+.11*smoothstep(.71,.81,band);
  col+=vec3(.12,.27,.29)*glimmer;
  for(int i=0;i<3;i++){
    vec2 d=q-ports[i].xy;
    float r=length(d)-ports[i].z;
    float ray=d.x+sin(u.y*2.+time)*.18;
    float k=exp(-abs(ray)*1.4)*exp(-abs(d.y)*.263);
    float l=exp(-abs(r)*1.12);
    float crest=.5+.5*sin(8.*r+band*3.-time*1.28);
    col+=neon[i]*(k*(.056+glimmer*.64)+l*(.075+crest*crest*.112));
    col+=l*vec3(.026,.124,.105)*smoothstep(.45,.74,band);
    col+=neon[i]*.42*smoothstep(.94,.99,crest)*smoothstep(.56,.9,band)*l;
  }
  col=mix(col,rim,.38*smoothstep(.61,.91,clip.y)*(.81+band*.19));
  // A ruffled reflection lives in the water plane. Geometry in front of it
  // occludes it naturally, including the towers at high sun.
  vec2 d=pt.xz-solar.xy;
  float wind=sin(53.*q.y+time*1.27)*.041+(band-.49)*.115;
  float r=length(vec2(d.x+wind,d.y*.78))/solar.z;
  float trail=exp(-abs(d.x+wind*2.)*2.7-abs(d.y)*.39);
  float disc=1.-smoothstep(.88,1.02,r);
  float scatter=exp(-r*.913)*.82+trail*(glimmer*1.36+.62*smoothstep(.48,.86,band));
  col+=shine*(scatter+disc*(1.21+.28*band))*solar.w;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`
function G1(e, t, i, r, n, a, s) {
  let [o, l, c, h, d] = r,
    p = et(e),
    x = {
      time: { value: 0 },
      night: { value: +n },
      zenith: { value: o },
      rim: { value: l },
      deep: { value: c },
      lagoon: { value: h },
      ports: { value: i.map((R) => new q(R.x, R.z, R.radius)) },
      neon: { value: wc.map((R) => new je(R)) },
    },
    v = { value: new Ct() },
    m = { value: new je() },
    g = new Ot(
      new Vl(102, 24, 12),
      new Mi({
        vertexShader: B1,
        fragmentShader: J4,
        depthWrite: false,
        side: bi,
        uniforms: { ...x, slope: { value: 0 } },
      }),
    )
  ;((g.renderOrder = -4), p.add(g))
  let u = (a >= 0 ? i[a].z : i[0].z) - (t.wide ? 4.25 : 5.55),
    y = new Ot(
      new Mr(112, 88, 6, 4),
      new Mi({
        vertexShader: B1,
        fragmentShader: Q4,
        uniforms: { ...x, solar: v, shine: m, foam: { value: 1 } },
      }),
    )
  ;((y.rotation.x = -Math.PI / 2), y.position.set(0, -0.514, u + 43.6), (y.renderOrder = -2), p.add(y))
  let f = mt(p),
    _ = ni(1240)
  for (let R = 0; R < 3; R++)
    for (let A = -33; A < 34;) {
      let L = u - R * 1.72 - (0.6 + _() * 1.67),
        D = 1 + _() * 2.33,
        k = (0.32 + R * 0.417 + _() * 1.51) * (0.44 + 0.56 * Math.min(1, Math.abs(A) / 6)),
        O = kt(d, 0.52 + R * 0.14 + _() * 0.28).lerp(l, 0.045 + 0.054 * R * R)
      if ((f.stone(A, -1.31, L, D, k + 1.08, 2.08, O, _() * Lt), R === 0 && a !== 2))
        for (let I = 0; I < 6; I++) {
          let F = k * 0.54 + 0.35 + _() * 1.1,
            V = A + _() * 2.52 - 1.27,
            G = L + 1.58 + _() * 0.65
          for (let J = 0; J < 3; J++)
            f.drum(
              V,
              -0.62 + J * F * 0.24,
              G,
              F * (0.315 - J * 0.06),
              F * 0.614,
              kt(d, 0.42 + J * 0.22).lerp(l, 0.025),
              6,
              0,
            )
        }
      ;(R === 0 && a === 2 && f.block(A, -1, L, 1, 0.62 + _() * 3.5, 2, O), (A += D * 0.73))
    }
  let M = Math.min(19, t.w / t.unit),
    b = t.h / t.unit,
    w = a < 0 ? 0.72 + Math.abs(i[1].x) / (s - i[1].z) : 0
  for (let R of [-1, 1])
    for (let A = 0; A < 28; A++) {
      let L = u + (A * (b * 1.62 + 7)) / 28,
        D = 0.4 + 0.6 * Math.cos(A * 1.11),
        k = 0.5 * M + 0.91 + 0.61 * D + Math.max(0, L - s - 1) * w,
        O = R * (k + _() * 0.52),
        I = 0.52 + _() * 1.35,
        F = kt(d, 0.3 + _() * 0.44)
      if ((f.stone(O, -0.54, L, 1.55, I, 1.81, F, L), A % 3)) {
        let V = I - 0.6,
          G = 0.64 + _(),
          J = R * (k - 0.39)
        for (let _e = 0; _e < 3; _e++)
          f.drum(J, V + _e * 0.31 * G, L, G * (0.54 - 0.102 * _e), G * 0.95, kt(F, 0.87 + _e * 0.32), 6, 0)
      }
    }
  f.flush(false)
  let E = Array.from({ length: 17 }, (R, A) => {
      let L = (1 + (A % 2) * 0.36) * (0.39 * M) * (A % 2 ? -1 : 1),
        D = u + _() * b * 1.5,
        k = _() * 2
      return { point: Xt(p, L, k, D, 0.11 + _() * 0.16, 16765842), y: k, x: L }
    }),
    S = i[a < 0 ? 0 : a],
    T = new je(16750386),
    C = new je(16776171)
  return (R, A) => {
    x.time.value = R
    let L = S.x + 0.358 * M * A.x,
      D = S.z - 1.6 - 1.42 * A.altitude
    ;(v.value.set(L, D, 0.427 + 0.13 * (1 - A.altitude), A.day * (a === 2 ? 0.38 : 1)),
      m.value.copy(T).lerp(C, A.white))
    for (let [k, { point: O, x: I, y: F }] of E.entries())
      ((O.position.x = I + 0.72 * Math.sin(R * 0.27 + k)),
        (O.position.y = F + 0.255 * Math.cos(R * 0.53 + k * 0.8)),
        (O.material.opacity = 0.48 + 0.39 * Math.sin(R * 0.92 + k * 4)))
  }
}
var qd = 0.667,
  Xd = (e) => Math.atan2(Math.sin(e), Math.cos(e)),
  Po = -0.22,
  Io = 0.84,
  q1 = (e) => ze(e / 0.21),
  $1 = (e, t) => Po + Xd(e - Po) * q1(t),
  W1 = (e, t) => (e - t.h * 0.5) / t.unit / Math.sin(qd)
function e5(e, t, i) {
  let r = new as(t[5], i ? 2.13 : 2.42)
  ;(r.position.set(-11, 18, 6),
    (r.castShadow = true),
    r.shadow.mapSize.set(1024, 1024),
    Object.assign(r.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 58 }),
    (r.shadow.bias = -38e-5),
    (r.shadow.normalBias = 0.014))
  let n = new $l(i ? 12046847 : 16186367, 12681829, i ? 1.46 : 1.76),
    a = new as(9953279, 1.46)
  return (a.position.set(7, 6, -9), e.add(r, n, a), r)
}
function j1(e) {
  let t = e.geometry.attributes.position,
    i = [],
    r = 1 / 0
  for (let n = 0; n < t.count; n++) {
    let a = t.getY(n)
    if (a > r) continue
    a < r && ((r = a), (i.length = 0))
    let s = Et().fromBufferAttribute(t, n)
    i.some((o) => o.equals(s)) || i.push(s)
  }
  return i
}
function t5(e, t, i) {
  let r = nc(e, t, i, true),
    { root: n, body: a, left: s, right: o, head: l, footA: c, footB: h } = r
  ;((n.userData.traveller = true), a.children[0].material.color.setScalar(0.83))
  let d = a.children[0].material.userData.keyLight
  a.traverse(Hn)
  let p = c.position.y,
    x = h.position.y,
    v = j1(c),
    m = j1(h),
    g = Et()
  function u(_, M, b) {
    _.updateMatrix()
    let w = n.scale.y,
      E = 0
    for (let S of M) {
      g.copy(S).applyMatrix4(_.matrix).applyMatrix4(a.matrix)
      let T = b.heightAt ? (b.heightAt(b.depth - g.z * w, 0.04) - b.y) / w : 0
      E = Math.max(E, T - g.y)
    }
    _.position.y += E
  }
  a.position.z = -6 * 558e-5
  let y = ai(n, 0, 4e-3, 0, 1.48, 1.08, 593187, 0.91, true)
  function f(_, M, b, w, E, S, T, C, R, A) {
    n.scale.setScalar(i * (1 - 0.5 * T))
    let L = 1 - ze((C - 0.76) / 0.21)
    ;((n.visible = L > 0),
      r.fade(L),
      n.position.set(_.x, _.y, _.z),
      (n.rotation.y = M),
      d.set(-Math.sin(M) * 0.84, 0.54, -Math.cos(M) * 0.84, 0.47 * T))
    let D = Math.sin(b) * w,
      k = Math.cos(b) * w
    ;((a.position.y = 82 * 558e-5 - 0.432 + 0.043 * Math.abs(k)),
      (a.rotation.x = w * 0.084),
      (a.rotation.z = D * 0.032),
      (l.rotation.y = S + Math.sin(E * 0.63) * 0.126 * (1 - w) * (1 - R * 0.84)),
      (l.rotation.x = -0.067 + 0.032 * k - 0.13 * R),
      (c.rotation.x = D * 0.7),
      (h.rotation.x = -D * 0.7))
    let O = 0.042 * D * D
    if (
      ((c.position.y = p + O + 0.158 * Math.max(0, k)),
      (h.position.y = x + O + 0.158 * Math.max(0, -k)),
      w && (a.updateMatrix(), u(c, v, _), u(h, m, _)),
      (s.rotation.x = -D * 0.82),
      (o.rotation.x = D * 0.82),
      (s.rotation.z = -0.078),
      (o.rotation.z = 0.078),
      (o.rotation.y = 0),
      A?.pose)
    ) {
      let I = 1 - ze(A.release)
      ;(Dd(o, 1, A.pose, I), (l.rotation.x += A.pose.nod * 0.55 * I))
    }
    y.material.opacity = (0.81 - 0.19 * Math.abs(k)) * L
  }
  return { walk: f, root: n, head: l }
}
function X1(e, t, i) {
  let r = new zn(-1, 1, 1, -1, 0.1, 195),
    n = new ns(),
    a = new je(16776693),
    s = new je(16310723),
    o,
    l,
    c,
    h,
    d,
    p,
    x,
    v,
    m = -1,
    g = true,
    u = 'night',
    y = 0,
    f = false,
    _ = false,
    M = 0,
    b,
    w = -1 / 0,
    E = false,
    S = null,
    T = 1.67,
    C = -1,
    R = -1,
    A = 0,
    L = 0,
    D = 0,
    k = 0,
    O = false,
    I,
    F = false,
    V = false,
    G = null,
    J = 1,
    _e = { yaw: Po, look: 0, glance: 0, stride: 0, phase: 0 },
    ie = null
  function $() {
    ;(I?.resolve(), (I = null))
  }
  function Q() {
    return !l || R < 0 || f || _
      ? Promise.resolve()
      : O
        ? I?.ready || Promise.resolve()
        : (Xe() || (F = true),
          (O = true),
          (I = {}),
          (I.ready = new Promise((fe) => {
            I.resolve = fe
          })),
          I.ready)
  }
  function se() {
    ;(O && D && (F = true), (O = false), $())
  }
  function me() {
    ;(se(), (ie = null), (D = 0), A === 1 && (k = 1))
  }
  function X(fe, De, be = 0, xe = 0) {
    !fe ||
      !De ||
      (o && o.w === fe && o.h === De && o.top === be && o.bottom === xe) ||
      ((o = Sc(fe, De, be, xe)), (g = true))
  }
  function K(fe) {
    let De = Co.indexOf(fe.focus),
      be = fe.result && De >= 0
    ;(be || fe.still || De !== R) && se()
    let xe = fe.sky || 'night',
      tt = Number(fe.avatar) || 0
    ;((u !== xe || _ !== !!be || (be && De !== R)) && (g = true),
      d && y !== tt && (gs(d.root), (d = null)),
      R !== De && ((F = true), (E = !!l && De >= 0 && !be && !fe.still)),
      (u = xe),
      (y = tt),
      (_ = !!be),
      (R = De),
      (f = !!fe.still),
      (De >= 0 || C < 0 || !A || f || M >= o?.w) && (M = fe.aside || 0),
      (f || _ || !l) &&
        ((ie = null),
        (G = null),
        (V = false),
        (J = 1),
        (D = 0),
        (C = R),
        (A = C === -1 ? 0 : 1),
        (k = A),
        (L = 0)),
      C === -1 && R >= 0 && (C = R))
  }
  function ae() {
    l && (gs(l), p.shadow.dispose?.(), (l = d = x = null))
  }
  function N() {
    ;(ae(), (m = _ ? R : -1), (l = et(n)))
    let fe = H1(u, m),
      De = u === 'night' || m === 2
    p = e5(l, fe, De)
    let be = o.wide
    c = { x: 0, y: 0.072, z: W1(o.hub, o) }
    let xe = be ? 1.06 : 1
    ;((x = o.zones.map(({ id: tt, x: Ae, y: rt }, H) => {
      let U = (H ? 1.77 : 2.16) * xe,
        j = { x: (Ae - o.w / 2) / o.unit, z: W1(rt, o), radius: U }
      if (_ && H !== R) return j
      let te = [3.03, 2, 1.97][H] * xe,
        ue = j.z - c.z,
        ee = Math.hypot(j.x, ue)
      j.yaw = Math.atan2(-j.x, -ue)
      let Le = _ ? (H === 1 ? 0.33 : H === 2 ? -0.36 : 0) : j.yaw,
        Me = Gt(1 - te / ee)
      return (
        (j.end = { x: j.x * Me, z: c.z + ue * Me }),
        (j.length = ee * Me),
        (j.bearing = Math.atan2(j.x, ue)),
        (j.city = N1(l, t, tt, H, xe, Le, j)),
        j.city.root.position.set(j.x, 0, j.z),
        _ || (j.road = O1(l, c, j, 1.97, te, H)),
        j
      )
    })),
      (h = _ ? null : F1(l, 0, c.z, 1)),
      (v = G1(l, o, x, fe, De, m, c.z)),
      (g = false))
  }
  function ge(fe) {
    if (((L = 0), C < 0 || f || _)) return
    let De = R === C
    if (
      (ie &&
        (O || !De || ie.release > 0
          ? ((ie.release += fe / 0.16), (!ie.pose || ie.release >= 1) && (ie = null))
          : k === 1 && ((ie.age += fe), (ie.pose = Pd(ie.age, true)), ie.pose || (ie = null))),
      D && (!O || !De))
    ) {
      D = Gt(D - fe / 0.48)
      return
    }
    if (V === De) {
      V = !De
      let tt = x[C],
        Ae = $1(V ? tt.yaw : tt.bearing, A),
        rt = Xd(Ae - _e.yaw)
      ;((G =
        Math.abs(rt) > 0.035
          ? { from: _e, delta: rt, u: 0, duration: 0.09 + (0.17 * Math.abs(rt)) / Rt }
          : null),
        G && (J = 0),
        (k = 0))
    }
    if (G) {
      if (((G.u = Gt(G.u + fe / G.duration)), G.u < 1)) return
      G = null
      return
    }
    if (((J = Gt(J + fe / 0.12)), De && A === 1)) {
      O ? (k > 0 ? (k = Gt(k - fe / 0.26)) : (D = Gt(D + fe / 0.89))) : (k = Gt(k + fe / 0.31))
      return
    }
    k = 0
    let be = De ? (C === 0 ? 0.93 : 0.8) : R >= 0 ? 0.63 : C === 0 ? 1.38 : 1.26,
      xe = Gt(A + ((De ? 1 : -1) * fe) / be)
    ;(De && xe === 1 && !O && (ie = { age: 0, release: 0, pose: null }),
      (L = Math.sign(xe - A)),
      E && De && A < Io && xe >= Io && ((E = false), i?.()),
      (A = xe),
      !A && !De && ((C = R), (L = 0), (V = false), (J = 1)))
  }
  function Re(fe) {
    if (!o) return
    let De = S == null ? 0 : Gt((fe - S) / 1e3, 0, F ? 0.033 : 0.144)
    ;((F = false), (S = fe), g && N(), f || ((T += De), ge(De)))
    let be = f ? 2 : T,
      xe = ze(A),
      tt = ze(D),
      Ae = Gt((A - 0.09) / 0.87),
      rt = ze(Ae),
      H = ze((A - 0.3) / 0.25),
      U = { x: 0, z: 0 },
      j = 0,
      te = qd,
      ue = o.unit,
      ee = 0.5,
      Le = 0.5,
      Me = { ...c }
    if (C >= 0) {
      let we = x[C],
        Fe = M > 0 && !_,
        Pe =
          Math.min(
            ((o.w - M) * 0.75) / (C === 0 ? 5.28 : 4.74),
            o.h * (_ ? 0.046 : Fe ? 0.103 : C === 0 ? 0.052 : 0.059),
          ) / o.unit
      ;((ue = o.unit * Math.pow(Pe, xe)),
        (Me.x = we.end.x * rt),
        (Me.z = ct(c.z, we.end.z, rt)),
        (Me.y =
          0.042 +
          0.03 * (1 - ze((rt * we.length - 0.46) / 0.27)) +
          0.023 * ze((0.8 - (1 - rt) * we.length) / 0.25)),
        (U = { x: we.x * xe, z: we.z * xe }),
        (te = ct(qd, _ ? 0.412 : C === 0 ? 0.5 : 0.41, xe)),
        (j = (_ ? [0, -0.23, 0.23][C] : we.yaw) * xe),
        (ee = ct(0.5, 0.5 - (M * 0.5) / o.w, xe)),
        (Le = ct(0.5, _ ? 0.262 : Fe ? 0.553 : 0.294, xe) - (!_ && !Fe ? 0.054 * Math.sin(Rt * xe) : 0)),
        _ || we.road.focus(rt, Math.sin(rt * Rt)),
        D &&
          (Object.assign(Me, we.city.gate(tt)),
          (U.x = ct(we.x, Me.x, tt)),
          (U.z = ct(we.z, Me.z, tt)),
          (te = ct(te, 0.285, tt)),
          (ee = ct(ee, 0.5, tt)),
          (Le = ct(Le, 0.59, tt)),
          (ue *= 1 + (Fe ? 0.82 : 1.26) * tt)))
    }
    if (!_) {
      d || (d = t5(l, y, 1.03))
      let we = x[C],
        Fe = ze(k),
        We = Math.sin(Rt * Fe),
        Pe = D ? Gt(Math.min(D, 1 - D) * 6) : We > 1e-3 ? 0.34 * We : L ? Gt(Math.min(A, 1 - A) * 8) * J : 0,
        lt = we ? $1(V ? we.yaw : we.bearing + (C === 1 ? Rt : -Rt) * Fe, A) : Po,
        W = Fe,
        Ue = C === 0 ? 2.5 : 2,
        ke = ct(Ae, rt, 0.2) * Ue,
        Ke = ct(D, tt, 0.2) * (C === 0 ? 2 : 1.5),
        Te = -(ke + Fe + Ke) * Lt
      if (
        (V
          ? ((W = Math.max(0, _e.look - De / 0.36)),
            (Te = rt * Ue * Lt),
            (Pe *= 0.87 * ze((A - 0.07) / 0.15) * ze((1 - A) / 0.16)))
          : L && (Pe *= 0.9 * ze(Ae / 0.16) * ze((1 - Ae) / 0.16)),
        G)
      ) {
        let { from: Ze, delta: Je, u: jt } = G,
          wt = ze(jt)
        ;((lt = Ze.yaw + Je * wt),
          (W = Ze.look * (1 - wt)),
          (Te = Ze.phase - Rt * wt),
          (Pe = Ze.stride * (1 - ze(jt * 2)) + 0.23 * Math.sin(wt * Rt)))
      }
      let ve = we && !V ? 0.09 * Xd(we.bearing - Po) * Math.sin(Rt * q1(A)) : 0
      ;(d.walk(Me, lt, Te, Pe, be, ve, xe, D, W, ie),
        G && (d.head.rotation.y = ct(G.from.glance, d.head.rotation.y, ze(G.u))),
        (_e = { yaw: d.root.rotation.y, look: W, glance: d.head.rotation.y, stride: Pe, phase: Te }),
        h.dim(1 - ze((A - 0.55) / (Io - 0.55))))
    }
    for (let [we, Fe] of x.entries()) {
      if (!Fe.city || (Fe.city.update(be), _)) continue
      let We = we === C || C < 0 ? 1 : 1 - ze((A - 0.32) / 0.57)
      ;(Fe.city.dim(We),
        we !== C && Fe.road.focus(0, 0),
        Fe.road.dim(We),
        Fe.road.extend(we === C ? H : 0, we === C ? ze((A - 0.65) / (Io - 0.65)) : 0))
    }
    ;((!b || fe - w >= 15e3) && ((b = uc()), (w = fe)),
      p.position.set(14 * b.x, 12 + 10 * b.altitude, 6),
      p.color
        .set(16753764)
        .lerp(a, b.white)
        .lerp(s, 1 - b.day),
      (p.intensity = 1.81 + 0.28 * b.day),
      v(be, b))
    let Be = o.w / ue,
      qe = o.h / ue
    ;((r.left = -ee * Be), (r.right = Be * (1 - ee)), (r.top = Le * qe), (r.bottom = -(1 - Le) * qe))
    let ye = Et(U.x, 0, U.z)
    ;(r.position.set(
      ye.x + 42 * Math.sin(j) * Math.cos(te),
      42 * Math.sin(te),
      ye.z + 42 * Math.cos(j) * Math.cos(te),
    ),
      r.lookAt(ye),
      r.updateProjectionMatrix(),
      r.updateMatrixWorld(true),
      e(n, r, m < 0 ? (u === 'dusk' ? 0 : 1) : m, be, null, 0, 0),
      O && D === 1 && $())
  }
  function Xe() {
    return f || _
      ? false
      : ie || G || R !== C || D !== (O ? 1 : 0)
        ? true
        : C >= 0 && (A < 1 || k !== (O ? 0 : 1))
  }
  return {
    resize: X,
    accept: K,
    frame: Re,
    active: Xe,
    enter: Q,
    cancelEntry: se,
    progress: () => A,
    atLanding: () => C === R && A >= Io,
    pause() {
      ;(me(), (E = false), (S = null), (w = -1 / 0))
    },
    dispose() {
      ;(me(), ae())
    },
  }
}
function Z1(e, t, i) {
  let r = e.parentElement,
    n = r.querySelector('.lobby-foot'),
    a = r.querySelector('.welcome'),
    s = Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),
    o = X1((...I) => h(...I), Mc, t),
    l,
    c,
    h,
    d,
    p = 0,
    x = 0,
    v = '',
    m = false,
    g = false,
    u = false,
    y,
    f = () => u || g || document.hidden || !e.isConnected
  function _(I) {
    if (y) return y.ready
    if (f() || !c || l.still || l.result || l.focus !== I) return null
    let F = (y = {})
    ;((F.ready = new Promise((V) => {
      F.finish = () => {
        y === F && ((y = null), clearTimeout(F.timer), V())
      }
    })),
      (F.timer = setTimeout(F.finish, 2500)))
    try {
      ;(Promise.resolve(o.enter()).then(F.finish, F.finish), p || (p = requestAnimationFrame(A)))
    } catch {
      F.finish()
    }
    return F.ready
  }
  function M() {
    ;(y?.finish(), u || o.cancelEntry())
  }
  function b() {
    ;(p && cancelAnimationFrame(p), (p = 0))
  }
  function w() {
    ;(y?.finish(), b(), o.pause())
  }
  function E() {
    ;(d?.removeEventListener('webglcontextlost', S),
      h?.dispose?.(),
      c?.dispose?.(),
      c?.forceContextLoss?.(),
      (c = h = null),
      (v = ''))
  }
  function S(I) {
    ;(I.preventDefault(), u || (E(), (m = true), L(l)))
  }
  function T() {
    let I = e.getBoundingClientRect(),
      F = Math.round(I.width),
      V = Math.round(I.height)
    if (!F || !V) return false
    let G = a ? Math.round(a.getBoundingClientRect().bottom - I.top) + 7 : 0,
      J = n ? Math.round(I.bottom - n.getBoundingClientRect().top) + 8 : 0,
      _e = Sc(F, V, G, J)
    s.forEach((se, me) => {
      let { left: X, top: K, width: ae, height: N } = _e.zones[me],
        ge = 'left:' + X + 'px;top:' + K + 'px;width:' + ae + 'px;height:' + N + 'px'
      se.getAttribute('style') !== ge && se.setAttribute('style', ge)
    })
    let ie = 0
    if (l.result) {
      let se = r.querySelector('.play-surface')?.getBoundingClientRect()
      se && (ie = Math.max(0, F - se.width - 2 * (se.left - I.left)))
    } else if (l.focus && (F >= 850 || (F > V && V <= 470))) {
      let se = document.querySelector('dialog[open][data-kind=config]')
      se && (ie = se.offsetWidth + Math.min(F * 0.062, 84))
    }
    ;(o.resize(F, V, G, J),
      o.accept({ ...l, aside: ie }),
      c ||
        ((d = document.createElement('canvas')),
        ([c, h] = _c(d, m)),
        m || d.addEventListener('webglcontextlost', S),
        (e.dataset.surface = m ? 'cpu' : 'gl')))
    let $ = Math.min(devicePixelRatio || 1, 1.75, 1640 / Math.max(F, V)),
      Q = [F, V, $].join('/')
    return (Q !== v && (c.setPixelRatio($), c.setSize(F, V, false), (v = Q)), true)
  }
  function C(I) {
    ;(o.frame(I), d.parentElement !== e && e.replaceChildren(d))
    let F = o.active() ? 'walking' : 'rest'
    e.dataset.motion !== F && (e.dataset.motion = F)
    let V = !l.focus && o.progress() > 0.18
    ;(e.classList.contains('returning') !== V && e.classList.toggle('returning', V),
      l.focus && !l.result && o.atLanding?.() && i?.(l.focus),
      (x = I))
  }
  function R() {
    if ((w(), E(), !m)) return ((m = true), L(l))
    ;((e.dataset.surface = 'unavailable'),
      e.classList.remove('returning'),
      l.focus && !l.result && i?.(l.focus))
  }
  function A(I) {
    if (((p = 0), f())) return w()
    let F = o.active() ? (m ? 20 : 60) : m ? 6 : 20
    if (I - x > 1e3 / F - 1)
      try {
        C(I)
      } catch {
        return R()
      }
    l.still || (p = requestAnimationFrame(A))
  }
  function L(I, F = g) {
    if (((l = I), (g = F), !I || f())) return w()
    ;(l.still || l.result) && y?.finish()
    try {
      if (!T()) return
      C(performance.now())
    } catch {
      return R()
    }
    !p && !l.still && (p = requestAnimationFrame(A))
  }
  let D = () => L(l),
    k = typeof ResizeObserver < 'u' ? new ResizeObserver(D) : null
  for (let I of [e, a, n]) I && k?.observe(I)
  ;(document.addEventListener('visibilitychange', D),
    window.addEventListener('resize', D),
    window.addEventListener('pagehide', w),
    window.addEventListener('pageshow', D))
  function O() {
    ;((u = true),
      w(),
      k?.disconnect(),
      document.removeEventListener('visibilitychange', D),
      window.removeEventListener('resize', D),
      window.removeEventListener('pagehide', w),
      window.removeEventListener('pageshow', D),
      o.dispose(),
      E(),
      e.replaceChildren(),
      e.removeAttribute('data-motion'),
      e.classList.remove('returning'))
  }
  return { host: e, update: L, enter: _, cancelEntry: M, deferDraw: b, dispose: O }
}
var Tc = [
  [0, 'night', '今夜玩哪一局？'],
  [5, 'dawn', '早安，开一局？'],
  [10, 'day', '今天玩哪一局？'],
  [17, 'dusk', '傍晚，来一局？'],
  [20, 'night', '今晚玩哪一局？'],
]
function Do(e = /* @__PURE__ */ new Date()) {
  let t = e.getHours(),
    i = Tc.length - 1
  for (; i && t < Tc[i][0];) i--
  let [, r, n] = Tc[i]
  return { id: r, title: n, file: (r === 'night' ? 'wintergarden' : r) + '.webp' }
}
