// Midnight Crossing • a continuous toy diorama from the quay to the moon.
// Everything a foot or the stretcher can touch is built from the simulation.
import * as T from 'three'
import { Parts, C, bright } from './geometry.js'
import { CARRY_CHECKPOINTS, CARRY_LENGTH, carryRoad, carryHazards } from './carry.js'

const pi = Math.PI
const brass = 0xf7ba56,
  light = 0xffe9a1,
  red = 0xcf3945,
  ink = 0x1e213a,
  jade = 0x168988
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))
const gate = carryRoad(CARRY_LENGTH + 3.48)
const eyeHeight = gate.y + 4.206
const hash = (i) => {
  const n = Math.sin(91.486 * i + 72.98) * 47823.076
  return n - Math.floor(n)
}

// Give the little world a curved horizon. The playable foreground is
// unchanged. Only scenery more than 17 m ahead of the camera bends.
const curve = `
  void horizon(inout vec3 p){
    float d=max(cameraPosition.z - p.z - 17.,0.);
    p.y-=.023*d*d/(1.+.019*d);
  }
`
function paint(uniforms) {
  return new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      uniform float tick, progress, secured;
      uniform vec2 edgeRisk;
      uniform vec4 eyes;
      attribute vec3 tint;
      attribute vec2 dataFx;
      varying vec3 colorV;
      varying vec3 pV;
      varying float tag,lateral;
      ${curve}
      void main(){
        vec3 p=(modelMatrix*vec4(position,1.)).xyz;
        vec3 n=normalize(mat3(modelMatrix)*normal);
        pV=p;
        tag=dataFx.x;
        float glow=dataFx.y;
        lateral=dataFx.y;
        vec3 pigment=tint;
        float depth=cameraPosition.z-p.z;
        float climb=smoothstep(15.,104.,progress);
        if(tag< -2.5){
          float side=sign(p.x-eyes.x);
          float smile=side<0.?eyes.z:eyes.w;
          float delta=abs(p.x-eyes.x)-.363;
          p.x+=side*smile*delta*.92;
          p.y=mix(p.y,eyes.y+.059-abs(delta)*1.59+(p.y-eyes.y)*.33,smile);
        } else if(tag<-.5){
          float risk=tag< -1.5 ? edgeRisk.y : edgeRisk.x;
          float close=1.-smoothstep(2.18,4.65,abs(p.z+progress));
          pigment=mix(pigment,vec3(1.,.118,.127),risk*close*(.87+.13*cos(6.*tick)));
        } else if(tag>=10.){
          // Paired lamps turn mint at the exact checkpoint threshold.
          if(secured+.1>=tag-10. && glow>.75) pigment=vec3(.33,1.,.85);
        } else if(tag>3.5){
          p.y+=sin(tick*.82+tag*3.15)*.17;
        } else if(tag>1.5&&tag<2.5){
          pigment*=1.+.12*cos(4.2*tick+p.z*1.25);
        }
        vec3 L=normalize(vec3(.78,1.,-.47));
        vec3 fill=normalize(vec3(-.58,.19,.81));
        vec3 ambient=vec3(.48,.49,.69)+n.y*vec3(.16,.17,.12);
        vec3 lit=ambient + vec3(.46,.52,.69)*max(0.,dot(L,n))
                 +vec3(.35,.225,.14)*max(0.,dot(fill,n));
        if(tag>.5 && tag<1.5){
          glow=0.;
          lit+=vec3(.078,.041,.012)*(.5+.5*cos(p.z*1.047));
        }
        vec3 paint=mix(lit*pigment,pigment,glow);
        paint-=.42*max(paint-.86,0.);
        paint+=glow*glow*.092*pigment;
        float fog=smoothstep(12.,42.,depth)*.82;
        fog+=.37*smoothstep(8.,16.,cameraPosition.y-p.y);
        fog+=.29*smoothstep(7.,25.,abs(p.x-cameraPosition.x));
        vec3 haze=mix(vec3(.245,.302,.55),vec3(.44,.356,.61),climb);
        colorV=mix(paint,haze,clamp(fog,0.,.93)*(1.-.35*glow));
        horizon(p);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `
      varying vec3 colorV;
      varying vec3 pV;
      varying float tag,lateral;
      uniform float tick;
      void main(){
        vec3 paint=colorV;
        vec3 cell=floor(pV*vec3(7.,18.,21.));
        float grain=fract(52.982*fract(dot(cell,vec3(.06711,.00583,.0282))));
        if(tag>2.5&&tag<3.5){
          float foam=fract(dot(floor(pV.xz*7.),vec2(.14,.66))+floor((pV.y+tick*4.)*3.)*.061);
          paint+=vec3(.14,.24,.28)*smoothstep(.77,1.,foam);
        }
        if(tag>.5&&tag<1.5){
          float edge=abs(lateral);
          vec2 delta=vec2((1.-edge)*2.2,sin(pV.z*.523599)*1.44);
          float pool=max(0.,1.-length(delta));
          paint*=.975-.135*smoothstep(.81,.985,edge);
          paint+=vec3(.411,.208,.063)*pool*pool;
          float fleck=fract(52.982*fract(dot(floor(pV.xz*vec2(1.36,29.)),vec2(.06711,.00583))));
          paint*=.956+fleck*.088;
          vec2 stud=vec2((edge-.858)*2.39,fract(pV.z)-.25);
          if(max(abs(stud.x),abs(stud.y))<.034) paint*=.45;
        }
        gl_FragColor=vec4(paint*(.979+grain*.042),1.);
      }`,
  })
}

function sky(scene, uniforms) {
  const mat = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    vertexShader: `
      varying vec2 coord;
      varying float aspect;
      void main(){
        coord=uv;
        aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
        gl_Position=vec4(position.xy,1.,1.);
      }`,
    fragmentShader: `
      uniform float tick, progress;
      varying vec2 coord;
      varying float aspect;
      float rnd(vec2 k){return fract(52.982*fract(dot(k,vec2(.06711,.00583))));}
      void main(){
        float climb=smoothstep(0.,104.,progress);
        vec2 p=floor(vec2((coord.x-.5)*aspect,coord.y)*414.)/414.;
        float x=p.x+cameraPosition.x*.005, y=p.y;
        vec3 horizon=mix(vec3(.34,.46,.69),vec3(.92,.45,.48),climb);
        vec3 zenith=mix(vec3(.055,.068,.221),vec3(.111,.062,.244),climb);
        vec3 col=mix(horizon,zenith,smoothstep(.68,1.06,y));
        // A ribbon of stardust above three parallax mountain ridges.
        float wave=.884+.056*sin(5.4*x+tick*.08)+.025*sin(12.*x+.03*tick);
        float aurora=max(0.,1.-abs(y-wave)*9.);
        col+=aurora*aurora*mix(vec3(.04,.196,.186),vec3(.075,.21,.24),climb)
             *(.73+.27*sin(x*31.+.33*tick));
        vec2 cell=vec2(x,y)*39.;
        float r=rnd(floor(cell));
        vec2 d=abs(fract(cell)-.5);
        float star=step(.86,r)*(1.-smoothstep(.017,.111,length(d)));
        if(r>.978) star+=max(0.,1.-min(d.x,d.y)*17.)*max(0.,1.-max(d.x,d.y)*3.);
        col+=vec3(.91,.84,.75)*star*(.78+.22*sin(tick*2.1+r*242.));
        float radius=min(.079,aspect*.108);
        vec2 m=(p-vec2(min(aspect*.274,.475)-cameraPosition.x*.004,.884+.01*climb))/radius;
        float md=length(m);
        col+=vec3(.32,.20,.085)*max(0.,1.-md*.29)*max(0.,1.-md*.29);
        if(md<=1.){
          col=vec3(1.,.934,.717)+m.y*.045;
          if(length(m-vec2(-.31,-.28))<.18||length(m-vec2(.39,.27))<.12||
             length(m-vec2(-.44,-.06))<.07) col-=vec3(.018,.046,.09);
        }
        for(int i=0;i<3;i++){
          float k=float(i);
          float u=floor((x*7.+k*1.64+cameraPosition.x*.023*k+.002*progress*k)*13.)/13.;
          float ridge=.726-.082*k+.077*sin(u*1.61)+.044*sin(u*3.08)+rnd(vec2(u,k))*.036;
          if(y<ridge) {
            col=mix(vec3(.219,.274,.515),vec3(.094,.126,.29),k*.5)
                   +vec3(.105,.044,.086)*climb+vec3(.09,.083,.12)*min(1.,(ridge-y)*7.);
            if(y<ridge-.014&&y>.56&&rnd(floor(vec2((x+.02*k)*204.,y*192.)))>.969)
              col+=vec3(.58,.31,.041)*(1.-.69*climb);
          }
        }
        gl_FragColor=vec4(col,1.);
      }`,
  })
  const backdrop = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  backdrop.renderOrder = 100
  backdrop.frustumCulled = false
  scene.add(backdrop)
}

function sea(scene, uniforms) {
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
      varying vec3 point;
      uniform float tick, progress;
      float rnd(vec2 k){return fract(52.982*fract(dot(k,vec2(.06711,.00583))));}
      void main(){
        float depth=cameraPosition.z-point.z;
        float cloud=smoothstep(31.,73.,progress);
        float x=point.x, z=point.z;
        vec2 cell=floor(vec2(x*1.52+.27*tick+sin(floor(z*5.)*21.4),z*6.5));
        float h=rnd(cell);
        float shine=pow(max(0.,1.-abs((x-cameraPosition.x*.73)-depth*.35)/(.29*depth+.5)),2.);
        float wave=.55+.45*sin(1.75*tick+74.*h);
        vec3 water=mix(vec3(.034,.129,.243),vec3(.103,.297,.413),wave*.245+shine*.61);
        water+=vec3(.32,.53,.52)*smoothstep(.87,1.,h)*(.38+shine)*wave;
        water+=vec3(.78,.59,.34)*shine*smoothstep(.57,1.,wave);
        float harbor=pow(max(0.,1.-abs(abs(x)-7.8)*.38),3.);
        water+=vec3(.58,.32,.11)*harbor*smoothstep(.71,1.,wave)*(1.-smoothstep(10.,28.,progress));
        vec2 mist=floor(point.xz*2.)*.5;
        float tufts=.5+.23*sin(mist.x*.44+tick*.11)+.2*cos(mist.y*.32)+.13*sin((mist.x+mist.y)*.87);
        vec3 vapor=mix(vec3(.163,.191,.373),vec3(.422,.48,.654),floor(tufts*6.)/6.);
        vec3 col=mix(water,vapor,cloud);
        col=mix(col,mix(vec3(.211,.29,.456),vec3(.431,.366,.549),cloud),smoothstep(15.,50.,depth));
        gl_FragColor=vec4(col,1.-smoothstep(17.,44.,depth));
      }`,
  })
  const sheet = new T.Mesh(new T.PlaneGeometry(196, 174), material)
  sheet.renderOrder = -1
  sheet.rotation.x = -pi / 2
  sheet.position.set(0, -4.6, -60)
  scene.add(sheet)
  return (s) => {
    sheet.position.y = -4.6 + Math.max(0, carryRoad(s).y - 6.8)
  }
}

// Batch every practical light into one set of additive billboards. Depth
// testing keeps the lantern bloom behind the carriers and the bridge.
function glows(scene, uniforms, points) {
  const g = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1))
  g.setAttribute(
    'lamp',
    new T.InstancedBufferAttribute(new Float32Array(points.flatMap((p) => p.slice(0, 4))), 4),
  )
  g.setAttribute(
    'lampColor',
    new T.InstancedBufferAttribute(new Float32Array(points.flatMap((p) => p.slice(4))), 3),
  )
  g.instanceCount = points.length
  const m = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform float tick;
      attribute vec4 lamp;
      attribute vec3 lampColor;
      varying vec3 radiance;
      varying vec2 local;
      ${curve}
      void main(){
        vec3 p=lamp.xyz;
        float d=cameraPosition.z-p.z;
        horizon(p);
        vec4 eye=viewMatrix*vec4(p,1.);
        eye.xy+=position.xy*lamp.w;
        eye.z+=min(.34,lamp.w*.18);
        gl_Position=projectionMatrix*eye;
        radiance=lampColor*(.91+.09*sin(2.*tick+p.x))*(1.-smoothstep(17.,39.,d));
        local=uv*2.-1.;
      }`,
    fragmentShader: `
      varying vec3 radiance;
      varying vec2 local;
      void main(){
        float v=max(0.,1.-length(local));
        gl_FragColor=vec4(radiance,v*v*v);
      }`,
  })
  const glow = new T.Mesh(g, m)
  glow.frustumCulled = false
  scene.add(glow)
}
function lamp(b, lights, x, y, z, span = 1.68, cool = false) {
  const p = new T.Vector3(x, y, z).applyMatrix4(b.mat)
  lights.push([p.x, p.y, p.z, span, ...(cool ? [0.185, 0.465, 0.61] : [0.63, 0.314, 0.074])])
}
function lantern(b, lights, x, y, z, k = 1, cool = false) {
  b.box(x, y, z, 0.35 * k, 0.51 * k, 0.35 * k, cool ? 0x83fff4 : 0xffb642, 0.98)
  b.box(x, y, z, 0.274 * k, 0.381 * k, 0.375 * k, cool ? 0xc1fff3 : 0xffe692, 0.99)
  for (const s of [-1, 1]) b.box(x, y + s * 0.28 * k, z, 0.43 * k, 0.084 * k, 0.43 * k, brass, 0.21)
  b.box(x, y + 0.362 * k, z, 0.27 * k, 0.11 * k, 0.27 * k, ink)
  b.box(x, y - 0.374 * k, z, 0.116 * k, 0.15 * k, 0.116 * k, red)
  lamp(b, lights, x, y, z, 2.42 * k, cool)
}

function roadPoint(s, across = 0, height = 0) {
  const r = carryRoad(s)
  return [r.x + across * (r.width / 2), r.y + height, r.z]
}
const up = [0, 1, 0]
function strip(b, a, c, u, v, h, col, emission = 0) {
  b.face([roadPoint(a, u, h), roadPoint(a, v, h), roadPoint(c, v, h), roadPoint(c, u, h)], col, emission, up)
}
function chevron(b, s, wide, c) {
  const at = (z, x, h) => roadPoint(s + z, x * wide, h)
  for (const side of [-1, 1]) {
    b.face(
      [at(-0.16, side, 0.031), at(0.17, 0, 0.031), at(0.38, 0, 0.031), at(0.05, side, 0.031)],
      c,
      0.66,
      up,
    )
  }
}
function deck(b, a) {
  const c = a + 0.5
  const r = carryRoad(a + 0.25),
    section = r.section
  const col = [0x965640, 0x687598, 0x934444, 0x87a9ad][section]
  const fas = [0x603e43, 0x30415b, 0x64364b, 0x225e65][section]
  b.bone = 1
  strip(b, a, c, -1, 1, -0.035, fas)
  const n = section % 2 === 0 ? 1 : 3
  const joint = n === 1 ? 0 : a % 1 === 0 ? 0.153 : -0.153
  for (let j = 0; j < n; j++) {
    const u = j === 0 ? -1 : -1 + (2 * j) / n + joint + 0.004
    const v = j === n - 1 ? 1 : -1 + (2 * (j + 1)) / n + joint - 0.004
    const tint = bright(col, 0.948 + 0.124 * hash(a + 42 * j))
    strip(b, a + 0.011, c - 0.01, u, v, 0, tint)
    strip(b, a + 0.011, a + 0.036, u, v, 0.006, bright(tint, 1.175))
  }
  b.bone = 0
  for (const k of [-1, 1]) {
    const edge = (s, h) => roadPoint(s, k, h)
    b.face([edge(a, -0.42), edge(c, -0.42), edge(c, 0), edge(a, 0)], fas, 0, [k, 0, 0])
    b.face([edge(a, -0.17), edge(c, -0.17), edge(c, -0.085), edge(a, -0.085)], brass, 0.35, [k, 0, 0])
    const inner = 1 - 0.41 / r.width
    strip(b, a, c, k, k * inner, 0.009, ink)
    b.bone = k < 0 ? -1 : -2
    strip(b, a, c, k * 0.993, k * (1 - 0.188 / r.width), 0.013, brass, 0.93)
    if (a % 1 === 0)
      strip(b, a + 0.055, c - 0.055, k * (1 - 0.242 / r.width), k * (1 - 0.335 / r.width), 0.014, light, 0.71)
    b.bone = 0
  }
}
function crossing(b, lights, s) {
  const { x, y, z, width } = carryRoad(s)
  const finish = s === CARRY_LENGTH
  const start = s === 0
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 16; j++) {
      const u = j / 8 - 1
      strip(b, s - 0.24 + 0.24 * i, s + 0.24 * i, u, u + 0.125, 0.026, (j + i) % 2 ? ink : light, 0.46)
    }
  for (const side of [-1, 1]) {
    const cx = x + side * (width * 0.5 + 0.77)
    b.box(cx - side * 0.53, y - 0.318, z, 0.97, 0.244, 0.436, ink)
    b.box(cx, y - 0.21, z, 0.65, 0.78, 0.67, ink)
    b.box(cx, y + 0.32, z, 0.265, 1.49, 0.265, red)
    for (const h of [0.1, 0.66, 0.84]) b.box(cx, y + h, z, 0.353, 0.091, 0.351, brass)
    b.bone = s + 10
    lantern(b, lights, cx, y + 1.27, z, 1.23, start)
    b.bone = 0
    if (!finish) {
      b.box(cx, y + 2.17, z, 0.104, 1.16, 0.104, brass)
      for (let j = 0; j < 4; j++)
        b.box(
          cx + side * (0.51 - j * 0.083),
          y + 2.56 - j * 0.129,
          z,
          1 - j * 0.164,
          0.13,
          0.071,
          j % 2 ? brass : red,
        )
    }
  }
}
function braces(b, lights, s) {
  const r = carryRoad(s)
  const w = r.width
  const timber = r.section === 2 ? 0x824158 : 0x45354b
  b.box(r.x, r.y - 0.413, r.z, w + 0.52, 0.294, 0.335, timber)
  for (const k of [-1, 1]) {
    const x = r.x + k * (w / 2 + 0.103)
    if (r.section < 2 || s % 9 === 0) {
      const h = r.y + 7
      b.box(x - k * 0.47, r.y - h / 2 - 0.48, r.z, 0.401, h, 0.423, ink)
      b.line([x - k * 0.47, r.y - 2.25, r.z], [x - k * 1.78, r.y - 0.5, r.z], 0.245, timber)
    }
    b.box(x, r.y - 0.26, r.z, 0.24, 0.52, 0.361, brass, 0.27)
    if (s % 6 === 0) {
      b.box(x + k * 0.097, r.y - 0.18, r.z, 0.33, 0.44, 0.42, ink)
      b.box(x + k * 0.097, r.y + 0.057, r.z, 0.268, 0.114, 0.3, light, 1)
      lamp(b, lights, x + k * 0.097, r.y + 0.105, r.z, 1.61)
    }
    if (r.section === 2) {
      let prev = [x, r.y - 0.28, r.z]
      for (let i = 1; i <= 6; i++) {
        const p = roadPoint(s + i / 2, k, -0.28 - 0.68 * Math.sin((pi * i) / 6))
        p[0] += 0.103 * k
        b.line(prev, p, 0.078, brass)
        prev = p
        if (i === 3) lantern(b, lights, p[0], p[1] - 0.27, p[2], 0.9)
      }
    }
  }
}

// Obstacles follow the server dimensions. A jump bar stays low with a
// diagonal warning stripe. A soft-faced mallet rides a flush lateral rail.
function jumpBar(o) {
  const b = new Parts()
  b.box(0, o.h / 2, 0, o.w, o.h, o.d, red, 0.26)
  const n = Math.round(o.w / 0.59),
    span = o.w / n
  for (let i = 0; i < n; i++) {
    const x = i * span - o.w / 2
    const z = o.d * 0.5 + 0.008
    b.face(
      [
        [x, 0, z],
        [x + span * 0.45, 0, z],
        [x + span * 0.82, o.h, z],
        [x + span * 0.37, o.h, z],
      ],
      light,
      0.88,
      [0, 0, 1],
    )
    b.box(x + span * 0.59, o.h + 0.002, 0, span * 0.45, 0.016, o.d, light, 0.91)
  }
  for (const k of [-1, 1]) {
    const x = k * (o.w / 2 - 0.041)
    b.box(x, o.h * 0.52, 0, 0.195, o.h * 1.04, 0.29, ink)
    b.box(x, o.h * 1.085, 0, 0.21, 0.05, 0.317, brass, 0.96)
  }
  return b
}
function mallet(o) {
  const b = new Parts(),
    w = o.w,
    h = o.h,
    d = o.d
  b.box(0, 0.07, 0, w * 0.67, 0.14, d * 0.73, ink)
  b.box(0, 0.407, 0, 0.255, 0.673, 0.329, brass)
  for (let i = 0; i < 3; i++) b.box(0, 0.19 + i * 0.111, 0, 0.393, 0.069, 0.402, i % 2 ? ink : light)
  b.box(0, h * 0.643, 0, w * 0.893, h * 0.707, d, 0xd73756, 0.24)
  b.box(0, h * 0.653, 0, w * 0.798, h * 0.54, d + 0.02, 0xf36155, 0.21)
  b.box(0, h * 0.942, 0, w * 0.8, 0.077, d + 0.024, 0xff9282, 0.53)
  for (const s of [-1, 1]) {
    b.box(s * (w / 2 - 0.081), h * 0.641, 0, 0.162, h * 0.575, d - 0.065, 0x882746)
    b.box(s * (w / 2 - 0.165), h * 0.643, 0, 0.071, h * 0.708, d + 0.029, brass, 0.66)
    b.line([s * 0.274, 1.306, d / 2 + 0.039], [s * 0.122, 1.201, d / 2 + 0.039], 0.067, ink)
    b.line([s * 0.122, 1.201, d / 2 + 0.039], [s * 0.273, 1.155, d / 2 + 0.039], 0.066, ink)
    b.box(s * 0.292, 1.021, d / 2 + 0.035, 0.136, 0.062, 0.044, 0xb52d49)
  }
  b.box(0, 0.866, d / 2 + 0.027, 0.373, 0.172, 0.045, ink)
  b.box(0, 0.913, d / 2 + 0.052, 0.181, 0.073, 0.019, C.white)
  return b
}
function slideRail(b, o) {
  const at = -o.z
  const road = carryRoad(at)
  strip(b, at - 0.15, at + 0.15, -1, 1, 0.018, ink)
  for (const s of [-1, 1]) {
    strip(b, at + s * 0.109 - 0.022, at + s * 0.109 + 0.022, -1, 1, 0.026, brass, 0.74)
    for (const i of [0, 1]) {
      const x = road.x + s * (road.width / 2 - 0.39 - i * 0.32)
      for (const sign of [-1, 1]) {
        const end = carryRoad(at - sign * 0.221)
        b.line([x, road.y + 0.039, o.z], [x - s * 0.161, end.y + 0.039, end.z], 0.047, light)
      }
    }
  }
}

function island(b, x, y, z, w, d, tone = 0) {
  const turf = [0x277479, 0x3c7065, 0x65678c, 0x7a9eac][tone]
  const stone = [0x34416c, 0x303d61, 0x413760, 0x494977][tone]
  b.box(x, y - 0.22, z, w, 0.44, d, turf)
  b.box(x, y - 0.664, z, w + 0.15, 0.45, d + 0.15, bright(stone, 1.2))
  b.box(x, y - 7.76, z, w * 0.95, 14, d * 0.97, stone)
  for (let i = 0; i < 5; i++) {
    const k = hash(x + i * 2 + z)
    const h = 2 + k * 6
    b.box(
      x + w * (i - 2) * 0.194,
      y - h / 2 - 0.61,
      z + d * 0.49,
      w * 0.181,
      h,
      0.15 + k * 0.33,
      bright(stone, 0.7 + i * 0.074),
    )
  }
}
function pine(b, x, y, z, h, snow = false) {
  b.box(x, y + h * 0.31, z, h * 0.108, h * 0.62, h * 0.11, 0x553747)
  for (let i = 0; i < 4; i++) {
    const w = (0.665 - i * 0.144) * h
    const col = [0x12364a, 0x15505a, 0x196762, 0x297e73][i]
    b.box(x, y + h * (0.355 + i * 0.178), z, w, h * 0.208, w * 0.94, col)
    if (snow) b.box(x, y + h * (0.446 + i * 0.178), z, w * 0.94, h * 0.058, w * 0.92, 0xa5cacc)
  }
}
function cottage(b, lights, x, y, z, facing = 0) {
  b.at(x, y, z, facing, () => {
    b.box(0, 1.15, 0, 3.05, 2.3, 2.24, 0x76394b)
    for (let j = 0; j < 5; j++) {
      b.box(0, 2.37 + j * 0.242, 0, 3.53 - j * 0.617, 0.265, 2.73, 0x1f4962)
      for (const s of [-1, 1])
        b.box(s * (1.67 - j * 0.306), 2.371 + j * 0.242, 1.27, 0.19, 0.292, 0.313, brass)
    }
    b.box(0.75, 3.06, -0.4, 0.5, 1.69, 0.52, 0x4d344e)
    b.box(0.75, 3.93, -0.4, 0.61, 0.21, 0.61, red)
    for (const s of [-1, 1]) {
      b.box(s * 1.14, 1.221, 1.134, 0.506, 0.787, 0.083, 0xffc567, 0.9)
      b.box(s * 1.14, 1.221, 1.192, 0.055, 0.792, 0.061, ink)
      b.box(s * 1.14, 1.221, 1.196, 0.513, 0.054, 0.061, ink)
      b.box(s * 1.541, 1.221, 0, 0.051, 0.83, 0.73, 0xffb266, 0.93)
      lamp(b, lights, s * 1.14, 1.22, 1.16, 2.28)
    }
    b.box(0, 0.849, 1.13, 0.857, 1.699, 0.134, ink)
    b.box(0, 1.844, 1.312, 1.19, 0.182, 0.493, 0x2f6672)
  })
}
function lighthouse(b, lights, x, y, z) {
  for (let i = 0; i < 5; i++) {
    const d = 2.37 - i * 0.216
    b.box(x, y + 0.47 + i * 0.903, z, d, 0.94, d, i % 2 ? red : 0xffd9ad)
    if (i % 2 === 0) b.box(x, y + 0.461 + i * 0.903, z + d / 2, 0.342, 0.582, 0.085, ink)
  }
  b.box(x, y + 4.515, z, 2.175, 0.203, 2.175, ink)
  b.box(x, y + 4.667, z, 1.743, 0.12, 1.743, brass)
  b.box(x, y + 5.13, z, 1.351, 0.911, 1.351, 0xffdc77, 1)
  for (const s of [-1, 1])
    for (const k of [-1, 1]) b.box(x + s * 0.671, y + 5.13, z + k * 0.671, 0.109, 0.942, 0.113, ink)
  for (let j = 0; j < 4; j++)
    b.box(x, y + 5.702 + j * 0.213, z, 2.018 - 0.45 * j, 0.226, 2.018 - 0.45 * j, red)
  b.box(x, y + 6.611, z, 0.146, 0.477, 0.146, brass)
  b.box(x + 0.42, y + 6.761, z, 0.859, 0.319, 0.08, red)
  lamp(b, lights, x, y + 5.182, z + 0.635, 6.66)
}
function sailboat(b, x, z, size, id) {
  b.bone = 4 + id
  b.at(x, -4.36, z, 0.7 * id, () => {
    b.box(0, 0.033, 0, size * 1.551, 0.48, size * 0.711, 0x5e2c47)
    b.box(0, 0.32, 0, size * 1.821, 0.164, size * 0.85, brass)
    b.box(0, size * 0.971, 0, 0.074, size * 1.956, 0.074, 0x573339)
    for (let j = 0; j < 6; j++) {
      const w = size * (0.89 - j * 0.137)
      b.box(
        w * 0.49 + 0.047,
        0.525 + size * (0.17 + j * 0.217),
        0,
        w,
        0.237 * size,
        0.073,
        j === 1 ? red : C.white,
        0.21,
      )
      if (j < 5)
        b.box(
          -w * 0.346 - 0.066,
          0.525 + size * (0.1 + j * 0.176),
          0,
          w * 0.655,
          0.186 * size,
          0.073,
          0x8bdbce,
          0.22,
        )
    }
  })
  b.bone = 0
}
function harbor(b, lights) {
  island(b, -8.51, -1.42, -11.4, 5.4, 6.7)
  lighthouse(b, lights, -8.61, -1.42, -11.75)
  pine(b, -10.18, -1.42, -9.07, 2.47)
  pine(b, -6.72, -1.42, -13.82, 2.16)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const s = i * 6 + 1.5
      const x = side * (13.33 + hash(i * side) * 2.74),
        y = -2.11 + hash(s + side) * 2.58
      island(b, x, y, -s, 7.5, 6.08)
      cottage(b, lights, x - side * 1.13, y, -s, -side * 0.51)
      pine(b, x + side * 1.33, y, -s + 1, 2.93 + hash(i) * 3.3)
    }
    for (let i = 0; i < 3; i++) {
      const x = side * 7.71,
        z = -i * 5.8
      b.box(x, -2.744, z, 3.54, 0.399, 1.042, 0x814847)
      for (const k of [-1, 1]) {
        b.box(x + 1.478 * k, -3.747, z, 0.23, 2.999, 0.23, 0x342946)
        lantern(b, lights, x + 1.486 * k, -2.038, z, 0.839)
      }
    }
  }
  sailboat(b, 6.46, -9.61, 1.639, 0)
  sailboat(b, -5.18, -17.34, 1.35, 1)
  sailboat(b, 8.47, -19, 1.68, 2)
  sailboat(b, -6.51, -24.88, 1.81, 3)
}
function cascade(b, lights, x, y, z, side) {
  island(b, x, y, z, 5.386, 7.78, 1)
  b.bone = 3
  for (let j = 0; j < 5; j++) {
    const h = 14.62 + hash(j) * 3
    b.box(x + (j - 2) * 0.47, y - h / 2 + 0.02, z + 3.925, 0.464, h, 0.151, 0x35add5 + j * 0x090300, 0.3)
    b.box(x - side * 2.715, y - h / 2 + 0.024, z + j * 0.366, 0.157, h, 0.36, 0x4dc5dd, 0.38)
  }
  b.bone = 0
  pine(b, x + side * 1.39, y, z - 1.87, 3.15)
  pine(b, x - side * 0.36, y, z - 0.93, 2.46)
  lantern(b, lights, x - side * 1.891, y + 0.625, z + 1.86, 1.263, true)
}
function pineRavine(b, lights) {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const s = 26 + 6.55 * i
      const r = carryRoad(s)
      const x = side * (10.7 + hash(s) * 2.3) + r.x
      const y = r.y - 3.6 + hash(i * side) * 3.7
      island(b, x, y, -s, 6.3, 6.76, 1)
      for (let j = 0; j < 3; j++)
        pine(b, x + 1.67 * (j - 1), y, -s + Math.sin(j) * 2.45, 2.5 + hash(i * 2 + j) * 2.89)
    }
  }
  cascade(b, lights, 8.87, 2.03, -31.5, 1)
  cascade(b, lights, -12.48, 5.725, -41.19, -1)
  cascade(b, lights, 6.44, 4.382, -50.53, 1)
}
function lanternValley(b, lights) {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const s = 55 + i * 7.35
      const x = carryRoad(s).x + side * (9.248 + hash(s) * 3.429),
        y = carryRoad(s).y - 2.6 + hash(i * side) * 4.773
      island(b, x, y, -s, 4.708, 4.122, 2)
      pine(b, x + 1.19, y, -s - 0.28, 3.821, true)
      pine(b, x - 0.84, y, -s + 0.65, 2.141, true)
      b.box(x, y + 1.381, -s, 0.174, 2.76, 0.166, brass)
      lantern(b, lights, x, y + 2.896, -s, 1.42)
    }
    for (let j = 0; j < 27; j++) {
      const s = 52 + hash(j + side * 89) * 32
      const x = carryRoad(s).x + side * (4.817 + hash(j * 11 + side) * 12.12)
      const y = carryRoad(s).y - 6.216 + hash(31 * j + side) * 11.925
      const k = 0.72 + 0.861 * hash(271 + j)
      b.bone = 4 + hash(j) * 5
      b.box(x, y, -s, k * 0.418, k * 0.677, k * 0.413, j % 3 ? 0xff922f : 0x56edef, 0.97)
      b.box(x, y + 0.311 * k, -s, k * 0.45, k * 0.124, k * 0.45, light, 0.97)
      b.box(x, y - 0.321 * k, -s, k * 0.315, k * 0.117, k * 0.319, 0xffcd5a, 0.96)
      lamp(b, lights, x, y, -s, k * 2.784, j % 3 === 0)
      b.bone = 0
    }
  }
}
function eaves(b, x, y, z, w, d) {
  b.box(x, y, z, w, 0.193, d, brass)
  for (let i = 0; i < 5; i++) {
    const width = w * (1 - i * 0.131)
    const depth = d * (1 - i * 0.157)
    b.box(x, y + 0.181 + i * 0.196, z, width, 0.211, depth, i % 2 ? 0x155366 : jade)
    for (const s of [-1, 1])
      if (i < 3)
        b.box(x + s * (w / 2 - 0.1 + i * 0.261), y + 0.228 * (i + 1), z, 0.387, 0.29, depth, 0x18848a)
  }
  b.box(x, y + 1.112, z, w * 0.42, 0.11, d * 0.406, brass, 0.41)
}
function moonTower(b, lights, x, y, z) {
  island(b, x, y, z, 5.22, 5.37, 3)
  for (let level = 0; level < 2; level++) {
    const k = level * 0.68
    const base = y + level * 2.94
    b.box(x, base + 1.24, z, 3.63 - k, 2.47, 3.67 - k, 0x96374d)
    for (const s of [-1, 1]) {
      b.box(x + s * (1.52 - k / 2), base + 1.232, z + 1.77 - k / 2, 0.26, 2.52, 0.263, brass)
      for (let j = -1; j <= 1; j++) {
        b.box(x + j * 0.693, base + 1.37, z + s * (1.853 - k / 2), 0.459, 1.04, 0.085, 0xffbd62, 0.841)
        b.box(x + s * (1.838 - k / 2), base + 1.37, z + j * 0.686, 0.104, 1.02, 0.456, 0xffc36c, 0.894)
      }
    }
    eaves(b, x, base + 2.36, z, 5.534 - k, 4.88 - k)
  }
  lamp(b, lights, x, y + 4.24, z + 1.64, 5.52)
}
function palace(b, lights) {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const s = 85 + i * 8.85,
        r = carryRoad(s)
      const x = r.x + side * (10.72 + hash(i * 5) * 1.68)
      moonTower(b, lights, x, r.y - (i === 3 ? 1 : 3.995), -s)
      if (i === 3) continue
      island(b, x - side * 1.943, r.y - 3.433, -s - 4.11, 3.893, 3.691, 3)
      pine(b, x - side * 2.079, r.y - 3.433, -s - 4.43, 3.978, true)
    }
  }
  const { x, y, z } = gate
  for (const k of [-1, 1]) {
    b.box(x + k * 3.324, y + 1.891, z, 0.555, 3.794, 0.714, red)
    for (const h of [0.18, 0.504, 3.354, 3.629]) b.box(x + k * 3.324, y + h, z, 0.751, 0.196, 0.88, brass)
    lantern(b, lights, x + k * 2.534, y + 3.16, z, 1.641)
    b.box(x + k * 3.297, y + 5.214, z, 0.15, 1.72, 0.169, brass)
    for (let i = 0; i < 4; i++)
      b.box(x + k * (3.752 - 0.043 * i), y + 5.977 - i * 0.122, z, 0.914 - i * 0.112, 0.144, 0.079, red)
  }
  b.box(x, y + 3.835, z, 7.84, 0.42, 0.905, red)
  eaves(b, x, y + 4.084, z, 8.818, 1.867)
  // The brass moon wears a miniature of the sleeping king's crown.
  b.cyl(x, y + 4.043, z + 1.12, 1.039, 0.22, brass, 16, 'z', 0.826)
  b.cyl(x, y + 4.043, z + 1.254, 0.891, 0.082, light, 16, 'z', 0.926)
  for (const k of [-1, 1]) {
    b.box(x + k * 0.589, y + 4.978, z + 1.118, 0.443, 0.412, 0.23, brass, 0.841)
    b.box(x + k * 0.658, y + 5.226, z + 1.118, 0.285, 0.135, 0.241, ink)
    b.bone = -3
    for (let j = -1; j <= 1; j++)
      b.box(x + k * 0.363 + j * 0.044, eyeHeight, z + 1.323, 0.044, 0.224, 0.064, ink)
    b.bone = 0
    b.box(x + k * 0.542, y + 4.002, z + 1.324, 0.19, 0.083, 0.065, 0xf69052)
    b.box(x + k * 0.263, y + 3.844, z + 1.324, 0.113, 0.178, 0.068, ink)
  }
  b.at(
    x,
    y + 4.978,
    z + 1.293,
    0,
    () => {
      b.box(0, 0.137, 0, 0.795, 0.384, 0.202, red, 0.47)
      b.box(0, 0, 0.071, 0.945, 0.146, 0.208, brass, 0.87)
      b.box(0, 0.159, 0.098, 0.814, 0.171, 0.159, 0xd47c2b, 0.56)
      for (const i of [-1, 0, 1]) {
        const h = i === 0 ? 0.533 : 0.41
        b.box(i * 0.352, h / 2, 0.111, 0.141, h, 0.169, brass, 0.89)
        b.box(i * 0.352, h, 0.11, 0.154, 0.15, 0.18, light, 0.94)
      }
      b.box(0, 0.103, 0.225, 0.166, 0.151, 0.08, jade, 0.87)
    },
    0,
    -0.091,
  )
  b.box(x, y + 3.758, z + 1.324, 0.501, 0.081, 0.072, ink)
  lamp(b, lights, x, y + 4.026, z + 1.356, 4.058)
}

export function createMountain(scene) {
  const uniforms = {
    tick: { value: 0 },
    progress: { value: 0 },
    secured: { value: 0 },
    edgeRisk: { value: new T.Vector2() },
    eyes: { value: new T.Vector4(gate.x, eyeHeight, 0, 0) },
  }
  const material = paint(uniforms)
  const layers = []
  const lights = []
  function layer(name, from, until, build) {
    const b = new Parts()
    build(b, lights)
    // Deck vertices use the spare emission component as a signed lateral
    // coordinate for the edge lights. All other geometry keeps emission.
    for (let i = 0; i < b.fx.length; i += 2)
      if (b.fx[i] === 1) {
        const j = i * 1.5,
          road = carryRoad(-b.p[j + 2])
        b.fx[i + 1] = ((b.p[j] - road.x) * 2) / road.width
      }
    const mesh = b.mesh(material)
    mesh.name = name
    scene.add(mesh)
    layers.push({ mesh, from, until })
  }
  sky(scene, uniforms)
  const tide = sea(scene, uniforms)
  const obstacles = carryHazards(0)
  for (let i = 0; i < 4; i++) {
    const from = i === 0 ? -6 : CARRY_CHECKPOINTS[i]
    const until = i === 3 ? CARRY_LENGTH + 6 : CARRY_CHECKPOINTS[i + 1]
    layer('Bridge ' + i, from, until, (b) => {
      for (let s = from; s < until; s += 0.5) deck(b, s)
      for (let s = from; s < until; s += 3) braces(b, lights, s)
      crossing(b, lights, CARRY_CHECKPOINTS[i])
      if (i === 3) crossing(b, lights, CARRY_LENGTH)
      for (const at of [5, 9, 20, 31, 40, 50, 56, 63, 69, 77, 84, 91, 97, 102]) {
        if (at < from || at >= until) continue
        b.bone = 2
        chevron(b, at, 0.221, light)
        chevron(b, at + 0.476, 0.221, light)
        b.bone = 0
      }
      for (const o of obstacles) if (o.kind === 'bumper' && -o.z >= from && -o.z < until) slideRail(b, o)
    })
  }
  layer('Harbor', -8, 30, harbor)
  layer('Pine ravine', 21, 55, pineRavine)
  layer('Lantern valley', 48, 84, lanternValley)
  layer('Moon palace', 78, 118, palace)
  const props = new Map()
  for (const o of obstacles) {
    const mesh = (o.kind === 'bar' ? jumpBar(o) : mallet(o)).mesh(material)
    mesh.name = o.kind + ' ' + o.id
    mesh.position.set(o.x, o.y, o.z)
    scene.add(mesh)
    props.set(o.id, mesh)
  }
  glows(scene, uniforms, lights)
  return (snapshot, dt, camera) => {
    const { t, progress, checkpoint } = snapshot
    uniforms.tick.value = t
    uniforms.progress.value = progress
    const arrived = snapshot.reason === 'goal' || snapshot.winner === 'win'
    uniforms.secured.value = arrived ? CARRY_LENGTH : checkpoint
    const blink = arrived ? 1 : clamp((0.2 - Math.abs((t % 3.4) - 1.7)) / 0.114)
    const wink = clamp((1.18 - Math.abs(progress - CARRY_LENGTH + 3.42)) / 0.38)
    uniforms.eyes.value.z = Math.max(wink, blink)
    uniforms.eyes.value.w = blink
    // Warn at the actual foot in danger, so an overhanging end of a
    // twisted load can still be corrected before the next corner.
    const risk = uniforms.edgeRisk.value
    risk.set(0, 0)
    for (const a of snapshot.actors || []) {
      const r = carryRoad(-a.z)
      const offset = a.x - r.x
      const v = clamp((0.68 - r.width * 0.5 + Math.abs(offset)) / 0.64)
      if (offset < 0) risk.x = Math.max(risk.x, v)
      else risk.y = Math.max(risk.y, v)
    }
    tide(progress)
    for (const { mesh, from, until } of layers) mesh.visible = from < progress + 46 && until > progress - 12
    // The spring gives way only after an actual hit. Keep the pad's
    // authoritative horizontal footprint throughout the rebound.
    let compression = 0
    for (const event of snapshot.events || []) {
      if (event.type !== 'bump' || event.kind !== 'bumper') continue
      const age = t - event.t
      if (age >= 0 && age < 0.6) compression = Math.sin((age * pi) / 0.3) * (1 - age / 0.6) ** 2 * 0.54
    }
    for (const o of snapshot.obstacles || carryHazards(t)) {
      const mesh = props.get(o.id)
      if (!mesh) continue
      mesh.position.set(o.x, o.y, o.z)
      if (o.kind === 'bumper') mesh.scale.y = Math.abs(o.z + progress) < 4.3 ? 1 - compression : 1
      mesh.visible = -o.z < progress + 35 && -o.z > progress - 7
    }
  }
}
