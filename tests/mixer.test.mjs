import test from "node:test";
import assert from "node:assert/strict";
import { createMixer, levels } from "../audio/mixer.js";
import { sampleRate, slices, avalonSlices } from "../audio/slices.js";

const flush = () => new Promise(resolve => setImmediate(resolve));

function setup(t, saved) {
  const starts = [], requests = [], gains = [];
  const ctx = {
    currentTime: 0, state: "running", destination: {},
    suspend() { this.state = "suspended"; return Promise.resolve(); },
    resume() { this.state = "running"; return Promise.resolve(); },
    decodeAudioData: data => Promise.resolve(data),
    createGain() {
      const node = {
        gain: {
          cancelScheduledValues() {},
          setValueAtTime(value) { this.value = value; },
          setTargetAtTime(value, when) { this.value = value; this.when = when; },
        },
        connect(dest) { this.dest = dest; },
        disconnect() { this.dest = null; },
      };
      gains.push(node);
      return node;
    },
    createBufferSource() {
      return {
        playbackRate: { value: 1 },
        connect(dest) { this.dest = dest; },
        start(time, offset, length) { starts.push(Object.assign(this, { time, offset, length })); },
        stop(at) { this.stopped = at; },
      };
    },
  };
  globalThis.document = new EventTarget();
  document.createElement = () => ({ canPlayType: () => "" });
  globalThis.window = new EventTarget();
  window.AudioContext = class { constructor() { return ctx; } };
  let time = 0;
  t.mock.method(performance, "now", () => time);
  t.mock.method(globalThis, "fetch", (url, { signal }) => new Promise(resolve => {
    requests.push({
      name: url.pathname.split("/").at(-1), search: url.search, signal,
      serve: (duration = 90) => resolve({ ok: true, arrayBuffer: () => ({ duration }) }),
      fail: () => resolve({ ok: false }),
    });
  }));
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  const next = ms => { time += ms; ctx.currentTime = time / 1000; };
  return { mixer: createMixer(saved), starts, requests, ctx, gains, next };
}

test("音量读档兼容旧设备，校验越界、零和错误类型", () => {
  assert.deepEqual(levels(false), { music: 60, effects: 90 });
  assert.deepEqual(levels({ music: -8, effects: 111 }), { music: 0, effects: 100 });
  assert.deepEqual(levels({ music: 0, effects: "90" }), { music: 0, effects: 90 });
});

test("静音或尚未交互不请求素材，关闭一个声道不影响另一个", async t => {
  const { mixer, requests, starts, next } = setup(t, { music: 0 });
  mixer.enable(false);
  document.dispatchEvent(new Event("pointerdown"));
  mixer.enable(true, true);
  mixer.scene("avalon");
  assert.equal(requests.length, 0);
  document.dispatchEvent(new Event("keydown"));
  assert.deepEqual(requests.map(r => r.name), ["table.wav"]);
  assert.equal(requests[0].search, "?v=2");
  requests[0].serve();
  await flush();
  mixer.play("select");
  mixer.play("select");
  mixer.play(null);
  assert.equal(starts.length, 1);
  const [offset, count] = avalonSlices.select;
  assert.equal(starts[0].offset, offset / sampleRate);
  assert.equal(starts[0].length, count / sampleRate);
  mixer.setVolume("effects", 0);
  next(400);
  mixer.play("select");
  assert.equal(starts.length, 1);
  mixer.setVolume("music", 55);
  assert.equal(requests[1].name, "avalon.mp3");
  assert.equal(requests[1].search, "?v=2");
  requests[1].serve();
  await flush();
  assert.equal(starts[1].loop, true);
  mixer.setVolume("music", 0);
  assert.ok(starts[1].stopped > 0);
});

test("识别 FLAC 时仅下载一份无损表，静音期间丢弃已取消的响应", async t => {
  const { mixer, requests, starts } = setup(t, { music: 0 });
  document.createElement = () => ({ canPlayType: type => type === "audio/flac" ? "maybe" : "" });
  mixer.scene("avalon");
  mixer.enable(true);
  assert.equal(requests[0].name, "table.flac");
  mixer.setVolume("effects", 0);
  assert.ok(requests[0].signal.aborted);
  mixer.setVolume("effects", 70);
  requests[0].fail();
  await flush();
  window.dispatchEvent(new Event("online"));
  assert.equal(requests.length, 2);
  mixer.enable(false);
  assert.ok(requests[1].signal.aborted);
  requests[1].serve();
  await flush();
  mixer.enable(true);
  requests[2].serve();
  await flush();
  mixer.play("start");
  assert.equal(starts.at(-1).offset, avalonSlices.start[0] / sampleRate);
  assert.deepEqual(requests.map(r => r.name), Array(3).fill("table.flac"));
});

test("浏览器报告支持但解码失败时改用 WAV，文件截断时同样回退", async t => {
  const { mixer, ctx, requests, starts } = setup(t, { music: 0 });
  document.createElement = () => ({ canPlayType: () => "probably" });
  t.mock.method(ctx, "decodeAudioData", () => Promise.reject(new Error("Cannot decode")), { times: 1 });
  mixer.enable(true);
  requests[0].serve();
  await flush();
  requests[1].fail();
  await flush();
  window.dispatchEvent(new Event("online"));
  requests[2].serve(20);
  await flush();
  requests[3].serve();
  await flush();
  assert.deepEqual(requests.map(r => r.name), ["table.flac", "table.wav", "table.flac", "table.wav"]);
  mixer.scene("avalon");
  mixer.play("mission");
  assert.equal(starts.at(-1).offset, avalonSlices.mission[0] / sampleRate);
});

test("阿瓦隆专属片段用原速，其他桌沿用通用片段与原音高", async t => {
  const { mixer, requests, starts, next } = setup(t, { music: 0 });
  mixer.enable(true);
  requests[0].serve();
  await flush();
  for (const [world, rate] of Object.entries({ avalon: 0.91, lobby: 1, undercover: 1.07, cipher: 0.96 })) {
    mixer.scene(world);
    for (const name of Object.keys(slices)) {
      if (name === "thunder" && world !== "cipher") continue;
      next(2000);
      mixer.play(name);
      const clip = world === "avalon" && avalonSlices[name];
      const [offset, frames] = clip || slices[name];
      const source = starts.at(-1);
      assert.equal(source.offset, offset / sampleRate, name);
      assert.equal(source.length, frames / sampleRate, name);
      assert.equal(source.playbackRate.value, clip ? 1 : rate, name);
    }
  }
  assert.equal(requests.length, 1);
});

test("王庭乐句接近收尾才恢复配乐，短提示和其他桌沿用原有时间", async t => {
  const { mixer, requests, starts, next, gains } = setup(t);
  mixer.scene("avalon");
  mixer.enable(true);
  requests.forEach(r => r.serve());
  await flush();
  const duck = gains[1].gain;
  for (const cue of ["start", "crest", "dim", "assassination", "done", "vote"]) {
    next(3000);
    mixer.play(cue);
    const { time, length } = starts.at(-1);
    const hold = cue === "vote" ? length : length - 0.36;
    assert.ok(Math.abs(duck.when - time - hold) < 1e-6, cue);
  }
  mixer.scene("undercover");
  next(3000);
  mixer.play("done");
  assert.equal(duck.when, starts.at(-1).time + 0.95);
});

test("阿瓦隆遇到只有通用表的旧 WAV 仍能正常播报每次任务结果", async t => {
  const { mixer, requests, starts, next } = setup(t, { music: 0 });
  mixer.scene("avalon");
  mixer.enable(true);
  requests[0].serve(Math.max(...Object.values(slices).map(([a, b]) => a + b)) / sampleRate);
  await flush();
  for (const cue of ["send", "crest", "dim", "done"]) {
    mixer.play(cue);
    assert.equal(starts.at(-1).offset, slices[cue][0] / sampleRate);
    assert.equal(starts.at(-1).playbackRate.value, 0.91);
    next(1000);
  }
});

test("阿瓦隆发言时留白，迟到的节奏层只在紧张阶段按主曲时钟淡入", async t => {
  const { mixer, requests, starts, next } = setup(t, { effects: 0 });
  mixer.scene("avalon");
  mixer.enable(true);
  requests[0].serve();
  await flush();
  const [song] = starts;
  assert.equal(song.loopEnd, 0.25 + 32 * 240 / 90);
  assert.equal(song.dest.gain.value, 1);
  mixer.scene("avalon", "focus");
  assert.equal(song.dest.gain.value, 0.91);
  assert.equal(requests.length, 1);
  mixer.scene("avalon", "tension");
  assert.equal(requests[1].name, "avalon-pulse.mp3");
  mixer.scene("avalon", "speech");
  assert.equal(song.dest.gain.value, 0.32);
  requests[1].serve();
  await flush();
  assert.equal(starts.length, 1);
  next(91000);
  mixer.scene("avalon", "tension");
  const layer = starts[1];
  assert.equal(layer.playbackRate.value, 1);
  assert.equal(layer.loopEnd, 0.25 + 8 * 240 / 90);
  assert.ok(Math.abs(layer.offset - 0.25 - 91 % (8 * 240 / 90)) < 1e-6);
  assert.equal(layer.dest.gain.when, layer.time);
  assert.equal(layer.dest.gain.value, 0.4);
  assert.equal(song.dest.gain.value, 0.82);
  mixer.scene("avalon", "result");
  assert.equal(layer.dest.gain.value, 0);
  assert.equal(song.dest.gain.value, 0.95);
  mixer.scene("avalon", "tension");
  assert.equal(starts.length, 2);
  assert.equal(requests.length, 2);
});

test("切桌立即淡出旧曲，旧节奏层晚到不串桌，两种鼓点各自缓存", async t => {
  const { mixer, requests, starts, next } = setup(t, { effects: 0 });
  mixer.scene("avalon", "tension");
  mixer.enable(true);
  requests[0].serve();
  await flush();
  next(1200);
  mixer.scene("undercover", "tension");
  assert.equal(requests[1].signal.aborted, true);
  assert.equal(starts[0].stopped, 1.2 + 0.86);
  assert.deepEqual(requests.slice(2).map(r => r.name), ["undercover.mp3", "pulse.mp3"]);
  requests[3].serve();
  requests[2].serve();
  requests[1].serve();
  await flush();
  assert.equal(starts.length, 3);
  assert.equal(starts[2].playbackRate.value, 84 / 72);
  mixer.scene("avalon", "tension");
  assert.equal(requests[5].name, "avalon-pulse.mp3");
  requests[5].serve();
  requests[4].serve();
  await flush();
  assert.equal(starts[4].playbackRate.value, 1);
  assert.notEqual(starts[4].buffer, starts[2].buffer);
  mixer.scene("cipher", "tension");
  requests[6].serve();
  await flush();
  assert.equal(starts[6].buffer, starts[2].buffer);
  mixer.scene("avalon", "tension");
  requests[7].serve();
  await flush();
  assert.equal(starts[8].buffer, starts[4].buffer);
  assert.equal(requests.length, 8);
});

test("阿瓦隆静音时取消双轨请求，断网或坏节奏层不妨碍主曲和重连", async t => {
  const { mixer, requests, starts } = setup(t, { effects: 0 });
  mixer.scene("avalon", "tension");
  mixer.enable(true);
  mixer.setVolume("music", 0);
  assert.ok(requests.every(r => r.signal.aborted));
  mixer.setVolume("music", 60);
  requests[0].serve();
  requests[1].serve();
  await flush();
  assert.equal(starts.length, 0);
  window.dispatchEvent(new Event("online"));
  assert.equal(requests.length, 4);
  requests[3].serve(1.5);
  requests[2].serve();
  await flush();
  assert.equal(starts.length, 1);
  window.dispatchEvent(new Event("online"));
  assert.equal(requests[4].name, "avalon-pulse.mp3");
  requests[4].fail();
  await flush();
  window.dispatchEvent(new Event("online"));
  requests[5].serve();
  await flush();
  assert.equal(starts.length, 2);
  assert.equal(starts[0].stopped, undefined);
});

test("过期下载不能抢回音乐，发言压低配乐，紧张阶段从当前拍进入且不重新起曲", async t => {
  const { mixer, requests, starts, next, ctx } = setup(t, { effects: 0 });
  mixer.enable(true);
  mixer.scene("undercover", "focus");
  assert.equal(requests[0].signal.aborted, true);
  requests[1].serve();
  requests[0].serve();
  await flush();
  const [song] = starts;
  assert.equal(starts.length, 1);
  assert.ok(Math.abs(song.loopEnd - song.loopStart - 26 * 240 / 84) < 1e-6);
  const normal = song.dest.gain.value;
  mixer.scene("undercover", "speech");
  assert.ok(song.dest.gain.value < normal / 2);
  next(9000);
  mixer.scene("undercover", "tension");
  mixer.scene("undercover", "tension");
  assert.equal(requests[2].name, "pulse.mp3");
  next(500);
  requests[2].serve();
  await flush();
  assert.equal(starts.length, 2);
  const drum = starts[1];
  assert.equal(drum.playbackRate.value, 84 / 72);
  assert.ok(Math.abs(drum.offset - 0.25 - 9.5 * 84 / 72) < 1e-6);
  assert.ok(drum.dest.gain.value > 0);
  mixer.scene("undercover", "result");
  assert.equal(drum.dest.gain.value, 0);
  mixer.scene("cipher");
  requests[3].serve();
  await flush();
  assert.ok(song.stopped > ctx.currentTime);
  assert.equal(drum.stopped, song.stopped);
  assert.equal(starts[2].loopStart, 0.25);
});

test("切后台和静音时截断短声，恢复时不补播，不重启同一首音乐", async t => {
  const { mixer, requests, starts, ctx, next } = setup(t);
  mixer.enable(true);
  requests.forEach(r => r.serve());
  await flush();
  mixer.play("done");
  document.hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(ctx.state, "suspended");
  assert.equal(starts[1].dest.dest, null);
  mixer.play("duel");
  document.hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(ctx.state, "running");
  assert.equal(starts.length, 2);
  next(1000);
  mixer.enable(false);
  window.dispatchEvent(new Event("online"));
  mixer.play("send");
  mixer.enable(true);
  assert.equal(requests.length, 2);
  assert.equal(starts.length, 2);
});

test("延迟暂停时立即静音，快速开关后恢复同一首曲子，丢弃旧提示", async t => {
  const { mixer, requests, starts, ctx, gains } = setup(t);
  let complete;
  ctx.suspend = () => new Promise(resolve => {
    complete = () => { ctx.state = "suspended"; resolve(); };
  });
  mixer.enable(true);
  requests.forEach(r => r.serve());
  await flush();
  mixer.play("send");
  const [music, , effects] = gains;
  mixer.enable(false);
  assert.equal(ctx.state, "running");
  assert.equal(music.dest, null);
  assert.equal(effects.dest, null);
  mixer.setVolume("effects", 40);
  mixer.enable(true);
  complete();
  await flush();
  assert.equal(ctx.state, "running");
  assert.equal(music.dest, ctx.destination);
  assert.equal(effects.dest, null);
  mixer.play("send");
  assert.equal(starts.filter(s => s.loop).length, 1);
  assert.equal(starts.length, 3);
  assert.equal(starts[2].dest.dest, ctx.destination);
  assert.equal(starts[2].dest.gain.value, 0.4 ** 2);
});

test("设备拒绝暂停也能静音，连续切后台只断开一次", async t => {
  const { mixer, requests, starts, gains, ctx } = setup(t);
  const suspend = t.mock.method(ctx, "suspend", () => Promise.reject(new Error("busy")));
  mixer.enable(true);
  requests.forEach(r => r.serve());
  await flush();
  document.hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  window.dispatchEvent(new Event("pagehide"));
  await flush();
  assert.equal(suspend.mock.callCount(), 1);
  assert.equal(gains[0].dest, null);
  assert.equal(gains[2].dest, null);
  document.hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(gains[0].dest, null);
  window.dispatchEvent(new Event("pageshow"));
  assert.equal(gains[0].dest, ctx.destination);
  assert.equal(starts.length, 1);
});

test("网络恢复重新获取缺失文件，背景与聊天不覆盖关键提示", async t => {
  const { mixer, requests, starts, next } = setup(t);
  mixer.enable(true);
  requests[0].serve(0.1);
  requests[1].fail();
  await flush();
  window.dispatchEvent(new Event("online"));
  assert.equal(requests.length, 4);
  requests[2].serve();
  requests[3].serve();
  await flush();
  mixer.play("thunder");
  mixer.play("crest");
  next(110);
  mixer.play("message");
  assert.equal(starts.length, 2);
  next(850);
  mixer.play("message");
  assert.equal(starts.length, 3);
  next(300);
  mixer.play("message");
  assert.equal(starts.length, 3);
  mixer.scene("cipher", "speech");
  mixer.play("thunder");
  assert.equal(starts.length, 3);
  mixer.scene("cipher", "focus");
  mixer.play("thunder");
  assert.equal(starts.length, 4);
});
