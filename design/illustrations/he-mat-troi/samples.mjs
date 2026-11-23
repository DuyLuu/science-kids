// SK-065 đợt 1 (designer 23/11): hai sơ đồ mẫu (bài 1 ngày và đêm, bài 4 trăng đổi hình) + bảng bộ mảnh
// + bảng kiểm khung. Bộ mảnh ở kit.mjs, màu ở lib.mjs (PAL). Chạy từ gốc repo:
//   node design/illustrations/he-mat-troi/samples.mjs --out <thư mục>   (mặc định: <tmpdir>/sk065-samples)
// Ghi .svg + .jpg (1024×768, JPEG q90, bóng giấy nướng sẵn); sharp lấy từ tools/content-cli.
// Khi vẽ hình thật cho bài: thêm script riêng (vd render.mjs) dùng kit.mjs, ghi SVG vào thư mục này
// và JPEG vào content/images/own/he-mat-troi/<bài>.<khoá>.jpg, như design/illustrations/da-va-dat.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL } from "./lib.mjs";
import { starField, sunArc, orbitBand, earth, marker, moon } from "./kit.mjs";

const require = createRequire("/Users/buiduyluu/Documents/personal/science-kids/tools/content-cli/package.json");
const sharp = require("sharp");
const outArg = process.argv.indexOf("--out");
const OUT = outArg > 0 ? path.resolve(process.argv[outArg + 1]) : path.join(os.tmpdir(), "sk065-samples");
mkdirSync(OUT, { recursive: true });

const W = 1024, H = 768;
// Vùng an toàn: phần giữa còn lại khi app cắt vuông (x 128–896) và cắt 5:2 (y 179–589).
const SUN = { cx: -232, cy: 384, r: 478, fromDeg: -42, toDeg: 42, rays: 7 };

// ---------------------------------------------------------------------------
// Bài 1 · Trái Đất tự quay: ngày và đêm. Nhìn từ trên xuống; Mặt Trời ở mép trái, nửa trái Trái Đất sáng.
// Chuỗi khung: nhà ở phía Mặt Trời (ban ngày) → trên đường ranh sáng tối (chiều tối) → phía tối (ban đêm).
// Trái Đất quay ngược chiều kim đồng hồ khi nhìn từ trên cực Bắc: góc màn hình giảm dần 180 → 90 → 0.
const E1 = { cx: 604, cy: 372, R: 148 };
const day1 = (deg, style = "house") => {
  const spin = deg - 180; // đất, mây xoay cùng nhà
  const body =
    starField({ W, H, stars: STARS1 }) +
    sunArc(SUN) +
    earth({ ...E1, spin }) +
    marker({ ...E1, deg, size: style === "dot" ? 44 : 50, style, dim: deg === 0 ? 0.3 : 0 });
  return doc(W, H, body, { seed: 3 });
};
const STARS1 = [
  [372, 118, 15, "star"], [905, 160, 12, "star"], [835, 640, 16, "star"], [405, 655, 11, "star"],
  [520, 96, 4.5, "dot"], [760, 110, 5, "dot"], [980, 420, 4.5, "dot"], [300, 560, 4, "dot"], [668, 690, 5, "dot"], [890, 300, 4, "dot"],
];

// ---------------------------------------------------------------------------
// Bài 4 · Mặt Trăng đi quanh Trái Đất: tám vị trí dọc dải quỹ đạo, nửa sáng luôn quay về Mặt Trời;
// vị trí đi trước mờ hơn (giấy trong mờ), vị trí cuối (trăng tròn, phía xa Mặt Trời) rõ nhất.
const E4 = { cx: 622, cy: 384, R: 70 };
const ORBIT4 = 160;
const moon4 = (n = 8) => {
  // thứ tự đi: ngược chiều kim đồng hồ, kết thúc ở 0° (phía đối diện Mặt Trời)
  const degs = Array.from({ length: n }, (_, i) => ((n - 1 - i) * 360) / n);
  // i = 0 là vị trí sớm nhất (mờ nhất)
  let moons = "";
  degs.forEach((d, i) => {
    const op = n === 1 ? 1 : 0.24 + (0.76 * i) / (n - 1);
    const rad = (d * Math.PI) / 180;
    moons += moon({ cx: E4.cx + ORBIT4 * Math.cos(rad), cy: E4.cy + ORBIT4 * Math.sin(rad), r: 30, opacity: Math.round(op * 100) / 100 });
  });
  const body =
    starField({ W, H, stars: STARS4 }) +
    sunArc(SUN) +
    orbitBand({ cx: E4.cx, cy: E4.cy, r: ORBIT4, w: 7 }) +
    earth({ ...E4, spin: 0 }) +
    moons;
  return doc(W, H, body, { seed: 4 });
};
const STARS4 = [
  [360, 122, 14, "star"], [935, 170, 12, "star"], [880, 650, 15, "star"], [372, 640, 11, "star"],
  [520, 120, 4.5, "dot"], [990, 420, 4.5, "dot"], [300, 470, 4, "dot"], [700, 700, 5, "dot"], [880, 330, 4, "dot"], [560, 690, 4, "dot"],
];

// ---------------------------------------------------------------------------
// Bảng bộ mảnh: từng mảnh đứng riêng để soát màu, lớp, bóng.
const kitSheet = () => {
  const KW = 1024, KH = 768;
  const body =
    starField({ W: KW, H: KH, stars: [[960, 60, 14, "star"], [980, 700, 5, "dot"], [500, 40, 4, "dot"]] }) +
    sunArc({ cx: -300, cy: 384, r: 470, fromDeg: -40, toDeg: 40, rays: 7 }) +
    earth({ cx: 360, cy: 230, R: 120, night: false }) +
    earth({ cx: 640, cy: 230, R: 120 }) +
    marker({ cx: 640, cy: 230, R: 120, deg: 270, size: 40 }) +
    moon({ cx: 880, cy: 230, r: 60 }) +
    orbitBand({ cx: 470, cy: 560, r: 130, w: 9 }) +
    moon({ cx: 340, cy: 560, r: 26, opacity: 0.35 }) +
    moon({ cx: 470, cy: 430, r: 26, opacity: 0.6 }) +
    moon({ cx: 600, cy: 560, r: 26 }) +
    orbitBand({ cx: 830, cy: 560, r: 120, ry: 70, w: 8 }) +
    earth({ cx: 830, cy: 490, R: 22, clouds: false });
  return doc(KW, KH, body, { seed: 5 });
};

// ---------------------------------------------------------------------------
async function toJpeg(svg, file) {
  writeFileSync(file.replace(/\.jpg$/, ".svg"), svg);
  await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: PAL.space }).jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toFile(file);
  return file;
}

const files = {};
files.b1_day = await toJpeg(day1(180), path.join(OUT, "bai1-ngay-dem-1-ngay.jpg"));
files.b1_dusk = await toJpeg(day1(90), path.join(OUT, "bai1-ngay-dem-2-chieu-toi.jpg"));
files.b1_night = await toJpeg(day1(0), path.join(OUT, "bai1-ngay-dem-3-dem.jpg"));
files.b1_dot = await toJpeg(day1(180, "dot"), path.join(OUT, "bai1-ngay-dem-1-ngay-cham.jpg"));
files.b4 = await toJpeg(moon4(8), path.join(OUT, "bai4-trang-doi-hinh.jpg"));
files.b4_4 = await toJpeg(moon4(4), path.join(OUT, "bai4-trang-doi-hinh-4-vi-tri.jpg"));
files.kit = await toJpeg(kitSheet(), path.join(OUT, "bo-manh.jpg"));
console.log(files);

// Chuỗi khung bài 1 trên một tờ (để xem, không phải hình cho app)
{
  const tw = 512, th = 384, gap = 16;
  const tiles = await Promise.all([files.b1_day, files.b1_dusk, files.b1_night].map((f) => sharp(f).resize(tw, th).toBuffer()));
  await sharp({ create: { width: tw * 3 + gap * 4, height: th + gap * 2, channels: 3, background: "#F0E6CF" } })
    .composite(tiles.map((t, i) => ({ input: t, left: gap + i * (tw + gap), top: gap })))
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT, "bai1-chuoi-khung.jpg"));
}

// Bảng kiểm khung: mỗi mẫu ở ba khung app (cỡ điểm iPhone ×2): trang Học 0,85:1 (332×390), kệ vuông (101×101),
// thẻ câu hỏi 5:2 (333×133). Cắt giữa như app lấp khung.
async function cropSheet(list, out) {
  const frames = [
    { name: "hoc", w: 332 * 2, h: 390 * 2 },
    { name: "ke", w: 101 * 2, h: 101 * 2 },
    { name: "the52", w: 333 * 2, h: 133 * 2 },
    { name: "vuong-lon", w: 360, h: 360 },
  ];
  const gap = 20;
  const rows = [];
  for (const f of list) {
    const parts = [];
    for (const fr of frames) parts.push(await sharp(f).resize(fr.w, fr.h, { fit: "cover", position: "centre" }).toBuffer());
    rows.push(parts);
  }
  const rowH = Math.max(...frames.map((f) => f.h));
  const width = frames.reduce((a, f) => a + f.w + gap, gap);
  const comps = [];
  rows.forEach((parts, ri) => {
    let x = gap;
    parts.forEach((buf, ci) => {
      comps.push({ input: buf, left: x, top: gap + ri * (rowH + gap) });
      x += frames[ci].w + gap;
    });
  });
  await sharp({ create: { width, height: gap + rows.length * (rowH + gap), channels: 3, background: "#F0E6CF" } })
    .composite(comps)
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log("ghi", out);
}
await cropSheet([files.b1_day, files.b1_dusk, files.b1_night], path.join(OUT, "kiem-khung-bai1.jpg"));
await cropSheet([files.b4, files.b4_4], path.join(OUT, "kiem-khung-bai4.jpg"));
