// SK-109 (designer 2, 05/12): hình giấy cắt bài 5 "Mỏ chim trên đảo"
// (content/scientist/di-truyen-va-thich-nghi/05-mo-chim-tren-dao.md, brief "[hình vẽ]"; mảnh chung ở kit46.mjs).
// islandFinch: cùng một chú chim sẻ đất (finch) lông nâu sẫm cho mọi hình, chỉ đổi mỏ hay một đặc điểm theo brief.
// Không xác chim, không cảnh chim mổ bọ (q2: sâu, bọ trên lá, không có chim), không cây phát sinh, không chữ, không số.
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai5.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, T, G, gD, pD, cD, rect, ell, r2, rng, poly, blob, tornBand, card, docLight, mix,
  ribbon, qpts, stem, roundLeaf, dripLeaf, crackedGround, cracks, spikySeed, tinySeeds, dryBush, cactusPad, flower5,
  nest, chick, songArcs, sunHot, islandRock, seaFlat, notebook, pencil, finch, beetle, caterpillar, grassClump,
  waterDrop, win, panels, storyCard, think, opt, full, run,
} from "./kit46.mjs";

const L5 = "mo-chim-tren-dao";

// ---------------------------------------------------------------------------
// Nền chung
/** Đất đảo khô nứt: trời nóng nhạt, đá núi lửa xa, đất nâu nhạt nứt (gy = tỉ lệ mép đất). */
function dryIsland(x, y, w, h, { gy = 0.5, seed = 4, rocks = true, sun = false, n = 10 } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.skyHot);
  if (sun) s += sunHot(x + w * 0.82, y + h * 0.18, Math.min(w, h) * 0.08);
  if (rocks) {
    s += gD(pD(blob([[x - w * 0.05, y + h * gy + 4], [x + w * 0.1, y + h * (gy - 0.14)], [x + w * 0.26, y + h * (gy - 0.1)], [x + w * 0.36, y + h * gy + 4]]), G.lava.light), "paperFlat");
    s += gD(pD(blob([[x + w * 0.6, y + h * gy + 4], [x + w * 0.74, y + h * (gy - 0.18)], [x + w * 0.9, y + h * (gy - 0.12)], [x + w * 1.05, y + h * gy + 4]]), G.lava.face), "paperFlat");
  }
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy - 6, y + h + 20, 6, seed), G.dryGround.deep), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy, y + h + 20, 5, seed + 1), G.dryGround.face), "paperCut");
  s += cracks(x + w * 0.03, x + w * 0.97, y + h * (gy + 0.06), y + h * 0.96, { n, seed: seed + 2, w: Math.max(4, w / 170) });
  return s;
}
/** Đảo xanh sau mưa: trời xanh, cỏ xanh. */
function greenIsland(x, y, w, h, { gy = 0.5, seed = 6, rocks = true } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.sky);
  if (rocks) s += gD(pD(blob([[x + w * 0.55, y + h * gy + 4], [x + w * 0.72, y + h * (gy - 0.16)], [x + w * 0.88, y + h * (gy - 0.1)], [x + w * 1.05, y + h * gy + 4]]), mix(G.lava.light, "#7E9A5A", 0.4)), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy - 6, y + h + 20, 6, seed), G.greenGround.deep), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy, y + h + 20, 5, seed + 1), G.greenGround.face), "paperCut");
  return s;
}
/** Một khung cận đầu chim: vẽ chim lớn rồi để khung cắt (x, y, w, h). */
const headFinch = (x, y, w, h, o = {}) => finch(x + w * 0.2, y + h * 1.36, w / 150, o);

// ---------------------------------------------------------------------------
// Đọc
/** read_p2: ba khung, cùng một chú chim, ba kiểu mỏ với ba thức ăn. */
function p2() {
  return panels(R32.W, R32.H, [
    (x, y, w, h) => {
      let s = dryIsland(x, y, w, h, { gy: 0.72, rocks: false, n: 4 });
      s += finch(x + w * 0.32, y + h * 0.86, w / 230, { beak: "deep" });
      const bx = x + w * 0.32 + (50 + 30 * 0.82) * (w / 230) + 30 * (w / 230) * 0.95, by = y + h * 0.86 - (30 + 80 - 6) * (w / 230);
      s += spikySeed(bx + w * 0.08, by + h * 0.01, w * 0.045);
      return s;
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
      s += stem([[x - 10, y + h * 0.82], [x + w * 0.5, y + h * 0.78], [x + w + 10, y + h * 0.74]], h * 0.05, h * 0.035, G.twig.face, "paperE");
      s += finch(x + w * 0.3, y + h * 0.8, w / 230, { beak: "thin", pose: "perch" });
      s += roundLeaf(x + w * 0.62, y + h * 0.76, w * 0.36, w * 0.18, -40, G.leaf);
      s += caterpillar(x + w * 0.66, y + h * 0.66, w * 0.16, { c: G.leafPale });
      return s;
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, G.skyHot);
      s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.86, y + h + 20, 5, 3), G.dryGround.face), "paperFlat");
      s += cactusPad(x + w * 0.66, y + h * 0.9, h * 0.62, { flowers: 2 });
      s += finch(x + w * 0.14, y + h * 0.66, w / 240, { beak: "long", pose: "perch" });
      return s;
    },
  ]);
}
/** read_p3 (dự phòng khi không có ảnh hợp lệ): hòn đảo đá nhỏ giữa biển xanh, vài chú chim bay. */
function p3() {
  return full(R32, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, G.sky);
    s += gD(ell(w * 0.2, h * 0.2, w * 0.1, h * 0.04, T.giay, ' opacity="0.9"') + ell(w * 0.27, h * 0.17, w * 0.06, h * 0.03, T.giay, ' opacity="0.9"'), "paperFlat");
    s += seaFlat(0, h * 0.62, w, h * 0.4, { seed: 5 });
    s += islandRock(w * 0.52, h * 0.66, w * 0.62, { green: 0.25 });
    return s;
  });
}
/** read_p4: đất đảo khô nứt, bụi trụi lá, hạt to có gai; một chim sẻ mỏ dày đang bổ hạt; xa hai chim trên cành khô. */
function p4() {
  return full(R32, (x, y, w, h) => {
    let s = dryIsland(0, 0, w, h, { gy: 0.46, sun: true, seed: 5, n: 12 });
    s += dryBush(w * 0.8, h * 0.62, h * 0.42, { seed: 3 });
    s += finch(w * 0.74, h * 0.44, 0.42, { beak: "deep", pose: "perch" }) + finch(w * 0.88, h * 0.4, 0.4, { beak: "mid", pose: "perch", dir: -1 });
    s += dryBush(w * 0.12, h * 0.6, h * 0.3, { seed: 7 });
    for (const [kx, ky, r] of [[0.14, 0.82, 0.026], [0.3, 0.92, 0.024], [0.62, 0.86, 0.028], [0.9, 0.9, 0.024], [0.5, 0.7, 0.02]]) s += spikySeed(w * kx, h * ky, w * r, { rotDeg: kx * 300 });
    s += finch(w * 0.34, h * 0.84, 1.2, { beak: "deep" });
    s += spikySeed(w * 0.52, h * 0.66, w * 0.03, { open: true });
    return s;
  });
}
/** read_p5: tổ cỏ trên bụi, chim bố mẹ mỏ dày, hai chim non mỏ dày; xa xa bóng nhỏ vài chim khác dáng mỏ trên đá. */
function p5() {
  return full(R32, (x, y, w, h) => {
    let s = greenIsland(0, 0, w, h, { gy: 0.56, rocks: false });
    // mỏm đá xa có chim nhỏ khác dáng mỏ
    for (const [kx, kw, beak] of [[0.12, 0.16, "thin"], [0.84, 0.18, "long"], [0.64, 0.12, "small"]]) {
      s += gD(pD(blob([[w * (kx - kw / 2), h * 0.58], [w * (kx - kw * 0.3), h * 0.44], [w * (kx + kw * 0.2), h * 0.42], [w * (kx + kw / 2), h * 0.58]]), G.lava.light), "paperFlat");
      s += finch(w * kx, h * 0.45, 0.26, { beak, c: { ...G.finch, face: "#7E6A5A", deep: "#64544A", light: "#9A8676" } });
    }
    s += dryBush(w * 0.5, h * 0.98, h * 0.5, { seed: 5, leaves: 40 });
    s += nest(w * 0.5, h * 0.6, w * 0.3, { part: "back" });
    s += chick(w * 0.44, h * 0.65, 1.3, { beak: "deep" }) + chick(w * 0.57, h * 0.66, 1.25, { beak: "deep", dir: -1 });
    s += nest(w * 0.5, h * 0.6, w * 0.3);
    s += finch(w * 0.2, h * 0.94, 1.5, { beak: "deep" }) + finch(w * 0.8, h * 0.94, 1.45, { beak: "deep", dir: -1 });
    return s;
  });
}
/** Dừng lại nghĩ: đất khô nứt, hạt to có gai, chim ở giữa sáng hơn nền. */
function thinkBase(x, y, w, h) {
  let s = dryIsland(x, y, w, h, { gy: 0.44, rocks: true, seed: 8, n: 8 });
  for (const [kx, ky, r] of [[0.16, 0.8, 0.04], [0.8, 0.84, 0.042], [0.86, 0.66, 0.034], [0.26, 0.62, 0.032]]) s += spikySeed(x + w * kx, y + h * ky, w * r, { rotDeg: kx * 200 });
  return s;
}
const thinkBig = () => think((x, y, w, h) => thinkBase(x, y, w, h) + finch(x + w * 0.42, y + h * 0.82, w / 300, { beak: "deep" }));
const thinkSmall = () => think((x, y, w, h) => thinkBase(x, y, w, h) + finch(x + w * 0.42, y + h * 0.82, w / 300, { beak: "small" }));
const thinkSame = () => think((x, y, w, h) => thinkBase(x, y, w, h) + finch(x + w * 0.2, y + h * 0.8, w / 520, { beak: "deep" }) + finch(x + w * 0.64, y + h * 0.84, w / 520, { beak: "small" }));

// ---------------------------------------------------------------------------
// Chơi `row`: sáu thẻ vuông nền kem
const cardCrack = () => storyCard((x, y, w, h) => {
  let s = dryIsland(x, y, w, h, { gy: 0.62, rocks: false, n: 5, seed: 11 });
  s += headFinch(x - w * 0.3, y - h * 0.1, w * 1.1, h * 1.0, { beak: "deep" });
  s += spikySeed(x + w * 0.78, y + h * 0.5, w * 0.09, { open: true });
  return s;
});
const cardYoung = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  s += stem([[x - 10, y + h * 0.86], [x + w * 0.4, y + h * 0.78], [x + w + 10, y + h * 0.84]], h * 0.05, h * 0.035, G.twig.face, "paperE");
  s += nest(x + w * 0.5, y + h * 0.56, w * 0.64, { part: "back" });
  s += chick(x + w * 0.36, y + h * 0.64, w / 300, { beak: "deep", gape: true }) + chick(x + w * 0.64, y + h * 0.65, w / 320, { beak: "deep", dir: -1, gape: true });
  s += nest(x + w * 0.5, y + h * 0.56, w * 0.64);
  return s;
});
const cardNoRain = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#BFD8E2");
  s += sunHot(x + w * 0.5, y + h * 0.26, w * 0.12, { rays: 14 });
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.56, y + h + 20, 6, 3), G.dryGround.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.6, y + h + 20, 5, 4), G.dryGround.face), "paperCut");
  s += cracks(x + w * 0.04, x + w * 0.96, y + h * 0.64, y + h * 0.96, { n: 14, seed: 5, w: 8 });
  return s;
});
const cardSurvive = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.skyHot);
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.88, y + h + 20, 5, 3), G.dryGround.face), "paperFlat");
  // một cành khô hai nhánh: ba con ở nhánh dưới, hai con ở nhánh trên
  s += stem([[x - 10, y + h * 0.78], [x + w * 0.5, y + h * 0.74], [x + w + 10, y + h * 0.78]], h * 0.045, h * 0.03, G.twig.face, "paperE");
  s += stem([[x + w * 0.34, y + h * 0.75], [x + w * 0.6, y + h * 0.48], [x + w + 10, y + h * 0.42]], h * 0.03, h * 0.02, G.twig.face, "paperE");
  const k = w / 640;
  s += finch(x + w * 0.16, y + h * 0.765, k, { beak: "deep", pose: "perch" }) + finch(x + w * 0.5, y + h * 0.75, k, { beak: "small", pose: "perch" }) + finch(x + w * 0.84, y + h * 0.77, k, { beak: "deep", pose: "perch", dir: -1 });
  s += finch(x + w * 0.62, y + h * 0.47, k, { beak: "deep", pose: "perch" }) + finch(x + w * 0.9, y + h * 0.43, k, { beak: "deep", pose: "perch", dir: -1 });
  return s;
});
const cardHardLeft = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.dryGround.face);
  s += cracks(x, x + w, y, y + h, { n: 12, seed: 9, w: 8 });
  for (const [kx, ky, r, rt] of [[0.26, 0.28, 0.08, 10], [0.7, 0.24, 0.07, 80], [0.5, 0.52, 0.09, 140], [0.22, 0.74, 0.075, 200], [0.76, 0.72, 0.08, 260]]) s += spikySeed(x + w * kx, y + h * ky, w * r, { rotDeg: rt });
  return s;
});
const cardSmallGone = () => storyCard((x, y, w, h) => {
  let s = dryIsland(x, y, w, h, { gy: 0.5, rocks: false, seed: 13, n: 6 });
  s += dryBush(x + w * 0.5, y + h * 0.78, h * 0.6, { seed: 4 });
  s += tinySeeds(x + w * 0.36, x + w * 0.64, y + h * 0.8, y + h * 0.86, { n: 4, seed: 2, r: w * 0.008 });
  return s;
});

// ---------------------------------------------------------------------------
// Quiz
/** q1 (dự phòng vì không có ảnh hợp lệ chim sẻ xương rồng trên Opuntia): chim sẻ mỏ dài đậu trên bẹ xương rồng lê gai có hoa vàng. */
function q1() {
  return full(Q43, (x, y, w, h) => {
    let s = dryIsland(0, 0, w, h, { gy: 0.66, seed: 13, n: 6 });
    const H = h * 0.84, cx = w * 0.44, gy = h * 1.0;
    s += cactusPad(cx, gy, H, { flowers: 1, seed: 5 });
    s += flower5(cx + H * 0.3, gy - H * 0.52, H * 0.06, { c: { face: G.cactusFlower, deep: "#C49A1E", light: "#F2DA74" }, centre: "#B98A16" });
    s += finch(cx + H * 0.15, gy - H * 0.765, 1.5, { beak: "long", pose: "perch" });
    return s;
  });
}
/** q2: cành cây có lá xanh, trên lá sâu nhỏ và bọ nhỏ; không có chim. */
function q2() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#CFE0C4");
    s += stem([[-10, h * 0.7], [w * 0.5, h * 0.56], [w + 10, h * 0.5]], h * 0.05, h * 0.03, G.twig.face, "paperE");
    for (const [kx, deg, L] of [[0.14, -50, 0.26], [0.3, 30, 0.3], [0.48, -60, 0.28], [0.64, 25, 0.3], [0.82, -55, 0.26]]) s += roundLeaf(w * kx, h * (0.7 - kx * 0.2), w * L, w * L * 0.5, deg, G.leaf);
    s += caterpillar(w * 0.36, h * 0.74, w * 0.1) + caterpillar(w * 0.66, h * 0.66, w * 0.09, { c: G.leafPale });
    s += beetle(w * 0.5, h * 0.42, 0.3, { col: "red", rotDeg: -40 }) + beetle(w * 0.2, h * 0.5, 0.26, { col: "yellow", rotDeg: 30 }) + beetle(w * 0.86, h * 0.4, 0.26, { col: "brown", rotDeg: -10 });
    return s;
  });
}
const headOpt = (beak) => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  return s + headFinch(x - w * 0.18, y - h * 0.02, w * 1.08, h, { beak });
});
/** q3: chim sẻ đứng trên đá cạnh vài hạt to cứng, cả thân. */
function q3() {
  return full(Q43, (x, y, w, h) => {
    let s = dryIsland(0, 0, w, h, { gy: 0.5, seed: 21, n: 8 });
    s += gD(pD(blob([[w * 0.22, h * 0.84], [w * 0.26, h * 0.7], [w * 0.5, h * 0.66], [w * 0.66, h * 0.72], [w * 0.7, h * 0.86]]), G.lava.deep), "paperE") + gD(pD(blob([[w * 0.24, h * 0.82], [w * 0.28, h * 0.7], [w * 0.5, h * 0.67], [w * 0.64, h * 0.72], [w * 0.68, h * 0.84]]), G.lava.face), "paperCut");
    s += finch(w * 0.42, h * 0.69, 1.6, { beak: "mid" });
    s += spikySeed(w * 0.8, h * 0.84, w * 0.03) + spikySeed(w * 0.88, h * 0.74, w * 0.026, { rotDeg: 90 }) + spikySeed(w * 0.12, h * 0.88, w * 0.028, { rotDeg: 40 });
    return s;
  });
}
const partCard = (part) => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#F4ECDA");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.82, y + h + 20, 5, 3), "#E2D4B4"), "paperFlat");
  return s + finch(x + w * 0.5, y + h * 0.84, w / 300, { beak: "mid", hi: part });
});
/** q4: đất đảo khô nứt, bụi trụi lá, hạt to có gai, không chim. */
function q4() {
  return full(Q43, (x, y, w, h) => {
    let s = dryIsland(0, 0, w, h, { gy: 0.4, seed: 31, n: 12, sun: true });
    s += dryBush(w * 0.2, h * 0.62, h * 0.36, { seed: 9 }) + dryBush(w * 0.7, h * 0.56, h * 0.3, { seed: 10 });
    for (const [kx, ky, r] of [[0.4, 0.8, 0.03], [0.6, 0.9, 0.028], [0.86, 0.76, 0.026], [0.14, 0.9, 0.026]]) s += spikySeed(w * kx, h * ky, w * r, { rotDeg: kx * 250 });
    return s;
  });
}
const traitOpt = (o) => opt((x, y, w, h) => {
  let s = dryIsland(x, y, w, h, { gy: 0.62, rocks: false, seed: 41, n: 4 });
  s += gD(pD(blob([[x + w * 0.16, y + h * 0.86], [x + w * 0.22, y + h * 0.74], [x + w * 0.6, y + h * 0.72], [x + w * 0.8, y + h * 0.86]]), G.lava.face), "paperE");
  s += finch(x + w * 0.52, y + h * 0.76, w / 280, o);
  if (o.pose === "sing") s += songArcs(x + w * 0.8, y + h * 0.4, w * 0.1, 1);
  return s;
});
/** q5: cùng hòn đảo, xanh tươi sau mưa, cỏ và bụi đầy hạt li ti, vài vũng nước; không chim. */
function q5() {
  return full(Q43, (x, y, w, h) => {
    let s = greenIsland(0, 0, w, h, { gy: 0.42, seed: 51 });
    s += gD(ell(w * 0.3, h * 0.8, w * 0.12, h * 0.03, G.water.face) + ell(w * 0.76, h * 0.9, w * 0.1, h * 0.025, G.water.face), "paperCut");
    s += dryBush(w * 0.18, h * 0.62, h * 0.36, { seed: 9, leaves: 22 }) + dryBush(w * 0.72, h * 0.56, h * 0.3, { seed: 10, leaves: 18 });
    for (const [kx, ky] of [[0.08, 0.92], [0.42, 0.64], [0.56, 0.94], [0.9, 0.72], [0.3, 0.98]]) s += grassClump(w * kx, h * ky, h * 0.16, { seed: Math.round(kx * 50) });
    s += tinySeeds(w * 0.04, w * 0.96, h * 0.5, h * 0.98, { n: 46, seed: 4, r: 6, col: "#D9C47A" });
    return s;
  });
}
const trendBase = (x, y, w, h) => greenIsland(x, y, w, h, { gy: 0.46, seed: 61, rocks: false }) + tinySeeds(x, x + w, y + h * 0.5, y + h, { n: 14, seed: 6, r: w * 0.008, col: "#D9C47A" });
const flock = (x, y, w, h, beaks) => {
  let s = "";
  const pos = [[0.22, 0.6], [0.52, 0.58], [0.82, 0.6], [0.16, 0.86], [0.48, 0.88], [0.8, 0.86]];
  beaks.forEach((b, i) => { s += finch(x + w * pos[i][0], y + h * pos[i][1], w / 760, { beak: b, dir: i % 2 ? -1 : 1 }); });
  return s;
};
const q5Smaller = () => opt((x, y, w, h) => trendBase(x, y, w, h) + flock(x, y, w, h, ["small", "small", "deep", "small", "small", "small"]));
const q5Bigger = () => opt((x, y, w, h) => trendBase(x, y, w, h) + flock(x, y, w, h, ["deep", "deep", "deep", "deep", "deep", "deep"]).replace(/./g, (c) => c));
const q5Shrink = () => opt((x, y, w, h) => {
  let s = trendBase(x, y, w, h);
  const spot = (cx, cy, k) => gD(ell(cx, cy, 9 * k, 6 * k, "#E8DCC8") + ell(cx + 16 * k, cy + 6 * k, 6 * k, 4 * k, "#E8DCC8"), "paperCut");
  const k = w / 560;
  s += finch(x + w * 0.22, y + h * 0.78, k, { beak: "deep" }) + spot(x + w * 0.22 - 8 * k, y + h * 0.78 - 76 * k, k * 1.4);
  s += finch(x + w * 0.64, y + h * 0.78, k, { beak: "small" }) + spot(x + w * 0.64 - 8 * k, y + h * 0.78 - 76 * k, k * 1.4);
  return s;
});
const q5Stop = () => opt((x, y, w, h) => {
  let s = trendBase(x, y, w, h);
  s += nest(x + w * 0.5, y + h * 0.62, w * 0.62, { part: "back" });
  s += chick(x + w * 0.33, y + h * 0.67, w / 400, { beak: "thin" }) + chick(x + w * 0.5, y + h * 0.64, w / 400, { beak: "flat" }) + chick(x + w * 0.67, y + h * 0.67, w / 400, { beak: "hooked", dir: -1 });
  s += nest(x + w * 0.5, y + h * 0.62, w * 0.62);
  s += finch(x + w * 0.14, y + h * 0.92, w / 560, { beak: "deep" }) + finch(x + w * 0.86, y + h * 0.92, w / 560, { beak: "deep", dir: -1 });
  return s;
});
/** open_response: hai cảnh ngang hàng, không nối: đất khô có hạt gai và chim mỏ dày · cỏ mọc lại, bố mẹ mỏ dày và hai chim non mỏ dày. */
function openTwo() {
  return panels(R52.W, R52.H, [
    (x, y, w, h) => {
      let s = dryIsland(x, y, w, h, { gy: 0.46, rocks: true, seed: 71, n: 7 });
      for (const [kx, ky, r] of [[0.66, 0.8, 0.03], [0.8, 0.9, 0.028], [0.9, 0.72, 0.024]]) s += spikySeed(x + w * kx, y + h * ky, w * r, { rotDeg: kx * 300 });
      return s + finch(x + w * 0.36, y + h * 0.92, w / 400, { beak: "deep" });
    },
    (x, y, w, h) => {
      let s = greenIsland(x, y, w, h, { gy: 0.46, seed: 72 });
      s += grassClump(x + w * 0.1, y + h * 0.9, h * 0.2) + grassClump(x + w * 0.94, y + h * 0.92, h * 0.2, { seed: 8 });
      s += nest(x + w * 0.5, y + h * 0.72, w * 0.22, { part: "back" });
      s += chick(x + w * 0.45, y + h * 0.76, w / 640, { beak: "deep" }) + chick(x + w * 0.55, y + h * 0.76, w / 680, { beak: "deep", dir: -1 });
      s += nest(x + w * 0.5, y + h * 0.72, w * 0.22);
      s += finch(x + w * 0.2, y + h * 0.94, w / 480, { beak: "deep" }) + finch(x + w * 0.8, y + h * 0.94, w / 480, { beak: "deep", dir: -1 });
      return s;
    },
  ]);
}
/** vocab.record: cuốn sổ mở trên phiến đá, hai trang có hình vẽ ba cái mỏ chim, cạnh sổ một cây bút chì. */
function vocabRecord() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, G.lava.light);
    s += gD(pD(blob([[w * 0.06, h * 0.2], [w * 0.5, h * 0.1], [w * 0.94, h * 0.2], [w * 0.96, h * 0.86], [w * 0.5, h * 0.94], [w * 0.04, h * 0.84]]), "#8E8780"), "paperE");
    s += notebook(w * 0.48, h * 0.5, w * 0.7);
    s += pencil(w * 0.62, h * 0.86, w * 0.3, -6);
    return s;
  });
}
/** reward (dự phòng khi không có ảnh hợp lệ): chim sẻ gõ kiến ngậm một chiếc gai mảnh, đậu trên cành. */
function rewardWoodpecker() {
  return full(SQ, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#CFE0C4");
    s += stem([[-10, h * 0.78], [w * 0.5, h * 0.7], [w + 10, h * 0.74]], h * 0.06, h * 0.04, G.twig.face, "paperE");
    s += roundLeaf(w * 0.82, h * 0.72, w * 0.2, w * 0.1, -50, G.leaf) + roundLeaf(w * 0.14, h * 0.76, w * 0.18, w * 0.09, -130, G.leaf);
    const k = 2.6;
    s += finch(w * 0.36, h * 0.72, k, { beak: "thin", pose: "perch", c: { ...G.finch, face: "#7A6A52", deep: "#5E5040", light: "#998868", belly: "#B8A888" } });
    // gai xương rồng ngậm ở mỏ
    const bx = w * 0.36 + (50 + 30 * 0.82) * k + 30 * k * 0.8 * 0.9, by = h * 0.72 - (14 + 80 - 6) * k;
    s += gD(pD(ribbon([[bx - 20, by + 30], [bx + 110, by - 50]], 9, 4), "#E8DCB8"), "paperFlat");
    return s;
  });
}

const N = (k) => `${L5}.${k}`;
await run([
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p4"), p4],
  [N("learn.read.read_p5"), p5],
  [N("learn.read.read_think_big"), thinkBig],
  [N("learn.read.read_think_small"), thinkSmall],
  [N("learn.read.read_think_same"), thinkSame],
  [N("arrange.arrange_crack"), cardCrack],
  [N("arrange.arrange_young"), cardYoung],
  [N("arrange.arrange_no_rain"), cardNoRain],
  [N("arrange.arrange_survive"), cardSurvive],
  [N("arrange.arrange_hard_left"), cardHardLeft],
  [N("arrange.arrange_small_gone"), cardSmallGone],
  [N("q1"), q1],
  [N("q2"), q2],
  ...["thin", "deep", "flat", "hooked"].map((k) => [N(`q2.q2_${k}`), () => headOpt(k)]),
  [N("q3"), q3],
  ...["beak", "wing", "tail", "foot"].map((k) => [N(`q3.q3_${k}`), () => partCard(k)]),
  [N("q4"), q4],
  [N("q4.q4_beak"), () => traitOpt({ beak: "deep" })],
  [N("q4.q4_feathers"), () => traitOpt({ beak: "mid", chest: true })],
  [N("q4.q4_tail"), () => traitOpt({ beak: "mid", tail: 2 })],
  [N("q4.q4_song"), () => traitOpt({ beak: "mid", pose: "sing" })],
  [N("q5"), q5],
  [N("q5.q5_smaller"), q5Smaller],
  [N("q5.q5_bigger"), q5Bigger],
  [N("q5.q5_shrink"), q5Shrink],
  [N("q5.q5_stop"), q5Stop],
  [N("open_response.open"), openTwo],
  [N("vocab.record"), vocabRecord],
  [N("reward.woodpecker_finch"), rewardWoodpecker],
], "sk109d2");
