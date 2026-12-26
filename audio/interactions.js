// 本地交互只读操作名和控件的公开状态。提交、复制、保存等操作等到成功后再响。
const local = new Map(
  Object.entries({
    open: [
      "toolbox", "models", "browse", "world", "manual", "library", "instructions",
      "history", "profile", "editCard", "archive", "restoreBook", "bookOptions",
      "erasePrompt", "restoreTable", "join", "rules", "invite", "replacePrompt",
      "switch", "discussion", "private", "guestInfo", "notes", "equipment",
      "target", "results", "pf-edit", "pf-reset",
    ],
    close: ["rulesBack", "dismiss-chat", "exitManual", "forgetBook", "early"],
    tap: [
      "retry", "resume", "home", "exit", "camera", "rotate", "homePiece",
      "spinPiece", "autoOrbit", "togglePrint", "revealBook", "sendInvite",
      "curtain", "older", "newer", "pf-reverse",
    ],
    select: ["checkSeat"],
    cancel: ["cancelMove", "cancelEarly", "clearTeam", "pf-undo"],
    step: ["choose"],
    reveal: ["reveal"],
    phase: ["pf-next", "pf-give"],
    start: ["pf-new"],
  }).flatMap(([cue, actions]) => actions.map(action => [action, cue])),
);

// 单选项重复点击没有变化。棋子、选票等则允许再次点击取消选择。
const choices = new Set([
  "compare", "section", "pickModel", "showIsland", "showTable", "avatarGroup",
  "avatar", "speechMode", "setCount", "pickFile", "round", "log",
]);
const toggles = new Set(["approve", "reject", "sortFile", "pf-coffee"]);

export function interactionCue(action, button) {
  if (button?.disabled || button?.hidden || button?.getAttribute?.("aria-disabled") === "true")
    return null;

  const pressed = button?.getAttribute?.("aria-pressed");
  const selected = pressed === "true";
  if (choices.has(action)) return selected ? null : "select";
  if (toggles.has(action)) return selected ? "cancel" : "select";

  switch (action) {
    case "seat":
      // 雾港的普通座位打开资料，选目标时有 eligible 标记。
      if (pressed == null && !button?.classList?.contains("eligible")) return "open";
      return selected ? "cancel" : "select";
    case "move":
      // 不干预会直接提交，其他操作先进入选目标或确认界面。
      return button?.dataset?.command === "pass" ? null : "select";
    case "pf-to":
      if (selected) return null;
      return button?.dataset?.value === "-1" ? "cancel" : "aim";
    case "pf-face":
      return selected ? "cancel" : "reveal";
    case "pf-state":
      if (selected) return null;
      return button?.dataset?.value === "active" ? "rescue" : "dim";
    default:
      // 关闭弹窗和切换声音各自有统一入口。未知动作、异步操作不发按键音。
      return local.get(action) ?? null;
  }
}

// 只在收到本次请求的成功响应时调用。对局阶段变化优先，禁止按选票、任务牌或目标区分音色。
export function receiptCue(command) {
  switch (command?.op) {
    case "create":
      return command.quick ? "start" : "join";
    case "join":
    case "addBot":
      return "join";
    case "ready":
      return command.ready ? "select" : "cancel";
    case "start":
      return "start";
    case "rematch":
      return "open";
    case "leave":
      return "close";
    case "removeBot":
      return "cancel";
    case "play":
      return command.action === "undoSpeech" || command.action === "withdraw" ? "cancel" : "send";
    case "chat":
    case "replace":
      return "send";
    default:
      return null;
  }
}

// 只提示当前桌最新的一条他人消息。切桌、重新进房、重绘和本人发送都不重复提示。
export function messageCue(previous, current) {
  if (!previous || !current || previous.token !== current.token || previous.code !== current.code ||
      previous.me !== current.me || current.version <= previous.version ||
      previous.room?.game?.gameId !== current.room?.game?.gameId)
    return null;
  const latest = current.messages?.at(-1);
  const lastId = Number(previous.messages?.at(-1)?.id ?? 0);
  if (!latest || latest.playerId === current.me || !(Number(latest.id) > lastId)) return null;
  return current.room?.players?.some(player => player.id === latest.playerId) ? "message" : null;
}
