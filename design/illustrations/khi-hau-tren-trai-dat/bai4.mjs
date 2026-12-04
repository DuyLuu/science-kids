// SK-105 (designer 1, 03/12, lượt 7): hình giấy cắt bài 4 "Gió mùa"
// (content/scientist/khi-hau-tren-trai-dat/04-gio-mua.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai4.mjs [--repo] [lọc]
import {
  R32, R52, R85, SQ, P45, B65, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, sunSky, dayCloud,
  climateGraph, skySquare, windRibbon, warmRise, taperPath, landSea, grassTuft, rainStreaks, snowFlakes, flake, cup, glow, timer,
  SKY, ICE, SEA, LAND, WIND, run,
} from "./kit14.mjs";

const L = "gio-mua";
const SEA_WARM = "#5F9AA8"; // biển mùa đông ấm hơn đất: xanh ngả lục nhạt

// ---------------------------------------------------------------------------
// w2: bốn lựa chọn 4:5, cùng nền trời và dải đất ở đáy.
function w2(kind) {
  const { W, H } = P45;
  const gy = H * 0.84;
  let s = rect(-4, -4, W + 8, H + 8, kind === "hotter" ? "#C9D9E0" : SKY.day);
  s += gD(pD(tornBand(-10, W + 10, gy, H + 10, 8, 4, 70), "#6E9A4C")) + gD(pD(tornBand(-10, W + 10, gy + 14, H + 10, 6, 6, 60), "#86A65C"), "paperFlat");
  if (kind === "cloud") {
    for (const x of [220, 410, 600]) s += warmRise(x, gy - 10, 330, { w1: 30, bend: 30, color: "#F6F1E6", op: 0.7 });
    s += dayCloud(W / 2, 230, 520, 4, { col: "#EFF1EE", shade: "#BFC8CC" });
  } else if (kind === "wind") {
    for (const [y, b] of [[220, 26], [400, -20], [580, 24]]) s += windRibbon([760, y], [80, y + 10], { w1: 40, bend: b, ghosts: 2, lag: 56 });
  } else if (kind === "hotter") {
    s += gD(cD(W / 2, 330, 260, "#F2B489", ' opacity="0.45"') + cD(W / 2, 330, 190, "#EE9466", ' opacity="0.5"') + cD(W / 2, 330, 120, "#E5703F", ' opacity="0.55"'), "paperCut");
    for (const x of [230, 330, 430, 530, 630]) s += gD(pD(taperPath([x, 720], [x + 6, 560], 10, 10, (x % 200) - 50, 14).d, "#E27F3E", ' opacity="0.7"'), "paperFlat");
  }
  return docLight(W, H, s, { seed: 5 });
}

// Đoạn 3 (3:2): mùa hè · đoạn 5 (3:2): mùa đông. Cùng sơ đồ.
const SUMMER = { land: "warm", sun: "high", winds: "in", wet: true, warm: 3 };
const WINTER = { land: "cool", sun: "low", winds: "out", dryGrass: true, sea: SEA_WARM, sky: "#B7D3E2" };
const readP3 = () => docLight(R32.W, R32.H, landSea(0, 0, R32.W, R32.H, SUMMER), { seed: 3 });
const readP5 = () => docLight(R32.W, R32.H, landSea(0, 0, R32.W, R32.H, WINTER), { seed: 3 });

// Dừng lại nghĩ (khung tròn): cùng sơ đồ đất–biển, không Mặt Trời; gió vào / ra / không gió.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => landSea(cx - r * 1.15, cy - r, r * 2.3, r * 2, { land: "neutral", winds: kind === "still" ? null : kind, windN: 2, windW: 1.25 }));
}

// Nền bảng cycle (5:6): đất nhạt nửa trái đáy, biển nhạt nửa phải, trời kem rất nhạt.
function background() {
  const { W, H } = B65;
  let s = rect(0, 0, W, H, "#F1EAD9");
  const gy = H * 0.8;
  s += gD(rect(W * 0.48, gy + 6, W * 0.6, H, "#BBD3DE"), "paperFlat");
  s += gD(pD(`M-10 ${H + 10} L-10 ${gy - 30} Q${W * 0.18} ${gy - 70} ${W * 0.34} ${gy - 20} L${W * 0.5} ${gy + 4} Q${W * 0.54} ${gy + 10} ${W * 0.56} ${H + 10} Z`, "#E3D3B0"), "paperFlat");
  return docLight(W, H, s, { seed: 4, bg: "#F1EAD9" });
}

// ---------------------------------------------------------------------------
// Thẻ vuông: sơ đồ đất–biển thu nhỏ trong khung giấy lõm, cùng đường bờ.
function mini(o, extra = "") {
  const { W, H } = SQ;
  const fx = 70, fy = 120, fw = W - 140, fh = H - 240;
  return card(W, H, gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="16"'), "paperLift") + landSea(fx, fy, fw, fh, { windW: 1.3, ...o }) + extra);
}
const ARR = {
  hot_land: { land: "warm", sun: "high", warm: 3 },
  sea_wind: { land: "warm", winds: "in", wet: true },
  rain: { land: "green", clouds: "big", fields: true, sky: "#AEBFC8" },
  cool_land: { land: "cool", sun: "low", sea: SEA_WARM, sky: "#B7D3E2" },
  dry_wind: { land: "dry", winds: "out", dryGrass: true },
};
const arrange = (k) => mini(ARR[k]);

// Q3 (thẻ vuông, cùng sơ đồ thu nhỏ): hàng ô nắng trên đất vàng khô · lòng sông cạn nứt nẻ.
function q3(kind) {
  if (kind === "no_rain") {
    const xs = [150, 260, 370, 480, 590, 700];
    return mini({ land: "dry", dryGrass: true }, xs.map((x) => skySquare(x + 20, 200, 92, "sun")).join(""));
  }
  // lòng sông cạn: dải nâu nứt nẻ cắt qua đất vàng khô, một vệt nước mảnh
  const fx = 70, fy = 120, fw = SQ.W - 140, fh = SQ.H - 240;
  const gy = fy + fh * 0.66;
  const bed = `M${fx - 4} ${gy + 40} Q${fx + fw * 0.2} ${gy + 20} ${fx + fw * 0.42} ${gy + 30} L${fx + fw * 0.5} ${gy + 10} L${fx + fw * 0.52} ${fy + fh + 4} L${fx + fw * 0.3} ${fy + fh + 4} Q${fx + fw * 0.2} ${gy + 120} ${fx - 4} ${gy + 110} Z`;
  let cr = "";
  const rand = rng(5);
  for (let i = 0; i < 9; i++) {
    const x = fx + 10 + rand() * fw * 0.4, y = gy + 40 + rand() * 120;
    cr += pD(taperPath([x, y], [x + 30 + rand() * 30, y + (rand() - 0.5) * 30], 3, 6, 6, 6).d, "#6E5236");
  }
  const extra = gD(pD(bed, "#A98A62"), "paperFlat") + gD(cr, "paperCut") + gD(pD(taperPath([fx - 4, gy + 70], [fx + fw * 0.46, gy + 60], 6, 10, 10, 14).d, "#7FA9C4"), "paperCut");
  return mini({ land: "dry" }, extra);
}

// Q4: bốn thẻ từ 1:1, nền trời xanh nhạt, cùng dải gió.
function q4(kind) {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, "#CFE1EA");
  if (kind === "reverses") {
    s += windRibbon([150, 360], [860, 340], { w1: 60, bend: 24, ghosts: 2, lag: 70 });
    s += windRibbon([870, 660], [160, 680], { w1: 60, bend: -24, ghosts: 2, lag: 70 });
  } else if (kind === "stops") {
    s += gD(pD(taperPath([150, 520], [860, 512], 10, 60, 0, 20).d, WIND.face), "paperFlat");
  } else if (kind === "freezes") {
    s += gD(pD(taperPath([150, 520], [860, 512], 10, 60, 20, 20).d, "#DCEBF2"), "paperFlat");
    s += gD(pD(taperPath([170, 506], [840, 494], 6, 30, 20, 20).d, "#FFFFFF", ' opacity="0.8"'), "paperCut");
    s += snowFlakes(140, 260, 880, 780, 9, { r: 20, seed: 6 });
  } else {
    // dải gió cuộn xoắn ốc: các đoạn thuôn nối nhau theo xoắn ốc, dày dần ra ngoài
    const cx = W / 2, cy = H / 2;
    let d = "";
    const pts = [];
    for (let i = 0; i <= 90; i++) { const a = i * 0.13, r = 30 + i * 3.6; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), 6 + i * 0.5]); }
    const Lf = [], Rt = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x, y, w] = pts[i], [x2, y2] = pts[i + 1], L2 = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L2, ny = (x2 - x) / L2;
      Lf.push([x + nx * w / 2, y + ny * w / 2]); Rt.push([x - nx * w / 2, y - ny * w / 2]);
    }
    d = poly([...Lf, ...Rt.reverse()]);
    s += gD(pD(d, WIND.face), "paperFlat");
  }
  return docLight(W, H, s, { seed: 6 });
}

// Q5: bốn lựa chọn 4:5, cùng sơ đồ đất–biển thu nhỏ.
function q5(kind) {
  const { W, H } = P45;
  const o = {
    weaker: { land: "neutral", sea: "#A9AFA6", winds: "in", windN: 1, windW: 0.45, windOp: 0.55, clouds: "small", ghosts: 1 },
    stronger: { land: "warm", winds: "in", windN: 3, windW: 1.9, wet: true, clouds: "big" },
    same: { land: "warm", winds: "in", wet: true, clouds: "mid", windW: 1.2 },
    land_wind: { land: "warm", sun: "high", winds: "out", windW: 1.2 },
  }[kind];
  const fx = 40, fy = 140, fw = W - 80, fh = H - 280;
  return card(W, H, gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="16"'), "paperLift") + landSea(fx, fy, fw, fh, { coast: 0.48, ...o }));
}

// ---------------------------------------------------------------------------
// Thí nghiệm: hai cốc nhựa (đất trái, nước phải).
function table(W, H, ty, { col = "#C99A68", deep = "#A97B4E", wall = "#EFE5D0" } = {}) {
  return rect(-4, -4, W + 8, ty + 4, wall) + gD(rect(-10, ty, W + 20, H - ty + 10, deep), "paperFlat") + gD(rect(-10, ty + 8, W + 20, H - ty + 10, col), "paperFlat");
}
function predict(kind) {
  const { W, H } = R32;
  const ty = 470, ch = 250, xs = [W * 0.34, W * 0.66];
  let s = table(W, H, ty);
  const k = { soil: [1, 0], water: [0, 1], same: [0.55, 0.55] }[kind];
  xs.forEach((x, i) => { if (k[i]) s += glow(x, ty - ch * 0.5, 190, k[i], { waves: k[i] > 0.6 ? 3 : 2 }); });
  s += cup(xs[0], ty + 20, ch, "soil") + cup(xs[1], ty + 20, ch, "water");
  return docLight(W, H, s, { seed: 4 });
}
function step(n) {
  const { W, H } = R85;
  const ty = 430, ch = 230;
  let xs = [W * 0.38, W * 0.62];
  let s = "";
  if (n === 1) s += table(W, H, ty);
  else if (n === 2) {
    // bậu cửa sổ có nắng: tường kem, khung cửa sổ trời xanh, vệt nắng vàng phủ hai cốc
    s += table(W, H, ty, { col: "#D9C6A2", deep: "#B9A57F" });
    s += gD(rect(150, 40, 724, 330, "#9C8F7A", ' rx="8"')) + gD(rect(170, 58, 684, 294, SKY.day), "paperFlat") + gD(rect(505, 58, 14, 294, "#9C8F7A"), "paperFlat");
    s += gD(pD(poly([[260, 60], [760, 60], [860, H], [160, H]]), "#F7E3A0", ' opacity="0.45"'), "paperCut");
    s += timer(W * 0.84, ty + 30, 44);
  } else if (n === 3) {
    xs = [W * 0.36, W * 0.66];
    s += table(W, H, 520);
  } else if (n === 4) {
    // bóng râm dưới mái hiên: mái chàm dịu phủ trên, ánh sáng dịu
    s += table(W, H, ty, { col: "#B8A587", deep: "#9C8B6E", wall: "#DCD5C6" });
    s += gD(pD(`M-10 0 L${W + 10} 0 L${W + 10} 120 L-10 160 Z`, "#4F6283")) + gD(rect(-10, 150, W + 20, 26, "#3C4D6B", ' transform="rotate(-2.2 512 160)"'), "paperFlat");
    s += timer(W * 0.84, ty + 30, 44);
  } else {
    s += table(W, H, ty, { col: "#B8A587", deep: "#9C8B6E", wall: "#DCD5C6" });
    s += gD(pD(`M-10 0 L${W + 10} 0 L${W + 10} 120 L-10 160 Z`, "#4F6283")) + gD(rect(-10, 150, W + 20, 26, "#3C4D6B", ' transform="rotate(-2.2 512 160)"'), "paperFlat");
  }
  const tyc = n === 3 ? 540 : ty + 20, chc = n === 3 ? 330 : ch;
  s += cup(xs[0], tyc, chc, "soil") + cup(xs[1], tyc, chc, "water");
  if (n === 5) {
    let f = "";
    for (const [dx, dy, r] of [[-150, -240, 22], [130, -200, 18], [-120, -60, 16], [150, -320, 14], [-40, -330, 18]]) f += flake(xs[0] + dx, ty + dy, r, "#FFFFFF");
    s += gD(f, "paperFlat");
  }
  if (n === 3) {
    // ngón tay trẻ chạm nhẹ mặt đất cốc trái (từ trên xuống), tô đặc màu da, móng hồng nhạt
    const x = xs[0] + 6, y = 540 - 330 * 0.7 - 6;
    s += gD(pD(`M${x - 34} -10 L${x - 30} ${y - 40} Q${x - 30} ${y + 6} ${x} ${y + 6} Q${x + 30} ${y + 6} ${x + 30} ${y - 40} L${x + 36} -10 Z`, "#E9B993"));
    s += gD(pD(`M${x - 18} ${y - 30} Q${x - 18} ${y - 2} ${x} ${y - 2} Q${x + 18} ${y - 2} ${x + 18} ${y - 30} Q${x} ${y - 40} ${x - 18} ${y - 30} Z`, "#F6D7C6", ' transform="translate(0 -6)"'), "paperFlat");
  }
  return docLight(W, H, s, { seed: 5 + n });
}

// Câu hỏi mở (5:2): hai nửa cùng sơ đồ: mùa hè (đất cam, gió ẩm vào, mây mưa) · mùa đông (đất xanh lơ, gió khô ra).
function openQ() {
  const { W, H } = R52;
  const hw = (W - 60) / 2;
  let s = gD(rect(14, 14, W - 28, H - 28, T.giay_lom, ' rx="14"'), "paperLift");
  s += landSea(24, 24, hw, H - 48, { land: "warm", winds: "in", wet: true, clouds: "rain", windW: 1.3 });
  s += landSea(36 + hw, 24, hw, H - 48, { land: "cool", winds: "out", sea: SEA_WARM, sky: "#B7D3E2", windW: 1.3 });
  return docLight(W, H, s, { seed: 9 });
}

// Q2: biểu đồ Mum-bai, cùng khung 4:5 và cùng thang với q4 bài 1.
const q2 = () => card(P45.W, P45.H, climateGraph(50, 130, 720, 764, "mumbai"));

// ---------------------------------------------------------------------------
await run([
  ...["cloud", "wind", "hotter", "gone"].map((k) => [`${L}.w2.w2_${k}`, () => w2(k)]),
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p5`, readP5],
  ...["in", "out", "still"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...Object.keys(ARR).map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, background],
  ...["soil", "water", "same"].map((k) => [`${L}.experiment.exp.exp_pred_${k}`, () => predict(k)]),
  ...[1, 2, 3, 4, 5].map((n) => [`${L}.experiment.exp.exp_s${n}`, () => step(n)]),
  [`${L}.q2.q2_mumbai`, q2],
  ...["no_rain", "dry_river"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["reverses", "stops", "freezes", "spins"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  ...["weaker", "stronger", "same", "land_wind"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openQ],
], "sk105-4");
