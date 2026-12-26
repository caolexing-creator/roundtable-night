import { predictBody, IDLE, WALKING, GUN, ROLLING, SALUTE, SNEEZE, DOZE, OUT } from './sim.js'
import { ROLL, damp, distance, turn, moveOut, collisionSet } from './world.js'

const ACK_WINDOW = 0.85
const tumbles = new WeakMap()

// The local toy starts moving on the input frame. The server dates its copy
// of that action when the input arrives. Keep the first animation clock when
// both describe one continuous gesture. A new action gets a fresh clock.
function localPose(actor, source, f, input, lead, animTime, age, ctl) {
  // Preserve the original press through key release, extra taps and a late
  // reply. The server's rollEnd identifies the acknowledged tumble even when
  // another (rejected) press has already changed the input counter.
  let tumble = tumbles.get(actor)
  const confirmed = source.mode === ROLLING
  if (tumble) {
    if (confirmed) tumble.end ??= source.rollEnd
    const over = confirmed ? tumble.end !== source.rollEnd : f.me.roll >= tumble.id
    if (over || age(tumble.at) > 1.3) {
      tumbles.delete(actor)
      tumble = null
    }
  }
  const elapsed = age(tumble?.at ?? ctl.rolledAt)
  let roll = elapsed,
    shot = age(ctl.firedAt)
  if (tumble && !confirmed) {
    input = { ...input, rollDir: tumble.dir }
    roll = Math.min(roll, ROLL - 0.001)
  } else if (
    confirmed &&
    ((tumble && elapsed >= ROLL) || (actor.mode !== ROLLING && actor.rollEnd === source.rollEnd))
  ) {
    roll = ROLL + 0.01
  }
  // On a late reply hold the last pose briefly, without queuing a new shot.
  if (actor.mode === GUN && input.shot !== f.me.shot && input.hide === f.me.hide && shot < ACK_WINDOW)
    shot = Math.min(shot, 0.45)
  const goal = predictBody(source, f.me, input, f.t, lead, {
    roll,
    shot,
    aim: age(ctl.aimAt),
  })
  const offset = lead - (animTime - f.t)
  if (goal.mode === ROLLING) {
    goal.rollEnd -= offset
    if (!confirmed) {
      if (!tumble) {
        tumble = {
          id: input.roll,
          at: ctl.rolledAt,
          dir: goal.rollDir,
          armed: actor.mode === GUN || goal.armedRoll,
        }
        tumbles.set(actor, tumble)
      }
      goal.armedRoll = tumble.armed
    }
    if (actor.mode === ROLLING && Math.abs(goal.rollEnd - actor.rollEnd) < ROLL)
      goal.rollEnd = Math.min(goal.rollEnd, actor.rollEnd)
    // A delayed server sample can still say "rolling" after local landing.
    if (tumble && elapsed >= ROLL) goal.mode = IDLE
  } else if (goal.mode === GUN) {
    if (source.mode !== GUN) goal.gunAt -= offset
    if (actor.mode === GUN && Math.abs(goal.gunAt - actor.gunAt) < ACK_WINDOW)
      goal.gunAt = Math.min(goal.gunAt, actor.gunAt)
  } else if (
    goal.mode === actor.mode &&
    (goal.mode === SALUTE || goal.mode === SNEEZE || goal.mode === DOZE)
  ) {
    if (actor.actAt >= 0 && Math.abs(goal.actAt - actor.actAt) < ACK_WINDOW)
      goal.actAt = Math.min(goal.actAt, actor.actAt)
  }
  return goal
}

export function reconcile(actors, aimers, f, input, dt, ownLead, elapsed, animTime, age, ctl, training) {
  for (let j = 0; j < actors.length; j++) {
    const actor = actors[j],
      source = aimers[j],
      own = j === f.me.id,
      forecast =
        own && !training && !f.paused && (f.phase === 'warm' || f.phase === 'live') && source.mode !== OUT
    const goal = forecast ? localPose(actor, source, f, input, ownLead, animTime, age, ctl) : source
    if (own && !forecast) tumbles.delete(actor)
    const k = training || distance(actor, goal) > 2.4 ? 1 : damp(dt, own ? 35 : 20)
    const lead =
      goal.mode === WALKING && !forecast && !training && !f.paused && f.phase !== 'end'
        ? (elapsed + 0.024) * goal.speed
        : 0
    const x = actor.x + (goal.x + Math.sin(goal.face) * lead - actor.x) * k,
      z = actor.z + (goal.z - Math.cos(goal.face) * lead - actor.z) * k
    const face = turn(actor.face, goal.face, k)
    Object.assign(actor, goal, { x, z, face })
    if (lead > 0) moveOut(actor, collisionSet(animTime))
  }
}
