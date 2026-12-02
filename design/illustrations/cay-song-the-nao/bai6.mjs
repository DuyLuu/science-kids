// SK-095 bài 6 Ong, bướm giúp hoa (06-ong-buom-giup-hoa.md): bộ "khoảnh vườn", năm thẻ Chơi arrange_board/row 1:1.
// Thẻ ráp hiện ~60 pt trên máy: mỗi thẻ một ý to, rõ ("ít" một thứ), cùng trời, cùng hàng rào cây, cùng bãi cỏ.
import { K, C, T, doc, g, P, circ, ell, rect, r2, rng, tornBand, hedgeRow, sunSky, cloud, leaf, limb, bee, flower5, apple, drop } from "./kit69.mjs";

const L = "ong-buom-giup-hoa";
const SQ = [1024, 1024];

/** Khoảnh vườn: trời, hàng cây xa ở chân trời y, bãi cỏ cắt ngắn có vệt máy cắt (dải giấy hai màu xen nhau). */
function garden(W, H, y, { stripes = true, sun = true } = {}) {
  let s = rect(0, 0, W, H, K.sky);
  if (sun) s += sunSky(W * 0.18, y * 0.32, 52, { rays: 12 });
  s += hedgeRow(-30, W + 30, y + 6, 46, 21);
  s += g(P(tornBand(-20, W + 20, y, H + 20, 3, 22, 90), K.lawn));
  if (stripes) {
    let st = "";
    const n = 5;
    for (let i = 0; i < n; i++) {
      if (i % 2) continue;
      const x0 = (W / n) * i - 40, x1 = x0 + W / n;
      st += P(`M${r2(x0 + 60)} ${r2(y + 8)} L${r2(x1 + 60)} ${r2(y + 8)} L${r2(x1 - 60)} ${r2(H + 10)} L${r2(x0 - 60)} ${r2(H + 10)} Z`, K.lawnStripe);
    }
    s += g(st, "paperCut");
  }
  return s;
}

/** Bông hoa vàng nhỏ trên cuống ngắn có hai lá, mọc từ cỏ tại (x, baseY). */
function smallYellowFlower(x, baseY, r) {
  const top = baseY - r * 2.6;
  let s = g(limb([[x, baseY], [x - 4, (baseY + top) / 2], [x, top]], 9, 7, K.leafDeep) + leaf(x - 2, baseY - r * 0.9, r * 1.3, r * 0.6, -150, { fill: K.leaf }) + leaf(x + 2, baseY - r * 1.3, r * 1.2, r * 0.55, -35, { fill: K.leafLight }));
  s += flower5(x, top, r, { petal: K.yellowFlower, back: K.yellowDeep, center: "#9C6A1E", centerR: 0.3 });
  return s;
}

function cardFlowers() {
  const [W, H] = SQ;
  let s = garden(W, H, H * 0.36);
  s += cloud(W * 0.62, H * 0.14, 70);
  s += smallYellowFlower(W * 0.76, H * 0.84, 66);
  return s;
}

function cardBees() {
  const [W, H] = SQ;
  let s = garden(W, H, H * 0.8, { stripes: false, sun: false });
  s += sunSky(W * 0.18, H * 0.2, 56, { rays: 12 });
  s += cloud(W * 0.3, H * 0.52, 62) + cloud(W * 0.82, H * 0.2, 54);
  s += bee(W * 0.66, H * 0.42, 74, -8);
  return s;
}

/** Cành táo nhiều lá, đi từ mép trái vào giữa; một quả nhỏ treo dưới cành. */
function cardFruit() {
  const [W, H] = SQ;
  let s = garden(W, H, H * 0.62, { sun: false });
  s += cloud(W * 0.74, H * 0.16, 64);
  const pts = [[-30, H * 0.3], [W * 0.25, H * 0.33], [W * 0.5, H * 0.38], [W * 0.78, H * 0.36], [W * 0.95, H * 0.3]];
  let back = "", front = "";
  const rand = rng(61);
  const at2 = (t) => {
    const i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
    const u = t * (pts.length - 1) - i;
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
  };
  for (let i = 0; i < 16; i++) {
    const t = 0.06 + (i / 15) * 0.9;
    const [x, y] = at2(t);
    const up = i % 2 ? -1 : 1;
    const ang = up < 0 ? -60 - rand() * 50 : 40 + rand() * 60;
    const len = 120 + rand() * 50;
    back += leaf(x, y, len * 1.04, len * 0.5, ang + 6, { fill: K.leafDeep, veinOn: false });
    front += leaf(x, y, len, len * 0.46, ang, { fill: i % 3 ? K.leaf : K.leafLight });
  }
  s += g(limb(pts, 34, 14, K.branch));
  s += g(back) + g(front, "paperFlat");
  // một quả nhỏ, treo dưới cành chỗ giữa
  const [ax, ay] = at2(0.46);
  s += apple(ax + 10, ay + 120, 50);
  return s;
}

/** Hai bông hoa táo trắng nhìn gần, giữa hoa sạch (nhị màu kem, không chấm phấn vàng). */
function cardPollen() {
  const [W, H] = SQ;
  let s = rect(0, 0, W, H, K.sky);
  // nền: cành và lá táo to phía sau
  s += g(limb([[-40, H * 0.86], [W * 0.4, H * 0.62], [W * 1.05, H * 0.5]], 46, 26, K.branch));
  let lv = "";
  [[W * 0.12, H * 0.78, -110, 260], [W * 0.3, H * 0.7, 60, 240], [W * 0.62, H * 0.58, -70, 250], [W * 0.82, H * 0.54, 70, 230], [W * 0.92, H * 0.5, -40, 200], [W * 0.05, H * 0.82, 120, 220]].forEach(([x, y, a, l], i) => {
    lv += leaf(x, y, l, l * 0.46, a, { fill: i % 2 ? K.leaf : K.leafDeep });
  });
  s += g(lv);
  const blossom = { petal: K.petal, back: K.petalPink, center: K.center, centerR: 0.24, anthers: 14, antherColor: K.stamen };
  s += flower5(W * 0.33, H * 0.4, 215, { ...blossom, turn: -80 });
  s += flower5(W * 0.73, H * 0.36, 170, { ...blossom, turn: -100 });
  return s;
}

/** Cận cảnh một bông hoa nhỏ: giữa hoa có một giọt mật vàng hoè rất nhỏ. */
function cardNectar() {
  const [W, H] = SQ;
  let s = garden(W, H, H * 0.2, { sun: false });
  // vài ngọn cỏ to phía trước làm thước: hoa nhỏ
  let blades = "";
  const rand = rng(62);
  for (let i = 0; i < 14; i++) {
    const x = rand() * W, h = 160 + rand() * 160;
    blades += P(`M${r2(x - 14)} ${r2(H + 10)} Q${r2(x - 4)} ${r2(H - h * 0.6)} ${r2(x + 18 + rand() * 30)} ${r2(H - h)} Q${r2(x + 6)} ${r2(H - h * 0.5)} ${r2(x + 14)} ${r2(H + 10)} Z`, i % 2 ? K.lawnDeep : K.leaf);
  }
  s += g(limb([[W * 0.5, H + 10], [W * 0.49, H * 0.78], [W * 0.5, H * 0.55]], 22, 16, K.leafDeep));
  s += g(leaf(W * 0.495, H * 0.8, 200, 80, -150, { fill: K.leaf }) + leaf(W * 0.5, H * 0.72, 190, 76, -28, { fill: K.leafLight }));
  s += flower5(W * 0.5, H * 0.45, 230, { petal: "#E9C9D9", back: "#CFA3BC", center: "#F1E3B8", centerR: 0.26, turn: -90 });
  // giọt mật bé xíu ở giữa
  s += g(drop(W * 0.5, H * 0.46, 21, K.nectar) + circ(W * 0.5 - 7, H * 0.455, 5, T.giay), "paperFlat");
  s += g(blades, "paperFlat");
  return s;
}

export const jobs = [
  [`${L}.arrange.arrange_flowers`, SQ, () => doc(SQ, cardFlowers(), { seed: 61 })],
  [`${L}.arrange.arrange_bees`, SQ, () => doc(SQ, cardBees(), { seed: 62 })],
  [`${L}.arrange.arrange_fruit`, SQ, () => doc(SQ, cardFruit(), { seed: 63 })],
  [`${L}.arrange.arrange_pollen`, SQ, () => doc(SQ, cardPollen(), { seed: 64 })],
  [`${L}.arrange.arrange_nectar`, SQ, () => doc(SQ, cardNectar(), { seed: 65 })],
];
