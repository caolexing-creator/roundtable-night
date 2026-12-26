// 房间音只取牌桌公开信息。发给本人的提示也只依据公开的座次和行动顺序。
const speechPhases = new Set(["speech", "speaking", "discussion"]);
const tensePhases = new Set(["vote", "mission", "assassination", "aim", "duel"]);
const resultPhases = new Set(["vote_result", "mission_result", "round_result", "settlement"]);

export function musicMood(snapshot) {
  const room = snapshot?.room;
  if (room?.status === "settled") return "result";
  if (room?.status !== "playing" || !room.game) return "calm";
  const { phase } = room.game;
  if (speechPhases.has(phase)) return "speech";
  if (room.game.duel || tensePhases.has(phase)) return "tension";
  if (resultPhases.has(phase)) return "result";
  return "focus";
}

function canStart({ settings = {}, players = [] }) {
  // 与等待区的「开始对局」一致，人数达标后不必等满座。
  const min = settings.undercoverCount === 2
    ? 7
    : { avalon: 5, undercover: 3, cipher: 4 }[settings.gameType];
  return players.length >= min && players.every(player => player.ready);
}

function outcome(value, positive, negative) {
  return typeof value === "boolean" ? (value ? positive : negative) : null;
}

function harbourCue(before, game, me) {
  if (before.seats?.some(seat => seat.id === me && seat.out)) return null;
  if (game.duel) {
    // 表态、倒计时和网络校时都可能刷新同一场对峙。
    return !before.duel || before.duel.to !== game.duel.to || before.duel.from !== game.duel.from
      ? "duel" : null;
  }
  if (before.duel) {
    const code = game.events?.at(-1)?.code;
    return ["vouch", "witness", "withdraw"].includes(code) ? "rescue" : "dim";
  }
  const changed = before.phase !== game.phase;
  switch (game.phase) {
    case "aim":
      return game.actorId === me && (changed || before.actorId !== me) ? "aim" : null;
    case "keep":
    case "disclose":
      return game.keeperId === me && (changed || before.keeperId !== me) ? game.phase : null;
    case "turn":
      if (before.actorId !== game.actorId || before.turn !== game.turn ||
          before.phase === "brief" || before.phase === "discussion") {
        if (game.actorId === me) return "yourTurn";
        if (before.actorId === me || before.phase === "brief") return "phase";
      }
      // 只听已经出现在枪牌指向栏里的变化，不读取玩家尚未提交的目标。
      if (before.seats && game.seats?.some(seat =>
        !seat.out && seat.id !== me && seat.markId === me &&
        !before.seats.some(old => old.id === seat.id && old.markId === me)
      )) return "aim";
  }
  return null;
}

// 每个有效快照最多响一次。接入点在断线、回前台时只更新 musicMood。
export function transitionCue(previous, current) {
  const oldRoom = previous?.room;
  const room = current?.room;
  if (!oldRoom || !room || previous.token !== current.token || previous.code !== current.code ||
      previous.me !== current.me || current.version <= previous.version) return null;

  if (room.status === "waiting") {
    if (oldRoom.status === "settled") return "open";
    if (oldRoom.status !== "waiting") return null;
    if (canStart(room) && !canStart(oldRoom)) return "ready";
    return room.players?.length > oldRoom.players?.length ? "join" : null;
  }

  const before = oldRoom.game;
  const game = room.game;
  if (!game) return null;
  if (room.status === "playing" && (oldRoom.status === "waiting" ||
      (oldRoom.status === "settled" && before?.gameId !== game.gameId))) return "start";
  if (oldRoom.status !== "playing" || !before || before.gameId !== game.gameId) return null;
  if (room.status === "settled") return "done";
  if (room.status !== "playing") return null;

  const me = current.me;
  const changed = before.phase !== game.phase;
  if (speechPhases.has(game.phase)) {
    if (room.settings?.speechMode !== "free" && me != null && game.currentSpeakerId === me &&
        (changed || before.currentSpeakerId !== me)) return "yourTurn";
    return changed ? "speech" : null;
  }
  if ((game.gameType ?? room.settings?.gameType) === "cipher") return harbourCue(before, game, me);

  switch (game.phase) {
    case "select":
      // 偶尔一次轮询会跨过短暂的任务揭晓。只补响刚刚落在任务记录上的一枚印章。
      if (before.phase === "mission" && game.missionResults?.length === before.missionResults?.length + 1)
        return outcome(game.missionResults.at(-1)?.success, "crest", "dim");
      if (!changed && before.captainId === game.captainId) return null;
      return me != null && game.captainId === me ? "yourTurn" : "team";
    case "vote":
      if (game.ballot > 1 && (changed || before.ballot !== game.ballot)) return "revote";
      return changed ? "vote" : null;
    case "vote_result":
      return changed ? outcome(game.lastVote?.approved, "approved", "rejected") : null;
    case "mission":
    case "assassination":
      return changed ? game.phase : null;
    case "mission_result":
      return changed ? outcome(game.lastMission?.success, "crest", "dim") : null;
    case "round_result":
      if (!changed) return null;
      if (game.lastVote?.tied) return "tie";
      if (game.lastVote?.eliminatedAlignment === "undercover") return "crest";
      if (game.lastVote?.eliminatedAlignment === "civilian") return "dim";
      return null;
    default:
      return null;
  }
}

// 只在同一次对峙跨过 5 秒时提醒。首次同步已在最后 5 秒内时保持安静。
export function duelClock() {
  let current, armed;
  return (key, remaining, snapshot) => {
    if (key !== current) {
      current = key;
      armed = remaining > 5;
    }
    if (!armed || remaining > 5) return null;
    armed = false;
    const { duel, seats } = snapshot?.room?.game ?? {};
    const me = snapshot?.me;
    if (remaining === 5 && duel && me !== duel.from && !duel.passed?.includes(me) &&
        seats?.some(seat => seat.id === me && !seat.out)) return "deadline";
    return null;
  };
}
