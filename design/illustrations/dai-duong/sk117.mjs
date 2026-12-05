// SK-117 lô 1 (designer 05/12): hình giấy cắt cho Chơi mới của Discoverer #8 Đại dương.
//   Bài 3: bốn thẻ vòng thuỷ triều (vuông 1024), cùng một cảnh với `explore_tide` (render.mjs beachFrame): bãi cát
//          nhìn ngang dốc từ trái (biển) lên phải (bờ), tảng đá có cây nhỏ làm mốc, hàng cây trên bờ. Chỉ khác mực
//          nước và bằng chứng trên cát. arrange_high / arrange_low dựng lại từ cùng bộ mảnh (không cắt từ hai khung
//          780×420 cũ: khung quá dẹt cho thẻ vuông), arrange_going_out / arrange_coming_in là hai lúc ở giữa.
//   Bài 5: nền bảng `stack` 5:6 (854×1024): mặt cắt cột nước ba tầng cao bằng nhau, cùng màu, cùng tia nắng với
//          `explore_light`; không con vật, không rong, không chấm sáng của con vật.
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn trong JPEG.
// Chạy từ gốc repo:  node design/illustrations/dai-duong/sk117.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/dai-duong/svg/, JPEG vào content/images/own/dai-duong/
//   không --repo: <tmpdir>/sk117-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { g, path as P, circle, poly, blob, r2, mix, rng } from "../he-mat-troi/lib.mjs";
import { T, SEA, SHORE, seaDoc, waterBands, waveSurface, sunShafts, tree } from "./sea.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const W_ = SEA.water;

// ===========================================================================
// Bài 3 · bốn thẻ thuỷ triều. Toạ độ gốc là khung 780×420 của beachFrame (render.mjs): x giữ nguyên, mặt bãi, mực
// nước, vũng nước đi qua Y() (dốc bãi giãn 1,55 lần cho vừa khung vuông). Khung thẻ là cửa sổ vuông x 40–780,
// y 0–740 phóng lên 1024. Tảng đá và cây giữ hình (phóng đều 1,2 quanh chân đá), chỉ dời theo Y().
// Bằng chứng trên cát (thẻ nhỏ cỡ 60–96 pt nên phải đọc được từ xa): cát vừa bị nước phủ là một lớp giấy ướt sẫm
// chạy dọc mặt bãi (thẻ nước rút dần, triều xuống); thẻ nước dâng dần không có lớp ấy, cát khô nhạt xuống tận mép
// nước, có lưỡi sóng bọt trắng tràn lên.
const VX = 40, VS = 740;
const K = 1.55;
const Y = (y) => 150 + (y - 150) * K;
const DRY_LINE = 244; // đường triều lên cao nhất (toạ độ gốc): phía trên luôn là cát khô
const SEA_LEVEL = { high: 252, going_out: 300, coming_in: 300, low: 340 };

function crests(x0, x1, y, len, amp, color) {
  let d = `M${x0} ${y + 10} L${x0} ${y}`;
  for (let x = x0; x < x1; x += len) d += ` Q${r2(x + len / 2)} ${r2(y - amp * 2)} ${r2(Math.min(x + len, x1))} ${y}`;
  return P(d + ` L${x1} ${y + 10} Z`, color);
}
const GROUND = [[-20, 360], [120, 346], [260, 320], [400, 290], [520, 260], [600, 236], [660, 200], [700, 168], [800, 150]];
/** y của mặt bãi (toạ độ gốc) tại x. */
function groundAt(x) {
  for (let i = 1; i < GROUND.length; i++) {
    const [x0, y0] = GROUND[i - 1], [x1, y1] = GROUND[i];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return GROUND[GROUND.length - 1][1];
}
/** x nơi mặt bãi chạm độ cao y (toạ độ gốc). */
function shoreX(y) {
  for (let i = 1; i < GROUND.length; i++) {
    const [x0, y0] = GROUND[i - 1], [x1, y1] = GROUND[i];
    if (y <= y0 && y >= y1) return x0 + ((y0 - y) / (y0 - y1)) * (x1 - x0);
  }
  return 0;
}
/** Dải chạy dọc mặt bãi từ xa tới xb, dày th (toạ độ khung). */
function skin(xa, xb, th, taper = 0) {
  const top = [], bot = [];
  for (let x = xa; x <= xb + 0.1; x += (xb - xa) / 16) {
    const t = taper > 0 ? Math.min(1, 0.15 + (x - xa) / taper) : 1;
    top.push([x, Y(groundAt(x)) - 1]);
    bot.unshift([x, Y(groundAt(x)) + th * t]);
  }
  return poly([...top, ...bot]);
}
/** Vũng nước dẹt nằm trên mặt bãi tại x, rộng w, nằm sâu dy dưới mặt bãi. */
function pool(x, w, dy = 6) {
  const y = Y(groundAt(x)) + dy;
  return P(`M${r2(x - w / 2)} ${r2(y)} C${r2(x - w / 4)} ${r2(y - 10)} ${r2(x + w / 4)} ${r2(y - 10)} ${r2(x + w / 2)} ${r2(y)} C${r2(x + w / 4)} ${r2(y + 8)} ${r2(x - w / 4)} ${r2(y + 8)} ${r2(x - w / 2)} ${r2(y)} Z`, W_[0]);
}

function tideCard(state) {
  const level = SEA_LEVEL[state], seaY = Y(level), shore = shoreX(level);
  const G = GROUND.map(([x, y]) => [x, Y(y)]);
  const X1 = VX + VS + 30, B = VS + 30;
  const close = (pts, dy = 0) => poly([...pts.map(([x, y]) => [x, y + dy]), [X1, B], [-20, B]]);
  const wetDark = mix(SHORE.sandWet, T.nau_dat, 0.5);
  const SK = 64; // độ dày lớp mặt bãi
  let b = "";
  b += g(P(poly([[-20, -20], [X1, -20], [X1, B], [-20, B]]), T.giay), null);
  b += g(P(poly([[-20, seaY], [X1, seaY], [X1, B], [-20, B]]), W_[1]), null);
  b += g(crests(-20, X1, seaY, 64, 6, W_[2]), "paperFlat");
  for (const [x, y, s] of [[690, 168, 30], [726, 160, 38], [760, 156, 28]]) b += tree({ x, y: Y(y) + 4, s });
  // thân bãi (cát), lớp đất sẫm sâu bên dưới
  b += g(P(close(G), SHORE.sandWet), "paperE");
  b += g(P(close(G, 190), mix(SHORE.sandWet, T.nau_dat, 0.22)), "paperFlat");
  // lớp mặt bãi phía trên mép nước: cát khô nhạt; cát vừa bị nước phủ (nước rút dần, triều xuống) là giấy ướt sẫm
  // từ mép nước lên tới đường triều cao; lúc nước dâng dần thì cát khô xuống tận mép nước
  const xDry = state === "going_out" || state === "low" ? shoreX(DRY_LINE) : shore;
  if (xDry > shore) b += g(P(skin(shore, xDry + 2, SK, 60), wetDark), "paperFlat");
  b += g(P(skin(xDry, X1, SK, xDry === shore ? 60 : 0), SHORE.sandDry), "paperFlat");
  // tảng đá mốc có cây nhỏ trên đỉnh (hình như beachFrame), phóng 1,2 quanh chân đá
  const R = 1.2, fx = 530, fy = 284, dy = Y(284) - 284 + 12;
  const rk = ([x, y]) => [fx + (x - fx) * R, fy + dy + (y - fy) * R];
  const rockPts = [[484, 284], [478, 220], [494, 156], [530, 140], [566, 156], [576, 214], [570, 266], [530, 280]].map(rk);
  b += g(P(blob(rockPts.map(([x, y]) => [x + 10, y + 7])), SHORE.rockDeep), "paperE");
  b += g(P(blob(rockPts), SHORE.rock), "paperFlat");
  b += g(P(blob([[492, 150], [530, 128], [566, 150], [530, 160]].map(rk)), SEA.grassDeep), "paperFlat");
  const [t1x, t1y] = rk([522, 140]), [t2x, t2y] = rk([546, 142]);
  b += tree({ x: t1x, y: t1y, s: 26 }) + tree({ x: t2x, y: t2y, s: 20 });
  const grain = mix(SHORE.sandWet, T.nau_dat, 0.55);
  if (state === "high") {
    // nước dâng phủ bãi tới chân tảng đá (giấy trong mờ, thấy mờ cát)
    b += g(P(poly([[-20, seaY + 4], [X1, seaY + 4], [X1, B], [-20, B]]), W_[1], ` opacity="0.72"`), "paperFlat");
  } else if (state === "low") {
    b += g(pool(196, 92) + pool(300, 74) + pool(392, 60), "paperCut");
    b += g(circle(250, Y(groundAt(250)) + 22, 5, grain) + circle(350, Y(groundAt(350)) + 20, 5, grain), "paperCut");
  } else if (state === "going_out") {
    b += g(pool(372, 70) + pool(446, 56), "paperCut");
    b += g(circle(410, Y(groundAt(410)) + 20, 5, grain), "paperCut");
  } else {
    // nước dâng dần: hai lưỡi sóng mỏng có viền bọt giấy trắng tràn lên cát khô, ngay trên mép nước
    for (const [xa, xb, h] of [[shore - 40, shore + 80, 26], [shore + 50, shore + 140, 20]]) {
      const ya = Y(groundAt(xa)) + 4, yb = Y(groundAt(xb)) + 4;
      const at = (t, lift) => [xa + (xb - xa) * t, ya + (yb - ya) * t - lift];
      const lobe = (lift, back) => {
        const [c1x, c1y] = at(0.3, lift), [c2x, c2y] = at(0.8, lift), [d1x, d1y] = at(0.8, back), [d2x, d2y] = at(0.3, back);
        return `M${r2(xa)} ${r2(ya)} C${r2(c1x)} ${r2(c1y)} ${r2(c2x)} ${r2(c2y)} ${r2(xb)} ${r2(yb)} C${r2(d1x)} ${r2(d1y)} ${r2(d2x)} ${r2(d2y)} ${r2(xa)} ${r2(ya)} Z`;
      };
      b += g(P(lobe(h, -8), W_[0], ` opacity="0.92"`), "paperFlat");
      b += g(P(lobe(h + 5, h - 6), T.giay), "paperCut");
    }
  }
  const sc = r2((1024 / VS) * 1e4) / 1e4;
  return seaDoc(1024, 1024, `<g transform="scale(${sc}) translate(${-VX} 0)">${b}</g>`, { seed: 15, bg: T.giay });
}

// ===========================================================================
// Bài 5 · nền stack 5:6 (854×1024). Ba tầng cao bằng nhau dưới dải mặt nước sóng giấy: gỉ đồng sáng có bốn tia nắng
// thẳng xuống; xanh lam thẫm có một tia ngắn rồi tắt; chàm sẫm gần đen, vài hạt tuyết biển trắng li ti đang rơi,
// đáy là dải bùn nâu đất phẳng. Màu như explore_light (SEA.water 0, 3, 6).
function deepSeaBackground() {
  const W = 854, H = 1024;
  const top = 92, bed = 960; // mặt nước, mặt bùn
  const tier = (bed - top) / 3;
  const t1 = top, t2 = top + tier, t3 = top + 2 * tier;
  let b = "";
  b += waveSurface({ x0: -20, x1: W + 20, y: top, len: 96, amp: 11, front: W_[0], H: t2 + 10 });
  b += waterBands({ W, H, bands: [[t2, W_[3]], [t3, W_[6]]], amp: 4, deepFrom: 0, seed: 43, flatFirst: false });
  // tầng một: bốn tia thẳng xuống, tắt trước mép tầng hai; tầng hai: một tia ngắn lọt xuống rồi tắt
  b += sunShafts({ y0: t1 + 14, rays: [[150, tier - 30], [330, tier - 50], [520, tier - 20], [700, tier - 60]], slant: 0.1, w: 20, opacity: 0.55 });
  b += sunShafts({ y0: t2 + 6, rays: [[430, tier * 0.42]], slant: 0.1, w: 16, opacity: 0.32 });
  // tầng ba: tuyết biển, hạt trắng li ti (giấy trong mờ)
  const rand = rng(117);
  let snow = "";
  for (let i = 0; i < 26; i++) {
    const x = 30 + rand() * (W - 60), y = t3 + 30 + rand() * (bed - t3 - 60);
    snow += circle(x, y, 2.2 + rand() * 2.4, T.giay, ` opacity="${r2(0.55 + rand() * 0.3)}"`);
  }
  b += g(snow, "paperCut");
  // đáy bùn phẳng: hai lớp giấy nâu đất
  const mud = (y, color, f) => g(P(poly([[-20, y], [W * 0.3, y - 3], [W * 0.62, y + 2], [W + 20, y - 2], [W + 20, H + 20], [-20, H + 20]]), color), f);
  b += mud(bed, mix(T.nau_dat, T.muc_bong, 0.3), "paperDeep");
  b += mud(bed + 30, mix(T.nau_dat, T.muc_bong, 0.5), "paperFlat");
  return seaDoc(W, H, b, { seed: 9 });
}

// ===========================================================================
const L3 = "song-va-thuy-trieu";
const L5 = "bien-sau-toi-tam";
const jobs = [
  [`${L3}.arrange.arrange_high`, () => tideCard("high")],
  [`${L3}.arrange.arrange_going_out`, () => tideCard("going_out")],
  [`${L3}.arrange.arrange_low`, () => tideCard("low")],
  [`${L3}.arrange.arrange_coming_in`, () => tideCard("coming_in")],
  [`${L5}.arrange.background_image`, deepSeaBackground],
];

const OUTBASE = path.join(os.tmpdir(), "sk117-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/dai-duong/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/dai-duong") : path.join(OUTBASE, "jpg");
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
