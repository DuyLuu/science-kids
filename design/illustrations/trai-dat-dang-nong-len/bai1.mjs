// SK-110 (designer 1, 05/12): hình giấy cắt bài 1 "Nhiên liệu hoá thạch: than, dầu, khí"
// (content/scientist/trai-dat-dang-nong-len/01-nhien-lieu-hoa-thach.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai1.mjs [--repo] [lọc]
import {
  K, T, V, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, taperRibbon, doc, card, roundWin, dim, band, tf, clipRect,
  SQ, Q43, R45, R32, R52, R72, swampLayers, coalSwamp, oilSea, hearth, coalLump, scaleStem, frondP, scaleTree, treeFern,
  sauropod, sunDisc, specks, rockStack, swampWater, cloudP, wavy, fernFossil, femurFossil, roundTree, leafBit, run,
} from "./kit14.mjs";

const L = "nhien-lieu-hoa-thach";

// Khởi động w1: đầm lầy + bốn lớp bùn
const w1 = () => swampLayers(Q43.W, Q43.H);
const w1opt = (lit) => () => swampLayers(R45.W, R45.H, { lit });

// Đoạn hai: rừng đầm lầy, than bùn, vỉa than
const p2 = () => doc(R32.W, R32.H, coalSwamp(R32.W, R32.H), { bg: K.skyWarm });
// Đoạn ba: biển xưa, phù du chìm, túi dầu
const p3 = () => doc(R32.W, R32.H, oilSea(R32.W, R32.H, "full"), { bg: K.skyWarm });
// Đoạn bốn: than cháy trong lò đá ngoài trời
function p4(W = R32.W, H = R32.H) {
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  s += sunDisc(W * 0.86, H * 0.16, Math.min(W, H) * 0.06);
  s += g(band(-20, W + 20, H * 0.76, H + 20, K.grass.deep, 4, 6) + band(-20, W + 20, H * 0.79, H + 20, K.grass.face, 5, 6), "paperFlat");
  s += hearth(W * 0.48, H * 0.86, W * 0.36);
  return doc(W, H, s, { bg: K.sky });
}
// Đoạn năm: nửa trái mặt cắt đồi có vỉa than; nửa phải nắng, gió, suối
function p5(W = R32.W, H = R32.H) {
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  s += sunDisc(W * 0.8, H * 0.16, Math.min(W, H) * 0.07);
  // đồi chung
  const hillD = `M-20 ${H + 20} L-20 ${r2(H * 0.36)} Q${r2(W * 0.25)} ${r2(H * 0.22)} ${r2(W * 0.5)} ${r2(H * 0.4)} Q${r2(W * 0.75)} ${r2(H * 0.56)} ${r2(W + 20)} ${r2(H * 0.6)} L${r2(W + 20)} ${r2(H + 20)} Z`;
  s += g(P(hillD, K.grass.deep, ' transform="translate(0 -8)"') + P(hillD, K.grass.face), "paperFlat");
  // nửa trái: mặt cắt (cắt vào đồi)
  const cut = `M-20 ${H + 20} L-20 ${r2(H * 0.42)} Q${r2(W * 0.22)} ${r2(H * 0.3)} ${r2(W * 0.46)} ${r2(H * 0.46)} L${r2(W * 0.46)} ${r2(H + 20)} Z`;
  const id = "p5cut";
  let layers = "";
  const cols = ["#A47D52", "#B4A894", "#9C9283", "#C6B9A0", "#8B8378", "#A9A08F"];
  cols.forEach((c, i) => { layers += g(band(-20, W, H * (0.4 + i * 0.1), H + 20, c, 20 + i, 4), "paperFlat"); });
  layers += g(band(-20, W, H * 0.8, H * 0.835, K.coal.face, 40, 3), "paperFlat");
  layers += g(band(-20, W, H * 0.835, H + 20, "#958A7A", 41, 3), "paperFlat");
  s += `<defs><clipPath id="${id}"><path d="${cut}"/></clipPath></defs><g clip-path="url(#${id})">${layers}</g>`;
  s += g(rect(W * 0.46 - 4, H * 0.44, 8, H * 0.6, T.giay_lom), "paperFlat");
  // nửa phải: cỏ nghiêng theo gió
  let gr = "";
  for (let i = 0; i < 9; i++) { const x = W * (0.56 + i * 0.045), y = H * (0.47 + i * 0.016); for (let k = 0; k < 3; k++) gr += P(taperRibbon([[x + k * 7, y], [x + k * 7 + 14, y - 22], [x + k * 7 + 34, y - 36]], 6, 1.5, 6), k % 2 ? K.grass.deep : "#7E9A4E"); }
  s += g(gr, "paperCut");
  // gió: hai dải giấy trắng mờ lượn ngang
  s += g(wavy(W * 0.52, H * 0.3, W * 0.78, H * 0.28, 8, 7, 3, "#FFFFFF", 1.2, 0.75) + wavy(W * 0.58, H * 0.38, W * 0.9, H * 0.36, 8, 7, 3, "#FFFFFF", 1.2, 0.75), "paperCut");
  // suối chảy xuống đồi
  s += g(P(taperRibbon([[W * 0.62, H * 0.5], [W * 0.7, H * 0.66], [W * 0.66, H * 0.82], [W * 0.78, H * 1.02]], 8, 34, 12), K.sea.face) + P(taperRibbon([[W * 0.625, H * 0.52], [W * 0.695, H * 0.66], [W * 0.66, H * 0.8]], 3, 8, 10), K.sea.light), "paperFlat");
  return doc(W, H, s, { bg: K.sky });
}
// Dừng lại nghĩ: khung tròn
const thinkDino = () => roundWin(R32.W, R32.H, (cx, cy, r) => {
  let s = rect(cx - r, cy - r, r * 2, r * 2, K.skyWarm);
  s += treeFern(cx - r * 0.7, cy + r * 0.45, r * 0.9, { seed: 3 }) + treeFern(cx + r * 0.75, cy + r * 0.45, r * 0.8, { seed: 7 });
  s += g(band(cx - r - 20, cx + r + 20, cy + r * 0.42, cy + r + 20, "#B39A6E", 5, 5) + band(cx - r - 20, cx + r + 20, cy + r * 0.48, cy + r + 20, "#C9B080", 6, 5), "paperFlat");
  return s + sauropod(cx - r * 0.05, cy + r * 0.56, r / 360, { neck: "up" });
});
const thinkPlankton = () => roundWin(R32.W, R32.H, (cx, cy, r) => {
  let s = rect(cx - r, cy - r, r * 2, r * 2, K.sea.face);
  s += g(rect(cx - r, cy - r * 0.2, r * 2, r * 1.3, mix(K.sea.face, K.sea.deep, 0.5)), "paperCut");
  return s + specks(cx - r, cy - r * 0.9, cx + r, cy + r * 0.9, 46, { seed: 8, r: r * 0.05, cols: ["#A9C46E", "#7FA85A", "#E9D57A", "#C9E08A"] });
});
const thinkTrees = () => roundWin(R32.W, R32.H, (cx, cy, r) => {
  let s = rect(cx - r, cy - r, r * 2, r * 2, K.sky);
  s += g(band(cx - r - 20, cx + r + 20, cy + r * 0.55, cy + r + 20, "#B39A6E", 5, 5) + band(cx - r - 20, cx + r + 20, cy + r * 0.6, cy + r + 20, "#C9B080", 6, 5), "paperFlat");
  return s + roundTree(cx - r * 0.5, cy + r * 0.62, r * 1.15, { seed: 3 }) + roundTree(cx + r * 0.5, cy + r * 0.62, r * 1.2, { seed: 8 }) + roundTree(cx, cy + r * 0.66, r * 1.35, { seed: 5 });
});

// Chơi: năm thẻ coalRank vuông, cùng nền kem, cùng cỡ cục
function rankCard(kind) {
  const { W, H } = SQ;
  let s = g(ell(512, 790, 360, 34, T.giay_lom), "paperCut");
  if (kind === "plants") {
    s += g(ell(512, 760, 330, 50, "#8A6A4A") + ell(512, 750, 300, 36, "#9A7A56"), "paperFlat");
    s += scaleStem(470, 700, 560, -6);
    let fr = "";
    fr += frondP(560, 720, 380, -140, K.fern.face) + frondP(560, 720, 400, -105, K.fern.light) + frondP(560, 720, 360, -60, K.fern.face) + frondP(520, 730, 330, -165, K.fern.light);
    s += g(fr, "paperFlat");
    return card(W, H, s);
  }
  s += coalLump(512, 540, 300, kind, { seed: { peat: 3, brown: 5, black: 7, shiny: 9 }[kind] });
  return card(W, H, s);
}

// Câu q2: bãi lầy lạnh phủ rêu, mặt cắt lớp nâu dày
function q2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, K.skyCold);
  s += cloudP(W * 0.3, H * 0.16, W * 0.2, { col: "#EEF0EE", deep: "#C9CFCF", seed: 4 });
  const top = H * 0.4;
  s += g(band(-20, W + 20, top, H + 20, K.moss.deep, 3, 8) + band(-20, W + 20, top + 8, H + 20, K.moss.face, 4, 8), "paperFlat");
  // vũng nước sẫm
  s += g(ell(W * 0.3, top + 26, W * 0.1, 12, "#4E5E5A") + ell(W * 0.68, top + 22, W * 0.08, 10, "#4E5E5A"), "paperCut");
  // mặt cắt: lớp nâu dày
  s += g(band(-20, W + 20, top + 50, H + 20, K.peat.deep, 6, 6) + band(-20, W + 20, top + 58, H + 20, K.peat.face, 7, 6), "paperFlat");
  const rand = rng(5); let f = "";
  for (let i = 0; i < 40; i++) { const x = rand() * W, y = top + 80 + rand() * (H * 0.36); f += P(taperRibbon([[x, y], [x + 20 + rand() * 30, y + (rand() - 0.5) * 10]], 4, 2, 4), i % 3 ? K.peat.light : "#7A8A4A"); }
  s += g(f, "paperCut", ' opacity="0.85"');
  s += g(band(-20, W + 20, H * 0.9, H + 20, K.rock.face, 9, 4), "paperFlat");
  // nhúm rêu, cỏ
  let tu = "";
  for (let i = 0; i < 10; i++) { const x = W * (0.05 + i * 0.1), y = top + 6; for (let k = -1; k <= 1; k++) tu += P(taperRibbon([[x + k * 6, y], [x + k * 10, y - 22]], 5, 1.5, 4), k ? K.moss.light : "#8E9A44"); }
  s += g(tu, "paperCut");
  return doc(W, H, s, { bg: K.skyCold });
}
function bankCard(kind) {
  const { W, H } = SQ;
  let s = g(ell(512, 800, 360, 34, T.giay_lom), "paperCut");
  if (kind === "peat") {
    // khối nâu xốp góc nghiêng, đỉnh rêu xanh
    const d = poly([[250, 400], [700, 330], [800, 420], [800, 760], [350, 800], [250, 700]]);
    s += g(P(d, K.peat.deep, ' transform="translate(6 8)"'), "paperE") + g(P(d, K.peat.face), "paperCut");
    s += g(P(poly([[250, 400], [700, 330], [800, 420], [350, 480]]), K.moss.face) + P(poly([[350, 480], [800, 420], [800, 470], [350, 530]]), K.moss.deep), "paperCut");
    const rand = rng(3); let f = "";
    for (let i = 0; i < 40; i++) { const x = 300 + rand() * 470, y = 540 + rand() * 230; f += P(taperRibbon([[x, y], [x + 20 + rand() * 40, y + (rand() - 0.5) * 16]], 5, 2, 4), i % 3 ? K.peat.light : "#7A8A4A"); }
    s += g(f, "paperCut");
  } else if (kind === "sand") {
    const d = `M220 790 Q360 470 512 440 Q664 470 804 790 Z`;
    s += g(P(d, K.sand.deep, ' transform="translate(5 7)"'), "paperE") + g(P(d, K.sand.face), "paperCut");
    const rand = rng(4); let gr = "";
    for (let i = 0; i < 90; i++) { const a = rand(), x = 260 + rand() * 500, y = 500 + a * 280; if (Math.abs(x - 512) < (y - 440) * 0.95) gr += circ(x, y, 5, i % 2 ? K.sand.light : K.sand.deep); }
    s += g(gr, "paperCut");
  } else if (kind === "clay") {
    const d = blob([[250, 720], [270, 520], [420, 440], [640, 450], [780, 540], [790, 720], [620, 790], [400, 790]]);
    s += g(P(d, K.clay.deep, ' transform="translate(6 8)"'), "paperE") + g(P(d, K.clay.face), "paperCut");
    s += g(ell(450, 530, 120, 40, K.clay.light, ' opacity="0.7"') + ell(620, 560, 60, 20, K.clay.light, ' opacity="0.6"'), "paperCut");
  } else {
    const d = `M230 790 Q300 560 420 540 Q512 470 610 540 Q740 560 794 790 Z`;
    s += g(P(d, K.ash.deep, ' transform="translate(5 7)"'), "paperE") + g(P(d, K.ash.face), "paperCut");
    s += g(ell(480, 600, 90, 30, K.ash.light, ' opacity="0.8"') + ell(600, 650, 70, 22, K.ash.light, ' opacity="0.7"'), "paperCut");
  }
  return card(W, H, s);
}
// Câu q3 order: biển xưa
const q3 = () => doc(Q43.W, Q43.H, oilSea(Q43.W, Q43.H, "calm"), { bg: K.skyWarm });
const q3item = (stage) => () => doc(R72.W, R72.H, oilSea(R72.W, R72.H, stage), { bg: K.skyWarm });
// Câu q4 lựa chọn (4:5, nền kem)
function q4opt(kind) {
  const { W, H } = R45;
  let s = "";
  if (kind === "heat") {
    let rings = "";
    for (let i = 0; i < 3; i++) for (let a = 0; a < 360; a += 45) { const [x0, y0] = at(410, 560, 210 + i * 90, a), [x1, y1] = at(410, 560, 250 + i * 90, a); rings += wavy(x0, y0, x1, y1, 10, 14, 8, i % 2 ? K.heat.light : K.heat.face, 1); }
    s += g(rings, "paperCut") + coalLump(410, 560, 170, "coal", { seed: 3, glowHalf: true });
    return card(W, H, s);
  }
  if (kind === "co2") {
    s += rect(-5, -5, W + 10, H + 10, "#D6E6EC");
    const rand = rng(7); let b = "";
    for (let i = 0; i < 22; i++) { const x = 80 + rand() * 660, y = 120 + rand() * 860, r = 24 + rand() * 34; b += circ(x, y, r, "#FFFFFF", ' opacity="0.45"') + circ(x - r * 0.3, y - r * 0.3, r * 0.25, "#FFFFFF", ' opacity="0.85"'); }
    s += g(b, "paperFlat");
    return doc(W, H, s, { bg: "#D6E6EC" });
  }
  if (kind === "oxygen") {
    s += rect(-5, 160, W + 10, H, K.seaPale.face) + rect(-5, 150, W + 10, 16, K.seaPale.light);
    s += g(tf(400, 640, P(blob([[-260, 0], [-60, -120], [240, -40], [-60, 120]]), K.leaf.face) + P(taperRibbon([[-250, 0], [230, -40]], 6, 2, 4), K.leaf.deep), { rot: -20 }), "paperE");
    const rand = rng(5); let b = "";
    for (let i = 0; i < 9; i++) { const x = 300 + rand() * 260, y = 260 + rand() * 300, r = 10 + rand() * 12; b += circ(x, y, r, "#FFFFFF", ' opacity="0.65"'); }
    s += g(b, "paperFlat");
    return doc(W, H, s, { bg: K.cream });
  }
  // newfuel: đống than đen mới chất gọn
  const rows = [[5, 820, 86], [4, 680, 86], [3, 540, 86], [2, 400, 84]];
  rows.forEach(([n, y, r], j) => { for (let i = 0; i < n; i++) s += coalLump(410 + (i - (n - 1) / 2) * r * 1.6, y, r, "coal", { seed: j * 10 + i }); });
  return card(W, H, s);
}
// Câu q5: cục than tách đôi có dấu in dương xỉ
function q5() {
  const { W, H } = Q43;
  let s = "";
  const half = (cx, rot, print) => {
    const d = poly([[-260, -150], [200, -190], [280, -40], [230, 170], [-200, 190], [-290, 40]]);
    let h = g(P(d, K.coal.deep, ' transform="translate(6 8)"'), "paperE") + g(P(d, K.coal.face), "paperCut");
    if (print) h += fernFossil(0, 10, 330, { rot: -15, col: { face: "#A9ACAE", deep: "#8E9294", light: "#C9CCCE" } });
    else h += g(P(poly([[-200, -100], [-60, -130], [-120, -40]]), "#4A4643") + P(poly([[60, 40], [180, 20], [120, 120]]), "#45413E"), "paperCut");
    return tf(cx, 400, h, { rot, s: 0.82 });
  };
  s += half(300, -6, true) + half(760, 8, false);
  return card(W, H, s);
}
function q5opt(kind) {
  const { W, H } = R45;
  if (kind === "plants") return doc(W, H, coalSwamp(W, H, { under: false }) + swampWater(W, H * 0.76, H * 0.3, 4), { bg: K.skyWarm });
  let s = "";
  if (kind === "growing") {
    // SK-167: "Than làm từ đá nghiền vụn": đống đá xám vụn có góc cạnh cạnh một cục than
    s += g(ell(410, 770, 370, 30, T.giay_lom), "paperCut") + coalLump(185, 630, 140, "coal", { seed: 5 });
    const cols = K.rockLayers, rr = rng(21);
    let pile = "", lit = "";
    for (let i = 0; i < 16; i++) {
      const row = i < 6 ? 0 : i < 11 ? 1 : i < 14 ? 2 : 3, n = [6, 5, 3, 2][row];
      const idx = i - [0, 6, 11, 14][row];
      const x = 540 + (idx - (n - 1) / 2) * 84 + (rr() - 0.5) * 16, y = 740 - row * 76 + (rr() - 0.5) * 10, w = 52 + rr() * 22;
      const d = poly([[x - w, y], [x - w * 0.6, y - w * 0.8], [x + w * 0.2, y - w], [x + w, y - w * 0.3], [x + w * 0.8, y]]);
      pile += P(d, mix(cols[i % cols.length], "#4A4038", 0.22), ' transform="translate(4 5)"') + P(d, cols[(i + 1) % cols.length]);
      lit += P(poly([[x - w * 0.5, y - w * 0.7], [x + w * 0.1, y - w * 0.92], [x - w * 0.1, y - w * 0.5]]), "#D8CDB6", ' opacity="0.7"');
    }
    s += g(pile, "paperE") + g(lit, "paperCut");
    return card(W, H, s);
  }
  if (kind === "drawn") {
    // SK-167: "Than từ sinh vật biển tí hon": nước biển, chấm tròn phù du (không hình lá) chìm xuống đáy bùn
    const wH = H, fy = H * 0.78;
    let t = oilSea(W, wH, "calm") + g(band(-20, W + 20, fy, H + 20, "#8A7A5E", 26, 6) + band(-20, W + 20, fy + 6, H + 20, "#A08E6C", 27, 6), "paperFlat");
    const rd = rng(14); let dots = "";
    const cols = ["#7E9A5A", "#A9B86A", "#C9C27A", "#8FA868"];
    for (let i = 0; i < 46; i++) {
      const u = rd(), y = H * 0.17 + u * (fy - H * 0.2) , x = 50 + rd() * (W - 100);
      dots += circ(x, y, 9 + rd() * 6, cols[i % 4]);
    }
    for (let i = 0; i < 26; i++) dots += circ(30 + (i / 25) * (W - 60) + (rd() - 0.5) * 16, fy + 4 + rd() * 16, 8 + rd() * 5, cols[i % 4]);
    return doc(W, H, t + g(dots, "paperCut"), { bg: K.skyWarm });
  }
  // bones: xương khủng long hoá thạch trong đá
  s += g(rect(40, 160, 740, 720, K.stone.deep, ' rx="40"'), "paperE") + g(rect(50, 168, 720, 700, K.stone.face, ' rx="36"'), "paperCut");
  s += g(ell(300, 380, 160, 50, K.stone.light, ' opacity="0.5"') + ell(560, 700, 120, 40, K.stone.light, ' opacity="0.5"'), "paperCut");
  s += femurFossil(410, 520, 560, { rot: -30 });
  return card(W, H, s);
}
// Câu q6: giọt dầu đen bóng trên phiến đá
function q6() {
  const { W, H } = Q43;
  let s = g(P(poly([[120, 560], [300, 470], [820, 450], [940, 560], [760, 660], [200, 660]]), K.stone.deep, ' transform="translate(6 8)"'), "paperE") + g(P(poly([[120, 560], [300, 470], [820, 450], [940, 560], [760, 660], [200, 660]]), K.stone.face), "paperCut");
  s += g(ell(400, 520, 140, 22, K.stone.light, ' opacity="0.6"'), "paperCut");
  const drop = `M512 170 Q560 300 640 400 Q700 500 640 560 Q512 620 384 560 Q324 500 384 400 Q464 300 512 170 Z`;
  s += g(ell(512, 580, 170, 26, "#2A201A", ' opacity="0.6"'), "paperCut");
  s += g(P(drop, K.oil.deep, ' transform="translate(5 7)"'), "paperE") + g(P(drop, K.oil.face), "paperCut");
  s += g(P(`M470 300 Q440 380 430 440 Q450 400 490 330 Z`, "#9A8A7A") + circ(450, 470, 14, "#C9BCAE"), "paperCut");
  return card(W, H, s);
}

export const jobs = [
  [`${L}.w1`, w1],
  [`${L}.w1.w1_bottom`, w1opt(3)],
  [`${L}.w1.w1_top`, w1opt(0)],
  [`${L}.w1.w1_middle`, w1opt(1)],
  [`${L}.w1.w1_same`, w1opt("all")],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, () => p4()],
  [`${L}.learn.read.read_p5`, () => p5()],
  [`${L}.open_response.open`, () => p5(R52.W, R52.H)], // cùng cảnh đoạn năm, khung 5:2 riêng (same_as lệch khung 3:2 → 5:2)
  [`${L}.learn.read.read_think_dinosaurs`, thinkDino],
  [`${L}.learn.read.read_think_plankton`, thinkPlankton],
  [`${L}.learn.read.read_think_trees`, thinkTrees],
  [`${L}.arrange.arrange_plants`, () => rankCard("plants")],
  [`${L}.arrange.arrange_peat`, () => rankCard("peat")],
  [`${L}.arrange.arrange_brown`, () => rankCard("brown")],
  [`${L}.arrange.arrange_black`, () => rankCard("black")],
  [`${L}.arrange.arrange_shiny`, () => rankCard("shiny")],
  [`${L}.q2`, q2],
  [`${L}.q2.q2_peat`, () => bankCard("peat")],
  [`${L}.q2.q2_sand`, () => bankCard("sand")],
  [`${L}.q2.q2_clay`, () => bankCard("clay")],
  [`${L}.q2.q2_ash`, () => bankCard("ash")],
  [`${L}.q3`, q3],
  [`${L}.q3.q3_live`, q3item("live")],
  [`${L}.q3.q3_sink`, q3item("sink")],
  [`${L}.q3.q3_bury`, q3item("bury")],
  [`${L}.q3.q3_squeeze`, q3item("squeeze")],
  [`${L}.q3.q3_oil`, q3item("oil")],
  [`${L}.q4.q4_heat`, () => q4opt("heat")],
  [`${L}.q4.q4_co2`, () => q4opt("co2")],
  [`${L}.q4.q4_oxygen`, () => q4opt("oxygen")],
  [`${L}.q4.q4_newfuel`, () => q4opt("newfuel")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_plants`, () => q5opt("plants")],
  [`${L}.q5.q5_growing`, () => q5opt("growing")],
  [`${L}.q5.q5_drawn`, () => q5opt("drawn")],
  [`${L}.q5.q5_bones`, () => q5opt("bones")],
  [`${L}.q6`, q6],
];
if (!process.env.SK_NO_RUN) await run(jobs);
