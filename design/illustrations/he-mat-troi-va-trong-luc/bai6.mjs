// SK-102 (designer 02/12, lượt 6): 33 hình giấy cắt bài 6 "To và xa cỡ nào?"
// (content/scientist/he-mat-troi-va-trong-luc/06-to-va-xa-co-nao.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai6.mjs [--repo] [lọc]
// Mô hình: quả bóng giấy vàng hoè (Mặt Trời), chấm xanh (hạt, Trái Đất), chấm trắng/xám (hạt muối, Mặt Trăng).
import {
  R32, R85, R52, SQ, P45, Q43, K, PAL, T, C, doc, docLight, gD, pD, cD, P, rect, ell, r2, rng, at, poly, mix, blob, tornBand, hedgeRow,
  starField, sunArc, earth, fullMoon, planetOf, ruler, run, uid,
} from "./kit58.mjs";
import { ring } from "../he-mat-troi/lib.mjs";

const L = "to-va-xa-co-nao";

// ---------------------------------------------------------------------------
// Mảnh mô hình
const BALL = { base: T.vang_hoe_deep, face: T.vang_hoe, light: T.vang_hoe_light };
function ball(cx, cy, r) {
  return gD(cD(cx, cy, r, BALL.base)) + gD(cD(cx - r * 0.04, cy - r * 0.05, r * 0.93, BALL.face), "paperFlat") + gD(ell(cx - r * 0.34, cy - r * 0.38, r * 0.3, r * 0.2, BALL.light, ` transform="rotate(-35 ${r2(cx - r * 0.34)} ${r2(cy - r * 0.38)})"`), "paperCut");
}
const BLUE = "#3F78A6", BLUE_L = "#6FA3C8";
function blueDot(cx, cy, r) {
  if (r < 6) return gD(cD(cx, cy, r, BLUE), "paperFlat");
  return gD(cD(cx, cy, r, BLUE), "paperFlat") + gD(cD(cx - r * 0.2, cy - r * 0.22, r * 0.45, BLUE_L), "paperCut");
}
const GREY = "#A9A39A", GREY_L = "#C9C4BB";
function greyDot(cx, cy, r) {
  if (r < 6) return gD(cD(cx, cy, r, GREY), "paperFlat");
  return gD(cD(cx, cy, r, GREY), "paperFlat") + gD(cD(cx - r * 0.2, cy - r * 0.22, r * 0.45, GREY_L), "paperCut");
}
const salt = (x, y, s) => gD(rect(x - s / 2, y - s / 2, s, s, "#FFFFFF", ` transform="rotate(20 ${r2(x)} ${r2(y)})"`), "paperFlat");
const seed = (x, y, s) => gD(ell(x, y, s, s * 0.7, "#7A5232", ` transform="rotate(-15 ${r2(x)} ${r2(y)})"`), "paperFlat");

// Bàn gỗ nhìn ngang: tường, mặt bàn (dải sáng), cạnh trước.
function tableSide(W, H, top, { wall = C.wall } = {}) {
  let s = rect(0, 0, W, H, wall);
  s += gD(rect(-10, top, W + 20, 46, C.woodLight));
  s += gD(rect(-10, top + 46, W + 20, H, C.wood));
  s += gD(rect(-10, top + 46 + (H - top) * 0.45, W + 20, H, C.woodDeep), "paperFlat");
  return s;
}

// Sân lát gạch nhìn dọc (phối cảnh) ngang tầm mắt trẻ: chân trời yH; hàng rào cây cuối sân.
function yardPersp(W, H, yH, { seed: sd = 3, far = 0.18 } = {}) {
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(W * 0.2, H * 0.15, 80, 22, T.giay, ' opacity="0.85"') + ell(W * 0.24, H * 0.12, 54, 20, T.giay), "paperFlat");
  s += hedgeRow(-20, W + 20, yH + 6, 40, sd);
  const cx = W / 2, fw = W * far;
  const pave = poly([[cx - fw / 2, yH], [cx + fw / 2, yH], [W + 300, H + 10], [-300, H + 10]]);
  s += gD(P(poly([[-10, yH], [W + 10, yH], [W + 10, H + 10], [-10, H + 10]]), C.grass), "paperFlat");
  s += gD(P(pave, "#CDB999"));
  // mạch gạch: dải ngang mỏng dần về xa, dải dọc hội tụ
  let grout = "";
  const n = 14;
  for (let i = 1; i < n; i++) {
    const t = Math.pow(i / n, 2.1);
    const y = yH + (H - yH) * t;
    const half = fw / 2 + ((W + 300 - cx) - fw / 2) * t;
    const th = 1.2 + 5 * t;
    grout += rect(cx - half, y - th / 2, half * 2, th, "#B29E7F");
  }
  for (let k = -4; k <= 4; k++) {
    const x0 = cx + (fw / 2) * (k / 4), x1 = cx + (W / 2 + 300) * (k / 4);
    grout += P(poly([[x0 - 0.6, yH], [x0 + 0.6, yH], [x1 + 3, H + 10], [x1 - 3, H + 10]]), "#B29E7F");
  }
  s += gD(grout, "paperCut");
  return s;
}
// Điểm trên mặt sân phối cảnh: t = 0 (chân trời) … 1 (mép dưới khung).
const yardY = (H, yH, t) => yH + (H - yH) * t;

// ---------------------------------------------------------------------------
// Đoạn 2: quả bóng, hạt, hạt muối trên bàn (gần đúng tỉ lệ: bóng rộng ~100 lần hạt).
function readP2() {
  const { W, H } = R32;
  const top = 500;
  let s = tableSide(W, H, top);
  s += ball(330, top + 22 - 205, 205);
  s += blueDot(760, top + 18, 4.5) + salt(784, top + 19, 2.6);
  return docLight(W, H, s);
}
// Đoạn 3: Trái Đất – Mặt Trăng đúng tỉ lệ, ba mươi vòng mờ cỡ Trái Đất ở giữa.
function readP3() {
  const { W, H } = R32;
  const D = 22.6, cy = 342, x0 = 512 - 15 * D;
  let s = starField({ W, H, stars: [[120, 120, 12, "star"], [910, 120, 12, "star"], [130, 570, 11, "star"], [900, 580, 12, "star"], [512, 80, 4, "dot"], [512, 610, 4, "dot"]] });
  let rings = "";
  for (let k = 1; k <= 29; k++) rings += pD(ring(x0 + k * D, cy, D / 2 - 1.8, D / 2 - 0.4), T.giay_lom, ' fill-rule="evenodd"');
  s += gD(rings, "paperCut", ' opacity="0.3"');
  s += earth({ cx: x0, cy, R: D / 2, night: false, clouds: false });
  s += fullMoon(x0 + 30 * D, cy, D / 8 + 0.4);
  return doc(W, H, s, { seed: 6 });
}

// Bể bơi (nhìn dọc chiều dài từ trên cao chéo xuống, đoạn 4) và nhìn nghiêng từ thành bể (Dừng lại nghĩ).
const POOL = "#5FA4C4", POOL_D = "#3F86A8", POOL_L = "#9CCBDD", DECK = "#E3D6BC", DECK_D = "#C8B796";
function readP4() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, C.grass);
  s += hedgeRow(-20, W + 20, 70, 44, 5);
  // sàn quanh bể (hình thang phối cảnh)
  s += gD(P(poly([[300, 70], [724, 70], [1024 + 160, H + 10], [-160, H + 10]]), DECK));
  const pool = poly([[380, 110], [644, 110], [880, H - 40], [144, H - 40]]);
  s += gD(P(poly([[372, 104], [652, 104], [892, H - 30], [132, H - 30]]), DECK_D), "paperFlat");
  s += gD(P(pool, POOL));
  // gợn nước: dải sáng ngắn, nhỏ dần về xa
  const rand = rng(8);
  let rip = "";
  for (let i = 0; i < 14; i++) {
    const t = 0.1 + rand() * 0.85, y = 110 + (H - 150) * t, half = 132 + 236 * t;
    const x = 512 + (rand() - 0.5) * half * 1.4, w = 20 + 60 * t;
    rip += ell(x, y, w, 2 + 3 * t, POOL_L);
  }
  s += gD(rip, "paperCut");
  s += gD(P(poly([[380, 110], [644, 110], [650, 126], [374, 126]]), POOL_D), "paperCut");
  s += ball(512, 96, 22);
  s += blueDot(512, H - 22, 7);
  return docLight(W, H, s);
}
function thinkPool() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(820, 120, 90, 24, T.giay, ' opacity="0.85"') + ell(860, 100, 60, 22, T.giay), "paperFlat");
  s += hedgeRow(-20, W + 20, 330, 48, 7);
  s += gD(rect(-10, 330, W + 20, H, C.grass), "paperFlat");
  s += gD(P(poly([[-10, 380], [W + 10, 380], [W + 10, 560], [-10, 560]]), DECK));
  s += gD(P(poly([[40, 410], [984, 410], [984, 520], [40, 520]]), DECK_D), "paperFlat");
  s += gD(P(poly([[50, 418], [974, 418], [974, 512], [50, 512]]), POOL));
  const rand = rng(4);
  let rip = "";
  for (let i = 0; i < 12; i++) rip += ell(90 + rand() * 840, 440 + rand() * 60, 26 + rand() * 30, 3, POOL_L);
  s += gD(rip, "paperCut");
  s += gD(rect(-10, 560, W + 20, H, C.grass), "paperFlat");
  s += ball(100, 418 - 46 + 6, 46);
  s += blueDot(930, 412, 7);
  return docLight(W, H, s);
}
function thinkRuler() {
  const { W, H } = R32;
  const top = 470;
  let s = tableSide(W, H, top);
  s += ball(300, top + 22 - 150, 150);
  s += gD(rect(452, top - 10, 330, 26, C.rulerDeep), "paperFlat") + gD(rect(452, top - 10, 330, 14, C.ruler), "paperCut");
  s += blueDot(800, top - 6, 6.5);
  return docLight(W, H, s);
}
function thinkRoom() {
  const { W, H } = R32;
  const floor = 520;
  let s = rect(0, 0, W, H, C.wall);
  s += gD(rect(-10, floor, W + 20, H, C.woodLight));
  s += gD(rect(-10, floor + (H - floor) * 0.5, W + 20, H, C.wood), "paperFlat");
  s += gD(rect(-10, floor - 22, W + 20, 22, mix(C.wall, C.wallDark, 0.35)), "paperFlat");
  // hai tường bên (dải sẫm hai mép) và cửa sổ trên tường sau
  s += gD(P(poly([[-10, -10], [70, -10], [70, floor + 30], [-10, floor + 60]]), mix(C.wall, C.wallDark, 0.25)));
  s += gD(P(poly([[W - 70, -10], [W + 10, -10], [W + 10, floor + 60], [W - 70, floor + 30]]), mix(C.wall, C.wallDark, 0.25)));
  s += gD(rect(430, 110, 170, 200, C.woodDeep)) + gD(rect(442, 122, 146, 176, C.sky), "paperFlat") + gD(rect(512, 122, 6, 176, C.woodDeep) + rect(442, 207, 146, 6, C.woodDeep), "paperCut");
  s += ball(70 + 90, floor + 8 - 90, 90);
  s += blueDot(W - 70 - 14, floor + 2, 7);
  return docLight(W, H, s);
}

// Đoạn 5: hai khung, trái kiểu hình trong sách (chật), phải gần đúng tỉ lệ (gần như trống).
const ROW_A = [["mercury", 16], ["venus", 26], ["earth", 27], ["mars", 20], ["jupiter", 60], ["saturn", 48], ["uranus", 34], ["neptune", 33]];
function crowded(w, h, { order = ROW_A, arch = 0, sunR = null } = {}) {
  let s = `<rect width="${w}" height="${h}" fill="${PAL.space}"/>`;
  s += starField({ W: w, H: h, stars: [[w * 0.3, h * 0.12, 9, "star"], [w * 0.85, h * 0.88, 9, "star"], [w * 0.55, h * 0.86, 4, "dot"], [w * 0.72, h * 0.14, 4, "dot"]] });
  const R = sunR ?? h * 0.62;
  s += sunArc({ cx: -R * 0.72, cy: h / 2, r: R, fromDeg: -40, toDeg: 40, rays: 7 });
  const total = order.reduce((a, [, r]) => a + 2 * r, 0);
  const x0 = R * 0.5 + 12, avail = w - x0 - 16;
  const gap = (avail - total) / (order.length - 1);
  let x = x0;
  order.forEach(([name, r], i) => {
    const t = i / (order.length - 1);
    const y = h / 2 - arch * Math.sin(Math.PI * t);
    s += planetOf(name, x + r, y, r);
    x += 2 * r + gap;
  });
  return s;
}
function sparse(w, h) {
  let s = `<rect width="${w}" height="${h}" fill="${PAL.space}"/>`;
  s += `<g opacity="0.5">${starField({ W: w, H: h, stars: [[w * 0.3, h * 0.2, 3, "dot"], [w * 0.7, h * 0.78, 3, "dot"], [w * 0.55, h * 0.3, 3, "dot"], [w * 0.2, h * 0.72, 3, "dot"]] })}</g>`;
  s += gD(cD(w * 0.12, h / 2, 9, T.vang_hoe), "paperFlat");
  s += gD(cD(w * 0.88, h / 2, 2.2, BLUE_L), "paperFlat");
  return s;
}
function readP5() {
  const { W, H } = R32;
  const gap = 18, m = 22, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  const sh = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let body = "";
  [[crowded(pw, ph, { order: ROW_A.map(([n, r]) => [n, r * 0.66]), sunR: ph * 0.42 }), m], [sparse(pw, ph), m + pw + gap]].forEach(([inner, x]) => {
    body += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="6" fill="${C.lom}" filter="url(#sh)"/>`;
    body += `<svg x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" viewBox="0 0 ${r2(pw)} ${r2(ph)}">${inner}</svg>`;
  });
  return doc(W, H, `<defs>${sh}</defs>${body}`, { seed: 6, bg: T.diep });
}
// q6 (4:3): kiểu hình trong sách, thứ tự cỡ khác và xếp hơi vồng.
const q6 = () => doc(Q43.W, Q43.H, crowded(Q43.W, Q43.H, { order: [["mercury", 20], ["venus", 30], ["earth", 32], ["mars", 24], ["jupiter", 66], ["saturn", 52], ["uranus", 40], ["neptune", 38]], arch: 70, sunR: 430 }), { seed: 4 });

// ---------------------------------------------------------------------------
// Thí nghiệm
const YH = 300;
function predYard(kind) {
  const { W, H } = R32;
  let s = yardPersp(W, H, YH);
  if (kind === "big") s += ball(512, yardY(H, YH, 0.42) - 68, 68);
  if (kind === "small") s += ball(512, YH + 10 - 8, 8);
  return docLight(W, H, s);
}
// Bước 1: sân lát gạch dài nhìn nghiêng, bóng ở đầu trái.
function yardSide(W, H, { ballX = 110, ballR = 44 } = {}) {
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(800, 110, 90, 24, T.giay, ' opacity="0.85"') + ell(840, 90, 60, 22, T.giay), "paperFlat");
  s += hedgeRow(-20, W + 20, 330, 50, 9);
  s += gD(rect(-10, 330, W + 20, H, C.grass), "paperFlat");
  s += gD(P(poly([[-10, 380], [W + 10, 380], [W + 10, 520], [-10, 520]]), "#CDB999"));
  let grout = "";
  for (let x = 30; x < W; x += 70) grout += P(poly([[x - 1.5, 380], [x + 1.5, 380], [x + 12, 520], [x + 9, 520]]), "#B29E7F");
  grout += rect(-10, 446, W + 20, 3, "#B29E7F");
  s += gD(grout, "paperCut");
  s += gD(rect(-10, 520, W + 20, H, C.grass), "paperFlat");
  s += ball(ballX, 420 - ballR + 10, ballR);
  return s;
}
const s1 = () => docLight(R85.W, R85.H, yardSide(R85.W, R85.H));
function s2() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, "#CDB999");
  let grout = "";
  for (let y = 120; y < H; y += 200) grout += rect(-10, y, W + 20, 7, "#B29E7F");
  for (let x = 330; x < W; x += 300) grout += rect(x, -10, 7, H + 20, "#B29E7F");
  s += gD(grout, "paperCut");
  s += gD(ell(290, 560, 250, 40, "#A99474", ' opacity="0.6"'), "paperCut");
  s += ball(290, 300, 270);
  s += seed(640, 560, 8) + salt(668, 562, 4.5);
  return docLight(W, H, s);
}
// Dấu chân giấy kem (cặp trái phải), từ điểm a tới điểm b trên sân phối cảnh.
function footprints(pts, size) {
  let f = "";
  pts.forEach(([x, y, sc], i) => {
    const side = i % 2 ? 1 : -1;
    const fx = x + side * size * sc * 0.55;
    f += ell(fx, y, size * 0.36 * sc, size * 0.62 * sc, T.giay, ' opacity="0.8"') + cD(fx, y - size * 0.78 * sc, size * 0.2 * sc, T.giay, ' opacity="0.8"');
  });
  return gD(f, "paperFlat");
}
function s3() {
  const { W, H } = R85;
  const yH = 70;
  let s = rect(0, 0, W, H, C.grass);
  s += hedgeRow(-20, W + 20, yH, 40, 11);
  s += gD(P(poly([[392, yH], [632, yH], [W + 120, H + 10], [-120, H + 10]]), "#CDB999"));
  let grout = "";
  for (let i = 1; i < 12; i++) {
    const t = Math.pow(i / 12, 1.6), y = yH + (H - yH) * t, half = 120 + (512 + 120 - 120) * t;
    grout += rect(512 - half, y - (1 + 3 * t) / 2, half * 2, 1 + 3 * t, "#B29E7F");
  }
  s += gD(grout, "paperCut");
  s += ball(512, yH + 30 - 18, 18);
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const t = 0.1 + (i / 11) * 0.72;
    pts.push([512, yH + (H - yH) * t, 0.35 + t * 0.9]);
  }
  s += footprints(pts, 26);
  s += gD(`<g transform="translate(512 ${H - 50}) rotate(-6)">${rect(-190, -20, 380, 40, C.ruler, ' rx="4"')}</g>`) + gD(`<g transform="translate(512 ${H - 50}) rotate(-6)">${Array.from({ length: 29 }, (_, i) => rect(-190 + 13 * (i + 1) - 1.3, -20, 2.6, i % 5 === 4 ? 16 : 9, C.rulerDeep)).join("")}</g>`, "paperCut");
  return docLight(W, H, s);
}
function s4() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, "#CDB999");
  let grout = "";
  for (let y = 90; y < H; y += 220) grout += rect(-10, y, W + 20, 7, "#B29E7F");
  for (let x = 250; x < W; x += 340) grout += rect(x, -10, 7, H + 20, "#B29E7F");
  s += gD(grout, "paperCut");
  s += ruler(110, 270, 800, 100, 0, 30);
  s += seed(150, 320, 9) + salt(150 + 160, 322, 5);
  return docLight(W, H, s);
}
function s5() {
  const { W, H } = R85;
  let s = yardPersp(W, H, 240, { seed: 13 });
  s += ball(512, 240 + 8 - 6, 6);
  // tiền cảnh: đầu thước có hạt và hạt muối
  s += gD(`<g transform="translate(250 ${H - 60}) rotate(-4)">${rect(0, -38, 700, 76, C.ruler, ' rx="5"')}</g>`) + gD(`<g transform="translate(250 ${H - 60}) rotate(-4)">${Array.from({ length: 24 }, (_, i) => rect(28 * (i + 1) - 1.5, -38, 3, i % 5 === 4 ? 30 : 18, C.rulerDeep)).join("")}</g>`, "paperCut");
  s += seed(300, H - 66, 14) + salt(420, H - 74, 8);
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q1 thẻ từ (1:1)
function q1Diameter() {
  const { W, H } = SQ;
  let s = ball(512, 512, 340);
  s += gD(rect(512 - 340, 512 - 14, 680, 28, T.do_son, ' rx="6"'));
  return docLight(W, H, s, { bg: T.giay });
}
function q1Distance() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.wall);
  s += gD(rect(-10, 600, W + 20, H, C.woodLight)) + gD(rect(-10, 800, W + 20, H, C.wood), "paperFlat");
  s += gD(rect(-10, 578, W + 20, 22, mix(C.wall, C.wallDark, 0.35)), "paperFlat");
  s += gD(rect(150, 690, 724, 14, T.giay, ' rx="7"'), "paperFlat");
  s += gD(cD(110, 660, 44, BLUE)) + gD(cD(100, 650, 18, BLUE_L), "paperCut");
  s += ball(914, 660, 44);
  return docLight(W, H, s);
}

// q3 (4:5): nền vũ trụ; bốn lựa chọn cùng nền, cùng cỡ Trái Đất, đặt theo đường chéo (trái trên → phải dưới).
const Q3_STARS = [[650, 140, 12, "star"], [150, 820, 12, "star"], [560, 420, 9, "star"], [230, 560, 8, "star"]];
const q3Base = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: Q3_STARS }), { seed: 4 });
function q3Option(kind) {
  const { W, H } = P45;
  const A = [100, 120], B = [730, 900];
  const D = 34, Re = D / 2;
  const along = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  let s = starField({ W, H, stars: Q3_STARS });
  s += earth({ cx: A[0], cy: A[1], R: Re, night: false, clouds: false });
  const moonAt = { true: [1, Re / 4], close: [(Re + Re / 4 + 4) / Math.hypot(B[0] - A[0], B[1] - A[1]), Re / 4], big_far: [1, Re * 0.75], same: [0.5, Re] }[kind];
  const [mx, my] = along(moonAt[0]);
  s += fullMoon(mx, my, Math.max(moonAt[1], 3.2));
  return doc(W, H, s, { seed: 4 });
}

// q4: đồng xu trên tờ giấy (4:3) và bốn lựa chọn (4:5)
const COIN = "#C9B27E", COIN_D = "#A8915E", COIN_L = "#E0CD9E";
const coin = (x, y, r) => gD(cD(x, y, r, COIN_D)) + gD(cD(x - r * 0.04, y - r * 0.05, r * 0.88, COIN), "paperFlat") + gD(pD(ring(x - r * 0.04, y - r * 0.05, r * 0.66, r * 0.74), COIN_D, ' fill-rule="evenodd" opacity="0.6"'), "paperCut");
const sheetTop = (x, y, w, h, rot = -3) => gD(`<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${rect(x, y, w, h, T.giay)}</g>`);
function q4() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, C.wood);
  s += gD(rect(-10, 0, 6, H, C.woodDeep) + rect(300, 0, 5, H, C.woodDeep) + rect(700, 0, 5, H, C.woodDeep), "paperCut");
  s += sheetTop(210, 110, 600, 560);
  s += coin(512, 390, 70);
  return docLight(W, H, s);
}
const yellowDisc = (x, y, r) => gD(cD(x, y, r, T.vang_hoe_deep)) + gD(cD(x - r * 0.03, y - r * 0.04, r * 0.94, T.vang_hoe), "paperFlat");
function q4Door() {
  const { W, H } = P45;
  const floor = 880;
  let s = rect(0, 0, W, H, C.wall);
  s += gD(rect(-10, floor, W + 20, H, C.woodLight)) + gD(rect(-10, floor - 18, W + 20, 18, mix(C.wall, C.wallDark, 0.35)), "paperFlat");
  const dx = 560, dw = 230, dh = 540;
  s += gD(rect(dx - 14, floor - dh - 14, dw + 28, dh + 14, C.woodDeep));
  s += gD(rect(dx, floor - dh, dw, dh, C.wood), "paperFlat");
  s += gD(rect(dx + 24, floor - dh + 26, dw - 48, dh * 0.4, C.woodLight) + rect(dx + 24, floor - dh * 0.52, dw - 48, dh * 0.44, C.woodLight), "paperCut");
  s += gD(cD(dx + dw - 30, floor - dh * 0.5, 11, T.vang_hoe_deep), "paperFlat");
  const r = 290;
  s += yellowDisc(270, floor - r, r);
  return docLight(W, H, s);
}
function q4Plate() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.wood);
  s += gD(rect(200, 0, 5, H, C.woodDeep) + rect(560, 0, 5, H, C.woodDeep), "paperCut");
  s += gD(cD(410, 300, 180, "#E9E3D6")) + gD(cD(410, 300, 128, "#F7F3EA"), "paperFlat");
  s += yellowDisc(410, 730, 180);
  return docLight(W, H, s);
}
function q4Coin() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.wood);
  s += sheetTop(110, 160, 600, 700, 2);
  s += coin(410, 380, 90) + yellowDisc(410, 640, 90);
  return docLight(W, H, s);
}
function q4Field() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.grassDeep);
  const fx = 90, fy = 70, fw = 640, fh = 884;
  s += gD(rect(fx, fy, fw, fh, C.grass), "paperFlat");
  let stripes = "";
  for (let i = 0; i < 8; i += 2) stripes += rect(fx, fy + (fh / 8) * i, fw, fh / 8, C.grassTop);
  s += gD(stripes, "paperCut");
  const line = T.giay;
  let lines = rect(fx + 14, fy + 14, fw - 28, 7, line) + rect(fx + 14, fy + fh - 21, fw - 28, 7, line) + rect(fx + 14, fy + 14, 7, fh - 28, line) + rect(fx + fw - 21, fy + 14, 7, fh - 28, line) + rect(fx + 14, fy + fh / 2 - 3.5, fw - 28, 7, line);
  lines += pD(ring(fx + fw / 2, fy + fh / 2, 84, 91), line, ' fill-rule="evenodd"');
  lines += rect(fx + fw / 2 - 150, fy + 14, 7, 130, line) + rect(fx + fw / 2 + 143, fy + 14, 7, 130, line) + rect(fx + fw / 2 - 150, fy + 137, 300, 7, line);
  lines += rect(fx + fw / 2 - 150, fy + fh - 144, 7, 130, line) + rect(fx + fw / 2 + 143, fy + fh - 144, 7, 130, line) + rect(fx + fw / 2 - 150, fy + fh - 144, 300, 7, line);
  s += gD(lines, "paperCut");
  s += `<g opacity="0.93">${yellowDisc(410, 512, 330)}</g>`;
  return docLight(W, H, s);
}

// q5 (4:5): mô hình bóng, chấm xanh, chấm xám trên giấy sáng.
function q5(kind) {
  const { W, H } = P45;
  let s = "";
  if (kind === "same_amount") {
    s += ball(150, 300, 92) + blueDot(470, 300, 15) + greyDot(690, 300, 9);
    s += ball(150, 720, 46) + blueDot(310, 720, 7.5) + greyDot(420, 720, 4.5);
  } else if (kind === "same_size") {
    s += ball(410, 230, 120) + blueDot(410, 512, 120) + greyDot(410, 794, 120);
  } else if (kind === "short_gaps") {
    s += ball(340, 512, 92) + blueDot(452, 512, 15) + greyDot(484, 512, 9);
  } else {
    s += gD(cD(-520, 512, 800, T.vang_hoe_deep)) + gD(cD(-528, 506, 760, T.vang_hoe), "paperFlat");
    s += blueDot(560, 512, 5) + greyDot(690, 512, 3.5);
  }
  return docLight(W, H, s, { bg: T.giay });
}

// Câu hỏi mở (5:2): vòng tròn vàng to tràn mép trái tờ giấy, chấm xanh li ti gần mép phải.
function openQ() {
  const { W, H } = R52;
  let s = rect(0, 0, W, H, C.wood);
  s += gD(rect(160, 0, 5, H, C.woodDeep) + rect(820, 0, 5, H, C.woodDeep), "paperCut");
  s += sheetTop(250, 40, 560, 330, -2);
  s += yellowDisc(240, 205, 190);
  s += blueDot(770, 210, 4);
  return docLight(W, H, s);
}


// q2 (4:5): bốn lựa chọn quả/hạt trên giấy sáng (vẽ, vì không có bộ ảnh CC0/PD/CC BY đồng kiểu nền trắng cho cả bốn).
function fruitCard(kind) {
  const { W, H } = P45;
  const cx = 410, cy = 540;
  let s = gD(ell(cx, cy + 250, 240, 34, "#E6DCC6"), "paperCut");
  if (kind === "lime") {
    s = gD(ell(cx, cy + 210, 230, 30, "#E6DCC6"), "paperCut");
    s += gD(ell(cx, cy, 250, 205, "#4E8A2E")) + gD(ell(cx - 8, cy - 10, 236, 190, "#6FAE3E"), "paperFlat") + gD(ell(cx - 90, cy - 80, 70, 40, "#9CCB66", ' transform="rotate(-25 320 460)"'), "paperCut");
    s += gD(cD(cx + 238, cy, 14, "#4E8A2E"), "paperFlat");
  } else if (kind === "watermelon") {
    s += gD(ell(cx, cy, 330, 270, "#2F5E2A"));
    const id = uid("clipMelon");
    let st = "";
    for (let i = -4; i <= 4; i++) st += pD(`M${cx + i * 72 - 18} ${cy - 300} Q${cx + i * 90 - 30} ${cy} ${cx + i * 72 - 18} ${cy + 300} L${cx + i * 72 + 18} ${cy + 300} Q${cx + i * 90 + 6} ${cy} ${cx + i * 72 + 18} ${cy - 300} Z`, "#5E9A45");
    s += `<defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="322" ry="262"/></clipPath></defs><g clip-path="url(#${id})">${gD(st, "paperCut")}</g>`;
    s += gD(ell(cx - 130, cy - 130, 90, 40, "#8CC46A", ' opacity="0.55" transform="rotate(-25 280 410)"'), "paperCut");
  } else if (kind === "grape") {
    s = gD(ell(cx, cy + 150, 140, 22, "#E6DCC6"), "paperCut");
    s += gD(ell(cx, cy, 150, 175, "#8FA845")) + gD(ell(cx - 6, cy - 8, 138, 162, "#B5C95E"), "paperFlat") + gD(ell(cx - 55, cy - 70, 36, 50, "#DDE8A0", ' transform="rotate(-20 355 470)"'), "paperCut");
    s += gD(rect(cx - 6, cy - 200, 12, 36, "#7A6A3A", ' rx="5"'), "paperFlat");
  } else {
    s = "";
    const rand = rng(14);
    for (let i = 0; i < 11; i++) {
      const x = 230 + (i % 3) * 180 + (rand() - 0.5) * 90, y = 300 + Math.floor(i / 3) * 140 + (rand() - 0.5) * 60, rot = rand() * 180;
      s += gD(ell(x, y, 58, 26, "#E9E1CE", ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`)) + gD(ell(x - 4, y - 4, 50, 20, "#FFFDF6", ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`), "paperFlat");
    }
  }
  return docLight(W, H, s, { bg: T.giay_lom });
}

const jobs = [
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_ruler`, thinkRuler],
  [`${L}.learn.read.read_think_room`, thinkRoom],
  [`${L}.learn.read.read_think_pool`, thinkPool],
  [`${L}.experiment.exp.exp_pred_big`, () => predYard("big")],
  [`${L}.experiment.exp.exp_pred_small`, () => predYard("small")],
  [`${L}.experiment.exp.exp_pred_gone`, () => predYard("gone")],
  [`${L}.experiment.exp.exp_s1`, s1],
  [`${L}.experiment.exp.exp_s2`, s2],
  [`${L}.experiment.exp.exp_s3`, s3],
  [`${L}.experiment.exp.exp_s4`, s4],
  [`${L}.experiment.exp.exp_s5`, s5],
  [`${L}.q1.q1_diameter`, q1Diameter],
  [`${L}.q1.q1_distance`, q1Distance],
  [`${L}.q2.q2_lime`, () => fruitCard("lime")],
  [`${L}.q2.q2_watermelon`, () => fruitCard("watermelon")],
  [`${L}.q2.q2_grape`, () => fruitCard("grape")],
  [`${L}.q2.q2_rice`, () => fruitCard("rice")],
  [`${L}.q3`, q3Base],
  [`${L}.q3.q3_true`, () => q3Option("true")],
  [`${L}.q3.q3_close`, () => q3Option("close")],
  [`${L}.q3.q3_big_far`, () => q3Option("big_far")],
  [`${L}.q3.q3_same`, () => q3Option("same")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_door`, q4Door],
  [`${L}.q4.q4_plate`, q4Plate],
  [`${L}.q4.q4_coin`, q4Coin],
  [`${L}.q4.q4_field`, q4Field],
  [`${L}.q5.q5_same_amount`, () => q5("same_amount")],
  [`${L}.q5.q5_same_size`, () => q5("same_size")],
  [`${L}.q5.q5_short_gaps`, () => q5("short_gaps")],
  [`${L}.q5.q5_big_sun`, () => q5("big_sun")],
  [`${L}.q6`, q6],
  [`${L}.open_response.open`, openQ],
];

await run(jobs, "sk102-b6");
