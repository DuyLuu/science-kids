// SK-095 bài 9 Cây thích nghi với nơi khó (09-cay-thich-nghi-voi-noi-kho.md): bộ "xương rồng sau mưa", hình câu q4
// (4:3) và bốn thẻ xếp thứ tự (768×1024): gầy dưới nắng → mưa rơi → nước sát rễ nông → thân mập căng.
// Bốn thẻ cùng một cây, cùng đồi cát, cùng dải lát cắt dưới cát có rễ nông toả rộng (chỉ thẻ "nước sát rễ" có chấm nước).
import { K, C, T, doc, g, P, circ, ell, rect, r2, rng, tornBand, sunSky, cloud, saguaro, drop, rainStreaks, cracks, limb } from "./kit69.mjs";

const L = "cay-thich-nghi-voi-noi-kho";
const Q43 = [1024, 768], CARD = [768, 1024];

/** Đồi cát xa + mặt cát; trả về chuỗi SVG. G = mặt cát ở chân cây. */
function dunes(W, H, G, seed = 91) {
  let s = "";
  s += g(P(`M-20 ${r2(G - 40)} Q${r2(W * 0.22)} ${r2(G - 120)} ${r2(W * 0.48)} ${r2(G - 52)} Q${r2(W * 0.74)} ${r2(G - 10)} ${r2(W + 20)} ${r2(G - 90)} L${r2(W + 20)} ${r2(H + 20)} L-20 ${r2(H + 20)} Z`, K.sandDeep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, G - 12, H + 20, 4, seed, 100), K.sand));
  s += g(P(tornBand(-20, W + 20, G + 24, H + 20, 3, seed + 1, 120), K.sandLight), "paperFlat");
  return s;
}

/** Lát cắt dưới cát từ y = cutY tới đáy, rễ nông toả rộng ngay dưới mặt cát quanh gốc x. */
function sandCut(W, H, x, cutY, { water = false, seed = 93 } = {}) {
  let s = g(P(tornBand(-20, W + 20, cutY, H + 20, 3, seed, 90), K.sandCut));
  s += g(P(tornBand(-20, W + 20, cutY + (H - cutY) * 0.55, H + 20, 4, seed + 1, 110), K.sandCutDeep), "paperFlat");
  const rand = rng(seed + 2);
  let grit = "";
  for (let i = 0; i < 30; i++) grit += ell(rand() * W, cutY + 20 + rand() * (H - cutY - 30), 4 + rand() * 6, 3 + rand() * 3, K.crack, ' opacity="0.5"');
  s += g(grit, "paperCut");
  // rễ nông: các nhánh gần như nằm ngang, toả hai bên, vài rễ con chúc xuống ngắn
  let roots = "";
  const y0 = cutY + 6;
  const tips = [];
  for (const side of [-1, 1]) {
    for (const [len, dy, w] of [[W * 0.46, 34, 15], [W * 0.34, 70, 12], [W * 0.24, 104, 10]]) {
      const ex = x + side * len, ey = y0 + dy + rand() * 12;
      roots += limb([[x, y0], [x + side * len * 0.35, y0 + dy * 0.6], [x + side * len * 0.7, ey - 6], [ex, ey]], w, 4, K.root);
      for (let k = 1; k <= 3; k++) {
        const t = k / 4, bx = x + side * len * t, by = y0 + dy * (0.5 + t * 0.4);
        roots += limb([[bx, by], [bx + side * 8, by + 26 + rand() * 14]], 5, 2, K.root);
        tips.push([bx + side * 14, by + 14]);
      }
      tips.push([ex - side * 10, ey + 14]);
    }
  }
  roots += limb([[x, y0 - 10], [x + 4, y0 + 60]], 22, 10, K.root); // gốc rễ cái ngắn
  s += g(roots, "paperFlat");
  if (water) {
    let d = "";
    tips.forEach(([tx, ty], i) => {
      d += drop(tx, ty, 11);
      if (i % 2 === 0) d += drop(tx + 22, ty - 4, 8);
    });
    s += g(d, "paperFlat");
  }
  return s;
}

function sunHot(W, H, r = 58) {
  return sunSky(W * 0.78, H * 0.13, r, { rays: 14, rayLen: 0.55 });
}

/** Thẻ dọc. stage: "thin" | "rain" | "roots" | "fat". */
function card(stage) {
  const [W, H] = CARD;
  const G = H * 0.6, cutY = H * 0.68, cx = W * 0.5;
  const sky = stage === "thin" ? K.skyHot : stage === "rain" ? K.skyGrey : K.sky;
  let s = rect(0, 0, W, H, sky);
  if (stage === "thin") s += sunHot(W, H, 64);
  if (stage === "roots") s += sunSky(W * 0.8, H * 0.13, 46, { rays: 12 }) + cloud(W * 0.24, H * 0.14, 60, { fill: K.cloudGrey, shade: K.cloudGreyDeep });
  if (stage === "fat") s += sunSky(W * 0.8, H * 0.13, 46, { rays: 12 }) + cloud(W * 0.24, H * 0.15, 50);
  if (stage === "rain") {
    s += cloud(W * 0.3, H * 0.1, 120, { fill: K.cloudGrey, shade: K.cloudGreyDeep }) + cloud(W * 0.78, H * 0.12, 110, { fill: K.cloudGrey, shade: K.cloudGreyDeep });
  }
  s += dunes(W, H, G);
  if (stage === "thin") s += cracks(W * 0.04, W * 0.96, G + 10, cutY - 14, 12, 94);
  s += sandCut(W, H, cx, cutY, { water: stage === "roots" });
  // mặt cát đè lên gốc rễ cái cho liền
  s += saguaro(cx, cutY + 2, H * 0.5, { fat: stage === "fat" ? 1 : 0, waterDots: stage === "fat", seed: 95 });
  if (stage === "rain") s += rainStreaks(0, W, H * 0.18, G + 40, 46, 96);
  return s;
}

function question() {
  const [W, H] = Q43;
  const G = H * 0.76;
  let s = rect(0, 0, W, H, K.sky);
  s += sunSky(W * 0.84, H * 0.16, 50, { rays: 14, rayLen: 0.5 });
  s += cloud(W * 0.14, G - 120, 40, { fill: K.cloudGrey, shade: K.cloudGreyDeep }); // mây xám nhỏ ở chân trời
  s += dunes(W, H, G, 97);
  s += saguaro(W * 0.5, G + 8, H * 0.62, { fat: 0.35, seed: 98 });
  return s;
}

export const jobs = [
  [`${L}.q4`, Q43, () => doc(Q43, question(), { seed: 90 })],
  [`${L}.q4.q4_thin`, CARD, () => doc(CARD, card("thin"), { seed: 91 })],
  [`${L}.q4.q4_rain`, CARD, () => doc(CARD, card("rain"), { seed: 91 })],
  [`${L}.q4.q4_roots`, CARD, () => doc(CARD, card("roots"), { seed: 91 })],
  [`${L}.q4.q4_fat`, CARD, () => doc(CARD, card("fat"), { seed: 91 })],
];
