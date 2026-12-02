// SK-095 (designer 02/12, lượt 6): hình giấy cắt bài 3 "Lá làm thức ăn cho cây"
// (content/discoverer/cay-song-the-nao/03-la-lam-thuc-an-cho-cay.md).
// Ô Học explore_food: một chiếc lá to trên cuống; dải giấy vàng hoè xiên xuống (nắng, không đầu mũi tên); chấm nước
// gỉ đồng ở cuống; hạt không khí trong suốt quanh lá; vài hạt trắng như hạt đường trong lá. Từ photosynthesis dùng lại
// (bản 4:3 cắt từ ô vuông, app tự cắt).
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/bai3.mjs [--repo] [lọc]
import { SQ, K, T, C, docLight, g, P, rect, circ, r2, rng, mix, poly, tornBand, taperRibbon, leafShape, waterDots, sunSky, run } from "./kit15.mjs";

const L = "la-lam-thuc-an-cho-cay";

function exploreFood() {
  const W = SQ.W, H = SQ.H;
  let b = rect(0, 0, W, H, mix(K.sky, T.giay, 0.25));
  b += sunSky(150, 140, 70, { rays: 12 });
  // tia nắng: bốn dải giấy vàng nhạt trong mờ, xiên từ Mặt Trời xuống mặt lá
  for (const [ox, w] of [[-10, 46], [60, 40], [130, 44], [200, 36]]) {
    const x0 = 210 + ox, y0 = 190 + ox * 0.2;
    const dx = 400, dy = 370;
    b += g(P(poly([[x0, y0], [x0 + w, y0 - w * 0.6], [x0 + w + dx, y0 - w * 0.6 + dy], [x0 + dx, y0 + dy]]), K.sunLight, ' opacity="0.55"'), "paperCut");
  }
  // cuống + lá to (gốc dưới trái, ngọn trên phải)
  const bx = 230, by = 930;
  b += g(P(taperRibbon([[bx - 120, H + 20], [bx - 40, by + 20], [bx + 40, 780], [bx + 110, 700]], 34, 24), K.stemDeep), "paperFlat");
  const lx = bx + 110, ly = 700, deg = -36, Lh = 700, Wd = 270;
  b += g(P(leafShape(lx + 6, ly + 10, deg, Lh, Wd), K.leafDeep), "paperE");
  b += g(P(leafShape(lx, ly, deg, Lh * 0.97, Wd * 0.92), K.leaf), "paperFlat");
  // gân giữa + gân bên (mảnh giấy sáng)
  const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  let vein = P(poly([[lx + nx * 5, ly + ny * 5], [lx + ux * Lh * 0.88, ly + uy * Lh * 0.88], [lx - nx * 5, ly - ny * 5]]), K.leafLight);
  for (const t of [0.2, 0.35, 0.5, 0.65, 0.78]) {
    for (const side of [-1, 1]) {
      const px = lx + ux * Lh * t, py = ly + uy * Lh * t;
      const len = Wd * 0.62 * (1 - Math.abs(t - 0.45) * 0.9);
      const ex = px + (nx * side + ux * 0.7) * len, ey = py + (ny * side + uy * 0.7) * len;
      vein += P(poly([[px - ux * 3, py - uy * 3], [px + ux * 3, py + uy * 3], [ex, ey]]), K.leafLight);
    }
  }
  b += g(vein, "paperCut");
  // hạt đường trong lá: mảnh giấy trắng bo góc nhỏ
  const rand = rng(17);
  let sugar = "";
  for (const [t, off] of [[0.3, -0.3], [0.42, 0.35], [0.55, -0.25], [0.62, 0.3], [0.72, -0.15], [0.48, 0.05]]) {
    const px = lx + ux * Lh * t + nx * Wd * off, py = ly + uy * Lh * t + ny * Wd * off;
    const s = 15 + rand() * 5;
    sugar += `<rect x="${r2(px - s / 2)}" y="${r2(py - s / 2)}" width="${r2(s)}" height="${r2(s)}" rx="3" fill="${K.sugar}" transform="rotate(${r2(rand() * 40)} ${r2(px)} ${r2(py)})"/>`;
  }
  b += g(sugar, "paperFlat");
  // chấm nước gỉ đồng đi lên trong cuống
  b += waterDots([[bx - 60, 990], [bx - 8, 900], [bx + 46, 790]], 15, { halo: true });
  // hạt không khí: vòng giấy trong mờ có đốm sáng
  let air = "";
  for (const [x, y, r] of [[820, 300, 30], [900, 420, 22], [760, 180, 20], [560, 230, 18], [880, 640, 26], [690, 780, 22], [940, 760, 18], [480, 560, 16]]) {
    air += circ(x, y, r, T.giay, ' opacity="0.55"') + circ(x - r * 0.35, y - r * 0.35, r * 0.25, T.giay);
  }
  b += g(air, "paperFlat");
  return docLight(W, H, b);
}

// Ô Học explore_oxygen (phương án thay ảnh: Commons không có ảnh rong nhả bọt khí hợp giấy phép, chỉ có máy sục khí):
// dưới nước trong, nắng xiên từ mặt nước; ba cành rong đuôi chó có vòng lá nhỏ; bọt khí trong mờ bám trên lá và vài
// chuỗi bọt nổi lên mặt nước. Thẻ Chơi tray_oxygen, thẻ từ q5_oxygen dùng lại.
function pondweed() {
  const W = SQ.W, H = SQ.H;
  const rand = rng(31);
  const water = mix(T.gi_dong, T.giay, 0.55), deep = mix(T.gi_dong, T.giay, 0.3);
  let b = rect(0, 0, W, H, water);
  b += g(P(tornBand(-10, W + 10, H * 0.55, H + 10, 6, 4, 90), deep), "paperFlat");
  // mặt nước + nắng xiên
  b += g(P(tornBand(-10, W + 10, -10, 70, 4, 2, 40), mix(K.sky, T.giay, 0.3)), "paperFlat");
  for (const [x0, w] of [[160, 70], [380, 56], [600, 64], [820, 48]]) {
    b += g(P(poly([[x0, 70], [x0 + w, 70], [x0 + w + 180, H], [x0 + 180, H]]), K.sunLight, ' opacity="0.35"'), "paperCut");
  }
  // đáy cát/bùn
  b += g(P(tornBand(-10, W + 10, H * 0.88, H + 10, 6, 6, 50), K.soil), "paperE");
  const bubbles = [];
  const stem = (x0, lean, top, n, seed) => {
    const r2n = rng(seed);
    const pts = [[x0, H * 0.92], [x0 + lean * 0.4, H * 0.6], [x0 + lean, top]];
    let out = g(P(taperRibbon(pts, 12, 8), K.stemDeep), "paperFlat");
    let lv = "";
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1);
      const y = H * 0.88 - f * (H * 0.88 - top);
      const x = x0 + lean * (f < 0.5 ? f * 0.8 : 0.4 + (f - 0.5) * 1.2);
      const sz = 1 - f * 0.35;
      for (const deg of [-160, -125, -55, -20, 200, 160]) {
        lv += P(leafShape(x, y, deg + (r2n() - 0.5) * 14, 62 * sz, 14 * sz), i % 2 ? K.leaf : K.leafLight);
      }
      if (r2n() < 0.7) bubbles.push([x + (r2n() < 0.5 ? -1 : 1) * (30 + r2n() * 25) * sz, y - 8 - r2n() * 14, 8 + r2n() * 6]);
    }
    out += g(lv, "paperE");
    return out;
  };
  b += stem(W * 0.24, 40, H * 0.2, 12, 3);
  b += stem(W * 0.52, -30, H * 0.28, 11, 5);
  b += stem(W * 0.78, 20, H * 0.16, 13, 7);
  // chuỗi bọt nổi lên từ ngọn
  for (const [x, y0] of [[W * 0.24 + 40, H * 0.2], [W * 0.52 - 30, H * 0.28], [W * 0.78 + 20, H * 0.16]]) {
    for (let k = 0; k < 6; k++) bubbles.push([x + Math.sin(k * 1.3) * 10, y0 - 30 - k * (y0 - 90) / 6, 7 + k * 1.6]);
  }
  let air = "";
  for (const [x, y, r] of bubbles) air += circ(x, y, r, T.giay, ' opacity="0.7"') + circ(x - r * 0.35, y - r * 0.35, r * 0.3, T.giay);
  b += g(air, "paperFlat");
  return docLight(W, H, b);
}

await run([
  [`${L}.learn.explore.explore_food`, exploreFood],
  [`${L}.learn.explore.explore_oxygen`, pondweed],
]);
