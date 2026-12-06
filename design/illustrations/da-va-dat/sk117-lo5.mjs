// SK-117 lô 5 (designer 06/12): hình giấy cắt cho Chơi mới của Discoverer #6 Đá và đất, bài 12 và bài 14 (nền `stack`).
//   bg12  nền stack 5:6 (350x420, xuất 854x1024) cho bài 12 Dưới lớp đất là gì?: dải cỏ rất mảnh sát mép trên, bốn dải ngang cao bằng nhau
//         (105 mỗi dải), màu đất phẳng nâu sẫm, nâu vàng, nâu xám, nâu đá (bảng màu bốn ô Học `explore_topsoil`…). Không rễ, giun, mảnh đá.
//   bg14  nền stack 5:6 cho bài 14 Xuống tới lõi Trái Đất: dải cỏ mảnh sát mép trên, năm dải cao bằng nhau (84 mỗi dải), nâu đất sẫm, nâu đá,
//         đỏ cam sẫm, cam vàng, vàng nhạt (bảng màu `explore_two_parts`: vỏ nâu, manti đỏ son, nhân ngoài vàng hoè, nhân trong vàng nhạt).
//         Mỗi dải là một tờ giấy phẳng, mép trên gợn nhẹ, tờ dưới đè lên tờ trên. Không chi tiết trong dải, không chữ, số, mũi tên, nét viền.
//   strip bốn thẻ vuông của bài 12: bản cắt vuông từ chính hình giấy cắt gốc `explore_topsoil`, `explore_subsoil`, `explore_broken_rock`,
//         `explore_bedrock` (mỗi hình tô rõ một dải): cắt cửa sổ vuông trong dải được tô rõ, dựng lại từ SVG ở 768 px (không phóng to ảnh JPEG).
// Chạy từ gốc repo:  node design/illustrations/da-va-dat/sk117-lo5.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/da-va-dat/, JPEG vào content/images/own/da-va-dat/; không --repo: <tmpdir>/sk117-dvd-render
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const r2 = (v) => Math.round(v * 100) / 100;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// Bóng giấy: cùng bộ bộ lọc với hình nền nuoc-ngam (design/play-ui/export/arrange-bg), mực nâu `muc_bong`.
const defs = `<defs>
<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="2.5" stdDeviation="1.8" flood-color="#5B3B17" flood-opacity="0.32"/></filter>
<filter id="paperFlat" x="-10%" y="-10%" width="120%" height="135%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="1.5" stdDeviation="1.2" flood-color="#5B3B17" flood-opacity="0.24"/></filter>
</defs>`;

// Một tờ giấy ngang: mép trên gợn nhẹ, hai bên và đáy tràn ra ngoài khung.
function band(y0, y1, fill, seed, amp = 3.2) {
  const rand = rng(seed);
  const n = 7;
  let d = `M-10 ${r2(y0)}`;
  for (let i = 1; i <= n; i++) {
    const x = -10 + (370 * i) / n;
    const y = y0 + (rand() - 0.5) * 2 * amp;
    const cx = x - 370 / n / 2;
    d += ` Q${r2(cx)} ${r2(y0 + (rand() - 0.5) * 3 * amp)} ${r2(x)} ${r2(y)}`;
  }
  d += ` V${r2(y1 + 12)} H-10 Z`;
  return `<g filter="url(#paperE)"><path d="${d}" fill="${fill}"/></g>`;
}
// Dải cỏ mảnh: một tờ giấy xanh có mép dưới gợn, thêm hàng lá cỏ nhọn trên mép trên.
function grassStrip(h, seed) {
  const rand = rng(seed);
  let blades = `M-6 ${h}`;
  let x = -6;
  while (x < 356) {
    const w = 7 + rand() * 6;
    const top = 2 + rand() * 6;
    blades += ` L${r2(x + w * 0.5)} ${r2(top)} L${r2(x + w)} ${h}`;
    x += w;
  }
  blades += ` L356 ${h + 6} L-6 ${h + 6} Z`;
  let dark = `M-6 ${h + 6}`;
  x = -6;
  while (x < 356) {
    const w = 11 + rand() * 8;
    const top = h - 3 - rand() * 4;
    dark += ` L${r2(x + w * 0.5)} ${r2(top)} L${r2(x + w)} ${h + 6}`;
    x += w;
  }
  dark += " Z";
  return `<g filter="url(#paperFlat)"><path d="${blades}" fill="#6E9A45"/></g><g filter="url(#paperFlat)"><path d="${dark}" fill="#55803A"/></g>`;
}

function stackBg(bands, grassH, bgFill, seed0) {
  const H = 420, n = bands.length, bh = H / n;
  let b = `<rect width="350" height="420" fill="${bgFill}"/>`;
  bands.forEach((fill, i) => { b += band(i * bh, (i + 1) * bh, fill, seed0 + i * 7, i === 0 ? 0 : 3.2); });
  b += grassStrip(grassH, seed0 + 99);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 420" width="350" height="420">${defs}${b}</svg>`;
}

const L12 = "duoi-lop-dat-la-gi";
const L14 = "xuong-toi-loi-trai-dat";
const bg12 = () => stackBg(["#55402C", "#C99F63", "#A08A70", "#6F4C2C"], 11, "#55402C", 12);
const bg14 = () => stackBg(["#55402C", "#7A5A3A", "#B24A2B", "#E2A52A", "#F7D978"], 11, "#55402C", 14);

// Bốn cửa sổ vuông trong hình gốc 1024: [lớp, x, y, cỡ]. y nằm trong dải được tô rõ, cách mép dải ~10 px.
const SRC = path.join(REPO, "design/illustrations/da-va-dat");
const STRIPS = [
  ["arrange_topsoil", "explore_topsoil", 640, 196, 190],
  ["arrange_subsoil", "explore_subsoil", 250, 414, 160],
  ["arrange_broken_rock", "explore_broken_rock", 420, 600, 186],
  ["arrange_bedrock", "explore_bedrock", 90, 818, 186],
];
function stripSvg(srcName, x, y, s) {
  const svg = readFileSync(path.join(SRC, `duoi-lop-dat-la-gi.learn.explore.${srcName}.svg`), "utf8");
  return svg.replace('width="1024" height="1024" viewBox="0 0 1024 1024"', `width="768" height="768" viewBox="${x} ${y} ${s} ${s}"`);
}

const OUTBASE = path.join(os.tmpdir(), "sk117-dvd-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/da-va-dat") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/da-va-dat") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });

const jobs = [
  [`${L12}.arrange.background_image`, bg12(), 854, 1024],
  [`${L14}.arrange.background_image`, bg14(), 854, 1024],
  ...STRIPS.map(([key, src, x, y, s]) => [`${L12}.arrange.${key}`, stripSvg(src, x, y, s), 768, 768]),
];
for (const [name, svg, w, h] of jobs) {
  if (filter && !name.includes(filter)) continue;
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 * (w / (name.includes("background") ? 350 : 768)) })
    .resize(w, h).flatten({ background: "#FBF6EA" }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
