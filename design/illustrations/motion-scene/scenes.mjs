// SK-188 (designer, 20/12): lớp giấy cắt + spec chuyển động cho 3 cảnh Discoverer (tuần trăng, tiếng vọng, sét).
// Khung logic mỗi cảnh: 360 × 300 pt. Mọi lớp xuất ở 2x (720 × 600 px) hoặc, với sprite, đúng cỡ sprite × 2.
// Chạy từ gốc repo:  node design/illustrations/motion-scene/scenes.mjs [--preview <thư mục>]
//   ghi  design/illustrations/motion-scene/<cảnh>/svg/<lớp>.svg   (nền trong suốt, bóng nướng sẵn)
//        design/illustrations/motion-scene/<cảnh>/spec.json         (lớp, hình nguyên thuỷ, track, mốc; do chính script này tính)
//   --preview <thư mục>: dựng PNG từng mốc (ghép lớp đúng theo spec.json) để soát bằng mắt.
//   --raster <thư mục>: xuất mỗi lớp thành WebP có alpha @2x (đo dung lượng; xuất chính thức do content-cli assets).
// Màu: chỉ token (packages/design-tokens/tokens.json) hoặc pha giữa hai token (ghi chú bên cạnh). Không nét viền, không gradient.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { mix, rng, blob, poly, at, r2 } from "../he-mat-troi/lib.mjs";

const OUT = path.resolve("design/illustrations/motion-scene");
const W = 360, H = 300;

// ---- token ----
const T = {
  diep: "#F0E6CF", giay: "#FBF6EA", giay_lom: "#E2D4B4", giay_lom_deep: "#C9B993", than_tre: "#1E1B18",
  do_son: "#A93A27", do_son_deep: "#6E2216", vang_hoe: "#E2A52A", vang_hoe_deep: "#B97F16", vang_hoe_light: "#F0C873",
  gi_dong: "#3B6E6A", gi_dong_deep: "#2F5B57", la_tre: "#3F7A33", cham: "#2E4A6E", cham_deep: "#24395A", nau_dat: "#8A5E3B", muc_bong: "#5B3B17",
};
const C = {
  space: "#1A2437", // cham_deep đẩy về than_tre (như bài hệ Mặt Trời)
  sky: mix(T.cham_deep, T.than_tre, 0.35), // trời đêm nửa phải cảnh trăng
  moonDark: mix(T.cham_deep, T.cham, 0.5), // nửa tối của trăng: hơi sáng hơn trời đêm để bé còn thấy vầng tròn
  sea: "#467FA3", seaDeep: "#2F5F80", land: "#6E9A45", // như kit Trái Đất bài hệ Mặt Trời
  night: "#16223A",
  duskTop: mix(T.cham, T.do_son, 0.3), // chạng vạng tím (bài tiếng vọng đã dùng)
  duskLow: mix(T.vang_hoe, T.do_son, 0.45),
  rock: T.nau_dat, rockDark: mix(T.nau_dat, T.than_tre, 0.35), rockHaze: mix(T.nau_dat, T.cham, 0.5), hazeHill: "#343D5A",
  ground: mix(T.nau_dat, T.than_tre, 0.45),
  stormSky: mix(T.cham_deep, T.chu_phu ?? "#4E4336", 0.25),
  cloudLight: mix(T.giay_lom, T.cham, 0.55), cloudMid: mix(T.cham, T.giay_lom_deep, 0.35), cloudDark: mix(T.cham_deep, T.than_tre, 0.45),
  field: mix(T.la_tre, T.than_tre, 0.5), fieldLow: mix(T.gi_dong_deep, T.than_tre, 0.4),
  skin: "#D9A877",
};

// ---- vẽ ----
// Bộ lọc ở thang pt (nhỏ hơn bộ 1024 px của hình bài học). warm = bóng nâu (nền sáng/chạng vạng), dark = bóng mực (nền đêm).
const defs = `<defs>
<filter id="paperE" x="-12%" y="-12%" width="124%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="1.6" stdDeviation="1.3" flood-color="#5B3B17" flood-opacity="0.3"/></filter>
<filter id="paperD" x="-12%" y="-12%" width="124%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="1.6" stdDeviation="1.3" flood-color="#06080D" flood-opacity="0.5"/></filter>
<filter id="paperCut" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;
const g = (inner, f = "paperE", attrs = "") => `<g${f ? ` filter="url(#${f})"` : ""}${attrs}>${inner}</g>`;
const P = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
const Ci = (cx, cy, r, fill, extra = "") => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${extra}/>`;
const R = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}" fill="${fill}"${extra}/>`;
const star4 = (x, y, s, fill) => { const k = 0.18 * s; return P(`M${r2(x)} ${r2(y - s)} Q${r2(x + k)} ${r2(y - k)} ${r2(x + s)} ${r2(y)} Q${r2(x + k)} ${r2(y + k)} ${r2(x)} ${r2(y + s)} Q${r2(x - k)} ${r2(y + k)} ${r2(x - s)} ${r2(y)} Q${r2(x - k)} ${r2(y - k)} ${r2(x)} ${r2(y - s)} Z`, fill); };
const wobble = (pts, seed, a = 1.2) => { const r = rng(seed); return pts.map(([x, y]) => [x + (r() - 0.5) * a * 2, y + (r() - 0.5) * a * 2]); };

/** Lớp đầy khung (360×300, neo góc trên trái) hoặc sprite (cỡ w×h, neo tâm). */
const layer = (scene, name, body, { sprite = null, note = "" } = {}) => ({ scene, name, body, sprite, note });
function svgOf(l) {
  if (!l.sprite) return `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">${defs}${l.body}</svg>`;
  const { w, h } = l.sprite; // thân vẽ quanh (0,0) = tâm sprite
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}">${defs}${l.body}</svg>`;
}


// ---- định dạng spec = hợp đồng block motion_scene của dev (packages/content-schema/src/block.ts) ----
// lớp: (x, y) = TÂM lớp, (w, h) = cỡ khung, đơn vị u = pt; track: frames [{t, v, ease?}]; tối đa 12 lớp, 24 frames/track.
const alt = (en, vi) => ({ en, vi });
const IMG = (key, x, y, w, h, extra = {}) => ({ key, kind: "image", image: key, x, y, w, h, ...extra });
const PRIM = (key, shape, x, y, w, h, extra = {}) => ({ key, kind: "primitive", shape, x, y, w, h, ...extra });
const FULL = [W / 2, H / 2, W, H];
const TRK = (layer, prop, frames, note) => ({ key: `${layer}_${prop}`, layer, prop, frames: frames.map(([t, v, ease]) => (ease ? { t: r2(t), v: r2(v), ease } : { t: r2(t), v: r2(v) })), ...(note ? { note } : {}) });

// =========================================================================================================
// 1. TUẦN TRĂNG  (he-mat-troi/04)
// t = ngày kể từ trăng non, 0–29,5 (nội bộ, KHÔNG hiện cho bé). e = t / 29,5 × 360.
// Trái: sơ đồ nhìn từ trên xuống (nắng từ trái). Phải: "Bé nhìn lên trời thấy".
// =========================================================================================================
const MOON = { cx: 118, cy: 150, earthR: 20, orbitR: 58, tilt: 6, moonR: 10, skyCx: 278, skyCy: 104, skyR: 48 };
const moonPos = (eDeg) => { const e = (eDeg * Math.PI) / 180; return [MOON.cx - MOON.orbitR * Math.cos(e), MOON.cy + MOON.orbitR * Math.sin(e) + MOON.tilt * Math.cos(e)]; };
const markerPos = (eDeg) => { const [mx, my] = moonPos(eDeg); const d = Math.hypot(mx - MOON.cx, my - MOON.cy); return [MOON.cx + ((mx - MOON.cx) / d) * (MOON.earthR - 1), MOON.cy + ((my - MOON.cy) / d) * (MOON.earthR - 1)]; };

/** Phần sáng của trăng nhìn từ nửa phía bắc: e 0..180 sáng dần bên phải, 180..360 mất dần bên phải (sáng bên trái). */
export function litDiscPath(cx, cy, r, eDeg) {
  const e = ((eDeg % 360) + 360) % 360, c = Math.cos((e * Math.PI) / 180), rx = Math.abs(r * c);
  if (e < 0.01 || e > 359.99) return "";
  const waxing = e <= 180;
  const limb = `M${r2(cx)} ${r2(cy - r)} A${r} ${r} 0 0 ${waxing ? 1 : 0} ${r2(cx)} ${r2(cy + r)}`;
  // nửa elip phân cách sáng–tối (rx = r|cos e|), đi từ đáy lên đỉnh: sweep 0 = lồi sang phải, 1 = lồi sang trái
  // sáng dần: lưỡi liềm (cos>0) lồi sang phải, gần tròn (cos<0) lồi sang trái; mất dần: ngược lại
  const sweep = waxing ? (c > 0 ? 0 : 1) : (c < 0 ? 0 : 1);
  return `${limb} A${r2(rx)} ${r} 0 0 ${sweep} ${r2(cx)} ${r2(cy - r)} Z`;
}

function moonLayers() {
  const L = [];
  const stars = [[26, 70, 6], [170, 24, 5], [60, 262, 6], [170, 250, 5], [24, 120, 4], [182, 80, 4]];
  const skyStars = [[336, 26, 5], [338, 150, 4], [214, 170, 4], [250, 214, 4], [222, 76, 5]];
  L.push(layer("moon", "bg_panels",
    g(R(6, 8, 188, 284, C.space, 6) + R(202, 8, 152, 284, C.sky, 6), "paperD") +
    g(stars.map(([x, y, s]) => star4(x, y, s, "#F6EBC4")).join("") + skyStars.map(([x, y, s]) => star4(x, y, s, "#F6EBC4")).join(""), "paperD"),
    { note: "hai tờ giấy nền: sơ đồ nhìn từ trên (chàm sẫm), trời đêm của bé; vài sao bốn cánh" }));
  // Mặt Trời: cung lớn ở mép trái của tờ sơ đồ, cắt theo tờ
  const sx = -62, sy = 150, sr = 84;
  let rays = ""; for (let i = 0; i < 7; i++) { const d = -34 + i * (68 / 6); rays += P(poly([at(sx, sy, sr * 1.035, d - 5.5), at(sx, sy, sr * 1.2, d), at(sx, sy, sr * 1.035, d + 5.5)]), T.vang_hoe); }
  L.push(layer("moon", "sun_arc",
    `<defs><clipPath id="cp"><rect x="6" y="8" width="188" height="284" rx="6"/></clipPath></defs><g clip-path="url(#cp)">` +
    g(rays, "paperE") + g(Ci(sx, sy, sr, T.vang_hoe)) + g(Ci(sx - 2, sy - 1, sr * 0.9, T.vang_hoe_light), "paperE") + g(Ci(sx - 3, sy - 2, sr * 0.78, "#F7DD94"), "paperE") + `</g>`,
    { note: "Mặt Trời là cung ở mép trái sơ đồ, không mặt; tia nắng song song đi sang phải (không vẽ mũi tên)" }));
  // quỹ đạo: dải giấy mảnh khép kín đi qua đúng các điểm moonPos (hơi lệch: trăng tròn đi hơi cao, trăng non hơi thấp)
  const orbPts = []; for (let k = 0; k < 36; k++) orbPts.push(moonPos(k * 10));
  const inner = orbPts.map(([x, y]) => [MOON.cx + (x - MOON.cx) * 0.965, MOON.cy + (y - MOON.cy) * 0.965]);
  const outer = orbPts.map(([x, y]) => [MOON.cx + (x - MOON.cx) * 1.035, MOON.cy + (y - MOON.cy) * 1.035]);
  L.push(layer("moon", "orbit_band", g(P(blob(outer) + " " + blob(inner), T.giay_lom, ` fill-rule="evenodd" opacity="0.3"`), "paperD"), { note: "dải quỹ đạo mảnh màu kem nhạt, khép kín, hơi lệch" }));
  // Trái Đất nhìn từ trên: biển, đất, mây, nửa phải phủ giấy chàm (nửa tối)
  const { cx, cy, earthR: eR } = MOON;
  const clip = `<defs><clipPath id="ce"><circle cx="${cx}" cy="${cy}" r="${eR * 0.955}"/></clipPath></defs>`;
  const lands = [[200, 0.5, 0.32, 9, 5], [325, 0.56, 0.26, 8, 9], [95, 0.45, 0.22, 8, 13]].map(([deg, dist, size, n, seed]) => { const rr = rng(seed); const [px, py] = at(cx, cy, eR * dist, deg); const pts = []; for (let i = 0; i < n; i++) pts.push(at(px, py, eR * size * (0.72 + rr() * 0.5), (360 / n) * i + rr() * 18)); return P(blob(pts), C.land); }).join("");
  const clouds = [[150, 0.7, 40], [262, 0.5, -20]].map(([deg, dist, dir], i) => { const [px, py] = at(cx, cy, eR * dist, deg); let d = ""; for (let k = 0; k < 4; k++) { const [x, y] = at(px, py, eR * 0.3 * (k / 3 - 0.5), dir); d += Ci(x, y, eR * (k === 0 || k === 3 ? 0.11 : 0.15), T.giay); } return d; }).join("");
  L.push(layer("moon", "earth_top",
    g(Ci(cx, cy, eR, C.seaDeep), "paperD") + g(Ci(cx - 0.5, cy - 0.6, eR * 0.955, C.sea), "paperE") + clip +
    `<g clip-path="url(#ce)">${g(lands, "paperE")}${g(clouds, "paperE")}${g(`<path d="M${cx} ${cy - eR * 1.04} A${eR * 1.04} ${eR * 1.04} 0 0 1 ${cx} ${cy + eR * 1.04} Z" fill="${C.night}" opacity="0.74"/>`, "paperE")}</g>`,
    { note: "Trái Đất tâm (118,150) bán kính 20; nửa trái (quay về Mặt Trời) sáng, nửa phải chàm sẫm" }));
  // sprite: Mặt Trăng nhìn từ trên (tâm sprite = tâm trăng), nửa trái (quay về Mặt Trời) giấy sáng; KHÔNG xoay
  const mr = MOON.moonR;
  L.push(layer("moon", "moon_top",
    g(Ci(0, 0, mr, C.moonDark), "paperD") + g(`<path d="M0 ${-mr} A${mr} ${mr} 0 0 0 0 ${mr} Z" fill="${T.giay}"/>`, "paperE") + g(Ci(-4.2, -3, 2.2, T.giay_lom) + Ci(-3, 4.5, 1.3, T.giay_lom), "paperCut"),
    { sprite: { w: 28, h: 28 }, note: "Mặt Trăng nhìn từ trên, r=10: nửa trái giấy sáng (luôn quay về Mặt Trời), nửa phải chàm; chỉ dịch chuyển, không xoay" }));
  // chấm "chỗ em đứng" trên mép Trái Đất, nằm phía Mặt Trăng
  L.push(layer("moon", "marker_dot", g(Ci(0, 0, 3.6, T.vang_hoe_deep), "paperD") + g(Ci(-0.3, -0.4, 2.4, T.vang_hoe), "paperE"), { sprite: { w: 12, h: 12 }, note: "chấm vàng hoè trên mép Trái Đất, luôn ở phía Mặt Trăng; nối sơ đồ với tờ trời đêm" }));
  // tờ phải: Mặt Trăng trên trời = đĩa tối; phần sáng do hình nguyên thuỷ lit_disc vẽ; hố (rất nhạt) đè lên đĩa sáng
  const R2 = MOON.skyR;
  L.push(layer("moon", "moon_sky_marks",
    g(P(blob(wobble([[-14, -18], [-4, -22], [6, -16], [8, -6], [-2, 0], [-12, -6]], 4, 0.6)), T.giay_lom, ` opacity="0.55"`) + Ci(16, 18, 4.5, T.giay_lom, ` opacity="0.55"`) + Ci(-20, 14, 3, T.giay_lom, ` opacity="0.55"`), "paperCut"),
    { sprite: { w: 108, h: 108 }, note: "vài mảng sẫm nhạt trên mặt trăng, đứng TRÊN lit_disc (cùng tâm), chỉ để trăng không phẳng; mờ 55% nên vùng tối gần như không thấy" }));
  // đồi và bé
  L.push(layer("moon", "hills_sky",
    `<defs><clipPath id="cs"><rect x="202" y="8" width="152" height="284" rx="6"/></clipPath></defs><g clip-path="url(#cs)">` +
    g(P(blob([[190, 262], [226, 246], [268, 252], [316, 240], [366, 250], [366, 300], [190, 300]]), T.cham_deep), "paperD") +
    g(P(blob([[190, 280], [240, 266], [292, 274], [340, 266], [366, 272], [366, 300], [190, 300]]), mix(T.cham_deep, T.than_tre, 0.5)), "paperD") + `</g>`,
    { note: "hai dải đồi chàm ở chân tờ trời đêm" }));
  L.push(layer("moon", "kid_back",
    g(R(-7, 6, 5.4, 13, mix(T.cham, T.than_tre, 0.3), 1.5) + R(1.6, 6, 5.4, 13, mix(T.cham, T.than_tre, 0.3), 1.5), "paperD") +
    g(P(`M-9.5 8 C-9.5 -2 -7 -7 0 -7 C7 -7 9.5 -2 9.5 8 Z`, T.do_son), "paperE") +
    g(R(-14, -4, 4.6, 9, C.skin, 2) + R(9.4, -4, 4.6, 9, C.skin, 2), "paperE") +
    g(Ci(0, -13.5, 7, C.skin), "paperE") + g(P(`M-7.4 -14 C-7 -22 7 -22 7.4 -14 C4 -17 -4 -17 -7.4 -14 Z`, T.muc_bong), "paperE"),
    { sprite: { w: 36, h: 52 }, note: "bé nhìn từ sau lưng, ngẩng đầu, áo đỏ son, đứng trên đồi tại (278,262); thân cao ~38 pt; không mặt" }));
  return L;
}

function moonSpec() {
  const N = 24, keysOf = (f) => Array.from({ length: N }, (_, i) => { const d = (360 * i) / (N - 1); return [(d / 360) * 29.5, f(d)]; });
  const tOf = (n) => r2((n / 360) * 29.5);
  const sprite = (key, w, h, x, y, extra) => IMG(key, x, y, w, h, extra);
  return {
    scene: "moon", lesson: "he-mat-troi/mat-trang-trang-tron-trang-khuyet", after_group: "explore_moon_orbit",
    frame: { width: W, height: H },
    axis: { unit: "day", min: 0, max: 29.5, label: alt("One trip, about a month", "Một vòng, khoảng một tháng") },
    poster_t: 14.75,
    layers: [
      IMG("bg_panels", ...FULL), IMG("sun_arc", ...FULL), IMG("orbit_band", ...FULL), IMG("earth_top", ...FULL),
      sprite("marker_dot", 12, 12, ...markerPos(0)), sprite("moon_top", 28, 28, ...moonPos(0)),
      IMG("hills_sky", ...FULL), sprite("kid_back", 36, 52, 278, 262),
      PRIM("moon_lit", "lit_disc", MOON.skyCx, MOON.skyCy, 2 * MOON.skyR, 2 * MOON.skyR, { color: "giay", dark_color: "cham_deep", angle: 0 }),
      sprite("moon_sky_marks", 108, 108, MOON.skyCx, MOON.skyCy),
    ],
    tracks: [
      TRK("moon_lit", "angle", [[0, 0], [29.5, 360]], "góc lệch e = t/29,5 × 360; sáng dần bên phải khi 0 < e < 180 (nhìn từ nửa phía bắc), mất dần bên phải khi 180 < e < 360; phần phân cách là nửa elip rx = r|cos e| (hàm litDiscPath trong scenes.mjs)"),
      TRK("moon_top", "x", keysOf((d) => moonPos(d)[0]), "x = 118 − 58 cos e; 24 khoá cách đều 360/23 độ, lệch dây cung < 0,55 pt"),
      TRK("moon_top", "y", keysOf((d) => moonPos(d)[1]), "y = 150 + 58 sin e + 6 cos e (quỹ đạo hơi lệch: trăng tròn đi hơi cao, trăng non hơi thấp)"),
      TRK("marker_dot", "x", keysOf((d) => markerPos(d)[0])), TRK("marker_dot", "y", keysOf((d) => markerPos(d)[1])),
    ],
    cues: [
      { key: "new", t: 0, word: "trăng non", state: "Trăng ở giữa Trái Đất và Mặt Trời (bên trái Trái Đất); nửa sáng quay hẳn về Mặt Trời nên ta nhìn mặt tối; trời đêm chỉ có đĩa tối mờ" },
      { key: "crescent", t: tOf(55), word: "trăng lưỡi liềm", state: "Trăng lệch xuống dưới Trái Đất; ta thấy một sợi sáng mảnh bên phải" },
      { key: "half", t: tOf(90), word: "trăng bán nguyệt", state: "Trăng ở ngay dưới Trái Đất (nhìn từ trên); ta thấy đúng nửa vầng sáng bên phải" },
      { key: "full", t: 14.75, word: "trăng tròn", state: "Trăng ở bên phải Trái Đất, đối diện Mặt Trời, hơi cao hơn đường nối; ta thấy trọn nửa sáng" },
      { key: "half_waning", t: tOf(270), word: "trăng bán nguyệt", state: "Trăng ở phía trên Trái Đất; nửa vầng sáng nằm bên TRÁI (phần sáng nhỏ dần từ bên phải)" },
      { key: "new_again", t: 29.5, word: "trăng non", state: "Trăng về chỗ cũ giữa Trái Đất và Mặt Trời: hết một vòng, trở lại trăng non" },
    ],
    static_frame: { t: 14.75, why: "trăng tròn: một khung đủ ý 'nửa sáng quay về Mặt Trời, ta thấy trọn nó'" },
  };
}

// =========================================================================================================
// 2. TIẾNG VỌNG  (am-thanh-quanh-ta/07)
// t = thời gian từ lúc gọi (đơn vị "nhịp", không hiện số). Tiếng đi 56 pt mỗi nhịp, cả hai làn như nhau.
// Làn trên: vách gần (mặt vách x=196). Làn dưới: vách xa (mặt vách x=332). Người gọi x=50.
// =========================================================================================================
const EC = { callerX: 50, v: 56, nearX: 196, farX: 332, laneA: { y0: 8, y1: 146, ground: 120, mouth: 90 }, laneB: { y0: 154, y1: 292, ground: 266, mouth: 236 } };

function echoLayers() {
  const L = [];
  const lane = (l) => R(6, l.y0, 348, l.y1 - l.y0, C.duskTop, 6) + `<rect x="6" y="${l.y0 + 74}" width="348" height="${l.ground - l.y0 - 74 + 2}" fill="${C.duskLow}" opacity="0.5"/>`;
  L.push(layer("echo", "bg_lanes",
    `<defs><clipPath id="c1"><rect x="6" y="${EC.laneA.y0}" width="348" height="138" rx="6"/></clipPath><clipPath id="c2"><rect x="6" y="${EC.laneB.y0}" width="348" height="138" rx="6"/></clipPath></defs>` +
    g(R(6, EC.laneA.y0, 348, 138, C.duskTop, 6) + R(6, EC.laneB.y0, 348, 138, C.duskTop, 6)) +
    `<g clip-path="url(#c1)"><rect x="6" y="${EC.laneA.y0 + 90}" width="348" height="30" fill="${C.duskLow}" opacity="0.3"/></g><g clip-path="url(#c2)"><rect x="6" y="${EC.laneB.y0 + 90}" width="348" height="30" fill="${C.duskLow}" opacity="0.3"/></g>` +
    g(star4(60, 30, 5, "#F6EBC4") + star4(98, 22, 4, "#F6EBC4") + star4(70, 176, 5, "#F6EBC4") + star4(160, 170, 4, "#F6EBC4"), "paperE") +
    `<defs><clipPath id="c3"><rect x="6" y="${EC.laneB.y0}" width="348" height="138" rx="6"/></clipPath></defs><g clip-path="url(#c3)">` +
    g(P(blob([[120, 270], [170, 222], [230, 232], [290, 214], [340, 224], [366, 240], [366, 270]]), C.hazeHill), "paperE") + `</g>`,
    { note: "hai làn giấy chạng vạng tím (làn trên 8–146, làn dưới 154–292), vệt cam nhạt ở chân trời, vài sao; làn dưới có đồi xa nhạt (gợi 'xa' bằng không khí mờ)" }));
  const cliff = (x0, y0, y1, top, fill, dark, seed, wide) => { // mặt vách ở x0, đặc từ x0 tới mép phải
    const r = rng(seed), pts = []; for (let y = top; y <= y1; y += 14) pts.push([x0 + (r() - 0.5) * 6 - (y - top) * 0.02, y]);
    const face = "M354 " + top + " L" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L") + ` L354 ${y1} Z`;
    const band = `M354 ${top + 40} L${r2(x0 + 14)} ${top + 38} L${r2(x0 + 10)} ${top + 62} L354 ${top + 66} Z M354 ${top + 96} L${r2(x0 + 6)} ${top + 94} L${r2(x0 + 3)} ${top + 110} L354 ${top + 114} Z`;
    void wide; return g(P(face, fill), "paperE") + g(P(band, dark, ` opacity="0.75"`), "paperE");
  };
  L.push(layer("echo", "cliff_near",
    `<defs><clipPath id="c4"><rect x="6" y="${EC.laneA.y0}" width="348" height="138" rx="6"/></clipPath></defs><g clip-path="url(#c4)">` + cliff(EC.nearX, EC.laneA.y0, EC.laneA.ground + 6, EC.laneA.y0 - 4, C.rock, C.rockDark, 7) + `</g>`,
    { note: "vách gần: đá nâu đất, cứng, phẳng, mặt vách tại x≈196, cao tới mép làn" }));
  L.push(layer("echo", "cliff_far",
    `<defs><clipPath id="c5"><rect x="6" y="${EC.laneB.y0}" width="348" height="138" rx="6"/></clipPath></defs><g clip-path="url(#c5)">` + cliff(EC.farX, EC.laneB.y0, EC.laneB.ground + 6, EC.laneB.y0 - 4, C.rockHaze, mix(C.rockHaze, T.cham, 0.4), 12) + `</g>`,
    { note: "vách xa: cùng đá nhưng phai xanh vì xa (hạ độ tương phản), mặt vách tại x≈332" }));
  L.push(layer("echo", "ground_lanes",
    `<defs><clipPath id="c6"><rect x="6" y="${EC.laneA.y0}" width="348" height="138" rx="6"/></clipPath><clipPath id="c7"><rect x="6" y="${EC.laneB.y0}" width="348" height="138" rx="6"/></clipPath></defs>` +
    `<g clip-path="url(#c6)">${g(P(blob(wobble([[-4, 126], [60, 118], [140, 121], [200, 118], [366, 124], [366, 160], [-4, 160]], 3, 1)), C.ground), "paperE")}</g>` +
    `<g clip-path="url(#c7)">${g(P(blob(wobble([[-4, 272], [60, 264], [140, 267], [260, 264], [366, 270], [366, 306], [-4, 306]], 5, 1)), C.ground), "paperE")}</g>`,
    { note: "đất nâu sẫm ở chân mỗi làn (mặt đất y=120 và y=266)" }));
  const person = (hear) => {
    const body = g(R(-6, 4, 5, 14, mix(T.cham, T.than_tre, 0.3), 1.5) + R(1, 4, 5, 14, mix(T.cham, T.than_tre, 0.3), 1.5), "paperD") +
      g(P(`M-8.5 6 C-8.5 -4 -6 -9 0 -9 C6 -9 8.5 -4 8.5 6 Z`, T.do_son), "paperE");
    const head = g(Ci(0, -15.5, 6.8, C.skin), "paperE") + g(P(`M-7 -16 C-6 -24 6.5 -24 7 -16 C4 -19 -4 -19 -7 -16 Z`, T.muc_bong), "paperE");
    // quay mặt sang phải (về phía vách): hai tay khum quanh miệng, hoặc một tay đặt sau tai
    const arms = hear
      ? g(R(2, -9, 4.4, 10, C.skin, 2, ` transform="rotate(-20 4 -9)"`) + R(-9, -3, 4.4, 9, C.skin, 2), "paperE") + g(Ci(-1, -15, 1.6, "#C08E5E"), "paperCut")
      // G3 (phiên chính 20/12): bạn VỖ TAY (hai bàn tay chạm nhau trước ngực), không khum tay gọi, không há miệng
      : g(R(-9, -3, 4.4, 9, C.skin, 2), "paperE") +
        g(R(2, -4.6, 9.5, 4.4, C.skin, 2, ` transform="rotate(8 2 -2.4)"`) + Ci(12.6, -1.6, 3.1, C.skin) + R(2, -8.6, 9.5, 4.4, C.skin, 2, ` transform="rotate(-8 2 -6.4)"`) + Ci(12.8, -6.4, 3.1, "#C9966A"), "paperE") +
        g(P(`M17.4 -10 L20 -13.6 L19.4 -8.6 Z`, T.vang_hoe) + P(`M18 -3.6 L21 -3.2 L18 -0.2 Z`, T.vang_hoe) + P(`M15.4 -14.4 L17.6 -17.4 L17.8 -12.8 Z`, T.vang_hoe), "paperCut");
    const mouth = hear ? "" : g(P(`M3.4 -12.6 q2.6 1.8 5.2 0 q-2.6 3 -5.2 0 Z`, T.do_son_deep), "paperCut");
    return body + arms + head + mouth;
  };
  L.push(layer("echo", "caller_call", person(false), { sprite: { w: 40, h: 52 }, note: "bạn nhìn sang phải, VỖ TAY (hai bàn tay chạm nhau trước ngực, vài mảnh vàng hoè quanh tay), miệng cười ngậm, không há miệng (G3); chân đứng ở y=+22 so với tâm sprite" }));
  L.push(layer("echo", "caller_hear", person(true), { sprite: { w: 40, h: 52 }, note: "cùng người, tay đặt sau tai, miệng ngậm: đang nghe" }));
  return L;
}
const callerY = (lane) => lane.ground - 22 + 4; // tâm sprite: chân chạm mặt đất
function echoSpec() {
  const { v, callerX: cx, nearX, farX, laneA: A, laneB: B } = EC;
  const sx = cx + 2, d1 = nearX - sx, d2 = farX - sx, tN = d1 / v, tF = d2 / v, f = r2;
  const RING = { w: 120, h: 120, thickness: 4 };
  return {
    scene: "echo", lesson: "am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui", after_group: "explore_cave",
    frame: { width: W, height: H },
    axis: { unit: "second", min: 0, max: 10, label: alt("Time after the call", "Thời gian sau tiếng gọi") },
    poster_t: 7.8,
    // thứ tự z: nền (có đồi xa) → vòng sóng → vách → đất → người; vòng nằm DƯỚI vách và đất nên phần lấn vào đá hay xuống đất bị che, không cần kẹp
    layers: [
      IMG("bg_lanes", ...FULL),
      PRIM("ring_out_a", "wave_ring", sx, A.mouth, RING.w, RING.h, { color: "vang_hoe", angle: 0, thickness: RING.thickness, radius: 0, opacity: 0.9 }),
      PRIM("ring_back_a", "wave_ring", nearX, A.mouth, RING.w, RING.h, { color: "giay", angle: 180, thickness: RING.thickness, radius: 0, opacity: 0 }),
      PRIM("ring_out_b", "wave_ring", sx, B.mouth, RING.w, RING.h, { color: "vang_hoe", angle: 0, thickness: RING.thickness, radius: 0, opacity: 0.9 }),
      PRIM("ring_back_b", "wave_ring", farX, B.mouth, RING.w, RING.h, { color: "giay", angle: 180, thickness: RING.thickness, radius: 0, opacity: 0 }),
      IMG("cliff_near", ...FULL), IMG("cliff_far", ...FULL), IMG("ground_lanes", ...FULL),
      IMG("caller_call_a", cx, callerY(A), 40, 52, { image: "caller_call" }), IMG("caller_hear_a", cx, callerY(A), 40, 52, { image: "caller_hear", opacity: 0 }),
      IMG("caller_call_b", cx, callerY(B), 40, 52, { image: "caller_call" }), IMG("caller_hear_b", cx, callerY(B), 40, 52, { image: "caller_hear", opacity: 0 }),
    ],
    tracks: [
      TRK("ring_out_a", "radius", [[0, 0], [tN, d1], [tN + 0.25, d1 + 0.25 * v]], "cung ±16° quanh hướng angle, hai dải cách 9 u; bán kính tăng 56 u mỗi giây ở mọi làn"),
      TRK("ring_out_a", "opacity", [[0, 0.9], [tN, 0.9], [tN + 0.25, 0]]),
      TRK("ring_back_a", "radius", [[0, 0], [tN, 0], [2 * tN, d1], [2 * tN + 0.25, d1 + 0.25 * v]], "tâm đặt đúng mặt vách (196, 90): vọng đi ngược về người gọi"),
      TRK("ring_back_a", "opacity", [[0, 0], [tN, 0], [tN + 0.15, 0.8], [2 * tN, 0.6], [2 * tN + 0.25, 0]], "vọng nhạt hơn tiếng gọi (giống hệt, chỉ nhỏ hơn)"),
      TRK("ring_out_b", "radius", [[0, 0], [tF, d2], [tF + 0.25, d2 + 0.25 * v]]),
      TRK("ring_out_b", "opacity", [[0, 0.9], [tF, 0.9], [tF + 0.25, 0]]),
      TRK("ring_back_b", "radius", [[0, 0], [tF, 0], [2 * tF, d2]]),
      TRK("ring_back_b", "opacity", [[0, 0], [tF, 0], [tF + 0.15, 0.6], [2 * tF, 0.45]], "vọng xa nhạt hơn vọng gần"),
      TRK("caller_call_a", "opacity", [[0, 1], [2 * tN - 0.25, 1], [2 * tN, 0]]), TRK("caller_hear_a", "opacity", [[0, 0], [2 * tN - 0.25, 0], [2 * tN, 1]]),
      TRK("caller_call_b", "opacity", [[0, 1], [2 * tF - 0.25, 1], [2 * tF, 0]]), TRK("caller_hear_b", "opacity", [[0, 0], [2 * tF - 0.25, 0], [2 * tF, 1]]),
    ],
    cues: [
      { key: "call", t: 0, state: "Hai người cùng gọi một lúc: hai vòng vàng hoè rời miệng; làn trên vách gần, làn dưới vách xa" },
      { key: "near_hit", t: f(tN), state: "Vòng vàng hoè làn trên chạm vách gần; làn dưới còn đang đi" },
      { key: "near_back", t: f(2 * tN), state: "Vọng (vòng kem) làn trên về tới người gọi, người đưa tay lên tai; làn dưới: vòng vàng hoè vừa chạm vách xa, chưa có vọng" },
      { key: "far_wait", t: 7.8, state: "Làn trên đã yên; làn dưới: vòng kem đang đi về, còn giữa đường" },
      { key: "far_back", t: 10, state: "Vọng làn dưới về tới người gọi: vách xa thì vọng về muộn" },
    ],
    static_frame: { t: 7.8, why: "một khung thấy cả hai làn: trên đã có vọng, dưới còn đang đợi" },
  };
}

// =========================================================================================================
// 3. SÉT  (thoi-tiet-va-thien-tai/02, ý chính 2 và 3)
// t = nhịp 0–11. Không sấm, không chớp trước sấm sau, không đếm giây, không số.
// =========================================================================================================
const ST = { poleX: 252, poleTop: 170, hutX: 96, hutTop: 211, bushX: 170, bushTop: 236, ground: 252, cloudBase: 124 };
function stormLayers() {
  const L = [];
  L.push(layer("storm", "bg_storm", g(R(6, 8, 348, 284, C.stormSky, 6), "paperD"), { note: "tờ trời giông xám chàm" }));
  // mây: lớp sau sáng hơn (đỉnh phẳng như cái đe), lớp giữa, đáy tối
  const back = blob(wobble([[70, 120], [62, 84], [92, 50], [136, 38], [158, 22], [210, 18], [248, 30], [262, 52], [300, 62], [310, 92], [296, 122]], 21, 1.5));
  const mid = blob(wobble([[92, 122], [88, 92], [116, 72], [150, 64], [176, 48], [214, 50], [236, 66], [270, 78], [282, 104], [270, 126]], 22, 1.5));
  const baseB = `M84 ${ST.cloudBase - 14} Q120 ${ST.cloudBase - 24} 160 ${ST.cloudBase - 14} T240 ${ST.cloudBase - 14} T292 ${ST.cloudBase - 12} L286 ${ST.cloudBase} Q250 ${ST.cloudBase + 5} 220 ${ST.cloudBase - 2} Q180 ${ST.cloudBase + 6} 150 ${ST.cloudBase - 1} Q112 ${ST.cloudBase + 6} 90 ${ST.cloudBase} Z`;
  L.push(layer("storm", "cloud", g(P(back, C.cloudLight), "paperD") + g(P(mid, C.cloudMid), "paperD") + g(P(baseB, C.cloudDark), "paperD"),
    { note: "đám mây giông cao, đỉnh xoè phẳng, chân tối; ba tờ giấy chồng; đáy mây y≈124" }));
  const bits = (seed, n) => { const r = rng(seed); let s = ""; for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 56, y = (r() - 0.5) * 40, a = r() * 360, k = 3 + r() * 2.6; s += P(`M0 ${-k} L${k * 0.8} 0 L0 ${k} L${-k * 0.8} 0 Z`, T.giay, ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(a)})"`); } return g(s, "paperD"); };
  L.push(layer("storm", "ice_a", bits(31, 8), { sprite: { w: 72, h: 56 }, note: "tám mẩu hạt băng nhỏ (hình thoi giấy sáng), nhóm trái; đi lên xuống ngược pha với ice_b" }));
  L.push(layer("storm", "ice_b", bits(47, 8), { sprite: { w: 72, h: 56 }, note: "tám mẩu hạt băng, nhóm phải" }));
  L.push(layer("storm", "ground_field",
    `<defs><clipPath id="cf"><rect x="6" y="8" width="348" height="284" rx="6"/></clipPath></defs><g clip-path="url(#cf)">` +
    g(P(blob(wobble([[-10, 244], [90, 236], [200, 242], [300, 234], [370, 240], [370, 300], [-10, 300]], 9, 1)), C.fieldLow), "paperD") +
    g(P(blob(wobble([[-10, 262], [110, 254], [230, 260], [370, 252], [370, 300], [-10, 300]], 10, 1)), C.field), "paperD") + `</g>`,
    { note: "bãi đất trống thấp, hai dải; mặt đất y≈252" }));
  L.push(layer("storm", "hut_low",
    g(R(-14, -12, 28, 24, T.giay_lom_deep, 1), "paperD") + g(P(`M-18 -11 L0 -27 L18 -11 Z`, T.do_son_deep), "paperD") + g(R(-3, -2, 7, 14, mix(T.nau_dat, T.than_tre, 0.4), 1), "paperCut"),
    { sprite: { w: 44, h: 48 }, note: "nhà nhỏ thấp, đỉnh y≈214 khi tâm sprite đặt tại (96,238)" }));
  L.push(layer("storm", "bush_low", g(Ci(-8, 4, 8, T.la_tre) + Ci(6, 2, 10, mix(T.la_tre, T.gi_dong, 0.4)) + Ci(0, 8, 8, mix(T.la_tre, T.than_tre, 0.25)), "paperD"), { sprite: { w: 40, h: 28 }, note: "bụi cây thấp, đỉnh y≈236 khi tâm sprite đặt tại (170,246)" }));
  L.push(layer("storm", "pole_tall",
    g(R(-3.6, -41, 7.2, 82, T.giay_lom_deep, 1.2), "paperD") + g(R(-12, -30, 24, 3.4, T.giay_lom_deep, 1) + R(-9, -19, 18, 3, T.giay_lom_deep, 1), "paperD") + g(Ci(0, -42, 3.4, T.vang_hoe_deep), "paperD") + g(R(-7, 38, 14, 4, C.rockDark, 1), "paperD"),
    { sprite: { w: 36, h: 100 }, note: "cột cao giữa bãi trống (cột thép), đỉnh y≈170 khi tâm sprite đặt tại (252,211); không dây, không biển, không chữ" }));
  const zig = [[236, ST.cloudBase - 2], [246, 140], [237, 145], [250, 158], [244, 160], [252, ST.poleTop - 1]];
  const bolt = (w) => {
    const L1 = [], R1 = [];
    zig.forEach(([x, y], i) => { const ww = w * (1 - (i / (zig.length - 1)) * 0.8); L1.push([x - ww, y]); R1.push([x + ww, y]); });
    return poly([...L1, [zig[zig.length - 1][0], zig[zig.length - 1][1] + 2], ...R1.reverse()]);
  };
  L.push(layer("storm", "bolt_halo", g(P(bolt(7), T.vang_hoe_light, ` opacity="0.6"`), "paperCut"), { note: "quầng giấy vàng hoè nhạt rộng hơn tia (không toả sáng cả màn, không gradient)" }));
  L.push(layer("storm", "bolt", g(P(bolt(3), "#FFF3C4"), "paperD") + g(P(bolt(1.5), T.giay), "paperCut"), { note: "tia sét ngoằn ngoèo giấy vàng nhạt từ đáy mây tới đỉnh cột (252,169); không chạm nhà, bụi" }));
  return L;
}
const _unusedDots = (() => { const r = rng(77), pts = []; while (pts.length < 18) { const x = 104 + r() * 170, y = 84 + r() * 36; if (!pts.some(([a, b]) => Math.hypot(a - x, b - y) < 11)) pts.push([r2(x), r2(y)]); } return pts; })();
function stormSpec() {
  return {
    scene: "storm", lesson: "thoi-tiet-va-thien-tai/giong-sam-va-set", after_group: "explore_tall",
    frame: { width: W, height: H },
    axis: { unit: "stage", min: 0, max: 11, label: alt("Inside the storm cloud", "Trong đám mây giông") },
    poster_t: 0,
    layers: [
      IMG("bg_storm", ...FULL), IMG("cloud", ...FULL),
      IMG("ice_a", 150, 88, 72, 56, { opacity: 0 }), IMG("ice_b", 210, 82, 72, 56, { opacity: 0 }),
      PRIM("charge", "glow_dots", 190, 102, 180, 44, { color: "vang_hoe", dots: 18, dot_size: 6, fill: 0 }),
      IMG("ground_field", ...FULL),
      IMG("hut_low", ST.hutX, 238, 44, 48), IMG("bush_low", ST.bushX, 246, 40, 28), IMG("pole_tall", ST.poleX, 211, 36, 100),
      IMG("bolt_halo", ...FULL, { opacity: 0 }), IMG("bolt", ...FULL, { opacity: 0 }),
    ],
    tracks: [
      TRK("ice_a", "opacity", [[0, 0], [1, 1], [11, 1]]), TRK("ice_b", "opacity", [[0, 0], [1, 1], [11, 1]]),
      TRK("ice_a", "y", [[0, 88, "ease_in_out"], [1.5, 70, "ease_in_out"], [3, 100, "ease_in_out"], [4.5, 72, "ease_in_out"], [6, 86], [11, 86]], "nhóm trái: lên, xuống, lên, rồi gặp nhau ở y=86 tại t=6"),
      TRK("ice_b", "y", [[0, 82, "ease_in_out"], [1.5, 100, "ease_in_out"], [3, 70, "ease_in_out"], [4.5, 98, "ease_in_out"], [6, 86], [11, 86]], "nhóm phải ngược pha"),
      TRK("ice_a", "x", [[0, 150, "ease_in_out"], [6, 176], [11, 176]]), TRK("ice_b", "x", [[0, 210, "ease_in_out"], [6, 184], [11, 184]]),
      TRK("charge", "fill", [[0, 0], [4.5, 0], [6, 0.22], [9, 1], [11, 0.33]], "tỉ lệ số chấm sáng đang hiện (0..1 của 18 chấm); 11: đã xả bớt"),
      TRK("bolt_halo", "opacity", [[0, 0], [10.6, 0], [10.8, 1], [11, 1]]),
      TRK("bolt", "opacity", [[0, 0], [10.6, 0], [10.8, 1], [11, 1]], "tia hiện một lần trong 0,2 rồi GIỮ: không nháy, không loé cả màn"),
    ],
    cues: [
      { key: "cloud", t: 0, state: "Mây giông cao, đáy tối; chưa có hạt băng; bãi đất trống với nhà thấp, bụi thấp, một cột cao" },
      { key: "ice_toss", t: 3, state: "Hạt băng hiện trong mây, nhóm trái ở thấp, nhóm phải ở cao (đang bị gió tung lên xuống)" },
      { key: "bump", t: 6, state: "Hai nhóm hạt băng gặp nhau giữa mây (va vào nhau); vài chấm sáng đầu tiên xuất hiện" },
      { key: "charged", t: 9, state: "Mười tám chấm sáng dày trong mây; hạt băng đứng yên" },
      { key: "strike", t: 11, state: "Tia sét từ đáy mây xuống đỉnh cột cao; nhà thấp và bụi không bị đánh; chấm sáng còn ít (đã xả bớt)" },
    ],
    static_frame: { t: 11, why: "một khung đủ ý 'sét đánh vật cao nhất'" },
  };
}

// =========================================================================================================
const SCENES = { moon: { layers: moonLayers, spec: moonSpec }, echo: { layers: echoLayers, spec: echoSpec }, storm: { layers: stormLayers, spec: stormSpec } };

// ---- ghép lớp theo spec (đúng hợp đồng dev) để xem trước ----
const ease = (k, u) => (k === "ease_in_out" ? u * u * (3 - 2 * u) : k === "ease_in" ? u * u : k === "ease_out" ? 1 - (1 - u) * (1 - u) : k === "hold" ? 0 : u);
function sample(frames, t) { if (t <= frames[0].t) return frames[0].v; for (let i = 1; i < frames.length; i++) if (t <= frames[i].t) { const a = frames[i - 1], b = frames[i]; return a.v + (b.v - a.v) * ease(a.ease, (t - a.t) / (b.t - a.t)); } return frames[frames.length - 1].v; }
const TOK = { giay: T.giay, cham: T.cham, cham_deep: T.cham_deep, vang_hoe: T.vang_hoe, vang_hoe_light: T.vang_hoe_light };
function ringArcs(L, r, op) {
  if (r <= 0.5 || op <= 0.01) return "";
  const sp = (16 * Math.PI) / 180, dir = (L.angle * Math.PI) / 180, gap = 9, w = L.thickness;
  let s = "";
  for (let b = 0; b < 2; b++) {
    const rr = r - b * gap; if (rr < 3) continue;
    const o = (rad, a) => [L.x + rad * Math.cos(a), L.y - rad * Math.sin(a)];
    const [x0, y0] = o(rr + w / 2, dir + sp), [x1, y1] = o(rr + w / 2, dir - sp), [x2, y2] = o(rr - w / 2, dir - sp), [x3, y3] = o(rr - w / 2, dir + sp);
    s += P(`M${r2(x0)} ${r2(y0)} A${r2(rr + w / 2)} ${r2(rr + w / 2)} 0 0 1 ${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)} A${r2(rr - w / 2)} ${r2(rr - w / 2)} 0 0 0 ${r2(x3)} ${r2(y3)} Z`, TOK[L.color], ` opacity="${r2(op * (1 - b * 0.35))}"`);
  }
  return s;
}
function compose(spec, layers, t) {
  const byName = Object.fromEntries(layers.map((l) => [l.name, l]));
  let body = "";
  for (const L of spec.layers) {
    const val = (prop, d) => { const k = spec.tracks.find((q) => q.layer === L.key && q.prop === prop); return k ? sample(k.frames, t) : d; };
    const op = val("opacity", L.opacity ?? 1), x = val("x", L.x), y = val("y", L.y);
    if (L.shape === "lit_disc") { body += g(Ci(x, y, L.w / 2, TOK[L.dark_color]), "paperD"); const d = litDiscPath(x, y, L.w / 2, val("angle", L.angle ?? 0)); if (d) body += g(P(d, TOK[L.color]), "paperE"); continue; }
    if (L.shape === "wave_ring") { body += ringArcs({ ...L, x, y }, val("radius", L.radius ?? 0), op); continue; }
    if (L.shape === "glow_dots") { const n = Math.round(L.dots * val("fill", L.fill ?? 0)); const r = rng(77); let s = ""; const pts = []; while (pts.length < L.dots) { const px = L.x - L.w / 2 + r() * L.w, py = L.y - L.h / 2 + r() * L.h; if (!pts.some(([a, b]) => Math.hypot(a - px, b - py) < 11)) pts.push([px, py]); } pts.slice(0, n).forEach(([px, py]) => { s += Ci(px, py, L.dot_size / 2 * 1.9, T.vang_hoe, ' opacity="0.45"') + Ci(px, py, L.dot_size / 2, T.vang_hoe_light); }); body += s; continue; }
    if (op <= 0.001) continue;
    const lay = byName[L.image];
    body += lay.sprite ? `<g opacity="${r2(op)}" transform="translate(${r2(x)} ${r2(y)})">${lay.body}</g>` : `<g opacity="${r2(op)}">${lay.body}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">${defs}<rect width="${W}" height="${H}" fill="${T.diep}"/>${body}</svg>`;
}

const argOf = (f) => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
const previewDir = argOf("--preview"), rasterDir = argOf("--raster");
let sharp = null;
if (previewDir || rasterDir) sharp = createRequire(path.resolve("tools/content-cli/package.json"))("sharp");
if (previewDir) mkdirSync(previewDir, { recursive: true });
if (rasterDir) mkdirSync(rasterDir, { recursive: true });
for (const [name, S] of Object.entries(SCENES)) {
  const layers = S.layers(), spec = S.spec();
  mkdirSync(path.join(OUT, name, "svg"), { recursive: true });
  for (const l of layers) writeFileSync(path.join(OUT, name, "svg", `${l.name}.svg`), svgOf(l));
  spec.assets = layers.map((l) => ({ image: l.name, file: `svg/${l.name}.svg`, size_pt: l.sprite ? [l.sprite.w, l.sprite.h] : [W, H], note: l.note }));
  writeFileSync(path.join(OUT, name, "spec.json"), JSON.stringify(spec, null, 1) + "\n");
  if (sharp) for (const [i, c] of spec.cues.entries()) { const svg = compose(spec, layers, c.t); if (previewDir) { await sharp(Buffer.from(svg)).png().toFile(path.join(previewDir, `${name}-${i}.png`)); } }
  if (rasterDir) for (const l of layers) { const buf = await sharp(Buffer.from(svgOf(l))).webp({ quality: 88, alphaQuality: 90 }).toBuffer(); writeFileSync(path.join(rasterDir, `${name}.${l.name}.webp`), buf); }
  console.log(name, layers.length, "lớp,", spec.layers.length, "lớp trong spec,", spec.tracks.length, "track");
}
