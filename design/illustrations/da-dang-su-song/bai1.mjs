// SK-107 (designer 1, 05/12): hình giấy cắt bài 1 "Vì sao xếp nhóm sinh vật?"
// (content/scientist/da-dang-su-song/01-vi-sao-xep-nhom.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai1.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, R85, V, T, D, card, g, P, rect, circ, ell, rng, uid, r2, tornBand, leafyTree, reed, pondScene,
  elephant, mouse, cat, duck, lilyPad, frogA, fishSide, featureRing, threeKingdoms, flyersTrio, twoSorts, pondMix, animalCluster, fitAnimal, snowSlope,
  wildcat, sapling, mushroom, rabbitA, leafPath, run,
} from "./kit14.mjs";
import { nestWithEggs } from "../vong-doi-va-sinh-san/kit14.mjs";

const L = "vi-sao-xep-nhom";

/** Dải đất kem thấp ở đáy thẻ (nền chung các lựa chọn 4:5). */
const groundBand = (W, H, gy = H * 0.86, seed = 4) => g(P(tornBand(-20, W + 20, gy, H + 20, 6, seed), V.creamDeep), "paperFlat");

// ---------------------------------------------------------------------------
// Thí nghiệm "Sort your leaves": lá A–D mép trơn, E–H răng cưa/có thuỳ; A B E F to, C D G H nhỏ.
const SMOOTH = ["A", "B", "C", "D"], JAG = ["E", "F", "G", "H"], BIG = ["A", "B", "E", "F"], SMALL = ["C", "D", "G", "H"];
const pred = (right) => () => card(R32.W, R32.H, twoSorts(R32.W, R32.H, { left: { piles: [SMOOTH, JAG] }, right: { piles: right } }));
const step = (o) => () => card(R85.W, R85.H, twoSorts(R85.W, R85.H, o));

// ---------------------------------------------------------------------------
// Câu q2 (4:5, nền kem chung)
function q2(kind) {
  const { W, H } = R45;
  const gy = H * 0.86;
  let s = groundBand(W, H, gy);
  if (kind === "feathers") {
    s = "";
    s += feather2(W * 0.5, H * 0.48, H * 0.36);
  } else if (kind === "water") {
    const wy = H * 0.46;
    s = pondScene(W, H, { waterY: wy, seed: 5 });
    s += lilyPad(W * 0.3, wy + 16, 150, 34) + frogA(W * 0.3, wy + 6, 1.05, 1);
    s += duck(W * 0.72, wy + 18, 0.62, { pose: "swim", dir: -1 });
    s += fishSide(W * 0.5, wy + (H - wy) * 0.52, 1.05, { dir: -1 });
  } else if (kind === "size") {
    s += elephant(W * 0.4, gy + 6, 1.2) + mouse(W * 0.88, gy + 4, 0.5, { dir: -1, tailLen: 50 });
  } else if (kind === "pet") {
    // tường kem, khung cửa sổ nhìn ra rừng, thảm đỏ son, mèo nằm
    s = rect(-5, -5, W + 10, H + 10, D.wall);
    const wx = W * 0.2, wy = H * 0.1, ww = W * 0.6, wh = H * 0.38;
    s += g(rect(wx - 18, wy - 18, ww + 36, wh + 36, D.frame), "paperE");
    s += rect(wx, wy, ww, wh, "#DCE6E3");
    const id = uid("win");
    s += `<defs><clipPath id="${id}"><rect x="${r2(wx)}" y="${r2(wy)}" width="${r2(ww)}" height="${r2(wh)}"/></clipPath></defs><g clip-path="url(#${id})">`;
    for (let i = 0; i < 4; i++) s += leafyTree(wx + ww * (0.12 + i * 0.27), wy + wh + 20, wh * (0.8 + (i % 2) * 0.25), 3 + i);
    s += `</g>`;
    s += g(rect(wx + ww / 2 - 7, wy, 14, wh, D.frame) + rect(wx, wy + wh / 2 - 7, ww, 14, D.frame), "paperFlat");
    s += g(rect(-5, H * 0.66, W + 10, H * 0.4, D.wallDeep), "paperFlat");
    s += g(ell(W * 0.5, H * 0.82, W * 0.42, H * 0.07, D.rugDeep), "paperE") + g(ell(W * 0.5, H * 0.815, W * 0.38, H * 0.055, D.rug), "paperFlat") + g(ell(W * 0.5, H * 0.815, W * 0.26, H * 0.032, D.rugLight), "paperCut", ' opacity="0.7"');
    s += cat(W * 0.44, H * 0.83, 0.95, { pose: "lie" });
  }
  return card(W, H, s);
}
/** Lông vũ xanh lam to nằm chéo (giữa khung): trục + phiến hai bên, khía nhỏ. */
function feather2(cx, cy, Lh) {
  const c = D.feather, rot = -38;
  const tf = ` transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})"`;
  let vane = P(`M0 ${-Lh} C${Lh * 0.3} ${-Lh * 0.7} ${Lh * 0.28} ${Lh * 0.3} 0 ${Lh * 0.62} C${-Lh * 0.3} ${Lh * 0.3} ${-Lh * 0.28} ${-Lh * 0.7} 0 ${-Lh} Z`, c.col);
  let hi = P(`M0 ${-Lh * 0.92} C${Lh * 0.22} ${-Lh * 0.6} ${Lh * 0.2} ${Lh * 0.2} 0 ${Lh * 0.5} Z`, c.light, ' opacity="0.7"');
  let notch = "";
  for (const [y, side] of [[-0.2, 1], [0.15, -1], [0.38, 1]]) notch += P(`M${side * Lh * 0.3} ${Lh * y} L${side * Lh * 0.06} ${Lh * (y + 0.05)} L${side * Lh * 0.3} ${Lh * (y + 0.07)} Z`, V.cream);
  const shaft = rect(-5, -Lh * 0.95, 10, Lh * 1.95, c.deep, ' rx="5"');
  return g(`<g${tf}>${vane}</g>`, "paperE") + g(`<g${tf}>${hi}${notch}${shaft}</g>`, "paperCut");
}

// ---------------------------------------------------------------------------
// Câu q3 (thẻ ngân hàng 1:1, nền kem chung)
function q3(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "kingdom") {
    const r = W * 0.155;
    [["rabbit", 0.18], ["plant", 0.5], ["fungus", 0.82]].forEach(([k, fx]) => {
      const cx = W * fx, cy = H * 0.5, id = uid("kw");
      s += g(circ(cx, cy, r + 10, T.giay_lom), "paperLift");
      s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs><g clip-path="url(#${id})">${rect(cx - r, cy - r, 2 * r, 2 * r, T.giay)}`;
      s += g(rect(cx - r, cy + r * 0.55, 2 * r, r, "#D9C99A"), "paperFlat");
      if (k === "rabbit") s += fitAnimal("rabbit", cx, cy + r * 0.62, r * 1.3, r * 1.3);
      if (k === "plant") s += sapling(cx, cy + r * 0.62, r * 1.35);
      if (k === "fungus") s += mushroom(cx, cy + r * 0.62, r * 1.15);
      s += `</g>`;
    });
  } else if (kind === "habitat") {
    s = pondScene(W, H, { waterY: H * 0.5, seed: 6 });
    s += g(reed(W * 0.3, H, H * 0.75, { lean: -12, w: 16, col: V.reedDeep, head: true }) + reed(W * 0.36, H, H * 0.62, { lean: 10, w: 14, col: V.reed, head: true }) + reed(W * 0.7, H, H * 0.7, { lean: 16, w: 15, col: V.reed, head: true }), "paperFlat");
  } else if (kind === "forest") {
    s = rect(-5, -5, W + 10, H + 10, "#E4E9D6");
    s += g(P(tornBand(-20, W + 20, H * 0.8, H + 20, 8, 3), V.grassDeep), "paperFlat");
    const cols = [["#4E6E3E", "#3B5A30", "#6C8A52"], ["#6F8F4E", "#55733C", "#8DAA6A"], ["#88A562", "#6E8A4C", "#A6BE82"]];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 5; i++) {
      const [leaf, deep, light] = cols[row];
      s += leafyTree(W * (0.08 + i * 0.21 + (row % 2) * 0.1), H * (0.62 + row * 0.11), H * (0.5 - row * 0.06), 3 + i + row * 5, { leaf, deep, light });
    }
  } else if (kind === "season") {
    s = rect(-5, -5, W + 10, H + 10, "#EFE6CF");
    s += g(P(tornBand(-20, W + 20, H * 0.84, H + 20, 6, 5), V.grassDeep), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.86, H + 20, 6, 8), V.grassTop), "paperFlat");
    s += seasonTree(W * 0.5, H * 0.86, H * 0.72);
  }
  return card(W, H, s);
}
/** Cây một mình, nửa tán trái xanh, nửa tán phải vàng cam, vài lá cam đang rơi. */
function seasonTree(x, base, h) {
  let s = g(P(`M${x - h * 0.05} ${base} L${x - h * 0.025} ${base - h * 0.62} L${x + h * 0.025} ${base - h * 0.62} L${x + h * 0.05} ${base} Z`, V.bark), "paperFlat");
  const rand = rng(7);
  let green = "", orange = "", gd = "", od = "";
  for (let i = 0; i < 22; i++) {
    const a = Math.PI * (1.05 + rand() * 0.9) - Math.PI / 2, rr = h * (0.08 + rand() * 0.24);
    const px = x + Math.sin(a) * rr * 1.2, py = base - h * 0.66 + Math.cos(a) * rr * 0.55 - rand() * h * 0.12, cr = h * (0.1 + rand() * 0.05);
    if (px < x) { gd += circ(px + 6, py + 8, cr, "#55803A"); green += circ(px, py, cr * 0.94, "#6E9A48"); }
    else { od += circ(px + 6, py + 8, cr, "#B9682E"); orange += circ(px, py, cr * 0.94, "#D98A3E"); }
  }
  s += g(gd + od, "paperE") + g(green + orange, "paperFlat");
  let fall = "";
  for (let i = 0; i < 8; i++) fall += P(leafPath(x + h * (0.12 + rand() * 0.42), base - h * (0.05 + rand() * 0.38), 46, 22, rand() * 180, "smooth"), i % 2 ? "#D98A3E" : "#E2A52A");
  return s + g(fall, "paperE");
}

// ---------------------------------------------------------------------------
// Câu q5 (4:5, nền kem chung)
function q5(kind) {
  const { W, H } = R45;
  const gy = H * 0.86;
  let s = groundBand(W, H, gy);
  if (kind === "mammal") s += animalCluster(W, H * 0.9, ["batHang", "whale", "cow", "cat"], { ground: false, fill: 0.9 });
  else if (kind === "cat") s += wildcat(W * 0.4, gy + 6, 1.55);
  else if (kind === "cold") s = snowSlope(W, H);
  else if (kind === "eggs") {
    s += g(P(tornBand(-20, W + 20, H * 0.7, H + 20, 8, 6), "#D9C99A"), "paperFlat");
    s += nestWithEggs(W * 0.5, H * 0.72, W * 0.6, [[-0.12, 0.17, null], [0.12, 0.17, null]], { kind: "grass", seed: 7 });
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
const jobs = [
  [`${L}.learn.read.read_p2`, () => card(R32.W, R32.H, featureRing(R32.W, R32.H))],
  [`${L}.learn.read.read_p4`, () => card(R32.W, R32.H, threeKingdoms(R32.W, R32.H))],
  [`${L}.learn.read.read_think_yes`, () => flyersTrio(R32.W, R32.H, "yes")],
  [`${L}.learn.read.read_think_no`, () => flyersTrio(R32.W, R32.H, "no")],
  [`${L}.learn.read.read_think_two`, () => flyersTrio(R32.W, R32.H, "two")],
  [`${L}.experiment.exp.exp_pred_same`, pred([SMOOTH, JAG])],
  [`${L}.experiment.exp.exp_pred_change`, pred([["A", "B", "E"], ["C", "D", "F", "G", "H"]])],
  [`${L}.experiment.exp.exp_pred_all`, pred([JAG, SMOOTH])],
  [`${L}.experiment.exp.exp_s1`, step({ loose: ["A", "E", "C", "G", "B", "F", "D", "H"], pencil: true })],
  [`${L}.experiment.exp.exp_s2`, step({ left: { piles: [SMOOTH, JAG] }, right: { blank: true } })],
  [`${L}.experiment.exp.exp_s3`, step({ left: { outlines: [SMOOTH, JAG] }, right: { blank: true }, aside: ["B", "E", "A", "F", "C", "G", "D", "H"], pencil: [0.3, 0.5, -24], sheetW: 0.36 })],
  [`${L}.experiment.exp.exp_s4`, step({ left: { faceDown: true }, right: { piles: [BIG, SMALL] } })],
  [`${L}.experiment.exp.exp_s5`, step({ left: { outlines: [SMOOTH, JAG] }, right: { outlines: [BIG, SMALL] }, aside: ["B", "E", "A", "F", "C", "G", "D", "H"], sheetW: 0.36 })],
  [`${L}.q2.q2_feathers`, () => q2("feathers")],
  // thẻ từ vựng 4:3 (dev 05/12: không same_as hình 4:5): cùng lông vũ xanh lam, khung ngang
  [`${L}.vocab.characteristic`, () => card(Q43.W, Q43.H, feather2(Q43.W * 0.47, Q43.H * 0.45, Q43.H * 0.47))],
  [`${L}.q2.q2_water`, () => q2("water")],
  [`${L}.q2.q2_size`, () => q2("size")],
  [`${L}.q2.q2_pet`, () => q2("pet")],
  [`${L}.q3.q3_kingdom`, () => q3("kingdom")],
  [`${L}.q3.q3_habitat`, () => q3("habitat")],
  [`${L}.q3.q3_forest`, () => q3("forest")],
  [`${L}.q3.q3_season`, () => q3("season")],
  [`${L}.q5.q5_mammal`, () => q5("mammal")],
  [`${L}.q5.q5_cat`, () => q5("cat")],
  [`${L}.q5.q5_cold`, () => q5("cold")],
  [`${L}.q5.q5_eggs`, () => q5("eggs")],
  [`${L}.open_response.open`, () => card(R52.W, R52.H, pondMix(R52.W, R52.H))],
];
await run(jobs);
