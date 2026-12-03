// SK-097 (designer 1, 03/12): hình giấy cắt bài 2 "Âm thanh đi tới tai"
// (content/discoverer/am-thanh-quanh-ta/02-am-thanh-di-toi-tai.md), Chơi arrange_board/row, bốn thẻ vuông 1:1.
// Một cảnh: ao đêm, trăng khuyết, ếch xanh trên lá súng, thỏ nâu trên bờ phải. Vòng cung vàng hoè là rung động.
// - arrange_throat: ếch trên lá súng, túi kêu phồng, hai vòng cung sát túi kêu;
// - arrange_air: phóng to quanh túi kêu, bốn vòng mảnh dày sát nhau ngay cạnh túi;
// - arrange_spread: nhìn rộng, ếch nhỏ ở mép trái, nhiều vòng to dần trải ngang mặt ao sang bờ; không thấy thỏ;
// - arrange_ear: thỏ trên bờ, hai tai dựng quay về phía ao; vài vòng cung vừa chạm tai thỏ.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai2.mjs [--repo] [lọc]
import { SQ, K, T, doc, g, P, rect, ell, circ, rng, tornBand, nightSky, crescent, lilyPad, callingFrog, rabbit, soundRings, VIBE, run } from "./kit14.mjs";

const L = "am-thanh-di-toi-tai";
const { W, H } = SQ;

/** Đám sậy: lá mảnh nhọn dựng đứng (giấy tô đặc). */
function reeds(x, base, h, seed = 3, n = 7, color = K.nightGrass, deep = K.nightGrassDeep) {
  const rand = rng(seed);
  let a = "", b = "";
  for (let i = 0; i < n; i++) {
    const xx = x + (rand() - 0.5) * h * 0.5, hh = h * (0.6 + rand() * 0.5), lean = (rand() - 0.5) * h * 0.25, w = 7 + rand() * 6;
    const d = P(`M${xx - w} ${base} Q${xx - w * 0.3 + lean * 0.4} ${base - hh * 0.6} ${xx + lean} ${base - hh} Q${xx + w * 0.4 + lean * 0.4} ${base - hh * 0.6} ${xx + w} ${base} Z`, i % 2 ? color : deep);
    if (i % 2) a += d; else b += d;
  }
  return g(b, "paperFlat") + g(a, "paperFlat");
}

/** Nền ao đêm: trời, bờ xa, mặt ao, gợn sáng trăng. horizon: mép bờ xa; bank: bờ gần bên phải (x bắt đầu) hoặc null. */
function pond({ horizon = 420, moon = [800, 150, 56], bank = null, bankTop = 0, seed = 4 } = {}) {
  let b = nightSky(W, H, { horizon, stars: 12, seed });
  b += crescent(moon[0], moon[1], moon[2]);
  // bờ xa: dải đồi đêm và cây bụi
  b += g(P(tornBand(-10, W + 10, horizon - 50, horizon + 20, 14, seed + 3, 110), K.nightHill), "paperFlat");
  b += g(P(tornBand(-10, W + 10, horizon - 12, horizon + 30, 6, seed + 4, 70), K.nightGrassDeep), "paperFlat");
  // mặt ao
  b += g(rect(-10, horizon, W + 20, H - horizon + 10, K.pondNight), "paperCut");
  b += g(P(tornBand(-10, W + 10, horizon + 120, H + 10, 4, seed + 5, 130), mix3()), "paperCut");
  // vệt trăng trên mặt nước
  let glint = "";
  for (let i = 0; i < 5; i++) glint += ell(moon[0] - 10 + (i % 2) * 18, horizon + 30 + i * 34, 70 - i * 9, 5, K.moonShade, ' opacity="0.55"');
  b += g(glint, "paperCut");
  if (bank !== null) {
    // bờ gần bên phải: dốc cỏ
    b += g(P(`M${bank - 120} ${H + 10} C${bank - 40} ${bankTop + 150} ${bank + 20} ${bankTop + 10} ${bank + 160} ${bankTop} L${W + 10} ${bankTop - 14} L${W + 10} ${H + 10} Z`, K.nightGrassDeep));
    b += g(P(`M${bank - 60} ${H + 10} C${bank + 10} ${bankTop + 170} ${bank + 60} ${bankTop + 40} ${bank + 200} ${bankTop + 26} L${W + 10} ${bankTop + 14} L${W + 10} ${H + 10} Z`, K.nightGrass), "paperFlat");
  }
  return b;
}
const mix3 = () => K.pondNightLight;

const ringOut = (cx, cy, opts) => soundRings({ cx, cy, ...opts });

function throat() {
  let b = pond({ horizon: 380 });
  b += reeds(110, 520, 220, 5) + reeds(930, 470, 200, 8);
  b += lilyPad(470, 760, 250, 74, { notch: -70 });
  const f = callingFrog(440, 750, 1.05, 1);
  b += f.svg;
  const [sx, sy, sr] = f.sac;
  b += ringOut(sx, sy, { dir: 0, span: 80, r0: sr + 34, n: 2, gap: 32, w: 13 });
  return doc(W, H, b);
}

function air() {
  // phóng to: ếch to, cắt mép trái; túi kêu ở giữa khung
  let b = pond({ horizon: 250, moon: [900, 110, 48] });
  b += lilyPad(300, 960, 460, 130, { notch: -60 });
  const f = callingFrog(260, 930, 2.3, 1);
  b += f.svg;
  const [sx, sy, sr] = f.sac;
  b += ringOut(sx, sy, { dir: -5, span: 96, r0: sr + 26, n: 4, ...VIBE.fast, w: 10, gap: 22, fade: [1, 0.8] });
  return doc(W, H, b);
}

function spread() {
  let b = pond({ horizon: 300, moon: [880, 130, 46] });
  b += reeds(60, 420, 170, 5, 6);
  b += lilyPad(120, 690, 120, 36, { notch: -70 });
  const f = callingFrog(104, 684, 0.46, 1);
  b += f.svg;
  const [sx, sy] = f.sac;
  // vòng to dần, nhạt dần, trải ngang ao về phía bờ phải
  b += ringOut(sx, sy, { dir: 0, span: 46, r0: 60, n: 8, gap: 104, w: [12, 16], fade: [1, 0.55] });
  // bờ phải xa (không có thỏ)
  b += g(P(`M${W - 120} ${H + 10} Q${W - 80} 640 ${W + 10} 600 L${W + 10} ${H + 10} Z`, K.nightGrassDeep), "paperFlat");
  b += reeds(W - 50, 650, 160, 11, 5);
  return doc(W, H, b);
}

function ear() {
  let b = pond({ horizon: 330, bank: 470, bankTop: 640, moon: [190, 140, 52] });
  b += reeds(560, 690, 170, 9, 6);
  const r = rabbit(780, 760, 1.25, { dir: -1, ears: "forward" });
  // vòng cung tới từ phía ao (bên trái), vừa chạm tai thỏ
  const [ex, ey] = r.ear;
  const src = [ex - 560, ey + 120];
  const D = Math.hypot(ex - src[0], ey - src[1]);
  b += soundRings({ cx: src[0], cy: src[1], toward: [ex, ey], span: 22, rs: [D - 190, D - 115, D - 40], w: 13, fade: [0.65, 1] });
  b += r.svg;
  return doc(W, H, b);
}

const jobs = [
  [`${L}.arrange.arrange_throat`, throat],
  [`${L}.arrange.arrange_air`, air],
  [`${L}.arrange.arrange_spread`, spread],
  [`${L}.arrange.arrange_ear`, ear],
];
await run(jobs, "sk097-b2");
