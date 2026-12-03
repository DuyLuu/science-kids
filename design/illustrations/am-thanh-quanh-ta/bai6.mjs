// SK-097 (designer 2, 03/12, lượt 7): hình giấy cắt bài 6 "Dơi và cá heo "nhìn" bằng âm thanh"
// (content/discoverer/am-thanh-quanh-ta/06-doi-va-ca-heo-nhin-bang-am-thanh.md).
// - Ô Học explore_echo: đêm tím, dơi bên trái miệng mở, vách đá xám bên phải; vòng vàng hoè từ miệng dơi, sát vách có
//   vòng chàm quay về phía dơi. explore_distance: dơi, bướm đêm gần, bướm đêm xa ở mép phải; vòng ra tới hai con bướm,
//   tiếng vọng từ con gần đi đoạn ngắn, từ con xa đi đoạn dài.
// - Chơi arrange_board/cycle: nền 5:6 (đêm tím, bìa rừng, trăng khuyết góc trên phải, cửa hang góc dưới trái, ngọn cây đen
//   mép dưới, giữa để trống) và bốn thẻ vuông cùng một con dơi, một con bướm đêm:
//   arrange_click (dơi há miệng, vòng vàng hoè nhỏ sát miệng) · arrange_hit (vòng vàng hoè to dần, vòng lớn nhất chạm bướm) ·
//   arrange_bounce (vòng chàm từ bướm về phía dơi, ở khoảng giữa) · arrange_hear (vòng chàm chạm tai dơi, dơi ngậm miệng).
// - Câu q4, ba thẻ xếp dọc 768×1024: dơi ở đáy, bướm đêm gần / giữa / xa; không vòng âm thanh.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai6.mjs [--repo] [lọc]
import { SQ, CARD, BG56, doc, g, P, crescent, soundRings, run } from "./kit14.mjs";
import { M, bat, moth, violetNight, treeLine, caveMouth, rockWallRight } from "./kit57.mjs";

const L = "doi-va-ca-heo-nhin-bang-am-thanh";
const { W, H } = SQ;
const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);

// ---------- Bốn thẻ vòng săn mồi: cùng cảnh, cùng dơi, cùng bướm
const BAT = [290, 520, 0.95];
const MOTH = [790, 270, 150];

function huntScene(mouth) {
  let b = violetNight(W, H, { horizon: 820, stars: 14, seed: 9 });
  b += treeLine(-20, W + 20, 1000, 260, 4);
  const bt = bat(BAT[0], BAT[1], BAT[2], { dir: 1, mouth, wingUp: 0.1 }); // cánh đập xuống để vòng tới tai không cắt ngang cánh
  const mo = moth(MOTH[0], MOTH[1], MOTH[2], 12);
  return { b, bt, mo };
}

function click() {
  const { b, bt, mo } = huntScene("open");
  const rings = soundRings({ cx: bt.mouth[0], cy: bt.mouth[1], toward: MOTH, span: 70, rs: [34, 62, 90], w: 14, tone: "out" });
  return doc(W, H, b + bt.svg + mo + rings);
}

function hit() {
  const { b, bt, mo } = huntScene("open");
  const D = dist(bt.mouth, MOTH);
  const rings = soundRings({ cx: bt.mouth[0], cy: bt.mouth[1], toward: MOTH, span: 48, rs: [D * 0.42, D * 0.66, D - 50], w: [15, 19], tone: "out" });
  return doc(W, H, b + bt.svg + rings + mo);
}

function bounce() {
  const { b, bt, mo } = huntScene("open");
  const D = dist(MOTH, bt.mouth);
  const rings = soundRings({ cx: MOTH[0], cy: MOTH[1], toward: bt.mouth, span: 48, rs: [D * 0.34, D * 0.48, D * 0.62], w: 15, tone: "echo", fade: [1, 0.85] });
  return doc(W, H, b + bt.svg + mo + rings);
}

function hear() {
  const { b, bt, mo } = huntScene("closed");
  const D = dist(MOTH, bt.ear);
  // vòng chàm cuối vừa chạm mép trước tai (lệch 12 điểm ảnh về phía bướm), cung ngắn để không cắt ngang thân dơi
  const ex = bt.ear[0] + ((MOTH[0] - bt.ear[0]) * 12) / D, ey = bt.ear[1] + ((MOTH[1] - bt.ear[1]) * 12) / D;
  const De = dist(MOTH, [ex, ey]);
  const rings = soundRings({ cx: MOTH[0], cy: MOTH[1], toward: [ex, ey], span: 11, rs: [De - 110, De - 55, De], w: 14, tone: "echo", fade: [0.75, 1] });
  return doc(W, H, b + bt.svg + mo + rings);
}

// ---------- Ô Học
function echo() {
  let b = violetNight(W, H, { horizon: 860, stars: 12, seed: 3 });
  const wall = rockWallRight(W, H, 760, { seed: 5 });
  b += wall.svg;
  b += treeLine(-20, 700, 1010, 220, 6, { back: false });
  const bt = bat(250, 470, 1, { dir: 1, mouth: "open" });
  const C = [wall.faceX + 4, 470];
  const D = dist(bt.mouth, C);
  // vòng ra ở nửa phía dơi, vòng về ở sát vách (lệch xuống), không chồng nhau
  const outR = soundRings({ cx: bt.mouth[0], cy: bt.mouth[1], toward: C, span: 50, rs: [D * 0.16, D * 0.3, D * 0.44], w: [13, 16], tone: "out" });
  const echoR = soundRings({ cx: C[0], cy: C[1] + 110, toward: [bt.mouth[0], bt.mouth[1] + 120], span: 40, rs: [D * 0.12, D * 0.24, D * 0.36], w: 12, tone: "echo", fade: [1, 0.75] });
  return doc(W, H, b + bt.svg + outR + echoR);
}

function distance() {
  let b = violetNight(W, H, { horizon: 860, stars: 12, seed: 8 });
  b += treeLine(-20, W + 20, 1010, 200, 9);
  const bt = bat(200, 600, 0.8, { dir: 1, mouth: "open" });
  const near = [470, 700], far = [890, 250];
  b += bt.svg;
  // tiếng ra: hai vòng vàng hoè sát miệng dơi, mở rộng để tới cả hai con bướm
  b += soundRings({ cx: bt.mouth[0], cy: bt.mouth[1], dir: -8, span: 96, rs: [48, 92], w: 14, tone: "out" });
  // tiếng vọng từ con gần: đoạn ngắn (hai vòng sát con gần)
  const Dn = dist(near, bt.mouth);
  b += soundRings({ cx: near[0], cy: near[1], toward: bt.mouth, span: 50, rs: [Dn * 0.3, Dn * 0.55], w: 13, tone: "echo", fade: [1, 0.85] });
  // tiếng vọng từ con xa: đoạn dài (năm vòng trải dài về phía dơi)
  const Df = dist(far, bt.mouth);
  b += soundRings({ cx: far[0], cy: far[1], toward: bt.mouth, span: 26, rs: [Df * 0.14, Df * 0.27, Df * 0.4, Df * 0.53, Df * 0.66], w: 12, tone: "echo", fade: [1, 0.6] });
  b += moth(near[0], near[1], 130, -20) + moth(far[0], far[1], 110, 10);
  return doc(W, H, b);
}

// ---------- Nền bảng cycle 5:6
function background() {
  const { W: BW, H: BH } = BG56;
  let b = violetNight(BW, BH, { horizon: 900, stars: 18, seed: 12 });
  b += crescent(BW - 130, 130, 62, M.violetHigh);
  b += treeLine(-20, BW + 20, BH - 10, 230, 13);
  b += caveMouth(170, BH - 110, 160, 150, { rockW: 460, rockH: 250, seed: 7 });
  b += g(P(`M-20 ${BH + 20} L-20 ${BH - 110} Q160 ${BH - 150} 330 ${BH - 96} L360 ${BH + 20} Z`, M.treeNight), "paperDeep");
  return doc(BW, BH, b);
}

// ---------- q4: dơi ở đáy, bướm đêm ở ba khoảng cách (không vòng âm thanh)
function q4(mothY) {
  const { W: CW, H: CH } = CARD;
  let b = violetNight(CW, CH, { horizon: 900, stars: 10, seed: 15 });
  b += treeLine(-20, CW + 20, CH + 20, 160, 17, { back: false });
  b += bat(CW / 2, CH - 200, 0.78, { dir: 1, mouth: "closed", wingUp: 0.75 }).svg;
  b += moth(CW / 2 + 20, mothY, 120, 0);
  return doc(CW, CH, b);
}

const jobs = [
  [`${L}.learn.explore.explore_echo`, echo],
  [`${L}.learn.explore.explore_distance`, distance],
  [`${L}.arrange.background_image`, background],
  [`${L}.arrange.arrange_click`, click],
  [`${L}.arrange.arrange_hit`, hit],
  [`${L}.arrange.arrange_bounce`, bounce],
  [`${L}.arrange.arrange_hear`, hear],
  [`${L}.q4.q4_near`, () => q4(600)],
  [`${L}.q4.q4_middle`, () => q4(400)],
  [`${L}.q4.q4_far`, () => q4(130)],
];
await run(jobs, "sk097-b6");
