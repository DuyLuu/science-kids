// SK-101 · Scientist "Hệ Mặt Trời và trọng lực" bài 4 Vì sao có mùa? (designer 02/12): mảnh giấy cắt cho
// cảnh mặt đất (cánh đồng, chùm nắng, cây, bàn thí nghiệm). Cảnh vũ trụ dùng bộ mảnh chung của Discoverer #7
// (../he-mat-troi/kit.mjs, lib.mjs; ngoại lệ "Trái Đất nhìn từ vũ trụ", pm chốt 02/12 (d)).
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp giấy
// chồng và bóng giấy (filter paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG). "Đường" (lưới giấy kẻ ô,
// viền bút chì, vạch thước) là mảnh giấy mảnh tô đặc, không phải stroke.
import { T, r2, rng, at, blob, poly, mix } from "../he-mat-troi/lib.mjs";

/** Màu cảnh mặt đất: token style E + màu tự nhiên dịu (ghi nguồn bên cạnh). */
export const C = {
  diep: T.diep,
  giay: T.giay,
  lom: T.giay_lom,
  lomDeep: T.giay_lom_deep,
  ink: "#2A2622", // than_tre nhạt một chút
  sky: "#A9CBDC", // trời hè: chàm pha giấy
  skyHigh: "#93BCD2",
  skyWinter: "#BFCACC", // trời đông: xanh nhạt hơi xám
  skyRise: "#EFCF9F", // trời lúc mọc: vàng cam nhạt (vàng hoè pha giấy)
  grass: "#86A65C", // cỏ (SK-063 C.grass sáng hơn)
  grassTop: "#9DBA6E",
  grassDeep: "#5F8445",
  soil: "#A47D52",
  soilDeep: "#7F5E3C",
  hedge: "#557A3E",
  hedgeDeep: "#43663A",
  snow: "#F4F0E6",
  snowShade: "#DCD7CA",
  bark: "#6E4D31",
  barkDeep: "#523823",
  leaf: "#6F9A45",
  leafDeep: "#4F7A38",
  leafLight: "#8FB45E",
  sun: T.vang_hoe,
  sunMid: T.vang_hoe_light,
  sunCore: "#F7DD94",
  beam: "#F7E6A6", // chùm nắng: giấy vàng nhạt trong mờ
  beamOpacity: 0.62,
  patchHot: "#F0BE3E", // vệt nắng dồn: vàng hoè đậm
  patchPale: "#F6E7B4", // vệt nắng trải: vàng rất nhạt
  heat: "#E59A55",
  warmGround: "#D7A45C",
  frostGround: "#B9B28D", // cỏ úa nhạt
  wood: "#B98757",
  woodDeep: "#9C6C42",
  woodLight: "#C99A68",
  paper: "#FBF6EA",
  paperShade: "#E9E0CB",
  grid: "#B8C7D6", // dòng kẻ ô: chàm rất nhạt
  graphite: "#59544F",
  torch: T.gi_dong,
  torchDeep: "#2C5653",
  steel: "#B8C4C2",
  steelDeep: "#8E9D9B",
  ruler: "#E3C68C",
  rulerDeep: "#C9A865",
  flowerPink: "#DE8F7C",
  flowerWhite: T.giay,
  flowerYellow: T.vang_hoe,
  wall: "#E7D9BC",
  wallDark: "#7A6D5B",
  curtain: "#4F6283", // chàm dịu
  curtainDeep: "#3C4D6B",
};

/** Bộ lọc giấy cho nền sáng: bóng màu mực bóng (muc_bong), nhẹ hơn bộ lọc nền vũ trụ. */
export function defsLight(seed = 5, extra = "") {
  const disp = `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
  const sh = (dy, sd, op) => `<feDropShadow in="d" dx="0" dy="${dy}" stdDeviation="${sd}" flood-color="${T.muc_bong}" flood-opacity="${op}"/>`;
  return `<defs>
<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%">${disp}${sh(5, 4, 0.3)}</filter>
<filter id="paperLift" x="-10%" y="-10%" width="120%" height="140%">${disp}${sh(9, 8, 0.32)}</filter>
<filter id="paperFlat" x="-10%" y="-10%" width="120%" height="135%">${disp}${sh(3, 2.5, 0.24)}</filter>
<filter id="paperCut" x="-10%" y="-10%" width="120%" height="120%">${disp}</filter>
${extra}</defs>`;
}

export const svgOpen = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${r2(h)}">`;
export function docLight(w, h, body, { seed = 5, bg = C.diep } = {}) {
  return `${svgOpen(w, h)}${defsLight(seed)}<rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}
export const g = (inner, filter = "paperE", attrs = "") => `<g${filter ? ` filter="url(#${filter})"` : ""}${attrs}>${inner}</g>`;
export const P = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
export const circ = (cx, cy, r, fill, extra = "") => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${extra}/>`;
export const ell = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${fill}"${extra}/>`;
export const rect = (x, y, w, h, fill, extra = "") => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fill}"${extra}/>`;

/** Mép giấy xé nhẹ: dải ngang từ x0 tới x1 ở độ cao y, gợn theo seed; đóng xuống tới yBottom. */
export function tornBand(x0, x1, y, yBottom, amp, seed, step = 60) {
  const rand = rng(seed);
  const pts = [];
  for (let x = x0; x < x1 - step * 0.4; x += step) pts.push([x, y + (rand() - 0.5) * 2 * amp]);
  pts.push([x1, y + (rand() - 0.5) * 2 * amp]);
  let d = `M${r2(x0)} ${r2(yBottom)} L${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1], [x, yy] = pts[i];
    d += ` Q${r2(px + (x - px) / 2)} ${r2(py)} ${r2(x)} ${r2(yy)}`;
  }
  return d + ` L${r2(x1)} ${r2(yBottom)} Z`;
}

/** Hàng cây xa ở chân trời: chuỗi gò tròn (hai lớp). */
export function hedgeRow(x0, x1, y, h, seed, color = C.hedge, deep = C.hedgeDeep) {
  const rand = rng(seed);
  let back = "", front = "";
  for (let x = x0; x < x1 + h; x += h * (0.9 + rand() * 0.5)) {
    const r = h * (0.55 + rand() * 0.45);
    back += circ(x + h * 0.25, y - r * 0.35, r * 1.05, deep);
    front += circ(x, y - r * 0.25, r, color);
  }
  return g(back, "paperFlat") + g(front + rect(x0, y - 2, x1 - x0, h * 0.6, color), "paperFlat");
}

/**
 * Cánh đồng nhìn ngang (mặt cắt, như sơ đồ): trời, hàng cây xa, mặt đồng (dải mặt trên hơi chếch), đất phía trước.
 * G = mép trên mặt đồng; top = bề dày dải mặt trên. Trả về { back, ground } để chèn chùm nắng giữa hai lớp.
 */
export function field({ W, H, G, top = 46, sky = C.sky, grass = C.grassTop, grassFront = C.grass, soil = C.soil, soilDeep = C.soilDeep, hedge = true, seed = 7 }) {
  let back = rect(0, 0, W, H, sky);
  if (hedge) back += hedgeRow(-20, W + 20, G + 4, 34, seed);
  let ground = "";
  ground += g(P(tornBand(-10, W + 10, G, H + 10, 3, seed + 1, 80), grass), "paperFlat");
  ground += g(P(tornBand(-10, W + 10, G + top, H + 10, 4, seed + 2, 70), grassFront));
  ground += g(P(tornBand(-10, W + 10, G + top + 26, H + 10, 5, seed + 3, 90), soil));
  ground += g(P(tornBand(-10, W + 10, G + top + 26 + (H - G - top) * 0.45, H + 10, 6, seed + 4, 110), soilDeep), "paperFlat");
  return { back, ground };
}

/** Đĩa Mặt Trời trong trời sáng: ba lớp tròn + vòng tia tam giác (như sunDisc của kit #7, nhỏ hơn). */
export function sunSky(cx, cy, r, { rays = 12, rayLen = 0.42, gap = 0.12, half = false, pale = false } = {}) {
  const fill = pale ? mix(C.sun, C.giay, 0.55) : C.sun;
  const mid = pale ? mix(C.sunMid, C.giay, 0.55) : C.sunMid;
  const core = pale ? mix(C.sunCore, C.giay, 0.5) : C.sunCore;
  let ray = "";
  if (rays > 0) {
    for (let i = 0; i < rays; i++) {
      const d = (360 / rays) * i - 90;
      if (half && Math.sin((d * Math.PI) / 180) > 0.05) continue;
      const b0 = at(cx, cy, r * (1 + gap), d - 360 / rays / 4.2);
      const b1 = at(cx, cy, r * (1 + gap), d + 360 / rays / 4.2);
      const tip = at(cx, cy, r * (1 + gap + rayLen), d);
      ray += P(poly([b0, tip, b1]), fill);
    }
  }
  const disc = (rr, f, dx = 0, dy = 0) => (half ? P(`M${r2(cx - rr + dx)} ${r2(cy + dy)} A${r2(rr)} ${r2(rr)} 0 0 1 ${r2(cx + rr + dx)} ${r2(cy + dy)} Z`, f) : circ(cx + dx, cy + dy, rr, f));
  return (ray ? g(ray, "paperFlat") : "") + g(disc(r, fill)) + g(disc(r * 0.86, mid, -r * 0.03, half ? 0 : -r * 0.03), "paperFlat") + g(disc(r * 0.68, core, -r * 0.05, half ? 0 : -r * 0.05), "paperFlat");
}

/**
 * Chùm nắng song song: dải giấy vàng nhạt trong mờ bề rộng w, đi từ điểm S theo hướng tới điểm đích D (trên mặt
 * đồng y = gy). Đầu chùm bắt đầu cách S một khoảng start. Trả về { beam, x0, x1 } (x0, x1: hai mép vệt trên mặt đồng).
 */
export function beam({ S, D, w, gy, start = 0, color = C.beam, opacity = C.beamOpacity }) {
  const dx = D[0] - S[0], dy = D[1] - S[1];
  const L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L;
  const nx = -uy, ny = ux;
  const s0 = [S[0] + ux * start, S[1] + uy * start];
  const a = [s0[0] + (nx * w) / 2, s0[1] + (ny * w) / 2];
  const b = [s0[0] - (nx * w) / 2, s0[1] - (ny * w) / 2];
  const hit = (p) => {
    const t = (gy - p[1]) / uy;
    return [p[0] + ux * t, gy];
  };
  const ha = hit(a), hb = hit(b);
  return { beam: g(P(poly([a, b, hb, ha]), color, ` opacity="${opacity}"`), "paperCut"), x0: Math.min(ha[0], hb[0]), x1: Math.max(ha[0], hb[0]) };
}

/** Vệt nắng trên dải mặt đồng (mặt trên chếch): elip nằm, hai lớp (quầng nhạt + lõi). */
export function patch(x0, x1, cy, ry, color, opacity = 1, core = null) {
  const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
  let s = g(ell(cx, cy, rx, ry, color, opacity < 1 ? ` opacity="${opacity}"` : ""), "paperFlat");
  if (core) s += g(ell(cx, cy - ry * 0.05, rx * 0.72, ry * 0.62, core), "paperCut");
  return s;
}

/** Cây có tán lá (mùa hè): thân hình thang + vài cành, tán là các vòng tròn ba lớp màu lá. */
export function leafyTree(x, baseY, h, seed = 3, { leaf = C.leaf, deep = C.leafDeep, light = C.leafLight } = {}) {
  const rand = rng(seed);
  const tw = h * 0.085;
  const trunk = poly([[x - tw, baseY], [x + tw, baseY], [x + tw * 0.55, baseY - h * 0.62], [x - tw * 0.55, baseY - h * 0.62]]);
  const br1 = poly([[x - tw * 0.3, baseY - h * 0.45], [x - tw * 0.1, baseY - h * 0.5], [x - h * 0.2, baseY - h * 0.72], [x - h * 0.23, baseY - h * 0.69]]);
  const br2 = poly([[x + tw * 0.2, baseY - h * 0.5], [x + tw * 0.4, baseY - h * 0.46], [x + h * 0.22, baseY - h * 0.7], [x + h * 0.19, baseY - h * 0.73]]);
  const cy = baseY - h * 0.72, R = h * 0.36;
  let back = "", mid = "", front = "";
  const puffs = [[0, -0.15, 0.62], [-0.55, 0.1, 0.5], [0.55, 0.08, 0.52], [-0.28, -0.5, 0.48], [0.3, -0.48, 0.5], [0, 0.28, 0.5], [-0.75, -0.2, 0.36], [0.78, -0.22, 0.36]];
  for (const [px, py, pr] of puffs) {
    const j = (rand() - 0.5) * 0.08;
    back += circ(x + (px + j) * R + R * 0.06, cy + py * R + R * 0.08, pr * R * 1.02, deep);
    mid += circ(x + (px + j) * R, cy + py * R, pr * R * 0.95, leaf);
  }
  for (const [px, py, pr] of [[-0.3, -0.35, 0.3], [0.25, -0.55, 0.26], [0.45, -0.05, 0.24], [-0.55, 0.0, 0.22]]) front += circ(x + px * R, cy + py * R, pr * R, light);
  return g(P(trunk, C.bark) + P(br1, C.bark) + P(br2, C.bark)) + g(back) + g(mid, "paperFlat") + g(front, "paperFlat");
}

/** Cây trụi lá (mùa đông): thân + cành tách đôi hai cấp, tô đặc (không nét). */
export function bareTree(x, baseY, h, seed = 4) {
  const rand = rng(seed);
  let s = "";
  const limb = (x0, y0, len, ang, w0, depth) => {
    const [x1, y1] = at(x0, y0, len, ang);
    const nx = Math.cos(((ang + 90) * Math.PI) / 180), ny = Math.sin(((ang + 90) * Math.PI) / 180);
    const w1 = w0 * 0.58;
    s += P(poly([[x0 + nx * w0, y0 + ny * w0], [x0 - nx * w0, y0 - ny * w0], [x1 - nx * w1, y1 - ny * w1], [x1 + nx * w1, y1 + ny * w1]]), C.bark);
    if (depth > 0) {
      const spread = 24 + rand() * 12;
      limb(x1, y1, len * (0.62 + rand() * 0.1), ang - spread, w1, depth - 1);
      limb(x1, y1, len * (0.6 + rand() * 0.1), ang + spread, w1, depth - 1);
      if (depth >= 2) limb(x1, y1, len * 0.5, ang + (rand() - 0.5) * 10, w1 * 0.8, depth - 2);
    }
  };
  limb(x, baseY + 4, h * 0.42, -90, h * 0.075, 3);
  return g(s);
}

/** Giấy kẻ ô nhìn thẳng từ trên xuống: tờ giấy (xoay nhẹ) + lưới dải mảnh. Trả về { sheet, toSheet } để đặt vật lên giấy. */
export function gridPaper({ x, y, w, h, rot = -2.5, cell = 40, shadeLayer = true }) {
  const cx = x + w / 2, cy = y + h / 2;
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"`;
  let lines = "";
  for (let gx = x + cell; gx < x + w - 2; gx += cell) lines += rect(gx - 1.2, y + 6, 2.4, h - 12, C.grid);
  for (let gy = y + cell; gy < y + h - 2; gy += cell) lines += rect(x + 6, gy - 1.2, w - 12, 2.4, C.grid);
  let s = "";
  if (shadeLayer) s += g(`<g${tf}>${rect(x + 4, y + 6, w, h, C.paperShade)}</g>`, "paperFlat");
  s += g(`<g${tf}>${rect(x, y, w, h, C.paper)}</g>`);
  s += g(`<g${tf}>${lines}</g>`, "paperCut");
  return { sheet: s, tf };
}

/** Mặt bàn gỗ nhìn từ trên: nền gỗ + ván dọc (dải đặc, không nét). */
export function woodTop(W, H, { base = C.wood, deep = C.woodDeep, light = C.woodLight, plank = 170, seed = 9 } = {}) {
  const rand = rng(seed);
  let s = rect(0, 0, W, H, base);
  let seams = "", grain = "";
  for (let x = plank; x < W; x += plank) seams += rect(x - 2, 0, 4, H, deep);
  for (let i = 0; i < 16; i++) {
    const gx = rand() * W, gy = rand() * H, len = 80 + rand() * 160;
    grain += rect(gx, gy, 5, len, i % 2 ? light : mix(base, deep, 0.4), ` rx="2.5"`);
  }
  return s + g(seams + grain, "paperCut");
}

/** Vòng viền bút chì (hình vành elip tô đặc, như nét chì vẽ trên giấy). */
export function pencilRing(cx, cy, rx, ry, t = 4.5, color = C.graphite, opacity = 1) {
  const e = (a, b) => `M${r2(cx - a)} ${r2(cy)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(cx + a)} ${r2(cy)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(cx - a)} ${r2(cy)} Z`;
  return P(`${e(rx + t / 2, ry + t / 2)} ${e(rx - t / 2, ry - t / 2)}`, color, ` fill-rule="evenodd"${opacity < 1 ? ` opacity="${opacity}"` : ""}`);
}

/** Đèn pin (nhìn ngang): thân trụ gỉ đồng, khâu thép, đầu loe. Vẽ quanh gốc (0,0), đầu đèn hướng +y; xoay bằng rot. */
export function torch(x, y, size, rot = 0) {
  const L = size, wB = size * 0.2, wH = size * 0.3;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  const body = poly([[-wB / 2, -L], [wB / 2, -L], [wB / 2, -L * 0.28], [-wB / 2, -L * 0.28]]);
  const cap = `M${r2(-wB / 2)} ${r2(-L)} L${r2(wB / 2)} ${r2(-L)} L${r2(wB / 2)} ${r2(-L - size * 0.04)} Q0 ${r2(-L - size * 0.09)} ${r2(-wB / 2)} ${r2(-L - size * 0.04)} Z`;
  const head = poly([[-wB / 2, -L * 0.3], [wB / 2, -L * 0.3], [wH / 2, 0], [-wH / 2, 0]]);
  const ring = poly([[-wH / 2 - 2, -size * 0.035], [wH / 2 + 2, -size * 0.035], [wH / 2 + 2, size * 0.02], [-wH / 2 - 2, size * 0.02]]);
  const btn = poly([[wB / 2 - 1, -L * 0.7], [wB / 2 + size * 0.03, -L * 0.7], [wB / 2 + size * 0.03, -L * 0.6], [wB / 2 - 1, -L * 0.6]]);
  const grip = [0.82, 0.74, 0.66].map((t) => rect(-wB / 2, -L * t, wB, size * 0.02, C.torchDeep)).join("");
  return g(`<g${tf}>${P(cap, C.torchDeep)}${P(body, C.torch)}${P(btn, C.torchDeep)}</g>`) + g(`<g${tf}>${grip}</g>`, "paperCut") + g(`<g${tf}>${P(head, C.steel)}${P(ring, C.steelDeep)}</g>`, "paperFlat");
}

/** Thước kẻ: dải gỗ sáng có vạch (dải đặc ngắn), không số. Vẽ ngang từ (x, y) dài len; rot xoay quanh (x, y). */
export function ruler(x, y, len, wid, rot = 0, ticks = 30) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  let t = "";
  for (let i = 1; i < ticks; i++) {
    const tx = (len / ticks) * i;
    const th = i % 5 === 0 ? wid * 0.42 : wid * 0.24;
    t += rect(tx - 1.3, 0, 2.6, th, C.rulerDeep);
  }
  return g(`<g${tf}>${rect(0, 0, len, wid, C.ruler, ' rx="3"')}</g>`) + g(`<g${tf}>${t}</g>`, "paperCut");
}

/** Bút chì: thân lục giác vàng hoè (hai dải), đầu gỗ, ruột chì, tẩy hồng, khâu thép. Nằm ngang, rot xoay quanh (x, y). */
export function pencil(x, y, len, wid, rot = 0) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  const body = rect(wid * 1.6, 0, len - wid * 3.2, wid, C.sun);
  const stripe = rect(wid * 1.6, wid * 0.36, len - wid * 3.2, wid * 0.28, C.sunMid);
  const ferrule = rect(wid * 0.9, -1, wid * 0.75, wid + 2, C.steel);
  const eraser = rect(0, 0, wid * 0.95, wid, C.flowerPink, ' rx="4"');
  const cone = poly([[len - wid * 1.6, 0], [len - wid * 1.6, wid], [len, wid / 2]]);
  const lead = poly([[len - wid * 0.55, wid * 0.32], [len - wid * 0.55, wid * 0.68], [len, wid / 2]]);
  return g(`<g${tf}>${body}${eraser}${P(cone, "#E8C99A")}</g>`) + g(`<g${tf}>${stripe}${ferrule}${P(lead, C.graphite)}</g>`, "paperFlat");
}

export { T, r2, rng, at, blob, poly, mix };
