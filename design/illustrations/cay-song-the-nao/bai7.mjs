// SK-095 bài 7 Hạt đi xa (07-hat-di-xa.md): bộ "bãi dừa", hình câu q4 (4:3) và bốn thẻ xếp thứ tự (768×1024):
// rụng ở mép nước → trôi giữa biển → dạt vào bãi cát trống → nảy mầm. Cùng trời, cùng lớp sóng chàm, cùng quả dừa nâu.
import { K, C, T, doc, g, P, circ, ell, rect, r2, rng, tornBand, sunSky, cloud, leaf, limb, seaBands, foam, coconut, palm, sandBank, whiteRoots } from "./kit69.mjs";

const L = "hat-di-xa";
const Q43 = [1024, 768], CARD = [768, 1024];
const SEA = [K.seaLight, K.sea, mix2(K.sea, K.seaDeep), K.seaDeep];
function mix2(a, b) {
  const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return "#" + A.map((v, i) => Math.round((v + B[i]) / 2).toString(16).padStart(2, "0")).join("");
}

function skyAndSea(W, H, horizon, { sun = [0.78, 0.16], gap = 0 } = {}) {
  let s = rect(0, 0, W, H, K.sky);
  if (sun) s += sunSky(W * sun[0], H * sun[1], 46, { rays: 12 });
  s += cloud(W * 0.26, H * 0.12, 54);
  s += seaBands(W, H, horizon, SEA, 71, { amp: 9, gap: gap || (H - horizon) / 5.2 });
  return s;
}

/** Cồn cát nhỏ trống giữa biển: gò cát hai lớp; cut = true thì có lát cắt cát (để thấy rễ). */
function islet(cx, topY, w, h, { cut = false } = {}) {
  const d = `M${r2(cx - w / 2)} ${r2(topY + h)} Q${r2(cx - w * 0.3)} ${r2(topY)} ${r2(cx)} ${r2(topY)} Q${r2(cx + w * 0.32)} ${r2(topY)} ${r2(cx + w / 2)} ${r2(topY + h)} Z`;
  let s = g(P(d, K.sand));
  if (cut) {
    const d2 = `M${r2(cx - w * 0.44)} ${r2(topY + h)} Q${r2(cx - w * 0.26)} ${r2(topY + h * 0.28)} ${r2(cx)} ${r2(topY + h * 0.26)} Q${r2(cx + w * 0.28)} ${r2(topY + h * 0.28)} ${r2(cx + w * 0.44)} ${r2(topY + h)} Z`;
    s += g(P(d2, K.sandCutDeep), "paperFlat");
  } else {
    s += g(ell(cx, topY + h * 0.55, w * 0.3, h * 0.12, K.sandLight), "paperCut");
  }
  return s;
}

/** Mầm dừa: lá non xanh nhú từ đầu quả (x, y). */
function sprout(x, y, s) {
  let lv = "";
  [[-100, 1.0, K.leafLight], [-72, 1.15, K.leaf], [-122, 0.85, K.leaf], [-88, 1.35, K.leafLight]].forEach(([a, k, f]) => {
    lv += leaf(x, y, s * k, s * 0.28, a, { fill: f });
  });
  return g(limb([[x, y + 6], [x + 2, y - s * 0.2]], 14, 10, K.leafDeep) + lv);
}

/** Cảnh bãi biển có cây dừa nghiêng ra biển (dùng cho hình câu q4 và thẻ "rụng ở mép nước"). */
function palmBeach(W, H, { nut = false, farIslet = false, wide = false } = {}) {
  const horizon = H * (wide ? 0.46 : 0.42);
  let s = skyAndSea(W, H, horizon, { sun: wide ? [0.86, 0.18] : [0.8, 0.14] });
  if (farIslet) s += islet(W * 0.8, horizon - 4, 170, 30);
  // bãi cát từ trái chéo xuống, mép nước ở giữa
  const sandTop = wide ? H * 0.62 : H * 0.66;
  const sd = `M-20 ${r2(sandTop - 40)} Q${r2(W * 0.3)} ${r2(sandTop - 30)} ${r2(W * (wide ? 0.55 : 0.7))} ${r2(H * 0.84)} Q${r2(W * 0.85)} ${r2(H * 0.95)} ${r2(W + 20)} ${r2(H * 0.98)} L${r2(W + 20)} ${r2(H + 20)} L-20 ${r2(H + 20)} Z`;
  s += g(P(sd, K.sand)) + g(P(tornBand(-20, W + 20, H * 0.92, H + 20, 5, 72, 90), K.sandLight), "paperFlat");
  // dải bọt dọc mép nước
  s += foam([[W * (wide ? 0.5 : 0.62), H * 0.8], [W * (wide ? 0.62 : 0.78), H * 0.88], [W * (wide ? 0.74 : 0.9), H * 0.93]], 70, 8);
  const bx = W * (wide ? 0.16 : 0.2), by = sandTop + 6;
  s += palm(bx, by, bx + W * (wide ? 0.3 : 0.42), H * (wide ? 0.3 : 0.27), { fruits: nut ? 2 : 3, seed: 7 });
  if (nut) s += coconut(W * 0.66, H * 0.8, 34, "brown", -10);
  return s;
}

function cardFloat() {
  const [W, H] = CARD;
  const horizon = H * 0.32;
  let s = rect(0, 0, W, H, K.sky) + sunSky(W * 0.78, H * 0.12, 42, { rays: 12 }) + cloud(W * 0.3, H * 0.13, 56);
  s += seaBands(W, H, horizon, SEA.slice(0, 3), 73, { amp: 10, gap: H * 0.12 });
  s += coconut(W * 0.5, H * 0.66, 46, "brown", -14);
  // lớp sóng trước che nửa dưới quả dừa
  s += seaBands(W, H, H * 0.7, [K.seaDeep, mix2(K.seaDeep, "#1E2F48")], 74, { amp: 14, gap: H * 0.13 });
  s += foam([[W * 0.22, H * 0.69], [W * 0.78, H * 0.71], [W * 0.5, H * 0.83]], 80, 8);
  return s;
}

function cardIslet(sprouted) {
  const [W, H] = CARD;
  const horizon = H * 0.36;
  let s = rect(0, 0, W, H, K.sky) + sunSky(W * 0.78, H * 0.12, 42, { rays: 12 }) + cloud(W * 0.28, H * 0.14, 56);
  s += seaBands(W, H, horizon, SEA.slice(0, 2), 75, { amp: 8, gap: H * 0.1 });
  const top = H * 0.6, iw = W * 0.92, ih = H * 0.3;
  s += islet(W * 0.5, top, iw, ih, { cut: sprouted });
  const nx = W * 0.5, ny = top + 22;
  if (sprouted) s += whiteRoots(nx - 6, ny + 30, 160, 7, 77, K.rootWhite);
  s += coconut(nx, ny, 44, "brown", -12);
  if (sprouted) s += sprout(nx + 26, ny - 30, 150);
  // nước nông phía trước cồn
  s += seaBands(W, H, H * 0.88, [K.sea, K.seaDeep], 78, { amp: 8, gap: H * 0.06 });
  s += foam([[W * 0.18, H * 0.875], [W * 0.82, H * 0.88]], 70, 7);
  return s;
}

export const jobs = [
  [`${L}.q4`, Q43, () => doc(Q43, palmBeach(...Q43, { farIslet: true, wide: true }), { seed: 70 })],
  [`${L}.q4.q4_fall`, CARD, () => doc(CARD, palmBeach(...CARD, { nut: true }), { seed: 71 })],
  [`${L}.q4.q4_float`, CARD, () => doc(CARD, cardFloat(), { seed: 72 })],
  [`${L}.q4.q4_land`, CARD, () => doc(CARD, cardIslet(false), { seed: 73 })],
  [`${L}.q4.q4_sprout`, CARD, () => doc(CARD, cardIslet(true), { seed: 74 })],
];
