// SK-110 (designer 1, 05/12): hình giấy cắt bài 3 "Băng tan, nước biển dâng"
// (content/scientist/trai-dat-dang-nong-len/03-bang-tan-nuoc-bien-dang.md, brief "[hình vẽ]"). Mẫu coastLevel,
// iceTwoPlaces, floatCup, lowCoast, iceKinds, coastShield. Không bản đồ, không đường viền đảo hay lục địa thật.
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai3.mjs [--repo] [lọc]
import {
  K, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, taperRibbon, doc, card, roundWin, halves, dim, band, tf,
  clipRect, SQ, Q43, R45, R32, R52, R85, coastScene, floatIce, iceTwoPlaces, plasticCup, woodTable, lowCoast, palmP,
  mangroveBand, saltMarsh, foam, iceOnRock, coralBranch, fishSchool, cloudP, sunDisc, timer, run,
} from "./kit14.mjs";

const L = "bang-tan-nuoc-bien-dang";

// w1: khối băng nổi, phần lớn chìm
function w1() {
  const { W, H } = Q43;
  const wy = H * 0.3;
  let s = rect(-5, -5, W + 10, H + 10, K.skyCold);
  s += g(band(-20, W + 20, wy, H + 20, K.sea.deep, 3, 3) + band(-20, W + 20, wy + 6, H + 20, K.sea.face, 4, 3), "paperFlat");
  s += g(band(-20, W + 20, wy + H * 0.35, H + 20, mix(K.sea.face, K.sea.deep, 0.5), 5, 3), "paperCut");
  s += floatIce(W * 0.5, wy, W * 0.46, H * 0.6, { above: 0.12 });
  s += g(band(-20, W + 20, wy + 4, H + 20, K.sea.face, 6, 3), "paperCut", ' opacity="0.4"');
  return doc(W, H, s, { bg: K.skyCold });
}
// coastLevel
const coast = (W, H, o) => doc(W, H, coastScene(W, H, o), { bg: K.sky });
const w2 = () => coast(Q43.W, Q43.H, { level: 0.5, ice: true });
const w2opt = (kind) => () => {
  const o = { dropped: { level: 0.18, ice: true }, rose: { level: 0.78, ice: true }, same: { level: 0.5 }, dry: { dry: true } }[kind];
  return coast(R45.W, R45.H, o);
};
const p1 = () => doc(R32.W, R32.H, iceTwoPlaces(R32.W, R32.H), { bg: K.skyCold });
// floatCup hai khung: đá nổi / đá tan, mặt nước vẫn ngang băng dính
function p3() {
  const { W, H } = R32;
  return halves(W, H, (x0, x1) => woodTable(W, H, H * 0.78) + plasticCup((x0 + x1) / 2, H * 0.84, H * 0.62, { water: 0.6, ice: 3, tape: 0.6 }),
    (x0, x1) => woodTable(W, H, H * 0.78, 7) + plasticCup((x0 + x1) / 2, H * 0.84, H * 0.62, { water: 0.6, ice: 0, tape: 0.6 }));
}
const lowP4 = () => doc(R32.W, R32.H, lowCoast(R32.W, R32.H), { bg: K.sky });
// Dừng lại nghĩ: bờ đá thấp
const think = (kind) => () => roundWin(R32.W, R32.H, (cx, cy, r) => {
  const W = r * 2, H = r * 2;
  const o = { rises: { level: 0.82, rocky: true, seaIce: 2 }, same: { level: 0.45, rocky: true }, drops: { level: 0.12, rocky: true } }[kind];
  return tf(cx - r, cy - r, coastScene(W, H, o));
});
// iceKinds: bốn thẻ vuông, nền trời xám xanh nhạt
function iceCard(kind) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, "#D3DEE2");
  const sea = H * 0.62;
  if (kind === "sea_ice") {
    s += g(band(-20, W + 20, sea - 120, H + 20, K.seaDeep.deep, 3, 3) + band(-20, W + 20, sea - 112, H + 20, K.seaDeep.face, 4, 3), "paperFlat");
    const fl = [[230, 560, 170, 34], [560, 520, 130, 26], [800, 600, 150, 30], [420, 720, 210, 40], [760, 820, 170, 34], [200, 880, 140, 28]];
    let f = "";
    for (const [x, y, w, h] of fl) f += g(P(blob([[x - w, y], [x - w * 0.5, y - h], [x + w * 0.6, y - h * 0.9], [x + w, y + h * 0.1], [x + w * 0.4, y + h], [x - w * 0.6, y + h * 0.9]]), K.ice.deep, ' transform="translate(3 5)"') + P(blob([[x - w, y], [x - w * 0.5, y - h], [x + w * 0.6, y - h * 0.9], [x + w, y + h * 0.1], [x + w * 0.4, y + h], [x - w * 0.6, y + h * 0.9]]), K.ice.face), "paperFlat");
    return doc(W, H, s + f, { bg: "#D3DEE2" });
  }
  if (kind === "glaciers") {
    const mL = poly([[-20, H], [-20, 260], [180, 140], [380, 420], [440, H]]), mR = poly([[W + 20, H], [W + 20, 230], [840, 120], [640, 420], [580, H]]);
    s += g(P(mL, K.rock.deep) + P(mR, K.rock.deep), "paperFlat") + g(P(poly([[-20, H], [-20, 300], [180, 190], [360, 440], [420, H]]), K.rock.face) + P(poly([[W + 20, H], [W + 20, 270], [840, 170], [660, 440], [600, H]]), K.rock.face), "paperFlat");
    s += g(P(poly([[180, 140], [130, 190], [230, 200]]), K.snow) + P(poly([[840, 120], [790, 170], [890, 175]]), K.snow), "paperCut");
    const gl = taperRibbon([[512, 300], [480, 520], [530, 760], [500, H + 30]], 60, 170, 12);
    s += g(P(gl, K.iceBlue.deep, ' transform="translate(4 6)"') + P(gl, K.iceBlue.face), "paperE");
    s += g(P(taperRibbon([[500, 330], [470, 540], [515, 780]], 14, 30, 10), K.ice.face) + P(taperRibbon([[530, 360], [520, 560], [560, 800]], 8, 18, 10), K.ice.face), "paperCut");
    return doc(W, H, s, { bg: "#D3DEE2" });
  }
  // greenland / antarctic: băng phủ dày
  const ant = kind === "antarctic";
  s += g(band(-20, W + 20, sea + 80, H + 20, K.seaDeep.deep, 3, 3) + band(-20, W + 20, sea + 88, H + 20, K.seaDeep.face, 4, 3), "paperFlat");
  if (!ant) {
    s += g(P(poly([[-20, sea + 100], [60, sea - 40], [140, sea + 20], [210, sea + 100]]), K.rock.face) + P(poly([[780, sea + 100], [860, sea - 60], [960, sea + 10], [W + 20, sea + 100]]), K.rock.face), "paperFlat");
  }
  const top = ant ? 300 : 380;
  const iceD = `M-20 ${sea + 96} L-20 ${top + 60} Q${W * 0.3} ${top - (ant ? 20 : 0)} ${W * 0.55} ${top + 10} Q${W * 0.8} ${top + 30} ${W + 20} ${top + 80} L${W + 20} ${sea + 96} Z`;
  if (!ant) s += g(P(`M90 ${sea + 96} L90 ${top + 100} Q${W * 0.35} ${top} ${W * 0.55} ${top + 20} Q${W * 0.75} ${top + 40} 900 ${top + 110} L900 ${sea + 96} Z`, K.ice.deep, ' transform="translate(5 8)"') + P(`M90 ${sea + 96} L90 ${top + 100} Q${W * 0.35} ${top} ${W * 0.55} ${top + 20} Q${W * 0.75} ${top + 40} 900 ${top + 110} L900 ${sea + 96} Z`, K.ice.face), "paperE");
  else s += g(P(iceD, K.ice.deep, ' transform="translate(5 8)"') + P(iceD, K.ice.face), "paperE");
  // rìa băng chảy ra biển (vách băng)
  s += g(rect(-20, sea + 70, W + 40, 30, K.iceBlue.face), "paperFlat");
  if (ant) s += g(P(poly([[600, top + 30], [640, top - 40], [690, top + 30]]), K.rock.face) + P(poly([[628, top - 10], [640, top - 40], [655, top - 10]]), K.snow), "paperFlat");
  return doc(W, H, s, { bg: "#D3DEE2" });
}
// Thí nghiệm
const pred = (lvl) => () => { const { W, H } = R32; return doc(W, H, woodTable(W, H, H * 0.78) + plasticCup(W / 2, H * 0.86, H * 0.7, { water: lvl, ice: 0, tape: 0.55 }), { bg: "#EFE3C8" }); };
const step = (o, extra = null) => () => { const { W, H } = R85; let s = woodTable(W, H, H * 0.78) + plasticCup(W * 0.45, H * 0.88, H * 0.72, o); if (extra) s += extra(W, H); return doc(W, H, s, { bg: "#EFE3C8" }); };
// q3 thẻ từ: cùng mặt biển, bờ khác
function shoreCard(kind) {
  const { W, H } = SQ;
  const sea = H * 0.62;
  let s = rect(-5, -5, W + 10, H + 10, K.cream);
  s += g(band(-20, W + 20, sea, H + 20, K.sea.deep, 3, 3) + band(-20, W + 20, sea + 6, H + 20, K.sea.face, 4, 3), "paperFlat");
  if (kind === "low_lying") {
    s += g(P(`M-20 ${sea + 60} L-20 ${sea - 26} L${W * 0.7} ${sea - 22} Q${W * 0.76} ${sea - 14} ${W * 0.8} ${sea + 4} L${W * 0.8} ${sea + 60} Z`, "#C9B080"), "paperFlat");
    let rf = ""; for (let i = 0; i < 5; i++) rf += rect(20 + i * 140, sea - 40, 125, 18, i % 2 ? K.rice.face : K.rice.light, ' rx="5"');
    s += g(rf, "paperFlat");
  } else if (kind === "hilly") {
    s += g(P(blob([[-60, sea + 40], [-40, sea - 300], [200, sea - 420], [420, sea - 240], [560, sea - 340], [760, sea - 200], [820, sea + 40]]), K.grass.deep), "paperFlat") + g(P(blob([[-60, sea + 40], [-30, sea - 260], [200, sea - 380], [410, sea - 200], [560, sea - 300], [740, sea - 170], [800, sea + 40]]), K.grass.face), "paperFlat");
  } else if (kind === "rocky") {
    let r = "";
    const rk = [[60, 340, 160], [230, 230, 150], [380, 300, 130], [520, 180, 120], [640, 260, 110], [760, 120, 90]];
    for (const [x, h, w] of rk) r += P(poly([[x - w, sea + 40], [x - w * 0.6, sea - h], [x - w * 0.1, sea - h - 40], [x + w * 0.5, sea - h + 20], [x + w * 0.8, sea + 40]]), h > 200 ? K.rock.face : K.rock.light);
    s += g(r, "paperE");
  } else {
    s += g(P(blob([[-60, sea + 40], [-40, sea - 200], [240, sea - 260], [520, sea - 160], [720, sea - 60], [800, sea + 40]]), K.ice.deep, ' transform="translate(4 7)"') + P(blob([[-60, sea + 40], [-40, sea - 200], [240, sea - 260], [520, sea - 160], [720, sea - 60], [800, sea + 40]]), K.ice.face), "paperE");
    s += g(rect(-20, sea - 12, 790, 24, K.iceBlue.face), "paperFlat");
  }
  s += g(band(-20, W + 20, sea + 10, H + 20, K.sea.face, 6, 3), "paperCut", ' opacity="0.5"');
  return card(W, H, s);
}
// coastShield: bờ thấp, sóng đổ vào
function shield(W, H, kind = null) {
  const sea = H * 0.56;
  let s = rect(-5, -5, W + 10, H + 10, K.sky) + cloudP(W * 0.7, H * 0.16, W * 0.22, { seed: 3 });
  s += g(band(-20, W + 20, sea, H + 20, K.sea.deep, 3, 4) + band(-20, W + 20, sea + 6, H + 20, K.sea.face, 4, 4), "paperFlat");
  // bờ thấp bên trái (cát/đất)
  const shore = `M-20 ${H + 20} L-20 ${r2(sea - 30)} L${r2(W * 0.3)} ${r2(sea - 24)} Q${r2(W * 0.38)} ${r2(sea - 10)} ${r2(W * 0.44)} ${r2(sea + 30)} L${r2(W * 0.5)} ${r2(H + 20)} Z`;
  const shoreC = kind === "cleared" ? "#9A7E5E" : "#D8C08A";
  s += g(P(shore, mix(shoreC, "#5E4430", 0.25), ' transform="translate(0 6)"') + P(shore, shoreC), "paperFlat");
  if (!kind) s += g(P(taperRibbon([[0, sea - 30], [W * 0.3, sea - 26]], 12, 10, 4), K.grass.face), "paperCut");
  let fg = "";
  if (kind === "mangrove") fg += mangroveBand(W * 0.28, W * 0.62, sea + 20, H * 0.42);
  if (kind === "marsh") fg += saltMarsh(-10, W * 0.62, sea - 24, sea + 40);
  if (kind === "cleared") { for (const x of [0.12, 0.22, 0.34, 0.42]) fg += g(rect(W * x - 12, sea - 50, 24, 30, "#6E5038") + ell(W * x, sea - 50, 12, 5, "#B89A70"), "paperFlat"); }
  s += fg;
  if (kind === "reef") {
    s += g(band(W * 0.62, W + 20, H * 0.82, H + 20, "#C9AE84", 9, 4), "paperFlat");
    s += coralBranch(W * 0.72, H * 0.86, H * 0.16, { seed: 3 }) + coralBranch(W * 0.82, H * 0.86, H * 0.12, { seed: 7, col: c3y() }) + coralBranch(W * 0.9, H * 0.86, H * 0.14, { seed: 5 });
    s += g(band(-20, W + 20, sea + 8, H + 20, K.sea.face, 6, 3), "paperCut", ' opacity="0.35"');
    s += foam(W * 0.82, sea + 4, W * 0.24, { seed: 4 });
  } else {
    // sóng trắng ngoài khơi đổ vào
    const big = kind === "cleared" ? 1.5 : kind ? 0.6 : 1;
    s += foam(W * 0.78, sea + 2, W * 0.18 * big, { seed: 3, k: big }) + foam(W * 0.6, sea + 10, W * 0.14 * big, { seed: 6, k: big });
    if (!kind || kind === "cleared") s += foam(W * 0.46, sea + 16, W * 0.12 * big, { seed: 8, k: big });
  }
  if (kind === "marsh" || kind === "mangrove") s += foam(W * 0.66, sea + 12, W * 0.08, { seed: 9, k: 0.5 });
  return s;
}
const c3y = () => ({ face: "#E2B95A", deep: "#B9923A", light: "#F0D48E" });
const q4 = () => doc(Q43.W, Q43.H, shield(Q43.W, Q43.H), { bg: K.sky });
const q4opt = (k) => () => doc(R45.W, R45.H, shield(R45.W, R45.H, k), { bg: K.sky });
// q5: bờ đá thấp, mặt biển cao hơn vạch tảo một chút
const q5 = () => coast(Q43.W, Q43.H, { level: 0.5, rocky: true, algaeLine: 0.42 });
function q5opt(kind) {
  const { W, H } = R45;
  let s = "";
  if (kind === "warm") {
    s += g(ell(410, 860, 330, 26, T.giay_lom), "paperCut");
    // hai cốc giống hệt, cốc phải nước ửng cam và mặt nước cao hơn chút
    s += plasticCup(250, 850, 470, { water: 0.6, ice: 0 });
    let right = plasticCup(570, 850, 470, { water: 0.66, ice: 0 });
    right = right.replace(new RegExp(K.water, "g"), "#E8B48A").replace(new RegExp(K.waterTop, "g"), "#F2CCA8");
    s += right;
    return card(W, H, s);
  }
  if (kind === "seaice") {
    let t = rect(-5, -5, W + 10, H + 10, "#D3DEE2");
    t += g(band(-20, W + 20, 260, H + 20, K.seaDeep.deep, 3, 3) + band(-20, W + 20, 268, H + 20, K.seaDeep.face, 4, 3), "paperFlat");
    const fl = [[240, 420, 150, 30], [600, 380, 90, 18], [380, 600, 110, 22], [650, 700, 60, 12], [200, 820, 70, 14], [560, 900, 40, 9]];
    for (const [x, y, w, h] of fl) t += g(ell(x + 3, y + 5, w, h, K.ice.deep) + ell(x, y, w, h, K.ice.face), "paperFlat");
    return doc(W, H, t, { bg: "#D3DEE2" });
  }
  if (kind === "fish") {
    // SK-167: "Mặt Trăng kéo nước biển cao hơn": trăng tròn to treo thấp, mặt nước phía dưới nhô thành gò
    const sky = "#7C93AC", moon = "#F4ECD2";
    let t = rect(-5, -5, W + 10, H + 10, sky);
    t += g(circ(414, 332, 232, "#E9DFC0", ' opacity="0.45"'), "paperCut");
    t += g(circ(416, 338, 190, "#BFB594") + circ(410, 330, 190, moon), "paperE");
    t += g(ell(340, 270, 46, 34, "#E2D8B8") + ell(470, 360, 56, 40, "#E2D8B8") + ell(360, 420, 30, 22, "#E2D8B8") + ell(500, 250, 24, 18, "#E2D8B8"), "paperCut");
    t += g(band(-20, W + 20, 640, H + 20, K.seaDeep.deep, 3, 3), "paperFlat");
    const dome = `M-20 ${H + 20} L-20 640 Q200 640 300 590 Q410 545 520 590 Q620 640 ${W + 20} 640 L${W + 20} ${H + 20} Z`;
    t += g(P(dome, K.seaDeep.face), "paperCut");
    t += g(P(`M250 610 Q410 540 570 610 Q410 585 250 610 Z`, K.sea.light, ' opacity="0.8"'), "paperCut");
    t += g(band(-20, W + 20, 800, H + 20, K.seaDeep.deep, 6, 3), "paperCut");
    return doc(W, H, t, { bg: sky });
  }
  // waves
  let t = rect(-5, -5, W + 10, H + 10, "#C9D6DA") + g(band(-20, W + 20, 420, H + 20, K.sea.deep, 3, 4) + band(-20, W + 20, 430, H + 20, K.sea.face, 4, 4), "paperFlat");
  for (const [x, y, h] of [[240, 520, 240], [600, 600, 280], [330, 820, 260]]) {
    const d = `M${x - h} ${y} Q${x - h * 0.4} ${y - h * 1.1} ${x + h * 0.3} ${y - h * 0.8} Q${x + h * 0.7} ${y - h * 0.6} ${x + h * 0.55} ${y - h * 0.3} Q${x + h * 0.25} ${y - h * 0.55} ${x + h * 0.05} ${y - h * 0.25} Q${x + h * 0.4} ${y} ${x + h} ${y} Z`;
    t += g(P(d, K.sea.deep, ' transform="translate(5 7)"'), "paperE") + g(P(d, K.sea.face) + P(`M${x - h * 0.2} ${y - h * 0.86} Q${x + h * 0.4} ${y - h * 0.9} ${x + h * 0.58} ${y - h * 0.5} Q${x + h * 0.3} ${y - h * 0.7} ${x - h * 0.2} ${y - h * 0.86} Z`, "#F6F8F6"), "paperCut");
  }
  return doc(W, H, t, { bg: "#C9D6DA" });
}
// Câu hỏi mở 5:2: băng nổi tan / băng trên mỏm đá tan chảy xuống biển
function openQ() {
  const { W, H } = R52;
  const wy = H * 0.5;
  const sea = (x0, x1) => rect(x0 - 5, -5, x1 - x0 + 10, H + 10, K.skyCold) + g(band(x0 - 20, x1 + 20, wy, H + 20, K.sea.deep, 3, 3) + band(x0 - 20, x1 + 20, wy + 6, H + 20, K.sea.face, 4, 3), "paperFlat");
  return halves(W, H, (x0, x1) => {
    let s = sea(x0, x1) + floatIce((x0 + x1) / 2, wy, (x1 - x0) * 0.36, H * 0.5, { above: 0.14 });
    s += g(band(x0 - 20, x1 + 20, wy + 4, H + 20, K.sea.face, 6, 3), "paperCut", ' opacity="0.4"');
    s += g(ell((x0 + x1) / 2, wy + 4, (x1 - x0) * 0.26, 8, K.sea.light, ' opacity="0.8"'), "paperCut");
    return s;
  }, (x0, x1) => sea(x0, x1) + iceOnRock((x0 + x1) / 2 - 30, wy, (x1 - x0) * 0.5));
}

export const jobs = [
  [`${L}.w1`, w1],
  [`${L}.w2`, w2],
  [`${L}.w2.w2_dropped`, w2opt("dropped")],
  [`${L}.w2.w2_rose`, w2opt("rose")],
  [`${L}.w2.w2_same`, w2opt("same")],
  [`${L}.w2.w2_dry`, w2opt("dry")],
  [`${L}.learn.read.read_p1`, p1],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, lowP4],
  [`${L}.learn.read.read_think_rises`, think("rises")],
  [`${L}.learn.read.read_think_same`, think("same")],
  [`${L}.learn.read.read_think_drops`, think("drops")],
  [`${L}.arrange.arrange_sea_ice`, () => iceCard("sea_ice")],
  [`${L}.arrange.arrange_glaciers`, () => iceCard("glaciers")],
  [`${L}.arrange.arrange_greenland`, () => iceCard("greenland")],
  [`${L}.arrange.arrange_antarctic`, () => iceCard("antarctic")],
  [`${L}.experiment.exp.exp_pred_above`, pred(0.66)],
  [`${L}.experiment.exp.exp_pred_at`, pred(0.55)],
  [`${L}.experiment.exp.exp_pred_below`, pred(0.44)],
  [`${L}.experiment.exp.exp_s1`, step({ water: 0, ice: 3, iceOnBottom: true })],
  [`${L}.experiment.exp.exp_s2`, step({ water: 0.62, ice: 3 })],
  [`${L}.experiment.exp.exp_s3`, step({ water: 0.62, ice: 3, tape: 0.62 })],
  [`${L}.experiment.exp.exp_s4`, step({ water: 0.62, ice: 3, iceK: 0.6, tape: 0.62 }, (W, H) => timer(W * 0.78, H * 0.66, H * 0.12))],
  [`${L}.experiment.exp.exp_s5`, step({ water: 0.6, ice: 0, tape: 0.62 })],
  [`${L}.q3.q3_low_lying`, () => shoreCard("low_lying")],
  [`${L}.q3.q3_hilly`, () => shoreCard("hilly")],
  [`${L}.q3.q3_rocky`, () => shoreCard("rocky")],
  [`${L}.q3.q3_frozen`, () => shoreCard("frozen")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_mangrove`, q4opt("mangrove")],
  [`${L}.q4.q4_marsh`, q4opt("marsh")],
  [`${L}.q4.q4_reef`, q4opt("reef")],
  [`${L}.q4.q4_cleared`, q4opt("cleared")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_warm`, () => q5opt("warm")],
  [`${L}.q5.q5_seaice`, () => q5opt("seaice")],
  [`${L}.q5.q5_fish`, () => q5opt("fish")],
  [`${L}.q5.q5_waves`, () => q5opt("waves")],
  [`${L}.open_response.open`, openQ],
];
if (!process.env.SK_NO_RUN) await run(jobs);
