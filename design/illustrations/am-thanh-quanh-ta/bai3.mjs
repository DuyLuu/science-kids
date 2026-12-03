// SK-097 (designer 1, 03/12): hình giấy cắt bài 3 "Âm thanh dưới nước"
// (content/discoverer/am-thanh-quanh-ta/03-am-thanh-duoi-nuoc.md), câu q4 xếp thứ tự, bốn thẻ dọc 768×1024.
// Một cảnh: biển xanh nhìn dưới nước, tia nắng từ mặt nước; cá voi con (trái), cá voi mẹ (phải). Cá voi lưng gù nhìn
// ngang lấy từ ../dai-duong/sea.mjs (whaleSide). Vòng cung vàng hoè là tiếng gọi đi qua nước.
// - q4_call: cá voi con gọi, hai vòng sát đầu; cá voi mẹ xa bên phải, mờ;
// - q4_travel: nhiều vòng to dần ở giữa khung; hai con nhỏ, mờ ở hai mép;
// - q4_hear: cá voi mẹ to bên phải quay đầu sang trái, vài vòng vừa chạm đầu; cá voi con nhỏ, mờ, xa bên trái;
// - q4_swim: mẹ và con bơi sát bên nhau, không vòng.
// Hình câu q4 là ảnh mượn (app ẩn), không vẽ.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai3.mjs [--repo] [lọc]
import { CARD, K, T, doc, g, P, rect, tornBand, soundRings, whaleSide, mix, run } from "./kit14.mjs";
import { sunShafts } from "../dai-duong/sea.mjs";

const L = "am-thanh-duoi-nuoc";
const { W, H } = CARD;

function sea() {
  let b = rect(0, 0, W, H, K.seaLight);
  b += g(P(tornBand(-10, W + 10, 60, H + 10, 5, 3, 90), mix(K.seaLight, K.sea, 0.5)), "paperCut");
  b += g(P(tornBand(-10, W + 10, 300, H + 10, 7, 4, 110), K.sea), "paperCut");
  b += g(P(tornBand(-10, W + 10, 620, H + 10, 8, 5, 120), mix(K.sea, K.seaDeep, 0.5)), "paperCut");
  b += g(P(tornBand(-10, W + 10, 860, H + 10, 8, 6, 130), K.seaDeep), "paperCut");
  // mặt nước: dải giấy sáng gợn ở trên cùng
  b += g(P(tornBand(-10, W + 10, -10, 26, 8, 7, 60).replace(/Z$/, "Z"), mix(K.seaLight, T.giay, 0.5)), "paperCut");
  b += sunShafts({ y0: 24, rays: [[90, 560], [300, 680], [520, 520], [700, 620]], slant: 0.18, w: 44, opacity: 0.3 });
  return b;
}

// Cá voi: whaleSide đầu về +x với deg 0; deg 180 bơi sang trái. Đầu ở (x ± L/2, y).
const calf = (x, y, L, op = 1, deg = 0) => whaleSide({ x, y, L, deg, opacity: op });
const mother = (x, y, L, op = 1, deg = 180) => whaleSide({ x, y, L, deg, opacity: op });

function card(mode) {
  let b = sea();
  if (mode === "call") {
    b += mother(640, 330, 300, 0.4);
    const cx = 210, cy = 640, cl = 320;
    b += calf(cx, cy, cl);
    b += soundRings({ cx: cx + cl * 0.5, cy, dir: -12, span: 70, r0: 46, n: 2, gap: 34, w: 13 });
  } else if (mode === "travel") {
    b += mother(700, 300, 260, 0.4);
    b += calf(70, 700, 200, 0.45);
    const src = [170, 690], dst = [600, 310];
    const D = Math.hypot(dst[0] - src[0], dst[1] - src[1]);
    b += soundRings({ cx: src[0], cy: src[1], toward: dst, span: 52, rs: [0.3, 0.42, 0.54, 0.66, 0.78].map((t) => D * t), w: [12, 15], fade: [1, 0.75] });
  } else if (mode === "hear") {
    b += calf(80, 740, 210, 0.4);
    const mx = 530, my = 400, ml = 460;
    b += mother(mx, my, ml);
    const head = [mx - ml * 0.5, my];
    const src = [140, 740];
    const D = Math.hypot(head[0] - src[0], head[1] - src[1]);
    b += soundRings({ cx: src[0], cy: src[1], toward: head, span: 34, rs: [D - 150, D - 85, D - 22], w: 13, fade: [0.65, 1] });
  } else {
    b += mother(420, 430, 480, 1, 168);
    b += calf(400, 640, 240, 1, 168);
  }
  return doc(W, H, b);
}

const jobs = ["call", "travel", "hear", "swim"].map((m) => [`${L}.q4.q4_${m}`, () => card(m)]);
await run(jobs, "sk097-b3");
