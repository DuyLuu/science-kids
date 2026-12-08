// SK-104 (designer 1, 03/12, lượt 7): hình giấy cắt bài 2 "Các mảng trôi chậm"
// (content/scientist/trai-dat-chuyen-dong/02-cac-mang-troi-cham.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai2.mjs [--repo] [lọc]
import {
  Q43, R32, R85, R52, SQ, P45, T, C, K, LY, SC, SED, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob,
  mantleBand, plate, rockChunk, roundWin, card, ghost, leafyTree, dayCloud, bandBetween, wobble, seaBand, skyBand, dim,
  run,
} from "./kit14.mjs";
import { woodTop } from "../he-mat-troi-va-trong-luc/scene.mjs";

const L = "cac-mang-troi-cham";
const LAND = [["#C9A57A", "#A07E55"], ["#D8B979", "#B39558"], ["#8F9A62", "#6F7A47"], ["#C98E6A", "#A56E4C"], ["#B99A6C", "#94774E"], ["#A7A070", "#857E52"], ["#D2A880", "#AD875F"]];

// ---------------------------------------------------------------------------
// Đường bờ Nam Mỹ và châu Phi (kinh độ, vĩ độ; đơn giản hoá từ đường bờ thật, chỉ hai châu lục này).
const SAM = [[-71.5, 12.4], [-63, 10.7], [-60, 8.5], [-57, 6], [-52, 5], [-50, 1], [-48, -1], [-44, -2.5], [-39, -3], [-35, -5.5], [-35, -9], [-37.5, -12.5], [-39, -15], [-39.5, -19], [-41, -22], [-44, -23], [-48, -26], [-48.5, -28.5], [-50.5, -31], [-53, -34], [-57, -35.5], [-57.5, -38], [-62, -39], [-65, -41], [-64, -43], [-67.5, -46.5], [-66, -48], [-69, -51], [-68.5, -53], [-71, -54], [-74, -52], [-75.5, -48], [-73.5, -43], [-73.5, -37], [-71.5, -30], [-70.5, -23], [-70, -18], [-75, -15], [-77, -12], [-79.5, -7], [-81, -5], [-80, -2], [-80, 1], [-78, 3], [-77.5, 7], [-77, 8.5], [-75, 10.5]];
const AFR = [[-6, 35.8], [3, 36.8], [10, 37.3], [11, 33.5], [15, 32], [20, 31], [25, 31.8], [32, 31.3], [34, 31], [35, 28], [38, 22], [39, 16], [43, 12.5], [51, 11.8], [51, 10], [48, 5], [44, -1], [40, -5], [39.5, -10], [40.5, -15], [35, -20], [35.5, -24], [32.8, -26], [30, -31], [27, -33.5], [22, -34.5], [18.5, -34], [18, -31], [15, -27], [14.5, -22.5], [12, -18], [12, -13], [13.5, -10], [12, -5], [9.5, -2], [9.5, 2], [9.5, 4], [6, 4.3], [3, 6.3], [-2, 4.8], [-7.5, 4.4], [-11.5, 7], [-13, 8.5], [-15.5, 11], [-17, 14.7], [-16.5, 19], [-17, 21], [-14.5, 26], [-13, 27.7], [-10, 29.5], [-9.7, 31.5]];
/** Chiếu (lon, lat) → màn hình: tỉ lệ s px/độ, xoay rot độ quanh (lon0, lat0), đặt tại (x, y). */
const proj = (pts, { s, x, y, lon0, lat0, rot = 0 }) => {
  const a = (rot * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  return pts.map(([lo, la]) => {
    const dx = (lo - lon0) * s, dy = -(la - lat0) * s;
    return [x + dx * ca - dy * sa, y + dx * sa + dy * ca];
  });
};
function landShape(pts, col, seed = 3) {
  return gD(pD(blob(pts), col[1])) + gD(`<g transform="translate(-3 -5)">${pD(blob(pts), col[0])}</g>`, "paperFlat");
}
function continentsFit(W, H, { gap = 1, rot = -50, dx = -16, dy = 14 } = {}) {
  let s = seaBand(-10, W + 10, -10, H + 10, { seed: 3, waves: 9 });
  const sc = Math.min(W, H) / 112;
  const ax = W * 0.6, ay = H * 0.37;
  const afr = proj(AFR, { s: sc, x: ax, y: ay, lon0: 15, lat0: 2 });
  // Nam Mỹ xoay khép mũi Bra-xin vào vịnh Ghi-nê (như ghép lại), chừa một khe biển hẹp
  const [gx, gy] = proj([[9.5, 3.5]], { s: sc, x: ax, y: ay, lon0: 15, lat0: 2 })[0];
  const sam = proj(SAM, { s: sc, x: gx + dx * gap, y: gy + dy * gap, lon0: -35, lat0: -5.5, rot });
  return s + landShape(sam, LAND[3], 4) + landShape(afr, LAND[1], 5);
}
const FIT = { rot: -45, dx: -60, dy: 40 };
const readP1 = () => docLight(R32.W, R32.H, continentsFit(R32.W, R32.H, FIT), { seed: 3 });
export { continentsFit };

// ---------------------------------------------------------------------------
// Siêu lục địa: một khối lớn ghép từ bảy mảnh màu đất, mép ghép rõ (không theo bản đồ thật).
function clipHalf(pts, a, b, c) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const P0 = pts[i], P1 = pts[(i + 1) % pts.length];
    const d0 = a * P0[0] + b * P0[1] - c, d1 = a * P1[0] + b * P1[1] - c;
    if (d0 <= 0) out.push(P0);
    if ((d0 < 0 && d1 > 0) || (d0 > 0 && d1 < 0)) {
      const t = d0 / (d0 - d1);
      out.push([P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t]);
    }
  }
  return out;
}
function superContinent(cx, cy, rx, ry, { gap = 6, seed = 17 } = {}) {
  const rand = rng(seed);
  const outline = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const k = 1 + 0.12 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 9);
    outline.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  const seeds = [[-0.55, -0.35], [0.0, -0.55], [0.55, -0.3], [-0.5, 0.35], [0.05, 0.05], [0.55, 0.35], [-0.05, 0.6]].map(([u, v]) => [cx + u * rx + (rand() - 0.5) * 20, cy + v * ry + (rand() - 0.5) * 20]);
  let s = gD(pD(blob(outline.map(([x, y]) => [x + 6, y + 9])), mix(LY.sea.deep, "#000000", 0.2), ' opacity="0.5"'), "paperFlat");
  seeds.forEach(([px, py], i) => {
    let cell = outline.slice();
    seeds.forEach(([qx, qy], j) => {
      if (i === j) return;
      cell = clipHalf(cell, qx - px, qy - py, (qx * qx + qy * qy - px * px - py * py) / 2);
    });
    const mx = cell.reduce((a, p) => a + p[0], 0) / cell.length, my = cell.reduce((a, p) => a + p[1], 0) / cell.length;
    const inset = cell.map(([x, y]) => { const dx = mx - x, dy = my - y, l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * gap, y + (dy / l) * gap]; });
    const [f, d] = LAND[i % LAND.length];
    s += gD(pD(poly(inset), d)) + gD(`<g transform="translate(-2 -4)">${pD(poly(inset), f)}</g>`, "paperFlat");
  });
  return s;
}
const readP3 = () => docLight(R32.W, R32.H, seaBand(-10, R32.W + 10, -10, R32.H + 10, { seed: 6, waves: 9 }) + superContinent(R32.W / 2, R32.H / 2, 380, 230), { seed: 4 });

// ---------------------------------------------------------------------------
// Dừng lại nghĩ: khung tròn, hai mảnh đất trên biển.
const PIECE_A = (cx, cy) => blob([[cx - 230, cy - 60], [cx - 150, cy - 120], [cx - 70, cy - 90], [cx - 40, cy - 10], [cx - 70, cy + 80], [cx - 160, cy + 110], [cx - 230, cy + 40]]);
const PIECE_B = (cx, cy) => blob([[cx + 40, cy - 100], [cx + 140, cy - 130], [cx + 230, cy - 60], [cx + 220, cy + 60], [cx + 150, cy + 120], [cx + 60, cy + 70], [cx + 30, cy - 10]]);
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    let s = seaBand(cx - r, cx + r, cy - r, cy + r, { seed: 8, waves: 6 });
    const piece = (d, col, dx = 0) => gD(`<g transform="translate(${dx} 0)">${pD(d, col[1])}</g>`) + gD(`<g transform="translate(${dx - 3} -5)">${pD(d, col[0])}</g>`, "paperFlat");
    if (kind === "slow") s += ghost(piece(PIECE_A(cx, cy), LAND[0], 18), 0.35) + ghost(piece(PIECE_B(cx, cy), LAND[1], -18), 0.35);
    if (kind === "fast") {
      // vệt sóng trắng dài phía sau mỗi mảnh (như thuyền chạy nhanh)
      let w = "";
      for (const [x0, y0, dir] of [[cx - 40, cy - 30, 1], [cx - 40, cy + 40, 1], [cx + 30, cy - 50, -1], [cx + 30, cy + 30, -1]]) {
        const len = 300, x1 = x0 + dir * len;
        w += pD(`M${x0} ${y0 - 14} Q${(x0 + x1) / 2} ${y0 - 34} ${x1} ${y0 - 40} L${x1} ${y0 - 28} Q${(x0 + x1) / 2} ${y0 - 18} ${x0} ${y0 + 6} Z`, "#F4F7F6", ' opacity="0.85"');
      }
      s += gD(w, "paperCut");
    }
    s += piece(PIECE_A(cx, cy), LAND[0]) + piece(PIECE_B(cx, cy), LAND[1]);
    return s;
  });
}

// ---------------------------------------------------------------------------
// Mặt cắt "đại dương mở ra" (thẻ Chơi, q5, câu hỏi mở). Trời, đất liền (vỏ lục địa trên lớp cứng), manti.
// half = nửa bề rộng chỗ trống giữa hai bờ (0 = liền), bulge = phồng, drop = độ sụt đáy thung lũng, water = biển,
// ridge = sống núi ở đáy biển, stripes = dải đáy biển đối xứng, rise = dải cam dâng lên.
function rift(W, H, { gy = H * 0.37, half = 0, bulge = 0, cracks = false, drop = 0, lake = false, water = false, ocean = false, ridge = false, stripes = false, rise = 0, ghostShift = 0, rivers = false, seed = 5, trees = true } = {}) {
  const cx = W / 2;
  const tc = H * 0.085, tl = H * 0.07;
  let s = skyBand(W, H, SC.sky);
  s += dayCloud(W * 0.2, H * 0.1, 150, 3) + dayCloud(W * 0.78, H * 0.15, 120, 7);
  const mTop = gy + tc + tl - 8;
  s += mantleBand(-10, W + 10, mTop, H + 10, { cells: 0, seed });
  if (bulge) s += pD(bandBetween(cx - W * 0.32, cx + W * 0.32, (x) => gy - bulge * Math.max(0, Math.cos(Math.min(Math.PI / 2, (Math.abs(x - cx) / (W * 0.3)) * Math.PI / 2))) ** 2 + tc + tl - 12, () => mTop + 12), LY.mantle.face);
  const sea = gy + H * 0.04; // mặt nước biển
  const floor = ocean ? gy + H * 0.2 : gy + drop;
  // dải cam dâng lên giữa
  if (rise > 0) {
    const top = ocean ? floor + 10 : gy + (drop ? drop : -bulge) + tc * 0.6;
    s += gD(pD(poly([[cx - rise, H + 10], [cx + rise, H + 10], [cx + rise * 0.35, top], [cx - rise * 0.35, top]]), LY.magma.deep), "paperFlat");
    s += gD(pD(poly([[cx - rise * 0.55, H + 10], [cx + rise * 0.55, H + 10], [cx + rise * 0.15, top + 8], [cx - rise * 0.15, top + 8]]), LY.magma.light), "paperCut");
  }
  if (water) s += seaBand(cx - half - 30, cx + half + 30, sea, floor + 30, { seed: seed + 1, waves: 4, col: ocean ? { face: "#4C82A8", deep: "#3A6E94", light: "#7FAFCB" } : LY.sea });
  // đáy biển (vỏ đại dương) giữa hai bờ
  if (ocean || (water && half > 0)) {
    const fy = ocean ? floor : floor;
    const ridgeH = ridge ? H * 0.07 : 0;
    const topF = (x) => fy - ridgeH * Math.max(0, 1 - Math.abs(x - cx) / (W * 0.16)) ** 1.5 + (ridge && Math.abs(x - cx) < 10 ? 10 : 0);
    s += plate(cx - half - 40, cx + half + 40, fy, { tc: tc * 0.6, tl: tl, crust: "ocean", seed: seed + 2, topF });
    if (stripes) {
      // dải đáy biển đối xứng: sáng nhất sát sống núi, sẫm dần ra hai bờ
      const cols = ["#9FB2B8", "#8098A0", "#677F88", "#56707A", "#4A626C"];
      const bw = (half + 40) / cols.length;
      let st = "";
      cols.forEach((c, i) => {
        for (const sgn of [-1, 1]) {
          const xa = cx + sgn * i * bw, xb = cx + sgn * (i + 1) * bw;
          const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
          st += pD(bandBetween(x0, x1, (x) => topF(x) + 2, (x) => topF(x) + tc * 0.6 - 4, 4), c);
        }
      });
      s += gD(st, "paperCut");
    }
    if (ridge) s += gD(pD(poly([[cx - 8, fy - ridgeH - 2], [cx + 8, fy - ridgeH - 2], [cx + 4, fy - ridgeH + 22], [cx - 4, fy - ridgeH + 22]]), "#2A2622"), "paperCut");
  }
  // hai bờ đất liền
  const landTop = (x) => {
    if (half === 0 && bulge) return gy - bulge * Math.max(0, Math.cos(Math.min(Math.PI / 2, (Math.abs(x - cx) / (W * 0.3)) * Math.PI / 2))) ** 2;
    return gy;
  };
  const side = (x0, x1, edgeX, dir, sh = 0) => {
    // dir = -1 bờ trái (mép phải dốc xuống), +1 bờ phải
    const top = (x) => {
      const d = dir < 0 ? edgeX - x : x - edgeX;
      if (half > 0 && d < 60) return landTop(x) + (60 - d) * (drop || ocean || water ? 1.2 : 0.4);
      return landTop(x);
    };
    return plate(x0 + sh, x1 + sh, gy, { tc, tl, crust: "crust", seed: seed + (dir > 0 ? 4 : 0), topF: (x) => top(x - sh), grassTop: true });
  };
  if (half === 0) s += plate(-10, W + 10, gy, { tc, tl, crust: "crust", seed, topF: landTop, grassTop: true });
  else {
    if (ghostShift) {
      s += ghost(side(-10, cx - half, cx - half, -1, ghostShift), 0.3) + ghost(side(cx + half, W + 10, cx + half, 1, -ghostShift), 0.3);
    }
    s += side(-10, cx - half, cx - half, -1) + side(cx + half, W + 10, cx + half, 1);
  }
  // thung lũng sụt (chưa có biển): khối giữa hạ xuống
  if (drop && !water && !ocean) {
    s += plate(cx - half - 4, cx + half + 4, gy + drop, { tc, tl: tl - drop * 0.3, crust: "crust", seed: seed + 9, grassTop: true });
    if (lake) s += gD(ell(cx + 20, gy + drop + 4, half * 0.4, 12, LY.sea.face), "paperCut");
  }
  if (cracks) {
    let c = "";
    for (const dx of [-70, 10, 80]) c += poly([[cx + dx - 4, landTop(cx + dx) - 2], [cx + dx + 4, landTop(cx + dx) - 2], [cx + dx + 10, gy + tc + tl * 0.6], [cx + dx + 6, gy + tc + tl * 0.6]]);
    s += gD(pD(c, "#2A2018"), "paperCut");
  }
  if (rivers) {
    // hai con sông nhạt từ hai bờ đổ cát nâu ra biển
    for (const sgn of [-1, 1]) {
      const ex = cx + sgn * half;
      s += gD(pD(poly([[ex - sgn * 150, gy - 3], [ex - sgn * 60, gy - 3], [ex, gy + 20], [ex - sgn * 20, gy + 26], [ex - sgn * 150, gy + 4]]), "#9CC6DD"), "paperCut");
      s += gD(pD(`M${ex - sgn * 4} ${sea + 4} Q${ex + sgn * 60} ${sea + 40} ${ex + sgn * 120} ${floor - 4} L${ex + sgn * 40} ${floor - 4} Q${ex + sgn * 10} ${sea + 60} ${ex - sgn * 4} ${sea + 30} Z`, "#A9804F", ' opacity="0.85"'), "paperFlat");
    }
  }
  if (trees && half < W * 0.38) {
    s += leafyTree(W * 0.12, landTop(W * 0.12), H * 0.12, 3) + leafyTree(W * 0.86, landTop(W * 0.86), H * 0.1, 6);
  }
  return s;
}
const cardRift = (o) => docLight(SQ.W, SQ.H, rift(SQ.W, SQ.H, o), { seed: 6 });
const CARDS = {
  joined: {},
  crack: { bulge: 46, cracks: true, rise: 30 },
  valley: { half: 150, drop: 110, lake: true, rise: 34 },
  sea: { half: 230, drop: 130, water: true, rise: 34 },
  ocean: { half: 390, water: true, ocean: true, ridge: true, rise: 36 },
};

// Đáy đại dương (đoạn 5): sống núi giữa, dải đối xứng sáng dần vào giữa, dải cam dâng dưới khe.
const readP5 = () => docLight(R32.W, R32.H, rift(R32.W, R32.H, { gy: R32.H * 0.12, half: R32.W * 0.6, water: true, ocean: true, ridge: true, stripes: true, rise: 40, trees: false }), { seed: 7 });
// q5: bốn lựa chọn dọc cùng mặt cắt đại dương.
function q5(kind) {
  const { W, H } = P45;
  const base = { gy: H * 0.24, half: W * 0.36, water: true, ocean: true, ridge: true, stripes: true, rise: 34, trees: false };
  if (kind === "spread") Object.assign(base, { ghostShift: 26 });
  if (kind === "shrink") Object.assign(base, { half: W * 0.24 });
  if (kind === "rivers") Object.assign(base, { rivers: true });
  if (kind === "still") Object.assign(base, { ridge: false, stripes: false, rise: 0 });
  return docLight(W, H, rift(W, H, base), { seed: 7 });
}
// Câu hỏi mở (5:2): hai bờ, đại dương có sống núi ngầm, thuyền buồm nhỏ màu kem.
function openQ() {
  const { W, H } = R52;
  let s = rift(W, H, { gy: H * 0.3, half: W * 0.38, water: true, ocean: true, ridge: true, stripes: true, rise: 26, trees: false });
  const bx = W * 0.62, by = H * 0.3 + H * 0.04 + 2;
  s += gD(pD(`M${bx - 40} ${by - 12} L${bx + 44} ${by - 12} L${bx + 30} ${by + 2} L${bx - 28} ${by + 2} Z`, "#E9DFC6") + pD(poly([[bx - 2, by - 14], [bx + 2, by - 14], [bx + 2, by - 72], [bx - 2, by - 72]]), "#9C8F7A") + pD(poly([[bx + 4, by - 70], [bx + 36, by - 20], [bx + 4, by - 20]]), T.giay) + pD(poly([[bx - 4, by - 60], [bx - 4, by - 22], [bx - 28, by - 22]]), "#F3EAD6"));
  return docLight(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
// w1: bốn lựa chọn dọc: hai tấm mảng nâu đất ở trên, chỉ khác lớp bên dưới.
function w1(kind) {
  const { W, H } = P45;
  const sy = H * 0.26;
  let s = skyBand(W, sy + 10, SC.sky);
  const below = sy + 30 + 46 - 6;
  if (kind === "mantle") s += mantleBand(-10, W + 10, below, H + 10, { cells: 2, cellOp: 0.55, ghosts: 1 });
  else if (kind === "water") s += seaBand(-10, W + 10, below, H + 10, { seed: 4, waves: 10 });
  else if (kind === "air") {
    s += rect(-10, below, W + 20, H, SC.skyPale) + dayCloud(W * 0.3, below + 220, 160, 4) + dayCloud(W * 0.72, below + 420, 140, 8) + dayCloud(W * 0.35, below + 600, 120, 11);
  } else if (kind === "core") {
    s += gD(rect(-10, below, W + 20, H, LY.inner.deep), "paperFlat") + gD(rect(-10, below + 10, W + 20, H, LY.inner.face), "paperCut");
    s += gD(ell(W * 0.3, below + 200, 120, 40, LY.inner.light) + ell(W * 0.7, below + 420, 140, 46, LY.inner.light), "paperCut");
  }
  const gx = W / 2;
  s += plate(-10, gx - 10, sy, { tc: 30, tl: 46, crust: "crust", seed: 3, grassTop: true }) + plate(gx + 10, W + 10, sy, { tc: 30, tl: 46, crust: "crust", seed: 8, grassTop: true });
  s += leafyTree(W * 0.22, sy + 2, 110, 4) + leafyTree(W * 0.8, sy + 2, 90, 9);
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Thí nghiệm "Ghép lại trang giấy": bàn gỗ nhìn từ trên, tờ giấy, vạch bút sáp, thằn lằn.
const CRAYON = [["#C8452F", "#9E3321"], ["#3E6FA8", "#2C5684"], ["#E2A52A", "#B97F16"]];
const LIZARD_G = "#5E9A45";
function lizard(x, y, s, rot = 0) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(s / 100)})"`;
  const body = `M-60 0 Q-40 -16 0 -14 Q30 -14 48 -8 Q66 -6 70 0 Q66 6 48 8 Q30 14 0 14 Q-40 16 -60 0 Z`;
  const tail = `M-58 -4 Q-110 -10 -150 12 Q-112 2 -58 6 Z`;
  const legs = poly([[-30, -10], [-44, -36], [-36, -38], [-22, -12]]) + poly([[-30, 10], [-44, 36], [-36, 38], [-22, 12]]) + poly([[26, -10], [38, -34], [46, -32], [34, -8]]) + poly([[26, 10], [38, 34], [46, 32], [34, 8]]);
  return `<g${tf}>${pD(body + tail + legs, LIZARD_G, ' opacity="0.9"')}${cD(56, -4, 3, "#2A2622")}</g>`;
}
/** Mép xé lượn sóng chạy dọc tờ giấy tại x = mx (từ y0 tới y1). */
const tearLine = (mx, y0, y1, seed = 4) => {
  const rand = rng(seed), pts = [];
  for (let y = y0; y <= y1 + 0.1; y += (y1 - y0) / 18) pts.push([mx + Math.sin(y / 45) * 22 + (rand() - 0.5) * 16, y]);
  return pts;
};
function sheetHalves(cx, cy, w, h, { seed = 4 } = {}) {
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const tear = tearLine(cx, y0, y0 + h, seed);
  const left = [[x0, y0], ...tear, [x0, y0 + h]];
  const right = [[x0 + w, y0], ...tear, [x0 + w, y0 + h]];
  // nội dung in trên tờ: ba vạch bút sáp ngang + thằn lằn vắt qua chỗ xé
  let ink = "";
  CRAYON.forEach(([c], i) => {
    const y = y0 + h * (0.25 + i * 0.2);
    ink += pD(bandBetween(x0 + 40, x0 + w - 40, (x) => y + Math.sin(x / 70 + i) * 4, (x) => y + 16 + Math.sin(x / 70 + i) * 4, 10), c, ' opacity="0.9"');
  });
  ink += lizard(cx + 10, y0 + h * 0.86, 90, -6);
  return { left, right, ink };
}
/** Vẽ hai mảnh: tA, tB = transform mỗi mảnh; flipB = mảnh phải lộn ngược (xoay 180°). */
function drawHalves(cx, cy, w, h, { tA = "", tB = "", seed = 4 } = {}) {
  const { left, right, ink } = sheetHalves(cx, cy, w, h, { seed });
  const piece = (pts, tf, id) => `<defs><clipPath id="${id}"><path d="${poly(pts)}"/></clipPath></defs>` +
    gD(`<g transform="${tf}">${pD(poly(pts), K.paperShade)}</g>`, "paperE") +
    `<g transform="${tf}"><g transform="translate(-3 -4)">${pD(poly(pts), K.paperWhite)}<g clip-path="url(#${id})">${ink}</g></g></g>`;
  return piece(left, tA, `clipA${seed}${tA.length}`) + piece(right, tB, `clipB${seed}${tB.length}`);
}
function table(W, H) {
  return woodTop(W, H, { base: C.woodLight, deep: C.wood, light: "#D9AE7E", plank: 200 });
}
function exp(kind, frame = R32) {
  const { W, H } = frame;
  const cx = W / 2, cy = H / 2 + 10, w = W * 0.5, h = H * 0.66;
  let s = table(W, H);
  if (kind === "s1") {
    const { left, right, ink } = sheetHalves(cx - 60, cy, w, h, { seed: 4 });
    const x0 = cx - 60 - w / 2, y0 = cy - h / 2;
    s += gD(rect(x0, y0, w, h, K.paperShade), "paperE") + `<g transform="translate(-3 -4)">${rect(x0, y0, w, h, K.paperWhite)}${ink.replace(lizard(cx - 50, y0 + h * 0.86, 90, -6), "")}${lizard(cx - 180, y0 + h * 0.86, 80, -4)}${lizard(cx + 60, y0 + h * 0.86, 80, 4)}</g>`;
    // ba cây bút sáp nằm cạnh
    CRAYON.forEach(([c, d], i) => {
      const bx = x0 + w + 70 + i * 52, by = cy - 60 + i * 24;
      s += gD(`<g transform="rotate(${-74 + i * 6} ${bx} ${by})">${rect(bx - 120, by - 16, 220, 32, c, ' rx="8"')}${rect(bx - 60, by - 16, 70, 32, d)}${pD(poly([[bx + 100, by - 16], [bx + 140, by], [bx + 100, by + 16]]), d)}</g>`);
    });
  } else if (kind === "s2") s += drawHalves(cx, cy, w, h, { tA: "translate(-26 4)", tB: "translate(26 -4)", seed: 4 });
  else if (kind === "s4") s += drawHalves(cx, cy, w, h, { tA: "translate(-12 2)", tB: "translate(12 -2)", seed: 4 });
  else if (kind === "match") s += drawHalves(cx, cy, w, h, { tA: "translate(-3 0)", tB: "translate(3 0)", seed: 4 });
  else if (kind === "rough") s += drawHalves(cx, cy, w, h, { tA: "translate(-8 -22)", tB: `translate(8 26) rotate(3 ${cx} ${cy})`, seed: 4 });
  else if (kind === "never") s += drawHalves(cx, cy, w, h, { tA: `translate(-150 0) rotate(-6 ${cx} ${cy})`, tB: `translate(150 10) rotate(180 ${cx + w * 0.25} ${cy})`, seed: 4 });
  return docLight(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// q2_ridge (thẻ từ vuông): cận cảnh dãy núi ngầm thấp dưới nước, đỉnh có khe nứt, vài sợi rong mảnh.
function ridgeCard() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#3F7598") + gD(rect(-5, -5, W + 10, 160, "#5E93B5"), "paperCut");
  const base = H * 0.78, cx = W / 2;
  const top = (x) => base - 260 * Math.max(0, 1 - Math.abs(x - cx) / 420) ** 1.4;
  s += gD(pD(bandBetween(-10, W + 10, (x) => top(x), () => H + 10, 6), LY.ocean.deep)) + gD(pD(bandBetween(-10, W + 10, (x) => top(x) + 10, () => H + 10, 6), LY.ocean.face), "paperFlat");
  s += gD(pD(bandBetween(-10, W + 10, (x) => top(x) + 60, () => H + 10, 6), "#425963"), "paperCut");
  s += gD(pD(poly([[cx - 22, top(cx) - 4], [cx + 22, top(cx) - 4], [cx + 8, top(cx) + 110], [cx - 8, top(cx) + 110]]), "#1F2A30"), "paperCut");
  let weed = "";
  for (const [x, hh] of [[260, 150], [300, 110], [700, 140], [740, 100], [800, 120]]) {
    const y = top(x) + 6;
    weed += pD(`M${x - 5} ${y} Q${x - 30} ${y - hh * 0.5} ${x + 4} ${y - hh} Q${x - 14} ${y - hh * 0.5} ${x + 5} ${y} Z`, "#5E8A4A");
  }
  s += gD(weed, "paperFlat");
  return docLight(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// q3: bốn lựa chọn dọc, cùng nền: hai bờ đất ở hai mép, biển giữa.
function q3(kind, dims = P45) {
  const { W, H } = dims;
  let s = seaBand(-10, W + 10, -10, H + 10, { seed: 12, waves: 10 });
  // bờ trái lồi đúng chỗ bờ phải lõm
  const edge = (y) => (W * 290) / 820 + 70 * Math.sin((y / H) * Math.PI * 1.6);
  const leftPts = [[-10, -10], ...Array.from({ length: 30 }, (_, i) => { const y = (i / 29) * (H + 20) - 10; return [edge(y), y]; }), [-10, H + 10]];
  const rightPts = [[W + 10, -10], ...Array.from({ length: 30 }, (_, i) => { const y = (i / 29) * (H + 20) - 10; return [edge(y) + (W * 220) / 820, y]; }), [W + 10, H + 10]];
  const land = (pts, col) => gD(pD(poly(pts), col[1])) + gD(`<g transform="translate(-3 -4)">${pD(poly(pts), col[0])}</g>`, "paperFlat");
  s += land(leftPts, LAND[0]) + land(rightPts, LAND[1]);
  if (kind === "fossils") {
    const fossil = (x, y) => {
      let f = rect(x - 70, y - 4, 130, 8, "#F1E6CC", ' rx="4"');
      for (let i = 0; i < 8; i++) f += rect(x - 50 + i * 13, y - 16, 4, 32, "#F1E6CC", ' rx="2"');
      f += pD(`M${x + 60} ${y - 10} L${x + 110} ${y} L${x + 60} ${y + 10} Z`, "#F1E6CC") + pD(`M${x - 70} ${y - 3} Q${x - 120} ${y + 10} ${x - 150} ${y + 40} Q${x - 115} ${y + 4} ${x - 70} ${y + 5} Z`, "#F1E6CC");
      return gD(pD(poly([[x - 40, y], [x - 56, y + 30], [x - 50, y + 32], [x - 34, y]]) + poly([[x + 30, y], [x + 46, y + 30], [x + 52, y + 28], [x + 36, y]]), "#F1E6CC") + f, "paperFlat");
    };
    s += `<g transform="translate(170 ${H * 0.32}) scale(1.5) translate(-170 ${-H * 0.32})">${fossil(170, H * 0.32)}</g><g transform="translate(${W - 190} ${H * 0.64}) scale(1.5) translate(${-(W - 190)} ${-H * 0.64})">${fossil(W - 190, H * 0.64)}</g>`;
  } else if (kind === "rocks") {
    // mép mỗi bờ lộ các dải đá cùng thứ tự, ngang cùng độ cao
    const strip = (x0, x1) => SED.map((c, i) => rect(x0, H * 0.4 + i * 44, x1 - x0, 40, c.face)).join("");
    s += gD(strip(150, edge(H * 0.4) + 6) + strip(edge(H * 0.4) + 214, W - 120), "paperFlat");
  } else if (kind === "rain") {
    for (const [x, y] of [[150, 220], [W - 170, 480]]) {
      s += gD(ell(x, y, 120, 46, "#8E959A")) + gD(ell(x - 30, y - 30, 70, 46, "#A3AAAE") + ell(x + 40, y - 20, 60, 40, "#A3AAAE"), "paperFlat");
      let d = "";
      for (let i = 0; i < 7; i++) d += pD(`M${x - 90 + i * 30} ${y + 60 + (i % 2) * 30} q6 12 0 18 q-6 -6 0 -18 Z`, "#5E93B5");
      s += gD(d, "paperCut");
    }
  }
  return docLight(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Đoạn 2 (không có ảnh hoá thạch Mesosaurus hợp giấy phép, khung ngang): bộ xương bò sát nhỏ màu kem trên phiến đá xám.
function readP2() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#3B3A38");
  s += rockChunk(W / 2, H / 2, 470, 280, { face: "#9B978F", deep: "#7A766F", light: "#B3AFA7" }, { seed: 31, n: 11 });
  const bone = "#EFE5CC";
  const cx = W / 2 - 20, cy = H / 2;
  // cột sống cong: từ mõm (phải) tới chóp đuôi (trái)
  const spine = (t) => [cx + 330 - t * 700, cy - 40 + Math.sin(t * 5) * 45 + t * 60];
  let b = "";
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, [x, y] = spine(t), w = t < 0.12 ? 10 : 14 - t * 10;
    b += cD(x, y, Math.max(3, w * 0.45), bone);
    if (t > 0.14 && t < 0.45 && i % 2 === 0) {
      const [x2, y2] = spine(t + 0.01), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2;
      for (const sg of [-1, 1]) b += pD(poly([[x - 2, y], [x + 2, y], [x + Math.cos(a) * 46 * sg + 2, y + Math.sin(a) * 46 * sg], [x + Math.cos(a) * 46 * sg - 2, y + Math.sin(a) * 46 * sg]]), bone);
    }
  }
  // sọ dài mõm nhọn
  const [hx, hy] = spine(0);
  b += pD(`M${hx - 20} ${hy - 16} L${hx + 120} ${hy - 2} L${hx + 120} ${hy + 4} L${hx - 20} ${hy + 16} Z`, bone);
  // bốn chân
  for (const t of [0.17, 0.42]) {
    const [x, y] = spine(t);
    for (const sg of [-1, 1]) b += pD(poly([[x - 4, y], [x + 4, y], [x - 30, y + sg * 80], [x - 38, y + sg * 76]]), bone) + cD(x - 36, y + sg * 84, 9, bone);
  }
  s += gD(b, "paperFlat");
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Đoạn 4 và q4 (SK-104: không có ảnh móng tay hợp lệ nên cả bộ q4 vẽ giấy cắt, một câu một kiểu hình).
const SKIN = { face: "#E3B58F", deep: "#C38E68", light: "#F0CDAE" };
const NAIL = { face: "#F4DCCF", deep: "#DDB7A5", tip: "#FBF1E8" };
/** Các đầu ngón tay mọc từ mép dưới khung, móng tay sạch. (cx, by) = giữa chân bàn tay, s = bề rộng một ngón. */
function fingertips(cx, by, s, len) {
  let back = "", face = "", nails = "", tips = "", hi = "";
  const fingers = [[-1.65, 0.78, -9], [-0.55, 0.98, -3], [0.55, 1, 3], [1.65, 0.86, 9]];
  for (const [dx, k, rot] of fingers) {
    const x = cx + dx * s * 1.04, L = len * k, w = s;
    const tf = ` transform="rotate(${rot} ${r2(x)} ${r2(by)})"`;
    back += `<g${tf}>${rect(x - w / 2 - 4, by - L - 4, w + 8, L + 40, SKIN.deep, ` rx="${r2(w / 2 + 4)}"`)}</g>`;
    face += `<g${tf}>${rect(x - w / 2, by - L, w, L + 40, SKIN.face, ` rx="${r2(w / 2)}"`)}</g>`;
    hi += `<g${tf}>${rect(x - w * 0.36, by - L + w * 0.2, w * 0.2, L * 0.7, SKIN.light, ` rx="${r2(w * 0.1)}" opacity="0.7"`)}</g>`;
    const nw = w * 0.68, nh = w * 0.82, ny = by - L + w * 0.12;
    nails += `<g${tf}>${rect(x - nw / 2 - 3, ny - 2, nw + 6, nh + 6, NAIL.deep, ` rx="${r2(nw / 2)}"`)}${rect(x - nw / 2, ny, nw, nh, NAIL.face, ` rx="${r2(nw / 2.2)}"`)}</g>`;
    tips += `<g${tf}>${rect(x - nw / 2, ny, nw, nh * 0.22, NAIL.tip, ` rx="${r2(nh * 0.11)}"`)}${ell(x, ny + nh * 0.86, nw * 0.3, nh * 0.1, NAIL.tip, ' opacity="0.8"')}</g>`;
  }
  return gD(back, "paperE") + gD(face, "paperFlat") + gD(hi, "paperCut") + gD(nails, "paperFlat") + gD(tips, "paperCut");
}
const readP4 = () => docLight(R32.W, R32.H, fingertips(R32.W / 2, R32.H + 10, 120, 470), { bg: SC.card, seed: 4 });
function q4(kind) {
  const { W, H } = P45;
  let s = "";
  if (kind === "nails") {
    s += fingertips(W / 2, H + 10, 132, 640);
    return docLight(W, H, s, { bg: SC.card, seed: 4 });
  }
  if (kind === "snail") {
    s += rect(-5, -5, W + 10, H + 10, "#DCE6C8");
    const leaf = `M${W * 0.02} ${H * 0.86} Q${W * 0.3} ${H * 0.4} ${W * 0.98} ${H * 0.34} Q${W * 0.72} ${H * 0.86} ${W * 0.02} ${H * 0.86} Z`;
    s += gD(pD(leaf, "#4F7A38"), "paperE") + gD(`<g transform="translate(-8 -10)">${pD(leaf, "#6F9A45")}</g>`, "paperCut");
    s += gD(pD(`M${W * 0.06} ${H * 0.82} Q${W * 0.45} ${H * 0.58} ${W * 0.92} ${H * 0.38} L${W * 0.92} ${H * 0.39} Q${W * 0.45} ${H * 0.61} ${W * 0.06} ${H * 0.84} Z`, "#8DB45E"), "paperCut");
    // ốc: thân, vỏ xoắn (các vòng tròn lồng lệch), râu
    const sx = W * 0.5, sy = H * 0.55;
    const body = `M${sx - 230} ${sy + 40} Q${sx - 120} ${sy + 10} ${sx + 150} ${sy + 18} Q${sx + 210} ${sy - 10} ${sx + 230} ${sy - 70} Q${sx + 250} ${sy - 20} ${sx + 200} ${sy + 50} Q${sx} ${sy + 70} ${sx - 230} ${sy + 40} Z`;
    s += gD(pD(body, "#A88A6B"), "paperFlat") + gD(pD(`M${sx - 200} ${sy + 38} Q${sx} ${sy + 52} ${sx + 190} ${sy + 40} L${sx + 190} ${sy + 50} Q${sx} ${sy + 66} ${sx - 200} ${sy + 44} Z`, "#C3A586"), "paperCut");
    s += gD(pD(`M${sx + 214} ${sy - 50} L${sx + 236} ${sy - 150} L${sx + 246} ${sy - 148} L${sx + 228} ${sy - 46} Z M${sx + 230} ${sy - 40} L${sx + 286} ${sy - 120} L${sx + 294} ${sy - 114} L${sx + 240} ${sy - 34} Z`, "#8E7155"), "paperFlat");
    s += gD(cD(sx + 240, sy - 150, 10, "#6E5640") + cD(sx + 291, sy - 118, 10, "#6E5640"), "paperCut");
    const shellC = [["#7A4E2C", 160], ["#A0693B", 130], ["#C08A52", 96], ["#8C5A32", 66], ["#D6A868", 36]];
    shellC.forEach(([c, r], i) => { s += gD(cD(sx - 20 + i * 12, sy - 110 + i * 8, r, c), i ? "paperCut" : "paperE"); });
    return docLight(W, H, s, { seed: 6 });
  }
  if (kind === "walk") {
    s += rect(-5, -5, W + 10, H + 10, "#D9C29A");
    s += seaBand(-10, W + 10, -10, H * 0.2, { seed: 8, waves: 3 });
    s += gD(pD(bandBetween(-10, W + 10, (x) => H * 0.2 + Math.sin(x / 90) * 10, (x) => H * 0.27 + Math.sin(x / 80) * 8), "#F2ECDD", ' opacity="0.85"'), "paperCut");
    s += gD(pD(bandBetween(-10, W + 10, (x) => H * 0.26 + Math.sin(x / 80) * 8, () => H + 10), "#CDB287"), "paperFlat");
    let prints = "", toes = "";
    for (let i = 0; i < 7; i++) {
      const t = i / 6, y = H * 0.36 + t * H * 0.58, x = W * 0.5 + Math.sin(t * 2.4) * 90 + (i % 2 ? 50 : -50), sc = 0.55 + t * 0.55, rot = (i % 2 ? 8 : -8);
      const tf = ` transform="rotate(${rot} ${r2(x)} ${r2(y)})"`;
      prints += `<g${tf}>${ell(x, y, 30 * sc, 62 * sc, "#A98B60")}${ell(x, y + 70 * sc, 24 * sc, 30 * sc, "#A98B60")}</g>`;
      toes += `<g${tf}>${[-22, -9, 4, 16, 26].map((d, k) => cD(x + d * sc, y - 72 * sc + Math.abs(k - 1) * 4 * sc, (k === 0 ? 10 : 7) * sc, "#A98B60")).join("")}</g>`;
    }
    s += gD(prints + toes, "paperCut");
    return docLight(W, H, s, { seed: 8 });
  }
  // car: đường nhựa vắng uốn qua đồi, xe nhỏ ở xa
  s += skyBand(W, H * 0.5, SC.sky) + dayCloud(W * 0.25, 140, 150, 3);
  s += gD(pD(`M-10 ${H * 0.44} Q${W * 0.3} ${H * 0.3} ${W * 0.6} ${H * 0.42} Q${W * 0.85} ${H * 0.34} ${W + 10} ${H * 0.4} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, "#8FAE6A"), "paperFlat");
  s += gD(pD(`M-10 ${H * 0.62} Q${W * 0.4} ${H * 0.5} ${W + 10} ${H * 0.6} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, "#6F9A45"), "paperFlat");
  const road = `M${W * 0.62} ${H * 0.44} Q${W * 0.5} ${H * 0.52} ${W * 0.7} ${H * 0.6} Q${W * 0.98} ${H * 0.72} ${W * 0.4} ${H * 0.86} L${W * 0.1} ${H + 10} L${W * 0.62} ${H + 10} Q${W * 1.1} ${H * 0.76} ${W * 0.76} ${H * 0.6} Q${W * 0.58} ${H * 0.52} ${W * 0.65} ${H * 0.44} Z`;
  s += gD(pD(road, "#6B6762"), "paperFlat");
  s += gD(pD(`M${W * 0.633} ${H * 0.46} Q${W * 0.56} ${H * 0.52} ${W * 0.73} ${H * 0.6} Q${W * 1.0} ${H * 0.73} ${W * 0.38} ${H + 10} L${W * 0.4} ${H + 10} Q${W * 1.03} ${H * 0.73} ${W * 0.74} ${H * 0.6} Q${W * 0.58} ${H * 0.52} ${W * 0.638} ${H * 0.46} Z`, "#E9E2D0", ' opacity="0.8"'), "paperCut");
  const cx = W * 0.66, cy = H * 0.565;
  s += gD(rect(cx - 30, cy - 16, 60, 22, "#A93A27", ' rx="8"') + rect(cx - 18, cy - 30, 36, 18, "#C5553C", ' rx="7"'), "paperFlat") + gD(cD(cx - 17, cy + 7, 7, "#2E2A27") + cD(cx + 17, cy + 7, 7, "#2E2A27") + rect(cx - 13, cy - 26, 26, 10, "#BFD6E0", ' rx="3"'), "paperCut");
  s += leafyTree(W * 0.16, H * 0.62, 170, 4) + leafyTree(W * 0.9, H * 0.5, 110, 7);
  return docLight(W, H, s, { seed: 3 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.w1.w1_mantle`, () => w1("mantle")],
  [`${L}.w1.w1_water`, () => w1("water")],
  [`${L}.w1.w1_air`, () => w1("air")],
  [`${L}.w1.w1_core`, () => w1("core")],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_think_still`, () => think("still")],
  [`${L}.learn.read.read_think_slow`, () => think("slow")],
  [`${L}.learn.read.read_think_fast`, () => think("fast")],
  [`${L}.learn.read.read_p5`, readP5],
  ...Object.entries(CARDS).map(([k, o]) => [`${L}.arrange.arrange_${k}`, () => cardRift(o)]),
  [`${L}.experiment.exp.exp_pred_match`, () => exp("match")],
  [`${L}.experiment.exp.exp_pred_rough`, () => exp("rough")],
  [`${L}.experiment.exp.exp_pred_never`, () => exp("never")],
  [`${L}.experiment.exp.exp_s1`, () => exp("s1", R85)],
  [`${L}.experiment.exp.exp_s2`, () => exp("s2", R85)],
  [`${L}.experiment.exp.exp_s4`, () => exp("s4", R85)],
  [`${L}.q2.q2_ridge`, ridgeCard],
  [`${L}.q3.q3_coasts`, () => q3("coasts")],
  [`${L}.q3.q3_fossils`, () => q3("fossils")],
  [`${L}.vocab.fossil`, () => q3("fossils", Q43)],
  [`${L}.q3.q3_rocks`, () => q3("rocks")],
  [`${L}.q3.q3_rain`, () => q3("rain")],
  [`${L}.q5.q5_spread`, () => q5("spread")],
  [`${L}.q5.q5_shrink`, () => q5("shrink")],
  [`${L}.q5.q5_rivers`, () => q5("rivers")],
  [`${L}.q5.q5_still`, () => q5("still")],
  [`${L}.open_response.open`, openQ],
  [`${L}.learn.read.read_p4`, readP4],
  ...["nails", "snail", "walk", "car"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
], "sk104-2");
