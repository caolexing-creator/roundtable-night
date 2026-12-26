import test from "node:test";
import assert from "node:assert/strict";
import { duelClock, musicMood, transitionCue } from "../audio/events.js";
import { cueNames } from "../audio/effects.js";

// 只构造客户端实际用于显示的字段。读取底牌、阵营或本人的选择会让测试失败。
function snapshot(gameType, phase, data = {}, settings = {}) {
  const waiting = phase === "waiting";
  return {
    token: "seat", code: "123456", me: "self", version: 1,
    room: {
      status: waiting ? "waiting" : phase === "settlement" ? "settled" : "playing",
      settings: { gameType, ...settings },
      game: waiting ? null : { gameType, phase, gameId: "match", phaseId: phase, ...data },
      players: [],
    },
    privateView: new Proxy({}, { get: () => assert.fail("音效读取了私密信息") }),
  };
}

function next(before, after) {
  const cue = transitionCue(before, { ...after, version: before.version + 1 });
  assert.ok(cue === null || cueNames.includes(cue), "未定义的音效 " + cue);
  return cue;
}

const avalon = (...args) => snapshot("avalon", ...args);
const market = (...args) => snapshot("undercover", ...args);
const harbour = (...args) => snapshot("cipher", ...args);

test("首帧、重连、旧版本、不同房间和跨局快照静默", () => {
  const before = avalon("speech");
  const after = avalon("vote");
  assert.equal(transitionCue(null, after), null);
  assert.equal(transitionCue(before, after), null);
  assert.equal(transitionCue(before, { ...after, version: 0 }), null);
  assert.equal(next(before, { ...after, token: "new" }), null);
  assert.equal(next(before, { ...after, code: "654321" }), null);
  assert.equal(next(before, { ...after, me: "other" }), null);
  assert.equal(next(before, avalon("vote", { gameId: "new" })), null);
  assert.equal(next(before, after), "vote");
  assert.equal(next(before, avalon("unknown")), null);
  assert.equal(next(before, avalon("waiting")), null);
  assert.equal(next(before, { ...after, room: { ...after.room, game: null } }), null);
  assert.equal(next(before, { ...after, room: { ...after.room, status: "closed" } }), null);
});

test("入座和可开局的阈值与等待区一致，最后一位入座时只响一次", () => {
  function waiting(type, count, ready, undercoverCount = 1) {
    const state = snapshot(type, "waiting", {}, { undercoverCount });
    state.room.players = Array.from({ length: count }, (_, i) => ({ id: i, ready: i < ready }));
    return state;
  }
  for (const [type, minimum, count] of [
    ["avalon", 5, 1], ["undercover", 3, 1], ["undercover", 7, 2], ["cipher", 4, 1],
  ]) {
    const room = (n, ready = n) => waiting(type, n, ready, count);
    assert.equal(next(room(1), room(2)), "join");
    assert.equal(next(room(minimum - 1), room(minimum)), "ready");
    assert.equal(next(room(minimum, minimum - 1), room(minimum)), "ready");
    assert.equal(next(room(minimum), room(minimum)), null);
    assert.equal(next(room(minimum), room(minimum + 1)), "join");
  }
});

test("开局、结算和再来一局优先于局内状态，不根据阵营选择结算音", () => {
  for (const [game, first] of [[avalon, "select"], [market, "speaking"], [harbour, "brief"]]) {
    const end = game("settlement");
    assert.equal(next(game("waiting"), game(first)), "start");
    assert.equal(next(game(first), end), "done");
    assert.equal(next(end, end), null);
    assert.equal(next(end, game("waiting")), "open");
    assert.equal(next(end, game(first, { gameId: "rematch" })), "start");
    assert.equal(next(end, game(first)), null);
  }
  assert.equal(next(avalon("settlement"), harbour("brief", { gameId: "rematch" })), "start");
  assert.equal(next(market("vote"), market("settlement", {
    lastVote: { eliminatedAlignment: "undercover" },
  })), "done");
  assert.equal(next(harbour("duel", { duel: { to: "other" } }), harbour("settlement")), "done");
});

test("自由发言不逐人提示，依次发言仅在轮到本人时提示", () => {
  for (const [game, start, phase] of [
    [avalon, "select", "speech"],
    [market, "round_result", "speaking"],
    [harbour, "turn", "discussion"],
  ]) {
    const talk = (id, speechMode = "ordered") => game(phase, { currentSpeakerId: id }, { speechMode });
    assert.equal(next(game(start), talk("other")), "speech");
    assert.equal(next(game(start), talk("self")), "yourTurn");
    assert.equal(next(talk("other"), talk("self")), "yourTurn");
    assert.equal(next(talk("self"), talk("self")), null);
    assert.equal(next(talk("self"), talk("other")), null);
    assert.equal(next(talk("other", "free"), talk("self", "free")), null);
  }
});

test("王庭组队、提案、强制出发、任务及刺杀使用不同信号", () => {
  const vote = avalon("vote");
  const mission = avalon("mission");
  for (const success of [true, false]) {
    const proposal = avalon("vote_result", { lastVote: { approved: success } });
    const result = avalon("mission_result", { lastMission: { success } });
    assert.equal(next(vote, proposal), success ? "approved" : "rejected");
    assert.equal(next(proposal, proposal), null);
    assert.equal(next(mission, result), success ? "crest" : "dim");
    assert.equal(next(result, result), null);
    assert.equal(next(result, avalon("select", { captainId: "self" })), "yourTurn");
    assert.equal(next(result, avalon("select", { captainId: "other" })), "team");
    assert.equal(next(result, avalon("assassination")), "assassination");
  }
  assert.equal(next(avalon("vote_result"), mission), "mission");
  assert.equal(next(avalon("speech", { forceNext: true }), mission), "mission");
  assert.equal(next(vote, avalon("vote_result")), null);
  assert.equal(next(mission, avalon("mission_result")), null);
});

test("轮询跨过任务结果时补响新增印章，投票和出牌计数不暴露操作", () => {
  const mission = avalon("mission", { missionResults: [] });
  const select = avalon("select", { captainId: "self", missionResults: [{ success: false }] });
  assert.equal(next(mission, select), "dim");
  assert.equal(next(select, select), null);
  assert.equal(next(mission, avalon("mission", { missionSubmittedCount: 2 })), null);
  assert.equal(next(avalon("vote"), avalon("vote", { voteSubmittedCount: 4 })), null);
});

test("夜市平票、重投与公开揭晓区分，未公布的结果静默", () => {
  const vote = market("vote", { ballot: 1 });
  const result = lastVote => market("round_result", { lastVote });
  const tie = result({ tied: true });
  const runoff = market("vote", { ballot: 2 });
  assert.equal(next(vote, tie), "tie");
  assert.equal(next(tie, tie), null);
  assert.equal(next(tie, runoff), "revote");
  assert.equal(next(vote, runoff), "revote");
  assert.equal(next(runoff, runoff), null);
  assert.equal(next(runoff, result({ eliminatedAlignment: "undercover" })), "crest");
  assert.equal(next(runoff, result({ eliminatedAlignment: "civilian" })), "dim");
  assert.equal(next(runoff, result({})), null);
});

test("雾港仅提醒当前行动者、保管人，其他桌友的连续操作保持安静", () => {
  const mine = harbour("turn", { actorId: "self" });
  const other = harbour("turn", { actorId: "other" });
  assert.equal(next(harbour("brief"), mine), "yourTurn");
  assert.equal(next(mine, other), "phase");
  assert.equal(next(other, mine), "yourTurn");
  assert.equal(next(other, harbour("turn", { actorId: "third" })), null);
  assert.equal(next(mine, harbour("aim", { actorId: "self" })), "aim");
  assert.equal(next(other, harbour("aim", { actorId: "other" })), null);
  const aim = harbour("aim", { actorId: "self", gameType: undefined });
  assert.equal(next(mine, aim), "aim");
  assert.equal(next(aim, aim), null);
  for (const phase of ["keep", "disclose"]) {
    const action = harbour(phase, { keeperId: "self" });
    assert.equal(next(other, action), phase);
    assert.equal(next(action, action), null);
    assert.equal(next(other, harbour(phase, { keeperId: "other" })), null);
  }
});

test("枪牌新指向本人时提示一次，保持原目标、指向别人、出局后均静默", () => {
  const state = (markId, out = false) => harbour("turn", {
    actorId: "other", seats: [{ id: "self" }, { id: "other", markId, out }],
  });
  assert.equal(next(state(null), state("self")), "aim");
  assert.equal(next(state("self"), state("self")), null);
  assert.equal(next(state(null), state("third")), null);
  assert.equal(next(state(null), state("self", true)), null);
});

test("雾港对峙开始、改向、解围或受伤，倒计时和表态不重放", () => {
  const duel = { from: "other", to: "self", passed: [], until: 24000 };
  const first = harbour("duel", { duel });
  assert.equal(next(harbour("turn"), first), "duel");
  assert.equal(next(first, harbour("duel", {
    phaseId: "new", duel: { ...duel, passed: ["third"], until: 23000 },
  })), null);
  assert.equal(next(first, harbour("duel", { duel: { ...duel, to: "third" } })), "duel");
  for (const code of ["withdraw", "witness", "vouch"]) {
    assert.equal(next(first, harbour("turn", { actorId: "self", events: [{ code }] })), "rescue");
  }
  assert.equal(next(first, harbour("turn", { events: [{ code: "wound" }] })), "dim");
  assert.equal(next(harbour("turn", { seats: [{ id: "self", out: true }] }), first), null);
});

test("大厅、等待、行动、发言、紧张阶段和结果按公开阶段选择音乐", () => {
  assert.equal(musicMood(null), "calm");
  for (const [mood, states] of Object.entries({
    calm: [avalon("waiting")],
    speech: [avalon("speech"), market("speaking"), harbour("discussion")],
    focus: [harbour("brief"), avalon("select"), harbour("turn"), harbour("keep"), harbour("disclose")],
    tension: [market("vote"), avalon("mission"), avalon("assassination"), harbour("aim"), harbour("duel")],
    result: [avalon("vote_result"), avalon("mission_result"), market("round_result"), harbour("settlement")],
  })) {
    for (const state of states) assert.equal(musicMood(state), mood, state.room.game?.phase);
  }
});

test("雾港最后五秒只提醒一次，跳过开枪人、出局者、已表态和中途恢复的桌友", () => {
  const tick = duelClock();
  const state = (from = "other", passed = [], out = false) =>
    harbour("duel", { duel: { from, passed }, seats: [{ id: "self", out }] });
  assert.equal(tick("a", 6, state()), null);
  assert.equal(tick("a", 5, state()), "deadline");
  for (const seconds of [5, 6, 5, 4, 0]) assert.equal(tick("a", seconds, state()), null);
  assert.equal(tick("b", 5, state()), null);
  for (const [key, snapshot] of [
    ["c", state("self")], ["d", state("other", ["self"])],
    ["e", state("other", [], true)], ["f", null],
  ]) {
    assert.equal(tick(key, 24, snapshot), null);
    assert.equal(tick(key, 5, snapshot), null);
  }
});
