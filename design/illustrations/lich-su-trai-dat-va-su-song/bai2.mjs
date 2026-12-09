// SK-108 (designer 1, 05/12): hình giấy cắt bài 2 "Sự sống đầu tiên"
// (content/scientist/lich-su-trai-dat-va-su-song/02-su-song-dau-tien.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai2.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, E, LY, T, C, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, tornBand,
  card, docLight, roundWin, earlySky, greyCloud, waveSea, earlyLand, volcano, steamColumn, ashCloud, shallowWater, seabed,
  microbe, microbes, greenMat, leafyTree, bubbles, stromatolite, sponge, trilobite, boneFossil, rockChunk, run,
} from "./kit14.mjs";
import { iceberg } from "../khi-hau-tren-trai-dat/kit14.mjs";

const L = "su-song-dau-tien";
const PURPLE = { face: "#C2AED6", deep: "#9A84B6", light: "#E2D6EE" };

/** Chùm tinh thể nhọn tím nhạt (lăng trụ đầu nhọn, mặt sáng/tối). */
function crystals(cx, gy, h, { seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  const list = [[-0.28, 0.6, -24], [0.26, 0.66, 20], [-0.1, 0.85, -8], [0.12, 1, 6], [0.38, 0.45, 34], [-0.4, 0.42, -36]];
  for (const [dx, k, rot] of list) {
    const w = h * 0.16, hh = h * k;
    const shape = `M${-w / 2} 0 L${-w / 2} ${-hh * 0.78} L0 ${-hh} L${w / 2} ${-hh * 0.78} L${w / 2} 0 Z`;
    const side = `M0 0 L0 ${-hh} L${w / 2} ${-hh * 0.78} L${w / 2} 0 Z`;
    const tf = ` transform="translate(${r2(cx + dx * h)} ${r2(gy)}) rotate(${rot})"`;
    s += gD(`<g${tf}>${pD(shape, PURPLE.deep)}</g>`, "paperFlat") + gD(`<g${tf}>${pD(shape, PURPLE.face, ' transform="scale(0.94)"')}${pD(side, PURPLE.light, ' opacity="0.7"')}</g>`, "paperCut");
  }
  return s;
}
const rockBase = (cx, gy, w) => rockChunk(cx, gy, w / 2, w * 0.16, E.rock, { seed: 7, n: 10 });

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, nền kem)
function w2(kind) {
  const { W, H } = P45;
  let s = "";
  if (kind === "cells") {
    const r = 46, rand = rng(5);
    for (let row = 0; row < 9; row++) for (let col = 0; col < 7; col++) {
      const x = W * 0.1 + col * r * 1.75 + (row % 2) * r * 0.85 + (rand() - 0.5) * 6, y = H * 0.12 + row * r * 1.55 + (rand() - 0.5) * 6;
      if (x > W * 0.94 || y > H * 0.9) continue;
      s += gD(cD(x + 2, y + 3, r * 0.92, "#8FB06A"), "paperFlat") + gD(cD(x, y, r * 0.84, "#BFD69A"), "paperCut") + gD(cD(x + 6, y - 4, r * 0.22, "#5E7F43"), "paperCut");
    }
  }
  if (kind === "crystals") s += crystals(W * 0.5, H * 0.74, H * 0.5) + rockBase(W * 0.5, H * 0.76, W * 0.64);
  if (kind === "grains") {
    const rand = rng(9);
    for (let i = 0; i < 14; i++) {
      const x = W * (0.16 + (i % 4) * 0.22) + (rand() - 0.5) * 40, y = H * (0.16 + Math.floor(i / 4) * 0.22) + (rand() - 0.5) * 40, r = 44 + rand() * 30;
      s += rockChunk(x, y, r, r * (0.7 + rand() * 0.3), { face: "#D9B574", deep: "#AE8C52", light: "#EAD3A0" }, { seed: 20 + i, n: 8, sharp: i % 3 === 0 });
    }
  }
  if (kind === "drops") {
    for (const [x, y, r] of [[0.32, 0.36, 90], [0.68, 0.32, 60], [0.56, 0.66, 110], [0.24, 0.72, 46]]) {
      const X = W * x, Y = H * y;
      const d = `M${X} ${Y - r * 1.7} C${X + r} ${Y - r * 0.5} ${X + r} ${Y + r} ${X} ${Y + r} C${X - r} ${Y + r} ${X - r} ${Y - r * 0.5} ${X} ${Y - r * 1.7} Z`;
      s += gD(pD(d, "#8DBBD3"), "paperE") + gD(pD(d, "#B9D7E3", ' transform="translate(-3 -3)"'), "paperCut") + gD(ell(X - r * 0.35, Y - r * 0.1, r * 0.18, r * 0.32, "#FFFFFF", ' opacity="0.8"'), "paperCut");
    }
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Đoạn đọc (3:2)
function p1() {
  const { W, H } = R32;
  let s = earlySky(W, H * 0.56, "orange");
  s += gD(pD(tornBand(-20, W + 20, H * 0.5, H + 20, 14, 3, 90), E.ground.light), "paperFlat");
  s += volcano(W * 0.78, H * 0.52, W * 0.26, H * 0.18, { col: E.rockDark, seed: 4 }) + steamColumn(W * 0.78, H * 0.34, H * 0.12, W * 0.04, 4);
  s += waveSea(W, H * 0.52, H, { col: E.pool, seed: 5, waves: 6 });
  // bờ đá sẫm bên trái
  s += gD(pD(`M-10 ${H + 10} L-10 ${H * 0.58} C${W * 0.12} ${H * 0.56} ${W * 0.3} ${H * 0.66} ${W * 0.46} ${H * 0.8} C${W * 0.52} ${H * 0.9} ${W * 0.5} ${H + 10} ${W * 0.5} ${H + 10} Z`, E.ground.deep), "paperE");
  s += gD(pD(`M-10 ${H + 10} L-10 ${H * 0.62} C${W * 0.12} ${H * 0.6} ${W * 0.28} ${H * 0.69} ${W * 0.42} ${H * 0.82} C${W * 0.47} ${H * 0.9} ${W * 0.46} ${H + 10} ${W * 0.46} ${H + 10} Z`, E.ground.face), "paperCut");
  for (let i = 0; i < 5; i++) s += rockChunk(W * (0.06 + i * 0.08), H * (0.74 + (i % 2) * 0.1), 30, 20, E.rockDark, { seed: 40 + i, sharp: true, n: 7 });
  return docLight(W, H, s);
}
function p2() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, E.waterPale.face);
  // vòng phóng to mờ
  s += gD(cD(W / 2, H / 2, H * 0.62, E.waterPale.light, ' opacity="0.5"'), "paperCut");
  s += microbes(W * 0.06, H * 0.1, W * 0.88, H * 0.8, 16, { seed: 7, r: 26 });
  s += rockChunk(W * 0.16, H * 0.82, 40, 28, E.sand, { seed: 3, n: 8 }) + rockChunk(W * 0.86, H * 0.2, 30, 22, E.sand, { seed: 4, n: 8 });
  return docLight(W, H, s);
}
function p4() {
  const { W, H } = R32, fy = H * 0.84;
  let s = shallowWater(W, H, { surfaceY: H * 0.18, floorY: fy, sun: true, seed: 6 });
  s += greenMat(-10, W + 10, fy + 4, { th: 22, seed: 4 });
  for (let i = 0; i < 6; i++) s += bubbles(W * (0.08 + i * 0.17), fy - 20, H * 0.26, { n: 7, seed: 10 + i, r: 13 });
  return docLight(W, H, s);
}
function p5() {
  const { W, H } = R32, fy = H * 0.8;
  let s = seabed(W, H, { floorY: fy, col: E.water, seed: 8 });
  s += sponge(W * 0.12, fy + 8, H * 0.32, { n: 3, seed: 3 }) + sponge(W * 0.3, fy + 8, H * 0.22, { n: 2, seed: 5 });
  s += trilobite(W * 0.6, fy + H * 0.06, H * 0.15, { rot: 80 }) + trilobite(W * 0.82, fy + H * 0.09, H * 0.13, { rot: -75 });
  s += trilobite(W * 0.7, H * 0.32, H * 0.13, { rot: 70 });
  return docLight(W, H, s);
}
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    if (kind === "rocks") {
      let s = shallowWater(W, H, { surfaceY: cy - r * 0.62, floorY: cy + r * 0.6, sun: false, seed: 3 });
      return s + stromatolite(cx, cy + r * 0.62, r * 1.2, r * 0.8, { cut: true, mat: true, seed: 4 });
    }
    if (kind === "bones") {
      let s = rect(0, 0, W, H, E.sand.face);
      let g = "";
      for (let i = 0; i < 8; i++) g += cD(cx + (rng(i)() - 0.5) * r * 1.6, cy + (rng(i + 9)() - 0.5) * r * 1.4, 4, E.sand.deep);
      s += gD(g, "paperCut");
      s += boneFossil(cx - r * 0.3, cy - r * 0.1, r * 0.42, { rot: -20 }) + boneFossil(cx + r * 0.3, cy + r * 0.2, r * 0.32, { rot: 30 }) + boneFossil(cx + r * 0.05, cy + r * 0.45, r * 0.24, { rot: 5 });
      return s;
    }
    let s = rect(0, 0, W, H, "#8C6A48");
    let mud = "";
    for (let i = 0; i < 6; i++) mud += ell(cx + (i - 2.5) * r * 0.3, cy + r * (i % 2 ? 0.3 : -0.2) + (i - 2.5) * 0.0, r * 0.3, r * 0.05, "#A88660", ' opacity="0.6"');
    s += gD(mud, "paperCut");
    let fp = "";
    for (let i = 0; i < 6; i++) {
      const x = cx - r * 0.75 + i * r * 0.3, y = cy + (i % 2 ? r * 0.16 : -r * 0.16), d = 0;
      fp += ell(x, y, 15, 10, "#5E4630") + cD(x + 16, y - 9, 4.5, "#5E4630") + cD(x + 19, y, 4.5, "#5E4630") + cD(x + 16, y + 9, 4.5, "#5E4630");
    }
    return s + gD(fp, "paperCut");
  });
}

// ---------------------------------------------------------------------------
// Chơi (vuông, nền nước biển)
function arrange(kind) {
  const { W, H } = SQ, fy = H * 0.82;
  let s = shallowWater(W, H, { surfaceY: H * 0.14, floorY: fy, sun: kind === "mounds", seed: 9 });
  if (kind === "cells") s += microbes(W * 0.12, H * 0.26, W * 0.76, H * 0.46, 7, { seed: 9, r: 46 });
  if (kind === "mounds") s += stromatolite(W * 0.3, fy + 10, W * 0.42, H * 0.3, { seed: 3 }) + stromatolite(W * 0.72, fy + 14, W * 0.44, H * 0.34, { cut: true, seed: 4 });
  if (kind === "sponges") s += sponge(W * 0.24, fy + 10, H * 0.34, { n: 1, seed: 1 }) + sponge(W * 0.52, fy + 12, H * 0.44, { n: 1, seed: 2 }) + sponge(W * 0.78, fy + 10, H * 0.3, { n: 1, seed: 4 });
  if (kind === "shelled") s += trilobite(W * 0.32, fy + H * 0.06, H * 0.2, { rot: 75 }) + trilobite(W * 0.7, fy + H * 0.08, H * 0.18, { rot: -80 });
  return docLight(W, H, s);
}

// Câu q2 (vuông, nước nông xanh nhạt)
function q2(kind) {
  const { W, H } = SQ, wy = H * 0.5;
  let s = rect(-5, -5, W + 10, wy + 10, E.skyBlue);
  if (kind === "volcanoes") {
    s += volcano(W * 0.32, wy + 20, W * 0.46, H * 0.3, { ash: true, col: { face: "#7A5E48", deep: "#5C4535", light: "#94785F" }, seed: 3 });
    s += volcano(W * 0.74, wy + 20, W * 0.36, H * 0.22, { col: { face: "#7A5E48", deep: "#5C4535", light: "#94785F" }, seed: 4 }) + steamColumn(W * 0.74, wy - H * 0.2, H * 0.12, W * 0.05, 4);
  }
  const water = (s2) => s2 + gD(rect(-5, wy, W + 10, H, E.waterPale.deep, ' opacity="0.9"'), "paperFlat") + gD(rect(-5, wy + 8, W + 10, H, E.waterPale.face, ' opacity="0.9"'), "paperCut");
  if (kind === "stromatolites") {
    s += stromatolite(W * 0.28, wy + 60, W * 0.38, H * 0.18, { mat: false, seed: 5 });
    s = water(s);
    s += stromatolite(W * 0.64, H * 0.86, W * 0.6, H * 0.52, { cut: true, mat: false, seed: 6 });
    return docLight(W, H, s);
  }
  if (kind === "crystals") {
    s = water(s);
    s += crystals(W * 0.5, H * 0.74, H * 0.42, { seed: 4 }) + rockBase(W * 0.5, H * 0.76, W * 0.6);
    return docLight(W, H, s);
  }
  if (kind === "icebergs") {
    s = water(s);
    s += iceberg(W * 0.32, wy + 4, W * 0.36, H * 0.22, { seed: 3 }) + iceberg(W * 0.74, wy + 4, W * 0.26, H * 0.16, { seed: 5 });
    return docLight(W, H, s);
  }
  return docLight(W, H, water(s));
}

// SK-151 (designer A, 09/12): ba thẻ bank q2 mới (vuông, nước nông xanh, nền kem cát ở đáy)
function q2new(kind) {
  const { W, H } = SQ, fy = H * 0.7;
  let s = shallowWater(W, H, { surfaceY: H * 0.12, floorY: fy, sun: false, seed: 17 });
  if (kind === "mats") {
    s += greenMat(-10, W + 10, fy + 6, { th: 56, seed: 8 });
    for (const [x, y, r] of [[0.2, 0.84, 18], [0.46, 0.9, 13], [0.74, 0.86, 17], [0.9, 0.93, 10]]) s += rockChunk(W * x, H * y, r, r * 0.7, E.sand, { seed: Math.round(x * 50), n: 7 });
  }
  if (kind === "cells") s += microbes(W * 0.14, H * 0.28, W * 0.72, H * 0.44, 4, { seed: 23, r: 74 });
  if (kind === "sponges") s += sponge(W * 0.36, fy + 12, H * 0.46, { n: 1, seed: 11 }) + sponge(W * 0.66, fy + 14, H * 0.3, { n: 1, seed: 13, lean: 0.1 });
  return docLight(W, H, s);
}

// Câu q4 (4:5, nước nông có nắng)
function q4(kind) {
  const { W, H } = P45, fy = H * 0.8;
  let s = shallowWater(W, H, { surfaceY: H * 0.12, floorY: fy, sun: true, seed: 11 });
  if (kind === "tiny_life") s += greenMat(-10, W + 10, fy + 4, { th: 24, seed: 5 }) + bubbles(W * 0.3, fy - 20, H * 0.3, { n: 6, seed: 3, r: 14 }) + bubbles(W * 0.7, fy - 20, H * 0.4, { n: 5, seed: 4, r: 14 });
  if (kind === "volcano") {
    s += volcano(W * 0.5, fy + 14, W * 0.62, H * 0.24, { col: E.rockDark, seed: 6 });
    s += ashCloud(W * 0.5, fy - H * 0.24, W * 0.22, H * 0.4, 5).replace(/#8F8B86/g, "#4E4843").replace(/#6F6B66/g, "#38332F").replace(/#B3AFA8/g, "#6B635C");
  }
  if (kind === "shelled") s += trilobite(W * 0.3, fy + H * 0.06, H * 0.17, { rot: 70 }) + trilobite(W * 0.7, fy + H * 0.09, H * 0.15, { rot: -80 });
  if (kind === "trees") {
    // mỏm đất nhô khỏi mặt nước: trời trên, nước dưới, mỏm cắt ngang từ đáy lên khỏi mặt
    const sy = H * 0.5;
    s = shallowWater(W, H, { surfaceY: sy, floorY: H * 0.9, sun: false, seed: 14 });
    const mound = (k, col) => pD(`M${W * (0.1 + k)} ${H * 0.92} C${W * (0.14 + k)} ${H * 0.62} ${W * (0.26 + k)} ${H * 0.44} ${W * 0.5} ${H * 0.43} C${W * (0.74 - k)} ${H * 0.44} ${W * (0.86 - k)} ${H * 0.62} ${W * (0.9 - k)} ${H * 0.92} Z`, col);
    s += gD(mound(0, "#8A6A44"), "paperE") + gD(mound(0.03, "#A98A5E"), "paperCut");
    s += gD(pD(`M${W * 0.3} ${H * 0.5} C${W * 0.36} ${H * 0.43} ${W * 0.64} ${H * 0.43} ${W * 0.7} ${H * 0.5} L${W * 0.7} ${H * 0.52} L${W * 0.3} ${H * 0.52} Z`, C.grassDeep), "paperFlat");
    let g = "";
    for (let i = 0; i < 9; i++) { const x = W * (0.36 + i * 0.035); g += pD(`M${x - 6} ${H * 0.47} L${x + (i % 2 ? 4 : -4)} ${H * (0.4 - (i % 3) * 0.012)} L${x + 6} ${H * 0.47} Z`, "#5C9A47"); }
    s += gD(g, "paperCut");
    s += leafyTree(W * 0.4, H * 0.45, H * 0.3, 3) + leafyTree(W * 0.62, H * 0.45, H * 0.24, 6);
    return docLight(W, H, s);
  }
  if (kind === "sponge") s += sponge(W * 0.32, fy + 10, H * 0.3, { n: 1, seed: 7 }) + sponge(W * 0.66, fy + 10, H * 0.38, { n: 1, seed: 8 });
  return docLight(W, H, s);
}

// Câu q5 (4:5, nước nông xanh)
function q5(kind) {
  const { W, H } = P45, fy = H * 0.8;
  if (kind === "no_sea") return docLight(W, H, earlyLand(W, H, { sky: "orange", gy: H * 0.44, clouds: 0, dryCracks: 9, seed: 21 }));
  if (kind === "volcano") {
    let s = rect(-5, -5, W + 10, H * 0.62, E.skyBlue);
    s += gD(pD(`M-10 ${H * 0.68} L-10 ${H * 0.56} C${W * 0.2} ${H * 0.52} ${W * 0.5} ${H * 0.54} ${W * 0.78} ${H * 0.68} Z`, E.ground.face), "paperE");
    s += volcano(W * 0.32, H * 0.6, W * 0.5, H * 0.24, { ash: true, col: E.rockDark, seed: 8 });
    s += waveSea(W, H * 0.62, H, { col: E.water, seed: 4, waves: 8 });
    return docLight(W, H, s);
  }
  let s = shallowWater(W, H, { surfaceY: H * 0.12, floorY: fy, sun: false, seed: 13 });
  if (kind === "life") s += stromatolite(W * 0.5, fy + 12, W * 0.66, H * 0.2, { seed: 5 }) + microbes(W * 0.08, H * 0.24, W * 0.84, H * 0.28, 6, { seed: 4, r: 22 });
  if (kind === "sponges") s += stromatolite(W * 0.3, fy + 12, W * 0.5, H * 0.16, { mat: false, seed: 6 }) + sponge(W * 0.68, fy + 12, H * 0.3, { n: 1, seed: 15 }) + sponge(W * 0.84, fy + 14, H * 0.22, { n: 1, seed: 16 });
  if (kind === "shells") s += stromatolite(W * 0.3, fy + 12, W * 0.5, H * 0.16, { mat: false, seed: 6 }) + trilobite(W * 0.72, fy + H * 0.07, H * 0.17, { rot: -80 });
  return docLight(W, H, s);
}

function openQ() {
  const { W, H } = R52, fy = H * 0.8;
  let s = shallowWater(W, H, { surfaceY: H * 0.14, floorY: fy, sun: true, seed: 15 });
  s += greenMat(-10, W * 0.46, fy + 4, { th: 18, seed: 6 }) + stromatolite(W * 0.24, fy + 8, W * 0.16, H * 0.3, { seed: 7 });
  for (let i = 0; i < 4; i++) s += bubbles(W * (0.06 + i * 0.12), fy - 16, H * 0.3, { n: 5, seed: 20 + i, r: 6 });
  s += sponge(W * 0.6, fy + 8, H * 0.42, { n: 3, seed: 3 }) + trilobite(W * 0.78, fy + H * 0.08, H * 0.24, { rot: 80 }) + trilobite(W * 0.92, fy + H * 0.1, H * 0.2, { rot: -75 });
  return docLight(W, H, s);
}
function vocabSingle() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, E.waterPale.face) + gD(cD(W / 2, H / 2, H * 0.44, E.waterPale.light, ' opacity="0.6"'), "paperCut");
  s += microbe(W / 2, H / 2, H * 0.17, "rod", { col: E.microbeG, rot: -18 });
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
export const jobs = [
  [`${L}.w2.w2_cells`, () => w2("cells")],
  [`${L}.w2.w2_crystals`, () => w2("crystals")],
  [`${L}.w2.w2_grains`, () => w2("grains")],
  [`${L}.w2.w2_drops`, () => w2("drops")],
  [`${L}.learn.read.read_p1`, p1],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_rocks`, () => think("rocks")],
  [`${L}.learn.read.read_think_bones`, () => think("bones")],
  [`${L}.learn.read.read_think_tracks`, () => think("tracks")],
  [`${L}.arrange.arrange_empty`, () => arrange("empty")],
  [`${L}.arrange.arrange_cells`, () => arrange("cells")],
  [`${L}.arrange.arrange_mounds`, () => arrange("mounds")],
  [`${L}.arrange.arrange_sponges`, () => arrange("sponges")],
  [`${L}.arrange.arrange_shelled`, () => arrange("shelled")],
  [`${L}.q2.q2_stromatolites`, () => q2("stromatolites")],
  [`${L}.q2.q2_mats`, () => q2new("mats")],
  [`${L}.q2.q2_cells`, () => q2new("cells")],
  [`${L}.q2.q2_sponges`, () => q2new("sponges")],
  [`${L}.q4.q4_trees`, () => q4("trees")],
  [`${L}.q5.q5_sponges`, () => q5("sponges")],
  [`${L}.q4.q4_tiny_life`, () => q4("tiny_life")],
  [`${L}.q4.q4_shelled`, () => q4("shelled")],
  [`${L}.q4.q4_sponge`, () => q4("sponge")],
  [`${L}.q5.q5_life`, () => q5("life")],
  [`${L}.q5.q5_shells`, () => q5("shells")],
  [`${L}.q5.q5_no_sea`, () => q5("no_sea")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.single_celled`, vocabSingle],
];
if (!process.env.SK_NO_RUN) await run(jobs);
