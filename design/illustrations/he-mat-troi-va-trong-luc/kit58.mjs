// SK-102 (designer 02/12, lượt 6): bộ mảnh và máy xuất chung cho hình giấy cắt bài 5–8 của Scientist
// "Hệ Mặt Trời và trọng lực" (bai5.mjs … bai8.mjs). Không sửa render.mjs/scene.mjs của bài 4 (designer khác
// làm bài 1–3 song song); chỉ import.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp giấy
// chồng và bóng giấy (paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG). Trái Đất từ vũ trụ: bộ mảnh chung
// Discoverer #7 (../he-mat-troi/kit.mjs), không châu lục thật.
// Chạy:  node design/illustrations/he-mat-troi-va-trong-luc/bai5.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/he-mat-troi-va-trong-luc/svg/, JPEG vào content/images/own/he-mat-troi-va-trong-luc/
//   không --repo: <tmpdir>/sk102-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL, g as gD, path as pD, circle as cD, halfDisc, ring } from "../he-mat-troi/lib.mjs";
import { starField, sunArc, sunDisc, orbitBand, earth, nightHalf, moon, planet, star4 } from "../he-mat-troi/kit.mjs";
import { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, hedgeRow, sunSky, leafyTree, woodTop, ruler } from "./scene.mjs";

export { doc, PAL, gD, pD, cD, halfDisc, ring, starField, sunArc, sunDisc, orbitBand, earth, nightHalf, moon, planet, star4 };
export { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, hedgeRow, sunSky, leafyTree, woodTop, ruler };

// Khung (như bài 4): đoạn đọc / Dừng lại nghĩ / Dự đoán 3:2 · bước thí nghiệm 8:5 · câu hỏi mở 5:2 ·
// thẻ ráp, thẻ từ 1:1 · lựa chọn từ 4 trở lên 4:5 · hình câu hỏi 4:3 · nền bảng stack/cycle 5:6.
export const R32 = { W: 1024, H: 683 };
export const R85 = { W: 1024, H: 640 };
export const R52 = { W: 1024, H: 410 };
export const SQ = { W: 1024, H: 1024 };
export const P45 = { W: 820, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const B56 = { W: 854, H: 1024 };
export const V72 = { W: 738, H: 1024 }; // thẻ dọc ~0,72:1 (order_sequence bài 7)

// Màu thêm (pha từ token và màu tự nhiên dịu; ghi nguồn bên cạnh)
export const K = {
  water: "#7FB2CF", // lớp nước phồng: xanh biển nhạt (PAL.sea pha giấy), trong mờ
  waterOpacity: 0.62,
  flag: T.do_son,
  flagDeep: "#6E2216", // đỏ son lớp dưới
  pole: "#EFE8D6",
  sea: "#5E93B5", // biển ban ngày (PAL.sea sáng hơn)
  seaDeep: "#467FA3",
  seaLight: "#8DBBD3",
  seaNight: "#2C4A6A", // biển đêm: chàm pha biển
  seaNightDeep: "#22395A",
  seaNightLight: "#3D6185",
  sand: "#E2C995", // cát khô
  sandWet: "#BFA273", // cát ướt
  sandWetDeep: "#A68A5E",
  rock: "#8A7F73", // đá xám ấm
  rockDeep: "#6B6157",
  rockLight: "#A49A8D",
  nightSky: "#1F2C45", // trời đêm (PAL.space sáng hơn chút)
  hillNight: "#141C2B",
  hillNight2: "#1A2538",
  palmTrunk: "#9C7A52",
  palmTrunkDeep: "#7E5F3D",
  palm: "#5E8C42",
  palmDeep: "#46703A",
  palmLight: "#7FA85A",
  cloudGrey: "#9AA2A8",
  cloudGreyDeep: "#7D868D",
  cloudGreyLight: "#B9BFC3",
  rain: "#B6C2CA",
  moonHalo: "#F3E9C8",
  mars: "#C0643A", // Sao Hoả đỏ cam (đỏ son pha vàng hoè)
  marsDeep: "#9A4A2A",
  marsLight: "#D98457",
  marsSky: "#E9C3B0", // trời hồng nhạt
  marsGround: "#B9653F",
  marsGround2: "#A3552F",
  marsGround3: "#8B4426",
  ice: "#E8F1F2",
  iceShade: "#BFD6DC",
  venus: "#EADDB6", // Sao Kim kem
  venusDeep: "#CDBB8A",
  jupiter: "#D9C2A0",
  jupiterDeep: "#B79C78",
  jupiterBand: "#A8865F",
  jupiterBand2: "#C7A985",
};

// ---------------------------------------------------------------------------
// Lớp nước phồng quanh Trái Đất: elip giấy xanh nhạt trong mờ, nằm dưới quả cầu (chỉ thấy phần phồng ra), cùng
// một lớp mỏng hơn đè lên mép để thấy là "lớp nước bọc quanh". k = độ phồng (phần R), ang = hướng trục dài.
export function waterBulge(cx, cy, R, ang = 0, k = 0.42, side = 0.06) {
  const tf = ` transform="rotate(${r2(ang)} ${r2(cx)} ${r2(cy)})"`;
  const back = gD(`<g${tf}>${ell(cx, cy, R * (1 + k), R * (1 + side), K.water, ` opacity="${K.waterOpacity}"`)}</g>`, "paperFlat");
  const inner = gD(`<g${tf}>${ell(cx, cy, R * (1 + k * 0.62), R * (1 + side * 0.5), K.seaLight, ` opacity="0.45"`)}</g>`, "paperFlat");
  return back + inner;
}
/** Lớp nước đè lên quả cầu (rất mờ) để thấy nước bọc cả Trái Đất. Gọi sau earth(). */
export function waterVeil(cx, cy, R, ang = 0, k = 0.42) {
  const tf = ` transform="rotate(${r2(ang)} ${r2(cx)} ${r2(cy)})"`;
  return gD(`<g${tf}>${ell(cx, cy, R * (1 + k), R * 1.04, K.water, ` opacity="0.16"`)}</g>`, "paperCut");
}

// Dấu "chỗ em đứng": lá cờ giấy đỏ son nhỏ cắm ở mép quả cầu (cán kem, lá cờ chữ nhật có khía đuôi nheo, để không
// thành hình mũi tên). deg = góc trên mép (0 = 3 giờ). op < 1 = vị trí trước (mờ).
export function flag(cx, cy, R, deg, size = 40, op = 1) {
  const [x, y] = at(cx, cy, R * 0.96, deg);
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg + 90)})"`;
  const H = size * 1.45, w = size * 0.11;
  const pole = poly([[-w / 2, 0], [w / 2, 0], [w / 2, -H], [-w / 2, -H]]);
  const fw = size * 0.82, fh = size * 0.52;
  const cloth = poly([[w / 2, -H], [w / 2 + fw, -H], [w / 2 + fw - fh * 0.32, -H + fh / 2], [w / 2 + fw, -H + fh], [w / 2, -H + fh]]);
  const fold = poly([[w / 2, -H + fh * 0.62], [w / 2 + fw * 0.4, -H + fh * 0.62], [w / 2 + fw * 0.4, -H + fh], [w / 2, -H + fh]]);
  const s = gD(`<g${tf}>${pD(pole, K.pole)}</g>`, "paperFlat") + gD(`<g${tf}>${pD(cloth, K.flag)}</g>`) + gD(`<g${tf}>${pD(fold, K.flagDeep, ' opacity="0.55"')}</g>`, "paperCut");
  return op < 1 ? `<g opacity="${op}">${s}</g>` : s;
}

// Mặt Trăng tròn sáng (trăng rằm, không nửa tối) và trăng bán nguyệt trong bầu trời.
export function fullMoon(cx, cy, r, { halo = false, haloOpacity = 0.5 } = {}) {
  let s = "";
  if (halo) s += gD(cD(cx, cy, r * 1.32, K.moonHalo, ` opacity="${haloOpacity * 0.6}"`), "paperFlat") + gD(cD(cx, cy, r * 1.14, K.moonHalo, ` opacity="${haloOpacity}"`), "paperFlat");
  s += gD(cD(cx, cy, r, PAL.moonLit));
  const rand = rng(17);
  const pts = [];
  const [mx, my] = at(cx, cy, r * 0.38, -140);
  for (let i = 0; i < 8; i++) pts.push(at(mx, my, r * 0.26 * (0.75 + rand() * 0.4), (360 / 8) * i + rand() * 18));
  const pts2 = [];
  const [nx, ny] = at(cx, cy, r * 0.42, 35);
  for (let i = 0; i < 7; i++) pts2.push(at(nx, ny, r * 0.18 * (0.75 + rand() * 0.4), (360 / 7) * i + rand() * 18));
  const [hx, hy] = at(cx, cy, r * 0.6, 150);
  s += gD(pD(blob(pts), PAL.moonCrater) + pD(blob(pts2), PAL.moonCrater) + cD(hx, hy, r * 0.1, PAL.moonCrater), "paperCut");
  return s;
}
/** Trăng bán nguyệt trên trời: nửa sáng về phía litDeg (0 = phải); nửa tối là giấy trời sẫm hơn một chút. */
export function halfMoonSky(cx, cy, r, litDeg = 0, sky = K.nightSky) {
  return gD(cD(cx, cy, r, mix(sky, "#000000", 0.25)), "paperFlat") + gD(pD(halfDisc(cx, cy, r, litDeg), PAL.moonLit)) +
    gD(cD(...at(cx, cy, r * 0.5, litDeg - 30), r * 0.16, PAL.moonCrater) + cD(...at(cx, cy, r * 0.58, litDeg + 45), r * 0.09, PAL.moonCrater), "paperCut");
}

// ---------------------------------------------------------------------------
// Đá ven biển nhìn ngang: khối đá ba lớp, tuỳ chọn cây nhỏ trên đỉnh. Đáy ở baseY, cao h, rộng w.
let clipN = 0;
export const uid = (p) => `${p}${++clipN}`;
export function seaRock(x, baseY, w, h, seed = 3, { tree = false } = {}) {
  const rand = rng(seed);
  const j = () => (rand() - 0.5) * 0.08;
  const pts = [
    [x - w * 0.5, baseY + 30], [x - w * (0.47 + j()), baseY - h * 0.4], [x - w * (0.34 + j()), baseY - h * (0.8 + j())],
    [x - w * (0.1 + j()), baseY - h], [x + w * (0.18 + j()), baseY - h * (0.93 + j())], [x + w * (0.4 + j()), baseY - h * 0.6],
    [x + w * 0.5, baseY - h * 0.1], [x + w * 0.5, baseY + 30],
  ];
  const id = uid("clipRock");
  const shape = blob(pts);
  let s = `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>`;
  s += gD(pD(shape, K.rock));
  s += `<g clip-path="url(#${id})">` + gD(pD(blob(pts.map(([px, py]) => [px + w * 0.34, py + h * 0.1])), K.rockDeep), "paperCut") +
    gD(cD(x - w * 0.2, baseY - h * 0.72, w * 0.16, K.rockLight) + cD(x - w * 0.3, baseY - h * 0.35, w * 0.1, K.rockLight, ' opacity="0.7"'), "paperCut") + `</g>`;
  if (tree) {
    const tx = x - w * 0.08, ty = baseY - h * 0.97;
    s += gD(pD(poly([[tx - 5, ty + 8], [tx + 5, ty + 8], [tx + 3, ty - h * 0.3], [tx - 3, ty - h * 0.3]]), C.bark));
    s += gD(cD(tx - h * 0.08, ty - h * 0.33, h * 0.12, C.leafDeep) + cD(tx + h * 0.09, ty - h * 0.35, h * 0.11, C.leafDeep)) + gD(cD(tx, ty - h * 0.42, h * 0.14, C.leaf) + cD(tx - h * 0.1, ty - h * 0.3, h * 0.09, C.leaf) + cD(tx + h * 0.1, ty - h * 0.32, h * 0.09, C.leafLight), "paperFlat");
  }
  return s;
}

// Mặt biển nhìn ngang từ y xuống đáy khung: ba dải giấy (mặt, thân, sâu), mép trên gợn nhẹ.
export function seaBand(x0, x1, y, yb, seed = 5, { night = false, amp = 4 } = {}) {
  const c0 = night ? K.seaNightLight : K.seaLight, c1 = night ? K.seaNight : K.sea, c2 = night ? K.seaNightDeep : K.seaDeep;
  return gD(P(tornBand(x0, x1, y, yb, amp, seed, 50), c0), "paperFlat") + gD(P(tornBand(x0, x1, y + 12, yb, amp, seed + 1, 70), c1)) + gD(P(tornBand(x0, x1, y + 12 + (yb - y) * 0.42, yb, amp + 2, seed + 2, 90), c2), "paperFlat");
}

// Cây dừa: thân cong thuôn (dải tô đặc), tàu lá là các lá giấy dài cong. lean > 0 nghiêng phải; wind > 0 lá dạt phải.
export function palm(x, baseY, h, { lean = 0.18, wind = 0, seed = 2 } = {}) {
  const rand = rng(seed);
  const topX = x + h * lean, topY = baseY - h;
  const midX = x + h * lean * 0.25 + h * 0.04, midY = baseY - h * 0.55;
  const w0 = h * 0.045, w1 = h * 0.026;
  const trunk = `M${r2(x - w0)} ${r2(baseY)} Q${r2(midX - w0)} ${r2(midY)} ${r2(topX - w1)} ${r2(topY)} L${r2(topX + w1)} ${r2(topY)} Q${r2(midX + w0)} ${r2(midY)} ${r2(x + w0)} ${r2(baseY)} Z`;
  let rings = "";
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * midX + t * t * topX;
    const py = (1 - t) * (1 - t) * baseY + 2 * (1 - t) * t * midY + t * t * topY;
    const ww = w0 + (w1 - w0) * t;
    rings += rect(px - ww, py - 2, ww * 2, 4, K.palmTrunkDeep, ' opacity="0.7"');
  }
  let back = "", front = "";
  const n = 7;
  for (let i = 0; i < n; i++) {
    let a = -180 + (180 / (n - 1)) * i + (rand() - 0.5) * 10; // -180 (trái) … 0 (phải)
    // gió: kéo các lá về phía phải
    if (wind > 0) a = a * (1 - wind * 0.75) + 10 * wind;
    const L = h * (0.48 + rand() * 0.14);
    const droop = 0.35 + rand() * 0.15;
    const [ex, ey] = at(topX, topY, L, a);
    const eyD = ey + L * droop * (Math.abs(Math.cos((a * Math.PI) / 180)) + 0.1);
    const [cx1, cy1] = at(topX, topY, L * 0.55, a - (a > -90 ? 18 : -18));
    const wdt = h * 0.055;
    const leaf = `M${r2(topX)} ${r2(topY)} Q${r2(cx1)} ${r2(cy1 - wdt)} ${r2(ex)} ${r2(eyD)} Q${r2(cx1)} ${r2(cy1 + wdt)} ${r2(topX)} ${r2(topY + 4)} Z`;
    if (i % 2) back += P(leaf, K.palmDeep);
    else front += P(leaf, i === 2 ? K.palmLight : K.palm);
  }
  const nuts = cD(topX - 6, topY + 10, h * 0.028, K.palmTrunkDeep) + cD(topX + 8, topY + 12, h * 0.026, K.palmTrunk);
  return gD(P(trunk, K.palmTrunk)) + gD(rings, "paperCut") + gD(back) + gD(nuts, "paperFlat") + gD(front);
}

// Dải đồi tối ở đáy khung (trời đêm). y = đỉnh đồi trung bình.
export function nightHills(W, H, y, seed = 4, { c1 = K.hillNight2, c2 = K.hillNight } = {}) {
  const hills = (yy, amp, sd, col) => {
    const rand = rng(sd);
    let d = `M-10 ${H + 10} L-10 ${r2(yy)}`;
    let x = -10;
    while (x < W + 10) {
      const nx = x + 180 + rand() * 160;
      d += ` Q${r2((x + nx) / 2)} ${r2(yy - amp * (0.5 + rand()))} ${r2(nx)} ${r2(yy + (rand() - 0.5) * amp * 0.4)}`;
      x = nx;
    }
    return P(d + ` L${W + 10} ${H + 10} Z`, col);
  };
  return gD(hills(y, 46, seed, c1), "paperFlat") + gD(hills(y + 36, 34, seed + 5, c2));
}

// Sao trên trời đêm cảnh mặt đất (ít, nhỏ): dùng lại starField.
export const skyStars = (W, H, list) => starField({ W, H, stars: list });

// ---------------------------------------------------------------------------
// Hành tinh trong Hệ Mặt Trời (màu như Discoverer #7 bài 5, 6 nhưng tự đặt, vì là sơ đồ).
export const PLANETS = {
  mercury: { color: "#B5A99A", deep: "#8F8476" },
  venus: { color: K.venus, deep: K.venusDeep },
  earth: null,
  mars: { color: K.mars, deep: K.marsDeep },
  jupiter: { color: K.jupiter, deep: K.jupiterDeep, stripes: [[-0.45, 0.14, K.jupiterBand2], [-0.12, 0.16, K.jupiterBand], [0.22, 0.12, K.jupiterBand2], [0.5, 0.1, K.jupiterBand]] },
  saturn: { color: "#E3CC92", deep: "#C2A86C", ring: "#D8C9A3", stripes: [[-0.2, 0.12, "#CDB27A"], [0.25, 0.1, "#CDB27A"]] },
  uranus: { color: "#A9D3D4", deep: "#86B4B6" },
  neptune: { color: "#5F86C2", deep: "#466BA3" },
};
export function planetOf(name, cx, cy, r, { sunDeg = null } = {}) {
  if (name === "earth") return earth({ cx, cy, R: r, night: sunDeg !== null, sunDeg: sunDeg ?? 180 });
  const p = PLANETS[name];
  let s = planet({ cx, cy, r, color: p.color, deep: p.deep, stripes: p.stripes || null, ring: p.ring || null });
  if (name === "mars") s += gD(pD(`M${r2(cx - r * 0.42)} ${r2(cy - r * 0.78)} Q${r2(cx - r * 0.06)} ${r2(cy - r * 1.02)} ${r2(cx + r * 0.36)} ${r2(cy - r * 0.8)} Q${r2(cx)} ${r2(cy - r * 0.62)} ${r2(cx - r * 0.42)} ${r2(cy - r * 0.78)} Z`, K.ice), "paperCut");
  if (sunDeg !== null) s += nightHalf({ cx, cy, r, sunDeg });
  return s;
}
/** Sao Mộc sọc (hai lớp + sọc), dùng chung bài 7. */
export const jupiter = (cx, cy, r) => planetOf("jupiter", cx, cy, r);

/** Chấm mặt trăng trắng nhỏ (Sao Mộc), hai lớp. */
export const tinyMoon = (x, y, r, op = 1) => `<g opacity="${op}">${gD(cD(x, y, r, PAL.moonCrater)) + gD(cD(x - r * 0.12, y - r * 0.14, r * 0.8, T.giay), "paperFlat")}</g>`;

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk102") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/he-mat-troi-va-trong-luc/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/he-mat-troi-va-trong-luc") : path.join(OUTBASE, "jpg");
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
