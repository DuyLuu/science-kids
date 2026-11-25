// SK-068 designer sửa theo tester vòng 2 (25/11): dựng ba hình ghép ("composed") của Discoverer #10 từ ảnh nguồn Commons.
// Chạy từ gốc repo:  node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/compose.mjs
// Ghi vào content/images/composed/song-ho-va-vong-tuan-hoan-nuoc/. Ảnh nguồn tải bản thu nhỏ chuẩn 1920 px của Commons vào
// <tmpdir>/sk068-compose/ (không vào repo). Mục "composed" trong file chọn ảnh ghi đủ từng ảnh nguồn để images fetch kiểm giấy phép.
//   1. ho-dam-va-vung-ngap-nuoc.tray.tray_bien_ho.jpg: maar West Ukinrek (USGS, PD). Xoá hai bóng người tí hon đứng trên vành
//      miệng núi lửa (tô màu trời lấy ngay cạnh), cắt vuông bỏ viền phim và dấu ngày in đỏ. Không đổi gì khác.
//   2. thac-nuoc-va-hem-nui.q3.q3_basalt.jpg: mẫu đá ba-dan rỗ (James St. John, CC BY 2.0) tách khỏi nền trắng, đặt giữa nền
//      trắng ngà #F7F6F4 có bóng mềm, cùng kiểu với q3_granite, q3_chalk (hình ghép của Đá và đất).
//   3. sinh-vat-o-song-va-ho.learn.explore.explore_fast_still.jpg: ghép trên dưới như bản cũ (nền giấy kem, lề 16 px): trên là
//      suối xiết q5, dưới là ao súng có lau sậy (ảnh mới, thay ảnh ao 1000 px).
import { createRequire } from "node:module";
import { mkdirSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const UA = "ScienceKidsContentCLI/0.1 (content-cli images; licence-checked picture search for a children's science app)";
const OUT = path.resolve("content/images/composed/song-ho-va-vong-tuan-hoan-nuoc");
const CACHE = path.join(os.tmpdir(), "sk068-compose");
mkdirSync(OUT, { recursive: true });
mkdirSync(CACHE, { recursive: true });

async function source(title, width = 1920) {
  const file = path.join(CACHE, `${title.replace(/[^\w.-]+/g, "_")}.${width}.jpg`);
  if (existsSync(file)) return file;
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  for (const [k, v] of Object.entries({ action: "query", titles: `File:${title}`, prop: "imageinfo", iiprop: "url|size", iiurlwidth: String(width), format: "json" })) api.searchParams.set(k, v);
  const info = Object.values((await (await fetch(api, { headers: { "User-Agent": UA } })).json()).query.pages)[0].imageinfo[0];
  const res = await fetch(info.thumburl ?? info.url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${title}: HTTP ${res.status}`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16) });

// 1 · maar: xoá người, cắt vuông --------------------------------------------------------------------------------------------
{
  const f = await source("West Ukinrek Maar 1995.jpg");
  const meta = await sharp(f).metadata();
  if (meta.width !== 1920) throw new Error("maar: cần bản 1920 px (toạ độ đo trên bản này)");
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  // hai vùng có bóng người (x0, y0, x1, y1) trên bản 1920×1280; tô bằng màu trời lấy ngay trên vùng đó
  for (const [x0, y0, x1, y1] of [[1122, 212, 1148, 239], [369, 320, 384, 333]]) {
    for (let y = y0; y <= y1; y++) {
      const sy = y0 - 6;
      for (let x = x0; x <= x1; x++) {
        const s = (sy * info.width + x) * ch, d = (y * info.width + x) * ch;
        for (let c = 0; c < ch; c++) data[d + c] = data[s + c];
      }
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: ch } })
    .extract({ left: 40, top: 40, width: 1220, height: 1220 }) // bỏ viền phim (trên, trái, dưới) và dấu ngày (x ≥ 1295)
    .resize(1024, 1024)
    .jpeg({ quality: 90 })
    .toFile(path.join(OUT, "ho-dam-va-vung-ngap-nuoc.tray.tray_bien_ho.jpg"));
  console.log("maar ok");
}

// 2 · ba-dan rỗ tách nền --------------------------------------------------------------------------------------------------
{
  const f = await source("Vesicular basalt (Quaternary; Snake River Plain, Idaho, USA) 1.jpg");
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: ch } = info;
  // nền: sáng và phẳng (độ lệch độ sáng trong ô 5×5 nhỏ); mặt đá sáng vẫn lấm tấm hạt nên không bị coi là nền
  const lum = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) lum[i] = (data[i * ch] + data[i * ch + 1] + data[i * ch + 2]) / 3;
  const flat = (i) => {
    const x = i % W, y = (i / W) | 0;
    let s = 0, s2 = 0, n = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const xx = Math.min(W - 1, Math.max(0, x + dx)), yy = Math.min(H - 1, Math.max(0, y + dy));
      const v = lum[yy * W + xx]; s += v; s2 += v * v; n++;
    }
    return Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2)) < 8;
  };
  const light = (i) => lum[i] > 120 && flat(i); // cả bóng xám phẳng dưới đá (bóng của ảnh gốc) cũng là nền
  const bg = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !light(i)) continue;
    bg[i] = 1;
    const x = i % W, y = (i / W) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }
  const alpha = Buffer.alloc(W * H);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (let i = 0; i < W * H; i++) {
    if (bg[i]) continue;
    alpha[i] = 255;
    const x = i % W, y = (i / W) | 0;
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  const mask = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(1.2).extractChannel(0).raw().toBuffer();
  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { rgba[i * 4] = data[i * ch]; rgba[i * 4 + 1] = data[i * ch + 1]; rgba[i * 4 + 2] = data[i * ch + 2]; rgba[i * 4 + 3] = mask[i]; }
  const rockW = 690, rock = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 })
    .resize({ width: rockW }).png().toBuffer();
  const rm = await sharp(rock).metadata();
  const CW = 1024, CH = 768, bgc = hex("#F7F6F4");
  const left = Math.round((CW - rm.width) / 2), top = Math.round(CH * 0.44 - rm.height / 2);
  // bóng mềm: elip nâu giấy mờ dưới đá (rgba(91,59,23,…) như bóng giấy của style E)
  const shadow = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}"><ellipse cx="${CW / 2}" cy="${top + rm.height + 34}" rx="${rm.width * 0.47}" ry="22" fill="rgb(91,59,23)" fill-opacity="0.22"/></svg>`);
  const shadowBlur = await sharp(shadow).blur(14).png().toBuffer();
  await sharp({ create: { width: CW, height: CH, channels: 3, background: bgc } })
    .composite([{ input: shadowBlur }, { input: rock, left, top }])
    .jpeg({ quality: 90 })
    .toFile(path.join(OUT, "thac-nuoc-va-hem-nui.q3.q3_basalt.jpg"));
  console.log("basalt ok", rm.width, rm.height);
}

// 3 · suối xiết trên, ao súng dưới -----------------------------------------------------------------------------------------
{
  const top = await source("Cascade creek teton 20100822 122124 1.jpg");
  const pond = await source("Nénuphars & roseaux @ Étang de Crosagny @ Albens (50866215626).jpg");
  const W = 869, H = 1024, M = 16, GAP = 6, PW = W - 2 * M;
  const h1 = 496, h2 = H - 2 * M - GAP - h1;
  const a = await sharp(top).resize(PW, h1, { fit: "cover", position: "centre" }).toBuffer();
  const pm = await sharp(pond).metadata();
  // ao: bỏ phần trời trên cùng, giữ hàng cây, lau sậy và mặt ao có súng
  const b = await sharp(pond).extract({ left: 0, top: Math.round(pm.height * 0.22), width: pm.width, height: Math.round(pm.height * 0.74) }).resize(PW, h2, { fit: "cover", position: "centre" }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: { r: 240, g: 229, b: 207 } } })
    .composite([{ input: a, left: M, top: M }, { input: b, left: M, top: M + h1 + GAP }])
    .jpeg({ quality: 90 })
    .toFile(path.join(OUT, "sinh-vat-o-song-va-ho.learn.explore.explore_fast_still.jpg"));
  console.log("fast_still ok");
}
