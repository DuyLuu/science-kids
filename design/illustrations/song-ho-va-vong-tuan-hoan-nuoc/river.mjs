// SK-068 · Discoverer #10 Sông, hồ và vòng tuần hoàn nước: bộ mảnh giấy cắt (style E).
// Dùng lại helpers của #7 (../he-mat-troi/lib.mjs, kit.mjs), #8 (../dai-duong/sea.mjs), #9 (../nuoc-doi-dang/ice.mjs,
// parts.mjs). Không sửa file của #7, #8, #9.
// Mỗi hàm trả về một đoạn SVG gồm các lớp giấy (bóng paperE/paperFlat/paperCut/paperDeep của seaDefs), không chữ, không số,
// không mũi tên, không nét viền, không gradient. Dòng đi của nước chỉ bằng dải giấy khép kín (không đầu) và vị trí của nước.
import { g, path, circle, r2, rng, blob, poly, mix } from "../he-mat-troi/lib.mjs";
import { T, SEA } from "../dai-duong/sea.mjs";
import { ICE } from "../nuoc-doi-dang/ice.mjs";
import { P2 } from "../nuoc-doi-dang/parts.mjs";

/** Màu thêm cho #10: mọi màu là token hoặc pha hai token (ghi pha gì). */
export const RV = {
  sky: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.2), // trời: giấy sáng ngả "xanh băng" (chàm pha gỉ đồng) nhẹ, để dải giấy sáng và mây trắng nổi lên
  skySun: mix(T.giay, T.vang_hoe_light, 0.22), // trời nắng (khung bay hơi)
  skyRain: mix(T.giay, mix(T.cham, T.gi_dong, 0.35), 0.32), // trời mưa: xám xanh hơn
  sea: SEA.water[1],
  seaDeep: SEA.water[2],
  seaFar: mix(T.gi_dong, T.cham, 0.35),
  glint: T.vang_hoe_light, // lấp lánh nắng trên mặt nước
  glintPale: T.giay,
  river: mix(T.gi_dong, T.giay, 0.38), // sông: gỉ đồng sáng, sáng hơn biển một chút
  riverBright: mix(T.gi_dong, T.giay, 0.58),
  sand: SEA.sand,
  grass: SEA.grass,
  grassDeep: SEA.grassDeep,
  plain: mix(SEA.grass, T.vang_hoe_light, 0.25), // đồng bằng ven biển: xanh ngả vàng
  hillFar: mix(SEA.grassDeep, T.gi_dong, 0.45),
  mountain: P2.mountain,
  mountainDeep: P2.mountainDeep,
  snow: T.giay,
  snowShade: ICE.snowShade,
  cloud: T.giay,
  cloudDeep: mix(T.giay, T.cham, 0.22),
  rainCloud: mix(T.giay_lom_deep, T.cham, 0.38), // mây mưa: xám chàm
  rainCloudDeep: mix(T.chu_phu, T.cham, 0.45),
  rain: mix(T.cham, T.gi_dong, 0.35), // hạt mưa: xanh lam đậm vừa, đọc rõ trên trời sáng
  band: T.giay, // dải giấy vòng nước
  bandLit: T.vang_hoe, // chặng đang sáng
  // lát cắt đất (màu như hình các lớp đất của Đá và đất bài 12)
  topsoil: "#6F4C2C", // đất mặt nâu sẫm (Đá và đất bài 12: nau_dat pha muc_bong)
  topsoilDeep: "#5A4532",
  root: mix(T.giay_lom, T.giay, 0.4),
  sandLayer: mix(T.vang_hoe_light, T.giay_lom_deep, 0.5), // lớp cát sỏi khô
  grain: mix(T.giay_lom_deep, T.nau_dat, 0.28), // hạt cát, sỏi
  grainLight: mix(T.giay_lom, T.giay_lom_deep, 0.4),
  wet: mix(T.gi_dong, T.giay, 0.42), // nước trong chỗ trống giữa hạt (cùng màu mạch nước, suối)
  wetGrain: mix(T.giay_lom_deep, T.gi_dong, 0.35), // hạt cát ngấm nước: ngả gỉ đồng
  bedrock: mix(T.giay_lom_deep, T.chu_phu, 0.4), // đá gốc xám nâu
  bedrockDeep: mix(T.chu_phu, T.cham, 0.25),
  bedrockLight: mix(T.giay_lom_deep, T.chu_phu, 0.2),
};

// ---------------------------------------------------------------------------
// Đường cong Catmull-Rom qua các điểm (mở hoặc khép), lấy mẫu `per` điểm mỗi đoạn.
export function sampleCurve(pts, { closed = false, per = 18 } = {}) {
  const n = pts.length;
  const out = [];
  const segs = closed ? n : n - 1;
  const P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]), i + t]);
    }
  }
  if (!closed) out.push([...pts[n - 1], n - 1]);
  return out;
}

function offsets(sample, widthAt, closed) {
  const L = [], R = [];
  const m = sample.length;
  for (let i = 0; i < m; i++) {
    const a = closed ? sample[(i - 1 + m) % m] : sample[Math.max(0, i - 1)];
    const b = closed ? sample[(i + 1) % m] : sample[Math.min(m - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len, w = widthAt(i, sample[i]) / 2;
    L.push([sample[i][0] + nx * w, sample[i][1] + ny * w]);
    R.push([sample[i][0] - nx * w, sample[i][1] - ny * w]);
  }
  return [L, R];
}

/**
 * Dải giấy khép kín (vòng nước) qua các điểm `pts`, rộng w, không đầu, không mũi tên (như dải quỹ đạo SK-065).
 * lit = [từ, tới] theo chỉ số điểm điều khiển (số thực, cho phép vòng qua điểm 0): đoạn đó phủ thêm giấy vàng hoè, hai đầu cắt vuông.
 */
export function cycleBand(pts, { w = 22, color = RV.band, opacity = 0.62, lit = null, litColor = RV.bandLit, litOpacity = 0.95, dim = false } = {}) {
  const s = sampleCurve(pts, { closed: true, per: 24 });
  const [L, R] = offsets(s, () => w, true);
  const op = dim ? opacity * 0.75 : opacity;
  let out = g(path(`${poly(L)} ${poly(R)}`, color, ` fill-rule="evenodd" opacity="${r2(op)}"`), "paperFlat");
  if (lit) {
    const n = pts.length;
    let [a, b] = lit;
    if (b < a) b += n;
    const sub = [];
    for (let k = 0; k < s.length * 2; k++) {
      const p = s[k % s.length];
      const t = p[2] + (k >= s.length ? n : 0);
      if (t >= a && t <= b) sub.push(p);
    }
    const [l2, rr] = offsets(sub, () => w * 1.18, false);
    out += g(path(poly([...l2, ...rr.reverse()]), litColor, ` opacity="${litOpacity}"`), "paperFlat");
    // không chấm tròn ở hai đầu đoạn sáng (phiên chính 24/11: tránh đọc thành đầu mũi tên); đầu đoạn cắt vuông
  }
  return out;
}

/** Dải giấy mở, bề rộng đổi dần từ w0 tới w1 (sông hẹp ở nguồn, rộng ở cửa). Trả về chuỗi d của một mảnh. */
export function taperRibbon(pts, w0, w1, per = 18) {
  const s = sampleCurve(pts, { per });
  const m = s.length - 1;
  const [L, R] = offsets(s, (i) => w0 + (w1 - w0) * Math.pow(i / m, 0.9), false);
  return poly([...L, ...R.reverse()]);
}

// ---------------------------------------------------------------------------
/** Mây giấy: cụm vòm tròn chồng nhau, đáy phẳng; hai lớp (lớp sẫm lệch xuống, lớp mặt). (cx, cy) tâm đáy mây; w bề ngang. */
export function cloud({ cx, cy, w, color = RV.cloud, deep = RV.cloudDeep, seed = 3, puffs = 5, lift = 0 }) {
  const rand = rng(seed);
  const h = w * 0.34;
  let pts = [];
  const n = puffs;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = cx - w / 2 + t * w;
    const bump = Math.sin(Math.PI * t);
    const r = w * (0.13 + 0.09 * bump + rand() * 0.04);
    pts.push([x, cy - r * 0.55 - h * 0.25 * bump, r]);
  }
  const shape = (dx, dy, k) => {
    let s = `<rect x="${r2(cx - w / 2 + dx)}" y="${r2(cy - h * 0.38 + dy)}" width="${r2(w)}" height="${r2(h * 0.38)}" rx="${r2(h * 0.19)}"/>`;
    for (const [x, y, r] of pts) s += `<circle cx="${r2(x + dx)}" cy="${r2(y + dy)}" r="${r2(r * k)}"/>`;
    return s;
  };
  return g(`<g fill="${deep}">${shape(w * 0.015, h * 0.12 + lift, 1)}</g>`, "paperE") + g(`<g fill="${color}">${shape(0, 0, 0.96)}</g>`, "paperFlat");
}

/** Hạt mưa giấy: giọt nước thon đầu trên, tròn đáy, nghiêng theo gió (slant). */
export function drop(x, y, s, color, slant = 0.18) {
  const tx = x - slant * s * 1.6, ty = y - s * 1.6;
  return path(`M${r2(tx)} ${r2(ty)} C${r2(x + s * 0.55)} ${r2(y - s * 0.6)} ${r2(x + s * 0.62)} ${r2(y + s * 0.5)} ${r2(x)} ${r2(y + s * 0.55)} C${r2(x - s * 0.62)} ${r2(y + s * 0.5)} ${r2(x - s * 0.55)} ${r2(y - s * 0.6)} ${r2(tx)} ${r2(ty)} Z`, color);
}

/** Màn mưa: các hạt rải trong hình thang (x0..x1 ở y0, lệch theo slant khi xuống y1). */
export function rainCurtain({ x0, x1, y0, y1, n = 26, s = 9, color = RV.rain, slant = 0.18, seed = 5, filter = "paperFlat" }) {
  const rand = rng(seed);
  let d = "";
  const cols = Math.max(3, Math.round(Math.sqrt(n * ((x1 - x0) / (y1 - y0)))));
  const rows = Math.ceil(n / cols);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const ty = (r + 0.3 + rand() * 0.5) / rows;
    const y = y0 + ty * (y1 - y0);
    const x = x0 + ((c + 0.2 + rand() * 0.6) / cols) * (x1 - x0) - slant * (y - y0);
    d += drop(x, y, s * (0.85 + rand() * 0.3), color, slant);
  }
  return g(d, filter);
}

/** Bông tuyết: chấm giấy tròn, vài bông sáu cánh nhỏ (mảnh giấy cắt, không nét). */
export function snowfall({ x0, x1, y0, y1, n = 20, s = 7, seed = 9, color = RV.snow }) {
  const rand = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    if (i % 4 === 0) d += flake(x, y, s * 1.5, color);
    else d += circle(x, y, s * (0.7 + rand() * 0.5), color);
  }
  return g(d, "paperFlat");
}

function flake(x, y, r, color) {
  let d = "";
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k;
    const c = Math.cos(a), s = Math.sin(a), w = r * 0.2;
    d += path(poly([[x - s * w, y + c * w], [x + c * r - s * w * 0.6, y + s * r + c * w * 0.6], [x + c * r * 1.08, y + s * r * 1.08], [x + c * r + s * w * 0.6, y + s * r - c * w * 0.6], [x + s * w, y - c * w]]), color);
  }
  return d + circle(x, y, r * 0.3, color);
}

/** Lấp lánh nắng trên mặt nước: mảnh giấy hình thấu kính nằm ngang. spots = [[x, y, dài], ...]. */
export function glints(spots, color = RV.glint, op = 1) {
  let d = "";
  for (const [x, y, w] of spots) d += path(`M${r2(x - w / 2)} ${r2(y)} Q${r2(x)} ${r2(y - w * 0.14)} ${r2(x + w / 2)} ${r2(y)} Q${r2(x)} ${r2(y + w * 0.1)} ${r2(x - w / 2)} ${r2(y)} Z`, color, op < 1 ? ` opacity="${op}"` : "");
  return g(d, "paperCut");
}

/**
 * Núi tuyết: khối giấy xám xanh, sườn phải phủ mặt khuất, mũ tuyết răng cưa (như bayMountains của #9 nhưng chân núi
 * đặt ở y tuỳ ý và mũ tuyết sâu hơn). peaks = [[x đỉnh, y đỉnh, nửa bề rộng chân, phần tuyết 0..1], ...].
 */
export function snowMountains({ base, peaks }) {
  let s = "", shade = "", caps = "", capShade = "";
  for (const [px, py, hw, k = 0.36] of peaks) {
    const L = [px - hw, base], R = [px + hw, base];
    const ridge = `M${r2(L[0])} ${r2(L[1])} L${r2(px - hw * 0.08)} ${r2(py + hw * 0.06)} Q${r2(px)} ${r2(py - hw * 0.01)} ${r2(px + hw * 0.08)} ${r2(py + hw * 0.06)} L${r2(R[0])} ${r2(R[1])} Z`;
    s += path(ridge, RV.mountain);
    shade += path(poly([[px + hw * 0.04, py + hw * 0.05], [R[0], R[1]], [px + hw * 0.3, base]]), RV.mountainDeep, ` opacity="0.6"`);
    const yb = py + (base - py) * k, xl = px - hw * k, xr = px + hw * k;
    let d = `M${r2(xl)} ${r2(yb)} L${r2(px - hw * 0.08)} ${r2(py + hw * 0.06)} Q${r2(px)} ${r2(py - hw * 0.01)} ${r2(px + hw * 0.08)} ${r2(py + hw * 0.06)} L${r2(xr)} ${r2(yb)}`;
    const n = 6;
    for (let i = 1; i <= n; i++) {
      const x = xr - ((xr - xl) * i) / n;
      d += ` L${r2(x + (xr - xl) / n / 2)} ${r2(yb + (i % 2 ? 4 : -16) * (hw / 260))} L${r2(x)} ${r2(yb + (i % 2 ? 18 : 2) * (hw / 260))}`;
    }
    caps += path(d + " Z", RV.snow);
    capShade += path(poly([[px + hw * 0.05, py + hw * 0.07], [xr, yb], [px + hw * 0.16, yb + 6]]), RV.snowShade);
  }
  return g(s, "paperE") + g(shade, "paperCut") + g(caps, "paperFlat") + g(capShade, "paperCut");
}

/** Nội suy tuyến tính theo x trên polyline [[x, y], ...] (đường mặt đất, ranh giới lớp đất). */
export function yAt(line, x) {
  if (x <= line[0][0]) return line[0][1];
  for (let i = 1; i < line.length; i++) {
    const [x0, y0] = line[i - 1], [x1, y1] = line[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return line[line.length - 1][1];
}

/** Đường cong trơn qua các điểm (cho mép trên một lớp), trả về danh sách điểm đã lấy mẫu dày. */
export function smoothLine(pts, per = 12) {
  return sampleCurve(pts, { per }).map(([x, y]) => [x, y]);
}

export { T, SEA, ICE, P2, mix, g, path, circle, r2, rng, blob, poly };
