// SK-105 (designer 2, 04/12, lượt 7): hai hình ghép ảnh thật của bài 5 và bài 7 (khung đoạn đọc 3:2, 1024×683).
// Ảnh thành phần lấy theo `composed.parts` trong file chọn ảnh (đã mở trang gốc kiểm giấy phép); tải bản thu nhỏ
// 1600 px của Commons (Special:FilePath) vào thư mục tạm rồi ghép trên nền giấy điệp, bóng giấy nướng sẵn.
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/compose57.mjs
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const TMP = path.join(os.tmpdir(), "sk105-compose57");
mkdirSync(TMP, { recursive: true });
const UA = { "User-Agent": "ScienceKidsDesign/0.1 (illustration research)" };
const DIEP = "#F0E6CF";
const W = 1024, H = 683;

const entry = (lesson, key) => JSON.parse(readFileSync(path.join(REPO, "content/images/scientist/khi-hau-tren-trai-dat", `${lesson}.json`), "utf8")).images[key];
async function part(p) {
  const name = decodeURIComponent(p.source_url.split("/wiki/File:")[1]);
  const f = path.join(TMP, name.replace(/[^A-Za-z0-9._-]/g, "_"));
  if (!existsSync(f)) {
    const r = await fetch(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=1600`, { headers: UA });
    if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
    writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return f;
}
const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#5B3B17" flood-opacity="0.3"/></filter>`;
const uri = (b) => `data:image/jpeg;base64,${b.toString("base64")}`;

/** boxes: [[x, y, w, h, file, position]] */
async function compose(out, boxes) {
  let defs = shadow, back = "", imgs = "";
  for (const [i, [x, y, w, h, file, pos, cut]] of boxes.entries()) {
    let img = sharp(file);
    if (cut) {
      const m = await sharp(file).metadata();
      img = sharp(file).extract({ left: Math.round(cut[0] * m.width), top: Math.round(cut[1] * m.height), width: Math.round(cut[2] * m.width), height: Math.round(cut[3] * m.height) });
    }
    const b = await img.resize(Math.round(w), Math.round(h), { fit: "cover", position: pos ?? "centre" }).jpeg({ quality: 92 }).toBuffer();
    defs += `<clipPath id="c${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>`;
    back += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff"/>`;
    imgs += `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${uri(b)}" clip-path="url(#c${i})" preserveAspectRatio="none"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="${DIEP}"/><g filter="url(#sh)">${back}</g>${imgs}</svg>`;
  mkdirSync(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).flatten({ background: DIEP }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log("ghi", out);
}

const P = 16, G = 14;
// Bài 5 đoạn 1: trên đồi cát Erg Chebbi (Xa-ha-ra), dưới thung lũng khô Bull Pass (châu Nam Cực); cùng chiều ngang.
{
  const e = entry("sa-mac-hinh-thanh", "learn.read.read_p1");
  const [a, b] = await Promise.all(e.composed.parts.map(part));
  const hh = (H - 2 * P - G) / 2;
  await compose(path.join(REPO, e.composed.file), [[P, P, W - 2 * P, hh, a, "centre"], [P, P + hh + G, W - 2 * P, hh, b, "centre"]]);
}
// Bài 7 đoạn 5: trái xương rồng ống đàn (châu Mỹ), phải đại kích thân cột (châu Phi); đặt cạnh nhau vì hai cây cao.
// Cắt bỏ khung phim đen của ảnh NPS; cắt bỏ phần trái ảnh đại kích (có một chiếc xe nhỏ ở xa).
{
  const e = entry("khi-hau-va-su-song", "learn.read.read_p5");
  const [a, b] = await Promise.all(e.composed.parts.map(part));
  const ww = (W - 2 * P - G) / 2;
  await compose(path.join(REPO, e.composed.file), [[P, P, ww, H - 2 * P, a, "centre", [0.03, 0.02, 0.47, 0.94]], [P + ww + G, P, ww, H - 2 * P, b, "centre", [0.21, 0.222, 0.79, 0.778]]]);
}
