// SK-109 (designer 2, 05/12): hình giấy cắt bài 4 "Thực vật thích nghi thế nào?"
// (content/scientist/di-truyen-va-thich-nghi/04-thuc-vat-thich-nghi.md, brief "[hình vẽ]"; mảnh chung ở kit46.mjs).
// Không con vật (trừ một con ruồi nhỏ bay gần nắp ấm ở q1_catch theo brief), không người, không chữ, không mũi tên.
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai4.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, T, G, gD, pD, cD, rect, ell, r2, rng, poly, blob, tornBand, card, docLight, mix,
  ribbon, qpts, dripLeaf, roundLeaf, heartLeaf, strapLeaf, stem, seedling, plantDrip, roundPlant, waterDrop, rain,
  pitcher, orchid, orchidFlower, fernClump, strapClump, trunk, canopyBlob, giantCrown, vineOn, tendrilCoil, litter,
  sunbeam, needleTree, grassClump, sunHot, rainLayers, win, panels, storyCard, think, opt, full, run,
} from "./kit46.mjs";

const L4 = "thuc-vat-thich-nghi";

// ---------------------------------------------------------------------------
// Nền chung
/** Nền rừng dưới tán: xanh tối, vài thân cây xa, nền đất có lá rụng (gy = tỉ lệ mép đất). */
function underForest(x, y, w, h, { gy = 0.78, trunks = 3, seed = 5, light = false } = {}) {
  const rand = rng(seed);
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.under.face);
  let far = "";
  for (let i = 0; i < trunks; i++) { const tx = x + w * (0.1 + (0.8 * i) / Math.max(1, trunks - 1)) + (rand() - 0.5) * w * 0.06, tw = w * (0.04 + rand() * 0.03); far += rect(tx - tw / 2, y - 5, tw, h, G.under.light); }
  s += gD(far, "paperCut");
  s += gD(pD(tornBand(x - 20, x + w + 20, y, y + h * 0.16, 10, seed, 50).replace(/Z$/, "Z"), G.under.deep), "paperFlat");
  if (light) s += sunbeam(x + w * 0.55, y - 5, x + w * 0.45, y + h * gy + 10, w * 0.05, w * 0.14, { op: 0.32 });
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy - 6, y + h + 20, 6, seed + 1), G.floor.deep), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy, y + h + 20, 5, seed + 2), G.floor.face), "paperCut");
  s += litter(x, x + w, y + h * gy + 10, y + h - 6, { n: Math.round(w / 40), seed: seed + 3, s: Math.max(0.5, w / 1100) });
  return s;
}
/** Nền rừng sáng (đất ẩm, cây con) cho tranh cây mẹ. */
function dampForest(x, y, w, h, { gy = 0.74, seed = 3 } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#5C8A64");
  s += canopyBlob(x + w * 0.2, y - h * 0.02, w * 0.36, h * 0.16, G.canopy, { seed });
  s += canopyBlob(x + w * 0.8, y + h * 0.02, w * 0.34, h * 0.15, G.canopyFar, { seed: seed + 1 });
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy - 6, y + h + 20, 6, seed + 2), G.floor.deep), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * gy, y + h + 20, 5, seed + 3), G.floor.face), "paperCut");
  s += litter(x, x + w, y + h * gy + 8, y + h - 4, { n: Math.round(w / 55), seed: seed + 4, s: Math.max(0.5, w / 1100) });
  return s;
}
/** Con ruồi nhỏ (nhìn nghiêng, cánh trong). */
function fly(x, y, s = 1) {
  return gD(ell(x - 6 * s, y - 14 * s, 14 * s, 7 * s, "#E6EEF0", ' opacity="0.9" transform="rotate(-30 ' + r2(x) + ' ' + r2(y) + ')"') + ell(x + 4 * s, y - 14 * s, 12 * s, 6 * s, "#DCE6E8", ' opacity="0.9" transform="rotate(20 ' + r2(x) + ' ' + r2(y) + ')"'), "paperCut")
    + gD(ell(x, y, 14 * s, 8 * s, "#3A3632") + cD(x + 14 * s, y - 2 * s, 7 * s, "#2A2624") + cD(x + 17 * s, y - 4 * s, 3 * s, "#8E3A2E"), "paperFlat");
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p5: ba khung — cây mẹ thả hạt · hạt rơi hai chỗ (đất ẩm có cây con, bãi đá khô hạt trơ) · đất ẩm nhiều cây cùng dáng lá. */
function p5() {
  return panels(R32.W, R32.H, [
    (x, y, w, h) => {
      let s = dampForest(x, y, w, h, { seed: 3 });
      s += plantDrip(x + w * 0.44, y + h * 0.8, h * 0.66, { n: 9, seed: 4 });
      let sd = "";
      for (const [kx, ky] of [[0.7, 0.46], [0.8, 0.58], [0.74, 0.7]]) sd += ell(x + w * kx, y + h * ky, w * 0.04, w * 0.028, G.seed.face);
      return s + gD(sd, "paperFlat");
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#5C8A64");
      s += canopyBlob(x + w * 0.5, y, w * 0.5, h * 0.14, G.canopy, { seed: 9 });
      // trái: đất rừng ẩm có cây con
      s += gD(pD(tornBand(x - 10, x + w * 0.52, y + h * 0.7, y + h + 10, 5, 4, 30), G.floor.face), "paperFlat");
      s += litter(x, x + w * 0.5, y + h * 0.76, y + h - 6, { n: 5, seed: 5, s: 0.45 });
      s += seedling(x + w * 0.25, y + h * 0.82, h * 0.26);
      s += gD(ell(x + w * 0.29, y + h * 0.83, w * 0.04, w * 0.028, G.seed.face), "paperFlat");
      // phải: bãi đá khô, hạt nằm trơ
      let rk = "";
      const rand = rng(6);
      s += gD(pD(tornBand(x + w * 0.48, x + w + 10, y + h * 0.7, y + h + 10, 5, 8, 30), "#B8AE9C"), "paperFlat");
      for (let i = 0; i < 6; i++) rk += ell(x + w * (0.56 + rand() * 0.4), y + h * (0.76 + rand() * 0.18), w * (0.04 + rand() * 0.03), w * 0.025, i % 2 ? "#9E9484" : "#C9C0AE");
      s += gD(rk, "paperFlat");
      s += gD(ell(x + w * 0.76, y + h * 0.79, w * 0.045, w * 0.032, G.seed.face), "paperFlat");
      return s;
    },
    (x, y, w, h) => {
      let s = dampForest(x, y, w, h, { seed: 11 });
      s += plantDrip(x + w * 0.22, y + h * 0.8, h * 0.5, { n: 7, seed: 12 }) + plantDrip(x + w * 0.74, y + h * 0.82, h * 0.56, { n: 7, seed: 13 });
      s += plantDrip(x + w * 0.48, y + h * 0.9, h * 0.42, { n: 6, seed: 14 }) + plantDrip(x + w * 0.1, y + h * 0.95, h * 0.28, { n: 5, seed: 15 }) + plantDrip(x + w * 0.92, y + h * 0.96, h * 0.3, { n: 5, seed: 16 });
      return s;
    },
  ]);
}
/** Dừng lại nghĩ: thân cây lớn trong rừng tối, vệt sáng ở đỉnh; ba lựa chọn cùng nền. */
function thinkBase(x, y, w, h) {
  let s = underForest(x, y, w, h, { gy: 0.84, trunks: 2, seed: 7 });
  s += gD(pD(tornBand(x - 10, x + w + 10, y - 10, y + h * 0.16, 8, 3, 40).replace(/^M[^L]+L/, `M${r2(x - 10)} ${r2(y - 10)} L`), "#F1D88A", ' opacity="0.85"'), "paperFlat");
  s += sunbeam(x + w * 0.6, y + h * 0.1, x + w * 0.62, y + h * 0.5, w * 0.08, w * 0.12, { op: 0.3 });
  s += trunk(x + w * 0.46, y - 10, y + h * 0.9, w * 0.2, G.barkDark, { seed: 4, buttress: true });
  return s;
}
const thinkClimb = () => think((x, y, w, h) => thinkBase(x, y, w, h) + vineOn(x + w * 0.46, y + h * 0.86, y + h * 0.12, w * 0.2, { turns: 2.6, leaves: 10 }));
const thinkPerch = () => think((x, y, w, h) => {
  let s = thinkBase(x, y, w, h);
  s += stem([[x + w * 0.5, y + h * 0.42], [x + w * 0.74, y + h * 0.36], [x + w * 0.98, y + h * 0.33]], w * 0.06, w * 0.03, G.barkDark.face);
  s += strapClump(x + w * 0.74, y + h * 0.35, w / 700);
  s += stem(qpts([x + w * 0.74, y + h * 0.33], [x + w * 0.7, y + h * 0.24], [x + w * 0.76, y + h * 0.18]), w * 0.012, w * 0.008, "#7E8E4E");
  s += orchidFlower(x + w * 0.7, y + h * 0.22, w * 0.045) + orchidFlower(x + w * 0.8, y + h * 0.18, w * 0.042);
  return s;
});
const thinkStay = () => think((x, y, w, h) => thinkBase(x, y, w, h) + seedling(x + w * 0.7, y + h * 0.88, h * 0.16));

// ---------------------------------------------------------------------------
// Chơi `stack`: bốn thẻ vuông nền kem
const cardLeaves = () => storyCard((x, y, w, h) => {
  let s = underForest(x, y, w, h, { gy: 0.8, trunks: 3, seed: 21 });
  s += sunbeam(x + w * 0.52, y - 5, x + w * 0.5, y + h * 0.5, w * 0.03, w * 0.08, { op: 0.4 });
  s += stem([[x + w * 0.5, y + h * 0.86], [x + w * 0.5, y + h * 0.62]], w * 0.03, w * 0.02, "#4E6E3E");
  s += heartLeaf(x + w * 0.5, y + h * 0.62, w * 0.4, -160) + heartLeaf(x + w * 0.5, y + h * 0.6, w * 0.42, -20) + heartLeaf(x + w * 0.5, y + h * 0.66, w * 0.34, 170, G.leafDark) + heartLeaf(x + w * 0.5, y + h * 0.64, w * 0.34, 10, G.leafDark);
  return s;
});
const cardSeedling = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.under.deep);
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.5, y + h + 20, 8, 3), G.floor.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.56, y + h + 20, 7, 4), G.floor.face), "paperCut");
  s += litter(x, x + w, y + h * 0.58, y + h - 10, { n: 22, seed: 5, s: 1.1, cols: ["#6E4E30", "#80603E", "#5E4228", "#8A6A46"] });
  s += sunbeam(x + w * 0.6, y - 5, x + w * 0.55, y + h * 0.6, w * 0.015, w * 0.04, { op: 0.25 });
  s += seedling(x + w * 0.5, y + h * 0.8, h * 0.34);
  return s;
});
const cardGiant = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, G.skyBright);
  s += sunHot(x + w * 0.8, y + h * 0.16, w * 0.07);
  // mép những tán thấp hơn ở dưới
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.74, y + h + 20, 16, 6, 60), G.canopy.deep), "paperE") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.8, y + h + 20, 14, 7, 55), G.canopyFar.face), "paperCut");
  s += giantCrown(x + w * 0.46, y + h * 0.5, w * 0.86, { seed: 4, trunkH: h * 0.4, trunkW: w * 0.06 });
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.86, y + h + 20, 12, 8, 50), G.canopy.face), "paperCut");
  return s;
});
const cardOrchid = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9CC28A");
  s += canopyBlob(x + w * 0.15, y + h * 0.08, w * 0.32, h * 0.16, G.canopy, { seed: 3 }) + canopyBlob(x + w * 0.85, y + h * 0.12, w * 0.3, h * 0.15, G.canopyFar, { seed: 4 });
  s += sunbeam(x + w * 0.62, y - 5, x + w * 0.5, y + h * 0.7, w * 0.06, w * 0.16, { op: 0.4 });
  s += canopyBlob(x + w * 0.88, y + h * 0.86, w * 0.3, h * 0.14, G.canopy, { seed: 6 });
  s += stem([[x - 10, y + h * 0.66], [x + w * 0.5, y + h * 0.6], [x + w + 10, y + h * 0.56]], h * 0.1, h * 0.07, G.bark.face, "paperE");
  s += orchid(x + w * 0.46, y + h * 0.58, w / 520, { flowers: 3, seed: 5 });
  return s;
});

// ---------------------------------------------------------------------------
// Quiz
/** q1: lá rừng mưa xanh bóng dưới mưa, chóp lá bị lá khác che. */
function q1() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#7FA58A");
    s += rain(0, w, 0, h, { n: 46, seed: 3 });
    s += roundLeaf(w * 0.1, h * 0.9, w * 0.5, h * 0.3, -40, G.leafDark) + roundLeaf(w * 0.95, h * 0.95, w * 0.5, h * 0.3, -150, G.leafDark);
    s += roundLeaf(w * 0.3, h * 0.7, w * 0.42, h * 0.26, -20, G.leaf) + roundLeaf(w * 0.75, h * 0.72, w * 0.42, h * 0.26, -165, G.leaf);
    s += roundLeaf(w * 0.5, h * 1.02, w * 0.38, h * 0.28, -90, G.leafPale);
    s += rain(0, w, 0, h * 0.5, { n: 16, seed: 9 });
    return s;
  });
}
const q1Shed = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#A9C9B0");
  s += dripLeaf(x + w * 0.12, y + h * 0.28, w * 0.78, w * 0.3, 32, G.leaf, { tip: 0.4 });
  s += waterDrop(x + w * 0.3, y + h * 0.38, w * 0.022) + waterDrop(x + w * 0.46, y + h * 0.48, w * 0.022) + waterDrop(x + w * 0.62, y + h * 0.58, w * 0.024);
  s += waterDrop(x + w * 0.82, y + h * 0.82, w * 0.03);
  return s;
});
const q1Catch = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#B9CFA4");
  s += gD(pD(tornBand(x - 10, x + w + 10, y + h * 0.82, y + h + 10, 5, 3, 40), "#7E8A5A"), "paperFlat");
  s += pitcher(x + w * 0.48, y + h * 0.84, w / 380, { col: "green", lid: 0.9 });
  s += fly(x + w * 0.74, y + h * 0.2, w / 500);
  return s;
});
const q1Store = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#E6D7B4");
  s += gD(pD(tornBand(x - 10, x + w + 10, y + h * 0.76, y + h + 10, 5, 4, 40), "#D2BC8C"), "paperFlat");
  // lá mọng phồng như gối
  const d = blob([[x + w * 0.2, y + h * 0.62], [x + w * 0.24, y + h * 0.36], [x + w * 0.5, y + h * 0.26], [x + w * 0.78, y + h * 0.36], [x + w * 0.82, y + h * 0.62], [x + w * 0.5, y + h * 0.74]]);
  s += gD(pD(d, "#5E8E5A", ' transform="translate(5 7)"') + pD(d, "#7EAE6A"), "paperE");
  s += gD(ell(x + w * 0.42, y + h * 0.42, w * 0.14, h * 0.06, "#A6CC8C", ' opacity="0.8"'), "paperCut");
  s += stem([[x + w * 0.5, y + h * 0.72], [x + w * 0.5, y + h * 0.8]], w * 0.05, w * 0.04, "#5E8E5A");
  return s;
});
const q1Climb = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#A9C9B0");
  const tc = tendrilCoil(x + w * 0.5, y + h * 0.7, w * 0.26, h * 0.4, { turns: 3.2 });
  s += tc.back + trunk(x + w * 0.5, y - 10, y + h + 10, w * 0.26, G.bark, { seed: 3 }) + tc.front;
  s += stem(qpts([x + w * 0.66, y + h * 0.72], [x + w * 0.86, y + h * 0.8], [x + w * 0.96, y + h * 0.7]), 10, 8, "#6E9E46");
  s += roundLeaf(x + w * 0.86, y + h * 0.78, w * 0.2, w * 0.12, 40, G.leafPale, { f: "paperFlat" });
  return s;
});
/** q2: cành lớn có hai khóm phong lan hoa trắng. */
function q2() {
  return full(Q43, (x, y, w, h) => {
    let s = rect(-5, -5, w + 10, h + 10, "#8FB88A");
    s += canopyBlob(w * 0.2, h * 0.05, w * 0.3, h * 0.16, G.canopy, { seed: 3 }) + canopyBlob(w * 0.8, h * 0.04, w * 0.3, h * 0.15, G.canopyFar, { seed: 5 });
    s += stem([[-10, h * 0.74], [w * 0.5, h * 0.66], [w + 10, h * 0.6]], h * 0.12, h * 0.09, G.bark.face, "paperE");
    s += orchid(w * 0.28, h * 0.68, 1.6, { seed: 3 }) + orchid(w * 0.72, h * 0.63, 1.5, { seed: 7, dir: -1 });
    return s;
  });
}
const bankEpi = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9CC28A");
  s += stem([[x - 10, y + h * 0.68], [x + w * 0.5, y + h * 0.64], [x + w + 10, y + h * 0.6]], h * 0.12, h * 0.09, G.bark.face, "paperE");
  s += fernClump(x + w * 0.3, y + h * 0.62, w / 420, { n: 6 });
  s += strapClump(x + w * 0.7, y + h * 0.6, w / 600);
  return s;
});
const bankTips = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#A9C9B0");
  for (const [kx, ky, deg] of [[0.1, 0.24, 40], [0.22, 0.46, 30], [0.08, 0.66, 18]]) {
    const L = w * 0.62;
    s += dripLeaf(x + w * kx, y + h * ky, L, w * 0.22, deg, G.leaf, { tip: 0.38 });
    const rad = (deg * Math.PI) / 180;
    s += waterDrop(x + w * kx + Math.cos(rad) * L, y + h * ky + Math.sin(rad) * L + w * 0.028, w * 0.022);
  }
  return s;
});
const bankSeedlings = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.66, y + h + 20, 6, 3), G.floor.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.7, y + h + 20, 5, 4), G.floor.face), "paperCut");
  s += seedling(x + w * 0.22, y + h * 0.74, h * 0.3) + seedling(x + w * 0.52, y + h * 0.74, h * 0.38, { leaves: 3 }) + seedling(x + w * 0.8, y + h * 0.74, h * 0.28);
  return s;
});
const bankPitchers = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C9D6B0");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.72, y + h + 20, 6, 3), "#5E6A48"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.76, y + h + 20, 5, 4), "#7E8A5A"), "paperCut");
  s += gD(ell(x + w * 0.5, y + h * 0.88, w * 0.2, h * 0.03, "#A9C6CF", ' opacity="0.8"') + ell(x + w * 0.2, y + h * 0.94, w * 0.12, h * 0.02, "#A9C6CF", ' opacity="0.8"'), "paperCut");
  s += grassClump(x + w * 0.12, y + h * 0.8, h * 0.2) + grassClump(x + w * 0.88, y + h * 0.82, h * 0.22, { seed: 6 });
  s += pitcher(x + w * 0.32, y + h * 0.84, w / 560, { col: "green", lid: 0.6, tendril: false });
  s += pitcher(x + w * 0.66, y + h * 0.86, w / 640, { col: "red", lid: 0.8, tendril: false, dir: -1 });
  return s;
});
/** q4: nền rừng tối, một vệt nắng mảnh rọi xuống giữa các thân cây. */
function q4() {
  return full(Q43, (x, y, w, h) => {
    let s = underForest(0, 0, w, h, { gy: 0.8, trunks: 5, seed: 9 });
    s += sunbeam(w * 0.55, -5, w * 0.48, h * 0.86, w * 0.02, w * 0.07, { op: 0.6 });
    s += gD(ell(w * 0.48, h * 0.86, w * 0.06, h * 0.02, G.beam, ' opacity="0.7"'), "paperCut");
    s += trunk(w * 0.18, -10, h * 0.84, w * 0.08, G.barkDark, { seed: 3 }) + trunk(w * 0.82, -10, h * 0.86, w * 0.1, G.barkDark, { seed: 4 });
    return s;
  });
}
const q4Leaves = () => opt((x, y, w, h) => {
  let s = underForest(x, y, w, h, { gy: 0.8, trunks: 2, seed: 31 });
  s += sunbeam(x + w * 0.52, y - 5, x + w * 0.5, y + h * 0.5, w * 0.03, w * 0.1, { op: 0.4 });
  s += stem([[x + w * 0.5, y + h * 0.86], [x + w * 0.5, y + h * 0.6]], w * 0.03, w * 0.025, "#4E6E3E");
  s += roundLeaf(x + w * 0.1, y + h * 0.6, w * 0.8, w * 0.5, -2, G.leafShade);
  return s;
});
const q4Perch = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9CC28A");
  s += sunbeam(x + w * 0.7, y - 5, x + w * 0.56, y + h * 0.7, w * 0.08, w * 0.2, { op: 0.45 });
  s += canopyBlob(x + w * 0.2, y + h * 0.05, w * 0.34, h * 0.14, G.canopy, { seed: 2 });
  s += stem([[x - 10, y + h * 0.66], [x + w * 0.5, y + h * 0.6], [x + w + 10, y + h * 0.56]], h * 0.1, h * 0.07, G.bark.face, "paperE");
  s += strapClump(x + w * 0.5, y + h * 0.58, w / 520);
  return s;
});
const q4Climb = () => opt((x, y, w, h) => {
  let s = underForest(x, y, w, h, { gy: 0.86, trunks: 2, seed: 41 });
  s += gD(rect(x - 5, y - 5, w + 10, h * 0.26, "#E9D58E", ' opacity="0.85"'), "paperFlat");
  s += trunk(x + w * 0.5, y - 10, y + h * 0.9, w * 0.22, G.bark, { seed: 6 });
  s += vineOn(x + w * 0.5, y + h * 0.88, y + h * 0.1, w * 0.22, { turns: 2.2, leaves: 11, seed: 7 });
  return s;
});
const q4Cup = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C9D6B0");
  s += gD(pD(tornBand(x - 10, x + w + 10, y + h * 0.82, y + h + 10, 5, 3, 40), "#7E8A5A"), "paperFlat");
  s += pitcher(x + w * 0.5, y + h * 0.86, w / 330, { col: "red", lid: 1, tendril: false });
  // miệng bóng: thêm mảng sáng
  s += gD(ell(x + w * 0.42, y + h * 0.86 - (196 * w) / 330 - 4, w * 0.05, w * 0.012, "#F2B0A0", ' opacity="0.9"'), "paperCut");
  return s;
});
const q4Tip = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#A9C9B0");
  s += stem([[x + w * 0.04, y + h * 0.84], [x + w * 0.5, y + h * 0.5], [x + w * 0.9, y + h * 0.18]], w * 0.04, w * 0.02);
  for (const [t, deg] of [[0.22, 40], [0.42, -60], [0.6, 30], [0.78, -70]]) {
    const bx = x + w * (0.04 + 0.86 * t), by = y + h * (0.84 - 0.66 * t);
    s += dripLeaf(bx, by, w * 0.4, w * 0.15, deg, G.leaf, { tip: 0.38 });
  }
  return s;
});
/** q5: góc rừng mưa nhiều cây khác nhau, lá cây nào cũng chóp dài, mưa rơi. */
function q5() {
  return full(Q43, (x, y, w, h) => {
    let s = dampForest(0, 0, w, h, { gy: 0.82, seed: 21 });
    s += rain(0, w, 0, h * 0.8, { n: 36, seed: 4 });
    s += trunk(w * 0.12, -10, h * 0.84, w * 0.06, G.bark, { seed: 3 });
    s += plantDrip(w * 0.3, h * 0.86, h * 0.62, { n: 9, seed: 5, c: G.leafDark });
    s += plantDrip(w * 0.62, h * 0.88, h * 0.5, { n: 7, seed: 6, c: G.leaf, wet: true });
    s += plantDrip(w * 0.86, h * 0.9, h * 0.7, { n: 9, seed: 7, c: G.leafPale });
    s += plantDrip(w * 0.08, h * 0.96, h * 0.34, { n: 5, seed: 8, c: G.leaf });
    return s;
  });
}
const q5Seeds = () => opt((x, y, w, h) => {
  let s = dampForest(x, y, w, h, { gy: 0.78, seed: 51 });
  s += plantDrip(x + w * 0.5, y + h * 0.82, h * 0.56, { n: 9, seed: 52 });
  for (const [kx, ky, k] of [[0.18, 0.86, 0.2], [0.32, 0.92, 0.16], [0.7, 0.9, 0.18], [0.84, 0.86, 0.2], [0.56, 0.96, 0.14]]) s += plantDrip(x + w * kx, y + h * ky, h * k, { n: 4, seed: Math.round(kx * 100) });
  return s;
});
const q5Grew = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9DBCA4");
  s += gD(pD(tornBand(x - 10, x + w + 10, y + h * 0.8, y + h + 10, 5, 3, 40), G.floor.face), "paperFlat");
  s += rain(x, x + w, y, y + h * 0.8, { n: 22, seed: 5 });
  s += roundPlant(x + w * 0.42, y + h * 0.84, h * 0.56, { n: 4, seed: 4 });
  // một lá đang kéo dài chóp ra (lá tròn có chóp kéo, cong vươn)
  s += dripLeaf(x + w * 0.42, y + h * 0.48, w * 0.5, w * 0.16, -18, G.leafPale, { tip: 0.5 });
  return s;
});
const q5Rain = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9DBCA4");
  s += rain(x, x + w, y, y + h, { n: 30, seed: 7, len: 70, w: 7, slant: 0.4 });
  s += stem([[x + w * 0.3, y + h + 10], [x + w * 0.3, y + h * 0.66]], w * 0.03, w * 0.025, "#5E8A3E");
  s += roundLeaf(x + w * 0.3, y + h * 0.66, w * 0.6, w * 0.36, -12, G.leaf);
  return s;
});
const q5All = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#CFE0C4");
  s += gD(pD(tornBand(x - 10, x + w + 10, y + h * 0.74, y + h + 10, 5, 3, 40), "#B59A70"), "paperFlat");
  s += needleTree(x + w * 0.2, y + h * 0.78, h * 0.5) + grassClump(x + w * 0.48, y + h * 0.78, h * 0.26) + plantDrip(x + w * 0.76, y + h * 0.78, h * 0.46, { n: 6, seed: 9 });
  return s;
});
/** open_response: toàn cảnh rừng mưa thấy đủ bốn tầng, mưa nhẹ. */
function openForest() {
  const { W, H } = R52;
  let s = rect(-5, -5, W + 10, H + 10, G.skyBright);
  s += giantCrown(W * 0.2, H * 0.3, W * 0.26, { seed: 3, trunkH: H * 0.6, trunkW: W * 0.02 }) + giantCrown(W * 0.78, H * 0.26, W * 0.24, { seed: 6, trunkH: H * 0.64, trunkW: W * 0.02 });
  s += gD(pD(tornBand(-20, W + 20, H * 0.32, H + 20, 14, 4, 50), G.canopy.deep), "paperE") + gD(pD(tornBand(-20, W + 20, H * 0.37, H + 20, 12, 5, 46), G.canopy.face), "paperCut");
  s += gD(pD(tornBand(-20, W + 20, H * 0.58, H + 20, 8, 6, 50), G.under.face), "paperE");
  for (const tx of [0.08, 0.34, 0.52, 0.9]) s += gD(rect(W * tx, H * 0.58, W * 0.018, H * 0.3, G.barkDark.face), "paperFlat");
  s += heartLeaf(W * 0.42, H * 0.78, H * 0.16, -150) + heartLeaf(W * 0.42, H * 0.78, H * 0.17, -30) + heartLeaf(W * 0.68, H * 0.8, H * 0.14, -160, G.leafDark) + heartLeaf(W * 0.68, H * 0.8, H * 0.15, -20, G.leafDark);
  s += gD(pD(tornBand(-20, W + 20, H * 0.86, H + 20, 5, 7, 40), G.floor.face), "paperFlat");
  s += litter(0, W, H * 0.88, H - 6, { n: 16, seed: 8, s: 0.55 });
  s += seedling(W * 0.2, H * 0.92, H * 0.1) + seedling(W * 0.84, H * 0.93, H * 0.09);
  s += rain(0, W, 0, H * 0.6, { n: 40, seed: 3, len: 34, w: 4 });
  return card(W, H, s);
}

const N = (k) => `${L4}.${k}`;
await run([
  [N("learn.read.read_p5"), p5],
  [N("learn.read.read_think_climb"), thinkClimb],
  [N("learn.read.read_think_perch"), thinkPerch],
  [N("learn.read.read_think_stay"), thinkStay],
  [N("arrange.arrange_leaves"), cardLeaves],
  [N("arrange.arrange_seedling"), cardSeedling],
  [N("arrange.arrange_giant"), cardGiant],
  [N("arrange.arrange_orchid"), cardOrchid],
  [N("arrange.background_image"), () => rainLayers(B56.W, B56.H)],
  [N("q1"), q1],
  [N("q1.q1_shed"), q1Shed],
  [N("q1.q1_catch"), q1Catch],
  [N("q1.q1_store"), q1Store],
  [N("q1.q1_climb"), q1Climb],
  [N("q2"), q2],
  [N("q2.q2_epiphytes"), bankEpi],
  [N("q2.q2_drip_tips"), bankTips],
  [N("q2.q2_seedlings"), bankSeedlings],
  [N("q2.q2_pitcher_plants"), bankPitchers],
  [N("q4"), q4],
  [N("q4.q4_leaves"), q4Leaves],
  [N("q4.q4_perch"), q4Perch],
  [N("q4.q4_climb"), q4Climb],
  [N("q4.q4_cup"), q4Cup],
  [N("q4.q4_tip"), q4Tip],
  [N("q5"), q5],
  [N("q5.q5_seeds"), q5Seeds],
  [N("q5.q5_grew"), q5Grew],
  [N("q5.q5_rain"), q5Rain],
  [N("q5.q5_all"), q5All],
  [N("open_response.open"), openForest],
], "sk109d2");
