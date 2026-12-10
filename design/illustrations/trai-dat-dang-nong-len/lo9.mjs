// SK-156 (designer 10/12, lô 9): hình giấy cắt mới hoặc vẽ lại cho Scientist #9 Trái Đất đang nóng lên.
//   01 nhien-lieu-hoa-thach.q2         đầm lầy ướt, vài thân cây chết, lá nằm trong nước nông, lớp bùn nâu dày bên dưới
//   02 khi-nha-kinh.q5.q5_ozone        thẻ "mặt đất thôi không toả nhiệt": con đường đất phẳng dưới nắng, không khí lặng
//   02 khi-nha-kinh.learn.read.read_p4 hai hộp không khí: ít bóng (ngày xưa) và nhiều bóng (nay), khớp "much more … than long ago"
//   04 sinh-vat-khi-trai-dat-nong-len.q3.q3_algae / q3_forest   hai thẻ vuông cùng bộ q3_range
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/lo9.mjs [--repo] [lọc]
import {
  K, T, g, P, circ, ell, rect, r2, rng, poly, mix, blob, taperRibbon, doc, card, band, SQ, Q43, R45, R32,
  swampWater, leafBit, bareTreeP, airJar, sunDisc, pine, run,
} from "./kit14.mjs";

// thân cây chết: thân và vài cành, không có dải sáng
function deadTrunk(x, gy, h, col = "#6E5A48") {
  let s = P(taperRibbon([[x, gy], [x + 2, gy - h * 0.5], [x - 2, gy - h]], h * 0.07, h * 0.02, 8), col);
  for (const [t, dx, dy] of [[0.45, 0.2, -0.22], [0.58, -0.2, -0.2], [0.72, 0.14, -0.16]]) { const y = gy - h * t; s += P(taperRibbon([[x, y], [x + dx * h * 0.5, y + dy * h * 0.4], [x + dx * h, y + dy * h]], h * 0.03, h * 0.008, 6), col); }
  return g(s, "paperFlat");
}

// 01 q2
function swampWet() {
  const { W, H } = Q43;
  const top = H * 0.38;
  let s = rect(-5, -5, W + 10, H + 10, K.skyWarm);
  s += deadTrunk(W * 0.2, top + 6, H * 0.3) + deadTrunk(W * 0.62, top + 6, H * 0.36) + deadTrunk(W * 0.86, top + 6, H * 0.24);
  s += swampWater(W, top - 4, H * 0.12, 5);
  // lá nằm nổi trong nước nông
  const r = rng(11); let lb = "";
  for (let i = 0; i < 9; i++) lb += leafBit(W * (0.06 + i * 0.105) + (r() - 0.5) * 30, top + H * 0.035 + r() * H * 0.03, 40 + r() * 20, (r() - 0.5) * 50, i % 2 ? "#6E7A3E" : "#8A6A3A");
  s += g(lb, "paperCut");
  // lớp bùn nâu dày (mặt cắt)
  s += g(band(-20, W + 20, top + H * 0.085, H + 20, K.peat.deep, 6, 6) + band(-20, W + 20, top + H * 0.085 + 8, H + 20, K.peat.face, 7, 6), "paperFlat");
  let f = "";
  for (let i = 0; i < 46; i++) { const x = r() * W, y = top + H * 0.16 + r() * (H * 0.4); f += leafBit(x, y, 36 + r() * 30, (r() - 0.5) * 60, i % 3 ? K.peat.light : "#6E7A3E"); }
  s += g(f, "paperCut", ' opacity="0.85"');
  s += g(band(-20, W + 20, H * 0.92, H + 20, K.rock.face, 9, 4), "paperFlat");
  return doc(W, H, s, { bg: K.skyWarm });
}

// 02 q5_ozone
function bareGround() {
  const { W, H } = R45;
  let s = rect(-5, -5, W + 10, H + 10, K.sky) + sunDisc(W * 0.78, H * 0.2, Math.min(W, H) * 0.09);
  s += g(band(-20, W + 20, H * 0.6, H + 20, "#7A5A3E", 4, 6) + band(-20, W + 20, H * 0.62, H + 20, "#946E4E", 5, 6), "paperFlat");
  // con đường đất sáng hơn, thuôn dần về xa
  s += g(P(poly([[W * 0.46, H * 0.62], [W * 0.54, H * 0.62], [W * 0.92, H + 10], [W * 0.08, H + 10]]), "#C4A47A"), "paperCut");
  let tf = ""; const r = rng(3);
  for (let i = 0; i < 7; i++) { const x = r() < 0.5 ? W * (0.04 + r() * 0.3) : W * (0.7 + r() * 0.26), y = H * (0.68 + r() * 0.26); for (let k = -1; k <= 1; k++) tf += P(taperRibbon([[x + k * 7, y], [x + k * 11, y - 26]], 6, 1.5, 4), k ? "#8EA25A" : "#6E8A44"); }
  s += g(tf, "paperCut");
  return doc(W, H, s, { bg: K.sky });
}

// 02 read_p4: hộp trái ít bóng, hộp phải nhiều bóng
function p4() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, K.cream);
  s += g(rect(560, 90, 420, 560, "#F4D4A8", ' rx="60" opacity="0.7"'), "paperCut");
  s += g(ell(512, 600, 460, 30, T.giay_lom), "paperCut");
  s += airJar(300, 590, 300, 420, [[-0.18, 0.3], [0.2, 0.62]]);
  s += airJar(770, 590, 300, 420, [[-0.2, 0.2], [0.18, 0.27], [-0.08, 0.45], [0.22, 0.56], [-0.2, 0.68], [0.04, 0.8], [0.22, 0.86]], { r: 300 * 0.1 });
  return doc(W, H, s, { bg: K.cream });
}

// 04 q3 thẻ
function algaeCard() {
  const { W, H } = SQ;
  const d = blob([[150, 520], [230, 270], [520, 210], [820, 290], [890, 560], [740, 800], [420, 830], [200, 740]]);
  let s = g(P(d, K.sea.deep, ' transform="translate(6 8)"') + P(d, K.seaPale.face), "paperE");
  s += g(P(blob([[260, 420], [420, 330], [640, 360], [760, 450], [600, 520], [340, 520]]), K.seaPale.light, ' opacity="0.55"'), "paperCut");
  const r = rng(7); let dots = "";
  for (let i = 0; i < 38; i++) { const x = 250 + r() * 540, y = 280 + r() * 480, k = 11 + r() * 12; dots += circ(x + 2, y + 3, k, "#4E7A3A") + circ(x, y, k * 0.92, i % 3 ? "#7FA85A" : "#A9C46E"); }
  s += g(dots, "paperCut");
  return card(W, H, s);
}
function forestCard() {
  const { W, H } = SQ;
  const d = blob([[150, 560], [230, 300], [520, 230], [800, 300], [890, 570], [730, 790], [420, 820], [200, 750]]);
  let s = g(P(d, K.grass.deep, ' transform="translate(6 8)"') + P(d, K.grass.face), "paperE");
  const trees = [[330, 560, 230], [470, 640, 280], [610, 560, 240], [740, 650, 220], [390, 740, 190], [600, 760, 210]];
  for (const [x, y, h] of trees) s += pine(x, y, h, { col: K.forest ? K.forest.face : "#4E7F37", deep: K.forest ? K.forest.deep : "#3A622A" });
  return card(W, H, s);
}

const N = (l, k) => `${l}.${k}`;
await run([
  [N("nhien-lieu-hoa-thach", "q2"), swampWet],
  [N("khi-nha-kinh", "q5.q5_ozone"), bareGround],
  [N("khi-nha-kinh", "learn.read.read_p4"), p4],
  [N("sinh-vat-khi-trai-dat-nong-len", "q3.q3_algae"), algaeCard],
  [N("sinh-vat-khi-trai-dat-nong-len", "q3.q3_forest"), forestCard],
], "sk156-lo9");
