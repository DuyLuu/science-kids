// SK-108 (designer 2, 05/12): hình giấy cắt bài 6 "Con người xuất hiện"
// (content/scientist/lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md, brief "[hình vẽ]"; mảnh riêng ở kit57.mjs).
// Luật riêng bài 6 (ticket SK-108): chỉ bằng chứng (hộp sọ, răng, dấu chân, công cụ, hang); không người phục dựng có mặt,
// không tay (kể cả tay in trên vách hang), không cảnh săn, không "thang tiến hoá". Hộp sọ vẽ theo dáng chung của mẫu
// phục chế ở bảo tàng, không chép ảnh nào.
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai6.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, T, F, E, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, docLight,
  roundWin, lay, sunPaper, cloudP, sauropod, treeFern, fernBush, conifer, skullSide, skullFront, footprint, trackway,
  chopper, handAxe, stonePoint, boneNeedle, clayPot, flakesBits, brain, heart, lungs, stomach, helmet, fernFossil, run,
} from "./kit57.mjs";

const L6 = "con-nguoi-xuat-hien";
const SOIL = [
  { face: "#C9A67B", deep: "#AE8B60", light: "#DDBE97" }, // nâu nhạt
  { face: "#D4AE62", deep: "#B48E46", light: "#E3C688" }, // vàng đất
  { face: "#A8654A", deep: "#874C34", light: "#C2846A" }, // nâu đỏ
  { face: "#8C7C6C", deep: "#6E6052", light: "#A69686" }, // xám nâu
  { face: "#615851", deep: "#4A433D", light: "#7A716A" }, // xám sẫm
];

// ---------------------------------------------------------------------------
// Nền chung
/** Mặt cắt đất nhiều lớp từ y0 tới y1 (lớp lượn nhẹ), cỏ trên cùng. Trả về { s, ys } (đường giữa mỗi lớp). */
function soilLayers(x0, x1, y0, y1, n = 4, { seed = 5, grass = true, cols = SOIL } = {}) {
  const rand = rng(seed);
  const h = (y1 - y0) / n;
  let s = "";
  const ys = [];
  for (let i = 0; i < n; i++) {
    const top = y0 + i * h, c = cols[Math.min(i, cols.length - 1)];
    const pts = [[x0 - 20, y1 + 20]];
    for (let k = 0; k <= 8; k++) pts.push([x0 - 20 + ((x1 - x0 + 40) * k) / 8, top + Math.sin(k * 1.3 + i) * h * 0.08 + (rand() - 0.5) * 6]);
    pts.push([x1 + 20, y1 + 20]);
    s += gD(pD(poly(pts), c.deep), "paperFlat") + gD(pD(poly(pts.map(([a, b], j) => [a, j === 0 || j === pts.length - 1 ? b : b + 6])), c.face), "paperCut");
    // vài hạt sỏi nhạt
    let gr = "";
    for (let k = 0; k < 5; k++) gr += ell(x0 + rand() * (x1 - x0), top + h * (0.35 + rand() * 0.5), 8 + rand() * 8, 5 + rand() * 4, c.light);
    s += gD(gr, "paperCut");
    ys.push(top + h * 0.55);
  }
  if (grass) s += gD(pD(tornBand(x0 - 20, x1 + 20, y0 - 16, y0 + 8, 5, seed + 3), F.grassGreen.face), "paperFlat");
  return { s, ys };
}
/** Đồng cỏ xa-van khô: trời ấm, cỏ vàng, (cây keo). */
function savannaBg(W, H, { gy = H * 0.62, acacia = true, sky = F.skyWarm } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, sky);
  s += gD(pD(tornBand(-20, W + 20, gy - 6, H + 20, 6, 3), "#C9B07A"), "paperFlat") + gD(pD(tornBand(-20, W + 20, gy + 4, H + 20, 5, 4), "#D8C08C"), "paperCut");
  if (acacia) {
    const ax = W * 0.8, base = gy + 4, hh = H * 0.36;
    s += gD(pD(poly([[ax - 8, base], [ax + 8, base], [ax + 4, base - hh * 0.6], [ax + hh * 0.2, base - hh * 0.9], [ax + hh * 0.17, base - hh * 0.93], [ax, base - hh * 0.68], [ax - hh * 0.16, base - hh * 0.92], [ax - hh * 0.19, base - hh * 0.89], [ax - 4, base - hh * 0.6]]), "#6E5236"), "paperFlat");
    s += gD(ell(ax, base - hh * 0.96, hh * 0.5, hh * 0.13, "#5F7A44"), "paperE") + gD(ell(ax - 6, base - hh, hh * 0.42, hh * 0.09, "#7C9550"), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Khởi động
function w1() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#D9E3D6");
  s += gD(pD(tornBand(-20, W + 20, H * 0.7, H + 20, 6, 3), "#7E8F52"), "paperFlat") + gD(pD(tornBand(-20, W + 20, H * 0.76, H + 20, 5, 4), "#93A462"), "paperCut");
  s += treeFern(W * 0.1, H * 0.74, H * 0.6, { seed: 3 }) + treeFern(W * 0.86, H * 0.74, H * 0.52, { seed: 5 });
  // cây vạn tuế: thân vảy thấp, lá cứng toả
  for (const [x, hh] of [[W * 0.66, H * 0.22], [W * 0.26, H * 0.18]]) {
    s += gD(rect(x - 16, H * 0.76 - hh * 0.6, 32, hh * 0.62, "#7A5E3E", ' rx="10"'), "paperFlat");
    let lv = "";
    for (let i = 0; i < 7; i++) { const a = -160 + i * 23, L = hh * 0.9; const ex = x + Math.cos((a * Math.PI) / 180) * L, ey = H * 0.76 - hh * 0.6 + Math.sin((a * Math.PI) / 180) * L; lv += `M${x - 4} ${H * 0.76 - hh * 0.6} Q${(x + ex) / 2} ${(H * 0.76 - hh * 0.6 + ey) / 2 - 30} ${ex} ${ey} Q${(x + ex) / 2 + 6} ${(H * 0.76 - hh * 0.6 + ey) / 2 - 20} ${x + 4} ${H * 0.76 - hh * 0.6} Z `; }
    s += gD(pD(lv, "#4E7A3E"), "paperFlat");
  }
  s += sauropod(W * 0.46, H * 0.86, 1.2, { dir: 1 });
  s += fernBush(W * 0.2, H * 0.92, H * 0.2, { seed: 5 }) + fernBush(W * 0.82, H * 0.96, H * 0.18, { seed: 7 });
  return card(W, H, s);
}
function w2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#EFE3C8");
  s += gD(rect(-5, H * 0.66, W + 10, H, F.wood.deep), "paperFlat") + gD(rect(-5, H * 0.68, W + 10, H, F.wood.face), "paperCut");
  s += gD(pD(`M-5 ${H * 0.8} L${W + 5} ${H * 0.78} L${W + 5} ${H * 0.8} L-5 ${H * 0.82} Z`, F.wood.light, ' opacity="0.6"'), "paperCut");
  s += helmet(W * 0.48, H * 0.7, W * 0.5);
  return card(W, H, s);
}
const organ = (k) => roundWin(P45.W, P45.H, (cx, cy, r) => rect(cx - r, cy - r, 2 * r, 2 * r, "#F3EAD6") + ({ brain: () => brain(cx, cy, r * 0.62), heart: () => heart(cx, cy + r * 0.08, r * 0.6), lungs: () => lungs(cx, cy + r * 0.06, r * 0.62), stomach: () => stomach(cx, cy, r * 0.62) })[k]());

// ---------------------------------------------------------------------------
// Đọc
/** read_p1: lịch sử Trái Đất như một ngày: dải giấy vòng như mặt đồng hồ không số, màu đêm → bình minh → trưa → tối;
 *  các mảnh nhỏ ở cuối vòng, mẩu sáng cực nhỏ sát điểm cuối. */
function historyDay() {
  const { W, H } = R32, cx = W * 0.5, cy = H * 0.52, R = H * 0.38, w = 54;
  let s = "";
  const stops = ["#2E4A6E", "#3E5A80", "#D9895E", "#F0A55E", "#F2C46C", "#E8D28A", "#C98AA0", "#7E5A8C"];
  const n = 48;
  for (let i = 0; i < n; i++) {
    const a0 = -90 + (i / n) * 352, a1 = -90 + ((i + 1) / n) * 352 + 0.6;
    const t = (i / n) * (stops.length - 1), c = mix(stops[Math.floor(t)], stops[Math.min(stops.length - 1, Math.floor(t) + 1)], t - Math.floor(t));
    const p = (a, rr) => [cx + Math.cos((a * Math.PI) / 180) * rr, cy + Math.sin((a * Math.PI) / 180) * rr];
    const [x0, y0] = p(a0, R + w / 2), [x1, y1] = p(a1, R + w / 2), [x2, y2] = p(a1, R - w / 2), [x3, y3] = p(a0, R - w / 2);
    s += pD(`M${r2(x0)} ${r2(y0)} A${R + w / 2} ${R + w / 2} 0 0 1 ${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)} A${R - w / 2} ${R - w / 2} 0 0 0 ${r2(x3)} ${r2(y3)} Z`, c);
  }
  let out = gD(cD(cx, cy, R + w / 2 + 14, T.giay_lom), "paperLift") + gD(cD(cx, cy, R - w / 2 - 6, F.cream), "paperCut") + gD(s, "paperE");
  // mảnh nhỏ gần cuối vòng (đặt vào trong vòng): sóng biển, cá, dương xỉ, khủng long, mẩu sáng
  const at2 = (a, rr) => [cx + Math.cos((a * Math.PI) / 180) * rr, cy + Math.sin((a * Math.PI) / 180) * rr];
  const ri = R - w / 2 - 40;
  const [wx, wy] = at2(150, ri);
  out += gD(pD(`M${wx - 40} ${wy} q20 -14 40 0 q20 14 40 0 l0 12 q-20 14 -40 0 q-20 -14 -40 0 Z`, F.sea.face), "paperFlat");
  const [fx, fy] = at2(190, ri);
  out += gD(pD(`M${fx - 30} ${fy} C${fx - 10} ${fy - 18} ${fx + 18} ${fy - 14} ${fx + 30} ${fy} C${fx + 18} ${fy + 14} ${fx - 10} ${fy + 18} ${fx - 30} ${fy} Z M${fx - 30} ${fy} l-16 -12 l0 24 Z`, "#7E9CAA"), "paperFlat");
  const [gx, gy] = at2(225, ri);
  out += fernBush(gx, gy + 24, 46, { seed: 3 });
  const [dx, dy] = at2(255, ri - 8);
  out += sauropod(dx, dy + 30, 0.16);
  const [hx, hy] = at2(-90 - 6 - 1, R);
  out += gD(cD(hx, hy, 9, "#FFF8DE"), "paperCut") + gD(cD(hx, hy, 16, "#FFF2C0", ' opacity="0.5"'), "paperFlat");
  return docLight(W, H, out, { bg: F.cream });
}
function twoSkulls() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, F.cream);
  for (const [x, k] of [[W * 0.26, "modern"], [W * 0.74, "neander"]]) s += gD(ell(x, H * 0.82, W * 0.2, H * 0.04, T.giay_lom), "paperFlat") + skullSide(x - (k === "modern" ? 0 : 12), H * 0.5, 1.1, { kind: k });
  return card(W, H, s);
}
function skullShelf() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#E7DCC4");
  s += gD(rect(W * 0.06, H * 0.06, W * 0.88, H * 0.9, F.shelf.deep, ' rx="8"'), "paperE") + gD(rect(W * 0.09, H * 0.1, W * 0.82, H * 0.82, "#D9C9A6"), "paperCut");
  for (const y of [H * 0.48, H * 0.9]) s += gD(rect(W * 0.07, y, W * 0.86, H * 0.05, F.shelf.face), "paperE");
  s += skullFront(W * 0.3, H * 0.3, 0.6, { kind: "modern" }) + skullFront(W * 0.68, H * 0.31, 0.62, { kind: "neander" }) + skullFront(W * 0.5, H * 0.76, 0.44, { kind: "small" });
  return card(W, H, s);
}
function toolRow() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#D8C29C");
  s += gD(rect(W * 0.04, H * 0.08, W * 0.92, H * 0.84, "#E3D0AC", ' rx="20"'), "paperFlat");
  s += chopper(W * 0.2, H * 0.55, W * 0.22, { seed: 4 }) + handAxe(W * 0.5, H * 0.5, H * 0.66, { c: F.flintWarm }) + boneNeedle(W * 0.8, H * 0.5, H * 0.66, { rot: -70, bg: "#E3D0AC" });
  return card(W, H, s);
}
/** Vách hang có tranh con vật đỏ son giản lược (dáng bò rừng), ánh sáng dịu từ cửa hang. kind: one | two. */
function caveWall(W, H, kind = "one") {
  let s = rect(-5, -5, W + 10, H + 10, F.cave.face);
  // vân đá
  const rand = rng(7);
  let v = "";
  for (let i = 0; i < 9; i++) { const x = rand() * W, y = rand() * H, w = 80 + rand() * 160; v += pD(`M${x} ${y} q${w / 2} -18 ${w} 0 q-${w / 2} 10 -${w} 0 Z`, F.cave.light, ' opacity="0.6"'); }
  s += gD(v, "paperCut");
  s += gD(pD(`M-20 -20 L${W * 0.36} -20 C${W * 0.24} ${H * 0.2} ${W * 0.1} ${H * 0.3} -20 ${H * 0.34} Z`, F.cave.dark, ' opacity="0.55"'), "paperFlat");
  s += gD(pD(`M${W + 20} ${H + 20} L${W * 0.6} ${H + 20} C${W * 0.8} ${H * 0.86} ${W * 0.92} ${H * 0.7} ${W + 20} ${H * 0.62} Z`, F.cave.deep, ' opacity="0.7"'), "paperFlat");
  const bison = (x, y, sc, dir = 1) => {
    const X = (dx) => x + dir * dx * sc, Y = (dy) => y + dy * sc;
    const b = `M${X(-90)} ${Y(10)} C${X(-100)} ${Y(-30)} ${X(-60)} ${Y(-50)} ${X(-10)} ${Y(-52)} C${X(30)} ${Y(-80)} ${X(70)} ${Y(-70)} ${X(84)} ${Y(-40)} C${X(100)} ${Y(-30)} ${X(110)} ${Y(-6)} ${X(96)} ${Y(8)} C${X(80)} ${Y(14)} ${X(70)} ${Y(20)} ${X(60)} ${Y(24)} L${X(56)} ${Y(56)} L${X(46)} ${Y(56)} L${X(42)} ${Y(26)} L${X(-50)} ${Y(26)} L${X(-56)} ${Y(56)} L${X(-66)} ${Y(56)} L${X(-70)} ${Y(22)} C${X(-84)} ${Y(20)} ${X(-92)} ${Y(16)} ${X(-90)} ${Y(10)} Z M${X(-94)} ${Y(-6)} L${X(-112)} ${Y(14)} L${X(-104)} ${Y(16)} L${X(-88)} ${Y(4)} Z M${X(80)} ${Y(-58)} Q${X(96)} ${Y(-80)} ${X(84)} ${Y(-92)} Q${X(90)} ${Y(-74)} ${X(74)} ${Y(-60)} Z`;
    return gD(pD(b, F.ochre.face, ' opacity="0.85"'), "paperCut") + gD(pD(`M${X(-60)} ${Y(-30)} C${X(-20)} ${Y(-44)} ${X(30)} ${Y(-60)} ${X(60)} ${Y(-50)} L${X(58)} ${Y(-40)} C${X(30)} ${Y(-48)} ${X(-20)} ${Y(-34)} ${X(-56)} ${Y(-22)} Z`, "#3A2C22", ' opacity="0.55"'), "paperCut");
  };
  if (kind === "one") s += bison(W * 0.56, H * 0.5, W / 520);
  else s += bison(W * 0.36, H * 0.36, W / 1100) + bison(W * 0.62, H * 0.66, W / 1300, -1);
  // ánh sáng dịu từ cửa hang (giấy vàng nhạt mờ)
  s += gD(pD(`M${W + 20} -20 L${W * 0.7} -20 L${W * 0.2} ${H + 20} L${W * 0.6} ${H + 20} Z`, "#FFF4D6", ' opacity="0.18"'), "paperCut");
  return s;
}
const caveArt = () => card(R32.W, R32.H, caveWall(R32.W, R32.H, "one"));
/** digLayers: mặt cắt bốn lớp; where: deep | top | any. */
function digLayers(x0, y0, w, h, where) {
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, F.sky);
  const { s: ls, ys } = soilLayers(x0, x0 + w, y0 + h * 0.24, y0 + h + 10, 4, { seed: 4 });
  s += ls;
  const pos = where === "deep" ? [[0.5, 3]] : where === "top" ? [[0.5, -1]] : [[0.3, 0], [0.62, 1.4], [0.42, 3]];
  for (const [kx, li] of pos) {
    const y = li < 0 ? y0 + h * 0.27 : ys[Math.floor(li)] + (li % 1) * 0;
    s += chopper(x0 + w * kx, y, w * 0.18, { seed: 3 });
  }
  return s;
}
const think = (k) => roundWin(R32.W, R32.H, (cx, cy, r) => digLayers(cx - r, cy - r, 2 * r, 2 * r, k));

// ---------------------------------------------------------------------------
// Chơi: năm thẻ vuông cùng nền kem + nền bảng mặt cắt nền hang
function toolCard(k) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.cream);
  s += gD(ell(W * 0.5, H * 0.84, W * 0.34, H * 0.05, T.giay_lom), "paperFlat");
  if (k === "hand_axe") s += handAxe(W * 0.5, H * 0.48, H * 0.66, { c: F.flint, seed: 3 });
  if (k === "pot") s += clayPot(W * 0.5, H * 0.52, W * 0.58);
  if (k === "pebble") s += chopper(W * 0.5, H * 0.56, W * 0.6, { seed: 6 });
  if (k === "needle") s += boneNeedle(W * 0.5, H * 0.5, W * 0.8, { rot: -35 });
  if (k === "point") s += stonePoint(W * 0.5, H * 0.48, H * 0.7, { c: F.flintGreen });
  return card(W, H, s);
}
function caveFloorBg() {
  const { W, H } = B56;
  let s = rect(-5, -5, W + 10, H + 10, "#3E342C");
  // vòm hang tối, mép cỏ ở cửa
  s += gD(pD(`M-20 ${H * 0.16} C${W * 0.2} ${H * 0.04} ${W * 0.7} ${H * 0.02} ${W + 20} ${H * 0.12} L${W + 20} -20 L-20 -20 Z`, "#2A231E"), "paperFlat");
  s += soilLayers(0, W, H * 0.16, H + 10, 5, { seed: 8, grass: false }).s;
  s += gD(pD(tornBand(-20, W * 0.3, H * 0.14, H * 0.18, 4, 2), F.grassGreen.face), "paperFlat");
  return docLight(W, H, s, { bg: "#3E342C" });
}

// ---------------------------------------------------------------------------
// Quiz
/** timeStrip: dải ngang chuyển từ chàm (trái) sang vàng (phải), chấm sáng ở pos (0..1). dino: bóng khủng long nhỏ. */
function timeStrip(pos, { dino = false } = {}) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, F.cream);
    const x0 = cx - r * 0.86, x1 = cx + r * 0.86, h = r * 0.34, n = 30;
    let st = "";
    for (let i = 0; i < n; i++) st += rect(x0 + ((x1 - x0) * i) / n, cy - h / 2, (x1 - x0) / n + 1, h, mix("#2E4A6E", "#E8C66A", i / (n - 1)));
    s += gD(rect(x0 - 8, cy - h / 2 - 8, x1 - x0 + 16, h + 16, T.giay_lom, ' rx="14"'), "paperFlat") + gD(st, "paperE");
    if (dino) s += sauropod(x0 + (x1 - x0) * 0.84, cy + h * 0.32, 0.14, { col: { face: "#3E4A3A", deep: "#2E382C", light: "#556250", dark: "#1E1B18" } });
    const px = x0 + (x1 - x0) * pos;
    s += gD(cD(px, cy, h * 0.26, "#FFFFFF"), "paperLift") + gD(cD(px, cy, h * 0.16, "#FFF6D8"), "paperCut");
    return s;
  });
}
function bankSkull(kind) {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.cream);
  if (kind === "brow_ridge") s += skullSide(W * 0.36, H * 0.66, 2.3, { kind: "neander", glow: "brow", dimRest: true });
  if (kind === "braincase") s += skullSide(W * 0.5, H * 0.56, 2.0, { kind: "modern", glow: "vault", dimRest: true });
  if (kind === "stone_tool") {
    s += gD(pD(tornBand(-20, W + 20, H * 0.5, H + 20, 6, 3), "#B79A70"), "paperFlat") + gD(pD(tornBand(-20, W + 20, H * 0.56, H + 20, 5, 4), "#C9AE84"), "paperCut");
    s += stonePoint(W * 0.5, H * 0.66, W * 0.5, { c: F.flint, rot: -78 }) + flakesBits(W * 0.3, H * 0.84, 60, 20, 3, { seed: 3 });
  }
  if (kind === "dinosaur") {
    // SK-151: khủng long cổ dài nhìn nghiêng (hướng trái, khác w1), giữa vài cây dương xỉ; cùng khung vuông nền kem
    s += gD(pD(tornBand(-20, W + 20, H * 0.56, H + 20, 6, 3), "#8FA462"), "paperFlat") + gD(pD(tornBand(-20, W + 20, H * 0.62, H + 20, 5, 4), "#A3B573"), "paperCut");
    s += fernBush(W * 0.12, H * 0.86, H * 0.28, { seed: 3 }) + sauropod(W * 0.54, H * 0.84, 1.6, { dir: -1 }) + fernBush(W * 0.88, H * 0.92, H * 0.24, { seed: 7 });
  }
  if (kind === "footprint") {
    s += rect(-5, -5, W + 10, H + 10, F.ash.face);
    let g2 = "";
    const rand = rng(4);
    for (let i = 0; i < 30; i++) g2 += cD(rand() * W, rand() * H, 4 + rand() * 6, F.ash.light);
    s += gD(g2, "paperCut") + footprint(W * 0.5, H * 0.52, H * 0.72, { rot: 12 });
  }
  return card(W, H, s);
}
function eventCard(k) {
  const { W, H } = SQ;
  let s = "";
  if (k === "dinosaurs") {
    s += rect(-5, -5, W + 10, H + 10, "#B9B4AA");
    s += cloudP(W * 0.3, H * 0.22, W * 0.4, { col: "#A39E94", deep: "#8A857C", seed: 3 }) + cloudP(W * 0.74, H * 0.3, W * 0.36, { col: "#ABA69C", deep: "#8F8A80", seed: 6 });
    s += gD(pD(tornBand(-20, W + 20, H * 0.74, H + 20, 6, 3), "#8C8270"), "paperFlat");
    for (const x of [W * 0.12, W * 0.86]) s += gD(pD(`M${x - 8} ${H * 0.76} L${x + 8} ${H * 0.76} L${x + 4} ${H * 0.4} L${x + 40} ${H * 0.3} L${x + 36} ${H * 0.28} L${x + 2} ${H * 0.36} L${x - 30} ${H * 0.26} L${x - 32} ${H * 0.29} L${x - 4} ${H * 0.42} Z`, "#5E4A36"), "paperFlat");
    s += sauropod(W * 0.46, H * 0.86, 1.25, { col: E.dinoGrey });
  }
  if (k === "first_tools") {
    s += savannaBg(W, H, { gy: H * 0.46, acacia: false });
    s += chopper(W * 0.36, H * 0.66, W * 0.32, { seed: 3 }) + chopper(W * 0.66, H * 0.74, W * 0.26, { seed: 7, rot: 160 }) + flakesBits(W * 0.5, H * 0.86, 160, 40, 7, { seed: 5 });
  }
  if (k === "our_species") {
    s += savannaBg(W, H, { gy: H * 0.56 });
    const rk = [[W * 0.14, H * 0.86], [W * 0.18, H * 0.68], [W * 0.4, H * 0.62], [W * 0.62, H * 0.66], [W * 0.68, H * 0.86]];
    s += gD(pD(blob(rk), F.rock.deep), "paperE") + gD(pD(blob(rk.map(([a, b]) => [a - 2, b - 4])), F.rock.face), "paperCut");
    s += skullSide(W * 0.4, H * 0.5, 0.9, { kind: "modern" });
  }
  if (k === "cave_art") s += caveWall(W, H, "two");
  return card(W, H, s);
}
function q4() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, F.skyWarm);
  s += gD(pD(poly([[-20, H * 0.5], [W * 0.4, H * 0.36], [W + 20, H * 0.3], [W + 20, H + 20], [-20, H + 20]]), "#C9AE80"), "paperE");
  // hố đào: hình chữ nhật lõm thấy các lớp
  const px0 = W * 0.22, px1 = W * 0.78, py0 = H * 0.5, py1 = H * 0.92;
  s += gD(rect(px0 - 14, py0 - 14, px1 - px0 + 28, py1 - py0 + 28, "#B79A70", ' rx="10"'), "paperFlat");
  s += `<defs><clipPath id="pit"><rect x="${px0}" y="${py0}" width="${px1 - px0}" height="${py1 - py0}" rx="6"/></clipPath></defs><g clip-path="url(#pit)">${soilLayers(px0, px1, py0, py1, 4, { seed: 6, grass: false }).s}</g>`;
  // bàn chải, bay nhỏ bên mép hố
  const brush = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})">${gD(rect(x - 60, y - 8, 90, 16, F.wood.face, ' rx="6"'), "paperE")}${gD(rect(x + 26, y - 16, 44, 32, "#4A3A2E", ' rx="6"'), "paperE")}</g>`;
  const trowel = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})">${gD(rect(x - 70, y - 7, 60, 14, F.wood.deep, ' rx="6"'), "paperE")}${gD(pD(`M${x - 12} ${y - 22} L${x + 50} ${y} L${x - 12} ${y + 22} Z`, "#9AA3A6"), "paperE")}</g>`;
  s += brush(W * 0.12, H * 0.46, -20) + trowel(W * 0.86, H * 0.44, 15) + brush(W * 0.9, H * 0.6, 70);
  return card(W, H, s);
}
function find(k) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, "#CDBFA6");
    let g2 = "";
    const rand = rng(8);
    for (let i = 0; i < 18; i++) g2 += ell(cx - r + rand() * 2 * r, cy - r + rand() * 2 * r, 18 + rand() * 20, 10 + rand() * 8, "#BEAF94");
    s += gD(g2, "paperCut");
    if (k === "skull") s += skullSide(cx - r * 0.08, cy - r * 0.04, r / 210, { kind: "neander", c: F.boneFos });
    if (k === "footprints") {
      s += rect(cx - r, cy - r, 2 * r, 2 * r, "#9C988F");
      s += footprint(cx - r * 0.22, cy + r * 0.24, r * 0.7, { rot: 8, c: { ...F.ash, print: "#6A665E" } }) + footprint(cx + r * 0.22, cy - r * 0.34, r * 0.7, { rot: 8, flip: true, c: { ...F.ash, print: "#6A665E" } });
    }
    if (k === "hand_axe") s += handAxe(cx, cy, r * 1.2, { c: { face: "#B5A078", deep: "#8E7C58", light: "#D2C29E" }, rot: 30, seed: 9 });
    if (k === "dino_egg") {
      const eg = `M${cx} ${cy - r * 0.5} C${cx + r * 0.46} ${cy - r * 0.5} ${cx + r * 0.52} ${cy + r * 0.2} ${cx + r * 0.4} ${cy + r * 0.4} C${cx + r * 0.2} ${cy + r * 0.6} ${cx - r * 0.2} ${cy + r * 0.6} ${cx - r * 0.4} ${cy + r * 0.4} C${cx - r * 0.52} ${cy + r * 0.2} ${cx - r * 0.46} ${cy - r * 0.5} ${cx} ${cy - r * 0.5} Z`;
      s += lay(eg, F.boneFos);
      s += gD(pD(`M${cx - r * 0.36} ${cy - r * 0.04} L${cx - r * 0.12} ${cy + r * 0.06} L${cx + r * 0.02} ${cy - r * 0.08} L${cx + r * 0.22} ${cy + r * 0.04} L${cx + r * 0.42} ${cy - r * 0.06} L${cx + r * 0.42} ${cy - r * 0.02} L${cx + r * 0.22} ${cy + r * 0.09} L${cx + r * 0.02} ${cy - r * 0.03} L${cx - r * 0.12} ${cy + r * 0.11} L${cx - r * 0.36} ${cy} Z`, F.boneFos.hole), "paperCut");
      let dots = "";
      for (let i = 0; i < 14; i++) dots += cD(cx + (rand() - 0.5) * r * 0.7, cy + (rand() - 0.5) * r * 0.8, 4, F.boneFos.light);
      s += gD(dots, "paperCut");
    }
    if (k === "fern") {
      s += gD(pD(blob([[cx - r * 0.8, cy - r * 0.6], [cx + r * 0.7, cy - r * 0.7], [cx + r * 0.8, cy + r * 0.6], [cx - r * 0.7, cy + r * 0.7]]), F.rock.deep), "paperE") + gD(pD(blob([[cx - r * 0.76, cy - r * 0.62], [cx + r * 0.66, cy - r * 0.7], [cx + r * 0.76, cy + r * 0.56], [cx - r * 0.68, cy + r * 0.64]]), "#A8A39A"), "paperCut");
      s += fernFossil(cx, cy, r * 1.1, { rot: -30 });
    }
    return s;
  });
}
function gravel(cx, cy, r, seed = 3) {
  let s = rect(cx - r, cy - r, 2 * r, 2 * r, "#D2C6B0");
  let g2 = "";
  const rand = rng(seed);
  for (let i = 0; i < 40; i++) { const rr = 10 + rand() * 18; g2 += ell(cx - r + rand() * 2 * r, cy - r + rand() * 2 * r, rr, rr * 0.7, ["#B9AE9A", "#A9A08E", "#C6BCA8"][i % 3]); }
  return s + gD(g2, "paperFlat");
}
function q5() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  s += gD(pD(tornBand(-20, W + 20, H * 0.32, H + 20, 5, 3), F.grassGreen.face), "paperFlat");
  s += gD(pD(`M-20 ${H * 0.5} C${W * 0.3} ${H * 0.44} ${W * 0.6} ${H * 0.56} ${W + 20} ${H * 0.48} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, "#C9BDA6"), "paperE");
  let g2 = "";
  const rand = rng(6);
  for (let i = 0; i < 60; i++) {
    const x = rand() * W, y = H * 0.52 + rand() * H * 0.48, rr = 10 + rand() * 26, k = i % 4;
    if (k === 0) g2 += ell(x, y, rr, rr * 0.7, "#A9A08E");
    else if (k === 1) g2 += pD(poly([[x - rr, y], [x - rr * 0.2, y - rr * 0.8], [x + rr, y - rr * 0.2], [x + rr * 0.4, y + rr * 0.6]]), "#9A968E");
    else if (k === 2) g2 += ell(x, y, rr * 1.3, rr * 0.5, "#C2B8A4");
    else g2 += pD(poly([[x - rr, y + rr * 0.3], [x, y - rr * 0.7], [x + rr * 0.8, y + rr * 0.4]]), "#8F877D");
  }
  s += gD(g2, "paperFlat");
  return card(W, H, s);
}
function stoneOpt(k) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    let s = gravel(cx, cy, r, 5);
    if (k === "hand_axe") s += handAxe(cx, cy, r * 1.25, { c: F.flintBlue, seed: 12 });
    if (k === "frost") {
      const a = `M${cx - r * 0.6} ${cy + r * 0.3} C${cx - r * 0.66} ${cy - r * 0.2} ${cx - r * 0.3} ${cy - r * 0.5} ${cx - r * 0.04} ${cy - r * 0.46} L${cx - r * 0.1} ${cy - r * 0.2} L${cx + r * 0.02} ${cy} L${cx - r * 0.08} ${cy + r * 0.2} L${cx} ${cy + r * 0.44} C${cx - r * 0.3} ${cy + r * 0.5} ${cx - r * 0.56} ${cy + r * 0.44} ${cx - r * 0.6} ${cy + r * 0.3} Z`;
      const b = `M${cx + r * 0.08} ${cy - r * 0.46} C${cx + r * 0.4} ${cy - r * 0.46} ${cx + r * 0.66} ${cy - r * 0.2} ${cx + r * 0.62} ${cy + r * 0.2} C${cx + r * 0.56} ${cy + r * 0.44} ${cx + r * 0.3} ${cy + r * 0.5} ${cx + r * 0.1} ${cy + r * 0.44} L${cx + r * 0.02} ${cy + r * 0.2} L${cx + r * 0.12} ${cy} L${cx} ${cy - r * 0.2} Z`;
      s += lay(a, F.rock) + lay(b, F.rock);
      let fr = "";
      const rand = rng(3);
      for (let i = 0; i < 18; i++) fr += cD(cx + (rand() - 0.5) * r * 1.1, cy - r * 0.42 + rand() * r * 0.3, 5 + rand() * 6, "#FFFFFF");
      s += gD(fr, "paperCut");
    }
    if (k === "river") {
      s += gD(ell(cx + 4, cy + 8, r * 0.6, r * 0.42, F.pebble.deep), "paperE") + gD(ell(cx, cy, r * 0.58, r * 0.4, F.pebble.face), "paperCut") + gD(ell(cx - r * 0.2, cy - r * 0.16, r * 0.22, r * 0.1, "#FFFFFF", ' opacity="0.5"'), "paperCut");
    }
    if (k === "fallen") {
      const d = `M${cx - r * 0.6} ${cy + r * 0.2} C${cx - r * 0.6} ${cy - r * 0.3} ${cx - r * 0.2} ${cy - r * 0.5} ${cx + r * 0.2} ${cy - r * 0.44} L${cx + r * 0.3} ${cy - r * 0.2} L${cx + r * 0.5} ${cy - r * 0.24} L${cx + r * 0.44} ${cy - r * 0.02} L${cx + r * 0.62} ${cy + r * 0.06} C${cx + r * 0.6} ${cy + r * 0.4} ${cx + r * 0.2} ${cy + r * 0.5} ${cx - r * 0.2} ${cy + r * 0.46} C${cx - r * 0.5} ${cy + r * 0.42} ${cx - r * 0.6} ${cy + r * 0.34} ${cx - r * 0.6} ${cy + r * 0.2} Z`;
      s += lay(d, F.rockWarm);
      s += gD(pD(`M${cx + r * 0.2} ${cy - r * 0.44} L${cx + r * 0.3} ${cy - r * 0.2} L${cx + r * 0.5} ${cy - r * 0.24} L${cx + r * 0.44} ${cy - r * 0.02} L${cx + r * 0.62} ${cy + r * 0.06} L${cx + r * 0.36} ${cy + r * 0.1} L${cx + r * 0.1} ${cy - r * 0.2} Z`, F.rockWarm.light), "paperCut");
    }
    return s;
  });
}
/** vocab.hand_axe (khung 4:3, SK-108 sửa lệch khung): cùng rìu tay xám vàng của q4_hand_axe, nằm trên phiến đá. */
function vocabHandAxe() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#CDBFA6");
  let g2 = "";
  const rand = rng(8);
  for (let i = 0; i < 26; i++) g2 += ell(rand() * W, rand() * H, 22 + rand() * 26, 12 + rand() * 10, "#BEAF94");
  s += gD(g2, "paperCut");
  s += gD(pD(blob([[W * 0.2, H * 0.22], [W * 0.78, H * 0.16], [W * 0.86, H * 0.8], [W * 0.16, H * 0.86]]), "#A89880"), "paperE");
  s += gD(pD(blob([[W * 0.22, H * 0.2], [W * 0.76, H * 0.16], [W * 0.84, H * 0.76], [W * 0.18, H * 0.82]]), "#BFB094"), "paperCut");
  s += handAxe(W * 0.5, H * 0.5, H * 0.62, { c: { face: "#B5A078", deep: "#8E7C58", light: "#D2C29E" }, rot: 30, seed: 9 });
  return card(W, H, s);
}
/** vocab.fossil (khung 4:3, SK-151 vòng 3, hết lệch khung): cùng hộp sọ hoá thạch nâu của q4_skull, nằm trên phiến đá. */
function vocabFossil() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#CDBFA6");
  let g2 = "";
  const rand = rng(8);
  for (let i = 0; i < 26; i++) g2 += ell(rand() * W, rand() * H, 22 + rand() * 26, 12 + rand() * 10, "#BEAF94");
  s += gD(g2, "paperCut");
  s += skullSide(W * 0.48, H * 0.48, H / 480, { kind: "neander", c: F.boneFos });
  return card(W, H, s);
}
function openDig() {
  const { W, H } = R52;
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  const { s: ls, ys } = soilLayers(0, W, H * 0.2, H + 10, 4, { seed: 9 });
  s += ls;
  s += skullSide(W * 0.42, ys[3], 0.42, { kind: "neander", c: F.boneFos }) + handAxe(W * 0.62, ys[3], H * 0.26, { rot: 80, c: F.flintWarm });
  return card(W, H, s);
}
function laetoli() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.ash.face);
  let g2 = "";
  const rand = rng(11);
  for (let i = 0; i < 50; i++) g2 += cD(rand() * W, rand() * H, 3 + rand() * 7, i % 2 ? F.ash.light : F.ash.deep, ' opacity="0.6"');
  s += gD(g2, "paperCut");
  s += trackway(W * 0.36, H * 0.92, 8, 5, H * 0.2, H * 0.16, { c: { ...F.ash, print: "#6E6A62" } });
  s += trackway(W * 0.66, H * 0.94, 8, 6, H * 0.165, H * 0.12, { c: { ...F.ash, print: "#6E6A62" } });
  return card(W, H, s);
}

const N = (k) => `${L6}.${k}`;
await run([
  [N("w1"), w1],
  [N("w2"), w2],
  ...["brain", "heart", "lungs", "stomach"].map((k) => [N(`w2.w2_${k}`), () => organ(k)]),
  [N("learn.read.read_p1"), historyDay],
  [N("learn.read.read_p2"), twoSkulls],
  [N("learn.read.read_p3"), skullShelf],
  [N("learn.read.read_p4"), toolRow],
  [N("learn.read.read_p5"), caveArt],
  ...["deep", "top", "any"].map((k) => [N(`learn.read.read_think_${k}`), () => think(k)]),
  [N("arrange.arrange_shaped_stone"), () => toolCard("hand_axe")],
  ...["pot", "pebble", "needle", "point"].map((k) => [N(`arrange.arrange_${k}`), () => toolCard(k)]),
  [N("arrange.background_image"), caveFloorBg],
  [N("q1.q1_last_seconds"), () => timeStrip(0.985)],
  [N("q1.q1_middle"), () => timeStrip(0.5)],
  [N("q1.q1_dinosaurs"), () => timeStrip(0.9, { dino: true })],
  [N("q1.q1_start"), () => timeStrip(0.02)],
  [N("q2.q2_skull"), () => bankSkull("braincase")],
  [N("q2.q2_dinosaur"), () => bankSkull("dinosaur")],
  [N("q2.q2_stone_tool"), () => bankSkull("stone_tool")],
  [N("q2.q2_footprint"), () => bankSkull("footprint")],
  ...["dinosaurs", "first_tools", "our_species", "cave_art"].map((k) => [N(`q3.q3_${k}`), () => eventCard(k)]),
  [N("q4"), q4],
  ...["skull", "footprints", "hand_axe", "dino_egg", "fern"].map((k) => [N(`q4.q4_${k}`), () => find(k)]),
  [N("q5"), q5],
  [N("q5.q5_shaped"), () => stoneOpt("hand_axe")],
  ...["frost", "river", "fallen"].map((k) => [N(`q5.q5_${k}`), () => stoneOpt(k)]),
  [N("vocab.fossil"), vocabFossil],
  [N("open_response.open"), openDig],
  [N("reward.laetoli_footprints"), laetoli],
], "sk108d2");
