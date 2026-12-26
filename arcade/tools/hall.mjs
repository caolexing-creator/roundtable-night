// Rebuild only the owner's visual diorama and avatar gallery from the pinned
// Roundtable Night web release. No network, profile, identity or save routines.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { transformSync } from 'esbuild'
import { format } from 'prettier'
const root = process.argv[2] || (existsSync('../night-97a38892defbb2.js') ? '..' : '../roundtable-night')
const lines = transformSync(readFileSync(join(root, 'night-97a38892defbb2.js'), 'utf8'), {
  charset: 'utf8',
  legalComments: 'eof',
  minify: false,
  loader: 'js',
}).code.split('\n')
if (!lines[15931].startsWith('function Z1(') || !lines[15823].startsWith('function X1('))
  throw Error('Use the pinned web release c839f6c with the bundled esbuild version.')
const blocks = [
  [12011, 12134],
  [12748, 13000],
  [13559, 13567],
  [13626, 13629],
  [15279, 16031],
]
const body = blocks.map(([first, last]) => lines.slice(first - 1, last).join('\n')).join('\n')
const preface = `// 圆桌密令 • published 3D atlas (c839f6c). Generated via tools/hall.mjs.
import {
  Vector3 as q, Color as je, BoxGeometry as ho, IcosahedronGeometry as qm, Matrix4 as Ft, Quaternion as yr, Euler as kr, MeshLambertMaterial as po, DoubleSide as ui, MeshBasicMaterial as hn, ShaderMaterial as Mi, Vector2 as ut, Mesh as Ot, PlaneGeometry as Mr, CylinderGeometry as ud, BufferGeometry as ri, Float32BufferAttribute as Vt, Group as Za, SRGBColorSpace as ci, Vector4 as Ct, DataTexture as Gm, LinearFilter as or, Sprite as Vm, SpriteMaterial as ld, AdditiveBlending as Dr, NormalBlending as Pr, SphereGeometry as Vl, BackSide as bi, DirectionalLight as as, HemisphereLight as $l, OrthographicCamera as zn, Scene as ns, WebGLRenderer, PCFSoftShadowMap
} from 'three'
import { makeAnimal } from './animal-models.js'
import { towerClock, wakeIsland } from './landmarks.js'
const hi = i => ({model:i})
const tc = i => ({faces:makeAnimal(i).map(f=>{
  const bone=f.bone?.slice()
  if(bone?.[3]>5)bone[3]-=2
  return {...f,bone}
})})
function _c(canvas,fallback){
  if(fallback) throw Error('WebGL 2 unavailable')
  const r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  r.shadowMap.enabled=true
  r.shadowMap.type=PCFSoftShadowMap
  r.setClearColor(0x0b1424,1)
  return [r,(scene,cam)=>r.render(scene,cam)]
}
export {Z1 as createAtlas, X1 as atlasScene, Mc as miniature, Sc as layout, Do as timeOfDay}
`
const code =
  preface +
  body.replace(
    'avalon: $4, undercover: W4, cipher: j4',
    'avalon:(e,t)=>{$4(e,t);towerClock(e)}, undercover:(e,t)=>{W4(e,t);wakeIsland(e)}, cipher:j4',
  )
writeFileSync(
  'src/atlas.js',
  await format(code, { parser: 'babel', printWidth: 110, semi: false, singleQuote: true }),
)
const art = Array.from(
  { length: 10 },
  (_, i) =>
    'data:image/webp;base64,' +
    readFileSync(join(root, 'art', 'pieces', 'guest' + i + '.webp')).toString('base64'),
)
writeFileSync(
  'src/portraits.js',
  '// 圆桌密令 • lobby avatars. Generated via tools/hall.mjs.\nexport const portraits = ' +
    JSON.stringify(art, null, 2) +
    '\n',
)
