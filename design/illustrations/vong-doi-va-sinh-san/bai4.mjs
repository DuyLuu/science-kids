// SK-106 (designer 1, 04/12, lượt 7): hình giấy cắt bài 4 "Con vật mang thai bao lâu?"
// (content/scientist/vong-doi-va-sinh-san/04-con-vat-mang-thai-bao-lau.md, brief "[hình vẽ]"). Không ví dụ người.
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai4.mjs [--repo] [lọc]
import {
  SQ, R45, R32, R52, V, T, doc, roundWin, g, P, rect, ell, circ, r2, rng, mix, tornBand, taperRibbon,
  chicksInNest, nest, songbird, worm, milkDrop, eggShells, twig, giraffe, wildebeest, zebra, rabbit, birdOnNest,
  pondScene, waterVeil, nymph, acaciaTree, savanna, meadow, run,
} from "./kit14.mjs";

const L = "con-vat-mang-thai-bao-lau";

function groundBand(W, y0, y1, { col = "#D9C99A", deep = "#BFAE7C", seed = 4 } = {}) {
  return g(P(tornBand(-20, W + 20, y0 - 4, y1, 7, seed), deep), "paperFlat") + g(P(tornBand(-20, W + 20, y0 + 8, y1, 6, seed + 3), col), "paperFlat");
}

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, cùng tổ trên cành, cùng nền): bố mẹ mớm sâu · giọt sữa cạnh tổ · chim non một mình dưới đất · nửa vỏ có lòng đỏ.
function w2(kind) {
  const { W, H } = R45;
  const gy = H * 0.84, ny = H * 0.52, nx = W * 0.46, nw = 330;
  let s = groundBand(W, gy, H + 20);
  s += twig(-30, ny + 6, W + 30, ny - 24, { w: 30, leaves: 3, seed: 7 });
  if (kind === "alone") {
    s += nest(nx, ny + 6, nw);
    s += bareChick(W * 0.58, gy + 34, 1.3);
    return doc(W, H, s);
  }
  s += chicksInNest(nx, ny + 6, nw, { n: 3, kind: "bare" });
  if (kind === "parents") {
    s += songbird(nx + 150, ny - 104, 1.9, { dir: -1 });
    const bx = nx + 150 - 62 * 1.9, by = ny - 104 - 66 * 1.9;
    s += worm([[bx + 4, by + 2], [bx - 22, by + 12], [bx - 38, by + 4]], 11);
  } else if (kind === "milk") s += milkDrop(W * 0.84, ny - 90, 52);
  else s += yolkShell(W * 0.82, ny - 30, 56);
  return doc(W, H, s);
}
/** Chim non trụi lông nằm (thân hồng, đầu to, mắt nhắm, mỏ vàng). */
function bareChick(x, y, s) {
  const c = V.bare;
  let o = g(ell(x, y - 30 * s, 62 * s, 34 * s, c.face), "paperE");
  o += g(P(`M${r2(x - 20 * s)} ${r2(y - 50 * s)} Q${r2(x - 4 * s)} ${r2(y - 70 * s)} ${r2(x + 18 * s)} ${r2(y - 48 * s)} Z`, c.deep), "paperCut");
  o += g(circ(x + 62 * s, y - 40 * s, 30 * s, c.face), "paperE");
  o += g(P(`M${r2(x + 86 * s)} ${r2(y - 44 * s)} L${r2(x + 116 * s)} ${r2(y - 36 * s)} L${r2(x + 86 * s)} ${r2(y - 28 * s)} Z`, c.beak), "paperFlat");
  o += g(P(`M${r2(x + 60 * s)} ${r2(y - 46 * s)} Q${r2(x + 70 * s)} ${r2(y - 40 * s)} ${r2(x + 80 * s)} ${r2(y - 46 * s)} Q${r2(x + 70 * s)} ${r2(y - 43 * s)} ${r2(x + 60 * s)} ${r2(y - 46 * s)} Z`, c.deep), "paperCut");
  return o;
}
/** Nửa vỏ trứng ngửa có ít lòng đỏ bên trong. */
function yolkShell(x, y, r) {
  let o = g(P(`M${r2(x - r)} ${r2(y)} Q${r2(x - r)} ${r2(y + r * 1.1)} ${r2(x)} ${r2(y + r * 1.1)} Q${r2(x + r)} ${r2(y + r * 1.1)} ${r2(x + r)} ${r2(y)} L${r2(x + r * 0.6)} ${r2(y - r * 0.16)} L${r2(x + r * 0.2)} ${r2(y + r * 0.04)} L${r2(x - r * 0.2)} ${r2(y - r * 0.18)} L${r2(x - r * 0.6)} ${r2(y + r * 0.02)} Z`, V.egg.face), "paperE");
  o += g(ell(x, y + r * 0.12, r * 0.8, r * 0.22, V.egg.deep), "paperCut") + g(ell(x + r * 0.05, y + r * 0.14, r * 0.42, r * 0.14, V.yolk.face), "paperCut");
  return o;
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn, cùng đồng cỏ vàng): con non chạy cạnh mẹ · nằm ngủ, mẹ đứng cạnh · cạnh một chiếc túi giấy.
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const gy = cy + r * 0.62;
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, V.skyWarm);
    s += g(P(tornBand(cx - r - 10, cx + r + 10, gy - 70, cy + r + 10, 6, 3), V.dryDeep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, gy - 60, cy + r + 10, 6, 7), V.dry), "paperFlat");
    if (kind === "run") s += wildebeest(cx - 60, gy + 10, 1.05) + wildebeest(cx + 30, gy + 46, 0.66, { young: true, pose: "run" });
    else if (kind === "sleep") s += wildebeest(cx - 90, gy + 10, 1.05) + wildebeest(cx + 150, gy + 44, 0.66, { young: true, pose: "lie" });
    else {
      s += wildebeest(cx - 110, gy + 44, 0.8, { young: true });
      // túi giấy nâu mở miệng nằm trên cỏ
      const px = cx + 170, py = gy + 40;
      s += g(P(`M${r2(px - 70)} ${r2(py)} Q${r2(px - 80)} ${r2(py - 90)} ${r2(px - 50)} ${r2(py - 110)} Q${r2(px)} ${r2(py - 80)} ${r2(px + 60)} ${r2(py - 110)} Q${r2(px + 84)} ${r2(py - 80)} ${r2(px + 72)} ${r2(py)} Z`, "#B98A5A"), "paperE");
      s += g(P(`M${r2(px - 50)} ${r2(py - 110)} Q${r2(px)} ${r2(py - 80)} ${r2(px + 60)} ${r2(py - 110)} Q${r2(px)} ${r2(py - 60)} ${r2(px - 50)} ${r2(py - 110)} Z`, "#7E5A36"), "paperCut");
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Câu 1 (4:5, cùng nền kem): hươu mẹ có bóng con · hươu con bú · chim ấp tổ ấm · thiếu trùng dưới đáy ao.
function q1(kind) {
  const { W, H } = R45;
  const gy = H * 0.9;
  if (kind === "nymph") {
    let s = pondScene(W, H, { waterY: H * 0.32, bottom: true, sides: true, sky: V.cream });
    s += nymph(W * 0.52, H * 0.92, 1.9) + waterVeil(W, H, H * 0.32, 0.15);
    return doc(W, H, s);
  }
  let s = groundBand(W, gy, H + 20);
  if (kind === "inside") s += giraffe(W * 0.4, gy + 24, 1.25, { belly: true, ghost: true });
  else if (kind === "milk") s += giraffe(W * 0.34, gy + 24, 1.25) + giraffe(W * 0.56, gy + 30, 0.74, { young: true, dir: -1 });
  else s += birdOnNest(W / 2, gy - 120, 460, { warm: true });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 3 (thẻ từ 1:1, cùng đồng cỏ vàng): hươu con chân run cạnh chân mẹ · mẹ bụng tròn · hươu lớn gặm lá keo · hươu già dưới cây.
function q3(kind) {
  const { W, H } = SQ;
  const gy = H * 0.84;
  let s = savanna(W, H, { gy, tufts: 5 });
  if (kind === "newborn") s += giraffe(W * 0.3, gy + 40, 3.6) + giraffe(W * 0.62, gy + 60, 0.95, { young: true, wobble: true, dir: -1 });
  else if (kind === "pregnant") s += giraffe(W * 0.4, gy + 40, 1.14, { belly: true, ghost: true });
  else if (kind === "grown") s += acaciaTree(W * 0.8, gy + 30, 760) + giraffe(W * 0.3, gy + 40, 1.16, { eat: true });
  else s += acaciaTree(W * 0.76, gy + 30, 620) + giraffe(W * 0.36, gy + 40, 1.14, { old: true });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 5 (4:5, cùng đồng cỏ vàng nhạt, cùng hai con vật): to nhỏ · gặm cỏ · thỏ ở miệng hang · cận sọc ngựa vằn.
function q5(kind) {
  const { W, H } = R45;
  const gy = H * 0.8;
  let s = savanna(W, H, { gy, tufts: 4, sky: V.cream });
  if (kind === "size") s += zebra(W * 0.36, gy + 40, 1.08) + rabbit(W * 0.86, gy + 50, 0.34, { dir: -1 }).svg;
  else if (kind === "grass") {
    let tuft = "";
    const rand = rng(3);
    for (let i = 0; i < 30; i++) { const x = W * 0.62 + (rand() - 0.5) * 300, h = 60 + rand() * 60; tuft += P(taperRibbon([[x, gy + 70], [x + (rand() - 0.5) * 20, gy + 70 - h * 0.5], [x + (rand() - 0.5) * 50, gy + 70 - h]], 12, 2, 6), i % 2 ? "#8FA85C" : "#6F8F45"); }
    s += zebra(W * 0.32, gy + 40, 1.15, { graze: true }) + g(tuft, "paperFlat") + rabbit(W * 0.1, gy - 20, 0.2).svg;
  } else if (kind === "burrow") {
    s += g(ell(W * 0.62, gy + 80, 110, 46, mix(V.soilDeep, T.than_tre, 0.45)), "paperCut");
    s += g(P(`M${r2(W * 0.62 - 150)} ${r2(gy + 82)} Q${r2(W * 0.62)} ${r2(gy - 10)} ${r2(W * 0.62 + 150)} ${r2(gy + 82)} Q${r2(W * 0.62)} ${r2(gy + 30)} ${r2(W * 0.62 - 150)} ${r2(gy + 82)} Z`, V.soil), "paperE");
    s += zebra(W * 0.16, gy - 30, 0.32) + rabbit(W * 0.6, gy + 100, 0.62, { dir: -1 }).svg;
  } else {
    // cận cảnh sườn ngựa vằn: các dải đen trắng chéo phủ gần kín khung; thỏ nhỏ ở góc dưới
    let st = rect(-10, -10, W + 20, gy + 10, V.zebra.face);
    for (let i = -3; i < 12; i++) { const x = i * 110; st += P(taperRibbon([[x, -20], [x + 60, gy * 0.5], [x + 30, gy + 20]], 52, 38, 10), V.zebra.stripe); }
    s += g(st, "paperFlat") + rabbit(W * 0.8, H * 0.95, 0.42, { dir: -1 }).svg;
  }
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): đồng cỏ vàng trống trải, linh dương đầu bò mẹ và con non đứng cạnh nhau, đàn ở xa.
function openResp() {
  const { W, H } = R52;
  const gy = H * 0.86;
  let s = savanna(W, H, { gy: H * 0.5, tufts: 6 });
  for (let i = 0; i < 9; i++) s += wildebeest(W * (0.52 + i * 0.055), H * 0.56 + (i % 2) * 6, 0.16, { dir: i % 3 ? 1 : -1 });
  s += wildebeest(W * 0.28, gy, 0.62) + wildebeest(W * 0.44, gy + 8, 0.36, { young: true, dir: -1 });
  return doc(W, H, s);
}

const jobs = [
  ...["parents", "milk", "alone", "yolk"].map((k) => [`${L}.w2.w2_${k}`, () => w2(k)]),
  ...["run", "sleep", "pouch"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["inside", "milk", "egg", "nymph"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["newborn", "pregnant", "grown", "old"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["size", "grass", "burrow", "stripes"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openResp],
];
void meadow; void eggShells; void SQ;
// Thẻ từ "gestation" (4:3): cùng dáng hươu mẹ có bóng con mờ của q1_inside, dựng lại theo khung ngang.
import { Q43 as Q43v } from "./kit14.mjs";
function vocabGestation() {
  const { W, H } = Q43v;
  const gy = H * 0.9;
  return doc(W, H, groundBand(W, gy, H + 20) + giraffe(W * 0.46, gy + 20, 0.88, { belly: true, ghost: true }));
}
jobs.push([`${L}.vocab.gestation`, vocabGestation]);
await run(jobs);
