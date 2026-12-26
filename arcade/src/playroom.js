import * as T from 'three'
import { Parts, C, bright, woodMaterial } from './geometry.js'
import {
  solids,
  HALF_X,
  HALF_Z,
  stations,
  clamp,
  trainFront,
  trainLength,
  trainHeight,
  trainWidth,
  trainCenter,
  trainPeriod,
  distance,
  hitBox,
  vector,
  damp,
} from './world.js'
const pi = Math.PI
const paints = [0xb9343b, C.white, 0x23857f, 0x245884, 0xc99039, C.pine]
const roomW = 36,
  roomD = 28
const material = woodMaterial()
function randomizer(n) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
}
function canvas(size, height = size) {
  const image = document.createElement('canvas')
  image.width = size
  image.height = height
  return image.getContext('2d')
}
function fromCanvas(ctx) {
  const tex = new T.CanvasTexture(ctx.canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}
function glow(ctx, x, y, r, c) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, c)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
}
function floor(scene) {
  const W = roomW,
    D = roomD,
    res = 64,
    ctx = canvas(W * res, D * res),
    r = randomizer(174)
  ctx.translate(ctx.canvas.width / 2, ctx.canvas.height / 2)
  ctx.scale(res, res)
  ctx.fillStyle = '#452637'
  ctx.fillRect(-W / 2, -D / 2, W, D)
  for (let z = -D / 2; z < D / 2; z += 1.12) {
    for (let x = -W / 2 - 4 + r() * 4; x < W / 2;) {
      const w = 3.9 + Math.floor(r() * 3) * 0.82
      const v = 86 + Math.floor(r() * 17)
      ctx.fillStyle = 'rgb(' + (v + 30) + ' ' + (v - 2) + ' ' + (v - 6) + ')'
      ctx.fillRect(x + 0.007, z + 0.008, w - 0.014, 1.11)
      ctx.fillStyle = '#e3af7933'
      ctx.fillRect(x + 0.025, z + 0.018, w - 0.04, 0.028)
      ctx.fillStyle = '#3f19392e'
      ctx.fillRect(x + 0.01, z + 1.08, w - 0.02, 0.025)
      for (let i = 0; i < 105; i++) {
        ctx.fillStyle = r() > 0.51 ? 'rgba(255,201,123,.073)' : 'rgba(69,26,43,.078)'
        const dx = r() * w
        ctx.fillRect(x + dx, z + r() * 1.08, Math.min(w - dx, r() * 1.3 + 0.06), r() * 0.05 + 0.013)
      }
      x += w
    }
  }
  const shade = ctx.createLinearGradient(-9, -8, 8, 8)
  shade.addColorStop(0, '#23295f91')
  shade.addColorStop(0.45, '#35294651')
  shade.addColorStop(1, '#30122833')
  ctx.fillStyle = shade
  ctx.fillRect(-W / 2, -D / 2, W, D)
  ctx.globalCompositeOperation = 'screen'
  for (const [x, z, c] of [
    [-9, -9, '#276bcb'],
    [10, -9, '#e5913d'],
    [-10, 9, '#b44928'],
    [9, 9, '#247abb'],
    [0, 1, '#483a38'],
  ])
    glow(ctx, x, z, 10, c)
  // Light falling through the panes onto the planks.
  for (const [x, z, r] of [
    [-8, -11, 1],
    [6, 11, -1],
  ]) {
    ctx.save()
    ctx.translate(x, z)
    ctx.transform(r, 0, 0.55 * r, r, 0, 0)
    const g = ctx.createLinearGradient(0, 0, 0, 10)
    g.addColorStop(0, '#84beff42')
    g.addColorStop(0.6, '#7db5ff44')
    g.addColorStop(1, '#6b93d300')
    ctx.fillStyle = g
    for (let i = -1; i <= 1; i++) for (let j = 0; j < 3; j++) ctx.fillRect(i * 2.1 - 1, j * 3.15, 1.94, 2.96)
    ctx.restore()
  }
  ctx.globalCompositeOperation = 'source-over'
  for (const b of solids) {
    if (b.y > 0) continue
    const dx = b.x > 3 ? -0.6 : 0.33,
      dz = b.z > 0 ? -0.49 : 0.52
    for (let j = 0; j < 9; j++) {
      ctx.fillStyle = 'rgba(32,16,33,' + (0.05 + 0.011 * (8 - j)) + ')'
      const f = 0.043 * j
      ctx.fillRect(b.x0 - f, b.z0 - f, b.w + 2 * f, b.d + 2 * f)
    }
    ctx.beginPath()
    const pts =
      dx > 0
        ? [
            [b.x0, b.z0],
            [b.x1, b.z0],
            [b.x1 + dx, b.z0 + dz],
            [b.x1 + dx, b.z1 + dz],
            [b.x0 + dx, b.z1 + dz],
            [b.x0, b.z1],
          ]
        : [
            [b.x1, b.z0],
            [b.x0, b.z0],
            [b.x0 + dx, b.z0 + dz],
            [b.x0 + dx, b.z1 + dz],
            [b.x1 + dx, b.z1 + dz],
            [b.x1, b.z1],
          ]
    pts.forEach(([x, z]) => ctx.lineTo(x, z))
    ctx.closePath()
    ctx.fillStyle = '#26182948'
    ctx.fill()
  }
  for (const b of stations) glow(ctx, b.x, b.z, 2.3, '#ffb23161')
  for (let j = 0; j < 12; j++) {
    ctx.strokeStyle = '#150f2313'
    ctx.lineWidth = 0.1 * j + 0.15
    ctx.strokeRect(-HALF_X - 0.45, -HALF_Z - 0.45, 2 * HALF_X + 0.9, 2 * HALF_Z + 0.9)
  }
  ctx.fillStyle = '#2318324d'
  ctx.fillRect(-W / 2, -0.58, W, 1.16)
  // A brass safety stripe and pairs of small stencilled paw prints face
  // the train. They are painted on the floor, never attached to a player.
  for (const s of [-1, 1]) {
    ctx.save()
    ctx.scale(1, s)
    ctx.fillStyle = '#301c3594'
    ctx.fillRect(-HALF_X, 0.93, 2 * HALF_X, 0.21)
    ctx.fillStyle = '#ffe396a6'
    ctx.fillRect(-HALF_X, 1.13, 2 * HALF_X, 0.034)
    for (let i = -5; i <= 5; i++) {
      const x = i * 2.6
      ctx.fillStyle = '#e3bb768a'
      for (let k = -2; k <= 2; k++) ctx.fillRect(x + k * 0.52 - 0.15, 0.98, 0.3, 0.08)
      for (const side of [-1, 1]) {
        const px = x + side * 0.19,
          py = 1.67 + side * 0.035
        ctx.fillStyle = '#ffd88891'
        ctx.fillRect(px - 0.08, py - 0.025, 0.16, 0.115)
        ctx.fillRect(px - 0.05, py + 0.09, 0.1, 0.03)
        for (let j = -1; j <= 1; j++)
          ctx.fillRect(px + j * 0.085 - 0.031, py - 0.136 + Math.abs(j) * 0.028, 0.062, 0.066)
      }
    }
    ctx.restore()
  }
  const tex = fromCanvas(ctx)
  const mat = new T.ShaderMaterial({
    uniforms: { map: { value: tex } },
    vertexShader: `varying vec2 tc;varying vec3 p;
 void main(){tc=uv;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 tc;varying vec3 p;uniform sampler2D map;
 void main(){
   vec3 col=pow(texture2D(map,tc).rgb,vec3(.4545));
   vec3 V=normalize(cameraPosition-p);
   vec3 H=normalize(V+normalize(vec3(8.,7.,-7.)-p));
   float sh=pow(max(0.,H.y),36.);
   vec3 B=normalize(V+normalize(vec3(-8.,7.,-10.)-p));
   float textureLight=col.r*1.35;
   col+=textureLight*(vec3(.34,.21,.075)*sh+vec3(.07,.17,.38)*pow(max(0.,B.y),25.));
   col=mix(col,vec3(.17,.18,.30),.4*smoothstep(9.,28.,distance(cameraPosition,p)));
   gl_FragColor=vec4(col,1.);
 }`,
  })
  const ground = new T.Mesh(new T.PlaneGeometry(W, D), mat)
  ground.rotation.x = -pi / 2
  scene.add(ground)
}
const diamond = (b, x, y, z, r, c = C.gold) => {
  b.at(
    x,
    y,
    z,
    0,
    () => {
      b.box(0, 0, 0, r, r, 0.054, c, 0.19)
    },
    0,
    pi / 4,
  )
}
function motif(b, w, h, d, kind, c) {
  b.box(0, h * 0.5, 0, w, h, d, c)
  b.box(0, h - 0.035, 0, w + 0.018, 0.07, d + 0.018, bright(c, 1.13))
  b.box(0, 0.044, 0, w + 0.004, 0.088, d + 0.004, bright(c, 0.86))
  if (kind === 'block' || kind === 'dice') {
    const ink = kind === 'dice' ? (c === C.white ? 0x733034 : C.white) : c === C.white ? 0xd17940 : C.gold
    for (let i = 0; i < 4; i++) {
      const l = i % 2 ? d : w,
        p = (i % 2 ? w : d) / 2
      b.at(0, h * 0.5, 0, (i * pi) / 2, () => {
        if (kind === 'dice') {
          const ns = [5, 3, 2, 4][i]
          const pips = [
            [-1, -1],
            [1, 1],
          ]
          if (ns % 2) pips.push([0, 0])
          if (ns >= 4) pips.push([1, -1], [-1, 1])
          for (const [a, e] of pips)
            b.cyl(a * l * 0.245, e * h * 0.245, p + 0.01, l * 0.076, 0.035, ink, 10, 'z')
          return
        }
        for (const s of [-1, 1]) {
          b.box(s * l * 0.392, 0, p + 0.012, 0.041, h * 0.72, 0.026, ink)
          b.box(0, h * 0.36 * s, p + 0.012, l * 0.79, 0.04, 0.026, ink)
        }
        if (i % 2 === 0) b.star(0, 0, p + 0.026, Math.min(h, l) * 0.238, ink, 0.14)
        else diamond(b, 0, 0, p + 0.03, Math.min(h, l) * 0.21, ink)
      })
    }
    if (kind === 'dice') b.cyl(0, h + 0.012, 0, w * 0.122, 0.02, c === C.white ? C.red : C.white, 12)
  }
}
function present(b, w, h, d, alt) {
  const paper = alt ? 0x8a3858 : 0x176b75
  const ribbon = alt ? C.pale : C.gold
  b.box(0, h / 2, 0, w, h, d, paper)
  b.box(0, h - 0.18, 0, w + 0.04, 0.36, d + 0.04, bright(paper, 1.14))
  b.box(0, h - 0.38, 0, w + 0.019, 0.045, d + 0.019, bright(paper, 0.67))
  for (let i = 0; i < 4; i++) {
    const depth = (i % 2 ? w : d) / 2
    b.at(0, 0, 0, (i * pi) / 2, () => {
      b.box(0, h / 2, depth + 0.02, 0.32, h, 0.047, ribbon, 0.09)
      for (const s of [-1, 1]) {
        b.box(s * 0.119, h / 2, depth + 0.048, 0.018, h, 0.014, bright(ribbon, 0.67))
        b.star(s * 0.72, h * (0.46 + s * 0.14), depth + 0.012, 0.132, bright(paper, 1.31))
      }
    })
  }
  b.box(0, h + 0.016, 0, w, 0.043, 0.32, ribbon)
  b.box(0, h + 0.021, 0, 0.32, 0.051, d, ribbon)
  // Low, folded ribbon loops. The solid lid still marks the top of cover.
  for (const s of [-1, 1]) {
    b.line([0, h + 0.07, 0], [s * 0.68, h + 0.29, 0], 0.127, ribbon)
    b.line([s * 0.68, h + 0.29, 0], [s * 0.74, h + 0.06, 0], 0.122, C.gold)
    b.box(s * 0.38, h + 0.076, 0, 0.77, 0.087, 0.14, C.gold)
  }
  b.box(0, h + 0.131, 0, 0.26, 0.24, 0.24, bright(ribbon, 1.08), 0.18)
}
function chest(b, w, h, d, alt) {
  const col = alt ? 0x7e3039 : 0x136969,
    band = alt ? 0xd89943 : C.gold
  b.box(0, h * 0.5, 0, w, h, d, col)
  for (const s of [-1, 1]) {
    b.box(s * (w / 2 - 0.22), h * 0.5, 0, 0.122, h + 0.025, d + 0.045, band)
    b.box(0, 0.105, s * (d / 2), w, 0.15, 0.084, band)
    b.box(0, h * 0.71, (s * d) / 2, w, 0.092, 0.082, C.black)
    b.box(0, h * 0.74, (s * d) / 2, w, 0.043, 0.098, band)
    b.box(0, h * 0.68, s * (d / 2), 0.52, 0.59, 0.17, band)
    b.box(0, h * 0.68, s * d * 0.554, 0.16, 0.27, 0.06, C.brown)
    for (const i of [-1, 1]) diamond(b, i * w * 0.267, h * 0.47, s * (d * 0.5 + 0.035), 0.168)
    // The short faces are often seen from a toy's height while peeking.
    // Continue the lid seam around each corner and recess a carrying grip.
    b.at((s * w) / 2, 0, 0, (s * pi) / 2, () => {
      b.box(0, 0.105, 0, d, 0.15, 0.068, band)
      b.box(0, h * 0.71, 0, d, 0.092, 0.071, C.black)
      b.box(0, h * 0.74, 0.012, d, 0.043, 0.063, band)
      b.box(0, h - 0.068, 0.012, d, 0.087, 0.053, bright(col, 1.24))
      for (const k of [-1, 1]) {
        b.box(k * (d * 0.5 - 0.135), h * 0.45, 0.023, 0.071, h * 0.554, 0.044, bright(col, 1.22))
        for (const y of [0.19, h * 0.697, h - 0.1])
          b.box(k * (d * 0.5 - 0.097), y, 0.035, 0.191, 0.179, 0.054, band)
        b.box(k * 0.388, h * 0.506, 0.03, 0.201, 0.33, 0.055, band)
        b.box(k * 0.388, h * 0.538, 0.064, 0.084, 0.081, 0.035, C.brown)
        b.box(k * 0.388, h * 0.452, 0.076, 0.084, 0.293, 0.051, C.iron)
      }
      b.box(0, h * 0.394, 0.076, 0.876, 0.112, 0.064, C.iron)
      b.box(0, h * 0.394, 0.1, 0.628, 0.143, 0.064, band, 0.11)
    })
  }
}
function gear(b, x, y, z, size) {
  b.ring(x, y, z, size * 0.62, size * 0.46, 0.042, C.gold, 12, 0.29)
  for (let j = 0; j < 8; j++)
    b.at(
      x,
      y,
      z,
      0,
      () => b.box(size * 0.89, 0, 0, size * 0.33, size * 0.32, 0.044, C.gold, 0.3),
      0,
      (j * pi) / 4,
    )
}
function furniture(base, knobs, scene, low) {
  for (const o of solids) {
    const behindCamera = o.y === 0 && o.h < 1.55
    const b = behindCamera ? new Parts() : base
    const paint = behindCamera ? woodMaterial() : material
    b.at(o.x, o.y, o.z, 0, () => {
      const { w, d, h, kind, color } = o
      if (kind === 'chest') chest(b, w, h, d, color)
      else if (kind === 'gift') present(b, w, h, d, color)
      else if (kind === 'books') {
        for (let i = 0; i < 5; i++) {
          const c = [C.darkred, C.ocean, 0x283450, C.red, C.pine][color ? 4 - i : i]
          b.at(0, (i * h) / 5, 0, Math.sin(i * 2) * 0.047, () => {
            b.box(0, h / 10, 0, w - 0.08, h / 5, d - 0.09, C.white)
            for (const y of [0.03, h / 5 - 0.03]) b.box(0, y, 0, w, 0.069, d, c)
            const s = color ? -1 : 1
            b.box(0, h / 10, s * d * 0.48, w, h / 5, 0.09, c)
            b.box(0, h / 10, s * d * 0.5, w * 0.47, 0.035, 0.03, C.gold)
            for (const k of [-1, 1]) b.box(k * w * 0.39, h / 10, s * d * 0.5, 0.057, h / 5, 0.034, C.gold)
            if (i === 2 || i === 4)
              b.box(
                i === 2 ? -0.46 : 0.57,
                0,
                -s * d * 0.502,
                0.17,
                h * 0.21,
                0.043,
                i === 2 ? C.red : C.teal,
              )
          })
        }
      } else if (kind === 'wind') {
        b.box(0, 0.45, 0, w, 0.9, d, C.ocean)
        for (const y of [0.075, 0.84]) b.box(0, y, 0, w + 0.035, 0.105, d + 0.035, C.gold)
        for (let i = 0; i < 4; i++) b.at(0, 0, 0, (i * pi) / 2, () => gear(b, 0, 0.46, d / 2 + 0.04, 0.26))
        b.cyl(0, 0.98, 0, 0.23, 0.18, C.gold, 12)
        const r = new Parts()
        r.cyl(0, 0.19, 0, 0.065, 0.39, C.gold, 10)
        r.cyl(0, 0.39, 0, 0.075, 0.78, C.gold, 10, 'x', 0.49)
        for (const s of [-1, 1]) r.cyl(0.36 * s, 0.39, 0, 0.116, 0.085, C.pale, 10, 'x', 0.43)
        const k = r.mesh(paint)
        k.position.set(o.x, 1.04, o.z)
        scene.add(k)
        knobs.push(k)
      } else if (kind === 'roof') {
        for (let j = 0; j < 7; j++) b.box(0, ((j + 0.5) * h) / 7, 0, w * (1 - j / 7), h / 7, d, C.red)
      } else {
        motif(b, w, h, d, kind, paints[color])
        if (kind === 'lintel') {
          for (const sign of [-1, 1]) {
            b.star(0, h * 0.51, sign * (d / 2 + 0.04), 0.347, C.gold)
            b.box(0, h - 0.037, 0, w + 0.036, 0.094, d + 0.047, C.gold)
            for (let i = 0; i < 4; i++) {
              const hh = 0.075 + i * 0.072
              b.box(sign * (1.46 - i * 0.115), -hh * 0.5, 0, 0.13, hh, d * 0.97, paints[color])
            }
          }
        }
      }
    })
    if (behindCamera) {
      low.push({ box: o, paint })
      scene.add(b.mesh(paint))
    }
  }
}
// The Fox Express is a single moving screen in the simulation. The dark
// bellows behind the carriage seams keep the same continuous silhouette.
export function trainModel() {
  const train = new Parts(),
    wheelGeo = new Parts()
  const car = trainLength / 4,
    side = trainWidth / 2
  train.box(-trainLength / 2, trainHeight / 2, 0, trainLength, trainHeight, trainWidth - 0.16, C.black)
  for (let i = 0; i < 4; i++) {
    const x = -car * (i + 0.5)
    const accent = i === 0 ? 0xd5692c : i % 2 ? C.darkred : C.pine
    train.box(x, 0.3, 0, car - 0.02, 0.51, trainWidth - 0.095, C.iron)
    train.box(x, 0.554, 0, car - 0.036, 0.095, trainWidth + 0.03, C.gold)
    train.box(x, 1.37, 0, car - 0.085, 1.55, trainWidth - 0.05, accent)
    train.box(
      x,
      trainHeight - 0.087,
      0,
      car - 0.035,
      0.174,
      trainWidth + 0.042,
      i === 2 ? C.darkred : C.ocean,
    )
    train.box(x, trainHeight - 0.209, 0, car - 0.07, 0.072, trainWidth, C.gold)
    train.box(x, 0.84, 0, car - 0.084, 0.052, trainWidth, C.gold)
    for (const s of [-1, 1]) {
      for (const k of [-1, 1]) {
        const wx = x + k * 0.78
        train.cyl(wx, 0.319, (side - 0.018) * s, 0.282, 0.114, C.black, 12, 'z')
        train.cyl(wx, 0.319, (side + 0.03) * s, 0.215, 0.064, C.red, 12, 'z')
        train.cyl(wx, 0.319, (side + 0.069) * s, 0.101, 0.047, C.gold, 10, 'z')
      }
      wheelGeo.box(x, 0.319, (side + 0.097) * s, 1.69, 0.071, 0.034, C.pale)
      if (i === 0) {
        // The cab has its own little fox face on the sides too, so the
        // joke reads from the platform, not just from the end of the line.
        train.box(x - 0.67, 1.466, s * (side - 0.019), 0.88, 0.966, 0.042, C.iron)
        train.box(x - 0.67, 1.466, s * (side + 0.007), 0.732, 0.821, 0.028, 0xffce7a, 0.82)
        train.box(x - 0.67, 1.466, s * (side + 0.029), 0.081, 0.826, 0.034, C.iron)
        train.box(x + 0.667, 1.166, s * side, 1.11, 0.5, 0.078, C.white)
        train.box(x + 0.327, 1.438, s * side, 0.43, 0.149, 0.074, C.white)
        train.box(x + 0.634, 1.659, s * side, 0.169, 0.214, 0.06, C.black)
        train.box(x + 0.668, 1.707, s * (side + 0.038), 0.065, 0.066, 0.03, C.white, 0.84)
        train.box(x + 1.143, 1.325, s * (side + 0.045), 0.19, 0.188, 0.071, C.black)
        train.box(x + 0.939, 1.143, s * (side + 0.05), 0.442, 0.061, 0.035, C.brown)
        train.box(x + 0.69, 1.196, s * (side + 0.05), 0.083, 0.126, 0.035, C.brown)
        train.box(x + 0.35, trainHeight + 0.116, s * 0.542, 0.414, 0.286, 0.297, accent)
        train.box(x + 0.325, trainHeight + 0.304, s * 0.542, 0.265, 0.106, 0.235, C.black)
      } else {
        for (let j = -1; j <= 1; j++) {
          const cx = x + j * 0.74
          train.box(cx, 1.496, s * (side - 0.017), 0.625, 0.828, 0.066, C.iron)
          train.box(cx, 1.496, s * (side + 0.022), 0.496, 0.706, 0.023, j === 0 ? 0xffcd70 : 0xffad54, 0.85)
          train.box(cx, 1.717, s * (side + 0.037), 0.546, 0.046, 0.017, accent)
        }
        // Gold corner strips make the carriage seam easy to read in motion.
        for (const k of [-1, 1]) train.box(x + k * 1.172, 1.34, s * (side - 0.01), 0.047, 1.52, 0.041, C.gold)
      }
    }
  }
  train.box(-0.016, 1.377, 0, 0.061, 1.546, trainWidth - 0.063, 0xd5692c)
  train.box(0.023, 1.135, 0, 0.044, 0.486, 1.344, C.white)
  for (const k of [-1, 1]) {
    train.box(0.028, 1.408, k * 0.502, 0.057, 0.176, 0.34, C.white)
    train.box(0.05, 1.691, k * 0.317, 0.065, 0.239, 0.161, C.black)
    train.box(0.094, 1.743, k * 0.346, 0.034, 0.062, 0.061, C.white, 0.89)
    train.box(0.064, 1.098, k * 0.151, 0.031, 0.071, 0.306, C.brown)
    train.box(0.064, 1.146, k * 0.298, 0.031, 0.126, 0.06, C.brown)
  }
  train.box(0.07, 1.24, 0, 0.13, 0.178, 0.266, C.black)
  train.cyl(0.012, 0.727, 0, 0.239, 0.127, C.gold, 12, 'x')
  train.cyl(0.089, 0.727, 0, 0.166, 0.044, 0xffecab, 12, 'x', 1)
  train.cyl(-1.63, trainHeight + 0.164, 0, 0.175, 0.381, C.iron, 10)
  train.cyl(-1.63, trainHeight + 0.387, 0, 0.263, 0.134, C.gold, 10)
  train.cyl(-1.63, trainHeight + 0.458, 0, 0.213, 0.023, C.black, 10)
  // Close the last carriage over the solid bellows. The paw on the
  // guard's door matches the prints on the platform.
  const rear = -trainLength
  train.box(rear + 0.012, 1.32, 0, 0.056, 1.64, trainWidth - 0.05, C.darkred)
  train.box(rear - 0.01, trainHeight - 0.087, 0, 0.055, 0.174, trainWidth + 0.042, C.ocean)
  train.box(rear, trainHeight - 0.209, 0, 0.07, 0.072, trainWidth, C.gold)
  train.box(rear - 0.018, 1.35, 0, 0.025, 1.286, 0.938, C.pine)
  train.box(rear - 0.035, 1.596, 0, 0.026, 0.697, 0.83, C.iron)
  train.box(rear - 0.042, 1.235, 0, 0.051, 0.06, 0.89, C.gold)
  train.box(rear - 0.041, 0.883, 0, 0.029, 0.126, 0.221, C.gold, 0.4)
  train.box(rear - 0.023, 0.388, 0, 0.117, 0.295, trainWidth, 0xdb532c, 0.23)
  train.box(rear - 0.04, 0.557, 0, 0.111, 0.082, trainWidth + 0.03, C.gold)
  for (const s of [-1, 1]) {
    train.box(rear - 0.02, 1.329, s * 0.65, 0.039, 1.51, 0.046, C.gold)
    train.box(rear + 0.012, 0.84, s * (side - 0.096), 0.06, 0.052, 0.192, C.gold)
    train.box(rear - 0.048, 1.596, s * 0.191, 0.026, 0.575, 0.313, 0xffbd64, 0.88)
    train.box(rear - 0.062, 1.754, s * 0.191, 0.018, 0.041, 0.326, C.darkred)
    train.box(rear - 0.041, 1.038, s * 0.056, 0.029, 0.083, 0.077, C.pale, 0.53)
    train.box(rear - 0.041, 0.974, s * 0.165, 0.029, 0.077, 0.073, C.pale, 0.53)
    train.cyl(rear - 0.047, 0.825, s * 0.503, 0.174, 0.082, C.gold, 10, 'x')
    train.cyl(rear - 0.09, 0.825, s * 0.503, 0.13, 0.039, 0xff2432, 10, 'x', 0.96)
    train.box(rear - 0.108, 0.855, s * 0.503, 0.011, 0.055, 0.103, 0xffb496, 1)
    train.box(rear - 0.075, 0.376, s * 0.443, 0.066, 0.159, 0.245, C.iron)
  }
  const root = train.mesh(material),
    rods = wheelGeo.mesh(material)
  root.name = 'Fox Express'
  root.add(rods)
  return { root, rods }
}
function makeTrain(scene) {
  const { root, rods } = trainModel()
  scene.add(root)
  const smoke = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.MeshBasicMaterial({ color: 0xffecdb, transparent: true, opacity: 0.47, depthWrite: false }),
    10,
  )
  smoke.frustumCulled = false
  root.add(smoke)
  const shade = shadowMap()
  const footprint = new T.Mesh(
    new T.PlaneGeometry(trainLength + 3.1, 3.5),
    new T.MeshBasicMaterial({ map: shade, transparent: true, opacity: 0.86, depthWrite: false }),
  )
  footprint.rotation.x = -pi / 2
  footprint.position.set(-trainLength / 2, 0.12, 0.18)
  root.add(footprint)
  const beam = lightSprite(scene, 0, 0.727, 0, 1.49, 0xffc95e, 0.77)
  const tmp = new T.Object3D()
  return (t) => {
    const f = trainFront(t)
    root.visible = beam.visible = f > -HALF_X - 2.17 && f < HALF_X + 2.17 + trainLength
    if (!root.visible) return
    root.position.x = f
    beam.position.x = f + 0.135
    rods.position.set(Math.cos(t * 16) * 0.1, Math.sin(t * 16) * 0.1, 0)
    const beat = (t % trainPeriod) - trainCenter
    for (let j = 0; j < smoke.count; j++) {
      const age = (t * 0.91 + j / smoke.count) % 1
      // Two comically oversized puffs on the whistle, using the same
      // clock as the crowd. Their drift leaves the foxes unobscured.
      const blow = Math.max(0, 1 - Math.abs(beat - age / 0.91 - 0.11) * 5)
      tmp.position.set(
        -1.63 - age * 4.03,
        trainHeight + 0.55 + (1.46 + 1.34 * blow) * age + 0.25 * Math.sin(j * 17) * age,
        0.21 * Math.sin(j * 5) * age,
      )
      tmp.rotation.set(age * 0.3, age * 1.25, age * 0.16)
      tmp.scale.setScalar((0.18 + 0.36 * Math.sin(age * pi) - 0.16 * age) * (1 + blow * 0.85))
      tmp.updateMatrix()
      smoke.setMatrixAt(j, tmp.matrix)
    }
    smoke.instanceMatrix.needsUpdate = true
  }
}
function railway(b, scene) {
  const trackLength = 2 * (HALF_X + 2.13)
  const lights = new Parts(),
    halos = []
  for (let j = -33; j <= 33; j++) b.box(0.505 * j, 0.027, 0, 0.178, 0.054, 1.24, 0x51313a)
  for (const s of [-1, 1]) {
    b.box(0, 0.065, 0.433 * s, trackLength, 0.078, 0.053, C.gold)
    b.box(0, 0.102, 0.433 * s, trackLength, 0.028, 0.07, C.pale)
    // A low wooden lip makes the edge of the playable floor visible.
    b.box(0, 0.186, (HALF_Z + 0.135) * s, HALF_X * 2 + 0.52, 0.372, 0.27, C.brown)
    b.box(0, 0.365, (HALF_Z + 0.135) * s, HALF_X * 2 + 0.52, 0.05, 0.286, C.gold)
    for (let i = -5; i <= 5; i++) {
      b.box(i * 2.6, 0.018, s * 1.023, 0.411, 0.036, 0.157, C.brown)
      lights.box(i * 2.6, 0.046, s * 1.023, 0.334, 0.03, 0.099, 0x9a491d, 0.61)
    }
    for (const k of [-1, 1]) {
      const width = HALF_Z - 1.24
      b.box(s * (HALF_X + 0.135), 0.186, k * (1.24 + width / 2), 0.27, 0.372, width, C.brown)
      b.box(s * (HALF_X + 0.135), 0.365, k * (1.24 + width / 2), 0.286, 0.05, width, C.gold)
      const x = s * (HALF_X + 1.62),
        z = k * 1.55
      b.cyl(x, 2.13, z, 0.321, 0.246, C.iron, 12, 'x')
      b.cyl(x - s * 0.13, 2.13, z, 0.252, 0.064, C.gold, 12, 'x')
      lights.cyl(x - s * 0.17, 2.13, z, 0.189, 0.074, 0x9c3811, 12, 'x', 0.78)
      halos.push(lightSprite(scene, x - s * 0.245, 2.13, z, 1.82, 0xff951d, 0.12))
    }
  }
  const paint = woodMaterial()
  scene.add(lights.mesh(paint))
  return (t) => {
    const beat = (t % trainPeriod) - trainCenter
    const approach = clamp((5.35 - Math.abs(beat)) / 0.83, 0, 1)
    const warning = beat >= -1.7 && beat < 0.12 ? 0.34 + 0.14 * Math.cos((beat * pi * 4) / 1.7) : 0
    const whistle = clamp(1 - Math.abs(beat) / 0.47, 0, 1)
    paint.uniforms.flash.value = 0.28 * approach + warning + 0.29 * whistle
    for (const halo of halos) halo.material.opacity = 0.04 + 0.24 * approach + warning + 0.27 * whistle
  }
}
let glowTex
function lightSprite(scene, x, y, z, scale, color, opacity = 0.35) {
  if (!glowTex) {
    const c = canvas(128)
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.25, 'rgba(255,255,255,.41)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
    glowTex = fromCanvas(c)
  }
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: glowTex,
      color,
      opacity,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  )
  s.scale.set(scale, scale, 1)
  s.position.set(x, y, z)
  scene.add(s)
  return s
}
let shadeTex
function shadowMap() {
  if (shadeTex) return shadeTex
  const c = canvas(128)
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(29,13,34,.97)')
  g.addColorStop(0.38, 'rgba(28,16,34,.78)')
  g.addColorStop(0.77, 'rgba(32,15,36,.21)')
  g.addColorStop(1, 'rgba(29,13,34,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return (shadeTex = fromCanvas(c))
}
export function shadowLayer(scene) {
  const shadow = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: shadowMap(), transparent: true, depthWrite: false, opacity: 0.8 }),
    80,
  )
  shadow.frustumCulled = false
  const item = new T.Object3D()
  scene.add(shadow)
  return (states) => {
    let n = 0
    for (const a of states) {
      if (!a) continue
      const h = Math.abs(a.z) < 0.56 ? 0.124 : 0.022
      item.position.set(a.x, h, a.z + 0.008)
      item.rotation.set(-pi / 2, 0, 0)
      item.scale.set(1.14, 0.76, 1)
      item.updateMatrix()
      shadow.setMatrixAt(n++, item.matrix)
      item.position.set(a.x - 0.19, h, a.z + 0.27)
      item.rotation.set(-pi / 2, 0, -0.58)
      item.scale.set(1.18, 1.79, 1)
      item.updateMatrix()
      shadow.setMatrixAt(n++, item.matrix)
    }
    shadow.count = n
    shadow.instanceMatrix.needsUpdate = true
  }
}
function walls(b, scene) {
  const rng = randomizer(312)
  let clockHand
  const navy = 0x1c2b49,
    deep = 0x182139,
    trim = 0x684055
  function wainscot(width, door = false) {
    b.box(0, 7, -0.18, width, 16, 0.3, navy)
    for (const y of [3.62, 3.94, 10.66, 11.01])
      b.box(0, y, 0.083, width, 0.14, 0.2, y === 3.94 ? C.gold : trim)
    for (let j = 0; j < width / 2; j++) {
      const x = 2 * j - width / 2 + 1
      b.box(x, 1.86, 0.029, 1.98, 3.68, 0.079, j % 2 ? 0x2c3452 : 0x273450)
      b.box(x, 6.93, 0.012, 0.056, 6.16, 0.04, 0x34405f)
      for (const s of [-1, 1]) {
        b.box(x + 0.78 * s, 1.87, 0.11, 0.045, 2.86, 0.049, trim)
        b.box(x, 1.87 + s * 1.43, 0.11, 1.58, 0.047, 0.049, trim)
      }
    }
    b.box(0, 0.18, 0.127, width, 0.33, 0.25, deep)
    b.box(0, 0.354, 0.185, width, 0.064, 0.17, 0xa3754c)
    if (door) {
      b.box(0, 1.36, 0.164, 3, 3, 0.12, C.black)
      for (const s of [-1, 1]) {
        b.box(s * 1.55, 1.48, 0.34, 0.58, 3.03, 0.5, 0x7c3b42)
        for (let j = 0; j < 4; j++) b.box(s * (1.4 - j * 0.16), 2.57 + j * 0.2, 0.36, 0.48, 0.24, 0.52, C.red)
        b.box(s * 1.54, 2.21, 0.343, 0.71, 0.13, 0.61, C.gold)
      }
      b.box(0, 3.06, 0.32, 1.75, 0.48, 0.52, C.red)
      b.star(0, 3, 0.61, 0.27, C.gold)
    }
  }
  function nightWindow(moon = false) {
    b.box(0, 6.8, 0.19, 8.5, 7.7, 0.16, deep)
    b.box(0, 6.8, 0.32, 8.05, 7.26, 0.19, 0x1752a1, 0.9)
    for (let i = 0; i < 12; i++) {
      const y = 3.3 + i * 0.59
      b.box(
        0,
        y,
        0.427,
        7.91,
        0.601,
        0.018,
        [
          0x629ed5, 0x438ac7, 0x3b79c0, 0x2b65ba, 0x2555a5, 0x284797, 0x213787, 0x202e71, 0x222859, 0x1f2853,
          0x1a2352, 0x151e42,
        ][i],
        1,
      )
    }
    if (moon) b.cyl(1.28, 7.41, 0.46, 1.04, 0.075, 0xfff2cd, 24, 'z', 1)
    for (let i = 0; i < 62; i++) {
      const x = rng() * 7.5 - 3.75,
        y = 4.15 + rng() * 5.9
      if (moon && Math.hypot(x - 1.28, y - 7.41) < 1.15) continue
      b.star(x, y, 0.505, 0.046 + rng() * 0.098, 0xffedbe, 1)
    }
    for (let j = 0; j < 19; j++) {
      const x = (j - 9) * 0.42,
        h = 0.35 + rng() * 1.85
      b.box(x, 3.38 + h * 0.5, 0.51, 0.476, h, 0.12, 0x17336a, 0.79)
      for (let i = 0; i < 3; i++)
        if (rng() < 0.6 && h > i * 0.23 + 0.17)
          b.box(x, 3.55 + i * 0.23, 0.583, 0.102, 0.126, 0.04, C.pale, 0.92)
    }
    for (let j = 0; j < 5; j++) b.box((j - 2) * 1.99, 6.93, 0.621, 0.154, 7.71, 0.27, deep)
    for (const y of [3.32, 6, 8.4, 10.44]) b.box(0, y, 0.623, 8.3, 0.16, 0.225, deep)
    b.box(0, 3.22, 0.52, 9.5, 0.24, 1.28, trim)
    b.box(0, 3.39, 0.54, 9.5, 0.13, 1.32, C.gold)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = s * (3.28 + i * 0.307)
        b.box(
          x,
          6.55,
          0.94 + Math.sin(i * 2) * 0.24,
          0.41,
          8.52,
          i % 2 ? 0.52 : 0.65,
          i % 2 ? 0x642741 : 0x8c3247,
        )
        b.box(x, 2.42, 0.94 + Math.sin(i * 2) * 0.24, 0.415, 0.13, 0.66, C.gold)
      }
      b.box(s * 3.87, 3.94, 1.023, 1.72, 0.21, 0.86, 0xbd8741)
    }
  }
  // Large objects on opposite walls serve as landmarks from toy height.
  function picture(x, y, w, h, kind) {
    b.at(x, y, 0.29, 0, () => {
      b.box(0, 0, 0, w, h, 0.28, trim)
      b.box(0, 0, 0.16, w - 0.21, h - 0.21, 0.14, C.gold, 0.21)
      b.box(0, 0, 0.26, w - 0.38, h - 0.38, 0.14, kind === 0 ? 0x112d4d : kind === 1 ? 0x146073 : 0x3a3053)
      const r = Math.min(w, h) * 0.27
      for (let i = 0; i < 16; i++) {
        const dx = (rng() - 0.5) * (w - 0.9),
          dy = (rng() - 0.5) * (h - 0.95)
        if (Math.hypot(dx, dy) > r * 0.89) b.star(dx, dy, 0.35, 0.06 + rng() * 0.148, C.pale, 0.7)
      }
      if (kind === 0) {
        b.cyl(0, 0, 0.4, r, 0.13, 0xe9753e, 14, 'z', 0.38)
        for (let j = -2; j <= 2; j++) {
          b.box(
            0,
            0.3 * j * r,
            0.48,
            2 * r * Math.sqrt(1 - j * j * 0.094),
            r * 0.14,
            0.07,
            j === 0 ? 0xffc96d : 0xb64434,
            0.48,
          )
        }
        b.at(
          0,
          0,
          0.53,
          0,
          () => {
            b.box(0, 0, 0, r * 3.04, 0.123, 0.055, C.pale, 0.37)
            for (const t of [-1, 1]) b.box(t * r * 1.44, 0.14, 0, 0.138, 0.23, 0.055, C.pale, 0.39)
          },
          0,
          0.31,
        )
      } else if (kind === 1) {
        b.at(
          0,
          0,
          0.51,
          0,
          () => {
            b.box(0, 0, 0, r * 0.84, r * 1.46, 0.12, C.white, 0.42)
            for (let i = 0; i < 4; i++)
              b.box(0, r * (0.78 + i * 0.109), 0, r * (0.83 - i * 0.185), r * 0.112, 0.12, C.red, 0.4)
            b.cyl(0, r * 0.126, 0.081, 0.31 * r, 0.07, C.gold, 10, 'z', 0.5)
            b.cyl(0, r * 0.126, 0.136, 0.219 * r, 0.07, C.pine, 10, 'z')
            for (const t of [-1, 1]) {
              for (let j = 0; j < 3; j++)
                b.box(
                  t * r * (0.497 + j * 0.141),
                  r * (-0.47 - j * 0.12),
                  0,
                  0.148 * r,
                  (0.78 - 0.21 * j) * r,
                  0.11,
                  C.red,
                  0.45,
                )
            }
            for (let i = 0; i < 3; i++)
              b.box(0, r * (-0.87 - i * 0.12), 0, r * (0.47 - i * 0.137), r * 0.12, 0.1, 0xffbd42, 0.86)
          },
          0,
          -0.56,
        )
      } else {
        // A pair of playing cards, a small reference to the original lobby.
        for (const q of [-1, 1])
          b.at(
            q * r * 0.43,
            0,
            q > 0 ? 0.58 : 0.42,
            0,
            () => {
              b.box(0, 0, 0, r * 0.98, r * 1.55, 0.118, C.pale, 0.37)
              b.box(0, 0, 0.07, r * 0.835, r * 1.4, 0.05, q < 0 ? C.pine : C.darkred)
              b.star(0, 0, 0.14, 0.35 * r, C.gold, 0.58)
              diamond(b, -0.28 * r, 0.54 * r, 0.14, 0.088 * r)
              diamond(b, 0.28 * r, -0.54 * r, 0.14, 0.088 * r)
            },
            0,
            -q * 0.245,
          )
      }
    })
  }
  function castle() {
    b.box(0, 1.31, 0.85, 6, 2.6, 1.54, C.pine)
    for (let j = -2; j < 3; j++) b.box(j * 1.26, 2.82, 0.85, 0.72, 0.47, 1.56, C.teal)
    b.box(0, 0.97, 1.676, 1.07, 1.93, 0.09, C.brown)
    for (const i of [-1, 1]) {
      b.box(i * 2.36, 2.05, 1.13, 1.51, 4.1, 1.46, C.red)
      b.box(i * 2.36, 2.88, 1.87, 0.46, 0.95, 0.09, C.pale, 0.43)
      for (const y of [0.21, 3.89]) b.box(i * 2.36, y, 1.13, 1.565, 0.172, 1.53, C.gold)
      for (let j = 0; j < 6; j++)
        b.box(i * 2.36, 4.21 + j * 0.28, 1.13, 1.86 - 0.289 * j, 0.293, 1.8 - 0.27 * j, C.teal)
      b.box(i * 2.36, 6.08, 1.13, 0.066, 1, 0.066, C.gold)
      b.box(i * 2.36 + 0.4, 6.31, 1.13, 0.81, 0.45, 0.078, C.red)
    }
  }
  function lamp() {
    b.box(0, 1.79, 0.83, 3.65, 3.45, 1.78, 0x733c33)
    b.box(0, 3.6, 0.83, 4, 0.24, 2, 0xb87146)
    for (const y of [0.67, 1.83, 2.98]) {
      b.box(0, y, 1.79, 3.46, 0.94, 0.18, 0x9c5141)
      b.box(0, y, 1.91, 0.32, 0.19, 0.15, C.gold)
    }
    b.cyl(0, 3.79, 1, 0.83, 0.17, C.gold, 14)
    b.cyl(0, 4.88, 1, 0.15, 2.05, C.gold, 10)
    b.cyl(0, 4.44, 1, 0.522, 0.76, 0xb86037, 10, 'y', 0.2, 0.258)
    b.cyl(0, 5.99, 1, 1.41, 1.66, 0xffc673, 16, 'y', 0.98, 0.864)
    b.cyl(0, 5.19, 1, 1.427, 0.095, 0xffe096, 16, 'y', 1)
    b.cyl(0, 6.82, 1, 0.91, 0.12, C.gold, 16)
  }
  function clock() {
    b.cyl(0, 0, 0, 1.96, 0.252, C.brown, 24, 'z')
    b.cyl(0, 0, 0.15, 1.82, 0.12, C.gold, 24, 'z', 0.21)
    b.cyl(0, 0, 0.22, 1.68, 0.095, C.iron, 24, 'z')
    for (let i = 0; i < 12; i++)
      b.at(
        0,
        0,
        0,
        i * 0,
        () => b.box(0, 1.42, 0.29, 0.098, i % 3 ? 0.19 : 0.35, 0.042, C.pale, 0.65),
        0,
        (i * pi) / 6,
      )
    b.line([0, 0, 0.37], [-0.6, 0.71, 0.37], 0.14, C.white)
    b.line([0, 0, 0.37], [0.55, 1.11, 0.37], 0.084, C.white)
    b.cyl(0, 1.425, 0.333, 0.132, 0.09, C.gold, 8, 'z', 0.78)
    const hand = new Parts()
    hand.box(0, 0.55, 0.48, 0.064, 1.85, 0.035, 0xf46642, 0.81)
    hand.cyl(0, -0.372, 0.49, 0.132, 0.044, C.red, 8, 'z', 0.63)
    hand.cyl(0, 0, 0.51, 0.141, 0.091, C.gold, 8, 'z')
    clockHand = hand.mesh(material)
    clockHand.position.setFromMatrixPosition(b.mat)
    scene.add(clockHand)
  }
  function shelf() {
    const colors = [C.pine, C.red, C.brown, C.teal, C.darkred, C.night, 0xab5839]
    b.box(0, 4.5, 0.32, 6.16, 9, 0.5, deep)
    for (const s of [-1, 1]) b.box(s * 3, 4.52, 0.78, 0.32, 9.22, 1.55, trim)
    for (const y of [0.08, 3.11, 6.2, 9.24]) {
      b.box(0, y, 0.78, 6.51, 0.25, 1.77, 0x8e5147)
      if (y > 9) break
      for (let i = 0; i < 12; i++) {
        const h = 1.3 + rng() * 1.41,
          w = 0.422,
          x = (i - 5.5) * 0.466
        const col = colors[Math.floor(rng() * 7)]
        b.box(x, y + 0.13 + h / 2, 0.95, w, h, 1.13, col)
        for (const f of [0.15, 0.78, 0.86]) b.box(x, y + 0.13 + h * f, 1.527, w, 0.055, 0.045, C.gold)
      }
    }
  }
  function pennants() {
    for (let i = 0; i < 26; i++) {
      const x = (i - 12.5) * 1.13,
        y = 8.9 - Math.cos(x * 0.31) * 1.04
      const next = 8.9 - Math.cos((x + 1.13) * 0.31) * 1.04
      b.line([x, y, 2.05], [x + 1.13, next, 2.05], 0.036, C.brown)
      b.cyl(x, y - 0.17, 2.04, 0.112, 0.23, 0xffda83, 7, 'y', 1, 0.057)
      if (i % 2 === 0) {
        const cc = [C.red, C.teal, C.gold][i % 3]
        for (let j = 0; j < 5; j++)
          b.box(x + 0.55, 0.5 * (y + next) - 0.072 - j * 0.138, 2.05, 0.72 - j * 0.14, 0.145, 0.048, cc)
      }
    }
  }
  for (const s of [-1, 1]) {
    const ang = s === -1 ? 0 : pi
    b.at(0, 0, s * (HALF_Z + 2.46), ang, () => {
      wainscot(roomW)
      b.at(-6.5, 0, 0, 0, () => nightWindow(s < 0))
      b.at(10.3, 0, 0, 0, lamp)
      if (s < 0) b.at(2.28, 5.84, 0.31, 0, clock)
      else picture(2.89, 6.31, 5.48, 4.16, 0)
      b.at(-0.15, 0, 0.36, 0, () => chest(b, 6.36, 2.85, 1.58, s === 1))
      pennants()
    })
    lightSprite(scene, -s * 10.3, 5.92, s * (HALF_Z - 0.082), 7.9, 0xffad47, 0.56)
    lightSprite(scene, s * 7.8, 7.36, s * (HALF_Z + 1.64), 8.2, 0x6bbfff, 0.39)
    for (let j = 0; j < 26; j++) {
      const x = (j - 12.5) * 1.13
      lightSprite(scene, -s * x, 8.75 - Math.cos(x * 0.31) * 1.04, s * (HALF_Z + 0.32), 0.81, 0xffcb68, 0.57)
    }
    scene.add(b.mesh(material))
    b = new Parts()
    b.at(s * (HALF_X + 2.36), 0, 0, (-s * pi) / 2, () => {
      wainscot(roomD, true)
      b.at(-6.9, 0, -0.1, 0, shelf)
      if (s < 0) {
        b.at(6.74, 0, 0.12, 0, castle)
        picture(6.65, 8.16, 5.2, 3.56, 2)
      } else {
        picture(6.31, 6.05, 6.98, 5.86, 1)
        b.at(6.5, 0, 0.27, 0, () => chest(b, 6.03, 2.74, 1.69, true))
      }
      // Train portals: different badges at each end of the track.
      b.at(0, 5.86, 0.32, 0, () => {
        b.cyl(0, 0, 0, 1.6, 0.15, s < 0 ? C.darkred : C.pine, 12, 'z')
        b.ring(0, 0, 0.116, 1.54, 0.117, 0.13, C.gold, 12, 0.35)
        if (s < 0) gear(b, 0, 0, 0.19, 1.09)
        else b.star(0, 0, 0.148, 1.13, C.pale, 0.51)
      })
    })
    scene.add(b.mesh(material))
    b = new Parts()
  }
  b.box(0, 12.4, 0, roomW, 0.3, roomD, 0x182340)
  scene.add(b.mesh(material))
  return (t) => {
    // One lap per train, at twelve o'clock on the crowd cue.
    clockHand.rotation.z = (-(t - trainCenter) * pi * 2) / trainPeriod
  }
}
export function createRoom(scene) {
  floor(scene)
  const base = new Parts(),
    knobs = []
  const clock = walls(new Parts(), scene)
  const low = []
  furniture(base, knobs, scene, low)
  const signals = railway(base, scene)
  const fixed = base.mesh(material)
  scene.add(fixed)
  const train = makeTrain(scene)
  const light = stations.map((v) => lightSprite(scene, v.x, 1.45, v.z, 1.85, C.gold, 0.34))
  const dustGeometry = new T.BufferGeometry()
  const dust = new Float32Array(210 * 3)
  const random = randomizer(611)
  for (let i = 0; i < dust.length; i += 3) {
    dust[i] = (random() - 0.5) * 2 * HALF_X
    dust[i + 1] = random() * 6
    dust[i + 2] = (random() - 0.5) * 2 * HALF_Z
  }
  dustGeometry.setAttribute('position', new T.BufferAttribute(dust, 3))
  const motes = new T.Points(
    dustGeometry,
    new T.PointsMaterial({
      color: 0xffde8b,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      size: 0.032,
    }),
  )
  scene.add(motes)
  let previousTime = 0
  return (t, actors, self, camera, dt) => {
    // Low cover can sit between a third-person camera and the local toy's
    // waist. Fade that cover for this camera only. Never affect collision,
    // shots or the view of someone looking at the other side of the prop.
    const waist = { x: self.x, y: 0.56, z: self.z }
    const dir = vector(waist, camera),
      span = Math.hypot(distance(waist, camera), camera.y - waist.y)
    for (const { box, paint } of low) {
      const hidden = hitBox(waist, dir, box, 0.14) < span
      const alpha = paint.uniforms.opacity
      alpha.value += ((hidden ? 0.17 : 1) - alpha.value) * damp(dt, hidden ? 30 : 16)
      if (alpha.value > 0.989) alpha.value = 1
      paint.transparent = alpha.value < 1
    }
    train(t)
    clock(t)
    signals(t)
    motes.position.y = 0.25 * Math.sin(t * 0.42)
    motes.position.x = 0.16 * Math.cos(t * 0.5)
    for (let j = 0; j < knobs.length; j++) {
      const busy = actors.some((a) => a.mode === 3 && distance(a, stations[j]) < 1.65)
      knobs[j].rotation.y += clamp(t - previousTime, 0, 0.18) * (busy ? 5.5 : 0.42)
      light[j].material.opacity =
        ((busy ? 0.66 : 0.34) + Math.sin(t * 4) * 0.089) * knobs[j].material.uniforms.opacity.value
    }
    previousTime = t
  }
}
