// Portable LAN release: use an available port and open the host's browser.
// All clients load from this machine. The release has no runtime npm modules.
const { createServer } = require('node:net')
const { execFile } = require('node:child_process')
const http = require('node:http')
const path = require('node:path')
process.chdir(__dirname)
const probe = createServer()
probe.on('error', (err) => {
  console.error('无法启动局域网服务，请确认网络权限。', err.message)
  process.exitCode = 1
})
probe.listen(0, '0.0.0.0', () => {
  const port = String(probe.address().port)
  probe.close(() => {
    process.env.PORT = port
    require(path.join(__dirname, 'server.cjs'))
    const url = 'http://127.0.0.1:' + port + '/'
    const show = () => {
      const opener =
        process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer.exe' : 'xdg-open'
      if (!process.argv.includes('--no-browser'))
        execFile(opener, [url], (err) => {
          if (err) console.log('浏览器地址  ' + url)
        })
      console.log('\n选择一款游戏，点「和朋友开桌」，再点「邀请」让同一 Wi-Fi 下的朋友扫码入座。')
      console.log('试玩期间请保留本窗口。结束后按 Ctrl+C 即可关闭服务。\n')
    }
    http
      .get(url, (r) => {
        r.resume()
        show()
      })
      .on('error', () => console.log('请在浏览器打开  ' + url))
  })
})
