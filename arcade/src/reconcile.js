import { predictBody, WALKING, GUN, ROLLING, SALUTE, SNEEZE, DOZE, OUT } from './sim.js'
import { ROLL, damp, distance, turn, moveOut, collisionSet } from './world.js'

const ACK_WINDOW = 0.85

// The local toy starts moving on the input frame. The server dates its copy
// of that action when the input arrives. Keep the first animation clock when
// both describe one continuous gesture. A new action gets a fresh clock.
function localPose(actor, source, f, input, lead, animTime, age, ctl) {
  let roll = age(ctl.rolledAt), shot = age(ctl.firedAt)
  const landed = actor.mode === ROLLING ? actor.rollEnd <= animTime : actor.rollEnd === source.rollEnd
  if (source.mode === ROLLING && landed) {
    // A previous prediction already reached this exact server-side landing.
    // Predict to its end again, even when a second press reset the input age.
    roll = ROLL + 0.01
  } else if (actor.mode === ROLLING && roll < ACK_WINDOW) {
    // Releasing a direction or tapping roll twice before the acknowledgement
    // must not steer the current tumble or restart it from the old position.
    roll = Math.max(roll, ROLL - (actor.rollEnd - animTime))
    if (source.mode !== ROLLING && input.roll !== f.me.roll) {
      input = { ...input, x: 0, z: 0, face: actor.rollDir }
      roll = Math.min(roll, ROLL - 0.001)
    }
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
    if (source.mode !== ROLLING && (actor.mode === GUN || (actor.mode === ROLLING && actor.armedRoll)))
      goal.armedRoll = true
    if (actor.mode === ROLLING && Math.abs(goal.rollEnd - actor.rollEnd) < ROLL)
      goal.rollEnd = Math.min(goal.rollEnd, actor.rollEnd)
  } else if (goal.mode === GUN) {
    if (source.mode !== GUN) goal.gunAt -= offset
    if (actor.mode === GUN && Math.abs(goal.gunAt - actor.gunAt) < ACK_WINDOW)
      goal.gunAt = Math.min(goal.gunAt, actor.gunAt)
  } else if (goal.mode === actor.mode && (goal.mode === SALUTE || goal.mode === SNEEZE || goal.mode === DOZE)) {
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
      forecast = own && !training && !f.paused && (f.phase === 'warm' || f.phase === 'live') && source.mode !== OUT
    const goal = forecast ? localPose(actor, source, f, input, ownLead, animTime, age, ctl) : source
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
