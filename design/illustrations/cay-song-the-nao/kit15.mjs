// SK-095 (designer 02/12, lượt 6): bộ mảnh giấy cắt và máy xuất chung cho bài 1–5 của Discoverer #11
// "Cây sống thế nào?" (bai1.mjs … bai5.mjs). Designer bài 6–9 dùng kit riêng; không sửa file này từ đó.
// Dùng lại mảnh của Scientist "Hệ Mặt Trời và trọng lực" bài 4 (../he-mat-troi-va-trong-luc/scene.mjs: bộ lọc giấy
// nền sáng, bàn gỗ, Mặt Trời) và Discoverer #10 (../song-ho-va-vong-tuan-hoan-nuoc/river.mjs: đường cong, dải thuôn,
// mây, màu lát cắt đất). Không sửa các file đó.
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG). Lông hút, vệt mưa, ống dẫn
// là mảnh giấy mảnh tô đặc.
// Chạy:  node design/illustrations/cay-song-the-nao/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/cay-song-the-nao/svg/, JPEG vào content/images/own/cay-song-the-nao/
//   không --repo: <tmpdir>/sk095-15-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, woodTop } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { sampleCurve, taperRibbon, cloud, RV } from "../song-ho-va-vong-tuan-hoan-nuoc/river.mjs";

export { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, woodTop, sampleCurve, taperRibbon, cloud, RV };

// Khung Discoverer (tools/content-cli/image-slots.json › discoverer): ô Học 1:1 (máy hiện dọc ~0,8–0,89, nên chủ thể
// nằm trong 80 % giữa theo chiều ngang) · thẻ xếp thứ tự dọc 0,75 (768×1024) · hình câu hỏi, thẻ từ 4:3 ·
// lựa chọn 2–3 thẻ 5:2 · thẻ Chơi, thẻ từ của câu, thẻ ráp 1:1.
export const SQ = { W: 1024, H: 1024 };
export const CARD = { W: 768, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const R52 = { W: 1024, H: 410 };

/** Màu thêm: token style E hoặc màu tự nhiên dịu gần bảng (ghi pha gì). */
export const K = {
  sky: C.sky,
  skyPale: mix(C.sky, T.giay, 0.45),
  wall: C.wall,
  wallDeep: "#D6C6A6",
  grass: C.grass,
  grassDeep: C.grassDeep,
  soil: "#8A5E3B", // nau_dat
  soilDeep: "#6F4C2C", // RV.topsoil
  soilDark: "#5A4532",
  grain: "#9A6E47", // C.soil sẫm hơn chút (hạt đất dịu, để chấm nước nổi)
  grainLight: "#A88058",
  grainDark: "#6E4F33",
  root: "#F3EAD3", // giấy ngả lõm: rễ trắng ngà
  rootShade: "#DCCFB0",
  water: T.gi_dong,
  waterLight: mix(T.gi_dong, T.giay, 0.35),
  halo: T.giay,
  rain: T.cham,
  stem: "#6F9A45", // C.leaf
  stemDeep: "#4F7A38",
  leaf: C.leaf,
  leafDeep: C.leafDeep,
  leafLight: C.leafLight,
  leafPale: "#B7C98A", // xanh nhợt (cây thiếu sáng vừa)
  leafPaleDeep: "#98AE6A",
  etiol: "#E2D08A", // vàng nhợt (cây trong tối): vàng hoè nhạt pha giấy
  etiolDeep: "#C9B46A",
  pot: "#B5653F", // chậu đất nung trơn: đỏ son pha vàng hoè, dịu
  potDeep: "#934E2F",
  potRim: "#C47650",
  box: "#9C7A55", // hộp giấy bìa
  boxDeep: "#7E5F40",
  boxInside: "#3A3029", // lòng hộp tối: than tre pha nâu
  glass: T.giay,
  blueWater: mix(T.cham, T.giay, 0.3),
  blueWaterDeep: mix(T.cham, T.giay, 0.1),
  bluePetal: mix(T.cham, T.giay, 0.5),
  bluePetalDeep: mix(T.cham, T.giay, 0.42),
  redWater: mix(T.do_son, T.giay, 0.12),
  redWaterDeep: T.do_son,
  celery: "#B9CF8A",
  celeryDeep: "#8FAE5E",
  celeryCore: "#DCE6BE",
  petal: T.giay,
  petalShade: "#E9DFCB",
  petalPink: "#F2D4CC", // hồng phớt hoa táo: đỏ son rất nhạt
  petalPinkDeep: "#E3B2A6",
  bark: C.bark,
  barkDeep: C.barkDeep,
  sun: T.vang_hoe,
  sunLight: T.vang_hoe_light,
  beam: "#F7E6A6",
  sugar: T.giay,
  bee: "#6E4D31", // mình ong nâu (C.bark)
  beeBand: T.vang_hoe,
  beeHead: T.than_tre,
  wing: T.giay,
  pollen: T.vang_hoe_light,
  pollenDeep: T.vang_hoe,
  apple: T.do_son,
  appleDeep: "#6E2216",
  appleLight: "#C8644D",
  appleFlesh: "#F4EBD2",
  seed: "#5A3A22",
  fruitlet: "#9DBA6E",
};

let clipN = 0;
export const uid = (p) => `${p}${++clipN}`;

// ---------------------------------------------------------------------------
// Giọt nước gỉ đồng: chấm tròn có viền giấy sáng (lớp dưới) và đốm sáng nhỏ; quầng giấy trong mờ khi nhấn mạnh.
export function waterDot(x, y, r, { rim = true } = {}) {
  let s = "";
  if (rim) s += circ(x, y, r * 1.32, K.halo);
  s += circ(x, y, r, K.water) + circ(x - r * 0.32, y - r * 0.34, r * 0.28, K.waterLight);
  return s;
}
export function waterDots(pts, r, { halo = true, filter = "paperFlat" } = {}) {
  let h = "";
  if (halo) for (const [x, y] of pts) h += circ(x, y, r * 2.1, K.halo, ' opacity="0.55"');
  let d = "";
  for (const [x, y] of pts) d += waterDot(x, y, r);
  return (h ? g(h, "paperCut") : "") + g(d, filter);
}

/** Vệt mưa: mảnh giấy thuôn nghiêng (không nét). */
export function rainStreaks({ x0, x1, y0, y1, n = 14, len = 46, w = 6, slant = 0.22, seed = 5, color = K.rain }) {
  const rand = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0 - len);
    const L = len * (0.75 + rand() * 0.5);
    const dx = -slant * L;
    d += P(poly([[x, y], [x + w * 0.5, y + w * 0.2], [x + dx + w * 0.25, y + L], [x + dx - w * 0.15, y + L - w * 0.3]]), color);
  }
  return g(d, "paperFlat");
}

// ---------------------------------------------------------------------------
// Lát cắt đất nhìn ngang: trời trên mép G, dải cỏ mảnh, đất nâu có hạt đất tròn hai ba sắc.
// avoid(x, y) → true thì không đặt hạt ở đó (chừa chỗ cho rễ).
export function soilSection(W, H, G, { seed = 11, grainR = 15, sky = K.sky, avoid = () => false, grass = true } = {}) {
  let s = rect(0, 0, W, H, sky);
  if (grass) s += g(P(tornBand(-10, W + 10, G - 12, H + 10, 3, seed, 40), K.grass), "paperFlat");
  s += g(P(tornBand(-10, W + 10, G, H + 10, 4, seed + 1, 70), K.soil));
  s += g(P(tornBand(-10, W + 10, G + (H - G) * 0.62, H + 10, 6, seed + 2, 90), K.soilDeep), "paperFlat");
  const rand = rng(seed + 7);
  let back = "", front = "";
  const step = grainR * 2.5;
  for (let y = G + grainR * 1.2; y < H + grainR; y += step * 0.82) {
    for (let x = -grainR + ((y / step) % 2) * step * 0.5; x < W + grainR; x += step) {
      const gx = x + (rand() - 0.5) * step * 0.55, gy = y + (rand() - 0.5) * step * 0.45;
      if (avoid(gx, gy)) continue;
      const r = grainR * (0.55 + rand() * 0.6);
      const deep = gy > G + (H - G) * 0.62;
      const pts = [];
      for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const rr = r * (0.8 + rand() * 0.35); pts.push([gx + Math.cos(a) * rr, gy + Math.sin(a) * rr * 0.82]); }
      const col = rand() < 0.5 ? (deep ? K.grainDark : K.grain) : deep ? K.soilDark : K.grainLight;
      if (rand() < 0.5) back += P(blob(pts), col); else front += P(blob(pts), col);
    }
  }
  return s + g(back, "paperCut") + g(front, "paperFlat");
}

/** Lá mầm / lá đơn hình giọt: gốc ở (x, y), hướng deg, dài L, rộng w; hai lớp (sẫm lệch dưới + mặt). */
export function leafShape(x, y, deg, L, w) {
  const tip = at(x, y, L, deg);
  const m1 = at(x, y, L * 0.5, deg - 90 * (w / L) * 1.1);
  const a = (deg * Math.PI) / 180, nx = -Math.sin(a), ny = Math.cos(a);
  const mx = x + Math.cos(a) * L * 0.45, my = y + Math.sin(a) * L * 0.45;
  return `M${r2(x)} ${r2(y)} Q${r2(mx + nx * w)} ${r2(my + ny * w)} ${r2(tip[0])} ${r2(tip[1])} Q${r2(mx - nx * w)} ${r2(my - ny * w)} ${r2(x)} ${r2(y)} Z`;
}
export function leaf(x, y, deg, L, w, { col = K.leaf, deep = K.leafDeep, vein = true, filter = "paperE" } = {}) {
  let s = g(P(leafShape(x + 2, y + 3, deg, L, w), deep), "paperCut");
  s += g(P(leafShape(x, y, deg, L * 0.97, w * 0.92), col), filter);
  if (vein) {
    const tip = at(x, y, L * 0.82, deg), a = (deg * Math.PI) / 180, nx = -Math.sin(a) * 1.6, ny = Math.cos(a) * 1.6;
    s += g(P(poly([[x + nx, y + ny], [tip[0], tip[1]], [x - nx, y - ny]]), mix(col, T.giay, 0.35)), "paperCut");
  }
  return s;
}

/**
 * Cây con có rễ cái trong đất (lát cắt). (x, G) gốc trên mặt đất; s = cỡ (1 ≈ thẻ 768).
 * Trả về { above, root, hairs, rootPts } để chèn chấm nước giữa các lớp.
 */
export function seedling(x, G, s = 1, { rootLen = 420, seed = 3, rootOpacity = 1, hairZone = [0.55, 0.97], hairLen = 30, hairN = 44, stemH = 150, rootW = 26 } = {}) {
  const rand = rng(seed);
  // phần trên mặt đất: thân + hai lá mầm + một lá thật nhỏ
  const sh = stemH * s;
  const stem = P(poly([[x - 7 * s, G + 4], [x + 7 * s, G + 4], [x + 5 * s, G - sh], [x - 5 * s, G - sh]]), K.stem);
  let above = g(stem, "paperFlat");
  above += leaf(x - 3 * s, G - sh + 6 * s, 200, 120 * s, 44 * s);
  above += leaf(x + 3 * s, G - sh + 6 * s, -20, 120 * s, 44 * s);
  above += leaf(x, G - sh + 2 * s, -88, 58 * s, 20 * s, { col: K.leafLight, deep: K.leafDeep });
  // rễ cái hơi lượn + vài rễ con ngắn
  const L = rootLen * s;
  const pts = [[x, G - 4], [x + 6 * s, G + L * 0.25], [x - 8 * s, G + L * 0.55], [x + 4 * s, G + L * 0.8], [x - 2 * s, G + L]];
  const op = rootOpacity < 1 ? ` opacity="${rootOpacity}"` : "";
  let root = g(P(taperRibbon(pts, rootW * s, 6 * s), K.rootShade, op), "paperCut");
  root += g(P(taperRibbon(pts.map(([a, b]) => [a - 2 * s, b]), (rootW - 5) * s, 4 * s), K.root, op), "paperFlat");
  const curve = sampleCurve(pts, { per: 20 });
  let side = "";
  for (const t of [0.18, 0.3, 0.42]) {
    const p = curve[Math.floor(t * (curve.length - 1))];
    for (const dir of [-1, 1]) {
      const len = (70 + rand() * 50) * s;
      const ang = dir < 0 ? 140 + rand() * 20 : 20 + rand() * 20;
      const e = at(p[0], p[1], len, ang), m = at(p[0], p[1], len * 0.5, ang + dir * -8);
      side += P(taperRibbon([[p[0], p[1]], m, e], 8 * s, 2 * s, 8), K.root);
    }
  }
  root = g(side, "paperFlat") + root;
  // lông hút: mảnh giấy rất mảnh quanh đoạn gần đầu rễ
  let hairs = "";
  const i0 = Math.floor(hairZone[0] * (curve.length - 1)), i1 = Math.floor(hairZone[1] * (curve.length - 1));
  for (let k = 0; k < hairN; k++) {
    const i = i0 + Math.floor(rand() * (i1 - i0));
    const [px, py] = curve[i], [qx, qy] = curve[Math.min(i + 1, curve.length - 1)];
    const tx = qx - px, ty = qy - py, tl = Math.hypot(tx, ty) || 1;
    const nx = -ty / tl, ny = tx / tl;
    const dir = k % 2 ? 1 : -1;
    const frac = 1 - (i - i0) / Math.max(1, i1 - i0) * 0.55; // ngắn dần về phía đầu rễ
    const len = hairLen * s * (0.55 + rand() * 0.6) * frac;
    const w0 = 3.6 * s;
    const wid = 10 * s * (1 - ((i - i0) / Math.max(1, i1 - i0)) * 0.6);
    const bx = px + nx * dir * wid * 0.8, by = py + ny * dir * wid * 0.8;
    const ex = bx + nx * dir * len + (tx / tl) * (rand() - 0.6) * len * 0.5, ey = by + ny * dir * len + (ty / tl) * (rand() - 0.6) * len * 0.5;
    hairs += P(poly([[bx - (tx / tl) * w0, by - (ty / tl) * w0], [bx + (tx / tl) * w0, by + (ty / tl) * w0], [ex, ey]]), K.root, op);
  }
  hairs = g(hairs, "paperCut");
  return { above, root, hairs, curve };
}

// ---------------------------------------------------------------------------
// Bàn gỗ, tường, cửa sổ, chậu, hộp tối, cây đậu

/** Phòng: tường giấy sáng phía trên, mặt bàn gỗ từ y = top. */
export function tableRoom(W, H, top, { wall = K.wall, seed = 9 } = {}) {
  let s = rect(0, 0, W, H, wall);
  s += g(woodTop(W, H - top, { seed }).replace(/^/, ""), "paperFlat", ` transform="translate(0 ${r2(top)})"`);
  s += g(rect(0, top - 10, W, 14, C.woodDeep), "paperFlat");
  return s;
}

/** Cửa sổ trên tường: khung giấy kem, kính trời xanh, song chàm dịu. */
export function windowPane(x, y, w, h) {
  let s = g(rect(x - 14, y - 14, w + 28, h + 28, T.giay), "paperE");
  s += g(rect(x, y, w, h, K.skyPale), "paperCut");
  s += g(rect(x + w / 2 - 6, y, 12, h, T.giay) + rect(x, y + h / 2 - 6, w, 12, T.giay), "paperFlat");
  return s;
}

/** Vệt nắng xiên từ cửa sổ xuống: dải giấy vàng nhạt trong mờ (không đầu mũi tên). */
export function lightShaft(pts, opacity = 0.5) {
  return g(P(poly(pts), K.beam, ` opacity="${opacity}"`), "paperCut");
}

/** Chậu trơn hình thang có vành, đất nâu trên miệng. (x, base) đáy giữa; w = bề ngang miệng. Trả về { pot, soilY }. */
export function pot(x, base, w) {
  const h = w * 0.82, bw = w * 0.68, rimH = w * 0.18;
  let s = g(P(poly([[x - bw / 2, base], [x + bw / 2, base], [x + w * 0.46, base - h + rimH], [x - w * 0.46, base - h + rimH]]), K.pot));
  s += g(P(poly([[x + bw * 0.12, base], [x + bw / 2, base], [x + w * 0.46, base - h + rimH], [x + w * 0.2, base - h + rimH]]), K.potDeep, ' opacity="0.55"'), "paperCut");
  s += g(rect(x - w / 2, base - h, w, rimH, K.potRim, ` rx="${r2(rimH * 0.25)}"`));
  s += g(ell(x, base - h + 4, w * 0.44, rimH * 0.32, K.soilDeep), "paperCut");
  return { pot: s, soilY: base - h + 2 };
}

/**
 * Cây đậu trong chậu. kind: "seed" (cây con ba lá, giống nhau) | "sun" (xanh đậm, thân chắc, lá to, nhiều) |
 * "window" (xanh vừa) | "dim" (xanh nhạt, thân dài ngả một bên, lá nhỏ) | "dark" (vàng nhợt, cao gầy ngả, lá nhỏ xíu).
 * (x, y) gốc trên mặt đất; s = cỡ.
 */
export function beanPlant(x, y, s = 1, kind = "seed", seed = 4) {
  const cfg = {
    seed: { h: 150, lean: 0, sw: 9, col: K.leaf, deep: K.leafDeep, stem: K.stem, leaves: [[0.62, 205, 80, 34], [0.62, -25, 80, 34], [1, -90, 70, 30]] },
    window: { h: 230, lean: 4, sw: 9, col: K.leaf, deep: K.leafDeep, stem: K.stem, leaves: [[0.4, 200, 88, 36], [0.55, -20, 92, 38], [0.75, 205, 84, 34], [0.9, -25, 80, 32], [1, -88, 66, 28]] },
    sun: { h: 245, lean: 0, sw: 14, col: K.leafDeep, deep: "#3C6430", stem: K.stemDeep, leaves: [[0.28, 195, 118, 50], [0.38, -15, 122, 52], [0.55, 200, 120, 50], [0.66, -22, 118, 50], [0.82, 210, 104, 44], [0.9, -30, 104, 44], [1, -92, 90, 40]] },
    dim: { h: 300, lean: 46, sw: 7, col: K.leafPale, deep: K.leafPaleDeep, stem: K.leafPaleDeep, leaves: [[0.5, 200, 56, 22], [0.7, -20, 58, 22], [0.88, 205, 52, 20], [1, -60, 48, 18]] },
    dark: { h: 370, lean: 70, sw: 6, col: K.etiol, deep: K.etiolDeep, stem: K.etiolDeep, leaves: [[0.85, 215, 30, 12], [0.93, -15, 30, 12], [1, -50, 24, 10]] },
  }[kind];
  const h = cfg.h * s, lean = cfg.lean * s;
  const pts = [[x, y + 4], [x + lean * 0.1, y - h * 0.35], [x + lean * 0.45, y - h * 0.7], [x + lean, y - h]];
  let out = g(P(taperRibbon(pts, cfg.sw * s, cfg.sw * 0.6 * s), cfg.stem), "paperFlat");
  const curve = sampleCurve(pts, { per: 16 });
  let lv = "";
  for (const [t, deg, L, w] of cfg.leaves) {
    const p = curve[Math.min(curve.length - 1, Math.floor(t * (curve.length - 1)))];
    lv += leaf(p[0], p[1], deg + (kind === "dark" || kind === "dim" ? 12 : 0), L * s, w * s, { col: cfg.col, deep: cfg.deep });
  }
  return out + lv;
}

/** Hộp giấy bìa tối mở mặt trước: (x, base) đáy giữa, w × h. Trả về { back, front } (cây đặt giữa hai lớp). */
export function darkBox(x, base, w, h) {
  const d = w * 0.16; // chiều sâu nhìn chéo
  let back = g(P(poly([[x - w / 2, base], [x + w / 2, base], [x + w / 2, base - h], [x - w / 2, base - h]]), K.boxInside), "paperE");
  back += g(P(poly([[x - w / 2, base - h], [x + w / 2, base - h], [x + w / 2 - d, base - h + d * 0.6], [x - w / 2 + d, base - h + d * 0.6]]), mix(K.boxInside, T.than_tre, 0.4)), "paperCut");
  // hai thành bên + nắp trên (mép trước), để lộ lòng hộp
  let front = g(P(poly([[x - w / 2 - 6, base], [x - w / 2 + d * 0.55, base], [x - w / 2 + d * 0.55, base - h + d * 0.5], [x - w / 2 - 6, base - h - 6]]), K.box));
  front += g(P(poly([[x + w / 2 + 6, base], [x + w / 2 - d * 0.55, base], [x + w / 2 - d * 0.55, base - h + d * 0.5], [x + w / 2 + 6, base - h - 6]]), K.boxDeep));
  front += g(P(poly([[x - w / 2 - 6, base - h - 6], [x + w / 2 + 6, base - h - 6], [x + w / 2 - d * 0.55, base - h + d * 0.5], [x - w / 2 + d * 0.55, base - h + d * 0.5]]), mix(K.box, T.giay, 0.15)));
  // nắp trên mở, ngả ra sau
  back = g(P(poly([[x - w / 2 - 6, base - h - 6], [x + w / 2 + 6, base - h - 6], [x + w / 2 - 10, base - h - d * 1.3], [x - w / 2 + 10, base - h - d * 1.3]]), K.boxDeep), "paperFlat") + back;
  return { back, front };
}

/** Giọt nước chàm (tưới) trên mặt đất chậu. */
export function blueDrop(x, y, s) {
  const tx = x, ty = y - s * 1.7;
  return P(`M${r2(tx)} ${r2(ty)} C${r2(x + s * 0.6)} ${r2(y - s * 0.6)} ${r2(x + s * 0.7)} ${r2(y + s * 0.5)} ${r2(x)} ${r2(y + s * 0.6)} C${r2(x - s * 0.7)} ${r2(y + s * 0.5)} ${r2(x - s * 0.6)} ${r2(y - s * 0.6)} ${r2(tx)} ${r2(ty)} Z`, T.cham);
}

// ---------------------------------------------------------------------------
// Cốc thuỷ tinh trơn: thân giấy trong mờ, nước bên trong. (x, base) đáy giữa, w × h, level = phần nước (0–1).
export function glassCup(x, base, w, h, level, water, waterDeep) {
  const bw = w * 0.86;
  const body = poly([[x - bw / 2, base], [x + bw / 2, base], [x + w / 2, base - h], [x - w / 2, base - h]]);
  const wl = base - h * level;
  const k = (yy) => bw / 2 + ((w - bw) / 2) * ((base - yy) / h);
  const wat = poly([[x - bw / 2 + 6, base - 6], [x + bw / 2 - 6, base - 6], [x + k(wl) - 6, wl], [x - k(wl) + 6, wl]]);
  return {
    back: g(P(body, T.giay, ' opacity="0.5"'), "paperE"),
    water: g(P(wat, water, ' opacity="0.92"'), "paperCut") + g(ell(x, wl, k(wl) - 6, 7, waterDeep, ' opacity="0.6"'), "paperCut"),
    front: g(P(poly([[x - bw / 2 + 10, base - 14], [x - bw / 2 + 24, base - 14], [x - w / 2 + 26, base - h + 18], [x - w / 2 + 12, base - h + 18]]), T.giay, ' opacity="0.55"'), "paperCut") + g(rect(x - w / 2 - 4, base - h - 4, w + 8, 10, T.giay, ' opacity="0.7" rx="4"'), "paperCut"),
    waterTop: wl,
  };
}

/** Bông hoa kiểu cẩm chướng nhìn nghiêng: chùm cánh răng cưa. tint: { edge, all } màu nhuộm. */
export function carnation(x, y, r, { edge = null, all = null, seed = 6 } = {}) {
  const rand = rng(seed);
  const base = all ?? K.petal, shade = all ? mix(all, T.cham, 0.15) : K.petalShade;
  const ruffle = (cx, cy, rr, n, col) => {
    const pts = [];
    for (let k = 0; k < n; k++) { const a = Math.PI + (k / (n - 1)) * Math.PI; const rr2 = rr * (k % 2 ? 0.86 : 1.04 + rand() * 0.06); pts.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2 * 0.9]); }
    pts.push([cx + rr * 0.5, cy + rr * 0.42], [cx - rr * 0.5, cy + rr * 0.42]);
    return P(blob(pts), col);
  };
  let s = "";
  // đài hoa xanh
  s += g(P(poly([[x - r * 0.32, y + r * 0.2], [x + r * 0.32, y + r * 0.2], [x + r * 0.16, y + r * 0.85], [x - r * 0.16, y + r * 0.85]]), K.stem), "paperFlat");
  const layers = [[0, -0.05, 1, 15], [-0.25, -0.2, 0.7, 11], [0.27, -0.18, 0.7, 11], [0, -0.38, 0.62, 11]];
  for (const [dx, dy, k, n] of layers) {
    const cx = x + dx * r, cy = y + dy * r, rr = r * k;
    if (edge) s += g(ruffle(cx, cy, rr, n, edge), "paperFlat") + g(ruffle(cx, cy + rr * 0.06, rr * 0.8, n, base), "paperCut");
    else s += g(ruffle(cx, cy, rr, n, shade), "paperFlat") + g(ruffle(cx - rr * 0.03, cy - rr * 0.03, rr * 0.94, n, base), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Cành táo, hoa táo, ong, quả

/** Hoa táo năm cánh nhìn thẳng: cánh trắng hồng, nhị vàng. state: "open" | "dusted" (giữa có chấm phấn vàng hơn) */
export function appleFlower(x, y, r, { rot = 0, dusted = false } = {}) {
  let back = "", front = "";
  for (let k = 0; k < 5; k++) {
    const a = rot + k * 72 - 90;
    const [px, py] = at(x, y, r * 0.55, a);
    back += P(leafShape(x, y, a, r * 1.08, r * 0.58), K.petalPinkDeep);
    front += P(leafShape(x, y, a, r * 1.0, r * 0.52), k % 2 ? K.petal : K.petalPink);
  }
  let mid = circ(x, y, r * 0.26, K.fruitlet);
  for (let k = 0; k < 10; k++) { const [px, py] = at(x, y, r * 0.3, k * 36 + rot); mid += circ(px, py, r * 0.07, dusted ? K.pollenDeep : K.pollen); }
  if (dusted) for (let k = 0; k < 6; k++) { const [px, py] = at(x, y, r * 0.13, k * 60 + 15); mid += circ(px, py, r * 0.06, K.pollenDeep); }
  return g(back, "paperE") + g(front, "paperFlat") + g(mid, "paperFlat");
}

/** Ong giấy cắt nhìn nghiêng trên: mình nâu có dải vàng hoè, đầu than tre, cánh giấy trong mờ, chấm phấn vàng. */
export function bee(x, y, s, { rot = -10, pollen = true, seed = 12 } = {}) {
  const rand = rng(seed);
  let body = ell(0, 0, 46 * s, 30 * s, K.bee);
  let bands = "";
  for (const bx of [-14, 6]) bands += P(`M${r2((bx - 6) * s)} ${r2(-29 * s)} L${r2((bx + 6) * s)} ${r2(-29 * s)} L${r2((bx + 8) * s)} ${r2(29 * s)} L${r2((bx - 4) * s)} ${r2(29 * s)} Z`, K.beeBand);
  const head = circ(44 * s, -4 * s, 20 * s, K.beeHead);
  const wings = ell(-6 * s, -40 * s, 34 * s, 18 * s, K.wing, ' opacity="0.78" transform="rotate(-25)"') + ell(14 * s, -38 * s, 28 * s, 15 * s, K.wing, ' opacity="0.7" transform="rotate(10)"');
  let legs = "";
  for (const lx of [-10, 8, 24]) legs += P(poly([[lx * s, 22 * s], [(lx + 5) * s, 22 * s], [(lx - 2) * s, 44 * s], [(lx - 6) * s, 44 * s]]), K.beeHead);
  let dots = "";
  if (pollen) for (let k = 0; k < 16; k++) { const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()); dots += circ(Math.cos(a) * rr * 38 * s - 4 * s, Math.sin(a) * rr * 22 * s, (3.4 + rand() * 2.2) * s, K.pollen); }
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${rot})"`;
  return `<g${tf}>${g(legs, "paperCut")}${g(body + bands + head, "paperE")}${g(dots, "paperCut")}${g(wings, "paperFlat")}</g>`;
}

/** Quả táo nhìn nghiêng: hai lớp + đốm sáng + cuống. */
export function apple(x, y, r) {
  const shape = (cx, cy, rr) => `M${r2(cx)} ${r2(cy - rr * 0.72)} C${r2(cx + rr * 0.5)} ${r2(cy - rr * 1.05)} ${r2(cx + rr * 1.1)} ${r2(cy - rr * 0.7)} ${r2(cx + rr)} ${r2(cy + rr * 0.05)} C${r2(cx + rr * 0.92)} ${r2(cy + rr * 0.8)} ${r2(cx + rr * 0.3)} ${r2(cy + rr * 1.02)} ${r2(cx)} ${r2(cy + rr * 0.88)} C${r2(cx - rr * 0.3)} ${r2(cy + rr * 1.02)} ${r2(cx - rr * 0.92)} ${r2(cy + rr * 0.8)} ${r2(cx - rr)} ${r2(cy + rr * 0.05)} C${r2(cx - rr * 1.1)} ${r2(cy - rr * 0.7)} ${r2(cx - rr * 0.5)} ${r2(cy - rr * 1.05)} ${r2(cx)} ${r2(cy - rr * 0.72)} Z`;
  let s = g(P(shape(x + 3, y + 4, r), K.appleDeep), "paperE");
  s += g(P(shape(x, y, r * 0.96), K.apple), "paperFlat");
  s += g(ell(x - r * 0.42, y - r * 0.25, r * 0.16, r * 0.26, K.appleLight, ' transform="rotate(20 ' + r2(x - r * 0.42) + " " + r2(y - r * 0.25) + ')"'), "paperCut");
  return s;
}

/** Nửa quả táo bổ dọc nằm: thịt kem, vỏ đỏ, lõi có năm hạt nâu. */
export function halfApple(x, y, r) {
  let s = g(ell(x, y, r * 1.02, r * 0.94, K.apple), "paperE");
  s += g(ell(x, y, r * 0.92, r * 0.84, K.appleFlesh), "paperFlat");
  // lõi hình sao mờ
  let core = "";
  for (let k = 0; k < 5; k++) core += P(leafShape(x, y, k * 72 - 90, r * 0.42, r * 0.15), mix(K.appleFlesh, K.celeryDeep, 0.25));
  s += g(core, "paperCut");
  let seeds = "";
  for (let k = 0; k < 5; k++) { const [px, py] = at(x, y, r * 0.26, k * 72 - 90); seeds += P(leafShape(px - Math.cos(((k * 72 - 90) * Math.PI) / 180) * r * 0.12, py - Math.sin(((k * 72 - 90) * Math.PI) / 180) * r * 0.12, k * 72 - 90, r * 0.3, r * 0.12), K.seed); }
  s += g(seeds, "paperFlat");
  return s;
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk095-15") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/cay-song-the-nao/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/cay-song-the-nao") : path.join(OUTBASE, "jpg");
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(jpgDir, { recursive: true });
  for (const [name, make] of jobs) {
    if (filter && !name.includes(filter)) continue;
    const svg = await make();
    if (/stroke=|Gradient|<text/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text`);
    writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
    console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
  console.log("svg:", svgDir, "\njpg:", jpgDir);
}
