// Text, controls and small pieces of native table UI shared across both modes.
import { icon } from './icons.js'
import { portraits } from './portraits.js'
import { SKINS } from './world.js'

export const games = {
  clock: {
    id: 'avalon',
    name: '发条特工',
    people: '2–5 人',
    minutes: '2–3 分钟',
    hook: '四十只赤狐。谁的发条里藏着一把枪？',
    goal: '留到最后',
    scene: '午夜玩具房',
    tips: [
      ['person', '谁在装？', '所有人都是同一只赤狐。开局自动混入，移动即可接管。转动视角和观察都不会露馅。'],
      ['pulse', '听发条', '滴答越密、信号越亮，最近的真人就越近。声响不指方向，隔着积木也能听见。'],
      [
        'key',
        '跟上铃声',
        '列车一响，玩具会敬礼、打嗝或断电，也有几只会慢半拍。提示亮起时按模仿，跟对能补一格翻滚。',
      ],
      [
        'scope',
        '亮枪的一刻',
        '击中两次就能淘汰一人。打错玩具会卡枪。翻滚脱身，躲到大箱子后再混入。靠近金色摇柄停下可补给。',
      ],
      ['clock', '谁赢了？', '最后还在走动的特工获胜。时间到先比剩余耐久，三人以上再比命中数，相同则平局。'],
    ],
  },
  carry: {
    id: 'undercover',
    name: '午夜抬棺',
    people: '2 人',
    minutes: '1–3 分钟',
    hook: '把熟睡的小狮王抬上山。嘘，别把他颠醒！',
    goal: '双人合作',
    scene: '月光山道',
    tips: [
      ['group', '一前一后', '房主在前，朋友在后。两人一起朝坡上走。过弯时前面先转，后面跟着走回桥心。'],
      ['jump', '各跳各的', '红白矮栏只绊脚。轮到自己的脚靠近时跳，提前按住跳跃也能自动跨栏。'],
      ['brace', '顶住横锤', '等横锤让开再走，或两人都按住扶稳慢慢通过。金边变红时快往桥心挪。'],
      [
        'clock',
        '悬崖救场',
        '失衡时两人同时按住扶稳，持续 0.6 秒就能拉回来。掉下去会回到上一个铜铃，计时继续。',
      ],
      ['moon', '一起抵达', '从灯港出发，穿过松林与高空吊桥，在三分钟内把小狮王送进月宫。'],
    ],
  },
  classic: { id: 'cipher', name: '经典桌游', people: '3–10 人', minutes: '10–60 分钟' },
}
export const gameTitle = (m) => games[m].name
export const safe = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
export const smallButton = (id, label, ico = '') =>
  '<button type="button" id="' + id + '">' + (ico ? icon(ico) : '') + label + '</button>'
export const action = (id, label, kind = 'ink', ico = '') =>
  '<button type="button" class="action ' +
  kind +
  '" id="' +
  id +
  '">' +
  (ico ? icon(ico) : '') +
  label +
  '</button>'
export function portrait(index) {
  return '<img src="' + portraits[index] + '" draggable="false" alt="' + SKINS[index] + '">'
}
export function facePicker(index) {
  return (
    '<div id="picker" aria-label="选择大厅头像">' +
    SKINS.map(
      (s, i) =>
        '<button type="button" class="portrait" data-avatar="' +
        i +
        '" aria-pressed="' +
        (i === index) +
        '" aria-label="' +
        s +
        '">' +
        portrait(i) +
        '</button>',
    ).join('') +
    '</div>'
  )
}
export function nameField(person) {
  return (
    '<div class="nick-line"><button type="button" id="change-face" class="portrait" aria-label="更换头像">' +
    portrait(person.avatar) +
    '</button><label for="nick">昵称</label><input id="nick" maxlength="12" autocomplete="off" required value="' +
    safe(person.name) +
    '" placeholder="最多 12 个字"></div>'
  )
}
export const playersLine = (mode) =>
  '<div class="meta">' +
  icon('group') +
  games[mode].people +
  '<span></span>' +
  icon('clock') +
  games[mode].minutes +
  '</div>'
export function setup(mode, count) {
  if (mode === 'classic')
    return (
      playersLine(mode) +
      '<p class="hook">回到原大厅，和朋友开一桌。</p>' +
      '<div class="classics"><span>阿瓦隆<small>5–10 人</small></span><span>谁是卧底<small>3–8 人</small></span><span>无间风云<small>4–8 人</small></span></div>' +
      '<small>经典桌游使用原大厅的房号和存档。动作剧场的房号仅在这边有效。</small>' +
      '<a class="action gold" rel="noopener noreferrer" href="https://caolexing-creator.github.io/roundtable-night/">' +
      icon('home') +
      '前往原大厅</a>'
    )
  const c = mode === 'clock',
    info = games[mode]
  return (
    playersLine(mode) +
    '<p class="hook">' +
    info.hook +
    '</p>' +
    '<div class="section-label">本桌人数 <small>含自己</small></div>' +
    (c
      ? '<div id="capacities" role="group" aria-label="选择本桌人数">' +
        [2, 3, 4, 5]
          .map(
            (n) =>
              '<button class="num" aria-pressed="' +
              (count === n) +
              '" data-capacity="' +
              n +
              '">' +
              n +
              '</button>',
          )
          .join('') +
        '</div>' +
        '<small id="number-hint">' +
        tableHint(count) +
        '</small>'
      : '<div class="fixed-pair"><span>' +
        icon('person') +
        '前排 · 房主</span><span>' +
        icon('person') +
        '后排 · 朋友</span></div><small>两人合作过四段山路，沿路有三处存档铜铃。</small>') +
    '<div class="scenario"><span>' +
    icon(c ? 'key' : 'moon') +
    info.scene +
    '</span><span>' +
    info.goal +
    '</span></div>' +
    '<div class="config-actions">' +
    action('create', '和朋友开桌', 'gold', 'group') +
    action('practice', c ? '试试动作' : '同屏双人', 'ink', 'play') +
    '</div>' +
    '<small class="config-caption">' +
    (c ? '动作练习只有普通玩具，不计胜负。' : '同屏双人共用一副键盘。手机请开桌联机。') +
    '</small>'
  )
}
export function tableHint(count) {
  return (
    '<em>' +
    count +
    ' 位真人</em>　' +
    (40 - count) +
    ' 只普通玩具　' +
    (count === 2 ? '双人对决' : '自由混战')
  )
}
export function seats(p) {
  const host = p.seat === 0
  const roster = p.roster,
    full = p.seats === p.capacity
  const ready = full && roster.every((m) => m.ready && !m.away)
  const guestReady = p.ready && !host
  const msg = roster.some((m) => m.away)
    ? '桌友暂离，等待重连'
    : !full
      ? '还差 ' + (p.capacity - p.seats) + ' 人，邀请朋友入座'
      : !ready
        ? '等所有桌友准备好'
        : host
          ? '全员已准备，可以开始了'
          : '全员已准备，等待房主开局'
  const list = Array.from({ length: p.capacity }, (_, i) => {
    const m = roster[i]
    const role = p.mode === 'carry' ? (i === 0 ? '前排' : '后排') : '座位 ' + (i + 1)
    return m
      ? '<div class="seat ' +
          (p.seat === i ? 'self' : '') +
          '"><div class="portrait">' +
          portrait(m.avatar) +
          '</div><div><b>' +
          safe(m.name) +
          (p.seat === i ? ' · 你' : '') +
          '</b><small>' +
          role +
          (i === 0 ? ' · 房主' : '') +
          '</small></div><em class="' +
          (m.ready && !m.away ? 'ok' : '') +
          '">' +
          (m.away ? '暂离' : m.ready ? icon('check') + '已准备' : '未准备') +
          '</em></div>'
      : '<button class="seat empty" data-invite><span>＋</span>邀请朋友<span>' + role + '</span></button>'
  }).join('')
  return (
    '<div class="room-strip"><button id="copy-code" title="复制房号"><small>房间号</small><b class="num">' +
    p.code +
    '</b>' +
    icon('copy') +
    '</button>' +
    smallButton('invite', '邀请', 'share') +
    '</div>' +
    '<div class="seats">' +
    list +
    '</div><small class="config-caption" id="waiting" aria-live="polite">' +
    msg +
    '</small>' +
    '<div class="config-actions">' +
    (host
      ? action('start', '开始对局', 'gold', 'play').replace('<button', '<button' + (ready ? '' : ' disabled'))
      : action(
          'ready',
          guestReady ? '取消准备' : '准备好了',
          guestReady ? 'ink' : 'gold',
          guestReady ? '' : 'check',
        )) +
    action('exit', host ? '解散房间' : '离开房间') +
    '</div>'
  )
}
export const controlList = (mode, pair = false) =>
  mode === 'clock'
    ? [
        ['WASD', '移动'],
        ['拖动', '转向'],
        ['C', '观察'],
        ['Q', '模仿'],
        ['E', '装睡'],
        ['R', '混入'],
        ['左键', '射击'],
        ['右键', '举枪'],
        ['空格', '翻滚'],
      ]
    : pair
      ? [
          ['前排', 'WASD · 空格跳 · 左 Shift 扶稳'],
          ['后排', '方向键 · 回车跳 · 右 Shift 扶稳'],
        ]
      : [
          ['WASD', '移动'],
          ['空格', '跳跃'],
          ['Shift', '按住扶稳'],
        ]
export const keyLegend = (mode, pair) =>
  controlList(mode, pair)
    .map(([k, d]) => '<span><kbd>' + k + '</kbd> ' + d + '</span>')
    .join('')
export function rules(mode, mobile, pair) {
  const isClock = mode === 'clock'
  return (
    '<div class="howto"><div class="still ' +
    mode +
    '" role="img" aria-label="' +
    games[mode].scene +
    '"></div>' +
    games[mode].tips
      .map(
        ([ico, name, s]) =>
          '<div class="item">' +
          icon(ico) +
          '<p class="detail"><strong>' +
          name +
          '</strong>　' +
          s +
          '</p></div>',
      )
      .join('') +
    '<div class="rule"></div>' +
    (mobile && !pair
      ? '<p class="detail">' +
        (isClock
          ? '左摇杆移动，右侧滑动转向。点玩具可立即拔枪，也可举枪后拖动射击键。点观察可放大，松开摇杆再点混入。'
          : '左摇杆一起朝上走，右手按住跳跃跨栏，靠近悬崖时两人同时按住扶稳。') +
        '</p>'
      : '<div class="keys">' +
        keyLegend(mode, pair) +
        '</div>' +
        (isClock
          ? '<small>点目标直接拔枪。按住 C 可放大，按 T 找自己，V 锁定鼠标，F 向准星开火。松开移动键再按 R 自动混入。</small>'
          : '')) +
    '</div>'
  )
}
export function outcome(p, review = false) {
  const carry = p.mode === 'carry'
  const title = carry
    ? p.reason === 'goal'
      ? '到达月宫'
      : p.reason === 'left'
        ? '搭档已离开'
        : '天亮了'
    : p.winner === 'win'
      ? '最后的特工'
      : p.winner === 'tie'
        ? '平局'
        : '发条停摆'
  const desc = carry
    ? p.reason === 'goal'
      ? '小狮王睡醒了。再抬一趟？'
      : p.reason === 'left'
        ? '这趟山路需要两个人。'
        : '再试一次，过弯时前排先转。'
    : p.reason === 'left'
      ? '对手已离开房间。'
      : p.reason === 'time'
        ? p.capacity > 2
          ? '时间到，先比耐久，再比命中。'
          : '时间到，按剩余耐久判定。'
        : p.winner === 'win'
          ? '你找出了混在玩具里的对手。'
          : p.winner === 'tie'
            ? '你们同时耗尽了发条。'
            : '有人比你先看出了破绽。'
  const stats = carry
    ? [
        [
          p.reason === 'goal' ? Math.ceil(p.t - p.start) + ' 秒' : Math.floor(p.best) + ' 米',
          p.reason === 'goal' ? '耗时' : '最远',
        ],
        [p.saves, '救场'],
        [p.falls, '掉落'],
      ]
    : [
        [p.me.hits, '命中'],
        [p.me.mistakes, '误中玩具'],
        [p.me.gags, '合拍'],
      ]
  let rows = ''
  if (!carry) {
    const order = p.results
      .slice()
      .sort((a, b) => Number(b.won) - Number(a.won) || b.hp - a.hp || b.hits - a.hits)
    rows =
      '<table class="scores"><thead><tr><th>特工</th><th>耐久</th><th>命中</th><th>淘汰</th></tr></thead><tbody>' +
      order
        .map(
          (a) =>
            '<tr class="' +
            (a.seat === p.seat ? 'local' : '') +
            '"><td>' +
            (a.won ? icon('star') : '') +
            safe(p.roster[a.seat].name) +
            (a.seat === p.seat ? ' · 你' : '') +
            '</td><td>' +
            a.hp +
            '</td><td>' +
            a.hits +
            '</td><td>' +
            a.kos +
            '</td></tr>',
        )
        .join('') +
      '</tbody></table>'
  }
  return {
    title,
    body:
      '<p class="center detail">' +
      desc +
      '</p><div class="final-stats">' +
      stats.map(([n, l]) => '<div><b>' + n + '</b><small>' + l + '</small></div>').join('') +
      '</div>' +
      rows +
      '<small class="center" id="again-status" hidden></small>' +
      (review ? action('replay', '身份回放', 'ink', 'watch') : '') +
      action('again', '再来一局', 'gold', 'roll') +
      action('home', '回到大厅'),
  }
}
