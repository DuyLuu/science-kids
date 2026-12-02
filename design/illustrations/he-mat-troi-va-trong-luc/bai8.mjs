// SK-102 (designer 02/12, lượt 6): 31 hình giấy cắt bài 8 "Sao Hoả có sự sống không?"
// (content/scientist/he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai8.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, K, PAL, T, C, doc, docLight, gD, pD, cD, P, rect, ell, r2, rng, at, poly, mix, blob, tornBand,
  starField, sunArc, sunDisc, orbitBand, earth, nightHalf, fullMoon, planetOf, sunSky, leafyTree, hedgeRow, run, uid,
} from "./kit58.mjs";
import { ring } from "../he-mat-troi/lib.mjs";

const L = "sao-hoa-co-su-song-khong";

// ---------------------------------------------------------------------------
// Sơ đồ đoạn 2: Mặt Trời mép trái, ba cung quỹ đạo, Sao Kim, Trái Đất, Sao Hoả.
function readP2() {
  const { W, H } = R32;
  const cx = -300, cy = 342;
  let s = starField({ W, H, stars: [[930, 90, 12, "star"], [860, 600, 12, "star"], [560, 80, 4, "dot"], [420, 620, 4, "dot"], [990, 360, 4, "dot"], [700, 300, 4, "dot"]] });
  const radii = [570, 790, 1040];
  radii.forEach((r) => (s += orbitBand({ cx, cy, r, w: 9, opacity: 0.4 })));
  s += sunArc({ cx, cy, r: 380, fromDeg: -40, toDeg: 40, rays: 8 });
  const [vx, vy] = at(cx, cy, radii[0], -12), [ex, ey] = at(cx, cy, radii[1], 10), [mx, my] = at(cx, cy, radii[2], -5);
  s += planetOf("venus", vx, vy, 36) + earth({ cx: ex, cy: ey, R: 42, sunDeg: 180 + 10 }) + planetOf("mars", mx, my, 28);
  return doc(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Cảnh mặt đất đỏ dưới trời hồng (Sao Hoả, hay hành tinh đá giả định). Trả về chuỗi lớp; mid = chỗ thay đổi.
function marsGround(W, H, { horizon = 0.46, mid = "", sun = null } = {}) {
  const yH = H * horizon;
  let s = rect(0, 0, W, H, K.marsSky);
  if (sun) s += sun;
  // núi bàn xa, đồi gần
  s += gD(P(`M-10 ${r2(yH + 10)} L${r2(W * 0.08)} ${r2(yH - H * 0.08)} L${r2(W * 0.3)} ${r2(yH - H * 0.09)} L${r2(W * 0.36)} ${r2(yH + 4)} L${r2(W * 0.62)} ${r2(yH)} L${r2(W * 0.7)} ${r2(yH - H * 0.06)} L${r2(W * 0.9)} ${r2(yH - H * 0.05)} L${r2(W + 10)} ${r2(yH - H * 0.02)} L${r2(W + 10)} ${r2(H)} L-10 ${r2(H)} Z`, "#C98F72"), "paperFlat");
  s += gD(P(tornBand(-10, W + 10, yH, H + 10, 8, 3, 90), K.marsGround));
  s += gD(P(tornBand(-10, W + 10, yH + (H - yH) * 0.35, H + 10, 10, 4, 120), K.marsGround2), "paperFlat");
  s += mid;
  s += gD(P(tornBand(-10, W + 10, yH + (H - yH) * 0.78, H + 10, 10, 5, 140), K.marsGround3), "paperFlat");
  // đá vụn tiền cảnh
  const rand = rng(8);
  let rocks = "", rocksD = "";
  for (let i = 0; i < 9; i++) {
    const x = rand() * W, y = yH + (H - yH) * (0.15 + rand() * 0.8), r = 6 + ((y - yH) / (H - yH)) * 22;
    if (Math.abs(x - W / 2) < W * 0.22 && y < yH + (H - yH) * 0.7) continue;
    const pts = [];
    for (let k = 0; k < 6; k++) pts.push(at(x, y, r * (0.7 + rand() * 0.4), k * 60 + rand() * 20));
    rocksD += pD(blob(pts.map(([px, py]) => [px + r * 0.2, py + r * 0.25])), K.marsDeep);
    rocks += pD(blob(pts), K.marsLight);
  }
  s += gD(rocksD, "paperFlat") + gD(rocks, "paperFlat");
  return s;
}
// chỗ giữa cảnh (hõm, vũng, lòng sông) quanh (cx, cy)
function iceHollow(cx, cy, w, h) {
  return gD(ell(cx, cy, w * 0.55, h * 0.55, K.marsDeep)) + gD(ell(cx - 6, cy - 4, w * 0.47, h * 0.44, K.ice), "paperFlat") + gD(ell(cx - w * 0.15, cy - h * 0.1, w * 0.2, h * 0.14, K.iceShade), "paperCut") + gD(ell(cx + w * 0.18, cy + h * 0.05, w * 0.14, h * 0.1, "#FFFFFF"), "paperCut");
}
function seaPatch(W, H, yH) {
  const y = yH + (H - yH) * 0.22;
  let s = gD(P(`M-10 ${r2(y)} Q${r2(W * 0.3)} ${r2(y - 12)} ${r2(W * 0.55)} ${r2(y)} T${r2(W + 10)} ${r2(y)} L${r2(W + 10)} ${r2(H * 0.86)} Q${r2(W * 0.5)} ${r2(H * 0.78)} -10 ${r2(H * 0.86)} Z`, K.sea));
  let rip = "";
  const rand = rng(4);
  for (let i = 0; i < 14; i++) rip += ell(rand() * W, y + 30 + rand() * (H * 0.86 - y - 70), 26 + rand() * 20, 4, K.seaLight);
  return s + gD(rip, "paperCut");
}
function steamPool(cx, cy, w, h) {
  let s = gD(ell(cx, cy, w * 0.55, h * 0.5, K.marsDeep)) + gD(ell(cx - 4, cy - 3, w * 0.48, h * 0.42, "#6FA8C4"), "paperFlat");
  let b = "";
  [[-0.2, -0.05, 0.06], [0.12, 0.08, 0.05], [0.25, -0.1, 0.04], [-0.05, 0.12, 0.045]].forEach(([dx, dy, r]) => (b += cD(cx + dx * w, cy + dy * h, r * w, "#A9D0E0")));
  s += gD(b, "paperCut");
  // hơi nước: dải giấy trắng mờ cuộn lên (thân lượn, hai đầu tròn)
  let st = "";
  [[-0.18, 0], [0.04, 1], [0.24, 2]].forEach(([dx, k]) => {
    const x0 = cx + dx * w, y0 = cy - h * 0.2, n = 14, left = [], right = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, y = y0 - t * h * 2.4, off = Math.sin(t * Math.PI * 2.2 + k) * w * 0.07, ww = w * 0.06 * Math.sin(Math.PI * (0.1 + t * 0.85));
      left.push([x0 + off - ww, y]);
      right.push([x0 + off + ww, y]);
    }
    st += P(poly(left.concat(right.reverse())), "#FFFFFF", ' opacity="0.6"');
  });
  return s + gD(st, "paperCut");
}
// Lòng sông uốn lượn từ xa tới gần (dải hẹp dần về chân trời). fill = màu lòng sông.
function riverPath(W, H, yH, fill, { bank = null, wide = 1 } = {}) {
  const pts = [], pts2 = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, y = yH + 8 + (H - yH) * t * 1.02, x = W * 0.5 + Math.sin(t * Math.PI * 2.2 + 0.4) * W * 0.16 * (0.4 + t), half = (8 + 90 * t) * wide;
    pts.push([x - half, y]);
    pts2.push([x + half, y]);
  }
  const d = poly(pts.concat(pts2.reverse()));
  let s = "";
  if (bank) s += gD(P(poly(pts.map(([x, y], i) => [x - 10 - i * 1.5, y]).concat(pts2.slice().map(([x, y], i) => [x + 10 + (16 - i) * 1.5, y]))), bank), "paperFlat");
  s += gD(P(d, fill));
  return { s, left: pts, right: pts2 };
}
// đá xếp lớp hai bên lòng sông
function layeredRocks(x, y, w, h, flip = false) {
  let s = "";
  const cols = ["#B4603C", "#C9795A", "#A9542F"];
  for (let i = 0; i < 3; i++) {
    const yy = y - h * (i / 3), ww = w * (1 - i * 0.2);
    const x0 = flip ? x - ww : x;
    s += gD(rect(x0, yy - h / 3, ww, h / 3 + 2, cols[i], ' rx="6"'), i ? "paperFlat" : "paperE");
  }
  return s;
}
function plantsAlong(pts, every = 3, scale = 1) {
  let s = "";
  pts.forEach(([x, y], i) => {
    if (i % every || i < 2) return;
    const r = (10 + i * 2.2) * scale;
    s += gD(cD(x - r * 0.6, y - r * 0.4, r * 0.8, C.leafDeep) + cD(x + r * 0.5, y - r * 0.3, r * 0.75, C.leafDeep)) + gD(cD(x, y - r * 0.8, r * 0.85, C.leaf) + cD(x - r * 0.3, y - r * 1.1, r * 0.4, C.leafLight), "paperFlat");
  });
  return s;
}
function heatRibbons(W, H, yH) {
  let st = "";
  [0.15, 0.35, 0.58, 0.8].forEach((fx, k) => {
    const x0 = W * fx, y0 = yH + (H - yH) * 0.5, n = 14, left = [], right = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, y = y0 - t * H * 0.42, off = Math.sin(t * Math.PI * 3 + k) * 16, ww = 16 * (1 - t * 0.5) * Math.sin(Math.PI * (0.08 + t * 0.88));
      left.push([x0 + off - ww, y]);
      right.push([x0 + off + ww, y]);
    }
    st += P(poly(left.concat(right.reverse())), "#F2A15A", ' opacity="0.45"');
  });
  return gD(st, "paperCut");
}

// Ba hình Dừng lại nghĩ (3:2): cùng cảnh, chỉ khác chỗ nước.
function think(kind) {
  const { W, H } = R32;
  const yH = H * 0.46;
  let mid = "";
  if (kind === "ice") mid = iceHollow(W * 0.5, yH + (H - yH) * 0.5, W * 0.42, (H - yH) * 0.4);
  if (kind === "seas") mid = seaPatch(W, H, yH);
  if (kind === "boils") mid = steamPool(W * 0.5, yH + (H - yH) * 0.55, W * 0.28, (H - yH) * 0.28);
  return docLight(W, H, marsGround(W, H, { mid }));
}
// q3 (4:5): cùng cảnh, cùng bố cục (lòng sông giữa, đá xếp lớp hai bên); khác một chi tiết.
function q3(kind) {
  const { W, H } = P45;
  const yH = H * 0.42;
  let mid = "";
  const bed = "#D9A887";
  const sides = layeredRocks(20, yH + (H - yH) * 0.5, 220, 150) + layeredRocks(W - 20, yH + (H - yH) * 0.45, 220, 150, true);
  if (kind === "once_water") mid = riverPath(W, H, yH, bed).s + sides;
  if (kind === "rivers_now") mid = riverPath(W, H, yH, bed).s + riverPath(W, H, yH, K.sea, { wide: 0.78 }).s + sides;
  if (kind === "life_now") {
    const r = riverPath(W, H, yH, bed);
    mid = r.s + sides + plantsAlong(r.left, 3) + plantsAlong(r.right, 3);
  }
  let sun = null;
  if (kind === "hotter") {
    mid = riverPath(W, H, yH, bed).s + sides;
    sun = sunSky(W * 0.62, H * 0.16, 110, { rays: 14, rayLen: 0.32 });
  }
  let s = marsGround(W, H, { horizon: 0.42, mid, sun });
  if (kind === "hotter") s += heatRibbons(W, H, yH);
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// Sáu thẻ Chơi (vuông)
const SQS = [[110, 120, 12, "star"], [900, 140, 12, "star"], [130, 890, 11, "star"], [900, 880, 12, "star"], [512, 60, 4, "dot"], [60, 512, 4, "dot"], [960, 520, 4, "dot"], [520, 970, 4, "dot"]];
const arrangeSun = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: SQS }) + gD(cD(512, 512, 330, T.vang_hoe_light, ' opacity="0.18"'), "paperFlat") + gD(cD(512, 512, 290, T.vang_hoe_light, ' opacity="0.3"'), "paperFlat") + sunDisc({ cx: 512, cy: 512, r: 200, rays: 18 }), { seed: 4 });
function arrangeLiquid() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.grass);
  s += gD(P(`M-10 -10 L${W + 10} -10 L${W + 10} 260 Q700 300 512 240 Q300 180 -10 260 Z`, C.grassTop), "paperFlat");
  const band = (off, col, f = "paperE") => gD(P(`M${360 + off} -10 Q${180 + off} 300 ${430 + off} 520 Q${700 + off} 740 ${520 + off} ${H + 10} L${780 - off} ${H + 10} Q${920 - off} 720 ${640 - off} 480 Q${420 - off} 280 ${560 - off} -10 Z`, col), f);
  s += band(-26, C.grassDeep, "paperFlat") + band(0, K.sea) + band(40, K.seaLight, "paperFlat") + band(58, K.sea, "paperFlat");
  let glints = "";
  [[470, 120, 30], [380, 330, 36], [560, 560, 40], [700, 800, 44], [640, 940, 36]].forEach(([x, y, w]) => (glints += ell(x, y, w, 6, "#FFFFFF", ' opacity="0.8"')));
  s += gD(glints, "paperCut");
  let tufts = "";
  const rand = rng(6);
  for (let i = 0; i < 12; i++) {
    const x = i % 2 ? 80 + rand() * 200 : 760 + rand() * 220, y = 100 + rand() * 860;
    tufts += cD(x, y, 22 + rand() * 18, C.grassDeep) + cD(x - 8, y - 10, 14, C.leafLight);
  }
  s += gD(tufts, "paperFlat");
  return docLight(W, H, s);
}
function arrangeOrbit() {
  const { W, H } = SQ;
  const [ex, ey] = at(512, 512, 330, 40);
  return doc(W, H, starField({ W, H, stars: SQS }) + orbitBand({ cx: 512, cy: 512, r: 330, w: 10, opacity: 0.42 }) + sunDisc({ cx: 512, cy: 512, r: 90, rays: 14 }) + earth({ cx: ex, cy: ey, R: 62, sunDeg: 220 }), { seed: 4 });
}
function frog(x, y, s) {
  const body = blob([[x - s, y], [x - s * 0.8, y - s * 0.6], [x - s * 0.2, y - s * 0.85], [x + s * 0.5, y - s * 0.7], [x + s, y - s * 0.1], [x + s * 0.7, y + s * 0.3], [x - s * 0.6, y + s * 0.3]]);
  let o = gD(ell(x - s * 0.75, y + s * 0.2, s * 0.45, s * 0.2, "#4E7F32") + ell(x + s * 0.75, y + s * 0.2, s * 0.45, s * 0.2, "#4E7F32"));
  o += gD(pD(body, "#6FA046"));
  o += gD(ell(x, y + s * 0.05, s * 0.55, s * 0.22, "#B9D07E"), "paperCut");
  o += gD(cD(x - s * 0.35, y - s * 0.8, s * 0.26, "#6FA046") + cD(x + s * 0.35, y - s * 0.8, s * 0.26, "#6FA046"));
  o += gD(cD(x - s * 0.35, y - s * 0.82, s * 0.16, T.giay) + cD(x + s * 0.35, y - s * 0.82, s * 0.16, T.giay), "paperFlat") + gD(cD(x - s * 0.33, y - s * 0.82, s * 0.08, T.than_tre) + cD(x + s * 0.37, y - s * 0.82, s * 0.08, T.than_tre), "paperCut");
  return o;
}
function fish(x, y, s) {
  const body = blob([[x - s, y], [x - s * 0.3, y - s * 0.42], [x + s * 0.5, y - s * 0.3], [x + s * 0.75, y], [x + s * 0.5, y + s * 0.3], [x - s * 0.3, y + s * 0.42]]);
  const tail = poly([[x + s * 0.65, y], [x + s * 1.2, y - s * 0.4], [x + s * 1.1, y], [x + s * 1.2, y + s * 0.4]]);
  return gD(pD(tail, "#C9672F") + pD(body, "#E08A3C"), "paperFlat") + gD(cD(x - s * 0.6, y - s * 0.06, s * 0.08, T.than_tre), "paperCut");
}
function arrangeLife() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.sky);
  s += hedgeRow(-20, W + 20, 330, 50, 3);
  s += leafyTree(170, 420, 360, 4);
  s += gD(rect(-10, 330, W + 20, H, C.grassTop), "paperFlat");
  s += gD(ell(560, 700, 520, 260, C.grassDeep)) + gD(ell(560, 710, 480, 230, K.sea), "paperFlat");
  s += fish(700, 800, 52);
  s += gD(ell(560, 712, 480, 230, K.seaLight, ' opacity="0.35"'), "paperCut");
  // lá sen (đĩa có khía)
  const lily = (x, y, r, rot) => gD(pD(`M${x} ${y} L${r2(at(x, y, r, rot - 12)[0])} ${r2(at(x, y, r, rot - 12)[1])} A${r} ${r * 0.55} 0 1 1 ${r2(at(x, y, r, rot + 12)[0])} ${r2(at(x, y, r, rot + 12)[1])} Z`, "#5E9A45"), "paperFlat");
  s += lily(430, 640, 120, -60) + lily(720, 620, 70, 200);
  s += frog(430, 610, 62);
  // cỏ lau ven bờ
  let reeds = "";
  for (let i = 0; i < 7; i++) {
    const x = 860 + i * 18, h = 150 + (i % 3) * 40;
    reeds += P(poly([[x - 4, 560], [x + 4, 560], [x + 1, 560 - h], [x - 1, 560 - h]]), C.leafDeep);
  }
  s += gD(reeds, "paperFlat");
  return docLight(W, H, s);
}
function arrangeWarm() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.sky);
  s += sunSky(800, 200, 70, { rays: 12, rayLen: 0.3, pale: true });
  s += gD(ell(260, 220, 110, 30, T.giay, ' opacity="0.85"') + ell(300, 196, 70, 28, T.giay), "paperFlat");
  s += hedgeRow(-20, W + 20, 520, 46, 8);
  s += gD(P(tornBand(-10, W + 10, 520, H + 10, 6, 4, 70), C.grassTop)) + gD(P(tornBand(-10, W + 10, 660, H + 10, 6, 5, 80), C.grass)) + gD(P(tornBand(-10, W + 10, 840, H + 10, 6, 6, 90), C.grassDeep), "paperFlat");
  const rand = rng(3);
  let fl = "", fc = "";
  for (let i = 0; i < 16; i++) {
    const x = 40 + rand() * 940, y = 600 + rand() * 380, r = 10 + ((y - 600) / 380) * 12;
    const col = [C.flowerPink, T.giay, T.vang_hoe][i % 3];
    for (let k = 0; k < 5; k++) fl += cD(...at(x, y, r * 0.8, k * 72), r * 0.55, col);
    fc += cD(x, y, r * 0.4, i % 3 === 2 ? C.flowerPink : T.vang_hoe);
  }
  s += gD(fl, "paperFlat") + gD(fc, "paperCut");
  return docLight(W, H, s);
}
const arrangeDistance = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: [[420, 200, 12, "star"], [620, 820, 11, "star"], [500, 520, 4, "dot"], [380, 760, 4, "dot"], [640, 300, 4, "dot"]] }) +
  sunArc({ cx: -420, cy: 512, r: 560, fromDeg: -45, toDeg: 45, rays: 9 }) + earth({ cx: 830, cy: 512, R: 95, sunDeg: 180 }), { seed: 4 });

// ---------------------------------------------------------------------------
// q1 thẻ từ (1:1)
function atmoRing(cx, cy, R, t) {
  return gD(pD(ring(cx, cy, R, R + t), "#9FC8E6", ' fill-rule="evenodd" opacity="0.55"'), "paperFlat") + gD(pD(ring(cx, cy, R, R + t * 0.5), "#BFDDF0", ' fill-rule="evenodd" opacity="0.5"'), "paperCut");
}
const q1Atmosphere = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: SQS }) + atmoRing(512, 512, 280, 54) + earth({ cx: 512, cy: 512, R: 280, night: false }), { seed: 4 });
function q1Temperature() {
  const { W, H } = SQ;
  const x = 512;
  let s = gD(rect(x - 70, 100, 140, 820, "#D9D2C2", ' rx="70"'));
  s += gD(rect(x - 46, 124, 92, 700, "#EEF2F1", ' rx="46"'), "paperFlat");
  s += gD(cD(x, 800, 110, "#D9D2C2")) + gD(cD(x, 800, 88, T.do_son), "paperFlat");
  s += gD(rect(x - 22, 470, 44, 360, T.do_son, ' rx="22"'), "paperFlat");
  s += gD(rect(x - 34, 150, 14, 560, "#FFFFFF", ' rx="7" opacity="0.7"') + cD(x - 34, 770, 22, "#D9644A"), "paperCut");
  return docLight(W, H, s, { bg: T.giay });
}

// q2 (4:5)
const ST45 = [[110, 130, 12, "star"], [700, 140, 12, "star"], [110, 890, 11, "star"], [710, 880, 12, "star"], [420, 60, 4, "dot"], [420, 970, 4, "dot"]];
function q2Distance() {
  const { W, H } = P45;
  let s = starField({ W, H, stars: [[600, 160, 12, "star"], [500, 860, 11, "star"], [700, 760, 4, "dot"]] });
  s += sunArc({ cx: -420, cy: 512, r: 500, fromDeg: -45, toDeg: 45, rays: 9 });
  s += `<g opacity="0.32">${earth({ cx: 230, cy: 512, R: 54, sunDeg: 180 })}</g>`;
  s += earth({ cx: 450, cy: 512, R: 54, sunDeg: 180 });
  s += `<g opacity="0.32">${earth({ cx: 690, cy: 512, R: 54, sunDeg: 180 })}</g>`;
  return doc(W, H, s, { seed: 4 });
}
function q2Atmosphere() {
  const { W, H } = P45;
  const cx = 410, cy = 1900, R = 1300;
  let s = rect(0, 0, W, H, "#0B1220");
  s += starField({ W, H, stars: [[140, 140, 10, "star"], [660, 220, 10, "star"], [400, 90, 4, "dot"]] });
  [[300, "#2B4F86", 0.6], [230, "#3E6FA8", 0.7], [160, "#6E9FD0", 0.75], [90, "#A8CBEA", 0.8]].forEach(([t, c, o]) => (s += gD(cD(cx, cy, R + t, c, ` opacity="${o}"`), "paperFlat")));
  const id = uid("clipCurve");
  s += gD(cD(cx, cy, R, PAL.seaDeep));
  s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R - 6}"/></clipPath></defs><g clip-path="url(#${id})">${gD(cD(cx, cy, R - 6, PAL.sea), "paperFlat")}${gD(ell(220, 690, 170, 40, T.giay) + ell(520, 720, 210, 46, T.giay) + ell(760, 790, 140, 34, T.giay) + ell(120, 860, 150, 38, T.giay), "paperFlat")}${gD(ell(640, 900, 160, 60, PAL.land), "paperFlat")}</g>`;
  return doc(W, H, s, { seed: 4, bg: "#0B1220" });
}
const q2Moon = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: ST45 }) + earth({ cx: 250, cy: 512, R: 150, night: false }) + fullMoon(620, 512, 120), { seed: 4 });
function q2Tilt() {
  const { W, H } = P45;
  const cx = 560, cy = 512, R = 150, tilt = -35;
  const rodLen = R * 1.4, rw = 12;
  const tf = ` transform="rotate(${tilt} ${cx} ${cy})"`;
  let s = starField({ W, H, stars: ST45 });
  s += sunArc({ cx: -380, cy: 512, r: 520, fromDeg: -42, toDeg: 42, rays: 8 });
  s += gD(`<g${tf}>${rect(cx - rw / 2, cy - rodLen, rw, rodLen * 2, T.giay_lom)}${cD(cx, cy - rodLen, rw * 0.8, T.giay)}${cD(cx, cy + rodLen, rw * 0.8, T.giay)}</g>`);
  s += earth({ cx, cy, R, sunDeg: 180 });
  s += gD(`<g${tf} opacity="0.7">${rect(cx - rw * 0.4, cy - R * 0.98, rw * 0.8, R * 1.96, T.giay)}</g>`, "paperCut");
  return doc(W, H, s, { seed: 4 });
}

// q4 (4:3) và lựa chọn (4:5): các hành tinh cùng cỡ, cùng nền.
function q4() {
  const { W, H } = Q43;
  return doc(W, H, starField({ W, H, stars: [[900, 110, 12, "star"], [880, 650, 11, "star"], [700, 690, 4, "dot"]] }) + gD(cD(-160, 384, 560, "#E07A32")) + gD(cD(-172, 376, 520, "#EE9A45"), "paperFlat") + gD(cD(-190, 360, 440, "#F5B860"), "paperFlat") +
    gD(cD(500, 384, 46, "#8F8A84")) + gD(cD(496, 378, 41, "#ABA59E"), "paperFlat"), { seed: 4 });
}
const PR = 220;
function q4Planet(kind) {
  const { W, H } = P45;
  const cx = 410, cy = 512;
  let s = starField({ W, H, stars: ST45 });
  if (kind === "like_earth") s += earth({ cx, cy, R: PR, night: false });
  if (kind === "too_hot") {
    s += gD(cD(cx, cy, PR + 30, "#F0A050", ' opacity="0.25"'), "paperFlat") + gD(cD(cx, cy, PR, "#C9481F")) + gD(cD(cx - 8, cy - 10, PR * 0.93, "#E0662C"), "paperFlat");
    const id = uid("clipHot");
    let st = "";
    [[-0.5, -0.3, 0.5, 0.08], [0.1, 0.1, 0.6, 0.07], [-0.3, 0.45, 0.45, 0.06], [0.3, -0.5, 0.35, 0.06]].forEach(([dx, dy, l, w]) => (st += ell(cx + dx * PR, cy + dy * PR, l * PR, w * PR, "#F6B35A", ` transform="rotate(-20 ${r2(cx + dx * PR)} ${r2(cy + dy * PR)})"`)));
    s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${PR * 0.93}"/></clipPath></defs><g clip-path="url(#${id})">${gD(st, "paperCut")}</g>`;
  }
  if (kind === "frozen") {
    s += gD(cD(cx, cy, PR, "#B9D3DC")) + gD(cD(cx - 8, cy - 10, PR * 0.93, "#E6F0F2"), "paperFlat");
    const id = uid("clipIce");
    let cr = "";
    [[[-0.6, -0.2], [-0.2, -0.05], [0.1, -0.35]], [[-0.1, 0.3], [0.25, 0.15], [0.6, 0.4]], [[0.2, -0.6], [0.35, -0.2], [0.7, -0.15]]].forEach((pts) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        cr += P(poly([[cx + x0 * PR, cy + y0 * PR - 3], [cx + x1 * PR, cy + y1 * PR - 3], [cx + x1 * PR, cy + y1 * PR + 3], [cx + x0 * PR, cy + y0 * PR + 3]]), "#9DBFCB");
      }
    });
    s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${PR * 0.93}"/></clipPath></defs><g clip-path="url(#${id})">${gD(cr, "paperCut")}</g>`;
  }
  if (kind === "no_gravity") s += greyPlanet(cx, cy, PR) + drifting(cx, cy, PR, ["#8F8A84", "#ABA59E"]);
  return doc(W, H, s, { seed: 4 });
}
function greyPlanet(cx, cy, r) {
  let s = gD(cD(cx, cy, r, "#8F8A84")) + gD(cD(cx - r * 0.04, cy - r * 0.05, r * 0.93, "#ABA59E"), "paperFlat");
  let cr = "";
  [[-0.4, -0.3, 0.16], [0.3, 0.2, 0.2], [0.1, -0.5, 0.1], [-0.25, 0.45, 0.12], [0.55, -0.15, 0.09]].forEach(([dx, dy, rr]) => (cr += cD(cx + dx * r, cy + dy * r, rr * r, "#948E87") + cD(cx + dx * r - rr * r * 0.15, cy + dy * r - rr * r * 0.15, rr * r * 0.7, "#B7B1AA")));
  return s + gD(cr, "paperCut");
}
// đá (và băng) trôi ra xa bề mặt: nhỏ dần, mờ dần theo khoảng cách
function drifting(cx, cy, r, cols, ice = false) {
  let s = "";
  [[-40, 1.1, 0.07], [-40, 1.3, 0.05], [-40, 1.48, 0.035], [20, 1.12, 0.06], [20, 1.32, 0.045], [80, 1.1, 0.065], [80, 1.3, 0.045], [150, 1.14, 0.06], [150, 1.36, 0.04], [210, 1.1, 0.05], [210, 1.28, 0.035]].forEach(([deg, k, sz], i) => {
    const [x, y] = at(cx, cy, r * k, deg + (i % 2) * 8);
    const rr = r * sz;
    const pts = [];
    for (let j = 0; j < 6; j++) pts.push(at(x, y, rr * (0.75 + ((i + j) % 3) * 0.15), j * 60 + i * 13));
    const c = ice && i % 3 === 0 ? K.ice : cols[i % 2];
    s += `<g opacity="${r2(1.25 - k * 0.5)}">${gD(pD(blob(pts), c), "paperFlat")}</g>`;
  });
  return s;
}

// q5 (4:5)
function marsBall(cx, cy, r, { deep = false } = {}) {
  return planetOf("mars", cx, cy, r) + (deep ? gD(cD(cx, cy, r * 0.88, "#A8361C", ' opacity="0.55"'), "paperCut") : "");
}
function q5FarThin() {
  const { W, H } = P45;
  let s = starField({ W, H, stars: ST45 });
  s += sunArc({ cx: -150, cy: 512, r: 190, fromDeg: -40, toDeg: 40, rays: 6 });
  s += atmoRing(560, 512, 150, 10) + marsBall(560, 512, 150);
  return doc(W, H, s, { seed: 4 });
}
function q5Red() {
  const { W, H } = P45;
  let s = starField({ W, H, stars: ST45 });
  let rays = "";
  for (let i = 0; i < 14; i++) {
    const d = (360 / 14) * i, b0 = at(410, 512, 250, d - 4), b1 = at(410, 512, 250, d + 4), tip = at(410, 512, 330, d);
    rays += P(poly([b0, tip, b1]), "#F4DFA0", ' opacity="0.8"');
  }
  s += gD(rays, "paperFlat") + gD(cD(410, 512, 230, "#8E2A16")) + gD(cD(402, 504, 214, "#B23A1E"), "paperFlat") + gD(ell(340, 450, 90, 40, "#C8502C", ' transform="rotate(-25 340 450)"'), "paperCut");
  return doc(W, H, s, { seed: 4 });
}
const q5NoGravity = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: ST45 }) + marsBall(410, 512, 200) + drifting(410, 512, 200, [K.marsLight, K.marsDeep], true), { seed: 4 });
function q5Spin() {
  const { W, H } = P45;
  let s = starField({ W, H, stars: ST45 });
  s += marsBall(410, 512, 190);
  // dải giấy mờ cong quanh xích đạo (vành elip mảnh, nửa trước đè lên)
  [[250, 50, 0.45], [290, 70, 0.32], [330, 92, 0.22]].forEach(([a, b, o]) => {
    s += gD(pD(`M${410 - a} 512 A${a} ${b} 0 0 0 ${410 + a} 512 L${410 + a - 14} 512 A${a - 14} ${b - 8} 0 0 1 ${410 - a + 14} 512 Z`, T.giay_lom, ` opacity="${o}"`), "paperFlat");
  });
  return doc(W, H, s, { seed: 4 });
}

// Câu hỏi mở (5:2): hành tinh xám trơ trụi đầy hố, Mặt Trời mép trái.
const openQ = () => doc(R52.W, R52.H, starField({ W: R52.W, H: R52.H, stars: [[330, 60, 11, "star"], [950, 70, 12, "star"], [960, 340, 10, "star"], [430, 350, 4, "dot"]] }) + sunArc({ cx: -300, cy: 205, r: 420, fromDeg: -30, toDeg: 30, rays: 5 }) + greyPlanet(690, 205, 125) + nightHalf({ cx: 690, cy: 205, r: 125, sunDeg: 180 }), { seed: 5 });

// Từ vựng rover (4:3): xe tự hành sáu bánh, cột camera cao, trên đất đỏ.
function rover() {
  const { W, H } = Q43;
  let s = marsGround(W, H, { horizon: 0.5 });
  const x = 512, gy = 590;
  const wheel = (wx) => gD(cD(wx, gy, 44, "#3E3A36")) + gD(cD(wx, gy, 20, "#8E8A84"), "paperFlat");
  // càng nối bánh
  s += gD(P(poly([[x - 230, gy - 6], [x - 60, gy - 120], [x - 40, gy - 106], [x - 214, gy + 8]]), "#6E6A64") + P(poly([[x + 230, gy - 6], [x + 40, gy - 120], [x + 60, gy - 132], [x + 246, gy + 4]]), "#6E6A64"));
  s += wheel(x - 230) + wheel(x - 10) + wheel(x + 220);
  // thân
  s += gD(rect(x - 200, gy - 190, 400, 90, "#E6E1D6", ' rx="8"'));
  s += gD(rect(x - 200, gy - 120, 400, 20, "#B9B3A8"), "paperFlat");
  s += gD(rect(x - 170, gy - 214, 160, 26, "#8E8A84", ' rx="5"') + rect(x + 60, gy - 210, 110, 22, "#C9A44E", ' rx="4"'), "paperFlat");
  // cột camera và đầu
  s += gD(rect(x + 120, gy - 400, 20, 210, "#B9B3A8"));
  s += gD(rect(x + 80, gy - 450, 110, 60, "#E6E1D6", ' rx="8"')) + gD(rect(x + 96, gy - 432, 26, 24, "#3E3A36", ' rx="4"') + rect(x + 132, gy - 432, 26, 24, "#3E3A36", ' rx="4"'), "paperCut");
  // cần máy phía trước
  s += gD(P(poly([[x - 200, gy - 140], [x - 270, gy - 200], [x - 256, gy - 212], [x - 190, gy - 156]]), "#B9B3A8") + cD(x - 268, gy - 210, 18, "#8E8A84"), "paperFlat");
  return docLight(W, H, s);
}

const jobs = [
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_ice`, () => think("ice")],
  [`${L}.learn.read.read_think_seas`, () => think("seas")],
  [`${L}.learn.read.read_think_boils`, () => think("boils")],
  [`${L}.arrange.arrange_sun`, arrangeSun],
  [`${L}.arrange.arrange_liquid`, arrangeLiquid],
  [`${L}.arrange.arrange_orbit`, arrangeOrbit],
  [`${L}.arrange.arrange_life`, arrangeLife],
  [`${L}.arrange.arrange_warm`, arrangeWarm],
  [`${L}.arrange.arrange_distance`, arrangeDistance],
  [`${L}.q1.q1_atmosphere`, q1Atmosphere],
  [`${L}.q1.q1_temperature`, q1Temperature],
  [`${L}.q2.q2_distance`, q2Distance],
  [`${L}.q2.q2_atmosphere`, q2Atmosphere],
  [`${L}.q2.q2_moon`, q2Moon],
  [`${L}.q2.q2_tilt`, q2Tilt],
  [`${L}.q3.q3_once_water`, () => q3("once_water")],
  [`${L}.q3.q3_rivers_now`, () => q3("rivers_now")],
  [`${L}.q3.q3_life_now`, () => q3("life_now")],
  [`${L}.q3.q3_hotter`, () => q3("hotter")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_too_hot`, () => q4Planet("too_hot")],
  [`${L}.q4.q4_frozen`, () => q4Planet("frozen")],
  [`${L}.q4.q4_like_earth`, () => q4Planet("like_earth")],
  [`${L}.q4.q4_no_gravity`, () => q4Planet("no_gravity")],
  [`${L}.q5.q5_far_thin`, q5FarThin],
  [`${L}.q5.q5_red`, q5Red],
  [`${L}.q5.q5_no_gravity`, q5NoGravity],
  [`${L}.q5.q5_spin`, q5Spin],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.rover`, rover],
];

await run(jobs, "sk102-b8");
