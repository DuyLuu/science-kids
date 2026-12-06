// SK-117 lô 4 (designer 06/12): hình giấy cắt mới cho Chơi của Discoverer #1 Bề mặt Trái Đất.
//   Bài 3 · nền bảng `stack` 5:6 (854×1024): mặt cắt Trái Đất ba tầng cao bằng nhau (341 px), từ trên xuống: dải đất đá nâu có
//           mép đồi nhấp nhô, tầng manti cam đỏ sẫm (đá nóng, không sủi bọt), tầng nhân vàng hoè có vòm tròn ở giữa (không lửa).
//           Không chữ, không nhãn, không mũi tên, không bản đồ, không người, không quả trứng. Giữa mỗi tầng để trống cho thẻ.
//   Bài 5 · arrange_cross: sóng lớn lan qua biển khơi (dải sóng dài, thấp, trải rộng, nước xanh thẫm, không bờ, không bọt).
//           arrange_shore: sóng lớn êm tràn lên bãi biển vắng ban ngày (đá, dừa ở xa, không người, không đồ đổ nát).
// Hình bài 5 là giấy cắt style E (không gradient); hai hình này đứng cạnh bốn thẻ cũ có nét mềm hơn: màu và bố cục theo thẻ cũ.
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn trong JPEG.
// Chạy từ gốc repo:  node design/illustrations/be-mat-trai-dat/sk117.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/be-mat-trai-dat/svg/, JPEG vào content/images/own/be-mat-trai-dat/
//   không --repo: <tmpdir>/sk117-bmtd-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc, SEA, SHORE, rock } from "../dai-duong/sea.mjs";
import { T, mix, g, path as P, circle, poly, blob, r2, rng } from "../he-mat-troi/lib.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const NAU = "#8A5E3B";

/** Mép giấy cắt tay nằm ngang: các điểm gợn nhẹ từ x0 tới x1 quanh độ cao y. */
function edge(x0, x1, y, amp, step, seed) {
  const rand = rng(seed);
  const pts = [];
  for (let x = x0; x <= x1 + step; x += step) pts.push([Math.min(x, x1), y + (rand() - 0.5) * 2 * amp]);
  return pts;
}
const sheet = (top, x0, x1, bottom, color, amp, seed, filt = "paperE") =>
  g(P(poly([...edge(x0, x1, top, amp, 70, seed), [x1, bottom], [x0, bottom]]), color), filt);

// ===========================================================================
// Bài 3 · nền stack 5:6
function layersBackground() {
  const W = 854, H = 1024, t = H / 3;
  const crust = mix(NAU, T.muc_bong, 0.12), crustFleck = mix(NAU, T.muc_bong, 0.4), crustLight = mix(NAU, T.giay, 0.2);
  const mantle = mix(T.do_son, T.vang_hoe, 0.16), mantleDeep = mix(T.do_son, T.do_son_deep ?? "#6E2216", 0.45), mantleLight = mix(T.do_son, T.vang_hoe, 0.38);
  const core = T.vang_hoe, coreLight = T.vang_hoe_light, coreDeep = T.vang_hoe_deep;
  const back = mix(T.giay_lom, T.giay, 0.4);
  let b = "";
  // tầng 3 · nhân: tờ vàng hoè phủ từ y = 2t, vòm tròn hai lớp ở giữa (không lửa)
  b += sheet(2 * t, -20, W + 20, H + 20, core, 3, 31);
  const cx = W / 2, cy = 2 * t + t * 0.5;
  b += g(circle(cx, cy, 128, coreDeep)) + g(circle(cx - 3, cy - 4, 120, coreLight), "paperFlat") + g(circle(cx - 6, cy - 10, 70, mix(coreLight, T.giay, 0.4)), "paperCut");
  // mảnh đá vụn nhỏ ở rìa tầng nhân, chừa giữa cho thẻ
  let f3 = "";
  for (const [x, y, rx, ry, c] of [[70, 2 * t + 70, 38, 20, coreLight], [W - 80, 2 * t + 120, 44, 22, coreDeep], [90, H - 80, 46, 24, coreDeep], [W - 70, H - 70, 36, 20, coreLight], [W * 0.18, 2 * t + 190, 24, 14, coreLight], [W * 0.84, 2 * t + 232, 26, 14, coreLight]]) f3 += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  b += g(f3, "paperCut");
  // tầng 2 · manti: tờ cam đỏ sẫm phủ từ y = t tới hết tầng, đè lên tờ nhân
  b += sheet(t, -20, W + 20, 2 * t + 6, mantle, 3, 17);
  let f2 = "";
  const r2g = rng(5);
  const spots = [[60, t + 60, 52, 26], [W - 70, t + 80, 58, 28], [110, 2 * t - 70, 60, 26], [W - 100, 2 * t - 60, 48, 24], [W * 0.14, t + 190, 30, 16], [W * 0.88, t + 220, 34, 16], [W * 0.5, t + 40, 34, 14]];
  for (const [x, y, rx, ry] of spots) f2 += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${rx}" ry="${ry}" fill="${r2g() > 0.5 ? mantleDeep : mantleLight}" transform="rotate(${r2((r2g() - 0.5) * 24)} ${r2(x)} ${r2(y)})"/>`;
  b += g(f2, "paperCut");
  // tầng 1 · vỏ: dải đất đá nâu có mép trên đồi nhấp nhô, nền giấy sáng lộ ở trên
  b = `<rect x="-20" y="-20" width="${W + 40}" height="${t + 20}" fill="${back}"/>` + b;
  // hai lớp đồi: tờ sau nhạt, tờ trước đậm; mỗi tờ là một đường biên nhấp nhô khép kín (góc ngoài khung)
  const hillSheet = (y0, amp, seed, color, filt) => {
    const rand = rng(seed);
    const pts = [[-60, y0]];
    for (let i = 0, x = 20; x < W + 40; i++, x += 107) pts.push([x, y0 + (i % 2 ? amp * (0.7 + rand() * 0.4) : -amp * (0.7 + rand() * 0.4))]);
    pts.push([W + 60, y0]);
    const bottom = t + 8;
    pts.push([W + 60, bottom], [W * 0.75, bottom], [W * 0.5, bottom], [W * 0.25, bottom], [-60, bottom]);
    return g(P(blob(pts), color), filt);
  };
  b += hillSheet(92, 30, 9, crustLight, "paperFlat");
  b += hillSheet(124, 26, 21, crust, "paperE");
  let f1 = "";
  for (const [x, y, rx, ry, c] of [[70, 200, 30, 15, crustFleck], [W - 80, 190, 36, 16, crustLight], [120, 290, 40, 16, crustLight], [W - 110, 280, 30, 14, crustFleck], [W * 0.5, 170, 24, 11, crustFleck], [W * 0.84, 130, 18, 9, crustFleck], [W * 0.14, 132, 18, 9, crustLight]]) f1 += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  b += g(f1, "paperCut");
  return seaDoc(W, H, b, { seed: 13, bg: back });
}

// ===========================================================================
// Bài 5 · hai thẻ vuông 1024
const S = 1024;
const W = SEA.water;
const rect = (fill, y0 = -20, y1 = S + 20) => `<rect x="-20" y="${y0}" width="${S + 40}" height="${y1 - y0 + 20}" fill="${fill}"/>`;

/** Dải sóng giấy: tờ phủ từ đường cong (vòm giữa cao hơn hai bên) tới đáy khung. */
const swell = (yCenter, yEdge, color, filt = "paperE", skew = 0) =>
  g(P(`M-20 ${r2(yEdge + 18)} C${r2(S * 0.22)} ${r2(yEdge + 4)} ${r2(S * (0.36 + skew))} ${r2(yCenter)} ${r2(S * (0.5 + skew))} ${r2(yCenter)} C${r2(S * (0.66 + skew))} ${r2(yCenter)} ${r2(S * 0.8)} ${r2(yEdge + 2)} ${S + 20} ${r2(yEdge + 16)} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, color), filt);

function openSea() {
  let b = rect(mix(T.giay, T.cham, 0.06), -20, 190);
  b += rect(W[1], 168);
  // các tờ nước nối nhau từ xa tới gần, sẫm dần
  const cols = [W[2], mix(W[2], W[3], 0.4), mix(W[2], W[3], 0.75), W[3], mix(W[3], W[4], 0.45), W[4]];
  const hs = [[196, 236], [270, 318], [350, 396], [440, 490], [550, 604], [690, 744]];
  cols.forEach((c, i) => {
    b += swell(hs[i][0], hs[i][1], c, i > 3 ? "paperDeep" : "paperE");
  });
  // dải sóng dài ở giữa: một tờ sáng mảnh nằm trên đỉnh vòm của ba tờ giữa, trải ra hai bên
  const crest = (yc, ye, color, op) =>
    g(P(`M-20 ${r2(ye + 4)} C${r2(S * 0.22)} ${r2(ye - 8)} ${r2(S * 0.36)} ${r2(yc - 4)} ${r2(S * 0.5)} ${r2(yc - 4)} C${r2(S * 0.66)} ${r2(yc - 4)} ${r2(S * 0.8)} ${r2(ye - 10)} ${S + 20} ${r2(ye + 2)} L${S + 20} ${r2(ye + 26)} C${r2(S * 0.8)} ${r2(ye + 14)} ${r2(S * 0.66)} ${r2(yc + 22)} ${r2(S * 0.5)} ${r2(yc + 22)} C${r2(S * 0.36)} ${r2(yc + 22)} ${r2(S * 0.22)} ${r2(ye + 16)} -20 ${r2(ye + 30)} Z`, color, ` opacity="${op}"`), "paperCut");
  b += crest(350, 396, SEA.surfaceLight, 0.62);
  b += crest(440, 490, SEA.surfaceLight, 0.5);
  b += crest(270, 318, SEA.surfaceLight, 0.4);
  // vài chấm gợn nhỏ ở hai bên (giấy sáng mờ), chừa giữa
  const rs = rng(77);
  let dots = "";
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const x = S / 2 + side * (230 + rs() * 230), y = 330 + rs() * 380;
    dots += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(26 + rs() * 22)}" ry="${r2(4 + rs() * 3)}" fill="${SEA.surfaceLight}" opacity="0.4"/>`;
  }
  b += g(dots, "paperCut");
  return seaDoc(S, S, b, { seed: 23 });
}

function palm({ x, y, h }) {
  const trunk = P(`M${r2(x - h * 0.03)} ${r2(y)} Q${r2(x + h * 0.05)} ${r2(y - h * 0.5)} ${r2(x + h * 0.14)} ${r2(y - h)} L${r2(x + h * 0.18)} ${r2(y - h)} Q${r2(x + h * 0.09)} ${r2(y - h * 0.5)} ${r2(x + h * 0.03)} ${r2(y)} Z`, SEA.trunk);
  const top = [x + h * 0.16, y - h];
  let leaves = "";
  for (const [deg, L, c] of [[-160, 1.0, SEA.grassDeep], [-125, 0.95, SEA.grass], [-90, 0.8, SEA.grassDeep], [-55, 0.95, SEA.grass], [-20, 1.0, SEA.grassDeep], [20, 0.8, SEA.grass], [160, 0.8, SEA.grass]]) {
    const l = h * 0.5 * L, a = (deg * Math.PI) / 180;
    const ex = top[0] + Math.cos(a) * l, ey = top[1] + Math.sin(a) * l + l * 0.25;
    const mx = top[0] + Math.cos(a) * l * 0.55, my = top[1] + Math.sin(a) * l * 0.55 - l * 0.12;
    const nx = -Math.sin(a) * l * 0.14, ny = Math.cos(a) * l * 0.14;
    leaves += P(`M${r2(top[0])} ${r2(top[1])} Q${r2(mx + nx)} ${r2(my + ny)} ${r2(ex)} ${r2(ey)} Q${r2(mx - nx)} ${r2(my - ny)} ${r2(top[0])} ${r2(top[1])} Z`, c);
  }
  return g(trunk, "paperFlat") + g(leaves, "paperE");
}

function gentleShore() {
  const sky = mix(T.giay, "#467FA3", 0.2);
  let b = rect(sky, -20, 300);
  // dải đất xa bên trái với dừa nhỏ
  b += g(P(`M-20 300 L-20 262 Q${r2(S * 0.1)} 250 ${r2(S * 0.22)} 270 Q${r2(S * 0.3)} 288 ${r2(S * 0.36)} 300 Z`, SEA.grassDeep), "paperFlat");
  b += palm({ x: 120, y: 268, h: 118 });
  b += rect(W[1], 300, 640);
  // sóng lớn êm: ba tờ nước nối nhau, tờ gần sáng hơn, mép trên có dải giấy sáng mảnh (không bọt dữ dội)
  b += swell(340, 366, W[2], "paperFlat", 0);
  b += swell(404, 440, mix(W[2], W[3], 0.35), "paperE", -0.08);
  // ngọn sóng lớn: dải giấy sáng mảnh chạy dọc mép trên tờ nước gần, nhấc lên ở bên phải
  b += g(P(`M-20 462 C${r2(S * 0.3)} 446 ${r2(S * 0.62)} 432 ${r2(S * 0.82)} 402 C${r2(S * 0.9)} 390 ${r2(S * 0.96)} 392 ${S + 20} 398 L${S + 20} 422 C${r2(S * 0.94)} 418 ${r2(S * 0.88)} 420 ${r2(S * 0.8)} 438 C${r2(S * 0.6)} 468 ${r2(S * 0.3)} 480 -20 492 Z`, T.giay, ` opacity="0.7"`), "paperCut");
  // bãi cát: sẫm ở phần ướt, sáng ở phần khô
  const wetTop = 560;
  b += g(P(`M-20 ${wetTop + 30} C${r2(S * 0.25)} ${wetTop - 6} ${r2(S * 0.6)} ${wetTop + 40} ${S + 20} ${wetTop - 10} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, SHORE.sandWet), "paperE");
  b += g(P(`M-20 ${r2(S * 0.82)} C${r2(S * 0.3)} ${r2(S * 0.78)} ${r2(S * 0.7)} ${r2(S * 0.84)} ${S + 20} ${r2(S * 0.8)} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, SHORE.sandDry), "paperE");
  // lưỡi nước tràn lên cát: tờ gỉ đồng nhạt trong mờ, mép trước là dải giấy sáng mảnh
  const tongue = `M-20 ${wetTop - 8} L${S + 20} ${wetTop - 22} L${S + 20} ${r2(S * 0.62)} C${r2(S * 0.86)} ${r2(S * 0.7)} ${r2(S * 0.7)} ${r2(S * 0.66)} ${r2(S * 0.56)} ${r2(S * 0.74)} C${r2(S * 0.42)} ${r2(S * 0.8)} ${r2(S * 0.3)} ${r2(S * 0.72)} ${r2(S * 0.16)} ${r2(S * 0.78)} C${r2(S * 0.08)} ${r2(S * 0.81)} 0 ${r2(S * 0.78)} -20 ${r2(S * 0.8)} Z`;
  b += g(P(tongue, W[0], ` opacity="0.86"`), "paperE");
  b += g(P(`M-20 ${r2(S * 0.8)} C0 ${r2(S * 0.78)} ${r2(S * 0.08)} ${r2(S * 0.81)} ${r2(S * 0.16)} ${r2(S * 0.78)} C${r2(S * 0.3)} ${r2(S * 0.72)} ${r2(S * 0.42)} ${r2(S * 0.8)} ${r2(S * 0.56)} ${r2(S * 0.74)} C${r2(S * 0.7)} ${r2(S * 0.66)} ${r2(S * 0.86)} ${r2(S * 0.7)} ${S + 20} ${r2(S * 0.62)} L${S + 20} ${r2(S * 0.64)} C${r2(S * 0.86)} ${r2(S * 0.72)} ${r2(S * 0.7)} ${r2(S * 0.68)} ${r2(S * 0.56)} ${r2(S * 0.76)} C${r2(S * 0.42)} ${r2(S * 0.82)} ${r2(S * 0.3)} ${r2(S * 0.74)} ${r2(S * 0.16)} ${r2(S * 0.8)} C${r2(S * 0.08)} ${r2(S * 0.83)} 0 ${r2(S * 0.8)} -20 ${r2(S * 0.82)} Z`, T.giay, ` opacity="0.7"`), "paperCut");
  // đá trên cát ướt, sát mép nước, không người
  b += rock({ x: 800, y: 700, r: 70, seed: 4 });
  b += rock({ x: 900, y: 760, r: 44, seed: 9 });
  b += rock({ x: 150, y: 905, r: 50, seed: 2, color: SHORE.rockDry, deep: SHORE.rockDryDeep });
  return seaDoc(S, S, b, { seed: 27 });
}

// ===========================================================================
const L3 = "ben-trong-trai-dat";
const L5 = "dong-dat-va-song-than";
const jobs = [
  [`${L3}.arrange.background_image`, layersBackground],
  [`${L5}.arrange.arrange_cross`, openSea],
  [`${L5}.arrange.arrange_shore`, gentleShore],
];

const OUTBASE = path.join(os.tmpdir(), "sk117-bmtd-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/be-mat-trai-dat/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/be-mat-trai-dat") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
