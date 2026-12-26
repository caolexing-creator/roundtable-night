import test from "node:test";
import assert from "node:assert/strict";
import { createMixer, levels } from "../audio/mixer.js";
import { sampleRate, slices } from "../audio/slices.js";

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
          setTargetAtTime(value) { this.value = value; },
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
  globalThis.window = new EventTarget();
  window.AudioContext = class { constructor() { return ctx; } };
  let time = 0;
  t.mock.method(performance, "now", () => time);
  t.mock.method(globalThis, "fetch", (url, { signal }) => new Promise(resolve => {
    requests.push({
      name: url.pathname.split("/").at(-1), signal,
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
  requests[0].serve();
  await flush();
  mixer.play("select");
  mixer.play("select");
  mixer.play(null);
  assert.equal(starts.length, 1);
  assert.equal(starts[0].offset, slices.select[0] / sampleRate);
  assert.equal(starts[0].length, slices.select[1] / sampleRate);
  mixer.setVolume("effects", 0);
  next(400);
  mixer.play("select");
  assert.equal(starts.length, 1);
  mixer.setVolume("music", 55);
  assert.equal(requests[1].name, "avalon.mp3");
  requests[1].serve();
  await flush();
  assert.equal(starts[1].loop, true);
  mixer.setVolume("music", 0);
  assert.ok(starts[1].stopped > 0);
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
