// SK-096 bài 8 Cầu vồng: ánh sáng có nhiều màu (08-cau-vong-anh-sang-co-nhieu-mau.md): sáu thẻ Chơi 1:1 cùng bộ
// (thỏ nâu, Mặt Trời vàng hoe thấp sau lưng thỏ, màn mưa xám, giọt mưa phóng to):
// Mặt Trời sau lưng thỏ; tia nắng thẳng tới màn mưa; ánh sáng trắng vào giọt; tách màu trong giọt;
// màu dội ở lưng giọt rồi ra cùng phía lối vào; thỏ ngắm cầu vồng (đỏ ngoài, tím trong).
// Dải sáng là dải giấy mảnh, không đầu mũi tên. Không chữ, không số, không người.
import { L, T, doc, g, P, circ, ell, rect, r2, rng, at, ray, sun, rabbit, rainCurtain, rainbowArc, bigDrop, colourFan, colourBands, hills, SPECTRUM } from "./kit58.mjs";

const LS = "cau-vong-anh-sang-co-nhieu-mau";
const SQ = [1024, 1024];
const [W, H] = SQ;
const GY = H * 0.8; // mặt đất

/** Cảnh ngoài trời: trời chiều, Mặt Trời thấp bên trái, màn mưa bên phải, đồi cỏ. */
function outdoor({ rabbitOn = true, beam = false, bow = false, seed = 90 } = {}) {
  let s = rect(0, 0, W, H, L.skyDay);
  const sx = W * 0.12, sy = H * 0.5, sr = W * 0.07;
  s += sun(sx, sy, sr);
  s += rainCurtain(W * 0.54, W + 20, H * 0.14, GY + 10, { seed, n: 22, opacity: 0.6 });
  // mây mưa xám phủ mép trên màn mưa
  const rand = rng(seed + 7);
  let cl = "", cd = "";
  for (let i = 0; i < 7; i++) {
    const x = W * (0.56 + i * 0.075), y = H * (0.1 + rand() * 0.05), rx = W * (0.09 + rand() * 0.04);
    cd += ell(x + 6, y + 10, rx, rx * 0.62, "#8E9798");
    cl += ell(x, y, rx, rx * 0.62, "#A7AEAF");
  }
  s += g(cd) + g(cl, "paperFlat");
  if (bow) s += rainbowArc(W * 0.74, GY + H * 0.04, W * 0.38, W * 0.032, { a0: 180, a1: 360 });
  if (beam) s += ray([sx + sr * 0.6, sy - sr * 0.15], [W * 0.66, H * 0.42], 26, 44, { color: L.beamCore, opacity: 0.95, filter: "paperFlat" });
  s += hills(W, H, GY, { seed: seed + 1 });
  if (rabbitOn) s += rabbit(W * (bow ? 0.26 : 0.36), GY + H * 0.06, H * (bow ? 0.26 : 0.3), { lookUp: bow });
  return s;
}

/** Cận cảnh giọt mưa: nền mưa nhạt, giọt to giữa. Trả về { s, cx, cy, r }. */
function dropScene(seed = 95) {
  const cx = W * 0.58, cy = H * 0.52, r = W * 0.3;
  let s = rect(0, 0, W, H, L.rainSky);
  const rand = rng(seed);
  let small = "";
  for (let i = 0; i < 14; i++) {
    const x = W * (0.05 + rand() * 0.9), y = H * (0.05 + rand() * 0.9);
    if (Math.hypot(x - cx, y - cy) < r * 1.25 || (x < W * 0.4 && Math.abs(y - (cy - r * 0.42)) < H * 0.12)) continue;
    small += ell(x, y, 9 + rand() * 7, 12 + rand() * 9, L.drop);
  }
  s += g(small, "paperCut");
  s += bigDrop(cx, cy, r);
  return { s, cx, cy, r };
}

/** Điểm trên vành giọt theo góc (độ, 0 = phải, 90 = dưới). */
const rim = (d, a, k = 0.94) => at(d.cx, d.cy, d.r * k, a);

function enter() {
  const d = dropScene();
  const E = rim(d, 196); // lối vào: phía trên bên trái
  let s = d.s;
  s += ray([-20, E[1] - 10], E, 40, 40, { color: T.giay, opacity: 0.97, filter: "paperFlat" });
  s += ray(E, [E[0] + d.r * 0.55, E[1] + d.r * 0.12], 40, 34, { color: T.giay, opacity: 0.8, filter: "paperCut" });
  return s;
}

function split() {
  const d = dropScene();
  const E = rim(d, 196);
  let s = d.s;
  s += ray([-20, E[1] - 10], E, 40, 40, { color: T.giay, opacity: 0.97, filter: "paperFlat" });
  s += colourFan(E, rim(d, 330, 0.9), rim(d, 20, 0.9), 30);
  return s;
}

function bounce() {
  const d = dropScene();
  const E = rim(d, 196);
  const B0 = rim(d, 330, 0.9), B1 = rim(d, 20, 0.9);
  const X0 = rim(d, 140, 0.92), X1 = rim(d, 165, 0.92); // lối ra: phía dưới bên trái, cùng phía lối vào
  let s = d.s;
  s += ray([-20, E[1] - 10], E, 40, 40, { color: T.giay, opacity: 0.97, filter: "paperFlat" });
  s += colourFan(E, B0, B1, 24, { opacity: 0.45 });
  // dội ở lưng giọt rồi đi ra: đỏ ở trên, tím ở dưới khi ra ngoài
  s += colourBands(B0, B1, X1, X0, { opacity: 0.9 });
  const O0 = [-20, X1[1] + H * 0.1], O1 = [-20, X0[1] + H * 0.17];
  s += colourBands(X1, X0, O0, O1, { opacity: 0.95 });
  return s;
}

export const jobs = [
  [`${LS}.arrange.arrange_sun`, SQ, () => doc(SQ, outdoor({ seed: 90 }), { seed: 90 })],
  [`${LS}.arrange.arrange_straight`, SQ, () => doc(SQ, outdoor({ rabbitOn: false, beam: true, seed: 90 }), { seed: 91 })],
  [`${LS}.arrange.arrange_enter`, SQ, () => doc(SQ, enter(), { seed: 92 })],
  [`${LS}.arrange.arrange_split`, SQ, () => doc(SQ, split(), { seed: 93 })],
  [`${LS}.arrange.arrange_bounce`, SQ, () => doc(SQ, bounce(), { seed: 94 })],
  [`${LS}.arrange.arrange_eyes`, SQ, () => doc(SQ, outdoor({ bow: true, seed: 90 }), { seed: 95 })],
];
