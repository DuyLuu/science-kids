// SK-096 · Discoverer #12 Ánh sáng, bóng và cầu vồng — bộ mảnh giấy cắt cho bài 5–8 (designer 03/12, lượt 6).
// Bài 1–4 do designer khác làm (file riêng); kit này chỉ dùng cho bai5.mjs … bai8.mjs, xuất bằng render58.mjs.
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (filter paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG).
// Quy ước của chủ đề (_topic.md mục hình): đường đi của ánh sáng là dải giấy mảnh vàng hoe, thẳng, không đầu mũi tên.
// Bóng là mảnh giấy sẫm nằm trên mặt đất hay vách, luôn ngả ngược phía nguồn sáng.
import { K, C, T, doc, g, P, circ, ell, rect, r2, rng, at, poly, mix, tornBand, hedgeRow, sunSky, cloud, leaf, limb } from "../cay-song-the-nao/kit69.mjs";
import { field, leafyTree, torch } from "../he-mat-troi-va-trong-luc/scene.mjs";

export { K, C, T, doc, g, P, circ, ell, rect, r2, rng, at, poly, mix, tornBand, hedgeRow, sunSky, cloud, leaf, limb, field, leafyTree, torch };

/** Màu thêm (token hoặc token pha màu tự nhiên dịu). */
export const L = {
  beam: "#F7E6A6", // dải sáng: vàng hoe pha giấy (như C.beam)
  beamCore: "#FBF1C8",
  white: T.giay,
  // hang đá
  cave: "#3B332B", // than tre pha nâu đất
  caveDeep: "#2A241F",
  caveMid: "#51463A",
  wallLit: "#D9C9A4", // vách hang được rọi: giấy lõm ấm
  wallLitDeep: "#C4B28A",
  rock: "#8A7A66",
  rockDeep: "#6B5D4D",
  rockLight: "#A3937D",
  shadowWall: "#5E5141", // bóng in trên vách sáng
  // bướm đêm
  moth: "#9B7A55",
  mothDeep: "#735737",
  mothLight: "#BFA27A",
  // ếch
  frog: "#6F9A45",
  frogDeep: "#4F7A38",
  frogBelly: "#C9D58E",
  // đồng cỏ và bóng
  grassTop: "#9DBA6E",
  grass: "#86A65C",
  shadowGrass: "#4E6E3A", // bóng trên cỏ: lá sẫm
  shadowGrassSoft: "#5F7F45",
  // trời theo giờ
  skyDay: "#A9CBDC",
  skyNoon: "#93BCD2",
  skyDawn: "#EFC9B8", // hồng sớm: đỏ son pha giấy
  skyDusk: "#EBB27A", // cam chiều: vàng hoè pha đỏ son pha giấy
  skyNight: "#3A3556", // tím đêm: chàm pha đỏ son, sẫm
  skyNightDeep: "#2C2843",
  star: "#F6EBC4",
  grassNight: "#3E4A3A",
  grassNightDeep: "#323C30",
  treeNight: "#2F4030",
  treeNightDeep: "#263526",
  barkNight: "#3C3127",
  // hồ
  lake: "#7FA6BA",
  lakeDeep: "#6890A6",
  lakeLight: "#9CBFCF",
  ripple: "#B9D3DE",
  splash: "#EEF4F2",
  duckBody: "#8C6A4A",
  duckDeep: "#6B4F36",
  duckHead: "#3F6E4E", // đầu vịt trời: lục sẫm
  duckBill: T.vang_hoe,
  duckWing: "#A88A68",
  // mưa, giọt, cầu vồng
  rainSky: "#B9BEBD",
  rainCurtain: "#9AA3A6",
  rainStreak: "#C9D0D1",
  drop: "#D6E8EC",
  dropDeep: "#BCD6DD",
  rabbit: "#A0794F",
  rabbitDeep: "#7E5C3A",
  rabbitLight: "#CDB08A",
  hill: "#8FB063",
  hillDeep: "#6F9A45",
};

/** Sáu màu cầu vồng (đỏ ngoài → tím trong), dịu theo bảng giấy. */
export const SPECTRUM = ["#C4432F", "#DE7B33", "#E6BE3A", "#5E9A45", "#3F6FA8", "#71508F"];

const rot = (deg, x, y) => ` transform="rotate(${r2(deg)} ${r2(x)} ${r2(y)})"`;

/** Dải sáng thẳng (không đầu mũi tên) từ A tới B, rộng w0 ở A, w1 ở B. */
export function ray(A, B, w0, w1, { color = L.beam, opacity = 0.85, filter = "paperCut" } = {}) {
  const dx = B[0] - A[0], dy = B[1] - A[1], Lg = Math.hypot(dx, dy) || 1;
  const nx = -dy / Lg, ny = dx / Lg;
  const pts = [[A[0] + (nx * w0) / 2, A[1] + (ny * w0) / 2], [B[0] + (nx * w1) / 2, B[1] + (ny * w1) / 2], [B[0] - (nx * w1) / 2, B[1] - (ny * w1) / 2], [A[0] - (nx * w0) / 2, A[1] - (ny * w0) / 2]];
  return g(P(poly(pts), color, opacity < 1 ? ` opacity="${opacity}"` : ""), filter);
}

/* ---------- Bài 5: hang đá, đèn pin, bướm đêm ---------- */

/**
 * Cảnh hang: nền hang tối, vách sáng bên phải (x từ wallX), sàn đá, tảng đá bên trái có đèn pin nằm, đèn chiếu sang phải.
 * Trả về { back, front, torchHead: [x,y], wallX, beamTop, beamBot } (beam ở giữa back và front).
 */
export function cave(W, H, { wallX = W * 0.8, floorY = H * 0.8, rockX = W * 0.16, rockW = W * 0.26, torchSize = W * 0.2, headAt = 0.45, seed = 5 } = {}) {
  let back = rect(0, 0, W, H, L.cave);
  // vòm trần, mảnh đá sẫm rủ xuống
  const rand = rng(seed);
  let top = `M-20 -20 L${r2(W + 20)} -20 L${r2(W + 20)} ${r2(H * 0.08)}`;
  for (let x = W + 20; x > -20; x -= W / 9) top += ` Q${r2(x - W / 18)} ${r2(H * (0.1 + rand() * 0.08))} ${r2(x - W / 9)} ${r2(H * (0.05 + rand() * 0.05))}`;
  back += g(P(top + " Z", L.caveDeep), "paperFlat");
  // vách sáng bên phải (mép trái xé nhẹ)
  let wall = `M${r2(W + 20)} -20 L${r2(wallX + 10)} -20`;
  for (let y = 0; y <= H + 20; y += H / 7) wall += ` L${r2(wallX + (rand() - 0.5) * W * 0.025)} ${r2(y)}`;
  wall += ` L${r2(W + 20)} ${r2(H + 20)} Z`;
  back += g(P(wall, L.wallLitDeep)) + g(P(wall, L.wallLit, ` transform="translate(${r2(W * 0.012)} 0)"`), "paperFlat");
  // sàn đá
  let front = g(P(tornBand(-20, W + 20, floorY, H + 20, 8, seed + 3, 90), L.caveMid));
  front += g(P(tornBand(-20, W + 20, floorY + H * 0.08, H + 20, 6, seed + 4, 110), L.caveDeep), "paperFlat");
  // tảng đá
  const rw = rockW, rh = H * 0.22, ry = floorY + H * 0.02;
  const rockD = `M${r2(rockX - rw / 2)} ${r2(ry)} Q${r2(rockX - rw * 0.48)} ${r2(ry - rh * 0.8)} ${r2(rockX - rw * 0.15)} ${r2(ry - rh)} L${r2(rockX + rw * 0.25)} ${r2(ry - rh * 0.98)} Q${r2(rockX + rw * 0.52)} ${r2(ry - rh * 0.75)} ${r2(rockX + rw / 2)} ${r2(ry)} Z`;
  front += g(P(rockD, L.rockDeep)) + g(P(rockD, L.rock, ` transform="translate(-6 -5) scale(0.985)"`), "paperFlat");
  front += g(ell(rockX - rw * 0.12, ry - rh * 0.72, rw * 0.16, rh * 0.09, L.rockLight), "paperCut");
  const topY = ry - rh;
  const headX = rockX + torchSize * headAt;
  const headY = topY - torchSize * 0.14;
  return { back, front, torchHead: [headX, headY], torchSize, wallX, floorY, topY, rockX, rockW: rw };
}

/** Đèn pin nằm trên tảng đá, đầu đèn ở (hx, hy) chiếu sang phải. */
export function torchOnRock(hx, hy, size) {
  return torch(hx, hy, size, -90);
}

/** Chùm sáng từ đầu đèn pin tới vách: hình thang loe ra. */
export function torchBeam(hx, hy, size, wallX, { spread = 0.32 } = {}) {
  const half0 = size * 0.14, half1 = (wallX - hx) * spread;
  const pts = [[hx, hy - half0], [wallX + 30, hy - half1], [wallX + 30, hy + half1], [hx, hy + half0]];
  return g(P(poly(pts), L.beam, ` opacity="0.55"`), "paperCut") + g(P(poly([[hx, hy - half0 * 0.6], [wallX + 30, hy - half1 * 0.55], [wallX + 30, hy + half1 * 0.55], [hx, hy + half0 * 0.6]]), L.beamCore, ` opacity="0.5"`), "paperCut");
}

/** Hình bướm đêm (nhìn từ trên, cánh xoè), tâm (x,y), sải cánh s; trả về path các mảnh. */
function mothParts(x, y, s, ang = 0) {
  const fw = (side) => {
    const k = side;
    return `M${r2(x)} ${r2(y - s * 0.08)} Q${r2(x + k * s * 0.28)} ${r2(y - s * 0.42)} ${r2(x + k * s * 0.52)} ${r2(y - s * 0.3)} Q${r2(x + k * s * 0.58)} ${r2(y - s * 0.1)} ${r2(x + k * s * 0.4)} ${r2(y + s * 0.06)} Q${r2(x + k * s * 0.18)} ${r2(y + s * 0.06)} ${r2(x)} ${r2(y + s * 0.02)} Z`;
  };
  const hw = (side) => {
    const k = side;
    return `M${r2(x)} ${r2(y)} Q${r2(x + k * s * 0.32)} ${r2(y + s * 0.02)} ${r2(x + k * s * 0.34)} ${r2(y + s * 0.2)} Q${r2(x + k * s * 0.24)} ${r2(y + s * 0.34)} ${r2(x + k * s * 0.06)} ${r2(y + s * 0.24)} Z`;
  };
  return { fw: fw(-1) + fw(1), hw: hw(-1) + hw(1), body: [x, y + s * 0.04, s * 0.06, s * 0.24], ang };
}
export function moth(x, y, s, ang = 0) {
  const m = mothParts(x, y, s);
  const tf = rot(ang, x, y);
  const spots = [-1, 1].map((k) => ell(x + k * s * 0.3, y - s * 0.16, s * 0.07, s * 0.05, L.mothLight)).join("");
  const ant = [-1, 1].map((k) => P(poly([[x + k * s * 0.02, y - s * 0.2], [x + k * s * 0.16, y - s * 0.42], [x + k * s * 0.18, y - s * 0.41], [x + k * s * 0.035, y - s * 0.19]]), L.mothDeep)).join("");
  return `<g${tf}>${g(P(m.hw, L.mothDeep) + ant)}${g(P(m.fw, L.moth), "paperFlat")}${g(spots, "paperCut")}${g(ell(...m.body, L.mothDeep), "paperFlat")}</g>`;
}
/** Bóng bướm đêm in trên vách: cùng đường viền, một mảnh giấy sẫm. */
export function mothShadow(x, y, s, ang = 0) {
  const m = mothParts(x, y, s);
  return g(`<g${rot(ang, x, y)}>${P(m.fw + m.hw, L.shadowWall)}${ell(...m.body, L.shadowWall)}${[-1, 1].map((k) => P(poly([[x + k * s * 0.02, y - s * 0.2], [x + k * s * 0.16, y - s * 0.42], [x + k * s * 0.18, y - s * 0.41], [x + k * s * 0.035, y - s * 0.19]]), L.shadowWall)).join("")}</g>`, "paperCut");
}

/** Con ếch ngồi nhìn nghiêng, quay mặt sang phải (lưng về phía trái), chân ở (x, y), cao h. */
export function frog(x, y, h) {
  const s = h;
  const body = `M${r2(x - s * 0.55)} ${r2(y)} Q${r2(x - s * 0.62)} ${r2(y - s * 0.55)} ${r2(x - s * 0.1)} ${r2(y - s * 0.72)} Q${r2(x + s * 0.3)} ${r2(y - s * 0.82)} ${r2(x + s * 0.52)} ${r2(y - s * 0.6)} Q${r2(x + s * 0.66)} ${r2(y - s * 0.42)} ${r2(x + s * 0.48)} ${r2(y - s * 0.3)} Q${r2(x + s * 0.3)} ${r2(y - s * 0.1)} ${r2(x + s * 0.2)} ${r2(y)} Z`;
  const thigh = ell(x - s * 0.3, y - s * 0.2, s * 0.32, s * 0.2, L.frogDeep, rot(-15, x - s * 0.3, y - s * 0.2));
  const foot = ell(x - s * 0.15, y - s * 0.03, s * 0.3, s * 0.06, L.frogDeep);
  const arm = P(poly([[x + s * 0.28, y - s * 0.32], [x + s * 0.38, y - s * 0.3], [x + s * 0.36, y], [x + s * 0.26, y]]), L.frogDeep);
  const belly = ell(x + s * 0.3, y - s * 0.35, s * 0.18, s * 0.14, L.frogBelly);
  const eye = circ(x + s * 0.38, y - s * 0.74, s * 0.11, L.frog) + circ(x + s * 0.4, y - s * 0.76, s * 0.06, T.than_tre);
  return g(thigh + foot) + g(P(body, L.frog) + arm, "paperFlat") + g(belly, "paperCut") + g(eye, "paperFlat");
}

/* ---------- Đồng cỏ, cây, bóng (bài 5 q4, bài 6) ---------- */

/** Mặt đồng phẳng nhìn ngang hơi chếch: trời, hàng cây xa, dải cỏ mặt trên dày top (để bóng nằm lên). */
export function meadow(W, H, { G = H * 0.6, top = H * 0.24, sky = L.skyDay, grassTop = L.grassTop, grass = L.grass, hedge = true, hedgeColor = C.hedge, hedgeDeep = C.hedgeDeep, seed = 7 } = {}) {
  let back = rect(0, 0, W, H, sky);
  if (hedge) back += hedgeRow(-20, W + 20, G + 4, Math.min(W, H) * 0.05, seed, hedgeColor, hedgeDeep);
  let ground = g(P(tornBand(-10, W + 10, G, H + 10, 3, seed + 1, 80), grassTop), "paperFlat");
  ground += g(P(tornBand(-10, W + 10, G + top, H + 10, 4, seed + 2, 70), grass));
  return { back, ground, G, top };
}

/**
 * Bóng cây trên mặt cỏ: gốc ở (x, y); dài len theo hướng dir (+1 phải, -1 trái); tán ở đầu bóng.
 * len = 0 → vệt tròn nhỏ ngay dưới gốc.
 */
export function treeShadow(x, y, len, dir, { trunkW = 14, crown = 60, color = L.shadowGrass } = {}) {
  if (len <= crown * 0.4) {
    const r = Math.max(crown * 0.75, len);
    return g(ell(x, y + 4, r, r * 0.22, color, ` opacity="0.9"`), "paperCut");
  }
  const ex = x + dir * len, ey = y + len * 0.05;
  const tw = trunkW;
  const strip = poly([[x - dir * tw * 0.3, y - tw * 0.45], [ex - dir * crown * 0.7, ey - tw * 0.4], [ex - dir * crown * 0.7, ey + tw * 0.55], [x - dir * tw * 0.3, y + tw * 0.6]]);
  const k = Math.min(1, 0.6 + len / 700);
  const cr = ell(ex - dir * crown * 0.1, ey, crown * 1.15 * k, crown * 0.36, color);
  return g(P(strip, color) + cr, "paperCut");
}

/** Cây đứng một mình (dùng leafyTree của scene). */
export function tree(x, baseY, h, seed = 3, night = false) {
  if (!night) return leafyTree(x, baseY, h, seed, { leaf: "#6F9A45", deep: "#4F7A38", light: "#8FB45E" });
  return leafyTree(x, baseY, h, seed, { leaf: L.treeNight, deep: L.treeNightDeep, light: "#3A4F3A" }).replace(/#6E4D31/g, L.barkNight);
}

/** Mặt Trời giấy cắt nhỏ gọn (dùng sunSky). */
export function sun(x, y, r, opts = {}) {
  return sunSky(x, y, r, { rays: 12, ...opts });
}

/** Sao bốn cánh nhỏ. */
export function star(x, y, r, fill = L.star) {
  return P(poly([[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]]), fill);
}

/* ---------- Hồ, vịt (bài 7) ---------- */

/** Vịt trời nổi nhìn nghiêng, quay phải; (x, y) = mặt nước giữa thân; s = dài thân. flip = ảnh dưới nước (lộn ngược, nhạt). */
export function duckFloat(x, y, s, { flip = false, opacity = 1 } = {}) {
  const body = `M${r2(x - s * 0.5)} ${r2(y - s * 0.12)} Q${r2(x - s * 0.42)} ${r2(y - s * 0.38)} ${r2(x)} ${r2(y - s * 0.34)} Q${r2(x + s * 0.32)} ${r2(y - s * 0.32)} ${r2(x + s * 0.4)} ${r2(y - s * 0.14)} L${r2(x + s * 0.42)} ${r2(y)} L${r2(x - s * 0.44)} ${r2(y)} Z`;
  const wing = `M${r2(x - s * 0.36)} ${r2(y - s * 0.16)} Q${r2(x - s * 0.1)} ${r2(y - s * 0.34)} ${r2(x + s * 0.2)} ${r2(y - s * 0.2)} Q${r2(x - s * 0.05)} ${r2(y - s * 0.08)} ${r2(x - s * 0.36)} ${r2(y - s * 0.16)} Z`;
  const neck = P(poly([[x + s * 0.22, y - s * 0.28], [x + s * 0.34, y - s * 0.3], [x + s * 0.38, y - s * 0.52], [x + s * 0.27, y - s * 0.52]]), L.duckHead);
  const head = circ(x + s * 0.34, y - s * 0.56, s * 0.12, L.duckHead);
  const bill = P(poly([[x + s * 0.42, y - s * 0.6], [x + s * 0.62, y - s * 0.54], [x + s * 0.43, y - s * 0.5]]), L.duckBill);
  const eye = circ(x + s * 0.37, y - s * 0.59, s * 0.022, T.than_tre);
  const inner = g(P(body, L.duckBody) + neck + head) + g(P(wing, L.duckWing) + bill, "paperFlat") + g(eye, "paperCut");
  if (!flip) return inner;
  return `<g transform="translate(0 ${r2(2 * y)}) scale(1 -1)" opacity="${opacity}">${inner}</g>`;
}

/** Vịt bay (cánh giương), quay phải. */
export function duckFly(x, y, s) {
  const body = ell(x, y, s * 0.42, s * 0.14, L.duckBody);
  const neck = P(poly([[x + s * 0.3, y - s * 0.08], [x + s * 0.55, y - s * 0.12], [x + s * 0.55, y + s * 0.02], [x + s * 0.3, y + s * 0.06]]), L.duckHead);
  const head = circ(x + s * 0.6, y - s * 0.05, s * 0.1, L.duckHead);
  const bill = P(poly([[x + s * 0.67, y - s * 0.08], [x + s * 0.84, y - s * 0.02], [x + s * 0.67, y + s * 0.02]]), L.duckBill);
  const wUp = `M${r2(x - s * 0.1)} ${r2(y - s * 0.06)} Q${r2(x - s * 0.05)} ${r2(y - s * 0.6)} ${r2(x - s * 0.42)} ${r2(y - s * 0.72)} Q${r2(x - s * 0.08)} ${r2(y - s * 0.4)} ${r2(x + s * 0.16)} ${r2(y - s * 0.06)} Z`;
  const wFar = `M${r2(x)} ${r2(y - s * 0.06)} Q${r2(x + s * 0.12)} ${r2(y - s * 0.5)} ${r2(x - s * 0.2)} ${r2(y - s * 0.62)} Q${r2(x + s * 0.05)} ${r2(y - s * 0.3)} ${r2(x + s * 0.2)} ${r2(y - s * 0.06)} Z`;
  return g(P(wFar, L.duckDeep)) + g(body + neck + head + bill, "paperFlat") + g(P(wUp, L.duckWing), "paperFlat") + g(circ(x + s * 0.63, y - s * 0.07, s * 0.02, T.than_tre), "paperCut");
}

/** Vòng sóng: hình vành khuyên dẹt (mảnh giấy, fill-rule evenodd), tâm (x,y). */
export function rippleRing(x, y, rx, t = 8, color = L.ripple, opacity = 0.9) {
  const ry = rx * 0.22;
  const e = (a, b) => `M${r2(x - a)} ${r2(y)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(x + a)} ${r2(y)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(x - a)} ${r2(y)} Z`;
  return g(P(`${e(rx + t / 2, ry + t / 2)} ${e(rx - t / 2, Math.max(1, ry - t / 2))}`, color, ` fill-rule="evenodd" opacity="${opacity}"`), "paperCut");
}

/* ---------- Mưa, giọt, cầu vồng (bài 8) ---------- */

/** Thỏ ngồi nhìn nghiêng quay phải; chân ở (x, y), cao h. */
export function rabbit(x, y, h, { lookUp = false } = {}) {
  const s = h;
  const body = ell(x - s * 0.08, y - s * 0.3, s * 0.36, s * 0.3, L.rabbit);
  const haunch = ell(x - s * 0.22, y - s * 0.2, s * 0.24, s * 0.2, L.rabbitDeep);
  const tail = circ(x - s * 0.44, y - s * 0.3, s * 0.08, L.rabbitLight);
  const hx = x + s * 0.24, hy = y - s * (lookUp ? 0.68 : 0.62);
  const head = ell(hx, hy, s * 0.2, s * 0.16, L.rabbit, rot(lookUp ? -25 : -8, hx, hy));
  const earA = ell(hx - s * 0.1, hy - s * 0.3, s * 0.06, s * 0.24, L.rabbitDeep, rot(lookUp ? -38 : -18, hx - s * 0.1, hy - s * 0.3));
  const earB = ell(hx - s * 0.02, hy - s * 0.32, s * 0.065, s * 0.25, L.rabbit, rot(lookUp ? -30 : -10, hx - s * 0.02, hy - s * 0.32));
  const earIn = ell(hx - s * 0.02, hy - s * 0.32, s * 0.03, s * 0.18, L.rabbitLight, rot(lookUp ? -30 : -10, hx - s * 0.02, hy - s * 0.32));
  const foot = ell(x + s * 0.12, y - s * 0.03, s * 0.2, s * 0.05, L.rabbitDeep);
  const eye = circ(hx + s * 0.08, hy - s * 0.03, s * 0.03, T.than_tre);
  const nose = circ(hx + s * 0.19, hy + s * 0.02, s * 0.025, "#C98A7A");
  return g(earA + haunch + foot) + g(body + head + earB, "paperFlat") + g(earIn + tail + eye + nose, "paperCut");
}

/** Màn mưa: mảng giấy xám trong mờ + vệt mưa mảnh xiên. */
export function rainCurtain(x0, x1, y0, y1, { seed = 9, n = 26, opacity = 0.75 } = {}) {
  const rand = rng(seed);
  let d = `M${r2(x0)} ${r2(y1)} L${r2(x0 + (x1 - x0) * 0.08)} ${r2(y0 + 20)}`;
  for (let x = x0 + (x1 - x0) * 0.08; x <= x1; x += (x1 - x0) / 6) d += ` Q${r2(x + (x1 - x0) / 12)} ${r2(y0 - 10 - rand() * 30)} ${r2(x + (x1 - x0) / 6)} ${r2(y0 + rand() * 20)}`;
  d += ` L${r2(x1)} ${r2(y1)} Z`;
  let streaks = "";
  for (let i = 0; i < n; i++) {
    const sx = x0 + rand() * (x1 - x0), sy = y0 + 30 + rand() * (y1 - y0 - 80), len = 40 + rand() * 50;
    streaks += P(poly([[sx, sy], [sx + 3, sy], [sx - len * 0.18 + 3, sy + len], [sx - len * 0.18, sy + len]]), L.rainStreak);
  }
  return g(P(d, L.rainCurtain, ` opacity="${opacity}"`), "paperFlat") + g(streaks, "paperCut");
}

/** Cầu vồng: sáu vành cung đồng tâm (đỏ ngoài, tím trong), tâm (cx, cy), bán kính ngoài R, bề dày mỗi dải t. */
export function rainbowArc(cx, cy, R, t, { a0 = 180, a1 = 360, opacity = 0.92 } = {}) {
  let s = "";
  SPECTRUM.forEach((col, i) => {
    const ro = R - i * t, ri = ro - t;
    const p = (r, a) => at(cx, cy, r, a);
    const [ox0, oy0] = p(ro, a0), [ox1, oy1] = p(ro, a1), [ix1, iy1] = p(ri, a1), [ix0, iy0] = p(ri, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    s += P(`M${r2(ox0)} ${r2(oy0)} A${r2(ro)} ${r2(ro)} 0 ${large} 1 ${r2(ox1)} ${r2(oy1)} L${r2(ix1)} ${r2(iy1)} A${r2(ri)} ${r2(ri)} 0 ${large} 0 ${r2(ix0)} ${r2(iy0)} Z`, col, ` opacity="${opacity}"`);
  });
  return g(s, "paperFlat");
}

/** Giọt mưa phóng to (giọt tròn, hơi dẹt đáy), tâm (cx, cy), bán kính r. Trả về hai lớp giấy. */
export function bigDrop(cx, cy, r) {
  const back = circ(cx + r * 0.03, cy + r * 0.04, r, L.dropDeep);
  const face = circ(cx, cy, r * 0.96, L.drop);
  const hi = ell(cx - r * 0.42, cy - r * 0.45, r * 0.16, r * 0.09, T.giay, rot(-40, cx - r * 0.42, cy - r * 0.45));
  return g(back) + g(face, "paperFlat") + g(hi, "paperCut");
}

/** Quạt màu: sáu dải mảnh từ điểm A toả tới các điểm trên đoạn B0–B1. */
export function colourFan(A, B0, B1, w = 10, { opacity = 0.95 } = {}) {
  let s = "";
  SPECTRUM.forEach((col, i) => {
    const t = i / (SPECTRUM.length - 1);
    const B = [B0[0] + (B1[0] - B0[0]) * t, B0[1] + (B1[1] - B0[1]) * t];
    const dx = B[0] - A[0], dy = B[1] - A[1], Lg = Math.hypot(dx, dy) || 1;
    const nx = -dy / Lg, ny = dx / Lg;
    s += P(poly([[A[0], A[1]], [B[0] + (nx * w) / 2, B[1] + (ny * w) / 2], [B[0] - (nx * w) / 2, B[1] - (ny * w) / 2]]), col, ` opacity="${opacity}"`);
  });
  return g(s, "paperCut");
}

/** Sáu dải màu song song từ đường A0–A1 sang đường B0–B1 (mỗi dải một tứ giác). */
export function colourBands(A0, A1, B0, B1, { opacity = 0.95 } = {}) {
  let s = "";
  const n = SPECTRUM.length;
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  SPECTRUM.forEach((col, i) => {
    const a = lerp(A0, A1, i / n), b = lerp(A0, A1, (i + 1) / n), c = lerp(B0, B1, (i + 1) / n), d = lerp(B0, B1, i / n);
    s += P(poly([a, b, c, d]), col, ` opacity="${opacity}"`);
  });
  return g(s, "paperCut");
}

/** Đồi cỏ thấp phía trước (hai lớp). */
export function hills(W, H, y, { seed = 3, color = L.hill, deep = L.hillDeep } = {}) {
  return g(P(tornBand(-20, W + 20, y - H * 0.03, H + 20, H * 0.02, seed, W / 4), deep), "paperFlat") + g(P(tornBand(-20, W + 20, y, H + 20, H * 0.015, seed + 1, W / 3), color));
}
