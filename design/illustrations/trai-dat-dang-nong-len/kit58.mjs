// SK-110 (designer 2, 05/12, lượt 9): mảnh giấy cắt và máy xuất cho bài 5–8 của Scientist #9 "Trái Đất đang nóng lên"
// (05-nang-luong-tu-anh-nang, 06-nang-luong-tu-gio, 07-nang-luong-tu-dong-nuoc, 08-rung-va-bien-giu-carbon).
// Bài vẽ ở bai5.mjs … bai8.mjs. Designer 1 (bài 1–4) có kit riêng; file này KHÔNG import hay sửa file của designer 1,
// chỉ import (không sửa) mảnh chung đã có của các chủ đề trước:
//   ../di-truyen-va-thich-nghi/kit46.mjs (khung, nền, cây, lá, nắng, mưa, sâu, bướm, chó, chim bay đi; qua đó kit14 SK-108)
//   ../khi-hau-tren-trai-dat/kit14.mjs (dải gió có bản mờ windRibbon, khí ấm bốc lên warmRise, tia nắng sunBeam, dừa, cồn cát, cốc)
//   ../khi-hau-tren-trai-dat/kit57.mjs (con sóng) · ../da-dang-su-song/kit14.mjs (thỏ, dơi treo, dơi bay, nấm, thằn lằn)
//   ../da-dang-su-song/kit58.mjs (dê, khúc gỗ, hòn đá) · ../vong-doi-va-sinh-san/kit58.mjs (bồ công anh, hạt lông, vỏ đậu,
//   phù du, cá hồi) · ../bao-ve-thien-nhien/kit14.mjs (cây to, cây non, tảo bẹ, nhúm cỏ, chim nhỏ bay)
//   ../lich-su-trai-dat-va-su-song/kit14.mjs (mây xám, san hô) · ../he-mat-troi/kit.mjs (quả cầu Trái Đất bộ mảnh chung
//   Discoverer #7: biển xanh, mảng đất tròn méo không giống châu lục nào) · ../he-mat-troi-va-trong-luc/kit58.mjs (mỏm đá
//   biển, trăng tròn) · ../song-ho-va-vong-tuan-hoan-nuoc/river.mjs (mây trắng, núi tuyết)
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp
// giấy chồng và bóng giấy paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG. run() chặn
// stroke/gradient/text/marker. Chuyển động = bản mờ phía sau (ghost), không đầu mũi tên.
//
// Luật riêng (ticket SK-110): giọng không doạ; không người, không tay (thí nghiệm: cốc "treo"); không logo, không chữ
// trên máy; không lửa cao (than âm ỉ chỉ ửng cam); không bản đồ, không châu lục thật; không cảnh săn mồi cận.
//
// Mẫu chung của kit:
//   gasBall / gasBalls     quả bóng khí các-bô-níc xám xanh (hai lớp giấy + chấm sáng) cho bài 8
//   air(A, B, kind)        dải khí: "warm" kem cam, "cool" xanh nhạt, "wind" kem; luôn có bản mờ phía sau chỉ chiều
//   lit(W, H, base, part)  "tô sáng một phần": vẽ cả cảnh, phủ giấy điệp mờ, vẽ lại phần sáng lên trên
//   croc · eagle · hopRabbit · mangoTree · mango · banana · coalLump · greyPebble · ironNail · grassBlades ·
//   seaCucumber · seagrass · sugarDots · cupHang · plainRuler
//   run(jobs, label)       SVG vào design/illustrations/trai-dat-dang-nong-len/svg/, JPEG vào content/images/own/trai-dat-dang-nong-len/
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, T, SC, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, roundWin,
  docLight, dim, tf, G, ribbon, qpts, ringPts, ell2, roundLeaf, dripLeaf, stem, seedling, waterDrop, rain, trunk, canopyBlob,
  litter, sunbeam, grassClump, youngTree, flower5, sunHot, birdAway, birdOver, dog, caterpillar, butterfly, trayTop,
  win, panels, storyCard, think, opt, full, rockLayers,
} from "../di-truyen-va-thich-nghi/kit46.mjs";
import { windRibbon, warmRise, sunBeam, palm, dune, cup } from "../khi-hau-tren-trai-dat/kit14.mjs";
import { wave } from "../khi-hau-tren-trai-dat/kit57.mjs";
import { rabbitA, batHang, batFly, mushroom, lizard } from "../da-dang-su-song/kit14.mjs";
import { goat, log, stone } from "../da-dang-su-song/kit58.mjs";
import { dandelion, fluffSeed, podOpen, plankton } from "../vong-doi-va-sinh-san/kit58.mjs";
import { bigTree, sapling, kelpStalk, grassTuft, songbird } from "../bao-ve-thien-nhien/kit14.mjs";
import { greyCloud, coral } from "../lich-su-trai-dat-va-su-song/kit14.mjs";
import { earth } from "../he-mat-troi/kit.mjs";
import { seaRock, fullMoon } from "../he-mat-troi-va-trong-luc/kit58.mjs";
import { cloud as riverCloud, snowMountains } from "../song-ho-va-vong-tuan-hoan-nuoc/river.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, T, SC, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, roundWin,
  docLight, dim, tf, G, ribbon, qpts, ringPts, ell2, roundLeaf, dripLeaf, stem, seedling, waterDrop, rain, trunk, canopyBlob,
  litter, sunbeam, grassClump, youngTree, flower5, sunHot, birdAway, birdOver, dog, caterpillar, butterfly, trayTop,
  win, panels, storyCard, think, opt, full, rockLayers,
  windRibbon, warmRise, sunBeam, palm, dune, cup, wave, rabbitA, batHang, batFly, mushroom, lizard, goat, log, stone,
  dandelion, fluffSeed, podOpen, plankton, bigTree, sapling, kelpStalk, grassTuft, songbird, greyCloud, coral, earth,
  seaRock, fullMoon, riverCloud, snowMountains,
};

// ---------------------------------------------------------------------------
// Bảng màu (token style E pha màu tự nhiên dịu)
const c3 = (face, deep, light) => ({ face, deep, light });
export { c3 };
export const K = {
  sky: "#C9DDE6", skyPale: "#DCE8EA", skyWarm: "#EFE2C2", skyDusk: "#E8C9A6", night: "#2E4A6E", nightDeep: "#22385A",
  cave: "#3A3F52", caveDeep: "#2A2E3E", caveRock: c3("#5E5A58", "#47433F", "#7A7570"),
  field: c3("#C9A15E", "#A9824A", "#DDBB7E"), fieldWarm: c3("#D69A52", "#B57A3A", "#E8B676"),
  meadow: c3("#8EAA5A", "#6E8A42", "#AEC67C"), meadowPale: "#D6E3BC",
  grass: c3("#6FA84E", "#4F8A3A", "#93C46E"),
  soil: c3("#7A5A3E", "#5E442E", "#94735A"), soilDark: c3("#3E3128", "#2C231C", "#54443A"),
  lake: c3("#4F87A3", "#3A6E8A", "#7FB0C6"), sea: c3("#4F86AA", "#386A8E", "#7FB0CC"), seaDeep: c3("#2E5A7A", "#1F4560", "#3E6E8E"),
  seaPale: c3("#A9CFDC", "#7FB2C6", "#D3E8EF"), foam: "#F4F1EA",
  sand: c3("#E2C994", "#C7AB72", "#F0DDB4"), wetSand: c3("#BFA77A", "#9E875C", "#D3BF96"),
  rock: c3("#A39888", "#827768", "#BDB3A4"), rockDark: c3("#6E6660", "#544D48", "#8A827C"),
  gas: c3("#8FA3AE", "#6C818D", "#B8C7CF"),
  warmAir: "#EFAE6A", coolAir: "#7FB0CC", windAir: "#FBF6EA",
  sun: c3("#F0C24E", "#D59A2E", "#F8DC8A"), beam: "#F6E3A0",
  sugar: "#FFFFFF",
  croc: c3("#6E7B4A", "#4E5934", "#8E9B66"), crocBelly: "#C9C08E",
  eagle: c3("#6A4A32", "#4A3322", "#8C6A4C"), eagleHead: "#C9A060", beakY: "#E2B02E",
  mango: c3("#E8B83A", "#C4922A", "#F4D06A"), mangoLeaf: c3("#3E6E3E", "#2B5230", "#5A8C55"),
  banana: c3("#ECC94A", "#C9A42E", "#F6DE84"), coal: c3("#2A2826", "#141312", "#4A4744"),
  pebble: c3("#9C9A94", "#7A7872", "#BEBCB6"), iron: c3("#8C9296", "#686E72", "#AEB3B6"),
  bark: c3("#7A5B42", "#5C4331", "#94735A"),
  peat: c3("#5A4030", "#3E2C20", "#765644"), peatDry: c3("#8A6A4C", "#6A4E36", "#A6866A"),
  bogMoss: c3("#7E9A4E", "#617D3A", "#9DB86A"), bogRed: c3("#A65A44", "#844232", "#C47A62"),
  mud: c3("#6E6458", "#544B42", "#8A8074"), mudDeep: c3("#4A4A4E", "#38383C", "#5E5E62"),
  seagrass: c3("#5E9A4A", "#447A36", "#82B866"), kelp: c3("#9C7A34", "#7A5C22", "#BC9A54"),
  cucumber: c3("#8A4A3A", "#6A3428", "#A86A58"),
  rice: "#F7F2E4", riceDeep: "#DCD3BC", tile: c3("#C9B79A", "#AE9C80", "#DDCDB4"),
  water: c3("#7FB2C6", "#5E95AE", "#A9CFDC"),
  cloudGrey: { col: "#8E8A86", deep: "#74706C", light: "#A8A4A0" },
};

// ---------------------------------------------------------------------------
// Tiện ích
/** Hai lớp giấy (lớp sẫm lệch dưới + mặt) cho một path. */
export const pp = (d, c, f = "paperE", dx = 2, dy = 3) => gD(pD(d, c.deep, ` transform="translate(${dx} ${dy})"`) + pD(d, c.face), f);
/** Dải đất/nước xé ngang hai lớp. */
export function band(x0, x1, y, yb, c, seed = 3, amp = 6, f = "paperE") {
  return gD(pD(tornBand(x0, x1, y - 6, yb, amp, seed), c.deep), f) + gD(pD(tornBand(x0, x1, y, yb, amp * 0.8, seed + 7), c.face), "paperCut");
}
/** Phủ giấy điệp mờ lên cả khung (cho "tô sáng một phần"). */
export const veil = (x, y, w, h, op = 0.58) => rect(x - 6, y - 6, w + 12, h + 12, T.diep, ` opacity="${op}"`);
/** Vẽ cảnh base(x,y,w,h) rồi phủ giấy mờ và vẽ lại phần part(x,y,w,h) lên trên. */
export const lit = (base, part, op = 0.58) => (x, y, w, h) => base(x, y, w, h) + (part ? veil(x, y, w, h, op) + part(x, y, w, h) : "");

/** Mặt Trời vàng hoè tròn có tia giấy. */
export const sun = (x, y, r, { rays = 12 } = {}) => sunHot(x, y, r, { rays });
/** Mặt Trời tròn không tia (trên cảnh nhỏ). */
export const sunPlain = (x, y, r) => gD(cD(x + 2, y + 3, r, K.sun.deep), "paperE") + gD(cD(x, y, r * 0.93, K.sun.face) + cD(x - r * 0.25, y - r * 0.25, r * 0.36, K.sun.light, ' opacity="0.8"'), "paperCut");
/** Tia nắng: dải giấy vàng mảnh từ S tới D (không đầu nhọn). */
export const beam = (S, D, w = 18, op = 0.75) => sunBeam(S, D, w, { color: K.beam, op, taper: 0.5 });
/** Mây trắng. */
export const cloudW = (cx, cy, w, seed = 3) => riverCloud({ cx, cy, w, color: "#F6F3EC", deep: "#D9D4C8", seed });
/** Mây xám (mưa). */
export const cloudG = (cx, cy, w, seed = 5) => greyCloud(cx, cy, w, { seed, ...K.cloudGrey });

/** Dải khí có bản mờ phía sau chỉ chiều. kind: warm (kem cam) | cool (xanh nhạt) | wind (kem). */
export function air(A, B, kind = "wind", { w = 16, bend = 0, ghosts = 2, op = 0.95 } = {}) {
  const color = kind === "warm" ? K.warmAir : kind === "cool" ? K.coolAir : K.windAir;
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ww = w * 1.8;
  return windRibbon(A, B, { w0: Math.max(3, ww * 0.25), w1: ww, bend, color, ghosts, lag: L * 0.16, op });
}
/** Khí ấm bốc lên: dải kem cam cong đi lên từ (x, yBot) tới yTop, có bản mờ phía dưới. */
export const rise = (x, yBot, yTop, { w1 = 20, bend = 26 } = {}) => air([x, yBot], [x + bend * 0.4, yTop], "warm", { w: w1, bend: bend * 1.6 });

/** Làm trơn đường gấp khúc (Chaikin, giữ hai đầu). */
export function smooth(pts, it = 3) {
  let p = pts;
  for (let k = 0; k < it; k++) {
    const q = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b] = [p[i], p[i + 1]];
      q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    q.push(p[p.length - 1]);
    p = q;
  }
  return p;
}

// ---------------------------------------------------------------------------
// Khí các-bô-níc
/** Quả bóng khí xám xanh (khí các-bô-níc): lớp sẫm lệch + mặt + chấm sáng. */
export function gasBall(x, y, r, { op = 1 } = {}) {
  const o = op < 1 ? ` opacity="${r2(op)}"` : "";
  return gD(cD(x + r * 0.08, y + r * 0.12, r, K.gas.deep, o), "paperFlat") + gD(cD(x, y, r * 0.92, K.gas.face, o) + cD(x - r * 0.3, y - r * 0.32, r * 0.26, K.gas.light, o), "paperCut");
}
export const gasBalls = (pts, r, o) => pts.map(([x, y, k = 1]) => gasBall(x, y, r * k, o)).join("");
/** n quả bóng rải ngẫu nhiên trong hộp, không chồng nhau nhiều. */
export function gasScatter(x0, y0, w, h, n, r, { seed = 3, op = 1 } = {}) {
  const rand = rng(seed), pts = [];
  let tries = 0;
  while (pts.length < n && tries < 400) {
    tries++;
    const p = [x0 + r + rand() * (w - 2 * r), y0 + r + rand() * (h - 2 * r)];
    if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > r * 2.4)) pts.push(p);
  }
  return pts.map(([x, y]) => gasBall(x, y, r * (0.85 + rand() * 0.3), { op })).join("");
}

// ---------------------------------------------------------------------------
// Đất, cỏ, cây
/** Ngọn cỏ dài (dải giấy thuôn), có thể có hạt đường trắng bên trong và nắng làm sáng lá. */
export function grassBlades(x0, x1, gy, h, { n = 7, seed = 4, sugar = false, bright = false, c = K.grass } = {}) {
  const rand = rng(seed);
  let back = "", front = "", dots = "";
  for (let i = 0; i < n; i++) {
    const bx = x0 + ((x1 - x0) * (i + 0.5)) / n + (rand() - 0.5) * (x1 - x0) * 0.04;
    const hh = h * (0.7 + rand() * 0.35), lean = (rand() - 0.5) * h * 0.5;
    const pts = qpts([bx, gy + 4], [bx + lean * 0.2, gy - hh * 0.55], [bx + lean, gy - hh], 12);
    const wd = Math.max(10, (x1 - x0) / n * 0.55);
    const d = ribbon(pts, wd, 2);
    back += pD(d, c.deep, ' transform="translate(3 3)"');
    front += pD(d, bright ? c.light : i % 2 ? c.face : mix(c.face, c.light, 0.3));
    if (sugar) for (let k = 0; k < 3; k++) {
      const t = 0.3 + k * 0.17;
      const p = pts[Math.round(t * (pts.length - 1))];
      dots += ell(p[0] + (rand() - 0.5) * wd * 0.2, p[1], wd * 0.17, wd * 0.14, K.sugar);
    }
  }
  return gD(back, "paperE") + gD(front, "paperCut") + (dots ? gD(dots, "paperFlat") : "");
}
/** Hạt đường trắng nhỏ (chấm hai lớp) tại các điểm. */
export const sugarDots = (pts, r) => gD(pts.map(([x, y]) => ell(x + 1, y + 1.5, r, r * 0.85, "#D9D2C2") + ell(x, y, r * 0.88, r * 0.75, K.sugar)).join(""), "paperFlat");

/** Cây xoài: thân nâu, tán lá xanh thẫm nhiều cụm, quả vàng thuôn treo. */
export function mangoTree(x, gy, h, { fruit = 6, seed = 5 } = {}) {
  let s = trunk(x, gy - h * 0.5, gy, h * 0.1, K.bark, { seed });
  s += pp(`M${r2(x)} ${r2(gy - h * 0.42)} L${r2(x - h * 0.2)} ${r2(gy - h * 0.66)} L${r2(x - h * 0.17)} ${r2(gy - h * 0.68)} L${r2(x + 4)} ${r2(gy - h * 0.48)} Z`, K.bark, "paperFlat");
  s += pp(`M${r2(x)} ${r2(gy - h * 0.45)} L${r2(x + h * 0.22)} ${r2(gy - h * 0.66)} L${r2(x + h * 0.2)} ${r2(gy - h * 0.69)} L${r2(x - 4)} ${r2(gy - h * 0.5)} Z`, K.bark, "paperFlat");
  s += canopyBlob(x, gy - h * 0.7, h * 0.46, h * 0.26, K.mangoLeaf, { seed, n: 9 });
  s += canopyBlob(x - h * 0.18, gy - h * 0.62, h * 0.24, h * 0.14, K.mangoLeaf, { seed: seed + 1, n: 6 });
  s += canopyBlob(x + h * 0.2, gy - h * 0.6, h * 0.24, h * 0.14, K.mangoLeaf, { seed: seed + 2, n: 6 });
  const rand = rng(seed + 9);
  for (let i = 0; i < fruit; i++) {
    const fx = x + ((i + 0.5) / fruit - 0.5) * h * 0.8 + (rand() - 0.5) * h * 0.06, fy = gy - h * (0.46 + rand() * 0.14);
    s += mango(fx, fy, h * 0.045, 80 + (rand() - 0.5) * 30, { stalk: true });
  }
  return s;
}
/** Quả xoài vàng (hình thận thuôn); rot = độ quay trục dài. */
export function mango(x, y, r, rot = 80, { stalk = false } = {}) {
  const d = `M${r2(-r * 1.25)} ${r2(-r * 0.1)} C${r2(-r * 1.3)} ${r2(-r * 0.95)} ${r2(r * 0.4)} ${r2(-r * 1.05)} ${r2(r * 1.15)} ${r2(-r * 0.35)} C${r2(r * 1.5)} ${r2(r * 0.1)} ${r2(r * 1.1)} ${r2(r * 0.95)} ${r2(r * 0.1)} ${r2(r * 0.85)} C${r2(-r * 0.8)} ${r2(r * 0.8)} ${r2(-r * 1.2)} ${r2(r * 0.5)} ${r2(-r * 1.25)} ${r2(-r * 0.1)} Z`;
  let s = "";
  if (stalk) s += gD(rect(-r * 0.08, -r * 2.1, r * 0.16, r * 1.0, K.bark.deep, ` transform="rotate(${r2(rot - 90)})"`), "paperCut");
  s += gD(pD(d, K.mango.deep, ' transform="translate(2 3)"') + pD(d, K.mango.face), "paperE");
  s += gD(ell(-r * 0.3, -r * 0.4, r * 0.45, r * 0.22, K.mango.light, ' opacity="0.8"') + ell(r * 0.85, -r * 0.05, r * 0.22, r * 0.18, "#A9B04A", ' opacity="0.6"'), "paperCut");
  return tf(x, y, s, { rot: rot - 90 });
}
/** Quả chuối vàng chín nằm nghiêng. */
export function banana(x, y, s = 1) {
  const d = "M-160 -10 C-120 60 60 80 160 -30 C170 -42 182 -40 178 -24 C120 80 -110 90 -176 4 C-182 -6 -168 -18 -160 -10 Z";
  let o = gD(pD(d, K.banana.deep, ' transform="translate(3 5)"') + pD(d, K.banana.face), "paperE");
  o += gD(pD("M-150 0 C-100 52 50 62 150 -20 C80 40 -60 42 -150 0 Z", K.banana.light, ' opacity="0.85"'), "paperCut");
  o += gD(pD("M172 -32 L196 -50 L204 -40 L180 -22 Z", "#7A6A3A") + ell(-172, 0, 10, 8, "#4A3E2A"), "paperFlat");
  return tf(x, y, o, { s });
}
/** Cục than đá đen bóng, nhiều mặt cắt. */
export function coalLump(x, y, r, { seed = 3, glow = 0 } = {}) {
  const rand = rng(seed), pts = [];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const rr = r * (0.78 + rand() * 0.3); pts.push([x + Math.cos(a) * rr * 1.15, y + Math.sin(a) * rr * 0.85]); }
  let s = gD(pD(poly(pts.map(([a, b]) => [a + 3, b + 5])), K.coal.deep) + pD(poly(pts), K.coal.face), "paperE");
  let facets = "";
  for (let i = 0; i < 4; i++) {
    const a = pts[i * 2], b = pts[(i * 2 + 1) % 9];
    facets += pD(poly([[x + (rand() - 0.5) * r * 0.3, y - r * 0.1], a, b]), i % 2 ? K.coal.light : "#3A3836", ' opacity="0.9"');
  }
  s += gD(facets, "paperCut");
  s += gD(ell(x - r * 0.35, y - r * 0.38, r * 0.2, r * 0.08, "#8A8784", ' opacity="0.8"'), "paperCut");
  if (glow > 0) s += gD(pD(poly(pts.filter((_, i) => i < 5).map(([a, b]) => [a, b])), "#E07A3A", ` opacity="${r2(glow)}"`) + ell(x + r * 0.2, y + r * 0.2, r * 0.4, r * 0.2, "#F2A85A", ` opacity="${r2(glow * 0.9)}"`), "paperCut");
  return s;
}
/** Hòn cuội xám tròn nhẵn. */
export const greyPebble = (x, y, r) => gD(ell(x + 3, y + 5, r * 1.2, r * 0.82, K.pebble.deep), "paperE") + gD(ell(x, y, r * 1.14, r * 0.76, K.pebble.face) + ell(x - r * 0.35, y - r * 0.3, r * 0.42, r * 0.18, K.pebble.light, ' opacity="0.85"'), "paperCut");
/** Cây đinh sắt xám nằm ngang (mũ tròn dẹt bên trái, mũi nhọn bên phải). */
export function ironNail(x, y, L) {
  const w = L * 0.06;
  const body = `M${r2(x - L * 0.42)} ${r2(y - w)} L${r2(x + L * 0.38)} ${r2(y - w)} L${r2(x + L * 0.5)} ${r2(y)} L${r2(x + L * 0.38)} ${r2(y + w)} L${r2(x - L * 0.42)} ${r2(y + w)} Z`;
  let s = gD(pD(body, K.iron.deep, ' transform="translate(3 5)"') + pD(body, K.iron.face), "paperE");
  s += gD(rect(x - L * 0.5, y - w * 3, L * 0.09, w * 6, K.iron.deep, ' rx="6" transform="translate(3 5)"') + rect(x - L * 0.5, y - w * 3, L * 0.09, w * 6, K.iron.face, ' rx="6"'), "paperE");
  s += gD(rect(x - L * 0.4, y - w * 0.7, L * 0.74, w * 0.5, K.iron.light, ' opacity="0.8"'), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// CON VẬT
/** Cá sấu nhìn nghiêng, mõm quay về dir. s = 1 dài khoảng 600. eyes: open|closed; mouth: 0 (khép) … 1 (há nhẹ). */
export function croc(x, gy, s = 1, { dir = 1, eyes = "open", mouth = 0, c = K.croc, legs = true } = {}) {
  const m = mouth * 22;
  // thân + đuôi (một mảnh thuôn), mõm dài phía phải
  const body = `M-300 -6 C-240 -10 -170 -26 -100 -40 C-40 -52 40 -54 100 -46 C150 -40 180 -34 214 -30 ` +
    `L330 -24 C345 -22 350 -14 340 -10 L222 -8 C180 -4 120 6 60 8 C-20 12 -110 8 -190 2 C-240 -1 -280 -2 -300 -6 Z`;
  const jaw = `M214 -14 L338 ${r2(-6 + m)} C346 ${r2(-4 + m)} 344 ${r2(2 + m)} 334 ${r2(2 + m)} L210 4 Z`;
  let o = "";
  if (legs) {
    const leg = (lx, back) => `M${lx - 18} 0 C${lx - 22} 16 ${lx - 30 + back} 30 ${lx - 40 + back} 34 L${lx + 4 + back} 34 C${lx + 6} 22 ${lx + 14} 10 ${lx + 16} 0 Z`;
    o += gD(pD(leg(-70, -6), c.deep) + pD(leg(130, 6), c.deep), "paperFlat");
  }
  o += gD(pD(jaw, c.deep, ' transform="translate(2 3)"') + pD(jaw, mix(c.face, K.crocBelly, 0.35)), "paperE");
  o += gD(pD(body, c.deep, ' transform="translate(3 4)"') + pD(body, c.face), "paperE");
  // bụng nhạt
  o += gD(pD("M-200 0 C-120 6 0 10 120 2 C160 -2 200 -6 220 -8 C190 4 120 10 40 12 C-60 14 -140 8 -200 0 Z", K.crocBelly, ' opacity="0.8"'), "paperCut");
  // gai lưng: hàng mảnh tam giác sáng
  let sc = "";
  for (let i = 0; i < 13; i++) {
    const t = i / 12, sx = -260 + t * 420, sy = -12 - Math.sin(t * Math.PI) * 38;
    sc += pD(poly([[sx - 9, sy + 4], [sx, sy - 10], [sx + 9, sy + 4]]), c.light);
  }
  o += gD(sc, "paperCut");
  // mắt (u mắt trên đầu) và lỗ mũi
  o += gD(ell(200, -40, 18, 12, c.face) + ell(198, -42, 14, 8, c.light), "paperFlat");
  o += eyes === "open" ? gD(cD(202, -42, 6, "#E8C33A") + rect(201, -47, 2.4, 10, "#1E1B18"), "paperCut") : gD(pD("M188 -42 C196 -37 206 -37 214 -42 C206 -39 196 -39 188 -42 Z", c.deep), "paperCut");
  o += gD(cD(330, -26, 4, c.deep), "paperCut");
  return tf(x, gy - 34 * s * 1.35, o, { sx: s * dir, sy: s * 1.35 });
}

/** Đại bàng nâu. pose: soar (cánh duỗi rộng, nhìn từ dưới chếch) | dive (khép cánh, đầu chúc) | perch (đậu, cánh xếp). s = 1 sải cánh ~ 600. */
export function eagle(x, y, s = 1, { pose = "soar", dir = 1 } = {}) {
  const c = K.eagle;
  let o = "";
  if (pose === "soar") {
    const wing = (k) => {
      // một cánh từ thân ra ngoài, mép sau có các "ngón" lông cánh
      const pts = [[0, -14], [k * 120, -40], [k * 230, -44], [k * 300, -30]];
      let d = `M0 -16 C${k * 80} -46 ${k * 180} -52 ${k * 290} -36 `;
      for (let i = 0; i < 5; i++) { const fx = k * (290 - i * 14), fy = -36 + i * 10; d += `L${k * (310 - i * 12)} ${fy + 6} L${fx - k * 6} ${fy + 12} `; }
      d += `C${k * 180} 34 ${k * 90} 30 0 22 Z`;
      return d;
    };
    o += gD(pD(wing(1), c.deep, ' transform="translate(3 4)"') + pD(wing(1), c.face) + pD(wing(-1), c.deep, ' transform="translate(3 4)"') + pD(wing(-1), c.face), "paperE");
    o += gD(pD("M0 -10 C90 -24 180 -30 250 -26 C180 -14 90 -2 0 2 Z", c.light, ' opacity="0.7"') + pD("M0 -10 C-90 -24 -180 -30 -250 -26 C-180 -14 -90 -2 0 2 Z", c.light, ' opacity="0.7"'), "paperCut");
    // thân, đuôi xoè, đầu
    o += gD(pD("M-22 10 C-28 50 -40 80 -36 96 L36 96 C40 80 28 50 22 10 Z", c.deep), "paperFlat");
    o += gD(ell(0, 4, 30, 60, c.face), "paperE");
    o += gD(cD(0, -58, 24, K.eagleHead) + pD("M-8 -40 L8 -40 L2 -24 L-2 -24 Z", K.beakY), "paperFlat");
  } else if (pose === "dive") {
    // khép cánh, thân chéo, đầu chúc xuống bên phải-dưới
    o += gD(pD("M-150 -110 C-80 -96 40 -20 110 50 C60 30 -40 -30 -120 -70 Z", c.deep, ' transform="translate(3 4)"') + pD("M-150 -110 C-80 -96 40 -20 110 50 C60 30 -40 -30 -120 -70 Z", c.face), "paperE");
    o += gD(pD("M-130 -60 C-60 -40 40 10 100 60 C30 40 -50 0 -120 -40 Z", c.light, ' opacity="0.75"'), "paperCut");
    o += gD(pD("M-150 -110 L-200 -150 L-176 -104 L-206 -112 Z", c.deep), "paperFlat");
    o += gD(ell(70, 30, 60, 30, c.face, ' transform="rotate(38 70 30)"'), "paperE");
    o += gD(cD(118, 72, 22, K.eagleHead) + pD("M130 88 L146 104 L126 98 Z", K.beakY) + cD(122, 68, 3.5, "#1E1B18"), "paperFlat");
  } else {
    // đậu: thân đứng, cánh xếp, đuôi thõng
    o += gD(pD("M-10 120 L-30 210 L30 210 L14 120 Z", c.deep), "paperFlat");
    o += gD(ell(0, 40, 62, 104, c.deep, ' transform="translate(3 4)"') + ell(0, 40, 62, 104, c.face), "paperE");
    o += gD(pD("M-50 -20 C-70 40 -60 110 -20 150 C-30 90 -30 30 -12 -20 Z", c.light, ' opacity="0.65"') + pD("M50 -20 C70 40 60 110 20 150 C30 90 30 30 12 -20 Z", c.deep, ' opacity="0.7"'), "paperCut");
    o += gD(cD(0, -70, 40, K.eagleHead), "paperE");
    o += gD(pD("M28 -78 C52 -76 62 -62 54 -48 C48 -56 40 -60 26 -60 Z", K.beakY) + cD(14, -78, 5, "#1E1B18"), "paperFlat");
    o += gD(rect(-26, 138, 14, 26, K.beakY) + rect(12, 138, 14, 26, K.beakY), "paperFlat");
  }
  return tf(x, y, o, { sx: s * dir, sy: s });
}

/** Thỏ nâu đang nhảy (thân nghiêng lên, bản mờ phía sau). */
export function hopRabbit(x, gy, s = 1, { ghosts = 2, dir = 1 } = {}) {
  let o = "";
  for (let i = ghosts; i >= 1; i--) o += `<g opacity="${r2(0.22 + 0.12 * (ghosts - i))}">${tf(x - dir * i * 120 * s, gy + i * 34 * s, rabbitA(0, 0, s, { dir }), { rot: -dir * 14 })}</g>`;
  o += tf(x, gy - 60 * s, rabbitA(0, 0, s, { dir }), { rot: -dir * 18 });
  return o;
}

/** Hải sâm nhỏ bò trên bùn. */
export function seaCucumber(x, y, s = 1) {
  const c = K.cucumber;
  let o = gD(pD("M-90 0 C-90 -30 -40 -40 20 -36 C70 -32 96 -18 96 0 C96 14 70 18 20 18 C-40 18 -90 18 -90 0 Z", c.deep, ' transform="translate(3 4)"') + pD("M-90 0 C-90 -30 -40 -40 20 -36 C70 -32 96 -18 96 0 C96 14 70 18 20 18 C-40 18 -90 18 -90 0 Z", c.face), "paperE");
  let b = "";
  for (let i = 0; i < 7; i++) b += cD(-66 + i * 24, -24 - Math.sin(i) * 3, 6, c.light);
  o += gD(b, "paperCut");
  return tf(x, y, o, { s });
}
/** Đồng cỏ biển: lá dài mảnh đung đưa trên đáy. */
export function seagrass(x0, x1, gy, h, { n = 12, seed = 5, c = K.seagrass } = {}) {
  const rand = rng(seed);
  let back = "", front = "";
  for (let i = 0; i < n; i++) {
    const bx = x0 + ((x1 - x0) * (i + 0.5)) / n + (rand() - 0.5) * 10, hh = h * (0.65 + rand() * 0.4), sway = (rand() - 0.3) * h * 0.35;
    const pts = qpts([bx, gy + 4], [bx + sway * 0.1, gy - hh * 0.6], [bx + sway, gy - hh], 12);
    const d = ribbon(pts, Math.max(8, (x1 - x0) / n * 0.45), 3);
    back += pD(d, c.deep, ' transform="translate(3 3)"');
    front += pD(d, i % 3 === 0 ? c.light : c.face);
  }
  return gD(back, "paperE") + gD(front, "paperCut");
}

// ---------------------------------------------------------------------------
// THÍ NGHIỆM (bài 7): cốc "treo", thước không vạch
/** Cốc nhựa trong đầy nước, đáy ở (cx, baseY); tilt độ nghiêng (rót). */
export function cupHang(cx, baseY, h, { tilt = 0, level = 0.8 } = {}) {
  return tf(cx, baseY, cup(0, 0, h, K.water.face, { level }), { rot: tilt });
}
/** Thước dựng đứng: dải giấy gỗ trơn, không vạch, không số. */
export function plainRuler(x, yTop, yBot, w = 26) {
  return gD(rect(x + 3, yTop + 4, w, yBot - yTop, "#B8976A") , "paperE") + gD(rect(x, yTop, w, yBot - yTop, "#E8D0A8") + rect(x + w * 0.62, yTop + 6, w * 0.18, yBot - yTop - 12, "#D9B98A"), "paperCut");
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]. --repo: SVG vào design/illustrations/trai-dat-dang-nong-len/svg/, JPEG vào
// content/images/own/trai-dat-dang-nong-len/; không --repo: <tmpdir>/<label>-render/{svg,jpg}. Tham số lọc: tên chứa chuỗi.
export async function run(jobs, label = "sk110d2") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = process.env.SK_RENDER_DIR || path.join(os.tmpdir(), `${label}-render`);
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
