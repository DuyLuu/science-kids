// SK-104 (designer 1, 03/12, lượt 7): bộ mảnh dùng chung cho hình giấy cắt Scientist #3 "Trái Đất chuyển động".
// Bài 1–4 (bai1.mjs … bai4.mjs) và bài 5–7 (designer 2) import file này. Nội dung chung:
//   LY          bộ màu lớp Trái Đất (`_topic.md` Quy ước hình): vỏ lục địa, vỏ đại dương, phần trên cứng của manti,
//               manti chảy chậm, nhân ngoài, nhân trong, nước biển, mác-ma. Mỗi màu { face, deep, light }.
//   SED         bộ lớp đá trầm tích (từ trên xuống: kem, nâu nhạt, gạch, xám đá), dùng ở bài 2, 3, 7
//   dim         làm nhạt một màu như giấy can (lựa chọn "chỉ một lớp sáng")
//   earthCut    Trái Đất cắt một góc tư (mặt ngoài theo bộ mảnh Discoverer #7, không châu lục thật), bốn lớp
//   earthHalf   mặt cắt Trái Đất bổ đôi nhìn thẳng (bốn vòng lớp, mép quả cầu thò sau)
//   ribbon / convCell   dải giấy thuôn đầu chạy theo cung elip (+ bản mờ phía sau): chuyển động không mũi tên
//   mantleBand  dải manti (đỏ cam đất) có ô đối lưu
//   plate       tấm mảng (vỏ trên lớp xanh rêu xám), mép giấy xé
//   sedLayers   chồng lớp trầm tích theo một hàm uốn y(x): phẳng, gợn, nếp chặt, đồi, đỉnh núi
//   subduction  mặt cắt mảng chìm: biển + mảng đại dương uốn chúi dưới mảng lục địa, rãnh, manti, (núi lửa, giọt mác-ma)
//   volcano / volcanoSection   núi lửa hình nón (tuyết, hơi, tro, dòng dung nham; không ngọn lửa) và mặt cắt có túi mác-ma
//   cone        núi lửa nhỏ (chấm trên sơ đồ, Vành đai lửa)
//   globePlates quả cầu chia tấm mảng màu đất (Voronoi), trả về cả điểm trên mép mảng để rải núi lửa, núi, chấm
//   rockChunk, shell, seaBand, skyBand, snowCap  mảnh nhỏ
//   roundWin    khung tròn trên giấy điệp (ba lựa chọn Dừng lại nghĩ); card = nền thẻ kem
//   run         máy xuất SVG + JPEG cho thư mục chủ đề này
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên (máy xuất chặn stroke/gradient/text).
// Chạy một bài:  node design/illustrations/trai-dat-chuyen-dong/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/trai-dat-chuyen-dong/svg/, JPEG vào content/images/own/trai-dat-chuyen-dong/
//   không --repo: <tmpdir>/<label>-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, tornBand, ghost, fades, uid, leafyTree, sunSky, dayCloud, book, room, pebble,
} from "../he-mat-troi-va-trong-luc/kit13.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, tornBand, ghost, fades, uid, leafyTree, sunSky, dayCloud, book, room, pebble,
};

// ---------------------------------------------------------------------------
// Bộ màu lớp (SK-104). Token style E pha màu đất, đá tự nhiên dịu. face = mặt giấy, deep = lớp dưới làm mép,
// light = mảnh sáng / vân. Bé gặp lại đúng các màu này ở mọi mặt cắt của chủ đề.
export const LY = {
  crust: { face: "#C9A57A", deep: "#A07E55", light: "#DDC29C" }, // vỏ lục địa: nâu đất nhạt
  ocean: { face: "#4E6670", deep: "#3A4E57", light: "#6B828B" }, // vỏ đại dương: xám xanh sẫm
  litho: { face: "#7D8B6B", deep: "#5F6D50", light: "#98A585" }, // phần trên cứng của manti: xanh rêu xám
  mantle: { face: "#C2653E", deep: "#97492B", light: "#D9895E" }, // manti chảy chậm: đỏ cam đất
  outer: { face: "#EDA63C", deep: "#C9832A", light: "#F6C66C" }, // nhân ngoài: cam vàng sáng
  inner: { face: "#F8ECC2", deep: "#EBD08A", light: "#FFFBEC" }, // nhân trong: vàng trắng
  sea: { face: "#5E93B5", deep: "#467FA3", light: "#8DBBD3" }, // nước biển: xanh lam (K.sea)
  magma: { face: "#E5672F", deep: "#B9481F", light: "#F59A58" }, // mác-ma, dung nham: cam đỏ (sáng hơn manti)
};
/** Dải đối lưu: đá ấm đi lên (cam sáng) và đá nguội đi xuống (đỏ nâu sẫm). */
export const CONV = { warm: "#F0A55E", cool: "#7E3A24" };
/** Lớp trầm tích, từ trên xuống: kem, nâu nhạt, gạch, xám đá. Mỗi lớp { face, deep }. */
export const SED = [
  { face: "#ECDDB8", deep: "#D2BF95" }, // kem
  { face: "#C9A67B", deep: "#AE8B60" }, // nâu nhạt
  { face: "#B96B4C", deep: "#985339" }, // gạch
  { face: "#8F8C86", deep: "#75726C" }, // xám đá
];
/** Màu cảnh: đá xám, tuyết, tro, cỏ, cát, trời. */
export const SC = {
  rock: "#8A8178", rockDeep: "#6D655D", rockLight: "#A59C92",
  snow: "#F7F3EA", snowShade: "#DCD8CE",
  ash: "#8F8B86", ashDeep: "#6F6B66", ashLight: "#B3AFA8",
  steam: "#F4F1EA",
  lavaCrust: "#3A302B", // vỏ dung nham nguội (than tre ấm)
  grass: C.grass, grassTop: C.grassTop, grassDeep: C.grassDeep,
  sand: "#E3CB94", sandDeep: "#C9AE74",
  sky: "#A9CBDC", skyPale: "#C9DDE6",
  card: K.bgCream, // nền thẻ kem
  metal: "#9AA3A6", metalDeep: "#717B7F", metalLight: "#C3CACC",
};

/** Màu như giấy can: pha về phía giấy điệp nhạt (k = 0 giữ nguyên, 1 = giấy). */
export const dim = (c, k = 0.72) => mix(c, "#F3EBDA", k);
const dimLy = (L, k) => ({ face: dim(L.face, k), deep: dim(L.deep, k), light: dim(L.light, k) });

// ---------------------------------------------------------------------------
// Hình học nhỏ
/** Hình quạt (góc màn hình, độ; a0 → a1 theo chiều kim đồng hồ). */
export function sector(cx, cy, r, a0, a1) {
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  const large = ((a1 - a0 + 360) % 360) > 180 ? 1 : 0;
  return `M${r2(cx)} ${r2(cy)} L${r2(x0)} ${r2(y0)} A${r2(r)} ${r2(r)} 0 ${large} 1 ${r2(x1)} ${r2(y1)} Z`;
}
/** Đường gợn (polyline) theo hàm f(x) từ x0 tới x1, bước step. */
export const sampleLine = (x0, x1, f, step = 8) => {
  const pts = [];
  for (let x = x0; x < x1; x += step) pts.push([x, f(x)]);
  pts.push([x1, f(x1)]);
  return pts;
};
/** Dải kín giữa hai đường top(x), bot(x). */
export const bandBetween = (x0, x1, top, bot, step = 8) => {
  const a = sampleLine(x0, x1, top, step), b = sampleLine(x0, x1, bot, step).reverse();
  return poly([...a, ...b]);
};
/** Nhiễu mép giấy xé: hàm x → độ lệch nhỏ (mượt), dùng cộng vào mép lớp. */
export function wobble(seed, amp = 3, period = 70) {
  const rand = rng(seed);
  const ph = [rand() * 6.28, rand() * 6.28, rand() * 6.28];
  return (x) => amp * (0.6 * Math.sin(x / period + ph[0]) + 0.3 * Math.sin(x / (period * 0.43) + ph[1]) + 0.1 * Math.sin(x / (period * 0.19) + ph[2]));
}

// ---------------------------------------------------------------------------
/** Bán kính các lớp theo phần R (gần đúng tỉ lệ thật, vỏ dày hơn thật một chút để còn thấy). */
export const RADII = { crust: 1, mantle: 0.958, outer: 0.546, inner: 0.192 };

/** Các đĩa lớp đồng tâm (dùng cho góc tư, nửa bổ đôi). lit = khoá lớp sáng (các lớp khác nhạt như giấy can). */
function layerDiscs(cx, cy, R, shape, { lit = null, dimK = 0.72, glow = true } = {}) {
  const col = (k) => (lit && lit !== k ? dimLy(LY[k], dimK) : LY[k]);
  const order = [["crust", RADII.crust], ["mantle", RADII.mantle], ["outer", RADII.outer], ["inner", RADII.inner]];
  let s = "";
  for (const [k, f] of order) {
    const c = col(k), r = R * f;
    s += gD(pD(shape(r), c.deep), k === "crust" ? "paperE" : "paperFlat");
    s += gD(pD(shape(r - Math.max(3, R * (k === "crust" ? 0.012 : 0.018))), c.face), "paperCut");
    if (k === "mantle") {
      // vân manti: vài dải cong nhạt
      const rand = rng(7);
      let v = "";
      for (let i = 0; i < 5; i++) {
        const rr = R * (0.62 + i * 0.07);
        v += pD(shape(rr + R * 0.012), c.light, ` opacity="${r2(0.28 + rand() * 0.1)}"`) + pD(shape(rr), c.face);
      }
      s += gD(v, "paperCut");
    }
    if (k === "inner" && glow && (!lit || lit === "inner")) s += gD(pD(shape(r * 0.62), c.light, ' opacity="0.85"'), "paperCut");
  }
  return s;
}

/**
 * Trái Đất cắt một góc tư: quả cầu (bộ mảnh Discoverer #7, không châu lục thật) + hình quạt góc trên phải (a0 → a1)
 * lộ bốn lớp. lit = "crust" | "mantle" | "outer" | "inner" → chỉ lớp đó đậm, phần còn lại (cả mặt cầu) nhạt.
 */
export function earthCut(cx, cy, R, { a0 = -90, a1 = 0, lit = null, spin = 30, dimK = 0.72 } = {}) {
  let globe = earth({ cx, cy, R, night: false, spin });
  if (lit) globe = `<g opacity="0.32">${globe}</g>`;
  const shape = (r) => sector(cx, cy, r, a0, a1);
  return globe + layerDiscs(cx, cy, R, shape, { lit, dimK });
}

/** Mặt cắt Trái Đất bổ đôi nhìn thẳng: bốn vòng lớp đồng tâm; nửa vỏ ngoài (biển, đất) thò ra phía sau bên phải. */
export function earthHalf(cx, cy, R, { lit = null, back = true, spin = 60 } = {}) {
  let s = "";
  if (back) {
    const id = uid("clipHalf");
    s += `<defs><clipPath id="${id}"><rect x="${r2(cx)}" y="${r2(cy - R * 1.2)}" width="${r2(R * 1.4)}" height="${r2(R * 2.4)}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${id})"><g transform="translate(${r2(R * 0.16)} 0)">${earth({ cx, cy, R, night: false, spin })}</g></g>`;
  }
  const shape = (r) => `M${r2(cx - r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx + r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx - r)} ${r2(cy)} Z`;
  return s + layerDiscs(cx, cy, R, shape, { lit });
}

// ---------------------------------------------------------------------------
/**
 * Dải giấy thuôn chạy theo cung elip tâm (cx, cy), bán trục rx, ry, từ góc a0 tới a1 (độ màn hình; a1 < a0 thì đi
 * ngược). Đuôi mảnh (w0), đầu dày (w1) bo tròn: mắt đọc được hướng đi mà không cần mũi tên.
 */
export function ribbonPath(cx, cy, rx, ry, a0, a1, w0, w1, n = 28) {
  const L = [], Rr = [];
  const pt = (a) => [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 + (a1 - a0) * t;
    const [x, y] = pt(a), [xa, ya] = pt(a + (a1 > a0 ? 0.5 : -0.5));
    const ang = Math.atan2(ya - y, xa - x), nx = -Math.sin(ang), ny = Math.cos(ang);
    const w = (w0 + (w1 - w0) * Math.pow(t, 0.8)) / 2;
    L.push([x + nx * w, y + ny * w]);
    Rr.push([x - nx * w, y - ny * w]);
  }
  // đầu tròn: nửa vòng quanh điểm cuối
  const [ex, ey] = pt(a1), [ex0, ey0] = pt(a1 - (a1 > a0 ? 0.5 : -0.5));
  const ang = Math.atan2(ey - ey0, ex - ex0), cap = [];
  for (let k = 1; k < 8; k++) {
    const aa = ang + Math.PI / 2 - (Math.PI * k) / 8;
    cap.push([ex + Math.cos(aa) * (w1 / 2), ey + Math.sin(aa) * (w1 / 2)]);
  }
  return poly([...L, ...cap, ...Rr.reverse()]);
}
/** Dải thuôn + hai bản mờ lùi phía sau theo đường đi (gợi hướng). */
export function ribbon(cx, cy, rx, ry, a0, a1, w0, w1, color, { ghosts = 2, lag = 16, op = 1 } = {}) {
  const dir = a1 > a0 ? 1 : -1;
  let s = "";
  for (let i = ghosts; i >= 1; i--) {
    s += gD(pD(ribbonPath(cx, cy, rx, ry, a0 - dir * lag * i, a1 - dir * lag * i, w0, w1 * 0.92), color, ` opacity="${r2(op * (0.42 - 0.14 * (i - 1)))}"`), "paperCut");
  }
  return s + gD(pD(ribbonPath(cx, cy, rx, ry, a0, a1, w0, w1), color, op < 1 ? ` opacity="${r2(op)}"` : ""), "paperFlat");
}
/**
 * Một ô đối lưu: dải ấm đi lên ở một bên (side = "left": lên ở mép trái ô, "right": lên ở mép phải), chạy ngang
 * phía trên; dải nguội đi xuống ở bên kia, chạy ngang phía dưới.
 */
export function convCell(cx, cy, rx, ry, { side = "left", w = 26, ghosts = 2, op = 1, warm = CONV.warm, cool = CONV.cool } = {}) {
  if (side === "left") {
    // lên ở trái (180 → 260), xuống ở phải (0 → 80), theo chiều kim đồng hồ
    return ribbon(cx, cy, rx, ry, 140, 300, w * 0.25, w, warm, { ghosts, op }) + ribbon(cx, cy, rx, ry, -40, 120, w * 0.25, w, cool, { ghosts, op });
  }
  // lên ở phải (0 → -80), xuống ở trái (180 → 260 ngược): ngược chiều kim đồng hồ
  return ribbon(cx, cy, rx, ry, 40, -120, w * 0.25, w, warm, { ghosts, op }) + ribbon(cx, cy, rx, ry, 220, 60, w * 0.25, w, cool, { ghosts, op });
}

/**
 * Dải manti (x0..x1, y0..y1) màu đỏ cam đất, mép trên gợn nhẹ; cells = số ô đối lưu (0 = không). cold = manti
 * nguội xám xanh (lựa chọn "nguội hẳn"). Hai ô kề nhau đi lên cùng ở giữa (ô trái lên bên phải, ô phải lên bên trái).
 */
export function mantleBand(x0, x1, y0, y1, { cells = 2, seed = 5, cold = false, cellOp = 1, w = null, ghosts = 2 } = {}) {
  const M = cold ? { face: "#8E9A9C", deep: "#6F7C7F", light: "#A9B3B4" } : LY.mantle;
  const wb = wobble(seed, 3, 60);
  let s = gD(pD(bandBetween(x0 - 10, x1 + 10, (x) => y0 + wb(x), () => y1 + 10), M.deep), "paperFlat");
  s += gD(pD(bandBetween(x0 - 10, x1 + 10, (x) => y0 + 6 + wb(x), () => y1 + 10), M.face), "paperCut");
  if (cells > 0 && !cold) {
    const cw = (x1 - x0) / cells, cy = (y0 + y1) / 2 + 4, rx = cw * 0.36, ry = (y1 - y0) * 0.3;
    for (let i = 0; i < cells; i++) {
      const cx = x0 + cw * (i + 0.5);
      const side = cells === 1 ? "left" : i < cells / 2 ? "right" : "left";
      s += convCell(cx, cy, rx, ry, { side, w: w ?? Math.min(34, ry * 0.42), op: cellOp, ghosts });
    }
  }
  return s;
}

/**
 * Tấm mảng: vỏ (crust | ocean) dày tc trên lớp xanh rêu xám dày tl, từ x0 tới x1, mặt trên ở y (hàm hoặc số).
 * Hai đầu cắt thẳng hơi xé. Trả về SVG.
 */
export function plate(x0, x1, y, { tc = 26, tl = 34, crust = "crust", seed = 3, topF = null, grassTop = false } = {}) {
  const top = topF ?? (() => y);
  const wb = wobble(seed, 2.5, 50);
  const Cc = LY[crust], Lt = LY.litho;
  let s = gD(pD(bandBetween(x0, x1, (x) => top(x) + tc - 2 + wb(x), (x) => top(x) + tc + tl), Lt.deep), "paperE");
  s += gD(pD(bandBetween(x0 + 3, x1 - 3, (x) => top(x) + tc + wb(x), (x) => top(x) + tc + tl - 5), Lt.face), "paperCut");
  s += gD(pD(bandBetween(x0, x1, (x) => top(x), (x) => top(x) + tc + wb(x)), Cc.deep), "paperFlat");
  s += gD(pD(bandBetween(x0 + 3, x1 - 3, (x) => top(x) + 4, (x) => top(x) + tc - 4 + wb(x)), Cc.face), "paperCut");
  if (grassTop) s += gD(pD(bandBetween(x0, x1, (x) => top(x) - 2, (x) => top(x) + 7), SC.grass), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
/**
 * Chồng lớp trầm tích: các lớp SED (hoặc cols) từ trên xuống, dày thick[i]; mặt dưới cùng ở yBase. fold(x) = độ
 * nâng lên (âm = lên) cộng vào mọi lớp (nếp uốn song song); fold có thể là mảng hàm theo lớp. clip = [x0, x1].
 * cols: danh sách { face, deep } từ trên xuống. Trả về { svg, topF } với topF(x) = mặt trên cùng.
 */
export function sedLayers(x0, x1, yBase, { thick = [34, 34, 34, 34], fold = () => 0, cols = SED, seed = 11, step = 6, edge = 3 } = {}) {
  const n = thick.length;
  const f = (i) => (Array.isArray(fold) ? fold[i] : fold);
  const bottoms = [];
  let acc = 0;
  for (let i = n - 1; i >= 0; i--) {
    bottoms[i] = acc;
    acc += thick[i];
  }
  let s = "";
  const wbs = thick.map((_, i) => wobble(seed + i * 7, 2.2, 45));
  // vẽ từ dưới lên: mỗi lớp là dải giữa mặt trên và mặt dưới
  for (let i = n - 1; i >= 0; i--) {
    const c = cols[i % cols.length];
    const topY = (x) => yBase - bottoms[i] - thick[i] + f(i)(x) + wbs[i](x);
    const botY = (x) => yBase - bottoms[i] + f(i)(x) + (i < n - 1 ? wbs[i + 1](x) : 0) + 1;
    s += gD(pD(bandBetween(x0, x1, topY, botY, step), c.deep), i === 0 ? "paperE" : "paperFlat");
    s += gD(pD(bandBetween(x0, x1, (x) => topY(x) + edge, botY, step), c.face), "paperCut");
  }
  const topF = (x) => yBase - acc + f(0)(x) + wbs[0](x);
  return { svg: s, topF };
}
/** Hàm uốn hình sin: biên độ amp, bước sóng wl, pha ph (độ), bao quanh tâm xc với độ rộng span (ngoài span = 0). */
export const foldSine = (amp, wl, { ph = 0, xc = null, span = null, lift = 0 } = {}) => (x) => {
  let env = 1;
  if (xc !== null && span !== null) {
    const u = Math.abs(x - xc) / span;
    env = u >= 1 ? 0 : 0.5 + 0.5 * Math.cos(u * Math.PI);
  }
  return env * (-amp * Math.sin(((x / wl) * 360 + ph) * (Math.PI / 180)) - lift);
};

// ---------------------------------------------------------------------------
/** Vỏ sò giấy kem (vỏ sò quạt có gân). (cx, cy) = giữa, s = rộng, rot = xoay. */
export function shell(cx, cy, s, { rot = 0, col = "#F4EAD3", deep = "#D7C6A2", rib = "#E2D2AF" } = {}) {
  const tf = ` transform="translate(${r2(cx)} ${r2(cy)}) rotate(${r2(rot)})"`;
  const fan = `M0 ${r2(s * 0.42)} L${r2(-s * 0.5)} ${r2(-s * 0.05)} Q${r2(-s * 0.42)} ${r2(-s * 0.46)} 0 ${r2(-s * 0.48)} Q${r2(s * 0.42)} ${r2(-s * 0.46)} ${r2(s * 0.5)} ${r2(-s * 0.05)} Z`;
  const ear = poly([[-s * 0.16, s * 0.34], [s * 0.16, s * 0.34], [s * 0.12, s * 0.48], [-s * 0.12, s * 0.48]]);
  let ribs = "";
  for (let i = -2; i <= 2; i++) {
    const a = (i * 17 * Math.PI) / 180, len = s * 0.74;
    const x1 = Math.sin(a) * len, y1 = s * 0.36 - Math.cos(a) * len;
    const w = s * 0.035;
    ribs += poly([[-w * 0.3, s * 0.34], [w * 0.3, s * 0.34], [x1 + w, y1], [x1 - w, y1]]);
  }
  return gD(`<g${tf}>${pD(fan, deep)}${pD(ear, deep)}</g>`, "paperFlat") + gD(`<g${tf}><g transform="translate(-1.5 -2) scale(0.95)">${pD(fan, col)}</g></g>`, "paperCut") + gD(`<g${tf}>${pD(ribs, rib)}</g>`, "paperCut");
}

/** Cục đá giấy (blob nhiều cạnh): lớp sẫm, mặt, một mảnh sáng. sharp = cạnh sắc (đa giác) thay vì tròn. */
export function rockChunk(cx, cy, rx, ry, col, { seed = 3, sharp = false, n = 9, light = true } = {}) {
  const rand = rng(seed), pts = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + rand() * (240 / n);
    const k = 0.82 + rand() * 0.22;
    pts.push([cx + Math.cos((a * Math.PI) / 180) * rx * k, cy + Math.sin((a * Math.PI) / 180) * ry * k]);
  }
  const shape = sharp ? poly : blob;
  const inner = pts.map(([x, y]) => [cx + (x - cx) * 0.92 - rx * 0.03, cy + (y - cy) * 0.9 - ry * 0.05]);
  let s = gD(pD(shape(pts), col.deep)) + gD(pD(shape(inner), col.face), "paperFlat");
  if (light) {
    const lp = inner.slice(0, Math.ceil(n / 2.2)).map(([x, y]) => [cx + (x - cx) * 0.8 - rx * 0.06, cy + (y - cy) * 0.8 - ry * 0.08]);
    lp.push([cx - rx * 0.05, cy - ry * 0.05]);
    s += gD(pD(shape(lp), col.light, ' opacity="0.55"'), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
/** Biển nhìn ngang (mặt cắt): nước từ wy xuống yb, từ x0 tới x1; vài dải sóng sáng gần mặt. */
export function seaBand(x0, x1, wy, yb, { seed = 4, waves = 5, col = LY.sea } = {}) {
  const rand = rng(seed);
  let s = gD(rect(x0, wy, x1 - x0, yb - wy, col.deep), "paperFlat") + gD(rect(x0, wy + 8, x1 - x0, yb - wy - 8, col.face), "paperCut");
  let w = "";
  for (let i = 0; i < waves; i++) {
    const x = x0 + 20 + rand() * (x1 - x0 - 60), y = wy + 16 + rand() * Math.min(60, (yb - wy) * 0.4), len = 40 + rand() * 70;
    w += pD(`M${r2(x)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y - 5)} ${r2(x + len)} ${r2(y)} Q${r2(x + len / 2)} ${r2(y + 3)} ${r2(x)} ${r2(y)} Z`, col.light, ' opacity="0.8"');
  }
  return s + gD(w, "paperCut");
}
/** Trời ngày phẳng (một màu) từ 0 tới y. */
export const skyBand = (W, y, col = SC.sky) => rect(-5, -5, W + 10, y + 5, col);

/** Chóp tuyết trên đỉnh tam giác (px, py) với hai sườn xuống tới (lx, ly), (rx, ry); k = phần sườn có tuyết. */
export function snowCap(px, py, lx, ly, rx, ry, k = 0.3, seed = 5) {
  const rand = rng(seed);
  const L = [px + (lx - px) * k, py + (ly - py) * k], R = [px + (rx - px) * k, py + (ry - py) * k];
  const pts = [[px, py], R];
  const n = 4;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = R[0] + (L[0] - R[0]) * t, y = R[1] + (L[1] - R[1]) * t + (i % 2 ? 10 + rand() * 8 : -4);
    pts.push([x, y]);
  }
  pts.push(L);
  return gD(pD(poly(pts), SC.snow), "paperFlat");
}

// ---------------------------------------------------------------------------
/**
 * Núi lửa hình nón nhìn ngang (không ngọn lửa). (x, baseY) = giữa chân núi, w = bề rộng chân, h = cao.
 * snow: chóp tuyết; steam: làn hơi trắng mỏng; ash: đám tro xám bốc lên; lava: dòng dung nham chảy xuống sườn phải;
 * col: màu thân núi { face, deep, light }; dimK > 0 = nhạt cả núi.
 */
export function volcano(x, baseY, w, h, { snow = false, steam = false, ash = false, lava = false, seed = 7, col = null, crater = 0.16 } = {}) {
  const c = col ?? { face: SC.rock, deep: SC.rockDeep, light: SC.rockLight };
  const cw = w * crater; // miệng
  const top = baseY - h;
  const body = `M${r2(x - w / 2)} ${r2(baseY)} Q${r2(x - w * 0.22)} ${r2(baseY - h * 0.28)} ${r2(x - cw / 2)} ${r2(top)} L${r2(x - cw * 0.2)} ${r2(top + h * 0.03)} L${r2(x + cw * 0.2)} ${r2(top + h * 0.03)} L${r2(x + cw / 2)} ${r2(top)} Q${r2(x + w * 0.22)} ${r2(baseY - h * 0.28)} ${r2(x + w / 2)} ${r2(baseY)} Z`;
  const shade = `M${r2(x + cw * 0.15)} ${r2(top + h * 0.03)} L${r2(x + cw / 2)} ${r2(top)} Q${r2(x + w * 0.22)} ${r2(baseY - h * 0.28)} ${r2(x + w / 2)} ${r2(baseY)} L${r2(x + w * 0.08)} ${r2(baseY)} Q${r2(x + w * 0.06)} ${r2(baseY - h * 0.5)} ${r2(x + cw * 0.15)} ${r2(top + h * 0.03)} Z`;
  let s = "";
  if (ash) s += ashCloud(x, top - h * 0.05, w * 0.55, h * 0.75, seed);
  if (steam && !ash) s += steamWisp(x, top, h * 0.32, seed);
  s += gD(pD(body, c.deep)) + gD(pD(shade, mix(c.deep, "#000000", 0.08), ' opacity="0.55"'), "paperCut");
  // mặt sáng bên trái
  // mép mặt sáng trùng mép thân núi: không để lộ viền thân sẫm (style E không nét viền)
  const lit = `M${r2(x - w / 2)} ${r2(baseY)} Q${r2(x - w * 0.22)} ${r2(baseY - h * 0.28)} ${r2(x - cw / 2)} ${r2(top)} L${r2(x - cw * 0.05)} ${r2(top + h * 0.05)} Q${r2(x - w * 0.08)} ${r2(baseY - h * 0.45)} ${r2(x - w * 0.12)} ${r2(baseY - 2)} Z`;
  s += gD(pD(lit, c.face), "paperCut");
  if (snow) {
    const rand = rng(seed + 3), k = 0.3;
    const lx = x - cw / 2 - (w / 2 - cw / 2) * k * 0.62, rx = x + cw / 2 + (w / 2 - cw / 2) * k * 0.62, sy = top + h * k;
    const pts = [[x - cw / 2, top], [x - cw * 0.2, top + h * 0.03], [x + cw * 0.2, top + h * 0.03], [x + cw / 2, top], [rx, sy]];
    for (let i = 1; i < 5; i++) {
      const t = i / 5;
      pts.push([rx + (lx - rx) * t, sy + (i % 2 ? h * 0.07 + rand() * h * 0.04 : -h * 0.02)]);
    }
    pts.push([lx, sy]);
    s += gD(pD(poly(pts), SC.snow), "paperFlat") + gD(pD(poly([[x + cw * 0.15, top + h * 0.03], [x + cw / 2, top], [rx, sy], [x + w * 0.05, sy + h * 0.05]]), SC.snowShade, ' opacity="0.8"'), "paperCut");
  }
  // miệng tối
  s += gD(ell(x, top + h * 0.015, cw * 0.42, h * 0.025, mix(c.deep, "#000000", 0.35)), "paperCut");
  if (lava) s += lavaStream(x + cw * 0.15, top + h * 0.03, x + w * 0.3, baseY - 4, Math.max(10, w * 0.05), seed);
  return s;
}
/** Dòng dung nham giấy: dải cam đỏ uốn từ (xa, ya) xuống (xb, yb); lớp giấy dưới đỏ sẫm lệch xuống phải (không viền quanh). */
export function lavaStream(xa, ya, xb, yb, wd, seed = 3) {
  const rand = rng(seed);
  const n = 14, L = [], R = [], core = [], coreR = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = xa + (xb - xa) * t + Math.sin(t * 7 + rand()) * wd * 0.8, y = ya + (yb - ya) * t;
    const w = wd * (0.5 + t * 0.9);
    L.push([x - w, y]);
    R.push([x + w, y]);
    core.push([x - w * 0.45, y]);
    coreR.push([x + w * 0.45, y]);
  }
  return gD(pD(poly([...L, ...R.slice().reverse()].map(([x, y]) => [x + 3, y + 4])), LY.magma.deep), "paperFlat") +
    gD(pD(poly([...L, ...R.reverse()]), LY.magma.face), "paperFlat") + gD(pD(poly([...core, ...coreR.reverse()]), LY.magma.light), "paperCut");
}
/** Làn hơi trắng mỏng trên miệng núi: ba cụm tròn thưa, nghiêng phải. */
export function steamWisp(x, y, h, seed = 5) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    s += cD(x + t * h * 0.7 + (rand() - 0.5) * 8, y - 8 - t * h, h * (0.12 + t * 0.1), SC.steam, ` opacity="${r2(0.9 - t * 0.45)}"`);
  }
  return gD(s, "paperFlat");
}
/** Đám tro xám bốc lên (cột cụm tròn, nở dần lên trên). */
export function ashCloud(x, y, w, h, seed = 9) {
  const rand = rng(seed);
  let back = "", mid = "", front = "";
  for (let i = 0; i < 14; i++) {
    const t = i / 13, cy = y - t * h, cx = x + Math.sin(t * 3) * w * 0.12 + (rand() - 0.5) * w * 0.2;
    const r = w * (0.14 + t * 0.26) * (0.85 + rand() * 0.3);
    back += cD(cx + 6, cy + 6, r * 1.05, SC.ashDeep);
    mid += cD(cx, cy, r, SC.ash);
    if (i % 2) front += cD(cx - r * 0.3, cy - r * 0.3, r * 0.45, SC.ashLight);
  }
  return gD(back, "paperE") + gD(mid, "paperFlat") + gD(front, "paperCut", ' opacity="0.8"');
}
/** Núi lửa nhỏ (chấm trên sơ đồ): nón nâu xám, chóp đỏ cam (miệng mác-ma), không lửa. s = cao. */
export function cone(x, baseY, s, { col = null, tip = LY.magma.face } = {}) {
  const c = col ?? { face: "#8A6A52", deep: "#6A4E3A" };
  const w = s * 1.25;
  const body = poly([[x - w / 2, baseY], [x - s * 0.1, baseY - s], [x + s * 0.1, baseY - s], [x + w / 2, baseY]]);
  const shade = poly([[x + s * 0.02, baseY - s], [x + s * 0.1, baseY - s], [x + w / 2, baseY], [x + w * 0.1, baseY]]);
  const cap = poly([[x - s * 0.1, baseY - s], [x + s * 0.1, baseY - s], [x + s * 0.2, baseY - s * 0.72], [x + s * 0.06, baseY - s * 0.8], [x - s * 0.05, baseY - s * 0.68], [x - s * 0.2, baseY - s * 0.74]]);
  return gD(pD(body, c.face), "paperFlat") + gD(pD(shade, c.deep, ' opacity="0.7"'), "paperCut") + gD(pD(cap, tip), "paperCut");
}

/**
 * Mặt cắt một núi lửa: nón (thân đá xám nâu), ống dẫn mảnh và túi mác-ma hình giọt dưới chân; đất hai bên.
 * hi = "chamber" | "lava" | "ash" | "sand" | null: thứ nổi bật (các phần khác nhạt).
 */
export function volcanoSection(W, H, { x = W / 2, groundY = H * 0.5, w = W * 0.78, h = H * 0.33, hi = null, seed = 4 } = {}) {
  const fade = (c) => (hi && hi !== "chamber" ? dim(c, 0.55) : c);
  const fadeV = hi && hi !== "chamber" && hi !== null;
  let s = skyBand(W, groundY + 4, SC.skyPale);
  // đất: lớp vỏ nâu nhạt (mặt cắt) dưới mặt đất
  const wb = wobble(seed, 3, 60);
  s += gD(pD(bandBetween(-10, W + 10, (xx) => groundY + wb(xx), () => H + 10), fade(LY.crust.deep)), "paperFlat");
  s += gD(pD(bandBetween(-10, W + 10, (xx) => groundY + 6 + wb(xx), () => H + 10), fade(LY.crust.face)), "paperCut");
  s += gD(pD(bandBetween(-10, W + 10, (xx) => groundY - 3 + wb(xx), (xx) => groundY + 8 + wb(xx)), fade(SC.grass)), "paperCut");
  // núi
  const vcol = fadeV ? { face: dim(SC.rock, 0.5), deep: dim(SC.rockDeep, 0.5), light: dim(SC.rockLight, 0.5) } : null;
  s += volcano(x, groundY + 6, w, h, { seed, col: vcol, ash: hi === "ash", lava: hi === "lava" });
  // ống dẫn + túi mác-ma
  const top = groundY + 6 - h;
  const cy = groundY + (H - groundY) * 0.58, rx = W * 0.15, ry = (H - groundY) * 0.22;
  const mag = hi && hi !== "chamber" ? dimLy(LY.magma, 0.55) : LY.magma;
  s += gD(pD(poly([[x - 7, top + h * 0.05], [x + 7, top + h * 0.05], [x + 10, cy - ry * 0.6], [x - 10, cy - ry * 0.6]]), mag.deep), "paperFlat");
  const drop = `M${r2(x)} ${r2(cy - ry * 1.25)} C${r2(x + rx * 0.5)} ${r2(cy - ry * 0.9)} ${r2(x + rx)} ${r2(cy - ry * 0.3)} ${r2(x + rx)} ${r2(cy + ry * 0.2)} C${r2(x + rx)} ${r2(cy + ry)} ${r2(x - rx)} ${r2(cy + ry)} ${r2(x - rx)} ${r2(cy + ry * 0.2)} C${r2(x - rx)} ${r2(cy - ry * 0.3)} ${r2(x - rx * 0.5)} ${r2(cy - ry * 0.9)} ${r2(x)} ${r2(cy - ry * 1.25)} Z`;
  s += gD(pD(drop, mag.deep)) + gD(`<g transform="translate(${r2(x)} ${r2(cy)}) scale(0.86) translate(${r2(-x)} ${r2(-cy)})">${pD(drop, mag.face)}</g>`, "paperFlat");
  s += gD(ell(x - rx * 0.3, cy - ry * 0.1, rx * 0.3, ry * 0.3, mag.light, ' opacity="0.8"'), "paperCut");
  if (hi === "sand") {
    // đụn cát nằm trọn trong khung, đè lên chân núi bên phải
    const sw = Math.min(170, W * 0.2), sx = Math.min(x + w * 0.46, W - sw - 16), sy = groundY + 6;
    s += gD(pD(`M${r2(sx - sw)} ${r2(sy)} Q${r2(sx)} ${r2(sy - sw * 1.25)} ${r2(sx + sw)} ${r2(sy)} Z`, SC.sandDeep)) + gD(pD(`M${r2(sx - sw + 12)} ${r2(sy)} Q${r2(sx - 10)} ${r2(sy - sw * 1.12)} ${r2(sx + sw - 24)} ${r2(sy)} Z`, SC.sand), "paperFlat");
  }
  return s;
}

// ---------------------------------------------------------------------------
/**
 * Mặt cắt mảng chìm (hút chìm). Khung W×H. wy = mặt nước biển, fy = đáy biển, tx = chỗ rãnh; bên phải là mảng trên
 * (đất liền cao ly). Mảng bên trái (sinker) chạy ngang tới gần tx rồi uốn chúi xuống dưới mảng bên phải với góc dip.
 * opts:
 *   sinker = "ocean" (mảng đại dương chìm dưới đất liền) | "land" (đất liền chìm dưới mảng đại dương: lựa chọn sai)
 *   mode = "sink" | "flat" (hai mảng chạm mép, nằm phẳng) | "apart" (tách nhau, dải cam dâng giữa) | "none" (không mảng chìm, mảng trên kéo dài)
 *   ghosts = số bản mờ của mảng chìm (lùi về phía sau theo hướng đi); volcanoes = mảng núi lửa trên đất liền [x...];
 *   drops = giọt mác-ma dâng từ mảng chìm lên núi lửa; mantleCells = ô đối lưu (0 = không)
 * Trả về { svg, slabTop(x), contTop(x), geo }.
 */
export function subduction(W, H, opts = {}) {
  const {
    wy = H * 0.3, fy = H * 0.44, tx = W * 0.46, ly = H * 0.24, tO = H * 0.055, tL = H * 0.07, tC = H * 0.13, dip = 38, bend = W * 0.22,
    sinker = "ocean", mode = "sink", ghosts = 0, volcanoes = [], drops = false, seed = 6, sky = SC.sky, trench = 0.5, snow = false,
    volcanoH = null, upper = "land",
  } = opts;
  const tPlate = tO + tL; // dày mảng chìm (vỏ + lớp cứng)
  const sinkCrust = sinker === "ocean" ? "ocean" : "crust";
  // đường mặt trên mảng chìm: ngang tới tx - bend*0.2, uốn dần tới góc dip
  const s0 = tx - bend * (mode === "sink" ? 0.55 : 0.15);
  const slabPts = (shift = 0) => {
    const pts = [];
    let x = -20, y = fy, ang = 0;
    const step = 6;
    pts.push([x, y]);
    let travelled = 0;
    while (y < H + tPlate * 2 && x < W + 40 && pts.length < 2000) {
      const along = x - (s0 + shift);
      ang = along <= 0 ? 0 : Math.min(dip, (dip * along) / bend);
      x += step * Math.cos((ang * Math.PI) / 180);
      y += step * Math.sin((ang * Math.PI) / 180);
      travelled += step;
      pts.push([x, y]);
    }
    return pts;
  };
  const offset = (pts, d) => pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return [p[0] - Math.sin(ang) * d, p[1] + Math.cos(ang) * d];
  });
  const slabBand = (pts, d0, d1) => poly([...offset(pts, d0), ...offset(pts, d1).reverse()]);
  const top = slabPts();
  const slabTop = (x) => {
    for (let i = 1; i < top.length; i++) if (top[i][0] >= x) return top[i][1];
    return H * 2;
  };
  // mảng trên (đất liền): mặt đất ly từ bờ tới W; sườn bờ xuống tới rãnh; đáy = max(slabTop, ly + tC)
  const coastX = tx + W * 0.08;
  const contBottom = ly + tC + tL;
  const contTop = (x) => {
    const tb = mode === "sink" ? slabTop(tx) - 2 : fy + H * 0.02;
    if (x <= tx) return tb;
    if (x < coastX) {
      const u = (x - tx) / (coastX - tx);
      return tb + (ly - tb) * (u * u * (3 - 2 * u));
    }
    return ly;
  };
  let s = skyBand(W, (sinker === "land" && mode === "sink" ? fy : wy) + 10, sky);
  // manti
  const mTop = sinker === "land" && mode === "sink" ? fy + tPlate * 0.6 : Math.min(fy, ly) + tC * 0.5;
  s += mantleBand(-10, W + 10, mTop, H + 10, { cells: opts.mantleCells ?? 0, seed: seed + 1 });
  // biển (cả rãnh): tới sâu hơn đáy biển một chút ở chỗ rãnh
  const trenchDepth = mode === "sink" ? slabTop(tx) - fy + 6 : 0;
  const seaRight = mode === "none" ? tx - W * 0.05 : coastX;
  if (sinker === "ocean" || mode !== "sink") s += seaBand(-10, seaRight, wy, fy + trenchDepth + 10, { seed });
  else s += seaBand(tx - 10, W + 10, wy, fy + 10, { seed }); // đất liền chìm: biển nằm trên mảng bên phải
  if (mode === "sink") {
    // bản mờ: mảng chìm lùi về phía sau
    for (let i = ghosts; i >= 1; i--) {
      const g0 = slabPts(-i * W * 0.05);
      const op = 0.18 + 0.12 * (ghosts - i);
      s += `<g opacity="${r2(op)}">${gD(pD(slabBand(g0, 0, tPlate), LY.litho.face), "paperCut")}</g>`;
    }
    const S = LY[sinkCrust];
    s += gD(pD(slabBand(top, 0, tPlate), LY.litho.deep), "paperE");
    s += gD(pD(slabBand(top, tO, tPlate - 4), LY.litho.face), "paperCut");
    s += gD(pD(slabBand(top, 0, tO + 2), S.deep), "paperFlat");
    s += gD(pD(slabBand(top, 3, tO - 2), S.face), "paperCut");
    if (sinker === "land") s += gD(pD(slabBand(top, -3, 6), SC.grass), "paperCut");
    // mảng trên: đất liền (hoặc mảng đại dương nếu sinker = land)
    const Up = sinker === "ocean" ? LY.crust : LY.ocean;
    const upTop = sinker === "ocean" ? contTop : () => fy;
    const upBot = (x) => Math.max(upTop(x) + 6, Math.min(slabTop(x) - 1, upTop(x) + (sinker === "ocean" ? tC : tO) + tL));
    const ux0 = tx - 2;
    s += gD(pD(bandBetween(ux0, W + 10, upTop, upBot, 5), LY.litho.deep), "paperE");
    s += gD(pD(bandBetween(ux0 + 4, W + 10, (x) => upTop(x) + (sinker === "ocean" ? tC : tO), (x) => upBot(x) - 4, 5), LY.litho.face), "paperCut");
    const crustBot = (x) => Math.min(upBot(x) - 4, upTop(x) + (sinker === "ocean" ? tC : tO));
    s += gD(pD(bandBetween(ux0, W + 10, upTop, crustBot, 5), Up.deep), "paperFlat");
    s += gD(pD(bandBetween(ux0 + 3, W + 10, (x) => upTop(x) + 4, (x) => crustBot(x) - 3, 5), Up.face), "paperCut");
    if (sinker === "ocean") s += gD(pD(bandBetween(coastX - 30, W + 10, (x) => contTop(x) - 3, (x) => contTop(x) + 8, 5), SC.grass), "paperCut");
  } else if (mode === "flat" || mode === "none") {
    // mảng trái (đại dương) phẳng tới tx; mảng phải (đất liền) từ tx
    if (mode === "flat") s += plate(-10, tx + 2, fy, { tc: tO, tl: tL, crust: "ocean", seed });
    const right0 = mode === "none" ? -10 : tx - 2;
    const upTop = mode === "none" ? (x) => (x < tx - W * 0.05 ? fy : x < coastX ? contTop(Math.max(x, tx + 1)) : ly) : contTop;
    s += plate(right0, W + 10, ly, { tc: tC, tl: tL, crust: "crust", seed: seed + 2, topF: (x) => (mode === "none" ? upTop(x) : x <= tx ? fy : contTop(x)) });
    if (mode === "none") s += gD(pD(bandBetween(-10, tx - W * 0.05, () => fy, () => fy + tO), LY.ocean.face), "paperCut");
    s += gD(pD(bandBetween(coastX - 30, W + 10, (x) => contTop(x) - 3, (x) => contTop(x) + 8, 5), SC.grass), "paperCut");
  } else if (mode === "apart") {
    const gap = W * 0.07;
    s += plate(-10, tx - gap, fy, { tc: tO, tl: tL, crust: "ocean", seed });
    s += plate(tx + gap, W + 10, ly, { tc: tC, tl: tL, crust: "crust", seed: seed + 2, topF: (x) => contTop(x) });
    s += gD(pD(bandBetween(coastX - 30, W + 10, (x) => contTop(x) - 3, (x) => contTop(x) + 8, 5), SC.grass), "paperCut");
    // dải cam dâng lên trong khe
    s += gD(pD(poly([[tx - gap * 0.55, H + 10], [tx + gap * 0.55, H + 10], [tx + gap * 0.35, fy + 6], [tx - gap * 0.35, fy + 6]]), LY.magma.deep), "paperFlat");
    s += gD(pD(poly([[tx - gap * 0.3, H + 10], [tx + gap * 0.3, H + 10], [tx + gap * 0.16, fy + 10], [tx - gap * 0.16, fy + 10]]), LY.magma.light), "paperCut");
  }
  // núi lửa trên đất liền
  for (const vx of volcanoes) {
    const vh = volcanoH ?? H * 0.12;
    s += volcano(vx, contTop(vx) + 4, vh * 1.7, vh, { snow, seed: seed + Math.round(vx) });
  }
  if (drops && mode === "sink" && volcanoes.length) {
    const vx = volcanoes[0];
    const yS = slabTop(vx) - 6, yV = contTop(vx) + tC * 0.6;
    const rand = rng(seed + 9);
    let d = "";
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6, y = yS + (yV - yS) * t, x = vx + (rand() - 0.5) * 30 - (1 - t) * 10;
      const r = 7 + t * 6;
      d += pD(`M${r2(x)} ${r2(y - r * 1.6)} C${r2(x + r)} ${r2(y - r * 0.6)} ${r2(x + r)} ${r2(y + r)} ${r2(x)} ${r2(y + r)} C${r2(x - r)} ${r2(y + r)} ${r2(x - r)} ${r2(y - r * 0.6)} ${r2(x)} ${r2(y - r * 1.6)} Z`, LY.magma.face);
    }
    s += gD(d, "paperFlat");
    // túi mác-ma nhỏ dưới núi lửa
    s += gD(ell(vx, yV - 4, 34, 18, LY.magma.deep)) + gD(ell(vx - 3, yV - 6, 26, 12, LY.magma.face), "paperFlat");
    s += gD(rect(vx - 4, contTop(vx) - 2, 8, yV - contTop(vx), LY.magma.deep), "paperCut");
  }
  return { svg: s, slabTop, contTop, geo: { wy, fy, tx, ly, coastX, tPlate } };
}

// ---------------------------------------------------------------------------
// Quả cầu chia tấm mảng (sơ đồ tượng trưng, không châu lục thật).
const PLATE_COLS = [
  ["#B98E5E", "#96703F"], ["#C9A57A", "#A07E55"], ["#9E8A5C", "#7C6A42"], ["#B77B57", "#935D3E"],
  ["#A89B72", "#857852"], ["#C4A06A", "#9F7F4B"], ["#8F8A68", "#6E6A4C"], ["#B9946E", "#94734F"],
];
function clipPoly(pts, a, b, c) {
  // giữ phần a*x + b*y <= c
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const P0 = pts[i], P1 = pts[(i + 1) % pts.length];
    const d0 = a * P0[0] + b * P0[1] - c, d1 = a * P1[0] + b * P1[1] - c;
    if (d0 <= 0) out.push(P0);
    if ((d0 < 0 && d1 > 0) || (d0 > 0 && d1 < 0)) {
      const t = d0 / (d0 - d1);
      out.push([P0[0] + (P1[0] - P0[0]) * t, P0[1] + (P1[1] - P0[1]) * t]);
    }
  }
  return out;
}
/**
 * Quả cầu (cx, cy, R) chia thành các tấm mảng màu đất (Voronoi quanh các hạt seeds = [[u, v], …] theo phần R).
 * gap = khe giữa mảng (px). Trả về { svg, edges: [[x, y, nx, ny], …] (điểm trên mép mảng, không ở vành cầu),
 * centres: [[x, y], …] }. Mặt cầu có quầng sáng trên trái, vành tối dưới phải (lớp giấy).
 */
export function globePlates(cx, cy, R, { seeds = null, n = 7, seed = 12, gap = 7, back = LY.sea.deep } = {}) {
  const rand = rng(seed);
  const S = seeds ?? Array.from({ length: n }, (_, i) => {
    const a = (360 / n) * i + rand() * 30, r = i === 0 ? 0.05 : 0.45 + rand() * 0.35;
    return [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r];
  });
  const circ = Array.from({ length: 72 }, (_, i) => at(cx, cy, R, i * 5));
  const cells = S.map(([u, v], i) => {
    let pts = circ.slice();
    const px = cx + u * R, py = cy + v * R;
    S.forEach(([u2, v2], j) => {
      if (j === i) return;
      const qx = cx + u2 * R, qy = cy + v2 * R;
      const a = qx - px, b = qy - py, c = (qx * qx + qy * qy - px * px - py * py) / 2;
      pts = clipPoly(pts, a, b, c);
    });
    return { pts, px, py, i };
  });
  let s = gD(cD(cx + 4, cy + 6, R + 3, mix(back, "#000000", 0.25))) + gD(cD(cx, cy, R, back), "paperFlat");
  const id = uid("clipGlobe");
  let plates = "";
  const centres = [];
  for (const c of cells) {
    if (c.pts.length < 3) continue;
    const mx = c.pts.reduce((a, p) => a + p[0], 0) / c.pts.length, my = c.pts.reduce((a, p) => a + p[1], 0) / c.pts.length;
    centres.push([mx, my]);
    // co vào mỗi mép một chút (khe) theo hướng tâm vùng
    const inset = c.pts.map(([x, y]) => {
      const dx = mx - x, dy = my - y, L = Math.hypot(dx, dy) || 1;
      const onRim = Math.hypot(x - cx, y - cy) > R - 1.5;
      return onRim ? [x, y] : [x + (dx / L) * gap, y + (dy / L) * gap];
    });
    const [f, d] = PLATE_COLS[c.i % PLATE_COLS.length];
    plates += gD(pD(poly(inset), d), "paperFlat") + gD(pD(poly(inset.map(([x, y]) => [x + (mx - x) * 0.04 - 2, y + (my - y) * 0.04 - 3])), f), "paperCut");
  }
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R)}"/></clipPath></defs><g clip-path="url(#${id})">${plates}`;
  // vành tối (mặt cầu): lưỡi liềm trong mờ dưới phải, mảng sáng trên trái
  s += gD(pD(`M${r2(cx - R)} ${r2(cy)} A${r2(R)} ${r2(R)} 0 0 0 ${r2(cx + R)} ${r2(cy)} A${r2(R * 1.15)} ${r2(R * 1.0)} 0 0 1 ${r2(cx - R)} ${r2(cy)} Z`, "#3A2A1E", ' opacity="0.16" transform="rotate(-35 ' + r2(cx) + " " + r2(cy) + ')"'), "paperCut");
  s += gD(ell(cx - R * 0.38, cy - R * 0.42, R * 0.26, R * 0.16, "#FFF6E0", ` opacity="0.22" transform="rotate(-35 ${r2(cx - R * 0.38)} ${r2(cy - R * 0.42)})"`), "paperCut");
  s += "</g>";
  // điểm trên mép mảng (giữa hai ô, không sát vành cầu)
  const edges = [];
  for (let i = 0; i < cells.length; i++) {
    const pts = cells[i].pts;
    for (let k = 0; k < pts.length; k++) {
      const A = pts[k], B = pts[(k + 1) % pts.length];
      const onRimA = Math.hypot(A[0] - cx, A[1] - cy) > R - 1.5, onRimB = Math.hypot(B[0] - cx, B[1] - cy) > R - 1.5;
      if (onRimA && onRimB) continue;
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const m = Math.max(1, Math.floor(L / 34));
      for (let j = 0; j < m; j++) {
        const t = (j + 0.5) / m, x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t;
        if (Math.hypot(x - cx, y - cy) > R * 0.93) continue;
        if (edges.some(([ex, ey]) => Math.hypot(ex - x, ey - y) < 24)) continue;
        edges.push([x, y, -(B[1] - A[1]) / L, (B[0] - A[0]) / L]);
      }
    }
  }
  return { svg: s, edges, centres, cells };
}

/** Chấm đỏ cam nhỏ (núi lửa, động đất trên sơ đồ). */
export const dot = (x, y, r = 9, col = LY.magma) => gD(cD(x + 1, y + 2, r, col.deep)) + gD(cD(x, y, r * 0.8, col.face), "paperCut");
/** Vòng gợn kem nhỏ (động đất trên sơ đồ): hai vành mảnh trong mờ quanh một chấm. */
export function quakeRing(x, y, r = 16) {
  const ring = (rr, w) => `M${r2(x - rr)} ${r2(y)} A${r2(rr)} ${r2(rr)} 0 1 0 ${r2(x + rr)} ${r2(y)} A${r2(rr)} ${r2(rr)} 0 1 0 ${r2(x - rr)} ${r2(y)} Z M${r2(x - rr + w)} ${r2(y)} A${r2(rr - w)} ${r2(rr - w)} 0 1 1 ${r2(x + rr - w)} ${r2(y)} A${r2(rr - w)} ${r2(rr - w)} 0 1 1 ${r2(x - rr + w)} ${r2(y)} Z`;
  return gD(pD(ring(r, 3.5), "#FBF3DC", ' fill-rule="evenodd" opacity="0.9"') + pD(ring(r * 1.7, 3), "#FBF3DC", ' fill-rule="evenodd" opacity="0.55"') + cD(x, y, 3.5, "#FBF3DC"), "paperCut");
}

// ---------------------------------------------------------------------------
/**
 * Khung tròn (như Scientist #2): nền giấy điệp, cửa sổ tròn có vành giấy lõm; inner(cx, cy, r) vẽ bên trong (cắt
 * theo vòng tròn). bg = màu nền trong khung. Dùng cho bộ ba lựa chọn Dừng lại nghĩ.
 */
export function roundWin(W, H, inner, { r = null, cx = W / 2, cy = H / 2, bg = SC.card } = {}) {
  const rr = r ?? Math.min(W, H) * 0.44;
  const id = uid("win");
  let s = gD(cD(cx, cy, rr + 16, T.giay_lom), "paperLift");
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rr)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${rect(cx - rr - 2, cy - rr - 2, rr * 2 + 4, rr * 2 + 4, bg)}${inner(cx, cy, rr)}</g>`;
  return docLight(W, H, s, { bg: T.diep });
}

/** Nền thẻ kem (thẻ Chơi, lựa chọn "cùng nền giấy kem"). */
export const card = (W, H, body, seed = 5) => docLight(W, H, body, { bg: SC.card, seed });

// ---------------------------------------------------------------------------
// Máy xuất cho chủ đề này: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk104") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/trai-dat-chuyen-dong/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/trai-dat-chuyen-dong") : path.join(OUTBASE, "jpg");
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
