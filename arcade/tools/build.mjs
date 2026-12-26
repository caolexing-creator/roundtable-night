import { build } from 'esbuild'
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
const read = (f) => readFileSync(f, 'utf8')
mkdirSync('dist', { recursive: true })
const res = await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  legalComments: 'eof',
  outfile: 'dist/app.js',
  metafile: true,
})
for (const name of ['index.html', 'style.css']) copyFileSync(name, 'dist/' + name)
for (const name of ['jersey.woff2', 'title.woff', 'midnight.webp', 'lanterns.webp', 'mark.svg'])
  copyFileSync('assets/' + name, 'dist/' + name)
const notices = ['Jersey-LICENSE', 'NotoSerifSC-OFL', 'Three-LICENSE', 'QR-LICENSE', 'ws-LICENSE']
  .map((name) => name + '\n' + read('assets/' + name + '.txt'))
  .join('\n\n')
writeFileSync('dist/notice.txt', notices)
const uri = (file, mime) => 'data:' + mime + ';base64,' + readFileSync('assets/' + file).toString('base64')
let style = read('style.css')
  .replaceAll('jersey.woff2', uri('jersey.woff2', 'font/woff2'))
  .replaceAll('title.woff', uri('title.woff', 'font/woff'))
  .replaceAll('midnight.webp', uri('midnight.webp', 'image/webp'))
  .replaceAll('lanterns.webp', uri('lanterns.webp', 'image/webp'))
let html = read('index.html')
  .replace('<html lang="zh-CN">', '<html lang="zh-CN" data-local>')
  .replaceAll('mark.svg', uri('mark.svg', 'image/svg+xml'))
html = html
  .replace(/<link rel="stylesheet" href="style.css"\s*\/?>/, () => '<style>' + style + '</style>')
  .replace(
    '<script src="app.js"></script>',
    () => '<script>' + read('dist/app.js').replace(/<\/script/gi, '<\\/script') + '</script>',
  )
writeFileSync('Clockwork.html', html + '\n<!--\n' + notices.replaceAll('--', '–') + '\n-->')
await build({
  entryPoints: ['server.mjs'],
  platform: 'node',
  target: 'node18',
  format: 'cjs',
  bundle: true,
  external: ['bufferutil', 'utf-8-validate'],
  outfile: 'server.cjs',
})
console.log(
  'Built',
  res.metafile.outputs['dist/app.js'].bytes,
  'bytes. Standalone LAN server and offline page ready.',
)
