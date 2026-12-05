// SK-107 (designer 2, 05/12): hình giấy cắt bài 6 "Xếp nhóm vi sinh vật" (Nấm, vi khuẩn, tảo tí hon)
// (content/scientist/da-dang-su-song/06-xep-nhom-vi-sinh-vat.md, brief "[hình vẽ]"; mảnh riêng ở kit58.mjs).
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai6.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, BG56, V, T, D, M, doc, card, roundWin, g, P, circ, ell, rect, rng, mix, tornBand,
  lensDisc, rod, spiral, yeast, alga, diatom, diatomBoat, cellRound, mouldThreads, bubbles, leaf, log, stone, mossCushion,
  saltCrystals, yoghurtGlass, milkJug, sunDisc, wave, rib, goose, groundBand, leafyTree, cow, sparrow, mushroom, deer, run,
} from "./kit58.mjs";

const L = "xep-nhom-vi-sinh-vat";
const BROWN = ["#A97A48", "#8E6236", "#B98A52", "#7E5A34"];

// ---------------------------------------------------------------------------
// Mảnh chung
/** Lá rụng nâu (mục: có sợi mốc trắng, lỗ thủng, chấm cam li ti). */
function deadLeaf(x, y, Lh, deg, { col = BROWN[0], rot = false, mould = false, dots = false, seed = 3 } = {}) {
  let s = leaf(x, y, Lh, Lh * 0.5, deg, col, { holes: rot ? 3 : 0, edge: rot ? "#6E5236" : null });
  const a = (deg * Math.PI) / 180;
  const cx = x + Math.cos(a) * Lh * 0.5, cy = y + Math.sin(a) * Lh * 0.5;
  if (mould) s += mouldThreads(cx, cy, Lh * 0.32, { n: 6, seed, w: Math.max(3, Lh * 0.02) });
  if (dots) {
    const rand = rng(seed + 9);
    let d = "";
    for (let i = 0; i < 14; i++) d += circ(cx + (rand() - 0.5) * Lh * 0.6, cy + (rand() - 0.5) * Lh * 0.3, Lh * 0.012 + 1.5, M.rod.face);
    s += g(d, "paperCut");
  }
  return s;
}
/** Lớp lá rụng trên nền rừng (dải lá nhỏ). */
function litter(x0, x1, y, n, { size = 60, seed = 5, rotten = 0 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += deadLeaf(x0 + rand() * (x1 - x0), y + (rand() - 0.5) * size * 0.5, size * (0.8 + rand() * 0.4), rand() * 360, { col: BROWN[i % 4], rot: i < rotten });
  return s;
}
/** Mặt cắt đất: lớp mùn sẫm trên, đất nâu dưới; specks: chấm vàng (chất dinh dưỡng). */
function soilSection(x0, x1, y0, y1, { specks = 0, seed = 4, humus = true } = {}) {
  let s = g(P(tornBand(x0 - 20, x1 + 20, y0, y1 + 20, 6, seed), D.soil), "paperFlat");
  if (humus) s += g(P(tornBand(x0 - 20, x1 + 20, y0 - 4, y0 + (y1 - y0) * 0.22, 6, seed + 1), "#4E3A28"), "paperFlat");
  const rand = rng(seed + 3);
  let d = "";
  for (let i = 0; i < specks; i++) d += circ(x0 + rand() * (x1 - x0), y0 + (y1 - y0) * (0.15 + rand() * 0.8), 6 + rand() * 6, "#E8C35A");
  return s + g(d, "paperCut");
}
/** Rễ cây toả trong đất từ (x,y). */
function roots(x, y, len, n = 7, seed = 6) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = 30 + (120 / (n - 1)) * i + (rand() - 0.5) * 10;
    s += rib(wave(x, y, len * (0.6 + rand() * 0.4), a, len * 0.05, 1.2, 8), len * 0.06, len * 0.012, "#D9C3A0", 6);
  }
  return g(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// w2 lựa chọn (4:5 khung tròn)
function w2(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    if (kind === "cell") return lensDisc(cx, cy, r * 0.9, (x, y) => cellRound(x, y, r * 0.42));
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, V.cream);
    const rand = rng(kind.length);
    if (kind === "bones") s += g(ell(cx, cy + r * 0.1, r * 0.8, r * 0.55, V.creamDeep), "paperFlat");
    if (kind === "bones") for (let i = 0; i < 11; i++) {
      const x = cx + (rand() - 0.5) * r * 0.9, y = cy + (rand() - 0.5) * r * 0.7, a = rand() * 180, l = 130 + rand() * 90;
      s += g(`<g transform="translate(${x} ${y}) rotate(${a})">${rect(-l / 2, -12, l, 24, M.bone, ' rx="12"')}${circ(-l / 2, -12, 17, M.bone)}${circ(-l / 2, 12, 17, M.bone)}${circ(l / 2, -12, 17, M.bone)}${circ(l / 2, 12, 17, M.bone)}</g>`, "paperE");
    }
    if (kind === "sand") for (let i = 0; i < 9; i++) {
      const x = cx + (rand() - 0.5) * r * 1.1, y = cy + (rand() - 0.5) * r * 0.9, k = 60 + rand() * 40;
      s += g(P(`M${x - k} ${y} L${x - k * 0.3} ${y - k * 0.8} L${x + k * 0.8} ${y - k * 0.4} L${x + k * 0.6} ${y + k * 0.6} L${x - k * 0.4} ${y + k * 0.7} Z`, i % 2 ? M.sand : M.sandDeep), "paperE");
    }
    if (kind === "leaves") {
      s += rib([[cx - r * 0.5, cy + r * 0.5], [cx, cy], [cx + r * 0.3, cy - r * 0.4]], 22, 10, V.bark, 6);
      for (let i = 0; i < 7; i++) {
        const t = i / 6, bx = cx - r * 0.5 + t * r * 0.8, by = cy + r * 0.5 - t * r * 0.9;
        s += leaf(bx, by, 190, 100, i % 2 ? -70 : 160, i % 2 ? D.leaf.a : D.leaf.c);
      }
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Ba vòng vi sinh vật (đoạn 1)
const bacteriaIn = (cx, cy) => rod(cx - 40, cy - 50, 120, 38, -20) + rod(cx + 50, cy + 30, 110, 36, 30) + circ(cx - 50, cy + 60, 24, M.rod.face) + circ(cx + 30, cy - 80, 22, M.rod.face) + circ(cx - 70, cy + 10, 18, M.rod.deep);
const fungiIn = (cx, cy) => mouldThreads(cx - 30, cy - 60, 90, { n: 5, seed: 4, w: 6, col: "#FFFFFF" }) + yeast(cx - 30, cy + 40, 46, 0, { bud: true }) + yeast(cx + 60, cy - 10, 38, 40);
const algaeIn = (cx, cy) => diatom(cx - 30, cy - 30, 72) + alga(cx + 60, cy + 60, 36) + alga(cx - 60, cy + 80, 28) + alga(cx + 80, cy - 70, 22);
function readP1() {
  const { W, H } = R32;
  let s = "";
  [bacteriaIn, fungiIn, algaeIn].forEach((f, i) => { s += lensDisc(W * (0.18 + i * 0.32), H * 0.5, 150, f); });
  return card(W, H, s);
}
/** Cây, bò, chim giữa rất nhiều chấm vi sinh vật nhỏ. */
function manyHelpers(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#E9EFE4");
  const gy = H * 0.66;
  s += soilSection(-10, W + 10, gy, H, { specks: 0, humus: false });
  s += g(P(tornBand(-20, W + 20, gy - 16, gy + 14, 6, 3), V.grassTop), "paperFlat");
  s += roots(W * 0.24, gy + 6, H * 0.3, 8);
  s += leafyTree(W * 0.24, gy, H * 0.62, 4);
  s += cow(W * 0.6, gy + 4, 0.55);
  s += sparrow(W * 0.88, gy - 4, 1.1);
  const rand = rng(11);
  let d = "";
  const cols = [M.rod.face, "#E8C35A", "#A9CE84", "#F4C99B"];
  for (let i = 0; i < 160; i++) {
    const x = rand() * W, y = rand() < 0.45 ? gy + 20 + rand() * (H - gy - 30) : rand() * gy * 0.95;
    d += circ(x, y, 3 + rand() * 4, cols[i % 4], ' opacity="0.95"');
  }
  return s + g(d, "paperCut");
}
const readP5 = () => doc(R32.W, R32.H, manyHelpers(R32.W, R32.H));

// Dừng lại nghĩ: góc rừng dưới gốc cây (khung tròn 3:2)
function forestCorner(cx, cy, r, kind) {
  let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E6EEE0");
  const gy = cy + r * 0.25;
  s += g(rect(cx - r * 0.55, cy - r - 10, r * 0.28, gy - cy + r + 14, V.bark), "paperE") + g(ell(cx - r * 0.3, cy - r * 0.95, r * 0.8, r * 0.4, D.forestBack), "paperE");
  s += g(P(tornBand(cx - r - 20, cx + r + 20, gy, cy + r + 20, 6, 5), kind === "wind" ? D.soilLight : D.litter), "paperFlat");
  if (kind === "decompose") {
    const rand = rng(4);
    for (let i = 0; i < 7; i++) s += deadLeaf(cx - r * 0.7 + i * r * 0.22, gy + 20 + rand() * r * 0.35, 90, rand() * 60 - 30 + (i % 2) * 180, { col: i % 2 ? "#6E4E30" : "#8E6236", rot: true, mould: i % 2 === 0, seed: i });
  }
  if (kind === "wind") {
    const rand = rng(6);
    for (let i = 0; i < 9; i++) s += deadLeaf(cx - r * 0.3 + rand() * r * 1.1, cy - r * 0.7 + rand() * r * 0.8, 70, rand() * 360, { col: BROWN[i % 4] });
    for (const dy of [-0.5, -0.25, 0]) s += g(rib(wave(cx - r * 0.95, cy + dy * r, r * 1.2, -12, 12, 1, 10), 12, 3, "#F7F2E4", 6), "paperFlat");
  }
  if (kind === "animals") {
    s += litter(cx - r * 0.9, cx + r * 0.9, gy + 40, 12, { size: 60, seed: 3 });
    s += deer(cx + r * 0.1, gy + r * 0.35, 0.62, { dir: 1, headUp: false });
  }
  return s;
}
const think = (kind) => () => roundWin(R32.W, R32.H, (cx, cy, r) => forestCorner(cx, cy, r, kind));

// ---------------------------------------------------------------------------
// Chơi cycle: năm thẻ cùng cây, cùng nền rừng (vuông)
function cycleCard(kind) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#E8EFE2");
  const gy = H * 0.62;
  if (kind === "leaf" || kind === "fall") {
    s += g(rect(W * 0.04, -10, 70, gy + 20, V.bark), "paperE");
    s += g(P(tornBand(-20, W + 20, gy, H + 20, 6, 3), D.litter), "paperFlat") + litter(W * 0.1, W * 0.95, gy + 120, 8, { size: 90 });
    if (kind === "leaf") {
      s += g(rib([[W * 0.08, H * 0.28], [W * 0.5, H * 0.24], [W * 0.92, H * 0.14]], 30, 12, V.bark, 6), "paperE");
      s += leaf(W * 0.48, H * 0.25, 360, 190, 70, D.leaf.a) + leaf(W * 0.8, H * 0.17, 140, 70, -40, D.leaf.c);
    } else {
      s += g(rib([[W * 0.08, H * 0.12], [W * 0.6, H * 0.08], [W * 1.02, H * 0.02]], 24, 10, V.bark, 6), "paperE");
      s += leaf(W * 0.36, H * 0.32, 320, 170, 30, "#C99A3E") + rib(wave(W * 0.18, H * 0.2, 160, 20, 10, 1, 8), 8, 2, "#F7F2E4", 6);
    }
  }
  if (kind === "decompose") {
    s += g(P(tornBand(-20, W + 20, H * 0.18, H + 20, 6, 3), D.litter), "paperFlat") + litter(-50, W + 50, H * 0.25, 6, { size: 90, seed: 8 });
    s += deadLeaf(W * 0.1, H * 0.6, W * 0.82, -18, { col: "#8E6236", rot: true, mould: true, dots: true, seed: 5 });
  }
  if (kind === "soil" || kind === "roots") {
    s += g(rect(-5, -5, W + 10, H * 0.18, "#E8EFE2"), "paperFlat");
    s += soilSection(-10, W + 10, H * 0.16, H, { specks: kind === "soil" ? 34 : 0, seed: 7 });
    if (kind === "roots") {
      s += g(rect(W * 0.46, -10, 80, H * 0.22, V.bark), "paperE");
      s += roots(W * 0.5, H * 0.2, H * 0.75, 9);
      const rand = rng(12);
      let d = "";
      for (let i = 0; i < 26; i++) { const a = (30 + rand() * 120) * Math.PI / 180, k = 120 + rand() * 480; d += circ(W * 0.5 + Math.cos(a) * k, H * 0.2 + Math.sin(a) * k * 0.9, 8 + rand() * 4, "#E8C35A"); }
      s += g(d, "paperCut");
    }
  }
  return doc(W, H, s);
}
function background() {
  const { W, H } = BG56;
  let s = rect(-5, -5, W + 10, H + 10, "#EEF2EA");
  const gy = H * 0.6;
  s += g(P(tornBand(-20, W + 20, gy + 30, H + 20, 6, 4), mix(D.soil, "#FFFFFF", 0.45)), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy, gy + 50, 6, 6), mix(D.litter, "#FFFFFF", 0.35)), "paperFlat");
  s += `<g opacity="0.55">${roots(W * 0.5, gy + 40, H * 0.32, 9)}</g>`;
  s += `<g opacity="0.7">${leafyTree(W * 0.5, gy + 10, H * 0.58, 5)}</g>`;
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// q1 lựa chọn (4:5, khung tròn, vòng sáng)
function q1(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    if (kind === "moss") return rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2") + stone(cx, cy + r * 0.45, r * 1.3, r * 0.6) + mossCushion(cx, cy + r * 0.0, r * 1.0, r * 0.4);
    return lensDisc(cx, cy, r * 0.92, (x, y) => {
      if (kind === "yeast") return yeast(x - 80, y - 60, 70, -20, { bud: true }) + yeast(x + 80, y - 30, 62, 30) + yeast(x - 20, y + 90, 66, 10, { bud: true }) + yeast(x + 110, y + 110, 48, 60);
      if (kind === "alga") { let s = ""; for (let i = 0; i < 6; i++) s += alga(x - 190 + i * 76, y + Math.sin(i) * 30, 40); return s; }
      if (kind === "bacterium") return spiral(x - 40, y - 80, 220, 22, -15) + spiral(x + 60, y + 40, 200, 20, 20) + spiral(x - 60, y + 130, 150, 18, -5);
      return "";
    });
  });
}

// ---------------------------------------------------------------------------
// q2: khúc gỗ đổ; thẻ từ có hình (vuông)
function q2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E6EEE0") + g(ell(W * 0.5, -40, W * 0.7, H * 0.3, D.forestBack), "paperE");
  const gy = H * 0.78;
  s += g(P(tornBand(-20, W + 20, gy - 20, H + 20, 6, 3), D.litter), "paperFlat");
  s += log(W * 0.1, W * 0.86, gy, 110, { moss: true });
  s += mouldThreads(W * 0.3, gy - 110, 70, { n: 6, seed: 3, w: 5, col: "#FBF8F0" });
  s += mushroom(W * 0.52, gy - 208, 90) + mushroom(W * 0.6, gy - 214, 70, { lean: 6 }) + mushroom(W * 0.7, gy - 210, 80, { lean: -4 });
  return doc(W, H, s);
}
function bank(kind) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#E8EFE2");
  const gy = H * 0.72;
  if (kind === "decompose") {
    s += g(P(tornBand(-20, W + 20, gy, H + 20, 6, 3), D.litter), "paperFlat");
    s += log(W * 0.08, W * 0.55, gy, 120, {});
    s += log(W * 0.42, W * 0.95, gy, 110, { rotten: true, seed: 5 });
    s += mouldThreads(W * 0.4, gy - 140, 110, { n: 7, seed: 9, w: 6, col: "#FBF8F0" });
  }
  if (kind === "germinate") {
    s += soilSection(-10, W + 10, H * 0.36, H, { humus: false, seed: 5 });
    const bx = W * 0.5, by = H * 0.6;
    s += g(rib(wave(bx, by + 20, H * 0.32, 92, 12, 1, 8), 22, 6, "#F1E8D2", 6), "paperFlat");
    s += g(rib([[bx + 10, by - 40], [bx + 20, H * 0.3], [bx + 10, H * 0.18]], 22, 14, D.leaf.b, 6), "paperE") + leaf(bx + 10, H * 0.2, 150, 80, -40, D.leaf.c) + leaf(bx + 10, H * 0.2, 150, 80, 220, D.leaf.a);
    s += g(ell(bx, by, 90, 64, "#E8D7A6"), "paperE") + P(`M${bx - 80} ${by - 20} L${bx + 10} ${by - 70} L${bx + 30} ${by - 40} Z`, "#D9C08A");
  }
  if (kind === "evaporate") {
    s += g(P(tornBand(-20, W + 20, gy - 40, H + 20, 6, 3), D.soilLight), "paperFlat") + sunDisc(W * 0.74, H * 0.2, 90);
    s += g(ell(W * 0.44, gy + 60, W * 0.32, 60, "#9CC3CC"), "paperE") + ell(W * 0.4, gy + 52, W * 0.2, 28, "#C4DCDF");
    for (const dx of [-0.16, 0, 0.16]) s += g(rib(wave(W * (0.44 + dx), gy, 260, -90, 26, 1.5, 12), 26, 6, "#F7F4EC"), "paperFlat");
  }
  if (kind === "migrate") {
    s = rect(-5, -5, W + 10, H + 10, "#DDE9EC");
    s += g(P(`M-10 ${H} L-10 ${H * 0.72} Q${W * 0.3} ${H * 0.58} ${W * 0.6} ${H * 0.7} T${W + 10} ${H * 0.66} L${W + 10} ${H} Z`, V.grassTop), "paperE");
    const pts = [[0.5, 0.2], [0.42, 0.28], [0.34, 0.36], [0.26, 0.44], [0.58, 0.28], [0.66, 0.36], [0.74, 0.44]];
    for (const [x, y] of pts) s += goose(W * x, H * y, 1.5, -1);
  }
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// q4 lựa chọn (4:5 khung tròn): năm cảnh
function q4(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2");
    if (kind === "leaves") {
      s += g(rect(cx - r, cy - r, 2 * r, 2 * r, D.litter), "paperFlat");
      for (let i = 0; i < 4; i++) s += deadLeaf(cx - r * 0.6 + (i % 2) * r * 0.5, cy - r * 0.5 + i * r * 0.32, r * 0.9, -20 + i * 15, { col: BROWN[i], rot: true, mould: true, dots: true, seed: i + 2 });
    }
    if (kind === "oxygen") {
      s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8F0EE") + sunDisc(cx + r * 0.4, cy - r * 0.6, r * 0.14);
      s += g(rect(cx - r - 4, cy - r * 0.25, 2 * r + 8, r * 1.4, "#7FB0BA"), "paperE");
      for (const dx of [-0.3, 0.05, 0.4]) s += P(`M${cx + dx * r - 20} ${cy - r * 0.25} L${cx + dx * r + 20} ${cy - r * 0.25} L${cx + dx * r + 60} ${cy + r} L${cx + dx * r - 10} ${cy + r} Z`, "#A9CFD2", ' opacity="0.6"');
      const rand = rng(3);
      let d = "";
      for (let i = 0; i < 70; i++) d += circ(cx + (rand() - 0.5) * r * 1.9, cy - r * 0.15 + rand() * r * 1.1, 4 + rand() * 4, i % 2 ? "#A9CE84" : M.diatom.face);
      s += g(d, "paperCut") + bubbles([[cx - 60, cy + 20], [cx - 50, cy - 40], [cx + 70, cy + 60], [cx + 80, cy - 10], [cx + 10, cy + 150]], 12);
    }
    if (kind === "yoghurt") s += g(rect(cx - r, cy + r * 0.45, 2 * r, r, "#D9BC8E"), "paperFlat") + yoghurtGlass(cx - r * 0.25, cy + r * 0.5, 260) + milkJug(cx + r * 0.35, cy + r * 0.5, 300);
    if (kind === "salt") {
      s += g(P(tornBand(cx - r - 20, cx + r + 20, cy + r * 0.3, cy + r + 20, 8, 4), M.sand), "paperFlat");
      s += g(P(`M${cx - r - 10} ${cy - r * 0.2} Q${cx - r * 0.5} ${cy - r * 0.4} ${cx} ${cy - r * 0.2} T${cx + r + 10} ${cy - r * 0.2} L${cx + r + 10} ${cy + r * 0.35} Q${cx} ${cy + r * 0.5} ${cx - r - 10} ${cy + r * 0.3} Z`, "#7FB0BA"), "paperE");
      s += g(P(`M${cx - r - 10} ${cy + r * 0.22} Q${cx - r * 0.4} ${cy + r * 0.05} ${cx + r * 0.1} ${cy + r * 0.25} T${cx + r + 10} ${cy + r * 0.22} L${cx + r + 10} ${cy + r * 0.36} Q${cx} ${cy + r * 0.46} ${cx - r - 10} ${cy + r * 0.34} Z`, "#F2F4EF"), "paperFlat");
      s += saltCrystals(cx, cy + r * 0.75, 1.6, 4);
    }
    if (kind === "green") {
      s += sunDisc(cx + r * 0.5, cy - r * 0.55, r * 0.14) + g(rib([[cx - r, cy + r * 0.4], [cx, cy + r * 0.1], [cx + r * 0.6, cy - r * 0.1]], 20, 10, V.bark, 6), "paperE");
      for (let i = 0; i < 8; i++) { const t = i / 7; s += leaf(cx - r * 0.8 + t * r * 1.3, cy + r * 0.35 - t * r * 0.45, 150, 76, i % 2 ? -70 : 70, i % 3 ? D.leaf.a : D.leaf.c); }
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// q5: rừng nhỏ ba cây
function forest3(W, H, { kind = "base" } = {}) {
  const grey = kind === "oxygen";
  let s = rect(-5, -5, W + 10, H + 10, grey ? "#A8AEB0" : "#E6EEE4");
  if (grey) s += g(ell(W * 0.3, H * 0.1, W * 0.4, H * 0.1, "#8E9497") + ell(W * 0.75, H * 0.14, W * 0.35, H * 0.09, "#969C9F"), "paperFlat");
  const gy = H * 0.76;
  s += g(P(tornBand(-20, W + 20, gy, H + 20, 6, 3), kind === "faster" ? D.soilLight : D.litter), "paperFlat");
  const pale = { leaf: "#A9B98A", deep: "#8C9C70", light: "#C2CEA4" };
  const thick = { leaf: "#557F3A", deep: "#3F6A2E", light: "#6F9A45" };
  [0.2, 0.5, 0.8].forEach((x, i) => {
    const h = kind === "faster" ? Math.min(H * 0.62, W * 0.62) : Math.min(H * 0.5, W * 0.5);
    s += leafyTree(W * x, gy, h, 3 + i, kind === "pile" ? pale : kind === "faster" ? thick : undefined);
  });
  if (kind === "pile") {
    const rand = rng(5);
    let p = "";
    for (let i = 0; i < 3; i++) p += P(`M${W * (0.2 + i * 0.3) - W * 0.16} ${gy + 6} Q${W * (0.2 + i * 0.3)} ${gy - H * 0.28} ${W * (0.2 + i * 0.3) + W * 0.16} ${gy + 6} Z`, BROWN[i]);
    s += g(p, "paperE") + litter(0, W, gy - H * 0.08, 30, { size: Math.min(W, H) * 0.07, seed: 4 });
  } else if (kind !== "faster") s += litter(0, W, gy + H * 0.04, 16, { size: Math.min(W, H) * 0.06, seed: 6 });
  return s;
}
const q5 = () => doc(Q43.W, Q43.H, forest3(Q43.W, Q43.H));
const q5opt = (kind) => () => doc(R45.W, R45.H, forest3(R45.W, R45.H, { kind }));

// ---------------------------------------------------------------------------
// Câu mở 5:2: mốc trên lá · nấm men · nấm mũ trên khúc gỗ
function openThree() {
  const { W, H } = R52;
  let s = "";
  const pw = W / 3;
  s += g(rect(14, 14, pw - 28, H - 28, "#E3D3B4", ' rx="12"'), "paperFlat");
  s += deadLeaf(pw * 0.12, H * 0.55, pw * 0.78, -10, { col: "#8E6236" });
  const rand = rng(4);
  let m = "";
  for (let i = 0; i < 22; i++) m += circ(pw * 0.45 + (rand() - 0.5) * pw * 0.35, H * 0.5 + (rand() - 0.5) * H * 0.22, 10 + rand() * 9, i % 3 ? M.mouldBlue : "#F4F1E8");
  s += g(m, "paperCut");
  s += lensDisc(W * 0.5, H * 0.5, H * 0.4, (cx, cy) => yeast(cx - 40, cy - 20, 44, -10, { bud: true }) + yeast(cx + 50, cy + 30, 38, 30, { bud: true }) + yeast(cx - 20, cy + 70, 30, 0));
  s += g(rect(2 * pw + 14, 14, pw - 28, H - 28, "#DCE6D4", ' rx="12"'), "paperFlat");
  s += log(2 * pw + 30, 3 * pw - 30, H * 0.86, 56, { moss: true });
  s += mushroom(2 * pw + pw * 0.4, H * 0.86 - 106, 120) + mushroom(2 * pw + pw * 0.62, H * 0.86 - 108, 90, { lean: 5 });
  return card(W, H, s);
}

const N = (k) => `${L}.${k}`;
await run([
  [N("w2.w2_cell"), () => w2("cell")],
  [N("w2.w2_bones"), () => w2("bones")],
  [N("w2.w2_sand"), () => w2("sand")],
  [N("w2.w2_leaves"), () => w2("leaves")],
  [N("learn.read.read_p1"), readP1],
  [N("learn.read.read_p5"), readP5],
  [N("learn.read.read_think_decompose"), think("decompose")],
  [N("learn.read.read_think_wind"), think("wind")],
  [N("learn.read.read_think_animals"), think("animals")],
  [N("arrange.arrange_leaf"), () => cycleCard("leaf")],
  [N("arrange.arrange_soil"), () => cycleCard("soil")],
  [N("arrange.arrange_decompose"), () => cycleCard("decompose")],
  [N("arrange.arrange_roots"), () => cycleCard("roots")],
  [N("arrange.arrange_fall"), () => cycleCard("fall")],
  [N("arrange.background_image"), background],
  [N("q1.q1_yeast"), () => q1("yeast")],
  [N("q1.q1_alga"), () => q1("alga")],
  [N("q1.q1_bacterium"), () => q1("bacterium")],
  [N("q1.q1_moss"), () => q1("moss")],
  [N("q2"), q2],
  [N("q2.q2_decompose"), () => bank("decompose")],
  [N("q2.q2_germinate"), () => bank("germinate")],
  [N("q2.q2_evaporate"), () => bank("evaporate")],
  [N("q2.q2_migrate"), () => bank("migrate")],
  [N("q4.q4_leaves"), () => q4("leaves")],
  [N("q4.q4_oxygen"), () => q4("oxygen")],
  [N("q4.q4_yoghurt"), () => q4("yoghurt")],
  [N("q4.q4_salt"), () => q4("salt")],
  [N("q4.q4_green"), () => q4("green")],
  [N("q5"), q5],
  [N("q5.q5_pile"), q5opt("pile")],
  [N("q5.q5_faster"), q5opt("faster")],
  [N("q5.q5_oxygen"), q5opt("oxygen")],
  [N("q5.q5_nothing"), q5opt("base")],
  [N("open_response.open"), openThree],
]);
