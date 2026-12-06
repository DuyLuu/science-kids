// SK-117 lô 4 (designer 06/12): hình giấy cắt mới cho Chơi của Discoverer #3 Hô hấp.
//   Bài 3 · arrange_walk: đôi dép quai hậu đặt cạnh nhau trên lối đi lát gạch, nhìn từ trên xuống. Không người, không chân, không chữ,
//           không nhãn hiệu. Mỗi viên gạch là một mảnh giấy riêng, khe giữa là giấy nền lộ ra (không nét viền).
//           Đứng cạnh ba thẻ cũ (cuốn truyện, dây nhảy, đường chạy) có nét mềm hơn: màu cùng gam (nâu đất, đỏ gạch, xám xi măng).
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn trong JPEG.
// Chạy từ gốc repo:  node design/illustrations/ho-hap/sk117.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/ho-hap/svg/, JPEG vào content/images/own/ho-hap/
//   không --repo: <tmpdir>/sk117-hh-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc } from "../dai-duong/sea.mjs";
import { T, mix, g, path as P, poly, blob, r2, rng } from "../he-mat-troi/lib.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const S = 1024;
const NAU = "#8A5E3B";

/** Một chiếc dép nhìn từ trên xuống, mũi hướng lên: đế, lòng đế sáng, quai ngang và quai hậu. (cx, cy) giữa đế, L dài. */
function sandal({ cx, cy, L, rot, mirror = 1 }) {
  const prof = [[0, 0.07], [0.04, 0.12], [0.2, 0.135], [0.4, 0.14], [0.62, 0.19], [0.84, 0.195], [0.96, 0.15], [1, 0.08]];
  const halfAt = (t) => {
    for (let i = 1; i < prof.length; i++) if (t <= prof[i][0]) { const [t0, h0] = prof[i - 1], [t1, h1] = prof[i]; return (h0 + ((h1 - h0) * (t - t0)) / (t1 - t0)) * L; }
    return prof[prof.length - 1][1] * L;
  };
  const left = [], right = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const y = cy + L / 2 - t * L;
    const half = halfAt(t);
    const lean = (t - 0.5) * L * 0.03 * mirror;
    left.push([cx - half + lean, y]);
    right.unshift([cx + half + lean, y]);
  }
  const outline = [...left, ...right];
  const inner = outline.map(([x, y]) => [cx + (x - cx) * 0.8, cy + (y - cy) * 0.93 - L * 0.004]);
  const sole = mix(T.giay_lom_deep, NAU, 0.55), bed = mix(T.giay_lom, T.giay, 0.5);
  const strap = T.cham, strapDeep = T.cham_deep;
  // quai ngang qua mu bàn chân (mảnh giấy cong), quai hậu quanh gót
  const yS = cy - L * 0.04;
  const hw = L * 0.19;
  const band = P(`M${r2(cx - hw)} ${r2(yS + L * 0.06)} Q${r2(cx)} ${r2(yS - L * 0.07)} ${r2(cx + hw)} ${r2(yS + L * 0.06)} L${r2(cx + hw)} ${r2(yS + L * 0.115)} Q${r2(cx)} ${r2(yS - L * 0.015)} ${r2(cx - hw)} ${r2(yS + L * 0.115)} Z`, strap);
  const hy = cy + L * 0.3;
  const heel = P(`M${r2(cx - L * 0.14)} ${r2(hy)} Q${r2(cx)} ${r2(hy - L * 0.1)} ${r2(cx + L * 0.14)} ${r2(hy)} L${r2(cx + L * 0.14)} ${r2(hy + L * 0.04)} Q${r2(cx)} ${r2(hy - L * 0.06)} ${r2(cx - L * 0.14)} ${r2(hy + L * 0.04)} Z`, strapDeep);
  const knobs = `<circle cx="${r2(cx - hw)}" cy="${r2(yS + L * 0.09)}" r="${r2(L * 0.022)}" fill="${mix(T.vang_hoe, T.vang_hoe_light, 0.4)}"/><circle cx="${r2(cx + hw)}" cy="${r2(yS + L * 0.09)}" r="${r2(L * 0.022)}" fill="${mix(T.vang_hoe, T.vang_hoe_light, 0.4)}"/>`;
  const inside = g(P(blob(outline), sole)) + g(P(blob(inner), bed), "paperFlat") + g(heel, "paperE") + g(band, "paperE") + g(knobs, "paperCut");
  return `<g transform="rotate(${rot} ${r2(cx)} ${r2(cy)})">${inside}</g>`;
}

function sandalsOnBricks() {
  const base = mix(T.giay_lom_deep, T.chu_phu ?? "#4E4336", 0.35);
  let b = `<rect x="-20" y="-20" width="${S + 40}" height="${S + 40}" fill="${base}"/>`;
  // lối gạch: hàng gạch chữ nhật so le, mỗi viên một mảnh giấy đỏ gạch hơi khác màu
  const rand = rng(12);
  const bw = 176, bh = 84, gap = 12;
  const tones = [mix(T.do_son, NAU, 0.62), mix(T.do_son, NAU, 0.5), mix(T.do_son, NAU, 0.4), mix(NAU, T.do_son, 0.25)];
  let bricks = "";
  for (let row = 0, y = -30; y < S + 40; row++, y += bh + gap) {
    const off = row % 2 ? -(bw + gap) / 2 : 0;
    for (let x = -10 + off; x < S + 40; x += bw + gap) {
      const c = tones[Math.floor(rand() * tones.length)];
      bricks += P(poly([[x, y], [x + bw, y + (rand() - 0.5) * 3], [x + bw + (rand() - 0.5) * 3, y + bh], [x, y + bh + (rand() - 0.5) * 3]]), c);
    }
  }
  b += g(bricks, "paperFlat");
  // đôi dép: hai chiếc nằm cạnh nhau, hơi lệch, mũi hướng lên
  b += sandal({ cx: 372, cy: 520, L: 600, rot: -3, mirror: 1 });
  b += sandal({ cx: 668, cy: 500, L: 600, rot: 4, mirror: -1 });
  return seaDoc(S, S, b, { seed: 33 });
}

const L3 = "tho-khi-chay-nhay";
const jobs = [[`${L3}.arrange.arrange_walk`, sandalsOnBricks]];

const OUTBASE = path.join(os.tmpdir(), "sk117-hh-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/ho-hap/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/ho-hap") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
