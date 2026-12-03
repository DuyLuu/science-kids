// SK-097 (designer 1, 03/12): hình giấy cắt bài 1 "Âm thanh sinh ra từ rung động"
// (content/discoverer/am-thanh-quanh-ta/01-am-thanh-sinh-ra-tu-rung-dong.md), câu q4 xếp thứ tự, bốn thẻ dọc 768×1024.
// Một cảnh: đồng cỏ ngày, một bông hoa vàng ở dưới, một con ong.
// - q4_fly: ong ở góc trên bay tới, cánh nhòe (bốn lớp giấy mờ), ba vòng cung vàng hoè mỗi bên;
// - q4_hover: ong bay đứng ngay trên hoa, cánh nhòe, hai vòng cung mỗi bên;
// - q4_land: ong vừa chạm nhuỵ, cánh hơi nhòe (hai lớp), không vòng;
// - q4_still: ong đậu yên, cánh xếp gọn trên lưng, rõ nét, không vòng.
// Hình câu q4 là ảnh mượn (app ẩn), không vẽ.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai1.mjs [--repo] [lọc]
import { CARD, K, T, C, doc, g, P, rect, circ, ell, at, tornBand, hedgeRow, leaf, taperRibbon, soundRings, wingBlur, run } from "./kit14.mjs";

const L = "am-thanh-sinh-ra-tu-rung-dong";

/** Bông hoa vàng (kiểu cúc): thân cong có hai lá, hai vòng cánh, nhuỵ nâu. Trả về { svg, head: [x, y, r] }. */
function yellowFlower(x, base, h, r) {
  const top = [x + 8, base - h];
  const pts = [[x, base + 6], [x - 6, base - h * 0.35], [x + 6, base - h * 0.7], top];
  let svg = g(P(taperRibbon(pts, 16, 11), K.stem), "paperFlat");
  svg += leaf(x - 4, base - h * 0.3, 205, h * 0.3, h * 0.09, { col: K.stem, deep: K.stemDeep });
  svg += leaf(x + 2, base - h * 0.5, -28, h * 0.28, h * 0.085, { col: K.stem, deep: K.stemDeep });
  const [hx, hy] = top;
  let back = "", front = "";
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i;
    const [px, py] = at(hx, hy, r * 0.62, a);
    back += ell(px, py + 4, r * 0.46, r * 0.17, K.petalDeep, ` transform="rotate(${a} ${px} ${py + 4})"`);
    const [qx, qy] = at(hx, hy, r * 0.56, a + 360 / n / 2);
    front += ell(qx, qy, r * 0.42, r * 0.15, i % 3 ? K.petal : K.petalLight, ` transform="rotate(${a + 360 / n / 2} ${qx} ${qy})"`);
  }
  // hoa nhìn hơi chếch: nén dọc
  const squash = (s) => `<g transform="translate(0 ${hy * 0.35}) scale(1 0.65)">${s}</g>`;
  svg += g(squash(back), "paperE") + g(squash(front), "paperFlat");
  svg += g(ell(hx, hy, r * 0.3, r * 0.21, K.flowerMid) + ell(hx - r * 0.06, hy - r * 0.05, r * 0.16, r * 0.1, mix2()), "paperFlat");
  return { svg, head: [hx, hy, r] };
}
const mix2 = () => "#8E6A48";

/**
 * Ong mật nhìn nghiêng, đầu về dir (1 = phải). (x, y) tâm thân; s cỡ (1 ≈ thân dài 150).
 * wings: "blur" (nhòe, bốn lớp) | "slight" (hơi nhòe, hai lớp) | "folded" (xếp gọn trên lưng). legsDown: chân duỗi xuống (đậu).
 */
function honeybee(x, y, s = 1, { dir = 1, wings = "blur", rot = 0 } = {}) {
  const X = (dx) => dir * dx * s, Y = (dy) => dy * s;
  let legs = "";
  for (const lx of [-14, 8, 28]) legs += ell(X(lx), Y(34), 4 * s, 18 * s, K.beeHead, ` transform="rotate(${dir * 14} ${X(lx)} ${Y(34)})"`);
  // bụng (ba dải vàng hoè), ngực, đầu
  let body = ell(X(-34), Y(0), 52 * s, 34 * s, K.bee);
  let bands = "";
  for (const bx of [-62, -38, -14]) bands += ell(X(bx), Y(0), 9 * s, 31 * s, K.beeBand);
  const tail = ell(X(-84), Y(2), 10 * s, 8 * s, K.beeHead);
  const thorax = circ(X(22), Y(-4), 30 * s, K.bee);
  const fuzz = circ(X(22), Y(-10), 20 * s, "#8E6A48");
  const head = circ(X(56), Y(2), 22 * s, K.beeHead);
  const eye = ell(X(60), Y(-4), 7 * s, 10 * s, "#3A3029");
  const ant = ell(X(66), Y(-28), 3 * s, 16 * s, K.beeHead, ` transform="rotate(${dir * 30} ${X(66)} ${Y(-28)})"`);
  let w = "";
  if (wings === "blur") w = wingBlur(X(14), Y(-26), 92 * s, 40 * s, dir > 0 ? -110 : -70, { n: 4, fan: 70, op: 0.4 }) + wingBlur(X(8), Y(-24), 80 * s, 34 * s, dir > 0 ? -150 : -30, { n: 3, fan: 50, op: 0.34 });
  else if (wings === "slight") w = wingBlur(X(10), Y(-26), 88 * s, 36 * s, dir > 0 ? -140 : -40, { n: 2, fan: 16, op: 0.55 });
  else w = g(ell(X(-20), Y(-30), 58 * s, 16 * s, K.wing, ` opacity="0.82" transform="rotate(${dir * 8} ${X(-20)} ${Y(-30)})"`) + ell(X(-30), Y(-24), 50 * s, 13 * s, K.wing, ` opacity="0.7" transform="rotate(${dir * 4} ${X(-30)} ${Y(-24)})"`), "paperFlat");
  const tf = ` transform="translate(${x} ${y}) rotate(${rot})"`;
  return `<g${tf}>${g(legs, "paperCut")}${g(body + bands + tail, "paperE")}${g(thorax + fuzz, "paperFlat")}${g(head + ant, "paperFlat")}${g(eye, "paperCut")}${w}</g>`;
}

function meadow(W, H, G, seed = 5) {
  let s = rect(0, 0, W, H, K.sky);
  s += hedgeRow(-30, W + 30, G - 30, 44, seed);
  s += g(P(tornBand(-10, W + 10, G - 34, H + 10, 4, seed + 1, 80), K.grassTop), "paperFlat");
  s += g(P(tornBand(-10, W + 10, G + 60, H + 10, 5, seed + 2, 70), K.grass));
  let tufts = "";
  for (let i = 0; i < 8; i++) {
    const x = (W / 8) * (i + 0.5) + ((i * 37) % 23) - 11, y = G + 130 + ((i * 53) % 90);
    tufts += P(`M${x - 14} ${y} L${x - 4} ${y - 34} L${x} ${y} Z M${x - 2} ${y} L${x + 8} ${y - 44} L${x + 12} ${y} Z M${x + 10} ${y} L${x + 24} ${y - 28} L${x + 22} ${y} Z`, K.grassDeep);
  }
  return s + g(tufts, "paperCut");
}

function card(mode) {
  const { W, H } = CARD;
  let b = meadow(W, H, 560);
  const fl = yellowFlower(400, H + 10, 420, 130);
  b += fl.svg;
  const [hx, hy] = fl.head;
  const rings = (cx, cy, n) => soundRings({ cx, cy, dir: 0, span: 64, r0: 128, n, gap: 34, w: 12, fade: [1, 0.6], both: true });
  if (mode === "fly") {
    const bx = 270, by = 260;
    b += rings(bx, by, 3);
    b += honeybee(bx, by, 1.4, { dir: 1, wings: "blur", rot: 18 });
  } else if (mode === "hover") {
    const bx = hx - 10, by = hy - 220;
    b += rings(bx, by, 2);
    b += honeybee(bx, by, 1.4, { dir: 1, wings: "blur", rot: 4 });
  } else if (mode === "land") {
    b += honeybee(hx - 8, hy - 62, 1.4, { dir: 1, wings: "slight", rot: 0 });
  } else {
    b += honeybee(hx - 8, hy - 62, 1.4, { dir: 1, wings: "folded", rot: 0 });
  }
  return doc(W, H, b);
}

const jobs = ["fly", "hover", "land", "still"].map((m) => [`${L}.q4.q4_${m}`, () => card(m)]);
await run(jobs, "sk097-b1");
