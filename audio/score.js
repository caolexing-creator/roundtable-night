// 每段曲首尾各有 250 ms 相邻音乐，循环点放在编码器边界以内。
const margin = 0.25;
const scores = {
  lobby:      { bars: 16, bpm: 72 },
  avalon:     { bars: 22, bpm: 72 },
  undercover: { bars: 26, bpm: 84 },
  cipher:     { bars: 22, bpm: 72 },
  pulse:      { bars: 4, bpm: 72 },
};
const intensity = { calm: 1, focus: 0.84, speech: 0.34, tension: 0.74, result: 0.92 };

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

// 一张桌子只有一段主曲。发言时退后，任务阶段按主曲时钟叠入手鼓，
// 只更新增益，不随房间轮询重启。即便鼓点稍后下载完毕，也从当前拍进入。
export function playScore(ctx, bus, world, buffer, mood) {
  const mix = ctx.createGain();
  mix.gain.value = 0;
  mix.connect(bus);
  const drums = ctx.createGain();
  drums.gain.value = 0;
  drums.connect(mix);
  const start = ctx.currentTime + 0.02;
  const song = loop(ctx, buffer, world, mix, start);
  let pulse;
  function setMood(next) {
    mood = next;
    const now = ctx.currentTime;
    fade(mix.gain, intensity[mood], now, mood === "speech" ? 0.36 : 1.2);
    fade(drums.gain, mood === "tension" ? 0.48 : 0, now, mood === "tension" ? 0.9 : 0.25);
  }
  setMood(mood);
  return {
    world, setMood,
    addPulse(buffer) {
      if (pulse || world === "lobby") return;
      const when = Math.max(start, ctx.currentTime + 0.02);
      pulse = loop(ctx, buffer, "pulse", drums, when, scores[world].bpm / scores.pulse.bpm, when - start);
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
