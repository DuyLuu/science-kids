// SK-108 (designer 1, 05/12): bộ mảnh giấy cắt chung và máy xuất cho Scientist #5 "Lịch sử Trái Đất và sự sống".
// Designer 1 vẽ bài 1–4 (bai1.mjs … bai4.mjs); designer 2 vẽ bài 5–7, import file này, thêm hàm riêng ở kit57.mjs.
// Thêm hàm mới thì thêm ở CUỐI file, không đổi chữ ký hàm đã có.
// Dùng lại (không sửa): ../trai-dat-chuyen-dong/kit14.mjs (bộ lớp Trái Đất LY, earthHalf, sedLayers, volcano, steamWisp,
// ashCloud, lavaStream, rockChunk, seaBand, shell, roundWin/card, khung R32 R85 R52 SQ P45 Q43 B56 qua kit13),
// ../cac-vi-sao-va-vu-tru/kit14.mjs (starDisc, skyDots, SP), ../vong-doi-va-sinh-san/kit14.mjs (voi),
// ../am-thanh-quanh-ta/kit14.mjs (hươu), ../bao-ve-thien-nhien/kit14.mjs (chim nhỏ), ../anh-sang-bong-va-cau-vong/kit14.mjs (ếch).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG). run() chặn
// stroke/gradient/text/marker.
//
// QUY ƯỚC HÌNH CHỦ ĐỀ (kit A, content-editor A 05/12):
// - Một dáng chung cho bọ ba thuỳ (trilobite: đầu bán nguyệt, ba thuỳ dọc, đốt ngang, đuôi tròn), cúc đá (ammonite: vỏ
//   xoắn có gờ), gò xtrô-ma-tô-lít (stromatolite: gò tròn thấp, cắt ra thấy lớp cong như vỏ hành), bọt biển ống (sponge)
//   cho bài 2, 3, 4, 7. Sống = màu ấm tự nhiên; hoá thạch (fossil: true) = cùng dáng, tông đá xám/be, không mắt sáng.
// - "Sáng lên / mờ đi" = lớp hay vật sáng giữ màu, phần còn lại pha về giấy điệp (dim), không viền, không mũi tên.
// - Không xác, không con vật nằm chết, không cảnh săn; thảm hoạ chỉ là núi lửa, khói, băng, đá vũ trụ ở xa.
// - Không châu lục thật, không bản đồ, không chữ, không số, không thước.
//
// Mục lục (export thêm, ngoài các hàm dùng lại):
//   màu:     E (bảng màu chủ đề) · CL (bộ màu lớp vách đá) · dim
//   nền:     spaceBg(W,H) · spaceDoc(W,H,body) · earlySky(W,H,y,tone) · shallowWater(W,H,{sun,floorY,surfaceY}) ·
//            seabed(W,H,{floorY}) · stoneSlab(W,H,col)
//   vũ trụ:  youngSun · dustDisc · rockBits · moltenBall · planetBall(kind) · moltenHalf · impactFlash · moonBall
//   cảnh:    earlyLand(W,H,o) (đất đá sẫm, núi lửa phun hơi, mưa, vũng nước) · rainSheet · greyCloud · waveSea
//   sự sống: microbe · microbes · greenMat · bubbles · stromatolite · sponge · trilobite · ammonite · jellyfish · coral ·
//            snailShell
//   hoá thạch: boneFossil · femurFossil · vertebra · jawFossil · toothFossil · fishFossil · fernFossil · spiralFossil
//   vách đá: cliff(x,y,w,h,layers,o) (lớp + hoá thạch trong lớp + sáng/mờ + sương) · layerJar(W,H,o)
//   thú, khủng long: smallMammal · burrow · sauropod · theropod · smallDino · seaReptile · mammoth · dinoSkull
//   bờ biển: shoreScene(W,H,state) · permianShore(W,H,state)
//   máy xuất: run(jobs, label)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  tornBand, uid, leafyTree, dayCloud, pebble, LY, SED, SC, dim, sector, sampleLine, bandBetween, wobble, earthHalf,
  sedLayers, foldSine, shell, rockChunk, seaBand, skyBand, volcano, lavaStream, steamWisp, ashCloud, cone, roundWin, card,
} from "../trai-dat-chuyen-dong/kit14.mjs";
import { starDisc, skyDots, SP, SC as STAR, gasCloud, roundWin as spaceWin } from "../cac-vi-sao-va-vu-tru/kit14.mjs";
import { elephant } from "../vong-doi-va-sinh-san/kit14.mjs";
import { deer } from "../am-thanh-quanh-ta/kit14.mjs";
import { songbird } from "../bao-ve-thien-nhien/kit14.mjs";
import { frog } from "../anh-sang-bong-va-cau-vong/kit14.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  tornBand, uid, leafyTree, dayCloud, pebble, LY, SED, SC, dim, sector, sampleLine, bandBetween, wobble, earthHalf,
  sedLayers, foldSine, shell, rockChunk, seaBand, skyBand, volcano, lavaStream, steamWisp, ashCloud, cone, roundWin, card,
  starDisc, skyDots, SP, STAR, gasCloud, spaceWin, elephant, deer, songbird, frog,
};

// ---------------------------------------------------------------------------
// Bảng màu chủ đề (token style E pha màu tự nhiên dịu)
export const E = {
  space: PAL.space, spaceDeep: "#121A2A",
  dust: "#8A6046", dustDeep: "#6A4532", dustLight: "#B08463", ice: "#E8EEF0", iceDeep: "#BFCDD3",
  rock: { face: "#857B72", deep: "#625952", light: "#A39990" },
  rockDark: { face: "#4F4843", deep: "#38332F", light: "#6B635C" },
  molten: { face: "#D9603F", deep: "#A8432B", light: "#F0A55E", glow: "#F6C66C" },
  crustDark: "#5A3A2C",
  iron: { face: "#4A4644", deep: "#2F2C2B", light: "#6A6562" },
  iceBall: { face: "#D8E6EC", deep: "#A9C0CB", light: "#F4F8F8", crack: "#8FAAB7" },
  moon: { face: "#C9C3B8", deep: "#9E978C", light: "#E4DFD6", crater: "#ABA498" },
  // trời xưa
  skyOrange: "#D9A77A", skyOrangeDeep: "#C48D5F", skyGrey: "#9C9A97", skyGreyDeep: "#827F7B", skyDusty: "#A8947C",
  skyYellow: "#D8C08A", skyDark: "#3E3A3F", skyBlue: "#A9CBDC",
  ground: { face: "#5C524B", deep: "#433B36", light: "#776B62" },
  pool: { face: "#6F8C93", deep: "#55717A", light: "#93ADB2" },
  // nước
  water: { face: "#7FB2C6", deep: "#5E96AE", light: "#A9CFDC" },
  waterPale: { face: "#A9D0DC", deep: "#86B8C9", light: "#CBE3EA" },
  waterGrey: { face: "#6F8A8E", deep: "#58716F", light: "#8DA4A6" },
  waterMurky: { face: "#7F9C8A", deep: "#64806F", light: "#9DB5A3" },
  sand: { face: "#E3CB94", deep: "#C9AE74", light: "#EFDDB2" },
  // sự sống
  mat: { face: "#6E9A45", deep: "#4F7A38", light: "#93B865" },
  microbeG: { face: "#A9C77E", deep: "#7FA25A", dot: "#5E7F43" },
  microbeY: { face: "#E7D58E", deep: "#C7B06A", dot: "#A08A4A" },
  strom: { face: "#8E7E6B", deep: "#6E604F", light: "#A99A86", band: "#B5A690" },
  sponge: { face: "#E39A5C", deep: "#B8723D", light: "#F0B985", hole: "#8E5530" },
  trilo: { face: "#9A6E4C", deep: "#72503A", light: "#B98E68", axis: "#83593C", eye: "#3A2C22" },
  ammo: { face: "#E6D2AE", deep: "#B9A07A", stripe: "#9C6B45", light: "#F2E6CC", arm: "#C98E78" },
  jelly: { face: "#E7D7E6", deep: "#C7B2C9", light: "#F6EEF6" },
  coral: { face: "#D9796A", deep: "#B0574A", light: "#ECA394" },
  coralY: { face: "#E2B95A", deep: "#B9923A", light: "#F0D48E" },
  fish: { face: "#9DB3BE", deep: "#76909D", light: "#C3D2D8" },
  // hoá thạch
  fossil: { face: "#B9AE9C", deep: "#8F8574", light: "#D3CAB9" },
  bone: { face: "#E6D7B8", deep: "#C2AF8A", light: "#F3EAD6" },
  fossilDark: { face: "#6F665C", deep: "#544C44", light: "#8A8177" },
  // thú, khủng long
  fur: { face: "#9A7454", deep: "#76563C", light: "#C0A07E", dark: "#3E2F24" },
  furGrey: { face: "#8C8079", deep: "#6C615B", light: "#B3A8A0", dark: "#3A322E" },
  dinoGreen: { face: "#7F8F5A", deep: "#5F6E42", light: "#A3B07B", dark: "#2E2A24" },
  dinoBrown: { face: "#9A7B5A", deep: "#76593E", light: "#BE9F7C", dark: "#2E2A24" },
  dinoGrey: { face: "#7E8A8C", deep: "#5E6A6C", light: "#A1ABAD", dark: "#2A2826" },
  mammoth: { face: "#8C5F3E", deep: "#6A452B", light: "#A9795A", tusk: "#EFE4CC", dark: "#2E2620" },
  // cây cổ
  fern: { face: "#5E8C3E", deep: "#44702E", light: "#86AE5E" },
  conifer: { face: "#4E7A4A", deep: "#3A5E38", light: "#6E9866" },
  wood: { face: "#C99A68", deep: "#9C6C42", light: "#DDB585" },
  jarGlass: "#DCE6E6", jarGlassDeep: "#BCCACB", jarRim: "#CBD6D6",
  soil: { face: "#8C6A48", deep: "#6E5236", light: "#A88660" },
  rice: { face: "#F4EEDF", deep: "#D9CFB8", light: "#FFFFFF" },
  bean: { face: "#9A3F2E", deep: "#6E2A1E", light: "#C2614A" },
  graphite: "#59544F", paper: "#FBF6EA", paperShade: "#E9E0CB",
  mist: "#F4F0E6",
};
/** Bộ màu lớp vách đá (từ dưới lên ở cliff: nâu sẫm, xám xanh, nâu đỏ, be nhạt, kem, cát). */
export const CL = [
  { face: "#7A604A", deep: "#614B39", light: "#93785F" }, // nâu sẫm
  { face: "#7F9294", deep: "#647577", light: "#9AABAD" }, // xám xanh
  { face: "#B5694B", deep: "#924F36", light: "#CA8669" }, // nâu đỏ
  { face: "#D9C39A", deep: "#BBA479", light: "#E8D7B6" }, // be nhạt
  { face: "#C9A67B", deep: "#AE8B60", light: "#DDBE97" }, // nâu nhạt
  { face: "#A99D8B", deep: "#8C8170", light: "#C0B5A3" }, // xám be
];
const dimC = (c, k) => (k > 0 ? Object.fromEntries(Object.entries(c).map(([a, v]) => [a, typeof v === "string" && v[0] === "#" ? dim(v, k) : v])) : c);
export { dimC };

/** Nhóm biến đổi: dịch (x, y), quay, co giãn (sx, sy). */
export const tf = (x, y, inner, { s = 1, sx = null, sy = null, rot = 0 } = {}) =>
  `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(sx ?? s)} ${r2(sy ?? s)})">${inner}</g>`;
/** Hình elip giấy hai lớp (lớp sẫm lệch dưới + mặt). */
const ell2 = (cx, cy, rx, ry, c, f = "paperFlat") => gD(ell(cx + 2, cy + 3, rx, ry, c.deep), f) + gD(ell(cx, cy, rx * 0.94, ry * 0.92, c.face), "paperCut");

// ---------------------------------------------------------------------------
// NỀN
/** Nền vũ trụ chàm sẫm + chấm sao nhỏ (tránh các vùng avoid [[x,y,r]]). Dùng với spaceDoc (bóng giấy tối). */
export function spaceBg(W, H, { seed = 3, n = null, avoid = [], big = 3 } = {}) {
  return rect(-5, -5, W + 10, H + 10, E.space) + skyDots(W, H, { n: n ?? Math.round((W * H) / 26000), seed, avoid, big, rMin: 2, rMax: 4 });
}
export const spaceDoc = (W, H, body, seed = 3) => doc(W, H, body, { seed, bg: E.space });

/** Trời một màu từ 0 tới y; tone: orange | grey | dusty | yellow | dark | blue. */
export function earlySky(W, y, tone = "grey") {
  const c = { orange: E.skyOrange, grey: E.skyGrey, dusty: E.skyDusty, yellow: E.skyYellow, dark: E.skyDark, blue: E.skyBlue }[tone] ?? tone;
  return rect(-5, -5, W + 10, y + 10, c);
}
/** Mây xám nặng (các cụm tròn chồng, đáy phẳng). */
export function greyCloud(cx, cy, w, { seed = 5, col = "#7E7A76", deep = "#66625E", light = "#9A9692" } = {}) {
  const rand = rng(seed);
  let b = "", f = "", l = "";
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = cx - w / 2 + t * w, r = w * (0.13 + Math.sin(t * Math.PI) * 0.1) * (0.85 + rand() * 0.3);
    b += cD(x + 5, cy + 6 - r * 0.3, r, deep);
    f += cD(x, cy - r * 0.3, r, col);
    if (i % 2) l += cD(x - r * 0.3, cy - r * 0.6, r * 0.4, light);
  }
  b += rect(cx - w / 2 + 5, cy - 4, w, w * 0.08, deep);
  f += rect(cx - w / 2, cy - 10, w, w * 0.08, col);
  return gD(b, "paperE") + gD(f, "paperFlat") + gD(l, "paperCut", ' opacity="0.7"');
}
/** Màn mưa xiên: các vạch giấy mảnh tô đặc (không stroke). */
export function rainSheet(x0, x1, y0, y1, { n = 30, seed = 9, col = "#C9D6DC", op = 0.85, w = 5, len = 40, slant = 0.28 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0 - len), L = len * (0.7 + rand() * 0.6);
    const dx = L * slant;
    s += poly([[x, y], [x + w, y], [x + w - dx, y + L], [x - dx, y + L]]);
  }
  return gD(pD(s, col, ` opacity="${op}"`), "paperCut");
}
/** Biển nhìn ngang tới chân trời (mặt phẳng + dải sóng sáng). */
export function waveSea(W, y0, y1, { col = LY.sea, seed = 4, waves = 8 } = {}) {
  const rand = rng(seed);
  let s = gD(rect(-5, y0, W + 10, y1 - y0 + 5, col.deep), "paperFlat") + gD(rect(-5, y0 + 6, W + 10, y1 - y0, col.face), "paperCut");
  let w = "";
  for (let i = 0; i < waves; i++) {
    const t = (i + 0.5) / waves, y = y0 + 14 + t * (y1 - y0 - 30), len = 60 + t * 140, x = 20 + rand() * (W - len - 40);
    w += pD(`M${r2(x)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y - 6 - t * 6)} ${r2(x + len)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y + 4)} ${r2(x)} ${r2(y)} Z`, col.light, ' opacity="0.85"');
  }
  return s + gD(w, "paperCut");
}

/**
 * Nước nông nhìn mặt cắt: trời (sky) trên surfaceY, nước tới floorY, đáy cát dưới. sun: chùm nắng xiên trong nước
 * (giấy vàng nhạt trong mờ). col: bộ màu nước. Trả về chuỗi nền.
 */
export function shallowWater(W, H, { surfaceY = H * 0.16, floorY = H * 0.8, sun = true, sky = E.skyBlue, col = E.water, sand = E.sand, seed = 6, noSurface = false } = {}) {
  let s = "";
  if (!noSurface) s += rect(-5, -5, W + 10, surfaceY + 10, sky);
  s += gD(rect(-5, noSurface ? -5 : surfaceY, W + 10, H, col.deep), "paperFlat");
  s += gD(rect(-5, (noSurface ? -5 : surfaceY) + 8, W + 10, H, col.face), "paperCut");
  if (sun) {
    let b = "";
    for (const [k, wd] of [[0.18, 0.09], [0.46, 0.07], [0.74, 0.1]]) {
      const x = W * k, top = noSurface ? 0 : surfaceY + 8;
      b += poly([[x, top], [x + W * wd, top], [x + W * wd - W * 0.14, floorY], [x - W * 0.14 - W * 0.02, floorY]]);
    }
    s += gD(pD(b, "#F3EBC6", ' opacity="0.28"'), "paperCut");
  }
  if (!noSurface) {
    const rand = rng(seed);
    let w = "";
    for (let i = 0; i < 5; i++) {
      const x = rand() * (W - 120), len = 70 + rand() * 90, y = surfaceY + 18 + rand() * 24;
      w += pD(`M${r2(x)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y - 6)} ${r2(x + len)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y + 3)} ${r2(x)} ${r2(y)} Z`, col.light, ' opacity="0.8"');
    }
    s += gD(w, "paperCut");
  }
  if (floorY < H) s += gD(pD(tornBand(-20, W + 20, floorY, H + 20, 7, seed + 2), sand.deep), "paperFlat") + gD(pD(tornBand(-20, W + 20, floorY + 8, H + 20, 6, seed + 3), sand.face), "paperCut");
  return s;
}
/** Đáy biển xưa xanh lam không mặt nước (nhìn dưới nước), đáy cát tại floorY. */
export const seabed = (W, H, o = {}) => shallowWater(W, H, { noSurface: true, sun: true, floorY: H * 0.76, ...o });

/** Phiến đá phẳng làm nền (thẻ hoá thạch): lớp sẫm + mặt + vài vân. */
export function stoneSlab(W, H, col = CL[3], { seed = 5 } = {}) {
  const rand = rng(seed);
  let s = rect(-5, -5, W + 10, H + 10, col.deep);
  s += gD(pD(blob([[W * 0.04, H * 0.06], [W * 0.5, H * 0.02], [W * 0.96, H * 0.05], [W * 0.98, H * 0.5], [W * 0.95, H * 0.95], [W * 0.5, H * 0.98], [W * 0.05, H * 0.94], [W * 0.02, H * 0.5]]), col.face), "paperFlat");
  let v = "";
  for (let i = 0; i < 6; i++) {
    const x = rand() * W * 0.8, y = H * 0.1 + rand() * H * 0.8, L = W * (0.15 + rand() * 0.25);
    v += pD(`M${r2(x)} ${r2(y)} Q${r2(x + L / 2)} ${r2(y - 8)} ${r2(x + L)} ${r2(y + 3)} Q${r2(x + L / 2)} ${r2(y - 2)} ${r2(x)} ${r2(y)} Z`, col.light, ' opacity="0.6"');
  }
  return s + gD(v, "paperCut");
}

// ---------------------------------------------------------------------------
// VŨ TRỤ
export const youngSun = (cx, cy, r) => starDisc(cx, cy, r, { face: "#F2B94E", deep: "#D08A2E", light: "#F9DE95", halo: "#F0C873" }, { halo: 1.9 });

/** Đĩa bụi dẹt nghiêng quanh (cx, cy): nhiều dải elip nâu trong mờ + hạt đá + chấm băng. front = chỉ nửa trước. */
export function dustDisc(cx, cy, rx, ry, { seed = 7, rot = -8, part = "all", bits = 60 } = {}) {
  const rand = rng(seed);
  const half = (rr, k) => {
    // part: back = nửa trên (sau Mặt Trời), front = nửa dưới
    if (part === "all") return ell(0, 0, rr, rr * k, "#000");
    const a = part === "back" ? `M${-rr} 0 A${rr} ${rr * k} 0 0 1 ${rr} 0 Z` : `M${-rr} 0 A${rr} ${rr * k} 0 0 0 ${rr} 0 Z`;
    return `<path d="${a}" fill="#000"/>`;
  };
  const k = ry / rx;
  let bands = "";
  const cols = [[E.dustDeep, 0.55], [E.dust, 0.6], [E.dustLight, 0.5], [E.dust, 0.55], [E.dustLight, 0.45]];
  cols.forEach(([c, op], i) => {
    const rr = rx * (1 - i * 0.15);
    bands += half(rr, k).replace('fill="#000"', `fill="${c}" opacity="${op}"`);
  });
  // lỗ giữa (vùng Mặt Trời)
  let dots = "";
  for (let i = 0; i < bits; i++) {
    const a = rand() * Math.PI * 2;
    if (part === "back" && Math.sin(a) > 0) continue;
    if (part === "front" && Math.sin(a) < 0) continue;
    const rr = rx * (0.3 + rand() * 0.68);
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr * k;
    const ice = rand() < 0.3;
    dots += ice ? cD(x, y, 3 + rand() * 3, E.ice) : cD(x, y, 3 + rand() * 6, rand() < 0.5 ? E.rock.face : E.rock.light);
  }
  return gD(tf(cx, cy, bands, { rot }), "paperCut") + gD(tf(cx, cy, dots, { rot }), "paperFlat");
}
/** Các mảnh đá nhỏ rải (để tả đá bay, mảnh văng). */
export function rockBits(pts, { col = E.rock, seed = 4 } = {}) {
  return pts.map(([x, y, r], i) => rockChunk(x, y, r, r * 0.8, col, { seed: seed + i * 3, sharp: i % 2 === 0, n: 7 })).join("");
}

/** Quả cầu nóng chảy: đỏ cam, mảng vỏ sẫm nứt, vệt dung nham sáng. */
export function moltenBall(cx, cy, R, { seed = 11, plates = 7, glow = true } = {}) {
  const rand = rng(seed), id = uid("molt");
  let s = "";
  if (glow) s += gD(cD(cx, cy, R * 1.2, "#E8834A", ' opacity="0.3"'), "paperCut") + gD(cD(cx, cy, R * 1.09, "#F0A55E", ' opacity="0.45"'), "paperCut");
  s += gD(cD(cx, cy, R, E.molten.deep));
  s += gD(cD(cx - R * 0.03, cy - R * 0.03, R * 0.95, E.molten.face), "paperFlat");
  let pl = "", veins = "";
  for (let i = 0; i < plates; i++) {
    const a = rand() * 360, d = R * (0.2 + rand() * 0.7), [px, py] = at(cx, cy, d, a), r = R * (0.12 + rand() * 0.14);
    const pts = [];
    for (let j = 0; j < 7; j++) pts.push(at(px, py, r * (0.7 + rand() * 0.5), j * 51 + rand() * 20));
    pl += pD(poly(pts), E.crustDark, ' opacity="0.75"');
  }
  for (let i = 0; i < 6; i++) {
    const a = rand() * 360, [x, y] = at(cx, cy, R * rand() * 0.8, a), L = R * (0.25 + rand() * 0.3), b = rand() * 180;
    const [x2, y2] = at(x, y, L, b);
    veins += pD(`M${r2(x)} ${r2(y)} Q${r2((x + x2) / 2 + 10)} ${r2((y + y2) / 2 - 12)} ${r2(x2)} ${r2(y2)} Q${r2((x + x2) / 2 + 2)} ${r2((y + y2) / 2 - 2)} ${r2(x)} ${r2(y)} Z`, E.molten.glow);
  }
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * 0.95)}"/></clipPath></defs><g clip-path="url(#${id})">${gD(pl, "paperCut")}${gD(veins, "paperCut")}</g>`;
  s += gD(cD(cx - R * 0.35, cy - R * 0.38, R * 0.2, E.molten.light, ' opacity="0.7"'), "paperCut");
  return s;
}
/**
 * Quả cầu hành tinh nhìn từ vũ trụ. kind: molten | ice | grey | rainy | bluebrown.
 */
export function planetBall(cx, cy, R, kind = "grey", { seed = 13 } = {}) {
  if (kind === "molten") return moltenBall(cx, cy, R, { seed });
  const rand = rng(seed), id = uid("pl");
  const c = kind === "ice" ? E.iceBall : kind === "bluebrown" ? { face: "#5E8FB0", deep: "#3F6E8E", light: "#8DB6CF" } : E.rock;
  let s = gD(cD(cx, cy, R, c.deep)) + gD(cD(cx - R * 0.03, cy - R * 0.03, R * 0.95, c.face), "paperFlat");
  let inner = "";
  if (kind === "ice") {
    for (let i = 0; i < 5; i++) {
      const [x, y] = at(cx, cy, R * rand() * 0.7, rand() * 360), L = R * (0.3 + rand() * 0.35), a = rand() * 180;
      const [x2, y2] = at(x, y, L, a), [xm, ym] = at((x + x2) / 2, (y + y2) / 2, 14, a + 90);
      inner += pD(`M${r2(x)} ${r2(y)} L${r2(xm)} ${r2(ym)} L${r2(x2)} ${r2(y2)} L${r2(xm + 4)} ${r2(ym + 5)} Z`, c.crack);
    }
    for (let i = 0; i < 4; i++) inner += cD(...at(cx, cy, R * rand() * 0.7, rand() * 360), R * (0.08 + rand() * 0.1), c.light, ' opacity="0.7"');
  } else if (kind === "bluebrown") {
    for (let i = 0; i < 4; i++) {
      const [px, py] = at(cx, cy, R * (0.2 + rand() * 0.6), rand() * 360), pts = [];
      for (let j = 0; j < 8; j++) pts.push(at(px, py, R * (0.14 + rand() * 0.14), j * 45));
      inner += pD(blob(pts), "#9A7B55");
    }
  } else {
    for (let i = 0; i < 7; i++) {
      const [x, y] = at(cx, cy, R * rand() * 0.8, rand() * 360), r = R * (0.05 + rand() * 0.09);
      inner += cD(x + 2, y + 2, r, c.deep, ' opacity="0.7"') + cD(x, y, r * 0.8, c.light, ' opacity="0.6"');
    }
  }
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * 0.95)}"/></clipPath></defs><g clip-path="url(#${id})">${gD(inner, "paperCut")}</g>`;
  s += gD(cD(cx - R * 0.35, cy - R * 0.38, R * 0.18, "#FFFFFF", ' opacity="0.22"'), "paperCut");
  if (kind === "rainy") {
    s += rainSheet(cx - R * 1.05, cx + R * 1.05, cy - R * 0.55, cy + R * 1.1, { n: 26, seed, col: "#C9D6DC", len: R * 0.22, w: 5 });
    for (const [a, k] of [[-150, 0.9], [-110, 1.05], [-60, 0.95], [-20, 0.85], [200, 0.8]]) {
      const [x, y] = at(cx, cy, R * 0.92, a);
      s += greyCloud(x, y + R * 0.1, R * 0.75 * k, { seed: seed + a, col: "#8E8A86", deep: "#6E6A66", light: "#ABA7A2" });
    }
  }
  return s;
}
/** Quả cầu bổ đôi nóng chảy: mặt cắt cam đỏ, giọt sắt xám rơi dần về giữa (dày ở giữa). */
export function moltenHalf(cx, cy, R, { seed = 21, core = 0.32, drops = 22 } = {}) {
  const rand = rng(seed);
  let s = gD(cD(cx, cy, R * 1.18, "#E8834A", ' opacity="0.3"'), "paperCut");
  // nửa mặt cầu thò sau bên phải
  s += gD(cD(cx + R * 0.1, cy, R, E.molten.deep));
  s += gD(cD(cx, cy, R, E.molten.deep), "paperFlat") + gD(cD(cx, cy, R * 0.94, E.molten.face), "paperCut");
  s += gD(cD(cx, cy, R * 0.72, mix(E.molten.face, E.molten.light, 0.35), ' opacity="0.8"'), "paperCut");
  s += gD(cD(cx, cy, R * core, E.iron.deep), "paperFlat") + gD(cD(cx - 3, cy - 3, R * core * 0.9, E.iron.face), "paperCut");
  let d = "";
  for (let i = 0; i < drops; i++) {
    const rr = R * (core + 0.04 + Math.pow(rand(), 1.3) * (0.86 - core)), a = rand() * 360, [x, y] = at(cx, cy, rr, a);
    const r = R * (0.03 + rand() * 0.03) * (1.2 - rr / R * 0.5);
    // giọt thuôn về phía giữa
    const [tx, ty] = at(x, y, r * 1.8, a + 180);
    d += pD(`M${r2(tx)} ${r2(ty)} Q${r2(x + Math.cos((a + 90) * Math.PI / 180) * r * 1.3)} ${r2(y + Math.sin((a + 90) * Math.PI / 180) * r * 1.3)} ${r2(x + Math.cos(a * Math.PI / 180) * r)} ${r2(y + Math.sin(a * Math.PI / 180) * r)} Q${r2(x + Math.cos((a - 90) * Math.PI / 180) * r * 1.3)} ${r2(y + Math.sin((a - 90) * Math.PI / 180) * r * 1.3)} ${r2(tx)} ${r2(ty)} Z`, E.iron.face);
  }
  s += gD(d, "paperFlat");
  return s;
}
/** Loé sáng va chạm: vầng vàng trắng nhiều cánh tròn (không tia nhọn) + mảnh văng. */
export function impactFlash(x, y, r, { seed = 5, bits = 8, dir = -90 } = {}) {
  const rand = rng(seed);
  let s = gD(cD(x, y, r * 1.5, "#F6C66C", ' opacity="0.35"'), "paperCut");
  const pts = [];
  for (let i = 0; i < 14; i++) pts.push(at(x, y, r * (i % 2 ? 0.62 : 1), i * (360 / 14) + rand() * 6));
  s += gD(pD(blob(pts), "#F6D27A"), "paperFlat") + gD(cD(x, y, r * 0.5, "#FFF6DC"), "paperCut");
  const bp = [];
  for (let i = 0; i < bits; i++) {
    const a = dir + (rand() - 0.5) * 150, d = r * (1.4 + rand() * 1.4);
    bp.push([...at(x, y, d, a), r * (0.08 + rand() * 0.1)]);
  }
  return s + rockBits(bp, { col: E.molten, seed });
}
/** Mặt Trăng xám có hố. */
export function moonBall(cx, cy, r, { seed = 17, craters = 5 } = {}) {
  const rand = rng(seed), c = E.moon;
  let s = gD(cD(cx, cy, r, c.deep)) + gD(cD(cx - r * 0.04, cy - r * 0.04, r * 0.94, c.face), "paperFlat");
  let h = "";
  for (let i = 0; i < craters; i++) {
    const [x, y] = at(cx, cy, r * (0.15 + rand() * 0.6), rand() * 360), rr = r * (0.09 + rand() * 0.12);
    h += cD(x, y, rr, c.crater) + cD(x - rr * 0.15, y - rr * 0.15, rr * 0.7, c.face);
  }
  return s + gD(h, "paperCut");
}

// ---------------------------------------------------------------------------
// CẢNH TRÁI ĐẤT NON
/**
 * Đất đá sẫm dưới trời xưa. o: sky (tone), gy (mặt đất), volcanoes [[x, w, h, steam|ash]], rain (bool hoặc
 * {x0,x1}), pools [[x, w]] vùng trũng đọng nước, sea {y} (biển rộng ở xa), cracks (khe nứt dung nham), cloud.
 */
export function earlyLand(W, H, { sky = "grey", gy = H * 0.66, volcanoes = [], rain = false, pools = [], sea = null, cracks = 0, clouds = 2, seed = 7, dryCracks = 0 } = {}) {
  const rand = rng(seed);
  let s = earlySky(W, gy, sky);
  if (clouds) for (let i = 0; i < clouds; i++) s += greyCloud(W * (0.2 + (i / Math.max(1, clouds - 1)) * 0.6) + (rand() - 0.5) * 60, H * (0.1 + rand() * 0.06), W * (0.38 + rand() * 0.1), { seed: seed + i });
  if (sea) s += waveSea(W, sea.y, gy + 30, { col: sea.col ?? E.pool, seed, waves: 6 });
  // đồi xa
  s += gD(pD(tornBand(-20, W + 20, gy - H * 0.05, H + 20, 18, seed + 4, 90), E.ground.light), "paperFlat");
  for (const v of volcanoes) {
    const [x, w, h, kind] = v;
    s += volcano(x, gy + 10, w, h, { steam: false, ash: kind === "ash", col: E.rockDark, seed: seed + Math.round(x) });
    if (kind === "steam") s += steamColumn(x, gy + 10 - h, h * 1.1, w * 0.3, seed + Math.round(x));
    if (kind === "lava") s += lavaStream(x + w * 0.02, gy + 10 - h, x + w * 0.28, gy + 4, Math.max(8, w * 0.045), seed);
  }
  s += gD(pD(tornBand(-20, W + 20, gy, H + 20, 8, seed + 5), E.ground.deep), "paperE");
  s += gD(pD(tornBand(-20, W + 20, gy + 8, H + 20, 7, seed + 6), E.ground.face), "paperCut");
  // đá lổn nhổn
  let st = "";
  for (let i = 0; i < 7; i++) {
    const x = rand() * W, y = gy + 30 + rand() * (H - gy - 40), r = 10 + rand() * 18;
    st += rockChunk(x, y, r * 1.4, r, E.rockDark, { seed: seed + 30 + i, sharp: true, n: 7, light: true });
  }
  for (const [x, w] of pools) {
    const y = gy + (H - gy) * 0.5;
    s += gD(ell(x, y + 4, w / 2, (H - gy) * 0.18, E.ground.deep), "paperFlat") + gD(ell(x, y, w / 2 * 0.94, (H - gy) * 0.15, E.pool.face), "paperCut") + gD(ell(x - w * 0.1, y - 4, w * 0.25, (H - gy) * 0.04, E.pool.light, ' opacity="0.8"'), "paperCut");
  }
  s += st;
  for (let i = 0; i < cracks; i++) {
    const x = W * (0.12 + i * (0.76 / Math.max(1, cracks - 1))), y = gy + 20 + (i % 2) * 40;
    s += lavaCrack(x, y, W * 0.22, seed + i);
  }
  for (let i = 0; i < dryCracks; i++) {
    const x = rand() * W * 0.8, y = gy + 30 + rand() * (H - gy - 60);
    s += gD(pD(poly([[x, y], [x + 60, y + 10], [x + 120, y + 4], [x + 122, y + 10], [x + 60, y + 18], [x, y + 6]]), E.ground.deep), "paperCut");
  }
  if (rain) {
    const r = rain === true ? { x0: 0, x1: W } : rain;
    s += rainSheet(r.x0, r.x1, H * 0.16, H, { n: Math.round((r.x1 - r.x0) / 18), seed, col: "#C9D6DC", len: H * 0.09, w: 5 });
  }
  return s;
}
/** Cột hơi nước trắng cao (cụm tròn nở dần). */
export function steamColumn(x, y, h, w, seed = 5) {
  const rand = rng(seed);
  let b = "", f = "";
  for (let i = 0; i < 10; i++) {
    const t = i / 9, cy = y - t * h, cx = x + Math.sin(t * 2.6) * w * 0.35 + (rand() - 0.5) * w * 0.2, r = w * (0.35 + t * 0.55) * (0.85 + rand() * 0.25);
    b += cD(cx + 4, cy + 5, r, "#D9D6CF");
    f += cD(cx, cy, r, SC.steam);
  }
  return gD(b, "paperFlat") + gD(f, "paperCut");
}
/** Khe nứt dài phun dung nham: rãnh sẫm + dải cam đỏ + cột khói xám. */
export function lavaCrack(x, y, L, seed = 3, { smoke = true } = {}) {
  const rand = rng(seed), pts = [], pb = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, xx = x - L / 2 + t * L, yy = y + Math.sin(t * 5 + seed) * 6;
    const w = 7 + Math.sin(t * Math.PI) * 10;
    pts.push([xx, yy - w]);
    pb.push([xx, yy + w * 0.6]);
  }
  let s = gD(pD(poly([...pts, ...pb.reverse()]), LY.magma.deep), "paperFlat");
  const core = pts.map(([a, b], i) => [a, b + 6]);
  s += gD(pD(poly([...core, ...core.slice().reverse().map(([a, b]) => [a, b + 7])]), LY.magma.light), "paperCut");
  if (smoke) s += ashCloud(x + (rand() - 0.5) * L * 0.3, y - 10, L * 0.32, L * 0.7, seed);
  return s;
}

// ---------------------------------------------------------------------------
// SỰ SỐNG
/** Sinh vật tí hon: kind round | rod. (x, y) tâm, r cỡ. */
export function microbe(x, y, r, kind = "round", { col = E.microbeG, rot = 0 } = {}) {
  if (kind === "round") return gD(cD(x + 2, y + 3, r, col.deep), "paperFlat") + gD(cD(x, y, r * 0.88, col.face), "paperCut") + gD(cD(x + r * 0.15, y - r * 0.1, r * 0.28, col.dot), "paperCut");
  const L = r * 2.4, cap = (dx, dy, k, fill) => pD(`M${r2(-L / 2 + r * k)} ${r2(-r * k)} L${r2(L / 2 - r * k)} ${r2(-r * k)} A${r2(r * k)} ${r2(r * k)} 0 0 1 ${r2(L / 2 - r * k)} ${r2(r * k)} L${r2(-L / 2 + r * k)} ${r2(r * k)} A${r2(r * k)} ${r2(r * k)} 0 0 1 ${r2(-L / 2 + r * k)} ${r2(-r * k)} Z`, fill, ` transform="translate(${dx} ${dy})"`);
  let s = gD(tf(x, y, cap(2, 3, 1, col.deep), { rot }), "paperFlat") + gD(tf(x, y, cap(0, 0, 0.86, col.face), { rot }), "paperCut");
  s += gD(tf(x, y, cD(-L * 0.18, 0, r * 0.22, col.dot) + cD(L * 0.16, -r * 0.1, r * 0.18, col.dot), { rot }), "paperCut");
  return s;
}
/** Rải n sinh vật tí hon trong hộp (x, y, w, h). */
export function microbes(x, y, w, h, n, { seed = 5, r = 16 } = {}) {
  const rand = rng(seed), pts = [];
  let s = "", tries = 0;
  while (pts.length < n && tries++ < 2000) {
    const px = x + rand() * w, py = y + rand() * h;
    if (pts.some(([a, b]) => Math.hypot(a - px, b - py) < r * 3.2)) continue;
    pts.push([px, py]);
    const kind = rand() < 0.5 ? "round" : "rod";
    s += microbe(px, py, r * (0.8 + rand() * 0.4), kind, { col: rand() < 0.55 ? E.microbeG : E.microbeY, rot: rand() * 180 });
  }
  return s;
}
/** Thảm xanh mỏng trên một đường y(x) từ x0 tới x1. */
export function greenMat(x0, x1, y, { th = 14, seed = 4, f = null } = {}) {
  const yy = f ?? (() => y), wb = wobble(seed, 3, 40);
  const top = (x) => yy(x) - th + wb(x), bot = (x) => yy(x) + 2;
  return gD(pD(bandBetween(x0, x1, (x) => top(x) + 3, (x) => bot(x) + 3), E.mat.deep), "paperFlat") + gD(pD(bandBetween(x0, x1, top, bot), E.mat.face), "paperCut") + gD(pD(bandBetween(x0, x1, top, (x) => top(x) + th * 0.35), E.mat.light, ' opacity="0.8"'), "paperCut");
}
/** Bọt khí tròn nhỏ nổi lên (cột từ (x, y0) lên y1). */
export function bubbles(x, y0, y1, { n = 6, seed = 3, r = 9, spread = 18 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const t = i / Math.max(1, n - 1), y = y0 + (y1 - y0) * t, xx = x + (rand() - 0.5) * spread * 2, rr = r * (0.6 + t * 0.6) * (0.8 + rand() * 0.4);
    s += cD(xx, y, rr, "#E6F1F3", ' opacity="0.9"') + cD(xx - rr * 0.3, y - rr * 0.3, rr * 0.35, "#FFFFFF");
  }
  return gD(s, "paperCut");
}
/**
 * Gò xtrô-ma-tô-lít (cx = giữa chân, gy = chân, w rộng, h cao). cut: nửa phải cắt ra thấy lớp cong như vỏ hành;
 * mat: thảm xanh phủ đỉnh; col: bộ màu đá (fossil = tông hoá thạch).
 */
export function stromatolite(cx, gy, w, h, { cut = false, mat = true, col = E.strom, seed = 5, layers = 7 } = {}) {
  const dome = (k, dy = 0) => `M${r2(cx - w / 2 * k)} ${r2(gy + dy)} C${r2(cx - w / 2 * k)} ${r2(gy - h * 0.7 * k + dy)} ${r2(cx - w * 0.28 * k)} ${r2(gy - h * k + dy)} ${r2(cx)} ${r2(gy - h * k + dy)} C${r2(cx + w * 0.28 * k)} ${r2(gy - h * k + dy)} ${r2(cx + w / 2 * k)} ${r2(gy - h * 0.7 * k + dy)} ${r2(cx + w / 2 * k)} ${r2(gy + dy)} Z`;
  let s = gD(pD(dome(1), col.deep)) + gD(`<g transform="translate(-4 -4)">${pD(dome(1), col.face)}</g>`, "paperFlat");
  const rand = rng(seed);
  // sần
  let bumps = "";
  for (let i = 0; i < 9; i++) {
    const t = rand(), x = cx - w * 0.4 + t * w * 0.8, y = gy - h * (0.15 + rand() * 0.6) * (1 - Math.abs(t - 0.5));
    bumps += cD(x, y, w * (0.02 + rand() * 0.025), col.light, ' opacity="0.55"');
  }
  s += gD(bumps, "paperCut");
  if (cut) {
    const id = uid("strc");
    let bands = "";
    for (let i = 0; i < layers; i++) {
      const k = 0.92 - i * (0.8 / layers);
      bands += pD(dome(k, 0), i % 2 ? col.band : col.deep, i % 2 ? "" : ' opacity="0.55"');
    }
    s += `<defs><clipPath id="${id}"><rect x="${r2(cx)}" y="${r2(gy - h * 1.1)}" width="${r2(w)}" height="${r2(h * 1.2)}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${id})"><g transform="translate(-4 -4)">${gD(pD(dome(1), col.face), "paperCut")}${gD(bands, "paperCut")}</g></g>`;
  }
  if (mat) s += gD(pD(`M${r2(cx - w * 0.38)} ${r2(gy - h * 0.55)} C${r2(cx - w * 0.3)} ${r2(gy - h * 1.06)} ${r2(cx + w * 0.3)} ${r2(gy - h * 1.06)} ${r2(cx + w * 0.38)} ${r2(gy - h * 0.55)} C${r2(cx + w * 0.25)} ${r2(gy - h * 0.86)} ${r2(cx - w * 0.25)} ${r2(gy - h * 0.86)} ${r2(cx - w * 0.38)} ${r2(gy - h * 0.55)} Z`, E.mat.face), "paperFlat");
  return s;
}
/** Bọt biển hình ống: n ống mềm cạnh nhau, miệng ống sẫm. */
export function sponge(x, gy, h, { n = 3, col = E.sponge, seed = 5, lean = 0 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const hh = h * (0.65 + rand() * 0.4) * (i === Math.floor(n / 2) ? 1.1 : 0.9), w = h * 0.24, xx = x + (i - (n - 1) / 2) * w * 1.05;
    const tilt = (i - (n - 1) / 2) * 0.12 + lean;
    const top = [xx + tilt * hh, gy - hh];
    const body = `M${r2(xx - w * 0.45)} ${r2(gy)} C${r2(xx - w * 0.6)} ${r2(gy - hh * 0.5)} ${r2(top[0] - w * 0.55)} ${r2(top[1] + hh * 0.2)} ${r2(top[0] - w * 0.5)} ${r2(top[1])} L${r2(top[0] + w * 0.5)} ${r2(top[1])} C${r2(top[0] + w * 0.55)} ${r2(top[1] + hh * 0.2)} ${r2(xx + w * 0.6)} ${r2(gy - hh * 0.5)} ${r2(xx + w * 0.45)} ${r2(gy)} Z`;
    s += gD(pD(body, col.deep)) + gD(`<g transform="translate(-3 0)">${pD(body, col.face)}</g>`, "paperFlat");
    s += gD(ell(top[0], top[1] + 2, w * 0.5, w * 0.16, col.light) + ell(top[0], top[1] + 4, w * 0.36, w * 0.1, col.hole), "paperCut");
    let dots = "";
    for (let j = 0; j < 4; j++) dots += cD(xx + (rand() - 0.5) * w * 0.5 + tilt * hh * 0.5, gy - hh * (0.2 + j * 0.18), w * 0.06, col.hole, ' opacity="0.5"');
    s += gD(dots, "paperCut");
  }
  return s;
}
/**
 * Bọ ba thuỳ nhìn từ trên: (x, y) tâm, s = dài thân (đầu ở trên khi rot = 0). fossil: tông đá, không mắt sáng,
 * không râu; col tuỳ chọn. legs: chân/râu mảnh thò ra (chỉ khi sống).
 */
export function trilobite(x, y, s, { rot = 0, fossil = false, col = null, legs = true, segs = 8 } = {}) {
  const c = col ?? (fossil ? { face: E.fossilDark.face, deep: E.fossilDark.deep, light: E.fossilDark.light, axis: E.fossilDark.deep, eye: E.fossilDark.deep } : E.trilo);
  const L = 100, Wd = 62;
  let back = "", body = "", detail = "";
  // đầu bán nguyệt
  const head = `M${-Wd / 2} -18 C${-Wd / 2} -46 ${-Wd * 0.3} -52 0 -52 C${Wd * 0.3} -52 ${Wd / 2} -46 ${Wd / 2} -18 L${Wd * 0.46} -14 L${-Wd * 0.46} -14 Z`;
  const thorax = `M${-Wd * 0.46} -16 L${Wd * 0.46} -16 C${Wd * 0.44} 10 ${Wd * 0.36} 26 ${Wd * 0.24} 34 L${-Wd * 0.24} 34 C${-Wd * 0.36} 26 ${-Wd * 0.44} 10 ${-Wd * 0.46} -16 Z`;
  const tail = `M${-Wd * 0.26} 32 L${Wd * 0.26} 32 C${Wd * 0.24} 44 ${Wd * 0.12} 50 0 50 C${-Wd * 0.12} 50 ${-Wd * 0.24} 44 ${-Wd * 0.26} 32 Z`;
  if (!fossil && legs) {
    let lg = "";
    for (let i = 0; i < 6; i++) {
      const yy = -8 + i * 7;
      lg += poly([[Wd * 0.4, yy], [Wd * 0.58, yy + 3], [Wd * 0.58, yy + 6], [Wd * 0.4, yy + 4]]) + poly([[-Wd * 0.4, yy], [-Wd * 0.58, yy + 3], [-Wd * 0.58, yy + 6], [-Wd * 0.4, yy + 4]]);
    }
    lg += poly([[-6, -50], [-4, -50], [-18, -70], [-21, -69]]) + poly([[6, -50], [4, -50], [18, -70], [21, -69]]);
    back += pD(lg, c.deep);
  }
  body += pD(head, c.deep) + pD(thorax, c.deep) + pD(tail, c.deep);
  const face = `<g transform="translate(-1.5 -2) scale(0.96)">${pD(head, c.face)}${pD(thorax, c.face)}${pD(tail, c.face)}</g>`;
  // thuỳ giữa
  detail += pD(`M-9 -44 C-12 -30 -12 -20 -9 -16 L9 -16 C12 -20 12 -30 9 -44 C5 -48 -5 -48 -9 -44 Z`, c.axis);
  detail += pD(`M-9 -15 L9 -15 L6 32 L-6 32 Z`, c.axis);
  for (let i = 0; i < segs; i++) {
    const yy = -12 + i * (44 / segs), ww = Wd * (0.44 - i * 0.022);
    detail += pD(poly([[-ww, yy], [ww, yy], [ww, yy + 2.4], [-ww, yy + 2.4]]), c.deep, ' opacity="0.55"');
  }
  detail += pD(`M-5 36 L5 36 L4 46 L-4 46 Z`, c.axis);
  // mắt
  detail += pD(`M-21 -30 C-26 -34 -24 -40 -18 -38 C-16 -34 -17 -31 -21 -30 Z`, c.eye) + pD(`M21 -30 C26 -34 24 -40 18 -38 C16 -34 17 -31 21 -30 Z`, c.eye);
  if (!fossil) detail += cD(-20, -35, 1.6, "#FFFFFF", ' opacity="0.7"') + cD(20, -35, 1.6, "#FFFFFF", ' opacity="0.7"');
  const k = s / L;
  return gD(tf(x, y, back, { s: k, rot }), "paperFlat") + gD(tf(x, y, body, { s: k, rot }), fossil ? "paperFlat" : "paperE") + gD(tf(x, y, face + detail, { s: k, rot }), "paperCut");
}
/**
 * Cúc đá: vỏ xoắn có gờ (nhìn nghiêng). fossil: hoá thạch tông đá, không xúc tu; sống: vỏ kem sọc nâu, xúc tu ngắn
 * thò ra miệng vỏ (bên dir). (x, y) tâm vỏ, s = đường kính vỏ.
 */
export function ammonite(x, y, s, { fossil = false, dir = 1, col = null, rot = 0 } = {}) {
  const c = col ?? (fossil ? { face: E.fossil.face, deep: E.fossil.deep, stripe: E.fossil.deep, light: E.fossil.light, arm: E.fossil.deep } : E.ammo);
  const R = 50;
  let back = "", body = "", ribs = "";
  if (!fossil) {
    let arms = "";
    for (let i = 0; i < 6; i++) {
      const yy = 18 + i * 5, L = 26 + (i % 3) * 8;
      arms += pD(`M${R * 0.7} ${yy} Q${R * 0.7 + L * 0.6} ${yy + 6} ${R * 0.7 + L} ${yy + 2 + (i % 2) * 6} L${R * 0.7 + L} ${yy + 6 + (i % 2) * 6} Q${R * 0.7 + L * 0.5} ${yy + 12} ${R * 0.7} ${yy + 6} Z`, c.arm);
    }
    arms += pD(`M${R * 0.55} 12 C${R * 0.9} 8 ${R * 1.05} 26 ${R * 0.95} 44 L${R * 0.5} 40 Z`, mix(c.arm, "#000000", 0.12));
    back += arms + cD(R * 0.82, 20, 4, "#2E2620");
  }
  body += cD(0, 0, R, c.deep);
  let shellF = cD(-1.5, -2, R * 0.96, c.face);
  // spiral whorls
  for (let i = 1; i <= 4; i++) {
    const rr = R * (1 - i * 0.2), off = i * 3;
    shellF += cD(-off * 0.5 + 0, -off * 0.3, rr, i % 2 ? c.light : c.face) + cD(-off * 0.5, -off * 0.3, rr * 0.92, i % 2 ? c.face : c.light);
  }
  for (let i = 0; i < 22; i++) {
    const a = i * (360 / 22), [x1, y1] = at(0, 0, R * 0.62, a), [x2, y2] = at(0, 0, R * 0.95, a + 6), [x3, y3] = at(0, 0, R * 0.95, a + 10), [x4, y4] = at(0, 0, R * 0.62, a + 3);
    ribs += poly([[x1, y1], [x2, y2], [x3, y3], [x4, y4]]);
  }
  for (let i = 0; i < 14; i++) {
    const a = i * (360 / 14), [x1, y1] = at(-4, -2, R * 0.28, a), [x2, y2] = at(-4, -2, R * 0.56, a + 8), [x3, y3] = at(-4, -2, R * 0.56, a + 14), [x4, y4] = at(-4, -2, R * 0.28, a + 5);
    ribs += poly([[x1, y1], [x2, y2], [x3, y3], [x4, y4]]);
  }
  const ribCol = fossil ? c.deep : c.stripe;
  const k = s / (2 * R), sx = k * dir;
  return gD(tf(x, y, back, { sx, sy: k, rot }), "paperFlat") + gD(tf(x, y, body, { sx, sy: k, rot }), fossil ? "paperFlat" : "paperE") + gD(tf(x, y, shellF + pD(ribs, ribCol, ' opacity="0.6"') + cD(-6, -3, R * 0.1, c.deep), { sx, sy: k, rot }), "paperCut");
}
/** Sứa trong mờ: chuông + tua dài mảnh (dải giấy tô đặc). */
export function jellyfish(x, y, s, { seed = 3, col = E.jelly } = {}) {
  const rand = rng(seed), R = 50;
  let ten = "";
  for (let i = 0; i < 5; i++) {
    const x0 = -R * 0.7 + i * R * 0.35, L = 90 + rand() * 50, ph = rand() * 6;
    const pts = [], pb = [];
    for (let j = 0; j <= 10; j++) {
      const t = j / 10, xx = x0 + Math.sin(t * 6 + ph) * 8, yy = 4 + t * L, w = 3.5 * (1 - t * 0.7);
      pts.push([xx - w, yy]);
      pb.push([xx + w, yy]);
    }
    ten += poly([...pts, ...pb.reverse()]);
  }
  const bell = `M${-R} 6 C${-R} -40 ${R} -40 ${R} 6 C${R * 0.6} 0 ${R * 0.3} 12 0 6 C${-R * 0.3} 12 ${-R * 0.6} 0 ${-R} 6 Z`;
  const k = s / 100;
  return gD(tf(x, y, pD(ten, col.deep, ' opacity="0.75"'), { s: k }), "paperCut") + gD(tf(x, y, pD(bell, col.deep, ' opacity="0.8"'), { s: k }), "paperFlat") + gD(tf(x, y, pD(bell, col.face, ' opacity="0.85" transform="translate(-1 -2) scale(0.95)"') + ell(-14, -16, 14, 8, col.light), { s: k }), "paperCut");
}
/** San hô cành (giấy cắt): thân và nhánh tròn đầu. */
export function coral(x, gy, h, { col = E.coral, seed = 5 } = {}) {
  const rand = rng(seed);
  let d = "", f = "";
  const branch = (x0, y0, ang, len, w, depth) => {
    const [x1, y1] = at(x0, y0, len, ang);
    const [ax, ay] = at(x0, y0, w, ang + 90), [bx, by] = at(x0, y0, w, ang - 90), [cx, cy] = at(x1, y1, w * 0.8, ang - 90), [ex, ey] = at(x1, y1, w * 0.8, ang + 90);
    d += `<path d="${poly([[ax, ay], [bx, by], [cx, cy], [ex, ey]])}" fill=""/>` + cD(x1, y1, w * 0.8, "");
    f += cD(x1, y1, w * 0.95, "");
    if (depth > 0) {
      branch(x1, y1, ang - 22 - rand() * 14, len * 0.72, w * 0.8, depth - 1);
      branch(x1, y1, ang + 22 + rand() * 14, len * 0.72, w * 0.8, depth - 1);
    }
  };
  branch(x, gy, -90, h * 0.38, h * 0.07, 2);
  const shapes = d.replace(/fill=""/g, `fill="${col.face}"`);
  const tips = f.replace(/fill=""/g, `fill="${col.light}"`);
  return gD(`<g transform="translate(3 4)">${d.replace(/fill=""/g, `fill="${col.deep}"`)}</g>`, "paperFlat") + gD(shapes, "paperCut") + gD(`<g opacity="0.5">${tips}</g>`, "paperCut");
}
/** Vỏ ốc xoắn (ốc biển nhìn nghiêng): (x, y) tâm, s cao. fossil = tông xám. */
export function snailShell(x, y, s, { fossil = false, rot = 0, col = null } = {}) {
  const c = col ?? (fossil ? E.fossil : { face: "#D9B98E", deep: "#AE8C62", light: "#EAD3B0" });
  const k = s / 100;
  const outer = `M-28 30 C-40 10 -30 -20 0 -50 C10 -30 30 -10 32 14 C34 32 14 44 -6 42 C-16 41 -24 37 -28 30 Z`;
  let detail = "";
  for (const [y0, w] of [[-22, 14], [-4, 22], [16, 28]]) detail += pD(`M${-w} ${y0} Q0 ${y0 + 8} ${w} ${y0 - 2} L${w} ${y0 + 3} Q0 ${y0 + 13} ${-w} ${y0 + 5} Z`, c.deep, ' opacity="0.6"');
  detail += pD(`M4 22 C12 18 22 22 22 30 C20 38 8 38 2 32 Z`, fossil ? c.deep : "#8E6A44");
  return gD(tf(x, y, pD(outer, c.deep), { s: k, rot }), "paperFlat") + gD(tf(x, y, `<g transform="translate(-1.5 -2) scale(0.95)">${pD(outer, c.face)}</g>` + detail + ell(-8, -10, 6, 12, c.light, ' opacity="0.7"'), { s: k, rot }), "paperCut");
}

// ---------------------------------------------------------------------------
// HOÁ THẠCH (tông be/xám, nằm trong đá)
/** Xương dài (hai đầu tròn đôi). (x, y) tâm, L dài, rot độ. */
export function boneFossil(x, y, L, { rot = 0, col = E.bone, fat = 1 } = {}) {
  const w = L * 0.09 * fat, e = L * 0.1 * fat;
  const shape = (c) => pD(`M${-L / 2 + e} ${-w}  L${L / 2 - e} ${-w} A${e} ${e} 0 1 1 ${L / 2 - e * 0.2} ${0} A${e} ${e} 0 1 1 ${L / 2 - e} ${w} L${-L / 2 + e} ${w} A${e} ${e} 0 1 1 ${-L / 2 + e * 0.2} 0 A${e} ${e} 0 1 1 ${-L / 2 + e} ${-w} Z`, c);
  return gD(tf(x + 2, y + 3, shape(col.deep), { rot }), "paperFlat") + gD(tf(x, y, shape(col.face), { rot }), "paperCut") + gD(tf(x, y, pD(`M${-L * 0.3} ${-w * 0.5} L${L * 0.3} ${-w * 0.5} L${L * 0.3} ${-w * 0.1} L${-L * 0.3} ${-w * 0.1} Z`, col.light, ' opacity="0.8"'), { rot }), "paperCut");
}
/** Xương đùi khủng long (to, một đầu chỏm tròn lệch). */
export function femurFossil(x, y, L, { rot = 0, col = E.bone } = {}) {
  const d = `M${-L * 0.5} ${-L * 0.06} C${-L * 0.56} ${-L * 0.2} ${-L * 0.38} ${-L * 0.24} ${-L * 0.34} ${-L * 0.1} L${L * 0.34} ${-L * 0.07} C${L * 0.4} ${-L * 0.18} ${L * 0.54} ${-L * 0.14} ${L * 0.52} ${-L * 0.02} C${L * 0.56} ${L * 0.1} ${L * 0.44} ${L * 0.18} ${L * 0.34} ${L * 0.08} L${-L * 0.34} ${L * 0.08} C${-L * 0.4} ${L * 0.18} ${-L * 0.56} ${L * 0.12} ${-L * 0.5} ${-L * 0.06} Z`;
  return gD(tf(x + 3, y + 4, pD(d, col.deep), { rot }), "paperFlat") + gD(tf(x, y, pD(d, col.face) + pD(`M${-L * 0.3} ${-L * 0.035} L${L * 0.3} ${-L * 0.03} L${L * 0.3} 0 L${-L * 0.3} 0 Z`, col.light, ' opacity="0.8"'), { rot }), "paperCut");
}
/** Đốt sống: thân tròn + gai trên. */
export function vertebra(x, y, s, { rot = 0, col = E.bone } = {}) {
  const d = `M-20 0 C-22 -16 22 -16 20 0 C22 16 -22 16 -20 0 Z M-6 -12 L6 -12 L4 -38 L-4 -38 Z M-30 -4 L-18 -6 L-18 4 L-30 2 Z M30 -4 L18 -6 L18 4 L30 2 Z`;
  const k = s / 60;
  return gD(tf(x + 2, y + 3, pD(d, col.deep), { s: k, rot }), "paperFlat") + gD(tf(x, y, pD(d, col.face, ' transform="scale(0.94)"'), { s: k, rot }), "paperCut");
}
/** Xương hàm thú nhỏ có răng. (x, y) tâm, L dài. */
export function jawFossil(x, y, L, { rot = 0, col = E.bone, dir = 1 } = {}) {
  const d = `M-50 -6 C-30 -10 20 -8 44 -14 C52 -16 54 -6 48 -2 C30 8 0 12 -36 14 C-46 22 -60 18 -58 6 C-58 0 -55 -5 -50 -6 Z M-56 4 C-62 -12 -58 -26 -50 -30 L-44 -28 C-50 -18 -50 -8 -46 -2 Z`;
  let teeth = "";
  for (let i = 0; i < 7; i++) {
    const xx = -30 + i * 10, hh = i > 4 ? 8 : 6;
    teeth += poly([[xx, -8], [xx + 6, -8], [xx + 4, -8 - hh], [xx + 1, -8 - hh]]);
  }
  teeth += poly([[36, -12], [44, -14], [44, -26], [40, -24]]);
  const k = L / 120;
  return gD(tf(x + 2, y + 3, pD(d, col.deep) + pD(teeth, col.deep), { sx: k * dir, sy: k, rot }), "paperFlat") + gD(tf(x, y, pD(d, col.face, ' transform="scale(0.96)"') + pD(teeth, "#F6EEDC"), { sx: k * dir, sy: k, rot }), "paperCut");
}
/** Răng nhọn (răng thú hay khủng long). */
export function toothFossil(x, y, s, { rot = 0, col = E.bone } = {}) {
  const d = `M-12 20 C-14 0 -8 -20 4 -34 C6 -18 14 0 12 20 Z`;
  const k = s / 60;
  return gD(tf(x + 2, y + 3, pD(d, col.deep), { s: k, rot }), "paperFlat") + gD(tf(x, y, pD(d, col.face, ' transform="scale(0.94)"') + pD(`M-6 14 C-6 0 -2 -12 2 -22 L4 -18 C0 -6 -2 4 -2 14 Z`, col.light, ' opacity="0.8"'), { s: k, rot }), "paperCut");
}
/** Hoá thạch cá: dáng cá + xương sống, sườn mảnh (mảnh giấy tô đặc). */
export function fishFossil(x, y, L, { rot = 0, col = E.fossilDark, dir = 1 } = {}) {
  const body = `M-50 0 C-30 -22 20 -22 34 -4 L54 -20 L50 0 L54 20 L34 4 C20 22 -30 22 -50 0 Z`;
  let bones = `M-40 -1.5 L40 -1.5 L40 1.5 L-40 1.5 Z `;
  for (let i = 0; i < 9; i++) {
    const xx = -30 + i * 7.5, hh = 14 - Math.abs(i - 3) * 1.6;
    bones += poly([[xx, -1], [xx + 2, -1], [xx + 6, -hh], [xx + 4, -hh]]) + poly([[xx, 1], [xx + 2, 1], [xx + 6, hh], [xx + 4, hh]]);
  }
  const k = L / 110;
  return gD(tf(x, y, pD(body, col.light, ' opacity="0.65"'), { sx: k * dir, sy: k, rot }), "paperCut") + gD(tf(x, y, pD(bones, col.deep) + cD(-38, -4, 3.5, col.deep), { sx: k * dir, sy: k, rot }), "paperCut");
}
/** Hoá thạch lá dương xỉ: trục + lá chét in sẫm. */
export function fernFossil(x, y, L, { rot = -10, col = E.fossilDark } = {}) {
  let d = pD(`M-1.5 50 L1.5 50 L1 -50 L-1 -50 Z`, col.deep);
  for (let i = 0; i < 9; i++) {
    const yy = 40 - i * 10, w = 22 - i * 2;
    d += pD(`M0 ${yy} C${w * 0.4} ${yy - 6} ${w} ${yy - 8} ${w + 2} ${yy - 12} C${w * 0.6} ${yy - 4} ${w * 0.3} ${yy - 1} 0 ${yy - 2} Z`, col.deep) + pD(`M0 ${yy} C${-w * 0.4} ${yy - 6} ${-w} ${yy - 8} ${-w - 2} ${yy - 12} C${-w * 0.6} ${yy - 4} ${-w * 0.3} ${yy - 1} 0 ${yy - 2} Z`, col.deep);
  }
  const k = L / 100;
  return gD(tf(x, y, d, { s: k, rot }), "paperCut");
}
/** Hoá thạch vỏ xoắn (ốc) = snailShell tông đá. */
export const spiralFossil = (x, y, s, o = {}) => snailShell(x, y, s, { fossil: true, ...o });

// ---------------------------------------------------------------------------
// VÁCH ĐÁ (mặt cắt nhiều lớp)
/**
 * Vách đá mặt cắt trong hộp (x, y, w, h). layers: mảng từ DƯỚI lên, mỗi lớp { col, t (độ dày tương đối),
 * items: [[kind, fx, fy, size, opts]] } (fx, fy: 0–1 trong lớp; kind: trilobite | ammonite | snail | bone | femur |
 * jaw | tooth | fish | fern | vertebra | stromatolite | coral | shell). lit: chỉ số lớp sáng (các lớp khác dim) hoặc
 * mảng chỉ số; litItems: { "<lớp>:<chỉ số vật>": true } để chỉ vật sáng/mờ. grass: dải cỏ trên đỉnh. mist: sương che.
 * lines: chỉ số các lớp có đường sẫm mảnh ở mặt trên. fold: hàm uốn f(x) → dy (lớp cong).
 */
export function cliff(x, y, w, h, layers, { lit = null, dimK = 0.62, itemDim = null, grass = false, mist = 0, lines = [], seed = 9, edge = 3, fold = null, sky = null } = {}) {
  const tot = layers.reduce((a, l) => a + (l.t ?? 1), 0);
  const wb = (i) => wobble(seed + i * 7, edge, 60);
  let s = "", acc = 0;
  const bounds = [];
  layers.forEach((l, i) => {
    const t = l.t ?? 1;
    const y1 = y + h - (acc / tot) * h, y0 = y + h - ((acc + t) / tot) * h;
    bounds.push([y0, y1]);
    acc += t;
  });
  const F = fold ?? (() => 0);
  // từ trên xuống để lớp dưới đè mép? Vẽ dưới lên, mỗi lớp là dải từ mép trên của nó tới đáy hộp → lớp trên đè.
  const order = layers.map((l, i) => i).reverse();
  const isLit = (i) => lit === null || (Array.isArray(lit) ? lit.includes(i) : lit === i);
  for (const i of order) {
    const l = layers[i], [y0] = bounds[i], c = isLit(i) ? l.col : dimC(l.col, dimK), f = wb(i);
    const top = (xx) => y0 + f(xx) + F(xx, i), bot = () => y + h + 40;
    s += gD(pD(bandBetween(x, x + w, (xx) => top(xx) + 3, bot), c.deep), i === layers.length - 1 ? "paperE" : "paperFlat");
    s += gD(pD(bandBetween(x, x + w, (xx) => top(xx) + 6, bot), c.face), "paperCut");
    if (lines.includes(i)) s += gD(pD(bandBetween(x, x + w, (xx) => top(xx) + 2, (xx) => top(xx) + 9), "#3A302B"), "paperCut");
  }
  // vân nhạt trong lớp
  layers.forEach((l, i) => {
    const [y0, y1] = bounds[i], c = isLit(i) ? l.col : dimC(l.col, dimK), rand = rng(seed + i * 13);
    let v = "";
    const n = Math.round(w / 260);
    for (let j = 0; j < n; j++) {
      const xx = x + rand() * (w - 120), yy = y0 + (y1 - y0) * (0.35 + rand() * 0.4), L = 60 + rand() * 120;
      v += pD(`M${r2(xx)} ${r2(yy + F(xx, i))} Q${r2(xx + L / 2)} ${r2(yy - 4 + F(xx + L / 2, i))} ${r2(xx + L)} ${r2(yy + F(xx + L, i))} Q${r2(xx + L / 2)} ${r2(yy + 3 + F(xx + L / 2, i))} ${r2(xx)} ${r2(yy + F(xx, i))} Z`, c.light, ' opacity="0.55"');
    }
    s += gD(v, "paperCut");
  });
  // hoá thạch
  layers.forEach((l, i) => {
    const [y0, y1] = bounds[i];
    (l.items ?? []).forEach(([kind, fx, fy, size, o = {}], j) => {
      const px = x + w * fx, py = y0 + (y1 - y0) * fy + F(x + w * fx, i);
      const key = `${i}:${j}`;
      const litThis = itemDim ? !itemDim[key] : isLit(i);
      let frag = fossilItem(kind, px, py, size, o);
      if (!litThis) frag = `<g opacity="0.33">${frag}</g>`;
      else if (o.glow) frag = gD(ell(px, py, size * 0.75, size * 0.6, "#F6C66C", ' opacity="0.45"'), "paperCut") + frag;
      s += frag;
    });
  });
  if (grass) {
    const [y0] = bounds[layers.length - 1], f = wb(layers.length - 1);
    s += gD(pD(bandBetween(x, x + w, (xx) => y0 + f(xx) - 14 + F(xx, layers.length - 1), (xx) => y0 + f(xx) + 8 + F(xx, layers.length - 1)), C.grassDeep), "paperFlat");
    s += gD(pD(bandBetween(x, x + w, (xx) => y0 + f(xx) - 16 + F(xx, layers.length - 1), (xx) => y0 + f(xx) + 2 + F(xx, layers.length - 1)), C.grass), "paperCut");
    let tufts = "";
    const rand = rng(seed + 99);
    for (let xx = x + 10; xx < x + w; xx += 34 + rand() * 30) {
      const yy = y0 + f(xx) - 14 + F(xx, layers.length - 1);
      tufts += poly([[xx - 8, yy + 4], [xx - 2, yy - 16 - rand() * 10], [xx + 2, yy + 2], [xx + 6, yy - 12 - rand() * 8], [xx + 10, yy + 4]]);
    }
    s += gD(pD(tufts, C.grassTop), "paperCut");
  }
  if (mist) s += gD(rect(x - 5, y - 30, w + 10, h + 60, E.mist, ` opacity="${mist}"`), "paperCut") + mistPuffs(x, y, w, h, seed);
  return { svg: s, bounds };
}
function mistPuffs(x, y, w, h, seed) {
  const rand = rng(seed + 5);
  let p = "";
  for (let i = 0; i < 9; i++) p += ell(x + rand() * w, y + rand() * h, w * (0.14 + rand() * 0.12), h * (0.06 + rand() * 0.05), "#FFFFFF", ' opacity="0.5"');
  return gD(p, "paperCut");
}
/** Vẽ một hoá thạch theo tên (dùng trong cliff và thẻ). */
export function fossilItem(kind, x, y, s, o = {}) {
  switch (kind) {
    case "trilobite": return trilobite(x, y, s, { fossil: true, rot: o.rot ?? 0 });
    case "ammonite": return ammonite(x, y, s, { fossil: true, rot: o.rot ?? 0 });
    case "snail": return snailShell(x, y, s, { fossil: true, rot: o.rot ?? -20 });
    case "bone": return boneFossil(x, y, s, { rot: o.rot ?? -8 });
    case "femur": return femurFossil(x, y, s, { rot: o.rot ?? -6 });
    case "jaw": return jawFossil(x, y, s, { rot: o.rot ?? 0 });
    case "tooth": return toothFossil(x, y, s, { rot: o.rot ?? 20 });
    case "fish": return fishFossil(x, y, s, { rot: o.rot ?? 0 });
    case "fern": return fernFossil(x, y, s, { rot: o.rot ?? -70 });
    case "vertebra": return vertebra(x, y, s, { rot: o.rot ?? 0 });
    case "stromatolite": return stromatolite(x, y + s * 0.35, s * 1.3, s * 0.7, { cut: true, mat: false, col: { ...E.fossil, band: E.fossil.light } });
    case "coral": return coral(x, y + s * 0.4, s, { col: { face: E.fossil.face, deep: E.fossil.deep, light: E.fossil.light } });
    case "shell": return shell(x, y, s, { rot: o.rot ?? 0, col: E.fossil.light, deep: E.fossil.deep, rib: E.fossil.face });
    default: return "";
  }
}

/**
 * Lọ nhựa trong trên bàn gỗ, nhìn ngang. layers: [[kind, t]] từ dưới lên (kind: soil | rice); bean: { layer, fx }
 * hạt đậu sát thành lọ ở mặt trên lớp `layer`; lit: chỉ số lớp sáng (khác nhạt); eye: tầm mắt thấp (bàn thấp hơn);
 * extras: "tools" (túi đất, bát gạo, hạt đậu) | "sketch" (giấy ba ô vẽ bút chì).
 */
export function layerJar(W, H, { layers = [["soil", 1], ["rice", 1], ["soil", 1]], bean = { layer: 1 }, lit = null, eye = false, extras = null, jx = null, fill = 0.82, seed = 5 } = {}) {
  const ty = eye ? H * 0.82 : H * 0.74;
  let s = rect(-5, -5, W + 10, ty + 5, "#EEE5D2");
  s += gD(rect(-5, ty, W + 10, H - ty + 10, E.wood.deep), "paperFlat") + gD(rect(-5, ty + 8, W + 10, H - ty, E.wood.face), "paperCut");
  for (let i = 0; i < 3; i++) s += gD(rect(-5, ty + 30 + i * 46, W + 10, 4, E.wood.light, ' opacity="0.6"'), "paperCut");
  const jw = H * (eye ? 0.46 : 0.42), jh = H * (eye ? 0.66 : 0.6), x0 = (jx ?? W * 0.5) - jw / 2, base = ty + 6, top = base - jh;
  // thân lọ
  const body = `M${r2(x0)} ${r2(top + 18)} Q${r2(x0)} ${r2(top + 6)} ${r2(x0 + 12)} ${r2(top + 6)} L${r2(x0 + jw - 12)} ${r2(top + 6)} Q${r2(x0 + jw)} ${r2(top + 6)} ${r2(x0 + jw)} ${r2(top + 18)} L${r2(x0 + jw)} ${r2(base - 16)} Q${r2(x0 + jw)} ${r2(base)} ${r2(x0 + jw - 16)} ${r2(base)} L${r2(x0 + 16)} ${r2(base)} Q${r2(x0)} ${r2(base)} ${r2(x0)} ${r2(base - 16)} Z`;
  s += gD(pD(body, E.jarGlassDeep), "paperE");
  const id = uid("jar");
  s += `<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${id})">`;
  s += rect(x0, top, jw, jh + 10, E.jarGlass);
  const tot = layers.reduce((a, [, t]) => a + t, 0), fillH = (jh - 30) * fill * (tot / Math.max(tot, 3));
  let acc = 0, beanY = null;
  layers.forEach(([kind, t], i) => {
    const c0 = kind === "rice" ? E.rice : E.soil, c = lit === null || lit === i ? c0 : dimC(c0, 0.62);
    const y1 = base - 6 - (acc / tot) * fillH, y0 = base - 6 - ((acc + t) / tot) * fillH, wb = wobble(seed + i * 5, 4, 30);
    s += gD(pD(bandBetween(x0, x0 + jw, (xx) => y0 + wb(xx), () => y1 + 2), c.deep), "paperFlat") + gD(pD(bandBetween(x0, x0 + jw, (xx) => y0 + wb(xx) + 4, () => y1 + 2), c.face), "paperCut");
    // hạt
    const rand = rng(seed + i * 11);
    let gr = "";
    const n = Math.round((jw * (y1 - y0)) / (kind === "rice" ? 260 : 420));
    for (let j = 0; j < n; j++) {
      const gx = x0 + 6 + rand() * (jw - 12), gy = y0 + 8 + rand() * Math.max(2, y1 - y0 - 12);
      gr += kind === "rice" ? ell(gx, gy, 6, 2.6, c.deep, ` transform="rotate(${r2(rand() * 180)} ${r2(gx)} ${r2(gy)})"`) : cD(gx, gy, 2 + rand() * 3, rand() < 0.5 ? c.deep : c.light);
    }
    s += gD(gr, "paperCut");
    if (bean && bean.layer === i) beanY = y0;
    acc += t;
  });
  s += `</g>`;
  if (bean && beanY !== null) {
    const bx = x0 + jw * (bean.fx ?? 0.2), by = beanY + 4;
    s += gD(ell(bx + 2, by + 2, 22, 14, E.bean.deep), "paperFlat") + gD(ell(bx, by, 20, 12.5, E.bean.face), "paperCut") + gD(ell(bx - 6, by - 4, 7, 3.5, E.bean.light), "paperCut");
  }
  // phản quang thành lọ + vành
  s += gD(rect(x0 + jw * 0.08, top + 26, jw * 0.06, jh - 60, "#FFFFFF", ' opacity="0.45"'), "paperCut");
  s += gD(rect(x0 - 6, top, jw + 12, 18, E.jarRim, ' rx="6"'), "paperFlat");
  if (extras === "tools") {
    // túi đất
    const bx = W * 0.14, by = ty + 4;
    s += gD(pD(`M${bx - 56} ${by} L${bx - 46} ${by - 120} Q${bx} ${by - 136} ${bx + 46} ${by - 120} L${bx + 56} ${by} Z`, "#B49A72"), "paperE") + gD(pD(`M${bx - 40} ${by - 112} Q${bx} ${by - 126} ${bx + 40} ${by - 112} Q${bx} ${by - 100} ${bx - 40} ${by - 112} Z`, E.soil.face), "paperCut");
    // bát gạo
    const cx = W * 0.85, cy = ty + 4;
    s += gD(pD(`M${cx - 70} ${cy - 54} L${cx + 70} ${cy - 54} Q${cx + 62} ${cy} ${cx} ${cy} Q${cx - 62} ${cy} ${cx - 70} ${cy - 54} Z`, "#C9D6D6"), "paperE") + gD(ell(cx, cy - 56, 66, 14, E.rice.face), "paperCut");
    s += gD(ell(cx + 6, ty + 44, 20, 12.5, E.bean.face), "paperFlat") + gD(ell(cx, ty + 40, 7, 3.5, E.bean.light), "paperCut");
  }
  if (extras === "sketch") {
    const px = W * 0.83, py = ty + 22, pw = W * 0.26, ph = pw * 0.42;
    s += gD(rect(px - pw / 2, py - ph / 2, pw, ph, E.paper, ` transform="rotate(-4 ${px} ${py})"`), "paperE");
    const cell = pw / 3;
    let sk = "";
    for (let i = 0; i < 3; i++) {
      const cx = px - pw / 2 + cell * (i + 0.5);
      sk += rect(cx - cell * 0.38, py - ph * 0.36, cell * 0.76, ph * 0.72, E.paperShade);
      if (i === 0) for (let j = 0; j < 6; j++) sk += cD(cx - 14 + (j % 3) * 14, py - 6 + Math.floor(j / 3) * 14, 3.5, E.graphite);
      if (i === 1) for (let j = 0; j < 6; j++) sk += ell(cx - 14 + (j % 3) * 14, py - 6 + Math.floor(j / 3) * 14, 5.5, 2.2, E.graphite);
      if (i === 2) sk += ell(cx, py, 13, 8, E.graphite);
    }
    s += gD(`<g transform="rotate(-4 ${px} ${py})">${sk}</g>`, "paperCut");
    // bút chì nằm cạnh
    s += gD(pD(poly([[px - pw / 2, py + ph * 0.75], [px + pw * 0.3, py + ph * 0.7], [px + pw * 0.3, py + ph * 0.84], [px - pw / 2, py + ph * 0.89]]), T.vang_hoe), "paperFlat") + gD(pD(poly([[px + pw * 0.3, py + ph * 0.7], [px + pw * 0.42, py + ph * 0.77], [px + pw * 0.3, py + ph * 0.84]]), "#E8CFA4"), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// THÚ NHỎ, KHỦNG LONG (nhìn nghiêng; (x, gy) giữa chân chạm đất; s = 1 ≈ dài thân 100)
/** Thú nhỏ: kind shrew (chuột chù mõm nhọn) | weasel (giống chồn thân dài) | deerlet (giống hươu nhỏ) | horselet. */
export function smallMammal(x, gy, s = 1, { kind = "shrew", dir = 1, col = null, peep = false } = {}) {
  const c = col ?? (kind === "deerlet" ? { face: "#B08458", deep: "#8A6440", light: "#D2AE84", dark: "#3E2F24" } : kind === "horselet" ? { face: "#8E6E54", deep: "#6C513C", light: "#B2937A", dark: "#3A2C22" } : E.fur);
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  let back = "", body = "", det = "";
  const legs = (pts) => pts.map(([lx, top, w]) => poly([pt(lx - w / 2, top), pt(lx + w / 2, top), pt(lx + w / 2 - 1, 0), pt(lx - w / 2 - 2, 0)])).join("");
  if (kind === "shrew" || kind === "weasel") {
    const L = kind === "weasel" ? 1.25 : 1;
    const bodyP = [pt(-50 * L, -14), pt(-40 * L, -30), pt(0, -36), pt(36 * L, -30), pt(54 * L, -22), pt(74 * L, -16), pt(54 * L, -8), pt(30 * L, -6), pt(-40 * L, -6)];
    back += pD(legs([[-34 * L, -12, 8], [28 * L, -12, 8]]), c.deep);
    back += pD(poly([pt(-48 * L, -16), pt(-90 * L, -10), pt(-92 * L, -6), pt(-48 * L, -10)]), c.deep); // đuôi
    body += pD(blob(bodyP), c.deep);
    det += `<g transform="translate(-1.5 -2)">${pD(blob(bodyP), c.face)}</g>` + pD(blob([pt(-30 * L, -12), pt(0, -10), pt(30 * L, -12), pt(10, -6), pt(-20, -6)]), c.light, ' opacity="0.7"');
    det += pD(legs([[-26 * L, -12, 8], [36 * L, -12, 8]]), c.deep);
    det += cD(X(48 * L), Y(-26), 3.2 * s, c.dark) + cD(X(40 * L), Y(-34), 5 * s, c.light) + cD(X(73 * L), Y(-16), 2.6 * s, c.dark);
  } else {
    const legH = kind === "deerlet" ? 44 : 40;
    const bodyP = [pt(-44, -legH - 4), pt(-40, -legH - 26), pt(0, -legH - 30), pt(38, -legH - 24), pt(44, -legH - 4), pt(0, -legH + 4)];
    const neck = poly([pt(28, -legH - 20), pt(42, -legH - 54), pt(56, -legH - 58), pt(50, -legH - 14)]);
    const head = blob([pt(42, -legH - 60), pt(58, -legH - 66), pt(76, -legH - 52), pt(74, -legH - 46), pt(52, -legH - 46)]);
    back += pD(legs([[-30, -legH, 8], [30, -legH, 8]]), c.deep);
    body += pD(blob(bodyP), c.deep) + pD(neck, c.deep) + pD(head, c.deep);
    det += `<g transform="translate(-1.5 -2)">${pD(blob(bodyP), c.face)}${pD(neck, c.face)}${pD(head, c.face)}</g>`;
    det += pD(legs([[-22, -legH, 8], [38, -legH, 8]]), c.deep);
    det += pD(poly([pt(46, -legH - 62), pt(48, -legH - 78), pt(54, -legH - 64)]), c.deep);
    det += cD(X(60), Y(-legH - 56), 2.8 * s, c.dark);
    det += pD(poly([pt(-44, -legH - 18), pt(-54, -legH - 2), pt(-48, -legH - 2), pt(-40, -legH - 14)]), c.deep);
    if (kind === "deerlet") for (const [dx, dy] of [[-20, -legH - 18], [-4, -legH - 22], [12, -legH - 16]]) det += cD(X(dx), Y(dy), 3.4 * s, c.light);
    else det += pD(poly([pt(36, -legH - 50), pt(46, -legH - 66), pt(50, -legH - 62), pt(42, -legH - 46)]), c.dark, ' opacity="0.7"');
  }
  return gD(back, "paperFlat") + gD(body, "paperE") + gD(det, "paperCut");
}
/** Miệng hang dưới đất (vòm tối) ở (x, gy), rộng w. */
export function burrow(x, gy, w, { col = E.soil } = {}) {
  return gD(pD(`M${x - w * 0.7} ${gy + 4} C${x - w * 0.7} ${gy - w * 0.55} ${x + w * 0.7} ${gy - w * 0.55} ${x + w * 0.7} ${gy + 4} Z`, col.light), "paperFlat") + gD(pD(`M${x - w / 2} ${gy + 2} C${x - w / 2} ${gy - w * 0.42} ${x + w / 2} ${gy - w * 0.42} ${x + w / 2} ${gy + 2} Z`, "#3A2C22"), "paperCut");
}
/** Khủng long cổ dài (sauropod). s = 1 ≈ dài 420, cao 300. neck: up | high (ăn ngọn cây). */
export function sauropod(x, gy, s = 1, { dir = 1, col = E.dinoGreen, neck = "up" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  const leg = (lx, w) => poly([pt(lx - w / 2, -110), pt(lx + w / 2, -110), pt(lx + w / 2, 0), pt(lx - w / 2 - 4, 0)]);
  const bodyP = [pt(-110, -100), pt(-60, -170), pt(20, -180), pt(90, -150), pt(110, -100), pt(40, -76), pt(-60, -80)];
  const tail = poly([pt(-100, -130), pt(-210, -60), pt(-260, -40), pt(-262, -34), pt(-200, -50), pt(-96, -96)]);
  const nk = neck === "high" ? [pt(70, -160), pt(120, -260), pt(150, -330), pt(176, -340), pt(170, -320), pt(140, -250), pt(104, -120)] : [pt(70, -160), pt(130, -230), pt(170, -260), pt(194, -262), pt(186, -244), pt(146, -200), pt(104, -120)];
  const hd = neck === "high" ? blob([pt(150, -350), pt(184, -356), pt(200, -340), pt(176, -330), pt(156, -334)]) : blob([pt(172, -272), pt(206, -276), pt(218, -260), pt(196, -250), pt(176, -254)]);
  const eye = neck === "high" ? pt(178, -346) : pt(198, -266);
  let back = pD(leg(-70, 34) + leg(60, 34), col.deep);
  let body = pD(tail, col.deep) + pD(blob(bodyP), col.deep) + pD(poly(nk), col.deep) + pD(hd, col.deep);
  let face = `<g transform="translate(-2 -3)">${pD(tail, col.face)}${pD(blob(bodyP), col.face)}${pD(poly(nk), col.face)}${pD(hd, col.face)}</g>`;
  face += pD(blob([pt(-70, -110), pt(0, -100), pt(70, -112), pt(30, -84), pt(-40, -86)]), col.light, ' opacity="0.7"');
  face += pD(leg(-40, 34) + leg(86, 34), col.face) + cD(eye[0], eye[1], 4 * s, col.dark);
  return gD(back, "paperFlat") + gD(body, "paperE") + gD(face, "paperCut");
}
/** Khủng long ăn thịt lớn đứng hai chân, miệng khép (hoặc mở khi mouth = "open"). s = 1 ≈ cao 260. */
export function theropod(x, gy, s = 1, { dir = 1, col = E.dinoBrown, mouth = "closed" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  const thigh = (lx) => blob([pt(lx - 22, -150), pt(lx + 26, -156), pt(lx + 20, -100), pt(lx + 4, -70), pt(lx - 14, -96)]);
  const shin = (lx) => poly([pt(lx - 4, -80), pt(lx + 12, -84), pt(lx + 6, -14), pt(lx + 22, -4), pt(lx + 24, 0), pt(lx - 8, 0), pt(lx - 8, -10)]);
  const bodyP = [pt(-60, -150), pt(-20, -190), pt(50, -196), pt(90, -176), pt(80, -130), pt(20, -116), pt(-40, -124)];
  const tail = poly([pt(-50, -170), pt(-170, -160), pt(-220, -150), pt(-170, -142), pt(-50, -132)]);
  const neckP = poly([pt(60, -190), pt(96, -232), pt(118, -230), pt(96, -170)]);
  const head = mouth === "open"
    ? blob([pt(90, -236), pt(130, -258), pt(176, -252), pt(184, -236), pt(140, -234), pt(110, -222)]) + " " + blob([pt(110, -222), pt(150, -226), pt(176, -212), pt(150, -204), pt(112, -208)])
    : blob([pt(90, -236), pt(130, -258), pt(178, -248), pt(184, -228), pt(140, -216), pt(104, -212)]);
  let back = pD(thigh(10) + shin(16), col.deep);
  let body = pD(tail, col.deep) + pD(blob(bodyP), col.deep) + pD(neckP, col.deep) + pD(head, col.deep);
  let face = `<g transform="translate(-2 -3)">${pD(tail, col.face)}${pD(blob(bodyP), col.face)}${pD(neckP, col.face)}${pD(head, col.face)}</g>`;
  face += pD(blob([pt(-30, -140), pt(30, -132), pt(70, -146), pt(30, -120), pt(-20, -126)]), col.light, ' opacity="0.7"');
  face += pD(thigh(-10), col.face) + pD(shin(-4), col.face);
  face += pD(poly([pt(84, -170), pt(100, -158), pt(96, -152), pt(82, -162)]), col.deep); // tay nhỏ
  face += cD(...pt(140, -242), 4.2 * s, col.dark);
  if (mouth === "open") face += pD(blob([pt(118, -224), pt(160, -232), pt(172, -224), pt(150, -216), pt(120, -216)]), "#8E4A3A");
  return gD(back, "paperFlat") + gD(body, "paperE") + gD(face, "paperCut");
}
/** Khủng long nhỏ hai chân cúi người (đào hang): s = 1 ≈ cao 120. */
export function smallDino(x, gy, s = 1, { dir = 1, col = E.dinoGreen, dig = false } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  const bodyP = [pt(-40, -60), pt(-10, -82), pt(30, -80), pt(54, -66), pt(40, -46), pt(-30, -46)];
  const tail = poly([pt(-36, -70), pt(-110, -66), pt(-120, -60), pt(-36, -52)]);
  const neckP = poly([pt(36, -76), pt(62, dig ? -60 : -96), pt(74, dig ? -54 : -94), pt(50, -58)]);
  const head = dig ? blob([pt(60, -64), pt(92, -54), pt(96, -42), pt(70, -42), pt(58, -50)]) : blob([pt(58, -100), pt(90, -104), pt(100, -92), pt(72, -86), pt(58, -88)]);
  const leg = (lx) => poly([pt(lx - 8, -56), pt(lx + 10, -56), pt(lx + 6, -6), pt(lx + 18, -2), pt(lx + 18, 0), pt(lx - 6, 0)]);
  const arm = dig ? poly([pt(40, -58), pt(64, -30), pt(70, -22), pt(62, -20), pt(34, -50)]) : poly([pt(40, -60), pt(56, -48), pt(52, -44), pt(38, -54)]);
  let body = pD(leg(-4), col.deep) + pD(tail, col.deep) + pD(blob(bodyP), col.deep) + pD(neckP, col.deep) + pD(head, col.deep);
  let face = `<g transform="translate(-1.5 -2)">${pD(tail, col.face)}${pD(blob(bodyP), col.face)}${pD(neckP, col.face)}${pD(head, col.face)}</g>` + pD(leg(10), col.face) + pD(arm, col.deep);
  face += cD(...(dig ? pt(80, -54) : pt(80, -98)), 3 * s, col.dark);
  for (let i = 0; i < 4; i++) face += cD(...pt(-20 + i * 16, -74), 3.4 * s, col.light);
  return gD(body, "paperE") + gD(face, "paperCut");
}
/** Bò sát biển thân dài, bốn mái chèo (plesiosaur), bơi ngang. s = 1 ≈ dài 360. */
export function seaReptile(x, y, s = 1, { dir = 1, col = E.dinoGrey } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  const bodyP = [pt(-90, 0), pt(-50, -34), pt(30, -38), pt(80, -18), pt(70, 18), pt(0, 30), pt(-70, 20)];
  const tail = poly([pt(-80, -6), pt(-170, 4), pt(-176, 10), pt(-80, 12)]);
  const neck = poly([pt(60, -24), pt(130, -60), pt(160, -70), pt(166, -60), pt(140, -46), pt(74, -2)]);
  const head = blob([pt(156, -74), pt(190, -76), pt(206, -66), pt(184, -58), pt(160, -60)]);
  const flip = (fx, fy, a, L) => poly([pt(fx - 14, fy), pt(fx + 14, fy), pt(fx + 14 + Math.cos(a) * L, fy + Math.sin(a) * L), pt(fx - 4 + Math.cos(a) * L, fy + Math.sin(a) * L + 8)]);
  let back = pD(flip(30, 10, -0.5, 60) + flip(-60, 10, -0.4, 50), col.deep);
  let body = pD(tail, col.deep) + pD(blob(bodyP), col.deep) + pD(neck, col.deep) + pD(head, col.deep);
  let face = `<g transform="translate(-2 -3)">${pD(tail, col.face)}${pD(blob(bodyP), col.face)}${pD(neck, col.face)}${pD(head, col.face)}</g>`;
  face += pD(blob([pt(-60, 14), pt(0, 22), pt(60, 12), pt(0, 6)]), col.light, ' opacity="0.8"');
  face += pD(flip(40, 16, 0.9, 64) + flip(-50, 16, 1.0, 54), col.face) + cD(...pt(186, -70), 3.6 * s, col.dark);
  return gD(back, "paperFlat") + gD(body, "paperE") + gD(face, "paperCut");
}
/** Thú khổng lồ dáng voi ma mút: thân lông nâu, bướu đầu, ngà cong. s = 1 ≈ cao 300. */
export function mammoth(x, gy, s = 1, { dir = 1, col = E.mammoth } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s, pt = (dx, dy) => [X(dx), Y(dy)];
  const leg = (lx) => poly([pt(lx - 24, -130), pt(lx + 24, -130), pt(lx + 22, 0), pt(lx - 22, 0)]);
  const bodyP = [pt(-120, -110), pt(-110, -210), pt(-20, -250), pt(60, -280), pt(120, -250), pt(130, -170), pt(90, -110), pt(-40, -96)];
  const trunk = poly([pt(120, -210), pt(160, -170), pt(170, -90), pt(160, -40), pt(146, -40), pt(150, -100), pt(140, -160), pt(108, -180)]);
  const tusk = pD(`M${X(130)} ${Y(-170)} Q${X(220)} ${Y(-150)} ${X(200)} ${Y(-240)} Q${X(196)} ${Y(-170)} ${X(126)} ${Y(-158)} Z`, col.tusk);
  let back = pD(leg(-80) + leg(70), col.deep);
  let body = pD(blob(bodyP), col.deep) + pD(trunk, col.deep);
  let face = `<g transform="translate(-2 -3)">${pD(blob(bodyP), col.face)}${pD(trunk, col.face)}</g>` + pD(leg(-50) + leg(100), col.face);
  // tua lông
  let hair = "";
  for (let i = 0; i < 9; i++) {
    const hx = -100 + i * 24;
    hair += poly([pt(hx, -116), pt(hx + 16, -116), pt(hx + 10, -82), pt(hx + 4, -90)]);
  }
  face += pD(hair, col.deep) + pD(blob([pt(-80, -200), pt(0, -236), pt(60, -250), pt(20, -210), pt(-60, -180)]), col.light, ' opacity="0.6"');
  face += pD(blob([pt(80, -230), pt(100, -232), pt(102, -200), pt(84, -196)]), col.deep) + cD(...pt(112, -218), 4.5 * s, col.dark);
  return gD(back, "paperFlat") + gD(body, "paperE") + gD(face + tusk, "paperCut");
}
/** Hộp sọ khủng long hoá đá nửa vùi (nhìn nghiêng, có hốc mắt, răng). (x, gy) chân, s = dài. */
export function dinoSkull(x, gy, s, { dir = 1, col = E.bone } = {}) {
  const k = s / 200, X = (dx) => x + dir * dx * k, Y = (dy) => gy + dy * k, pt = (dx, dy) => [X(dx), Y(dy)];
  const sk = blob([pt(-100, 0), pt(-90, -70), pt(-20, -96), pt(60, -80), pt(100, -40), pt(96, 0)]);
  let s1 = gD(pD(sk, col.deep), "paperE") + gD(`<g transform="translate(-2 -3)">${pD(sk, col.face)}</g>`, "paperCut");
  let holes = cD(...pt(-50, -50), 18 * k, "#5B4A3A") + pD(blob([pt(-10, -60), pt(30, -58), pt(36, -30), pt(0, -26)]), "#5B4A3A") + cD(...pt(70, -40), 9 * k, "#5B4A3A");
  let teeth = "";
  for (let i = 0; i < 7; i++) teeth += poly([pt(10 + i * 12, -6), pt(18 + i * 12, -6), pt(14 + i * 12, 6)]);
  return s1 + gD(holes + pD(teeth, col.light), "paperCut");
}

// ---------------------------------------------------------------------------
// CÂY CỔ
/** Cây dương xỉ thân cột (cây dương xỉ cổ): thân + tán lá xẻ. */
export function treeFern(x, gy, h, { col = E.fern, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = gD(rect(x - h * 0.035, gy - h * 0.7, h * 0.07, h * 0.72, E.soil.deep), "paperFlat");
  let fr = "";
  for (let i = 0; i < 7; i++) {
    const a = -170 + i * 27 + (rand() - 0.5) * 8, L = h * (0.38 + rand() * 0.1), [ex, ey] = at(x, gy - h * 0.7, L, a);
    const [mx, my] = at(x, gy - h * 0.7, L * 0.5, a - 8);
    fr += pD(`M${r2(x)} ${r2(gy - h * 0.7)} Q${r2(mx)} ${r2(my - L * 0.15)} ${r2(ex)} ${r2(ey + L * 0.2)} Q${r2(mx + 6)} ${r2(my + 8)} ${r2(x)} ${r2(gy - h * 0.7 + 10)} Z`, i % 2 ? col.face : col.light);
  }
  return s + gD(fr, "paperFlat");
}
/** Cây lá kim tối (tầng tam giác). */
export function conifer(x, gy, h, { col = E.conifer } = {}) {
  let s = gD(rect(x - h * 0.03, gy - h * 0.22, h * 0.06, h * 0.24, E.soil.deep), "paperFlat");
  for (let i = 0; i < 3; i++) {
    const y0 = gy - h * (0.2 + i * 0.25), w = h * (0.36 - i * 0.08);
    s += gD(pD(poly([[x - w, y0], [x, y0 - h * 0.42], [x + w, y0]]), i % 2 ? col.deep : col.face), "paperFlat");
  }
  return s;
}
/** Bụi dương xỉ thấp (lá xẻ toả). */
export function fernBush(x, gy, h, { col = E.fern, seed = 5 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < 6; i++) {
    const a = -160 + i * 28 + (rand() - 0.5) * 10, L = h * (0.7 + rand() * 0.3), [ex, ey] = at(x, gy, L, a);
    let leaf = pD(`M${r2(x - 3)} ${r2(gy)} Q${r2((x + ex) / 2)} ${r2((gy + ey) / 2 - L * 0.2)} ${r2(ex)} ${r2(ey)} Q${r2((x + ex) / 2 + 4)} ${r2((gy + ey) / 2 - L * 0.1)} ${r2(x + 3)} ${r2(gy)} Z`, col.deep);
    for (let j = 1; j < 6; j++) {
      const t = j / 6, px = x + (ex - x) * t, py = gy + (ey - gy) * t - Math.sin(t * Math.PI) * L * 0.15, ll = L * 0.16 * (1 - t * 0.5);
      leaf += pD(`M${r2(px)} ${r2(py)} L${r2(px - ll * 0.6)} ${r2(py - ll)} L${r2(px + 2)} ${r2(py - 2)} Z M${r2(px)} ${r2(py)} L${r2(px + ll)} ${r2(py - ll * 0.4)} L${r2(px)} ${r2(py + 3)} Z`, i % 2 ? col.face : col.light);
    }
    s += leaf;
  }
  return gD(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// BỜ BIỂN (bài 4)
/**
 * Bờ biển nhìn mặt cắt: đất liền trái-trên với đồi thấp, biển nông bên phải-dưới có đáy cát (vuông hoặc 5:6).
 * state: many | disaster | few | survivors | new | empty. Cùng góc nhìn mọi thẻ.
 */
export function shoreScene(W, H, state = "many", { seed = 8 } = {}) {
  const skyT = { many: E.skyBlue, disaster: "#9E8F72", few: "#A9A8A3", survivors: E.skyBlue, new: E.skyBlue, empty: E.skyBlue }[state];
  const wy = H * 0.42, floor = (xx) => H * 0.86 - Math.max(0, (W * 0.34 - xx)) * 0.55;
  let s = rect(-5, -5, W + 10, wy + 10, skyT);
  if (state === "disaster") {
    s += volcano(W * 0.2, wy - H * 0.04, W * 0.42, H * 0.2, { ash: true, col: E.rockDark, seed });
    s += gD(rect(-5, -5, W + 10, wy, "#6E604C", ' opacity="0.25"'), "paperCut");
  } else if (state !== "few") {
    s += dayCloud(W * 0.7, H * 0.1, W * 0.26, seed);
  } else s += greyCloud(W * 0.55, H * 0.12, W * 0.5, { seed });
  // đồi đất liền bên trái
  s += gD(pD(`M-10 ${wy + 10} L-10 ${wy - H * 0.08} C${W * 0.12} ${wy - H * 0.16} ${W * 0.3} ${wy - H * 0.1} ${W * 0.46} ${wy + 6} Z`, mix(C.grass, "#6E7A5A", state === "few" || state === "disaster" ? 0.5 : 0)), "paperE");
  // nước
  const wc = state === "few" ? E.waterGrey : state === "disaster" ? E.waterMurky : E.water;
  s += gD(rect(-5, wy, W + 10, H, wc.deep), "paperFlat") + gD(rect(-5, wy + 8, W + 10, H, wc.face), "paperCut");
  let w = "";
  for (let i = 0; i < 4; i++) w += pD(`M${W * (0.48 + i * 0.12)} ${wy + 20 + (i % 2) * 14} q30 -6 60 0 q-30 4 -60 0 Z`, wc.light, ' opacity="0.8"');
  s += gD(w, "paperCut");
  // bờ dốc + đáy cát (mặt cắt: đất liền dốc dần xuống đáy biển)
  const fy0 = H * 0.86;
  const top = (xx) => (xx < W * 0.5 ? wy + 4 + (fy0 - wy - 4) * Math.min(1, Math.max(0, (xx - W * 0.16) / (W * 0.34))) : fy0);
  s += gD(pD(bandBetween(-10, W + 10, (xx) => top(xx) - 6, () => H + 20), E.sand.deep), "paperFlat") + gD(pD(bandBetween(-10, W + 10, (xx) => top(xx), () => H + 20), E.sand.face), "paperCut");
  const fy = H * 0.86;
  const rand = rng(seed + 3);
  // cây ven bờ
  if (state === "many") s += treeFern(W * 0.14, wy - H * 0.1, H * 0.2, { seed: 3 }) + treeFern(W * 0.3, wy - H * 0.06, H * 0.16, { seed: 4 });
  if (state === "new") s += conifer(W * 0.12, wy - H * 0.1, H * 0.22) + leafyTree(W * 0.32, wy - H * 0.04, H * 0.18, 5);
  if (state === "survivors") s += fernBush(W * 0.2, wy - H * 0.1, H * 0.08, { seed: 6 });
  const life = (frag) => (state === "disaster" ? `<g opacity="0.45">${frag}</g>` : frag);
  if (state === "many" || state === "disaster") {
    s += life(coral(W * 0.6, fy, H * 0.22, { seed: 2 }) + sponge(W * 0.82, fy, H * 0.14, { n: 3, seed: 3 }) + coral(W * 0.94, fy + 4, H * 0.16, { col: E.coralY, seed: 4 }) + trilobite(W * 0.5, fy + H * 0.04, H * 0.09, { rot: 70 }) + trilobite(W * 0.72, fy + H * 0.06, H * 0.08, { rot: -80 }) + fishSmall(W * 0.62, H * 0.58, H * 0.06, 1) + fishSmall(W * 0.82, H * 0.64, H * 0.05, -1) + fishSmall(W * 0.74, H * 0.52, H * 0.045, 1) + sponge(W * 0.44, fy - H * 0.02, H * 0.08, { n: 2, seed: 6 }));
  }
  if (state === "few") s += snailShell(W * 0.62, fy + H * 0.03, H * 0.06, { rot: -10 }) + sponge(W * 0.84, fy + 2, H * 0.07, { n: 1, seed: 8 });
  if (state === "survivors") {
    for (let i = 0; i < 6; i++) s += snailShell(W * (0.44 + i * 0.1) + (rand() - 0.5) * 20, fy + H * (0.03 + (i % 2) * 0.03), H * 0.055, { rot: -10 + rand() * 20 });
    s += sponge(W * 0.56, fy, H * 0.07, { n: 1, seed: 9 }) + sponge(W * 0.76, fy + 4, H * 0.08, { n: 2, seed: 10 }) + sponge(W * 0.94, fy, H * 0.06, { n: 1, seed: 11 });
  }
  if (state === "new") {
    s += ammonite(W * 0.6, H * 0.6, H * 0.08, { dir: -1 }) + ammonite(W * 0.84, H * 0.52, H * 0.06, { dir: 1 }) + coral(W * 0.92, fy + 4, H * 0.14, { col: { face: "#C98AA8", deep: "#A26582", light: "#E2B3C8" }, seed: 7 });
    s += fishSmall(W * 0.7, H * 0.7, H * 0.07, -1, { face: "#C9A35E", deep: "#A07E3E", light: "#E2C88E" }) + snailShell(W * 0.5, fy + H * 0.04, H * 0.05) + sponge(W * 0.76, fy + 4, H * 0.06, { n: 1, seed: 12, col: { ...E.sponge, face: "#D9B85C", deep: "#B0913A", light: "#EAD08E" } });
  }
  return s;
}
/** Cá nhỏ đơn giản nhìn ngang. */
export function fishSmall(x, y, s, dir = 1, col = E.fish) {
  const X = (dx) => x + dir * dx * s / 100, Y = (dy) => y + dy * s / 100, pt = (a, b) => [X(a), Y(b)];
  const body = blob([pt(-40, 0), pt(-10, -22), pt(30, -16), pt(48, 0), pt(30, 16), pt(-10, 20)]);
  const tail = poly([pt(-36, 0), pt(-62, -20), pt(-56, 0), pt(-62, 20)]);
  return gD(pD(body, col.deep) + pD(tail, col.deep), "paperFlat") + gD(`<g transform="translate(-1 -1.5)">${pD(body, col.face)}</g>` + pD(blob([pt(-10, 4), pt(20, 2), pt(36, 4), pt(10, 12)]), col.light, ' opacity="0.8"') + cD(...pt(30, -4), s * 0.04, "#2E2A24"), "paperCut");
}
/**
 * Bờ biển kỷ Permi (vuông): đất bên trái có khe nứt, biển bên phải có sinh vật. state: erupt | warm | oxygen | empty.
 */
export function permianShore(W, H, state = "erupt", { seed = 12 } = {}) {
  const wy = H * 0.46, fy = H * 0.86;
  const sky = { erupt: "#B8AE9C", warm: "#E3A86A", oxygen: "#B8B2A6", empty: "#B8B2A6" }[state];
  let s = rect(-5, -5, W + 10, wy + 10, sky);
  if (state === "warm") s += starDisc(W * 0.78, H * 0.12, H * 0.05, { face: "#F6D27A", deep: "#E0A84E", light: "#FBE6B0", halo: "#F0C873" }, { halo: 2.2 });
  // đất liền bên trái tới giữa
  s += gD(pD(`M-10 ${wy + 20} L-10 ${wy - H * 0.06} L${W * 0.5} ${wy - H * 0.04} L${W * 0.56} ${wy + 20} Z`, E.ground.deep), "paperE") + gD(pD(`M-10 ${wy + 20} L-10 ${wy - H * 0.05} L${W * 0.5} ${wy - H * 0.03} L${W * 0.54} ${wy + 20} Z`, E.ground.face), "paperCut");
  if (state === "erupt") s += lavaCrack(W * 0.24, wy - H * 0.035, W * 0.34, seed);
  else s += gD(pD(poly([[W * 0.1, wy - H * 0.04], [W * 0.38, wy - H * 0.03], [W * 0.38, wy - H * 0.022], [W * 0.1, wy - H * 0.028]]), E.crustDark), "paperCut");
  const wc = state === "erupt" ? E.water : state === "warm" ? E.waterMurky : E.waterGrey;
  s += gD(rect(-5, wy, W + 10, H, wc.deep), "paperFlat") + gD(rect(-5, wy + 8, W + 10, H, wc.face), "paperCut");
  s += gD(pD(tornBand(-20, W + 20, fy, H + 20, 6, seed), E.sand.deep), "paperFlat") + gD(pD(tornBand(-20, W + 20, fy + 8, H + 20, 5, seed + 1), E.sand.face), "paperCut");
  if (state === "erupt" || state === "warm") {
    s += coral(W * 0.24, fy + 4, H * 0.2, { seed: 2 }) + sponge(W * 0.48, fy + 4, H * 0.12, { n: 3, seed: 3 }) + trilobite(W * 0.68, fy + H * 0.05, H * 0.09, { rot: 75 }) + coral(W * 0.86, fy + 4, H * 0.15, { col: E.coralY, seed: 5 }) + fishSmall(W * 0.62, H * 0.62, H * 0.07, -1) + fishSmall(W * 0.36, H * 0.7, H * 0.055, 1);
    s += bubbles(W * 0.3, H * 0.8, H * 0.56, { n: 5, seed: 3, r: 8 }) + bubbles(W * 0.78, H * 0.82, H * 0.6, { n: 4, seed: 4, r: 7 });
  }
  if (state === "oxygen") s += coral(W * 0.24, fy + 4, H * 0.16, { seed: 2, col: dimC(E.coral, 0.4) }) + sponge(W * 0.6, fy + 4, H * 0.1, { n: 1, seed: 3, col: dimC(E.sponge, 0.35) }) + trilobite(W * 0.8, fy + H * 0.05, H * 0.08, { rot: 75, col: dimC(E.trilo, 0.3) });
  if (state === "empty") s += snailShell(W * 0.42, fy + H * 0.04, H * 0.055, { rot: -12 }) + snailShell(W * 0.74, fy + H * 0.05, H * 0.05, { rot: 10 });
  return s;
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]; SVG vào design/illustrations/lich-su-trai-dat-va-su-song/svg/,
// JPEG vào content/images/own/lich-su-trai-dat-va-su-song/ (--repo); không --repo: <tmpdir>/<label>-render.
export async function run(jobs, label = "sk108") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/lich-su-trai-dat-va-su-song/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/lich-su-trai-dat-va-su-song") : path.join(OUTBASE, "jpg");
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
