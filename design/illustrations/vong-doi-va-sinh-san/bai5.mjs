// SK-106 (designer 2, 04/12, lượt 7): hình giấy cắt bài 5 "Hạt hay cành: hai cách cây sinh sản"
// (content/scientist/vong-doi-va-sinh-san/05-hat-hay-canh.md, brief "[hình vẽ]"; mẫu riêng ở kit58.mjs).
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai5.mjs [--repo] [lọc]
import { SQ, Q43, R45, R32, BG56, V, T, doc, card, roundWin, g, P, rect, ell, circ, rng, mix, blob, tornBand, taperRibbon, run } from "./kit14.mjs";
import {
  W8, dim, veil, flowerSection, pistilPart, stamenPart, petalPart, soilCard, plantStage, plantRing, seedlingSmall, podOpen,
  strawberry, runner, beanShape, bee69, flower5, fluffSeed, dandelion,
} from "./kit58.mjs";

const L = "hat-hay-canh";

// w1 (4:3): ong vàng đen đậu trên bông hoa vàng mở rộng, chân dính phấn.
function w1() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#DCE8E2");
  s += g(P(taperRibbon([[W * 0.46, H + 20], [W * 0.48, H * 0.75], [W * 0.46, H * 0.56]], 30, 22, 8), V.leafDeep), "paperFlat");
  s += flower5(W * 0.46, H * 0.48, 250, { petal: "#EFC04E", back: "#D49D2E", center: "#C9822E", centerR: 0.3 });
  let pd = "";
  const rand = rng(3);
  for (let i = 0; i < 14; i++) pd += circ(W * 0.46 + (rand() - 0.5) * 120, H * 0.48 + (rand() - 0.5) * 110, 7, "#F6D877");
  s += g(pd, "paperCut");
  s += bee69(W * 0.52, H * 0.36, 90, -12);
  let legs = "";
  for (const [dx, dy] of [[-30, 70], [10, 78]]) legs += circ(W * 0.52 + dx, H * 0.36 + dy, 11, W8.pollen);
  return doc(W, H, s + g(legs, "paperE"));
}

// w2 (4:3): chậu trầu bà lá lốm đốm bên trái; cốc nước trong có đoạn cành cùng lá ra rễ trắng bên phải.
function pothosLeaf(x, y, deg, Lh) {
  const a = (deg * Math.PI) / 180;
  const pts = [[0, 0], [0.3, -0.42], [0.75, -0.36], [1, 0], [0.75, 0.36], [0.3, 0.42]].map(([u, v]) => [x + Math.cos(a) * u * Lh - Math.sin(a) * v * Lh, y + Math.sin(a) * u * Lh + Math.cos(a) * v * Lh]);
  let s = P(blob(pts), "#4F7A38");
  const rand = rng(Math.round(x + y));
  let sp = "";
  for (let i = 0; i < 3; i++) {
    const u = 0.25 + rand() * 0.55, v = (rand() - 0.5) * 0.4;
    sp += ell(x + Math.cos(a) * u * Lh - Math.sin(a) * v * Lh, y + Math.sin(a) * u * Lh + Math.cos(a) * v * Lh, Lh * 0.1, Lh * 0.05, "#E2C86A", ` transform="rotate(${deg} ${(x + Math.cos(a) * u * Lh).toFixed(1)} ${(y + Math.sin(a) * u * Lh).toFixed(1)})"`);
  }
  return g(s, "paperE") + g(sp, "paperCut");
}
function w2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E8DCC2");
  s += g(rect(-10, H * 0.8, W + 20, H * 0.3, W8.wood.face), "paperFlat");
  // chậu đất nung
  const px = W * 0.3, pb = H * 0.82;
  s += g(P(`M${px - 120} ${pb - 170} L${px + 120} ${pb - 170} L${px + 92} ${pb} L${px - 92} ${pb} Z`, "#B5653F"), "paperE") + g(rect(px - 132, pb - 196, 264, 40, "#C77650", ' rx="8"'), "paperE");
  const rand = rng(5);
  for (let i = 0; i < 9; i++) {
    const x0 = px - 80 + i * 20, deg = -160 + i * 18 + (rand() - 0.5) * 10;
    const stemEnd = [x0 + Math.cos((deg * Math.PI) / 180) * 120, pb - 200 + Math.sin((deg * Math.PI) / 180) * 140];
    s += g(P(taperRibbon([[x0, pb - 190], stemEnd], 6, 4, 6), "#5F8445"), "paperFlat");
    s += pothosLeaf(stemEnd[0], stemEnd[1], deg, 110 + rand() * 30);
  }
  // cốc trong + cành giâm
  const cx = W * 0.74, cb = H * 0.82, cw = 150, ch = 250;
  s += g(P(`M${cx - cw / 2} ${cb - ch} L${cx + cw / 2} ${cb - ch} L${cx + cw / 2 - 14} ${cb} L${cx - cw / 2 + 14} ${cb} Z`, "#D8E6E8", ' opacity="0.75"'), "paperE");
  s += g(P(`M${cx - cw / 2 + 4} ${cb - ch * 0.62} L${cx + cw / 2 - 4} ${cb - ch * 0.62} L${cx + cw / 2 - 16} ${cb - 4} L${cx - cw / 2 + 16} ${cb - 4} Z`, "#A9CFD8", ' opacity="0.8"'), "paperFlat");
  s += g(P(taperRibbon([[cx - 6, cb - 50], [cx + 4, cb - ch * 0.6], [cx - 10, cb - ch - 60], [cx + 20, cb - ch - 150]], 9, 6, 10), "#5F8445"), "paperFlat");
  let roots = "";
  for (const [dx, dy] of [[-40, 30], [-20, 46], [16, 44], [40, 26], [0, 50]]) roots += P(taperRibbon([[cx - 6, cb - 52], [cx - 6 + dx * 0.6, cb - 52 + dy * 0.5], [cx - 6 + dx, cb - 52 + dy]], 5, 2, 6), W8.root.face);
  s += g(roots, "paperFlat");
  s += pothosLeaf(cx + 20, cb - ch - 150, -60, 120) + pothosLeaf(cx - 8, cb - ch - 70, -150, 110);
  return doc(W, H, s);
}

// Đoạn 2 (3:2): mặt cắt hoa có ống phấn tới noãn.
const readP2 = () => card(R32.W, R32.H, flowerSection(R32.W / 2, R32.H * 0.84, 1.3, { tube: true, stem: true }));

// Đoạn 3 (3:2): quả đậu bổ đôi bên trái, năm cây con khác nhau bên phải.
const VAR = [[0.5, 0.3, 120, 2, -6], [0.25, 0.7, 170, 4, 8], [0.7, 0.45, 95, 2, 4], [0.85, 0.6, 150, 4, -10], [0.35, 0.2, 130, 2, 10]];
function rowOfFive(x0, dx, gy, scale, variants) {
  let s = "";
  variants.forEach(([tone, shape, h, leaves, lean], i) => { s += seedlingSmall(x0 + i * dx, gy, h * scale, { tone, shape, leaves, lean: lean * scale }); });
  return s;
}
function readP3() {
  const { W, H } = R32;
  let s = soilCard(0, 0, W, H, H * 0.66, { seed: 4, grass: false });
  s += podOpen(W * 0.17, H * 0.36, 260, { n: 5, rot: -12 });
  s += rowOfFive(W * 0.4, W * 0.13, H * 0.68, 1.4, VAR);
  return doc(W, H, s);
}

// Dừng lại nghĩ (3:2, khung tròn, cùng mặt đất, cùng năm cây con).
function thinkBase(cx, cy, r) {
  return soilCard(cx - r, cy - r, 2 * r, 2 * r, cy + r * 0.42, { seed: 6, grass: false });
}
const SAME = Array(5).fill([0.5, 0.45, 120, 2, 0]);
const thinkDiffer = () => roundWin(R32.W, R32.H, (cx, cy, r) => thinkBase(cx, cy, r) + rowOfFive(cx - r * 0.6, r * 0.3, cy + r * 0.44, 1.05, VAR));
const thinkCopies = () => roundWin(R32.W, R32.H, (cx, cy, r) => thinkBase(cx, cy, r) + seedlingSmall(cx - r * 0.68, cy + r * 0.44, 230, { tone: 0.5, shape: 0.45, leaves: 4 }) + rowOfFive(cx - r * 0.38, r * 0.25, cy + r * 0.44, 1.0, SAME));
function thinkPollen() {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = thinkBase(cx, cy, r) + rowOfFive(cx - r * 0.75, r * 0.24, cy + r * 0.44, 0.95, SAME);
    // cây cho phấn ở xa bên phải: cùng dáng lá với năm cây con, có hoa
    const fx = cx + r * 0.62, gy = cy + r * 0.44;
    s += seedlingSmall(fx, gy, 190, { tone: 0.5, shape: 0.45, leaves: 4 });
    s += flower5(fx, gy - 200, 34, { petal: W8.petal.face, back: W8.petal.deep, center: W8.anther.face });
    let pd = "";
    for (const [u, v] of [[0.38, -0.32], [0.28, -0.24], [0.16, -0.3], [0.06, -0.2]]) pd += circ(cx + r * u, cy + r * v, 7, W8.pollen);
    return s + g(pd, "paperE");
  });
}

// Đoạn 5 (3:2): trái dâu mẹ + bốn cây con nối thân bò sát nhau; phải hoa đã thành quả, hạt bay xa.
function twoWays(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#DCE8E6");
  const gy = H * 0.76;
  s += g(P(tornBand(-20, W + 20, gy - 4, H + 20, 6, 3), W8.soil.deep), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 8, H + 20, 5, 6), W8.soil.face), "paperFlat");
  // trái: dâu mẹ + bốn cây con giống hệt, nối thân bò, sát nhau
  const xs = [W * 0.1, W * 0.2, W * 0.285, W * 0.37, W * 0.455];
  for (let i = 0; i < xs.length - 1; i++) s += runner(xs[i] + 14, gy - 4, xs[i + 1] - 8, gy - 2, 1.2);
  s += strawberry(xs[0], gy, 1.25, { berries: 2, seed: 3 });
  for (let i = 1; i < xs.length; i++) s += strawberry(xs[i], gy, 0.72, { seed: 3 });
  // phải: hoa đã thành quả (quả cầu bồ công anh), hạt bay xa theo gió, rơi ở những chỗ khác nhau
  s += dandelion(W * 0.6, gy, H * 0.5, { full: 0.45 });
  for (const [u, v, k, rot] of [[0.69, 0.32, 1.4, 20], [0.77, 0.24, 1.3, -10], [0.85, 0.38, 1.3, 30], [0.93, 0.22, 1.2, 0], [0.8, 0.54, 1.2, 40]]) s += fluffSeed(W * u, H * v, k, rot);
  for (const u of [0.72, 0.87, 0.97]) s += seedlingSmall(W * u, gy + 6, 50, { tone: 0.4, shape: 0.5 });
  return s;
}
// 2:1 để dùng chung cho đoạn đọc 3:2 và câu hỏi mở 5:2 (lệch ≤ 1,33 cả hai phía).
const R21 = { W: 1024, H: 512 };
const readP5 = () => doc(R21.W, R21.H, twoWays(R21.W, R21.H));

// Chơi: sáu thẻ vuông plantCycle + nền 5:6.
const arrange = (k) => doc(SQ.W, SQ.H, plantStage(0, 0, SQ.W, SQ.H, k));
const bg = () => doc(BG56.W, BG56.H, plantRing(BG56.W, BG56.H));

// Q1: bốn lựa chọn khung tròn (4:5), cùng hoa, một bộ phận sáng.
const q1 = (lit) => roundWin(R45.W, R45.H, (cx, cy, r) => rect(cx - r, cy - r, 2 * r, 2 * r, "#EEF0E6") + flowerSection(cx, cy + r * 0.55, r / 520 * 1.95, { lit, stem: true, pollenDots: lit === "stigma" }));

// Q2: ba thẻ bộ phận hoa đứng riêng, khung ngang nền kem (3:2, cùng khung với `read_p2` dùng ở thẻ q2_ovule).
const q2 = (k) => card(R32.W, R32.H, k === "stigma" ? pistilPart(R32.W / 2, R32.H * 0.9, 1.4) : k === "stamen" ? stamenPart(R32.W / 2, R32.H * 0.97, 1.6) : petalPart(R32.W / 2, R32.H * 0.42, 1.15));

// Q5: hai luống dâu (giống hệt / khác nhau). Hình câu 4:3; lựa chọn 4:5.
function twoPatches(x, y, w, h, { focus = null, leftWilt = false, rightWilt = false, rightSurvivors = false, berries = false } = {}) {
  let s = rect(x - 4, y - 4, w + 8, h + 8, "#DCE6E2");
  const gy = y + h * 0.3;
  s += g(P(tornBand(x - 10, x + w + 10, gy, y + h + 10, 6, 4), W8.soil.deep), "paperFlat");
  for (const [bx, bw] of [[x + w * 0.03, w * 0.45], [x + w * 0.52, w * 0.45]]) s += g(rect(bx, gy + h * 0.05, bw, h * 0.62, W8.soil.face, ' rx="22"'), "paperE");
  const rowsY = [gy + h * 0.28, gy + h * 0.58];
  // trái: giống hệt, nối thân bò
  let left = "";
  for (const ry of rowsY) {
    const xs = [0.1, 0.2, 0.3, 0.4].map((u) => x + w * u);
    for (let i = 0; i < 3; i++) left += runner(xs[i] + 10, ry, xs[i + 1] - 8, ry, 0.8);
    for (const px of xs) left += strawberry(px, ry, 0.62, { seed: 3, wilt: leftWilt, berries: berries ? 1 : 0 });
  }
  // phải: khác nhau
  let right = "";
  const rand = rng(9);
  let k = 0;
  for (const ry of rowsY) {
    for (const u of [0.6, 0.7, 0.8, 0.9]) {
      const survivor = rightSurvivors && (k === 1 || k === 4 || k === 6);
      right += strawberry(x + w * u, ry, 0.45 + rand() * 0.25, { seed: 4 + k, tone: rand() * 2 - 1, lean: (rand() - 0.5) * 30, wilt: rightWilt && !survivor, berries: berries && k % 2 ? 1 : 0 });
      k++;
    }
  }
  if (focus === "left") right = `<g opacity="0.35">${right}</g>`;
  if (focus === "right") left = `<g opacity="0.35">${left}</g>`;
  return s + left + right;
}
const q5 = () => doc(Q43.W, Q43.H, twoPatches(0, 0, Q43.W, Q43.H));
function q5opt(k) {
  const { W, H } = R45;
  // khung dọc: cùng hai luống, cắt giữa theo chiều cao
  const o = {
    seeds: { focus: "right", rightWilt: true, rightSurvivors: true },
    runners: { focus: "left" },
    same: { leftWilt: true, rightWilt: true },
    neither: { berries: true },
  }[k];
  return doc(W, H, twoPatches(-150, -40, W + 300, H + 60, o));
}

await run([
  [`${L}.w1`, w1],
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_differ`, thinkDiffer],
  [`${L}.learn.read.read_think_copies`, thinkCopies],
  [`${L}.learn.read.read_think_pollen`, thinkPollen],
  ...["seed", "sprout", "flower", "pollinate", "fertilise", "spread"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, bg],
  ...["stigma", "stamen", "petal", "ovary"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["stigma", "stamen", "petal"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  [`${L}.q5`, q5],
  ...["seeds", "runners", "same", "neither"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk106-5");
