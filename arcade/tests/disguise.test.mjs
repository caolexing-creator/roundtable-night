import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DOZE,
  GUN,
  IDLE,
  OUT,
  ROLLING,
  SALUTE,
  SNEEZE,
  WALK,
  WALKING,
  advance,
  makeGame,
  paradeCue,
  predictBody,
  readInput,
  snapshot,
  step,
  unpack,
} from '../src/sim.js'
import { distance, stations, trainCenter, trainPeriod } from '../src/world.js'

// Isolate the two ends of the radio link from traffic. No bullets, toys or
// walls can nudge the test subjects while a 25ms sample is being taken.
function track(seats = 2, gap = 8) {
  const g = makeGame(91921, false, seats)
  g.phase = 'live'
  g.start = 0
  g.finish = 150
  for (const a of g.actors) a.mode = OUT
  for (const [j, p] of g.players.entries()) {
    p.auto = false
    const a = g.actors[p.id]
    Object.assign(a, { x: [-12, -12 + gap, 3, 8, 12][j], z: 0, mode: IDLE, speed: 0, face: Math.PI / 2 })
    Object.assign(a.ai, { kind: 'stop', until: 100 })
  }
  return g
}

const forecast = (g, input, dt) => {
  const s = snapshot(g, 0)
  return predictBody(unpack(s.actors[s.me.id]), s.me, readInput(input), s.t, dt, {
    shot: 0.05,
    aim: 0.05,
    roll: 0.05,
  })
}

test('the shelves, tracks and winding stations all carry traffic while small groups still form', () => {
  let total = 0,
    tracks = 0,
    shelves = 0,
    station = 0,
    together = 0
  const corners = [0, 0, 0, 0]
  for (const [seed, seats] of [
    [89250, 2],
    [89981, 2],
    [90712, 5],
    [91443, 5],
  ]) {
    const g = makeGame(seed, false, seats)
    const pilots = new Set(g.players.map((p) => p.id))
    advance(g, 12)
    for (let tick = 0; tick < 135; tick++) {
      advance(g, 0.5)
      for (const [i, a] of g.actors.entries()) {
        if (pilots.has(i)) continue
        total++
        if (Math.abs(a.z) < 2.5) tracks++
        if (Math.abs(a.x) > 10 || Math.abs(a.z) > 7.5) {
          shelves++
          corners[(a.x > 0 ? 1 : 0) + (a.z > 0 ? 2 : 0)]++
        }
        if (stations.some((b) => distance(a, b) < 3)) station++
        if (g.actors.some((b) => b !== a && distance(a, b) < 1)) together++
      }
    }
  }
  assert.ok(tracks / total > 0.21 && tracks / total < 0.56)
  assert.ok(shelves / total > 0.16 && shelves / total < 0.4)
  assert.ok(corners.every((n) => n / total > 0.025))
  assert.ok(station / total > 0.11 && station / total < 0.39)
  assert.ok(together / total > 0.2 && together / total < 0.55)
})

test('the signal covers less area with more living rivals and opens back up after eliminations', () => {
  for (const seats of [2, 3, 4, 5]) {
    const g = track(seats, 7)
    const [p] = g.players
    step(g, 0.025)
    assert.equal(p.near, seats <= 3 ? 1 : 0)
    assert.ok(p.check - g.t >= 0.68 && p.check - g.t <= 1.03)
    for (const q of g.players.slice(2)) q.hp = 0
    advance(g, 1.1)
    assert.equal(p.near, 1)
  }
})

test('the final 24s refresh real clues faster, without a distant or eliminated rival producing a ping', () => {
  const far = track(2, 11.8)
  far.finish = 24.02
  far.players[0].near = 2
  step(far, 0.025)
  const [p] = far.players
  assert.equal(p.near, 0)
  assert.ok(p.check - far.t >= 0.36 && p.check - far.t <= 0.56)
  advance(far, 1.9)
  assert.equal(p.near, 0)

  const full = track(5, 6.35)
  step(full, 0.025)
  assert.equal(full.players[0].near, 0)
  full.finish = 24
  advance(full, 1.1)
  assert.equal(full.players[0].near, 1)
  full.players[1].hp = 0
  advance(full, 0.6)
  assert.equal(full.players[0].near, 0)
})

test('manual sleep can be released between packets, even right after interrupting a trick', () => {
  const g = track()
  const a = g.actors[g.players[0].id]
  advance(g, 0.06, [readInput({ act: 1, hide: 1 })])
  assert.equal(a.mode, SALUTE)
  const sleep = { act: 1, hide: 2, sleep: true }
  assert.equal(forecast(g, sleep, 0.1).mode, DOZE)
  advance(g, 0.05, [readInput(sleep)])
  assert.equal(a.mode, DOZE)
  assert.ok(a.actAt < 0)
  const wake = { act: 1, hide: 3 }
  assert.equal(forecast(g, wake, 0.1).mode, IDLE)
  assert.equal(a.mode, DOZE)
  advance(g, 0.1, [readInput(wake)])
  assert.equal(a.mode, IDLE)
})

test('timed imitation finishes before a held direction resumes walking', () => {
  const g = track()
  const a = g.actors[g.players[0].id]
  const keys = readInput({ act: 3, hide: 1, x: 1 })
  advance(g, 0.1, [keys])
  assert.equal(a.mode, DOZE)
  assert.equal(forecast(g, keys, 0.19).mode, DOZE)
  advance(g, 1.38, [keys])
  const prediction = forecast(g, keys, 0.19)
  assert.equal(prediction.mode, WALKING)
  advance(g, 0.19, [keys])
  assert.equal(a.mode, WALKING)
  assert.ok(distance(a, prediction) < 0.04)
})

function prePress(index, auto) {
  const g = track()
  const p = g.players[0],
    a = g.actors[p.id]
  const cue = paradeCue(trainCenter + trainPeriod * index)
  g.t = cue.at - 0.36
  p.auto = auto
  Object.assign(a, { x: 0, z: -8.35, mode: WALKING, speed: WALK, vx: WALK })
  Object.assign(a.ai, { kind: 'walk', x: 3, z: a.z, until: 100 })
  const input = readInput({ act: 1, hide: 1, x: auto ? 0 : 1 })
  assert.equal(forecast(g, input, 0.14).mode, WALKING)
  step(g, 0.025, [input])
  assert.ok(p.queued > cue.at && p.queued < cue.at + 0.4)
  advance(g, p.queued - g.t - 0.125, [input])
  return { g, p, a, input, cue }
}

test('an early press near the cue boundary waits for the server instead of showing a false salute', () => {
  const g = track()
  g.t = trainCenter - 1.79
  const input = { act: 1, hide: 1 }
  assert.equal(paradeCue(g.t).active, false)
  assert.equal(paradeCue(g.t + 0.12).active, true)
  assert.equal(forecast(g, input, 0.12).mode, IDLE)
  advance(g, 0.06)
  step(g, 0.025, [readInput(input)])
  assert.ok(g.players[0].queued > trainCenter)
  assert.equal(forecast(g, input, 0.12).mode, IDLE)
})

test('all three pre-pressed tricks coast up to the assigned beat in both auto and manual movement', () => {
  for (const [index, mode] of [SALUTE, SNEEZE, DOZE].entries()) {
    for (const automatic of [false, true]) {
      const { g, p, a, input } = prePress(index, automatic)
      const was = structuredClone(g)
      const prior = forecast(g, input, 0.075)
      const next = forecast(g, input, 0.195)
      assert.deepEqual(g, was)
      assert.equal(prior.mode, WALKING)
      assert.ok(prior.x > a.x)
      assert.equal(next.mode, mode)
      assert.equal(next.speed, 0)
      assert.equal(next.actAt, p.queued)
      const when = p.queued
      const repeat = { ...input, act: 2, hide: 2 }
      step(g, 0.025, [repeat])
      assert.equal(p.queued, when)
      advance(g, 0.17, [repeat])
      assert.equal(a.mode, mode)
      assert.equal(p.gags, 1)
      assert.equal(p.queued, 0)
      assert.ok(distance(a, next) < 0.06)
      advance(g, 0.1, [{ ...input, act: 3, hide: 3 }])
      assert.equal(p.gags, 1)
    }
  }
})

test('a queued trick splices into a previous one and is cancelled by drawing, rolling, or sleeping', () => {
  const { g, p, a, input } = prePress(0, false)
  Object.assign(a, { mode: DOZE, actMode: DOZE, actAt: g.t - 0.22, actEnd: g.t + 1.33, speed: 0 })
  assert.equal(forecast(g, input, 0.05).mode, DOZE)
  assert.equal(forecast(g, input, 0.19).mode, SALUTE)
  for (const [extra, mode] of [
    [{ aim: true }, GUN],
    [{ held: true }, GUN],
    [{ roll: 1 }, ROLLING],
    [{ sleep: true, hide: 2 }, DOZE],
  ]) {
    const copy = structuredClone(g)
    const updated = { ...input, x: 0, ...extra }
    assert.equal(forecast(copy, updated, 0.19).mode, mode)
    advance(copy, 0.19, [updated])
    assert.equal(copy.actors[p.id].mode, mode)
    assert.equal(copy.players[0].queued, 0)
    assert.equal(copy.players[0].gags, 0)
  }
})
