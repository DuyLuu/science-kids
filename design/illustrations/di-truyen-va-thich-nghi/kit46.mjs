// SK-109 (designer 2, 05/12): mảnh giấy cắt và máy xuất cho bài 4–6 của Scientist #6 "Di truyền và thích nghi"
// (04-thuc-vat-thich-nghi, 05-mo-chim-tren-dao, 06-thich-nghi-tot-thi-song-sot). Bài vẽ ở bai4.mjs, bai5.mjs, bai6.mjs.
// Designer 1 (bài 1–3) có kit riêng; file này chỉ import bộ mảnh chung đã có (lich-su-trai-dat-va-su-song/kit14.mjs và
// kit57.mjs, qua đó trai-dat-chuyen-dong/kit14.mjs), không sửa file của ai.
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng (lớp sẫm lệch dưới + mặt) và bóng giấy paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất
// JPEG. run() chặn stroke/gradient/text/marker. Gân lá, chân chim, râu bọ là dải giấy mảnh (path tô kín), không phải nét.
//
// Luật riêng (ticket SK-109): không người, không tay; không cảnh chim mổ bọ hay bướm (chim chỉ bay qua phía trên, nhìn
// xuống, hoặc quay lưng bay đi); không xác; không cây phát sinh, không "thang tiến hoá"; không ống khói, nhà máy.
//
// Bốn mẫu chính theo content-editor B:
//   rainLayers(W,H)      nền `stack` bốn tầng rừng mưa (trời có ngọn cây vượt tán · tầng tán · dưới tán · nền rừng)
//   finch(x,gy,s,o)      chim sẻ đất, cùng một con chim cho cả bài 5; beak: deep|mid|small|thin|long|flat|hooked
//   selectionRing(W,H)   nền `cycle` đất nâu, sáu chỗ trống kem đặt đều trên vòng
//   beetle(x,y,s,o)      bọ cánh cứng nhìn từ trên, một dáng; col: brown|hide (nâu lẫn đất)|green|red|yellow|tan|mid; soilBg nền đất nâu
//
// Mục lục khác:
//   tiện ích: lay · ribbon(pts, w0, w1) dải giấy thuôn · M (hệ toạ độ con vật) · ringPts
//   cây:      dripLeaf · roundLeaf · heartLeaf · strapLeaf · twigLeaves · seedling · plantDrip (cây lá chóp dài) ·
//             roundPlant · pitcher · orchid · fernClump · strapClump · trunk · canopyBlob · giantCrown · vineOn ·
//             tendrilCoil · litter (lá rụng) · sunbeam · rain · waterDrop · needleTree · grassClump · youngTree
//   đảo:      skyGround · crackedGround · drySeedSpiky · tinySeeds · dryBush · cactusPad · nest · chick · songArcs ·
//             notebook · pencil · islandRock · sunHot
//   bọ, bướm: beetle · beetleEggs · birdOver (chim nhỏ bay, nhìn từ dưới) · birdAway · moth · bark (vỏ cây nhạt/sẫm)
//   thí nghiệm: woodTable · trayTop · paperBit · crayon
//   khác:     dog · ball · caterpillar · butterfly · bee · flower5 · beanSprout · fossilFoot · rockLayers
//   máy xuất: run(jobs, label)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, T, SC, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, roundWin,
  docLight, dim, tf,
} from "../lich-su-trai-dat-va-su-song/kit14.mjs";
import { lay, M } from "../lich-su-trai-dat-va-su-song/kit57.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, T, SC, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, roundWin,
  docLight, dim, tf, lay, M,
};

// ---------------------------------------------------------------------------
// Bảng màu (token style E pha màu tự nhiên dịu)
const c3 = (face, deep, light) => ({ face, deep, light });
export const G = {
  cream: SC.card,
  sky: "#C9DDE6", skyBright: "#BFD8E2", skyWarm: "#EFE2C2", skyHot: "#F1DDB0",
  // rừng mưa
  leaf: c3("#5E9446", "#3F6E33", "#86B866"),
  leafDark: c3("#3E6E3E", "#2B5230", "#5A8C55"),
  leafShade: c3("#476E4F", "#33543C", "#64896A"),
  leafPale: c3("#8DB867", "#6C9A4B", "#B1D18C"),
  canopy: c3("#4F8545", "#3A6838", "#6FA35E"),
  canopyFar: c3("#7FA36B", "#638A54", "#9DBD88"),
  under: c3("#2F4E3E", "#233D31", "#40624F"),
  floor: c3("#6B5038", "#523C2A", "#86674B"),
  litterC: ["#9C6B3E", "#B58550", "#7E5532", "#A9784A"],
  bark: c3("#7A5B42", "#5C4331", "#94735A"),
  barkDark: c3("#4E3A2C", "#3A2B20", "#64503F"),
  moss: c3("#7E9A4E", "#617D3A", "#9DB86A"),
  root: c3("#EDE6D2", "#CFC5AA", "#F8F4E8"),
  orchid: c3("#F4EEF2", "#D9C9D6", "#FFFFFF"), orchidLip: "#9C5A8E", orchidLipDeep: "#7A3F6E",
  purple: c3("#8E6AA6", "#6E4E86", "#AE8EC2"),
  pitcher: c3("#8DAA4E", "#6A8738", "#AFC77A"), pitcherRed: c3("#A8483A", "#7E3226", "#C46A58"), pitcherRim: "#B03E38",
  rajah: c3("#8E3A3E", "#6A2730", "#AE5A5A"),
  water: c3("#A9CFDC", "#7FB2C6", "#D3E8EF"),
  rainC: "#D6E4EA",
  sun: c3("#F0C24E", "#D59A2E", "#F8DC8A"), beam: "#F6E3A0",
  // đảo, chim sẻ
  dryGround: c3("#C9A77A", "#A88658", "#DDC29C"), crack: "#8E6E48",
  greenGround: c3("#8EAA5A", "#6E8A42", "#AEC67C"),
  lava: c3("#4A4440", "#34302D", "#655E58"),
  sea: c3("#6FA3BC", "#4F87A3", "#9CC3D4"),
  finch: { face: "#5E4A3C", deep: "#43352B", light: "#7E6656", belly: "#8C7A6A", beak: "#3A322C", beakLight: "#5A5048", eye: "#141110", leg: "#3E3530", chest: "#E2B53A" },
  finchPale: { face: "#C2B3A3", deep: "#A69684", light: "#D8CCBE", belly: "#D2C6B8", beak: "#B8AA9A", beakLight: "#CDBFB0", eye: "#3A322C", leg: "#A69684" },
  hi: c3("#E0873A", "#B9662A", "#F0A862"),
  seed: c3("#8C6A44", "#6A4E30", "#AA8A62"), seedSmall: "#B89A6A",
  twig: c3("#8A7258", "#6A563F", "#A68E72"),
  grass: c3("#A3B36A", "#7F8E4C", "#C2CE8C"),
  nest: c3("#B39462", "#8E7246", "#CDB284"),
  cactus: c3("#6E9A5A", "#517A42", "#8EB878"), cactusFlower: "#E8C33A",
  paperPage: c3("#FBF6EA", "#E2D4B4", "#FFFFFF"), ink: "#5A4E42",
  // bọ, bướm
  soil: c3("#7A5A3E", "#5E442E", "#94735A"),
  pebble: c3("#A39888", "#827768", "#BDB3A4"),
  beetleBrown: { face: "#5A3C26", deep: "#3E2818", light: "#8A6644", leg: "#3A2818" },
  beetleHide: { face: "#6E4F34", deep: "#553C27", light: "#86664A", leg: "#4A3424" },
  beetleGreen: { face: "#5FA046", deep: "#3F7A33", light: "#86C066", leg: "#2E4A24" },
  beetleRed: { face: "#B8453A", deep: "#8A2E26", light: "#D46A5A", leg: "#4A2420" },
  beetleYellow: { face: "#E2B32E", deep: "#B98A16", light: "#F0D06A", leg: "#5A4420" },
  beetleTan: { face: "#7E7A3E", deep: "#5E5A2C", light: "#9C985A", leg: "#3E3A20" },
  beetleMid: { face: "#5A7A3A", deep: "#405C28", light: "#789A56", leg: "#2E3A1E" },
  egg: c3("#F1E7CC", "#D3C6A2", "#FBF6EA"),
  barkPale: c3("#C9C2B2", "#A9A291", "#DDD7CA"), lichen: ["#AEB79A", "#9FA88E", "#C3C9B3", "#8E9784"],
  barkBlack: c3("#3A3532", "#2A2624", "#4E4844"),
  mothPale: { face: "#E6E0D2", deep: "#C2BBAA", spot: "#5A544C", body: "#B9B2A2" },
  mothDark: { face: "#3E3934", deep: "#2A2622", spot: "#6A635A", body: "#2E2A26" },
  bird: c3("#7A6A5A", "#5C4E40", "#9A8A78"), birdShadow: "#5E4E3E",
  // thí nghiệm
  wood: c3("#D9B98A", "#B8976A", "#E8D0A8"),
  tray: c3("#8C969A", "#6E777B", "#AAB3B6"),
  pBrown: "#8A6040", pGreen: "#6FA84E", pWhite: "#F7F2E4",
  crayonBrown: c3("#7A5232", "#5A3A22", "#9A7050"), crayonGreen: c3("#5E9E46", "#437A32", "#80BC66"),
  // khác
  dog: c3("#C99A62", "#A57A46", "#E2BC88"), dogDark: "#6E5034",
  ballC: c3("#A93A27", "#6E2216", "#C8644D"),
  bee: c3("#E2A52A", "#B97F16", "#F0C873"), beeDark: "#2E2A24", wing: "#EAF1F2",
  butter: c3("#E08A3A", "#B9662A", "#F2B06A"),
  bean: c3("#E3CFA0", "#C2AC78", "#F1E2C0"),
  bone: c3("#EADFC4", "#B5A27E", "#F6EEDC"),
  layers: [c3("#A99A80", "#8A7C64", "#C2B59C"), c3("#C29A72", "#A27C56", "#D8B490"), c3("#D9C79F", "#BBA87E", "#E8DABA")],
};

// ---------------------------------------------------------------------------
// Tiện ích
/** Dải giấy thuôn đi qua các điểm, rộng w0 ở đầu, w1 ở cuối (tô kín, không stroke). */
export function ribbon(pts, w0, w1 = w0) {
  const n = pts.length;
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
    L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]);
    R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
  }
  const all = [...L, ...R.reverse()];
  return "M" + all.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L") + " Z";
}
/** Đường cong bậc hai lấy mẫu thành điểm. */
export function qpts(a, c, b, n = 10) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
  }
  return out;
}
/** n điểm đều trên vòng tròn (bắt đầu ở đỉnh, theo chiều kim đồng hồ). */
export const ringPts = (cx, cy, R, n) => Array.from({ length: n }, (_, i) => [cx + R * Math.sin((2 * Math.PI * i) / n), cy - R * Math.cos((2 * Math.PI * i) / n)]);
const rot = (x, y, deg) => ` transform="rotate(${r2(deg)} ${r2(x)} ${r2(y)})"`;
/** Elip giấy hai lớp. */
export const ell2 = (cx, cy, rx, ry, c, f = "paperFlat") => gD(ell(cx + 2, cy + 3, rx, ry, c.deep), f) + gD(ell(cx, cy, rx * 0.95, ry * 0.93, c.face), "paperCut");

// ---------------------------------------------------------------------------
// LÁ, CÂY
function smoothLeaf(x, y, L, w, deg, tip, round) {
  const rad = (deg * Math.PI) / 180, cs = Math.cos(rad), sn = Math.sin(rad);
  const P2 = (a, b) => `${r2(x + a * cs - b * sn)} ${r2(y + a * sn + b * cs)}`;
  const body = L * (1 - tip);
  return `M${P2(0, 0)} C${P2(body * 0.15, -w * 0.5)} ${P2(body * round, -w * 0.62)} ${P2(body * 0.9, -w * 0.28)} ` +
    `C${P2(body * 1.02, -w * 0.12)} ${P2(L * (1 - tip * 0.5), -w * 0.03)} ${P2(L, 0)} ` +
    `C${P2(L * (1 - tip * 0.5), w * 0.03)} ${P2(body * 1.02, w * 0.12)} ${P2(body * 0.9, w * 0.28)} ` +
    `C${P2(body * round, w * 0.62)} ${P2(body * 0.15, w * 0.5)} ${P2(0, 0)} Z`;
}
/** Gân giữa: dải giấy mảnh sáng từ gốc tới gần chóp. */
function midVein(x, y, L, deg, w, col) {
  const rad = (deg * Math.PI) / 180;
  const e = [x + Math.cos(rad) * L * 0.9, y + Math.sin(rad) * L * 0.9];
  return pD(ribbon([[x, y], e], Math.max(2, w * 0.07), 1), col, ' opacity="0.75"');
}
/** Lá chóp dài (mũi nhỏ giọt). tip = phần chóp trên chiều dài lá (0,3–0,4 là chóp dài rõ). */
export function dripLeaf(x, y, L, w, deg, c = G.leaf, { tip = 0.36, vein = true, f = "paperE" } = {}) {
  const d = smoothLeaf(x, y, L, w, deg, tip, 0.45);
  let s = gD(pD(d, c.deep, ' transform="translate(2 3)"') + pD(d, c.face), f);
  if (vein) s += gD(midVein(x, y, L * (1 - tip * 0.3), deg, w, c.light), "paperCut");
  return s;
}
/** Lá tròn bầu (không chóp). */
export function roundLeaf(x, y, L, w, deg, c = G.leaf, { vein = true, f = "paperE" } = {}) {
  const d = smoothLeaf(x, y, L, w * 1.05, deg, 0.05, 0.55);
  let s = gD(pD(d, c.deep, ' transform="translate(2 3)"') + pD(d, c.face), f);
  if (vein) s += gD(midVein(x, y, L * 0.85, deg, w, c.light), "paperCut");
  return s;
}
/** Lá to hình tim, gốc (x, y) là chỗ cuống gắn, lá rủ theo deg. */
export function heartLeaf(x, y, L, deg, c = G.leafShade, { f = "paperE" } = {}) {
  const rad = (deg * Math.PI) / 180, cs = Math.cos(rad), sn = Math.sin(rad);
  const P2 = (a, b) => `${r2(x + a * cs - b * sn)} ${r2(y + a * sn + b * cs)}`;
  const w = L * 0.82;
  const d = `M${P2(L * 0.08, 0)} C${P2(-L * 0.12, -w * 0.5)} ${P2(L * 0.3, -w * 0.72)} ${P2(L * 0.6, -w * 0.4)} C${P2(L * 0.8, -w * 0.22)} ${P2(L * 0.92, -w * 0.06)} ${P2(L, 0)} ` +
    `C${P2(L * 0.92, w * 0.06)} ${P2(L * 0.8, w * 0.22)} ${P2(L * 0.6, w * 0.4)} C${P2(L * 0.3, w * 0.72)} ${P2(-L * 0.12, w * 0.5)} ${P2(L * 0.08, 0)} Z`;
  let s = gD(pD(d, c.deep, ' transform="translate(3 4)"') + pD(d, c.face), f);
  let v = midVein(x + cs * L * 0.08, y + sn * L * 0.08, L * 0.85, deg, L * 0.6, c.light);
  for (const k of [-1, 1]) for (const t of [0.3, 0.55]) {
    const bx = x + cs * L * t, by = y + sn * L * t;
    const a = rad + k * 0.9;
    v += pD(ribbon([[bx, by], [bx + Math.cos(a) * L * 0.26, by + Math.sin(a) * L * 0.26]], L * 0.025, 1), c.light, ' opacity="0.6"');
  }
  return s + gD(v, "paperCut");
}
/** Lá dài như dải băng (phong lan, cây biểu sinh). */
export function strapLeaf(x, y, L, w, deg, c = G.leaf, bend = 0.25) {
  const rad = (deg * Math.PI) / 180;
  const e = [x + Math.cos(rad) * L, y + Math.sin(rad) * L];
  const m = [x + Math.cos(rad) * L * 0.5 - Math.sin(rad) * L * bend, y + Math.sin(rad) * L * 0.5 + Math.cos(rad) * L * bend];
  const pts = qpts([x, y], m, e, 12);
  const d = ribbon(pts, w, w * 0.25);
  return gD(pD(d, c.deep, ' transform="translate(2 3)"') + pD(d, c.face), "paperFlat");
}
/** Cuống, cành mảnh (dải giấy). */
export const stem = (pts, w0, w1, col = G.twig.face, f = "paperFlat") => gD(pD(ribbon(pts, w0, w1), col), f);
/** Cây con hai lá. (x, gy) gốc. */
export function seedling(x, gy, h, { c = G.leafPale, leaves = 2 } = {}) {
  let s = stem(qpts([x, gy], [x - h * 0.06, gy - h * 0.5], [x, gy - h * 0.82]), h * 0.07, h * 0.05, "#7E9A55");
  s += roundLeaf(x, gy - h * 0.8, h * 0.5, h * 0.28, -150, c, { vein: true, f: "paperFlat" }) + roundLeaf(x, gy - h * 0.8, h * 0.5, h * 0.28, -30, c, { vein: true, f: "paperFlat" });
  if (leaves > 2) s += roundLeaf(x, gy - h * 0.86, h * 0.34, h * 0.2, -95, c, { f: "paperFlat" });
  return s;
}
/** Cây bụi nhỏ lá chóp dài, lá mọc so le, rủ xuống. (x, gy) gốc, h cao. */
export function plantDrip(x, gy, h, { c = G.leaf, n = 6, seed = 3, tip = 0.36, wet = false } = {}) {
  const rand = rng(seed);
  const top = [x + h * 0.06, gy - h * 0.92];
  const pts = qpts([x, gy], [x - h * 0.06, gy - h * 0.5], top, 12);
  let s = stem(pts, h * 0.055, h * 0.025, G.twig.face);
  let lv = "";
  for (let i = 0; i < n; i++) {
    const t = 0.3 + (i / Math.max(1, n - 1)) * 0.62, side = i % 2 ? 1 : -1;
    const [bx, by] = pts[Math.round(t * 12)];
    const deg = side > 0 ? 18 + rand() * 30 : 132 + rand() * 30;
    const L = h * (0.44 - t * 0.14) * (0.9 + rand() * 0.2);
    lv += dripLeaf(bx, by, L, L * 0.36, deg, c, { tip, f: "paperFlat" });
    if (wet && i % 2 === 0) {
      const rad = (deg * Math.PI) / 180;
      lv += waterDrop(bx + Math.cos(rad) * L, by + Math.sin(rad) * L + h * 0.035, h * 0.02);
    }
  }
  // lá non ở ngọn
  lv += dripLeaf(top[0], top[1], h * 0.2, h * 0.07, -70, c, { tip, f: "paperFlat", vein: false });
  return s + lv;
}
/** Cây lá tròn nhỏ. */
export function roundPlant(x, gy, h, { c = G.leafPale, n = 5, seed = 5 } = {}) {
  const rand = rng(seed);
  let s = stem(qpts([x, gy], [x - h * 0.03, gy - h * 0.5], [x, gy - h * 0.85]), h * 0.06, h * 0.03, G.twig.face);
  for (let i = 0; i < n; i++) {
    const t = 0.3 + (i / (n - 1)) * 0.55, side = i % 2 ? 1 : -1;
    const deg = side > 0 ? 15 + rand() * 30 : 135 + rand() * 30;
    s += roundLeaf(x, gy - h * t, h * (0.36 - t * 0.1), h * 0.24, deg, c, { f: "paperFlat" });
  }
  return s;
}
/** Giọt nước giấy (đỉnh nhọn ở trên, (x, y) tâm phần tròn). */
export function waterDrop(x, y, r, c = G.water) {
  const d = `M${r2(x)} ${r2(y - r * 1.7)} C${r2(x + r * 0.5)} ${r2(y - r * 0.9)} ${r2(x + r)} ${r2(y - r * 0.35)} ${r2(x + r)} ${r2(y + r * 0.1)} A${r2(r)} ${r2(r)} 0 0 1 ${r2(x - r)} ${r2(y + r * 0.1)} C${r2(x - r)} ${r2(y - r * 0.35)} ${r2(x - r * 0.5)} ${r2(y - r * 0.9)} ${r2(x)} ${r2(y - r * 1.7)} Z`;
  return gD(pD(d, c.deep, ' transform="translate(1.5 2)"') + pD(d, c.face), "paperFlat") + gD(ell(x - r * 0.35, y - r * 0.2, r * 0.22, r * 0.34, c.light, ' opacity="0.9"'), "paperCut");
}
/** Màn mưa: vệt mưa xiên (dải giấy mảnh). */
export function rain(x0, x1, y0, y1, { n = 30, seed = 9, len = 46, w = 5, slant = 0.25, col = G.rainC, op = 0.85 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0 - len);
    s += pD(ribbon([[x, y], [x - len * slant, y + len]], w * 0.5, w), col, ` opacity="${op}"`);
  }
  return gD(s, "paperCut");
}
/** Cây nắp ấm: (x, y) điểm đáy bình, s cỡ (bình cao ~200·s). lid: độ mở nắp (0 sát miệng … 1 mở rộng). col: green | red | rajah.
 *  Nhìn nghiêng: bình hình vò (phình dưới, thắt eo), vành miệng đỏ có gờ nằm nghiêng, nắp như chiếc lá tròn gắn ở mép sau
 *  miệng, chếch lên; tua cuốn nối từ đầu lá xuống đáy sau bình. */
export function pitcher(x, y, s = 1, { col = "green", lid = 0.7, tendril = true, dir = 1 } = {}) {
  const c = col === "rajah" ? G.rajah : col === "red" ? G.pitcherRed : G.pitcher;
  const accent = col === "green" ? G.pitcherRed : col === "red" ? c3("#7E2A22", "#5E1E18", "#9E4036") : c3("#5E1E28", "#4E1C24", "#7E3440");
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let out = "";
  if (tendril) {
    out += stem(qpts(pt(-40, -26), pt(-110, -10), pt(-150, -70)).concat(qpts(pt(-150, -70), pt(-180, -120), pt(-240, -110)).slice(1)), 8 * s, 6 * s, c.deep);
    out += dripLeaf(X(-240), Y(-110), 170 * s, 54 * s, dir > 0 ? 196 : -16, G.leaf, { tip: 0.12, f: "paperFlat" });
  }
  // thân bình
  const body = blob([pt(0, 2), pt(44, -8), pt(62, -52), pt(52, -100), pt(38, -138), pt(40, -170), pt(-34, -186), pt(-38, -150), pt(-46, -104), pt(-60, -52), pt(-42, -8)]);
  out += gD(pD(body, c.deep, ' transform="translate(4 5)"') + pD(body, c.face), "paperE");
  // đốm
  let sp = "";
  const rand = rng(7);
  for (let i = 0; i < 11; i++) sp += ell(X(-38 + rand() * 80), Y(-24 - rand() * 130), 6 * s, 8 * s, accent.face, ' opacity="0.7"');
  out += gD(sp, "paperCut");
  out += gD(pD(blob([pt(-26, -30), pt(-16, -36), pt(-14, -130), pt(-24, -126)]), c.light, ' opacity="0.65"'), "paperCut");
  // hai cánh gờ phía trước
  out += gD(pD(ribbon([pt(30, -20), pt(44, -80), pt(34, -150)], 9 * s, 6 * s), c.light), "paperCut");
  // vành miệng nghiêng (cao ở sau, thấp ở trước)
  const rimC = pt(2, -178), deg = -14 * dir;
  const rr = ` transform="rotate(${r2(deg)} ${r2(rimC[0])} ${r2(rimC[1])})"`;
  out += gD(ell(rimC[0], rimC[1] + 3, 50 * s, 15 * s, accent.deep, rr), "paperFlat");
  out += gD(ell(rimC[0], rimC[1], 48 * s, 14 * s, G.pitcherRim, rr) + ell(rimC[0], rimC[1] - 1, 32 * s, 6.5 * s, "#5A2E28", rr), "paperCut");
  // nắp: lá tròn gắn mép sau miệng, chếch lên phía trước theo độ mở
  const hinge = pt(-34, -190);
  const ang = -(20 + lid * 45);
  const lidD = (k) => `M${r2(hinge[0])} ${r2(hinge[1])} C${r2(X(-50))} ${r2(Y(-224 - lid * 18))} ${r2(X(-8))} ${r2(Y(-262 - lid * 30))} ${r2(X(28 - lid * 12))} ${r2(Y(-240 - lid * 40))} C${r2(X(46 - lid * 14))} ${r2(Y(-222 - lid * 30))} ${r2(X(14))} ${r2(Y(-196))} ${r2(hinge[0])} ${r2(hinge[1])} Z`;
  out += gD(pD(lidD(), c.deep, ' transform="translate(3 4)"') + pD(lidD(), c.face), "paperFlat");
  out += gD(ell(X(-6 + lid * 2), Y(-226 - lid * 22), 14 * s, 8 * s, accent.face, ` opacity="0.6" transform="rotate(${r2(ang * dir)} ${r2(X(-6))} ${r2(Y(-226 - lid * 22))})"`), "paperCut");
  return out;
}
/** Khóm phong lan bám cành: (x, y) chỗ bám trên cành. */
export function orchid(x, y, s = 1, { flowers = 3, seed = 4, dir = 1 } = {}) {
  const rand = rng(seed);
  let out = "";
  // rễ trắng ôm cành
  let rt = "";
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 26 * s;
    rt += pD(ribbon(qpts([x + a * 0.3, y - 4 * s], [x + a, y + 18 * s], [x + a * 1.3 + (rand() - 0.5) * 20 * s, y + 40 * s]), 7 * s, 4 * s), G.root.face);
  }
  out += gD(rt, "paperFlat");
  // lá dải dày
  out += strapLeaf(x, y - 6 * s, 120 * s, 26 * s, -160 + (dir < 0 ? 0 : 0), G.leaf, 0.18) + strapLeaf(x, y - 6 * s, 130 * s, 28 * s, -20, G.leafDark, -0.18) + strapLeaf(x, y - 8 * s, 90 * s, 22 * s, -120, G.leaf, 0.12);
  // cành hoa
  const top = [x + dir * 50 * s, y - 150 * s];
  out += stem(qpts([x, y - 10 * s], [x + dir * 6 * s, y - 120 * s], top), 6 * s, 4 * s, "#7E8E4E");
  for (let i = 0; i < flowers; i++) {
    const t = 0.55 + i * 0.22;
    const fx = x + dir * (6 + i * 26) * s + (i === 0 ? -10 : 0) * s, fy = y - (90 + i * 26) * s;
    out += orchidFlower(fx + dir * 20 * s, fy - 10 * s, 26 * s * (1 - i * 0.08));
  }
  return out;
}
/** Hoa lan trắng môi tím. */
export function orchidFlower(x, y, r) {
  let p = "";
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * Math.PI / 180;
    p += ell(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.52, r * 0.3, G.orchid.face, rot(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, i * 72));
  }
  return gD(p.replace(/fill="[^"]+"/g, `fill="${G.orchid.deep}"`), "paperFlat").replace(/<g /, '<g transform="translate(2 3)" ') + gD(p, "paperCut") +
    gD(ell(x, y + r * 0.2, r * 0.34, r * 0.42, G.orchidLip) + ell(x, y + r * 0.05, r * 0.14, r * 0.14, T.vang_hoe), "paperCut");
}
/** Khóm dương xỉ: (x, y) gốc. dir quạt lên trên. */
export function fernClump(x, y, s = 1, { c = G.leafPale, n = 5, seed = 6, up = -90 } = {}) {
  const rand = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const deg = up - 60 + (120 * i) / (n - 1) + (rand() - 0.5) * 10;
    out += frond(x, y, 120 * s * (0.75 + rand() * 0.3), deg, c);
  }
  return out;
}
export function frond(x, y, L, deg, c = G.leafPale) {
  const rad = (deg * Math.PI) / 180;
  const e = [x + Math.cos(rad) * L, y + Math.sin(rad) * L];
  const m = [x + Math.cos(rad) * L * 0.5 + Math.sin(rad) * L * 0.12, y + Math.sin(rad) * L * 0.5 - Math.cos(rad) * L * 0.12];
  const pts = qpts([x, y], m, e, 10);
  let d = ribbon(pts, L * 0.035, L * 0.01);
  for (let i = 1; i < 10; i++) {
    const [px, py] = pts[i];
    const k = 1 - i / 10;
    for (const sd of [-1, 1]) {
      const a = rad + sd * 1.1;
      const q = [px + Math.cos(a) * L * 0.16 * (0.4 + k), py + Math.sin(a) * L * 0.16 * (0.4 + k)];
      d += " " + blob([[px, py], [(px + q[0]) / 2 + Math.cos(rad) * L * 0.025, (py + q[1]) / 2 + Math.sin(rad) * L * 0.025], q, [(px + q[0]) / 2 - Math.cos(rad) * L * 0.02, (py + q[1]) / 2 - Math.sin(rad) * L * 0.02]]);
    }
  }
  return gD(pD(d, c.deep, ' transform="translate(2 3)"') + pD(d, c.face), "paperFlat");
}
/** Khóm cây biểu sinh lá dải (không hoa). */
export function strapClump(x, y, s = 1, { c = G.leaf, seed = 2 } = {}) {
  let out = "";
  let rt = "";
  for (let i = 0; i < 4; i++) rt += pD(ribbon(qpts([x + (i - 1.5) * 8 * s, y], [x + (i - 1.5) * 22 * s, y + 18 * s], [x + (i - 1.5) * 30 * s, y + 36 * s]), 6 * s, 3 * s), G.root.face);
  out += gD(rt, "paperFlat");
  for (const [deg, L, b, cc] of [[-170, 150, 0.2, c], [-140, 170, 0.16, G.leafDark], [-105, 160, 0.08, c], [-75, 170, -0.1, G.leafDark], [-40, 160, -0.16, c], [-10, 140, -0.2, G.leafDark]]) out += strapLeaf(x, y - 4 * s, L * s, 20 * s, deg, cc, b);
  return out;
}
/** Thân cây thẳng (x giữa, từ y0 tới y1), rộng w. */
export function trunk(x, y0, y1, w, c = G.bark, { seed = 3, buttress = false } = {}) {
  const rand = rng(seed);
  const d = poly([[x - w * 0.42, y0], [x + w * 0.42, y0], [x + w * 0.5, y1], [x - w * 0.5, y1]]);
  let s = gD(pD(d, c.deep, ' transform="translate(4 0)"') + pD(d, c.face), "paperE");
  let st = "";
  for (let i = 0; i < 5; i++) {
    const xx = x - w * 0.3 + rand() * w * 0.6, ya = y0 + rand() * (y1 - y0) * 0.6;
    st += pD(ribbon([[xx, ya], [xx + (rand() - 0.5) * w * 0.1, ya + (y1 - y0) * 0.3]], w * 0.06, w * 0.03), c.light, ' opacity="0.6"');
  }
  s += gD(st, "paperCut");
  if (buttress) {
    for (const k of [-1, 1]) {
      const b = poly([[x + k * w * 0.3, y1 - (y1 - y0) * 0.25], [x + k * w * 0.5, y1 - (y1 - y0) * 0.1], [x + k * w * 1.4, y1], [x + k * w * 0.3, y1]]);
      s += gD(pD(b, c.deep), "paperFlat") + gD(pD(b, c.face, ' transform="translate(' + (-k * 3) + ' -2)"'), "paperCut");
    }
  }
  return s;
}
/** Đám tán lá tròn (blob) nhiều lớp. */
export function canopyBlob(cx, cy, rx, ry, c = G.canopy, { seed = 5, n = 7, f = "paperE" } = {}) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, k = i % 2 ? 0.82 + rand() * 0.08 : 1 + rand() * 0.08;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let s = gD(pD(blob(pts), c.deep, ' transform="translate(3 5)"') + pD(blob(pts), c.face), f);
  let hl = "";
  for (let i = 0; i < 3; i++) hl += ell(cx - rx * 0.35 + rand() * rx * 0.5, cy - ry * 0.35 + rand() * ry * 0.3, rx * 0.26, ry * 0.2, c.light, ' opacity="0.75"');
  return s + gD(hl, "paperCut");
}
/** Ngọn cây khổng lồ vượt tán: tán rộng dẹt nhiều đám (x tâm, y đáy tán). */
export function giantCrown(x, y, w, { c = G.canopy, seed = 8, trunkH = 0, trunkW = null } = {}) {
  let s = "";
  if (trunkH) s += trunk(x, y - w * 0.05, y + trunkH, trunkW ?? w * 0.09, G.bark, { seed });
  // cành
  s += stem([[x, y + 4], [x - w * 0.28, y - w * 0.1]], w * 0.04, w * 0.02, G.bark.deep) + stem([[x, y + 4], [x + w * 0.3, y - w * 0.12]], w * 0.04, w * 0.02, G.bark.deep);
  s += canopyBlob(x - w * 0.3, y - w * 0.14, w * 0.24, w * 0.1, c, { seed: seed + 1 });
  s += canopyBlob(x + w * 0.3, y - w * 0.15, w * 0.24, w * 0.1, c, { seed: seed + 2 });
  s += canopyBlob(x, y - w * 0.2, w * 0.3, w * 0.13, c, { seed: seed + 3 });
  return s;
}
/** Dây leo lá tròn quấn quanh thân cây (x thân, từ y0 dưới lên y1). */
export function vineOn(x, y0, y1, w, { c = G.leafPale, seed = 4, turns = 3, leaves = 9 } = {}) {
  const rand = rng(seed);
  const pts = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push([x + Math.sin(t * turns * Math.PI * 2) * w * 0.55, y0 + (y1 - y0) * t]);
  }
  let s = gD(pD(ribbon(pts, 9, 6), "#5E8A3E"), "paperFlat");
  for (let i = 0; i < leaves; i++) {
    const t = (i + 0.5) / leaves;
    const [px, py] = pts[Math.round(t * N)];
    const side = Math.sin(t * turns * Math.PI * 2) > 0 ? 1 : -1;
    s += roundLeaf(px, py, w * 0.55 + rand() * w * 0.15, w * 0.4, side > 0 ? -20 - rand() * 30 : -160 + rand() * 30, c, { f: "paperFlat" });
  }
  return s;
}
/** Tua cuốn xoắn ốc (dải giấy) quanh thân tròn: quấn ngang thân rộng w ở (x, y). */
export function tendrilCoil(x, y, w, h, { turns = 3.5, c = "#6E9E46" } = {}) {
  const pts = [];
  const N = 70;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push([x + Math.cos(t * turns * Math.PI * 2) * w * 0.56, y - h * t + Math.sin(t * turns * Math.PI * 2) * w * 0.12]);
  }
  // phần sau thân (mờ hơn) và phần trước
  let back = "", front = "";
  for (let i = 0; i < N; i++) {
    const t = (i + 0.5) / N;
    const seg = ribbon([pts[i], pts[i + 1]], 12, 12);
    if (Math.sin(t * turns * Math.PI * 2) < 0) back += pD(seg, mix(c, "#2E4A2E", 0.35)); else front += pD(seg, c);
  }
  return { back: gD(back, "paperCut"), front: gD(front, "paperFlat") };
}
/** Lá rụng rải trên nền rừng (x0..x1, y0..y1). */
export function litter(x0, x1, y0, y1, { n = 26, seed = 11, s = 1, cols = G.litterC, f = "paperFlat" } = {}) {
  const rand = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    const L = (34 + rand() * 30) * s, deg = rand() * 360;
    const d = smoothLeaf(x, y, L, L * 0.5, deg, 0.1, 0.5);
    out += pD(d, cols[i % cols.length]);
  }
  return gD(out, f);
}
/** Vệt nắng xiên (mảng giấy vàng nhạt, đục một phần). */
export function sunbeam(x0, y0, x1, y1, w0, w1, { op = 0.55, col = G.beam } = {}) {
  return gD(pD(poly([[x0 - w0 / 2, y0], [x0 + w0 / 2, y0], [x1 + w1 / 2, y1], [x1 - w1 / 2, y1]]), col, ` opacity="${op}"`), "paperCut");
}
/** Cây lá kim nhỏ. */
export function needleTree(x, gy, h, { c = c3("#4E7A4A", "#3A5E38", "#6E9866") } = {}) {
  let s = gD(rect(x - h * 0.04, gy - h * 0.25, h * 0.08, h * 0.25, G.bark.face), "paperFlat");
  for (let i = 0; i < 3; i++) {
    const yb = gy - h * (0.2 + i * 0.24), w = h * (0.34 - i * 0.08);
    const d = poly([[x - w, yb], [x, yb - h * 0.36], [x + w, yb]]);
    s += gD(pD(d, c.deep, ' transform="translate(2 3)"') + pD(d, c.face), "paperFlat");
  }
  return s;
}
/** Khóm cỏ. */
export function grassClump(x, gy, h, { c = G.grass, n = 7, seed = 3 } = {}) {
  const rand = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const bx = x + (i - n / 2) * h * 0.08, tx = bx + (rand() - 0.5) * h * 0.6, ty = gy - h * (0.6 + rand() * 0.4);
    d += pD(ribbon(qpts([bx, gy], [bx + (tx - bx) * 0.2, gy - h * 0.5], [tx, ty]), h * 0.07, 1), i % 2 ? c.face : c.deep);
  }
  return gD(d, "paperFlat");
}
/** Cây gỗ non tán tròn (q4_tall). */
export function youngTree(x, gy, h, { c = G.leafPale, seed = 5 } = {}) {
  let s = trunk(x, gy - h * 0.55, gy, h * 0.07, G.bark, { seed });
  s += canopyBlob(x, gy - h * 0.7, h * 0.26, h * 0.26, c, { seed, n: 6 });
  return s;
}

// ---------------------------------------------------------------------------
// NỀN
/** Trời + đất (gy = mép đất). */
export function skyGround(x0, y0, w, h, { gy = 0.6, sky = G.sky, ground = G.dryGround, seed = 4 } = {}) {
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, sky);
  s += gD(pD(tornBand(x0 - 20, x0 + w + 20, y0 + h * gy - 6, y0 + h + 20, 6, seed), ground.deep), "paperFlat");
  s += gD(pD(tornBand(x0 - 20, x0 + w + 20, y0 + h * gy, y0 + h + 20, 5, seed + 1), ground.face), "paperCut");
  return s;
}
/** Vết nứt đất khô (dải giấy sẫm gấp khúc) trong vùng. */
export function cracks(x0, x1, y0, y1, { n = 9, seed = 7, col = G.crack, w = 6 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    let x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    const pts = [[x, y]];
    const dir = rand() * Math.PI;
    for (let k = 0; k < 4; k++) { x += Math.cos(dir + (rand() - 0.5) * 1.4) * (x1 - x0) * 0.05; y += Math.sin(dir + (rand() - 0.5) * 1.4) * (y1 - y0) * 0.05; pts.push([x, y]); }
    s += pD(ribbon(pts, w, 1.5), col, ' opacity="0.85"');
  }
  return gD(s, "paperCut");
}
/** Mặt đất khô nứt (rect vùng), có sỏi nhỏ. */
export function crackedGround(x0, y0, w, h, { seed = 5, n = 10 } = {}) {
  return cracks(x0 + w * 0.04, x0 + w * 0.96, y0 + h * 0.1, y0 + h * 0.92, { n, seed, w: Math.max(4, w / 160) });
}
/** Hạt to có gai (quả cây gai Tribulus): (x, y) tâm, r cỡ. open: bổ đôi. */
export function spikySeed(x, y, r, { c = G.seed, rotDeg = 0, open = false } = {}) {
  const rand = rng(Math.round(x + y));
  let sp = "";
  const spikes = [[-60, 1.0], [-120, 1.0], [20, 0.8], [160, 0.8], [-90, 0.7]];
  for (const [a, k] of spikes) {
    const rad = ((a + rotDeg) * Math.PI) / 180;
    const bx = x + Math.cos(rad) * r * 0.7, by = y + Math.sin(rad) * r * 0.6;
    const tx = x + Math.cos(rad) * r * (1.25 + k * 0.4), ty = y + Math.sin(rad) * r * (1.15 + k * 0.4);
    sp += poly([[bx + Math.sin(rad) * r * 0.16, by - Math.cos(rad) * r * 0.16], [tx, ty], [bx - Math.sin(rad) * r * 0.16, by + Math.cos(rad) * r * 0.16]]);
  }
  let s = gD(pD(sp, c.deep), "paperFlat");
  if (open) {
    // hai nửa vỏ tách xa nhau, ruột là vài hạt nhỏ màu kem rơi giữa
    s = "";
    const half = (cx, cy, k) => blob([[cx - r * 0.7 * k, cy], [cx - r * 0.35 * k, cy - r * 0.62], [cx + r * 0.35 * k, cy - r * 0.55], [cx + r * 0.2 * k, cy + r * 0.05], [cx - r * 0.3 * k, cy + r * 0.45]]);
    s += gD(pD(half(x - r * 0.8, y - r * 0.2, 1), c.deep, ' transform="translate(2 3)"') + pD(half(x - r * 0.8, y - r * 0.2, 1), c.face), "paperFlat");
    s += gD(pD(half(x + r * 0.8, y + r * 0.25, -1), c.deep, ' transform="translate(2 3)"') + pD(half(x + r * 0.8, y + r * 0.25, -1), c.face), "paperFlat");
    s += gD(ell(x - r * 0.05, y + r * 0.1, r * 0.13, r * 0.09, "#E8D7B0") + ell(x + r * 0.2, y + r * 0.35, r * 0.11, r * 0.08, "#E8D7B0") + ell(x - r * 0.25, y + r * 0.45, r * 0.1, r * 0.07, "#E8D7B0"), "paperFlat");
    return s;
  }
  s += ell2(x, y, r, r * 0.82, c);
  let gr = "";
  for (let i = 0; i < 3; i++) gr += ell(x - r * 0.45 + i * r * 0.45, y - r * 0.1 + (i % 2) * r * 0.15, r * 0.14, r * 0.1, c.light, ' opacity="0.8"');
  return s + gD(gr, "paperCut");
}
/** Hạt nhỏ li ti rải (n hạt trong vùng). */
export function tinySeeds(x0, x1, y0, y1, { n = 20, seed = 3, r = 6, col = G.seedSmall } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += ell(x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0), r, r * 0.7, col, rot(0, 0, 0));
  return gD(s, "paperFlat");
}
/** Bụi cây khô trụi lá: (x, gy) gốc, h cao. */
export function dryBush(x, gy, h, { seed = 4, c = G.twig, leaves = 0 } = {}) {
  const rand = rng(seed);
  let s = "";
  const branch = (bx, by, len, deg, w, depth) => {
    const rad = (deg * Math.PI) / 180;
    const ex = bx + Math.cos(rad) * len, ey = by + Math.sin(rad) * len;
    s += pD(ribbon([[bx, by], [(bx + ex) / 2 + (rand() - 0.5) * len * 0.15, (by + ey) / 2], [ex, ey]], w, w * 0.55), c.face);
    if (depth > 0) for (const k of [-1, 1]) branch(ex, ey, len * (0.62 + rand() * 0.1), deg + k * (22 + rand() * 18), w * 0.6, depth - 1);
  };
  for (const deg of [-125, -95, -62]) branch(x, gy, h * 0.42, deg + (rand() - 0.5) * 10, h * 0.06, 2);
  let out = gD(s, "paperFlat");
  if (leaves) {
    let lv = "";
    for (let i = 0; i < leaves; i++) { const lx = x + (rand() - 0.5) * h * 1.0, ly = gy - h * (0.45 + rand() * 0.5); lv += ell(lx, ly, h * 0.04, h * 0.022, i % 2 ? G.leafPale.face : G.leaf.face, rot(lx, ly, rand() * 180)); }
    out += gD(lv, "paperFlat");
  }
  return out;
}
/** Bẹ xương rồng lê gai (Opuntia) có hoa vàng. */
export function cactusPad(x, gy, h, { flowers = 2, seed = 3 } = {}) {
  const c = G.cactus;
  let s = "";
  const pad = (cx, cy, rx, ry, deg) => {
    s += gD(ell(cx + 3, cy + 4, rx, ry, c.deep, rot(cx, cy, deg)), "paperE") + gD(ell(cx, cy, rx, ry, c.face, rot(cx, cy, deg)), "paperCut");
    let dt = "";
    const rand = rng(Math.round(cx));
    for (let i = 0; i < 6; i++) dt += cD(cx + (rand() - 0.5) * rx, cy + (rand() - 0.5) * ry * 1.2, Math.max(3, h * 0.008), c.light);
    s += gD(dt, "paperCut");
  };
  pad(x, gy - h * 0.25, h * 0.16, h * 0.26, 0);
  pad(x - h * 0.16, gy - h * 0.56, h * 0.13, h * 0.2, -28);
  pad(x + h * 0.15, gy - h * 0.6, h * 0.13, h * 0.21, 24);
  const fl = [[x - h * 0.2, gy - h * 0.76], [x + h * 0.2, gy - h * 0.8]].slice(0, flowers);
  for (const [fx, fy] of fl) s += flower5(fx, fy, h * 0.07, { c: c3(G.cactusFlower, "#C49A1E", "#F2DA74"), centre: "#B98A16" });
  return s;
}
/** Hoa năm cánh. */
export function flower5(x, y, r, { c = c3("#E8C33A", "#C49A1E", "#F2DA74"), centre = "#9C6B2E" } = {}) {
  let p = "", q = "";
  for (let i = 0; i < 5; i++) {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    const px = x + Math.cos(a) * r * 0.6, py = y + Math.sin(a) * r * 0.6;
    p += ell(px + 2, py + 3, r * 0.5, r * 0.36, c.deep, rot(px, py, i * 72 - 90));
    q += ell(px, py, r * 0.5, r * 0.36, c.face, rot(px, py, i * 72 - 90));
  }
  return gD(p, "paperFlat") + gD(q, "paperCut") + gD(cD(x, y, r * 0.3, centre), "paperCut");
}
/** Tổ cỏ khô: (x, y) tâm miệng tổ, w rộng. back=true trả phần sau (vẽ trước chim non). */
export function nest(x, y, w, { part = "front" } = {}) {
  const c = G.nest;
  if (part === "back") return gD(ell(x, y, w * 0.5, w * 0.14, c.deep), "paperFlat");
  const d = `M${r2(x - w * 0.52)} ${r2(y)} Q${r2(x - w * 0.5)} ${r2(y + w * 0.36)} ${r2(x)} ${r2(y + w * 0.36)} Q${r2(x + w * 0.5)} ${r2(y + w * 0.36)} ${r2(x + w * 0.52)} ${r2(y)} Q${r2(x)} ${r2(y + w * 0.12)} ${r2(x - w * 0.52)} ${r2(y)} Z`;
  let s = gD(pD(d, c.deep, ' transform="translate(3 4)"') + pD(d, c.face), "paperE");
  const rand = rng(Math.round(x));
  let st = "";
  for (let i = 0; i < 9; i++) {
    const sx = x - w * 0.42 + rand() * w * 0.84, sy = y + w * 0.08 + rand() * w * 0.2;
    st += pD(ribbon([[sx - w * 0.12, sy], [sx + w * 0.12, sy + (rand() - 0.5) * w * 0.06]], w * 0.025, w * 0.015), i % 2 ? c.light : c.deep, ' opacity="0.85"');
  }
  return s + gD(st, "paperCut");
}
/** Vài vòng cung mảnh gợi tiếng hót (trăng khuyết giấy), quanh (x, y) hướng dir. */
export function songArcs(x, y, r, dir = 1, col = T.vang_hoe) {
  let s = "";
  for (let i = 0; i < 3; i++) {
    const R = r * (0.5 + i * 0.32), w = r * 0.08;
    const a0 = -0.6, a1 = 0.6;
    const P1 = (a, rr) => [x + dir * Math.cos(a) * rr, y + Math.sin(a) * rr];
    const o0 = P1(a0, R + w), o1 = P1(a1, R + w), i0 = P1(a0, R - w), i1 = P1(a1, R - w);
    s += `<path d="M${r2(o0[0])} ${r2(o0[1])} A${r2(R + w)} ${r2(R + w)} 0 0 ${dir > 0 ? 1 : 0} ${r2(o1[0])} ${r2(o1[1])} L${r2(i1[0])} ${r2(i1[1])} A${r2(R - w)} ${r2(R - w)} 0 0 ${dir > 0 ? 0 : 1} ${r2(i0[0])} ${r2(i0[1])} Z" fill="${col}"/>`;
  }
  return gD(s, "paperFlat");
}
/** Mặt Trời giấy (đĩa + quầng cánh). */
export function sunHot(x, y, r, { rays = 12 } = {}) {
  let ry = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    ry += poly([[x + Math.cos(a - 0.12) * r * 1.15, y + Math.sin(a - 0.12) * r * 1.15], [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6], [x + Math.cos(a + 0.12) * r * 1.15, y + Math.sin(a + 0.12) * r * 1.15]]);
  }
  return gD(pD(ry, G.sun.light), "paperFlat") + gD(cD(x + 3, y + 4, r, G.sun.deep), "paperFlat") + gD(cD(x, y, r * 0.96, G.sun.face), "paperCut");
}
/** Hòn đảo núi lửa nhỏ nhìn từ biển: (x tâm, y mặt biển), w rộng. */
export function islandRock(x, y, w, { green = 0.2 } = {}) {
  const c = G.lava;
  const d = blob([[x - w * 0.52, y + 6], [x - w * 0.36, y - w * 0.16], [x - w * 0.16, y - w * 0.26], [x - w * 0.06, y - w * 0.22], [x + w * 0.06, y - w * 0.24], [x + w * 0.22, y - w * 0.22], [x + w * 0.4, y - w * 0.12], [x + w * 0.54, y + 6]]);
  let s = gD(pD(d, c.deep, ' transform="translate(4 5)"') + pD(d, c.face), "paperE");
  s += gD(pD(blob([[x - w * 0.1, y - w * 0.21], [x, y - w * 0.18], [x + w * 0.1, y - w * 0.21], [x, y - w * 0.15]]), c.deep), "paperCut");
  s += gD(pD(blob([[x - w * 0.3, y - w * 0.1], [x - w * 0.12, y - w * 0.18], [x - w * 0.02, y - w * 0.08], [x - w * 0.2, y - w * 0.02]]), mix(c.light, "#8E9A62", green), ' opacity="0.8"'), "paperCut");
  return s;
}
/** Biển phẳng từ y tới đáy. */
export function seaFlat(x0, y, w, h, { seed = 3 } = {}) {
  const c = G.sea, rand = rng(seed);
  let s = gD(rect(x0 - 5, y, w + 10, h, c.deep), "paperFlat") + gD(rect(x0 - 5, y + 6, w + 10, h, c.face), "paperCut");
  let wv = "";
  for (let i = 0; i < 6; i++) { const xx = x0 + rand() * w * 0.85, yy = y + 20 + rand() * (h - 40), ln = w * (0.06 + rand() * 0.08); wv += pD(`M${r2(xx)} ${r2(yy)} q${r2(ln / 2)} -6 ${r2(ln)} 0 q-${r2(ln / 2)} 3 -${r2(ln)} 0 Z`, c.light, ' opacity="0.85"'); }
  return s + gD(wv, "paperCut");
}
/** Cuốn sổ mở (x, y tâm, w rộng) với hình ba mỏ chim vẽ trên trang. */
export function notebook(x, y, w, { beaks = true } = {}) {
  const h = w * 0.62, c = G.paperPage;
  let s = gD(rect(x - w / 2 - 8, y - h / 2 + 8, w + 16, h, "#8E6E4A"), "paperE");
  s += gD(rect(x - w / 2, y - h / 2, w / 2 - 2, h, c.face) + rect(x + 2, y - h / 2, w / 2 - 2, h, c.face), "paperFlat");
  s += gD(rect(x - 3, y - h / 2, 6, h, c.deep), "paperCut");
  if (beaks) {
    let b = "";
    const ks = [["deep", x - w * 0.25, y - h * 0.18, 1.1], ["thin", x + w * 0.25, y - h * 0.2, 1], ["long", x + w * 0.25, y + h * 0.22, 1]];
    for (const [hx, hy, k] of [[x - w * 0.32, y - h * 0.2, "deep"], [x - w * 0.32, y + h * 0.22, "small"], [x + w * 0.16, y, "long"]]) {
      b += `<circle cx="${r2(hx)}" cy="${r2(hy)}" r="${r2(w * 0.055)}" fill="${G.ink}" opacity="0.35"/>`;
      b += pD(beakShape(hx + w * 0.045, hy + w * 0.008, w * 0.06, k), G.ink);
    }
    s += gD(b, "paperCut");
  }
  return s;
}
/** Chì: (x, y) đầu ngòi, dài L, nằm ngang chéo deg. */
export function pencil(x, y, L, deg = -15) {
  const w = L * 0.09;
  let s = `<g${rot(x, y, deg)}>`;
  s += pD(poly([[x, y], [x + L * 0.12, y - w / 2], [x + L * 0.12, y + w / 2]]), "#E8CFA0");
  s += pD(poly([[x, y], [x + L * 0.04, y - w * 0.17], [x + L * 0.04, y + w * 0.17]]), "#3A322C");
  s += rect(x + L * 0.12, y - w / 2, L * 0.8, w, T.vang_hoe) + rect(x + L * 0.12, y - w / 2, L * 0.8, w * 0.33, T.vang_hoe_light);
  s += rect(x + L * 0.92, y - w / 2, L * 0.08, w, "#C9A0A0") + "</g>";
  return gD(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// CHIM SẺ (islandFinch). Hệ toạ độ cục bộ: (x, gy) chỗ chân chạm đất/cành, s = 1 → chim cao ~150, dài ~190.
/** Đường viền mỏ ở gốc (bx, by) (mép trán), r = cỡ đầu; kiểu mỏ. Trả path d (vẽ theo hướng phải). */
export function beakShape(bx, by, r, kind = "mid", dir = 1) {
  const X = (dx) => bx + dir * dx * r, Y = (dy) => by + dy * r;
  const pt = (a, b) => `${r2(X(a))} ${r2(Y(b))}`;
  switch (kind) {
    case "deep": // mỏ to, dày, ngắn (hình nón sâu)
      return `M${pt(0, -0.62)} C${pt(0.55, -0.6)} ${pt(1.0, -0.2)} ${pt(1.12, 0.12)} C${pt(0.9, 0.36)} ${pt(0.5, 0.6)} ${pt(0, 0.62)} Z`;
    case "stubby": // SK-154 vòng 2: mỏ nhỏ, ngắn mà dày (cao gần bằng dài)
      return `M${pt(0, -0.58)} C${pt(0.4, -0.56)} ${pt(0.72, -0.24)} ${pt(0.8, 0.08)} C${pt(0.64, 0.36)} ${pt(0.34, 0.58)} ${pt(0, 0.58)} Z`;
    case "huge": // SK-154 vòng 2: mỏ rất to, bầu, to hơn "deep"
      return `M${pt(0, -1.0)} C${pt(0.8, -0.98)} ${pt(1.5, -0.4)} ${pt(1.7, 0.16)} C${pt(1.4, 0.7)} ${pt(0.7, 1.02)} ${pt(0, 1.0)} Z`;
    case "mid":
      return `M${pt(0, -0.42)} C${pt(0.45, -0.4)} ${pt(0.85, -0.12)} ${pt(0.98, 0.08)} C${pt(0.75, 0.26)} ${pt(0.4, 0.4)} ${pt(0, 0.42)} Z`;
    case "small":
      return `M${pt(0, -0.3)} C${pt(0.3, -0.28)} ${pt(0.6, -0.08)} ${pt(0.72, 0.06)} C${pt(0.52, 0.18)} ${pt(0.28, 0.28)} ${pt(0, 0.3)} Z`;
    case "thin": // mỏ mảnh, nhọn
      return `M${pt(0, -0.2)} C${pt(0.5, -0.16)} ${pt(1.0, -0.02)} ${pt(1.18, 0.06)} C${pt(0.9, 0.14)} ${pt(0.45, 0.2)} ${pt(0, 0.22)} Z`;
    case "long": // mỏ dài, hơi cong xuống
      return `M${pt(0, -0.24)} C${pt(0.7, -0.2)} ${pt(1.3, 0.0)} ${pt(1.58, 0.22)} C${pt(1.2, 0.16)} ${pt(0.6, 0.24)} ${pt(0, 0.26)} Z`;
    case "flat": // mỏ dẹt rộng như mỏ vịt: dài, dày đều, chóp tròn
      return `M${pt(0, -0.34)} L${pt(1.1, -0.3)} C${pt(1.42, -0.3)} ${pt(1.46, 0.2)} ${pt(1.12, 0.22)} L${pt(0, 0.3)} Z`;
    case "hooked": // mỏ quặp
      return `M${pt(0, -0.46)} C${pt(0.55, -0.5)} ${pt(1.05, -0.3)} ${pt(1.06, 0.14)} C${pt(1.04, 0.36)} ${pt(0.9, 0.42)} ${pt(0.82, 0.3)} C${pt(0.8, 0.12)} ${pt(0.5, 0.36)} ${pt(0, 0.4)} Z`;
    default:
      return beakShape(bx, by, r, "mid", dir);
  }
}
/**
 * Chim sẻ đất nhìn nghiêng. beak: deep|mid|small|thin|long|flat|hooked. pose: stand | perch (đậu cành, chân co) |
 * fly | sing (há mỏ). hi: "beak" | "wing" | "tail" | "foot" (tô cam bộ phận ấy, phần còn lại nhạt).
 * chest: true → lông ngực vàng. tail: hệ số dài đuôi. c: bộ màu.
 */
export function finch(x, gy, s = 1, { beak = "mid", dir = 1, pose = "stand", hi = null, chest = false, tail = 1, c = null, open = false } = {}) {
  const col = c ?? (hi ? G.finchPale : G.finch);
  const L = M(x, gy, s, dir);
  const { pt, X, Y } = L;
  const part = (k, base) => (hi === k ? G.hi.face : base);
  const partD = (k, base) => (hi === k ? G.hi.deep : base);
  let out = "";
  const legH = pose === "perch" ? 14 : 30;
  const by = -legH; // đáy thân
  // chân
  if (pose !== "fly") {
    let lg = "";
    for (const dx of [-6, 10]) {
      lg += ribbon([pt(dx, by - 6), pt(dx + 2, by + legH * 0.55), pt(dx - 2, 0)], 7, 6);
      lg += ribbon([pt(dx - 2, 0), pt(dx + 18, 0)], 5, 3) + ribbon([pt(dx - 2, 0), pt(dx - 14, 2)], 5, 3);
    }
    out += gD(pD(lg, part("foot", col.leg)), "paperFlat");
  }
  // đuôi
  const tl = 46 * tail;
  const tailD = poly([pt(-38, by - 44), pt(-40 - tl, by - 40 - tl * 0.12), pt(-44 - tl, by - 24 - tl * 0.05), pt(-30, by - 20)]);
  out += gD(pD(tailD, partD("tail", col.deep), ' transform="translate(2 3)"') + pD(tailD, part("tail", col.face)), "paperFlat");
  // thân
  const body = blob([pt(-50, by - 34), pt(-20, by - 74), pt(30, by - 78), pt(56, by - 54), pt(46, by - 14), pt(10, by - 2), pt(-30, by - 10)]);
  out += gD(pD(body, col.deep, ' transform="translate(3 4)"') + pD(body, col.face), "paperE");
  // bụng nhạt / ngực vàng
  const belly = blob([pt(8, by - 6), pt(44, by - 18), pt(50, by - 46), pt(30, by - 40), pt(-6, by - 18)]);
  out += gD(pD(belly, chest ? G.finch.chest : col.belly, chest ? "" : ' opacity="0.8"'), "paperCut");
  // cánh
  const wing = pose === "fly"
    ? blob([pt(-10, by - 66), pt(-40, by - 150), pt(-10, by - 160), pt(26, by - 100), pt(24, by - 64)])
    : blob([pt(-46, by - 36), pt(-20, by - 66), pt(18, by - 66), pt(24, by - 44), pt(-8, by - 26)]);
  out += gD(pD(wing, partD("wing", col.deep), ' transform="translate(2 3)"') + pD(wing, part("wing", col.light)), "paperFlat");
  if (pose !== "fly") {
    let fe = "";
    for (let i = 0; i < 3; i++) fe += pD(ribbon([pt(-30 + i * 14, by - 34 - i * 2), pt(-6 + i * 12, by - 54 - i * 3)], 4, 2), hi === "wing" ? G.hi.light : col.face, ' opacity="0.7"');
    out += gD(fe, "paperCut");
  }
  // đầu
  const hx = 50, hy = by - 80, hr = 30;
  out += gD(cD(X(hx) + 3, Y(hy) + 4, hr * s, col.deep), "paperFlat") + gD(cD(X(hx), Y(hy), hr * s * 0.97, col.face), "paperCut");
  // mỏ
  const bx = X(hx + hr * 0.82), bY = Y(hy + 6);
  const br = hr * s * (beak === "deep" ? 0.95 : 0.8);
  if (pose === "sing" || open) {
    const up = beakShape(bx, bY - br * 0.12, br, beak === "deep" ? "mid" : "small", dir);
    const lo = beakShape(bx, bY + br * 0.2, br * 0.85, "small", dir);
    out += gD(`<g transform="rotate(${-14 * dir} ${r2(bx)} ${r2(bY)})">${pD(up, part("beak", col.beak))}</g><g transform="rotate(${16 * dir} ${r2(bx)} ${r2(bY)})">${pD(lo, part("beak", col.beakLight))}</g>`, "paperFlat");
  } else {
    const bd = beakShape(bx, bY, br, beak, dir);
    out += gD(pD(bd, partD("beak", "#1E1A16"), ' transform="translate(2 3)"') + pD(bd, part("beak", col.beak)), "paperFlat");
    out += gD(pD(beakShape(bx, bY - br * 0.08, br * 0.9, beak, dir), part("beak", col.beakLight), ' opacity="0.55" transform="translate(0 -2)"'), "paperCut");
  }
  // mắt
  out += gD(cD(X(hx + 8), Y(hy - 4), 5.5 * s, col.eye) + cD(X(hx + 9.5), Y(hy - 5.5), 1.8 * s, "#F4F0E6"), "paperCut");
  return out;
}
/** Chim non trong tổ (đầu + thân tròn, mỏ theo kiểu). (x, y) đáy thân. */
export function chick(x, y, s = 1, { beak = "deep", dir = 1, gape = false } = {}) {
  const col = G.finch;
  const L = M(x, y, s, dir);
  const { pt, X, Y } = L;
  let out = gD(pD(blob([pt(-30, 0), pt(-28, -40), pt(0, -56), pt(28, -40), pt(30, 0)]), col.deep, ' transform="translate(2 3)"') + pD(blob([pt(-30, 0), pt(-28, -40), pt(0, -56), pt(28, -40), pt(30, 0)]), "#8C7464"), "paperFlat");
  out += gD(cD(X(10), Y(-62), 22 * s, "#7A6252"), "paperFlat");
  // lông tơ
  out += gD(pD(ribbon([pt(4, -82), pt(0, -96)], 4, 1) + ribbon([pt(12, -83), pt(14, -97)], 4, 1), "#B8A494"), "paperCut");
  const bx = X(28), bY = Y(-60);
  if (gape) {
    out += gD(`<g transform="rotate(${-20 * dir} ${r2(bx)} ${r2(bY)})">${pD(beakShape(bx, bY - 3, 20 * s, beak === "deep" ? "mid" : "small", dir), "#4A3E34")}</g><g transform="rotate(${18 * dir} ${r2(bx)} ${r2(bY)})">${pD(beakShape(bx, bY + 4, 17 * s, "small", dir), "#E8B45A")}</g>`, "paperFlat");
  } else {
    out += gD(pD(beakShape(bx, bY, (beak === "deep" ? 22 : 18) * s, beak, dir), "#4A3E34"), "paperFlat");
  }
  out += gD(cD(X(16), Y(-68), 4 * s, "#141110"), "paperCut");
  return out;
}

// ---------------------------------------------------------------------------
// BỌ CÁNH CỨNG, BƯỚM (beetleSoil)
const BEETLE = { hide: G.beetleHide, brown: G.beetleBrown, green: G.beetleGreen, red: G.beetleRed, yellow: G.beetleYellow, tan: G.beetleTan, mid: G.beetleMid };
/** Bọ cánh cứng nhìn từ trên. (x, y) tâm, s = 1 → dài ~110. col: tên màu hoặc bộ màu. rotDeg: hướng đầu (0 = lên). */
export function beetle(x, y, s = 1, { col = "brown", rotDeg = 0, shine = true, f = "paperFlat" } = {}) {
  const c = typeof col === "string" ? BEETLE[col] : col;
  let legs = "";
  for (const sd of [-1, 1]) {
    for (const [ly, a, b] of [[-14, -40, -34], [4, 0, 10], [20, 34, 44]]) {
      const p0 = [sd * 18, ly], p1 = [sd * 36, ly + a * 0.2], p2 = [sd * 46, ly + b * 0.6];
      legs += ribbon([p0, p1, p2], 6, 4);
    }
    legs += ribbon([[sd * 6, -44], [sd * 14, -60], [sd * 20, -72]], 4, 2.5);
  }
  let inner = pD(legs, c.leg);
  const el = `M0 -26 C24 -26 30 -6 30 14 C30 40 16 54 0 56 C-16 54 -30 40 -30 14 C-30 -6 -24 -26 0 -26 Z`;
  inner += `<path d="${el}" fill="${c.deep}" transform="translate(2 3)"/>` + pD(el, c.face);
  inner += pD("M-1.5 -24 L1.5 -24 L1.5 54 L-1.5 54 Z", c.deep);
  inner += ell(0, -32, 18, 11, c.deep) + ell(0, -46, 10, 8, c.leg);
  if (shine) inner += ell(-13, 4, 6, 15, c.light, ' opacity="0.75"') + ell(12, 6, 4, 10, c.light, ' opacity="0.45"');
  return gD(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rotDeg)}) scale(${r2(s)})">${inner}</g>`, f);
}
/** Nền đất nâu có sỏi và lá khô nhỏ. */
export function soilBg(x0, y0, w, h, { seed = 6, pebbles = 9, leaves = 6, c = G.soil } = {}) {
  const rand = rng(seed);
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, c.face);
  let sp = "";
  for (let i = 0; i < Math.round((w * h) / 9000); i++) sp += ell(x0 + rand() * w, y0 + rand() * h, 4 + rand() * 6, 3 + rand() * 4, i % 2 ? c.deep : c.light, ' opacity="0.55"');
  s += gD(sp, "paperCut");
  let pb = "";
  for (let i = 0; i < pebbles; i++) {
    const px = x0 + rand() * w, py = y0 + rand() * h, r = (8 + rand() * 12) * Math.max(0.6, w / 1024);
    pb += ell(px, py, r * 1.2, r * 0.85, i % 3 ? G.pebble.face : G.pebble.light);
  }
  s += gD(pb, "paperFlat");
  if (leaves) s += litter(x0, x0 + w, y0, y0 + h, { n: leaves, seed: seed + 3, s: Math.max(0.6, w / 1024) * 0.9, cols: ["#9C7A4E", "#B08A58", "#8A6A42"] });
  return s;
}
/** Chim nhỏ đang bay nhìn từ dưới (bóng giấy sẫm), sải cánh w. Chỉ bay ngang phía trên, không lao xuống. */
export function birdOver(x, y, w, { col = G.birdShadow, op = 1, deg = 0 } = {}) {
  const d = `M${r2(x)} ${r2(y - w * 0.06)} C${r2(x - w * 0.18)} ${r2(y - w * 0.22)} ${r2(x - w * 0.38)} ${r2(y - w * 0.2)} ${r2(x - w * 0.5)} ${r2(y - w * 0.08)} C${r2(x - w * 0.32)} ${r2(y - w * 0.06)} ${r2(x - w * 0.16)} ${r2(y + w * 0.02)} ${r2(x - w * 0.05)} ${r2(y + w * 0.1)} L${r2(x - w * 0.09)} ${r2(y + w * 0.24)} L${r2(x)} ${r2(y + w * 0.18)} L${r2(x + w * 0.09)} ${r2(y + w * 0.24)} L${r2(x + w * 0.05)} ${r2(y + w * 0.1)} C${r2(x + w * 0.16)} ${r2(y + w * 0.02)} ${r2(x + w * 0.32)} ${r2(y - w * 0.06)} ${r2(x + w * 0.5)} ${r2(y - w * 0.08)} C${r2(x + w * 0.38)} ${r2(y - w * 0.2)} ${r2(x + w * 0.18)} ${r2(y - w * 0.22)} ${r2(x)} ${r2(y - w * 0.06)} Z`;
  return gD(`<g${rot(x, y, deg)}>${pD(d, col, op < 1 ? ` opacity="${op}"` : "")}${ell(x, y - w * 0.1, w * 0.045, w * 0.06, col, op < 1 ? ` opacity="${op}"` : "")}</g>`, "paperFlat");
}
/** Chim nhỏ quay lưng bay đi (nhìn nghiêng, cánh giơ cao), hướng dir. */
export function birdAway(x, y, s = 1, { dir = 1, c = G.bird } = {}) {
  const L = M(x, y, s, dir);
  const { pt } = L;
  let out = gD(pD(poly([pt(-40, 0), pt(-80, -10), pt(-78, 8)]), c.deep), "paperFlat");
  out += gD(pD(blob([pt(-44, 0), pt(-10, -16), pt(30, -12), pt(44, 0), pt(10, 12), pt(-30, 8)]), c.face), "paperE");
  out += gD(cD(L.X(44), L.Y(-8), 14 * s, c.face), "paperFlat");
  out += gD(pD(poly([pt(56, -10), pt(68, -6), pt(56, -3)]), "#3A322C"), "paperCut");
  out += gD(pD(blob([pt(-14, -8), pt(-40, -70), pt(-14, -76), pt(14, -10)]), c.light), "paperFlat");
  out += gD(pD(blob([pt(-4, -6), pt(10, -54), pt(26, -50), pt(16, -4)]), c.deep), "paperCut");
  return out;
}
/** Bướm sâu đo đậu (cánh xoè hình tam giác), nhìn từ trên. kind: pale | dark. (x, y) tâm, s = 1 → sải ~140. */
export function moth(x, y, s = 1, { kind = "pale", rotDeg = 0, seed = 5 } = {}) {
  const c = kind === "dark" ? G.mothDark : G.mothPale;
  const rand = rng(seed);
  const fw = "M0 -10 C-20 -26 -58 -30 -72 -18 C-74 -4 -60 16 -36 22 C-20 24 -6 16 0 8 Z";
  const hw = "M0 4 C-14 14 -36 28 -48 26 C-54 18 -44 8 -30 4 Z";
  let inner = "";
  for (const sd of [-1, 1]) {
    const tfm = sd > 0 ? ' transform="scale(-1 1)"' : "";
    inner += `<g${tfm}><path d="${hw}" fill="${c.deep}"/><path d="${fw}" fill="${c.deep}" transform="translate(1.5 2.5)"/><path d="${fw}" fill="${c.face}"/></g>`;
  }
  // đốm lốm đốm
  let sp = "";
  const n = kind === "dark" ? 10 : 34;
  for (let i = 0; i < n; i++) {
    const sd = rand() < 0.5 ? -1 : 1;
    const px = sd * (8 + rand() * 56), py = -18 + rand() * 34 - Math.abs(px) * 0.05;
    sp += ell(px, py, 1.8 + rand() * 2.4, 1.4 + rand() * 1.6, c.spot, ` opacity="${kind === "dark" ? 0.6 : 0.9}"`);
  }
  inner += sp;
  inner += ell(0, 4, 6, 22, c.body) + ell(0, -16, 5, 5, c.body);
  inner += pD(ribbon([[-2, -20], [-12, -34], [-22, -38]], 3, 1.5) + ribbon([[2, -20], [12, -34], [22, -38]], 3, 1.5), c.body);
  return gD(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rotDeg)}) scale(${r2(s)})">${inner}</g>`, "paperFlat");
}
/** Mảng vỏ cây (rect) nhạt có địa y hoặc sẫm đen; rãnh vỏ dọc. */
export function bark(x0, y0, w, h, { kind = "pale", seed = 7 } = {}) {
  const c = kind === "dark" ? G.barkBlack : G.barkPale;
  const rand = rng(seed);
  let s = gD(rect(x0, y0, w, h, c.face), "paperFlat");
  let gr = "";
  for (let i = 0; i < Math.round(w / 40); i++) {
    const xx = x0 + rand() * w;
    gr += pD(ribbon([[xx, y0 - 5], [xx + (rand() - 0.5) * 30, y0 + h * 0.5], [xx + (rand() - 0.5) * 30, y0 + h + 5]], 6 + rand() * 6, 4), c.deep, ' opacity="0.7"');
  }
  s += gD(gr, "paperCut");
  if (kind === "pale") {
    let li = "";
    for (let i = 0; i < Math.round((w * h) / 9000); i++) {
      const px = x0 + rand() * w, py = y0 + rand() * h, r = 10 + rand() * 26;
      const pts = [];
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; pts.push([px + Math.cos(a) * r * (0.7 + rand() * 0.4), py + Math.sin(a) * r * 0.8 * (0.7 + rand() * 0.4)]); }
      li += pD(blob(pts), G.lichen[i % G.lichen.length], ' opacity="0.9"');
    }
    s += gD(li, "paperCut");
  } else {
    let sp = "";
    for (let i = 0; i < Math.round((w * h) / 12000); i++) sp += ell(x0 + rand() * w, y0 + rand() * h, 6 + rand() * 10, 4 + rand() * 6, c.light, ' opacity="0.6"');
    s += gD(sp, "paperCut");
  }
  return s;
}
/** Ổ trứng bọ (cụm trứng kem) ở (x, y). */
export function beetleEggs(x, y, r, { n = 9, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, d = rand() * r;
    s += ell(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, r * 0.2, r * 0.28, G.egg.face, rot(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, rand() * 60 - 30));
  }
  return gD(s.replace(/fill="[^"]+"/g, `fill="${G.egg.deep}"`), "paperFlat").replace("<g ", '<g transform="translate(2 3)" ') + gD(s, "paperCut");
}

// ---------------------------------------------------------------------------
// THÍ NGHIỆM (beetleTray)
export function woodTable(x0, y0, w, h, { seed = 4 } = {}) {
  const c = G.wood, rand = rng(seed);
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, c.face);
  let gr = "";
  for (let i = 0; i < 9; i++) { const yy = y0 + rand() * h; gr += pD(ribbon([[x0 - 5, yy], [x0 + w * 0.5, yy + (rand() - 0.5) * 12], [x0 + w + 5, yy + (rand() - 0.5) * 16]], 5, 4), i % 2 ? c.light : c.deep, ' opacity="0.45"'); }
  return s + gD(gr, "paperCut");
}
/** Khay đất nhìn từ trên (khung chữ nhật bo, đất bên trong). Trả {s, inner:[x,y,w,h]}. */
export function trayTop(x, y, w, h, { seed = 5 } = {}) {
  const c = G.tray;
  const rr = Math.min(w, h) * 0.06;
  let s = gD(`<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${r2(rr)}" fill="${c.deep}"/>`, "paperE");
  s += gD(`<rect x="${r2(x + 4)}" y="${r2(y - 4)}" width="${r2(w - 8)}" height="${r2(h)}" rx="${r2(rr)}" fill="${c.face}"/>`, "paperCut");
  const m = Math.min(w, h) * 0.06;
  const ix = x + m, iy = y + m - 4, iw = w - 2 * m, ih = h - 2 * m;
  const id = `trayclip${Math.round(x)}${Math.round(y)}${Math.round(w)}`;
  s += `<defs><clipPath id="${id}"><rect x="${r2(ix)}" y="${r2(iy)}" width="${r2(iw)}" height="${r2(ih)}" rx="${r2(rr * 0.6)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${soilBg(ix, iy, iw, ih, { seed, pebbles: 5, leaves: 0 })}</g>`;
  return { s, inner: [ix, iy, iw, ih] };
}
/** Mảnh giấy xé nhỏ (bọ giấy) ở (x, y), r cỡ, màu col. */
export function paperBit(x, y, r, col, { seed = 1 } = {}) {
  const rand = rng(seed * 7 + 3);
  const pts = [];
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + rand() * 0.4; pts.push([x + Math.cos(a) * r * (0.75 + rand() * 0.35), y + Math.sin(a) * r * (0.6 + rand() * 0.3)]); }
  return pD(poly(pts), col);
}
/** Rải n mảnh giấy (danh sách màu) trong vùng, không chồng nhau nhiều. */
export function scatterBits(x0, y0, w, h, cols, { r = 16, seed = 4 } = {}) {
  const rand = rng(seed);
  const placed = [];
  let s = "";
  for (let i = 0; i < cols.length; i++) {
    let px, py, tries = 0;
    do { px = x0 + r * 1.4 + rand() * (w - r * 2.8); py = y0 + r * 1.4 + rand() * (h - r * 2.8); tries++; } while (tries < 60 && placed.some(([a, b]) => Math.hypot(a - px, b - py) < r * 2.6));
    placed.push([px, py]);
    s += paperBit(px, py, r, cols[i], { seed: seed + i });
  }
  return { s: gD(s, "paperFlat"), pts: placed };
}
/** Đống mảnh giấy (pile) ở (x, y). */
export function bitPile(x, y, r, cols, { seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  cols.forEach((col, i) => { s += paperBit(x + (rand() - 0.5) * r * 1.6, y + (rand() - 0.5) * r * 0.8 - i * 0.6, r * 0.32, col, { seed: seed + i }); });
  return gD(s, "paperFlat");
}
/** Bút sáp nằm ngang (x, y) đầu, dài L. */
export function crayon(x, y, L, c, deg = -8) {
  const w = L * 0.13;
  let s = `<g${rot(x, y, deg)}>`;
  s += pD(poly([[x, y], [x + L * 0.14, y - w / 2], [x + L * 0.14, y + w / 2]]), c.deep);
  s += rect(x + L * 0.14, y - w / 2, L * 0.86, w, c.face) + rect(x + L * 0.3, y - w / 2, L * 0.5, w, c.light, ' opacity="0.55"') + "</g>";
  return gD(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// KHÁC
/** Chó ngồi giơ chân trước. (x, gy) chạm đất, s = 1 → cao ~300. */
export function dog(x, gy, s = 1, { dir = 1, paw = true } = {}) {
  const c = G.dog, L = M(x, gy, s, dir), { pt, X, Y } = L;
  let o = "";
  o += gD(pD(ribbon(qpts(pt(-60, -30), pt(-120, -40), pt(-110, -110)), 22, 10), c.deep), "paperFlat"); // đuôi
  const body = blob([pt(-70, 0), pt(-80, -70), pt(-40, -170), pt(20, -200), pt(50, -150), pt(40, -60), pt(30, 0)]);
  o += gD(pD(body, c.deep, ' transform="translate(4 5)"') + pD(body, c.face), "paperE");
  o += gD(pD(blob([pt(-10, -40), pt(10, -150), pt(40, -140), pt(34, -50)]), c.light, ' opacity="0.8"'), "paperCut");
  o += gD(ell(X(-50), Y(-10), 40 * s, 16 * s, c.deep), "paperFlat"); // chân sau
  o += gD(pD(ribbon([pt(10, -110), pt(14, -50), pt(16, -4)], 26, 22), c.face) + ell(X(22), Y(-4), 18 * s, 9 * s, c.light), "paperFlat");
  if (paw) o += gD(pD(ribbon([pt(30, -120), pt(66, -110), pt(84, -132)], 24, 20), c.face) + cD(X(88), Y(-136), 13 * s, c.light), "paperFlat");
  else o += gD(pD(ribbon([pt(34, -110), pt(38, -50), pt(40, -4)], 24, 20), c.face), "paperFlat");
  // đầu
  o += gD(cD(X(36), Y(-232), 52 * s, c.deep), "paperFlat") + gD(cD(X(33), Y(-235), 50 * s, c.face), "paperCut");
  o += gD(ell(X(78), Y(-220), 30 * s, 22 * s, c.light), "paperCut");
  o += gD(ell(X(100), Y(-228), 10 * s, 8 * s, "#2E2620") + cD(X(48), Y(-250), 6 * s, "#1E1A16"), "paperCut");
  o += gD(pD(blob([pt(0, -270), pt(-24, -276), pt(-40, -220), pt(-20, -200), pt(-4, -230)]), G.dogDark), "paperFlat"); // tai
  return o;
}
export const ball = (x, y, r) => ell2(x, y, r, r, G.ballC, "paperE") + gD(pD(`M${r2(x - r * 0.9)} ${r2(y - r * 0.2)} Q${r2(x)} ${r2(y + r * 0.3)} ${r2(x + r * 0.9)} ${r2(y - r * 0.2)} L${r2(x + r * 0.9)} ${r2(y)} Q${r2(x)} ${r2(y + r * 0.5)} ${r2(x - r * 0.9)} ${r2(y)} Z`, T.giay), "paperCut");
/** Sâu xanh (nhìn nghiêng) dài L, (x, y) đuôi, hướng phải. */
export function caterpillar(x, y, L, { c = G.leafPale, dir = 1 } = {}) {
  let s = "";
  const n = 8, r = L / (n * 1.6);
  for (let i = 0; i < n; i++) {
    const px = x + dir * i * r * 1.6, py = y - Math.sin((i / (n - 1)) * Math.PI) * r * 0.9;
    s += cD(px, py, r * (i === n - 1 ? 1.15 : 1), i % 2 ? c.face : c.light);
  }
  const hx = x + dir * (n - 1) * r * 1.6;
  return gD(s, "paperFlat") + gD(cD(hx + dir * r * 0.4, y - r * 0.2, r * 0.22, "#1E1A16"), "paperCut");
}
/** Bướm cánh cam nhìn từ trên (x, y), s = 1 → sải ~180. */
export function butterfly(x, y, s = 1, { c = G.butter, rotDeg = 0 } = {}) {
  let inner = "";
  for (const sd of [-1, 1]) {
    const tfm = sd > 0 ? ' transform="scale(-1 1)"' : "";
    inner += `<g${tfm}><path d="M0 -4 C-30 -60 -90 -64 -88 -24 C-86 -2 -40 4 0 0 Z" fill="${c.deep}" transform="translate(2 3)"/><path d="M0 -4 C-30 -60 -90 -64 -88 -24 C-86 -2 -40 4 0 0 Z" fill="${c.face}"/>` +
      `<path d="M0 4 C-30 8 -66 20 -60 50 C-50 70 -20 50 0 14 Z" fill="${c.deep}"/><circle cx="-56" cy="-30" r="9" fill="${T.giay}"/><circle cx="-40" cy="36" r="7" fill="${c.light}"/></g>`;
  }
  inner += ell(0, 4, 7, 34, "#3A2E24") + pD(ribbon([[-2, -28], [-14, -52]], 3, 1.5) + ribbon([[2, -28], [14, -52]], 3, 1.5), "#3A2E24");
  return gD(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rotDeg)}) scale(${r2(s)})">${inner}</g>`, "paperFlat");
}
/** Ong nhìn nghiêng (x, y) tâm thân, s = 1 → dài ~120, có phấn vàng ở chân. */
export function bee(x, y, s = 1, { dir = 1 } = {}) {
  const L = M(x, y, s, dir), { pt, X, Y } = L;
  let o = gD(pD(blob([pt(-20, -20), pt(-50, -78), pt(-14, -80), pt(4, -24)]), G.wing, ' opacity="0.9"') + pD(blob([pt(-2, -20), pt(6, -70), pt(30, -64), pt(14, -18)]), G.wing, ' opacity="0.85"'), "paperFlat");
  o += gD(ell(X(-24), Y(0), 40 * s, 26 * s, G.bee.deep) , "paperFlat") + gD(ell(X(-26), Y(-2), 38 * s, 24 * s, G.bee.face), "paperCut");
  o += gD(rect(X(-40) - (dir < 0 ? 10 * s : 0), Y(-24), 10 * s, 46 * s, G.beeDark) + rect(X(-18) - (dir < 0 ? 10 * s : 0), Y(-25), 10 * s, 48 * s, G.beeDark), "paperCut");
  o += gD(cD(X(26), Y(-4), 20 * s, G.beeDark), "paperFlat");
  o += gD(pD(ribbon([pt(36, -18), pt(46, -40), pt(58, -46)], 4, 2), G.beeDark), "paperCut");
  let lg = "";
  for (const dx of [-10, 6]) lg += ribbon([pt(dx, 18), pt(dx + 4, 40)], 5, 4);
  o += gD(pD(lg, G.beeDark), "paperFlat") + gD(ell(X(-4), Y(36), 9 * s, 7 * s, "#F2C83A") + ell(X(10), Y(38), 8 * s, 6 * s, "#F2C83A"), "paperCut");
  return o;
}
/** Hạt đậu nứt vỏ, nhú rễ trắng và mầm xanh (x, y) tâm hạt. */
export function beanSprout(x, y, r) {
  let s = gD(pD(ribbon(qpts([x - r * 0.1, y + r * 0.5], [x - r * 0.3, y + r * 1.6], [x + r * 0.3, y + r * 2.4]), r * 0.22, r * 0.08), G.root.face), "paperFlat");
  s += gD(pD(ribbon(qpts([x + r * 0.2, y - r * 0.5], [x + r * 0.3, y - r * 1.4], [x - r * 0.1, y - r * 1.9]), r * 0.2, r * 0.14), "#7EA84E"), "paperFlat");
  s += roundLeaf(x - r * 0.1, y - r * 1.9, r * 0.9, r * 0.5, -150, G.leafPale, { f: "paperFlat" }) + roundLeaf(x - r * 0.1, y - r * 1.9, r * 0.8, r * 0.45, -40, G.leafPale, { f: "paperFlat" });
  s += gD(ell(x + 3, y + 4, r * 1.05, r * 0.72, G.bean.deep), "paperE") + gD(pD(blob([[x - r, y], [x - r * 0.6, y - r * 0.68], [x + r * 0.2, y - r * 0.7], [x + r * 0.05, y + r * 0.1], [x - r * 0.5, y + r * 0.62]]), G.bean.face), "paperCut");
  s += gD(pD(blob([[x + r * 0.15, y - r * 0.66], [x + r * 0.8, y - r * 0.5], [x + r, y + r * 0.1], [x + r * 0.5, y + r * 0.66], [x + r * 0.1, y + r * 0.2]]), G.bean.light), "paperCut");
  return s;
}
/** Hoá thạch chân ngựa (nhìn nghiêng, giấy xương): four (bốn ngón nhỏ) | hoof (một móng). (x, y) đỉnh, h cao. */
export function fossilFoot(x, y, h, kind = "four") {
  const c = G.bone;
  let d = "";
  if (kind === "four" || kind === "three") {
    d += ribbon([[x, y], [x, y + h * (kind === "three" ? 0.55 : 0.45)], [x + 2, y + h * 0.66]], h * 0.13, h * 0.11);
    const toes = kind === "four" ? [[-0.22, 0.95], [-0.08, 1.0], [0.08, 0.99], [0.22, 0.93]] : [[-0.16, 0.93], [0.02, 1.0], [0.18, 0.93]];
    for (const [dx, dy] of toes) {
      d += " " + ribbon([[x + 2, y + h * 0.66], [x + h * dx * 0.8, y + h * (dy - 0.14)], [x + h * dx * 1.2, y + h * dy]], h * 0.085, h * 0.075);
      const tx = x + h * dx * 1.22, ty = y + h * dy;
      d += " " + blob([[tx - h * 0.05, ty - h * 0.02], [tx + h * 0.05, ty - h * 0.02], [tx + h * 0.045, ty + h * 0.05], [tx - h * 0.045, ty + h * 0.05]]);
    }
  } else {
    d += ribbon([[x, y], [x, y + h * 0.7], [x + h * 0.03, y + h * 0.82]], h * 0.12, h * 0.1);
    d += " " + blob([[x - h * 0.09, y + h * 0.8], [x + h * 0.13, y + h * 0.8], [x + h * 0.21, y + h * 0.99], [x - h * 0.15, y + h * 0.99]]);
  }
  return gD(pD(d, c.deep, ' transform="translate(3 4)"') + pD(d, c.face), "paperFlat") + gD(cD(x, y, h * 0.08, c.light), "paperCut");
}
/** Vách đá ba lớp ngang trong vùng (dưới lên theo G.layers). */
export function rockLayers(x0, y0, w, h, { seed = 4 } = {}) {
  let s = "";
  const n = G.layers.length;
  for (let i = 0; i < n; i++) {
    const c = G.layers[i];
    const top = y0 + h - ((i + 1) * h) / n;
    s += gD(pD(tornBand(x0 - 10, x0 + w + 10, top, y0 + h + 10, 6, seed + i), c.deep), "paperFlat") + gD(pD(tornBand(x0 - 10, x0 + w + 10, top + 5, y0 + h + 10, 5, seed + i + 9), c.face), "paperCut");
  }
  return s;
}


// ---------------------------------------------------------------------------
// KHUNG
let CLIPN = 0;
/** Cửa sổ bo góc có viền giấy lõm, nội dung cắt trong (x, y, w, h). */
export function win(x, y, w, h, inner, { rx = 22, rim = T.giay_lom } = {}) {
  const id = `w109d2c${++CLIPN}`;
  return gD(rect(x - 8, y - 8, w + 16, h + 16, rim, ` rx="${rx + 6}"`), "paperLift")
    + `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}"/></clipPath></defs>`
    + `<g clip-path="url(#${id})">${inner(x, y, w, h)}</g>`;
}
/** n khung ngang hàng, cùng cỡ, không nối (đọc trái sang phải). */
export function panels(W, H, scenes, { pad = 22 } = {}) {
  const n = scenes.length, pw = (W - pad * (n + 1)) / n, ph = H - pad * 2 - 40, py = pad + 20;
  let s = "";
  scenes.forEach((f, i) => { s += win(pad + i * (pw + pad), py, pw, ph, f, { rx: 16 }); });
  return docLight(W, H, s, { bg: T.diep });
}
/** Thẻ vuông nền kem có khung cảnh bo góc giữa thẻ (thẻ Chơi, thẻ từ, thẻ xếp). */
export const storyCard = (inner, { m = 70 } = {}) => card(SQ.W, SQ.H, win(m, m, SQ.W - 2 * m, SQ.H - 2 * m, inner, { rx: 28 }));
/** Khung tròn trong khung 3:2 (lựa chọn Dừng lại nghĩ, Dự đoán): inner(x, y, w, h) vẽ trên vuông bao vòng tròn. */
export const think = (inner) => roundWin(R32.W, R32.H, (cx, cy, r) => inner(cx - r, cy - r, 2 * r, 2 * r));
/** Khung tròn trong khung 4:5 (lựa chọn từ bốn trở lên). */
export const opt = (inner) => roundWin(P45.W, P45.H, (cx, cy, r) => inner(cx - r, cy - r, 2 * r, 2 * r));
/** Thẻ 4:3, 3:2, 5:2, 8:5 toàn khung (nền kem). */
export const full = (F, inner) => card(F.W, F.H, inner(0, 0, F.W, F.H));

// ---------------------------------------------------------------------------
// MẪU NỀN CHƠI
/** rainLayers: nền `stack` 5:6 bốn dải rừng mưa, trên xuống: trời + ngọn cây khổng lồ ở mép · tầng tán · dưới tán · nền rừng. */
export function rainLayers(W, H) {
  const b = [0, H * 0.25, H * 0.5, H * 0.75, H];
  let s = rect(-5, -5, W + 10, H + 10, G.skyBright);
  // dải 1: trời, mây, ngọn cây vượt tán ở hai mép
  s += gD(ell(W * 0.5, b[1] * 0.42, W * 0.16, H * 0.03, T.giay, ' opacity="0.9"') + ell(W * 0.58, b[1] * 0.36, W * 0.09, H * 0.025, T.giay, ' opacity="0.9"'), "paperFlat");
  s += giantCrown(W * 0.06, b[1] + 10, W * 0.42, { seed: 3 });
  s += giantCrown(W * 0.96, b[1] + 6, W * 0.38, { seed: 7 });
  // dải 2: tầng tán xanh đậm dày
  s += gD(pD(tornBand(-20, W + 20, b[1] - 4, b[2] + 30, 14, 4, 50), G.canopy.deep), "paperE");
  s += gD(pD(tornBand(-20, W + 20, b[1] + 8, b[2] + 30, 12, 5, 46), G.canopy.face), "paperCut");
  let hl = "";
  const rand = rng(9);
  for (let i = 0; i < 9; i++) hl += ell(rand() * W, b[1] + 30 + rand() * (b[2] - b[1] - 60), W * 0.07, H * 0.025, G.canopy.light, ' opacity="0.7"');
  s += gD(hl, "paperCut");
  // dải 3: dưới tán xanh tối, vài thân cây
  s += gD(pD(tornBand(-20, W + 20, b[2] - 2, b[3] + 30, 10, 6, 50), G.under.deep), "paperE");
  s += gD(pD(tornBand(-20, W + 20, b[2] + 8, b[3] + 30, 8, 7, 50), G.under.face), "paperCut");
  for (const [tx, tw] of [[W * 0.1, W * 0.05], [W * 0.88, W * 0.06], [W * 0.66, W * 0.035]]) s += gD(rect(tx - tw / 2, b[2] + 10, tw, b[3] - b[2], G.barkDark.face), "paperFlat");
  s += sunbeam(W * 0.4, b[2] + 10, W * 0.32, b[3] + 20, W * 0.03, W * 0.07, { op: 0.22 });
  // dải 4: nền rừng nâu sẫm có lá rụng
  s += gD(pD(tornBand(-20, W + 20, b[3] - 2, H + 20, 8, 8, 50), G.floor.deep), "paperE");
  s += gD(pD(tornBand(-20, W + 20, b[3] + 8, H + 20, 7, 9, 50), G.floor.face), "paperCut");
  s += litter(W * 0.02, W * 0.98, b[3] + 30, H - 10, { n: 18, seed: 13, s: 0.9 });
  return docLight(W, H, s, { bg: T.diep });
}
/** selectionRing: nền `cycle` 5:6 đất nâu, sáu chỗ trống kem đặt đều trên vòng (app vẽ mũi tên). */
export function selectionRing(W, H, { R = null, slotR = null } = {}) {
  let s = soilBg(0, 0, W, H, { seed: 12, pebbles: 10, leaves: 8 });
  const cx = W / 2, cy = H / 2, RR = R ?? W * 0.33, sr = slotR ?? W * 0.13;
  // vòng đất lõm nhạt nối các chỗ trống (dải giấy vòng, không mũi tên)
  const ring = `M${r2(cx - RR - 14)} ${r2(cy)} A${r2(RR + 14)} ${r2(RR + 14)} 0 1 0 ${r2(cx + RR + 14)} ${r2(cy)} A${r2(RR + 14)} ${r2(RR + 14)} 0 1 0 ${r2(cx - RR - 14)} ${r2(cy)} Z M${r2(cx - RR + 14)} ${r2(cy)} A${r2(RR - 14)} ${r2(RR - 14)} 0 1 1 ${r2(cx + RR - 14)} ${r2(cy)} A${r2(RR - 14)} ${r2(RR - 14)} 0 1 1 ${r2(cx - RR + 14)} ${r2(cy)} Z`;
  s += gD(pD(ring, G.soil.deep, ' fill-rule="evenodd" opacity="0.7"'), "paperCut");
  for (const [px, py] of ringPts(cx, cy, RR, 6)) s += gD(cD(px, py, sr + 8, G.soil.deep), "paperFlat") + gD(cD(px, py, sr, T.giay), "paperE");
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]. --repo: SVG vào design/illustrations/di-truyen-va-thich-nghi/svg/, JPEG vào
// content/images/own/di-truyen-va-thich-nghi/; không --repo: <tmpdir>/<label>-render/{svg,jpg}. Tham số lọc: tên chứa chuỗi.
export async function run(jobs, label = "sk109d2") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/di-truyen-va-thich-nghi/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/di-truyen-va-thich-nghi") : path.join(OUTBASE, "jpg");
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
