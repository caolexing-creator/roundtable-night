// Name cards and recent results stay on this device. Seat keys live only in the
// current tab. A QR or copied URL contains a six-digit room code, never a key.
import QRCode from 'qrcode'
import { createAtlas, timeOfDay, layout } from './atlas.js'
import { SKINS } from './world.js'
import {
  $,
  all,
  visible,
  text,
  open,
  dismiss,
  copyValue,
  read,
  write,
  setURL,
  announce,
  modal,
  mobile,
  file,
} from './ui.js'
import {
  games,
  gameTitle,
  action,
  smallButton,
  safe,
  portrait,
  nameField,
  facePicker,
  tableHint,
  setup,
  seats,
  rules,
} from './tables.js'
import { icon } from './icons.js'

function json(key, fallback) {
  try {
    return JSON.parse(read(key, true) || 'null') ?? fallback
  } catch {
    return fallback
  }
}
function clean(str) {
  return Array.from(
    String(str ?? '')
      .trim()
      .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069<>&]/gu, ''),
  )
    .slice(0, 12)
    .join('')
}
const old = json('arcade-card', {})
const avatar = Number.isInteger(old.avatar) && SKINS[old.avatar] ? old.avatar : 0
const person = { avatar, name: clean(old.name) || SKINS[avatar] + (10 + Math.floor(Math.random() * 90)) }
function editFields(save = false) {
  let index = person.avatar
  function choose(i) {
    index = i
    $('change-face').innerHTML = portrait(index)
    all('[data-avatar]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.avatar === index)))
  }
  $('change-face').onclick = () => {
    if ($('picker')) $('picker').hidden = !$('picker').hidden
    else choose((index + 1) % 10)
  }
  for (const b of all('[data-avatar]')) b.onclick = () => choose(+b.dataset.avatar)
  if (!save) visible('picker', false)
  return () => {
    const name = clean($('nick').value)
    if (!name) {
      announce('给自己取个昵称吧')
      $('nick').focus()
      return false
    }
    Object.assign(person, { name, avatar: index })
    write('arcade-card', JSON.stringify(person), true)
    $('account').innerHTML = portrait(index)
    return true
  }
}
function historyItems() {
  const saved = json('arcade-history', [])
  return Array.isArray(saved)
    ? saved.filter((m) => m && ['clock', 'carry'].includes(m.game)).slice(0, 10)
    : []
}
export function record(p, title) {
  const recent = historyItems()
  const key = p.code ? p.code + '.' + p.round + '.' + p.mode : null
  if (key && sessionStorageSafe(key)) return
  const line =
    p.mode === 'clock'
      ? p.me.hits + ' 次命中 · ' + p.me.gags + ' 次合拍'
      : Math.floor(p.best) + ' 米 · ' + p.saves + ' 次救场'
  const when = new Date()
  recent.unshift({ game: p.mode, line, title, time: when.getMonth() + 1 + ' 月 ' + when.getDate() + ' 日' })
  write('arcade-history', JSON.stringify(recent.slice(0, 10)), true)
}
function sessionStorageSafe(key) {
  if (read('result-' + key)) return true
  write('result-' + key, '1')
  return false
}
export function createFoyer({ enter, settings, leave, sound, connection, state }) {
  let atlas,
    focus = null,
    capacity = 2,
    signature = '',
    returning = false,
    failed = false
  const host = $('atlas')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  function paint(pause = false) {
    if (pause) {
      atlas?.update(null, true)
      return
    }
    const sky = timeOfDay()
    text('welcome', sky.title)
    $('account').innerHTML = portrait(person.avatar)
    $('hall').classList.toggle('focus', !!focus)
    $('hall').dataset.game = focus || ''
    if (!failed) {
      try {
        atlas ??= createAtlas(host, undefined, () => {})
        atlas.update(
          {
            sky: sky.id,
            avatar: person.avatar,
            focus: games[focus]?.id || null,
            result: false,
            still: still.matches,
          },
          false,
        )
        if (host.dataset.surface !== 'unavailable') return
      } catch {
        failed = true
      }
    }
    host.dataset.surface = 'unavailable'
    // Keep island controls accessible even on a device without WebGL2.
    const zones = layout(innerWidth, innerHeight, $('welcome').getBoundingClientRect().bottom + 8, 68).zones
    all('[data-act="choose"]').forEach((button, i) => {
      const z = zones[i]
      Object.assign(button.style, {
        left: z.left + 'px',
        top: z.top + 'px',
        width: z.width + 'px',
        height: z.height + 'px',
      })
    })
  }
  const transition = () => {
    if (!focus) return
    return atlas?.enter(games[focus].id)
  }
  function home() {
    signature = ''
    returning = false
    focus = null
    visible('hall', true)
    visible('restore-config', false)
    dismiss()
    setURL()
    paint()
  }
  function account(back = home) {
    open(
      'account',
      '我的名片',
      nameField(person) +
        facePicker(person.avatar) +
        '<small>头像只在大厅和等候桌显示。进入玩具房，大家都会变成同一只赤狐。</small>' +
        action('save-name', '保存名片', 'gold', 'check'),
      back,
    )
    const save = editFields(true)
    $('save-name').onclick = () => {
      if (save()) {
        paint()
        back()
      }
    }
    $('nick').onkeydown = (e) => {
      if (e.key === 'Enter') $('save-name').click()
    }
  }
  function log() {
    const data = historyItems()
    open(
      'log',
      '对局记录',
      (data.length
        ? data
            .map(
              (r) =>
                '<div class="row recent"><div><b>' +
                gameTitle(r.game) +
                '</b><small>' +
                safe(r.line) +
                '</small></div><div>' +
                safe(r.title) +
                '<small>' +
                safe(r.time) +
                '</small></div></div>',
            )
            .join('')
        : '<p class="detail">和朋友完成第一局后，战绩会记在这里。</p>') +
        '<small>只保留本机最近十局。</small>' +
        action('back', '返回'),
      more,
    )
    $('back').onclick = more
  }
  function more() {
    open(
      'more',
      '更多',
      '<div class="option-list">' +
        smallButton('card', '我的名片', 'person') +
        smallButton('recent', '对局记录', 'clock') +
        smallButton('setup-more', '声音与画面', 'volume') +
        (document.documentElement.hasAttribute('data-download')
          ? '<a href="/Clockwork-LAN.zip" download>' + icon('screen') + '下载局域网版</a>'
          : '') +
        '<a href="https://caolexing-creator.github.io/roundtable-night/" rel="noopener noreferrer">' +
        icon('home') +
        '经典桌游大厅</a></div>' +
        '<small>圆桌密令 · 动作剧场' +
        (file ? ' · 本地窗口版' : ' · 试玩分支') +
        '<br>两款游戏共用这个大厅，房号与经典桌游分开。名片和战绩仅保存在本机。</small>',
      home,
    )
    $('card').onclick = () => account(more)
    $('recent').onclick = log
    $('setup-more').onclick = () => settings(false, more)
  }
  function help(back) {
    open(
      'rules',
      games[focus].name + ' · 玩法',
      rules(focus, mobile(), false) + action('resume', '知道了', 'gold'),
      back,
    )
    $('resume').onclick = back
  }
  function choose(mode) {
    if (!games[mode]) return
    if (!focus) sound.clack(0.24)
    focus = mode
    visible('restore-config', false)
    const extras =
      smallButton('see', '看场景', 'swap') + (mode !== 'classic' ? smallButton('how', '玩法', 'book') : '')
    open('config', gameTitle(mode), setup(mode, capacity), home, extras)
    modal.dataset.game = mode
    modal.dataset.view = 'setup'
    paint()
    $('see').onclick = () => {
      dismiss()
      visible('restore-config', true)
      $('restore-config').focus()
      paint()
    }
    if (mode === 'classic') return
    $('how').onclick = () => help(() => choose(mode))
    all('[data-capacity]').forEach(
      (b) =>
        (b.onclick = () => {
          capacity = +b.dataset.capacity
          all('[data-capacity]').forEach((a) => a.setAttribute('aria-pressed', String(a === b)))
          $('number-hint').innerHTML = tableHint(capacity)
          sound.clack(0.18)
        }),
    )
    $('create').onclick = () => {
      write('arcade-card', JSON.stringify(person), true)
      enter('create', '', undefined, { ...person, game: mode, count: mode === 'carry' ? 2 : capacity })
    }
    $('practice').onclick = () => {
      if (mode === 'clock') return enter('practice')
      open(
        'pair',
        '同屏双人',
        '<div class="still carry"></div><div class="item">' +
          icon('person') +
          '<p class="detail"><strong>前排</strong>　WASD 移动，空格跳跃，左 Shift 扶稳。</p></div><div class="item">' +
          icon('person') +
          '<p class="detail"><strong>后排</strong>　方向键移动，回车跳跃，右 Shift 扶稳。</p></div><small>需要一副键盘。两个人一起往前走，按住跳跃可以自动跨栏。</small>' +
          action('begin-pair', '两个人都坐好了', 'gold', 'play') +
          action('online-pair', '用两台设备开桌'),
        () => choose(mode),
      )
      $('begin-pair').onclick = () => enter('pair')
      $('online-pair').onclick = () => enter('create', '', undefined, { ...person, game: 'carry', count: 2 })
    }
  }
  function join(code = '', error = '') {
    open(
      'join',
      '加入房间',
      '<form id="join-form" class="entry"><label for="pin">' +
        (code ? '房间号已填好，确认昵称后入座' : '输入朋友发来的六位房间号') +
        '</label><input id="pin" maxlength="6" autocomplete="off" inputmode="numeric" pattern="[0-9]{6}" placeholder="000000" required>' +
        nameField(person) +
        facePicker(person.avatar) +
        '<button type="submit" class="action gold">' +
        icon('group') +
        '确认入座</button></form>' +
        '<small>' +
        (file
          ? '用同一浏览器另开一个窗口，房主窗口需要保持打开。'
          : '动作剧场专用房号。入座后点准备，由房主开始对局。') +
        '</small>',
      home,
    )
    const save = editFields()
    const pin = $('pin')
    pin.value = code
    pin.oninput = () => (pin.value = pin.value.replace(/[^0-9]/g, '').slice(0, 6))
    $('join-form').onsubmit = (e) => {
      e.preventDefault()
      if (pin.value.length === 6 && save()) enter('join', pin.value, undefined, { ...person })
    }
    if (!code) pin.focus()
    if (error) announce(error)
  }
  function showInvite() {
    if (state()?.phase !== 'lobby') return
    const c = connection(),
      code = c.code
    const lan = ['localhost', '127.0.0.1'].includes(location.hostname) && c.info.lan?.[0]
    const invite = file ? code : (lan || location.origin + location.pathname) + '?room=' + code
    open(
      'invite',
      '邀请朋友',
      '<div class="center"><small>' +
        gameTitle(state().mode) +
        ' · 六位房间号</small><div class="access num">' +
        code +
        '</div></div>' +
        (!file
          ? '<canvas id="qr" aria-label="房间二维码"></canvas><input class="join-url" id="url" readonly aria-label="邀请链接">'
          : '') +
        '<p class="detail center">' +
        (file
          ? '用同一浏览器另开窗口，输入房号。'
          : lan
            ? '同一 Wi-Fi 下，用另一台设备扫码。'
            : '扫码或打开邀请链接，确认昵称后入座。') +
        '</p>' +
        action('copy', file ? '复制房号' : '复制邀请链接', 'gold', 'copy') +
        action('resume', '返回房间'),
      restore,
    )
    if ($('url')) {
      $('url').value = invite
      $('url').onclick = (e) => e.target.select()
      const qr = $('qr')
      QRCode.toCanvas(qr, invite, {
        width: 300,
        margin: 3,
        color: { dark: '#141825', light: '#fff3df' },
      }).catch(() => (qr.hidden = true))
    }
    $('copy').onclick = () => copyValue(invite, 'copy')
    $('resume').onclick = restore
  }
  function restore() {
    room(state(), true)
  }
  function exit() {
    const host = state()?.seat === 0
    if (host && state().seats > 1) {
      open(
        'leave',
        '解散房间？',
        '<p class="detail">桌友都会回到大厅。</p>' +
          action('resume', '留在房间', 'gold') +
          action('confirm', '解散房间'),
        restore,
      )
      $('resume').onclick = restore
      $('confirm').onclick = () => leave()
    } else leave()
  }
  function room(p, force = false) {
    if (p?.phase !== 'lobby') return
    const sig = JSON.stringify([p.seat, p.roster])
    if (returning && !force && (modal.dataset.view !== 'seats' || sig === signature)) return
    const first = !returning
    if (!first && signature !== sig) sound.clack(0.19)
    returning = true
    signature = sig
    const previous = modal.contains(document.activeElement) ? document.activeElement?.id : null
    const scroll = !first && modal.dataset.view === 'seats' ? modal.scrollTop : 0
    focus = p.mode
    open('config', gameTitle(p.mode), seats(p), exit, smallButton('how', '玩法', 'book'))
    modal.dataset.game = p.mode
    modal.dataset.view = 'seats'
    visible('loading', false)
    $('how').onclick = () => help(restore)
    $('invite').onclick = showInvite
    $('copy-code').onclick = () => copyValue(p.code)
    for (const el of all('[data-invite]')) el.onclick = showInvite
    $('exit').onclick = exit
    if ($('start'))
      $('start').onclick = () => {
        $('start').disabled = true
        text('waiting', '正在开始…')
        connection()?.start()
      }
    if ($('ready'))
      $('ready').onclick = () => {
        $('ready').disabled = true
        connection()?.ready(!p.ready)
      }
    if (previous && $(previous)) $(previous).focus({ preventScroll: true })
    if (scroll) modal.scrollTop = scroll
    paint()
  }
  function init() {
    $('account').onclick = () => account()
    $('join').onclick = () => join()
    $('more').onclick = more
    $('restore-config').onclick = () => choose(focus)
    all('[data-act="choose"]').forEach((el) => (el.onclick = () => choose(el.dataset.game)))
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('restore-config').hidden) choose(focus)
    })
    window.addEventListener('resize', () => {
      if (!playerHidden() && failed) paint()
    })
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !playerHidden()) paint()
    })
    paint()
  }
  const playerHidden = () => $('hall').hidden
  return { init, home, join, choose, room, restore, transition, pause: () => paint(true) }
}
