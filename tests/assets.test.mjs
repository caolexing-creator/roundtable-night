import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { slices, sampleRate, avalonSlices } from "../audio/slices.js";
import { cueNames } from "../audio/effects.js";

const read = file => readFile(new URL("../" + file, import.meta.url));

test("大厅和三种邀请页都使用同一版本的声音入口和同源资源", async () => {
  const entries = new Set();
  for (const name of ["index", "invite-avalon", "invite-undercover", "invite-cipher"]) {
    const html = (await read(name + ".html")).toString();
    assert.match(html, /connect-src [^;]*'self'/);
    assert.ok(html.includes('href="./audio/mix.css"'));
    entries.add(html.match(/src="\.\/(night-[a-f0-9]+\.js)"/)[1]);
  }
  assert.equal(entries.size, 1);
  const [entry] = entries;
  const script = await read(entry);
  assert.equal(entry, "night-" + createHash("sha256").update(script).digest("hex").slice(0, 14) + ".js");
  assert.ok(script.includes("./audio/table.js?v=2"));
  for (const track of ["lobby", "avalon", "undercover", "cipher", "pulse", "avalon-pulse"]) {
    const file = await read("audio/music/" + track + ".mp3");
    assert.ok(file.length > 10_000);
    assert.ok(file.toString("ascii", 0, 3) === "ID3" || file[0] === 255);
  }
});

test("无损音效表与备用 WAV 的采样率、帧数和原始 PCM 摘要一致", async () => {
  const [flac, wav] = await Promise.all([read("audio/table.flac"), read("audio/table.wav")]);
  // FLAC 的首个块是 STREAMINFO，记录采样参数及未压缩 PCM 的 MD5。
  assert.equal(flac.toString("ascii", 0, 4), "fLaC");
  assert.equal(flac[4] & 0x7f, 0);
  assert.equal(flac.readUIntBE(5, 3), 34);
  const info = flac.readUInt32BE(18);
  assert.equal(info >>> 12, sampleRate);
  assert.equal(1 + ((info >>> 9) & 7), wav.readUInt16LE(22));
  assert.equal(1 + ((info >>> 4) & 31), wav.readUInt16LE(34));
  assert.equal((info & 15) * 2 ** 32 + flac.readUInt32BE(22), (wav.length - 44) / 2);
  assert.deepEqual(flac.subarray(26, 42), createHash("md5").update(wav.subarray(44)).digest());
  assert.ok(flac.length < wav.length);
});

test("每个音效都能播放独立的 Sound 片段和对应的备用声，首尾无越界", async () => {
  const wav = await read("audio/table.wav");
  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.toString("ascii", 36, 40), "data");
  assert.equal(wav.readUInt16LE(20), 1);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), sampleRate);
  assert.equal(wav.readUInt16LE(34), 16);
  assert.deepEqual(new Set(Object.keys(slices)), new Set(cueNames));
  const court = [
    "tap", "select", "cancel", "open", "close", "reveal", "send", "message", "error",
    "join", "ready", "start", "done", "phase", "team", "speech", "yourTurn", "vote",
    "approved", "rejected", "mission", "crest", "dim", "assassination",
  ];
  assert.deepEqual(new Set(Object.keys(avalonSlices)), new Set(court));
  let end = 0;
  for (const [name, [start, count]] of [...Object.entries(slices), ...Object.entries(avalonSlices)]) {
    assert.ok(Object.hasOwn(slices, name));
    assert.ok(start >= end + 0.04 * sampleRate, name);
    end = start + count;
    assert.ok(44 + end * 2 <= wav.length);
    const at = i => Math.abs(wav.readInt16LE(44 + 2 * i));
    assert.equal(at(start), 0);
    assert.equal(at(end - 1), 0);
    let peak = 0, onset = Infinity;
    for (let i = start; i < end; i++) {
      peak = Math.max(peak, at(i));
      if (at(i) > 100) onset = Math.min(onset, (i - start) / sampleRate);
    }
    assert.ok(peak > 900 && peak < 8200, name);
    assert.ok(onset < (name === "thunder" ? 0.3 : 0.04), name);
  }
});
