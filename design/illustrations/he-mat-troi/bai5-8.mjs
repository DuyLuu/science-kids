// SK-065 đợt 2 (designer 23/11): bảy hình giấy cắt style E của bài 8 *Nhật thực và nguyệt thực*.
// Dùng bộ mảnh kit.mjs (không đổi API), màu lib.mjs. Bài 5, 6, 7 không có hình vẽ mới.
// Chạy từ gốc repo:
//   node design/illustrations/he-mat-troi/bai5-8.mjs            → JPEG vào content/images/own/he-mat-troi/
//   node design/illustrations/he-mat-troi/bai5-8.mjs --out <dir> → JPEG + SVG vào <dir> (xem thử)
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn (sharp).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { doc, PAL, T, g, path as p, circle, poly, blob, rng, mix, r2 } from "./lib.mjs";
import { starField, sunArc, earth, marker, moon } from "./kit.mjs";

const require = createRequire("/Users/buiduyluu/Documents/personal/science-kids/tools/content-cli/package.json");
const sharp = require("sharp");
const ROOT = "/Users/buiduyluu/Documents/personal/science-kids";
const outArg = process.argv.indexOf("--out");
const OUT = outArg > 0 ? path.resolve(process.argv[outArg + 1]) : path.join(ROOT, "content/images/own/he-mat-troi");
const SVG_DIR = outArg > 0 ? OUT : null;
mkdirSync(OUT, { recursive: true });

// Màu riêng của bài 8 (pha từ token)
const C = {
  shadow: "#0A0F18", // dải bóng: chàm sẫm pha than tre, tối hơn nền vũ trụ để thấy là bóng
  shadowOpacity: 0.92,
  redMoon: "#8E3B26", // đỏ nâu: do_son pha muc_bong
  redMoonDeep: "#6E2A1A", // do_son lớp dưới #6E2216 hơi nâu
};

// Dải bóng: hình thang thuôn dần (không đầu nhọn), từ x0 (nửa rộng h0) tới x1 (nửa rộng h1), trên đường y.
const shadowBand = (x0, x1, y, h0, h1) =>
  g(p(poly([[x0, y - h0], [x1, y - h1], [x1, y + h1], [x0, y + h0]]), C.shadow, ` opacity="${C.shadowOpacity}"`), "paperFlat");

// Đốm tối của bóng Mặt Trăng trên mặt Trái Đất (cắt theo quả cầu).
let clipN = 0;
const spotOnEarth = (cx, cy, R, sx, sy, sr) => {
  const id = `clipSpot${++clipN}`;
  return `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * 0.97)}"/></clipPath></defs><g clip-path="url(#${id})">${g(circle(sx, sy, sr, C.shadow, ` opacity="0.72"`), "paperFlat")}</g>`;
};

// Mặt Trăng trong bóng Trái Đất: đĩa đỏ nâu, vùng tối méo và hố nhỏ như moon() của kit, không nửa sáng.
const redMoon = (cx, cy, r) => {
  const rand = rng(7);
  const pts = [];
  const mx = cx - r * 0.3, my = cy - r * 0.2;
  for (let i = 0; i < 7; i++) {
    const a = ((360 / 7) * i + rand() * 20) * (Math.PI / 180);
    const rr = r * 0.24 * (0.75 + rand() * 0.45);
    pts.push([mx + rr * Math.cos(a), my + rr * Math.sin(a)]);
  }
  return g(circle(cx, cy, r, C.redMoon)) + g(p(blob(pts), C.redMoonDeep) + circle(cx + r * 0.42, cy + r * 0.38, r * 0.12, C.redMoonDeep), "paperCut");
};

// ---------------------------------------------------------------------------
// Ô Học: khung 4:3 (1024×768), cùng cung Mặt Trời với hai sơ đồ mẫu (samples.mjs).
const W = 1024, H = 768;
const SUN = { cx: -232, cy: 384, r: 478, fromDeg: -42, toDeg: 42, rays: 7 };
const STARS = [
  [372, 130, 13, "star"], [930, 150, 12, "star"], [880, 650, 14, "star"], [420, 640, 11, "star"],
  [540, 110, 4.5, "dot"], [990, 430, 4.5, "dot"], [700, 690, 5, "dot"], [760, 120, 4, "dot"], [360, 520, 4, "dot"],
];
const MOON_R = 34, EARTH_R = 124, Y = 384;

function explore_solar() {
  const mx = 440, ex = 690;
  const body =
    starField({ W, H, stars: STARS }) +
    sunArc(SUN) +
    shadowBand(mx, ex - EARTH_R + 14, Y, MOON_R * 0.92, 16) +
    earth({ cx: ex, cy: Y, R: EARTH_R }) +
    spotOnEarth(ex, Y, EARTH_R, ex - EARTH_R * 0.9, Y - 4, 40) +
    marker({ cx: ex, cy: Y, R: EARTH_R, deg: 187, size: 36, dim: 0.42 }) +
    moon({ cx: mx, cy: Y, r: MOON_R });
  return doc(W, H, body, { seed: 8 });
}

function explore_lunar() {
  const ex = 500, mx = 770;
  const body =
    starField({ W, H, stars: STARS }) +
    sunArc(SUN) +
    shadowBand(ex, W + 20, Y, EARTH_R * 0.96, EARTH_R * 0.6) +
    earth({ cx: ex, cy: Y, R: EARTH_R }) +
    marker({ cx: ex, cy: Y, R: EARTH_R, deg: 338, size: 38, dim: 0.3 }) +
    redMoon(mx, Y, MOON_R);
  return doc(W, H, body, { seed: 9 });
}

// ---------------------------------------------------------------------------
// Câu q4: ba thẻ lựa chọn khung 5:2 (thẻ ba lựa chọn Discoverer), cùng cung Mặt Trời, cùng cỡ vật, không nhà.
const QW = 1000, QH = 400, QY = 200, QE = 92, QM = 24;
const QSUN = { cx: -300, cy: QY, r: 390, fromDeg: -30, toDeg: 30, rays: 5, rayLen: 0.2 };
const QSTARS = [[300, 60, 11, "star"], [930, 70, 10, "star"], [880, 350, 11, "star"], [330, 345, 4, "dot"], [640, 40, 4, "dot"], [980, 220, 4, "dot"], [700, 370, 4, "dot"]];

function q4_solar() {
  const mx = 450, ex = 770;
  const body =
    starField({ W: QW, H: QH, stars: QSTARS }) +
    sunArc(QSUN) +
    shadowBand(mx, ex - QE + 12, QY, QM * 0.92, 12) +
    earth({ cx: ex, cy: QY, R: QE }) +
    spotOnEarth(ex, QY, QE, ex - QE * 0.9, QY, 28) +
    moon({ cx: mx, cy: QY, r: QM });
  return doc(QW, QH, body, { seed: 10 });
}
function q4_lunar() {
  const ex = 540, mx = 820;
  const body =
    starField({ W: QW, H: QH, stars: QSTARS }) +
    sunArc(QSUN) +
    shadowBand(ex, QW + 20, QY, QE * 0.96, QE * 0.6) +
    earth({ cx: ex, cy: QY, R: QE }) +
    redMoon(mx, QY, QM);
  return doc(QW, QH, body, { seed: 11 });
}
function q4_side() {
  const ex = 540;
  const body =
    starField({ W: QW, H: QH, stars: QSTARS.filter(([x, y]) => !(x > 640 && x < 760 && y < 120)) }) +
    sunArc(QSUN) +
    shadowBand(ex, QW + 20, QY, QE * 0.96, QE * 0.6) +
    earth({ cx: ex, cy: QY, R: QE }) +
    moon({ cx: 720, cy: 58, r: QM });
  return doc(QW, QH, body, { seed: 12 });
}

// ---------------------------------------------------------------------------
// Ô Học: ngón tay che ngọn đèn xa (chiều tối, nhìn qua vai một bạn nhỏ từ phía sau).
const SKIN = "#C98E66", SKIN_DEEP = "#A8704E", HAIR = "#2A211B", HAIR_HI = "#3B2E24";
function explore_near_far() {
  const vx = 598, vy = 470; // điểm tụ: chân cột đèn
  const wave = (y, amp, seed, n = 9) => {
    const rand = rng(seed);
    const pts = [[-20, H + 20]];
    for (let i = 0; i <= n; i++) pts.push([-20 + ((W + 40) * i) / n, y + (rand() - 0.5) * amp]);
    pts.push([W + 20, H + 20]);
    return poly(pts);
  };
  let s = "";
  // trời chiều tối: ba lớp giấy phẳng (không chuyển màu)
  s += `<rect width="${W}" height="${H}" fill="${T.cham_deep}"/>`;
  s += g(p(wave(300, 30, 3), "#33507A"), "paperFlat");
  s += g(p(wave(410, 20, 5), "#5A6E8E"), "paperFlat");
  s += g(p(wave(448, 14, 6), "#C98B5A", ` opacity="0.85"`), "paperFlat");
  s += starField({ W, H, stars: [[180, 90, 11, "star"], [860, 120, 10, "star"], [520, 70, 4, "dot"], [700, 180, 4, "dot"], [320, 210, 4, "dot"]] });
  // đồi xa và hàng cây in tối
  s += g(p(wave(462, 26, 9, 14), "#1F2E3F"));
  // ruộng cỏ và con đường làng thu nhỏ về điểm tụ
  s += g(p(wave(478, 6, 11, 6), "#2F4A36"));
  s += g(p(poly([[vx - 6, vy + 6], [vx + 6, vy + 6], [820, H + 10], [380, H + 10]]), "#7A6A50"), "paperFlat");
  s += g(p(poly([[vx - 3, vy + 8], [vx + 3, vy + 8], [640, H + 10], [560, H + 10]]), "#8E7D5E"), "paperCut");
  // cột đèn xa và quầng sáng (ngón cái sẽ che phần giữa)
  const lx = vx + 2, ly = vy - 34;
  s += g(circle(lx, ly, 46, T.vang_hoe_light, ` opacity="0.32"`), "paperCut");
  s += g(circle(lx, ly, 30, T.vang_hoe_light, ` opacity="0.6"`), "paperCut");
  s += g(p(poly([[lx - 2, ly], [lx + 2, ly], [lx + 2, vy + 4], [lx - 2, vy + 4]]), "#141B26"), "paperFlat");
  s += g(circle(lx, ly, 7, "#F7DD94"), "paperFlat");
  // cánh tay phải giơ lên từ vai (tay áo đỏ son), nắm tay và ngón cái che đèn
  s += g(p(blob([[548, H + 40], [700, H + 40], [668, 640], [640, 560], [590, 560], [590, 640]]), T.do_son));
  s += g(p(blob([[572, 590], [660, 590], [672, 530], [654, 482], [598, 478], [566, 520]]), SKIN));
  s += g(p(blob([[580, 528], [600, 510], [636, 506], [660, 520], [652, 538], [596, 542]]), SKIN_DEEP), "paperCut");
  s += g(p(blob([[584, 556], [610, 548], [650, 552], [646, 566], [600, 568]]), SKIN_DEEP), "paperCut");
  // ngón cái dựng đứng: đầu ngón đặt đúng chỗ ngọn đèn
  s += g(p(blob([[580, 496], [582, 450], [588, ly - 24], [616, ly - 26], [626, 450], [626, 496]]), SKIN));
  s += g(p(blob([[592, ly - 12], [601, ly - 20], [612, ly - 14], [610, ly + 2], [594, ly + 2]]), "#D9A27C"), "paperCut");
  // đầu và vai bạn nhỏ, nhìn từ phía sau (chỉ tóc, cổ, vai áo)
  s += g(p(blob([[60, H + 60], [120, 650], [300, 610], [470, 640], [560, H + 60]]), mix(T.do_son, "#6E2216", 0.25)));
  s += g(p(poly([[262, 640], [338, 640], [334, 586], [266, 586]]), SKIN_DEEP), "paperFlat");
  s += g(p(blob([[170, 600], [178, 470], [240, 400], [320, 392], [392, 440], [418, 540], [400, 620], [300, 640]]), HAIR), "paperLift");
  s += g(p(blob([[230, 430], [290, 404], [350, 420], [320, 452], [262, 456]]), HAIR_HI), "paperCut");
  return doc(W, H, s, { seed: 13, bg: T.cham_deep });
}

// ---------------------------------------------------------------------------
// Ô Cùng người lớn: xem nhật thực qua hộp lỗ kim, hai người quay lưng về Mặt Trời (bóng đổ về phía trước).
function explore_safe() {
  let s = "";
  const SKY = "#D6E4E2", FIELD = "#86A85C", FIELD_NEAR = "#6E9A45", TREE = T.gi_dong, TREE_DEEP = "#2F5A57";
  s += `<rect width="${W}" height="${H}" fill="${SKY}"/>`;
  // mây giấy sáng
  s += g(p(blob([[150, 150], [210, 110], [290, 120], [330, 160], [260, 180], [180, 180]]), T.giay), "paperFlat");
  s += g(p(blob([[700, 120], [770, 80], [860, 96], [890, 140], [800, 156], [720, 150]]), T.giay), "paperFlat");
  // hàng cây xa
  const rand = rng(21);
  let trees = "", treesDeep = "";
  for (let x = -40; x < W + 60; x += 70) {
    const r = 46 + rand() * 26, y = 360 - rand() * 30;
    treesDeep += circle(x + 10, y + 14, r, TREE_DEEP);
    trees += circle(x, y, r * 0.9, TREE);
  }
  s += g(treesDeep, "paperFlat") + g(trees, "paperFlat");
  s += g(p(poly([[-10, 380], [W + 10, 372], [W + 10, H + 10], [-10, H + 10]]), FIELD));
  s += g(p(blob([[-60, H + 40], [-40, 560], [300, 520], [700, 540], [W + 60, 580], [W + 60, H + 40]]), FIELD_NEAR), "paperFlat");
  // bóng hai người đổ về phía trước (Mặt Trời ở sau lưng họ, sau người xem)
  s += g(p(blob([[350, 690], [330, 560], [360, 470], [400, 470], [430, 560], [440, 690]]), "#3F6A33", ` opacity="0.55"`), "paperCut");
  s += g(p(blob([[650, 700], [640, 610], [662, 548], [690, 548], [712, 610], [716, 700]]), "#3F6A33", ` opacity="0.55"`), "paperCut");

  // Người lớn (trái), từ phía sau
  const ax = 395;
  s += g(p(poly([[ax - 52, 560], [ax - 8, 560], [ax - 12, 700], [ax - 46, 700]]), T.cham) + p(poly([[ax + 8, 560], [ax + 52, 560], [ax + 46, 700], [ax + 12, 700]]), T.cham));
  s += g(p(blob([[ax - 46, 706], [ax - 14, 700], [ax - 10, 714], [ax - 50, 716]]), T.than_tre) + p(blob([[ax + 14, 700], [ax + 46, 706], [ax + 50, 716], [ax + 10, 714]]), T.than_tre), "paperFlat");
  s += g(p(blob([[ax - 78, 580], [ax - 84, 450], [ax - 60, 392], [ax + 60, 392], [ax + 84, 450], [ax + 78, 580]]), T.gi_dong));
  s += g(p(poly([[ax - 16, 392], [ax + 16, 392], [ax + 14, 370], [ax - 14, 370]]), SKIN_DEEP), "paperFlat");
  s += g(p(blob([[ax - 46, 340], [ax - 40, 300], [ax, 282], [ax + 40, 300], [ax + 46, 340], [ax + 30, 376], [ax - 30, 376]]), "#3A2A1E"), "paperLift");
  // tay trái buông, tay phải đưa sang phải cầm hộp
  s += g(p(blob([[ax - 84, 420], [ax - 98, 520], [ax - 90, 570], [ax - 72, 566], [ax - 70, 470]]), T.gi_dong));
  s += g(circle(ax - 84, 576, 12, SKIN), "paperFlat");
  s += g(p(blob([[ax + 70, 410], [ax + 120, 450], [ax + 150, 470], [ax + 144, 492], [ax + 104, 476], [ax + 64, 450]]), T.gi_dong));
  // hộp giấy: mặt quay về phía Mặt Trời (về phía người xem) có lỗ kim nhỏ
  const bx = ax + 150, by = 430;
  s += g(p(poly([[bx, by], [bx + 92, by - 6], [bx + 92, by + 64], [bx, by + 70]]), "#B98A55"));
  s += g(p(poly([[bx + 92, by - 6], [bx + 116, by - 22], [bx + 116, by + 46], [bx + 92, by + 64]]), "#94683C"), "paperFlat");
  s += g(p(poly([[bx, by], [bx + 24, by - 16], [bx + 116, by - 22], [bx + 92, by - 6]]), "#CDA270"), "paperFlat");
  s += g(circle(bx + 46, by + 30, 4, T.than_tre), "paperCut");
  s += g(circle(bx + 8, by + 52, 12, SKIN), "paperFlat");

  // Bạn nhỏ (phải), từ phía sau, cầm tờ giấy trắng thấp ở bên trái
  const cx = 680;
  s += g(p(poly([[cx - 34, 600], [cx - 6, 600], [cx - 8, 690], [cx - 30, 690]]), SKIN_DEEP) + p(poly([[cx + 6, 600], [cx + 34, 600], [cx + 30, 690], [cx + 8, 690]]), SKIN_DEEP));
  s += g(p(blob([[cx - 34, 696], [cx - 8, 690], [cx - 6, 704], [cx - 38, 706]]), T.do_son) + p(blob([[cx + 8, 690], [cx + 34, 696], [cx + 38, 706], [cx + 6, 704]]), T.do_son), "paperFlat");
  s += g(p(blob([[cx - 44, 610], [cx - 42, 566], [cx + 42, 566], [cx + 44, 610]]), T.cham));
  s += g(p(blob([[cx - 52, 580], [cx - 58, 500], [cx - 40, 470], [cx + 40, 470], [cx + 58, 500], [cx + 52, 580]]), T.vang_hoe));
  s += g(p(poly([[cx - 12, 470], [cx + 12, 470], [cx + 10, 454], [cx - 10, 454]]), SKIN_DEEP), "paperFlat");
  s += g(p(blob([[cx - 36, 430], [cx - 30, 398], [cx, 386], [cx + 30, 398], [cx + 36, 430], [cx + 22, 458], [cx - 22, 458]]), HAIR), "paperLift");
  s += g(p(blob([[cx + 22, 410], [cx + 46, 420], [cx + 50, 452], [cx + 36, 456], [cx + 30, 430]]), HAIR), "paperFlat");
  s += g(circle(cx + 30, 414, 6, T.do_son), "paperCut");
  // tay trái đưa tờ giấy sang trái, thấp, nằm trong bóng của hộp
  s += g(p(blob([[cx - 52, 492], [cx - 76, 540], [cx - 96, 566], [cx - 84, 580], [cx - 60, 556], [cx - 40, 512]]), T.vang_hoe));
  const px = 540, py = 548;
  s += g(p(poly([[px, py], [px + 100, py - 10], [px + 112, py + 58], [px + 8, py + 70]]), T.giay), "paperLift");
  // bóng của hộp trên tờ giấy, và hình lưỡi liềm sáng nhỏ trong bóng
  s += g(p(poly([[px + 22, py + 8], [px + 88, py + 2], [px + 94, py + 50], [px + 28, py + 58]]), "#5E6A62", ` opacity="0.75"`), "paperCut");
  const lx = px + 60, ly = py + 30;
  s += `<g>${p(`M${lx - 2} ${ly - 18} A18 18 0 1 0 ${lx - 2} ${ly + 18} A13 18 0 1 1 ${lx - 2} ${ly - 18} Z`, "#F7DD94")}</g>`;
  s += g(circle(cx - 88, 580, 11, SKIN), "paperFlat");
  return doc(W, H, s, { seed: 14, bg: SKY });
}

// ---------------------------------------------------------------------------
async function toJpeg(svg, name, bg) {
  if (SVG_DIR) writeFileSync(path.join(SVG_DIR, name.replace(/\.jpg$/, ".svg")), svg);
  const file = path.join(OUT, name);
  await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: bg }).jpeg({ quality: 90, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(file);
  console.log("ghi", file);
}
const L8 = "nhat-thuc-va-nguyet-thuc";
await toJpeg(explore_solar(), `${L8}.learn.explore.explore_solar.jpg`, PAL.space);
await toJpeg(explore_lunar(), `${L8}.learn.explore.explore_lunar.jpg`, PAL.space);
await toJpeg(explore_near_far(), `${L8}.learn.explore.explore_near_far.jpg`, T.cham_deep);
await toJpeg(explore_safe(), `${L8}.learn.explore.explore_safe.jpg`, "#D6E4E2");
await toJpeg(q4_solar(), `${L8}.q4.q4_solar.jpg`, PAL.space);
await toJpeg(q4_lunar(), `${L8}.q4.q4_lunar.jpg`, PAL.space);
await toJpeg(q4_side(), `${L8}.q4.q4_side.jpg`, PAL.space);
