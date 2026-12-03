// SK-097 (designer 2, 03/12, lượt 7): hình giấy cắt bài 7 "Tiếng vọng trong hang và trong núi"
// (content/discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md): ô Học explore_own và sáu thẻ capstone
// arrange_board/row (vuông 1:1). Một cảnh cho cả bảy hình: chạng vạng tím, sói xám trên mỏm đá bên trái, vách núi nâu đất
// bên phải. Tiếng đi ra vàng hoè, tiếng vọng chàm (như bài 6). Sáu thẻ phân biệt bằng vị trí, màu, độ nhạt vòng cung:
// - arrange_throat: sói ngửa cổ tru, hai vòng mảnh sát cổ họng; chưa có vòng nào gần vách;
// - arrange_out: vòng vàng hoè to dần ở khoảng giữa sói và vách, chưa chạm vách;
// - arrange_hit: vòng vàng hoè lớn nhất chạm mặt vách; chưa có vòng chàm;
// - arrange_bounce: sát vách, vài vòng chàm đầu tiên quay về phía sói, còn đậm;
// - arrange_back: vòng chàm mảnh, nhạt ở khoảng giữa, chưa chạm sói;
// - arrange_hear: sói ngậm miệng, tai dựng; một vòng chàm nhỏ, rất nhạt chạm tai sói.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai7.mjs [--repo] [lọc]
import { SQ, doc, soundRings, run } from "./kit14.mjs";
import { wolf, duskSky, cliffRight, ledgeLeft } from "./kit57.mjs";

const L = "tieng-vong-trong-hang-va-trong-nui";
const { W, H } = SQ;
const WOLF = [150, 712, 0.95];
const LEDGE_TOP = 712;

function scene(pose) {
  let b = duskSky(W, H, { horizon: 640, seed: 7 });
  const cl = cliffRight(W, H, 660, { top: 150, seed: 11 });
  b += cl.svg;
  b += ledgeLeft(0, 400, LEDGE_TOP, H, 5);
  const w = wolf(WOLF[0], WOLF[1], WOLF[2], { dir: 1, pose });
  return { b, w, cl };
}
const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
// chỗ tiếng chạm vách: ngang tầm miệng sói khi tru
const hitPoint = (cl, y = 330) => [cl.faceAt(y), y];

function throat() {
  const { b, w } = scene("howl");
  const [tx, ty] = w.mouth;
  const rings = soundRings({ cx: tx - 6, cy: ty + 4, dir: -20, span: 80, rs: [36, 66], w: 13, tone: "out" });
  return doc(W, H, b + w.svg + rings);
}

function out() {
  const { b, w, cl } = scene("howl");
  const C = hitPoint(cl), D = dist(w.mouth, C);
  const rings = soundRings({ cx: w.mouth[0], cy: w.mouth[1], toward: C, span: 46, rs: [D * 0.36, D * 0.5, D * 0.64], w: [15, 18], tone: "out" });
  return doc(W, H, b + w.svg + rings);
}

function hit() {
  const { b, w, cl } = scene("howl");
  const C = hitPoint(cl), D = dist(w.mouth, C);
  const rings = soundRings({ cx: w.mouth[0], cy: w.mouth[1], toward: C, span: 40, rs: [D * 0.62, D * 0.81, D - 6], w: [16, 19], tone: "out" });
  return doc(W, H, b + w.svg + rings);
}

function bounce() {
  const { b, w, cl } = scene("howl");
  const C = hitPoint(cl);
  const rings = soundRings({ cx: C[0], cy: C[1], toward: w.mouth, span: 50, rs: [48, 94, 140], w: 16, tone: "echo", fade: [1, 0.92] });
  return doc(W, H, b + w.svg + rings);
}

function back() {
  const { b, w, cl } = scene("howl");
  const C = hitPoint(cl), D = dist(C, w.mouth);
  const rings = soundRings({ cx: C[0], cy: C[1], toward: w.mouth, span: 42, rs: [D * 0.4, D * 0.53, D * 0.66], w: 12, tone: "echo", fade: [0.8, 0.62] });
  return doc(W, H, b + w.svg + rings);
}

function hear() {
  const { b, w, cl } = scene("listen");
  // một vòng chàm nhỏ, nhạt (nhạt nhất trong sáu thẻ) vừa chạm đầu tai; tâm đặt về phía vách để vòng cong rõ
  const C = hitPoint(cl);
  const R = 150, d0 = dist(w.ear, C);
  // mép trong của vòng vừa chạm mép trước tai (lệch 14 điểm ảnh về phía vách), không đè lên tai
  const ex = w.ear[0] + ((C[0] - w.ear[0]) * 14) / d0, ey = w.ear[1] + ((C[1] - w.ear[1]) * 14) / d0;
  const k = R / dist([ex, ey], C);
  const cx = ex + (C[0] - ex) * k, cy = ey + (C[1] - ey) * k;
  const rings = soundRings({ cx, cy, toward: [ex, ey], span: 24, rs: [R], w: 13, tone: "echo", fade: [0.5, 0.5] });
  return doc(W, H, b + w.svg + rings);
}

function own() {
  // ô Học: cả đường đi lẫn đường về; vòng ra ở nửa phía sói, vòng về nhỏ hơn ở nửa phía vách (không chồng nhau)
  const { b, w, cl } = scene("howl");
  const C = hitPoint(cl), D = dist(w.mouth, C);
  const outR = soundRings({ cx: w.mouth[0], cy: w.mouth[1], toward: C, span: 44, rs: [D * 0.16, D * 0.3, D * 0.44], w: [10, 13], tone: "out" });
  const echoR = soundRings({ cx: C[0], cy: C[1] + 70, toward: [w.mouth[0], w.mouth[1] + 90], span: 34, rs: [D * 0.14, D * 0.26, D * 0.38], w: 8, tone: "echo", fade: [0.95, 0.5] });
  return doc(W, H, b + w.svg + outR + echoR);
}

const jobs = [
  [`${L}.learn.explore.explore_own`, own],
  [`${L}.arrange.arrange_throat`, throat],
  [`${L}.arrange.arrange_out`, out],
  [`${L}.arrange.arrange_hit`, hit],
  [`${L}.arrange.arrange_bounce`, bounce],
  [`${L}.arrange.arrange_back`, back],
  [`${L}.arrange.arrange_hear`, hear],
];
await run(jobs, "sk097-b7");
