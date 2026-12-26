import assert from "node:assert/strict";
import test from "node:test";
import { interactionCue, messageCue, receiptCue } from "../audio/interactions.js";

function button(pressed, dataset = {}) {
  return {
    dataset,
    getAttribute: name => name === "aria-pressed" && pressed != null ? String(pressed) : null,
  };
}

test("大厅和菜单区分进场、打开、浏览、返回和翻牌", () => {
  assert.equal(interactionCue("choose"), "step");
  for (const action of ["toolbox", "models", "profile", "rules", "invite", "private", "discussion"])
    assert.equal(interactionCue(action), "open", action);
  assert.equal(interactionCue("rotate"), "tap");
  assert.equal(interactionCue("reveal"), "reveal");
  assert.equal(interactionCue("rulesBack"), "close");
  assert.equal(interactionCue("dismiss-chat"), "close");
});

test("无效控件、禁用和隐藏控件、单选项重复点击都安静", () => {
  for (const action of ["not-a-button", "constructor", "__proto__", undefined])
    assert.equal(interactionCue(action), null);
  for (const action of ["toolbox", "seat", "approve", "pf-next", "move"]) {
    assert.equal(interactionCue(action, { disabled: true }), null);
    assert.equal(interactionCue(action, { hidden: true }), null);
    assert.equal(interactionCue(action, { getAttribute: () => "true" }), null);
  }
  for (const action of ["setCount", "avatar", "section", "speechMode", "round", "pickFile"]) {
    assert.equal(interactionCue(action, button(false)), "select", action);
    assert.equal(interactionCue(action, button(true)), null, action);
  }
});

test("点棋子可选中或撤销，在雾港区分查看资料和指定目标", () => {
  assert.equal(interactionCue("seat", button(false)), "select");
  assert.equal(interactionCue("seat", button(true)), "cancel");
  assert.equal(interactionCue("seat", button()), "open");
  const target = { ...button(), classList: { contains: key => key === "eligible" } };
  assert.equal(interactionCue("seat", target), "select");
  assert.equal(interactionCue("clearTeam"), "cancel");
  assert.equal(interactionCue("cancelEarly"), "cancel");
  assert.equal(interactionCue("cancelMove"), "cancel");
});

test("秘密投票和任务牌的声音不透露选择、身份和目标", () => {
  for (const action of ["approve", "reject", "sortFile"]) {
    assert.equal(interactionCue(action, button(false)), "select");
    assert.equal(interactionCue(action, button(true)), "cancel");
  }
  for (const action of ["success", "sabotage", "vote", "submitVote", "commit", "keep", "lock"])
    assert.equal(interactionCue(action), null, action);
  for (const action of ["vote", "mission", "inspect", "gear", "lock", "keep", "assassinate"]) {
    const command = { op: "play", action, get payload() { throw new Error("私密信息被读取"); } };
    assert.equal(receiptCue(command), "send", action);
  }
  for (const command of ["inspect", "gear", "take", "fire", "vouch"])
    assert.equal(interactionCue("move", button(null, { command })), "select", command);
  assert.equal(interactionCue("move", button(null, { command: "pass" })), null);
  assert.equal(receiptCue({ op: "play", action: "pass" }), "send");
});

test("实体桌助手区分下一位、重置、撤销、公开标记和归还", () => {
  assert.equal(interactionCue("pf-edit"), "open");
  assert.equal(interactionCue("pf-new"), "start");
  assert.equal(interactionCue("pf-next"), "phase");
  assert.equal(interactionCue("pf-undo"), "cancel");
  assert.equal(interactionCue("pf-face", button(false)), "reveal");
  assert.equal(interactionCue("pf-face", button(true)), "cancel");
  assert.equal(interactionCue("pf-coffee", button(true)), "cancel");
  assert.equal(interactionCue("pf-to", button(false, { value: "3" })), "aim");
  assert.equal(interactionCue("pf-to", button(false, { value: "-1" })), "cancel");
  assert.equal(interactionCue("pf-to", button(true)), null);
  assert.equal(interactionCue("pf-state", button(false, { value: "hurt" })), "dim");
  assert.equal(interactionCue("pf-state", button(false, { value: "active" })), "rescue");
});

test("异步操作只在回执后发声，静音开关和弹窗关闭由专用入口处理", () => {
  for (const action of [
    "sound", "close", "create", "quick", "addBot", "start", "leave", "rematch", "ready",
    "replace", "removeBot", "other", "team", "speak", "undoSpeech", "endTalk",
    "assassinate", "sameAim", "adopt", "useBook", "copyBook", "copy", "copy-link",
  ]) assert.equal(interactionCue(action), null, action);
  for (const [op, cue] of Object.entries({
    create: "join", join: "join", start: "start", rematch: "open", addBot: "join",
    removeBot: "cancel", replace: "send", chat: "send", leave: "close", sync: null,
  })) assert.equal(receiptCue({ op }), cue, op);
  assert.equal(receiptCue({ op: "create", quick: true }), "start");
  assert.equal(receiptCue({ op: "ready", ready: true }), "select");
  assert.equal(receiptCue({ op: "ready", ready: false }), "cancel");
  assert.equal(receiptCue({ op: "play", action: "undoSpeech" }), "cancel");
  assert.equal(receiptCue({ op: "play", action: "withdraw" }), "cancel");
  assert.equal(receiptCue(), null);
});

test("新消息每次同步至多提示一次，不回放旧消息、自己发言、离桌者或其他桌的消息", () => {
  const table = {
    me: "A", token: "here", code: "012345", version: 1, messages: [],
    room: { players: [{ id: "A" }, { id: "B" }], game: { gameId: "round1" } },
  };
  const first = { ...table, version: 2, messages: [{ id: "9", playerId: "B" }] };
  const batch = { ...table, version: 3, messages: [...first.messages, { id: "10", playerId: "B" }] };
  assert.equal(messageCue(null, first), null);
  assert.equal(messageCue(table, first), "message");
  assert.equal(messageCue(first, batch), "message");
  assert.equal(messageCue(batch, batch), null);
  assert.equal(messageCue(batch, { ...first, version: 4 }), null);
  assert.equal(messageCue(first, { ...batch, version: 1 }), null);
  for (const playerId of ["A", "C"])
    assert.equal(messageCue(first, { ...batch, messages: [{ id: 11, playerId }] }), null);
  assert.equal(messageCue(first, { ...batch, token: "elsewhere" }), null);
  assert.equal(messageCue(first, { ...batch, code: "012346" }), null);
  assert.equal(messageCue(first, { ...batch, me: "B" }), null);
  const room = { ...table.room, game: { gameId: "round2" } };
  assert.equal(messageCue(first, { ...batch, room }), null);
});
