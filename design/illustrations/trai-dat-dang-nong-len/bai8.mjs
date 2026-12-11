// SK-110 (designer 2, 05/12): hình giấy cắt bài 8 "Rừng và biển giữ các-bon"
// (content/scientist/trai-dat-dang-nong-len/08-rung-va-bien-giu-carbon.md, brief "[hình vẽ]"; mảnh chung ở kit58.mjs).
// Khí các-bô-níc = quả bóng nhỏ xám xanh `gasBall` (cùng ý quả bóng `airJars` của bài 2: một quả bóng là một phần khí).
// "Tô sáng" = cả cảnh phủ giấy điệp mờ, phần được nói tới vẽ lại rõ (lit). Không lửa cao (than chỉ ửng cam), không ống
// khói, không người, không máy; không mũi tên, không chữ, không số.
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai8.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, T, K, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, card, docLight, tf, G, qpts, ribbon,
  roundLeaf, stem, trunk, canopyBlob, litter, rain, waterDrop, sunbeam, rabbitA, mushroom, log, plankton, bigTree, kelpStalk,
  coral, storyCard, think, opt, full, band, pp, lit, veil, sun, sunPlain, beam, cloudG, gasBall, gasBalls, gasScatter,
  coalLump, seaCucumber, seagrass, grassBlades, ringPts, smooth, run,
} from "./kit58.mjs";
import { cracks } from "../di-truyen-va-thich-nghi/kit46.mjs";

const L8 = "rung-va-bien-giu-carbon";

// ---------------------------------------------------------------------------
// Mảnh riêng
/** Chấm phù du xanh lục tí hon / chấm nâu nhạt rơi (có bản mờ phía trên). */
function specks(x0, y0, w, h, n, { seed = 3, col = "#6FA84E", r = 6, falling = false } = {}) {
  const rand = rng(seed);
  let s = "", gh = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rand() * w, y = y0 + rand() * h, rr = r * (0.7 + rand() * 0.6);
    s += cD(x, y, rr, col);
    if (falling) gh += cD(x, y - rr * 3, rr * 0.8, col, ' opacity="0.35"') + cD(x, y - rr * 5.5, rr * 0.6, col, ' opacity="0.18"');
  }
  return (gh ? gD(gh, "paperCut") : "") + gD(s, "paperFlat");
}
/** Vỉa than đen bóng giữa lớp đá xám. */
function coalSeam(x0, x1, y, th, seed = 4) {
  return gD(pD(tornBand(x0, x1, y, y + th, 5, seed, 40), K.coal.face), "paperFlat") + gD(rect(x0, y + th * 0.25, x1 - x0, th * 0.12, K.coal.light, ' opacity="0.7"'), "paperCut");
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p2 `oceanPump`: trời có bóng khí sát mặt nước, vài quả đã chìm; lớp nước sáng có phù du; nước sâu thẫm có chấm nâu rơi; đáy bùn có lớp chấm nâu. */
function p2() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#DCE8EA");
  s += sunPlain(W * 0.9, H * 0.08, 34);
  s += band(-20, W + 20, H * 0.2, H + 20, K.seaPale, 3, 3);
  s += gD(rect(-5, H * 0.42, W + 10, H * 0.4, K.sea.face), "paperFlat") + gD(rect(-5, H * 0.6, W + 10, H * 0.3, K.seaDeep.face), "paperFlat");
  s += gasBalls([[W * 0.12, H * 0.12], [W * 0.3, H * 0.1], [W * 0.5, H * 0.13], [W * 0.7, H * 0.11]], 20);
  s += gasBalls([[W * 0.22, H * 0.27], [W * 0.62, H * 0.3]], 18);
  s += specks(0, H * 0.24, W, H * 0.16, 46, { seed: 3, col: "#4E9A3A", r: 5 });
  s += specks(W * 0.05, H * 0.46, W * 0.9, H * 0.3, 18, { seed: 5, col: "#C9A87A", r: 7, falling: true });
  s += band(-20, W + 20, H * 0.86, H + 20, K.mud, 4, 4);
  s += specks(0, H * 0.84, W, H * 0.04, 40, { seed: 8, col: "#A68A62", r: 5 });
  return card(W, H, s);
}
/** Mặt cắt đất dùng chung cho read_p4, thẻ Chơi, nền vòng: trời, mặt đất, đất nâu, đá xám có vỉa than. */
function section(x, y, w, h, { gy = 0.5, soil = 0.68, coal = 0.84 } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += band(x - 20, x + w + 20, y + h * gy, y + h + 20, K.meadow, 3, 4);
  s += band(x - 20, x + w + 20, y + h * (gy + 0.04), y + h + 20, K.soil, 5, 4);
  s += band(x - 20, x + w + 20, y + h * soil, y + h + 20, K.rock, 7, 4);
  s += coalSeam(x - 20, x + w + 20, y + h * coal, h * 0.06, 9);
  return s;
}
/** read_p4 `carbonLoop`: trời có bóng khí, cây (trái), thỏ (giữa), đống lá rụng (phải), đất, đá có vỉa than; xếp thành vòng lỏng, không nối. */
function p4({ W, H } = R32) {
  // k: tỉ lệ theo chiều cao khung 3:2 gốc (683) để bản 5:2 câu hỏi mở giữ cỡ vật tương đối.
  const k = H / R32.H;
  let s = section(0, 0, W, H, { gy: 0.56, soil: 0.74, coal: 0.86 });
  s += gasBalls([[W * 0.38, H * 0.12], [W * 0.5, H * 0.08], [W * 0.62, H * 0.13]], 22 * k);
  s += bigTree(W * 0.2, H * 0.58, H * 0.5, { seed: 3 });
  s += rabbitA(W * 0.52, H * 0.58, 0.55 * k);
  s += gD(pD(`M${r2(W * 0.7)} ${r2(H * 0.59)} C${r2(W * 0.74)} ${r2(H * 0.5)} ${r2(W * 0.86)} ${r2(H * 0.5)} ${r2(W * 0.9)} ${r2(H * 0.59)} Z`, "#7E5532"), "paperE");
  s += litter(W * 0.7, W * 0.9, H * 0.52, H * 0.58, { n: 9, seed: 5, s: 0.6 * k });
  return card(W, H, s);
}
/** Ba lựa chọn Dừng lại nghĩ `logThink`: cùng nền rừng, cùng khúc cây đổ. */
function forestFloor(x, y, w, h) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C9D9C4");
  s += canopyBlob(x + w * 0.2, y, w * 0.4, h * 0.16, G.canopy, { seed: 3 }) + canopyBlob(x + w * 0.8, y + h * 0.02, w * 0.4, h * 0.14, G.canopyFar, { seed: 4 });
  return s + band(x - 20, x + w + 20, y + h * 0.62, y + h + 20, G.floor, 4, 4);
}
const theLog = (x, y, w, h) => log(x + w * 0.18, x + w * 0.82, y + h * 0.62, h * 0.08, { moss: true, rotten: true }) + mushroom(x + w * 0.4, y + h * 0.56, h * 0.1) + mushroom(x + w * 0.52, y + h * 0.565, h * 0.08, { lean: 6 });
const thinkAir = () => think((x, y, w, h) => forestFloor(x, y, w, h) + theLog(x, y, w, h) + gasBalls([[x + w * 0.36, y + h * 0.4], [x + w * 0.5, y + h * 0.32], [x + w * 0.62, y + h * 0.42]], w * 0.03) + specks(x + w * 0.3, y + h * 0.72, w * 0.4, h * 0.14, 10, { seed: 4, col: "#4A3424", r: 5 }));
const thinkVanish = () => think((x, y, w, h) => forestFloor(x, y, w, h) + `<g opacity="0.22">${log(x + w * 0.18, x + w * 0.82, y + h * 0.62, h * 0.08, {})}</g>`);
const thinkRain = () => think((x, y, w, h) => forestFloor(x, y, w, h) + theLog(x, y, w, h) + cloudG(x + w * 0.5, y + h * 0.2, w * 0.46, 3) + rain(x + w * 0.3, x + w * 0.7, y + h * 0.28, y + h * 0.52, { n: 12, len: 22, w: 4, seed: 7 }));

// ---------------------------------------------------------------------------
// Chơi `carbonCards`: sáu thẻ cùng mặt cắt trời–rừng–đất, chỉ đổi phần được tô sáng
const SEC = { gy: 0.5, soil: 0.7, coal: 0.84 };
function cardBase(x, y, w, h) {
  let s = section(x, y, w, h, SEC);
  s += trunk(x + w * 0.5, y + h * 0.26, y + h * 0.52, w * 0.07, K.bark, { seed: 3 });
  s += canopyBlob(x + w * 0.5, y + h * 0.22, w * 0.3, h * 0.14, G.canopy, { seed: 5 });
  s += canopyBlob(x + w * 0.16, y + h * 0.38, w * 0.14, h * 0.1, G.canopyFar, { seed: 6 }) + canopyBlob(x + w * 0.86, y + h * 0.4, w * 0.14, h * 0.09, G.canopyFar, { seed: 7 });
  return s;
}
const cc = (part) => () => storyCard(lit(cardBase, part));
const cardCoal = cc((x, y, w, h) => gD(rect(x - 6, y + h * 0.7, w + 12, h * 0.4, K.rock.face), "paperFlat") + coalSeam(x - 20, x + w + 20, y + h * 0.82, h * 0.08, 9));
const cardAir = cc((x, y, w, h) => gasScatter(x + w * 0.06, y + h * 0.02, w * 0.88, h * 0.12, 6, w * 0.035, { seed: 4 }));
const cardBurn = cc((x, y, w, h) => {
  let s = "";
  for (const [kx, ky, r, sd, gl] of [[0.62, 0.48, 0.05, 3, 0.8], [0.72, 0.49, 0.045, 5, 0], [0.67, 0.44, 0.04, 7, 0.6]]) s += coalLump(x + w * kx, y + h * ky, w * r, { seed: sd, glow: gl });
  return s + gasBalls([[x + w * 0.64, y + h * 0.34], [x + w * 0.72, y + h * 0.26], [x + w * 0.62, y + h * 0.18]], w * 0.03);
});
const cardLeaves = cc((x, y, w, h) => canopyBlob(x + w * 0.5, y + h * 0.22, w * 0.3, h * 0.14, G.canopy, { seed: 5 }) + gasBalls([[x + w * 0.3, y + h * 0.1], [x + w * 0.5, y + h * 0.05], [x + w * 0.72, y + h * 0.1]], w * 0.03));
const cardBuried = cc((x, y, w, h) => {
  let s = gD(rect(x - 6, y + h * 0.54, w + 12, h * 0.16, K.peat.face), "paperFlat");
  for (const [kx, ky, L, deg] of [[0.2, 0.6, 0.3, -6], [0.56, 0.64, 0.34, 4], [0.4, 0.58, 0.22, 10]]) s += tf(x + w * kx, y + h * ky, gD(rect(0, -h * 0.018, w * L, h * 0.036, K.bark.deep, ' rx="10"') + rect(4, -h * 0.012, w * L - 8, h * 0.02, K.bark.face, ' rx="8"'), "paperFlat"), { rot: deg });
  return s;
});
const cardWood = cc((x, y, w, h) => trunk(x + w * 0.5, y + h * 0.26, y + h * 0.52, w * 0.07, K.bark, { seed: 3 }) + gasBalls([[x + w * 0.5, y + h * 0.34], [x + w * 0.49, y + h * 0.42], [x + w * 0.51, y + h * 0.49]], w * 0.018));
/** background_image `carbonRing` 5:6: trời có bóng khí, dải rừng, đất nâu, đá có vỉa than; vòng sáu chỗ trống kem. */
function carbonRing() {
  const { W, H } = B56;
  let s = section(0, 0, W, H, { gy: 0.34, soil: 0.62, coal: 0.86 });
  s += gasBalls([[W * 0.1, H * 0.06], [W * 0.9, H * 0.08], [W * 0.82, H * 0.16]], 18);
  for (let i = 0; i < 7; i++) s += canopyBlob(W * (0.04 + i * 0.155), H * 0.3, W * 0.1, H * 0.05, i % 2 ? G.canopy : G.canopyFar, { seed: i + 3 });
  const cx = W / 2, cy = H * 0.52, R = W * 0.33, sr = W * 0.11;
  const ring = `M${r2(cx - R - 12)} ${r2(cy)} A${r2(R + 12)} ${r2(R + 12)} 0 1 0 ${r2(cx + R + 12)} ${r2(cy)} A${r2(R + 12)} ${r2(R + 12)} 0 1 0 ${r2(cx - R - 12)} ${r2(cy)} Z M${r2(cx - R + 12)} ${r2(cy)} A${r2(R - 12)} ${r2(R - 12)} 0 1 1 ${r2(cx + R - 12)} ${r2(cy)} A${r2(R - 12)} ${r2(R - 12)} 0 1 1 ${r2(cx - R + 12)} ${r2(cy)} Z`;
  s += gD(pD(ring, "#FFFFFF", ' fill-rule="evenodd" opacity="0.4"'), "paperCut");
  for (const [px, py] of ringPts(cx, cy, R, 6)) s += gD(cD(px, py, sr + 8, T.giay_lom), "paperFlat") + gD(cD(px, py, sr, T.giay), "paperE");
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
// Quiz
/** q1 (ẩn) và `treeCircles`: một cây tán xanh trên đồi cỏ; bản lựa chọn có mặt cắt rễ dưới đất. */
function hillTree(x, y, w, h, { roots = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  s += pp(`M${r2(x - 20)} ${r2(y + h + 20)} L${r2(x - 20)} ${r2(y + h * 0.7)} C${r2(x + w * 0.3)} ${r2(y + h * 0.56)} ${r2(x + w * 0.7)} ${r2(y + h * 0.56)} ${r2(x + w + 20)} ${r2(y + h * 0.7)} L${r2(x + w + 20)} ${r2(y + h + 20)} Z`, K.meadow, "paperE", 0, -8);
  if (roots) s += band(x - 20, x + w + 20, y + h * 0.72, y + h + 20, K.soil, 3, 3);
  s += trunk(x + w * 0.5, y + h * 0.36, y + h * 0.62, w * 0.06, K.bark, { seed: 4 });
  s += canopyBlob(x + w * 0.5, y + h * 0.3, w * 0.28, h * 0.17, G.canopy, { seed: 5 });
  return s;
}
const ROOTS = (x, y, w, h) => {
  let r = "";
  for (const [ex, ey] of [[0.32, 0.86], [0.42, 0.92], [0.58, 0.92], [0.68, 0.86], [0.5, 0.95]]) r += pD(ribbon(qpts([x + w * 0.5, y + h * 0.66], [x + w * (0.5 + (ex - 0.5) * 0.4), y + h * 0.78], [x + w * ex, y + h * ey], 8), w * 0.03, w * 0.008), K.bark.face);
  return gD(r, "paperFlat");
};
const q1 = () => full(Q43, (x, y, w, h) => hillTree(x, y, w, h));
const base1 = (x, y, w, h) => hillTree(x, y, w, h, { roots: true }) + ROOTS(x, y, w, h);
const q1Wood = () => opt(lit(base1, (x, y, w, h) => trunk(x + w * 0.5, y + h * 0.36, y + h * 0.62, w * 0.06, { face: "#9A6A40", deep: "#74502E", light: "#B88A5E" }, { seed: 4 }) + ROOTS(x, y, w, h).replaceAll(K.bark.face, "#9A6A40")));
const q1Sun = () => opt(lit(base1, (x, y, w, h) => canopyBlob(x + w * 0.5, y + h * 0.3, w * 0.28, h * 0.17, G.canopy, { seed: 5 }) + sun(x + w * 0.76, y + h * 0.16, w * 0.06) + beam([x + w * 0.74, y + h * 0.2], [x + w * 0.6, y + h * 0.26], 16, 0.8) + beam([x + w * 0.78, y + h * 0.22], [x + w * 0.7, y + h * 0.34], 16, 0.8)));
const q1Rain = () => opt(lit(base1, (x, y, w, h) => {
  let s = canopyBlob(x + w * 0.5, y + h * 0.3, w * 0.28, h * 0.17, G.canopy, { seed: 5 });
  for (const [kx, ky] of [[0.34, 0.26], [0.46, 0.2], [0.58, 0.3], [0.66, 0.22], [0.42, 0.36], [0.6, 0.38], [0.52, 0.28]]) s += waterDrop(x + w * kx, y + h * ky, w * 0.016);
  return s;
}));
const q1Shade = () => opt(lit(base1, (x, y, w, h) => gD(ell(x + w * 0.52, y + h * 0.63, w * 0.3, h * 0.035, "#3E5A30", ' opacity="0.85"'), "paperFlat")));
/** q2 (ẩn) và `shallowWords`: biển nông. */
function shallow(x, y, w, h, { floor = K.sand } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += band(x - 20, x + w + 20, y + h * 0.16, y + h + 20, K.seaPale, 3, 3);
  return s + band(x - 20, x + w + 20, y + h * 0.82, y + h + 20, floor, 5, 5);
}
const q2 = () => full(Q43, (x, y, w, h) => shallow(x, y, w, h, { floor: { face: "#C9AE84", deep: "#A88E64", light: "#DDC6A0" } }));
const bCard = (inner) => storyCard((x, y, w, h) => shallow(x, y, w, h) + inner(x, y, w, h));
const q2Seagrass = () => storyCard((x, y, w, h) => shallow(x, y, w, h, { floor: { face: "#B59A70", deep: "#947A52", light: "#CDB48C" } }) + seagrass(x + w * 0.06, x + w * 0.94, y + h * 0.86, h * 0.6, { n: 13, seed: 4 }));
const q2Coral = () => bCard((x, y, w, h) => {
  let s = gD(ell(x + w * 0.5, y + h * 0.84, w * 0.3, h * 0.08, K.rock.deep), "paperE") + gD(ell(x + w * 0.5, y + h * 0.82, w * 0.27, h * 0.065, K.rock.face), "paperCut");
  return s + coral(x + w * 0.4, y + h * 0.8, h * 0.4, { col: { face: "#E0873A", deep: "#B9662A", light: "#F0A862" }, seed: 3 }) + coral(x + w * 0.6, y + h * 0.8, h * 0.34, { col: { face: "#9C6AA6", deep: "#7A4E86", light: "#BC8EC2" }, seed: 6 });
});
const q2Kelp = () => bCard((x, y, w, h) => gD(ell(x + w * 0.5, y + h * 0.86, w * 0.26, h * 0.06, K.rock.face), "paperE") + kelpStalk(x + w * 0.4, y + h * 0.84, y + h * 0.18, { seed: 3, canopy: false }) + kelpStalk(x + w * 0.56, y + h * 0.84, y + h * 0.14, { seed: 5, canopy: false }) + kelpStalk(x + w * 0.66, y + h * 0.84, y + h * 0.24, { seed: 7, canopy: false }));
const q2Sand = () => bCard((x, y, w, h) => {
  let s = pp(`M${r2(x + w * 0.1)} ${r2(y + h * 0.84)} C${r2(x + w * 0.3)} ${r2(y + h * 0.5)} ${r2(x + w * 0.7)} ${r2(y + h * 0.5)} ${r2(x + w * 0.9)} ${r2(y + h * 0.84)} Z`, K.sand, "paperE");
  let rp = "";
  for (let i = 0; i < 4; i++) rp += pD(ribbon(qpts([x + w * (0.26 + i * 0.04), y + h * (0.78 - i * 0.05)], [x + w * 0.5, y + h * (0.72 - i * 0.05)], [x + w * (0.74 - i * 0.04), y + h * (0.78 - i * 0.05)], 8), 6, 6), K.sand.deep, ' opacity="0.6"');
  return s + gD(rp, "paperCut");
});
/** Bốn thẻ `oceanSteps` (order_item): cùng nền kem, cùng khung vuông. */
const oCard = (inner) => storyCard((x, y, w, h) => inner(x, y, w, h));
const q3Mix = () => oCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA") + band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, K.seaPale, 3, 3) + gasBalls([[x + w * 0.24, y + h * 0.36], [x + w * 0.5, y + h * 0.5], [x + w * 0.74, y + h * 0.42], [x + w * 0.38, y + h * 0.66], [x + w * 0.64, y + h * 0.72]], w * 0.05));
const q3Plankton = () => oCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, K.seaPale.face) + beam([x + w * 0.3, y - 10], [x + w * 0.4, y + h * 0.7], 30, 0.6) + beam([x + w * 0.62, y - 10], [x + w * 0.7, y + h * 0.74], 30, 0.6) + specks(x, y + h * 0.1, w, h * 0.8, 46, { seed: 6, col: "#4E9A3A", r: 9 }));
const q3Sink = () => oCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, K.seaDeep.face) + specks(x + w * 0.08, y + h * 0.2, w * 0.84, h * 0.7, 16, { seed: 9, col: "#C9A87A", r: 11, falling: true }));
const q3Seabed = () => oCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, K.seaDeep.deep) + band(x - 20, x + w + 20, y + h * 0.56, y + h + 20, K.mudDeep, 4, 4) + specks(x, y + h * 0.54, w, h * 0.06, 50, { seed: 3, col: "#8A7256", r: 7 }) + seaCucumber(x + w * 0.52, y + h * 0.66, w / 720));
/** q5 (ẩn) và `drainedBog`. */
function bog(x, y, w, h, { half = "both" } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE4DA");
  if (half !== "dry") {
    s += band(x - 20, x + w * 0.52, y + h * 0.5, y + h + 20, K.bogMoss, 3, 4);
    const rand = rng(5);
    let m = "";
    for (let i = 0; i < 10; i++) m += ell(x + rand() * w * 0.48, y + h * (0.56 + rand() * 0.4), w * 0.04, h * 0.02, i % 2 ? K.bogRed.face : K.bogMoss.light);
    s += gD(m, "paperCut") + gD(ell(x + w * 0.2, y + h * 0.72, w * 0.1, h * 0.04, "#3E5A62") + ell(x + w * 0.36, y + h * 0.86, w * 0.08, h * 0.03, "#3E5A62"), "paperFlat");
  }
  if (half !== "wet") {
    const x0 = half === "dry" ? x - 20 : x + w * 0.5;
    s += band(x0, x + w + 20, y + h * 0.5, y + h + 20, K.peatDry, 4, 4);
    s += cracks(x0 + 10, x + w, y + h * 0.56, y + h, { n: half === "dry" ? 12 : 7, seed: 6, col: K.peatDry.deep, w: 6 });
    const dx = half === "dry" ? x + w * 0.5 : x + w * 0.76;
    s += gD(pD(poly([[dx - w * 0.04, y + h * 0.5], [dx + w * 0.04, y + h * 0.5], [dx + w * 0.06, y + h + 10], [dx - w * 0.06, y + h + 10]]), K.peat.deep), "paperFlat");
  }
  return s;
}
// SK-167 (designer 11/12): `wetBog` thay `drainedBog`: đầm lầy ẩm phủ kín rêu xanh, nâu đỏ, vài vũng nước sẫm; không mương, không đất nứt.
function wetBog(x, y, w, h, { peat = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE4DA");
  s += band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, K.bogMoss, 3, 4);
  const rand = rng(5);
  let m = "";
  for (let i = 0; i < 22; i++) m += ell(x + rand() * w, y + h * (0.54 + rand() * 0.44), w * 0.04, h * 0.02, i % 2 ? K.bogRed.face : K.bogMoss.light);
  s += gD(m, "paperCut");
  const pools = (ys) => ys.map(([u, v, a, b]) => ell(x + w * u, y + h * v, w * a, h * b, "#3E5A62")).join("");
  if (peat) {
    // cùng đầm lầy ẩm: mặt rêu, vũng nước sẫm trên mặt; phía dưới là lớp than bùn ẩm (nâu sẫm, vệt nước, mép lõm) chứa bóng khí
    s += gD(pools([[0.22, 0.6, 0.12, 0.04], [0.74, 0.6, 0.1, 0.035]]), "paperFlat");
    s += gD(band(x - 20, x + w + 20, y + h * 0.7, y + h + 20, K.peat, 7, 4), "paperFlat");
    s += gD(ell(x + w * 0.3, y + h * 0.73, w * 0.1, h * 0.012, K.peat.light) + ell(x + w * 0.7, y + h * 0.75, w * 0.12, h * 0.012, K.peat.light), "paperCut", ' opacity="0.8"');
    s += gD(ell(x + w * 0.5, y + h * 0.81, w * 0.28, h * 0.02, "#3E5A62") + ell(x + w * 0.5, y + h * 0.92, w * 0.2, h * 0.014, "#3E5A62"), "paperCut", ' opacity="0.45"');
  } else s += gD(pools([[0.22, 0.74, 0.12, 0.045], [0.68, 0.88, 0.1, 0.035], [0.5, 0.62, 0.07, 0.025]]), "paperFlat");
  return s;
}
const q5 = () => full(Q43, (x, y, w, h) => wetBog(x, y, w, h));
const dCircle = (inner, peat = false) => opt((x, y, w, h) => wetBog(x, y, w, h, { peat }) + inner(x, y, w, h));
const q5Air = () => dCircle((x, y, w, h) => gasBalls([[x + w * 0.3, y + h * 0.4], [x + w * 0.66, y + h * 0.34], [x + w * 0.46, y + h * 0.24], [x + w * 0.78, y + h * 0.44]], w * 0.04)
  + gD(rect(x + w * 0.2, y + h * 0.56, w * 0.3, h * 0.05, K.peat.face, ` rx="${r2(h * 0.025)}" transform="rotate(-6 ${r2(x + w * 0.35)} ${r2(y + h * 0.58)})"`), "paperE"));
const q5Locked = () => dCircle((x, y, w, h) => gasBalls([[x + w * 0.28, y + h * 0.76], [x + w * 0.46, y + h * 0.84], [x + w * 0.66, y + h * 0.75], [x + w * 0.58, y + h * 0.89]], w * 0.04), true);
const q5Coal = () => dCircle((x, y, w, h) => `<g transform="translate(${r2(w * 0.3)} ${r2(h * 0.02)})">` + gD(pD(`M${r2(x + w * 0.2)} ${r2(y + h * 0.72)} C${r2(x + w * 0.24)} ${r2(y + h * 0.62)} ${r2(x + w * 0.4)} ${r2(y + h * 0.6)} ${r2(x + w * 0.44)} ${r2(y + h * 0.68)} C${r2(x + w * 0.46)} ${r2(y + h * 0.78)} ${r2(x + w * 0.3)} ${r2(y + h * 0.82)} ${r2(x + w * 0.2)} ${r2(y + h * 0.72)} Z`, K.coal.face), "paperE") + gD(ell(x + w * 0.29, y + h * 0.66, w * 0.05, h * 0.012, "#8A8784"), "paperCut") + "</g>");
const q5Water = () => dCircle((x, y, w, h) => gD(pD(ribbon(smooth([[x + w * 0.3, y + h * 0.62], [x + w * 0.56, y + h * 0.74], [x + w + 10, y + h * 0.82]]), w * 0.02, w * 0.05), K.water.face), "paperFlat") + gD(ell(x + w * 0.62, y + h * 0.77, w * 0.05, h * 0.008, K.water.light), "paperCut"));

/** read_p5 (designer 2, 05/12: không có ảnh hợp giấy phép đúng cảnh rừng non mọc lại dưới rừng già nên vẽ): sườn đồi, nửa
 *  trên rừng già tán to xanh thẫm, nửa dưới cây non nhỏ xanh nhạt thưa trên cỏ. */
function p5() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#DCE8EA");
  s += cloudG(W * 0.2, H * 0.12, W * 0.2, 3).replaceAll("#8E8A86", "#F2EFE8").replaceAll("#74706C", "#D9D4C8").replaceAll("#A8A4A0", "#FBF8F2");
  const hillD = `M-20 ${H + 20} L-20 ${r2(H * 0.42)} C${r2(W * 0.2)} ${r2(H * 0.2)} ${r2(W * 0.5)} ${r2(H * 0.16)} ${r2(W * 0.74)} ${r2(H * 0.22)} C${r2(W * 0.88)} ${r2(H * 0.26)} ${r2(W + 20)} ${r2(H * 0.32)} ${W + 20} ${r2(H * 0.34)} L${W + 20} ${H + 20} Z`;
  s += pp(hillD, { face: "#A9BE78", deep: "#889E5A", light: "#C4D49A" }, "paperE", 0, -6);
  const G2 = { face: "#3E6A3A", deep: "#2C5030", light: "#557E4C" };
  const rand = rng(11);
  for (let i = 0; i < 26; i++) {
    const kx = (i % 13) / 12, row = Math.floor(i / 13);
    const yy = H * (0.3 + row * 0.12) - Math.sin(kx * Math.PI) * H * 0.06 + (rand() - 0.5) * 14;
    s += canopyBlob(W * (kx * 1.04 - 0.02) + (rand() - 0.5) * 30, yy, W * 0.06, H * 0.075, G2, { seed: 3 + i });
  }
  const G3 = { face: "#8DBE5E", deep: "#6E9E44", light: "#AFD47E" };
  const ys = [];
  for (let i = 0; i < 30; i++) ys.push([rand(), 0.6 + rand() * 0.36]);
  ys.sort((a, b) => a[1] - b[1]);
  for (const [kx, ky] of ys) {
    const bx = W * (kx * 1.04 - 0.02), by = H * ky, sc = 0.55 + (ky - 0.6) * 1.6 + rand() * 0.25;
    s += stem([[bx, by], [bx, by - H * 0.05 * sc]], 7 * sc, 5 * sc, K.bark.face);
    s += canopyBlob(bx, by - H * 0.075 * sc, W * 0.026 * sc, H * 0.04 * sc, G3, { seed: 40 + Math.round(kx * 100) });
  }
  return docLight(W, H, s);
}

const N = (k) => `${L8}.${k}`;
await run([
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p5"), p5],
  [N("learn.read.read_p4"), () => p4()],
  [N("open_response.open"), () => p4(R52)], // SK-110 lượt 9: cùng cảnh đoạn bốn, khung 5:2 riêng (same_as 3:2 lệch khung)
  [N("learn.read.read_think_air"), thinkAir],
  [N("learn.read.read_think_vanish"), thinkVanish],
  [N("learn.read.read_think_rain"), thinkRain],
  [N("arrange.arrange_coal"), cardCoal],
  [N("arrange.arrange_air"), cardAir],
  [N("arrange.arrange_burn"), cardBurn],
  [N("arrange.arrange_leaves"), cardLeaves],
  [N("arrange.arrange_buried"), cardBuried],
  [N("arrange.arrange_wood"), cardWood],
  [N("arrange.background_image"), carbonRing],
  [N("q1"), q1],
  [N("q1.q1_wood"), q1Wood],
  [N("q1.q1_sun"), q1Sun],
  [N("q1.q1_rain"), q1Rain],
  [N("q1.q1_shade"), q1Shade],
  [N("q2"), q2],
  [N("q2.q2_seagrass"), q2Seagrass],
  [N("q2.q2_coral"), q2Coral],
  [N("q2.q2_kelp"), q2Kelp],
  [N("q2.q2_sand"), q2Sand],
  [N("q3.q3_mix"), q3Mix],
  [N("q3.q3_plankton"), q3Plankton],
  [N("q3.q3_sink"), q3Sink],
  [N("q3.q3_seabed"), q3Seabed],
  [N("q5"), q5],
  [N("q5.q5_air"), q5Air],
  [N("q5.q5_locked"), q5Locked],
  [N("q5.q5_coal"), q5Coal],
  [N("q5.q5_water"), q5Water],
], "sk110d2");
