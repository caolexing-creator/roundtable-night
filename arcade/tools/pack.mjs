// Keep the playable releases separate from editor-only source and dependencies.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs'
import { zipSync } from 'fflate'
import { join } from 'node:path'
export const runtime = [
  'index.html',
  'app.js',
  'style.css',
  'midnight.webp',
  'lanterns.webp',
  'mark.svg',
  'jersey.woff2',
  'title.woff',
  'notice.txt',
]
function archive(name, entries) {
  const files = {}
  for (const [relative, from] of Object.entries(entries)) {
    const data = readFileSync(from),
      mode = relative.endsWith('.command') ? 0o100755 : 0o100644
    files['Clockwork-' + name + '/' + relative] = [
      data,
      { os: 3, attrs: (mode << 16) >>> 0, mtime: new Date(2026, 11, 25, 12, 0, 0) },
    ]
  }
  const zip = zipSync(files, { level: 8 })
  mkdirSync('release', { recursive: true })
  writeFileSync('release/Clockwork-' + name + '.zip', zip)
  return zip
}
export function lan() {
  const entries = { 'server.cjs': 'server.cjs', 'Clockwork.html': 'Clockwork.html' }
  for (const a of readdirSync('launch').sort()) entries[a] = 'launch/' + a
  for (const a of runtime) entries['dist/' + a] = 'dist/' + a
  return archive('LAN', entries)
}
export function source() {
  const entries = {}
  function include(path) {
    if (path.endsWith('keyart.png') || path.endsWith('stage-preview.js')) return
    if (statSync(path).isDirectory()) {
      for (const file of readdirSync(path).sort()) include(join(path, file))
    } else entries[path] = path
  }
  for (const name of [
    '.gitignore',
    '.gitattributes',
    'package.json',
    'package-lock.json',
    'README.md',
    'REVIEW.md',
    'NOTICE.md',
    'index.html',
    'style.css',
    'server.mjs',
    'src',
    'assets',
    'tests',
    'tools',
    'launch',
    'drizzle',
  ])
    include(name)
  return archive('Source', entries)
}
if (process.argv[2] === 'all') console.log('Release archives', lan().length, source().length)
