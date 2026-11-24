// SK-066 (designer 23/11): hình ghép từ ảnh thật của Discoverer #8 bài 1–4. Chạy từ gốc repo sau khi `images fetch`
// đã tải các ảnh thành phần (lệnh in "chờ ghép"):  node design/illustrations/dai-duong/compose.mjs
// Luật khung (TEMPLATE.md): ô Học là khung dọc 0,8–0,89:1, nên hai ảnh xếp trên dưới, không cạnh nhau; mỗi ô nằm
// trong x 132–892 (khung 0,8 giữ x 102–922 của ảnh vuông 1024).
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const CACHE = path.join(REPO, "content/.images");
const index = JSON.parse(readFileSync(path.join(CACHE, "index.json"), "utf8")).images;
const sel = (topicLesson) => JSON.parse(readFileSync(path.join(REPO, "content/images/discoverer", `${topicLesson}.json`), "utf8")).images;

/** Ảnh đã xử lý trong cache của mục `key` (khoá đầy đủ hoặc đuôi) ở bài `topicLesson`, đi theo same_as. */
function cached(topicLesson, key) {
  let images = sel(topicLesson);
  let k = Object.keys(images).find((x) => x === key || x.endsWith("." + key));
  let e = images[k];
  while (e && e.same_as) {
    if (e.lesson) topicLesson = e.lesson;
    images = sel(topicLesson);
    k = Object.keys(images).find((x) => x === e.same_as || x.endsWith("." + e.same_as));
    e = images[k];
  }
  const hit = Object.values(index).find((v) => v.credit?.source_url === e.source_url && JSON.stringify(v.crop ?? null) === JSON.stringify(e.crop ?? null));
  if (!hit) throw new Error(`chưa fetch: ${topicLesson} ${key}`);
  return path.join(CACHE, hit.file);
}

const DIEP = "#F0E6CF";
const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5B3B17" flood-opacity="0.3"/></filter>`;
const dataUri = (buf) => `data:image/jpeg;base64,${buf.toString("base64")}`;

/** Hai ảnh xếp trên dưới trên nền điệp, 1024×1024. */
async function stacked(out, topFile, bottomFile, W = 1024, H = 1024) {
  const tw = 760, th = 420, gap = 32;
  const x0 = (W - tw) / 2, y0 = (H - 2 * th - gap) / 2;
  const a = await sharp(topFile).resize(tw, th, { fit: "cover", position: "centre" }).jpeg({ quality: 92 }).toBuffer();
  const b = await sharp(bottomFile).resize(tw, th, { fit: "cover", position: "centre" }).jpeg({ quality: 92 }).toBuffer();
  const y1 = y0 + th + gap;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${shadow}<clipPath id="ca"><rect x="${x0}" y="${y0}" width="${tw}" height="${th}" rx="10"/></clipPath><clipPath id="cb"><rect x="${x0}" y="${y1}" width="${tw}" height="${th}" rx="10"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="${DIEP}"/>
<g filter="url(#sh)"><rect x="${x0}" y="${y0}" width="${tw}" height="${th}" rx="10" fill="#fff"/><rect x="${x0}" y="${y1}" width="${tw}" height="${th}" rx="10" fill="#fff"/></g>
<image x="${x0}" y="${y0}" width="${tw}" height="${th}" href="${dataUri(a)}" clip-path="url(#ca)"/>
<image x="${x0}" y="${y1}" width="${tw}" height="${th}" href="${dataUri(b)}" clip-path="url(#cb)"/></svg>`;
  mkdirSync(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).flatten({ background: DIEP }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log("ghi", out);
}

// Bài 2 · explore_fresh_salty: trên đại dương (tray_deep_ocean), dưới hồ nước lặng (tray_lake).
await stacked(
  path.join(REPO, "content/images/composed/dai-duong/vi-sao-nuoc-bien-man.learn.explore.explore_fresh_salty.jpg"),
  cached("da-va-dat/vo-trai-dat", "tray.tray_deep_ocean"),
  cached("be-mat-trai-dat/dat-va-nuoc-tren-trai-dat", "tray.tray_lake"),
);
