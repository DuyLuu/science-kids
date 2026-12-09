// SK-109 (designer 1, 05/12): hình giấy cắt bài 3 "Động vật thích nghi"
// (content/scientist/di-truyen-va-thich-nghi/03-dong-vat-thich-nghi.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/di-truyen-va-thich-nghi/bai3.mjs [--repo] [lọc]
// Mẫu mới: polarBear (một dáng gấu, đổi lông/tai/da), camel, jerboa, foxHead (`foxFour`: bốn đầu cáo cùng góc nhìn,
// cùng cỡ đầu, tai lớn dần rõ), seal (có mặt cắt lớp mỡ), walrus, muskOx, pika, jackrabbit, leafInsect, kallima,
// lizardLift. Dùng lại (không sửa): owl (anh-sang-bong-va-cau-vong/kit14), penguin (khi-hau-tren-trai-dat/kit14),
// antelope (khi-hau-tren-trai-dat/kit57), songbird (bao-ve-thien-nhien/kit14).
import {
  H, V, T, g, P, circ, ell, rect, r2, rng, mix, doc, card, roundWin, mk, eye, SQ, Q43, R45, R32, R52, c3,
  blob, poly, taperRibbon, tornBand, ribL, blobL, polyL, ellL, clipOf, sunDisc, run,
} from "./kit13.mjs";
import { owl } from "../anh-sang-bong-va-cau-vong/kit14.mjs";
import { penguin } from "../khi-hau-tren-trai-dat/kit14.mjs";
import { antelope } from "../khi-hau-tren-trai-dat/kit57.mjs";
import { songbird } from "../bao-ve-thien-nhien/kit14.mjs";

const L3 = "dong-vat-thich-nghi";

// ---------------------------------------------------------------------------
// Bảng màu riêng bài 3
const K = {
  bear: c3("#F7F2E7", "#D6CDBB", "#FFFFFF"), bearNose: "#2A2522",
  bare: c3("#E9B7A6", "#C8968A", "#F4D0C3"),
  camel: c3("#C99E68", "#A87F4E", "#DDB886"), camelOld: c3("#B89470", "#977554", "#CDAE8C"), pad: "#8A6A48",
  sand: c3("#E7C487", "#CCA466", "#F1D7A6"), sandDeep: "#B8925A", sandCut: c3("#D6AE70", "#BC955A", "#E2C08A"),
  ice: c3("#F4F7F7", "#C9D8DC", "#FFFFFF"), sea: c3("#2F4F6A", "#22394E", "#456A86"), skyGrey: "#C9D1D3",
  snow: c3("#F4F6F4", "#D2DCDD", "#FFFFFF"), skyCold: "#D3DDE0",
  jerboa: c3("#D9B68A", "#B8946A", "#ECD2AE"), tuftDark: "#3A302A",
  fur: H.fur,
  seal: c3("#8E8A84", "#6E6A65", "#ABA7A1"), fat: "#F3E1B4", inner: "#D9B49A",
  walrus: c3("#B98A72", "#98705E", "#D2A68E"), tusk: "#F3ECDD",
  musk: c3("#4E3A2C", "#36281E", "#6A5240"), muskSaddle: "#9C8466", horn: "#DCCDAE",
  pika: c3("#A38C74", "#83705C", "#C0A98E"), rock: c3("#9A958C", "#7C776F", "#B5B0A8"),
  hare: c3("#C9A27A", "#A8825C", "#DDBC98"), earPink: "#E6B4A4",
  leaf: c3("#5E8E44", "#466E32", "#7EAC5E"), leafInsect: c3("#7FA752", "#62873E", "#9CC26E"),
  dry: c3("#B98455", "#94653C", "#D2A272"), dry2: c3("#9C6B42", "#7A5030", "#B8875C"),
  kallima: c3("#9C7048", "#7C5432", "#B88C62"),
  lizard: c3("#C79C66", "#A67D4C", "#DDB886"), lizardGreen: c3("#7E9A64", "#62804C", "#9CB682"),
  beetle: c3("#3E4A3A", "#2C3529", "#5A6A54"),
  heat: ["#E07A3A", "#C9502E", "#E9A040"],
  bark: c3("#6E5440", "#54402E", "#8A6E56"),
  berry: c3("#B8342A", "#8C2219", "#D85A48"), twig: "#6E5038",
  mud: c3("#6E5038", "#523A28", "#8A6A4E"), soil: c3("#A07850", "#80603E", "#B89068"), crack: "#5E4430",
  frog: c3("#8A6A44", "#6A5032", "#A8885E"),
  dusk: ["#F2C98E", "#EAB07A", "#DE9A6E"], duskSand: c3("#D9A86E", "#B88A52", "#E8C08A"),
};

// ---------------------------------------------------------------------------
// Tiện ích nền
/** Dải nền mượt đi qua các điểm, khép xuống đáy yb. */
function smoothBand(pts, yb) {
  let d = `M${r2(pts[0][0])} ${r2(yb)} L${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${r2(pts[i][0])} ${r2(pts[i][1])} ${r2(mx)} ${r2(my)}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${r2(l[0])} ${r2(l[1])} L${r2(l[0])} ${r2(yb)} Z`;
}
/** Đồi cát: ba lớp cát (xa nhạt, giữa, gần), gợn cát là dải mảnh. */
function dunes(W, Hh, gy, { seed = 3, col = K.sand, ripples = true, far = true } = {}) {
  const rand = rng(seed);
  let s = "";
  if (far) s += g(P(smoothBand([[-20, gy - 90], [W * 0.2, gy - 150], [W * 0.45, gy - 70], [W * 0.75, gy - 160], [W + 20, gy - 80]], Hh + 20), mix(col.light, "#FFFFFF", 0.2)), "paperFlat");
  s += g(P(smoothBand([[-20, gy - 20], [W * 0.3, gy - 70], [W * 0.6, gy + 10], [W * 0.85, gy - 50], [W + 20, gy - 10]], Hh + 20), col.light), "paperFlat");
  s += g(P(smoothBand([[-20, gy + 40], [W * 0.25, gy + 20], [W * 0.55, gy + 60], [W * 0.8, gy + 30], [W + 20, gy + 50]], Hh + 20), col.face), "paperE");
  if (ripples) {
    let rp = "";
    for (let i = 0; i < 9; i++) { const x = rand() * W, y = gy + 90 + rand() * (Hh - gy - 100); rp += P(taperRibbon([[x - 60, y], [x, y - 6], [x + 60, y]], 6, 2, 8), col.deep); }
    s += g(rp, "paperCut");
  }
  return s;
}
/** Cây bụi khô sa mạc: vài nhánh mảnh. */
function dryShrub(x, gy, h, { seed = 4, col = "#8A6A48" } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (rand() - 0.5) * 1.6, len = h * (0.6 + rand() * 0.4);
    const x1 = x + Math.cos(a) * len, y1 = gy + Math.sin(a) * len;
    s += P(taperRibbon([[x, gy], [(x + x1) / 2 + (rand() - 0.5) * 20, (gy + y1) / 2], [x1, y1]], 9, 3, 8), col);
  }
  return g(s, "paperFlat");
}
/** Biển + tảng băng trôi. */
function iceFloe(cx, wy, w, h, { seed = 2, col = K.ice } = {}) {
  const rand = rng(seed);
  const top = [];
  for (let i = 0; i <= 6; i++) top.push([cx - w / 2 + (w * i) / 6, wy - h * (i === 0 || i === 6 ? 0.2 : 0.75 + rand() * 0.25)]);
  const pts = [[cx - w / 2 - 20, wy], ...top, [cx + w / 2 + 20, wy], [cx + w / 2 - 10, wy + h * 0.35], [cx - w / 2 + 10, wy + h * 0.35]];
  return g(P(poly(pts.map(([a, b]) => [a + 6, b + 8])), col.deep), "paperE") + g(P(poly(pts), col.face), "paperFlat") +
    g(P(poly([[cx - w / 2 - 14, wy], [cx + w / 2 + 14, wy], [cx + w / 2 - 10, wy + h * 0.35], [cx - w / 2 + 10, wy + h * 0.35]]), mix(col.deep, "#8FB0BA", 0.4)), "paperCut");
}
function seaBg(W, Hh, wy, { sky = K.skyGrey, sea = K.sea, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = rect(-5, -5, W + 10, wy + 10, sky);
  s += g(rect(-10, wy, W + 20, Hh - wy + 10, sea.face), "paperFlat");
  let wv = "";
  for (let i = 0; i < 10; i++) { const x = rand() * W, y = wy + 30 + rand() * (Hh - wy - 40); wv += P(taperRibbon([[x - 50, y], [x, y - 4], [x + 50, y]], 7, 2, 8), sea.light); }
  return s + g(wv, "paperCut");
}
/** Nền lãnh nguyên tuyết. */
function tundra(W, Hh, gy, { seed = 5, flakes = 26, wind = true } = {}) {
  const rand = rng(seed);
  let s = rect(-5, -5, W + 10, Hh + 10, K.skyCold);
  s += g(P(smoothBand([[-20, gy - 60], [W * 0.3, gy - 110], [W * 0.6, gy - 50], [W + 20, gy - 90]], Hh + 20), "#E6ECEC"), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy, Hh + 20, 6, seed), K.snow.deep), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 10, Hh + 20, 6, seed + 3), K.snow.face), "paperE");
  let rk = "";
  for (let i = 0; i < 3; i++) { const x = 120 + rand() * (W - 240), y = gy + 60 + rand() * (Hh - gy - 120); rk += P(blob([[x - 34, y], [x - 20, y - 22], [x + 18, y - 24], [x + 36, y], [x, y + 8]]), K.rock.face); }
  s += g(rk, "paperE");
  if (wind) { let w = ""; for (let i = 0; i < 7; i++) { const x = rand() * W, y = 80 + rand() * (gy + 100); w += P(taperRibbon([[x - 120, y + 10], [x - 20, y - 6], [x + 90, y - 2]], 3, 9, 10), "#FFFFFF"); } s += g(w, "paperCut"); }
  let fl = "";
  for (let i = 0; i < flakes; i++) fl += circ(rand() * W, rand() * Hh * 0.95, 5 + rand() * 6, "#FFFFFF");
  return s + g(fl, "paperCut");
}
const floorCream = (W, y, col = "#E2D6B8") => g(ell(W / 2, y, W * 0.42, 34, col), "paperCut");

// ---------------------------------------------------------------------------
// GẤU BẮC CỰC (nhìn nghiêng, đứng bốn chân). v: fat | ears | thin | short | bare. tongue: lè lưỡi vì nóng.
// cut: mặt cắt thân thấy lớp lông dày + lớp mỡ (q5_heat).
export function polarBear(x, gy, s = 1, { dir = 1, v = "fat", tongue = false, cut = false } = {}) {
  const L = mk(x, gy, s, dir);
  const c = v === "bare" ? K.bare : K.bear;
  const thin = v === "thin" || v === "short" || v === "bare";
  const lw = thin ? 46 : 64;
  let o = "";
  const leg = (lx, far) => ribL(L, [[lx, thin ? -170 : -160], [lx + 4, -80], [lx, -16]], lw, lw * 0.85, 6);
  const paw = (lx, col) => ellL(L, lx + 10, -12, lw * 0.62, 14, col);
  o += g(P(leg(-150, true), c.deep) + P(leg(122, true), c.deep) + paw(-150, c.deep) + paw(122, c.deep), "paperFlat");
  const body = thin
    ? blobL(L, [[-222, -170], [-218, -252], [-150, -292], [-20, -282], [100, -282], [176, -246], [182, -180], [120, -150], [-20, -152], [-170, -150]])
    : blobL(L, [[-240, -150], [-236, -262], [-150, -322], [0, -326], [124, -302], [194, -252], [204, -170], [134, -118], [-20, -108], [-182, -114]]);
  o += g(ellL(L, -238, thin ? -238 : -250, 18, 16, c.deep), "paperFlat"); // đuôi
  o += g(P(body, c.face), "paperE");
  if (!thin) {
    // lông dày: viền bụng và chân xù (các vòm giấy nhỏ)
    let fr = "";
    for (let i = 0; i < 9; i++) fr += ellL(L, -170 + i * 36, -112 + Math.sin(i) * 4, 22, 16, c.face);
    o += g(fr, "paperFlat");
    o += g(P(blobL(L, [[-120, -300], [40, -312], [130, -282], [40, -290], [-110, -286]]), c.light), "paperCut"); // sống lưng sáng
  } else if (v !== "bare") {
    // dáng xương vai, hông lộ
    o += g(P(blobL(L, [[70, -288], [120, -300], [150, -270], [110, -262]]), c.light) + P(blobL(L, [[-200, -258], [-150, -296], [-110, -284], [-160, -262]]), c.light), "paperCut");
    o += g(P(ribL(L, [[-60, -200], [0, -196], [60, -204]], 10, 4, 6), c.deep) + P(ribL(L, [[-50, -176], [10, -172], [60, -180]], 9, 3, 6), c.deep), "paperCut"); // sườn
  }
  o += g(P(leg(-176, false), c.face) + P(leg(146, false), c.face) + paw(-176, c.light) + paw(146, c.light), "paperE");
  // cổ, đầu
  o += g(P(ribL(L, [[150, thin ? -250 : -262], [210, -236], [262, -206]], thin ? 96 : 120, 84, 8), c.face), "paperE");
  const head = blobL(L, [[222, -246], [290, -262], [346, -236], [398, -206], [404, -184], [356, -170], [292, -158], [232, -176]]);
  const earSmall = (ex) => ellL(L, ex, -252, 20, 18, c.deep) + ellL(L, ex + 2, -250, 11, 10, mix(c.deep, "#B89A90", 0.3));
  if (v === "ears") {
    o += g(P(blobL(L, [[236, -244], [214, -380], [262, -372], [272, -246]]), c.deep) + P(blobL(L, [[242, -252], [230, -360], [256, -356], [262, -254]]), K.earPink), "paperFlat");
  } else o += g(earSmall(250), "paperFlat");
  o += g(P(head, c.face), "paperE");
  if (v === "ears") o += g(P(blobL(L, [[270, -240], [262, -376], [306, -362], [306, -244]]), c.face) + P(blobL(L, [[278, -246], [274, -356], [298, -348], [298, -248]]), K.earPink), "paperE");
  o += g(P(blobL(L, [[330, -196], [404, -200], [404, -176], [350, -170]]), c.light), "paperCut"); // mõm
  o += g(ellL(L, 398, -196, 13, 11, v === "bare" ? "#9A6A5E" : K.bearNose), "paperFlat");
  if (tongue) o += g(P(blobL(L, [[372, -170], [394, -170], [392, -144], [378, -142]]), "#D9787A"), "paperFlat");
  o += eye(L.X(320), L.Y(-224), 7.5 * s, { dir });
  if (cut) {
    // mặt cắt thân: vòng lông dày ngoài, lớp mỡ kem, lõi thân
    const cx = L.X(-20), cy = L.Y(-214);
    o += g(ell(cx, cy, 118 * s, 96 * s, c.deep), "paperFlat");
    let tufts = "";
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; tufts += ell(cx + Math.cos(a) * 104 * s, cy + Math.sin(a) * 84 * s, 18 * s, 14 * s, "#FFFFFF"); }
    o += g(tufts + ell(cx, cy, 104 * s, 84 * s, "#FFFFFF"), "paperFlat");
    o += g(ell(cx, cy, 84 * s, 66 * s, K.fat), "paperCut") + g(ell(cx, cy, 52 * s, 38 * s, K.inner), "paperCut");
  }
  return o;
}

// ---------------------------------------------------------------------------
// LẠC ĐÀ MỘT BƯỚU (nhìn nghiêng). k: cỡ (0.6 = lạc đà con, chân dài tương đối).
export function camel(x, gy, s = 1, { dir = 1, c = K.camel, young = false } = {}) {
  const L = mk(x, gy, s, dir);
  let o = "";
  const legTop = young ? -200 : -228;
  const leg = (lx, far) => ribL(L, [[lx, legTop], [lx + 6, legTop * 0.45], [lx + 2, -14]], 34, 20, 8);
  const foot = (lx, col) => P(blobL(L, [[lx - 22, -4], [lx - 18, -20], [lx + 24, -20], [lx + 32, -2]]), col);
  o += g(P(leg(-150, true), c.deep) + P(leg(118, true), c.deep) + foot(-148, K.pad) + foot(120, K.pad), "paperFlat");
  // đuôi
  o += g(P(ribL(L, [[-196, -300], [-214, -250], [-208, -200]], 12, 6, 6), c.deep) + ellL(L, -208, -196, 10, 16, c.deep), "paperFlat");
  const hump = young ? -360 : -420;
  const body = blobL(L, [[-204, -228], [-200, -296], [-130, -330], [-70, hump], [10, hump + 16], [86, -334], [150, -304], [172, -252], [120, -214], [-150, -214]]);
  o += g(P(body, c.face), "paperE");
  o += g(P(blobL(L, [[-90, hump + 22], [-40, hump + 4], [20, hump + 26], [-30, hump + 40]]), c.light), "paperCut"); // sáng đỉnh bướu
  o += g(P(leg(-176, false), c.face) + P(leg(142, false), c.face) + foot(-174, mix(K.pad, "#000", 0.1)) + foot(144, mix(K.pad, "#000", 0.1)), "paperE");
  o += g(ellL(L, -170, -110, 16, 14, c.deep) + ellL(L, 146, -110, 16, 14, c.deep), "paperCut"); // đầu gối chai
  // cổ cong và đầu
  o += g(P(ribL(L, [[140, -296], [214, -268], [252, -330], [262, -404]], 70, 40, 12), c.face), "paperE");
  const hx = 270, hy = -420;
  o += g(P(blobL(L, [[hx - 20, hy - 22], [hx + 34, hy - 30], [hx + 86, hy - 8], [hx + 90, hy + 14], [hx + 40, hy + 26], [hx - 12, hy + 20]]), c.face), "paperE");
  o += g(P(blobL(L, [[hx - 10, hy - 18], [hx - 18, hy - 44], [hx + 4, hy - 26]]), c.deep), "paperFlat"); // tai
  o += g(P(blobL(L, [[hx + 70, hy + 4], [hx + 92, hy + 6], [hx + 86, hy + 22], [hx + 66, hy + 20]]), c.deep), "paperCut"); // môi
  o += eye(L.X(hx + 30), L.Y(hy - 8), 6 * s, { dir });
  return o;
}

// ---------------------------------------------------------------------------
// CHUỘT NHẢY SA MẠC. pose: sit (ngồi trên chân sau) | run | curl (cuộn tròn ngủ) | dig (nửa sau, đầu trong hang)
export function jerboa(x, gy, s = 1, { dir = 1, pose = "sit" } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.jerboa;
  let o = "";
  const tail = (pts) => g(P(ribL(L, pts, 8, 4, 10), c.deep), "paperFlat") + g(P(blobL(L, [[pts[2][0] - 12, pts[2][1] - 14], [pts[2][0] + 14, pts[2][1] - 12], [pts[2][0] + 10, pts[2][1] + 14], [pts[2][0] - 14, pts[2][1] + 10]]), K.tuftDark) + ellL(L, pts[2][0] + (pts[2][0] > pts[1][0] ? 10 : -10), pts[2][1], 9, 9, "#F4EEE2"), "paperCut");
  const head = (hx, hy, closed = false) => {
    let h = g(P(blobL(L, [[hx - 10, hy - 30], [hx + 14, hy - 104], [hx + 34, hy - 98], [hx + 26, hy - 26]]), c.deep) + P(blobL(L, [[hx - 2, hy - 34], [hx + 18, hy - 94], [hx + 28, hy - 90], [hx + 20, hy - 30]]), K.earPink), "paperFlat");
    h += g(P(blobL(L, [[hx - 34, hy - 10], [hx - 6, hy - 40], [hx + 36, hy - 30], [hx + 62, hy - 2], [hx + 30, hy + 22], [hx - 20, hy + 22]]), c.face), "paperE");
    h += g(circ(L.X(hx + 62), L.Y(hy - 2), 5 * s, "#C9877A"), "paperCut");
    h += eye(L.X(hx + 24), L.Y(hy - 10), 7 * s, { dir, closed });
    return h;
  };
  if (pose === "sit") {
    o += tail([[-40, -24], [-130, -10], [-210, -40]]);
    o += g(P(blobL(L, [[-50, -40], [-10, -10], [70, -6], [40, -30]]), c.deep), "paperFlat"); // bàn chân sau dài
    o += g(P(blobL(L, [[-50, -30], [-56, -90], [-20, -140], [26, -144], [42, -90], [30, -26]]), c.face), "paperE");
    o += g(P(blobL(L, [[-6, -110], [24, -120], [32, -50], [6, -36]]), c.light), "paperCut");
    o += g(P(ribL(L, [[24, -112], [44, -96], [46, -82]], 9, 6, 5), c.deep), "paperFlat");
    o += head(10, -160);
  } else if (pose === "run") {
    o += tail([[-60, -70], [-170, -60], [-250, -100]]);
    o += g(P(ribL(L, [[-50, -60], [-110, -30], [-150, -8]], 20, 10, 6), c.deep) + P(blobL(L, [[-170, -12], [-120, -16], [-120, -2], [-174, 0]]), c.deep), "paperFlat");
    o += g(P(blobL(L, [[-70, -70], [-50, -120], [20, -132], [60, -104], [50, -66], [-20, -54]]), c.face), "paperE");
    o += g(P(ribL(L, [[-30, -70], [10, -40], [60, -10]], 22, 10, 6), c.face) + P(blobL(L, [[50, -14], [104, -14], [104, 0], [46, 0]]), c.face), "paperE");
    o += g(P(ribL(L, [[40, -96], [64, -80], [76, -70]], 8, 5, 5), c.deep), "paperFlat");
    o += head(70, -130);
  } else if (pose === "curl") {
    o += g(P(blobL(L, [[-80, -10], [-90, -80], [-30, -126], [50, -120], [90, -70], [80, -10]]), c.face), "paperE");
    o += g(P(ribL(L, [[70, -20], [20, 0], [-60, -2], [-100, -40], [-96, -86]], 9, 5, 12), c.deep), "paperFlat");
    o += g(P(blobL(L, [[-108, -96], [-86, -112], [-74, -88], [-96, -74]]), K.tuftDark), "paperCut");
    o += g(P(blobL(L, [[10, -96], [30, -150], [48, -146], [42, -92]]), c.deep) + P(blobL(L, [[18, -100], [32, -140], [42, -138], [38, -98]]), K.earPink), "paperFlat");
    o += g(P(blobL(L, [[0, -40], [10, -90], [60, -96], [80, -60], [56, -30]]), c.light), "paperCut");
    o += eye(L.X(46), L.Y(-70), 8 * s, { dir, closed: true });
    o += g(circ(L.X(80), L.Y(-56), 5 * s, "#C9877A"), "paperCut");
  } else {
    // dig: nửa sau và đuôi ở ngoài cửa hang
    o += tail([[-40, -30], [-140, -20], [-220, -50]]);
    o += g(P(blobL(L, [[-50, -20], [-60, -80], [-10, -110], [60, -100], [70, -20]]), c.face), "paperE");
    o += g(P(blobL(L, [[-70, -16], [-20, -14], [-20, 0], [-80, 0]]), c.deep), "paperFlat");
  }
  return o;
}

// ---------------------------------------------------------------------------
// foxFour: đầu và thân trước cáo nhìn chính diện, cùng cỡ đầu (r = 150 khi s = 1); chỉ khác tai và lông.
// kind: arctic (tai rất nhỏ tròn, lông trắng xù dày) | red (tai nhọn vừa) | kit (tai to) | fennec (tai rất to, gần bằng đầu)
export function foxHead(cx, cy, kind, s = 1) {
  const c = K.fur[kind];
  const X = (dx) => cx + dx * s, Y = (dy) => cy + dy * s, pt = (a, b) => [X(a), Y(b)];
  const earH = { arctic: 64, red: 140, kit: 220, fennec: 330 }[kind];
  const earW = { arctic: 70, red: 74, kit: 92, fennec: 118 }[kind];
  const inner = kind === "fennec" ? "#EFC9B0" : kind === "red" ? "#3A2A22" : kind === "kit" ? "#F1DCC0" : "#E8E2D6";
  let o = "";
  // thân trước (ngực, vai)
  const bodyW = { arctic: 260, red: 210, kit: 170, fennec: 160 }[kind];
  o += g(P(blob([pt(-bodyW, 420), pt(-bodyW * 0.8, 220), pt(-90, 110), pt(90, 110), pt(bodyW * 0.8, 220), pt(bodyW, 420)]), c.face), "paperE");
  if (kind === "arctic") {
    let ruff = "";
    for (let i = 0; i < 11; i++) { const a = Math.PI * (0.1 + i * 0.08); ruff += circ(X(Math.cos(a) * 165), Y(120 + Math.sin(a) * 80), 40 * s, c.face); }
    o += g(ruff, "paperFlat");
  }
  const chest = kind === "red" ? "#F6EEE0" : c.light;
  o += g(P(blob([pt(-80, 420), pt(-90, 220), pt(0, 150), pt(90, 220), pt(80, 420)]), chest), "paperCut");
  if (kind === "red") o += g(P(blob([pt(-150, 420), pt(-140, 360), pt(-110, 420)]), "#2E2420") + P(blob([pt(150, 420), pt(140, 360), pt(110, 420)]), "#2E2420"), "paperFlat"); // chân trước sẫm
  // tai
  const ear = (side) => {
    const bx = side * 92, by = -78;
    if (kind === "arctic") return P(blob([pt(bx - earW / 2 * side, by + 10), pt(bx - 6 * side, by - earH), pt(bx + earW * 0.55 * side, by - earH * 0.6), pt(bx + earW / 2 * side, by + 14)]), c.deep);
    return P(poly([pt(bx - earW * 0.55 * side, by + 18), pt(bx + 10 * side, by - earH), pt(bx + earW * 0.6 * side, by + 26)]), c.deep);
  };
  const earIn = (side) => {
    const bx = side * 92, by = -78;
    if (kind === "arctic") return P(blob([pt(bx - earW * 0.25 * side, by + 4), pt(bx - 2 * side, by - earH * 0.7), pt(bx + earW * 0.3 * side, by - earH * 0.4), pt(bx + earW * 0.25 * side, by + 8)]), "#B9B0A2");
    return P(poly([pt(bx - earW * 0.3 * side, by + 10), pt(bx + 8 * side, by - earH * 0.8), pt(bx + earW * 0.36 * side, by + 18)]), inner);
  };
  o += g(ear(-1) + ear(1), "paperE") + g(earIn(-1) + earIn(1), "paperCut");
  // đầu: má rộng, mõm nhọn xuống
  const head = blob([pt(-150, -40), pt(-120, -110), pt(0, -140), pt(120, -110), pt(150, -40), pt(110, 40), pt(40, 120), pt(0, 136), pt(-40, 120), pt(-110, 40)]);
  o += g(P(head, c.face), "paperE");
  if (kind === "arctic") {
    let cheek = "";
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) cheek += circ(X(sd * (140 - i * 14)), Y(-10 + i * 36), 28 * s, c.face);
    o += g(cheek, "paperFlat");
  }
  // mặt sáng: má trắng, mõm
  o += g(P(blob([pt(-110, 30), pt(-60, 10), pt(0, 40), pt(60, 10), pt(110, 30), pt(40, 116), pt(0, 132), pt(-40, 116)]), kind === "red" ? "#F6EEE0" : c.light), "paperCut");
  o += g(P(blob([pt(-22, 112), pt(0, 100), pt(22, 112), pt(0, 136)]), "#2A2420"), "paperFlat"); // mũi
  for (const sd of [-1, 1]) o += eye(X(sd * 58), Y(-18), (kind === "arctic" ? 11 : 12) * s, { dir: sd });
  return o;
}
function foxCard(kind) {
  const { W, H: Hh } = SQ;
  let s = rect(-5, -5, W + 10, Hh + 10, V.cream);
  s += foxHead(512, 560, kind, 1.25);
  return doc(W, Hh, s);
}

// ---------------------------------------------------------------------------
// HẢI CẨU nằm (nhìn nghiêng). cut: mặt cắt thân thấy lớp mỡ kem dày dưới da xám.
export function seal(x, gy, s = 1, { dir = 1, cut = false } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.seal;
  let o = "";
  o += g(P(blobL(L, [[-250, -40], [-320, -80], [-300, -20], [-330, 10], [-250, 0]]), c.deep), "paperFlat"); // chân sau
  o += g(P(blobL(L, [[-260, -36], [-200, -110], [-40, -150], [120, -146], [210, -120], [262, -80], [258, -26], [120, 0], [-120, 0]]), c.face), "paperE");
  o += g(P(blobL(L, [[-200, -10], [-60, -30], [120, -24], [230, -30], [120, -2], [-120, -2]]), c.light), "paperCut"); // bụng
  let sp = "";
  const rand = rng(4);
  for (let i = 0; i < 9; i++) sp += ellL(L, -170 + rand() * 300, -120 + rand() * 70, 10, 7, c.deep);
  o += g(sp, "paperCut");
  o += g(P(blobL(L, [[40, -40], [110, -30], [90, 0], [30, -6]]), c.deep), "paperFlat"); // chân trước
  o += eye(L.X(214), L.Y(-100), 10 * s, { dir });
  o += g(ellL(L, 256, -78, 9, 7, "#3A3532"), "paperFlat");
  if (cut) {
    const cx = L.X(-40), cy = L.Y(-78);
    o += g(ell(cx, cy, 96 * s, 80 * s, c.deep), "paperFlat");
    o += g(ell(cx, cy, 84 * s, 68 * s, K.fat), "paperCut");
    o += g(ell(cx, cy, 44 * s, 34 * s, K.inner), "paperCut");
  }
  return o;
}
// HẢI MÃ nằm trên băng
export function walrus(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.walrus;
  let o = "";
  o += g(P(blobL(L, [[-230, -40], [-300, -70], [-290, -10], [-230, 0]]), c.deep), "paperFlat");
  o += g(P(blobL(L, [[-240, -30], [-200, -150], [-60, -220], [80, -230], [170, -200], [210, -140], [200, -40], [80, 0], [-120, 0]]), c.face), "paperE");
  // nếp da dày
  let fold = "";
  for (let i = 0; i < 4; i++) fold += P(ribL(L, [[40 + i * 34, -220 + i * 6], [60 + i * 34, -120], [40 + i * 34, -20]], 10, 4, 8), c.deep);
  o += g(fold, "paperCut");
  o += g(P(blobL(L, [[70, -40], [150, -30], [130, 0], [60, -6]]), c.deep), "paperFlat");
  // đầu
  o += g(P(blobL(L, [[140, -210], [220, -226], [270, -180], [270, -120], [220, -100], [150, -130]]), c.face), "paperE");
  o += g(P(ribL(L, [[222, -118], [228, -60], [222, -10]], 14, 5, 8), K.tusk) + P(ribL(L, [[248, -116], [258, -60], [254, -14]], 14, 5, 8), K.tusk), "paperFlat");
  o += g(ellL(L, 230, -136, 26, 22, c.light) + ellL(L, 262, -134, 24, 20, c.light), "paperCut");
  o += eye(L.X(210), L.Y(-180), 7 * s, { dir });
  return o;
}
// BÒ XẠ HƯƠNG: lông dài phủ gần chạm đất
export function muskOx(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.musk;
  let o = "";
  o += g(P(ribL(L, [[-150, -90], [-150, -40], [-150, -6]], 30, 26, 6), "#CDBEA2") + P(ribL(L, [[150, -90], [150, -40], [150, -6]], 30, 26, 6), "#CDBEA2"), "paperFlat");
  const body = blobL(L, [[-230, -120], [-220, -250], [-120, -300], [60, -330], [160, -300], [220, -220], [210, -120]]);
  o += g(P(body, c.face), "paperE");
  // váy lông dài: răng cưa ở đáy
  const sk = [[-232, -180]];
  for (let i = 0; i <= 12; i++) sk.push([-232 + i * 37, i % 2 ? -30 : -14]);
  sk.push([214, -180]);
  o += g(P(polyL(L, sk), c.deep), "paperFlat");
  let str = "";
  for (let i = 0; i < 10; i++) str += P(ribL(L, [[-200 + i * 40, -240], [-196 + i * 40, -140], [-204 + i * 40, -40]], 14, 4, 8), c.light);
  o += g(str, "paperCut");
  o += g(P(blobL(L, [[-120, -290], [20, -326], [120, -300], [20, -280]]), K.muskSaddle), "paperCut");
  // đầu thấp + sừng
  o += g(P(blobL(L, [[170, -270], [250, -280], [290, -200], [280, -120], [230, -110], [180, -170]]), c.face), "paperE");
  o += g(P(ribL(L, [[180, -270], [250, -290], [300, -250], [296, -200], [280, -184]], 30, 10, 10), K.horn), "paperFlat");
  o += g(ellL(L, 276, -130, 18, 14, "#3A2E26"), "paperFlat");
  o += eye(L.X(250), L.Y(-210), 7 * s, { dir });
  return o;
}
// THỎ PIKA ngồi trên đá
export function pika(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.pika;
  let o = g(P(blobL(L, [[-200, 0], [-180, -90], [-60, -130], [120, -120], [210, -60], [220, 0]]), K.rock.face), "paperE");
  o += g(P(blobL(L, [[-150, -80], [-60, -118], [60, -116], [-40, -100]]), K.rock.light), "paperCut");
  const by = -116;
  o += g(P(blobL(L, [[-90, by], [-96, by - 80], [-30, by - 130], [50, by - 120], [90, by - 60], [70, by]]), c.face), "paperE");
  o += g(ellL(L, 30, by - 140, 22, 20, c.deep) + ellL(L, 30, by - 138, 12, 11, K.earPink), "paperFlat");
  o += g(P(blobL(L, [[10, by - 130], [70, by - 130], [100, by - 90], [80, by - 62], [20, by - 70]]), c.face), "paperE");
  o += g(ellL(L, 70, by - 66, 34, 18, c.light), "paperCut");
  o += eye(L.X(70), L.Y(by - 100), 7 * s, { dir });
  o += g(circ(L.X(100), L.Y(by - 86), 5 * s, "#5A4A40"), "paperFlat");
  return o;
}
// THỎ RỪNG SA MẠC: tai rất dài, mỏng, dựng cao
export function jackrabbit(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir);
  const c = K.hare;
  let o = "";
  o += g(P(ribL(L, [[-120, -100], [-150, -50], [-120, -6]], 26, 14, 6), c.deep) + P(blobL(L, [[-150, -12], [-80, -12], [-80, 0], [-154, 0]]), c.deep), "paperFlat");
  o += g(P(ribL(L, [[80, -120], [90, -60], [96, -6]], 18, 12, 6), c.deep), "paperFlat");
  o += g(P(blobL(L, [[-170, -150], [-140, -230], [-20, -250], [100, -220], [130, -150], [60, -100], [-120, -100]]), c.face), "paperE");
  o += g(P(blobL(L, [[-80, -110], [40, -120], [80, -110], [0, -100]]), c.light), "paperCut");
  o += g(ellL(L, -172, -178, 20, 20, "#F4EEE2"), "paperCut");
  o += g(P(ribL(L, [[110, -120], [114, -60], [116, -6]], 20, 12, 6), c.face) + P(blobL(L, [[-160, -100], [-100, -60], [-110, -10], [-50, -10], [-60, 0], [-130, 0], [-170, -60]]), c.face), "paperE");
  // đầu + tai dài
  const hx = 140, hy = -250;
  o += g(P(blobL(L, [[hx - 34, hy - 30], [hx - 50, hy - 300], [hx - 14, hy - 310], [hx + 4, hy - 30]]), c.deep) + P(blobL(L, [[hx - 28, hy - 40], [hx - 40, hy - 286], [hx - 20, hy - 290], [hx - 8, hy - 40]]), K.earPink) + P(blobL(L, [[hx - 50, hy - 300], [hx - 14, hy - 310], [hx - 30, hy - 270]]), K.tuftDark), "paperFlat");
  o += g(P(blobL(L, [[hx - 50, hy + 10], [hx - 30, hy - 40], [hx + 30, hy - 40], [hx + 70, hy + 10], [hx + 40, hy + 40], [hx - 30, hy + 40]]), c.face), "paperE");
  o += g(P(blobL(L, [[hx + 4, hy - 30], [hx + 4, hy - 320], [hx + 40, hy - 320], [hx + 34, hy - 30]]), c.face) + P(blobL(L, [[hx + 10, hy - 40], [hx + 12, hy - 300], [hx + 32, hy - 300], [hx + 28, hy - 40]]), K.earPink) + P(blobL(L, [[hx + 4, hy - 320], [hx + 40, hy - 320], [hx + 24, hy - 280]]), K.tuftDark), "paperE");
  o += eye(L.X(hx + 24), L.Y(hy - 2), 8 * s, { dir });
  o += g(circ(L.X(hx + 70), L.Y(hy + 10), 5 * s, "#B07A6E"), "paperCut");
  return o;
}

// ---------------------------------------------------------------------------
// LÁ, BỌ LÁ, BƯỚM LÁ
function leafPath(x, y, len, w, deg) {
  const a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const R = (u, v) => [x + u * ca - v * sa, y + u * sa + v * ca];
  const [p0, p1, c1, c2, c3_, c4] = [R(0, 0), R(len, 0), R(len * 0.3, -w), R(len * 0.75, -w * 0.8), R(len * 0.75, w * 0.8), R(len * 0.3, w)];
  return `M${r2(p0[0])} ${r2(p0[1])} C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p1[0])} ${r2(p1[1])} C${r2(c3_[0])} ${r2(c3_[1])} ${r2(c4[0])} ${r2(c4[1])} ${r2(p0[0])} ${r2(p0[1])} Z`;
}
function leaf(x, y, len, w, deg, c, { vein = true } = {}) {
  const a = (deg * Math.PI) / 180;
  let s = g(P(leafPath(x, y, len, w, deg), c.face), "paperE");
  if (vein) s += g(P(taperRibbon([[x, y], [x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.5], [x + Math.cos(a) * len * 0.92, y + Math.sin(a) * len * 0.92]], 6, 1.5, 8), c.deep), "paperCut");
  return s;
}
function leafInsect(x, y, s, deg) {
  const c = K.leafInsect;
  const a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const R = (u, v) => [x + (u * ca - v * sa) * s, y + (u * sa + v * ca) * s];
  let o = "";
  // chân có thuỳ lá
  let legs = "";
  for (const [u, side] of [[40, 1], [40, -1], [100, 1], [100, -1], [150, 1], [150, -1]]) {
    const p0 = R(u, side * 20), p1 = R(u + 30, side * 70), p2 = R(u + 10, side * 110);
    legs += P(taperRibbon([p0, p1, p2], 6 * s, 3 * s, 6), c.deep) + P(blob([R(u + 20, side * 50), R(u + 46, side * 62), R(u + 30, side * 82), R(u + 10, side * 64)]), c.face);
  }
  o += g(legs, "paperFlat");
  o += g(P(leafPath(R(10, 0)[0], R(10, 0)[1], 230 * s, 70 * s, deg), c.face), "paperE");
  o += g(P(taperRibbon([R(20, 0), R(130, 0), R(232, 0)], 6 * s, 2 * s, 8), c.deep), "paperCut");
  o += g(P(blob([R(-30, -16), R(10, -18), R(14, 18), R(-30, 16)]), c.face) + P(taperRibbon([R(-28, -6), R(-70, -30), R(-100, -40)], 4 * s, 2 * s, 6), c.deep) + P(taperRibbon([R(-28, 6), R(-70, 30), R(-100, 40)], 4 * s, 2 * s, 6), c.deep), "paperE");
  return o;
}
function kallima(x, y, s) {
  const c = K.kallima;
  const X = (u) => x + u * s, Y = (v) => y + v * s, pt = (u, v) => [X(u), Y(v)];
  let o = "";
  o += g(P(taperRibbon([pt(30, -150), pt(60, -230), pt(90, -280)], 5 * s, 3 * s, 6), "#3A2A20") + P(taperRibbon([pt(40, -150), pt(80, -220), pt(120, -260)], 5 * s, 3 * s, 6), "#3A2A20"), "paperFlat");
  // cánh khép: hình lá, mũi nhọn phía trước, đuôi nhọn phía sau dưới
  const wing = `M${r2(X(-150))} ${r2(Y(90))} C${r2(X(-170))} ${r2(Y(-40))} ${r2(X(-60))} ${r2(Y(-200))} ${r2(X(120))} ${r2(Y(-190))} C${r2(X(60))} ${r2(Y(-120))} ${r2(X(70))} ${r2(Y(-20))} ${r2(X(20))} ${r2(Y(40))} C${r2(X(-40))} ${r2(Y(80))} ${r2(X(-110))} ${r2(Y(80))} ${r2(X(-150))} ${r2(Y(90))} Z`;
  o += g(P(wing, c.face), "paperE");
  o += g(P(taperRibbon([pt(-146, 86), pt(-40, -40), pt(110, -186)], 9 * s, 3 * s, 10), c.deep), "paperCut");
  let vein = "";
  for (const [u, v, l] of [[-90, 20, 60], [-50, -30, 70], [-10, -80, 70], [30, -120, 60]]) vein += P(taperRibbon([pt(u, v), pt(u + l * 0.3, v + l * 0.4), pt(u + l * 0.5, v + l * 0.8)], 5 * s, 1.5 * s, 6), c.deep) + P(taperRibbon([pt(u, v), pt(u - l * 0.4, v - l * 0.2), pt(u - l * 0.7, v - l * 0.5)], 5 * s, 1.5 * s, 6), c.deep);
  o += g(vein, "paperCut");
  o += g(P(blob([pt(10, -170), pt(46, -170), pt(50, -130), pt(20, -120)]), "#4A3628"), "paperFlat");
  o += g(P(taperRibbon([pt(30, -120), pt(40, -60), pt(30, 0)], 5 * s, 3 * s, 6), "#3A2A20"), "paperCut");
  return o;
}

// ---------------------------------------------------------------------------
// THẰN LẰN nhìn nghiêng; lift: nhấc một chân trước và một chân sau khỏi cát
export function lizardLift(x, gy, s = 1, { dir = 1, c = K.lizard, lift = false, extra = false } = {}) {
  const L = mk(x, gy, s, dir);
  let o = "";
  const leg = (bx, by, up, far) => {
    const pts = up ? [[bx, by], [bx + 20, by - 50], [bx + 50, by - 70]] : [[bx, by], [bx + 24, by + 26], [bx + 40, -4]];
    return P(ribL(L, pts, 16, 9, 6), far ? c.deep : c.face) + P(blobL(L, up ? [[bx + 42, by - 80], [bx + 70, by - 78], [bx + 62, by - 60]] : [[bx + 30, -10], [bx + 62, -8], [bx + 56, 2], [bx + 26, 2]]), far ? c.deep : c.face);
  };
  o += g(leg(-80, -30, false, true) + leg(60, -34, lift, true), "paperFlat");
  o += g(P(ribL(L, [[-120, -30], [-240, -24], [-330, -10]], 34, 4, 12), c.face), "paperE");
  o += g(P(blobL(L, [[-140, -26], [-110, -60], [40, -70], [120, -54], [130, -26], [-20, -14]]), c.face), "paperE");
  let sp = "";
  for (let i = 0; i < 6; i++) sp += ellL(L, -110 + i * 38, -46, 8, 5, c.deep);
  o += g(sp, "paperCut");
  o += g(P(blobL(L, [[110, -60], [170, -66], [220, -40], [200, -22], [120, -24]]), c.face), "paperE");
  o += eye(L.X(176), L.Y(-46), 6 * s, { dir });
  o += g(leg(-110, -26, lift, false) + leg(40, -30, false, false), "paperE");
  if (extra) {
    // SK-154: một đôi chân phụ nhạt hơn, ngắn và tròn, như vừa mọc ra
    const pale = c3(mix(c.face, "#FFFFFF", 0.55), mix(c.deep, "#FFFFFF", 0.4), "#FFFFFF");
    const pl = (bx) => P(ribL(L, [[bx, -34], [bx + 12, 4], [bx + 24, 16]], 18, 11, 6), pale.face) + P(blobL(L, [[bx + 14, 6], [bx + 40, 8], [bx + 38, 20], [bx + 12, 20]]), pale.face);
    o += g(pl(-34) + pl(4), "paperE");
  }
  return o;
}
function beetleSmall(x, y, s) {
  return g(ell(x, y, 30 * s, 22 * s, K.beetle.face) + circ(x + 30 * s, y - 2 * s, 12 * s, K.beetle.deep), "paperE") +
    g(P(taperRibbon([[x, y - 22 * s], [x, y], [x, y + 22 * s]], 3 * s, 3 * s, 4), K.beetle.deep) + ell(x - 10 * s, y - 8 * s, 8 * s, 4 * s, K.beetle.light), "paperCut");
}
function dryLeaf(x, y, len, deg, c = K.dry) { return leaf(x, y, len, len * 0.32, deg, c); }

// ---------------------------------------------------------------------------
// ẾCH ngủ trong buồng bùn (cuộn mình, mắt nhắm)
function frogCurl(x, gy, s) {
  const L = mk(x, gy, s, 1);
  const c = K.frog;
  let o = g(P(blobL(L, [[-100, 0], [-110, -60], [-40, -110], [50, -100], [100, -50], [96, 0]]), c.face), "paperE");
  o += g(P(blobL(L, [[-110, -10], [-150, -30], [-120, -70], [-70, -50]]), c.deep) + P(blobL(L, [[40, -10], [100, -20], [110, 0], [40, 2]]), c.deep), "paperFlat");
  o += g(P(blobL(L, [[-30, -20], [40, -40], [80, -10], [0, 0]]), c.light), "paperCut");
  let sp = "";
  for (const [a, b] of [[-50, -80], [-10, -90], [20, -70], [-70, -50]]) sp += ellL(L, a, b, 10, 7, c.deep);
  o += g(sp, "paperCut");
  o += g(ellL(L, 60, -86, 18, 14, c.face), "paperE");
  o += eye(L.X(62), L.Y(-88), 8 * s, { closed: true });
  return o;
}

// ---------------------------------------------------------------------------
// CẢNH
const SANDCARD = (W, Hh, gy) => rect(-5, -5, W + 10, Hh + 10, V.cream) + g(P(smoothBand([[-20, gy + 20], [W * 0.3, gy - 10], [W * 0.7, gy + 10], [W + 20, gy - 6]], Hh + 20), K.sand.face), "paperE");
const ICECARD = (W, Hh, gy) => rect(-5, -5, W + 10, Hh + 10, V.cream) + g(P(smoothBand([[-20, gy + 10], [W * 0.4, gy - 10], [W + 20, gy + 6]], Hh + 20), K.ice.deep), "paperFlat") + g(P(smoothBand([[-20, gy + 22], [W * 0.4, gy + 4], [W + 20, gy + 18]], Hh + 20), K.ice.face), "paperE");

// w1: tảng băng trống trên biển sẫm (4:3)
function w1() { const { W, H: Hh } = Q43; return doc(W, Hh, seaBg(W, Hh, 430) + iceFloe(520, 560, 620, 120)); }
function w1opt(v) { const { W, H: Hh } = R45; return card(W, Hh, ICECARD(W, Hh, 820) + polarBear(360, 880, 1.0, { v: v === "big_ears" ? "ears" : v === "thin_fur" ? "thin" : v === "bare_skin" ? "bare" : "fat" })); }

// read_p2: gấu Bắc Cực trên băng (trái) – lạc đà trên cát (phải), hai nền nối nhau, không vạch chia (3:2)
function p2() {
  const { W, H: Hh } = R32;
  let s = rect(-5, -5, W + 10, Hh + 10, "#EFE6CF");
  s += g(P(smoothBand([[W * 0.42, 420], [W * 0.6, 380], [W * 0.8, 430], [W + 20, 400]], Hh + 20), K.sand.light), "paperFlat");
  s += g(P(smoothBand([[W * 0.38, 500], [W * 0.6, 470], [W * 0.85, 500], [W + 20, 480]], Hh + 20), K.sand.face), "paperE");
  s += g(P(smoothBand([[-20, 420], [W * 0.2, 400], [W * 0.4, 430], [W * 0.56, 470]], Hh + 20), K.ice.deep), "paperFlat");
  s += g(P(smoothBand([[-20, 480], [W * 0.25, 460], [W * 0.45, 490], [W * 0.54, 530]], Hh + 20), K.ice.face), "paperE");
  s += sunDisc(900, 90, 40);
  s += polarBear(240, 610, 0.68) + camel(800, 610, 0.85, { dir: -1 });
  return doc(W, Hh, s);
}
// think: mặt cắt đồi cát giữa trưa, hang dưới cát (khung tròn)
function think(k) {
  const { W, H: Hh } = R32;
  return roundWin(W, Hh, (cx, cy, r) => {
    const gy = cy - r * 0.1;
    let s = rect(cx - r - 5, cy - r - 5, r * 2 + 10, r * 2 + 10, "#F5E6BE");
    s += sunDisc(cx - r * 0.45, cy - r * 0.6, 34);
    s += g(P(smoothBand([[cx - r - 20, gy + 10], [cx - r * 0.3, gy - 40], [cx + r * 0.4, gy], [cx + r + 20, gy - 20]], cy + r + 20), K.sand.face), "paperE");
    s += g(P(smoothBand([[cx - r - 20, gy + 70], [cx, gy + 60], [cx + r + 20, gy + 74]], cy + r + 20), K.sandCut.face), "paperFlat");
    s += g(P(smoothBand([[cx - r - 20, gy + 170], [cx, gy + 160], [cx + r + 20, gy + 176]], cy + r + 20), K.sandCut.deep), "paperFlat");
    // hang: đường hầm + buồng
    const hx = cx - r * 0.38, hy = gy + 190;
    s += g(P(taperRibbon([[hx - 70, gy - 16], [hx - 40, gy + 80], [hx + 20, hy - 20]], 50, 46, 10), "#8E6A40"), "paperCut") + g(ell(hx + 60, hy, 110, 62, "#8E6A40"), "paperCut");
    if (k === "burrow") s += jerboa(hx + 60, hy + 54, 0.8, { pose: "curl" });
    if (k === "sun") { s += g(P(blob([[cx + 40, gy - 6], [cx + 70, gy - 70], [cx + 170, gy - 80], [cx + 210, gy - 10]]), K.rock.face), "paperE") + jerboa(cx + 120, gy - 64, 0.9, { pose: "sit" }); }
    if (k === "run") {
      let fp = "";
      for (let i = 0; i < 5; i++) fp += ell(cx - 150 + i * 44, gy - 4 + (i % 2) * 6, 10, 5, K.sand.deep);
      s += g(fp, "paperCut") + jerboa(cx + 150, gy - 6, 0.85, { pose: "run" });
    }
    return s;
  });
}
// read_p4: mặt cắt mùa khô: đất nứt nẻ, buồng bùn ẩm có ếch ngủ (3:2)
function p4() {
  const { W, H: Hh } = R32;
  let s = rect(-5, -5, W + 10, Hh + 10, "#F3E3BE") + sunDisc(880, 80, 44);
  const gy = 250;
  s += g(rect(-10, gy, W + 20, 60, "#C9A27A"), "paperE");
  const rand = rng(7);
  let cr = "";
  for (let i = 0; i < 12; i++) { const x = 30 + i * 84 + rand() * 30; cr += P(poly([[x - 6, gy], [x + 6, gy], [x + 2 + (rand() - 0.5) * 20, gy + 44 + rand() * 30], [x - 2, gy + 50]]), K.crack); }
  s += g(cr, "paperCut");
  s += g(rect(-10, gy + 56, W + 20, Hh, K.soil.face), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 200, Hh + 20, 8, 5), K.soil.deep), "paperFlat");
  s += g(ell(560, 470, 210, 120, K.mud.deep), "paperFlat") + g(ell(560, 476, 196, 106, K.mud.face), "paperCut");
  s += frogCurl(560, 540, 1.15);
  return doc(W, Hh, s);
}
// read_p5: ba thế hệ lạc đà đi thành hàng lúc hoàng hôn (3:2)
function p5() {
  const { W, H: Hh } = R32;
  let s = rect(-5, -5, W + 10, 180, K.dusk[0]) + rect(-5, 170, W + 10, 160, K.dusk[1]) + rect(-5, 320, W + 10, 200, K.dusk[2]);
  s += g(circ(950, 300, 64, "#F4D27A"), "paperCut");
  s += g(P(smoothBand([[-20, 440], [W * 0.3, 400], [W * 0.6, 450], [W + 20, 410]], Hh + 20), K.duskSand.light), "paperFlat");
  s += g(P(smoothBand([[-20, 560], [W * 0.4, 540], [W + 20, 570]], Hh + 20), K.duskSand.face), "paperE");
  s += camel(240, 600, 0.68, { c: K.camelOld }) + camel(560, 600, 0.6) + camel(830, 600, 0.42, { young: true });
  return doc(W, Hh, s);
}
// q2: cành lá, có bọ lá lẫn giữa (4:3)
function q2() {
  const { W, H: Hh } = Q43;
  let s = rect(-5, -5, W + 10, Hh + 10, "#DCE6D2");
  s += g(P(taperRibbon([[-20, 560], [300, 470], [640, 420], [1040, 300]], 34, 18, 16), K.twig), "paperE");
  const rand = rng(11);
  const leaves = [];
  for (let i = 0; i < 18; i++) { const t = i / 17; const bx = -10 + t * 1040, by = 560 - t * 260; leaves.push([bx + (rand() - 0.5) * 60, by + (rand() - 0.5) * 40, 170 + rand() * 60, (i % 2 ? -70 : 80) + (rand() - 0.5) * 60]); }
  for (const [x, y, l, d] of leaves.slice(0, 9)) s += leaf(x, y, l, l * 0.34, d, K.leaf);
  s += leafInsect(560, 300, 0.78, -40);
  for (const [x, y, l, d] of leaves.slice(9)) s += leaf(x, y, l, l * 0.34, d, K.leaf);
  return doc(W, Hh, s);
}
// vịt mẹ (mẹ = nâu, cao) và vịt con (vàng, tròn): thân + đầu + mỏ, hướng sang trái
function duck(x, gy, s = 1, mum = false) {
  const body = mum ? c3("#9A7650", "#7A5C3C", "#B58F66") : c3("#F2CF5C", "#D4AE3E", "#F8E08E");
  const bill = mum ? "#E0A53A" : "#E89A3A";
  let o = g(ell(x - 16 * s, gy - 4 * s, 14 * s, 4 * s, "#E0A53A") + ell(x + 12 * s, gy - 4 * s, 14 * s, 4 * s, "#E0A53A"), "paperFlat");
  const bw = (mum ? 110 : 90) * s, bh = (mum ? 70 : 64) * s;
  o += g(ell(x, gy - 26 * s - bh * 0.5, bw, bh, body.face), "paperE");
  o += g(P(blob([[x + bw * 0.7, gy - 26 * s - bh * 0.9], [x + bw * 1.1, gy - 26 * s - bh * 1.3], [x + bw * 1.0, gy - 26 * s - bh * 0.5]]), body.deep), "paperFlat");
  o += g(ell(x - bw * 0.1, gy - 26 * s - bh * 0.5, bw * 0.55, bh * 0.45, body.deep), "paperCut");
  const hx = x - bw * 0.84, hy = gy - 26 * s - bh * (mum ? 1.0 : 0.95), hr = (mum ? 38 : 34) * s;
  o += g(circ(hx, hy, hr, body.face), "paperE");
  o += g(P(blob([[hx - hr * 0.9, hy - hr * 0.1], [hx - hr * 1.9, hy + hr * 0.1], [hx - hr * 0.9, hy + hr * 0.5]]), bill), "paperCut");
  o += g(circ(hx - hr * 0.25, hy - hr * 0.2, Math.max(4, hr * 0.14), "#2A2522"), "paperCut");
  return o;
}
function q2opt(k) {
  const { W, H: Hh } = SQ;
  let s = rect(-5, -5, W + 10, Hh + 10, V.cream);
  if (k === "camouflage") {
    s += g(P(smoothBand([[-20, 640], [W / 2, 620], [W + 20, 640]], Hh + 20), "#C9A880"), "paperFlat");
    const rand = rng(3);
    for (let i = 0; i < 7; i++) s += dryLeaf(60 + rand() * 820, 700 + rand() * 260, 200 + rand() * 60, rand() * 360, i % 2 ? K.dry : K.dry2);
    s += kallima(520, 760, 1.25);
    s += dryLeaf(700, 900, 230, 200, K.dry2) + dryLeaf(260, 880, 240, -20, K.dry);
  } else if (k === "hump") {
    // SK-154: cận cảnh cái bướu trên lưng lạc đà (lông ngắn)
    const c = K.camel;
    s += camel(300, 1451, 2.2, {});
    let fur = ""; const rand = rng(8);
    for (let i = 0; i < 30; i++) { const fx = 40 + rand() * 600, fy = 700 + rand() * 250; fur += P(taperRibbon([[fx, fy], [fx + 12, fy - 20], [fx + 4, fy - 40]], 6, 1, 5), c.deep); }
    s += g(fur, "paperCut");
  } else if (k === "generation") {
    s += floorCream(W, 860) + duck(290, 800, 1.5, true) + duck(560, 810, 0.72) + duck(720, 810, 0.72) + duck(880, 810, 0.72);
  } else if (k === "behaviour") {
    s += g(P(smoothBand([[-20, 760], [300, 520], [620, 480], [W + 20, 620]], Hh + 20), K.sand.face), "paperE");
    s += g(ell(600, 720, 150, 90, "#7A5A34"), "paperCut");
    s += jerboa(470, 790, 1.9, { pose: "dig" });
    s += g(P(smoothBand([[-20, 800], [W / 2, 780], [W + 20, 800]], Hh + 20), K.sand.light), "paperFlat");
  } else {
    s += g(P(taperRibbon([[60, 700], [400, 620], [800, 560], [1000, 520]], 22, 10, 10), K.twig), "paperE");
    s += leaf(300, 650, 200, 70, 120, K.leaf) + leaf(760, 570, 210, 70, -60, K.leaf) + leaf(880, 540, 180, 60, 60, K.leaf);
    let b = "";
    for (const [x, y] of [[560, 640], [600, 660], [580, 700], [620, 700], [540, 680], [600, 740], [560, 726]]) b += circ(x, y, 26, K.berry.face);
    s += g(P(taperRibbon([[580, 600], [580, 640], [580, 690]], 6, 4, 6), K.twig), "paperFlat") + g(b, "paperE");
    let hl = ""; for (const [x, y] of [[552, 632], [592, 652], [572, 692], [612, 692]]) hl += circ(x, y, 7, K.berry.light);
    s += g(hl, "paperCut");
    s += songbird(430, 600, 2.1, { dir: 1 });
  }
  return doc(W, Hh, s);
}
// q3: thằn lằn nhấc hai chân trên cát nóng (4:3)
function q3() { const { W, H: Hh } = Q43; let s = rect(-5, -5, W + 10, Hh + 10, "#F5E6BE") + sunDisc(880, 100, 52) + dunes(W, Hh, 470, { seed: 5 }); s += lizardLift(560, 640, 1.3, { lift: true }); return doc(W, Hh, s); }
function q3opt(k) {
  const { W, H: Hh } = R45;
  let s = rect(-5, -5, W + 10, Hh + 10, V.cream);
  if (k === "behaviour") {
    s += ICECARD(W, Hh, 820);
    const ps = [[250, 900, 380], [560, 900, 390], [380, 960, 410], [640, 970, 380]];
    for (const [x, y, h] of ps) s += penguin(x, y, h) + g(ell(x + h * 0.06, y - h * 0.76, h * 0.07, h * 0.05, "#E9B23A"), "paperCut");
    const rand = rng(6);
    let fl = ""; for (let i = 0; i < 24; i++) fl += circ(rand() * W, rand() * 760, 6 + rand() * 6, "#D9E2E4");
    s += g(fl, "paperCut");
    let w = ""; for (let i = 0; i < 5; i++) { const y = 140 + i * 120; w += P(taperRibbon([[60, y], [400, y - 20], [760, y + 10]], 3, 8, 10), "#DCE4E6"); }
    s += g(w, "paperCut");
  } else if (k === "body") {
    s += g(P(smoothBand([[-20, 800], [W / 2, 776], [W + 20, 800]], Hh + 20), K.sand.face), "paperE");
    const c = K.camel;
    s += g(P(taperRibbon([[420, -20], [416, 260], [410, 520], [410, 640]], 170, 120, 12), c.face), "paperE");
        // bàn chân rộng: hai ngón tròn trên một đệm dày
    s += g(P(blob([[150, 860], [170, 700], [300, 620], [520, 620], [650, 700], [680, 860]]), c.face), "paperE");
    s += g(P(taperRibbon([[415, 600], [415, 720], [415, 836]], 18, 8, 6), c.deep), "paperCut");
    s += g(ell(290, 800, 110, 36, c.light) + ell(540, 800, 110, 36, c.light), "paperCut"); // đệm ngón
    s += g(P(blob([[130, 880], [150, 830], [680, 830], [700, 884]]), K.pad), "paperFlat");
    let rp = ""; for (let i = 0; i < 5; i++) rp += P(taperRibbon([[60 + i * 160, 950 + (i % 2) * 30], [120 + i * 160, 942 + (i % 2) * 30], [180 + i * 160, 950 + (i % 2) * 30]], 6, 2, 6), K.sand.deep);
    s += g(rp, "paperCut");
  } else if (k === "camouflage") {
    const b = K.bark;
    s += g(rect(150, -20, 520, Hh + 40, b.face), "paperE");
    let st = ""; const rand = rng(9);
    for (let i = 0; i < 12; i++) { const x = 170 + rand() * 480; st += P(taperRibbon([[x, -10], [x + (rand() - 0.5) * 20, 500], [x + (rand() - 0.5) * 30, Hh + 10]], 12 + rand() * 10, 6, 12), i % 2 ? b.deep : b.light); }
    s += g(st, "paperCut");
    s += g(P(taperRibbon([[640, 640], [760, 600], [840, 560]], 40, 20, 8), b.deep), "paperE");
    s += owl(460, 650, 1.55);
  } else if (k === "grew") {
    s += SANDCARD(W, Hh, 700);
    s += lizardLift(480, 840, 1.4, { lift: false, extra: true });
  } else {
    s += g(P(smoothBand([[-20, 640], [W / 2, 620], [W + 20, 640]], Hh + 20), "#C9A880"), "paperFlat");
    s += dryLeaf(540, 700, 250, -14, K.dry);
    s += beetleSmall(660, 664, 1.5);
    s += lizardLift(340, 730, 1.0, { c: K.lizardGreen });
  }
  return doc(W, Hh, s);
}
// q4: lãnh nguyên tuyết (4:3)
function q4() { const { W, H: Hh } = Q43; return doc(W, Hh, tundra(W, Hh, 470)); }
function q4opt(k) {
  const { W, H: Hh } = R45;
  let s = rect(-5, -5, W + 10, Hh + 10, V.cream);
  if (k === "thick_fur") s += floorCream(W, 880) + muskOx(360, 890, 1.15);
  else if (k === "blubber") s += ICECARD(W, Hh, 760) + walrus(390, 860, 1.2);
  else if (k === "small_ears") s += floorCream(W, 900) + pika(410, 900, 1.5);
  else if (k === "huge_ears") s += SANDCARD(W, Hh, 860) + jackrabbit(380, 900, 1.25);
  else s += SANDCARD(W, Hh, 860) + antelope(400, 900, 520);
  return doc(W, Hh, s);
}
// q5: gấu Bắc Cực trên đồi cát nóng (4:3) + bốn lựa chọn (4:5)
function q5() { const { W, H: Hh } = Q43; let s = rect(-5, -5, W + 10, Hh + 10, "#F5E2B2") + sunDisc(860, 110, 64) + dunes(W, Hh, 450, { seed: 8 }); s += polarBear(400, 640, 0.95, { tongue: true }); return doc(W, Hh, s); }
function q5opt(k) {
  const { W, H: Hh } = R45;
  let s = rect(-5, -5, W + 10, Hh + 10, V.cream);
  if (k === "heat") {
    let ht = ""; const rand = rng(4);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = 330, cx = 410, cy = 560; const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0 * 0.9; const x1 = cx + Math.cos(a + 0.18) * (r0 + 60), y1 = cy + Math.sin(a + 0.18) * (r0 + 60) * 0.9; ht += P(taperRibbon([[x0, y0], [(x0 + x1) / 2 + (rand() - 0.5) * 30, (y0 + y1) / 2], [x1, y1]], 14, 4, 8), K.heat[i % 3]); }
    s += g(ht, "paperFlat") + floorCream(W, 860) + polarBear(360, 840, 1.0, { cut: true });
  } else if (k === "grow_thin") s += SANDCARD(W, Hh, 820) + polarBear(360, 880, 1.0, { v: "short" });
  else if (k === "hump") s += SANDCARD(W, Hh, 780) + polarBear(210, 880, 0.55) + camel(620, 880, 0.55, { dir: -1 });
  else if (k === "hide") s += rect(-5, -5, W + 10, 760, "#F5E2B2") + dunes(W, Hh, 640, { seed: 2, ripples: false }) + polarBear(360, 900, 1.0);
  else s += ICECARD(W, Hh, 720) + rect(-5, 900, W + 10, 140, K.sea.face) + seal(430, 860, 1.25);
  return doc(W, Hh, s);
}
// câu hỏi mở: sa mạc chiều tà, cửa hang nhỏ (5:2)
function openQ() {
  const { W, H: Hh } = R52;
  let s = rect(-5, -5, W + 10, 140, K.dusk[0]) + rect(-5, 130, W + 10, 120, K.dusk[1]) + rect(-5, 240, W + 10, 200, K.dusk[2]);
  s += g(circ(820, 270, 50, "#F4D27A"), "paperCut");
  s += g(P(smoothBand([[-20, 280], [W * 0.25, 220], [W * 0.5, 270], [W * 0.75, 230], [W + 20, 270]], Hh + 20), K.duskSand.light), "paperFlat");
  s += g(P(smoothBand([[-20, 340], [W * 0.3, 300], [W * 0.6, 345], [W + 20, 320]], Hh + 20), K.duskSand.face), "paperE");
  s += g(ell(470, 334, 34, 20, "#6E4A2A"), "paperCut");
  s += dryShrub(200, 330, 70, { seed: 3 }) + dryShrub(700, 340, 60, { seed: 6 }) + dryShrub(920, 330, 50, { seed: 9 });
  return doc(W, Hh, s);
}

export const jobs = [
  [`${L3}.w1`, w1],
  [`${L3}.w1.w1_fur_fat`, () => w1opt("fur_fat")],
  [`${L3}.w1.w1_big_ears`, () => w1opt("big_ears")],
  [`${L3}.w1.w1_thin_fur`, () => w1opt("thin_fur")],
  [`${L3}.w1.w1_bare_skin`, () => w1opt("bare_skin")],
  [`${L3}.learn.read.read_p2`, p2],
  [`${L3}.learn.read.read_p4`, p4],
  [`${L3}.learn.read.read_p5`, p5],
  [`${L3}.learn.read.read_think_burrow`, () => think("burrow")],
  [`${L3}.learn.read.read_think_sun`, () => think("sun")],
  [`${L3}.learn.read.read_think_run`, () => think("run")],
  [`${L3}.arrange.arrange_arctic`, () => foxCard("arctic")],
  [`${L3}.arrange.arrange_red`, () => foxCard("red")],
  [`${L3}.arrange.arrange_kit`, () => foxCard("kit")],
  [`${L3}.arrange.arrange_fennec`, () => foxCard("fennec")],
  [`${L3}.q2`, q2],
  [`${L3}.q2.q2_camouflage`, () => q2opt("camouflage")],
  [`${L3}.q2.q2_burrow`, () => q2opt("behaviour")],
  [`${L3}.q2.q2_hump`, () => q2opt("hump")],
  [`${L3}.q2.q2_generation`, () => q2opt("generation")],
  [`${L3}.q3`, q3],
  [`${L3}.q3.q3_behaviour`, () => q3opt("behaviour")],
  [`${L3}.q3.q3_body`, () => q3opt("body")],
  [`${L3}.q3.q3_camouflage`, () => q3opt("camouflage")],
  [`${L3}.q3.q3_grew`, () => q3opt("grew")],
  [`${L3}.q4`, q4],
  [`${L3}.q4.q4_thick_fur`, () => q4opt("thick_fur")],
  [`${L3}.q4.q4_fat`, () => q4opt("blubber")],
  [`${L3}.q4.q4_small_ears`, () => q4opt("small_ears")],
  [`${L3}.q4.q4_huge_ears`, () => q4opt("huge_ears")],
  [`${L3}.q4.q4_thin_fur`, () => q4opt("thin_fur")],
  [`${L3}.q5`, q5],
  [`${L3}.q5.q5_heat`, () => q5opt("heat")],
  [`${L3}.q5.q5_grow_thin`, () => q5opt("grow_thin")],
  [`${L3}.q5.q5_hide`, () => q5opt("hide")],
  [`${L3}.q5.q5_hump`, () => q5opt("hump")],
  [`${L3}.open_response.open`, openQ],
];
if (!process.env.SK_NO_RUN) await run(jobs);
