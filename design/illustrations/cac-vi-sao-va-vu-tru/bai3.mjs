// SK-103 (designer 03/12, lượt 6): hình giấy cắt bài 3 "Chòm sao" (content/scientist/cac-vi-sao-va-vu-tru/03-chom-sao.md,
// brief "[hình vẽ]"). Chòm Lạp Hộ: mẫu bảy chấm chung (kit14 orion); thí nghiệm "Chòm sao bằng cốc".
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai3.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, SC, SP, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, orbitBand, sunDisc, tornBand, nightHalf, ghost, fades, starDisc, starDot, skyDots, roundWin, orion, run,
} from "./kit14.mjs";

const L = "chom-sao";

// ---------------------------------------------------------------------------
// Nhóm sao khác: gáo Bắc Đẩu (q4) và nhóm "móc câu" (kiểu Thiên Yết, mặt kia của năm).
const DIPPER = [[0, 0], [0.05, 0.45], [0.62, 0.55], [0.68, 0.18], [1.12, 0.08], [1.55, 0.02], [2.05, 0.28]];
const HOOK = [[0, 0], [0.12, 0.32], [0.16, 0.66], [0.08, 1.0], [0.3, 1.26], [0.62, 1.3], [0.82, 1.1], [0.76, 0.86]];
function group(pts, x, y, s, { size = 9, col = "white", rot = 0 } = {}) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  const a = (rot * Math.PI) / 180;
  return pts.map(([px, py], i) => {
    const dx = (px - cx) * s, dy = (py - cy) * s;
    return starDot(x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a), size * (i % 3 === 0 ? 1.15 : 0.9), i === 0 && pts === HOOK ? "orange" : col);
  }).join("");
}
const hourglass = (x, y, s, o = {}) => orion(x, y, s, { size: 9, ...o });

/** Dãy đồi tối ở đáy (chung cho mọi cảnh trời của bài). */
function hills(W, H, y, { c1 = "#111827", c2 = "#0A0F18", seed = 61 } = {}) {
  const ridge = (yy, amp, sd, col) => {
    const rand = rng(sd);
    let d = `M-10 ${H + 10} L-10 ${r2(yy)}`;
    let x = -10;
    while (x < W + 10) {
      const nx = x + W * (0.22 + rand() * 0.16);
      d += ` Q${r2((x + nx) / 2)} ${r2(yy - amp * (0.5 + rand()))} ${r2(nx)} ${r2(yy + (rand() - 0.5) * amp * 0.4)}`;
      x = nx;
    }
    return P(d + ` L${W + 10} ${H + 10} Z`, col);
  };
  return gD(ridge(y, H * 0.05, seed, c1), "paperFlat") + gD(ridge(y + H * 0.05, H * 0.04, seed + 3, c2));
}

/** Trời theo giờ: dải giấy ngang chồng (không gradient). glow = "right" | "left" | null. */
const SKIES = {
  night: { bands: [SP.space, "#1E2A40", "#222F47"], glow: null },
  dusk: { bands: ["#26334F", "#3A4766", "#5B5E7E", "#8E7184"], glow: "#E8A06A" },
  dawn: { bands: ["#3C4B6E", "#5C6A8C", "#8C93AE", "#C9A6B0"], glow: "#E9B6B4" },
  day: { bands: ["#9EC5DC", "#AFCFE2", "#C1DAE8"], glow: null },
};
function sky(W, H, kind, side = "right", { x0 = 0, y0 = 0, w = W, h = H } = {}) {
  const S = SKIES[kind];
  let s = rect(x0 - 2, y0 - 2, w + 4, h + 4, S.bands[0]);
  const n = S.bands.length;
  for (let i = 1; i < n; i++) s += gD(rect(x0 - 10, y0 + h * (0.35 + (i - 1) * (0.5 / n)), w + 20, h, S.bands[i]), "paperCut");
  if (S.glow) {
    const gx = side === "right" ? x0 + w * 0.9 : x0 + w * 0.1;
    s += gD(ell(gx, y0 + h * 0.82, w * 0.42, h * 0.26, S.glow, ' opacity="0.55"'), "paperCut") + gD(ell(gx, y0 + h * 0.86, w * 0.24, h * 0.14, mix(S.glow, "#FFFFFF", 0.25), ' opacity="0.6"'), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Đoạn 3 (3:2, hai phần): trái là Lạp Hộ nhìn từ Trái Đất (dải nối mảnh), phải là nhìn ngang, bảy sao ở các khoảng cách
// rất khác nhau (theo khoảng cách thật tương đối, năm ánh sáng [CẦN KIỂM]), Trái Đất nhỏ ở mép trái.
const DIST = { betelgeuse: 550, bellatrix: 250, mintaka: 1200, alnilam: 2000, alnitak: 1260, saiph: 650, rigel: 860 };
function readP3() {
  const { W, H } = R32;
  const m = 22, gap = 18, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let s = shadow.replace("<filter", "<defs><filter").replace("</filter>", "</filter></defs>");
  const x1 = m, x2 = m + pw + gap;
  s += `<rect x="${x1}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${SP.space}" filter="url(#sh)"/>`;
  s += `<rect x="${r2(x2)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${SP.space}" filter="url(#sh)"/>`;
  s += skyDots(pw, ph, { n: 10, seed: 62, big: 0, avoid: [[pw / 2, ph / 2, 210]] }).replace("<g ", `<g transform="translate(${x1} ${m})" `);
  s += orion(x1 + pw / 2, m + ph / 2, 175, { size: 11, lines: true, lineOp: 0.4 });
  // nhìn ngang
  const ex = x2 + 46, ey = m + ph / 2;
  s += earth({ cx: ex, cy: ey, R: 26, night: false });
  const O = { betelgeuse: -0.74, bellatrix: -0.63, mintaka: 0.03, alnilam: 0.12, alnitak: 0.19, saiph: 0.97, rigel: 0.82 };
  const cols = { betelgeuse: "red", rigel: "white", bellatrix: "blue", mintaka: "blue", alnilam: "blue", alnitak: "blue", saiph: "blue" };
  for (const id of Object.keys(DIST)) {
    const x = ex + 50 + (DIST[id] / 2000) * (pw - 120);
    const y = ey + O[id] * 0.3 * (x - ex);
    s += starDot(x, y, id === "betelgeuse" || id === "rigel" ? 13 : 10, cols[id]);
  }
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
// Đoạn 4 (3:2): nhìn từ trên, Mặt Trời giữa, quỹ đạo kem, hai Trái Đất đối diện, nửa đêm hướng ra hai nhóm sao ở mép.
function readP4() {
  const { W, H } = R32;
  const cx = 512, cy = 342, r = 250;
  let s = skyDots(W, H, { n: 12, seed: 63, big: 2, avoid: [[cx, cy, 300], [70, cy, 120], [955, cy, 120]] });
  s += orbitBand({ cx, cy, r, w: 9, opacity: 0.5 }) + sunDisc({ cx, cy, r: 62, rays: 12 });
  s += earth({ cx: cx - r, cy, R: 36, sunDeg: 0 }) + earth({ cx: cx + r, cy, R: 36, sunDeg: 180 });
  s += hourglass(78, cy, 105, { size: 7 }) + group(HOOK, 950, cy, 110, { size: 7 });
  return doc(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn, cùng đồi).
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const box = { x0: cx - r, y0: cy - r, w: 2 * r, h: 2 * r };
    let s = sky(W, H, kind === "west" ? "dusk" : "night", "right", box);
    s += skyDots(W, H, { n: 10, seed: 64, big: 1, avoid: [[cx, cy - 30, 170]], margin: cx - r });
    const hy = cy + r * 0.52;
    if (kind === "west") {
      const op = fades(3, 0.3);
      [[cx - 40, cy - 150], [cx + 50, cy - 40], [cx + 130, hy - 30]].forEach(([x, y], i) => (s += ghost(starDisc(x, y, 30, "yellow", { halo: 1.7 }), op[i])));
    } else if (kind === "stay") {
      s += starDisc(cx, cy - 50, 34, "yellow", { halo: 1.9 });
    } else {
      const op = fades(3, 0.3);
      [18, 30, 46].forEach((rr, i) => (s += ghost(starDisc(cx, cy - 50, rr, "yellow", { halo: 1.4 + i * 0.25 }), op[i])));
    }
    return s + hills(W, H, hy, { seed: 65 });
  });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi (vuông, cùng dãy đồi, cùng bảy chấm sao): trời và chỗ chòm sao khác nhau.
function card(kind) {
  const { W, H } = SQ;
  const hy = 800;
  let s = "";
  if (kind === "high") s += sky(W, H, "night") + skyDots(W, H, { n: 18, seed: 66, big: 2, avoid: [[512, 330, 330]] }) + hourglass(512, 330, 290, { size: 19 });
  else if (kind === "west") s += sky(W, H, "dusk", "right") + skyDots(W, H, { n: 10, seed: 67, big: 1, avoid: [[720, 560, 300]] }) + hourglass(720, 560, 240, { rot: 32, size: 19 });
  else if (kind === "hidden") {
    s += sky(W, H, "day");
    s += gD(cD(512, 380, 230, T.vang_hoe_light, ' opacity="0.35"'), "paperCut") + sunDisc({ cx: 512, cy: 380, r: 110, rays: 14 });
  } else if (kind === "dawn") s += sky(W, H, "dawn", "left") + skyDots(W, H, { n: 8, seed: 68, big: 0, avoid: [[300, 560, 300]], colours: ["white"] }) + hourglass(300, 560, 240, { rot: -32, op: 0.75, size: 19 });
  else if (kind === "east") s += sky(W, H, "night") + skyDots(W, H, { n: 18, seed: 69, big: 2, avoid: [[300, 560, 300]] }) + hourglass(300, 560, 240, { rot: -32, size: 19 });
  s += hills(W, H, hy, { seed: 70 });
  return doc(W, H, s, { seed: 6 });
}
function playBg() {
  const { W, H } = B56;
  const cx = W / 2, cy = H / 2;
  let s = skyDots(W, H, { n: 24, seed: 71, big: 0, avoid: [[cx, cy, 120]], rMax: 3 }).replace("<g ", '<g opacity="0.5" ');
  s += orbitBand({ cx, cy, r: 300, w: 9, opacity: 0.22 }) + sunDisc({ cx, cy, r: 44, rays: 10 });
  return doc(W, H, s, { seed: 7 });
}

// ---------------------------------------------------------------------------
// Thí nghiệm: cốc trắng úp có sao giấy dán băng dính.
function star5(x, y, r, fill, rot = -90) {
  const pts = [];
  for (let i = 0; i < 10; i++) pts.push(at(x, y, i % 2 ? r * 0.45 : r, rot + i * 36));
  return pD(poly(pts), fill);
}
const CRAYON = { yellow: "#F2C230", red: SC.red.face, blue: "#6F9CC9", orange: SC.orange.face, white: "#F6F1E4" };
function cup(x, baseY, h, { col = "yellow", dim = 0 } = {}) {
  const tint = (c) => (dim ? mix(c, "#1A2234", dim) : c);
  const w1 = h * 0.86, w0 = h * 0.62;
  let s = gD(ell(x, baseY, w1 * 0.62, h * 0.07, tint("#9C6C42"), ' opacity="0.35"'), "paperCut");
  s += gD(pD(poly([[x - w1 / 2, baseY], [x + w1 / 2, baseY], [x + w0 / 2, baseY - h], [x - w0 / 2, baseY - h]]), tint("#F7F4EC")));
  s += gD(pD(poly([[x + w1 * 0.22, baseY], [x + w1 / 2, baseY], [x + w0 / 2, baseY - h], [x + w0 * 0.2, baseY - h]]), tint("#E3DCCD")), "paperCut");
  s += gD(rect(x - w1 / 2, baseY - h * 0.07, w1, h * 0.07, tint("#E9E3D4")), "paperCut");
  const sy = baseY - h * 0.5, sr = h * 0.27;
  s += gD(star5(x + 1.5, sy + 2, sr * 1.08, tint(mix(CRAYON[col], "#5B3B17", 0.25))), "paperCut") + gD(star5(x, sy, sr, tint(CRAYON[col])), "paperFlat");
  s += gD(rect(x - sr * 0.55, sy - sr * 1.05, sr * 1.1, sr * 0.42, tint("#E4EEF0"), ' opacity="0.65"'), "paperCut");
  return s;
}
/** Phòng nhìn thẳng (tường kem, sàn gỗ); z ∈ [0,1] (0 gần, 1 xa) → chân cốc và cỡ cốc. */
function frontRoom(W, H, fy, cups, { dark = false, h0 = 0.27 } = {}) {
  let s = rect(0, 0, W, H, dark ? "#26334F" : K.wall);
  s += gD(rect(-10, fy - 22, W + 20, 26, dark ? "#1F2A42" : K.wallDeep), "paperFlat");
  s += gD(rect(-10, fy, W + 20, H - fy + 10, dark ? "#4A4250" : K.floor));
  let seams = "";
  for (let i = 1; i < 5; i++) {
    const y = fy + (H - fy) * ((i / 5) ** 1.6);
    seams += rect(-10, y, W + 20, 3 + i, dark ? "#3A3442" : K.floorDeep);
  }
  s += gD(seams, "paperCut");
  const hh = H * h0;
  [...cups].sort((a, b) => b.z - a.z).forEach((c) => {
    const baseY = H - (H - fy) * (0.1 + 0.78 * c.z);
    s += cup(c.x * W, baseY, hh * (1 - 0.62 * c.z), { col: c.col, dim: dark ? 0.55 : 0 });
  });
  return s;
}
const XS = [0.14, 0.32, 0.5, 0.68, 0.86];
const W_SHAPE = [0.92, 0.08, 0.5, 0.08, 0.92];
const M_SHAPE = [0.08, 0.92, 0.5, 0.92, 0.08];
const SCATTER = [0.15, 0.85, 0.35, 0.6, 0.0];
const SCATTER_X = [0.12, 0.38, 0.52, 0.7, 0.88];

function predFront(z) {
  const { W, H } = R32;
  return docLight(W, H, frontRoom(W, H, 250, XS.map((x, i) => ({ x, z: z[i] }))));
}
function predApart() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, K.wall) + gD(rect(-10, 470, W + 20, 30, K.wallDeep), "paperFlat") + gD(rect(-10, 498, W + 20, H, K.floor));
  s += gD(rect(-10, 560, W + 20, 4, K.floorDeep) + rect(-10, 625, W + 20, 5, K.floorDeep), "paperCut");
  [70, 190, 455, 640, 945].forEach((x) => (s += cup(x, 540, 120)));
  return docLight(W, H, s);
}
// bước 1: mặt bàn gỗ nhìn từ trên: năm mẩu giấy xé có sao sáp vàng, hai bút sáp.
function torn(cx, cy, w, seed) {
  const rand = rng(seed), pts = [];
  const side = (x0, y0, x1, y1) => {
    for (let i = 0; i < 6; i++) {
      const t = i / 6;
      pts.push([x0 + (x1 - x0) * t + (rand() - 0.5) * 8, y0 + (y1 - y0) * t + (rand() - 0.5) * 8]);
    }
  };
  side(cx - w / 2, cy - w / 2, cx + w / 2, cy - w / 2);
  side(cx + w / 2, cy - w / 2, cx + w / 2, cy + w / 2);
  side(cx + w / 2, cy + w / 2, cx - w / 2, cy + w / 2);
  side(cx - w / 2, cy + w / 2, cx - w / 2, cy - w / 2);
  return poly(pts);
}
function crayon(x, y, len, rot, col) {
  const tf = ` transform="translate(${x} ${y}) rotate(${rot})"`, w = len * 0.13;
  return gD(`<g${tf}>${rect(-len / 2, -w / 2, len * 0.8, w, col, ` rx="${r2(w * 0.2)}"`)}${rect(-len / 2 + len * 0.12, -w / 2, len * 0.42, w, mix(col, "#FFFFFF", 0.35))}${pD(poly([[len * 0.3, -w / 2], [len / 2, 0], [len * 0.3, w / 2]]), mix(col, "#5B3B17", 0.2))}</g>`);
}
function step1() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, C.woodLight);
  let seams = "";
  for (let y = 120; y < H; y += 150) seams += rect(-10, y, W + 20, 4, C.woodDeep);
  s += gD(seams, "paperCut");
  [[180, 200, -6], [400, 170, 5], [620, 210, -3], [300, 420, 7], [540, 440, -8]].forEach(([x, y, rot], i) => {
    s += gD(`<g transform="rotate(${rot} ${x} ${y})">${pD(torn(x, y, 160, 80 + i), K.paperWhite)}</g>`);
    s += gD(star5(x, y, 54, CRAYON.yellow, -90 + rot), "paperCut");
  });
  s += crayon(810, 300, 260, -28, CRAYON.yellow) + crayon(850, 450, 250, -12, SC.orange.face);
  return docLight(W, H, s);
}
function step2() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, K.wall);
  s += gD(rect(-10, 470, W + 20, H, C.woodLight)) + gD(rect(-10, 540, W + 20, H, C.wood), "paperFlat");
  [150, 330, 512, 694, 874].forEach((x) => (s += cup(x, 500, 170)));
  return docLight(W, H, s);
}
// bước 3 (8:5) và hình câu q5: sàn nhìn từ trên cao chéo xuống, năm cốc rải gần xa.
function cupTop(x, y, r, col = "yellow") {
  // cốc úp nhìn từ trên chéo: thân thấp (hình thang ngắn) + mặt đáy cốc elip
  let s = gD(ell(x + 6, y + r * 0.9, r * 1.1, r * 0.4, "#9C6C42", ' opacity="0.3"'), "paperCut");
  s += gD(pD(poly([[x - r, y + r * 0.85], [x + r, y + r * 0.85], [x + r * 0.72, y], [x - r * 0.72, y]]), "#F7F4EC"));
  s += gD(ell(x, y, r * 0.72, r * 0.26, "#E3DCCD"), "paperFlat");
  s += gD(star5(x, y + r * 0.45, r * 0.3, CRAYON[col]), "paperFlat");
  return s;
}
function step3() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, K.floor);
  let seams = "";
  for (let i = -6; i < 12; i++) seams += pD(poly([[i * 130, -10], [i * 130 + 5, -10], [i * 130 + 260, H + 10], [i * 130 + 255, H + 10]]), K.floorDeep);
  s += gD(seams, "paperCut");
  [[200, 120, 34], [480, 470, 70], [700, 230, 46], [860, 520, 78], [330, 320, 52]].sort((a, b) => a[1] - b[1]).forEach(([x, y, r]) => (s += cupTop(x, y, r)));
  return docLight(W, H, s);
}
// bước 5: nhìn chéo từ góc phòng (hai mảng tường gặp nhau), cốc rải không thành hàng.
function step5() {
  const { W, H } = R85;
  const kx = 300;
  let s = rect(0, 0, W, H, K.wall);
  s += gD(pD(poly([[-10, -10], [kx, -10], [kx, 250], [-10, 360]]), K.wallDeep), "paperFlat");
  s += gD(pD(poly([[-10, 360], [kx, 250], [W + 10, 330], [W + 10, H + 10], [-10, H + 10]]), K.floor));
  s += gD(pD(poly([[-10, 352], [kx, 242], [kx, 254], [-10, 366]]), K.wallDeep) + pD(poly([[kx, 242], [W + 10, 322], [W + 10, 336], [kx, 256]]), K.wallDeep), "paperCut");
  let seams = "";
  for (const t of [0.25, 0.5, 0.75]) seams += pD(poly([[kx + (W - kx) * t * 0.2 - 200 * t, 300], [kx + (W - kx) * t * 0.2 - 200 * t + 6, 300], [W * t * 1.4 - 100, H + 10], [W * t * 1.4 - 108, H + 10]]), K.floorDeep);
  s += gD(seams, "paperCut");
  [[420, 380, 0.48], [180, 470, 0.62], [640, 430, 0.56], [560, 590, 0.86], [850, 520, 0.72]].sort((a, b) => a[1] - b[1]).forEach(([x, y, k]) => (s += cup(x, y, 190 * k)));
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q2: hình câu (4:3) Trái Đất có que kem qua hai cực; bốn lựa chọn khung tròn cùng dãy đồi.
function q2Question() {
  const { W, H } = Q43;
  const cx = 512, cy = 384, R = 170;
  let s = skyDots(W, H, { n: 26, seed: 72, big: 4, avoid: [[cx, cy, 250]] });
  s += gD(rect(cx - 6, cy - R * 1.4, 12, R * 2.8, T.giay_lom, ' rx="6"'), "paperFlat") + gD(cD(cx, cy - R * 1.4, 9, T.giay) + cD(cx, cy + R * 1.4, 9, T.giay), "paperFlat");
  s += earth({ cx, cy, R, night: false });
  s += gD(rect(cx - 5, cy - R * 0.97, 10, R * 1.94, T.giay, ' opacity="0.6" rx="5"'), "paperCut");
  return doc(W, H, s, { seed: 7 });
}
const TRI = [[0, 0], [0.9, 0.35], [0.35, 0.95]];
function q2(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = sky(W, H, "night", "right", { x0: cx - r, y0: cy - r, w: 2 * r, h: 2 * r });
    const hy = cy + r * 0.5;
    if (kind === "rise" || kind === "set") {
      const op = fades(3, 0.28);
      const pos = kind === "rise" ? [[cx - 250, hy - 40], [cx - 190, hy - 150], [cx - 120, hy - 260]] : [[cx + 110, hy - 270], [cx + 180, hy - 160], [cx + 240, hy - 50]];
      s += skyDots(W, H, { n: 10, seed: 73, big: 1, avoid: [[cx + (kind === "rise" ? -180 : 180), cy, 190]], margin: cx - r });
      pos.forEach(([x, y], i) => (s += ghost(group(TRI, x, y, 90, { size: 12 }), op[i])));
    } else if (kind === "circle") {
      const sx = cx, sy = cy - 90;
      for (const [rr, a0, a1, op] of [[90, 200, 320, 0.7], [160, 190, 300, 0.6], [230, 205, 335, 0.5]]) {
        const p0 = at(sx, sy, rr, a0), p1 = at(sx, sy, rr, a1), q0 = at(sx, sy, rr - 9, a1), q1 = at(sx, sy, rr - 9, a0);
        s += gD(pD(`M${r2(p0[0])} ${r2(p0[1])} A${rr} ${rr} 0 0 1 ${r2(p1[0])} ${r2(p1[1])} L${r2(q0[0])} ${r2(q0[1])} A${rr - 9} ${rr - 9} 0 0 0 ${r2(q1[0])} ${r2(q1[1])} Z`, T.giay, ` opacity="${op}"`), "paperCut");
      }
      s += starDisc(sx, sy, 18, "white", { halo: 2 });
    } else {
      s += skyDots(W, H, { n: 12, seed: 74, big: 0, avoid: [[cx - 150, cy - 80, 140], [cx + 150, cy - 80, 140]], margin: cx - r });
      s += hourglass(cx - 160, cy - 80, 150, { size: 8 }) + group(HOOK, cx + 165, cy - 80, 170, { size: 8 });
      s += gD(rect(cx - 7, cy - r - 10, 14, 2 * r + 20, T.giay_lom));
    }
    return s + hills(W, H, hy, { seed: 75 });
  }, { r: 360 });
}

// ---------------------------------------------------------------------------
// q3 (4:5): nhìn từ trên, Mặt Trời giữa, quỹ đạo, nhóm đồng hồ cát ở mép trên; Trái Đất ở bốn chỗ.
function q3(pos) {
  const { W, H } = P45;
  const cx = W / 2, cy = H / 2 + 60, r = 250;
  let s = skyDots(W, H, { n: 12, seed: 76, big: 2, avoid: [[cx, cy, 300], [cx, 110, 120]] });
  s += orbitBand({ cx, cy, r, w: 9, opacity: 0.5 }) + sunDisc({ cx, cy, r: 62, rays: 12 });
  s += hourglass(cx, 110, 95, { size: 7 });
  const deg = { jan: -90, jun: 90, apr: 0, oct: 180 }[pos];
  const [ex, ey] = at(cx, cy, r, deg);
  s += earth({ cx: ex, cy: ey, R: 38, sunDeg: deg + 180 });
  return doc(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// q4 (4:3): gáo bảy sao trên đồi.
function q4() {
  const { W, H } = Q43;
  return doc(W, H, sky(W, H, "night") + skyDots(W, H, { n: 18, seed: 77, big: 2, avoid: [[520, 260, 260]] }) + group(DIPPER, 520, 260, 200, { size: 11, rot: -8 }) + hills(W, H, 610, { seed: 78 }), { seed: 8 });
}

// ---------------------------------------------------------------------------
// q5 (4:5): cùng phòng, cùng năm cốc gần xa.
function q5(kind) {
  const { W, H } = P45;
  const fy = 360;
  if (kind === "distance") return docLight(W, H, frontRoom(W, H, fy, XS.map((x) => ({ x, z: 0.45 })), { h0: 0.22 }));
  const cols = kind === "colour" ? ["red", "yellow", "blue", "orange", "white"] : Array(5).fill("yellow");
  let s = frontRoom(W, H, fy, SCATTER_X.map((x, i) => ({ x, z: SCATTER[i], col: cols[i] })), { dark: kind === "dark", h0: 0.22 });
  if (kind === "spot") s += gD(ell(W / 2, H - 40, 46, 16, T.do_son), "paperFlat");
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): hai khung cạnh nhau cùng dãy đồi, trái đồng hồ cát, phải móc câu.
function openQ() {
  const { W, H } = R52;
  const m = 16, gap = 16, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  let s = `<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter></defs>`;
  [m, m + pw + gap].forEach((x, i) => {
    const id = `op${i}`;
    s += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${SP.space}" filter="url(#sh)"/>`;
    s += `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8"/></clipPath></defs><g clip-path="url(#${id})">`;
    s += `<g transform="translate(${r2(x)} ${m})">${skyDots(pw, ph, { n: 10, seed: 79 + i, big: 1, avoid: [[pw / 2, ph * 0.4, 130]] })}${i === 0 ? hourglass(pw / 2, ph * 0.4, 120, { size: 7 }) : group(HOOK, pw / 2, ph * 0.4, 130, { size: 7 })}${hills(pw, ph, ph * 0.8, { seed: 81 })}</g></g>`;
  });
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_think_west`, () => think("west")],
  [`${L}.learn.read.read_think_stay`, () => think("stay")],
  [`${L}.learn.read.read_think_brighter`, () => think("brighter")],
  [`${L}.arrange.arrange_high`, () => card("high")],
  [`${L}.arrange.arrange_west`, () => card("west")],
  [`${L}.arrange.arrange_hidden`, () => card("hidden")],
  [`${L}.arrange.arrange_dawn`, () => card("dawn")],
  [`${L}.arrange.arrange_east`, () => card("east")],
  [`${L}.arrange.background_image`, playBg],
  [`${L}.experiment.exp.exp_pred_same`, () => predFront(W_SHAPE)],
  [`${L}.experiment.exp.exp_pred_apart`, predApart],
  [`${L}.experiment.exp.exp_pred_flip`, () => predFront(M_SHAPE)],
  [`${L}.experiment.exp.exp_s1`, step1],
  [`${L}.experiment.exp.exp_s2`, step2],
  [`${L}.experiment.exp.exp_s3`, step3],
  [`${L}.experiment.exp.exp_s5`, step5],
  [`${L}.q2`, q2Question],
  [`${L}.q2.q2_rise`, () => q2("rise")],
  [`${L}.q2.q2_set`, () => q2("set")],
  [`${L}.q2.q2_circle`, () => q2("circle")],
  [`${L}.q2.q2_season`, () => q2("season")],
  [`${L}.q3.q3_january`, () => q3("jan")],
  [`${L}.q3.q3_june`, () => q3("jun")],
  [`${L}.q3.q3_april`, () => q3("apr")],
  [`${L}.q3.q3_october`, () => q3("oct")],
  [`${L}.q4`, q4],
  [`${L}.q5.q5_spot`, () => q5("spot")],
  [`${L}.q5.q5_distance`, () => q5("distance")],
  [`${L}.q5.q5_colour`, () => q5("colour")],
  [`${L}.q5.q5_dark`, () => q5("dark")],
  [`${L}.open_response.open`, openQ],
], "sk103-3");
