// SK-098 (designer 1, 03/12): hình giấy cắt bài 2 "Săn mồi và cân bằng tự nhiên"
// (content/discoverer/bao-ve-thien-nhien/02-san-moi-va-can-bang-tu-nhien.md).
// 1) Chơi arrange_board/cycle: nền 5:6 rừng thông tuyết (giữa trống, không con vật) và bốn thẻ vuông cùng một cảnh,
//    chỉ khác số thỏ tuyết (trắng, chóp tai đen) và số linh miêu Canada (nâu xám, chỏm lông tai đen, đuôi cụt chóp đen),
//    và độ xanh của cành non (thỏ đông thì cành bị gặm trụi, thỏ ít thì cành non mọc lại):
//    - arrange_many_hares: sáu thỏ gặm cành, một linh miêu nhỏ ở bìa rừng xa;
//    - arrange_more_lynx: năm thỏ, ba linh miêu ở bìa rừng (mẹ và hai con non);
//    - arrange_fewer_hares: ba linh miêu, hai thỏ nấp dưới bụi; cành trụi;
//    - arrange_fewer_lynx: một linh miêu ngồi ở bìa rừng, hai thỏ, nhiều cành non xanh nhô khỏi tuyết.
//    Không cảnh vồ mồi; linh miêu đứng hay ngồi, không chạy về phía thỏ.
// 2) Câu q4 order_sequence: ba thẻ dọc 768×1024 cùng một cành hồng: nhiều rệp (lá quăn, chưa có bọ rùa) → hai bọ rùa
//    tới (một bay, một đậu) → còn hai rệp, một bọ rùa, lá non tươi và một nụ hồng.
// Không chữ, không số, không mũi tên.
// Chạy từ gốc repo: node design/illustrations/bao-ve-thien-nhien/bai2.mjs [--repo] [lọc]
import { SQ, CARD, BG56, K, C, T, doc, g, P, rect, circ, ell, poly, blob, mix, rng, tornBand, pine, leaf, leafShape, ladybird, taperRibbon, run } from "./kit14.mjs";

const L = "san-moi-va-can-bang-tu-nhien";

// ---------------------------------------------------------------------------
// Thỏ tuyết, linh miêu

/** Thỏ tuyết lông trắng mùa đông ngồi nhìn nghiêng, mặt về dir. (x, y) chân; s (1 ≈ cao 260 cả tai). look: "ahead" | "down". */
function hare(x, y, s = 1, { dir = 1, look = "ahead" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // bàn chân sau to (thỏ tuyết)
  svg += g(P(blob([pt(-86, -8), pt(-10, -16), pt(50, -6), pt(46, 6), pt(-86, 6)]), K.snowDeep), "paperFlat");
  // thân
  svg += g(P(blob([pt(-84, -20), pt(-94, -86), pt(-44, -134), pt(24, -126), pt(56, -70), pt(48, -8), pt(-24, 2)]), T.giay));
  svg += g(P(blob([pt(-80, -40), pt(-82, -90), pt(-50, -112), pt(-40, -60), pt(-50, -24)]), K.snowShade, ' opacity="0.8"'), "paperCut");
  svg += g(P(blob([pt(28, -48), pt(48, -44), pt(52, 2), pt(32, 4)]), K.snowShade), "paperFlat");
  const down = look === "down";
  const hx = down ? 78 : 58, hy = down ? -80 : -150;
  // tai: ngắn hơn thỏ nhà, chóp đen
  const ear = (off, c) => {
    const bx = hx - 20 + off, by = hy - 26;
    const tip = [bx - 24 + off * 0.4, by - 72];
    const shape = blob([pt(bx - 12, by), pt(bx - 26, by - 46), pt(tip[0], tip[1]), pt(bx + 4, by - 52), pt(bx + 12, by)]);
    const tipD = blob([pt(tip[0] - 6, tip[1] + 18), pt(tip[0], tip[1]), pt(tip[0] + 12, tip[1] + 16)]);
    return g(P(shape, c), "paperFlat") + g(P(tipD, T.than_tre), "paperCut");
  };
  svg += ear(-10, K.snowShade);
  const head = blob([pt(hx - 44, hy + 10), pt(hx - 28, hy - 30), pt(hx + 10, hy - 36), pt(hx + 42, hy - 8), pt(hx + 40, hy + 22), pt(hx + 4, hy + 36), pt(hx - 32, hy + 30)]);
  svg += g(P(head, T.giay), "paperE");
  svg += ear(10, T.giay);
  svg += g(circ(X(hx + 12), Y(hy - 6), 8 * s, T.than_tre) + circ(X(hx + 14), Y(hy - 9), 2.6 * s, T.giay), "paperCut");
  svg += g(circ(X(hx + 42), Y(hy + 8), 5 * s, K.rose), "paperCut");
  return svg;
}

/**
 * Linh miêu Canada nhìn nghiêng, mặt về dir. pose: "stand" | "sit". (x, y) chân; s (1 ≈ cao 300 khi đứng).
 * Lông nâu xám, chân dài bàn to, đuôi cụt chóp đen, tai có chỏm lông đen, râu má xoè.
 */
function lynx(x, y, s = 1, { dir = 1, pose = "stand" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  const fur = mix(T.giay_lom_deep, "#8C7A64", 0.55), deep = "#6E5F4E", light = "#D8CCB6";
  let svg = "";
  const leg = (lx, c, top) => P(blob([pt(lx - 14, top), pt(lx + 14, top), pt(lx + 13, -10), pt(lx + 22, 0), pt(lx - 16, 2), pt(lx - 14, -10)]), c);
  let hx, hy;
  if (pose === "stand") {
    svg += g(leg(-70, deep, -120) + leg(70, deep, -120), "paperFlat");
    svg += g(P(blob([pt(-96, -140), pt(-120, -168), pt(-112, -184), pt(-90, -170)]), fur) + P(blob([pt(-112, -168), pt(-124, -176), pt(-116, -188), pt(-104, -182)]), T.than_tre), "paperFlat"); // đuôi cụt
    svg += g(P(blob([pt(-104, -120), pt(-100, -176), pt(-40, -196), pt(40, -192), pt(98, -170), pt(108, -120), pt(70, -100), pt(-60, -100)]), fur));
    svg += g(P(blob([pt(-40, -108), pt(50, -108), pt(70, -100), pt(-30, -100)]), light, ' opacity="0.8"'), "paperCut");
    let spots = "";
    for (const [dx, dy] of [[-60, -160], [-20, -170], [20, -166], [-40, -136], [0, -142], [50, -150]]) spots += ell(X(dx), Y(dy), 7 * s, 4.5 * s, deep, ' opacity="0.5"');
    svg += g(spots, "paperCut");
    svg += g(leg(-90, fur, -130) + leg(92, fur, -130), "paperFlat");
    hx = 128; hy = -206;
    svg += g(P(blob([pt(70, -180), pt(104, -222), pt(140, -210), pt(130, -150), pt(96, -120)]), fur));
  } else {
    svg += g(P(blob([pt(-70, -20), pt(-120, -14), pt(-126, 0), pt(-70, 4)]), fur) + P(blob([pt(-112, -12), pt(-132, -6), pt(-126, 4), pt(-110, 4)]), T.than_tre), "paperFlat");
    svg += g(P(blob([pt(-80, -10), pt(-90, -110), pt(-40, -190), pt(40, -210), pt(84, -150), pt(70, -40), pt(40, 0), pt(-50, 4)]), fur));
    svg += g(P(blob([pt(-84, -50), pt(-72, -120), pt(-30, -130), pt(-10, -60), pt(-40, -6)]), deep, ' opacity="0.45"'), "paperCut");
    svg += g(P(blob([pt(-90, -8), pt(-40, -14), pt(-4, -4), pt(-6, 6), pt(-90, 6)]), deep), "paperFlat");
    svg += g(leg(40, deep, -130) + leg(66, fur, -130), "paperFlat");
    svg += g(P(blob([pt(46, -190), pt(80, -170), pt(74, -110), pt(46, -100)]), light, ' opacity="0.8"'), "paperCut");
    hx = 92; hy = -236;
  }
  // tai: tam giác có chỏm lông đen
  const earT = (ex, c) => P(poly([pt(ex - 16, hy - 28), pt(ex - 4, hy - 74), pt(ex + 14, hy - 30)]), c) + P(poly([pt(ex - 7, hy - 70), pt(ex - 3, hy - 104), pt(ex + 1, hy - 70)]), T.than_tre);
  svg += g(earT(hx - 22, deep), "paperFlat");
  // râu má xoè (ruff) sáng, đầu tròn
  svg += g(P(blob([pt(hx - 44, hy + 6), pt(hx - 30, hy - 34), pt(hx + 14, hy - 40), pt(hx + 46, hy - 14), pt(hx + 50, hy + 18), pt(hx + 30, hy + 52), pt(hx + 4, hy + 40), pt(hx - 20, hy + 54), pt(hx - 40, hy + 34)]), light), "paperE");
  svg += g(P(blob([pt(hx - 34, hy + 4), pt(hx - 22, hy - 30), pt(hx + 12, hy - 34), pt(hx + 40, hy - 10), pt(hx + 42, hy + 16), pt(hx + 10, hy + 30), pt(hx - 24, hy + 26)]), fur), "paperFlat");
  svg += g(earT(hx + 4, fur), "paperFlat");
  // mõm sáng, mũi, mắt
  svg += g(P(blob([pt(hx + 14, hy + 4), pt(hx + 44, hy + 2), pt(hx + 46, hy + 22), pt(hx + 18, hy + 26)]), light), "paperCut");
  svg += g(circ(X(hx + 46), Y(hy + 6), 5 * s, "#5A3E36") + circ(X(hx + 18), Y(hy - 10), 6.5 * s, T.than_tre) + circ(X(hx + 19.5), Y(hy - 12), 2.2 * s, T.vang_hoe_light), "paperCut");
  return svg;
}

// ---------------------------------------------------------------------------
// Rừng thông tuyết

/** Cành non nhô khỏi tuyết: vài que nâu đỏ; green 0 … 1 = số chồi xanh (0 = bị gặm trụi). */
function twigs(x, base, h, { green = 1, seed = 3 } = {}) {
  const rand = rng(seed);
  let st = "", buds = "";
  for (let i = 0; i < 5; i++) {
    const lean = (i - 2) * h * 0.16 + (rand() - 0.5) * h * 0.1, hh = h * (0.6 + rand() * 0.4);
    const pts = [[x + (i - 2) * 4, base], [x + lean * 0.5, base - hh * 0.5], [x + lean, base - hh]];
    st += P(taperRibbon(pts, 6, 2.6, 10), "#7A4A34");
    if (rand() < green) {
      buds += P(leafShape(x + lean, base - hh + 2, -90 + (lean > 0 ? 25 : -25), h * 0.28, h * 0.1), K.leafLight);
      buds += P(leafShape(x + lean * 0.6, base - hh * 0.62, lean > 0 ? -20 : -160, h * 0.22, h * 0.08), K.leaf);
    }
  }
  return g(st, "paperFlat") + (buds ? g(buds, "paperFlat") : "");
}

/** Bụi thấp phủ tuyết (chỗ thỏ nấp). */
function snowBush(x, base, w, seed = 2) {
  const rand = rng(seed);
  let back = "", cap = "";
  for (let i = 0; i < 5; i++) {
    const px = x + (i - 2) * w * 0.2 + (rand() - 0.5) * 10, r = w * (0.2 + rand() * 0.08);
    back += circ(px, base - r * 0.7, r, i % 2 ? K.pineDark : K.pineDarkDeep);
    cap += ell(px, base - r * 1.45, r * 0.85, r * 0.42, K.snow);
  }
  return g(back) + g(cap, "paperFlat");
}

/** Nền cảnh rừng tuyết dùng chung cho nền 5:6 và bốn thẻ. */
function snowyForest(W, H, { horizon, center = false, seed = 4 } = {}) {
  let b = rect(0, 0, W, H, K.skyWinter);
  b += g(rect(0, 0, W, horizon * 0.55, mix(K.skyWinter, T.giay, 0.35)), "paperCut");
  // hàng thông xa (nhạt) và gần (đậm), phủ tuyết trên chóp
  const row = (y, h, step, col, deep, sd, skip = null) => {
    const rand = rng(sd);
    let s = "";
    for (let x = -30; x < W + 40; x += step * (0.8 + rand() * 0.4)) {
      if (skip && x > skip[0] && x < skip[1]) continue;
      const hh = h * (0.8 + rand() * 0.4);
      s += pine(x, y, hh, col, deep);
      s += P(poly([[x - hh * 0.09, y - hh * 0.72], [x + hh * 0.09, y - hh * 0.72], [x, y - hh * 0.92]]), K.pineSnow);
    }
    return s;
  };
  b += g(row(horizon, 150, 70, mix(K.pineDark, K.skyWinter, 0.55), mix(K.pineDarkDeep, K.skyWinter, 0.5), seed), "paperFlat");
  b += g(row(horizon + 30, 240, 96, K.pineDark, K.pineDarkDeep, seed + 1, center ? [W * 0.22, W * 0.78] : null));
  // mặt tuyết
  b += g(P(tornBand(-10, W + 10, horizon + 20, H + 10, 8, seed + 2, 120), mix(K.snowShade, K.skyWinter, 0.35)));
  b += g(P(tornBand(-10, W + 10, horizon + 160, H + 10, 10, seed + 3, 140), mix(K.snowShade, K.skyWinter, 0.5)), "paperCut");
  b += g(P(tornBand(-10, W + 10, H - 150, H + 10, 10, seed + 4, 160), mix(K.snowDeep, K.skyWinter, 0.4)), "paperCut");
  return b;
}

// ---------------------------------------------------------------------------
// Nền 5:6: hàng thông đậm dọc mép dưới và hai bên, giữa trống cho vòng; không con vật.
function background() {
  const { W, H } = BG56;
  let b = snowyForest(W, H, { horizon: 260, center: true, seed: 4 });
  // thông to hai bên
  let side = "";
  for (const [x, base, h] of [[40, 760, 420], [130, 900, 360], [820, 740, 440], [740, 920, 340], [20, 1060, 300], [860, 1070, 300]]) side += pine(x, base, h, K.pineDark, K.pineDarkDeep) + P(poly([[x - h * 0.09, base - h * 0.72], [x + h * 0.09, base - h * 0.72], [x, base - h * 0.92]]), K.pineSnow);
  b += g(side);
  // hàng bụi tuyết dọc mép dưới, cành non thưa
  for (const [x, w, sd] of [[260, 150, 3], [430, 170, 5], [600, 150, 7]]) b += snowBush(x, H - 30, w, sd);
  for (const [x, sd] of [[330, 11], [520, 12], [180, 13], [680, 14]]) b += twigs(x, H - 110, 70, { green: 0.6, seed: sd });
  return doc(W, H, b);
}

// ---------------------------------------------------------------------------
// Bốn thẻ vuông: cùng cảnh (đường chân rừng, bụi, ô thỏ, ô linh miêu cố định).
const HARE_SLOTS = [[190, 760, 1], [420, 860, -1], [600, 720, 1], [800, 850, -1], [360, 630, 1], [850, 650, -1]];
const TWIG_SLOTS = [[110, 900], [250, 780], [470, 900], [650, 820], [900, 900], [450, 630], [700, 600], [80, 640]];
const BUSH_SLOTS = [[300, 960, 200], [800, 980, 220]];

function card({ hares = [], lynxes = [], green = 0.5, hide = false }) {
  const { W, H } = SQ;
  let b = snowyForest(W, H, { horizon: 380, seed: 6 });
  TWIG_SLOTS.forEach(([x, y], i) => { b += twigs(x, y, 80, { green, seed: 20 + i }); });
  // linh miêu ở bìa rừng (sau thỏ)
  for (const [x, y, s, dir, pose] of lynxes) b += lynx(x, y, s, { dir, pose });
  for (const i of hares) {
    const [x, y, dir] = HARE_SLOTS[i];
    b += hare(x, y, 0.8, { dir, look: green < 0.5 ? "down" : "ahead" });
  }
  if (hide) {
    // hai thỏ nấp: chỉ nửa thân ló sau bụi
    b += hare(250, 940, 0.8, { dir: 1 }) + hare(830, 960, 0.8, { dir: -1 });
  }
  BUSH_SLOTS.forEach(([x, y, w], i) => { b += snowBush(x, y, w, 30 + i); });
  return doc(W, H, b);
}

const LYNX_FAR = [900, 470, 0.38, -1, "stand"]; // nhỏ, ở bìa rừng xa
const LYNX_MOM = [170, 540, 0.72, 1, "stand"];
const LYNX_KIT1 = [400, 500, 0.42, 1, "sit"];
const LYNX_KIT2 = [880, 520, 0.46, -1, "sit"];

const cards = {
  many_hares: () => card({ hares: [0, 1, 2, 3, 4, 5], lynxes: [LYNX_FAR], green: 0.2 }),
  more_lynx: () => card({ hares: [0, 1, 2, 3, 5], lynxes: [LYNX_MOM, LYNX_KIT1, LYNX_KIT2], green: 0.2 }),
  fewer_hares: () => card({ hares: [], lynxes: [LYNX_MOM, [600, 560, 0.66, -1, "stand"], LYNX_KIT2], green: 0.05, hide: true }),
  fewer_lynx: () => card({ hares: [1, 2], lynxes: [[150, 500, 0.62, 1, "sit"]], green: 1 }),
};

// ---------------------------------------------------------------------------
// Câu q4: cành hồng (thẻ dọc 768×1024).
/** Lá kép hoa hồng: cuống + năm lá chét. curl: lá quăn (rệp hút nhựa) thì ngắn, hơi vàng. young: lá non đỏ phớt. */
function roseLeaf(x, y, deg, s, { curl = false, young = false } = {}) {
  const col = young ? mix(K.leaf, K.rose, 0.35) : curl ? mix(K.leaf, K.dryGrass, 0.35) : K.leaf;
  const deep = young ? mix(K.leafDeep, K.roseDeep, 0.3) : K.leafDeep;
  const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a);
  const len = 150 * s;
  let out = g(P(taperRibbon([[x, y], [x + ux * len * 0.5, y + uy * len * 0.5], [x + ux * len, y + uy * len]], 6 * s, 3 * s, 10), deep), "paperFlat");
  const k = curl ? 0.7 : 1;
  for (const [t, side] of [[0.35, 1], [0.35, -1], [0.68, 1], [0.68, -1]]) {
    out += leaf(x + ux * len * t, y + uy * len * t, deg + side * 55, 70 * s * k, 26 * s * k, { col, deep, filter: "paperFlat" });
  }
  out += leaf(x + ux * len, y + uy * len, deg, 80 * s * k, 30 * s * k, { col, deep, filter: "paperFlat" });
  return out;
}

/** Rệp: chấm giấy xanh nhạt bầu dục. pts = [[x, y, r], …] */
function aphids(pts) {
  let s = "", hi = "";
  for (const [x, y, r] of pts) {
    s += ell(x, y, r, r * 0.72, K.aphid);
    hi += circ(x - r * 0.35, y - r * 0.25, r * 0.3, mix(K.aphid, T.giay, 0.5));
  }
  return g(s, "paperFlat") + g(hi, "paperCut");
}

const STEM = [[250, 1060], [292, 820], [350, 560], [404, 330], [428, 190]];
function rose(stage) {
  const { W, H } = CARD;
  let b = rect(0, 0, W, H, mix(T.giay, K.skyPale, 0.35));
  b += g(P(tornBand(-10, W + 10, 760, H + 10, 10, 3, 120), mix(K.leafLight, T.giay, 0.55)), "paperCut");
  b += g(P(tornBand(-10, W + 10, 880, H + 10, 10, 4, 120), mix(K.leaf, T.giay, 0.45)), "paperCut");
  // thân hồng + gai
  b += g(P(taperRibbon(STEM, 34, 16, 14), K.leafDeep));
  let thorns = "";
  for (const [x, y, d] of [[322, 900, 1], [346, 720, -1], [376, 600, 1], [400, 450, -1], [424, 300, 1]]) thorns += P(poly([[x - 6, y], [x + 6, y + 8], [x + d * 22, y - 10]]), mix(K.leafDeep, K.roseDeep, 0.4));
  b += g(thorns, "paperFlat");
  const curl = stage === "aphids" || stage === "arrive";
  b += roseLeaf(296, 800, 198, 1.45, { curl }) + roseLeaf(346, 600, -22, 1.55, { curl }) + roseLeaf(396, 420, 202, 1.25, { curl });
  // ngọn: nụ (chỉ bước cuối mở nụ hồng, trước đó ngọn non bị rệp phủ)
  if (stage === "healthy") {
    b += roseLeaf(436, 250, -35, 0.7, { young: true }) + roseLeaf(436, 260, 215, 0.6, { young: true });
    b += g(P(blob([[420, 200], [418, 150], [440, 100], [462, 150], [460, 200]]), K.rose));
    b += g(P(blob([[424, 196], [430, 140], [444, 118], [440, 176]]), K.roseDeep), "paperCut");
    b += g(P(poly([[414, 210], [440, 176], [466, 210], [440, 222]]), K.leafDeep), "paperFlat");
  } else {
    b += g(P(blob([[426, 210], [428, 168], [442, 140], [456, 170], [454, 210]]), mix(K.leaf, K.rose, 0.2)));
  }
  // rệp
  const rand = rng(9);
  const many = [];
  for (let i = 0; i < 70; i++) {
    const t = 0.55 + rand() * 0.45;
    const seg = Math.min(STEM.length - 2, Math.floor(t * (STEM.length - 1)));
    const f = t * (STEM.length - 1) - seg;
    const [x0, y0] = STEM[seg], [x1, y1] = STEM[seg + 1];
    many.push([x0 + (x1 - x0) * f + (rand() - 0.5) * 30, y0 + (y1 - y0) * f + (rand() - 0.5) * 20, 11 + rand() * 5]);
  }
  for (let i = 0; i < 14; i++) many.push([440 + (rand() - 0.5) * 34, 150 + rand() * 60, 9 + rand() * 4]);
  if (stage === "aphids") b += aphids(many);
  if (stage === "arrive") {
    b += aphids(many.slice(0, 62));
    b += ladybird(470, 480, 2.0, { rot: 20 });
    b += ladybird(610, 220, 2.2, { rot: -35, open: true });
  }
  if (stage === "healthy") {
    b += aphids([[372, 500, 12], [382, 470, 11]]);
    b += ladybird(404, 380, 2.0, { rot: -10 });
  }
  return doc(W, H, b);
}

const jobs = [
  [`${L}.arrange.background_image`, background],
  [`${L}.arrange.arrange_many_hares`, cards.many_hares],
  [`${L}.arrange.arrange_more_lynx`, cards.more_lynx],
  [`${L}.arrange.arrange_fewer_hares`, cards.fewer_hares],
  [`${L}.arrange.arrange_fewer_lynx`, cards.fewer_lynx],
  [`${L}.q4.q4_aphids`, () => rose("aphids")],
  [`${L}.q4.q4_arrive`, () => rose("arrive")],
  [`${L}.q4.q4_healthy`, () => rose("healthy")],
];
await run(jobs, "sk098-b2");
