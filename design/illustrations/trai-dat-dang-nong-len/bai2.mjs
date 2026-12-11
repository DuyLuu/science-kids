// SK-110 (designer 1, 05/12): hình giấy cắt bài 2 "Khí nhà kính giữ nhiệt"
// (content/scientist/trai-dat-dang-nong-len/02-khi-nha-kinh.md, brief "[hình vẽ]"). Mẫu heatBlanket, twoValleys,
// airJars, warmLine (đồ thị đường: hai dải trục trơn, không số, không nhãn, không mũi tên).
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai2.mjs [--repo] [lọc]
import {
  K, T, V, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, taperRibbon, doc, card, roundWin, halves, dim, band, tf,
  clipRect, SQ, Q43, R45, R32, R52, heatScene, veil, valley, airJar, co2Ball, graphFrame, graphLine, warmData, smallLeaf,
  smallWave, sunDisc, sunflowerP, coalLump, wavy, beamP, cloudP, roundTree, fox, songbird, grassTuft, horseHead, headDisc,
  link, volcano, ashCloud, run,
} from "./kit14.mjs";
import { H as H13 } from "../di-truyen-va-thich-nghi/kit13.mjs";
import { rabbit } from "../am-thanh-quanh-ta/kit14.mjs";

const L = "khi-nha-kinh";
const sc = (W, H, o = {}) => doc(W, H, heatScene(W, H, o), { bg: K.sky });

// w2: cục than, một nửa cháy hồng, vài dải mờ bay lên
function w2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E9E2D4");
  s += g(P(poly([[80, 620], [260, 560], [800, 550], [960, 630], [940, 780], [60, 780]]), K.stone.deep) + P(poly([[90, 630], [270, 575], [790, 566], [950, 640], [930, 780], [70, 780]]), K.stone.face), "paperFlat");
  s += coalLump(512, 470, 200, "coal", { seed: 4, glowHalf: true });
  let wp = "";
  for (let i = 0; i < 4; i++) { const x = 400 + i * 75; wp += wavy(x, 280, x + 20, 40, 14, 14, 5, "#FFFFFF", 1.5, 0.6); }
  return doc(W, H, s + g(wp, "paperCut"), { bg: "#E9E2D4" });
}
// Đoạn ba: hai khung cùng thung lũng
const p3 = () => halves(R32.W, R32.H, (x0, x1) => valley(x0, x1, R32.H, "frozen"), (x0, x1) => valley(x0, x1, R32.H, "green"));
const thinkV = (mode) => () => roundWin(R32.W, R32.H, (cx, cy, r) => valley(cx - r, cx + r, cy + r, mode, { sun: mode === "green", birds: false }), {});
// Đoạn bốn: hai hộp mẫu không khí
function p4() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, K.cream);
  s += g(rect(560, 90, 420, 560, "#F4D4A8", ' rx="60" opacity="0.7"'), "paperCut");
  s += g(ell(512, 600, 460, 30, T.giay_lom), "paperCut");
  // SK-167 (designer 11/12): 4 → 6 quả (tỉ lệ 2 : 3 thật), hai cột bóng so le; bên phải thêm một hàng nên cao hơn rõ
  const r4 = 33;
  s += airJar(300, 590, 300, 420, [[-0.19, 0.17], [0.2, 0.19], [-0.1, 0.4], [0.17, 0.43]], { r: r4 });
  s += airJar(770, 590, 300, 420, [[-0.19, 0.17], [0.2, 0.19], [-0.1, 0.4], [0.17, 0.43], [-0.2, 0.64], [0.11, 0.67]], { r: r4 });
  return doc(W, H, s, { bg: K.cream });
}
// warmLine
function p5() {
  const { W, H } = R32;
  const x = 120, y = 90, w = 820, h = 500;
  let s = graphFrame(x, y, w, h) + graphLine(x + 14, y, w - 20, h - 14, warmData(34, 7));
  s += smallLeaf(860, 120, 70, -40) + smallWave(900, 230, 90);
  return card(W, H, s);
}
// Chơi: năm thẻ cùng cảnh heatBlanket
const arr = (hl) => () => sc(SQ.W, SQ.H, { hl: hl === "warm" ? "warm" : hl, dusk: hl === "warm", gy: SQ.H * 0.72, vy: SQ.H * 0.14 });
// q1
const q1 = () => sc(Q43.W, Q43.H, { beams: false, rise: false });
function q1opt(kind) {
  const { W, H } = R45;
  if (kind === "trap") return sc(W, H, { vy: H * 0.14 });
  const gy = H * 0.72, vy = H * 0.14;
  if (kind === "make") {
    let ex = g(band(-20, W + 20, vy, vy + 70, K.heat.deep, 4, 6) + band(-20, W + 20, vy + 8, vy + 62, K.heat.face, 6, 6), "paperFlat");
    let dn = "";
    for (let i = 0; i < 5; i++) { const x = W * (0.12 + i * 0.19); dn += wavy(x, vy + 66, x + 10, gy - 30, 10, 12, 7, K.heat.face, 2.5); }
    return sc(W, H, { beams: false, rise: false, vy, extra: ex + g(dn, "paperCut") });
  }
  if (kind === "block") {
    let ex = g(band(-20, W + 20, vy - 10, vy + 120, "#4E5A62", 4, 8) + band(-20, W + 20, vy, vy + 110, "#62707A", 6, 8), "paperFlat");
    ex += g(rect(-5, gy - 10, W + 10, H, "#2A2E30", ' opacity="0.35"'), "paperCut");
    let bm = ""; for (let i = 0; i < 3; i++) bm += beamP([W * 0.1, vy * 0.4], [W * (0.3 + i * 0.22), vy + 10], W * 0.04, { op: 0.85 });
    return sc(W, H, { beams: false, rise: false, vy, veilThick: 2, extra: g(bm, "paperCut") + ex });
  }
  // rain
  let ex = cloudP(W * 0.3, vy + 200, W * 0.42, { col: "#9A9EA2", deep: "#7A7E82", seed: 3 }) + cloudP(W * 0.72, vy + 230, W * 0.38, { col: "#A9ADB0", deep: "#7E8286", seed: 6 });
  let rn = ""; const rand = rng(4);
  for (let i = 0; i < 40; i++) { const x = W * 0.08 + rand() * W * 0.84, y = vy + 240 + rand() * (gy - vy - 260); rn += P(taperRibbon([[x, y], [x - 8, y + 36]], 3, 3, 3), "#7FA6BC"); }
  return sc(W, H, { beams: false, rise: false, vy, extra: ex + g(rn, "paperCut") });
}
// q2: tờ giấy trắng + bút chì trên bàn gỗ sáng
function pencil(x, y, len, rot) {
  return g(tf(x, y, rect(-len / 2, -16, len, 32, T.vang_hoe) + rect(-len / 2, -16, len, 10, T.vang_hoe_light) + P(poly([[len / 2, -16], [len / 2 + 56, 0], [len / 2, 16]]), "#E8CFA0") + P(poly([[len / 2 + 38, -6], [len / 2 + 56, 0], [len / 2 + 38, 6]]), K.graphite) + rect(-len / 2 - 30, -16, 30, 32, "#D9998A"), { rot }), "paperE");
}
function q2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, K.wood.face);
  for (let i = 0; i < 5; i++) s += g(rect(-5, 120 + i * 150, W + 10, 6, K.wood.light, ' opacity="0.7"'), "paperCut");
  s += g(tf(470, 390, rect(-260, -320, 520, 640, K.paperShade) , { rot: -5 }), "paperE") + g(tf(466, 384, rect(-260, -320, 520, 640, K.paper), { rot: -5 }), "paperCut");
  s += pencil(820, 560, 300, -60);
  return doc(W, H, s, { bg: K.wood.face });
}
function bank(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "line_graph") {
    s += graphFrame(160, 200, 700, 600) + graphLine(176, 200, 680, 584, [[0.02, 0.62], [0.12, 0.5], [0.22, 0.56], [0.32, 0.36], [0.42, 0.3], [0.5, 0.24], [0.58, 0.34], [0.68, 0.5], [0.78, 0.6], [0.88, 0.74], [0.97, 0.82]], { wd: 20 });
  } else if (kind === "food_web") {
    const A = [512, 820], B = [260, 560], Cc = [770, 520], D = [520, 250];
    const lk = (p, q) => g(P(taperRibbon([p, q], 7, 7, 4), "#C9B993"), "paperFlat");
    s += lk(A, B) + lk(B, Cc) + lk(A, D) + lk(D, Cc);
    s += g(circ(A[0], A[1], 110, K.paper) , "paperE") + grassTuft(A[0], A[1] + 50, 140, { seed: 3 });
    s += g(circ(B[0], B[1], 130, K.paper), "paperE") + rabbit(B[0] - 5, B[1] + 75, 0.62).svg;
    s += g(circ(Cc[0], Cc[1], 140, K.paper), "paperE") + fox(Cc[0] + 10, Cc[1] + 80, 0.48, { dir: -1 });
    s += g(circ(D[0], D[1], 110, K.paper), "paperE") + songbird(D[0], D[1] + 40, 1.15);
  } else if (kind === "family_tree") {
    const top = [512, 210], mid = [[300, 520], [724, 520]], bot = [512, 820];
    s += link([[300, 210], [724, 210]], 12) + link([[512, 210], [512, 520]], 12) + link([[300, 520], [724, 520]], 12) + link([[512, 520], [512, 820]], 12);
    s += headDisc(300, 210, 120, horseHead(300, 200, 0.82, { c: H13.bay, stripe: true })) + headDisc(724, 210, 120, horseHead(724, 200, 0.82, { c: H13.greyHorse }));
    s += headDisc(300, 520, 120, horseHead(300, 510, 0.82, { c: H13.lightBay, stripe: true })) + headDisc(724, 520, 120, horseHead(724, 510, 0.82, { c: H13.blackHorse }));
    s += headDisc(512, 820, 120, horseHead(512, 810, 0.82, { c: H13.darkBay, stripe: true }));
  } else {
    // biểu đồ khí hậu: hàng trên 12 cột cam, hàng dưới 12 cột xanh lam
    const tv = [0.3, 0.34, 0.45, 0.58, 0.7, 0.82, 0.88, 0.85, 0.72, 0.56, 0.42, 0.32], pv = [0.7, 0.6, 0.5, 0.42, 0.35, 0.3, 0.28, 0.34, 0.45, 0.6, 0.72, 0.76];
    s += g(rect(110, 140, 804, 340, K.paperShade, ' rx="12"') + rect(110, 540, 804, 340, K.paperShade, ' rx="12"'), "paperFlat");
    for (let i = 0; i < 12; i++) {
      const x = 140 + i * 64, bw = 42;
      s += g(rect(x, 460 - tv[i] * 290, bw, tv[i] * 290, "#D9803E"), "paperE") + g(rect(x, 860 - pv[i] * 290, bw, pv[i] * 290, "#4F7FA8"), "paperE");
    }
  }
  return card(W, H, s);
}
// q4: hộp mẫu không khí
function q4() {
  const { W, H } = Q43;
  return card(W, H, g(ell(512, 690, 260, 26, T.giay_lom), "paperCut") + airJar(512, 680, 360, 520, [[-0.2, 0.18], [0.2, 0.25], [-0.1, 0.5], [0.22, 0.62]]));
}
function q4opt(kind) {
  const { W, H } = R45;
  let s = g(ell(410, 900, 280, 26, T.giay_lom), "paperCut");
  if (kind === "add") { s += airJar(410, 890, 340, 560, [[-0.2, 0.18], [0.2, 0.25], [-0.1, 0.5], [0.22, 0.62]]) + co2Ball(470, 170, 40); return card(W, H, s); }
  if (kind === "remove") { s += airJar(410, 890, 340, 560, [[-0.2, 0.18], [0.2, 0.25], [-0.1, 0.5]]) + co2Ball(470, 170, 40); return card(W, H, s); }
  if (kind === "forest") {
    let t = rect(-5, -5, W + 10, H + 10, K.sky);
    const hillD = `M-20 ${H + 20} L-20 520 Q300 300 840 420 L840 ${H + 20} Z`;
    t += g(P(hillD, K.grass.deep, ' transform="translate(0 -10)"') + P(hillD, K.grass.face), "paperFlat");
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = 110 + i * 190 + (r % 2) * 80, y = 540 + r * 130; t += roundTree(x, y, 110 + r * 18, { seed: r * 5 + i }); }
    return doc(W, H, t, { bg: K.sky });
  }
  // sun: Mặt Trời to + hướng dương + đống than nguội
  let t = rect(-5, -5, W + 10, H + 10, K.sky) + sunDisc(560, 200, 110);
  t += g(band(-20, W + 20, 640, H + 20, K.grass.deep, 4, 6) + band(-20, W + 20, 652, H + 20, K.grass.face, 5, 6), "paperFlat");
  for (let i = 0; i < 4; i++) t += sunflowerP(90 + i * 120, 720 + (i % 2) * 40, 250);
  const pile = [[4, 880], [3, 820], [2, 765]];
  pile.forEach(([n, y], j) => { for (let i = 0; i < n; i++) t += coalLump(650 + (i - (n - 1) / 2) * 62, y, 38, "coal", { seed: j * 7 + i }); });
  return doc(W, H, t, { bg: K.sky });
}
// q5: hai đường xám và cam cùng đi lên
function q5() {
  const { W, H } = Q43;
  const x = 130, y = 110, w = 780, h = 540;
  let s = graphFrame(x, y, w, h);
  s += graphLine(x + 14, y, w - 20, h - 14, warmData(24, 3, { flat: 0.4, start: 0.12, end: 0.6, wob: 0.03 }), { col: K.lineGrey });
  s += graphLine(x + 14, y, w - 20, h - 14, warmData(24, 9, { flat: 0.45, start: 0.3, end: 0.88, wob: 0.05 }));
  return card(W, H, s);
}
function q5opt(kind) {
  const { W, H } = R45;
  if (kind === "gas") return sc(W, H, { vy: H * 0.12, veilThick: 2.4 });
  if (kind === "sun") return card(W, H, sunDisc(410, 512, 230, { rays: 16, k: 1.6 }));
  if (kind === "ozone") {
    let s = rect(-5, -5, W + 10, H + 10, K.sky) + g(band(-20, W + 20, H * 0.78, H + 20, K.grass.face, 4, 6), "paperFlat");
    s += veil(W, H * 0.22, 2.2, { op: 0.85, hole: [W * 0.5, W * 0.17] });
    return doc(W, H, s, { bg: K.sky });
  }
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  s += ashCloud(280, 360, 240, 330, 4) + ashCloud(590, 420, 200, 280, 9);
  s += volcano(280, 860, 460, 420, { seed: 3 }) + volcano(600, 880, 380, 330, { seed: 8 });
  s += g(band(-20, W + 20, 850, H + 20, K.grassDry.deep, 4, 6), "paperFlat");
  return doc(W, H, s, { bg: K.sky });
}
// Câu hỏi mở 5:2: ba khung không màn / màn mỏng / màn dày
function openQ() {
  const { W, H } = R52;
  const pw = W / 3;
  let s = "";
  const panel = (i, body) => clipRect(tf(i * pw, 0, body), i * pw, 0, pw, H);
  // trái: không màn khí, đất phủ băng
  let a = rect(-5, -5, pw + 10, H + 10, K.skyCold) + sunDisc(pw * 0.2, H * 0.16, 26);
  a += g(band(-20, pw + 20, H * 0.7, H + 20, "#DDE6E8", 3, 6) + band(-20, pw + 20, H * 0.74, H + 20, "#F2F5F4", 4, 6), "paperFlat");
  let b = heatScene(pw, H, { vy: H * 0.14, veilThick: 0.3, sunR: 26 });
  let c = heatScene(pw, H, { vy: H * 0.1, veilThick: 2.2, sunR: 26 });
  c = c.replace(new RegExp(K.grass.face, "g"), K.grassDry.face).replace(new RegExp(K.grass.deep, "g"), K.grassDry.deep);
  c += rect(-5, -5, pw + 10, H + 10, "#F0A050", ' opacity="0.18"');
  s += panel(0, a) + panel(1, b) + panel(2, c);
  s += g(rect(pw - 5, -10, 10, H + 20, T.giay_lom) + rect(pw * 2 - 5, -10, 10, H + 20, T.giay_lom), "paperFlat");
  return doc(W, H, s, { bg: K.cream });
}
// Từ vựng global warming: ba khung cùng đỉnh núi tuyết, tuyết nhỏ dần, trời ửng cam dần
function vocabGW() {
  const { W, H } = Q43;
  const pw = W / 3;
  let s = "";
  [0.32, 0.2, 0.09].forEach((snow, i) => {
    const sky = mix(K.sky, "#F2C79A", i * 0.45);
    let b = rect(-5, -5, pw + 10, H + 10, sky);
    const peak = [pw / 2, H * 0.22], lx = -20, rx = pw + 20, by = H * 0.86;
    const mD = poly([[lx, by], peak, [rx, by]]);
    b += g(P(mD, K.rock.deep, ' transform="translate(5 6)"') + P(mD, K.rock.face), "paperFlat");
    const t = snow / 0.6;
    const sl = [peak[0] + (lx - peak[0]) * t, peak[1] + (by - peak[1]) * t], sr = [peak[0] + (rx - peak[0]) * t, peak[1] + (by - peak[1]) * t];
    b += g(P(poly([peak, sr, [sr[0] - 20, sr[1] - 10], [peak[0] + 10, sr[1] + 6], [peak[0] - 20, sl[1] - 6], sl]), K.snow), "paperCut");
    b += g(band(-20, pw + 20, H * 0.84, H + 20, K.grass.face, 4 + i, 5), "paperFlat");
    s += clipRect(tf(i * pw, 0, b), i * pw, 0, pw, H);
  });
  s += g(rect(pw - 5, -10, 10, H + 20, T.giay_lom) + rect(pw * 2 - 5, -10, 10, H + 20, T.giay_lom), "paperFlat");
  return doc(W, H, s, { bg: K.cream });
}

// Đoạn một (vẽ thay ảnh, SK-110 05/12): đường đất sáng giữa đồng cỏ, nắng trưa, bóng cây ngắn ngay dưới gốc
function pathNoon() {
  const { W, H } = R32, hz = H * 0.42;
  let s = rect(-5, -5, W + 10, hz + 20, "#CFE2E6");
  s += sunDisc(W * 0.5, H * 0.1, H * 0.07, { rays: 12, k: 1.1 });
  // rặng cây xa
  let far = "";
  for (let i = 0; i < 22; i++) { const x = -20 + i * 50, r = 26 + ((i * 37) % 13); far += circ(x, hz - 4, r, i % 2 ? "#7E9E62" : "#6F9256"); }
  s += g(far, "paperFlat");
  s += g(band(-20, W + 20, hz - 6, H + 20, K.grass.deep, 4, 4, 80) + band(-20, W + 20, hz + 4, H + 20, K.grass.face, 5, 4, 80), "paperFlat");
  s += g(band(-20, W + 20, hz + (H - hz) * 0.45, H + 20, K.grass.light, 6, 5, 90, ), "paperFlat");
  // đường đất: hẹp ở chân trời, rộng dần xuống dưới
  const roadPts = (dx, dy, k = 1) => {
    const L = [], R = [];
    for (let i = 0; i <= 24; i++) { const t = i / 24, y = hz + 2 + t * (H - hz + 40), cx = W * 0.5 + Math.sin(t * 3.2) * 60 * t, w = (8 + t * 330) * k; L.push([cx - w / 2 + dx, y + dy]); R.unshift([cx + w / 2 + dx, y + dy]); }
    return poly([...L, ...R]);
  };
  s += g(P(roadPts(5, 7), "#C2A276"), "paperE") + g(P(roadPts(0, 0), "#E8D3A6"), "paperCut") + g(P(roadPts(-6, 4, 0.3), "#F3E6C6", ' opacity="0.8"'), "paperCut");
  // cây hai bên, bóng tròn ngắn ngay dưới gốc
  for (const [x, gy, h] of [[W * 0.14, H * 0.74, H * 0.36], [W * 0.84, H * 0.7, H * 0.32], [W * 0.3, H * 0.5, H * 0.14], [W * 0.68, H * 0.49, H * 0.12]]) {
    s += g(ell(x, gy + 4, h * 0.26, h * 0.06, "#4F6E3A", ' opacity="0.55"'), "paperCut") + roundTree(x, gy, h, { seed: Math.round(x) });
  }
  let tufts = "";
  for (let i = 0; i < 9; i++) { const x = ((i * 113) % W), y = H * 0.62 + ((i * 71) % 220); if (Math.abs(x - W * 0.5) > 170) tufts += grassTuft(x, y, 0.5); }
  s += tufts;
  return doc(W, H, s, { bg: "#CFE2E6" });
}
// vocab.trap (vẽ thay ảnh, SK-110 05/12): tấm chăn len dày gấp gọn trên ghế gỗ, nền tường ấm
function blanketChair() {
  const { W, H } = Q43, fy = H * 0.86;
  let s = rect(-5, -5, W + 10, H + 10, "#EFDDBE");
  s += g(band(-20, W + 20, fy, H + 20, "#C9A97C", 3, 2, 120) + band(-20, W + 20, fy + 8, H + 20, "#D8BC92", 4, 2, 120), "paperFlat");
  const wd = K.wood, cx = W * 0.5, sy = H * 0.56, sw = W * 0.46;
  // lưng ghế: hai trụ và hai thanh ngang
  let back = rect(cx - sw / 2 + 10, H * 0.12, 30, sy - H * 0.12, wd.deep) + rect(cx + sw / 2 - 40, H * 0.12, 30, sy - H * 0.12, wd.deep);
  back += rect(cx - sw / 2 + 10, H * 0.16, sw - 20, 34, wd.face) + rect(cx - sw / 2 + 10, H * 0.3, sw - 20, 26, wd.face);
  s += g(back, "paperE");
  // chân ghế
  s += g(rect(cx - sw / 2 + 14, sy + 30, 26, fy - sy - 22, wd.deep) + rect(cx + sw / 2 - 40, sy + 30, 26, fy - sy - 22, wd.deep) + rect(cx - sw / 2 + 60, sy + 30, 22, fy - sy - 40, mix(wd.deep, "#5A4630", 0.4)) + rect(cx + sw / 2 - 82, sy + 30, 22, fy - sy - 40, mix(wd.deep, "#5A4630", 0.4)), "paperE");
  // mặt ghế
  s += g(P(poly([[cx - sw / 2 - 10, sy], [cx + sw / 2 + 10, sy], [cx + sw / 2 + 4, sy + 38], [cx - sw / 2 - 4, sy + 38]]), wd.face), "paperE");
  s += g(rect(cx - sw / 2 - 4, sy + 30, sw + 8, 8, wd.deep, ' opacity="0.7"'), "paperCut");
  // chăn gấp: bốn lớp chồng, mép bo tròn, sọc kẻ ô nhạt, tua ở một đầu
  const bw = sw * 0.86, lh = 42, red = c => c;
  const layers = ["#A93A27", "#B9472F", "#A93A27", "#BE5034"];
  let bl = "";
  for (let i = 0; i < 4; i++) {
    const y = sy - (i + 1) * lh + 6, x0 = cx - bw / 2 + (i % 2 ? 8 : 0);
    const fold = (dx, dy, col) => P(`M${r2(x0 + 20 + dx)} ${r2(y + dy)} H${r2(x0 + bw - 22 + dx)} Q${r2(x0 + bw + 6 + dx)} ${r2(y + lh / 2 + dy)} ${r2(x0 + bw - 22 + dx)} ${r2(y + lh + dy)} H${r2(x0 + 20 + dx)} Q${r2(x0 - 8 + dx)} ${r2(y + lh / 2 + dy)} ${r2(x0 + 20 + dx)} ${r2(y + dy)} Z`, col);
    bl += g(fold(3, 5, "#6E2216") + fold(0, 0, layers[i]), "paperE");
  }
  s += g(bl, "paperE");
  let st = "";
  for (let i = 0; i < 4; i++) {
    const y = sy - (i + 1) * lh + 6, x0 = cx - bw / 2 + (i % 2 ? 8 : 0);
    st += rect(x0 + 24, y + lh * 0.42, bw - 50, 6, "#E2A52A", ' opacity="0.75"');
    for (let j = 1; j < 6; j++) st += rect(x0 + j * bw / 6 - 4, y + 4, 8, lh - 10, "#F0E6CF", ' opacity="0.35"');
  }
  // tua len rủ xuống ở đầu phải
  const tx = cx + bw / 2 - 6, ty = sy - lh + 10;
  for (let j = 0; j < 7; j++) st += rect(tx + 2, ty + j * 4, 22 + (j % 2) * 6, 3, "#BE5034");
  s += g(st, "paperCut");
  return doc(W, H, s, { bg: "#EFDDBE" });
}

export const jobs = [
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, () => sc(R32.W, R32.H, { vy: R32.H * 0.14 })],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_warmer`, thinkV("warm")],
  [`${L}.learn.read.read_think_cooler`, thinkV("frost")],
  [`${L}.learn.read.read_think_same`, thinkV("green")],
  [`${L}.arrange.arrange_sun`, arr("sun")],
  [`${L}.arrange.arrange_ground`, arr("ground")],
  [`${L}.arrange.arrange_glow`, arr("glow")],
  [`${L}.arrange.arrange_trap`, arr("trap")],
  [`${L}.arrange.arrange_warm`, arr("warm")],
  [`${L}.q1`, q1],
  [`${L}.q1.q1_trap`, () => q1opt("trap")],
  [`${L}.q1.q1_make`, () => q1opt("make")],
  [`${L}.q1.q1_block`, () => q1opt("block")],
  [`${L}.q1.q1_rain`, () => q1opt("rain")],
  [`${L}.q2`, q2],
  [`${L}.q2.q2_line_graph`, () => bank("line_graph")],
  [`${L}.q2.q2_food_web`, () => bank("food_web")],
  [`${L}.q2.q2_family_tree`, () => bank("family_tree")],
  [`${L}.q2.q2_climate_graph`, () => bank("climate_graph")],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_add`, () => q4opt("add")],
  [`${L}.q4.q4_forest`, () => q4opt("forest")],
  [`${L}.q4.q4_remove`, () => q4opt("remove")],
  [`${L}.q4.q4_sun`, () => q4opt("sun")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_gas`, () => q5opt("gas")],
  [`${L}.q5.q5_sun`, () => q5opt("sun")],
  [`${L}.q5.q5_ozone`, () => q5opt("ozone")],
  [`${L}.q5.q5_volcano`, () => q5opt("volcano")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.global_warming`, vocabGW],
  [`${L}.learn.read.read_p1`, pathNoon],
  [`${L}.vocab.trap`, blanketChair],
];
if (!process.env.SK_NO_RUN) await run(jobs);
