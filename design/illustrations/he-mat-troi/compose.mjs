// SK-065 đợt 2 (designer 23/11): hai hình ghép từ ảnh thật của Discoverer #7 bài 2 và bài 4.
// Chạy từ gốc repo sau khi `images fetch` đã tải các ảnh thành phần (lệnh in "chờ ghép"):
//   node design/illustrations/he-mat-troi/compose.mjs
// Ảnh thành phần lấy từ cache content/.images theo mục đã chọn trong file chọn ảnh (cùng source_url + crop).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const CACHE = path.join(REPO, "content/.images");
const index = JSON.parse(readFileSync(path.join(CACHE, "index.json"), "utf8")).images;
const sel = (lesson) => JSON.parse(readFileSync(path.join(REPO, "content/images/discoverer/he-mat-troi", `${lesson}.json`), "utf8")).images;

function resolve(lesson, key) {
  let e = sel(lesson)[key];
  while (e && e.same_as) {
    if (e.lesson) lesson = e.lesson.split("/")[1];
    const k = Object.keys(sel(lesson)).find((x) => x === e.same_as || x.endsWith("." + e.same_as));
    e = sel(lesson)[k];
  }
  return e;
}
function processed(entry) {
  const hit = Object.values(index).find((v) => v.credit?.source_url === entry.source_url && JSON.stringify(v.crop ?? null) === JSON.stringify(entry.crop ?? null));
  if (!hit) throw new Error("chưa fetch: " + entry.source_url);
  return path.join(CACHE, hit.file);
}

const DIEP = "#F0E6CF", CHAM = "#1A2437";
const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5B3B17" flood-opacity="0.3"/></filter>`;
const dataUri = (buf) => `data:image/jpeg;base64,${buf.toString("base64")}`;

/** Hai ảnh dọc cạnh nhau trên nền điệp (bài 2, explore_opposite: mùa hè ở nửa bắc, mùa đông ở nửa nam). */
async function sideBySide(out, leftFile, rightFile, W = 1024, H = 1024) {
  // khung ô Học dọc 0,8–0,89:1 cắt hai bên khoảng 10%: hai ảnh nằm trong x 112–912 (sau chạy thử iPhone 16, 23/11)
  const tw = 384, th = 640, gap = 32;
  const x0 = (W - 2 * tw - gap) / 2, y0 = (H - th) / 2;
  const a = await sharp(leftFile).resize(tw, th, { fit: "cover", position: "centre" }).jpeg({ quality: 92 }).toBuffer();
  const b = await sharp(rightFile).resize(tw, th, { fit: "cover", position: "centre" }).jpeg({ quality: 92 }).toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${shadow}<clipPath id="ca"><rect x="${x0}" y="${y0}" width="${tw}" height="${th}" rx="10"/></clipPath><clipPath id="cb"><rect x="${x0 + tw + gap}" y="${y0}" width="${tw}" height="${th}" rx="10"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="${DIEP}"/>
<g filter="url(#sh)"><rect x="${x0}" y="${y0}" width="${tw}" height="${th}" rx="10" fill="#fff"/><rect x="${x0 + tw + gap}" y="${y0}" width="${tw}" height="${th}" rx="10" fill="#fff"/></g>
<image x="${x0}" y="${y0}" width="${tw}" height="${th}" href="${dataUri(a)}" clip-path="url(#ca)"/>
<image x="${x0 + tw + gap}" y="${y0}" width="${tw}" height="${th}" href="${dataUri(b)}" clip-path="url(#cb)"/></svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: DIEP }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log("ghi", out);
}

/** Hộp bao vầng trăng (điểm sáng hơn nền) trong một ảnh: trả {left, top, width, height} theo px. */
async function moonBox(file) {
  const { data, info } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let max = 0;
  for (const v of data) if (v > max) max = v;
  const thr = Math.max(90, max * 0.55);
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[y * w + x] >= thr) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1, w, h };
}

/**
 * Ba ảnh trăng thật thành một hàng trên nền chàm sẫm, cùng cỡ trăng (bài 4, explore_phases).
 * Mỗi ảnh cắt vuông quanh đĩa trăng: đường kính đĩa = chiều cao phần sáng (lưỡi liềm, bán nguyệt, tròn đều chạm
 * đỉnh và đáy đĩa); tâm đĩa: lưỡi liềm và bán nguyệt sáng bên phải nên tâm ở bên trái phần sáng (mép phải − bán kính).
 */
async function moonRow(out, files, W = 1024, H = 1024) {
  // Sau chạy thử iPhone 16 (23/11): khung ô Học là khung dọc 0,8–0,89:1, cắt hai bên hình vuông. Xếp hai trên một dưới
  // (lưỡi liềm, bán nguyệt ở hàng trên; trăng tròn giữa hàng dưới), mọi ô nằm trong vùng an toàn x, y 150–874.
  const tile = 340, gap = 30, D = 250; // đường kính trăng trong ô
  const x0 = (W - 2 * tile - gap) / 2, y0 = (H - 2 * tile - gap) / 2;
  const pos = [[x0, y0], [x0 + tile + gap, y0], [(W - tile) / 2, y0 + tile + gap]];
  const tiles = [];
  for (const f of files) {
    const bb = await moonBox(f);
    const d = bb.height;
    const cx = bb.left + bb.width - d / 2, cy = bb.top + d / 2;
    const side = Math.round((d * tile) / D);
    const left = Math.round(cx - side / 2), top = Math.round(cy - side / 2);
    // mở rộng nền bằng màu chàm nếu ô vượt ra ngoài ảnh
    const ext = { top: Math.max(0, -top), left: Math.max(0, -left), bottom: Math.max(0, top + side - bb.h), right: Math.max(0, left + side - bb.w) };
    const buf = await sharp(f).extend({ ...ext, background: CHAM }).extract({ left: left + ext.left, top: top + ext.top, width: side, height: side }).resize(tile, tile).jpeg({ quality: 92 }).toBuffer();
    tiles.push(buf);
  }
  let body = `<rect width="${W}" height="${H}" fill="${CHAM}"/>`;
  tiles.forEach((b, i) => {
    const [x, y] = pos[i];
    body += `<clipPath id="c${i}"><rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="12"/></clipPath><image x="${x}" y="${y}" width="${tile}" height="${tile}" href="${dataUri(b)}" clip-path="url(#c${i})"/>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: CHAM }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log("ghi", out);
}

/**
 * Ảnh một vật tròn trên nền đen (Trái Đất, trăng tròn) đặt giữa khung 5:2 nền đen, cho thẻ ba lựa chọn:
 * ảnh vuông cắt 5:2 thì mất nửa quả cầu, nên đệm nền đen hai bên thay vì cắt. bg lấy màu góc ảnh.
 */
async function padWide(out, file, W = 1024, H = 410, margin = 0.06, blurBg = false) {
  const meta = await sharp(file).metadata();
  const { data } = await sharp(file).extract({ left: 2, top: 2, width: 8, height: 8 }).raw().toBuffer({ resolveWithObject: true });
  const bg = { r: data[0], g: data[1], b: data[2] };
  const h = Math.round(H * (1 - 2 * margin));
  const w = Math.round((meta.width * h) / meta.height);
  const img = await sharp(file).resize(w, h).toBuffer();
  // blurBg: nền là chính ảnh phóng to, làm nhoè và tối đi (ảnh có nền không đều, như quả địa cầu trên sàn)
  const base = blurBg
    ? sharp(await sharp(file).resize(W, H, { fit: "cover" }).blur(28).modulate({ brightness: 0.55 }).toBuffer())
    : sharp({ create: { width: W, height: H, channels: 3, background: bg } });
  await base
    .composite([{ input: img, left: Math.round((W - w) / 2), top: Math.round((H - h) / 2) }])
    .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toFile(out);
  console.log("ghi", out);
}

/**
 * Trăng tròn trên nền đen, khung 1,6:1, đĩa trăng cao 60% khung, đặt giữa: cắt giữa ra 5:2, 1:1, 4:5 hay 4:3
 * đều còn trọn đĩa trăng, nên một file dùng được cho mọi chỗ trong chủ đề (bài 2 q1_moon là gốc).
 */
async function padMoon(out, file, W = 1024, H = 640, frac = 0.6) {
  const bb = await moonBox(file);
  const d = Math.max(bb.width, bb.height);
  const cx = bb.left + bb.width / 2, cy = bb.top + bb.height / 2;
  const side = Math.round(d * 1.04);
  const ext = { top: Math.max(0, Math.round(side / 2 - cy)), left: Math.max(0, Math.round(side / 2 - cx)), bottom: Math.max(0, Math.round(cy + side / 2 - bb.h)), right: Math.max(0, Math.round(cx + side / 2 - bb.w)) };
  const disc = await sharp(file).extend({ ...ext, background: "#000000" }).extract({ left: Math.round(cx - side / 2) + ext.left, top: Math.round(cy - side / 2) + ext.top, width: side, height: side }).resize(Math.round(H * frac * 1.04)).toBuffer();
  const s = Math.round(H * frac * 1.04);
  await sharp({ create: { width: W, height: H, channels: 3, background: "#000000" } })
    .composite([{ input: disc, left: Math.round((W - s) / 2), top: Math.round((H - s) / 2) }])
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
    .toFile(out);
  console.log("ghi", out);
}

const L2 = "trai-dat-quay-quanh-mat-troi-mot-nam", L3 = "mat-troi-la-ngoi-sao-gan-ta-nhat", L4 = "mat-trang-trang-tron-trang-khuyet";
const only = process.argv[2];
if (!only || only === "opposite") {
  await sideBySide(
    path.join(REPO, `content/images/composed/he-mat-troi/${L2}.learn.explore.explore_opposite.jpg`),
    processed(resolve(L2, "q4.q4_summer")),
    processed(resolve(L2, "tray.tray_snow")),
  );
}
if (!only || only === "wide") {
  const surface = JSON.parse(readFileSync(path.join(REPO, "content/images/discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat.json"), "utf8")).images["vocab.surface"];
  await padWide(path.join(REPO, `content/images/composed/he-mat-troi/${L3}.q1.q1_planet.jpg`), processed(surface));
  const globe = sel("trai-dat-tu-quay-ngay-va-dem")["w2.w2_globe"].composed.parts[0]; // quả địa cầu nổi không chữ (sau tester lượt 1)
  await padWide(path.join(REPO, `content/images/composed/he-mat-troi/trai-dat-tu-quay-ngay-va-dem.w2.w2_globe.jpg`), processed(globe), 1024, 410, 0, true);
  await padMoon(path.join(REPO, `content/images/composed/he-mat-troi/${L2}.q1.q1_moon.jpg`), processed(sel(L2)["q1.q1_moon"].composed.parts[0]));
}
if (!only || only === "phases") {
  await moonRow(path.join(REPO, `content/images/composed/he-mat-troi/${L4}.learn.explore.explore_phases.jpg`), [
    processed(sel(L4)["learn.explore.explore_phases"].composed.parts[0]),
    processed(resolve(L4, "learn.explore.explore_sunlit")),
    processed(sel(L4)["learn.explore.explore_phases"].composed.parts[2]),
  ]);
}
