// SK-103 (designer bài 5–8, 03/12): hình giấy cắt bài 8 "Vũ trụ bắt đầu thế nào?"
// (content/scientist/cac-vi-sao-va-vu-tru/08-vu-tru-bat-dau-the-nao.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai8.mjs [--repo] [lọc]
// Vụ Nổ Lớn KHÔNG vẽ thành vụ nổ: glowField là lớp sáng đều khắp, không tâm, không tia (read_p3, arrange_hot, think).
// Hình nổ (tâm chói + tia) chỉ ở arrange_explode (siêu tân tinh) và q2_exploding (bóng bay vỡ): hai kiểu khác hẳn glowField.
import {
  R32, R52, SQ, P45, T, M, SP, SC, PAL, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob, tornBand,
  space, skyDots, roundWin, starDisc, earth, sunArc, orbitBand, nightHills, lightStrip, supernova, glowField, gasCloud, miniSpiral,
  miniEllip, miniGal, balloon, balloonBurst, systems, orion, dayCloud, uid, run,
} from "./kit58.mjs";

const L = "vu-tru-bat-dau-the-nao";
const { W: W3, H: H3 } = R32;
const W45 = P45.W, H45 = P45.H;
const earthAt = (cx, cy, R) => earth({ cx, cy, R, night: false });

// Đoạn 1: thiên hà trôi ra xa, mỗi cái có hai bản mờ hơn phía gần giữa; càng xa giữa bản càng cách rộng; xa nhất ánh đỏ cam.
function drifting(W = W3, H = H3) {
  const cx = W / 2, cy = H / 2;
  const gals = [[200, 0.55, "s"], [150, 0.8, "e"], [-60, 0.62, "s"], [-140, 0.9, "e"], [30, 1.0, "s"], [95, 0.7, "e"]];
  const Rmax = Math.min(W, H) * 0.62;
  let s = miniSpiral(cx, cy, 58, { rot: 20, seed: 3 });
  gals.forEach(([a, d, k], i) => {
    const dist = Rmax * d * (W > H ? 1 : 0.9);
    const ex = Math.cos((a * Math.PI) / 180), ey = Math.sin((a * Math.PI) / 180) * (W > H ? 0.62 : 1);
    const gap = 30 + 70 * d;
    const warm = d > 0.95 ? 0.7 : d > 0.85 ? 0.3 : 0;
    [[2, 0.22], [1, 0.45], [0, 1]].forEach(([k2, op]) => {
      const dd = dist - gap * k2;
      s += miniGal(k, cx + ex * dd, cy + ey * dd * (W > H ? 1.35 : 1), 34, { rot: 30 * i, tilt: 0.7, op, warm, seed: i + 5 });
    });
  });
  return space(W, H, s, { n: 26, seed: 5, avoid: [[cx, cy, 70]] });
}

// Đoạn 2 và q2: bóng bay xanh lam sáu chấm vàng trên nền kem.
const cream = (W, H, body) => docLight(W, H, body, { bg: "#F6EEDC" });
const pair = (W, H, [k1, o1], [k2, o2], { s1 = 1, s2 = 1 } = {}) => {
  const y = H * 0.46;
  return cream(W, H, balloon(W * 0.28, y, k1, { op: o1, spread: s1 }) + balloon(W * 0.7, y, k2, { op: o2, spread: s2 }));
};
const readP2 = () => pair(W3, H3, [120, 0.55], [190, 1]);
const qExpanding = () => pair(SQ.W, SQ.H, [130, 0.55], [200, 1]);
const qShrinking = () => pair(SQ.W, SQ.H, [200, 0.55], [130, 1]);
const qStill = () => pair(SQ.W, SQ.H, [170, 1], [170, 1]);
const qExploding = () => cream(SQ.W, SQ.H, balloonBurst(512, 470, 260));

// Đoạn 3, arrange_hot, Dừng lại nghĩ: lớp sáng đều khắp, không tâm.
const glowFull = (W, H, seed = 21) => doc(W, H, glowField(W, H, { seed }), { bg: M.glowC });
const glowRound = (pal, grains, seed = 21) => roundWin(W3, H3, (cx, cy, r) => glowField(r * 2, r * 2, { seed, x0: cx - r, y0: cy - r, pal, grains }));
const thinkSame = () => roundWin(W3, H3, (cx, cy, r) => glowField(r * 2, r * 2, { seed: 21, x0: cx - r, y0: cy - r }));
const thinkHotter = () => glowRound(["#EAF2F6", "#F6FAFC", "#FFFFFF", "#CFE3EE"], ["#FFFFFF", "#DDEBF5", "#BCD7F0"], 23);
// Nguội dần: dải trắng vàng trên cùng → cam → đỏ sẫm → chàm tối dưới cùng, vài sao xanh lam nhỏ trong vùng tối.
function cooling(x0, y0, W, H, { seed = 31 } = {}) {
  const bands = [["#FFF3CF", 0], ["#F6D27A", 0.2], ["#E8913F", 0.36], ["#B04A2E", 0.5], ["#5A2A33", 0.62], ["#24304A", 0.72], ["#151D2E", 0.84]];
  let s = "";
  bands.forEach(([c, t], i) => { s += gD(P(tornBand(x0 - 10, x0 + W + 10, y0 + H * t, y0 + H + 20, 10, seed + i, 70), c), i ? "paperFlat" : null); });
  const rand = rng(seed);
  let gr = "";
  for (let i = 0; i < 160; i++) { const yy = rand(); if (yy > 0.55) continue; gr += cD(x0 + rand() * W, y0 + yy * H, 1.5 + rand() * 2, "#FFFFFF", ` opacity="${r2(0.5 + rand() * 0.4)}"`); }
  return s + gD(gr, "paperCut");
}
const thinkCooled = () => roundWin(W3, H3, (cx, cy, r) => cooling(cx - r, cy - r, r * 2, r * 2) + starDisc(cx - r * 0.35, cy + r * 0.6, 12, "blue", { halo: 2 }) + starDisc(cx + r * 0.3, cy + r * 0.7, 9, "blue", { halo: 2 }) + starDisc(cx + r * 0.05, cy + r * 0.48, 7, "blue", { halo: 2 }));

// Sáu thẻ Chơi (vuông)
const galaxiesCard = () => space(SQ.W, SQ.H, miniSpiral(360, 430, 170, { rot: -25, tilt: 0.7, seed: 7 }) + miniEllip(700, 650, 130, { rot: 25 }), { n: 34, seed: 41, avoid: [[360, 430, 200], [700, 650, 150]] });
function coolCard() {
  let s = rect(0, 0, SQ.W, SQ.H, "#1A2437");
  const ring = (r, c, sd) => { const rand = rng(sd); const pts = []; for (let i = 0; i < 16; i++) pts.push(at(512, 512, r * (0.88 + rand() * 0.22), i * 22.5)); return gD(pD(blob(pts), c), "paperFlat"); };
  s += ring(560, "#3A2335", 3) + ring(470, "#5A2A33", 4) + ring(370, "#8E3A2C", 5) + ring(260, "#B85A30", 6) + ring(150, "#E2853E", 7);
  const rand = rng(9);
  let gr = "";
  for (let i = 0; i < 220; i++) { const [x, y] = at(512, 512, 520 * Math.sqrt(rand()), rand() * 360); gr += cD(x, y, 1.6 + rand() * 2, "#FBE7C4", ` opacity="${r2(0.35 + rand() * 0.4)}"`); }
  return doc(SQ.W, SQ.H, s + gD(gr, "paperCut"), { bg: "#1A2437" });
}
function sunDiscCard() {
  const cx = 512, cy = 512;
  const discRing = (a, b, w, c, op) => orbitBand({ cx, cy, r: a, ry: b, w, opacity: op, color: c });
  let s = discRing(400, 120, 70, "#C9A77E", 0.55) + discRing(300, 92, 60, "#E8DCC0", 0.6) + discRing(200, 62, 50, "#C9A77E", 0.5);
  s += sunArc({ cx, cy, r: 92, fromDeg: 0, toDeg: 330, rays: 12, rayLen: 0.3, gap: 0.08 });
  const pl = [[300, 92, 30, null], [200, 62, 160, "grey"], [400, 120, 120, "brown"]];
  for (const [a, b, ang, col] of pl) {
    const x = cx + a * Math.cos((ang * Math.PI) / 180), y = cy + b * Math.sin((ang * Math.PI) / 180);
    s += col ? gD(cD(x, y, 22, col === "grey" ? M.greyDeep : "#8E5E36")) + gD(cD(x - 3, y - 3, 17, col === "grey" ? M.grey : "#B9824F"), "paperFlat") : earthAt(x, y, 30);
  }
  return space(SQ.W, SQ.H, s, { n: 22, seed: 43, avoid: [[cx, cy, 440]] });
}
const firstStars = () => space(SQ.W, SQ.H, gasCloud(340, 380, 420, 300, { seed: 5, cols: [[SP.gasLilacDeep, 0.7], [SP.gasLilac, 0.6]] }) + gasCloud(680, 660, 460, 320, { seed: 9, cols: [[SP.gasLilacDeep, 0.7], [SP.gasLilac, 0.6]] }) + starDisc(380, 400, 46, "blue", { halo: 2 }) + starDisc(640, 620, 54, "blue", { halo: 2 }) + starDisc(720, 330, 40, "blue", { halo: 2 }), { n: 22, seed: 45 });
const explodeCard = () => space(SQ.W, SQ.H, supernova(512, 512, 330), { n: 22, seed: 47, avoid: [[512, 512, 400]] });

// q3 lạnh tối (4:5)
function coldCard() {
  let s = "";
  const rand = rng(3);
  for (let i = 0; i < 6; i++) s += gD(ell(rand() * W45, rand() * H45, 160 + rand() * 120, 22 + rand() * 18, "#2A4A6A", ` opacity="0.22" transform="rotate(${r2(-20 + rand() * 40)} 410 512)"`), "paperCut");
  return doc(W45, H45, s, { bg: "#0F1420" });
}
// q3_planets: bản 4:5 của sơ đồ "nhiều sao, mỗi sao có hành tinh" (bài 7 read_p1, sắp lại cho khung dọc)
const SYS3 = [
  { x: 260, y: 230, c: "red", r: 34, orbits: [[100, 0.42, 30, 14, "grey"], [150, 0.42, 200, 17, "brown"]] },
  { x: 590, y: 520, c: "yellow", r: 40, orbits: [[130, 0.4, 150, 18, "blue"]] },
  { x: 250, y: 800, c: "white", r: 34, orbits: [[110, 0.44, 300, 15, "teal"], [160, 0.44, 110, 18, "grey"]] },
];
const planetsCard = () => space(W45, H45, systems(SYS3), { n: 24, seed: 49, avoid: SYS3.map(({ x, y }) => [x, y, 170]) });

// q4 bốn lựa chọn (4:5, khung tròn)
const win45 = (inner, o = {}) => roundWin(W45, H45, (cx, cy, r) => (o.bg ? "" : skyDots(W45, H45, { n: 22, seed: 51, big: 1 })) + inner(cx, cy, r), o);
const q4Galaxies = () => win45((cx, cy, r) => [[-0.5, -0.45, "s"], [0.45, -0.5, "e"], [0, 0, "s"], [-0.55, 0.45, "e"], [0.5, 0.42, "s"]].map(([dx, dy, k], i) => miniGal(k, cx + dx * r, cy + dy * r, 52, { rot: 25 * i, tilt: 0.65, seed: i + 3 })).join(""));
const q4Orion = () => win45((cx, cy, r) => orion(cx, cy, r * 0.92, { size: 19 }));
const q4Planets = () => win45((cx, cy, r) => {
  let s = "";
  [0.38, 0.6, 0.82].forEach((k) => (s += orbitBand({ cx, cy, r: r * k, w: 8, opacity: 0.55, color: M.strip })));
  s += sunArc({ cx, cy, r: 60, fromDeg: 0, toDeg: 330, rays: 12, rayLen: 0.3, gap: 0.08 });
  [[0.38, 210, "#A9A39A", "#7E786F", 16], [0.6, 40, M.blueRock, M.blueRockDeep, 20], [0.82, 130, "#C0643A", "#9A4A2A", 18]].forEach(([k, a, c, d, pr]) => {
    const x = cx + r * k * Math.cos((a * Math.PI) / 180), y = cy + r * k * Math.sin((a * Math.PI) / 180);
    s += gD(cD(x, y, pr, d)) + gD(cD(x - 2, y - 2, pr * 0.82, c), "paperFlat");
  });
  return s;
});
const q4Clouds = () => win45((cx, cy, r) => dayCloud(cx - r * 0.4, cy - r * 0.45, 200, 3) + dayCloud(cx + r * 0.35, cy - r * 0.15, 230, 5) + dayCloud(cx - r * 0.2, cy + r * 0.15, 180, 7) + nightHills(W45, H45, cy + r * 0.5, 7, { amp: 40, c1: M.dayHill, c2: M.dayHillDeep }), { bg: M.daySky });

// q5 bốn lựa chọn (4:5, khung tròn)
const q5Light = () => win45((cx, cy, r) => miniSpiral(cx, cy - r * 0.68, 48, { rot: 20, warm: 0.7, seed: 4 }) + lightStrip(cx, cy - r * 0.68 + 52, cx, cy + r * 0.6 - 48, 12, { seed: 6 }) + earthAt(cx, cy + r * 0.62, 44));
function chair(x, base, s) {
  const legA = poly([[x - s * 0.42, base], [x - s * 0.34, base], [x + s * 0.36, base - s * 0.62], [x + s * 0.28, base - s * 0.62]]);
  const legB = poly([[x + s * 0.34, base], [x + s * 0.42, base], [x - s * 0.28, base - s * 0.62], [x - s * 0.36, base - s * 0.62]]);
  const seat = poly([[x - s * 0.42, base - s * 0.62], [x + s * 0.42, base - s * 0.62], [x + s * 0.38, base - s * 0.54], [x - s * 0.38, base - s * 0.54]]);
  const back = poly([[x + s * 0.28, base - s * 0.62], [x + s * 0.36, base - s * 0.62], [x + s * 0.5, base - s * 1.28], [x + s * 0.42, base - s * 1.28]]);
  const cloth = poly([[x + s * 0.33, base - s * 0.72], [x + s * 0.47, base - s * 1.22], [x + s * 0.14, base - s * 1.2], [x + s * 0.02, base - s * 0.74]]);
  return gD(P(legA, M.chair) + P(back, M.chair)) + gD(P(legB, "#9C7A52") + P(seat, M.chairCloth), "paperFlat") + gD(P(cloth, M.chairCloth), "paperFlat");
}
const q5Watched = () => win45((cx, cy, r) => nightHills(W45, H45, cy + r * 0.35, 3, { amp: 50, c1: "#2A3852", c2: "#111827" }) + chair(cx + 10, cy + r * 0.36, 190));
function cliff(cx, cy, r) {
  const cols = [M.rockA, M.rockB, M.rockC, M.rockD, M.rockB, M.rockA, M.rockC];
  let s = "";
  cols.forEach((c, i) => { s += gD(P(tornBand(cx - r - 10, cx + r + 10, cy - r * 0.45 + i * r * 0.2, cy + r + 20, 12, 30 + i, 60), c), i ? "paperFlat" : "paperE"); });
  return s;
}
const q5Rocks = () => win45((cx, cy, r) => cliff(cx, cy, r), { bg: M.daySky });
function coin(cx, cy, rx, ry, op = 1) {
  const s = gD(ell(cx, cy, rx, ry, M.coinDeep)) + gD(ell(cx - rx * 0.12, cy, rx * 0.86, ry * 0.95, M.coin), "paperFlat") + gD(ell(cx - rx * 0.16, cy, rx * 0.55, ry * 0.68, M.coinLight, ' opacity="0.8"'), "paperCut");
  return op < 1 ? `<g opacity="${op}">${s}</g>` : s;
}
const q5Guess = () => win45((cx, cy) => coin(cx - 80, cy + 30, 60, 120, 0.25) + coin(cx - 40, cy + 15, 90, 124, 0.45) + coin(cx + 20, cy, 50, 128));

// Câu hỏi mở 5:2: hai khung tròn trên nền chàm; trái sao vàng có quầng lõi trắng, phải nhiều thiên hà nhỏ rải xa nhau.
function openQ() {
  const { W, H } = R52;
  const win = (cx, cy, r, inner) => { const id = uid("ow"); return gD(cD(cx, cy, r + 12, "#2E3B55"), "paperLift") + `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${rect(cx - r, cy - r, r * 2, r * 2, "#141C2C")}${inner}</g>`; };
  const left = win(300, 205, 165, starDisc(300, 205, 52, "yellow", { halo: 1.9 }) + gD(cD(300, 205, 20, "#FFFFFF"), "paperCut"));
  const right = win(724, 205, 165, [[-0.55, -0.4, "s"], [0.4, -0.55, "e"], [0.05, 0.05, "s"], [-0.45, 0.5, "e"], [0.55, 0.4, "s"]].map(([dx, dy, k], i) => miniGal(k, 724 + dx * 165, 205 + dy * 165, 22, { rot: 30 * i, seed: i + 2 })).join(""));
  return space(W, H, left + right, { n: 18, seed: 53, avoid: [[300, 205, 190], [724, 205, 190]] });
}

await run([
  [`${L}.learn.read.read_p1`, () => drifting()],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, () => glowFull(W3, H3)],
  [`${L}.learn.read.read_think_cooled`, thinkCooled],
  [`${L}.learn.read.read_think_hotter`, thinkHotter],
  [`${L}.learn.read.read_think_same`, thinkSame],
  [`${L}.arrange.arrange_hot`, () => glowFull(SQ.W, SQ.H, 25)],
  [`${L}.arrange.arrange_galaxies`, galaxiesCard],
  [`${L}.arrange.arrange_cool`, coolCard],
  [`${L}.arrange.arrange_sun_earth`, sunDiscCard],
  [`${L}.arrange.arrange_first_stars`, firstStars],
  [`${L}.arrange.arrange_explode`, explodeCard],
  [`${L}.q2.q2_expanding`, qExpanding],
  [`${L}.q2.q2_shrinking`, qShrinking],
  [`${L}.q2.q2_still`, qStill],
  [`${L}.q2.q2_exploding`, qExploding],
  [`${L}.q3.q3_cold`, coldCard],
  [`${L}.q3.q3_planets`, planetsCard],
  [`${L}.q4.q4_galaxies`, q4Galaxies],
  [`${L}.q4.q4_constellation`, q4Orion],
  [`${L}.q4.q4_planets`, q4Planets],
  [`${L}.q4.q4_clouds`, q4Clouds],
  [`${L}.q5.q5_light`, q5Light],
  [`${L}.q5.q5_watched`, q5Watched],
  [`${L}.q5.q5_rocks`, q5Rocks],
  [`${L}.q5.q5_guess`, q5Guess],
  [`${L}.open_response.open`, openQ],
], "sk103-58");
