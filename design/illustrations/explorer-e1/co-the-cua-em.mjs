// SK-162 (designer 10/12, lô E2): hình ô Heart của Explorer #6 "Bộ phận bên trong cơ thể" (khoá learn.explore.explore_heart).
// Thay ảnh đường máu `blood` (không thấy tim). Cùng khuôn `explore_food` (thân trên nhìn thẳng, phổi nhạt, một bộ phận tô đậm),
// nhưng giấy cắt style E: không mặt (đầu chỉ là hình giấy trơn có mái tóc), không viền, không gradient, không chữ, không mũi tên.
// Tim đỏ son ở giữa ngực, hơi lệch về bên trái của bé (bên phải hình), giữa hai lá phổi nhạt.
// Chạy từ gốc repo: node design/illustrations/explorer-e1/co-the-cua-em.mjs [--repo]
//   --repo: SVG vào design/illustrations/explorer-e1/svg/, JPEG vào content/images/own/co-the-cua-em/
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { Q43, T, docLight, g, P, mix, blob } from "../cay-song-the-nao/kit15.mjs";

const W = Q43.W, H = Q43.H;
const SKIN = "#EBCBA6", SKIN_D = "#D9B48C", SKIN_L = "#F3DABB", HAIR = "#3A302A";
const RIB = "#F6EAD2", LUNG = "#E3B9B0", LUNG_D = "#D3A29A";

function heartCard() {
  let b = "";
  // thân: vai, hai cánh tay buông, bụng
  b += g(P(blob([[270, 768], [262, 520], [285, 330], [360, 300], [664, 300], [740, 330], [762, 520], [754, 768]]), SKIN_D), "paperE");
  b += g(P(blob([[330, 768], [322, 520], [345, 320], [400, 298], [624, 298], [680, 320], [702, 520], [694, 768]]), SKIN), "paperE");
  // cánh tay (mảnh giấy dài hai bên, hơi sẫm hơn thân)
  b += g(P(blob([[262, 768], [268, 420], [300, 318], [345, 330], [330, 520], [326, 768]]), SKIN_D), "paperE");
  b += g(P(blob([[762, 768], [756, 420], [724, 318], [679, 330], [694, 520], [698, 768]]), SKIN_D), "paperE");
  // cổ + đầu trơn (không mặt) + tóc
  b += g(P(blob([[460, 330], [468, 250], [556, 250], [564, 330], [512, 350]]), SKIN_D), "paperE");
  b += g(P(blob([[400, 150], [420, 60], [512, 30], [604, 60], [624, 150], [600, 235], [512, 262], [424, 235]]), SKIN_L), "paperE");
  b += g(P(blob([[392, 140], [412, 52], [512, 18], [612, 52], [632, 140], [590, 100], [512, 84], [434, 100]]), HAIR), "paperFlat");
  // lồng ngực nhạt: ba cặp xương sườn là dải giấy sáng
  for (const [y, hw] of [[392, 170], [436, 178], [480, 182], [524, 176]]) {
    b += g(P(blob([[512 - hw, y + 12], [512 - hw + 14, y - 6], [512, y - 10], [512 + hw - 14, y - 6], [512 + hw, y + 12], [512 + hw - 14, y + 20], [512, y + 10], [512 - hw + 14, y + 20]]), RIB, ' opacity="0.55"'), "paperFlat");
  }
  // hai lá phổi nhạt
  b += g(P(blob([[392, 372], [440, 350], [488, 372], [500, 470], [492, 560], [430, 580], [380, 560], [366, 470]]), LUNG, ' opacity="0.8"'), "paperFlat");
  b += g(P(blob([[632, 372], [584, 350], [536, 372], [524, 470], [532, 560], [594, 580], [644, 560], [658, 470]]), LUNG, ' opacity="0.8"'), "paperFlat");
  b += g(P(blob([[400, 420], [440, 400], [470, 430], [474, 520], [430, 548], [392, 520]]), LUNG_D, ' opacity="0.35"'), "paperFlat");
  // tim: lớp dưới đỏ sẫm, thân đỏ son, mạch chủ nhỏ, mảng sáng
  // tim một khối tròn hơi nghiêng, đáy nhọn mềm (to hơn ~20 %), một cung động mạch nối liền đỉnh tim
  const base = [[0, 80], [-40, 42], [-66, -2], [-62, -44], [-30, -60], [4, -52], [40, -60], [70, -34], [68, 8], [38, 48]];
  const heart = (dx, dy) => blob(base.map(([x, y]) => { const a = -0.3, c = Math.cos(a), s2 = Math.sin(a), X = x * 1.2, Y = y * 1.2; return [545 + dx + X * c - Y * s2, 470 + dy + X * s2 + Y * c]; }));
  const center = [[566, 425], [562, 392], [544, 368], [518, 362], [496, 376]];
  const arc = (dx, dy, w) => {
    const L = [], R = [];
    center.forEach(([x, y], i) => {
      const [x0, y0] = center[Math.max(0, i - 1)], [x1, y1] = center[Math.min(center.length - 1, i + 1)];
      const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, ww = w * (1 - 0.3 * i / (center.length - 1));
      L.push([x + dx + nx * ww, y + dy + ny * ww]); R.unshift([x + dx - nx * ww, y + dy - ny * ww]);
    });
    return blob([...L, ...R]);
  };
  b += g(P(arc(6, 8, 19), "#6E2216"), "paperCut");
  b += g(P(arc(0, 0, 19), "#8E2E20"), "paperE");
  b += g(P(heart(7, 10), "#6E2216"), "paperCut");
  b += g(P(heart(0, 0), "#A93A27"), "paperE");
  return docLight(W, H, b, { bg: T.diep });
}

const jobs = [["co-the-cua-em.explore_heart", heartCard]];
const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const toRepo = process.argv.includes("--repo");
const base = path.join(os.tmpdir(), "sk162-ct-render");
const svgDir = toRepo ? path.join(process.cwd(), "design/illustrations/explorer-e1/svg") : path.join(base, "svg");
const jpgDir = toRepo ? path.join(process.cwd(), "content/images/own/co-the-cua-em") : path.join(base, "jpg");
mkdirSync(svgDir, { recursive: true }); mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  const svg = make();
  if (/stroke=|Gradient|<text/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text`);
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const out = path.join(jpgDir, name === "co-the-cua-em.explore_heart" ? "body-heart.jpg" : `${name}.jpg`);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log(svgDir, jpgDir);
