// SK-117 lô 2 (designer 05/12): hình giấy cắt cho Chơi mới của Discoverer #9 Nước đổi dạng.
//   Bài 2: bốn thẻ vuông 1024 của chuỗi `row` trên bãi cát, cùng bộ mảnh và cùng bờ cát với `explore_space` và hình câu q4
//          (render.mjs beach): arrange_dry_sand (cát khô), arrange_wave_in (sóng tràn lên, dựng lại hình q4 ở khung vuông,
//          không cắt từ khung 4:3), arrange_sand_bubbles (bọt khí sủi lên khắp mặt cát dưới lớp nước nông, không vỏ ốc),
//          arrange_wet_sand (cát sẫm ướt đẫm, lớp nước mỏng đã rút một nửa, vài lỗ li ti, không bọt).
//          Cách đọc ở cỡ thẻ 60–96 pt: khô = mảng vàng kem sáng; sóng = lưỡi nước có viền bọt trắng; bọt = nước gỉ đồng
//          lốm đốm chấm kem; ướt = cát nâu sẫm có vệt bóng nước.
//   Bài 6: nền bảng `stack` 5:6 (854×1024), ba tầng cao bằng nhau: trời xanh nhạt có Mặt Trời nhỏ ở góc · khoảng không
//          thung lũng giữa hai sườn đồi xanh thẫm, đáy có vệt sông · cận cảnh ngọn cỏ và vài lá to. Không mây, không sương mù,
//          không giọt nước (đó là thẻ bé đặt).
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn trong JPEG.
// Chạy từ gốc repo:  node design/illustrations/nuoc-doi-dang/sk117.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/nuoc-doi-dang/svg/, JPEG vào content/images/own/nuoc-doi-dang/
//   không --repo: <tmpdir>/sk117-ndd-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc, waveSurface, SHORE } from "../dai-duong/sea.mjs";
import { sunDisc } from "../he-mat-troi/kit.mjs";
import { ICE, T, SEA, mix, g, path as P, circle, poly, blob, r2, rng } from "./ice.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const rect = (W, H, fill) => `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${fill}"/>`;

// ===========================================================================
// Bài 2 · bốn thẻ bãi cát. Bộ mảnh như beach() của render.mjs: trời kem, dải biển xa có sóng giấy, mặt cát nghiêng nhẹ,
// dải cát sẫm ở đáy khung, hạt cát lấm tấm. Khung vuông 1024, u = 1024/768.
const S = 1024;
const u = S / 768;
const sandMid = mix(SHORE.sandWet, SHORE.sandDry, 0.35); // cát vừa (như hình q4)
const sandDark = mix(SHORE.sandWet, T.nau_dat, 0.45); // cát ướt đẫm, sẫm
const wcol = SEA.water[0];

function farSea(hz) {
  let b = rect(S, S, mix(T.giay, T.cham, 0.05));
  b += g(P(poly([[-20, hz], [S + 20, hz], [S + 20, S + 20], [-20, S + 20]]), SEA.water[1]), null);
  b += waveSurface({ x0: -20, x1: S + 20, y: hz + 40 * u, len: 110 * u, amp: 7 * u, back: SEA.surface, front: SEA.water[0], H: hz + 110 * u });
  return b;
}
function sandBody(sandTop, col, seed = 17) {
  let b = g(P(`M-20 ${r2(sandTop + 20 * u)} C${r2(S * 0.3)} ${r2(sandTop)} ${r2(S * 0.7)} ${r2(sandTop + 10 * u)} ${S + 20} ${r2(sandTop - 6 * u)} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, col), "paperE");
  b += g(P(`M-20 ${r2(S * 0.86)} C${r2(S * 0.3)} ${r2(S * 0.83)} ${r2(S * 0.7)} ${r2(S * 0.87)} ${S + 20} ${r2(S * 0.84)} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, mix(col, T.nau_dat, 0.12)), "paperFlat");
  const rs = rng(seed);
  let dots = "";
  for (let i = 0; i < 12; i++) dots += circle(S * (0.08 + rs() * 0.84), sandTop + 50 + rs() * (S - sandTop - 90), (2.5 + rs() * 2.5) * u, mix(col, T.nau_dat, 0.35));
  return b + g(dots, "paperCut");
}

function sandCard(state) {
  if (state === "dry") {
    // cát khô: biển lùi xa phía trên, bãi cát kem nhạt chiếm gần hết thẻ
    const hz = S * 0.2;
    return seaDoc(S, S, farSea(hz) + sandBody(hz + 70 * u, SHORE.sandDry), { seed: 21 });
  }
  if (state === "wave") {
    // sóng tràn lên (như hình câu q4, dựng lại ở khung vuông): lưỡi nước nhạt có viền bọt giấy trắng
    const hz = S * 0.24, sandTop = hz + 110 * u;
    let b = farSea(hz) + sandBody(sandTop, sandMid);
    const tongue = (dy, col, op) => P(`M-20 ${r2(sandTop - 10 * u)} L-20 ${r2(S * 0.6 + dy)} C${r2(S * 0.18)} ${r2(S * 0.66 + dy)} ${r2(S * 0.32)} ${r2(S * 0.56 + dy)} ${r2(S * 0.5)} ${r2(S * 0.62 + dy)} C${r2(S * 0.66)} ${r2(S * 0.68 + dy)} ${r2(S * 0.82)} ${r2(S * 0.57 + dy)} ${S + 20} ${r2(S * 0.61 + dy)} L${S + 20} ${r2(sandTop - 10 * u)} Z`, col, op ? ` opacity="${op}"` : "");
    b += g(tongue(8 * u, T.giay), "paperFlat");
    b += g(tongue(0, SEA.water[0], 0.88), "paperFlat");
    b += waveSurface({ x0: -20, x1: S + 20, y: sandTop + 18 * u, len: 130 * u, amp: 6 * u, back: SEA.surfaceLight, front: mix(SEA.water[0], T.giay, 0.25), H: sandTop + 70 * u });
    return seaDoc(S, S, b, { seed: 21 });
  }
  if (state === "bubbles") {
    // lớp nước nông gỉ đồng nhạt phủ cát; bọt khí tròn màu kem sủi lên từ khắp mặt cát qua lớp nước
    const hz = S * 0.2;
    let b = farSea(hz);
    const surf = S * 0.36, floor = S * 0.7;
    b += g(P(poly([[-20, surf], [S + 20, surf], [S + 20, S + 20], [-20, S + 20]]), wcol), "paperFlat");
    const under = mix(sandMid, wcol, 0.38);
    b += g(P(`M-20 ${r2(floor + 14 * u)} C${r2(S * 0.3)} ${r2(floor)} ${r2(S * 0.7)} ${r2(floor + 10 * u)} ${S + 20} ${r2(floor - 4 * u)} L${S + 20} ${S + 20} L-20 ${S + 20} Z`, under), "paperE");
    const rd = rng(23);
    let dd = "";
    for (let i = 0; i < 10; i++) dd += circle(S * (0.06 + rd() * 0.88), floor + 60 + rd() * (S - floor - 100), (2.5 + rd() * 2.5) * u, mix(under, T.nau_dat, 0.3));
    b += g(dd, "paperCut");
    b += waveSurface({ x0: -20, x1: S + 20, y: surf, len: 120 * u, amp: 6 * u, back: SEA.surface, front: mix(wcol, T.giay, 0.2), H: surf + 18 * u });
    // bảy cột bọt lệch nhau; chân mỗi cột là một bọt dẹt đang nhô khỏi mặt cát
    const cols = [0.09, 0.23, 0.37, 0.5, 0.64, 0.78, 0.91];
    const rb = rng(31);
    let bub = "";
    cols.forEach((cx, i) => {
      const x0 = S * cx + (rb() - 0.5) * 30;
      const yBase = floor + 8 + Math.sin(cx * 5) * 6;
      const top = surf + 50 + rb() * (floor - surf) * 0.45;
      const n = 3 + Math.floor(rb() * 3);
      bub += `<ellipse cx="${r2(x0)}" cy="${r2(yBase)}" rx="${r2(13 * u)}" ry="${r2(7 * u)}" fill="${T.giay}" opacity="0.92"/>`;
      for (let k = 0; k < n; k++) {
        const t = (k + 1) / n;
        const y = yBase - (yBase - top) * t;
        const x = x0 + Math.sin(t * Math.PI * 1.6 + i) * 10 * u;
        const r = (6 + 8 * t + rb() * 3) * u;
        bub += circle(x, y, r, T.giay, ` opacity="0.92"`);
        bub += circle(x - r * 0.35, y - r * 0.35, r * 0.28, mix(T.giay, T.cham, 0.12));
      }
    });
    b += g(bub, "paperFlat");
    return seaDoc(S, S, b, { seed: 21 });
  }
  // wet: cát sẫm ướt đẫm, lớp nước mỏng đã rút một nửa (mép nước gợn trên nửa trái), vệt bóng nước, lỗ li ti
  const hz = S * 0.2, sandTop = hz + 80 * u;
  let b = farSea(hz) + sandBody(sandTop, sandDark, 29);
  // lớp nước mỏng còn lại: giấy gỉ đồng trong mờ phủ nửa trái, mép phải gợn
  const film = `M-20 ${r2(sandTop + 8 * u)} L${r2(S * 0.42)} ${r2(sandTop + 2 * u)} C${r2(S * 0.36)} ${r2(S * 0.46)} ${r2(S * 0.44)} ${r2(S * 0.56)} ${r2(S * 0.32)} ${r2(S * 0.64)} C${r2(S * 0.22)} ${r2(S * 0.71)} ${r2(S * 0.2)} ${r2(S * 0.8)} ${r2(S * 0.06)} ${r2(S * 0.84)} L-20 ${r2(S * 0.86)} Z`;
  b += g(P(film, wcol, ` opacity="0.42"`), "paperCut");
  // vệt bóng nước trên cát ướt: dải giấy sáng mảnh nằm ngang
  let sheen = "";
  for (const [x, y, w] of [[0.62, 0.56, 0.2], [0.76, 0.66, 0.16], [0.56, 0.76, 0.22], [0.8, 0.84, 0.14], [0.3, 0.9, 0.18]]) {
    sheen += `<ellipse cx="${r2(S * x)}" cy="${r2(S * y)}" rx="${r2(S * w / 2)}" ry="${r2(5 * u)}" fill="${T.giay}" opacity="0.42"/>`;
  }
  b += g(sheen, "paperCut");
  // lỗ li ti (chỗ không khí vừa thoát ra): chấm sẫm có viền sáng lệch
  const rh = rng(41);
  let holes = "";
  for (let i = 0; i < 9; i++) {
    const x = S * (0.55 + rh() * 0.38), y = S * (0.56 + rh() * 0.36), r = (3.5 + rh() * 2) * u;
    holes += circle(x + r * 0.25, y + r * 0.25, r * 1.25, mix(sandDark, T.giay, 0.35)) + circle(x, y, r, mix(sandDark, T.muc_bong, 0.55));
  }
  b += g(holes, "paperCut");
  return seaDoc(S, S, b, { seed: 21 });
}

// ===========================================================================
// Bài 6 · nền bảng stack 5:6 (854×1024), ba tầng cao bằng nhau (341 px). Không mây, sương mù, giọt nước.
function dewStackBackground() {
  const W = 854, H = 1024, t = H / 3;
  const sky = mix(T.giay, "#467FA3", 0.36); // trời xanh nhạt (giấy sáng pha xanh biển PAL.sea của #7)
  let b = rect(W, H, sky);
  // tầng 1 · trời: Mặt Trời giấy vàng hoè nhỏ ở góc phải
  b += sunDisc({ cx: W - 110, cy: 104, r: 46, rays: 14, rayLen: 0.3, gap: 0.12 });
  // tầng 2 · thung lũng: trời nối xuống (không thêm tờ nhạt để khỏi giống sương mù), dãy núi xa, hai sườn đồi xanh thẫm, đáy có cỏ và vệt sông
  const far = mix(ICE.hillFar, T.giay, 0.3);
  b += g(P(`M-20 ${r2(t + 150)} Q${r2(W * 0.3)} ${r2(t + 70)} ${r2(W * 0.52)} ${r2(t + 130)} Q${r2(W * 0.72)} ${r2(t + 80)} ${W + 20} ${r2(t + 140)} L${W + 20} ${r2(2 * t)} L-20 ${r2(2 * t)} Z`, far), "paperFlat");
  const floorY = 2 * t - 36;
  b += g(P(poly([[-20, floorY], [W + 20, floorY - 6], [W + 20, 2 * t + 20], [-20, 2 * t + 20]]), SEA.grass), "paperFlat");
  // vệt sông nhỏ uốn ở đáy thung lũng
  b += g(P(`M${r2(W * 0.4)} ${r2(floorY + 2)} C${r2(W * 0.46)} ${r2(floorY + 10)} ${r2(W * 0.38)} ${r2(floorY + 22)} ${r2(W * 0.48)} ${r2(2 * t + 4)} L${r2(W * 0.6)} ${r2(2 * t + 4)} C${r2(W * 0.5)} ${r2(floorY + 22)} ${r2(W * 0.56)} ${r2(floorY + 10)} ${r2(W * 0.47)} ${r2(floorY + 2)} Z`, SEA.water[0]), "paperCut");
  const slopeL = [[-20, t + 70], [80, t + 96], [190, t + 170], [300, t + 250], [380, floorY + 4], [-20, floorY + 40]];
  const slopeR = [[W + 20, t + 50], [W - 90, t + 80], [W - 200, t + 160], [W - 310, t + 240], [W - 390, floorY + 4], [W + 20, floorY + 40]];
  const deep = mix(T.la_tre, T.cham_deep, 0.45), mid = mix(T.la_tre, T.cham_deep, 0.25);
  for (const [pts, dx] of [[slopeL, -1], [slopeR, 1]]) {
    b += g(P(poly(pts.map(([x, y]) => [x + dx * 14, y + 10])), deep), "paperE");
    b += g(P(poly(pts), mid), "paperFlat");
  }
  // vài cây nhỏ trên hai sườn (ngọn tròn giấy)
  for (const [x, y, s] of [[70, t + 120, 22], [140, t + 170, 18], [W - 70, t + 104, 22], [W - 150, t + 150, 18]]) {
    b += g(circle(x + 3, y + 3, s, deep)) + g(circle(x, y, s * 0.86, SEA.grassDeep), "paperFlat");
  }
  // tầng 3 · cận cảnh mặt đất: dải đất, ngọn cỏ ba lớp màu, ba lá to
  const g3 = 2 * t;
  b += g(P(poly([[-20, g3 + 8], [W + 20, g3], [W + 20, H + 20], [-20, H + 20]]), mix(SEA.grassDeep, T.nau_dat, 0.35)), "paperE");
  b += g(P(poly([[-20, H - 70], [W + 20, H - 82], [W + 20, H + 20], [-20, H + 20]]), mix(T.nau_dat, T.muc_bong, 0.25)), "paperFlat");
  const blade = (x, yb, h, w, lean, col) => P(`M${r2(x - w / 2)} ${r2(yb)} Q${r2(x - w * 0.2 + lean * 0.4)} ${r2(yb - h * 0.6)} ${r2(x + lean)} ${r2(yb - h)} Q${r2(x + w * 0.25 + lean * 0.4)} ${r2(yb - h * 0.55)} ${r2(x + w / 2)} ${r2(yb)} Z`, col);
  const rg = rng(61);
  const shades = [mix(T.la_tre, T.cham_deep, 0.35), T.la_tre, SEA.grass];
  shades.forEach((col, layer) => {
    let s = "";
    for (let i = 0; i < 26; i++) {
      const x = -10 + (i + rg() * 0.8) * ((W + 20) / 26);
      const yb = H - 40 + layer * 10;
      const h = 150 + rg() * 130 - layer * 30;
      s += blade(x, yb, h, 20 + rg() * 12, (rg() - 0.5) * 70, col);
    }
    b += g(s, layer === 0 ? "paperE" : "paperFlat");
  });
  // lá to: hai nửa lá hai sắc (gân giữa là khe giữa hai nửa, không vẽ nét)
  const leaf = (x, y, L, deg, col, colB) => {
    const half = (side, c) => P(`M0 0 C${r2(L * 0.25)} ${r2(side * L * 0.26)} ${r2(L * 0.7)} ${r2(side * L * 0.24)} ${r2(L)} 0 C${r2(L * 0.7)} ${r2(side * L * 0.03)} ${r2(L * 0.3)} ${r2(side * L * 0.03)} 0 0 Z`, c);
    return `<g transform="translate(${x} ${y}) rotate(${deg})">${g(half(-1, col), "paperE")}${g(half(1, colB), "paperFlat")}</g>`;
  };
  b += leaf(70, H - 70, 230, -38, mix(T.la_tre, T.vang_hoe, 0.18), mix(T.la_tre, T.cham_deep, 0.2));
  b += leaf(W - 60, H - 60, 250, -148, mix(T.la_tre, T.vang_hoe, 0.25), mix(T.la_tre, T.cham_deep, 0.15));
  b += leaf(W * 0.48, H - 30, 190, -78, mix(T.la_tre, T.vang_hoe, 0.12), mix(T.la_tre, T.cham_deep, 0.28));
  return seaDoc(W, H, b, { seed: 13, bg: sky });
}

// ===========================================================================
const L2 = "khong-khi-o-quanh-ta";
const L6 = "suong-may-va-giot-nuoc";
const jobs = [
  [`${L2}.arrange.arrange_dry_sand`, () => sandCard("dry")],
  [`${L2}.arrange.arrange_wave_in`, () => sandCard("wave")],
  [`${L2}.arrange.arrange_sand_bubbles`, () => sandCard("bubbles")],
  [`${L2}.arrange.arrange_wet_sand`, () => sandCard("wet")],
  [`${L6}.arrange.background_image`, dewStackBackground],
];

const OUTBASE = path.join(os.tmpdir(), "sk117-ndd-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/nuoc-doi-dang/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/nuoc-doi-dang") : path.join(OUTBASE, "jpg");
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
