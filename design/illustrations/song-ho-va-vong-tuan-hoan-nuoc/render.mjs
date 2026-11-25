// SK-068 đợt 2 (designer 24/11): xuất mọi hình giấy cắt của Discoverer #10 Sông, hồ và vòng tuần hoàn nước theo key thật.
// Chạy từ gốc repo:  node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/render.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/svg/, JPEG vào content/images/own/song-ho-va-vong-tuan-hoan-nuoc/
//   không --repo: ghi vào <tmpdir>/sk068-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục "own" của file chọn ảnh). Khổ: ô Học 1024×1024 (chủ thể trong x 157–867);
// thẻ xếp thứ tự 768×1024 (thẻ ~0,72:1); hình câu hỏi q4 và thẻ từ 1024×768.
// Cảnh ở scenes.mjs; bộ mảnh ở river.mjs. Hai mẫu đợt 1 (samples.mjs) nay xuất từ đây dưới tên thật; mau.* đã bỏ.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, existsSync, unlinkSync, readdirSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDefs } from "../dai-duong/sea.mjs";
import { RV, T } from "./river.mjs";
import { cycleScene, groundwaterScene, riverJourney, riverPath, redSoilField, waterfallSteps, waterfallGrownUp, layeredWall, canyonCard, muddyRiver, jarScene, lakeGrownUp, wetlandScene, wellTop } from "./scenes.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const L1 = "song-bat-dau-tu-dau", L2 = "thac-nuoc-va-hem-nui", L3 = "song-boi-dat", L4 = "ho-dam-va-vung-ngap-nuoc";
const L5 = "nuoc-ngam", L6 = "vong-tuan-hoan-cua-nuoc";
const SQ = [1024, 1024], CARD = [768, 1024], Q43 = [1024, 768];

/** Tài liệu SVG cỡ W×H nhìn vào vùng (vx, vy) của thân vẽ (để cắt riêng bản 4:3, bản thẻ dọc từ một cảnh 1024 vuông). */
function doc([W, H], body, { vx = 0, vy = 0, seed = 68, bg = RV.sky } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${vx} ${vy} ${W} ${H}">${seaDefs(seed)}<rect x="${vx - 20}" y="${vy - 20}" width="${W + 40}" height="${H + 40}" fill="${bg}"/>${body}</svg>`;
}
const gw = (o) => groundwaterScene(o);
/** Tài liệu SVG cỡ W×H phóng to vùng (vx, vy, vw, vh) của thân vẽ (vw/vh cùng tỉ lệ W/H). */
function docZoom([W, H], body, [vx, vy, vw, vh], { seed = 68, bg = RV.sky } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${vx} ${vy} ${vw} ${vh}">${seaDefs(seed)}<rect x="${vx - 20}" y="${vy - 20}" width="${vw + 40}" height="${vh + 40}" fill="${bg}"/>${body}</svg>`;
}

const jobs = [
  // Bài 1 · đường đi của dòng sông
  [`${L1}.q4`, () => doc(Q43, riverJourney(...Q43, "peak"))],
  [`${L1}.q4.q4_source`, () => doc(CARD, riverPath(...CARD, "source"))], // SK-068 tester vòng 2: bốn thẻ cùng một phong cảnh
  [`${L1}.q4.q4_streams`, () => doc(CARD, riverPath(...CARD, "streams"))], // SK-068 tester vòng 2: bốn thẻ cùng một phong cảnh
  [`${L1}.q4.q4_plain`, () => doc(CARD, riverPath(...CARD, "plain"))], // SK-068 tester vòng 2: bốn thẻ cùng một phong cảnh
  [`${L1}.q4.q4_mouth`, () => doc(CARD, riverPath(...CARD, "mouth"))], // SK-068 tester vòng 2: bốn thẻ cùng một phong cảnh
  // Bài 2 · thác, hẻm núi
  [`${L2}.learn.explore.explore_steps`, () => doc(SQ, waterfallSteps())],
  [`${L2}.vocab.wear_away`, () => doc(Q43, waterfallSteps(), { vy: 200 })],
  [`${L2}.learn.explore.explore_grown_up`, () => doc(SQ, waterfallGrownUp())],
  [`${L2}.q4`, () => doc(Q43, layeredWall(...Q43))],
  [`${L2}.q4.q4_shallow`, () => doc(CARD, canyonCard(...CARD, 0))],
  [`${L2}.q4.q4_deeper`, () => doc(CARD, canyonCard(...CARD, 1))],
  [`${L2}.q4.q4_deep`, () => doc(CARD, canyonCard(...CARD, 2))],
  // Bài 3 · sông nước nâu, lọ nước bùn lắng
  [`${L3}.q4`, () => doc(Q43, muddyRiver(...Q43))],
  [`${L3}.q4.q4_cloudy`, () => doc(CARD, jarScene(...CARD, "cloudy"))],
  [`${L3}.q4.q4_settling`, () => doc(CARD, jarScene(...CARD, "settling"))],
  [`${L3}.q4.q4_clear`, () => doc(CARD, jarScene(...CARD, "clear"))],
  [`${L3}.vocab.settle`, () => doc(Q43, jarScene(...Q43, "clear"))],
  [`${L3}.w2`, () => doc(Q43, redSoilField(...Q43))], // SK-068 tester vòng 2 lỗi 5: thay ảnh đất đỏ mượn 499×228
  // Bài 4 · bờ hồ, vùng ngập nước qua mùa
  [`${L4}.learn.explore.explore_grown_up`, () => doc(SQ, lakeGrownUp())],
  [`${L4}.q4`, () => doc(Q43, wetlandScene(...Q43, "mid"))],
  [`${L4}.q4.q4_full`, () => doc(CARD, wetlandScene(...CARD, "full"))],
  [`${L4}.q4.q4_lower`, () => doc(CARD, wetlandScene(...CARD, "lower"))],
  [`${L4}.q4.q4_pools`, () => doc(CARD, wetlandScene(...CARD, "pools"))],
  // Bài 5 · lát cắt nước ngầm (mẫu đã duyệt)
  [`${L5}.learn.explore.explore_soak`, () => doc(SQ, gw({}))],
  [`${L5}.vocab.soak`, () => doc(Q43, gw({}), { vy: 120 })],
  [`${L5}.learn.explore.explore_groundwater`, () => doc(SQ, gw({ seep: false, zoom: true }))],
  [`${L5}.vocab.groundwater`, () => doc(Q43, gw({ rain: "none", seep: false, zoom: true }), { vy: 200 })],
  [`${L5}.q4`, () => doc(Q43, gw({ rain: "none", seep: false, glintStream: false }), { vy: 160 })],
  [`${L5}.q4.q4_rain`, () => doc(CARD, gw({ rain: "full", seep: false, spot: "rain" }))],
  [`${L5}.q4.q4_soak`, () => doc(CARD, gw({ rain: "last", seep: false, spot: "soak" }))],
  [`${L5}.q4.q4_deep`, () => doc(CARD, gw({ rain: "none", seep: false, spot: "deep", sunX: 790 }))],
  [`${L5}.vocab.well`, () => doc(Q43, wellTop(...Q43))],
  // SK-068 tester vòng 2: thẻ từ spring (bài 1 và bài 5) là giấy cắt chân đồi có nước ngầm chảy ra thành suối (ảnh Cave Spring không thấy nước)
  [`${L5}.vocab.spring`, () => docZoom(Q43, gw({ rain: "none", seep: false }), [420, 372, 576, 432])],
  [`${L5}.q4.q4_spring`, () => doc(CARD, gw({ rain: "none", seep: false, spot: "spring", sunX: 790 }))],
  // Bài 6 · vòng tuần hoàn (mẫu đã duyệt; thêm hồ nhỏ, vũng nước theo brief)
  [`${L6}.learn.explore.explore_cycle`, () => doc(SQ, cycleScene(...SQ, "all"))],
  [`${L6}.vocab.water_cycle`, () => doc(Q43, cycleScene(...Q43, "all"))],
  [`${L6}.learn.explore.explore_evaporate`, () => doc(SQ, cycleScene(...SQ, 1, { muteLand: true }))],
  [`${L6}.vocab.evaporate`, () => doc(Q43, cycleScene(...Q43, 1, { muteLand: true }))],
  [`${L6}.q4`, () => doc(Q43, cycleScene(...Q43, "plain"))],
  [`${L6}.q4.q4_sea`, () => doc(CARD, cycleScene(...CARD, 1, { sky: RV.sky }))],
  [`${L6}.q4.q4_cloud`, () => doc(CARD, cycleScene(...CARD, 2, { sky: RV.sky }))],
  [`${L6}.q4.q4_fall`, () => doc(CARD, cycleScene(...CARD, 3, { sky: RV.sky }))],
  [`${L6}.q4.q4_river`, () => doc(CARD, cycleScene(...CARD, 4, { sky: RV.sky }))],
];

const OUTBASE = path.join(os.tmpdir(), "sk068-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/song-ho-va-vong-tuan-hoan-nuoc") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
// Bỏ hai mẫu tên tạm (mau.*) của đợt 1: nay đã xuất dưới tên thật.
if (toRepo && !filter) {
  for (const dir of [svgDir, jpgDir]) for (const f of readdirSync(dir)) if (f.startsWith("mau.")) unlinkSync(path.join(dir, f));
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
