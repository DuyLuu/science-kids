// SK-103 (designer bài 5–8, 03/12): hình giấy cắt bài 6 "Năm ánh sáng: nhìn sao là nhìn quá khứ"
// (content/scientist/cac-vi-sao-va-vu-tru/06-nam-anh-sang.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai6.mjs [--repo] [lọc]
// Mẫu "ánh sáng đi" (lightStrip, kit58) dùng chung với bài 8 q5. Ngôi sao đỏ cam (Bê-tên-giơ) = SC.red của kit14.
import {
  R32, R52, SQ, P45, Q43, T, M, SP, SC, PAL, K, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  space, skyDots, roundWin, starDisc, earth, sunArc, orbitBand, nightHills, lightStrip, supernova, gasCloud, fullMoon, uid, torch, run,
} from "./kit58.mjs";

const L = "nam-anh-sang";
const { W: W3, H: H3 } = R32;
const W45 = P45.W, H45 = P45.H;
const ED = { night: false }; // Trái Đất sáng trọn (bộ mảnh chung Discoverer #7, không châu lục thật)
const earthAt = (cx, cy, R) => earth({ cx, cy, R, ...ED });

// Trăng khuyết mảnh trên trời (cắt bằng một đĩa màu trời đè lệch).
function crescent(cx, cy, r, sky = SP.space, dir = -1) {
  return gD(cD(cx, cy, r, PAL.moonLit), "paperFlat") + gD(cD(cx + dir * r * 0.42, cy - r * 0.18, r * 0.92, sky), "paperCut");
}
// Đồi tối ở đáy khung tròn
const hillsIn = (W, H, cy, r, seed = 6) => nightHills(W, H, cy + r * 0.52, seed, { amp: 30, c1: "#2A3852", c2: "#111827" });
// Khung tròn có đồi; r nhỏ hơn mặc định để ảnh 3:2 cắt về 4:5 (q5_past) vẫn trọn vòng.
const hillWin = (W, H, inner, { r = null, seed = 6 } = {}) => roundWin(W, H, (cx, cy, rr) => skyDots(W, H, { n: 26, seed: 11, big: 1 }) + inner(cx, cy, rr) + hillsIn(W, H, cy, rr, seed), { r });

// ---------------------------------------------------------------------------
// Đoạn 1: một dải sáng vàng nhạt rất mảnh quấn nhiều vòng quanh Trái Đất như cuộn chỉ, vòng ngoài mờ dần.
function ribbonEarth() {
  const cx = W3 / 2, cy = H3 / 2, R = 118;
  let rings = "";
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = R + 46 + i * 17, b = (R + 46 + i * 17) * 0.4, rot = -14 + i * 4.5, w = 6;
    const e = (aa, bb) => `M${r2(cx - aa)} ${r2(cy)} A${r2(aa)} ${r2(bb)} 0 1 0 ${r2(cx + aa)} ${r2(cy)} A${r2(aa)} ${r2(bb)} 0 1 0 ${r2(cx - aa)} ${r2(cy)} Z`;
    const op = 1 - (i / n) * 0.75;
    rings += `<g transform="rotate(${r2(rot)} ${cx} ${cy})" opacity="${r2(op)}">${pD(`${e(a + w / 2, b + w / 2)} ${e(a - w / 2, b - w / 2)}`, SC.yellow.light, ' fill-rule="evenodd"')}</g>`;
  }
  // nửa sau các vòng nằm dưới Trái Đất, nửa trước đè lên: cắt bằng clip nửa dưới
  const id = uid("front");
  const back = gD(rings, "paperFlat");
  const front = `<defs><clipPath id="${id}"><rect x="0" y="${cy}" width="${W3}" height="${H3 - cy}"/></clipPath></defs><g clip-path="url(#${id})">${gD(rings, "paperFlat")}</g>`;
  return space(W3, H3, back + earthAt(cx, cy, R) + front, { n: 34, seed: 5, avoid: [[cx, cy, 300]] });
}

// Đoạn 2: Mặt Trời ở mép trái, Trái Đất mép phải, Mặt Trăng cạnh Trái Đất; dải dài Mặt Trời→Trái Đất, dải rất ngắn Mặt Trăng→Trái Đất.
function sunMoonStrips() {
  const ex = 850, ey = 290, ER = 70;
  let s = sunArc({ cx: -140, cy: 330, r: 300, fromDeg: -55, toDeg: 55, rays: 7 });
  s += lightStrip(190, 300, ex - ER - 6, ey + 6, 22, { seed: 3 });
  const mx = 818, my = 520, mr = 26;
  s += lightStrip(mx, my - mr - 4, ex - 22, ey + ER + 2, 14, { seed: 5 });
  s += earthAt(ex, ey, ER) + fullMoon(mx, my, mr);
  return space(W3, H3, s, { n: 26, seed: 9, avoid: [[0, 330, 340], [ex, ey, 110], [mx, my, 60]] });
}

// Đoạn 3: sao đỏ nhỏ mép trái, Trái Đất nhỏ mép phải, dải kem rất dài chia bốn đoạn bởi ba khấc.
function longStrip(W, H, { x0 = 120, y0 = H / 2, x1 = W - 120, y1 = H / 2, star = "red", sr = 26, er = 44, notches = 3, seed = 7 } = {}) {
  let s = starDisc(x0, y0, sr, star, { halo: 2 });
  s += lightStrip(x0 + sr * 1.3, y0 + (y1 - y0) * 0.02, x1 - er - 6, y1, 16, { notches, seed });
  s += earthAt(x1, y1, er);
  return space(W, H, s, { n: 34, seed: seed + 2, avoid: [[x0, y0, 90], [x1, y1, 80]] });
}

// Đoạn 4: sao đỏ cam rất to mép trái, Trái Đất nhỏ mép phải, đốm sáng đỏ cam nhỏ trên dải gần Trái Đất.
function oldLight() {
  const y = H3 / 2 + 10;
  let s = starDisc(40, y, 190, "red", { halo: 1.35, wobble: 0.05, seed: 3 });
  s += lightStrip(250, y, 870, y, 16, { seed: 11 });
  s += gD(cD(760, y, 26, SC.red.halo, ' opacity="0.35"'), "paperCut") + gD(cD(760, y, 15, SC.red.face)) + gD(cD(757, y - 3, 7, SC.red.light), "paperCut");
  s += earthAt(930, y, 46);
  return space(W3, H3, s, { n: 26, seed: 13, avoid: [[40, y, 290], [930, y, 80]] });
}

// Khung ảnh cũ: viền giấy nâu nhạt mép sờn, lớp ngả màu trong mờ.
function oldFrame(cx, cy, w, h, seed = 3) {
  const rand = rng(seed);
  const edge = (x0, y0, x1, y1, n) => Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n + (rand() - 0.5) * 6, y0 + ((y1 - y0) * i) / n + (rand() - 0.5) * 6]);
  const o = [...edge(cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2, 10), ...edge(cx + w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 8).slice(1), ...edge(cx + w / 2, cy + h / 2, cx - w / 2, cy + h / 2, 10).slice(1), ...edge(cx - w / 2, cy + h / 2, cx - w / 2, cy - h / 2, 8).slice(1, -1)];
  const t = 26;
  const inner = `M${r2(cx - w / 2 + t)} ${r2(cy - h / 2 + t)} L${r2(cx - w / 2 + t)} ${r2(cy + h / 2 - t)} L${r2(cx + w / 2 - t)} ${r2(cy + h / 2 - t)} L${r2(cx + w / 2 - t)} ${r2(cy - h / 2 + t)} Z`;
  return gD(rect(cx - w / 2 + t, cy - h / 2 + t, w - 2 * t, h - 2 * t, M.frameOld, ' opacity="0.42"'), "paperCut") +
    gD(pD(poly(o) + " " + inner, M.frameOld, ' fill-rule="evenodd"'), "paperLift") +
    gD(rect(cx - w / 2 + 8, cy - h / 2 + 8, w * 0.35, 6, M.frameOldLight, ' opacity="0.8"') + rect(cx + w / 2 - 70, cy + h / 2 - 14, 52, 6, M.frameOldDeep, ' opacity="0.7"'), "paperCut");
}

// Ba lựa chọn Dừng lại nghĩ (3:2, khung tròn r 0,36 H để cắt 4:5 vẫn trọn), cùng đồi, cùng ngôi sao đỏ cam.
const TR = H3 * 0.36;
const SX = (cx) => cx + 12, SY = (cy, r) => cy - r * 0.18, SR = 30;
const thinkThen = (W = W3, H = H3, r = TR) => hillWin(W, H, (cx, cy, rr) => starDisc(SX(cx), SY(cy, rr), SR, "red", { halo: 1.8 }) + oldFrame(SX(cx), SY(cy, rr), rr * 0.95, rr * 0.82), { r });
const thinkNow = (W = W3, H = H3, r = TR) => hillWin(W, H, (cx, cy, rr) => starDisc(SX(cx), SY(cy, rr), SR, "red", { halo: 1.9 }) + crescent(cx - rr * 0.55, cy - rr * 0.5, rr * 0.13), { r });
const thinkFuture = () => hillWin(W3, H3, (cx, cy, rr) => supernova(SX(cx), SY(cy, rr), rr * 0.52), { r: TR });

// ---------------------------------------------------------------------------
// Năm thẻ Chơi (vuông, cùng nền chàm, cảnh ở giữa)
const C = 512;
function shortRays(cx, cy, r0, r1, n, w, seed) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + 12;
    const [x0, y0] = at(cx, cy, r0, a), [x1, y1] = at(cx, cy, r1, a);
    s += lightStrip(x0, y0, x1, y1, w, { seed: seed + i });
  }
  return s;
}
const shine = () => space(SQ.W, SQ.H, shortRays(C, C, 190, 330, 8, 18, 3) + starDisc(C, C, 120, "yellow", { halo: 1.45 }), { n: 22, seed: 21, avoid: [[C, C, 360]] });
const change = () => space(SQ.W, SQ.H, starDisc(C, C, 250, "red", { halo: 1.25, wobble: 0.07, seed: 7 }), { n: 22, seed: 21, avoid: [[C, C, 330]] });
const see = () => space(SQ.W, SQ.H, starDisc(C, 400, 80, "yellow", { halo: 1.7 }) + nightHills(SQ.W, SQ.H, 800, 4, { amp: 60, c1: "#2A3852", c2: "#111827" }), { n: 22, seed: 21, avoid: [[C, 400, 160]] });
const travel = () => space(SQ.W, SQ.H, lightStrip(110, 880, 910, 150, 20, { seed: 4 }) + gD(cD(C, C - 6, 34, SC.yellow.halo, ' opacity="0.4"'), "paperCut") + gD(cD(C, C - 6, 20, SC.yellow.face)) + gD(cD(C - 5, C - 11, 8, SC.yellow.light), "paperCut"), { n: 26, seed: 21, avoid: [] });
const arrive = () => space(SQ.W, SQ.H, lightStrip(80, 120, 700, 700, 20, { seed: 5 }) + earthAt(780, 780, 130), { n: 22, seed: 21, avoid: [[780, 780, 190]] });

// q2 bốn thẻ từ (vuông, cùng nền chàm)
const lyCard = () => longStrip(SQ.W, SQ.H, { x0: 170, y0: 250, x1: 800, y1: 790, sr: 36, er: 80, seed: 21 });
function yearsCard() {
  let s = orbitBand({ cx: C, cy: C, r: 330, w: 14, ry: 250, opacity: 0.55 });
  s += sunArc({ cx: C, cy: C, r: 90, fromDeg: 0, toDeg: 330, rays: 12, rayLen: 0.3, gap: 0.08 });
  s += earthAt(C + 330 * Math.cos(Math.PI * 0.2), C + 250 * Math.sin(Math.PI * 0.2), 62);
  return space(SQ.W, SQ.H, s, { n: 22, seed: 23, avoid: [[C, C, 420]] });
}
function kmCard() {
  const hz = 560;
  let s = gD(rect(-10, hz, SQ.W + 20, SQ.H - hz + 10, M.ground));
  s += gD(rect(-10, hz, SQ.W + 20, 30, "#6E5C47"), "paperFlat");
  s += gD(pD(poly([[C - 16, hz], [C + 16, hz], [C + 330, SQ.H + 10], [C - 330, SQ.H + 10]]), M.road));
  s += gD(pD(poly([[C - 4, hz + 6], [C + 4, hz + 6], [C + 40, SQ.H + 10], [C - 40, SQ.H + 10]]), "#ECE3CC", ' opacity="0.65"'), "paperCut");
  // cột mốc trắng đỏ không chữ
  const px = 800, pb = 880;
  s += gD(P(`M${px - 48} ${pb} L${px - 48} ${pb - 190} Q${px - 48} ${pb - 250} ${px} ${pb - 250} Q${px + 48} ${pb - 250} ${px + 48} ${pb - 190} L${px + 48} ${pb} Z`, "#F1EADB"));
  s += gD(P(`M${px - 48} ${pb - 175} L${px - 48} ${pb - 190} Q${px - 48} ${pb - 250} ${px} ${pb - 250} Q${px + 48} ${pb - 250} ${px + 48} ${pb - 190} L${px + 48} ${pb - 175} Z`, T.do_son), "paperFlat");
  s += gD(rect(px - 60, pb - 6, 120, 16, "#B9AE98"), "paperFlat");
  return space(SQ.W, SQ.H, s, { n: 18, seed: 25, avoid: [[C, 900, 500]] });
}
function degCard() {
  const x = C, top = 160, bot = 760, w = 70;
  let s = gD(rect(x - w / 2 - 14, top - 14, w + 28, bot - top + 28, M.thermoDeep, ` rx="${(w + 28) / 2}"`));
  s += gD(rect(x - w / 2, top, w, bot - top, M.thermo, ` rx="${w / 2}"`), "paperFlat");
  s += gD(cD(x, bot + 40, 92, M.thermoDeep)) + gD(cD(x, bot + 40, 78, M.thermo), "paperFlat");
  s += gD(rect(x - 14, 380, 28, bot - 340, T.do_son, ' rx="14"') + cD(x, bot + 40, 56, T.do_son), "paperFlat");
  s += gD(cD(x - 18, bot + 22, 14, "#C8644D"), "paperCut");
  return space(SQ.W, SQ.H, s, { n: 22, seed: 27, avoid: [[x, 500, 260]] });
}

// q3 bốn lựa chọn (4:5, cùng khung tròn, cùng ngôi sao vàng)
const win45 = (inner) => roundWin(W45, H45, (cx, cy, r) => skyDots(W45, H45, { n: 22, seed: 31, big: 1 }) + inner(cx, cy, r));
const q3Far = () => win45((cx, cy, r) => starDisc(cx - r * 0.62, cy, 46, "yellow", { halo: 1.6 }) + lightStrip(cx - r * 0.62 + 60, cy, cx + r * 0.6 - 38, cy, 14, { seed: 3 }) + earthAt(cx + r * 0.62, cy, 34));
const q3Old = () => win45((cx, cy, r) => `<g opacity="0.55">${gasCloud(cx - r * 0.58, cy, 120, 100, { seed: 5 })}</g>` + `<g opacity="0.7">${starDisc(cx, cy, 52, "yellow", { halo: 1.5 })}</g>` + starDisc(cx + r * 0.55, cy, 92, "red", { halo: 1.25, wobble: 0.06 }));
function hourglass(cx, cy, h) {
  const w = h * 0.55;
  let s = gD(rect(cx - w * 0.62, cy - h / 2 - 22, w * 1.24, 24, "#9C7A52", ' rx="6"') + rect(cx - w * 0.62, cy + h / 2 - 2, w * 1.24, 24, "#9C7A52", ' rx="6"'));
  const glass = `M${cx - w / 2} ${cy - h / 2} L${cx + w / 2} ${cy - h / 2} Q${cx + w / 2} ${cy - h * 0.12} ${cx + 8} ${cy} Q${cx + w / 2} ${cy + h * 0.12} ${cx + w / 2} ${cy + h / 2} L${cx - w / 2} ${cy + h / 2} Q${cx - w / 2} ${cy + h * 0.12} ${cx - 8} ${cy} Q${cx - w / 2} ${cy - h * 0.12} ${cx - w / 2} ${cy - h / 2} Z`;
  s += gD(P(glass, "#F3EBD6", ' opacity="0.92"'), "paperFlat");
  s += gD(P(poly([[cx - w * 0.36, cy - h * 0.2], [cx + w * 0.36, cy - h * 0.2], [cx + 4, cy - 4], [cx - 4, cy - 4]]), "#E0B865") + rect(cx - 2.5, cy - 4, 5, h * 0.36, "#E0B865") + P(poly([[cx - w * 0.44, cy + h / 2 - 4], [cx + w * 0.44, cy + h / 2 - 4], [cx, cy + h * 0.22]]), "#E0B865"), "paperCut");
  return s;
}
const q3Shine = () => win45((cx, cy, r) => starDisc(cx - r * 0.28, cy, 70, "yellow", { halo: 1.6 }) + hourglass(cx + r * 0.42, cy + 10, 230));
const q3Bright = () => win45((cx, cy, r) => starDisc(cx - r * 0.42, cy, 50, "yellow", { halo: 2.7, haloOp: 1.6 }) + starDisc(cx + r * 0.45, cy, 50, "yellow", { halo: 1.2, haloOp: 0.5 }));

// q5 ba lựa chọn mới (4:5, khung tròn, đồi, ngôi sao đỏ cam)
const q5Steady = () => hillWin(W45, H45, (cx, cy, r) => starDisc(cx, cy - r * 0.2, 58, "red", { halo: 1.8 }));
const q5Tonight = () => hillWin(W45, H45, (cx, cy, r) => starDisc(cx + r * 0.1, cy - r * 0.25, 54, "red", { halo: 1.7 }) + lightStrip(cx + r * 0.1 - 6, cy - r * 0.25 + 92, cx + r * 0.1 - 6, cy - r * 0.25 + 150, 14, { seed: 4 }) + crescent(cx - r * 0.5, cy - r * 0.55, r * 0.11));
const q5Close = () => hillWin(W45, H45, (cx, cy, r) => starDisc(cx, cy + r * 0.05, r * 0.42, "red", { halo: 1.22, wobble: 0.05 }));

// Câu hỏi mở 5:2: trời đêm trên đồi tối, sao vàng góc trên, dải sáng rất mảnh mờ chéo xuống đỉnh đồi.
function openQ() {
  const { W, H } = R52;
  const hills = nightHills(W, H, 330, 9, { amp: 50, c1: "#2A3852", c2: "#111827" });
  return space(W, H, lightStrip(180, 90, 640, 300, 8, { op: 0.55, seed: 9 }) + starDisc(150, 78, 26, "yellow", { halo: 1.8 }) + hills, { n: 26, seed: 33, avoid: [[150, 78, 70]] });
}

// Từ "instant": phòng tối tường kem, đèn pin trên bàn gỗ nhạt chiếu một vệt sáng tròn lên tường.
function instant() {
  const { W, H } = Q43, top = 560;
  let s = rect(0, 0, W, H, "#8C826F"); // tường kem trong phòng tối
  s += gD(rect(-10, top, W + 20, 40, C_WOOD.light)) + gD(rect(-10, top + 40, W + 20, H, C_WOOD.base)) + gD(rect(-10, top + 40 + 90, W + 20, H, C_WOOD.deep), "paperFlat");
  // chùm sáng trong mờ từ đầu đèn tới vệt
  s += gD(pD(poly([[330, 500], [330, 540], [640, 400], [600, 150]]), M.beam, ' opacity="0.28"'), "paperCut");
  s += gD(ell(650, 270, 150, 138, M.patch, ' opacity="0.55"'), "paperFlat") + gD(ell(650, 270, 112, 104, "#FBF0C6"), "paperFlat");
  s += torch(310, 520, 210, -100);
  return docLight(W, H, s, { bg: "#8C826F" });
}
const C_WOOD = { light: "#D6B486", base: "#C49A68", deep: "#A97B4E" };

await run([
  [`${L}.learn.read.read_p1`, ribbonEarth],
  [`${L}.learn.read.read_p2`, sunMoonStrips],
  [`${L}.learn.read.read_p3`, () => longStrip(W3, H3, { sr: 26, er: 44, seed: 7 })],
  [`${L}.learn.read.read_p4`, oldLight],
  [`${L}.learn.read.read_think_then`, () => thinkThen()],
  [`${L}.learn.read.read_think_now`, () => thinkNow()],
  [`${L}.learn.read.read_think_future`, thinkFuture],
  [`${L}.arrange.arrange_shine`, shine],
  [`${L}.arrange.arrange_change`, change],
  [`${L}.arrange.arrange_see`, see],
  [`${L}.arrange.arrange_travel`, travel],
  [`${L}.arrange.arrange_arrive`, arrive],
  [`${L}.q2.q2_light_years`, lyCard],
  [`${L}.q2.q2_years`, yearsCard],
  [`${L}.q2.q2_kilometres`, kmCard],
  [`${L}.q2.q2_degrees`, degCard],
  [`${L}.q3.q3_far`, q3Far],
  [`${L}.q3.q3_old`, q3Old],
  [`${L}.q3.q3_shine`, q3Shine],
  [`${L}.q3.q3_bright`, q3Bright],
  [`${L}.q5.q5_not_exploded`, q5Steady],
  [`${L}.q5.q5_tonight`, q5Tonight],
  [`${L}.q5.q5_close`, q5Close],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.instant`, instant],
], "sk103-58");
