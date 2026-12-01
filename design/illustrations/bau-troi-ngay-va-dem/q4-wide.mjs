// SK-111 B (designer 01/12): bản 5:2 (1280×512) của ba hình Bầu trời bài 03 câu 4 (sáng sớm / buổi trưa / chiều tối).
// Câu 4 đổi từ thẻ order_sequence vuông sang single_choice ở E2 29/11, khung thẻ lựa chọn Explorer là 5:2; ảnh vuông lệch ×2,5.
// Không vẽ lại cảnh: lấy đúng các lớp giấy của bản vuông 19/11 (square-1x1/*.svg) rồi dựng lại cho khung ngang:
//   - nền dải ngang (trời, dải hồng/cam, ruộng, sương, sân) kéo giãn ngang ×1,25 để phủ 1280 px;
//   - rặng tre và rặng cây xa lặp 3 lần (không kéo méo lá);
//   - cụm cận cảnh (nhà, cau, chuối, chum, hàng rào, gà trống / nón lá / đàn chim) thu S, đặt giữa khung;
//   - Mặt Trời thu lớn hơn cụm cận cảnh (0,72) để vẫn đọc được ở thẻ nhỏ, đặt theo giờ: mép trái thấp, giữa trên, mép phải thấp.
// Chạy từ gốc repo:  node design/illustrations/bau-troi-ngay-va-dem/q4-wide.mjs [--repo]
//   --repo: SVG vào design/illustrations/bau-troi-ngay-va-dem/, JPEG vào content/images/own/bau-troi-ngay-va-dem/
//   không --repo: ghi vào <tmpdir>/sk111-q4-wide/
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const toRepo = process.argv.includes("--repo");
const HERE = "design/illustrations/bau-troi-ngay-va-dem";
const svgDir = toRepo ? HERE : path.join(os.tmpdir(), "sk111-q4-wide");
const jpgDir = toRepo ? "content/images/own/bau-troi-ngay-va-dem" : svgDir;
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });

const W = 1280;
const H = 512;
const S = 0.56; // tỉ lệ cụm cận cảnh và các dải nền theo chiều dọc
const SUN = 0.72; // tỉ lệ Mặt Trời
const CX = Math.round((W - 1024 * S) / 2) + 18; // cụm cận cảnh hơi lệch phải cho Mặt Trời sáng sớm ở mép trái

/** Tách các phần tử cấp trên cùng sau </defs> của một SVG giấy cắt. */
function layers(file) {
  const s = readFileSync(file, "utf8");
  const defs = s.slice(s.indexOf("<defs>"), s.indexOf("</defs>") + 7);
  const body = s.slice(s.indexOf("</defs>") + 7, s.lastIndexOf("</svg>"));
  const out = [];
  let depth = 0;
  let start = 0;
  for (const m of body.matchAll(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g)) {
    const [, close, , , self] = m;
    if (depth === 0) start = m.index;
    if (close) depth--;
    else if (!self) depth++;
    if (depth === 0) out.push(body.slice(start, m.index + m[0].length));
  }
  return { defs, out };
}

const fillOf = (rectTag) => /fill="([^"]+)"/.exec(rectTag)[1];
const stretch = (g) => `<g transform="scale(${W / 1024} ${S})">${g}</g>`;
const tile = (g) => [0, 560, 1120].map((x) => `<g transform="translate(${x} 0) scale(${S})">${g}</g>`).join("");
const near = (g) => `<g transform="translate(${CX} 0) scale(${S})">${g}</g>`;
/** Mặt Trời: tâm gốc (ox, oy) → (x, y) trong khung ngang, thu SUN. */
const sun = (g, [ox, oy], [x, y]) => `<g transform="translate(${(x - ox * SUN).toFixed(1)} ${(y - oy * SUN).toFixed(1)}) scale(${SUN})">${g}</g>`;

// Chỉ số lớp trong từng file vuông (xem thứ tự trong square-1x1/*.svg).
const PLAN = {
  morning: { stretch: [1, 2, 7, 8, 9], sun: [3, 4], sunAt: [[170, 470], [150, 263]], tile: [5, 6], near: [10, 19] },
  noon: { stretch: [5, 6], sun: [1, 2], sunAt: [[512, 150], [640, 100]], tile: [3, 4], near: [7, 16] },
  evening: { stretch: [1, 2, 3, 8, 9], sun: [4, 5], sunAt: [[935, 462], [1130, 263]], tile: [6, 7], near: [10, 19] },
};

const built = {};
for (const [name, plan] of Object.entries(PLAN)) {
  const key = `mat-troi-moc-mat-troi-lan.q4.q4_${name}`;
  const { defs, out } = layers(path.join(HERE, "square-1x1", `${key}.svg`));
  const parts = [`<rect x="0" y="0" width="${W}" height="${H}" fill="${fillOf(out[0])}"/>`];
  // Giữ thứ tự chồng lớp của bản vuông.
  for (let i = 1; i < out.length; i++) {
    if (plan.stretch.includes(i)) parts.push(stretch(out[i]));
    else if (plan.sun.includes(i)) parts.push(sun(out[i], ...plan.sunAt));
    else if (plan.tile.includes(i)) parts.push(tile(out[i]));
    else if (i >= plan.near[0] && i <= plan.near[1]) parts.push(near(out[i]));
    else throw new Error(`${name}: lớp ${i} chưa xếp`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n${defs}${parts.join("")}</svg>\n`;
  writeFileSync(path.join(svgDir, `${key}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 })
    .flatten({ background: "#F0E6CF" })
    .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toFile(path.join(jpgDir, `${key}.jpg`));
  console.log(`${key}: ${info.width}×${info.height} ${info.size} B`);
  built[name] = svg;
}

// Artboard trên canvas (chỉ khi --repo): ba hình lớn kèm ghi chú, và ba thẻ lựa chọn Explorer 5:2 như trong app.
if (toRepo) {
  const inline = (name, w, h, alt) =>
    built[name]
      .replace(/<svg [^>]*>/, `<svg viewBox="0 0 ${W} ${H}" width="${w}" height="${h}" role="img" aria-label="${alt}" style="display: block">`)
      .replaceAll('id="paperE"', `id="paperE-${name}-${w}"`)
      .replaceAll('id="paperS"', `id="paperS-${name}-${w}"`)
      .replaceAll("url(#paperE)", `url(#paperE-${name}-${w})`)
      .replaceAll("url(#paperS)", `url(#paperS-${name}-${w})`)
      .trim();
  const ITEMS = [
    ["morning", "Trời hồng và gà trống đang gáy", "Sáng sớm · q4_morning", "Mặt Trời vàng nhạt khuất nửa sau rặng tre ở mép trái; dải hồng ở thấp, sương trên ruộng, gà trống trên hàng rào; cửa sổ tối."],
    ["noon", "Trời xanh và nón lá treo hiên", "Buổi trưa · q4_noon", "Mặt Trời vàng đậm ở giữa phía trên; trời xanh đậm, ruộng và sân sáng; nón lá ở hiên; không gà, không chim."],
    ["evening", "Trời cam và cửa sổ sáng đèn", "Chiều tối · q4_evening", "Mặt Trời đỏ cam khuất nửa sau rặng tre ở mép phải; trời tím xuống cam; cửa sổ sáng đèn; năm con chim bay về rặng tre."],
  ];
  const big = ITEMS.map(([n, alt, cap, note]) => `
      <figure style="margin: 0; width: 400px">
        <div style="border-radius: 10px; overflow: hidden; box-shadow: 0 3px 0 rgba(91, 59, 23, 0.18), 0 6px 14px rgba(91, 59, 23, 0.22)">${inline(n, 400, 160, alt)}</div>
        <figcaption style="margin-top: 12px">
          <div style="font-family: 'Phudu', sans-serif; font-size: 17px; font-weight: 700; color: #A93A27">${cap}</div>
          <div style="margin-top: 4px; font-size: 13px; line-height: 1.45; color: #4E4336">${note}</div>
        </figcaption>
      </figure>`).join("");
  const cards = ITEMS.map(([n, alt]) => `
        <button type="button" aria-label="${alt}" style="all: unset; cursor: pointer; display: block; width: 340px; height: 136px; border-radius: 20px; overflow: hidden; background: #FBF6EA; box-shadow: 0 4px 0 rgba(91, 59, 23, 0.2), 0 8px 16px rgba(91, 59, 23, 0.2)">${inline(n, 340, 136, alt)}</button>`).join("");
  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>Hình vẽ 5:2 · Bầu trời bài 3 câu 4 (SK-111)</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Phudu:wght@500;700;900&amp;family=Be+Vietnam+Pro:wght@400;600;700&amp;display=swap">
<style>body{margin:0}</style>
</helmet>
<div style="width: 1300px; height: 660px; box-sizing: border-box; position: relative; z-index: 1; overflow: hidden; background: #F0E6CF; font-family: 'Be Vietnam Pro', 'Segoe UI', sans-serif; color: #1E1B18; padding: 28px 30px">
  <h1 style="margin: 0; font-family: 'Phudu', sans-serif; font-size: 26px; font-weight: 700">Bầu trời ngày và đêm · bài 3 câu 4 · ba hình giấy cắt khung 5:2</h1>
  <p style="margin: 6px 0 22px; font-size: 14px; line-height: 1.45; color: #4E4336; max-width: 1180px">SK-111 B (01/12). Câu 4 là single_choice từ 29/11; thẻ lựa chọn Explorer là 5:2, bản vuông 19/11 bị cắt mất 60%. Cùng các lớp giấy của bản vuông, dựng lại theo chiều ngang: Mặt Trời là dấu hiệu chính, đặt ở mép trái thấp, giữa trên, mép phải thấp. JPEG 1280×512, bóng giấy nướng sẵn. Nguồn: design/illustrations/bau-troi-ngay-va-dem/q4-wide.mjs.</p>
  <div style="display: flex; gap: 20px">${big}
  </div>
  <div style="margin-top: 26px; display: flex; align-items: center; gap: 24px">
    <div style="width: 200px">
      <div style="font-family: 'Phudu', sans-serif; font-size: 15px; font-weight: 700; color: #3B6E6A">Trong thẻ lựa chọn</div>
      <div style="margin-top: 4px; font-size: 15px; font-weight: 600; line-height: 1.4">Lúc nào đến ngay trước buổi trưa?</div>
    </div>
    <div style="display: flex; gap: 20px">${cards}
    </div>
  </div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1300,"height":660}}'>
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}
</script>
</body>
</html>
`;
  writeFileSync("design/play-ui/project/Art-BauTroi03-Q4-Wide.dc.html", html);
  console.log("design/play-ui/project/Art-BauTroi03-Q4-Wide.dc.html");
}
