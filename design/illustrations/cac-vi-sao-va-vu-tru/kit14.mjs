// SK-103 (designer 03/12, lượt 6): bộ mảnh dùng chung cho hình giấy cắt Scientist #2 "Các vì sao và vũ trụ".
// Bài 1–4 (bai1.mjs … bai4.mjs) và bài 5–8 (designer khác) đều import file này. Nội dung chung:
//   SC        bảng năm màu sao (đỏ, cam, vàng nhạt, trắng, xanh lam nhạt), mã ghi ở SK-103 "Kết quả designer bài 1–4"
//   starDisc  ngôi sao = đĩa giấy có quầng (không mặt, không tia nhọn), cùng cỡ thì chỉ khác màu
//   ORION / orion   mẫu chòm Lạp Hộ bảy chấm (đồng hồ cát; Betelgeuse đỏ cam trên trái, Rigel trắng xanh dưới phải,
//                   ba sao thắt lưng thẳng hàng), toạ độ chiếu từ xích kinh/xích vĩ thật, không hình người
//   galaxyTop / galaxySide  mẫu Ngân Hà nhìn từ trên (bốn nhánh, thanh ngắn ở lõi, dải bụi nâu) và nhìn ngang
//                   (đĩa mỏng, phần phình giữa, dải bụi); Mặt Trời là chấm vàng hoè có quầng ở ~nửa bán kính đĩa
//                   (pm chốt 03/12; ~26 000 trên ~50 000 năm ánh sáng, [CẦN KIỂM] số)
//   milkyBand dải Ngân Hà vắt ngang trời đêm (giấy kem trong mờ + vệt bụi nâu)
//   roundWin  khung tròn (cửa sổ trời đêm trên nền giấy điệp) cho các bộ lựa chọn "cùng khung tròn"
//   run       máy xuất SVG + JPEG cho thư mục chủ đề này
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên (máy xuất chặn stroke/gradient/text).
// Chạy một bài:  node design/illustrations/cac-vi-sao-va-vu-tru/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/cac-vi-sao-va-vu-tru/svg/, JPEG vào content/images/own/cac-vi-sao-va-vu-tru/
//   không --repo: <tmpdir>/sk103-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  starField, sunDisc, orbitBand, earth, planet, star4, sunSky, leafyTree, tornBand, ball, redBall, fullMoon, ghost, fades,
  galaxy, flatSea, dayCloud, nightHills, brightStar, uid, apple, room, nightHalf, moon, sunArc, halfDisc, book, sheet,
} from "../he-mat-troi-va-trong-luc/kit13.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  starField, sunDisc, orbitBand, earth, planet, star4, sunSky, leafyTree, tornBand, ball, redBall, fullMoon, ghost, fades,
  galaxy, flatSea, dayCloud, nightHills, brightStar, uid, apple, room, nightHalf, moon, sunArc, halfDisc, book, sheet,
};

/** Khung dọc "khoảng 0,72 trên 1" (thẻ q4 bài 1); ô 4:5 cắt nhẹ hai bên. */
export const V72 = { W: 738, H: 1024 };

// ---------------------------------------------------------------------------
// Bảng màu sao (SK-103). Mỗi màu: face (mặt giấy), deep (lớp dưới làm mép), light (mảnh sáng), halo (quầng trong mờ).
// Nguồn: token style E pha màu tự nhiên dịu; đỏ không trùng đỏ son nút (sáng và cam hơn), vàng là vàng hoè nhạt
// (Mặt Trời ở mọi chủ đề vẫn là vàng hoè đậm của Discoverer #7).
export const SC = {
  red: { face: "#D9603F", deep: "#A8432B", light: "#EE8C67", halo: "#E0775A" }, // khổng lồ đỏ, sao lùn đỏ
  orange: { face: "#E8913F", deep: "#BA6A26", light: "#F4B573", halo: "#EFA660" }, // sao cam
  yellow: { face: "#F2CF6E", deep: "#D9A743", light: "#F9E6A8", halo: "#F0C873" }, // sao cỡ Mặt Trời (vàng hoè nhạt)
  white: { face: "#F6F1E4", deep: "#D8D1BE", light: "#FFFFFF", halo: "#EDE6D3" }, // sao trắng, sao lùn trắng
  blue: { face: "#A9CBEB", deep: "#6F9CC9", light: "#DCEBF8", halo: "#BCD7F0" }, // sao rất lớn, rất nóng
};
/** Màu nền vũ trụ và mây khí dùng chung của chủ đề. */
export const SP = {
  space: PAL.space, // chàm sẫm Discoverer #7
  spaceDeep: "#121A2A",
  spaceRing: "#22304A", // vòng ngoài khung tròn
  dimStar: "#26344F", // sao đã tắt: chàm tối hơn nền một chút… (nền #1A2437 → vòng chàm hơi sáng hơn để còn thấy)
  gasLilac: "#B7A9D1", // khí tím nhạt (K.lavender)
  gasLilacDeep: "#8E7FB0",
  gasPink: "#D9A3B4", // khí hồng nhạt
  gasPinkDeep: "#B67A8E",
  gasBrown: "#8A6046", // bụi nâu
  gasBrownDeep: "#6A4532",
  gasTeal: "#7FB5B0", // khí xanh lục (gỉ đồng nhạt)
  gasBlue: "#8DB3D9",
  dust: "#6B4A35", // dải bụi Ngân Hà
  armBlue: "#AEB9D6", // nhánh xoắn: chàm rất nhạt
  armBlueDeep: "#7F8DB5",
  armCream: "#EDE3CB",
  bulge: "#F3DDA4",
  bulgeCore: "#FBEFC4",
  band: "#E9DFC6", // dải Ngân Hà trên trời đêm
  diep: T.diep,
  frameShade: "#D9CBAA", // bóng giấy quanh khung tròn trên nền điệp
};

// ---------------------------------------------------------------------------
/**
 * Ngôi sao giấy: quầng hai lớp trong mờ, lớp dưới sẫm làm mép, mặt sao, một mảnh sáng lệch trên trái.
 * col = khoá SC hoặc object màu; halo = hệ số cỡ quầng (0 = không quầng); wobble > 0 = mép gợn (khổng lồ đỏ).
 */
export function starDisc(cx, cy, r, col = "yellow", { halo = 1.7, wobble = 0, seed = 5, light = true, haloOp = 1 } = {}) {
  const c = typeof col === "string" ? SC[col] : col;
  let s = "";
  if (halo > 0) {
    s += gD(cD(cx, cy, r * halo, c.halo, ` opacity="${r2(0.22 * haloOp)}"`), "paperCut");
    s += gD(cD(cx, cy, r * (1 + (halo - 1) * 0.5), c.halo, ` opacity="${r2(0.36 * haloOp)}"`), "paperCut");
  }
  const disc = (rr, fill, dx = 0, dy = 0, sd = seed) => {
    if (!wobble) return cD(cx + dx, cy + dy, rr, fill);
    const rand = rng(sd), n = 22, pts = [];
    for (let i = 0; i < n; i++) pts.push(at(cx + dx, cy + dy, rr * (1 - wobble / 2 + rand() * wobble), (360 / n) * i));
    return pD(blob(pts), fill);
  };
  s += gD(disc(r, c.deep));
  s += gD(disc(r * 0.9, c.face, -r * 0.04, -r * 0.05, seed + 1), "paperFlat");
  if (light) s += gD(cD(cx - r * 0.3, cy - r * 0.32, r * 0.24, c.light, ' opacity="0.9"'), "paperCut");
  return s;
}

/** Chấm sao nhỏ (không quầng lớn) cho nền và chòm sao: lớp sau sẫm + lớp mặt. */
export function starDot(cx, cy, r, col = "white", { halo = true } = {}) {
  const c = typeof col === "string" ? SC[col] : col;
  return (halo ? gD(cD(cx, cy, r * 2, c.halo, ' opacity="0.25"'), "paperCut") : "") + gD(cD(cx + r * 0.08, cy + r * 0.12, r, c.deep), "paperCut") + gD(cD(cx, cy, r * 0.86, c.face), "paperFlat");
}

/** Nền sao rải rác (chấm nhỏ màu sao, sao bốn cánh vài cái); tránh các vùng avoid [[x, y, r]]. */
export function skyDots(W, H, { n = 40, seed = 3, avoid = [], big = 4, colours = ["white", "white", "yellow", "blue", "orange"], rMin = 2, rMax = 4.5, margin = 14 } = {}) {
  const rand = rng(seed);
  let s = "", tries = 0, k = 0;
  const pts = [];
  while (k < n && tries++ < 4000) {
    const x = margin + rand() * (W - 2 * margin), y = margin + rand() * (H - 2 * margin);
    if (avoid.some(([ax, ay, ar]) => Math.hypot(x - ax, y - ay) < ar)) continue;
    if (pts.some(([px, py]) => Math.hypot(x - px, y - py) < 34)) continue;
    pts.push([x, y]);
    const c = SC[colours[Math.floor(rand() * colours.length)]];
    if (k < big) s += star4(x, y, 10 + rand() * 6, PAL.starHi);
    else s += cD(x, y, rMin + rand() * (rMax - rMin), c.face, ` opacity="${r2(0.65 + rand() * 0.35)}"`);
    k++;
  }
  return gD(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// Chòm Lạp Hộ (Orion): toạ độ chiếu phẳng (độ trên trời, x sang trái là đông khi nhìn về phía nam, y xuống),
// tính từ xích kinh/xích vĩ thật, chia 10. Cỡ theo độ sáng (Rigel, Betelgeuse lớn nhất).
export const ORION = [
  { id: "betelgeuse", x: -0.48, y: -0.74, s: 1.25, c: "red" }, // α Ori, đỏ cam, trên trái
  { id: "bellatrix", x: 0.27, y: -0.63, s: 0.85, c: "blue" },
  { id: "mintaka", x: 0.1, y: 0.03, s: 0.78, c: "blue" }, // thắt lưng phải
  { id: "alnilam", x: 0.0, y: 0.12, s: 0.82, c: "blue" },
  { id: "alnitak", x: -0.12, y: 0.19, s: 0.8, c: "blue" }, // thắt lưng trái
  { id: "saiph", x: -0.3, y: 0.97, s: 0.82, c: "blue" },
  { id: "rigel", x: 0.54, y: 0.82, s: 1.25, c: "white", tint: "blue" }, // β Ori, trắng xanh, dưới phải
];
/** Cạnh nối của hình đồng hồ cát (chỉ dùng khi lines = true). */
export const ORION_LINKS = [["betelgeuse", "bellatrix"], ["betelgeuse", "alnitak"], ["bellatrix", "mintaka"], ["mintaka", "alnilam"], ["alnilam", "alnitak"], ["alnitak", "saiph"], ["mintaka", "rigel"]];

/** Vị trí màn hình của bảy sao: tâm (cx, cy), cỡ s (khoảng cách Betelgeuse–Saiph ≈ 1,7 s), xoay rot độ. */
export function orionPoints(cx, cy, s, rot = 0) {
  const a = (rot * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  return Object.fromEntries(ORION.map((o) => [o.id, [cx + (o.x * ca - o.y * sa) * s, cy + (o.x * sa + o.y * ca) * s]]));
}
const RIGEL = { face: "#EEF3F7", deep: "#AFC6DC", light: "#FFFFFF", halo: "#CFE0F0" }; // trắng ngả xanh

/**
 * Chòm Lạp Hộ bằng giấy. size = bán kính chấm sao cỡ 1; colours = false thì mọi chấm màu kem (cảnh ban ngày nhạt,
 * thẻ mờ); lines = dải giấy kem mảnh rất nhạt nối hình đồng hồ cát; op = độ đậm cả chòm (cảnh rạng sáng, bị chói).
 */
export function orion(cx, cy, s, { rot = 0, size = 11, colours = true, lines = false, lineOp = 0.32, lineW = 4, op = 1, halo = true } = {}) {
  const p = orionPoints(cx, cy, s, rot);
  let out = "";
  if (lines) {
    let d = "";
    for (const [a, b] of ORION_LINKS) {
      const [x0, y0] = p[a], [x1, y1] = p[b];
      const ang = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(ang) * lineW / 2, ny = Math.cos(ang) * lineW / 2;
      d += poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
    }
    out += gD(pD(d, SP.band, ` opacity="${lineOp}"`), "paperCut");
  }
  for (const o of ORION) {
    const [x, y] = p[o.id];
    const col = !colours ? "white" : o.id === "rigel" ? RIGEL : o.c;
    out += starDot(x, y, size * o.s, col, { halo });
  }
  return op < 1 ? `<g opacity="${r2(op)}">${out}</g>` : out;
}

// ---------------------------------------------------------------------------
// Ngân Hà nhìn từ trên xuống (mẫu chung bài 4, 5; thẻ thưởng Scientist #1 bài 3).
// Bốn nhánh xoắn (cụm giấy chàm nhạt + kem), dải bụi nâu men theo mép trong mỗi nhánh, thanh ngắn ở lõi, phần phình
// kem vàng. tilt < 1 = đĩa hơi nghiêng (elip). sun: { r: phần bán kính (mặc định 0,5), a: góc } hoặc null.
export const GAL = { arms: 4, a0: 18, wind: 205, r0: 0.17, span: 0.8 };
/** Góc trên nhánh số 0 ở bán kính rr (phần R): để chấm Mặt Trời nằm trên mép một nhánh. */
export const armAngle = (rr, k = 0) => GAL.a0 + 90 * k + ((rr - GAL.r0) / GAL.span) * GAL.wind;
export const SUN_GAL = { r: 0.5, a: armAngle(0.5, 1) + 14 }; // nửa bán kính, ngay sát mép nhánh thứ hai (nhánh Lạp Hộ)

function galPoint(cx, cy, R, tilt, rot, rr, a) {
  const [lx, ly] = at(0, 0, R * rr, a);
  const ry = ly * tilt, ar = (rot * Math.PI) / 180;
  return [cx + lx * Math.cos(ar) - ry * Math.sin(ar), cy + lx * Math.sin(ar) + ry * Math.cos(ar)];
}
/** Toạ độ màn hình của một điểm (rr phần bán kính, a độ) trên đĩa đã nghiêng/xoay. */
export const galaxyTopPoint = (cx, cy, R, { tilt = 1, rot = 0, r = SUN_GAL.r, a = SUN_GAL.a } = {}) => galPoint(cx, cy, R, tilt, rot, r, a);

/** Chấm Mặt Trời trong thiên hà: vàng hoè có quầng. */
export function sunDot(x, y, r = 14) {
  return gD(cD(x, y, r * 2.4, T.vang_hoe_light, ' opacity="0.45"'), "paperFlat") + gD(cD(x, y, r, T.vang_hoe)) + gD(cD(x - r * 0.2, y - r * 0.2, r * 0.55, PAL.sunCore), "paperCut");
}

export function galaxyTop(cx, cy, R, { tilt = 1, rot = 0, seed = 31, sun = SUN_GAL, sunR = null, dots = true } = {}) {
  const rand = rng(seed);
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)}) translate(${r2(cx)} ${r2(cy)}) scale(1 ${tilt}) translate(${r2(-cx)} ${r2(-cy)})"`;
  let halo = "", back = "", mid = "", front = "", dust = "", dts = "";
  halo += cD(cx, cy, R * 1.0, SP.armBlueDeep, ' opacity="0.16"') + cD(cx, cy, R * 0.78, SP.armBlueDeep, ' opacity="0.14"');
  for (let k = 0; k < GAL.arms; k++) {
    const n = 74;
    const main = k % 2 === 0; // hai nhánh chính dày hơn
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const rr = GAL.r0 + GAL.span * t;
      const a = GAL.a0 + 90 * k + t * GAL.wind;
      const [x0, y0] = at(cx, cy, R * rr, a);
      const [x, y] = at(x0, y0, R * 0.012 * (rand() - 0.5), rand() * 360);
      const pr = R * (main ? 0.11 : 0.085) * (1 - 0.5 * t) * (0.85 + rand() * 0.3);
      back += cD(x + 3, y + 4, pr * 1.22, SP.armBlueDeep);
      mid += cD(x, y, pr, SP.armBlue);
      if (i % 3 === 0) front += cD(...at(x, y, pr * 0.28, a + 90), pr * (0.38 + rand() * 0.18), SP.armCream);
      // dải bụi nâu: mép trong (phía lõi) của nhánh, đoạn giữa, liền một dải mảnh
      if (t > 0.06 && t < 0.72) {
        const [dx, dy] = at(x0, y0, pr * 0.6, a - 100);
        dust += cD(dx, dy, pr * 0.3, SP.dust);
      }
      if (dots && i % 4 === 1) {
        const [sx, sy] = at(x, y, pr * (0.6 + rand() * 0.9), a + (rand() > 0.5 ? 90 : -90));
        dts += cD(sx, sy, 2.2 + rand() * 2.2, PAL.starHi);
      }
    }
  }
  // thanh ngắn ở lõi + phần phình
  const bar = `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(R * 0.25)}" ry="${r2(R * 0.085)}" fill="${SP.armCream}" transform="rotate(${GAL.a0 - 10} ${r2(cx)} ${r2(cy)})"/>`;
  const core = cD(cx, cy, R * 0.19, SP.bulge) + cD(cx - R * 0.01, cy - R * 0.01, R * 0.12, SP.bulgeCore);
  let s = `<g${tf}>${gD(halo, "paperCut")}${gD(back, "paperFlat")}${gD(mid, "paperFlat")}${gD(front, "paperCut")}${gD(dust, "paperCut")}${gD(bar)}${gD(core, "paperFlat")}${gD(dts, "paperCut")}</g>`;
  if (sun) {
    const [sx, sy] = galPoint(cx, cy, R, tilt, rot, sun.r ?? 0.5, sun.a ?? SUN_GAL.a);
    s += sunDot(sx, sy, sunR ?? Math.max(9, R * 0.035));
  }
  return s;
}

/**
 * Ngân Hà nhìn ngang: đĩa mỏng hình thoi dẹt bo tròn (dày ~0,07 R ở giữa đĩa), phần phình elip ở giữa, dải bụi nâu
 * dọc mặt phẳng giữa, chấm sao rải trong đĩa. sun: { x: phần R tính từ tâm (âm = trái), y: lệch dọc theo R } hoặc null.
 * Mặc định Mặt Trời ở x = −0,5 (nửa bán kính), nằm trong đĩa.
 */
export const SUN_SIDE = { x: -0.5, y: 0 };
export function galaxySide(cx, cy, R, { seed = 33, sun = SUN_SIDE, sunR = null, thick = 0.075, bulge = 0.2 } = {}) {
  const rand = rng(seed);
  const h = R * thick;
  // đĩa: hai cung bậc hai nối hai đầu nhọn bo tròn
  const disc = (hh, ext = 1) => `M${r2(cx - R * ext)} ${r2(cy)} Q${r2(cx - R * ext * 0.55)} ${r2(cy - hh * 1.5)} ${r2(cx)} ${r2(cy - hh * 1.5)} Q${r2(cx + R * ext * 0.55)} ${r2(cy - hh * 1.5)} ${r2(cx + R * ext)} ${r2(cy)} Q${r2(cx + R * ext * 0.55)} ${r2(cy + hh * 1.5)} ${r2(cx)} ${r2(cy + hh * 1.5)} Q${r2(cx - R * ext * 0.55)} ${r2(cy + hh * 1.5)} ${r2(cx - R * ext)} ${r2(cy)} Z`;
  let s = gD(pD(disc(h * 2.2, 1.06), SP.armBlueDeep, ' opacity="0.22"'), "paperCut");
  s += gD(pD(disc(h * 1.15), SP.armBlueDeep));
  s += gD(pD(disc(h * 0.95, 0.97), SP.armBlue), "paperFlat");
  s += gD(pD(disc(h * 0.45, 0.88), SP.armCream, ' opacity="0.85"'), "paperCut");
  // phần phình
  s += gD(ell(cx, cy, R * bulge * 1.15, R * bulge * 0.62, SP.bulge)) + gD(ell(cx - 2, cy - 2, R * bulge * 0.72, R * bulge * 0.4, SP.bulgeCore), "paperFlat");
  // dải bụi nâu dọc giữa (đứt quãng qua phần phình cho thấy vẫn là một đĩa)
  const lane = (x0, x1) => {
    const w = (x1 - x0), y = cy + h * 0.08;
    return `M${r2(x0)} ${r2(y)} Q${r2(x0 + w / 2)} ${r2(y - h * 0.32)} ${r2(x1)} ${r2(y)} Q${r2(x0 + w / 2)} ${r2(y + h * 0.32)} ${r2(x0)} ${r2(y)} Z`;
  };
  s += gD(pD(lane(cx - R * 0.92, cx - R * 0.06) + lane(cx + R * 0.06, cx + R * 0.92), SP.dust, ' opacity="0.85"'), "paperCut");
  let d = "";
  for (let i = 0; i < 40; i++) {
    const x = cx + (rand() * 2 - 1) * R * 0.92;
    const lim = h * 1.1 * (1 - Math.abs(x - cx) / R);
    d += cD(x, cy + (rand() * 2 - 1) * lim, 1.8 + rand() * 2, PAL.starHi, ' opacity="0.9"');
  }
  s += gD(d, "paperCut");
  if (sun) s += sunDot(cx + (sun.x ?? -0.5) * R, cy + (sun.y ?? 0) * R, sunR ?? Math.max(9, R * 0.04));
  return s;
}

/**
 * Dải Ngân Hà vắt ngang trời đêm: một dải giấy kem trong mờ (hai lớp, mép gợn) theo đường cong từ (x0,y0) qua (xm,ym)
 * tới (x1,y1), bề rộng w; vệt bụi nâu đứt quãng dọc giữa; chấm sao dày hơn trong dải.
 */
export function milkyBand(x0, y0, xm, ym, x1, y1, w, { seed = 41, op = 0.5, dust = true, dots = 60 } = {}) {
  const rand = rng(seed);
  const pt = (t) => {
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * xm + t * t * x1, u * u * y0 + 2 * u * t * ym + t * t * y1];
  };
  const nrm = (t) => {
    const a = pt(Math.max(0, t - 0.01)), b = pt(Math.min(1, t + 0.01));
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return [-Math.sin(ang), Math.cos(ang)];
  };
  const band = (ww, sd, wob) => {
    const r = rng(sd), top = [], bot = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24, [x, y] = pt(t), [nx, ny] = nrm(t);
      const k = ww * (0.75 + 0.25 * Math.sin(t * Math.PI)) * (1 - wob / 2 + r() * wob);
      top.push([x + nx * k / 2, y + ny * k / 2]);
      bot.push([x - nx * k / 2, y - ny * k / 2]);
    }
    return poly([...top, ...bot.reverse()]);
  };
  let s = gD(pD(band(w * 1.7, seed, 0.45), SP.band, ` opacity="${r2(op * 0.25)}"`), "paperCut");
  s += gD(pD(band(w * 1.2, seed + 1, 0.5), SP.band, ` opacity="${r2(op * 0.4)}"`), "paperCut");
  s += gD(pD(band(w * 0.6, seed + 2, 0.6), SP.band, ` opacity="${r2(op * 0.55)}"`), "paperCut");
  if (dust) {
    let dd = "";
    for (let i = 0; i < 9; i++) {
      const t = 0.08 + i * 0.1 + rand() * 0.04, [x, y] = pt(t), [nx, ny] = nrm(t);
      const len = w * (0.5 + rand() * 0.6), off = (rand() - 0.5) * w * 0.2;
      const a = at(x + nx * off, y + ny * off, len / 2, (Math.atan2(-nx, ny) * 180) / Math.PI);
      const b = at(x + nx * off, y + ny * off, -len / 2, (Math.atan2(-nx, ny) * 180) / Math.PI);
      dd += pD(`M${r2(a[0])} ${r2(a[1])} Q${r2(x + nx * (off + w * 0.07))} ${r2(y + ny * (off + w * 0.07))} ${r2(b[0])} ${r2(b[1])} Q${r2(x + nx * (off - w * 0.05))} ${r2(y + ny * (off - w * 0.05))} ${r2(a[0])} ${r2(a[1])} Z`, SP.dust);
    }
    s += gD(dd, "paperCut", ` opacity="${r2(Math.min(1, op * 1.3))}"`);
  }
  let ds = "";
  for (let i = 0; i < dots; i++) {
    const t = rand(), [x, y] = pt(t), [nx, ny] = nrm(t), off = (rand() - 0.5) * w * 0.9;
    ds += cD(x + nx * off, y + ny * off, 1.6 + rand() * 2, PAL.starHi, ` opacity="${r2(0.6 + rand() * 0.4)}"`);
  }
  return s + gD(ds, "paperCut");
}

// ---------------------------------------------------------------------------
/**
 * Khung tròn: nền giấy điệp, một cửa sổ tròn (đĩa giấy lõm làm vành, đĩa trời bên trong) có bóng giấy; nội dung
 * cắt theo vòng tròn. inner(cx, cy, r) trả về SVG vẽ bên trong (toạ độ khung). bg = màu trời trong khung.
 */
export function roundWin(W, H, inner, { r = null, cx = W / 2, cy = H / 2, bg = SP.space, rim = T.giay_lom, light = false } = {}) {
  const rr = r ?? Math.min(W, H) * 0.44;
  const id = uid("win");
  let s = gD(cD(cx, cy, rr + 16, rim), "paperLift");
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rr)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${rect(cx - rr - 2, cy - rr - 2, rr * 2 + 4, rr * 2 + 4, bg)}${inner(cx, cy, rr)}</g>`;
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
// Mây khí (tinh vân) giấy: nhiều cụm tròn chồng theo các lớp màu. cols = [[màu, độ mờ], …] từ sau ra trước.
export function gasCloud(cx, cy, w, h, { seed = 7, cols = [[SP.gasBrown, 0.9], [SP.gasLilacDeep, 0.85], [SP.gasLilac, 0.85], [SP.gasPink, 0.7]], n = 9 } = {}) {
  const rand = rng(seed);
  let s = "";
  cols.forEach(([c, op], li) => {
    const k = 1 - li * 0.16;
    const pts = [];
    const m = 14;
    for (let i = 0; i < m; i++) {
      const a = (360 / m) * i + rand() * 10;
      const rx = (w / 2) * k * (0.7 + rand() * 0.4), ry = (h / 2) * k * (0.7 + rand() * 0.4);
      const ar = (a * Math.PI) / 180;
      pts.push([cx + Math.cos(ar) * rx + (rand() - 0.5) * w * 0.05, cy + Math.sin(ar) * ry - li * h * 0.03]);
    }
    s += gD(pD(blob(pts), c, ` opacity="${op}"`), li === 0 ? "paperE" : "paperFlat");
    // vài cụm phồng trên mép
    let puffs = "";
    for (let i = 0; i < n * 0.5; i++) {
      const a = rand() * 360, [px, py] = [cx + Math.cos((a * Math.PI) / 180) * w * 0.38 * k, cy + Math.sin((a * Math.PI) / 180) * h * 0.38 * k];
      puffs += cD(px, py, Math.min(w, h) * (0.08 + rand() * 0.08) * k, c);
    }
    s += gD(puffs, "paperCut", ` opacity="${r2(op * 0.9)}"`);
  });
  return s;
}

/** Vỏ khí loang (tàn tích siêu tân tinh / tinh vân hành tinh): vòng giấy méo nhiều lớp màu quanh (cx, cy). */
export function gasShell(cx, cy, r, { seed = 9, cols = [SC.red.face, SC.orange.face, SP.gasLilac], op = 0.85, thick = 0.26 } = {}) {
  const rand = rng(seed);
  let s = "";
  cols.forEach((c, i) => {
    const rr = r * (1 - i * 0.14), n = 20, outer = [], inner = [];
    for (let j = 0; j < n; j++) {
      const a = (360 / n) * j;
      const w = 1 - 0.12 + rand() * 0.24;
      outer.push(at(cx, cy, rr * w, a));
      inner.push(at(cx, cy, rr * w * (1 - thick * (0.7 + rand() * 0.6)), a));
    }
    s += gD(`<path d="${blob(outer)} ${blob(inner.reverse())}" fill="${c}" fill-rule="evenodd" opacity="${op}"/>`, i ? "paperFlat" : "paperE");
  });
  return s;
}

// ---------------------------------------------------------------------------
// Máy xuất cho chủ đề này: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk103") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/cac-vi-sao-va-vu-tru/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/cac-vi-sao-va-vu-tru") : path.join(OUTBASE, "jpg");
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
