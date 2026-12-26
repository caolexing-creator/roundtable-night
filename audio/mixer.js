import { renderCue } from "./effects.js?v=2";
import { slices, sampleRate, avalonSlices } from "./slices.js?v=2";
import { fade, playScore, pulseName } from "./score.js?v=2";

const accent = new Set([
  "start", "yourTurn", "vote", "approved", "rejected", "mission", "crest", "dim",
  "assassination", "tie", "revote", "duel", "rescue", "done", "error",
]);
const rates = { lobby: 1, avalon: 0.91, undercover: 1.07, cipher: 0.96 };
const spacing = { thunder: 12, message: 1.4, land: 0.25, error: 0.5 };
const defaults = { music: 60, effects: 90 };
const lastSample = bank => Math.max(...Object.values(bank).map(([start, count]) => start + count)) / sampleRate;
const sharedEnd = lastSample(slices);
const courtEnd = lastSample(avalonSlices);

export function levels(saved) {
  const valid = key => Number.isFinite(saved?.[key])
    ? Math.min(100, Math.max(0, Math.round(saved[key]))) : defaults[key];
  return { music: valid("music"), effects: valid("effects") };
}

async function load(ctx, file, signal) {
  const url = new URL(file, import.meta.url);
  if (file === "table.wav" || file === "music/avalon.mp3") url.search = "?v=2";
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Missing audio");
  return ctx.decodeAudioData(await response.arrayBuffer());
}

function gain(ctx, output, value) {
  const node = ctx.createGain();
  node.gain.value = value;
  node.connect(output);
  return node;
}

export function createMixer(saved) {
  const volume = levels(saved);
  let ctx, music, effects, duck, samples, score;
  let world = "lobby", mood = "calm", enabled = false, parked = false;
  let sampleJob;
  const pending = new Map();
  const pulses = new Map();
  const played = new Map();
  const active = () => enabled && !parked && !document.hidden;
  const musicGain = () => (volume.music / 100) ** 2 * 0.86;
  const fxGain = () => (volume.effects / 100) ** 2;
  const last = cue => played.get(cue) ?? -Infinity;

  function cancelSampleLoad() {
    sampleJob?.abort();
    sampleJob = null;
  }

  // 两个文件解码为相同的采样帧。部分浏览器能识别 FLAC 却无法用 Web Audio 解码。
  async function loadSamples() {
    const job = new AbortController();
    sampleJob = job;
    try {
      if (document.createElement("audio").canPlayType("audio/flac")) {
        try {
          const data = await load(ctx, "table.flac", job.signal);
          if (data.duration >= courtEnd) {
            if (!job.signal.aborted) samples = data;
            return;
          }
        } catch { /* 解码失败或文件不可用，继续尝试 WAV。 */ }
      }
      if (job.signal.aborted) return;
      const data = await load(ctx, "table.wav", job.signal);
      if (!job.signal.aborted && data.duration >= sharedEnd) samples = data;
    } catch {
      // 两种文件都无法加载时继续用本地短声，下次恢复网络时重试。
    } finally {
      if (sampleJob === job) sampleJob = null;
    }
  }

  function cancelMusicLoads() {
    for (const job of pending.values()) job.abort();
    pending.clear();
  }

  function stopScore(seconds) {
    cancelMusicLoads();
    score?.stop(seconds);
    score = null;
  }

  // 切桌、静音时取消主曲和节奏层。已进入解码的请求也要检查是否仍属本桌。
  async function loadTrack(name, accept) {
    if (pending.has(name)) return;
    const job = new AbortController();
    pending.set(name, job);
    try {
      const data = await load(ctx, "music/" + name + ".mp3", job.signal);
      if (pending.get(name) === job && active()) accept(data);
    } catch {
      // 下次切换阶段或恢复网络时重试，不影响其他声部。
    } finally {
      if (pending.get(name) === job) pending.delete(name);
    }
  }

  function arrange() {
    if (!ctx || !active()) return;
    if (volume.effects && !samples && !sampleJob) loadSamples();
    if (!volume.music) return;
    const layer = pulseName(world);
    function addPulse() {
      if (!score || mood !== "tension" || !pulses.has(layer)) return;
      try {
        score.addPulse(pulses.get(layer));
      } catch { pulses.delete(layer); }
    }
    if (!score) {
      loadTrack(world, data => {
        score = playScore(ctx, duck, world, data, mood);
        addPulse();
      });
    }
    if (layer && mood === "tension") {
      if (pulses.has(layer)) addPulse();
      else loadTrack(layer, data => {
        pulses.set(layer, data);
        addPulse();
      });
    }
  }

  function wake() {
    if (!active()) return;
    try {
      if (!ctx) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        const audio = new Context({ latencyHint: "interactive" });
        music = gain(audio, audio.destination, musicGain());
        duck = gain(audio, music, 1);
        effects = gain(audio, audio.destination, fxGain());
        ctx = audio;
      } else if (!effects) {
        music.connect(ctx.destination);
        effects = gain(ctx, ctx.destination, fxGain());
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      arrange();
    } catch { /* 禁止自动播放或音频设备不可用时，游戏仍可操作。 */ }
  }

  function pause() {
    if (!ctx || !effects) return;
    // 部分浏览器会延迟或拒绝 suspend。先切断输出，只保留配乐的播放位置。
    cancelMusicLoads();
    cancelSampleLoad();
    music.disconnect();
    effects.disconnect();
    effects = null;
    duck.gain.cancelScheduledValues(ctx.currentTime);
    duck.gain.setValueAtTime(1, ctx.currentTime);
    played.clear();
    ctx.suspend().then(() => {
      // 快速切回页面或重新开启声音时，前一次暂停可能刚刚完成。
      if (active() && ctx.state === "suspended") wake();
    }).catch(() => {});
  }

  function gesture() {
    if (!ctx || ctx.state !== "running") wake();
  }
  for (const type of ["pointerdown", "touchend", "keydown"]) {
    document.addEventListener(type, gesture, { passive: true, capture: true });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else if (ctx) wake();
  });
  window.addEventListener("online", arrange);
  window.addEventListener("pagehide", () => { parked = true; pause(); });
  window.addEventListener("pageshow", () => { parked = false; if (ctx) wake(); });

  function play(cue) {
    if (!active() || !ctx || !volume.effects || !Object.hasOwn(slices, cue)) return;
    if (ctx.state !== "running") return;
    if (cue === "thunder" && (world !== "cipher" || mood === "speech")) return;
    const now = ctx.currentTime;
    const time = performance.now() / 1000;
    if (time - last(cue) < (spacing[cue] ?? 0.065)) return;
    if (!accent.has(cue) && time - last("quiet") < 0.052) return;
    if (["message", "land", "thunder"].includes(cue) && time - last("accent") < 0.65) return;
    try {
      const at = now + 0.008;
      let duration;
      if (samples) {
        // 阿瓦隆片段追加在通用表之后。若缓存仍是旧 WAV，不要读到文件末尾以外。
        const cut = world === "avalon" && avalonSlices[cue];
        const dedicated = cut && (cut[0] + cut[1]) / sampleRate <= samples.duration;
        const [offset, frames] = dedicated ? cut : slices[cue];
        const rate = dedicated ? 1 : rates[world];
        const source = ctx.createBufferSource();
        source.buffer = samples;
        source.playbackRate.value = rate;
        source.connect(effects);
        duration = frames / sampleRate / rate;
        source.start(at, offset / sampleRate, frames / sampleRate);
      } else {
        // 首次加载和弱网不延迟操作，使用同语义的本地短声，不补播。
        duration = renderCue(ctx, effects, world, cue, at);
      }
      played.set(cue, time);
      played.set(accent.has(cue) ? "accent" : "quiet", time);
      if (accent.has(cue)) {
        // 王庭的管弦乐提示可持续两个多秒，等最后一个音开始收尾再恢复主曲。
        const orchestral = world === "avalon" && duration > 1.2;
        const hold = orchestral ? duration - 0.36 : Math.min(duration, 0.95);
        fade(duck.gain, orchestral ? 0.36 : 0.42, now, 0.07);
        duck.gain.setTargetAtTime(1, at + hold, 0.22);
      }
    } catch { /* 音效失败不影响指令。 */ }
  }

  return {
    volume, play,
    enable(on, initial = false) {
      enabled = on;
      if (!on) pause();
      else if (!initial) wake();
    },
    scene(next, nextMood = "calm") {
      if (!Object.hasOwn(rates, next)) next = "lobby";
      if (world === next && mood === nextMood) return;
      if (world !== next) {
        // 先让旧曲淡出，弱网下不让上一桌的鼓点一直盖住新桌。
        stopScore(active() ? undefined : 0);
        played.clear();
        world = next;
      }
      mood = nextMood;
      if (score?.world === world) score.setMood(mood);
      arrange();
    },
    setVolume(key, value) {
      if (!Object.hasOwn(defaults, key)) return;
      volume[key] = levels({ [key]: value })[key];
      if (!ctx) return;
      fade(music.gain, musicGain(), ctx.currentTime, 0.06);
      if (effects) fade(effects.gain, fxGain(), ctx.currentTime, 0.035);
      if (!volume.effects) cancelSampleLoad();
      if (!volume.music) stopScore(0.06);
      arrange();
    },
  };
}
