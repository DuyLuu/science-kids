// SK-102 (designer 02/12, lượt 6): 29 hình giấy cắt bài 7 "Mặt Trời ở giữa: các ý tưởng đổi thế nào"
// (content/scientist/he-mat-troi-va-trong-luc/07-mat-troi-o-giua.md, brief "[hình vẽ]"). Không vẽ người.
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai7.mjs [--repo] [lọc]
import {
  R32, SQ, P45, Q43, B56, V72, K, PAL, T, C, doc, docLight, gD, pD, cD, P, rect, ell, r2, rng, at, poly, mix, blob, tornBand, hedgeRow,
  starField, sunArc, sunDisc, orbitBand, earth, nightHalf, fullMoon, moon, planetOf, jupiter, tinyMoon, nightHills, sunSky, leafyTree, run, uid,
} from "./kit58.mjs";
import { ring } from "../he-mat-troi/lib.mjs";

const L = "mat-troi-o-giua";

// ---------------------------------------------------------------------------
// Hai mô hình (cặp so sánh): cùng số vòng, cùng màu, chỉ đổi vật ở giữa.
// Vòng (từ trong ra): 1 Mặt Trăng / Sao Thuỷ, 2 Sao Thuỷ / Sao Kim, 3 Sao Kim / Trái Đất, 4 Mặt Trời / Sao Hoả, 5 Sao Hoả / Sao Mộc; ngoài cùng chấm sao.
function model(cx, cy, s, center) {
  const radii = [0.29, 0.43, 0.57, 0.71, 0.85].map((k) => k * s);
  let out = "";
  radii.forEach((r) => (out += orbitBand({ cx, cy, r, w: Math.max(5, s * 0.016), opacity: 0.36 })));
  // vòng sao ngoài cùng
  let st = "";
  for (let i = 0; i < 28; i++) {
    const [x, y] = at(cx, cy, s * 0.97, (360 / 28) * i + 4);
    st += cD(x, y, i % 3 ? s * 0.009 : s * 0.014, i % 3 ? PAL.starLo : PAL.starHi);
  }
  out += gD(st, "paperFlat");
  const angles = [-60, 150, 40, -140, 100];
  const pr = s * 0.055;
  const items = center === "earth"
    ? [["moon", pr * 0.75], ["mercury", pr * 0.7], ["venus", pr * 0.9], ["sun", pr * 1.4], ["mars", pr * 0.8]]
    : [["mercury", pr * 0.7], ["venus", pr * 0.9], ["earth", pr], ["mars", pr * 0.8], ["jupiter", pr * 1.5]];
  if (center === "earth") out += earth({ cx, cy, R: s * 0.14, night: false });
  else out += sunDisc({ cx, cy, r: s * 0.12, rays: 14 });
  items.forEach(([name, r], i) => {
    const [x, y] = at(cx, cy, radii[i], angles[i]);
    if (name === "moon") out += fullMoon(x, y, r);
    else if (name === "sun") out += sunDisc({ cx: x, cy: y, r: r * 0.9, rays: 10 });
    else out += planetOf(name, x, y, r);
  });
  return out;
}
const readP2 = () => doc(R32.W, R32.H, starField({ W: R32.W, H: R32.H, stars: [[90, 90, 12, "star"], [930, 100, 12, "star"], [100, 600, 11, "star"], [930, 590, 12, "star"]] }) + model(512, 342, 330, "earth"), { seed: 6 });
const arrangeChange = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: [[80, 80, 12, "star"], [950, 90, 12, "star"], [80, 950, 11, "star"], [950, 940, 12, "star"]] }) + model(512, 512, 470, "sun"), { seed: 6 });

// Sao Hoả đi lùi: chuỗi chấm đỏ cam qua nhiều đêm, giữa chuỗi vòng lại.
function readP3() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, K.nightSky);
  s += starField({ W, H, stars: [[100, 90, 10, "star"], [880, 80, 11, "star"], [300, 140, 4, "dot"], [700, 160, 4, "dot"], [520, 70, 4, "dot"], [960, 260, 4, "dot"], [60, 300, 4, "dot"], [420, 420, 4, "dot"], [800, 430, 4, "dot"]] });
  s += nightHills(W, H, 560, 4);
  // đặt tay từng đêm: đi sang phải, vòng lại (đi lùi), rồi lại sang phải
  const pts = [[110, 372], [190, 345], [270, 320], [350, 300], [430, 284], [508, 274], [572, 300], [574, 362], [512, 386], [458, 348], [478, 300], [560, 252], [648, 242], [738, 248], [828, 264], [914, 288]];
  pts.forEach(([x, y], i) => {
    const op = 0.28 + (0.72 * i) / (pts.length - 1);
    s += `<g opacity="${r2(op)}">${gD(cD(x, y, 16, K.marsDeep)) + gD(cD(x - 2, y - 2, 12, K.mars), "paperFlat")}</g>`;
  });
  return doc(W, H, s, { seed: 6, bg: K.nightSky });
}

// Khung nhìn qua kính thiên văn: đĩa trời tối trên nền than, vành giấy sẫm.
function scopeView(W, H, cx, cy, r, inner) {
  const id = uid("clipScope");
  let s = rect(0, 0, W, H, T.giay_lom);
  s += gD(cD(cx, cy, r + 26, "#2A2622"));
  s += gD(cD(cx, cy, r, "#0F1626"), "paperFlat");
  s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  return s;
}
const moonsRow = (cx, cy, k, pos = [-3.2, -1.7, 1.9, 3.6], dy = [6, -4, 3, -6]) => pos.map((p, i) => tinyMoon(cx + p * k, cy + dy[i], k * 0.22)).join("");
function thinkMoons() {
  const { W, H } = R32;
  return doc(W, H, scopeView(W, H, 512, 342, 290, jupiter(512, 342, 48) + moonsRow(512, 342, 58)), { seed: 6, bg: T.giay_lom });
}
function thinkStars() {
  const { W, H } = R32;
  let inner = earth({ cx: 512, cy: 342, R: 40, night: false });
  let st = "";
  [95, 155, 215, 270].forEach((r, j) => {
    const n = 8 + j * 4;
    for (let i = 0; i < n; i++) {
      const [x, y] = at(512, 342, r, (360 / n) * i + j * 11);
      st += cD(x, y, 4.5, PAL.starHi);
    }
  });
  inner += gD(st, "paperFlat");
  return doc(W, H, scopeView(W, H, 512, 342, 290, inner), { seed: 6, bg: T.giay_lom });
}
function thinkNothing() {
  const { W, H } = R32;
  const inner = starField({ W, H, stars: [[420, 220, 3.5, "dot"], [610, 300, 3, "dot"], [470, 470, 3.5, "dot"], [650, 430, 3, "dot"], [360, 360, 3, "dot"]] });
  return doc(W, H, scopeView(W, H, 512, 342, 290, inner), { seed: 6, bg: T.giay_lom });
}

// ---------------------------------------------------------------------------
// Bầu trời đêm trên đồi (thẻ Chơi, nền bảng)
function arrangeWatch() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, K.nightSky);
  s += starField({ W, H, stars: [[120, 120, 9, "star"], [880, 150, 10, "star"], [500, 90, 4, "dot"], [300, 300, 4, "dot"], [760, 330, 4, "dot"], [950, 520, 4, "dot"], [80, 480, 4, "dot"], [600, 560, 4, "dot"]] });
  // đường cong mờ (dải giấy rất mảnh, trong mờ) và các hành tinh sáng dọc theo nó
  s += gD(pD(`M-20 640 Q512 230 1044 560 L1044 572 Q512 244 -20 652 Z`, T.giay_lom, ' opacity="0.22"'), "paperCut");
  const pts = [[150, 548, 15, K.venus], [360, 430, 12, K.marsLight], [610, 400, 17, K.jupiter], [830, 470, 11, K.venus]];
  pts.forEach(([x, y, r, c]) => (s += gD(cD(x, y, r, c), "paperFlat") + gD(cD(x - 2, y - 3, r * 0.5, T.giay), "paperCut")));
  s += nightHills(W, H, 820, 7);
  return doc(W, H, s, { seed: 6, bg: K.nightSky });
}
function backgroundImage() {
  const { W, H } = B56;
  let s = rect(0, 0, W, H, K.nightSky);
  s += starField({ W, H, stars: [[90, 90, 10, "star"], [760, 120, 10, "star"], [60, 520, 4, "dot"], [800, 560, 4, "dot"], [420, 60, 4, "dot"], [130, 800, 4, "dot"], [720, 820, 4, "dot"]] });
  s += nightHills(W, H, 940, 9);
  return doc(W, H, s, { seed: 6, bg: K.nightSky });
}

// Kính thiên văn ống dài kiểu cổ trên chân ba càng (đứng một mình).
function telescope(x, y, len, ang, { legs = true, scale = 1 } = {}) {
  const w = len * 0.11;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(ang)})"`;
  let tube = rect(-len * 0.38, -w / 2, len, w, C.woodDeep, ` rx="${r2(w * 0.2)}"`);
  tube += rect(len * 0.5, -w * 0.62, len * 0.14, w * 1.24, C.wood, ` rx="${r2(w * 0.2)}"`); // đầu ống
  tube += rect(-len * 0.5, -w * 0.28, len * 0.14, w * 0.56, "#3E2E22", ` rx="4"`); // thị kính
  let bands = rect(-len * 0.2, -w / 2, len * 0.04, w, T.vang_hoe_deep) + rect(len * 0.25, -w / 2, len * 0.04, w, T.vang_hoe_deep);
  let s = "";
  if (legs) {
    const L2 = len * 0.62 * scale;
    const leg = (dx) => P(poly([[x - 6, y + 8], [x + 6, y + 8], [x + dx + 7, y + L2], [x + dx - 7, y + L2]]), C.woodDeep);
    s += gD(leg(-len * 0.3) + leg(len * 0.32), "paperFlat") + gD(leg(len * 0.04));
    s += gD(cD(x, y + 6, w * 0.5, "#3E2E22"));
  }
  s += gD(`<g${tf}>${tube}</g>`) + gD(`<g${tf}>${bands}</g>`, "paperCut");
  return s;
}
function arrangeTest() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, K.nightSky);
  s += starField({ W, H, stars: [[760, 130, 13, "star"], [910, 330, 10, "star"], [560, 110, 4, "dot"], [640, 300, 4, "dot"], [960, 120, 4, "dot"], [120, 200, 4, "dot"], [300, 120, 4, "dot"]] });
  s += nightHills(W, H, 830, 3);
  s += telescope(470, 560, 560, -38, { scale: 0.95 });
  return doc(W, H, s, { seed: 6, bg: K.nightSky });
}

// q1 thẻ từ: bốn đêm qua kính (một hàng) và mô hình đặt trên bàn.
function q1Evidence() {
  const { W, H } = SQ;
  let s = "";
  const sets = [[-3.2, -1.7, 1.9, 3.6], [-3.6, -0.0, 1.5, 2.7], [-2.6, 1.2, 2.2, 3.9], [-3.9, -2.2, -1.3, 3.1]];
  sets.forEach((pos, i) => {
    const cx = 132 + i * 253, cy = 512, r = 112;
    s += gD(cD(cx, cy, r + 12, "#2A2622")) + gD(cD(cx, cy, r, "#0F1626"), "paperFlat");
    s += jupiter(cx, cy, 15) + pos.map((p, j) => tinyMoon(cx + p * 20, cy + (j % 2 ? -3 : 3), 5.2)).join("");
  });
  return docLight(W, H, s, { bg: T.giay });
}
function q1Model() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.wall);
  s += gD(rect(-10, 760, W + 20, H, C.woodLight)) + gD(rect(-10, 800, W + 20, H, C.wood), "paperFlat");
  // chân đế và que đứng
  s += gD(ell(512, 790, 150, 34, C.woodDeep)) + gD(rect(504, 430, 16, 360, C.woodDeep));
  // vòng dây kem (elip nghiêng) và bi nhỏ
  const rings = [[170, 54], [270, 86], [370, 118]];
  rings.forEach(([a, b]) => (s += gD(pD(`M${512 - a} 420 A${a} ${b} 0 1 0 ${512 + a} 420 A${a} ${b} 0 1 0 ${512 - a} 420 Z M${512 - a + 9} 420 A${a - 9} ${b - 5} 0 1 0 ${512 + a - 9} 420 A${a - 9} ${b - 5} 0 1 0 ${512 - a + 9} 420 Z`, T.giay_lom, ' fill-rule="evenodd"'), "paperFlat")));
  s += gD(cD(512, 420, 86, "#2F5F80")) + gD(cD(505, 412, 78, "#467FA3"), "paperFlat") + gD(cD(480, 390, 20, "#7FB2CF"), "paperCut");
  const beads = [[170, 54, 30, T.do_son], [270, 86, 160, T.vang_hoe], [370, 118, 75, "#5F86C2"], [370, 118, 230, K.jupiter], [270, 86, -40, "#86A65C"]];
  beads.forEach(([a, b, deg, c]) => {
    const t = (deg * Math.PI) / 180;
    const x = 512 + a * Math.cos(t), y = 420 + b * Math.sin(t);
    s += gD(cD(x, y, 20, c)) + gD(cD(x - 5, y - 6, 7, T.giay, ' opacity="0.7"'), "paperCut");
  });
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q2 thẻ dọc (0,72:1)
const V_STARS = [[90, 110, 11, "star"], [650, 120, 11, "star"], [80, 900, 10, "star"], [660, 910, 11, "star"], [370, 60, 4, "dot"], [370, 970, 4, "dot"]];
function q2SunMiddle() {
  const { W, H } = V72;
  const cx = W / 2, cy = H / 2;
  let s = starField({ W, H, stars: V_STARS });
  [130, 220, 310].forEach((r) => (s += orbitBand({ cx, cy, r, w: 8, opacity: 0.38 })));
  s += sunDisc({ cx, cy, r: 66, rays: 14 });
  s += planetOf("mercury", ...at(cx, cy, 130, -120), 14) + planetOf("venus", ...at(cx, cy, 220, 150), 20);
  s += earth({ cx: at(cx, cy, 310, 60)[0], cy: at(cx, cy, 310, 60)[1], R: 30, night: false });
  return doc(W, H, s, { seed: 4 });
}
function q2EarthMiddle() {
  const { W, H } = V72;
  const cx = W / 2, cy = H / 2;
  let s = starField({ W, H, stars: V_STARS });
  [130, 220, 310].forEach((r) => (s += orbitBand({ cx, cy, r, w: 8, opacity: 0.38 })));
  s += earth({ cx, cy, R: 66, night: false });
  s += fullMoon(...at(cx, cy, 130, -120), 18);
  s += planetOf("venus", ...at(cx, cy, 220, 150), 20);
  const [sx, sy] = at(cx, cy, 310, 60);
  s += sunDisc({ cx: sx, cy: sy, r: 38, rays: 12 });
  return doc(W, H, s, { seed: 4 });
}
function q2JupiterMoons() {
  const { W, H } = V72;
  const cx = W / 2, cy = H / 2;
  let s = starField({ W, H, stars: V_STARS });
  const radii = [140, 190, 250, 320];
  radii.forEach((r) => (s += orbitBand({ cx, cy, r, w: 6, opacity: 0.3 })));
  s += jupiter(cx, cy, 100);
  [-40, 160, 80, -130].forEach((d, i) => (s += tinyMoon(...at(cx, cy, radii[i], d), 15)));
  return doc(W, H, s, { seed: 4 });
}
function q2Gravity() {
  const { W, H } = V72;
  let s = rect(0, 0, W, H, "#8E9CC0");
  s += gD(rect(-10, H * 0.55, W + 20, H, "#D9A88A", ' opacity="0.6"'), "paperCut");
  s += fullMoon(560, 150, 40);
  s += gD(P(tornBand(-10, W + 10, 850, H + 10, 6, 5, 60), C.grass)) + gD(P(tornBand(-10, W + 10, 920, H + 10, 6, 6, 70), C.grassDeep), "paperFlat");
  s += leafyTree(260, 870, 640, 11);
  // táo trên cành và quả đang rơi
  const apple = (x, y, r) => gD(cD(x, y, r, "#B8432E")) + gD(cD(x - r * 0.3, y - r * 0.3, r * 0.35, "#D9644A"), "paperCut") + gD(rect(x - 2, y - r - 10, 4, 12, C.bark), "paperFlat");
  s += apple(180, 420, 16) + apple(330, 470, 15) + apple(250, 360, 14);
  s += apple(470, 700, 22);
  return docLight(W, H, s, { bg: "#8E9CC0" });
}

// ---------------------------------------------------------------------------
// q3 (4:5)
function q3SunMoves() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.sky);
  const cx = 410, cy = 720, R = 340;
  [-150, -120, -90, -60, -30].forEach((d, i) => {
    const [x, y] = at(cx, cy, R, d);
    const op = [0.35, 0.6, 1, 0.6, 0.35][i];
    s += `<g opacity="${op}">${sunSky(x, y, i === 2 ? 52 : 40, { rays: 10, rayLen: 0.3 })}</g>`;
  });
  s += hedgeRow(-20, W + 20, 720, 40, 5);
  s += gD(P(tornBand(-10, W + 10, 720, H + 10, 5, 8, 60), C.grassTop)) + gD(P(tornBand(-10, W + 10, 820, H + 10, 6, 9, 70), C.grass)) + gD(P(tornBand(-10, W + 10, 930, H + 10, 6, 10, 80), C.grassDeep), "paperFlat");
  return docLight(W, H, s);
}
function q3Telescope() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, C.wall);
  // cửa sổ: trời đêm
  s += gD(rect(330, 130, 420, 470, C.woodDeep)) + gD(rect(350, 150, 380, 430, K.nightSky), "paperFlat");
  s += starField({ W, H, stars: [[450, 230, 10, "star"], [650, 330, 8, "star"], [560, 200, 4, "dot"], [420, 470, 4, "dot"], [690, 520, 4, "dot"]] });
  s += fullMoon(620, 250, 32);
  s += gD(rect(536, 150, 8, 430, C.woodDeep), "paperFlat");
  // bàn
  s += gD(rect(-10, 690, W + 20, 40, C.woodLight)) + gD(rect(-10, 730, W + 20, H, C.wood)) + gD(rect(-10, 900, W + 20, H, C.woodDeep), "paperFlat");
  // kính nhỏ trên chân ba càng ngắn
  s += telescope(300, 560, 300, -32, { scale: 0.7 });
  return docLight(W, H, s);
}
function q3Jupiter() {
  const { W, H } = P45;
  const cx = 410, cy = 512;
  let s = starField({ W, H, stars: [[110, 130, 12, "star"], [700, 140, 12, "star"], [110, 880, 11, "star"], [710, 880, 12, "star"]] });
  s += orbitBand({ cx, cy, r: 250, w: 8, opacity: 0.38 });
  s += earth({ cx, cy, R: 110, night: false });
  [-60, 30, 140, 220].forEach((d) => (s += tinyMoon(...at(cx, cy, 250, d), 17)));
  return doc(W, H, s, { seed: 4 });
}
function q3Middle() {
  const { W, H } = P45;
  const rand = rng(31);
  const list = [];
  for (let gy = 0; gy < 9; gy++) for (let gx = 0; gx < 7; gx++) {
    const x = 60 + gx * 117 + (rand() - 0.5) * 60, y = 60 + gy * 113 + (rand() - 0.5) * 60;
    if (Math.hypot(x - 410, y - 512) < 110) continue;
    list.push([x, y, (gx + gy) % 4 === 0 ? 10 : 4, (gx + gy) % 4 === 0 ? "star" : "dot"]);
  }
  return doc(W, H, starField({ W, H, stars: list }) + earth({ cx: 410, cy: 512, R: 58, night: false }), { seed: 4 });
}

// ---------------------------------------------------------------------------
// Sao Kim: pha (f = phần sáng, 0..1), nửa sáng bên phải.
function phase(cx, cy, r, f, lit = K.venus, dark = T.cham) {
  const rx = r * Math.abs(1 - 2 * f);
  const sweep = f < 0.5 ? 0 : 1;
  const d = `M${r2(cx)} ${r2(cy - r)} A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx)} ${r2(cy + r)} A${r2(Math.max(rx, 0.01))} ${r2(r)} 0 0 ${sweep} ${r2(cx)} ${r2(cy - r)} Z`;
  return gD(cD(cx, cy, r, dark)) + gD(pD(d, lit), "paperFlat");
}
const ST43 = [[100, 110, 12, "star"], [920, 120, 12, "star"], [110, 660, 11, "star"], [920, 660, 12, "star"], [512, 70, 4, "dot"], [512, 700, 4, "dot"]];
const q4 = () => doc(Q43.W, Q43.H, starField({ W: Q43.W, H: Q43.H, stars: ST43 }) + phase(220, 384, 92, 0.18) + phase(512, 384, 92, 0.5) + phase(804, 384, 92, 0.88), { seed: 4 });
function q4AroundSun() {
  const { W, H } = P45;
  const cx = 410, cy = 512, rO = 280;
  let s = starField({ W, H, stars: [[110, 130, 12, "star"], [700, 140, 12, "star"], [110, 890, 11, "star"], [710, 880, 12, "star"]] });
  s += orbitBand({ cx, cy, r: rO, w: 9, opacity: 0.4 });
  s += sunDisc({ cx, cy, r: 80, rays: 14 });
  [0, 90, 180, 270].forEach((d) => {
    const [x, y] = at(cx, cy, rO, d);
    s += gD(cD(x, y, 40, K.venusDeep)) + gD(cD(x - 1, y - 2, 37, K.venus), "paperFlat") + nightHalf({ cx: x, cy: y, r: 40, sunDeg: d + 180 });
  });
  return doc(W, H, s, { seed: 4 });
}
const q4OwnLight = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: [[110, 130, 12, "star"], [700, 140, 12, "star"], [110, 890, 11, "star"], [710, 880, 12, "star"]] }) +
  gD(cD(410, 512, 250, K.moonHalo, ' opacity="0.22"'), "paperFlat") + gD(cD(410, 512, 222, K.moonHalo, ' opacity="0.42"'), "paperFlat") + gD(cD(410, 512, 190, K.venusDeep)) + gD(cD(404, 504, 178, K.venus), "paperFlat") + gD(cD(370, 470, 60, "#F4EBCF"), "paperCut"), { seed: 4 });
const q4Bigger = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: [[700, 160, 12, "star"], [110, 890, 11, "star"], [710, 880, 12, "star"]] }) +
  gD(cD(300, 512, 250, K.venusDeep)) + gD(cD(294, 504, 236, K.venus), "paperFlat") + sunDisc({ cx: 680, cy: 512, r: 52, rays: 12 }), { seed: 4 });
function q4Star() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, "#2F4A72");
  s += gD(rect(-10, 560, W + 20, H, "#4D6890", ' opacity="0.7"'), "paperCut");
  s += starField({ W, H, stars: [[140, 160, 8, "star"], [640, 120, 7, "star"], [400, 240, 4, "dot"], [700, 330, 4, "dot"], [90, 420, 4, "dot"]] });
  s += gD(cD(560, 640, 34, "#F4EBCF", ' opacity="0.45"'), "paperFlat") + gD(cD(560, 640, 20, "#FFFFFF"), "paperFlat");
  s += nightHills(W, H, 790, 11);
  return doc(W, H, s, { seed: 4, bg: "#2F4A72" });
}

// q5 (4:5)
function q5Jupiter() {
  const { W, H } = P45;
  const cx = 410, cy = 512;
  let s = starField({ W, H, stars: [[110, 130, 12, "star"], [700, 140, 12, "star"], [110, 890, 11, "star"], [710, 880, 12, "star"]] });
  s += orbitBand({ cx, cy, r: 280, w: 8, opacity: 0.38 });
  s += jupiter(cx, cy, 130);
  [-70, 20, 130, 215].forEach((d) => (s += tinyMoon(...at(cx, cy, 280, d), 18)));
  return doc(W, H, s, { seed: 4 });
}
function hillsDay(W, H, y, c1, c2, seed) {
  const hills = (yy, amp, sd, col) => {
    const rand = rng(sd);
    let d = `M-10 ${H + 10} L-10 ${r2(yy)}`;
    let x = -10;
    while (x < W + 10) {
      const nx = x + 200 + rand() * 160;
      d += ` Q${r2((x + nx) / 2)} ${r2(yy - amp * (0.5 + rand()))} ${r2(nx)} ${r2(yy + (rand() - 0.5) * amp * 0.4)}`;
      x = nx;
    }
    return P(d + ` L${W + 10} ${H + 10} Z`, col);
  };
  return gD(hills(y, 60, seed, c1), "paperFlat") + gD(hills(y + 60, 40, seed + 3, c2));
}
function q5Sunrise() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, "#F2CFA0");
  s += gD(rect(-10, 380, W + 20, H, "#F4DDB8", ' opacity="0.8"'), "paperCut");
  s += sunSky(260, 690, 120, { rays: 14, rayLen: 0.32, half: true });
  s += hillsDay(W, H, 700, "#7E8F5C", "#5F7448", 3);
  return docLight(W, H, s, { bg: "#F2CFA0" });
}
function q5Stars() {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.nightSky);
  const cx = 660, cy = 150;
  let arcs = "";
  const rand = rng(9);
  for (let i = 0; i < 17; i++) {
    const r = 60 + i * 42 + rand() * 12;
    const a0 = 55 + rand() * 40, a1 = a0 + 45 + rand() * 35;
    const p0 = at(cx, cy, r, a0), p1 = at(cx, cy, r, a1), p2 = at(cx, cy, r - 5, a1), p3 = at(cx, cy, r - 5, a0);
    arcs += pD(`M${r2(p0[0])} ${r2(p0[1])} A${r2(r)} ${r2(r)} 0 0 1 ${r2(p1[0])} ${r2(p1[1])} L${r2(p2[0])} ${r2(p2[1])} A${r2(r - 5)} ${r2(r - 5)} 0 0 0 ${r2(p3[0])} ${r2(p3[1])} Z`, i % 3 ? T.giay_lom : PAL.starHi, ` opacity="${i % 2 ? 0.75 : 0.95}"`);
  }
  s += gD(arcs, "paperCut");
  s += nightHills(W, H, 850, 5);
  return doc(W, H, s, { seed: 4, bg: K.nightSky });
}
function q5Moon() {
  const { W, H } = P45;
  const cx = 410, cy = 512, rO = 280;
  const [mx, my] = at(cx, cy, rO, -35);
  return doc(W, H, starField({ W, H, stars: [[110, 130, 12, "star"], [700, 880, 12, "star"], [110, 890, 11, "star"]] }) + orbitBand({ cx, cy, r: rO, w: 9, opacity: 0.4 }) + earth({ cx, cy, R: 120, night: false }) + fullMoon(mx, my, 38), { seed: 4 });
}
// q6 (4:3): chiều, Mặt Trời thấp sát đồi bên phải, trời cam hồng.
function q6() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, "#EBB295");
  s += gD(rect(-10, 330, W + 20, H, "#F0C3A0", ' opacity="0.8"'), "paperCut");
  s += sunSky(760, 520, 70, { rays: 12, rayLen: 0.3 });
  s += hillsDay(W, H, 580, "#6F7650", "#545E40", 8);
  return docLight(W, H, s, { bg: "#EBB295" });
}

const jobs = [
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_think_moons`, thinkMoons],
  [`${L}.learn.read.read_think_stars`, thinkStars],
  [`${L}.learn.read.read_think_nothing`, thinkNothing],
  [`${L}.arrange.arrange_watch`, arrangeWatch],
  [`${L}.arrange.arrange_change`, arrangeChange],
  [`${L}.arrange.arrange_test`, arrangeTest],
  [`${L}.arrange.background_image`, backgroundImage],
  [`${L}.q1.q1_evidence`, q1Evidence],
  [`${L}.q1.q1_model`, q1Model],
  [`${L}.q2.q2_sun_middle`, q2SunMiddle],
  [`${L}.q2.q2_gravity`, q2Gravity],
  [`${L}.q2.q2_earth_middle`, q2EarthMiddle],
  [`${L}.q2.q2_jupiter_moons`, q2JupiterMoons],
  [`${L}.q3.q3_sun_moves`, q3SunMoves],
  [`${L}.q3.q3_telescope`, q3Telescope],
  [`${L}.q3.q3_jupiter`, q3Jupiter],
  [`${L}.q3.q3_middle`, q3Middle],
  [`${L}.q4`, q4],
  [`${L}.q4.q4_around_sun`, q4AroundSun],
  [`${L}.q4.q4_own_light`, q4OwnLight],
  [`${L}.q4.q4_bigger`, q4Bigger],
  [`${L}.q4.q4_star`, q4Star],
  [`${L}.q5.q5_jupiter`, q5Jupiter],
  [`${L}.q5.q5_sunrise`, q5Sunrise],
  [`${L}.q5.q5_stars`, q5Stars],
  [`${L}.q5.q5_moon`, q5Moon],
  [`${L}.q6`, q6],
];

await run(jobs, "sk102-b7");
