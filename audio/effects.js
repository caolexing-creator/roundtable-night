// 棋子、印章、面具、金属机簧。用不同的共振频率和衰减表现材质，
// 保留相同的触感和节奏，让玩家换桌后仍能认出同一种操作。
const materials = {
  lobby:      { hz: 293.66, partial: 2.74, edge: 0.39, decay: 0.48, air: 1.00, rim: 4.31 },
  avalon:     { hz: 196.00, partial: 1.93, edge: 0.32, decay: 0.56, air: 0.74, rim: 3.12 },
  undercover: { hz: 440.00, partial: 2.04, edge: 0.32, decay: 0.62, air: 1.12, rim: 3.71 },
  cipher:     { hz: 329.63, partial: 3.56, edge: 0.42, decay: 0.34, air: 0.78, rim: 6.45 },
};

// 前两项为起点和时长（毫秒）。敲击、余响使用相对频率，摩擦使用滤波起止频率（Hz）。
const knock = (at, ms, ratio, gain) => ({ at, ms, ratio, gain, kind: "knock" });
const ring = (at, ms, ratio, gain) => ({ at, ms, ratio, gain, kind: "ring" });
const sweep = (at, ms, from, to, gain) => ({ at, ms, from, to, gain, kind: "sweep" });
const rumble = (at, ms, from, to, gain) => ({ at, ms, from, to, gain, kind: "rumble" });

const cues = {
  // 高频交互短而干。所有私密翻牌和提交都用同一手势，不按身份、牌面或票型变调。
  tap:     [knock(0, 58, 1.35, 0.052)],
  select:  [knock(0, 83, 1, 0.068), ring(8, 106, 1.5, 0.038)],
  cancel:  [knock(0, 88, 0.85, 0.058), sweep(8, 95, 1550, 460, 0.062)],
  open:    [sweep(0, 148, 530, 2440, 0.098), ring(42, 190, 1.5, 0.052)],
  close:   [sweep(0, 112, 2310, 510, 0.068), knock(57, 85, 0.75, 0.065)],
  reveal:  [sweep(0, 69, 1340, 3700, 0.084), sweep(43, 132, 2720, 540, 0.092),
            knock(122, 76, 0.85, 0.052)],
  send:    [sweep(0, 87, 420, 2120, 0.086), knock(42, 76, 1.5, 0.062)],
  message: [ring(0, 255, 2, 0.049)],
  error:   [knock(0, 133, 1, 0.081), knock(103, 165, 0.70, 0.083)],
  step:    [sweep(0, 92, 615, 1540, 0.062), knock(0, 73, 0.95, 0.037)],
  land:    [knock(0, 102, 0.74, 0.054), knock(47, 57, 1.06, 0.024)],

  // 入座、就绪、开局。结算声音对所有人相同。
  join:    [knock(0, 133, 0.87, 0.088), knock(68, 82, 1.42, 0.061)],
  ready:   [knock(0, 86, 1, 0.081), ring(64, 266, 2, 0.072)],
  start:   [sweep(0, 258, 410, 2520, 0.122), knock(22, 98, 0.75, 0.067),
            knock(98, 222, 0.66, 0.091), ring(113, 542, 1, 0.075),
            ring(152, 407, 1.5, 0.042)],
  done:    [knock(0, 248, 0.63, 0.085), ring(12, 858, 0.5, 0.066),
            ring(130, 740, 1, 0.085), ring(155, 556, 2, 0.035)],

  // 桌面轮转。发言时收轻，轮到自己时用清楚的双击。
  phase:    [sweep(0, 114, 920, 1720, 0.081), knock(49, 139, 1, 0.084)],
  team:     [knock(0, 117, 0.85, 0.086), knock(65, 113, 1.12, 0.069),
             knock(115, 114, 1.32, 0.056)],
  speech:   [knock(0, 66, 1.55, 0.035), ring(21, 234, 1, 0.056)],
  yourTurn: [ring(0, 154, 1.5, 0.082), ring(127, 315, 1.5, 0.088)],
  vote:     [sweep(0, 140, 2430, 665, 0.115), knock(90, 108, 1, 0.099),
             knock(127, 92, 0.71, 0.064)],
  tie:      [knock(0, 147, 1.19, 0.083), knock(144, 147, 1.19, 0.083)],
  revote:   [sweep(0, 101, 800, 2450, 0.101), sweep(88, 136, 2450, 660, 0.115),
             knock(183, 119, 1, 0.099)],

  // 提案只做短促的落印，任务结论再打开余响的高频或沉入低频。
  approved: [knock(0, 126, 1, 0.094), ring(62, 286, 1.5, 0.085)],
  rejected: [knock(0, 122, 1, 0.071), sweep(18, 130, 2270, 340, 0.104),
             knock(104, 203, 0.61, 0.112)],
  mission:  [knock(0, 112, 0.75, 0.083), knock(81, 215, 0.55, 0.093),
             ring(110, 432, 1, 0.076)],
  crest:    [ring(0, 338, 1, 0.085), ring(114, 610, 2, 0.078),
             ring(130, 490, 1.5, 0.043), ring(204, 287, 2, 0.028)],
  dim:      [knock(0, 194, 0.85, 0.090), rumble(33, 425, 810, 175, 0.121),
             ring(124, 521, 0.5, 0.094), knock(163, 243, 0.54, 0.056)],
  assassination: [knock(0, 118, 1.39, 0.081), sweep(19, 160, 1810, 590, 0.077),
                  rumble(81, 507, 680, 195, 0.13), knock(170, 240, 0.66, 0.091)],

  // 雾港的机簧和档案。对峙用闷击代替突兀的枪声，远雷留在背景。
  aim:      [knock(0, 63, 1.8, 0.076), knock(48, 104, 1.15, 0.09)],
  keep:     [sweep(0, 125, 1710, 410, 0.113), knock(99, 78, 1.37, 0.086)],
  disclose: [sweep(0, 167, 880, 3130, 0.112), knock(96, 153, 0.92, 0.084),
             ring(113, 252, 1.5, 0.061)],
  duel:     [knock(0, 78, 1.45, 0.081), rumble(65, 315, 1940, 110, 0.153),
             knock(84, 279, 0.57, 0.105), ring(123, 402, 0.5, 0.042)],
  rescue:   [knock(0, 143, 0.65, 0.101), sweep(21, 258, 350, 1800, 0.13),
             ring(132, 427, 1.5, 0.09)],
  deadline: [knock(0, 65, 1.25, 0.054), ring(57, 340, 2.25, 0.057)],
  thunder:  [rumble(0, 1030, 275, 74, 0.184), rumble(131, 868, 153, 56, 0.217),
             rumble(528, 1060, 165, 60, 0.111)],
};

export const cueNames = Object.freeze(Object.keys(cues));

const noiseBuffers = new WeakMap();
function noiseBuffer(ctx) {
  if (!noiseBuffers.has(ctx)) {
    const buffer = ctx.createBuffer(1, Math.ceil(1.1 * ctx.sampleRate), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseBuffers.set(ctx, buffer);
  }
  return noiseBuffers.get(ctx);
}

// 所有声部都经调用方的混音总线，按同一音频时钟启动和停止。返回尾音结束的秒数。
export function renderCue(ctx, output, world, cue, when = ctx.currentTime) {
  if (!cueNames.includes(cue)) return 0;
  const material = Object.hasOwn(materials, world) ? materials[world] : materials.lobby;
  let duration = 0;

  function play(source, node, start, length, attack, peak) {
    const envelope = ctx.createGain();
    const end = start + length;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(peak, start + attack);
    envelope.gain.exponentialRampToValueAtTime(peak * 0.002, end - 0.004);
    envelope.gain.linearRampToValueAtTime(0, end);
    node.connect(envelope).connect(output);
    source.start(start);
    source.stop(end);
  }

  function mode(start, length, hz, peak, struck) {
    const tone = ctx.createOscillator();
    tone.frequency.setValueAtTime(struck ? hz * 1.08 : hz, start);
    if (struck) {
      tone.frequency.exponentialRampToValueAtTime(hz * 0.96, start + 0.008);
    }
    play(tone, tone, start, length, struck ? 0.0018 : 0.005, peak);
  }

  function texture(start, length, from, to, peak, low = false) {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    source.buffer = noiseBuffer(ctx);
    filter.type = low ? "lowpass" : "bandpass";
    filter.Q.value = low ? 1.2 : 1.04;
    filter.frequency.setValueAtTime(from * material.air, start);
    filter.frequency.exponentialRampToValueAtTime(to * material.air, start + length * 0.56);
    source.connect(filter);
    const attack = length * (low ? 0.09 : from > to ? 0.16 : 0.39);
    play(source, filter, start, length, attack, peak * Math.sqrt(ctx.sampleRate / 48000));
  }

  for (const part of cues[cue]) {
    const start = when + part.at / 1000;
    const length = part.ms / 1000;
    duration = Math.max(duration, (part.at + part.ms) / 1000);
    if (part.kind === "sweep" || part.kind === "rumble") {
      texture(start, length, part.from, part.to, part.gain, part.kind === "rumble");
    } else {
      const struck = part.kind === "knock";
      const hz = material.hz * part.ratio;
      mode(start, length, hz, part.gain * 0.90, struck);
      mode(start, length * material.decay, hz * material.partial, part.gain * material.edge, struck);
      if (struck) {
        texture(start, 0.024, 3310, 790, part.gain * 0.86);
      } else {
        mode(start, length * 0.28, Math.min(3600, hz * material.rim), part.gain * 0.14, false);
      }
    }
  }
  return duration;
}
