// SK-098 (designer 2, 03/12, lượt 7): mảnh giấy cắt riêng cho bài 4–6 của Discoverer #14 "Bảo vệ thiên nhiên".
// Import kit14.mjs của designer 1 (không sửa): bộ lọc giấy, màu K, cây, chim nhỏ, bướm, ong, ngọn đồi bài 6, máy xuất run().
// File này chỉ thêm:
// - overlay(svg, extra): chèn thêm lớp giấy lên một cảnh kit14 đã dựng (ví dụ cây con tiền cảnh trên ngọn đồi).
// - hillFront: cây con mới mọc và sâu trên lá ở tiền cảnh ngọn đồi (để thẻ "chim thả hạt" thấy rõ cây con).
// - bottle, riverBankScene, riverFloatScene, seaEdgeScene, crab: bài 4 câu q4 (cùng một chiếc chai: bờ sông → giữa dòng → mép sóng).
// - hornbill, figTree, figSeedling, figForestScene, openGroundScene: bài 6 câu q4 (cùng một con chim: ăn sung → bay → cây sung con).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperFlat / paperCut, nướng sẵn khi xuất JPEG).
import { K, T, C, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, doc, cloud, taperRibbon, sapling, bigTree, leaf, grassTuft, CARD } from "./kit14.mjs";

export { K, T, C, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, doc, cloud, taperRibbon, sapling, bigTree, leaf, grassTuft, CARD };

/** Màu thêm cho bài 4–6 (token style E hoặc màu tự nhiên dịu pha từ token; ghi pha gì). */
export const K2 = {
  // chai nhựa: gỉ đồng pha giấy (xanh nhạt trong), nắp chàm
  bottle: mix(T.gi_dong, T.giay, 0.62),
  bottleDeep: mix(T.gi_dong, T.giay, 0.38),
  bottleLight: mix(T.gi_dong, T.giay, 0.84),
  cap: T.cham,
  // sông: chàm pha gỉ đồng pha giấy
  river: mix(mix(T.cham, T.gi_dong, 0.5), T.giay, 0.42),
  riverDeep: mix(mix(T.cham, T.gi_dong, 0.5), T.giay, 0.22),
  riverLight: mix(mix(T.cham, T.gi_dong, 0.5), T.giay, 0.7),
  // biển, sóng, cát
  sea: mix(T.gi_dong, T.cham, 0.35),
  seaMid: mix(mix(T.gi_dong, T.cham, 0.35), T.giay, 0.3),
  seaLight: mix(T.gi_dong, T.giay, 0.55),
  foam: T.giay,
  sandWet: mix(T.giay_lom_deep, "#8A5E3B", 0.2),
  sandDry: mix(T.vang_hoe_light, T.giay, 0.45),
  sandMid: mix(T.vang_hoe_light, T.giay_lom_deep, 0.45),
  // ruộng hai bên sông: vàng hoè nhạt (lúa chín) và cỏ
  fieldGold: mix(T.vang_hoe_light, T.giay_lom_deep, 0.3),
  fieldGoldDeep: mix(T.vang_hoe, T.giay_lom_deep, 0.45),
  // cua: đỏ son pha vàng hoè
  crab: mix(T.do_son, T.vang_hoe, 0.35),
  crabDeep: mix(T.do_son, T.than_tre, 0.15),
  // chim hồng hoàng: than tre pha chữ phụ, bụng và dải đuôi giấy sáng, mỏ vàng hoè
  hornbill: mix(T.than_tre, "#4E4336", 0.35),
  hornbillDeep: T.than_tre,
  hornbillWhite: T.giay,
  beak: T.vang_hoe,
  beakLight: T.vang_hoe_light,
  beakDeep: T.vang_hoe_deep,
  casque: mix(T.vang_hoe, T.do_son, 0.35),
  // sung: đỏ son và đỏ son pha giấy
  fig: T.do_son,
  figLight: "#C9583F",
  figDeep: "#7E2A1C",
  // rừng
  forestFar: mix(K.forestDeep, C.sky, 0.45),
  forestYoung: mix(K.leafLight, K.forest, 0.35),
  caterpillar: "#8DB255", // lá tre pha giấy
  caterpillarDeep: "#5E8A3A",
};

/** Chèn thêm mảnh giấy lên một cảnh đã dựng (chuỗi SVG đầy đủ). */
export const overlay = (svg, extra) => svg.replace(/<\/svg>\s*$/, `${extra}</svg>`);

// ---------------------------------------------------------------------------
// Ngọn đồi bài 6: tiền cảnh

/** Cây con mới mọc ở sườn đồi gần (khung 1024), thứ tự và vị trí cố định. */
export function seedlingFront({ n = 5 } = {}) {
  const spots = [[110, 940, 112], [270, 990, 96], [440, 930, 120], [610, 994, 100], [770, 936, 116]];
  const kinds = ["round", "fan", "long", "round", "needle", "fan"];
  let s = "";
  spots.slice(0, n).forEach(([x, y, h], i) => {
    s += g(ell(x, y + 2, h * 0.32, h * 0.07, mix(K.grassDeep, T.than_tre, 0.18)), "paperCut");
    s += sapling(x, y, h, { kind: kinds[i], seed: 80 + i });
  });
  return s;
}

/** Sâu xanh bò trên một chiếc lá to ở góc tiền cảnh. (x, y) gốc lá. */
export function caterpillarLeaf(x, y, s = 1) {
  let out = leaf(x, y, -28, 190 * s, 92 * s, { col: K.leafLight, deep: K.leafDeep });
  out += leaf(x - 10 * s, y + 6 * s, -152, 150 * s, 72 * s, { col: K.leaf, deep: K.leafDeep });
  let body = "";
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const [bx, by] = at(x + 40 * s, y - 26 * s, 92 * s * t, -28);
    const lift = Math.sin(t * Math.PI * 2) * 6 * s;
    body += circ(bx, by - lift, (i === n - 1 ? 12 : 10.5) * s, i % 2 ? K2.caterpillar : K2.caterpillarDeep);
  }
  const [hx, hy] = at(x + 40 * s, y - 26 * s, 92 * s, -28);
  body += circ(hx + 4 * s, hy - 3 * s, 2.6 * s, T.than_tre);
  return out + g(body, "paperFlat");
}

// ---------------------------------------------------------------------------
// Bài 4: chai nhựa đi từ bờ sông ra biển

/** Chai nhựa nằm (nhìn ngang). (x, y) tâm thân chai; L dài cả chai; rot độ nghiêng. Không nhãn, không chữ. */
export function bottle(x, y, L = 120, { rot = 0, sink = 0, wet = false } = {}) {
  const w = L * 0.3;
  const body = blob([[-L * 0.5, -w * 0.5], [L * 0.18, -w * 0.52], [L * 0.3, -w * 0.28], [L * 0.36, -w * 0.18], [L * 0.36, w * 0.18], [L * 0.3, w * 0.28], [L * 0.18, w * 0.52], [-L * 0.5, w * 0.5], [-L * 0.53, 0]]);
  let s = "";
  s += P(body, K2.bottleDeep, ` transform="translate(3 5)"`);
  s += P(body, K2.bottle);
  s += P(blob([[-L * 0.44, -w * 0.32], [L * 0.14, -w * 0.34], [L * 0.16, -w * 0.18], [-L * 0.44, -w * 0.14]]), K2.bottleLight, ' opacity="0.9"');
  s += P(poly([[-L * 0.2, -w * 0.5], [-L * 0.14, -w * 0.5], [-L * 0.14, w * 0.5], [-L * 0.2, w * 0.5]]), K2.bottleDeep, ' opacity="0.55"');
  s += rect(L * 0.36, -w * 0.22, L * 0.12, w * 0.44, K2.cap, ` rx="${r2(w * 0.08)}"`);
  let out = g(`<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${s}</g>`, "paperE");
  if (sink) {
    // nửa dưới chìm: một dải nước phủ lên phần dưới chai
    out += g(P(blob([[x - L * 0.62, y + w * sink * 0.2], [x, y + w * 0.05], [x + L * 0.6, y + w * sink * 0.2], [x + L * 0.62, y + w * 0.9], [x - L * 0.62, y + w * 0.9]]), wet ? K2.seaLight : K2.river, ' opacity="0.92"'), "paperCut");
  }
  return out;
}

/** Gợn nước giấy mảnh, dẹt, kéo dài theo chiều chảy (không mũi tên). */
function ripple(x, y, L, color = K2.riverLight, op = 0.9) {
  return P(blob([[x - L / 2, y], [x - L * 0.1, y - 4], [x + L / 2, y - 1], [x + L * 0.1, y + 4]]), color, ` opacity="${op}"`);
}

/** Thẻ dọc: bờ sông có cỏ và một cây nhỏ; chai nằm nghiêng trên cỏ sát mép nước; sông chảy sang phải. */
export function riverBankScene({ W = CARD.W, H = CARD.H } = {}) {
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(rect(0, 0, W, 210, mix(K.sky, K.skyPale, 0.4)), "paperCut");
  b += cloud({ cx: 190, cy: 150, w: 190, seed: 4 }) + cloud({ cx: 590, cy: 110, w: 150, seed: 7 });
  // đồi xa và bờ bên kia
  b += g(P(`M-10 470 Q160 360 360 420 Q540 350 778 400 L778 520 L-10 520 Z`, K.hillFar), "paperFlat");
  b += g(P(`M-10 500 Q200 470 400 488 Q600 466 778 480 L778 560 L-10 560 Z`, K.grassTop), "paperE");
  b += g(P(`M-10 528 Q260 512 520 522 Q660 516 778 522 L778 566 L-10 566 Z`, K.grass), "paperFlat");
  // sông (nằm ngang, rộng dần về phải)
  b += g(P(`M-10 548 Q300 540 778 552 L778 742 Q420 712 -10 690 Z`, K2.riverDeep), "paperFlat");
  b += g(P(`M-10 556 Q300 548 778 560 L778 728 Q420 700 -10 678 Z`, K2.river));
  let r = "";
  for (const [x, y, L] of [[110, 600, 120], [330, 584, 150], [560, 612, 140], [250, 650, 110], [640, 670, 120], [440, 640, 90]]) r += ripple(x, y, L);
  b += g(r, "paperCut");
  // bờ gần: cỏ phủ, mép bờ cong
  b += g(P(`M-10 ${H} L-10 700 Q160 690 330 716 Q520 742 778 738 L778 ${H} Z`, K.grassDeep), "paperE");
  b += g(P(`M-10 ${H} L-10 724 Q180 712 340 736 Q540 764 778 760 L778 ${H} Z`, K.grass), "paperE");
  b += g(P(`M-10 ${H} L-10 840 Q260 820 520 850 Q660 864 778 852 L778 ${H} Z`, K.grassTop), "paperFlat");
  // cây nhỏ bên trái
  b += bigTree(120, 760, 300, { kind: "round", seed: 5 });
  for (const [x, y, h, s2] of [[300, 760, 44, 1], [560, 790, 50, 2], [700, 776, 40, 3], [230, 880, 56, 4], [470, 900, 60, 5], [660, 930, 52, 6]]) b += grassTuft(x, y, h, { seed: s2, n: 7 });
  // chai nằm sát mép nước
  b += bottle(452, 752, 150, { rot: -8 });
  return doc(W, H, b);
}

/** Thẻ dọc: khúc sông rộng chảy giữa đồng ra biển xa; cùng chiếc chai nổi giữa dòng. */
export function riverFloatScene({ W = CARD.W, H = CARD.H } = {}) {
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(rect(0, 0, W, 190, mix(K.sky, K.skyPale, 0.4)), "paperCut");
  b += cloud({ cx: 560, cy: 140, w: 180, seed: 9 }) + cloud({ cx: 160, cy: 100, w: 130, seed: 2 });
  // dải biển ở chân trời
  b += g(rect(-10, 300, W + 20, 46, K2.seaMid), "paperFlat");
  b += g(rect(-10, 312, W + 20, 12, K2.seaLight, ' opacity="0.8"'), "paperCut");
  // đồng hai bên: ô ruộng vàng và cỏ, xa nhỏ gần to
  b += g(P(`M-10 ${H} L-10 340 L778 340 L778 ${H} Z`, K.grassTop), "paperFlat");
  b += g(P(`M-10 420 L250 360 L330 360 L-10 520 Z`, K2.fieldGold), "paperFlat");
  b += g(P(`M778 430 L470 360 L540 360 L778 540 Z`, K2.fieldGold), "paperFlat");
  b += g(P(`M-10 640 L200 470 L250 470 L-10 760 Z`, K.grass), "paperFlat");
  b += g(P(`M778 660 L590 480 L640 480 L778 790 Z`, K.grass), "paperFlat");
  // hàng cây nhỏ ven sông xa
  for (const [x, y, h] of [[300, 372, 40], [250, 392, 48], [480, 372, 40], [536, 394, 50]]) b += bigTree(x, y, h, { kind: "round", seed: Math.round(x) });
  // sông uốn khúc: hẹp ở xa (đổ ra biển), rộng ở gần
  const mid = [[385, 344], [368, 440], [410, 560], [356, 700], [404, 860], [384, H + 10]];
  const river = (w0, w1) => taperRibbon(mid, w0, w1);
  b += g(P(river(34, 360), K2.riverDeep), "paperFlat");
  b += g(P(river(24, 330), K2.river));
  let r = "";
  for (const [x, y, L] of [[376, 410, 18], [392, 500, 30], [400, 600, 44], [340, 760, 70], [430, 880, 90], [330, 960, 90]]) r += ripple(x, y, L);
  b += g(r, "paperCut");
  // bờ gần hai bên có cỏ
  b += g(P(`M-10 ${H} L-10 800 Q40 830 70 ${H} Z`, K.grassDeep), "paperE");
  b += g(P(`M778 ${H} L778 820 Q720 860 700 ${H} Z`, K.grassDeep), "paperE");
  // chai nổi giữa dòng (nửa dưới chìm)
  b += bottle(380, 690, 110, { rot: 12, sink: 1 });
  return doc(W, H, b);
}

/** Cua nhỏ nhìn từ trên xuống. (x, y) tâm mai; s cỡ (1 ≈ ngang 70). */
export function crab(x, y, s = 1) {
  let legs = "";
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const a = side > 0 ? -30 + i * 30 : 210 - i * 30;
      const [x1, y1] = at(x, y, 22 * s, a), [x2, y2] = at(x, y, 40 * s, a + side * 12);
      legs += P(poly([[x1, y1 - 2 * s], [x2, y2 - 2 * s], [x2, y2 + 2 * s], [x1, y1 + 2 * s]]), K2.crabDeep);
    }
  }
  let s2 = g(legs, "paperFlat");
  // càng
  for (const side of [-1, 1]) s2 += g(ell(x + side * 26 * s, y - 22 * s, 10 * s, 7 * s, K2.crab), "paperFlat");
  s2 += g(ell(x, y, 24 * s, 17 * s, K2.crab));
  s2 += g(ell(x, y - 4 * s, 15 * s, 9 * s, mix(K2.crab, T.giay, 0.3)), "paperCut");
  s2 += circ(x - 7 * s, y - 16 * s, 2.6 * s, T.than_tre) + circ(x + 7 * s, y - 16 * s, 2.6 * s, T.than_tre);
  return s2;
}

/** Thẻ dọc: bãi cát và sóng biển; chiếc chai nằm ở mép sóng; một con cua nhỏ ở xa (không chạm chai). */
export function seaEdgeScene({ W = CARD.W, H = CARD.H } = {}) {
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(rect(0, 0, W, 200, mix(K.sky, K.skyPale, 0.4)), "paperCut");
  b += cloud({ cx: 230, cy: 150, w: 200, seed: 6 }) + cloud({ cx: 620, cy: 210, w: 140, seed: 8 });
  // biển: ba dải đậm dần về gần
  b += g(rect(-10, 330, W + 20, 120, K2.seaMid), "paperFlat");
  b += g(P(`M-10 420 Q200 404 400 418 Q600 430 778 414 L778 560 L-10 560 Z`, K2.sea), "paperFlat");
  b += g(P(`M-10 500 Q190 486 380 500 Q590 516 778 498 L778 610 L-10 610 Z`, K2.seaLight));
  // bọt sóng: dải giấy sáng mép lượn
  const foamEdge = (y0, amp, seed) => {
    const rand = rng(seed);
    let d = `M-10 ${y0 + 30}`;
    for (let x = -10; x <= 790; x += 64) d += ` Q${r2(x + 32)} ${r2(y0 - amp - rand() * amp)} ${r2(x + 64)} ${r2(y0 + rand() * 6)}`;
    return `${d} L790 ${y0 + 42} L-10 ${y0 + 42} Z`;
  };
  b += g(P(foamEdge(590, 10, 3), K2.foam), "paperE");
  // cát ướt rồi cát khô
  b += g(P(`M-10 ${H} L-10 626 Q260 640 520 628 Q660 622 778 630 L778 ${H} Z`, K2.sandWet), "paperE");
  b += g(P(foamEdge(624, 6, 5), K2.foam, ' opacity="0.75"'), "paperCut");
  b += g(P(`M-10 ${H} L-10 720 Q240 700 480 716 Q640 728 778 712 L778 ${H} Z`, K2.sandMid), "paperE");
  b += g(P(`M-10 ${H} L-10 800 Q300 782 560 800 Q680 808 778 796 L778 ${H} Z`, K2.sandDry), "paperE");
  // vài viên sỏi, vỏ ốc nhỏ
  let pebbles = "";
  for (const [x, y, r] of [[120, 880, 10], [210, 930, 7], [520, 900, 9], [690, 960, 8], [80, 980, 6]]) pebbles += ell(x, y, r * 1.4, r, mix(T.giay_lom_deep, "#4E4336", 0.25));
  b += g(pebbles, "paperFlat");
  // chai nằm ở mép sóng (bọt sóng liếm tới)
  b += bottle(330, 648, 140, { rot: 6 });
  b += g(P(blob([[214, 676], [280, 660], [350, 672], [420, 664], [452, 676], [400, 688], [300, 690]]), K2.foam, ' opacity="0.8"'), "paperCut");
  // cua nhỏ ở xa bên phải
  b += crab(640, 846, 0.7);
  return doc(W, H, b);
}

// ---------------------------------------------------------------------------
// Bài 6 câu q4: con chim hồng hoàng mang hạt sung đi xa

/**
 * Chim hồng hoàng (giấy cắt, nhìn ngang). (x, y) chân đậu (perch) hoặc tâm thân (fly); s (1 ≈ thân dài 220).
 * fig: ngậm một quả sung ở chóp mỏ. Thân than tre, bụng và dải đuôi giấy sáng, mỏ cong vàng hoè có mũ sừng.
 */
export function hornbill(x, y, s = 1, { dir = 1, pose = "perch", fig = false } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  const head = (hx, hy) => {
    let h = "";
    // mỏ: lớp sẫm, mỏ, sọc sáng, mũ sừng
    h += g(P(blob([pt(hx + 12, hy - 4), pt(hx + 70, hy + 6), pt(hx + 104, hy + 30), pt(hx + 66, hy + 22), pt(hx + 14, hy + 12)]), K2.beakDeep), "paperFlat");
    h += g(P(blob([pt(hx + 12, hy - 8), pt(hx + 66, hy - 2), pt(hx + 100, hy + 24), pt(hx + 62, hy + 14), pt(hx + 14, hy + 6)]), K2.beak), "paperE");
    h += g(P(blob([pt(hx + 10, hy - 14), pt(hx + 40, hy - 30), pt(hx + 66, hy - 22), pt(hx + 56, hy - 6), pt(hx + 16, hy - 4)]), K2.casque), "paperE");
    h += g(P(blob([pt(hx + 22, hy - 18), pt(hx + 44, hy - 26), pt(hx + 56, hy - 18), pt(hx + 40, hy - 12)]), K2.beakLight), "paperCut");
    // đầu
    h += g(circ(X(hx), Y(hy), 26 * s, K2.hornbill), "paperE");
    h += g(circ(X(hx + 6), Y(hy - 4), 7.5 * s, K2.hornbillWhite), "paperCut");
    h += g(circ(X(hx + 7), Y(hy - 4), 4 * s, T.than_tre), "paperCut");
    if (fig) {
      const [fx, fy] = pt(hx + 100, hy + 30);
      h += g(circ(fx, fy, 13 * s, K2.fig) + circ(fx - 3 * s * dir, fy - 4 * s, 5 * s, K2.figLight), "paperE");
    }
    return h;
  };
  if (pose === "fly") {
    // cánh xa (nâng lên), đuôi dài, thân, cánh gần (hạ xuống) có viền giấy sáng ở mép sau
    svg += g(P(blob([pt(-30, -16), pt(-70, -110), pt(-20, -150), pt(30, -100), pt(30, -20)]), K2.hornbillDeep), "paperFlat");
    svg += g(P(blob([pt(-34, -150), pt(-10, -160), pt(-2, -138), pt(-24, -128)]), K2.hornbillWhite), "paperCut");
    svg += g(P(poly([pt(-100, -10), pt(-210, -30), pt(-210, 22), pt(-100, 12)]), K2.hornbill), "paperFlat");
    svg += g(P(poly([pt(-176, -26), pt(-210, -30), pt(-210, 22), pt(-176, 18)]), K2.hornbillWhite), "paperCut");
    svg += g(P(blob([pt(-110, 0), pt(-50, -30), pt(40, -28), pt(76, -6), pt(40, 24), pt(-60, 22)]), K2.hornbill));
    svg += g(P(blob([pt(-70, 12), pt(-20, 6), pt(30, 14), pt(-10, 24), pt(-60, 22)]), K2.hornbillWhite), "paperCut");
    svg += head(90, -22);
    svg += g(P(blob([pt(-20, -6), pt(-60, 60), pt(-30, 130), pt(24, 80), pt(34, 0)]), mix(K2.hornbill, T.giay, 0.12)), "paperE");
    svg += g(P(blob([pt(-36, 112), pt(-28, 136), pt(-6, 122), pt(-14, 100)]), K2.hornbillWhite), "paperCut");
    return svg;
  }
  // đậu: đuôi rủ, chân, thân, cánh xếp, đầu
  svg += g(P(poly([pt(-40, -60), pt(-118, 70), pt(-90, 84), pt(-26, -40)]), K2.hornbill), "paperFlat");
  svg += g(P(poly([pt(-100, 40), pt(-118, 70), pt(-90, 84), pt(-76, 56)]), K2.hornbillWhite), "paperCut");
  const legC = mix(T.giay_lom_deep, "#4E4336", 0.4);
  svg += g(P(poly([pt(-6, -12), pt(2, -12), pt(4, 0), pt(-8, 0)]), legC) + P(poly([pt(14, -12), pt(22, -12), pt(24, 0), pt(12, 0)]), legC), "paperCut");
  svg += g(P(blob([pt(-56, -60), pt(-20, -120), pt(36, -128), pt(60, -90), pt(44, -30), pt(-6, -10)]), K2.hornbill));
  svg += g(P(blob([pt(-4, -40), pt(34, -50), pt(40, -26), pt(6, -14)]), K2.hornbillWhite), "paperCut");
  svg += g(P(blob([pt(-50, -64), pt(-12, -108), pt(26, -96), pt(10, -50), pt(-30, -36)]), K2.hornbillDeep), "paperFlat");
  svg += head(54, -128);
  return svg;
}

/** Cây sung: thân to, cành ngang, tán xanh; quả sung đỏ mọc thành chùm trên thân và cành. */
export function figTree({ W = CARD.W, base = 1024, figs = 22, seed = 7 } = {}) {
  const rand = rng(seed);
  let s = "";
  // tán phía sau
  for (const [x, y, rx, ry, c] of [[140, 250, 230, 170, K.leafDeep], [560, 200, 260, 180, K.leafDeep], [380, 120, 240, 140, K.forest], [700, 330, 160, 130, K.forest]]) s += g(ell(x, y, rx, ry, c), "paperE");
  // thân và cành
  s += g(P(poly([[40, base], [190, base], [180, 520], [150, 300], [110, 300], [80, 520]]), K.bark), "paperE");
  s += g(P(poly([[150, 470], [W + 10, 420], [W + 10, 462], [160, 520]]), K.bark), "paperE");
  s += g(P(poly([[120, 330], [330, 250], [340, 276], [140, 370]]), K.barkDeep), "paperFlat");
  s += g(P(poly([[96, 560], [130, 560], [132, base], [100, base]]), K.barkDeep, ' opacity="0.55"'), "paperCut");
  // lá trước
  let lv = "";
  for (let i = 0; i < 12; i++) {
    const lx = 200 + rand() * (W - 220), ly = 300 + rand() * 120;
    lv += leaf(lx, ly, -60 - rand() * 60, 70, 36, { col: i % 2 ? K.leaf : K.leafLight, deep: K.leafDeep, vein: false, filter: "paperFlat" });
  }
  s += lv;
  // quả sung: chùm trên thân và cành
  let f = "";
  const spots = [];
  for (let i = 0; i < figs; i++) {
    if (i % 3 === 0) spots.push([90 + rand() * 90, 560 + rand() * 340]);
    else spots.push([200 + rand() * (W - 240), 470 + (rand() - 0.5) * 40]);
  }
  for (const [fx, fy] of spots) f += circ(fx, fy, 13, K2.fig) + circ(fx - 3, fy - 4, 5, K2.figLight);
  s += g(f, "paperFlat");
  return s;
}

/** Thẻ dọc: trong rừng, cây sung nhiều quả đỏ; chim hồng hoàng đậu trên cành, mỏ ngậm một quả sung. */
export function figForestScene({ W = CARD.W, H = CARD.H } = {}) {
  let b = rect(0, 0, W, H, mix(K.skyPale, K.leafLight, 0.25));
  // rừng xa phía sau
  b += g(P(`M-10 ${H} L-10 520 Q80 440 180 500 Q280 420 380 490 Q500 420 600 500 Q690 440 778 480 L778 ${H} Z`, K2.forestFar), "paperFlat");
  b += g(P(`M-10 ${H} L-10 700 Q160 660 380 690 Q580 650 778 690 L778 ${H} Z`, K.forestDeep), "paperFlat");
  b += figTree({ W, base: H });
  // cành chim đậu (ngang trước tán)
  b += g(P(poly([[180, 470], [W + 10, 420], [W + 10, 450], [190, 500]]), K.bark), "paperE");
  b += hornbill(470, 446, 1.15, { dir: 1, fig: true });
  // dương xỉ, cây bụi dưới gốc
  for (const [x, y, h, s2] of [[300, 1000, 90, 1], [520, 990, 100, 2], [700, 1010, 80, 3]]) b += grassTuft(x, y, h, { seed: s2, n: 9 });
  return doc(W, H, b);
}

/** Cây sung con hai lá nhú khỏi đất. (x, y) gốc; s (1 ≈ cao 90). */
export function figSeedling(x, y, s = 1) {
  let out = g(ell(x, y + 4 * s, 46 * s, 10 * s, mix(K.soilDeep, T.than_tre, 0.15)), "paperCut");
  out += g(ell(x, y, 30 * s, 8 * s, K.soilDeep), "paperFlat");
  out += g(P(poly([[x - 3 * s, y], [x + 3 * s, y], [x + 2 * s, y - 70 * s], [x - 2 * s, y - 70 * s]]), K.leafDeep), "paperFlat");
  out += leaf(x, y - 66 * s, -150, 62 * s, 34 * s, { col: K.leafLight, deep: K.leafDeep });
  out += leaf(x, y - 70 * s, -30, 66 * s, 36 * s, { col: K.leaf, deep: K.leafDeep });
  return out;
}

/** Chim rất xa trên trời: hình chim dang cánh nhỏ (không phải nét). */
function farBird(x, y, s = 1, color = K2.hornbill) {
  return g(P(blob([[x - 26 * s, y - 6 * s], [x - 10 * s, y - 12 * s], [x, y - 2 * s], [x + 10 * s, y - 12 * s], [x + 26 * s, y - 6 * s], [x + 10 * s, y - 4 * s], [x, y + 5 * s], [x - 10 * s, y - 4 * s]]), color), "paperFlat");
}

/**
 * Thẻ dọc: bãi đất trống, xa xa là bìa rừng. bird: "fly" chim hồng hoàng to bay ngang giữa thẻ; "far" chỉ còn bóng
 * chim nhỏ trên trời. sprout: cây sung con nhú lên ở tiền cảnh. young: bìa rừng non (cây thấp, xanh nhạt hơn).
 */
export function openGroundScene({ W = CARD.W, H = CARD.H, bird = "fly", sprout = false, young = false } = {}) {
  let b = rect(0, 0, W, H, K.skyPale);
  b += g(rect(0, 0, W, 240, mix(K.sky, K.skyPale, 0.4)), "paperCut");
  b += cloud({ cx: 170, cy: 170, w: 180, seed: 11 }) + cloud({ cx: 600, cy: 120, w: 150, seed: 13 });
  // bìa rừng xa (cùng chỗ ở hai thẻ)
  b += g(P(`M-10 640 L-10 520 Q40 470 90 510 Q140 450 200 500 Q260 440 320 500 Q380 460 430 510 Q500 450 560 506 Q620 460 680 500 Q730 470 778 500 L778 640 Z`, young ? K2.forestYoung : K.forestDeep), "paperFlat");
  b += g(P(`M-10 640 L-10 560 Q90 530 180 556 Q300 520 420 552 Q560 524 680 552 Q740 540 778 548 L778 640 Z`, young ? mix(K2.forestYoung, K.leafLight, 0.4) : K.forest), "paperE");
  // bãi đất trống
  b += g(P(`M-10 ${H} L-10 600 Q260 584 520 600 Q660 606 778 596 L778 ${H} Z`, K.soilLight), "paperE");
  b += g(P(`M-10 ${H} L-10 760 Q300 740 560 762 Q680 770 778 760 L778 ${H} Z`, mix(K.soil, K.soilLight, 0.4)), "paperFlat");
  for (const [x, y, h, s2] of [[90, 640, 36, 1], [520, 650, 32, 2], [700, 700, 40, 3], [180, 820, 42, 4], [620, 880, 38, 5]]) b += grassTuft(x, y, h, { seed: s2, n: 6, dry: true });
  if (sprout) b += figSeedling(384, 870, 1.5);
  if (bird === "fly") b += hornbill(400, 380, 1.15, { dir: 1, pose: "fly" });
  else if (bird === "far") b += farBird(600, 170, 0.9);
  return doc(W, H, b);
}
