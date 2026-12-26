import { createMixer } from "./mixer.js?v=2";
import { musicMood, transitionCue, duelClock } from "./events.js";
import { interactionCue, messageCue, receiptCue } from "./interactions.js";

function controls(enabled, volume, icon) {
  const slider = (name, label) => `
    <label class="mix-level">
      <span>${label}</span>
      <input type="range" min="0" max="100" step="1" aria-label="${label}" data-level="${name}"
        value="${volume[name]}" ${enabled ? "" : "disabled"}>
      <output aria-hidden="true">${volume[name]}%</output>
    </label>`;
  return `<section class="table-mix" aria-label="声音设置">
    <button type="button" class="mix-toggle" data-act="sound" aria-pressed="${enabled}"
      aria-label="${enabled ? "关闭声音" : "开启声音"}">
      ${icon(enabled ? "speaker" : "mute", 19)}声音<span class="mix-switch"></span>
    </button>
    ${slider("music", "背景音乐")}
    ${slider("effects", "操作与提示")}
  </section>`;
}

export function tableSound(read, save, icon) {
  const mixer = createMixer(read("mix", null));
  let enabled = read("sound", false) === true;
  mixer.enable(enabled, true);
  const panel = () => controls(enabled, mixer.volume, icon);
  const play = mixer.play;
  let tick = duelClock();
  document.addEventListener("visibilitychange", () => { tick = duelClock(); });

  document.addEventListener("input", ({ target }) => {
    if (!target.matches(".mix-level input[data-level]")) return;
    mixer.setVolume(target.dataset.level, target.valueAsNumber);
    target.nextElementSibling.textContent = target.value + "%";
    save("mix", mixer.volume);
  });
  document.addEventListener("change", ({ target }) => {
    if (target.matches('.mix-level input[data-level="effects"]')) play("select");
  });

  return {
    get enabled() { return enabled; },
    panel, play, receiptCue,
    toggle() {
      enabled = !enabled;
      save("sound", enabled);
      mixer.enable(enabled);
      if (enabled) play("select");
      const current = document.querySelector(".table-mix");
      if (current) {
        current.outerHTML = panel();
        document.querySelector(".mix-toggle").focus({ preventScroll: true });
      }
      return enabled;
    },
    world(name) {
      document.body.dataset.world = name;
      mixer.scene(name);
    },
    countdown(key, seconds, snapshot) {
      const cue = tick(key, seconds, snapshot);
      if (cue) play(cue);
    },
    click(action, button) {
      play(interactionCue(action, button));
    },
    sync(previous, current, quiet, receipt) {
      if (quiet) tick = duelClock();
      mixer.scene(current.room.settings.gameType, musicMood(current));
      if (!quiet) play(transitionCue(previous, current) || receipt || messageCue(previous, current));
    },
  };
}
