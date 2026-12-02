// SK-095 (designer 02/12, lượt 6): hình giấy cắt bài 2 "Nước đi trong thân cây"
// (content/discoverer/cay-song-the-nao/02-nuoc-di-trong-than-cay.md).
// Ô Học explore_tubes (lát cắt dọc thân non, ống chàm, chấm nước gỉ đồng); câu q4: hình câu hỏi và bốn thẻ cùng một
// cảnh (hoa trắng trong cốc nước xanh chàm trên bàn gỗ), chỉ khác màu đã lên tới đâu; câu q5: cần tây trong nước đỏ
// và ba lát cắt ngang chữ U (thẻ 5:2); q6 (phương án thay ảnh): cần tây lá ngả đỏ trong cốc nước đỏ.
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/bai2.mjs [--repo] [lọc]
import { SQ, CARD, Q43, R52, K, T, C, docLight, g, P, rect, circ, ell, r2, rng, mix, poly, blob, tornBand, taperRibbon, sampleCurve, leaf, leafShape, waterDot, waterDots, tableRoom, glassCup, carnation, soilSection, run } from "./kit15.mjs";

const L = "nuoc-di-trong-than-cay";

// ---------------------------------------------------------------------------
// Ô Học: thân cây non cắt dọc. Đất ở dưới mép khung có rễ; thân xanh to giữa khung, mặt cắt xanh nhạt, bốn ống
// chàm nhạt chạy từ rễ lên, rẽ vào hai cuống lá ở trên; chấm nước gỉ đồng trong ống ở nhiều độ cao.
function exploreTubes(W = SQ.W, H = SQ.H, { vy = 0 } = {}) {
  const G = 820, cx = W / 2;
  let b = rect(0, 0, W, H, K.sky);
  b += g(P(tornBand(-10, W + 10, G - 12, H + 10, 3, 4, 40), K.grass), "paperFlat");
  b += g(P(tornBand(-10, W + 10, G, H + 10, 4, 5, 70), K.soil));
  // rễ trong đất
  let roots = "";
  for (const [dx, ex, ey] of [[-40, -230, 1010], [-14, -90, 1040], [14, 80, 1040], [40, 240, 1000]]) roots += P(taperRibbon([[cx + dx, G - 4], [cx + dx * 1.6 + (ex - dx) * 0.4, G + 90], [cx + ex, ey]], 30, 8), K.root);
  b += g(roots, "paperFlat");
  // thân: lớp vỏ xanh, mặt cắt xanh nhạt
  const sw = 230, top = 300;
  b += g(P(poly([[cx - sw / 2, G + 6], [cx + sw / 2, G + 6], [cx + sw * 0.42, top], [cx - sw * 0.42, top]]), K.stemDeep));
  b += g(P(poly([[cx - sw / 2 + 22, G + 6], [cx + sw / 2 - 22, G + 6], [cx + sw * 0.42 - 20, top + 6], [cx - sw * 0.42 + 20, top + 6]]), mix(K.leafLight, T.giay, 0.45)), "paperFlat");
  // hai cuống lá + lá
  const lp = [[cx - sw * 0.38, top + 40], [cx + sw * 0.38, top + 40]];
  b += g(P(taperRibbon([lp[0], [cx - 210, top - 30], [cx - 300, top - 110]], 46, 20), K.stemDeep), "paperFlat");
  b += g(P(taperRibbon([lp[1], [cx + 210, top - 30], [cx + 300, top - 110]], 46, 20), K.stemDeep), "paperFlat");
  b += leaf(cx - 300, top - 110, 215, 230, 96, { col: K.leaf, deep: K.leafDeep });
  b += leaf(cx + 300, top - 110, -35, 230, 96, { col: K.leaf, deep: K.leafDeep });
  b += g(P(poly([[cx - sw * 0.42, top + 2], [cx + sw * 0.42, top + 2], [cx + sw * 0.3, top - 70], [cx - sw * 0.3, top - 70]]), K.stemDeep), "paperFlat");
  b += leaf(cx, top - 66, -90, 150, 56, { col: K.leafLight, deep: K.leafDeep });
  // ống: bốn dải chàm nhạt; hai ống ngoài rẽ vào cuống lá
  const tube = mix(T.cham, T.giay, 0.28);
  const tubes = [
    [[cx - 62, G + 160], [cx - 60, G], [cx - 62, top + 120], [cx - 120, top + 10], [cx - 250, top - 70]],
    [[cx - 22, G + 180], [cx - 22, G], [cx - 24, top + 40], [cx - 20, top - 50]],
    [[cx + 22, G + 180], [cx + 22, G], [cx + 24, top + 40], [cx + 20, top - 50]],
    [[cx + 62, G + 160], [cx + 60, G], [cx + 62, top + 120], [cx + 120, top + 10], [cx + 250, top - 70]],
  ];
  let tb = "";
  for (const t of tubes) tb += P(taperRibbon(t, 20, 14, 14), tube);
  b += g(tb, "paperFlat");
  // chấm nước trong ống, nhiều độ cao
  const dots = [];
  const rand = rng(7);
  tubes.forEach((t, i) => {
    const c = sampleCurve(t, { per: 14 });
    for (const f of [0.15 + i * 0.05, 0.45 + (i % 2) * 0.08, 0.75 - i * 0.03]) { const p = c[Math.floor(f * (c.length - 1))]; dots.push([p[0], p[1]]); }
  });
  b += waterDots(dots, 12, { halo: false });
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// Câu q4: cốc nước xanh chàm trơn trên bàn gỗ, bông hoa trắng.
// state: "lying" (hình câu hỏi: hoa nằm cạnh cốc) | "white" | "stem" | "edges" | "blue"
function flowerGlass(W, H, state) {
  const top = H * 0.7;
  let b = tableRoom(W, H, top, { seed: 9 });
  const gx = W / 2 + (state === "lying" ? -W * 0.14 : 0), base = top + (H - top) * 0.45;
  const gw = Math.min(W * 0.36, 260), gh = gw * 1.25;
  const level = state === "blue" ? 0.56 : 0.7;
  const cup = glassCup(gx, base, gw, gh, level, K.blueWater, K.blueWaterDeep);
  b += cup.back;
  b += cup.water;
  if (state !== "lying") {
    const fy = base - gh - H * 0.2;
    const stemPts = [[gx + 6, base - 20], [gx + 4, base - gh * 0.6], [gx - 4, fy + 40]];
    b += g(P(taperRibbon(stemPts, 24, 20), K.stem), "paperFlat");
    if (state === "stem") {
      // vệt xanh chàm mảnh chạy dọc thân
      b += g(P(taperRibbon(stemPts.map(([x, y]) => [x - 5, y]), 5, 4), T.cham) + P(taperRibbon(stemPts.map(([x, y]) => [x + 5, y]), 5, 4), T.cham), "paperCut");
    }
    if (state === "edges") b += g(P(taperRibbon(stemPts, 12, 9), mix(K.stem, T.cham, 0.35)), "paperCut");
    b += g(P(leafShape(gx + 2, base - gh * 1.1, -30, 90, 22), K.leaf), "paperFlat");
    const r = Math.min(W * 0.2, 150);
    if (state === "white" || state === "stem") b += carnation(gx - 4, fy, r);
    if (state === "edges") b += carnation(gx - 4, fy, r, { edge: K.bluePetal });
    if (state === "blue") b += carnation(gx - 4, fy, r, { all: K.bluePetal });
  }
  b += cup.front;
  if (state === "lying") {
    // hoa trắng nằm trên bàn bên phải cốc
    const fx = W * 0.8, fy = top + (H - top) * 0.55;
    b += `<g transform="rotate(78 ${r2(fx)} ${r2(fy)})">${g(P(taperRibbon([[fx, fy + 30], [fx, fy + 200], [fx + 4, fy + 300]], 12, 10), K.stem), "paperFlat")}${carnation(fx, fy, 88)}</g>`;
  }
  return docLight(W, H, b);
}

// Ô Học explore_colour (phương án thay ảnh, Commons không có ảnh hợp giấy phép): ba bông hoa trắng đã ngả xanh chàm ở
// mép cánh, cắm xoè trong cốc nước xanh chàm trên bàn gỗ. Từ `travel` dùng lại (4:3 cắt từ vuông).
function bouquet(W = SQ.W, H = SQ.H) {
  const top = H * 0.72;
  let b = tableRoom(W, H, top, { seed: 9 });
  const gx = W / 2, base = top + (H - top) * 0.45, gw = 250, gh = gw * 1.2;
  const cup = glassCup(gx, base, gw, gh, 0.64, K.blueWater, K.blueWaterDeep);
  b += cup.back + cup.water;
  const r = 128;
  for (const [dx, fy, lean] of [[-230, H * 0.27, -1], [215, H * 0.22, 1], [-10, H * 0.13, 0]]) {
    const fx = gx + dx;
    const pts = [[gx + lean * 14, base - 20], [gx + lean * 30 + dx * 0.25, base - gh * 0.9], [fx, fy + 60]];
    b += g(P(taperRibbon(pts, 22, 18), K.stem), "paperFlat");
    b += g(P(taperRibbon(pts.map(([x, y]) => [x - 4, y]), 5, 4), T.cham), "paperCut");
    b += g(P(leafShape(gx + lean * 40 + dx * 0.3, base - gh * 1.15, lean < 0 ? 210 : -30, 80, 20), K.leaf), "paperFlat");
    b += carnation(fx, fy, r, { edge: K.bluePetal });
  }
  b += cup.front;
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// Câu q5: cọng cần tây (thẳng, có gờ, lá ngọn) trong cốc nước đỏ. leafTint: 0 xanh, 0.55 ngả đỏ.
function celeryStalk(x, base, h, w, { leafTint = 0.2, rot = 0, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = g(P(poly([[x - w / 2, base], [x + w / 2, base], [x + w * 0.42, base - h], [x - w * 0.42, base - h]]), K.celeryDeep));
  let ridges = "";
  for (const f of [-0.28, 0, 0.28]) ridges += P(poly([[x + f * w - 4, base], [x + f * w + 4, base], [x + f * w * 0.85 + 3, base - h], [x + f * w * 0.85 - 3, base - h]]), K.celery);
  s += g(ridges, "paperCut");
  const lc = mix(K.leaf, T.do_son, leafTint), ld = mix(K.leafDeep, K.appleDeep, leafTint);
  let lv = "";
  for (const [dx, dy, deg, L] of [[-30, -10, 235, 110], [28, -6, -50, 110], [-6, -30, -95, 120], [-50, 30, 200, 90], [50, 34, -20, 90]]) lv += leaf(x + dx * 0.6, base - h + dy, deg + (rand() - 0.5) * 10, L * 1.2, 48, { col: lc, deep: ld, vein: leafTint > 0.3 ? true : true });
  return `<g transform="rotate(${rot} ${r2(x)} ${r2(base)})">${s}${lv}</g>`;
}
function celeryGlass(W, H, { leafTint }) {
  const top = H * 0.74;
  let b = tableRoom(W, H, top, { seed: 12 });
  const gx = W / 2, base = top + (H - top) * 0.48, gw = 250, gh = 300;
  const cup = glassCup(gx, base, gw, gh, 0.62, K.redWater, K.redWaterDeep);
  b += cup.back + cup.water;
  b += celeryStalk(gx - 34, base - 16, 470, 64, { leafTint, rot: -7, seed: 3 });
  b += celeryStalk(gx + 38, base - 16, 430, 60, { leafTint, rot: 8, seed: 5 });
  b += cup.front;
  return docLight(W, H, b);
}

// Lát cắt ngang chữ U (nằm, miệng lên trên), mép ngoài có gờ. kind: "dots" | "plain" | "all"
function celerySlice(W, H, kind) {
  const cx = W / 2, cy = H * 0.36, rx = 250, ry = 190, irx = 140, iry = 84;
  const all = kind === "all";
  let b = rect(0, 0, W, H, T.giay);
  b += g(ell(cx, cy + ry * 0.9, rx * 1.05, 26, T.giay_lom, ' opacity="0.7"'), "paperCut");
  const skin = all ? K.appleDeep : K.celeryDeep, flesh = all ? T.do_son : K.celery;
  b += g(P(polyU(cx, cy, rx * 1.02, ry * 1.02, irx * 0.97, iry * 0.97), skin));
  b += g(P(polyU(cx, cy - 4, rx * 0.93, ry * 0.92, irx * 1.03, iry * 1.04), flesh), "paperFlat");
  if (!all) b += g(P(polyU(cx, cy - 8, rx * 0.72, ry * 0.68, irx * 1.06, iry * 1.06), K.celeryCore), "paperCut");
  if (kind === "dots") {
    let d = "";
    for (let k = 0; k < 9; k++) { const a = Math.PI * (0.1 + (k / 8) * 0.8); d += circ(cx + Math.cos(a) * rx * 0.82, cy - 4 + Math.sin(a) * ry * 0.8, 11, T.do_son); }
    b += g(d, "paperFlat");
  }
  return docLight(W, H, b, { bg: T.giay });
}
/** Hình chữ U khép: nửa elip ngoài (rx, ry) trừ nửa elip trong (irx, iry), hai đầu bo tròn. */
function polyU(cx, cy, rx, ry, irx, iry) {
  const n = 48, pts = [];
  for (let k = 0; k <= n; k++) { const a = Math.PI * (k / n); const bump = 1 + 0.04 * Math.abs(Math.sin(a * 9)); pts.push([cx + Math.cos(a) * rx * bump, cy + Math.sin(a) * ry * bump]); }
  pts.push([cx - (rx + irx) / 2, cy - 22]);
  for (let k = n; k >= 0; k--) { const a = Math.PI * (k / n); pts.push([cx + Math.cos(a) * irx, cy - 14 + Math.sin(a) * iry]); }
  pts.push([cx + (rx + irx) / 2, cy - 22]);
  return blob(pts.filter((_, i) => i % 2 === 0));
}

await run([
  [`${L}.learn.explore.explore_tubes`, () => exploreTubes()],
  [`${L}.learn.explore.explore_colour`, () => bouquet()],
  [`${L}.q4`, () => flowerGlass(Q43.W, Q43.H, "lying")],
  [`${L}.q4.q4_white`, () => flowerGlass(CARD.W, CARD.H, "white")],
  [`${L}.q4.q4_stem`, () => flowerGlass(CARD.W, CARD.H, "stem")],
  [`${L}.q4.q4_edges`, () => flowerGlass(CARD.W, CARD.H, "edges")],
  [`${L}.q4.q4_blue`, () => flowerGlass(CARD.W, CARD.H, "blue")],
  [`${L}.q5`, () => celeryGlass(Q43.W, Q43.H, { leafTint: 0.18 })],
  [`${L}.q5.q5_dots`, () => celerySlice(R52.W, R52.H, "dots")],
  [`${L}.q5.q5_plain`, () => celerySlice(R52.W, R52.H, "plain")],
  [`${L}.q5.q5_all`, () => celerySlice(R52.W, R52.H, "all")],
  [`${L}.q6`, () => celeryGlass(Q43.W, Q43.H, { leafTint: 0.78 })],
]);
