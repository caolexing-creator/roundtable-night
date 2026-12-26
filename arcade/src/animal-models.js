// 圆桌密令 • 10 original suits and heads, no base, hinged boots
var dt = 2 * Math.PI,
  Qe = 1,
  B = 2,
  vo = 3,
  Jt = 4,
  Xl = 5,
  jl = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  qM = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  md = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
  gd = (e) => {
    let t = Math.hypot(...e);
    return t < 1e-7 ? null : e.map((i) => i / t);
  },
  l0 = (e) => [0, 1, 2].map((t) => e.reduce((i, r) => i + r[t], 0) / e.length),
  c0 = (e, t, i, r, n, a) =>
    Array.from({ length: n }, (s, o) => {
      let l = (o * dt) / n + a;
      return [e + Math.cos(l) * r, t, i + Math.sin(l) * r];
    }),
  ql = (e, t, i, r, n) => [
    [e - r / 2, t, i - n / 2],
    [e + r / 2, t, i - n / 2],
    [e + r / 2, t, i + n / 2],
    [e - r / 2, t, i + n / 2],
  ],
  XM = (e) => [(e >> 16) & 255, (e >> 8) & 255, e & 255];
function On(e) {
  let t = e >>> 0;
  return () => ((t = (Math.imul(1664525, t) + 1013904223) >>> 0), t / 4294967296);
}
function ls(e, t) {
  let i = [],
    r = [],
    n = [],
    a = [],
    s = [0, 0, 0, 0],
    o = null,
    l = ([b, w, E]) => {
      let [S, T, C, R] = s,
        A = Math.cos(R),
        L = Math.sin(R);
      return [S + b * A - E * L, T + w, C + b * L + E * A];
    },
    c = (b, w, E, S, T) => {
      let C = s;
      ((s = [...l([b, w, E]), S + C[3]]), T(), (s = C));
    };
  function h(b, w, E, S, T) {
    let C = o;
    ((o = [...l([w, E, S]), b]), T(), (o = C));
  }
  function d(b, w, E = 0, S = null) {
    let T = b.map(l),
      C = l0(T),
      R = gd(md(jl(T[1], T[0]), jl(T[2], T[0])));
    R &&
      (S && qM(R, jl(C, l(S))) < 0 && (T.reverse(), (R = R.map((A) => -A))),
      i.push({ vertices: T, normal: R, center: C, rgb: XM(w), material: E, double: !S, bone: o }));
  }
  function p(b, w, E, S = 0, T = E) {
    let C = l0(b.concat(w)),
      R = b.length;
    (R > 2 && d(b, E, S, C), w.length > 2 && d(w, T, S, C));
    for (let A = 0; A < R; A++) {
      let L = (A + 1) % R,
        D = w.length === 1 ? [b[A], b[L], w[0]] : [b[A], b[L], w[L], w[A]];
      d(D, E, S, C);
    }
  }
  function x(b, w, E, S, T, C, R, A = 0, L = R) {
    p(ql(b, w, E, S, C), ql(b, w + T, E, S, C), R, A, L);
  }
  function v(b, w, E, S, T, C, R, A, L, D = 0) {
    p(ql(b, w, E, S, C), R && A ? ql(b, w + T, E, R, A) : [[b, w + T, E]], L, D);
  }
  function m(b, w, E, S, T, C, R = 12, A = S, L = 0, D = C, k = 0) {
    p(c0(b, w, E, S, R, k), A > 0 ? c0(b, w + T, E, A, R, k) : [[b, w + T, E]], C, L, D);
  }
  function g(b, w, E, S, T = 5, C = 0) {
    let R = gd(jl(w, b));
    if (!R) return;
    let A = gd(md(R, Math.abs(R[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0])),
      L = md(R, A),
      D = [b, w].map((k) =>
        Array.from({ length: T }, (O, I) => {
          let F = (I * dt) / T;
          return k.map((V, G) => V + E * (Math.cos(F) * A[G] + Math.sin(F) * L[G]));
        }),
      );
    p(D[0], D[1], S, C);
  }
  function u(b, w, E, S, T, C, R = Qe) {
    d(
      [
        [b - S / 2, w, E],
        [b + S / 2, w, E],
        [b + S / 2, w + T, E],
        [b - S / 2, w + T, E],
      ],
      C,
      R,
    );
  }
  function y(b, w, E, S, T, C = 0.7) {
    r.push({ at: l([b, w, E]), r: S, color: T, strength: C });
  }
  function f(b, w, E, S, T) {
    n.push({ at: l([b, w, E]), length: S, color: T });
  }
  function _(b, w, E, S, T = {}) {
    a.push({ type: b, at: l([w, E, S]), ...T });
  }
  function M(b, w, E, S, T, C, R = la) {
    let A = Math.cos(T + s[3]),
      L = Math.sin(T + s[3]),
      D = l([w, E, S]),
      k = ([I, F, V]) => [I * A - V * L, F, I * L + V * A],
      O = (I) => k(I).map((F, V) => D[V] + C * F);
    for (let I of b.faces) {
      let F = I.vertices.map((G) => O(os(G, I.bone, R))),
        V = k(os(I.normal, I.bone, R, !0));
      i.push({ ...I, vertices: F, normal: V, center: O(os(I.center, I.bone, R)), bone: null });
    }
    for (let I of b.glows) r.push({ ...I, at: O(I.at), r: I.r * C });
    for (let I of b.flags) n.push({ ...I, at: O(I.at), length: I.length * C });
  }
  return (
    t({
      at: c,
      joint: h,
      place: M,
      face: d,
      loft: p,
      drum: m,
      box: x,
      roof: v,
      beam: g,
      pane: u,
      glow: y,
      flag: f,
      accent: _,
    }),
    { id: e, faces: i, glows: r, flags: n, accents: a }
  );
}
var bt = 14654531,
  Fr = 16771244,
  vi = 16773584,
  zr = 10444845,
  Tt = 1052700,
  Kl = 2104880,
  cs = 4014675,
  Or = 11978975,
  Jl = 8579041,
  yt = [-1, 1];
function ca(e) {
  let { box: t, loft: i, beam: r, face: n, drum: a, joint: s } = e,
    o = (m, g, u, y, f, _, M, b = 0, w = M) => t(m, g - f / 2, u, y, f, _, M, b, w);
  function l(m, g, u, y, f, _) {
    let M = y / 2,
      b = f / 2,
      w = Math.min(M, b, _);
    return [
      [m - M + w, g, u - b],
      [m + M - w, g, u - b],
      [m + M, g, u - b + w],
      [m + M, g, u + b - w],
      [m + M - w, g, u + b],
      [m - M + w, g, u + b],
      [m - M, g, u + b - w],
      [m - M, g, u - b + w],
    ];
  }
  function c(m, g, u, y, f, _, M, b = 0, w = 8, E = M) {
    i(l(m, g - f / 2, u, y, _, w), l(m, g + f / 2, u, y, _, w), M, b, E);
  }
  function h(m, g, u, y, f = 0) {
    i(
      m.map(([_, M]) => [_, M, g - u / 2]),
      m.map(([_, M]) => [_, M, g + u / 2]),
      y,
      f,
    );
  }
  function d(m, g, u, y, f, _ = vi) {
    let M = [
      [m - y, g, u],
      [m, g + y * 1.25, u],
      [m + y, g, u],
      [m, g - y * 1.25, u],
    ];
    for (let b = 0; b < 4; b++)
      n([M[b], M[(b + 1) % 4], [m, g, u + y * 0.65]], b === 0 ? _ : f, b === 0 ? Qe : B);
  }
  function p(m, g, u, y, f, _, M = 14) {
    let b = (w) => [m + Math.cos((w * dt) / M) * y, g + Math.sin((w * dt) / M) * y, u];
    for (let w = 0; w < M; w++) r(b(w), b(w + 1), f, _, 4, B);
  }
  function v({ cloth: m, trim: g, lining: u, hand: y, accent: f = bt, shoes: _ = 3481642 }) {
    for (let M of yt) {
      let b = 24 * M;
      s(M < 0 ? 4 : 5, b, -20, 0, () => {
        o(b, -31, 0, 33, 36, 37, u);
        s(M < 0 ? 6 : 7, b, -47, 0, () => {
          (o(b, -57, 0, 33, 25, 38, u),
            o(b + M * 17, -47, 0, 5, 11, 11, f, B),
            c(b, -70, 6, 40, 30, 58, _),
            c(b, -84, 6, 42, 6, 60, Tt),
            o(b, -56, 1, 39, 9, 48, g),
            o(b, -55, 26, 9, 7, 3, f, B));
        });
      });
      let w = 65 * M;
      s(M < 0 ? 2 : 3, w, 66, 0, () => {
        (c(w, 33, 0, 34, 77, 46, m),
          c(w, 68, 0, 40, 24, 51, m),
          o(w, 5, 2, 36, 13, 48, u),
          o(w, 10, 2, 37, 5, 49, f, B),
          o(w, -11, 5, 31, 24, 36, y),
          o(w - 11 * M, -8, 24, 12, 14, 11, y));
      });
    }
    (c(0, 29, 0, 96, 111, 61, m),
      c(0, -15, 0, 102, 22, 65, u),
      c(0, -24, 0, 103, 5, 66, g),
      o(0, 20, 32, 27, 81, 6, u),
      o(0, 83, 1, 83, 20, 59, g));
    for (let M of yt) {
      (o(M * 32, 27, 33, 27, 98, 9, m), o(M * 42, 8, 34, 10, 33, 7, u));
      for (let b = 0; b < 3; b++) o(M * 24, 3 + b * 17, 40, 5, 5, 4, f, B);
      o(M * 27, 31, -31, 5, 98, 5, u);
    }
    (o(0, 4, -35, 70, 11, 8, u), o(0, 4, -40, 19, 15, 5, f, B), o(0, 4, -43, 10, 7, 5, Tt));
  }
  return { b: o, step: c, panel: h, gem: d, hoop: p, suit: v };
}
var xd = [
    [16743990, 9911334, 16770749, 1398615, 2525561, 16768432, 9367211],
    [2697022, 1381665, 7365504, 4272470, 8665429, 10363961, 16701011],
    [16775143, 12363662, 16776172, 2377601, 4285856, 16774872, 7684375],
    [8029331, 3751505, 14866629, 7877942, 11422020, 3221818, 16763216],
    [16771288, 12484989, 16774875, 9908550, 13060955, 16764300, 9450569],
    [2304063, 1250853, 4671588, 3228792, 4745112, 9404510, 11790079],
    [11361072, 7026984, 15314030, 3686965, 5857349, 10360886, 16757836],
    [9994611, 3550005, 16769465, 5386298, 8671317, 2365220, 8768447],
    [15330288, 2434611, 16775148, 1597012, 2257260, 16772543, 8572401],
    [16758599, 9911577, 16770732, 2253412, 2850944, 15704894, 13336897],
  ],
  f0 = [
    "赤耳白颊，孔雀绿外套搭象牙色领巾。",
    "琥珀眼、金单片镜与暗红领结。",
    "心形白面，蓝金披肩上扣着苍蓝宝石。",
    "灰白鬓毛与深色高领。",
    "粉耳长长，石榴红绒装配金别针。",
    "黑羽长喙，外套一抹靛蓝。",
    "圆耳棕毛，酒红领结。",
    "眼周有深色斑纹，尾巴上有横纹。",
    "黑色额纹、冰蓝眼，墨绿燕尾服。",
    "鬃毛一层叠一层，围着金色领巾。",
  ];
function p0(e, t) {
  let [i, r, n, a, s, o, l] = xd[t],
    { b: c, step: h, gem: d, suit: p, panel: x, hoop: v } = ca(e),
    m = t === 0,
    g = t === 1,
    u = t === 2,
    y = t === 3,
    f = t === 4,
    _ = t === 5,
    M = t === 6,
    b = t === 7,
    w = t === 8,
    E = t === 9,
    S = y || _ ? Or : bt;
  p({ cloth: a, trim: s, lining: 2367799, hand: i, accent: S });
  for (let T of yt)
    if (
      (x(
        [
          [T * 17, 19],
          [T * 54, 76],
          [T * 28, 92],
          [T * 11, 64],
        ],
        41,
        12,
        s,
      ),
      e.beam([T * 16, 20, 48], [T * 50, 75, 48], 2.5, S, 4, B),
      h(T * 42, 58, -27, 33, 40, 35, s),
      u || _)
    )
      for (let C = 0; C < 4; C++) h(T * (29 + 5 * C), 44 - C * 23, -42 - C * 4, 44, 39, 17, C % 2 ? a : s);
  if (M || g) {
    c(0, 37, 41, 24, 72, 7, vi);
    for (let T of yt)
      x(
        [
          [T * 4, 59],
          [T * 29, 76],
          [T * 31, 44],
        ],
        54,
        12,
        o,
      );
    c(0, 60, 57, 19, 19, 14, 11680316);
  } else if (y) {
    for (let T = 0; T < 3; T++) h(0, 65 + 9 * T, 0, 106 + T * 4, 10, 93, T % 2 ? 4734280 : o);
    for (let T = 0; T < 5; T++) c(-17, 57 - T * 14, 44, 24, 13, 12, T % 2 ? o : 6902362);
  } else {
    for (let T = 0; T < 4; T++) h(T % 2 ? 4 : 0, 71 - T * 13, 45, 57 - T * 10, 15, 13, o);
    d(0, 65, 54, 11, u ? 1465026 : S);
  }
  if (!u && !_ && !M) {
    let T = f ? 2 : m || b || g ? 6 : 4;
    for (let C = 0; C < T; C++) {
      let R = m || f ? 33 : g ? 17 : 23,
        A = b && C % 2 ? r : i;
      (m && C >= 4 && (A = n),
        w && C % 2 && (A = Tt),
        c(19 + C * 10, -28 + C * 8, -36 - C * 9, R, R + 6, R, A));
    }
  }
  e.joint(1, 0, 98, 0, () => {
    let T = f ? -7 : 0;
    h(0, 157 + T, 0, 150, 130, 126, i, 0, 14);
    for (let C of yt) c(C * 35, 141 + T, -61, 41, 43, 13, i);
    if ((h(0, 217 + T, -3, 126, 18, 108, i), f))
      for (let C of yt)
        (c(C * 37, 239, -9, 34, 71, 37, i),
          c(C * 38, 273, -9, 23, 13, 28, i),
          c(C * 37, 241, 12, 17, 51, 7, 14979979),
          c(C * 37, 263, 14, 10, 11, 5, 16762535));
    else if (m || g || y)
      for (let C of yt) {
        for (let R = 0; R < 4; R++)
          c(C * (50 + 5 * R), 219 + R * 16, 0, 52 - R * 12, 19, 46 - R * 6, R === 3 ? (m ? Tt : r) : i);
        (c(C * 55, 233, 24, 22, 22, 8, g ? 12546938 : 14054480),
          c(C * 62, 246, 20, 11, 15, 7, 16034945),
          c(C * 69, 147, 38, 24, 29, 48, n),
          c(C * 74, 134, 27, 20, 17, 43, n));
      }
    else if (!u && !_)
      for (let C of yt)
        (h(C * 56, 220, 0, 45, 41, 41, w ? Tt : r),
          c(C * 56, 225, 19, 29, 25, 9, i),
          c(C * 56, 225, 26, 16, 16, 6, M ? 4334641 : 14385787));
    if (E) {
      for (let C of yt) {
        for (let R = 0; R < 6; R++) {
          let A = R === 0 || R === 5 ? 66 : R === 3 ? 91 : 81;
          (h(C * A, 99 + R * 26, -4, 34 - R * 0.4, 44, 125 + R, R % 2 ? 11290909 : 13395494),
            c(C * (A - 5), 105 + R * 26, 61 + R * 0.6, 29 - R * 0.4, 33, 26, R % 2 ? 16623154 : 14843171));
        }
        (h(C * 34, 238, -3, 71, 32, 117, 14711590), c(C * 33, 248, 44, 63, 20, 47, 16229423));
      }
      (c(0, 245, 15, 51, 47, 95, 15239214), c(0, 231, 60, 38, 27, 27, 16759105));
    }
    if (u) {
      for (let C of yt) {
        for (let R = 0; R < 4; R++)
          (c(C * (38 - 6 * R), 176 - R * 22, 64, 73 - R * 11, 29, 16, R % 2 ? vi : n),
            c(C * (68 - 11 * R), 170 - R * 22, 70, 11, 27, 17, 15257514));
        h(C * 38, 195, 63, 59, 22, 29, n);
        for (let R = 0; R < 4; R++) c(C * (14 + R * 11), 201 - R * 4, 82, 12, 8, 5, 14335114);
        (c(C * 37, 161, 76, 46, 44, 13, r),
          c(C * 37, 159, 83, 38, 36, 10, Tt),
          c(C * 33, 165, 90, 10, 12, 4, vi, Qe));
        for (let R = 0; R < 3; R++)
          c(C * (76 - R), 184 - R * 26, -7 - R * 4, 18, 37, 57 - R * 3, R % 2 ? n : 15586219);
      }
      (c(0, 126, 84, 19, 38, 31, bt), c(0, 108, 95, 11, 19, 22, zr));
      return;
    }
    if (_) {
      for (let C of yt)
        for (let R = 0; R < 4; R++)
          (c(C * (57 + R * 5), 198 - R * 24, -20, 35, 34, 80, R % 2 ? 3555681 : i),
            c(C * (44 - R * 7), 221 + R * 7, -46 - R * 13, 24, 19, 35, R % 2 ? cs : i));
      (c(0, 128, 82, 70, 31, 63, Tt),
        c(0, 139, 99, 49, 24, 66, 3356743),
        c(0, 128, 128, 29, 20, 35, 2564913),
        c(0, 120, 140, 18, 19, 20, Tt),
        c(0, 152, 111, 16, 5, 44, 5726852));
      for (let C of yt) for (let R = 0; R < 3; R++) c(C * (24 + R * 16), 182 + 4 * R, 64, 22, 7, 9, 4806265);
    }
    for (let C of yt) {
      if (!_) {
        if (
          ((m || y || g || b || w) &&
            (c(C * 41, 133, 62, 54, 19, 15, n),
            c(C * 55, 145, 62, 29, 19, 12, n),
            c(C * 29, 118, 65, 48, 28, 20, n)),
          (m || y) &&
            (c(C * 47, 199, 63, 44, 9, 9, n),
            c(C * 34, 187, 65, 32, 8, 9, r),
            c(C * 64, 177, 33, 25, 12, 76, r)),
          b &&
            (c(C * 41, 167, 71, 64, 39, 16, r),
            c(C * 48, 154, 76, 48, 18, 12, r),
            c(C * 51, 193, 64, 42, 9, 13, n),
            c(C * 64, 144, 47, 35, 26, 49, r),
            c(C * 49, 122, 61, 18, 13, 9, n)),
          w)
        ) {
          (c(C * 19, 213, 55, 15, 23, 27, Tt), c(C * 34, 196, 62, 23, 7, 11, r));
          for (let L = 0; L < 3; L++) c(C * (61 + L * 3), 185 - L * 21, 36, 30, 9, 71, r);
          c(C * 19, 122, 93, 14, 6, 7, Tt);
        }
        if (
          (f && c(C * 47, 138, 65, 27, 9, 6, 16034966),
          (g || M || E) && c(C * 36, 190, 64, 26, 6, 7, g ? 6706032 : r),
          E)
        )
          for (let L = 0; L < 3; L++) c(C * (48 + L * 5), 125 + L * 26, 66, 11, 11, 12, 16233289);
        if (m || y || b || g || M)
          for (let L = 0; L < 3; L++)
            c(C * (74 + L), 168 - L * 20, -16 + L * 5, 8, 12, 34 - L * 6, L === 0 ? r : n);
      }
      let R = b ? 82 : 66,
        A = 165 + (f ? -4 : 0);
      (c(C * 34, A, R, 23, 27, 8, Tt),
        c(C * 34, A - 3, R + 5, 15, 16, 5, l, B),
        c(C * 34, A, R + 8, 7, 15, 4, Tt),
        c(C * 30, A + 7, R + 11, 7, 7, 4, vi, Qe));
    }
    if (!_) {
      let C = m || y ? 56 : f ? 22 : 33;
      h(0, 117, 69, 57, 29, 34, n);
      for (let R of yt) c(R * 14, 132, 69 + C * 0.36, 30, 27, C, n);
      if (
        (c(0, 145, 69 + C * 0.83, 27, 15, 14, f ? 13260903 : Tt),
        c(0, 138, 69 + C * 0.88, 14, 9, 10, f ? 12740463 : Tt),
        w || g || f)
      )
        for (let R of yt)
          for (let A = 0; A < 2; A++)
            e.beam([R * 27, 129 + A * 7, 89], [R * 76, 124 + A * 16, 83], 1.4, g ? Fr : 8481385, 4);
      (f && c(0, 113, 86, 15, 12, 11, vi),
        w && c(0, 214, 62, 8, 38, 13, Tt),
        g &&
          (v(35, 163, 83, 26, 3, bt, 12),
          e.beam([61, 161, 84], [73, 186, 51], 3, bt, 4, B),
          e.beam([57, 143, 85], [72, 85, 59], 1.7, bt, 4, B),
          d(72, 94, 60, 6, Fr)));
    }
  });
}
export const makeAnimal = (index) => ls("guest" + index, (builder) => p0(builder, index)).faces;
