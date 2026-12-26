import assert from "node:assert/strict";
import test from "node:test";
import { cueNames, renderCue } from "../audio/effects.js";

// 在 Node 中记录 Web Audio 调度，检查包络、路由、时间和缓存，无需声卡。
function context() {
  const sources = [];
  let buffers = 0;
  function parameter() {
    const events = [];
    function add(value, time) {
      assert.ok(Number.isFinite(value) && Number.isFinite(time));
      if (events.length) assert.ok(time >= events.at(-1).time);
      events.push({ value, time });
    }
    return {
      events, setValueAtTime: add, linearRampToValueAtTime: add,
      exponentialRampToValueAtTime(value, time) {
        assert.ok(events.at(-1).value > 0 && value > 0);
        add(value, time);
      },
    };
  }
  function connect(target) {
    this.output = target;
    return target;
  }
  function source() {
    const node = {
      connect,
      start(time) { this.begin = time; },
      stop(time) { this.end = time; },
    };
    sources.push(node);
    return node;
  }
  return {
    currentTime: 1.5, sampleRate: 44100, sources,
    get destination() { assert.fail("音效绕过混音器"); },
    get buffers() { return buffers; },
    createBuffer(channels, length, rate) {
      buffers++;
      return { duration: length / rate, getChannelData: () => new Float32Array(length) };
    },
    createOscillator: () => Object.assign(source(), { frequency: parameter() }),
    createBufferSource: source,
    createBiquadFilter: () => ({ connect, frequency: parameter(), Q: {} }),
    createGain: () => ({ connect, gain: parameter() }),
  };
}

test("每个音效都从静音启动、按时收尾并服从同一混音器", () => {
  const output = {};
  const when = 4.25;
  for (const world of ["lobby", "avalon", "undercover", "cipher"]) {
    const ctx = context();
    for (const cue of cueNames) {
      ctx.sources.length = 0;
      const duration = renderCue(ctx, output, world, cue, when);
      assert.ok(duration > 0 && duration <= (cue === "thunder" ? 2 : 1), cue);
      assert.ok(ctx.sources.length > 0 && ctx.sources.length <= 16, cue);
      for (const source of ctx.sources) {
        const { begin, end, buffer } = source;
        assert.ok(begin >= when && end > begin, cue);
        if (buffer) assert.ok(end - begin <= buffer.duration, cue);
        const envelope = buffer ? source.output.output : source.output;
        assert.equal(envelope.output, output, cue);
        const events = envelope.gain.events;
        assert.deepEqual(events[0], { value: 0, time: begin }, cue);
        assert.ok(events.some(event => event.value > 0), cue);
        assert.deepEqual(events.at(-1), { value: 0, time: end }, cue);
      }
      const lastStop = Math.max(...ctx.sources.map(source => source.end));
      assert.ok(Math.abs(lastStop - when - duration) < 1e-8, cue);
    }
    assert.equal(ctx.buffers, 1, "每个上下文复用一个噪声缓冲区");
  }
});

test("公开结果、私密提交和翻牌有各自的音色，每桌音色随场景切换", () => {
  function signature(world, cue) {
    const ctx = context();
    assert.ok(renderCue(ctx, {}, world, cue) > 0, cue);
    return JSON.stringify(ctx.sources.map(node => [
      node.begin, node.end, (node.frequency ?? node.output.frequency).events,
    ]));
  }
  const cues = ["send", "reveal", "vote", "approved", "rejected", "mission", "crest", "dim",
    "tie", "revote", "aim", "duel", "rescue", "done"];
  assert.equal(new Set(cues.map(cue => signature("avalon", cue))).size, cues.length);
  const worlds = ["lobby", "avalon", "undercover", "cipher"];
  assert.equal(new Set(worlds.map(world => signature(world, "select"))).size, worlds.length);
  assert.equal(signature("__proto__", "select"), signature("lobby", "select"));
});

test("未知事件静默，不分配音源", () => {
  const ctx = context();
  for (const key of [null, undefined, "unknown", "constructor", "__proto__"])
    assert.equal(renderCue(ctx, {}, "lobby", key), 0);
  assert.equal(ctx.sources.length, 0);
  assert.equal(ctx.buffers, 0);
});
