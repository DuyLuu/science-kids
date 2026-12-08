// SK-105 (designer 2, 04/12, lượt 7): hình giấy cắt bài 6 "Dòng hải lưu"
// (content/scientist/khi-hau-tren-trai-dat/06-dong-hai-luu.md, brief "[hình vẽ]"; read_p2 vẽ thay ảnh, xem ticket).
// Đại dương là mặt cắt tượng trưng, không bờ biển thật, không bản đồ.
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai6.mjs [--repo] [lọc]
import {
  R32, R85, SQ, P45, Q43, B65, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, mix, blob, tornBand, sunSky, dayCloud,
  windRibbon, taperPath, iceberg, jungle, palm, rainStreaks, SKY, ICE, SEA, run,
} from "./kit14.mjs";
import {
  deepLoop, polarSection, blueCup, table57, CUBE, coast, seaBands, fish, seaBean, moonDisc, wave, clipBox, WARM_CUR, COLD_CUR, OCEAN, SAND,
} from "./kit57.mjs";

const L = "dong-hai-luu";

// w2 (4:3): bờ biển nhiệt đới, rừng xanh, Mặt Trời cao.
function w2() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, SKY.day) + sunSky(W * 0.62, 110, 62, { rays: 12 });
  s += seaBands(0, 470, W, H - 470, { cols: ["#7CC7C4", "#4FAAB0", "#3B8E9C"], ripples: 6 });
  s += gD(pD(`M-10 ${H + 10} L-10 420 Q260 400 420 470 Q520 520 600 ${H + 10} Z`, "#E9D3A2")) + gD(pD(`M-10 ${H + 10} L-10 440 Q200 430 330 490 Q420 560 470 ${H + 10} Z`, "#DCC28C"), "paperFlat");
  s += jungle(-60, 400, 470, 300, 7);
  for (const [x, h] of [[360, 250], [450, 210]]) s += palm(x, 520, h, { lean: 0.2 });
  return docLight(W, H, s, { seed: 3 });
}

// Đoạn 2 (3:2, vẽ thay ảnh): hạt đậu biển nâu bóng trên cát ướt, vài mảnh rong, mép sóng.
function readP2() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, "#CDB28A");
  // mép sóng trên cùng: nước trong + bọt
  s += gD(pD(`M-10 -10 L${W + 10} -10 L${W + 10} 120 Q800 170 600 130 Q380 90 200 150 Q80 190 -10 150 Z`, "#9CC4CF", ' opacity="0.9"'), "paperFlat");
  s += gD(pD(`M-10 150 Q80 190 200 150 Q380 90 600 130 Q800 170 ${W + 10} 120 L${W + 10} 140 Q800 190 600 152 Q380 112 200 172 Q80 212 -10 172 Z`, "#F6F3EA"), "paperFlat");
  // cát ướt sẫm, vệt sáng phản chiếu
  s += gD(pD(tornBand(-10, W + 10, 200, H + 10, 10, 4, 120), "#BE9F75"), "paperFlat");
  const rand = rng(8);
  let st = "";
  for (let i = 0; i < 14; i++) st += ell(rand() * W, 230 + rand() * 420, 30 + rand() * 60, 4 + rand() * 4, "#D9C29C", ' opacity="0.7"');
  s += gD(st, "paperCut");
  // rong
  for (const [x, y, a] of [[220, 520, -20], [790, 300, 30], [860, 560, -40]]) s += gD(pD(taperPath([x, y], [x + 120 * Math.cos((a * Math.PI) / 180), y + 120 * Math.sin((a * Math.PI) / 180)], 14, 4, 26, 12).d, "#5E6B3A") + pD(taperPath([x + 10, y + 6], [x + 90, y + 50], 10, 3, -20, 10).d, "#7A8648"), "paperFlat");
  s += seaBean(W * 0.5, H * 0.56, 150);
  return docLight(W, H, s, { seed: 6 });
}

// Đoạn 5 (3:2): vòng hải lưu sâu đầy đủ.
const readP5 = () => docLight(R32.W, R32.H, deepLoop(0, 0, R32.W, R32.H), { seed: 5 });

// Dừng lại nghĩ (khung tròn): chìm / nổi thành lớp / đóng băng tới đáy.
const think = (kind) => roundWin(R32.W, R32.H, (cx, cy, r) => polarSection(cx, cy, r, kind));

// Thẻ Chơi (vuông): cùng mặt cắt, phóng vào một góc (box lớn hơn khung, cắt theo thẻ).
function arrange(kind) {
  const { W, H } = SQ, fx = 60, fy = 60, fw = W - 120, fh = H - 120;
  const big = {
    sink: [fx - 40, fy - fh * 0.15, fw * 2.4, fh * 1.25, { show: ["sink"], sun: false }],
    warm: [fx - fw * 1.7, fy - 10, fw * 2.8, fh * 1.6, { show: ["warm"], ice: false }],
    floor: [fx - fw * 0.45, fy - fh * 0.8, fw * 1.75, fh * 1.8, { show: ["floor"], ice: false, sun: false }],
    cool: [fx - 40, fy - 20, fw * 2.4, fh * 1.7, { show: ["warm"], coolFade: true, floes: 3, sun: false }],
    rise: [fx - fw * 1.42, fy - fh * 0.3, fw * 2.4, fh * 1.25, { show: ["rise"], ice: false, sun: false }],
  }[kind];
  let inner = deepLoop(...big);
  return card(W, H, gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="16"'), "paperLift") + clipBox(fx, fy, fw, fh, inner));
}
// Nền bảng cycle (5:6): mặt cắt không dòng chảy, nhạt.
function background() {
  const { W, H } = B65;
  let s = `<g opacity="0.55">${deepLoop(0, 0, W, H, { show: [] })}</g>`;
  return docLight(W, H, s, { seed: 4, bg: "#F1EAD9" });
}

// Thí nghiệm "Viên đá xanh".
function predict(kind) {
  const { W, H } = R32, ty = 520;
  return docLight(W, H, table57(W, H, ty) + blueCup(W / 2, ty + 24, 400, kind), { seed: 4 });
}
function step(n) {
  const { W, H } = R85;
  if (n === 1) {
    // nhìn từ trên xuống: khay đá trắng có ô nước xanh, lọ phẩm màu nhỏ không nhãn
    let s = rect(-4, -4, W + 8, H + 8, "#D9BC8E");
    s += gD(rect(0, 120, W, 8, "#CDAE7E", ' opacity="0.6"') + rect(0, 380, W, 8, "#CDAE7E", ' opacity="0.6"'), "paperCut");
    s += gD(rect(170, 150, 560, 340, "#E9ECEA", ' rx="26"'), "paperLift") + gD(rect(186, 166, 528, 308, "#F7F8F5", ' rx="20"'), "paperFlat");
    let cells = "";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) cells += rect(206 + c * 84, 186 + r * 140, 72, 128, c === 5 && r === 1 ? "#DCE6EA" : "#4C8CC8", ' rx="10"');
    s += gD(cells, "paperCut");
    let hl = "";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) if (!(c === 5 && r === 1)) hl += rect(214 + c * 84, 196 + r * 140, 20, 40, "#8FBDE6", ' rx="6" opacity="0.8"');
    s += gD(hl, "paperCut");
    s += gD(cD(840, 330, 70, "#BFD7EA")) + gD(cD(840, 330, 52, "#2E6FB0"), "paperFlat") + gD(cD(840, 330, 30, "#1E1B18", ' opacity="0.25"') + cD(820, 305, 12, "#FFFFFF", ' opacity="0.6"'), "paperCut");
    return docLight(W, H, s, { seed: 6 });
  }
  const ty = 470;
  return docLight(W, H, table57(W, H, ty) + blueCup(W / 2, ty + 24, 380, n === 2 ? "empty" : "cube"), { seed: 6 + n });
}

// Q1 lựa chọn (4:5, khung tròn trời xanh nhạt trên mặt biển).
function q1(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r, sy = y + h * (kind === "fish" ? 0.28 : 0.58);
    let s = rect(x - 4, y - 4, w + 8, h + 8, kind === "moon" ? "#1F2C45" : "#BFD8E4");
    if (kind === "moon") {
      const rand = rng(2);
      let st = "";
      for (let i = 0; i < 18; i++) st += cD(x + rand() * w, y + rand() * h * 0.5, 2 + rand() * 2, "#F6F1E6", ' opacity="0.7"');
      s += gD(st, "paperCut") + moonDisc(cx + r * 0.2, y + h * 0.3, r * 0.2);
    }
    const cols = kind === "moon" ? ["#2C4766", "#24395A", "#1C2F4A"] : kind === "fish" ? OCEAN.slice(0, 4) : ["#6FA6C6", "#538CB2", "#3F7399"];
    s += seaBands(x, sy, w, y + h - sy, { cols, ripples: kind === "fish" ? 0 : 6 });
    if (kind === "moon") s += gD(rect(cx + r * 0.1, sy + 30, r * 0.2, 6, "#F6F2E6", ' opacity="0.5" rx="3"') + rect(cx + r * 0.05, sy + 70, r * 0.3, 6, "#F6F2E6", ' opacity="0.4" rx="3"'), "paperCut");
    if (kind === "wind") for (const [v, b] of [[0.3, 10], [0.42, -8], [0.7, 6]]) s += windRibbon([x + w * 0.95, y + h * v], [x + w * 0.1, y + h * v], { w0: 3, w1: h * 0.035, bend: b, ghosts: 2, lag: 40 });
    if (kind === "fish") for (const [u, v, k] of [[0.3, 0.5, 1], [0.45, 0.45, 0.9], [0.55, 0.56, 1], [0.38, 0.62, 0.85], [0.66, 0.48, 0.8], [0.7, 0.64, 0.9], [0.5, 0.7, 0.8]]) s += fish(x + w * u, y + h * v, h * 0.1 * k);
    if (kind === "river") {
      s += gD(pD(`M${x - 6} ${sy - 4} L${x - 6} ${y + h * 0.36} Q${x + w * 0.3} ${y + h * 0.34} ${x + w * 0.5} ${sy - 4} Z`, "#7FA55A"), "paperFlat");
      s += gD(pD(`M${x - 6} ${y + h * 0.42} Q${x + w * 0.2} ${y + h * 0.44} ${x + w * 0.32} ${sy - 2} L${x + w * 0.5} ${sy + h * 0.1} Q${x + w * 0.6} ${sy + h * 0.16} ${x + w * 0.42} ${sy + h * 0.14} Q${x + w * 0.22} ${sy + 2} ${x - 6} ${y + h * 0.5} Z`, "#B79A6E"), "paperFlat");
    }
    return s;
  });
}

// Q2 thẻ từ (vuông): dòng ấm, sóng, dòng lạnh (SK-138: dòng lạnh thay thuỷ triều).
function bank(kind) {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, SKY.day);
  if (kind === "warm_current") {
    s += sunSky(W / 2, 200, 90, { rays: 12 }) + seaBands(0, 460, W, H - 460, { cols: ["#6FA6C6", "#538CB2", "#3F7399"] });
    for (let i = 0; i < 4; i++) s += gD(pD(taperPath([W - 40 - i * 240, 540], [W - 250 - i * 240, 540], 50, 60, 0, 10).d, WARM_CUR, ` opacity="${r2(0.45 + i * 0.17)}"`), "paperFlat");
  } else if (kind === "wave") {
    s += seaBands(0, 600, W, H - 600, { cols: ["#6FA6C6", "#538CB2", "#3F7399"] }) + wave(560, 760, 380);
  } else {
    // SK-138 (08/12): dòng lạnh = dải nước xanh sẫm chảy ngang sát mặt biển, bờ sa mạc nâu ở xa (thay thẻ thuỷ triều)
    s += seaBands(0, 460, W, H - 460, { cols: ["#6FA6C6", "#538CB2", "#3F7399"] });
    s += gD(pD(tornBand(-10, W + 10, 420, 470, 3, 4, 90), SAND.deep)) + gD(pD(tornBand(-10, W + 10, 426, 470, 3, 5, 90), SAND.face), "paperFlat");
    s += gD(pD("M560 428 Q700 372 820 426 Z", SAND.light), "paperFlat");
    for (let i = 0; i < 4; i++) s += gD(pD(taperPath([W - 40 - i * 240, 590], [W - 250 - i * 240, 590], 54, 62, 0, 10).d, COLD_CUR, ` opacity="${r2(0.5 + i * 0.17)}"`), "paperFlat");
  }
  return docLight(W, H, s, { seed: 5 });
}

// Q3 (4:3): biển gần cực, vài tảng băng trôi, trời xám nhạt.
function q3() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, "#C9D2D6");
  s += seaBands(0, 380, W, H - 380, { cols: ["#3F6580", "#33566F", "#284860"], ripples: 4 });
  for (const [x, w, h, sd] of [[220, 200, 110, 3], [560, 120, 60, 5], [820, 240, 130, 7], [420, 70, 34, 9]]) s += iceberg(x, 420 + (sd % 3) * 40, w, h, { seed: sd });
  return docLight(W, H, s, { seed: 3 });
}

// Q4 lựa chọn (4:5, khung tròn nền kem).
function q4(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r, sy = y + h * 0.5;
    if (kind === "heat") return coast(x, y, w, h, { sea: "open" }) + gD(pD(taperPath([x + w * 0.98, y + h * 0.7], [x + w * 0.55, y + h * 0.63], h * 0.04, h * 0.06, -h * 0.02, 14).d, WARM_CUR), "paperFlat");
    if (kind === "cold") {
      let s = rect(x - 4, y - 4, w + 8, h + 8, SKY.day) + sunSky(x + w * 0.66, y + h * 0.2, h * 0.08, { rays: 12 });
      s += seaBands(x, sy, w, h, { cols: ["#6FA6C6", "#538CB2", "#3F7399"] });
      s += gD(pD(taperPath([x + w * 1.02, sy + h * 0.1], [x + w * 0.4, sy + h * 0.09], h * 0.05, h * 0.06, -h * 0.01, 14).d, COLD_CUR), "paperE");
      const land = `M${x - 6} ${y + h + 6} L${x - 6} ${sy - h * 0.1} Q${x + w * 0.2} ${sy - h * 0.14} ${x + w * 0.34} ${sy - h * 0.02} Q${x + w * 0.4} ${sy + h * 0.06} ${x + w * 0.38} ${y + h + 6} Z`;
      s += gD(pD(land, SAND.deep, ' transform="translate(5 6)"')) + gD(pD(land, SAND.face), "paperFlat");
      s += gD(pD(`M${x + w * 0.05} ${sy - h * 0.1} Q${x + w * 0.15} ${sy - h * 0.2} ${x + w * 0.27} ${sy - h * 0.1} Z`, "#D0AE72"), "paperFlat");
      return s;
    }
    let s = rect(x - 4, y - 4, w + 8, h + 8, kind === "storms" ? "#6E7A82" : "#BFD8E4");
    if (kind === "storms") {
      s += dayCloud(x + w * 0.3, y + h * 0.18, w * 0.6, 3, { col: "#4E5A63", shade: "#3A444C" }) + dayCloud(x + w * 0.75, y + h * 0.24, w * 0.5, 6, { col: "#5A666F", shade: "#444F57" });
      s += seaBands(x, sy, w, h, { cols: ["#3E5F74", "#344F62", "#2A4152"], ripples: 0 });
      s += wave(x + w * 0.3, sy + h * 0.16, h * 0.22, { col: "#3E6680", deep: "#2C4C60", light: "#6A8FA6" }) + wave(x + w * 0.8, sy + h * 0.22, h * 0.18, { col: "#3E6680", deep: "#2C4C60", light: "#6A8FA6" });
      s += rainStreaks(x, y + h * 0.3, x + w, sy, 20, { col: "#C9D3D8", w: 4, len: 40, slant: 14 });
      return s;
    }
    s += seaBands(x, sy, w, h, { cols: kind === "still" ? ["#8DBBD3", "#86B5CE", "#7FAFC9"] : ["#6FA6C6", "#538CB2", "#3F7399"], ripples: kind === "still" ? 0 : 7 });
    if (kind === "still") s += gD(rect(x - 4, sy + h * 0.06, w + 8, h * 0.08, "#BFD8E4", ' opacity="0.5"'), "paperCut");
    if (kind === "seeds") for (const [u, v, k] of [[0.3, 0.6, 1], [0.58, 0.68, 0.85], [0.72, 0.56, 0.75]]) s += seaBean(x + w * u, y + h * v, h * 0.06 * k, { rot: (u * 100) % 40 - 20 });
    return s;
  });
}

// Q5: câu hỏi (4:3, bị ẩn khi lựa chọn có hình): hai bờ giống hệt, dải giấy trắng ngăn giữa; bốn lựa chọn 4:5.
function q5() {
  const { W, H } = Q43, hw = (W - 24) / 2;
  return docLight(W, H, coast(0, 0, hw, H, { sea: "open", seed: 3 }) + gD(rect(hw, -4, 24, H + 8, "#FBF6EA"), "paperLift") + coast(hw + 24, 0, hw, H, { sea: "open", seed: 3 }), { seed: 5 });
}
function q5opt(kind) {
  const { W, H } = P45;
  if (kind === "same") {
    const hh = (H - 20) / 2;
    return docLight(W, H, coast(0, 0, W, hh, { sea: "some", seed: 4 }) + gD(rect(-4, hh, W + 8, 20, "#FBF6EA"), "paperLift") + coast(0, hh + 20, W, hh, { sea: "some", seed: 4 }), { seed: 5 });
  }
  const o = { milder: { sea: "open", warm: true }, colder: { sea: "ice" }, tropical: { sea: "open", tropical: true } }[kind];
  return docLight(W, H, coast(0, 0, W, H, o), { seed: 5 });
}

await run([
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p5`, readP5],
  ...["sink", "float", "freeze"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["sink", "warm", "floor", "cool", "rise"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, background],
  ...["sink", "top", "mix"].map((k) => [`${L}.experiment.exp.exp_pred_${k}`, () => predict(k)]),
  ...[1, 2, 3].map((n) => [`${L}.experiment.exp.exp_s${n}`, () => step(n)]),
  ...["wind", "moon", "fish", "river"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["warm_current", "wave", "cold_current"].map((k) => [`${L}.q2.q2_${k}`, () => bank(k)]),
  [`${L}.q3`, q3],
  ...["heat", "cold", "seeds", "still", "storms"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["milder", "colder", "same", "tropical"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk105-6");
