// SK-096 (designer 03/12, lượt 6): bộ mảnh giấy cắt và máy xuất cho bài 1–4 của Discoverer #12
// "Ánh sáng, bóng và cầu vồng" (bai1.mjs, bai3.mjs, bai4.mjs; bài 2 không có hình vẽ mới).
// Designer bài 5–8 dùng kit riêng; không sửa file này từ đó.
// Dùng lại mảnh của Scientist "Hệ Mặt Trời và trọng lực" (../he-mat-troi-va-trong-luc/scene.mjs: bộ lọc giấy nền
// sáng, Mặt Trời, mép giấy xé) và Discoverer #11 (../cay-song-the-nao/kit15.mjs: lá, dải thuôn). Không sửa các file đó.
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG).
// Đường đi của ánh sáng: dải giấy mảnh vàng hoè thẳng, hai đầu bằng, không đầu mũi tên; hoặc một chấm sáng vàng hoè
// đổi chỗ giữa các khung cùng cảnh (như chấm nước của #11).
// Chạy:  node design/illustrations/anh-sang-bong-va-cau-vong/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/anh-sang-bong-va-cau-vong/svg/, JPEG vào content/images/own/anh-sang-bong-va-cau-vong/
//   không --repo: <tmpdir>/sk096-14-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { leaf, leafShape, taperRibbon, sampleCurve } from "../cay-song-the-nao/kit15.mjs";

export { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, sunSky, leaf, leafShape, taperRibbon, sampleCurve };

// Khung Discoverer (tools/content-cli/image-slots.json › discoverer): ô Học 1:1 · thẻ xếp thứ tự dọc (bản #11: 768×1024) ·
// hình câu hỏi, thẻ từ 4:3 · lựa chọn 2–3 thẻ 5:2 · thẻ Chơi, thẻ ráp 1:1 · nền bảng stack/cycle 5:6.
export const SQ = { W: 1024, H: 1024 };
export const CARD = { W: 768, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const R52 = { W: 1024, H: 410 };
export const BG56 = { W: 860, H: 1032 };

/** Màu thêm: token style E hoặc màu tự nhiên dịu gần bảng (ghi pha gì). */
export const K = {
  sky: C.sky,
  skyPale: mix(C.sky, T.giay, 0.45),
  grass: C.grass,
  grassTop: C.grassTop,
  grassDeep: C.grassDeep,
  hedge: C.hedge,
  // dải sáng, chấm sáng: vàng hoè; quầng giấy sáng
  light: T.vang_hoe,
  lightCore: "#F7DD94", // vang_hoe_light pha giấy
  halo: T.giay,
  // ếch xanh: lá tre pha vàng hoè cho dịu
  frog: "#6E9A45",
  frogDeep: "#4F7A38",
  frogLight: "#9DBA6E",
  frogBelly: "#E3DDA4", // giấy ngả vàng nhạt
  eyeGold: "#D9A441", // vàng hoè dịu
  pupil: T.than_tre,
  // hoa đỏ son
  petal: T.do_son,
  petalDeep: "#6E2216",
  petalLight: "#C8644D",
  flowerMid: T.vang_hoe,
  stem: "#6F9A45",
  stemDeep: "#4F7A38",
  // chạng vạng: chàm pha đỏ son và giấy (tím nhạt)
  dusk: "#C7B7CF",
  duskHigh: "#A99CC0",
  duskLow: "#E6CDB9", // ráng chiều nhạt: đỏ son rất nhạt pha giấy
  duskGrass: "#7C8F5A",
  duskGrassDeep: "#5E7046",
  duskHill: "#8C8AA6",
  // cú nâu
  owl: "#8A6440",
  owlDeep: "#5F4329",
  owlLight: "#B48A5E",
  owlFace: "#D9C29A",
  owlFaceDeep: "#BFA478",
  // chuột xám
  mouse: "#8F8A86",
  mouseDeep: "#6B6662",
  mouseLight: "#B3ADA6",
  mouseEar: "#D9A9A0", // hồng phớt: đỏ son rất nhạt
  // đá xám, gỗ
  rock: "#9A9690",
  rockDeep: "#77736D",
  rockLight: "#B8B3AA",
  bark: C.bark,
  barkDeep: C.barkDeep,
  barkLight: "#8E6A48",
  wood: "#C9A574", // lõi gỗ sáng
  woodDark: "#3A3029", // lòng gỗ tối: than tre pha nâu
  // rừng mưa
  canopy: "#7FAE4E",
  canopyLight: "#A9C870",
  canopyDeep: "#5C8A3C",
  mid: "#4F7A38",
  midDeep: "#3E6430",
  under: "#3B5A34",
  underDeep: "#2E4A2A",
  floor: "#4A3626",
  floorDeep: "#36281D",
  litter: "#6E4D31",
  litterLight: "#8A6440",
  vine: "#5F8445",
  // nền đất trống (bài 4)
  ground: "#C9A97C", // nâu nhạt: giấy lõm pha nâu đất
  groundDeep: "#A9875B",
  ice: "#D8E6EA", // giấy xanh rất nhạt: chàm pha giấy
  iceDeep: "#B4CAD2",
  iceLight: T.giay,
  shell: "#8A5A36",
  shellDeep: "#5F3B22",
  shellLight: "#B07A4E",
};

// ---------------------------------------------------------------------------
// Ánh sáng

/** Dải sáng thẳng từ A tới B: giấy vàng hoè mảnh, lõi vàng nhạt, hai đầu bằng (không mũi tên). */
export function lightBand(A, B, w = 16, { start = 0, end = 0, opacity = 0.95 } = {}) {
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const a = [A[0] + ux * start, A[1] + uy * start], b = [B[0] - ux * end, B[1] - uy * end];
  const band = (ww) => poly([[a[0] + (nx * ww) / 2, a[1] + (ny * ww) / 2], [b[0] + (nx * ww) / 2, b[1] + (ny * ww) / 2], [b[0] - (nx * ww) / 2, b[1] - (ny * ww) / 2], [a[0] - (nx * ww) / 2, a[1] - (ny * ww) / 2]]);
  return g(P(band(w), K.light, ` opacity="${opacity}"`), "paperFlat") + g(P(band(w * 0.36), K.lightCore), "paperCut");
}

/** Chấm sáng vàng hoè: quầng giấy sáng, đĩa vàng hoè, lõi vàng nhạt, đốm sáng nhỏ. */
export function lightDot(x, y, r) {
  let s = g(circ(x, y, r * 2.0, K.halo, ' opacity="0.7"'), "paperCut");
  s += g(circ(x, y, r * 1.28, K.halo) + circ(x, y, r, K.light), "paperE");
  s += g(circ(x - r * 0.12, y - r * 0.12, r * 0.6, K.lightCore) + circ(x - r * 0.34, y - r * 0.36, r * 0.2, T.giay), "paperCut");
  return s;
}

/** Dải nắng rộng trong mờ (chùm nắng thẳng) từ đoạn [A1,A2] tới đoạn [B1,B2]. */
export function shaft(A1, A2, B2, B1, { color = "#F7E6A6", opacity = 0.55 } = {}) {
  return g(P(poly([A1, A2, B2, B1]), color, ` opacity="${opacity}"`), "paperCut");
}

// ---------------------------------------------------------------------------
// Con vật, cây

/** Ếch xanh ngồi nhìn nghiêng, quay sang trái (dir = -1) hoặc phải (dir = 1). (x, y) chân, s cỡ (1 ≈ thân dài 300). Trả về { svg, eye: [x, y, r] }. */
export function frog(x, y, s = 1, dir = -1) {
  const X = (dx) => x + dir * -1 * dx * s; // dx > 0 về phía sau lưng
  const Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  // chân sau gập (đùi to)
  const foot = blob([pt(-10, -4), pt(60, -14), pt(130, -8), pt(140, 6), pt(-6, 8)]);
  // thân: giọt nghiêng, đầu thấp phía trước
  const body = blob([pt(-120, -40), pt(-70, -120), pt(10, -150), pt(100, -130), pt(150, -70), pt(120, -10), pt(20, 0), pt(-80, -10)]);
  const belly = blob([pt(-100, -36), pt(-40, -60), pt(40, -44), pt(80, -12), pt(10, -4), pt(-70, -12)]);
  const head = blob([pt(-150, -70), pt(-120, -120), pt(-60, -140), pt(-20, -110), pt(-40, -60), pt(-110, -40)]);
  const thigh = blob([pt(30, -30), pt(70, -100), pt(140, -96), pt(150, -36), pt(100, -6)]);
  const arm = blob([pt(-78, -52), pt(-48, -50), pt(-60, -4), pt(-86, 0)]);
  const hand = ell(X(-80), Y(0), 26 * s, 9 * s, K.frogDeep);
  const eyeC = pt(-82, -136), er = 30 * s;
  let svg = "";
  svg += g(P(foot, K.frogDeep), "paperFlat");
  svg += g(P(body, K.frog));
  svg += g(P(belly, K.frogBelly), "paperCut");
  svg += g(P(head, K.frog), "paperCut");
  svg += g(P(thigh, K.frogDeep), "paperE") + g(P(blob([pt(40, -34), pt(76, -92), pt(130, -88), pt(140, -40), pt(100, -14)]), K.frogLight), "paperCut");
  svg += g(P(arm, K.frogDeep) + hand, "paperFlat");
  // đốm lưng
  for (const [dx, dy, rr] of [[30, -120, 12], [70, -104, 9], [0, -96, 8]]) svg += g(ell(X(dx), Y(dy), rr * s, rr * 0.7 * s, K.frogDeep), "paperCut");
  // mắt nổi trên đầu: gò xanh, tròng vàng, con ngươi ngang than tre
  svg += g(circ(eyeC[0], eyeC[1] + 4 * s, er * 1.25, K.frog), "paperE");
  svg += g(circ(eyeC[0], eyeC[1], er, K.eyeGold), "paperFlat");
  svg += g(ell(eyeC[0] + dir * 3 * s, eyeC[1], er * 0.62, er * 0.4, K.pupil), "paperCut");
  // miệng: dải mảnh sẫm
  svg += g(P(poly([pt(-150, -74), pt(-60, -66), pt(-60, -62), pt(-148, -70)]), K.frogDeep), "paperCut");
  return { svg, eye: [eyeC[0], eyeC[1], er] };
}

/** Bông hoa đỏ (kiểu anh túc) trên thân có hai lá. (x, base) gốc; h cao; r bán kính hoa. Trả về { svg, head: [x, y, r] }. */
export function redFlower(x, base, h, r, { lean = 0.06 } = {}) {
  const top = [x + h * lean, base - h];
  const pts = [[x, base + 4], [x + h * lean * 0.2, base - h * 0.4], [x + h * lean * 0.6, base - h * 0.75], top];
  let svg = g(P(taperRibbon(pts, 12, 8), K.stem), "paperFlat");
  const c = sampleCurve(pts, { per: 16 });
  const pAt = (t) => c[Math.floor(t * (c.length - 1))];
  const l1 = pAt(0.35), l2 = pAt(0.55);
  svg += leaf(l1[0], l1[1], 200, h * 0.32, h * 0.1, { col: K.stem, deep: K.stemDeep });
  svg += leaf(l2[0], l2[1], -25, h * 0.3, h * 0.09, { col: K.stem, deep: K.stemDeep });
  const [hx, hy] = top;
  // cánh: bốn cánh tròn nhìn hơi nghiêng, hai lớp
  let back = "", front = "";
  for (const [a, k] of [[-150, 1], [-30, 1], [-90, 1.05], [150, 0.9], [30, 0.9]]) {
    const [px, py] = at(hx, hy, r * 0.5, a);
    back += circ(px + 3, py + 4, r * 0.62 * k, K.petalDeep);
    front += circ(px, py, r * 0.58 * k, a === -90 ? K.petalLight : K.petal);
  }
  svg += g(back, "paperE") + g(front, "paperFlat");
  svg += g(circ(hx, hy - r * 0.05, r * 0.26, T.than_tre) + circ(hx, hy - r * 0.08, r * 0.14, K.flowerMid), "paperCut");
  return { svg, head: [hx, hy, r] };
}

/** Cú nâu đậu, nhìn sang phải. (x, y) chân trên cành; s cỡ (1 ≈ cao 260). */
export function owl(x, y, s = 1, { dir = 1 } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // đuôi
  svg += g(P(poly([pt(-24, -20), pt(24, -20), pt(14, 40), pt(-14, 40)]), K.owlDeep), "paperFlat");
  // thân
  svg += g(P(blob([pt(0, -250), pt(62, -220), pt(78, -120), pt(52, -20), pt(0, 0), pt(-52, -20), pt(-78, -120), pt(-62, -220)]), K.owl));
  // ngực sáng có vằn
  svg += g(P(blob([pt(4, -150), pt(46, -120), pt(42, -40), pt(6, -14), pt(-30, -40), pt(-36, -120)]), K.owlLight), "paperCut");
  let bars = "";
  for (const [dy, w] of [[-110, 40], [-86, 46], [-62, 42], [-40, 30]]) bars += P(poly([pt(-w / 2 + 6, dy), pt(w / 2 + 6, dy - 4), pt(w / 2 + 4, dy + 3), pt(-w / 2 + 4, dy + 7)]), K.owl);
  svg += g(bars, "paperCut");
  // cánh gập phía người xem
  svg += g(P(blob([pt(-70, -190), pt(-30, -170), pt(-22, -80), pt(-40, -14), pt(-74, -40), pt(-84, -130)]), K.owlDeep), "paperFlat");
  // tai túm
  svg += g(P(poly([pt(-50, -228), pt(-34, -280), pt(-18, -236)]), K.owlDeep) + P(poly([pt(18, -236), pt(40, -282), pt(54, -226)]), K.owlDeep), "paperFlat");
  // đĩa mặt
  svg += g(P(blob([pt(-50, -238), pt(0, -226), pt(50, -238), pt(58, -190), pt(30, -160), pt(0, -168), pt(-30, -160), pt(-58, -190)]), K.owlFaceDeep), "paperFlat");
  svg += g(circ(X(-24), Y(-200), 30 * s, K.owlFace) + circ(X(28), Y(-200), 30 * s, K.owlFace), "paperCut");
  // mắt nhìn sang phải: tròng vàng, con ngươi lệch về phía nhìn
  svg += g(circ(X(-24), Y(-200), 19 * s, K.eyeGold) + circ(X(28), Y(-200), 19 * s, K.eyeGold), "paperFlat");
  svg += g(circ(X(-17), Y(-200), 10 * s, K.pupil) + circ(X(35), Y(-200), 10 * s, K.pupil), "paperCut");
  // mỏ
  svg += g(P(poly([pt(-2, -186), pt(10, -186), pt(4, -166)]), mix(K.eyeGold, K.owlDeep, 0.4)), "paperCut");
  // chân bám cành
  svg += g(ell(X(-18), Y(-4), 14 * s, 8 * s, K.eyeGold) + ell(X(18), Y(-4), 14 * s, 8 * s, K.eyeGold), "paperCut");
  return svg;
}

/** Chuột xám ngồi nhìn nghiêng; dir = -1 quay mặt sang trái. (x, y) chân; s cỡ (1 ≈ dài thân 120). opts.tailOnly: chỉ chóp đuôi. */
export function mouse(x, y, s = 1, { dir = -1, tailLen = 130 } = {}) {
  const X = (dx) => x + dir * -1 * dx * s, Y = (dy) => y + dy * s; // dx > 0 về phía đuôi
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // đuôi: dải thuôn cong
  const tail = [pt(56, -14), pt(56 + tailLen * 0.4, -4), pt(56 + tailLen * 0.75, -20), pt(56 + tailLen, -44)];
  svg += g(P(taperRibbon(tail, 8 * s, 2.5 * s, 12), K.mouseLight), "paperFlat");
  // thân
  svg += g(P(blob([pt(-60, -26), pt(-20, -66), pt(40, -70), pt(70, -36), pt(56, 0), pt(-30, 0)]), K.mouse));
  svg += g(P(blob([pt(-40, -10), pt(0, -30), pt(46, -24), pt(50, -4), pt(-20, 0)]), K.mouseLight), "paperCut");
  // đầu nhọn
  svg += g(P(blob([pt(-104, -30), pt(-70, -58), pt(-30, -60), pt(-20, -26), pt(-60, -16)]), K.mouse), "paperFlat");
  // tai
  svg += g(circ(X(-46), Y(-66), 20 * s, K.mouseDeep), "paperFlat") + g(circ(X(-46), Y(-66), 12 * s, K.mouseEar), "paperCut");
  // mắt, mũi
  svg += g(circ(X(-70), Y(-42), 5 * s, T.than_tre) + circ(X(-106), Y(-30), 6 * s, K.mouseEar), "paperCut");
  // chân
  svg += g(ell(X(-30), Y(-2), 12 * s, 5 * s, K.mouseEar) + ell(X(30), Y(-2), 14 * s, 5 * s, K.mouseEar), "paperCut");
  return svg;
}

/** Chóp đuôi chuột ló ra từ sau vật: dải thuôn bắt đầu ở (x, y), cong ra theo dir. */
export function mouseTailTip(x, y, s = 1, dir = 1) {
  const tail = [[x, y], [x + dir * 40 * s, y + 6 * s], [x + dir * 74 * s, y - 8 * s], [x + dir * 96 * s, y - 30 * s]];
  return g(P(taperRibbon(tail, 8 * s, 2.5 * s, 12), K.mouseLight), "paperFlat");
}

/** Tảng đá xám: ba lớp (bóng, mặt, mảng sáng). (x, base) giữa đáy; w × h. */
export function rock(x, base, w, h, seed = 3) {
  const rand = rng(seed);
  const pts = [];
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = Math.PI + t * Math.PI;
    const rr = 0.88 + rand() * 0.18;
    pts.push([x + Math.cos(a) * (w / 2) * rr, base + Math.sin(a) * h * rr * (0.9 + 0.1 * Math.sin(t * Math.PI))]);
  }
  pts.push([x + w * 0.46, base + 6], [x - w * 0.46, base + 6]);
  let svg = g(P(blob(pts), K.rockDeep));
  const face = pts.slice(0, 7).map(([px, py]) => [px + (x - px) * 0.08, py + (base - py) * 0.06]);
  face.push([x + w * 0.05, base - h * 0.15], [x - w * 0.4, base - h * 0.05]);
  svg += g(P(blob(face), K.rock), "paperFlat");
  svg += g(P(blob([[x - w * 0.3, base - h * 0.75], [x - w * 0.08, base - h * 0.9], [x + w * 0.05, base - h * 0.78], [x - w * 0.2, base - h * 0.62]]), K.rockLight), "paperCut");
  return svg;
}

/**
 * Khúc gỗ rỗng nằm ngang, miệng ở đầu phải (mouth = 1) hoặc trái (-1). (x0, x1) hai đầu, base đáy, r bán kính.
 * cut: vẽ lát cắt hở mặt phía người xem (thấy lòng gỗ tối); trả về { back, front, inside: [xa, xb, cy] } để chèn vật giữa hai lớp.
 */
export function hollowLog(x0, x1, base, r, { mouth = 1, cut = false } = {}) {
  const cy = base - r;
  const endX = mouth > 0 ? x1 : x0, closedX = mouth > 0 ? x0 : x1;
  let back = "", front = "";
  // thân vỏ cây
  const body = poly([[x0, cy - r], [x1, cy - r], [x1, cy + r], [x0, cy + r]]);
  back += g(P(body, K.bark));
  back += g(ell(closedX, cy, r * 0.42, r, K.bark), "paperFlat");
  if (cut) {
    // mặt trước bị cắt: thấy lòng tối, vành gỗ sáng trên dưới
    const inX0 = Math.min(x0, x1) + r * 0.5, inX1 = Math.max(x0, x1) - r * 0.2;
    back += g(rect(inX0, cy - r * 0.72, inX1 - inX0, r * 1.44, K.woodDark, ` rx="${r2(r * 0.3)}"`), "paperCut");
    front += g(rect(inX0, cy - r - 2, inX1 - inX0, r * 0.3, K.barkDeep) + rect(inX0, cy + r * 0.72, inX1 - inX0, r * 0.3, K.barkDeep), "paperFlat");
    front += g(rect(inX0, cy - r * 0.74, inX1 - inX0, 8, K.wood) + rect(inX0, cy + r * 0.68, inX1 - inX0, 8, K.wood), "paperCut");
  } else {
    let grain = "";
    for (const [t, dy, len] of [[0.15, -0.5, 0.3], [0.4, 0.2, 0.35], [0.62, -0.3, 0.25], [0.3, 0.6, 0.2]]) {
      const gx = Math.min(x0, x1) + Math.abs(x1 - x0) * t;
      grain += rect(gx, cy + r * dy, Math.abs(x1 - x0) * len, 6, K.barkDeep, ' rx="3"');
    }
    back += g(grain, "paperCut");
  }
  // miệng: vành gỗ sáng, lỗ tối
  front += g(ell(endX, cy, r * 0.44, r, K.barkLight), "paperFlat");
  front += g(ell(endX, cy, r * 0.34, r * 0.82, K.wood), "paperCut");
  front += g(ell(endX + mouth * 2, cy, r * 0.24, r * 0.64, K.woodDark), "paperCut");
  return { back, front, inside: [Math.min(x0, x1) + r * 0.6, Math.max(x0, x1) - r * 0.4, cy] };
}

/** Cành cây nằm ngang từ mép trái: dải thuôn nâu có vài lá. */
export function branch(x0, y0, x1, y1, w = 26) {
  const pts = [[x0, y0], [(x0 * 2 + x1) / 3, y0 + (y1 - y0) * 0.3 - 6], [(x0 + x1 * 2) / 3, y0 + (y1 - y0) * 0.7], [x1, y1]];
  let svg = g(P(taperRibbon(pts, w, w * 0.4, 16), K.bark));
  svg += g(P(taperRibbon(pts.map(([a, b]) => [a, b - w * 0.18]), w * 0.4, w * 0.15, 16), K.barkLight), "paperCut");
  return svg;
}

// ---------------------------------------------------------------------------
// Máy xuất: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk096-14") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/anh-sang-bong-va-cau-vong/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/anh-sang-bong-va-cau-vong") : path.join(OUTBASE, "jpg");
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(jpgDir, { recursive: true });
  for (const [name, make] of jobs) {
    if (filter && !name.includes(filter)) continue;
    const svg = await make();
    if (/stroke=|Gradient|<text/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text`);
    writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    const info = await sharp(Buffer.from(svg), { density: 72 }).resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
    console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
  console.log("svg:", svgDir, "\njpg:", jpgDir);
}
