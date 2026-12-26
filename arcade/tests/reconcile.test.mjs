import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { reconcile } from '../src/reconcile.js'
import {
  advance,
  makeGame,
  readInput,
  snapshot,
  unpack,
  IDLE,
  GUN,
  ROLLING,
  SALUTE,
  OUT,
} from '../src/sim.js'
import { clamp, damp, ROLL } from '../src/world.js'
import { Doll } from '../src/toys.js'

// Run a 60 Hz client with one in-flight HTTP request. Each fresh input can
// affect the last 36 ms on the server. The stage must animate through the
// acknowledgement, even when it lands halfway through an action.
function sequence(rtt, sample, frameCount = 50) {
  const g = makeGame(47, true)
  const me = g.players[0].id
  g.t = 1
  for (const [i, actor] of g.actors.entries()) {
    if (i !== me) actor.mode = OUT
    else Object.assign(actor, { x: -2, z: 0, face: 0 })
  }
  let f = snapshot(g, 0),
    aimers = f.actors.map(unpack)
  let arrival = 0,
    animTime = f.t,
    server = readInput(),
    pending = readInput(sample(0))
  const actors = f.actors.map(unpack)
  const toy = new Doll(new Scene(), actors[me], me)
  const frames = []
  for (let n = 0; n < frameCount; n++) {
    const ms = (n * 1000) / 60
    const keys = sample(ms)
    const input = Object.freeze(readInput(keys))
    if (ms >= arrival + rtt) {
      advance(g, (rtt - 36) / 1000, [server])
      advance(g, 0.036, [pending])
      server = pending
      pending = input
      arrival += rtt
      f = snapshot(g, 0)
      aimers = f.actors.map(unpack)
    }
    Object.freeze(f.me)
    Object.freeze(aimers[me])
    const elapsed = clamp((ms - arrival) / 1000, 0, 0.23)
    const lead = elapsed + Math.min(rtt * 0.0005, 0.13) + 0.012
    const target = f.t + elapsed
    animTime =
      Math.abs(target - animTime) > 0.28
        ? target
        : Math.max(animTime, animTime + (target - animTime) * damp(1 / 60, 32))
    const age = (at) => Math.max(0, (ms - at) * 0.001)
    const ctl = { firedAt: -1000, rolledAt: -1000, aimAt: -1000, ...keys }
    reconcile(actors, aimers, f, input, 1 / 60, lead, elapsed, animTime, age, ctl, null)
    toy.update(actors[me], animTime, 1 / 60)
    frames.push({ ...actors[me], animTime, gun: toy.gun, ammo: f.me.ammo })
  }
  toy.dispose()
  return frames
}

const delays = [50, 80, 120, 150, 180, 220, 300, 380, 520]
const tap = { shot: 1, firedAt: 0, tx: -2, ty: 1, tz: -6 }
const changes = (frames) => frames.filter((a, i) => a.mode !== frames[i - 1]?.mode).map((a) => a.mode)
const monotone = (values) => values.every((v, i) => !i || values[i - 1] <= v + 1e-6)

test('a tap or held aim draws once, including across late authoritative gun timestamps', () => {
  for (const delay of delays) {
    for (const keys of [tap, { aim: true, aimAt: 0 }]) {
      const frames = sequence(delay, () => keys)
      assert.deepEqual(changes(frames), [GUN], delay + 'ms')
      assert.ok(monotone(frames.map((a) => a.gun)), delay + 'ms')
      assert.equal(frames[0].gun, 0)
      assert.equal(frames[11].gun, 1)
      assert.equal(frames[11].ammo, 4)
    }
  }
})

test('releasing the sideways key or double tapping cannot rewind or steer a pending roll', () => {
  for (const delay of delays) {
    const frames = sequence(delay, (ms) => ({
      roll: ms < 100 ? 1 : 2,
      rolledAt: ms < 100 ? 0 : 100,
      x: ms < 40 ? 1 : 0,
    }))
    assert.deepEqual(changes(frames), [ROLLING, IDLE], delay + 'ms')
    const rolling = frames.filter((a) => a.mode === ROLLING)
    assert.ok(monotone(rolling.map((a) => ROLL - (a.rollEnd - a.animTime))), delay + 'ms')
    assert.ok(rolling.every((a) => Math.abs(a.z) < 0.03 && !a.armedRoll))
    assert.ok(rolling.at(-1).x > 0.2)
  }
})

test('a valid second roll keeps the original direction even when the key is released between requests', () => {
  for (const delay of delays) {
    // At 80, 220, 380 and 520 ms the second keypress falls entirely between
    // sends. Both ends should still see a leftward tumble after the first.
    const next = 1800
    const frames = sequence(
      delay,
      (ms) => ({
        roll: ms < next ? 1 : 2,
        rolledAt: ms < next ? 0 : next,
        rollDir: ms < next ? Math.PI / 2 : -Math.PI / 2,
        x: ms < 40 ? 1 : ms >= next && ms < next + 40 ? -1 : 0,
      }),
      168,
    )
    assert.deepEqual(changes(frames), [ROLLING, IDLE, ROLLING, IDLE], delay + 'ms')
    assert.ok(frames[18].rollDir > 1.5 && frames[Math.ceil(next * 0.06) + 18].rollDir < -1.5)
    assert.ok(frames.at(-1).x < -1.6)
  }
})

test('the room accepts only finite roll angles, uses legacy axes as fallback and ignores mid-roll changes', () => {
  for (const rollDir of [undefined, null, '1.1', {}, NaN, Infinity]) {
    assert.equal(readInput({ rollDir }).rollDir, null)
  }
  assert.ok(Math.abs(readInput({ rollDir: (5 * Math.PI) / 2 }).rollDir - Math.PI / 2) < 1e-9)
  const g = makeGame(47, true)
  const a = g.actors[g.players[0].id]
  advance(g, 0.05, [readInput({ roll: 1, rollDir: 0, x: 1 })])
  advance(g, 0.24, [readInput({ roll: 1, rollDir: -Math.PI / 2, x: -1 })])
  assert.equal(a.rollDir, 0)
  advance(g, 0.5, [readInput({ roll: 1 })])
  advance(g, 0.04, [readInput({ roll: 2, x: -1, face: 1 })])
  assert.equal(a.rollDir, -Math.PI / 2)
})

test('drawing and immediately rolling keeps the weapon until the end of the same tumble', () => {
  for (const delay of delays) {
    const frames = sequence(
      delay,
      (ms) => (ms < 130 ? tap : { ...tap, roll: 1, rolledAt: 130, firedAt: -1000 }),
      88,
    )
    assert.deepEqual(changes(frames), [GUN, ROLLING, IDLE], delay + 'ms')
    assert.ok(frames.filter((a) => a.mode === ROLLING).every((a) => a.armedRoll))
  }
})

test('a manual salute continues through the reply without starting over', () => {
  for (const delay of delays) {
    const frames = sequence(delay, () => ({ act: 1 }))
    assert.deepEqual(changes(frames), [SALUTE])
    assert.ok(monotone(frames.map((a) => a.animTime - a.actAt)))
  }
})

test('presentation clocks stay private to the active local seat and never cross a mode change', () => {
  const g = makeGame(924, true)
  const f = snapshot(g, 0)
  const own = f.me.id,
    other = (own + 1) % f.actors.length
  const source = f.actors.map(unpack)
  const shown = f.actors.map(unpack)
  Object.assign(source[other], { mode: GUN, gunAt: 0.27 })
  Object.assign(shown[other], { mode: GUN, gunAt: 0.01 })
  Object.assign(shown[own], { mode: IDLE, gunAt: 0.01 })
  f.t = 0.3
  const age = () => 0
  const args = [shown, source, f, readInput(tap), 1 / 60, 0.12, 0.03, f.t, age, {}]
  reconcile(...args, null)
  assert.equal(shown[own].gunAt, f.t)
  assert.equal(shown[other].gunAt, source[other].gunAt)
  assert.equal(source[own].mode, IDLE)
  reconcile(...args, g)
  assert.equal(shown[own].mode, IDLE)
  f.paused = true
  reconcile(...args, null)
  assert.equal(shown[own].mode, IDLE)
  f.paused = false
  source[own].mode = OUT
  reconcile(...args, null)
  assert.equal(shown[own].mode, OUT)
})
