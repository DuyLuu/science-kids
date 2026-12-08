// SK-106 (designer 2, 04/12, lượt 7): mảnh giấy cắt riêng cho bài 5–8 của Scientist #7 "Vòng đời và sinh sản".
// Import kit14.mjs của designer 1 (không sửa): bộ lọc giấy, khung, màu V, doc/card/roundWin/halves, voi, linh dương đầu
// bò, mèo, tổ, trứng, nòng nọc, đồng cỏ, ao, máy xuất run(). File này chỉ thêm mẫu của bài 5–8 (theo "Ghi chú cho hoạ sĩ"):
//   bài 5  flowerSection (mặt cắt hoa: cánh, nhị, vòi, đầu nhuỵ, bầu nhuỵ, noãn, ống phấn; lit = một bộ phận sáng),
//          pistilPart / stamenPart / petalPart, plantStage (vòng đời cây có hoa: seed|sprout|flower|pollinate|fertilise|
//          spread), plantRing (nền bảng 5:6), seedlingRow, strawberry, twoWays, twoPatches
//   bài 6  seedInside (hạt đậu bổ đôi: vỏ, lá mầm, phôi), germBean (rest|soak|split|root|shoot|full), sandPocket,
//          twoPlates (thí nghiệm hạt đậu trên giấy ẩm/khô), twoBoxes, dandelion
//   bài 7  salmon (bạc biển | đỏ sinh sản | cá con có vạch), roe (ổ trứng cam), salmonStage (eggs|hatch|down|sea|smell|
//          spawn), salmonBoard (nền 5:6), riverMouth, twoPlaces, streamVsSea, crane, toad, toadWalk, groundSquirrel
//   bài 8  hind (hươu đỏ cái, không đốm), albatross, seabird (gull|cormorant|grey|white), halfHerd, generations,
//          lifePace, elephantYears, twoSeabirds, leopardRest
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp
// giấy chồng và bóng giấy (paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG). run() của kit14 chặn
// stroke/gradient/text/marker. "Vắng mặt" = bóng giấy kem nhạt cùng dáng (không xác, không xương).
import {
  V, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, taperRibbon, mk, eye, uid,
  elephant, nest, eggShape, songbird, mouse, frog, lilyPad, tadpole, cat, wildebeest,
} from "./kit14.mjs";
import { bee as bee69, flower5 } from "../cay-song-the-nao/kit69.mjs";
import { deer as deerAM } from "../am-thanh-quanh-ta/kit14.mjs";
import { penguin } from "../khi-hau-tren-trai-dat/kit14.mjs";

export { bee69, flower5, deerAM, penguin };

/** Làm nhạt như giấy can (bộ phận không được chọn). */
export const dim = (c, k = 0.7) => mix(c, "#F3EBDA", k);
const pick = (on, c, k = 0.72) => (on ? c : dim(c, k));

// ---------------------------------------------------------------------------
// Màu riêng bài 5–8 (token style E pha màu tự nhiên dịu).
export const W8 = {
  petal: { face: "#DE8F7C", deep: "#BE6E5C", light: "#EDB2A3" }, // cánh hồng: đỏ son pha giấy
  filament: "#E8C979",
  anther: { face: "#E2A52A", deep: "#B9811C" }, // nhị: vàng hoè
  style: { face: "#B9CF8E", deep: "#93AE69" }, // vòi nhuỵ xanh nhạt
  stigma: { face: "#8FB45E", deep: "#6C9147", shine: "#D6E7B4" },
  ovary: { face: "#7FA55A", deep: "#5F8445", light: "#A3C27A" },
  ovule: { face: "#F3E6C4", deep: "#D8C59A" },
  pollen: "#F2C14E",
  tube: "#F3DC8E",
  soil: { face: "#9C7650", deep: "#7A5A3A", light: "#B58E64", wet: "#6F5236", wetDeep: "#57402A", dry: "#B79770", dryDeep: "#987A55" },
  sand: { face: "#E0C48A", deep: "#C4A66C", wet: "#C9AA70", wetDeep: "#AE8F58" },
  skyPale: "#DCE8E6",
  bean: { face: "#A8714A", deep: "#7F5234", light: "#C08B62", dry: "#9B7A58", dryDeep: "#7C5E40" }, // vỏ hạt đậu nâu
  mung: { face: "#7E9A4A", deep: "#5E7636", light: "#9DB668" }, // hạt đậu xanh
  cotyledon: { face: "#F1DDA0", deep: "#D9BF78" }, // lá mầm kem vàng
  embryo: { face: "#A9C97A", deep: "#7FA555" },
  root: { face: "#F6F0E0", deep: "#DCD2BA" },
  shoot: { face: "#86B055", deep: "#5F8A3C", light: "#A8CB78" },
  rot: { face: "#5E4A36", deep: "#43352A" },
  drop: { face: "#7FB3C6", deep: "#4F86A0", light: "#CFE6EC" },
  plate: { face: "#F7F4EC", deep: "#D9D3C4", rim: "#E9E4D8" },
  towel: { dry: "#FBFAF5", dryDeep: "#E4E0D4", wet: "#D9D6C8", wetDeep: "#BEB9A6" },
  wood: { face: "#C9A27A", deep: "#A98058", light: "#DDBE98" },
  box: { face: "#E3EDEE", deep: "#B8CACD", lid: "#CFDDE0" },
  frost: "#F4FAFB",
  warm: "#F0B27A",
  strawberry: { leaf: "#5E8E3E", leafDeep: "#43702C", leafLight: "#80AE58", berry: "#C8463A", berryDeep: "#9C3328", runner: "#8A6A3E", flower: "#FBF6EA" },
  wilt: { face: "#A88A55", deep: "#836A3E" },
  // nước
  stream: { face: "#A9CFD3", deep: "#7FB0B6", light: "#CFE5E6" },
  sea: { face: "#3F7399", deep: "#2E5E82", light: "#6E9CBC", far: "#5A8DAF" },
  seaNight: { face: "#22385A", deep: "#182A46" },
  river: { face: "#8FBFCA", deep: "#6FA2B0" },
  scent: "#7FBF8A",
  gravel: ["#9A9C95", "#B3B2A8", "#857F76", "#C2BDB0", "#A39A8C"],
  // cá hồi
  salmonSea: { back: "#55707C", face: "#B9C6C8", belly: "#EEF1EE", fin: "#6E8790" },
  salmonRed: { back: "#5E7A55", face: "#B8473A", belly: "#D88A6E", fin: "#8E3B30", head: "#5F7A57" },
  salmonFry: { back: "#8A8A6A", face: "#C9BE92", belly: "#E9E2C8", fin: "#A39C78", parr: "#6E6A55" },
  roe: { face: "#F08A4B", deep: "#C9672F", light: "#F9C29A" },
  smallFish: { face: "#C9D3D6", deep: "#8E9EA6" },
  plankton: "#CFE3D8",
  hills: { face: "#8FB067", deep: "#6E9150", far: "#B4C98E" },
  dusk: "#F2D2A6",
  crane: { face: "#A9ADAE", deep: "#7E8384", dark: "#3A3A38", cap: "#C0463A" },
  toad: { face: "#8C8350", deep: "#66603A", light: "#B3AA72", wart: "#6E6A3E", belly: "#E3D6A8" },
  leafLitter: ["#B5874E", "#9C6E3C", "#C99B5C", "#8A6236"],
  squirrel: { face: "#B08A5E", deep: "#8C6A44", light: "#D6BC94" },
  snow: { face: "#F6F4EE", deep: "#DCDAD2" },
  hind: { face: "#A8663E", deep: "#84492A", light: "#D6B08A", belly: "#E6CFAE" },
  albatross: { face: "#F7F5EF", deep: "#D9D6CC", wing: "#4A4A48", wingDeep: "#33322F", bill: "#E7C9A0" },
  gull: { face: "#F4F2EC", deep: "#D3D0C6", wing: "#A9B0B4", bill: "#E9B23A" },
  cormorant: { face: "#2F3333", deep: "#1F2222", light: "#4A5050", bill: "#C9A26A" },
  greyBird: { face: "#8E9496", deep: "#6C7274", light: "#B3B8B8", bill: "#4A4A48" },
  rock: { face: "#8E8A82", deep: "#6E6A63", light: "#A9A59B" },
  stormSky: "#BCC3C4",
  cracked: { face: "#C9A276", deep: "#A8825A", crack: "#8C6A46" },
  leopard: { face: "#DDA85E", deep: "#B8843E", spot: "#5E4128", belly: "#F1DDB4" },
};

// ---------------------------------------------------------------------------
// Bóng "vắng mặt": vẽ cùng dáng rồi phủ một màu kem nhạt (giấy kem đặt chồng lên đúng chỗ con vật).
export function absent(frag, { col = "#EFE4CB", op = 0.86 } = {}) {
  // Dùng feFlood-free cách: tô lại mọi fill thành màu kem, giữ dáng.
  const flat = frag.replace(/fill="#[0-9A-Fa-f]{3,6}"/g, `fill="${col}"`).replace(/ opacity="[0-9.]+"/g, "");
  return `<g opacity="${op}">${flat}</g>`;
}
/** Làm nhạt cả một nhóm (phần "không nổi" của lựa chọn): phủ một lớp kem trong mờ lên trên. */
export const veil = (x, y, w, h, op = 0.55, col = "#F3EAD6") => rect(x, y, w, h, col, ` opacity="${op}"`);

// ---------------------------------------------------------------------------
// BÀI 5 · HOA, HẠT, CÀNH

/** Một cánh hoa thuôn: gốc (x, y), hướng deg (0 = phải), dài L, rộng w. */
function petalPath(x, y, deg, L, w) {
  const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const p = (t, k) => [x + ux * L * t + nx * w * k, y + uy * L * t + ny * w * k];
  return blob([p(0, 0), p(0.25, 0.42), p(0.62, 0.5), p(0.93, 0.26), p(1, 0), p(0.93, -0.26), p(0.62, -0.5), p(0.25, -0.42)]);
}

/**
 * Mặt cắt dọc bông hoa đơn giản. (cx, by) giữa đáy bầu nhuỵ; s = 1 ≈ cao 520, rộng 620.
 * lit: null (mọi phần rõ) | "stigma" | "stamen" | "petal" | "ovary" (một phần sáng, phần khác nhạt như giấy can).
 * tube: hạt phấn trên đầu nhuỵ + ống phấn vàng nhạt chạy xuống một noãn. stem: cuống xanh dưới đáy.
 */
export function flowerSection(cx, by, s = 1, { lit = null, tube = false, stem = true, pollenDots = false } = {}) {
  const on = (k) => lit == null || lit === k;
  const S = (v) => v * s;
  const kd = 0.62;
  const pet = { face: pick(on("petal"), W8.petal.face, kd), deep: pick(on("petal"), W8.petal.deep, kd), light: pick(on("petal"), W8.petal.light, kd) };
  const ova = { face: pick(on("ovary"), W8.ovary.face, kd), deep: pick(on("ovary"), W8.ovary.deep, kd) };
  const sty = { face: pick(on("stigma") || on("ovary"), W8.style.face, kd), deep: pick(on("stigma") || on("ovary"), W8.style.deep, kd) };
  const stg = { face: pick(on("stigma"), W8.stigma.face, kd), deep: pick(on("stigma"), W8.stigma.deep, kd) };
  const ant = { face: pick(on("stamen"), W8.anther.face, kd), deep: pick(on("stamen"), W8.anther.deep, kd) };
  const fil = pick(on("stamen"), W8.filament, kd);
  const ovl = { face: pick(on("ovary"), W8.ovule.face, kd * 0.8), deep: pick(on("ovary"), W8.ovule.deep, kd * 0.8) };
  const rx = S(78), ry = S(70), oy = by - ry; // bầu nhuỵ
  let s1 = "";
  // cuống + đế hoa
  if (stem) s1 += g(P(taperRibbon([[cx, by + S(260)], [cx + S(6), by + S(120)], [cx, by + S(10)]], S(30), S(40), 8), dim(W8.ovary.deep, lit ? 0.5 : 0)), "paperFlat");
  s1 += g(ell(cx, by + S(4), S(108), S(34), dim(W8.ovary.deep, lit ? 0.5 : 0)), "paperFlat");
  // cánh hoa hai bên (sau)
  let pb = "", pf = "";
  for (const sd of [-1, 1]) {
    pb += P(petalPath(cx + sd * S(60), by - S(10), sd > 0 ? -38 : -142, S(300), S(118)), pet.deep);
    pf += P(petalPath(cx + sd * S(52), by - S(14), sd > 0 ? -50 : -130, S(278), S(104)), pet.face);
    pf += P(petalPath(cx + sd * S(70), by - S(4), sd > 0 ? -18 : -162, S(250), S(86)), pet.light, ' opacity="0.9"');
  }
  s1 += g(pb, "paperLift") + g(pf, "paperE");
  // bầu nhuỵ (mặt cắt): vỏ xanh, lòng sáng, ba noãn
  s1 += g(ell(cx, oy, rx, ry, ova.deep), "paperE") + g(ell(cx, oy - S(2), rx * 0.82, ry * 0.8, mix(ova.face, "#F3EBDA", 0.25)), "paperFlat");
  let ov = "";
  const OV = [[-0.34, 0.12], [0.0, -0.12], [0.34, 0.12]];
  for (const [u, v] of OV) ov += ell(cx + u * rx, oy + v * ry + S(4), S(17), S(21), ovl.face);
  s1 += g(ov, "paperFlat");
  // vòi nhuỵ
  s1 += g(P(taperRibbon([[cx, oy - ry * 0.7], [cx + S(4), oy - S(150)], [cx, oy - S(250)]], S(26), S(18), 10), sty.deep), "paperFlat") + g(P(taperRibbon([[cx - S(3), oy - ry * 0.7], [cx + S(1), oy - S(150)], [cx - S(3), oy - S(248)]], S(18), S(12), 10), sty.face), "paperFlat");
  // nhị: cọng mảnh + bao phấn
  let sf = "", sa = "", sl = "";
  for (const [dx, h, lean] of [[-58, 210, -60], [-34, 240, -30], [34, 236, 32], [58, 206, 62]]) {
    const x0 = cx + S(dx * 0.6), y0 = by - S(30), x1 = cx + S(dx + lean), y1 = by - S(h);
    sf += P(taperRibbon([[x0, y0], [x0 + (x1 - x0) * 0.4, y0 - (y0 - y1) * 0.55], [x1, y1]], S(9), S(6), 8), fil);
    sa += ell(x1, y1 - S(14), S(17), S(30), ant.deep, ` transform="rotate(${r2(lean * 0.35)} ${r2(x1)} ${r2(y1 - S(14))})"`);
    sl += ell(x1 - S(2), y1 - S(17), S(13), S(24), ant.face, ` transform="rotate(${r2(lean * 0.35)} ${r2(x1)} ${r2(y1 - S(14))})"`);
  }
  s1 += g(sf, "paperFlat") + g(sa, "paperE") + g(sl, "paperCut");
  // đầu nhuỵ (bóng, dính)
  const sy = oy - S(262);
  s1 += g(ell(cx, sy, S(40), S(24), stg.deep), "paperE") + g(ell(cx - S(2), sy - S(3), S(33), S(18), stg.face), "paperFlat");
  s1 += g(ell(cx - S(12), sy - S(8), S(10), S(5), on("stigma") ? W8.stigma.shine : dim(W8.stigma.shine, kd), ' opacity="0.9"'), "paperCut");
  if (pollenDots || tube) {
    let pd = "";
    for (const [dx, dy] of [[-14, -18], [10, -20], [24, -12]]) pd += circ(cx + S(dx), sy + S(dy), S(7), pick(on("stigma") || lit == null, W8.pollen, kd));
    s1 += g(pd, "paperE");
  }
  if (tube) {
    // ống phấn: từ hạt phấn xuống vòi, vào bầu, tới noãn giữa
    const tx = cx + S(6);
    s1 += g(P(taperRibbon([[tx, sy - S(14)], [tx + S(3), sy + S(60)], [tx - S(2), oy - S(150)], [tx + S(2), oy - ry * 0.6], [cx + S(2), oy - ry * 0.12 - S(14)]], S(7), S(5), 12), W8.tube), "paperFlat");
    s1 += g(circ(tx, sy - S(16), S(10), W8.pollen), "paperE");
  }
  return s1;
}

/** Một nhuỵ đứng riêng (thẻ q2): bầu tròn, vòi, đầu nhuỵ bóng có phấn bám. (cx, by) đáy; s = 1 ≈ cao 420. */
export function pistilPart(cx, by, s = 1) {
  const S = (v) => v * s;
  let o = g(ell(cx, by - S(60), S(70), S(62), W8.ovary.deep), "paperE") + g(ell(cx - S(4), by - S(64), S(58), S(52), W8.ovary.face), "paperFlat");
  o += g(P(taperRibbon([[cx, by - S(110)], [cx + S(6), by - S(230)], [cx, by - S(350)]], S(26), S(18), 10), W8.style.face), "paperFlat");
  o += g(ell(cx, by - S(370), S(46), S(28), W8.stigma.deep), "paperE") + g(ell(cx - S(3), by - S(374), S(38), S(21), W8.stigma.face), "paperFlat") + g(ell(cx - S(14), by - S(380), S(12), S(6), W8.stigma.shine), "paperCut");
  let pd = "";
  for (const [dx, dy] of [[-22, -392], [6, -396], [26, -386], [-6, -384]]) pd += circ(cx + S(dx), by + S(dy), S(8), W8.pollen);
  return o + g(pd, "paperE");
}
/** Một nhị đứng riêng: cọng mảnh, bao phấn vàng cam phủ phấn. */
export function stamenPart(cx, by, s = 1) {
  const S = (v) => v * s;
  let o = g(P(taperRibbon([[cx, by], [cx + S(10), by - S(180)], [cx + S(4), by - S(300)]], S(22), S(14), 10), W8.filament), "paperFlat");
  o += g(ell(cx + S(4), by - S(350), S(46), S(78), W8.anther.deep), "paperE") + g(ell(cx, by - S(354), S(38), S(66), W8.anther.face), "paperFlat");
  let pd = "";
  const rand = rng(8);
  for (let i = 0; i < 9; i++) pd += circ(cx + S(-20 + rand() * 40), by - S(330 + rand() * 70), S(5 + rand() * 3), W8.pollen);
  return o + g(pd, "paperCut");
}
/** Một cánh hoa hồng cong nhẹ đứng riêng. */
export function petalPart(cx, cy, s = 1) {
  const S = (v) => v * s;
  return g(P(petalPath(cx - S(40), cy + S(170), -78, S(380), S(150)), W8.petal.deep), "paperLift") + g(P(petalPath(cx - S(34), cy + S(160), -80, S(352), S(132)), W8.petal.face), "paperE") + g(P(petalPath(cx - S(28), cy + S(150), -84, S(250), S(60)), W8.petal.light, ' opacity="0.8"'), "paperCut");
}

/** Mặt cắt đất + trời cho thẻ (vòng đời cây, hạt nảy mầm). gy mép đất; wet / dry đổi màu đất. */
export function soilCard(x, y, w, h, gy, { wet = false, dry = false, sky = W8.skyPale, seed = 5, grass = true, cracks = false } = {}) {
  const f = wet ? W8.soil.wet : dry ? W8.soil.dry : W8.soil.face, d = wet ? W8.soil.wetDeep : dry ? W8.soil.dryDeep : W8.soil.deep;
  let s = rect(x - 4, y - 4, w + 8, gy - y + 10, sky);
  s += g(P(tornBand(x - 10, x + w + 10, gy - 4, y + h + 10, 6, seed), d), "paperFlat") + g(P(tornBand(x - 10, x + w + 10, gy + 8, y + h + 10, 5, seed + 3), f), "paperFlat");
  const rand = rng(seed + 11);
  let grains = "";
  for (let i = 0; i < 26; i++) grains += ell(x + rand() * w, gy + 40 + rand() * (y + h - gy - 50), 5 + rand() * 7, 3 + rand() * 4, mix(f, wet ? "#3E2E20" : "#E8D6B4", 0.25 + rand() * 0.2));
  s += g(grains, "paperCut");
  if (grass) {
    let t = "";
    for (let i = 0; i < 5; i++) {
      const gx = x + w * (0.08 + i * 0.22) + rand() * 20;
      for (let k = 0; k < 3; k++) t += P(taperRibbon([[gx + k * 8, gy + 8], [gx + k * 8 + (k - 1) * 5, gy - 10], [gx + k * 10 + (k - 1) * 8, gy - 24]], 6, 1.4, 6), dry ? "#B49A62" : V.grassDeep);
    }
    s += g(t, "paperCut");
  }
  if (cracks) {
    let c = "";
    for (let i = 0; i < 5; i++) {
      const cx0 = x + w * (0.1 + i * 0.2) + rand() * 30;
      c += P(taperRibbon([[cx0, gy + 10], [cx0 + 10, gy + 40], [cx0 - 6, gy + 70]], 5, 1, 6), W8.soil.dryDeep);
    }
    s += g(c, "paperCut");
  }
  return s;
}

/** Hạt đậu (hình hạt đậu thận). (cx, cy), r ≈ nửa chiều dài; rot độ; col { face, deep, light }; scale (trương). */
export function beanShape(cx, cy, r, { rot = 0, col = W8.bean, wrinkle = false, sx = 1 } = {}) {
  const d = blob([[-1, -0.1], [-0.78, -0.55], [-0.2, -0.66], [0.38, -0.6], [0.92, -0.32], [1, 0.12], [0.7, 0.52], [0.2, 0.5], [0, 0.3], [-0.25, 0.52], [-0.75, 0.46]].map(([u, v]) => [cx + u * r * sx, cy + v * r * 0.92]));
  const tf = rot ? ` transform="rotate(${r2(rot)} ${r2(cx)} ${r2(cy)})"` : "";
  let s = g(`<path d="${d}" fill="${col.deep}"${tf}/>`, "paperE");
  s += g(`<g${tf}>${ell(cx - r * 0.1, cy - r * 0.16, r * 0.8 * sx, r * 0.42, col.face)}${ell(cx - r * 0.25, cy - r * 0.3, r * 0.36 * sx, r * 0.14, col.light ?? col.face, ' opacity="0.75"')}${ell(cx + r * 0.02, cy + r * 0.3, r * 0.12, r * 0.07, mix(col.deep, "#000", 0.25))}</g>`, "paperFlat");
  if (wrinkle) {
    let w = "";
    for (const [u0, v0, u1, v1] of [[-0.6, -0.1, -0.1, -0.3], [-0.3, 0.1, 0.4, -0.05], [0.1, -0.4, 0.6, -0.2]]) w += P(taperRibbon([[cx + u0 * r, cy + v0 * r], [cx + u1 * r, cy + v1 * r]], 4, 2, 4), col.deep, tf);
    s += g(w, "paperCut");
  }
  return s;
}

/**
 * Hạt đậu nảy mầm theo chặng (mẫu germBean). (cx, cy) tâm hạt dưới đất; r cỡ hạt; gy mép đất (để chồi nhô lên).
 * stage: "rest" (nhỏ, nhăn, khô) | "soak" (căng tròn) | "split" (nứt vỏ, thấy kem) | "root" (rễ trắng xuống) |
 * "shoot" (rễ dài, chồi cong nhô khỏi đất, hạt teo bớt) | "full" (đoạn đọc: rễ dài có rễ con, chồi cong gần mặt đất)
 */
export function germBean(cx, cy, r, gy, stage = "split", { rootLen = null } = {}) {
  let s = "";
  const RL = rootLen ?? r * 3.2;
  const rootD = (len, w) => taperRibbon([[cx + r * 0.1, cy + r * 0.3], [cx + r * 0.2, cy + r * 0.3 + len * 0.45], [cx - r * 0.05, cy + r * 0.3 + len]], w, 2, 10);
  if (stage === "root" || stage === "shoot" || stage === "full") {
    const len = stage === "root" ? RL * 0.6 : RL;
    s += g(P(rootD(len, r * 0.16), W8.root.deep), "paperE") + g(P(rootD(len - 4, r * 0.11), W8.root.face), "paperFlat");
    if (stage !== "root") {
      let lat = "";
      for (const [t, sd] of [[0.45, -1], [0.62, 1], [0.78, -1], [0.88, 1]]) {
        const y0 = cy + r * 0.3 + len * t, x0 = cx + r * 0.12;
        lat += P(taperRibbon([[x0, y0], [x0 + sd * r * 0.5, y0 + r * 0.22], [x0 + sd * r * 0.9, y0 + r * 0.5]], r * 0.07, 1.5, 6), W8.root.face);
      }
      s += g(lat, "paperFlat");
    }
  }
  if (stage === "shoot" || stage === "full") {
    // chồi cong (móc) đi lên; "shoot" nhô khỏi đất, "full" gần mặt đất
    const top = stage === "shoot" ? gy - r * 0.9 : gy + r * 0.25;
    const sx0 = cx - r * 0.1, sy0 = cy - r * 0.4;
    s += g(P(taperRibbon([[sx0, sy0], [sx0 - r * 0.2, (sy0 + top) / 2], [sx0 + r * 0.05, top], [sx0 + r * 0.45, top + r * 0.3]], r * 0.17, r * 0.12, 12), W8.shoot.deep), "paperE");
    s += g(P(taperRibbon([[sx0 - 2, sy0], [sx0 - r * 0.2 - 2, (sy0 + top) / 2], [sx0 + r * 0.03, top - 2], [sx0 + r * 0.42, top + r * 0.28]], r * 0.11, r * 0.08, 12), W8.shoot.face), "paperFlat");
    if (stage === "shoot") s += g(ell(sx0 + r * 0.52, top + r * 0.34, r * 0.2, r * 0.12, W8.shoot.light, ` transform="rotate(30 ${r2(sx0 + r * 0.52)} ${r2(top + r * 0.34)})"`), "paperFlat");
  }
  const sc = stage === "rest" ? 0.78 : stage === "shoot" ? 0.88 : 1.08;
  const col = stage === "rest" ? W8.bean.dry !== undefined ? { face: W8.bean.dry, deep: W8.bean.dryDeep, light: mix(W8.bean.dry, "#FFF", 0.2) } : W8.bean : W8.bean;
  s += beanShape(cx, cy, r * sc, { rot: -8, col, wrinkle: stage === "rest" });
  if (stage === "split" || stage === "root" || stage === "shoot" || stage === "full") {
    // khe nứt: phần kem bên trong
    s += g(P(taperRibbon([[cx - r * 0.75 * sc, cy - r * 0.05], [cx - r * 0.1, cy - r * 0.18], [cx + r * 0.7 * sc, cy - r * 0.02]], r * (stage === "split" ? 0.07 : 0.12), r * 0.04, 10), W8.cotyledon.face), "paperFlat");
  }
  return s;
}

/** Giọt nước giấy (đỉnh nhọn). */
export function drop(x, y, r, col = W8.drop) {
  const d = `M${r2(x)} ${r2(y - r * 1.6)} C${r2(x + r * 0.5)} ${r2(y - r * 0.8)} ${r2(x + r)} ${r2(y - r * 0.3)} ${r2(x + r)} ${r2(y + r * 0.15)} A${r2(r)} ${r2(r)} 0 0 1 ${r2(x - r)} ${r2(y + r * 0.15)} C${r2(x - r)} ${r2(y - r * 0.3)} ${r2(x - r * 0.5)} ${r2(y - r * 0.8)} ${r2(x)} ${r2(y - r * 1.6)} Z`;
  return g(P(d, col.deep, ` transform="translate(1.5 2)"`) + P(d, col.face), "paperFlat") + g(ell(x - r * 0.35, y - r * 0.25, r * 0.22, r * 0.32, col.light, ' opacity="0.85"'), "paperCut");
}

/**
 * Cây có hoa theo chặng trên thẻ đất (mẫu plantCycle). (x, y, w, h) khung; gy mép đất.
 * stage: seed | sprout | flower | pollinate (phóng vào bông hoa, ong bay đi) | fertilise (quả xanh bổ dọc) | spread
 */
export function plantStage(x, y, w, h, stage, { seed = 6 } = {}) {
  const gy = y + h * 0.66, cx = x + w * 0.5;
  if (stage === "pollinate") {
    let s = rect(x - 4, y - 4, w + 8, h + 8, W8.skyPale);
    s += g(P(tornBand(x - 10, x + w + 10, y + h * 0.9, y + h + 10, 5, 4), V.grassDeep), "paperFlat");
    s += flowerSection(cx - w * 0.06, y + h * 0.86, w / 1024 * 1.55, { stem: true, pollenDots: true });
    s += bee69(x + w * 0.83, y + h * 0.2, w * 0.055, -14);
    let trail = "";
    for (const [u, v] of [[0.7, 0.28], [0.64, 0.33], [0.58, 0.36]]) trail += circ(x + w * u, y + h * v, w * 0.008, W8.pollen);
    return s + g(trail, "paperCut");
  }
  let s = soilCard(x, y, w, h, gy, { seed });
  const bx = cx, by = gy + h * 0.15;
  const stemD = (top, lean = 0) => taperRibbon([[cx, gy + 6], [cx + lean * 0.5, (gy + top) / 2], [cx + lean, top]], w * 0.022, w * 0.012, 10);
  const leafAt = (lx, ly, deg, L) => {
    const d = petalPath(lx, ly, deg, L, L * 0.42);
    return P(d, W8.shoot.deep) + P(petalPath(lx + 1, ly - 2, deg, L * 0.92, L * 0.34), W8.shoot.face);
  };
  if (stage === "seed") return s + beanShape(bx, by, w * 0.1, { rot: -10 });
  if (stage === "sprout") {
    s += g(P(taperRibbon([[bx, by + w * 0.03], [bx + 6, by + h * 0.12], [bx - 4, by + h * 0.22]], w * 0.016, 2, 8), W8.root.face), "paperFlat");
    s += g(P(stemD(gy - h * 0.16), W8.shoot.deep), "paperFlat");
    s += g(leafAt(cx, gy - h * 0.16, -150, w * 0.15) + leafAt(cx, gy - h * 0.16, -30, w * 0.15), "paperE");
    return s + beanShape(bx - w * 0.07, by - h * 0.02, w * 0.05, { rot: 20, col: { face: "#B79067", deep: "#8C6A44" } });
  }
  // cây lớn (flower, fertilise, spread)
  const top = gy - h * 0.54, dry = stage === "spread";
  const stemCol = dry ? W8.wilt.deep : W8.shoot.deep;
  s += g(P(stemD(top, w * 0.01), stemCol), "paperE");
  let lv = "";
  for (const [t, deg, L] of [[0.2, -160, 0.18], [0.3, -22, 0.19], [0.48, -152, 0.16], [0.58, -30, 0.16], [0.74, -145, 0.12]]) {
    const ly = gy - (gy - top) * t;
    if (dry) lv += P(petalPath(cx, ly, deg + (deg < -90 ? 25 : -25), w * L, w * L * 0.36), W8.wilt.face);
    else lv += leafAt(cx, ly, deg, w * L);
  }
  s += g(lv, "paperE");
  if (stage === "flower") {
    for (const [dx, dy, rr] of [[0, 0, 1], [w * 0.2, h * 0.14, 0.8]]) {
      const fx = cx + dx, fy = top + dy;
      if (dx) s += g(P(taperRibbon([[cx + w * 0.005, top + h * 0.2], [fx, fy + h * 0.02]], w * 0.01, w * 0.008, 6), W8.shoot.deep), "paperFlat");
      s += flower5(fx, fy, w * 0.1 * rr, { petal: W8.petal.face, back: W8.petal.deep, center: W8.anther.face, turn: -90 + dx * 0.1 });
    }
    return s;
  }
  if (stage === "fertilise") {
    // cánh đã rụng; quả xanh non bổ dọc thấy ba hạt non (bầu nhuỵ phình)
    const fy = top - h * 0.02;
    s += g(ell(cx, fy, w * 0.11, w * 0.15, W8.ovary.deep), "paperE") + g(ell(cx - 2, fy - 2, w * 0.088, w * 0.128, W8.ovary.light), "paperFlat");
    let sd = "";
    for (const v of [-0.08, 0.0, 0.08]) sd += ell(cx, fy + h * v, w * 0.03, w * 0.024, W8.ovule.face);
    s += g(sd, "paperFlat") + g(P(taperRibbon([[cx, fy - w * 0.12], [cx + 3, fy - w * 0.18]], w * 0.012, w * 0.006, 4), W8.style.deep), "paperCut");
    // một cánh rụng dưới đất
    return s + g(P(petalPath(cx + w * 0.2, gy + 4, 170, w * 0.07, w * 0.03), W8.petal.face), "paperFlat");
  }
  // spread: quả chín nứt, hạt rơi bay ra xa
  const fx = cx + w * 0.01, fy = top;
  s += g(P(petalPath(fx - w * 0.02, fy + w * 0.06, -115, w * 0.2, w * 0.08), "#A07B47") + P(petalPath(fx + w * 0.02, fy + w * 0.06, -65, w * 0.2, w * 0.08), "#8E6A3C"), "paperE");
  const rand = rng(seed);
  for (const [u, v] of [[0.62, 0.2], [0.74, 0.32], [0.86, 0.5], [0.3, 0.42], [0.2, 0.58], [0.78, 0.64]]) s += beanShape(x + w * u, y + h * v, w * 0.03, { rot: rand() * 180, col: { face: "#7A5634", deep: "#5A3E26" } });
  return s;
}

/** Nền bảng cycle 5:6: trời nhạt, dải đất nâu nhạt ở đáy, sáu đốm giấy kem nhạt xếp vòng tròn. */
export function plantRing(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#E4ECE8");
  s += g(P(tornBand(-20, W + 20, H * 0.8, H + 20, 8, 3), "#C6A87E"), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.84, H + 20, 7, 7), "#D2B68E"), "paperFlat");
  let spots = "";
  for (let i = 0; i < 6; i++) {
    const [px, py] = at(W / 2, H * 0.47, Math.min(W, H) * 0.34, -90 + i * 60);
    spots += circ(px, py, W * 0.105, "#F4EEDF");
  }
  return s + g(spots, "paperFlat");
}

/** Cây con nhỏ hai–bốn lá; (x, gy) gốc; h cao; tone 0..1 đậm nhạt; shape 0..1 lá tròn/dài. */
export function seedlingSmall(x, gy, h, { tone = 0.5, shape = 0.5, leaves = 2, lean = 0 } = {}) {
  const face = mix("#A8CB78", "#4F7A38", tone), deep = mix(face, "#2E4A22", 0.3);
  let s = g(P(taperRibbon([[x, gy + 4], [x + lean * 0.5, gy - h * 0.5], [x + lean, gy - h]], h * 0.06 + 3, h * 0.035 + 2, 8), deep), "paperFlat");
  let lv = "";
  const L = h * (0.42 + shape * 0.2), Wd = 0.62 - shape * 0.3;
  const tops = leaves >= 4 ? [[1, -150], [1, -30], [0.62, -165], [0.62, -15]] : [[1, -150], [1, -30]];
  for (const [t, deg] of tops) {
    const lx = x + lean * t, ly = gy - h * t;
    lv += P(petalPath(lx, ly, deg, L * (t < 1 ? 0.8 : 1), L * Wd), deep) + P(petalPath(lx + 1, ly - 2, deg, L * 0.9 * (t < 1 ? 0.8 : 1), L * Wd * 0.8), face);
  }
  return s + g(lv, "paperE");
}

/** Quả đậu bổ đôi lộ n hạt. (cx, cy) tâm; L dài. */
export function podOpen(cx, cy, L, { n = 5, rot = -8 } = {}) {
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"`;
  const pod = (k, col) => `<path d="${blob([[cx - L / 2, cy], [cx - L * 0.3, cy - L * 0.13 * k], [cx + L * 0.2, cy - L * 0.14 * k], [cx + L / 2, cy - L * 0.02], [cx + L * 0.3, cy + L * 0.12 * k], [cx - L * 0.2, cy + L * 0.12 * k]])}" fill="${col}"${tf}/>`;
  let s = g(pod(1.15, "#6C9147"), "paperE") + g(pod(0.86, "#CFE0A8"), "paperFlat");
  let sd = "";
  for (let i = 0; i < n; i++) sd += ell(cx - L * 0.34 + (i * L * 0.68) / (n - 1), cy, L * 0.062, L * 0.07, i === 2 ? "#7FA055" : "#8DB062");
  return s + g(`<g${tf}>${sd}</g>`, "paperE");
}

/** Cây dâu tây: khóm lá ba chẽ, có thể có hoa trắng, quả đỏ. (x, gy) gốc; s = 1 ≈ cao 200. wilt: héo nâu. */
export function strawberry(x, gy, s = 1, { berries = 0, flowers = 0, seed = 3, tone = 0, wilt = false, lean = 0 } = {}) {
  const C = W8.strawberry, rand = rng(seed);
  const lf = wilt ? W8.wilt.face : mix(C.leaf, tone > 0 ? "#2E5A22" : "#A8CB78", Math.abs(tone) * 0.45);
  const ld = wilt ? W8.wilt.deep : C.leafDeep;
  let stems = "", leaves = "";
  const n = 4;
  for (let i = 0; i < n; i++) {
    const a = -150 + (i * 120) / (n - 1) + (rand() - 0.5) * 14 + lean;
    const len = s * (120 + rand() * 50) * (wilt ? 0.7 : 1);
    const [ex, ey] = at(x, gy, len, wilt ? a + (a < -90 ? -25 : 25) : a);
    stems += P(taperRibbon([[x, gy], [(x + ex) / 2, (gy + ey) / 2 - (wilt ? -8 : 6)], [ex, ey]], 6 * s, 4 * s, 6), ld);
    for (const k of [-1, 0, 1]) {
      const [lx, ly] = at(ex, ey, s * 34, a + k * 50);
      leaves += P(petalPath(ex, ey, a + k * 50 + (wilt ? 60 : 0), s * 62, s * 40), ld) + P(petalPath(ex, ey - 1, a + k * 50 + (wilt ? 60 : 0), s * 56, s * 32), lf);
      void lx; void ly;
    }
  }
  let o = g(stems, "paperFlat") + g(leaves, "paperE");
  let fr = "";
  for (let i = 0; i < berries; i++) {
    const bx = x + (i - (berries - 1) / 2) * s * 46, by = gy - s * 14;
    fr += P(blob([[bx - s * 18, by - s * 14], [bx + s * 18, by - s * 14], [bx + s * 12, by + s * 10], [bx, by + s * 22], [bx - s * 12, by + s * 10]]), C.berry) + ell(bx, by - s * 16, s * 14, s * 5, C.leafDeep);
  }
  for (let i = 0; i < flowers; i++) fr += flower5(x + (i ? 1 : -1) * s * 56, gy - s * 150 - i * s * 20, s * 22, { petal: C.flower, back: "#E3DCCB", center: W8.anther.face });
  return o + (fr ? g(fr, "paperE") : "");
}
/** Thân bò dâu tây nối (x0, y0) → (x1, y1), võng xuống chạm đất. */
export function runner(x0, y0, x1, y1, s = 1) {
  const mx = (x0 + x1) / 2, my = Math.max(y0, y1) - 26 * s;
  return g(P(taperRibbon([[x0, y0], [mx, my], [x1, y1]], 5 * s, 4 * s, 10), W8.strawberry.runner), "paperFlat");
}

// ---------------------------------------------------------------------------
// BÀI 6 · HẠT NGỦ, NẢY MẦM

/** Hạt đậu to bổ đôi (mặt cắt): vỏ nâu, hai lá mầm kem vàng, phôi xanh nhạt có rễ mầm nhọn và chồi hai lá non. */
export function seedInside(cx, cy, r, { lit = null } = {}) {
  const d = blob([[-1, -0.1], [-0.8, -0.6], [-0.15, -0.72], [0.45, -0.64], [0.95, -0.3], [1, 0.15], [0.72, 0.6], [0.18, 0.62], [-0.02, 0.4], [-0.28, 0.62], [-0.8, 0.5]].map(([u, v]) => [cx + u * r, cy + v * r]));
  const di = blob([[-0.9, -0.08], [-0.72, -0.52], [-0.14, -0.62], [0.4, -0.55], [0.85, -0.26], [0.9, 0.12], [0.65, 0.5], [0.18, 0.52], [-0.02, 0.3], [-0.26, 0.52], [-0.72, 0.42]].map(([u, v]) => [cx + u * r, cy + v * r]));
  let s = g(P(d, W8.bean.deep), "paperLift") + g(P(di, W8.cotyledon.face), "paperE");
  s += g(P(taperRibbon([[cx - r * 0.8, cy - r * 0.02], [cx, cy - r * 0.08], [cx + r * 0.8, cy + r * 0.02]], r * 0.025, r * 0.02, 10), W8.cotyledon.deep), "paperCut");
  // phôi ở mép dưới giữa (rốn hạt)
  const ex = cx - r * 0.06, ey = cy + r * 0.24;
  s += g(P(taperRibbon([[ex, ey - r * 0.02], [ex + r * 0.02, ey + r * 0.18], [ex - r * 0.02, ey + r * 0.32]], r * 0.11, r * 0.03, 8), W8.embryo.deep), "paperE"); // rễ mầm nhọn
  s += g(ell(ex, ey - r * 0.06, r * 0.1, r * 0.09, W8.embryo.face), "paperFlat");
  s += g(P(petalPath(ex, ey - r * 0.12, -130, r * 0.16, r * 0.07), W8.embryo.deep) + P(petalPath(ex, ey - r * 0.12, -50, r * 0.16, r * 0.07), W8.embryo.deep), "paperFlat");
  return s;
}

/** Mặt cắt cát (Dừng lại nghĩ bài 6). */
export function sandPocket(cx, cy, r, { wet = true, rain = false, seed = 4 } = {}) {
  const gy = cy - r * 0.1;
  let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#D6E2E2");
  s += g(P(tornBand(cx - r - 10, cx + r + 10, gy - 4, cy + r + 10, 6, seed), wet ? W8.sand.wetDeep : W8.sand.deep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, gy + 8, cy + r + 10, 5, seed + 2), wet ? W8.sand.wet : W8.sand.face), "paperFlat");
  const rand = rng(seed + 5);
  let gr = "";
  for (let i = 0; i < 34; i++) gr += circ(cx - r + rand() * 2 * r, gy + 30 + rand() * r, 2.5 + rand() * 3, mix(W8.sand.wet, "#FFF", 0.25));
  s += g(gr, "paperCut");
  if (rain) {
    let rs = "";
    for (let i = 0; i < 9; i++) {
      const x0 = cx - r * 0.8 + i * r * 0.2, y0 = cy - r * 0.85 + (i % 3) * 24;
      rs += P(taperRibbon([[x0, y0], [x0 - 10, y0 + 60]], 2, 6, 4), W8.drop.deep, ' opacity="0.8"');
    }
    s += g(rs, "paperCut");
  }
  return { s, gy };
}

/**
 * Hai đĩa nhựa trắng trên bàn gỗ sáng (nhìn chéo), giấy ăn, mỗi đĩa năm hạt đậu xanh. (mẫu twoPlates)
 * left/right: { wet, sprout } · shelf: hai đĩa trên kệ gỗ trong nhà (ánh sáng dịu) · drops: giọt nước trên giấy ẩm.
 */
export function twoPlates(W, H, { left = {}, right = {}, shelf = false, drops = false } = {}) {
  let s = "";
  if (shelf) {
    s += rect(-5, -5, W + 10, H + 10, "#E6DCC6");
    s += g(rect(W * 0.04, H * 0.06, W * 0.2, H * 0.42, "#D3E0E0", ' rx="10"') + rect(W * 0.06, H * 0.08, W * 0.16, H * 0.38, "#E8EFEC", ' rx="6"'), "paperFlat"); // cửa sổ xa, ánh sáng dịu
    s += g(rect(-10, H * 0.62, W + 20, H * 0.07, W8.wood.deep), "paperLift") + g(rect(-10, H * 0.6, W + 20, H * 0.05, W8.wood.face), "paperE");
    s += g(rect(-10, H * 0.69, W + 20, H, "#DCD1B8"), "paperFlat");
  } else {
    s += rect(-5, -5, W + 10, H + 10, W8.wood.face);
    let gr = "";
    for (let i = 0; i < 6; i++) gr += P(taperRibbon([[-10, H * (0.1 + i * 0.17)], [W * 0.5, H * (0.12 + i * 0.17)], [W + 10, H * (0.09 + i * 0.17)]], 3, 3, 8), W8.wood.light, ' opacity="0.7"');
    s += g(gr, "paperCut");
  }
  const plateY = shelf ? H * 0.53 : H * 0.55, prx = W * 0.22, pry = shelf ? H * 0.14 : H * 0.3;
  for (const [cx, o] of [[W * 0.27, left], [W * 0.73, right]]) {
    s += g(ell(cx, plateY + 6, prx, pry, W8.plate.deep), "paperLift") + g(ell(cx, plateY, prx, pry, W8.plate.face), "paperE") + g(ell(cx, plateY + pry * 0.06, prx * 0.8, pry * 0.78, W8.plate.rim), "paperCut");
    const tw = o.wet ? W8.towel.wet : W8.towel.dry, td = o.wet ? W8.towel.wetDeep : W8.towel.dryDeep;
    const tp = [[cx - prx * 0.6, plateY - pry * 0.46], [cx + prx * 0.6, plateY - pry * 0.52], [cx + prx * 0.64, plateY + pry * 0.48], [cx - prx * 0.58, plateY + pry * 0.52]];
    s += g(P(poly(tp.map(([a, b]) => [a + 3, b + 3])), td) + P(poly(tp), tw), "paperFlat");
    const rand = rng(cx | 0);
    const SP = [[-0.4, -0.22], [0.06, -0.3], [0.36, -0.06], [-0.2, 0.2], [0.18, 0.26]];
    let beans = "";
    for (const [u, v] of SP) {
      const bx = cx + u * prx, by = plateY + v * pry, br = W * 0.036;
      if (o.sprout) {
        beans += g(P(taperRibbon([[bx + br * 0.4, by + br * 0.2], [bx + br * 1.6, by + br * 0.7], [bx + br * 2.8, by + br * 0.5]], br * 0.34, 3, 6), W8.root.deep) + P(taperRibbon([[bx + br * 0.4, by + br * 0.15], [bx + br * 1.6, by + br * 0.62], [bx + br * 2.7, by + br * 0.44]], br * 0.24, 2, 6), W8.root.face), "paperFlat");
        beans += beanShape(bx, by, br * 1.15, { rot: rand() * 60 - 30, col: { face: W8.mung.light, deep: W8.mung.deep, light: "#C2D89A" } });
        beans += g(P(taperRibbon([[bx - br * 0.6, by - br * 0.05], [bx + br * 0.6, by - br * 0.1]], 3, 2, 4), "#F1E8C2"), "paperCut");
      } else beans += beanShape(bx, by, br * (o.wet ? 0.92 : 0.88), { rot: rand() * 60 - 30, col: W8.mung });
    }
    s += beans;
    if (o.wet && drops) for (const [u, v] of [[-0.42, 0.34], [0.46, 0.12], [-0.02, 0.4]]) s += drop(cx + u * prx, plateY + v * pry, W * 0.012);
  }
  return s;
}

/**
 * Hai hộp nhựa trong đậy nắp, mỗi hộp một nắm hạt (mẫu twoBoxes). (x, y, w, h) khung; lit: null | "cold" | "warm" | "both".
 * bigDrops: hộp ấm có giọt nước to.
 */
export function twoBoxes(x, y, w, h, { lit = null, bigDrops = false } = {}) {
  let s = rect(x - 4, y - 4, w + 8, h + 8, "#EAE1CC");
  s += g(rect(x - 10, y + h * 0.78, w + 20, h * 0.3, "#D8C9A6"), "paperFlat");
  const bw = w * 0.36, bh = h * 0.42, by = y + h * 0.78 - bh;
  for (const [bx, kind] of [[x + w * 0.08, "cold"], [x + w * 0.56, "warm"]]) {
    const on = lit == null || lit === "both" || lit === kind;
    const k = on ? 0 : 0.6;
    const aura = kind === "cold" ? W8.frost : W8.warm;
    s += g(rect(bx - 16, by - 34, bw + 32, bh + 50, dim(aura, k * 0.8), ` rx="26" opacity="${on ? 0.9 : 0.5}"`), "paperCut");
    if (kind === "cold") {
      let fr = "";
      const rand = rng(5);
      for (let i = 0; i < 14; i++) fr += circ(bx - 10 + rand() * (bw + 20), by - 26 + (i % 2 ? bh + 30 : 0) + rand() * 10, 5 + rand() * 5, dim("#FFFFFF", k));
      s += g(fr, "paperFlat");
    }
    s += g(rect(bx, by, bw, bh, dim(W8.box.deep, k), ' rx="14"'), "paperE") + g(rect(bx + 6, by + 6, bw - 12, bh - 10, dim(W8.box.face, k), ' rx="10" opacity="0.92"'), "paperFlat");
    s += g(rect(bx - 8, by - 18, bw + 16, 26, dim(W8.box.lid, k), ' rx="10"'), "paperE");
    const rand = rng(kind === "cold" ? 3 : 9);
    let seeds = "";
    for (let i = 0; i < 16; i++) seeds += ell(bx + bw * 0.16 + rand() * bw * 0.68, by + bh * 0.62 + rand() * bh * 0.26, 9, 7, dim(i % 3 ? W8.bean.face : W8.bean.light, k));
    s += g(seeds, "paperFlat");
    if (kind === "warm") {
      const n = bigDrops ? 6 : 3, rr = bigDrops ? w * 0.016 : w * 0.009;
      for (let i = 0; i < n; i++) s += drop(bx + bw * (0.18 + (i % 3) * 0.3), by + bh * (0.2 + Math.floor(i / 3) * 0.22), rr, { face: dim(W8.drop.face, k), deep: dim(W8.drop.deep, k), light: W8.drop.light });
    }
  }
  return s;
}

/** Bồ công anh: cuống, quả cầu lông trắng. (x, gy) gốc; h cao. */
export function dandelion(x, gy, h, { full = 0.6 } = {}) {
  let s = g(P(taperRibbon([[x, gy], [x + h * 0.04, gy - h * 0.5], [x, gy - h]], h * 0.03, h * 0.02, 8), "#7E9A55"), "paperFlat");
  let lv = "";
  for (const deg of [-165, -140, -40, -15]) lv += P(petalPath(x, gy, deg, h * 0.34, h * 0.08), "#6F9A45");
  s += g(lv, "paperE");
  const cy = gy - h, R = h * 0.2;
  let puff = circ(x, cy, R * 0.98, "#EEEAE0", ' opacity="0.65"');
  for (let i = 0; i < 26; i++) {
    if (i / 26 > full + 0.35 && i % 2) continue;
    const [px, py] = at(x, cy, R, i * (360 / 26));
    puff += P(taperRibbon([[x, cy], [px, py]], 1.5, 1.2, 3), "#FBF8F0") + circ(px, py, R * 0.12, "#FBF8F0", ' opacity="0.9"');
  }
  s += g(puff, "paperFlat") + g(circ(x, cy, R * 0.12, "#B9A67A"), "paperCut");
  return s;
}
/** Một hạt bồ công anh có túm lông bay: (x, y) đầu hạt; s cỡ; rot. */
export function fluffSeed(x, y, s = 1, rot = 0) {
  let o = P(taperRibbon([[x, y], [x, y - 30 * s]], 2.2 * s, 1.2 * s, 3), "#B9A67A") + ell(x, y + 5 * s, 3 * s, 7 * s, "#8E7A50");
  for (let i = 0; i < 9; i++) {
    const [px, py] = at(x, y - 30 * s, 16 * s, -170 + i * 20);
    o += P(taperRibbon([[x, y - 30 * s], [px, py]], 1.4 * s, 1 * s, 3), "#FBF8F0");
  }
  return g(`<g transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})">${o}</g>`, "paperFlat");
}

// ---------------------------------------------------------------------------
// BÀI 7 · CÁ HỒI, ĐI XA ĐỂ SINH SẢN

/**
 * Cá hồi nhìn ngang. (x, y) tâm thân; s = 1 ≈ dài 300. kind: "sea" (bạc, lưng xanh xám) | "red" (đỏ sinh sản, đầu xanh,
 * hàm hơi khoằm) | "fry" (cá con có vạch sẫm hai bên). dir = 1 đầu quay phải. rot độ. leap: thân cong nhẹ.
 */
export function salmon(x, y, s = 1, { kind = "sea", dir = 1, rot = 0, col = null, eyeOn = true, gill = true, clean = false } = {}) {
  const c = col ?? (kind === "red" ? W8.salmonRed : kind === "fry" ? W8.salmonFry : W8.salmonSea);
  const L = mk(x, y, s, dir);
  const body = blob([L.pt(-118, 0), L.pt(-70, -36), L.pt(10, -50), L.pt(90, -34), L.pt(140, -6), L.pt(132, 14), L.pt(80, 32), L.pt(-10, 38), L.pt(-80, 26)]);
  const back = blob([L.pt(-116, -2), L.pt(-70, -34), L.pt(10, -48), L.pt(90, -32), L.pt(138, -6), L.pt(90, -10), L.pt(10, -14), L.pt(-70, -8)]);
  const belly = blob([L.pt(-80, 22), L.pt(-10, 34), L.pt(80, 28), L.pt(124, 12), L.pt(80, 12), L.pt(-10, 16)]);
  const tail = poly([L.pt(-110, 0), L.pt(-170, -44), L.pt(-156, 0), L.pt(-172, 42)]);
  const fin = poly([L.pt(-10, -46), L.pt(10, -78), L.pt(34, -46)]) + " " + poly([L.pt(-60, 24), L.pt(-48, 46), L.pt(-34, 26)]) + " " + poly([L.pt(40, 28), L.pt(56, 52), L.pt(66, 26)]);
  const tf = rot ? ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"` : "";
  let o = g(P(tail, c.fin) + P(fin, c.fin), "paperE") + (clean
    ? (() => { const id = `sk${Math.round(x)}_${Math.round(y)}`; const big = (d) => d; return g(P(body, c.back), "paperE") + `<clipPath id="${id}">${P(body, "#000")}</clipPath><g clip-path="url(#${id})">` + g(P(blob([L.pt(-130, 4), L.pt(-70, 0), L.pt(10, 4), L.pt(90, 2), L.pt(150, 4), L.pt(150, 60), L.pt(-130, 60)]), c.face), "paperFlat") + g(P(belly, c.belly, ' opacity="0.9"'), "paperFlat") + "</g>"; })()
    : g(P(body, c.face), "paperE") + g(P(back, c.back) + P(belly, c.belly, ' opacity="0.9"'), "paperFlat"));
  if (kind === "red") o += g(P(blob([L.pt(84, -32), L.pt(138, -8), L.pt(146, 8), L.pt(124, 22), L.pt(86, 26), L.pt(76, 0)]), c.head), "paperFlat") + g(P(poly([L.pt(136, 6), L.pt(152, 14), L.pt(134, 18)]), c.head), "paperCut");
  if (kind === "fry") {
    let pm = "";
    for (let i = 0; i < 7; i++) pm += ell(L.X(-70 + i * 24), L.Y(-2), 7 * s, 12 * s, c.parr);
    o += g(pm, "paperCut");
  }
  if (eyeOn) o += eye(L.X(112), L.Y(-10), 6 * s, { dir });
  // nắp mang: vệt cong
  if (gill) o += g(P(taperRibbon([L.pt(92, -24), L.pt(84, 0), L.pt(92, 22)], 3 * s, 3 * s, 6), mix(c.face, "#000", 0.18)), "paperCut");
  return `<g${tf}>${o}</g>`;
}

/** Ổ trứng cá hồi màu cam (cụm tròn). (cx, cy) tâm; r cụm; n quả. */
export function roe(cx, cy, r, { n = 12, seed = 5, er = null } = {}) {
  const rand = rng(seed), rr = er ?? r * 0.22;
  let back = "", face = "", hi = "";
  for (let i = 0; i < n; i++) {
    const a = rand() * 360, d = Math.sqrt(rand()) * (r - rr);
    const [px, py] = at(cx, cy, d, a);
    back += circ(px + 1.5, py + 2, rr, W8.roe.deep);
    face += circ(px, py, rr * 0.92, W8.roe.face);
    hi += circ(px - rr * 0.32, py - rr * 0.32, rr * 0.28, W8.roe.light, ' opacity="0.9"') + circ(px + rr * 0.15, py + rr * 0.1, rr * 0.14, "#8E3B1E", ' opacity="0.5"');
  }
  return g(back, "paperFlat") + g(face, "paperFlat") + g(hi, "paperCut");
}

/** Lớp sỏi đáy suối từ y xuống tới yb, rộng x0..x1. */
export function gravelBed(x0, x1, y, yb, { seed = 7, n = 40, scale = 1, dimK = 0 } = {}) {
  const rand = rng(seed);
  let s = g(P(tornBand(x0 - 10, x1 + 10, y, yb + 10, 6, seed), dim("#8C877C", dimK)), "paperFlat");
  let st = "";
  for (let i = 0; i < n; i++) {
    const px = x0 + rand() * (x1 - x0), py = y + 6 + rand() * (yb - y), rx = (14 + rand() * 22) * scale, ry = rx * (0.55 + rand() * 0.25);
    st += ell(px, py, rx, ry, dim(W8.gravel[i % W8.gravel.length], dimK), ` transform="rotate(${r2(rand() * 40 - 20)} ${r2(px)} ${r2(py)})"`);
  }
  return s + g(st, "paperE");
}

/** Nước trong suối (mặt cắt): nền xanh nhạt, mặt nước gợn, bọt khí nhỏ. */
export function streamWater(x, y, w, h, wy, { bubbles = 6, seed = 3, dimK = 0, ice = false } = {}) {
  let s = rect(x - 4, y - 4, w + 8, wy - y + 6, dim("#E6EDE6", dimK));
  s += g(P(tornBand(x - 10, x + w + 10, wy, y + h + 10, 5, seed, 40), dim(W8.stream.face, dimK)), "paperFlat");
  s += g(P(tornBand(x - 10, x + w + 10, wy + 8, wy + 20, 4, seed + 2, 40), dim(W8.stream.light, dimK), ' opacity="0.8"'), "paperCut");
  if (ice) s += g(P(tornBand(x - 10, x + w + 10, wy - 12, wy + 14, 4, seed + 5, 50), "#EEF5F6") + rect(x - 10, wy - 12, w + 20, 10, "#F8FCFC", ' opacity="0.9"'), "paperE");
  const rand = rng(seed + 9);
  let b = "";
  for (let i = 0; i < bubbles; i++) b += circ(x + rand() * w, wy + 30 + rand() * (h * 0.4), 4 + rand() * 4, "#F4FAFA", ' opacity="0.9"');
  return s + g(b, "paperCut");
}

/** Biển (mặt cắt): nước xanh sẫm từ wy xuống, mặt sóng; night: biển đêm. */
export function seaWater(x, y, w, h, wy, { night = false, seed = 4, sky = "#DDE6E4", dimK = 0, deep = false } = {}) {
  const c = night ? W8.seaNight : W8.sea;
  let s = rect(x - 4, y - 4, w + 8, wy - y + 8, dim(night ? "#2C3D5C" : sky, dimK));
  s += g(P(tornBand(x - 10, x + w + 10, wy, y + h + 10, 6, seed, 50), dim(deep ? c.deep : c.face, dimK)), "paperFlat");
  s += g(P(tornBand(x - 10, x + w + 10, wy + (h - (wy - y)) * 0.55, y + h + 10, 8, seed + 3, 70), dim(c.deep, dimK), ' opacity="0.6"'), "paperCut");
  return s;
}

/** Sinh vật trôi nổi nhỏ (thức ăn biển): chấm và móc nhỏ màu kem xanh. */
export function plankton(x, y, w, h, { n = 22, seed = 6, col = W8.plankton } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const px = x + rand() * w, py = y + rand() * h;
    s += i % 3 ? circ(px, py, 3 + rand() * 4, col, ' opacity="0.85"') : P(taperRibbon([[px, py], [px + 8, py - 6], [px + 14, py + 2]], 3, 1.5, 4), col, ' opacity="0.85"');
  }
  return g(s, "paperCut");
}
/** Cá nhỏ biển (bạc). */
export function smallFish(x, y, s = 1, { dir = 1, col = W8.smallFish, mouthOpen = false } = {}) {
  const L = mk(x, y, s, dir);
  let o = P(poly([L.pt(-30, 0), L.pt(-52, -16), L.pt(-48, 0), L.pt(-52, 16)]), col.deep);
  o += P(blob([L.pt(-34, 0), L.pt(-10, -16), L.pt(22, -12), L.pt(38, 0), L.pt(22, 12), L.pt(-10, 14)]), col.face);
  if (mouthOpen) o += P(poly([L.pt(38, 0), L.pt(28, -4), L.pt(28, 5)]), mix(col.deep, "#000", 0.3));
  return g(o, "paperE") + eye(L.X(24), L.Y(-3), 2.6 * s, { dir });
}

/** Cửa sông: dải đất xanh ở trên, (các) dòng sông xanh nhạt loe ra đổ vào biển; dải nước "mùi" xanh lục lan ra uốn quanh. */
export function riverMouth(x, y, w, h, { scent = true, mouths = 1, seed = 3, night = false } = {}) {
  let s = seaWater(x, y, w, h, y + h * 0.26, { seed, night, sky: W8.hills.face });
  s += g(P(tornBand(x - 20, x + w + 20, y - 10, y + h * 0.3, 8, seed + 4, 60).replace(/M/, "M"), W8.hills.face), "paperCut");
  s += g(rect(x - 10, y - 10, w + 20, h * 0.27, W8.hills.face), "paperE");
  for (let i = 0; i < mouths; i++) {
    const mx = x + w * ((i + 0.5) / mouths), k = 1 / mouths;
    s += g(P(`M${mx - w * 0.05 * Math.sqrt(k)} ${y - 10} L${mx + w * 0.05 * Math.sqrt(k)} ${y - 10} L${mx + w * 0.2 * Math.sqrt(k)} ${y + h * 0.3} L${mx - w * 0.2 * Math.sqrt(k)} ${y + h * 0.3} Z`, W8.river.face), "paperFlat");
  }
  if (scent) {
    const mx = x + w * 0.5;
    let sc = "";
    for (const [dx, k] of [[-0.12, 1], [0.0, -1], [0.12, 1]]) sc += P(taperRibbon([[mx + w * dx * 0.6, y + h * 0.28], [mx + w * dx + k * w * 0.07, y + h * 0.44], [mx + w * dx - k * w * 0.06, y + h * 0.6], [mx + w * dx + k * w * 0.09, y + h * 0.8]], w * 0.028, w * 0.008, 12), W8.scent, ' opacity="0.75"');
    s += g(sc, "paperCut");
  }
  return s;
}

/** Thẻ vòng đời cá hồi (mẫu salmonCycle), khung (x, y, w, h). */
export function salmonStage(x, y, w, h, stage) {
  const cx = x + w / 2;
  if (stage === "eggs" || stage === "spawn" || stage === "hatch") {
    const wy = y + h * 0.16;
    let s = streamWater(x, y, w, h, wy, { seed: 3 });
    s += gravelBed(x, x + w, y + h * 0.68, y + h, { seed: 7, n: 26 });
    if (stage === "eggs") s += roe(cx, y + h * 0.7, w * 0.14, { n: 16, seed: 4 });
    if (stage === "spawn") {
      s += g(ell(cx, y + h * 0.72, w * 0.2, h * 0.05, "#7E786D"), "paperCut") + roe(cx, y + h * 0.72, w * 0.07, { n: 6, seed: 9 });
      s += salmon(cx - w * 0.1, y + h * 0.4, w / 1024 * 1.5, { kind: "red", dir: 1, rot: -6 }) + salmon(cx + w * 0.16, y + h * 0.56, w / 1024 * 1.35, { kind: "red", dir: -1, rot: 8 });
    }
    if (stage === "hatch") for (const [u, v, k, d] of [[0.3, 0.42, 0.95, 1], [0.66, 0.32, 0.85, -1], [0.7, 0.56, 0.8, 1], [0.34, 0.6, 0.75, -1]]) s += salmon(x + w * u, y + h * v, w / 1024 * k, { kind: "fry", dir: d });
    return s;
  }
  if (stage === "down") {
    let s = rect(x - 4, y - 4, w + 8, h + 8, "#E3ECE6");
    s += g(P(blob([[x - 20, y + h * 0.3], [x + w * 0.4, y + h * 0.26], [x + w + 20, y + h * 0.36], [x + w + 20, y + h + 20], [x - 20, y + h + 20]]), W8.hills.face), "paperFlat");
    s += g(P(blob([[x + w * 0.05, y + h + 20], [x + w * 0.3, y + h * 0.55], [x + w * 0.7, y + h * 0.36], [x + w + 20, y + h * 0.3], [x + w + 20, y + h * 0.5], [x + w * 0.76, y + h * 0.56], [x + w * 0.6, y + h + 20]]), W8.river.face), "paperE");
    s += g(rect(x + w * 0.78, y + h * 0.27, w * 0.3, h * 0.05, W8.sea.face, ' rx="8"'), "paperFlat");
    for (const [u, v, k] of [[0.36, 0.8, 0.62], [0.5, 0.66, 0.56], [0.64, 0.54, 0.5], [0.28, 0.94, 0.58]]) s += salmon(x + w * u, y + h * v, w / 1024 * k, { kind: "sea", dir: 1, rot: -32 });
    return s;
  }
  if (stage === "sea") {
    let s = seaWater(x, y, w, h, y + h * 0.1, { seed: 6 });
    s += plankton(x, y + h * 0.2, w, h * 0.75, { n: 26 });
    for (const [u, v, d] of [[0.15, 0.3, 1], [0.86, 0.26, -1], [0.18, 0.82, 1], [0.84, 0.86, -1], [0.5, 0.16, 1]]) s += smallFish(x + w * u, y + h * v, w / 1024 * 1.1, { dir: d });
    s += salmon(cx - w * 0.06, y + h * 0.38, w / 1024 * 1.55, { kind: "sea" }) + salmon(cx + w * 0.18, y + h * 0.58, w / 1024 * 1.4, { kind: "sea" }) + salmon(cx - w * 0.14, y + h * 0.76, w / 1024 * 1.3, { kind: "sea" });
    return s;
  }
  // smell: cá to ở cửa sông
  return riverMouth(x, y, w, h, { seed: 3 }) + salmon(cx + w * 0.04, y + h * 0.68, w / 1024 * 1.7, { kind: "sea", dir: 1, rot: -62 });
}

/** Nền bảng cycle 5:6 bài 7: đồi xanh góc trên trái có suối chảy xuống thành sông qua giữa, đổ ra biển rộng nửa dưới. */
export function salmonBoard(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#E3ECE6");
  s += g(P(blob([[-20, H * 0.05], [W * 0.3, H * 0.04], [W * 0.6, H * 0.2], [W + 20, H * 0.3], [W + 20, H * 0.56], [-20, H * 0.56]]), W8.hills.far), "paperFlat");
  s += g(P(blob([[-20, H * 0.18], [W * 0.25, H * 0.12], [W * 0.5, H * 0.3], [W + 20, H * 0.42], [W + 20, H * 0.58], [-20, H * 0.58]]), W8.hills.face), "paperE");
  s += g(P(taperRibbon([[W * 0.12, H * 0.13], [W * 0.26, H * 0.26], [W * 0.5, H * 0.36], [W * 0.62, H * 0.46], [W * 0.56, H * 0.56]], W * 0.02, W * 0.13, 14), W8.river.face), "paperE");
  s += g(P(tornBand(-20, W + 20, H * 0.55, H + 20, 10, 5, 70), W8.sea.light), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.62, H + 20, 9, 8, 80), mix(W8.sea.light, W8.sea.face, 0.3)), "paperFlat");
  return s;
}

/** Sếu bay (nhìn ngang, cổ duỗi, chân duỗi sau). (x, y) tâm; s = 1 ≈ sải 220. */
export function crane(x, y, s = 1, { dir = 1, up = true } = {}) {
  const L = mk(x, y, s, dir), c = W8.crane;
  let o = P(taperRibbon([L.pt(-20, 0), L.pt(-70, 4), L.pt(-120, 10)], 6 * s, 3 * s, 6), c.dark); // chân
  o += P(blob([L.pt(-40, 0), L.pt(0, -12), L.pt(40, -6), L.pt(46, 6), L.pt(0, 12), L.pt(-36, 8)]), c.face);
  o += P(taperRibbon([L.pt(40, -2), L.pt(80, -8), L.pt(110, -10)], 8 * s, 5 * s, 6), c.face); // cổ
  o += circ(L.X(114), L.Y(-10), 9 * s, c.dark) + circ(L.X(112), L.Y(-16), 4 * s, c.cap) + P(poly([L.pt(120, -12), L.pt(146, -8), L.pt(120, -6)]), "#5A5650");
  const sg = up ? -1 : 1;
  o += P(taperRibbon([L.pt(10, -2), L.pt(-10, sg * 50), L.pt(-50, sg * 100)], 34 * s, 10 * s, 10), c.deep);
  o += P(taperRibbon([L.pt(-22, sg * 62), L.pt(-38, sg * 84), L.pt(-56, sg * 104)], 16 * s, 4 * s, 8), c.dark);
  return g(o, "paperE");
}

/** Cóc nâu sần ngồi/bò nhìn ngang. (x, y) điểm chạm đất; s = 1 ≈ dài 220. */
export function toad(x, y, s = 1, { dir = 1, crawl = false } = {}) {
  const L = mk(x, y, s, dir), c = W8.toad;
  let o = P(blob([L.pt(-80, -6), L.pt(-90, -40), L.pt(-50, -62), L.pt(20, -76), L.pt(80, -58), L.pt(110, -30), L.pt(100, -6), L.pt(40, 0), L.pt(-30, 0)]), c.face);
  o += P(blob([L.pt(-60, -40), L.pt(-90, -14), L.pt(-70, 0), L.pt(-30, -2), L.pt(-34, -30)]), c.deep); // đùi sau
  o += P(blob([L.pt(-80, 0), L.pt(-40, -4), L.pt(-20, 2), L.pt(-70, 6)]), c.deep);
  o += P(taperRibbon([L.pt(56, -24), L.pt(crawl ? 84 : 66, -8), L.pt(crawl ? 100 : 70, 2)], 14 * s, 10 * s, 6), c.deep); // chân trước
  o += P(blob([L.pt(30, -8), L.pt(80, -12), L.pt(98, -6), L.pt(60, 0)]), c.belly, ' opacity="0.9"');
  let w = "";
  const rand = rng(11);
  for (let i = 0; i < 12; i++) w += circ(L.X(-50 + rand() * 120), L.Y(-62 + rand() * 40), (4 + rand() * 4) * s, i % 2 ? c.wart : c.light);
  return g(o, "paperE") + g(w, "paperCut") + g(ell(L.X(72), L.Y(-58), 16 * s, 12 * s, c.deep), "paperFlat") + eye(L.X(76), L.Y(-60), 6 * s, { dir });
}

/** Rừng lá khô (mẫu toadWalk): (x, y, w, h); pond: ao xa bên phải; hot: Mặt Trời gắt, lá cong. Trả { s, gy }. */
export function woodFloor(x, y, w, h, { pond = true, hot = false, seed = 5, pondBig = false } = {}) {
  const gy = y + h * 0.6;
  let s = rect(x - 4, y - 4, w + 8, h + 8, hot ? "#F1DDAE" : "#DCE4D6");
  // thân cây rừng
  const rand = rng(seed);
  for (const [u, tw, col] of [[0.06, 0.07, "#7A5A3E"], [0.3, 0.05, "#8B6A4A"], [0.52, 0.06, "#6E4F35"], [0.78, 0.045, "#8B6A4A"]]) {
    s += g(rect(x + w * u, y - 10, w * tw, gy - y + 30, col), "paperE");
    if (!hot) s += g(circ(x + w * (u + tw / 2), y + h * 0.02, w * 0.12, mix(V.leaf, "#DCE4D6", 0.35)), "paperFlat");
  }
  if (hot) s += g(circ(x + w * 0.86, y + h * 0.14, w * 0.07, T.vang_hoe) + circ(x + w * 0.86, y + h * 0.14, w * 0.1, "#F6C873", ' opacity="0.45"'), "paperE");
  if (pond) {
    const px = x + w * (pondBig ? 0.7 : 0.82), pw = w * (pondBig ? 0.42 : 0.26);
    s += g(ell(px, gy + h * 0.06, pw / 2, h * 0.06, V.water), "paperFlat") + g(ell(px - pw * 0.05, gy + h * 0.055, pw * 0.38, h * 0.035, V.waterLight, ' opacity="0.8"'), "paperCut");
  }
  s += g(P(tornBand(x - 10, x + w + 10, gy + h * 0.1, y + h + 10, 6, seed + 1), hot ? "#B99366" : "#9A7A52"), "paperFlat");
  let lit = "";
  for (let i = 0; i < 40; i++) {
    const lx = x + rand() * w, ly = gy + h * 0.13 + rand() * (h * 0.38);
    lit += P(petalPath(lx, ly, rand() * 360, (hot ? 18 : 22) + rand() * 12, hot ? 6 : 10), W8.leafLitter[i % 4]);
  }
  s += g(lit, "paperFlat");
  return { s, gy: gy + h * 0.22 };
}

/** Sóc đất cuộn tròn ngủ (đuôi phủ mặt). (cx, cy) tâm; r. */
export function groundSquirrel(cx, cy, r) {
  const c = W8.squirrel;
  let o = g(circ(cx, cy, r, c.deep), "paperE") + g(circ(cx - r * 0.04, cy - r * 0.05, r * 0.9, c.face), "paperFlat");
  o += g(P(blob([[cx - r * 0.9, cy + r * 0.1], [cx - r * 0.5, cy - r * 0.6], [cx + r * 0.3, cy - r * 0.8], [cx + r * 0.8, cy - r * 0.3], [cx + r * 0.4, cy - r * 0.2], [cx - r * 0.3, cy - r * 0.1]]), c.light), "paperFlat");
  o += g(ell(cx + r * 0.25, cy + r * 0.25, r * 0.3, r * 0.24, c.deep) + circ(cx + r * 0.1, cy + r * 0.05, r * 0.12, c.deep), "paperCut");
  o += eye(cx + r * 0.32, cy + r * 0.18, r * 0.07, { closed: true });
  return o;
}

// ---------------------------------------------------------------------------
// BÀI 8 · LOÀI ĐẺ ÍT

/** Hươu đỏ cái (không đốm, không gạc). (x, y) giữa chân chạm đất; s = 1 ≈ cao 420, dài 360. */
export function hind(x, y, s = 1, { dir = 1 } = {}) {
  const L = mk(x, y, s, dir), c = W8.hind;
  let legs = "";
  for (const [lx, d] of [[-110, 1], [-80, 0], [90, 1], [118, 0]]) legs += P(taperRibbon([L.pt(lx, -190), L.pt(lx + 4, -90), L.pt(lx, 0)], 22 * s, 11 * s, 6), d ? c.deep : c.face);
  let o = g(legs, "paperE");
  o += g(P(blob([L.pt(-150, -210), L.pt(-120, -268), L.pt(40, -272), L.pt(130, -250), L.pt(150, -200), L.pt(110, -170), L.pt(-60, -166), L.pt(-140, -180)]), c.face), "paperE");
  o += g(P(blob([L.pt(-100, -180), L.pt(40, -176), L.pt(110, -180), L.pt(40, -196), L.pt(-80, -196)]), c.belly, ' opacity="0.8"') + ell(L.X(-150), L.Y(-238), 14 * s, 18 * s, c.light), "paperFlat");
  o += g(P(taperRibbon([L.pt(110, -240), L.pt(150, -320), L.pt(176, -370)], 58 * s, 34 * s, 8), c.face), "paperE");
  const head = blob([L.pt(150, -380), L.pt(196, -404), L.pt(254, -372), L.pt(262, -356), L.pt(222, -346), L.pt(170, -344)]);
  o += g(P(head, c.face), "paperE") + g(circ(L.X(258), L.Y(-362), 8 * s, T.than_tre), "paperCut");
  o += g(P(petalPath(L.X(172), L.Y(-394), dir > 0 ? -120 : -60, 64 * s, 30 * s), c.deep) + P(petalPath(L.X(160), L.Y(-388), dir > 0 ? -145 : -35, 56 * s, 26 * s), c.face), "paperE");
  o += eye(L.X(210), L.Y(-380), 6 * s, { dir });
  return o;
}

/** Hải âu lớn trắng ngồi trên ổ đất (cánh xếp dài sẫm). (x, y) đáy ổ; s = 1 ≈ dài 320. */
export function albatross(x, y, s = 1, { dir = 1, egg = true, nestOn = true, droop = false, fly = false } = {}) {
  const L = mk(x, y, s, dir), c = W8.albatross;
  let o = "";
  if (fly) {
    o += g(P(blob([L.pt(-60, -10), L.pt(-260, -40), L.pt(-300, -30), L.pt(-60, 6)]), c.wing) + P(blob([L.pt(40, -10), L.pt(250, -50), L.pt(290, -40), L.pt(40, 6)]), c.wing), "paperE");
    o += g(P(blob([L.pt(-100, 0), L.pt(-40, -22), L.pt(80, -18), L.pt(120, -4), L.pt(80, 14), L.pt(-40, 14)]), c.face), "paperE");
    o += g(P(poly([L.pt(118, -10), L.pt(160, -2), L.pt(118, 2)]), c.bill), "paperFlat") + eye(L.X(100), L.Y(-8), 4 * s, { dir });
    return o;
  }
  if (nestOn) o += g(ell(x, y - 18 * s, 150 * s, 34 * s, "#8E7A55") + ell(x, y - 26 * s, 120 * s, 22 * s, "#A99268"), "paperE");
  if (egg) o += g(ell(L.X(-60), L.Y(-46), 30 * s, 36 * s, V.egg.face), "paperE");
  o += g(P(blob([L.pt(-150, -50), L.pt(-110, -118), L.pt(0, -150), L.pt(92, -142), L.pt(124, -84), L.pt(64, -40), L.pt(-100, -36)]), c.face), "paperE");
  const wing = droop ? [L.pt(-190, -30), L.pt(-100, -112), L.pt(50, -118), L.pt(70, -92), L.pt(-40, -62), L.pt(-180, -14)] : [L.pt(-196, -66), L.pt(-100, -126), L.pt(50, -132), L.pt(72, -106), L.pt(-40, -92), L.pt(-176, -52)];
  o += g(P(blob(wing), c.wing), "paperFlat");
  o += g(P(blob([L.pt(84, -128), L.pt(116, -188), L.pt(168, -198), L.pt(194, -170), L.pt(150, -126)]), c.face), "paperE");
  o += g(P(poly([L.pt(186, -182), L.pt(246, -166), L.pt(242, -156), L.pt(188, -164)]), c.bill), "paperFlat");
  o += eye(L.X(166), L.Y(-174), 5 * s, { dir });
  return o;
}

/** Chim biển nhỏ khác loài, đứng nhìn ngang. kind: "gull" | "cormorant" | "grey" | "white". (x, y) chân; s = 1 ≈ cao 160. */
export function seabird(x, y, s = 1, { kind = "gull", dir = 1, ghost = false } = {}) {
  const L = mk(x, y, s, dir);
  const c = kind === "cormorant" ? W8.cormorant : kind === "grey" ? W8.greyBird : kind === "white" ? { face: W8.gull.face, deep: W8.gull.deep, wing: "#C9CFD2", bill: "#E7C9A0" } : W8.gull;
  const tall = kind === "cormorant" ? 1.25 : 1;
  let o = P(taperRibbon([L.pt(-6, -30), L.pt(-6, 0)], 5 * s, 4 * s, 4), "#6A5A4A") + P(taperRibbon([L.pt(8, -30), L.pt(8, 0)], 5 * s, 4 * s, 4), "#6A5A4A");
  o += P(blob([L.pt(-50, -60 * tall), L.pt(-20, -96 * tall), L.pt(30, -100 * tall), L.pt(44, -70 * tall), L.pt(24, -34), L.pt(-20, -30)]), c.face);
  o += P(blob([L.pt(-56, -56 * tall), L.pt(-26, -86 * tall), L.pt(22, -84 * tall), L.pt(10, -60 * tall), L.pt(-30, -44)]), c.wing ?? c.deep);
  o += circ(L.X(36), L.Y(-118 * tall), 20 * s, c.face) + P(poly([L.pt(50, -122 * tall), L.pt(80, -116 * tall), L.pt(50, -110 * tall)]), c.bill);
  const body = g(o, "paperE") + eye(L.X(42), L.Y(-122 * tall), 3.5 * s, { dir });
  return ghost ? absent(body) : body;
}

/** Báo nằm nghỉ (mèo kit14 nằm, màu vàng, thêm đốm). */
export function leopardRest(x, y, s = 1, { dir = 1 } = {}) {
  const c = W8.leopard;
  let o = cat(x, y, s, { dir, pose: "lie", col: { face: c.face, deep: c.deep, light: c.belly, dark: c.spot } });
  const L = mk(x, y, s, dir), rand = rng(4);
  let sp = "";
  for (let i = 0; i < 16; i++) sp += circ(L.X(-120 + rand() * 200), L.Y(-40 - rand() * 60), (5 + rand() * 4) * s, c.spot, ' opacity="0.85"');
  return o + g(sp, "paperCut");
}

/** Đàn voi trên đất (mẫu halfHerd / elephantYears). spots = [[u (0..1), s, {young, ghost-absent, thin}]] trên nền (x, w, gy). */
export function herd(x, w, gy, spots) {
  let s = "";
  for (const [u, k, o = {}] of spots) {
    const e = elephant(x + w * u, gy + (o.dy ?? 0), k, { young: !!o.young, dir: o.dir ?? 1, tusks: !o.young && !o.female, trunk: o.trunk ?? "down" });
    s += o.absent ? absent(e) : e;
  }
  return s;
}

/** Đất khô nứt / đất xanh lại (nền elephantYears). green 0..1. Trả { s, gy }. */
export function elephantLand(x, y, w, h, { green = 0, seed = 6, sky = null } = {}) {
  const gy = y + h * 0.56;
  const skyC = sky ?? mix("#F2E2B2", "#D8E6E2", green);
  let s = rect(x - 4, y - 4, w + 8, gy - y + 20, skyC);
  const face = mix(W8.cracked.face, V.grassTop, green), deep = mix(W8.cracked.deep, V.grassDeep, green);
  s += g(P(tornBand(x - 20, x + w + 20, gy - 4, y + h + 20, 7, seed), deep), "paperFlat") + g(P(tornBand(x - 20, x + w + 20, gy + 8, y + h + 20, 6, seed + 3), face), "paperFlat");
  const rand = rng(seed + 2);
  if (green < 0.5) {
    let c = "";
    for (let i = 0; i < 9; i++) {
      const cx0 = x + rand() * w, cy0 = gy + 30 + rand() * (y + h - gy - 40);
      c += P(taperRibbon([[cx0, cy0], [cx0 + 30, cy0 + 8], [cx0 + 52, cy0 - 6], [cx0 + 80, cy0 + 4]], 4, 1.5, 6), W8.cracked.crack, ` opacity="${r2(1 - green * 1.6)}"`);
    }
    s += g(c, "paperCut");
  } else {
    let t = "";
    for (let i = 0; i < 10; i++) {
      const tx = x + rand() * w, ty = gy + 24 + rand() * (y + h - gy - 30);
      for (let k = 0; k < 3; k++) t += P(taperRibbon([[tx + k * 9, ty], [tx + k * 9 + (k - 1) * 5, ty - 16], [tx + k * 11 + (k - 1) * 9, ty - 30]], 6, 1.4, 6), V.grassDeep);
    }
    s += g(t, "paperCut");
  }
  return { s, gy };
}

/** Vách đá trên biển có một đàn chim (mẫu twoSeabirds). (x, w) vùng; top đỉnh; kind "grey" | "white"; fill 0..1 phần còn. */
export function cliffColony(x, w, top, baseY, { kind = "grey", n = 8, fill = 0.5, dimK = 0, seed = 3 } = {}) {
  const rand = rng(seed);
  const pts = [[x, baseY], [x + w * 0.05, top + 40], [x + w * 0.3, top + 6], [x + w * 0.7, top], [x + w * 0.95, top + 30], [x + w, baseY]];
  let s = g(P(blob(pts), dim(W8.rock.deep, dimK)), "paperLift") + g(P(blob(pts.map(([a, b]) => [a + 8, b + 10])), dim(W8.rock.face, dimK)), "paperE");
  // hai gờ đá
  for (const v of [0.35, 0.65]) s += g(rect(x + w * 0.1, top + (baseY - top) * v, w * 0.8, 12, dim(W8.rock.light, dimK), ' rx="6"'), "paperFlat");
  let birds = "";
  const sc = kind === "white" ? 0.95 : 0.6;
  const keep = Math.round(n * fill);
  const order = Array.from({ length: n }, (_, i) => i).sort(() => rand() - 0.5);
  for (let i = 0; i < n; i++) {
    const row = i % 3, col = Math.floor(i / 3), cols = Math.ceil(n / 3);
    const bx = x + w * (0.18 + (col + (row % 2) * 0.5) * (0.64 / cols)), by = row === 0 ? top + 18 : top + (baseY - top) * (row === 1 ? 0.35 : 0.65) + 4;
    let b = seabird(bx, by, sc, { kind, dir: i % 2 ? 1 : -1 });
    if (order.indexOf(i) >= keep) b = absent(b);
    else if (dimK) b = `<g opacity="${r2(1 - dimK * 0.6)}">${b}</g>`;
    birds += b;
  }
  return s + birds;
}
