// SK-110 (designer 2, 05/12): hình giấy cắt bài 5 "Năng lượng từ ánh nắng"
// (content/scientist/trai-dat-dang-nong-len/05-nang-luong-tu-anh-nang.md, brief "[hình vẽ]"; mảnh chung ở kit58.mjs).
// Không người, không tay, không chữ, không mũi tên; không cảnh bắt mồi cận (chim ngậm nhẹ sâu ở xa; dơi bay về phía bướm đêm ở xa).
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai5.mjs [--repo] [lọc]
import {
  R32, SQ, P45, Q43, T, K, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, card, tf, G, qpts, ribbon, roundLeaf,
  stem, trunk, canopyBlob, waterDrop, rain, grassClump, flower5, caterpillar, butterfly, songbird, rabbitA, batHang, batFly,
  mushroom, goat, log, stone, sapling, panels, storyCard, think, opt, full, band, pp, sun, sunPlain, beam, cloudW, cloudG,
  grassBlades, sugarDots, mangoTree, banana, coalLump, greyPebble, ironNail, croc, hopRabbit, fullMoon, run,
} from "./kit58.mjs";

const L5 = "nang-luong-tu-anh-nang";

// ---------------------------------------------------------------------------
// Mảnh riêng
/** Cây non: thân mảnh, tán nhiều lá tròn (cả cây, không phải một lá). */
function youngPlant(x, gy, h, { seed = 4, fruit = false, sugar = false } = {}) {
  let s = stem([[x, gy + 6], [x - h * 0.02, gy - h * 0.5], [x + h * 0.01, gy - h * 0.86]], h * 0.06, h * 0.03, K.bark.face);
  const rand = rng(seed);
  const leaves = [[-0.32, 0.5, -150], [0.3, 0.46, -30], [-0.36, 0.7, -160], [0.34, 0.66, -20], [-0.2, 0.88, -120], [0.18, 0.9, -60], [0, 0.98, -90], [-0.1, 0.34, -170], [0.12, 0.3, -10]];
  for (const [kx, ky, deg] of leaves) {
    const bx = x + h * kx * 0.12, by = gy - h * ky * 0.95;
    s += roundLeaf(bx, by, h * (0.26 + rand() * 0.05), h * 0.14, deg + (rand() - 0.5) * 10, rand() > 0.5 ? G.leaf : G.leafPale, { f: "paperE" });
  }
  if (sugar) s += sugarDots([[x - 2, gy - h * 0.18], [x + 3, gy - h * 0.3], [x - 3, gy - h * 0.42]], h * 0.018);
  if (fruit) {
    const fx = x + h * 0.3, fy = gy - h * 0.56;
    s += gD(rect(fx - 2, fy - h * 0.08, 4, h * 0.06, K.bark.deep), "paperCut");
    s += gD(cD(fx + 2, fy + 3, h * 0.06, "#B9662A"), "paperE") + gD(cD(fx, fy, h * 0.056, "#E0873A") + cD(fx - h * 0.02, fy - h * 0.02, h * 0.016, "#F0A862"), "paperCut");
    if (sugar) s += sugarDots([[fx - h * 0.018, fy + h * 0.01], [fx + h * 0.02, fy], [fx, fy + h * 0.025]], h * 0.011);
  }
  return s;
}
/** Bọt khí tròn trong suốt nhỏ (không khí quanh lá). */
const airBubbles = (pts, r) => gD(pts.map(([x, y, k = 1]) => cD(x, y, r * k, "#FFFFFF", ' opacity="0.55"') + cD(x - r * k * 0.3, y - r * k * 0.3, r * k * 0.3, "#FFFFFF", ' opacity="0.8"')).join(""), "paperCut");
/** Giọt nước xanh nhỏ ở rễ. */
const waterDots = (pts, r) => pts.map(([x, y]) => waterDrop(x, y, r)).join("");

/** Nền đồng cỏ xanh nhạt cho các thẻ thỏ. */
function meadowBg(x, y, w, h, { gy = 0.66, sky = "#D6E6E6" } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, sky);
  s += band(x - 20, x + w + 20, y + h * gy, y + h + 20, K.meadow, 4, 8);
  return s;
}
/** Con sâu xanh trên một chiếc lá to nằm ngang. */
function caterLeaf(x, y, w) {
  let s = stem([[x - w * 0.55, y + w * 0.1], [x - w * 0.4, y + w * 0.04]], w * 0.03, w * 0.025, "#5E8A3E");
  s += roundLeaf(x - w * 0.42, y + w * 0.04, w * 0.9, w * 0.42, -6, G.leaf);
  s += caterpillar(x - w * 0.12, y - w * 0.06, w * 0.4);
  return s;
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p2 `sunPlant`: cây non trên dải đất, nắng xiên, nước ở rễ, bọt khí quanh lá, hạt đường trong thân và quả. */
function p2() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#E9E4D2");
  s += sun(W * 0.1, H * 0.12, 54);
  for (const [tx, ty] of [[0.42, 0.34], [0.52, 0.28], [0.58, 0.44]]) s += beam([W * 0.16, H * 0.18], [W * tx, H * ty], 22, 0.7);
  s += band(-20, W + 20, H * 0.8, H + 20, K.soil, 5, 6);
  s += waterDots([[W * 0.44, H * 0.9], [W * 0.52, H * 0.93], [W * 0.58, H * 0.88], [W * 0.48, H * 0.97]], 9);
  s += youngPlant(W * 0.52, H * 0.81, H * 0.72, { seed: 6, fruit: true, sugar: true });
  s += airBubbles([[W * 0.34, H * 0.3], [W * 0.7, H * 0.26], [W * 0.74, H * 0.5, 0.8], [W * 0.3, H * 0.52, 0.8], [W * 0.66, H * 0.12, 0.7]], 16);
  return card(W, H, s);
}
/** read_p3 `energyChain`: ba khung rời — cây dưới nắng · sâu gặm mép lá · chim nhỏ bay ngậm sâu. */
function p3() {
  return panels(R32.W, R32.H, [
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2");
      s += sunPlain(x + w * 0.22, y + h * 0.16, w * 0.12);
      s += beam([x + w * 0.28, y + h * 0.24], [x + w * 0.56, y + h * 0.5], 14, 0.7);
      s += band(x - 10, x + w + 10, y + h * 0.82, y + h + 10, K.soil, 3, 4);
      return s + youngPlant(x + w * 0.6, y + h * 0.83, h * 0.6, { seed: 3 });
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2");
      s += roundLeaf(x - w * 0.05, y + h * 0.56, w * 1.05, h * 0.38, -12, G.leaf);
      // mép lá bị gặm: vài vết khuyết tròn màu nền
      s += gD(cD(x + w * 0.62, y + h * 0.38, w * 0.06, "#DCE8E2") + cD(x + w * 0.72, y + h * 0.36, w * 0.05, "#DCE8E2"), "paperCut");
      return s + caterpillar(x + w * 0.24, y + h * 0.44, w * 0.46);
    },
    (x, y, w, h) => {
      let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2");
      s += cloudW(x + w * 0.3, y + h * 0.2, w * 0.4, 4);
      s += songbird(x + w * 0.5, y + h * 0.55, w / 230, { pose: "fly", dir: 1 });
      // sâu nhỏ ngậm nhẹ ở mỏ (không máu)
      s += caterpillar(x + w * 0.66, y + h * 0.53, w * 0.16);
      return s;
    },
  ]);
}
/** Ba lựa chọn Dừng lại nghĩ: cùng khung tròn, cùng con sâu, cùng chiếc lá. */
function thinkBase(x, y, w, h) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#E4EBDF");
  return s + caterLeaf(x + w * 0.52, y + h * 0.56, w * 0.62);
}
const thinkSoil = () => think((x, y, w, h) => thinkBase(x, y, w, h) + band(x - 10, x + w + 10, y + h * 0.78, y + h + 10, K.soilDark, 3, 5, "paperE") + caterLeaf(x + w * 0.52, y + h * 0.56, w * 0.62));
const thinkSun = () => think((x, y, w, h) => thinkBase(x, y, w, h) + sun(x + w * 0.72, y + h * 0.2, w * 0.1) + beam([x + w * 0.66, y + h * 0.26], [x + w * 0.5, y + h * 0.5], 10, 0.7) + beam([x + w * 0.72, y + h * 0.3], [x + w * 0.66, y + h * 0.5], 10, 0.7) + caterLeaf(x + w * 0.52, y + h * 0.56, w * 0.62));
const thinkRain = () => think((x, y, w, h) => thinkBase(x, y, w, h) + cloudG(x + w * 0.5, y + h * 0.2, w * 0.5, 4) + rain(x + w * 0.3, x + w * 0.72, y + h * 0.3, y + h * 0.5, { n: 9, len: 22, w: 4, seed: 4 }) + caterLeaf(x + w * 0.52, y + h * 0.56, w * 0.62));

// ---------------------------------------------------------------------------
// Chơi `rabbitCards`: năm thẻ cùng nền đồng cỏ, cùng khung
const rCard = (inner) => storyCard((x, y, w, h) => meadowBg(x, y, w, h) + inner(x, y, w, h));
const cardSun = () => rCard((x, y, w, h) => {
  let s = sun(x + w * 0.5, y + h * 0.24, w * 0.12);
  for (const tx of [0.22, 0.42, 0.62, 0.82]) s += beam([x + w * 0.5, y + h * 0.32], [x + w * tx, y + h * 0.7], 14, 0.65);
  return s;
});
const cardAbsorb = () => rCard((x, y, w, h) => {
  let s = "";
  for (const tx of [0.3, 0.52, 0.72]) s += beam([x + w * 0.5, y - 10], [x + w * tx, y + h * 0.42], 18, 0.75);
  return s + grassBlades(x + w * 0.14, x + w * 0.86, y + h * 0.9, h * 0.6, { n: 7, seed: 5, bright: true });
});
const cardSugar = () => rCard((x, y, w, h) => grassBlades(x + w * 0.1, x + w * 0.9, y + h * 0.95, h * 0.8, { n: 5, seed: 8, sugar: true }));
const cardEat = () => rCard((x, y, w, h) => grassBlades(x + w * 0.56, x + w * 0.86, y + h * 0.82, h * 0.26, { n: 5, seed: 3 }) + rabbitA(x + w * 0.42, y + h * 0.8, w / 520, { dir: 1, look: "down" }));
const cardHop = () => rCard((x, y, w, h) => hopRabbit(x + w * 0.6, y + h * 0.7, w / 640, { ghosts: 2 }));

// ---------------------------------------------------------------------------
// Quiz
/** q2 (ẩn): khoảnh vườn có cỏ, gốc cây, vài khóm lá dưới nắng nhẹ. */
const q2 = () => full(Q43, (x, y, w, h) => {
  let s = rect(-5, -5, w + 10, h + 10, "#DCE6DE");
  s += sunPlain(w * 0.85, h * 0.15, 46);
  s += band(-20, w + 20, h * 0.62, h + 20, K.meadow, 4, 8);
  s += gD(rect(w * 0.18, h * 0.5, w * 0.1, h * 0.18, K.bark.deep, ' rx="8"'), "paperE") + gD(ell(w * 0.23, h * 0.5, w * 0.05, h * 0.03, "#C9A77A"), "paperCut");
  s += grassClump(w * 0.5, h * 0.7, h * 0.16) + grassClump(w * 0.8, h * 0.78, h * 0.14);
  s += roundLeaf(w * 0.6, h * 0.68, h * 0.2, h * 0.1, -140, G.leaf) + roundLeaf(w * 0.6, h * 0.68, h * 0.2, h * 0.1, -40, G.leafPale) + roundLeaf(w * 0.6, h * 0.68, h * 0.22, h * 0.1, -90, G.leaf);
  s += roundLeaf(w * 0.36, h * 0.84, h * 0.16, h * 0.08, -150, G.leafPale) + roundLeaf(w * 0.36, h * 0.84, h * 0.16, h * 0.08, -30, G.leaf);
  return s;
});
const q2Mango = () => opt((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2") + band(x - 10, x + w + 10, y + h * 0.86, y + h + 10, K.meadow, 3, 4) + mangoTree(x + w * 0.5, y + h * 0.88, h * 0.82, { fruit: 7, seed: 5 }));
const q2Mushroom = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D5DDCB") + band(x - 10, x + w + 10, y + h * 0.72, y + h + 10, K.soil, 3, 4);
  s += log(x + w * 0.08, x + w * 0.92, y + h * 0.68, h * 0.09, { moss: true, rotten: true });
  return s + mushroom(x + w * 0.38, y + h * 0.6, h * 0.26) + mushroom(x + w * 0.6, y + h * 0.61, h * 0.2, { lean: 8 });
});
const q2Goat = () => opt((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2") + band(x - 10, x + w + 10, y + h * 0.68, y + h + 10, K.meadow, 3, 4) + goat(x + w * 0.56, y + h * 0.72, w / 430, { col: { face: "#F2EDE2", deep: "#D6CEBE", light: "#FFFFFF" } }));
const q2Butterfly = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8E2");
  s += stem([[x + w * 0.5, y + h + 10], [x + w * 0.52, y + h * 0.62]], w * 0.03, w * 0.025, "#5E8A3E") + roundLeaf(x + w * 0.51, y + h * 0.8, w * 0.22, w * 0.1, -30, G.leaf);
  s += flower5(x + w * 0.52, y + h * 0.6, w * 0.13, { c: { face: "#E9A6B4", deep: "#C9808E", light: "#F4C6D0" }, centre: "#E2A52A" });
  return s + butterfly(x + w * 0.52, y + h * 0.44, w / 330);
});
/** q3 (ẩn): bờ sông cát buổi sáng, Mặt Trời thấp, vài tảng đá phẳng. */
function riverBank(x, y, w, h, { sunUp = true, night = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, night ? K.night : "#EFDDB8");
  if (sunUp && !night) s += sunPlain(x + w * 0.82, y + h * 0.3, w * 0.06);
  if (night) s += fullMoon(x + w * 0.8, y + h * 0.18, w * 0.06);
  s += band(x - 20, x + w + 20, y + h * 0.36, y + h * 0.6, night ? K.seaDeep : K.lake, 3, 4);
  s += band(x - 20, x + w + 20, y + h * 0.56, y + h + 20, night ? { face: "#8A7E62", deep: "#6E6450", light: "#A09478" } : K.sand, 5, 6);
  return s;
}
const q3 = () => full(Q43, (x, y, w, h) => riverBank(x, y, w, h) + stone(w * 0.3, h * 0.78, w * 0.18, h * 0.07, { col: "#D2C6B0", deep: "#B2A690", light: "#E6DCC8" }) + stone(w * 0.66, h * 0.86, w * 0.14, h * 0.06, { col: "#D2C6B0", deep: "#B2A690", light: "#E6DCC8" }));
/** Bốn thẻ `crocVerbs`: cùng khung vuông, cùng con cá sấu, cùng bờ cát. */
const crocBank = (inner, o) => storyCard((x, y, w, h) => riverBank(x, y, w, h, o) + inner(x, y, w, h));
const q3Bask = () => crocBank((x, y, w, h) => beam([x + w * 0.86, y + h * 0.28], [x + w * 0.52, y + h * 0.66], 26, 0.7) + croc(x + w * 0.46, y + h * 0.8, w / 740, { mouth: 0.8 }));
const q3Hide = () => crocBank((x, y, w, h) => {
  let s = gD(ell(x + w * 0.38, y + h * 0.8, w * 0.42, h * 0.08, "#5E5440", ' opacity="0.55"'), "paperCut");
  s += croc(x + w * 0.46, y + h * 0.82, w / 740);
  s += canopyBlob(x + w * 0.18, y + h * 0.64, w * 0.34, h * 0.2, G.leafDark, { seed: 4 }) + canopyBlob(x + w * 0.04, y + h * 0.76, w * 0.24, h * 0.14, G.leafShade, { seed: 6 });
  return s;
}, { sunUp: true });
const q3Dig = () => crocBank((x, y, w, h) => {
  const cx = x + w * 0.5, cy = y + h * 0.78;
  let s = gD(ell(cx, cy, w * 0.3, h * 0.1, "#6E5E48"), "paperE") + gD(ell(cx, cy - 2, w * 0.25, h * 0.07, "#3A3026"), "paperCut");
  // chóp mõm nhô khỏi mép hố: mảnh mõm thuôn, hai lỗ mũi, hai u mắt phía sau
  const c = K.croc;
  const sn = `M${r2(cx - w * 0.16)} ${r2(cy)} C${r2(cx - w * 0.12)} ${r2(cy - h * 0.07)} ${r2(cx + w * 0.08)} ${r2(cy - h * 0.09)} ${r2(cx + w * 0.17)} ${r2(cy - h * 0.05)} C${r2(cx + w * 0.2)} ${r2(cy - h * 0.035)} ${r2(cx + w * 0.2)} ${r2(cy - h * 0.01)} ${r2(cx + w * 0.16)} ${r2(cy)} Z`;
  s += pp(sn, c, "paperE");
  s += gD(cD(cx + w * 0.155, cy - h * 0.045, w * 0.008, c.deep) + cD(cx + w * 0.135, cy - h * 0.05, w * 0.008, c.deep), "paperCut");
  s += gD(ell(cx - w * 0.1, cy - h * 0.055, w * 0.03, h * 0.022, c.face) + ell(cx - w * 0.04, cy - h * 0.065, w * 0.03, h * 0.022, c.face), "paperFlat");
  s += gD(cD(cx - w * 0.098, cy - h * 0.06, w * 0.009, "#E8C33A") + cD(cx - w * 0.038, cy - h * 0.07, w * 0.009, "#E8C33A"), "paperCut");
  s += gD(pD(`M${r2(cx - w * 0.3)} ${r2(cy)} C${r2(cx - w * 0.2)} ${r2(cy + h * 0.1)} ${r2(cx + w * 0.2)} ${r2(cy + h * 0.1)} ${r2(cx + w * 0.3)} ${r2(cy)} C${r2(cx + w * 0.22)} ${r2(cy + h * 0.05)} ${r2(cx - w * 0.22)} ${r2(cy + h * 0.05)} ${r2(cx - w * 0.3)} ${r2(cy)} Z`, "#5E4E3A"), "paperFlat");
  return s;
});
const q3Sleep = () => crocBank((x, y, w, h) => {
  let s = croc(x + w * 0.46, y + h * 0.66, w / 740, { eyes: "closed" });
  s += gD(rect(x - 10, y + h * 0.6, w + 20, h * 0.5, K.seaDeep.face, ' opacity="0.72"'), "paperCut");
  s += gD(rect(x - 10, y + h * 0.6, w + 20, 6, "#7FA2BE", ' opacity="0.8"'), "paperCut");
  return s;
}, { night: true });
/** q4 (ẩn): khay gỗ trống trên bàn, nắng nhẹ xiên. */
const q4 = () => full(Q43, (x, y, w, h) => {
  let s = rect(-5, -5, w + 10, h + 10, "#EDE3CC");
  s += band(-20, w + 20, h * 0.58, h + 20, { face: "#C9A77A", deep: "#A88658", light: "#DDC29C" }, 3, 2);
  s += gD(pD(poly([[w * 0.2, h * 0.64], [w * 0.8, h * 0.64], [w * 0.88, h * 0.9], [w * 0.12, h * 0.9]]), "#8A6A48", ' transform="translate(4 6)"') + pD(poly([[w * 0.2, h * 0.64], [w * 0.8, h * 0.64], [w * 0.88, h * 0.9], [w * 0.12, h * 0.9]]), "#D9B98A"), "paperE");
  s += gD(pD(poly([[w * 0.24, h * 0.67], [w * 0.76, h * 0.67], [w * 0.82, h * 0.87], [w * 0.18, h * 0.87]]), "#E8D0A8"), "paperCut");
  s += gD(pD(poly([[0, 0], [w * 0.3, 0], [w * 0.7, h * 0.88], [w * 0.4, h * 0.88]]), "#FFF4D6", ' opacity="0.35"'), "paperCut");
  return s;
});
const sCircle = (inner) => opt((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#EDE3CC") + gD(ell(x + w * 0.5, y + h * 0.66, w * 0.34, h * 0.05, "#D2C3A2", ' opacity="0.8"'), "paperCut") + inner(x, y, w, h));
const q4Banana = () => sCircle((x, y, w, h) => banana(x + w * 0.5, y + h * 0.54, w / 470));
const q4Coal = () => sCircle((x, y, w, h) => coalLump(x + w * 0.5, y + h * 0.52, w * 0.24, { seed: 5 }));
const q4Pebble = () => sCircle((x, y, w, h) => greyPebble(x + w * 0.5, y + h * 0.54, w * 0.22));
/** vocab.run_out (SK-110 lượt 9): cùng cục than `q4_coal` trên mặt kem, khung 4:3 riêng cho thẻ từ (q4_coal là 4:5). */
const runOut = () => full(Q43, (x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#EDE3CC") + gD(ell(x + w * 0.5, y + h * 0.72, w * 0.26, h * 0.05, "#D2C3A2", ' opacity="0.8"'), "paperCut") + coalLump(x + w * 0.5, y + h * 0.54, h * 0.24, { seed: 5 }));
const q4Nail = () => sCircle((x, y, w, h) => ironNail(x + w * 0.5, y + h * 0.54, w * 0.76));

/** Hang dơi: vòm đá chàm, cửa hang sáng nhẹ. */
function caveBg(x, y, w, h, { mouth = 0.3, dusk = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.caveDeep);
  if (mouth > 0) { const mx = x + w * 0.8, mw = w * mouth * 0.6, mt = y + h * (0.9 - mouth * 1.6); s += gD(pD(`M${r2(mx - mw)} ${r2(y + h * 0.92)} C${r2(mx - mw)} ${r2(mt + h * 0.08)} ${r2(mx - mw * 0.4)} ${r2(mt)} ${r2(mx)} ${r2(mt)} C${r2(mx + mw * 0.5)} ${r2(mt)} ${r2(mx + mw)} ${r2(mt + h * 0.1)} ${r2(mx + mw)} ${r2(y + h * 0.92)} Z`, dusk ? "#D9A07A" : "#7E8A98"), "paperFlat"); }
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.1, y - 20, 14, 5, 40), K.caveRock.deep), "paperE");
  s += gD(pD(`M${r2(x - 10)} ${r2(y - 10)} L${r2(x + w + 10)} ${r2(y - 10)} L${r2(x + w + 10)} ${r2(y + h * 0.16)} C${r2(x + w * 0.6)} ${r2(y + h * 0.26)} ${r2(x + w * 0.3)} ${r2(y + h * 0.22)} ${r2(x - 10)} ${r2(y + h * 0.14)} Z`, K.caveRock.face), "paperE");
  s += band(x - 20, x + w + 20, y + h * 0.88, y + h + 20, K.caveRock, 6, 6);
  return s;
}
const q5 = () => full(Q43, (x, y, w, h) => {
  let s = caveBg(x, y, w, h, { mouth: 0.22 });
  for (const [kx, k] of [[0.18, 1], [0.3, 0.9], [0.42, 1.05], [0.56, 0.85]]) s += batHang(w * kx, h * 0.18, w / 2000 * k);
  return s;
});
const q5Insects = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C9A88E");
  s += gD(ell(x + w * 0.5, y + h * 0.1, w * 0.7, h * 0.18, "#E8C9A6"), "paperFlat");
  s += gD(pD(`M${r2(x - 10)} ${r2(y + h + 10)} L${r2(x - 10)} ${r2(y + h * 0.1)} C${r2(x + w * 0.2)} ${r2(y + h * 0.2)} ${r2(x + w * 0.3)} ${r2(y + h * 0.6)} ${r2(x + w * 0.28)} ${r2(y + h + 10)} Z`, K.caveRock.face), "paperE");
  s += canopyBlob(x + w * 0.78, y + h * 0.82, w * 0.26, h * 0.14, G.leafShade, { seed: 4 });
  s += batFly(x + w * 0.46, y + h * 0.42, w / 900);
  let m = "";
  for (const [kx, ky] of [[0.74, 0.5], [0.84, 0.58], [0.7, 0.62]]) m += ell(x + w * kx - 13, y + h * ky, 14, 10, "#E6E0D2") + ell(x + w * kx + 13, y + h * ky, 14, 10, "#E6E0D2") + ell(x + w * kx, y + h * ky, 5, 12, "#8A8478");
  return s + gD(m, "paperFlat");
});
const q5Rock = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.caveDeep);
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.36, y - 20, 18, 4, 50), K.rock.deep), "paperE") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.3, y - 20, 14, 5, 50), K.rock.face), "paperCut");
  return s + batHang(x + w * 0.5, y + h * 0.3, w / 900);
});
const q5Dark = () => opt((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, K.nightDeep) + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.2, y - 20, 12, 7, 50), "#1E2A40"), "paperFlat") + batHang(x + w * 0.5, y + h * 0.18, w / 900));
const q5None = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.caveDeep);
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.22, y - 20, 12, 9, 50), K.caveRock.face), "paperE");
  return s + batHang(x + w * 0.32, y + h * 0.2, w / 1250) + batHang(x + w * 0.5, y + h * 0.21, w / 1150) + batHang(x + w * 0.68, y + h * 0.2, w / 1250);
});

const N = (k) => `${L5}.${k}`;
await run([
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p3"), p3],
  [N("learn.read.read_think_soil"), thinkSoil],
  [N("learn.read.read_think_sun"), thinkSun],
  [N("learn.read.read_think_rain"), thinkRain],
  [N("arrange.arrange_sun"), cardSun],
  [N("arrange.arrange_absorb"), cardAbsorb],
  [N("arrange.arrange_sugar"), cardSugar],
  [N("arrange.arrange_eat"), cardEat],
  [N("arrange.arrange_hop"), cardHop],
  [N("q2"), q2],
  [N("q2.q2_mango"), q2Mango],
  [N("q2.q2_mushroom"), q2Mushroom],
  [N("q2.q2_goat"), q2Goat],
  [N("q2.q2_butterfly"), q2Butterfly],
  [N("q3"), q3],
  [N("q3.q3_bask"), q3Bask],
  [N("q3.q3_hide"), q3Hide],
  [N("q3.q3_dig"), q3Dig],
  [N("q3.q3_sleep"), q3Sleep],
  [N("q4"), q4],
  [N("q4.q4_banana"), q4Banana],
  [N("q4.q4_coal"), q4Coal],
  [N("q4.q4_pebble"), q4Pebble],
  [N("q4.q4_nail"), q4Nail],
  [N("vocab.run_out"), runOut],
  [N("q5"), q5],
  [N("q5.q5_insects"), q5Insects],
  [N("q5.q5_rock"), q5Rock],
  [N("q5.q5_dark"), q5Dark],
  [N("q5.q5_none"), q5None],
], "sk110d2");
