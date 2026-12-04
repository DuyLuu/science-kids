// SK-105 (designer 1, 03/12, lượt 7): bộ mảnh dùng chung cho hình giấy cắt Scientist #4 "Khí hậu trên Trái Đất".
// Bài 1–4 (bai1.mjs … bai4.mjs, designer 1) và bài 5–7 (designer 2) import file này. Theo `_topic.md` mục Quy ước hình.
//   ZONE / ZONE_ORDER   bộ màu đới chung: cực trắng xanh nhạt, lạnh xanh rêu thẫm, ôn hoà xanh lá non, khô vàng cát,
//                       nhiệt đới xanh lục đậm. Mỗi màu { face, deep }.
//   globeZones          quả cầu giấy cắt nhìn ngang (trục thẳng đứng): biển xanh, mảng đất tròn méo KHÔNG giống châu
//                       lục thật, năm dải đới vắt ngang (đất tô màu đới, biển phủ dải màu đới trong mờ, hai chỏm băng),
//                       xích đạo là dải kem mảnh. lit = một đới sáng, các đới khác nhạt như giấy can. Không lưới kinh vĩ.
//   CLIM, climateGraph  biểu đồ khí hậu giấy cắt: hàng trên 12 cột cam (nhiệt độ, tính từ vạch "rất lạnh" T_LO ở đáy),
//                       hàng dưới 12 cột xanh lam (lượng mưa), cùng khung, cùng thang cho cả chủ đề. Không chữ, không số.
//                       Cột mưa vượt P_HI thì cắt ở mép hàng, đầu cột rách giấy.
//   skySquare, skyGrid  "ô bầu trời": ô giấy nhỏ, mỗi ô một kiểu trời (nắng, mây, mưa, giông, tuyết, trống, nửa nắng nửa mây).
//   windRibbon          gió = dải giấy thuôn (đuôi mảnh, đầu dày tròn) chạy theo đường cong + bản mờ lùi phía sau.
//                       Không mũi tên.
//   landSea             sơ đồ đất–biển nhìn ngang: đất liền + đồi bên trái, biển bên phải; đất nóng cam nhạt, đất nguội
//                       xám xanh nhạt; gió vào/ra, giọt nước, khí ấm bốc lên, mây, mưa, Mặt Trời cao/thấp.
//   sunBeam, lightPatch tia nắng (dải giấy vàng kem thuôn) và vệt sáng trên đất (đậm nhỏ khi thẳng, loe nhạt khi xiên).
//   cảnh nhỏ: pine, palm, broadTree (leafyTree), dune, iceberg, jungle, grassTuft, rainStreaks, snowFlakes, frog,
//             penguin, cupScene (hai cốc nhựa: đất, nước), timer, glow (quầng ấm).
//   run                 máy xuất SVG + JPEG cho thư mục chủ đề này.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên (run chặn stroke/gradient/text).
// Chạy một bài:  node design/illustrations/khi-hau-tren-trai-dat/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/khi-hau-tren-trai-dat/svg/, JPEG vào content/images/own/khi-hau-tren-trai-dat/
//   không --repo: <tmpdir>/<label>-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  tornBand, ghost, fades, uid, leafyTree, sunSky, dayCloud, book, room, pebble,
  roundWin, card, dim, wobble, bandBetween, sampleLine, SC,
} from "../trai-dat-chuyen-dong/kit14.mjs";
import { starField } from "../he-mat-troi/kit.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  tornBand, ghost, fades, uid, leafyTree, sunSky, dayCloud, book, room, pebble,
  roundWin, card, dim, wobble, bandBetween, sampleLine, SC, starField,
};
/** Khung 5:6 (nền bảng stack/cycle) và 8:5 (bước thí nghiệm). */
export const B65 = { W: 854, H: 1024 };
export const S85 = R85;

// ---------------------------------------------------------------------------
// Bộ màu đới (Quy ước hình). face = mặt giấy, deep = lớp dưới làm mép.
export const ZONE = {
  polar: { face: "#E8F0F1", deep: "#C3D3D8" }, // trắng xanh nhạt
  cold: { face: "#5D7458", deep: "#465A42" }, // xanh rêu thẫm
  temperate: { face: "#A3C06E", deep: "#7F9C50" }, // xanh lá non
  dry: { face: "#E4C27A", deep: "#C5A15A" }, // vàng cát
  tropical: { face: "#2E7343", deep: "#1F5632" }, // xanh lục đậm
};
/** Thứ tự từ xích đạo ra cực. */
export const ZONE_ORDER = ["tropical", "dry", "temperate", "cold", "polar"];
/** Mép dải theo |y|/R (tượng trưng, phóng cho dễ thấy): nhiệt đới 0–0,24, khô –0,46, ôn hoà –0,66, lạnh –0,82, cực –1. */
export const ZONE_EDGES = [0, 0.24, 0.46, 0.66, 0.82, 1.0];
/** Biển, xích đạo, nắng, gió, cảnh. */
export const SEA = { face: "#5E93B5", deep: "#3F7399", light: "#8DBBD3", far: "#4F86AA", warm: "#5F9AA8", cool: "#4F7FA6" };
export const EQ = "#FBF1D6";
export const SUN = { beam: "#F7E3A0", beamOp: 0.78, hot: "#F2C04A", pale: "#F8EBC0" };
export const WIND = { face: "#FBF3DC", wet: "#EAF2F5", drop: "#4E86B3", dropDeep: "#356792" };
export const LAND = {
  warm: { face: "#E2A66B", deep: "#C08350", hill: "#D4925A" }, // đất nóng: cam nhạt
  cool: { face: "#A9BCC2", deep: "#8AA0A8", hill: "#98AEB6" }, // đất nguội: xám xanh nhạt
  neutral: { face: "#B9AE97", deep: "#9C917A", hill: "#AAA089" }, // trung tính (q5 bài 4)
  green: { face: "#7FA55A", deep: "#5F8445", hill: "#6E9A4C" }, // đồng ruộng xanh
  dry: { face: "#D8BE7E", deep: "#B89E60", hill: "#C9AE6C" }, // cỏ vàng khô
};
export const SKY = { day: "#A9CBDC", pale: "#C9DDE6", grey: "#B9C3C6", polar: "#CFE0E8", night: "#1F2C45", cream: "#EFE6D2" };
export const ICE = { face: "#EEF4F5", deep: "#C9D9DF", light: "#FFFFFF", blue: "#A8C8D6", crack: "#9CC0D0" };

// ---------------------------------------------------------------------------
// Quả cầu đới. Mảng đất theo (u, v) phần R từ tâm: [u, v, cỡ, số đỉnh, seed]. Không châu lục thật: các mảng tròn méo,
// đặt sao cho mỗi đới đều có đất; bán cầu nam không có đất ở đới lạnh (như thật, đới lạnh gần như chỉ ở bắc).
const GLOBE_LAND = [
  [-0.42, -0.6, 0.3, 10, 3],
  [0.3, -0.56, 0.34, 10, 5],
  [-0.06, -0.3, 0.2, 8, 9],
  [-0.44, 0.02, 0.27, 9, 7],
  [0.36, 0.1, 0.24, 9, 11],
  [-0.2, 0.44, 0.18, 8, 13],
  [0.4, 0.5, 0.14, 7, 17],
];
function landBlob(cx, cy, R, [u, v, size, n, seed], dx = 0, dy = 0) {
  const rand = rng(seed);
  const px = cx + u * R + dx, py = cy + v * R + dy;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + rand() * 20;
    const rr = R * size * (0.7 + rand() * 0.5);
    pts.push(at(px, py, rr, a));
  }
  return blob(pts);
}
/** Dải đới z (cả hai bán cầu) dạng các hình chữ nhật ngang. */
function zoneRects(cx, cy, R, z, pad = 0) {
  const i = ZONE_ORDER.indexOf(z);
  const a = ZONE_EDGES[i] * R, b = ZONE_EDGES[i + 1] * R;
  const x = cx - R - 4, w = R * 2 + 8;
  if (i === 0) return rect(x, cy - b - pad, w, 2 * b + 2 * pad, "#000");
  return rect(x, cy - b - pad, w, b - a + 2 * pad, "#000") + rect(x, cy + a - pad, w, b - a + 2 * pad, "#000");
}
/**
 * Quả cầu giấy cắt đới khí hậu nhìn ngang. Tuỳ chọn:
 *  zones   true: đất tô màu đới, biển phủ dải đới trong mờ, chỏm băng hai cực; false: đất xanh lá như bộ mảnh chung
 *  lit     tên đới (hoặc mảng tên) sáng; các đới khác nhạt như giấy can (dimK)
 *  tint    độ đậm dải đới trên biển (0 = không phủ)
 *  equator dải kem mảnh ở xích đạo
 *  pale    cả quả cầu nhạt (nền bảng Chơi): mọi đới cùng một màu kem
 */
export function globeZones(cx, cy, R, { zones = true, lit = null, dimK = 0.8, tint = 0.16, equator = true, shade = true, caps = true, land = GLOBE_LAND } = {}) {
  const lits = lit == null ? null : [].concat(lit);
  // đới nhạt như giấy can; riêng chỏm băng nhạt về màu giấy lõm (trắng nhạt sẽ lẫn với trắng sáng)
  const zc = (z) => (lits && !lits.includes(z) ? (z === "polar" ? { face: "#DED3BA", deep: "#C9BB9B" } : { face: dim(ZONE[z].face, dimK), deep: dim(ZONE[z].deep, dimK) }) : z === "polar" && lits ? { face: "#E2F3FA", deep: "#A8CFE2" } : ZONE[z]);
  const seaF = lits ? dim(SEA.face, 0.55) : SEA.face, seaD = lits ? dim(SEA.deep, 0.55) : SEA.deep;
  let s = gD(cD(cx + 5, cy + 7, R + 2, mix(SEA.deep, "#3A2A1E", 0.35), ' opacity="0.55"'), "paperLift");
  s += gD(cD(cx, cy, R, seaD)) + gD(cD(cx - R * 0.02, cy - R * 0.025, R * 0.965, seaF), "paperFlat");
  const id = uid("clipGZ");
  let inner = "";
  if (!zones) {
    let d = "", f = "";
    for (const L of land) { d += pD(landBlob(cx, cy, R, L, R * 0.018, R * 0.022), PAL.landDeep); f += pD(landBlob(cx, cy, R, L), PAL.land); }
    inner += gD(d, "paperCut") + gD(f, "paperFlat");
  } else {
    for (const z of ZONE_ORDER) {
      if (z === "polar" && caps) continue;
      const c = zc(z), zid = uid("clipZ");
      inner += `<defs><clipPath id="${zid}">${zoneRects(cx, cy, R, z)}</clipPath></defs>`;
      let d = "", f = "";
      for (const L of land) { d += pD(landBlob(cx, cy, R, L, R * 0.018, R * 0.022), c.deep); f += pD(landBlob(cx, cy, R, L), c.face); }
      let band = "";
      if (tint > 0) band = `<g opacity="${r2(lits && !lits.includes(z) ? tint * 0.5 : tint)}">${zoneRects(cx, cy, R, z).replaceAll('fill="#000"', `fill="${c.face}"`)}</g>`;
      inner += `<g clip-path="url(#${zid})">${band}${gD(d, "paperCut")}${gD(f, "paperFlat")}</g>`;
    }
    if (caps) {
      // chỏm băng hai cực: dải giấy trắng xanh mép gợn, phủ cả đất lẫn biển
      const c = zc("polar"), y = ZONE_EDGES[4] * R;
      const capTop = tornBand(cx - R - 6, cx + R + 6, cy - y, cy - R - 10, R * 0.02, 31, R * 0.16);
      const capBot = tornBand(cx - R - 6, cx + R + 6, cy + y, cy + R + 10, R * 0.02, 37, R * 0.16);
      inner += gD(pD(capTop, c.deep, ` transform="translate(0 ${r2(R * 0.012)})"`) + pD(capBot, c.deep, ` transform="translate(0 ${r2(-R * 0.012)})"`), "paperCut");
      inner += gD(pD(capTop, c.face) + pD(capBot, c.face), "paperFlat");
    }
  }
  if (equator) inner += gD(rect(cx - R - 4, cy - R * 0.014, R * 2 + 8, R * 0.028, EQ, ' opacity="0.92"'), "paperFlat");
  if (shade) {
    inner += gD(pD(`M${r2(cx - R)} ${r2(cy)} A${r2(R)} ${r2(R)} 0 0 0 ${r2(cx + R)} ${r2(cy)} A${r2(R * 1.15)} ${r2(R)} 0 0 1 ${r2(cx - R)} ${r2(cy)} Z`, "#2A2018", ` opacity="0.09" transform="rotate(-35 ${r2(cx)} ${r2(cy)})"`), "paperCut");
  }
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx - R * 0.02)}" cy="${r2(cy - R * 0.025)}" r="${r2(R * 0.965)}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  return s;
}
/** Nửa trên quả cầu nhìn ngang, chia năm dải ngang cao bằng nhau, tất cả một màu kem (nền bảng Chơi `stack`). */
export function paleHalfGlobe(W, H, { cream = "#EDE2C8", deep = "#D8C9A6", eq = "#D9C59A" } = {}) {
  const cx = W / 2, R = Math.min(W * 0.47, H * 0.9), cy = H * 0.95;
  let s = gD(pD(`M${r2(cx - R)} ${r2(cy)} A${r2(R)} ${r2(R)} 0 0 1 ${r2(cx + R)} ${r2(cy)} Z`, deep), "paperLift");
  const id = uid("clipHalf");
  s += `<defs><clipPath id="${id}"><path d="M${r2(cx - R + 8)} ${r2(cy)} A${r2(R - 8)} ${r2(R - 8)} 0 0 1 ${r2(cx + R - 8)} ${r2(cy)} Z"/></clipPath></defs><g clip-path="url(#${id})">`;
  const top = cy - R, band = (R - 18) / 5;
  for (let i = 0; i < 5; i++) {
    const y0 = top + i * band, sag = R * 0.05; // mép dải hơi cong theo quả cầu
    const col = i % 2 === 0 ? cream : mix(cream, deep, 0.35);
    s += gD(pD(`M${r2(cx - R - 10)} ${r2(y0 + sag)} Q${r2(cx)} ${r2(y0 - sag)} ${r2(cx + R + 10)} ${r2(y0 + sag)} L${r2(cx + R + 10)} ${r2(y0 + band + sag + 2)} Q${r2(cx)} ${r2(y0 + band - sag + 2)} ${r2(cx - R - 10)} ${r2(y0 + band + sag + 2)} Z`, col), "paperFlat");
  }
  s += gD(rect(cx - R - 10, cy - 18, R * 2 + 20, 18, eq), "paperFlat") + "</g>";
  return s;
}

// ---------------------------------------------------------------------------
// Biểu đồ khí hậu. Số liệu trung bình tháng (tháng Một → tháng Mười Hai), nhiệt độ °C, lượng mưa mm. Nguồn ghi ở
// ticket SK-105 (bảng khí hậu Wikipedia/WMO, chuẩn 1991–2020 khi có). Bán cầu bắc cả, nên mùa hè ở giữa.
export const CLIM = {
  singapore: { t: [26.8, 27.3, 27.8, 28.3, 28.6, 28.6, 28.2, 28.1, 27.8, 27.8, 27.1, 26.6], p: [222, 105, 154, 165, 171, 132, 158, 176, 169, 194, 257, 287] },
  moscow: { t: [-6.2, -5.9, -0.7, 6.9, 13.6, 17.3, 19.7, 17.6, 11.9, 5.8, 0.1, -4.0], p: [53, 44, 39, 37, 61, 78, 84, 78, 66, 70, 52, 51] },
  rome: { t: [7.5, 8.2, 10.2, 12.6, 17.2, 21.0, 24.0, 24.1, 20.8, 16.4, 11.4, 8.4], p: [67, 73, 58, 81, 53, 34, 19, 37, 73, 113, 115, 81] },
  london: { t: [5.6, 5.9, 8.0, 10.5, 13.8, 16.9, 19.2, 18.9, 15.9, 12.3, 8.4, 6.0], p: [56, 41, 40, 44, 49, 46, 46, 51, 49, 66, 64, 57] },
  paris: { t: [5.4, 6.0, 9.1, 12.0, 15.6, 19.0, 21.1, 20.8, 17.0, 13.0, 8.4, 5.7], p: [51, 41, 48, 45, 66, 49, 63, 56, 47, 61, 55, 60] },
  manaus: { t: [26.4, 26.3, 26.4, 26.5, 26.7, 26.8, 26.9, 27.6, 28.0, 28.0, 27.6, 27.0], p: [287, 293, 312, 288, 213, 112, 82, 60, 82, 112, 171, 236] },
  cairo: { t: [14.0, 15.3, 17.7, 21.5, 24.9, 27.3, 28.0, 28.0, 26.3, 23.6, 19.4, 15.5], p: [5, 4, 3, 1, 0.5, 0, 0, 0, 0, 1, 3, 6] },
  mumbai: { t: [24.4, 25.2, 27.2, 28.8, 30.1, 29.2, 27.6, 27.3, 27.8, 28.9, 28.0, 25.9], p: [1, 0.4, 0.2, 1, 11, 538, 841, 520, 334, 64, 15, 4] },
  alert: { t: [-32.1, -33.0, -32.5, -24.5, -10.9, -0.6, 3.4, 1.0, -9.8, -20.4, -27.0, -29.4], p: [9, 7, 10, 9, 10, 13, 31, 26, 25, 15, 9, 8] },
};
/** Thang chung: vạch đáy "rất lạnh" T_LO, đỉnh hàng T_HI; mưa 0 → P_HI. */
export const T_LO = -10, T_HI = 35, P_HI = 350;
export const BAR = {
  orange: { face: "#E0893A", deep: "#B0632A" },
  blue: { face: "#4C82B3", deep: "#2F5E8A" },
  base: "#9E8F72",
  panel: "#EADFC6",
};
const barCol = (c, d) => (d ? { face: dim(c.face, 0.7), deep: dim(c.deep, 0.7) } : c);
/**
 * Biểu đồ khí hậu trong khung (x, y, w, h). data = { t: [12], p: [12] } hoặc khoá CLIM. Tuỳ chọn: dimT / dimP (hàng
 * nhạt như giấy can), panel (nền lõm nhạt từng hàng), rowGap (phần h giữa hai hàng).
 */
export function climateGraph(x, y, w, h, data, { dimT = false, dimP = false, panel = true, rowGap = 0.08, pad = 0.05, barW = 0.66, tornSeed = 3 } = {}) {
  const D = typeof data === "string" ? CLIM[data] : data;
  const rowH = (h * (1 - rowGap)) / 2;
  const px = w * pad, slot = (w - 2 * px) / 12, bw = slot * barW;
  let s = "";
  const row = (y0, vals, col, isT) => {
    const top = y0 + rowH * 0.06, baseY = y0 + rowH - rowH * 0.06, H = baseY - top;
    let r = "";
    if (panel) r += gD(rect(x + px * 0.4, y0, w - px * 0.8, rowH, BAR.panel, ` rx="${r2(Math.min(14, w * 0.02))}"`), "paperCut");
    let deep = "", face = "";
    vals.forEach((v, i) => {
      const k = isT ? (v - T_LO) / (T_HI - T_LO) : v / P_HI;
      const over = k > 1;
      let hh = Math.min(1, Math.max(0, k)) * H;
      if (isT) hh = Math.max(hh, H * 0.035); else if (v > 0) hh = Math.max(hh, Math.max(3, H * 0.012));
      if (hh <= 0) return;
      const bx = x + px + i * slot + (slot - bw) / 2, by = baseY - hh;
      let shape;
      if (over) {
        // đầu cột rách giấy: răng cưa không đều ở mép trên
        const rand = rng(tornSeed + i * 7), n = 5, pts = [[bx, baseY]];
        for (let j = 0; j <= n; j++) pts.push([bx + (bw * j) / n, top - 2 + rand() * H * 0.05 + (j % 2 ? H * 0.025 : 0)]);
        pts.push([bx + bw, baseY]);
        shape = (dx, dy) => poly(pts.map(([a, b]) => [a + dx, b + dy]));
      } else shape = (dx, dy) => `M${r2(bx + dx)} ${r2(baseY + dy)} L${r2(bx + dx)} ${r2(by + dy + 3)} Q${r2(bx + dx)} ${r2(by + dy)} ${r2(bx + dx + 3)} ${r2(by + dy)} L${r2(bx + bw + dx - 3)} ${r2(by + dy)} Q${r2(bx + bw + dx)} ${r2(by + dy)} ${r2(bx + bw + dx)} ${r2(by + dy + 3)} L${r2(bx + bw + dx)} ${r2(baseY + dy)} Z`;
      deep += pD(shape(bw * 0.1, 2), col.deep);
      face += pD(shape(0, 0), col.face);
    });
    r += gD(deep, "paperCut") + gD(face, "paperFlat");
    // vạch đáy: dải giấy sẫm mảnh (tô đặc, không nét)
    r += gD(rect(x + px * 0.6, baseY, w - px * 1.2, Math.max(3, h * 0.012), BAR.base), "paperFlat");
    return r;
  };
  s += row(y, D.t, barCol(BAR.orange, dimT), true);
  s += row(y + rowH + h * rowGap, D.p, barCol(BAR.blue, dimP), false);
  return s;
}

// ---------------------------------------------------------------------------
// Ô bầu trời. kind: sun | cloud | rain | storm | snow | empty | half (nửa trái nắng, nửa phải mây) | part (nắng + mây)
export const SKYSQ = {
  sun: { bg: "#F6DE9E", deep: "#D9BB6E" },
  cloud: { bg: "#BBD5E3", deep: "#93B5C8" },
  rain: { bg: "#8FB3CE", deep: "#6B91AE" },
  storm: { bg: "#2E4A6E", deep: "#1E3350" },
  snow: { bg: "#DCE6EA", deep: "#B5C6CD" },
  empty: { bg: "#E8DEC7", deep: "#D3C5A6" },
};
function miniSun(cx, cy, r) {
  let ray = "";
  for (let i = 0; i < 8; i++) {
    const d = i * 45;
    ray += pD(poly([at(cx, cy, r * 1.22, d - 9), at(cx, cy, r * 1.62, d), at(cx, cy, r * 1.22, d + 9)]), T.vang_hoe);
  }
  return ray + cD(cx, cy, r, T.vang_hoe) + cD(cx - r * 0.08, cy - r * 0.08, r * 0.72, "#F7DD94");
}
function miniCloud(cx, cy, w, col, shade) {
  const r = w * 0.2;
  const body = (dx, dy, c) => cD(cx - w * 0.22 + dx, cy + dy, r, c) + cD(cx + dx, cy - r * 0.45 + dy, r * 1.25, c) + cD(cx + w * 0.24 + dx, cy + dy, r * 0.95, c) + rect(cx - w * 0.42 + dx, cy + dy - r * 0.1, w * 0.84, r * 1.1, c, ` rx="${r2(r * 0.55)}"`);
  return (shade ? body(w * 0.03, w * 0.05, shade) : "") + body(0, 0, col);
}
function drops(cx, cy, w, n, col, seed = 3, len = 0.16) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = cx - w / 2 + (w * (i + 0.5)) / n + (rand() - 0.5) * w * 0.06, y = cy + (i % 2) * w * 0.12 + rand() * w * 0.04;
    const L = w * len, ww = w * 0.045;
    s += pD(`M${r2(x)} ${r2(y)} Q${r2(x + ww)} ${r2(y + L * 0.6)} ${r2(x)} ${r2(y + L)} Q${r2(x - ww)} ${r2(y + L * 0.6)} ${r2(x)} ${r2(y)} Z`, col, ` transform="rotate(12 ${r2(x)} ${r2(y)})"`);
  }
  return s;
}
function flake(cx, cy, r, col) {
  let s = "";
  for (let i = 0; i < 3; i++) s += rect(cx - r, cy - r * 0.16, r * 2, r * 0.32, col, ` rx="${r2(r * 0.16)}" transform="rotate(${i * 60} ${r2(cx)} ${r2(cy)})"`);
  return s + cD(cx, cy, r * 0.28, col);
}
/** Ô bầu trời tại (x, y) cạnh s. op < 1: nhạt như giấy can. flat = bỏ bóng giấy (lưới dày rất nhiều ô). */
export function skySquare(x, y, s, kind, { op = 1, flat = false, rr = 0.14 } = {}) {
  const k = kind === "half" || kind === "part" ? "sun" : kind;
  const c = SKYSQ[k];
  const cx = x + s / 2, cy = y + s / 2, rad = ` rx="${r2(s * rr)}"`;
  let base = rect(x + s * 0.04, y + s * 0.06, s, s, c.deep, rad) + rect(x, y, s, s, c.bg, rad);
  let ic = "";
  if (kind === "sun") ic = miniSun(cx, cy, s * 0.2);
  else if (kind === "cloud") ic = miniCloud(cx, cy + s * 0.05, s * 0.66, T.giay, "#D9E2E6");
  else if (kind === "rain") ic = miniCloud(cx, cy - s * 0.1, s * 0.62, "#E9EEF0", "#B8C6CE") + drops(cx, cy + s * 0.12, s * 0.5, 3, WIND.dropDeep, 5);
  else if (kind === "storm") ic = miniCloud(cx, cy - s * 0.1, s * 0.62, "#5D7393", "#162741") + pD(poly([[cx + s * 0.02, cy + s * 0.02], [cx - s * 0.1, cy + s * 0.2], [cx - s * 0.01, cy + s * 0.2], [cx - s * 0.07, cy + s * 0.38], [cx + s * 0.12, cy + s * 0.13], [cx + s * 0.03, cy + s * 0.13], [cx + s * 0.09, cy + s * 0.02]]), T.vang_hoe);
  else if (kind === "snow") ic = miniCloud(cx, cy - s * 0.1, s * 0.6, T.giay, "#C6D2D8") + flake(cx - s * 0.16, cy + s * 0.22, s * 0.07, "#FFFFFF") + flake(cx + s * 0.14, cy + s * 0.28, s * 0.07, "#FFFFFF") + flake(cx, cy + s * 0.38, s * 0.05, "#FFFFFF");
  else if (kind === "half") {
    const cid = uid("half");
    base += `<defs><clipPath id="${cid}"><rect x="${r2(cx)}" y="${r2(y)}" width="${r2(s / 2)}" height="${r2(s)}"/></clipPath></defs><g clip-path="url(#${cid})">${rect(x, y, s, s, SKYSQ.cloud.bg, rad)}</g>`;
    ic = miniSun(x + s * 0.27, cy - s * 0.06, s * 0.13) + miniCloud(x + s * 0.74, cy + s * 0.06, s * 0.4, T.giay, "#D9E2E6");
  } else if (kind === "part") ic = miniSun(cx - s * 0.12, cy - s * 0.12, s * 0.16) + miniCloud(cx + s * 0.08, cy + s * 0.12, s * 0.56, T.giay, "#D9E2E6");
  const body = flat ? base + ic : gD(base, "paperFlat") + gD(ic, "paperCut");
  return op < 1 ? `<g opacity="${r2(op)}">${body}</g>` : body;
}
/** Lưới ô bầu trời: cols × rows, cạnh s, khe gap; kindAt(c, r) → kind (hoặc null bỏ trống chỗ). */
export function skyGrid(x0, y0, cols, rows, s, gap, kindAt, opt = {}) {
  let out = "";
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = kindAt(c, r);
    if (k) out += skySquare(x0 + c * (s + gap), y0 + r * (s + gap), s, k, opt);
  }
  return opt.flat ? gD(out, "paperFlat") : out;
}
/** Kiểu trời thường gặp theo tháng của nơi có mùa mưa giữa năm (dùng cho hàng mười hai ô). */
export const MONTH_SKY = ["sun", "sun", "part", "part", "cloud", "rain", "rain", "rain", "cloud", "part", "sun", "sun"];

// ---------------------------------------------------------------------------
/** Đường cong bậc hai A → B qua điểm điều khiển Q; trả n + 1 điểm và pháp tuyến. */
function quadPts(A, Q, B, n) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    const x = u * u * A[0] + 2 * u * t * Q[0] + t * t * B[0], y = u * u * A[1] + 2 * u * t * Q[1] + t * t * B[1];
    const dx = 2 * u * (Q[0] - A[0]) + 2 * t * (B[0] - Q[0]), dy = 2 * u * (Q[1] - A[1]) + 2 * t * (B[1] - Q[1]);
    const L = Math.hypot(dx, dy) || 1;
    out.push([x, y, -dy / L, dx / L, dx / L, dy / L]);
  }
  return out;
}
/** Dải thuôn A → B (đuôi w0, đầu w1 bo tròn), cong theo bend (px, lệch giữa đường). */
export function taperPath(A, B, w0, w1, bend = 0, n = 26) {
  const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
  const Q = [mx - ((B[1] - A[1]) / L) * bend, my + ((B[0] - A[0]) / L) * bend];
  const pts = quadPts(A, Q, B, n), Lf = [], Rt = [];
  pts.forEach(([x, y, nx, ny], i) => {
    const w = (w0 + (w1 - w0) * Math.pow(i / n, 0.85)) / 2;
    Lf.push([x + nx * w, y + ny * w]);
    Rt.push([x - nx * w, y - ny * w]);
  });
  const [ex, ey, , , tx, ty] = pts[n], cap = [];
  const ang = Math.atan2(ty, tx);
  for (let k = 1; k < 8; k++) {
    const a = ang + Math.PI / 2 - (Math.PI * k) / 8;
    cap.push([ex + Math.cos(a) * (w1 / 2), ey + Math.sin(a) * (w1 / 2)]);
  }
  return { d: poly([...Lf, ...cap, ...Rt.reverse()]), pts };
}
/**
 * Gió: dải giấy thuôn A → B + bản mờ lùi phía sau (ghosts, lag px), có thể kèm giọt nước (drops) dọc thân.
 * Không mũi tên: đuôi mảnh, đầu dày tròn chỉ hướng.
 */
export function windRibbon(A, B, { w0 = 4, w1 = 26, bend = 0, color = WIND.face, ghosts = 2, lag = 34, op = 1, drops: nd = 0, dropCol = WIND.drop } = {}) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
  const nx = -uy, ny = ux;
  let s = "";
  // bản mờ: dải ngắn hơn, lùi phía sau và lệch sang hai bên thân chính (như vệt chạy), mờ dần
  for (let i = ghosts; i >= 1; i--) {
    const side = i % 2 ? 1 : -1, off = side * w1 * (0.75 + 0.35 * (i - 1)), back = lag * i;
    const A1 = [A[0] - ux * back + nx * off, A[1] - uy * back + ny * off];
    const B1 = [A[0] + (B[0] - A[0]) * 0.62 - ux * back + nx * off, A[1] + (B[1] - A[1]) * 0.62 - uy * back + ny * off];
    s += gD(pD(taperPath(A1, B1, w0, w1 * 0.62, bend * 0.6).d, color, ` opacity="${r2(op * (0.5 - 0.16 * (i - 1)))}"`), "paperCut");
  }
  const main = taperPath(A, B, w0, w1, bend);
  s += gD(pD(main.d, color, op < 1 ? ` opacity="${r2(op)}"` : ""), "paperFlat");
  if (nd > 0) {
    let d = "";
    for (let i = 0; i < nd; i++) {
      const [x, y] = main.pts[Math.round(((i + 1) / (nd + 1)) * (main.pts.length - 1))];
      const r = w1 * 0.3;
      d += pD(`M${r2(x)} ${r2(y - r * 1.5)} Q${r2(x + r)} ${r2(y - r * 0.1)} ${r2(x)} ${r2(y + r * 0.8)} Q${r2(x - r)} ${r2(y - r * 0.1)} ${r2(x)} ${r2(y - r * 1.5)} Z`, dropCol);
    }
    s += gD(d, "paperFlat");
  }
  return s;
}
/** Khí ấm bốc lên: dải thuôn cong đi lên (dưới → trên) màu kem cam, hai bản mờ. */
export const warmRise = (x, yBot, yTop, { w1 = 20, bend = 26, color = "#F4C995", op = 0.95 } = {}) =>
  windRibbon([x, yBot], [x + bend * 0.3, yTop], { w0: 3, w1, bend, color, ghosts: 2, lag: 26, op });

// ---------------------------------------------------------------------------
/** Tia nắng: dải giấy vàng kem thuôn nhẹ từ S tới D (bề rộng w ở đích). */
export function sunBeam(S, D, w, { color = SUN.beam, op = SUN.beamOp, taper = 0.8 } = {}) {
  const L = Math.hypot(D[0] - S[0], D[1] - S[1]) || 1, nx = -(D[1] - S[1]) / L, ny = (D[0] - S[0]) / L;
  const a = w * taper / 2, b = w / 2;
  return gD(pD(poly([[S[0] + nx * a, S[1] + ny * a], [D[0] + nx * b, D[1] + ny * b], [D[0] - nx * b, D[1] - ny * b], [S[0] - nx * a, S[1] - ny * a]]), color, ` opacity="${r2(op)}"`), "paperCut");
}
/** Vệt sáng trên đất (elip nằm): hot = nhỏ đậm, pale = dài nhạt. */
export function lightPatch(cx, cy, rx, ry, { hot = true } = {}) {
  return hot
    ? gD(ell(cx, cy, rx, ry, SUN.hot, ' opacity="0.95"'), "paperFlat") + gD(ell(cx - rx * 0.05, cy - ry * 0.1, rx * 0.66, ry * 0.6, "#FBE08A"), "paperCut")
    : gD(ell(cx, cy, rx, ry, SUN.pale, ' opacity="0.85"'), "paperFlat");
}

// ---------------------------------------------------------------------------
// Cảnh nhỏ
/** Thông: thân nâu + ba bốn tầng tam giác xanh rêu; snow = tuyết trên mỗi tầng. */
export function pine(x, baseY, h, { col = ZONE.cold.face, deep = ZONE.cold.deep, snow = false, seed = 3 } = {}) {
  const rand = rng(seed);
  const w = h * 0.42;
  let back = "", front = "", sn = "";
  back += rect(x - h * 0.03, baseY - h * 0.16, h * 0.06, h * 0.18, C.bark);
  for (let i = 0; i < 4; i++) {
    const t = i / 4, ty = baseY - h * 0.12 - h * 0.24 * i, ww = w * (1 - t * 0.62) * (0.95 + rand() * 0.1), th = h * 0.36;
    back += pD(poly([[x - ww / 2 + 4, ty + 4], [x + 4, ty - th + 4], [x + ww / 2 + 4, ty + 4]]), deep);
    front += pD(poly([[x - ww / 2, ty], [x, ty - th], [x + ww / 2, ty]]), col);
    if (snow) sn += pD(`M${r2(x - ww * 0.32)} ${r2(ty - th * 0.36)} L${r2(x)} ${r2(ty - th)} L${r2(x + ww * 0.3)} ${r2(ty - th * 0.38)} Q${r2(x + ww * 0.12)} ${r2(ty - th * 0.3)} ${r2(x)} ${r2(ty - th * 0.42)} Q${r2(x - ww * 0.15)} ${r2(ty - th * 0.28)} ${r2(x - ww * 0.32)} ${r2(ty - th * 0.36)} Z`, ICE.face);
  }
  return gD(back, "paperFlat") + gD(front, "paperFlat") + (sn ? gD(sn, "paperCut") : "");
}
/** Cây cọ: thân cong nâu nhạt + năm sáu tàu lá thuôn. snow = tuyết phủ trên tàu. */
export function palm(x, baseY, h, { lean = 0.16, leaf = "#5E9446", leafDeep = "#3F6E33", snow = false } = {}) {
  const top = [x + h * lean, baseY - h];
  const trunk = taperPath([x, baseY], top, h * 0.09, h * 0.05, -h * 0.08, 18).d;
  let lv = "", lvd = "", sn = "";
  const fronds = [[-160, 0.5], [-130, 0.56], [-95, 0.42], [-60, 0.56], [-25, 0.5], [10, 0.4], [-200, 0.36]];
  for (const [a, k] of fronds) {
    const [ex, ey] = at(top[0], top[1], h * k, a);
    const droop = (Math.cos((a * Math.PI) / 180) > 0 ? 1 : -1) * h * 0.1;
    lvd += pD(taperPath([top[0] + 3, top[1] + 4], [ex + 3, ey + h * 0.08 + 4], h * 0.07, h * 0.015, droop, 16).d, leafDeep);
    const leafD = taperPath(top, [ex, ey + h * 0.08], h * 0.07, h * 0.015, droop, 16).d;
    lv += pD(leafD, leaf);
    if (snow) sn += pD(taperPath([top[0], top[1] - h * 0.02], [top[0] + (ex - top[0]) * 0.8, top[1] + (ey + h * 0.08 - top[1]) * 0.8 - h * 0.025], h * 0.06, h * 0.012, droop, 14).d, ICE.face);
  }
  return gD(pD(trunk, "#A07A52")) + gD(lvd, "paperCut") + gD(lv, "paperFlat") + (sn ? gD(sn, "paperFlat") : "") + gD(cD(top[0], top[1], h * 0.045, "#7E5B38"), "paperCut");
}
/** Đụn cát: gò cong hai lớp (mặt sáng, mặt khuất). */
export function dune(x0, x1, baseY, h, { face = "#E9C98A", shade = "#CFA867", deep = "#BC955A" } = {}) {
  const mx = x0 + (x1 - x0) * 0.58;
  return gD(pD(`M${r2(x0)} ${r2(baseY)} Q${r2(mx - (x1 - x0) * 0.2)} ${r2(baseY - h * 1.1)} ${r2(mx)} ${r2(baseY - h)} Q${r2(mx + (x1 - x0) * 0.16)} ${r2(baseY - h * 0.9)} ${r2(x1)} ${r2(baseY)} Z`, face)) +
    gD(pD(`M${r2(mx)} ${r2(baseY - h)} Q${r2(mx + (x1 - x0) * 0.16)} ${r2(baseY - h * 0.9)} ${r2(x1)} ${r2(baseY)} L${r2(mx + (x1 - x0) * 0.05)} ${r2(baseY)} Q${r2(mx + (x1 - x0) * 0.02)} ${r2(baseY - h * 0.5)} ${r2(mx)} ${r2(baseY - h)} Z`, shade), "paperCut") + (deep ? "" : "");
}
/** Tảng băng trôi: phần nổi trắng xanh nhiều mặt. */
export function iceberg(cx, waterY, w, h, { seed = 4 } = {}) {
  const rand = rng(seed);
  const pts = [[cx - w / 2, waterY], [cx - w * 0.38, waterY - h * (0.45 + rand() * 0.1)], [cx - w * 0.12, waterY - h], [cx + w * 0.08, waterY - h * 0.82], [cx + w * 0.3, waterY - h * 0.9], [cx + w / 2, waterY]];
  const shade = [[cx + w * 0.08, waterY - h * 0.82], [cx + w * 0.3, waterY - h * 0.9], [cx + w / 2, waterY], [cx + w * 0.04, waterY]];
  return gD(pD(poly(pts), ICE.face)) + gD(pD(poly(shade), ICE.blue, ' opacity="0.75"'), "paperCut") +
    gD(pD(poly([[cx - w * 0.44, waterY + 4], [cx + w * 0.44, waterY + 4], [cx + w * 0.3, waterY + h * 0.22], [cx - w * 0.3, waterY + h * 0.22]]), "#7FA7BE", ' opacity="0.6"'), "paperCut");
}
/** Rừng mưa: hàng tán cây tròn xanh lục đậm ba lớp, vài thân. */
export function jungle(x0, x1, baseY, h, seed = 7, { col = ZONE.tropical.face, deep = ZONE.tropical.deep, light = "#4A8F57" } = {}) {
  const rand = rng(seed);
  let back = "", mid = "", front = "", tr = "";
  const n = Math.max(3, Math.round((x1 - x0) / (h * 0.42)));
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / n + (rand() - 0.5) * h * 0.1;
    const top = baseY - h * (0.72 + rand() * 0.28), r = h * (0.24 + rand() * 0.08);
    tr += rect(x - h * 0.025, top + r * 0.5, h * 0.05, baseY - top - r * 0.5, "#6E4D31");
    back += cD(x + r * 0.12, top + r * 0.15, r * 1.05, deep) + cD(x - r * 0.7, top + r * 0.55, r * 0.8, deep);
    mid += cD(x, top, r, col) + cD(x + r * 0.65, top + r * 0.45, r * 0.75, col);
    front += cD(x - r * 0.25, top - r * 0.25, r * 0.42, light);
  }
  return gD(tr, "paperCut") + gD(back) + gD(mid, "paperFlat") + gD(front, "paperCut");
}
/** Bụi cỏ (khô: vàng nâu; xanh). */
export function grassTuft(x, baseY, h, { col = "#B9984F", deep = "#957A3A", n = 7, seed = 5 } = {}) {
  const rand = rng(seed);
  let d = "", f = "";
  for (let i = 0; i < n; i++) {
    const a = -150 + (120 * i) / (n - 1) + (rand() - 0.5) * 10, L = h * (0.6 + rand() * 0.4);
    const [ex, ey] = at(x, baseY, L, a);
    d += pD(taperPath([x + 2, baseY + 2], [ex + 2, ey + 2], h * 0.09, h * 0.015, (rand() - 0.5) * h * 0.2, 10).d, deep);
    f += pD(taperPath([x, baseY], [ex, ey], h * 0.09, h * 0.015, (rand() - 0.5) * h * 0.2, 10).d, col);
  }
  return gD(d, "paperCut") + gD(f, "paperFlat");
}
/** Vệt mưa: các dải mảnh xiên tô đặc (không nét) trong vùng (x0, y0)–(x1, y1). */
export function rainStreaks(x0, y0, x1, y1, n, { col = "#5E89AE", op = 0.85, w = 5, len = 46, slant = 10, seed = 9 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0 - len);
    s += pD(poly([[x, y], [x + w, y], [x + w - slant, y + len], [x - slant, y + len]]), col);
  }
  return gD(s, "paperCut", ` opacity="${r2(op)}"`);
}
export function snowFlakes(x0, y0, x1, y1, n, { col = "#FFFFFF", r = 9, seed = 11 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += flake(x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0), r * (0.7 + rand() * 0.5), col);
  return gD(s, "paperFlat");
}
export { flake, miniCloud, miniSun, drops };
/** Ếch xanh nhỏ ngồi (nhìn nghiêng). */
export function frog(x, y, s) {
  const g1 = "#5FA046", g2 = "#3F7A33";
  return gD(ell(x, y, s * 0.5, s * 0.32, g2) + ell(x - s * 0.36, y + s * 0.18, s * 0.22, s * 0.12, g2)) +
    gD(ell(x - s * 0.04, y - s * 0.04, s * 0.46, s * 0.28, g1) + cD(x + s * 0.3, y - s * 0.26, s * 0.13, g1), "paperFlat") +
    gD(cD(x + s * 0.32, y - s * 0.28, s * 0.07, "#1E1B18") + ell(x + s * 0.1, y + s * 0.12, s * 0.2, s * 0.07, "#A9CF7E"), "paperCut");
}
/** Chim cánh cụt đứng (nhìn nghiêng ba phần tư). */
export function penguin(x, baseY, h) {
  const w = h * 0.46;
  return gD(ell(x, baseY - h * 0.46, w / 2, h * 0.46, "#22262B")) +
    gD(ell(x + w * 0.1, baseY - h * 0.42, w * 0.34, h * 0.36, "#F6F1E6"), "paperFlat") +
    gD(pD(poly([[x + w * 0.44, baseY - h * 0.8], [x + w * 0.74, baseY - h * 0.76], [x + w * 0.44, baseY - h * 0.72]]), T.vang_hoe) + ell(x - w * 0.05, baseY - h * 0.02, w * 0.36, h * 0.04, T.vang_hoe) + cD(x + w * 0.26, baseY - h * 0.8, h * 0.028, "#F6F1E6"), "paperCut") +
    gD(ell(x - w * 0.3, baseY - h * 0.44, w * 0.14, h * 0.24, "#1A1D21", ` transform="rotate(14 ${r2(x - w * 0.3)} ${r2(baseY - h * 0.44)})"`), "paperFlat");
}

// ---------------------------------------------------------------------------
/**
 * Sơ đồ đất–biển nhìn ngang trong khung (x, y, w, h). Đất liền + đồi bên trái, biển bên phải (bờ ở coast phần w).
 * land: LAND key; sea: màu biển; sun: null | "high" | "low"; winds: null | "in" (biển → đất) | "out" (đất → biển);
 * windN, windW (bề dày), windOp; wet: giọt nước trên gió; warm: số dải khí ấm bốc lên trên đất; clouds: null | "rain" |
 * "big" | "small" | "mid" | "vapour"; sky: màu trời; fields: hàng ruộng xanh; cracked: lòng sông cạn.
 */
export function landSea(x, y, w, h, o = {}) {
  const { land = "neutral", sea = SEA.face, sun = null, winds = null, windN = 2, windW = 1, windOp = 1, wet = false, warm = 0, clouds = null, sky = SKY.day, coast = 0.5, seed = 3, fields = false, rain = 0, dryGrass = false, ghosts = 2 } = o;
  const L = LAND[land];
  const id = uid("clipLS");
  const gy = y + h * 0.66, cx = x + w * coast;
  let s = rect(x - 2, y - 2, w + 4, h + 4, sky);
  if (sun === "high") s += sunSky(x + w * 0.28, y + h * 0.15, h * 0.075, { rays: 10 });
  else if (sun === "low") s += sunSky(x + w * 0.12, gy - h * 0.12, h * 0.05, { rays: 0 });
  // biển
  s += gD(rect(cx - w * 0.04, gy, x + w - cx + w * 0.06, h * 0.36, mix(sea, "#1E3A55", 0.25)), "paperFlat");
  s += gD(rect(cx - w * 0.04, gy + h * 0.012, x + w - cx + w * 0.06, h * 0.36, sea), "paperFlat");
  let wv = "";
  for (let i = 0; i < 4; i++) wv += rect(cx + w * 0.06 + ((i * 97) % 160) * (w / 1024), gy + h * (0.06 + 0.06 * i), w * 0.12, h * 0.012, "#FFFFFF", ' rx="3" opacity="0.35"');
  s += gD(wv, "paperCut");
  // đất liền: đồi phía sau + mặt đất, mép bờ thoải xuống biển
  const hill = `M${r2(x - 4)} ${r2(gy)} L${r2(x - 4)} ${r2(gy - h * 0.2)} Q${r2(x + w * 0.1)} ${r2(gy - h * 0.34)} ${r2(x + w * 0.2)} ${r2(gy - h * 0.18)} Q${r2(x + w * 0.28)} ${r2(gy - h * 0.28)} ${r2(x + w * 0.38)} ${r2(gy - h * 0.1)} L${r2(cx - w * 0.06)} ${r2(gy)} Z`;
  s += gD(pD(hill, L.hill));
  const ground = `M${r2(x - 4)} ${r2(y + h + 4)} L${r2(x - 4)} ${r2(gy - h * 0.02)} L${r2(cx - w * 0.1)} ${r2(gy - h * 0.02)} Q${r2(cx - w * 0.02)} ${r2(gy - h * 0.01)} ${r2(cx + w * 0.03)} ${r2(gy + h * 0.06)} L${r2(cx + w * 0.02)} ${r2(y + h + 4)} Z`;
  s += gD(pD(ground, L.deep), "paperFlat") + gD(pD(ground, L.face, ` transform="translate(0 ${r2(h * 0.015)})"`), "paperFlat");
  if (fields) {
    let f = "";
    for (let i = 0; i < 4; i++) f += rect(x + w * (0.02 + i * 0.1), gy + h * 0.05 + (i % 2) * h * 0.06, w * 0.085, h * 0.04, i % 2 ? "#5F8F45" : "#86B05E", ' rx="4"');
    s += gD(f, "paperCut");
  }
  if (dryGrass) for (let i = 0; i < 4; i++) s += grassTuft(x + w * (0.06 + i * 0.1), gy + h * 0.04 + (i % 2) * h * 0.03, h * 0.08, { seed: 5 + i });
  if (warm) for (let i = 0; i < warm; i++) s += warmRise(x + w * (0.1 + i * 0.12), gy - h * 0.06, y + h * (0.26 + (i % 2) * 0.06), { w1: h * 0.035, bend: 22 });
  // mây, mưa
  if (clouds === "rain" || clouds === "big") {
    const big = clouds === "big";
    s += dayCloud(x + w * 0.22, y + h * 0.2, w * (big ? 0.38 : 0.3), seed, { col: "#B4BEC4", shade: "#8E9AA2" });
    if (big) s += dayCloud(x + w * 0.4, y + h * 0.16, w * 0.3, seed + 3, { col: "#A6B1B8", shade: "#85919A" });
    s += rainStreaks(x + w * 0.06, y + h * 0.26, x + w * (big ? 0.5 : 0.36), gy, big ? 46 : 26, { w: h * 0.008, len: h * 0.07, slant: h * 0.014 });
  } else if (clouds === "mid") s += dayCloud(x + w * 0.24, y + h * 0.22, w * 0.26, seed, { col: "#C3CCD1", shade: "#9EA9B0" });
  else if (clouds === "small") s += dayCloud(x + w * 0.3, y + h * 0.18, w * 0.12, seed) + dayCloud(x + w * 0.62, y + h * 0.14, w * 0.1, seed + 2);
  if (rain) s += rainStreaks(x + w * 0.05, y + h * 0.3, x + w * 0.4, gy, rain, { w: h * 0.008, len: h * 0.07, slant: h * 0.014 });
  // gió
  if (winds) {
    for (let i = 0; i < windN; i++) {
      const yy = y + h * (0.36 + 0.13 * i) - (windN > 2 ? h * 0.06 : 0);
      const a = winds === "in" ? [x + w * 0.92, yy] : [x + w * 0.1, yy];
      const b = winds === "in" ? [x + w * 0.28, yy + h * 0.02] : [x + w * 0.76, yy + h * 0.02];
      s += windRibbon(a, b, { w0: 3, w1: h * 0.06 * windW, bend: h * 0.03 * (i % 2 ? -1 : 1), color: wet ? WIND.wet : WIND.face, ghosts, lag: w * 0.05, op: windOp, drops: wet ? 3 : 0 });
    }
  }
  return `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`;
}

// ---------------------------------------------------------------------------
// Thí nghiệm "Đất hay nước?": hai cốc nhựa trong (đất nâu, nước trong) nhìn ngang hơi chếch.
export const CUP = { glass: "#DCE8EC", glassDeep: "#AFC3CA", soil: "#7A5638", soilTop: "#946B47", water: "#9CC7DD", waterTop: "#BFDDEB" };
/** Một cốc nhựa: đáy (cx, baseY), cao h; fill = "soil" | "water"; level = phần cao chứa. */
export function cup(cx, baseY, h, fill, { level = 0.7 } = {}) {
  const wt = h * 0.7, wb = h * 0.54;
  const body = poly([[cx - wt / 2, baseY - h], [cx + wt / 2, baseY - h], [cx + wb / 2, baseY], [cx - wb / 2, baseY]]);
  const fy = baseY - h * level, kw = (y) => wb / 2 + ((wt - wb) / 2) * ((baseY - y) / h);
  const fillPts = [[cx - kw(fy), fy], [cx + kw(fy), fy], [cx + wb / 2, baseY], [cx - wb / 2, baseY]];
  const c = fill === "soil" ? [CUP.soil, CUP.soilTop] : [CUP.water, CUP.waterTop];
  let s = gD(pD(body, CUP.glassDeep, ` transform="translate(5 6)"`)) + gD(pD(body, CUP.glass, ' opacity="0.92"'), "paperFlat");
  s += gD(pD(poly(fillPts), c[0]), "paperCut") + gD(ell(cx, fy, kw(fy), h * 0.045, c[1]), "paperCut");
  if (fill === "soil") {
    const rand = rng(7);
    let gr = "";
    for (let i = 0; i < 9; i++) gr += cD(cx + (rand() - 0.5) * wb * 0.8, fy + h * 0.08 + rand() * h * 0.5, h * 0.018, "#5E412A");
    s += gD(gr, "paperCut");
  }
  s += gD(ell(cx, baseY - h, wt / 2, h * 0.05, "#EEF4F6", ' opacity="0.9"'), "paperCut") + gD(rect(cx - wt * 0.36, baseY - h * 0.92, wt * 0.06, h * 0.78, "#FFFFFF", ' opacity="0.45" rx="3"'), "paperCut");
  return s;
}
/** Quầng ấm quanh một điểm: ba vòng cam nhạt chồng trong mờ + vài sóng nhiệt (dải lượn). k = độ đậm 0–1. */
export function glow(cx, cy, r, k = 1, { waves = 3 } = {}) {
  let s = gD(cD(cx, cy, r * 1.15, "#F6C68C", ` opacity="${r2(0.28 * k)}"`) + cD(cx, cy, r * 0.9, "#F3B070", ` opacity="${r2(0.3 * k)}"`) + cD(cx, cy, r * 0.65, "#EE9A55", ` opacity="${r2(0.26 * k)}"`), "paperCut");
  for (let i = 0; i < waves; i++) {
    const x = cx - r * 0.4 + i * r * 0.4, y0 = cy - r * 0.95, y1 = cy - r * 1.45;
    s += gD(pD(taperPath([x, y0], [x + r * 0.05, y1], r * 0.05, r * 0.05, r * 0.12 * (i % 2 ? 1 : -1), 12).d, "#E27F3E", ` opacity="${r2(0.75 * k)}"`), "paperFlat");
  }
  return s;
}
/** Đồng hồ hẹn giờ tròn nhỏ (mặt không số): vỏ đỏ son, mặt kem, một kim. */
export function timer(cx, cy, r) {
  return gD(cD(cx, cy, r, T.do_son) + rect(cx - r * 0.18, cy - r * 1.3, r * 0.36, r * 0.36, "#6E2216", ' rx="3"')) +
    gD(cD(cx, cy, r * 0.76, T.giay), "paperFlat") + gD(rect(cx - r * 0.06, cy - r * 0.6, r * 0.12, r * 0.62, T.than_tre, ' rx="2"') + cD(cx, cy, r * 0.1, T.than_tre), "paperCut");
}

// ---------------------------------------------------------------------------
// Máy xuất cho chủ đề này: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk105") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/khi-hau-tren-trai-dat/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/khi-hau-tren-trai-dat") : path.join(OUTBASE, "jpg");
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
