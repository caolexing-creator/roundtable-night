// Source: the owner's published Roundtable Night models (web build c839f6c).
// Keep the original faces and clothing. Isolate a tiny modelling routine, with
// extra pivots for animating the legs, rather than loading their app or storage.
import { readFileSync, writeFileSync } from 'node:fs'
import { format } from 'prettier'
import { existsSync } from 'node:fs'
const file =
  process.argv[2] ||
  (existsSync('../night-97a38892defbb2.js') ? '..' : '../roundtable-night') + '/night-97a38892defbb2.js'
const src = readFileSync(file, 'utf8')
const part = (a, b) => {
  const s = src.indexOf(a),
    e = src.indexOf(b, s)
  if (s < 0 || e < s) throw Error('Check the source model version')
  return src.slice(s, e)
}
let code =
  part('var dt=2*Math.PI,Qe=1,B=2,vo=3', 'var la=Object.freeze') + part('var bt=14654531,', 'var ua=[["新月"')
function edit(a, b) {
  if (!code.includes(a)) throw Error('Expected model element missing: ' + a)
  code = code.replace(a, b)
}
edit('x(u,f);for(let M of yt){', 'for(let M of yt){')
edit(
  'o(b,-36,0,35,68,40,u),c(b,-67,6',
  's(M<0?4:5,b,-20,0,()=>{o(b,-31,0,33,36,37,u);s(M<0?6:7,b,-47,0,()=>{o(b,-57,0,33,25,38,u),o(b+M*17,-47,0,5,11,11,f,B),c(b,-70,6',
)
edit('c(b,-81,6,42,6,60,Tt)', 'c(b,-84,6,42,6,60,Tt)')
edit('o(b,-55,26,9,7,3,f,B);let w=', 'o(b,-55,26,9,7,3,f,B)})});let w=')
edit(
  'function x(m,g){' +
    part('function x(m,g){a(0,-111', 'function v({cloth:').slice('function x(m,g){'.length),
  '',
)
edit('pedestal:x,', '')
code += '\nexport const makeAnimal = (index) => ls("guest" + index, builder => p0(builder,index)).faces;\n'
writeFileSync(
  'src/animal-models.js',
  '// 圆桌密令 • 10 original suits and heads, no base, hinged boots\n' +
    (await format(code, { parser: 'babel', printWidth: 110 })),
)
