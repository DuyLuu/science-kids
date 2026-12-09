// SK-109 (designer 1, 05/12): hình giấy cắt bài 2 "Di truyền hay môi trường?"
// (content/scientist/di-truyen-va-thich-nghi/02-di-truyen-hay-moi-truong.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai2.mjs [--repo] [lọc]
import {
  H, T, V, g, P, circ, ell, rect, r2, rng, mix, doc, card, roundWin, meadow, SQ, Q43, R45, R32, R52, c3,
  horseStand, horseLie, scarOn, dog, flamingo, lakeBg, shrimp, algae, pot, plantIn, sunflower, daisy, groundBand,
  shadePatch, sunPatch, sunDisc, woodBg, bean, bowl, dogBed, wateringCan, windowBg, tigerCub, clothBag, tornBand,
  taperRibbon, poly, blob, run, bush, eye,
} from "./kit13.mjs";
import { podOpen } from "../vong-doi-va-sinh-san/kit58.mjs";

const L = "di-truyen-hay-moi-truong";
const cream = (W, Hh, body) => card(W, Hh, body);
const floor = (W, y) => g(ell(W / 2, y, W * 0.44, 30, "#E2D6B8"), "paperCut");

// w1: chó con ngồi một mình (4:3) + bốn lựa chọn (4:5)
function w1() { const { W, H: Hh } = Q43; return doc(W, Hh, meadow(W, Hh, { gy: Hh * 0.6, seed: 13 }) + dog(500, 700, 1.6, { ears: "flop", young: true, col: H.dogTan }), { bg: V.sky }); }
function w1opt(k) {
  const { W, H: Hh } = R45;
  let s = floor(W, 900);
  if (k === "both") { s += dog(130, 640, 0.95, { pose: "stand", ears: "flop", col: H.dogTan }) + dog(700, 640, 0.95, { pose: "stand", ears: "up", col: H.dogBrown, dir: -1 }) + dog(380, 950, 1.3, { ears: "flop", young: true, col: H.dogTan }); }
  else if (k === "mother") s += dog(330, 880, 1.45, { pose: "stand", ears: "flop", col: H.dogTan });
  else if (k === "food") s += bowl(W / 2, 860, 460, { full: true });
  else {
    // SK-154: ba chó con cùng lứa nằm sát nhau, mỗi con một kiểu đốm
    s += litterThree(W / 2 - 30, 900, 680);
  }
  return cream(W, Hh, s);
}
// ba chó con nằm sát nhau (cùng nền kem, không ổ, không chó lớn)
function litterThree(x, base, w) {
  const dots = [[[-0.05, -0.02, 0.035], [0.03, -0.05, 0.028], [-0.08, 0.03, 0.022]], [[0.04, -0.01, 0.07]], [[-0.04, -0.04, 0.03], [0.05, 0.02, 0.026]]];
  const cols = [H.dogWhite, H.dogWhite, H.dogWhite];
  const spot = [H.dogBlack.face, H.dogBrown.face, H.dogTan.face];
  const pos = [[-0.3, 0.0, 1], [0.27, 0.0, 1], [-0.02, -0.11, 1]];
  let s = "";
  [2, 0, 1].forEach((i) => {
    const [a, b, d] = pos[i];
    const bx = x + a * w, by = base - w * 0.12 + b * w, c = cols[i];
    s += g(ell(bx, by, w * 0.21, w * 0.115, c.face), "paperE");
    let sp = ""; dots[i].forEach(([dx, dy, rr]) => { sp += circ(bx + dx * w, by + dy * w, rr * w, spot[i]); });
    s += g(sp, "paperCut");
    s += g(circ(bx + d * w * 0.17, by - w * 0.025, w * 0.082, c.face) + ell(bx + d * w * 0.115, by - w * 0.04, w * 0.036, w * 0.065, spot[i]), "paperFlat");
    s += g(ell(bx + d * w * 0.23, by - w * 0.005, w * 0.03, w * 0.02, c.deep), "paperCut");
    s += eye(bx + d * w * 0.185, by - w * 0.035, w * 0.012, { closed: true });
  });
  return s;
}
// twoPots: chậu trái nắng (cây thấp rậm), chậu phải râm (cây cao mảnh nhạt)
function twoPots(W, Hh, { grown = true, seeds = false, scale = 1 } = {}) {
  let s = rect(-5, -5, W / 2 + 5, Hh + 10, "#F3E6C2") + rect(W / 2, -5, W / 2 + 5, Hh + 10, H.shade);
  s += sunPatch(W * 0.06, -10, W * 0.4, Hh + 20, 0.75) + shadePatch(W / 2, -10, W / 2 + 10, Hh + 20, 0.25);
  s += g(rect(-10, Hh * 0.86, W + 20, Hh, "#D9C49A"), "paperE");
  const pw = W * 0.2 * scale, base = Hh * 0.88, top = base - pw * 0.82;
  for (const [x, kind] of [[W * 0.27, "bushy"], [W * 0.73, "leggy"]]) {
    s += pot(x, base, pw);
    if (grown) s += plantIn(x, top + 6, kind === "bushy" ? Hh * 0.42 : Hh * 0.62, { kind, seed: 5 });
    if (seeds) s += bean(x, top + 2, pw * 0.22, { rot: 10 });
  }
  return s;
}
const p3 = () => { const { W, H: Hh } = R32; return doc(W, Hh, twoPots(W, Hh)); };
// đoạn bốn: ngựa mẹ nằm nghỉ có vệt nhạt trên vai, ngựa con nằm cạnh trơn
function p4() {
  const { W, H: Hh } = R32;
  let s = meadow(W, Hh, { gy: Hh * 0.5, seed: 21 });
  s += horseLie(330, 600, 1.2, { c: H.bay, scar: [60, -110, 70, -58] });
  s += horseLie(700, 640, 1.2, { c: H.bay, foal: true });
  return doc(W, Hh, s, { bg: V.sky });
}
// đoạn năm: hai hướng dương cùng giống, cùng tuổi
function p5() {
  const { W, H: Hh } = R32;
  let s = rect(-5, -5, W / 2 + 5, Hh + 10, "#F3E6C2") + rect(W / 2, -5, W / 2 + 5, Hh + 10, H.shade) + sunDisc(110, 90, 46);
  s += groundBand(-20, W / 2 + 10, 560, Hh + 20, { seed: 3 }) + groundBand(W / 2 - 10, W + 20, 560, Hh + 20, { dry: true, seed: 4 });
  s += shadePatch(W / 2, -10, W / 2 + 10, Hh + 20, 0.3);
  s += sunflower(280, 570, 480, 66, { leaves: 3 }) + sunflower(760, 570, 220, 36, { dry: true, leaves: 2, seed: 7 });
  return doc(W, Hh, s);
}
// Dừng lại nghĩ: ngựa mẹ có sẹo chân sau, ngựa con (cùng / không / nhỏ hơn)
function think(k) {
  const { W, H: Hh } = R32;
  return roundWin(W, Hh, (cx, cy, r) => {
    let s = meadow(cx * 2, cy * 2, { gy: cy + r * 0.1, seed: 4 });
    const gy = cy + r * 0.78;
    s += horseStand(cx - 150, gy, 0.95, { c: H.bay, scar: [-66, -80, 46, -70] });
    const fs = 0.68;
    const sc = k === "same" ? [-66, -80, 46 * 1, -70] : k === "smaller" ? [-66, -80, 20 / fs * 0.6, -70] : null;
    s += horseStand(cx + 110, gy + 10, fs, { c: H.bay, foal: true, scar: sc ? [sc[0], sc[1], k === "same" ? 46 * 0.95 / fs * 0.72 : 18, sc[3]] : null });
    return s;
  });
}
// Chơi: năm chặng hồng hạc (1:1, nền hồ nông)
function fl(k) {
  const { W, H: Hh } = SQ;
  const mound = k === "hatch" || k === "new_chick" ? [k === "hatch" ? 512 : 620, 420, 170] : null;
  let s = lakeBg(W, Hh, { wy: 620, mound });
  if (k === "hatch") {
    s += flamingo(512, 650 - 140, 1.5, { tone: "grey", pose: "chick" });
    s += g(P(poly([[640, 480], [700, 470], [690, 510], [650, 512]]), "#F7F3EA") + P(poly([[700, 486], [740, 480], [730, 512]]), "#EDE6D6"), "paperFlat");
  } else if (k === "eat") {
    s += flamingo(400, 860, 1.25, { tone: "grey", pose: "feed" });
    const rand = rng(5);
    for (let i = 0; i < 7; i++) s += shrimp(560 + rand() * 360, 760 + rand() * 200, 22 + rand() * 10, { rot: rand() * 2 });
    s += algae(640, 960, 80, { seed: 2 }) + algae(860, 990, 70, { seed: 4 });
  } else if (k === "pinkish") s += flamingo(470, 940, 1.6, { tone: "blush", pose: "stand" });
  else if (k === "adult") s += flamingo(470, 940, 1.6, { tone: "pink", pose: "oneleg" });
  else { s += flamingo(300, 960, 1.5, { tone: "pink", pose: "stand" }); s += flamingo(640, 650 - 140, 1.2, { tone: "grey", pose: "chick" }); }
  return doc(W, Hh, s);
}
// q1: đồng cỏ, con vật nhỏ ở xa (4:3)
function q1() {
  const { W, H: Hh } = Q43;
  let s = meadow(W, Hh, { gy: Hh * 0.56, seed: 31, tufts: 9 });
  s += bush(160, 440, 180, 110) + bush(860, 450, 220, 130, { seed: 8 });
  s += horseStand(420, 470, 0.2, { c: H.bay }) + horseStand(520, 476, 0.16, { c: H.lightBay, foal: true }) + dog(700, 480, 0.18, { pose: "stand", col: H.dogTan });
  return doc(W, Hh, s, { bg: V.sky });
}
function q1opt(k) {
  const { W, H: Hh } = R45;
  let s = floor(W, 900);
  if (k === "stripes") s += tigerCub(440, 900, 2.0);
  else if (k === "scar") s += horseStand(400, 900, 1.25, { c: H.bay, scar: [78, -84, 46, -70] });
  else if (k === "pink") s += flamingo(400, 960, 1.6, { tone: "pink", pose: "front" });
  else {
    // SK-154: cây non cao, mảnh, nhợt trong chậu trơn dưới bóng râm
    s += shadePatch(-10, 120, W + 20, Hh, 0.4);
    s += pot(W / 2, 880, 300) + plantIn(W / 2, 640, 540, { kind: "leggy", seed: 5 });
  }
  return cream(W, Hh, s);
}
const q2 = p3;
// q3: bàn gỗ: túi hạt đậu, hai chậu, bình tưới, cạnh cửa sổ (4:3)
function q3() {
  const { W, H: Hh } = Q43;
  let s = windowBg(W, Hh, { sill: Hh * 0.56 });
  s += g(rect(-10, Hh * 0.6, W + 20, Hh, H.wood.face), "paperE");
  s += clothBag(200, Hh * 0.9, 190) + pot(470, Hh * 0.9, 170) + pot(680, Hh * 0.9, 170) + wateringCan(890, Hh * 0.9, 150);
  return doc(W, Hh, s);
}
function q3opt(k) {
  const { W, H: Hh } = SQ;
  if (k === "seeds") { let s = woodBg(W, Hh) + podOpen(512, 460, 620, { n: 5 }); const rand = rng(4); for (let i = 0; i < 4; i++) s += bean(330 + i * 120, 760 + rand() * 40, 90, { rot: rand() * 60 }); return doc(W, Hh, s); }
  if (k === "sow") return doc(W, Hh, twoPots(W, Hh, { grown: false, seeds: true, scale: 1.5 }).replace(/#F3E6C2|#B9C6C6/g, "#EFE6CC"));
  if (k === "place") return doc(W, Hh, twoPots(W, Hh, { grown: false, scale: 1.5 }));
  return doc(W, Hh, twoPots(W, Hh, { scale: 1.2 }));
}
// q4: hồng hạc hồng cúi lọc nước (4:3) + bốn thẻ (1:1)
function q4() { const { W, H: Hh } = Q43; let s = lakeBg(W, Hh, { wy: 470 }) + flamingo(420, 700, 1.05, { tone: "pink", pose: "feed" }); return doc(W, Hh, s); }
function q4opt(k) {
  const { W, H: Hh } = SQ;
  let s = "";
  if (k === "diet") {
    s += g(P(blob([[160, 420], [500, 330], [880, 420], [900, 760], [520, 860], [130, 760]]), H.lake.deep), "paperE") + g(P(blob([[190, 440], [500, 360], [850, 440], [870, 740], [520, 830], [160, 740]]), H.lake.face), "paperFlat");
    const rand = rng(9);
    for (let i = 0; i < 10; i++) s += shrimp(260 + rand() * 480, 470 + rand() * 300, 40 + rand() * 14, { rot: rand() * 3 });
    s += algae(300, 760, 120, { seed: 3 }) + algae(700, 760, 110, { seed: 6 });
    return cream(W, Hh, s);
  }
  if (k === "habitat") return doc(W, Hh, lakeBg(W, Hh, { wy: 560, salt: true, sky: "#E8EFEC" }));
  if (k === "sunlight") return doc(W, Hh, rect(-5, -5, W + 10, Hh + 10, "#CFE0E3") + sunDisc(512, 500, 210));
  s += lakeBg(W, Hh, { wy: 620 });
  s += flamingo(250, 960, 1.45, { tone: "pink", pose: "stand" }) + flamingo(790, 960, 1.45, { tone: "pink", pose: "stand", dir: -1 });
  return doc(W, Hh, s);
}
// q5: hướng dương mẹ cao phía sau, ba cây thấp trên đất khô râm phía trước (4:3)
function q5() {
  const { W, H: Hh } = Q43;
  let s = rect(-5, -5, W + 10, Hh + 10, "#F3E6C2") + sunDisc(110, 90, 46);
  s += groundBand(-20, W + 20, 470, Hh + 20, { seed: 2 });
  s += sunflower(512, 480, 420, 66, { leaves: 3 });
  s += groundBand(-20, W + 20, 620, Hh + 20, { dry: true, seed: 5 }) + shadePatch(-10, 560, W + 20, Hh, 0.35);
  [250, 512, 780].forEach((x, i) => { s += sunflower(x, 650, 150 + i * 6, 28, { dry: true, leaves: 2, seed: i }); });
  return doc(W, Hh, s);
}
function q5opt(k) {
  const { W, H: Hh } = R45;
  let s = "";
  if (k === "environment") { s += groundBand(-20, W + 20, 760, Hh + 20, { dry: true, seed: 3 }) + shadePatch(-10, 200, W + 20, Hh, 0.35) + sunflower(W / 2, 780, 320, 54, { dry: true, leaves: 2 }); }
  else if (k === "parents") { s += sunDisc(680, 120, 50) + groundBand(-20, W + 20, 800, Hh + 20, { seed: 4 }) + sunflower(300, 810, 640, 70, { leaves: 3 }) + sunflower(580, 810, 220, 34, { leaves: 2, seed: 6 }); }
  else if (k === "kind") { s += groundBand(-20, W + 20, 760, Hh + 20, { dry: true, seed: 5 }) + daisy(W / 2, 770, 280, { n: 3 }); }
  else {
    s += floor(W, 880);
    s += g(rect(110, 260, 600, 620, "#3A3632"), "paperE") + g(rect(140, 290, 540, 560, "#4A4540"), "paperCut");
    s += pot(410, 850, 200, { soil: H.soilDry }) + sunflower(410, 690, 240, 40, { dry: true, leaves: 2 });
    s += g(rect(110, 230, 600, 50, "#55504A"), "paperE");
  }
  return cream(W, Hh, s);
}
// câu hỏi mở: hai chó trưởng thành cùng lứa, một con to hơn hẳn (5:2)
function openQ() {
  const { W, H: Hh } = R52;
  let s = meadow(W, Hh, { gy: Hh * 0.62, seed: 7 });
  s += dog(330, 392, 0.95, { pose: "stand", ears: "flop", col: H.dogTan });
  s += dog(720, 392, 0.6, { pose: "stand", ears: "flop", col: H.dogTan, dir: -1 });
  return doc(W, Hh, s, { bg: V.sky });
}
// thẻ từ "scar": cận cảnh chân trước ngựa nâu có vệt lông nhạt đã lành (4:3)
function vocabScar() {
  const { W, H: Hh } = Q43;
  let s = meadow(W, Hh, { gy: Hh * 0.7, seed: 3 });
  const c = H.bay;
  s += g(P(blob([[260, -20], [780, -20], [800, 140], [640, 200], [380, 200], [240, 140]]), c.face), "paperE"); // ngực, bụng
  s += g(P(taperRibbon([[390, 120], [400, 400], [410, 690]], 120, 84, 10), c.deep), "paperFlat");
  s += g(P(taperRibbon([[600, 120], [610, 420], [612, 690]], 130, 90, 10), c.face), "paperE");
  s += g(P(poly([[560, 680], [664, 680], [676, 740], [548, 740]]), H.hoof) + P(poly([[350, 680], [454, 680], [462, 730], [344, 730]]), mix(H.hoof, "#000", 0.2)), "paperFlat");
  s += scarOn(612, 400, 150, { rot: -72, w: 22 });
  return doc(W, Hh, s, { bg: V.sky });
}

export const jobs = [
  [`${L}.w1`, w1],
  [`${L}.w1.w1_both`, () => w1opt("both")],
  [`${L}.w1.w1_mother`, () => w1opt("mother")],
  [`${L}.w1.w1_food`, () => w1opt("food")],
  [`${L}.w1.w1_siblings`, () => w1opt("siblings")],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.learn.read.read_think_none`, () => think("none")],
  [`${L}.learn.read.read_think_smaller`, () => think("smaller")],
  [`${L}.arrange.arrange_hatch`, () => fl("hatch")],
  [`${L}.arrange.arrange_eat`, () => fl("eat")],
  [`${L}.arrange.arrange_pinkish`, () => fl("pinkish")],
  [`${L}.arrange.arrange_adult`, () => fl("adult")],
  [`${L}.arrange.arrange_new_chick`, () => fl("new_chick")],
  [`${L}.q1`, q1],
  [`${L}.q1.q1_stripes`, () => q1opt("stripes")],
  [`${L}.q1.q1_scar`, () => q1opt("scar")],
  [`${L}.q1.q1_pink`, () => q1opt("pink")],
  [`${L}.q1.q1_shade`, () => q1opt("shade")],
  [`${L}.q3`, q3],
  [`${L}.q3.q3_seeds`, () => q3opt("seeds")],
  [`${L}.q3.q3_sow`, () => q3opt("sow")],
  [`${L}.q3.q3_place`, () => q3opt("place")],
  [`${L}.q3.q3_compare`, () => q3opt("compare")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_diet`, () => q4opt("diet")],
  [`${L}.q4.q4_habitat`, () => q4opt("habitat")],
  [`${L}.q4.q4_sunlight`, () => q4opt("sunlight")],
  [`${L}.q4.q4_family`, () => q4opt("family")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_environment`, () => q5opt("environment")],
  [`${L}.q5.q5_parents`, () => q5opt("parents")],
  [`${L}.q5.q5_kind`, () => q5opt("kind")],
  [`${L}.q5.q5_no_need`, () => q5opt("no_need")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.scar`, vocabScar],
];
if (!process.env.SK_NO_RUN) await run(jobs);
