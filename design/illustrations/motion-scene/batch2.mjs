// SK-217 đợt 2: 13 cảnh Discoverer (nháp AI, chờ Duy duyệt). Cùng hợp đồng motion_scene v1 và bộ đồ dùng của đợt 1.
// Dựng HTML duyệt: node tools/content-cli/scripts/scene-review/draft.mjs design/illustrations/motion-scene/batch2.mjs content/.build/scene-draft-2.html
import { W, H, T, C, mix, blob, poly, at, r2, g, P, Ci, R, move, star4, stars, clipTo, clipCircle, sun, earthTop, moonFace, kidBack, cloudShape, drop, tree, FULL, IMG, LBL, TRK, sampled, rng, tx, cue, opt, rad, card, full, spr } from "./kit.mjs";

const ONE = [6, 8, 348, 284];
const one = (inner) => full(clipTo(ONE, inner));
const sheet = (fill, inner = "") => full(g(R(...ONE, fill, 6), "paperD") + clipTo(ONE, inner));
const El = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${fill}"${extra}/>`;
let clipE = 0;
const clipEl = (cx, cy, rx, ry, inner) => { const id = `ce${++clipE}`; return `<defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; };
const DARK = { tone: "dark" };

// ---- đường cong, dải giấy, vật đi theo đường ----
/** Lấy mẫu Catmull-Rom qua các điểm. */
function curve(pts, per = 14) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    for (let k = 0; k < per; k++) { const u = k / per; out.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u * u + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u ** 3))); }
  }
  out.push(pts.at(-1)); return out;
}
/** Dải giấy dọc theo đường, rộng w0 ở đầu và w1 ở cuối (thay cho nét vẽ). */
function ribbon(pts, w0, w1, fill, extra = "") {
  const c = curve(pts), n = c.length, L = [], Q = [];
  c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2; L.push([x - (dy / d) * w, y + (dx / d) * w]); Q.push([x + (dy / d) * w, y - (dx / d) * w]); });
  return P(poly(L.concat(Q.reverse())), fill, extra);
}
/** s (0–1) theo độ dài đường → [x, y]. */
function along(pts) {
  const c = curve(pts, 20), acc = [0]; for (let i = 1; i < c.length; i++) acc.push(acc[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  return (s) => { const d = Math.max(0, Math.min(1, s)) * acc.at(-1); let i = 1; while (i < acc.length - 1 && acc[i] < d) i++; const u = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [0, 1].map((k) => c[i - 1][k] + (c[i][k] - c[i - 1][k]) * u); };
}
/** Track x và y của một lớp đi theo đường: legs = [[t, s], …], nội suy đều giữa các chặng. */
function ride(layer, path, legs, n = 40) {
  const f = typeof path === "function" ? path : along(path), t0 = legs[0][0], t1 = legs.at(-1)[0];
  const sAt = (t) => { let i = 1; while (i < legs.length - 1 && legs[i][0] < t) i++; const [a, u] = legs[i - 1], [b, v] = legs[i]; return u + (v - u) * Math.max(0, Math.min(1, (t - a) / (b - a))); };
  const ts = [...new Set([...Array.from({ length: n }, (_, i) => r2(t0 + ((t1 - t0) * i) / (n - 1))), ...legs.map(([t]) => r2(t))])].sort((a, b) => a - b).slice(0, 48);
  return ["x", "y"].map((p, k) => TRK(layer, p, ts.map((t) => [t, f(sAt(t))[k]])));
}
/** Lắc qua lại quanh `base`: n nhịp từ t0 tới t1, biên độ a(u) với u 0–1. */
const wobble = (layer, prop, base, t0, t1, n, a, pre = [], post = []) => TRK(layer, prop, [...pre, [t0, base], ...Array.from({ length: n * 2 - 1 }, (_, i) => { const u = (i + 1) / (n * 2); return [t0 + (t1 - t0) * u, base + (i % 2 ? -1 : 1) * a(u)]; }), [t1, base], ...post]);
const op = (layer, frames) => TRK(layer, "opacity", frames);
const scene = (after, title, min, max, axis, rest) => ({ type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: after, title, frame: { width: W, height: H }, axis: { unit: "stage", min, max, label: axis }, ...rest });
const guess = (question, options, ok, no) => ({ question, options, explanation_correct: ok, explanation_wrong: no });
const NO = ["Not quite, and that is fine.", "Chưa đúng, không sao."];
const dots = (list, r, fill, hi) => g(list.map(([x, y, s = 1]) => Ci(x, y, r * s, fill) + (hi ? Ci(x - r * s * 0.25, y - r * s * 0.25, r * s * 0.42, hi) : "")).join(""), "paperCut");
const leafShape = (x0, y0, x1, y1, fat, fill, vein) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0; return g(P(`M${x0} ${y0} Q${mx - dy * fat} ${my + dx * fat} ${x1} ${y1} Q${mx + dy * fat} ${my - dx * fat} ${x0} ${y0} Z`, fill)) + (vein ? g(ribbon([[x0, y0], [mx, my], [x0 + dx * 0.88, y0 + dy * 0.88]], 5.5, 2.5, vein), "paperCut") : ""); };

// ========================================================================== 1. NƯỚC LÊN TRONG THÂN (cay-song-the-nao/02)
// Không dạy: nước rời lá, lá dùng nước làm gì, vì sao nước lên được. Ống vẽ to hơn thật rất nhiều.
function stemWater() {
  const cut = mix(C.land, T.giay, 0.5), tube = mix(C.sea, T.giay, 0.66), rootC = mix(T.giay_lom_deep, T.nau_dat, 0.18), rootIn = mix(T.giay_lom, T.giay, 0.3);
  const rootL = [[92, 262], [118, 252], [148, 236], [170, 212]], rootR = [[276, 260], [246, 252], [212, 236], [190, 212]], rootM = [[184, 284], [178, 262], [181, 238], [180, 212]];
  const upL = [[170, 212], [169, 190], [169, 150], [168, 128], [152, 112], [120, 96], [84, 84]], upR = [[190, 212], [191, 180], [191, 130], [192, 104], [208, 90], [240, 76], [278, 66]], upM = [[180, 212], [180, 170], [180, 110], [180, 74], [181, 44]];
  const images = {
    bg: sheet(C.day, g(P("M0 170 Q90 156 180 168 T372 160 L372 300 L0 300 Z", C.dayLow), "paperCut") + g(P(blob([[-12, 212], [70, 208], [180, 212], [290, 207], [372, 212], [372, 312], [-12, 312]]), C.rockDark)) + dots([[40, 232, 1], [66, 276, 1.4], [130, 280, 1], [232, 274, 1.3], [312, 236, 1.2], [330, 276, 1], [216, 224, 0.8], [104, 226, 0.8]], 3, C.rock)),
    plant: one(
      g(ribbon(rootL, 5, 15, rootC) + ribbon(rootR, 5, 15, rootC) + ribbon(rootM, 5, 15, rootC) + ribbon([[118, 252], [104, 274], [98, 286]], 5, 2, rootC) + ribbon([[246, 252], [262, 272], [268, 286]], 5, 2, rootC)) +
      g(ribbon(rootL, 2, 6, rootIn) + ribbon(rootR, 2, 6, rootIn) + ribbon(rootM, 2, 6, rootIn), "paperCut") +
      leafShape(166, 122, 60, 76, 0.3, C.landDark, null) + leafShape(194, 98, 304, 58, 0.3, C.landDark, null) + leafShape(180, 66, 182, 20, 0.36, C.landDark, null) +
      g(P("M156 216 L160 72 Q180 58 200 72 L204 216 Z", C.landDark)) + g(P("M160 216 L163.5 78 Q180 66 196.5 78 L200 216 Z", cut), "paperCut") +
      g(ribbon(upL, 6.5, 3, tube) + ribbon(upR, 6.5, 3, tube) + ribbon(upM, 6.5, 3, tube), "paperCut")),
    drop_one: spr(28, 32, drop(10, C.sea, T.giay)),
    drop_small: spr(20, 22, drop(6.4, C.sea, C.seaLight)),
    guess_stem: card(C.day, g(P("M-17 50 L-14 -50 L14 -50 L17 50 Z", C.landDark)) + g(P("M-12 50 L-10 -50 L10 -50 L12 50 Z", cut), "paperCut") + g(R(-7, -50, 4, 100, tube) + R(3, -50, 4, 100, tube), "paperCut") + move(-5, 14, drop(7, C.sea, T.giay)) + move(5, -18, drop(7, C.sea, T.giay))),
    guess_rain: card(C.day, leafShape(-34, 30, 34, -8, 0.32, C.landDark, C.land) + [[-24, -26], [4, -34], [30, -28]].map(([x, y]) => move(x, y, drop(7, C.sea, T.giay))).join("")),
    guess_outside: card(C.day, g(P("M-13 50 L-10 -50 L10 -50 L13 50 Z", C.landDark)) + leafShape(10, -8, 44, -28, 0.3, C.landDark, null) + move(-19, 22, drop(7, C.sea, T.giay)) + move(-18, -14, drop(7, C.sea, T.giay))),
  };
  const path = (root, up) => { const a = along(root), b = along(up); return (s) => (s < 0.3 ? a(s / 0.3) : b((s - 0.3) / 0.7)); };
  const first = along([[58, 236], [74, 252], [92, 262]]), pL = path(rootL, upL), pR = path(rootR, upR), pM = path(rootM, upM);
  const main = (t) => (t < 2 ? first(t / 2) : pL((t - 2) / 8));
  const ts = Array.from({ length: 41 }, (_, i) => (i * 10) / 40);
  const small = [["d_right", pR, 2.6], ["d_mid", pM, 3.6], ["d_left", pL, 5], ["d_right_b", pR, 5.6]];
  return {
    id: "stem", topic: tx("How plants live", "Cây sống thế nào?"), order: 2, lesson: tx("Water moves up the stem", "Nước đi trong thân cây"), path: "cay-song-the-nao/02-nuoc-di-trong-than-cay", images,
    block: scene("explore_recall", tx("A drop climbs a plant", "Giọt nước leo lên cây"), 0, 12, tx("From soil to leaf", "Từ đất lên lá"), {
      layers: [IMG("bg", ...FULL), IMG("plant", ...FULL), ...small.map(([k, p]) => IMG(k, ...p(0), 20, 22, { opacity: 0, image: "drop_small" })), IMG("drop_one", ...main(0), 28, 32),
        LBL("lab_leaf", 26, 40, "Leaf", "Lá", DARK), LBL("lab_stem", 214, 146, "Stem", "Thân cây", DARK), LBL("lab_roots", 286, 238, "Roots", "Rễ")],
      tracks: [TRK("drop_one", "x", ts.map((t) => [t, main(t)[0]])), TRK("drop_one", "y", ts.map((t) => [t, main(t)[1]])),
        ...small.flatMap(([k, p, d], i) => [...ride(k, p, [[d, 0], [i === 2 ? 12 : Math.min(12, d + 7.4), i === 2 ? 0.8 : i === 3 ? 0.84 : 1]], 32), op(k, [[0, 0], [d, 0], [d + 0.3, 1], [12, 1]])])],
      cues: [
        cue("soil", 0, "Rain wets the soil. One drop sits near a root.", "Mưa thấm vào đất. Một giọt nước nằm gần rễ.", "A drop of water in the soil, beside the tip of a root.", "Một giọt nước trong đất, cạnh đầu rễ."),
        cue("root", 3.4, "The root takes the drop in.", "Rễ hút giọt nước vào.", "The drop is inside the root.", "Giọt nước đã ở trong rễ.", 3.5),
        cue("stem", 6.6, "It climbs a tiny tube inside the stem.", "Nó đi lên theo một ống nhỏ li ti trong thân.", "Three drops climb the tubes in the cut stem. One is ahead.", "Ba giọt nước leo trong các ống ở thân cây cắt dọc. Một giọt đi trước.", 3.5),
        cue("leaf", 10, "It reaches a leaf!", "Nó lên tới lá rồi!", "The first drop is in the left leaf. More drops follow.", "Giọt đầu tiên đã ở trong chiếc lá bên trái. Các giọt khác theo sau.", 3.5),
        cue("more", 12, "More drops keep coming, to every leaf.", "Nhiều giọt khác vẫn theo lên, tới từng chiếc lá.", "Drops are in the stem and in all three leaves.", "Các giọt nước ở trong thân và trong cả ba chiếc lá.", 2.5),
      ],
      predict: guess(tx("Water is in the root. How does it reach the leaves?", "Nước đã ở trong rễ. Làm sao nó lên tới lá?"),
        [opt("rain", "Rain falls on the leaves", "Mưa rơi vào lá", "Rain on a leaf", "Mưa rơi trên lá"), opt("stem", "Up inside the stem", "Đi lên trong thân", "Drops in tubes inside a stem", "Giọt nước trong ống ở thân cây", true), opt("outside", "Up the outside", "Bò bên ngoài thân", "Drops on the outside of a stem", "Giọt nước bám ngoài thân")],
        tx("Yes! Tiny tubes inside the stem carry water up.", "Đúng rồi! Trong thân có ống nhỏ li ti đưa nước lên tới lá."),
        tx(`${NO[0]} It is not rain, or water outside. Tiny tubes in the stem carry it up.`, `${NO[1]} Không phải nước mưa hay nước bò bên ngoài. Ống nhỏ trong thân đưa nước lên.`)),
    }),
  };
}

// ========================================================================== 2. PHẤN HOA ĐI SANG BÔNG KHÁC (cay-song-the-nao/05)
// Không dùng tên nhị, nhuỵ, bầu. Ong chỉ là một ví dụ, gió ở ô sau.
const pink = mix(T.do_son, T.giay, 0.42), pinkDeep = mix(T.do_son, T.giay, 0.22), pinkPale = mix(T.do_son, T.giay, 0.62);
const petalSide = (d) => g(P(`M0 2 C${d * 16} 4 ${d * 60} -6 ${d * 66} -46 C${d * 46} -50 ${d * 18} -34 0 2 Z`, pink)) + g(P(`M${d * 8} -4 C${d * 24} -10 ${d * 46} -24 ${d * 54} -40 C${d * 38} -34 ${d * 18} -20 ${d * 8} -4 Z`, pinkPale), "paperCut");
const petalBack = () => g(P("M0 2 C-34 -10 -36 -52 -16 -66 C-8 -58 8 -58 16 -66 C36 -52 34 -10 0 2 Z", pinkDeep));
const stalks = () => g([-30, -17, 17, 30].map((x) => ribbon([[x * 0.12, -2], [x * 0.55, -22], [x, -44 + Math.abs(x) * 0.25]], 2.6, 2, mix(C.land, T.giay, 0.4)) + El(x, -45 + Math.abs(x) * 0.25, 5, 4, T.vang_hoe)).join(""), "paperCut");
const heart = () => g(P("M-9 4 C-13 -10 -4 -18 -3.4 -36 L3.4 -36 C4 -18 13 -10 9 4 Z", C.land)) + g(El(0, -37, 7, 3.6, mix(C.land, T.giay, 0.35)), "paperCut");
const beeBody = () => g(ribbon([[-6, 7], [-9, 13], [-7, 17]], 1.8, 1.2, T.than_tre) + ribbon([[2, 8], [1, 14], [4, 18]], 1.8, 1.2, T.than_tre), "paperCut") + g(El(-3, 0, 17, 10.5, T.vang_hoe)) + clipEl(-3, 0, 16.4, 10, P("M-9 -12 L-4 -12 L-4 12 L-9 12 Z M1 -12 L6 -12 L6 12 L1 12 Z M-22 -12 L-15 -12 L-15 12 L-22 12 Z", T.than_tre, ' opacity="0.85"')) + g(Ci(15, -2, 7, T.than_tre)) + g(Ci(17, -3.5, 1.7, T.giay) + ribbon([[18, -8], [22, -13], [26, -13]], 1.6, 1.2, T.than_tre) + ribbon([[15, -9], [17, -15], [21, -17]], 1.6, 1.2, T.than_tre), "paperCut");
function pollination() {
  const A = [92, 150], B = [262, 150];
  const stalk = (x, y) => g(ribbon([[x, y], [x + 3, y + 40], [x - 2, y + 100]], 8, 10, C.landDark)) + leafShape(x + 2, y + 62, x + 44, y + 34, 0.26, C.landDark, null) + leafShape(x, y + 74, x - 40, y + 48, 0.26, C.landDark, null);
  const images = {
    bg: sheet(C.day, move(300, 50, cloudShape(74, 34, T.giay)) + g(P("M0 196 Q90 178 180 192 T372 184 L372 300 L0 300 Z", mix(C.land, T.giay, 0.35)), "paperCut") + g(P(blob([[-12, 246], [80, 238], [190, 246], [290, 238], [372, 246], [372, 312], [-12, 312]]), C.landDark)) + stalk(...A) + stalk(...B)),
    flower_a: spr(150, 90, move(0, 32, petalBack() + stalks() + heart() + petalSide(-1) + petalSide(1), 0.92)),
    b_back: spr(150, 90, move(0, 32, petalBack() + stalks(), 0.92)),
    b_heart: spr(40, 60, move(0, 20, heart(), 0.92)),
    b_left: spr(80, 70, move(32, 22, petalSide(-1), 0.92)), b_right: spr(80, 70, move(-32, 22, petalSide(1), 0.92)),
    fruit: spr(64, 64, g(P(blob([[-22, 2], [-17, -17], [0, -23], [17, -17], [22, 2], [15, 19], [0, 24], [-15, 19]]), C.land)) + g(P(blob([[-16, 2], [-12, -12], [0, -17], [12, -12], [16, 2], [10, 14], [0, 18], [-10, 14]]), mix(C.land, T.giay, 0.55)), "paperCut") + g([[-7, -5, -20], [7, -5, 20], [0, 7, 0]].map(([x, y, a]) => move(x, y, El(0, 0, 3.4, 5.4, T.nau_dat), 1, a)).join(""), "paperD")),
    wing: spr(44, 44, g(El(-3, -13, 7, 12, mix(C.day, T.giay, 0.72)) + El(6, -12, 6, 10.5, mix(C.day, T.giay, 0.55)), "paperE", ' opacity="0.92"')),
    bee: spr(64, 50, beeBody()),
    bee_pollen: spr(44, 30, dots([[-13, 6], [-6, 9], [1, 9, 1.1], [8, 7], [-10, 1, 0.8], [3, 3, 0.9]], 2.6, T.vang_hoe_light, "#F7DD94")),
    b_pollen: spr(24, 14, dots([[-6, 2], [0, 0, 1.1], [6, 2], [-2, 4, 0.8]], 2.6, T.vang_hoe_light, "#F7DD94")),
    guess_bee: card(C.day, move(0, 2, g(El(-3, -13, 7, 12, T.giay) + El(6, -12, 6, 10.5, mix(C.day, T.giay, 0.6))) + beeBody() + dots([[-12, 7], [-4, 10], [4, 9]], 2.6, T.vang_hoe_light), 1.35)),
    guess_roots: card(C.rockDark, g(R(-46, -46, 92, 34, C.day)) + g(ribbon([[-22, -14], [-20, 8], [-6, 26], [6, 22], [20, 8], [22, -14]], 7, 7, mix(T.giay_lom_deep, T.nau_dat, 0.18)) + ribbon([[-20, 6], [-34, 24]], 5, 2, mix(T.giay_lom_deep, T.nau_dat, 0.18)) + ribbon([[20, 6], [34, 24]], 5, 2, mix(T.giay_lom_deep, T.nau_dat, 0.18))) + g(R(-25, -46, 6, 34, C.landDark) + R(19, -46, 6, 34, C.landDark))),
    guess_touch: card(C.day, g(ribbon([[-32, 50], [-30, 18], [-12, -2]], 6, 5, C.landDark) + ribbon([[32, 50], [30, 18], [12, -2]], 6, 5, C.landDark)) + move(-8, -4, petalBack() + petalSide(-1) + petalSide(1), 0.36, 62) + move(8, -4, petalBack() + petalSide(-1) + petalSide(1), 0.36, -62)),
  };
  const enter = along([[42, 38], [48, 74], [72, 74], [92, 96]]), fly = along([[92, 96], [120, 58], [176, 40], [232, 60], [262, 96]]), leave = along([[262, 96], [286, 62], [326, 44]]);
  const bee = (t) => (t < 2.4 ? enter(t / 2.4) : t < 4 ? [92, 96] : t < 8 ? fly((t - 4) / 4) : t < 9.2 ? [262, 96] : leave((t - 9.2) / 1.6));
  const bt = [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 4, 4.3, 4.6, 4.9, 5.2, 5.5, 5.8, 6.1, 6.4, 6.7, 7, 7.3, 7.6, 8, 9.2, 9.5, 9.8, 10.1, 10.4, 10.8, 13];
  const xy = (layer, dx = 0, dy = 0) => ["x", "y"].map((p, k) => TRK(layer, p, bt.map((t) => [t, bee(t)[k] + (k ? dy : dx)])));
  const gone = [[0, 1], [10.6, 1], [10.9, 0], [13, 0]];
  return {
    id: "pollination", topic: tx("How plants live", "Cây sống thế nào?"), order: 5, lesson: tx("Flowers and pollination", "Hoa và sự thụ phấn"), path: "cay-song-the-nao/05-hoa-va-su-thu-phan", images,
    block: scene("explore_pollen", tx("Pollen takes a ride", "Phấn hoa đi nhờ"), 0, 13, tx("From flower to seeds", "Từ hoa tới hạt"), {
      layers: [IMG("bg", ...FULL), IMG("flower_a", A[0], A[1] - 32, 150, 90), IMG("b_back", B[0], B[1] - 32, 150, 90), IMG("fruit", B[0], B[1] - 14, 64, 64, { opacity: 0, scale: 0.4 }), IMG("b_heart", B[0], B[1] - 20, 40, 60), IMG("b_pollen", B[0], B[1] - 36, 24, 14, { opacity: 0 }),
        IMG("b_left", B[0] - 32, B[1] - 22, 80, 70), IMG("b_right", B[0] + 32, B[1] - 22, 80, 70), IMG("wing", ...bee(0), 44, 44), IMG("bee", ...bee(0), 64, 50), IMG("bee_pollen", ...bee(0), 44, 30, { opacity: 0 }),
        LBL("lab_pollen", 128, 82, "Pollen", "Phấn hoa", DARK), LBL("lab_seeds", 296, 146, "Seeds", "Hạt", { tone: "dark", opacity: 0 })],
      tracks: [...xy("bee"), ...xy("wing", -2, -6), ...xy("bee_pollen", 0, 0),
        wobble("wing", "rotation", 0, 0, 2.4, 6, () => 16, [], [[4, 0], ...Array.from({ length: 19 }, (_, i) => [4.2 + i * 0.2, i % 2 ? -16 : 16]), [8, 0], [9.2, 0], ...Array.from({ length: 7 }, (_, i) => [9.4 + i * 0.2, i % 2 ? -16 : 16]), [10.9, 0]]),
        op("bee", gone), op("wing", gone), op("bee_pollen", [[0, 0], [2.6, 0], [3.4, 1], [8.1, 1], [8.8, 0.45], [10.6, 0.45], [10.9, 0], [13, 0]]),
        op("b_pollen", [[0, 0], [8.1, 0], [8.8, 1], [11, 1], [11.6, 0], [13, 0]]), op("lab_pollen", [[0, 0], [2.6, 0], [3.2, 1], [4, 1], [4.4, 0], [13, 0]]),
        TRK("b_left", "y", [[0, B[1] - 22], [9.8, B[1] - 22], [11.4, B[1] + 74, "linear"]]), TRK("b_right", "y", [[0, B[1] - 22], [10.2, B[1] - 22], [11.8, B[1] + 74]]),
        TRK("b_left", "rotation", [[0, 0], [9.8, 0], [11.4, -38]]), TRK("b_right", "rotation", [[0, 0], [10.2, 0], [11.8, 38]]),
        op("b_left", [[0, 1], [10.9, 1], [11.5, 0]]), op("b_right", [[0, 1], [11.3, 1], [11.9, 0]]), op("b_back", [[0, 1], [10.2, 1], [11.6, 0]]),
        op("fruit", [[0, 0], [10.8, 0], [11.4, 1], [13, 1]]), TRK("fruit", "scale", [[0, 0.4], [10.8, 0.4], [13, 1.15, "linear"]]), op("b_heart", [[0, 1], [11.2, 1], [12, 0]]), op("lab_seeds", [[0, 0], [12.4, 0], [13, 1]])],
      cues: [
        cue("start", 0, "Two flowers. Here comes a hungry bee.", "Có hai bông hoa. Một chú ong đói bụng bay tới.", "Two pink flowers, and a bee flying in from the left.", "Hai bông hoa hồng, một con ong bay tới từ bên trái."),
        cue("stick", 3.4, "Yellow pollen sticks to the bee.", "Phấn hoa vàng dính vào mình ong.", "The bee sits on the first flower, dusted with yellow pollen.", "Con ong đậu trên bông thứ nhất, mình dính phấn vàng."),
        cue("fly", 6.1, "The bee flies on. The pollen rides along.", "Ong bay đi. Phấn hoa đi nhờ theo.", "The bee is between the two flowers, still carrying pollen.", "Con ong ở giữa hai bông hoa, vẫn mang phấn."),
        cue("land", 8.8, "Pollen drops onto the middle of flower two.", "Phấn rơi vào phần giữa của bông thứ hai.", "Yellow grains are on the middle of the second flower.", "Hạt phấn vàng nằm ở giữa bông thứ hai.", 3.5),
        cue("seeds", 13, "The petals fall. Seeds grow in the middle.", "Cánh hoa rụng. Hạt lớn lên ở phần giữa.", "The petals are gone. A round fruit has three seeds inside.", "Cánh hoa không còn. Một quả tròn có ba hạt bên trong.", 4),
      ],
      predict: guess(tx("How can pollen get to another flower?", "Phấn hoa sang bông khác bằng cách nào?"),
        [opt("roots", "Roots pass it along", "Rễ chuyền sang", "Two plants joined by roots", "Hai cây nối nhau bằng rễ"), opt("touch", "The flowers bend and touch", "Hai bông cúi chạm nhau", "Two flowers leaning together", "Hai bông hoa nghiêng vào nhau"), opt("bee", "It rides on a bee", "Đi nhờ trên mình ong", "A bee with yellow dots", "Con ong dính chấm vàng", true)],
        tx("Yes! Pollen sticks to the bee and rides along.", "Đúng rồi! Phấn dính vào mình ong rồi sang bông kế tiếp."),
        tx(`${NO[0]} Roots do not carry pollen. Flowers do not bend over. A bee can take it.`, `${NO[1]} Rễ không chuyền phấn, hoa cũng không cúi sang. Con ong mang phấn đi.`)),
    }),
  };
}

// ========================================================================== 3. ĐƯỜNG ĐI CỦA KHÔNG KHÍ (ho-hap/02)
// Không dùng "cơ", "xương sườn", "lỗ mũi". Không khí vô hình: chấm xanh chỉ là cách vẽ, lời nói rõ.
const headSide = (s = 1) => g(P("M152 26 C122 28 114 52 117 70 L104 88 Q104 95 114 95 L111 103 L116 107 L112 114 C113 126 126 132 148 130 C152 144 148 156 138 170 L224 170 C210 156 206 136 207 116 C228 96 226 40 188 28 Z", C.skin));
const lungPair = (deep = pinkDeep, hi = pink) => g(P("M-8 -34 C-24 -52 -48 -20 -56 22 C-60 44 -40 44 -10 30 Z", deep) + P("M8 -34 C24 -52 48 -20 56 22 C60 44 40 44 10 30 Z", deep)) + g(P("M-14 -26 C-26 -36 -42 -10 -48 20 C-50 34 -36 34 -15 24 Z", hi) + P("M14 -26 C26 -36 42 -10 48 20 C50 34 36 34 15 24 Z", hi), "paperCut");
function breath() {
  const airway = [[112, 92], [138, 88], [164, 94], [178, 116], [180, 150], [180, 178]], tubeC = T.giay, shirt = T.gi_dong;
  const images = {
    bg: sheet(mix(T.vang_hoe_light, T.giay, 0.5)),
    body: one(g(P("M80 312 C80 212 92 176 142 160 Q180 176 218 160 C268 176 280 212 280 312 Z", shirt)) + headSide() + g(P("M148 20 C120 24 111 46 117 60 C130 60 146 55 156 47 C162 60 174 66 184 72 C188 80 190 100 208 116 C234 92 230 34 192 22 C178 16 162 16 148 20 Z", C.hair)) + g(Ci(133, 74, 3, T.than_tre) + P("M114 110 Q122 114 130 110 Q122 118 114 110 Z", T.do_son), "paperCut") + g(El(192, 84, 6, 9, mix(C.skin, T.nau_dat, 0.2)), "paperCut") + g(P(blob([[112, 196], [140, 180], [180, 176], [220, 180], [248, 196], [254, 250], [240, 286], [180, 290], [120, 286], [106, 250]]), mix(T.do_son, T.giay, 0.8)), "paperD")),
    two_lungs: spr(140, 120, lungPair()),
    tube: one(g(ribbon(airway.slice(0, 4), 9, 12, tubeC) + ribbon([[178, 114], [180, 150], [180, 182]], 13, 13, tubeC) + ribbon([[180, 178], [166, 196], [150, 212]], 10, 6, tubeC) + ribbon([[180, 178], [194, 196], [210, 212]], 10, 6, tubeC), "paperE") + g([134, 143, 152, 161, 170].map((y) => R(173.5, y, 13, 3, T.giay_lom_deep, 1.5)).join(""), "paperCut")),
    puff: spr(24, 24, dots([[-4, -3], [3, -5, 0.9], [4, 3], [-3, 5, 0.9]], 2.7, C.sea, C.seaLight)),
    lung_air: spr(140, 120, dots([[-38, 14], [-28, -6], [-24, 22], [-20, -22], [-42, 28], [-14, 8], [38, 14], [28, -6], [24, 22], [20, -22], [42, 28], [14, 8], [-32, 30], [32, 30]], 2.9, C.sea, C.seaLight)),
    guess_belly: card(shirt, g(P(blob([[-26, 4], [-22, -18], [0, -26], [24, -18], [28, 6], [16, 26], [-10, 28]]), mix(T.do_son, T.giay, 0.8)), "paperD") + g(P("M4 -20 C16 -22 26 -8 20 8 C14 24 -14 24 -18 8 C-18 0 -6 6 0 0 C6 -6 -4 -18 4 -20 Z", T.vang_hoe))),
    guess_lungs: card(shirt, g(P(blob([[-40, 10], [-34, -24], [0, -34], [34, -24], [40, 10], [30, 36], [0, 40], [-30, 36]]), mix(T.do_son, T.giay, 0.8)), "paperD") + move(0, 2, lungPair(), 0.62) + g(R(-3, -40, 6, 24, T.giay, 2))),
    guess_head: card(mix(T.vang_hoe_light, T.giay, 0.5), move(-68, -34, headSide() + g(P("M148 20 C120 24 111 46 117 60 C130 60 146 55 156 47 C162 60 174 66 184 72 C188 80 190 100 208 116 C234 92 230 34 192 22 C178 16 162 16 148 20 Z", C.hair)), 0.42) + dots([[-10, -12], [2, -18], [6, -6], [-2, -4]], 3, C.sea, C.seaLight)),
  };
  const lungAt = [[152, 226], [208, 226], [138, 244], [222, 240], [156, 206]], starts = [[40, 70], [32, 100], [54, 122], [30, 132], [66, 82]], delay = [0.6, 1.4, 2.2, 3, 3.8];
  const puffs = starts.map((s, i) => { const end = lungAt[i], p = along([s, [84, 98], ...airway, [(180 + end[0]) / 2, 198], end]); return [`air_${i + 1}`, p, delay[i]]; });
  const S = 1.12;
  return {
    id: "breath", topic: tx("Breathing", "Hô hấp"), order: 2, lesson: tx("The journey of air", "Đường đi của không khí: mũi, khí quản, phổi"), path: "ho-hap/02-duong-di-cua-khong-khi", images,
    block: scene("explore_nose", tx("One breath, in and out", "Một hơi thở, vào rồi ra"), 0, 14, tx("One breath", "Một hơi thở"), {
      layers: [IMG("bg", ...FULL), IMG("body", ...FULL), IMG("two_lungs", 180, 232, 140, 120, { scale: 0.84 }), IMG("lung_air", 180, 232, 140, 120, { scale: 0.84, opacity: 0 }), IMG("tube", ...FULL), ...puffs.map(([k, p]) => IMG(k, ...p(0), 24, 24, { image: "puff" })),
        LBL("lab_nose", 62, 54, "Nose", "Mũi", DARK), LBL("lab_pipe", 230, 132, "Windpipe", "Khí quản", DARK), LBL("lab_lungs", 292, 216, "Lungs", "Phổi", DARK)],
      tracks: [...puffs.flatMap(([k, p, d], i) => ride(k, p, [[0, 0], [d, 0], [d + 4.4, 1], [9.4 + i * 0.15, 1], [13.2 + i * 0.2, 0]], 42)),
        ...["two_lungs", "lung_air"].map((k) => TRK(k, "scale", [[0, 0.84], [4.6, 0.84], [8.6, S, "linear"], [9.4, S], [13.4, 0.84], [14, 0.84]])), op("lung_air", [[0, 0], [5, 0], [8.6, 1], [9.4, 1], [12.8, 0], [14, 0]])],
      cues: [
        cue("air", 0, "Air is invisible. Here we draw it as dots.", "Mắt không thấy không khí. Ở đây ta vẽ bằng chấm.", "A child from the side. Blue dots of air float by the nose.", "Một bạn nhỏ nhìn nghiêng. Chấm xanh thay không khí ở trước mũi."),
        cue("nose", 3, "Breathe in! Air goes in through your nose.", "Hít vào nào! Không khí đi vào qua mũi.", "The first dots are inside the nose.", "Những chấm đầu tiên đã vào trong mũi.", 3),
        cue("pipe", 5.4, "Next, it goes down a tube in your neck.", "Rồi nó đi xuống một cái ống ở cổ em.", "Dots are in the windpipe in the neck.", "Các chấm đang ở trong khí quản ở cổ.", 3),
        cue("lungs", 9, "Air fills your two lungs. They get bigger.", "Không khí làm đầy hai lá phổi. Phổi to ra.", "Both lungs are full of dots and look bigger.", "Hai lá phổi đầy chấm và to hơn lúc đầu.", 3.5),
        cue("out", 14, "Breathe out. Air goes back up and out.", "Thở ra. Không khí đi ngược lên rồi ra ngoài.", "The dots are outside again and the lungs are smaller.", "Các chấm đã ra ngoài, hai lá phổi nhỏ lại.", 4),
      ],
      predict: guess(tx("You breathe in. Where does the air go?", "Em hít vào. Không khí đi đâu?"),
        [opt("belly", "Into my belly", "Vào bụng", "A stomach", "Dạ dày"), opt("lungs", "Into my lungs", "Vào phổi", "Two lungs", "Hai lá phổi", true), opt("head", "It stays in my head", "Ở lại trong đầu", "Dots in a head", "Các chấm trong đầu")],
        tx("Yes! Air goes down a tube and fills your lungs.", "Đúng rồi! Không khí xuống ống ở cổ rồi làm đầy hai lá phổi."),
        tx(`${NO[0]} Food goes to your belly. Air does not stay in your head. It fills your lungs.`, `${NO[1]} Thức ăn mới vào bụng. Không khí cũng không ở lại trong đầu, nó xuống phổi.`)),
    }),
  };
}

const rainC = mix(T.giay, T.cham, 0.3);

// ========================================================================== 4. TIN CHẠY TRÊN DÂY THẦN KINH (nao-bo-va-giac-quan/02)
// Không nói muỗi truyền bệnh, không nói não quyết định mọi cử động. Hình người là hình bóng, không phải giải phẫu.
const mosquitoBody = () => g([[-4, -12], [0, -14], [5, -11]].map(([x, d]) => ribbon([[x, 2], [x + d * 0.4, 9], [x + d * 0.7, 17]], 1.5, 1, T.than_tre)).join("") + ribbon([[-9, 0], [-17, 8]], 1.6, 0.8, T.than_tre), "paperCut") + g(El(5, 2, 11, 3.6, mix(T.than_tre, T.nau_dat, 0.3)) + Ci(-7, -1, 4.6, T.than_tre)) + g(P("M-1 -1 C-2 -14 8 -20 16 -16 C16 -8 8 -2 -1 -1 Z", mix(T.giay, C.day, 0.4)), "paperE", ' opacity="0.9"');
function nerves() {
  const skinB = mix(T.cham, T.giay, 0.16), nerveC = T.vang_hoe_light, bg = mix(T.gi_dong, T.giay, 0.72);
  const armL = [[152, 134], [122, 146], [92, 150], [56, 142]], spine = [[180, 58], [180, 100], [180, 140], [180, 226]];
  const brainShape = (r) => g(P(blob([[-r, 2], [-r * 0.82, -r * 0.55], [-r * 0.3, -r * 0.84], [r * 0.3, -r * 0.84], [r * 0.82, -r * 0.55], [r, 2], [r * 0.6, r * 0.52], [0, r * 0.42], [-r * 0.6, r * 0.52]]), mix(T.do_son, T.giay, 0.5))) + g(ribbon([[0, -r * 0.8], [r * 0.06, -r * 0.2], [0, r * 0.4]], 2, 2, mix(T.do_son, T.giay, 0.2)) + [-1, 1].map((d) => ribbon([[d * r * 0.25, -r * 0.5], [d * r * 0.55, -r * 0.2], [d * r * 0.3, r * 0.1], [d * r * 0.6, r * 0.25]], 2, 1.6, mix(T.do_son, T.giay, 0.2))).join(""), "paperCut");
  const images = {
    bg: sheet(bg),
    body: one(g(P("M146 128 Q180 112 214 128 C222 170 218 240 222 312 L138 312 C142 240 138 170 146 128 Z", skinB) + ribbon(armL, 26, 15, skinB) + Ci(154, 134, 13, skinB) + Ci(52, 141, 11, skinB) + ribbon([[52, 138], [38, 134]], 7, 5, skinB) + ribbon([[52, 142], [36, 143]], 7, 5, skinB) + ribbon([[54, 146], [42, 153]], 7, 5, skinB) + R(168, 88, 24, 36, skinB, 6)) + g(El(180, 62, 37, 42, skinB))),
    nerves: one(g(ribbon(spine, 6, 4, nerveC) + ribbon([[180, 128], [156, 136], [122, 147], [92, 151], [60, 143]], 4, 2.2, nerveC) + ribbon([[60, 143], [46, 139]], 1.8, 1.2, nerveC) + ribbon([[60, 143], [46, 147]], 1.8, 1.2, nerveC) + ribbon([[180, 128], [204, 134]], 4, 4, nerveC) + [160, 184, 208].map((y) => ribbon([[180, y], [160, y + 9], [150, y + 20]], 2.4, 1, nerveC) + ribbon([[180, y], [200, y + 9], [210, y + 20]], 2.4, 1, nerveC)).join("") + ribbon([[180, 224], [164, 250], [158, 296]], 3.4, 2.4, nerveC) + ribbon([[180, 224], [196, 250], [202, 296]], 3.4, 2.4, nerveC), "paperE")),
    brain_shape: spr(80, 60, brainShape(28)),
    glow: spr(90, 80, g(P(blob([[-37, 3], [-31, -19], [-12, -31], [12, -31], [31, -19], [37, 3], [25, 20], [0, 17], [-25, 20]]), T.vang_hoe), "paperCut")),
    arm: spr(270, 270, g(Ci(0, 0, 13, skinB) + ribbon([[0, 0], [6, 44], [2, 96]], 26, 15, skinB) + Ci(1, 102, 11, skinB) + ribbon([[-2, 104], [-6, 119]], 7, 5, skinB) + ribbon([[2, 104], [2, 121]], 7, 5, skinB) + ribbon([[6, 103], [11, 116]], 7, 5, skinB)) + g(ribbon([[-6, 2], [2, 14], [6, 46], [2, 98]], 4, 2.2, nerveC) + ribbon([[2, 97], [-3, 110]], 1.8, 1.2, nerveC) + ribbon([[2, 97], [3, 112]], 1.8, 1.2, nerveC), "paperE")),
    mosquito: spr(50, 50, mosquitoBody()),
    msg_in: spr(34, 34, g(Ci(0, 0, 9, T.vang_hoe), "paperD") + g(star4(0, 0, 7.5, T.giay), "paperCut")),
    msg_out: spr(34, 34, g(Ci(0, 0, 9, T.do_son), "paperD") + g(star4(0, 0, 7.5, T.giay), "paperCut")),
    guess_blood: card(bg, move(0, 4, drop(24, T.do_son, mix(T.do_son, T.giay, 0.5)))),
    guess_nerve: card(skinB, g(ribbon([[-50, 28], [-18, 10], [14, 4], [50, -24]], 6, 4, nerveC) + ribbon([[-10, 8], [6, -20], [12, -48]], 3, 1.6, nerveC) + ribbon([[14, 4], [32, 26], [34, 48]], 3, 1.6, nerveC), "paperE") + move(-14, 9, g(Ci(0, 0, 10, T.vang_hoe), "paperD") + g(star4(0, 0, 8.5, T.giay), "paperCut"))),
    guess_eyes: card(bg, [-20, 20].map((x) => move(x, 0, g(P("M-17 0 Q0 -17 17 0 Q0 17 -17 0 Z", T.giay)) + g(Ci(0, 0, 7.5, T.gi_dong)) + g(Ci(0, 0, 3.6, T.than_tre), "paperCut"))).join("")),
  };
  const come = along([[36, 44], [70, 66], [58, 92], [96, 104], [90, 128]]), go = along([[90, 128], [70, 96], [40, 70], [30, 30]]);
  const mq = (t) => (t < 2.4 ? come(t / 2.4) : t < 10.2 ? [90, 128] : go((t - 10.2) / 1.2));
  const mt = [0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 10.2, 10.4, 10.6, 10.8, 11, 11.4, 14];
  const inP = [[88, 151], [122, 147], [156, 136], [180, 126], [180, 100], [180, 62]], outP = [[180, 62], [180, 100], [180, 126], [204, 134], [216, 146], [222, 180], [222, 231]];
  return {
    id: "nerves", topic: tx("The brain and senses", "Não bộ và giác quan"), order: 2, lesson: tx("Nerves carry messages", "Dây thần kinh truyền tin"), path: "nao-bo-va-giac-quan/02-day-than-kinh-truyen-tin", images,
    block: scene("explore_nerves", tx("A mosquito on your arm", "Con muỗi trên tay em"), 0, 14, tx("Message in, message out", "Tin vào, tin ra"), {
      layers: [IMG("bg", ...FULL), IMG("body", ...FULL), IMG("glow", 180, 49, 90, 80, { opacity: 0 }), IMG("nerves", ...FULL), IMG("brain_shape", 180, 48, 80, 60), IMG("arm", 213, 134, 270, 270, { rotation: -4 }), IMG("mosquito", ...mq(0), 50, 50), IMG("msg_in", ...inP[0], 34, 34, { opacity: 0 }), IMG("msg_out", ...outP[0], 34, 34, { opacity: 0 }),
        LBL("lab_brain", 246, 44, "Brain", "Bộ não", DARK), LBL("lab_nerve", 28, 184, "Nerve", "Dây thần kinh", DARK)],
      tracks: [TRK("mosquito", "x", mt.map((t) => [t, mq(t)[0]])), TRK("mosquito", "y", mt.map((t) => [t, mq(t)[1]])), op("mosquito", [[0, 1], [11, 1], [11.4, 0], [14, 0]]),
        ...ride("msg_in", inP, [[2.6, 0], [5.6, 1]], 24), op("msg_in", [[0, 0], [2.4, 0], [2.7, 1], [5.7, 1], [6, 0], [14, 0]]),
        ...ride("msg_out", outP, [[6.4, 0], [9.2, 1]], 24), op("msg_out", [[0, 0], [6.2, 0], [6.5, 1], [9.4, 1], [9.7, 0], [14, 0]]),
        op("glow", [[0, 0], [5.4, 0], [5.9, 1], [6.8, 1], [7.6, 0], [14, 0]]), TRK("arm", "rotation", [[0, -4], [9.4, -4], [10.5, 92, "ease_in_out"], [11.4, 92], [13, -4], [14, -4]])],
      cues: [
        cue("fly", 0, "A mosquito flies to your arm.", "Một con muỗi bay tới cánh tay em.", "A blue paper child with yellow nerves. A mosquito is near one arm.", "Hình bạn nhỏ màu xanh có dây thần kinh vàng. Con muỗi ở gần một cánh tay."),
        cue("feel", 2.6, "It lands. Your skin feels it.", "Nó đậu xuống. Da em cảm thấy ngay.", "The mosquito is on the arm. A bright dot starts there.", "Con muỗi đậu trên tay. Một đốm sáng hiện ra ở đó.", 3),
        cue("to_brain", 5.9, "A message runs along a nerve to your brain.", "Một tin chạy theo dây thần kinh lên não.", "The dot has gone up the arm to the brain. The brain lights up.", "Đốm sáng đã đi dọc cánh tay lên não. Não sáng lên.", 3.5),
        cue("from_brain", 9.2, "The brain sends a message to your other hand.", "Não gửi một tin khác tới bàn tay bên kia.", "A red dot has gone down to the other hand.", "Đốm đỏ đã chạy xuống bàn tay bên kia.", 3.5),
        cue("shoo", 11.4, "Your hand moves. Shoo!", "Bàn tay vung lên. Xua muỗi đi!", "The other arm swings across. The mosquito has gone.", "Cánh tay kia vung sang. Con muỗi đã bay mất.", 2),
        cue("fast", 14, "Slow motion! Real messages are faster than a blink.", "Đây là chiếu chậm! Ngoài đời, tin chạy nhanh hơn một cái chớp mắt.", "The child rests again.", "Bạn nhỏ trở lại như lúc đầu.", 2.5),
      ],
      predict: guess(tx("A mosquito lands on your arm. How does your brain know?", "Muỗi đậu lên tay em. Làm sao não biết?"),
        [opt("eyes", "Only if my eyes see it", "Chỉ khi mắt em thấy", "Two eyes", "Đôi mắt"), opt("blood", "Blood carries the news", "Máu mang tin đi", "A drop of blood", "Một giọt máu"), opt("nerve", "A nerve carries a message", "Dây thần kinh mang tin", "A bright dot on a nerve", "Đốm sáng trên dây thần kinh", true)],
        tx("Yes! Your skin feels it. A nerve takes the message to your brain.", "Đúng rồi! Da em cảm thấy, rồi dây thần kinh mang tin về não."),
        tx(`${NO[0]} You can feel it with your eyes shut. A nerve carries the message, not blood.`, `${NO[1]} Nhắm mắt em vẫn cảm thấy mà. Dây thần kinh mang tin về não, không phải máu.`)),
    }),
  };
}

// ========================================================================== 5. NƯỚC DÂNG, NƯỚC RÚT (dai-duong/03)
// Quyết định 3 của bài: chỉ "Mặt Trăng kéo nước biển"; không số lần mỗi ngày, không Mặt Trời, không nói trăng ở đâu thì nước lên.
function tide() {
  const sand = mix(T.giay_lom_deep, T.vang_hoe, 0.22), sandLo = mix(sand, T.giay, 0.28), LOW = 222, HIGH = 170;
  const beach = "M-6 237 C60 238 110 234 150 222 C200 204 240 184 284 168 C310 160 340 156 372 154 L372 312 L-6 312 Z";
  const level = (t) => (t < 1 ? LOW : t < 8 ? LOW - (LOW - HIGH) * (3 * ((t - 1) / 7) ** 2 - 2 * ((t - 1) / 7) ** 3) : t < 9 ? HIGH : HIGH + (LOW - HIGH) * (3 * ((t - 9) / 5) ** 2 - 2 * ((t - 9) / 5) ** 3));
  const ts = Array.from({ length: 29 }, (_, i) => i * 0.5), restY = 190, boatY = (t) => Math.min(restY, level(t) - 9), tilt = (t) => Math.max(0, Math.min(1, (level(t) - 9 - (restY - 10)) / 10)) * -15;
  const starfish = (x, y, s) => move(x, y, g(P(poly(Array.from({ length: 10 }, (_, i) => at(0, 0, i % 2 ? 4 : 10, i * 36 - 90))), T.do_son)), s), shell = (x, y, a) => move(x, y, g(P("M-7 4 C-8 -8 8 -8 7 4 L2 7 L-2 7 Z", T.giay)) + g(P("M-3.4 4 L-1 -4 L-.4 5 Z M3.4 4 L1 -4 L.4 5 Z", T.giay_lom_deep), "paperCut"), 1, a);
  const boatS = () => g(R(-2, -44, 4, 40, T.nau_dat, 1)) + g(P("M4 -42 C24 -34 30 -20 30 -10 L4 -10 Z", T.giay) + P("M-4 -36 C-16 -28 -20 -18 -20 -10 L-4 -10 Z", T.giay_lom)) + g(P("M-34 -6 L34 -6 C30 8 20 12 0 12 C-20 12 -30 8 -34 -6 Z", T.do_son)) + g(P("M-33 -3 L33 -3 L31 2 L-31 2 Z", T.do_son_deep), "paperCut");
  const seaBand = (w) => { const p = []; for (let i = 0; i <= 14; i++) p.push([-w * 0.58 + (w * 1.16 * i) / 14, -36 + (i % 2 ? 2.4 : -2.4)]); return p; };
  const images = {
    sky: sheet(C.sky, stars([[60, 40, 4], [120, 26, 3.4], [214, 34, 4], [330, 56, 4], [262, 78, 3], [30, 92, 3.4], [150, 88, 3]])),
    sky_day: sheet(C.day, move(110, 104, cloudShape(70, 28, C.dayLow)) + move(296, 120, cloudShape(60, 24, C.dayLow))),
    moon: spr(70, 70, moonFace(24, T.giay, T.giay_lom_deep)),
    boat: spr(80, 110, boatS()),
    sea: spr(348, 74, `<g>${clipTo([-174, -40, 348, 75], g(P(blob(seaBand(352).concat([[230, 42], [-230, 42]])), C.sea)) + g(P(blob(seaBand(352).map(([x, y], i) => [x, y + 13 + (i % 2 ? -3 : 1)]).concat([[230, 42], [-230, 42]])), C.seaDeep), "paperCut"))}</g>`),
    beach: one(g(P(beach, sand)) + g(P("M-6 262 C80 262 150 246 210 226 C270 206 320 190 372 186 L372 312 L-6 312 Z", sandLo), "paperCut") + starfish(164, 219, 0.9) + shell(142, 227, -10) + shell(232, 193, -20)),
    line_high: spr(60, 14, g(ribbon([[-24, 5], [0, 0], [24, -4]], 4, 4, T.do_son))),
    guess_wind: card(C.day, g(ribbon([[-40, -18], [0, -26], [26, -20], [28, -8], [16, -6]], 5, 3, T.giay) + ribbon([[-40, 2], [6, -2], [34, 6], [30, 18], [20, 17]], 5, 3, T.giay) + ribbon([[-36, 22], [-6, 20], [12, 26]], 5, 3, T.giay))),
    guess_rain: card(mix(C.day, T.cham, 0.35), move(0, -14, cloudShape(74, 38, rainC)) + [[-22, 18], [0, 26], [22, 16]].map(([x, y]) => move(x, y, drop(7, C.sea, T.giay))).join("")),
    guess_moon: card(C.sky, stars([[-32, -30, 4], [30, -34, 4], [36, 10, 3.4]]) + move(0, -8, moonFace(20, T.giay, T.giay_lom_deep)) + move(0, 66, g(P(blob([[-60, -34], [-30, -30], [0, -34], [30, -30], [60, -34], [60, 10], [-60, 10]]), C.sea)))),
  };
  const MOON = [66, 59]; // đứng yên: trăng lên cao cùng lúc nước dâng là dạy điều bài không cho dạy (tester 24/12)
  return {
    id: "tide", topic: tx("Oceans", "Đại dương"), order: 3, lesson: tx("Waves and tides", "Sóng và thuỷ triều"), path: "dai-duong/03-song-va-thuy-trieu", images,
    block: scene("explore_tide", tx("The sea goes up and down", "Biển dâng lên rồi rút xuống"), 0, 14, tx("Hour after hour", "Giờ này qua giờ khác"), {
      layers: [IMG("sky", ...FULL), IMG("sky_day", ...FULL, { opacity: 0 }), IMG("moon", ...MOON, 70, 70), IMG("boat", 218, boatY(0), 80, 110, { rotation: -15 }), IMG("sea", 180, LOW + 34, 348, 74), IMG("beach", ...FULL), IMG("line_high", 282, 168, 60, 14, { opacity: 0 }),
        LBL("lab_low", 118, 258, "Low tide", "Triều xuống", { tone: "dark", opacity: 1 }), LBL("lab_high", 270, 200, "High tide", "Triều lên", { tone: "dark", opacity: 0 })],
      tracks: [TRK("moon", "scale", [[0, 1], [1.4, 1], [2.2, 1.18], [3, 1], [14, 1]]), op("sky_day", [[0, 0], [8.6, 0], [12, 1], [14, 1]]),
        TRK("sea", "y", ts.map((t) => [t, level(t) + 34])), TRK("boat", "y", ts.map((t) => [t, boatY(t)])), TRK("boat", "rotation", ts.map((t) => [t, tilt(t)])),
        op("lab_low", [[0, 1], [1, 1], [2, 0], [13, 0], [14, 1]]), op("lab_high", [[0, 0], [7, 0], [8, 1], [9.4, 1], [10.4, 0], [14, 0]]), op("line_high", [[0, 0], [7.6, 0], [8.4, 1], [14, 1]])],
      cues: [
        cue("low", 0, "The water is low. The boat rests on the sand.", "Nước đang thấp. Chiếc thuyền nằm trên cát.", "A tilted boat on a wide beach at night. The Moon is up.", "Chiếc thuyền nghiêng trên bãi cát rộng ban đêm. Trên trời có Mặt Trăng."),
        cue("pull", 3, "Far away, the Moon pulls on the sea.", "Ở rất xa, Mặt Trăng kéo nước biển.", "The Moon shines far away. The water is a little higher.", "Mặt Trăng sáng ở rất xa. Nước cao hơn một chút.", 3),
        cue("rise", 5.6, "Slowly, the water rises. The boat floats!", "Nước dâng lên từ từ. Chiếc thuyền nổi lên rồi!", "The water is halfway up the beach. The boat floats level.", "Nước lên tới nửa bãi. Chiếc thuyền nổi thẳng.", 3.5),
        cue("high", 8.6, "Now the water is far up the beach. High tide!", "Nước lên tới gần đầu bãi. Triều lên!", "The sand is nearly covered. A red line marks the water's edge.", "Cát gần như bị ngập hết. Một vạch đỏ đánh dấu mép nước.", 3.5),
        cue("fall", 14, "Then it falls again. This happens every day.", "Rồi nước lại rút xuống. Ngày nào cũng vậy.", "The water is low again, far below the red line. The boat is back on the sand.", "Nước lại thấp, cách xa vạch đỏ. Chiếc thuyền lại nằm trên cát.", 4),
      ],
      predict: guess(tx("What makes the sea rise up the beach each day?", "Cái gì làm nước biển dâng lên bãi mỗi ngày?"),
        [opt("moon", "The Moon", "Mặt Trăng", "The Moon over the sea", "Mặt Trăng trên biển", true), opt("wind", "The wind", "Gió", "Curls of wind", "Những làn gió"), opt("rain", "The rain", "Mưa", "A rain cloud", "Đám mây mưa")],
        tx("Yes! The Moon is far away, but it pulls the sea.", "Đúng rồi! Mặt Trăng ở rất xa mà vẫn kéo được nước biển."),
        tx(`${NO[0]} Wind makes waves, and rain adds little. The Moon pulls the sea up.`, `${NO[1]} Gió chỉ tạo ra sóng, mưa thì thêm rất ít nước. Mặt Trăng kéo nước dâng lên.`)),
    }),
  };
}

// ========================================================================== 6. MẢNG TRƯỢT, ĐẤT RUNG (be-mat-trai-dat/05)
// Không nhà đổ, không người bị nạn, không sóng thần. Khối bên phải nằm trên mặt nứt nên bị đẩy lên khi hai bên ép vào nhau.
function quake() {
  const strata = [[150, T.nau_dat], [186, mix(T.nau_dat, T.than_tre, 0.22)], [232, C.rockDeep], [258, mix(T.nau_dat, T.than_tre, 0.12)]];
  const fx = (y) => 160 + ((y - 150) * 36) / 142;
  // khối trái chui dưới khối phải 8 u, để khi khối phải nhảy lên theo mặt nghiêng không hở khe
  const block = (side) => {
    const x0 = side < 0 ? 0 : 400, d = side < 0 ? 8 : 0;
    const band = (y, fill) => P(`M${x0} ${y} L${fx(y) + d} ${y} L${fx(330) + d} 330 L${x0} 330 Z`, fill), line = (y) => P(`M${x0} ${y} L${fx(y) + d} ${y} L${fx(y + 3) + d} ${y + 3} L${x0} ${y + 3} Z`, T.giay_lom_deep);
    return clipTo([6, 100, 348, 192], g(strata.map(([y, f]) => band(y, f)).join("")) + g(line(172) + line(246), "paperCut") + g(P(`M${x0} 140 L${fx(142) + d} 140 L${fx(157) + d} 157 L${x0} 157 Z`, C.ground)) + (side > 0 ? g(P(`M${fx(142) - 2.4} 142 L${fx(142) + 1} 142 L${fx(330) + 1} 330 L${fx(330) - 2.4} 330 Z`, T.than_tre), "paperCut", ' opacity="0.8"') : ""));
  };
  const edge = (x, dy) => [[140, C.ground], [157, T.nau_dat], ...strata.slice(1)].map(([y, f]) => R(x, Math.max(y + dy, 142), 10, 330 - Math.max(y + dy, 142), f)).join("");
  const images = {
    bg: sheet(C.day, move(76, 52, cloudShape(70, 32, T.giay)) + move(270, 40, cloudShape(56, 26, T.giay)) + g(P("M0 134 Q60 100 120 126 T250 116 T372 128 L372 200 L0 200 Z", mix(C.land, T.giay, 0.45)), "paperCut") + g(R(0, 158, 372, 150, C.rockDeep), "paperCut") + g(edge(6, 0) + edge(344, -16))),
    left: full(block(-1)), right: full(block(1)),
    deep: one(g(P(blob([[-12, 272], [90, 268], [180, 272], [270, 267], [372, 272], [372, 312], [-12, 312]]), mix(C.rockDeep, T.than_tre, 0.35)))),
    rings: spr(120, 120, [54, 36, 18].map((r, i) => P(`M${-r} 0 A${r} ${r} 0 1 0 ${r} 0 A${r} ${r} 0 1 0 ${-r} 0 Z M${-r + 5} 0 A${r - 5} ${r - 5} 0 1 1 ${r - 5} 0 A${r - 5} ${r - 5} 0 1 1 ${-r + 5} 0 Z`, T.vang_hoe_light, ` fill-rule="evenodd" opacity="${0.55 + i * 0.2}"`)).join("")),
    house: spr(90, 110, g(R(-26, -36, 52, 38, T.giay, 1)) + g(P("M-33 -34 L0 -62 L33 -34 Z", T.do_son)) + g(R(-18, -20, 13, 22, T.nau_dat, 1) + R(3, -26, 16, 14, C.sea, 1), "paperCut")),
    tree: spr(80, 160, tree(66)), tree_b: spr(80, 160, tree(48, C.landDark)),
    dust: spr(70, 40, dots([[-20, 6, 1.4], [-10, -4], [0, 5, 1.5], [11, -5, 1.1], [20, 5, 1.3], [4, -11, 0.8], [-16, -8, 0.7]], 4.4, T.giay_lom_deep)),
    guess_wind: card(C.day, g(ribbon([[-40, -18], [0, -26], [26, -20], [28, -8], [16, -6]], 5, 3, T.giay) + ribbon([[-40, 2], [6, -2], [34, 6], [30, 18], [20, 17]], 5, 3, T.giay)) + g(P(blob([[-60, 34], [0, 28], [60, 34], [60, 60], [-60, 60]]), C.ground))),
    guess_thunder: card(mix(C.day, T.cham, 0.5), move(0, -14, cloudShape(78, 40, rainC)) + g(P("M4 -2 L-12 22 L-1 22 L-8 42 L16 14 L4 14 L12 -2 Z", T.vang_hoe))),
    guess_plates: card(C.day, clipTo([-46, -46, 92, 92], g(P("M-50 2 L-4 2 L8 50 L-50 50 Z", T.nau_dat) + P("M-50 22 L1 22 L8 50 L-50 50 Z", C.rockDark)) + g(P("M50 -14 L-7 -14 L10 50 L50 50 Z", T.nau_dat) + P("M50 6 L-2 6 L10 50 L50 50 Z", C.rockDark)) + g(R(-50, -3, 46, 7, C.ground) + R(-8, -19, 60, 7, C.ground)))),
  };
  const slipX = 0, slipY = -16, a = (m) => (u) => m * (1 - u) ** 1.3;
  return {
    id: "quake", topic: tx("Earth's surface", "Bề mặt Trái Đất"), order: 5, lesson: tx("Earthquakes and tsunamis", "Động đất và sóng thần"), path: "be-mat-trai-dat/05-dong-dat-va-song-than", images,
    block: scene("explore_plates", tx("Stuck, then slip!", "Bị kẹt, rồi trượt!"), 0, 12, tx("Before and after the slip", "Trước và sau khi trượt"), {
      layers: [IMG("bg", ...FULL), IMG("left", ...FULL), IMG("tree_b", 312, 150, 80, 160), IMG("right", ...FULL), IMG("rings", 178, 218, 120, 120, { opacity: 0, scale: 0.2 }), IMG("deep", ...FULL), IMG("house", 74, 142, 90, 110), IMG("tree", 246, 144, 80, 160), IMG("dust", 164, 138, 70, 40, { opacity: 0 }),
        LBL("lab_left", 24, 206, "One plate", "Một mảng"), LBL("lab_right", 250, 206, "Another plate", "Mảng khác")],
      tracks: [TRK("left", "x", [[0, 180], [5.2, 180], ...Array.from({ length: 23 }, (_, i) => { const u = (i + 1) / 24; return [5.2 + 4.2 * u, 180 + (i % 2 ? 0 : 1) * a(3)(u)]; }), [9.4, 180], [12, 180]]),
        TRK("right", "x", [[0, 180], [4.8, 180], [5.2, 180 + slipX], ...Array.from({ length: 23 }, (_, i) => { const u = (i + 1) / 24; return [5.2 + 4.2 * u, 180 + slipX - (i % 2 ? 1 : 0) * a(3)(u)]; }), [9.4, 180 + slipX], [12, 180 + slipX]]),
        TRK("right", "y", [[0, 150], [4.8, 150], [5.2, 150 + slipY], [12, 150 + slipY]]),
        TRK("tree", "y", [[0, 144], [4.8, 144], [5.2, 144 + slipY], [12, 144 + slipY]]), TRK("tree_b", "y", [[0, 150], [4.8, 150], [5.2, 150 + slipY], [12, 150 + slipY]]),
        wobble("tree", "rotation", 0, 5, 9.8, 9, a(7), [[0, 0]], [[12, 0]]), wobble("tree_b", "rotation", 0, 5.1, 10, 10, a(6), [[0, 0]], [[12, 0]]), wobble("house", "rotation", 0, 5, 9, 12, a(1.8), [[0, 0]], [[12, 0]]),
        op("rings", [[0, 0], [4.8, 0], [5, 0.9], [7.6, 0], [12, 0]]), TRK("rings", "scale", [[0, 0.2], [4.8, 0.2], [7.6, 0.98], [12, 0.98]]),
        op("dust", [[0, 0], [4.8, 0], [5.3, 0.9], [8.6, 0], [12, 0]]), TRK("dust", "y", [[0, 138], [4.8, 138], [8.6, 116]])],
      cues: [
        cue("stuck", 0, "Two giant plates press together. They are stuck.", "Hai mảng rất lớn ép vào nhau. Chúng bị kẹt.", "The ground cut open. Two blocks of rock meet at a slanted crack.", "Mặt đất cắt dọc. Hai khối đá gặp nhau ở một vết nứt nghiêng."),
        cue("push", 4.6, "They push and push, very slowly, for many years.", "Chúng cứ đẩy nhau, rất chậm, trong nhiều năm.", "The two blocks are pressed tight.", "Hai khối đá ép sát vào nhau.", 3),
        cue("slip", 5.6, "Suddenly, they slip!", "Bỗng nhiên, chúng trượt!", "The right block has jumped up. The layers no longer line up.", "Khối bên phải nhảy lên. Các lớp đá không còn khớp nhau.", 1),
        cue("shake", 8, "The ground shakes. This is an earthquake.", "Mặt đất rung lắc. Đó là động đất.", "The trees and the house sway.", "Cây và ngôi nhà lắc lư.", 3.5),
        cue("still", 12, "The shaking stops. The ground is still again.", "Hết rung rồi. Mặt đất lại đứng yên.", "All is still. The right side stays a little higher.", "Mọi thứ đứng yên. Bên phải vẫn cao hơn một chút.", 3),
      ],
      predict: guess(tx("What makes the ground shake in an earthquake?", "Khi động đất, cái gì làm mặt đất rung?"),
        [opt("thunder", "Very loud thunder", "Tiếng sấm rất to", "A thunder cloud", "Đám mây có sét"), opt("plates", "Plates slip", "Các mảng trượt", "Two blocks of rock that slipped", "Hai khối đá bị trượt", true), opt("wind", "Strong wind", "Gió mạnh", "Curls of wind over grass", "Những làn gió trên bãi cỏ")],
        tx("Yes! The plates are stuck, then slip all at once.", "Đúng rồi! Các mảng bị kẹt, rồi bỗng trượt đi."),
        tx(`${NO[0]} It is not thunder or wind. Deep down, stuck plates slip suddenly.`, `${NO[1]} Không phải sấm hay gió đâu. Ở sâu dưới đất, các mảng bị kẹt bỗng trượt đi.`)),
    }),
  };
}

// ========================================================================== 7. VỎ ỐC THÀNH HOÁ THẠCH (da-va-dat/07)
// Không nói chất khoáng, không số năm. Chỉ một cách trong ba cách của bài (hoá thành đá).
const spiral = (r, base, mark, dark) => { let s = "", ridges = ""; const pts = []; for (let i = 0; i <= 60; i++) { const a = i * 18, q = r * 0.92 * (1 - i / 66); pts.push(at(0, 0, q, a)); } for (let i = 0; i < 20; i++) { const a = i * 18; ridges += P(poly([at(0, 0, r * 0.7, a - 2.4), at(0, 0, r * 0.98, a - 3), at(0, 0, r * 0.98, a + 3), at(0, 0, r * 0.7, a + 2.4)]), mark); } s = ribbon(pts.filter((_, i) => i % 3 === 0), r * 0.1, r * 0.03, dark); return g(P(blob(Array.from({ length: 14 }, (_, i) => at(0, 0, r * (i === 0 ? 1.12 : 1), i * (360 / 14)))), base), "paperD") + g(ridges, "paperCut") + g(s, "paperCut"); };
function fossil() {
  const m1 = mix(T.nau_dat, T.than_tre, 0.06), m1s = mix(T.nau_dat, T.giay_lom, 0.2), m2 = mix(T.giay_lom_deep, T.nau_dat, 0.12), m3 = mix(T.nau_dat, T.giay_lom, 0.4), stone = "#8D8674", pale = mix(T.giay_lom, stone, 0.35);
  const band = (y, h, f, k) => P(blob([[-12, y], [70, y - 4 + k], [180, y + 2], [290, y - 3 - k], [372, y], [372, y + h], [-12, y + h]]), f);
  const speck = (y0, y1, f, seed) => { const q = rng(seed), l = []; for (let i = 0; i < 26; i++) l.push([14 + q() * 332, y0 + q() * (y1 - y0), 0.5 + q() * 0.7]); return dots(l, 2.4, f); };
  const S = [180, 214];
  const images = {
    bg: sheet(C.day, move(84, 54, cloudShape(74, 34, T.giay)) + move(284, 40, sun(15, 12)) + g(P("M0 178 Q80 132 170 168 T372 146 L372 300 L0 300 Z", mix(C.land, T.giay, 0.3)), "paperCut")),
    water: sheet(C.sea, g(P(blob([[-12, 26], [60, 20], [130, 28], [210, 20], [290, 28], [372, 20], [372, 312], [-12, 312]]), mix(C.sea, C.seaDeep, 0.45)), "paperCut") + g(P(blob([[-12, 120], [90, 112], [200, 124], [300, 114], [372, 122], [372, 312], [-12, 312]]), C.seaDeep), "paperCut")),
    mud_c: one(g(band(112, 70, m3, 2)) + speck(120, 160, mix(T.nau_dat, T.giay_lom, 0.6), 5)), mud_b: one(g(band(144, 70, m2, -2)) + speck(152, 184, T.giay_lom_deep, 9)), mud_a: one(g(band(176, 70, m1, 2)) + speck(184, 230, m1s, 13)),
    floor: one(g(band(236, 90, C.rockDark, 1)) + speck(248, 286, C.rock, 17)),
    rock_top: one(g(band(146, 60, mix(m3, stone, 0.45), 2)) + g(band(166, 50, mix(m2, stone, 0.45), -2))), rock_low: one(g(band(190, 70, mix(mix(m1, stone, 0.5), T.than_tre, 0.24), 2)) + speck(198, 234, mix(T.nau_dat, stone, 0.8), 13)),
    shell: spr(76, 76, spiral(26, mix(T.vang_hoe_light, T.giay, 0.45), mix(T.nau_dat, T.giay_lom, 0.3), T.nau_dat)), shell_stone: spr(76, 76, spiral(26, pale, mix(stone, T.than_tre, 0.3), mix(stone, T.than_tre, 0.6))),
    brush: spr(90, 90, `<g transform="rotate(38)">${g(R(-4, -40, 8, 42, T.vang_hoe, 3)) + g(R(-7, 0, 14, 8, T.giay_lom_deep, 1)) + g(P("M-7 8 L7 8 L9 24 L3 21 L0 25 L-4 21 L-9 24 Z", T.nau_dat))}</g>`),
    guess_mud: card(C.seaDeep, g(P(blob([[-60, -10], [0, -16], [60, -10], [60, 60], [-60, 60]]), m2)) + g(P(blob([[-60, 10], [0, 4], [60, 10], [60, 60], [-60, 60]]), m1)) + move(0, 20, spiral(17, mix(T.vang_hoe_light, T.giay, 0.45), mix(T.nau_dat, T.giay_lom, 0.3), T.nau_dat))),
    guess_sun: card(C.day, move(22, -24, sun(11, 12)) + g(P(blob([[-60, 22], [0, 16], [60, 22], [60, 60], [-60, 60]]), T.giay_lom_deep)) + move(-8, 14, spiral(17, mix(T.vang_hoe_light, T.giay, 0.45), mix(T.nau_dat, T.giay_lom, 0.3), T.nau_dat))),
    guess_wave: card(C.day, g(P(blob([[-60, -4], [-30, -12], [0, -2], [30, -12], [60, -4], [60, 60], [-60, 60]]), C.sea)) + move(0, 10, spiral(17, mix(T.vang_hoe_light, T.giay, 0.45), mix(T.nau_dat, T.giay_lom, 0.3), T.nau_dat)) + g(P(blob([[-60, 28], [-30, 20], [0, 30], [30, 20], [60, 28], [60, 60], [-60, 60]]), C.seaDeep))),
  };
  const mud = (k, t0, press) => [op(k, [[0, 0], [t0, 0], [t0 + 0.7, 1], [8, 1], [8.4, 0], [15, 0]]), TRK(k, "y", [[0, 122], [t0, 122], [t0 + 1.1, 150, "linear"], [5.4, 150], [7.4, 150 + press]])];
  return {
    id: "fossil", topic: tx("Rocks and soils", "Đá và đất"), order: 7, lesson: tx("How fossils are formed", "Hoá thạch hình thành thế nào?"), path: "da-va-dat/07-hoa-thach-hinh-thanh-the-nao", images,
    block: scene("explore_not_dino", tx("From shell to fossil", "Từ vỏ ốc tới hoá thạch"), 0, 15, tx("A very, very long time", "Rất, rất lâu"), {
      layers: [IMG("bg", ...FULL), IMG("water", ...FULL), IMG("mud_c", 180, 122, 360, 300, { opacity: 0 }), IMG("mud_b", 180, 122, 360, 300, { opacity: 0 }), IMG("mud_a", 180, 122, 360, 300, { opacity: 0 }), IMG("rock_top", ...FULL, { opacity: 0 }), IMG("rock_low", ...FULL, { opacity: 0 }), IMG("floor", ...FULL), IMG("shell", 150, 60, 76, 76), IMG("shell_stone", ...S, 76, 76, { opacity: 0 }), IMG("brush", 236, 170, 90, 90, { opacity: 0 }),
        LBL("lab_mud", 24, 200, "Mud", "Bùn", { opacity: 0 }), LBL("lab_rock", 24, 210, "Rock", "Đá", { opacity: 0 })],
      tracks: [TRK("shell", "x", [[0, 150], [0.8, 166], [1.6, 172], [2.2, 180]]), TRK("shell", "y", [[0, 60], [2.2, S[1], "ease_in"], [15, S[1]]]), TRK("shell", "rotation", [[0, -50], [2.2, 0]]),
        ...mud("mud_a", 2.4, 14), ...mud("mud_b", 3.3, 22), ...mud("mud_c", 4.2, 34),
        op("rock_low", [[0, 0], [7, 0], [8, 1], [15, 1]]), op("rock_top", [[0, 0], [7, 0], [8, 1], [12.2, 1], [13.6, 0], [15, 0]]), TRK("rock_top", "y", [[0, 150], [12.2, 150], [13.6, 162]]), TRK("rock_low", "y", [[0, 150], [13, 150], [14.2, 168]]),
        op("shell_stone", [[0, 0], [8.6, 0], [10.8, 1], [15, 1]]), op("water", [[0, 1], [11, 1], [12.4, 0], [15, 0]]), op("lab_mud", [[0, 0], [3.4, 0], [4.2, 1], [6.4, 1], [7, 0], [15, 0]]), op("lab_rock", [[0, 0], [7.6, 0], [8.2, 1], [12.4, 1], [13, 0], [15, 0]]),
        op("brush", [[0, 0], [13.8, 0], [14.4, 1], [15, 1]]), TRK("brush", "x", [[0, 246], [14.2, 246], [15, 218]])],
      cues: [
        cue("sink", 0, "A shell sinks to the sea floor.", "Một vỏ ốc chìm xuống đáy biển.", "A curled shell in the water above a brown sea floor.", "Vỏ ốc cuộn tròn trong nước, phía trên đáy biển nâu."),
        cue("bury", 5.3, "Mud covers it, layer after layer.", "Bùn phủ lên nó, hết lớp này tới lớp khác.", "Three layers of mud lie over the shell.", "Ba lớp bùn nằm trên vỏ ốc.", 4),
        cue("press", 8.2, "The layers press down. Mud turns to rock.", "Các lớp đè xuống. Bùn dần thành đá.", "The layers are thinner and harder.", "Các lớp mỏng hơn và cứng hơn.", 3.5),
        cue("stone", 11, "Very, very slowly, the shell turns to rock too.", "Rất, rất chậm, vỏ ốc cũng hoá thành đá.", "The shell is now grey stone.", "Vỏ ốc giờ là đá màu xám.", 3.5),
        cue("found", 15, "Long after, the rock wears away. A fossil!", "Rất lâu sau, lớp đá mòn đi. Hoá thạch đây rồi!", "The sea is gone. The stone shell shows at the top of the rock, beside a brush.", "Biển không còn. Vỏ ốc đá lộ ra trên mặt đá, cạnh một cây cọ.", 4),
      ],
      predict: guess(tx("For a shell to become a fossil, what comes first?", "Để vỏ ốc thành hoá thạch, trước tiên cần gì?"),
        [opt("sun", "It dries in the sun", "Phơi khô dưới nắng", "A shell under the Sun", "Vỏ ốc dưới nắng"), opt("wave", "Waves wash it clean", "Sóng rửa thật sạch", "A shell in the waves", "Vỏ ốc trong sóng"), opt("mud", "Mud buries it", "Bùn vùi nó lại", "A shell under layers of mud", "Vỏ ốc dưới các lớp bùn", true)],
        tx("Yes! Mud buries it. Then, very slowly, it turns to rock.", "Đúng rồi! Bùn vùi nó lại, rồi rất chậm, nó hoá thành đá."),
        tx(`${NO[0]} In sun or waves, a shell breaks up. Mud must bury it first.`, `${NO[1]} Phơi nắng hay để sóng đánh thì vỏ ốc vỡ dần. Phải có bùn vùi nó trước.`)),
    }),
  };
}

// ========================================================================== 8. VŨNG NƯỚC BAY HƠI (nuoc-doi-dang/05)
// Không vòng tuần hoàn, không nước sôi, không ngưng tụ. Hơi nước vô hình: chấm mờ chỉ là cách vẽ. Nền đá lát để không lẫn với nước thấm xuống đất.
function puddle() {
  const slab = mix(T.giay_lom_deep, T.giay, 0.08), slab2 = mix(T.giay_lom_deep, T.than_tre, 0.16), cx = 178, cy = 226;
  const shape = (k) => blob([[-92, 2], [-74, -20], [-30, -27], [22, -24], [70, -22], [94, -2], [72, 19], [26, 27], [-28, 24], [-72, 20]].map(([x, y]) => [x * k, y * k]));
  const ring = () => { const o = [[-92, 2], [-74, -20], [-30, -27], [22, -24], [70, -22], [94, -2], [72, 19], [26, 27], [-28, 24], [-72, 20], [-92, 2]].map(([x, y]) => [x * 1.07, y * 1.12]); let s = ""; const c = curve(o, 6); for (let i = 0; i < c.length - 3; i += 5) s += ribbon([c[i], c[i + 1], c[Math.min(i + 3, c.length - 1)]], 3.4, 3.4, T.giay); return g(s, "paperCut"); };
  const vap = (seed) => { const q = rng(seed), l = []; for (let i = 0; i < 15; i++) l.push([-62 + q() * 124, -16 + q() * 32, 0.7 + q() * 0.5]); return dots(l, 2.6, T.giay); };
  const airDots = () => { const q = rng(41), l = []; for (let i = 0; i < 44; i++) l.push([16 + q() * 328, 18 + q() * 128, 0.6 + q() * 0.5]); return dots(l, 2.4, T.giay); };
  const reeds = () => g([-14, -7, 0, 7, 14].map((x, i) => ribbon([[x, 0], [x * 1.15, -24], [x * 1.7, -44 - (i % 2) * 10]], 5, 1.6, i % 2 ? C.land : C.landDark)).join(""));
  const images = {
    bg: sheet(C.day, g(P("M0 144 Q80 126 180 140 T372 132 L372 200 L0 200 Z", mix(C.land, T.giay, 0.3)), "paperCut") + g(P(blob([[-12, 172], [90, 167], [200, 172], [300, 167], [372, 171], [372, 312], [-12, 312]]), slab)) + g(ribbon([[-6, 204], [90, 201]], 2.4, 2.4, slab2) + ribbon([[270, 198], [366, 203]], 2.4, 2.4, slab2) + ribbon([[64, 170], [36, 292]], 2.4, 2.4, slab2) + ribbon([[288, 169], [322, 292]], 2.4, 2.4, slab2) + ribbon([[-6, 262], [90, 266], [180, 263], [366, 266]], 2.4, 2.4, slab2), "paperCut") + move(cx, cy, ring())),
    sun: spr(90, 90, sun(22, 14)),
    cloud: spr(150, 80, cloudShape(130, 62, rainC, mix(rainC, T.cham, 0.35))),
    puddle_water: spr(200, 70, g(P(shape(1), C.sea)) + g(P(shape(0.86), mix(C.sea, C.seaDeep, 0.4)), "paperCut") + g(ribbon([[-46, -9], [-14, -12], [14, -10]], 3.4, 2, C.seaLight) + ribbon([[18, 7], [38, 6], [54, 3]], 3, 1.6, C.seaLight), "paperCut")),
    vapour: spr(140, 44, vap(7)), vapour_b: spr(140, 44, vap(19)),
    air: one(airDots()),
    wind: spr(120, 60, g(ribbon([[-54, -10], [-10, -16], [26, -13], [32, -3], [22, 0]], 4.6, 2.6, T.giay) + ribbon([[-40, 8], [4, 4], [40, 10]], 4.6, 2.6, T.giay))),
    reed: spr(110, 130, reeds()),
    guess_air: card(C.day, g(P(blob([[-60, 26], [0, 21], [60, 26], [60, 60], [-60, 60]]), slab)) + move(0, 34, g(P(shape(0.3), C.sea))) + dots([[-18, 10], [0, 4], [16, 9], [-10, -8], [8, -12], [-20, -22], [20, -24], [0, -32]], 3, T.giay)),
    guess_gone: card(slab, move(0, 2, `<g transform="scale(0.4)">${ring()}</g>`)),
    guess_drink: card(C.day, move(0, -14, sun(17, 12)) + g(Ci(-5, -17, 1.8, T.than_tre) + Ci(5, -17, 1.8, T.than_tre) + El(0, -8, 3, 2.4, T.do_son), "paperCut") + g(ribbon([[0, -7], [3, 12], [-2, 30]], 4, 4, T.do_son)) + move(0, 34, g(P(shape(0.34), C.sea)))),
  };
  const up = (k, t0, t1, t2, t3) => [TRK(k, "y", [[0, 204], [t0, 204], [t1 - 0.05, 84], ...(t2 ? [[t1, 204], [t2, 204], [t3, 84]] : [])]), op(k, [[0, 0], [t0, 0], [t0 + 0.7, 0.75], [t1 - 0.7, 0.55], [t1 - 0.05, 0], ...(t2 ? [[t2, 0], [t2 + 0.6, 0.75], [t3 - 0.6, 0.5], [t3, 0]] : [])])];
  return {
    id: "puddle", topic: tx("Water changes", "Nước đổi dạng"), order: 5, lesson: tx("Water evaporates", "Nước bay hơi"), path: "nuoc-doi-dang/05-nuoc-bay-hoi", images,
    block: scene("explore_salt_left", tx("The puddle that shrinks", "Vũng nước nhỏ dần"), 0, 12, tx("After the rain", "Sau cơn mưa"), {
      layers: [IMG("bg", ...FULL), IMG("sun", 292, 56, 90, 90, { opacity: 0.9 }), IMG("cloud", 268, 60, 150, 80), IMG("air", ...FULL, { opacity: 0 }), IMG("reed", 52, 172, 110, 130), IMG("puddle_water", cx, cy, 200, 70), IMG("vapour", cx, 204, 140, 44, { opacity: 0 }), IMG("vapour_b", cx, 204, 140, 44, { opacity: 0 }), IMG("wind", 80, 118, 120, 60, { opacity: 0 }),
        LBL("lab_line", 24, 268, "Chalk line", "Vạch phấn", DARK)],
      tracks: [TRK("cloud", "x", [[0, 268], [2.6, 96, "ease_in_out"]]), op("cloud", [[0, 1], [2, 1], [4, 0.0], [12, 0]]),
        TRK("puddle_water", "scale", [[0, 1], [2.4, 1], [5.2, 0.84], [7, 0.66], [9.4, 0.34], [11.2, 0.05]]), op("puddle_water", [[0, 1], [10.8, 1], [11.2, 0]]),
        ...up("vapour", 2.8, 5.8, 6, 9), ...up("vapour_b", 4.2, 7.4, 7.6, 10.6),
        TRK("wind", "x", [[0, 80], [6.2, 80], [8.8, 284], [12, 284]]), op("wind", [[0, 0], [6.2, 0], [6.7, 1], [8.3, 1], [8.8, 0], [12, 0]]),
        TRK("reed", "rotation", [[0, 0], [6.2, 0], [6.9, 13], [7.5, 6], [8.1, 13], [8.7, 5], [9.4, 0], [12, 0]]), op("air", [[0, 0], [4, 0], [12, 0.8]])],
      cues: [
        cue("line", 0, "After the rain, we draw around a puddle.", "Mưa tạnh. Ta vẽ một vạch phấn quanh vũng nước.", "A puddle on a stone path. A chalk line goes around its edge.", "Vũng nước trên nền đá. Một vạch phấn chạy quanh mép nước."),
        cue("warm", 2.6, "The Sun comes out and warms the puddle.", "Mặt Trời ló ra, sưởi ấm vũng nước.", "The cloud has moved. The Sun shines on the puddle.", "Đám mây đã dạt đi. Nắng chiếu xuống vũng nước.", 2.5),
        cue("rise", 5.2, "Water goes up, unseen. We draw it as dots.", "Nước bay lên mà mắt không thấy. Ta vẽ bằng chấm.", "Pale dots rise. The puddle no longer reaches the chalk line.", "Chấm mờ bay lên. Mép nước đã lùi khỏi vạch phấn.", 3.5),
        cue("wind", 8, "Wind blows. The puddle shrinks faster.", "Gió thổi. Vũng nước nhỏ đi nhanh hơn.", "The grass bends. The puddle is half its first size.", "Bụi cỏ nghiêng. Vũng nước chỉ còn chừng một nửa.", 3.5),
        cue("dry", 12, "The puddle is gone. Its water is in the air.", "Vũng nước khô rồi. Nước của nó ở trong không khí.", "Only the chalk line is left. Pale dots are spread through the air.", "Chỉ còn vạch phấn. Chấm mờ rải khắp không khí.", 4),
      ],
      predict: guess(tx("The puddle dries up. Where does the water go?", "Vũng nước khô đi. Nước đi đâu?"),
        [opt("gone", "It is gone for good", "Biến mất hẳn", "An empty chalk line", "Vạch phấn trống không"), opt("drink", "The Sun drinks it", "Mặt Trời uống hết", "A Sun with a straw", "Mặt Trời cầm ống hút"), opt("air", "Into the air", "Vào không khí", "Dots rising from a puddle", "Chấm bay lên từ vũng nước", true)],
        tx("Yes! It goes up into the air. We cannot see it, but it is there.", "Đúng rồi! Nước bay lên không khí. Mắt không thấy, nhưng nước vẫn ở đó."),
        tx(`${NO[0]} The Sun does not drink it. It is not lost. It goes into the air.`, `${NO[1]} Mặt Trời không uống, nước cũng không mất. Nó bay lên không khí.`)),
    }),
  };
}

// ========================================================================== 9. BẬC ĐÁ THÀNH THÁC (song-ho-va-vong-tuan-hoan-nuoc/02)
// Bài cấm dạy thác lùi về phía nguồn: chỗ nước đổ đứng yên, chỉ có bậc cao dần. Hai khối đá mềm chui xuống sau nhau nên mặt đá hạ đều.
function waterfall() {
  const hard = C.rockDeep, soft = mix(T.nau_dat, T.giay_lom, 0.72), softLo = mix(T.nau_dat, T.giay_lom, 0.5), lip = 174;
  const DROP = 100, down = (t) => (t < 2.5 ? 0 : t < 6 ? 22 * ((t - 2.5) / 3.5) : t < 11.6 ? 22 + (DROP - 22) * ((t - 6) / 5.6) : DROP);
  const slab = (y, h, seed) => { const q = rng(seed), l = []; for (let i = 0; i < 12; i++) l.push([lip + 8 + q() * 166, y + 8 + q() * (h - 14), 0.5 + q() * 0.7]); return one(g(P(`M${lip} ${y + 2} L220 ${y - 1} L270 ${y + 2} L320 ${y - 1} L372 ${y + 1} L372 ${y + h} L${lip} ${y + h} Z`, soft)) + dots(l, 2.4, softLo)); };
  const grains = (seed) => { const q = rng(seed), l = []; for (let i = 0; i < 9; i++) l.push([-22 + q() * 44, -5 + q() * 10, 0.6 + q() * 0.7]); return dots(l, 2.5, T.giay_lom, null); };
  const images = {
    back: sheet(C.day, move(292, 44, cloudShape(70, 30, T.giay)) + move(70, 38, cloudShape(54, 24, T.giay)) + g(P("M0 104 Q90 62 180 96 T372 78 L372 300 L0 300 Z", mix(C.land, T.giay, 0.42)), "paperCut") + g(P(`M150 112 L${lip} 112 C196 114 202 124 203 142 L205 232 L150 232 Z`, C.sea)) + g(ribbon([[178, 118], [190, 134], [190, 230]], 3.4, 2.6, C.seaLight) + ribbon([[172, 124], [180, 142], [181, 230]], 2.6, 2.6, C.seaLight) + ribbon([[188, 121], [198, 140], [199, 230]], 2.2, 2.2, C.seaLight), "paperCut")),
    slab_a: slab(120, 54, 3), slab_b: slab(170, 54, 11),
    base: one(g(P(`M${lip} 221 L240 224 L300 220 L372 224 L372 312 L${lip} 312 Z`, soft)) + dots([[200, 262], [226, 280, 0.7], [334, 246, 0.8], [312, 282], [252, 246, 0.6]], 2.6, softLo)),
    cap: one(g(P(`M-6 164 L${lip + 0.6} 164 L${lip + 0.6} 312 L-6 312 Z`, soft)) + dots([[40, 190], [84, 214, 0.8], [130, 186, 0.7], [58, 246, 0.8], [112, 268], [146, 236, 0.6]], 2.6, softLo) + g(P(`M-6 119 L60 121 L120 119 L${lip} 121 L${lip + 1} 158 L168 169 L100 167 L40 170 L-6 168 Z`, hard)) + g(ribbon([[-6, 140], [60, 142], [120, 139], [170, 142]], 2.6, 2.6, mix(hard, T.nau_dat, 0.5)), "paperCut")),
    river_top: one(g(P(`M-6 108 L50 106 L110 109 L${lip - 6} 107 C${lip + 2} 107 ${lip + 6} 112 ${lip + 6} 122 L-6 122 Z`, C.sea)) + g(ribbon([[20, 113], [50, 111], [84, 114]], 2.6, 1.6, C.seaLight) + ribbon([[104, 115], [130, 112], [156, 114]], 2.6, 1.6, C.seaLight), "paperCut")),
    river_low: one(g(P(`M${lip} 108 L230 106 L290 109 L372 107 L372 122 L${lip} 122 Z`, C.sea)) + g(ribbon([[210, 113], [240, 111], [270, 114]], 2.6, 1.6, C.seaLight) + ribbon([[290, 115], [316, 112], [342, 114]], 2.6, 1.6, C.seaLight), "paperCut")),
    foam: spr(70, 34, dots([[-18, 6, 1.2], [-9, 1, 1.4], [0, 5, 1.5], [10, 1, 1.3], [19, 7, 1.1], [-4, -5, 1], [6, -6, 0.9], [26, 9, 0.8]], 5, T.giay)),
    grains: spr(60, 20, grains(5)),
    guess_soft: card(C.day, g(P("M-60 -6 L-10 -8 L20 -4 L60 -8 L60 60 L-60 60 Z", soft)) + dots([[-26, 12], [4, 22, 0.8], [28, 8], [-8, 36, 0.8]], 3, softLo)),
    guess_hard: card(C.day, g(P("M-60 -6 L-10 -8 L20 -4 L60 -8 L60 60 L-60 60 Z", hard)) + g(ribbon([[-50, 16], [0, 12], [50, 18]], 3, 3, mix(hard, T.nau_dat, 0.5)), "paperCut")),
    guess_same: card(C.day, g(P("M-60 -6 L0 -6 L0 60 L-60 60 Z", hard) + P("M0 -6 L60 -6 L60 60 L0 60 Z", soft)) + dots([[16, 12], [32, 26, 0.8], [18, 36, 0.7]], 3, softLo)),
  };
  const kt = Array.from({ length: 25 }, (_, i) => i * 0.5), dy = (f) => kt.map((t) => [t, 150 + f(down(t))]);
  const rideRiver = (k, spans) => { const xs = [], os = [[0, 0]], ys = []; spans.forEach(([a, b]) => { if (xs.length) xs.push([a - 0.02, 318]); for (const u of [0, 1]) xs.push([a + (b - a) * u, 204 + 112 * u]); for (let i = 0; i <= 6; i++) { const t = a + ((b - a) * i) / 6; ys.push([t, 116 + down(t)]); } os.push([a, 0], [a + 0.4, 1], [b - 0.4, 1], [b, 0]); }); os.push([12.5, 0]); return [TRK(k, "x", xs), TRK(k, "y", ys), op(k, os)]; };
  return {
    id: "waterfall", topic: tx("Rivers and lakes", "Sông và hồ"), order: 2, lesson: tx("Waterfalls and canyons", "Thác nước và hẻm núi"), path: "song-ho-va-vong-tuan-hoan-nuoc/02-thac-nuoc-va-hem-nui", images,
    block: scene("explore_waterfall", tx("How a step becomes a waterfall", "Bậc đá thành thác nước"), 0, 12.5, tx("A very long time", "Rất, rất lâu"), {
      layers: [IMG("back", ...FULL), IMG("slab_a", ...FULL), IMG("slab_b", ...FULL), IMG("base", ...FULL), IMG("river_low", ...FULL), IMG("foam", 194, 216, 70, 34, { opacity: 0 }), IMG("grains_a", 204, 116, 60, 20, { image: "grains", opacity: 0 }), IMG("grains_b", 204, 116, 60, 20, { image: "grains", opacity: 0 }), IMG("cap", ...FULL), IMG("river_top", ...FULL),
        LBL("lab_hard", 22, 142, "Hard rock", "Đá cứng"), LBL("lab_soft", 246, 262, "Soft rock", "Đá mềm", DARK)],
      tracks: [TRK("river_low", "y", dy((d) => d)), TRK("slab_a", "y", dy((d) => d)), TRK("slab_b", "y", dy((d) => Math.max(0, d - 50))),
        op("slab_a", [[0, 1], [8.05, 1], [8.3, 0], [12.5, 0]]), TRK("foam", "y", kt.map((t) => [t, 112 + down(t)])), op("foam", [[0, 0], [4.5, 0], [6.5, 0.6], [11.6, 1], [12.5, 1]]), TRK("foam", "scale", [[0, 0.5], [6, 0.6], [11.6, 1.05], [12.5, 1.05]]),
        ...rideRiver("grains_a", [[1, 3.4], [4.4, 6.8], [8, 10.4]]), ...rideRiver("grains_b", [[2.2, 4.6], [6, 8.4], [9.4, 11.8]])],
      cues: [
        cue("flat", 0, "A river runs over hard rock, then soft rock.", "Sông chảy qua đá cứng, rồi qua đá mềm.", "A river flows level. Dark hard rock is on the left and pale soft rock on the right.", "Dòng sông chảy ngang. Đá cứng sẫm màu ở bên trái, đá mềm nhạt màu ở bên phải."),
        cue("rub", 3, "Water and sand rub the rock, day after day.", "Nước và cát cọ vào đá, ngày này qua ngày khác.", "Small grains move along with the water.", "Những hạt nhỏ trôi theo dòng nước.", 3),
        cue("step", 6, "Soft rock wears away faster. A step forms.", "Đá mềm mòn nhanh hơn. Một bậc đá hiện ra.", "The soft rock is a little lower than the hard rock.", "Mặt đá mềm thấp hơn đá cứng một chút.", 3.5),
        cue("grow", 9, "A long, long time passes. The step grows taller.", "Rất, rất lâu trôi qua. Bậc đá cao dần.", "The step is as tall as a small cliff. Water falls down it.", "Bậc đá cao như một vách nhỏ. Nước đổ xuống.", 3.5),
        cue("fall", 12.5, "The river drops over the step. It is a waterfall!", "Sông đổ xuống từ bậc đá. Thành thác nước rồi!", "A tall waterfall with white foam at the bottom.", "Thác nước cao, dưới chân thác có bọt trắng.", 3.5),
      ],
      predict: guess(tx("A river runs over both. Which rock wears away faster?", "Sông chảy qua cả hai. Đá nào mòn nhanh hơn?"),
        [opt("hard", "Hard rock", "Đá cứng", "Dark hard rock", "Đá cứng sẫm màu"), opt("same", "Both the same", "Cả hai như nhau", "Dark rock beside pale rock", "Đá sẫm cạnh đá nhạt"), opt("soft", "Soft rock", "Đá mềm", "Pale soft rock with loose bits", "Đá mềm nhạt màu có mảnh vụn", true)],
        tx("Yes! Soft rock wears away faster, so a step forms.", "Đúng rồi! Đá mềm mòn nhanh hơn, nên thành bậc đá."),
        tx(`${NO[0]} Hard rock wears away too, but slowly. Soft rock wears faster. A step forms.`, `${NO[1]} Đá cứng cũng mòn, nhưng chậm. Đá mềm mòn nhanh hơn nên thành bậc.`)),
    }),
  };
}

// ========================================================================== 10. GIỌT MƯA TÁCH MÀU (anh-sang-bong-va-cau-vong/08)
// Không "khúc xạ", "quang phổ". Đường đi tính bằng định luật thật; độ lệch giữa các màu phóng to (n 1,325 tới 1,40) để mắt thấy được. Đỏ ra dốc nhất, tím thoải nhất.
function rainbow() {
  const COL = [["red", mix(T.do_son, "#FF4A2A", 0.35), 1.325], ["orange", mix(T.do_son, T.vang_hoe, 0.62), 1.338], ["yellow", "#F2D35B", 1.351], ["green", mix(C.land, T.la_tre, 0.15), 1.366], ["blue", mix(C.sea, T.giay, 0.12), 1.382], ["violet", mix("#7B4FA8", T.giay, 0.12), 1.4]];
  const O = [238, 138], Rr = 82, b = 0.84, sky = mix(C.sky, T.cham, 0.35);
  const inP = [O[0] - Rr * Math.sqrt(1 - b * b), O[1] - b * Rr];
  const path = (n) => { // tia ngang đi sang phải, vào nửa trên giọt, hắt ở mặt sau, ra nửa dưới
    const refr = (d, N, eta) => { const c = -(d[0] * N[0] + d[1] * N[1]), k = 1 - eta * eta * (1 - c * c); return [eta * d[0] + (eta * c - Math.sqrt(k)) * N[0], eta * d[1] + (eta * c - Math.sqrt(k)) * N[1]]; };
    const hit = (p, d) => { const q = [p[0] - O[0], p[1] - O[1]], s = -2 * (q[0] * d[0] + q[1] * d[1]); return [p[0] + d[0] * s, p[1] + d[1] * s]; };
    const nrm = (p) => [(p[0] - O[0]) / Rr, (p[1] - O[1]) / Rr];
    const d1 = refr([1, 0], nrm(inP), 1 / n), back = hit(inP, d1), N2 = nrm(back), dot = d1[0] * N2[0] + d1[1] * N2[1], d2 = [d1[0] - 2 * dot * N2[0], d1[1] - 2 * dot * N2[1]], out = hit(back, d2), N3 = nrm(out), d3 = refr(d2, [-N3[0], -N3[1]], n);
    return { back, out, d3 };
  };
  const rays = COL.map(([k, c, n]) => ({ k, c, ...path(n) }));
  const end = (r, L) => [r.out[0] + r.d3[0] * L, r.out[1] + r.d3[1] * L];
  const strip = (p, q, w0, w1, c) => ribbon([p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], q], w0, w1, c);
  const arcs = (cx, cy, r0, w) => COL.map(([, c], i) => { const o = r0 - i * w, n = o - w - 0.4; return P(`M${cx - o} ${cy} A${o} ${o} 0 0 1 ${cx + o} ${cy} L${cx + n} ${cy} A${n} ${n} 0 0 0 ${cx - n} ${cy} Z`, c); }).join("");
  const rain = (seed, n, x0, x1, y0, y1, f) => { const q = rng(seed); let s = ""; for (let i = 0; i < n; i++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0); s += P(`M${r2(x)} ${r2(y)} l1.8 0 l-3 11 l-1.8 0 Z`, f); } return g(s, "paperCut", ' opacity="0.6"'); };
  const bead = (c) => spr(26, 26, g(Ci(0, 0, 6.4, c), "paperD") + g(Ci(-1.6, -1.8, 2.2, T.giay), "paperCut"));
  const big = (r) => g(P(`M${-r} 0 A${r} ${r} 0 1 0 ${r} 0 A${r} ${r} 0 1 0 ${-r} 0 Z`, mix(C.sea, T.cham, 0.3)));
  const images = {
    bg: sheet(sky, rain(5, 34, 16, 344, 12, 278, C.seaLight) + g(R(34, inP[1] - 3.5, 25, 7, T.giay)) + move(36, inP[1], sun(19, 12))),
    drop: spr(200, 200, big(Rr) + g(Ci(0, 0, Rr * 0.95, mix(C.sea, T.cham, 0.12))) + g(P(blob([[-62, 20], [-56, 40], [-40, 56], [-44, 40], [-52, 26]]), C.seaLight), "paperCut")),
    ray_in: one(g(R(58, inP[1] - 3.5, inP[0] - 58 + 3, 7, T.giay))),
    ray_split: one(g(rays.map((r) => strip(inP, r.back, 1.4, 2.3, r.c)).join(""), "paperCut")),
    ray_back: one(g(rays.map((r) => strip(r.back, r.out, 2.3, 2.3, r.c)).join(""), "paperCut")),
    ray_out: one(g(rays.map((r) => strip(r.out, end(r, 230), 2.3, 11, r.c)).join(""))),
    bead_white: bead(T.giay), ...Object.fromEntries(rays.filter((r) => ["red", "yellow", "violet"].includes(r.k)).map((r) => [`bead_${r.k}`, bead(r.c)])),
    view: sheet(mix(C.day, T.cham, 0.22), g(arcs(180, 236, 164, 9.5), "paperE", ' opacity="0.96"') + rain(9, 46, 14, 346, 12, 210, T.giay) + g(P("M0 214 Q80 178 170 206 T372 192 L372 300 L0 300 Z", mix(C.land, T.giay, 0.22))) + g(P(blob([[-12, 246], [90, 238], [190, 248], [290, 238], [372, 246], [372, 312], [-12, 312]]), C.landDark)) + move(180, 246, kidBack(T.do_son) + g(Ci(0, -14.6, 7.6, C.hair)), 1.5)),
    guess_light: card(sky, move(-18, -18, sun(17, 12)) + g(rays.map((r, i) => ribbon([[4, 0], [22, 14 + i * 1.5], [46, 18 + i * 6]], 3, 6, r.c)).join(""))),
    guess_rain: card(mix(C.day, T.cham, 0.3), [[-26, -18, 0], [2, -26, 2], [28, -14, 3], [-14, 16, 4], [16, 20, 5]].map(([x, y, i]) => move(x, y, drop(11, COL[i][1], T.giay))).join("")),
    guess_cloud: card(C.day, move(0, 0, g(arcs(0, 0, 0.001, 0)) + COL.map(([, c], i) => move(0, -14 + i * 6, cloudShape(76 - i * 3, 34, c))).join(""))),
  };
  const R0 = Object.fromEntries(rays.map((r) => [r.k, r]));
  const beadRide = (k) => { const r = R0[k], e = end(r, 92); const pts = [[0, inP], [3, inP], [4.6, r.back], [7, r.back], [8.4, r.out], [10.4, e], [14, e]]; return [TRK(`bead_${k}`, "x", pts.map(([t, p]) => [t, p[0]])), TRK(`bead_${k}`, "y", pts.map(([t, p]) => [t, p[1]])), op(`bead_${k}`, [[0, 0], [2.95, 0], [3.2, 1], [9.7, 1], [10.4, 0], [14, 0]])]; };
  return {
    id: "rainbow", topic: tx("Light, shadows and rainbows", "Ánh sáng, bóng và cầu vồng"), order: 8, lesson: tx("Rainbows: light has many colours", "Cầu vồng: ánh sáng có nhiều màu"), path: "anh-sang-bong-va-cau-vong/08-cau-vong-anh-sang-co-nhieu-mau", images,
    block: scene("explore_white", tx("Inside one raindrop", "Bên trong một giọt mưa"), 0, 14, tx("Light through a raindrop", "Ánh sáng qua giọt mưa"), {
      layers: [IMG("bg", ...FULL), IMG("drop", ...O, 200, 200), IMG("ray_in", ...FULL, { opacity: 0 }), IMG("ray_split", ...FULL, { opacity: 0 }), IMG("ray_back", ...FULL, { opacity: 0 }), IMG("ray_out", ...FULL, { opacity: 0 }), IMG("bead_white", 60, inP[1], 26, 26), ...["violet", "yellow", "red"].map((k) => IMG(`bead_${k}`, ...inP, 26, 26, { opacity: 0 })), IMG("view", ...FULL, { opacity: 0 }),
        LBL("lab_sun", 18, 112, "Sunlight", "Ánh nắng"), LBL("lab_drop", 256, 250, "Raindrop", "Giọt mưa")],
      tracks: [TRK("bead_white", "x", [[0, 60], [0.4, 60], [3, inP[0]], [14, inP[0]]]), op("bead_white", [[0, 1], [2.95, 1], [3.2, 0], [14, 0]]), ...["red", "yellow", "violet"].flatMap(beadRide),
        op("ray_in", [[0, 0], [1, 0], [2.8, 1], [14, 1]]), op("ray_split", [[0, 0], [3.4, 0], [4.8, 1], [14, 1]]), op("ray_back", [[0, 0], [7.2, 0], [8.4, 1], [14, 1]]), op("ray_out", [[0, 0], [8.6, 0], [10.2, 1], [14, 1]]),
        op("view", [[0, 0], [11.2, 0], [13.4, 1], [14, 1]]), op("lab_sun", [[0, 1], [10.9, 1], [11.4, 0], [14, 0]]), op("lab_drop", [[0, 1], [10.9, 1], [11.4, 0], [14, 0]])],
      cues: [
        cue("shine", 0, "White sunlight shines at one raindrop.", "Ánh nắng trắng chiếu tới một giọt mưa.", "The Sun on the left. One giant raindrop, drawn very big.", "Mặt Trời ở bên trái. Một giọt mưa vẽ thật to."),
        cue("split", 5, "It goes in and splits into colours.", "Ánh sáng đi vào, tách ra thành nhiều màu.", "Inside the drop, the white light has opened into six colours.", "Trong giọt nước, ánh sáng trắng tách thành sáu màu.", 4),
        cue("bounce", 8.4, "The colours bounce off the back of the drop.", "Các màu hắt lại ở mặt sau của giọt nước.", "The colours turn back at the far side of the drop.", "Các màu quay lại ở phía xa của giọt nước.", 3),
        cue("fan", 10.8, "They come out, spread like a fan.", "Rồi chúng đi ra, xoè như chiếc quạt.", "Six colours fan out below the drop, red at the bottom.", "Sáu màu xoè ra phía dưới giọt nước, màu đỏ ở dưới cùng.", 2.5),
        cue("bow", 14, "Many, many drops do this. We see a rainbow!", "Rất nhiều giọt cùng làm vậy. Ta thấy cầu vồng!", "A child looks at a rainbow over the hills, red on the outside.", "Một bạn nhỏ ngắm cầu vồng trên đồi, màu đỏ ở ngoài cùng.", 3),
      ],
      predict: guess(tx("Where do a rainbow's colours come from?", "Màu của cầu vồng từ đâu ra?"),
        [opt("rain", "The rain is coloured", "Nước mưa có màu", "Drops in many colours", "Giọt mưa nhiều màu"), opt("light", "From the sunlight", "Từ ánh nắng", "Colours spreading from the Sun", "Các màu toả ra từ Mặt Trời", true), opt("cloud", "The clouds are coloured", "Mây có màu", "A coloured cloud", "Đám mây nhiều màu")],
        tx("Yes! The colours hide in sunlight. Raindrops split them apart.", "Đúng rồi! Các màu ẩn trong ánh nắng. Giọt mưa tách chúng ra."),
        tx(`${NO[0]} Rain and clouds are not coloured. The colours hide in sunlight.`, `${NO[1]} Mưa và mây không có sẵn màu. Các màu ẩn trong ánh nắng đấy.`)),
    }),
  };
}

// ========================================================================== 11. RUNG NHANH, RUNG CHẬM (am-thanh-quanh-ta/05)
// Không đơn vị héc, không nhạc cụ. Cây dài 4 nhịp, cây ngắn 16 nhịp trong cùng 4 giây (chiếu chậm; thật thì nhanh hơn nhiều).
function rulers() {
  const TOP = [6, 8, 348, 138], BOT = [6, 154, 348, 138], wood = T.nau_dat, y1 = 62, y2 = 208, px = 112;
  const desk = (y) => g(R(-6, y + 5, 118, 16, wood) + R(20, y + 20, 14, 90, C.rockDark)), book = (y) => g(R(28, y - 14, 74, 10, T.do_son, 1.5) + R(34, y - 24, 62, 10, T.gi_dong, 1.5));
  const rulerS = (L) => { let s = ""; for (let x = 8; x < L - 3; x += 8) s += R(x, -4.4, 1.6, x % 24 === 0 ? 5 : 3, T.nau_dat); return g(P(`M-70 -4.6 L${L} -4.6 L${L} 4.6 L-70 4.6 Z`, T.vang_hoe_light)) + g(s, "paperCut"); };
  const wig = (n) => { const pts = []; for (let i = 0; i <= n * 4; i++) pts.push([-44 + (88 * i) / (n * 4), [0, -9, 0, 9][i % 4]]); return g(ribbon(pts, 3.6, 3.6, T.giay)); };
  const frog = () => g(P("M-34 26 C-40 0 -22 -14 0 -16 C22 -14 40 0 34 26 Z", C.landDark)) + g(P("M-44 28 C-48 14 -34 8 -24 16 L-18 28 Z M44 28 C48 14 34 8 24 16 L18 28 Z", mix(C.landDark, T.than_tre, 0.18))) + g(El(-15, -16, 9, 9, C.landDark) + El(15, -16, 9, 9, C.landDark)) + g(Ci(-15, -17, 5.4, T.vang_hoe_light) + Ci(15, -17, 5.4, T.vang_hoe_light) + El(-15, -17, 3.6, 2.2, T.than_tre) + El(15, -17, 3.6, 2.2, T.than_tre) + ribbon([[-20, -1], [0, 4], [20, -1]], 2, 2, mix(C.landDark, T.than_tre, 0.5)), "paperCut");
  const bird = () => g(ribbon([[-3, 20], [-4, 34]], 2, 2, T.nau_dat) + ribbon([[5, 20], [5, 34]], 2, 2, T.nau_dat), "paperCut") + g(P("M22 4 L46 14 L24 16 Z", mix(T.cham, T.than_tre, 0.2))) + g(P("M-18 -14 C-20 6 -10 24 8 22 C24 20 28 6 18 -2 C8 -8 8 -22 -6 -26 C-14 -28 -18 -22 -18 -14 Z", mix(T.cham, T.giay, 0.22))) + g(P("M4 0 C14 -2 24 4 28 14 C16 18 4 12 4 0 Z", T.cham), "paperCut") + g(P("M-17 -20 L-29 -21 L-18 -15 Z M-18 -14 L-26 -9 L-17 -10 Z", T.vang_hoe), "paperCut") + g(Ci(-10, -18, 2.4, T.than_tre), "paperCut");
  const bgT = mix(T.gi_dong, T.giay, 0.6), bgB = mix(T.vang_hoe_light, T.giay, 0.25);
  const images = {
    bg: full(g(R(...TOP, bgT, 6) + R(...BOT, bgB, 6), "paperD") + clipTo(TOP, desk(y1) + g(P("M230 146 Q290 118 372 128 L372 160 L230 160 Z", mix(C.sea, T.giay, 0.2)), "paperCut")) + clipTo(BOT, desk(y2) + g(ribbon([[250, 279], [300, 274], [372, 276]], 6, 8, wood)))),
    books: full(clipTo(TOP, book(y1)) + clipTo(BOT, book(y2))),
    ruler_long: spr(290, 290, rulerS(136)), ruler_short: spr(160, 160, rulerS(56)),
    wig_low: spr(110, 40, wig(2)), wig_high: spr(110, 40, wig(8).replaceAll(T.giay, T.do_son)),
    frog: spr(110, 80, frog()), frog_throat: spr(60, 40, g(P(blob([[-23, -6], [0, -11], [23, -6], [18, 7], [0, 12], [-18, 7]]), mix(C.land, T.giay, 0.55)))),
    bird: spr(110, 80, bird()), bird_throat: spr(30, 30, g(El(0, 0, 7.4, 8.4, mix(T.do_son, T.vang_hoe, 0.45)))),
    guess_long: card(bgT, g(R(-60, 4, 44, 14, wood)) + move(-14, 0, g(P("M-40 -4 L56 -4 L56 4 L-40 4 Z", T.vang_hoe_light)) + g(R(10, -4, 1.6, 4, T.nau_dat) + R(22, -4, 1.6, 4, T.nau_dat) + R(34, -4, 1.6, 4, T.nau_dat) + R(46, -4, 1.6, 4, T.nau_dat), "paperCut"))),
    guess_short: card(bgB, g(R(-60, 4, 60, 14, wood)) + move(2, 0, g(P("M-50 -4 L24 -4 L24 4 L-50 4 Z", T.vang_hoe_light)) + g(R(6, -4, 1.6, 4, T.nau_dat) + R(16, -4, 1.6, 4, T.nau_dat), "paperCut"))),
    guess_same: card(mix(bgT, bgB, 0.5), g(R(-60, -14, 40, 10, wood) + R(-60, 22, 40, 10, wood)) + g(R(-56, -22, 96, 8, T.vang_hoe_light) + R(-56, 14, 58, 8, T.vang_hoe_light))),
  };
  const dec = (m) => (u) => m * (1 - u) ** 0.8;
  const pulse = (k, t0, t1, n, hi) => TRK(k, "scale", [[0, 0.7], [t0, 0.7], ...Array.from({ length: n * 2 - 1 }, (_, i) => [t0 + ((t1 - t0) * (i + 1)) / (n * 2), i % 2 ? 0.74 : hi]), [t1, 0.7], ...(t1 < 16 ? [[16, 0.7]] : [])]);
  return {
    id: "rulers", topic: tx("Sounds in nature", "Âm thanh quanh ta"), order: 5, lesson: tx("High and low sounds", "Âm cao và âm thấp: tiếng chim, tiếng ếch"), path: "am-thanh-quanh-ta/05-am-cao-va-am-thap", images,
    block: scene("explore_loud", tx("Slow shake, fast shake", "Rung chậm, rung nhanh"), 0, 16, tx("Low sound, then high sound", "Tiếng trầm, rồi tiếng cao"), {
      layers: [IMG("bg", ...FULL), IMG("ruler_long", px, y1, 290, 290), IMG("ruler_short", px, y2, 160, 160), IMG("books", ...FULL), IMG("wig_low", 176, 116, 110, 40, { opacity: 0 }), IMG("wig_high", 176, 258, 110, 40, { opacity: 0 }), IMG("frog", 300, 108, 110, 80), IMG("frog_throat", 300, 122, 60, 40, { scale: 0.7 }), IMG("bird", 300, 240, 110, 80), IMG("bird_throat", 288, 236, 30, 30, { scale: 0.7 }),
        LBL("lab_low", 270, 34, "Low sound", "Tiếng trầm", { tone: "dark", opacity: 0 }), LBL("lab_high", 270, 178, "High sound", "Tiếng cao", { tone: "dark", opacity: 0 })],
      tracks: [wobble("ruler_long", "rotation", 0, 0.4, 4, 4, dec(9), [[0, 0]], [[16, 0]]), wobble("ruler_short", "rotation", 0, 4.4, 8, 16, dec(11), [[0, 0]], [[16, 0]]),
        op("wig_low", [[0, 0], [1.2, 0], [3.4, 1], [16, 1]]), op("wig_high", [[0, 0], [5.2, 0], [7.4, 1], [16, 1]]), op("lab_low", [[0, 0], [2.4, 0], [3.6, 1], [16, 1]]), op("lab_high", [[0, 0], [6.4, 0], [7.6, 1], [16, 1]]),
        pulse("frog_throat", 8.4, 12, 4, 1.12), pulse("bird_throat", 12.4, 16, 16, 1.1)],
      cues: [
        cue("two", 0, "Two rulers on a desk. One sticks out more.", "Hai cây thước trên bàn. Một cây thò ra dài hơn.", "A long ruler above, a short one below. A bullfrog and a small bird sit beside them.", "Cây thước dài ở trên, cây ngắn ở dưới. Bên cạnh có một con ễnh ương và một chú chim nhỏ."),
        cue("long", 4, "Flick the long one. It shakes slowly: a low sound.", "Búng cây dài. Nó rung chậm, nghe tiếng trầm.", "The long ruler swings up and down slowly. A wide wavy line shows it.", "Cây thước dài lắc lên xuống chậm. Một đường lượn thưa cho thấy điều đó.", 4),
        cue("short", 8, "Flick the short one. It shakes fast: a high sound.", "Búng cây ngắn. Nó rung nhanh, nghe tiếng cao.", "The short ruler shakes fast. A tight wavy line shows it.", "Cây thước ngắn rung nhanh. Một đường lượn dày cho thấy điều đó.", 4),
        cue("frog", 12, "A bullfrog's throat shakes slowly. It croaks low.", "Cổ họng ễnh ương rung chậm, nên nó kêu trầm.", "The bullfrog's throat moves in and out slowly.", "Cổ họng ễnh ương phập phồng chậm.", 4),
        cue("bird", 16, "A small bird's throat shakes fast. It sings high.", "Cổ họng chim nhỏ rung nhanh, nên nó hót cao.", "The bird's throat moves very fast.", "Cổ họng chú chim rung rất nhanh.", 4),
      ],
      predict: guess(tx("You flick both rulers. Which one sounds higher?", "Em búng cả hai cây thước. Cây nào nghe cao hơn?"),
        [opt("long", "The long one", "Cây dài", "A long ruler on a desk", "Cây thước dài trên bàn"), opt("short", "The short one", "Cây ngắn", "A short ruler on a desk", "Cây thước ngắn trên bàn", true), opt("same", "Both the same", "Hai cây như nhau", "Two rulers", "Hai cây thước")],
        tx("Yes! The short end shakes faster, so it sounds higher.", "Đúng rồi! Đầu ngắn rung nhanh hơn, nên nghe cao hơn."),
        tx(`${NO[0]} The long end shakes slowly. The short end shakes fast, so it sounds higher.`, `${NO[1]} Đầu dài rung chậm. Đầu ngắn rung nhanh nên nghe cao hơn.`)),
    }),
  };
}

// ========================================================================== 12. THỎ VÀ LINH MIÊU (bao-ve-thien-nhien/02)
// Không cảnh săn, không con vật bị bắt. Chỉ số con thay đổi; cột bên phải theo đúng số con trên bãi cỏ.
function hareLynx() {
  const M = [6, 8, 206, 284], B = [220, 8, 134, 284], fur = mix(T.nau_dat, T.giay_lom, 0.42), furD = mix(T.nau_dat, T.giay_lom, 0.15), lyx = mix(T.vang_hoe_deep, T.giay_lom, 0.45), lyD = mix(T.vang_hoe_deep, T.nau_dat, 0.5);
  const hareS = () => g(Ci(15, 3, 4.6, T.giay)) + g(P("M-10 10 C-12 -4 4 -10 13 -2 C18 4 16 11 12 12 L-8 12 Z", fur)) + g(P("M-15 -8 C-20 -24 -13 -26 -10 -9 Z M-9 -9 C-10 -26 -3 -25 -5 -7 Z", furD)) + g(El(-11, -3, 8, 7, fur)) + g(Ci(-13, -4.4, 1.5, T.than_tre) + Ci(-18.4, -1.6, 1.3, T.do_son_deep), "paperCut");
  const lynxS = () => g(P("M14 14 C26 14 26 4 22 0 L19 2 C21 6 20 9 12 10 Z", lyD)) + g(P("M-14 22 C-16 2 -6 -8 4 -6 C18 -2 20 12 18 22 Z", lyx)) + g(P("M-23 -16 L-24 -34 L-13 -25 Z M1 -16 L2 -34 L-9 -25 Z", lyD)) + g(P("M-24 -12 L-30 5 L-13 2 Z M2 -12 L8 5 L-9 2 Z", T.giay)) + g(P(blob([[-25, -13], [-20, -24], [-11, -27], [-2, -24], [3, -13], [1, -3], [-11, 3], [-23, -3]]), lyx)) + g(Ci(-17, -14, 2.2, T.than_tre) + Ci(-5, -14, 2.2, T.than_tre) + El(-11, -4.4, 7, 5, T.giay) + P("M-14 -8 L-8 -8 L-11 -4.6 Z", T.do_son_deep) + Ci(-2, 8, 2, lyD) + Ci(8, 4, 2, lyD) + Ci(9, 14, 2, lyD) + Ci(-6, 16, 1.8, lyD) + P("M-25.4 -31 L-24.6 -41 L-22.4 -31 Z M0.4 -31 L2.6 -41 L3.4 -31 Z", T.than_tre), "paperCut");
  const group = (list, body) => full(clipTo(M, list.map(([x, y, s, f]) => `<g transform="translate(${r2(x * 0.845)} ${y}) scale(${r2(f ? -s * 0.94 : s * 0.94)} ${r2(s * 0.94)})">${body()}</g>`).join("")));
  const barW = 26, bar = (f, h) => ({ w: 40, h: 170, body: g(R(-barW / 2, -70, barW, h, f, 4)) }) /* cột thấp nhất vẫn phải nằm trọn sau tấm bảng */;
  const images = {
    bg: full(g(R(...M, C.day, 6) + R(...B, mix(T.giay, T.giay_lom, 0.35), 6), "paperD") + clipTo(M, move(150, 44, cloudShape(62, 26, T.giay)) + g(P("M0 104 Q70 74 140 98 T260 90 L260 300 L0 300 Z", mix(C.land, T.giay, 0.3)), "paperCut") + g([[30, 104, 0.7], [54, 100, 0.9], [190, 98, 0.8]].map(([x, y, s]) => move(x, y, P("M0 -46 L15 -18 L7 -18 L19 0 L-19 0 L-7 -18 L-15 -18 Z", mix(C.landDark, T.than_tre, 0.18)), s)).join("")) + g(P(blob([[-12, 124], [70, 116], [160, 124], [270, 116], [270, 312], [-12, 312]]), C.ground)))),
    grass: full(clipTo(M, g([[24, 150], [58, 186], [96, 146], [138, 176], [176, 150], [222, 180], [34, 232], [82, 256], [130, 232], [178, 262], [226, 236], [52, 284], [152, 286], [208, 284]].map(([x, y]) => ribbon([[x - 6, y], [x - 9, y - 13]], 4, 1, C.landDark) + ribbon([[x, y], [x, y - 18]], 4, 1, C.landDark) + ribbon([[x + 6, y], [x + 10, y - 12]], 4, 1, C.landDark)).join("")))),
    hares_a: group([[64, 216, 1.05], [150, 252, 1.1, 1], [206, 200, 0.95]], hareS), hares_b: group([[106, 190, 0.95, 1], [38, 262, 1.1], [222, 262, 1.1, 1]], hareS), hares_c: group([[104, 268, 1.1], [168, 206, 0.95, 1], [28, 184, 0.9, 1]], hareS), hares_d: group([[134, 220, 1], [186, 274, 1.1], [72, 244, 1.05, 1]], hareS),
    lynx_a: group([[214, 138, 0.86]], lynxS), lynx_b: group([[44, 142, 0.86, 1]], lynxS), lynx_c: group([[100, 136, 0.8, 1], [156, 140, 0.84]], lynxS),
    bar_hare: bar(furD, 141), bar_lynx: bar(lyD, 132),
    board: full(clipTo(B, g(R(212, 184, 152, 130, T.gi_dong_deep)) + move(249, 208, `<g transform="scale(0.95)">${hareS()}</g>`) + move(321, 212, lynxS(), 0.66))),
    guess_more: card(C.ground, move(-20, -8, lynxS(), 0.8) + move(26, -8, lynxS(), 0.8) + move(6, 24, lynxS(), 0.8)),
    guess_less: card(C.ground, move(6, 6, lynxS(), 0.8)),
    guess_same: card(C.ground, move(-18, 4, lynxS(), 0.8) + move(26, 4, lynxS(), 0.8)),
  };
  // thỏ: 3, 6, 12, 12, 3 → 6; linh miêu: 1, 1, 1, 4, 1. Cột: đỉnh = 176 − 11 × số thỏ; 176 − 28 × số linh miêu.
  const hy = (n) => 184 - 11.5 * n + 70, ly = (n) => 184 - 32 * n + 70;
  const pop = (k, frames) => op(k, frames);
  return {
    id: "harelynx", topic: tx("Caring for nature", "Bảo vệ thiên nhiên"), order: 2, lesson: tx("Predators, prey and balance", "Săn mồi và cân bằng tự nhiên"), path: "bao-ve-thien-nhien/02-san-moi-va-can-bang-tu-nhien", images,
    block: scene("explore_hunt", tx("Up and down, year after year", "Lên rồi xuống, năm này qua năm khác"), 0, 15, tx("Year after year", "Năm này qua năm khác"), {
      layers: [IMG("bg", ...FULL), IMG("grass", ...FULL), IMG("lynx_a", ...FULL), IMG("lynx_b", ...FULL, { opacity: 0 }), IMG("lynx_c", ...FULL, { opacity: 0 }), IMG("hares_b", ...FULL, { opacity: 0 }), IMG("hares_a", ...FULL), IMG("hares_d", ...FULL, { opacity: 0 }), IMG("hares_c", ...FULL, { opacity: 0 }), IMG("bar_hare", 247, hy(3), 40, 170), IMG("bar_lynx", 317, ly(1), 40, 170), IMG("board", ...FULL),
        LBL("lab_hare", 242, 250, "Hares", "Thỏ", { anchor: "center" }), LBL("lab_lynx", 316, 250, "Lynx", "Linh miêu", { anchor: "center" })],
      tracks: [pop("hares_b", [[0, 0], [0.8, 0], [1.6, 1], [8.6, 1], [9.4, 0], [13, 0], [14, 1], [15, 1]]), pop("hares_c", [[0, 0], [1.6, 0], [2.4, 1], [7.6, 1], [8.4, 0], [15, 0]]), pop("hares_d", [[0, 0], [2.2, 0], [3, 1], [6.8, 1], [7.6, 0], [15, 0]]),
        pop("lynx_b", [[0, 0], [3.8, 0], [4.8, 1], [11, 1], [12, 0], [15, 0]]), pop("lynx_c", [[0, 0], [4.8, 0], [5.8, 1], [10, 1], [11, 0], [15, 0]]),
        TRK("bar_hare", "y", [[0, hy(3)], [0.8, hy(3)], [3, hy(12)], [6.8, hy(12)], [9.4, hy(3)], [13, hy(3)], [14, hy(6)], [15, hy(6)]]), TRK("bar_lynx", "y", [[0, ly(1)], [3.8, ly(1)], [5.8, ly(4)], [10, ly(4)], [12, ly(1)], [15, ly(1)]]),
        op("grass", [[0, 1], [2, 1], [6, 0.35], [9.4, 0.35], [12, 1], [15, 1]])],
      cues: [
        cue("start", 0, "Lots of grass, a few hares, and one lynx.", "Cỏ nhiều, thỏ ít, và một con linh miêu.", "Three hares and one lynx on a green meadow. Two bars count them.", "Ba con thỏ và một con linh miêu trên bãi cỏ. Hai cột bên cạnh đếm số con."),
        cue("hares", 3, "Hares have many babies. Now there are lots!", "Thỏ sinh nhiều con. Giờ thỏ đông lắm!", "Twelve hares. The hare bar is tall.", "Mười hai con thỏ. Cột thỏ cao hẳn lên.", 3.5),
        cue("lynx", 6.2, "Lots of food for lynx, so lynx grow in number.", "Linh miêu có nhiều mồi, nên đông lên.", "Four lynx. Both bars are tall.", "Bốn con linh miêu. Hai cột đều cao.", 3.5),
        cue("drop", 9.6, "Many lynx hunt, so soon there are few hares.", "Nhiều linh miêu cùng săn, nên thỏ ít dần đi.", "Only three hares are left. The hare bar is short.", "Chỉ còn ba con thỏ. Cột thỏ thấp xuống.", 3.5),
        cue("less", 12.4, "With little food, lynx grow few too.", "Thiếu mồi, linh miêu cũng ít đi.", "One lynx is left. Both bars are short.", "Còn một con linh miêu. Hai cột đều thấp.", 3),
        cue("again", 15, "Then the hares grow in number again.", "Rồi thỏ lại đông dần lên.", "Six hares. The hare bar is rising again.", "Sáu con thỏ. Cột thỏ lại cao lên.", 3),
      ],
      predict: guess(tx("Lynx eat hares. Hares become many. What happens to the lynx?", "Linh miêu ăn thịt thỏ. Khi thỏ đông lên, linh miêu sẽ ra sao?"),
        [opt("less", "Fewer lynx", "Linh miêu ít đi", "One lynx", "Một con linh miêu"), opt("more", "More lynx", "Linh miêu đông lên", "Three lynx", "Ba con linh miêu", true), opt("same", "Nothing changes", "Không có gì đổi", "Two lynx", "Hai con linh miêu")],
        tx("Yes! More hares means more food, so lynx grow in number.", "Đúng rồi! Nhiều thỏ thì nhiều mồi, nên linh miêu đông lên."),
        tx(`${NO[0]} The two are linked. More hares means more food, so there are more lynx.`, `${NO[1]} Hai loài gắn với nhau. Thỏ đông thì nhiều mồi, nên linh miêu cũng đông lên.`)),
    }),
  };
}

// ========================================================================== 13. BỤI CHE NẮNG (khung-long/05)
// Không lửa, không con vật chết, không tên hố. Cách nói giản lược theo ghi chú của bài. Khủng long mờ dần, không ngã.
function dust() {
  const L = [6, 8, 150, 284], Rt = [164, 8, 190, 284], E = [81, 158], r = 52, dustC = mix(T.giay_lom_deep, T.than_tre, 0.42), hitDeg = 215;
  const hit = at(E[0], E[1], r * 0.9, hitDeg);
  const dino = () => g(P("M-62 20 C-50 2 -34 -6 -16 -8 C-4 -10 10 -12 18 -24 C26 -40 30 -58 44 -64 C54 -68 64 -62 62 -55 C60 -49 50 -50 46 -44 C40 -32 40 -12 32 2 C28 10 24 14 24 34 L14 34 L12 14 L-6 14 L-8 34 L-18 34 L-20 12 C-32 10 -46 14 -62 20 Z", mix(T.gi_dong, C.land, 0.35))) + g(Ci(53, -60, 1.8, T.than_tre) + Ci(-14, 0, 3, mix(T.gi_dong, T.than_tre, 0.2)) + Ci(0, -3, 3.6, mix(T.gi_dong, T.than_tre, 0.2)) + Ci(14, -6, 3, mix(T.gi_dong, T.than_tre, 0.2)) + Ci(-26, 5, 2.4, mix(T.gi_dong, T.than_tre, 0.2)), "paperCut");
  const fern = (x, y, s, a, b) => move(x, y, g(ribbon([[0, 0], [1, -34]], 5, 4, b)) + g([-70, -40, -12, 18, 48, 74].map((d) => `<g transform="translate(1 -34) rotate(${d})">${P("M0 0 C-7 -12 -6 -24 0 -32 C6 -24 7 -12 0 0 Z", a)}</g>`).join("")), s);
  const droop = (x, y, s, a, b) => move(x, y, g(ribbon([[0, 0], [3, -18], [10, -28]], 5, 4, b)) + g([70, 98, 126, 152].map((d) => `<g transform="translate(10 -28) rotate(${d})">${P("M0 0 C-6 -10 -5 -20 0 -27 C5 -20 6 -10 0 0 Z", a)}</g>`).join("")), s);
  const plants = [[188, 246, 0.95], [212, 270, 1.05], [330, 250, 1.1], [300, 276, 0.9]], brown = mix(T.vang_hoe_deep, T.nau_dat, 0.45);
  const turtle = () => g(El(-20, 5, 7, 5, C.land) + P("M-10 8 L-14 16 L-6 16 L-4 9 Z M10 8 L8 16 L16 16 L14 8 Z", C.land)) + g(P("M-17 9 C-16 -12 16 -12 17 9 Z", T.nau_dat)) + g(P("M-9 6 L-6 -3 L0 -5 L6 -3 L9 6 Z", C.rockLight) + Ci(-22, 4, 1.2, T.than_tre), "paperCut");
  const frogS = () => g(P("M-12 10 C-14 -2 -6 -6 0 -6 C6 -6 14 -2 12 10 Z", C.landDark) + P("M-16 11 C-18 4 -11 2 -7 11 Z M16 11 C18 4 11 2 7 11 Z", C.landDark)) + g(Ci(-5, -7, 3.6, C.landDark) + Ci(5, -7, 3.6, C.landDark) + Ci(-5, -7.4, 1.5, T.than_tre) + Ci(5, -7.4, 1.5, T.than_tre), "paperCut");
  const puffs = () => { let s = ""; [[0, 1, 26], [24, 7, 20], [43, 13, 15]].forEach(([d, n, q], k) => { for (let i = 0; i < n; i++) { const [x, y] = at(0, 0, d, (360 / n) * i + k * 17); s = Ci(x, y, q + (i % 3) * 1.6, i % 3 === 1 ? mix(dustC, T.giay_lom, 0.26) : i % 3 ? mix(dustC, T.giay_lom, 0.12) : dustC) + s; } }); return g(s, "paperCut"); };
  const images = {
    bg: full(g(R(...L, C.space, 6) + R(...Rt, C.day, 6), "paperD") + stars([[24, 40, 5], [60, 26, 4], [134, 46, 5], [140, 232, 4], [22, 226, 4], [140, 96, 3.4]])),
    globe: spr(130, 130, earthTop(r)),
    rock: spr(40, 40, g(P(blob([[-13, 0], [-8, -11], [4, -12], [13, -4], [11, 9], [-1, 13], [-11, 9]]), mix(T.nau_dat, T.giay_lom_deep, 0.35))) + g(Ci(-3, -3, 3, T.nau_dat) + Ci(5, 4, 2.2, T.nau_dat), "paperCut")),
    dust_globe: spr(130, 130, puffs()),
    sun: spr(70, 70, sun(17, 12)),
    ground: full(clipTo(Rt, g(P("M160 176 Q220 146 280 172 T372 160 L372 300 L160 300 Z", mix(C.land, T.giay, 0.28)), "paperCut") + g(P(blob([[152, 222], [220, 214], [290, 224], [372, 216], [372, 312], [152, 312]]), mix(T.nau_dat, C.land, 0.4))))),
    dino: spr(150, 130, dino()),
    plants_green: full(clipTo(Rt, plants.map(([x, y, s]) => fern(x, y, s, C.landDark, C.land)).join(""))), plants_brown: full(clipTo(Rt, plants.map(([x, y, s]) => droop(x, y, s, brown, mix(brown, T.than_tre, 0.25))).join(""))),
    sky_dust: full(clipTo(Rt, R(...Rt, mix(dustC, T.than_tre, 0.5)) + [[118, 0.36, 3], [82, 0.24, 11], [46, 0.12, 7]].map(([y, d, k]) => g(P(blob([[140, -20], [380, -20], [380, y], [346, y + 16], [318, y + 2 + k], [286, y + 20], [256, y + k], [226, y + 18], [198, y + 2], [172, y + 17], [140, y]]), mix(dustC, T.than_tre, d)))).join(""))),
    gloom: full(clipTo(Rt, P(blob([[152, 168], [220, 152], [290, 166], [372, 158], [372, 312], [152, 312]]), C.night))),
    survivors: full(clipTo(Rt, move(212, 268, turtle(), 1.25) + move(276, 272, frogS(), 1.15) + [[246, 250], [312, 262], [186, 246], [334, 240]].map(([x, y]) => move(x, y, g(ribbon([[0, 0], [0, -10]], 2.4, 2, C.land)) + leafShape(0, -9, -9, -18, 0.3, C.landDark, null) + leafShape(0, -9, 9, -18, 0.3, C.landDark, null))).join(""))),
    guess_dust: card(mix(dustC, T.than_tre, 0.35), g(Ci(4, -8, 17, mix(T.vang_hoe, dustC, 0.45))) + g(El(-20, -20, 28, 13, dustC) + El(22, -2, 30, 14, dustC) + El(-12, 16, 34, 14, dustC) + El(28, 28, 26, 12, dustC), "paperD")),
    guess_rocks: card(C.sky, [[-24, -20, 0.9], [14, -28, 0.7], [28, 4, 1], [-8, 8, 0.8], [-28, 26, 0.6], [14, 30, 0.8]].map(([x, y, s]) => move(x, y, g(P(blob([[-13, 0], [-8, -11], [4, -12], [13, -4], [11, 9], [-1, 13], [-11, 9]]), mix(T.nau_dat, T.giay_lom_deep, 0.35))), s)).join("")),
    guess_sea: card(C.day, g(P(blob([[-60, 4], [0, 0], [60, 4], [60, 60], [-60, 60]]), T.giay_lom_deep)) + g(ribbon([[-40, 14], [-18, 22], [4, 14], [24, 24], [42, 18]], 2.6, 2.6, T.nau_dat) + ribbon([[-18, 22], [-24, 42]], 2.4, 2, T.nau_dat) + ribbon([[24, 24], [16, 44]], 2.4, 2, T.nau_dat), "paperCut")),
  };
  const from = [30, 72];
  return {
    id: "dust", topic: tx("Dinosaurs", "Khủng long"), order: 5, lesson: tx("Why dinosaurs died out", "Vì sao khủng long biến mất?"), path: "khung-long/05-vi-sao-khung-long-bien-mat", images,
    block: scene("explore_rock", tx("One rock, dust everywhere", "Một khối đá, bụi khắp nơi"), 0, 16, tx("Long, long ago", "Ngày xưa, xưa lắm"), {
      layers: [IMG("bg", ...FULL), IMG("globe", ...E, 130, 130, { rotation: 0 }), IMG("rock", ...from, 40, 40), IMG("dust_globe", ...hit, 130, 130, { opacity: 0, scale: 0.05 }), IMG("sun", 312, 56, 70, 70), IMG("sky_dust", ...FULL, { opacity: 0 }), IMG("ground", ...FULL), IMG("dino", 258, 204, 150, 130), IMG("plants_brown", ...FULL, { opacity: 0 }), IMG("plants_green", ...FULL), IMG("gloom", ...FULL, { opacity: 0 }), IMG("survivors", ...FULL, { opacity: 0 }),
        LBL("lab_space", 20, 262, "From space", "Nhìn từ vũ trụ"), LBL("lab_ground", 176, 34, "On the ground", "Trên mặt đất", { tone: "dark" })],
      tracks: [TRK("rock", "x", [[0, from[0]], [2.4, hit[0]], [16, hit[0]]]), TRK("rock", "y", [[0, from[1]], [2.4, hit[1]], [16, hit[1]]]), TRK("rock", "scale", [[0, 1], [2.4, 0.6], [16, 0.6]]), op("rock", [[0, 1], [2.4, 1], [2.6, 0], [16, 0]]),
        op("dust_globe", [[0, 0], [2.4, 0], [2.7, 0.95], [12.8, 0.95], [15.4, 0], [16, 0]]), TRK("dust_globe", "scale", [[0, 0.05], [2.4, 0.05], [3.2, 0.3], [6.4, 1.02, "linear"], [16, 1.02]]), TRK("dust_globe", "x", [[0, hit[0]], [3, hit[0]], [6.4, E[0]], [16, E[0]]]), TRK("dust_globe", "y", [[0, hit[1]], [3, hit[1]], [6.4, E[1]], [16, E[1]]]),
        op("sky_dust", [[0, 0], [4.2, 0], [6.6, 0.96], [12.8, 0.96], [15.4, 0], [16, 0]]), op("gloom", [[0, 0], [4.6, 0], [6.6, 0.42], [12.8, 0.42], [15.4, 0], [16, 0]]), op("lab_ground", [[0, 1], [4.2, 1], [5, 0], [14.8, 0], [15.6, 1], [16, 1]]),
        op("plants_green", [[0, 1], [6.8, 1], [9, 0], [16, 0]]), op("plants_brown", [[0, 0], [6.8, 0], [8.6, 1], [12.8, 1], [14.6, 0], [16, 0]]), op("dino", [[0, 1], [9.8, 1], [12.2, 0], [16, 0]]), op("survivors", [[0, 0], [13, 0], [15.2, 1], [16, 1]])],
      cues: [
        cue("rock", 0, "A giant rock from space comes toward Earth.", "Một khối đá khổng lồ từ vũ trụ bay tới Trái Đất.", "Left: Earth and a rock in space. Right: a long-necked dinosaur among green plants.", "Bên trái: Trái Đất và khối đá trong vũ trụ. Bên phải: khủng long cổ dài giữa cây xanh."),
        cue("hit", 3, "It hits one place. Dust flies up high.", "Nó đâm xuống một nơi. Bụi bay lên rất cao.", "A small brown cloud of dust on one side of Earth.", "Một đám bụi nâu nhỏ ở một phía Trái Đất.", 3),
        cue("spread", 6.6, "The dust spreads all around Earth and hides the Sun.", "Bụi lan khắp Trái Đất, che mất Mặt Trời.", "Dust covers all of Earth. On the ground, the sky is dark.", "Bụi phủ kín Trái Đất. Trên mặt đất, trời tối sầm.", 4),
        cue("plants", 9.4, "It is dark and cold. Many plants die.", "Trời tối và lạnh. Nhiều cây cối chết.", "The plants are brown and drooping.", "Cây cối úa nâu, rũ xuống.", 3),
        cue("food", 12.4, "With little food, the dinosaurs die out.", "Thiếu thức ăn, khủng long dần tuyệt chủng.", "The dinosaur has faded away.", "Hình khủng long đã mờ đi hẳn.", 3),
        cue("after", 16, "The dust settles. Turtles and frogs live on.", "Bụi lắng xuống. Rùa và ếch vẫn sống sót.", "The sky is clear. A turtle, a frog and new sprouts.", "Trời trong lại. Có rùa, ếch và mầm cây mới.", 3.5),
      ],
      predict: guess(tx("The rock hit one place. Why did all of Earth change?", "Khối đá đâm xuống một nơi. Vì sao cả Trái Đất thay đổi?"),
        [opt("rocks", "Rocks fell everywhere", "Đá rơi khắp nơi", "Many falling rocks", "Nhiều khối đá rơi"), opt("dust", "Dust hid the Sun", "Bụi che Mặt Trời", "Dust in front of the Sun", "Bụi che trước Mặt Trời", true), opt("sea", "The sea dried up", "Biển cạn khô", "Cracked dry ground", "Mặt đất khô nứt")],
        tx("Yes! Dust spread around Earth and blocked the sunlight.", "Đúng rồi! Bụi lan khắp Trái Đất và che mất ánh nắng."),
        tx(`${NO[0]} One giant rock hit. The sea did not dry up. Dust hid the Sun.`, `${NO[1]} Chỉ một khối đá đâm xuống, biển cũng không cạn. Bụi đã che Mặt Trời.`)),
    }),
  };
}

// alts: lời mô tả từng lớp hình; notes: ghi chú biên tập chép vào bài. to-content.mjs đọc hai mục này.
const DUYET = "SK-217 (Duy duyệt bản HTML 24/12, nháp AI): cảnh đứng ";
const META = {
  stem: { alts: { bg: ["Soil under a pale sky", "Lớp đất dưới bầu trời nhạt"], plant: ["A plant with its stem cut open to show tubes", "Cây có thân cắt đôi, thấy các ống bên trong"], drop_one: ["One drop of water", "Một giọt nước"], drop_small: ["A small drop of water", "Một giọt nước nhỏ"] },
    notes: [DUYET + "**sau ô Từ rễ, trước ô Lên theo thân**: bé đoán nước lên lá bằng đường nào, xem, rồi mới đọc.", "Giữ luật \"Không dạy\": không nói nước rời lá, lá dùng nước làm gì, vì sao nước lên được. Ống vẽ to hơn thật rất nhiều."] },
  pollination: { alts: { bg: ["Two green stems in a field", "Hai thân cây xanh trên cánh đồng"], flower_a: ["A red flower with yellow pollen", "Bông hoa đỏ có phấn vàng"], b_back: ["The back petal of flower two", "Cánh hoa phía sau của bông thứ hai"], b_heart: ["The green middle of flower two", "Phần giữa màu xanh của bông thứ hai"], b_left: ["The left petal of flower two", "Cánh hoa bên trái của bông thứ hai"], b_right: ["The right petal of flower two", "Cánh hoa bên phải của bông thứ hai"], fruit: ["The middle grown big, with seeds inside", "Phần giữa đã lớn, bên trong có hạt"], wing: ["The bee's wings", "Đôi cánh của ong"], bee: ["A bee", "Một chú ong"], bee_pollen: ["Pollen on the bee", "Phấn hoa trên mình ong"], b_pollen: ["Pollen on the middle of flower two", "Phấn hoa trên phần giữa của bông thứ hai"] },
    notes: [DUYET + "**sau ô Phấn hoa**: bé đoán phấn sang bông khác bằng cách nào, xem ong chở phấn, rồi mới đọc ô Gió.", "Không dùng tên nhị, nhuỵ, bầu. Ong chỉ là một ví dụ; gió nằm ở ô sau."] },
  breath: { alts: { bg: ["A plain pale wall", "Bức tường màu nhạt"], body: ["A child seen from the side", "Một bạn nhỏ nhìn nghiêng"], two_lungs: ["Two pink lungs", "Hai lá phổi màu hồng"], tube: ["The tube from the nose to the lungs", "Cái ống từ mũi xuống phổi"], puff: ["Blue dots for air", "Chấm xanh thay cho không khí"], lung_air: ["Blue dots inside the lungs", "Chấm xanh ở trong phổi"] },
    notes: [DUYET + "**sau ô Mũi**: bé đoán không khí đi đâu sau mũi, xem một hơi thở, rồi mới đọc tiếp.", "Không khí vô hình: chấm xanh chỉ là cách vẽ, lời nói rõ. Không dùng \"cơ\", \"xương sườn\"."] },
  nerves: { alts: { bg: ["A plain pale wall", "Bức tường màu nhạt"], body: ["The shape of a child with one arm out", "Hình bóng một bạn nhỏ đưa một tay ra"], nerves: ["Yellow nerves through the body", "Dây thần kinh màu vàng trong cơ thể"], brain_shape: ["The brain", "Bộ não"], glow: ["A glow around the brain", "Quầng sáng quanh não"], arm: ["The other arm", "Cánh tay bên kia"], mosquito: ["A mosquito", "Một con muỗi"], msg_in: ["A yellow message going to the brain", "Tin màu vàng chạy lên não"], msg_out: ["A red message going to the hand", "Tin màu đỏ chạy tới bàn tay"] },
    notes: [DUYET + "**sau ô Dây thần kinh**: bé đoán làm sao não biết có muỗi, xem tin chạy lên não rồi về tay, rồi mới đọc tiếp.", "Không nói muỗi truyền bệnh, không nói não quyết định mọi cử động. Hình người là hình bóng; mốc cuối nói rõ đây là chiếu chậm."] },
  tide: { alts: { sky: ["A night sky with stars", "Bầu trời đêm có sao"], sky_day: ["A blue day sky", "Bầu trời ban ngày màu xanh"], moon: ["The Moon", "Mặt Trăng"], boat: ["A small boat", "Một chiếc thuyền nhỏ"], sea: ["The sea", "Biển"], beach: ["A sandy beach", "Bãi cát"], line_high: ["A red line at the highest water", "Vạch đỏ ở chỗ nước lên cao nhất"] },
    notes: [DUYET + "**sau ô Thuỷ triều**: bé đoán cái gì làm nước dâng, rồi xem nước lên và rút trên cùng một bãi.", "Theo quyết định 3 của bài: chỉ \"Mặt Trăng kéo nước biển\"; không số lần mỗi ngày, không Mặt Trời, không nói trăng ở đâu thì nước lên."] },
  quake: { alts: { bg: ["A blue sky", "Bầu trời xanh"], left: ["The plate on the left", "Mảng bên trái"], right: ["The plate on the right", "Mảng bên phải"], deep: ["Dark rock deep below", "Lớp đá sẫm ở dưới sâu"], rings: ["Rings spreading from the slip", "Vòng tròn lan ra từ chỗ trượt"], house: ["A house with a red roof", "Ngôi nhà mái đỏ"], tree: ["A tree", "Một cái cây"], tree_b: ["A smaller tree", "Một cái cây nhỏ hơn"], dust: ["A little dust", "Một chút bụi"] },
    notes: [DUYET + "**sau ô Các mảng**: bé đoán cái gì làm đất rung, xem hai mảng kẹt rồi trượt, rồi mới đọc.", "Không nhà đổ, không người bị nạn, không sóng thần. Độ trượt và độ rung vẽ lớn hơn thật so với ngôi nhà."] },
  fossil: { alts: { bg: ["Sky and hills", "Bầu trời và đồi"], water: ["Deep sea water", "Nước biển sâu"], mud_c: ["The top layer of mud", "Lớp bùn trên cùng"], mud_b: ["The middle layer of mud", "Lớp bùn ở giữa"], mud_a: ["The first layer of mud", "Lớp bùn đầu tiên"], floor: ["The sea floor", "Đáy biển"], rock_top: ["The upper rock", "Lớp đá phía trên"], rock_low: ["The rock around the shell", "Lớp đá quanh vỏ ốc"], shell: ["A round shell", "Một vỏ ốc tròn"], shell_stone: ["The shell turned to grey rock", "Vỏ ốc đã hoá thành đá xám"], brush: ["A small brush", "Cây cọ nhỏ"] },
    notes: [DUYET + "**sau ô Không chỉ khủng long**: bé đoán vỏ ốc cần gì trước tiên để thành hoá thạch, xem, rồi mới đọc.", "Không nói chất khoáng, không số năm. Cảnh chỉ cho thấy một cách trong ba cách của bài: hoá thành đá."] },
  puddle: { alts: { bg: ["A chalk line on a stone path", "Vạch phấn trên lối đi lát đá"], sun: ["The Sun", "Mặt Trời"], cloud: ["A white cloud", "Đám mây trắng"], puddle_water: ["A puddle of water", "Một vũng nước"], vapour: ["Pale dots for water vapour", "Chấm mờ thay cho hơi nước"], vapour_b: ["Pale dots for water vapour", "Chấm mờ thay cho hơi nước"], air: ["Tiny dots in the air", "Chấm li ti trong không khí"], wind: ["Curls of wind", "Những làn gió"], reed: ["Grass bending in the wind", "Khóm cỏ nghiêng theo gió"] },
    notes: [DUYET + "**sau ô Muối còn lại**: bé đoán nước trong vũng đi đâu, rồi xem vũng nước nhỏ dần trong vạch phấn.", "Hơi nước không nhìn thấy được: chấm mờ chỉ là cách vẽ, lời nói rõ. Không vòng tuần hoàn, không nước sôi, không ngưng tụ. Nền lát đá để không lẫn với nước thấm xuống đất."] },
  waterfall: { alts: { back: ["Hills, with falling water behind the rock", "Đồi, có dòng nước đổ phía sau đá"], slab_a: ["The upper soft rock", "Lớp đá mềm phía trên"], slab_b: ["The lower soft rock", "Lớp đá mềm phía dưới"], base: ["Rock at the bottom", "Lớp đá dưới cùng"], cap: ["Dark hard rock on top of soft rock", "Đá cứng sẫm màu nằm trên đá mềm"], river_top: ["The river on the hard rock", "Dòng sông trên đá cứng"], river_low: ["The river on the soft rock", "Dòng sông trên đá mềm"], foam: ["White foam", "Bọt nước trắng"], grains: ["Grains of sand in the water", "Hạt cát trong nước"] },
    notes: [DUYET + "**sau ô Thác nước**: bé đoán đá nào mòn nhanh hơn, rồi xem bậc đá cao dần.", "Bài cấm dạy ý thác lùi về phía nguồn: chỗ nước đổ đứng yên, chỉ có bậc cao dần."] },
  rainbow: { alts: { bg: ["The Sun and a dark rainy sky", "Mặt Trời và bầu trời mưa sẫm màu"], drop: ["One big raindrop", "Một giọt mưa phóng to"], ray_in: ["White sunlight going in", "Tia nắng trắng đi vào"], ray_split: ["Colours spreading inside the drop", "Các màu tách ra trong giọt nước"], ray_back: ["Colours bouncing back", "Các màu hắt trở lại"], ray_out: ["Colours coming out like a fan", "Các màu đi ra, xoè như chiếc quạt"], bead_white: ["A white bead for sunlight", "Hạt trắng thay cho ánh nắng"], bead_red: ["A red bead for red light", "Hạt đỏ thay cho ánh sáng đỏ"], bead_yellow: ["A yellow bead for yellow light", "Hạt vàng thay cho ánh sáng vàng"], bead_violet: ["A violet bead for violet light", "Hạt tím thay cho ánh sáng tím"], view: ["A child looking at a rainbow in the rain", "Một bạn nhỏ ngắm cầu vồng trong mưa"] },
    notes: [DUYET + "**sau ô Màu ẩn trong nắng**: bé đoán màu cầu vồng từ đâu ra, rồi theo ánh nắng đi qua một giọt mưa.", "Không dùng \"khúc xạ\", \"quang phổ\". Đường đi tính theo định luật thật; độ lệch giữa các màu vẽ rộng hơn thật để mắt thấy được.", "[CẦN KIỂM] Trong một giọt, đỏ ra dốc nhất nên nằm dưới cùng của quạt màu; trên cầu vồng đỏ ở ngoài cùng."] },
  rulers: { alts: { bg: ["Two wooden desks", "Hai mặt bàn gỗ"], books: ["Books holding the rulers down", "Sách đè giữ hai cây thước"], ruler_long: ["A ruler sticking out a lot", "Cây thước thò ra dài"], ruler_short: ["A ruler sticking out a little", "Cây thước thò ra ngắn"], wig_low: ["A wavy line with wide waves", "Đường lượn sóng thưa"], wig_high: ["A wavy line with close waves", "Đường lượn sóng dày"], frog: ["A bullfrog", "Một con ễnh ương"], frog_throat: ["The bullfrog's throat", "Cổ họng ễnh ương"], bird: ["A small bird singing", "Chú chim nhỏ đang hót"], bird_throat: ["The bird's throat", "Cổ họng chú chim"] },
    notes: [DUYET + "**sau ô Cao không phải là to**: bé đoán cây thước nào kêu cao, rồi xem hai cây rung.", "Không đơn vị héc, không nhạc cụ. Số nhịp trong hình là quy ước (chiếu chậm), lời không nói con số."] },
  harelynx: { alts: { bg: ["A green meadow with trees", "Bãi cỏ xanh có cây"], grass: ["Tufts of grass", "Những khóm cỏ"], hares_a: ["Three hares", "Ba con thỏ"], hares_b: ["Three more hares", "Thêm ba con thỏ"], hares_c: ["Three more hares", "Thêm ba con thỏ"], hares_d: ["Three more hares", "Thêm ba con thỏ"], lynx_a: ["One lynx", "Một con linh miêu"], lynx_b: ["One more lynx", "Thêm một con linh miêu"], lynx_c: ["Two more lynx", "Thêm hai con linh miêu"], bar_hare: ["A bar for the number of hares", "Cột cho biết số thỏ"], bar_lynx: ["A bar for the number of lynx", "Cột cho biết số linh miêu"], board: ["A board with a hare and a lynx", "Tấm bảng có hình thỏ và linh miêu"] },
    notes: [DUYET + "**sau ô Con săn mồi và con mồi**: bé đoán khi thỏ đông thì linh miêu ra sao, rồi xem hai số nối nhau lên xuống.", "Không cảnh săn, không con vật bị bắt. Số con chỉ để minh hoạ; cột bên phải theo đúng số con trên bãi cỏ."] },
  dust: { alts: { bg: ["Space, and a side panel of sky", "Vũ trụ, và một tờ bầu trời bên cạnh"], globe: ["Earth from space", "Trái Đất nhìn từ vũ trụ"], rock: ["A giant rock from space", "Khối đá khổng lồ từ vũ trụ"], dust_globe: ["Dust around Earth", "Bụi phủ quanh Trái Đất"], sun: ["The Sun", "Mặt Trời"], ground: ["Green ground", "Mặt đất xanh"], dino: ["A long-necked dinosaur", "Khủng long cổ dài"], plants_green: ["Green plants", "Cây cối xanh tốt"], plants_brown: ["Brown, drooping plants", "Cây cối héo nâu"], sky_dust: ["Dust hiding the sky", "Bụi che kín bầu trời"], gloom: ["Darkness on the ground", "Bóng tối trên mặt đất"], survivors: ["A turtle, a frog and new plants", "Rùa, ếch và mầm cây mới"] },
    notes: [DUYET + "**sau ô Khối đá từ vũ trụ**: bé đoán vì sao đá đâm một nơi mà cả Trái Đất thay đổi, rồi xem bụi lan ra.", "Không lửa, không con vật chết, không tên hố. Khủng long mờ dần, không ngã."] },
};

export const SCENES = [stemWater(), pollination(), breath(), nerves(), tide(), quake(), fossil(), puddle(), waterfall(), rainbow(), rulers(), hareLynx(), dust()].map((s) => ({ ...s, ...META[s.id] }));
