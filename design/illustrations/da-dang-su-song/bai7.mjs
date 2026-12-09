// SK-107 (designer 2, 05/12): hình giấy cắt bài 7 "Khoá phân loại" (content/scientist/da-dang-su-song/07-khoa-phan-loai.md,
// brief "[hình vẽ]"; mảnh riêng ở kit58.mjs). Nhánh khoá = dải giấy rẽ hai, không mũi tên, không chữ, không dấu hỏi.
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai7.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, BG56, R85, R21, V, T, D, M, FROG, LIZ, doc, card, roundWin, g, P, circ, ell, rect, rng, mix, tornBand,
  lensDisc, rod, yeast, alga, diatom, earthworm, spider, scorpion, beetleSide, hedgehog, leaf, log, stone, seed, tableTop,
  paperSheet, plate, paperCup, pencil, sunDisc, wave, rib, at, groundBand, bee, butterfly, mushroom, fern, frogSide,
  lizardSide, lilyPad, mouldThreads, run,
} from "./kit58.mjs";
import { rabbitA, leafCut, D as D14 } from "./kit14.mjs";
import { flower5 } from "../cay-song-the-nao/kit69.mjs";
import { germBean, soilCard } from "../vong-doi-va-sinh-san/kit58.mjs";
import { mk as mkL, poly, blob, eye as eyeL } from "../vong-doi-va-sinh-san/kit14.mjs";

const L = "khoa-phan-loai";

// ---------------------------------------------------------------------------
// Bốn con vật của khoá: ong, bướm, nhện, giun (mỗi con vừa ô ~ 1 đơn vị u)
const BFLY = { col: "#D98A3E", deep: "#9A5220" };
const A4 = {
  bee: (x, y, u, o = {}) => (o.glow ? g(ell(x + u * 0.05, y - u * 0.35, u * 0.42, u * 0.3, M.glow), "paperFlat") : "") + bee(x, y, u / 95),
  butterfly: (x, y, u, o = {}) => (o.glow ? g(ell(x, y, u * 0.5, u * 0.4, M.glow), "paperFlat") : "") + butterfly(x, y, u / 120, BFLY),
  spider: (x, y, u) => spider(x, y, u / 175, { rot: -90 }),
  worm: (x, y, u) => earthworm(wave(x - u * 0.45, y, u * 0.9, 0, u * 0.1, 1.5, 14), u * 0.11),
};
const ORDER = ["bee", "butterfly", "spider", "worm"];
/** Dải giấy nhánh: từ (x0,y0) xuống rẽ hai tới (xl,y1) và (xr,y1). */
function split(x0, y0, xl, xr, y1, w = 18, col = "#C9A865") {
  const ym = y0 + (y1 - y0) * 0.45;
  return g(rib([[x0, y0], [x0, ym]], w, w, col, 4) + rib([[x0, ym], [(x0 + xl) / 2, ym + (y1 - ym) * 0.4], [xl, y1]], w, w * 0.8, col, 6) + rib([[x0, ym], [(x0 + xr) / 2, ym + (y1 - ym) * 0.4], [xr, y1]], w, w * 0.8, col, 6), "paperFlat");
}
function keySplitRead() {
  const { W, H } = R32;
  let s = "";
  const u = 120;
  s += g(rect(W * 0.2, H * 0.06, W * 0.6, H * 0.28, V.creamDeep, ' rx="20"'), "paperFlat");
  ORDER.forEach((k, i) => { s += A4[k](W * (0.28 + i * 0.148), H * 0.22, u * 0.9); });
  s += split(W * 0.5, H * 0.34, W * 0.27, W * 0.73, H * 0.6);
  s += g(rect(W * 0.08, H * 0.6, W * 0.38, H * 0.32, V.creamDeep, ' rx="20"') + rect(W * 0.54, H * 0.6, W * 0.38, H * 0.32, V.creamDeep, ' rx="20"'), "paperFlat");
  s += A4.bee(W * 0.19, H * 0.8, u) + A4.butterfly(W * 0.36, H * 0.76, u) + A4.spider(W * 0.65, H * 0.76, u) + A4.worm(W * 0.83, H * 0.78, u);
  return card(W, H, s);
}
/** Thẻ xếp thứ tự q2 (vuông): stage list | feature | question | repeat | done. */
function keyStage(stage) {
  const { W, H } = SQ;
  let s = "";
  const u = 205;
  if (stage === "list" || stage === "feature") {
    s += g(rect(W * 0.04, H * 0.36, W * 0.92, H * 0.3, V.creamDeep, ' rx="24"'), "paperFlat");
    ORDER.forEach((k, i) => { const o = { glow: stage === "feature" }; const body = A4[k](W * (0.15 + i * 0.235), H * 0.52, u, o); s += stage === "feature" && (k === "spider" || k === "worm") ? `<g opacity="0.45">${body}</g>` : body; });
  }
  if (stage === "question") {
    s += split(W * 0.5, H * 0.06, W * 0.26, W * 0.74, H * 0.44, 22);
    s += g(rect(W * 0.03, H * 0.44, W * 0.45, H * 0.36, V.creamDeep, ' rx="24"') + rect(W * 0.52, H * 0.44, W * 0.45, H * 0.36, V.creamDeep, ' rx="24"'), "paperFlat");
    s += A4.bee(W * 0.15, H * 0.64, u) + A4.butterfly(W * 0.37, H * 0.6, u) + A4.spider(W * 0.64, H * 0.6, u) + A4.worm(W * 0.86, H * 0.62, u * 0.9);
  }
  if (stage === "repeat" || stage === "done") {
    s += split(W * 0.5, H * 0.04, W * 0.26, W * 0.74, H * 0.3, 20);
    s += split(W * 0.26, H * 0.3, W * 0.13, W * 0.38, H * 0.56, 16) + split(W * 0.74, H * 0.3, W * 0.62, W * 0.87, H * 0.56, 16);
    const xs = [0.13, 0.38, 0.62, 0.87];
    if (stage === "done") for (const x of xs) s += g(circ(W * x, H * 0.72, W * 0.11, V.creamDeep), "paperFlat");
    else s += g(rect(W * 0.03, H * 0.58, W * 0.45, H * 0.3, V.creamDeep, ' rx="24"') + rect(W * 0.52, H * 0.58, W * 0.45, H * 0.3, V.creamDeep, ' rx="24"'), "paperFlat");
    const y = stage === "done" ? 0.72 : 0.73;
    ORDER.forEach((k, i) => { s += A4[k](W * xs[i], H * y, u * 0.9); });
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Ba ếch cùng loài; Dừng lại nghĩ (lá súng)
function threeFrogs() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#E6EEE4");
  s += g(P(tornBand(-20, W + 20, H * 0.72, H + 20, 6, 3), "#9CC3CC"), "paperE");
  s += g(P(tornBand(-20, W + 20, H * 0.56, H * 0.76, 8, 5), V.grassTop), "paperFlat");
  s += frogSide(W * 0.2, H * 0.68, 0.7, { col: FROG.green }) + frogSide(W * 0.5, H * 0.7, 1.25, { col: FROG.green }) + frogSide(W * 0.81, H * 0.7, 1.25, { col: FROG.grey });
  return doc(W, H, s);
}
function lilyThink(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#9CC3CC");
    s += lilyPad(cx, cy + r * 0.35, r * 0.8, r * 0.3);
    if (kind === "easy") s += frogSide(cx, cy + r * 0.3, 1.1, { col: FROG.green });
    if (kind === "varies") s += frogSide(cx - r * 0.34, cy + r * 0.3, 0.95, { col: FROG.green }) + frogSide(cx + r * 0.36, cy + r * 0.3, 0.95, { col: FROG.grey });
    if (kind === "big") s += frogSide(cx - 10, cy + r * 0.34, 1.9, { col: FROG.green });
    return s;
  });
}

// ---------------------------------------------------------------------------
// Bốn lá (đoạn 5, câu mở): xếp hai lần thành hai cặp
const LV = {
  round: (x, y, k) => leafCut(x, y, 150 * k, 120 * k, -90, "round", D14.leaf.a),
  long: (x, y, k) => leafCut(x, y, 190 * k, 62 * k, -90, "jagged", D14.leaf.b),
  lobed: (x, y, k) => leafCut(x, y, 160 * k, 150 * k, -90, "lobed", D14.leaf.c),
  needle: (x, y, k) => leafCut(x, y, 190 * k, 16 * k, -90, "smooth", D14.leaf.d, { vein: false }),
};
function leafKey() {
  const { W, H } = R21;
  let s = "";
  const row = (y, order) => {
    let o = g(rect(W * 0.06, y - H * 0.4, W * 0.4, H * 0.4, V.creamDeep, ' rx="18"') + rect(W * 0.54, y - H * 0.4, W * 0.4, H * 0.4, V.creamDeep, ' rx="18"'), "paperFlat");
    const xs = [0.16, 0.36, 0.64, 0.84];
    order.forEach((k, i) => { o += LV[k](W * xs[i], y - H * 0.04, 1.08); });
    return o;
  };
  s += row(H * 0.47, ["round", "needle", "long", "lobed"]); // mép trơn | mép có răng/thuỳ
  s += row(H * 0.95, ["round", "lobed", "long", "needle"]); // lá rộng | lá hẹp
  return card(W, H, s);
}
function fourLeavesPhoto() {
  const { W, H } = Q43;
  let s = tableTop(W, H, 5);
  const xs = [0.17, 0.39, 0.61, 0.83];
  ["round", "long", "lobed", "needle"].forEach((k, i) => { s += LV[k](W * xs[i], H * 0.78, 1.7); });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// w2 lựa chọn (4:5 khung tròn)
function w2(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2");
    const gy = cy + r * 0.5;
    if (kind === "algae") return lensDisc(cx, cy, r * 0.92, (x, y) => alga(x - 110, y + 60, 50) + alga(x - 40, y + 140, 40) + alga(x + 120, y + 90, 46) + diatom(x + 10, y - 60, 120));
    s += g(P(tornBand(cx - r - 20, cx + r + 20, gy, cy + r + 20, 6, 3), kind === "animals" ? V.grassTop : D.soil), "paperFlat");
    if (kind === "fungi") s += log(cx - r * 0.75, cx + r * 0.75, gy + 20, 80, { moss: false }) + mushroom(cx - 60, gy - 132, 190) + mushroom(cx + 90, gy - 136, 150, { lean: 8 });
    if (kind === "plants") {
      s += g(rib([[cx, gy + 10], [cx + 6, gy - 160], [cx, gy - 300]], 20, 12, D.leaf.b, 6), "paperE");
      s += leaf(cx + 4, gy - 120, 190, 100, -30, D.leaf.a) + leaf(cx + 4, gy - 200, 170, 90, 205, D.leaf.c) + leaf(cx, gy - 290, 160, 90, -70, D.leaf.a);
    }
    if (kind === "animals") s += rabbitA(cx - 30, gy + 10, 1.45);
    return s;
  });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi stack (vuông nền kem)
function playCard(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "frog") s += groundBand(W, H, H * 0.84) + frogSide(W * 0.52, H * 0.66, 2.2, { col: FROG.green, hop: true });
  if (kind === "fern") s += groundBand(W, H, H * 0.86, 4, D.soilLight) + fern(W * 0.5, H * 0.88, H * 0.8, { big: true });
  if (kind === "spider") s += groundBand(W, H, H * 0.86) + spider(W * 0.5, H * 0.52, 3.6, { rot: -90 });
  if (kind === "mushroom") s += groundBand(W, H, H * 0.86, 5, D.litter) + log(W * 0.06, W * 0.94, H * 0.9, 120, { moss: true, seed: 8 }) + mushroom(W * 0.36, H * 0.9 - 236, 300, { lean: -10 }) + mushroom(W * 0.66, H * 0.9 - 240, 230, { lean: 12 });
  if (kind === "bacterium") s += lensDisc(W / 2, H / 2, 360, (cx, cy) => rod(cx - 120, cy - 120, 200, 60, 35) + rod(cx + 110, cy - 60, 220, 62, -55) + rod(cx - 40, cy + 150, 240, 64, 5));
  return card(W, H, s);
}
function background() {
  const { W, H } = BG56;
  const cols = ["#F2E9D2", "#F3E6B8", "#DCE6C6", "#D6E6E4", "#E3D3BC"];
  let s = "";
  cols.forEach((c, i) => { const y0 = (H / 5) * i - 10; s += g(P(tornBand(-20, W + 20, y0, y0 + H / 5 + 30, 7, 20 + i), c), "paperFlat"); });
  return doc(W, H, s, { bg: cols[0] });
}

// ---------------------------------------------------------------------------
// Thí nghiệm "Build a seed key"
const predWin = (inner) => () => roundWin(R32.W, R32.H, (cx, cy, r) => rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, V.cream) + inner(cx, cy, r));
const predFlat = predWin((cx, cy, r) => g(rect(cx - r, cy + r * 0.32, 2 * r, r, M.woodLight), "paperFlat") + seed(cx - r * 0.36, cy + r * 0.28, r * 0.5, "pumpkinEdge") + seed(cx + r * 0.38, cy + r * 0.04, r * 0.36, "bean", { col: M.seed.bean }));
const predPretty = predWin((cx, cy, r) => seed(cx, cy, r * 0.42, "sun", { rot: -20, sparkle: true }));
const predDark = predWin((cx, cy, r) => seed(cx - r * 0.3, cy, r * 0.32, "bean", { col: "#9C4A34" }) + seed(cx + r * 0.32, cy, r * 0.32, "bean", { col: "#86402E" }));
const SEEDS = [["bean", M.seed.bean], ["sun"], ["pumpkin"], ["corn"]];
function pile(x, y, kind, n, k = 1) {
  const rand = rng(x | 0);
  let s = "";
  for (let i = 0; i < n; i++) s += seed(x + (rand() - 0.5) * 80 * k, y + (rand() - 0.5) * 50 * k, (kind === "corn" ? 18 : 22) * k, kind, { rot: rand() * 360, col: kind === "bean" ? M.seed.bean : null });
  return s;
}
function expStep(n) {
  const { W, H } = R85;
  let s = tableTop(W, H, 4);
  if (n === 1) {
    s += plate(W * 0.5, H * 0.52, W * 0.36, H * 0.36);
    s += pile(W * 0.4, H * 0.4, "bean", 7) + pile(W * 0.6, H * 0.4, "sun", 7) + pile(W * 0.4, H * 0.64, "pumpkin", 6) + pile(W * 0.6, H * 0.64, "corn", 8);
    return doc(W, H, s);
  }
  s += paperSheet(W * 0.48, H * 0.52, W * 0.66, H * 0.8, { lines: n === 3 ? 2 : n === 4 ? 5 : n === 5 ? 5 : 0 });
  const big = 44;
  const sd = (x, y, i) => seed(x, y, i === 3 ? big * 0.8 : big, SEEDS[i][0], { col: SEEDS[i][1] ?? null, rot: i === 1 ? -20 : 0 });
  if (n === 2) [0.26, 0.42, 0.58, 0.74].forEach((x, i) => { s += sd(W * x, H * 0.6, i); });
  if (n === 3) s += sd(W * 0.26, H * 0.66, 1) + sd(W * 0.36, H * 0.66, 2) + sd(W * 0.6, H * 0.66, 0) + sd(W * 0.7, H * 0.66, 3);
  if (n === 4 || n === 5) {
    const spots = [[0.24, 0.62, 1], [0.4, 0.74, 2], [0.58, 0.62, 0], [0.72, 0.76, 3]];
    spots.forEach(([x, y, i], j) => { if (!(n === 5 && j === 3)) s += sd(W * x, H * y, i); });
    if (n === 5) s += paperCup(W * 0.76, H * 0.86, 110);
  }
  if (n >= 3) s += pencil(W * 0.86, H * 0.2, 260, 22, 100);
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// q3 thẻ từ có hình (vuông)
/** Gà mái đứng nhìn nghiêng (không ấp trứng). (x, y) điểm chạm đất; s = 1 ≈ cao 280. */
function henStand(x, y, s = 1, dir = 1) {
  const L = mkL(x, y, s, dir), COMB = "#B8452E", HEN = { face: "#B8763F", deep: "#8A5430", breast: "#D9A060" };
  let o = "";
  for (const lx of [-20, 24]) o += g(P(poly([L.pt(lx - 5, -80), L.pt(lx + 5, -80), L.pt(lx + 4, -4), L.pt(lx - 4, -4)]), "#D08A3A") + P(poly([L.pt(lx - 14, 0), L.pt(lx + 22, 0), L.pt(lx + 6, -10)]), "#D08A3A"), "paperCut");
  o += g(P(blob([L.pt(-110, -130), L.pt(-170, -230), L.pt(-130, -200), L.pt(-96, -180)]), HEN.deep) + P(blob([L.pt(-118, -120), L.pt(-186, -190), L.pt(-146, -160), L.pt(-100, -150)]), "#6E4228"), "paperFlat");
  o += g(P(blob([L.pt(-130, -120), L.pt(-110, -190), L.pt(-30, -220), L.pt(70, -200), L.pt(112, -150), L.pt(80, -90), L.pt(-30, -76), L.pt(-110, -84)]), HEN.face));
  o += g(P(blob([L.pt(30, -190), L.pt(100, -170), L.pt(100, -120), L.pt(40, -100), L.pt(20, -140)]), HEN.breast), "paperCut");
  o += g(P(blob([L.pt(-110, -140), L.pt(-60, -190), L.pt(20, -170), L.pt(0, -120), L.pt(-70, -104)]), HEN.deep), "paperFlat");
  o += g(P(blob([L.pt(60, -170), L.pt(90, -250), L.pt(124, -262), L.pt(134, -230), L.pt(110, -170)]), HEN.face), "paperFlat");
  o += g(circ(L.X(112), L.Y(-262), 36 * s, HEN.face), "paperE");
  o += g(circ(L.X(98), L.Y(-304), 13 * s, COMB) + circ(L.X(114), L.Y(-310), 14 * s, COMB) + circ(L.X(130), L.Y(-302), 12 * s, COMB), "paperFlat");
  o += g(P(poly([L.pt(140, -268), L.pt(172, -256), L.pt(140, -246)]), "#E2A52A"), "paperCut");
  o += g(P(blob([L.pt(134, -246), L.pt(146, -240), L.pt(142, -222), L.pt(132, -230)]), COMB), "paperCut");
  o += eyeL(L.X(122), L.Y(-270), 6 * s, { dir });
  return o;
}
/** Gà con lông tơ vàng đứng nhìn nghiêng. (x, y) điểm chạm đất; s = 1 ≈ cao 150. */
function chickStand(x, y, s = 1, dir = 1, seed = 3) {
  const L = mkL(x, y, s, dir), col = { face: "#F2D27A", deep: "#D6B052" };
  const fl = (cx, cy, rx, ry, n, amp, sd) => { const r = rng(sd), pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, k = 1 + (i % 2 ? amp : -amp * 0.4) + (r() - 0.5) * amp * 0.5; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return pts; };
  let o = "";
  for (const lx of [-14, 16]) o += g(P(poly([L.pt(lx - 4, -46), L.pt(lx + 4, -46), L.pt(lx + 4, -4), L.pt(lx - 4, -4)]), "#D08A3A") + P(poly([L.pt(lx - 12, 0), L.pt(lx + 20, 0), L.pt(lx + 6, -8)]), "#D08A3A"), "paperCut");
  const by = -92;
  o += g(P(blob(fl(L.X(0), L.Y(by), 62 * s, 50 * s, 22, 0.07, seed)), col.face));
  o += g(P(blob([L.pt(-52, by - 6), L.pt(-18, by - 28), L.pt(24, by - 16), L.pt(8, by + 18), L.pt(-38, by + 24)]), col.deep), "paperFlat");
  o += g(P(blob(fl(L.X(46), L.Y(by - 48), 32 * s, 30 * s, 14, 0.06, seed + 2)), col.face), "paperE");
  o += g(P(poly([L.pt(70, by - 58), L.pt(92, by - 50), L.pt(70, by - 42)]), "#E09A3A"), "paperCut");
  o += eyeL(L.X(56), L.Y(by - 56), 5.5 * s, { dir });
  return o;
}

function bank(kind) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#E8EFE2");
  if (kind === "identify") {
    s += g(P(tornBand(-20, W + 20, H * 0.78, H + 20, 6, 3), D.litter), "paperFlat") + log(W * 0.04, W * 0.62, H * 0.84, 100, { moss: true });
    s += beetleSide(W * 0.3, H * 0.64 - 2, 1.6);
    s += split(W * 0.8, H * 0.08, W * 0.68, W * 0.9, H * 0.34, 14) + split(W * 0.68, H * 0.34, W * 0.6, W * 0.76, H * 0.52, 12);
    s += g(circ(W * 0.76, H * 0.6, 62, V.cream), "paperE") + beetleSide(W * 0.76, H * 0.62, 0.62);
  }
  if (kind === "decompose") {
    s += g(rect(-5, -5, W + 10, H + 10, D.litter), "paperFlat");
    s += leaf(W * 0.1, H * 0.56, W * 0.82, W * 0.42, -14, "#8E6236", { holes: 3, edge: "#6E5236" });
    s += mouldThreads(W * 0.5, H * 0.46, 260, { n: 8, seed: 3, w: 9 });
  }
  // SK-147 (designer 09/12): thay pollinate, hibernate bằng germinate (hạt đậu nứt vỏ, rễ trắng, mầm xanh) và reproduce (gà mái đứng với ba gà con).
  if (kind === "germinate") {
    const gy = H * 0.4;
    s = soilCard(0, 0, W, H, gy, { wet: true, seed: 6, grass: false });
    s += germBean(W * 0.48, H * 0.6, 118, gy, "shoot", { rootLen: 230 });
  }
  if (kind === "reproduce") {
    s = rect(-5, -5, W + 10, H * 0.62, "#E9E3CB");
    s += g(P(tornBand(-20, W + 20, H * 0.6, H + 20, 7, 4), V.grassTop), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.72, H + 20, 7, 9), V.grass), "paperFlat");
    s += henStand(W * 0.7, H * 0.86, 1.55, -1);
    s += chickStand(W * 0.2, H * 0.9, 0.9, 1, 3) + chickStand(W * 0.36, H * 0.84, 0.78, 1, 5) + chickStand(W * 0.5, H * 0.92, 0.82, 1, 7);
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// q4: ếch và thằn lằn trên một hòn đá
function q4() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E8EFE2") + g(P(tornBand(-20, W + 20, H * 0.8, H + 20, 6, 3), V.grassTop), "paperFlat");
  s += stone(W * 0.5, H * 0.86, W * 0.86, H * 0.34);
  s += frogSide(W * 0.28, H * 0.53, 1.2, { col: FROG.green }) + lizardSide(W * 0.66, H * 0.54, 1.3, { col: LIZ.brown });
  return doc(W, H, s);
}
function q4opt(hi) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2");
    s += stone(cx, cy + r * 0.9, r * 1.9, r * 0.75);
    const green = hi === "green";
    s += frogSide(cx - r * 0.25, cy + r * 0.12, 1.45, { col: FROG.green, hi: green ? null : hi, dir: 1 });
    s += lizardSide(cx + r * 0.12, cy + r * 0.56, 1.3, { col: green ? LIZ.green : LIZ.brown, hi: green ? null : hi });
    return s;
  });
}

// ---------------------------------------------------------------------------
// q5: ong, bướm, nhện, bọ cạp
const star4 = (x, y, r) => g(P(`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`, M.sun), "paperCut");
const blk = { spider: M.spiderBlack, scorpion: M.scorpion };
function four(W, H, pos, hi = null) {
  let s = "";
  const u = Math.min(W, H) * 0.2;
  const dimIf = (cond, inner) => (cond ? `<g opacity="0.4">${inner}</g>` : inner);
  const [bx, by] = pos.bee, [fx, fy] = pos.bfly, [sx, sy] = pos.spider, [kx, ky] = pos.scorp;
  let bS = "", fS = "";
  if (hi === "wings") bS += g(ell(bx + u * 0.12, by - u * 0.42, u * 0.42, u * 0.34, M.glow), "paperFlat") , fS += g(ell(fx, fy, u * 0.8, u * 0.62, M.glow), "paperFlat");
  if (hi === "pretty") {
    fS += g(ell(fx, fy, u * 0.8, u * 0.62, M.glow), "paperFlat");
    for (const [a, d] of [[-30, 1.1], [40, 1.15], [150, 1.1], [215, 1.1], [100, 0.9]]) fS += star4(fx + Math.cos((a * Math.PI) / 180) * u * d, fy + Math.sin((a * Math.PI) / 180) * u * d * 0.8, u * 0.12);
  }
  if (hi === "legs") bS += g(ell(bx, by + u * 0.3, u * 0.42, u * 0.2, M.glow), "paperFlat");
  bS += bee(bx, by, u / 70);
  fS += butterfly(fx, fy, u / 75, BFLY);
  if (hi === "legs") fS += g(rib([[fx - 6, fy + u * 0.1], [fx - 30, fy + u * 0.55]], 6, 3, "#5E3A1E") + rib([[fx + 6, fy + u * 0.1], [fx + 30, fy + u * 0.55]], 6, 3, "#5E3A1E"), "paperFlat");
  let sS = "", kS = "";
  if (hi === "black") sS += g(circ(sx, sy, u * 0.78, M.glow), "paperFlat"), kS += g(ell(kx, ky, u * 1.05, u * 0.62, M.glow), "paperFlat");
  sS += spider(sx, sy, u / 120, { rot: -90, col: blk.spider, glowLegs: hi === "legs" });
  kS += scorpion(kx, ky, u / 130, { rot: 0, col: blk.scorpion, glowLegs: hi === "legs" });
  s += dimIf(hi === "black" || hi === "pretty", bS) + dimIf(hi === "black", fS) + dimIf(hi === "wings" || hi === "pretty", sS) + dimIf(hi === "wings" || hi === "pretty", kS);
  return s;
}
function q5() {
  const { W, H } = Q43;
  const y = H * 0.52;
  return card(W, H, groundBand(W, H, H * 0.82) + four(W, H, { bee: [W * 0.12, y], bfly: [W * 0.36, y], spider: [W * 0.62, y], scorp: [W * 0.87, y] }));
}
function q5opt(hi) {
  const { W, H } = R45;
  return card(W, H, four(W, H, { bee: [W * 0.27, H * 0.3], bfly: [W * 0.72, H * 0.28], spider: [W * 0.27, H * 0.72], scorp: [W * 0.7, H * 0.72] }, hi));
}

const N = (k) => `${L}.${k}`;
await run([
  [N("w2.w2_fungi"), () => w2("fungi")],
  [N("w2.w2_plants"), () => w2("plants")],
  [N("w2.w2_algae"), () => w2("algae")],
  [N("w2.w2_animals"), () => w2("animals")],
  [N("learn.read.read_p2"), keySplitRead],
  [N("learn.read.read_p4"), threeFrogs],
  [N("learn.read.read_p5"), leafKey],
  [N("learn.read.read_think_easy"), () => lilyThink("easy")],
  [N("learn.read.read_think_varies"), () => lilyThink("varies")],
  [N("learn.read.read_think_big"), () => lilyThink("big")],
  [N("arrange.arrange_frog"), () => playCard("frog")],
  [N("arrange.arrange_fern"), () => playCard("fern")],
  [N("arrange.arrange_spider"), () => playCard("spider")],
  [N("arrange.arrange_mushroom"), () => playCard("mushroom")],
  [N("arrange.arrange_bacterium"), () => playCard("bacterium")],
  [N("arrange.background_image"), background],
  [N("experiment.exp.exp_pred_flat"), predFlat],
  [N("experiment.exp.exp_pred_pretty"), predPretty],
  [N("experiment.exp.exp_pred_dark"), predDark],
  ...[1, 2, 3, 4, 5].map((n) => [N(`experiment.exp.exp_s${n}`), () => expStep(n)]),
  ...["list", "feature", "question", "repeat", "done"].map((k) => [N(`q2.q2_${k}`), () => keyStage(k)]),
  ...["identify", "decompose", "germinate", "reproduce"].map((k) => [N(`q3.q3_${k}`), () => bank(k)]),
  [N("q4"), q4],
  ...["scales", "backbone", "legs", "green", "eyes"].map((k) => [N(`q4.q4_${k}`), () => q4opt(k === "backbone" ? "spine" : k)]),
  [N("q5"), q5],
  ...["wings", "pretty", "legs", "black"].map((k) => [N(`q5.q5_${k}`), () => q5opt(k)]),
  [N("q6"), fourLeavesPhoto],
]);
