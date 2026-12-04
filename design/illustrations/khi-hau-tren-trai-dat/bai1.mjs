// SK-105 (designer 1, 03/12, lượt 7): hình giấy cắt bài 1 "Thời tiết và khí hậu khác nhau thế nào?"
// (content/scientist/khi-hau-tren-trai-dat/01-thoi-tiet-va-khi-hau.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai1.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, leafyTree, sunSky, dayCloud, book,
  climateGraph, skySquare, skyGrid, MONTH_SKY, windRibbon, taperPath, palm, dune, grassTuft, jungle, iceberg, penguin, frog, rainStreaks, snowFlakes,
  miniCloud, drops, SKY, ICE, ZONE, SEA, BAR, run,
} from "./kit14.mjs";

const L = "thoi-tiet-va-khi-hau";

// ---------------------------------------------------------------------------
// w2: bốn lựa chọn 4:5, cùng đồi cỏ, cùng cái cây; chỉ khác điều xảy ra trên trời.
function hill(W, H, { lean = 0, bigTree = false } = {}) {
  const gy = H * 0.7;
  let s = rect(-4, -4, W + 8, H + 8, SKY.day);
  s += gD(pD(`M-10 ${H + 10} L-10 ${gy + 30} Q${W * 0.3} ${gy - 120} ${W * 0.62} ${gy - 40} Q${W * 0.85} ${gy + 10} ${W + 10} ${gy - 10} L${W + 10} ${H + 10} Z`, C.grassDeep));
  s += gD(pD(`M-10 ${H + 10} L-10 ${gy + 44} Q${W * 0.3} ${gy - 104} ${W * 0.62} ${gy - 24} Q${W * 0.85} ${gy + 24} ${W + 10} ${gy + 6} L${W + 10} ${H + 10} Z`, C.grassTop), "paperFlat");
  // cỏ rạp: vài nhúm thuôn
  let tufts = "";
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 110, y = gy - 70 + Math.abs(i - 2.5) * 22 + (i > 4 ? 30 : 0);
    for (let k = 0; k < 3; k++) {
      const tip = [x + k * 12 + lean * 46, y - 40 + lean * 8];
      tufts += pD(taperPath([x + k * 12, y + 6], tip, 10, 2, lean * 10, 8).d, C.grassDeep);
    }
  }
  s += gD(tufts, "paperCut");
  const tx = W * 0.6, ty = gy - 34;
  if (bigTree) {
    // cây to, tán dang rộng sang hai bên (kéo ngang tán, thân giữ nguyên)
    s += `<g transform="translate(${r2(tx)} 0) scale(1.55 1) translate(${r2(-tx)} 0)">${leafyTree(tx, ty, 400, 5)}</g>`;
  } else if (lean) {
    // cây rạp theo gió: tán lệch sang trái
    s += `<g transform="translate(${r2(tx)} ${r2(ty)}) skewX(${r2(lean * 14)}) translate(${r2(-tx)} ${r2(-ty)})">${leafyTree(tx, ty, 330, 5)}</g>`;
  } else s += leafyTree(tx, ty, 330, 5);
  return s;
}
function w2(kind) {
  const { W, H } = P45;
  let s;
  if (kind === "air") {
    s = hill(W, H, { lean: -1 });
    for (const [y, x1, x0] of [[180, 120, 760], [330, 60, 700], [470, 200, 820]]) s += windRibbon([x0, y], [x1, y + 14], { w1: 30, bend: 18, ghosts: 2, lag: 50 });
  } else if (kind === "trees") s = hill(W, H, { bigTree: true });
  else if (kind === "clouds") {
    s = hill(W, H);
    s += dayCloud(300, 220, 380, 3) + dayCloud(530, 240, 340, 9, { col: "#F2F2EC", shade: "#D4DBDE" });
  } else {
    s = hill(W, H);
    s += sunSky(140, 140, 70, { rays: 12 });
    for (const [dx, w] of [[0, 56], [120, 44], [240, 50]]) s += gD(pD(poly([[180 + dx * 0.3, 190], [210 + dx * 0.3, 170], [420 + dx * 1.6, 640], [420 + dx * 1.6 - w * 2, 660]]), "#F7E3A0", ' opacity="0.7"'), "paperCut");
  }
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Đoạn 2 (3:2): lưới lớn nhiều ô (ô mưa dồn ở mấy cột giữa) → dải kem thuôn → hàng mười hai ô tháng.
function readP2() {
  const { W, H } = R32;
  let s = "";
  const s0 = 26, g0 = 5, cols = 12, rows = 12, x0 = 70, y0 = (H - rows * (s0 + g0)) / 2;
  const rand = rng(4);
  s += gD(rect(x0 - 18, y0 - 18, cols * (s0 + g0) + 31, rows * (s0 + g0) + 31, T.giay_lom, ' rx="16"'), "paperFlat");
  s += skyGrid(x0, y0, cols, rows, s0, g0, (c) => {
    const k = MONTH_SKY[c];
    if (k === "rain") return rand() < 0.78 ? "rain" : "cloud";
    if (k === "cloud") return rand() < 0.5 ? "rain" : "cloud";
    return rand() < 0.82 ? "sun" : rand() < 0.5 ? "cloud" : "part";
  }, { flat: true, rr: 0.2 });
  s += windRibbon([x0 + cols * (s0 + g0) + 30, H / 2], [610, H / 2], { w0: 6, w1: 34, ghosts: 0, color: "#EFDDB4" });
  const s1 = 52, g1 = 8, x1 = 640, perRow = 4;
  s += gD(rect(x1 - 16, H / 2 - 1.5 * (s1 + g1) - 16, perRow * (s1 + g1) + 24, 3 * (s1 + g1) + 24, T.giay_lom, ' rx="14"'), "paperFlat");
  // mười hai ô tháng xếp ba hàng bốn ô theo thứ tự đọc; ô mưa ở giữa năm
  MONTH_SKY.forEach((k, i) => { s += skySquare(x1 + (i % perRow) * (s1 + g1), H / 2 - 1.5 * (s1 + g1) + Math.floor(i / perRow) * (s1 + g1), s1, k); });
  return docLight(W, H, s, { seed: 7 });
}

// Đoạn 4 (3:2): biểu đồ khí hậu Pa-ri trên nền kem.
const readP4 = () => card(R32.W, R32.H, climateGraph(140, 70, 744, 540, "paris"));

// Đoạn 5 (3:2): ba ô cửa: băng + chim cánh cụt · đồi cát + bụi cỏ khô · rừng mưa có mưa + ếch.
function readP5() {
  const { W, H } = R32;
  const fw = 290, fh = 470, y0 = (H - fh) / 2, gap = 28, xs = [(W - 3 * fw - 2 * gap) / 2];
  xs.push(xs[0] + fw + gap, xs[0] + 2 * (fw + gap));
  let s = "";
  const frame = (x, inner, i) => {
    const id = `p5f${i}`;
    return gD(rect(x - 10, y0 - 10, fw + 20, fh + 20, T.giay_lom, ' rx="12"'), "paperLift") +
      `<defs><clipPath id="${id}"><rect x="${x}" y="${y0}" width="${fw}" height="${fh}" rx="6"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${x} ${y0})">${inner}</g></g>`;
  };
  // băng
  let a = rect(0, 0, fw, fh, SKY.polar) + gD(pD(tornBand(-10, fw + 10, fh * 0.62, fh + 10, 8, 3, 60), ICE.deep)) + gD(pD(tornBand(-10, fw + 10, fh * 0.65, fh + 10, 6, 5, 50), ICE.face), "paperFlat");
  a += gD(pD(`M-10 ${fh * 0.62} L40 ${fh * 0.44} L90 ${fh * 0.52} L150 ${fh * 0.4} L210 ${fh * 0.54} L${fw + 10} ${fh * 0.48} L${fw + 10} ${fh * 0.64} L-10 ${fh * 0.64} Z`, ICE.blue, ' opacity="0.7"'), "paperCut");
  a += penguin(fw * 0.5, fh * 0.86, 170);
  // sa mạc
  let b = rect(0, 0, fw, fh, "#B9D6E4") + sunSky(fw * 0.78, fh * 0.16, 30, { rays: 10 });
  b += dune(-60, fw * 0.7, fh * 0.68, 150) + dune(fw * 0.3, fw + 80, fh * 0.74, 120, { face: "#E3C07C", shade: "#C99F5E" });
  b += gD(rect(-10, fh * 0.72, fw + 20, fh * 0.3, "#E6C886"), "paperFlat") + grassTuft(fw * 0.42, fh * 0.86, 90);
  // rừng mưa có mưa
  let c = rect(0, 0, fw, fh, "#9DB3BC") + dayCloud(fw * 0.5, fh * 0.12, 260, 4, { col: "#C2CBCF", shade: "#9AA7AD" });
  c += jungle(-40, fw + 40, fh * 0.78, 300, 3) + gD(rect(-10, fh * 0.76, fw + 20, fh * 0.3, ZONE.tropical.deep), "paperFlat");
  c += rainStreaks(0, fh * 0.18, fw, fh * 0.9, 34, { col: "#E2ECF0", op: 0.8, w: 4, len: 40 });
  c += frog(fw * 0.5, fh * 0.88, 110);
  s += frame(xs[0], a, 0) + frame(xs[1], b, 1) + frame(xs[2], c, 2);
  return docLight(W, H, s, { seed: 9 });
}

// Dừng lại nghĩ (3:2, khung tròn): cây cọ trên cát; weather = một đám mây mưa nhỏ trôi qua, Mặt Trời ló;
// climate = cọ và cát phủ tuyết dày, trời xám.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const gy = cy + r * 0.42, snow = kind === "climate";
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, snow ? "#C9CFD1" : SKY.day);
    if (!snow) {
      s += sunSky(cx + r * 0.42, cy - r * 0.5, r * 0.13, { rays: 10 });
      s += dayCloud(cx + r * 0.2, cy - r * 0.42, r * 0.5, 6, { col: "#B9C3C9", shade: "#93A0A8" });
      s += rainStreaks(cx + r * 0.0, cy - r * 0.34, cx + r * 0.42, cy - r * 0.05, 8, { col: "#5E89AE", w: 5, len: 30 });
    } else s += snowFlakes(cx - r, cy - r, cx + r, gy, 26, { r: 9, seed: 4 });
    s += gD(pD(tornBand(cx - r - 10, cx + r + 10, gy, cy + r + 10, 6, 5, 60), snow ? ICE.deep : "#D9B878"));
    s += gD(pD(tornBand(cx - r - 10, cx + r + 10, gy + 8, cy + r + 10, 5, 7, 50), snow ? ICE.face : "#EBD29A"), "paperFlat");
    s += palm(cx - r * 0.12, gy + 16, r * 0.92, { snow });
    if (snow) s += gD(ell(cx - r * 0.12, gy + 14, 70, 16, ICE.face), "paperFlat") + gD(pD(`M${cx - r} ${gy + 2} Q${cx - r * 0.5} ${gy - 26} ${cx} ${gy + 4} Q${cx + r * 0.5} ${gy - 22} ${cx + r} ${gy + 2} L${cx + r} ${gy + 20} L${cx - r} ${gy + 20} Z`, ICE.face), "paperFlat");
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi: năm thẻ vuông nền kem, ô bầu trời nhiều dần.
function arrange(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "shower") {
    s += gD(miniCloud(W / 2, H * 0.42, 520, "#8FB3CE", "#6B91AE"), "paperFlat") + gD(drops(W / 2, H * 0.56, 340, 5, WIND_DROP, 7, 0.22), "paperFlat");
  } else if (kind === "today") s += skySquare(W / 2 - 300, H / 2 - 300, 600, "half", { rr: 0.1 });
  else if (kind === "week") {
    const k = ["sun", "cloud", "rain", "sun", "part", "rain", "sun"];
    k.forEach((kk, i) => { s += skySquare(52 + i * 133, H / 2 - 56, 112, kk); });
  } else if (kind === "season") {
    const rand = rng(12);
    s += skyGrid(112, 312, 7, 4, 100, 14, () => (rand() < 0.74 ? "rain" : "cloud"));
  } else {
    const rand = rng(21), n = 24, sz = 33, gp = 5, x0 = (W - n * (sz + gp) + gp) / 2;
    s += skyGrid(x0, x0, n, n, sz, gp, (c) => {
      const mid = c >= 9 && c <= 14;
      return mid ? (rand() < 0.86 ? "rain" : "cloud") : rand() < 0.8 ? "sun" : "cloud";
    }, { flat: true, rr: 0.22 });
  }
  return card(W, H, s);
}
const WIND_DROP = "#2F5E8A";

// ---------------------------------------------------------------------------
// Q2: bốn thẻ từ 1:1 nền kem (chủ thể trong dải giữa để thẻ từ 4:3 cắt không mất).
function q2(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "average") {
    const hs = [300, 520, 220, 460, 360, 580, 260], bw = 92, x0 = 150, by = 760;
    let d = "", f = "";
    hs.forEach((h, i) => { const x = x0 + i * 106; d += rect(x + 8, by - h + 4, bw, h, BAR.blue.deep, ' rx="6"'); f += rect(x, by - h, bw, h, BAR.blue.face, ' rx="6"'); });
    s += gD(d, "paperCut") + gD(f, "paperFlat") + gD(rect(120, by, 784, 12, BAR.base), "paperFlat");
    const avg = hs.reduce((a, b) => a + b) / hs.length;
    s += gD(rect(110, by - avg - 13, 804, 26, BAR.orange.face, ' rx="13"'));
  } else if (kind === "rainfall") {
    s += gD(ell(W / 2, 760, 300, 64, "#6B91AE")) + gD(ell(W / 2 - 6, 752, 270, 50, "#8FB9D6"), "paperFlat") + gD(ell(W / 2 - 60, 742, 90, 14, "#C4DDEB", ' opacity="0.8"'), "paperCut");
    s += gD(miniCloud(W / 2, 300, 520, "#8FB3CE", "#6B91AE"), "paperFlat") + gD(drops(W / 2, 440, 400, 7, WIND_DROP, 3, 0.2), "paperFlat") + gD(drops(W / 2 + 30, 560, 360, 6, WIND_DROP, 9, 0.18), "paperFlat");
  } else if (kind === "storm") {
    s += gD(miniCloud(W / 2, 380, 640, "#3F5778", "#1E3350"), "paperE");
    s += gD(pD(poly([[540, 430], [430, 640], [520, 640], [450, 840], [640, 580], [550, 580], [610, 430]]), T.vang_hoe), "paperFlat");
  } else {
    s += rect(0, 0, W, H, "#F4D9C8");
    s += sunSky(W / 2, 640, 150, { rays: 12, half: true });
    s += gD(pD(`M-10 ${H + 10} L-10 640 Q200 560 380 630 Q560 690 720 610 Q880 560 ${W + 10} 640 L${W + 10} ${H + 10} Z`, "#8A9D6C"));
    s += gD(pD(`M-10 ${H + 10} L-10 700 Q260 650 520 700 Q800 750 ${W + 10} 690 L${W + 10} ${H + 10} Z`, "#6F8A55"), "paperFlat");
  }
  return card(W, H, s);
}

// Q3: bốn thẻ thứ tự 1:1 nền kem.
function q3(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "measure") {
    s += skySquare(110, 330, 300, "part");
    // sổ mở: hai trang kem trơn, gáy giữa
    const x = 480, y = 300, w = 440, h = 380;
    s += gD(pD(`M${x} ${y + 20} L${x + w / 2} ${y + 40} L${x + w} ${y + 20} L${x + w} ${y + h} L${x + w / 2} ${y + h + 22} L${x} ${y + h} Z`, "#9C6C42"));
    s += gD(pD(`M${x + 10} ${y} Q${x + w / 4} ${y - 14} ${x + w / 2 - 4} ${y + 20} L${x + w / 2 - 4} ${y + h + 4} Q${x + w / 4} ${y + h - 18} ${x + 10} ${y + h - 14} Z`, T.giay), "paperFlat");
    s += gD(pD(`M${x + w - 10} ${y} Q${x + w * 0.75} ${y - 14} ${x + w / 2 + 4} ${y + 20} L${x + w / 2 + 4} ${y + h + 4} Q${x + w * 0.75} ${y + h - 18} ${x + w - 10} ${y + h - 14} Z`, "#F6EEDC"), "paperFlat");
  } else if (kind === "years") {
    const cols = ["#A93A27", "#3B6E6A", "#E2A52A", "#2E4A6E", "#B98757", "#6F9A45", "#C2653E", "#4F6283", "#D9B878", "#8E7FB0", "#3B6E6A", "#A93A27"];
    let d = "", f = "";
    cols.forEach((c, i) => {
      const y = 860 - (i + 1) * 58, w = 400 + ((i * 37) % 60), x = W / 2 - w / 2 + ((i * 23) % 30) - 15;
      d += rect(x + 6, y + 6, w, 50, "#5B3B17", ' rx="6" opacity="0.35"');
      f += rect(x, y, w, 50, c, ' rx="6"') + rect(x + w - 30, y + 6, 22, 38, "#F3EAD6", ' rx="3" opacity="0.85"');
    });
    s += gD(d, "paperCut") + gD(f, "paperFlat");
  } else if (kind === "average") {
    s += gD(rect(40, H / 2 - 62, W - 80, 124, T.giay_lom, ' rx="14"'), "paperFlat");
    MONTH_SKY.forEach((k, i) => { s += skySquare(56 + i * 77, H / 2 - 34, 68, k); });
  } else s += climateGraph(150, 220, 724, 584, "paris");
  return card(W, H, s);
}

// Q4: bốn biểu đồ 4:5 cùng khung, cùng thang.
const q4 = (place) => card(P45.W, P45.H, climateGraph(50, 130, 720, 764, place));

// Q5: bốn lựa chọn 4:5 nền kem, cùng cỡ ô (s = 56).
function q5(kind) {
  const { W, H } = P45;
  const s0 = 56, g0 = 8, x0 = (W - 11 * (s0 + g0) + g0) / 2;
  let s = "";
  if (kind === "notenough") {
    s += skyGrid((W - 7 * 64 + 8) / 2, 110, 7, 1, s0, g0, () => "rain");
    s += skyGrid(x0, 260, 11, 10, s0, g0, () => "empty", { op: 0.55 });
  } else if (kind === "wet") s += skyGrid(x0, 190, 11, 11, s0, g0, () => "rain");
  else if (kind === "month") {
    const rand = rng(8);
    s += skyGrid(x0, 190, 11, 11, s0, g0, (c) => (c >= 4 && c <= 6 ? "rain" : rand() < 0.85 ? "sun" : "cloud"));
  } else s += skyGrid((W - 7 * 64 + 8) / 2, 420, 7, 2, s0, g0, () => "rain");
  return card(W, H, s);
}

// Câu hỏi mở (5:2): một ô tuyết đơn · lưới rất lớn ô li ti, phần lớn nắng.
function openQ() {
  const { W, H } = R52;
  let s = skySquare(110, (H - 190) / 2, 190, "snow");
  const rand = rng(31), n = 36, rows = 14, sz = 17, gp = 3, x0 = 400, y0 = (H - rows * (sz + gp)) / 2;
  s += gD(rect(x0 - 14, y0 - 14, n * (sz + gp) + 25, rows * (sz + gp) + 25, T.giay_lom, ' rx="12"'), "paperFlat");
  s += skyGrid(x0, y0, n, rows, sz, gp, () => (rand() < 0.78 ? "sun" : rand() < 0.6 ? "cloud" : "rain"), { flat: true, rr: 0.2 });
  return docLight(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.w2.w2_air`, () => w2("air")],
  [`${L}.w2.w2_trees`, () => w2("trees")],
  [`${L}.w2.w2_clouds`, () => w2("clouds")],
  [`${L}.w2.w2_sun`, () => w2("sun")],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_weather`, () => think("weather")],
  [`${L}.learn.read.read_think_climate`, () => think("climate")],
  [`${L}.arrange.arrange_shower`, () => arrange("shower")],
  [`${L}.arrange.arrange_today`, () => arrange("today")],
  [`${L}.arrange.arrange_week`, () => arrange("week")],
  [`${L}.arrange.arrange_season`, () => arrange("season")],
  [`${L}.arrange.arrange_climate`, () => arrange("climate")],
  [`${L}.q2.q2_average`, () => q2("average")],
  [`${L}.q2.q2_rainfall`, () => q2("rainfall")],
  [`${L}.q2.q2_storm`, () => q2("storm")],
  [`${L}.q2.q2_sunrise`, () => q2("sunrise")],
  [`${L}.q3.q3_measure`, () => q3("measure")],
  [`${L}.q3.q3_years`, () => q3("years")],
  [`${L}.q3.q3_average`, () => q3("average")],
  [`${L}.q3.q3_graph`, () => q3("graph")],
  [`${L}.q4.q4_singapore`, () => q4("singapore")],
  [`${L}.q4.q4_moscow`, () => q4("moscow")],
  [`${L}.q4.q4_rome`, () => q4("rome")],
  [`${L}.q4.q4_london`, () => q4("london")],
  [`${L}.q5.q5_notenough`, () => q5("notenough")],
  [`${L}.q5.q5_wet`, () => q5("wet")],
  [`${L}.q5.q5_month`, () => q5("month")],
  [`${L}.q5.q5_nextweek`, () => q5("nextweek")],
  [`${L}.open_response.open`, openQ],
], "sk105-1");
