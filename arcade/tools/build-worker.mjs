import { build } from 'esbuild'
import { lan, runtime } from './pack.mjs'
import { mkdirSync, readFileSync, existsSync, copyFileSync, cpSync } from 'node:fs'
import { join, extname } from 'node:path'
const output = 'dist'
if (!existsSync('dist/index.html')) throw Error('Build the game with npm run build first')
const mime = {
  js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  html: 'text/html; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  webp: 'image/webp',
  woff: 'font/woff',
  woff2: 'font/woff2',
  svg: 'image/svg+xml',
}
const files = { '/Clockwork-LAN.zip': ['application/zip', true, Buffer.from(lan()).toString('base64')] }
for (const name of runtime) {
  const type = extname(name).slice(1)
  if (!mime[type]) continue
  const binary = ['woff', 'woff2', 'webp'].includes(type)
  const data = readFileSync(join('dist', name)).toString(binary ? 'base64' : 'utf8')
  files['/' + name] = [
    mime[type],
    binary,
    type === 'html' ? data.replace('<html lang="zh-CN">', '<html lang="zh-CN" data-download>') : data,
  ]
}
const contents = `
import {dispatch} from './src/worker-api.js'
import {RoomError} from './src/room.js'
const resources=${JSON.stringify(files)}
function json(value){return Response.json(value,{headers:{'cache-control':'no-store'}})}
export default {
 async fetch(request,env){
   const url=new URL(request.url),path=url.pathname
   if(path==='/api/info')return json({ws:false,lan:[],download:true})
   if(path==='/api/room'&&request.method==='POST'){
     try{
       if(request.headers.get('sec-fetch-site')==='cross-site')return json({error:'lost'})
       const raw=await request.text()
       if(raw.length>4096)return json({error:'lost'})
       const input=JSON.parse(raw)
       return json(await dispatch(env.DB,input))
     }catch(e){
       if(!(e instanceof RoomError))console.error('Room service',e.name)
       return json({error:e instanceof RoomError?e.message:'network'})
     }
   }
   const value=resources[path==='/'?'/index.html':path]
   if(!value||!['GET','HEAD'].includes(request.method))return new Response('Not found',{status:404})
   const [type,binary,body]=value
   let data=request.method==='HEAD'?null:body
   if(data&&binary){
     const source=atob(body)
     data=new Uint8Array(source.length)
     for(let i=0;i<source.length;i++)data[i]=source.charCodeAt(i)
   }
   return new Response(data,{headers:{'content-type':type,'x-content-type-options':'nosniff','cache-control':'no-cache','referrer-policy':'no-referrer'}})
 }
}
`
await build({
  stdin: { contents, resolveDir: process.cwd(), sourcefile: 'clockwork-worker.mjs', loader: 'js' },
  outfile: join(output, 'server', 'index.js'),
  platform: 'browser',
  format: 'esm',
  bundle: true,
  target: 'es2022',
  minify: true,
})
cpSync('drizzle', join(output, 'drizzle'), { recursive: true })
if (existsSync('.openai/hosting.json')) {
  mkdirSync(join(output, '.openai'), { recursive: true })
  copyFileSync('.openai/hosting.json', join(output, '.openai', 'hosting.json'))
}
console.log('Built Worker with', Object.keys(files).length, 'local resources.')
