// SK-107 (designer 2, 05/12): mảnh giấy cắt riêng cho bài 5–8 của Scientist #8 "Đa dạng sự sống".
// Import kit chung ./kit14.mjs của designer 1 (không sửa chữ ký hàm ở đó). Thêm hàm mới thì thêm ở cuối file này.
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG). run() của kit14
// chặn stroke/gradient/text/marker.
//
// QUY ƯỚC HÌNH BÀI 5–8:
// - Vi sinh vật luôn nằm trong "vòng tròn sáng" (lensDisc): các vòng giấy kem nhạt chồng nhau như nhìn qua kính, KHÔNG
//   vẽ kính hiển vi, không vạch tỉ lệ. Vi khuẩn que cam nhạt (rod), xoắn (spiral), nấm men bầu dục vàng nhạt có nụ
//   (yeast), tảo xanh tròn (alga), tảo silic đĩa vàng nâu có nan (diatom), sợi mốc trắng (mouldThreads).
// - Không bệnh, không vết thương, không con vật nằm/ốm; không cảnh săn mồi; bọ cạp càng khép, đuôi nằm thấp.
// - "Làm nổi" một bộ phận = giấy sáng hơn (glow) + các phần khác nhạt đi (dim), không vòng khoanh, không mũi tên.
// - Sao la, mang lớn vẽ giấy cắt (không chép ảnh). Nhánh khoá phân loại = dải giấy rẽ hai, không mũi tên, không chữ.
//
// Chạy một bài: node design/illustrations/da-dang-su-song/bai5.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, BG56, R85, V, T, D, doc, card, roundWin, g, P, circ, ell, rect, r2, rng, mix, blob, poly, tornBand,
  leafyTree, taperRibbon, cow, bee, fishSide, lizard, batHang, sparrow, lion, beetleTop, mushroom, fern, frogA, owl, penguin,
  forestFloor, lilyPad, pondScene, meadow, reed, grassTuft, crab, run,
} from "./kit14.mjs";
import { cat, worm } from "../vong-doi-va-sinh-san/kit14.mjs";
import { deer } from "../am-thanh-quanh-ta/kit14.mjs";
import { butterfly, ladybird } from "../bao-ve-thien-nhien/kit14.mjs";
import { antelope } from "../khi-hau-tren-trai-dat/kit57.mjs";
import { pencil } from "../he-mat-troi-va-trong-luc/scene.mjs";

export { SQ, Q43, R45, R32, R52, BG56, R85, V, T, D, doc, card, roundWin, g, P, circ, ell, rect, r2, rng, mix, blob, poly, tornBand };
export { leafyTree, taperRibbon, cow, bee, fishSide, lizard, batHang, sparrow, lion, beetleTop, mushroom, fern, frogA, owl, penguin };
export { forestFloor, lilyPad, pondScene, meadow, reed, grassTuft, crab, run, cat, worm, deer, butterfly, ladybird, antelope, pencil };

export const R21 = { W: 1024, H: 512 };

/** Màu riêng bài 5–8 (token style E pha màu tự nhiên dịu). */
export const M = {
  lens: "#FBF4E2", lensMid: "#F2E7CC", lensRim: "#E2D4B4", // vòng sáng: giấy sáng → giấy lõm
  lensBlue: "#E3EEEA", lensViolet: "#ECE6EF",
  rod: { face: "#E9A66B", deep: "#C98448", light: "#F4C99B" }, // vi khuẩn cam nhạt
  yeast: { face: "#EFD58C", deep: "#D4B460", light: "#F8E8B8" },
  alga: { face: "#7DAE5A", deep: "#5B8C3F", light: "#A9CE84" },
  diatom: { face: "#D2A24E", deep: "#A97C33", light: "#EBCB86" },
  mould: "#F4EFE3", mouldBlue: "#8FB2A6", mouldBlueDeep: "#6E978A",
  food: "#C99A4E", foodDeep: "#A57934",
  pond: "#7FA65A", pondDeep: "#5E8C42", pondLight: "#A2C27E", water: "#A9CFD2", waterClear: "#C9E1E0",
  cell: { face: "#F1D78E", deep: "#D6B762", nucleus: "#B98A3E" },
  bone: "#F4EEDF", boneDeep: "#D9D0BC",
  sand: "#D8B77A", sandDeep: "#B99456",
  salt: "#FBFAF5", saltDeep: "#DCD9CF",
  worm: { face: "#C98A78", deep: "#A86A59" },
  ant: "#5A3A26", antDeep: "#3E2718",
  spider: { face: "#7A5A3E", deep: "#57402B", light: "#9C7A58" },
  spiderBlack: { face: "#3A3532", deep: "#26221F", light: "#57504B" },
  scorpion: { face: "#4A3F36", deep: "#302823", light: "#6B5E52" },
  hedgehog: { face: "#8C6A4A", deep: "#6A4E33", spine: "#5E4630", nose: "#3A2E26", belly: "#D9C3A0" },
  tiger: { face: "#D9853A", deep: "#B0652A", light: "#F1D6AE", dark: "#2A2622" },
  saola: { face: "#6E4A33", deep: "#523624", light: "#8C6448", mark: "#F3EDE0", horn: "#3A2E26" },
  muntjac: { face: "#B98A4E", deep: "#946A36", light: "#D7B07A", mark: "#F1E6CE", horn: "#7A5A3A" },
  goat: { face: "#E8E0D0", deep: "#C8BCA6", light: "#F6F1E6", mark: "#9C8A74", horn: "#8C7A62" },
  monkey: { face: "#8A6448", deep: "#684A33", light: "#D9B48E" },
  shark: { face: "#8E9AA2", deep: "#6C7880", belly: "#E4E6E1" },
  goose: { face: "#6E6A62", deep: "#4E4A44" },
  wood: "#C99A68", woodDeep: "#A57A4E", woodLight: "#DDB485", woodDark: "#7E5A38",
  white: "#FBF8F0", whiteDeep: "#E6E0D2",
  clear: "#DCEBEC", clearDeep: "#B9D2D4",
  blueBeetle: { face: "#3F72B5", deep: "#2B5488", light: "#7FA8DC", leg: "#2A2622" },
  blackBeetle: { face: "#3A3836", deep: "#232120", light: "#5C5955", leg: "#2A2622" },
  stone: "#A39C92", stoneDeep: "#7F786F", stoneLight: "#C2BCB2",
  moss: "#6F9A45", mossDeep: "#4F7A38", mossLight: "#94BA62",
  sun: T.vang_hoe, sunLight: "#F3D27E",
  seed: { bean: "#9C3B2E", beanDeep: "#762A20", beanDark: "#5E2A1E", pumpkin: "#F1E7CC", pumpkinDeep: "#D9CBA6", sun: "#3A3532", sunStripe: "#E8E1D2", corn: "#E9B640", cornDeep: "#C9932A" },
  glow: "#FFF6D8",
};

// ---------------------------------------------------------------------------
// Tiện ích
/** Đặt một nhóm vẽ quanh gốc (0,0) tại (x,y), xoay rot, cỡ s, lật ngang flip. */
export const at = (inner, x, y, rot = 0, s = 1, flip = false) =>
  `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
/** Làm nhạt một nhóm (phần không được làm nổi). */
export const dim = (inner, op = 0.38) => `<g opacity="${op}">${inner}</g>`;
/** Dải thuôn qua các điểm. */
export const rib = (pts, w0, w1, col, per = 10) => P(taperRibbon(pts, w0, w1, per), col);
/** Đường lượn sóng: n điểm từ (x0,y0) theo hướng deg, dài L, biên độ a. */
export function wave(x0, y0, L, deg, a, k = 2, n = 14) {
  const rad = (deg * Math.PI) / 180, c = Math.cos(rad), s = Math.sin(rad);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * L, v = Math.sin((i / n) * Math.PI * k) * a;
    pts.push([x0 + c * u - s * v, y0 + s * u + c * v]);
  }
  return pts;
}
/** Vòng (vành khuyên) không stroke: evenodd. */
export function ringPath(cx, cy, r0, r1) {
  const e = (r) => `M${r2(cx - r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx + r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx - r)} ${r2(cy)} Z`;
  return `${e(r1)} ${e(r0)}`;
}
/** Đáy kem xé ở chân thẻ. */
export const groundBand = (W, H, gy = H * 0.86, seed = 4, col = V.creamDeep) => g(P(tornBand(-20, W + 20, gy, H + 20, 6, seed), col), "paperFlat");
/** Mặt Trời giấy cắt: đĩa vàng hoè hai lớp + vòng tia ngắn tròn. */
export function sunDisc(x, y, r) {
  let s = "";
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    s += ell(x + Math.cos(a) * r * 1.38, y + Math.sin(a) * r * 1.38, r * 0.16, r * 0.09, M.sunLight, ` transform="rotate(${i * 30} ${r2(x + Math.cos(a) * r * 1.38)} ${r2(y + Math.sin(a) * r * 1.38)})"`);
  }
  return g(s, "paperFlat") + g(circ(x, y, r, M.sun) + circ(x - r * 0.12, y - r * 0.12, r * 0.72, M.sunLight), "paperE");
}

// ---------------------------------------------------------------------------
// Vi sinh vật (quanh gốc toạ độ)
/** Vòng tròn sáng như nhìn qua kính: ba lớp giấy; inner(cx,cy,r) vẽ bên trong (được cắt theo vòng). */
let LID = 0;
export function lensDisc(cx, cy, r, inner = () => "", { tone = M.lens, rim = M.lensRim } = {}) {
  const id = `lens${++LID}`;
  let s = g(circ(cx, cy, r * 1.06, rim), "paperLift");
  s += g(circ(cx, cy, r, mix(tone, rim, 0.25)), "paperFlat");
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r * 0.94)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${circ(cx, cy, r * 0.94, tone)}${inner(cx, cy, r * 0.94)}</g>`;
  return s;
}
/** Vi khuẩn hình que dài L, ngang w; tail: số đuôi lượn sóng phía sau; pinch: thắt eo sắp tách đôi. */
export function rod(x, y, L, w, rot = 0, { tail = 0, pinch = false, col = M.rod } = {}) {
  let s = "";
  for (let i = 0; i < tail; i++) s += rib(wave(-L / 2 + 4, (i - (tail - 1) / 2) * w * 0.35, -L * 0.95, 0, w * 0.22, 2.2 + i * 0.4), w * 0.12, w * 0.05, col.deep, 8);
  let body;
  if (pinch) {
    const h = w / 2;
    body = blob([[-L / 2, 0], [-L / 2 + h * 0.5, -h], [-L * 0.08, -h], [0, -h * 0.45], [L * 0.08, -h], [L / 2 - h * 0.5, -h], [L / 2, 0], [L / 2 - h * 0.5, h], [L * 0.08, h], [0, h * 0.45], [-L * 0.08, h], [-L / 2 + h * 0.5, h]]);
    s += g(P(body, col.face), "paperE");
  } else s += g(rect(-L / 2, -w / 2, L, w, col.face, ` rx="${r2(w / 2)}"`), "paperE");
  s += rect(-L / 2 + w * 0.3, -w * 0.32, L - w * 0.9, w * 0.2, col.light, ` rx="${r2(w * 0.1)}"`);
  return at(s, x, y, rot);
}
/** Vi khuẩn xoắn: dải sóng dày. */
export function spiral(x, y, L, w, rot = 0, col = M.rod) {
  const pts = wave(-L / 2, 0, L, 0, w * 1.1, 3, 22);
  return at(g(rib(pts, w, w * 0.8, col.face, 6), "paperE") + rib(pts.map(([a, b]) => [a, b - w * 0.18]), w * 0.3, w * 0.2, col.light, 6), x, y, rot);
}
/** Tế bào nấm men bầu dục; bud: nụ nhỏ nhô bên cạnh. */
export function yeast(x, y, r, rot = 0, { bud = false, col = M.yeast } = {}) {
  let s = "";
  if (bud) s += g(ell(r * 1.05, -r * 0.45, r * 0.42, r * 0.36, col.face), "paperE");
  s += g(ell(0, 0, r, r * 0.74, col.face), "paperE") + ell(-r * 0.2, -r * 0.22, r * 0.5, r * 0.3, col.light) + circ(r * 0.22, r * 0.12, r * 0.18, col.deep);
  return at(s, x, y, rot);
}
/** Tảo xanh tròn; split: đang thắt lại tách đôi. */
export function alga(x, y, r, { split = false, col = M.alga } = {}) {
  if (split) {
    const s = g(P(blob([[-r * 1.7, 0], [-r * 1.2, -r * 0.9], [-r * 0.3, -r * 0.8], [0, -r * 0.35], [r * 0.3, -r * 0.8], [r * 1.2, -r * 0.9], [r * 1.7, 0], [r * 1.2, r * 0.9], [r * 0.3, r * 0.8], [0, r * 0.35], [-r * 0.3, r * 0.8], [-r * 1.2, r * 0.9]]), col.face), "paperE");
    return at(s + circ(-r * 0.9, -r * 0.15, r * 0.4, col.light) + circ(r * 0.9, -r * 0.15, r * 0.4, col.light), x, y);
  }
  return g(circ(x, y, r, col.face), "paperE") + circ(x - r * 0.18, y - r * 0.18, r * 0.55, col.light) + circ(x + r * 0.25, y + r * 0.22, r * 0.18, col.deep);
}
/** Tảo silic đĩa tròn có nan như bánh xe. */
export function diatom(x, y, r, { col = M.diatom, n = 16 } = {}) {
  let s = g(circ(x, y, r, col.deep), "paperE") + circ(x, y, r * 0.9, col.face);
  let sp = "";
  for (let i = 0; i < n; i++) sp += rect(-r * 0.03, r * 0.22, r * 0.06, r * 0.62, col.light, ` rx="${r2(r * 0.03)}" transform="translate(${r2(x)} ${r2(y)}) rotate(${(360 / n) * i})"`);
  s += sp + circ(x, y, r * 0.2, col.light) + circ(x, y, r * 0.1, col.deep);
  return s;
}
/** Tảo silic hình thuyền. */
export function diatomBoat(x, y, L, rot = 0, col = M.diatom) {
  let s = g(P(blob([[-L / 2, 0], [-L * 0.2, -L * 0.17], [L * 0.2, -L * 0.17], [L / 2, 0], [L * 0.2, L * 0.17], [-L * 0.2, L * 0.17]]), col.face), "paperE");
  for (let i = -4; i <= 4; i++) s += rect(i * L * 0.08 - L * 0.012, -L * 0.11, L * 0.024, L * 0.22, col.light, ` rx="${r2(L * 0.012)}"`);
  s += rect(-L * 0.36, -L * 0.012, L * 0.72, L * 0.024, col.deep);
  return at(s, x, y, rot);
}
/** Cụm hạt thức ăn nâu vàng. */
export function foodBits(x, y, r, { n = 9, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r;
    s += circ(x + Math.cos(a) * d, y + Math.sin(a) * d, r * (0.16 + rand() * 0.14), i % 3 ? M.food : M.foodDeep);
  }
  return g(s, "paperE");
}
/** Bọt nhỏ (chất thải / bọt khí). */
export function bubbles(pts, r = 8, col = "#F4F7F2") {
  return g(pts.map(([x, y], i) => circ(x, y, r * (0.6 + (i % 3) * 0.25), col, ' opacity="0.9"')).join(""), "paperCut");
}
/** Sợi mốc trắng lan từ (x,y): n sợi mảnh phân nhánh. */
export function mouldThreads(x, y, len, { n = 7, seed = 5, col = M.mould, w = 5, spread = 360, dir = 0 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = dir + (spread === 360 ? (360 / n) * i + rand() * 20 : (i / (n - 1) - 0.5) * spread);
    const L = len * (0.6 + rand() * 0.5);
    const pts = wave(x, y, L, a, L * 0.08, 1.5 + rand(), 8);
    s += rib(pts, w, w * 0.4, col, 6);
    const m = pts[4];
    s += rib(wave(m[0], m[1], L * 0.4, a + (rand() > 0.5 ? 35 : -35), L * 0.03, 1, 5), w * 0.7, w * 0.3, col, 4);
  }
  return g(s, "paperCut");
}
/** Tế bào đơn tròn có nhân. */
export function cellRound(x, y, r) {
  return g(circ(x, y, r, M.cell.face), "paperE") + circ(x - r * 0.2, y - r * 0.2, r * 0.6, mix(M.cell.face, "#FFFFFF", 0.35)) + g(circ(x + r * 0.08, y + r * 0.05, r * 0.28, M.cell.nucleus), "paperFlat");
}

// ---------------------------------------------------------------------------
// Con vật nhỏ (vẽ quanh gốc, đầu quay phải)
/** Giun đất hồng nâu theo các điểm. */
export function earthworm(pts, w = 28) {
  return g(rib(pts, w, w * 0.75, M.worm.face, 6), "paperE") + rib(pts.slice(0, Math.ceil(pts.length * 0.35)), w * 0.4, w * 0.3, mix(M.worm.face, "#FFFFFF", 0.3), 6) + (() => {
    const i = Math.floor(pts.length * 0.25);
    return circ(pts[i][0], pts[i][1], w * 0.62, M.worm.deep);
  })();
}
/** Kiến nâu đen nhìn từ trên (đầu bên phải). */
export function ant(x, y, s = 1, rot = 0) {
  let legs = "";
  for (const k of [-1, 1]) for (const [lx, ex, ey] of [[-8, -30, 26], [2, 4, 30], [12, 36, 24]]) legs += rib([[lx, 0], [lx + (ex - lx) * 0.5, k * ey * 0.7], [ex, k * ey]], 4, 2.5, M.antDeep, 4);
  let b = ell(-30, 0, 20, 14, M.ant) + ell(2, 0, 12, 9, M.ant) + circ(28, 0, 12, M.ant);
  b += rib([[34, -6], [48, -20], [60, -16]], 3, 2, M.antDeep, 4) + rib([[34, 6], [48, 20], [60, 16]], 3, 2, M.antDeep, 4);
  return at(g(legs, "paperFlat") + g(b, "paperE") + ell(-34, -4, 8, 4, mix(M.ant, "#FFFFFF", 0.25)), x, y, rot, s);
}
/** Nhện tám chân nhìn từ trên (đầu bên phải). */
export function spider(x, y, s = 1, { rot = 0, col = M.spider, glowLegs = false } = {}) {
  let legs = "";
  const lc = glowLegs ? M.glow : col.deep;
  for (const k of [-1, 1]) for (const [ex, ey, kx] of [[78, 52, 40], [44, 70, 26], [-14, 72, 4], [-66, 58, -20]]) {
    legs += rib([[14 + kx * 0.1, k * 6], [14 + kx, k * (ey * 0.62 + 12)], [ex, k * ey]], 8, 3, lc, 4);
  }
  let b = ell(-30, 0, 34, 28, col.face) + ell(18, 0, 20, 17, col.deep);
  b += ell(-36, -8, 16, 9, col.light) + circ(32, -5, 3.5, "#1E1B18") + circ(32, 5, 3.5, "#1E1B18");
  return at(g(legs, "paperFlat") + g(b, "paperE"), x, y, rot, s);
}
/** Bọ cạp nhỏ nhìn từ trên: càng khép trước đầu, đuôi nằm thấp cong sang bên (không giơ doạ). */
export function scorpion(x, y, s = 1, { rot = 0, col = M.scorpion, glowLegs = false } = {}) {
  let legs = "";
  const lc = glowLegs ? M.glow : col.deep;
  for (const k of [-1, 1]) for (const [lx, ex, ey] of [[-14, -40, 34], [-4, -18, 40], [6, 6, 40], [16, 28, 34]]) legs += rib([[lx, k * 8], [lx + (ex - lx) * 0.4, k * ey * 0.8], [ex, k * ey]], 6, 3, lc, 4);
  let claws = "";
  for (const k of [-1, 1]) claws += rib([[30, k * 8], [52, k * 24], [72, k * 14]], 9, 6, col.face, 4) + ell(82, k * 10, 16, 9, col.face, ` transform="rotate(${k * 20} 82 ${k * 10})"`);
  const tail = wave(-34, 0, -90, 0, 14, 0.8, 10).map(([a, b], i) => [a, b + i * 2.2]);
  let t = rib(tail, 14, 7, col.face, 6) + circ(tail[tail.length - 1][0] - 4, tail[tail.length - 1][1] + 6, 7, col.deep);
  let b = ell(-4, 0, 40, 20, col.face) + ell(28, 0, 14, 13, col.deep) + ell(-8, -6, 20, 7, col.light);
  return at(g(legs, "paperFlat") + g(t, "paperE") + g(claws, "paperE") + g(b, "paperE"), x, y, rot, s);
}
/** Bọ cánh cứng nhìn nghiêng (dùng trên khúc gỗ, lá). */
export function beetleSide(x, y, s = 1, { dir = 1, col = M.blackBeetle } = {}) {
  let legs = "";
  for (const lx of [-22, 2, 24]) legs += rib([[lx, 8], [lx - 8, 22], [lx - 2, 34]], 5, 3, col.leg, 4);
  let b = P(blob([[-46, 6], [-40, -18], [-10, -30], [24, -26], [40, -8], [36, 10], [-30, 14]]), col.face);
  b += P(blob([[-38, -6], [-20, -24], [10, -26], [14, -18], [-14, -10]]), col.light, ' opacity="0.75"');
  b += ell(48, -2, 14, 12, col.deep) + rib([[56, -10], [70, -26], [82, -24]], 3, 2, col.leg, 4);
  return at(g(legs, "paperFlat") + g(b, "paperE"), x, y, 0, s, dir < 0);
}
/** Nhím cuộn tròn ngủ: khối tròn gai giấy tam giác, mõm nhỏ thò ra. */
export function hedgehog(x, y, s = 1) {
  let sp = "";
  const rand = rng(4);
  for (let i = 0; i < 26; i++) {
    const a = (-200 + i * 9.5) * Math.PI / 180, r0 = 70, r1 = 96 + rand() * 10;
    const a0 = a - 0.09, a1 = a + 0.09;
    sp += P(`M${r2(Math.cos(a0) * r0)} ${r2(Math.sin(a0) * r0 * 0.85)} L${r2(Math.cos(a) * r1)} ${r2(Math.sin(a) * r1 * 0.85)} L${r2(Math.cos(a1) * r0)} ${r2(Math.sin(a1) * r0 * 0.85)} Z`, i % 2 ? M.hedgehog.spine : M.hedgehog.deep);
  }
  let b = ell(0, 0, 82, 66, M.hedgehog.face) + ell(52, 30, 30, 22, M.hedgehog.belly) + circ(78, 34, 6, M.hedgehog.nose);
  b += P(`M44 22 Q52 18 60 22`, "none") + ell(56, 22, 6, 2.2, M.hedgehog.nose); // mắt nhắm: mảnh giấy mảnh
  return at(g(sp, "paperE") + g(b, "paperE"), x, y, 0, s);
}
/** Ngỗng bay (bóng giấy cắt nhỏ). */
export function goose(x, y, s = 1, dir = -1) {
  let b = ell(0, 0, 34, 11, M.goose.face) + rib([[28, -2], [48, -8], [62, -8]], 7, 5, "#2E2A26", 4) + circ(64, -8, 6, "#2E2A26");
  b += P(`M-10 -4 L10 -40 L18 -36 L8 -2 Z`, M.goose.deep) + P(`M-6 4 L-2 30 L8 28 L6 4 Z`, M.goose.deep);
  return at(g(b, "paperE"), x, y, 0, s, dir < 0);
}
/** Cá mập xám bơi, miệng khép. */
export function shark(x, y, s = 1, { dir = 1 } = {}) {
  let b = P(blob([[-120, 0], [-60, -26], [30, -30], [100, -10], [120, 4], [96, 16], [20, 26], [-70, 18]]), M.shark.face);
  b += P(blob([[-80, 10], [20, 22], [100, 12], [110, 6], [20, 14]]), M.shark.belly);
  b += P(`M-10 -28 L10 -74 L34 -28 Z`, M.shark.deep) + P(`M-110 0 L-160 -46 L-146 0 L-162 40 Z`, M.shark.deep) + P(`M10 20 L-14 54 L36 22 Z`, M.shark.deep);
  b += circ(84, -6, 4.5, "#1E1B18");
  for (const gx of [52, 60, 68]) b += rect(gx, -8, 3, 16, M.shark.deep, ' rx="1.5"');
  return at(g(b, "paperE"), x, y, 0, s, dir < 0);
}
/** Hổ: cùng dáng mèo lớn của bộ kit (cat) màu cam vằn đen. */
export const tiger = (x, y, s = 1, o = {}) => cat(x, y, s, { col: M.tiger, ...o });
/** Thú họ trâu bò nhìn nghiêng (sao la, mang, dê): dáng chung, đổi màu, sừng, mặt. */
export function bovid(x, y, s = 1, { dir = 1, col = M.saola, horn = "saola", beard = false } = {}) {
  let legs = "";
  for (const [lx, w] of [[-62, 16], [-44, 15], [46, 15], [62, 16]]) legs += rib([[lx, -6], [lx + 2, 50], [lx, 96]], w, w * 0.62, lx === -44 || lx === 46 ? col.deep : col.face, 6) + rect(lx - 7, 92, 14, 8, "#2E2A26", ' rx="3"');
  let body = P(blob([[-86, -28], [-60, -58], [10, -62], [64, -58], [86, -36], [80, 4], [40, 14], [-40, 14], [-84, 2]]), col.face);
  body += P(blob([[-70, -40], [-30, -56], [40, -56], [60, -46], [10, -44]]), col.light, ' opacity="0.7"');
  body += rib([[-86, -30], [-100, -10], [-96, 10]], 9, 5, col.deep, 4);
  let head = P(blob([[66, -54], [96, -100], [124, -108], [150, -80], [146, -66], [120, -70], [92, -42]]), col.face);
  head += ell(124, -104, 22, 18, col.face) + P(blob([[124, -100], [156, -86], [158, -74], [138, -74], [124, -86]]), col.face);
  if (col.mark) {
    if (horn === "saola") head += ell(140, -92, 10, 6, col.mark) + ell(128, -82, 8, 5, col.mark) + ell(152, -78, 7, 5, col.mark);
    else if (horn === "muntjac") head += P(`M118 -112 L150 -84 L146 -78 L116 -100 Z`, col.deep);
    else head += ell(152, -78, 8, 6, col.mark);
  }
  head += circ(130, -100, 4.5, "#1E1B18") + ell(114, -122, 13, 7, col.deep, ' transform="rotate(-30 114 -122)"');
  let horns = "";
  if (horn === "saola") horns = rib([[118, -114], [90, -150], [54, -176]], 7, 3, col.horn, 6) + rib([[110, -112], [80, -146], [46, -168]], 6, 3, mix(col.horn, "#FFFFFF", 0.15), 6);
  else if (horn === "muntjac") horns = rib([[120, -116], [118, -138], [108, -150]], 6, 3, col.horn, 4) + rib([[112, -114], [108, -134], [98, -144]], 5, 3, col.horn, 4);
  else horns = rib([[118, -114], [100, -140], [84, -140], [80, -128]], 8, 4, col.horn, 6);
  if (beard) head += P(`M146 -70 L150 -46 L138 -66 Z`, col.mark ?? col.deep);
  return at(g(legs, "paperFlat") + g(body, "paperE") + g(horns, "paperFlat") + g(head, "paperE"), x, y - 100 * s, 0, s, dir < 0);
}
export const saola = (x, y, s = 1, o = {}) => bovid(x, y, s, { col: M.saola, horn: "saola", ...o });
export const muntjac = (x, y, s = 1, o = {}) => bovid(x, y, s, { col: M.muntjac, horn: "muntjac", ...o });
export const goat = (x, y, s = 1, o = {}) => bovid(x, y, s, { col: M.goat, horn: "goat", beard: true, ...o });
/** Khỉ ngồi nhìn nghiêng. */
export function monkey(x, y, s = 1, { dir = 1 } = {}) {
  const c = M.monkey;
  let b = rib([[-30, -10], [-80, 0], [-96, -50], [-76, -80]], 12, 7, c.deep, 8);
  b += P(blob([[-40, 0], [-46, -60], [-20, -96], [20, -96], [36, -50], [30, 0]]), c.face);
  b += rib([[20, -70], [52, -40], [56, -6]], 14, 10, c.deep, 6) + rib([[-24, -4], [10, -6], [40, 0]], 20, 18, c.face, 4);
  b += circ(14, -126, 34, c.face) + ell(24, -120, 22, 20, c.light) + circ(-14, -132, 12, c.light) + circ(30, -128, 4, "#1E1B18") + circ(16, -128, 4, "#1E1B18");
  return at(g(b, "paperE"), x, y, 0, s, dir < 0);
}

// ---------------------------------------------------------------------------
// Đồ vật
/** Kính lúp: vành giấy (vành khuyên) + kính xanh nhạt + cán. */
export function magnifier(x, y, r, rot = 0) {
  let s = rib([[0, r * 1.02], [0, r * 2.1]], r * 0.3, r * 0.26, M.woodDark, 4);
  s += P(ringPath(0, 0, r * 0.84, r), "#6B6560", ' fill-rule="evenodd"') + circ(0, 0, r * 0.84, "#E3EFEF", ' opacity="0.45"') + ell(-r * 0.3, -r * 0.35, r * 0.25, r * 0.12, "#FFFFFF", ' opacity="0.6" transform="rotate(-35)"');
  return at(g(s, "paperE"), x, y, rot);
}
/** Thẻ giấy trắng trơn (parts: 1 hay 2 ô liền nhau). */
export function blankCard(x, y, w, h, parts = 1, rot = 0) {
  let s = g(rect(-w / 2, -h / 2, w, h, M.white, ` rx="${r2(h * 0.08)}"`), "paperLift");
  if (parts === 2) s += rect(-w / 2 + w * 0.06, -h * 0.3, w * 0.42, h * 0.6, M.whiteDeep, ` rx="${r2(h * 0.05)}"`) + rect(w * 0.02, -h * 0.3, w * 0.42, h * 0.6, M.whiteDeep, ` rx="${r2(h * 0.05)}"`);
  return at(s, x, y, rot);
}
/** Hộp nhựa trong nhỏ có lỗ thoáng (bên trong vẽ contents). */
export function clearBox(x, y, w, h, contents = "") {
  let s = g(rect(-w / 2, -h / 2, w, h, M.clearDeep, ` rx="${r2(h * 0.1)}"`), "paperE");
  s += rect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, M.clear, ` rx="${r2(h * 0.08)}"`) + contents;
  s += rect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, "#FFFFFF", ` rx="${r2(h * 0.08)}" opacity="0.18"`);
  s += g(rect(-w / 2 - 6, -h / 2 - 18, w + 12, 22, mix(M.clearDeep, "#FFFFFF", 0.3), ' rx="6"'), "paperFlat");
  for (let i = 0; i < 5; i++) s += circ(-w * 0.3 + i * w * 0.15, -h / 2 - 7, 3.5, M.clearDeep);
  return at(s, x, y);
}
/** Hộp gỗ nhỏ mở nắp, đệm trắng. */
export function woodBox(x, y, w, h, contents = "") {
  let s = g(P(`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2 - 14} ${-h / 2 - h * 0.7} L${-w / 2 + 14} ${-h / 2 - h * 0.7} Z`, M.woodDeep), "paperFlat");
  s += g(rect(-w / 2, -h / 2, w, h, M.wood, ' rx="6"'), "paperE") + rect(-w / 2 + 14, -h / 2 + 12, w - 28, h - 26, M.white, ' rx="10"') + contents;
  return at(s, x, y);
}
/** Ngăn kéo gỗ bảo tàng mở (toạ độ tuyệt đối, tâm x,y): nền trắng, rows × cols con bọ cùng dáng; odd = [r,c] con khác sọc. */
export function drawer(x, y, w, h, { rows = 3, cols = 5, odd = [2, 4], col = M.blackBeetle } = {}) {
  let s = g(rect(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, M.woodDeep, ' rx="10"'), "paperE");
  s += rect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, M.wood, ' rx="6"') + g(rect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, M.white, ' rx="4"'), "paperFlat");
  s += g(rect(x - w * 0.12, y + h / 2 + 4, w * 0.24, 12, M.woodDark, ' rx="5"'), "paperFlat");
  const cw = (w - 40) / cols, rh = (h - 40) / rows;
  const bs = Math.min((cw * 0.8) / 190, (rh * 0.82) / 230);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const bx = x - w / 2 + 20 + cw * (c + 0.5), by = y - h / 2 + 20 + rh * (r + 0.5);
    s += beetleTop(bx, by, bs, { rot: -90, col });
    if (odd && r === odd[0] && c === odd[1]) s += rect(bx - 26 * bs, by - 10 * bs, 12 * bs, 80 * bs, "#C9A865", ` rx="${r2(6 * bs)}"`) + rect(bx + 14 * bs, by - 10 * bs, 12 * bs, 80 * bs, "#C9A865", ` rx="${r2(6 * bs)}"`);
  }
  return s;
}
/** Kính hiển vi quang học giấy cắt (thẻ từ): đế, thân cong, ống kính, bàn kính, núm. (x, gy) giữa đế. */
export function microscope(x, gy, h) {
  const k = h / 400;
  const dark = "#3F4A52", mid = "#5E6B74", light = "#A9B6BC", steel = "#C9D1D3";
  let s = g(rect(x - 120 * k, gy - 40 * k, 240 * k, 40 * k, dark, ` rx="${r2(10 * k)}"`), "paperE");
  s += g(P(`M${x + 40 * k} ${gy - 40 * k} C${x + 120 * k} ${gy - 120 * k} ${x + 110 * k} ${gy - 260 * k} ${x + 30 * k} ${gy - 320 * k} L${x} ${gy - 290 * k} C${x + 66 * k} ${gy - 240 * k} ${x + 70 * k} ${gy - 140 * k} ${x} ${gy - 70 * k} L${x} ${gy - 40 * k} Z`, mid), "paperE");
  s += g(rect(x - 110 * k, gy - 150 * k, 170 * k, 18 * k, dark, ` rx="${r2(4 * k)}"`), "paperE") + rect(x - 70 * k, gy - 158 * k, 80 * k, 8 * k, "#EAF2F2");
  s += g(circ(x - 40 * k, gy - 100 * k, 20 * k, light), "paperFlat");
  s += g(P(`M${x - 70 * k} ${gy - 360 * k} L${x - 20 * k} ${gy - 380 * k} L${x + 10 * k} ${gy - 230 * k} L${x - 30 * k} ${gy - 215 * k} Z`, dark), "paperE");
  s += g(rect(x - 88 * k, gy - 420 * k, 44 * k, 56 * k, mid, ` rx="${r2(8 * k)}" transform="rotate(-20 ${r2(x - 66 * k)} ${r2(gy - 392 * k)})"`), "paperE");
  s += g(rect(x - 34 * k, gy - 214 * k, 22 * k, 46 * k, steel, ` rx="${r2(5 * k)}"`) + rect(x - 8 * k, gy - 206 * k, 18 * k, 36 * k, light, ` rx="${r2(5 * k)}"`), "paperE");
  s += g(circ(x + 62 * k, gy - 200 * k, 26 * k, light) + circ(x + 62 * k, gy - 200 * k, 12 * k, steel), "paperE");
  return s;
}
/** Hạt: kind ∈ bean | sun | pumpkin | corn; (x,y) tâm, r cỡ. */
export function seed(x, y, r, kind = "bean", { rot = 0, col = null, sparkle = false, glow = false } = {}) {
  const C = M.seed;
  let s = "";
  if (kind === "bean") {
    const c = col ?? C.bean;
    s = g(P(blob([[-r, -r * 0.1], [-r * 0.6, -r * 0.62], [r * 0.4, -r * 0.66], [r, -r * 0.12], [r * 0.6, r * 0.56], [r * 0.05, r * 0.38], [-r * 0.55, r * 0.6]]), c), "paperE");
    s += ell(-r * 0.25, -r * 0.3, r * 0.4, r * 0.14, mix(c, "#FFFFFF", 0.35), ' transform="rotate(-10)"') + ell(r * 0.05, r * 0.3, r * 0.14, r * 0.07, "#F1E6CE");
  } else if (kind === "sun") {
    s = g(P(blob([[-r, 0], [-r * 0.4, -r * 0.42], [r * 0.6, -r * 0.3], [r * 1.05, 0], [r * 0.6, r * 0.3], [-r * 0.4, r * 0.42]]), C.sun), "paperE");
    for (const v of [-0.22, 0, 0.22]) s += rect(-r * 0.7, v * r - r * 0.04, r * 1.4, r * 0.08, C.sunStripe, ` rx="${r2(r * 0.04)}"`);
  } else if (kind === "pumpkin") {
    s = g(ell(0, 0, r, r * 0.6, C.pumpkinDeep), "paperE") + ell(0, 0, r * 0.86, r * 0.48, C.pumpkin);
  } else if (kind === "pumpkinEdge") {
    s = g(ell(0, 0, r, r * 0.16, C.pumpkinDeep), "paperE") + ell(0, -r * 0.03, r * 0.9, r * 0.09, C.pumpkin);
  } else if (kind === "corn") {
    s = g(P(blob([[-r * 0.7, -r * 0.6], [r * 0.7, -r * 0.6], [r * 0.55, r * 0.4], [0, r * 0.8], [-r * 0.55, r * 0.4]]), C.corn), "paperE") + ell(0, -r * 0.2, r * 0.4, r * 0.28, mix(C.corn, "#FFFFFF", 0.4));
  }
  if (glow) s = g(ell(0, 0, r * 1.5, r * 1.2, M.glow, ' opacity="0.9"'), "paperFlat") + s;
  if (sparkle) for (const [a, d] of [[-40, 1.5], [30, 1.6], [150, 1.45], [210, 1.55], [95, 1.5]]) {
    const px = Math.cos((a * Math.PI) / 180) * r * d, py = Math.sin((a * Math.PI) / 180) * r * d;
    s += g(P(`M${r2(px)} ${r2(py - r * 0.18)} L${r2(px + r * 0.06)} ${r2(py - r * 0.06)} L${r2(px + r * 0.18)} ${r2(py)} L${r2(px + r * 0.06)} ${r2(py + r * 0.06)} L${r2(px)} ${r2(py + r * 0.18)} L${r2(px - r * 0.06)} ${r2(py + r * 0.06)} L${r2(px - r * 0.18)} ${r2(py)} L${r2(px - r * 0.06)} ${r2(py - r * 0.06)} Z`, M.sun), "paperCut");
  }
  return at(s, x, y, rot);
}
/** Mặt bàn gỗ sáng (toàn khung). */
export function tableTop(W, H, seedN = 3) {
  const rand = rng(seedN);
  let s = rect(-5, -5, W + 10, H + 10, M.woodLight);
  for (let i = 0; i < 6; i++) s += rect(-5, (H / 6) * i + rand() * 10, W + 10, 6, mix(M.woodLight, M.wood, 0.5), ' opacity="0.6"');
  return s;
}
/** Tờ giấy trắng trên bàn (tâm, rộng, cao). lines: số dòng kẻ xám mờ như chữ (không chữ thật). */
export function paperSheet(x, y, w, h, { lines = 0, rot = -2 } = {}) {
  let s = g(rect(-w / 2, -h / 2, w, h, M.white, ' rx="4"'), "paperLift");
  for (let i = 0; i < lines; i++) s += rect(-w * 0.4, -h * 0.42 + i * h * 0.08, w * (0.5 + ((i * 37) % 30) / 100), h * 0.022, "#BDB7AE", ' rx="3" opacity="0.7"');
  return at(s, x, y, rot);
}
/** Đĩa trắng tròn nhìn hơi nghiêng. */
export function plate(x, y, rx, ry) {
  return g(ell(x, y, rx, ry, M.whiteDeep), "paperE") + ell(x, y - ry * 0.04, rx * 0.8, ry * 0.76, M.white) + ell(x, y, rx * 0.62, ry * 0.56, mix(M.white, M.whiteDeep, 0.35));
}
/** Cốc giấy nhỏ úp ngược. */
export function paperCup(x, gy, h) {
  const w = h * 0.9;
  return g(P(`M${x - w / 2} ${gy} L${x + w / 2} ${gy} L${x + w * 0.34} ${gy - h} L${x - w * 0.34} ${gy - h} Z`, "#E9E2D2"), "paperE") + rect(x - w / 2 - 4, gy - h * 0.12, w + 8, h * 0.12, "#D8CDB6", ' rx="3"') + rect(x - w * 0.2, gy - h * 0.85, w * 0.1, h * 0.6, "#F6F1E6", ' opacity="0.8"');
}
/** Khúc gỗ đổ nằm ngang (x0..x1, đáy gy, bán kính r); moss: phủ rêu; rot: mục nát một nửa. */
export function log(x0, x1, gy, r, { moss = false, rotten = false, seed: sd = 4 } = {}) {
  const rand = rng(sd);
  const top = gy - 2 * r;
  let s = "";
  if (rotten) {
    s += g(P(blob([[x0, gy], [x0 + 10, top + 10], [(x0 + x1) / 2, top], [(x0 + x1) / 2 + 30, top + r * 0.8], [x1 - 20, gy - r * 0.5], [x1, gy]]), M.woodDark), "paperE");
    for (let i = 0; i < 14; i++) s += g(ell(x1 - 60 + rand() * 120 - 60, gy - rand() * 14, 10 + rand() * 12, 6 + rand() * 6, i % 2 ? "#8C6440" : "#A57A4E"), "paperFlat");
  } else {
    s += g(rect(x0, top, x1 - x0, 2 * r, "#7E5A38", ` rx="${r2(r * 0.5)}"`), "paperE");
    s += rect(x0 + 10, top + r * 0.25, x1 - x0 - 40, r * 0.3, "#946A44", ` rx="${r2(r * 0.15)}"`) + rect(x0 + 40, top + r * 1.1, x1 - x0 - 90, r * 0.22, "#6A4A2C", ` rx="${r2(r * 0.1)}"`);
    s += g(ell(x1 - 6, gy - r, r * 0.45, r, "#C99A68") + ell(x1 - 6, gy - r, r * 0.28, r * 0.66, "#B5865A"), "paperE");
  }
  if (moss) {
    let m = "";
    for (let i = 0; i < 9; i++) m += ell(x0 + (x1 - x0) * (0.08 + i * 0.1), top + 6 + rand() * 6, r * (0.35 + rand() * 0.25), r * 0.22, i % 2 ? M.moss : M.mossLight);
    s += g(m, "paperFlat");
  }
  return s;
}
/** Hòn đá xám bo tròn. */
export function stone(x, gy, w, h, { col = M.stone, deep = M.stoneDeep, light = M.stoneLight, seed: sd = 3 } = {}) {
  const rand = rng(sd);
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI + (i / 9) * Math.PI;
    pts.push([x + Math.cos(a) * w / 2 * (0.9 + rand() * 0.1), gy + Math.sin(a) * h * (0.85 + rand() * 0.15)]);
  }
  pts.push([x + w * 0.46, gy + 6], [x - w * 0.46, gy + 6]);
  return g(P(blob(pts), col), "paperE") + P(blob([[x - w * 0.3, gy - h * 0.6], [x, gy - h * 0.82], [x + w * 0.2, gy - h * 0.7], [x - w * 0.1, gy - h * 0.5]]), light, ' opacity="0.7"') + rect(x - w * 0.4, gy - h * 0.12, w * 0.8, h * 0.12, deep, ' opacity="0.5"');
}
/** Nệm rêu xanh (cụm ê-líp chồng). */
export function mossCushion(x, gy, w, h, sd = 5) {
  const rand = rng(sd);
  let s = g(ell(x, gy - h * 0.45, w / 2, h * 0.55, M.mossDeep), "paperE");
  let t = "";
  for (let i = 0; i < 16; i++) t += circ(x + (rand() - 0.5) * w * 0.85, gy - h * 0.45 - (rand() - 0.3) * h * 0.6, w * (0.07 + rand() * 0.06), i % 3 ? M.moss : M.mossLight);
  return s + g(t, "paperCut");
}
/** Lá đơn (dạng lá chung): (x,y) gốc, dài L, rộng w, góc deg. */
export function leaf(x, y, L, w, deg, col = D.leaf.a, { vein = true, holes = 0, edge = null } = {}) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
  const T = (u, v) => [x + c * u - sn * v, y + sn * u + c * v];
  let s = g(P(blob([T(0, 0), T(L * 0.25, -w * 0.48), T(L * 0.65, -w * 0.42), T(L, 0), T(L * 0.65, w * 0.42), T(L * 0.25, w * 0.48)]), col), "paperE");
  if (vein) s += rib([T(0, 0), T(L * 0.5, 0), T(L * 0.92, 0)], w * 0.06, w * 0.02, mix(col, "#FFFFFF", 0.35), 4);
  for (let i = 0; i < holes; i++) { const [hx, hy] = T(L * (0.3 + i * 0.2), (i % 2 ? 1 : -1) * w * 0.18); s += circ(hx, hy, w * 0.08, edge ?? V.cream); }
  return s;
}
/** Cụm vài tinh thể muối khối vuông trắng. */
export function saltCrystals(x, gy, s = 1, n = 5) {
  const rand = rng(7);
  let o = "";
  for (let i = 0; i < n; i++) {
    const w = (40 + rand() * 30) * s, cx = x + (i - (n - 1) / 2) * 60 * s + (rand() - 0.5) * 20 * s, cy = gy - w / 2 - (i % 2) * 10 * s;
    o += g(rect(cx - w / 2, cy - w / 2, w, w, M.saltDeep, ` rx="${r2(4 * s)}" transform="rotate(${r2((rand() - 0.5) * 30)} ${r2(cx)} ${r2(cy)})"`) + rect(cx - w * 0.4, cy - w * 0.42, w * 0.7, w * 0.62, M.salt, ` rx="${r2(3 * s)}" transform="rotate(${r2((rand() - 0.5) * 30)} ${r2(cx)} ${r2(cy)})"`), "paperE");
  }
  return o;
}
/** Cốc thuỷ tinh trơn đựng sữa chua; bình sữa. */
export function yoghurtGlass(x, gy, h) {
  const w = h * 0.7;
  return g(P(`M${x - w / 2} ${gy - h} L${x + w / 2} ${gy - h} L${x + w * 0.42} ${gy} L${x - w * 0.42} ${gy} Z`, "#D6E4E4"), "paperE") + P(`M${x - w * 0.46} ${gy - h * 0.82} L${x + w * 0.46} ${gy - h * 0.82} L${x + w * 0.41} ${gy - 8} L${x - w * 0.41} ${gy - 8} Z`, "#FBF8EF") + ell(x, gy - h * 0.82, w * 0.46, h * 0.06, "#FFFDF7") + rect(x - w * 0.36, gy - h * 0.75, w * 0.08, h * 0.6, "#FFFFFF", ' opacity="0.6"');
}
export function milkJug(x, gy, h) {
  const w = h * 0.6;
  return g(P(`M${x - w / 2} ${gy} L${x - w * 0.42} ${gy - h * 0.7} L${x - w * 0.3} ${gy - h} L${x + w * 0.3} ${gy - h} L${x + w * 0.5} ${gy - h * 1.08} L${x + w * 0.42} ${gy - h * 0.72} L${x + w / 2} ${gy} Z`, "#F6F3EA"), "paperE") + rib([[x + w * 0.45, gy - h * 0.8], [x + w * 0.85, gy - h * 0.6], [x + w * 0.48, gy - h * 0.3]], 16, 12, "#E6E0D2", 6) + rect(x - w * 0.3, gy - h * 0.6, w * 0.1, h * 0.5, "#FFFFFF", ' opacity="0.7"');
}
/** Đá xám có vết vỏ ốc xoắn in. */
export function fossilStone(x, gy, w, h) {
  let s = stone(x, gy, w, h, { seed: 9 });
  let sp = "";
  const cx = x - w * 0.02, cy = gy - h * 0.45;
  for (let i = 0; i < 40; i++) {
    const t = i / 40, a = t * Math.PI * 4.2, r = 8 + t * h * 0.34;
    sp += circ(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, 4 + t * 8, i % 2 ? "#8A847A" : "#9A948A");
  }
  return s + g(sp, "paperCut");
}

// ---------------------------------------------------------------------------
// Ếch và thằn lằn nhìn nghiêng có thể "làm nổi" từng bộ phận (bài 7 q4, Dừng lại nghĩ, thẻ Chơi)
export const FROG = { green: { face: "#6E9E48", deep: "#4F7A34", light: "#9CC46E", belly: "#E3E3B0" }, grey: { face: "#8C8576", deep: "#6C665A", light: "#ADA698", belly: "#DCD6C4" }, brown: { face: "#9C7A52", deep: "#7A5C3A", light: "#BFA078", belly: "#E6D6B4" } };
export const LIZ = { brown: { face: "#9A7650", deep: "#765838", light: "#C2A072", belly: "#E2CFA8" }, green: { face: "#6E9E48", deep: "#4F7A34", light: "#9CC46E", belly: "#D9E2B0" } };
const halo = (inner) => g(inner, "paperFlat");
/**
 * Ếch ngồi nhìn nghiêng quay phải; (x, gy) điểm chạm đất giữa thân, s = 1 dài ~ 220.
 * hi: bộ phận làm nổi "legs" | "eyes" | "spine" (dải kem dọc lưng) | null; hop: tư thế nhảy (chân duỗi).
 */
export function frogSide(x, gy, s = 1, { col = FROG.green, dir = 1, hi = null, hop = false } = {}) {
  const dimOp = hi && hi !== "spine" ? 0.5 : 1;
  let legs = "", body = "", eyes = "";
  if (hop) {
    legs += rib([[-40, -50], [-110, -20], [-170, 10]], 34, 14, col.deep, 6) + rib([[-160, 8], [-200, 18]], 14, 8, col.deep, 4);
    legs += rib([[50, -40], [90, 0], [120, 20]], 18, 10, col.face, 6);
  } else {
    legs += ell(-52, -34, 54, 30, col.deep, ' transform="rotate(-18 -52 -34)"') + rib([[-90, -6], [-40, -2], [6, 0]], 16, 12, col.deep, 6);
    legs += rib([[46, -36], [56, -14], [62, 0]], 16, 11, col.face, 6) + rib([[50, 0], [80, 0]], 12, 8, col.face, 4);
  }
  body += P(blob([[-90, -34], [-62, -88], [10, -112], [70, -92], [104, -58], [86, -30], [30, -18], [-60, -14]]), col.face);
  body += P(blob([[-40, -30], [20, -28], [76, -40], [60, -24], [0, -18]]), col.belly);
  body += P(blob([[-60, -76], [0, -100], [40, -96], [0, -84]]), col.light, ' opacity="0.7"');
  body += rib([[70, -56], [96, -56]], 4, 2, col.deep, 3);
  eyes += circ(56, -104, 20, col.face) + circ(60, -106, 10, "#1E1B18") + circ(57, -110, 3.5, "#FBF6EA");
  let out = "";
  if (hi === "legs") out += halo(hop ? "" : ell(-46, -16, 84, 48, M.glow) + ell(64, -12, 40, 34, M.glow));
  if (hi === "eyes") out += halo(circ(56, -104, 34, M.glow));
  out += `<g opacity="${hi === "legs" ? 1 : dimOp}">${g(legs, "paperE")}</g>`;
  out += `<g opacity="${hi === "legs" || hi === "eyes" ? 0.4 : 1}">${g(body, "paperE")}</g>`;
  if (hi === "spine") out += g(rib([[-74, -66], [-20, -102], [40, -104], [70, -96]], 12, 8, "#F6EFD9", 6), "paperCut");
  out += `<g opacity="${hi === "eyes" ? 1 : hi ? 0.5 : 1}">${g(eyes, "paperE")}</g>`;
  if (hi === "scales") out = `<g opacity="0.42">${g(legs, "paperE")}${g(body, "paperE")}${g(eyes, "paperE")}</g>`;
  return at(out, x, gy, hop ? -14 : 0, s, dir < 0);
}
/** Thằn lằn nhìn nghiêng quay phải; (x, gy) điểm chạm đất giữa thân, s = 1 dài ~ 360 (cả đuôi). hi như frogSide + "scales". */
export function lizardSide(x, gy, s = 1, { col = LIZ.brown, dir = 1, hi = null } = {}) {
  let legs = "";
  for (const [lx, k] of [[-50, 1], [50, 1]]) legs += rib([[lx, -26], [lx - 14, -10], [lx - 26, 0]], 14, 9, col.deep, 4) + rib([[lx + 8, -26], [lx + 22, -10], [lx + 30, 0]], 14, 9, col.face, 4);
  const tail = [[-80, -30], [-150, -22], [-210, -8], [-250, -4]];
  let body = rib(tail, 30, 4, col.face, 8);
  body += P(blob([[-96, -32], [-60, -50], [40, -52], [90, -46], [110, -36], [80, -20], [-60, -18]]), col.face);
  body += P(blob([[96, -48], [132, -50], [158, -38], [136, -26], [100, -28]]), col.face);
  body += P(blob([[-70, -24], [40, -24], [90, -30], [40, -20], [-60, -20]]), col.belly);
  let scales = "";
  for (let i = 0; i < 12; i++) scales += ell(-80 + i * 15, -42 + (i % 2) * 6, 7, 4.5, hi === "scales" ? "#F4DFA8" : col.light);
  let eye = circ(130, -42, 9, hi === "eyes" ? "#1E1B18" : "#1E1B18") + circ(131, -44, 3, "#FBF6EA");
  let out = "";
  if (hi === "legs") out += halo(ell(-62, -12, 42, 24, M.glow) + ell(58, -12, 42, 24, M.glow));
  if (hi === "eyes") out += halo(circ(130, -42, 26, M.glow));
  if (hi === "scales") out += halo(ell(2, -40, 110, 24, M.glow));
  out += `<g opacity="${hi && hi !== "legs" && hi !== "spine" ? 0.5 : 1}">${g(legs, "paperE")}</g>`;
  out += `<g opacity="${hi === "legs" || hi === "eyes" ? 0.5 : 1}">${g(body, "paperE")}${g(scales, "paperCut")}</g>`;
  if (hi === "spine") out += g(rib([[-90, -44], [0, -50], [90, -46], [140, -48]], 10, 7, "#F6EFD9", 6), "paperCut");
  out += g(eye, "paperCut");
  return at(out, x, gy, 0, s, dir < 0);
}
