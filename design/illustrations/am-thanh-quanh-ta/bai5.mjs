// SK-097 (designer 2, 03/12, lượt 7): hình giấy cắt bài 5 "Âm cao và âm thấp"
// (content/discoverer/am-thanh-quanh-ta/05-am-cao-va-am-thap.md).
// - Ô Học explore_speed (vuông): ao ban ngày; bên trái con muỗi nhỏ, quanh cánh nhiều vòng cung mảnh xếp sát (VIBE.fast);
//   bên phải con ễnh ương to trên lá súng, túi kêu phồng, ít vòng cung dày cách xa (VIBE.slow). Cùng kiểu vòng bài 1, 2.
// - Câu q4, ba lựa chọn 5:2 (R52 1024×410, vì câu có ba lựa chọn dùng ô 5:2): cùng lá súng, cùng màu ếch, chỉ khác cỡ ếch;
//   túi kêu phồng, không vòng âm thanh.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai5.mjs [--repo] [lọc]
import { SQ, R52, T, doc, g, P, rect, ell, mix, lilyPad, callingFrog, soundRings, VIBE, radii, run } from "./kit14.mjs";
import { M, mosquito } from "./kit57.mjs";

const L = "am-cao-va-am-thap";

function pondDay(W, H, horizon) {
  let b = g(rect(0, 0, W, horizon + 20, mix(T.giay, T.gi_dong, 0.12)), "paperFlat");
  // bờ xa: dải cỏ thấp
  b += g(P(`M-10 ${horizon + 24} Q${W * 0.3} ${horizon - 30} ${W * 0.6} ${horizon - 8} T${W + 10} ${horizon - 20} L${W + 10} ${horizon + 30} L-10 ${horizon + 30} Z`, mix(T.la_tre, T.giay, 0.45)), "paperDeep");
  b += g(rect(0, horizon + 14, W, H - horizon, M.pondDay), "paperDeep");
  // vệt nước sáng
  for (const [x, y, w] of [[W * 0.18, horizon + (H - horizon) * 0.25, W * 0.22], [W * 0.62, horizon + (H - horizon) * 0.5, W * 0.3], [W * 0.3, horizon + (H - horizon) * 0.78, W * 0.26]]) b += g(ell(x, y, w / 2, 7, M.pondDayLight, ' opacity="0.7"'), "paperCut");
  return b;
}

function speed() {
  const { W, H } = SQ;
  let b = pondDay(W, H, 470);
  // ễnh ương to bên phải
  b += lilyPad(700, 830, 300, 86, { notch: -110 });
  const f = callingFrog(700, 820, 1.5, -1);
  b += f.svg;
  const [sx, sy, sr] = f.sac;
  b += soundRings({ cx: sx, cy: sy, dir: 180, span: 70, rs: radii(sr + 40, 3, VIBE.slow.gap + 22), w: VIBE.slow.w + 6, tone: "out" });
  // muỗi nhỏ bên trái, trên cao
  const m = mosquito(300, 330, 1.45, { dir: 1 });
  const [wx, wy] = m.wing;
  b += soundRings({ cx: wx, cy: wy + 30, dir: -100, span: 100, rs: radii(120, 7, VIBE.fast.gap + 2), w: VIBE.fast.w + 1, tone: "out" });
  b += m.svg;
  return doc(W, H, b);
}

function size(s) {
  const { W, H } = R52;
  let b = pondDay(W, H, 120);
  b += lilyPad(W / 2, 330, 330, 66, { notch: -60 });
  b += callingFrog(W / 2 + 20 * s, 326, s, 1).svg;
  return doc(W, H, b);
}

const jobs = [
  [`${L}.learn.explore.explore_speed`, speed],
  [`${L}.q4.q4_big`, () => size(1.35)],
  [`${L}.q4.q4_middle`, () => size(0.72)],
  [`${L}.q4.q4_tiny`, () => size(0.34)],
];
await run(jobs, "sk097-b5");
