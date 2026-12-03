// SK-104 (designer 2, 03/12, lượt 7): hình giấy cắt bài 6 "Khoáng vật và tinh thể"
// (content/scientist/trai-dat-chuyen-dong/06-khoang-vat-va-tinh-the.md, brief "[hình vẽ]").
// Mẫu crystalZoom (zoomCircle + zoomWedge), crystalSites ở file này; hạt, tinh thể, đá ở kit57.mjs.
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai6.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, B56, T, LY, SC, M, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, uid,
  bandBetween, wobble, skyBand, roundWin, card, run, volcanoSection, volcano, lavaStream, steamWisp,
  grains, GRANITE, lattice, quartz, saltCube, graniteLump, fineRock, obsidian, magmaPocket, star5, annulus, lens,
} from "./kit57.mjs";

const L = "khoang-vat-va-tinh-the";

// ---------------------------------------------------------------------------
// crystalZoom: ô tròn phóng to (vành giấy dày, không nét) + dải nêm kem mờ nối về vật
export function zoomWedge(px, py, cx, cy, r) {
  const d = Math.hypot(cx - px, cy - py), a = Math.atan2(cy - py, cx - px), b = Math.asin(Math.min(0.99, r / d));
  const t1 = [px + Math.cos(a - b) * d * Math.cos(b), py + Math.sin(a - b) * d * Math.cos(b)];
  const t2 = [px + Math.cos(a + b) * d * Math.cos(b), py + Math.sin(a + b) * d * Math.cos(b)];
  return gD(pD(poly([[px, py], t1, [cx, cy], t2]), T.giay, ' opacity="0.55"'), "paperCut");
}
export function zoomCircle(cx, cy, r, inner, { bg = T.giay } = {}) {
  const id = uid("zc");
  return gD(cD(cx, cy, r + 14, T.giay_lom), "paperLift") + gD(cD(cx, cy, r + 5, T.giay_lom_deep), "paperCut") +
    `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs><g clip-path="url(#${id})">${rect(cx - r - 2, cy - r - 2, r * 2 + 4, r * 2 + 4, bg)}${inner(cx, cy, r)}</g>`;
}
const latticeIn = (cx, cy, r, step, opts = {}) => {
  const n = Math.ceil((r * 2) / step) + 2;
  return lattice(cx - (n / 2) * step + step / 2, cy - (n / 2) * step + step / 2, n, n, step, opts);
};
const bigGrains = (cx, cy, r, cell, seed = 3) => grains(cx - r - 10, cy - r - 10, r * 2 + 20, r * 2 + 20, cell, GRANITE, { seed, gapCol: "#5A524B", jitter: 0.5, inset: 0.95 });

// ---------------------------------------------------------------------------
function readP3() {
  const { W, H } = R32;
  let s = "";
  const cx = W * 0.66, cy = H * 0.5, r = H * 0.36;
  s += zoomWedge(W * 0.27, H * 0.36, cx, cy, r);
  s += saltCube(W * 0.25, H * 0.3, W * 0.12);
  s += zoomCircle(cx, cy, r, (x, y, rr) => latticeIn(x, y, rr, rr * 0.27), { bg: T.giay });
  return card(W, H, s, 5);
}

/** Núi lửa mặt cắt + dòng dung nham bên phải; trả về { svg, chamber, lava(t) }. */
function volcanoWithLava(W, H, { x, groundY, w, h, seed = 4 }) {
  let s = volcanoSection(W, H, { x, groundY, w, h, seed });
  const top = groundY + 6 - h, cw = w * 0.16;
  const xa = x + cw * 0.15, ya = top + h * 0.03, xb = x + w * 0.3, yb = groundY + 2;
  s += lavaStream(xa, ya, xb, yb, Math.max(10, w * 0.05), seed);
  const chamber = [x, groundY + (H - groundY) * 0.58, W * 0.15, (H - groundY) * 0.22];
  return { svg: s, chamber, lava: (t) => [xa + (xb - xa) * t, ya + (yb - ya) * t] };
}
function readP4() {
  const { W, H } = R32;
  const v = volcanoWithLava(W, H, { x: W * 0.36, groundY: H * 0.5, w: W * 0.56, h: H * 0.36, seed: 4 });
  let s = v.svg;
  const [chx, chy, crx] = v.chamber;
  const c1 = [W * 0.83, H * 0.72, H * 0.19], c2 = [W * 0.8, H * 0.24, H * 0.17];
  const [lx, ly] = v.lava(0.62);
  s += zoomWedge(chx + crx * 0.8, chy, ...c1) + zoomWedge(lx + 8, ly, ...c2);
  s += zoomCircle(...c1, (x, y, r) => bigGrains(x, y, r, r * 0.55, 7));
  s += zoomCircle(...c2, (x, y, r) => fineRock(x - r, y - r, r * 2, r * 2, { n: 140, seed: 3 }));
  return docLight(W, H, s, { bg: SC.skyPale, seed: 6 });
}
function think(k) {
  const { W, H } = R32;
  if (k === "big") return roundWin(W, H, (cx, cy, r) => bigGrains(cx, cy, r, r * 0.42, 11), { bg: "#5A524B" });
  if (k === "tiny") return roundWin(W, H, (cx, cy, r) => fineRock(cx - r, cy - r, r * 2, r * 2, { n: 420, seed: 5 }), { bg: M.basalt });
  return roundWin(W, H, (cx, cy, r) => obsidian(cx + r * 0.05, cy + r * 0.02, r * 0.78, { seed: 6 }), { bg: SC.card });
}

// ---------------------------------------------------------------------------
// Sắp xếp: năm thẻ vuông
function halfDome() {
  const { W, H } = SQ;
  let s = skyBand(W, H, SC.skyPale);
  const base = H * 0.74;
  const dome = `M${r2(W * 0.12)} ${r2(base)} C${r2(W * 0.16)} ${r2(H * 0.4)} ${r2(W * 0.38)} ${r2(H * 0.2)} ${r2(W * 0.6)} ${r2(H * 0.22)} L${r2(W * 0.66)} ${r2(H * 0.24)} L${r2(W * 0.67)} ${r2(base)} Z`;
  const cliff = poly([[W * 0.6, H * 0.22], [W * 0.66, H * 0.24], [W * 0.67, base], [W * 0.62, base]]);
  const lit = `M${r2(W * 0.18)} ${r2(base)} C${r2(W * 0.2)} ${r2(H * 0.46)} ${r2(W * 0.36)} ${r2(H * 0.27)} ${r2(W * 0.52)} ${r2(H * 0.25)} C${r2(W * 0.4)} ${r2(H * 0.33)} ${r2(W * 0.3)} ${r2(H * 0.5)} ${r2(W * 0.3)} ${r2(base)} Z`;
  // núi xa phía sau
  s += gD(pD(`M${r2(W * 0.45)} ${r2(base)} L${r2(W * 0.75)} ${r2(H * 0.44)} L${r2(W * 1.05)} ${r2(H * 0.58)} L${r2(W * 1.05)} ${r2(base)} Z`, "#A9B8BD"), "paperFlat");
  s += gD(pD(dome, "#9C978F")) + gD(pD(lit, "#C3BEB5"), "paperCut") + gD(pD(cliff, "#7D7973"), "paperCut");
  let streaks = "";
  for (let i = 0; i < 4; i++) streaks += rect(W * 0.625 + i * 9, H * 0.3 + i * 20, 4, H * 0.3, "#6C6862", ' opacity="0.6"');
  s += gD(streaks, "paperCut");
  // rừng thông
  const rand = rng(14);
  let back = "", front = "";
  for (let i = 0; i < 26; i++) {
    const x = -20 + i * (W + 40) / 25 + (rand() - 0.5) * 16, h = 110 + rand() * 70, y = base + 30 + rand() * 30, w = h * 0.36;
    const tri = poly([[x, y - h], [x + w, y], [x - w, y]]);
    if (i % 2) back += pD(tri, M.forestDeep); else front += pD(tri, M.forest);
  }
  s += gD(rect(-5, base + 10, W + 10, H, M.forestDeep), "paperFlat") + gD(back, "paperFlat") + gD(front, "paperFlat");
  let front2 = "";
  for (let i = 0; i < 18; i++) {
    const x = i * W / 17 + (rand() - 0.5) * 20, h = 140 + rand() * 60, y = H + 10, w = h * 0.36;
    front2 += pD(poly([[x, y - h], [x + w, y], [x - w, y]]), "#3E6430");
  }
  s += gD(front2, "paperE");
  return docLight(W, H, s, { bg: SC.skyPale, seed: 5 });
}
const LENS = [SQ.W * 0.82, SQ.H * 0.18, SQ.W * 0.09];
function arr(k) {
  const { W, H } = SQ;
  let s = "";
  if (k === "mountain") return halfDome();
  if (k === "pattern") s += lattice(W * 0.18, H * 0.18, 6, 6, W * 0.128, { A: [M.pC, M.pCDeep], B: [M.pD, M.pDDeep] });
  if (k === "grains") s += grains(-10, -10, W + 20, H + 20, W * 0.15, GRANITE, { seed: 21, gapCol: "#5A524B", jitter: 0.5, inset: 0.95 });
  if (k === "rock") s += graniteLump(W * 0.5, H * 0.55, W * 0.32, H * 0.25, 9, W * 0.05);
  if (k === "crystal") s += quartz(W * 0.5, H * 0.54, W * 0.24, H * 0.62, { rot: 8 });
  s += lens(...LENS);
  return card(W, H, s, 5);
}
function background() {
  const { W, H } = B56;
  const cols = ["#7D7973", "#9A958D", "#B8B1A4", "#D4C9B4", "#ECE1C8"];
  let s = "";
  cols.forEach((c, i) => {
    const y = (H * i) / 5;
    s += gD(rect(-5, y, W + 10, H / 5 + 6, c), i ? "paperFlat" : null);
    s += gD(annulus(W / 2, y + H / 10, (H / 10) * (0.8 - i * 0.12), 6, "#FFFFFF", { op: 0.18 }), "paperCut");
  });
  return docLight(W, H, s, { bg: cols[0], seed: 3 });
}

// ---------------------------------------------------------------------------
// Câu 5: crystalSites khung dọc
function sites(k) {
  const { W, H } = P45;
  const G = H * 0.46;
  let s = skyBand(W, G + 10, SC.skyPale);
  const wb = wobble(6, 3, 60);
  // biển bên phải (mặt nước thấp hơn đất một chút)
  const seaX = W * 0.7, wy = G + 14, sb = G + 120;
  const ss = (x) => { const t = Math.min(1, Math.max(0, (x - seaX + 30) / 90)); return t * t * (3 - 2 * t); };
  const land = (x) => G + wb(x) + (sb - G) * ss(x);
  s += gD(pD(bandBetween(-10, W + 10, land, () => H + 10), LY.crust.deep), "paperFlat");
  s += gD(pD(bandBetween(-10, W + 10, (x) => land(x) + 6, () => H + 10), LY.crust.face), "paperCut");
  s += gD(pD(bandBetween(-10, W + 10, (x) => G + (H - G) * 0.45 + Math.sin(x / 50) * 4, () => H + 10), "#B48C62"), "paperFlat");
  s += gD(pD(bandBetween(seaX - 20, W + 10, () => wy, (x) => Math.max(wy, land(x) + 2)), LY.sea.face), "paperFlat");
  let wv = "";
  for (let i = 0; i < 4; i++) wv += rect(seaX + 30 + i * 40, wy + 18 + (i % 2) * 22, 50, 6, LY.sea.light, ' rx="3"');
  s += gD(wv, "paperCut");
  // cỏ
  s += gD(pD(bandBetween(-10, seaX - 6, (x) => G - 3 + wb(x), (x) => G + 8 + wb(x)), SC.grass), "paperCut");
  // hồ nhỏ bên trái: nước + ba lớp bùn
  const lx0 = W * 0.02, lx1 = W * 0.26, ly = G + 4;
  const bowl = (y0, d) => `M${r2(lx0)} ${r2(y0)} Q${r2((lx0 + lx1) / 2)} ${r2(y0 + d * 2)} ${r2(lx1)} ${r2(y0)} Z`;
  M.mud.forEach((c, i) => { s += gD(pD(bowl(ly, 120 - i * 26), c), "paperFlat"); });
  s += gD(pD(bowl(ly, 38), LY.sea.light), "paperFlat") + gD(pD(bowl(ly + 2, 30), LY.sea.face), "paperCut");
  // núi lửa
  const vx = W * 0.47, vw = W * 0.5, vh = H * 0.3;
  s += volcano(vx, G + 6, vw, vh, { seed: 4 });
  const top = G + 6 - vh, cw = vw * 0.16;
  const xa = vx + cw * 0.15, ya = top + vh * 0.03, xb = seaX + 30, yb = wy + 4;
  s += lavaStream(xa, ya, xb, yb, 14, 4);
  s += steamWisp(xb + 14, wy - 4, 90, 3) + steamWisp(xb + 50, wy - 2, 70, 8);
  // ống dẫn + bể mác-ma
  const cy = H * 0.8;
  s += gD(pD(poly([[vx - 7, top + vh * 0.05], [vx + 7, top + vh * 0.05], [vx + 12, cy - 60], [vx - 12, cy - 60]]), LY.magma.deep), "paperFlat");
  s += magmaPocket(vx, cy, W * 0.2, H * 0.07);
  const STAR = { deep: [vx + W * 0.33, cy], slope: [xa + (xb - xa) * 0.5 + 6, ya + (yb - ya) * 0.5], sea: [xb + 4, yb - 6], mud: [(lx0 + lx1) / 2, ly + 70] }[k];
  s += star5(...STAR, W * 0.055);
  return docLight(W, H, s, { bg: SC.skyPale, seed: 4 });
}

// Câu mở: hai khung tròn
function openQ() {
  const { W, H } = R52;
  const r = H * 0.38;
  let s = zoomCircle(W * 0.3, H / 2, r, (x, y, rr) => bigGrains(x, y, rr, rr * 0.4, 17));
  s += zoomCircle(W * 0.7, H / 2, r, (x, y, rr) => fineRock(x - rr, y - rr, rr * 2, rr * 2, { n: 260, seed: 9 }));
  return card(W, H, s, 5);
}

await run([
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  ...["big", "tiny", "none"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["mountain", "pattern", "grains", "rock", "crystal"].map((k) => [`${L}.arrange.arrange_${k}`, () => arr(k)]),
  [`${L}.arrange.background_image`, background],
  ...["deep", "slope", "sea", "mud"].map((k) => [`${L}.q5.q5_${k}`, () => sites(k)]),
  [`${L}.open_response.open`, openQ],
], "sk104-6");
