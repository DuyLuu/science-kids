// SK-108 (designer 2, 05/12): hình giấy cắt bài 7 "Sinh vật thay đổi qua thời gian"
// (content/scientist/lich-su-trai-dat-va-su-song/07-sinh-vat-thay-doi-qua-thoi-gian.md, brief "[hình vẽ]"; mảnh riêng ở kit57.mjs).
// Luật riêng bài 7: không mũi tên, không cây phát sinh, không "thang tiến hoá" một đường thẳng (chuỗi ngựa, cá voi là ba
// khung rời ngang hàng, không nối); không khỉ biến thành người; không cảnh săn; không xương lộ ngoài hoá thạch trong đá.
// Tổ tiên ngựa (Eohippus, Merychippus), Pakicetus, Ambulocetus vẽ theo dáng chung của tranh phục dựng khoa học, không chép.
// Khung read_paragraph là 3:2 nên các mẫu "khung dọc 0,8 xếp trên dưới" của brief vẽ thành ba khung ngang hàng (ghi ở ticket).
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai7.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, T, F, E, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, docLight, roundWin,
  lay, sunPaper, cloudP, iceRange, snowDots, woollyMammoth, horse, pakicetus, ambulocetus, humpback, M, sauropod,
  treeFern, fernBush, trilobite, stromatolite, sponge, jellyfish, fishFossil, chopper, flakesBits, run,
} from "./kit57.mjs";
import { cliff } from "./kit14.mjs";
import { cat, kitten } from "../vong-doi-va-sinh-san/kit14.mjs";
import { wildcat } from "../da-dang-su-song/kit14.mjs";

const L7 = "sinh-vat-thay-doi-qua-thoi-gian";
const cc = (face) => ({ face, deep: mix(face, "#2E2118", 0.22), light: mix(face, "#FFFFFF", 0.3) });
let CLIPN = 0;
/** Khung bo góc (giấy lõm viền) chứa cảnh vẽ bằng inner(x, y, w, h). */
function win(x, y, w, h, inner, { rx = 22, rim = T.giay_lom } = {}) {
  const id = `w7c${++CLIPN}`;
  return gD(rect(x - 8, y - 8, w + 16, h + 16, rim, ` rx="${rx + 6}"`), "paperLift")
    + `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}"/></clipPath></defs>`
    + `<g clip-path="url(#${id})">${inner(x, y, w, h)}</g>`;
}
/** Thẻ vuông nền kem với khung cảnh bo góc giữa thẻ (sáu thẻ Chơi, ba thẻ q2, bốn thẻ q3). */
const storyCard = (inner) => card(SQ.W, SQ.H, win(70, 70, SQ.W - 140, SQ.H - 140, inner, { rx: 28 }));
const tr = (x, y, d) => `<g transform="translate(${r2(x)} ${r2(y)})">${d}</g>`;

// ---------------------------------------------------------------------------
// Nền
/** Đồng cỏ xanh: trời, đồi xa, cỏ. */
function meadow(x, y, w, h, { gy = 0.55, seed = 3, sun = false, hills = true } = {}) {
  const G = y + h * gy;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.sky);
  if (sun) s += sunPaper(x + w * 0.82, y + h * 0.18, h * 0.07, { pale: true });
  if (hills) s += gD(pD(tornBand(x - 20, x + w + 20, G - h * 0.07, y + h + 20, 4, seed), "#A9B97E"), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, G, y + h + 20, 6, seed + 1), F.grassGreen.deep), "paperFlat");
  s += gD(pD(tornBand(x - 20, x + w + 20, G + 6, y + h + 20, 5, seed + 2), F.grassGreen.face), "paperCut");
  s += gD(pD(tornBand(x - 20, x + w + 20, G + (y + h - G) * 0.5, y + h + 20, 5, seed + 3), F.grassGreen.light, ' opacity="0.45"'), "paperCut");
  return s;
}
/** Lá rừng to (giấy cắt): lá bầu dục có gân sáng. */
function leaf(x, y, L, rot, col) {
  const d = blob([[x, y], [x + L * 0.3, y - L * 0.22], [x + L * 0.75, y - L * 0.16], [x + L, y], [x + L * 0.72, y + L * 0.17], [x + L * 0.3, y + L * 0.2]]);
  return `<g transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})">${gD(pD(d, col.deep), "paperFlat")}${gD(pD(d, col.face, ' transform="translate(-2 -3)"'), "paperCut")}${gD(pD(poly([[x + L * 0.06, y - 2], [x + L * 0.9, y - 1], [x + L * 0.9, y + 2], [x + L * 0.06, y + 3]]), col.light, ' opacity="0.7"'), "paperCut")}</g>`;
}
const LEAVES = [cc("#5F7F3F"), cc("#4E6E3A"), cc("#7C9550"), cc("#6A8A48")];
/** Rừng ẩm thấp (thời tổ tiên ngựa): nền xanh tối dịu, thân cây, lá to hai phía, đất lá mục. */
function forest(x, y, w, h, { gy = 0.78, seed = 5, front = true } = {}) {
  const G = y + h * gy, rand = rng(seed);
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C9D6B4");
  let tk = "";
  for (let i = 0; i < 4; i++) { const tx = x + w * (0.1 + i * 0.27 + rand() * 0.06), tw = w * 0.035; tk += rect(tx, y - 5, tw, G - y + 5, "#9C8466"); }
  s += gD(tk, "paperFlat");
  let bg = "";
  for (let i = 0; i < 14; i++) bg += leaf(x + rand() * w, y + rand() * (G - y) * 0.7, h * (0.16 + rand() * 0.1), rand() * 360, cc("#93A97A"));
  s += bg;
  s += gD(pD(tornBand(x - 20, x + w + 20, G - 6, y + h + 20, 5, seed), "#6E5A40"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, G + 2, y + h + 20, 5, seed + 1), "#8A7254"), "paperCut");
  let lit = "";
  for (let i = 0; i < 10; i++) lit += ell(x + rand() * w, G + 10 + rand() * (y + h - G - 16), h * 0.03, h * 0.012, rand() > 0.5 ? "#A98A5E" : "#6E8A4C");
  s += gD(lit, "paperCut");
  if (front) {
    s += leaf(x - w * 0.04, y + h * 0.9, h * 0.32, -40, LEAVES[0]) + leaf(x + w * 0.02, y + h * 0.96, h * 0.26, -70, LEAVES[2]);
    s += leaf(x + w * 1.04, y + h * 0.88, h * 0.3, 215, LEAVES[1]) + leaf(x + w, y + h * 0.98, h * 0.24, 250, LEAVES[3]);
  }
  return s;
}
/** Rừng thưa có cỏ (thời ngựa cổ cỡ dê). */
function openWood(x, y, w, h, { gy = 0.72, seed = 7 } = {}) {
  const G = y + h * gy;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.skyWarm);
  s += gD(pD(tornBand(x - 20, x + w + 20, G - h * 0.05, y + h + 20, 4, seed), "#B9B27A"), "paperFlat");
  const tx = x + w * 0.82, base = G - h * 0.02;
  s += gD(rect(tx - w * 0.025, base - h * 0.42, w * 0.05, h * 0.42, "#7E6448"), "paperFlat");
  s += gD(ell(tx, base - h * 0.48, w * 0.2, h * 0.13, "#6E8A4C"), "paperE") + gD(ell(tx - w * 0.03, base - h * 0.52, w * 0.15, h * 0.08, "#86A260"), "paperCut");
  s += gD(pD(tornBand(x - 20, x + w + 20, G, y + h + 20, 6, seed + 1), "#9AA25E"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, G + 6, y + h + 20, 5, seed + 2), "#B3B872"), "paperCut");
  return s;
}
/** Bờ đá bên dòng nước (Pakicetus): trời, nước nông bên phải, bờ đá trái. */
function rockyBank(x, y, w, h, { seed = 4, waterFrom = 0.58 } = {}) {
  const G = y + h * 0.7;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.skyWarm);
  s += gD(rect(x - 5, G - h * 0.02, w + 10, h, F.seaPale.deep), "paperFlat") + gD(rect(x - 5, G + 6, w + 10, h, F.seaPale.face), "paperCut");
  let wv = "";
  for (let i = 0; i < 4; i++) wv += ell(x + w * (0.66 + (i % 2) * 0.16), G + h * (0.06 + i * 0.05), w * 0.07, h * 0.008, F.seaPale.light);
  s += gD(wv, "paperCut");
  const bank = blob([[x - 20, y + h + 20], [x - 20, G - h * 0.06], [x + w * 0.2, G - h * 0.09], [x + w * waterFrom, G - h * 0.05], [x + w * (waterFrom + 0.08), G + h * 0.08], [x + w * (waterFrom + 0.04), y + h + 20]]);
  s += lay(bank, F.rockWarm);
  const rand = rng(seed);
  let st = "";
  for (let i = 0; i < 6; i++) st += ell(x + w * (0.05 + rand() * 0.5), G + h * (0.04 + rand() * 0.2), w * (0.03 + rand() * 0.03), h * 0.02, F.rockWarm.light);
  s += gD(st, "paperCut");
  return { s, gy: G - h * 0.065 };
}
/** Nước nông ven bờ nhìn ngang (Ambulocetus bơi). */
function shallows(x, y, w, h, { seed = 6 } = {}) {
  const S = y + h * 0.28;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.skyWarm);
  s += gD(rect(x - 5, S, w + 10, h, F.seaPale.deep), "paperFlat") + gD(rect(x - 5, S + 8, w + 10, h, F.seaPale.face), "paperCut");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.86, y + h + 20, 5, seed), F.sandBeach.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.89, y + h + 20, 4, seed + 1), F.sandBeach.face), "paperCut");
  const rand = rng(seed);
  let wv = "";
  for (let i = 0; i < 5; i++) wv += ell(x + rand() * w, S + h * (0.08 + rand() * 0.45), w * 0.06, h * 0.008, F.seaPale.light);
  s += gD(wv, "paperCut");
  // cỏ nước
  let wd = "";
  for (let i = 0; i < 5; i++) { const wx = x + w * (0.08 + i * 0.21), wh = h * (0.12 + rand() * 0.08); wd += poly([[wx - 6, y + h * 0.9], [wx - 2, y + h * 0.9 - wh], [wx + 3, y + h * 0.9 - wh * 0.6], [wx + 6, y + h * 0.9]]); }
  s += gD(pD(wd, "#6E8A5A"), "paperCut");
  return s;
}
/** Biển khơi xanh (cá voi). */
function openSea(x, y, w, h, { seed = 8, surface = 0.14 } = {}) {
  const S = y + h * surface;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.sky);
  s += gD(rect(x - 5, S, w + 10, h, F.sea.deep), "paperFlat") + gD(rect(x - 5, S + 8, w + 10, h, F.sea.face), "paperCut");
  s += gD(rect(x - 5, S + (y + h - S) * 0.62, w + 10, h, mix(F.sea.deep, "#2E4A6E", 0.35), ' opacity="0.45"'), "paperCut");
  const rand = rng(seed);
  let b = "";
  for (let i = 0; i < 7; i++) b += cD(x + rand() * w, S + 20 + rand() * (y + h - S - 40), 3 + rand() * 4, F.sea.light, ' opacity="0.7"');
  s += gD(b, "paperCut");
  return s;
}
/** Đồng cỏ tuyết gần băng. */
function snowSteppe(x, y, w, h, { gy = 0.56, seed = 4 } = {}) {
  const G = y + h * gy;
  let s = rect(x - 5, y - 5, w + 10, h + 10, F.skyCold);
  s += tr(x, 0, iceRange(w, G - h * 0.18, h * 0.2, { seed }));
  s += gD(pD(tornBand(x - 20, x + w + 20, G - 8, y + h + 20, 7, seed), F.steppe.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, G, y + h + 20, 6, seed + 1), F.steppe.face), "paperCut");
  s += snowDots(x, x + w, G + 12, y + h - 10, 14, { seed: seed + 5, r: w / 60 });
  return s;
}

// ---------------------------------------------------------------------------
// Hoá thạch bộ xương con thú nhỏ bốn chân trong đá (nhìn nghiêng quay phải). s = 1 dài ~300.
const segPath = (x1, y1, x2, y2, w) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * w / 2, ny = (dx / L) * w / 2;
  return poly([[x1 + nx, y1 + ny], [x2 + nx * 0.8, y2 + ny * 0.8], [x2 - nx * 0.8, y2 - ny * 0.8], [x1 - nx, y1 - ny]]);
};
/** Vẽ mảnh xương: d (path) + circs [[x, y, r]] hai lớp (deep lệch dưới, face). */
function boneDraw(d, circs, col, off = 3) {
  const cs = (c) => circs.map(([x, y, r]) => cD(x, y, r, c)).join("");
  return gD(`<g transform="translate(${off * 0.7} ${off})">${pD(d, col.deep)}${cs(col.deep)}</g>` + pD(d, col.face) + cs(col.face), "paperCut");
}
function skel(x, y, s, { legK = 1, stretch = false, col = { face: "#EADFC4", deep: "#B5A27E" }, dir = 1, tailK = 1 } = {}) {
  const X = (v) => x + dir * v * s, Y = (v) => y + v * s;
  let d = "";
  const circs = [];
  // cột sống hơi cong
  for (let i = 0; i < 10; i++) { const t = i / 9; circs.push([X(-90 + t * 160), Y(-Math.sin(t * Math.PI) * 10), 8 * s]); }
  for (let i = 0; i < 9; i++) { const t = i / 8; circs.push([X(-100 - t * 90 * tailK), Y(t * 26), (7 - t * 4) * s]); }
  // sườn
  for (let i = 0; i < 6; i++) { const rx = -40 + i * 15; d += segPath(X(rx), Y(-4 - Math.sin(((rx + 90) / 160) * Math.PI) * 8), X(rx - 6), Y(34), 6 * s); }
  // sọ
  d += blob([[X(66), Y(-14)], [X(92), Y(-26)], [X(140), Y(-10)], [X(146), Y(2)], [X(110), Y(8)], [X(70), Y(8)]]);
  // chân
  const leg = (hx, back) => {
    const k = legK, a = stretch ? (back ? -34 : 34) : back ? -6 : 8;
    const kx = hx + a * 0.5, ky = 44 * k, fx = hx + a, fy = 88 * k;
    return segPath(X(hx), Y(4), X(kx), Y(ky), 11 * s) + segPath(X(kx), Y(ky), X(fx), Y(fy), 9 * s) + segPath(X(fx), Y(fy), X(fx + 16), Y(fy + 4), 7 * s);
  };
  d += leg(-74, true) + leg(48, false);
  d += blob([[X(-100), Y(0)], [X(-78), Y(-14)], [X(-56), Y(0)], [X(-78), Y(14)]]); // hông
  return boneDraw(d, circs, col, 2.5) + gD(cD(X(118), Y(-8), 5 * s, col.deep), "paperCut");
}
/** Lớp đá ngang trong khung (cho q5): layers từ trên xuống [{col, t}], trả { s, mids }. */
function rockBands(x, y, w, h, cols, { seed = 3, sky = true } = {}) {
  const tot = cols.reduce((a, c) => a + (c.t ?? 1), 0);
  let s = "", acc = 0;
  const mids = [];
  const rand = rng(seed);
  cols.forEach((c, i) => {
    const t = c.t ?? 1, y0 = y + (acc / tot) * h, y1 = y + ((acc + t) / tot) * h;
    acc += t;
    const pts = [[x - 20, y + h + 20]];
    for (let k = 0; k <= 8; k++) pts.push([x - 20 + ((w + 40) * k) / 8, y0 + Math.sin(k * 1.1 + i * 2) * 5 + (rand() - 0.5) * 4]);
    pts.push([x + w + 20, y + h + 20]);
    s += gD(pD(poly(pts), c.col.deep), "paperFlat") + gD(pD(poly(pts.map(([a, b], j) => [a, j === 0 || j === pts.length - 1 ? b : b + 6])), c.col.face), "paperCut");
    let v = "";
    for (let k = 0; k < 4; k++) v += ell(x + rand() * w, y0 + (y1 - y0) * (0.3 + rand() * 0.5), w * (0.05 + rand() * 0.05), (y1 - y0) * 0.04, c.col.light, ' opacity="0.6"');
    s += gD(v, "paperCut");
    mids.push((y0 + y1) / 2 + 4);
  });
  return { s, mids };
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p1 fossilCliff: vách đá năm lớp, mỗi lớp hoá thạch khác (khác bài 3: tông xanh xám tới vàng, không nếp uốn). */
function fossilCliff(W = R32.W, H = R32.H, { pad = 0 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  s += sunPaper(W * 0.86, H * 0.1, H * 0.05, { pale: true });
  const x = -10, y = H * 0.17, w = W + 20, h = H * 0.83 + 10;
  const C5 = [cc("#7F8B88"), cc("#97A2A8"), cc("#C4B289"), cc("#B5856A"), cc("#D9C79F")];
  const res = cliff(x, y, w, h, [
    { col: C5[0], t: 1, items: [["stromatolite", 0.22, 0.55, 70], ["stromatolite", 0.6, 0.58, 60], ["stromatolite", 0.86, 0.55, 64]] },
    { col: C5[1], t: 1, items: [["trilobite", 0.16, 0.5, 90, { rot: -12 }], ["shell", 0.42, 0.55, 56], ["trilobite", 0.68, 0.5, 80, { rot: 18 }], ["shell", 0.9, 0.5, 48, { rot: 30 }]] },
    { col: C5[2], t: 1, items: [["fish", 0.28, 0.5, 170], ["fish", 0.74, 0.55, 140, { rot: 8 }]] },
    { col: C5[3], t: 1.05, items: [["fern", 0.14, 0.5, 130, { rot: -80 }], ["fern", 0.88, 0.5, 120, { rot: -100 }]] },
    { col: C5[4], t: 1.05, items: [["tooth", 0.16, 0.5, 52], ["jaw", 0.34, 0.5, 110], ["tooth", 0.88, 0.55, 46, { rot: -20 }]] },
  ], { grass: true, seed: 13 });
  s += res.svg;
  // chấm thảm vi sinh ở lớp dưới cùng
  const [b0y0, b0y1] = res.bounds[0];
  const rand = rng(31);
  let dt = "";
  for (let i = 0; i < 22; i++) dt += cD(x + 20 + rand() * (w - 40), b0y0 + (b0y1 - b0y0) * (0.3 + rand() * 0.55), 3 + rand() * 4, "#B9C2BC", ' opacity="0.8"');
  s += gD(dt, "paperCut");
  // xương bò sát nhỏ ở lớp bốn (thân dài, chân ngắn, đuôi dài); bộ xương thú nhỏ ở lớp năm
  const [b3y0, b3y1] = res.bounds[3];
  s += skel(x + w * 0.52, (b3y0 + b3y1) / 2 - 8, 0.62, { legK: 0.42, tailK: 1.5 });
  const [b4y0, b4y1] = res.bounds[4];
  s += skel(x + w * 0.62, (b4y0 + b4y1) / 2 - 18, 0.5, { legK: 0.7 });
  return card(W, H, s);
}
/** Ba khung ngang hàng, cùng cỡ, không nối (chuỗi theo thời gian đọc trái sang phải). */
function threePanels(W, H, scenes) {
  const pad = 22, pw = (W - pad * 4) / 3, ph = H - pad * 2 - 40, py = pad + 20;
  let s = "";
  scenes.forEach((f, i) => { s += win(pad + i * (pw + pad), py, pw, ph, f, { rx: 16 }); });
  return docLight(W, H, s, { bg: T.diep });
}
function horseThree() {
  return threePanels(R32.W, R32.H, [
    (x, y, w, h) => forest(x, y, w, h, { gy: 0.8 }) + horse(x + w * 0.48, y + h * 0.86, 0.56, { kind: "eohippus" }),
    (x, y, w, h) => openWood(x, y, w, h, { gy: 0.74 }) + horse(x + w * 0.44, y + h * 0.88, 0.7, { kind: "mery" }),
    (x, y, w, h) => meadow(x, y, w, h, { gy: 0.62 }) + horse(x + w * 0.42, y + h * 0.9, 0.84),
  ]);
}
function whaleThree() {
  return threePanels(R32.W, R32.H, [
    (x, y, w, h) => { const b = rockyBank(x, y, w, h, { waterFrom: 0.72 }); return b.s + pakicetus(x + w * 0.5, b.gy, 0.66); },
    (x, y, w, h) => shallows(x, y, w, h) + ambulocetus(x + w * 0.56, y + h * 0.64, 0.6, { pose: "swim" }),
    (x, y, w, h) => openSea(x, y, w, h) + humpback(x + w * 0.54, y + h * 0.56, 0.54),
  ]);
}
/** read_p4 foalFamily: ngựa mẹ nâu và ba ngựa con hơi khác nhau. */
function foalFamily() {
  const { W, H } = R32;
  let s = meadow(0, 0, W, H, { gy: 0.46, sun: true });
  s += horse(W * 0.3, H * 0.86, 1.05);
  s += horse(W * 0.6, H * 0.8, 0.62, { foal: true, c: F.horseDark });
  s += horse(W * 0.84, H * 0.86, 0.66, { foal: true, c: { ...F.horse, face: "#93613B" } });
  s += horse(W * 0.68, H * 0.98, 0.58, { foal: true, blaze: true, dir: -1 });
  return card(W, H, s);
}
/** think: con ngựa nay bên trái; bên phải: giống hệt / nhỏ hơn chút / con vật rừng cỡ cáo. */
function horseThink(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = meadow(cx - r, cy - r, 2 * r, 2 * r, { gy: 0.56 });
    if (kind === "very") s += leaf(cx + r * 0.2, cy + r * 0.2, r * 0.42, -70, LEAVES[1]) + leaf(cx + r * 0.5, cy + r * 0.16, r * 0.4, -100, LEAVES[3]) + leaf(cx + r * 0.78, cy + r * 0.24, r * 0.36, -125, LEAVES[0]);
    const gy = cy + r * 0.62;
    s += horse(cx - r * 0.42, gy, 0.6);
    if (kind === "same") s += horse(cx + r * 0.46, gy, 0.6);
    else if (kind === "little") s += horse(cx + r * 0.44, gy, 0.5);
    else s += horse(cx + r * 0.5, gy + 4, 0.42, { kind: "eohippus" }) + leaf(cx + r * 0.12, cy + r * 0.86, r * 0.3, -50, LEAVES[0]) + leaf(cx + r * 0.96, cy + r * 0.8, r * 0.28, 220, LEAVES[2]);
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi: sáu thẻ storyCards
const cardDino = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#D7E2C8") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.74, y + h + 20, 5, 4), "#8C9A5E"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.78, y + h + 20, 5, 5), "#A3AE6E"), "paperCut");
  s += treeFern(x + w * 0.12, y + h * 0.8, h * 0.66) + treeFern(x + w * 0.92, y + h * 0.78, h * 0.42, { seed: 6 });
  s += sauropod(x + w * 0.56, y + h * 0.92, 1.25, { dir: -1 });
  s += fernBush(x + w * 0.2, y + h * 1.0, h * 0.2) + fernBush(x + w * 0.82, y + h * 1.0, h * 0.18, { seed: 8 });
  return s;
});
const cardIce = () => storyCard((x, y, w, h) => snowSteppe(x, y, w, h, { gy: 0.5 }) + woollyMammoth(x + w * 0.5, y + h * 0.88, 0.85));
const cardLife = () => storyCard((x, y, w, h) => {
  let s = tr(x, y, `<g>${shallowSea(w, h)}</g>`);
  s += stromatolite(x + w * 0.24, y + h * 0.84, w * 0.26, h * 0.16, { seed: 3 }) + stromatolite(x + w * 0.56, y + h * 0.86, w * 0.32, h * 0.22, { seed: 5 }) + stromatolite(x + w * 0.84, y + h * 0.84, w * 0.2, h * 0.12, { seed: 7 });
  return s;
});
function shallowSea(w, h) {
  let s = rect(-5, -5, w + 10, h * 0.2, "#EFE2C2") + sunPaper(w * 0.78, h * 0.1, h * 0.06);
  s += gD(rect(-5, h * 0.2, w + 10, h, "#7FB2B0"), "paperFlat") + gD(rect(-5, h * 0.2 + 8, w + 10, h, "#98C4BE"), "paperCut");
  let wv = "";
  for (let i = 0; i < 5; i++) wv += ell(w * (0.12 + i * 0.19), h * (0.3 + (i % 2) * 0.1), w * 0.07, 4, "#BCDAD3");
  s += gD(wv, "paperCut");
  s += gD(pD(tornBand(-20, w + 20, h * 0.82, h + 20, 5, 9), "#C9B184"), "paperFlat") + gD(pD(tornBand(-20, w + 20, h * 0.85, h + 20, 4, 10), "#DCC69A"), "paperCut");
  return s;
}
const cardTools = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#EADCB8") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.36, y + h + 20, 5, 6), "#B79A68"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.4, y + h + 20, 4, 7), "#CBB07C"), "paperCut");
  const rand = rng(5);
  let g = "";
  for (let i = 0; i < 9; i++) g += ell(x + rand() * w, y + h * (0.48 + rand() * 0.48), 10 + rand() * 10, 6 + rand() * 4, "#DCC594");
  s += gD(g, "paperCut");
  s += chopper(x + w * 0.34, y + h * 0.62, w * 0.36, { c: F.flintGreen, rot: -12, seed: 3 }) + chopper(x + w * 0.66, y + h * 0.76, w * 0.3, { c: F.rockWarm, rot: 168, seed: 7 });
  s += flakesBits(x + w * 0.5, y + h * 0.9, w * 0.3, h * 0.05, 7, { c: F.flintGreen, seed: 4, sz: 16 });
  return s;
});
const cardSea = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#4F7E96") + gD(rect(x, y, w, h * 0.5, "#5E90A6", ' opacity="0.6"'), "paperCut");
  s += gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.78, y + h + 20, 5, 4), "#B59E74"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.81, y + h + 20, 4, 5), "#CDB68A"), "paperCut");
  s += sponge(x + w * 0.16, y + h * 0.86, h * 0.26, { n: 3 }) + sponge(x + w * 0.88, y + h * 0.86, h * 0.2, { n: 2, seed: 8 });
  s += jellyfish(x + w * 0.3, y + h * 0.22, 170, { seed: 3 }) + jellyfish(x + w * 0.72, y + h * 0.16, 130, { seed: 5 });
  s += trilobite(x + w * 0.52, y + h * 0.7, 300, { rot: 90 });
  return s;
});
const cardHorse = () => storyCard((x, y, w, h) => forest(x, y, w, h, { gy: 0.76, seed: 9 }) + horse(x + w * 0.48, y + h * 0.86, 1.4, { kind: "eohippus" }));

// ---------------------------------------------------------------------------
// Quiz
/** q2 whaleCards (thẻ order_item cùng nền kem). */
const q2Walker = () => storyCard((x, y, w, h) => { const b = rockyBank(x, y, w, h, { waterFrom: 0.66 }); return b.s + pakicetus(x + w * 0.44, b.gy, 1.35); });
const q2Swimmer = () => storyCard((x, y, w, h) => shallows(x, y, w, h) + ambulocetus(x + w * 0.6, y + h * 0.64, 1.36, { pose: "swim" }));
const q2Whale = () => storyCard((x, y, w, h) => openSea(x, y, w, h) + humpback(x + w * 0.56, y + h * 0.58, 1.12, { c: { face: "#7A848C", deep: "#5E676F", light: "#9AA3AA", belly: "#C9CECC", dark: "#22272B" } }));

/** Tấm thảm trong nhà (q3). */
function room(W, H, { rugY = 0.66 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, "#EADFC8");
  s += gD(rect(-5, H * 0.44, W + 10, H, "#C9A77E"), "paperFlat") + gD(rect(-5, H * 0.46, W + 10, H, "#D8B98F"), "paperCut");
  s += gD(ell(W / 2, H * rugY + 30, W * 0.44, H * 0.2, "#7E2A1B"), "paperFlat") + gD(ell(W / 2, H * rugY + 26, W * 0.43, H * 0.19, "#A93A27"), "paperCut") + gD(ell(W / 2, H * rugY + 26, W * 0.33, H * 0.12, "#C25A42"), "paperCut");
  return s;
}
const CATG = { face: "#C98A52", deep: "#A26A38", light: "#E8C08E", dark: "#8A5A30" }; // dòng mèo cùng màu
function q3() {
  const { W, H } = Q43;
  let s = room(W, H);
  s += cat(W * 0.5, H * 0.72, 0.9, { pose: "lie", col: CATG });
  s += cat(W * 0.2, H * 0.84, 0.62, { pose: "lie", col: CATG }) + kitten(W * 0.12, H * 0.95, 0.62, { col: CATG, dir: 1 });
  s += cat(W * 0.82, H * 0.84, 0.62, { pose: "lie", col: CATG, dir: -1 }) + kitten(W * 0.88, H * 0.96, 0.62, { col: CATG, dir: -1 });
  return card(W, H, s);
}
const bankGenerations = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#EADFC8") + gD(rect(x, y + h * 0.56, w, h, "#C9A77E"), "paperFlat") + gD(rect(x, y + h * 0.58, w, h, "#D8B98F"), "paperCut");
  s += cat(x + w * 0.27, y + h * 0.84, 1.0, { col: CATG }) + cat(x + w * 0.66, y + h * 0.86, 0.68, { col: CATG }) + kitten(x + w * 0.9, y + h * 0.88, 0.95, { col: CATG });
  return s;
});
const bankAncestors = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, F.skyWarm) + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.6, y + h + 20, 5, 3), "#BFA672"), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y + h * 0.64, y + h + 20, 4, 4), "#D4BE8C"), "paperCut");
  const bush = (bx, by, r, seed) => {
    const rand = rng(seed);
    let b = "";
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + rand() * 0.8); b += poly([[bx - 5, by], [bx + Math.cos(a) * r - 3, by + Math.sin(a) * r], [bx + Math.cos(a) * r + 3, by + Math.sin(a) * r], [bx + 5, by]]); }
    return gD(pD(b, "#8E7A52"), "paperFlat") + gD(ell(bx, by - r * 0.45, r * 0.7, r * 0.3, "#A39A62", ' opacity="0.8"'), "paperCut");
  };
  s += bush(x + w * 0.14, y + h * 0.72, h * 0.3, 3) + bush(x + w * 0.9, y + h * 0.7, h * 0.26, 5);
  s += wildcat(x + w * 0.5, y + h * 0.86, 1.0);
  s += bush(x + w * 0.8, y + h * 0.98, h * 0.22, 9);
  return s;
});
const KITC = [CATG, { face: "#4E4640", deep: "#38322D", light: "#7A706A", dark: "#2A2622" }, { face: "#EDE4D2", deep: "#CFC3AA", light: "#FAF6EC", dark: "#A89C86" }, { face: "#9A9088", deep: "#7A7068", light: "#C2B8AE", dark: "#5E554E" }, { face: "#D9A86E", deep: "#B4864E", light: "#F0D2A6", dark: "#A87444" }];
const bankDescendants = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#EADFC8") + gD(rect(x, y + h * 0.5, w, h, "#C9A77E"), "paperFlat") + gD(ell(x + w / 2, y + h * 0.78, w * 0.5, h * 0.2, "#7E2A1B"), "paperFlat") + gD(ell(x + w / 2, y + h * 0.77, w * 0.48, h * 0.19, "#A93A27"), "paperCut");
  const pos = [[0.24, 0.68, 1, "lie"], [0.56, 0.62, -1, "stand"], [0.84, 0.72, -1, "lie"], [0.3, 0.92, 1, "stand"], [0.74, 0.95, -1, "stand"]];
  pos.forEach(([fx, fy, dir, pose], i) => { s += kitten(x + w * fx, y + h * fy, 1.15, { col: KITC[i], dir, pose }); });
  return s;
});
// SK-151: thẻ q3 `q3_layers` (thay q3_descendants): ba lớp đá nằm ngang chồng nhau (nâu, vàng, xám), không hoá thạch
const bankLayers = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#E6DAC0");
  const cols = [{ face: "#6F5848", deep: "#58443A" }, { face: "#D6B35C", deep: "#B4923E" }, { face: "#8B939A", deep: "#6D757C" }];
  const th = h * 0.26, top = y + h * 0.18;
  [...cols.entries()].reverse().forEach(([i, c]) => {
    const y0 = top + (2 - i) * th;
    s += gD(pD(tornBand(x - 20, x + w + 20, y0, y + h + 20, 4, 5 + i), c.deep), "paperFlat") + gD(pD(tornBand(x - 20, x + w + 20, y0 + 5, y + h + 20, 3, 15 + i), c.face), "paperCut");
  });
  return s;
});
const bankFossils = () => storyCard((x, y, w, h) => {
  let s = rect(x, y, w, h, "#E6DAC0");
  const slab = blob([[x + w * 0.1, y + h * 0.3], [x + w * 0.5, y + h * 0.2], [x + w * 0.9, y + h * 0.28], [x + w * 0.94, y + h * 0.7], [x + w * 0.56, y + h * 0.84], [x + w * 0.08, y + h * 0.74]]);
  s += lay(slab, F.rock);
  s += fishFossil(x + w * 0.52, y + h * 0.52, w * 0.56, { rot: -6 });
  return s;
});

/** q4: đàn ngựa nhiều màu gặm cỏ. */
function q4() {
  const { W, H } = Q43;
  let s = meadow(0, 0, W, H, { gy: 0.4, sun: true, seed: 6 });
  s += horse(W * 0.16, H * 0.6, 0.4, { c: F.horseWhite, pose: "graze" }) + horse(W * 0.5, H * 0.58, 0.38, { c: F.horseDark, dir: -1 }) + horse(W * 0.84, H * 0.6, 0.4, { c: F.mery, pose: "graze", dir: -1 });
  s += horse(W * 0.3, H * 0.84, 0.62, { pose: "graze" }) + horse(W * 0.66, H * 0.86, 0.64, { c: F.horseBlack, dir: -1 }) + horse(W * 0.92, H * 0.98, 0.5, { c: { ...F.horse, face: "#B98A5A", deep: "#94683E", light: "#D2A97A" }, pose: "graze", dir: -1 });
  return card(W, H, s);
}
/** Chân hoá thạch (nhìn nghiêng): four = xương bàn ngắn + bốn ngón nhỏ; hoof = xương ống dài + một móng to. */
function footFossil(x, y, h, kind, col = { face: "#EADFC4", deep: "#B5A27E" }) {
  let d = "";
  if (kind === "four") {
    d += segPath(x, y, x, y + h * 0.42, h * 0.11) + segPath(x, y + h * 0.42, x + 2, y + h * 0.66, h * 0.1);
    const toes = [[-0.2, 0.92], [-0.06, 0.98], [0.08, 0.97], [0.2, 0.9]];
    toes.forEach(([dx, dy]) => { d += segPath(x + 2, y + h * 0.68, x + h * dx, y + h * (dy - 0.12), h * 0.075) + segPath(x + h * dx, y + h * (dy - 0.12), x + h * dx * 1.2, y + h * dy, h * 0.07) + blob([[x + h * dx * 1.2 - h * 0.05, y + h * dy - h * 0.01], [x + h * dx * 1.2 + h * 0.05, y + h * dy - h * 0.01], [x + h * dx * 1.2 + h * 0.04, y + h * (dy + 0.05)], [x + h * dx * 1.2 - h * 0.04, y + h * (dy + 0.05)]]); });
  } else {
    d += segPath(x, y, x, y + h * 0.66, h * 0.1) + segPath(x, y + h * 0.66, x + h * 0.04, y + h * 0.8, h * 0.09);
    d += blob([[x - h * 0.08, y + h * 0.8], [x + h * 0.12, y + h * 0.8], [x + h * 0.2, y + h * 0.99], [x - h * 0.14, y + h * 0.99]]);
  }
  return boneDraw(d, [[x, y, h * 0.08]], col, 4);
}
function q4opt(k) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    if (k === "toes") {
      let s = rect(cx - r, cy - r, 2 * r, 2 * r, F.rock.face);
      s += lay(blob([[cx - r * 0.78, cy - r * 0.5], [cx, cy - r * 0.66], [cx + r * 0.8, cy - r * 0.46], [cx + r * 0.8, cy + r * 0.56], [cx, cy + r * 0.7], [cx - r * 0.8, cy + r * 0.52]]), F.ash);
      return s + footFossil(cx - r * 0.38, cy - r * 0.44, r * 0.7, "four") + footFossil(cx + r * 0.34, cy - r * 0.58, r * 1.04, "hoof");
    }
    let s = meadow(cx - r, cy - r, 2 * r, 2 * r, { gy: 0.5, seed: 4 });
    const gy = cy + r * 0.64;
    if (k === "colours") s += horse(cx - r * 0.44, gy - r * 0.14, 0.42, { c: F.horseWhite }) + horse(cx + r * 0.42, gy - r * 0.12, 0.42, { c: F.horseBlack, dir: -1 }) + horse(cx, gy + r * 0.04, 0.48);
    if (k === "foal") s += horse(cx - r * 0.34, gy, 0.62, { blaze: true }) + horse(cx + r * 0.5, gy, 0.42, { foal: true, blaze: true });
    if (k === "fast") {
      s += horse(cx - r * 0.04, gy - r * 0.04, 0.66, { pose: "gallop" });
      // bờm và đuôi tung bay (giấy sẫm)
      const L = M(cx - r * 0.04, gy - r * 0.04 - 26 * 0.66, 0.66, 1);
      let mn = "";
      for (let i = 0; i < 4; i++) { const bx = 40 + i * 22, by = -250 - i * 22; mn += poly([L.pt(bx, by), L.pt(bx - 70 - i * 6, by - 14 + i * 4), L.pt(bx - 64 - i * 6, by + 4 + i * 4), L.pt(bx + 6, by + 14)]); }
      s += gD(pD(mn, F.horse.mane), "paperCut");
      let dust = "";
      for (let i = 0; i < 5; i++) dust += ell(cx - r * (0.5 + i * 0.1), gy - r * 0.02 + (i % 2) * 8, r * 0.08, r * 0.03, "#C9D49E", ' opacity="0.8"');
      s += gD(dust, "paperCut");
    }
    return s;
  });
}
/** vocab.hoof (khung 4:3, SK-108 sửa lệch khung): chân bốn ngón bên chân một móng trên phiến tro, như q4_toes. */
function vocabHoof() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, F.rock.face);
  s += lay(blob([[W * 0.1, H * 0.16], [W * 0.5, H * 0.08], [W * 0.9, H * 0.18], [W * 0.92, H * 0.84], [W * 0.5, H * 0.92], [W * 0.08, H * 0.82]]), F.ash);
  return card(W, H, s + footFossil(W * 0.32, H * 0.2, H * 0.5, "four") + footFossil(W * 0.64, H * 0.12, H * 0.74, "hoof"));
}
/** open_response.open (khung 5:2, SK-108 sửa lệch khung): vách năm lớp của read_p1 vẽ lại cho khung dẹt. */
function openCliff() {
  return fossilCliff(R52.W, R52.H);
}
/** q5: vách ba lớp, con nhỏ ở lớp dưới, con chân dài ở lớp trên. */
const L5C = [cc("#D9C79F"), cc("#B5856A"), cc("#97A2A8")];
function q5() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  const r = cliff(-10, H * 0.14, W + 20, H * 0.86 + 10, [{ col: L5C[2] }, { col: L5C[1] }, { col: L5C[0] }], { grass: true, seed: 21 });
  s += r.svg;
  const mid = (i) => (r.bounds[i][0] + r.bounds[i][1]) / 2;
  s += skel(W * 0.46, mid(0) - 40, 1.0, { legK: 0.42 });
  s += skel(W * 0.54, mid(2) - 70, 1.0, { legK: 1.3 });
  return card(W, H, s);
}
function q5opt(k) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    const b = rockBands(cx - r, cy - r, 2 * r, 2 * r, [{ col: cc("#C9DDE6"), t: 0.35 }, { col: L5C[0], t: 1 }, { col: L5C[1], t: 1 }], { seed: 5 });
    let s = b.s;
    const up = b.mids[1], lo = b.mids[2];
    const small = (x, y) => skel(x, y - r * 0.12, 0.8, { legK: 0.42 });
    const tall = (x, y) => skel(x, y - r * 0.3, 0.8, { legK: 1.3 });
    if (k === "descendant") {
      s += small(cx - r * 0.1, lo) + tall(cx + r * 0.02, up);
      let lv = "";
      const bandY = (up + lo) / 2 + 2;
      for (let i = 0; i < 6; i++) lv += `<g transform="rotate(${-20 + i * 17} ${r2(cx - r * 0.8 + i * r * 0.32)} ${r2(bandY)})">${pD(blob([[cx - r * 0.8 + i * r * 0.32, bandY], [cx - r * 0.74 + i * r * 0.32, bandY - 6], [cx - r * 0.66 + i * r * 0.32, bandY], [cx - r * 0.74 + i * r * 0.32, bandY + 6]]), "#8E6A3E")}</g>`;
      s += gD(lv, "paperCut");
    }
    if (k === "one_animal") s += small(cx - r * 0.1, lo) + skel(cx - r * 0.02, up - r * 0.24, 0.8, { legK: 1.15, stretch: true });
    if (k === "deeper_younger") s += tall(cx - r * 0.06, lo) + small(cx + r * 0.02, up);
    if (k === "same_day") s += skel(cx - r * 0.44, lo - r * 0.12, 0.56, { legK: 0.45 }) + skel(cx + r * 0.44, lo - r * 0.12, 0.56, { legK: 0.5, dir: -1 });
    return s;
  });
}
/** Thưởng: Ambulocetus đứng ở mép nước nông giữa đá và cây ngập mặn. */
function reward() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.skyWarm) + sunPaper(W * 0.8, H * 0.14, H * 0.06);
  s += gD(rect(-5, H * 0.56, W + 10, H, F.seaPale.deep), "paperFlat") + gD(rect(-5, H * 0.565, W + 10, H, F.seaPale.face), "paperCut");
  // cây ngập mặn: rễ chống, tán tròn
  const mangrove = (mx, base, hh, seed) => {
    let rt = "";
    for (let i = -2; i <= 2; i++) rt += poly([[mx + i * hh * 0.1, base], [mx + i * hh * 0.1 + 8, base], [mx + 6, base - hh * 0.32], [mx - 2, base - hh * 0.32]]);
    let t = gD(pD(rt + poly([[mx - 7, base - hh * 0.3], [mx + 7, base - hh * 0.3], [mx + 6, base - hh * 0.74], [mx - 6, base - hh * 0.74]]), "#6E5A44"), "paperFlat");
    t += gD(ell(mx - hh * 0.2, base - hh * 0.74, hh * 0.24, hh * 0.15, "#4E6E3A") + ell(mx + hh * 0.18, base - hh * 0.76, hh * 0.26, hh * 0.16, "#4E6E3A") + ell(mx, base - hh * 0.9, hh * 0.28, hh * 0.17, "#4E6E3A"), "paperE");
    t += gD(ell(mx - hh * 0.06, base - hh * 0.94, hh * 0.18, hh * 0.09, "#6A8A48") + ell(mx - hh * 0.24, base - hh * 0.78, hh * 0.13, hh * 0.07, "#6A8A48"), "paperCut");
    return t;
  };
  s += mangrove(W * 0.14, H * 0.66, H * 0.46, 3) + mangrove(W * 0.88, H * 0.64, H * 0.4, 5);
  s += lay(blob([[-20, H + 20], [-20, H * 0.74], [W * 0.3, H * 0.7], [W * 0.62, H * 0.73], [W * 0.7, H * 0.84], [W * 0.66, H + 20]]), F.sandBeach);
  s += lay(blob([[W * 0.62, H * 0.86], [W * 0.7, H * 0.78], [W * 0.82, H * 0.8], [W * 0.86, H * 0.9], [W * 0.72, H * 0.93]]), F.rock) + lay(blob([[W * 0.04, H * 0.86], [W * 0.1, H * 0.8], [W * 0.2, H * 0.83], [W * 0.18, H * 0.92]]), F.rock);
  s += ambulocetus(W * 0.44, H * 0.88, 1.5, { pose: "stand" });
  let rip = "";
  for (let i = 0; i < 3; i++) rip += ell(W * (0.78 + i * 0.06), H * (0.66 + i * 0.03), W * 0.05, 4, F.seaPale.light);
  s += gD(rip, "paperCut");
  return card(W, H, s);
}

const N = (k) => `${L7}.${k}`;
await run([
  [N("learn.read.read_p1"), () => fossilCliff()],
  [N("learn.read.read_p2"), horseThree],
  [N("learn.read.read_p3"), whaleThree],
  [N("learn.read.read_p4"), foalFamily],
  ...["same", "little", "very"].map((k) => [N(`learn.read.read_think_${k}`), () => horseThink(k)]),
  [N("arrange.arrange_dinosaurs"), cardDino],
  [N("arrange.arrange_ice_age"), cardIce],
  [N("arrange.arrange_first_life"), cardLife],
  [N("arrange.arrange_tools"), cardTools],
  [N("arrange.arrange_sea_animals"), cardSea],
  [N("arrange.arrange_horse"), cardHorse],
  [N("q2.q2_walker"), q2Walker],
  [N("q2.q2_swimmer"), q2Swimmer],
  [N("q2.q2_whale"), q2Whale],
  [N("q3"), q3],
  [N("q3.q3_generations"), bankGenerations],
  [N("q3.q3_ancestors"), bankAncestors],
  [N("q3.q3_layers"), bankLayers],
  [N("q3.q3_fossils"), bankFossils],
  [N("q4"), q4],
  ...["toes", "colours", "foal", "fast"].map((k) => [N(`q4.q4_${k}`), () => q4opt(k)]),
  [N("q5"), q5],
  [N("q5.q5_group"), () => q5opt("descendant")],
  ...["one_animal", "deeper_younger", "same_day"].map((k) => [N(`q5.q5_${k}`), () => q5opt(k)]),
  [N("open_response.open"), openCliff],
  [N("reward.ambulocetus"), reward],
], "sk108d2");
