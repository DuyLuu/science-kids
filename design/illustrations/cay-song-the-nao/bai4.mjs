// SK-095 (designer 02/12, lượt 6): hình giấy cắt bài 4 "Thí nghiệm: cây thiếu một thứ thì sao?"
// (content/discoverer/cay-song-the-nao/04-thi-nghiem-cay-thieu-mot-thu-thi-sao.md).
// Một bộ mảnh: bàn gỗ, tường, cửa sổ, chậu trơn không nhãn, đất nâu, cây đậu, hộp giấy tối mở mặt trước, vệt nắng.
// Ô Học explore_fair, explore_result; bốn thẻ Chơi vuông; thẻ từ q2_seedling; bốn thẻ q4 dọc; hình câu q5 dải ngang
// (q4 dùng lại q5, app ẩn). Cây trong tối vàng nhợt, cao hơn và gầy; cây đủ sáng xanh đậm, thân chắc.
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/bai4.mjs [--repo] [lọc]
import { SQ, CARD, K, T, C, docLight, g, P, rect, circ, ell, r2, mix, poly, tornBand, tableRoom, windowPane, lightShaft, pot, beanPlant, darkBox, blueDrop, leaf, run } from "./kit15.mjs";

const L = "thi-nghiem-cay-thieu-mot-thu-thi-sao";
const Q5 = { W: 1024, H: 352 }; // dải ngang ≈ 2,9:1 như khung câu biểu đồ (SK-047: khung ~3,0–3,6:1, nội dung cao ~79 %)

/** Một chậu có cây: (x, base) đáy chậu; w miệng chậu; kind kiểu cây; s cỡ cây. */
function potted(x, base, w, kind, s = 1, { drops = false } = {}) {
  const p = pot(x, base, w);
  let out = beanPlant(x, p.soilY, s, kind);
  out += p.pot;
  if (drops) out += g(blueDrop(x - w * 0.22, p.soilY - 2, 11) + blueDrop(x, p.soilY - 6, 11) + blueDrop(x + w * 0.22, p.soilY - 2, 11), "paperFlat");
  // cây vẽ trước chậu để gốc khuất sau vành; vẽ lại phần thân trên vành
  return out;
}
/** Như potted nhưng cây đè lên chậu (gốc cắm vào đất trên miệng chậu). */
function pottedFront(x, base, w, kind, s = 1, opts = {}) {
  const p = pot(x, base, w);
  let out = p.pot + beanPlant(x, p.soilY, s, kind);
  if (opts.drops) out += g(blueDrop(x - w * 0.27, p.soilY - 4, 19) + blueDrop(x + w * 0.02, p.soilY - 10, 19) + blueDrop(x + w * 0.3, p.soilY - 4, 19), "paperFlat");
  return out;
}

/** Cảnh bàn: tường + cửa sổ trái + bàn. sun: vệt nắng từ cửa sổ xuống vị trí x. */
function room(W, H, top, { sunX = null, windowX = 60, windowW = 230 } = {}) {
  let b = tableRoom(W, H, top, { seed: 9 });
  b += windowPane(windowX, 70, windowW, top * 0.42);
  if (sunX !== null) {
    const wy = 70 + top * 0.42;
    b += lightShaft([[windowX + 10, 80], [windowX + windowW - 10, 80], [sunX + 150, top + 60], [sunX - 150, top + 60]], 0.42);
    b += g(ell(sunX, top + 70, 190, 38, K.beam, ' opacity="0.6"'), "paperCut");
  }
  return b;
}

// Ô Học: hai chậu giống hệt nhau; trái dưới nắng cửa sổ, phải trong hộp tối.
function exploreFair(W = SQ.W, H = SQ.H, { kindL = "seed", kindR = "seed", box = true, drops = false, sunR = false } = {}) {
  const top = H * 0.58, base = top + (H - top) * 0.55;
  const xl = W * 0.29, xr = W * 0.71, pw = W * (W === SQ.W ? 0.2 : 0.26);
  const ps = W === SQ.W ? 1.45 : 1.3;
  let b = room(W, H, top, { sunX: xl, windowX: W * 0.06, windowW: W * 0.26 });
  b += pottedFront(xl, base, pw, kindL, ps, { drops });
  if (box) {
    const bx = darkBox(xr, base + 10, pw * 1.65, Math.min(H * 0.46, pw * 2.3));
    b += bx.back + pottedFront(xr, base, pw, kindR, ps, { drops }) + bx.front;
  } else {
    if (sunR) b += g(ell(xr, top + 70, 170, 34, K.beam, ' opacity="0.5"'), "paperCut");
    b += pottedFront(xr, base, pw, kindR, ps, { drops });
  }
  return docLight(W, H, b);
}

// Thẻ Chơi vuông: một chậu giữa khung, cùng tường, cùng bàn (không cửa sổ để bốn thẻ chỉ khác cây).
function onePot(kind) {
  const W = SQ.W, H = SQ.H, top = H * 0.64, base = top + (H - top) * 0.6;
  let b = tableRoom(W, H, top, { seed: 9 });
  b += pottedFront(W / 2, base, 280, kind, 1.6);
  return docLight(W, H, b);
}

// Thẻ từ q2_seedling: cây đậu con hai lá mầm nhú khỏi mặt đất nâu, nền kem trơn, không chậu.
function seedlingCard() {
  const W = SQ.W, H = SQ.H, G = H * 0.66;
  let b = rect(0, 0, W, H, T.giay);
  b += g(P(tornBand(-10, W + 10, G, H + 10, 8, 3, 90), K.soil));
  b += g(P(tornBand(-10, W + 10, G + 120, H + 10, 8, 4, 110), K.soilDeep), "paperFlat");
  const x = W / 2;
  // thân cong móc vừa duỗi
  b += g(P(`M${x - 12} ${G + 8} L${x + 12} ${G + 8} L${x + 10} ${G - 230} L${x - 10} ${G - 230} Z`, K.stem), "paperFlat");
  // hai lá mầm dày (đậu) + đôi lá thật nhỏ
  b += g(ell(x - 70, G - 120, 64, 30, K.leafPaleDeep, ' transform="rotate(-18 ' + (x - 70) + " " + (G - 120) + ')"'), "paperE");
  b += g(ell(x + 70, G - 120, 64, 30, K.leafPaleDeep, ' transform="rotate(18 ' + (x + 70) + " " + (G - 120) + ')"'), "paperE");
  b += g(ell(x - 68, G - 124, 58, 25, K.leafPale, ' transform="rotate(-18 ' + (x - 68) + " " + (G - 124) + ')"') + ell(x + 68, G - 124, 58, 25, K.leafPale, ' transform="rotate(18 ' + (x + 68) + " " + (G - 124) + ')"'), "paperFlat");
  b += leaf(x - 4, G - 226, 215, 150, 62);
  b += leaf(x + 4, G - 226, -35, 150, 62);
  return docLight(W, H, b, { bg: T.giay });
}

// Hình câu q5: ba chậu giống hệt nhau trên bàn, lúc mới bắt đầu.
function threePots(W, H) {
  const top = H * 0.6, base = H * 0.86;
  let b = tableRoom(W, H, top, { seed: 9 });
  for (const f of [0.22, 0.5, 0.78]) b += pottedFront(W * f, base, 120, "seed", 0.8);
  return docLight(W, H, b);
}

await run([
  [`${L}.learn.explore.explore_fair`, () => exploreFair(SQ.W, SQ.H, { kindL: "seed", kindR: "seed" })],
  [`${L}.learn.explore.explore_result`, () => exploreFair(SQ.W, SQ.H, { kindL: "sun", kindR: "dark", box: false, sunR: false })],
  [`${L}.arrange.arrange_window`, () => onePot("window")],
  [`${L}.arrange.arrange_dark`, () => onePot("dark")],
  [`${L}.arrange.arrange_sun`, () => onePot("sun")],
  [`${L}.arrange.arrange_dim`, () => onePot("dim")],
  [`${L}.q2.q2_seedling`, seedlingCard],
  [`${L}.q4.q4_water`, () => exploreFair(CARD.W, CARD.H, { kindL: "seed", kindR: "seed", drops: true })],
  [`${L}.q4.q4_compare`, () => exploreFair(CARD.W, CARD.H, { kindL: "sun", kindR: "dark", box: false })],
  [`${L}.q4.q4_same`, () => exploreFair(CARD.W, CARD.H, { kindL: "seed", kindR: "seed", box: false, sunR: true })],
  [`${L}.q4.q4_dark`, () => exploreFair(CARD.W, CARD.H, { kindL: "seed", kindR: "seed" })],
  [`${L}.q5`, () => threePots(Q5.W, Q5.H)],
]);
