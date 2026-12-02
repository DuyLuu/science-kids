// SK-095 (designer 02/12, lượt 6): hình giấy cắt bài 1 "Rễ hút nước" (content/discoverer/cay-song-the-nao/01-re-hut-nuoc.md).
// Sáu hình: ô Học explore_hairs (lát cắt đất phóng to, rễ có lông hút, chấm nước sát lông hút); hình câu q4 và bốn thẻ q4
// cùng một lát cắt, chỉ khác nhóm chấm nước gỉ đồng ở đâu (mặt đất lúc mưa; giữa hạt đất; sát lông hút; trong rễ).
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/bai1.mjs [--repo] [lọc]
import { SQ, CARD, Q43, K, T, C, docLight, g, P, rect, circ, ell, r2, rng, mix, leafShape, taperRibbon, soilSection, seedling, waterDots, rainStreaks, cloud, sunSky, run } from "./kit15.mjs";

const L = "re-hut-nuoc";

/**
 * Lát cắt đất có một cây con. state: null (trời quang, chưa nước) | "rain" | "soil" | "hairs" | "root".
 */
function rootScene(W, H, { G, cx, s, rootLen, state = null, grainR = 15, hairN = 80, hairLen = 44, stemH = 150, seed = 11 }) {
  const sd = seedling(cx, G, s, { rootLen, hairN, hairLen, stemH, rootW: 44, hairZone: [0.5, 0.97], rootOpacity: state === "root" ? 0.82 : 1, seed: 5 });
  const c = sd.curve;
  const rootX = (y) => { let best = c[0]; for (const p of c) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return best[0]; };
  const y1 = c[c.length - 1][1];
  const avoid = (x, y) => y < y1 + 30 && Math.abs(x - rootX(y)) < (y > G + (y1 - G) * 0.5 ? 70 : 42) * s;
  let b = soilSection(W, H, G, { seed, grainR: grainR * s, avoid });
  if (state === "rain") {
    b += cloud({ cx: cx - 175 * s, cy: G * 0.42, w: 300 * s, color: "#C9CCCB", deep: "#AEB3B4", seed: 4 });
    b += rainStreaks({ x0: cx - 250 * s, x1: cx + 250 * s, y0: G * 0.5, y1: G - 18, n: 16, len: 44 * s, w: 6 * s, seed: 8 });
  } else {
    b += sunSky(W - 120 * s, 110 * s, 46 * s, { rays: 12 });
  }
  b += sd.root + sd.hairs + sd.above;
  const pick = (t) => c[Math.floor(t * (c.length - 1))];
  let dots = [];
  if (state === "rain") dots = [[cx - 230 * s, G - 10], [cx - 150 * s, G - 6], [cx + 120 * s, G - 8], [cx + 210 * s, G - 6], [cx - 80 * s, G - 9]];
  if (state === "soil") dots = [[cx - 190 * s, G + 60 * s], [cx - 120 * s, G + 120 * s], [cx - 230 * s, G + 150 * s], [cx + 150 * s, G + 70 * s], [cx + 220 * s, G + 140 * s], [cx + 110 * s, G + 165 * s]];
  if (state === "hairs") for (const [t, side] of [[0.6, -1], [0.66, 1], [0.74, -1], [0.8, 1], [0.87, -1], [0.92, 1]]) { const p = pick(t); dots.push([p[0] + side * 62 * s, p[1]]); }
  if (state === "root") for (const t of [0.3, 0.46, 0.62, 0.76]) { const p = pick(t); dots.push([p[0] - 2 * s, p[1]]); }
  if (dots.length) b += waterDots(dots, (state === "root" ? 12 : 16) * s, { halo: state !== "root" });
  return b;
}

const card = (state) => () => docLight(CARD.W, CARD.H, rootScene(CARD.W, CARD.H, { G: 340, cx: 384, s: 1, rootLen: 560, state }));

// Ô Học: lát cắt phóng to, cây con ở mép trên, rễ dài, lông hút dày, chấm nước sát lông hút và giữa hạt đất.
function exploreHairs() {
  const W = SQ.W, H = SQ.H, G = 190, cx = 512, s = 1.25;
  const sd = seedling(cx, G, s, { rootLen: 640, hairN: 150, hairLen: 50, stemH: 100, rootW: 32, hairZone: [0.45, 0.97], seed: 5 });
  const c = sd.curve;
  const rootX = (y) => { let best = c[0]; for (const p of c) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return best[0]; };
  const avoid = (x, y) => y < c[c.length - 1][1] + 40 && Math.abs(x - rootX(y)) < (y > G + 250 ? 100 : 50);
  let b = soilSection(W, H, G, { seed: 21, grainR: 24, avoid });
  b += sd.root + sd.hairs + sd.above;
  const pick = (t) => c[Math.floor(t * (c.length - 1))];
  const dots = [];
  for (const [t, side] of [[0.5, -1], [0.58, 1], [0.66, -1], [0.72, 1], [0.8, -1], [0.86, 1], [0.93, -1]]) { const p = pick(t); dots.push([p[0] + side * 92, p[1] + 6]); }
  dots.push([cx - 300, G + 420], [cx + 300, G + 330], [cx - 250, G + 640], [cx + 270, G + 690]);
  b += waterDots(dots, 17, { halo: true });
  return docLight(W, H, b);
}

// Câu q2 (thẻ từ, 1:1): ba thẻ cùng nét giấy cắt trên nền đất sẫm (không có ảnh lông hút thật hợp giấy phép,
// brief cho phương án thay "cả ba thẻ giấy cắt"): rễ con phủ lông hút; vài cánh hoa; vài hạt đậu.
const BG = K.soilDeep;
function hairsCard() {
  const W = SQ.W, H = SQ.H;
  const sd = seedling(W / 2 + 20, -40, 1.5, { rootLen: 700, hairN: 170, hairLen: 46, rootW: 30, hairZone: [0.3, 0.97], stemH: 10, seed: 9 });
  return docLight(W, H, rect(0, 0, W, H, BG) + sd.root + sd.hairs, { bg: BG });
}
function petalsCard() {
  const W = SQ.W, H = SQ.H;
  let b = rect(0, 0, W, H, BG);
  const rand = rng(31);
  for (const [x, y, deg] of [[220, 260, 25], [600, 190, 120], [810, 470, 170], [200, 640, -15], [560, 820, -70]]) {
    b += g(P(leafShape(x, y, deg, 280, 170), K.petalPinkDeep), "paperE") + g(P(leafShape(x + 4, y - 3, deg, 262, 150), rand() < 0.5 ? K.petalPink : mix(K.petalPink, T.giay, 0.4)), "paperFlat");
  }
  return docLight(W, H, b, { bg: BG });
}
function seedsCard() {
  const W = SQ.W, H = SQ.H;
  let b = rect(0, 0, W, H, BG);
  const rand = rng(41);
  let back = "", front = "", eyes = "";
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 280;
    const x = W / 2 + Math.cos(a) * r * 1.2, y = H / 2 + 30 + Math.sin(a) * r * 0.8, rot = rand() * 180;
    const tf = ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`;
    back += ell(x + 3, y + 4, 74, 48, "#B99C6E", tf);
    front += ell(x, y, 70, 44, i % 3 ? "#E6D3A8" : "#D9C08E", tf);
    eyes += ell(x, y - 29, 15, 6, "#8A6A48", tf);
  }
  b += g(back, "paperE") + g(front, "paperFlat") + g(eyes, "paperCut");
  return docLight(W, H, b, { bg: BG });
}

// Ô Học explore_recall (phương án thay ảnh: Commons không có ảnh cây đậu con nền trơn thấy đủ rễ): một cây đậu con
// nằm gọn trên nền giấy kem trơn, đủ rễ trắng, thân, lá; không đất, không chậu.
function recallSpecimen() {
  const W = SQ.W, H = SQ.H, G = H * 0.45;
  const bg = mix(T.cham, T.giay, 0.72);
  let b = rect(0, 0, W, H, bg);
  const sd = seedling(W / 2, G, 1.75, { rootLen: 270, hairN: 30, hairLen: 22, stemH: 150, rootW: 26, hairZone: [0.6, 0.97], seed: 7 });
  b += sd.root + sd.hairs + sd.above;
  return docLight(W, H, b, { bg });
}

await run([
  [`${L}.learn.explore.explore_recall`, recallSpecimen],
  [`${L}.q2.q2_hairs`, hairsCard],
  [`${L}.q2.q2_petals`, petalsCard],
  [`${L}.q2.q2_seeds`, seedsCard],
  [`${L}.learn.explore.explore_hairs`, exploreHairs],
  [`${L}.q4`, () => docLight(Q43.W, Q43.H, rootScene(Q43.W, Q43.H, { G: 300, cx: 512, s: 0.82, rootLen: 540, state: null }))],
  [`${L}.q4.q4_rain`, card("rain")],
  [`${L}.q4.q4_soil`, card("soil")],
  [`${L}.q4.q4_hairs`, card("hairs")],
  [`${L}.q4.q4_root`, card("root")],
]);
