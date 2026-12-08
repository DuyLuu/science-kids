// SK-102 (designer 02/12, lượt 6): 30 hình giấy cắt bài 5 "Mặt Trăng kéo nước biển: thuỷ triều"
// (content/scientist/he-mat-troi-va-trong-luc/05-mat-trang-va-thuy-trieu.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai5.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, g, P, rect, ell, r2, rng, at, poly, mix, blob, tornBand,
  starField, sunArc, orbitBand, earth, moon, waterBulge, waterVeil, flag, fullMoon, halfMoonSky, seaRock, seaBand, palm, run,
} from "./kit58.mjs";

const L = "mat-trang-va-thuy-trieu";

// ---------------------------------------------------------------------------
// Sơ đồ nhìn từ trên cực Bắc (3:2): Trái Đất, lớp nước phồng, Mặt Trăng mép phải.
const ST32 = [[110, 100, 13, "star"], [930, 110, 12, "star"], [120, 590, 12, "star"], [900, 600, 13, "star"], [330, 70, 4.5, "dot"], [650, 80, 4, "dot"], [990, 360, 4, "dot"], [40, 330, 4, "dot"], [520, 640, 4.5, "dot"], [290, 620, 4, "dot"], [720, 620, 4, "dot"], [700, 200, 4, "dot"]];
const E = { cx: 430, cy: 342, R: 118 };
const M = { cx: 885, cy: 342, r: 36 };
function tideDiagram({ flags = [] } = {}) {
  const { W, H } = R32;
  let s = starField({ W, H, stars: ST32 });
  s += waterBulge(E.cx, E.cy, E.R, 0, 0.46);
  s += earth({ cx: E.cx, cy: E.cy, R: E.R, night: false });
  s += waterVeil(E.cx, E.cy, E.R, 0, 0.46);
  s += fullMoon(M.cx, M.cy, M.r);
  for (const [deg, op] of flags) s += flag(E.cx, E.cy, E.R * 1.0, deg, 54, op);
  return doc(W, H, s, { seed: 6 });
}
const readP2 = () => tideDiagram();
// Trái Đất tự quay ngược chiều kim đồng hồ (nhìn từ cực Bắc): 0° (gần Mặt Trăng, đậm) → -90° → 180° → 90° (mờ dần)
const readP3 = () => tideDiagram({ flags: [[90, 0.3], [180, 0.48], [-90, 0.68], [0, 1]] });

// Đoạn 4: hai khung, Mặt Trời mép trái; trái thẳng hàng (phồng dài), phải vuông góc (phồng ngắn).
function p4Panel(kind, w, h) {
  const cy = h / 2, ex = w * 0.52, R = 78;
  let s = `<rect width="${w}" height="${h}" fill="${PAL.space}"/>`;
  s += starField({ W: w, H: h, stars: [[w * 0.8, 70, 10, "star"], [w * 0.62, h - 70, 9, "star"], [w * 0.4, 60, 4, "dot"], [w * 0.92, h * 0.55, 4, "dot"], [w * 0.36, h - 50, 4, "dot"]] });
  s += sunArc({ cx: -250, cy, r: 300, fromDeg: -38, toDeg: 38, rays: 6 });
  if (kind === "line") {
    s += waterBulge(ex, cy, R, 0, 0.62);
    s += earth({ cx: ex, cy, R, sunDeg: 180 });
    s += waterVeil(ex, cy, R, 0, 0.62);
    s += moon({ cx: w * 0.88, cy, r: 25, sunDeg: 180 });
  } else {
    s += waterBulge(ex, cy, R, -90, 0.16, 0.08);
    s += earth({ cx: ex, cy, R, sunDeg: 180 });
    s += waterVeil(ex, cy, R, -90, 0.16);
    s += moon({ cx: ex, cy: cy - 185, r: 25, sunDeg: 180 });
  }
  return s;
}
function twoPanels(fn, kinds, { gap = 18, m = 22, bg = T.diep, vertical = false, light = false } = {}) {
  const { W, H } = R32;
  const pw = vertical ? W - 2 * m : (W - 2 * m - gap) / 2;
  const ph = vertical ? (H - 2 * m - gap) / 2 : H - 2 * m;
  const sh = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let body = "";
  kinds.forEach((k, i) => {
    const x = vertical ? m : m + i * (pw + gap);
    const y = vertical ? m + i * (ph + gap) : m;
    body += `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(pw)}" height="${r2(ph)}" rx="6" fill="${C.lom}" filter="url(#sh)"/>`;
    body += `<svg x="${r2(x)}" y="${r2(y)}" width="${r2(pw)}" height="${r2(ph)}" viewBox="0 0 ${r2(pw)} ${r2(ph)}">${fn(k, pw, ph)}</svg>`;
  });
  // bộ lọc giấy của nền vũ trụ cho mảnh trong khung
  return light ? docLight(W, H, `<defs>${sh}</defs>${body}`, { seed: 6, bg }) : doc(W, H, `<defs>${sh}</defs>${body}`, { seed: 6, bg });
}
const readP4 = () => twoPanels(p4Panel, ["line", "right"]);

// Đoạn 5: Mặt Trăng đi thêm một đoạn trên quỹ đạo mỗi ngày (khoảng 1/12 vòng); dấu chỗ em đứng theo sau.
function readP5() {
  const { W, H } = R32;
  const cx = 512, cy = 342, R = 92, rO = 262;
  let s = starField({ W, H, stars: [[110, 110, 13, "star"], [920, 120, 12, "star"], [130, 580, 12, "star"], [905, 590, 13, "star"], [300, 60, 4, "dot"], [990, 330, 4, "dot"], [40, 330, 4, "dot"], [700, 650, 4, "dot"]] });
  s += orbitBand({ cx, cy, r: rO, w: 9, opacity: 0.42 });
  s += earth({ cx, cy, R, night: false });
  const [m0x, m0y] = at(cx, cy, rO, 0), [m1x, m1y] = at(cx, cy, rO, -30);
  s += `<g opacity="0.42">${fullMoon(m0x, m0y, 30)}</g>` + fullMoon(m1x, m1y, 30);
  s += flag(cx, cy, R, 0, 50, 0.42) + flag(cx, cy, R, -30, 50, 1);
  return doc(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Bãi biển nhìn ngang (mặt cắt): bờ cát dốc lên bên phải, tảng đá có cây nhỏ, hàng dừa trên bờ. level = mực nước (y).
function beachScene(w, h, level, { seed = 3 } = {}) {
  const yL = h * 0.98, yTop = h * 0.5, xTop = w * 0.74; // dốc cát từ (0, yL) lên (xTop, yTop), rồi phẳng
  const slopeY = (x) => (x >= xTop ? yTop : yL + ((yTop - yL) * x) / xTop);
  const slopeX = (y) => (xTop * (yL - y)) / (yL - yTop);
  let s = rect(0, 0, w, h, C.sky);
  s += gD(ell(w * 0.16, h * 0.18, 70, 20, T.giay, ' opacity="0.85"') + ell(w * 0.2, h * 0.15, 46, 18, T.giay), "paperFlat");
  // biển xa ở chân trời bên trái (để thấy là biển)
  s += gD(rect(-10, h * 0.42, w * 0.8, h, mix(K.seaLight, C.sky, 0.45)), "paperFlat");
  // cát: khô ở trên, ướt dọc dốc dưới mép triều cao
  const sand = poly([[-10, h + 10], [-10, yL], [xTop, yTop], [w + 10, yTop - 4], [w + 10, h + 10]]);
  s += gD(P(sand, K.sand));
  const wetTop = h * 0.56;
  const wx = slopeX(wetTop);
  s += gD(P(poly([[-10, h + 10], [-10, yL], [wx, wetTop], [wx + 30, wetTop + 10], [w * 0.2, h + 10]]), K.sandWet), "paperCut");
  // hàng dừa trên bờ
  s += palm(w * 0.82, yTop + 4, h * 0.42, { lean: -0.12, seed: 4 }) + palm(w * 0.93, yTop + 2, h * 0.36, { lean: 0.1, seed: 9 });
  // tảng đá có cây nhỏ, đứng trên dốc
  const rx = w * 0.36;
  s += seaRock(rx, slopeY(rx) + 6, w * 0.13, h * 0.36, seed, { tree: true });
  // nước: phần dưới mực nước, phía trên mặt cát (mặt cắt)
  const xi = Math.min(slopeX(level), w + 10);
  const water = poly([[-10, level], [xi, level], [-10, slopeY(0) + (0 - 10) * 0]]);
  const waterPoly = `M-10 ${r2(level)} L${r2(xi)} ${r2(level)} L${r2(slopeX(Math.min(yL, h)))} ${r2(Math.min(yL, h))} L-10 ${r2(yL + 20)} Z`;
  void water;
  s += gD(P(waterPoly, K.seaDeep));
  s += gD(P(`M-10 ${r2(level)} L${r2(xi)} ${r2(level)} L${r2(xi - 10)} ${r2(level + 8)} L-10 ${r2(level + 8)} Z`, K.seaLight), "paperCut");
  return s;
}
// Ba hình Dừng lại nghĩ: hai khung trên dưới, cùng bãi; chỉ khác mực nước. [trên, dưới]
const LEVELS = { bigger: [0.53, 0.93], smaller: [0.7, 0.79], none: [0.745, 0.745] };
function thinkBeach(kind) {
  const [a, b] = LEVELS[kind];
  return twoPanels((lv, w, h) => beachScene(w, h, h * lv), [a, b], { vertical: true, light: true });
}

// ---------------------------------------------------------------------------
// Bốn thẻ Chơi (vuông): trời đêm, trăng ở góc trên trái, cùng tảng đá; nước lên (cao) hoặc xuống (thấp).
const CARD_STARS = [[700, 120, 12, "star"], [880, 260, 10, "star"], [560, 230, 4.5, "dot"], [930, 90, 4, "dot"], [820, 400, 4, "dot"], [420, 110, 4, "dot"]];
function tideCard(moonKind, high) {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, K.nightSky);
  s += starField({ W, H, stars: CARD_STARS });
  if (moonKind === "full") s += fullMoon(230, 220, 110, { halo: true, haloOpacity: 0.28 });
  else s += halfMoonSky(230, 220, 110, 0);
  // bãi cát ướt dưới chân đá
  s += gD(P(tornBand(-10, W + 10, 815, H + 10, 6, 21, 80), K.sandWet)) + gD(P(tornBand(-10, W + 10, 860, H + 10, 6, 22, 90), K.sandWetDeep), "paperFlat");
  s += seaRock(560, 840, 360, 450, 7);
  s += high ? seaBand(-10, W + 10, 560, H + 10, 31, { night: true }) : seaBand(-10, W + 10, 915, H + 10, 31, { night: true });
  return doc(W, H, s, { seed: 7, bg: K.nightSky });
}

// Nền bảng stack (5:6): cột gỗ cầu cảng giữa biển lặng; mặt biển ở giữa khung.
function postBackground() {
  const { W, H } = B56;
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(170, 150, 90, 24, T.giay, ' opacity="0.85"') + ell(210, 128, 60, 22, T.giay) + ell(650, 230, 70, 20, T.giay, ' opacity="0.8"'), "paperFlat");
  const x = W / 2, pw = 112, top = 70;
  // cột gỗ: thân, nửa phải sẫm, đỉnh vát
  s += gD(rect(x - pw / 2, top, pw, H, C.wood));
  s += gD(rect(x + pw * 0.12, top + 8, pw * 0.38, H, C.woodDeep), "paperCut");
  s += gD(rect(x - pw * 0.36, top + 30, 8, H, C.woodLight, ' rx="4"') + rect(x - pw * 0.05, top + 60, 6, H, mix(C.wood, C.woodDeep, 0.4), ' rx="3"'), "paperCut");
  s += gD(P(poly([[x - pw / 2 - 6, top + 4], [x + pw / 2 + 6, top + 4], [x + pw / 2 + 6, top + 26], [x - pw / 2 - 6, top + 26]]), C.woodDeep));
  s += seaBand(-10, W + 10, H * 0.5, H + 10, 41);
  // lớp nước trước chân cột hơi trong để thấy cột chìm
  s += gD(rect(x - pw / 2, H * 0.5 + 14, pw, H, C.woodDeep, ' opacity="0.28"'), "paperCut");
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q1 (4:3): bờ đá ban ngày, nước dâng cao ngập gần hết chân đá.
function q1Shore() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(820, 140, 90, 24, T.giay, ' opacity="0.85"') + ell(860, 120, 60, 22, T.giay), "paperFlat");
  s += gD(rect(-10, 330, W + 20, H, K.seaLight), "paperFlat");
  s += seaRock(250, 700, 330, 420, 11) + seaRock(520, 720, 240, 300, 13) + seaRock(800, 700, 380, 470, 15);
  s += seaBand(-10, W + 10, 500, H + 10, 51);
  return docLight(W, H, s);
}
// q1_wave (1:1): con sóng đang cuộn.
function q1Wave() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.sky);
  s += gD(ell(220, 170, 110, 28, T.giay, ' opacity="0.85"') + ell(270, 145, 70, 26, T.giay), "paperFlat");
  s += gD(rect(-10, 640, W + 20, H, K.seaLight), "paperFlat");
  // thân sóng: dâng từ phải sang trái, đỉnh cuộn về bên trái
  const body = `M-10 ${H + 10} L-10 760 Q160 740 260 690 Q360 520 520 380 Q640 290 760 300 Q900 320 960 430 Q990 520 930 560 Q880 470 790 470 Q700 480 690 580 Q690 700 820 740 Q930 770 ${W + 10} 760 L${W + 10} ${H + 10} Z`;
  s += gD(P(body, K.sea));
  const inner = `M560 ${H + 10} Q600 700 700 620 Q740 600 760 640 Q720 700 760 780 Q820 840 ${W + 10} 830 L${W + 10} ${H + 10} Z`;
  s += gD(P(inner, K.seaDeep), "paperFlat");
  const curl = `M700 585 Q700 490 790 480 Q870 480 925 560 Q860 520 800 530 Q740 545 730 610 Z`;
  s += gD(P(curl, K.seaDeep));
  // bọt trắng trên ngọn
  const rand = rng(5);
  let foam = "", foam2 = "";
  const crest = [[520, 380], [590, 330], [660, 300], [740, 292], [820, 300], [890, 330], [940, 380], [965, 440], [950, 510]];
  crest.forEach(([x, y], i) => {
    const r = 34 + rand() * 22;
    foam2 += cD(x + 6, y + 10, r, K.seaLight);
    foam += cD(x, y, r * 0.82, T.giay);
  });
  s += gD(foam2, "paperFlat") + gD(foam, "paperFlat");
  return docLight(W, H, s);
}
// q1_orbit (1:1): Trái Đất, quỹ đạo, một Mặt Trăng.
const SQ_STARS = [[130, 140, 13, "star"], [880, 150, 12, "star"], [150, 880, 12, "star"], [890, 870, 13, "star"], [512, 60, 4, "dot"], [60, 512, 4, "dot"], [960, 520, 4, "dot"], [520, 970, 4, "dot"]];
function q1Orbit() {
  const { W, H } = SQ;
  const cx = 512, cy = 512, rO = 350;
  const [mx, my] = at(cx, cy, rO, -40);
  return doc(W, H, starField({ W, H, stars: SQ_STARS }) + orbitBand({ cx, cy, r: rO, w: 10, opacity: 0.42 }) + earth({ cx, cy, R: 150, night: false }) + fullMoon(mx, my, 46), { seed: 4 });
}

// ---------------------------------------------------------------------------
// q2 (4:5, năm lựa chọn)
const ST45 = [[130, 150, 12, "star"], [690, 120, 13, "star"], [700, 880, 12, "star"], [120, 860, 11, "star"], [410, 70, 4, "dot"], [770, 500, 4, "dot"], [50, 520, 4, "dot"], [420, 970, 4, "dot"]];
function q2NearPull() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.nightSky) + starField({ W, H, stars: [[120, 120, 12, "star"], [720, 360, 11, "star"], [90, 420, 4, "dot"], [760, 120, 4, "dot"], [300, 380, 4, "dot"]] });
  s += fullMoon(410, 230, 150, { halo: true, haloOpacity: 0.26 });
  // mặt biển nhô thành gò thoải ngay dưới Mặt Trăng
  const mound = (y, amp, col, f = "paperE") => gD(P(`M-10 ${H + 10} L-10 ${y} Q180 ${y} 300 ${y - amp * 0.7} Q410 ${y - amp * 1.1} 520 ${y - amp * 0.7} Q640 ${y} ${W + 10} ${y} L${W + 10} ${H + 10} Z`, col), f);
  s += mound(720, 150, K.seaNightLight, "paperFlat") + mound(745, 140, K.seaNight) + mound(880, 70, K.seaNightDeep, "paperFlat");
  return doc(W, H, s, { seed: 4, bg: K.nightSky });
}
function q2TwoBulges() {
  const { W, H } = P45;
  const cx = 410, cy = 512, R = 270;
  return doc(W, H, waterBulge(cx, cy, R, 0, 0.36, 0.05) + earth({ cx, cy, R, night: false }) + waterVeil(cx, cy, R, 0, 0.36), { seed: 4, bg: "#BFD9E6" });
}
function q2Spin() {
  const { W, H } = P45;
  const cx = 410, cy = 512, R = 130;
  return doc(W, H, starField({ W, H, stars: ST45 }) + earth({ cx, cy, R, night: false }) + flag(cx, cy, R, -90, 56, 0.42) + flag(cx, cy, R, 180, 56, 1), { seed: 4 });
}
// Gió: dải giấy trắng mảnh lượn ngang, hai đầu tròn (không đầu nhọn để khỏi thành mũi tên).
function windRibbon(x0, y0, len, amp, wdt, seed) {
  const rand = rng(seed);
  const n = 16, top = [], bot = [];
  const ph = rand() * Math.PI;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + len * t, y = y0 + Math.sin(t * Math.PI * 1.6 + ph) * amp;
    const ww = wdt * Math.sin(Math.PI * (0.08 + t * 0.84));
    top.push([x, y - ww / 2]);
    bot.push([x, y + ww / 2]);
  }
  return P(poly(top.concat(bot.reverse())), T.giay, ' opacity="0.85"');
}
function q2Wind() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.sky);
  s += gD(windRibbon(60, 170, 380, 16, 14, 1) + windRibbon(330, 280, 420, 14, 12, 2) + windRibbon(-20, 390, 330, 12, 11, 3) + windRibbon(420, 120, 360, 12, 10, 4), "paperFlat");
  s += gD(rect(-10, 640, W + 20, H, K.seaLight), "paperFlat");
  s += seaBand(-10, W + 10, 680, H + 10, 61);
  s += gD(P(`M-10 ${H + 10} L-10 860 Q300 820 520 840 Q700 860 ${W + 10} 820 L${W + 10} ${H + 10} Z`, K.sand));
  s += palm(250, 890, 520, { lean: 0.34, wind: 1, seed: 5 }) + palm(560, 900, 430, { lean: 0.3, wind: 1, seed: 8 });
  return docLight(W, H, s);
}
function q2MoonTwice() {
  const { W, H } = P45;
  const cx = 410, cy = 512, rO = 320;
  return doc(W, H, starField({ W, H, stars: [[120, 140, 12, "star"], [700, 140, 12, "star"], [110, 880, 11, "star"], [710, 880, 12, "star"], [60, 520, 4, "dot"], [770, 520, 4, "dot"]] }) +
    orbitBand({ cx, cy, r: rO, w: 10, opacity: 0.42 }) + earth({ cx, cy, R: 130, night: false }) + `<g opacity="0.42">${fullMoon(cx, cy - rO, 40)}</g>` + fullMoon(cx, cy + rO, 40), { seed: 4 });
}

// q3 (4:5): cùng sơ đồ (Trái Đất, nước phồng, quỹ đạo mờ, Mặt Trăng mép phải); chỉ khác dấu và Mặt Trăng.
function q3Option(kind) {
  const { W, H } = P45;
  const cx = 400, cy = 512, R = 118, rO = 330;
  let s = starField({ W, H, stars: [[110, 130, 12, "star"], [690, 150, 12, "star"], [110, 880, 11, "star"], [700, 890, 12, "star"], [420, 60, 4, "dot"], [420, 970, 4, "dot"]] });
  s += orbitBand({ cx, cy, r: rO, w: 8, opacity: kind === "one_month" ? 0.42 : 0.22 });
  const mDeg = kind === "one_day" ? -13 : 0;
  s += waterBulge(cx, cy, R, mDeg, 0.46);
  s += earth({ cx, cy, R, night: false });
  s += waterVeil(cx, cy, R, mDeg, 0.46);
  if (kind === "one_month") {
    for (let i = 7; i >= 1; i--) {
      const [x, y] = at(cx, cy, rO, -45 * i);
      s += `<g opacity="${r2(0.16 + (8 - i) * 0.07)}">${fullMoon(x, y, 32)}</g>`;
    }
  }
  const [mx, my] = at(cx, cy, rO, mDeg);
  s += fullMoon(mx, my, 34);
  const fDeg = { half_day: 180, six_hours: -90, one_day: -13, one_month: 0 }[kind];
  s += flag(cx, cy, R, fDeg, 54, 1);
  return doc(W, H, s, { seed: 4 });
}

// q5 (4:5)
function q5LineUp() {
  const { W, H } = P45;
  return doc(W, H, starField({ W, H, stars: ST45 }) + sunArc({ cx: -330, cy: 512, r: 430, fromDeg: -42, toDeg: 42, rays: 8 }) + earth({ cx: 440, cy: 512, R: 105, sunDeg: 180 }) + moon({ cx: 710, cy: 512, r: 32, sunDeg: 180 }), { seed: 4 });
}
// Vòng 2 (08/12): Trái Đất và Mặt Trăng ở hai bên khung, cách nhau vừa phải, không Mặt Trời.
const q5OnlyMoon = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: ST45 }) + earth({ cx: 235, cy: 512, R: 135, night: false }) + fullMoon(655, 512, 38), { seed: 4 });
const q5Bright = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: ST45 }) + fullMoon(410, 512, 220, { halo: true, haloOpacity: 0.32 }), { seed: 4 });
function q5MoreWater() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, "#B7C0C6");
  // màn mưa: dải giấy xám mảnh rủ xuống mặt biển
  const rand = rng(12);
  let rain = "";
  for (let i = 0; i < 26; i++) {
    const x = 20 + i * 31 + rand() * 12, y0 = 230 + rand() * 40, len = 360 + rand() * 160;
    rain += P(poly([[x, y0], [x + 6, y0], [x - 28, y0 + len], [x - 34, y0 + len]]), T.giay, ' opacity="0.75"');
  }
  s += gD(rain, "paperCut");
  // mây dày
  let back = "", mid = "", front = "";
  for (let i = 0; i < 9; i++) {
    const x = -30 + i * 110 + rand() * 30, y = 150 + rand() * 70, r = 90 + rand() * 50;
    back += cD(x + 10, y + 26, r, K.cloudGreyDeep);
    mid += cD(x, y, r * 0.9, K.cloudGrey);
    front += cD(x - 16, y - 30, r * 0.55, K.cloudGreyLight);
  }
  s += gD(back) + gD(mid, "paperFlat") + gD(front, "paperFlat");
  s += gD(rect(-10, 660, W + 20, H, K.seaLight), "paperFlat");
  s += seaBand(-10, W + 10, 700, H + 10, 71);
  // gợn mưa rơi trên mặt nước
  let rip = "";
  for (let i = 0; i < 10; i++) rip += ell(60 + i * 75 + rand() * 30, 760 + rand() * 200, 26, 6, K.seaLight);
  s += gD(rip, "paperCut");
  return docLight(W, H, s);
}

// q6 (4:3): Trái Đất trái, Mặt Trăng phải, không nước phồng.
const q6 = () => doc(Q43.W, Q43.H, starField({ W: Q43.W, H: Q43.H, stars: [[110, 110, 12, "star"], [930, 130, 12, "star"], [120, 660, 11, "star"], [910, 660, 12, "star"], [560, 80, 4, "dot"], [600, 690, 4, "dot"]] }) + earth({ cx: 360, cy: 384, R: 160, night: false }) + fullMoon(790, 384, 46), { seed: 4 });

// Câu hỏi mở (5:2): Mặt Trời mép trái, Trái Đất có lớp nước hơi bầu dục, không Mặt Trăng.
function openQ() {
  const { W, H } = R52;
  const cx = 690, cy = 205, R = 108;
  return doc(W, H, starField({ W, H, stars: [[300, 60, 11, "star"], [940, 70, 12, "star"], [960, 340, 10, "star"], [430, 350, 4, "dot"], [480, 40, 4, "dot"], [880, 370, 4, "dot"]] }) +
    sunArc({ cx: -300, cy: 205, r: 420, fromDeg: -30, toDeg: 30, rays: 5 }) + waterBulge(cx, cy, R, 0, 0.2, 0.05) + earth({ cx, cy, R, sunDeg: 180 }) + waterVeil(cx, cy, R, 0, 0.2), { seed: 5 });
}

const jobs = [
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_bigger`, () => thinkBeach("bigger")],
  [`${L}.learn.read.read_think_smaller`, () => thinkBeach("smaller")],
  [`${L}.learn.read.read_think_none`, () => thinkBeach("none")],
  [`${L}.arrange.arrange_low_half`, () => tideCard("half", false)],
  [`${L}.arrange.arrange_high_full`, () => tideCard("full", true)],
  [`${L}.arrange.arrange_low_full`, () => tideCard("full", false)],
  [`${L}.arrange.arrange_high_half`, () => tideCard("half", true)],
  [`${L}.arrange.background_image`, postBackground],
  [`${L}.q1`, q1Shore],
  [`${L}.q1.q1_wave`, q1Wave],
  [`${L}.q1.q1_orbit`, q1Orbit],
  [`${L}.q2.q2_near_pull`, q2NearPull],
  [`${L}.q2.q2_two_bulges`, q2TwoBulges],
  [`${L}.q2.q2_spin`, q2Spin],
  [`${L}.q2.q2_wind`, q2Wind],
  [`${L}.q2.q2_moon_twice`, q2MoonTwice],
  [`${L}.q3.q3_half_day`, () => q3Option("half_day")],
  [`${L}.q3.q3_six_hours`, () => q3Option("six_hours")],
  [`${L}.q3.q3_one_day`, () => q3Option("one_day")],
  [`${L}.q3.q3_one_month`, () => q3Option("one_month")],
  [`${L}.q5.q5_line_up`, q5LineUp],
  [`${L}.q5.q5_only_moon`, q5OnlyMoon],
  [`${L}.q5.q5_bright`, q5Bright],
  [`${L}.q5.q5_more_water`, q5MoreWater],
  [`${L}.q6`, q6],
  [`${L}.open_response.open`, openQ],
];

await run(jobs, "sk102-b5");
