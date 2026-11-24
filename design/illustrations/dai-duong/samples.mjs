// SK-066 đợt 1 (designer 23/11): hai sơ đồ mẫu giấy cắt của Discoverer #8 Đại dương (theo ticket mục E
// "Xem mẫu trước"): bài 1 `explore_trench` (mặt cắt đáy biển) và bài 5 `explore_light` (các lớp sáng tối)
// + tờ kiểm khung. Bộ mảnh biển ở sea.mjs; helpers dùng lại từ ../he-mat-troi/lib.mjs. Chạy từ gốc repo:
//   node design/illustrations/dai-duong/samples.mjs --out <thư mục>   (mặc định: <tmpdir>/sk066-samples)
// Ghi .svg + .jpg (1024×768, JPEG q90, bóng giấy nướng sẵn); sharp lấy từ tools/content-cli.
// Khung 1024×768 nhưng ô Học là khung dọc 0,8–0,89:1 (cắt giữa, lấp khung): mọi chủ thể nằm trong
// x 210–800 (khung 0,8 giữ x 205–819). Hai bên chỉ là phần kéo dài (đất liền, đáy phẳng, nước).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { T, SEA, seaDoc, waterBands, surfaceStrip, waveSurface, seabed, mountainPts, hill, tree, sunShafts, seaweedClump, fishSchool, squid, anglerGlow } from "./sea.mjs";

const require = createRequire("/Users/buiduyluu/Documents/personal/science-kids/tools/content-cli/package.json");
const sharp = require("sharp");
const outArg = process.argv.indexOf("--out");
const OUT = outArg > 0 ? path.resolve(process.argv[outArg + 1]) : path.join(os.tmpdir(), "sk066-samples");
mkdirSync(OUT, { recursive: true });

const W = 1024, H = 768;
const W_ = SEA.water;

// ---------------------------------------------------------------------------
// Bài 1 · explore_trench: mặt cắt đáy biển, nhìn ngang, kéo cao. Trái → phải: đất liền (đồi, bãi cát) → thềm
// nông → dốc → đồng bằng sâu → núi ngầm → đảo núi lửa → vực hẹp rất sâu. Nước là các lớp ngang, càng sâu càng sẫm,
// nên thềm nằm trong nước sáng, đồng bằng trong nước chàm, đáy vực trong nước gần đen.
const SURF = 150;
// Khung dọc 0,8 giữ x 205–819: đất liền 205–262 (đồi 212–248), thềm 274–340, dốc 338–366, đồng bằng 366–470 (tiếp giữa các núi),
// núi ngầm 466–566, đảo 586–712, vực 738–796. Bên trái 205 là đất liền kéo dài, bên phải 819 là đáy phẳng kéo dài.
const PLAIN = 388;
const TRENCH_PROFILE = [
  // đất liền và bãi cát
  [150, 112], [234, 112], [248, 118], [262, 138], [274, 156],
  // thềm nông thoai thoải
  [292, 163], [314, 173], [336, 184],
  // mép thềm, dốc
  [342, 194], [348, 240], [354, 300], [360, 350], [368, PLAIN - 6],
  // đồng bằng sâu, phẳng, rộng
  [380, PLAIN], [470, PLAIN + 1],
  // núi ngầm nhọn đỉnh (đỉnh còn dưới mặt nước)
  ...mountainPts({ cx: 516, base: PLAIN + 1, half: 50, peak: 262, p: 1.25 }),
  [588, PLAIN + 2],
  // đảo núi lửa: sườn dốc, đỉnh tròn nhô khỏi mặt nước
  ...mountainPts({ cx: 650, base: PLAIN + 2, half: 64, peak: 104, top: 26, p: 1.5 }),
  // vực hẹp rất sâu
  [738, PLAIN + 3], [746, 470], [754, 580], [762, 670], [768, 710], [778, 712], [784, 676], [789, 590], [793, 480], [798, PLAIN + 4],
  // đáy phẳng tiếp sang phải (ngoài khung dọc)
  [822, PLAIN + 4], [1060, PLAIN + 4],
];

function trench() {
  const bands = [[SURF, W_[0]], [206, W_[1]], [258, W_[2]], [312, W_[3]], [366, W_[4]], [480, W_[5]], [600, W_[6]]];
  const body =
    waterBands({ W, H, bands, x0: 230 }) +
    surfaceStrip({ x0: 268, x1: W + 20, y: SURF }) +
    hill({ x: 230, y: 114, w: 36, h: 36 }) +
    hill({ x: 100, y: 114, w: 120, h: 70 }) +
    seabed({ W, H, profile: TRENCH_PROFILE, sandUntil: 346, grassZones: [[-40, 246], [600, 700]], yGrass: 140 }) +
    tree({ x: 634, y: 118, s: 18 }) +
    tree({ x: 653, y: 108, s: 22 }) +
    tree({ x: 671, y: 120, s: 16 });
  return seaDoc(W, H, body, { seed: 8 });
}

// ---------------------------------------------------------------------------
// Bài 5 · explore_light: một cột nước từ mặt biển xuống sâu. Mặt nước có sóng giấy; tia nắng ngắn dần, mờ dần,
// tắt trước lớp chàm. Lớp trên: rong mơ nổi, đàn cá nhỏ. Lớp giữa: một con mực nhạt màu. Lớp dưới cùng: chỉ một
// chấm sáng (cá lồng đèn chìm vào nền).
function light() {
  const top = 92;
  const bands = [[top, W_[0]], [190, W_[1]], [282, W_[2]], [372, W_[3]], [462, W_[4]], [556, W_[5]], [648, W_[6]]];
  // lớp nước đầu tiên chính là tờ sóng phía trước (cùng màu), các lớp sau đè lên
  const body =
    waveSurface({ x0: -20, x1: W + 20, y: top, len: 92, amp: 10, front: W_[0], H: 200 }) +
    waterBands({ W, H, bands: bands.slice(1), amp: 4, deepFrom: 2, seed: 41, flatFirst: false }) +
    sunShafts({
      y0: top + 10,
      rays: [[262, 250], [352, 205], [442, 232], [532, 170], [622, 196], [708, 142]],
      slant: 0.2,
      w: 30,
      opacity: 0.55,
    }) +
    seaweedClump({ x: 330, y: top + 40, s: 1.25, seed: 9 }) +
    fishSchool({
      x: 610, y: 238, dir: -1, s: 1.15,
      spots: [[0, 0, 1], [36, -22, 0.9], [44, 18, 0.95], [78, -4, 0.85], [84, 34, 0.8], [116, -26, 0.8], [122, 14, 0.75]],
    }) +
    squid({ x: 470, y: 418, s: 1, rot: 32 }) +
    anglerGlow({ x: 600, y: 706, s: 1, bg: W_[6], dir: 1 });
  return seaDoc(W, H, body, { seed: 9 });
}

// ---------------------------------------------------------------------------
async function toJpeg(svg, file) {
  writeFileSync(file.replace(/\.jpg$/, ".svg"), svg);
  await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toFile(file);
  console.log("ghi", file);
  return file;
}

const files = {
  trench: await toJpeg(trench(), path.join(OUT, "bai1-explore_trench-mat-cat-day-bien.jpg")),
  light: await toJpeg(light(), path.join(OUT, "bai5-explore_light-lop-sang-toi.jpg")),
};

// ---------------------------------------------------------------------------
// Tờ kiểm khung. Mỗi mẫu một hàng: ảnh nguyên 4:3 có vạch các khung cắt, rồi bốn khung app cắt giữa, lấp khung:
// ô Học dọc 0,8:1 và 0,89:1 (iPhone 16), vuông (kệ Chơi, thẻ thưởng), 5:2 (thẻ lựa chọn).
async function checkSheet(list, out) {
  const RH = 420; // chiều cao hàng
  const frames = [
    { name: "doc 0,8:1 (o Hoc)", a: 0.8 },
    { name: "doc 0,89:1 (o Hoc)", a: 0.89 },
    { name: "vuong", a: 1 },
    { name: "5:2", a: 2.5 },
  ];
  const gap = 24, labelH = 64;
  const fullW = Math.round((RH * W) / H);
  const cell = (a) => (a >= 1.5 ? { w: 560, h: Math.round(560 / a) } : { w: Math.round(RH * a), h: RH });
  const width = gap + fullW + gap + frames.reduce((s, f) => s + cell(f.a).w + gap, 0);
  const rowH = labelH + RH + gap;
  const comps = [];
  let labels = "";
  for (const [ri, f] of list.entries()) {
    const top = gap + ri * rowH + labelH;
    // ảnh nguyên + vạch khung cắt
    const sx = fullW / W, sy = RH / H;
    const guide = (x0, y0, x1, y1, c, dash = "") => `<rect x="${(x0 * sx).toFixed(1)}" y="${(y0 * sy).toFixed(1)}" width="${((x1 - x0) * sx).toFixed(1)}" height="${((y1 - y0) * sy).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.5" ${dash}/>`;
    const cut = (a) => {
      const w = Math.min(W, H * a), h = Math.min(H, W / a);
      return [(W - w) / 2, (H - h) / 2, (W + w) / 2, (H + h) / 2];
    };
    const ov = `<svg xmlns="http://www.w3.org/2000/svg" width="${fullW}" height="${RH}">${guide(...cut(0.8), "#A93A27")}${guide(...cut(0.89), "#E2A52A", 'stroke-dasharray="10 6"')}${guide(...cut(1), "#FBF6EA", 'stroke-dasharray="4 6"')}${guide(...cut(2.5), "#3F7A33")}</svg>`;
    const full = await sharp(f).resize(fullW, RH).composite([{ input: Buffer.from(ov) }]).toBuffer();
    comps.push({ input: full, left: gap, top });
    labels += `<text x="${gap}" y="${top - 38}" font-family="Helvetica" font-size="20" font-weight="bold" fill="#1E1B18">${path.basename(f)}</text>`;
    labels += `<text x="${gap}" y="${top - 10}" font-family="Helvetica" font-size="17" fill="#4E4336">nguyen 4:3 · vach do 0,8 · vang 0,89 · trang vuong · xanh 5:2</text>`;
    let x = gap + fullW + gap;
    for (const fr of frames) {
      const c = cell(fr.a);
      const buf = await sharp(f).resize(c.w, c.h, { fit: "cover", position: "centre" }).toBuffer();
      comps.push({ input: buf, left: x, top });
      labels += `<text x="${x}" y="${top - 10}" font-family="Helvetica" font-size="18" fill="#4E4336">${fr.name}</text>`;
      x += c.w + gap;
    }
  }
  const height = gap + list.length * rowH;
  const labelSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${labels}</svg>`;
  await sharp({ create: { width, height, channels: 3, background: T.diep } })
    .composite([...comps, { input: Buffer.from(labelSvg), left: 0, top: 0 }])
    .jpeg({ quality: 86 })
    .toFile(out);
  console.log("ghi", out);
}
await checkSheet([files.trench, files.light], path.join(OUT, "kiem-khung-mau.jpg"));
