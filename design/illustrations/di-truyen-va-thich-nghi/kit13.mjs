// SK-109 (designer 1, 05/12): mảnh giấy cắt và máy xuất cho bài 1–3 của Scientist #6 "Di truyền và thích nghi"
// (01-con-giong-bo-me, 02-di-truyen-hay-moi-truong, 03-dong-vat-thich-nghi). Bài vẽ ở bai1.mjs, bai2.mjs, bai3.mjs.
// Designer 2 (bài 4–6) có kit46.mjs riêng; file này không import, không sửa file đó. Dùng lại (không sửa):
// ../vong-doi-va-sinh-san/kit14.mjs (nền, khung, mk, eye, meadow, nest, vịt, nòng nọc; qua đó ếch, thỏ, lá súng, cáo
// đứng), ../vong-doi-va-sinh-san/kit58.mjs (beanShape), ../lich-su-trai-dat-va-su-song/kit57.mjs (horse đứng).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy paperE / paperLift / paperFlat / paperCut (nướng sẵn khi xuất JPEG). run() chặn
// stroke/gradient/text/marker. Lưới giấy kẻ ô, vạch thước, dải nối cây gia đình là mảnh giấy mảnh tô kín.
//
// Luật riêng SK-109 (`_topic.md › An toàn, Quy ước hình`): không người, không tay; không cảnh săn, không con vật bị
// thương; vết sẹo là một vệt lông nhạt đã lành (không đỏ, không máu); cây gia đình chỉ cho ngựa; không chữ, không số.
//
// Mẫu dùng chung (theo `_topic.md › Quy ước hình`):
//   catSit / catLie   mèo ngồi nhìn nghiêng / mèo nằm; coat: chin | socks | mum | patches | tail | tabby | ginger | grey;
//                     mảng trắng, đen cắt trong khuôn thân (clipPath), nên năm mèo con của `kittenLitter` chỉ khác
//                     lượng lông trắng. kit: true = mèo con (đầu to hơn tương đối).
//   horseHead         đầu ngựa nhìn chính diện trong ô tròn (cây gia đình `horseTree`), stripe: vệt trắng dọc mặt
//   horseLie          ngựa nằm nghỉ (mare / foal), scar: vệt nhạt trên vai
//   scarOn(x,y,..)    vệt lông nhạt đã lành (dải giấy kem mảnh, viền mờ)
//   beanRow / squared hàng hạt đậu trên giấy kẻ ô (`beanPaper`)
//   flamingo          hồng hạc: tone grey | blush | pink; pose stand | oneleg | feed | chick | front
//   twoPots / pot / plantPot   hai chậu nắng – râm (`twoPots`)
//   sunflower / daisy hướng dương, cúc nhỏ
//   dog               chó: pose sit | stand | walk | eat; ears flop | up; curly; young; spots; trim
//   foxHead           đầu cáo cùng góc, cùng cỡ đầu, chỉ khác cỡ tai và lông (`foxFour`)
//   cattle            bò: coat red-white | black | black-baldy; young
//   bird V, penguinRow, snail, rabbitNest, puppyPile …
//   máy xuất: run(jobs, label)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, taperRibbon, sampleCurve, V, uid, doc, card,
  roundWin, halves, mk, eye, meadow, savanna, bush, nest, duck, duckling, tadpole, frog, lilyPad, rabbit, fox, songbird,
  SQ, Q43, R45, R32, R52,
} from "../vong-doi-va-sinh-san/kit14.mjs";
import { beanShape } from "../vong-doi-va-sinh-san/kit58.mjs";
import { horse } from "../lich-su-trai-dat-va-su-song/kit57.mjs";

export {
  C, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, taperRibbon, sampleCurve, V, uid, doc, card,
  roundWin, halves, mk, eye, meadow, savanna, bush, nest, duck, duckling, tadpole, frog, lilyPad, rabbit, fox, songbird,
  SQ, Q43, R45, R32, R52, beanShape, horse,
};

const c3 = (face, deep, light) => ({ face, deep, light });
// ---------------------------------------------------------------------------
// Bảng màu (token style E pha màu tự nhiên dịu)
export { c3 };
export const H = {
  cream: V.cream,
  sky: V.sky, skyWarm: V.skyWarm,
  // mèo: đen than tre ấm, trắng giấy sáng hơi kem
  catBlack: c3("#2B2724", "#1C1917", "#45403B"),
  catWhite: c3("#F7F1E4", "#DCD3C0", "#FFFFFF"),
  catEye: "#C9B44A",
  nosePink: "#D9998A",
  ginger: c3("#D99A5C", "#B47842", "#EEC898"),
  tabby: c3("#9C8E7C", "#7A6D5C", "#BDB09C"), tabbyDark: "#4E453B",
  grey: c3("#8E8D8B", "#6E6D6B", "#B2B1AE"),
  // ngựa
  bay: c3("#8A5634", "#6A3F24", "#A8714A"), bayMane: "#3A2A20",
  chestnut: c3("#A96A3E", "#87512C", "#C58A5C"),
  lightBay: c3("#B98A5E", "#987048", "#D2A880"),
  darkBay: c3("#5E3A26", "#44291A", "#7A4F36"),
  greyHorse: c3("#A9A49C", "#8A857E", "#C9C5BE"),
  blackHorse: c3("#3A3532", "#272321", "#55504B"),
  hoof: "#3A302A",
  stripe: "#F5EFE2",
  scar: "#E9D9BC",
  // bò
  hereford: c3("#9C4A2E", "#7A3620", "#B8664A"),
  angus: c3("#2E2A27", "#1E1B19", "#48433E"),
  // hồng hạc
  flPink: c3("#EE8C7A", "#D06A5A", "#F6B2A2"),
  flBlush: c3("#EDDCD4", "#D2BDB2", "#F7E6DE"), flBlushPink: "#EDB2A4",
  flGrey: c3("#B8B4AE", "#97938D", "#D4D0CA"),
  flLeg: "#D9887A", flLegGrey: "#5E5A55", beakDark: "#2A2624", beakPale: "#E9D6C6",
  shrimp: c3("#EE9A6E", "#CF7A50", "#F5B890"),
  algae: c3("#6E9A4E", "#527A3A", "#8CB66A"),
  lake: c3("#B7D2D2", "#94B6B7", "#D3E4E2"),
  salt: "#F6F2E8", mud: c3("#A68866", "#86694A", "#BFA27E"),
  // cây
  leafSun: c3("#4E7F37", "#3A622A", "#6E9E52"),
  leafShade: c3("#A3B866", "#86994D", "#C2D18A"),
  stemSun: "#4A7432", stemShade: "#9AA85E",
  terracotta: c3("#C27A52", "#9C5A38", "#D8996F"),
  soil: c3("#7A5A3E", "#5E432C", "#946E4E"),
  soilDry: c3("#C4A47A", "#A2845C", "#D8BE98"),
  soilWet: c3("#5E4430", "#463222", "#765840"),
  sunPatch: "#F7E3A0", shade: "#B9C6C6", shadeDeep: "#9AAAAB",
  sunPetal: c3("#E9B733", "#C9931E", "#F4D06A"), sunDisk: c3("#6E4A2A", "#523620", "#8A603A"),
  daisy: c3("#FBF6EA", "#E2D9C6", "#FFFFFF"), daisyEye: "#E2A52A",
  // gỗ, giấy
  wood: c3("#D9B98A", "#B8976A", "#E8D0A8"),
  paper: "#FBF6EA", paperShade: "#E6DCC5", grid: "#B9CBD8",
  graphite: "#59544F",
  bean: c3("#A8573E", "#7E3A28", "#C47A5E"),
  cloth: c3("#C9B28A", "#A8916A", "#DCC8A4"),
  // chó
  dogCream: c3("#E8D2A6", "#C9AF80", "#F4E4C2"),
  dogTan: c3("#C99A62", "#A57A46", "#E2BC88"),
  dogBrown: c3("#8A6040", "#6A452C", "#A87C58"),
  dogWhite: c3("#F4EEE2", "#D8CFBE", "#FFFFFF"),
  dogBlack: c3("#33302D", "#22201E", "#4C4844"),
  // khác
  water: c3("#9CC3CC", "#6E9EAA", "#C4DCDF"),
  bowl: c3("#7A8E96", "#5E7078", "#9AAEB4"),
  kibble: c3("#9A6A3E", "#7A4E2A", "#B8875A"),
  bed: c3("#B5533D", "#8C3B28", "#CC7A62"), bedIn: "#EFE3C8",
  tiger: c3("#D9853E", "#B4682A", "#EBA868"), tigerStripe: "#2A2420",
  fur: { arctic: c3("#F4F1EA", "#D9D3C6", "#FFFFFF"), red: c3("#C8682E", "#A2501E", "#E08A52"), kit: c3("#C8AE86", "#A88E66", "#DCC6A2"), fennec: c3("#E3C79A", "#C4A676", "#F0DCB8") },
};

// ---------------------------------------------------------------------------
// Tiện ích
/** Dải giấy thuôn theo điểm cục bộ của L = mk(...). */
export const ribL = (L, pts, w0, w1, per = 12) => taperRibbon(pts.map(([a, b]) => L.pt(a, b)), w0 * L.s, w1 * L.s, per);
export const blobL = (L, pts) => blob(pts.map(([a, b]) => L.pt(a, b)));
export const polyL = (L, pts) => poly(pts.map(([a, b]) => L.pt(a, b)));
export const ellL = (L, cx, cy, rx, ry, fill, extra = "") => ell(L.X(cx), L.Y(cy), rx * L.s, ry * L.s, fill, extra);
/** Elip giấy hai lớp. */
export const ell2 = (cx, cy, rx, ry, c, f = "paperFlat") => g(ell(cx + 2, cy + 3, rx, ry, c.deep), f) + g(ell(cx, cy, rx * 0.95, ry * 0.93, c.face), "paperCut");
/** Gói các path vào một clipPath, trả về { id, defs }. */
export function clipOf(paths) {
  const id = uid("cl");
  return { id, defs: `<defs><clipPath id="${id}">${paths.map((d) => `<path d="${d}"/>`).join("")}</clipPath></defs>` };
}
/** Nhóm biến đổi (dịch, co giãn, quay). */
export const tf = (x, y, inner, { s = 1, rot = 0, sx = null } = {}) => `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(sx ?? s)} ${r2(s)})">${inner}</g>`;
/** Mắt có tròng màu (mèo đen): tròng + con ngươi dọc + chấm sáng. */
export function catEye(x, y, r, { iris = H.catEye, dir = 1, closed = false } = {}) {
  if (closed) return eye(x, y, r, { closed: true, dir });
  return g(circ(x, y, r, iris) + ell(x + dir * r * 0.12, y, r * 0.34, r * 0.8, T.than_tre) + circ(x + dir * r * 0.32, y - r * 0.38, r * 0.22, T.giay), "paperCut");
}
/** Vệt lông nhạt đã lành (sẹo): dải giấy kem mảnh, hai đầu thuôn, hơi cong. Không đỏ, không máu. */
export function scarOn(x, y, len, { rot = -60, col = H.scar, w = 9 } = {}) {
  const a = (rot * Math.PI) / 180, dx = Math.cos(a) * len / 2, dy = Math.sin(a) * len / 2;
  const nx = -Math.sin(a) * len * 0.08, ny = Math.cos(a) * len * 0.08;
  return g(P(taperRibbon([[x - dx, y - dy], [x + nx, y + ny], [x + dx, y + dy]], w * 0.35, w * 0.35, 8), col) + P(taperRibbon([[x - dx * 0.7, y - dy * 0.7], [x + nx * 0.8, y + ny * 0.8], [x + dx * 0.7, y + dy * 0.7]], w, w * 0.6, 8), col), "paperCut", ' opacity="0.95"');
}

// ---------------------------------------------------------------------------
// MÈO (catSit, catLie). Hệ cục bộ: (x, gy) giữa gốc, s cỡ, dir = 1 quay phải. Mèo lớn s = 1 cao ~300.
// Mảng lông (white / black) cắt trong khuôn thân bằng clipPath: mỗi bộ coat liệt kê các mảng đè lên màu nền.
const CAT_COATS = {
  // base: màu nền thân; over: [màu phủ, [tên mảng]]
  chin: { base: "black", over: ["white", ["chin"]] },
  socks: { base: "black", over: ["white", ["chin", "bib", "paws"]] },
  mum: { base: "black", over: ["white", ["muzzle", "blaze", "bib", "belly", "socksLong", "chin"]] },
  patches: { base: "white", over: ["black", ["patchBack", "patchHaunch", "patchHead", "earL"]] },
  tail: { base: "white", over: ["black", ["tail", "cap"]] },
  same: { base: "black", over: ["white", ["chin", "bib", "paws", "blazeSmall"]] },
  tabby: { base: "tabby", over: null, stripes: true },
  ginger: { base: "ginger", over: null, stripes: true },
  grey: { base: "grey", over: null },
  blackTabbyTail: { base: "black", over: ["white", ["bib", "paws", "muzzle"]], ringTail: true },
};
const catCol = (k) => (k === "black" ? H.catBlack : k === "white" ? H.catWhite : k === "tabby" ? H.tabby : k === "ginger" ? H.ginger : k === "tigerBase" ? H.tiger : H.grey);

/** Mèo ngồi nhìn nghiêng. coat: khoá CAT_COATS hoặc { base, over }. kit: mèo con. */
export function catSit(x, gy, s = 1, { dir = 1, coat = "mum", kit = false, closed = false, lookFront = false } = {}) {
  const spec = typeof coat === "string" ? CAT_COATS[coat] : coat;
  const base = catCol(spec.base), L = mk(x, gy, s, dir);
  const bs = kit ? 0.8 : 1; // co thân mèo con
  const B = (px, py) => [px * bs, py * bs];
  const hcx = 40 * bs + (kit ? 4 : 0), hcy = -228 * bs + (kit ? 6 : 0), hr = kit ? 54 : 48; // tâm, bán kính đầu
  const Hd = (px, py) => [hcx + px * hr / 48, hcy + py * hr / 48];
  const bp = (pts) => blobL(L, pts.map(([a, b]) => B(a, b)));
  const hp = (pts) => blobL(L, pts.map(([a, b]) => Hd(a, b)));
  // khuôn từng phần
  const tailPts = [B(-90, -36), B(-136, -70), B(-154, -132), B(-134, -186), B(-112, -196)];
  const tail = ribL(L, tailPts, 24 * bs, 15 * bs, 10);
  const haunch = bp([[-100, -6], [-106, -70], [-76, -124], [-24, -132], [12, -92], [10, -8]]);
  const body = bp([[-44, -60], [-46, -150], [-12, -204], [36, -206], [60, -156], [56, -64], [24, -8], [-24, -8]]);
  const legN = ribL(L, [B(28, -140), B(30, -70), B(32, -14)], 26 * bs, 22 * bs, 6);
  const legF = ribL(L, [B(50, -140), B(52, -70), B(54, -12)], 24 * bs, 20 * bs, 6);
  const pawN = ellL(L, ...B(36, -10), 18 * bs, 11 * bs, "x").match(/cx="([^"]+)" cy="([^"]+)" rx="([^"]+)" ry="([^"]+)"/);
  const pawPath = (cx, cy, rx, ry) => `M${r2(cx - rx)} ${r2(cy)} A${r2(rx)} ${r2(ry)} 0 1 0 ${r2(cx + rx)} ${r2(cy)} A${r2(rx)} ${r2(ry)} 0 1 0 ${r2(cx - rx)} ${r2(cy)} Z`;
  const pawNear = pawPath(+pawN[1], +pawN[2], +pawN[3], +pawN[4]);
  const [fpx, fpy] = L.pt(...B(58, -9));
  const pawFar = pawPath(fpx, fpy, 16 * bs * s, 10 * bs * s);
  const [hfx, hfy] = L.pt(...B(-40, -8));
  const hindFoot = pawPath(hfx, hfy, 30 * bs * s, 11 * bs * s);
  const head = hp([[-46, 4], [-40, -34], [-6, -50], [30, -42], [50, -10], [56, 18], [36, 40], [0, 46], [-34, 34]]);
  const earB = polyL(L, [Hd(-36, -26), Hd(-30, -78), Hd(-4, -44)]);
  const earF = polyL(L, [Hd(4, -46), Hd(26, -80), Hd(40, -32)]);
  const earFin = polyL(L, [Hd(12, -46), Hd(25, -70), Hd(33, -38)]);
  const near = [haunch, body, tail, legN, pawNear, hindFoot, head, earF];
  const far = [legF, pawFar, earB];
  // mảng lông (toạ độ thân B / đầu Hd)
  const M = {
    chin: hp([[14, 28], [36, 24], [44, 36], [26, 44], [10, 40]]),
    muzzle: hp([[10, 6], [40, 0], [58, 16], [50, 40], [20, 46], [4, 30]]),
    blaze: polyL(L, [Hd(14, -50), Hd(26, -50), Hd(40, 8), Hd(6, 12)]),
    blazeSmall: polyL(L, [Hd(20, -40), Hd(26, -40), Hd(34, 8), Hd(14, 10)]),
    cap: hp([[-30, -40], [-6, -56], [26, -50], [30, -28], [0, -22], [-26, -22]]),
    bib: bp([[22, -196], [60, -178], [64, -120], [48, -70], [26, -84], [18, -150]]),
    belly: bp([[-40, -40], [-10, -70], [40, -64], [52, -14], [-30, -2]]),
    paws: [pawPath(+pawN[1], +pawN[2] - 4 * s, +pawN[3] + 2, +pawN[4] + 6), pawPath(fpx, fpy - 4 * s, 18 * bs * s, 14 * bs * s), pawPath(hfx + 16 * s * dir, hfy, 18 * bs * s, 12 * bs * s)].join(" "),
    socksLong: [bp([[12, -70], [70, -70], [72, 2], [12, 2]]), pawPath(hfx + 6 * s * dir, hfy, 26 * bs * s, 12 * bs * s)].join(" "),
    hindLow: bp([[-104, -36], [-60, -50], [-20, -46], [6, -20], [-20, 0], [-100, 0]]),
    patchBack: bp([[-36, -170], [0, -192], [20, -160], [-6, -130], [-34, -136]]),
    patchHaunch: bp([[-96, -96], [-64, -126], [-30, -112], [-40, -76], [-82, -70]]),
    patchHead: hp([[-40, -10], [-24, -44], [6, -46], [8, -16], [-20, 6]]),
    earL: earB,
    tail,
  };
  const ov = spec.over;
  // màu lớp
  const deepOf = (c) => c.deep;
  let o = "";
  // lớp xa (chân xa, tai xa): màu sẫm
  const farCol = spec.base === "white" ? H.catWhite.deep : base.deep;
  o += g(P(legF, farCol) + P(pawFar, farCol) + P(earB, farCol), "paperFlat");
  if (ov) {
    // mảng phủ trên lớp xa
    const oc = ov[0] === "white" ? H.catWhite : H.catBlack;
    const cl = clipOf(far);
    o += cl.defs + `<g clip-path="url(#${cl.id})">${g(ov[1].map((k) => P(M[k], spec.base === "white" ? oc.deep : mix(oc.face, oc.deep, 0.6))).join(""), "paperCut")}</g>`;
  }
  // đuôi dựng cong sau lưng (vẽ trước thân); coat có mảng "tail" thì đuôi mang màu phủ
  const tailCol = ov && ov[1].includes("tail") ? (ov[0] === "white" ? H.catWhite.face : H.catBlack.face) : base.face;
  o += g(P(tail, tailCol), "paperFlat");
  // thân gần: thân, đùi sáng hơn chân một chút để chân trước tách lớp
  const bodyTone = mix(base.face, base.light, spec.base === "white" ? 0 : 0.22);
  o += g(P(haunch, bodyTone) + P(body, bodyTone), "paperE");
  if (spec.stripes) {
    let st = "";
    const sc = spec.stripeCol ?? base.deep;
    const list = spec.stripeCol ? [[-96, -60], [-84, -96], [-64, -118], [-40, -128], [-30, -160], [-14, -186], [8, -198], [30, -150], [36, -110]] : [[-80, -110], [-60, -124], [-40, -128], [-20, -180], [0, -196]];
    for (const [a, b] of list) st += P(ribL(L, [B(a, b), B(a + 10, b + 30), B(a + 6, b + 50)], 14 * bs, 4 * bs, 5), sc);
    o += g(st, "paperCut");
  }
  if (spec.stripes || spec.ringTail) {
    let rings = "";
    const ts = sampleCurve(tailPts.map(([a, b]) => L.pt(a, b)), { per: 10 });
    for (let i = 6; i < ts.length - 2; i += 6) rings += circ(ts[i][0], ts[i][1], 10 * bs * s, spec.ringTail ? H.catWhite.face : base.deep);
    const cl = clipOf([tail]);
    o += cl.defs + `<g clip-path="url(#${cl.id})">${g(rings, "paperCut")}</g>`;
  }
  o += g(P(hindFoot, bodyTone), "paperFlat");
  o += g(P(legN, base.face) + P(pawNear, base.face), "paperFlat");
  o += g(P(head, base.face) + P(earF, base.face), "paperE");
  if (spec.stripeCol) {
    let hs = "";
    for (const [a, b, l] of [[-6, -48, 22], [8, -50, 20], [-20, -40, 18], [-38, -6, 18], [-36, 14, 16]]) hs += P(ribL(L, [Hd(a, b), Hd(a + 2, b + l)], 9, 3, 4), spec.stripeCol);
    let ts = "";
    const tsm = sampleCurve(tailPts.map(([a, b]) => L.pt(a, b)), { per: 10 });
    for (let i = 5; i < tsm.length - 1; i += 6) ts += circ(tsm[i][0], tsm[i][1], 9 * bs * s, spec.stripeCol);
    const clh = clipOf([head, tail]);
    o += clh.defs + `<g clip-path="url(#${clh.id})">${g(hs + ts, "paperCut")}</g>`;
  }
  if (ov) {
    const oc = ov[0] === "white" ? H.catWhite : H.catBlack;
    const cl = clipOf(near.filter((d) => d !== tail));
    o += cl.defs + `<g clip-path="url(#${cl.id})">${g(ov[1].filter((k) => k !== "tail").map((k) => P(M[k], oc.face)).join(""), "paperCut")}</g>`;
  }
  // chi tiết: tai trong, mắt, mũi, nếp chân
  o += g(P(earFin, spec.base === "white" && !(ov && ov[1].includes("earL")) ? "#E9B9AC" : mix(base.face, H.nosePink, 0.55)), "paperCut");
  const [ex, ey] = L.pt(...Hd(24, -10));
  o += catEye(ex, ey, 9 * s * (hr / 48), { dir, closed });
  const [nx, ny] = L.pt(...Hd(52, 10));
  o += g(P(poly([[nx, ny], [nx - dir * 9 * s, ny - 4 * s], [nx - dir * 6 * s, ny + 6 * s]]), H.nosePink), "paperCut");
  // đường chân sau (nếp đùi): mảnh sẫm mờ
  o += g(P(ribL(L, [B(-90, -60), B(-60, -110), B(-26, -122)], 6 * bs, 2 * bs, 6), deepOf(spec.base === "white" ? H.catWhite : base)), "paperCut", ' opacity="0.6"');
  return o;
}

const ellPath = (L, cx, cy, rx, ry) => { const [x, y] = L.pt(cx, cy), a = rx * L.s, b = ry * L.s; return `M${r2(x - a)} ${r2(y)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(x + a)} ${r2(y)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(x - a)} ${r2(y)} Z`; };
/** Mèo nằm (đầu ngẩng, chân trước duỗi, đuôi quấn): coat như catSit (dùng các mảng chin, muzzle, blaze, bib, paws). */
export function catLie(x, gy, s = 1, { dir = 1, coat = "mum", closed = false } = {}) {
  const spec = typeof coat === "string" ? CAT_COATS[coat] : coat;
  const base = catCol(spec.base), L = mk(x, gy, s, dir);
  const hcx = 120, hcy = -128, hr = 46;
  const Hd = (px, py) => [hcx + px * hr / 48, hcy + py * hr / 48];
  const hp = (pts) => blobL(L, pts.map(([a, b]) => Hd(a, b)));
  const body = blobL(L, [[-170, -8], [-166, -76], [-110, -122], [0, -128], [90, -110], [126, -60], [110, -6], [-130, 0]]);
  const tail = ribL(L, [[-160, -30], [-204, -22], [-236, -10], [-250, 2]], 24, 14, 10);
  const legN = ribL(L, [[60, -24], [130, -16], [176, -14]], 28, 24, 6);
  const legF = ribL(L, [[70, -40], [140, -36], [186, -34]], 24, 20, 6);
  const head = hp([[-46, 4], [-40, -34], [-6, -50], [30, -42], [50, -10], [56, 18], [36, 40], [0, 46], [-34, 34]]);
  const earB = polyL(L, [Hd(-36, -26), Hd(-30, -78), Hd(-4, -44)]);
  const earF = polyL(L, [Hd(4, -46), Hd(26, -80), Hd(40, -32)]);
  const earFin = polyL(L, [Hd(12, -46), Hd(25, -70), Hd(33, -38)]);
  const M = {
    chin: hp([[14, 28], [36, 24], [44, 36], [26, 44], [10, 40]]),
    muzzle: hp([[10, 6], [40, 0], [58, 16], [50, 40], [20, 46], [4, 30]]),
    blaze: polyL(L, [Hd(14, -50), Hd(26, -50), Hd(40, 8), Hd(6, 12)]),
    blazeSmall: polyL(L, [Hd(20, -40), Hd(26, -40), Hd(34, 8), Hd(14, 10)]),
    cap: hp([[-30, -40], [-6, -56], [26, -50], [30, -28], [0, -22], [-26, -22]]),
    bib: blobL(L, [[70, -100], [118, -96], [126, -50], [96, -20], [66, -50]]),
    belly: blobL(L, [[-120, -10], [-40, -40], [60, -36], [110, -4], [-100, 4]]),
    paws: ellPath(L, 178, -15, 18, 14),
    socksLong: ellPath(L, 168, -15, 30, 16),
    hindLow: blobL(L, [[-170, -40], [-110, -50], [-60, -20], [-100, 4], [-170, 4]]),
    patchBack: blobL(L, [[-60, -126], [0, -132], [10, -96], [-40, -86]]),
    patchHaunch: blobL(L, [[-160, -70], [-120, -110], [-90, -90], [-110, -50]]),
    patchHead: hp([[-40, -10], [-24, -44], [6, -46], [8, -16], [-20, 6]]),
    earL: earB,
    tail,
  };
  const ov = spec.over;
  let o = "";
  const farCol = spec.base === "white" ? H.catWhite.deep : base.deep;
  const pawLN = ellPath(L, 176, -15, 17, 12), pawLF = ellPath(L, 186, -34, 15, 11);
  o += g(P(legF, farCol) + P(pawLF, farCol) + P(earB, farCol), "paperFlat");
  o += g(P(tail, base.face), "paperFlat");
  o += g(P(body, mix(base.face, base.light, spec.base === "white" ? 0 : 0.22)), "paperE");
  o += g(P(legN, base.face) + P(pawLN, base.face), "paperFlat");
  o += g(P(head, base.face) + P(earF, base.face), "paperE");
  if (ov) {
    const oc = ov[0] === "white" ? H.catWhite : H.catBlack;
    const cl = clipOf([body, tail, legN, head, earF, pawLN]);
    o += cl.defs + `<g clip-path="url(#${cl.id})">${g(ov[1].map((k) => P(M[k], oc.face)).join(""), "paperCut")}</g>`;
  }
  o += g(P(earFin, mix(base.face, H.nosePink, 0.55)), "paperCut");
  const [ex, ey] = L.pt(...Hd(24, -10));
  o += catEye(ex, ey, 9 * s, { dir, closed });
  const [nx, ny] = L.pt(...Hd(52, 10));
  o += g(P(poly([[nx, ny], [nx - dir * 9 * s, ny - 4 * s], [nx - dir * 6 * s, ny + 6 * s]]), H.nosePink), "paperCut");
  return o;
}

// ---------------------------------------------------------------------------
// NGỰA
/** Đầu ngựa nhìn chính diện (cây gia đình). (cx, cy) tâm trán; s = 1 cao ~220. stripe: vệt trắng dọc mặt. */
export function horseHead(cx, cy, s = 1, { c = H.bay, mane = null, stripe = false, star = false } = {}) {
  const L = mk(cx, cy, s, 1);
  const mn = mane ?? mix(c.deep, T.than_tre, 0.45);
  let o = "";
  // tai
  o += g(P(polyL(L, [[-40, -60], [-60, -126], [-14, -76]]), c.deep) + P(polyL(L, [[40, -60], [60, -126], [14, -76]]), c.deep), "paperFlat");
  o += g(P(polyL(L, [[-38, -70], [-52, -112], [-22, -80]]), mix(c.deep, "#E9B9AC", 0.35)) + P(polyL(L, [[38, -70], [52, -112], [22, -80]]), mix(c.deep, "#E9B9AC", 0.35)), "paperCut");
  // cổ (sau đầu)
  o += g(P(blobL(L, [[-56, 40], [-66, 120], [66, 120], [56, 40], [0, 20]]), c.deep), "paperFlat");
  // mặt dài
  const face = blobL(L, [[0, -84], [44, -66], [52, -10], [40, 60], [34, 112], [0, 132], [-34, 112], [-40, 60], [-52, -10], [-44, -66]]);
  o += g(P(face, c.face), "paperE");
  // mõm sáng
  o += g(P(blobL(L, [[-30, 84], [30, 84], [34, 116], [0, 136], [-34, 116]]), mix(c.face, c.light, 0.6)), "paperCut");
  if (stripe) o += g(P(blobL(L, [[-8, -60], [8, -60], [14, 20], [12, 96], [0, 112], [-12, 96], [-14, 20]]), H.stripe), "paperCut");
  if (star) o += g(P(blobL(L, [[-12, -50], [12, -50], [10, -26], [-10, -26]]), H.stripe), "paperCut");
  // bờm trán
  o += g(P(blobL(L, [[-24, -84], [6, -100], [28, -82], [12, -60], [-8, -52], [-26, -66]]), mn), "paperFlat");
  // mắt, lỗ mũi
  o += eye(L.X(-38), L.Y(-6), 7 * s) + eye(L.X(38), L.Y(-6), 7 * s);
  o += g(ellL(L, -14, 116, 6, 4, mix(c.deep, T.than_tre, 0.5)) + ellL(L, 14, 116, 6, 4, mix(c.deep, T.than_tre, 0.5)), "paperCut");
  return o;
}
/** Ô tròn giấy sáng chứa đầu ngựa (cây gia đình). */
export function headDisc(cx, cy, r, inner) {
  const id = uid("hd");
  return g(circ(cx + 3, cy + 5, r + 10, T.giay_lom), "paperLift") + `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})">${circ(cx, cy, r + 2, "#EAF0EA")}${g(P(tornBand(cx - r - 10, cx + r + 10, cy + r * 0.45, cy + r + 10, 5, 4), V.grassTop), "paperFlat")}${inner}</g>`;
}
/** Dải giấy nối (cây gia đình): từ điểm a tới b qua khuỷu vuông, dải mảnh tô kín. */
export function link(pts, w = 10, col = T.giay_lom_deep ?? "#C9B993") {
  let s = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    if (x0 === x1) s += rect(x0 - w / 2, Math.min(y0, y1) - w / 2, w, Math.abs(y1 - y0) + w, col);
    else s += rect(Math.min(x0, x1) - w / 2, y0 - w / 2, Math.abs(x1 - x0) + w, w, col);
  }
  return g(s, "paperFlat");
}
/** Ngựa nằm nghỉ (chân gập dưới thân, đầu ngẩng). foal: thân nhỏ, chân dài gập. scar: [x, y, len, rot] cục bộ. */
export function horseLie(x, gy, s = 1, { dir = 1, c = H.bay, foal = false, scar = null, stripe = false } = {}) {
  const L = mk(x, gy, s, dir);
  const mn = mix(c.deep, T.than_tre, 0.45);
  const k = foal ? 0.72 : 1;
  const K = (a, b) => [a * k, b * k];
  let o = "";
  // chân gập (xa)
  o += g(P(ribL(L, [K(60, -20), K(120, -10), K(150, -6)], 24 * k, 18 * k), c.deep) + P(ribL(L, [K(-80, -20), K(-30, -6), K(10, -4)], 26 * k, 20 * k), c.deep), "paperFlat");
  // đuôi
  o += g(P(ribL(L, [K(-170, -70), K(-196, -40), K(-200, -6)], 24 * k, 12 * k), mn), "paperFlat");
  // thân
  const body = blobL(L, [K(-180, -20), K(-178, -100), K(-120, -150), K(0, -156), K(90, -140), K(130, -90), K(110, -10), K(-140, 0)]);
  o += g(P(body, c.face), "paperE");
  o += g(P(blobL(L, [K(-150, -90), K(-80, -140), K(20, -140), K(-20, -100), K(-110, -70)]), c.light, ' opacity="0.5"'), "paperCut");
  // chân gập (gần): cẳng trước gập dưới ngực, cẳng sau nằm ra trước
  o += g(P(ribL(L, [K(70, -30), K(140, -16), K(176, -14)], 26 * k, 20 * k), c.face) + ellL(L, ...K(182, -14), 13 * k, 10 * k, H.hoof), "paperFlat");
  o += g(P(ribL(L, [K(-100, -30), K(-30, -10), K(20, -8)], 30 * k, 22 * k), c.face) + ellL(L, ...K(26, -8), 13 * k, 10 * k, H.hoof), "paperFlat");
  // cổ + đầu ngẩng
  const nk = foal ? [K(90, -120), K(130, -200), K(150, -250)] : [K(80, -120), K(130, -200), K(160, -250)];
  o += g(P(ribL(L, nk, 90 * k, 56 * k), c.face), "paperE");
  o += g(P(ribL(L, nk.map(([a, b], i) => [a - 30 * k + i * 4, b - 4]), 22 * k, 14 * k), mn), "paperCut"); // bờm
  const [hx, hy] = nk[2];
  const head = blobL(L, [[hx - 30 * k, hy - 10 * k], [hx + 10 * k, hy - 34 * k], [hx + 80 * k, hy + 16 * k], [hx + 86 * k, hy + 40 * k], [hx + 60 * k, hy + 46 * k], [hx - 10 * k, hy + 30 * k]]);
  o += g(P(head, c.face), "paperE");
  o += g(P(polyL(L, [[hx - 4 * k, hy - 22 * k], [hx + 2 * k, hy - 60 * k], [hx + 16 * k, hy - 26 * k]]), c.deep), "paperCut");
  if (stripe) o += g(P(blobL(L, [[hx + 14 * k, hy - 22 * k], [hx + 26 * k, hy - 16 * k], [hx + 78 * k, hy + 24 * k], [hx + 70 * k, hy + 32 * k]]), H.stripe), "paperCut");
  o += eye(L.X(hx + 22 * k), L.Y(hy + 2 * k), 6 * s * k, { closed: false, dir });
  if (scar) o += scarOn(L.X(scar[0] * k), L.Y(scar[1] * k), scar[2] * s * k, { rot: dir > 0 ? scar[3] : 180 - scar[3] });
  return o;
}
/** Ngựa đứng (kit57) có thể kèm sẹo: scar = [dx, dy, len, rot] trong hệ cục bộ của horse() (gy = 0, s = 1). */
export function horseStand(x, gy, s = 1, { dir = 1, c = null, foal = false, blaze = false, scar = null, pose = "stand" } = {}) {
  const col = c ? { face: c.face, deep: c.deep, light: c.light, mane: mix(c.deep, T.than_tre, 0.45), hoof: H.hoof, dark: T.than_tre } : null;
  let o = horse(x, gy, s, { dir, foal, blaze, pose, c: col ?? undefined });
  if (scar) o += scarOn(x + dir * scar[0] * s, gy + scar[1] * s, scar[2] * s, { rot: dir > 0 ? scar[3] : 180 - scar[3], w: 8 * Math.max(0.7, s) });
  return o;
}

// ---------------------------------------------------------------------------
// BÒ (bài 1 đoạn hai): coat "hereford" (nâu đỏ mặt trắng), "angus" (đen tuyền), "baldy" (đen mặt trắng); young: bê.
export function cattle(x, gy, s = 1, { dir = 1, coat = "hereford", young = false, graze = false } = {}) {
  const L = mk(x, gy, s, dir);
  const c = coat === "hereford" ? H.hereford : H.angus;
  const white = coat === "hereford" || coat === "baldy";
  const k = young ? 0.78 : 1;
  const K = (a, b) => [a * k, b * k];
  const legTop = young ? -150 : -150, bodyTop = young ? -250 : -290, bodyBot = young ? -150 : -130;
  let o = "";
  const leg = (lx, col, far) => ribL(L, [[lx * k, legTop + (far ? -4 : 0)], [lx * k + 2, (legTop) / 2], [lx * k, -10]], 34 * k, 26 * k, 6) + " " + polyL(L, [[lx * k - 13 * k, -16], [lx * k + 13 * k, -16], [lx * k + 14 * k, 0], [lx * k - 14 * k, 0]]);
  // đuôi
  o += g(P(ribL(L, [K(-196, bodyTop / k + 40), K(-212, bodyTop / k + 110), K(-206, bodyTop / k + 170)], 10 * k, 6 * k), c.deep) + P(blobL(L, [K(-214, bodyTop / k + 160), K(-198, bodyTop / k + 160), K(-200, bodyTop / k + 196), K(-216, bodyTop / k + 192)]), white ? H.catWhite.face : c.deep), "paperFlat");
  o += g(P(leg(-150, c.deep, true), c.deep) + P(leg(130, c.deep, true), c.deep), "paperFlat");
  const body = blobL(L, [[-200 * k, legTop + 10], [-196 * k, bodyTop + 26], [-120 * k, bodyTop], [60 * k, bodyTop + 6], [170 * k, bodyTop + 20], [186 * k, legTop + 10], [120 * k, bodyBot], [-20 * k, bodyBot + 4], [-160 * k, bodyBot + 10]]);
  o += g(P(body, c.face), "paperE");
  if (coat === "hereford") o += g(P(blobL(L, [[-40 * k, bodyBot + 2], [60 * k, bodyBot - 14], [140 * k, bodyBot - 6], [120 * k, bodyBot + 10], [0, bodyBot + 12]]), H.catWhite.face), "paperCut"); // bụng trắng
  o += g(P(leg(-170, c.face, false), c.face) + P(leg(150, c.face, false), c.face), "paperE");
  if (coat === "hereford") o += g(P(polyL(L, [[-170 * k - 14 * k, -50], [-170 * k + 14 * k, -50], [-170 * k + 14 * k, -14], [-170 * k - 14 * k, -14]]), H.catWhite.face) + P(polyL(L, [[150 * k - 14 * k, -50], [150 * k + 14 * k, -50], [150 * k + 14 * k, -14], [150 * k - 14 * k, -14]]), H.catWhite.face), "paperCut");
  // cổ, đầu
  const hx = (graze ? 250 : 238) * k, hy = graze ? -80 : bodyTop - 4;
  o += g(P(ribL(L, [[150 * k, bodyTop + 40], [200 * k, graze ? bodyTop + 120 : bodyTop + 34], [hx - 10, hy + 10]], 84 * k, 60 * k), c.face), "paperE");
  if (coat === "hereford") o += g(P(ribL(L, [[170 * k, bodyTop + 80], [200 * k, graze ? bodyTop + 150 : bodyTop + 70], [hx - 10, hy + 40]], 30 * k, 26 * k), H.catWhite.face), "paperCut"); // yếm trắng
  const r = (young ? 66 : 64);
  const head = blobL(L, [[hx - r * 0.7, hy - r * 0.6], [hx, hy - r * 0.95], [hx + r * 0.7, hy - r * 0.5], [hx + r * 1.15, hy + r * 0.5], [hx + r * 0.9, hy + r * 1.0], [hx + r * 0.1, hy + r * 0.6], [hx - r * 0.7, hy + r * 0.1]]);
  // tai
  o += g(P(blobL(L, [[hx - r * 0.5, hy - r * 0.45], [hx - r * 1.1, hy - r * 0.75], [hx - r * 0.7, hy - r * 0.15]]), c.deep), "paperFlat");
  o += g(P(head, white ? H.catWhite.face : c.face), "paperE");
  if (white) {
    // má, quanh mắt màu thân để mặt trắng đọc rõ là "mặt trắng"
    o += g(P(blobL(L, [[hx - r * 0.7, hy - r * 0.5], [hx - r * 0.2, hy - r * 0.7], [hx - r * 0.1, hy + r * 0.4], [hx - r * 0.66, hy + r * 0.12]]), c.face), "paperCut");
  }
  o += g(P(blobL(L, [[hx + r * 0.62, hy + r * 0.45], [hx + r * 1.2, hy + r * 0.45], [hx + r * 1.12, hy + r * 1.02], [hx + r * 0.7, hy + r * 1.0]]), white ? "#E3B2A2" : "#4A4440"), "paperFlat"); // mũi
  if (!young && coat !== "angus") o += g(P(ribL(L, [[hx / k * k - r * 0.2, hy - r * 0.8], [hx - r * 0.1, hy - r * 1.25], [hx + r * 0.2, hy - r * 1.38]], 11, 4, 6), V.tusk), "paperFlat");
  o += eye(L.X(hx + r * 0.25), L.Y(hy - r * 0.12), r * 0.12 * s, { dir });
  return o;
}

// ---------------------------------------------------------------------------
// CHÓ: pose sit | stand | walk | eat; ears flop | up; curly (lông xoăn: mép thân gợn vòng tròn); trim (tỉa gọn: túm đầu,
// túm đuôi tròn); spots [[dx, dy, r], ...] đốm đen trên thân (toạ độ cục bộ); young: chó con (đầu to, chân ngắn).
export function dog(x, gy, s = 1, { dir = 1, pose = "sit", ears = "flop", curly = false, col = H.dogTan, earCol = null, young = false, spots = null, spotCol = H.dogBlack.face, trim = false } = {}) {
  const L = mk(x, gy, s, dir);
  const k = young ? 0.72 : 1, hk = young ? 0.92 : 1;
  const c = col, ec = earCol ?? c.deep;
  let o = "";
  const fur = (d, fill, f = "paperE") => g(P(d, fill), f);
  const curlEdge = (pts, rr) => {
    // vòng tròn nhỏ dọc theo khuôn (lông xoăn)
    const sp = sampleCurve(pts.map(([a, b]) => L.pt(a, b)), { closed: true, per: 6 });
    let cs = "";
    for (let i = 0; i < sp.length; i += 2) cs += circ(sp[i][0], sp[i][1], rr * s, c.face);
    return cs;
  };
  let bodyPts, legs = [], head, tailPts, hcx, hcy, hr = 52 * hk;
  if (pose === "sit") {
    bodyPts = [[-70, -4], [-84, -70], [-46, -160], [10, -196], [50, -150], [44, -60], [30, -4]].map(([a, b]) => [a * k, b * k]);
    legs = [{ pts: [[22, -120], [26, -60], [28, -6]], w: 26 }, { pts: [[42, -120], [46, -60], [48, -6]], w: 24, far: true }];
    tailPts = [[-66, -20], [-118, -24], [-140, -50]];
    hcx = 36 * k; hcy = -214 * k - (young ? 6 : 0);
  } else {
    const lift = pose === "walk";
    bodyPts = [[-140, -150], [-120, -196], [0, -206], [110, -196], [140, -150], [110, -110], [0, -104], [-120, -110]].map(([a, b]) => [a * k, b * k]);
    const ly = -130 * k;
    legs = [
      { pts: [[-110, ly], [-112 + (lift ? -18 : 0), ly / 2], [-114 + (lift ? -30 : 0), -6]], w: 26, far: true },
      { pts: [[96, ly], [98 + (lift ? 20 : 0), ly / 2], [100 + (lift ? 30 : 0), -6]], w: 24, far: true },
      { pts: [[-92, ly], [-92 + (lift ? 16 : 0), ly / 2], [-90 + (lift ? 26 : 0), -6]], w: 28 },
      { pts: [[116, ly], [116 + (lift ? -14 : 0), ly / 2], [116 + (lift ? -22 : 0), -6]], w: 26 },
    ].map((l) => ({ ...l, pts: l.pts.map(([a, b]) => [a * k, b]) }));
    tailPts = [[-136, -170], [-170, -200], [-184, -238]].map(([a, b]) => [a * k, b * k]);
    if (pose === "eat") { hcx = 170 * k; hcy = -96 * k; } else { hcx = 160 * k; hcy = -236 * k; }
  }
  // đuôi
  const tail = ribL(L, tailPts, 20 * k, 10 * k, 8);
  o += fur(tail, c.deep, "paperFlat");
  if (trim) { const [tx, ty] = L.pt(...tailPts[tailPts.length - 1]); o += g(circ(tx, ty, 20 * s * k, c.face), "paperFlat"); }
  else if (curly) { const [tx, ty] = L.pt(...tailPts[tailPts.length - 1]); o += g(circ(tx, ty, 13 * s * k, c.face), "paperFlat"); }
  // chân xa
  for (const l of legs.filter((l) => l.far)) o += g(P(ribL(L, l.pts, l.w * k, l.w * k * 0.85, 6), c.deep) + ellL(L, l.pts[2][0] + 6, -6, 14 * k, 8 * k, c.deep), "paperFlat");
  // thân
  const body = blobL(L, bodyPts);
  if (curly && !trim) o += g(curlEdge(bodyPts, 15 * k), "paperE");
  o += fur(body, c.face);
  if (spots) {
    const cl = clipOf([body]);
    o += cl.defs + `<g clip-path="url(#${cl.id})">${g(spots.map(([a, b, r]) => blobL(L, Array.from({ length: 7 }, (_, i) => [a * k + Math.cos(i * 0.9) * r * (0.8 + (i % 3) * 0.12), b * k + Math.sin(i * 0.9) * r * 0.85])).replace(/^/, "")).map((d) => P(d, spotCol)).join(""), "paperCut")}</g>`;
  }
  // chân gần
  for (const l of legs.filter((l) => !l.far)) o += g(P(ribL(L, l.pts, l.w * k, l.w * k * 0.85, 6), c.face) + ellL(L, l.pts[2][0] + 6, -6, 15 * k, 9 * k, c.light), "paperFlat");
  // cổ (đứng)
  if (pose !== "sit") o += g(P(ribL(L, [[100 * k, -170 * k], [hcx - 20 * k, (hcy + -170 * k) / 2], [hcx - 10, hcy + 20]], 70 * k, 56 * k), c.face), "paperE");
  // đầu
  const hp = (pts) => blobL(L, pts.map(([a, b]) => [hcx + a * hr / 52, hcy + b * hr / 52]));
  const headD = pose === "eat"
    ? hp([[-44, -30], [0, -50], [40, -24], [60, 30], [44, 58], [0, 46], [-40, 20]])
    : hp([[-48, 0], [-36, -40], [6, -52], [44, -30], [56, 4], [50, 30], [10, 44], [-36, 32]]);
  const muzzle = pose === "eat" ? hp([[20, 24], [60, 30], [62, 64], [30, 70], [12, 50]]) : hp([[24, -6], [84, 0], [88, 30], [60, 40], [20, 32]]);
  if (curly && !trim) o += g(curlEdge([[hcx - 50 * hk, hcy - 10], [hcx - 30 * hk, hcy - 50 * hk], [hcx + 20 * hk, hcy - 52 * hk], [hcx + 40 * hk, hcy - 20], [hcx, hcy + 30]], 14 * hk), "paperE");
  if (trim) o += g(circ(L.X(hcx - 6), L.Y(hcy - 34 * hk), 34 * s * hk, c.face), "paperE"); // túm đầu
  o += fur(headD, c.face) + g(P(muzzle, c.light), "paperE");
  // mũi
  const [nx, ny] = pose === "eat" ? L.pt(hcx + 50 * hk, hcy + 64 * hk) : L.pt(hcx + 84 * hk, hcy + 4 * hk);
  o += g(ell(nx, ny, 11 * s * hk, 8 * s * hk, T.than_tre), "paperCut");
  // mắt
  const [ex, ey] = pose === "eat" ? L.pt(hcx + 18 * hk, hcy + 2 * hk) : L.pt(hcx + 16 * hk, hcy - 16 * hk);
  o += eye(ex, ey, 7 * s * hk, { dir, closed: pose === "eat" });
  // tai
  if (ears === "up") o += g(P(polyL(L, [[hcx - 30 * hk, hcy - 30 * hk], [hcx - 22 * hk, hcy - 96 * hk], [hcx + 6 * hk, hcy - 44 * hk]]), ec), "paperFlat");
  else o += g(P(hp([[-28, -40], [-4, -46], [-6, 0], [-14, 40], [-34, 44], [-44, 4]]), ec), "paperFlat");
  if (curly && ears === "flop" && !trim) { const [ax, ay] = L.pt(hcx - 24 * hk, hcy + 30 * hk); o += g(circ(ax, ay, 12 * s * hk, ec) + circ(ax - 6 * s, ay + 14 * s, 11 * s * hk, ec), "paperFlat"); }
  return o;
}

// ---------------------------------------------------------------------------
// HỒNG HẠC. tone: grey | blush | pink; pose: stand | oneleg | feed | chick | front. (x, gy) chạm đất (gy = mặt nước
// hay mặt bùn). s = 1 cao ~520 (đứng), chim non cao ~200.
export function flamingo(x, gy, s = 1, { dir = 1, tone = "pink", pose = "stand", young = false } = {}) {
  const L = mk(x, gy, s, dir);
  const c = tone === "grey" ? H.flGrey : tone === "blush" ? H.flBlush : H.flPink;
  const legC = tone === "grey" ? H.flLegGrey : H.flLeg;
  let o = "";
  if (pose === "chick") {
    // chim non lông tơ: thân tròn, cổ ngắn, mỏ thẳng ngắn, chân to xám
    o += g(P(ribL(L, [[-14, -70], [-16, -34], [-14, -2]], 13, 11), legC) + P(ribL(L, [[16, -70], [18, -34], [20, -2]], 13, 11), legC) + ellL(L, -10, -2, 16, 6, legC) + ellL(L, 24, -2, 16, 6, legC), "paperFlat");
    const bd = blobL(L, [[-78, -96], [-56, -150], [0, -164], [52, -140], [64, -96], [30, -64], [-40, -62]]);
    let fl = "";
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; fl += circ(L.X(-6 + Math.cos(a) * 64), L.Y(-112 + Math.sin(a) * 44), 16 * s, c.face); }
    o += g(fl, "paperE") + g(P(bd, c.face), "paperCut");
    o += g(P(ribL(L, [[30, -130], [44, -170], [40, -196]], 38, 34), c.face), "paperFlat");
    o += g(circ(L.X(46), L.Y(-206), 30 * s, c.face) + circ(L.X(36), L.Y(-214), 22 * s, c.light), "paperE");
    o += g(P(polyL(L, [[66, -212], [104, -202], [70, -194]]), "#3A3632"), "paperFlat");
    o += eye(L.X(54), L.Y(-214), 5 * s, { dir });
    return o;
  }
  const one = pose === "oneleg";
  const legX = [-10, 14];
  // chân: đùi trên thân, khuỷu ngược ra sau ở giữa
  const kneeY = -150;
  const legD = (lx, folded) => folded
    ? ribL(L, [[lx, -250], [lx - 6, kneeY - 30], [lx + 44, kneeY - 60]], 9, 8)
    : ribL(L, [[lx, -250], [lx - 4, kneeY], [lx + 2, -6]], 9, 8);
  o += g(P(legD(legX[1], false), mix(legC, T.than_tre, 0.15)) + ellL(L, legX[1] + 8, -4, 18, 5, mix(legC, T.than_tre, 0.15)), "paperFlat");
  o += g(P(legD(legX[0], one), legC) + (one ? "" : ellL(L, legX[0] + 8, -2, 20, 6, legC)), "paperFlat");
  // thân
  const body = blobL(L, [[-110, -300], [-60, -340], [30, -344], [80, -310], [60, -270], [-10, -248], [-100, -262], [-150, -300]]);
  o += g(P(body, c.face), "paperE");
  // cánh
  o += g(P(blobL(L, [[-120, -300], [-60, -332], [30, -330], [10, -290], [-60, -272], [-140, -290]]), c.deep), "paperCut");
  if (tone === "pink") o += g(P(blobL(L, [[-150, -296], [-120, -306], [-112, -282], [-140, -278]]), T.than_tre), "paperCut"); // mép cánh đen
  if (tone === "blush") o += g(P(blobL(L, [[-70, -326], [10, -330], [0, -300], [-60, -294]]), H.flBlushPink, ' opacity="0.8"'), "paperCut");
  // cổ chữ S + đầu
  let neck, hx, hy, headRot = 0;
  if (pose === "feed") { neck = [[60, -310], [110, -330], [140, -280], [150, -160], [160, -40]]; hx = 166; hy = -22; }
  else if (pose === "front") { neck = [[54, -320], [90, -380], [40, -440], [36, -500]]; hx = 50; hy = -512; }
  else { neck = [[60, -316], [96, -360], [60, -420], [70, -486]]; hx = 92; hy = -500; }
  o += g(P(ribL(L, neck, 26, 18, 10), c.face), "paperE");
  if (tone === "blush") o += g(P(ribL(L, neck.slice(1), 14, 10, 10), H.flBlushPink, ' opacity="0.7"'), "paperCut");
  o += g(circ(L.X(hx), L.Y(hy), 22 * s, c.face), "paperE");
  // mỏ gập xuống, chóp đen
  const beak = pose === "feed"
    ? [polyL(L, [[hx - 8, hy + 10], [hx + 10, hy + 6], [hx + 4, hy + 50], [hx - 12, hy + 40]]), polyL(L, [[hx - 12, hy + 40], [hx + 4, hy + 50], [hx - 16, hy + 62]])]
    : [polyL(L, [[hx + 10, hy - 14], [hx + 40, hy - 4], [hx + 54, hy + 26], [hx + 36, hy + 18], [hx + 14, hy + 10]]), polyL(L, [[hx + 54, hy + 26], [hx + 36, hy + 18], [hx + 40, hy + 40]])];
  o += g(P(beak[0], H.beakPale) + P(beak[1], H.beakDark), "paperFlat");
  o += eye(L.X(hx + 6), L.Y(hy - 4), 4.5 * s, { dir });
  return o;
}
/** Hồ nông (nền chuỗi hồng hạc): trời nhạt, nước nông xanh nhạt, ụ bùn tuỳ chọn. */
export function lakeBg(W, H2, { wy = H2 * 0.62, mound = null, sky = "#E3ECE8", seed = 4, salt = false } = {}) {
  let s = rect(-5, -5, W + 10, H2 + 10, sky);
  if (salt) s += g(P(tornBand(-20, W + 20, wy - 26, H2 + 20, 6, seed + 2), H.salt), "paperFlat");
  s += g(P(tornBand(-20, W + 20, wy, H2 + 20, 5, seed), H.lake.deep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, wy + 10, H2 + 20, 5, seed + 1), H.lake.face), "paperFlat");
  const rand = rng(seed + 7);
  let rip = "";
  for (let i = 0; i < 9; i++) { const xx = rand() * W, yy = wy + 40 + rand() * (H2 - wy - 60), w = 40 + rand() * 60; rip += P(taperRibbon([[xx - w, yy], [xx, yy - 3], [xx + w, yy]], 3, 3, 6), H.lake.light); }
  s += g(rip, "paperCut", ' opacity="0.8"');
  if (mound) { const [mx, mw, mh] = mound; s += g(P(`M${r2(mx - mw / 2)} ${r2(wy + 30)} L${r2(mx - mw * 0.22)} ${r2(wy + 30 - mh)} L${r2(mx + mw * 0.22)} ${r2(wy + 30 - mh)} L${r2(mx + mw / 2)} ${r2(wy + 30)} Z`, H.mud.deep), "paperE") + g(ell(mx, wy + 30 - mh, mw * 0.22, mh * 0.08, H.mud.light), "paperCut"); }
  return s;
}
/** Tôm tí hon hồng cam (nhìn nghiêng, cong). */
export function shrimp(x, y, r, { rot = 0 } = {}) {
  const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI * (0.15 + i * 0.16); return [x + Math.cos(a + rot) * r, y + Math.sin(a + rot) * r * 0.8]; });
  return g(P(taperRibbon(pts, r * 0.5, r * 0.18, 6), H.shrimp.face) + circ(pts[0][0], pts[0][1], r * 0.06 + 1.5, T.than_tre), "paperFlat");
}
export function algae(x, y, L2, { rot = 0, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < 3; i++) { const a = rot + (i - 1) * 0.5; s += P(taperRibbon([[x, y], [x + Math.cos(a) * L2 * 0.5 + (rand() - 0.5) * 20, y - Math.sin(a + 1.2) * L2 * 0.4], [x + Math.cos(a) * L2, y - Math.sin(a + 1.2) * L2 * 0.7]], 7, 3, 8), i % 2 ? H.algae.face : H.algae.light); }
  return g(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// CÂY TRONG CHẬU, HƯỚNG DƯƠNG, CÚC
/** Chậu trơn (nhìn ngang). (x, base) giữa đáy; w rộng miệng. Trả về chuỗi; top = base - h. */
export function pot(x, base, w, { c = H.terracotta, soil = H.soil, h = null } = {}) {
  const hh = h ?? w * 0.82;
  let s = g(P(poly([[x - w * 0.42, base - hh + w * 0.14], [x + w * 0.42, base - hh + w * 0.14], [x + w * 0.34, base], [x - w * 0.34, base]]), c.face), "paperE");
  s += g(P(poly([[x - w * 0.42, base - hh + w * 0.14], [x - w * 0.3, base - hh + w * 0.14], [x - w * 0.24, base], [x - w * 0.34, base]]), c.light, ' opacity="0.55"'), "paperCut");
  s += g(rect(x - w / 2, base - hh, w, w * 0.16, c.deep), "paperFlat") + g(rect(x - w / 2 + 4, base - hh + 2, w - 8, w * 0.1, c.face), "paperCut");
  if (soil) s += g(ell(x, base - hh + 4, w * 0.44, w * 0.05, soil.face), "paperCut");
  return s;
}
/** Cây lá trong chậu: kind "bushy" (thấp, rậm, xanh đậm, nắng) | "leggy" (cao, mảnh, lá nhỏ nhạt, râm) | "sprout". */
export function plantIn(x, top, h, { kind = "bushy", seed = 5 } = {}) {
  const rand = rng(seed);
  const sun = kind === "bushy";
  const lc = sun ? H.leafSun : H.leafShade, stc = sun ? H.stemSun : H.stemShade;
  let s = "";
  const leaf = (lx, ly, Lh, w, deg, col) => { const a = (deg * Math.PI) / 180, ex = lx + Math.cos(a) * Lh, ey = ly + Math.sin(a) * Lh, nx = -Math.sin(a) * w, ny = Math.cos(a) * w; return P(`M${r2(lx)} ${r2(ly)} Q${r2((lx + ex) / 2 + nx)} ${r2((ly + ey) / 2 + ny)} ${r2(ex)} ${r2(ey)} Q${r2((lx + ex) / 2 - nx)} ${r2((ly + ey) / 2 - ny)} ${r2(lx)} ${r2(ly)} Z`, col); };
  if (kind === "sprout") {
    s += g(P(taperRibbon([[x, top], [x + 2, top - h * 0.6], [x - 2, top - h]], 7, 5, 6), H.stemSun), "paperFlat");
    s += g(leaf(x - 2, top - h, h * 0.4, h * 0.14, -160, H.leafSun.face) + leaf(x - 2, top - h, h * 0.4, h * 0.14, -20, H.leafSun.light), "paperFlat");
    return s;
  }
  const stems = sun ? 5 : 3;
  let back = "", front = "";
  for (let i = 0; i < stems; i++) {
    const sx = x + (i - (stems - 1) / 2) * (sun ? 16 : 10), lean = (i - (stems - 1) / 2) * (sun ? 0.45 : 0.12);
    const sh = h * (sun ? 0.62 + rand() * 0.18 : 0.88 + rand() * 0.12);
    const tx = sx + lean * sh * 0.6, ty = top - sh;
    back += P(taperRibbon([[sx, top], [sx + lean * sh * 0.25, top - sh * 0.5], [tx, ty]], sun ? 9 : 6, sun ? 5 : 3, 8), stc);
    const nl = sun ? 5 : 4;
    for (let j = 0; j < nl; j++) {
      const t = 0.35 + (j / nl) * 0.65, lx = sx + lean * sh * 0.6 * t, ly = top - sh * t;
      const big = sun ? h * (0.3 + rand() * 0.08) : h * (0.12 + rand() * 0.04);
      const deg = (j % 2 ? -30 : -150) + (rand() - 0.5) * 30;
      const lf = leaf(lx, ly, big, big * (sun ? 0.42 : 0.3), deg, j % 2 ? lc.face : lc.deep);
      if (j % 2) front += lf; else back += lf;
    }
    front += leaf(tx, ty, (sun ? h * 0.28 : h * 0.12), (sun ? h * 0.1 : h * 0.035), -90 + lean * 20, lc.light);
  }
  return g(back, "paperFlat") + g(front, "paperE");
}
/** Hướng dương: (x, gy) gốc, h cao, r bán kính bông; dry: lá rủ, bông nhỏ nhạt; face: nhìn chính diện (true) hay hơi nghiêng. */
export function sunflower(x, gy, h, r, { dry = false, face = true, tilt = 0, leaves = null, seed = 4 } = {}) {
  const rand = rng(seed);
  const stc = dry ? "#8E9A52" : H.stemSun;
  const lc = dry ? H.leafShade : H.leafSun;
  const hx = x + tilt, hy = gy - h;
  let s = g(P(taperRibbon([[x, gy], [x + tilt * 0.3, gy - h * 0.5], [hx, hy + r * 0.6]], Math.max(8, h * 0.045), Math.max(5, h * 0.03), 10), stc), "paperFlat");
  const nl = leaves ?? Math.max(2, Math.round(h / 90));
  let lv = "";
  for (let i = 0; i < nl; i++) {
    const t = 0.2 + (i / nl) * 0.65, lx = x + tilt * 0.3 * t, ly = gy - h * t, side = i % 2 ? 1 : -1;
    const Lh = Math.min(140, h * 0.28) * (dry ? 0.75 : 1), w = Lh * 0.55, droop = dry ? 50 : 10;
    const ex = lx + side * Lh, ey = ly + droop;
    lv += P(`M${r2(lx)} ${r2(ly)} C${r2(lx + side * Lh * 0.2)} ${r2(ly - w * 0.8)} ${r2(ex)} ${r2(ey - w * 0.6)} ${r2(ex)} ${r2(ey)} C${r2(ex - side * Lh * 0.2)} ${r2(ey + w * 0.4)} ${r2(lx + side * Lh * 0.2)} ${r2(ly + w * 0.5)} ${r2(lx)} ${r2(ly)} Z`, i % 2 ? lc.face : lc.deep);
  }
  s += g(lv, "paperE");
  // bông
  const pc = dry ? c3("#E2C46A", "#C4A64C", "#EED88E") : H.sunPetal;
  const np = 14;
  let back = "", front = "";
  for (let i = 0; i < np; i++) {
    const a = (i / np) * Math.PI * 2, a2 = a + Math.PI / np;
    const pt = (aa, rr) => [hx + Math.cos(aa) * rr, hy + Math.sin(aa) * rr * (face ? 1 : 0.7)];
    const [x0, y0] = pt(a - 0.18, r * 0.5), [x1, y1] = pt(a, r * 1.05), [x2, y2] = pt(a + 0.18, r * 0.5);
    back += P(`M${r2(x0)} ${r2(y0)} Q${r2(x1)} ${r2(y1)} ${r2(x2)} ${r2(y2)} Z`, pc.deep);
    const [u0, v0] = pt(a2 - 0.16, r * 0.5), [u1, v1] = pt(a2, r * 0.95), [u2, v2] = pt(a2 + 0.16, r * 0.5);
    front += P(`M${r2(u0)} ${r2(v0)} Q${r2(u1)} ${r2(v1)} ${r2(u2)} ${r2(v2)} Z`, pc.face);
  }
  s += g(back, "paperE") + g(front, "paperFlat");
  s += g(ell(hx, hy, r * 0.5, r * 0.5 * (face ? 1 : 0.7), H.sunDisk.face), "paperFlat") + g(ell(hx - r * 0.08, hy - r * 0.08, r * 0.3, r * 0.3 * (face ? 1 : 0.7), H.sunDisk.light, ' opacity="0.6"'), "paperCut");
  return s;
}
/** Cúc nhỏ trắng. */
export function daisy(x, gy, h, { n = 2, seed = 3 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const fx = x + (i - (n - 1) / 2) * h * 0.4, fh = h * (0.8 + rand() * 0.25), fy = gy - fh, r = h * 0.16;
    s += g(P(taperRibbon([[x, gy], [fx, fy + r]], 6, 4, 6), H.stemSun), "paperFlat");
    let pet = "";
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; pet += ell(fx + Math.cos(a) * r * 0.6, fy + Math.sin(a) * r * 0.6, r * 0.45, r * 0.16, H.daisy.face, ` transform="rotate(${r2((a * 180) / Math.PI)} ${r2(fx + Math.cos(a) * r * 0.6)} ${r2(fy + Math.sin(a) * r * 0.6)})"`); }
    s += g(pet, "paperFlat") + g(circ(fx, fy, r * 0.32, H.daisyEye), "paperCut");
  }
  // lá gốc
  s += g(P(`M${r2(x)} ${r2(gy)} Q${r2(x - h * 0.3)} ${r2(gy - h * 0.2)} ${r2(x - h * 0.4)} ${r2(gy - h * 0.05)} Q${r2(x - h * 0.2)} ${r2(gy + 2)} ${r2(x)} ${r2(gy)} Z`, H.leafSun.face) + P(`M${r2(x)} ${r2(gy)} Q${r2(x + h * 0.3)} ${r2(gy - h * 0.22)} ${r2(x + h * 0.42)} ${r2(gy - h * 0.06)} Q${r2(x + h * 0.2)} ${r2(gy + 2)} ${r2(x)} ${r2(gy)} Z`, H.leafSun.deep), "paperFlat");
  return s;
}
/** Đất khô nứt (dải) và đất ẩm. */
export function groundBand(x0, x1, y, yb, { dry = false, seed = 5 } = {}) {
  const c = dry ? H.soilDry : H.soilWet;
  let s = g(P(tornBand(x0, x1, y, yb, 5, seed), c.deep), "paperFlat") + g(P(tornBand(x0, x1, y + 8, yb, 5, seed + 1), c.face), "paperFlat");
  if (dry) {
    const rand = rng(seed + 3);
    let cr = "";
    for (let i = 0; i < Math.round((x1 - x0) / 70); i++) { const cx = x0 + 30 + rand() * (x1 - x0 - 60), cy = y + 26 + rand() * (yb - y - 40); cr += P(taperRibbon([[cx - 26, cy], [cx - 6, cy + 6], [cx + 8, cy - 4], [cx + 28, cy + 3]], 4, 2, 5), c.deep); }
    s += g(cr, "paperCut");
  }
  return s;
}
/** Bóng râm: tấm giấy xám xanh mờ phủ. */
export const shadePatch = (x, y, w, h2, op = 0.55) => g(P(blob([[x, y], [x + w * 0.6, y - 10], [x + w, y + 6], [x + w, y + h2], [x, y + h2]]), H.shadeDeep, ` opacity="${op}"`), "paperCut");
/** Vệt nắng vàng nhạt. */
export const sunPatch = (x, y, w, h2, op = 0.7) => g(P(poly([[x + w * 0.3, y], [x + w * 0.7, y], [x + w, y + h2], [x, y + h2]]), H.sunPatch, ` opacity="${op}"`), "paperCut");
/** Mặt Trời giấy nhỏ có tia. */
export function sunDisc(x, y, r, { rays = 12 } = {}) {
  let ray = "";
  for (let i = 0; i < rays; i++) { const a = (i / rays) * Math.PI * 2; const p = (rr, da) => [x + Math.cos(a + da) * rr, y + Math.sin(a + da) * rr]; ray += P(poly([p(r * 1.18, -0.11), p(r * 1.6, 0), p(r * 1.18, 0.11)]), T.vang_hoe); }
  return g(ray, "paperFlat") + g(circ(x, y, r, T.vang_hoe), "paperE") + g(circ(x - r * 0.1, y - r * 0.1, r * 0.7, "#F0C873"), "paperCut");
}

// ---------------------------------------------------------------------------
// HẠT ĐẬU TRÊN GIẤY KẺ Ô (`beanPaper`), THƯỚC, BÚT CHÌ, TÚI VẢI
export function woodBg(W, H2, { seed = 4 } = {}) {
  let s = rect(-5, -5, W + 10, H2 + 10, H.wood.face);
  const rand = rng(seed);
  let gr = "";
  for (let i = 0; i < 9; i++) { const y = (H2 * (i + 0.5)) / 9 + (rand() - 0.5) * 20; gr += P(taperRibbon([[-10, y], [W * 0.4, y + (rand() - 0.5) * 10], [W + 10, y + (rand() - 0.5) * 10]], 4, 4, 8), H.wood.deep); }
  return s + g(gr, "paperCut", ' opacity="0.35"');
}
/** Tờ giấy kẻ ô (ô vuông cell), xoay rot độ quanh tâm. */
export function squared(x, y, w, h2, { cell = 46, rot = -2 } = {}) {
  let grid = "";
  for (let gx = cell; gx < w; gx += cell) grid += rect(gx - 1.2, 6, 2.4, h2 - 12, H.grid);
  for (let gy = cell; gy < h2; gy += cell) grid += rect(6, gy - 1.2, w - 12, 2.4, H.grid);
  const inner = g(rect(0, 0, w, h2, H.paper), "paperE") + g(grid, null, ' opacity="0.9"');
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)} ${r2(w / 2)} ${r2(h2 / 2)})">${inner}</g>`;
}
/** Hạt đậu đỏ nâu dài len (nằm ngang). */
export const bean = (cx, cy, len, { rot = 0, lit = false, dimmed = false } = {}) => {
  const col = lit ? c3("#C4683E", "#94462A", "#E0906A") : dimmed ? c3(mix(H.bean.face, H.paper, 0.45), mix(H.bean.deep, H.paper, 0.45), mix(H.bean.light, H.paper, 0.45)) : H.bean;
  return beanShape(cx, cy, len / 2, { rot, col });
};
/** Hàng mười hạt đậu: lens = mảng độ dài; (x0, y) tâm hạt đầu; gap khoảng cách. */
export function beanRow(x0, y, lens, { gap = 14, lit = null, rot = 90 } = {}) {
  let s = "", x = x0;
  lens.forEach((len, i) => {
    const w = len * 0.62; // hạt dựng đứng (dọc): bề ngang ~0,62 chiều dài
    s += bean(x + w / 2, y - len / 2, len, { rot, lit: lit ? lit.includes(i) : false, dimmed: lit ? !lit.includes(i) : false });
    x += w + gap;
  });
  return s;
}
export function ruler(x, y, len, wid, { rot = 0, ticks = 28 } = {}) {
  let tk = "";
  for (let i = 1; i < ticks; i++) { const tx = (len * i) / ticks, th = i % 5 === 0 ? wid * 0.42 : wid * 0.24; tk += rect(tx - 1.5, 0, 3, th, "#8C6A42"); }
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${g(rect(0, 0, len, wid, "#E3C68C"), "paperE")}${g(rect(0, wid * 0.7, len, wid * 0.3, "#C9A865"), "paperCut")}${g(tk, "paperCut")}</g>`;
}
export function pencil(x, y, len, wid, { rot = 0 } = {}) {
  const inner = g(rect(0, 0, len * 0.84, wid, T.vang_hoe) + rect(0, wid * 0.62, len * 0.84, wid * 0.38, "#B97F16") + rect(-wid * 0.5, 0, wid * 0.5, wid, "#D9998A") + P(poly([[len * 0.84, 0], [len, wid / 2], [len * 0.84, wid]]), "#E8D0A8") + P(poly([[len * 0.95, wid * 0.36], [len, wid / 2], [len * 0.95, wid * 0.64]]), H.graphite), "paperE");
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${inner}</g>`;
}
/** Nét bút chì ngắn (đánh dấu) trên giấy: dải xám mảnh. */
export const pencilMark = (x, y, w) => g(P(taperRibbon([[x, y], [x + w * 0.5, y - 2], [x + w, y + 1]], 5, 3, 5), H.graphite), "paperCut", ' opacity="0.85"');
/** Túi vải nhỏ mở miệng. */
export function clothBag(x, base, w) {
  const h2 = w * 0.9;
  let s = g(P(blob([[x - w * 0.5, base], [x - w * 0.52, base - h2 * 0.5], [x - w * 0.36, base - h2], [x + w * 0.36, base - h2], [x + w * 0.52, base - h2 * 0.5], [x + w * 0.5, base]]), H.cloth.face), "paperE");
  s += g(ell(x, base - h2, w * 0.36, w * 0.09, H.cloth.deep), "paperFlat") + g(ell(x, base - h2 + 4, w * 0.28, w * 0.05, "#7A6448"), "paperCut");
  s += g(P(taperRibbon([[x - w * 0.42, base - h2 * 0.8], [x, base - h2 * 0.76], [x + w * 0.42, base - h2 * 0.8]], 7, 7, 6), H.cloth.deep), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// MẢNH NHỎ KHÁC
/** Bát trơn (bowl): full = đầy hạt thức ăn. */
export function bowl(x, base, w, { full = false } = {}) {
  let s = "";
  if (full) { const rand = rng(5); let k = ""; for (let i = 0; i < 26; i++) k += circ(x + (rand() - 0.5) * w * 0.8, base - w * 0.32 - rand() * w * 0.14, w * 0.05, i % 3 ? H.kibble.face : H.kibble.light); s += g(k, "paperFlat"); }
  s += g(P(`M${r2(x - w / 2)} ${r2(base - w * 0.32)} L${r2(x + w / 2)} ${r2(base - w * 0.32)} L${r2(x + w * 0.38)} ${r2(base)} L${r2(x - w * 0.38)} ${r2(base)} Z`, H.bowl.face), "paperE");
  s += g(rect(x - w / 2, base - w * 0.36, w, w * 0.07, H.bowl.deep), "paperFlat");
  return s;
}
/** Ổ nệm tròn trống. */
export function dogBed(x, base, w) {
  return g(ell(x, base - w * 0.14, w / 2, w * 0.2, H.bed.deep), "paperE") + g(ell(x, base - w * 0.17, w * 0.47, w * 0.17, H.bed.face), "paperFlat") + g(ell(x, base - w * 0.19, w * 0.34, w * 0.1, H.bedIn), "paperCut");
}
/** Bình tưới (nghiêng tilt độ, rót khi pour). */
export function wateringCan(x, base, w, { pour = false, tilt = 0 } = {}) {
  const c = c3("#5E8C8C", "#3E6A6A", "#82AEAE");
  const inner = g(P(poly([[-w * 0.36, 0], [w * 0.36, 0], [w * 0.3, -w * 0.62], [-w * 0.3, -w * 0.62]]), c.face) + P(taperRibbon([[w * 0.3, -w * 0.2], [w * 0.62, -w * 0.62], [w * 0.74, -w * 0.78]], w * 0.09, w * 0.06, 6), c.deep) + P(`M${r2(-w * 0.26)} ${r2(-w * 0.62)} Q${r2(-w * 0.1)} ${r2(-w * 0.95)} ${r2(w * 0.16)} ${r2(-w * 0.62)} L${r2(w * 0.08)} ${r2(-w * 0.62)} Q${r2(-w * 0.08)} ${r2(-w * 0.82)} ${r2(-w * 0.18)} ${r2(-w * 0.62)} Z`, c.deep) + ell(w * 0.76, -w * 0.8, w * 0.07, w * 0.1, c.light), "paperE");
  let s = `<g transform="translate(${r2(x)} ${r2(base)}) rotate(${r2(tilt)})">${inner}</g>`;
  if (pour) {
    const a = (tilt * Math.PI) / 180, px = x + Math.cos(a) * w * 0.76 - Math.sin(a) * -w * 0.8, py = base + Math.sin(a) * w * 0.76 + Math.cos(a) * -w * 0.8;
    let d = "";
    for (let i = 0; i < 4; i++) d += P(taperRibbon([[px + i * 6 - 6, py + 6], [px + i * 9 + 6, py + w * 0.5], [px + i * 12 + 10, py + w * 0.95]], 4, 3, 6), H.water.light);
    s += g(d, "paperCut", ' opacity="0.9"');
  }
  return s;
}
/** Thỏ mẹ nằm trong ổ cỏ khô lót lông, thỏ con sát bụng. */
export function rabbitNest(x, base, w, { babies = 6 } = {}) {
  const c = c3("#A48C74", "#84705A", "#C9B49A");
  let s = g(ell(x, base - w * 0.08, w * 0.56, w * 0.16, "#C9A86A"), "paperE");
  const rand = rng(7);
  let straw = "";
  for (let i = 0; i < 26; i++) { const sx = x + (rand() - 0.5) * w * 1.0, sy = base - w * 0.06 - rand() * w * 0.16; straw += P(taperRibbon([[sx - 30, sy + 6], [sx, sy - 4], [sx + 30, sy + 4]], 5, 3, 5), i % 2 ? "#B8924E" : "#DCC48A"); }
  s += g(straw, "paperCut");
  // thỏ mẹ nằm
  s += g(P(blob([[x - w * 0.44, base - w * 0.12], [x - w * 0.4, base - w * 0.36], [x - w * 0.1, base - w * 0.44], [x + w * 0.2, base - w * 0.4], [x + w * 0.3, base - w * 0.2], [x + w * 0.2, base - w * 0.1], [x - w * 0.3, base - w * 0.06]]), c.face), "paperE");
  s += g(circ(x + w * 0.3, base - w * 0.34, w * 0.13, c.face), "paperE");
  s += g(P(taperRibbon([[x + w * 0.26, base - w * 0.44], [x + w * 0.16, base - w * 0.62], [x + w * 0.1, base - w * 0.7]], w * 0.07, w * 0.04, 6), c.deep) + P(taperRibbon([[x + w * 0.32, base - w * 0.45], [x + w * 0.3, base - w * 0.64], [x + w * 0.27, base - w * 0.72]], w * 0.07, w * 0.04, 6), c.face), "paperFlat");
  s += eye(x + w * 0.35, base - w * 0.37, w * 0.018);
  s += g(circ(x - w * 0.44, base - w * 0.24, w * 0.06, "#F4EEE2"), "paperFlat");
  // thỏ con: cụm tròn nhỏ sát bụng
  let b = "";
  for (let i = 0; i < babies; i++) { const bx = x - w * 0.3 + i * w * 0.1, by = base - w * 0.1 - (i % 2) * w * 0.04; b += ell(bx, by, w * 0.06, w * 0.04, i % 3 === 0 ? "#C9B49A" : i % 3 === 1 ? "#8E7A64" : "#B3A08A"); }
  s += g(b, "paperFlat");
  return s;
}
/** Bầy chim bay chữ V (bóng nâu xám). */
export function birdV(cx, cy, w, { n = 7 } = {}) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const side = i === 0 ? 0 : i % 2 ? -1 : 1, rank = Math.ceil(i / 2);
    const bx = cx + side * rank * w * 0.13, by = cy + rank * w * 0.08, r = w * 0.05;
    s += P(`M${r2(bx - r * 1.6)} ${r2(by - r * 0.2)} Q${r2(bx - r * 0.7)} ${r2(by - r * 0.9)} ${r2(bx)} ${r2(by)} Q${r2(bx + r * 0.7)} ${r2(by - r * 0.9)} ${r2(bx + r * 1.6)} ${r2(by - r * 0.2)} Q${r2(bx + r * 0.7)} ${r2(by - r * 0.4)} ${r2(bx)} ${r2(by + r * 0.35)} Q${r2(bx - r * 0.7)} ${r2(by - r * 0.4)} ${r2(bx - r * 1.6)} ${r2(by - r * 0.2)} Z`, "#5E5248");
  }
  return g(s, "paperFlat");
}
/** Chim cánh cụt đứng (ngực trắng; bib: biến thể mảng trắng 0..3). */
export function penguin(x, gy, h, { bib = 0 } = {}) {
  const w = h * 0.42;
  let s = g(ell(x, gy - h * 0.48, w * 0.5, h * 0.48, "#2A2826"), "paperE");
  const shapes = [
    [[0, -0.9], [0.32, -0.6], [0.36, -0.1], [0, 0.02], [-0.36, -0.1], [-0.32, -0.6]],
    [[0, -0.86], [0.38, -0.58], [0.4, -0.06], [0, 0.02], [-0.3, -0.12], [-0.24, -0.62]],
    [[0, -0.92], [0.28, -0.66], [0.32, -0.14], [0, 0], [-0.4, -0.08], [-0.36, -0.56]],
    [[0, -0.8], [0.34, -0.54], [0.34, -0.1], [0, 0.04], [-0.34, -0.1], [-0.34, -0.54]],
  ][bib % 4];
  s += g(P(blob(shapes.map(([a, b]) => [x + a * w, gy - h * 0.06 + b * h * 0.8])), "#F6F1E6"), "paperCut");
  s += g(circ(x, gy - h * 0.86, w * 0.36, "#2A2826"), "paperE");
  s += g(P(poly([[x + w * 0.3, gy - h * 0.88], [x + w * 0.62, gy - h * 0.84], [x + w * 0.3, gy - h * 0.8]]), T.vang_hoe), "paperFlat");
  s += g(circ(x + w * 0.12, gy - h * 0.89, w * 0.06, T.giay), "paperCut");
  s += g(ell(x - w * 0.18, gy, w * 0.2, h * 0.025, T.vang_hoe) + ell(x + w * 0.2, gy, w * 0.2, h * 0.025, T.vang_hoe), "paperFlat");
  s += g(P(blob([[x - w * 0.46, gy - h * 0.6], [x - w * 0.62, gy - h * 0.3], [x - w * 0.5, gy - h * 0.24], [x - w * 0.36, gy - h * 0.5]]), "#1E1C1A"), "paperFlat");
  return s;
}
/** Ốc sên nhìn nghiêng: vỏ màu col, bands: số sọc sẫm (0, 1, 5). */
export function snail(x, gy, r, { col = c3("#E8C860", "#C4A23C", "#F2DC8E"), bands = 0, dir = 1, band = "#5E3A22" } = {}) {
  const L = mk(x, gy, 1, dir);
  let s = g(P(blob([L.pt(-r * 1.3, 0), L.pt(-r * 1.0, -r * 0.3), L.pt(r * 1.2, -r * 0.34), L.pt(r * 1.6, -r * 0.7), L.pt(r * 1.8, -r * 0.5), L.pt(r * 1.6, 0)]), "#C9B49A"), "paperFlat");
  s += g(P(taperRibbon([L.pt(r * 1.5, -r * 0.6), L.pt(r * 1.6, -r * 1.0)], 5, 3, 4), "#B39E84") + P(taperRibbon([L.pt(r * 1.7, -r * 0.6), L.pt(r * 1.9, -r * 0.96)], 5, 3, 4), "#B39E84"), "paperCut");
  const [sx, sy] = L.pt(0, -r * 0.9);
  s += g(circ(sx, sy, r, col.face), "paperE");
  const cl = clipOf([`M${r2(sx - r)} ${r2(sy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(sx + r)} ${r2(sy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(sx - r)} ${r2(sy)} Z`]);
  let bd = "";
  const ring = (rr, wd) => `M${r2(sx - rr)} ${r2(sy)} A${r2(rr)} ${r2(rr)} 0 1 0 ${r2(sx + rr)} ${r2(sy)} A${r2(rr)} ${r2(rr)} 0 1 0 ${r2(sx - rr)} ${r2(sy)} Z M${r2(sx - rr + wd)} ${r2(sy)} A${r2(rr - wd)} ${r2(rr - wd)} 0 1 1 ${r2(sx + rr - wd)} ${r2(sy)} A${r2(rr - wd)} ${r2(rr - wd)} 0 1 1 ${r2(sx - rr + wd)} ${r2(sy)} Z`;
  const radii = bands === 1 ? [0.62] : bands >= 5 ? [0.92, 0.76, 0.6, 0.44, 0.28] : [];
  for (const k of radii) bd += P(ring(r * k, r * 0.07), band);
  bd += P(`M${r2(sx)} ${r2(sy)} m${r2(-r * 0.15)} 0 a${r2(r * 0.15)} ${r2(r * 0.15)} 0 1 0 ${r2(r * 0.3)} 0 a${r2(r * 0.15)} ${r2(r * 0.15)} 0 1 0 ${r2(-r * 0.3)} 0`, col.deep);
  s += cl.defs + `<g clip-path="url(#${cl.id})">${g(bd, "paperCut")}</g>`;
  return s;
}
/** Chồng chó con ngủ (cụm thân tròn màu khác nhau, mắt nhắm). */
export function puppyPile(x, base, w) {
  const cols = [H.dogTan, H.dogBlack, H.dogCream, H.dogBrown, H.dogWhite];
  const pos = [[-0.3, 0], [0.05, 0.02], [0.32, 0], [-0.12, -0.18], [0.18, -0.2]];
  let s = g(ell(x, base - w * 0.05, w * 0.6, w * 0.16, H.bed.face), "paperE") + g(ell(x, base - w * 0.08, w * 0.5, w * 0.11, H.bedIn), "paperCut");
  pos.forEach(([a, b], i) => {
    const c = cols[i], bx = x + a * w, by = base - w * 0.16 + b * w;
    s += g(ell(bx, by, w * 0.19, w * 0.11, c.face), "paperE");
    s += g(circ(bx + w * 0.15, by - w * 0.02, w * 0.075, c.face) + ell(bx + w * 0.11, by - w * 0.03, w * 0.035, w * 0.06, c.deep), "paperFlat");
    s += eye(bx + w * 0.17, by - w * 0.03, w * 0.012, { closed: true });
  });
  return s;
}
/** Hổ con ngồi (catSit tông cam, vằn đen, mõm trắng). */
export function tigerCub(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir);
  let o = catSit(x, gy, s, { dir, coat: { base: "tigerBase", over: ["white", ["muzzle", "chin", "bib"]], stripes: true, stripeCol: H.tigerStripe }, kit: true });
  return o;
}
/** Hạt hướng dương (giọt dài sọc): kind sun | pumpkin | corn | bean; stripe: wide | thin | dark | pale | mid. */
export function seedKind(x, y, len, { kind = "sun", stripe = "mid", rot = 0 } = {}) {
  let inner = "";
  if (kind === "sun") {
    const base = stripe === "dark" ? "#2E2A26" : stripe === "pale" ? "#7A7268" : "#3E3832";
    const d = `M0 ${r2(-len / 2)} C${r2(len * 0.34)} ${r2(-len * 0.3)} ${r2(len * 0.3)} ${r2(len * 0.36)} 0 ${r2(len / 2)} C${r2(-len * 0.3)} ${r2(len * 0.36)} ${r2(-len * 0.34)} ${r2(-len * 0.3)} 0 ${r2(-len / 2)} Z`;
    inner += g(P(d, base), "paperE");
    const sw = stripe === "wide" ? 0.09 : stripe === "thin" ? 0.025 : 0.05;
    const xs = stripe === "wide" ? [-0.12, 0.12] : [-0.16, 0, 0.16];
    let st = "";
    for (const u of xs) st += P(taperRibbon([[u * len * 0.8, -len * 0.4], [u * len, 0], [u * len * 0.7, len * 0.42]], len * sw, len * sw * 0.6, 6), stripe === "pale" ? "#E8E0D0" : "#D9D2C4");
    inner += g(st, "paperCut");
  } else if (kind === "pumpkin") {
    inner += g(ell(0, 0, len * 0.32, len / 2, "#EDE0BE"), "paperE") + g(ell(0, 0, len * 0.24, len * 0.42, "#F6EED6"), "paperCut");
  } else if (kind === "corn") {
    inner += g(P(`M${r2(-len * 0.34)} ${r2(-len * 0.4)} Q0 ${r2(-len * 0.56)} ${r2(len * 0.34)} ${r2(-len * 0.4)} L${r2(len * 0.2)} ${r2(len * 0.48)} L${r2(-len * 0.2)} ${r2(len * 0.48)} Z`, "#E9B733"), "paperE") + g(ell(0, -len * 0.18, len * 0.14, len * 0.2, "#F4D06A"), "paperCut");
  } else {
    return beanShape(x, y, len / 2, { rot: rot + 90, col: H.bean });
  }
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">${inner}</g>`;
}
/** Cốc thuỷ tinh trơn có nước và cành giâm ra rễ trắng. (x, base) giữa đáy cốc. */
export function cuttingGlass(x, base, w, { roots = true } = {}) {
  const h2 = w * 1.3;
  let s = "";
  // thân cành + lá phía trên
  s += g(P(taperRibbon([[x, base - h2 * 0.25], [x + 6, base - h2 * 0.9], [x - 4, base - h2 * 1.5]], 10, 7, 8), H.stemSun), "paperFlat");
  const lf = (lx, ly, Lh, deg, col) => { const a = (deg * Math.PI) / 180, ex = lx + Math.cos(a) * Lh, ey = ly + Math.sin(a) * Lh, nx = -Math.sin(a) * Lh * 0.36, ny = Math.cos(a) * Lh * 0.36; return P(`M${r2(lx)} ${r2(ly)} Q${r2((lx + ex) / 2 + nx)} ${r2((ly + ey) / 2 + ny)} ${r2(ex)} ${r2(ey)} Q${r2((lx + ex) / 2 - nx)} ${r2((ly + ey) / 2 - ny)} ${r2(lx)} ${r2(ly)} Z`, col); };
  s += g(lf(x + 4, base - h2 * 1.05, w * 0.7, -20, H.leafSun.face) + lf(x, base - h2 * 1.25, w * 0.65, -160, H.leafSun.deep) + lf(x - 3, base - h2 * 1.48, w * 0.55, -70, H.leafSun.light), "paperE");
  // nước + rễ (trong cốc)
  s += g(rect(x - w / 2 + 6, base - h2 * 0.72, w - 12, h2 * 0.72 - 6, "#CFE3E6", ' opacity="0.85"'), "paperCut");
  if (roots) {
    let rt = "";
    const rand = rng(8);
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; rt += P(taperRibbon([[x, base - h2 * 0.5], [x + Math.sin(a) * w * 0.18 + (rand() - 0.5) * 8, base - h2 * 0.3], [x + Math.sin(a) * w * 0.34, base - h2 * 0.08 - rand() * 20]], 5, 2, 6), "#F7F3EA"); }
    s += g(rt, "paperCut");
  }
  // thân cốc trong
  s += g(rect(x - w / 2, base - h2, w, h2, "#E3EEF0", ' opacity="0.45"'), "paperFlat") + g(rect(x - w / 2 + 10, base - h2 + 12, w * 0.1, h2 - 30, "#FFFFFF", ' opacity="0.6"'), "paperCut");
  return s;
}
/** Cửa sổ có nắng (nền sau): khung gỗ kem, kính trời nhạt. */
export function windowBg(W, H2, { sill = H2 * 0.74 } = {}) {
  let s = rect(-5, -5, W + 10, H2 + 10, "#EFE3C8");
  s += g(rect(W * 0.12, H2 * 0.06, W * 0.76, sill - H2 * 0.06, "#C9DDE6"), "paperFlat");
  s += g(rect(W * 0.12, H2 * 0.06, W * 0.76, 18, "#E8D9B8") + rect(W * 0.49, H2 * 0.06, 18, sill - H2 * 0.06, "#E8D9B8") + rect(W * 0.12, H2 * 0.06, 18, sill - H2 * 0.06, "#E8D9B8") + rect(W * 0.88 - 18, H2 * 0.06, 18, sill - H2 * 0.06, "#E8D9B8"), "paperE");
  s += g(rect(-10, sill, W + 20, 30, "#D9C49A"), "paperE") + g(rect(-10, sill + 30, W + 20, H2, "#E6D7B6"), "paperFlat");
  s += g(P(poly([[W * 0.3, H2 * 0.08], [W * 0.62, H2 * 0.08], [W * 0.82, sill + 30], [W * 0.18, sill + 30]]), H.sunPatch, ' opacity="0.35"'), "paperCut");
  return s;
}
/** Cành ngang + tổ chim trống. */
export function branchNest(x, y, w) {
  let s = g(P(taperRibbon([[x - w * 0.9, y + w * 0.2], [x, y + w * 0.12], [x + w * 0.9, y - w * 0.05]], w * 0.12, w * 0.06, 10), V.bark), "paperE");
  s += g(P(taperRibbon([[x + w * 0.1, y + w * 0.12], [x + w * 0.4, y - w * 0.3], [x + w * 0.5, y - w * 0.5]], w * 0.06, w * 0.03, 6), V.bark), "paperFlat");
  s += nest(x, y, w, { kind: "twig", back: true }) + nest(x, y, w, { kind: "twig" });
  return s;
}
/** Dây phơi giấy giữa hai cọc. */
export function lineBetween(x0, x1, y, { post = 160 } = {}) {
  return g(rect(x0 - 8, y - 10, 16, post, "#9C7A55") + rect(x1 - 8, y - 10, 16, post, "#9C7A55"), "paperE") + g(rect(x0, y - 3, x1 - x0, 6, "#C9B993"), "paperFlat");
}
// ---------------------------------------------------------------------------
// MÁY XUẤT
export async function run(jobs, label = "sk109a") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/di-truyen-va-thich-nghi/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/di-truyen-va-thich-nghi") : path.join(OUTBASE, "jpg");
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
