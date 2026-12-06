// SK-110 (designer 1, 05/12, lượt 9): mảnh giấy cắt và máy xuất cho bài 1–4 của Scientist #9 "Trái Đất đang nóng lên"
// (01-nhien-lieu-hoa-thach, 02-khi-nha-kinh, 03-bang-tan-nuoc-bien-dang, 04-sinh-vat-khi-trai-dat-nong-len).
// Bài vẽ ở bai1.mjs … bai4.mjs. Designer 2 (bài 5–8) có kit riêng; file này không import, không sửa kit của designer 2.
// Dùng lại (chỉ import, không sửa): ../vong-doi-va-sinh-san/kit14.mjs (nền, khung, mk, eye, meadow, tổ, chim non),
// ../lich-su-trai-dat-va-su-song/kit14.mjs (dương xỉ cây, khủng long cổ dài, san hô, hoá thạch lá, xương đùi),
// ../khi-hau-tren-trai-dat/kit14.mjs (thông, cọ, đồng hồ hẹn giờ), ../khi-hau-tren-trai-dat/kit57.mjs (cá bạc),
// ../bao-ve-thien-nhien/kit14.mjs (cáo, chim nhỏ, bướm, sồi), ../di-truyen-va-thich-nghi/kit13.mjs (đầu ngựa, dải nối),
// ../di-truyen-va-thich-nghi/kit46.mjs (sâu xanh, ong), ../trai-dat-chuyen-dong/kit14.mjs (núi lửa, cột tro).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên, không vạch đo;
// chiều sâu chỉ bằng lớp giấy chồng và bóng giấy paperE / paperLift / paperFlat / paperCut (nướng sẵn khi xuất JPEG).
// run() chặn stroke/gradient/text/marker. Đường đồ thị, trục, dải nối là dải giấy mảnh tô kín.
//
// Luật riêng SK-110 (`_topic.md › An toàn, Quy ước hình`): không bản đồ, không quả địa cầu, không đường viền đảo hay
// lục địa thật; không người, không tay; không nhà ngập, không con vật chết, gầy yếu, mắc kẹt; không nhãn, không logo.
//
// Mẫu dùng chung (theo `_topic.md › Quy ước hình`):
//   swampLayers   đầm lầy xưa + bốn lớp bùn có mẩu lá; lit = chỉ số lớp sáng lên (0 = trên cùng) | "all" | null
//   coalSwamp     rừng đầm lầy xưa (dương xỉ cây, cây vảy) + dải than bùn + vỉa than kẹp giữa đá xám
//   oilSea        mặt cắt biển xưa; stage: calm | full | live | sink | bury | squeeze | oil
//   coalLump      cục vật chất thang than: plants | peat | brown | black | shiny (thẻ `coalRank`)
//   heatBlanket   đồng cỏ + màn khí trên cao; hl: sun | ground | glow | trap | warm; kiểu q1/q5/open
//   twoValleys    thung lũng có sông; mode: frozen | green | warm | frost
//   airJars       hộp "mẫu không khí" trong suốt + bóng xám xanh (khí các-bô-níc)
//   warmLine      đồ thị đường: hai dải trục trơn + dải đỏ cam gấp khúc, không số, không nhãn
//   coastLevel    bờ biển nhìn ngang, mặt nước theo level; iceKinds; iceTwoPlaces; floatCup; lowCoast; coastShield
//   warmWorld, mountainBands, springBranch, coralStory, coralRing, butterflySpread, nestTree (bài 4)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, taperRibbon, sampleCurve, V, uid, doc, card,
  roundWin, halves, mk, eye, meadow, bush, nestWithEggs, chicksInNest, SQ, Q43, R45, R32, R52, BG56, R85,
} from "../vong-doi-va-sinh-san/kit14.mjs";
import { treeFern, sauropod, coral as coralBranch, fernFossil, femurFossil } from "../lich-su-trai-dat-va-su-song/kit14.mjs";
import { pine, timer } from "../khi-hau-tren-trai-dat/kit14.mjs";
import { fish as silverFish } from "../khi-hau-tren-trai-dat/kit57.mjs";
import { fox, songbird, butterfly as bflyTop, grassTuft } from "../bao-ve-thien-nhien/kit14.mjs";
import { horseHead, headDisc, link } from "../di-truyen-va-thich-nghi/kit13.mjs";
import { caterpillar, bee } from "../di-truyen-va-thich-nghi/kit46.mjs";
import { volcano, ashCloud } from "../trai-dat-chuyen-dong/kit14.mjs";

export {
  C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, taperRibbon, sampleCurve, V, uid, doc, card,
  roundWin, halves, mk, eye, meadow, bush, nestWithEggs, chicksInNest, SQ, Q43, R45, R32, R52, BG56, R85,
  treeFern, sauropod, coralBranch, fernFossil, femurFossil, pine, timer, silverFish, fox, songbird, bflyTop, grassTuft,
  horseHead, headDisc, link, caterpillar, bee, volcano, ashCloud,
};

export const R72 = { W: 740, H: 1024 }; // thẻ xếp dọc ~0,72:1

const c3 = (face, deep, light) => ({ face, deep, light });
export { c3 };
// ---------------------------------------------------------------------------
// Bảng màu (token style E pha màu tự nhiên dịu; ghi pha gì)
export const K = {
  cream: V.cream, creamDeep: V.creamDeep,
  sky: "#BFD8E0", // trời nhạt: chàm pha giấy
  skyWarm: "#F2DDB8", // trời ấm: vàng hoè pha giấy
  skyCold: "#D3E0E4",
  skyDusk: "#9A86A6", skyDuskLow: "#C99A8E", // chiều tối: chàm pha đỏ son nhạt
  sea: c3("#4F86AA", "#386A8E", "#7FB0CC"),
  seaDeep: c3("#2F5F80", "#244B68", "#467FA3"),
  seaPale: c3("#9CC3CC", "#6E9EAA", "#C4DCDF"),
  seaWarm: c3("#D9A27A", "#B98058", "#EDC39E"), // nước ửng cam
  ice: c3("#F2F5F4", "#C9D9DE", "#FFFFFF"),
  iceBlue: c3("#D4E6EC", "#A9C6D1", "#EAF3F5"),
  snow: "#F6F3EC",
  rock: c3("#8E867D", "#6C655E", "#ABA49B"),
  rockCool: c3("#8C9294", "#6C7274", "#AAB0B1"),
  rockLayers: ["#B4A894", "#9C9283", "#C6B9A0", "#8B8378", "#A9A08F", "#958A7A"],
  mud: ["#8A6A4A", "#755A3E", "#9A7A56", "#664E37"],
  peat: c3("#6E4A30", "#523622", "#8A6444"),
  coal: c3("#2B2826", "#1A1817", "#4A4643"),
  oil: c3("#3A2A20", "#241A14", "#5A4434"),
  gasPocket: c3("#E2DCCB", "#C4BCA8", "#F0ECE0"),
  plankton: ["#7FA85A", "#A9C46E", "#E3CC6A", "#5E8C4A"],
  fern: c3("#5E8C3E", "#44702E", "#86AE5E"),
  scale: c3("#6E7A4A", "#535E36", "#8E9A62"), scaleDot: "#4A5530",
  grass: c3("#9DBA6E", "#5F8445", "#B8CF8A"),
  grassDry: c3("#D9BF7F", "#B99C5E", "#E8D39C"),
  soil: c3("#A47D52", "#7F5E3C", "#C49F73"),
  wood: c3("#D9B98A", "#B8976A", "#E8D0A8"),
  stone: c3("#9E968C", "#7A736A", "#BDB5AA"),
  flame: c3("#E0763A", "#B4532A", "#F2B05A"), ember: "#F6C66C",
  smoke: c3("#9A9692", "#7E7A76", "#B7B3AE"),
  wisp: "#FFFFFF",
  sun: c3("#E9B733", "#C9931E", "#F4D06A"), sunCore: "#F7DD94", beam: "#F7E6A6",
  heat: c3("#E0764A", "#B4532A", "#F09A6A"), // dải hơi nóng đỏ cam
  veil: "#9CC6DA", veilDeep: "#6FA3BE", // màn khí: chàm pha giấy, đậm hơn trời
  co2: c3("#7E949C", "#5E747C", "#A3B6BC"), // bóng xám xanh
  jar: "#E4EEF0", jarEdge: "#C3D4D8",
  line: c3("#D9663A", "#B04A24", "#EE8E5E"), lineGrey: c3("#7E949C", "#5E747C", "#A3B6BC"),
  axis: "#8A6A48",
  paper: "#FBF6EA", paperShade: "#E6DCC5", graphite: "#59544F",
  coral: c3("#D98A55", "#B0683A", "#ECAE80"), coralWhite: c3("#F4F0E8", "#D8D2C6", "#FFFFFF"), coralRed: c3("#C9452E", "#9C3320", "#E26E54"),
  coralPale: c3("#E9CDB4", "#CFAF94", "#F4E2D2"),
  algae: "#5E9A4A", algaeLight: "#8CC06A",
  mangrove: c3("#4E7A3E", "#3A5E2E", "#6E9A56"), root: c3("#7A5E44", "#5C452F", "#977A5E"),
  marsh: c3("#A9B866", "#86994D", "#C8D28A"),
  blossom: c3("#F0B9B0", "#D99A90", "#F8D6D0"), blossomWhite: c3("#FBF6EE", "#E2D9CC", "#FFFFFF"),
  bark: c3("#6E4D31", "#523823", "#8A6646"),
  leaf: c3("#6F9A45", "#4F7A38", "#8FB45E"), leafOld: c3("#4E6E36", "#3A5428", "#66884A"),
  bfly: c3("#DC8A36", "#9A5220", "#F0B070"),
  pine: c3("#4E7A4A", "#3A5E38", "#6E9866"),
  forest: c3("#4F7F3A", "#3B6430", "#6E9A4E"),
  rice: c3("#9DBA5E", "#7A9A44", "#B8CF7E"),
  palmLeaf: "#5E9446", palmDeep: "#3F6E33",
  tape: "#F8F4EA", tapeShade: "#DDD6C6",
  glass: "#DCE8EC", glassDeep: "#AFC3CA", water: "#9CC7DD", waterTop: "#BFDDEB",
  fossilGrey: "#B8B6B0",
  ash: c3("#B9B5AE", "#97938C", "#D2CEC7"),
  sand: c3("#E3CB94", "#C9AE74", "#EFDDB2"),
  clay: c3("#9C9184", "#7C7266", "#B6AC9E"),
  moss: c3("#A2A950", "#7E8638", "#BEC472"),
};

// ---------------------------------------------------------------------------
// Tiện ích
export const dim = (c, k = 0.6, to = K.cream) => (typeof c === "string" ? mix(c, to, k) : { face: mix(c.face, to, k), deep: mix(c.deep, to, k), light: mix(c.light, to, k) });
export const band = (x0, x1, y, yb, col, seed, amp = 6, step = 60) => P(tornBand(x0, x1, y, yb, amp, seed, step), col);
export const clip = (inner, d) => { const id = uid("ck"); return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; };
export const clipRect = (inner, x, y, w, h) => clip(inner, `M${r2(x)} ${r2(y)} H${r2(x + w)} V${r2(y + h)} H${r2(x)} Z`);
export const tf = (x, y, inner, { s = 1, rot = 0, sx = null } = {}) => `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(sx ?? s)} ${r2(s)})">${inner}</g>`;
/** Dải mảnh đều (đường đồ thị, dải nối) theo điểm, bề rộng w. */
export const strip = (pts, w, col, per = 10) => P(taperRibbon(pts, w, w, per), col);
/** Dải lượn sóng (hơi nóng): từ (x0,y0) tới (x1,y1), biên độ amp, n sóng. */
export function wavyPts(x0, y0, x1, y1, amp, n = 2.5, steps = 24) {
  const pts = [], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  for (let i = 0; i <= steps; i++) { const t = i / steps, w = Math.sin(t * Math.PI * 2 * n) * amp; pts.push([x0 + dx * t + nx * w, y0 + dy * t + ny * w]); }
  return pts;
}
export const wavy = (x0, y0, x1, y1, amp, w0, w1, col, n = 2.5, op = 1) => P(taperRibbon(wavyPts(x0, y0, x1, y1, amp, n), w0, w1, 4), col, op < 1 ? ` opacity="${op}"` : "");
/** Đĩa Mặt Trời giấy: quầng tia + hai lớp đĩa. */
export function sunDisc(cx, cy, r, { rays = 12, k = 1, pale = false } = {}) {
  const c = pale ? dim(K.sun, 0.35) : K.sun;
  let rs = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * 360, [x1, y1] = at(cx, cy, r * 1.18, a - 7), [x2, y2] = at(cx, cy, r * (1.45 + 0.3 * k), a), [x3, y3] = at(cx, cy, r * 1.18, a + 7);
    rs += P(poly([[x1, y1], [x2, y2], [x3, y3]]), i % 2 ? c.light : c.face);
  }
  return g(rs, "paperFlat") + g(circ(cx + 3, cy + 4, r, c.deep) + circ(cx, cy, r * 0.96, c.face), "paperE") + g(circ(cx - r * 0.18, cy - r * 0.2, r * 0.55, pale ? dim(K.sunCore, 0.3) : K.sunCore, ' opacity="0.8"'), "paperCut");
}
/** Tia nắng: dải vàng kem thuôn từ S tới D (rộng w ở đích). */
export function beamP(S, D, w, { col = K.beam, op = 0.7 } = {}) {
  const dx = D[0] - S[0], dy = D[1] - S[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const w0 = w * 0.25;
  return P(poly([[S[0] + nx * w0, S[1] + ny * w0], [D[0] + nx * w, D[1] + ny * w], [D[0] - nx * w, D[1] - ny * w], [S[0] - nx * w0, S[1] - ny * w0]]), col, ` opacity="${op}"`);
}
/** Mây giấy trắng (hai lớp). */
export function cloudP(cx, cy, w, { col = "#FBF8F0", deep = "#D9D6CE", seed = 3 } = {}) {
  const rand = rng(seed); let b = "", f = "";
  const n = 4;
  for (let i = 0; i < n; i++) { const x = cx - w * 0.38 + (w * 0.76 * i) / (n - 1), r = w * (0.16 + rand() * 0.1) * (i === 1 || i === 2 ? 1.3 : 1); b += circ(x + 4, cy - r * 0.5 + 6, r, deep); f += circ(x, cy - r * 0.5, r, col); }
  b += rect(cx - w * 0.42 + 4, cy - w * 0.08 + 6, w * 0.84, w * 0.1, deep); f += rect(cx - w * 0.42, cy - w * 0.08, w * 0.84, w * 0.1, col);
  return g(b, "paperFlat") + g(f, "paperCut");
}
/** Mẩu lá nằm ngang (trong lớp bùn). */
export const leafBit = (x, y, L, rot, col) => tf(x, y, P(blob([[-L / 2, 0], [-L * 0.1, -L * 0.18], [L / 2, 0], [-L * 0.1, L * 0.18]]), col), { rot });
/** Chấm phù du: tròn, que, sao nhỏ. */
export function speck(x, y, r, kind, col) {
  if (kind === 0) return circ(x, y, r, col);
  if (kind === 1) return tf(x, y, P(blob([[-r * 1.8, 0], [0, -r * 0.6], [r * 1.8, 0], [0, r * 0.6]]), col), { rot: (x * 7) % 180 });
  let pts = [];
  for (let i = 0; i < 10; i++) { const a = i * 36 - 90, rr = i % 2 ? r * 0.5 : r * 1.3; pts.push(at(x, y, rr, a)); }
  return P(poly(pts), col);
}
export function specks(x0, y0, x1, y1, n, { seed = 5, r = 9, cols = K.plankton, k = 0 } = {}) {
  const rand = rng(seed); let s = "";
  for (let i = 0; i < n; i++) { const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0); s += speck(x, y, r * (0.7 + rand() * 0.6), Math.floor(rand() * 3), k ? mix(cols[i % cols.length], K.cream, k) : cols[i % cols.length]); }
  return g(s, "paperCut");
}

// ---------------------------------------------------------------------------
// Cây cổ: cây vảy (lân mộc) – thân thẳng có vân thoi, ngọn chẻ đôi xoè lá dài
export function scaleTree(x, gy, h, { seed = 4, col = K.scale } = {}) {
  const w = h * 0.07, top = gy - h * 0.72;
  let s = g(rect(x - w / 2 + 3, top + 4, w, h * 0.72, col.deep) + rect(x - w / 2, top, w, h * 0.72, col.face), "paperFlat");
  let dots = "";
  for (let yy = top + 14; yy < gy - 8; yy += w * 0.55) for (let k = -1; k <= 1; k += 2) dots += P(poly([[x + k * w * 0.22, yy - w * 0.16], [x + k * w * 0.22 + w * 0.12, yy], [x + k * w * 0.22, yy + w * 0.16], [x + k * w * 0.22 - w * 0.12, yy]]), K.scaleDot);
  s += g(dots, "paperCut", ' opacity="0.8"');
  // hai nhánh chẻ
  const br = (dx) => P(taperRibbon([[x, top + 6], [x + dx * 0.5, top - h * 0.1], [x + dx, top - h * 0.16]], w * 0.8, w * 0.45, 8), col.face);
  s += g(br(-h * 0.16) + br(h * 0.16), "paperFlat");
  const rand = rng(seed); let lv = "";
  for (const dx of [-h * 0.16, h * 0.16]) {
    const cx = x + dx, cy = top - h * 0.16;
    for (let i = 0; i < 12; i++) { const a = -180 + i * 16.4 + (rand() - 0.5) * 6, L = h * (0.1 + rand() * 0.05); lv += P(taperRibbon([[cx, cy], at(cx, cy, L * 0.6, a - 4), at(cx, cy, L, a + 6)], 7, 2, 6), i % 2 ? K.fern.face : K.fern.light); }
  }
  return s + g(lv, "paperFlat");
}

// ---------------------------------------------------------------------------
// BÀI 1
/** Mặt nước đầm lầy nông: dải nước xanh ô liu ở gy, dày wh. */
export const swampWater = (W, gy, wh, seed = 4, k = 0) => g(band(-20, W + 20, gy, gy + wh, dim("#6F8C7E", k), seed, 3) + band(-20, W + 20, gy + 8, gy + wh, dim("#87A294", k), seed + 2, 3), "paperFlat");
/** swampLayers: đầm lầy xưa trên, bốn lớp bùn dưới. lit: số (0 trên cùng) | "all" | null. */
export function swampLayers(W, H, { lit = null, seed = 7 } = {}) {
  const top = H * 0.4;
  let s = rect(-5, -5, W + 10, top + 20, K.skyWarm);
  // dương xỉ cây mọc trong nước nông
  s += treeFern(W * 0.22, top + 10, H * 0.42, { seed: 3 }) + treeFern(W * 0.72, top + 10, H * 0.5, { seed: 8 }) + treeFern(W * 0.47, top + 10, H * 0.34, { seed: 5 });
  s += swampWater(W, top - 6, 40, seed);
  const hs = (H - top - 30) / 4;
  const warm = ["#C98A4E", "#C98A4E", "#C98A4E", "#C98A4E"];
  for (let i = 0; i < 4; i++) {
    const y = top + 26 + i * hs;
    const on = lit === "all" || lit === i;
    const base = K.mud[i];
    const col = lit === null ? base : on ? mix(warm[i], "#E9B060", 0.25) : dim(base, 0.62);
    const deep = lit === null ? mix(base, "#3A2A1C", 0.25) : on ? "#A86A34" : dim(base, 0.5);
    s += g(band(-20, W + 20, y, H + 20, deep, seed + i * 5, 5) + band(-20, W + 20, y + 6, H + 20, col, seed + i * 5 + 2, 5), "paperFlat");
    // mẩu lá nằm ngang
    const rand = rng(seed * 3 + i); let lb = "";
    const lc = lit === null ? mix(K.fern.deep, base, 0.35) : on ? "#6E5A2A" : dim(mix(K.fern.deep, base, 0.4), 0.55);
    for (let k = 0; k < 4; k++) lb += leafBit(W * (0.12 + k * 0.25) + (rand() - 0.5) * 50, y + hs * 0.55, W * 0.08, (rand() - 0.5) * 24, lc);
    s += g(lb, "paperCut");
  }
  return doc(W, H, s, { bg: K.skyWarm });
}
/** Lớp đá xám xếp ngang (từ y tới đáy). */
export function rockStack(W, y, H, { seed = 11, k = 0, cols = K.rockLayers, n = 4 } = {}) {
  let s = ""; const hs = (H - y) / n;
  for (let i = 0; i < n; i++) s += g(band(-20, W + 20, y + i * hs, H + 20, dim(mix(cols[i % cols.length], "#4A4038", 0.2), k), seed + i * 3, 4) + band(-20, W + 20, y + i * hs + 5, H + 20, dim(cols[i % cols.length], k), seed + i * 3 + 1, 4), "paperFlat");
  return s;
}
/** coalSwamp: rừng đầm lầy xưa trên, than bùn và vỉa than dưới (3:2 hay 4:5). */
export function coalSwamp(W, H, { under = true, seed = 5 } = {}) {
  const top = under ? H * 0.5 : H * 0.78;
  let s = rect(-5, -5, W + 10, top + 20, K.skyWarm);
  s += scaleTree(W * 0.12, top + 8, H * (under ? 0.5 : 0.7), { seed: 2 }) + scaleTree(W * 0.84, top + 8, H * (under ? 0.56 : 0.78), { seed: 6 });
  s += treeFern(W * 0.36, top + 8, H * (under ? 0.4 : 0.55), { seed: 4 }) + treeFern(W * 0.62, top + 8, H * (under ? 0.46 : 0.62), { seed: 9 });
  s += scaleTree(W * 0.5, top + 8, H * (under ? 0.36 : 0.5), { seed: 3 });
  s += swampWater(W, top - 4, 40, seed);
  if (!under) return s;
  // than bùn: dải nâu xốp có mẩu cây
  const py = top + 34;
  s += g(band(-20, W + 20, py, H + 20, K.peat.deep, seed + 1, 5) + band(-20, W + 20, py + 6, H + 20, K.peat.face, seed + 2, 5), "paperFlat");
  const rand = rng(seed); let bits = "";
  for (let i = 0; i < 14; i++) bits += leafBit(rand() * W, py + 20 + rand() * (H * 0.1), 30 + rand() * 30, (rand() - 0.5) * 50, i % 2 ? K.peat.light : "#5E7A3A");
  s += g(bits, "paperCut", ' opacity="0.85"');
  // đá xám, vỉa than đen mỏng, đá xám
  const ry = py + H * 0.15;
  s += rockStack(W, ry, H + 10, { seed: seed + 4, n: 1 });
  const cy = ry + H * 0.09;
  s += g(band(-20, W + 20, cy, cy + H * 0.06, K.coal.deep, seed + 8, 3) + band(-20, W + 20, cy + 4, cy + H * 0.055, K.coal.face, seed + 9, 3), "paperFlat");
  s += g(band(-20, W + 20, cy + H * 0.055, H + 20, "#8E8678", seed + 10, 3) + band(-20, W + 20, cy + H * 0.06, H + 20, K.rockLayers[3], seed + 11, 3), "paperFlat");
  s += g(band(-20, W + 20, cy + H * 0.15, H + 20, K.rockLayers[4], seed + 12, 3), "paperFlat");
  return s;
}
/** oilSea: mặt cắt biển xưa. stage: calm | full | live | sink | bury | squeeze | oil. */
export function oilSea(W, H, stage = "full", { seed = 6 } = {}) {
  const sy = H * 0.12; // mặt nước
  const floor = stage === "calm" ? H + 40 : stage === "live" || stage === "sink" ? H * 0.78 : stage === "bury" ? H * 0.62 : H * 0.42;
  let s = rect(-5, -5, W + 10, sy + 20, K.skyWarm);
  s += sunDisc(W * 0.84, sy * 0.5, Math.min(W, H) * 0.05, { rays: 10 });
  // nước, bốn bậc đậm dần
  const wc = [K.seaPale.face, mix(K.seaPale.face, K.sea.face, 0.45), K.sea.face, K.sea.deep];
  for (let i = 0; i < 4; i++) s += g(band(-20, W + 20, sy + i * (floor - sy) / 4 + (i ? 0 : 0), H + 50, wc[i], seed + i, i ? 3 : 6), i ? "paperCut" : "paperFlat");
  // gợn mặt nước
  let rip = ""; const rr = rng(seed + 3);
  for (let i = 0; i < 5; i++) { const x = W * (0.08 + rr() * 0.84), y = sy + 18 + rr() * 20; rip += P(taperRibbon([[x - 40, y], [x, y - 3], [x + 40, y]], 5, 2, 6), K.seaPale.light); }
  s += g(rip, "paperCut", ' opacity="0.8"');
  const nearTop = stage === "full" || stage === "live" || stage === "sink" || stage === "calm";
  if (stage !== "calm") {
    if (nearTop) s += specks(W * 0.03, sy + 34, W * 0.97, sy + (floor - sy) * (stage === "live" ? 0.42 : 0.3), stage === "live" ? 70 : 46, { seed: seed + 5, r: Math.min(W, H) * 0.012 });
    if (stage === "full" || stage === "sink") s += specks(W * 0.08, sy + (floor - sy) * 0.4, W * 0.92, floor - 30, 26, { seed: seed + 9, r: Math.min(W, H) * 0.009, cols: ["#8FA868", "#C9C27A", "#7E9A5A"] });
  }
  if (stage === "calm") return s;
  // đáy biển: lớp chấm + bùn + đá
  const layerY = stage === "sink" || stage === "live" ? floor : stage === "bury" ? floor + H * 0.12 : stage === "full" ? floor + H * 0.34 : floor + H * 0.4;
  s += g(band(-20, W + 20, floor, H + 20, "#8A7A5E", seed + 20, 6) + band(-20, W + 20, floor + 6, H + 20, "#A08E6C", seed + 21, 6), "paperFlat");
  if (stage === "live") return s;
  if (stage === "sink") {
    s += g(band(-20, W + 20, floor + 4, floor + 26, "#7E9A5A", seed + 22, 4), "paperCut");
    return s + specks(0, floor + 4, W, floor + 20, 40, { seed: 31, r: Math.min(W, H) * 0.008, cols: ["#7E9A5A", "#A9B86A"] });
  }
  if (stage === "bury") {
    // lớp chấm ở đáy cũ bị bùn phủ, phía trên có bùn mới
    s += g(band(-20, W + 20, floor + H * 0.12, floor + H * 0.12 + 26, "#7E9A5A", seed + 23, 4), "paperCut");
    s += specks(0, floor + H * 0.12 + 2, W, floor + H * 0.12 + 22, 40, { seed: 33, r: Math.min(W, H) * 0.008, cols: ["#6E8A4E", "#97A85E"] });
    s += g(band(-20, W + 20, floor + H * 0.12 + 26, H + 20, "#7A6448", seed + 24, 5) + band(-20, W + 20, floor + H * 0.12 + 32, H + 20, "#8E7656", seed + 25, 5), "paperFlat");
    s += g(band(-20, W + 20, floor + H * 0.28, H + 20, "#6E5A40", seed + 26, 5), "paperFlat");
    return s;
  }
  // full / squeeze / oil: nhiều lớp đá xám, lớp sâu
  s += rockStack(W, floor + H * 0.07, H + 10, { seed: seed + 30, n: 3 });
  if (stage === "squeeze") {
    s += g(ell(W / 2, layerY + 14, W * 0.42, H * 0.08, "#F0B26A", ' opacity="0.55"') + ell(W / 2, layerY + 14, W * 0.34, H * 0.055, "#EE9A50", ' opacity="0.6"'), "paperCut");
    s += g(band(W * 0.12, W * 0.88, layerY, layerY + 26, "#7E9A5A", seed + 40, 4), "paperFlat");
    return s;
  }
  // túi dầu (đen nâu) và túi khí (nhạt) trong đá
  const cx = W * 0.52, cy = layerY + 6, rx = W * (stage === "oil" ? 0.26 : 0.2), ry = H * (stage === "oil" ? 0.07 : 0.055);
  const pocket = (yy, rxx, ryy, c) => g(P(blob([[cx - rxx, yy], [cx - rxx * 0.5, yy - ryy], [cx + rxx * 0.4, yy - ryy * 1.1], [cx + rxx, yy - ryy * 0.1], [cx + rxx * 0.6, yy + ryy * 0.8], [cx - rxx * 0.4, yy + ryy]]), c.deep), "paperFlat") + g(P(blob([[cx - rxx * 0.92, yy - 2], [cx - rxx * 0.45, yy - ryy * 0.85], [cx + rxx * 0.36, yy - ryy * 0.95], [cx + rxx * 0.9, yy - ryy * 0.12], [cx + rxx * 0.52, yy + ryy * 0.66], [cx - rxx * 0.36, yy + ryy * 0.85]]), c.face) + ell(cx - rxx * 0.3, yy - ryy * 0.35, rxx * 0.3, ryy * 0.22, c.light, ' opacity="0.6"'), "paperCut");
  if (stage === "oil") s += pocket(cy - ry * 1.5, rx * 0.8, ry * 0.65, K.gasPocket);
  s += pocket(cy, rx, ry, K.oil);
  return s;
}
/** Lò sưởi đá thô ngoài trời với than cháy đỏ; khói xám và dải mờ bay lên. */
export function hearth(cx, baseY, w, { smoke = true, wisps = 4, sky = true } = {}) {
  let s = "";
  const h = w * 0.34;
  // vòng đá
  const rand = rng(8); let back = "", front = "";
  for (let i = 0; i < 7; i++) { const x = cx - w / 2 + (w * i) / 6, r = w * (0.07 + rand() * 0.02); back += ell(x, baseY - h * 0.55, r * 1.2, r, K.stone.deep); }
  // than cháy
  let coals = "";
  for (let i = 0; i < 9; i++) { const x = cx - w * 0.32 + (w * 0.64 * (i % 5)) / 4 + (i > 4 ? w * 0.08 : 0), y = baseY - h * (i > 4 ? 0.82 : 0.55), r = w * (0.06 + rand() * 0.02); coals += P(blob([[x - r, y], [x - r * 0.4, y - r * 0.9], [x + r * 0.6, y - r * 0.8], [x + r, y + r * 0.1], [x + r * 0.3, y + r * 0.7], [x - r * 0.6, y + r * 0.6]]), i % 3 === 0 ? K.coal.face : i % 3 === 1 ? K.flame.face : K.flame.deep); }
  let glow = "";
  for (let i = 0; i < 6; i++) { const x = cx - w * 0.26 + i * w * 0.1, y = baseY - h * (0.6 + (i % 2) * 0.2); glow += circ(x, y, w * 0.025, K.ember); }
  for (let i = 0; i < 6; i++) { const x = cx - w / 2 + w * 0.05 + (w * 0.9 * i) / 5, r = w * (0.08 + rand() * 0.02); front += P(blob([[x - r, baseY], [x - r * 0.8, baseY - r * 1.2], [x + r * 0.2, baseY - r * 1.6], [x + r, baseY - r * 0.9], [x + r * 0.9, baseY]]), i % 2 ? K.stone.face : K.stone.light); }
  if (smoke) {
    let sm = "";
    const pts = [[cx, baseY - h], [cx - w * 0.1, baseY - h - w * 0.3], [cx + w * 0.08, baseY - h - w * 0.6], [cx - w * 0.04, baseY - h - w * 0.95]];
    pts.forEach(([x, y], i) => { sm += circ(x, y, w * (0.1 + i * 0.05), i % 2 ? K.smoke.face : K.smoke.light); });
    s += g(sm, "paperFlat", ' opacity="0.9"');
  }
  let wp = "";
  for (let i = 0; i < wisps; i++) { const x = cx + (i - (wisps - 1) / 2) * w * 0.32; wp += wavy(x, baseY - h * 1.1, x + w * 0.06, baseY - h - w * 1.05, w * 0.03, 14, 4, K.wisp, 1.5, 0.55); }
  s = g(back, "paperFlat") + g(coals, "paperE") + g(glow, "paperCut") + g(front, "paperE") + s + g(wp, "paperCut");
  return s;
}
/** Cục than (thẻ coalRank và các hình than): kind plants | peat | brown | black | shiny | coal. */
export function coalLump(cx, cy, r, kind = "coal", { seed = 4, glowHalf = false } = {}) {
  const rand = rng(seed);
  const shape = (k = 1, dx = 0, dy = 0, sides = 8, jag = 0.18) => { const pts = []; for (let i = 0; i < sides; i++) { const a = (i / sides) * 360 - 90 + (rand() - 0.5) * 14; pts.push(at(cx + dx, cy + dy, r * k * (1 - jag / 2 + rand() * jag) * (Math.sin((a * Math.PI) / 180) > 0 ? 0.78 : 1), a)); } return pts; };
  let s = "";
  if (kind === "plants") {
    s += g(ell(cx, cy + r * 0.55, r * 1.2, r * 0.22, "#8A6A4A"), "paperFlat");
    s += scaleStem(cx - r * 0.1, cy + r * 0.45, r * 1.5, -8);
    let fr = "";
    for (let i = 0; i < 3; i++) { const a = -150 + i * 30; fr += frondP(cx + r * 0.2, cy + r * 0.5, r * 1.3, a, i % 2 ? K.fern.light : K.fern.face); }
    return s + g(fr, "paperFlat");
  }
  const pts = shape(1, 0, 0, kind === "shiny" ? 7 : 9, kind === "brown" ? 0.3 : 0.2);
  const col = kind === "peat" ? K.peat : kind === "brown" ? c3("#5E4430", "#44301F", "#7A5A40") : kind === "black" ? c3("#35312E", "#22201E", "#4E4945") : K.coal;
  const pointy = kind === "black" || kind === "shiny" || kind === "coal";
  const outline = pointy ? poly(pts) : blob(pts);
  s += g(P(outline, col.deep, ' transform="translate(5 7)"'), "paperE");
  s += g(P(outline, col.face), "paperCut");
  let det = "";
  if (kind === "peat") {
    for (let i = 0; i < 16; i++) { const x = cx + (rand() - 0.5) * r * 1.4, y = cy + (rand() - 0.5) * r * 1.0; det += P(taperRibbon([[x, y], [x + (rand() - 0.5) * r * 0.5, y + (rand() - 0.5) * r * 0.2]], 5, 2, 4), i % 3 ? K.peat.light : "#7A8A4A"); }
    for (let i = 0; i < 10; i++) det += circ(cx + (rand() - 0.5) * r * 1.3, cy + (rand() - 0.5) * r * 0.9, r * 0.04, K.peat.deep);
  } else if (kind === "brown") {
    for (let i = 0; i < 4; i++) { const y = cy - r * 0.4 + i * r * 0.25; det += P(taperRibbon([[cx - r * 0.7, y], [cx, y + r * 0.05], [cx + r * 0.6, y - r * 0.03]], 4, 3, 6), col.light, ' opacity="0.6"'); }
    det += P(poly([[cx + r * 0.1, cy - r * 0.6], [cx + r * 0.2, cy - r * 0.1], [cx + r * 0.05, cy + r * 0.3], [cx + r * 0.12, cy + r * 0.3], [cx + r * 0.28, cy - r * 0.1], [cx + r * 0.16, cy - r * 0.6]]), col.deep);
    for (let i = 0; i < 6; i++) det += circ(cx + r * (0.9 + rand() * 0.3) * (i % 2 ? 1 : -1), cy + r * (0.5 + rand() * 0.2), r * (0.05 + rand() * 0.04), col.face);
  } else if (kind === "black") {
    for (let i = 0; i < 4; i++) { const y = cy - r * 0.45 + i * r * 0.28; det += rect(cx - r * 0.7, y, r * 1.4, r * 0.05, col.light, ' opacity="0.55"'); }
  } else if (kind === "shiny") {
    det += P(poly([[cx - r * 0.5, cy - r * 0.5], [cx - r * 0.1, cy - r * 0.68], [cx - r * 0.25, cy - r * 0.2]]), "#9AA0A6");
    det += P(poly([[cx + r * 0.2, cy - r * 0.3], [cx + r * 0.6, cy - r * 0.15], [cx + r * 0.3, cy + r * 0.2]]), "#6E7478");
    det += P(poly([[cx - r * 0.55, cy + r * 0.1], [cx - r * 0.2, cy + r * 0.05], [cx - r * 0.4, cy + r * 0.4]]), "#5A5E62");
    det += circ(cx - r * 0.3, cy - r * 0.45, r * 0.07, "#F4F4F0");
  } else {
    det += P(poly([[cx - r * 0.45, cy - r * 0.45], [cx - r * 0.1, cy - r * 0.6], [cx - r * 0.2, cy - r * 0.2]]), "#5E5A56");
    det += P(poly([[cx + r * 0.2, cy - r * 0.2], [cx + r * 0.55, cy - r * 0.1], [cx + r * 0.25, cy + r * 0.15]]), "#45413E");
  }
  s += g(det, "paperCut");
  if (glowHalf) {
    const id = uid("gh");
    s += `<defs><clipPath id="${id}"><path d="${outline}"/></clipPath></defs><g clip-path="url(#${id})">${g(rect(cx - r * 1.4, cy - r * 0.05, r * 2.8, r * 1.4, K.flame.face) + rect(cx - r * 1.4, cy - r * 0.05, r * 2.8, r * 0.12, K.flame.deep) + circ(cx - r * 0.3, cy + r * 0.35, r * 0.12, K.ember) + circ(cx + r * 0.3, cy + r * 0.3, r * 0.1, K.ember) + circ(cx, cy + r * 0.55, r * 0.08, K.ember), "paperCut")}</g>`;
  }
  return s;
}
/** Thân cây vảy nằm (mẩu ngắn). */
export function scaleStem(x, y, L, rot) {
  let s = rect(-L / 2, -L * 0.07, L, L * 0.14, K.scale.face) + rect(-L / 2, L * 0.03, L, L * 0.04, K.scale.deep);
  for (let i = 0; i < 8; i++) for (const k of [-1, 1]) { const px = -L * 0.42 + i * L * 0.12, py = k * L * 0.03; s += P(poly([[px, py - 5], [px + 6, py], [px, py + 5], [px - 6, py]]), K.scaleDot); }
  return g(tf(x, y, s, { rot }), "paperE");
}
/** Lá dương xỉ xẻ: trục + lá chét. */
export function frondP(x, y, L, deg, col) {
  const [ex, ey] = at(x, y, L, deg);
  let s = P(taperRibbon([[x, y], [(x + ex) / 2, (y + ey) / 2 - L * 0.06], [ex, ey]], 7, 2, 8), col);
  for (let j = 1; j < 9; j++) {
    const t = j / 9, px = x + (ex - x) * t, py = y + (ey - y) * t - Math.sin(t * Math.PI) * L * 0.06, ll = L * 0.2 * (1 - t * 0.6);
    for (const side of [-1, 1]) { const [qx, qy] = at(px, py, ll, deg + side * 60); s += P(blob([[px, py], [(px + qx) / 2 + side * 3, (py + qy) / 2 - 4], [qx, qy], [(px + qx) / 2 - side * 3, (py + qy) / 2 + 4]]), col); }
  }
  return s;
}

// ---------------------------------------------------------------------------
// BÀI 2
/** Đồng cỏ nhìn ngang cho heatBlanket: trời, đồng cỏ, đất. Trả về { back, ground }. */
export function heatField(W, H, { gy = H * 0.72, sky = K.sky, grass = K.grass, k = 0, seed = 5 } = {}) {
  const back = rect(-5, -5, W + 10, gy + 20, dim(sky, k));
  let ground = g(band(-20, W + 20, gy - 6, H + 20, dim(grass.deep, k), seed, 7) + band(-20, W + 20, gy + 6, H + 20, dim(grass.face, k), seed + 3, 6), "paperFlat");
  ground += g(band(-20, W + 20, gy + (H - gy) * 0.55, H + 20, dim(K.soil.face, k), seed + 5, 5), "paperFlat");
  return { back, ground };
}
/** Màn khí trên cao: dải xanh nhạt trong mờ ngang trời; thick 0–2. */
export function veil(W, y, thick = 1, { col = K.veil, deep = K.veilDeep, op = 0.75, seed = 4, hole = null } = {}) {
  const h = 22 + thick * 52;
  let d1 = tornBand(-20, W + 20, y, y + h, 6, seed, 70), d2 = tornBand(-20, W + 20, y + 8, y + h - 6, 5, seed + 2, 70);
  let body = g(P(d1, deep, ` opacity="${op * 0.8}"`), "paperFlat") + g(P(d2, col, ` opacity="${op}"`), "paperCut");
  if (hole) {
    const id = uid("vh");
    body = `<defs><mask id="${id}"><rect x="-20" y="-20" width="${W + 40}" height="${y + h + 60}" fill="#fff"/><ellipse cx="${r2(hole[0])}" cy="${r2(y + h / 2)}" rx="${r2(hole[1])}" ry="${r2(h * 0.62)}" fill="#000"/></mask></defs><g mask="url(#${id})">${body}</g>`;
  }
  return body;
}
/** Ruột heatBlanket: hl = null | sun | ground | glow | trap | warm; trả về chuỗi body (không bọc doc). */
export function heatScene(W, H, { hl = null, beams = true, rise = true, back = true, veilThick = 1, dusk = false, gy = H * 0.72, vy = H * 0.16, sunR = null, seed = 5, extra = "" } = {}) {
  const any = hl !== null;
  const kOf = (key) => (any && hl !== key ? 0.55 : 0);
  const sky = dusk ? K.skyDusk : "#DCE9EC";
  const f = heatField(W, H, { gy, sky, k: any && !dusk ? 0.35 : dusk ? 0.1 : 0, seed });
  let s = f.back;
  if (dusk) s += rect(-5, gy - H * 0.2, W + 10, H * 0.2 + 10, K.skyDuskLow, ' opacity="0.7"');
  const sr = sunR ?? Math.min(W, H) * 0.075;
  const sx = W * 0.13, sy = vy * 0.55 + sr * 0.3;
  if (!dusk) s += any && hl !== "sun" ? g(sunDisc(sx, sy, sr), "", ' opacity="0.45"') : sunDisc(sx, sy, sr);
  s += veil(W, vy, veilThick, { op: any && hl !== "trap" ? 0.4 : 0.8, seed: seed + 1 });
  let bm = "";
  if (beams && !dusk) for (let i = 0; i < 3; i++) bm += beamP([sx + sr * 0.6, sy + sr * 0.6], [W * (0.3 + i * 0.2), gy + 6], W * 0.035, { op: any && hl !== "sun" ? 0.3 : 0.85 });
  s += g(bm, "paperCut");
  s += f.ground;
  // mặt đất ửng cam
  if (hl === "ground" || hl === "glow" || hl === "warm" || hl === null && rise) {
    const on = hl === "ground" || hl === "warm" || (hl === null && rise);
    const op = hl === "ground" ? 0.85 : hl === "warm" ? 0.6 : hl === "glow" ? 0.3 : 0.35;
    s += g(band(-20, W + 20, gy - 2, H + 20, K.heat.light, seed + 9, 6) , "paperCut", ` opacity="${op}"`);
  }
  if (hl === "warm") s += g(rect(-5, gy - H * 0.12, W + 10, H * 0.12, "#F2A65E", ' opacity="0.5"'), "paperCut") + g(band(-20, W + 20, gy - H * 0.1, gy + 10, "#F4B870", seed + 13, 8), "paperCut", ' opacity="0.55"');
  // dải hơi nóng đỏ cam đi lên; một số qua màn, một số dội xuống
  if (rise && hl !== "warm") {
    const op = any && hl !== "glow" && hl !== "trap" ? 0.25 : 0.95;
    let hr = "";
    const xs = [0.3, 0.5, 0.7, 0.88];
    xs.forEach((t, i) => {
      const x = W * t;
      const out = i === 1 || i === 3 ? false : true;
      if (out || hl === "glow") hr += wavy(x, gy - 4, x + W * 0.02, out ? vy - 30 : vy + 70, 12, 14, 9, K.heat.face, 2.5);
      if (!out && hl !== "glow") {
        // một dải liền: đi lên tới màn khí rồi quay ngược xuống (chữ U ngược)
        const up = wavyPts(x, gy - 4, x + W * 0.01, vy + 80, 10, 2, 16);
        const top = [[x + W * 0.02, vy + 62], [x + W * 0.045, vy + 56], [x + W * 0.07, vy + 64]];
        const dn = wavyPts(x + W * 0.08, vy + 82, x + W * 0.09, gy - 40, 10, 1.6, 14);
        hr += P(taperRibbon([...up, ...top, ...dn], 14, 8, 3), hl === "trap" ? K.heat.deep : K.heat.face);
      }    });
    s += g(hr, "paperCut", ` opacity="${op}"`);
  }
  s += extra;
  return s;
}
/** Thung lũng có sông (twoValleys). mode: green | frozen | warm | frost. */
export function valley(x0, x1, H, mode = "green", { seed = 4, birds = true, sun = false } = {}) {
  const W = x1 - x0, X = (t) => x0 + W * t;
  const cold = mode === "frozen", frost = mode === "frost";
  let s = rect(x0 - 5, -5, W + 10, H + 10, cold ? K.skyCold : mode === "warm" ? "#F1D2A8" : K.sky);
  if (sun || mode === "warm") s += sunDisc(X(0.78), H * 0.18, W * (mode === "warm" ? 0.11 : 0.07));
  // đồi xa
  const hillC = cold ? c3("#E9EEEE", "#C9D6D9", "#F8FAF9") : frost ? c3("#C9D2C2", "#A9B6A4", "#DCE3D6") : c3("#7FA35A", "#5F8445", "#9DBA6E");
  const hill2 = cold ? c3("#F4F6F4", "#D6E0E2", "#FFFFFF") : frost ? c3("#D8DFD0", "#B8C4B2", "#E8EDE2") : c3("#94B86A", "#6F9A4E", "#B0CC88");
  s += g(P(blob([[X(-0.1), H * 0.62], [X(0.1), H * 0.3], [X(0.32), H * 0.36], [X(0.5), H * 0.56], [X(0.5), H * 1.1], [X(-0.1), H * 1.1]]), hillC.deep) + P(blob([[X(0.5), H * 0.6], [X(0.7), H * 0.28], [X(0.92), H * 0.32], [X(1.1), H * 0.5], [X(1.1), H * 1.1], [X(0.5), H * 1.1]]), hillC.deep), "paperFlat");
  s += g(P(blob([[X(-0.1), H * 0.66], [X(0.12), H * 0.42], [X(0.36), H * 0.5], [X(0.58), H * 0.7], [X(0.58), H * 1.1], [X(-0.1), H * 1.1]]), hillC.face) + P(blob([[X(0.42), H * 0.72], [X(0.66), H * 0.44], [X(0.9), H * 0.46], [X(1.1), H * 0.6], [X(1.1), H * 1.1], [X(0.42), H * 1.1]]), hill2.face), "paperFlat");
  // đáy thung
  s += g(band(x0 - 20, x1 + 20, H * 0.7, H + 20, hill2.face, seed, 5), "paperFlat");
  // sông uốn
  const river = taperRibbon([[X(0.5), H * 0.66], [X(0.44), H * 0.76], [X(0.58), H * 0.86], [X(0.46), H * 1.04]], W * 0.02, W * 0.1, 10);
  s += g(P(river, cold ? K.iceBlue.face : K.sea.light), "paperFlat");
  if (frost) s += g(P(taperRibbon([[X(0.5), H * 0.66], [X(0.44), H * 0.76], [X(0.58), H * 0.86], [X(0.46), H * 1.04]], W * 0.03, W * 0.13, 10), "#EEF3F2", ' opacity="0.65"'), "paperCut") + g(P(river, K.sea.light, ' transform="translate(0 0) scale(1)"'), "paperCut", ' opacity="0.7"');
  // cây
  const trees = [[0.14, 0.8, 0.22], [0.26, 0.76, 0.18], [0.78, 0.8, 0.22], [0.88, 0.76, 0.17]];
  for (const [t, y, h] of trees) {
    if (cold) s += bareTreeP(X(t), H * y, H * h);
    else s += roundTree(X(t), H * y, H * h, { col: mode === "warm" ? c3("#8FA54E", "#6E8A3A", "#AFC36E") : frost ? c3("#9AAE8E", "#7A8E70", "#BAC8AE") : K.leaf, seed: Math.round(t * 50) });
  }
  if (frost) s += g(rect(x0, H * 0.7, W, H * 0.3, "#F4F6F4", ' opacity="0.35"'), "paperCut");
  if (birds && mode === "green") s += g([[0.3, 0.2], [0.38, 0.16], [0.46, 0.22]].map(([t, y]) => birdV(X(t), H * y, W * 0.03)).join(""), "paperFlat");
  if (cold) s += g(Array.from({ length: 14 }, (_, i) => circ(X(((i * 37) % 100) / 100), H * (0.1 + ((i * 53) % 60) / 100), 4, "#FFFFFF")).join(""), "paperCut");
  if (mode === "warm") s += rect(x0 - 5, -5, W + 10, H + 10, "#F0A050", ' opacity="0.16"');
  if (frost) s += rect(x0 - 5, -5, W + 10, H + 10, "#A9C8D8", ' opacity="0.18"');
  return s;
}
export const birdV = (x, y, w, col = "#3A3632") => P(`M${r2(x - w)} ${r2(y - w * 0.3)} Q${r2(x - w * 0.5)} ${r2(y - w * 0.6)} ${r2(x)} ${r2(y)} Q${r2(x + w * 0.5)} ${r2(y - w * 0.6)} ${r2(x + w)} ${r2(y - w * 0.3)} Q${r2(x + w * 0.5)} ${r2(y - w * 0.25)} ${r2(x)} ${r2(y + w * 0.22)} Q${r2(x - w * 0.5)} ${r2(y - w * 0.25)} ${r2(x - w)} ${r2(y - w * 0.3)} Z`, col);
export function roundTree(x, gy, h, { col = K.leaf, seed = 3, trunk = K.bark } = {}) {
  let s = g(rect(x - h * 0.05, gy - h * 0.5, h * 0.1, h * 0.52, trunk.face), "paperFlat");
  const rand = rng(seed); let b = "", f = "";
  for (let i = 0; i < 6; i++) { const a = -180 + i * 36, [px, py] = at(x, gy - h * 0.66, h * 0.2, a), r = h * (0.2 + rand() * 0.06); b += circ(px + 3, py + 5, r, col.deep); f += circ(px, py, r * 0.94, i % 2 ? col.face : col.light); }
  b += circ(x + 3, gy - h * 0.62, h * 0.24, col.deep); f += circ(x, gy - h * 0.64, h * 0.23, col.face);
  return s + g(b, "paperE") + g(f, "paperCut");
}
export function bareTreeP(x, gy, h, { col = "#6E5A48" } = {}) {
  let s = P(taperRibbon([[x, gy], [x + 2, gy - h * 0.5], [x - 2, gy - h]], h * 0.07, h * 0.02, 8), col);
  for (const [t, a, l] of [[0.45, -40, 0.35], [0.55, -140, 0.32], [0.7, -50, 0.25], [0.78, -130, 0.22]]) { const y = gy - h * t, [ex, ey] = at(x, y, h * l, a); s += P(taperRibbon([[x, y], [(x + ex) / 2, (y + ey) / 2 - 6], [ex, ey]], h * 0.03, h * 0.008, 6), col); }
  return g(s, "paperFlat") + g(P(taperRibbon([[x - h * 0.2, gy - h * 0.62], [x + h * 0.2, gy - h * 0.62]], 4, 4, 4), "#FFFFFF", ' opacity="0.7"'), "paperCut");
}
/** Hộp trong suốt "mẫu không khí": (cx, baseY) đáy giữa, w × h; balls: [[dx, dy]] (theo phần w, h từ đáy). */
export function airJar(cx, baseY, w, h, balls = [], { glow = false, r = null } = {}) {
  const x = cx - w / 2, y = baseY - h;
  let s = "";
  if (glow) s += g(rect(x - w * 0.12, y - h * 0.08, w * 1.24, h * 1.12, "#F4C995", ' rx="40" opacity="0.55"'), "paperCut");
  s += g(rect(x + 6, y + 8, w, h, K.jarEdge, ' rx="22" opacity="0.6"'), "paperE");
  s += g(rect(x, y, w, h, K.jar, ' rx="22" opacity="0.72"'), "paperCut");
  s += g(rect(x + w * 0.08, y + h * 0.08, w * 0.06, h * 0.8, "#FFFFFF", ' rx="8" opacity="0.7"'), "paperCut");
  // nắp
  s += g(rect(x - w * 0.04, y - h * 0.07, w * 1.08, h * 0.09, "#B9A27A", ' rx="10"') + rect(x - w * 0.04, y - h * 0.07, w * 1.08, h * 0.035, "#D2BC94", ' rx="8"'), "paperFlat");
  const rr = r ?? w * 0.13;
  for (const [dx, dy] of balls) s += co2Ball(cx + dx * w, baseY - dy * h, rr);
  return s;
}
export const co2Ball = (x, y, r) => g(circ(x + 3, y + 4, r, K.co2.deep) + circ(x, y, r * 0.96, K.co2.face), "paperE") + g(circ(x - r * 0.3, y - r * 0.32, r * 0.3, K.co2.light, ' opacity="0.8"'), "paperCut");
/** Khung đồ thị (warmLine): hai dải trục trơn; trả về body + hàm chiếu. */
export function graphFrame(x, y, w, h, { axisW = 12 } = {}) {
  const s = g(rect(x, y + h - axisW / 2, w, axisW, K.axis) + rect(x - axisW / 2, y, axisW, h + axisW / 2, K.axis), "paperFlat");
  return s;
}
/** Đường gấp khúc qua điểm (u, v ∈ 0–1 trong khung). */
export function graphLine(x, y, w, h, pts, { col = K.line, wd = 13 } = {}) {
  const P2 = pts.map(([u, v]) => [x + u * w, y + h - v * h]);
  // polyline gấp khúc: mỗi đoạn một dải, khớp tròn
  let s = "";
  for (let i = 0; i < P2.length - 1; i++) s += P(taperRibbon([P2[i], P2[i + 1]], wd / 2, wd / 2, 2), col.face);
  for (const [px, py] of P2) s += circ(px, py, wd / 2, col.face);
  let sh = "";
  for (let i = 0; i < P2.length - 1; i++) sh += P(taperRibbon([[P2[i][0] + 2, P2[i][1] + 3], [P2[i + 1][0] + 2, P2[i + 1][1] + 3]], wd / 2, wd / 2, 2), col.deep);
  return g(sh, "paperFlat") + g(s, "paperCut");
}
/** Dữ liệu đường ấm: nửa trái đi ngang, nửa phải đi lên, có vài chỗ tụt. */
export function warmData(n = 34, seed = 7, { flat = 0.45, start = 0.2, end = 0.86, wob = 0.07 } = {}) {
  const rand = rng(seed), pts = [];
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const trend = u < flat ? start + (rand() - 0.5) * 0.02 : start + (end - start) * Math.pow((u - flat) / (1 - flat), 1.4);
    const w = (i % 2 ? 1 : -1) * wob * (0.4 + rand() * 0.6) + (i % 7 === 3 ? -wob * 0.9 : 0);
    pts.push([0.02 + u * 0.96, Math.max(0.05, Math.min(0.96, trend + w))]);
  }
  return pts;
}
/** Lá xanh nhỏ và con sóng nhỏ (rừng và biển). */
export const smallLeaf = (x, y, L, rot = -30, col = K.leaf) => g(tf(x, y, P(blob([[0, 0], [L * 0.35, -L * 0.28], [L, 0], [L * 0.35, L * 0.28]]), col.face) + P(taperRibbon([[0, 0], [L * 0.9, 0]], 2.5, 1, 3), col.deep), { rot }), "paperE");
export function smallWave(x, y, w, col = K.sea) {
  const d = `M${r2(x - w / 2)} ${r2(y)} Q${r2(x - w * 0.2)} ${r2(y - w * 0.55)} ${r2(x + w * 0.2)} ${r2(y - w * 0.45)} Q${r2(x + w * 0.45)} ${r2(y - w * 0.4)} ${r2(x + w * 0.4)} ${r2(y - w * 0.2)} Q${r2(x + w * 0.2)} ${r2(y - w * 0.3)} ${r2(x + w * 0.1)} ${r2(y - w * 0.15)} Q${r2(x + w * 0.3)} ${r2(y)} ${r2(x + w / 2)} ${r2(y)} Z`;
  return g(P(d, col.deep, ' transform="translate(3 4)"'), "paperFlat") + g(P(d, col.face) + P(`M${r2(x - w * 0.05)} ${r2(y - w * 0.48)} Q${r2(x + w * 0.25)} ${r2(y - w * 0.5)} ${r2(x + w * 0.38)} ${r2(y - w * 0.3)} Q${r2(x + w * 0.2)} ${r2(y - w * 0.4)} ${r2(x - w * 0.05)} ${r2(y - w * 0.48)} Z`, "#F4F8F8"), "paperCut");
}
/** Hoa hướng dương đơn giản. */
export function sunflowerP(x, gy, h) {
  let s = P(taperRibbon([[x, gy], [x + 4, gy - h * 0.5], [x, gy - h]], 9, 6, 8), "#5E8A3E");
  s += P(blob([[x, gy - h * 0.45], [x + h * 0.18, gy - h * 0.55], [x + h * 0.26, gy - h * 0.48], [x + h * 0.12, gy - h * 0.42]]), "#6E9A45");
  let pet = "";
  const r = h * 0.15, cy = gy - h;
  for (let i = 0; i < 14; i++) { const a = i * (360 / 14), [px, py] = at(x, cy, r * 1.25, a); pet += P(blob([at(x, cy, r * 0.6, a - 12), [px, py], at(x, cy, r * 0.6, a + 12), at(x, cy, r * 1.6, a)]), i % 2 ? K.sun.face : K.sun.light); }
  return g(s, "paperFlat") + g(pet, "paperFlat") + g(circ(x, cy, r * 0.62, "#6E4A2A") + circ(x - r * 0.15, cy - r * 0.15, r * 0.25, "#8A603A"), "paperCut");
}

// ---------------------------------------------------------------------------
// BÀI 3
/** Bờ biển nhìn ngang (coastLevel): đất dốc bên trái, biển bên phải. level 0–1 (0.5 vừa); ice: băng phủ đất; dry: đáy nứt. */
export function coastScene(W, H, { level = 0.5, ice = false, dry = false, rocky = false, algaeLine = null, seed = 4, seaIce = 0 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, ice ? K.skyCold : K.sky);
  // biên đất: dốc thoai thoải từ trái cao xuống phải thấp (y theo x)
  const landY = (t) => H * (0.26 + 0.95 * t); // t = x/W; đất chạm đáy khung ở ~78% bề ngang
  const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([t * W, landY(t) + Math.sin(i * 1.7) * 5]); }
  const seaY = H * (0.92 - level * 0.62);
  // nước (vẽ trước, đất chồng lên)
  if (!dry) s += g(band(-20, W + 20, seaY, H + 20, K.sea.deep, seed, 3) + band(-20, W + 20, seaY + 8, H + 20, K.sea.face, seed + 1, 3), "paperFlat");
  else s += g(band(-20, W + 20, H * 0.74, H + 20, "#B89A70", seed, 3) + band(-20, W + 20, H * 0.76, H + 20, "#C9AE84", seed + 1, 3), "paperFlat");
  const landD = `M-20 ${r2(H + 20)} L-20 ${r2(pts[0][1])} ` + pts.map(([x, y]) => `L${r2(x)} ${r2(y)}`).join(" ") + ` L${r2(W + 20)} ${r2(H + 20)} Z`;
  const landC = rocky ? K.rock : c3("#9A8A6A", "#7A6A4E", "#B5A584");
  s += g(P(landD, landC.deep, ' transform="translate(0 -8)"'), "paperFlat") + g(P(landD, landC.face), "paperFlat");
  // cỏ trên đất cao (nếu không băng)
  if (!ice && !rocky) {
    const gp = pts.filter(([x]) => x < W * 0.55);
    s += g(P(taperRibbon(gp.map(([x, y]) => [x, y - 4]), 14, 8, 4), K.grass.face), "paperCut");
  }
  if (ice) {
    // lớp băng phủ dày trên đất
    const ip = pts.filter(([x]) => x < W * 0.62).map(([x, y]) => [x, y - H * 0.13 * (1 - x / (W * 0.62)) - 12]);
    const iceD = `M-20 ${r2(pts[0][1] + 10)} L-20 ${r2(ip[0][1])} ` + ip.map(([x, y]) => `L${r2(x)} ${r2(y)}`).join(" ") + ` L${r2(W * 0.64)} ${r2(landY(0.64))} L-20 ${r2(landY(0.0) + 40)} Z`;
    s += g(P(iceD, K.ice.deep, ' transform="translate(3 5)"'), "paperFlat") + g(P(iceD, K.ice.face), "paperCut");
  }
  if (rocky) {
    const rand = rng(seed + 7); let rk = "";
    for (let i = 0; i < 7; i++) { const t = 0.4 + i * 0.09, x = t * W, y = landY(t); const r = W * (0.04 + rand() * 0.03); rk += P(poly([[x - r, y + 6], [x - r * 0.5, y - r * 0.9], [x + r * 0.3, y - r * 1.1], [x + r, y + 4]]), i % 2 ? K.rock.light : K.rock.face); }
    s += g(rk, "paperE");
  }
  // nước phủ lại phần đất chìm
  if (!dry) s += g(band(-20, W + 20, seaY + 4, H + 20, K.sea.face, seed + 2, 3), "paperCut", ' opacity="0.55"');
  else { let cr = ""; const rand = rng(5); for (let i = 0; i < 12; i++) { const x = W * (0.6 + rand() * 0.38), y = H * (0.8 + rand() * 0.17); cr += P(taperRibbon([[x, y], [x + 30 + rand() * 40, y + (rand() - 0.5) * 24]], 5, 2.5, 3), "#8E7A58"); } s += g(cr, "paperCut"); }
  if (algaeLine !== null) {
    const ay = H * (0.92 - algaeLine * 0.62);
    // vạch tảo nâu trên đá (dải mảnh theo bờ ở độ cao ay)
    const xs = pts.filter(([x, y]) => Math.abs(y - ay) < H * 0.05);
    if (xs.length) s += g(rect(xs[0][0] - 20, ay - 8, (xs[xs.length - 1][0] - xs[0][0]) + 40, 14, "#7A6A3A", ' opacity="0.75"'), "paperCut");
  }
  if (!dry) { let rip = ""; for (let i = 0; i < 4; i++) { const x = W * (0.62 + i * 0.1), y = seaY + 26 + (i % 2) * 18; rip += P(taperRibbon([[x - 26, y], [x, y - 3], [x + 26, y]], 4, 2, 5), K.sea.light); } s += g(rip, "paperCut", ' opacity="0.8"'); }
  if (seaIce) { let si = ""; for (let i = 0; i < seaIce; i++) { const x = W * (0.66 + i * 0.12), w = W * 0.07 * (1 - i * 0.15); si += ell(x, seaY + 2, w, 9, K.ice.face); } s += g(si, "paperFlat"); }
  return s;
}
/** Khối băng nổi: phần lớn chìm (mặt cắt). (cx, wy) mặt nước, w rộng, h tổng cao. */
export function floatIce(cx, wy, w, h, { above = 0.12, seed = 4 } = {}) {
  const top = wy - h * above, bot = wy + h * (1 - above);
  const pts = [[cx - w * 0.18, top + h * 0.02], [cx + w * 0.05, top - h * 0.03], [cx + w * 0.2, top + h * 0.04], [cx + w * 0.42, wy + h * 0.2], [cx + w * 0.5, wy + h * 0.5], [cx + w * 0.3, bot], [cx - w * 0.25, bot - h * 0.04], [cx - w * 0.5, wy + h * 0.45], [cx - w * 0.38, wy + h * 0.15]];
  let s = g(P(poly(pts), K.iceBlue.deep, ' transform="translate(5 6)"'), "paperE") + g(P(poly(pts), K.iceBlue.face), "paperCut");
  s += g(P(poly([[cx - w * 0.18, top + h * 0.02], [cx + w * 0.05, top - h * 0.03], [cx + w * 0.2, top + h * 0.04], [cx + w * 0.26, wy], [cx - w * 0.26, wy]]), K.ice.face), "paperCut");
  return s;
}
/** Vùng cực mặt cắt (iceTwoPlaces): đất đá + băng phủ dày bên trái, biển và băng biển mỏng bên phải. */
export function iceTwoPlaces(W, H, { seed = 5 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, K.skyCold);
  const sea = H * 0.62;
  s += g(band(-20, W + 20, sea, H + 20, K.seaDeep.deep, seed, 3) + band(-20, W + 20, sea + 8, H + 20, K.seaDeep.face, seed + 1, 3), "paperFlat");
  s += g(band(-20, W + 20, sea + H * 0.16, H + 20, mix(K.seaDeep.face, K.seaDeep.deep, 0.5), seed + 2, 3), "paperCut");
  // đất đá
  const rockD = `M-20 ${H + 20} L-20 ${r2(H * 0.48)} Q${r2(W * 0.22)} ${r2(H * 0.44)} ${r2(W * 0.42)} ${r2(H * 0.56)} L${r2(W * 0.5)} ${r2(H * 0.8)} L${r2(W * 0.46)} ${r2(H + 20)} Z`;
  s += g(P(rockD, K.rockCool.deep, ' transform="translate(4 5)"') + P(rockD, K.rockCool.face), "paperFlat");
  // băng phủ dày
  const iceD = `M-20 ${r2(H * 0.5)} L-20 ${r2(H * 0.16)} Q${r2(W * 0.18)} ${r2(H * 0.12)} ${r2(W * 0.34)} ${r2(H * 0.24)} Q${r2(W * 0.46)} ${r2(H * 0.36)} ${r2(W * 0.56)} ${r2(H * 0.58)} L${r2(W * 0.56)} ${r2(H * 0.66)} L${r2(W * 0.44)} ${r2(H * 0.66)} L${r2(W * 0.42)} ${r2(H * 0.56)} Q${r2(W * 0.22)} ${r2(H * 0.44)} -20 ${r2(H * 0.5)} Z`;
  s += g(P(iceD, K.ice.deep, ' transform="translate(4 6)"'), "paperE") + g(P(iceD, K.ice.face), "paperCut");
  s += g(P(`M-20 ${r2(H * 0.24)} Q${r2(W * 0.2)} ${r2(H * 0.2)} ${r2(W * 0.36)} ${r2(H * 0.32)} L${r2(W * 0.36)} ${r2(H * 0.34)} Q${r2(W * 0.2)} ${r2(H * 0.23)} -20 ${r2(H * 0.27)} Z`, K.iceBlue.face), "paperCut");
  // băng biển mỏng phẳng
  let si = "";
  for (const [t, w] of [[0.64, 0.08], [0.78, 0.1], [0.92, 0.07]]) si += rect(W * t - W * w / 2, sea - 6, W * w, 14, K.ice.face, ' rx="6"');
  s += g(si, "paperFlat");
  return s;
}
/** Cốc nhựa trong (floatCup): (cx, baseY) đáy, h cao; water 0–1; ice: số viên + cỡ 0–1; tape: mức (0–1) | null. */
export function plasticCup(cx, baseY, h, { water = 0.66, ice = 3, iceK = 1, tape = null, iceOnBottom = false } = {}) {
  const wT = h * 0.62, wB = h * 0.46, top = baseY - h;
  const side = (t) => wB / 2 + (wT - wB) / 2 * t; // nửa bề rộng ở độ cao t (0 đáy)
  const cupD = `M${r2(cx - wT / 2)} ${r2(top)} L${r2(cx + wT / 2)} ${r2(top)} L${r2(cx + wB / 2)} ${r2(baseY)} L${r2(cx - wB / 2)} ${r2(baseY)} Z`;
  let s = g(ell(cx, baseY + 4, wB * 0.62, h * 0.03, "#8A6A48", ' opacity="0.35"'), "paperCut");
  s += g(P(cupD, K.glassDeep, ' opacity="0.55"'), "paperE");
  s += g(P(cupD, K.glass, ' opacity="0.6"'), "paperCut");
  const wl = baseY - h * water;
  if (water > 0) {
    const tw = (water * h) / h;
    const wD = `M${r2(cx - side(tw))} ${r2(wl)} L${r2(cx + side(tw))} ${r2(wl)} L${r2(cx + wB / 2 - 3)} ${r2(baseY - 3)} L${r2(cx - wB / 2 + 3)} ${r2(baseY - 3)} Z`;
    s += g(P(wD, K.water, ' opacity="0.85"'), "paperCut");
    s += g(rect(cx - side(tw), wl - 3, side(tw) * 2, 7, K.waterTop), "paperCut");
  }
  // đá viên
  const cubes = [];
  for (let i = 0; i < ice; i++) {
    const cs = h * 0.15 * iceK, cxx = cx + (i - (ice - 1) / 2) * h * 0.17;
    const cy = iceOnBottom || water === 0 ? baseY - cs * 0.6 - 4 - (i === 1 ? cs * 0.5 : 0) : wl + cs * 0.18;
    cubes.push(g(rect(cxx - cs / 2 + 3, cy - cs / 2 + 4, cs, cs, K.iceBlue.deep, ` rx="${r2(cs * 0.18)}" transform="rotate(${(i - 1) * 9} ${r2(cxx)} ${r2(cy)})"`), "paperFlat") + g(rect(cxx - cs / 2, cy - cs / 2, cs, cs, K.ice.face, ` rx="${r2(cs * 0.18)}" opacity="0.92" transform="rotate(${(i - 1) * 9} ${r2(cxx)} ${r2(cy)})"`), "paperCut"));
  }
  s += cubes.join("");
  // lớp nước phủ phần chìm của đá
  if (water > 0 && ice && !iceOnBottom) { const tw = water; s += g(P(`M${r2(cx - side(tw))} ${r2(wl + 2)} L${r2(cx + side(tw))} ${r2(wl + 2)} L${r2(cx + wB / 2 - 3)} ${r2(baseY - 3)} L${r2(cx - wB / 2 + 3)} ${r2(baseY - 3)} Z`, K.water, ' opacity="0.35"'), "paperCut"); }
  // ánh thành cốc
  s += g(P(poly([[cx - wT / 2 + h * 0.05, top + h * 0.06], [cx - wT / 2 + h * 0.09, top + h * 0.06], [cx - wB / 2 + h * 0.07, baseY - h * 0.08], [cx - wB / 2 + h * 0.04, baseY - h * 0.08]]), "#FFFFFF", ' opacity="0.6"'), "paperCut");
  // vành miệng
  s += g(rect(cx - wT / 2 - 4, top - 5, wT + 8, 10, K.glassDeep, ' rx="5" opacity="0.8"'), "paperFlat");
  if (tape !== null) {
    const ty = baseY - h * tape;
    const tw = tape;
    s += g(P(poly([[cx - side(tw) - 6, ty], [cx + side(tw) + 6, ty], [cx + side(tw) + 5, ty + h * 0.05], [cx - side(tw) - 5, ty + h * 0.05]]), K.tape), "paperFlat");
  }
  return s;
}
/** Bàn gỗ sáng nhìn ngang (mép bàn ở ty). */
export const woodTable = (W, H, ty, seed = 5) => rect(-5, -5, W + 10, ty + 10, "#EFE3C8") + g(band(-20, W + 20, ty, H + 20, K.wood.deep, seed, 2, 90) + band(-20, W + 20, ty + 10, H + 20, K.wood.face, seed + 1, 2, 90), "paperFlat") + g(rect(-5, ty + (H - ty) * 0.45, W + 10, 5, K.wood.light, ' opacity="0.7"') + rect(-5, ty + (H - ty) * 0.75, W + 10, 4, K.wood.light, ' opacity="0.6"'), "paperCut");
/** Bờ rất thấp (lowCoast): ruộng xanh, vườn dừa sát mặt biển, đảo san hô thấp xa. */
export function lowCoast(W, H, { seed = 6, island = true, palms = true } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  s += cloudP(W * 0.25, H * 0.2, W * 0.18, { seed: 2 }) + cloudP(W * 0.72, H * 0.14, W * 0.14, { seed: 5 });
  const sea = H * 0.6;
  s += g(band(-20, W + 20, sea, H + 20, K.sea.deep, seed, 2) + band(-20, W + 20, sea + 6, H + 20, K.sea.face, seed + 1, 2), "paperFlat");
  // đất thấp bên trái: chỉ cao hơn biển chút
  const landD = `M-20 ${H + 20} L-20 ${r2(sea - 22)} L${r2(W * 0.52)} ${r2(sea - 18)} Q${r2(W * 0.58)} ${r2(sea - 12)} ${r2(W * 0.62)} ${r2(sea + 4)} L${r2(W * 0.6)} ${r2(H + 20)} Z`;
  s += g(P(landD, "#B59A6A", ' transform="translate(0 6)"') + P(landD, "#C9B080"), "paperFlat");
  // ruộng lúa: dải xanh xen
  let rf = "";
  for (let i = 0; i < 4; i++) rf += rect(W * (0.0 + i * 0.12), sea - 30, W * 0.11, 14, i % 2 ? K.rice.face : K.rice.light, ' rx="4"');
  s += g(rf, "paperFlat");
  if (palms) for (const [t, h] of [[0.5, 0.26], [0.56, 0.22], [0.44, 0.2]]) s += palmP(W * t, sea - 18, H * h);
  // biển phủ phần đất dưới mặt nước
  s += g(band(-20, W + 20, sea + 8, H + 20, K.sea.face, seed + 3, 2), "paperCut", ' opacity="0.55"');
  if (island) {
    s += g(ell(W * 0.86, sea + 2, W * 0.1, 12, "#E3CB94") + ell(W * 0.86, sea - 2, W * 0.08, 8, "#EFDDB2"), "paperFlat");
    s += palmP(W * 0.84, sea - 4, H * 0.14) + palmP(W * 0.88, sea - 4, H * 0.12);
  }
  let rip = ""; for (let i = 0; i < 5; i++) { const x = W * (0.65 + (i % 3) * 0.12), y = sea + 30 + i * 14; rip += P(taperRibbon([[x - 24, y], [x, y - 3], [x + 24, y]], 4, 2, 5), K.sea.light); }
  return s + g(rip, "paperCut", ' opacity="0.8"');
}
export function palmP(x, gy, h, { lean = 0.12 } = {}) {
  const tx = x + h * lean, ty = gy - h;
  let s = g(P(taperRibbon([[x, gy], [x + h * lean * 0.3, gy - h * 0.5], [tx, ty]], h * 0.05, h * 0.03, 8), "#9A7A54"), "paperFlat");
  let lv = "";
  for (let i = 0; i < 7; i++) { const a = -180 + i * 30, [ex, ey] = at(tx, ty, h * 0.42, a + 10); const [mx, my] = at(tx, ty, h * 0.25, a); lv += P(`M${r2(tx)} ${r2(ty)} Q${r2(mx)} ${r2(my - h * 0.1)} ${r2(ex)} ${r2(ey + h * 0.1)} Q${r2(mx + 4)} ${r2(my + 6)} ${r2(tx)} ${r2(ty + 6)} Z`, i % 2 ? K.palmLeaf : K.palmDeep); }
  return s + g(lv, "paperFlat");
}
/** Rừng ngập mặn: dải cây tán + rễ chống cong đứng trong nước (x0..x1, mặt nước wy). */
export function mangroveBand(x0, x1, wy, h, { seed = 4 } = {}) {
  const rand = rng(seed); let roots = "", crowns = "", crB = "";
  const n = Math.max(3, Math.round((x1 - x0) / (h * 0.55)));
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * (i + 0.5) / n, top = wy - h * (0.55 + rand() * 0.12);
    for (let k = -2; k <= 2; k++) roots += P(taperRibbon([[x + k * 4, top + h * 0.2], [x + k * h * 0.09, wy - h * 0.12], [x + k * h * 0.13, wy + h * 0.1]], 6, 4, 8), K.root.face);
    roots += rect(x - 5, top, 10, h * 0.25, K.root.deep);
    for (let k = 0; k < 4; k++) { const [px, py] = at(x, top, h * 0.14, -180 + k * 60); crB += circ(px + 3, py + 5, h * 0.17, K.mangrove.deep); crowns += circ(px, py, h * 0.16, k % 2 ? K.mangrove.face : K.mangrove.light); }
  }
  return g(roots, "paperFlat") + g(crB, "paperE") + g(crowns, "paperCut");
}
/** Bãi lầy mặn: cỏ thấp xanh vàng + lạch nước ngoằn ngoèo. */
export function saltMarsh(x0, x1, y0, y1, { seed = 5 } = {}) {
  let s = g(rect(x0, y0, x1 - x0, y1 - y0, K.marsh.face), "paperFlat");
  const rand = rng(seed); let cr = "";
  for (let i = 0; i < 3; i++) { const yy = y0 + (y1 - y0) * (0.25 + i * 0.28); cr += P(taperRibbon([[x0, yy], [x0 + (x1 - x0) * 0.3, yy - 14 + rand() * 28], [x0 + (x1 - x0) * 0.6, yy + 10 - rand() * 20], [x1, yy + 6]], 6, 12, 10), K.sea.light); }
  s += g(cr, "paperCut");
  let tu = "";
  for (let i = 0; i < 28; i++) { const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0) * 0.9 + 8; for (let k = -1; k <= 1; k++) tu += P(taperRibbon([[x + k * 5, y], [x + k * 9, y - 16 - rand() * 10]], 4, 1, 4), i % 2 ? K.marsh.deep : K.marsh.light); }
  return s + g(tu, "paperCut");
}
/** Sóng trắng (bọt) cuộn vào bờ: dải bọt ở (x, y), w. */
export function foam(x, y, w, { seed = 3, k = 1 } = {}) {
  const rand = rng(seed); let s = "";
  for (let i = 0; i < 6; i++) { const px = x + (i / 5 - 0.5) * w, r = w * (0.05 + rand() * 0.04) * k; s += circ(px, y - r * 0.3, r, "#F6F8F6"); }
  s += P(taperRibbon([[x - w / 2, y], [x, y + 4], [x + w / 2, y]], 8 * k, 6 * k, 6), "#F6F8F6");
  return g(s, "paperFlat");
}
/** Đá viên khối băng trên mỏm đá đang tan, nước chảy xuống biển. */
export function iceOnRock(cx, wy, w) {
  let s = g(P(poly([[cx - w * 0.5, wy + 30], [cx - w * 0.42, wy - w * 0.35], [cx - w * 0.1, wy - w * 0.48], [cx + w * 0.3, wy - w * 0.42], [cx + w * 0.5, wy + 30]]), K.rock.deep, ' transform="translate(4 5)"') + P(poly([[cx - w * 0.5, wy + 30], [cx - w * 0.42, wy - w * 0.35], [cx - w * 0.1, wy - w * 0.48], [cx + w * 0.3, wy - w * 0.42], [cx + w * 0.5, wy + 30]]), K.rock.face), "paperFlat");
  const iy = wy - w * 0.46;
  s += g(P(blob([[cx - w * 0.32, iy], [cx - w * 0.28, iy - w * 0.26], [cx + w * 0.05, iy - w * 0.34], [cx + w * 0.26, iy - w * 0.2], [cx + w * 0.24, iy + 2]]), K.iceBlue.deep, ' transform="translate(3 4)"') + P(blob([[cx - w * 0.32, iy], [cx - w * 0.28, iy - w * 0.26], [cx + w * 0.05, iy - w * 0.34], [cx + w * 0.26, iy - w * 0.2], [cx + w * 0.24, iy + 2]]), K.ice.face), "paperE");
  // nước tan chảy xuống từ rìa đá ra biển
  s += g(P(taperRibbon([[cx + w * 0.24, iy + 4], [cx + w * 0.4, iy + w * 0.1], [cx + w * 0.52, wy - w * 0.1], [cx + w * 0.62, wy + 6]], 7, 16, 10), K.sea.light), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// BÀI 4
/** Núi dải sống (mountainBands): rừng xanh rậm, rừng thông, cỏ đá, tuyết. (x, base) chân trái, w, h; snow 0–1 phần đỉnh. */
export function mountainBands(W, H, { snow = 0.2, x0 = W * 0.08, x1 = W * 0.92, base = H * 0.96, peak = H * 0.1, flowersAt = null, bflies = 0, seed = 5, sky = K.sky, pale = 0 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, dim(sky, pale));
  const px = (x0 + x1) / 2;
  const mD = `M${r2(x0)} ${r2(base)} Q${r2(x0 + (px - x0) * 0.55)} ${r2(base - (base - peak) * 0.55)} ${r2(px - (x1 - x0) * 0.04)} ${r2(peak + 8)} Q${r2(px)} ${r2(peak - 6)} ${r2(px + (x1 - x0) * 0.04)} ${r2(peak + 8)} Q${r2(x1 - (x1 - px) * 0.55)} ${r2(base - (base - peak) * 0.55)} ${r2(x1)} ${r2(base)} Z`;
  const bandY = (t) => base - (base - peak) * t; // t: 0 chân, 1 đỉnh
  const id = uid("mt");
  const bands = [[0, 0.32, K.forest], [0.32, 0.56, K.pine], [0.56, 1 - snow, c3("#A9AE7E", "#8A8E62", "#C2C69A")], [1 - snow, 1.05, c3(K.snow, "#D9DCD8", "#FFFFFF")]];
  let inner = "";
  bands.slice().reverse().forEach(([a, b, c], i) => { inner += g(band(x0 - 20, x1 + 20, bandY(b), base + 30, dim(c.face, pale), seed + i * 3, 10, 50), "paperFlat"); });
  // dải đá xen cỏ: vài mảng đá
  let rk = ""; const rand = rng(seed + 2);
  for (let i = 0; i < 6; i++) { const t = 0.6 + rand() * 0.18, wv = (x1 - x0) * (1 - t) * 0.9, x = px + (rand() - 0.5) * wv; rk += ell(x, bandY(t), 16 + rand() * 12, 9, dim(K.rock.face, pale)); }
  inner += g(rk, "paperCut");
  // cây trong dải rừng
  let tr = "";
  for (let i = 0; i < 16; i++) { const t = 0.04 + rand() * 0.24, wv = (x1 - x0) * (1 - t) * 0.85, x = px + (rand() - 0.5) * wv; tr += circ(x, bandY(t), 20 + rand() * 8, dim(i % 2 ? K.forest.light : K.forest.deep, pale)); }
  for (let i = 0; i < 12; i++) { const t = 0.36 + rand() * 0.16, wv = (x1 - x0) * (1 - t) * 0.8, x = px + (rand() - 0.5) * wv, y = bandY(t); tr += P(poly([[x - 12, y + 14], [x, y - 22], [x + 12, y + 14]]), dim(i % 2 ? K.pine.deep : K.pine.light, pale)); }
  inner += g(tr, "paperFlat");
  s += g(P(mD, dim(K.rock.deep, pale), ' transform="translate(6 8)"'), "paperE");
  s += `<defs><clipPath id="${id}"><path d="${mD}"/></clipPath></defs><g clip-path="url(#${id})">${rect(x0 - 10, peak - 20, x1 - x0 + 20, base - peak + 40, dim(K.forest.face, pale))}${inner}</g>`;
  if (flowersAt !== null) {
    let fl = "";
    for (let i = 0; i < 9; i++) { const t = flowersAt + (rand() - 0.5) * 0.06, wv = (x1 - x0) * (1 - t) * 0.6, x = px + (i / 8 - 0.5) * wv, y = bandY(t) + 6; fl += flower5(x, y, 9, i % 3 === 0 ? K.blossom : i % 3 === 1 ? c3("#E9C24A", "#C9A02A", "#F4DA80") : c3("#B9A6D9", "#9886BC", "#D2C4EA")); }
    s += g(fl, "paperFlat");
    let bf = "";
    for (let i = 0; i < bflies; i++) { const t = flowersAt + 0.04 + (i % 2) * 0.05, wv = (x1 - x0) * (1 - t) * 0.5, x = px + (i / Math.max(1, bflies - 1) - 0.5) * wv, y = bandY(t) - 14; bf += bflyTop(x, y, 0.42, { rot: (i % 2 ? 20 : -15) }); }
    s += bf;
  }
  return s;
}
export function flower5(x, y, r, c) {
  let s = "";
  for (let i = 0; i < 5; i++) { const [px, py] = at(x, y, r * 0.9, i * 72 - 90); s += circ(px, py, r * 0.62, c.face); }
  return s + circ(x, y, r * 0.42, "#E2A52A");
}
/** Cành xuân (springBranch): stage = open | closed | bare | full (nở rộ, cánh rụng); trả về body trong khung. */
export function springBranch(x0, y0, x1, y1, stage = "open", { s = 1, white = false, seed = 4 } = {}) {
  const pts = [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - 30 * s], [x1, y1]];
  let out = g(P(taperRibbon(pts, 26 * s, 8 * s, 14), K.bark.face), "paperE");
  // nhánh con
  const twigs = [[0.3, -60, 0.28], [0.5, -110, 0.24], [0.68, -50, 0.22], [0.84, -100, 0.16]];
  const cs = sampleCurve(pts, { per: 20 });
  const ptAt = (t) => cs[Math.min(cs.length - 1, Math.round(t * (cs.length - 1)))];
  const L = Math.hypot(x1 - x0, y1 - y0);
  let tw = "", heads = [];
  for (const [t, a, l] of twigs) { const [px, py] = ptAt(t), [ex, ey] = at(px, py, L * l, a); tw += P(taperRibbon([[px, py], [(px + ex) / 2, (py + ey) / 2 - 6], [ex, ey]], 10 * s, 4 * s, 8), K.bark.face); heads.push([ex, ey], [(px + ex) / 2, (py + ey) / 2 - 4]); }
  heads.push(ptAt(0.42), ptAt(0.95));
  out += g(tw, "paperFlat");
  const bc = white ? K.blossomWhite : K.blossom;
  let fl = "", lv = "";
  heads.forEach(([hx, hy], i) => {
    if (stage === "bare") return;
    if (stage === "closed") { fl += P(blob([[hx, hy - 34 * s], [hx + 13 * s, hy - 8 * s], [hx, hy + 6 * s], [hx - 13 * s, hy - 8 * s]]), mix(bc.deep, "#8A4A48", 0.3)) + P(blob([[hx, hy - 4 * s], [hx + 9 * s, hy + 4 * s], [hx, hy + 10 * s], [hx - 9 * s, hy + 4 * s]]), "#7A9A4E"); return; }
    const r = (stage === "full" ? 22 : 18) * s;
    for (let k = 0; k < 5; k++) { const [px, py] = at(hx, hy, r * 0.85, k * 72 - 90 + i * 11); fl += circ(px, py, r * 0.6, k % 2 ? bc.face : bc.light); }
    fl += circ(hx, hy, r * 0.35, "#D98A6A");
    if (i % 2 === 0) lv += P(blob([[hx + 6 * s, hy + 6 * s], [hx + 22 * s, hy + 2 * s], [hx + 34 * s, hy + 14 * s], [hx + 18 * s, hy + 18 * s]]), K.leaf.light);
  });
  out += g(lv, "paperFlat") + g(fl, "paperE");
  if (stage === "full") { const rand = rng(seed); let pt = ""; for (let i = 0; i < 9; i++) { const px = x0 + rand() * (x1 - x0), py = Math.max(y0, y1) + 60 * s + rand() * 120 * s; pt += tf(px, py, P(blob([[-9, 0], [0, -6], [9, 0], [0, 6]]), bc.face), { rot: rand() * 180, s }); } out += g(pt, "paperFlat"); }
  return out;
}
/** Cụm san hô cành (coralStory): state colour | fading | white | pale; algae: in | out | back | none. */
export function coralClump(cx, gy, h, { state = "colour", algae = "in", seed = 5, big = 1, col = null } = {}) {
  const c = col ?? (state === "white" ? K.coralWhite : state === "fading" ? mix3(K.coral, K.coralWhite, 0.5) : state === "pale" ? mix3(K.coralWhite, K.coral, 0.25) : K.coral);
  let s = coralBranch(cx - h * 0.28, gy, h * 0.82 * big, { col: c, seed }) + coralBranch(cx + h * 0.26, gy, h * 0.74 * big, { col: c, seed: seed + 3 }) + coralBranch(cx, gy, h * big, { col: c, seed: seed + 1 });
  const rand = rng(seed + 9); let dots = "";
  const n = algae === "in" ? 26 : algae === "back" ? 14 : algae === "out" ? 12 : 0;
  for (let i = 0; i < n; i++) {
    let x = cx + (rand() - 0.5) * h * 0.9, y = gy - rand() * h * 0.8;
    if (algae === "out") { x = cx + (rand() - 0.5) * h * 1.4; y = gy - h * (0.7 + rand() * 0.6); }
    if (algae === "back") { x = cx + (rand() - 0.5) * h * 1.2; y = gy - h * (0.4 + rand() * 0.6); }
    dots += circ(x, y, h * 0.022, i % 2 ? K.algae : K.algaeLight);
  }
  if (n) s += g(dots, "paperCut");
  return s;
}
export const mix3 = (a, b, t) => ({ face: mix(a.face, b.face, t), deep: mix(a.deep, b.deep, t), light: mix(a.light, b.light, t) });
/** Biển nông (nền coralStory): mặt nước ở sy, đáy cát gy; warm 0–1 (ửng cam); sun cỡ (0 = không). */
export function reefWater(W, H, { sy = H * 0.14, gy = H * 0.86, warm = 0, sunK = 1, seed = 4, sky = null } = {}) {
  const wc = [mix(K.seaPale.face, K.seaWarm.face, warm), mix(mix(K.seaPale.face, K.sea.face, 0.5), K.seaWarm.deep, warm * 0.8), mix(K.sea.face, "#C98A62", warm * 0.7)];
  let s = rect(-5, -5, W + 10, sy + 20, sky ?? (warm > 0.3 ? "#F2D2A8" : K.sky));
  if (sunK > 0) s += sunDisc(W * 0.76, sy * 0.45 + 6, Math.min(W, H) * 0.06 * sunK, { pale: warm < 0.3 && sunK < 1 });
  for (let i = 0; i < 3; i++) s += g(band(-20, W + 20, sy + i * (gy - sy) * 0.33, H + 20, wc[i], seed + i, i ? 3 : 5), i ? "paperCut" : "paperFlat");
  s += g(band(-20, W + 20, gy, H + 20, K.sand.deep, seed + 5, 6) + band(-20, W + 20, gy + 8, H + 20, K.sand.face, seed + 6, 6), "paperFlat");
  return s;
}
/** Đàn cá bạc nhỏ. */
export function fishSchool(cx, cy, w, h, n = 12, { seed = 6, dir = -1, s = 60 } = {}) {
  const rand = rng(seed); let out = "";
  for (let i = 0; i < n; i++) out += silverFish(cx + (rand() - 0.5) * w, cy + (rand() - 0.5) * h, s * (0.8 + rand() * 0.4), { dir });
  return out;
}

// ---------------------------------------------------------------------------
// Máy xuất
export async function run(jobs, label = "sk110a") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/trai-dat-dang-nong-len/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/trai-dat-dang-nong-len") : path.join(OUTBASE, "jpg");
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(jpgDir, { recursive: true });
  for (const [name, make] of jobs) {
    if (filter && !name.includes(filter)) continue;
    const svg = await make();
    if (/stroke=|Gradient|<text|marker/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text/marker`);
    writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    const info = await sharp(Buffer.from(svg), { density: 72 }).resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
    console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
  console.log("svg:", svgDir, "\njpg:", jpgDir);
}
