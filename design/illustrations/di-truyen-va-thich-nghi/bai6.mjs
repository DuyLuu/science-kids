// SK-109 (designer 2, 05/12): hình giấy cắt bài 6 "Thích nghi tốt thì sống sót" (capstone)
// (content/scientist/di-truyen-va-thich-nghi/06-thich-nghi-tot-thi-song-sot.md, brief "[hình vẽ]"; mảnh chung ở kit46.mjs).
// beetleSoil: một dáng bọ cánh cứng cho cả bài, chỉ đổi màu. Chim chỉ bay ngang phía trên (nhìn xuống) hoặc quay lưng
// bay đi; không cảnh chim mổ bọ hay bướm, không xác, không ống khói, nhà máy. Thí nghiệm không vẽ tay, chỉ bốn đồ dùng
// (giấy, bút sáp, đất, khay) trên bàn gỗ. Không chữ, không số, không mũi tên.
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai6.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, B56, T, G, gD, pD, cD, rect, ell, r2, rng, poly, blob, tornBand, card, docLight, mix,
  ribbon, qpts, stem, roundLeaf, dripLeaf, plantDrip, seedling, rain, finch, chick, nest, spikySeed, cracks, grassClump,
  beetle, beetleEggs, soilBg, birdOver, birdAway, moth, bark, woodTable, trayTop, paperBit, scatterBits, bitPile, crayon,
  dog, ball, caterpillar, butterfly, bee, flower5, beanSprout, fossilFoot, rockLayers, youngTree, canopyBlob, trunk,
  selectionRing, win, panels, storyCard, think, opt, full, run,
} from "./kit46.mjs";

import { frog as frogK } from "./kit13.mjs";

const L6 = "thich-nghi-tot-thi-song-sot";

// ---------------------------------------------------------------------------
// Bọ trên đất
/** Rải bọ theo danh sách màu trong vùng, không chồng nhau. */
function beetles(x, y, w, h, cols, { s = 0.5, seed = 4, pad = 0.08 } = {}) {
  const rand = rng(seed);
  const placed = [];
  let out = "";
  const minD = 120 * s;
  cols.forEach((c) => {
    let px, py, tries = 0;
    do { px = x + w * pad + rand() * w * (1 - 2 * pad); py = y + h * pad + rand() * h * (1 - 2 * pad); tries++; } while (tries < 200 && placed.some(([a, b]) => Math.hypot(a - px, b - py) < minD));
    placed.push([px, py]);
    out += beetle(px, py, s, { col: c, rotDeg: rand() * 360 });
  });
  return out;
}
const rep = (c, n) => Array(n).fill(c);
/** Hai bọ nâu lớn bên các bọ con (màu theo danh sách). */
function family(x, y, w, h, young, { s = 0.9, ys = 0.42 } = {}) {
  let out = beetle(x + w * 0.3, y + h * 0.32, s, { col: "brown", rotDeg: -20 }) + beetle(x + w * 0.66, y + h * 0.3, s, { col: "brown", rotDeg: 15 });
  const n = young.length;
  young.forEach((c, i) => { out += beetle(x + w * (0.5 + (i - (n - 1) / 2) * (0.7 / Math.max(n, 3))), y + h * 0.72 + (i % 2) * h * 0.04, ys, { col: c, rotDeg: -10 + i * 7 }); });
  return out;
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p1 (SK-154 vòng 2): một đám ếch con cùng dáng quanh mép ao, to nhỏ và hướng khác chút; không chim. */
function p1() {
  return full(R32, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#BCD3D0");
    s += gD(pD(tornBand(-20, w + 20, h * 0.2, h + 20, 7, 3), "#8FB0AE"), "paperFlat");
    s += soilBg(0, h * 0.34, w, h * 0.66, { seed: 7, pebbles: 7, leaves: 5, c: G.soil });
    s += gD(pD(tornBand(-20, w + 20, h * 0.3, h * 0.4, 8, 5), "#5F4630"), "paperFlat");
    const pts = [[0.1, 0.52, 0.34, 1], [0.27, 0.7, 0.4, -1], [0.42, 0.5, 0.36, 1], [0.56, 0.74, 0.42, 1], [0.7, 0.54, 0.34, -1], [0.86, 0.72, 0.4, -1], [0.18, 0.9, 0.36, 1], [0.5, 0.94, 0.34, -1], [0.78, 0.92, 0.38, 1], [0.93, 0.5, 0.3, -1]];
    for (const [a, b, k, d] of pts.sort((p, q) => p[1] - q[1])) s += frogK(w * a, h * b, k, d).svg;
    return s;
  });
}
/** read_p2: mười bọ cùng dáng trên đất nâu, năm nâu lẫn vào đất, năm xanh nổi; góc trên một chim nhỏ bay qua. */
function p2() {
  return full(R32, (x, y, w, h) => {
    let s = soilBg(0, 0, w, h, { seed: 5, pebbles: 10, leaves: 7 });
    s += beetles(w * 0.04, h * 0.2, w * 0.92, h * 0.78, ["hide", "green", "hide", "green", "hide", "green", "hide", "green", "hide", "green"], { s: 1.15, seed: 11 });
    s += birdOver(w * 0.86, h * 0.13, w * 0.15, { op: 0.85 });
    return s;
  });
}
/** read_p3: bọ xanh to bóng loáng nổi rõ giữa khung; bọ nâu nhỏ gần như lẫn vào đất ở góc; bóng mờ chim nhỏ phía trên. */
function p3() {
  return full(R32, (x, y, w, h) => {
    let s = soilBg(0, 0, w, h, { seed: 9, pebbles: 9, leaves: 6 });
    s += beetle(w * 0.48, h * 0.56, 2.3, { col: "green", rotDeg: -12 });
    s += beetle(w * 0.86, h * 0.84, 0.55, { col: "hide", rotDeg: 30 });
    s += birdOver(w * 0.22, h * 0.14, w * 0.14, { op: 0.45 });
    return s;
  });
}
/** read_p4: hai khung: vỏ nhạt có địa y (bướm nhạt lẫn, bướm sẫm nổi) · vỏ đen sẫm (bướm sẫm lẫn, bướm nhạt nổi). */
function p4() {
  return panels(R32.W, R32.H, [
    (x, y, w, h) => bark(x - 5, y - 5, w + 10, h + 10, { kind: "pale", seed: 3 }) + moth(x + w * 0.34, y + h * 0.34, w / 300, { kind: "pale", rotDeg: -8 }) + moth(x + w * 0.64, y + h * 0.7, w / 300, { kind: "dark", rotDeg: 10 }),
    (x, y, w, h) => bark(x - 5, y - 5, w + 10, h + 10, { kind: "dark", seed: 3 }) + moth(x + w * 0.34, y + h * 0.34, w / 300, { kind: "dark", rotDeg: -8 }) + moth(x + w * 0.64, y + h * 0.7, w / 300, { kind: "pale", rotDeg: 10 }),
  ]);
}
/** read_p5: hai khung: vách đá ba lớp, mỗi lớp hoá thạch chân ngựa (dưới bốn ngón, giữa ba ngón, trên một móng) · ba chim sẻ ba kiểu mỏ trên đá. */
function p5() {
  return panels(R32.W, R32.H, [
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, G.sky);
      s += rockLayers(x, y + h * 0.04, w, h * 0.96, { seed: 4 });
      const lh = (h * 0.96) / 3;
      s += fossilFoot(x + w * 0.5, y + h * 0.04 + lh * 2 + lh * 0.1, lh * 0.8, "four");
      s += fossilFoot(x + w * 0.5, y + h * 0.04 + lh + lh * 0.1, lh * 0.8, "three");
      s += fossilFoot(x + w * 0.5, y + h * 0.04 + lh * 0.12, lh * 0.8, "hoof");
      return s;
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, G.skyHot);
      s += gD(pD(blob([[x - 10, y + h * 0.9], [x + w * 0.1, y + h * 0.62], [x + w * 0.5, y + h * 0.56], [x + w * 0.9, y + h * 0.62], [x + w + 10, y + h * 0.9], [x + w + 10, y + h + 10], [x - 10, y + h + 10]]), G.lava.deep), "paperE");
      s += gD(pD(blob([[x - 10, y + h * 0.92], [x + w * 0.1, y + h * 0.64], [x + w * 0.5, y + h * 0.58], [x + w * 0.9, y + h * 0.64], [x + w + 10, y + h * 0.92], [x + w + 10, y + h + 10], [x - 10, y + h + 10]]), G.lava.face), "paperCut");
      const k = w / 560;
      s += finch(x + w * 0.2, y + h * 0.66, k, { beak: "deep" }) + finch(x + w * 0.5, y + h * 0.6, k, { beak: "thin" }) + finch(x + w * 0.8, y + h * 0.66, k, { beak: "long" });
      return s;
    },
  ]);
}
const thinkFam = (young) => think((x, y, w, h) => soilBg(x, y, w, h, { seed: 21, pebbles: 6, leaves: 3 }) + family(x + w * 0.1, y + h * 0.08, w * 0.8, h * 0.84, young, { s: w / 330, ys: w / 820 }));

// ---------------------------------------------------------------------------
// Chơi `cycle`: sáu thẻ vuông nền đất nâu
const soilCard = (inner, seed = 31) => storyCard((x, y, w, h) => soilBg(x, y, w, h, { seed, pebbles: 6, leaves: 4 }) + inner(x, y, w, h));
const cardSurvive = () => soilCard((x, y, w, h) => beetles(x, y + h * 0.3, w, h * 0.7, [...rep("brown", 6), "green"], { s: w / 600, seed: 3 }) + birdOver(x + w * 0.5, y + h * 0.16, w * 0.3), 33);
const cardChange = () => soilCard((x, y, w, h) => beetles(x, y, w, h, [...rep("brown", 6), "green", ...rep("brown", 5)], { s: w / 880, seed: 5, pad: 0.07 }), 35);
const cardDiffer = () => soilCard((x, y, w, h) => {
  const cols = [G.beetleGreen, G.beetleMid, G.beetleTan, { face: "#7A5E3A", deep: "#5A4228", light: "#987A54", leg: "#3E2E1E" }, { face: "#5A3E28", deep: "#3E2A1A", light: "#78583E", leg: "#2E2016" }];
  return cols.map((c, i) => beetle(x + w * (0.12 + i * 0.19), y + h * 0.52, w / 640, { col: c })).join("");
}, 37);
const cardMany = () => soilCard((x, y, w, h) => {
  let s = beetleEggs(x + w * 0.5, y + h * 0.46, w * 0.09, { n: 12, seed: 4 });
  const rand = rng(8);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2, d = w * (0.27 + rand() * 0.1);
    s += beetle(x + w * 0.5 + Math.cos(a) * d, y + h * 0.48 + Math.sin(a) * d * 0.8, w / 1400, { col: i % 2 ? "green" : "brown", rotDeg: (a * 180) / Math.PI + 90 });
  }
  return s;
}, 39);
const cardPass = () => soilCard((x, y, w, h) => family(x, y, w, h, ["brown", "brown", "brown"], { s: w / 380, ys: w / 820 }), 41);
const cardSuit = () => soilCard((x, y, w, h) => beetles(x, y, w, h, ["hide", "green", "hide", "green", "hide", "green"], { s: w / 600, seed: 9 }), 43);

// ---------------------------------------------------------------------------
// Thí nghiệm "Hidden beetles" (beetleTray): bàn gỗ, khay đất, mảnh giấy xé, bút sáp; không tay.
const B = G.pBrown, Gr = G.pGreen;
/** Khay đất nhìn từ trên trong khung tròn (Dự đoán/Quan sát) với 20 mảnh giấy theo màu. */
const trayRound = (nBrown) => think((x, y, w, h) => {
  let s = woodTable(x, y, w, h);
  const t = trayTop(x + w * 0.12, y + h * 0.16, w * 0.76, h * 0.68, { seed: 7 });
  s += t.s;
  const cols = [];
  for (let i = 0; i < 20; i++) cols.push(i < nBrown ? B : Gr);
  // trộn thứ tự để màu rải đều
  const rand = rng(nBrown + 3);
  for (let i = cols.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cols[i], cols[j]] = [cols[j], cols[i]]; }
  const [ix, iy, iw, ih] = t.inner;
  return s + scatterBits(ix, iy, iw, ih, cols, { r: w * 0.03, seed: 5 }).s;
});
/** Bước thí nghiệm (khung 8:5): bàn gỗ, khay đất bên trái, đồ dùng bên phải. */
function expScene(fill) {
  const { W, H } = R85;
  let s = woodTable(0, 0, W, H, { seed: 6 });
  const t = trayTop(W * 0.06, H * 0.12, W * 0.56, H * 0.76, { seed: 9 });
  s += t.s;
  s += fill(t.inner, W, H);
  return card(W, H, s);
}
const mix20 = (nB, nG, seed) => {
  const cols = [...rep(B, nB), ...rep(Gr, nG)];
  const rand = rng(seed);
  for (let i = cols.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cols[i], cols[j]] = [cols[j], cols[i]]; }
  return cols;
};
const expS1 = () => expScene((inner, W, H) => bitPile(W * 0.8, H * 0.5, W * 0.12, rep(G.pWhite, 14), { seed: 3 }));
const expS2 = () => expScene((inner, W, H) => bitPile(W * 0.74, H * 0.36, W * 0.08, rep(B, 10), { seed: 4 }) + bitPile(W * 0.88, H * 0.42, W * 0.08, rep(Gr, 10), { seed: 5 }) + crayon(W * 0.7, H * 0.72, W * 0.22, G.crayonBrown, -4) + crayon(W * 0.72, H * 0.84, W * 0.22, G.crayonGreen, 3));
const expS3 = () => expScene(([ix, iy, iw, ih], W, H) => scatterBits(ix, iy, iw, ih, mix20(10, 10, 7), { r: W * 0.016, seed: 6 }).s + bitPile(W * 0.76, H * 0.5, W * 0.05, rep(B, 4), { seed: 6 }) + bitPile(W * 0.9, H * 0.52, W * 0.05, rep(Gr, 4), { seed: 7 }));
const expS4 = () => expScene(([ix, iy, iw, ih], W, H) => scatterBits(ix, iy, iw, ih, mix20(6, 4, 9), { r: W * 0.016, seed: 8 }).s + bitPile(W * 0.82, H * 0.5, W * 0.08, mix20(4, 6, 3), { seed: 8 }));
const expS5 = () => expScene(([ix, iy, iw, ih], W, H) => {
  // mỗi mảnh còn lại có thêm một mảnh cùng màu sát bên (từng cặp); mặt đất phủ lớp giấy mờ để không lộ tỉ lệ màu
  const left = mix20(6, 4, 9);
  const placed = scatterBits(ix, iy, iw, ih, left, { r: W * 0.016, seed: 8 });
  let pairs = "";
  placed.pts.forEach(([px, py], i) => { pairs += paperBit(px + W * 0.028, py + W * 0.006, W * 0.016, left[i], { seed: 40 + i }); });
  let s = placed.s + gD(pairs, "paperFlat");
  s += gD(rect(ix, iy, iw, ih, T.giay, ` rx="${r2(Math.min(iw, ih) * 0.036)}" opacity="0.5"`), "paperCut");
  s += bitPile(W * 0.82, H * 0.5, W * 0.05, mix20(2, 2, 3), { seed: 8 });
  return s;
});

// ---------------------------------------------------------------------------
// Quiz
/** q2 thẻ xếp: mười hai bọ trên đất, số xanh giảm dần. */
const orderCard = (nGreen, last = false) => soilCard((x, y, w, h) => {
  const cols = [];
  for (let i = 0; i < 12; i++) cols.push(i < nGreen ? "green" : "brown");
  if (last) cols[0] = "tan";
  const rand = rng(12);
  for (let i = cols.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cols[i], cols[j]] = [cols[j], cols[i]]; }
  return beetles(x, y, w, h, cols, { s: w / 880, seed: 17, pad: 0.07 });
}, 45);
/** q3: bờ cỏ, ba chim sẻ mỏ dày cạnh hạt to; xa xa một chim sẻ mỏ nhỏ bay đi. */
function q3() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, G.sky);
    s += gD(pD(tornBand(-20, w + 20, h * 0.5, h + 20, 8, 3), G.greenGround.deep), "paperFlat") + gD(pD(tornBand(-20, w + 20, h * 0.54, h + 20, 7, 4), G.greenGround.face), "paperCut");
    s += grassClump(w * 0.08, h * 0.96, h * 0.16) + grassClump(w * 0.94, h * 0.94, h * 0.16, { seed: 7 });
    for (const [kx, ky, r] of [[0.34, 0.92, 0.026], [0.58, 0.95, 0.026], [0.8, 0.86, 0.024]]) s += spikySeed(w * kx, h * ky, w * r, { rotDeg: kx * 300 });
    s += finch(w * 0.2, h * 0.86, 1.1, { beak: "deep" }) + finch(w * 0.46, h * 0.82, 1.05, { beak: "deep" }) + finch(w * 0.72, h * 0.84, 1.05, { beak: "deep", dir: -1 });
    s += finch(w * 0.84, h * 0.36, 0.5, { beak: "small", pose: "fly" });
    return s;
  });
}
const bankNS = () => soilCard((x, y, w, h) => beetles(x, y + h * 0.34, w, h * 0.66, ["hide", "hide", "green", "hide", "hide"], { s: w / 640, seed: 21 }) + birdOver(x + w * 0.5, y + h * 0.18, w * 0.32, { op: 0.75 }), 51);
const bankMeta = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  s += stem([[x - 10, y + h * 0.86], [x + w * 0.5, y + h * 0.8], [x + w + 10, y + h * 0.84]], h * 0.04, h * 0.03, G.twig.face, "paperE");
  s += roundLeaf(x + w * 0.1, y + h * 0.82, w * 0.62, w * 0.3, -14, G.leaf);
  s += caterpillar(x + w * 0.18, y + h * 0.7, w * 0.34, { c: G.leafPale });
  s += butterfly(x + w * 0.7, y + h * 0.32, w / 520, { rotDeg: 14 });
  return s;
});
const bankGerm = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#E8E0CC");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.5, y + h + 20, 6, 3), G.floor.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.54, y + h + 20, 5, 4), "#6E5238"), "paperCut");
  s += beanSprout(x + w * 0.5, y + h * 0.56, w * 0.13);
  return s;
});
const bankPoll = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  s += stem(qpts([x + w * 0.46, y + h + 10], [x + w * 0.4, y + h * 0.8], [x + w * 0.46, y + h * 0.56]), w * 0.03, w * 0.025, "#6E9A4E");
  s += roundLeaf(x + w * 0.43, y + h * 0.8, w * 0.26, w * 0.12, -150, G.leaf) + roundLeaf(x + w * 0.44, y + h * 0.72, w * 0.24, w * 0.11, -20, G.leaf);
  s += flower5(x + w * 0.46, y + h * 0.5, w * 0.24, { c: { face: "#E8C33A", deep: "#C49A1E", light: "#F2DA74" }, centre: "#B9781E" });
  s += bee(x + w * 0.52, y + h * 0.36, w / 520);
  return s;
});
/** q4: đồng cỏ có cây, bụi, vài con vật nhỏ (chim xanh, bướm, bọ rùa đỏ), không con nào giống lựa chọn. */
function q4() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, G.sky);
    s += gD(pD(tornBand(-20, w + 20, h * 0.56, h + 20, 8, 3), G.greenGround.deep), "paperFlat") + gD(pD(tornBand(-20, w + 20, h * 0.6, h + 20, 7, 4), G.greenGround.face), "paperCut");
    s += youngTree(w * 0.2, h * 0.66, h * 0.62, { c: G.canopy }) + canopyBlob(w * 0.76, h * 0.6, w * 0.12, h * 0.08, G.leaf, { seed: 4 }) + canopyBlob(w * 0.9, h * 0.62, w * 0.09, h * 0.06, G.leafPale, { seed: 5 });
    s += grassClump(w * 0.46, h * 0.86, h * 0.16) + grassClump(w * 0.9, h * 0.96, h * 0.16, { seed: 9 });
    s += finch(w * 0.56, h * 0.82, 0.8, { beak: "small", c: { ...G.finch, face: "#4E6E8E", deep: "#3A5470", light: "#6E8EAE", belly: "#E8D9B8" } });
    s += butterfly(w * 0.62, h * 0.32, 0.6, { rotDeg: -10 });
    s += beetle(w * 0.3, h * 0.9, 0.5, { col: "red", rotDeg: 20 });
    return s;
  });
}
const q4Moths = () => opt((x, y, w, h) => bark(x - 5, y - 5, w + 10, h + 10, { kind: "dark", seed: 5 }) + moth(x + w * 0.36, y + h * 0.3, w / 360, { kind: "dark", rotDeg: -10, seed: 2 }) + moth(x + w * 0.66, y + h * 0.52, w / 360, { kind: "dark", rotDeg: 12, seed: 3 }) + moth(x + w * 0.4, y + h * 0.76, w / 360, { kind: "dark", rotDeg: 4, seed: 4 }));
/** SK-154 vòng 2, q4_beetles: nhiều bọ nâu gần như lẫn vào đất nâu, một bọ xanh nổi; không chim. */
const q4Beetles = () => opt((x, y, w, h) => soilBg(x, y, w, h, { seed: 14, pebbles: 8, leaves: 5 }) + beetles(x, y + h * 0.08, w, h * 0.86, [...rep("hide", 8), "green"].sort((a, b) => (a === "green" ? 1 : b === "green" ? -1 : 0)), { s: w / 760, seed: 33, pad: 0.1 }));
const q4Trick = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#E6D7B4");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.78, y + h + 20, 5, 3), "#C9B48A"), "paperFlat");
  return s + dog(x + w * 0.42, y + h * 0.86, w / 420) + ball(x + w * 0.8, y + h * 0.82, w * 0.07);
});
const q4Tall = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.sky);
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.74, y + h + 20, 5, 3), G.greenGround.face), "paperFlat");
  return s + youngTree(x + w * 0.28, y + h * 0.8, h * 0.34, { seed: 5 }) + youngTree(x + w * 0.66, y + h * 0.8, h * 0.7, { seed: 5 });
});
/** q5: thân cây vỏ nhạt có địa y dưới trời trong, vài bướm nhỏ đậu trên vỏ. */
function q5() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, G.sky);
    s += gD(pD(tornBand(-20, w + 20, h * 0.86, h + 20, 6, 3), G.greenGround.face), "paperFlat");
    s += canopyBlob(w * 0.5, h * 0.02, w * 0.5, h * 0.14, G.canopyFar, { seed: 4 });
    s += `<defs><clipPath id="q5t"><path d="${poly([[w * 0.36, -10], [w * 0.62, -10], [w * 0.66, h * 0.9], [w * 0.32, h * 0.9]])}"/></clipPath></defs>`;
    s += gD(pD(poly([[w * 0.36, -10], [w * 0.62, -10], [w * 0.66, h * 0.9], [w * 0.32, h * 0.9]]), G.barkPale.deep, ' transform="translate(6 0)"'), "paperE");
    s += `<g clip-path="url(#q5t)">${bark(w * 0.3, -10, w * 0.4, h, { kind: "pale", seed: 9 })}</g>`;
    s += moth(w * 0.44, h * 0.3, 0.3, { kind: "pale", seed: 6 }) + moth(w * 0.56, h * 0.5, 0.3, { kind: "dark", seed: 7, rotDeg: 10 }) + moth(w * 0.46, h * 0.68, 0.3, { kind: "pale", seed: 8, rotDeg: -6 });
    return s;
  });
}
const paleBark = (x, y, w, h) => bark(x - 5, y - 5, w + 10, h + 10, { kind: "pale", seed: 11 });
const q5Hidden = () => opt((x, y, w, h) => paleBark(x, y, w, h) + moth(x + w * 0.38, y + h * 0.36, w / 300, { kind: "pale", rotDeg: -8 }) + moth(x + w * 0.62, y + h * 0.7, w / 300, { kind: "dark", rotDeg: 10 }));
const q5Turned = () => opt((x, y, w, h) => paleBark(x, y, w, h) + moth(x + w * 0.5, y + h * 0.3, w / 330, { kind: "dark", seed: 5 }) + moth(x + w * 0.5, y + h * 0.7, w / 330, { kind: "pale", seed: 5 }));
const q5Stopped = () => opt((x, y, w, h) => paleBark(x, y, w, h) + moth(x + w * 0.3, y + h * 0.62, w / 380, { kind: "pale" }) + moth(x + w * 0.62, y + h * 0.78, w / 380, { kind: "dark" }) + birdAway(x + w * 0.62, y + h * 0.3, w / 330, { dir: 1 }));
const q5Tried = () => opt((x, y, w, h) => {
  let s = paleBark(x, y, w, h);
  // kẽ vỏ sâu (dải tối dọc), bướm khép cánh nép trong kẽ
  s += gD(pD(ribbon([[x + w * 0.5, y - 10], [x + w * 0.46, y + h * 0.5], [x + w * 0.52, y + h + 10]], w * 0.12, w * 0.09), G.barkPale.deep), "paperCut");
  s += gD(pD(ribbon([[x + w * 0.5, y - 10], [x + w * 0.46, y + h * 0.5], [x + w * 0.52, y + h + 10]], w * 0.06, w * 0.04), "#7E7868"), "paperCut");
  const mx = x + w * 0.465, my = y + h * 0.48, k = w / 300;
  const wing = `M${r2(mx)} ${r2(my - 40 * k)} C${r2(mx + 22 * k)} ${r2(my - 20 * k)} ${r2(mx + 20 * k)} ${r2(my + 30 * k)} ${r2(mx)} ${r2(my + 44 * k)} C${r2(mx - 20 * k)} ${r2(my + 30 * k)} ${r2(mx - 22 * k)} ${r2(my - 20 * k)} ${r2(mx)} ${r2(my - 40 * k)} Z`;
  s += gD(pD(wing, G.mothPale.deep, ' transform="translate(2 3)"') + pD(wing, G.mothPale.face), "paperFlat");
  let sp = "";
  const rand = rng(4);
  for (let i = 0; i < 12; i++) sp += ell(mx + (rand() - 0.5) * 26 * k, my + (rand() - 0.5) * 60 * k, 1.8 * k, 1.4 * k, G.mothPale.spot);
  return s + gD(sp, "paperCut") + gD(ell(mx, my - 42 * k, 5 * k, 5 * k, G.mothPale.body), "paperCut");
});
/** open_response: ba cảnh nhỏ ngang hàng: bọ nâu và bọ con nâu · cây lá chóp dài dưới mưa và cây con giống nó · chim sẻ mỏ dày bố mẹ và chim non. */
function openThree() {
  return panels(R52.W, R52.H, [
    (x, y, w, h) => soilBg(x, y, w, h, { seed: 61, pebbles: 4, leaves: 2 }) + family(x, y, w, h, ["brown", "brown", "brown"], { s: w / 300, ys: w / 680 }),
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#7FA58A");
      s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.84, y + h + 20, 5, 3), G.floor.face), "paperFlat");
      s += rain(x, x + w, y, y + h * 0.8, { n: 16, seed: 5, len: 30, w: 4 });
      return s + plantDrip(x + w * 0.38, y + h * 0.88, h * 0.76, { n: 6, seed: 7 }) + plantDrip(x + w * 0.78, y + h * 0.9, h * 0.32, { n: 4, seed: 8 });
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, G.sky);
      s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.7, y + h + 20, 5, 3), G.greenGround.face), "paperFlat");
      s += nest(x + w * 0.5, y + h * 0.66, w * 0.3, { part: "back" });
      s += chick(x + w * 0.45, y + h * 0.7, w / 560, { beak: "deep" }) + chick(x + w * 0.56, y + h * 0.7, w / 600, { beak: "deep", dir: -1 });
      s += nest(x + w * 0.5, y + h * 0.66, w * 0.3);
      return s + finch(x + w * 0.16, y + h * 0.96, w / 520, { beak: "deep" }) + finch(x + w * 0.86, y + h * 0.96, w / 520, { beak: "deep", dir: -1 });
    },
  ]);
}
/** reward (dự phòng khi không có ảnh hợp lệ): hai bướm sâu đo nhạt và sẫm cạnh nhau trên vỏ cây trung tính. */
function rewardMoth() {
  return full(SQ, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#9C9284");
    let gr = "";
    const rand = rng(3);
    for (let i = 0; i < 18; i++) { const xx = rand() * w; gr += pD(ribbon([[xx, -5], [xx + (rand() - 0.5) * 40, h * 0.5], [xx + (rand() - 0.5) * 40, h + 5]], 10 + rand() * 10, 6), i % 2 ? "#867C6E" : "#B0A696", ' opacity="0.8"'); }
    s += gD(gr, "paperCut");
    return s + moth(w * 0.3, h * 0.5, 2.0, { kind: "pale", rotDeg: -6, seed: 9 }) + moth(w * 0.72, h * 0.52, 2.0, { kind: "dark", rotDeg: 8, seed: 9 });
  });
}

const N = (k) => `${L6}.${k}`;
await run([
  [N("learn.read.read_p1"), p1],
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p3"), p3],
  [N("learn.read.read_p4"), p4],
  [N("learn.read.read_p5"), p5],
  [N("learn.read.read_think_brown"), () => thinkFam(rep("brown", 4))],
  [N("learn.read.read_think_green"), () => thinkFam(rep("green", 4))],
  [N("learn.read.read_think_random"), () => thinkFam(["red", "yellow", "green", "brown"])],
  [N("arrange.arrange_survive"), cardSurvive],
  [N("arrange.arrange_change"), cardChange],
  [N("arrange.arrange_differ"), cardDiffer],
  [N("arrange.arrange_many"), cardMany],
  [N("arrange.arrange_pass"), cardPass],
  [N("arrange.arrange_suit"), cardSuit],
  [N("arrange.background_image"), () => selectionRing(B56.W, B56.H)],
  [N("experiment.exp.exp_pred_brown"), () => trayRound(16)],
  [N("experiment.exp.exp_pred_green"), () => trayRound(4)],
  [N("experiment.exp.exp_pred_same"), () => trayRound(10)],
  [N("experiment.exp.exp_s1"), expS1],
  [N("experiment.exp.exp_s2"), expS2],
  [N("experiment.exp.exp_s3"), expS3],
  [N("experiment.exp.exp_s4"), expS4],
  [N("experiment.exp.exp_s5"), expS5],
  [N("q2.q2_half"), () => orderCard(6)],
  [N("q2.q2_more"), () => orderCard(4)],
  [N("q2.q2_most"), () => orderCard(2)],
  [N("q2.q2_all"), () => orderCard(0, true)],
  [N("q3"), q3],
  [N("q3.q3_natural_selection"), bankNS],
  [N("q3.q3_metamorphosis"), bankMeta],
  [N("q3.q3_germination"), bankGerm],
  [N("q3.q3_pollination"), bankPoll],
  [N("q4"), q4],
  [N("q4.q4_moths"), q4Moths],
  [N("q4.q4_beetles"), q4Beetles],
  [N("q4.q4_trick"), q4Trick],
  [N("q4.q4_tall"), q4Tall],
  [N("q5"), q5],
  [N("q5.q5_hidden"), q5Hidden],
  [N("q5.q5_turned"), q5Turned],
  [N("q5.q5_stopped"), q5Stopped],
  [N("q5.q5_tried"), q5Tried],
  [N("open_response.open"), openThree],
  [N("reward.peppered_moth"), rewardMoth],
], "sk109d2");
