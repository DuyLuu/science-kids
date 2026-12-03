// SK-096 (designer 03/12, lượt 6): xuất hình giấy cắt bài 5–8 của Discoverer #12 Ánh sáng, bóng và cầu vồng theo key thật.
// Chạy từ gốc repo:  node design/illustrations/anh-sang-bong-va-cau-vong/render58.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/anh-sang-bong-va-cau-vong/svg/, JPEG vào content/images/own/anh-sang-bong-va-cau-vong/
//   không --repo: ghi vào <tmpdir>/sk096-58-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục "own" của content/images/discoverer/anh-sang-bong-va-cau-vong/<bài>.json).
// Khổ: thẻ Chơi 1:1 1024×1024; hình câu hỏi và ô Học 4:3 1024×768; thẻ xếp thứ tự 768×1024; nền bảng cycle 5:6 854×1024.
// Bóng giấy nướng sẵn (sharp vẽ filter SVG), nền giấy điệp, JPEG.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { T } from "./kit58.mjs";
import { jobs as j5 } from "./bai5.mjs";
import { jobs as j6 } from "./bai6.mjs";
import { jobs as j7 } from "./bai7.mjs";
import { jobs as j8 } from "./bai8.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const svgDir = toRepo ? path.join(REPO, "design/illustrations/anh-sang-bong-va-cau-vong/svg") : path.join(os.tmpdir(), "sk096-58-render/svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/anh-sang-bong-va-cau-vong") : path.join(os.tmpdir(), "sk096-58-render/jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });

for (const [name, , make] of [...j5, ...j6, ...j7, ...j8]) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(`${name}.jpg ${info.width}×${info.height} ${Math.round(info.size / 1024)} KB`);
}
console.log(`→ ${jpgDir}`);
