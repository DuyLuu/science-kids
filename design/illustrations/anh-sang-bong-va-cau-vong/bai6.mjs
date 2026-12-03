// SK-096 bài 6 Bóng đổi theo giờ (06-bong-doi-theo-gio.md): cùng một cái cây giữa đồng cỏ.
// Ô Học explore_path (ba Mặt Trời theo vòng cung, không bóng), explore_sides (hai nửa, bóng ngả ngược nhau);
// nền Chơi cycle 5:6 (màu trời một ngày, không cây, không Mặt Trời) và bốn thẻ Chơi (sáng, trưa, chiều, đêm không bóng);
// hình câu q4 và bốn thẻ q4 (không Mặt Trời, bóng ngả phải, ngắn dần tới trưa).
// Bóng luôn ngả ngược phía Mặt Trời.
// Khởi động w1 (ba lựa chọn khung 5:2): vẽ lại ba cảnh hang của bài 5 ở khổ 1024×410, không vẽ bóng.
import { caveScene } from "./bai5.mjs";
import { L, C, T, doc, g, P, circ, ell, rect, r2, rng, at, tornBand, meadow, tree, treeShadow, sun, star, cloud } from "./kit58.mjs";

const LS = "bong-doi-theo-gio";
const W52 = [1024, 410], Q43 = [1024, 768], SQ = [1024, 1024], CARD = [768, 1024], BG = [854, 1024];

/** Một cái cây giữa đồng; sunPos = [x, y] (tỉ lệ) hoặc null; shadow = { len (tỉ lệ chiều cao cây), dir }. */
function treeScene(W, H, { sky = L.skyDay, sunPos = null, shadow = null, night = false, treeX = 0.5, G = 0.6, seed = 31, h = 0.36, extra = "" } = {}) {
  const m = meadow(W, H, night
    ? { G: H * G, top: H * (1 - G) * 0.6, sky: L.skyNight, grassTop: L.grassNight, grass: L.grassNightDeep, hedgeColor: "#2F3D2E", hedgeDeep: "#263226", seed }
    : { G: H * G, top: H * (1 - G) * 0.6, sky, seed });
  let s = m.back;
  if (night) {
    const rand = rng(seed + 5);
    let st = "";
    for (let i = 0; i < 16; i++) st += star(W * (0.05 + rand() * 0.9), H * (0.05 + rand() * (G - 0.15)), 5 + rand() * 7);
    s += g(st, "paperCut");
  }
  if (sunPos) s += sun(W * sunPos[0], H * sunPos[1], Math.min(W, H) * 0.065);
  s += extra;
  s += m.ground;
  const th = Math.min(W, H) * h * (W < H ? 1.1 : 1);
  const tx = W * treeX, ty = m.G + m.top * 0.45;
  if (shadow) s += treeShadow(tx, ty, th * shadow.len, shadow.dir, { trunkW: th * 0.085, crown: th * 0.22 });
  s += tree(tx, ty, th, 6, night);
  return s;
}

/** Ô Học: ba Mặt Trời theo vòng cung trên cái cây; dải giấy vàng nhạt nối ba Mặt Trời (không đầu mũi tên). */
function sunPath() {
  const [W, H] = Q43;
  const cx = W * 0.5, cy = H * 0.62, R = W * 0.4, t = 12;
  const a0 = 200, a1 = 340;
  const p = (r, a) => at(cx, cy, r, a);
  const [ox0, oy0] = p(R + t / 2, a0), [ox1, oy1] = p(R + t / 2, a1), [ix1, iy1] = p(R - t / 2, a1), [ix0, iy0] = p(R - t / 2, a0);
  const arc = g(P(`M${r2(ox0)} ${r2(oy0)} A${r2(R + t / 2)} ${r2(R + t / 2)} 0 0 1 ${r2(ox1)} ${r2(oy1)} L${r2(ix1)} ${r2(iy1)} A${r2(R - t / 2)} ${r2(R - t / 2)} 0 0 0 ${r2(ix0)} ${r2(iy0)} Z`, L.beam), "paperFlat");
  let suns = "";
  for (const a of [a0, 270, a1]) {
    const [x, y] = p(R, a);
    suns += sun(x, y, W * 0.045);
  }
  return treeScene(W, H, { G: 0.66, h: 0.32, extra: arc + suns, seed: 32 });
}

/** Ô Học: hai nửa, Mặt Trời thấp trái → bóng dài sang phải; Mặt Trời thấp phải → bóng dài sang trái. */
function sides() {
  const [W, H] = Q43;
  const hw = W / 2 - 5;
  const left = treeScene(hw, H, { sky: L.skyDawn, sunPos: [0.13, 0.36], shadow: { len: 1.25, dir: 1 }, treeX: 0.32, G: 0.6, h: 0.42, seed: 33 });
  const right = treeScene(hw, H, { sky: L.skyDusk, sunPos: [0.87, 0.36], shadow: { len: 1.25, dir: -1 }, treeX: 0.68, G: 0.6, h: 0.42, seed: 33 });
  return rect(0, 0, W, H, T.giay_lom) + `<svg x="0" y="0" width="${r2(hw)}" height="${H}" viewBox="0 0 ${r2(hw)} ${H}">${left}</svg>` + `<svg x="${r2(W / 2 + 5)}" y="0" width="${r2(hw)}" height="${H}" viewBox="0 0 ${r2(hw)} ${H}">${right}</svg>`;
}

/** Nền Chơi cycle 5:6: bốn mảng trời quanh vòng (trái hồng sớm, trên xanh trưa, phải cam chiều, dưới tím đêm), giữa trống. */
function dayBackground() {
  const [W, H] = BG;
  const rand = rng(37);
  let s = rect(0, 0, W, H, T.giay);
  // đồng cỏ thấp ở đáy
  s += g(P(tornBand(-20, W + 20, H * 0.8, H + 20, 8, 38, 90), L.grassTop), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.86, H + 20, 8, 39, 110), L.grass));
  const blob = (cx, cy, rx, ry, fill, deep) => {
    let d = "";
    const n = 14;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const k = 1 + (rand() - 0.5) * 0.12;
      const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
      d += (i === 0 ? "M" : "L") + `${r2(x)} ${r2(y)} `;
    }
    return g(P(d + "Z", deep, ` transform="translate(6 8)"`), "paperFlat") + g(P(d + "Z", fill));
  };
  s += blob(W * 0.5, H * 0.13, W * 0.3, H * 0.11, L.skyNoon, "#7FA9C2");
  s += blob(W * 0.13, H * 0.45, W * 0.13, H * 0.2, L.skyDawn, "#DDB3A1");
  s += blob(W * 0.87, H * 0.45, W * 0.13, H * 0.2, L.skyDusk, "#D99A63");
  s += blob(W * 0.5, H * 0.8, W * 0.3, H * 0.1, L.skyNight, L.skyNightDeep);
  let st = "";
  for (let i = 0; i < 7; i++) st += star(W * (0.3 + rand() * 0.4), H * (0.74 + rand() * 0.1), 4 + rand() * 4);
  s += g(st, "paperCut");
  return s;
}

/** Hình câu q4 và thẻ q4: cây một mình, không Mặt Trời; len = tỉ lệ chiều cao cây. */
function q4Card(len) {
  const [W, H] = CARD;
  return treeScene(W, H, { shadow: len === null ? null : { len, dir: 1 }, treeX: 0.26, G: 0.58, h: 0.36, seed: 34 });
}

export const jobs = [
  [`${LS}.w1.w1_wall`, W52, () => doc(W52, caveScene(...W52, { onWall: true, mothK: 0.28, seed: 51 }), { seed: 69 })],
  [`${LS}.w1.w1_middle`, W52, () => doc(W52, caveScene(...W52, { mothAt: 0.5, mothK: 0.28, seed: 51 }), { seed: 69 })],
  [`${LS}.w1.w1_torch`, W52, () => doc(W52, caveScene(...W52, { mothAt: 0.2, mothK: 0.28, seed: 51 }), { seed: 69 })],
  [`${LS}.learn.explore.explore_path`, Q43, () => doc(Q43, sunPath(), { seed: 60 })],
  [`${LS}.learn.explore.explore_sides`, Q43, () => doc(Q43, sides(), { seed: 61 })],
  [`${LS}.arrange.background_image`, BG, () => doc(BG, dayBackground(), { seed: 62 })],
  [`${LS}.arrange.arrange_morning`, SQ, () => doc(SQ, treeScene(...SQ, { sky: L.skyDawn, sunPos: [0.1, 0.46], shadow: { len: 1.15, dir: 1 }, treeX: 0.42, seed: 35 }), { seed: 63 })],
  [`${LS}.arrange.arrange_noon`, SQ, () => doc(SQ, treeScene(...SQ, { sky: L.skyNoon, sunPos: [0.5, 0.09], shadow: { len: 0, dir: 1 }, treeX: 0.5, seed: 35 }), { seed: 64 })],
  [`${LS}.arrange.arrange_evening`, SQ, () => doc(SQ, treeScene(...SQ, { sky: L.skyDusk, sunPos: [0.9, 0.46], shadow: { len: 1.15, dir: -1 }, treeX: 0.58, seed: 35 }), { seed: 65 })],
  [`${LS}.arrange.arrange_night`, SQ, () => doc(SQ, treeScene(...SQ, { night: true, treeX: 0.5, seed: 35 }), { seed: 66 })],
  [`${LS}.q4`, Q43, () => doc(Q43, treeScene(...Q43, { treeX: 0.5, G: 0.62, h: 0.4, seed: 34 }), { seed: 67 })],
  [`${LS}.q4.q4_early`, CARD, () => doc(CARD, q4Card(2.4), { seed: 68 })],
  [`${LS}.q4.q4_mid`, CARD, () => doc(CARD, q4Card(1.0), { seed: 68 })],
  [`${LS}.q4.q4_late`, CARD, () => doc(CARD, q4Card(0.5), { seed: 68 })],
  [`${LS}.q4.q4_noon`, CARD, () => doc(CARD, q4Card(0), { seed: 68 })],
];
