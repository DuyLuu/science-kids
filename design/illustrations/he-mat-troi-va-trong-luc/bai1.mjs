// SK-102 (designer 02/12, lượt 6): 29 hình giấy cắt bài 1 "Làm sao người xưa biết Trái Đất tròn?"
// (content/scientist/he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai1.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob, tornBand,
  starField, sunDisc, earth, moon, sunSky, ship, flatSea, dayCloud, fullMoon, eclipsedMoon, nightHills, brightStar, uid, run,
} from "./kit13.mjs";

const L = "lam-sao-biet-trai-dat-tron";
const nightDoc = (W, H, s, seed = 4) => doc(W, H, s, { seed, bg: K.nightSky });

// ---------------------------------------------------------------------------
// Biển nhìn ngang tới chân trời thẳng, trời xanh nhạt; tàu buồm chìm dần sau chân trời (sink = phần s).
function seaScene(W, H, { horizon, shipX = W / 2, s = 150, sink = null, seed = 3, shipOpts = {}, cloud = true } = {}) {
  let b = rect(0, 0, W, H, K.sky) + gD(rect(-10, horizon - H * 0.16, W + 20, H * 0.2, K.skyPale), "paperCut");
  if (cloud) b += dayCloud(W * 0.24, horizon * 0.3, W * 0.3, seed + 4);
  if (sink !== null) b += ship(shipX, horizon + sink * s, s, shipOpts);
  b += flatSea(W, H, horizon, seed);
  return b;
}
const SINK = { whole: 0, low: 0.44, sails: 1.28, mast: 1.585 };
const card = (k) => () => docLight(SQ.W, SQ.H, seaScene(SQ.W, SQ.H, { horizon: 600, s: 150, sink: k === "gone" ? null : SINK[k] }));

// ---------------------------------------------------------------------------
// Đoạn 2: mặt biển là vòng cung phồng (phóng đại), chấm đỏ son "chỗ em đứng" trên mỏm đá bên trái, dải tầm nhìn kem
// lướt qua đỉnh vòng cung; tàu bên phải: thân dưới dải tầm nhìn (mờ: khuất), buồm nhô lên trên dải.
function bulgeSea(W, H, O, R, seed = 4) {
  let s = gD(cD(O[0], O[1], R, K.seaFar), "paperFlat");
  s += gD(cD(O[0], O[1] + 26, R - 4, K.sea), "paperFlat");
  const rand = rng(seed);
  let w = "";
  for (let i = 0; i < 12; i++) {
    const x = rand() * W;
    const ys = O[1] - Math.sqrt(R * R - (x - O[0]) ** 2);
    const y = ys + 34 + rand() * (H - ys - 40);
    const len = 50 + rand() * 90;
    w += P(`M${r2(x - len / 2)} ${r2(y)} Q${r2(x)} ${r2(y - 6)} ${r2(x + len / 2)} ${r2(y)} Q${r2(x)} ${r2(y + 3)} ${r2(x - len / 2)} ${r2(y)} Z`, K.seaLight, ' opacity="0.75"');
  }
  return s + gD(w, "paperCut");
}
function rock(x, baseY, w, h) {
  const back = blob([[x - w / 2, baseY + 10], [x - w * 0.42, baseY - h * 0.6], [x - w * 0.1, baseY - h], [x + w * 0.3, baseY - h * 0.85], [x + w / 2, baseY - h * 0.2], [x + w * 0.4, baseY + 12]]);
  const top = blob([[x - w * 0.36, baseY - h * 0.62], [x - w * 0.08, baseY - h * 0.95], [x + w * 0.26, baseY - h * 0.82], [x + w * 0.12, baseY - h * 0.55], [x - w * 0.2, baseY - h * 0.5]]);
  return gD(pD(back, "#8A7F73")) + gD(pD(top, "#A49A8D"), "paperFlat");
}
function readP2() {
  const { W, H } = R32;
  const O = [500, 1420], R = 1000; // đỉnh vòng cung y = 420 ở x = 500
  const surf = (x) => O[1] - Math.sqrt(R * R - (x - O[0]) ** 2);
  const Pdot = [150, surf(150) - 46];
  // tiếp tuyến từ chấm tới vòng tròn (điểm tiếp xúc phía trên)
  const dx = Pdot[0] - O[0], dy = Pdot[1] - O[1], d = Math.hypot(dx, dy);
  const base = Math.atan2(dy, dx), off = Math.acos(R / d);
  const ta = base + off; // nhánh tiếp xúc phía phải chấm
  const Tp = [O[0] + R * Math.cos(ta), O[1] + R * Math.sin(ta)];
  const slope = (Tp[1] - Pdot[1]) / (Tp[0] - Pdot[0]);
  const lineY = (x) => Pdot[1] + slope * (x - Pdot[0]);
  const shipX = 770, sy = surf(shipX), rot = (Math.asin((shipX - O[0]) / R) * 180) / Math.PI;
  const s = 125, rotS = rot * 0.45, baseY = lineY(shipX) + 0.43 * s;
  console.error("readP2 ship s", Math.round(s), "surf", Math.round(sy), "line", Math.round(lineY(shipX)));
  let b = rect(0, 0, W, H, K.sky) + gD(rect(-10, 300, W + 20, 140, K.skyPale), "paperCut") + dayCloud(300, 120, 240, 9);
  b += ship(shipX, Math.max(baseY, sy - 6), s, { rot: rotS, hullOp: 0.4 });
  b += bulgeSea(W, H, O, R);
  b += rock(150, surf(150) + 14, 150, 52);
  // dải tầm nhìn
  const x1 = W + 20, w = 8;
  const ang = Math.atan(slope), nx = -Math.sin(ang) * w / 2, ny = Math.cos(ang) * w / 2;
  b += gD(pD(poly([[Pdot[0] + nx, Pdot[1] + ny], [x1 + nx, lineY(x1) + ny], [x1 - nx, lineY(x1) - ny], [Pdot[0] - nx, Pdot[1] - ny]]), K.sight, ' opacity="0.95"'), "paperFlat");
  b += gD(cD(Pdot[0], Pdot[1], 17, K.redDeep)) + gD(cD(Pdot[0] - 1.5, Pdot[1] - 2, 13, K.red), "paperFlat");
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ: bức tường kem trơn, bóng chàm sẫm tròn / vạch mảnh.
function wallShadow(kind) {
  const { W, H } = R32;
  let b = rect(0, 0, W, H, K.wall);
  b += gD(rect(-10, 560, W + 20, H, K.wallDeep), "paperFlat");
  b += gD(rect(-10, 548, W + 20, 16, mix(K.wallDeep, "#FFFFFF", 0.35)), "paperCut");
  const col = T.cham_deep;
  if (kind === "round") b += gD(cD(512, 300, 150, col, ' opacity="0.9"'), "paperCut");
  else b += gD(rect(512 - 190, 300 - 9, 380, 18, col, ' opacity="0.9" rx="9"'), "paperCut");
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// w1 (4:5): sơ đồ thẳng hàng trên nền vũ trụ; trăng trời đêm (mây che, bán nguyệt).
const ST45 = [[90, 140, 13, "star"], [720, 130, 12, "star"], [700, 880, 14, "star"], [120, 880, 11, "star"], [420, 70, 4.5, "dot"], [780, 500, 4, "dot"], [40, 600, 4, "dot"], [420, 960, 4, "dot"], [260, 300, 4, "dot"], [600, 760, 4, "dot"]];
function lineUp(order) {
  const { W, H } = P45;
  const cy = 512;
  let s = starField({ W, H, stars: ST45 }) + sunDisc({ cx: 116, cy, r: 86, rays: 14 });
  if (order === "earth") {
    s += earth({ cx: 430, cy, R: 96, sunDeg: 180 });
    s += gD(cD(690, cy, 40, K.eclipseDeep)) + gD(cD(688, cy - 2, 37, K.eclipse), "paperFlat") + gD(cD(678, cy - 10, 9, mix(K.eclipse, "#000000", 0.25)) + cD(700, cy + 12, 6, mix(K.eclipse, "#000000", 0.25)), "paperCut");
  } else {
    s += moon({ cx: 400, cy, r: 40, sunDeg: 180 });
    s += earth({ cx: 640, cy, R: 96, sunDeg: 180 });
  }
  return doc(W, H, s, { seed: 4 });
}
function nightMoon(kind) {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.nightSky) + starField({ W, H, stars: ST45.filter(([x, y]) => Math.hypot(x - 410, y - 470) > 240) });
  if (kind === "cloud") {
    s += fullMoon(410, 470, 160);
    const rand = rng(31);
    let back = "", mid = "", front = "";
    for (let i = 0; i < 9; i++) {
      const x = 230 + i * 45 + (rand() - 0.5) * 20, y = 560 + (rand() - 0.5) * 50, r = 70 + rand() * 30;
      back += cD(x + 8, y + 12, r, "#5E6672");
      mid += cD(x, y, r * 0.95, "#8C939B");
      if (i % 2) front += cD(x - 8, y - 16, r * 0.55, "#A9AFB5");
    }
    mid += rect(200, 560, 420, 110, "#8C939B", ' rx="50"');
    s += gD(back, "paperFlat") + gD(mid, "paperFlat") + gD(front, "paperFlat");
  } else {
    s += gD(cD(410, 470, 160, mix(K.nightSky, "#000000", 0.3)), "paperFlat");
    s += gD(cD(410, 470, 156, T.cham), "paperFlat");
    s += gD(pD(`M410 ${470 - 156} A156 156 0 0 1 410 ${470 + 156} Z`, PAL.moonLit), "paperFlat");
    s += gD(cD(470, 420, 26, PAL.moonCrater) + cD(500, 540, 16, PAL.moonCrater) + cD(445, 520, 12, PAL.moonCrater), "paperCut");
  }
  return nightDoc(W, H, s);
}

// ---------------------------------------------------------------------------
// q2 (4:5): biển nhìn ngang, cùng khung, cùng cỡ tàu.
const Q2 = { horizon: 600, s: 120 };
function q2(kind) {
  const { W, H } = P45;
  if (kind === "curve") {
    const O = [410, 1440], R = 900;
    const surf = (x) => O[1] - Math.sqrt(R * R - (x - O[0]) ** 2);
    let b = rect(0, 0, W, H, K.sky) + gD(rect(-10, 440, W + 20, 140, K.skyPale), "paperCut") + dayCloud(200, 180, 240, 7);
    b += ship(585, surf(585) + 0.5 * Q2.s, Q2.s);
    b += bulgeSea(W, H, O, R, 6);
    return docLight(W, H, b);
  }
  if (kind === "sunk") return docLight(W, H, seaScene(W, H, { horizon: Q2.horizon, shipX: 410, s: Q2.s, sink: 0.42, shipOpts: { rot: 24 }, seed: 5 }));
  if (kind === "tiny") return docLight(W, H, seaScene(W, H, { horizon: Q2.horizon, shipX: 520, s: 15, sink: 0, seed: 5 }));
  // waves: tàu thấy trọn trên chân trời, một con sóng giấy cao dựng lên che thân tàu
  let b = seaScene(W, H, { horizon: Q2.horizon, shipX: 370, s: Q2.s, sink: 0, seed: 5 });
  // sóng cuộn: thân sóng dâng từ phải sang trái, đỉnh cong quặp, bọt kem trên đỉnh
  const y0 = Q2.horizon + 40;
  const wave = (dx, dy, k) => `M${r2(700 + dx)} ${r2(y0 + 40 + dy)} Q${r2(560 + dx)} ${r2(y0 + 10 + dy)} ${r2(470 + dx)} ${r2(y0 - 90 * k + dy)} Q${r2(410 + dx)} ${r2(y0 - 190 * k + dy)} ${r2(310 + dx)} ${r2(y0 - 200 * k + dy)} Q${r2(240 + dx)} ${r2(y0 - 196 * k + dy)} ${r2(225 + dx)} ${r2(y0 - 150 * k + dy)} Q${r2(270 + dx)} ${r2(y0 - 170 * k + dy)} ${r2(300 + dx)} ${r2(y0 - 140 * k + dy)} Q${r2(250 + dx)} ${r2(y0 - 60 * k + dy)} ${r2(150 + dx)} ${r2(y0 + 40 + dy)} Z`;
  b += gD(pD(wave(0, 0, 0.62), K.seaDeep));
  b += gD(pD(wave(40, 18, 0.46), K.sea), "paperFlat");
  b += gD(pD(wave(90, 36, 0.3), K.seaLight, ' opacity="0.7"'), "paperCut");
  let foam = "";
  for (const [x, y, r] of [[236, y0 - 96, 14], [262, y0 - 114, 16], [296, y0 - 123, 15], [332, y0 - 121, 12], [362, y0 - 114, 10]]) foam += cD(x, y, r, T.giay);
  b += gD(foam, "paperFlat");
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// q3 (4:5): trăng có bóng đỏ sẫm mép cong; chòm chữ thập mọc trên đồi; cánh đồng phẳng; Mặt Trời mọc.
const NIGHT_DOTS = [[120, 160, 4, "dot"], [300, 90, 4.5, "dot"], [560, 140, 4, "dot"], [740, 260, 4, "dot"], [80, 420, 4, "dot"], [660, 420, 4.5, "dot"], [220, 300, 4, "dot"], [470, 260, 4, "dot"]];
function q3Shadow() {
  const { W, H } = P45;
  return nightDoc(W, H, rect(0, 0, W, H, K.nightSky) + starField({ W, H, stars: [[110, 140, 12, "star"], [720, 880, 13, "star"], [90, 860, 4, "dot"], [740, 150, 4, "dot"], [420, 60, 4, "dot"], [410, 970, 4, "dot"]] }) +
    eclipsedMoon(410, 512, 250, 120, 0.5));
}
function starsOverHills(list, { hills = true, dots = NIGHT_DOTS } = {}) {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.nightSky) + (dots.length ? starField({ W, H, stars: dots }) : "");
  for (const [x, y, sz] of list) s += brightStar(x, y, sz);
  if (hills) s += nightHills(W, H, 780, 4);
  return nightDoc(W, H, s);
}
const CROSS = [[430, 470, 36], [430, 700, 40], [330, 580, 31], [520, 560, 27]]; // Nam Thập Tự giấy (không đường nối)
const q3Stars = () => starsOverHills(CROSS.concat([[470, 625, 12]]), { dots: NIGHT_DOTS });
function q3Flat() {
  const { W, H } = P45;
  const hz = 560;
  let b = rect(0, 0, W, H, K.sky) + gD(rect(-10, hz - 160, W + 20, 170, K.skyPale), "paperCut") + dayCloud(560, 190, 260, 12) + dayCloud(180, 300, 160, 13);
  b += gD(rect(-10, hz, W + 20, H, K.grassTop), "paperFlat");
  b += gD(rect(-10, hz + 70, W + 20, H, K.grass), "paperFlat");
  b += gD(rect(-10, hz + 230, W + 20, H, mix(K.grass, K.grassDeep, 0.45)), "paperFlat");
  let bands = "";
  for (const [y, h] of [[hz + 30, 6], [hz + 140, 9], [hz + 320, 12]]) bands += rect(-10, y, W + 20, h, K.grassDeep, ' opacity="0.35"');
  return docLight(W, H, b + gD(bands, "paperCut"));
}
function q3Sunrise() {
  const { W, H } = P45;
  let b = rect(0, 0, W, H, C.skyRise) + gD(rect(-10, 420, W + 20, 260, mix(C.skyRise, T.vang_hoe_light, 0.45)), "paperCut");
  b += sunSky(410, 660, 120, { rays: 14, half: true });
  b += gD(P(`M-10 640 Q200 560 420 640 T840 620 L840 1040 L-10 1040 Z`, "#6F8A52"), "paperFlat");
  b += gD(P(`M-10 700 Q260 640 520 700 T840 690 L840 1040 L-10 1040 Z`, "#58743F"));
  b += gD(P(tornBand(-10, W + 10, 820, H + 10, 6, 41, 80), "#465F34"), "paperFlat");
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// q4 (4:5): bầu trời đêm trên dải đồi, khác nhau ở nhóm sao.
const KITE = [[560, 520, 32], [660, 590, 28], [590, 680, 30], [480, 610, 26], [700, 700, 20]];
const LADLE = [[130, 300, 28], [240, 262, 26], [340, 300, 28], [440, 340, 28], [470, 460, 26], [610, 470, 28], [600, 340, 26]];
const q4New = () => starsOverHills(KITE);
const q4Same = () => starsOverHills(LADLE);
const q4None = () => starsOverHills([], { dots: [] });
const q4Bigger = () => starsOverHills([[230, 330, 70], [520, 230, 76], [600, 520, 68]], { dots: [] });

// ---------------------------------------------------------------------------
// q5 (4:5): nền đêm, các Mặt Trăng.
function q5(kind) {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.nightSky);
  if (kind === "every") {
    s += starField({ W, H, stars: [[120, 200, 12, "star"], [700, 820, 13, "star"], [700, 180, 4, "dot"], [110, 820, 4, "dot"], [410, 300, 4, "dot"], [410, 740, 4, "dot"]] });
    s += eclipsedMoon(150, 512, 104, 180, 0.42, { seed: 3 }) + eclipsedMoon(410, 512, 104, -90, 0.42, { seed: 5 }) + eclipsedMoon(670, 512, 104, 0, 0.42, { seed: 7 });
  } else if (kind === "round") {
    s += starField({ W, H, stars: ST45 }) + fullMoon(410, 512, 220);
  } else if (kind === "dark") {
    s += starField({ W, H, stars: ST45 });
    s += gD(cD(410, 512, 220, mix(K.eclipseDeep, K.nightSky, 0.2))) + gD(cD(406, 508, 214, "#3E1C18"), "paperFlat");
    s += gD(cD(380, 470, 50, "#4A231D") + cD(470, 580, 34, "#4A231D") + cD(320, 600, 22, "#4A231D"), "paperCut");
    // viền mờ: một vành rất mảnh sáng hơn ở mép trên phải
    s += gD(pD(`M${r2(410 + 214 * Math.cos(-2.2))} ${r2(512 + 214 * Math.sin(-2.2))} A214 214 0 0 1 ${r2(410 + 214 * Math.cos(-0.2))} ${r2(512 + 214 * Math.sin(-0.2))} A206 206 0 0 0 ${r2(410 + 206 * Math.cos(-2.2))} ${r2(512 + 206 * Math.sin(-2.2))} Z`, "#7A3A2C", ' opacity="0.9"'), "paperCut");
  } else {
    s += starField({ W, H, stars: NIGHT_DOTS.concat([[150, 520, 12, "star"], [690, 560, 11, "star"]]) }) + fullMoon(470, 250, 82) + nightHills(W, H, 760, 9);
  }
  return nightDoc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): bờ biển chập tối, tàu chỉ còn nửa trên, trăng có mép bóng đỏ sẫm cong, vài sao.
function openQ() {
  const { W, H } = R52;
  const hz = 300;
  let b = rect(0, 0, W, H, K.duskTop);
  b += gD(rect(-10, 150, W + 20, 160, K.duskMid), "paperCut") + gD(rect(-10, 240, W + 20, 70, K.duskLow), "paperCut") + gD(rect(-10, 280, W + 20, 30, K.duskGlow), "paperCut");
  b += starField({ W, H, stars: [[560, 60, 10, "star"], [880, 90, 11, "star"], [700, 150, 4, "dot"], [130, 60, 4, "dot"], [960, 200, 4, "dot"], [420, 40, 4, "dot"]] });
  b += eclipsedMoon(300, 120, 62, 135, 0.38, { seed: 9 });
  b += ship(700, hz + 0.95 * 110, 110);
  b += flatSea(W, H, hz, 8, { sea: K.seaDusk, far: K.seaDuskLight, light: "#5B7EA0", waves: 6 });
  return nightDoc(W, H, b);
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_round`, () => wallShadow("round")],
  [`${L}.learn.read.read_think_line`, () => wallShadow("line")],
  [`${L}.arrange.arrange_whole`, card("whole")],
  [`${L}.arrange.arrange_low`, card("low")],
  [`${L}.arrange.arrange_sails`, card("sails")],
  [`${L}.arrange.arrange_mast`, card("mast")],
  [`${L}.arrange.arrange_gone`, card("gone")],
  [`${L}.w1.w1_earth_middle`, () => lineUp("earth")],
  [`${L}.w1.w1_moon_middle`, () => lineUp("moon")],
  [`${L}.w1.w1_cloud`, () => nightMoon("cloud")],
  [`${L}.w1.w1_half`, () => nightMoon("half")],
  [`${L}.q2.q2_curve`, () => q2("curve")],
  [`${L}.q2.q2_sunk`, () => q2("sunk")],
  [`${L}.q2.q2_waves`, () => q2("waves")],
  [`${L}.q2.q2_tiny`, () => q2("tiny")],
  [`${L}.q3.q3_shadow`, q3Shadow],
  [`${L}.q3.q3_stars`, q3Stars],
  [`${L}.q3.q3_flat`, q3Flat],
  [`${L}.q3.q3_sunrise`, q3Sunrise],
  [`${L}.q4.q4_new`, q4New],
  [`${L}.q4.q4_same`, q4Same],
  [`${L}.q4.q4_none`, q4None],
  [`${L}.q4.q4_bigger`, q4Bigger],
  [`${L}.q5.q5_every`, () => q5("every")],
  [`${L}.q5.q5_moon_round`, () => q5("round")],
  [`${L}.q5.q5_dark`, () => q5("dark")],
  [`${L}.q5.q5_night`, () => q5("night")],
  [`${L}.open_response.open`, openQ],
]);
