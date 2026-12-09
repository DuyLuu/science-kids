// SK-107 (designer 2, 05/12): hình giấy cắt bài 5 "Vi sinh vật: những sinh vật tí hon"
// (content/scientist/da-dang-su-song/05-vi-sinh-vat.md, brief "[hình vẽ]"; mảnh riêng ở kit58.mjs).
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai5.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, BG56, V, T, D, M, doc, card, roundWin, g, P, circ, ell, rect, rng, mix, blob, poly, tornBand, taperRibbon,
  lensDisc, rod, yeast, alga, diatom, diatomBoat, foodBits, bubbles, earthworm, ant, seed, saltCrystals, sunDisc, wave, rib,
  cow, ladybird, leaf, microscope, groundBand, grassTuft, run,
} from "./kit58.mjs";

const L = "vi-sinh-vat";

// ---------------------------------------------------------------------------
// Nước nhạt có vi khuẩn bơi (đoạn 4, câu mở, lựa chọn q4)
const waterBg = (W, H, col = M.lensBlue) => rect(-5, -5, W + 10, H + 10, col) + g(P(tornBand(-20, W + 20, H * 0.12, -40, 8, 3), mix(col, "#FFFFFF", 0.4)), "paperFlat");
function readP4() {
  const { W, H } = R32;
  let s = waterBg(W, H);
  s += foodBits(W * 0.8, H * 0.5, 95, { n: 14, seed: 4 });
  s += rod(W * 0.48, H * 0.32, 170, 50, 8, { tail: 2 }) + rod(W * 0.42, H * 0.58, 180, 52, -4, { tail: 1 }) + rod(W * 0.52, H * 0.8, 160, 48, -12, { tail: 2 });
  s += bubbles([[W * 0.12, H * 0.3], [W * 0.08, H * 0.36], [W * 0.14, H * 0.6], [W * 0.1, H * 0.66], [W * 0.18, H * 0.84]], 11);
  return doc(W, H, s, { bg: M.lensBlue });
}
function openStrip() {
  const { W, H } = R52;
  let s = rect(-5, -5, W + 10, H + 10, V.cream);
  s += g(P(`M-10 ${H * 0.2} Q${W * 0.25} ${H * 0.14} ${W * 0.5} ${H * 0.2} T${W + 10} ${H * 0.2} L${W + 10} ${H * 0.82} Q${W * 0.75} ${H * 0.88} ${W * 0.5} ${H * 0.82} T-10 ${H * 0.82} Z`, M.lensBlue), "paperE");
  s += foodBits(W * 0.88, H * 0.5, 70, { n: 12, seed: 6 });
  s += rod(W * 0.66, H * 0.38, 120, 36, 6, { tail: 2 }) + rod(W * 0.42, H * 0.6, 200, 38, -3, { pinch: true }) + rod(W * 0.18, H * 0.4, 120, 36, 10, { tail: 1 }) + rod(W * 0.62, H * 0.68, 110, 34, -10, { tail: 1 });
  return doc(W, H, s);
}
/** Lựa chọn q4 (4:5, khung tròn nền xanh nước nhạt, cùng một vi khuẩn). */
function q4(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = circ(cx, cy, r + 4, M.lensBlue);
    if (kind === "food") s += foodBits(cx + r * 0.5, cy + 10, 70, { n: 12 }) + rod(cx - r * 0.25, cy, 180, 52, 0, { tail: 2 });
    if (kind === "split") s += rod(cx, cy, 330, 56, -12, { pinch: true });
    if (kind === "tiny") s += rod(cx, cy, 48, 15, -10);
    if (kind === "rod") s += rod(cx, cy - 60, 200, 56, 0) + g(rect(cx - 100, cy + 32, 200, 56, M.rod.deep, ' rx="28"'), "paperE") + rect(cx - 80, cy + 42, 150, 12, M.rod.face, ' rx="6"');
    if (kind === "water") {
      for (const [dy, w] of [[-r * 0.55, 0.7], [-r * 0.2, 0.9], [r * 0.4, 0.8], [r * 0.7, 0.5]]) s += rib(wave(cx - r * w, cy + dy, r * w * 2, 0, 10, 3, 18), 10, 10, "#C4DCDF", 6);
      s += rod(cx - 40, cy + 10, 180, 52, -8, { tail: 1 }) + g(rib([[cx + 70, cy - 80], [cx + 130, cy - 70], [cx + 180, cy - 92]], 18, 10, "#8A6440", 4) + rib([[cx + 120, cy - 72], [cx + 140, cy - 110]], 9, 5, "#8A6440", 4), "paperE");
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Ao (Dừng lại nghĩ khung tròn 3:2; câu q5)
function pondRound(cx, cy, r, { water = M.pond, dots = 0, dust = false, clearUnder = false, sunOn = true } = {}) {
  const wy = cy - r * 0.05;
  let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#EAF0E6");
  if (sunOn) s += sunDisc(cx + r * 0.45, cy - r * 0.55, r * 0.15);
  s += g(P(tornBand(cx - r - 20, cx + r + 20, wy - r * 0.18, cy + r + 20, 10, 4), V.grassTop), "paperFlat");
  s += g(ell(cx, wy + r * 0.32, r * 0.88, r * 0.42, water), "paperE");
  if (clearUnder) s += ell(cx + r * 0.1, wy + r * 0.34, r * 0.5, r * 0.24, M.waterClear);
  const rand = rng(7);
  let d = "";
  for (let i = 0; i < dots; i++) {
    const a = rand() * Math.PI * 2, k = Math.sqrt(rand());
    d += circ(cx + Math.cos(a) * r * 0.78 * k, wy + r * 0.32 + Math.sin(a) * r * 0.36 * k, 5 + rand() * 5, i % 3 ? M.pondLight : "#C3DC9E");
  }
  s += g(d, "paperCut");
  for (const [x, h] of [[-0.85, 0.3], [-0.7, 0.22], [0.78, 0.28]]) s += g(rib([[cx + x * r, wy + r * 0.2], [cx + x * r + 6, wy + r * 0.2 - r * h]], 10, 3, V.grassDeep, 4), "paperFlat");
  if (dust) {
    let c = "";
    for (let i = 0; i < 40; i++) c += circ(cx - r * 0.55 + rand() * r * 0.75, cy - r * 0.45 + rand() * r * 0.4 + i * 1.5, 5 + rand() * 6, i % 2 ? M.pondLight : "#BFD69A", ' opacity="0.9"');
    s += g(c, "paperCut");
    for (const dy of [-0.55, -0.4, -0.25]) s += g(rib(wave(cx - r * 0.95, cy + dy * r, r * 0.9, 12, 10, 1, 10), 12, 3, "#F7F2E4", 6), "paperFlat");
  }
  return s;
}
const think = (o) => () => roundWin(R32.W, R32.H, (cx, cy, r) => pondRound(cx, cy, r, o));

/** Lọ nhựa trong (cx, gy đáy, h cao); layer: chỉ lớp xanh mỏng trên mặt, nước dưới trong. */
function jar(cx, gy, h, { green = true, layer = false } = {}) {
  const w = h * 0.62;
  let s = g(rect(cx - w / 2, gy - h, w, h, "#D2E4E4", ` rx="${w * 0.14}"`), "paperE");
  if (layer) s += rect(cx - w / 2 + 8, gy - h * 0.78, w - 16, h * 0.74, M.waterClear, ` rx="${w * 0.1}"`) + rect(cx - w / 2 + 8, gy - h * 0.8, w - 16, h * 0.07, M.pondDeep, ' rx="4"');
  else s += rect(cx - w / 2 + 8, gy - h * 0.8, w - 16, h * 0.76, green ? M.pond : M.waterClear, ` rx="${w * 0.1}"`);
  s += g(rect(cx - w * 0.42, gy - h - 22, w * 0.84, 30, "#E9EEEC", ' rx="8"'), "paperFlat") + rect(cx - w * 0.36, gy - h * 0.72, w * 0.08, h * 0.56, "#FFFFFF", ' opacity="0.45"');
  return s;
}
function q5() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E6EEE2") + sunDisc(W * 0.86, H * 0.16, 44);
  s += g(P(tornBand(-20, W + 20, H * 0.44, H + 20, 10, 5), V.grassTop), "paperFlat");
  s += g(ell(W * 0.42, H * 0.7, W * 0.36, H * 0.17, M.pond), "paperE");
  const rand = rng(3);
  let d = "";
  for (let i = 0; i < 50; i++) d += circ(W * 0.42 + (rand() - 0.5) * W * 0.62, H * 0.7 + (rand() - 0.5) * H * 0.24, 4 + rand() * 4, M.pondLight);
  s += g(d, "paperCut") + jar(W * 0.86, H * 0.86, 240);
  for (const x of [0.06, 0.12, 0.7]) s += grassTuft(W * x, H * 0.56, 40);
  return doc(W, H, s);
}
/** Lựa chọn q5 (4:5): lọ nước ao ở trên, cảnh bằng chứng ở dưới. */
function q5opt(kind) {
  const { W, H } = R45;
  let s = jar(W * 0.5, H * 0.4, 300);
  s += g(rect(W * 0.08, H * 0.45, W * 0.84, 6, V.creamDeep, ' rx="3"'), "paperFlat");
  if (kind === "split") s += lensDisc(W * 0.5, H * 0.72, 190, (cx, cy) => alga(cx - 80, cy - 50, 34) + alga(cx + 70, cy - 70, 30) + alga(cx - 70, cy + 80, 30) + alga(cx + 50, cy + 50, 36, { split: true }));
  if (kind === "far") {
    s += g(P(`M-10 ${H} L-10 ${H * 0.72} Q${W * 0.3} ${H * 0.6} ${W * 0.6} ${H * 0.7} T${W + 10} ${H * 0.68} L${W + 10} ${H} Z`, V.grassTop), "paperE");
    s += g(P(`M-10 ${H} L-10 ${H * 0.86} Q${W * 0.5} ${H * 0.76} ${W + 10} ${H * 0.86} L${W + 10} ${H} Z`, V.grass), "paperE");
    s += g(ell(W * 0.66, H * 0.705, 44, 10, M.pond), "paperFlat");
  }
  if (kind === "same") for (const x of [0.2, 0.5, 0.8]) s += jar(W * x, H * 0.95, 240);
  if (kind === "float") s += jar(W * 0.5, H * 0.96, 300, { layer: true });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Thẻ Chơi và thẻ từ (vuông, nền kem; ba thẻ vi sinh vật cùng cỡ vòng sáng)
const LR = 360;
const lensCard = (inner) => () => card(SQ.W, SQ.H, lensDisc(SQ.W / 2, SQ.H / 2, LR, inner));
const bacteriumCard = lensCard((cx, cy) => rod(cx + 20, cy - 20, 220, 64, -12, { tail: 2 }) + rod(cx - 150, cy + 160, 130, 42, 30) + rod(cx + 170, cy + 170, 120, 40, -40) + rod(cx - 120, cy - 190, 110, 38, 18));
/** SK-147 (designer 09/12): thẻ Chơi mới "Con bò" (thay thẻ nấm men): cùng con bò nâu ở q2, đứng nhìn nghiêng trên cỏ. */
function cowCard() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#E8EFE2");
  s += g(P(tornBand(-20, W + 20, H * 0.62, H + 20, 8, 4), V.grassTop), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.76, H + 20, 7, 8), V.grass), "paperFlat");
  s += grassTuft(W * 0.08, H * 0.9, 60) + grassTuft(W * 0.92, H * 0.88, 54);
  s += cow(W * 0.36, H * 0.8, 1.3, { twoHorns: true, softNeck: true });
  return card(W, H, s);
}
/** SK-147 (designer 09/12): thẻ Chơi mới "Hạt cát" (thay thẻ tảo): một hạt cát vàng nâu giữa thẻ, vài hạt nhỏ hơn quanh nó. */
function sandCard() {
  const { W, H } = SQ;
  // Nền cát cả thẻ: hai dải cát chồng, vài chấm sẫm li ti; một hạt cát to trong, sáng, có cạnh (như tinh thể thạch anh), nhiều hạt nhỏ quanh.
  let s = rect(-5, -5, W + 10, H + 10, "#E8D6A8");
  s += g(P(tornBand(-20, W + 20, H * 0.5, H + 20, 9, 5), "#DCC590"), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.76, H + 20, 8, 9), "#CDB07A"), "paperFlat");
  const rand = rng(23);
  let dots = "";
  for (let i = 0; i < 70; i++) dots += circ(30 + rand() * (W - 60), 30 + rand() * (H - 60), 2 + rand() * 3.5, rand() < 0.5 ? "#B8935A" : "#F7EEDA", ' opacity="0.8"');
  s += dots;
  // Hạt có cạnh: đa giác thẳng, mặt sáng gần trong suốt (kem trắng ngả vàng), mặt nghiêng tối hơn, một vệt sáng; không bóng bầu dục.
  const grain = (x, y, r, rot, col) => {
    const pts = [[-1, 0.1], [-0.55, -0.72], [0.18, -0.95], [0.9, -0.38], [0.82, 0.5], [0.05, 0.92], [-0.7, 0.62]].map(([u, v]) => [x + u * r, y + v * r * 0.9]);
    const tf = ` transform="rotate(${rot} ${x} ${y})"`;
    const inner = [[-0.55, -0.72], [0.18, -0.95], [0.12, -0.05], [-0.4, 0.05]].map(([u, v]) => [x + u * r, y + v * r * 0.9]);
    const side = [[0.18, -0.95], [0.9, -0.38], [0.82, 0.5], [0.12, -0.05]].map(([u, v]) => [x + u * r, y + v * r * 0.9]);
    return g(P(poly(pts), col.deep, tf), "paperE") + P(poly(side), col.side, tf) + P(poly(inner), col.face, tf) + P(poly([[x - r * 0.45, y - r * 0.55], [x - r * 0.05, y - r * 0.7], [x - r * 0.1, y - r * 0.35]]), col.light, tf + ' opacity="0.9"');
  };
  const A = { face: "#FBF5E4", side: "#EAD9AE", deep: "#B99A5E", light: "#FFFFFF" };
  const B = { face: "#EBDDB8", side: "#D9BF8A", deep: "#BE9E64", light: "#FBF3DC" };
  s += grain(W * 0.5, H * 0.46, 200, -10, A);
  for (const [u, v, r, rot, k] of [[0.18, 0.74, 54, 20, 0], [0.78, 0.76, 48, -30, 1], [0.24, 0.22, 38, 50, 1], [0.8, 0.22, 44, 10, 0], [0.55, 0.88, 36, 0, 1], [0.12, 0.46, 30, -20, 1], [0.9, 0.5, 28, 35, 0], [0.4, 0.72, 26, -45, 1], [0.68, 0.64, 24, 15, 0]]) s += grain(W * u, H * v, r, rot, k ? B : A);
  return card(W, H, s);
}
function earthwormCard() {
  const { W, H } = SQ;
  let s = groundBand(W, H, H * 0.56, 4, V.soilLight) + g(P(tornBand(-20, W + 20, H * 0.62, H + 20, 8, 6), V.soil), "paperFlat");
  s += earthworm(wave(W * 0.08, H * 0.6, W * 0.84, -8, 80, 1.6, 26), 80);
  return card(W, H, s);
}
function ladybirdCard() {
  const { W, H } = SQ;
  let s = leaf(W * 0.12, H * 0.72, W * 0.85, H * 0.48, -22, D.leaf.a);
  s += ladybird(W * 0.56, H * 0.5, 5.2, { rot: -20 });
  return card(W, H, s);
}
/** Nền bảng 5:6: năm dải giấy; hai dải trên đất và lá, ba dải dưới có vòng sáng nhạt dần. */
function background() {
  const { W, H } = BG56;
  // SK-147 (09/12): chỉ dải cuối (vi khuẩn) là vòng kính; bò, giun, bọ rùa, hạt cát nhìn bằng mắt thường: giấy đất, lá, cát.
  const cols = ["#E8DCC0", "#D7E3C2", "#E4E3C6", "#EBDDB8", "#DDEAE7"];
  let s = "";
  cols.forEach((c, i) => {
    const y0 = (H / 5) * i - 10;
    s += g(P(tornBand(-20, W + 20, y0, y0 + H / 5 + 30, 7, 10 + i), c), "paperFlat");
    if (i === 4) s += g(circ(W * 0.5, y0 + H / 10 + 8, H * 0.075, mix(c, "#FFFFFF", 0.5)), "paperCut");
  });
  return doc(W, H, s, { bg: cols[0] });
}

// ---------------------------------------------------------------------------
// q2 (4:5 khung tròn): cùng con bò nâu
function q2(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2");
    const gy = cy + r * 0.5;
    s += g(P(tornBand(cx - r - 20, cx + r + 20, gy, cy + r + 20, 8, 3), V.grassTop), "paperFlat");
    if (kind === "sun") {
      s += sunDisc(cx + r * 0.35, cy - r * 0.62, r * 0.14);
      for (const dx of [-0.25, 0, 0.25]) s += P(`M${cx + r * 0.35} ${cy - r * 0.55} L${cx + dx * r - 26} ${cy - r * 0.05} L${cx + dx * r + 26} ${cy - r * 0.05} Z`, "#F7E6A6", ' opacity="0.6"');
    }
    const k = 0.95;
    s += cow(cx - r * 0.3, gy + 6, k, { graze: kind === "soil" || kind === "teeth" });
    const mx = cx - r * 0.3 + 300 * k, my = gy + 6 - 20 * k;
    if (kind === "microbes") {
      const bx = cx - r * 0.3, by = gy - 200 * k;
      s += g(ell(bx, by, 110 * k * 1.4, 70 * k * 1.4, "#F2D9C8"), "paperE");
      const rand = rng(5);
      let d = "";
      for (let i = 0; i < 14; i++) d += rib([[bx - 100 * k + rand() * 200 * k, by - 40 * k + rand() * 80 * k], [bx - 80 * k + rand() * 200 * k, by - 30 * k + rand() * 70 * k]], 8, 4, V.grass, 3);
      for (let i = 0; i < 40; i++) d += circ(bx + (rand() - 0.5) * 230 * k, by + (rand() - 0.5) * 140 * k, 4 + rand() * 2, M.rod.face);
      s += g(d, "paperCut");
    }
    if (kind === "teeth") {
      s += g(ell(mx - 6, my + 14, 40, 24, "#B86A5A"), "paperE") + g(rect(mx - 40, my + 2, 66, 14, "#FBF8F0", ' rx="3"') + rect(mx - 36, my + 18, 60, 10, "#EDE7D8", ' rx="2"'), "paperCut");
      s += g(rib([[mx - 8, my + 4], [mx + 30, my - 20]], 8, 3, V.grass) + rib([[mx - 4, my + 6], [mx + 34, my - 2]], 8, 3, V.grassDeep) + rib([[mx - 6, my + 8], [mx + 28, my + 22]], 8, 3, V.grass), "paperFlat");
    }
    if (kind === "soil") {
      s += g(rib([[mx - 4, my + 20], [mx + 6, my - 10]], 10, 3, V.grass) + rib([[mx + 6, my + 20], [mx + 24, my - 8]], 10, 3, V.grassDeep) + rib([[mx, my + 20], [mx - 12, my - 6]], 10, 3, V.grass), "paperFlat");
      s += g(P(`M${mx - 26} ${my + 18} Q${mx} ${my + 8} ${mx + 30} ${my + 18} Q${mx + 26} ${my + 44} ${mx} ${my + 46} Q${mx - 24} ${my + 42} ${mx - 26} ${my + 18} Z`, V.soil), "paperE");
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// q3 thẻ từ có hình (vuông, cùng khung với arrange_bacterium)
const seedsCard = lensCard((cx, cy) => seed(cx - 90, cy - 60, 80, "bean", { col: "#9A6A44" }) + seed(cx + 110, cy - 10, 84, "bean", { col: "#8C5E3C", rot: 40 }) + seed(cx - 20, cy + 140, 78, "bean", { col: "#A57650", rot: -30 }));
const antsCard = lensCard((cx, cy) => ant(cx - 60, cy - 90, 3.2, -20) + ant(cx + 60, cy + 110, 3, 160));
const crystalsCard = lensCard((cx, cy) => saltCrystals(cx, cy + 90, 2.1, 4));

function vocabMicroscope() {
  const { W, H } = Q43;
  let s = g(P(tornBand(-20, W + 20, H * 0.84, H + 20, 5, 3), V.creamDeep), "paperFlat");
  s += microscope(W * 0.5, H * 0.86, 560);
  return card(W, H, s);
}

const N = (k) => `${L}.${k}`;
await run([
  [N("learn.read.read_p4"), readP4],
  [N("learn.read.read_think_algae"), think({ dots: 70 })],
  [N("learn.read.read_think_dust"), think({ water: M.waterClear, dust: true, clearUnder: false })],
  [N("learn.read.read_think_itself"), think({ water: M.pond, dots: 0 })],
  [N("arrange.arrange_cow"), cowCard],
  [N("arrange.arrange_earthworm"), earthwormCard],
  [N("arrange.arrange_bacterium"), bacteriumCard],
  [N("arrange.arrange_ladybird"), ladybirdCard],
  [N("arrange.arrange_sand"), sandCard],
  [N("arrange.background_image"), background],
  [N("q2.q2_microbes"), () => q2("microbes")],
  [N("q2.q2_teeth"), () => q2("teeth")],
  [N("q2.q2_sun"), () => q2("sun")],
  [N("q2.q2_soil"), () => q2("soil")],
  [N("q3.q3_seeds"), seedsCard],
  [N("q3.q3_insects"), antsCard],
  [N("q3.q3_crystals"), crystalsCard],
  [N("q4.q4_food"), () => q4("food")],
  [N("q4.q4_split"), () => q4("split")],
  [N("q4.q4_tiny"), () => q4("tiny")],
  [N("q4.q4_rod"), () => q4("rod")],
  [N("q4.q4_water"), () => q4("water")],
  [N("q5"), q5],
  [N("q5.q5_split"), () => q5opt("split")],
  [N("q5.q5_far"), () => q5opt("far")],
  [N("q5.q5_same"), () => q5opt("same")],
  [N("q5.q5_float"), () => q5opt("float")],
  [N("open_response.open"), openStrip],
  [N("vocab.microscope"), vocabMicroscope],
]);
