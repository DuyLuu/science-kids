// SK-106 (designer 1, 04/12, lượt 7): bộ mảnh giấy cắt chung và máy xuất cho Scientist #7 "Vòng đời và sinh sản".
// Designer 1 vẽ bài 1–4 (bai1.mjs … bai4.mjs), designer 2 vẽ bài 5–8 và import file này. Thêm hàm mới thì thêm ở
// cuối file (hoặc file kit riêng import file này), không đổi chữ ký hàm đã có.
// Dùng lại (không sửa): ../he-mat-troi-va-trong-luc/scene.mjs (bộ lọc giấy nền sáng, mép giấy xé, cây tán tròn),
// ../song-ho-va-vong-tuan-hoan-nuoc/river.mjs (dải thuôn, đường cong trơn), ../bao-ve-thien-nhien/kit14.mjs (cáo,
// châu chấu, bọ rùa, chim nhỏ, nhúm cỏ), ../am-thanh-quanh-ta/kit14.mjs (thỏ, lá súng), ../anh-sang-bong-va-cau-vong/kit14.mjs (ếch, chuột).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG). run() chặn
// stroke/gradient/text/marker.
//
// QUY ƯỚC HÌNH CHỦ ĐỀ (`content/scientist/vong-doi-va-sinh-san/_topic.md › Quy ước hình`, luật phù hợp tuổi SK-106):
// - Người (person): năm chặng em bé · trẻ em · thiếu niên · người lớn · người già. Cùng hướng nhìn nghiêng (mặc định
//   quay phải), MẶC ĐỦ QUẦN ÁO (áo liền quần, áo, quần dài, giày), KHÔNG nét mặt, không giải phẫu. Chiều cao tăng dần
//   (PERSON_H), người già hơi còng, tóc bạc, chống gậy.
// - "Con non trong bụng mẹ": dáng mẹ bụng tròn (tuỳ chọn `belly`) + young() = BÓNG con non cuộn tròn màu kem, mờ,
//   không chi tiết cơ thể, KHÔNG cơ quan, không dây rốn, không mạch máu. Dùng chung cho voi, mèo, hươu cao cổ, bò.
// - Trứng: eggShape (nguyên vỏ), eggSection (mặt cắt: vỏ kem, lòng trắng nhạt, lòng đỏ vàng tròn, bóng chim non cuộn
//   màu kem mờ; KHÔNG mạch máu, không phôi chi tiết), eggHatch (vỏ nứt, đầu chim non lông vàng nhạt), eggShells.
// - Góc ao (pondScene): mặt nước xanh lơ nửa dưới, cỏ nước mảnh hai bên, trời kem; `pale` cho nền bảng cycle 5:6
//   (giữa để trống). Chuồn chuồn chỉ một con, không cặp đôi; không cảnh ăn thịt.
// - Chuỗi khung / vòng chặng: không mũi tên, không chữ, không số. Không cảnh săn mồi, không con vật bị thương.
//
// Chạy một bài:  node design/illustrations/vong-doi-va-sinh-san/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/vong-doi-va-sinh-san/svg/, JPEG vào content/images/own/vong-doi-va-sinh-san/
//   không --repo: <tmpdir>/<label>-render/{svg,jpg}
//
// Mục lục (export):
//   khung:     SQ 1:1 · Q43 4:3 · R45 4:5 · R32 3:2 · R52 5:2 · BG56 5:6 · R85 8:5
//   tài liệu:  doc(W,H,body,{bg}) · card(W,H,body) (nền kem) · roundWin(W,H,inner) (khung tròn trên giấy điệp,
//              lựa chọn "Dừng lại nghĩ") · uid
//   màu:       V (bảng màu chủ đề: voi, mèo, bò, hươu, linh dương, ngựa vằn, chuột túi, vịt, chim, trứng, côn trùng,
//              người, đất, cỏ, nước)
//   nền:       meadow(W,H,{gy,dry,sky}) đồng cỏ · savanna(W,H,{gy}) đồng cỏ vàng · pondScene(W,H,{pale,waterY,…}) ·
//              bush(x,base,w,h) · twig(x0,y0,x1,y1) · reed(x,base,h,lean) · acaciaTree(x,base,h)
//   người:     person(x, y, stage, {s, dir, shirt, pants}) stage ∈ PERSON_STAGES; PERSON_H chiều cao chuẩn
//   voi:       elephant(x, y, s, {dir, young, belly, ghost, trunk, tusks, old})
//   mẹ có bóng con: young(cx, cy, r, kind, {rot}) – bóng con non cuộn tròn (elephant|cat|giraffe|calf|generic)
//   trứng:     eggShape · eggSection · eggHatch · eggShells · nest(cx, y, w, {kind}) · milkDrop · worm · feather
// Các con vật khác (mèo, bò, hươu cao cổ, chuột túi, linh dương đầu bò, ngựa vằn, vịt, chim non, chuồn chuồn,
// thiếu trùng, nhộng, bướm, nòng nọc, rùa con) ở phần hai của file.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { C, T, defsLight, svgOpen, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, leafyTree } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { sampleCurve, taperRibbon, smoothLine, yAt } from "../song-ho-va-vong-tuan-hoan-nuoc/river.mjs";
import { fox, grasshopper, ladybird, songbird, grassTuft } from "../bao-ve-thien-nhien/kit14.mjs";
import { rabbit, lilyPad } from "../am-thanh-quanh-ta/kit14.mjs";
import { frog, mouse } from "../anh-sang-bong-va-cau-vong/kit14.mjs";

export { C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, leafyTree, sampleCurve, taperRibbon, smoothLine, yAt };
export { fox, grasshopper, ladybird, songbird, grassTuft, rabbit, lilyPad, frog, mouse };

// ---------------------------------------------------------------------------
// Khung Scientist (tools/content-cli/image-slots.json › scientist): hình câu 4:3 · lựa chọn 4 thẻ 4:5 · thẻ xếp,
// thẻ từ, thẻ ráp 1:1 · đoạn đọc, Dừng lại nghĩ 3:2 · câu hỏi mở 5:2 · nền bảng cycle 5:6 · bước thí nghiệm 8:5.
export const SQ = { W: 1024, H: 1024 };
export const Q43 = { W: 1024, H: 768 };
export const R45 = { W: 820, H: 1024 };
export const R32 = { W: 1024, H: 683 };
export const R52 = { W: 1024, H: 410 };
export const BG56 = { W: 860, H: 1032 };
export const R85 = { W: 1024, H: 640 };

let UID = 0;
export const uid = (p = "c") => `${p}${++UID}`;

/** Bảng màu chủ đề: token style E + màu tự nhiên dịu (ghi pha gì). Mỗi con vật { face, deep, light }. */
export const V = {
  cream: "#F3EAD6", // nền kem (giấy sáng pha giấy điệp)
  creamDeep: "#E4D7BA",
  // đất, cỏ, trời
  sky: "#CFE0E3", // trời rất nhạt: chàm pha giấy
  skyWarm: "#F2E4C4", // trời kem ấm
  grass: C.grass,
  grassTop: C.grassTop,
  grassDeep: C.grassDeep,
  dry: "#D9BF7F", // đồng cỏ vàng: vàng hoè pha giấy lõm
  dryDeep: "#B99C5E",
  dryLight: "#E8D39C",
  soil: C.soil,
  soilDeep: C.soilDeep,
  soilLight: "#C49F73",
  soilCold: "#9AA6A3", // đất lạnh xám xanh
  soilColdDeep: "#7C8987",
  bark: C.bark,
  barkDeep: C.barkDeep,
  leaf: C.leaf,
  leafDeep: C.leafDeep,
  leafLight: C.leafLight,
  // nước ao
  water: "#9CC3CC", // xanh lơ: gỉ đồng pha giấy
  waterDeep: "#6E9EAA",
  waterLight: "#C4DCDF",
  waterPale: "#D7E6E3", // nền bảng nhạt
  waterBottom: "#8C8A6A", // đáy ao bùn ô liu
  reed: "#6F8F4E",
  reedDeep: "#55733C",
  // voi (xám ấm)
  ele: { face: "#9B938B", deep: "#7B736C", light: "#B4ACA2", ear: "#8E857D", earIn: "#B79C92" },
  tusk: "#F4ECD9",
  // bóng con non trong bụng mẹ: kem mờ
  ghost: "#FBF1DC",
  // mèo vàng cam
  cat: { face: "#D99A5C", deep: "#B47842", light: "#EEC898", dark: "#9A6236" },
  catGrey: { face: "#9A948E", deep: "#77716B", light: "#C9C3BA", dark: "#5E5852" },
  // bò nâu đỏ + mảng kem
  cow: { face: "#9C6644", deep: "#7A4C30", light: "#F1E6D0", nose: "#D9A792" },
  // hươu cao cổ
  giraffe: { face: "#E6BC72", deep: "#C99A50", patch: "#A0643A", patchOld: "#7C4A2A", mane: "#8A5530" },
  // linh dương đầu bò
  gnu: { face: "#77706A", deep: "#5A544F", light: "#958D85", mane: "#3E3833", calf: "#B8946A", calfDeep: "#977651" },
  // ngựa vằn
  zebra: { face: "#F3EEE2", deep: "#D9D2C2", stripe: "#2A2622" },
  // chuột túi
  roo: { face: "#BD875D", deep: "#966542", light: "#E6CBA4" },
  // vịt (vịt trời mái nâu), vịt con vàng
  duck: { face: "#A9845B", deep: "#7F603F", light: "#D6BC94", bill: "#D08A3A", wing: "#4D6E8C" },
  duckling: { face: "#EAC45E", deep: "#C99E3A", light: "#F5DE95", bill: "#C98A3A" },
  // chim nâu (chim mẹ), chim non trụi lông, chim non lông tơ
  bird: { face: "#7A5A3C", deep: "#5A4029", breast: "#E0A25A" },
  bare: { face: "#E7B3A0", deep: "#C98F7C", beak: "#F2C94A" },
  fluff: { face: "#F2D27A", deep: "#D6B052" },
  fledge: { face: "#9C7A55", deep: "#765A3C", spot: "#E6CFA6" },
  // trứng
  egg: { face: "#F6F0E2", deep: "#DCD2BE", light: "#FFFDF6", brown: "#D7A675", brownDeep: "#B88654", blue: "#BFDCDC", blueDeep: "#97BEBF" },
  white: "#F7F3EA", // lòng trắng (giấy sáng hơi lạnh)
  yolk: { face: "#F0B93A", deep: "#D2961F" },
  milk: { face: "#FFFDF7", deep: "#E6E0D2" },
  worm: { face: "#C98A78", deep: "#A86A59" },
  // tổ
  nest: { face: "#B89260", deep: "#8C6C42", light: "#D2B27E", dark: "#6E5233" },
  // côn trùng
  dfly: { face: "#3F82AE", deep: "#2B5F86", light: "#7DB3D2", wing: "#EAF2F2", wingDeep: "#C9DCDD" },
  nymph: { face: "#6F6B47", deep: "#504D32", light: "#8E8A60" },
  skin: { face: "#D9CFA6", deep: "#BDB088" }, // vỏ lột rỗng: nâu nhạt
  pupa: { face: "#8E9A55", deep: "#6C7740", light: "#B2BC7A" },
  pupaCase: { face: "#D8C49A", deep: "#B9A273" },
  bfly: { face: "#DC8A36", deep: "#9A5220", spot: "#FBF1DC", vein: "#5E3A1E" },
  tadpole: { face: "#3A3630", deep: "#26231F" },
  turtle: { face: "#5C5B49", deep: "#43422F", light: "#7D7B62", shell: "#7E6B4A", shellDeep: "#5E4F35" },
  // người: da, tóc, quần áo
  skinTone: { face: "#C99572", deep: "#A87452" },
  hair: { dark: "#3B2E26", grey: "#CFC9BF", greyDeep: "#ADA79C" },
  cloth: {
    teal: { face: T.gi_dong, deep: "#2C5653" },
    indigo: { face: "#4F6A8E", deep: "#3B5272" }, // chàm pha giấy
    red: { face: "#B5533D", deep: "#8C3B28" }, // đỏ son dịu
    ochre: { face: "#D9A441", deep: "#B6832A" }, // vàng hoè
    cream: { face: "#EFE3C8", deep: "#D3C29E" },
    sand: { face: "#C9B28A", deep: "#A8916A" },
    olive: { face: "#7D8A55", deep: "#5F6B3E" },
    brown: { face: "#7A5A42", deep: "#5C422F" },
    grey: { face: "#8B8E8C", deep: "#6C6F6D" },
    shoe: { face: "#4A3A2E", deep: "#33281F" },
  },
  stick: { face: "#8A6440", deep: "#6A4A2C" },
};

// ---------------------------------------------------------------------------
// Tài liệu
export function doc(W, H, body, { seed = 5, bg = V.cream } = {}) {
  return `${svgOpen(W, H)}${defsLight(seed)}<rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;
}
/** Nền thẻ kem. */
export const card = (W, H, body, seed = 5) => doc(W, H, body, { seed, bg: V.cream });
/** Khung tròn trên giấy điệp (lựa chọn "Dừng lại nghĩ"): inner(cx, cy, r) vẽ cảnh trong vòng tròn, nền cảnh tự lo. */
export function roundWin(W, H, inner, { r = null, cx = W / 2, cy = H / 2, bg = V.cream, seed = 5 } = {}) {
  const rr = r ?? Math.min(W, H) * 0.44;
  const id = uid("win");
  let s = g(circ(cx, cy, rr + 16, T.giay_lom), "paperLift");
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rr)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${rect(cx - rr - 2, cy - rr - 2, rr * 2 + 4, rr * 2 + 4, bg)}${inner(cx, cy, rr)}</g>`;
  return doc(W, H, s, { bg: T.diep, seed });
}
/** Hai nửa cạnh nhau trên cùng nền (câu hỏi mở 5:2, đoạn đọc "hai gia đình"): một dải giấy lõm mảnh ngăn giữa. */
export function halves(W, H, left, right, { bg = V.cream, divider = true, seed = 5 } = {}) {
  const idL = uid("hl"), idR = uid("hr");
  let s = `<defs><clipPath id="${idL}"><rect x="0" y="0" width="${r2(W / 2)}" height="${H}"/></clipPath><clipPath id="${idR}"><rect x="${r2(W / 2)}" y="0" width="${r2(W / 2)}" height="${H}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${idL})">${left(0, W / 2)}</g><g clip-path="url(#${idR})">${right(W / 2, W)}</g>`;
  if (divider) s += g(rect(W / 2 - 5, -10, 10, H + 20, T.giay_lom), "paperFlat");
  return doc(W, H, s, { bg, seed });
}

// ---------------------------------------------------------------------------
// Hình học nhỏ
/** Hệ toạ độ cục bộ cho một con vật: (x, y) điểm chạm đất, s cỡ, dir = 1 quay phải. dx > 0 về phía đầu. */
export function mk(x, y, s = 1, dir = 1) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  return { X, Y, pt: (dx, dy) => [X(dx), Y(dy)], S: (v) => v * s, dir, s };
}
/** Chân thú: hình thang bo, rộng w0 ở trên, w1 ở dưới; móng/bàn tròn dưới đáy (màu hoof nếu có). */
function legShape(L, lx, top, bot, w0, w1, col, { hoof = null, bend = 0 } = {}) {
  const mid = (top + bot) / 2;
  let s = P(blob([L.pt(lx - w0 / 2, top), L.pt(lx + w0 / 2, top), L.pt(lx + w1 / 2 + bend, mid), L.pt(lx + w1 / 2, bot - 4), L.pt(lx - w1 / 2, bot - 4), L.pt(lx - w1 / 2 + bend, mid)]), col);
  s += P(poly([L.pt(lx - w1 / 2, bot - 14), L.pt(lx + w1 / 2, bot - 14), L.pt(lx + w1 / 2 + 1, bot), L.pt(lx - w1 / 2 - 1, bot)]), hoof ?? col);
  return s;
}
/** Dải thuôn theo điểm cục bộ. */
const ribbonL = (L, pts, w0, w1, per = 12) => taperRibbon(pts.map(([a, b]) => L.pt(a, b)), w0 * L.s, w1 * L.s, per);
/** Đốm mắt (chấm than tre) hoặc mắt nhắm (vệt cong). */
export function eye(x, y, r, { closed = false, dir = 1 } = {}) {
  if (!closed) return g(circ(x, y, r, T.than_tre) + circ(x + dir * r * 0.3, y - r * 0.35, r * 0.32, T.giay), "paperCut");
  return g(P(`M${r2(x - r * 1.3)} ${r2(y - r * 0.2)} Q${r2(x)} ${r2(y + r * 1.1)} ${r2(x + r * 1.3)} ${r2(y - r * 0.2)} Q${r2(x)} ${r2(y + r * 0.45)} ${r2(x - r * 1.3)} ${r2(y - r * 0.2)} Z`, T.than_tre), "paperCut");
}

// ---------------------------------------------------------------------------
// Nền
/** Đồng cỏ: trời nhạt + mặt cỏ gợn (gy là mép cỏ). dry: cỏ vàng. */
export function meadow(W, H, { gy = H * 0.66, dry = false, sky = V.sky, seed = 3, tufts = 6 } = {}) {
  const face = dry ? V.dry : V.grassTop, deep = dry ? V.dryDeep : V.grassDeep;
  let s = rect(-5, -5, W + 10, gy + 20, sky);
  s += g(P(tornBand(-20, W + 20, gy - 6, H + 20, 8, seed), deep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy + 6, H + 20, 7, seed + 4), face), "paperFlat");
  const rand = rng(seed + 9);
  let t = "";
  for (let i = 0; i < tufts; i++) {
    const x = (W * (i + 0.5)) / tufts + (rand() - 0.5) * 60, y = gy + 30 + rand() * (H - gy - 50);
    for (let k = 0; k < 3; k++) t += P(taperRibbon([[x + k * 10, y], [x + k * 10 + (k - 1) * 6, y - 18], [x + k * 12 + (k - 1) * 10, y - 34]], 7, 1.5, 6), deep);
  }
  return s + g(t, "paperCut");
}
/** Đồng cỏ vàng xa-van (không cây, hay một cây keo xa). */
export const savanna = (W, H, o = {}) => meadow(W, H, { dry: true, sky: V.skyWarm, ...o });

/** Cây keo dù (xa-van): thân nghiêng, tán dẹt hai tầng. */
export function acaciaTree(x, base, h, { seed = 4, col = "#7C9550", deep = "#5E7840" } = {}) {
  let s = g(P(taperRibbon([[x, base], [x + h * 0.06, base - h * 0.5], [x - h * 0.02, base - h * 0.85]], h * 0.06, h * 0.025, 10), V.barkDeep), "paperFlat");
  s += g(P(taperRibbon([[x + h * 0.04, base - h * 0.55], [x + h * 0.22, base - h * 0.78]], h * 0.03, h * 0.015, 6), V.barkDeep), "paperFlat");
  const rand = rng(seed);
  const canopy = (cx, cy, w, hh, c) => {
    const pts = [];
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; pts.push([cx + Math.cos(a) * w * (0.9 + rand() * 0.12), cy + Math.sin(a) * hh * (Math.sin(a) > 0 ? 0.5 : 1) * (0.85 + rand() * 0.2)]); }
    return P(blob(pts), c);
  };
  s += g(canopy(x + h * 0.05, base - h * 0.84, h * 0.5, h * 0.13, deep), "paperE");
  s += g(canopy(x + h * 0.02, base - h * 0.88, h * 0.44, h * 0.1, col), "paperFlat");
  return s;
}
/** Bụi cây tròn (nền thẻ chim non dưới bụi). (x, base) giữa gốc; w × h. */
export function bush(x, base, w, h, { seed = 5, col = V.leaf, deep = V.leafDeep, light = V.leafLight } = {}) {
  const rand = rng(seed);
  // khối tán: nửa elip đặc (lớp sẫm) + các vòm tròn chồng lên mép trên
  const dome = (dx, dy, k, c) => P(`M${r2(x - w / 2 * k + dx)} ${r2(base + dy)} Q${r2(x - w / 2 * k + dx)} ${r2(base - h * 1.05 * k + dy)} ${r2(x + dx)} ${r2(base - h * 1.05 * k + dy)} Q${r2(x + w / 2 * k + dx)} ${r2(base - h * 1.05 * k + dy)} ${r2(x + w / 2 * k + dx)} ${r2(base + dy)} Z`, c);
  let back = dome(4, 6, 1, deep), front = dome(0, 0, 0.94, col), hi = "";
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (0.06 + (0.88 * i) / (n - 1)), px = x - Math.cos(a) * w * 0.4, py = base - Math.sin(a) * h * 0.82;
    const r = w * (0.11 + rand() * 0.04);
    back += circ(px + 4, py + 8, r, deep);
    front += circ(px, py, r * 0.93, col);
    if (i % 2) hi += circ(px - r * 0.3, py - r * 0.35, r * 0.3, light);
  }
  return g(back, "paperE") + g(front, "paperFlat") + g(hi, "paperCut", ' opacity="0.55"');
}
/** Cành cây nhỏ nằm ngang (thẻ "cùng cành"): dải thuôn nâu + mấy lá. */
export function twig(x0, y0, x1, y1, { w = 22, leaves = 3, seed = 6 } = {}) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - 14;
  let s = g(P(taperRibbon([[x0, y0], [mx, my], [x1, y1]], w, w * 0.4, 14), V.bark), "paperE");
  const rand = rng(seed);
  let lv = "";
  for (let i = 0; i < leaves; i++) {
    const t = 0.15 + (0.7 * (i + 0.5)) / leaves, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t - 14 * Math.sin(Math.PI * t);
    const up = i % 2 ? -1 : 1, a = (up > 0 ? 50 : -60) + rand() * 20, L = 70 + rand() * 20;
    const [tx, ty] = at(px, py, L, up > 0 ? 90 + a * 0.3 : -90 + a * 0.3);
    lv += P(blob([[px, py], [(px + tx) / 2 - 18, (py + ty) / 2], [tx, ty], [(px + tx) / 2 + 18, (py + ty) / 2]]), i % 2 ? V.leaf : V.leafDeep);
  }
  return g(lv, "paperFlat") + s;
}
/** Một thân cỏ nước mảnh (cong nhẹ) từ (x, base) lên cao h. */
export function reed(x, base, h, { lean = 0, w = 12, col = V.reed, head = false } = {}) {
  let s = P(taperRibbon([[x, base], [x + lean * 0.3, base - h * 0.5], [x + lean, base - h]], w, w * 0.3, 10), col);
  if (head) s += P(taperRibbon([[x + lean * 0.92, base - h * 0.88], [x + lean * 1.02, base - h * 1.02]], w * 1.6, w * 1.3, 4), mix(V.soilDeep, T.muc_bong, 0.2));
  return s;
}
/**
 * Góc ao nhìn ngang: trời kem ở trên, mặt nước xanh lơ từ waterY xuống, đáy bùn, cỏ nước hai bên.
 *  pale: nền bảng (màu rất nhạt, ít chi tiết, giữa trống) · bottom: có đáy ao · stems: [[x, h, lean]] thân cỏ nhô khỏi nước
 */
export function pondScene(W, H, { waterY = H * 0.5, pale = false, bottom = true, sides = true, stems = null, seed = 4, sky = null } = {}) {
  const k = pale ? 0.55 : 0;
  const water = mix(V.water, V.cream, k), waterD = mix(V.waterDeep, V.cream, k), waterL = mix(V.waterLight, V.cream, k);
  const reedC = mix(V.reed, V.cream, k * 0.8), reedD = mix(V.reedDeep, V.cream, k * 0.8);
  let s = rect(-5, -5, W + 10, waterY + 10, sky ?? (pale ? mix(V.skyWarm, V.cream, 0.5) : V.skyWarm));
  s += g(P(tornBand(-20, W + 20, waterY, H + 20, 5, seed), waterD), "paperFlat");
  s += g(P(tornBand(-20, W + 20, waterY + 10, H + 20, 5, seed + 3), water), "paperFlat");
  // gợn mặt nước: dải sáng mảnh
  const rand = rng(seed + 7);
  let rip = "";
  for (let i = 0; i < 5; i++) {
    const x = W * (0.1 + 0.8 * rand()), y = waterY + 34 + rand() * (H - waterY) * 0.35, w = 50 + rand() * 70;
    rip += P(taperRibbon([[x - w / 2, y], [x, y - 3], [x + w / 2, y]], 5, 2, 6), waterL);
  }
  s += g(rip, "paperCut", ' opacity="0.8"');
  if (bottom) {
    const bc = mix(V.waterBottom, V.cream, k + (pale ? 0.1 : 0)), bd = mix(mix(V.waterBottom, V.soilDeep, 0.4), V.cream, k);
    s += g(P(tornBand(-20, W + 20, H - H * 0.1, H + 20, 10, seed + 11), bd), "paperFlat");
    s += g(P(tornBand(-20, W + 20, H - H * 0.08, H + 20, 9, seed + 13), bc), "paperFlat");
  }
  if (sides) {
    const clump = (x0, dirS) => {
      let r = "";
      for (let i = 0; i < 5; i++) {
        const x = x0 + dirS * i * W * 0.025, h = (waterY + H * 0.05) * (0.45 + rand() * 0.4);
        r += reed(x, H - (bottom ? H * 0.06 : 0), H - (bottom ? H * 0.06 : 0) - waterY + h, { lean: dirS * (10 + rand() * 30), w: 11, col: i % 2 ? reedC : reedD, head: !pale && i % 2 === 0 });
      }
      return r;
    };
    s += g(clump(W * 0.03, 1) + clump(W * 0.97, -1), "paperFlat");
  }
  if (stems) for (const [x, h, lean] of stems) s += g(reed(x, H - H * 0.06, h, { lean, w: 14, col: reedC }), "paperFlat");
  return s;
}
/** Mặt nước phủ lại (cho vật dưới nước trông "trong nước"): lớp xanh lơ trong mờ từ waterY xuống. */
export const waterVeil = (W, H, waterY, op = 0.28) => rect(-5, waterY + 8, W + 10, H - waterY, V.water, ` opacity="${op}"`);

// ---------------------------------------------------------------------------
// Bóng con non trong bụng mẹ: KHÔNG chi tiết cơ thể, không cơ quan; chỉ một dáng cuộn tròn kem, mờ.
/**
 * (cx, cy) tâm, r cỡ (bán kính thân). kind: "elephant" (có vòi cong), "cat" (có hai tai nhọn), "giraffe" (cổ gập),
 * "calf" (bò, tai nhỏ), "generic". dir hướng đầu (1 = đầu bên phải).
 */
export function young(cx, cy, r, kind = "generic", { dir = 1, op = 0.6, col = V.ghost } = {}) {
  const L = mk(cx, cy, r / 100, dir);
  let d = blob([L.pt(-100, 10), L.pt(-80, -60), L.pt(-10, -92), L.pt(60, -70), L.pt(90, 0), L.pt(60, 70), L.pt(-20, 92), L.pt(-85, 64)]);
  let s = P(d, col);
  // đầu cúi vào trong (tròn nhỏ, nằm trước thân)
  const hx = 48, hy = 18;
  s += P(blob([L.pt(hx - 46, hy - 30), L.pt(hx + 6, hy - 50), L.pt(hx + 50, hy - 18), L.pt(hx + 42, hy + 34), L.pt(hx - 6, hy + 46), L.pt(hx - 44, hy + 20)]), mix(col, V.creamDeep, 0.25));
  if (kind === "elephant") s += P(ribbonL(L, [[hx + 30, hy + 30], [hx + 10, hy + 70], [hx - 30, hy + 74], [hx - 44, hy + 50]], 20, 9), mix(col, V.creamDeep, 0.25));
  if (kind === "cat") s += P(poly([L.pt(hx + 10, hy - 44), L.pt(hx + 40, hy - 76), L.pt(hx + 40, hy - 30)]), mix(col, V.creamDeep, 0.25)) + P(poly([L.pt(hx - 20, hy - 44), L.pt(hx - 10, hy - 82), L.pt(hx + 10, hy - 44)]), mix(col, V.creamDeep, 0.25));
  if (kind === "giraffe") s += P(ribbonL(L, [[hx - 30, hy - 30], [hx - 60, hy - 80], [hx - 10, hy - 110]], 26, 22), mix(col, V.creamDeep, 0.25));
  if (kind === "calf") s += P(blob([L.pt(hx + 20, hy - 40), L.pt(hx + 52, hy - 54), L.pt(hx + 40, hy - 30)]), mix(col, V.creamDeep, 0.25));
  // chân gập: hai thuỳ nhỏ dưới thân
  s += P(blob([L.pt(-60, 50), L.pt(-20, 60), L.pt(-30, 92), L.pt(-70, 80)]), mix(col, V.creamDeep, 0.15));
  return g(s, "paperCut", ` opacity="${op}"`);
}

// ---------------------------------------------------------------------------
// Voi (châu Phi, dáng chung). (x, y) giữa bốn chân chạm đất; s = 1 ≈ cao 330, dài 470 (cả vòi).
/**
 * young: tỉ lệ voi con (đầu to hơn, chân ngắn, không ngà) · belly: bụng tròn (mẹ mang thai) · ghost: vẽ bóng voi con
 * mờ trong bụng · trunk: "down" | "curl" (cong lên, voi con bú) | "drink" (thả xuống trước) | "raise" · tusks · old:
 * da sẫm hơn, ngà dài hơn, đầu hơi cúi.
 */
export function elephant(x, y, s = 1, { dir = 1, young: isYoung = false, belly = false, ghost = false, trunk = "down", tusks = true, old = false, col = null } = {}) {
  const L = mk(x, y, s, dir);
  const c = col ?? (old ? { ...V.ele, face: mix(V.ele.face, V.ele.deep, 0.35), light: mix(V.ele.light, V.ele.deep, 0.3) } : V.ele);
  const legTop = isYoung ? -120 : -150, legW = isYoung ? 64 : 58;
  const headK = isYoung ? 1.18 : 1;
  let out = "";
  // đuôi
  out += g(P(ribbonL(L, [[-180, -230], [-200, -190], [-204, -140]], 9, 5), c.deep) + P(blob([L.pt(-212, -150), L.pt(-196, -150), L.pt(-200, -122), L.pt(-210, -124)]), mix(c.deep, T.than_tre, 0.3)), "paperFlat");
  // chân xa
  out += g(legShape(L, -112, legTop - 10, -4, legW, legW * 0.92, c.deep) + legShape(L, 74, legTop - 10, -4, legW, legW * 0.92, c.deep), "paperFlat");
  // thân
  const bodyTop = isYoung ? -250 : -300, bodyBot = belly ? -78 : isYoung ? -96 : -112;
  const body = blob([L.pt(-188, legTop - 20), L.pt(-176, bodyTop + 50), L.pt(-96, bodyTop), L.pt(20, bodyTop - 4), L.pt(112, bodyTop + 16), L.pt(160, bodyTop + 70), L.pt(158, legTop - 4), L.pt(110, bodyBot + (belly ? 6 : 0)), L.pt(-10, bodyBot), L.pt(-140, bodyBot + (belly ? -10 : 0) + 6)]);
  out += g(P(body, c.face));
  // mảng sáng lưng
  out += g(P(blob([L.pt(-150, bodyTop + 60), L.pt(-80, bodyTop + 16), L.pt(40, bodyTop + 14), L.pt(-20, bodyTop + 50), L.pt(-120, bodyTop + 80)]), c.light, ' opacity="0.55"'), "paperCut");
  if (ghost) out += young(L.X(-10), L.Y((bodyTop + bodyBot) / 2 + 20), 64, "elephant", { dir });
  // chân gần
  out += g(legShape(L, -132, legTop, 0, legW, legW * 0.95, c.face) + legShape(L, 96, legTop, 0, legW, legW * 0.95, c.face), "paperE");
  // móng: ba chấm kem dưới chân gần
  let nails = "";
  for (const lx of [-132, 96]) for (const k of [-1, 0, 1]) nails += ell(L.X(lx + k * 16), L.Y(-8), 6 * s, 4.5 * s, mix(c.light, V.tusk, 0.5));
  out += g(nails, "paperCut");
  // đầu
  const hx = 176, hy = isYoung ? -210 : -238;
  const H = (dx, dy) => L.pt(hx + dx * headK, hy + dy * headK);
  out += g(P(blob([H(-58, -62), H(4, -86), H(58, -58), H(74, 0), H(58, 54), H(12, 74), H(-40, 56)]), c.face));
  // vòi
  const tr = {
    down: [[54, 30], [80, 90], [86, 160], [76, 222], [92, 238]],
    curl: [[54, 30], [86, 40], [100, 0], [86, -40], [64, -48]],
    drink: [[54, 30], [94, 70], [130, 120], [150, 180]],
    raise: [[54, 20], [96, -10], [120, -70], [110, -120]],
  }[trunk] ?? [[54, 30], [80, 90], [86, 160], [76, 222]];
  const trLen = isYoung && trunk === "down" ? 0.7 : 1;
  out += g(P(taperRibbon(tr.map(([a, b]) => H(a, b * (b > 30 ? trLen : 1))), 40 * s * headK, 16 * s * headK, 14), c.face), "paperE");
  // nếp vòi: vài vạch sẫm mảnh
  let folds = "";
  for (let i = 1; i <= 4; i++) {
    const samp = sampleCurve(tr.map(([a, b]) => H(a, b * (b > 30 ? trLen : 1))), { per: 10 });
    const p = samp[Math.floor((samp.length - 1) * (0.2 + i * 0.13))];
    if (p) folds += ell(p[0], p[1], 12 * s * headK, 2.4 * s, c.deep, ' opacity="0.7"');
  }
  out += g(folds, "paperCut");
  // ngà
  if (tusks && !isYoung) out += g(P(taperRibbon([H(40, 44), H(66, 76), H(96, 74), H(old ? 118 : 106, 56)], 13 * s, 4 * s, 10), V.tusk), "paperFlat");
  // tai (che sau đầu)
  const ear = blob([H(-66, -70), H(-18, -86), H(10, -40), H(4, 20), H(-14, 80), H(-50, 92), H(-84, 40), H(-90, -20)]);
  out += g(P(ear, c.ear), "paperE");
  out += g(P(blob([H(-70, -50), H(-28, -64), H(-8, -20), H(-14, 40), H(-40, 70), H(-72, 30)]), c.earIn, ' opacity="0.45"'), "paperCut");
  // mắt
  out += eye(H(30, -16)[0], H(30, -16)[1], 6 * s * headK, { dir });
  return out;
}

// ---------------------------------------------------------------------------
// Người: năm chặng vòng đời. Mặc đủ quần áo, nhìn nghiêng, không nét mặt.
export const PERSON_STAGES = ["baby", "child", "teen", "adult", "older"];
/** Chiều cao chuẩn (px khi s = 1) để xếp năm chặng cùng thang. Em bé bò: cao lưng. */
export const PERSON_H = { baby: 150, child: 330, teen: 470, adult: 520, older: 480 };
/**
 * (x, y) điểm giữa hai bàn chân chạm đất; stage ∈ PERSON_STAGES. Quần áo theo chặng (đổi được bằng shirt/pants).
 * Đầu: hình tròn da + mảng tóc phủ sau gáy, KHÔNG mắt mũi miệng.
 */
export function person(x, y, stage = "adult", { s = 1, dir = 1, shirt = null, pants = null, hairCol = null, bag = true } = {}) {
  const L = mk(x, y, s, dir);
  const sk = V.skinTone, cl = V.cloth;
  let out = "";
  const shoe = (fx, w = 44) => P(blob([L.pt(fx - w * 0.45, -16), L.pt(fx + w * 0.25, -18), L.pt(fx + w * 0.6, -8), L.pt(fx + w * 0.6, 0), L.pt(fx - w * 0.45, 0)]), cl.shoe.face);
  const head = (hx, hy, r, hair, { bun = false, short = true, grey = false } = {}) => {
    let h = g(circ(L.X(hx), L.Y(hy), r * s, sk.face), "paperE");
    // tóc: chỏm trên + gáy (phía sau), chừa mặt trước
    const hc = hair;
    const top = blob([L.pt(hx - r * 1.02, hy + (short ? r * 0.2 : r * 0.9)), L.pt(hx - r * 1.0, hy - r * 0.6), L.pt(hx - r * 0.3, hy - r * 1.08), L.pt(hx + r * 0.6, hy - r * 0.92), L.pt(hx + r * 0.95, hy - r * 0.4), L.pt(hx + r * 0.3, hy - r * 0.55), L.pt(hx - r * 0.35, hy - r * 0.2), L.pt(hx - r * 0.45, hy + (short ? r * 0.2 : r * 0.9))]);
    h += g(P(top, hc), "paperFlat");
    if (bun) h += g(circ(L.X(hx - r * 0.95), L.Y(hy - r * 0.45), r * 0.36 * s, hc), "paperFlat");
    return h;
  };
  const arm = (pts, w0, w1, col, hand = true) => {
    let a = P(ribbonL(L, pts, w0, w1, 10), col);
    if (hand) { const [hx, hy] = pts[pts.length - 1]; a += circ(L.X(hx), L.Y(hy + 4), w1 * 0.62 * s, sk.face); }
    return a;
  };
  if (stage === "baby") {
    // em bé bò: thân nằm ngang, đầu ngẩng phía trước, gối và cẳng chân sát đất; áo liền quần vàng hoè kín tay chân
    const suit = shirt ?? cl.ochre;
    const limb = (pts, w0, w1, col) => P(ribbonL(L, pts, w0, w1, 10), col);
    out += g(limb([[34, -92], [40, -50], [44, -12]], 24, 20, suit.deep) + ell(L.X(48), L.Y(-8), 13 * s, 8 * s, sk.deep), "paperFlat"); // tay xa
    out += g(limb([[-56, -84], [-46, -40], [-44, -14], [-80, -10], [-112, -10]], 30, 22, suit.deep), "paperFlat"); // chân xa
    out += g(P(blob([L.pt(-92, -70), L.pt(-74, -112), L.pt(-10, -124), L.pt(48, -116), L.pt(70, -88), L.pt(44, -62), L.pt(-30, -58), L.pt(-80, -52)]), suit.face));
    out += g(limb([[-40, -80], [-28, -36], [-26, -14], [-66, -12], [-98, -12]], 34, 26, suit.face), "paperE"); // chân gần: gối chạm đất
    out += g(ell(L.X(-108), L.Y(-12), 15 * s, 10 * s, suit.deep), "paperCut"); // bàn chân (tất)
    out += g(limb([[50, -96], [58, -52], [62, -12]], 26, 21, suit.face) + ell(L.X(68), L.Y(-8), 15 * s, 9 * s, sk.face), "paperE"); // tay gần
    out += head(98, -136, 42, hairCol ?? V.hair.dark, { short: true });
    return out;
  }
  if (stage === "child") {
    const top = shirt ?? cl.red, bot = pants ?? cl.indigo;
    // cặp sách sau lưng
    if (bag) out += g(P(blob([L.pt(-58, -250), L.pt(-24, -258), L.pt(-18, -170), L.pt(-30, -150), L.pt(-62, -156), L.pt(-70, -200)]), cl.teal.face), "paperE");
    out += g(shoe(-6, 40) + P(ribbonL(L, [[-8, -150], [-10, -80], [-10, -14]], 34, 28), bot.deep), "paperFlat"); // chân xa
    out += g(arm([[-2, -246], [-10, -200], [-6, -160]], 22, 18, top.deep), "paperFlat"); // tay xa
    out += g(P(blob([L.pt(-36, -150), L.pt(-38, -230), L.pt(-12, -262), L.pt(24, -262), L.pt(40, -230), L.pt(36, -150)]), top.face)); // áo
    out += g(P(blob([L.pt(-34, -160), L.pt(32, -160), L.pt(34, -130), L.pt(-34, -130)]), bot.face), "paperFlat"); // cạp quần
    out += g(shoe(10, 42) + P(ribbonL(L, [[8, -150], [10, -80], [8, -14]], 36, 30), bot.face), "paperE"); // chân gần
    if (bag) out += g(P(ribbonL(L, [[-20, -258], [-4, -220], [-18, -184]], 9, 8), mix(cl.teal.deep, T.than_tre, 0.2)), "paperCut"); // quai cặp
    out += g(arm([[10, -244], [18, -196], [20, -158]], 24, 18, top.face), "paperE");
    out += head(10, -296, 44, hairCol ?? V.hair.dark);
    return out;
  }
  if (stage === "teen" || stage === "adult") {
    const teen = stage === "teen";
    const top = shirt ?? (teen ? cl.teal : cl.cream), bot = pants ?? (teen ? cl.indigo : cl.brown);
    const H = teen ? 470 : 520, hip = teen ? -222 : -248, sh = teen ? -380 : -420;
    out += g(shoe(-6, 50) + P(ribbonL(L, [[-8, hip], [-12, hip / 2], [-10, -16]], 42, 32), bot.deep), "paperFlat");
    out += g(arm([[-4, sh + 10], [-14, sh + 90], [-8, hip + 30]], 28, 22, top.deep), "paperFlat");
    out += g(P(blob([L.pt(-42, hip), L.pt(-46, sh + 40), L.pt(-24, sh), L.pt(28, sh), L.pt(46, sh + 40), L.pt(42, hip)]), top.face));
    if (!teen) out += g(P(poly([L.pt(14, sh + 2), L.pt(34, sh + 4), L.pt(22, sh + 40)]), top.deep), "paperCut"); // cổ áo sơ mi
    out += g(P(blob([L.pt(-38, hip - 14), L.pt(36, hip - 14), L.pt(34, hip + 22), L.pt(-34, hip + 22)]), bot.face), "paperFlat");
    out += g(shoe(12, 52) + P(ribbonL(L, [[10, hip], [12, hip / 2], [10, -16]], 44, 34), bot.face), "paperE");
    out += g(arm([[12, sh + 12], [22, sh + 92], [24, hip + 28]], 30, 22, top.face), "paperE");
    out += g(P(poly([L.pt(-6, sh + 6), L.pt(16, sh + 6), L.pt(14, sh - 22), L.pt(-4, sh - 22)]), sk.deep), "paperCut"); // cổ
    out += head(8, sh - 56, 48, hairCol ?? V.hair.dark, { short: teen, bun: !teen });
    void H;
    return out;
  }
  // người già: hơi còng (thân nghiêng về trước), tóc bạc, áo khoác, chống gậy phía trước
  const top = shirt ?? cl.olive, bot = pants ?? cl.grey;
  const hip = -232, sh = -392;
  const lean = 30;
  out += g(shoe(-8, 50) + P(ribbonL(L, [[-8, hip], [-12, hip / 2], [-10, -16]], 42, 32), bot.deep), "paperFlat");
  out += g(arm([[lean - 6, sh + 12], [lean - 10, sh + 90], [lean - 2, hip + 40]], 28, 22, top.deep), "paperFlat");
  out += g(P(blob([L.pt(-40, hip + 20), L.pt(-40, sh + 70), L.pt(-6, sh + 4), L.pt(lean + 22, sh - 2), L.pt(lean + 50, sh + 40), L.pt(44, hip + 20)]), top.face));
  out += g(P(blob([L.pt(-36, hip + 4), L.pt(38, hip + 4), L.pt(36, hip + 32), L.pt(-34, hip + 32)]), bot.face), "paperFlat");
  out += g(shoe(14, 52) + P(ribbonL(L, [[12, hip + 10], [14, hip / 2], [12, -16]], 44, 34), bot.face), "paperE");
  // gậy: dải nâu thẳng từ tay xuống đất, quai cong trên
  const gx = 96;
  out += g(P(poly([L.pt(gx - 7, sh + 150), L.pt(gx + 7, sh + 150), L.pt(gx + 7, 0), L.pt(gx - 7, 0)]), V.stick.face) + P(ribbonL(L, [[gx, sh + 152], [gx - 2, sh + 134], [gx - 22, sh + 132], [gx - 30, sh + 146]], 13, 11), V.stick.face), "paperE");
  out += g(arm([[lean + 16, sh + 14], [lean + 40, sh + 80], [gx - 4, sh + 140]], 30, 22, top.face), "paperE");
  out += g(P(poly([L.pt(lean, sh + 8), L.pt(lean + 22, sh + 8), L.pt(lean + 26, sh - 18), L.pt(lean + 6, sh - 22)]), sk.deep), "paperCut");
  out += head(lean + 22, sh - 48, 46, hairCol ?? V.hair.grey, { short: false });
  return out;
}

// ---------------------------------------------------------------------------
// Trứng, tổ, sữa, sâu, lông vũ
/** Đường viền quả trứng (đầu nhọn hướng lên khi rot = 0). */
export function eggPath(cx, cy, rx, ry, rot = 0) {
  const pts = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2, sn = Math.sin(a), cs = Math.cos(a);
    const k = sn < 0 ? 1 - 0.18 * -sn : 1; // phía trên (sn < 0) hẹp hơn
    pts.push([cs * rx * k, sn * ry]);
  }
  const rad = (rot * Math.PI) / 180;
  return blob(pts.map(([px, py]) => [cx + px * Math.cos(rad) - py * Math.sin(rad), cy + px * Math.sin(rad) + py * Math.cos(rad)]));
}
/** Quả trứng nguyên vỏ. col: V.egg (trắng) | { face, deep } (nâu, xanh). */
export function eggShape(cx, cy, r, { rot = 0, col = null, cold = false } = {}) {
  const c = col ?? V.egg;
  let s = g(P(eggPath(cx + 3, cy + 5, r * 0.78, r, rot), c.deep), "paperE");
  s += g(P(eggPath(cx, cy, r * 0.76, r * 0.98, rot), c.face), "paperFlat");
  s += g(ell(cx - r * 0.25, cy - r * 0.35, r * 0.16, r * 0.26, V.egg.light, ` opacity="0.8" transform="rotate(${r2(rot - 20)} ${r2(cx - r * 0.25)} ${r2(cy - r * 0.35)})"`), "paperCut");
  if (cold) s += g(P(eggPath(cx, cy, r * 0.76, r * 0.98, rot), "#BFD9E6", ' opacity="0.42"'), "paperCut");
  return s;
}
/** Mặt cắt quả trứng (dựng đứng): vỏ, lòng trắng, lòng đỏ tròn, bóng chim non cuộn kem mờ sát lòng đỏ. KHÔNG mạch máu. */
export function eggSection(cx, cy, r, { chick = true } = {}) {
  let s = g(P(eggPath(cx + 4, cy + 7, r * 0.78, r), V.egg.deep), "paperLift");
  s += g(P(eggPath(cx, cy, r * 0.76, r * 0.98), V.egg.face), "paperFlat"); // vỏ
  s += g(P(eggPath(cx, cy + r * 0.01, r * 0.68, r * 0.88), mix(V.white, V.waterPale, 0.25)), "paperCut"); // lòng trắng
  // lòng đỏ hơi thấp hơn tâm
  s += g(circ(cx + r * 0.03, cy + r * 0.12, r * 0.42, V.yolk.deep), "paperE");
  s += g(circ(cx, cy + r * 0.1, r * 0.4, V.yolk.face), "paperFlat");
  s += g(ell(cx - r * 0.14, cy - r * 0.04, r * 0.12, r * 0.08, "#F7D27A", ' opacity="0.8"'), "paperCut");
  if (chick) {
    // bóng chim non cuộn: thân tròn + đầu cúi, kem mờ, nằm sát mép trên lòng đỏ
    const bx = cx + r * 0.02, by = cy - r * 0.26;
    let ch = P(blob([[bx - r * 0.24, by + r * 0.02], [bx - r * 0.18, by - r * 0.16], [bx + r * 0.04, by - r * 0.2], [bx + r * 0.22, by - r * 0.08], [bx + r * 0.2, by + r * 0.08], [bx - r * 0.02, by + r * 0.12]]), V.ghost);
    ch += P(blob([[bx + r * 0.06, by - r * 0.06], [bx + r * 0.16, by - r * 0.14], [bx + r * 0.26, by - r * 0.06], [bx + r * 0.2, by + r * 0.04]]), mix(V.ghost, V.creamDeep, 0.3));
    s += g(ch, "paperCut", ' opacity="0.85"');
  }
  return s;
}
/** Trứng nở: nửa dưới vỏ (mép răng cưa), đầu chim non lông vàng nhạt thò ra, mảnh vỏ trên lệch sang bên. */
export function eggHatch(cx, cy, r, { col = V.fluff } = {}) {
  const ry = r, rx = r * 0.76, cut = cy - r * 0.1;
  // nửa dưới: phần trứng dưới đường răng cưa
  const zig = [];
  const n = 8;
  for (let i = 0; i <= n; i++) zig.push([cx - rx + (2 * rx * i) / n, cut + (i % 2 ? -r * 0.12 : r * 0.04)]);
  const lower = [];
  for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI; lower.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry * 0.98]); }
  const shellD = "M" + [...zig, ...lower].map(([a, b]) => `${r2(a)} ${r2(b)}`).join(" L") + " Z";
  // đầu chim non
  let s = g(circ(cx + r * 0.06, cut - r * 0.22, r * 0.4, col.deep), "paperE");
  s += g(circ(cx, cut - r * 0.26, r * 0.38, col.face), "paperFlat");
  s += g(P(poly([[cx + r * 0.32, cut - r * 0.3], [cx + r * 0.56, cut - r * 0.22], [cx + r * 0.32, cut - r * 0.14]]), "#E09A3A"), "paperCut");
  s += eye(cx + r * 0.14, cut - r * 0.36, r * 0.06);
  // cánh nhỏ thò lên mép vỏ
  s += g(P(blob([[cx - r * 0.42, cut - r * 0.02], [cx - r * 0.52, cut - r * 0.28], [cx - r * 0.26, cut - r * 0.1]]), col.deep), "paperFlat");
  s += g(P(shellD, V.egg.deep, ` transform="translate(3 5)"`), "paperE") + g(P(shellD, V.egg.face), "paperFlat");
  // mảnh vỏ trên rơi lệch
  const cap = blob([[cx + rx * 0.5, cut - r * 0.95], [cx + rx * 1.15, cut - r * 0.86], [cx + rx * 1.32, cut - r * 0.6], [cx + rx * 0.98, cut - r * 0.62], [cx + rx * 0.82, cut - r * 0.72]]);
  s += g(P(cap, V.egg.face), "paperFlat");
  return s;
}
/** Hai nửa vỏ trứng rỗng (mép răng cưa). */
export function eggShells(cx, cy, r, { col = null } = {}) {
  const c = col ?? V.egg;
  const half = (hx, rot, flip) => {
    const pts = [];
    for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI; pts.push([Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.9]); }
    const zig = [];
    for (let i = 8; i >= 0; i--) zig.push([-r * 0.76 + (1.52 * r * i) / 8, i % 2 ? -r * 0.1 : r * 0.02]);
    const d = "M" + [...pts, ...zig].map(([a, b]) => `${r2(a)} ${r2(b)}`).join(" L") + " Z";
    const inner = [];
    for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI; inner.push([Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.72 - r * 0.02]); }
    const dIn = "M" + inner.map(([a, b]) => `${r2(a)} ${r2(b)}`).join(" L") + ` L${r2(-r * 0.62)} ${r2(-r * 0.02)} Z`;
    const tf = ` transform="translate(${r2(hx)} ${r2(cy)}) rotate(${rot})${flip ? " scale(1 -1)" : ""}"`;
    return g(P(d, c.deep, tf.replace(`translate(${r2(hx)} ${r2(cy)})`, `translate(${r2(hx + 3)} ${r2(cy + 5)})`)), "paperE") + g(P(d, c.face, tf), "paperFlat") + g(P(dIn, mix(c.deep, c.face, 0.4), tf), "paperCut");
  };
  return half(cx - r * 0.7, -12, false) + half(cx + r * 0.75, 16, false);
}
/** Tổ chim. kind: "grass" (tổ cỏ tròn), "twig" (cành nhỏ), "leaf" (lá khô trên đất). (cx, y) đáy giữa; w bề ngang. */
export function nest(cx, y, w, { kind = "grass", seed = 7, back = false } = {}) {
  const c = kind === "leaf" ? { face: "#B98A52", deep: "#8E6538", light: "#D3A86A", dark: "#6E4B2A" } : kind === "twig" ? { face: "#9A7650", deep: "#735636", light: "#B99368", dark: "#5A4029" } : V.nest;
  const h = w * 0.36, top = y - h;
  const rand = rng(seed);
  if (back) {
    // lòng tổ phía sau (vẽ trước trứng/chim): mép sau tối
    return g(P(`M${r2(cx - w / 2)} ${r2(top + h * 0.1)} Q${r2(cx)} ${r2(top - h * 0.45)} ${r2(cx + w / 2)} ${r2(top + h * 0.1)} Q${r2(cx)} ${r2(top + h * 0.45)} ${r2(cx - w / 2)} ${r2(top + h * 0.1)} Z`, c.dark), "paperFlat");
  }
  let s = g(P(`M${r2(cx - w / 2)} ${r2(top)} Q${r2(cx - w * 0.46)} ${r2(y + 4)} ${r2(cx)} ${r2(y + 6)} Q${r2(cx + w * 0.46)} ${r2(y + 4)} ${r2(cx + w / 2)} ${r2(top)} Q${r2(cx)} ${r2(top + h * 0.38)} ${r2(cx - w / 2)} ${r2(top)} Z`, c.face), "paperE");
  // sợi cỏ / cành: dải mảnh vắt ngang thân tổ
  let st = "";
  const n = kind === "leaf" ? 7 : 11;
  for (let i = 0; i < n; i++) {
    const t = rand(), yy = top + h * (0.25 + 0.6 * t), half = (w / 2) * Math.sqrt(Math.max(0.05, 1 - Math.pow((yy - top - h * 0.1) / (h * 1.05), 2))) * 0.95;
    const x0 = cx - half * (0.4 + rand() * 0.6), x1 = cx + half * (0.4 + rand() * 0.6);
    if (kind === "leaf") st += P(blob([[x0, yy], [(x0 + x1) / 2, yy - 10 - rand() * 8], [x1, yy], [(x0 + x1) / 2, yy + 9]]), i % 2 ? c.light : c.deep);
    else st += P(taperRibbon([[x0, yy + (rand() - 0.5) * 10], [(x0 + x1) / 2, yy + (rand() - 0.5) * 14], [x1, yy + (rand() - 0.5) * 10]], kind === "twig" ? 8 : 6, 3, 8), i % 2 ? c.light : c.deep);
  }
  s += g(st, "paperCut");
  // vành tổ
  s += g(P(`M${r2(cx - w / 2 - 6)} ${r2(top + 2)} Q${r2(cx)} ${r2(top + h * 0.5)} ${r2(cx + w / 2 + 6)} ${r2(top + 2)} Q${r2(cx)} ${r2(top + h * 0.26)} ${r2(cx - w / 2 - 6)} ${r2(top + 2)} Z`, c.light), "paperFlat");
  return s;
}
/** Giọt sữa trắng to. */
export function milkDrop(cx, cy, r) {
  const d = (dx, dy, k) => blob([[cx + dx, cy - r * 1.45 * k + dy], [cx + r * 0.55 * k + dx, cy - r * 0.45 * k + dy], [cx + r * 0.98 * k + dx, cy + r * 0.3 * k + dy], [cx + dx, cy + r * k + dy], [cx - r * 0.98 * k + dx, cy + r * 0.3 * k + dy], [cx - r * 0.55 * k + dx, cy - r * 0.45 * k + dy]]);
  return g(P(d(3, 5, 1), V.milk.deep), "paperE") + g(P(d(0, 0, 0.96), V.milk.face), "paperFlat") + g(ell(cx - r * 0.35, cy - r * 0.05, r * 0.14, r * 0.26, "#FFFFFF", ' opacity="0.9"'), "paperCut");
}
/** Con sâu nhỏ hồng nâu (dải thuôn cong). */
export function worm(pts, w = 12) {
  return g(P(taperRibbon(pts, w, w * 0.7, 10), V.worm.face), "paperFlat");
}
/** Lông vũ: thân giữa mảnh + hai phiến có khía. (cx, cy) tâm; L dài; rot độ. */
export function feather(cx, cy, Lh, { rot = -30, col = "#8C6A48", deep = "#6A4E33", light = "#B39270" } = {}) {
  const w = Lh * 0.17;
  let vane = "";
  const n = 7;
  const left = [[0, -Lh / 2]], right = [[0, -Lh / 2]];
  for (let i = 1; i <= n; i++) {
    const t = i / n, yy = -Lh / 2 + t * Lh * 0.86, ww = w * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (i % 2 ? 1 : 0.82);
    left.push([-ww, yy]); right.push([ww * 0.8, yy]);
  }
  left.push([0, Lh * 0.36]); right.push([0, Lh * 0.36]);
  vane += P(poly(left), col) + P(poly(right), light);
  vane += P(poly([[-2.5, -Lh / 2], [2.5, -Lh / 2], [3, Lh / 2], [-3, Lh / 2]]), deep);
  return g(`<g transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})">${vane}</g>`, "paperFlat");
}

// ---------------------------------------------------------------------------
// PHẦN HAI: các con vật khác. Cùng quy ước (x, y) chạm đất, s cỡ, dir = 1 quay phải.

/**
 * Mèo. pose: "stand" | "lie" (nằm cuộn, đầu ngẩng) | "sleep" (nằm, mắt nhắm). belly + ghost: mèo mẹ bụng tròn có bóng mèo con.
 * s = 1 ≈ dài 330 (không đuôi), cao 240 khi đứng.
 */
export function cat(x, y, s = 1, { dir = 1, pose = "stand", belly = false, ghost = false, col = null, closed = false } = {}) {
  const L = mk(x, y, s, dir), c = col ?? V.cat;
  let out = "";
  const ears = (hx, hy, r) => g(P(poly([L.pt(hx - r * 0.75, hy - r * 0.45), L.pt(hx - r * 0.55, hy - r * 1.5), L.pt(hx - r * 0.05, hy - r * 0.8)]), c.deep) + P(poly([L.pt(hx + r * 0.05, hy - r * 0.82), L.pt(hx + r * 0.55, hy - r * 1.42), L.pt(hx + r * 0.72, hy - r * 0.38)]), c.face) + P(poly([L.pt(hx + r * 0.18, hy - r * 0.8), L.pt(hx + r * 0.5, hy - r * 1.18), L.pt(hx + r * 0.58, hy - r * 0.5)]), c.light), "paperFlat");
  const headAt = (hx, hy, r, shut) => {
    let h = ears(hx, hy, r);
    h += g(P(blob([L.pt(hx - r, hy), L.pt(hx - r * 0.7, hy - r * 0.8), L.pt(hx + r * 0.3, hy - r * 0.95), L.pt(hx + r * 1.0, hy - r * 0.3), L.pt(hx + r * 1.12, hy + r * 0.3), L.pt(hx + r * 0.5, hy + r * 0.8), L.pt(hx - r * 0.6, hy + r * 0.7)]), c.face));
    h += g(P(blob([L.pt(hx + r * 0.25, hy + r * 0.15), L.pt(hx + r * 1.05, hy + r * 0.2), L.pt(hx + r * 0.6, hy + r * 0.75), L.pt(hx + r * 0.15, hy + r * 0.6)]), c.light), "paperCut");
    h += eye(L.X(hx + r * 0.5), L.Y(hy - r * 0.2), r * 0.13, { closed: shut, dir: L.dir });
    h += g(P(poly([L.pt(hx + r * 1.02, hy + r * 0.1), L.pt(hx + r * 1.16, hy + r * 0.14), L.pt(hx + r * 1.06, hy + r * 0.26)]), "#C98B7A"), "paperCut");
    // vằn trán
    h += g(P(ribbonL(L, [[hx - r * 0.2, hy - r * 0.85], [hx - r * 0.1, hy - r * 0.55]], 7, 3, 4), c.dark) + P(ribbonL(L, [[hx + r * 0.15, hy - r * 0.88], [hx + r * 0.18, hy - r * 0.58]], 7, 3, 4), c.dark), "paperCut");
    return h;
  };
  if (pose === "stand") {
    const bodyBot = belly ? -70 : -96;
    out += g(P(ribbonL(L, [[-130, -150], [-176, -180], [-190, -240], [-164, -276]], 22, 14), c.deep), "paperFlat"); // đuôi dựng
    out += g(legShape(L, -96, -120, -3, 30, 24, c.deep) + legShape(L, 92, -120, -3, 30, 24, c.deep), "paperFlat");
    out += g(P(blob([L.pt(-140, -110), L.pt(-132, -170), L.pt(-60, -190), L.pt(60, -186), L.pt(130, -160), L.pt(132, -110), L.pt(80, bodyBot + 6), L.pt(-20, bodyBot), L.pt(-110, bodyBot + 10)]), c.face));
    // vằn lưng
    let st = "";
    for (const dx of [-90, -50, -10, 30]) st += P(ribbonL(L, [[dx, -188], [dx + 8, -160], [dx + 4, -140]], 13, 4, 5), c.dark);
    out += g(st, "paperCut", ' opacity="0.7"');
    if (ghost) out += young(L.X(-10), L.Y(-128), 40, "cat", { dir: L.dir });
    out += g(legShape(L, -116, -126, 0, 34, 26, c.face) + legShape(L, 108, -126, 0, 32, 26, c.face), "paperE");
    out += g(P(ribbonL(L, [[100, -150], [140, -180], [160, -196]], 64, 56), c.face), "paperFlat"); // cổ
    out += headAt(166, -206, 56, closed);
    return out;
  }
  // nằm (lie/sleep): thân thấp, đuôi quấn trước, chân trước duỗi
  const shut = pose === "sleep" || closed;
  out += g(P(ribbonL(L, [[-150, -40], [-120, -6], [0, 6], [90, -2]], 26, 16), c.deep), "paperFlat");
  out += g(P(blob([L.pt(-170, -10), L.pt(-160, -86), L.pt(-90, -128), L.pt(20, -128), L.pt(100, -96), L.pt(118, -30), L.pt(90, 0), L.pt(-120, 2)]), c.face));
  let st = "";
  for (const dx of [-120, -80, -40, 0]) st += P(ribbonL(L, [[dx, -124], [dx + 10, -94], [dx + 6, -70]], 13, 4, 5), c.dark);
  out += g(st, "paperCut", ' opacity="0.7"');
  if (ghost) out += young(L.X(-30), L.Y(-62), 40, "cat", { dir: L.dir });
  out += g(P(ribbonL(L, [[70, -24], [140, -12], [178, -8]], 30, 24), c.face) + ell(L.X(182), L.Y(-8), 18 * s, 11 * s, c.light), "paperE"); // chân trước duỗi
  out += headAt(pose === "sleep" ? 130 : 128, pose === "sleep" ? -84 : -130, 56, shut);
  return out;
}
/** Mèo con: mèo cỡ nhỏ, đầu to hơn tương đối. pose như cat(). */
export function kitten(x, y, s = 1, o = {}) {
  return cat(x, y, s * 0.42, { col: V.cat, ...o });
}

/**
 * Bò nâu đỏ có mảng kem. young: bê con (chân dài tương đối, không sừng). belly/ghost: bò mẹ có bóng bê. pose: "stand" |
 * "lie" (bê nằm cuộn). graze: cúi đầu. s = 1 ≈ dài 420, cao 300.
 */
export function cow(x, y, s = 1, { dir = 1, young: isYoung = false, belly = false, ghost = false, pose = "stand", closed = false, graze = false, twoHorns = false, softNeck = false } = {}) {
  const L = mk(x, y, s, dir), c = isYoung ? { ...V.cow, face: mix(V.cow.face, "#C99464", 0.45), deep: mix(V.cow.deep, "#A8784C", 0.4) } : V.cow;
  let out = "";
  const headAt = (hx, hy, r, shut) => {
    let h = twoHorns && !isYoung ? g(P(ribbonL(L, [[hx - r * 0.6, hy - r * 0.7], [hx - r * 0.62, hy - r * 1.18], [hx - r * 0.38, hy - r * 1.34]], 10, 4, 6), mix(V.tusk, c.deep, 0.35)), "paperFlat") : "";
    h += g(P(blob([L.pt(hx - r * 0.6, hy - r * 0.5), L.pt(hx - r * 1.05, hy - r * 0.72), L.pt(hx - r * 0.7, hy - r * 0.2)]), c.deep), "paperFlat"); // tai
    h += g(P(blob([L.pt(hx - r * 0.7, hy - r * 0.6), L.pt(hx, hy - r * 0.95), L.pt(hx + r * 0.7, hy - r * 0.5), L.pt(hx + r * 1.15, hy + r * 0.5), L.pt(hx + r * 0.9, hy + r * 1.0), L.pt(hx + r * 0.1, hy + r * 0.6), L.pt(hx - r * 0.7, hy + r * 0.1)]), c.face));
    h += g(P(blob([L.pt(hx - r * 0.1, hy - r * 0.9), L.pt(hx + r * 0.4, hy - r * 0.85), L.pt(hx + r * 0.95, hy + r * 0.4), L.pt(hx + r * 0.6, hy + r * 0.45), L.pt(hx + r * 0.1, hy - r * 0.3)]), c.light), "paperCut"); // sọc trắng trán
    h += g(P(blob([L.pt(hx + r * 0.6, hy + r * 0.45), L.pt(hx + r * 1.2, hy + r * 0.45), L.pt(hx + r * 1.12, hy + r * 1.02), L.pt(hx + r * 0.7, hy + r * 1.0)]), c.nose), "paperFlat");
    if (!isYoung) h += g(P(ribbonL(L, [[hx - r * 0.2, hy - r * 0.8], [hx - r * 0.1, hy - r * 1.25], [hx + r * 0.2, hy - r * 1.38]], 11, 4, 6), V.tusk), "paperFlat");
    h += eye(L.X(hx + r * 0.2), L.Y(hy - r * 0.15), r * 0.12, { closed: shut, dir: L.dir });
    return h;
  };
  if (pose === "lie") {
    out += g(P(blob([L.pt(-160, -10), L.pt(-150, -90), L.pt(-60, -130), L.pt(60, -130), L.pt(140, -90), L.pt(150, -20), L.pt(100, 2), L.pt(-130, 2)]), c.face));
    out += g(P(blob([L.pt(-100, -110), L.pt(-40, -126), L.pt(-10, -80), L.pt(-60, -60), L.pt(-110, -76)]), c.light), "paperCut");
    out += g(P(ribbonL(L, [[100, -12], [170, -6], [200, -2]], 26, 20), c.deep), "paperE"); // chân trước gập
    out += g(P(ribbonL(L, [[90, -80], [130, -100], [150, -110]], 70, 56), c.face), "paperFlat"); // cổ
    out += headAt(156, -116, 54, closed || true);
    return out;
  }
  const legTop = isYoung ? -170 : -150, legBot = 0, bodyTop = isYoung ? -270 : -300;
  const bodyBot = belly ? -100 : isYoung ? -160 : -140;
  out += g(P(ribbonL(L, [[-196, bodyTop + 30], [-214, bodyTop + 100], [-210, bodyTop + 170]], 10, 6), c.deep) + P(blob([L.pt(-218, bodyTop + 160), L.pt(-202, bodyTop + 160), L.pt(-206, bodyTop + 196), L.pt(-218, bodyTop + 192)]), c.deep), "paperFlat");
  out += g(legShape(L, -150, legTop - 6, -3, 40, 26, c.deep, { hoof: T.than_tre }) + legShape(L, 132, legTop - 6, -3, 40, 26, c.deep, { hoof: T.than_tre }), "paperFlat");
  out += g(P(blob([L.pt(-200, legTop), L.pt(-196, bodyTop + 26), L.pt(-120, bodyTop), L.pt(60, bodyTop + 6), L.pt(170, bodyTop + 20), L.pt(186, legTop + 10), L.pt(120, bodyBot), L.pt(-20, bodyBot + 4), L.pt(-160, bodyBot + 10)]), c.face));
  out += g(P(blob([L.pt(-170, bodyTop + 40), L.pt(-90, bodyTop + 20), L.pt(-60, bodyTop + 90), L.pt(-120, bodyBot - 10), L.pt(-180, bodyBot - 30)]), c.light) + P(blob([L.pt(40, bodyTop + 30), L.pt(110, bodyTop + 26), L.pt(120, bodyTop + 90), L.pt(60, bodyTop + 100)]), c.light), "paperCut");
  if (ghost) out += young(L.X(-20), L.Y((bodyTop + bodyBot) / 2 + 20), 56, "calf", { dir: L.dir });
  out += g(legShape(L, -170, legTop, legBot, 42, 28, c.face, { hoof: T.than_tre }) + legShape(L, 150, legTop, legBot, 42, 28, c.face, { hoof: T.than_tre }), "paperE");
  if (softNeck && !graze) out += g(P(blob([L.pt(90, bodyTop + 6), L.pt(160, bodyTop - 14), L.pt(222, bodyTop - 36), L.pt(262, bodyTop - 8), L.pt(262, bodyTop + 50), L.pt(222, bodyTop + 98), L.pt(176, bodyTop + 130), L.pt(120, bodyTop + 140), L.pt(96, bodyTop + 80)]), c.face), "paperE"); // cổ khối: dày ở vai, thon dần về đầu, yếm bò
  else out += g(P(ribbonL(L, [[150, bodyTop + 40], [200, bodyTop + (graze ? 120 : 40)], [226, bodyTop + (graze ? 200 : 20)]], 70, 50), c.face), "paperE"); // cổ
  out += headAt(graze ? 250 : 246, graze ? bodyTop + 230 : bodyTop - 2, isYoung ? 54 : 50, closed);
  return out;
}

/**
 * Hươu cao cổ. young: con non (chân dài lêu khêu, cổ ngắn hơn). belly/ghost: mẹ bụng tròn có bóng con. eat: cổ vươn
 * lên phía trước (gặm lá). old: đốm sẫm hơn, cổ hơi cúi. wobble: con non chân run (chân xoạc). s = 1 ≈ cao 560.
 */
export function giraffe(x, y, s = 1, { dir = 1, young: isYoung = false, belly = false, ghost = false, eat = false, old = false, wobble = false, lie = false } = {}) {
  const L = mk(x, y, s, dir), c = V.giraffe;
  const patchC = old ? c.patchOld : c.patch;
  let out = "";
  const legTop = isYoung ? -230 : -250, bodyTop = isYoung ? -330 : -370;
  const bodyBot = belly ? -200 : legTop + 20;
  const spread = wobble ? 16 : 0;
  const legs = (deep) => {
    const col = deep ? c.deep : c.face;
    const xs = deep ? [-70 + spread, 80 - spread] : [-90 - spread, 100 + spread];
    let l = "";
    for (const lx of xs) l += P(poly([L.pt(lx - 12, legTop + (deep ? -6 : 0)), L.pt(lx + 12, legTop + (deep ? -6 : 0)), L.pt(lx + 7 + (wobble ? (lx > 0 ? 8 : -8) : 0), -14), L.pt(lx - 7 + (wobble ? (lx > 0 ? 8 : -8) : 0), -14)]), col) + P(poly([L.pt(lx - 9 + (wobble ? (lx > 0 ? 8 : -8) : 0), -16), L.pt(lx + 9 + (wobble ? (lx > 0 ? 8 : -8) : 0), -16), L.pt(lx + 10 + (wobble ? (lx > 0 ? 8 : -8) : 0), deep ? -3 : 0), L.pt(lx - 10 + (wobble ? (lx > 0 ? 8 : -8) : 0), deep ? -3 : 0)]), mix(c.mane, T.than_tre, 0.4));
    return l;
  };
  if (!lie) out += g(legs(true), "paperFlat");
  // đuôi
  out += g(P(ribbonL(L, [[-118, bodyTop + 20], [-136, bodyTop + 80], [-140, bodyTop + 140]], 7, 4), c.deep) + P(blob([L.pt(-146, bodyTop + 130), L.pt(-134, bodyTop + 130), L.pt(-138, bodyTop + 166), L.pt(-148, bodyTop + 162)]), c.mane), "paperFlat");
  // cổ (vẽ trước thân để gốc cổ chìm vào vai)
  const neck = eat ? [[70, bodyTop + 30], [130, bodyTop - 120], [190, bodyTop - 250]] : old ? [[70, bodyTop + 30], [110, bodyTop - 110], [150, bodyTop - 200]] : [[70, bodyTop + 30], [100, bodyTop - (isYoung ? 90 : 150)], [118, bodyTop - (isYoung ? 160 : 250)]];
  out += g(P(ribbonL(L, neck, 72, 34), c.face));
  // bờm: dải nâu mảnh dọc sau cổ
  out += g(P(ribbonL(L, neck.map(([a, b], i) => [a - 26 + i * 6, b + 6]), 12, 8), c.mane), "paperCut");
  // thân: dốc từ vai xuống mông
  out += g(P(blob([L.pt(-126, bodyTop + 40), L.pt(-90, bodyTop + 6), L.pt(40, bodyTop - 24), L.pt(110, bodyTop + 10), L.pt(124, legTop + 20), L.pt(60, bodyBot), L.pt(-60, bodyBot + 6), L.pt(-120, legTop + 10)]), c.face));
  // đốm: ô lưới tròn méo trên thân và cổ
  const rand = rng(11);
  let sp = "";
  for (let i = 0; i < 10; i++) {
    const px = -100 + (i % 5) * 46 + rand() * 12, py = bodyTop + 20 + Math.floor(i / 5) * 50 + rand() * 10 - (i % 5) * 6;
    sp += P(blob([L.pt(px - 16, py - 10), L.pt(px + 6, py - 18), L.pt(px + 20, py - 4), L.pt(px + 12, py + 16), L.pt(px - 12, py + 14)]), patchC);
  }
  const ns = sampleCurve(neck.map(([a, b]) => L.pt(a, b)), { per: 8 });
  for (let i = 2; i < ns.length - 3; i += 3) { const [px, py] = ns[i]; sp += ell(px, py, 13 * s, 10 * s, patchC); }
  out += g(sp, "paperCut");
  if (ghost) out += young(L.X(0), L.Y((bodyTop + bodyBot) / 2 + 10), 48, "giraffe", { dir: L.dir });
  if (!lie) out += g(legs(false), "paperE");
  // đầu ở đỉnh cổ
  const [hx, hy] = neck[2];
  const hr = isYoung ? 40 : 38;
  out += g(P(ribbonL(L, [[hx - 6, hy - 20], [hx - 10, hy - 52]], 9, 7), c.deep) + circ(L.X(hx - 10), L.Y(hy - 56), 9 * s, c.mane) + P(ribbonL(L, [[hx + 8, hy - 20], [hx + 8, hy - 54]], 9, 7), c.deep) + circ(L.X(hx + 8), L.Y(hy - 58), 9 * s, c.mane), "paperFlat"); // sừng nhung
  out += g(P(blob([L.pt(hx - hr * 0.9, hy + 2), L.pt(hx - hr * 0.4, hy - hr * 0.8), L.pt(hx + hr * 0.5, hy - hr * 0.6), L.pt(hx + hr * 1.8, hy + hr * 0.1), L.pt(hx + hr * 1.7, hy + hr * 0.6), L.pt(hx + hr * 0.3, hy + hr * 0.7), L.pt(hx - hr * 0.7, hy + hr * 0.5)]), c.face));
  out += g(P(blob([L.pt(hx - hr * 0.8, hy - hr * 0.5), L.pt(hx - hr * 1.5, hy - hr * 0.9), L.pt(hx - hr * 0.9, hy - hr * 0.1)]), c.deep), "paperFlat"); // tai
  out += eye(L.X(hx + hr * 0.3), L.Y(hy - hr * 0.15), hr * 0.13, { dir: L.dir });
  return out;
}

/** Linh dương đầu bò. young: con non nâu nhạt. pose: "stand" | "run" | "lie". s = 1 ≈ dài 380, cao 300. */
export function wildebeest(x, y, s = 1, { dir = 1, young: isYoung = false, pose = "stand", closed = false } = {}) {
  const L = mk(x, y, s, dir), c = V.gnu;
  const face = isYoung ? c.calf : c.face, deep = isYoung ? c.calfDeep : c.deep;
  let out = "";
  const run = pose === "run";
  const headAt = (hx, hy, r, shut) => {
    let h = "";
    if (!isYoung) h += g(P(ribbonL(L, [[hx - r * 0.3, hy - r * 0.6], [hx - r * 1.0, hy - r * 0.9], [hx - r * 0.9, hy - r * 1.6]], 16, 5, 8), "#4A4440") + P(ribbonL(L, [[hx - r * 0.1, hy - r * 0.7], [hx + r * 0.5, hy - r * 1.1], [hx + r * 0.3, hy - r * 1.7]], 16, 5, 8), "#4A4440"), "paperFlat"); // sừng cong
    h += g(P(blob([L.pt(hx - r * 0.6, hy - r * 0.7), L.pt(hx + r * 0.2, hy - r * 0.8), L.pt(hx + r * 1.5, hy + r * 0.8), L.pt(hx + r * 1.4, hy + r * 1.4), L.pt(hx + r * 0.9, hy + r * 1.5), L.pt(hx - r * 0.5, hy + r * 0.4)]), isYoung ? face : mix(c.mane, face, 0.3)));
    h += g(P(blob([L.pt(hx - r * 0.5, hy - r * 0.4), L.pt(hx - r * 1.1, hy - r * 0.55), L.pt(hx - r * 0.6, hy - r * 0.05)]), deep), "paperFlat"); // tai
    h += eye(L.X(hx + r * 0.3), L.Y(hy - r * 0.05), r * 0.14, { closed: shut, dir: L.dir });
    return h;
  };
  if (pose === "lie") {
    out += g(P(blob([L.pt(-150, -8), L.pt(-140, -80), L.pt(-50, -118), L.pt(60, -116), L.pt(130, -80), L.pt(140, -16), L.pt(90, 2), L.pt(-120, 2)]), face));
    out += g(P(ribbonL(L, [[80, -10], [150, -4], [190, 0]], 22, 16), deep), "paperE");
    out += headAt(140, -150, 46, true);
    return out;
  }
  const legTop = isYoung ? -150 : -150, bodyTop = isYoung ? -250 : -290;
  const legX = run ? [[-150, 40], [-110, -30], [90, 40], [140, -40]] : [[-140, 0], [-110, 0], [100, 0], [130, 0]];
  const leg = (lx, swing, col, far) => P(poly([L.pt(lx - 12, legTop + (far ? -6 : 0)), L.pt(lx + 12, legTop + (far ? -6 : 0)), L.pt(lx + 6 + swing, -10), L.pt(lx - 6 + swing, -10)]), col) + P(poly([L.pt(lx - 8 + swing, -12), L.pt(lx + 8 + swing, -12), L.pt(lx + 9 + swing, far ? -3 : 0), L.pt(lx - 9 + swing, far ? -3 : 0)]), T.than_tre);
  out += g(P(ribbonL(L, [[-160, bodyTop + 30], [-186, bodyTop + 90], [-188, bodyTop + 150]], 9, 7), c.mane), "paperFlat");
  out += g(leg(legX[1][0], legX[1][1], deep, true) + leg(legX[3][0], legX[3][1], deep, true), "paperFlat");
  out += g(P(blob([L.pt(-170, legTop + 10), L.pt(-160, bodyTop + 30), L.pt(-60, bodyTop + 10), L.pt(60, bodyTop - 10), L.pt(140, bodyTop + 10), L.pt(160, legTop + 10), L.pt(40, legTop + 26), L.pt(-120, legTop + 20)]), face));
  if (!isYoung) {
    let stp = "";
    for (const dx of [-60, -30, 0, 30, 60, 90]) stp += P(ribbonL(L, [[dx, bodyTop + 6 - dx * 0.12], [dx + 6, bodyTop + 60 - dx * 0.1]], 9, 3, 4), c.deep);
    out += g(stp, "paperCut", ' opacity="0.8"');
    out += g(P(ribbonL(L, [[60, bodyTop - 8], [120, bodyTop - 30], [170, bodyTop - 10]], 16, 10), c.mane), "paperCut"); // bờm
  }
  out += g(leg(legX[0][0], legX[0][1], face, false) + leg(legX[2][0], legX[2][1], face, false), "paperE");
  out += g(P(ribbonL(L, [[120, bodyTop + 40], [170, bodyTop + 10], [196, bodyTop + 30]], 64, 46), face), "paperE");
  if (!isYoung) out += g(P(ribbonL(L, [[150, bodyTop + 60], [190, bodyTop + 110]], 26, 8), c.mane), "paperCut"); // râu cổ
  out += headAt(isYoung ? 196 : 200, bodyTop + 10, isYoung ? 40 : 46, closed);
  return out;
}

/** Ngựa vằn đứng nhìn nghiêng; graze: cúi gặm cỏ. s = 1 ≈ dài 400, cao 320. */
export function zebra(x, y, s = 1, { dir = 1, graze = false } = {}) {
  const L = mk(x, y, s, dir), c = V.zebra;
  let out = "";
  const legTop = -160, bodyTop = -300;
  const leg = (lx, col) => P(poly([L.pt(lx - 14, legTop), L.pt(lx + 14, legTop), L.pt(lx + 8, -12), L.pt(lx - 8, -12)]), col) + P(poly([L.pt(lx - 10, -14), L.pt(lx + 10, -14), L.pt(lx + 11, 0), L.pt(lx - 11, 0)]), T.than_tre);
  out += g(P(ribbonL(L, [[-170, bodyTop + 30], [-190, bodyTop + 100], [-190, bodyTop + 150]], 9, 6), c.deep) + P(blob([L.pt(-198, bodyTop + 140), L.pt(-182, bodyTop + 140), L.pt(-186, bodyTop + 178), L.pt(-198, bodyTop + 174)]), c.stripe), "paperFlat");
  out += g(leg(-120, c.deep) + leg(110, c.deep), "paperFlat");
  const body = blob([L.pt(-180, legTop + 6), L.pt(-170, bodyTop + 30), L.pt(-60, bodyTop + 6), L.pt(80, bodyTop + 4), L.pt(160, bodyTop + 30), L.pt(166, legTop + 10), L.pt(40, legTop + 24), L.pt(-130, legTop + 20)]);
  out += g(P(body, c.face));
  const id = uid("zb");
  let st = "";
  for (let i = 0; i < 9; i++) { const dx = -160 + i * 38; st += P(ribbonL(L, [[dx, bodyTop - 10], [dx + 14, bodyTop + 60], [dx + 4, legTop + 30]], 16, 6, 6), c.stripe); }
  out += `<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${id})">${g(st, "paperCut")}</g>`;
  out += g(leg(-140, c.face) + leg(130, c.face), "paperE");
  let ls = "";
  for (const lx of [-140, 130]) for (let k = 0; k < 4; k++) ls += P(poly([L.pt(lx - 14, legTop + 20 + k * 30), L.pt(lx + 14, legTop + 26 + k * 30), L.pt(lx + 13, legTop + 36 + k * 30), L.pt(lx - 13, legTop + 30 + k * 30)]), c.stripe);
  out += g(ls, "paperCut");
  const neck = graze ? [[130, bodyTop + 40], [190, bodyTop + 120], [220, bodyTop + 220]] : [[130, bodyTop + 40], [180, bodyTop - 20], [210, bodyTop - 60]];
  out += g(P(ribbonL(L, neck, 80, 50), c.face), "paperE");
  let ns = "";
  for (let i = 0; i < 4; i++) { const t = 0.2 + i * 0.2, smp = sampleCurve(neck.map(([a, b]) => L.pt(a, b)), { per: 10 }); const [px, py] = smp[Math.floor(t * (smp.length - 1))]; ns += ell(px, py, 30 * s, 6 * s, c.stripe, ` transform="rotate(${graze ? 40 : -50} ${r2(px)} ${r2(py)})"`); }
  out += g(ns, "paperCut");
  out += g(P(ribbonL(L, neck.map(([a, b]) => [a - 24, b - 10]), 14, 10), c.stripe), "paperCut"); // bờm
  const [hx, hy] = neck[2];
  out += g(P(blob([L.pt(hx - 30, hy - 30), L.pt(hx + 20, hy - 40), L.pt(hx + 80, hy + (graze ? 40 : 10)), L.pt(hx + 80, hy + (graze ? 70 : 40)), L.pt(hx + 30, hy + 30), L.pt(hx - 30, hy + 20)]), c.face));
  out += g(P(blob([L.pt(hx + 56, hy + (graze ? 36 : 10)), L.pt(hx + 84, hy + (graze ? 42 : 16)), L.pt(hx + 82, hy + (graze ? 72 : 42)), L.pt(hx + 56, hy + (graze ? 62 : 36))]), "#3A3530"), "paperCut");
  out += g(P(poly([L.pt(hx - 20, hy - 26), L.pt(hx - 34, hy - 70), L.pt(hx - 4, hy - 32)]), c.deep), "paperFlat");
  out += eye(L.X(hx + 14), L.Y(hy - 10), 6 * s, { dir: L.dir });
  return out;
}

/** Chuột túi đứng. joey: đầu chuột túi con thò khỏi túi · pouch: túi phồng tròn. s = 1 ≈ cao 440. */
export function kangaroo(x, y, s = 1, { dir = 1, joey = false, pouch = false } = {}) {
  const L = mk(x, y, s, dir), c = V.roo;
  let out = "";
  out += g(P(ribbonL(L, [[-60, -120], [-150, -40], [-230, -6]], 46, 14), c.deep), "paperFlat"); // đuôi tì đất
  out += g(P(blob([L.pt(-80, -8), L.pt(-60, -40), L.pt(60, -18), L.pt(80, 0), L.pt(-70, 4)]), c.deep), "paperFlat"); // bàn chân dài
  out += g(P(blob([L.pt(-80, -40), L.pt(-90, -170), L.pt(-40, -290), L.pt(20, -330), L.pt(60, -280), L.pt(70, -170), L.pt(50, -60), L.pt(0, -30)]), c.face));
  out += g(P(blob([L.pt(10, -280), L.pt(54, -250), L.pt(60, -140), L.pt(36, -80), L.pt(0, -110)]), c.light), "paperCut"); // ngực bụng sáng
  out += g(P(blob([L.pt(-90, -40), L.pt(-96, -140), L.pt(-30, -170), L.pt(20, -110), L.pt(0, -30)]), c.deep), "paperFlat"); // đùi
  if (pouch || joey) out += g(P(blob([L.pt(10, -170), L.pt(64, -170), L.pt(80, -120), L.pt(56, -84), L.pt(14, -96)]), mix(c.light, c.face, 0.3)), "paperE");
  if (joey) {
    const jx = 54, jy = -186;
    out += g(P(blob([L.pt(jx - 22, jy + 16), L.pt(jx - 16, jy - 18), L.pt(jx + 14, jy - 26), L.pt(jx + 40, jy - 8), L.pt(jx + 36, jy + 10), L.pt(jx, jy + 18)]), c.face), "paperFlat");
    out += g(P(blob([L.pt(jx - 14, jy - 18), L.pt(jx - 20, jy - 50), L.pt(jx - 4, jy - 20)]), c.deep) + P(blob([L.pt(jx - 2, jy - 22), L.pt(jx + 4, jy - 52), L.pt(jx + 10, jy - 22)]), c.face), "paperFlat");
    out += eye(L.X(jx + 12), L.Y(jy - 8), 4 * s, { dir: L.dir });
    out += g(P(blob([L.pt(10, -170), L.pt(64, -170), L.pt(70, -150), L.pt(12, -152)]), mix(c.light, c.face, 0.3)), "paperFlat"); // mép túi trước đầu con
  }
  out += g(P(ribbonL(L, [[40, -260], [70, -230], [86, -200]], 16, 10), c.deep), "paperFlat"); // tay ngắn
  // đầu
  const hx = 40, hy = -360;
  out += g(P(blob([L.pt(hx - 30, hy - 20), L.pt(hx - 24, hy - 90), L.pt(hx - 8, hy - 30)]), c.deep) + P(blob([L.pt(hx - 8, hy - 26), L.pt(hx + 4, hy - 96), L.pt(hx + 16, hy - 26)]), c.face), "paperFlat");
  out += g(P(blob([L.pt(hx - 36, hy + 10), L.pt(hx - 20, hy - 30), L.pt(hx + 20, hy - 34), L.pt(hx + 76, hy - 4), L.pt(hx + 80, hy + 12), L.pt(hx + 20, hy + 30)]), c.face));
  out += g(circ(L.X(hx + 78), L.Y(hy + 2), 8 * s, "#4A3A30"), "paperCut");
  out += eye(L.X(hx + 24), L.Y(hy - 12), 6 * s, { dir: L.dir });
  return out;
}

/** Vịt trời mái (nâu). pose: "stand" | "swim" (chỉ nửa trên mặt nước) | "fly" | "shelter" (xoè cánh che con). s = 1 ≈ dài 260. */
export function duck(x, y, s = 1, { dir = 1, pose = "stand" } = {}) {
  const L = mk(x, y, s, dir), c = V.duck;
  let out = "";
  if (pose === "fly") {
    // bay ngang: thân thuôn, cổ duỗi thẳng trước, hai cánh giơ cao (cánh xa sẫm phía sau)
    out += g(P(blob([L.pt(-10, -16), L.pt(-70, -110), L.pt(-40, -130), L.pt(30, -26)]), c.deep), "paperFlat");
    out += g(P(blob([L.pt(-120, 0), L.pt(-70, -26), L.pt(50, -26), L.pt(96, -8), L.pt(50, 18), L.pt(-80, 14)]), c.face));
    out += g(P(ribbonL(L, [[80, -12], [130, -20], [160, -22]], 34, 26), c.face), "paperE");
    out += g(circ(L.X(166), L.Y(-24), 26 * s, mix(c.face, c.deep, 0.15)), "paperE");
    out += g(P(blob([L.pt(184, -28), L.pt(222, -24), L.pt(220, -12), L.pt(186, -12)]), c.bill), "paperCut");
    out += eye(L.X(172), L.Y(-30), 4 * s);
    out += g(P(blob([L.pt(-20, -14), L.pt(-30, -120), L.pt(10, -160), L.pt(40, -24)]), c.light), "paperE");
    out += g(P(poly([L.pt(-22, -60), L.pt(4, -70), L.pt(8, -50), L.pt(-18, -42)]), c.wing), "paperCut");
    return out;
  }
  const swim = pose === "swim";
  if (!swim) out += g(P(poly([L.pt(-10, -40), L.pt(4, -40), L.pt(2, 0), L.pt(24, 0), L.pt(24, 6), L.pt(-8, 6)]), "#D08A3A") + P(poly([L.pt(24, -40), L.pt(36, -40), L.pt(34, 0), L.pt(56, 0), L.pt(56, 6), L.pt(26, 6)]), "#B87430"), "paperFlat");
  const by = swim ? 0 : -40;
  out += g(P(blob([L.pt(-130, by - 50), L.pt(-90, by - 90), L.pt(40, by - 96), L.pt(110, by - 70), L.pt(110, by - 20), L.pt(40, by + 4), L.pt(-80, by + 2)]), c.face));
  if (pose === "shelter") out += g(P(blob([L.pt(-150, by - 40), L.pt(-100, by - 120), L.pt(40, by - 130), L.pt(60, by - 70), L.pt(-20, by - 20), L.pt(-130, by - 10)]), c.deep), "paperE");
  else out += g(P(blob([L.pt(-120, by - 56), L.pt(-60, by - 84), L.pt(50, by - 80), L.pt(20, by - 48), L.pt(-90, by - 40)]), c.deep), "paperFlat");
  out += g(P(poly([L.pt(-40, by - 66), L.pt(0, by - 70), L.pt(2, by - 56), L.pt(-38, by - 52)]), c.wing), "paperCut");
  out += g(P(ribbonL(L, [[90, by - 70], [110, by - 120], [116, by - 150]], 44, 34), c.face), "paperE");
  out += g(circ(L.X(120), L.Y(by - 160), 32 * s, mix(c.face, c.deep, 0.15)), "paperE");
  out += g(P(blob([L.pt(138, by - 164), L.pt(186, by - 160), L.pt(186, by - 146), L.pt(140, by - 146)]), c.bill), "paperCut");
  out += g(P(ribbonL(L, [[96, by - 172], [146, by - 168]], 6, 4, 4), c.deep), "paperCut"); // vệt mắt
  out += eye(L.X(130), L.Y(by - 168), 4.5 * s);
  return out;
}
/** Vịt con lông tơ vàng. pose: "stand" | "swim" | "sit" (nằm trong tổ). s = 1 ≈ dài 110. */
export function duckling(x, y, s = 1, { dir = 1, pose = "stand" } = {}) {
  const L = mk(x, y, s, dir), c = V.duckling;
  let out = "";
  if (pose === "stand") out += g(P(poly([L.pt(-6, -18), L.pt(2, -18), L.pt(2, 0), L.pt(14, 0), L.pt(14, 4), L.pt(-6, 4)]), c.bill) + P(poly([L.pt(10, -18), L.pt(18, -18), L.pt(18, 0), L.pt(30, 0), L.pt(30, 4), L.pt(10, 4)]), c.bill), "paperFlat");
  const by = pose === "stand" ? -16 : 0;
  out += g(P(blob([L.pt(-56, by - 20), L.pt(-40, by - 52), L.pt(10, by - 58), L.pt(44, by - 34), L.pt(40, by), L.pt(-30, by + 2)]), c.face));
  out += g(P(blob([L.pt(-40, by - 26), L.pt(-10, by - 44), L.pt(14, by - 30), L.pt(-14, by - 16)]), c.deep), "paperFlat");
  out += g(circ(L.X(38), L.Y(by - 62), 24 * s, c.face), "paperE");
  out += g(P(blob([L.pt(54, by - 66), L.pt(76, by - 62), L.pt(74, by - 54), L.pt(54, by - 54)]), c.bill), "paperCut");
  out += eye(L.X(44), L.Y(by - 68), 3.6 * s);
  return out;
}

/** Chim mẹ ngồi ấp trên tổ (che kín trứng). warm: quầng cam ấm nhạt sau tổ. (cx, y) đáy tổ; w bề ngang tổ. */
export function birdOnNest(cx, y, w, { dir = 1, warm = false, col = null, kind = "grass" } = {}) {
  const c = col ?? V.bird, s = w / 260, L = mk(cx, y, s, dir);
  let out = "";
  if (warm) out += g(ell(cx, y - w * 0.32, w * 0.78, w * 0.5, "#F2C48A", ' opacity="0.45"'), "paperCut") + g(ell(cx, y - w * 0.3, w * 0.62, w * 0.38, "#F5D4A2", ' opacity="0.5"'), "paperCut");
  out += nest(cx, y, w, { kind, back: true });
  // thân xù lông, đuôi chếch lên sau
  out += g(P(poly([L.pt(-100, -140), L.pt(-170, -186), L.pt(-160, -160), L.pt(-100, -120)]), c.deep), "paperFlat");
  out += g(P(blob([L.pt(-120, -100), L.pt(-100, -170), L.pt(-10, -200), L.pt(80, -180), L.pt(116, -120), L.pt(90, -90), L.pt(-90, -88)]), c.face));
  out += g(P(blob([L.pt(20, -170), L.pt(84, -160), L.pt(100, -110), L.pt(40, -100), L.pt(10, -130)]), c.breast), "paperCut");
  out += g(P(blob([L.pt(-100, -120), L.pt(-60, -176), L.pt(30, -170), L.pt(-20, -120)]), c.deep), "paperFlat");
  out += g(circ(L.X(86), L.Y(-200), 40 * s, c.face), "paperE");
  out += g(P(poly([L.pt(118, -208), L.pt(156, -198), L.pt(118, -188)]), T.vang_hoe_deep), "paperCut");
  out += eye(L.X(98), L.Y(-210), 5 * s);
  out += nest(cx, y, w, { kind });
  return out;
}
/** Chim non trong tổ. kind: "bare" (trụi lông hồng, mắt nhắm, mỏ vàng há) | "fluff" (lông tơ vàng). n con; (cx, y) đáy tổ. */
export function chicksInNest(cx, y, w, { n = 3, kind = "bare", gape = true, nestKind = "grass" } = {}) {
  const c = kind === "bare" ? V.bare : V.fluff;
  let out = nest(cx, y, w, { kind: nestKind, back: true });
  const top = y - w * 0.36;
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1), px = cx - w * 0.26 + t * w * 0.52, py = top + 4 - Math.sin(Math.PI * t) * 10;
    const r = w * 0.1, tilt = (t - 0.5) * 30;
    out += g(ell(px, py - r * 0.3, r * 1.1, r * 0.9, c.deep), "paperE");
    out += g(circ(px + (t - 0.5) * r * 0.6, py - r * 1.5, r * 0.8, c.face), "paperFlat");
    if (gape) {
      const bx = px + (t - 0.5) * r * 0.6, by = py - r * 2.2;
      out += g(P(`M${r2(bx - r * 0.5)} ${r2(by + r * 0.2)} L${r2(bx)} ${r2(by - r * 0.9)} L${r2(bx + r * 0.5)} ${r2(by + r * 0.2)} Z`, c.beak ?? "#E09A3A", ` transform="rotate(${r2(tilt)} ${r2(bx)} ${r2(by)})"`), "paperFlat");
      out += g(P(`M${r2(bx - r * 0.25)} ${r2(by + r * 0.05)} L${r2(bx)} ${r2(by - r * 0.5)} L${r2(bx + r * 0.25)} ${r2(by + r * 0.05)} Z`, "#E0704A", ` transform="rotate(${r2(tilt)} ${r2(bx)} ${r2(by)})"`), "paperCut");
    }
    out += eye(px + (t - 0.5) * r * 0.6 + r * 0.3, py - r * 1.6, r * 0.14, { closed: kind === "bare" });
  }
  out += nest(cx, y, w, { kind: nestKind });
  return out;
}
/** Chim non đã rời tổ (lông nâu đốm, đuôi ngắn, cánh hơi xoè). s = 1 ≈ dài 160. */
export function fledgling(x, y, s = 1, { dir = 1 } = {}) {
  const L = mk(x, y, s, dir), c = V.fledge;
  let out = "";
  out += g(P(poly([L.pt(-60, -40), L.pt(-90, -34), L.pt(-86, -22), L.pt(-56, -28)]), c.deep), "paperFlat");
  out += g(P(blob([L.pt(-66, -40), L.pt(-40, -90), L.pt(20, -96), L.pt(52, -60), L.pt(40, -20), L.pt(-30, -14)]), c.face));
  let sp = "";
  for (const [dx, dy] of [[0, -50], [20, -40], [10, -28], [30, -60], [-10, -34]]) sp += ell(L.X(dx), L.Y(dy), 5 * s, 4 * s, c.spot);
  out += g(sp, "paperCut");
  out += g(P(blob([L.pt(-60, -50), L.pt(-90, -90), L.pt(-30, -84), L.pt(-6, -50)]), c.deep), "paperFlat"); // cánh hơi xoè
  out += g(circ(L.X(44), L.Y(-98), 26 * s, c.face), "paperE");
  out += g(P(poly([L.pt(64, -104), L.pt(84, -98), L.pt(64, -92)]), "#E2B64A"), "paperCut");
  out += eye(L.X(52), L.Y(-104), 4 * s);
  out += g(P(poly([L.pt(-4, -16), L.pt(2, -16), L.pt(4, 0), L.pt(-4, 0)]), c.deep) + P(poly([L.pt(14, -16), L.pt(20, -16), L.pt(22, 0), L.pt(12, 0)]), c.deep), "paperCut");
  return out;
}

// --- côn trùng, ao ---
/** Chuồn chuồn nhìn nghiêng. pose: "perch" (đậu, cánh xoè ngang) | "fly" | "dip" (bay sát mặt nước, chót đuôi chạm nước). (x, y) điểm đậu / chót đuôi khi dip. s = 1 ≈ dài 300. */
export function dragonfly(x, y, s = 1, { dir = 1, pose = "perch", rot = 0, wings = true, col = null } = {}) {
  const c = col ?? V.dfly;
  const L = mk(0, 0, s, dir);
  let w = "";
  // cánh trong mờ (hai đôi), dải giấy kem trong
  const wing = (bx, a, len) => P(blob([L.pt(bx, -6), L.pt(bx + len * 0.25 * Math.cos(a) - 14, -len * 0.25 * Math.sin(a) - 22), L.pt(bx + len * Math.cos(a), -len * Math.sin(a) - 10), L.pt(bx + len * 0.6 * Math.cos(a) + 16, -len * 0.6 * Math.sin(a) + 2)]), c.wing, ' opacity="0.72"');
  if (wings) {
    // bốn cánh xoè ngang thân (nhìn chếch từ trên): đôi xa ngắn chĩa lên, đôi gần dài chĩa xuống, trong mờ
    const wg = (bx, deg, len, wd) => {
      const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), nx = -uy, ny = ux;
      const p = (t, k) => L.pt(bx + ux * len * t + nx * wd * k, uy * len * t + ny * wd * k);
      return P(blob([p(0, 0.3), p(0.35, 1), p(0.85, 0.7), p(1, 0), p(0.8, -0.5), p(0.3, -0.6), p(0, -0.3)]), c.wing, ' opacity="0.7"');
    };
    const up = pose === "perch" ? 78 : 70;
    w += g(wg(78, up + 8, 120, 24) + wg(58, up - 8, 118, 26), "paperFlat");
    w += g(wg(78, -up - 14, 140, 26) + wg(56, -up + 4, 136, 28), "paperFlat");
  }
  let b = "";
  b += P(taperRibbon([L.pt(40, 0), L.pt(-40, 2), L.pt(-140, 4), L.pt(-200, 6)], 18 * s, 7 * s, 14), c.face); // bụng dài
  let seg = "";
  for (let i = 1; i < 7; i++) seg += ell(L.X(40 - i * 32), L.Y(1 + i * 0.6), 2.5 * s, 7.5 * s * (1 - i * 0.08), c.deep);
  b += P(blob([L.pt(30, -16), L.pt(80, -22), L.pt(110, -6), L.pt(90, 14), L.pt(40, 14)]), c.deep); // ngực
  const head = circ(L.X(120), L.Y(-4), 22 * s, c.light) + circ(L.X(126), L.Y(-8), 14 * s, mix(c.light, T.than_tre, 0.25));
  let legs = "";
  if (pose === "perch") for (const dx of [60, 80, 100]) legs += P(poly([L.pt(dx - 3, 10), L.pt(dx + 3, 10), L.pt(dx + 8, 30), L.pt(dx + 2, 30)]), T.than_tre);
  const wUp = w.split("</g>")[0] + "</g>", wDown = w.slice(wUp.length);
  const inner = wUp + g(legs, "paperCut") + g(b, "paperE") + g(seg, "paperCut") + g(head, "paperFlat") + wDown;
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${inner}</g>`;
}
/** Thiếu trùng chuồn chuồn (dưới nước): thân to ngắn nâu ô liu, mầm cánh, sáu chân. (x, y) đáy; s = 1 ≈ dài 200. */
export function nymph(x, y, s = 1, { dir = 1, rot = 0, col = null } = {}) {
  const c = col ?? V.nymph;
  const L = mk(0, 0, s, dir);
  let legs = "";
  for (const [dx, sp] of [[30, -40], [50, 0], [70, 40]]) legs += P(taperRibbon([L.pt(dx, -16), L.pt(dx + sp * 0.4, 4), L.pt(dx + sp, 16)], 7 * s, 4 * s, 6), c.deep);
  let b = P(blob([L.pt(-100, -20), L.pt(-60, -44), L.pt(20, -44), L.pt(70, -30), L.pt(80, -10), L.pt(20, 2), L.pt(-80, 0)]), c.face);
  b += P(blob([L.pt(70, -34), L.pt(108, -36), L.pt(122, -18), L.pt(100, -4), L.pt(72, -8)]), c.face);
  let bands = "";
  for (let i = 0; i < 5; i++) bands += ell(L.X(-80 + i * 22), L.Y(-22), 3 * s, 18 * s, c.deep, ' opacity="0.7"');
  const pads = P(blob([L.pt(0, -44), L.pt(50, -48), L.pt(30, -30), L.pt(-20, -30)]), c.light);
  const eyes = circ(L.X(110), L.Y(-28), 10 * s, mix(c.deep, T.than_tre, 0.3));
  const inner = g(legs, "paperFlat") + g(b, "paperE") + g(bands, "paperCut") + g(pads, "paperFlat") + g(eyes, "paperCut");
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${inner}</g>`;
}
/** Vỏ lột rỗng của thiếu trùng (màu nhạt, có khe nứt lưng). */
export const nymphSkin = (x, y, s = 1, o = {}) => nymph(x, y, s, { col: { face: V.skin.face, deep: V.skin.deep, light: mix(V.skin.face, T.giay, 0.4) }, ...o }) + `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(o.rot ?? 0)})">${g(ell(0, -40 * s, 34 * s, 6 * s, mix(V.skin.deep, T.muc_bong, 0.4)), "paperCut")}</g>`;

/** Chùm trứng nhỏ màu kem (bám thân cỏ / lá). (cx, cy) tâm; r bán kính cụm. */
export function eggCluster(cx, cy, r, { n = 14, seed = 5, col = "#F1E3B6", deep = "#D2BE86" } = {}) {
  const rand = rng(seed);
  let a = "", b = "";
  for (let i = 0; i < n; i++) {
    const ang = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r, px = cx + Math.cos(ang) * d, py = cy + Math.sin(ang) * d * 0.8, rr = r * 0.16;
    a += ell(px + 1.5, py + 2, rr, rr * 1.25, deep);
    b += ell(px, py, rr * 0.92, rr * 1.15, col);
  }
  return g(a, "paperFlat") + g(b, "paperCut");
}
/** Nhộng treo (bướm): giọt dài xanh nâu treo dưới cành; empty: vỏ rỗng nâu nhạt, đầu tách mở. (x, y) điểm treo. */
export function pupa(x, y, h, { empty = false, rot = 0 } = {}) {
  const c = empty ? V.pupaCase : V.pupa;
  const w = h * 0.36;
  let s = P(poly([[x - 3, y], [x + 3, y], [x + 3, y + h * 0.08], [x - 3, y + h * 0.08]]), V.barkDeep);
  const body = blob([[x, y + h * 0.06], [x + w * 0.5, y + h * 0.25], [x + w * 0.56, y + h * 0.6], [x + w * 0.2, y + h * 0.95], [x - w * 0.24, y + h * 0.92], [x - w * 0.52, y + h * 0.55], [x - w * 0.42, y + h * 0.22]]);
  s = g(s, "paperCut") + g(P(body, c.deep, ` transform="translate(3 5)"`), "paperE") + g(P(body, c.face), "paperFlat");
  if (!empty) s += g(P(blob([[x - w * 0.1, y + h * 0.22], [x + w * 0.35, y + h * 0.35], [x + w * 0.3, y + h * 0.7], [x - w * 0.1, y + h * 0.6]]), c.light, ' opacity="0.7"'), "paperCut") + g(circ(x - w * 0.2, y + h * 0.3, h * 0.025, T.vang_hoe) + circ(x + w * 0.05, y + h * 0.26, h * 0.025, T.vang_hoe), "paperCut");
  else s += g(P(blob([[x - w * 0.3, y + h * 0.72], [x + w * 0.1, y + h * 0.68], [x + w * 0.12, y + h * 0.93], [x - w * 0.22, y + h * 0.9]]), mix(c.deep, T.muc_bong, 0.5)), "paperCut"); // miệng tách mở
  return rot ? `<g transform="rotate(${rot} ${r2(x)} ${r2(y)})">${s}</g>` : s;
}
/** Bướm đậu nhìn nghiêng, cánh khép dựng (cam đốm kem). (x, y) chân; s = 1 ≈ cao 200. */
export function butterflySide(x, y, s = 1, { dir = 1, col = null, crumpled = false } = {}) {
  const c = col ?? V.bfly, L = mk(x, y, s, dir);
  let out = "";
  const fore = blob([L.pt(0, -30), L.pt(30, -170), L.pt(110, -200), L.pt(90, -110), L.pt(30, -40)]);
  const hind = blob([L.pt(-10, -30), L.pt(-70, -80), L.pt(-90, -150), L.pt(-20, -130), L.pt(10, -40)]);
  const k = crumpled ? ` transform="translate(${r2(L.X(0))} ${r2(L.Y(-30))}) scale(0.7 0.8) translate(${r2(-L.X(0))} ${r2(-L.Y(-30))})"` : "";
  out += g(P(hind, c.deep, k) + P(fore, c.face, k), "paperE");
  let sp = "";
  for (const [dx, dy, r] of [[60, -160, 9], [80, -175, 7], [40, -120, 6], [-50, -110, 7]]) sp += circ(L.X(dx), L.Y(dy), r * s, c.spot);
  if (!crumpled) out += g(P(blob([L.pt(20, -60), L.pt(50, -140), L.pt(60, -120), L.pt(30, -56)]), c.vein, ' opacity="0.45"'), "paperCut") + g(sp, "paperCut");
  out += g(P(taperRibbon([L.pt(-40, -22), L.pt(0, -30), L.pt(40, -32)], 12 * s, 9 * s, 6), T.than_tre) + circ(L.X(46), L.Y(-36), 10 * s, T.than_tre), "paperFlat");
  out += g(P(taperRibbon([L.pt(48, -42), L.pt(70, -80), L.pt(80, -96)], 3 * s, 2 * s, 6), T.than_tre) + circ(L.X(80), L.Y(-98), 4 * s, T.than_tre), "paperCut");
  for (const dx of [0, 16, 30]) out += g(P(poly([L.pt(dx - 2, -24), L.pt(dx + 2, -24), L.pt(dx + 4, 0), L.pt(dx, 0)]), T.than_tre), "paperCut");
  return out;
}
/** Nòng nọc đen: đầu tròn + đuôi thuôn lượn. (x, y) tâm đầu; s = 1 ≈ dài 120. */
export function tadpole(x, y, s = 1, { dir = 1 } = {}) {
  const L = mk(x, y, s, dir), c = V.tadpole;
  let out = g(P(taperRibbon([L.pt(-10, 0), L.pt(-50, -10), L.pt(-80, 6), L.pt(-110, -4)], 22 * s, 2 * s, 12), mix(c.face, V.waterDeep, 0.25)), "paperFlat");
  out += g(ell(L.X(6), L.Y(0), 26 * s, 20 * s, c.face), "paperE");
  out += g(circ(L.X(20), L.Y(-6), 4 * s, mix(T.giay, c.face, 0.3)), "paperCut");
  return out;
}
/** Rùa biển con nhỏ xíu (bò trên cát). s = 1 ≈ dài 120. */
export function turtleHatchling(x, y, s = 1, { dir = 1 } = {}) {
  const L = mk(x, y, s, dir), c = V.turtle;
  let out = "";
  out += g(P(blob([L.pt(10, -10), L.pt(40, -24), L.pt(70, -4), L.pt(30, 0)]), c.deep) + P(blob([L.pt(-30, -6), L.pt(-60, -10), L.pt(-50, 2)]), c.deep), "paperFlat");
  out += g(P(blob([L.pt(-50, -8), L.pt(-30, -40), L.pt(20, -44), L.pt(50, -20), L.pt(40, -4), L.pt(-30, -2)]), c.shell));
  let sc = "";
  for (const [dx, dy] of [[-16, -26], [10, -30], [30, -18], [-30, -14]]) sc += ell(L.X(dx), L.Y(dy), 9 * s, 6 * s, c.shellDeep, ' opacity="0.6"');
  out += g(sc, "paperCut");
  out += g(P(blob([L.pt(44, -22), L.pt(70, -30), L.pt(84, -18), L.pt(66, -8), L.pt(46, -10)]), c.face), "paperE");
  out += eye(L.X(70), L.Y(-22), 3 * s);
  return out;
}
/** Mai rùa rỗng nhỏ (úp, không con vật). */
export function turtleShell(x, y, s = 1) {
  const c = V.turtle;
  let out = g(P(`M${r2(x - 60 * s)} ${r2(y)} Q${r2(x - 56 * s)} ${r2(y - 56 * s)} ${r2(x)} ${r2(y - 60 * s)} Q${r2(x + 56 * s)} ${r2(y - 56 * s)} ${r2(x + 60 * s)} ${r2(y)} Z`, c.shell), "paperE");
  let sc = "";
  for (const [dx, dy] of [[-28, -24], [0, -36], [28, -24], [-10, -12], [16, -12]]) sc += ell(x + dx * s, y + dy * s, 13 * s, 9 * s, c.shellDeep, ' opacity="0.55"');
  return out + g(sc, "paperCut") + g(ell(x, y + 2 * s, 60 * s, 6 * s, c.shellDeep), "paperCut");
}
/** Bọ gậy (ấu trùng muỗi) li ti treo dưới mặt nước. */
export function wrigglers(x, y, n = 4, { seed = 3, s = 1 } = {}) {
  const rand = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const px = x + (rand() - 0.5) * 120 * s, py = y + rand() * 40 * s;
    out += P(taperRibbon([[px, py], [px + 3, py + 12 * s], [px - 2, py + 24 * s]], 5 * s, 2 * s, 6), "#5A5A48");
  }
  return g(out, "paperCut");
}
/** Hang đất (mặt cắt): lớp đất nâu, cỏ trên mặt, hang tròn trống. (x, y) tâm hang. */
export function burrowSection(W, H, { gy = H * 0.38, hx = W / 2, hy = H * 0.66, r = 110, seed = 5, cold = false, egg = false } = {}) {
  const soil = cold ? V.soilCold : V.soil, deep = cold ? V.soilColdDeep : V.soilDeep;
  let s = rect(-5, -5, W + 10, gy + 10, cold ? mix(V.sky, "#E6EEF0", 0.4) : V.sky);
  s += g(P(tornBand(-20, W + 20, gy, H + 20, 8, seed), deep), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 14, H + 20, 7, seed + 2), soil), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy - 10, gy + 18, 6, seed + 5), cold ? "#E9EEEC" : V.grassTop), "paperFlat");
  // hang: ống nghiêng từ mặt đất xuống buồng tròn
  s += g(P(taperRibbon([[hx - r * 1.6, gy + 8], [hx - r * 1.1, gy + (hy - gy) * 0.5], [hx - r * 0.3, hy]], r * 0.7, r * 0.8, 10), mix(deep, T.than_tre, 0.35)), "paperCut");
  s += g(ell(hx, hy, r * 1.1, r * 0.72, mix(deep, T.than_tre, 0.35)), "paperCut");
  return s;
}

/** Tổ có trứng nằm trong lòng tổ (mép trước tổ che nửa dưới trứng). eggs: [[dx, r, col?]] theo phần bề ngang tổ. */
export function nestWithEggs(cx, y, w, eggs = [[0, 0.22]], { kind = "grass", seed = 7 } = {}) {
  const top = y - w * 0.36;
  let s = nest(cx, y, w, { kind, seed, back: true });
  for (const [dx, rk, col] of eggs) s += eggShape(cx + dx * w, top - w * rk * 0.15, w * rk, { col: col ?? null, rot: dx * 30 });
  return s + nest(cx, y, w, { kind, seed });
}

// ---------------------------------------------------------------------------
// Máy xuất cho chủ đề này: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk106") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/vong-doi-va-sinh-san/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/vong-doi-va-sinh-san") : path.join(OUTBASE, "jpg");
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(jpgDir, { recursive: true });
  for (const [name, make] of jobs) {
    if (filter && !name.includes(filter)) continue;
    const svg = await make();
    if (/stroke=|Gradient|<text|marker/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text/marker`);
    writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    const info = await sharp(Buffer.from(svg), { density: 72 }).resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
    console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
  console.log("svg:", svgDir, "\njpg:", jpgDir);
}
