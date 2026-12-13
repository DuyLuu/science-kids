// SK-170 (designer 13/12): ba thẻ dọc 737x1024 cho khung-long/02 q2 (xếp nhỏ → to). Cắt sát chủ thể từ ba tranh nền trắng
// của kệ Chơi, đặt giữa thẻ trắng; bề ngang chủ thể theo thứ tự cỡ (con gà 56% < bạo chúa 84% < cổ dài 98%), không đúng tỉ lệ thật.
// Chạy từ gốc repo: node design/illustrations/sk170/sk170-q2-cards.mjs
import { createRequire } from "node:module";
const require = createRequire(new URL("../../../tools/content-cli/package.json", import.meta.url));
const sharp = require("sharp");
const C = "content/images/composed/khung-long/", I = "content/.images/";
const W = 737, H = 1024;
const srcs = { long: C + "khung-long-la-gi.tray.tray_long_neck.jpg", slim: C + "khung-long-la-gi.tray.tray_chicken_size.jpg", trex: I + "f3009bda9b6f7c3dc5bee0929b5a4ba364f08f76c6cddaa612fccd8d23a09173.jpg" };
const frac = { long: 0.98, slim: 0.56, trex: 0.84 };
for (const k of Object.keys(srcs)) {
  let base = sharp(srcs[k]).flatten({ background: "#fff" });
  if (k === "trex") base = sharp(await base.composite([{ input: { create: { width: 70, height: 70, channels: 3, background: "#fff" } }, left: 954, top: 439 }]).toBuffer()); // xoá dấu ký hiệu tác giả ở góc (ảnh CC0)
  const trimmed = await base.trim({ background: "#fff", threshold: 28 }).toBuffer();
  const tw = Math.round(W * frac[k]);
  const sub = await sharp(trimmed).resize({ width: tw }).toBuffer();
  const m = await sharp(sub).metadata();
  const info = await sharp({ create: { width: W, height: H, channels: 3, background: "#fff" } }).composite([{ input: sub, left: Math.round((W - tw) / 2), top: Math.round((H - m.height) / 2) }]).jpeg({ quality: 88 }).toFile(`${C}khung-long-la-gi.q2.q2_${k === "slim" ? "slim" : k === "trex" ? "trex" : "long"}.jpg`);
  console.log(k, tw, m.height, info.size);
}
