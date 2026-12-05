// SK-109 (designer 1, 05/12): hình giấy cắt bài 1 "Con giống bố mẹ nhưng không y hệt"
// (content/scientist/di-truyen-va-thich-nghi/01-con-giong-bo-me.md, brief "[hình vẽ]"; w2 vẽ vì không có ảnh hợp lệ).
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai1.mjs [--repo] [lọc]
import {
  H, T, V, g, P, circ, ell, rect, r2, rng, mix, doc, card, roundWin, meadow, SQ, Q43, R45, R32, R52,
  catSit, catLie, horseHead, headDisc, link, horseStand, cattle, dog, pot, sunflower, sunDisc, woodBg, squared, beanRow,
  bean, ruler, pencil, pencilMark, clothBag, bowl, wateringCan, rabbitNest, birdV, penguin, snail, puppyPile, seedKind,
  cuttingGlass, windowBg, branchNest, lineBetween, groundBand, frog, lilyPad, tadpole, c3, tornBand, taperRibbon, poly, blob, run,
} from "./kit13.mjs";

const L = "con-giong-bo-me";
const R85 = { W: 1024, H: 640 };
const cream = (W, Hh, body) => card(W, Hh, body);

// ---------------------------------------------------------------------------
// Đoạn hai: bò mẹ nâu đỏ mặt trắng, bò bố đen, bê đen mặt trắng (3:2)
function p2() {
  const { W, H: Hh } = R32;
  let s = meadow(W, Hh, { gy: Hh * 0.6, seed: 5 });
  s += cattle(200, 600, 0.62, { coat: "hereford" });
  s += cattle(830, 600, 0.62, { coat: "angus", dir: -1 });
  s += cattle(470, 640, 0.5, { coat: "baldy", young: true });
  return doc(W, Hh, s, { bg: V.sky });
}
// Cây gia đình ngựa (horseTree)
function tree(W, Hh, rows, { r = 86, hs = 0.6 } = {}) {
  let s = rect(-5, -5, W + 10, Hh + 10, H.cream);
  const linkC = "#C9B993";
  for (const [pts] of rows.links) s += link(pts, 12, linkC);
  for (const d of rows.discs) s += headDisc(d.x, d.y, r, horseHead(d.x, d.y - r * 0.08, hs, { c: d.c, stripe: d.stripe }));
  return doc(W, Hh, s, { bg: H.cream });
}
function horseTreeP4() {
  const { W, H: Hh } = R32;
  const gm = { x: 270, y: 118, c: H.bay, stripe: true }, gf = { x: 530, y: 118, c: H.greyHorse };
  const mo = { x: 400, y: 340, c: H.lightBay, stripe: true }, fa = { x: 690, y: 340, c: H.blackHorse };
  const fo = { x: 545, y: 562, c: H.darkBay, stripe: true };
  return tree(W, Hh, { discs: [gm, gf, mo, fa, fo], links: [[[[gm.x, gm.y], [gf.x, gf.y]]], [[[400, 118], [400, 340]]], [[[mo.x, mo.y], [fa.x, fa.y]]], [[[545, 340], [545, 562]]]] }, { r: 100, hs: 0.72 });
}
function vocabTree() {
  const { W, H: Hh } = Q43;
  const gm = { x: 300, y: 128, c: H.bay, stripe: true }, gf = { x: 590, y: 128, c: H.greyHorse };
  const mo = { x: 445, y: 384, c: H.lightBay, stripe: true }, fa = { x: 720, y: 384, c: H.blackHorse };
  const f1 = { x: 470, y: 636, c: H.darkBay, stripe: true }, f2 = { x: 700, y: 636, c: H.blackHorse };
  return tree(W, Hh, { discs: [gm, gf, mo, fa, f1, f2], links: [[[[gm.x, gm.y], [gf.x, gf.y]]], [[[445, 128], [445, 384]]], [[[mo.x, mo.y], [fa.x, fa.y]]], [[[582, 384], [582, 520], [470, 520], [470, 636]]], [[[582, 520], [700, 520], [700, 636]]]] }, { r: 104, hs: 0.74 });
}

// Dừng lại nghĩ: mèo mẹ nằm + năm mèo con (khung tròn)
function think(kind) {
  const { W, H: Hh } = R32;
  return roundWin(W, Hh, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, r * 2, r * 2, "#E6E0CC");
    s += g(P(tornBand(cx - r - 10, cx + r + 10, cy + r * 0.1, cy + r + 10, 6, 3), "#C9B48A"), "paperFlat");
    s += catLie(cx - 30, cy + r * 0.22, 0.62, { coat: "mum" });
    const coats = kind === "same" ? ["same", "same", "same", "same", "same"] : kind === "mum" ? ["mum", "mum", "mum", "mum", "mum"] : ["chin", "patches", "tabby", "socks", "tail"];
    const sizes = kind === "different" ? [0.4, 0.46, 0.38, 0.44, 0.48] : [0.44, 0.44, 0.44, 0.44, 0.44];
    const xs = [-190, -95, 0, 95, 190];
    coats.forEach((c, i) => {
      const k = kind === "mum" ? sizes[i] * 0.95 : sizes[i];
      if (kind === "mum") s += catSit(cx + xs[i] + 14, cy + r * 0.74, k * 0.8, { coat: "mum" });
      else s += catSit(cx + xs[i] + 14, cy + r * 0.74, k, { coat: c, kit: true });
    });
    return s;
  });
}

// Chơi: năm thẻ vuông, mèo ngồi cùng tư thế
function kitCard(coat, adult = false) {
  const { W, H: Hh } = SQ;
  const s0 = adult ? 2.45 : 2.75;
  let s = g(ell(512, 920, 330, 30, "#E2D6B8"), "paperCut");
  s += catSit(adult ? 580 : 590, 920, s0, { coat, kit: !adult });
  return cream(W, Hh, s);
}

// Thí nghiệm: hạt đậu trên giấy kẻ ô
const LENS = {
  same: Array(10).fill(66),
  little: [58, 60, 62, 64, 65, 66, 67, 69, 71, 74],
  very: [24, 34, 44, 56, 66, 76, 86, 98, 110, 124],
};
function rowW(lens, gap) { return lens.reduce((a, l) => a + l * 0.62 + gap, -gap); }
function beanScene(W, Hh, lens, { gap = 14, lit = null, zoom = 1, y = null } = {}) {
  let s = woodBg(W, Hh);
  s += squared(W * 0.07, Hh * 0.1, W * 0.86, Hh * 0.8, { cell: 46 * zoom, rot: -1.5 });
  const ls = lens.map((l) => l * zoom), gg = gap * zoom;
  s += beanRow(W / 2 - rowW(ls, gg) / 2, y ?? Hh * 0.66, ls, { gap: gg, lit });
  return s;
}
const pred = (k) => () => { const { W, H: Hh } = R32; return doc(W, Hh, beanScene(W, Hh, LENS[k], { gap: k === "very" ? 10 : 14 })); };
function s1() {
  const { W, H: Hh } = R85;
  let s = woodBg(W, Hh) + squared(W * 0.3, Hh * 0.12, W * 0.62, Hh * 0.76, { rot: 2 });
  s += clothBag(W * 0.17, Hh * 0.82, 230);
  const rand = rng(12);
  for (let i = 0; i < 10; i++) s += bean(W * 0.4 + (i % 5) * 100 + rand() * 30, Hh * 0.36 + Math.floor(i / 5) * 170 + rand() * 40, 62 + rand() * 12, { rot: rand() * 180 });
  return doc(W, Hh, s);
}
function s2() {
  const { W, H: Hh } = R85;
  let s = woodBg(W, Hh) + squared(W * 0.06, Hh * 0.1, W * 0.88, Hh * 0.8, { rot: -1 });
  s += ruler(W * 0.16, Hh * 0.46, W * 0.66, 70);
  s += bean(W * 0.16 + 70, Hh * 0.46 - 40, 130, {});
  const rand = rng(3);
  for (let i = 0; i < 6; i++) s += bean(W * 0.2 + i * 110, Hh * 0.76 + rand() * 20, 64 + rand() * 10, { rot: 70 + rand() * 40 });
  return doc(W, Hh, s);
}
function s3() {
  const { W, H: Hh } = R85;
  let s = woodBg(W, Hh) + squared(W * 0.2, Hh * 0.08, W * 0.6, Hh * 0.84, { rot: 1 });
  const ws = [58, 62, 60, 66, 64, 60, 70, 62, 66, 64];
  ws.forEach((w, i) => { s += pencilMark(W * 0.38, Hh * 0.16 + i * 46, w * 1.4); });
  s += pencil(W * 0.62, Hh * 0.36, 300, 26, { rot: 62 });
  return doc(W, Hh, s);
}
const s4 = () => { const { W, H: Hh } = R85; return doc(W, Hh, beanScene(W, Hh, LENS.little, { zoom: 1.4, gap: 12, y: Hh * 0.7 })); };
const s5 = () => { const { W, H: Hh } = R85; return doc(W, Hh, beanScene(W, Hh, LENS.little, { zoom: 1.4, gap: 12, y: Hh * 0.7, lit: [4, 5, 6] })); };

// w2: cành giâm ra rễ trong cốc nước, bậu cửa có nắng (4:3)
function w2() {
  const { W, H: Hh } = Q43;
  let s = windowBg(W, Hh, { sill: Hh * 0.7 });
  s += cuttingGlass(W * 0.5, Hh * 0.72, 220);
  return doc(W, Hh, s);
}

// q2: chó con tai cụp lông xoăn (4:3) và bốn lựa chọn (4:5)
function q2() {
  const { W, H: Hh } = Q43;
  let s = meadow(W, Hh, { gy: Hh * 0.62, seed: 8 });
  s += dog(500, 700, 1.5, { ears: "flop", curly: true, young: true, col: H.dogCream });
  return doc(W, Hh, s, { bg: V.sky });
}
function q2opt(kind) {
  const { W, H: Hh } = R45;
  let s = g(ell(W / 2, 900, 380, 34, "#E2D6B8"), "paperCut");
  if (kind === "inherited") {
    s += dog(150, 760, 1.25, { ears: "flop", col: H.dogTan });
    s += dog(680, 760, 1.25, { ears: "up", curly: true, col: H.dogBrown, dir: -1 });
    s += dog(390, 960, 1.3, { ears: "flop", curly: true, young: true, col: H.dogTan });
  } else if (kind === "copied") {
    s += dog(560, 560, 0.95, { pose: "walk", ears: "up", col: H.dogBrown });
    s += dog(420, 700, 0.95, { pose: "walk", ears: "flop", col: H.dogTan });
    s += dog(190, 960, 1.6, { ears: "flop", curly: true, young: true, col: H.dogCream });
  } else if (kind === "food") {
    s += bowl(600, 900, 260, { full: true });
    s += dog(300, 900, 1.7, { pose: "eat", ears: "flop", curly: true, young: true, col: H.dogCream });
  } else {
    s += lineBetween(80, 740, 300, { post: 640 });
    // hai đôi tai giấy, hai mảng lông giấy treo trên dây
    s += g(P(poly([[150, 304], [190, 304], [170, 400]]), H.dogBrown.face) + P(poly([[200, 304], [240, 304], [220, 400]]), H.dogBrown.face), "paperE");
    s += g(P(blob([[300, 304], [340, 304], [346, 380], [320, 420], [296, 380]]), H.dogTan.deep) + P(blob([[352, 304], [392, 304], [398, 380], [372, 420], [348, 380]]), H.dogTan.deep), "paperE");
    let cur = ""; for (let i = 0; i < 9; i++) cur += circ(470 + (i % 3) * 30, 330 + Math.floor(i / 3) * 30, 20, H.dogCream.face);
    s += g(cur, "paperE");
    s += g(rect(600, 304, 100, 100, H.dogTan.face), "paperE");
    s += dog(400, 950, 1.75, { ears: "flop", curly: true, young: true, col: H.dogCream });
  }
  return cream(W, Hh, s);
}
// q3: thỏ mẹ và sáu thỏ con trong ổ (4:3), bốn thẻ (1:1)
function q3() { const { W, H: Hh } = Q43; let s = meadow(W, Hh, { gy: Hh * 0.45, seed: 11 }) + rabbitNest(W / 2, Hh * 0.86, 720); return doc(W, Hh, s, { bg: V.sky }); }
function q3bank(kind) {
  const { W, H: Hh } = SQ;
  let s = "";
  if (kind === "litter") s += puppyPile(512, 820, 760);
  else if (kind === "herd") {
    s += meadow(W, Hh, { gy: 560, seed: 4 });
    s += cattle(250, 740, 0.62, { coat: "hereford", graze: true }) + cattle(720, 700, 0.55, { coat: "hereford", dir: -1 }) + cattle(560, 900, 0.62, { coat: "hereford", graze: true });
    return doc(W, Hh, s, { bg: V.sky });
  } else if (kind === "flock") {
    s += rect(-5, -5, W + 10, Hh + 10, "#CFE0E3") + birdV(512, 300, 900, { n: 9 });
    s += g(P(tornBand(-20, W + 20, 880, Hh + 20, 10, 3), V.grassTop), "paperFlat");
  } else s += rect(-5, -5, W + 10, Hh + 10, "#DCE7E2") + branchNest(512, 560, 480);
  return cream(W, Hh, s);
}
// q4: bốn chim cánh cụt cùng loài (4:3), bốn lựa chọn (4:5)
function q4() {
  const { W, H: Hh } = Q43;
  let s = rect(-5, -5, W + 10, Hh + 10, "#DCE7EA") + g(P(tornBand(-20, W + 20, 560, Hh + 20, 6, 4), "#F4F0E6"), "paperFlat");
  [0, 1, 2, 3].forEach((i) => { s += penguin(200 + i * 210, 690, 420, { bib: i }); });
  return doc(W, Hh, s);
}
function q4opt(kind) {
  const { W, H: Hh } = R45;
  let s = "";
  if (kind === "puppies") {
    s += g(ell(W / 2, 880, 380, 30, "#E2D6B8"), "paperCut");
    const sp = [[[-30, -100, 26], [10, -160, 20], [-50, -50, 18], [20, -60, 14]], [[-40, -120, 14]], [[-20, -110, 50]]];
    [[200, 620], [580, 620], [390, 960]].forEach(([x, y], i) => { s += dog(x - 40, y, 1.3, { ears: "flop", young: true, col: H.dogWhite, spots: sp[i], earCol: i === 1 ? H.dogWhite.deep : H.dogBlack.face }); });
  } else if (kind === "snails") {
    s += g(P(`M60 900 Q120 300 410 160 Q700 300 760 900 Q410 980 60 900 Z`, H.leafSun.face), "paperE") + g(P(taperRibbon([[410, 940], [410, 500], [410, 200]], 16, 6, 8), H.leafSun.light), "paperCut");
    const cols = [c3("#E8C860", "#C4A23C", "#F2DC8E"), c3("#E9A9A0", "#C98880", "#F4C8C0"), c3("#9A6E4C", "#72503A", "#B98E68"), c3("#E8C860", "#C4A23C", "#F2DC8E")];
    [[220, 420, 0], [520, 400, 1], [250, 760, 5], [540, 760, 1]].forEach(([x, y, b], i) => { s += snail(x, y, 60, { col: cols[i], bands: b, dir: i % 2 ? -1 : 1 }); });
  } else if (kind === "cat_dog") {
    s += g(ell(W / 2, 880, 380, 30, "#E2D6B8"), "paperCut");
    s += catSit(270, 880, 1.25, { coat: "ginger" }) + dog(560, 880, 1.15, { ears: "up", col: H.dogBrown, dir: -1 });
  } else {
    s += rect(-5, 520, W + 10, Hh, H.water.face) + g(P(tornBand(-20, W + 20, 520, Hh + 20, 5, 4), H.water.deep), "paperFlat") + g(P(tornBand(-20, W + 20, 534, Hh + 20, 5, 5), H.water.face), "paperFlat");
    s += lilyPad(430, 520, 250, 70);
    s += frog(440, 500, 1.15, -1).svg;
    s += tadpole(360, 820, 3);
  }
  return cream(W, Hh, s);
}
// q5: năm cây hướng dương cùng tuổi, cao thấp khác chút (4:3), bốn lựa chọn (4:5)
function q5() {
  const { W, H: Hh } = Q43;
  let s = rect(-5, -5, W + 10, Hh + 10, V.sky) + sunDisc(880, 110, 60);
  s += groundBand(-20, W + 20, 640, Hh + 20, { seed: 6 });
  [500, 450, 540, 480, 520].forEach((h, i) => { s += sunflower(130 + i * 170, 650, h, 62, { seed: i + 3, leaves: 3 }); });
  s += wateringCan(950, 720, 140);
  return doc(W, Hh, s);
}
function q5opt(kind) {
  const { W, H: Hh } = R45;
  let s = "";
  if (kind === "mix") {
    s += sunflower(W / 2, 640, 120, 210, { leaves: 0 });
    const st = ["wide", "thin", "dark", "pale", "mid"];
    st.forEach((k, i) => { s += seedKind(170 + i * 120, 860, 120, { stripe: k }); });
  } else if (kind === "water") {
    s += groundBand(-20, W + 20, 820, Hh + 20, { seed: 3 }) + g(P(tornBand(440, W + 20, 826, Hh + 20, 4, 9), H.soilDry.face), "paperFlat");
    s += sunflower(260, 830, 520, 74, { leaves: 3 }) + sunflower(600, 830, 500, 70, { seed: 9, leaves: 3 });
    s += wateringCan(130, 300, 220, { pour: true, tilt: 28 });
  } else if (kind === "tried") {
    s += groundBand(-20, W + 20, 880, Hh + 20, { seed: 4 });
    s += sunflower(W / 2, 890, 800, 80, { leaves: 4 });
  } else {
    s += g(ell(W / 2, 860, 360, 40, "#E2D6B8"), "paperCut");
    s += seedKind(250, 360, 230, { kind: "sun" }) + seedKind(570, 360, 230, { kind: "pumpkin" }) + seedKind(250, 700, 200, { kind: "corn" }) + seedKind(570, 700, 220, { kind: "bean" });
  }
  return cream(W, Hh, s);
}
// Câu hỏi mở: hai ngựa có vệt trắng, ngựa con nấp sau bụi cỏ (5:2)
function openQ() {
  const { W, H: Hh } = R52;
  let s = meadow(W, Hh, { gy: Hh * 0.7, seed: 9 });
  s += horseStand(250, 392, 0.82, { blaze: true, c: H.bay });
  s += horseStand(790, 392, 0.82, { blaze: true, c: H.lightBay, dir: -1 });
  // hai tai ngựa con nhô sau bụi cỏ
  s += g(P(poly([[488, 262], [500, 178], [522, 262]]), H.darkBay.face) + P(poly([[530, 262], [546, 180], [564, 262]]), H.darkBay.face), "paperFlat");
  let gr = "";
  const rand = rng(4);
  for (let i = 0; i < 40; i++) { const x = 400 + i * 6, h = 120 + rand() * 70; gr += P(taperRibbon([[x, 400], [x + (rand() - 0.5) * 30, 400 - h * 0.6], [x + (rand() - 0.5) * 50, 400 - h]], 20, 4, 6), i % 2 ? "#7E9A4E" : "#9DB86A"); }
  s += g(gr, "paperE");
  return doc(W, Hh, s, { bg: V.sky });
}

export const jobs = [
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p4`, horseTreeP4],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.learn.read.read_think_different`, () => think("different")],
  [`${L}.learn.read.read_think_mum`, () => think("mum")],
  [`${L}.arrange.arrange_chin`, () => kitCard("chin")],
  [`${L}.arrange.arrange_socks`, () => kitCard("socks")],
  [`${L}.arrange.arrange_mum`, () => kitCard("mum", true)],
  [`${L}.arrange.arrange_patches`, () => kitCard("patches")],
  [`${L}.arrange.arrange_tail`, () => kitCard("tail")],
  [`${L}.experiment.exp.exp_pred_same`, pred("same")],
  [`${L}.experiment.exp.exp_pred_little`, pred("little")],
  [`${L}.experiment.exp.exp_pred_very`, pred("very")],
  [`${L}.experiment.exp.exp_s1`, s1],
  [`${L}.experiment.exp.exp_s2`, s2],
  [`${L}.experiment.exp.exp_s3`, s3],
  [`${L}.experiment.exp.exp_s4`, s4],
  [`${L}.experiment.exp.exp_s5`, s5],
  [`${L}.q2`, q2],
  [`${L}.q2.q2_inherited`, () => q2opt("inherited")],
  [`${L}.q2.q2_copied`, () => q2opt("copied")],
  [`${L}.q2.q2_food`, () => q2opt("food")],
  [`${L}.q2.q2_chose`, () => q2opt("chose")],
  [`${L}.q3`, q3],
  [`${L}.q3.q3_litter`, () => q3bank("litter")],
  [`${L}.q3.q3_herd`, () => q3bank("herd")],
  [`${L}.q3.q3_flock`, () => q3bank("flock")],
  [`${L}.q3.q3_nest`, () => q3bank("nest")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_puppies`, () => q4opt("puppies")],
  [`${L}.q4.q4_snails`, () => q4opt("snails")],
  [`${L}.q4.q4_cat_dog`, () => q4opt("cat_dog")],
  [`${L}.q4.q4_tadpole`, () => q4opt("tadpole")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_mix`, () => q5opt("mix")],
  [`${L}.q5.q5_water`, () => q5opt("water")],
  [`${L}.q5.q5_tried`, () => q5opt("tried")],
  [`${L}.q5.q5_kinds`, () => q5opt("kinds")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.family_tree`, vocabTree],
];
if (!process.env.SK_NO_RUN) await run(jobs);
