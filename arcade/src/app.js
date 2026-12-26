import { Vector3 } from 'three'
import { Stage } from './stage.js'
import { CarryStage } from './carry-stage.js'
import { Link } from './link.js'
import { Controls } from './controls.js'
import { Mechanism } from './sound.js'
import { HUD } from './hud.js'
import { Replay } from './replay.js'
import { ActionCues } from './action-cues.js'
import { createFoyer, record } from './foyer.js'
import { clamp, damp, distance } from './world.js'
import { reconcile } from './reconcile.js'
import { readInput, makeGame, advance, snapshot, unpack } from './sim.js'
import { makeCarry, advanceCarry, carrySnapshot } from './carry.js'
import { icon, svg } from './icons.js'
import { action, rules, outcome } from './tables.js'
import {
  $,
  all,
  visible,
  text,
  read,
  write,
  announce,
  open,
  dismiss,
  modal,
  mobile,
  file,
  setURL,
  storage,
} from './ui.js'

let stage,
  mountain,
  connection,
  training,
  frame,
  state,
  aimers,
  actors,
  arrival = 0,
  lastTime = 0,
  animTime = 0,
  eventSeq = 0,
  ending = 0,
  pending = false,
  gameOn = false,
  finishedAt = 0
const snd = new Mechanism()
const ctl = new Controls(snd, onAction, () => settings(true), announce)
const hud = new HUD(ctl, snd)
const replay = new Replay(snd)
const cues = new ActionCues(snd)
let sensitivity = Number(read('cw-look', true)) || 1,
  quality = read('cw-quality', true) || 'auto'
ctl.sensitivity = sensitivity
const foyer = createFoyer({
  enter,
  leave,
  settings,
  sound: snd,
  state: () => state,
  connection: () => connection,
})
const errors = {
  full: '房间已经坐满或已开局，请确认房号。',
  missing: '房间已结束或不存在，请确认房号。',
  lost: '座位已失效，请重新入座。',
  busy: '房间正忙，请稍后再试。',
  local: '没有找到同一浏览器的房间。跨设备请用联网版。',
  graphics: '无法启动 WebGL 2，请在支持硬件加速的浏览器中打开。',
  network: '暂时连不上房间，请检查网络再试。',
  waiting: '有桌友还未准备好，请稍后再开始。',
  host: '只有房主可以开始对局。',
}
const errorText = (e) => errors[e] || errors.network
const advise = (...v) => hud.advise(...v)
function setSound(on) {
  snd.toggle(on)
  all('.sound').forEach((el) => {
    el.innerHTML = icon(on ? 'volume' : 'mute')
    el.title = on ? '关闭音效' : '开启音效'
    el.setAttribute('aria-label', el.title)
  })
  write('cw-sound', on ? '1' : '0', true)
}
function preferences() {
  return (
    '<div class="row"><label for="look">视角灵敏度</label><input type="range" min="0.4" max="2.0" step="0.1" id="look" value="' +
    sensitivity +
    '"><span id="lookval">' +
    sensitivity.toFixed(1) +
    '</span></div>' +
    '<div class="row"><label for="graphics">画面精度</label><select id="graphics"><option value="auto">自动</option><option value="high">高清</option><option value="low">流畅</option></select></div>' +
    '<div class="row"><button id="dialog-sound"></button>' +
    (document.fullscreenEnabled
      ? '<button id="fullscreen">' +
        icon('screen') +
        (document.fullscreenElement ? '退出全屏' : '全屏') +
        '</button>'
      : '') +
    '</div>'
  )
}
function settings(playing, back = dismiss) {
  if (pending || (playing && (!state || state.phase === 'end' || state.phase === 'lobby'))) return
  ctl.clear()
  const trainingNow = playing && training
  const mode = state?.mode || 'clock'
  open(
    'help',
    playing ? '游戏菜单' : '声音与画面',
    (playing
      ? action('resume', '继续游戏', 'gold', 'play') +
        '<div class="row short-actions">' +
        '<button id="guide">' +
        icon('book') +
        '玩法与操作</button>' +
        (trainingNow && mode === 'clock'
          ? '<button id="newroom">' + icon('group') + '和朋友开桌</button>'
          : '') +
        '</div><div class="rule"></div>'
      : '') +
      preferences() +
      (playing && !trainingNow ? '<small>菜单打开时联机对局会继续。</small>' : '') +
      (playing
        ? '<button type="button" id="exit" class="leave">' +
          (trainingNow ? (mode === 'clock' ? '结束练习' : '结束同屏') : '退出房间') +
          '</button>'
        : action('resume', '完成', 'gold')),
    back,
  )
  $('look').oninput = (e) => {
    sensitivity = Number(e.target.value)
    ctl.sensitivity = sensitivity
    write('cw-look', sensitivity, true)
    text('lookval', sensitivity.toFixed(1))
  }
  $('graphics').value = quality
  $('graphics').onchange = (e) => {
    quality = e.target.value
    write('cw-quality', quality, true)
    stage?.setQuality(quality)
  }
  const audioLabel = () =>
    ($('dialog-sound').innerHTML =
      icon(snd.enabled ? 'volume' : 'mute') + (snd.enabled ? '音效已开' : '音效已关'))
  audioLabel()
  $('dialog-sound').onclick = () => {
    setSound(!snd.enabled)
    audioLabel()
    snd.clack()
  }
  if ($('fullscreen'))
    $('fullscreen').onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen()
        else await document.documentElement.requestFullscreen()
        $('fullscreen').innerHTML = icon('screen') + (document.fullscreenElement ? '退出全屏' : '全屏')
      } catch {
        announce('当前浏览器无法全屏')
      }
    }
  $('resume').onclick = back
  if ($('guide'))
    $('guide').onclick = () => {
      open(
        'rules',
        '玩法与操作',
        rules(mode, mobile(), ctl.localPair) + action('resume', '继续游戏', 'gold'),
        () => settings(true),
      )
      $('resume').onclick = dismiss
    }
  if ($('exit'))
    $('exit').onclick = () => {
      if (trainingNow) return leave()
      open(
        'leave',
        '退出本局？',
        '<p>' +
          (mode === 'carry' ? '退出后，这趟山路会提前结束。' : '退出后，你将放弃这一局。') +
          '</p>' +
          action('back', '继续游戏', 'gold') +
          action('confirm', '退出房间'),
        dismiss,
      )
      $('confirm').onclick = () => leave()
      $('back').onclick = dismiss
    }
  if ($('newroom'))
    $('newroom').onclick = () => {
      leave()
      foyer.choose('clock')
    }
}
function result(returned = false) {
  if (!state || state.phase !== 'end') return
  const p = state,
    { title, body } = outcome(p, replay.clip.ready(p))
  if (!returned) record(p, title)
  open('end', title, body, null)
  if ($('replay'))
    $('replay').onclick = () => {
      ctl.clear()
      if (replay.start(state, stage, () => result(true))) dismiss()
    }
  $('home').onclick = () => leave()
  $('again').onclick = () => {
    if (ctl.localPair) {
      training = makeCarry(training.round + 1)
      accept(carrySnapshot(training, 0))
      return
    }
    connection?.again()
    $('again').disabled = true
    text('again', '等待桌友')
  }
  endStatus(p)
}
function endStatus(p) {
  if (modal.dataset.kind !== 'end' || ctl.localPair) return
  visible('again', !p.gone)
  const voting = p.roster.filter((m) => m.ready).length
  const voted = p.ready || connection?.op === 'again'
  $('again').disabled = !!voted
  text('again', voted ? '等待桌友' : '再来一局')
  const msg = p.gone
    ? '有桌友已离开，请回大厅重新开桌。'
    : voting
      ? voting + ' / ' + p.capacity + ' 人想再来一局'
      : ''
  visible('again-status', !!msg)
  if (msg) text('again-status', msg)
}
function leave(notify = true) {
  const c = connection
  connection = null
  pending = false
  gameOn = false
  replay.reset()
  if (c) {
    if (c.code) write(storage(c.code), null)
    if (notify) c.quit()
    else c.close()
  }
  training = null
  state = null
  actors = aimers = null
  ctl.clear()
  ctl.localPair = false
  if (document.pointerLockElement) document.exitPointerLock()
  clearTimeout(ending)
  cancelAnimationFrame(frame)
  stage?.reset()
  mountain?.reset()
  visible('match', false)
  visible('loading', false)
  visible('notice', false)
  snd.reset()
  foyer.home()
}
async function enter(mode, code = '', token, options = {}) {
  if (pending || gameOn) return
  pending = true
  if (mode !== 'resume') {
    snd.unlock()
    snd.clack()
  }
  if (mode === 'pair' || mode === 'practice' || mode === 'create') foyer.transition()
  dismiss()
  text(
    'loadtext',
    mode === 'pair'
      ? '正在点亮山灯'
      : mode === 'practice'
        ? '玩具上弦中'
        : mode === 'create'
          ? '正在开桌'
          : '正在入座',
  )
  visible('loading', true)
  await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 16)))
  try {
    if (!stage) {
      try {
        stage = new Stage($('view'))
        stage.setQuality(quality)
        ctl.stage = stage
      } catch (e) {
        console.error(e)
        throw Error('graphics')
      }
    }
    if (mode === 'practice') {
      training = makeGame(5705, true)
      accept(snapshot(training, 0))
    } else if (mode === 'pair') {
      training = makeCarry(Date.now())
      accept(carrySnapshot(training, 0))
    } else {
      const link = (connection = new Link(
        (p) => {
          if (link === connection) accept(p)
        },
        (e) => {
          if (link !== connection) return
          if (e === 'waiting' || e === 'host') {
            foyer.restore()
            announce(errorText(e))
            return
          }
          leave(false)
          announce(errorText(e), 4600)
        },
      ))
      await link.open(mode, code, token, options)
      if (link !== connection) return
      write(storage(link.code), link.key)
      setURL('?playing=' + link.code)
    }
    pending = false
    visible('loading', false)
  } catch (e) {
    console.error('Room:', e.message)
    leave(false)
    if (mode === 'join') foyer.join(code, errorText(e.message))
    else announce(errorText(e.message), 5100)
  }
}
function beginRound(p) {
  clearTimeout(ending)
  replay.reset(p.round)
  cues.reset()
  dismiss()
  visible('loading', false)
  foyer.pause()
  visible('hall', false)
  visible('match', true)
  stage.reset()
  stage.resize()
  snd.reset()
  ctl.mode = p.mode
  ctl.localPair = !!training && p.mode === 'carry'
  ctl.reset(p.me.view || 0, p.me)
  animTime = p.t
  eventSeq = p.seq
  if (p.mode === 'carry') {
    mountain ??= new CarryStage(stage)
    mountain.reset()
    actors = aimers = null
  } else {
    stage.playroom()
    actors = p.actors.map(unpack)
  }
  hud.begin(p, ctl.localPair)
  if (!gameOn) {
    gameOn = true
    lastTime = performance.now()
    frame = requestAnimationFrame(loop)
  }
}
function accept(p) {
  const fresh = !state || state.round !== p.round || (state.phase === 'lobby' && p.phase !== 'lobby')
  const endingNow = p.phase === 'end' && state?.phase !== 'end'
  state = p
  arrival = performance.now()
  if (p.phase === 'lobby') {
    foyer.room(p)
    return
  }
  if (fresh) beginRound(p)
  if (p.mode === 'clock') aimers = p.actors.map(unpack)
  if (p.phase === 'end') {
    if (endingNow) {
      ctl.clear()
      finishedAt = performance.now()
      ending = setTimeout(result, fresh ? 40 : p.reason === 'goal' ? 2260 : 1100)
    } else endStatus(p)
  }
  for (const e of p.events) {
    if (e.id <= eventSeq) continue
    eventSeq = e.id
    if (p.t - e.t > 0.85) continue
    if (p.mode === 'carry') {
      snd.carry(e)
      if (e.type === 'bump') {
        mountain.shake = 0.52
        hud.hit = performance.now() + 145
        advise(e.kind === 'bar' ? (e.who ? '后排' : '前排') + '绊了一下！' : '被横锤弹开了！', 800)
      }
      if (e.type === 'checkpoint') advise('铜铃已响 · ' + e.checkpoint + ' 米存档', 1450)
      if (e.type === 'rescue') advise('拉回来了！', 1100)
      continue
    }
    if (!training) replay.clip.effect(e)
    const mine = e.who === p.me.id
    if (mine && !training && (e.type === 'roll' || e.type === 'draw')) continue
    const played = mine && cues.confirm(p, e)
    const pos = e.type === 'fire' ? e.from : e
    const dist = distance(aimers[p.me.id], pos)
    snd.event(e, mine ? 1 : Math.max(0.075, 1 - dist / 18), played)
    if (e.type === 'roll') stage.burst(new Vector3(e.x, 0.24, e.z), 7, 0xe6b579, 0.21)
    if (e.type === 'fire') {
      stage.projectile(e, mine, played)
      if (e.hit === p.me.id && e.result !== 'shield') {
        hud.hit = performance.now() + 260
        advise('被击中，快找掩体！', 1050)
      }
      if (mine && e.result !== 'miss') {
        const words = {
          toy: '误中玩具 · 枪械卡顿',
          hit: '击中特工 · 再中一次',
          shield: '对手刚受击，暂时免伤',
          out: '击破发条',
        }
        advise(words[e.result], e.result === 'toy' ? 1100 : 1350)
        const loc = stage.project(e.to),
          el = $('hitmark')
        if (loc.in) {
          el.style.left = loc.x + 'px'
          el.style.top = loc.y + 'px'
          el.style.color = e.result === 'toy' ? '#ffe2ac' : '#ff7755'
          el.classList.remove('show')
          void el.offsetWidth
          el.classList.add('show')
        }
      }
    }
    if (e.type === 'wind' && mine) advise('发条与弹丸已补满')
  }
}
function onAction(type) {
  if (!gameOn || !state || state.phase === 'end') return
  if (type === 'roll' && state.me.charges === 0) advise('发条正在恢复', 850)
  if ((type === 'roll' || type === 'shot') && state.phase === 'count') advise('倒数后开始', 600)
  if (state.me.hp !== 0) connection?.set(ctl.input(), true)
}
function loop(time) {
  if (!gameOn) return
  const raw = (time - lastTime) * 0.001,
    dt = clamp(raw, 0.001, 0.12)
  lastTime = time
  if (replay.active) {
    replay.draw(dt, raw)
    frame = requestAnimationFrame(loop)
    return
  }
  if (training && modal.open) {
    frame = requestAnimationFrame(loop)
    return
  }
  ctl.update(dt)
  const input = ctl.input()
  const seconds = Math.min(0.19, Math.max(0.001, raw))
  if (training && training.phase !== 'end') {
    if (ctl.localPair) {
      advanceCarry(training, seconds, [input, ctl.carryInput(true)])
      accept(carrySnapshot(training, 0))
    } else {
      advance(training, seconds, [readInput(input)])
      accept(snapshot(training, 0))
    }
  } else if (!training && state.phase !== 'end') connection?.set(input)
  const f = state,
    elapsed = Math.min(0.23, Math.max(0, (time - arrival) * 0.001))
  const delay = connection && !connection.up ? clamp(connection.latency * 0.0005, 0, 0.13) : 0.018
  stage.latency = training ? 0 : delay
  const ownLead = elapsed + delay + 0.012
  const age = (k) => Math.max(0, (time - k) * 0.001)
  const target = f.t + (f.paused || f.phase === 'end' || training ? 0 : elapsed)
  animTime =
    Math.abs(target - animTime) > 0.28
      ? target
      : Math.max(animTime, animTime + (target - animTime) * damp(dt, 32))
  const presentedTime = f.phase === 'end' ? f.t + Math.min(3, age(finishedAt)) : animTime
  hud.common(f, time, animTime, connection)
  if (f.mode === 'carry') {
    const shown = mountain.frame(
      f,
      dt,
      presentedTime,
      raw,
      training ? null : { input, age: age(arrival), delay },
    )
    hud.carry(shown || f, mountain, time)
  } else {
    reconcile(actors, aimers, f, input, dt, ownLead, elapsed, animTime, age, ctl, training)
    if (!training) cues.pose(f, actors[f.me.id], input, stage, age(ctl.firedAt))
    stage.frame(actors, f.me.id, presentedTime, dt, ctl, raw)
    if (!training && !f.paused && (f.phase === 'live' || (f.phase === 'end' && age(finishedAt) < 0.72)))
      replay.clip.capture(dt, presentedTime, actors, ctl)
    hud.clock(f, actors, stage, time, animTime)
  }
  frame = requestAnimationFrame(loop)
}
function init() {
  all('[data-icon]').forEach((i) => (i.innerHTML = svg(i.dataset.icon)))
  snd.enabled = read('cw-sound', true) !== '0'
  if (!snd.enabled) setSound(false)
  all('.sound').forEach(
    (el) =>
      (el.onclick = () => {
        setSound(!snd.enabled)
        snd.clack()
      }),
  )
  $('menu').onclick = () => settings(true)
  $('signal').onclick = () => {
    if (state?.phase !== 'warm') return
    if (performance.now() - hud.demoAt < 8700) {
      hud.demoAt = -1e6
      return
    }
    if (!snd.enabled) setSound(true)
    snd.unlock()
    hud.demoAt = performance.now()
  }
  document.addEventListener('pointerdown', () => snd.unlock(), { once: true, capture: true })
  $('view').addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    leave()
    announce('图形设备已暂停，刷新页面后重试。', 5000)
  })
  foyer.init()
  const args = new URLSearchParams(location.search)
  const requested = args.get('room'),
    resume = args.get('playing')
  if (requested && /^[0-9]{6}$/.test(requested)) foyer.join(requested)
  else if (resume && /^[0-9]{6}$/.test(resume) && read(storage(resume)))
    enter('resume', resume, read(storage(resume)))
  else if (args.get('game') === 'clock' || args.get('game') === 'carry') foyer.choose(args.get('game'))
}
init()
