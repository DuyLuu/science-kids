// SK-095 (designer 02/12, lượt 6): xuất hình giấy cắt bài 6–9 của Discoverer #11 Cây sống thế nào? theo key thật.
// Chạy từ gốc repo:  node design/illustrations/cay-song-the-nao/render69.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/cay-song-the-nao/svg/, JPEG vào content/images/own/cay-song-the-nao/
//   không --repo: ghi vào <tmpdir>/sk095-69-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục "own" của content/images/discoverer/cay-song-the-nao/<bài>.json).
// Khổ: thẻ ráp 1:1 1024×1024; hình câu hỏi 4:3 1024×768; thẻ xếp thứ tự 768×1024 (~0,72:1, như #10); nền bảng Chơi
// cycle 5:6 854×1024. Bóng giấy nướng sẵn (sharp vẽ filter SVG), nền giấy điệp, JPEG.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { T } from "./kit69.mjs";
import { jobs as j6 } from "./bai6.mjs";
import { jobs as j7 } from "./bai7.mjs";
import { jobs as j8 } from "./bai8.mjs";
import { jobs as j9 } from "./bai9.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const svgDir = toRepo ? path.join(REPO, "design/illustrations/cay-song-the-nao/svg") : path.join(os.tmpdir(), "sk095-69-render/svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/cay-song-the-nao") : path.join(os.tmpdir(), "sk095-69-render/jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });

for (const [name, , make] of [...j6, ...j7, ...j8, ...j9]) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(`${name}.jpg ${info.width}×${info.height} ${Math.round(info.size / 1024)} KB`);
}
console.log(`→ ${jpgDir}`);
