// SK-161 (designer 10/12, lô E1): một hình giấy cắt dọc cho thẻ order_sequence của Explorer #2 "Sinh vật sống ở đâu?"
// (ảnh thật CC0/PD/CC BY của một hòn đá đơn trên đất ẩm không tìm được sau nhiều lượt tìm Commons và Openverse).
//   06 q5.q5_stone: một hòn đá xám nằm trên đất ẩm sẫm, vài cọng cỏ non ở mép.
// Luật style E: không nét viền, không stroke, không gradient, không chữ; chiều sâu bằng lớp giấy và bóng paperE/paperFlat.
// Màu: token hoặc màu tự nhiên dịu gần bảng (xem K trong kit15.mjs).
// Chạy từ gốc repo: node design/illustrations/explorer-e1/sinh-vat-song-o-dau.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/explorer-e1/svg/, JPEG vào content/images/own/sinh-vat-song-o-dau/
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { CARD, K, T, docLight, g, P, rect, ell, rng, mix, blob, leaf, soilSection, taperRibbon, tornBand } from "../cay-song-the-nao/kit15.mjs";

const W = CARD.W, H = CARD.H; // 768×1024, thẻ dọc 0,75

function stoneCard() {
  let b = soilSection(W, H, -30, { seed: 17, grainR: 22, sky: K.soilDeep, grass: false });
  // vệt đất ẩm sẫm quanh hòn đá
  b += g(P(blob([[120, 560], [250, 430], [470, 410], [640, 500], [680, 680], [560, 800], [320, 820], [160, 740]]), K.soilDark, ' opacity="0.7"'), "paperCut");
  const stoneMid = "#8E8B84", stoneDeep = "#625F5A", stoneLight = "#A8A59D", stoneHi = "#BDBAB1";
  // hòn đá: lớp bóng dưới, thân, mặt sáng, mảng sẫm
  b += g(P(blob([[170, 640], [210, 500], [350, 430], [520, 450], [620, 560], [600, 690], [470, 750], [280, 745]]), stoneDeep), "paperCut");
  b += g(P(blob([[180, 625], [225, 505], [355, 440], [515, 458], [606, 555], [588, 675], [465, 732], [285, 727]]), stoneMid), "paperE");
  b += g(P(blob([[235, 540], [290, 478], [400, 462], [480, 485], [455, 545], [350, 585], [265, 590]]), stoneLight), "paperFlat");
  b += g(P(blob([[300, 505], [370, 480], [430, 492], [395, 520], [330, 535]]), stoneHi), "paperFlat");
  b += g(P(blob([[420, 610], [520, 585], [575, 630], [540, 690], [450, 705], [405, 660]]), mix(stoneMid, stoneDeep, 0.5)), "paperFlat");
  // vài hạt sỏi nhỏ
  const r = rng(9);
  let peb = "";
  for (const [x, y, s] of [[120, 790, 24], [655, 640, 20], [690, 760, 26], [200, 880, 22], [520, 860, 18], [90, 470, 20]]) {
    const pts = []; for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const rr = s * (0.8 + r() * 0.35); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.75]); }
    peb += P(blob(pts), r() < 0.5 ? stoneLight : stoneMid);
  }
  b += g(peb, "paperFlat");
  // cỏ non ở mép phải dưới đá
  for (const [x, y, deg, L, w] of [[560, 770, -80, 120, 24], [585, 775, -62, 100, 20], [535, 775, -102, 105, 20], [610, 782, -48, 80, 17]]) b += leaf(x, y, deg, L, w, { col: K.leaf, deep: K.leafDeep, vein: false });
  return docLight(W, H, b, { bg: K.soilDeep });
}

const jobs = [
  ["nhung-noi-song-nho-xiu.q5.q5_stone", stoneCard],
];
const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const base = path.join(os.tmpdir(), "sk161-e1-render");
const svgDir = toRepo ? path.join(process.cwd(), "design/illustrations/explorer-e1/svg") : path.join(base, "svg");
const jpgDir = toRepo ? path.join(process.cwd(), "content/images/own/sinh-vat-song-o-dau") : path.join(base, "jpg");
mkdirSync(svgDir, { recursive: true }); mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  if (/stroke=|Gradient|<text/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text`);
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log(svgDir, jpgDir);
