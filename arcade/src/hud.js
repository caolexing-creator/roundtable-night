import { clamp, trainFront, closestStation } from './world.js'
import { DOZE, WIND, GUN, ROLLING, OUT, SALUTE, SNEEZE, STUN, paradeCue, actLabel } from './sim.js'
import { $, visible, text, mobile } from './ui.js'
import { svg } from './icons.js'
import { keyLegend } from './tables.js'

const places = ['灯塔夜港', '瀑布松林', '天灯悬桥', '月宫天门']
function locationMarker(id, m, shown) {
  visible(id, !!(shown && m?.in))
  if (!shown || !m?.in) return
  $(id).style.left = m.x + 'px'
  $(id).style.top = m.y + 'px'
}
function displayTime(s) {
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')
}
export class HUD {
  constructor(controls, sound) {
    this.ctl = controls
    this.sound = sound
    this.demoAt = -1e6
    this.hint = ''
    this.until = 0
    this.hit = 0
    this.locate = 0
    $('skin').onclick = () => {
      this.locate = performance.now() + 1700
    }
  }
  advise(m, ms = 1300) {
    this.hint = m
    this.until = performance.now() + ms
  }
  begin(p, pair) {
    this.roundStart = performance.now()
    this.locate = this.roundStart + 5100
    this.until = this.hit = 0
    $('context').classList.remove('sos')
    for (const id of ['trigger', 'dodge', 'copyact']) $(id).classList.remove('urgent')
    this.demoAt = -1e6
    this.prevCue = this.prevBell = -1
    this.prevAction = -50
    const warm = p.phase === 'warm',
      carry = p.mode === 'carry'
    $('match').dataset.mode = p.mode
    $('match').classList.toggle('pair', pair)
    $('match').classList.remove('finished', 'out')
    for (const id of [
      'context',
      'offline',
      'notice',
      'you',
      'front',
      'rear',
      'warm',
      'watch-mask',
      'beat',
      'count',
    ])
      visible(id, false)
    visible('clock', !warm)
    visible('sandbox', warm)
    visible('signal', !carry)
    visible('alive', !warm && !carry)
    visible('route', carry)
    visible('hp', !carry)
    $('signal').disabled = !warm
    $('signal').title = warm ? '试听由远到近的滴答声' : '越靠近其他特工，滴答声越密'
    $('signal').classList.toggle('preview', warm)
    $('role-icon').innerHTML = svg(carry ? 'route' : 'key')
    $('keytips').innerHTML = keyLegend(p.mode, pair)
    for (const [id, key, label] of carry
      ? [
          ['trigger', 'jump', '跳跃'],
          ['dodge', 'brace', '扶稳'],
        ]
      : [
          ['trigger', 'scope', '射击'],
          ['dodge', 'roll', '翻滚'],
        ]) {
      $(id).firstElementChild.innerHTML = svg(key)
      $(id).lastElementChild.textContent = label
    }
    text('skin', carry ? (pair ? '同屏' : p.me.id ? '后排' : '前排') : '赤狐')
    $('skin').title = carry ? '' : '点击标记自己'
    text('front', pair ? '1P · 前' : '前排')
    text('rear', pair ? '2P · 后' : '后排')
    $('damage').style.opacity = 0
  }
  common(p, time, t, connection) {
    const count = p.phase === 'count'
    visible('count', count)
    if (count) {
      $('count').firstElementChild.textContent = clamp(Math.ceil(p.start - t), 1, 3)
      $('count').lastElementChild.textContent =
        p.mode === 'carry'
          ? this.ctl.localPair
            ? '前排按 W · 后排按 ↑'
            : '你在' + (p.me.id ? '后排' : '前排') + ' · 一起向前走'
          : '40 只赤狐 · ' + p.capacity + ' 位真人'
    }
    const s = Math.max(0, Math.ceil(p.finish - Math.max(p.start, t)))
    text('clock', displayTime(s))
    $('clock').classList.toggle('urgent', s <= 25)
    $('keytips').classList.toggle(
      'quiet',
      time - this.roundStart > 16500 && p.phase !== 'warm' && !this.ctl.localPair,
    )
    const stale = !!connection && Date.now() - connection.last > 3300
    visible('offline', stale || !!p.paused)
    if (stale || p.paused) text('offline', stale ? '网络中断，正在重连…' : '桌友暂离，等待重连…')
    $('damage').style.opacity = this.hit > time ? '1' : '0'
    $('match').classList.toggle('finished', p.phase === 'end')
  }
  context(m) {
    visible('context', !!m)
    if (m) text('context', m)
  }
  clock(state, actors, stage, time, t) {
    const p = state.me,
      a = actors[p.id],
      warm = state.phase === 'warm',
      out = p.hp <= 0
    const live = state.phase === 'live'
    const marker = stage.project({ x: a.x, z: a.z, y: 1.91 })
    locationMarker(
      'you',
      marker,
      !out &&
        (time < this.locate || this.ctl.locating) &&
        stage.aimDepth > 1.7 &&
        marker.y > 95 &&
        marker.x > 21 &&
        marker.x < innerWidth - 21,
    )
    const age = time - this.roundStart
    const watching = stage.watch > 0.48
    visible('watch-mask', watching)
    $('match').classList.toggle('out', out)
    text('alive', '还剩 ' + state.alive + ' 人')
    const cue = paradeCue(t)
    const show = !out && (live || warm) && (cue.active || (cue.wait > -1.32 && p.lastBeat === cue.index))
    visible('beat', show)
    $('copyact').classList.toggle('urgent', show)
    $('copyact').lastElementChild.textContent = show ? actLabel(cue.mode) : '模仿'
    $('blend').classList.toggle('active', p.auto)
    if (show) {
      const good = p.lastBeat === cue.index,
        label = actLabel(cue.mode)
      text('beat-key', good ? '✓' : mobile() ? '模仿' : 'Q')
      text(
        'beat-word',
        good
          ? '合拍 · ' + label
          : p.queued
            ? '已跟上 · ' + label
            : cue.wait > 0
              ? '跟着铃声' + label
              : '现在' + label + '！',
      )
      $('beat').classList.toggle('good', good || !!p.queued)
      $('beat-track').firstElementChild.style.transform =
        'scaleX(' + clamp((cue.wait + 0.82) / 2.57, 0, 1) + ')'
      if (this.prevCue !== cue.index && cue.wait > 0.3) {
        this.sound.cue(true, cue.mode)
        this.prevCue = cue.index
      }
      if (this.prevBell !== cue.index && cue.wait <= 0) {
        this.sound.cue(false, cue.mode)
        this.prevBell = cue.index
      }
    }
    if (!show && a.actAt > this.prevAction && t - a.actAt < 0.2 && [SALUTE, SNEEZE, DOZE].includes(a.mode)) {
      this.prevAction = a.actAt
      this.sound.gag(a.mode)
    }
    const exposed = a.mode === GUN || a.mode === ROLLING
    const label = out
      ? '已出局'
      : a.mode === ROLLING
        ? '翻滚中'
        : p.jam > t
          ? '卡枪中'
          : a.mode === GUN
            ? '已亮枪'
            : a.mode === STUN
              ? '踉跄中'
              : a.mode === WIND
                ? '上弦中'
                : a.mode === DOZE
                  ? '停摆中'
                  : [SALUTE, SNEEZE].includes(a.mode)
                    ? actLabel(a.mode)
                    : watching
                      ? '观察中'
                      : p.auto
                        ? '随队中'
                        : '伪装中'
    text('mode', label)
    $('mode').dataset.on = exposed ? '1' : '0'
    for (let i = 0; i < 2; i++) {
      $('hp').children[i].classList.toggle('spent', p.hp <= i)
      $('energy').children[i].classList.toggle('spent', p.charges <= i)
    }
    text('ammo', p.ammo)
    text('clip', p.reload > t ? '装填' : '/ 4')
    $('reticle').classList.toggle('aim', exposed || this.ctl.aim)
    const span = (time - this.demoAt) / 1000
    const demo = warm && span >= 0 && span < 8.7
    const near = out ? 0 : live ? p.near : demo ? (span < 3.23 ? 1 : span < 6.06 ? 2 : 3) : 0
    $('signal').dataset.level = near
    $('signal')
      .querySelectorAll('b')
      .forEach((el, i) => el.classList.toggle('on', i < near))
    text(
      'band',
      warm
        ? ['试听提示', '远 · 试听', '近 · 试听', '很近 · 试听'][near]
        : ['静默', '有回响', '在附近', '很近'][near],
    )
    if (!out && state.phase !== 'end' && !state.paused && this.sound.tick(t, a, trainFront(t), near)) {
      $('signal').classList.remove('ping')
      void $('signal').offsetWidth
      $('signal').classList.add('ping')
    }
    visible('warm', warm && !show && !exposed && age < 13500)
    if (warm && age < 13500)
      text(
        'warm',
        age < 4800
          ? mobile()
            ? '左手移动 · 滑动转向 · 点玩具拔枪'
            : '拖动转向 · 点玩具拔枪 · 空格翻滚'
          : '只有普通玩具 · 练习不计胜负',
      )
    let msg = time < this.until ? this.hint : ''
    if (out) msg = '发条停了 · 可转动视角观战'
    if (!msg && demo && !exposed) msg = '靠近时滴答变密，信号不指方向'
    if (!msg && state.phase !== 'count' && closestStation(a)) {
      if (a.mode !== WIND) msg = '停下可上弦补给'
      else if (p.winding < 1.68) msg = p.winding < 0.72 ? '拧动摇柄…' : '已补满'
    }
    if (!msg && !show && !exposed && age > 8300 && age < 13500 && !p.auto)
      msg = mobile() ? '松开摇杆，点混入跟随玩具' : '松开方向键，按 R 混入玩具群'
    if (!msg && live && age > 3200 && age < 5000 && p.auto) msg = '你在跟着玩具走 · 移动即可接管'
    if (!msg && exposed && a.mode === GUN && t - a.gunAt > 1.35 && this.ctl.aim)
      msg = mobile() ? '再点举枪键可收枪' : '松开瞄准键可收枪'
    this.context(msg)
  }
  carry(p, stage, time) {
    const pair = this.ctl.localPair,
      self = p.actors[p.me.id],
      partner = p.actors[1 - p.me.id]
    const struggle = p.struggle > 0,
      fallen = p.fall > 0
    const label = fallen
      ? '掉落'
      : struggle
        ? '救场'
        : p.danger > 0.64
          ? '失衡'
          : self.brace
            ? '扶稳中'
            : p.cooperating
              ? '同行中'
              : '等起步'
    text('mode', label)
    $('mode').dataset.on = struggle || p.danger > 0.64 ? '1' : '0'
    text('place', places[p.section])
    text('meters', Math.floor(p.progress) + ' / ' + p.length + ' 米')
    $('pass').style.transform = 'scaleX(' + p.progress / p.length + ')'
    $('risk').style.transform = 'scaleX(' + clamp(struggle ? p.rescue : p.danger, 0, 1) + ')'
    text('balance-text', struggle ? '合力' : p.danger > 0.65 ? '危险' : '晃动')
    $('route').classList.toggle('pull', struggle)
    $('route').classList.toggle('danger', p.danger > 0.65 && !struggle)
    for (let i = 0; i < 2; i++) {
      const id = i ? 'rear' : 'front',
        actor = p.actors[i],
        mine = pair || p.me.id === i
      const show =
        mine && (p.phase === 'count' || time - this.roundStart < 6900 || actor.jumpHint || struggle)
      const marker = stage.marker(i)
      if (i === 1) marker.x -= Math.min(82, innerWidth * 0.15)
      locationMarker(id, marker, show)
      text(
        id,
        actor.jumpHint
          ? '跳！'
          : struggle
            ? actor.brace
              ? '抓住了'
              : '扶稳！'
            : (i ? '后排' : '前排') + (pair ? (i ? ' · 2P' : ' · 1P') : ' · 你'),
      )
      $(id).classList.toggle('warning', actor.jumpHint || struggle)
    }
    $('dodge').classList.toggle('urgent', struggle)
    $('trigger').classList.toggle('urgent', self.jumpHint)
    if (!p.paused && p.phase === 'live') this.sound.walking(p)
    let msg = time < this.until ? this.hint : ''
    if (p.phase === 'live') {
      if (fallen) msg = '扑通！回到 ' + p.checkpoint + ' 米处'
      else if (struggle)
        msg =
          (pair ? '同时按住左右 Shift' : mobile() ? '两人都按住扶稳' : '两人都按住 Shift') +
          ' · ' +
          p.struggle.toFixed(1) +
          ' 秒'
      else if (self.jumpHint || (pair && partner.jumpHint))
        msg = pair
          ? self.jumpHint
            ? '前排 · 空格跳'
            : '后排 · 回车跳'
          : (mobile() ? '按住跳跃' : '按住空格') + ' · 跨过矮栏'
      else if (!msg && p.danger > 0.69) msg = '往桥心靠 · 一起扶稳'
      else if (!msg && !p.cooperating && p.t - p.start > 1.1)
        msg = pair
          ? '前排 W · 后排 ↑ · 同时走'
          : self.moving
            ? partner.moving
              ? '和搭档往同一个方向走'
              : '等搭档一起走'
            : mobile()
              ? '向上推摇杆 · 两人一起走'
              : '按 W 向前 · 两人一起走'
      else if (!msg && p.progress > 6.4 && p.progress < 10.4) msg = '红白矮栏 · 前后脚分开跳'
      else if (
        !msg &&
        p.obstacles.some((o) => o.kind === 'bumper' && -o.z - p.progress > 2.4 && -o.z - p.progress < 7.6)
      )
        msg = '等横锤让开，或一起扶稳'
    }
    $('context').classList.toggle('sos', struggle)
    this.context(p.phase === 'end' ? '' : msg)
  }
}
