// SK-102 (designer 02/12, lượt 6): bộ mảnh và máy xuất chung cho hình giấy cắt bài 1–3 của Scientist
// "Hệ Mặt Trời và trọng lực" (bai1.mjs, bai2.mjs, bai3.mjs). Không sửa render.mjs/scene.mjs (bài 4) và kit58.mjs
// (designer khác, bài 5–8); chỉ import bộ mảnh chung Discoverer #7 và scene.mjs.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp giấy
// chồng và bóng giấy (paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG). Chuyển động = nhiều bản nối nhau,
// bản trước mờ hơn (ghost). Trái Đất từ vũ trụ: bộ mảnh chung Discoverer #7 (../he-mat-troi/kit.mjs).
// Chạy:  node design/illustrations/he-mat-troi-va-trong-luc/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/he-mat-troi-va-trong-luc/svg/, JPEG vào content/images/own/he-mat-troi-va-trong-luc/
//   không --repo: <tmpdir>/sk102-13-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL, g as gD, path as pD, circle as cD, halfDisc } from "../he-mat-troi/lib.mjs";
import { starField, sunArc, sunDisc, orbitBand, earth, nightHalf, moon, planet, star4 } from "../he-mat-troi/kit.mjs";
import { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, leafyTree } from "./scene.mjs";

export { doc, PAL, gD, pD, cD, halfDisc, starField, sunArc, sunDisc, orbitBand, earth, nightHalf, moon, planet, star4 };
export { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, leafyTree };

// Khung (như bài 4): đoạn đọc / Dừng lại nghĩ / Dự đoán 3:2 · bước thí nghiệm 8:5 · câu hỏi mở 5:2 ·
// thẻ ráp, thẻ từ, thẻ thưởng 1:1 · lựa chọn từ 4 trở lên 4:5 · hình câu hỏi, thẻ từ q1 bài 3 4:3 · nền bảng stack 5:6.
export const R32 = { W: 1024, H: 683 };
export const R85 = { W: 1024, H: 640 };
export const R52 = { W: 1024, H: 410 };
export const SQ = { W: 1024, H: 1024 };
export const P45 = { W: 820, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const B56 = { W: 854, H: 1024 };

// Màu thêm (token style E pha với màu tự nhiên dịu; nguồn ghi bên cạnh)
export const K = {
  sky: C.sky, // trời ngày (scene bài 4)
  skyPale: "#BFD6E2", // trời xanh nhạt ở chân trời
  sea: "#5E93B5", // biển ngày (PAL.sea sáng hơn)
  seaDeep: "#467FA3", // PAL.sea
  seaFar: "#4F86AA",
  seaLight: "#8DBBD3",
  nightSky: "#1F2C45", // trời đêm cảnh mặt đất
  hillNight: "#141C2B",
  hillNight2: "#1A2538",
  hull: C.bark, // thân tàu gỗ nâu
  hullDeep: C.barkDeep,
  sail: T.giay, // buồm kem
  sailShade: "#E9E0CB",
  flag: T.do_son,
  flagDeep: "#6E2216", // đỏ son lớp dưới
  eclipse: "#7A2E22", // bóng Trái Đất trên Mặt Trăng: đỏ son lớp dưới pha nâu
  eclipseDeep: "#4F1E17",
  sight: "#F3E9C8", // dải tầm nhìn: giấy kem (moonHalo bài 5)
  wall: C.wall,
  wallDeep: "#D6C6A6",
  floor: "#C99A68", // sàn gỗ nhạt (C.woodLight)
  floorDeep: "#A97B4E",
  ballHeavy: T.cham, // bóng nặng: chàm
  ballHeavyDeep: T.cham_deep,
  ballLight: "#F0C873", // bóng nhẹ: vàng hoè nhạt
  ballLightDeep: "#D9A743",
  red: T.do_son,
  redDeep: "#6E2216",
  feather: T.giay,
  featherShade: "#D9CFBA",
  quill: "#9C8F7A",
  hawk: "#8A6A48", // lông chim ưng nâu
  hawkDeep: "#6B4F33",
  hawkLight: "#B08D63",
  moonGround: "#9C9890", // đất Mặt Trăng xám
  moonGroundDeep: "#7F7B74",
  moonGroundLight: "#B5B1A8",
  blackSky: "#12161F", // trời đen trên Mặt Trăng (PAL.space sẫm hơn)
  steel: "#8E9D9B", // đầu búa thép (scene C.steelDeep)
  steelLight: "#B8C4C2",
  handle: "#A97B4E",
  handleDeep: "#7F5E3C",
  greyBg: "#D3CFC6", // nền trơn xám nhạt (q4 bài 2)
  greyBgDeep: "#BDB8AE",
  paperWhite: "#FBF8F1",
  paperShade: "#E3DCCD",
  pebble: "#8F8C86",
  pebbleDeep: "#6F6C67",
  pebbleLight: "#ABA8A1",
  apple: "#B8432E", // táo đỏ: đỏ son sáng hơn
  appleDeep: "#8C2E20",
  appleLight: "#D0644B",
  leaf: C.leaf,
  leafDeep: C.leafDeep,
  grass: C.grass,
  grassTop: C.grassTop,
  grassDeep: C.grassDeep,
  knob: C.wood, // nút gỗ giữ dây
  knobDeep: C.woodDeep,
  string: "#2A2622", // sợi dây màu mực (dải giấy mảnh tô đặc)
  bgCream: "#F3EAD6", // nền kem trơn (giấy sáng pha điệp)
  pathCream: "#E4D6B8", // vòng đường đi cũ, rất nhạt trên nền kem
  planetGreen: "#6E9A45", // hành tinh xanh lá (PAL.land)
  planetGreenDeep: "#4F7F3A",
  mercury: "#B5A99A", // Sao Thuỷ xám (như kit58 PLANETS.mercury)
  mercuryDeep: "#8F8476",
  hot: "#D9663A", // nóng rực: đỏ son pha vàng hoè
  hotHalo: "#F0A060",
  lavender: "#B7A9D1", // thiên hà: tím nhạt
  lavenderDeep: "#8E7FB0",
  galaxyCream: "#EDE3CB",
  galaxyCore: "#F7DD94",
  duskTop: "#26334F", // trời chập tối (dải giấy, không gradient)
  duskMid: "#43506F",
  duskLow: "#8E7184",
  duskGlow: "#C49884",
  seaDusk: "#2B4C6B",
  seaDuskLight: "#3D6185",
};

let clipN = 0;
export const uid = (p) => `${p}${++clipN}`;
/** Bản mờ (vị trí trước của một vật đang chuyển động). */
export const ghost = (frag, op) => (op >= 1 ? frag : `<g opacity="${r2(op)}">${frag}</g>`);
/** Độ mờ tăng dần cho n bản, bản cuối đậm nhất. */
export const fades = (n, lo = 0.22) => Array.from({ length: n }, (_, i) => (n === 1 ? 1 : lo + ((1 - lo) * i) / (n - 1)));

// ---------------------------------------------------------------------------
// Quả bóng giấy: lớp sẫm lệch xuống làm mép, lớp mặt, một mảnh sáng nhỏ.
export function ball(cx, cy, r, color, deep, light = null) {
  const hl = light || mix(color, T.giay, 0.35);
  return gD(cD(cx, cy, r, deep)) + gD(cD(cx - r * 0.06, cy - r * 0.08, r * 0.88, color), "paperFlat") + gD(cD(cx - r * 0.32, cy - r * 0.34, r * 0.22, hl), "paperCut");
}
export const redBall = (cx, cy, r) => ball(cx, cy, r, K.red, K.redDeep, "#C8644D");

/** Mặt Trăng tròn sáng trọn (trăng rằm): đĩa giấy sáng, vài biển đá. */
export function fullMoon(cx, cy, r, seed = 17) {
  let s = gD(cD(cx, cy, r, PAL.moonCrater)) + gD(cD(cx - r * 0.02, cy - r * 0.03, r * 0.96, PAL.moonLit), "paperFlat");
  const rand = rng(seed);
  const pts = [];
  const [mx, my] = at(cx, cy, r * 0.38, -140);
  for (let i = 0; i < 8; i++) pts.push(at(mx, my, r * 0.26 * (0.75 + rand() * 0.4), (360 / 8) * i + rand() * 18));
  const pts2 = [];
  const [nx, ny] = at(cx, cy, r * 0.42, 35);
  for (let i = 0; i < 7; i++) pts2.push(at(nx, ny, r * 0.18 * (0.75 + rand() * 0.4), (360 / 7) * i + rand() * 18));
  const [hx, hy] = at(cx, cy, r * 0.6, 150);
  s += gD(pD(blob(pts), PAL.moonCrater) + pD(blob(pts2), PAL.moonCrater) + cD(hx, hy, r * 0.1, PAL.moonCrater), "paperCut");
  return s;
}

/**
 * Mặt Trăng trong nguyệt thực: trăng rằm, phủ một đĩa giấy đỏ sẫm lớn (bóng Trái Đất) cắt theo mép trăng, nên ranh
 * giới là một cung tròn. dir = hướng tâm bóng (độ màn hình), k = phần trăng bị phủ (0–1), shadowR = bán kính bóng
 * (theo r của trăng, bóng Trái Đất lớn gần ba lần trăng).
 */
export function eclipsedMoon(cx, cy, r, dir = 90, k = 0.55, { shadowR = 2.6, color = K.eclipse, opacity = 0.9, seed = 17 } = {}) {
  const id = uid("clipMoon");
  const R = r * shadowR;
  const d = R + r - 2 * r * k; // khoảng cách tâm bóng tới tâm trăng
  const [sx, sy] = at(cx, cy, d, dir);
  return fullMoon(cx, cy, r, seed) +
    `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})">${gD(cD(sx, sy, R, color, ` opacity="${opacity}"`), "paperFlat")}</g>`;
}

/** Dải đồi tối ở đáy khung (trời đêm). y = đỉnh đồi trung bình. */
export function nightHills(W, H, y, seed = 4, { c1 = K.hillNight2, c2 = K.hillNight, amp = 46 } = {}) {
  const hills = (yy, a, sd, col) => {
    const rand = rng(sd);
    let d = `M-10 ${H + 10} L-10 ${r2(yy)}`;
    let x = -10;
    while (x < W + 10) {
      const nx = x + 180 + rand() * 160;
      d += ` Q${r2((x + nx) / 2)} ${r2(yy - a * (0.5 + rand()))} ${r2(nx)} ${r2(yy + (rand() - 0.5) * a * 0.4)}`;
      x = nx;
    }
    return P(d + ` L${W + 10} ${H + 10} Z`, col);
  };
  return gD(hills(y, amp, seed, c1), "paperFlat") + gD(hills(y + 36, amp * 0.74, seed + 5, c2));
}

/** Sao giấy bốn cánh (sáng) cho chòm sao, kèm lớp sau sẫm hơn làm mép. */
export const brightStar = (x, y, s) => gD(star4(x + 1.5, y + 2, s * 1.05, PAL.starLo), "paperCut") + gD(star4(x, y, s, PAL.starHi), "paperFlat");

// ---------------------------------------------------------------------------
// Tàu buồm nhìn ngang (một cột, ba buồm vuông chồng nhau, cờ đỏ son trên đỉnh). (x, baseY) = điểm giữa đáy thân
// tàu; s = cỡ (thân rộng 1,6 s, đỉnh cột 1,78 s trên đáy). rot = nghiêng (độ, quanh đáy). hullOp < 1 = thân mờ.
export function ship(x, baseY, s, { rot = 0, hullOp = 1 } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(baseY)}) rotate(${r2(rot)})"`;
  const hull = `M${r2(-0.82 * s)} ${r2(-0.36 * s)} L${r2(0.86 * s)} ${r2(-0.4 * s)} Q${r2(0.7 * s)} ${r2(-0.05 * s)} ${r2(0.52 * s)} 0 L${r2(-0.56 * s)} 0 Q${r2(-0.72 * s)} ${r2(-0.12 * s)} ${r2(-0.82 * s)} ${r2(-0.36 * s)} Z`;
  const rail = poly([[-0.8 * s, -0.36 * s], [0.84 * s, -0.4 * s], [0.8 * s, -0.31 * s], [-0.77 * s, -0.28 * s]]);
  const mast = poly([[-0.03 * s, -0.34 * s], [0.03 * s, -0.34 * s], [0.025 * s, -1.8 * s], [-0.025 * s, -1.8 * s]]);
  const sail = (y0, y1, w0, w1, bow) => `M${r2(-w0 / 2)} ${r2(y1)} Q0 ${r2(y1 + bow)} ${r2(w0 / 2)} ${r2(y1)} L${r2(w1 / 2)} ${r2(y0)} Q0 ${r2(y0 + bow * 0.5)} ${r2(-w1 / 2)} ${r2(y0)} Z`;
  const s1 = sail(-0.88 * s, -0.46 * s, 1.08 * s, 0.94 * s, 0.07 * s);
  const s2 = sail(-1.26 * s, -0.94 * s, 0.9 * s, 0.76 * s, 0.06 * s);
  const s3 = sail(-1.56 * s, -1.31 * s, 0.7 * s, 0.56 * s, 0.05 * s);
  const yard = (y, w) => poly([[-w / 2, y - 0.018 * s], [w / 2, y - 0.018 * s], [w / 2, y + 0.018 * s], [-w / 2, y + 0.018 * s]]);
  const yards = yard(-0.88 * s, 1.0 * s) + "|" + yard(-1.26 * s, 0.82 * s) + "|" + yard(-1.56 * s, 0.62 * s);
  const flagP = poly([[0.025 * s, -1.8 * s], [0.36 * s, -1.75 * s], [0.27 * s, -1.69 * s], [0.36 * s, -1.63 * s], [0.025 * s, -1.62 * s]]);
  let out = "";
  // thân khuất (hullOp < 1): giấy nhạt màu về phía trời, không trong suốt (để buồm phía sau không lộ qua)
  const hc = hullOp < 1 ? mix(K.hull, K.sky, 1 - hullOp) : K.hull, hd = hullOp < 1 ? mix(K.hullDeep, K.sky, 1 - hullOp) : K.hullDeep;
  const hullGrp = gD(`<g${tf}>${pD(hull, hc)}</g>`) + gD(`<g${tf}>${pD(rail, hd)}</g>`, "paperCut");
  out += gD(`<g${tf}>${pD(mast, K.hullDeep)}</g>`, "paperFlat");
  out += gD(`<g${tf}>${pD(flagP, K.flag)}</g>`, "paperFlat");
  out += gD(`<g${tf}>${yards.split("|").map((d) => pD(d, K.hullDeep)).join("")}</g>`, "paperCut");
  out += gD(`<g${tf}>${pD(s1, K.sail)}${pD(s2, K.sail)}${pD(s3, K.sail)}</g>`);
  out += gD(`<g${tf}>${pD(sail(-0.88 * s, -0.62 * s, 1.0 * s, 0.9 * s, 0.05 * s), K.sailShade, ' opacity="0.7"')}</g>`, "paperCut");
  out += hullGrp;
  return out;
}

/** Biển lặng nhìn ngang tới chân trời thẳng (y0): mặt nước hai lớp và vài dải sóng giấy mảnh. */
export function flatSea(W, H, y0, seed = 3, { sea = K.sea, far = K.seaFar, light = K.seaLight, waves = 9 } = {}) {
  const rand = rng(seed);
  let s = gD(rect(-10, y0, W + 20, H - y0 + 10, far), "paperFlat");
  s += gD(rect(-10, y0 + (H - y0) * 0.22, W + 20, H, sea), "paperFlat");
  let w = "";
  for (let i = 0; i < waves; i++) {
    const t = (i + 0.5) / waves;
    const y = y0 + 14 + (H - y0 - 30) * t * t + 10;
    const x = rand() * W, len = 60 + t * 160 + rand() * 60;
    w += P(`M${r2(x - len / 2)} ${r2(y)} Q${r2(x)} ${r2(y - 4 - t * 4)} ${r2(x + len / 2)} ${r2(y)} Q${r2(x)} ${r2(y + 3)} ${r2(x - len / 2)} ${r2(y)} Z`, light, ' opacity="0.8"');
  }
  return s + gD(w, "paperCut");
}

/** Mây giấy ban ngày: ba lớp cụm tròn. */
export function dayCloud(cx, cy, w, seed = 5, { col = T.giay, shade = "#E3E6E6" } = {}) {
  const rand = rng(seed);
  let back = "", front = "";
  const n = 5;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - 0.5;
    const r = w * (0.16 + rand() * 0.06) * (1 - Math.abs(t) * 0.7);
    back += cD(cx + t * w * 0.8 + 6, cy + 8 - (1 - Math.abs(t)) * w * 0.06, r, shade);
    front += cD(cx + t * w * 0.8, cy - (1 - Math.abs(t)) * w * 0.07, r * 0.92, col);
  }
  front += rect(cx - w * 0.42, cy - w * 0.02, w * 0.84, w * 0.12, col, ` rx="${r2(w * 0.06)}"`);
  return gD(back, "paperFlat") + gD(front, "paperFlat");
}

/** Mặt đất Mặt Trăng nhìn ngang: ba dải đất xám và vài hố elip. y = mép trên. */
export function moonGround(W, H, y, seed = 8) {
  const rand = rng(seed);
  let s = gD(P(tornBand(-10, W + 10, y, H + 10, 6, seed, 90), K.moonGroundLight), "paperFlat");
  s += gD(P(tornBand(-10, W + 10, y + 26, H + 10, 7, seed + 1, 110), K.moonGround));
  s += gD(P(tornBand(-10, W + 10, y + (H - y) * 0.55, H + 10, 6, seed + 2, 120), K.moonGroundDeep), "paperFlat");
  let cr = "";
  for (let i = 0; i < 7; i++) {
    const cx = 40 + rand() * (W - 80), cy = y + 40 + rand() * (H - y - 70), rx = 18 + rand() * 34;
    cr += ell(cx, cy, rx, rx * 0.26, K.moonGroundDeep) + ell(cx, cy - rx * 0.06, rx * 0.8, rx * 0.16, mix(K.moonGroundDeep, "#000000", 0.18));
  }
  return s + gD(cr, "paperCut");
}

/** Búa nhìn ngang: cán gỗ, đầu thép. (x, y) = giữa cán; len = dài cán; rot = xoay. */
export function hammer(x, y, len, rot = 0) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  const w = len * 0.085;
  const handle = rect(-len / 2, -w / 2, len, w, K.handle, ` rx="${r2(w / 2)}"`);
  const grain = rect(-len / 2 + w, -w * 0.12, len * 0.7, w * 0.22, K.handleDeep, ` rx="${r2(w * 0.1)}"`);
  const hx = len / 2 - w * 0.6;
  const head = rect(hx - w * 1.1, -len * 0.2, w * 2.2, len * 0.4, K.steel, ` rx="${r2(w * 0.25)}"`);
  const face = rect(hx - w * 1.1, -len * 0.2, w * 2.2, len * 0.08, K.steelLight, ` rx="${r2(w * 0.2)}"`);
  return gD(`<g${tf}>${handle}</g>`) + gD(`<g${tf}>${grain}</g>`, "paperCut") + gD(`<g${tf}>${head}</g>`) + gD(`<g${tf}>${face}</g>`, "paperCut");
}

/** Lông chim: phiến lông thon hai nửa (nửa sau sẫm hơn), sống lông mảnh. (x, y) = giữa; len = dài; rot = xoay. */
export function feather(x, y, len, rot = 0, { col = K.feather, shade = K.featherShade, quill = K.quill, bars = null } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  const L2 = len / 2, w = len * 0.17;
  const vane = `M${r2(-L2 * 0.78)} 0 Q${r2(-L2 * 0.2)} ${r2(-w * 1.15)} ${r2(L2)} ${r2(-w * 0.1)} Q${r2(L2 * 0.2)} ${r2(w * 0.95)} ${r2(-L2 * 0.78)} 0 Z`;
  const back = `M${r2(-L2 * 0.78)} 0 Q${r2(L2 * 0.1)} ${r2(w * 0.95)} ${r2(L2)} ${r2(-w * 0.1)} Q${r2(L2 * 0.1)} ${r2(w * 0.25)} ${r2(-L2 * 0.78)} 0 Z`;
  const shaft = poly([[-L2, -len * 0.012], [L2 * 0.98, -w * 0.12], [L2 * 0.98, -w * 0.05], [-L2, len * 0.012]]);
  let stripes = "";
  if (bars) for (let i = 1; i <= 4; i++) {
    const t = -0.5 + i * 0.25;
    stripes += poly([[L2 * t, -w * 0.85], [L2 * t + len * 0.04, -w * 0.85], [L2 * t + len * 0.07, w * 0.6], [L2 * t + len * 0.03, w * 0.6]]);
  }
  return gD(`<g${tf}>${pD(vane, col)}</g>`) + gD(`<g${tf}>${pD(back, shade)}${bars ? pD(stripes, bars, ' opacity="0.8"') : ""}</g>`, "paperCut") + gD(`<g${tf}>${pD(shaft, quill)}</g>`, "paperFlat");
}

/** Phòng nhìn ngang: tường kem, chân tường, sàn gỗ nhạt (mép trên ở fy). */
export function room(W, H, fy, { wall = K.wall } = {}) {
  let s = rect(0, 0, W, H, wall);
  s += gD(rect(-10, fy - 26, W + 20, 30, K.wallDeep), "paperFlat");
  s += gD(rect(-10, fy, W + 20, H - fy + 10, K.floor));
  let seams = "";
  for (let x = 120; x < W; x += 210) seams += rect(x, fy + 8, 4, H - fy, K.floorDeep);
  s += gD(seams + rect(-10, fy + (H - fy) * 0.55, W + 20, 4, K.floorDeep), "paperCut");
  return s;
}

/** Quyển sách bìa cứng nằm ngang nhìn hơi từ trên: mặt bìa trên (hình bình hành) + gáy trang + bìa dưới. */
export function book(cx, cy, w, { rot = 0 } = {}) {
  const t = w * 0.16, d = w * 0.24; // dày, sâu (phối cảnh)
  const tf = ` transform="translate(${r2(cx)} ${r2(cy)}) rotate(${r2(rot)})"`;
  const top = poly([[-w / 2 + d, -t / 2 - d * 0.6], [w / 2 + d, -t / 2 - d * 0.6], [w / 2, -t / 2], [-w / 2, -t / 2]]);
  const front = rect(-w / 2, -t / 2, w, t, K.redDeep, ` rx="3"`);
  const pages = rect(-w / 2 + w * 0.03, -t / 2 + t * 0.22, w * 0.94, t * 0.56, K.paperWhite);
  let lines = "";
  for (let i = 1; i < 4; i++) lines += rect(-w / 2 + w * 0.04, -t / 2 + t * 0.22 + (t * 0.56 * i) / 4 - 1, w * 0.92, 2, K.paperShade);
  const side = poly([[w / 2, -t / 2], [w / 2 + d, -t / 2 - d * 0.6], [w / 2 + d, t / 2 - d * 0.6], [w / 2, t / 2]]);
  return gD(`<g${tf}>${pD(side, K.redDeep)}${front}</g>`) + gD(`<g${tf}>${pages}</g>`, "paperFlat") + gD(`<g${tf}>${lines}</g>`, "paperCut") + gD(`<g${tf}>${pD(top, K.red)}</g>`, "paperFlat");
}
/** Bìa trên của sách (để đặt tờ giấy lên): trả về y mặt bìa trên theo cy, w. */
export const bookTopY = (cy, w) => cy - w * 0.16 / 2 - w * 0.24 * 0.6;
/** Mép trước mặt bìa trên (chỗ đặt mép trước tờ giấy). */
export const bookTopFront = (cy, w) => cy - w * 0.16 / 2;

/** Tờ giấy phẳng nhìn hơi từ trên: một tấm mỏng (mặt trên + mép). (cx, cy) = giữa; w = rộng. */
export function sheet(cx, cy, w, { rot = 0, d = null } = {}) {
  const dd = d ?? w * 0.24, t = Math.max(3, w * 0.02);
  const tf = ` transform="translate(${r2(cx)} ${r2(cy)}) rotate(${r2(rot)})"`;
  const top = poly([[-w / 2 + dd, -dd * 0.6], [w / 2 + dd, -dd * 0.6], [w / 2, 0], [-w / 2, 0]]);
  const edge = rect(-w / 2, 0, w, t, K.paperShade);
  return gD(`<g${tf}>${edge}${pD(top, K.paperWhite)}</g>`, "paperFlat");
}

/** Cục giấy vo tròn: blob trắng và vài mặt gấp sẫm hơn. */
export function crumple(cx, cy, r, seed = 9) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < 11; i++) pts.push(at(cx, cy, r * (0.86 + rand() * 0.2), (360 / 11) * i + rand() * 12));
  let facets = "";
  for (let i = 0; i < 6; i++) {
    const a = rand() * 360, rr = r * (0.2 + rand() * 0.55);
    const [px, py] = at(cx, cy, rr, a);
    const s = r * (0.18 + rand() * 0.16);
    facets += poly([[px, py], at(px, py, s, a + 70 + rand() * 40), at(px, py, s * 0.8, a + 160 + rand() * 40)]);
  }
  let folds = "";
  for (let i = 0; i < 5; i++) {
    const a = rand() * 360;
    const [px, py] = at(cx, cy, r * (0.1 + rand() * 0.5), a);
    folds += poly([[px, py], at(px, py, r * 0.4, a + 20), at(px, py, r * 0.42, a + 26)]);
  }
  return gD(pD(blob(pts), K.paperWhite)) + gD(pD(facets, K.paperShade), "paperCut") + gD(pD(folds, mix(K.paperShade, "#9C8F7A", 0.4), ' opacity="0.8"'), "paperCut");
}

/** Hòn sỏi xám: elip ba lớp. */
export function pebble(cx, cy, rx, ry, rot = -8) {
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"`;
  return gD(`<g${tf}>${ell(cx, cy + ry * 0.06, rx, ry, K.pebbleDeep)}</g>`) + gD(`<g${tf}>${ell(cx - rx * 0.03, cy - ry * 0.05, rx * 0.95, ry * 0.88, K.pebble)}</g>`, "paperFlat") +
    gD(`<g${tf}>${ell(cx - rx * 0.28, cy - ry * 0.3, rx * 0.42, ry * 0.26, K.pebbleLight)}</g>`, "paperCut");
}

/** Quả táo đỏ: hai thuỳ, cuống, một lá. */
export function apple(cx, cy, r) {
  const body = `M${r2(cx)} ${r2(cy - r * 0.62)} C${r2(cx + r * 0.5)} ${r2(cy - r * 1.05)} ${r2(cx + r * 1.12)} ${r2(cy - r * 0.6)} ${r2(cx + r * 0.98)} ${r2(cy + r * 0.12)} C${r2(cx + r * 0.88)} ${r2(cy + r * 0.78)} ${r2(cx + r * 0.42)} ${r2(cy + r * 1.02)} ${r2(cx)} ${r2(cy + r * 0.86)} C${r2(cx - r * 0.42)} ${r2(cy + r * 1.02)} ${r2(cx - r * 0.88)} ${r2(cy + r * 0.78)} ${r2(cx - r * 0.98)} ${r2(cy + r * 0.12)} C${r2(cx - r * 1.12)} ${r2(cy - r * 0.6)} ${r2(cx - r * 0.5)} ${r2(cy - r * 1.05)} ${r2(cx)} ${r2(cy - r * 0.62)} Z`;
  const shade = `M${r2(cx + r * 0.1)} ${r2(cy - r * 0.55)} C${r2(cx + r * 0.6)} ${r2(cy - r * 0.9)} ${r2(cx + r * 1.08)} ${r2(cy - r * 0.5)} ${r2(cx + r * 0.95)} ${r2(cy + r * 0.12)} C${r2(cx + r * 0.85)} ${r2(cy + r * 0.75)} ${r2(cx + r * 0.42)} ${r2(cy + r * 0.98)} ${r2(cx + r * 0.05)} ${r2(cy + r * 0.84)} C${r2(cx + r * 0.5)} ${r2(cy + r * 0.4)} ${r2(cx + r * 0.5)} ${r2(cy - r * 0.2)} ${r2(cx + r * 0.1)} ${r2(cy - r * 0.55)} Z`;
  const stem = poly([[cx - r * 0.04, cy - r * 0.6], [cx + r * 0.04, cy - r * 0.6], [cx + r * 0.12, cy - r * 1.02], [cx + r * 0.04, cy - r * 1.04]]);
  const leaf = `M${r2(cx + r * 0.08)} ${r2(cy - r * 0.86)} Q${r2(cx + r * 0.42)} ${r2(cy - r * 1.22)} ${r2(cx + r * 0.72)} ${r2(cy - r * 1.0)} Q${r2(cx + r * 0.4)} ${r2(cy - r * 0.74)} ${r2(cx + r * 0.08)} ${r2(cy - r * 0.86)} Z`;
  return gD(pD(stem, K.handleDeep), "paperFlat") + gD(pD(body, K.apple)) + gD(pD(shade, K.appleDeep, ' opacity="0.55"'), "paperCut") +
    gD(ell(cx - r * 0.45, cy - r * 0.25, r * 0.16, r * 0.26, K.appleLight, ' opacity="0.9"'), "paperCut") + gD(pD(leaf, K.leaf), "paperFlat");
}

// ---------------------------------------------------------------------------
// Thiên hà xoắn ốc nhìn từ trên xuống: hai cánh xoắn bằng nhiều cụm giấy (tím nhạt, kem), lõi vàng nhạt, chấm sao.
export function galaxy(cx, cy, R, seed = 21, { tilt = 0.62, rot = -18 } = {}) {
  const rand = rng(seed);
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)}) translate(${r2(cx)} ${r2(cy)}) scale(1 ${tilt}) translate(${r2(-cx)} ${r2(-cy)})"`;
  let halo = "", back = "", mid = "", front = "", dots = "";
  halo += cD(cx, cy, R * 0.98, K.lavenderDeep, ' opacity="0.22"');
  for (const a0 of [0, 180]) {
    const n = 46;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const a = a0 + t * 310;
      const rr = R * (0.14 + 0.8 * t);
      const [x, y] = at(cx, cy, rr, a);
      const pr = R * (0.13 - 0.07 * t) * (0.92 + rand() * 0.22);
      back += cD(x + 4, y + 5, pr * 1.18, K.lavenderDeep);
      mid += cD(x, y, pr, K.lavender);
      if (i % 2 === 0) front += cD(...at(x, y, pr * 0.2, a - 90), pr * 0.5, K.galaxyCream);
      if (i % 4 === 1) {
        const [dx, dy] = at(x, y, pr * 1.35, a + 90);
        dots += cD(dx, dy, 3 + rand() * 2.5, PAL.starHi);
      }
    }
  }
  const core = cD(cx, cy, R * 0.26, K.galaxyCream) + cD(cx - R * 0.01, cy - R * 0.01, R * 0.18, K.galaxyCore) + cD(cx - R * 0.03, cy - R * 0.03, R * 0.1, "#FBEFC4");
  return `<g${tf}>${gD(halo, "paperCut")}${gD(back, "paperFlat")}${gD(mid, "paperFlat")}${gD(front, "paperCut")}${gD(core)}${gD(dots, "paperCut")}</g>`;
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk102-13") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/he-mat-troi-va-trong-luc/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/he-mat-troi-va-trong-luc") : path.join(OUTBASE, "jpg");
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
