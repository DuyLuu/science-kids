// SK-067 · Discoverer #9 Nước đổi dạng: bộ mảnh giấy cắt băng, tuyết, nhiệt kế (style E).
// Dùng lại helpers của #7 (../he-mat-troi/lib.mjs) và bộ mảnh biển của #8 (../dai-duong/sea.mjs: seaDoc, waterBands,
// surfaceStrip, mountainPts, rock...). Không sửa file của #7, #8.
// Mỗi hàm trả về một đoạn SVG gồm các lớp giấy (bóng paperE/paperFlat/paperDeep của seaDefs), không chữ, không số,
// không mũi tên, không nét viền, không gradient. Băng "nhìn qua nước" chỉ bằng giấy nước trong mờ đè lên.
import { g, path, circle, r2, rng, blob, poly, mix } from "../he-mat-troi/lib.mjs";
import { T, SEA, SHORE } from "../dai-duong/sea.mjs";

/** Màu băng, tuyết, mùa: mọi màu là token hoặc pha hai token (ghi pha gì). */
export const ICE = {
  ice: T.giay, // mặt băng sáng
  iceShade: mix(T.giay, T.cham, 0.2), // mặt băng khuất sáng
  iceDeep: mix(T.giay, T.cham, 0.36), // khe, mặt băng sẫm nhất
  // khối băng: ngả chàm rõ hơn tuyết để không lẫn vào nền tuyết trắng
  // khối băng, hồ đóng băng: xanh nhạt = giấy sáng pha "xanh băng" (chàm pha gỉ đồng 35 %)
  blockTop: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.2),
  blockFront: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.42),
  blockSide: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.6),
  snow: T.giay,
  snowShade: mix(T.giay, T.cham, 0.12),
  snowDeep: mix(T.giay, T.cham, 0.24),
  frozenLake: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.3), // mặt hồ đóng băng: xanh nhạt, sáng hơn bản đầu
  frozenLakeLight: T.giay, // vệt sáng trên mặt băng
  coldSky: mix(T.giay, T.cham, 0.16), // trời mùa đông: giấy sáng ngả chàm
  polarSky: mix(T.giay, T.cham, 0.07), // trời vùng cực (tảng băng trôi): sáng hơn trời đông để phần nổi rõ
  warmSky: mix(T.giay, T.vang_hoe_light, 0.28), // trời mùa hè: giấy sáng ngả vàng hoè
  // hồ mùa hè: như lớp nước nông của #8
  lake: SEA.water[0],
  lakeDeep: SEA.water[2],
  lakeGlint: SEA.surfaceLight,
  // đồi, cỏ
  grass: SEA.grass,
  grassDeep: SEA.grassDeep,
  hillFar: mix(SEA.grassDeep, T.gi_dong, 0.45),
  hillFarWinter: T.giay, // đồi phủ tuyết
  // cây thông: lá tre pha chàm sẫm
  pine: mix(T.la_tre, T.cham_deep, 0.35),
  pineDeep: mix(T.la_tre, T.cham_deep, 0.6),
  trunk: SEA.trunk,
  // nhiệt kế: bảng gỗ nâu đất, ống giấy sáng, cột đỏ son
  board: mix(T.nau_dat, T.giay_lom_deep, 0.3),
  boardDeep: mix(T.nau_dat, T.muc_bong, 0.35),
  tube: T.giay,
  channel: mix(T.giay_lom, T.giay, 0.3),
  red: T.do_son,
  redDeep: T.do_son_deep,
  redGlint: mix(T.do_son, T.giay, 0.45),
  // biển lạnh (tảng băng trôi): chàm pha giấy, sẫm dần
  sea: [
    mix(T.cham, T.giay, 0.5),
    mix(T.cham, T.giay, 0.38),
    mix(T.cham, T.giay, 0.24),
    mix(T.cham, T.giay, 0.1),
    T.cham,
    T.cham_deep,
  ],
  seaSurface: mix(T.cham, T.gi_dong, 0.4),
  rock: SHORE.rock,
  rockDeep: SHORE.rockDeep,
  flower: T.vang_hoe,
};

// ---------------------------------------------------------------------------
/**
 * Nhiệt kế giấy cắt đứng ngoài trời: cọc gỗ, bảng gỗ bo tròn, ống giấy sáng, rãnh trong ống, cột đỏ son liền với
 * bầu đỏ ở đáy. **Không vạch, không số.** level 0..1 = cột đỏ cao bao nhiêu phần rãnh.
 * (x, top) = giữa mép trên bảng; h = chiều cao bảng; w = bề ngang bảng.
 */
export function thermometer({ x, top, h, w, level, post = 0 }) {
  const bw = w, bh = h, rx = bw / 2;
  const tubeW = bw * 0.38, tubeTop = top + bw * 0.34, bulbR = bw * 0.36;
  const bulbY = top + bh - bw * 0.62;
  const tubeBot = bulbY - bulbR * 0.4;
  const chW = tubeW * 0.42, chTop = tubeTop + tubeW * 0.45, chBot = bulbY;
  const redTop = chBot - (chBot - chTop) * level;
  let s = "";
  if (post) s += g(path(poly([[x - bw * 0.14, top + bh - 10], [x + bw * 0.14, top + bh - 10], [x + bw * 0.12, top + bh + post], [x - bw * 0.12, top + bh + post]]), ICE.boardDeep), "paperE");
  // bảng gỗ: lớp sẫm lệch xuống, lớp mặt
  const board = (dx, dy, c, f) => g(`<rect x="${r2(x - bw / 2 + dx)}" y="${r2(top + dy)}" width="${r2(bw)}" height="${r2(bh)}" rx="${r2(rx)}" fill="${c}"/>`, f);
  s += board(4, 6, ICE.boardDeep, "paperE");
  s += board(0, 0, ICE.board, "paperFlat");
  // ống giấy sáng và bầu dưới (một mảnh)
  const tube = `M${r2(x - tubeW / 2)} ${r2(tubeBot)} L${r2(x - tubeW / 2)} ${r2(tubeTop + tubeW / 2)} A${r2(tubeW / 2)} ${r2(tubeW / 2)} 0 0 1 ${r2(x + tubeW / 2)} ${r2(tubeTop + tubeW / 2)} L${r2(x + tubeW / 2)} ${r2(tubeBot)} Z`;
  s += g(path(tube, ICE.tube) + circle(x, bulbY, bulbR * 1.22, ICE.tube), "paperFlat");
  // rãnh trống trong ống
  s += g(`<rect x="${r2(x - chW / 2)}" y="${r2(chTop)}" width="${r2(chW)}" height="${r2(chBot - chTop)}" rx="${r2(chW / 2)}" fill="${ICE.channel}"/>`, "paperCut");
  // bầu đỏ (lớp sẫm lệch xuống, lớp mặt), cột đỏ, chấm sáng trên bầu
  s += g(circle(x + 1.5, bulbY + 2.5, bulbR, ICE.redDeep), "paperCut");
  s += g(`<rect x="${r2(x - chW / 2)}" y="${r2(redTop)}" width="${r2(chW)}" height="${r2(chBot - redTop)}" rx="${r2(chW / 2)}" fill="${ICE.red}"/>` + circle(x, bulbY, bulbR * 0.94, ICE.red), "paperFlat");
  s += g(circle(x - bulbR * 0.36, bulbY - bulbR * 0.36, bulbR * 0.22, ICE.redGlint), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
/** Đa giác bo góc: mỗi góc cắt lùi r dọc hai cạnh rồi nối bằng đường cong bậc hai (góc giấy cắt tròn tay). */
export function roundPoly(pts, r) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const toward = (a, b, k) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const t = Math.min(k, L / 2) / L; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    const a1 = toward(p1, p0, r), a2 = toward(p1, p2, r);
    d += `${i ? " L" : "M"}${r2(a1[0])} ${r2(a1[1])} Q${r2(p1[0])} ${r2(p1[1])} ${r2(a2[0])} ${r2(a2[1])}`;
  }
  return d + " Z";
}

/**
 * Khối băng nhìn 3/4, mép bo tròn (sửa 24/11 theo phiên chính: bản hộp xám bị đọc thành cái hộp). Ba mặt xanh nhạt
 * (giấy sáng pha chàm ngả gỉ đồng: mặt trên 20 %, mặt trước 42 %, mặt bên 60 %), hai vệt sáng chéo trên mặt trước, một
 * vệt sáng mép trên. (x, y) = giữa mép dưới mặt trước; s = cạnh. puddle: vũng nước tan dưới chân (chỉ cảnh ấm); round: độ bo góc
 * (phần của cạnh; 0,04 = cạnh sắc).
 */
export function iceBlock({ x, y, s, puddle = false, round = 0.16 }) {
  const d = s * 0.42, rr = s * round;
  const L = x - s / 2, R = x + s / 2, T0 = y - s * 0.84;
  const front = roundPoly([[L, y], [R, y], [R + 2, T0 + 2], [L - 2, T0]], rr);
  const side = roundPoly([[R - 6, y], [R + d * 0.75, y - d * 0.5], [R + d * 0.78, T0 - d * 0.5], [R - 4, T0 + 2]], rr * 0.8);
  const topF = roundPoly([[L - 2, T0 + 4], [R + 4, T0 + 6], [R + d * 0.78, T0 - d * 0.5], [L + d * 0.72, T0 - d * 0.52]], rr * 0.8);
  let out = "";
  out += g(path(side, ICE.blockSide), "paperE");
  out += g(path(front, ICE.blockFront), "paperE");
  out += g(path(topF, ICE.blockTop), "paperFlat");
  const sliver = (x0, y0, x1, y1, w) => poly([[x0, y0], [x0 + w, y0], [x1 + w, y1], [x1, y1]]);
  out += g(
    path(sliver(L + s * 0.14, y - s * 0.14, L + s * 0.3, T0 + s * 0.14, s * 0.09), ICE.ice, ` opacity="0.85"`) +
    path(sliver(L + s * 0.34, y - s * 0.2, L + s * 0.44, y - s * 0.46, s * 0.05), ICE.ice, ` opacity="0.7"`) +
    path(`M${r2(L + s * 0.1)} ${r2(T0 - d * 0.12)} Q${r2(x)} ${r2(T0 - d * 0.32)} ${r2(R - s * 0.05)} ${r2(T0 - d * 0.16)} Q${r2(x)} ${r2(T0 - d * 0.2)} ${r2(L + s * 0.1)} ${r2(T0 - d * 0.12)} Z`, ICE.ice, ` opacity="0.9"`),
    "paperCut",
  );
  // vũng nước tan nhỏ dưới chân (chỉ khi cảnh ấm; cảnh dưới không độ C thì không có)
  if (puddle) out += g(path(`M${r2(x - s * 0.7)} ${r2(y + 4)} C${r2(x - s * 0.6)} ${r2(y - 8)} ${r2(x + s * 0.9)} ${r2(y - 10)} ${r2(x + s * 1.0)} ${r2(y + 2)} C${r2(x + s * 0.7)} ${r2(y + 14)} ${r2(x - s * 0.5)} ${r2(y + 16)} ${r2(x - s * 0.7)} ${r2(y + 4)} Z`, ICE.frozenLakeLight, ` opacity="0.9"`), "paperCut");
  return out;
}

/** Cây thông: thân, ba tầng lá mép gợn (lớp sẫm sau, lớp mặt trước); snow: mép tuyết trên mỗi tầng. */
export function pine({ x, y, h, snow = false }) {
  let s = "";
  s += g(path(poly([[x - h * 0.04, y], [x + h * 0.04, y], [x + h * 0.03, y - h * 0.3], [x - h * 0.03, y - h * 0.3]]), ICE.trunk), "paperFlat");
  const tiers = [
    [y - h * 0.16, h * 0.5, h * 0.42],
    [y - h * 0.4, h * 0.4, h * 0.36],
    [y - h * 0.62, h * 0.28, h * 0.38],
  ];
  for (const [base, wid, th] of tiers) {
    const tip = base - th;
    const tierPath = (dx, k = 1) =>
      `M${r2(x - (wid / 2) * k + dx)} ${r2(base)} Q${r2(x - wid * 0.12 + dx)} ${r2(base - th * 0.45)} ${r2(x + dx)} ${r2(tip)} Q${r2(x + wid * 0.12 + dx)} ${r2(base - th * 0.45)} ${r2(x + (wid / 2) * k + dx)} ${r2(base)} Q${r2(x + dx)} ${r2(base + th * 0.12)} ${r2(x - (wid / 2) * k + dx)} ${r2(base)} Z`;
    s += g(path(tierPath(h * 0.02), ICE.pineDeep), "paperE");
    s += g(path(tierPath(-h * 0.01, 0.92), ICE.pine), "paperFlat");
    if (snow) {
      // tuyết đọng: mảnh giấy sáng trên nửa trên mỗi tầng, mép dưới gợn
      const sw = wid * 0.62, sy = base - th * 0.36;
      s += g(path(`M${r2(x - sw / 2)} ${r2(sy)} Q${r2(x - sw * 0.1)} ${r2(sy - th * 0.32)} ${r2(x)} ${r2(tip + 2)} Q${r2(x + sw * 0.1)} ${r2(sy - th * 0.32)} ${r2(x + sw / 2)} ${r2(sy)} Q${r2(x + sw * 0.25)} ${r2(sy + 8)} ${r2(x)} ${r2(sy + 2)} Q${r2(x - sw * 0.25)} ${r2(sy + 10)} ${r2(x - sw / 2)} ${r2(sy)} Z`, ICE.snow), "paperFlat");
    }
  }
  return s;
}

/** Hòn đá tròn méo hai lớp; snow: mũ tuyết trên đỉnh. */
export function stone({ x, y, r, seed = 5, snow = false }) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = Math.PI + (Math.PI * i) / 7;
    pts.push([x + Math.cos(a) * r * (0.85 + rand() * 0.25), y + Math.sin(a) * r * 0.72 * (0.85 + rand() * 0.25)]);
  }
  pts.push([x + r * 0.9, y + 4], [x - r * 0.9, y + 4]);
  let s = g(path(blob(pts.map(([px, py]) => [px + 5, py + 4])), ICE.rockDeep), "paperE") + g(path(blob(pts), ICE.rock), "paperFlat");
  if (snow) s += g(path(`M${r2(x - r * 0.7)} ${r2(y - r * 0.42)} C${r2(x - r * 0.5)} ${r2(y - r * 0.86)} ${r2(x + r * 0.5)} ${r2(y - r * 0.9)} ${r2(x + r * 0.76)} ${r2(y - r * 0.38)} C${r2(x + r * 0.3)} ${r2(y - r * 0.5)} ${r2(x - r * 0.2)} ${r2(y - r * 0.3)} ${r2(x - r * 0.7)} ${r2(y - r * 0.42)} Z`, ICE.snow), "paperFlat");
  return s;
}

/** Đồi vòm xa: lớp sẫm sau, lớp mặt trước. */
export function farHills({ W, y, color, deep, bumps }) {
  const ridge = (dy, k) => {
    let d = `M-20 ${r2(y + 60)} L-20 ${r2(y + dy)}`;
    for (const [cx, hw, hh] of bumps) d += ` L${r2(cx - hw * k)} ${r2(y + dy)} Q${r2(cx)} ${r2(y + dy - hh * 2 * k)} ${r2(cx + hw * k)} ${r2(y + dy)}`;
    return d + ` L${W + 20} ${r2(y + dy)} L${W + 20} ${r2(y + 400)} L-20 ${r2(y + 400)} Z`;
  };
  return g(path(ridge(-2, 1.08), deep), "paperFlat") + g(path(ridge(4, 1), color), "paperFlat");
}

// ---------------------------------------------------------------------------
/**
 * Tảng băng trôi cắt ngang mặt nước. tip = các điểm phần nổi (từ mép nước trái, qua các đỉnh, tới mép nước phải);
 * under = các điểm phần chìm (từ mép nước phải, vòng xuống, về mép nước trái). Mặt cắt có ba mảng mặt khuất
 * (facets) để thành khối giấy. Phần chìm được giấy nước trong mờ đè lên ở hàm gọi.
 */
export function icebergTip(tip, facets = []) {
  let s = g(path(poly(tip), ICE.ice), "paperE");
  for (const [pts, c] of facets) s += g(path(poly(pts), c), "paperCut");
  return s;
}

export function icebergUnder(under, facets = []) {
  let s = g(path(poly(under), ICE.ice), "paperDeep");
  for (const [pts, c] of facets) s += g(path(poly(pts), c), "paperCut");
  return s;
}

export { T, SEA, SHORE, mix, g, path, circle, poly, blob, r2, rng };
