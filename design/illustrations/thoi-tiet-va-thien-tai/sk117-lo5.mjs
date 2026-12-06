// SK-117 lô 5 (designer 06/12): hai hình giấy cắt mới cho Chơi `row` của Discoverer #5 Thời tiết và thiên tai, bài 4 Lũ lụt và hạn hán.
//   arrange_streams     nước chảy xuống suối: sườn núi xanh sau cơn mưa, ba dòng suối nhỏ từ đỉnh đồi xuống chân, gộp dần; vài tảng đá và cây;
//                       mưa đã tạnh, trời xám nhạt. Bảng màu lấy từ explore_far_rain (núi #617F5D, cỏ #98BC65 → #76A04A, suối #7EA2B8).
//   arrange_river_full  sông đầy nước: cùng góc nhìn tray_river_over (đồng phẳng, rặng cây xa, trời xám có dải mây); sông nước nâu dâng sát
//                       mép bờ, bờ cỏ và cây vẫn khô, nước CHƯA tràn. Bảng màu lấy từ tray_river_over (trời #BDC2C5, mây #9CA3A9, nước #A89172).
// Cả hai: giấy cắt style E (3–6 lớp mỗi vật, bóng paperE nướng sẵn), không nét viền, không chữ, không mũi tên, không người, nhà, thuyền.
// Hai hình cũ cùng bộ (explore_far_rain, tray_river_over) là hình vẽ màu chuyển nhẹ ra từ lượt SK-063 nên nét khác; bảng màu và góc nhìn giữ cùng.
// Chạy từ gốc repo:  node design/illustrations/thoi-tiet-va-thien-tai/sk117-lo5.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/thoi-tiet-va-thien-tai/, JPEG vào content/images/own/thoi-tiet-va-thien-tai/
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const S = 1024;
const r2 = (v) => Math.round(v * 100) / 100;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const disp = (seed) => `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
const defs = (seed) => `<defs>
<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%">${disp(seed)}<feDropShadow in="d" dx="0" dy="5" stdDeviation="4" flood-color="#2A1A08" flood-opacity="0.30"/></filter>
<filter id="paperLift" x="-10%" y="-10%" width="120%" height="140%">${disp(seed)}<feDropShadow in="d" dx="0" dy="9" stdDeviation="8" flood-color="#2A1A08" flood-opacity="0.38"/></filter>
<filter id="paperFlat" x="-10%" y="-10%" width="120%" height="135%">${disp(seed)}<feDropShadow in="d" dx="0" dy="3" stdDeviation="2.5" flood-color="#2A1A08" flood-opacity="0.22"/></filter>
<filter id="paperCut" x="-10%" y="-10%" width="120%" height="120%">${disp(seed)}</filter>
</defs>`;
const g = (inner, f = "paperE") => `<g filter="url(#${f})">${inner}</g>`;
const p = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
const circle = (cx, cy, r, fill) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"/>`;
const poly = (pts) => "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L") + " Z";
function blob(pts) {
  const n = pts.length;
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d + " Z";
}
// Dải giấy theo đường cong, rộng dần từ w0 tới w1 (không dùng nét: hai mép là hai nhánh của một hình đóng).
function ribbon(pts, w0, w1) {
  const dense = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let t = 0; t < 1; t += 0.1) {
      const t2 = t * t, t3 = t2 * t;
      dense.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  dense.push(pts[pts.length - 1]);
  const L = [], R = [];
  dense.forEach((pt, i) => {
    const a = dense[Math.max(0, i - 1)], b = dense[Math.min(dense.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const w = (w0 + (w1 - w0) * (i / (dense.length - 1))) / 2;
    L.push([pt[0] - dy * w, pt[1] + dx * w]);
    R.push([pt[0] + dy * w, pt[1] - dx * w]);
  });
  return poly([...L, ...R.reverse()]);
}
function wave(y, amp, seed, n = 6, x0 = -20, x1 = S + 20) {
  const rand = rng(seed);
  const pts = [[x0, S + 20]];
  for (let i = 0; i <= n; i++) pts.push([x0 + ((x1 - x0) * i) / n, y + (rand() - 0.5) * amp]);
  pts.push([x1, S + 20]);
  return poly(pts);
}
// Cây giấy: thân, hai lớp tán tròn chồng nhau (tối ở dưới, sáng lệch lên).
function tree(x, y, h, dark, light, trunk = "#6B4A2B") {
  const r = h * 0.34;
  const tw = h * 0.07;
  return (
    g(p(poly([[x - tw, y], [x - tw * 0.7, y - h * 0.5], [x + tw * 0.7, y - h * 0.5], [x + tw, y]]), trunk), "paperFlat") +
    g(circle(x - r * 0.45, y - h * 0.62, r * 0.78, dark) + circle(x + r * 0.5, y - h * 0.6, r * 0.82, dark) + circle(x, y - h * 0.82, r, dark), "paperE") +
    g(circle(x - r * 0.2, y - h * 0.88, r * 0.55, light) + circle(x + r * 0.45, y - h * 0.68, r * 0.4, light), "paperCut")
  );
}
const rock = (x, y, s, fill) => p(poly([[x - s, y + s * 0.3], [x - s * 0.6, y - s * 0.6], [x + s * 0.2, y - s * 0.8], [x + s, y - s * 0.1], [x + s * 0.7, y + s * 0.5]]), fill);

// ---------------------------------------------------------------------------
function streams() {
  const C = { sky: "#C6D0D6", cloud: "#DCE2E4", ridgeFar: "#86A08D", ridge: "#617F5D", slope: "#5E8A4E", slopeDeep: "#4C7842", grass: "#76A04A", grassHi: "#98BC65", water: "#7EA2B8", waterHi: "#B7D4E4", rockA: "#8F918C", rockB: "#A9ACA6", dark: "#3F7A33", light: "#5C9A44" };
  let b = `<rect width="${S}" height="${S}" fill="${C.sky}"/>`;
  // mưa đã tạnh: hai dải mây xám nhạt
  b += g(p(blob([[-40, 110], [120, 70], [330, 96], [520, 70], [560, 150], [320, 190], [60, 180]]), C.cloud) + p(blob([[600, 150], [780, 108], [1000, 130], [1070, 190], [880, 230], [650, 220]]), C.cloud), "paperFlat");
  // dãy xa, rồi sườn núi
  b += g(p(poly([[-20, 440], [150, 330], [290, 380], [470, 270], [650, 370], [830, 300], [1044, 400], [1044, 760], [-20, 760]]), C.ridgeFar));
  b += g(p(poly([[-20, 520], [200, 420], [380, 470], [560, 380], [780, 450], [1044, 410], [1044, 1044], [-20, 1044]]), C.ridge));
  b += g(p(poly([[-20, 620], [210, 540], [420, 610], [640, 540], [1044, 600], [1044, 1044], [-20, 1044]]), C.slope));
  b += g(p(poly([[-20, 760], [160, 700], [300, 780], [180, 1044], [-20, 1044]]), C.slopeDeep) + p(poly([[1044, 740], [900, 700], [800, 800], [900, 1044], [1044, 1044]]), C.slopeDeep), "paperFlat");
  // chân đồi sáng
  b += g(p(wave(930, 22, 5, 7), C.grass));
  b += g(p(wave(985, 16, 9, 7), C.grassHi), "paperFlat");
  // ba dòng suối, nhỏ ở trên, gộp dần xuống chân đồi
  const A = [[300, 470], [350, 560], [300, 660], [380, 770], [440, 880], [500, 1000]];
  const B = [[560, 395], [610, 500], [560, 610], [610, 730], [570, 850], [530, 1000]];
  const Cc = [[790, 450], [740, 550], [800, 660], [700, 790], [600, 900], [545, 1010]];
  b += g(p(ribbon(A, 12, 42), C.water) + p(ribbon(B, 14, 46), C.water) + p(ribbon(Cc, 12, 44), C.water), "paperE");
  b += g(p(ribbon(A.map(([x, y]) => [x - 3, y + 4]).slice(1), 4, 14), C.waterHi) + p(ribbon(B.map(([x, y]) => [x - 3, y + 4]).slice(1), 5, 16), C.waterHi) + p(ribbon(Cc.map(([x, y]) => [x - 3, y + 4]).slice(1), 4, 15), C.waterHi), "paperCut");
  // tảng đá hai bên dòng suối
  b += g(rock(262, 640, 20, C.rockA) + rock(405, 690, 16, C.rockB) + rock(520, 560, 18, C.rockB) + rock(646, 640, 22, C.rockA) + rock(704, 700, 14, C.rockB) + rock(772, 560, 16, C.rockA) + rock(470, 900, 18, C.rockA) + rock(600, 850, 15, C.rockB), "paperFlat");
  // cây trên sườn
  b += tree(130, 760, 190, C.dark, C.light) + tree(215, 840, 150, C.dark, C.light) + tree(900, 790, 200, C.dark, C.light) + tree(960, 700, 140, C.dark, C.light) + tree(80, 600, 130, C.dark, C.light) + tree(440, 610, 120, C.dark, C.light);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${defs(7)}${b}</svg>`;
}

function riverFull() {
  const C = { sky: "#BDC2C5", cloud: "#9CA3A9", cloudLight: "#C9CED0", tree: "#517839", field: "#7BA84D", fieldHi: "#98BC65", lip: "#6F9A45", bankFace: "#7A5F3F", water: "#A89172", waterDeep: "#977A58", streak: "#D9C7A6", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = `<rect width="${S}" height="${S}" fill="${C.sky}"/>`;
  // dải mây xám chồng nhau, như trong tray_river_over
  b += g(p(blob([[-60, 40], [180, 20], [420, 60], [700, 30], [1100, 50], [1100, 150], [800, 190], [500, 150], [200, 190], [-60, 140]]), C.cloud) + p(blob([[-60, 150], [260, 120], [560, 170], [860, 130], [1100, 160], [1100, 230], [700, 260], [300, 240], [-60, 230]]), C.cloudLight), "paperFlat");
  // rặng cây xa và cánh đồng phẳng
  let crowns = "";
  const rt = rng(31);
  for (let x = -30; x < S + 50; x += 54) crowns += circle(x, 410 + rt() * 14, 34 + rt() * 22, C.tree);
  b += g(crowns + p(poly([[-20, 410], [S + 20, 410], [S + 20, 470], [-20, 470]]), C.tree), "paperFlat");
  b += g(p(poly([[-20, 440], [S + 20, 440], [S + 20, S + 20], [-20, S + 20]]), C.field));
  // dòng sông nằm ngang, nhìn từ bờ gần: bờ xa hẹp hơn, bờ gần rộng; nước nâu dâng sát mép cả hai bờ (còn một dải vách đất mỏng), chưa tràn
  const farBank = [[-20, 566], [200, 560], [420, 574], [640, 566], [860, 584], [1044, 580]];
  const nearBank = [[-20, 868], [200, 856], [420, 872], [640, 846], [860, 826], [1044, 812]];
  const shift = (pts, dy) => pts.map(([x, y]) => [x, y + dy]);
  const band = (top, bot) => poly([...top, ...bot.slice().reverse()]);
  b += g(p(band(shift(farBank, -22), shift(farBank, 6)), C.lip));
  b += g(p(band(shift(farBank, -4), shift(nearBank, 22)), C.bankFace), "paperFlat");
  b += g(p(band(shift(farBank, 10), shift(nearBank, 2)), C.water), "paperFlat");
  b += g(p(band(shift(farBank, 90), shift(nearBank, -80)), C.waterDeep), "paperCut");
  b += g(p(band(shift(nearBank, 14), [[-20, S + 20], [S + 20, S + 20]]), C.lip));
  let streaks = "";
  [[610, 150, 120], [640, 90, 560], [660, 170, 820], [700, 110, 300], [720, 200, 640], [750, 130, 140], [770, 160, 900], [800, 100, 480], [820, 120, 760]].forEach(([y, w, cx]) => {
    streaks += p(`M${r2(cx - w / 2)} ${y} Q${r2(cx)} ${y - 6} ${r2(cx + w / 2)} ${y} Q${r2(cx)} ${y + 5} ${r2(cx - w / 2)} ${y} Z`, C.streak);
  });
  b += g(streaks, "paperCut");
  // cây ở bờ xa (nhỏ) và bờ gần (to), đứng trên cỏ khô
  b += tree(90, 566, 80, C.dark, C.light) + tree(300, 560, 70, C.dark, C.light) + tree(560, 566, 76, C.dark, C.light) + tree(790, 580, 66, C.dark, C.light) + tree(960, 580, 84, C.dark, C.light);
  b += tree(160, 990, 230, C.dark, C.light) + tree(520, 1010, 150, C.dark, C.light) + tree(880, 1000, 240, C.dark, C.light);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${defs(11)}${b}</svg>`;
}

const L4 = "lu-lut-va-han-han";
const jobs = [
  [`${L4}.arrange.arrange_streams`, streams, "#C6D0D6"],
  [`${L4}.arrange.arrange_river_full`, riverFull, "#BDC2C5"],
];
const OUTBASE = path.join(os.tmpdir(), "sk117-tt-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/thoi-tiet-va-thien-tai") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/thoi-tiet-va-thien-tai") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make, bg] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: bg }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
