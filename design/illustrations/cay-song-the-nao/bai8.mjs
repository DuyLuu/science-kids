// SK-095 bài 8 Cây mới từ cành, từ củ (08-cay-moi-tu-canh-tu-cu.md):
// - nền bảng Chơi arrange_board/cycle (5:6, 854×1024): luống khoai tây nhìn nghiêng, nửa trên là mặt đất, nửa dưới là
//   lát cắt đất; bốn góc: hố trồng trống (dưới trái), chấm mầm (trên trái), khóm lá dưới nắng (trên phải), củ mờ trong
//   đất (dưới phải); Mặt Trời giữa trên; giữa vòng để trống cho bốn ô.
// - bộ "bậu cửa sổ": hình câu q5 (4:3) và bốn thẻ xếp thứ tự (768×1024): cành trong cốc → ra rễ → trồng vào chậu → cây rậm.
import { K, C, T, doc, g, P, circ, ell, rect, r2, rng, tornBand, sunSky, cloud, leaf, limb, windowWall, glassCup, pot, cuttingStem, whiteRoots, bush, tuber } from "./kit69.mjs";

const L = "cay-moi-tu-canh-tu-cu";
const BG = [854, 1024], Q43 = [1024, 768], CARD = [768, 1024];

function gardenBed() {
  const [W, H] = BG;
  const G = H * 0.47; // mặt đất
  let s = rect(0, 0, W, H, K.skyPale);
  s += sunSky(W * 0.5, H * 0.1, 58, { rays: 14 });
  s += cloud(W * 0.15, H * 0.12, 46);
  // dải đất mặt (nhìn nghiêng) rồi lát cắt đất ba lớp
  s += g(P(tornBand(-20, W + 20, G - 14, H + 20, 4, 81, 70), K.soilTop));
  s += g(P(tornBand(-20, W + 20, G + 10, H + 20, 4, 82, 90), K.soil), "paperFlat");
  s += g(P(tornBand(-20, W + 20, G + (H - G) * 0.45, H + 20, 6, 83, 110), K.soilDeep), "paperFlat");
  // hạt đất nhỏ rải trong lát cắt
  const rand = rng(84);
  let grit = "";
  for (let i = 0; i < 46; i++) {
    const x = rand() * W, y = G + 40 + rand() * (H - G - 60);
    grit += ell(x, y, 6 + rand() * 8, 4 + rand() * 5, i % 2 ? K.soilDeep : mix3(K.soil, K.sandDeep), ' opacity="0.7"');
  }
  s += g(grit, "paperCut");
  // dưới trái: hố trồng trống (chỗ trũng nhỏ ở mặt đất)
  s += g(P(`M${r2(W * 0.08)} ${r2(G - 12)} Q${r2(W * 0.17)} ${r2(G + 52)} ${r2(W * 0.26)} ${r2(G - 12)} Z`, K.soilDark), "paperFlat");
  s += g(ell(W * 0.17, G + H * 0.17, W * 0.1, H * 0.035, K.soilDark, ' opacity="0.55"'), "paperCut");
  // trên trái: một chấm mầm nhỏ nhú khỏi mặt đất
  const sx = W * 0.2, sy = G - 14;
  s += g(limb([[sx, sy + 4], [sx - 2, sy - 30], [sx + 4, sy - 54]], 9, 6, K.leafDeep) + leaf(sx + 2, sy - 50, 46, 22, -40, { fill: K.leafLight }) + leaf(sx + 2, sy - 46, 40, 20, -150, { fill: K.leaf }));
  // trên phải: mấy khóm lá khoai tây xanh dưới nắng
  s += bush(W * 0.74, G - 12, 210, { seed: 85, n: 15, flowers: 3 });
  s += bush(W * 0.92, G - 10, 170, { seed: 86, n: 12, flowers: 1 });
  // dưới phải: vài củ tròn mờ trong đất, rễ con nối lên gốc khóm lá
  s += g(limb([[W * 0.74, G], [W * 0.73, G + 70], [W * 0.68, G + 140]], 7, 4, K.rootWhite) + limb([[W * 0.74, G + 40], [W * 0.82, G + 120], [W * 0.86, G + 190]], 6, 3, K.rootWhite), "paperCut", ' opacity="0.7"');
  s += tuber(W * 0.68, H * 0.69, 44, { seed: 1, ang: 10, opacity: 0.72 });
  s += tuber(W * 0.86, H * 0.74, 50, { seed: 2, ang: -12, opacity: 0.72 });
  s += tuber(W * 0.76, H * 0.85, 40, { seed: 3, ang: 24, opacity: 0.72 });
  return s;
}
function mix3(a, b) {
  const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return "#" + A.map((v, i) => Math.round((v + B[i]) / 2).toString(16).padStart(2, "0")).join("");
}

/** Bậu cửa sổ có cốc nước và chậu đất. stage: "empty" | "glass" | "roots" | "soil" | "plant". */
function sill(W, H, stage) {
  const sillY = H * (W > H ? 0.74 : 0.7);
  let s = windowWall(W, H, sillY);
  const base = sillY + 14;
  const gw = W > H ? 150 : 170, gh = W > H ? 250 : 290;
  const gx = W * (W > H ? 0.33 : 0.29), px = W * (W > H ? 0.66 : 0.71);
  const cup = glassCup(gx, base, gw, gh, { water: 0.6 });
  s += cup.back;
  if (stage === "glass" || stage === "roots") {
    const y0 = base - gh * 0.3;
    if (stage === "roots") s += whiteRoots(gx, y0 - 4, gh * 0.27, 12, 88, "#FFFFFF");
    s += cuttingStem(gx, y0, base - gh - 170, { leaves: 4, seed: 3 });
  }
  s += cup.front;
  const pw = W > H ? 230 : 250, ph = W > H ? 190 : 210;
  const pt = pot(px, base, pw, ph);
  if (stage === "soil") s += cuttingStem(px, pt.soilY + 6, pt.soilY - 190, { leaves: 4, seed: 3 });
  if (stage === "plant") s += bush(px, pt.soilY + 4, 330, { seed: 89, n: 17 });
  s += pt.pot;
  return s;
}

export const jobs = [
  [`${L}.arrange.background_image`, BG, () => doc(BG, gardenBed(), { seed: 80 })],
  [`${L}.q5`, Q43, () => doc(Q43, sill(...Q43, "empty"), { seed: 81 })],
  [`${L}.q5.q5_glass`, CARD, () => doc(CARD, sill(...CARD, "glass"), { seed: 82 })],
  [`${L}.q5.q5_roots`, CARD, () => doc(CARD, sill(...CARD, "roots"), { seed: 82 })],
  [`${L}.q5.q5_soil`, CARD, () => doc(CARD, sill(...CARD, "soil"), { seed: 82 })],
  [`${L}.q5.q5_plant`, CARD, () => doc(CARD, sill(...CARD, "plant"), { seed: 82 })],
];
