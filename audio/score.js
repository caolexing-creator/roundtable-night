// 每段曲首尾各有 250 ms 相邻音乐，循环点放在编码器边界以内。
const margin = 0.25;
const scores = {
  lobby:          { bars: 16, bpm: 72 },
  avalon:         { bars: 32, bpm: 90 },
  undercover:     { bars: 26, bpm: 84 },
  cipher:         { bars: 22, bpm: 72 },
  pulse:          { bars: 4, bpm: 72 },
  "avalon-pulse": { bars: 8, bpm: 90 },
};
const intensity = { calm: 1, focus: 0.84, speech: 0.34, tension: 0.74, result: 0.92 };
const court = { calm: 1, focus: 0.91, speech: 0.32, tension: 0.82, result: 0.95 };

export function pulseName(world) {
  if (world === "lobby") return null;
  return world === "avalon" ? "avalon-pulse" : "pulse";
}

export function fade(param, target, when, seconds) {
  param.cancelScheduledValues(when);
  param.setTargetAtTime(target, when, seconds / 4);
}

function loop(ctx, buffer, name, output, when, rate = 1, elapsed = 0) {
  const { bars, bpm } = scores[name];
  const duration = bars * 240 / bpm;
  if (buffer.duration < duration + margin) throw new Error("Incomplete audio");
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = margin;
  source.loopEnd = margin + duration;
  source.playbackRate.value = rate;
  source.connect(output);
  source.start(when, margin + (elapsed * rate) % duration);
  return source;
}

// 一张桌子只有一段主曲。发言时退后，任务阶段按主曲时钟叠入节奏层，
// 只更新增益，不随房间轮询重启。即便鼓点稍后下载完毕，也从当前拍进入。
export function playScore(ctx, bus, world, buffer, mood) {
  const layer = pulseName(world);
  const levels = world === "avalon" ? court : intensity;
  const pulseLevel = world === "avalon" ? 0.4 : 0.48;
  const mix = ctx.createGain();
  mix.gain.value = 0;
  mix.connect(bus);
  const drums = ctx.createGain();
  drums.gain.value = 0;
  drums.connect(mix);
  const start = ctx.currentTime + 0.02;
  const song = loop(ctx, buffer, world, mix, start);
  let pulse;
  function fadePulse(now) {
    fade(drums.gain, mood === "tension" ? pulseLevel : 0, now, mood === "tension" ? 0.9 : 0.25);
  }
  function setMood(next) {
    mood = next;
    const now = ctx.currentTime;
    fade(mix.gain, levels[mood], now, mood === "speech" ? 0.36 : 1.2);
    if (pulse) fadePulse(now);
  }
  setMood(mood);
  return {
    world, setMood,
    addPulse(buffer) {
      if (pulse || !layer) return;
      const when = Math.max(start, ctx.currentTime + 0.02);
      pulse = loop(ctx, buffer, layer, drums, when, scores[world].bpm / scores[layer].bpm, when - start);
      // 以实际起播时间淡入，避免弱网下从小节中间突然满音量接入。
      fadePulse(when);
    },
    stop(seconds = 0.86) {
      const now = ctx.currentTime;
      if (seconds) fade(mix.gain, 0, now, seconds);
      else mix.disconnect();
      song.stop(now + seconds);
      pulse?.stop(now + seconds);
      song.onended = () => mix.disconnect();
    },
  };
}
