// Small, readable silhouettes on the owner's native three piers.
// Coordinates are the original miniature modeller's units, +Y up, +Z toward the pier.
export function towerClock({ box, beam, glow }) {
  const dial = 0x162944,
    gold = 0xd0802c,
    ivory = 0xffef9a
  const x = -7,
    y = 146
  // A winding cog on the keep, showing ten to two.
  for (let k = -4; k <= 4; k++) {
    const l = Math.floor(Math.sqrt(4.45 ** 2 - k * k))
    box(x, y + k * 7 - 3.5, 4, (l * 2 + 1) * 7, 7.1, 14, gold, 2)
    box(x, y + k * 6 - 3, 11, (l * 2 + 1) * 6, 6.1, 4, dial)
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      s = Math.sin(a),
      c = Math.cos(a)
    box(x + s * 32, y + c * 32 - 4, 6, 8, 8, 12, 0xf6b944, 2)
    box(x + s * 22, y + c * 22 - 2, 14, 3.9, 4, 3, ivory, 1)
  }
  beam([x - 10, y + 9, 16], [x, y, 16], 2.4, ivory, 5, 1)
  beam([x, y, 16], [x + 14, y + 11, 16], 2.1, ivory, 5, 1)
  box(x, y - 2.7, 17, 5.4, 5.4, 3, 0xff9446, 1)
  glow(x, y, 18, 52, 0xffcb76, 0.33)
}
export function wakeIsland({ box, beam, glow }) {
  // A block crescent, crowned bier and two lamp poles over the little bridge.
  const mint = 0xa7ffe5,
    brass = 0xefba66,
    ink = 0x223044
  for (let k = -5; k <= 5; k++) {
    let y = k * 6,
      left = -Math.sqrt(33 ** 2 - y * y),
      right = Math.min(-left, 13 - Math.sqrt(Math.max(0, 30 ** 2 - (y - 6) ** 2)))
    if (right > left) box(8 + (right + left) / 2, 210 + y, -42, right - left + 0.7, 6.1, 9, mint, 1)
  }
  glow(5, 210, -40, 72, 0x7effe2, 0.69)
  for (let k of [-1, 1]) {
    const x = 47 * k
    box(x, 31, 76, 4, 42, 4, brass, 2)
    box(x, 70, 76, 13, 16, 13, mint, 1)
    box(x, 86, 76, 18, 4, 16, brass, 2)
    box(x, 90, 76, 5, 5, 5, ink)
    glow(x, 79, 76, 29, 0x7bfff4, 0.85)
    beam([-40, 52, 76 + k * 12], [40, 52, 76 + k * 12], 2, brass, 5, 2)
  }
  box(0, 52, 76, 50, 14, 19, ink)
  box(0, 66, 76, 55, 5, 22, brass, 2)
  box(0, 71, 76, 42, 6, 16, 0x9e6044)
  for (const x of [-14, 0, 14]) box(x, 52, 76, 4, 22, 21, brass, 2)
}
