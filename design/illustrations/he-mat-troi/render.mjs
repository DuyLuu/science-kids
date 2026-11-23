// SK-065 đợt 2 (designer 23/11): mọi hình giấy cắt của Discoverer #7 bài 1–4.
// Chạy từ gốc repo:  node design/illustrations/he-mat-troi/render.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/he-mat-troi/svg/, JPEG vào content/images/own/he-mat-troi/
//   không --repo: ghi vào <tmpdir>/sk065-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục own của file chọn ảnh). Khung: ô Học, thẻ xếp 1024×1024;
// thẻ lựa chọn 5:2 1024×410; hình câu hỏi 1024×768. Bộ mảnh ở kit.mjs (bài 5–8 dùng chung).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL, T, g, path as P, circle, poly, blob, rng, r2 } from "./lib.mjs";
import { starField, sunArc, sunDisc, orbitBand, earth, marker, moon, planet } from "./kit.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const L1 = "trai-dat-tu-quay-ngay-va-dem";
const L2 = "trai-dat-quay-quanh-mat-troi-mot-nam";
const L3 = "mat-troi-la-ngoi-sao-gan-ta-nhat";
const L4 = "mat-trang-trang-tron-trang-khuyet";

// ---------------------------------------------------------------------------
// Khung chung
const SQ = 1024;
const WIDE = { W: 1024, H: 410 };
const Q43 = { W: 1024, H: 768 };
const SUN_SQ = { cx: -330, cy: 512, r: 470, fromDeg: -48, toDeg: 48, rays: 9 };
const SUN_43 = { cx: -232, cy: 384, r: 478, fromDeg: -42, toDeg: 42, rays: 7 };
const SUN_W = { cx: -300, cy: 205, r: 420, fromDeg: -30, toDeg: 30, rays: 5 };

const STARS_SQ = [
  [300, 110, 15, "star"], [880, 120, 13, "star"], [910, 880, 16, "star"], [330, 900, 12, "star"],
  [520, 70, 5, "dot"], [720, 90, 5, "dot"], [980, 520, 4.5, "dot"], [260, 640, 4, "dot"], [640, 960, 5, "dot"], [960, 300, 4, "dot"], [250, 380, 4, "dot"],
];
const STARS_43 = [
  [372, 118, 15, "star"], [905, 160, 12, "star"], [835, 640, 16, "star"], [405, 655, 11, "star"],
  [520, 96, 4.5, "dot"], [760, 110, 5, "dot"], [980, 420, 4.5, "dot"], [300, 560, 4, "dot"], [668, 690, 5, "dot"], [890, 300, 4, "dot"],
];
const STARS_W = [
  [250, 60, 11, "star"], [900, 70, 12, "star"], [960, 330, 10, "star"], [300, 350, 4, "dot"], [420, 40, 4, "dot"], [820, 360, 4, "dot"], [990, 200, 4, "dot"], [760, 40, 4, "dot"],
];

// ---------------------------------------------------------------------------
// Bài 1: Trái Đất tự quay. Khung vuông: Trái Đất to, chỉ còn mép cung Mặt Trời.
// deg = chỗ nhà: 270 mép trên (vừa vào vùng sáng), 180 mép trái (quay về Mặt Trời), 90 mép dưới (vừa vào vùng tối), 0 mép phải.
const E_SQ = { cx: 606, cy: 512, R: 252 };
function spinSquare(deg) {
  const body = starField({ W: SQ, H: SQ, stars: STARS_SQ }) + sunArc(SUN_SQ) + earth({ ...E_SQ, spin: deg - 180 }) + marker({ ...E_SQ, deg, size: 84, dim: deg === 0 ? 0.3 : 0 });
  return doc(SQ, SQ, body, { seed: 3 });
}
const SPIN = [270, 180, 90, 0]; // thứ tự chuỗi khung (chiều quay thật)

// Bốn khung trên một tờ 2×2, ngăn bằng khoảng trống màu kem (điệp)
async function spinGrid() {
  // lề ngoài rộng: khung ô Học trên máy là khung dọc 0,8–0,89:1, cắt hai bên khoảng 10% (designer 16/11)
  const gap = 24, margin = 110, tile = (SQ - 2 * margin - gap) / 2;
  const tiles = [];
  for (const d of SPIN) tiles.push(await sharp(Buffer.from(spinSquare(d)), { density: 72 }).resize(Math.round(tile), Math.round(tile)).png().toBuffer());
  const b64 = tiles.map((t) => `data:image/png;base64,${t.toString("base64")}`);
  const a = margin, b = margin + tile + gap;
  const pos = [[a, a], [b, a], [a, b], [b, b]];
  const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let body = `<rect width="${SQ}" height="${SQ}" fill="${T.diep}"/>`;
  pos.forEach(([x, y], i) => {
    body += `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(tile)}" height="${r2(tile)}" rx="6" fill="${PAL.space}" filter="url(#sh)"/>`;
    body += `<image x="${r2(x)}" y="${r2(y)}" width="${r2(tile)}" height="${r2(tile)}" href="${b64[i]}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SQ}" height="${SQ}" viewBox="0 0 ${SQ} ${SQ}"><defs>${shadow}</defs>${body}</svg>`;
}

// Hình câu hỏi q1 (4:3): nền vũ trụ, cung Mặt Trời, chưa có Trái Đất
const sunOnly43 = () => doc(Q43.W, Q43.H, starField({ W: Q43.W, H: Q43.H, stars: STARS_43 }) + sunArc(SUN_43), { seed: 3 });

// Lựa chọn q1 (5:2): Trái Đất không nhà; kind: right (đúng) | far (sáng phía xa, cố ý sai) | all (sáng khắp)
const E_W = { cx: 600, cy: 205, R: 150 };
function q1Option(kind) {
  const e = kind === "all" ? earth({ ...E_W, spin: 20, night: false }) : earth({ ...E_W, spin: 20, sunDeg: kind === "far" ? 0 : 180 });
  return doc(WIDE.W, WIDE.H, starField({ W: WIDE.W, H: WIDE.H, stars: STARS_W }) + sunArc(SUN_W) + e, { seed: 4 });
}

// ---------------------------------------------------------------------------
// Bài 2: quỹ đạo nhìn từ trên, Mặt Trời là đĩa ở giữa (Quy ước hình 6), dải gần tròn.
function orbitDiagram() {
  const c = 512, R = 330;
  let body = starField({ W: SQ, H: SQ, stars: [[120, 120, 15, "star"], [900, 110, 13, "star"], [930, 900, 15, "star"], [110, 880, 12, "star"], [512, 40, 5, "dot"], [40, 520, 4.5, "dot"], [985, 470, 4.5, "dot"], [520, 990, 4.5, "dot"]] });
  body += orbitBand({ cx: c, cy: c, r: R, w: 9 });
  body += sunDisc({ cx: c, cy: c, r: 118 });
  // bốn vị trí, đi ngược chiều kim đồng hồ (góc màn hình giảm dần), bản cuối rõ nhất
  const degs = [45, 315, 225, 135];
  degs.forEach((d, i) => {
    const a = (d * Math.PI) / 180;
    const x = c + R * Math.cos(a), y = c + R * Math.sin(a);
    const sunDeg = (d + 180) % 360; // hướng từ Trái Đất về Mặt Trời
    const op = [0.34, 0.54, 0.76, 1][i];
    const e = earth({ cx: x, cy: y, R: 64, spin: i * 70, sunDeg, clouds: true });
    body += op < 1 ? `<g opacity="${op}">${e}</g>` : e;
  });
  return doc(SQ, SQ, body, { seed: 6 });
}

// Mô hình hệ Mặt Trời: tám dải đồng tâm, tám chấm; Sao Mộc to nhất, Sao Thổ thứ hai (đề xuất biên tập viên bài 5–8)
function solarSystem() {
  const c = 512;
  let body = starField({ W: SQ, H: SQ, stars: [[70, 70, 13, "star"], [960, 80, 12, "star"], [955, 960, 13, "star"], [70, 950, 11, "star"]] });
  const radii = [118, 150, 184, 218, 282, 348, 410, 466];
  radii.forEach((r) => (body += orbitBand({ cx: c, cy: c, r, w: 5, opacity: 0.3 })));
  body += sunDisc({ cx: c, cy: c, r: 72, rays: 14 });
  const P8 = [
    { a: 200, r: 9, color: "#A39B90", deep: "#7D766C" }, // Sao Thuỷ
    { a: 300, r: 13, color: "#EAD8A2", deep: "#C9B47A" }, // Sao Kim
    { a: 40, earth: true, r: 15 }, // Trái Đất
    { a: 130, r: 11, color: "#B9573B", deep: "#8C3F29" }, // Sao Hoả
    { a: 345, r: 40, color: "#DDA66C", deep: "#A9733F", stripes: [[-0.45, 0.16, "#B97F4A"], [-0.12, 0.12, "#F2D7AE"], [0.2, 0.2, "#B97F4A"], [0.5, 0.12, "#F2D7AE"]] }, // Sao Mộc
    { a: 70, r: 30, color: "#E8D191", deep: "#BFA563", ring: "#C9B993" }, // Sao Thổ
    { a: 245, r: 21, color: "#9ACFD3", deep: "#6FA6AC" }, // Sao Thiên Vương
    { a: 135, r: 20, color: "#4A6FB0", deep: "#2F4D86" }, // Sao Hải Vương
  ];
  P8.forEach((p, i) => {
    const a = (p.a * Math.PI) / 180, R = radii[i];
    const x = c + R * Math.cos(a), y = c + R * Math.sin(a);
    body += p.earth ? earth({ cx: x, cy: y, R: p.r, night: false, clouds: false }) : planet({ cx: x, cy: y, ...p });
  });
  return doc(SQ, SQ, body, { seed: 7 });
}

// ---------------------------------------------------------------------------
// Bài 3: so cỡ. explore_size: đĩa Mặt Trời gần kín khung, một hàng chấm Trái Đất ngang đường kính.
function sizeRow() {
  const c = 512, r = 440;
  let body = starField({ W: SQ, H: SQ, stars: [[60, 60, 12, "star"], [965, 70, 11, "star"], [60, 975, 10, "star"], [980, 520, 4, "dot"]] });
  body += sunDisc({ cx: c, cy: c - 10, r, rays: 18, rayLen: 0.07, gap: 0.025 });
  const n = 100, d = (2 * r * 0.98) / n;
  let dots = "", deep = "";
  for (let i = 0; i < n; i++) {
    const x = c - r * 0.98 + d * (i + 0.5);
    deep += circle(x + 0.6, c - 10 + 0.8, d * 0.46, PAL.seaDeep);
    dots += circle(x, c - 10, d * 0.4, PAL.sea);
  }
  body += g(deep, "paperCut") + g(dots, "paperFlat");
  // một Trái Đất cùng cỡ đứng riêng, góc phải dưới, đặt trên một mẩu giấy sáng tròn để chấm xanh không chìm vào nền tối
  body += g(circle(880, 860, 30, PAL.moonLit)) + earth({ cx: 880, cy: 860, R: d * 0.5, night: false, clouds: false });
  return doc(SQ, SQ, body, { seed: 8 });
}

// explore_size (sau tester lượt 1): cung Mặt Trời rất lớn chiếm cả mép trái, cao hơn khung; một chấm Trái Đất nhỏ trên nền
// vũ trụ (kiểu q4_huge_sun, khung vuông). Thay hàng 100 chấm (ở cỡ ô Học chỉ còn là một đường kẻ).
function sizeArc() {
  let body = starField({ W: SQ, H: SQ, stars: [[560, 150, 14, "star"], [900, 220, 12, "star"], [820, 860, 15, "star"], [520, 900, 5, "dot"], [960, 560, 4.5, "dot"], [620, 420, 4, "dot"]] });
  body += sunArc({ cx: -760, cy: 512, r: 1060, fromDeg: -26, toDeg: 26, rays: 9, rayLen: 0.05, gap: 0.015 });
  body += earth({ cx: 720, cy: 540, R: 22, night: false, clouds: false });
  return doc(SQ, SQ, body, { seed: 8 });
}

const spaceOnly43 = () => doc(Q43.W, Q43.H, starField({ W: Q43.W, H: Q43.H, stars: STARS_43 }), { seed: 3 });

function q4Option(kind) {
  const { W, H } = WIDE;
  let body = starField({ W, H, stars: STARS_W });
  if (kind === "same") {
    body += sunDisc({ cx: 360, cy: 205, r: 118, rays: 14, rayLen: 0.2 }) + earth({ cx: 690, cy: 205, R: 118, night: false });
  } else if (kind === "huge_sun") {
    // sau tester lượt 2: khác bố cục explore_size (cung mép trái): cung Mặt Trời khổng lồ nhô lên từ mép dưới, chiếm cả bề
    // ngang thẻ; chấm Trái Đất bé xíu ở khoảng trời phía trên, gần giữa (còn trong khung khi cắt vuông giữa thẻ)
    body += sunArc({ cx: 512, cy: 1620, r: 1420, fromDeg: 244, toDeg: 296, rays: 13, rayLen: 0.05, gap: 0.012 }) + earth({ cx: 640, cy: 52, R: 18, night: false, clouds: false });
  } else {
    body += earth({ cx: 470, cy: 205, R: 160, night: false }) + sunDisc({ cx: 760, cy: 230, r: 34, rays: 10, rayLen: 0.3 });
  }
  return doc(W, H, body, { seed: 9 });
}

// Ô "Cùng người lớn": bạn nhỏ và người lớn ngồi dưới cây, nhìn từ phía sau, cùng xem sách; không ai nhìn trời.
function grownUp() {
  const p = { sky: "#CFE0E3", far: "#7FA36A", grass: "#8DB35A", grassDk: "#6E9A45", sun: "#F3E3A6", trunk: "#7A5634", leaf: "#4F7F3A", leafDk: "#3F6B30", leafHi: "#6E9A45" };
  let b = `<rect width="${SQ}" height="${SQ}" fill="${p.sky}"/>`;
  // dải đồi xa, bãi cỏ, vệt nắng vàng trên cỏ
  b += g(P(`M0 560 C200 520 380 540 560 525 C760 508 900 530 1024 515 L1024 1024 L0 1024 Z`, p.far));
  b += g(P(`M0 610 C260 590 600 612 1024 596 L1024 1024 L0 1024 Z`, p.grass));
  b += g(P(`M60 760 C300 720 640 740 980 700 L1024 1024 L0 1024 Z`, p.grassDk), "paperFlat");
  b += g(P(`M520 640 C700 630 900 640 1024 630 L1024 700 C860 712 700 706 560 712 Z`, p.sun) + P(`M0 880 C200 860 360 870 470 880 L470 930 C300 925 150 930 0 940 Z`, p.sun), "paperFlat");
  // cây to: thân, tán nhiều lớp (che phía trên khung, không thấy bầu trời chói)
  b += g(P(`M150 700 C170 520 175 380 190 300 L250 300 C258 380 262 520 290 700 Z`, p.trunk));
  const crowns = [[220, 140, 260, p.leafDk], [60, 260, 190, p.leaf], [420, 120, 220, p.leaf], [640, 60, 200, p.leafDk], [320, 300, 170, p.leafHi], [560, 230, 150, p.leafHi], [-20, 60, 200, p.leafDk]];
  b += g(crowns.map(([x, y, r, c]) => circle(x, y, r, c)).join(""));
  // hai người ngồi trên cỏ, quay lưng, đầu hơi cúi xuống quyển sách
  const skinA = "#C8926A", skinC = "#D09A72", hair = T.than_tre;
  // người lớn (trái), áo gỉ đồng
  const ax = 430, ay = 840;
  let a = "";
  a += P(`M${ax - 120} ${ay} C${ax - 120} ${ay - 150} ${ax - 100} ${ay - 250} ${ax - 70} ${ay - 270} L${ax + 70} ${ay - 270} C${ax + 100} ${ay - 250} ${ax + 120} ${ay - 150} ${ax + 120} ${ay} Z`, T.gi_dong);
  a += `<rect x="${ax - 16}" y="${ay - 300}" width="32" height="36" fill="${skinA}"/>`;
  a += `<ellipse cx="${ax + 6}" cy="${ay - 336}" rx="56" ry="60" fill="${hair}"/>`;
  a += `<ellipse cx="${ax - 50}" cy="${ay - 326}" rx="9" ry="14" fill="${skinA}"/>`;
  // tay phải đưa sang đỡ sách
  a += P(`M${ax + 90} ${ay - 240} L${ax + 120} ${ay - 200} L${ax + 168} ${ay - 150} L${ax + 150} ${ay - 130} L${ax + 92} ${ay - 180} Z`, T.gi_dong);
  b += g(a);
  // bạn nhỏ (phải), áo đỏ son
  const cx = 700, cy = 850;
  let c = "";
  c += P(`M${cx - 86} ${cy} C${cx - 86} ${cy - 110} ${cx - 72} ${cy - 180} ${cx - 50} ${cy - 196} L${cx + 50} ${cy - 196} C${cx + 72} ${cy - 180} ${cx + 86} ${cy - 110} ${cx + 86} ${cy} Z`, T.do_son);
  c += `<rect x="${cx - 12}" y="${cy - 220}" width="24" height="28" fill="${skinC}"/>`;
  c += `<ellipse cx="${cx - 6}" cy="${cy - 252}" rx="44" ry="46" fill="${hair}"/>`;
  c += `<ellipse cx="${cx + 30}" cy="${cy - 222}" rx="12" ry="18" fill="${hair}"/>`;
  c += `<ellipse cx="${cx + 40}" cy="${cy - 244}" rx="7" ry="11" fill="${skinC}"/>`;
  c += P(`M${cx - 70} ${cy - 170} L${cx - 96} ${cy - 130} L${cx - 150} ${cy - 104} L${cx - 140} ${cy - 86} L${cx - 76} ${cy - 112} Z`, T.do_son);
  b += g(c);
  // quyển sách mở giữa hai người (thấy mép giấy từ phía sau), hình trong sách là khối màu, không chữ
  const bx = 566, by = 724;
  let book = P(poly([[bx - 70, by + 8], [bx, by - 14], [bx + 70, by + 8], [bx + 66, by + 40], [bx, by + 22], [bx - 66, by + 40]]), "#FBF6EA");
  book += P(poly([[bx - 54, by + 10], [bx - 10, by - 2], [bx - 12, by + 20], [bx - 52, by + 30]]), T.vang_hoe_light);
  book += P(poly([[bx + 12, by - 2], [bx + 54, by + 10], [bx + 52, by + 30], [bx + 12, by + 20]]), "#9ACFD3");
  b += g(book);
  b += g(circle(ax + 160, ay - 140, 14, skinA) + circle(cx - 146, cy - 96, 12, skinC), "paperFlat");
  // cảnh ban ngày trên nền sáng: bóng giấy màu mực nâu nhạt như các hình giấy cắt #5, không dùng bóng tối của nền vũ trụ
  return doc(SQ, SQ, b, { bg: p.sky, seed: 12 })
    .replaceAll('flood-color="#06080D" flood-opacity="0.55"', 'flood-color="#2A1A08" flood-opacity="0.3"')
    .replaceAll('flood-color="#06080D" flood-opacity="0.6"', 'flood-color="#2A1A08" flood-opacity="0.38"')
    .replaceAll('flood-color="#06080D" flood-opacity="0.4"', 'flood-color="#2A1A08" flood-opacity="0.24"');
}

// ---------------------------------------------------------------------------
// Bài 4: Mặt Trăng quanh Trái Đất (nhìn từ trên). Bản tám vị trí cho ô Học (vuông), khung 4:3 trống trăng (q5),
// ba lựa chọn 5:2 mỗi hình một trăng.
function moonOrbitSquare() {
  const E = { cx: 606, cy: 512, R: 86 }, O = 250;
  let moons = "";
  const n = 8;
  for (let i = 0; i < n; i++) {
    const d = ((n - 1 - i) * 360) / n, a = (d * Math.PI) / 180;
    const op = Math.round((0.24 + (0.76 * i) / (n - 1)) * 100) / 100;
    moons += moon({ cx: E.cx + O * Math.cos(a), cy: E.cy + O * Math.sin(a), r: 40, opacity: op });
  }
  const body = starField({ W: SQ, H: SQ, stars: STARS_SQ }) + sunArc(SUN_SQ) + orbitBand({ cx: E.cx, cy: E.cy, r: O, w: 9 }) + earth({ ...E }) + moons;
  return doc(SQ, SQ, body, { seed: 4 });
}
function moonEmpty43() {
  const E = { cx: 622, cy: 384, R: 70 };
  const body = starField({ W: Q43.W, H: Q43.H, stars: STARS_43 }) + sunArc(SUN_43) + orbitBand({ cx: E.cx, cy: E.cy, r: 160, w: 7 }) + earth(E);
  return doc(Q43.W, Q43.H, body, { seed: 4 });
}
// Thẻ từ new_moon (4:3): như khung q5, thêm một trăng ở giữa Trái Đất và Mặt Trời (bản 4:3 của q5_between)
function newMoon43() {
  const E = { cx: 622, cy: 384, R: 70 }, O = 160;
  const body = starField({ W: Q43.W, H: Q43.H, stars: STARS_43 }) + sunArc(SUN_43) + orbitBand({ cx: E.cx, cy: E.cy, r: O, w: 7 }) + earth(E) + moon({ cx: E.cx - O, cy: E.cy, r: 34 });
  return doc(Q43.W, Q43.H, body, { seed: 4 });
}
function q5Option(deg) {
  const E = { cx: 600, cy: 205, R: 58 }, O = 138;
  const a = (deg * Math.PI) / 180;
  const body = starField({ W: WIDE.W, H: WIDE.H, stars: STARS_W }) + sunArc(SUN_W) + orbitBand({ cx: E.cx, cy: E.cy, r: O, w: 6 }) + earth(E) + moon({ cx: E.cx + O * Math.cos(a), cy: E.cy + O * Math.sin(a), r: 30 });
  return doc(WIDE.W, WIDE.H, body, { seed: 5 });
}

// ---------------------------------------------------------------------------
const jobs = [
  [`${L1}.learn.explore.explore_spin`, spinGrid],
  [`${L1}.learn.explore.explore_halves`, () => spinSquare(180)],
  [`${L1}.q1`, sunOnly43],
  [`${L1}.q1.q1_right`, () => q1Option("right")],
  [`${L1}.q1.q1_far`, () => q1Option("far")],
  [`${L1}.q1.q1_all`, () => q1Option("all")],
  [`${L1}.q4.q4_into_light`, () => spinSquare(270)],
  [`${L1}.q4.q4_into_dark`, () => spinSquare(90)],
  [`${L1}.q4.q4_away`, () => spinSquare(0)],
  [`${L2}.learn.explore.explore_orbit`, orbitDiagram],
  [`${L2}.learn.explore.explore_system`, solarSystem],
  [`${L3}.learn.explore.explore_size`, sizeArc],
  [`${L3}.learn.explore.explore_grown_up`, grownUp],
  [`${L3}.q4`, spaceOnly43],
  [`${L3}.q4.q4_same`, () => q4Option("same")],
  [`${L3}.q4.q4_huge_sun`, () => q4Option("huge_sun")],
  [`${L3}.q4.q4_big_earth`, () => q4Option("big_earth")],
  [`${L4}.learn.explore.explore_moon_orbit`, moonOrbitSquare],
  [`${L4}.q5`, moonEmpty43],
  [`${L4}.q5.q5_between`, () => q5Option(180)],
  [`${L4}.q5.q5_far_side`, () => q5Option(0)],
  [`${L4}.q5.q5_side`, () => q5Option(90)],
  [`${L4}.vocab.new_moon`, newMoon43],
];

const OUTBASE = path.join(os.tmpdir(), "sk065-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/he-mat-troi/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/he-mat-troi") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = await make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: PAL.space }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
