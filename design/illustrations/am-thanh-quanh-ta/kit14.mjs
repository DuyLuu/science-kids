// SK-097 (designer 1, 03/12, lượt 7): bộ mảnh giấy cắt chung và máy xuất cho Discoverer #13 "Âm thanh quanh ta".
// Designer 1 vẽ bài 1–4 (bai1.mjs … bai4.mjs), designer 2 vẽ bài 5–7 và import file này. Thêm hàm mới thì thêm ở
// cuối file, không đổi chữ ký hàm đã có (bài 1–4 đang dùng).
// Dùng lại (không sửa): ../he-mat-troi-va-trong-luc/scene.mjs (bộ lọc giấy nền sáng, mép giấy xé, Mặt Trời, hàng cây),
// ../anh-sang-bong-va-cau-vong/kit14.mjs (ếch, cú, chuột, đá, cành), ../song-ho-va-vong-tuan-hoan-nuoc/river.mjs
// (dải thuôn, mây), ../dai-duong/sea.mjs (cá voi lưng gù nhìn ngang, màu biển), ../cay-song-the-nao/kit15.mjs (ong, lá).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperFlat / paperCut / paperDeep, nướng sẵn khi xuất JPEG).
//
// QUY ƯỚC ÂM THANH (`_topic.md › Quy ước hình`):
// - Rung động, âm thanh = vòng cung giấy mảnh đồng tâm (soundRings), hai đầu bo tròn, KHÔNG đầu mũi tên; vòng to dần
//   khi đi xa. Tâm vòng ở chỗ phát tiếng (cổ họng, cánh, tia chớp, vách đá với tiếng vọng).
// - Màu: tiếng đi ra `vang_hoe` (tone "out"); tiếng vọng quay về `cham` (tone "echo", lót giấy sáng để đọc được trên
//   nền đêm). Cùng một khung có cả hai thì vòng ra và vòng về không chồng lên nhau.
// - Rung nhanh (tiếng cao): vòng mảnh xếp sát (VIBE.fast). Rung chậm (tiếng thấp): vòng dày cách xa (VIBE.slow).
//   Bình thường: VIBE.normal.
// - Độ nhạt: opacity theo từng vòng (fade: [đầu, cuối]); tiếng nhỏ dần khi đi xa, tiếng vọng nhạt dần.
// - Không vòng cung ở các thẻ chỉ dạy khoảng cách hoặc cỡ (bài 4 Chơi, bài 5 q4, bài 6 q4).
//
// Chạy (từ gốc repo):  node design/illustrations/am-thanh-quanh-ta/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/am-thanh-quanh-ta/svg/, JPEG vào content/images/own/am-thanh-quanh-ta/
//   không --repo: <tmpdir>/<label>-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { C, T, defsLight, svgOpen, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, hedgeRow, leafyTree } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { frog, owl, mouse, rock, branch, redFlower } from "../anh-sang-bong-va-cau-vong/kit14.mjs";
import { sampleCurve, taperRibbon, cloud, RV } from "../song-ho-va-vong-tuan-hoan-nuoc/river.mjs";
import { whaleSide, SEA } from "../dai-duong/sea.mjs";
import { leaf, leafShape } from "../cay-song-the-nao/kit15.mjs";

export { C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, hedgeRow, leafyTree };
export { frog, owl, mouse, rock, branch, redFlower, sampleCurve, taperRibbon, cloud, RV, whaleSide, SEA, leaf, leafShape };

// Khung Discoverer (tools/content-cli/image-slots.json › discoverer): ô Học 1:1 · thẻ xếp thứ tự dọc 768×1024 (như #11, #12;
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
  // âm thanh
  out: T.vang_hoe, // tiếng đi ra
  outLight: T.vang_hoe_light,
  echo: T.cham, // tiếng vọng quay về
  echoBack: T.giay, // lót giấy sáng dưới vòng chàm
  // trời ngày
  sky: C.sky,
  skyPale: mix(C.sky, T.giay, 0.45),
  grass: C.grass,
  grassTop: C.grassTop,
  grassDeep: C.grassDeep,
  hedge: C.hedge,
  hedgeDeep: C.hedgeDeep,
  // đêm: chàm pha than tre (trời), chàm pha gỉ đồng (nước ao đêm)
  night: mix(T.cham_deep, T.than_tre, 0.35),
  nightHigh: mix(T.cham_deep, T.than_tre, 0.55),
  nightLow: mix(T.cham, T.gi_dong, 0.3),
  nightHill: mix(T.cham_deep, T.gi_dong, 0.35),
  nightHillDeep: mix(T.cham_deep, T.than_tre, 0.2),
  nightGrass: mix(T.la_tre, T.cham_deep, 0.45),
  nightGrassDeep: mix(T.la_tre, T.cham_deep, 0.7),
  pondNight: mix(T.gi_dong, T.cham_deep, 0.55),
  pondNightLight: mix(T.gi_dong, T.cham, 0.3),
  moon: T.giay,
  moonShade: mix(T.giay, T.vang_hoe_light, 0.35),
  star: "#F6EBC4", // như sao của Explorer #10
  // giông: chàm pha đỏ son, giấy lõm sẫm (tím xám)
  storm: mix(T.cham, T.do_son, 0.22),
  stormDeep: mix(T.cham_deep, T.do_son, 0.18),
  stormCloud: mix(mix(T.giay_lom_deep, T.cham, 0.45), T.do_son, 0.12),
  stormCloudDeep: mix(mix(T.cham, T.than_tre, 0.25), T.do_son, 0.1),
  flashSky: mix(T.vang_hoe_light, T.giay, 0.35), // trời loé sáng vàng nhạt
  bolt: T.vang_hoe,
  boltCore: "#F7DD94",
  hillDusk: mix(C.grassDeep, T.cham, 0.35),
  hillDuskFar: mix(C.grassDeep, T.cham, 0.6),
  // lá súng, ếch
  lily: "#5E8A44",
  lilyDeep: "#45703A",
  lilyLight: "#7FA65A",
  frog: "#6E9A45",
  frogDeep: "#4F7A38",
  sac: "#E3DDA4", // túi kêu: giấy ngả vàng nhạt (như bụng ếch)
  sacShade: "#CFC68A",
  // thỏ nâu
  rabbit: "#9C7650",
  rabbitDeep: "#74563A",
  rabbitLight: "#C4A27A",
  rabbitEar: "#D9A9A0", // hồng phớt: đỏ son rất nhạt
  // hươu nâu đỏ
  deer: "#A46A3E",
  deerDeep: "#7A4C2B",
  deerLight: "#C9925F",
  deerBelly: "#E3CFA8",
  // ong, hoa vàng
  bee: "#6E4D31",
  beeBand: T.vang_hoe,
  beeHead: T.than_tre,
  wing: T.giay,
  petal: T.vang_hoe,
  petalDeep: T.vang_hoe_deep,
  petalLight: T.vang_hoe_light,
  flowerMid: "#6E4D31",
  stem: "#6F9A45",
  stemDeep: "#4F7A38",
  // biển (dưới nước)
  seaLight: mix(T.gi_dong, T.giay, 0.45),
  sea: mix(T.gi_dong, T.cham, 0.3),
  seaDeep: mix(T.gi_dong, T.cham, 0.7),
  seaDeeper: T.cham_deep,
  whale: "#4E5F6E", // xám xanh (SHORE.whale gần chàm pha giấy lõm)
  whaleDeep: "#3B4A58",
  whaleBelly: "#A9B4BC",
  whaleFin: "#C9D0D2",
  // thác, đá, rừng
  cliff: "#8C8478",
  cliffDeep: "#6C665D",
  cliffLight: "#ABA394",
  falls: T.giay,
  fallsShade: mix(T.giay, T.gi_dong, 0.18),
  pool: mix(T.gi_dong, T.giay, 0.3),
  poolDeep: T.gi_dong,
  spray: T.giay,
  forest: "#557A3E",
  forestDeep: "#43663A",
  forestFar: mix("#557A3E", C.sky, 0.45),
};

// ---------------------------------------------------------------------------
// Tài liệu SVG: bộ lọc giấy nền sáng + paperDeep (bóng mực đen cho mảnh trên nền đêm, nước sẫm).
const DEEP = `<filter id="paperDeep" x="-10%" y="-10%" width="120%" height="135%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="5" stdDeviation="4.5" flood-color="#06080D" flood-opacity="0.5"/></filter>`;
export function doc(w, h, body, { seed = 5, bg = T.diep } = {}) {
  return `${svgOpen(w, h)}${defsLight(seed, DEEP)}<rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}

// ---------------------------------------------------------------------------
// Vòng cung âm thanh

/** Độ cong đi qua: dải cung tròn tâm (cx, cy) bán kính r, dày w, từ góc a0 tới a1 (độ, 0 = sang phải, chiều kim đồng hồ), hai đầu bo tròn. */
export function arcBand(cx, cy, r, w, a0, a1) {
  const ro = r + w / 2, ri = Math.max(1, r - w / 2), cap = w / 2;
  const [ox0, oy0] = at(cx, cy, ro, a0), [ox1, oy1] = at(cx, cy, ro, a1);
  const [ix1, iy1] = at(cx, cy, ri, a1), [ix0, iy0] = at(cx, cy, ri, a0);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${r2(ox0)} ${r2(oy0)} A${r2(ro)} ${r2(ro)} 0 ${large} 1 ${r2(ox1)} ${r2(oy1)} A${r2(cap)} ${r2(cap)} 0 0 1 ${r2(ix1)} ${r2(iy1)} A${r2(ri)} ${r2(ri)} 0 ${large} 0 ${r2(ix0)} ${r2(iy0)} A${r2(cap)} ${r2(cap)} 0 0 1 ${r2(ox0)} ${r2(oy0)} Z`;
}

/** Ba kiểu rung: nhanh (mảnh, sát), bình thường, chậm (dày, thưa). Đơn vị điểm ảnh ở khung 1024; nhân với `s`. */
export const VIBE = {
  fast: { w: 7, gap: 15 },
  normal: { w: 11, gap: 28 },
  slow: { w: 18, gap: 48 },
};

/** Dãy bán kính: n vòng, bắt đầu r0, cách nhau gap. */
export const radii = (r0, n, gap) => Array.from({ length: n }, (_, i) => r0 + i * gap);

/**
 * Vòng cung âm thanh đồng tâm.
 * cx, cy: chỗ phát tiếng (tâm). dir: hướng tiếng đi (độ; 0 = phải, 90 = xuống, 180 = trái, -90 = lên); hoặc toward: [x, y].
 * span: độ mở của cung (độ). rs: mảng bán kính (hoặc dùng r0, n, gap). w: bề dày (một số, hoặc [đầu, cuối] để to/mảnh dần).
 * tone: "out" (vàng hoè) | "echo" (chàm, có lót giấy sáng). fade: [opacity vòng đầu, opacity vòng cuối] (độ nhạt).
 * both: vẽ thêm cung đối xứng phía sau (con vật phát tiếng ra mọi phía). spanGrow: cung xa mở rộng thêm (độ mỗi vòng).
 */
export function soundRings({ cx, cy, dir = 0, toward = null, span = 70, rs = null, r0 = 40, n = 3, gap = VIBE.normal.gap, w = VIBE.normal.w, s = 1, tone = "out", fade = [1, 1], both = false, spanGrow = 0, color = null, backing = null, filter = null }) {
  if (toward) dir = (Math.atan2(toward[1] - cy, toward[0] - cx) * 180) / Math.PI;
  const R = rs ?? radii(r0 * s, n, gap * s);
  const fill = color ?? (tone === "echo" ? K.echo : K.out);
  const back = backing ?? tone === "echo";
  const m = R.length;
  let under = "", top = "";
  R.forEach((r, i) => {
    const t = m === 1 ? 0 : i / (m - 1);
    const ww = (Array.isArray(w) ? w[0] + (w[1] - w[0]) * t : w) * (Array.isArray(w) ? 1 : s);
    const op = fade[0] + (fade[1] - fade[0]) * t;
    const half = (span + spanGrow * i) / 2;
    const dirs = both ? [dir, dir + 180] : [dir];
    for (const d of dirs) {
      if (back) under += P(arcBand(cx, cy, r, ww + 7 * s, d - half - 1.2, d + half + 1.2), K.echoBack, ` opacity="${r2(Math.min(1, op * 0.9))}"`);
      top += P(arcBand(cx, cy, r, ww, d - half, d + half), fill, op < 1 ? ` opacity="${r2(op)}"` : "");
    }
  });
  const f = filter ?? "paperFlat";
  return (under ? g(under, "paperCut") : "") + g(top, f);
}

/**
 * Vòng cung trải trên đoạn đường từ A tới B (tiếng đang đi): n vòng có tâm ở A, bán kính từ dA tới dB (điểm ảnh tính từ A).
 * Dùng cho khung "tiếng lan qua nước/không khí": vòng ở giữa đường, chưa chạm đích.
 */
export function ringsAlong(A, B, { from = 0.25, to = 0.75, n = 4, ...rest } = {}) {
  const D = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const rs = Array.from({ length: n }, (_, i) => D * (from + ((to - from) * i) / Math.max(1, n - 1)));
  return soundRings({ cx: A[0], cy: A[1], toward: B, rs, ...rest });
}

// ---------------------------------------------------------------------------
// Rung: cánh nhòe

/** Cánh đang đập nhanh: quạt 3–4 lớp giấy trong mờ chồng lệch góc (nhòe), gốc ở (x, y), dài L, rộng wd, quanh góc deg. */
export function wingBlur(x, y, L, wd, deg, { n = 4, fan = 46, color = K.wing, op = 0.42 } = {}) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = deg - fan / 2 + (fan * i) / Math.max(1, n - 1);
    const [cx, cy] = at(x, y, L * 0.5, a);
    s += ell(cx, cy, L * 0.5, wd * 0.5, color, ` opacity="${op}" transform="rotate(${r2(a)} ${r2(cx)} ${r2(cy)})"`);
  }
  return g(s, "paperCut");
}

// ---------------------------------------------------------------------------
// Trời, đêm

/** Trời đêm: nền chàm sẫm, dải sáng hơn ở chân trời, vài ngôi sao chấm giấy. */
export function nightSky(W, H, { horizon = H * 0.6, stars = 14, seed = 4 } = {}) {
  const rand = rng(seed);
  let s = rect(0, 0, W, H, K.nightHigh);
  s += g(P(tornBand(-10, W + 10, horizon * 0.45, H + 10, 6, seed + 1, 120), K.night), "paperCut");
  s += g(P(tornBand(-10, W + 10, horizon * 0.8, H + 10, 5, seed + 2, 140), mix(K.night, K.nightLow, 0.45)), "paperCut");
  let st = "";
  for (let i = 0; i < stars; i++) {
    const x = rand() * W, y = rand() * horizon * 0.75, r = 2.5 + rand() * 3.5;
    st += circ(x, y, r, K.star, ` opacity="${r2(0.6 + rand() * 0.4)}"`);
  }
  return s + g(st, "paperCut");
}

/** Trăng khuyết: đĩa giấy sáng, cắt bằng đĩa màu trời (lớp giấy chồng, không mask). */
export function crescent(x, y, r, skyColor = K.nightHigh, { phase = 0.55, tilt = -25 } = {}) {
  const [dx, dy] = at(0, 0, r * phase, tilt);
  return g(circ(x, y, r, K.moon), "paperE") + g(circ(x + r * 0.08, y + r * 0.05, r * 0.82, K.moonShade, ' opacity="0.35"'), "paperCut") + g(circ(x + dx, y + dy, r * 0.92, skyColor), "paperCut");
}

/** Mây giông: hai lớp mây chàm xám, đáy phẳng. */
export function stormCloud(cx, cy, w, seed = 3) {
  return cloud({ cx, cy, w, color: K.stormCloud, deep: K.stormCloudDeep, seed, puffs: 6 });
}

/** Tia chớp: dải giấy gấp khúc vàng hoè, lõi vàng nhạt; từ (x, y) xuống dài L, lệch ngang theo seed. */
export function bolt(x, y, L, { w = 26, seed = 5, branchAt = 0.45 } = {}) {
  const rand = rng(seed);
  const pts = [[x, y]];
  const k = 5;
  for (let i = 1; i <= k; i++) pts.push([x + (rand() - 0.5) * L * 0.08 + (i % 2 ? L * 0.11 : -L * 0.06), y + (L * i) / k + (rand() - 0.5) * L * 0.05]);
  const band = (ww, list) => {
    const L1 = [], R1 = [];
    list.forEach(([px, py], i) => {
      const t = i / (list.length - 1);
      const half = (ww * (1 - t * 0.75)) / 2;
      L1.push([px - half, py]);
      R1.push([px + half, py]);
    });
    return poly([...L1, ...R1.reverse()]);
  };
  const bi = Math.max(1, Math.round(branchAt * k));
  const b0 = pts[bi];
  const br = [b0, [b0[0] + L * 0.14, b0[1] + L * 0.14], [b0[0] + L * 0.1, b0[1] + L * 0.3]];
  let s = g(P(band(w * 2.2, pts), K.boltCore, ' opacity="0.45"') + P(band(w * 1.4, br), K.boltCore, ' opacity="0.4"'), "paperCut");
  s += g(P(band(w, pts), K.bolt) + P(band(w * 0.6, br), K.bolt), "paperFlat");
  s += g(P(band(w * 0.36, pts), K.boltCore), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// Ao đêm, lá súng

/** Lá súng nhìn chếch: elip có khe hình nêm. (x, y) tâm; rx, ry; notch: góc khe (độ). */
export function lilyPad(x, y, rx, ry, { notch = -60, color = K.lily, deep = K.lilyDeep, light = K.lilyLight, filter = "paperE" } = {}) {
  const pts = [];
  const n = 36;
  const gapHalf = 14;
  for (let i = 0; i <= n; i++) {
    const a = notch + gapHalf + ((360 - 2 * gapHalf) * i) / n;
    const rad = (a * Math.PI) / 180;
    pts.push([x + Math.cos(rad) * rx, y + Math.sin(rad) * ry]);
  }
  pts.push([x, y]);
  const d = poly(pts);
  const under = poly(pts.map(([px, py]) => [px + 2, py + ry * 0.12]));
  return g(P(under, deep), "paperFlat") + g(P(d, color), filter) + g(ell(x - rx * 0.25, y - ry * 0.2, rx * 0.35, ry * 0.25, light, ' opacity="0.5"'), "paperCut");
}

/** Ếch đang kêu: ếch của kit #12 + túi kêu phồng tròn dưới cằm. dir = 1 quay phải. Trả về { svg, sac: [x, y, r], eye }. */
export function callingFrog(x, y, s = 1, dir = 1, { sac = true, sacR = 1 } = {}) {
  const f = frog(x, y, s, dir);
  const X = (dx) => x + dir * -1 * dx * s, Y = (dy) => y + dy * s;
  const sx = X(-112), sy = Y(-40), sr = 40 * s * sacR;
  let svg = f.svg;
  if (sac) svg += g(circ(sx + dir * 4 * s, sy + 5 * s, sr, K.sacShade), "paperE") + g(circ(sx, sy, sr * 0.94, K.sac), "paperFlat") + g(ell(sx - dir * sr * 0.25, sy - sr * 0.35, sr * 0.32, sr * 0.2, T.giay, ' opacity="0.7"'), "paperCut");
  return { svg, sac: [sx, sy, sr], eye: f.eye };
}

// ---------------------------------------------------------------------------
// Thỏ, hươu

/**
 * Thỏ nâu ngồi nhìn nghiêng, mặt về dir (1 = phải). (x, y) chân; s cỡ (1 ≈ cao 300 tính cả tai).
 * ears: "up" (dựng thẳng), "forward" (nghiêng về phía trước, đang nghe), "back" (cụp sau lưng). look: "ahead" | "up" | "down" (cúi gặm cỏ).
 */
export function rabbit(x, y, s = 1, { dir = 1, ears = "up", look = "ahead" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  const up = look === "up";
  let svg = "";
  // đuôi bông
  svg += g(circ(X(-82), Y(-40), 24 * s, K.rabbitLight) + circ(X(-86), Y(-44), 15 * s, T.giay), "paperFlat");
  // thân tròn
  svg += g(P(blob([pt(-80, -20), pt(-90, -90), pt(-40, -140), pt(30, -130), pt(60, -70), pt(50, -6), pt(-20, 2)]), K.rabbit));
  svg += g(P(blob([pt(-60, -40), pt(-56, -100), pt(-16, -120), pt(10, -84), pt(-14, -30)]), K.rabbitLight, ' opacity="0.55"'), "paperCut");
  // chân sau, chân trước
  svg += g(P(blob([pt(-70, -6), pt(-20, -12), pt(30, -4), pt(26, 6), pt(-70, 6)]), K.rabbitDeep), "paperFlat");
  svg += g(P(blob([pt(30, -50), pt(52, -46), pt(56, 2), pt(36, 4)]), K.rabbitDeep), "paperFlat");
  // đầu
  const down = look === "down";
  const hx = down ? 84 : up ? 54 : 62, hy = down ? -84 : up ? -178 : -158;
  const head = blob([pt(hx - 46, hy + 10), pt(hx - 30, hy - 34), pt(hx + 12, hy - 40), pt(hx + 46, hy - 10), pt(hx + 44, hy + 24), pt(hx + 6, hy + 40), pt(hx - 34, hy + 34)]);
  // tai
  const earBase = [hx - 18, hy - 30];
  const earDeg = ears === "forward" ? (up ? -55 : -62) : ears === "back" ? (down ? -150 : -160) : up ? -100 : -96;
  const earSvg = (off, len, k) => {
    const a = earDeg + off;
    const [bx, by] = pt(earBase[0] + off * 0.6, earBase[1]);
    const rad = (a * Math.PI) / 180;
    const ux = Math.cos(rad) * dir, uy = Math.sin(rad);
    const tip = [bx + ux * len * s, by + uy * len * s];
    const mid = [bx + ux * len * 0.5 * s, by + uy * len * 0.5 * s];
    const nx = -uy, ny = ux;
    const outer = blob([[bx - nx * 15 * s, by - ny * 15 * s], [mid[0] - nx * 22 * s, mid[1] - ny * 22 * s], tip, [mid[0] + nx * 22 * s, mid[1] + ny * 22 * s], [bx + nx * 15 * s, by + ny * 15 * s]]);
    const inner = blob([[bx - nx * 6 * s, by - ny * 6 * s], [mid[0] - nx * 11 * s, mid[1] - ny * 11 * s], [tip[0] - ux * 18 * s, tip[1] - uy * 18 * s], [mid[0] + nx * 11 * s, mid[1] + ny * 11 * s], [bx + nx * 6 * s, by + ny * 6 * s]]);
    return g(P(outer, k ? K.rabbitDeep : K.rabbit), "paperFlat") + (k ? "" : g(P(inner, K.rabbitEar), "paperCut"));
  };
  svg += earSvg(-14, 120, true);
  svg += g(P(head, K.rabbit), "paperE");
  svg += earSvg(8, 128, false);
  // má sáng, mắt, mũi
  svg += g(P(blob([pt(hx + 4, hy + 4), pt(hx + 40, hy + 2), pt(hx + 38, hy + 26), pt(hx + 8, hy + 34)]), K.rabbitLight), "paperCut");
  svg += g(circ(X(hx + 14), Y(hy - 8), 9 * s, T.than_tre) + circ(X(hx + 16), Y(hy - 11), 3 * s, T.giay), "paperCut");
  svg += g(circ(X(hx + 46), Y(hy + 8), 6 * s, K.rabbitEar), "paperCut");
  // điểm tai (để vòng cung chạm tới)
  const [ex, ey] = pt(earBase[0] + 4, earBase[1] - 70);
  return { svg, ear: [ex, ey] };
}

/** Hươu nâu đứng nhìn nghiêng, mặt về dir (1 = phải). (x, y) giữa hai chân sau chạm đất; s cỡ (1 ≈ cao 420). */
export function deer(x, y, s = 1, { dir = 1, headUp = true } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  const legPair = (lx, deep) => {
    const c = deep ? K.deerDeep : K.deer;
    return P(poly([pt(lx - 10, -150), pt(lx + 12, -150), pt(lx + 8, -6), pt(lx + 12, 0), pt(lx - 6, 0), pt(lx - 6, -6)]), c);
  };
  // chân xa (sẫm), thân, chân gần
  svg += g(legPair(-56, true) + legPair(88, true), "paperFlat");
  svg += g(P(blob([pt(-110, -190), pt(-60, -236), pt(60, -236), pt(130, -214), pt(140, -160), pt(100, -132), pt(-40, -130), pt(-104, -146)]), K.deer));
  svg += g(P(blob([pt(-70, -150), pt(40, -146), pt(110, -150), pt(90, -136), pt(-40, -132)]), K.deerBelly), "paperCut");
  svg += g(legPair(-80, false) + legPair(110, false), "paperFlat");
  // đốm lưng
  let spots = "";
  for (const [dx, dy] of [[-40, -210], [0, -216], [40, -212], [-20, -192], [20, -190], [60, -196]]) spots += circ(X(dx), Y(dy), 6 * s, K.deerBelly, ' opacity="0.8"');
  svg += g(spots, "paperCut");
  // đuôi
  svg += g(P(blob([pt(-112, -196), pt(-126, -186), pt(-120, -168), pt(-106, -176)]), K.deerBelly), "paperFlat");
  // cổ, đầu
  const hy = headUp ? -350 : -290;
  svg += g(P(blob([pt(80, -222), pt(108, hy + 70), pt(124, hy + 24), pt(168, hy + 30), pt(170, hy + 80), pt(150, -180), pt(128, -150)]), K.deer));
  svg += g(P(blob([pt(130, hy + 80), pt(158, hy + 70), pt(150, -190), pt(134, -186)]), K.deerBelly, ' opacity="0.7"'), "paperCut");
  // tai (sau đầu)
  svg += g(P(blob([pt(126, hy + 10), pt(86, hy - 34), pt(76, hy - 58), pt(112, hy - 40), pt(140, hy - 4)]), K.deerDeep), "paperFlat");
  const head = blob([pt(110, hy + 30), pt(124, hy - 6), pt(170, hy - 16), pt(220, hy + 12), pt(244, hy + 34), pt(236, hy + 54), pt(190, hy + 58), pt(132, hy + 62)]);
  svg += g(P(head, K.deer), "paperE");
  svg += g(P(blob([pt(150, hy + 44), pt(200, hy + 40), pt(232, hy + 48), pt(196, hy + 58), pt(150, hy + 58)]), K.deerBelly), "paperCut");
  svg += g(P(blob([pt(226, hy + 26), pt(246, hy + 30), pt(244, hy + 46), pt(228, hy + 44)]), T.than_tre), "paperCut");
  svg += g(P(blob([pt(142, hy - 2), pt(140, hy - 48), pt(156, hy - 70), pt(168, hy - 40), pt(162, hy - 4)]), K.deer), "paperFlat");
  svg += g(P(blob([pt(148, hy - 10), pt(148, hy - 42), pt(156, hy - 56), pt(162, hy - 38), pt(158, hy - 10)]), K.rabbitEar, ' opacity="0.6"'), "paperCut");
  svg += g(circ(X(176), Y(hy + 16), 9 * s, T.than_tre) + circ(X(178), Y(hy + 13), 3 * s, T.giay), "paperCut");
  return svg;
}

// ---------------------------------------------------------------------------
// Thác nước

/**
 * Thác nước trắng đổ từ vách đá xuống hồ. x0..x1 bề ngang vách; top đỉnh vách; lip mép thác; base mặt hồ; fw bề rộng dòng thác (ở giữa vách).
 * Trả về chuỗi svg (vách, dòng thác nhiều dải giấy, bụi nước, hồ).
 */
export function waterfall({ x0, x1, top, base, fx, fw, poolW, seed = 7 }) {
  const rand = rng(seed);
  let s = "";
  // vách đá (ba lớp)
  const cliff = blob([[x0, base + 20], [x0, top + 40], [x0 + (x1 - x0) * 0.2, top], [x1 - (x1 - x0) * 0.15, top + 10], [x1, top + 60], [x1, base + 20]]);
  s += g(P(cliff, K.cliffDeep));
  s += g(P(blob([[x0 + 10, base], [x0 + 6, top + 50], [x0 + (x1 - x0) * 0.22, top + 12], [fx - fw * 0.6, top + 18], [fx - fw * 0.6, base]]), K.cliff), "paperFlat");
  s += g(P(blob([[fx + fw * 0.6, base], [fx + fw * 0.6, top + 22], [x1 - (x1 - x0) * 0.18, top + 20], [x1 - 6, top + 66], [x1 - 6, base]]), K.cliff), "paperFlat");
  let ledges = "";
  for (let i = 0; i < 5; i++) {
    const y = top + 60 + rand() * (base - top - 120), xx = x0 + 10 + rand() * (x1 - x0 - 40), ww = 30 + rand() * 50;
    if (Math.abs(xx + ww / 2 - fx) < fw) continue;
    ledges += rect(xx, y, ww, 9, K.cliffLight, ' rx="4"');
  }
  s += g(ledges, "paperCut");
  // dòng thác: dải giấy trắng dọc, vài dải bóng xanh nhạt
  s += g(P(poly([[fx - fw / 2, top + 14], [fx + fw / 2, top + 14], [fx + fw / 2 + 8, base], [fx - fw / 2 - 8, base]]), K.falls));
  let streaks = "";
  for (let i = 0; i < 6; i++) {
    const sx = fx - fw / 2 + 8 + ((fw - 16) * (i + 0.5)) / 6 + (rand() - 0.5) * 6;
    const y0 = top + 30 + rand() * 40, y1 = base - 20 - rand() * 40;
    streaks += P(poly([[sx - 3, y0], [sx + 3, y0], [sx + 4, y1], [sx - 4, y1]]), K.fallsShade);
  }
  s += g(streaks, "paperCut");
  // hồ dưới chân thác
  const pw = poolW ?? fw * 3.2;
  s += g(ell(fx, base + 18, pw / 2, 34, K.poolDeep), "paperFlat");
  s += g(ell(fx, base + 12, pw / 2 - 10, 26, K.pool), "paperCut");
  // bụi nước: cụm tròn giấy sáng trong mờ
  let mist = "";
  for (let i = 0; i < 9; i++) {
    const mx = fx + (rand() - 0.5) * fw * 2.2, my = base - rand() * 40, mr = fw * (0.22 + rand() * 0.22);
    mist += circ(mx, my, mr, K.spray, ' opacity="0.78"');
  }
  s += g(mist, "paperFlat");
  return s;
}

/** Cây lá kim (rừng xa): tam giác ba tầng. */
export function pine(x, base, h, color = K.forest, deep = K.forestDeep) {
  const w = h * 0.42;
  let s = rect(x - h * 0.03, base - h * 0.14, h * 0.06, h * 0.16, C.barkDeep);
  for (let i = 0; i < 3; i++) {
    const yb = base - h * 0.1 - i * h * 0.26, yt = yb - h * 0.44, ww = w * (1 - i * 0.22);
    s += P(poly([[x - ww / 2, yb], [x + ww / 2, yb], [x, yt]]), i % 2 ? color : deep);
  }
  return s;
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk097") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/am-thanh-quanh-ta/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/am-thanh-quanh-ta") : path.join(OUTBASE, "jpg");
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
