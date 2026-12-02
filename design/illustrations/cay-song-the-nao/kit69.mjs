// SK-095 · Discoverer #11 Cây sống thế nào? — bộ mảnh giấy cắt cho bài 6–9 (designer 02/12, lượt 6).
// Bài 1–5 do designer khác làm (file riêng); kit này chỉ dùng cho bai6.mjs … bai9.mjs, xuất bằng render69.mjs.
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (filter paperE / paperFlat / paperCut của ../he-mat-troi-va-trong-luc/scene.mjs,
// nướng sẵn khi xuất JPEG). Màu: token style E + màu tự nhiên dịu (ghi bên cạnh).
import { C, T, defsLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, hedgeRow, sunSky } from "../he-mat-troi-va-trong-luc/scene.mjs";

export { C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, hedgeRow, sunSky };

/** Màu thêm cho chủ đề cây (mọi màu là token hoặc pha token với màu tự nhiên dịu). */
export const K = {
  sky: C.sky,
  skyPale: "#C4DCE4", // trời xa: sky pha giấy
  skyHot: "#E9D6A8", // trời nắng gắt sa mạc: vàng hoè pha giấy
  skyGrey: "#B9BEBD", // trời mưa: xám dịu
  cloud: T.giay,
  cloudShade: "#E2DCCD",
  cloudGrey: "#8F9796",
  cloudGreyDeep: "#737C7C",
  rain: "#5C7F99", // vệt mưa: chàm nhạt
  drop: T.gi_dong, // chấm nước gỉ đồng (quy ước hình mục 2)
  dropLight: "#7FA9A4",
  lawn: "#86A65C",
  lawnStripe: "#97B76A",
  lawnDeep: "#6E9048",
  leaf: "#5F8F3E",
  leafDeep: "#467232",
  leafLight: "#86AE57",
  vein: "#A9C97F",
  branch: "#6E4D31",
  branchDeep: "#523823",
  apple: "#B5452F", // đỏ son dịu
  appleDeep: "#8E3322",
  appleHi: "#D9785F",
  petal: T.giay,
  petalPink: "#EBC6BC",
  petalPinkDeep: "#D9A397",
  center: "#C9D58E", // nhuỵ xanh vàng nhạt
  centerDeep: "#A9B86A",
  stamen: "#EFE6CB",
  pollen: T.vang_hoe,
  yellowFlower: T.vang_hoe,
  yellowDeep: "#B97F16",
  nectar: "#E8B33A",
  bee: T.vang_hoe,
  beeDark: "#3A2E22",
  wing: "#F5F1E4",
  sand: "#E3C68C",
  sandLight: "#EED7A4",
  sandDeep: "#C9A865",
  sandCut: "#D6B77C", // lát cắt dưới cát
  sandCutDeep: "#BF9D62",
  crack: "#A47D52",
  sea: "#467FA3",
  seaDeep: T.cham,
  seaLight: "#6E9DBA",
  foam: "#EAF0EC",
  palmTrunk: "#9C7650",
  palmTrunkDeep: "#7F5E3C",
  palmLeaf: "#5E8C3C",
  palmLeafDeep: "#43692E",
  coconutGreen: "#7C9A3E",
  coconutBrown: "#8A5E36",
  coconutBrownDeep: "#6B4527",
  cactus: "#5E8A55",
  cactusDeep: "#456B42",
  cactusLight: "#7FA86F",
  cactusRibLight: "#93BA80",
  root: "#8E6B45", // rễ trong lát cắt cát: nâu gỗ (soil pha sand)
  rootWhite: "#F4EEDC",
  soil: C.soil,
  soilDeep: C.soilDeep,
  soilDark: "#654A30",
  soilTop: "#8C6A44",
  tuber: "#C9A46A",
  tuberDeep: "#A8834F",
  wall: "#E7D9BC",
  wallDeep: "#D6C6A4",
  frame: T.giay,
  frameShade: "#DCD2BC",
  sill: "#B98757",
  sillDeep: "#9C6C42",
  glass: "#DCEAEA",
  glassEdge: "#C3D7D8",
  water: "#9CC3CB",
  waterDeep: "#86B2BC",
  pot: "#B8643E", // đất nung: đỏ son pha nâu
  potDeep: "#96502F",
  potRim: "#C97A52",
};

/** Tài liệu SVG cỡ W×H; view = [vx, vy, vw, vh] tuỳ chọn (cắt hay phóng một vùng của cảnh). */
export function doc([W, H], body, { bg = C.diep, seed = 95, view = null } = {}) {
  const [vx, vy, vw, vh] = view || [0, 0, W, H];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${r2(vx)} ${r2(vy)} ${r2(vw)} ${r2(vh)}">${defsLight(seed)}<rect x="${r2(vx - 20)}" y="${r2(vy - 20)}" width="${r2(vw + 40)}" height="${r2(vh + 40)}" fill="${bg}"/>${body}</svg>`;
}

const rot = (deg, x, y) => ` transform="rotate(${r2(deg)} ${r2(x)} ${r2(y)})"`;

/** Đám mây: các vòng tròn nối nhau trên một đáy phẳng, hai lớp (bóng lệch xuống + mặt). */
export function cloud(cx, cy, s, { fill = K.cloud, shade = K.cloudShade } = {}) {
  const puffs = [[-0.62, 0.12, 0.42], [-0.25, -0.18, 0.55], [0.2, -0.28, 0.62], [0.62, 0.02, 0.45], [0, 0.14, 0.5]];
  const shape = (dx, dy, f) => puffs.map(([x, y, r]) => circ(cx + x * s + dx, cy + y * s + dy, r * s, f)).join("") + rect(cx - 0.98 * s + dx, cy + dy, 1.98 * s, 0.42 * s, f, ` rx="${r2(0.2 * s)}"`);
  return g(shape(s * 0.05, s * 0.1, shade), "paperFlat") + g(shape(0, 0, fill));
}

/** Lá hình hạt hạnh nhân dài len, rộng w, gốc ở (x, y), hướng ang (độ, 0 = sang phải). Gân là lá mảnh sáng màu bên trong. */
export function leaf(x, y, len, w, ang, { fill = K.leaf, vein = K.vein, veinOn = true } = {}) {
  const d = `M0 0 Q${r2(len * 0.3)} ${r2(-w)} ${r2(len)} 0 Q${r2(len * 0.3)} ${r2(w)} 0 0 Z`;
  const v = `M${r2(len * 0.05)} -${r2(w * 0.035)} L${r2(len * 0.86)} 0 L${r2(len * 0.05)} ${r2(w * 0.035)} Z`;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(ang)})"`;
  return `<g${tf}>${P(d, fill)}${veinOn ? P(v, vein, ' opacity="0.75"') : ""}</g>`;
}

/** Cành giấy thuôn: chuỗi điểm pts, bề rộng w0 ở gốc, w1 ở ngọn; tô đặc. */
export function limb(pts, w0, w1, fill = K.branch) {
  const n = pts.length;
  const left = [], right = [];
  for (let i = 0; i < n; i++) {
    const [x, y] = pts[i];
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(n - 1, i + 1)];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
    left.push([x + nx * w, y + ny * w]);
    right.push([x - nx * w, y - ny * w]);
  }
  return P(poly([...left, ...right.reverse()]), fill);
}

/** Con ong giấy nhìn nghiêng, đầu hướng phải; s = nửa chiều dài thân. */
let clipN = 0;
export function bee(x, y, s, ang = 0) {
  const id = `beeClip${++clipN}`;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(ang)})"`;
  const body = ell(0, 0, s, s * 0.62, K.bee);
  const stripes = [-0.42, 0.02].map((t) => rect(s * t, -s, s * 0.24, s * 2, K.beeDark)).join("");
  const clip = `<clipPath id="${id}"><ellipse cx="0" cy="0" rx="${r2(s)}" ry="${r2(s * 0.62)}"/></clipPath>`;
  const head = circ(s * 1.02, -s * 0.05, s * 0.4, K.beeDark);
  const sting = P(poly([[-s * 0.95, -s * 0.1], [-s * 1.35, 0], [-s * 0.95, s * 0.1]]), K.beeDark);
  const wings = ell(-s * 0.1, -s * 0.85, s * 0.42, s * 0.62, K.wing, ` opacity="0.92"${rot(-22, -s * 0.1, -s * 0.85)}`) + ell(s * 0.32, -s * 0.8, s * 0.34, s * 0.52, K.wing, ` opacity="0.85"${rot(18, s * 0.32, -s * 0.8)}`);
  return `<g${tf}>${g(sting + body + `<g clip-path="url(#${id})">${stripes}</g>${clip}` + head)}${g(wings, "paperFlat")}</g>`;
}

/** Hoa năm cánh nhìn thẳng (cánh elip xoay quanh tâm), lớp cánh sau sẫm hơn một chút. */
export function flower5(cx, cy, r, { petal = K.petal, back = K.petalPink, center = K.center, centerR = 0.26, turn = -90, n = 5, anthers = null, antherColor = K.stamen } = {}) {
  let b = "", f = "";
  for (let i = 0; i < n; i++) {
    const a = turn + (360 / n) * i;
    const [px, py] = at(cx, cy, r * 0.52, a);
    b += ell(px, py, r * 0.56, r * 0.42, back, rot(a, px, py));
    const [qx, qy] = at(cx, cy, r * 0.5, a + 3);
    f += ell(qx, qy, r * 0.5, r * 0.37, petal, rot(a, qx, qy));
  }
  let s = g(b) + g(f, "paperFlat") + g(circ(cx, cy, r * centerR, center), "paperFlat");
  if (anthers) {
    let a2 = "";
    for (let i = 0; i < anthers; i++) {
      const [ax, ay] = at(cx, cy, r * centerR * 1.15, (360 / anthers) * i + 10);
      a2 += circ(ax, ay, r * 0.055, antherColor);
    }
    s += g(a2, "paperCut");
  }
  return s;
}

/** Quả táo nhỏ treo: thân quả hai lớp, vệt sáng, cuống. */
function appleShape(x, y, r) {
  return `M${r2(x)} ${r2(y - r * 0.72)} C${r2(x + r * 0.5)} ${r2(y - r * 1.05)} ${r2(x + r * 1.12)} ${r2(y - r * 0.6)} ${r2(x + r * 0.98)} ${r2(y + r * 0.15)} C${r2(x + r * 0.86)} ${r2(y + r * 0.82)} ${r2(x + r * 0.3)} ${r2(y + r * 1.02)} ${r2(x)} ${r2(y + r * 0.86)} C${r2(x - r * 0.3)} ${r2(y + r * 1.02)} ${r2(x - r * 0.86)} ${r2(y + r * 0.82)} ${r2(x - r * 0.98)} ${r2(y + r * 0.15)} C${r2(x - r * 1.12)} ${r2(y - r * 0.6)} ${r2(x - r * 0.5)} ${r2(y - r * 1.05)} ${r2(x)} ${r2(y - r * 0.72)} Z`;
}
export function apple(x, y, r) {
  const stem = limb([[x, y - r * 0.68], [x + r * 0.08, y - r * 1.1], [x + r * 0.2, y - r * 1.4]], r * 0.14, r * 0.09, K.branchDeep);
  return g(stem + P(appleShape(x + r * 0.05, y + r * 0.04, r), K.appleDeep)) + g(P(appleShape(x - r * 0.03, y - r * 0.02, r * 0.92), K.apple), "paperFlat") + g(ell(x - r * 0.42, y - r * 0.2, r * 0.15, r * 0.28, K.appleHi, rot(20, x - r * 0.42, y - r * 0.2)), "paperCut");
}

/** Sóng biển: các dải giấy gợn sóng chồng nhau từ y0 xuống đáy; colors từ xa tới gần. */
export function seaBands(W, H, y0, colors, seed = 11, { amp = 10, gap = 46 } = {}) {
  let s = "";
  colors.forEach((c, i) => {
    const y = y0 + i * gap;
    const rand = rng(seed + i);
    let d = `M-20 ${r2(H + 20)} L-20 ${r2(y)}`;
    const step = 90 + i * 14;
    for (let x = -20; x < W + 20; x += step) {
      const a = amp * (0.7 + rand() * 0.6);
      d += ` Q${r2(x + step * 0.25)} ${r2(y - a)} ${r2(x + step * 0.5)} ${r2(y)} Q${r2(x + step * 0.75)} ${r2(y + a * 0.5)} ${r2(x + step)} ${r2(y)}`;
    }
    d += ` L${r2(W + 20)} ${r2(H + 20)} Z`;
    s += g(P(d, c), i === 0 ? "paperFlat" : "paperE");
  });
  return s;
}

/** Bọt sóng: vài dải giấy trắng mảnh trên mặt sóng. */
export function foam(pts, len = 60, h = 7) {
  return g(pts.map(([x, y]) => rect(x - len / 2, y - h / 2, len, h, K.foam, ` rx="${r2(h / 2)}" opacity="0.9"`)).join(""), "paperCut");
}

/** Quả dừa nhìn nghiêng (thuôn, có ba múi mờ); kind "green" | "brown". */
export function coconut(x, y, r, kind = "brown", ang = -12) {
  const base = kind === "green" ? K.coconutGreen : K.coconutBrown;
  const deep = kind === "green" ? mix(K.coconutGreen, K.leafDeep, 0.5) : K.coconutBrownDeep;
  const tf = rot(ang, x, y);
  return g(`<g${tf}>${ell(x, y, r * 1.18, r, deep)}</g>`) + g(`<g${tf}>${ell(x - r * 0.06, y - r * 0.06, r * 1.08, r * 0.9, base)}${ell(x - r * 0.35, y - r * 0.3, r * 0.4, r * 0.22, mix(base, T.giay, 0.25))}${circ(x + r * 0.95, y - r * 0.05, r * 0.14, deep)}</g>`, "paperFlat");
}

/** Cây dừa: thân cong (cánh giấy thuôn, có vạch đốt), tán lá rủ quanh ngọn. Gốc (x, y), ngọn (tx, ty). */
export function palm(x, y, tx, ty, { fruits = 3, seed = 5 } = {}) {
  const mx = (x + tx) / 2 + (ty - y) * -0.12, my = (y + ty) / 2;
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push([(1 - t) * (1 - t) * x + 2 * (1 - t) * t * mx + t * t * tx, (1 - t) * (1 - t) * y + 2 * (1 - t) * t * my + t * t * ty]);
  }
  let rings = "";
  for (let i = 1; i < 12; i++) {
    const [px, py] = pts[i];
    const w = 30 - i * 1.4;
    rings += ell(px, py, w * 0.55, 3, K.palmTrunkDeep, ' opacity="0.55"');
  }
  const trunk = g(limb(pts, 46, 26, K.palmTrunk)) + g(rings, "paperCut");
  const rand = rng(seed);
  let back = "", front = "";
  const frond = (ang, len, fill) => {
    // lá dừa: cánh cong thuôn, mép răng cưa thô
    const [ex, ey] = at(tx, ty, len, ang);
    const [cx1, cy1] = at(tx, ty, len * 0.55, ang - 14);
    const droop = 0.28 * len;
    const tipY = ey + droop;
    const nx = Math.cos(((ang + 90) * Math.PI) / 180), ny = Math.sin(((ang + 90) * Math.PI) / 180);
    const W2 = len * 0.11;
    let d = `M${r2(tx)} ${r2(ty)} Q${r2(cx1 + nx * W2)} ${r2(cy1 + ny * W2 - droop * 0.2)} ${r2(ex)} ${r2(tipY)}`;
    // mép dưới răng cưa
    const steps = 7;
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const bx = tx + (ex - tx) * t - nx * W2 * Math.sin(Math.PI * t) * 1.4;
      const by = ty + (tipY - ty) * t - ny * W2 * Math.sin(Math.PI * t) * 1.4 + droop * 0.35 * Math.sin(Math.PI * t);
      d += ` L${r2(bx + (i % 2 ? nx * 10 : 0))} ${r2(by + (i % 2 ? ny * 10 + 8 : 0))}`;
    }
    return P(d + " Z", fill);
  };
  const angs = [-170, -140, -105, -70, -35, -5, 20, 160, 190];
  angs.forEach((a, i) => {
    const len = 150 + rand() * 60;
    back += frond(a + 6, len * 1.02, K.palmLeafDeep);
    front += frond(a, len * 0.94, i % 2 ? K.palmLeaf : mix(K.palmLeaf, K.leafLight, 0.35));
  });
  let nuts = "";
  for (let i = 0; i < fruits; i++) nuts += coconut(tx - 24 + i * 22, ty + 22 + (i % 2) * 10, 17, "green", 80);
  return trunk + g(back) + nuts + g(front, "paperFlat");
}

/** Bãi cát nhìn ngang: dải cát mép trên gợn nhẹ từ y tới đáy, hai lớp. */
export function sandBank(x0, x1, y, H, seed = 3) {
  return g(P(tornBand(x0, x1, y, H + 20, 5, seed, 80), K.sand)) + g(P(tornBand(x0, x1, y + 34, H + 20, 4, seed + 1, 110), K.sandLight), "paperFlat");
}

/** Cửa sổ (khung giấy) trên tường, ô kính là trời. */
export function windowWall(W, H, sillY) {
  let s = rect(0, 0, W, H, K.wall);
  const wx = W * 0.1, ww = W * 0.8, wy = H * 0.06, wh = sillY - wy - 6;
  s += g(rect(wx - 18, wy - 18, ww + 36, wh + 30, K.frameShade), "paperFlat");
  s += g(rect(wx - 14, wy - 14, ww + 28, wh + 24, K.frame));
  s += g(rect(wx, wy, ww, wh - 4, K.skyPale), "paperCut");
  s += sunSky(wx + ww * 0.78, wy + wh * 0.26, Math.min(ww, wh) * 0.1, { rays: 12 });
  // song cửa giữa
  s += g(rect(wx + ww / 2 - 7, wy - 4, 14, wh, K.frame) + rect(wx - 4, wy + wh * 0.48, ww + 8, 12, K.frame), "paperFlat");
  // bậu cửa
  s += g(rect(-10, sillY, W + 20, H - sillY + 20, K.sillDeep));
  s += g(rect(-10, sillY - 4, W + 20, 34, K.sill), "paperFlat");
  return s;
}

/** Cốc thuỷ tinh trơn đứng ở (cx, baseY): thân trong mờ, mực nước, không nét. Trả { back, front, waterTop }. */
export function glassCup(cx, baseY, w, h, { water = 0.62 } = {}) {
  const x0 = cx - w / 2, top = baseY - h;
  const body = poly([[x0, top], [x0 + w, top], [x0 + w * 0.94, baseY], [x0 + w * 0.06, baseY]]);
  const wt = baseY - h * water;
  const wpath = poly([[x0 + w * 0.025 + 3, wt], [x0 + w * 0.975 - 3, wt], [x0 + w * 0.94 - 2, baseY - 4], [x0 + w * 0.06 + 2, baseY - 4]]);
  const back = g(P(body, K.glass, ' opacity="0.75"'), "paperFlat");
  const front = g(P(wpath, K.water, ' opacity="0.7"') + rect(x0 + w * 0.03 + 3, wt - 3, w * 0.94 - 6, 7, K.waterDeep, ' opacity="0.6"'), "paperCut") + g(rect(x0 + w * 0.12, top + h * 0.08, w * 0.07, h * 0.78, T.giay, ' opacity="0.7" rx="4"'), "paperCut");
  return { back, front, waterTop: wt };
}

/** Chậu đất nung trơn đứng ở (cx, baseY), có đất ở miệng. Trả { pot, soilY }. */
export function pot(cx, baseY, w, h) {
  const top = baseY - h, rimH = h * 0.18;
  const body = poly([[cx - w * 0.44, top + rimH], [cx + w * 0.44, top + rimH], [cx + w * 0.34, baseY], [cx - w * 0.34, baseY]]);
  const rim = rect(cx - w / 2, top, w, rimH, K.potRim, ' rx="5"');
  const soil = ell(cx, top + 4, w * 0.44, h * 0.06, K.soilDark);
  return { pot: g(P(body, K.pot)) + g(P(poly([[cx + w * 0.1, top + rimH], [cx + w * 0.44, top + rimH], [cx + w * 0.34, baseY], [cx + w * 0.06, baseY]]), K.potDeep, ' opacity="0.55"'), "paperCut") + g(soil + rim, "paperFlat"), soilY: top + 4 };
}

/** Đoạn thân giâm có vài lá: gốc (x, y0), ngọn (x, y1). */
export function cuttingStem(x, y0, y1, { leaves = 4, seed = 2, lean = 0.06 } = {}) {
  const pts = [[x, y0], [x + (y0 - y1) * lean * 0.5, (y0 + y1) / 2], [x + (y0 - y1) * lean, y1]];
  let lv = "";
  const rand = rng(seed);
  for (let i = 0; i < leaves; i++) {
    const t = 0.45 + (i / Math.max(1, leaves - 1)) * 0.55;
    const py = y0 + (y1 - y0) * t, px = x + (y0 - y1) * lean * t;
    const side = i % 2 ? 1 : -1;
    lv += leaf(px, py, 70 + rand() * 20, 40, side > 0 ? -30 - rand() * 10 : -150 + rand() * 10, { fill: i % 2 ? K.leaf : K.leafLight });
  }
  lv += leaf(x + (y0 - y1) * lean, y1 + 2, 56, 32, -84, { fill: K.leafLight });
  return g(limb(pts, 11, 7, K.leafDeep)) + g(lv);
}

/** Chùm rễ trắng mảnh mọc từ (x, y) xuống, dài len. */
export function whiteRoots(x, y, len, n = 7, seed = 4, color = K.rootWhite) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = 90 + (i - (n - 1) / 2) * (70 / n) + (rand() - 0.5) * 10;
    const L = len * (0.6 + rand() * 0.4);
    const [mx, my] = at(x, y, L * 0.5, a + (rand() - 0.5) * 20);
    const [ex, ey] = at(x, y, L, a);
    s += limb([[x, y], [mx, my], [ex, ey]], 7, 3, color);
  }
  return g(s, "paperFlat");
}

/** Khóm lá rậm (cây trong chậu hay khóm khoai tây): các lá toả từ gốc (x, y), cao h. */
export function bush(x, y, h, { seed = 6, n = 14, fill = K.leaf, deep = K.leafDeep, light = K.leafLight, flowers = 0 } = {}) {
  const rand = rng(seed);
  let back = "", front = "", stems = "", fl = "";
  for (let i = 0; i < n; i++) {
    const a = -160 + (140 * i) / (n - 1) + (rand() - 0.5) * 12;
    const L = h * (0.55 + rand() * 0.4);
    const [sx, sy] = at(x, y, L * 0.55, a);
    stems += limb([[x, y], [sx, sy]], 6, 4, deep);
    back += leaf(sx, sy, h * 0.34, h * 0.2, a + (rand() - 0.5) * 30, { fill: deep, veinOn: false });
    front += leaf(sx, sy, h * 0.3, h * 0.17, a + (rand() - 0.5) * 30, { fill: i % 3 === 0 ? light : fill });
  }
  for (let i = 0; i < flowers; i++) {
    const [fx, fy] = at(x, y, h * (0.85 + rand() * 0.1), -130 + i * (80 / Math.max(1, flowers - 1)));
    fl += flower5(fx, fy, h * 0.06, { petal: T.giay, back: K.petalPink, center: K.yellowFlower, centerR: 0.32 });
  }
  return g(stems + back) + g(front, "paperFlat") + fl;
}

/** Củ khoai tây: blob thuôn, vài mắt lõm (chấm sẫm). */
export function tuber(cx, cy, r, { seed = 1, ang = 0, opacity = 1, eyes = 3 } = {}) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < 9; i++) {
    const a = (360 / 9) * i;
    const rr = r * (0.88 + rand() * 0.18);
    pts.push(at(cx, cy, rr, a).map((v, k) => (k === 0 ? cx + (v - cx) * 1.3 : v)));
  }
  const op = opacity < 1 ? ` opacity="${opacity}"` : "";
  let e = "";
  for (let i = 0; i < eyes; i++) {
    const [ex, ey] = at(cx, cy, r * 0.55, 30 + i * 110 + rand() * 20);
    e += ell(ex, ey, r * 0.09, r * 0.06, K.tuberDeep);
  }
  return `<g${op}${rot(ang, cx, cy)}>${g(P(blob(pts), K.tuber))}${g(e, "paperCut")}</g>`;
}

/** Cây xương rồng cột (sa-gu-a-rô) gốc (x, baseY), cao h; fat 0..1 (gầy → mập): thân rộng hơn, nếp gấp nông và thưa. */
export function saguaro(x, baseY, h, { fat = 0.5, arms = true, waterDots = false, seed = 3 } = {}) {
  const w = h * (0.12 + fat * 0.08);
  const aw = w * 0.74;
  const col = (cx, by, top, ww) => {
    const r = ww / 2;
    return `M${r2(cx - r)} ${r2(by)} L${r2(cx - r)} ${r2(top + r)} A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx + r)} ${r2(top + r)} L${r2(cx + r)} ${r2(by)} Z`;
  };
  const top = baseY - h;
  const parts = [col(x, baseY, top, w)];
  const armCols = [];
  if (arms) {
    for (const [side, yE, up, out] of [[-1, baseY - h * 0.4, h * 0.32, h * 0.1], [1, baseY - h * 0.55, h * 0.26, h * 0.085]]) {
      const ax = x + side * (w / 2 + out);
      const r = aw / 2;
      // khuỷu tay: dải ngang từ thân ra, bo tròn góc dưới ngoài bằng một đĩa
      parts.push(side > 0 ? `M${r2(x)} ${r2(yE - r)} L${r2(ax)} ${r2(yE - r)} L${r2(ax)} ${r2(yE + r)} L${r2(x)} ${r2(yE + r)} Z` : `M${r2(ax)} ${r2(yE - r)} L${r2(x)} ${r2(yE - r)} L${r2(x)} ${r2(yE + r)} L${r2(ax)} ${r2(yE + r)} Z`);
      parts.push(`M${r2(ax - r)} ${r2(yE)} A${r2(r)} ${r2(r)} 0 0 0 ${r2(ax + r)} ${r2(yE)} Z`);
      parts.push(col(ax, yE, yE - up, aw));
      armCols.push([ax, yE, up]);
    }
  }
  const each = (fill, extra = "") => parts.map((d) => P(d, fill, extra)).join("");
  let s = g(each(K.cactusDeep, ` transform="translate(6 5)"`)) + g(each(K.cactus));
  // nếp gấp: gầy thì sâu, dày, khít; mập thì mảnh, thưa
  const ribs = fat < 0.5 ? 6 : 4;
  const ribW = w * (fat < 0.5 ? 0.09 : 0.04);
  let rib = "", ribL = "";
  for (let i = 1; i < ribs; i++) {
    const rx = x - w / 2 + (w * i) / ribs;
    rib += rect(rx - ribW / 2, top + w * 0.42, ribW, h - w * 0.46, K.cactusDeep, ` rx="${r2(ribW / 2)}"`);
    ribL += rect(rx + ribW / 2 + 1, top + w * 0.5, Math.max(3, w * 0.035), h - w * 0.6, K.cactusRibLight, ' opacity="0.75"');
  }
  for (const [ax, yE, up] of armCols) {
    for (const k of [-1, 1]) {
      const rx = ax + k * aw * 0.2, rw = aw * (fat < 0.5 ? 0.1 : 0.05);
      rib += rect(rx - rw / 2, yE - up + aw * 0.4, rw, up - aw * 0.3, K.cactusDeep, ` rx="${r2(rw / 2)}"`);
    }
  }
  s += g(rib, "paperCut") + g(ribL, "paperCut");
  if (waterDots) {
    const rand = rng(seed);
    let dots = "";
    for (let i = 0; i < 6; i++) dots += drop(x - w * 0.28 + rand() * w * 0.56, baseY - h * (0.12 + i * 0.1), w * 0.08);
    s += g(dots, "paperFlat");
  }
  return s;
}

/** Chấm nước gỉ đồng (giọt tròn, đỉnh nhọn nhẹ), r = bán kính. */
export function drop(x, y, r, fill = K.drop) {
  return P(`M${r2(x)} ${r2(y - r * 1.6)} Q${r2(x + r * 0.4)} ${r2(y - r * 0.9)} ${r2(x + r)} ${r2(y)} A${r2(r)} ${r2(r)} 0 1 1 ${r2(x - r)} ${r2(y)} Q${r2(x - r * 0.4)} ${r2(y - r * 0.9)} ${r2(x)} ${r2(y - r * 1.6)} Z`, fill);
}

/** Vệt mưa mảnh xiên (dải giấy chàm nhạt trong mờ) trong vùng [x0, x1] × [y0, y1]. */
export function rainStreaks(x0, x1, y0, y1, n = 40, seed = 9) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0 - 60);
    const L = 34 + rand() * 30;
    s += rect(x, y, 4, L, K.rain, ` rx="2" opacity="0.75"${rot(14, x, y)}`);
  }
  return g(s, "paperCut");
}

/** Vết nứt đất khô: các mảnh giấy tối hình chữ V hẹp trên mặt cát. */
export function cracks(x0, x1, y0, y1, n = 9, seed = 7) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    const L = 40 + rand() * 50, a = (rand() - 0.5) * 50;
    const [ex, ey] = at(x, y, L, a);
    const [mx, my] = at(x, y, L * 0.5, a + 18);
    s += P(poly([[x, y - 2], [mx, my - 3], [ex, ey], [mx, my + 3], [x, y + 2]]), K.crack);
  }
  return g(s, "paperCut");
}
