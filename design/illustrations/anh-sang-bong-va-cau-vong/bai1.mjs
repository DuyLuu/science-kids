// SK-096 (designer 03/12, lượt 6): hình giấy cắt bài 1 "Cần ánh sáng để nhìn thấy"
// (content/discoverer/anh-sang-bong-va-cau-vong/01-can-anh-sang-de-nhin-thay.md).
// Một cảnh: Mặt Trời góc trên trái, bông hoa đỏ giữa đồng cỏ, con ếch xanh bên phải nhìn bông hoa.
// - ô Học explore_bounce (1:1) và từ bounce (4:3): hai dải sáng thẳng (Mặt Trời → cánh hoa → mắt ếch), không mũi tên;
// - hình câu q4 (4:3): cùng cảnh, không dải sáng;
// - bốn thẻ q4 (dọc 768×1024): cùng cảnh, một chấm sáng vàng hoè đổi chỗ (sát Mặt Trời; trên cánh hoa; giữa hoa và ếch; trong mắt ếch).
// Chạy từ gốc repo: node design/illustrations/anh-sang-bong-va-cau-vong/bai1.mjs [--repo] [lọc]
import { SQ, CARD, Q43, K, T, C, docLight, g, P, rect, circ, mix, tornBand, sunSky, lightBand, lightDot, frog, redFlower, run } from "./kit14.mjs";
import { hedgeRow } from "../he-mat-troi-va-trong-luc/scene.mjs";

const L = "can-anh-sang-de-nhin-thay";

/** Đồng cỏ: trời, hàng cây xa, hai lớp cỏ. */
function meadow(W, H, G, seed = 5) {
  let s = rect(0, 0, W, H, K.sky);
  s += hedgeRow(-30, W + 30, G - 30, 40, seed);
  s += g(P(tornBand(-10, W + 10, G - 34, H + 10, 4, seed + 1, 80), K.grassTop), "paperFlat");
  s += g(P(tornBand(-10, W + 10, G + 30, H + 10, 5, seed + 2, 70), K.grass));
  // vài cụm cỏ nhỏ phía trước
  let tufts = "";
  for (let i = 0; i < 9; i++) {
    const x = (W / 9) * (i + 0.5) + ((i * 37) % 23) - 11, y = G + 70 + ((i * 53) % 60);
    tufts += P(`M${x - 14} ${y} L${x - 4} ${y - 34} L${x} ${y} Z M${x - 2} ${y} L${x + 8} ${y - 44} L${x + 12} ${y} Z M${x + 10} ${y} L${x + 24} ${y - 28} L${x + 22} ${y} Z`, K.grassDeep);
  }
  s += g(tufts, "paperCut");
  return s;
}

/**
 * Cảnh chung. o: { sun: [x, y, r], flower: [x, base, h, r], frog: [x, y, s] }.
 * mode: "bands" | null | "sun" | "flower" | "bounce" | "eye".
 */
function scene(W, H, G, o, mode = null) {
  let b = meadow(W, H, G);
  const [sx, sy, sr] = o.sun;
  b += sunSky(sx, sy, sr, { rays: 12 });
  const fl = redFlower(o.flower[0], o.flower[1], o.flower[2], o.flower[3]);
  const fr = frog(o.frog[0], o.frog[1], o.frog[2], -1);
  const [hx, hy, hr] = fl.head;
  const [ex, ey, er] = fr.eye;
  b += fl.svg + fr.svg;
  // điểm chạm trên cánh hoa: mép cánh phía Mặt Trời; điểm rời cánh: mép cánh phía ếch
  const hitIn = [hx - hr * 0.3, hy - hr * 0.7];
  const hitOut = [hx + hr * 0.75, hy - hr * 0.15];
  if (mode === "bands") {
    const w = Math.max(14, W * 0.016);
    b += lightBand([sx, sy], hitIn, w, { start: sr * 1.75 });
    b += lightBand(hitOut, [ex, ey], w, { end: er * 1.05 });
  }
  const dr = Math.max(22, W * 0.034);
  const t = (a, p, q) => [p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a];
  if (mode === "sun") { const d = Math.hypot(hitIn[0] - sx, hitIn[1] - sy); b += lightDot(...t((sr * 1.75 + dr * 1.4) / d, [sx, sy], hitIn), dr); }
  if (mode === "flower") b += lightDot(hx - hr * 0.05, hy - hr * 0.35, dr);
  if (mode === "bounce") b += lightDot(...t(0.5, hitOut, [ex, ey]), dr);
  if (mode === "eye") b += lightDot(ex, ey, er * 0.62);
  return docLight(W, H, b);
}

// Bố cục theo khung
const SQUARE = { G: 600, o: { sun: [185, 170, 68], flower: [390, 800, 250, 62], frog: [800, 715, 1.12] } };
const WIDE = { G: 440, o: { sun: [140, 125, 60], flower: [420, 640, 230, 56], frog: [810, 560, 1.0] } };
const TALL = { G: 600, o: { sun: [140, 150, 70], flower: [225, 930, 300, 74], frog: [560, 850, 1.02] } };

const jobs = [
  [`${L}.learn.explore.explore_bounce`, () => scene(SQ.W, SQ.H, SQUARE.G, SQUARE.o, "bands")],
  [`${L}.vocab.bounce`, () => scene(Q43.W, Q43.H, WIDE.G, WIDE.o, "bands")],
  [`${L}.q4`, () => scene(Q43.W, Q43.H, WIDE.G, WIDE.o, null)],
];
for (const m of ["sun", "flower", "bounce", "eye"]) jobs.push([`${L}.q4.q4_${m}`, () => scene(CARD.W, CARD.H, TALL.G, TALL.o, m)]);

await run(jobs);
