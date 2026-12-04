// SK-106 (designer 1, 04/12, lượt 7): hình giấy cắt bài 2 "Vòng đời của chim"
// (content/scientist/vong-doi-va-sinh-san/02-vong-doi-cua-chim.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai2.mjs [--repo] [lọc]
import {
  nestWithEggs, SQ, R45, R32, R52, V, T, doc, card, roundWin, halves, g, P, rect, ell, circ, r2, rng, mix, tornBand, taperRibbon,
  cat, kitten, duck, duckling, songbird, fox, nest, eggShape, eggSection, eggHatch, eggShells, milkDrop, feather, worm,
  chicksInNest, fledgling, bush, pondScene, lilyPad, burrowSection, run,
} from "./kit14.mjs";

const L = "vong-doi-cua-chim";

/** Mặt đất kem có dải cỏ (nền chung của lựa chọn). */
function groundBand(W, y0, y1, { col = "#D9C99A", deep = "#BFAE7C", seed = 4 } = {}) {
  let s = g(P(tornBand(-20, W + 20, y0 - 4, y1, 7, seed), deep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, y0 + 8, y1, 6, seed + 3), col), "paperFlat");
  return s;
}

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, cùng nền kem): mèo mẹ có bóng con · một trứng trong tổ cỏ · hang trống · góc ao lá súng.
function w2(kind) {
  const { W, H } = R45;
  const gy = H * 0.78;
  if (kind === "burrow") return doc(W, H, burrowSection(W, H, { gy: H * 0.34, hy: H * 0.66, r: 150 }));
  if (kind === "pond") {
    let s = pondScene(W, H, { waterY: H * 0.42, bottom: false, sky: V.cream });
    s += lilyPad(W * 0.3, H * 0.6, 120, 40) + lilyPad(W * 0.68, H * 0.72, 140, 46, { notch: -120 }) + lilyPad(W * 0.45, H * 0.86, 110, 36, { notch: -30 });
    return doc(W, H, s);
  }
  let s = groundBand(W, gy, H + 20);
  if (kind === "inside") s += cat(W * 0.44, gy + 30, 1.35, { belly: true, ghost: true });
  else s += nestWithEggs(W / 2, gy + 90, 460, [[0, 0.22]]);
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Đoạn 5 (3:2): trái mèo mẹ nằm với ba mèo con; phải chim mẹ đứng trên tổ ngậm sâu, ba chim non há mỏ.
function catFamily(cx, gy, k = 1) {
  return cat(cx - 30 * k, gy - 30 * k, 1.0 * k, { pose: "lie" }) + kitten(cx - 150 * k, gy + 10, 1.5 * k, { pose: "lie" }) + kitten(cx + 10 * k, gy + 16, 1.5 * k, { pose: "sleep" }) + kitten(cx + 170 * k, gy + 10, 1.5 * k, { pose: "lie", dir: -1 });
}
function birdFamily(cx, gy, k = 1) {
  let s = chicksInNest(cx, gy, 300 * k, { n: 3, kind: "bare" });
  s += songbird(cx + 110 * k, gy - 108 * k, 1.5 * k, { dir: -1 });
  // con sâu nhỏ ở mỏ chim mẹ
  const bx = cx + 110 * k - 62 * 1.5 * k, by = gy - 108 * k - 64 * 1.5 * k;
  s += worm([[bx + 4, by], [bx - 14 * k, by + 8 * k], [bx - 26 * k, by + 2 * k]], 9 * k);
  return s;
}
function readP5() {
  const { W, H } = R32;
  const gy = H * 0.8;
  return halves(W, H, (x0, x1) => groundBand(W, gy, H + 20) + catFamily((x0 + x1) / 2 + 40, gy + 30, 0.9), (x0, x1) => groundBand(W, gy, H + 20, { seed: 8 }) + birdFamily((x0 + x1) / 2, gy + 40, 1.05));
}

// Dừng lại nghĩ (3:2, khung tròn, cùng tổ): trứng nở · trứng lạnh.
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, kind === "nothing" ? mix(V.skyWarm, "#DCE8EE", 0.6) : V.skyWarm);
    s += groundBand(R32.W, cy + r * 0.5, cy + r + 20);
    const ny = cy + r * 0.66, nw = 280, top = ny - nw * 0.36;
    s += nest(cx, ny, nw, { back: true });
    if (kind === "hatch") s += eggHatch(cx, top - 30, 92);
    else {
      s += g(circ(cx, top - 30, 140, "#CFE3EE", ' opacity="0.55"'), "paperCut");
      s += eggShape(cx, top - 30, 92, { cold: true });
      const rand = rng(5);
      let fl = "";
      for (let i = 0; i < 9; i++) { const a = rand() * Math.PI * 2, d = 150 + rand() * 90; fl += snow(cx + Math.cos(a) * d, top - 40 + Math.sin(a) * d * 0.6, 10 + rand() * 6); }
      s += g(fl, "paperFlat");
    }
    s += nest(cx, ny, nw);
    return s;
  });
}
/** Bông tuyết giấy nhỏ: sáu cánh thuôn + tâm tròn. */
function snow(x, y, r) {
  let s = "";
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; s += P(taperRibbon([[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], r * 0.34, r * 0.16, 3), T.giay); }
  return s + circ(x, y, r * 0.3, T.giay);
}

// ---------------------------------------------------------------------------
// Câu 1 (4:5, nền kem): mặt cắt trứng · hai nửa vỏ rỗng · mỏ ngậm sâu trên trứng · giọt sữa cạnh trứng.
function q1(kind) {
  const { W, H } = R45;
  let s = g(ell(W / 2, H * 0.86, W * 0.36, 30, V.creamDeep), "paperCut");
  if (kind === "yolk") s += eggSection(W / 2, H * 0.5, 300);
  else if (kind === "shell") s += eggShells(W / 2, H * 0.66, 190);
  else if (kind === "worms") {
    s += eggShape(W / 2, H * 0.68, 150);
    // chim mẹ bay trên cao, mỏ ngậm con sâu
    const bx = W * 0.5, by = H * 0.24;
    s += songbird(bx - 60, by, 2.6, { pose: "fly" });
    const mx = bx - 60 + 76 * 2.6, my = by - 6 * 2.6;
    s += worm([[mx - 4, my], [mx + 6, my + 30], [mx - 10, my + 56], [mx + 2, my + 80]], 14);
  } else {
    s += eggShape(W * 0.64, H * 0.66, 140);
    s += milkDrop(W * 0.3, H * 0.66, 90);
  }
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 2 (4:5, năm lựa chọn cùng nền): nửa trên mèo, nửa dưới vịt; một dải giấy lõm ngăn giữa.
function q2(kind) {
  const { W, H } = R45;
  const y1 = H * 0.46, y2 = H * 0.94;
  let s = groundBand(W, y1 - 20, y1 + 30, { seed: 3 }) + groundBand(W, y2 - 20, H + 20, { seed: 9 });
  s += g(rect(-10, H * 0.5 - 6, W + 20, 12, T.giay_lom), "paperFlat");
  if (kind === "care") {
    s += cat(W * 0.46, y1, 1.05, { pose: "lie" }) + kitten(W * 0.2, y1 + 4, 0.95, { pose: "sleep" }) + kitten(W * 0.72, y1 + 4, 0.95, { pose: "sleep", dir: -1 });
    s += duckling(W * 0.36, y2, 1.2) + duckling(W * 0.68, y2, 1.2, { dir: -1 });
    s += duck(W * 0.5, y2, 1.3, { pose: "shelter" }) + duckling(W * 0.56, y2 + 4, 1.1);
  } else if (kind === "grow") {
    s += kitten(W * 0.18, y1, 1.0) + cat(W * 0.56, y1, 0.85) + kitten(W * 0.9, y1, 0.9, { dir: -1 });
    s += duckling(W * 0.14, y2, 1.0) + duck(W * 0.52, y2, 1.05) + duckling(W * 0.88, y2, 0.95, { dir: -1 });
  } else if (kind === "milk") {
    s += cat(W * 0.42, y1, 1.05, { pose: "lie" }) + kitten(W * 0.7, y1 + 4, 0.95, { pose: "lie", dir: -1 });
    s += duckling(W * 0.36, y2, 1.4) + milkDrop(W * 0.7, y2 - 70, 50);
  } else if (kind === "feathers") {
    s += kitten(W * 0.5, y1, 1.3);
    s += feather(W * 0.5, H * 0.62, 170, { rot: -70 });
    s += duckling(W * 0.5, y2, 1.5);
  } else {
    s += cat(W * 0.45, y1, 0.95, { belly: true, ghost: true });
    s += duck(W * 0.36, y2, 1.25) + nestWithEggs(W * 0.78, y2 + 16, 200, [[0, 0.24]]);
  }
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 4 (thẻ từ 1:1, cùng nền đất có bụi cây): chim non rời tổ · tổ trống · mảnh vỏ xanh nhạt · lông vũ nâu.
function q4(kind) {
  const { W, H } = SQ;
  const gy = H * 0.74;
  let s = rect(-5, -5, W + 10, gy, V.cream);
  s += groundBand(W, gy, H + 20, { col: V.soilLight, deep: V.soil, seed: 6 });
  s += bush(W * 0.5, gy + 30, 820, 460, { seed: 4 });
  if (kind === "fledgling") s += fledgling(W * 0.48, gy + 170, 2.6);
  else if (kind === "nest") s += nest(W * 0.5, gy - 170, 340, { kind: "grass" });
  else if (kind === "shell") s += eggShells(W * 0.5, gy + 110, 140, { col: { face: V.egg.blue, deep: V.egg.blueDeep } });
  else s += feather(W * 0.5, gy + 170, 380, { rot: -80 });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 5 (4:5, cùng nền ven ao): bơi theo mẹ · nằm trong tổ, cáo xa mờ · cạnh đĩa trống · mẹ bay đi.
function q5(kind) {
  const { W, H } = R45;
  const waterY = H * 0.5, bankY = H * 0.86;
  let s = pondScene(W, H, { waterY, bottom: false, sides: false, sky: V.cream });
  // bờ đất cỏ ở đáy khung
  s += g(P(tornBand(-20, W + 20, bankY - 6, H + 20, 8, 5), V.grassDeep), "paperFlat") + g(P(tornBand(-20, W + 20, bankY + 6, H + 20, 7, 9), V.grassTop), "paperFlat");
  if (kind === "follow") {
    s += duck(W * 0.66, H * 0.6, 1.2, { pose: "swim", dir: -1 });
    for (const [i, x] of [[0, 0.42], [1, 0.27], [2, 0.12]].map(([i, x]) => [i, x])) s += duckling(W * (x + 0.06), H * 0.62 + i * 6, 1.0, { pose: "swim", dir: -1 });
    s += nest(W * 0.76, bankY + 90, 200);
  } else if (kind === "stay") {
    s += g(fox(W * 0.8, waterY - 6, 0.5, { dir: -1, sit: true }), "", ' opacity="0.5"');
    s += nest(W * 0.48, bankY + 110, 380, { back: true });
    for (const x of [0.36, 0.5, 0.62]) s += duckling(W * x, bankY - 14, 1.15, { pose: "sit", dir: x > 0.5 ? -1 : 1 });
    s += nest(W * 0.48, bankY + 110, 380);
  } else if (kind === "no_food") {
    s += g(ell(W * 0.7, bankY + 60, 120, 26, mix(V.creamDeep, V.soilDeep, 0.3)), "paperE") + g(ell(W * 0.7, bankY + 54, 106, 18, V.cream), "paperCut");
    for (const [x, d] of [[0.22, 1], [0.36, 1], [0.5, 1]]) s += duckling(W * x, bankY + 70, 1.15, { dir: d });
  } else {
    s += duck(W * 0.66, H * 0.2, 0.9, { pose: "fly" });
    for (const [x, d] of [[0.26, 1], [0.44, -1], [0.6, 1]]) s += duckling(W * x, bankY + 70, 1.15, { dir: d });
  }
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): trái chim mẹ ngồi trên tổ, phải mèo mẹ nằm nghỉ bụng tròn.
function openResp() {
  const { W, H } = R52;
  const gy = H * 0.84;
  const left = (x0, x1) => groundBand(W, gy, H + 20) + birdOnNestSmall((x0 + x1) / 2, gy + 30);
  const right = (x0, x1) => groundBand(W, gy, H + 20, { seed: 8 }) + cat((x0 + x1) / 2 - 20, gy + 30, 0.95, { pose: "lie" });
  return halves(W, H, left, right);
}
import { birdOnNest } from "./kit14.mjs";
const birdOnNestSmall = (cx, y) => birdOnNest(cx, y, 250);

const jobs = [
  ...["inside", "egg", "burrow", "pond"].map((k) => [`${L}.w2.w2_${k}`, () => w2(k)]),
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_hatch`, () => think("hatch")],
  [`${L}.learn.read.read_think_nothing`, () => think("nothing")],
  ...["yolk", "shell", "worms", "milk"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["care", "grow", "milk", "feathers", "inside"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  ...["fledgling", "nest", "shell", "feather"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  ...["follow", "stay", "no_food", "no_parents"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openResp],
];

// ---------------------------------------------------------------------------
// Ảnh thay bằng giấy cắt (không có ảnh CC0/CC BY hợp brief): w1 gà mái ấp ổ rơm; cả câu Chơi năm chim non.
import { blob, poly, mk, eye, Q43, birdOnNest as bon } from "./kit14.mjs";
const HEN = { face: "#B8763F", deep: "#8A5430", breast: "#D9A060" };
const COMB = "#B8452E";
/** Viền lông tơ: điểm quanh elip có biên độ răng cưa nhỏ (blob sẽ làm mềm). */
function fluffPts(cx, cy, rx, ry, n = 22, amp = 0.08, seed = 3) {
  const rand = rng(seed), pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, k = 1 + (i % 2 ? amp : -amp * 0.4) + (rand() - 0.5) * amp * 0.5; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  return pts;
}
function henOnStraw(cx, y, w) {
  const s = w / 260, L = mk(cx, y, s, 1);
  let out = bon(cx, y, w, { col: HEN });
  // mào ba khía + yếm đỏ
  out += g(circ(L.X(70), L.Y(-238), 14 * s, COMB) + circ(L.X(88), L.Y(-244), 15 * s, COMB) + circ(L.X(106), L.Y(-236), 13 * s, COMB), "paperFlat");
  out += g(P(blob([L.pt(112, -186), L.pt(124, -180), L.pt(120, -160), L.pt(110, -166)]), COMB), "paperCut");
  return out;
}
function w1() {
  const { W, H } = Q43;
  const gy = H * 0.9;
  // vách chuồng gỗ ấm phía sau, ổ rơm trải rộng phía trước
  let s = rect(-5, -5, W + 10, H * 0.62, "#E9D8B4");
  for (let i = 0; i < 6; i++) s += g(rect(i * (W / 6) + 6, -10, W / 6 - 12, H * 0.62 + 10, i % 2 ? "#E2CFA6" : "#EBDBB9"), "paperFlat");
  s += g(P(tornBand(-20, W + 20, H * 0.6, H + 20, 8, 3), "#C9A85E"), "paperFlat");
  const rand = rng(21);
  let straw = "";
  for (let i = 0; i < 60; i++) { const x = rand() * W, yy = H * 0.64 + rand() * (H * 0.34), a = (rand() - 0.5) * 1.4, l = 50 + rand() * 60; straw += P(taperRibbon([[x, yy], [x + Math.cos(a) * l * 0.5, yy + Math.sin(a) * l * 0.5 - 4], [x + Math.cos(a) * l, yy + Math.sin(a) * l]], 6, 2, 6), i % 3 === 0 ? "#E8C878" : i % 3 === 1 ? "#D7B25C" : "#B8934A"); }
  s += g(straw, "paperCut");
  s += henOnStraw(W * 0.48, gy, 600);
  return doc(W, H, s);
}

/** Chim non đứng nhìn nghiêng (gà con, gà tây bụi non). (x, y) điểm chạm đất; s = 1 ≈ cao 170. */
function chick(x, y, s = 1, { dir = 1, col, wing, beak = "#E09A3A", leg = "#D08A3A", peck = false, legH = 40, seed = 3 } = {}) {
  const L = mk(x, y, s, dir);
  let out = "";
  // chân
  for (const lx of [-14, 16]) out += g(P(poly([L.pt(lx - 4, -legH - 6), L.pt(lx + 4, -legH - 6), L.pt(lx + 4, -4), L.pt(lx - 4, -4)]), leg) + P(poly([L.pt(lx - 12, 0), L.pt(lx + 20, 0), L.pt(lx + 6, -8)]), leg), "paperCut");
  const by = -legH - 52;
  out += g(P(blob(fluffPts(L.X(0), L.Y(by), 66 * s, 54 * s, 22, 0.07, seed)), col.face));
  out += g(P(blob([L.pt(-56, by - 6), L.pt(-20, by - 30), L.pt(26, by - 18), L.pt(10, by + 20), L.pt(-40, by + 26)]), wing), "paperFlat");
  const hx = peck ? 66 : 50, hy = peck ? by + 20 : by - 58;
  if (!peck) out += g(P(blob([L.pt(20, by - 20), L.pt(46, by - 40), L.pt(60, by - 30), L.pt(50, by)]), col.face), "paperFlat");
  out += g(P(blob(fluffPts(L.X(hx), L.Y(hy), 34 * s, 32 * s, 14, 0.06, seed + 2)), col.face), "paperE");
  const bx = hx + 30, bAng = peck ? 40 : 0;
  out += g(P(poly([L.pt(bx - 4, hy - 10), L.pt(bx + 22, hy + (peck ? 16 : 0)), L.pt(bx - 4, hy + 8)]), beak, ` transform="rotate(${r2(bAng * dir * 0)} 0 0)"`), "paperCut");
  out += eye(L.X(hx + 10), L.Y(hy - 8), 6 * s, { dir });
  return out;
}
/** Cú non lông tơ trắng xám nhìn thẳng. (x, y) đáy; s = 1 ≈ cao 250. */
function owlet(x, y, s = 1, { seed = 4, tilt = 0 } = {}) {
  const c = { face: "#E9E2D4", deep: "#C9BFAE", disc: "#F5F0E6" };
  let out = g(P(blob(fluffPts(x, y - 95 * s, 70 * s, 95 * s, 26, 0.08, seed)), c.face));
  out += g(P(blob(fluffPts(x - 46 * s, y - 80 * s, 22 * s, 58 * s, 12, 0.08, seed + 1)), c.deep) + P(blob(fluffPts(x + 46 * s, y - 80 * s, 22 * s, 58 * s, 12, 0.08, seed + 2)), c.deep), "paperFlat");
  const hy = y - 190 * s + tilt;
  out += g(P(blob(fluffPts(x, hy, 62 * s, 54 * s, 22, 0.07, seed + 3)), c.face), "paperE");
  out += g(ell(x - 24 * s, hy + 2, 26 * s, 26 * s, c.disc) + ell(x + 24 * s, hy + 2, 26 * s, 26 * s, c.disc), "paperCut");
  out += g(circ(x - 24 * s, hy + 2, 15 * s, "#E2A52A") + circ(x + 24 * s, hy + 2, 15 * s, "#E2A52A"), "paperCut");
  out += g(circ(x - 24 * s, hy + 2, 9 * s, T.than_tre) + circ(x + 24 * s, hy + 2, 9 * s, T.than_tre) + circ(x - 21 * s, hy - 2, 3 * s, T.giay) + circ(x + 27 * s, hy - 2, 3 * s, T.giay), "paperCut");
  out += g(P(poly([[x - 7 * s, hy + 20 * s], [x + 7 * s, hy + 20 * s], [x, hy + 38 * s]]), "#4E4336"), "paperCut");
  return out;
}
/** Chim cánh cụt hoàng đế non: thân lông tơ xám, đầu đen, mặt trắng. (x, y) đáy; s = 1 ≈ cao 330. */
function penguinChick(x, y, s = 1, { seed = 6 } = {}) {
  const grey = { face: "#A9ABA6", deep: "#878A86" };
  let out = g(P(poly([[x - 40 * s, y - 4], [x - 4 * s, y - 4], [x - 10 * s, y - 16 * s], [x - 36 * s, y - 16 * s]]), "#3A3632") + P(poly([[x + 6 * s, y - 4], [x + 42 * s, y - 4], [x + 38 * s, y - 16 * s], [x + 12 * s, y - 16 * s]]), "#3A3632"), "paperCut");
  out += g(P(blob(fluffPts(x, y - 120 * s, 86 * s, 112 * s, 28, 0.06, seed)), grey.face));
  out += g(P(blob([[x - 80 * s, y - 170 * s], [x - 106 * s, y - 90 * s], [x - 96 * s, y - 50 * s], [x - 70 * s, y - 110 * s]]), grey.deep) + P(blob([[x + 80 * s, y - 170 * s], [x + 106 * s, y - 90 * s], [x + 96 * s, y - 50 * s], [x + 70 * s, y - 110 * s]]), grey.deep), "paperFlat");
  const hy = y - 262 * s;
  out += g(P(blob(fluffPts(x, hy, 62 * s, 56 * s, 22, 0.05, seed + 2)), "#2E2B28"), "paperE");
  out += g(P(blob([[x - 50 * s, hy + 4 * s], [x - 30 * s, hy - 8 * s], [x, hy + 6 * s], [x + 30 * s, hy - 8 * s], [x + 50 * s, hy + 4 * s], [x + 34 * s, hy + 40 * s], [x, hy + 48 * s], [x - 34 * s, hy + 40 * s]]), "#F3F0EA"), "paperCut");
  out += g(circ(x - 22 * s, hy + 10 * s, 5 * s, T.than_tre) + circ(x + 22 * s, hy + 10 * s, 5 * s, T.than_tre), "paperCut");
  out += g(P(poly([[x - 6 * s, hy + 22 * s], [x + 6 * s, hy + 22 * s], [x, hy + 38 * s]]), "#2E2B28"), "paperCut");
  return out;
}

function arrangeCard(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "sparrow") {
    // cành ngang, tổ cỏ ôm trên chạc, ba chim sẻ non trụi lông há mỏ
    s += g(P(taperRibbon([[-20, H * 0.8], [W * 0.5, H * 0.76], [W + 20, H * 0.7]], 46, 30, 12), "#7A5A3C"), "paperFlat");
    s += g(P(blob([[W * 0.78, H * 0.62], [W * 0.92, H * 0.52], [W * 0.98, H * 0.6], [W * 0.86, H * 0.66]]), V.leaf) + P(blob([[W * 0.14, H * 0.7], [W * 0.02, H * 0.62], [W * 0.0, H * 0.72], [W * 0.1, H * 0.76]]), V.leaf), "paperFlat");
    s += chicksInNest(W / 2, H * 0.8, 640, { n: 3, kind: "bare" });
  } else if (kind === "owl") {
    // hốc cây: thân cây nâu, lỗ hốc tối, hai cú non ngồi ở miệng hốc
    s += g(rect(W * 0.08, -10, W * 0.84, H + 20, "#8E6E4E"), "paperFlat");
    s += g(ell(W / 2, H * 0.56, W * 0.34, H * 0.4, "#4A3626"), "paperFlat");
    s += g(rect(W * 0.12, H * 0.84, W * 0.76, H * 0.2, "#7A5A3C"), "paperE");
    s += owlet(W * 0.36, H * 0.88, 1.75, { seed: 4 }) + owlet(W * 0.65, H * 0.88, 1.55, { seed: 9, tilt: 8 });
  } else if (kind === "penguin") {
    s += rect(-5, -5, W + 10, H * 0.66, "#DDE6E6");
    s += g(P(tornBand(-20, W + 20, H * 0.64, H + 20, 7, 4), "#C3D1D3"), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.7, H + 20, 6, 8), "#EEF2F0"), "paperFlat");
    s += penguinChick(W / 2, H * 0.92, 2.3);
  } else if (kind === "hen_chick") {
    s += g(P(tornBand(-20, W + 20, H * 0.62, H + 20, 7, 4), "#B88A5A"), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.68, H + 20, 6, 8), "#CFA674"), "paperFlat");
    const rand = rng(5);
    let grains = "";
    for (let i = 0; i < 14; i++) grains += ell(W * (0.56 + rand() * 0.34), H * (0.84 + rand() * 0.08), 9, 6, i % 2 ? "#E8C878" : "#D7B25C");
    s += g(grains, "paperCut");
    s += chick(W * 0.42, H * 0.88, 2.6, { col: V.fluff, wing: V.fluff.deep, peck: true });
  } else {
    // gà tây bụi Úc non: lông nâu, chân dài, trên lá khô nền rừng
    s += rect(-5, -5, W + 10, H * 0.6, "#E3D7B8");
    s += g(P(tornBand(-20, W + 20, H * 0.58, H + 20, 7, 4), "#8E6538"), "paperFlat");
    const rand = rng(8);
    let lv = "";
    for (let i = 0; i < 46; i++) { const x = rand() * W, yy = H * 0.6 + rand() * H * 0.4, a = rand() * 6.28, l = 34 + rand() * 30; lv += P(blob([[x, yy], [x + Math.cos(a) * l * 0.5 - Math.sin(a) * 12, yy + Math.sin(a) * l * 0.5 + Math.cos(a) * 12], [x + Math.cos(a) * l, yy + Math.sin(a) * l], [x + Math.cos(a) * l * 0.5 + Math.sin(a) * 12, yy + Math.sin(a) * l * 0.5 - Math.cos(a) * 12]]), ["#B98A52", "#D3A86A", "#A0703E", "#C79A5C"][i % 4]); }
    s += g(lv, "paperCut");
    s += chick(W * 0.46, H * 0.86, 2.3, { col: { face: "#8C6440" }, wing: "#6A4A2E", beak: "#3E3228", leg: "#5A4632", legH: 70 });
  }
  return card(W, H, s);
}
jobs.push([`${L}.w1`, w1], ...["sparrow", "owl", "penguin", "hen_chick", "brush_turkey"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrangeCard(k)]));

// Thẻ từ "yolk" (4:3): cùng mặt cắt trứng của q1_yolk, dựng lại theo khung ngang.
function vocabYolk() {
  const { W, H } = Q43;
  return doc(W, H, g(ell(W / 2, H * 0.88, W * 0.26, 26, V.creamDeep), "paperCut") + eggSection(W / 2, H * 0.48, 250));
}
jobs.push([`${L}.vocab.yolk`, vocabYolk]);
void card; void SQ; void R52; void ell; void eggShells;
await run(jobs);
