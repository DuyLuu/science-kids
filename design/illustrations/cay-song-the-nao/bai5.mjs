// SK-095 (designer 02/12, lượt 6): hình giấy cắt bài 5 "Hoa và sự thụ phấn"
// (content/discoverer/cay-song-the-nao/05-hoa-va-su-thu-phan.md). Bộ mảnh "cành táo": hình câu q5 (cành có hoa, chưa
// ong) và bốn thẻ dọc cùng cành: q5_visit (ong dính phấn ở hoa thứ nhất), q5_next (ong sang hoa thứ hai, giữa hoa
// có chấm phấn), q5_swell (cánh rụng, quả non), q5_fruit (quả chín và nửa quả thấy năm hạt).
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/bai5.mjs [--repo] [lọc]
import { SQ, Q43, CARD, K, rng, T, C, docLight, g, P, rect, circ, ell, r2, mix, poly, tornBand, taperRibbon, leaf, leafShape, appleFlower, bee, apple, halfApple, run } from "./kit15.mjs";

const L = "hoa-va-su-thu-phan";

/**
 * Cành táo chéo khung từ trái dưới lên phải trên; hai bông hoa (F1 dưới, F2 trên).
 * state: "flowers" | "visit" | "next" | "swell" | "fruit"
 */
function branch(W, H, state) {
  const k = Math.min(W, H) / 768;
  let b = rect(0, 0, W, H, K.skyPale);
  // cỏ xa dưới đáy để nửa quả có chỗ nằm (chỉ thẻ quả)
  if (state === "fruit") b += g(P(tornBand(-10, W + 10, H * 0.78, H + 10, 6, 3, 60), K.grass), "paperFlat");
  const pts = [[-20, H * 0.78], [W * 0.3, H * 0.62], [W * 0.62, H * 0.46], [W + 20, H * 0.3]];
  b += g(P(taperRibbon(pts, 34 * k, 18 * k), K.bark), "paperE");
  // cuống phụ tới hai bông hoa
  const F1 = [W * 0.32, H * 0.42], F2 = [W * 0.7, H * 0.25];
  const twig = (from, to) => g(P(taperRibbon([from, [(from[0] + to[0]) / 2 + 10 * k, (from[1] + to[1]) / 2], to], 12 * k, 6 * k), K.barkDeep), "paperFlat");
  if (state !== "fruit") b += twig([W * 0.3, H * 0.62], F1);
  b += twig([W * 0.62, H * 0.46], F2);
  // lá quanh cành
  for (const [x, y, deg, Ls] of [[W * 0.16, H * 0.7, 140, 150], [W * 0.46, H * 0.56, 80, 140], [W * 0.5, H * 0.53, -30, 150], [W * 0.84, H * 0.36, 70, 130], [W * 0.24, H * 0.66, -60, 120]]) b += leaf(x, y, deg, Ls * k, 50 * k);
  const fr = 112 * k;
  if (state === "flowers" || state === "visit" || state === "next") {
    b += appleFlower(F1[0], F1[1], fr, { rot: 8, dusted: state === "next" });
    b += appleFlower(F2[0], F2[1], fr * 0.92, { rot: -12, dusted: state === "next" });
    if (state === "visit") b += bee(F1[0] + 30 * k, F1[1] - 34 * k, 1.35 * k, { rot: -14 });
    if (state === "next") b += bee(F2[0] + 30 * k, F2[1] - 34 * k, 1.35 * k, { rot: 10 });
  }
  if (state === "swell") {
    for (const F of [F1, F2]) {
      // đài hoa + quả non xanh tròn
      let sep = "";
      for (let i = 0; i < 5; i++) sep += P(leafShape(F[0], F[1] - 14 * k, -90 + (i - 2) * 26, 36 * k, 10 * k), K.leafDeep);
      b += g(ell(F[0], F[1] + 18 * k, 42 * k, 38 * k, K.fruitlet), "paperE") + g(ell(F[0] - 12 * k, F[1] + 8 * k, 10 * k, 14 * k, K.leafLight), "paperCut") + g(sep, "paperFlat");
    }
    // hai cánh rơi dưới cành
    b += g(P(leafShape(W * 0.3, H * 0.84, 30, 76 * k, 38 * k), K.petalPink) + P(leafShape(W * 0.62, H * 0.9, -60, 76 * k, 38 * k), K.petal), "paperE");
  }
  if (state === "fruit") {
    b += apple(F2[0], F2[1] + 56 * k, 86 * k);
    b += halfApple(W * 0.34, H * 0.76, 104 * k);
  }
  return docLight(W, H, b);
}

// Ô Học explore_wind (sơ đồ thụ phấn nhờ gió; Commons không có ảnh bao phấn cỏ hợp giấy phép): ba bông cỏ cao
// trên nền trời nhạt và đồng cỏ xa; dọc bông là những hạt (bông nhỏ) xanh, bao phấn vàng nhạt treo lủng lẳng ngoài
// bông; dải giấy gió trong mờ thổi ngang, mang chấm phấn vàng hoè bay sang bông bên phải. Không mũi tên.
function windGrass(W = SQ.W, H = SQ.H) {
  const rand = rng(23);
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(P(tornBand(-10, W + 10, H * 0.8, H + 10, 6, 5, 70), K.grass), "paperFlat");
  b += g(P(tornBand(-10, W + 10, H * 0.9, H + 10, 6, 7, 60), K.grassDeep), "paperFlat");
  // gió: ba dải giấy sáng trong mờ lượn ngang
  for (const [y, w] of [[H * 0.22, 40], [H * 0.42, 34], [H * 0.6, 30]]) {
    b += g(P(taperRibbon([[-20, y + 20], [W * 0.3, y - 10], [W * 0.62, y + 14], [W + 20, y - 6]], w, w * 0.4), T.giay, ' opacity="0.45"'), "paperCut");
  }
  const anthers = [], pollen = [];
  const spike = (x0, lean, top, n) => {
    const pts = [[x0, H + 20], [x0 + lean * 0.3, H * 0.6], [x0 + lean * 0.8, top + 120], [x0 + lean, top]];
    let out = g(P(taperRibbon(pts, 14, 6), K.stemDeep), "paperFlat");
    // lá cỏ dài ở gốc
    out += g(P(taperRibbon([[x0, H + 20], [x0 - 40, H * 0.78], [x0 - 110, H * 0.66]], 22, 2), K.leaf) + P(taperRibbon([[x0 + 4, H + 20], [x0 + 50, H * 0.74], [x0 + 90, H * 0.64]], 20, 2), K.leafDeep), "paperFlat");
    const spikeLen = 300;
    let spk = "";
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1);
      const py = top + 20 + f * spikeLen, px = x0 + lean - lean * 0.2 * f;
      const sz = 1 - f * 0.15;
      for (const side of [-1, 1]) {
        const ax = px + side * 20 * sz, ay = py;
        spk += ell(ax, ay, 14 * sz, 25 * sz, mix(K.leaf, K.leafLight, 0.3), ` transform="rotate(${side * 28} ${r2(ax)} ${r2(ay)})"`);
        if ((i + (side > 0 ? 1 : 0)) % 2 === 0) anthers.push([ax + side * 14, ay + 8]);
      }
    }
    out += g(spk, "paperE");
    return out;
  };
  b += spike(W * 0.22, 24, H * 0.1, 9);
  b += spike(W * 0.52, 8, H * 0.18, 8);
  b += spike(W * 0.8, -16, H * 0.14, 9);
  // bao phấn treo: chỉ nhị mảnh + túi phấn vàng nhạt
  let an = "";
  for (const [x, y] of anthers) {
    const L = 26 + rand() * 14;
    an += P(taperRibbon([[x, y], [x + 3, y + L * 0.6], [x + 6, y + L]], 3.2, 2.2), K.etiolDeep);
    an += ell(x + 6, y + L + 10, 6.5, 12, K.etiol);
  }
  b += g(an, "paperFlat");
  // phấn bay theo gió (chấm vàng hoè), dày gần bông trái, thưa dần sang phải
  let pd = "";
  for (let k = 0; k < 70; k++) {
    const t = rand();
    const x = W * 0.3 + t * W * 0.6, y = H * (0.2 + rand() * 0.3) + Math.sin(t * 6) * 18;
    if (rand() < t * 0.6) continue;
    pd += circ(x, y, 4.5 + rand() * 3.5, T.vang_hoe);
  }
  b += g(pd, "paperFlat");
  return docLight(W, H, b);
}

await run([
  [`${L}.learn.explore.explore_wind`, () => windGrass()],
  [`${L}.q5`, () => branch(Q43.W, Q43.H, "flowers")],
  [`${L}.q5.q5_visit`, () => branch(CARD.W, CARD.H, "visit")],
  [`${L}.q5.q5_next`, () => branch(CARD.W, CARD.H, "next")],
  [`${L}.q5.q5_swell`, () => branch(CARD.W, CARD.H, "swell")],
  [`${L}.q5.q5_fruit`, () => branch(CARD.W, CARD.H, "fruit")],
]);
