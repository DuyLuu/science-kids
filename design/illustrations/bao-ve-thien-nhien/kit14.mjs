// SK-098 (designer 1, 03/12, lượt 7): bộ mảnh giấy cắt chung và máy xuất cho Discoverer #14 "Bảo vệ thiên nhiên".
// Designer 1 vẽ bài 1–3 (bai1.mjs … bai3.mjs), designer 2 vẽ bài 4–6 và import file này. Thêm hàm mới thì thêm ở
// cuối file, không đổi chữ ký hàm đã có.
// Dùng lại (không sửa): ../he-mat-troi-va-trong-luc/scene.mjs (bộ lọc giấy nền sáng, mép giấy xé, cây tán tròn),
// ../am-thanh-quanh-ta/kit14.mjs (thỏ nâu, cây thông), ../anh-sang-bong-va-cau-vong/kit14.mjs (cú, chuột, ếch, đá,
// cành), ../cay-song-the-nao/kit15.mjs (ong, lá), ../dai-duong/sea.mjs (cá, tia nắng trong nước),
// ../song-ho-va-vong-tuan-hoan-nuoc/river.mjs (dải thuôn, đường cong trơn, mây).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperFlat / paperCut / paperDeep, nướng sẵn khi xuất JPEG).
//
// QUY ƯỚC HÌNH CHỦ ĐỀ (`_topic.md › Quy ước hình`):
// - Lưới thức ăn (bài 1 `explore_web`): mỗi sinh vật đứng trên một tấm giấy tròn sáng (foodMat); "ai ăn ai" là dải
//   giấy mảnh màu giấy sáng, hai đầu bo tròn (webLink), KHÔNG đầu nhọn, KHÔNG mũi tên. Ba tầng: cây ở dưới, con ăn
//   cây ở giữa, con săn ở trên.
// - Cảnh một chuỗi (bài 2 rừng tuyết, bài 3 rừng tảo bẹ, bài 6 ngọn đồi): mọi thẻ cùng khung, cùng góc nhìn, cùng
//   bầu trời/mặt nước; chỉ đổi số con, số cây. Vị trí cố định theo "ô mọc" (slots) gieo một lần, nên bỏ đi hay thêm
//   vào thì những gì còn lại đứng nguyên chỗ cũ (mắt bé so được giữa hai thẻ).
// - Bài 3 (mất dần) và bài 6 (quay về) là hai chiều của cùng một ý: kelpScene({ kelp }) đi từ 1 về 0,
//   hillScene(HILL_STAGES.*) đi từ đồi trọc tới rừng đầy đủ. Cùng một thang "độ dày" (0 … 1) cho cả hai.
// - Không vồ mồi, không ngậm mồi, không xác, không lửa, không người, không xẻng.
//
// Chạy (từ gốc repo):  node design/illustrations/bao-ve-thien-nhien/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/bao-ve-thien-nhien/svg/, JPEG vào content/images/own/bao-ve-thien-nhien/
//   không --repo: <tmpdir>/<label>-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { C, T, defsLight, svgOpen, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, leafyTree, hedgeRow } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { rabbit, pine } from "../am-thanh-quanh-ta/kit14.mjs";
import { frog, owl, mouse, rock, branch } from "../anh-sang-bong-va-cau-vong/kit14.mjs";
import { bee, leaf, leafShape } from "../cay-song-the-nao/kit15.mjs";
import { fish, fishSchool, sunShafts, SEA } from "../dai-duong/sea.mjs";
import { sampleCurve, taperRibbon, cloud, smoothLine, yAt } from "../song-ho-va-vong-tuan-hoan-nuoc/river.mjs";

export { C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, leafyTree, hedgeRow };
export { rabbit, pine, frog, owl, mouse, rock, branch, bee, leaf, leafShape, fish, fishSchool, sunShafts, SEA, sampleCurve, taperRibbon, cloud, smoothLine, yAt };

// Khung Discoverer (tools/content-cli/image-slots.json › discoverer): ô Học 1:1 · thẻ xếp thứ tự dọc 768×1024 (như #11–#13;
// khung order_item 1:1, lệch ×1,33 dưới ngưỡng) · hình câu hỏi, thẻ từ 4:3 · lựa chọn 2–3 thẻ 5:2 · lựa chọn 4 thẻ 4:5 ·
// thẻ Chơi giỏ, thẻ ráp arrange 1:1 · nền bảng stack/cycle 5:6.
export const SQ = { W: 1024, H: 1024 };
export const CARD = { W: 768, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const R52 = { W: 1024, H: 410 };
export const R45 = { W: 820, H: 1024 };
export const BG56 = { W: 860, H: 1032 };

/** Màu thêm: token style E hoặc màu tự nhiên dịu gần bảng (ghi pha gì). */
export const K = {
  // trời, cỏ, đất (cảnh ngày)
  sky: C.sky,
  skyPale: mix(C.sky, T.giay, 0.45),
  skyWinter: C.skyWinter,
  grass: C.grass,
  grassTop: C.grassTop,
  grassDeep: C.grassDeep,
  meadow: mix(C.grass, T.giay, 0.18), // đồng cỏ sáng để dải giấy nổi
  soil: C.soil,
  soilDeep: C.soilDeep,
  soilLight: mix(C.soil, T.giay, 0.3),
  dryGrass: "#C9B27A", // cỏ khô: vàng hoè nhạt pha giấy lõm sẫm
  dryGrassDeep: "#A89058",
  hillFar: mix(C.grassDeep, C.sky, 0.55),
  hillFarBare: mix(C.soil, C.sky, 0.5),
  leaf: C.leaf,
  leafDeep: C.leafDeep,
  leafLight: C.leafLight,
  forest: "#557A3E",
  forestDeep: "#43663A",
  bark: C.bark,
  barkDeep: C.barkDeep,
  // lưới thức ăn
  mat: T.giay, // tấm giấy tròn đỡ mỗi sinh vật
  matEdge: mix(T.giay, T.giay_lom, 0.6),
  link: T.giay, // dải giấy nối
  linkBack: mix(C.grassDeep, T.than_tre, 0.15), // lót sẫm dưới dải nối (đọc được trên cỏ)
  // cáo đỏ
  fox: "#C46A32", // cam đất: đỏ son pha vàng hoè
  foxDeep: "#94491F",
  foxLight: "#F1E6D2",
  foxDark: "#3A2A20",
  // châu chấu
  hopper: "#7FA04A",
  hopperDeep: "#5C7E36",
  hopperLight: "#A9C36E",
  // quả mọng, sồi
  berry: T.do_son,
  berryDeep: T.do_son_deep ?? "#6E2216",
  berryLight: "#C9583F",
  acorn: "#9C6A3A",
  acornCap: "#6E4D31",
  // bọ rùa, rệp, hoa
  ladybird: T.do_son,
  ladybirdDeep: "#7E2A1C",
  spot: T.than_tre,
  aphid: "#B5CF7A", // xanh lá rất nhạt
  aphidDeep: "#93B25A",
  rose: "#D98579", // nụ hồng: đỏ son pha giấy
  roseDeep: "#B9604F",
  petal: T.giay,
  petalWarm: T.vang_hoe_light,
  // chim nhỏ, bướm
  bird: "#7A5A3C",
  birdDeep: "#5A4029",
  birdBreast: "#E0A25A", // ngực cam nhạt: vàng hoè pha đỏ son
  birdBlue: T.cham,
  butterfly: T.vang_hoe,
  butterflyDeep: T.vang_hoe_deep,
  butterflyRed: "#C9583F",
  // tuyết (bài 2)
  snow: C.snow,
  snowShade: C.snowShade,
  snowDeep: "#C4BEAF",
  pineDark: "#3F5E44", // thông mùa đông: lá tre pha chàm sẫm
  pineDarkDeep: "#2F4A38",
  pineSnow: mix(C.snow, C.skyWinter, 0.15),
  // biển, tảo bẹ (bài 3)
  seaTop: mix(T.gi_dong, T.giay, 0.5),
  sea1: mix(T.gi_dong, T.giay, 0.32),
  sea2: mix(T.gi_dong, T.giay, 0.16),
  sea3: T.gi_dong,
  sea4: mix(T.gi_dong, T.cham, 0.45),
  kelp: mix(T.vang_hoe_deep, T.la_tre, 0.38), // tảo bẹ vàng nâu ô liu
  kelpDeep: mix(T.vang_hoe_deep, T.la_tre, 0.62),
  kelpLight: mix(T.vang_hoe_deep, T.vang_hoe_light, 0.45),
  kelpFloat: mix(T.vang_hoe_deep, T.vang_hoe_light, 0.65),
  urchin: "#6B3E6E", // tím: chàm pha đỏ son
  urchinDeep: "#4A2A4E",
  urchinLight: "#8E5E8C",
  reef: "#7E7470", // đá đáy biển: xám ấm ngả tím
  reefDeep: "#5F5654",
  reefLight: "#9C918A",
  sand: mix(T.vang_hoe_light, T.giay_lom_deep, 0.55),
  fishBody: mix(T.vang_hoe_light, T.giay, 0.35),
  fishDeep: mix(T.vang_hoe_deep, T.giay_lom_deep, 0.5),
};

// ---------------------------------------------------------------------------
// Tài liệu SVG: bộ lọc giấy nền sáng + paperDeep (bóng mực đen cho mảnh trong nước sẫm).
const DEEP = `<filter id="paperDeep" x="-10%" y="-10%" width="120%" height="135%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="5" stdDeviation="4.5" flood-color="#06080D" flood-opacity="0.42"/></filter>`;
export function doc(w, h, body, { seed = 5, bg = T.diep } = {}) {
  return `${svgOpen(w, h)}${defsLight(seed, DEEP)}<rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}

/** Ô mọc cố định: n điểm rải trong hộp [x0, x1] × [y0, y1], gieo một lần theo seed (thứ tự cố định). */
export function slots(n, x0, x1, y0, y1, seed = 7, minGap = 0) {
  const rand = rng(seed);
  const pts = [];
  let tries = 0;
  while (pts.length < n && tries < 4000) {
    tries++;
    const p = [x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0)];
    if (minGap && pts.some(([a, b]) => Math.hypot(a - p[0], b - p[1]) < minGap)) continue;
    pts.push(p);
  }
  return pts;
}
/** Lấy k ô đầu (độ dày 0 … 1 → số ô). */
export const take = (arr, amount) => arr.slice(0, Math.round(arr.length * Math.max(0, Math.min(1, amount))));

// ---------------------------------------------------------------------------
// Lưới thức ăn

/** Tấm giấy tròn đỡ một sinh vật: hai lớp (mép lõm + mặt sáng). */
export function foodMat(x, y, r, { color = K.mat, edge = K.matEdge } = {}) {
  return g(circ(x, y + r * 0.04, r, edge), "paperE") + g(circ(x, y, r * 0.93, color), "paperCut");
}

/**
 * Dải giấy mảnh nối hai sinh vật (A, B): cong nhẹ (bend: lệch giữa dải, tỉ lệ độ dài; dấu đổi phía), bề dày w không
 * đổi, hai đầu bo tròn, có lót sẫm mảnh bên dưới để đọc được trên nền cỏ. Không đầu nhọn.
 */
export function webLink(A, B, { w = 11, bend = 0.1, color = K.link, back = K.linkBack } = {}) {
  const [ax, ay] = A, [bx, by] = B;
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy);
  const nx = -dy / L, ny = dx / L;
  const M = [(ax + bx) / 2 + nx * L * bend, (ay + by) / 2 + ny * L * bend];
  const pts = [A, [(ax + M[0]) / 2 + nx * L * bend * 0.25, (ay + M[1]) / 2 + ny * L * bend * 0.25], M, [(bx + M[0]) / 2 + nx * L * bend * 0.25, (by + M[1]) / 2 + ny * L * bend * 0.25], B];
  const band = (ww) => P(taperRibbon(pts, ww, ww, 14), "X");
  const caps = (ww, c) => circ(ax, ay, ww / 2, c) + circ(bx, by, ww / 2, c);
  const under = band(w + 6).replace('fill="X"', `fill="${back}" opacity="0.38"`) + caps(w + 6, back).replaceAll(`fill="${back}"`, `fill="${back}" opacity="0.38"`);
  const top = band(w).replace('fill="X"', `fill="${color}"`) + caps(w, color);
  return g(under, "paperCut") + g(top, "paperFlat");
}

// ---------------------------------------------------------------------------
// Cây, cỏ

/** Khóm cỏ: lá nhọn dựng (giấy tô đặc), ba sắc lục. (x, base) gốc; h cao. dry: cỏ khô vàng. */
export function grassTuft(x, base, h, { seed = 3, n = 9, spread = 0.7, dry = false } = {}) {
  const rand = rng(seed);
  const cols = dry ? [K.dryGrassDeep, K.dryGrass, mix(K.dryGrass, T.giay, 0.3)] : [K.grassDeep, K.leaf, K.leafLight];
  const layers = ["", "", ""];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const xx = x + (t - 0.5) * h * spread + (rand() - 0.5) * h * 0.1;
    const hh = h * (0.55 + rand() * 0.45) * (1 - Math.abs(t - 0.5) * 0.6);
    const lean = (t - 0.5) * h * 0.7 + (rand() - 0.5) * h * 0.2, w = h * (0.05 + rand() * 0.03);
    const d = P(`M${r2(xx - w)} ${r2(base)} Q${r2(xx - w * 0.2 + lean * 0.35)} ${r2(base - hh * 0.55)} ${r2(xx + lean)} ${r2(base - hh)} Q${r2(xx + w * 0.5 + lean * 0.35)} ${r2(base - hh * 0.55)} ${r2(xx + w)} ${r2(base)} Z`, cols[i % 3]);
    layers[i % 3] += d;
  }
  return g(layers[0], "paperFlat") + g(layers[1], "paperFlat") + g(layers[2], "paperFlat");
}

/** Bụi quả mọng: gò lá tròn ba lớp + chùm quả đỏ son. (x, base) giữa đáy; w bề ngang. */
export function berryBush(x, base, w, { seed = 5, berries = 14 } = {}) {
  const rand = rng(seed);
  const R = w / 2;
  let back = "", mid = "", front = "";
  const puffs = [[-0.6, -0.35, 0.42], [-0.2, -0.62, 0.46], [0.25, -0.6, 0.45], [0.62, -0.32, 0.4], [0, -0.3, 0.5], [-0.75, -0.08, 0.3], [0.78, -0.08, 0.3]];
  for (const [px, py, pr] of puffs) {
    back += circ(x + px * R + R * 0.05, base + py * R + R * 0.06, pr * R * 1.04, K.leafDeep);
    mid += circ(x + px * R, base + py * R, pr * R * 0.95, K.leaf);
  }
  back += rect(x - R * 0.9, base - R * 0.2, R * 1.8, R * 0.2, K.leafDeep);
  for (const [px, py, pr] of [[-0.35, -0.7, 0.22], [0.3, -0.72, 0.2], [0.55, -0.4, 0.16]]) front += circ(x + px * R, base + py * R, pr * R, K.leafLight);
  let ber = "", berLight = "";
  const clusters = [[-0.45, -0.38], [0.1, -0.55], [0.5, -0.25], [-0.1, -0.15]];
  for (let i = 0; i < berries; i++) {
    const [cx, cy] = clusters[i % clusters.length];
    const bx = x + (cx + (rand() - 0.5) * 0.22) * R, by = base + (cy + (rand() - 0.5) * 0.18) * R, br = R * (0.07 + rand() * 0.025);
    ber += circ(bx, by, br, i % 3 ? K.berry : K.berryDeep);
    berLight += circ(bx - br * 0.3, by - br * 0.3, br * 0.32, K.berryLight);
  }
  return g(back) + g(mid, "paperFlat") + g(front, "paperFlat") + g(ber, "paperFlat") + g(berLight, "paperCut");
}

/** Cây sồi nhỏ có quả sồi: cây tán tròn của scene.mjs + vài quả sồi treo dưới tán. */
export function oakTree(x, base, h, { seed = 3, acorns = 5 } = {}) {
  let s = leafyTree(x, base, h, seed);
  const rand = rng(seed + 9);
  const cy = base - h * 0.72, R = h * 0.36;
  let a = "";
  for (let i = 0; i < acorns; i++) {
    const ax = x + (rand() - 0.5) * R * 1.5, ay = cy + R * (0.15 + rand() * 0.35), ar = h * 0.032;
    a += ell(ax, ay + ar * 0.4, ar * 0.8, ar * 1.05, K.acorn) + P(`M${r2(ax - ar)} ${r2(ay)} Q${r2(ax)} ${r2(ay - ar * 1.3)} ${r2(ax + ar)} ${r2(ay)} Z`, K.acornCap);
  }
  return s + g(a, "paperFlat");
}

/**
 * Cây non nhỏ (bài 6 đồi mới trồng): thân mảnh + vài lá. kind đổi hình lá để thấy "nhiều loại cây":
 * "round" (lá tròn), "long" (lá dài), "fan" (lá xoè), "needle" (chóp kim). (x, base) gốc; h cao.
 */
export function sapling(x, base, h, { kind = "round", seed = 4 } = {}) {
  const rand = rng(seed);
  const tw = Math.max(3, h * 0.05);
  let s = g(P(poly([[x - tw, base], [x + tw, base], [x + tw * 0.4, base - h * 0.9], [x - tw * 0.4, base - h * 0.9]]), K.bark), "paperFlat");
  if (kind === "needle") {
    let t = "";
    for (let i = 0; i < 3; i++) {
      const yb = base - h * (0.25 + i * 0.22), ww = h * (0.42 - i * 0.1);
      t += P(poly([[x - ww / 2, yb], [x + ww / 2, yb], [x, yb - h * 0.36]]), i % 2 ? K.forest : K.forestDeep);
    }
    return s + g(t, "paperFlat");
  }
  const spec = { round: [0.34, 0.2], long: [0.46, 0.11], fan: [0.3, 0.16] }[kind] ?? [0.34, 0.2];
  const n = kind === "fan" ? 7 : 5;
  let leaves = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const deg = kind === "fan" ? -160 + t * 140 : i % 2 ? -40 - rand() * 20 : -140 + rand() * 20;
    const yy = kind === "fan" ? base - h * 0.88 : base - h * (0.35 + t * 0.55);
    leaves += leaf(x, yy, deg, h * spec[0], h * spec[1], { vein: false, filter: "paperFlat", col: i % 2 ? K.leaf : K.leafLight, deep: K.leafDeep });
  }
  return s + leaves;
}

/**
 * Cây lớn nhiều kiểu (bài 6 đồi đã thành rừng): "round" tán tròn (scene.mjs), "cone" tán nhọn ba tầng,
 * "oval" tán bầu dục cao. fruit: số quả đỏ son trong tán; flowers: số hoa giấy sáng.
 */
export function bigTree(x, base, h, { kind = "round", seed = 3, fruit = 0, flowers = 0, shade = 0 } = {}) {
  const rand = rng(seed + 31);
  const tint = (c) => (shade ? mix(c, T.cham_deep, shade) : c);
  let s = "";
  let cx = x, cy, R;
  if (kind === "cone") {
    const tw = h * 0.05;
    s += g(P(poly([[x - tw, base], [x + tw, base], [x + tw * 0.5, base - h * 0.3], [x - tw * 0.5, base - h * 0.3]]), tint(K.bark)), "paperFlat");
    let t = "";
    for (let i = 0; i < 4; i++) {
      const yb = base - h * (0.18 + i * 0.2), ww = h * (0.56 - i * 0.11);
      t += P(blob([[x - ww / 2, yb], [x - ww * 0.12, yb - h * 0.3], [x, yb - h * 0.36], [x + ww * 0.12, yb - h * 0.3], [x + ww / 2, yb], [x, yb + h * 0.03]]), tint(i % 2 ? K.forest : K.forestDeep));
    }
    s += g(t);
    cy = base - h * 0.5; R = h * 0.22;
  } else if (kind === "oval") {
    const tw = h * 0.06;
    s += g(P(poly([[x - tw, base], [x + tw, base], [x + tw * 0.5, base - h * 0.55], [x - tw * 0.5, base - h * 0.55]]), tint(K.bark)), "paperFlat");
    cy = base - h * 0.62; R = h * 0.3;
    s += g(ell(x + R * 0.06, cy + R * 0.08, R * 0.78, R * 1.22, tint(K.leafDeep)));
    s += g(ell(x, cy, R * 0.72, R * 1.15, tint(mix(K.leaf, K.forest, 0.4))), "paperFlat");
    s += g(ell(x - R * 0.22, cy - R * 0.45, R * 0.3, R * 0.45, tint(K.leafLight)), "paperFlat");
  } else {
    s += leafyTree(x, base, h, seed, shade ? { leaf: tint(C.leaf), deep: tint(C.leafDeep), light: tint(C.leafLight) } : undefined);
    cy = base - h * 0.72; R = h * 0.34;
  }
  let f = "";
  for (let i = 0; i < fruit; i++) {
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * R * 0.75;
    f += circ(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.1, h * 0.026, i % 2 ? K.berry : K.berryLight);
  }
  for (let i = 0; i < flowers; i++) {
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * R * 0.8;
    const fx = cx + Math.cos(a) * rr, fy = cy + Math.sin(a) * rr * 1.1, fr = h * 0.022;
    for (let k = 0; k < 5; k++) { const [px, py] = at(fx, fy, fr, k * 72 - 90); f += circ(px, py, fr * 0.75, K.petal); }
    f += circ(fx, fy, fr * 0.55, K.petalWarm);
  }
  return s + (f ? g(f, "paperFlat") : "");
}

// ---------------------------------------------------------------------------
// Con vật

/** Cáo đỏ đứng nhìn nghiêng, mặt về dir (1 = phải). (x, y) chân chạm đất; s cỡ (1 ≈ dài 480, cao 300). Ngậm miệng. */
export function fox(x, y, s = 1, { dir = 1, sit = false } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  const leg = (lx, c, top = -100) => P(poly([pt(lx - 11, top), pt(lx + 11, top), pt(lx + 9, -4), pt(lx + 16, 0), pt(lx - 11, 0)]), c);
  if (!sit) {
    // đuôi rậm, chóp trắng
    svg += g(P(blob([pt(-80, -140), pt(-150, -128), pt(-215, -86), pt(-250, -40), pt(-232, -24), pt(-180, -50), pt(-120, -86), pt(-78, -100)]), K.fox));
    svg += g(P(blob([pt(-250, -40), pt(-238, -22), pt(-212, -36), pt(-222, -62)]), K.foxLight), "paperFlat");
    svg += g(P(blob([pt(-150, -118), pt(-205, -84), pt(-170, -84), pt(-120, -104)]), K.foxDeep, ' opacity="0.55"'), "paperCut");
    // chân xa
    svg += g(leg(-62, K.foxDark) + leg(74, K.foxDark), "paperFlat");
    // thân
    svg += g(P(blob([pt(-104, -112), pt(-70, -162), pt(20, -168), pt(92, -152), pt(112, -112), pt(84, -82), pt(-10, -80), pt(-92, -86)]), K.fox));
    svg += g(P(blob([pt(-40, -92), pt(60, -94), pt(82, -84), pt(-30, -82)]), K.foxLight, ' opacity="0.85"'), "paperCut");
    svg += g(P(blob([pt(-90, -128), pt(-60, -160), pt(10, -164), pt(-30, -140)]), K.foxDeep, ' opacity="0.5"'), "paperCut");
    // chân gần
    svg += g(leg(-86, K.foxDark, -110) + leg(96, K.foxDark, -110), "paperFlat");
    svg += g(P(blob([pt(-104, -120), pt(-60, -130), pt(-56, -96), pt(-96, -90)]), K.fox) + P(blob([pt(80, -130), pt(112, -124), pt(108, -92), pt(78, -96)]), K.fox), "paperFlat");
  } else {
    // ngồi: đuôi quấn quanh chân
    svg += g(P(blob([pt(-70, -20), pt(-150, -40), pt(-190, -10), pt(-150, 6), pt(-40, 6)]), K.fox));
    svg += g(P(blob([pt(-190, -10), pt(-160, 4), pt(-140, -10), pt(-170, -30)]), K.foxLight), "paperFlat");
    svg += g(P(blob([pt(-90, -10), pt(-100, -110), pt(-40, -190), pt(60, -200), pt(100, -130), pt(80, -40), pt(40, 0), pt(-60, 4)]), K.fox));
    svg += g(P(blob([pt(-96, -60), pt(-70, -130), pt(-20, -120), pt(0, -40), pt(-40, -4)]), K.foxDeep, ' opacity="0.55"'), "paperCut");
    svg += g(leg(56, K.foxDark, -120) + leg(84, K.foxDark, -120), "paperFlat");
  }
  // cổ, ngực trắng
  const hb = sit ? -70 : 0; // dời đầu lên khi ngồi
  svg += g(P(blob([pt(68, -150 + hb), pt(118, -204 + hb), pt(160, -198 + hb), pt(152, -122 + hb * 0.4), pt(100, -96 + hb * 0.4)]), K.fox));
  svg += g(P(blob([pt(120, -176 + hb), pt(152, -176 + hb), pt(148, -112 + hb * 0.4), pt(112, -102 + hb * 0.4)]), K.foxLight), "paperCut");
  // tai (sau: sẫm; trước: cam có lòng sẫm)
  svg += g(P(poly([pt(126, -226 + hb), pt(134, -292 + hb), pt(164, -238 + hb)]), K.foxDark), "paperFlat");
  svg += g(P(poly([pt(150, -234 + hb), pt(172, -296 + hb), pt(192, -230 + hb)]), K.fox), "paperE");
  svg += g(P(poly([pt(160, -236 + hb), pt(172, -280 + hb), pt(184, -234 + hb)]), K.foxDark, ' opacity="0.7"'), "paperCut");
  // đầu, mõm nhọn
  svg += g(P(blob([pt(118, -200 + hb), pt(140, -238 + hb), pt(186, -240 + hb), pt(232, -210 + hb), pt(252, -198 + hb), pt(214, -180 + hb), pt(160, -174 + hb)]), K.fox), "paperE");
  svg += g(P(blob([pt(168, -196 + hb), pt(212, -198 + hb), pt(250, -196 + hb), pt(210, -178 + hb), pt(166, -180 + hb)]), K.foxLight), "paperCut");
  svg += g(circ(X(250), Y(-200 + hb), 7 * s, K.foxDark) + circ(X(184), Y(-216 + hb), 6.5 * s, K.foxDark) + circ(X(185.5), Y(-218 + hb), 2.2 * s, T.giay), "paperCut");
  return svg;
}

/** Châu chấu xanh nhìn nghiêng, đầu về dir. (x, y) chân; s cỡ (1 ≈ dài 200). */
export function grasshopper(x, y, s = 1, { dir = 1 } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // chân xa
  svg += g(P(poly([pt(30, -30), pt(36, -30), pt(52, 0), pt(44, 0)]), K.hopperDeep) + P(poly([pt(54, -30), pt(60, -30), pt(76, 0), pt(68, 0)]), K.hopperDeep), "paperCut");
  // thân dài + cánh gập
  svg += g(P(blob([pt(-100, -40), pt(-60, -58), pt(40, -62), pt(78, -52), pt(80, -30), pt(30, -22), pt(-70, -26)]), K.hopper));
  svg += g(P(blob([pt(-110, -44), pt(-40, -64), pt(40, -66), pt(30, -52), pt(-60, -46)]), K.hopperDeep), "paperFlat");
  // đầu
  svg += g(P(blob([pt(70, -66), pt(100, -74), pt(116, -46), pt(104, -20), pt(78, -26)]), K.hopper), "paperE");
  svg += g(circ(X(98), Y(-56), 7 * s, T.than_tre), "paperCut");
  // râu: dải thuôn mảnh
  svg += g(P(taperRibbon([pt(96, -72), pt(110, -110), pt(132, -140), pt(160, -150)], 4 * s, 1.5 * s, 10), K.hopperDeep), "paperCut");
  // chân sau to: đùi + ống
  svg += g(P(blob([pt(-70, -36), pt(-20, -76), pt(10, -78), pt(6, -60), pt(-50, -30)]), K.hopperLight), "paperE");
  svg += g(P(poly([pt(-66, -36), pt(-58, -40), pt(-36, 0), pt(-46, 0)]), K.hopperDeep), "paperFlat");
  // chân trước gần
  svg += g(P(poly([pt(62, -30), pt(68, -30), pt(86, 0), pt(78, 0)]), K.hopper), "paperFlat");
  return svg;
}

/** Bọ rùa nhìn từ trên (hơi nghiêng): vỏ đỏ son, chấm than tre, đầu đen. open: xoè cánh (đang bay). (x, y) tâm; s (1 ≈ dài 60). */
export function ladybird(x, y, s = 1, { rot = 0, open = false } = {}) {
  const R = 26 * s;
  let inner = "";
  if (open) {
    inner += ell(-R * 0.4, -R * 0.6, R * 0.9, R * 0.42, T.giay, ' opacity="0.78" transform="rotate(-30)"');
    inner += ell(R * 0.5, -R * 0.55, R * 0.9, R * 0.42, T.giay, ' opacity="0.78" transform="rotate(30)"');
  }
  inner += circ(0, -R * 0.95, R * 0.45, T.than_tre);
  inner += circ(-R * 0.18, -R * 1.12, R * 0.12, T.giay) + circ(R * 0.18, -R * 1.12, R * 0.12, T.giay);
  if (open) {
    inner += P(`M${r2(-R * 0.15)} ${r2(-R * 0.6)} Q${r2(-R * 1.3)} ${r2(-R * 0.2)} ${r2(-R * 0.75)} ${r2(R * 0.7)} Q${r2(-R * 0.3)} ${r2(R * 0.5)} ${r2(-R * 0.15)} ${r2(-R * 0.6)} Z`, K.ladybird);
    inner += P(`M${r2(R * 0.15)} ${r2(-R * 0.6)} Q${r2(R * 1.3)} ${r2(-R * 0.2)} ${r2(R * 0.75)} ${r2(R * 0.7)} Q${r2(R * 0.3)} ${r2(R * 0.5)} ${r2(R * 0.15)} ${r2(-R * 0.6)} Z`, K.ladybird);
    inner += circ(-R * 0.55, -R * 0.05, R * 0.16, K.spot) + circ(R * 0.55, -R * 0.05, R * 0.16, K.spot) + circ(-R * 0.6, R * 0.38, R * 0.12, K.spot) + circ(R * 0.6, R * 0.38, R * 0.12, K.spot);
    inner += ell(0, 0, R * 0.32, R * 0.7, T.than_tre);
  } else {
    inner += ell(0, 0, R, R * 1.08, K.ladybird);
    inner += P(poly([[-1.2 * s, -R * 1.05], [1.2 * s, -R * 1.05], [1.2 * s, R * 1.05], [-1.2 * s, R * 1.05]]), K.ladybirdDeep);
    for (const [px, py, pr] of [[-0.45, -0.35, 0.2], [0.45, -0.35, 0.2], [-0.5, 0.3, 0.18], [0.5, 0.3, 0.18], [0, 0.72, 0.15]]) inner += circ(px * R, py * R, pr * R, K.spot);
    inner += ell(-R * 0.35, -R * 0.62, R * 0.22, R * 0.1, mix(K.ladybird, T.giay, 0.45), ' transform="rotate(-25)"');
  }
  return g(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${inner}</g>`, "paperFlat");
}

/** Chim nhỏ (chim sẻ, chim ăn quả) nhìn nghiêng. pose: "perch" (đậu) | "fly" (xoè cánh bay ngang). (x, y) chân/tâm; s (1 ≈ dài 120). */
export function songbird(x, y, s = 1, { dir = 1, pose = "perch", body = K.bird, deep = K.birdDeep, breast = K.birdBreast } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  if (pose === "fly") {
    svg += g(P(blob([pt(-6, -6), pt(-30, -50), pt(-44, -92), pt(-2, -60), pt(22, -14)]), deep), "paperFlat"); // cánh xa
    svg += g(P(poly([pt(-50, -4), pt(-92, -18), pt(-92, 12), pt(-50, 6)]), deep), "paperFlat"); // đuôi
    svg += g(P(blob([pt(-56, 0), pt(-20, -20), pt(30, -18), pt(50, 0), pt(20, 16), pt(-30, 12)]), body));
    svg += g(P(blob([pt(-20, 6), pt(20, 2), pt(36, 8), pt(10, 15), pt(-14, 12)]), breast), "paperCut");
    svg += g(circ(X(46), Y(-8), 16 * s, body), "paperE");
    svg += g(P(poly([pt(58, -12), pt(76, -6), pt(58, -2)]), T.vang_hoe_deep), "paperCut");
    svg += g(circ(X(50), Y(-12), 3.4 * s, T.than_tre), "paperCut");
    svg += g(P(blob([pt(-16, -10), pt(-44, -48), pt(-70, -104), pt(-20, -76), pt(18, -16)]), mix(body, T.giay, 0.18)), "paperE"); // cánh gần, nhọn về sau
    return svg;
  }
  svg += g(P(poly([pt(-36, -26), pt(-84, -4), pt(-76, 6), pt(-34, -14)]), deep), "paperFlat");
  svg += g(P(blob([pt(-44, -26), pt(-20, -60), pt(20, -66), pt(40, -44), pt(30, -14), pt(-10, -6)]), body));
  svg += g(P(blob([pt(4, -50), pt(34, -46), pt(30, -16), pt(4, -10), pt(-6, -30)]), breast), "paperCut");
  svg += g(P(blob([pt(-40, -30), pt(-14, -54), pt(10, -44), pt(-10, -22)]), deep), "paperFlat");
  svg += g(circ(X(34), Y(-66), 18 * s, body), "paperE");
  svg += g(P(poly([pt(48, -70), pt(68, -64), pt(48, -58)]), T.vang_hoe_deep), "paperCut");
  svg += g(circ(X(40), Y(-70), 3.6 * s, T.than_tre), "paperCut");
  svg += g(P(poly([pt(-2, -8), pt(2, -8), pt(4, 0), pt(-4, 0)]), deep) + P(poly([pt(12, -8), pt(16, -8), pt(18, 0), pt(10, 0)]), deep), "paperCut");
  return svg;
}

/** Bướm xoè cánh (nhìn thẳng từ trên). (x, y) tâm; s (1 ≈ sải 90). */
export function butterfly(x, y, s = 1, { rot = 0, col = K.butterfly, deep = K.butterflyDeep } = {}) {
  const W = 45 * s;
  let w = "";
  w += ell(-W * 0.5, -W * 0.32, W * 0.55, W * 0.42, deep, ' transform="rotate(-20)"') + ell(W * 0.5, -W * 0.32, W * 0.55, W * 0.42, deep, ' transform="rotate(20)"');
  w += ell(-W * 0.42, W * 0.34, W * 0.36, W * 0.3, col, ' transform="rotate(25)"') + ell(W * 0.42, W * 0.34, W * 0.36, W * 0.3, col, ' transform="rotate(-25)"');
  w += ell(-W * 0.48, -W * 0.3, W * 0.36, W * 0.26, col, ' transform="rotate(-20)"') + ell(W * 0.48, -W * 0.3, W * 0.36, W * 0.26, col, ' transform="rotate(20)"');
  w += circ(-W * 0.5, -W * 0.42, W * 0.1, T.giay) + circ(W * 0.5, -W * 0.42, W * 0.1, T.giay);
  w += ell(0, 0, W * 0.09, W * 0.55, T.than_tre);
  return g(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${w}</g>`, "paperFlat");
}

// ---------------------------------------------------------------------------
// Rừng tảo bẹ (bài 3; chiều "mất dần")

/** Nhím biển tím: gai tam giác toả tròn (lớp sẫm) + thân tròn + đốm sáng. (x, y) tâm; r bán kính thân. */
export function urchin(x, y, r, { seed = 3, spines = 22 } = {}) {
  const rand = rng(seed);
  let sp = "", sp2 = "";
  for (let i = 0; i < spines; i++) {
    const a = (360 / spines) * i + (rand() - 0.5) * 8;
    const L = r * (1.55 + rand() * 0.35);
    const [bx0, by0] = at(x, y, r * 0.85, a - 7), [bx1, by1] = at(x, y, r * 0.85, a + 7), [tx, ty] = at(x, y, L, a);
    const d = P(poly([[bx0, by0], [tx, ty], [bx1, by1]]), "X");
    if (i % 2) sp += d; else sp2 += d;
  }
  return g(sp2.replaceAll('"X"', `"${K.urchinDeep}"`) + sp.replaceAll('"X"', `"${K.urchin}"`), "paperDeep") + g(circ(x, y, r, K.urchin) + circ(x - r * 0.3, y - r * 0.32, r * 0.38, K.urchinLight), "paperFlat");
}

/**
 * Một cây tảo bẹ đứng: chân bám (holdfast) trên đá, thân mềm uốn lượn tới mặt nước, lá dải mọc so le có phao tròn.
 * (x, base) chân bám; top: chỗ thân dừng (mặt nước hay thấp hơn khi bị ăn); leaves 0 … 1 độ dày lá; canopy: rải lá
 * nằm ngang dưới mặt nước khi thân chạm mặt; sway: biên độ uốn.
 */
export function kelpStalk(x, base, top, { seed = 3, leaves = 1, canopy = true, sway = 26, w = 10, shade = 0 } = {}) {
  const rand = rng(seed);
  const tint = (c) => (shade ? mix(c, T.cham_deep, shade) : c);
  const H = base - top;
  const n = 6;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([x + Math.sin(t * Math.PI * 1.6 + seed) * sway * t + (rand() - 0.5) * 6, base - H * t]);
  }
  let blades = "", bladesBack = "", floats = "";
  const count = Math.round((H / 40) * leaves);
  const curve = sampleCurve(pts, { per: 10 });
  for (let i = 0; i < count; i++) {
    const t = 0.12 + (0.86 * (i + 0.5)) / Math.max(1, count);
    const p = curve[Math.min(curve.length - 1, Math.floor(t * (curve.length - 1)))];
    const side = i % 2 ? 1 : -1;
    const deg = side > 0 ? -52 - rand() * 16 : -128 + rand() * 16;
    const L = 92 + rand() * 40, ww = 20 + rand() * 6;
    const d = P(leafShape(p[0], p[1], deg, L, ww), "X");
    if (i % 3 === 0) bladesBack += d; else blades += d;
    floats += circ(p[0] + side * 5, p[1] - 3, 7.5, tint(K.kelpFloat));
  }
  let can = "";
  if (canopy) {
    const [tx, ty] = pts[n];
    for (let k = 0; k < 5; k++) {
      const deg = k % 2 ? 4 + k * 4 : 176 - k * 4;
      can += P(leafShape(tx, ty + 8, deg, 100 + rand() * 50, 18 + rand() * 5), "X");
    }
  }
  const stipe = P(taperRibbon(pts, w, w * 0.6, 12), tint(K.kelpDeep));
  const hold = P(blob([[x - 26, base + 4], [x - 16, base - 14], [x, base - 20], [x + 16, base - 14], [x + 26, base + 4]]), tint(K.kelpDeep));
  return g(hold + stipe + bladesBack.replaceAll('"X"', `"${tint(K.kelpDeep)}"`), "paperDeep") + g(blades.replaceAll('"X"', `"${tint(K.kelp)}"`) + can.replaceAll('"X"', `"${tint(K.kelp)}"`), "paperFlat") + g(floats, "paperCut");
}

/** Mẩu tảo bẹ đứt trôi lơ lửng: một dải lá ngắn có phao. */
export function kelpDrift(x, y, { deg = -20, L = 120, seed = 2 } = {}) {
  const rand = rng(seed);
  const [ex, ey] = at(x, y, L, deg);
  const pts = [[x, y], [(x + ex) / 2 + 12, (y + ey) / 2 - 8], [ex, ey]];
  let s = P(taperRibbon(pts, 6, 3, 10), K.kelpDeep);
  let b = "";
  for (let i = 0; i < 3; i++) {
    const t = 0.2 + i * 0.3;
    b += P(leafShape(x + (ex - x) * t, y + (ey - y) * t, deg + (i % 2 ? 50 : -50) + (rand() - 0.5) * 10, 52, 11), K.kelp);
  }
  return g(s, "paperDeep") + g(b, "paperFlat");
}

/** Đá đáy biển: dải đá nhiều khối + cát, từ y tới đáy khung. */
export function reefFloor(W, H, y, { seed = 9 } = {}) {
  const rand = rng(seed);
  let s = g(P(tornBand(-10, W + 10, y + 40, H + 10, 10, seed, 90), K.sand), "paperFlat");
  let back = "", mid = "", hi = "";
  for (let x = -40; x < W + 60; x += 120 + rand() * 60) {
    const w = 150 + rand() * 110, h = 60 + rand() * 50, by = y + 40 + rand() * 50;
    back += P(blob([[x - w / 2, by + 30], [x - w * 0.42, by - h * 0.6], [x - w * 0.1, by - h], [x + w * 0.3, by - h * 0.85], [x + w / 2, by - h * 0.2], [x + w / 2, by + 30]]), K.reefDeep);
    mid += P(blob([[x - w * 0.4, by + 20], [x - w * 0.36, by - h * 0.5], [x - w * 0.08, by - h * 0.88], [x + w * 0.24, by - h * 0.74], [x + w * 0.36, by - h * 0.15], [x + w * 0.3, by + 20]]), K.reef);
    hi += P(blob([[x - w * 0.24, by - h * 0.55], [x - w * 0.05, by - h * 0.78], [x + w * 0.1, by - h * 0.62], [x - w * 0.12, by - h * 0.45]]), K.reefLight);
  }
  s += g(back, "paperDeep") + g(mid, "paperFlat") + g(hi, "paperCut");
  s += g(P(tornBand(-10, W + 10, y + 110, H + 10, 8, seed + 1, 80), K.reefDeep), "paperFlat");
  return s;
}

/** Nước biển nhìn ngang: dải trời mảnh ở trên, mặt nước, bốn lớp nước xếp bậc (không gradient), tia nắng. */
export function seaWater(W, H, { surface = 92, seed = 4, rays = true } = {}) {
  let s = rect(0, 0, W, H, K.sea4);
  s += rect(0, 0, W, surface, K.skyPale);
  const bands = [K.seaTop, K.sea1, K.sea2, K.sea3];
  const span = (H - surface) / 4.2;
  bands.forEach((c, i) => {
    s += g(P(tornBand(-10, W + 10, surface + i * span, H + 10, 4 + i, seed + i, 110), c), i ? "paperCut" : "paperFlat");
  });
  s += g(P(tornBand(-10, W + 10, surface - 6, surface + 10, 5, seed + 9, 40), mix(K.seaTop, T.giay, 0.45)), "paperFlat");
  if (rays) s += sunShafts({ y0: surface + 8, rays: [[W * 0.18, H * 0.55], [W * 0.42, H * 0.62], [W * 0.7, H * 0.5]], w: W * 0.05, opacity: 0.32 });
  return s;
}

/** Cá nhỏ vàng giấy (dễ đếm trên nền nước xanh): như fish của sea.mjs, đổi màu. */
export const kfish = (x, y, s = 1, dir = 1) => fish({ x, y, s, dir, body: K.fishBody, deep: K.fishDeep });

/**
 * Cảnh rừng tảo bẹ một khung (bài 3, năm thẻ cùng cảnh). Mọi vị trí gieo cố định theo seed.
 * kelp: 0 … 1 độ dày rừng (số cây đứng tới mặt nước); stubs: số gốc tảo cụt còn lại khi kelp thấp; thin: lá thưa (0 … 1);
 * drift: số mẩu tảo đứt trôi; urchins: số nhím trên đáy; climb: số nhím bám trên gốc tảo; fish: số cá giữa rừng;
 * fishAway: vẽ đúng hai con cá bơi ra mép phải (thay cho fish).
 */
export function kelpScene({ W = 1024, H = 1024, kelp = 1, stubs = 0, thin = 1, drift = 0, urchins = 3, climb = 0, fish: nFish = 6, fishAway = false, seed = 5 } = {}) {
  const surface = 92, floorY = H - 230;
  let b = seaWater(W, H, { surface, seed });
  // tảo xa (bóng mờ phía sau) đi theo độ dày
  const farX = [60, 210, 330, 520, 640, 800, 930];
  const farN = Math.round(farX.length * kelp);
  let farS = "";
  for (let i = 0; i < farN; i++) farS += kelpStalk(farX[i], floorY + 10, surface + 40, { seed: 40 + i, leaves: 0.7 * thin, canopy: false, shade: 0.3, w: 8, sway: 18 });
  b += `<g opacity="0.55">${farS}</g>`;
  // đáy đá
  b += reefFloor(W, H, floorY, { seed: seed + 3 });
  // ô tảo gần: vị trí cố định
  const near = [[130, 0], [300, 1], [450, 2], [610, 3], [770, 4], [900, 5]];
  const order = [2, 4, 0, 3, 5, 1]; // thứ tự giữ lại khi rừng thưa dần (giữ cây giữa lâu nhất)
  const keep = new Set(order.slice(0, Math.round(order.length * kelp)));
  const stubSet = new Set(order.filter((i) => !keep.has(i)).slice(0, stubs));
  let stalks = "";
  near.forEach(([x, k], i) => {
    const base = floorY + 40 + (i % 2) * 18;
    if (keep.has(i)) stalks += kelpStalk(x, base, surface + 6, { seed: 10 + k, leaves: thin });
    else if (stubSet.has(i)) stalks += kelpStalk(x, base, base - 110 - (i % 3) * 22, { seed: 10 + k, leaves: 0.45, canopy: false, sway: 8 });
  });
  // cá
  let fishes = "";
  if (fishAway) {
    fishes += kfish(W - 130, floorY - 320, 2.4, 1) + kfish(W - 64, floorY - 230, 2.1, 1);
  } else {
    const fspots = [[240, 360], [380, 300], [560, 420], [700, 330], [840, 460], [180, 520], [480, 560], [660, 600], [320, 640], [860, 280]];
    for (let i = 0; i < Math.min(nFish, fspots.length); i++) fishes += kfish(fspots[i][0], fspots[i][1], 1.9, i % 3 ? 1 : -1);
  }
  b += stalks + g(fishes, "paperFlat");
  // mẩu tảo trôi
  const dspots = [[200, 300, -15], [620, 240, 20], [820, 380, -30], [380, 470, 10]];
  for (let i = 0; i < Math.min(drift, dspots.length); i++) b += kelpDrift(dspots[i][0], dspots[i][1], { deg: dspots[i][2], seed: 20 + i });
  // nhím trên đáy (ô cố định, thứ tự rải đều khắp đáy)
  const us = slots(30, 40, W - 40, floorY + 36, floorY + 120, seed + 17, 54);
  us.sort((p, q) => p[1] - q[1]);
  let urch = "";
  for (let i = 0; i < Math.min(urchins, us.length); i++) urch += urchin(us[i][0], us[i][1], 17 + ((i * 7) % 5), { seed: i + 3 });
  // nhím bám gốc tảo
  const climbSpots = near.filter((_, i) => keep.has(i) || stubSet.has(i)).flatMap(([x], j) => [[x + (j % 2 ? 8 : -8), floorY - 20], [x - 4, floorY - 70]]);
  for (let i = 0; i < Math.min(climb, climbSpots.length); i++) urch += urchin(climbSpots[i][0], climbSpots[i][1], 16, { seed: 50 + i });
  b += urch;
  return doc(W, H, b);
}

// ---------------------------------------------------------------------------
// Ngọn đồi (bài 6; chiều "quay về"). Cùng khung, cùng góc nhìn, cùng bầu trời ở mọi thẻ.

/** Đường sống đồi (khung 1024): đỉnh lệch phải giữa, hai sườn thoải. */
export const HILL_LINE = smoothLine([[-20, 720], [160, 610], [360, 486], [540, 440], [720, 470], [880, 560], [1044, 640]], 14);
export const hillY = (x) => yAt(HILL_LINE, x);

/** Ô cây trên đồi: hàng sau (gần sống đồi, nhỏ) và hàng trước (thấp hơn, to hơn). Thứ tự cố định. */
export const HILL_SLOTS = {
  back: [190, 300, 410, 520, 630, 740, 850].map((x) => [x, hillY(x) + 26]),
  front: [110, 250, 390, 530, 670, 810, 940].map((x) => [x, hillY(x) + 190]),
  gaps: [180, 320, 460, 600, 740, 880].map((x) => [x, hillY(x) + 120]), // chỗ cây con mới (chim thả hạt)
};
const TREE_KINDS = ["round", "cone", "oval", "round", "oval", "cone", "round"];
const SAPLING_KINDS = ["round", "needle", "long", "fan", "round", "long", "needle"];

/**
 * Cảnh ngọn đồi. Tuỳ chọn (mọi tuỳ chọn mặc định "chưa có"):
 * ground: "bare" (đất nâu, cỏ khô) | "green" (cỏ phủ); saplings: cây non nhỏ ở các ô; trees: cây lớn (0 … 1 chiều cao,
 * 1 = cao đủ); fruit, flowers: số quả, hoa mỗi cây lớn; seedlings: cây con mới mọc chen giữa (ô gaps);
 * insects: bướm, ong, sâu; perched: số chim nhỏ đậu; flyingBird: một chim bay ngang; owl, fox: thú săn quay về;
 * understory: bụi thấp giữa các gốc (rừng nhiều tầng).
 */
export function hillScene({ W = 1024, H = 1024, ground = "bare", saplings = false, trees = 0, fruit = 0, flowers = 0, seedlings = false, insects = false, perched = 0, flyingBird = false, owl: withOwl = false, fox: withFox = false, understory = false, seed = 6 } = {}) {
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(rect(0, 0, W, 260, mix(K.sky, K.skyPale, 0.4)), "paperCut");
  b += cloud({ cx: 210, cy: 170, w: 210, seed: 3 }) + cloud({ cx: 820, cy: 120, w: 170, seed: 5 });
  // đồi xa hai bên (đổi màu theo đất)
  const far = ground === "bare" ? K.hillFarBare : K.hillFar;
  b += g(P(`M-10 ${H} L-10 520 Q150 430 330 520 L330 ${H} Z`, far), "paperFlat");
  b += g(P(`M700 ${H} L700 560 Q870 440 1034 500 L1034 ${H} Z`, far), "paperFlat");
  // thân đồi
  const ridge = HILL_LINE.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L");
  const hillD = `M-20 ${H + 10} L${ridge} L1044 ${H + 10} Z`;
  b += g(P(hillD, ground === "bare" ? K.soil : K.grass));
  const lower = HILL_LINE.map(([x, y]) => `${r2(x)} ${r2(y + 150)}`).join(" L");
  b += g(P(`M-20 ${H + 10} L${lower} L1044 ${H + 10} Z`, ground === "bare" ? K.soilDeep : K.grassDeep), "paperFlat");
  if (ground === "bare") {
    // vệt đất sáng và khóm cỏ khô thưa
    const lighter = HILL_LINE.map(([x, y]) => `${r2(x)} ${r2(y + 14)}`).join(" L");
    b += g(P(`M-20 ${H + 10} L${lighter} L1044 ${H + 10} Z`, K.soilLight, ' opacity="0.35"'), "paperCut");
    for (const [x, dy, h, s2] of [[140, 60, 46, 1], [330, 80, 40, 2], [560, 40, 50, 3], [760, 90, 44, 4], [930, 70, 40, 5], [240, 230, 56, 6], [470, 220, 60, 7], [700, 250, 54, 8], [880, 260, 50, 9]]) b += grassTuft(x, hillY(x) + dy, h, { seed: s2, n: 6, dry: true });
  } else {
    for (const [x, dy, h, s2] of [[140, 60, 46, 1], [330, 80, 40, 2], [560, 40, 50, 3], [760, 90, 44, 4], [930, 70, 40, 5], [240, 240, 60, 6], [470, 230, 62, 7], [700, 260, 58, 8], [880, 270, 54, 9]]) b += grassTuft(x, hillY(x) + dy, h, { seed: s2, n: 7 });
  }
  // cây: hàng sau rồi hàng trước (hàng trước phủ lên)
  const rowDraw = (row, scale, shade) => {
    let s = "";
    HILL_SLOTS[row].forEach(([x, y], i) => {
      if (trees > 0) s += bigTree(x, y, (row === "back" ? 210 : 300) * (0.35 + 0.65 * trees) * scale, { kind: TREE_KINDS[i], seed: i + (row === "back" ? 11 : 21), fruit: Math.round(fruit * (row === "back" ? 0.6 : 1)), flowers: Math.round(flowers * (row === "back" ? 0.6 : 1)), shade });
      else if (saplings) s += sapling(x, y, (row === "back" ? 84 : 124) * scale, { kind: SAPLING_KINDS[i], seed: i + 3 });
    });
    return s;
  };
  if (understory) {
    HILL_SLOTS.gaps.forEach(([x, y], i) => { b += berryBush(x, y - 40, 120, { seed: i + 40, berries: 0 }); });
  }
  b += rowDraw("back", 1, trees > 0 ? 0.12 : 0);
  if (seedlings) HILL_SLOTS.gaps.forEach(([x, y], i) => { b += sapling(x, y, 96, { kind: SAPLING_KINDS[(i + 2) % 7], seed: i + 60 }); });
  b += rowDraw("front", 1, 0);
  // con vật
  if (insects) {
    b += butterfly(300, 520, 0.8, { rot: -12 }) + butterfly(720, 600, 0.7, { rot: 16, col: K.butterflyRed, deep: K.berryDeep }) + butterfly(540, 360, 0.6, { rot: 6 });
    b += bee(420, 600, 0.45, { rot: -8, pollen: false }) + bee(860, 500, 0.4, { rot: 10, pollen: false });
  }
  const perchSpots = [[392, hillY(390) + 190 - 300 * 0.86, -1], [672, hillY(670) + 190 - 300 * 0.9, 1], [530, hillY(520) + 26 - 210 * 0.95, 1]];
  for (let i = 0; i < Math.min(perched, perchSpots.length); i++) b += songbird(perchSpots[i][0], perchSpots[i][1], 0.55, { dir: perchSpots[i][2] });
  if (flyingBird) b += songbird(560, 300, 0.8, { pose: "fly", dir: 1 });
  if (withOwl) b += owl(250, hillY(250) + 190 - 300 * 0.6, 0.5, { dir: 1 });
  if (withFox) b += fox(800, hillY(800) + 330, 0.6, { dir: -1 });
  return doc(W, H, b);
}

/** Sáu bước của bài 6 (đồi trọc → rừng đầy đủ), cùng tham số cho designer 2 dùng thẳng. */
export const HILL_STAGES = {
  hill: { ground: "bare" },
  saplings: { ground: "green", saplings: true },
  tall: { ground: "green", trees: 1, flowers: 3, fruit: 2 },
  insects: { ground: "green", trees: 1, flowers: 5, fruit: 2, insects: true, perched: 2 },
  seeds: { ground: "green", trees: 1, fruit: 6, seedlings: true, flyingBird: true },
  hunters: { ground: "green", trees: 1, fruit: 4, flowers: 2, seedlings: true, understory: true, insects: true, perched: 2, owl: true, fox: true },
};

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]. Cạnh dài 1024, nền giấy điệp, JPEG 4:4:4.
export async function run(jobs, label = "sk098") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/bao-ve-thien-nhien/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/bao-ve-thien-nhien") : path.join(OUTBASE, "jpg");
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
