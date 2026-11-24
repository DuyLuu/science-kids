// SK-067 đợt 1 (designer 24/11): hai hình mẫu giấy cắt của Discoverer #9 Nước đổi dạng (ticket mục E "Xem mẫu trước"):
//   bài 4 · nhiệt kế không vạch, không số, hai khung cùng cảnh (mùa đông: cột đỏ thấp, cạnh băng; mùa hè: cột đỏ cao, cạnh nắng);
//   bài 7 · tảng băng trôi cắt ngang mặt nước (phần nhỏ nổi, phần lớn chìm).
// Chạy từ gốc repo:  node design/illustrations/nuoc-doi-dang/samples.mjs [--sheet <thư mục tờ kiểm khung>]
//   SVG → design/illustrations/nuoc-doi-dang/svg/, JPEG → content/images/own/nuoc-doi-dang/ (tên tạm mau.<tên>.jpg, chờ key bài).
// Khổ: ô Học 1024×1024 (mọi chủ thể trong x 120–904 để vừa khung dọc 0,8: x 102–922); thẻ từ 1024×768.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc, waterBands, surfaceStrip } from "../dai-duong/sea.mjs";
import { sunArc } from "../he-mat-troi/kit.mjs";
import { ICE, T, mix, g, path as P, circle, poly, blob, r2, rng, thermometer, iceBlock, pine, stone, farHills, icebergTip, icebergUnder } from "./ice.mjs";

const REPO = process.cwd();
const require = createRequire(path.resolve(REPO, "tools/content-cli/package.json"));
const sharp = require("sharp");
const sheetArg = process.argv.indexOf("--sheet");
const SHEET = sheetArg > 0 ? path.resolve(process.argv[sheetArg + 1]) : path.join(os.tmpdir(), "sk067-samples");

const SQ = 1024;

// ===========================================================================
// Bài 4 · nhiệt kế. Một khung = một mùa, cùng cảnh, cùng góc: đồi xa, hồ, cây thông, hòn đá, nhiệt kế cắm giữa.
// Mùa đông: tuyết phủ, hồ đóng băng, khối băng cạnh nhiệt kế, cột đỏ thấp. Mùa hè: cỏ xanh, hồ nước, Mặt Trời ở góc,
// hoa vàng ở chỗ khối băng, cột đỏ cao. Không vạch, không số trên nhiệt kế.
const FW = 372, FH = 820;
function seasonFrame(cold) {
  let b = "";
  b += `<rect x="-20" y="-20" width="${FW + 40}" height="${FH + 40}" fill="${cold ? ICE.coldSky : ICE.warmSky}"/>`;
  if (!cold) b += sunArc({ cx: FW + 26, cy: -34, r: 118, fromDeg: 98, toDeg: 172, rays: 5, rayLen: 0.3, gap: 0.1 });
  b += farHills({
    W: FW, y: 438,
    color: cold ? ICE.hillFarWinter : ICE.hillFar, deep: cold ? ICE.snowDeep : ICE.grassDeep,
    bumps: [[40, 100, 52], [210, 120, 74], [350, 80, 40]],
  });
  // hồ: mặt băng (đông) hoặc mặt nước (hè), vài mảnh sáng nằm ngang
  const lake = `M-20 444 C110 432 270 436 ${FW + 20} 448 L${FW + 20} 530 C260 540 100 536 -20 528 Z`;
  b += g(P(lake, cold ? ICE.frozenLake : ICE.lake), "paperFlat");
  let shine = "";
  const sl = cold ? [[30, 470, 110, ICE.frozenLakeLight], [210, 492, 130, ICE.frozenLakeLight], [120, 514, 70, ICE.frozenLakeLight]] : [[40, 468, 70, ICE.lakeGlint], [170, 484, 90, ICE.lakeGlint], [280, 466, 60, ICE.lakeGlint], [90, 510, 80, ICE.lakeGlint]];
  for (const [x, y, w, c] of sl) shine += P(`M${x} ${y} Q${x + w / 2} ${y - (cold ? 7 : 5)} ${x + w} ${y} Q${x + w / 2} ${y + (cold ? 4 : 3)} ${x} ${y} Z`, c);
  b += g(shine, "paperCut");
  // đất: lớp sau (sẫm), lớp mặt
  b += g(P(`M-20 518 C120 506 260 520 ${FW + 20} 510 L${FW + 20} ${FH + 20} L-20 ${FH + 20} Z`, cold ? ICE.snowShade : ICE.grassDeep), "paperE");
  b += g(P(`M-20 540 C140 528 250 546 ${FW + 20} 532 L${FW + 20} ${FH + 20} L-20 ${FH + 20} Z`, cold ? ICE.snow : ICE.grass), "paperFlat");
  b += pine({ x: 74, y: 536, h: 280, snow: cold });
  // nhiệt kế cắm giữa khung, cọc chôn dưới lớp đất trước
  b += thermometer({ x: 246, top: 196, h: 520, w: 98, level: cold ? 0.14 : 0.86, post: 70 });
  b += g(P(`M-20 770 C120 758 250 774 ${FW + 20} 762 L${FW + 20} ${FH + 20} L-20 ${FH + 20} Z`, cold ? mix(ICE.snow, ICE.snowShade, 0.5) : mix(ICE.grass, ICE.grassDeep, 0.35)), "paperE");
  b += stone({ x: 326, y: 792, r: 30, seed: 7, snow: cold });
  if (cold) {
    b += iceBlock({ x: 112, y: 744, s: 84 });
  } else {
    // khóm hoa vàng ở đúng chỗ khối băng mùa đông
    let leaves = "", flowers = "";
    for (const [x, y, len, ang] of [[100, 742, 46, -70], [116, 744, 52, -100], [132, 742, 40, -60], [84, 744, 36, -118]]) {
      const rad = (ang * Math.PI) / 180, tx = x + Math.cos(rad) * len, ty = y + Math.sin(rad) * len;
      leaves += P(`M${x - 6} ${y} Q${r2((x + tx) / 2 - 8)} ${r2((y + ty) / 2)} ${r2(tx)} ${r2(ty)} Q${r2((x + tx) / 2 + 8)} ${r2((y + ty) / 2)} ${x + 6} ${y} Z`, ICE.grassDeep);
    }
    for (const [x, y, r] of [[96, 694, 13], [128, 704, 11], [112, 668, 10]]) flowers += circle(x, y, r, ICE.flower) + circle(x, y, r * 0.42, T.vang_hoe_deep);
    b += g(leaves, "paperFlat") + g(flowers, "paperFlat");
  }
  return b;
}

function framesDoc(W, H, scale, seed) {
  const fw = FW * scale, fh = FH * scale, gap = 36;
  const x0 = (W - 2 * fw - gap) / 2, y0 = (H - fh) / 2;
  const sh = `<filter id="frameSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let b = `<rect width="${W}" height="${H}" fill="${T.diep}"/>`;
  for (const [i, cold] of [[0, true], [1, false]]) {
    const x = x0 + i * (fw + gap);
    b += `<rect x="${r2(x)}" y="${r2(y0)}" width="${r2(fw)}" height="${r2(fh)}" rx="8" fill="${T.giay}" filter="url(#frameSh)"/>`;
    b += `<defs><clipPath id="sf${i}"><rect x="0" y="0" width="${FW}" height="${FH}" rx="${r2(8 / scale)}"/></clipPath></defs>`;
    b += `<g transform="translate(${r2(x)} ${r2(y0)}) scale(${scale})"><g clip-path="url(#sf${i})">${seasonFrame(cold)}</g></g>`;
  }
  return seaDoc(W, H, b, { seed, bg: T.diep, extraDefs: sh });
}
const thermoSquare = () => framesDoc(SQ, SQ, 1, 21);
// thẻ từ 4:3 (nếu `thermometer` cần hình riêng): cùng hai khung, co lại cho vừa cao 768
const thermo43 = () => framesDoc(1024, 768, 0.8, 21);

// ===========================================================================
// Bài 7 · tảng băng trôi cắt ngang mặt nước (vuông). Trời giấy sáng ngả chàm; biển lạnh chàm sẫm dần theo độ sâu.
// Phần nổi: hai đỉnh, mặt khuất bên phải. Phần chìm: rộng và sâu gấp nhiều lần, thấy qua lớp nước trong mờ (mỗi lớp nước
// phủ lên băng một lớp giấy cùng màu, nên băng càng sâu càng ngả chàm). Xa xa hai tảng băng phẳng nhỏ trên đường chân trời.
function icebergSquare() {
  const SURF = 340;
  const bandTops = [SURF, 430, 540, 650, 770, 890];
  const bands = bandTops.map((y, i) => [y, ICE.sea[i]]);
  let b = "";
  // hai tảng băng phẳng ở xa (chỉ phần nổi, nhạt)
  const farIce = mix(ICE.iceShade, ICE.polarSky, 0.2);
  b += g(P(poly([[60, SURF + 2], [72, SURF - 18], [130, SURF - 22], [176, SURF - 16], [190, SURF + 2]]), farIce), "paperFlat");
  b += g(P(poly([[812, SURF + 2], [826, SURF - 14], [870, SURF - 26], [902, SURF - 20], [948, SURF - 12], [962, SURF + 2]]), farIce), "paperFlat");
  b += waterBands({ W: SQ, H: SQ, bands, amp: 3, deepFrom: 3, seed: 37 });
  // phần chìm
  const under = [[682, 344], [748, 384], [806, 446], [836, 548], [826, 650], [790, 742], [724, 812], [626, 860], [520, 878], [424, 856], [356, 798], [306, 712], [282, 620], [294, 540], [246, 500], [230, 456], [262, 418], [330, 392], [372, 344]];
  const underFacets = [
    [[[682, 344], [748, 384], [806, 446], [836, 548], [826, 650], [790, 742], [734, 690], [716, 560], [664, 420]], ICE.iceShade],
    [[[424, 856], [520, 878], [626, 860], [724, 812], [640, 792], [520, 812]], ICE.iceDeep],
    [[[246, 500], [230, 456], [262, 418], [330, 392], [300, 460], [294, 540]], ICE.iceShade],
    [[[716, 560], [734, 690], [790, 742], [826, 650]], ICE.iceDeep],
  ];
  b += icebergUnder(under, underFacets);
  // lớp nước trong mờ chỉ đè lên phần chìm (cắt theo dáng băng)
  b += `<defs><clipPath id="underClip"><path d="${poly(under)}"/></clipPath></defs>`;
  let veil = "";
  bandTops.forEach((y, i) => {
    const y1 = bandTops[i + 1] ?? SQ + 20;
    veil += `<rect x="0" y="${y}" width="${SQ}" height="${y1 - y}" fill="${ICE.sea[i]}" opacity="${r2(0.42 + i * 0.04)}"/>`;
  });
  b += `<g clip-path="url(#underClip)">${veil}</g>`;
  b += surfaceStrip({ x0: -20, x1: SQ + 20, y: SURF, h: 8, color: ICE.seaSurface });
  // gợn sáng trên mặt nước
  let rip = "";
  for (const [x, y, w] of [[150, 362, 90], [700, 366, 70], [830, 384, 110], [210, 396, 60], [90, 420, 70], [880, 430, 60]]) rip += P(`M${x} ${y} Q${x + w / 2} ${y - 5} ${x + w} ${y} Q${x + w / 2} ${y + 3} ${x} ${y} Z`, mix(ICE.sea[0], T.giay, 0.5));
  b += g(rip, "paperCut");
  // phần nổi (đè lên mặt nước)
  // Sửa 24/11 (phiên chính): hạ đỉnh khoảng 40 px (đỉnh 162 → 202) để phần nổi gần 1/9 cả tảng. Toạ độ dưới đây là
  // bản mẫu đầu; lowerTip co chiều cao phần nổi về mặt nước theo tỉ lệ (184 − 40) / 184.
  const K = (SURF - 162 - 40) / (SURF - 162);
  const lowerTip = (pts) => pts.map(([x, y]) => [x, y < SURF ? r2(SURF - (SURF - y) * K) : y]);
  const tip = lowerTip([[376, SURF + 4], [394, 300], [424, 262], [456, 238], [482, 190], [504, 162], [524, 198], [548, 226], [582, 206], [608, 234], [636, 282], [662, 318], [680, SURF + 4]]);
  const tipFacets = [
    [[[548, 226], [582, 206], [608, 234], [636, 282], [662, 318], [680, SURF + 4], [598, SURF + 4], [574, 284]], ICE.iceShade],
    [[[504, 162], [524, 198], [516, 252], [492, 226]], ICE.iceShade],
    [[[598, SURF + 4], [640, 300], [680, SURF + 4]], ICE.iceDeep],
  ];
  b += icebergTip(tip, tipFacets.map(([pts, c]) => [lowerTip(pts), c]));
  // dải băng sát mặt nước (mép tảng băng chạm nước, hơi sẫm)
  b += g(P(poly([[378, SURF - 6], [678, SURF - 6], [682, SURF + 4], [374, SURF + 4]]), ICE.iceShade, ` opacity="0.7"`), "paperCut");
  return seaDoc(SQ, SQ, b, { seed: 23, bg: ICE.polarSky });
}

// ===========================================================================
const jobs = [
  ["mau.nhiet-ke", thermoSquare],
  ["mau.nhiet-ke-43", thermo43],
  ["mau.tang-bang-troi", icebergSquare],
];
const svgDir = path.join(REPO, "design/illustrations/nuoc-doi-dang/svg");
const jpgDir = path.join(REPO, "content/images/own/nuoc-doi-dang");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
mkdirSync(SHEET, { recursive: true });
const files = {};
for (const [name, make] of jobs) {
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const file = path.join(jpgDir, `${name}.jpg`);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(file);
  files[name] = file;
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}

// ---------------------------------------------------------------------------
// Tờ kiểm khung (ngoài repo): mỗi hình một hàng, ảnh nguyên có vạch khung (đỏ 0,8 · vàng 0,89 · trắng 4:3 · xanh 5:2),
// rồi các khung cắt giữa, lấp khung như app (ContentPicture, aspect fill).
async function checkSheet(list, out) {
  const RH = 420, gap = 24, labelH = 64;
  const frames = [{ name: "doc 0,8:1 (o Hoc)", a: 0.8 }, { name: "doc 0,89:1 (o Hoc)", a: 0.89 }, { name: "4:3", a: 4 / 3 }, { name: "5:2", a: 2.5 }];
  const cell = (a) => (a >= 1.2 ? { w: 520, h: Math.round(520 / a) } : { w: Math.round(RH * a), h: RH });
  const comps = [];
  let labels = "", width = 0;
  for (const [ri, f] of list.entries()) {
    const meta = await sharp(f).metadata();
    const W = meta.width, H = meta.height;
    const fullW = Math.round((RH * W) / H);
    const top = gap + ri * (labelH + RH + gap) + labelH;
    const sx = fullW / W, sy = RH / H;
    const cut = (a) => { const w = Math.min(W, H * a), h = Math.min(H, W / a); return [(W - w) / 2, (H - h) / 2, (W + w) / 2, (H + h) / 2]; };
    const guide = ([x0, y0, x1, y1], c, dash = "") => `<rect x="${(x0 * sx).toFixed(1)}" y="${(y0 * sy).toFixed(1)}" width="${((x1 - x0) * sx).toFixed(1)}" height="${((y1 - y0) * sy).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.5" ${dash}/>`;
    const ov = `<svg xmlns="http://www.w3.org/2000/svg" width="${fullW}" height="${RH}">${guide(cut(0.8), "#A93A27")}${guide(cut(0.89), "#E2A52A", 'stroke-dasharray="10 6"')}${guide(cut(4 / 3), "#FBF6EA", 'stroke-dasharray="4 6"')}${guide(cut(2.5), "#3F7A33")}</svg>`;
    comps.push({ input: await sharp(f).resize(fullW, RH).composite([{ input: Buffer.from(ov) }]).toBuffer(), left: gap, top });
    labels += `<text x="${gap}" y="${top - 38}" font-family="Helvetica" font-size="20" font-weight="bold" fill="#1E1B18">${path.basename(f)} (${W}x${H})</text>`;
    labels += `<text x="${gap}" y="${top - 10}" font-family="Helvetica" font-size="17" fill="#4E4336">vach do 0,8 · vang 0,89 · trang 4:3 · xanh 5:2</text>`;
    let x = gap + fullW + gap;
    for (const fr of frames) {
      const c = cell(fr.a);
      comps.push({ input: await sharp(f).resize(c.w, c.h, { fit: "cover", position: "centre" }).toBuffer(), left: x, top });
      labels += `<text x="${x}" y="${top - 10}" font-family="Helvetica" font-size="18" fill="#4E4336">${fr.name}</text>`;
      x += c.w + gap;
    }
    width = Math.max(width, x);
  }
  const height = gap + list.length * (labelH + RH + gap);
  await sharp({ create: { width, height, channels: 3, background: T.diep } })
    .composite([...comps, { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${labels}</svg>`), left: 0, top: 0 }])
    .jpeg({ quality: 86 })
    .toFile(out);
  console.log("ghi", out);
}
await checkSheet([files["mau.nhiet-ke"], files["mau.tang-bang-troi"], files["mau.nhiet-ke-43"]], path.join(SHEET, "kiem-khung-mau.jpg"));
console.log("svg:", svgDir, "\njpg:", jpgDir);
