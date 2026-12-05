// SK-108 (designer 2, 05/12): mảnh giấy cắt riêng cho bài 5–7 của Scientist #5 "Lịch sử Trái Đất và sự sống".
// Import kit14.mjs của designer 1 (khung, nền, khủng long, bọ ba thuỳ, gò xtrô-ma-tô-lít, máy xuất run), không đổi chữ
// ký hàm nào của kit14. Bài 5–7 vẽ ở bai5.mjs, bai6.mjs, bai7.mjs.
//
// Luật style E như kit14: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu
// chỉ bằng lớp giấy chồng (deep lệch dưới + face) và bóng giấy paperE / paperFlat / paperCut (nướng sẵn khi xuất JPEG).
// Luật riêng (ticket SK-108): không người phục dựng, không tay (kể cả tay in vách hang), không xác, không cảnh săn,
// không bản đồ hay bờ biển thật (cầu đất là giấy cắt chung), không "thang tiến hoá" một đường thẳng. Hộp sọ, công cụ
// đá, con vật cổ (tổ tiên ngựa, Pakicetus, Ambulocetus, Glyptodon) vẽ theo dáng chung của mẫu bảo tàng và tranh phục
// dựng khoa học, không chép một ảnh hay tranh nào.
//
// Mục lục:
//   màu:      F (bảng màu bài 5–7)
//   tiện ích: lay(d, c) giấy hai lớp · M(x, gy, s, dir) hệ toạ độ con vật · flakes(…) tuyết rơi · snowDots
//   thú băng hà: woollyMammoth · woollyRhino · giantDeer · glyptodon · africanEle (voi châu Phi tai to)
//   ngựa:     horse(x, gy, s, {kind: today|eohippus|mery, pose: stand|gallop|graze, col, blaze, foal})
//   cá voi:   pakicetus · ambulocetus(swim|stand) · humpback
//   người cổ (bằng chứng): skullSide(kind: modern|neander, fossil) · skullFront(kind: modern|neander|small) ·
//             footprint · trackway
//   công cụ:  chopper (cuội ghè) · handAxe · stonePoint · boneNeedle · clayPot · flakesBits
//   khác:     brain · heart · lungs · stomach · helmet
import {
  R32, R85, R52, SQ, P45, Q43, B56, E, CL, T, C, SC, LY, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix,
  blob, tornBand, dim, card, roundWin, leafyTree, dayCloud, sauropod, trilobite, stromatolite, sponge, jellyfish, ammonite,
  fernBush, treeFern, conifer, fishFossil, fernFossil, boneFossil, toothFossil, jawFossil, vertebra, snailShell, seabed,
  shallowWater, run, tf, uid,
} from "./kit14.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, B56, E, CL, T, C, SC, LY, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix,
  blob, tornBand, dim, card, roundWin, leafyTree, dayCloud, sauropod, trilobite, stromatolite, sponge, jellyfish, ammonite,
  fernBush, treeFern, conifer, fishFossil, fernFossil, boneFossil, toothFossil, jawFossil, vertebra, snailShell, seabed,
  shallowWater, run, tf,
};

// ---------------------------------------------------------------------------
// Màu (token style E pha màu tự nhiên dịu)
export const F = {
  cream: SC.card,
  sky: "#C9DDE6", skyCold: "#D6E2E6", skyGrey: "#C9CCCB", skyWarm: "#EFE2C2",
  snow: "#F7F4EC", snowShade: "#DCE3E3", snowDeep: "#C3CFD1",
  ice: { face: "#E6EFF0", deep: "#B9CDD2", light: "#F8FBFB", blue: "#A9C8D2" },
  sea: { face: "#6FA3BC", deep: "#4F87A3", light: "#9CC3D4" },
  seaPale: { face: "#9CC3D0", deep: "#7EAABA", light: "#C3DCE3" },
  grass: { face: "#9DAA6A", deep: "#7D8B4E", light: "#BCC68C" },
  grassGreen: { face: "#7FA552", deep: "#5F863C", light: "#A2C175" },
  steppe: { face: "#C2B27A", deep: "#A39258", light: "#D8CB9C" },
  land: { face: "#8E9A62", deep: "#6E7A46", light: "#AAB47F" },
  sandBeach: { face: "#E3CB94", deep: "#C9AE74", light: "#EFDDB2" },
  rock: { face: "#8F877D", deep: "#6F675E", light: "#ABA398" },
  rockWarm: { face: "#A08A72", deep: "#7E6A55", light: "#BBA68E" },
  mammoth: { face: "#7E5233", deep: "#5C3A22", light: "#9E6D49", dark: "#2E2118", tusk: "#EFE4CC", tuskDeep: "#CDBF9F" },
  rhino: { face: "#8A6A4C", deep: "#684D35", light: "#A98A6A", dark: "#2E2118", horn: "#5A4A3A" },
  deerC: { face: "#A9774A", deep: "#835A35", light: "#C99C6E", dark: "#2E2118", antler: "#E3D2AE", antlerDeep: "#C2AE86" },
  glypto: { face: "#9A7F5E", deep: "#755F43", light: "#BBA07C", dark: "#2E2118", plate: "#B79B76" },
  ele: { face: "#9B938B", deep: "#7B736C", light: "#B4ACA2", dark: "#2A2622", ear: "#8E857D", earIn: "#B79C92" },
  horse: { face: "#8B5A36", deep: "#6A4126", light: "#A97850", dark: "#2E2118", mane: "#3B2A1E", hoof: "#3A3029" },
  horseBlack: { face: "#3E3530", deep: "#2A2420", light: "#5A4F48", dark: "#141110", mane: "#1E1A17", hoof: "#2A2420" },
  horseWhite: { face: "#EDE6D8", deep: "#CFC6B4", light: "#F8F4EA", dark: "#2E2118", mane: "#D9D0BE", hoof: "#6F665C" },
  horseDark: { face: "#6A4128", deep: "#4E2E1B", light: "#86573A", dark: "#2E2118", mane: "#2A1D14", hoof: "#2E2620" },
  eohippus: { face: "#8A6E4E", deep: "#6A5238", light: "#AE9272", dark: "#2E2118", mane: "#5A4632", hoof: "#4A3C2E", spot: "#C9B08C" },
  mery: { face: "#A27B52", deep: "#7E5C3A", light: "#C29E74", dark: "#2E2118", mane: "#5E4430", hoof: "#433528" },
  paki: { face: "#A68A64", deep: "#806848", light: "#C6AC86", dark: "#2E2118" },
  ambulo: { face: "#6E6A52", deep: "#524F3B", light: "#8E8A6E", dark: "#22201A", belly: "#B8B08E" },
  whale: { face: "#4E5E6C", deep: "#3A4752", light: "#7A8A96", belly: "#D5DAD8", dark: "#1E2328" },
  bone: { face: "#EDE2C8", deep: "#CDBE9C", light: "#F8F2E2", hole: "#5E4E3C" },
  boneFos: { face: "#B29A78", deep: "#8C7656", light: "#CDB898", hole: "#4A3C2E" },
  flint: { face: "#8E9294", deep: "#6C7072", light: "#B2B6B6" },
  flintWarm: { face: "#A99A7E", deep: "#86775C", light: "#C6B89E" },
  flintBlue: { face: "#7F8E92", deep: "#617075", light: "#A3B0B2" },
  flintGreen: { face: "#7D8A80", deep: "#5F6B62", light: "#A2ADA4" },
  pebble: { face: "#9A968E", deep: "#78746D", light: "#B8B4AC" },
  clay: { face: "#A8573A", deep: "#7E3D26", light: "#C47A58" },
  ash: { face: "#A8A49C", deep: "#8A867E", light: "#C4C0B8", print: "#7E7A72" },
  wood: { face: "#C99A68", deep: "#9C6C42", light: "#DDB585" },
  shelf: { face: "#9C6C42", deep: "#74502F", light: "#B88A5E" },
  ochre: { face: "#A93A27", deep: "#7E2A1B", light: "#C25A42" },
  cave: { face: "#C9A878", deep: "#A3845A", light: "#DDC49C", dark: "#4A3A2C" },
  brain: { face: "#E5B3AE", deep: "#C68F8A", light: "#F2CDC8" },
  heartC: { face: "#A94A3E", deep: "#7E3328", light: "#C46A5C" },
  lung: { face: "#E0A49A", deep: "#BF8076", light: "#EEC2BA" },
  stomachC: { face: "#E39A7E", deep: "#C07A60", light: "#F0BCA6" },
  helmetC: { face: "#3B6E6A", deep: "#2C5653", light: "#5A8C87", vent: "#1E2E2C" },
  catC: { face: "#D99A5C", deep: "#B47842", light: "#EEC898", dark: "#9A6236" },
};

// ---------------------------------------------------------------------------
// Tiện ích
/** Giấy hai lớp: lớp deep (bóng paperE) + mặt lệch lên trái (paperCut). */
export function lay(d, c, { f = "paperE", dx = -2, dy = -3, op = "" } = {}) {
  return gD(pD(d, c.deep), f) + gD(`<g transform="translate(${dx} ${dy})">${pD(d, c.face, op)}</g>`, "paperCut");
}
/** Hệ toạ độ con vật: (x, gy) điểm chạm đất, s cỡ, dir = 1 quay phải. */
export function M(x, gy, s = 1, dir = 1) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => gy + dy * s;
  return { X, Y, pt: (dx, dy) => [X(dx), Y(dy)], S: (v) => v * s, s, dir };
}
const bl = (L, pts) => blob(pts.map(([a, b]) => L.pt(a, b)));
const pl = (L, pts) => poly(pts.map(([a, b]) => L.pt(a, b)));
/** Đường cong kín từ chuỗi lệnh toạ độ cục bộ: [[cmd, x, y, …]] (M, L, Q, C, Z). */
function pathL(L, cmds) {
  return cmds.map(([c, ...v]) => {
    if (c === "Z") return "Z";
    const out = [];
    for (let i = 0; i < v.length; i += 2) { const [a, b] = L.pt(v[i], v[i + 1]); out.push(`${r2(a)} ${r2(b)}`); }
    return c + out.join(" ");
  }).join(" ");
}
/** Tuyết rơi: chấm giấy tròn trắng rải trong khung. */
export function flakes(x0, y0, x1, y1, n, { r = 7, seed = 5, col = "#FFFFFF", op = 0.95 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += cD(x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0), r * (0.55 + rand() * 0.7), col, ` opacity="${op}"`);
  return gD(s, "paperCut");
}
/** Sương giá / tuyết lấm tấm trên mặt cỏ: elip trắng dẹt. */
export function snowDots(x0, x1, y0, y1, n, { seed = 7, r = 16, col = F.snow } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) { const rr = r * (0.6 + rand() * 0.8); s += ell(x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0), rr * 1.8, rr * 0.45, col); }
  return gD(s, "paperFlat");
}
/** Mặt trời giấy tròn (nhạt khi pale), có vành nhạt. */
export function sunPaper(x, y, r, { pale = false } = {}) {
  const face = pale ? "#F3E2B0" : "#F2B94E", deep = pale ? "#DCC68A" : "#D08A2E", halo = pale ? "#F4ECD2" : "#F6D78E";
  return gD(cD(x, y, r * 1.45, halo, ' opacity="0.7"'), "paperFlat") + gD(cD(x + 2, y + 3, r, deep), "paperE") + gD(cD(x, y, r * 0.93, face), "paperCut");
}
/** Đám mây giấy (vài vòng tròn chồng, đáy phẳng). */
export function cloudP(x, y, w, { col = "#F4F1EA", deep = "#D9D4C8", seed = 3 } = {}) {
  const rand = rng(seed);
  let d = "", e = "";
  const n = 5;
  for (let i = 0; i < n; i++) {
    const cx = x - w / 2 + (w * (i + 0.5)) / n, r = w * (0.14 + 0.1 * Math.sin((i / (n - 1)) * Math.PI) + rand() * 0.04);
    d += cD(cx, y - r * 0.4, r, deep);
    e += cD(cx - 2, y - r * 0.4 - 3, r * 0.94, col);
  }
  d += rect(x - w / 2, y - w * 0.08, w, w * 0.12, deep, ` rx="${r2(w * 0.06)}"`);
  e += rect(x - w / 2 - 2, y - w * 0.08 - 3, w, w * 0.11, col, ` rx="${r2(w * 0.06)}"`);
  return gD(d, "paperE") + gD(e, "paperCut");
}
/** Dải đồi/núi phủ băng phía xa: một dải răng cưa trắng xanh. */
export function iceRange(W, y, h, { seed = 4, col = F.ice, n = 6 } = {}) {
  const rand = rng(seed);
  const pts = [[-20, y + h]];
  for (let i = 0; i <= n; i++) pts.push([(-20 + ((W + 40) * i) / n) + (rand() - 0.5) * 30, y + (i % 2 ? h * 0.45 : 0) + rand() * h * 0.25]);
  pts.push([W + 20, y + h]);
  return gD(pD(poly(pts), col.deep), "paperFlat") + gD(pD(poly(pts.map(([a, b]) => [a - 2, b + 6])), col.face), "paperCut");
}

// ---------------------------------------------------------------------------
// THÚ BĂNG HÀ (nhìn nghiêng, quay phải khi dir = 1)
/** Voi ma mút lông xoăn: đầu vòm cao, bướu vai, lưng dốc về sau, viền lông rủ, tai nhỏ, đuôi ngắn, ngà cong.
 *  s = 1 ≈ cao 300, dài 420 (kể cả ngà). head: "up" (vòi buông) | "graze" (vòi chạm cỏ). young: thân nhỏ, ngà ngắn. */
export function woollyMammoth(x, gy, s = 1, { dir = 1, c = F.mammoth, tusks = true, young = false, graze = false } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx, w = 50) => pathL(L, [["M", lx - w / 2, -150], ["L", lx + w / 2, -150], ["L", lx + w * 0.44, -14], ["C", lx + w * 0.46, -2, lx + w * 0.3, 0, lx, 0], ["C", lx - w * 0.3, 0, lx - w * 0.5, -2, lx - w * 0.46, -14], ["Z"]]);
  const body = pathL(L, [["M", -150, -104], ["C", -178, -140, -170, -200, -116, -214], ["C", -60, -228, -10, -250, 30, -262], ["C", 52, -267, 70, -258, 84, -262], ["C", 96, -302, 150, -310, 166, -272], ["C", 177, -242, 172, -204, 160, -182], ["C", 150, -150, 132, -124, 110, -110], ["C", 40, -96, -60, -94, -150, -104], ["Z"]]);
  const trunk = graze
    ? pathL(L, [["M", 150, -210], ["C", 178, -160, 190, -80, 186, -10], ["L", 166, -8], ["C", 168, -70, 150, -140, 128, -176], ["Z"]])
    : pathL(L, [["M", 156, -214], ["C", 184, -160, 188, -90, 172, -44], ["C", 168, -30, 182, -26, 188, -38], ["L", 196, -32], ["C", 188, -12, 150, -14, 152, -40], ["C", 162, -90, 150, -150, 128, -178], ["Z"]]);
  const tail = pathL(L, [["M", -162, -168], ["C", -184, -150, -188, -120, -182, -106], ["L", -172, -108], ["C", -174, -128, -168, -146, -154, -160], ["Z"]]);
  const id = uid("mb");
  const clipB = `<defs><clipPath id="${id}"><path d="${body}"/></clipPath><clipPath id="${id}l"><path d="${body}"/><path d="${pathL(L, [["M", -168, -150], ["L", 140, -150], ["L", 140, -40], ["L", -168, -40], ["Z"]])}"/></clipPath></defs>`;
  let s1 = clipB + gD(pD(leg(-140, 42) + leg(60, 42), c.deep), "paperFlat") + gD(pD(tail, c.dark), "paperFlat");
  s1 += lay(body, c) + lay(trunk, c, { f: "paperFlat" });
  s1 += gD(pD(leg(-86) + leg(108), c.face), "paperFlat");
  // lông rủ: dải mép lọn (tối ở dưới bụng, sáng ở sườn), cắt theo dáng thân
  s1 += `<g clip-path="url(#${id}l)">${gD(pD(fringe(L, -172, 142, -150, 66, 15, 3), c.deep), "paperFlat")}</g>`;
  s1 += `<g clip-path="url(#${id})">${gD(pD(fringe(L, -170, 130, -206, 50, 13, 5, -0.12), c.face), "paperCut")}${gD(pD(fringe(L, -170, 80, -250, 40, 11, 7, -0.16), c.light, ' opacity="0.7"'), "paperCut")}${gD(pD(fringe(L, 60, 180, -320, 80, 5, 9, 0.12), c.light, ' opacity="0.5"'), "paperCut")}</g>`;
  // tai nhỏ lẫn trong lông, mắt
  s1 += gD(pD(pathL(L, [["M", 98, -250], ["C", 110, -258, 120, -246, 116, -228], ["C", 112, -216, 98, -218, 96, -232], ["Z"]]), c.deep), "paperCut");
  s1 += gD(cD(...L.pt(142, -248), 5 * s, c.dark), "paperCut");
  if (tusks) {
    const tk = young
      ? pathL(L, [["M", 152, -184], ["Q", 196, -172, 202, -198], ["Q", 194, -174, 150, -170], ["Z"]])
      : pathL(L, [["M", 150, -192], ["C", 214, -178, 268, -150, 262, -240], ["C", 256, -244, 252, -240, 252, -236], ["C", 252, -176, 214, -170, 146, -168], ["Z"]]);
    s1 += gD(pD(tk, c.tuskDeep), "paperFlat") + gD(`<g transform="translate(-1.5 -2)">${pD(tk, c.tusk)}</g>`, "paperCut");
  }
  return s1;
}
/** Dải lông rủ: mép trên phẳng (y0) từ x0 tới x1, mép dưới là n lọn nhọn dài khoảng depth; tilt nghiêng mép trên. */
export function fringe(L, x0, x1, y0, depth, n, seed = 3, tilt = 0) {
  const rand = rng(seed);
  const w = (x1 - x0) / n;
  const yt = (xx) => y0 + (xx - x0) * tilt;
  let d = `M${L.pt(x0, yt(x0) - 6).map(r2).join(" ")} L${L.pt(x1, yt(x1) - 6).map(r2).join(" ")}`;
  for (let i = n; i > 0; i--) {
    const xa = x0 + i * w, xb = xa - w, xm = (xa + xb) / 2 + (rand() - 0.5) * w * 0.4;
    const dep = depth * (0.65 + rand() * 0.5);
    const [qx, qy] = L.pt(xa - w * 0.1, yt(xa) + dep * 0.5), [tx, ty] = L.pt(xm, yt(xm) + dep), [ex, ey] = L.pt(xb, yt(xb) + depth * 0.2);
    d += ` Q${r2(qx)} ${r2(qy)} ${r2(tx)} ${r2(ty)} Q${r2((tx + ex) / 2)} ${r2((ty + ey) / 2 - 4)} ${r2(ex)} ${r2(ey)}`;
  }
  return d + " Z";
}
/** Tê giác lông dài: thân thấp, đầu cúi, hai sừng (sừng trước dài cong), lông rủ. s = 1 ≈ cao 190, dài 380. */
export function woollyRhino(x, gy, s = 1, { dir = 1, c = F.rhino } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx) => pl(L, [[lx - 20, -84], [lx + 20, -84], [lx + 18, 0], [lx - 20, 0]]);
  const body = bl(L, [[-150, -70], [-160, -120], [-120, -168], [-20, -186], [60, -190], [110, -170], [150, -130], [176, -96], [196, -70], [170, -54], [130, -60], [90, -64], [-40, -60]]);
  let s1 = gD(pD(leg(-112) + leg(60), c.deep), "paperFlat") + lay(body, c);
  s1 += gD(pD(leg(-86) + leg(88), c.face), "paperFlat");
  s1 += gD(pD(fringe(L, -160, 150, -96, 44, 12, 4), c.deep), "paperFlat") + gD(pD(fringe(L, -150, 120, -150, 40, 10, 6, 0.05), c.light, ' opacity="0.6"'), "paperCut");
  const horn1 = pathL(L, [["M", 172, -96], ["C", 196, -130, 214, -170, 206, -196], ["C", 200, -168, 182, -132, 158, -110], ["Z"]]);
  const horn2 = pathL(L, [["M", 140, -126], ["L", 150, -160], ["L", 128, -132], ["Z"]]);
  s1 += gD(pD(horn1 + horn2, c.horn), "paperCut");
  s1 += gD(pD(bl(L, [[90, -176], [104, -196], [112, -172]]), c.deep), "paperCut") + gD(cD(...L.pt(142, -110), 4.5 * s, c.dark), "paperCut");
  s1 += gD(pD(bl(L, [[-110, -150], [-20, -176], [40, -176], [-10, -150], [-90, -130]]), c.light, ' opacity="0.55"'), "paperCut");
  return s1;
}
/** Hươu khổng lồ (giant deer): chân cao, sừng xoè to dạng bản. graze: cúi gặm cỏ. s = 1 ≈ cao 330 (kể cả sừng). */
export function giantDeer(x, gy, s = 1, { dir = 1, c = F.deerC, graze = false } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx, w = 16) => pl(L, [[lx - w / 2, -120], [lx + w / 2, -120], [lx + w / 2 - 3, -4], [lx + w / 2 + 2, 0], [lx - w / 2 - 2, 0], [lx - w / 2 + 2, -4]]);
  const body = bl(L, [[-90, -120], [-96, -160], [-60, -186], [20, -190], [70, -180], [90, -150], [80, -116], [0, -108]]);
  const neck = graze ? pl(L, [[54, -176], [80, -150], [118, -80], [100, -70], [60, -128]]) : pl(L, [[50, -176], [90, -230], [114, -236], [92, -150]]);
  const head = graze ? bl(L, [[100, -86], [126, -84], [150, -46], [140, -36], [112, -56]]) : bl(L, [[94, -240], [122, -250], [162, -232], [160, -218], [118, -214]]);
  let s1 = gD(pD(leg(-70) + leg(48), c.deep), "paperFlat");
  s1 += lay(body + " " + neck + " " + head, c);
  s1 += gD(pD(leg(-50) + leg(68), c.face), "paperFlat");
  s1 += gD(pD(bl(L, [[-80, -150], [0, -176], [60, -170], [10, -140], [-60, -130]]), c.light, ' opacity="0.6"'), "paperCut");
  // sừng bản lớn hai bên
  const base = graze ? [112, -76] : [112, -244];
  const ant = (side) => {
    const k = side;
    const [bx, by] = base;
    const lift = graze ? 0.6 : 1;
    return pathL(L, [["M", bx, by], ["C", bx - 30 * k, by - 40 * lift, bx - 90 * k, by - 50 * lift, bx - 120 * k, by - 40 * lift],
      ["L", bx - 130 * k, by - 70 * lift], ["L", bx - 110 * k, by - 66 * lift], ["L", bx - 116 * k, by - 96 * lift], ["L", bx - 92 * k, by - 80 * lift],
      ["L", bx - 90 * k, by - 108 * lift], ["L", bx - 70 * k, by - 86 * lift], ["L", bx - 60 * k, by - 104 * lift], ["L", bx - 46 * k, by - 72 * lift],
      ["C", bx - 30 * k, by - 50 * lift, bx - 14 * k, by - 30 * lift, bx + 4, by - 6], ["Z"]]);
  };
  s1 += gD(pD(ant(-1), c.antlerDeep), "paperFlat") + gD(pD(ant(1), c.antler), "paperCut");
  s1 += gD(cD(...L.pt(graze ? 128 : 132, graze ? -66 : -234), 4 * s, c.dark), "paperCut");
  return s1;
}
/** Glyptodon: mai vòm như rùa phủ vảy sáu cạnh, đầu nhỏ có mũ giáp, đuôi vòng giáp, chân ngắn. s = 1 ≈ cao 230, dài 400. */
export function glyptodon(x, gy, s = 1, { dir = 1, c = F.glypto } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx) => pl(L, [[lx - 22, -60], [lx + 22, -60], [lx + 24, 0], [lx - 24, 0]]);
  const shell = pathL(L, [["M", -150, -50], ["C", -160, -170, -70, -232, 10, -232], ["C", 90, -232, 160, -170, 150, -50], ["C", 60, -34, -60, -34, -150, -50], ["Z"]]);
  const tail = pathL(L, [["M", -140, -80], ["C", -190, -70, -220, -50, -236, -30], ["L", -226, -20], ["C", -200, -40, -170, -52, -136, -56], ["Z"]]);
  const head = bl(L, [[140, -90], [176, -110], [204, -96], [206, -70], [180, -58], [146, -60]]);
  let s1 = gD(pD(leg(-100) + leg(70), c.deep), "paperFlat") + lay(tail, c, { f: "paperFlat" }) + lay(head, c, { f: "paperFlat" }) + lay(shell, c);
  // vảy sáu cạnh (lục giác nhỏ)
  let hex = "";
  const rand = rng(5);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 9; col++) {
    const hx = -128 + col * 32 + (row % 2) * 16, hy = -66 - row * 32;
    const inside = ((hx) / 150) ** 2 + ((hy + 50) / 182) ** 2 < 0.86;
    if (!inside) continue;
    const r = 12 + rand() * 1.5;
    const pts = [];
    for (let k = 0; k < 6; k++) pts.push([hx + r * Math.cos((k * 60 + 30) * Math.PI / 180), hy + r * Math.sin((k * 60 + 30) * Math.PI / 180)]);
    hex += pl(L, pts);
  }
  s1 += gD(pD(hex, c.plate), "paperCut");
  // vòng giáp đuôi, mũ giáp đầu
  let rings = "";
  for (let i = 0; i < 4; i++) { const tx = -150 - i * 22, ty = -70 + i * 12; rings += pl(L, [[tx, ty - 12 + i * 2], [tx - 10, ty - 10 + i * 2], [tx - 10, ty + 10 - i], [tx, ty + 12 - i]]); }
  s1 += gD(pD(rings, c.light), "paperCut") + gD(pD(bl(L, [[150, -92], [176, -106], [196, -96], [174, -86]]), c.plate), "paperCut");
  s1 += gD(pD(leg(-70) + leg(100), c.face), "paperFlat") + gD(cD(...L.pt(184, -86), 4 * s, c.dark), "paperCut");
  return s1;
}

// ---------------------------------------------------------------------------
// NGỰA (tổ tiên ngựa vẽ theo dáng chung của tranh phục dựng: Eohippus cỡ cáo lưng cong; Merychippus cỡ dê)
/** horse: kind today (ngựa nay) | eohippus (tổ tiên nhỏ, lưng cong, chân ngắn, có đốm nhạt) | mery (ngựa cổ cỡ dê).
 *  pose stand | gallop | graze. s = 1: ngựa nay cao ~300. foal: chân dài, thân nhỏ. blaze: đốm trắng trên trán. */
export function horse(x, gy, s = 1, { dir = 1, kind = "today", pose = "stand", c = null, blaze = false, foal = false } = {}) {
  const col = c ?? (kind === "eohippus" ? F.eohippus : kind === "mery" ? F.mery : F.horse);
  const L = M(x, gy, s, dir);
  let G;
  if (kind === "eohippus") G = { legH: 96, bodyTop: -160, back: 26, neckL: 46, head: 48, legW: 10, tail: 44 };
  else if (kind === "mery") G = { legH: 116, bodyTop: -196, back: 6, neckL: 66, head: 56, legW: 12, tail: 54 };
  else G = { legH: 150, bodyTop: -250, back: 0, neckL: 92, head: 74, legW: 16, tail: 80 };
  if (foal) G = { ...G, legH: 160, bodyTop: -236, neckL: 70, head: 60, legW: 13, tail: 40 };
  const bt = G.bodyTop, bb = -G.legH; // thân từ bt tới bb
  const bh = bb - bt; // âm
  const body = bl(L, [[-110, bb + 8], [-124, bt + (bb - bt) * 0.45], [-100, bt + 6], [-40, bt - G.back], [30, bt - G.back * 0.6], [80, bt + 4], [104, bt + (bb - bt) * 0.5], [86, bb + 6], [0, bb + 14]]);
  const graze = pose === "graze";
  const nx = 84, ny = bt + 10;
  const hx = graze ? nx + G.neckL * 0.8 : nx + G.neckL * 0.55, hy = graze ? -G.head * 0.78 : ny - G.neckL;
  const nw = G.head * 0.3;
  const neck = graze
    ? pl(L, [[nx - 40, ny + 2], [nx + 30, ny + 2], [hx + nw, hy - 2], [hx - nw * 0.6, hy + 14], [nx + 4, ny + 84], [nx - 30, ny + 60]])
    : pl(L, [[nx - 34, ny + 6], [hx - nw, hy - 2], [hx + nw, hy + 12], [nx + 24, ny + 46]]);
  const hl = G.head;
  const head = graze
    ? bl(L, [[hx - 16, hy - 12], [hx + 14, hy - 16], [hx + hl * 0.42, hy + hl * 0.58], [hx + hl * 0.26, hy + hl * 0.74], [hx - 6, hy + 14]])
    : bl(L, [[hx - 16, hy - 8], [hx + 4, hy - 18], [hx + hl * 0.7, hy + hl * 0.32], [hx + hl * 0.78, hy + hl * 0.52], [hx + hl * 0.56, hy + hl * 0.6], [hx - 4, hy + 18]]);
  const lw = G.legW;
  const legSeg = (lx, ax, top, ang = 0) => {
    // chân thẳng hoặc gập: ang lệch bàn chân theo phương ngang
    const fx = lx + ang, kx = lx + ang * 0.45;
    return pl(L, [[lx - lw * 0.75, top], [lx + lw * 0.75, top], [kx + lw * 0.5, top + (0 - top) * 0.55], [fx + lw * 0.45, -10], [fx + lw * 0.6, 0], [fx - lw * 0.7, 0], [fx - lw * 0.45, -10], [kx - lw * 0.5, top + (0 - top) * 0.55]]);
  };
  const hoof = (lx, ang = 0) => pl(L, [[lx + ang - lw * 0.55, -12], [lx + ang + lw * 0.55, -12], [lx + ang + lw * 0.65, 0], [lx + ang - lw * 0.75, 0]]);
  const gal = pose === "gallop";
  const legsBack = gal ? [legSeg(-88, 0, bb + 4, -70), legSeg(54, 0, bb + 4, 70)] : [legSeg(-86, 0, bb + 4, graze ? -6 : 0), legSeg(58, 0, bb + 4, 0)];
  const legsFront = gal ? [legSeg(-70, 0, bb + 4, -40), legSeg(76, 0, bb + 4, 96)] : [legSeg(-66, 0, bb + 4, 4), legSeg(78, 0, bb + 4, graze ? 8 : 4)];
  const lift = gal ? -26 : 0;
  const shift = (d) => (lift ? `<g transform="translate(0 ${lift * s})">${d}</g>` : d);
  let s1 = shift(gD(pD(legsBack.join(" "), col.deep), "paperFlat") + gD(pD([hoof(-86, gal ? -70 : 0), hoof(58, gal ? 70 : 0)].join(""), col.hoof), "paperFlat"));
  // đuôi
  const tail = gal
    ? pathL(L, [["M", -112, bt + 18], ["C", -150, bt + 10, -190, bt + 20, -110 - G.tail * 1.2, bt + 40], ["C", -170, bt + 44, -140, bt + 40, -114, bt + 36], ["Z"]])
    : pathL(L, [["M", -112, bt + 16], ["C", -136, bt + 30, -140, bt + 80, -130, bt + 30 + G.tail * 1.6], ["L", -114, bt + 30 + G.tail * 1.5], ["C", -122, bt + 80, -112, bt + 44, -104, bt + 30], ["Z"]]);
  let mid = gD(pD(tail, col.mane), "paperFlat") + lay(body + " " + neck + " " + head, col);
  // mờ sáng bụng/sườn
  mid += gD(pD(bl(L, [[-96, bt + (bb - bt) * 0.4], [-40, bt + 10], [40, bt + 12], [0, bt + (bb - bt) * 0.5], [-70, bt + (bb - bt) * 0.62]]), col.light, ' opacity="0.55"'), "paperCut");
  // bờm
  const mane = kind === "eohippus"
    ? pl(L, [[nx - 18, ny + 2], [hx - 10, hy - 4], [hx - 4, hy + 6], [nx - 8, ny + 14]])
    : graze ? pl(L, [[nx - 40, ny - 8], [nx + 20, ny - 6], [hx + nw + 8, hy - 12], [hx + nw - 4, hy + 2], [nx + 10, ny + 10]])
    : pl(L, [[nx - 40, ny + 4], [hx - nw - 8, hy - 8], [hx - 6, hy - 18], [hx - nw + 4, hy + 4], [nx - 22, ny + 18]]);
  mid += gD(pD(mane, col.mane), "paperCut");
  // tai, mắt, mũi
  const ear = graze ? pl(L, [[hx - 12, hy - 8], [hx - 30, hy - 24], [hx + 2, hy - 14]]) : pl(L, [[hx - 6, hy - 12], [hx - 2, hy - 36], [hx + 10, hy - 14]]);
  mid += gD(pD(ear, col.deep), "paperCut");
  const eye = graze ? L.pt(hx + hl * 0.12, hy + hl * 0.1) : L.pt(hx + hl * 0.2, hy + hl * 0.08);
  mid += gD(cD(eye[0], eye[1], Math.max(3, hl * 0.07) * s, col.dark), "paperCut");
  if (blaze) {
    const bz = graze ? bl(L, [[hx + hl * 0.1, hy + 2], [hx + hl * 0.24, hy + 4], [hx + hl * 0.4, hy + hl * 0.45], [hx + hl * 0.3, hy + hl * 0.46]]) : bl(L, [[hx + hl * 0.22, hy - 6], [hx + hl * 0.36, hy - 2], [hx + hl * 0.62, hy + hl * 0.32], [hx + hl * 0.54, hy + hl * 0.38]]);
    mid += gD(pD(bz, "#F3EDE0"), "paperCut");
  }
  if (kind === "eohippus") {
    let sp = "";
    const rand = rng(23);
    for (let i = 0; i < 7; i++) sp += cD(...L.pt(-80 + rand() * 150, bt + 10 + rand() * (bb - bt - 26)), (3.5 + rand() * 2) * s, col.spot);
    mid += gD(sp, "paperCut");
  }
  s1 += shift(mid);
  s1 += shift(gD(pD(legsFront.join(" "), col.face), "paperFlat") + gD(pD([hoof(-66, gal ? -40 : 4), hoof(78, gal ? 96 : graze ? 8 : 4)].join(""), col.hoof), "paperFlat"));
  return s1;
}

// ---------------------------------------------------------------------------
// CÁ VOI VÀ HỌ HÀNG CỔ
/** Pakicetus: thú bốn chân cỡ chó, mõm dài, đuôi dài, đứng. s = 1 ≈ cao 170, dài 380. */
export function pakicetus(x, gy, s = 1, { dir = 1, c = F.paki } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx) => pl(L, [[lx - 9, -84], [lx + 9, -84], [lx + 7, -6], [lx + 14, 0], [lx - 10, 0]]);
  const body = bl(L, [[-80, -80], [-92, -110], [-60, -134], [20, -138], [70, -124], [86, -96], [60, -76], [-20, -74]]);
  const neck = pl(L, [[60, -126], [96, -152], [110, -140], [80, -98]]);
  const head = bl(L, [[90, -160], [118, -170], [176, -146], [182, -136], [130, -130], [96, -136]]);
  const tail = pathL(L, [["M", -86, -114], ["C", -140, -110, -180, -80, -200, -60], ["L", -194, -54], ["C", -170, -76, -130, -94, -84, -96], ["Z"]]);
  let s1 = gD(pD(leg(-60) + leg(40), c.deep), "paperFlat") + gD(pD(tail, c.deep), "paperFlat") + lay(body + " " + neck + " " + head, c);
  s1 += gD(pD(bl(L, [[-70, -112], [0, -130], [50, -124], [10, -104], [-50, -96]]), c.light, ' opacity="0.6"'), "paperCut");
  s1 += gD(pD(leg(-40) + leg(60), c.face), "paperFlat") + gD(pD(pl(L, [[100, -160], [104, -178], [114, -162]]), c.deep), "paperCut");
  s1 += gD(cD(...L.pt(122, -156), 4 * s, c.dark), "paperCut");
  return s1;
}
/** Ambulocetus: thân dài như cá sấu, chân ngắn bàn to có màng, đuôi khoẻ, mõm dài. pose stand | swim. s = 1 ≈ dài 420. */
export function ambulocetus(x, gy, s = 1, { dir = 1, c = F.ambulo, pose = "stand" } = {}) {
  const L = M(x, gy, s, dir);
  const swim = pose === "swim";
  const by = swim ? -40 : -56;
  const body = bl(L, [[-110, by + 10], [-100, by - 30], [-20, by - 44], [70, by - 40], [110, by - 24], [104, by + 8], [0, by + 18], [-80, by + 18]]);
  const tail = pathL(L, [["M", -100, by - 24], ["C", -170, by - 22, -230, by - 6, -270, by + 14], ["L", -266, by + 22], ["C", -220, by + 12, -160, by + 10, -96, by + 12], ["Z"]]);
  const head = bl(L, [[96, by - 34], [130, by - 44], [210, by - 24], [216, by - 12], [140, by - 2], [100, by + 4]]);
  const foot = (lx, ang) => {
    const top = by + 8;
    if (swim) return pl(L, [[lx - 10, top], [lx + 10, top], [lx + 10 + ang, top + 30], [lx + 30 + ang, top + 44], [lx - 12 + ang, top + 44], [lx - 6 + ang, top + 30]]);
    return pl(L, [[lx - 12, top], [lx + 12, top], [lx + 12, -12], [lx + 34, -4], [lx + 36, 0], [lx - 18, 0], [lx - 14, -12]]);
  };
  let s1 = gD(pD(foot(-70, -30) + foot(50, -20), c.deep), "paperFlat") + lay(tail, c, { f: "paperFlat" }) + lay(body + " " + head, c);
  s1 += gD(pD(bl(L, [[-80, by + 10], [0, by + 14], [80, by + 4], [10, by + 2]]), c.belly, ' opacity="0.8"'), "paperCut");
  // vảy gờ lưng
  let rid = "";
  for (let i = 0; i < 9; i++) { const rx = -90 + i * 20; rid += pl(L, [[rx, by - 40 + Math.abs(i - 4)], [rx + 8, by - 50 + Math.abs(i - 4)], [rx + 14, by - 40 + Math.abs(i - 4)]]); }
  s1 += gD(pD(rid, c.deep), "paperCut");
  s1 += gD(pD(foot(-50, swim ? 30 : 0) + foot(70, swim ? 24 : 0), c.face), "paperFlat");
  s1 += gD(cD(...L.pt(146, by - 30), 4.5 * s, c.dark), "paperCut");
  return s1;
}
/** Cá voi lưng gù bơi ngang: thân thuôn, vây ngực rất dài, rãnh bụng sáng, đuôi hai thuỳ. (x, y) tâm, s = 1 ≈ dài 520. */
export function humpback(x, y, s = 1, { dir = 1, c = F.whale, rot = 0 } = {}) {
  const L = M(0, 0, 1, 1);
  const body = bl(L, [[-200, -6], [-140, -40], [-20, -62], [120, -56], [220, -30], [250, -6], [230, 20], [120, 40], [-20, 34], [-150, 16]]);
  const fluke = pathL(L, [["M", -196, -6], ["L", -240, -10], ["C", -270, -50, -300, -56, -320, -40], ["C", -290, -24, -270, -8, -262, 0], ["C", -270, 8, -290, 26, -320, 42], ["C", -300, 56, -270, 50, -240, 10], ["Z"]]);
  const fin = pathL(L, [["M", 120, 20], ["C", 90, 70, 40, 120, -10, 140], ["C", 20, 110, 70, 64, 96, 26], ["Z"]]);
  const dorsal = pl(L, [[-60, -58], [-40, -80], [-24, -60]]);
  let inner = lay(fluke, c, { f: "paperFlat" }) + lay(body + " " + dorsal, c);
  let grooves = "";
  for (let i = 0; i < 5; i++) grooves += pathL(L, [["M", 236 - i * 4, 10 + i * 5], ["C", 160, 28 + i * 4, 60, 32 + i * 3, 0, 30 + i * 2], ["L", 0, 33 + i * 2], ["C", 60, 36 + i * 3, 160, 32 + i * 4, 236 - i * 4, 14 + i * 5], ["Z"]]);
  inner += gD(pD(pathL(L, [["M", 240, 4], ["C", 160, 40, 40, 44, -60, 26], ["C", 40, 34, 160, 26, 232, -4], ["Z"]]), c.belly), "paperCut");
  inner += gD(pD(grooves, c.light, ' opacity="0.6"'), "paperCut");
  let knobs = "";
  for (let i = 0; i < 6; i++) knobs += cD(...L.pt(190 + i * 9, -36 + i * 5), 4, c.light);
  inner += gD(knobs, "paperCut");
  inner += lay(fin, { face: c.light, deep: c.deep }, { f: "paperFlat" });
  inner += gD(cD(...L.pt(170, -4), 5, c.dark), "paperCut");
  return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(dir * s)} ${r2(s)})">${inner}</g>`;
}

// ---------------------------------------------------------------------------
// VOI CHÂU PHI (so sánh tai to, da trần)
export function africanEle(x, gy, s = 1, { dir = 1, c = F.ele } = {}) {
  const L = M(x, gy, s, dir);
  const leg = (lx) => pl(L, [[lx - 24, -150], [lx + 24, -150], [lx + 22, 0], [lx - 24, 0]]);
  const body = bl(L, [[-140, -110], [-150, -190], [-90, -240], [20, -246], [100, -230], [140, -190], [150, -140], [110, -110], [-20, -100]]);
  const head = bl(L, [[110, -240], [150, -270], [196, -250], [206, -200], [190, -160], [150, -150], [118, -180]]);
  const trunk = pathL(L, [["M", 190, -190], ["C", 214, -130, 214, -60, 200, -14], ["L", 184, -14], ["C", 196, -60, 194, -120, 170, -170], ["Z"]]);
  let s1 = gD(pD(leg(-110) + leg(60), c.deep), "paperFlat") + lay(body + " " + head + " " + trunk, c);
  s1 += gD(pD(leg(-80) + leg(96), c.face), "paperFlat");
  const ear = bl(L, [[120, -250], [70, -276], [36, -230], [44, -150], [86, -120], [128, -160], [140, -210]]);
  s1 += lay(ear, { face: c.ear, deep: c.deep }, { f: "paperFlat" }) + gD(pD(bl(L, [[110, -236], [74, -256], [52, -220], [60, -164], [92, -142], [118, -176]]), c.earIn, ' opacity="0.5"'), "paperCut");
  s1 += gD(pD(pathL(L, [["M", 186, -170], ["Q", 226, -150, 232, -120], ["Q", 214, -146, 180, -156], ["Z"]]), "#EFE4CC"), "paperCut");
  s1 += gD(cD(...L.pt(170, -226), 5 * s, c.dark), "paperCut");
  return s1;
}

// ---------------------------------------------------------------------------
// HỘP SỌ (vẽ theo dáng chung của hộp sọ phục chế trong bảo tàng; không da, không mặt người)
/** Hộp sọ nhìn nghiêng quay phải. kind modern (vòm cao tròn, trán đứng, gờ mày nhỏ, mặt phẳng, có cằm) | neander
 *  (vòm dài thấp, búi chẩm, gờ mày to, mặt nhô, không cằm). (x, y) tâm, s = 1 ≈ dài 300. glow: "brow" | "vault" (làm sáng). */
export function skullSide(x, y, s = 1, { kind = "modern", c = F.bone, dir = 1, glow = null, dimRest = false } = {}) {
  const L = M(x, y, s, dir);
  const mod = kind === "modern";
  const cran = mod
    ? pathL(L, [["M", -120, 30], ["C", -150, -10, -140, -110, -60, -140], ["C", 10, -164, 90, -130, 104, -60], ["L", 110, -30], ["C", 120, -20, 124, 0, 116, 10], ["L", 112, 40], ["C", 110, 60, 96, 66, 84, 70], ["L", 80, 110], ["C", 76, 128, 60, 136, 40, 132], ["L", 20, 132], ["C", 0, 132, -10, 120, -14, 100], ["L", -20, 70], ["C", -60, 66, -100, 56, -120, 30], ["Z"]])
    : pathL(L, [["M", -150, 20], ["C", -176, -10, -166, -70, -120, -92], ["C", -60, -118, 30, -116, 84, -84], ["C", 110, -70, 132, -66, 136, -50], ["C", 140, -36, 132, -28, 126, -22], ["L", 136, 30], ["C", 138, 50, 126, 62, 110, 66], ["L", 104, 110], ["C", 98, 128, 80, 132, 60, 128], ["L", 30, 126], ["C", 14, 126, 6, 114, 4, 98], ["L", 0, 66], ["C", -60, 60, -120, 50, -150, 20], ["Z"]]);
  const k = (pts) => bl(L, pts);
  let out = lay(cran, dimRest && glow ? { face: dim(c.face, 0.35), deep: dim(c.deep, 0.3) } : c);
  // gờ mày
  const brow = mod ? k([[76, -64], [102, -66], [112, -48], [96, -44], [74, -50]]) : k([[70, -84], [118, -82], [140, -60], [130, -40], [96, -52], [70, -60]]);
  const vault = mod ? k([[-110, -60], [-60, -134], [20, -148], [80, -110], [40, -120], [-40, -120], [-96, -70]]) : k([[-140, -60], [-90, -100], [0, -108], [60, -90], [0, -96], [-80, -90], [-130, -50]]);
  out += gD(pD(brow, glow === "brow" ? "#FFF7DE" : c.light), "paperCut");
  out += gD(pD(vault, glow === "vault" ? "#FFF7DE" : c.light, glow === "vault" ? "" : ' opacity="0.6"'), "paperCut");
  if (glow) {
    const target = glow === "brow" ? brow : vault;
    out = gD(pD(target, T.vang_hoe_light, ' opacity="0.55" transform="translate(0 0)"'), "paperFlat") + out;
  }
  // hốc mắt, hốc mũi, lỗ tai, răng, khớp hàm
  const orbit = mod ? k([[56, -40], [90, -38], [96, -8], [76, 6], [54, -10]]) : k([[78, -40], [116, -38], [122, -6], [100, 8], [76, -8]]);
  const nose = mod ? k([[96, 4], [110, 6], [108, 36], [96, 34]]) : k([[114, 0], [130, 4], [130, 40], [114, 38]]);
  const earH = mod ? k([[-56, 22], [-44, 20], [-42, 34], [-56, 36]]) : k([[-70, 18], [-58, 16], [-56, 30], [-70, 32]]);
  out += gD(pD(orbit + nose + earH, c.hole), "paperCut");
  let teeth = "";
  const tx0 = mod ? 46 : 64, tx1 = mod ? 92 : 112, tyy = mod ? 72 : 70;
  for (let i = 0; i < 5; i++) { const tx = tx0 + ((tx1 - tx0) * i) / 5; teeth += k([[tx, tyy], [tx + 7, tyy], [tx + 8, tyy + 12], [tx + 1, tyy + 12]]); }
  out += gD(pD(teeth, c.light), "paperCut");
  // đường khớp hàm dưới (dải tối mảnh)
  out += gD(pD(mod ? k([[-14, 70], [80, 82], [82, 86], [-14, 76]]) : k([[4, 66], [104, 80], [106, 84], [4, 72]]), c.deep), "paperCut");
  // xương gò má
  out += gD(pD(mod ? k([[20, 20], [70, 16], [74, 26], [24, 32]]) : k([[30, 16], [96, 12], [100, 22], [34, 28]]), c.deep, ' opacity="0.7"'), "paperCut");
  return out;
}
/** Hộp sọ nhìn thẳng: kind modern (cao, vòm tròn) | neander (rộng, gờ mày đôi dày) | small (nhỏ, vòm thấp). s = 1 ≈ cao 260. */
export function skullFront(x, y, s = 1, { kind = "modern", c = F.bone } = {}) {
  const L = M(x, y, s, 1);
  const w = kind === "neander" ? 112 : kind === "small" ? 84 : 98;
  const top = kind === "neander" ? -128 : kind === "small" ? -96 : -140;
  const cran = pathL(L, [["M", -w, -10], ["C", -w - 6, top * 0.6, -w * 0.6, top, 0, top], ["C", w * 0.6, top, w + 6, top * 0.6, w, -10], ["C", w * 0.96, 30, w * 0.7, 50, w * 0.56, 70], ["L", w * 0.5, 104], ["C", w * 0.3, 124, -w * 0.3, 124, -w * 0.5, 104], ["L", -w * 0.56, 70], ["C", -w * 0.7, 50, -w * 0.96, 30, -w, -10], ["Z"]]);
  let out = lay(cran, c);
  out += gD(pD(bl(L, [[-w * 0.7, top * 0.7], [-w * 0.2, top * 0.95], [w * 0.3, top * 0.92], [w * 0.6, top * 0.62], [0, top * 0.78]]), c.light, ' opacity="0.6"'), "paperCut");
  if (kind === "neander") out += gD(pD(pathL(L, [["M", -w * 0.92, -20], ["C", -w * 0.6, -50, -w * 0.12, -48, 0, -30], ["C", w * 0.12, -48, w * 0.6, -50, w * 0.92, -20], ["L", w * 0.88, -4], ["C", w * 0.5, -28, w * 0.1, -26, 0, -12], ["C", -w * 0.1, -26, -w * 0.5, -28, -w * 0.88, -4], ["Z"]]), c.light), "paperCut");
  const ow = w * 0.36, oy = kind === "neander" ? 2 : -4;
  const orbit = (sx) => bl(L, [[sx - ow, oy], [sx, oy - ow * 0.62], [sx + ow, oy], [sx + ow * 0.82, oy + ow * 0.8], [sx - ow * 0.82, oy + ow * 0.8]]);
  out += gD(pD(orbit(-w * 0.44) + orbit(w * 0.44) + pl(L, [[-w * 0.12, 46], [w * 0.12, 46], [w * 0.08, 76], [-w * 0.08, 76]]), c.hole), "paperCut");
  let teeth = "";
  for (let i = 0; i < 6; i++) { const tx = -w * 0.36 + (w * 0.72 * i) / 6; teeth += pl(L, [[tx + 1, 90], [tx + w * 0.11, 90], [tx + w * 0.1, 104], [tx + 2, 104]]); }
  out += gD(pD(teeth, c.light), "paperCut");
  out += gD(pD(bl(L, [[-w * 0.95, 24], [-w * 0.62, 30], [-w * 0.6, 40], [-w * 0.92, 36]]) + bl(L, [[w * 0.95, 24], [w * 0.62, 30], [w * 0.6, 40], [w * 0.92, 36]]), c.deep, ' opacity="0.7"'), "paperCut");
  return out;
}
/** Dấu chân trần (nhìn từ trên): gót, lòng, ngón. (x, y) tâm, L dài, rot độ (0 = mũi chân lên trên). */
export function footprint(x, y, Lh, { rot = 0, c = F.ash, flip = false } = {}) {
  const k = Lh / 100, sx = flip ? -1 : 1;
  const sole = `M${-14} 46 C${-24} 30 ${-20} 0 ${-18} -14 C${-16} -30 ${-6} -38 ${8} -36 C${22} -34 ${24} -16 ${18} 4 C${12} 24 ${14} 40 ${6} 48 C${0} 54 ${-10} 52 ${-14} 46 Z`;
  let toes = "";
  const tp = [[-12, -50, 8], [0, -54, 6], [9, -52, 5.2], [16, -47, 4.6], [21, -40, 4]];
  for (const [a, b, r] of tp) toes += `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 1.2}"/>`;
  const inner = `<path d="${sole}"/>${toes}`;
  const t = `translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${r2(sx * k)} ${r2(k)})`;
  return gD(`<g transform="${t}" fill="${c.light}" opacity="0.7"><g transform="translate(1.5 2.5)">${inner}</g></g>`, "paperCut")
    + gD(`<g transform="${t}" fill="${c.print}">${inner}</g>`, "paperCut");
}
/** Hai hàng dấu chân đi song song theo phương rot (độ). */
export function trackway(x0, y0, rot, n, gap, Lh, { c = F.ash, small = null } = {}) {
  let s = "";
  const a = ((rot - 90) * Math.PI) / 180;
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    const px = x0 + Math.cos(a) * gap * i + Math.cos(a + Math.PI / 2) * side * Lh * 0.18;
    const py = y0 + Math.sin(a) * gap * i + Math.sin(a + Math.PI / 2) * side * Lh * 0.18;
    s += footprint(px, py, Lh, { rot, c, flip: side > 0 });
  }
  return s;
}

// ---------------------------------------------------------------------------
// CÔNG CỤ ĐÁ, XƯƠNG, GỐM
/** Mặt ghè: các mảng đa giác sáng/tối trong một vùng, (cx, cy) tâm, r bán kính, n mảnh. */
function scars(cx, cy, rx, ry, n, c, seed = 3, rot = 0) {
  const rand = rng(seed);
  let a = "", b = "";
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + rand() * 0.4, rr = 0.35 + rand() * 0.45;
    const px = cx + Math.cos(ang) * rx * rr, py = cy + Math.sin(ang) * ry * rr;
    const sz = Math.min(rx, ry) * (0.3 + rand() * 0.25);
    const pts = [];
    for (let k = 0; k < 5; k++) { const aa = (k / 5) * Math.PI * 2 + rand() * 0.5; pts.push([px + Math.cos(aa) * sz * (0.7 + rand() * 0.5), py + Math.sin(aa) * sz * 0.8 * (0.7 + rand() * 0.5)]); }
    if (i % 2) a += poly(pts); else b += poly(pts);
  }
  return gD(pD(a, c.light, ' opacity="0.8"') + pD(b, c.deep, ' opacity="0.55"'), "paperCut");
}
const rotG = (x, y, rot, inner) => `<g transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})">${inner}</g>`;
/** Cuội ghè vài nhát ở một đầu (công cụ đá đầu tiên). (x, y) tâm, w rộng. */
export function chopper(x, y, w, { c = F.pebble, rot = 0, seed = 4 } = {}) {
  const h = w * 0.72;
  const d = `M${x - w / 2} ${y} C${x - w / 2} ${y - h * 0.62} ${x + w * 0.1} ${y - h * 0.6} ${x + w * 0.36} ${y - h * 0.34} L${x + w * 0.5} ${y - h * 0.08} L${x + w * 0.44} ${y + h * 0.1} L${x + w * 0.5} ${y + h * 0.26} C${x + w * 0.2} ${y + h * 0.56} ${x - w / 2} ${y + h * 0.5} ${x - w / 2} ${y} Z`;
  let s = lay(d, c);
  // mặt ghè ở đầu phải: mảng sáng có cạnh
  const r = rng(seed);
  let sc = "";
  for (let i = 0; i < 4; i++) { const py = y - h * 0.3 + i * h * 0.18; sc += poly([[x + w * 0.22, py], [x + w * 0.46 - r() * 6, py - h * 0.06], [x + w * 0.48, py + h * 0.12], [x + w * 0.26, py + h * 0.14]]); }
  s += gD(pD(sc, mix(c.light, "#FFFFFF", 0.25)), "paperCut") + gD(pD(poly([[x + w * 0.3, y - h * 0.32], [x + w * 0.36, y - h * 0.34], [x + w * 0.42, y + h * 0.3], [x + w * 0.36, y + h * 0.32]]), c.deep, ' opacity="0.5"'), "paperCut");
  s += gD(pD(`M${x - w * 0.36} ${y - h * 0.18} C${x - w * 0.2} ${y - h * 0.42} ${x} ${y - h * 0.4} ${x + w * 0.1} ${y - h * 0.3} C${x - w * 0.1} ${y - h * 0.28} ${x - w * 0.26} ${y - h * 0.16} ${x - w * 0.36} ${y - h * 0.08} Z`, c.light, ' opacity="0.7"'), "paperCut");
  return rotG(x, y, rot, s);
}
/** Rìu tay hình giọt nước, đẽo hai mặt (mảng ghè lõm đều). (x, y) tâm, h cao (đầu nhọn lên trên khi rot 0). */
let axeN = 0;
export function handAxe(x, y, h, { c = F.flintWarm, rot = 0, seed = 6, sym = true } = {}) {
  const w = h * 0.62;
  const d = `M${x} ${y - h / 2} C${x + w * 0.32} ${y - h * 0.3} ${x + w / 2} ${y + h * 0.12} ${x + w * 0.42} ${y + h * 0.3} C${x + w * 0.3} ${y + h * 0.5} ${x - w * 0.3} ${y + h * 0.5} ${x - w * 0.42} ${y + h * 0.3} C${x - w / 2} ${y + h * 0.12} ${x - w * 0.32} ${y - h * 0.3} ${x} ${y - h / 2} Z`;
  let s = lay(d, c);
  // mảng ghè đối xứng hai bên sống giữa
  let a = "", b = "";
  const rows = 6;
  for (let i = 0; i < rows; i++) {
    const t = i / rows, py = y - h * 0.38 + t * h * 0.74;
    const half = (w / 2) * Math.sin(Math.PI * (0.18 + t * 0.7)) * 0.92;
    const ph = h * 0.11;
    const left = poly([[x - 3, py], [x - half, py - ph * 0.3], [x - half * 0.92, py + ph * 0.7], [x - 4, py + ph * 0.9]]);
    const right = poly([[x + 3, py + (sym ? 0 : ph * 0.3)], [x + half, py - ph * 0.3], [x + half * 0.92, py + ph * 0.7], [x + 4, py + ph * 0.9]]);
    if (i % 2) { a += left; b += right; } else { b += left; a += right; }
  }
  // mảng ghè cắt gọn trong viền đá (SK-108 sửa: trước đây mép mảng lòi ra ngoài giọt nước)
  const cid = `axe${++axeN}`;
  s += `<defs><clipPath id="${cid}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${cid})">`;
  s += gD(pD(a, c.light, ' opacity="0.85"') + pD(b, c.deep, ' opacity="0.45"'), "paperCut");
  s += gD(pD(`M${x - 3} ${y - h * 0.44} L${x + 3} ${y - h * 0.44} L${x + 4} ${y + h * 0.4} L${x - 4} ${y + h * 0.4} Z`, c.deep, ' opacity="0.35"'), "paperCut");
  s += `</g>`;
  return rotG(x, y, rot, s);
}
/** Mũi nhọn đá mỏng hình lá, cạnh sắc. (x, y) tâm, h dài. */
export function stonePoint(x, y, h, { c = F.flintBlue, rot = 0, seed = 8 } = {}) {
  const w = h * 0.36;
  const d = `M${x} ${y - h / 2} C${x + w * 0.5} ${y - h * 0.2} ${x + w * 0.56} ${y + h * 0.2} ${x + w * 0.18} ${y + h * 0.46} L${x} ${y + h / 2} L${x - w * 0.18} ${y + h * 0.46} C${x - w * 0.56} ${y + h * 0.2} ${x - w * 0.5} ${y - h * 0.2} ${x} ${y - h / 2} Z`;
  let s = lay(d, c);
  let a = "", b = "";
  for (let i = 0; i < 8; i++) {
    const t = i / 8, py = y - h * 0.42 + t * h * 0.84, half = (w / 2) * Math.sin(Math.PI * (0.08 + t * 0.86)) * 0.95;
    const L1 = poly([[x - 2, py], [x - half, py - h * 0.02], [x - half * 0.9, py + h * 0.07], [x - 2, py + h * 0.09]]);
    const R1 = poly([[x + 2, py + h * 0.03], [x + half, py], [x + half * 0.9, py + h * 0.09], [x + 2, py + h * 0.1]]);
    if (i % 2) { a += L1; b += R1; } else { b += L1; a += R1; }
  }
  s += gD(pD(a, c.light, ' opacity="0.85"') + pD(b, c.deep, ' opacity="0.4"'), "paperCut");
  return rotG(x, y, rot, s);
}
/** Kim xương mảnh màu ngà có lỗ xâu ở đầu. (x, y) tâm, Lh dài, rot độ (0 = nằm ngang). bg = màu nền để khoét lỗ. */
export function boneNeedle(x, y, Lh, { c = F.bone, rot = 0, bg = F.cream } = {}) {
  const w = Lh * 0.05;
  const d = `M${x - Lh / 2} ${y} C${x - Lh * 0.4} ${y - w * 0.6} ${x + Lh * 0.36} ${y - w} ${x + Lh * 0.46} ${y - w * 0.8} C${x + Lh * 0.52} ${y - w * 0.4} ${x + Lh * 0.52} ${y + w * 0.4} ${x + Lh * 0.46} ${y + w * 0.8} C${x + Lh * 0.36} ${y + w} ${x - Lh * 0.4} ${y + w * 0.6} ${x - Lh / 2} ${y} Z`;
  let s = lay(d, c, { f: "paperFlat" });
  s += gD(ell(x + Lh * 0.42, y, w * 0.9, w * 0.34, bg), "paperCut");
  s += gD(pD(`M${x - Lh * 0.3} ${y - w * 0.3} L${x + Lh * 0.3} ${y - w * 0.55} L${x + Lh * 0.3} ${y - w * 0.3} L${x - Lh * 0.3} ${y - w * 0.1} Z`, c.light), "paperCut");
  return rotG(x, y, rot, s);
}
/** Nồi đất nung đáy tròn, miệng hơi sứt. (x, y) tâm, w rộng. */
export function clayPot(x, y, w, { c = F.clay } = {}) {
  const h = w * 0.86;
  const d = `M${x - w * 0.34} ${y - h * 0.46} L${x - w * 0.12} ${y - h * 0.46} L${x - w * 0.06} ${y - h * 0.4} L${x + w * 0.02} ${y - h * 0.47} L${x + w * 0.34} ${y - h * 0.46} C${x + w * 0.32} ${y - h * 0.36} ${x + w * 0.5} ${y - h * 0.2} ${x + w * 0.5} ${y + h * 0.04} C${x + w * 0.5} ${y + h * 0.34} ${x + w * 0.26} ${y + h * 0.54} ${x} ${y + h * 0.54} C${x - w * 0.26} ${y + h * 0.54} ${x - w * 0.5} ${y + h * 0.34} ${x - w * 0.5} ${y + h * 0.04} C${x - w * 0.5} ${y - h * 0.2} ${x - w * 0.32} ${y - h * 0.36} ${x - w * 0.34} ${y - h * 0.46} Z`;
  let s = lay(d, c);
  s += gD(ell(x, y - h * 0.46, w * 0.34, h * 0.05, c.deep), "paperCut");
  s += gD(pD(`M${x - w * 0.36} ${y - h * 0.1} C${x - w * 0.3} ${y - h * 0.3} ${x - w * 0.16} ${y - h * 0.34} ${x - w * 0.1} ${y - h * 0.34} C${x - w * 0.2} ${y - h * 0.2} ${x - w * 0.26} ${y} ${x - w * 0.28} ${y + h * 0.16} Z`, c.light, ' opacity="0.6"'), "paperCut");
  // vân đất nung: hai dải ngang nhạt
  s += gD(pD(`M${x - w * 0.46} ${y - h * 0.12} C${x - w * 0.2} ${y - h * 0.06} ${x + w * 0.2} ${y - h * 0.06} ${x + w * 0.46} ${y - h * 0.12} L${x + w * 0.47} ${y - h * 0.08} C${x + w * 0.2} ${y - h * 0.02} ${x - w * 0.2} ${y - h * 0.02} ${x - w * 0.47} ${y - h * 0.08} Z`, c.deep, ' opacity="0.45"'), "paperCut");
  return s;
}
/** Mảnh đá vụn rải: n mảnh đa giác nhỏ quanh (x, y). */
export function flakesBits(x, y, rx, ry, n, { c = F.flint, seed = 9, sz = 14 } = {}) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const px = x + (rand() - 0.5) * 2 * rx, py = y + (rand() - 0.5) * 2 * ry, r = sz * (0.6 + rand() * 0.7);
    const pts = [];
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + rand() * 0.8; pts.push([px + Math.cos(a) * r, py + Math.sin(a) * r * 0.6]); }
    s += poly(pts);
  }
  return gD(pD(s, c.deep), "paperFlat") + gD(`<g transform="translate(-1 -2)">${pD(s, c.face)}</g>`, "paperCut");
}

// ---------------------------------------------------------------------------
// CƠ QUAN (dạng giản lược, không mạch máu chi tiết) + MŨ BẢO HIỂM
export function brain(x, y, r, { c = F.brain } = {}) {
  const d = `M${x - r} ${y + r * 0.1} C${x - r * 1.04} ${y - r * 0.6} ${x - r * 0.4} ${y - r * 0.9} ${x + r * 0.1} ${y - r * 0.82} C${x + r * 0.7} ${y - r * 0.76} ${x + r * 1.04} ${y - r * 0.3} ${x + r} ${y + r * 0.14} C${x + r * 0.96} ${y + r * 0.46} ${x + r * 0.6} ${y + r * 0.56} ${x + r * 0.2} ${y + r * 0.5} C${x - r * 0.2} ${y + r * 0.6} ${x - r * 0.9} ${y + r * 0.6} ${x - r} ${y + r * 0.1} Z`;
  let s = lay(d, c);
  // nếp cuộn: dải cong sẫm
  let f = "";
  const folds = [[-0.7, -0.3, -0.2, -0.6], [-0.3, 0.1, 0.3, -0.5], [0.1, -0.1, 0.7, -0.3], [-0.6, 0.25, 0, 0.2], [0.2, 0.3, 0.8, 0.1], [-0.2, -0.65, 0.4, -0.7]];
  for (const [a, b, cc, dd] of folds) f += `M${x + r * a} ${y + r * b} Q${x + r * (a + cc) / 2} ${y + r * (Math.min(b, dd) - 0.22)} ${x + r * cc} ${y + r * dd} Q${x + r * (a + cc) / 2} ${y + r * (Math.min(b, dd) - 0.12)} ${x + r * a} ${y + r * b} Z `;
  s += gD(pD(f, c.deep, ' opacity="0.7"'), "paperCut");
  // tiểu não, thân não
  s += lay(`M${x + r * 0.3} ${y + r * 0.48} C${x + r * 0.5} ${y + r * 0.8} ${x + r * 0.9} ${y + r * 0.7} ${x + r * 0.86} ${y + r * 0.36} Z`, { face: c.light, deep: c.deep }, { f: "paperFlat" });
  s += gD(pD(`M${x + r * 0.12} ${y + r * 0.5} L${x + r * 0.28} ${y + r * 0.5} L${x + r * 0.3} ${y + r * 0.9} L${x + r * 0.16} ${y + r * 0.9} Z`, c.deep), "paperFlat");
  return s;
}
export function heart(x, y, r, { c = F.heartC } = {}) {
  const d = `M${x - r * 0.1} ${y - r * 0.6} C${x - r * 0.7} ${y - r * 0.7} ${x - r * 0.9} ${y - r * 0.1} ${x - r * 0.6} ${y + r * 0.3} C${x - r * 0.4} ${y + r * 0.6} ${x} ${y + r * 0.9} ${x + r * 0.2} ${y + r * 0.9} C${x + r * 0.5} ${y + r * 0.6} ${x + r * 0.8} ${y + r * 0.1} ${x + r * 0.6} ${y - r * 0.4} C${x + r * 0.4} ${y - r * 0.7} ${x + r * 0.1} ${y - r * 0.7} ${x - r * 0.1} ${y - r * 0.6} Z`;
  let s = lay(d, c);
  // mạch lớn phía trên: ống cong giản lược
  s += lay(`M${x - r * 0.2} ${y - r * 0.6} C${x - r * 0.24} ${y - r * 1.0} ${x + r * 0.3} ${y - r * 1.08} ${x + r * 0.4} ${y - r * 0.8} L${x + r * 0.26} ${y - r * 0.76} C${x + r * 0.2} ${y - r * 0.9} ${x - r * 0.02} ${y - r * 0.9} ${x} ${y - r * 0.56} Z`, { face: c.light, deep: c.deep }, { f: "paperFlat" });
  s += gD(pD(`M${x - r * 0.3} ${y - r * 0.3} C${x - r * 0.1} ${y} ${x + r * 0.05} ${y + r * 0.4} ${x + r * 0.2} ${y + r * 0.8} L${x + r * 0.12} ${y + r * 0.82} C${x - r * 0.04} ${y + r * 0.42} ${x - r * 0.2} ${y} ${x - r * 0.38} ${y - r * 0.26} Z`, c.deep, ' opacity="0.6"'), "paperCut");
  return s;
}
export function lungs(x, y, r, { c = F.lung } = {}) {
  const lobe = (sx) => `M${x + sx * r * 0.12} ${y - r * 0.6} C${x + sx * r * 0.5} ${y - r * 0.9} ${x + sx * r * 0.9} ${y - r * 0.2} ${x + sx * r * 0.86} ${y + r * 0.5} C${x + sx * r * 0.8} ${y + r * 0.8} ${x + sx * r * 0.3} ${y + r * 0.8} ${x + sx * r * 0.14} ${y + r * 0.6} Z`;
  let s = lay(lobe(-1), c) + lay(lobe(1), c);
  s += gD(pD(`M${x - r * 0.05} ${y - r * 1.0} L${x + r * 0.05} ${y - r * 1.0} L${x + r * 0.06} ${y - r * 0.5} L${x - r * 0.06} ${y - r * 0.5} Z M${x - r * 0.04} ${y - r * 0.56} L${x - r * 0.2} ${y - r * 0.3} L${x - r * 0.15} ${y - r * 0.27} L${x} ${y - r * 0.48} Z M${x + r * 0.04} ${y - r * 0.56} L${x + r * 0.2} ${y - r * 0.3} L${x + r * 0.15} ${y - r * 0.27} L${x} ${y - r * 0.48} Z`, c.deep), "paperFlat");
  s += gD(pD(lobe(-1).replace(/0\.86/g, "0.6"), c.light, ' opacity="0.45"') + pD(lobe(1).replace(/0\.86/g, "0.6"), c.light, ' opacity="0.45"'), "paperCut");
  return s;
}
export function stomach(x, y, r, { c = F.stomachC } = {}) {
  const d = `M${x - r * 0.3} ${y - r * 0.8} L${x - r * 0.1} ${y - r * 0.8} C${x - r * 0.06} ${y - r * 0.5} ${x + r * 0.2} ${y - r * 0.5} ${x + r * 0.5} ${y - r * 0.4} C${x + r * 0.9} ${y - r * 0.2} ${x + r * 0.9} ${y + r * 0.5} ${x + r * 0.4} ${y + r * 0.66} C${x} ${y + r * 0.8} ${x - r * 0.5} ${y + r * 0.6} ${x - r * 0.62} ${y + r * 0.66} L${x - r * 0.66} ${y + r * 0.5} C${x - r * 0.3} ${y + r * 0.44} ${x - r * 0.1} ${y + r * 0.3} ${x - r * 0.2} ${y} C${x - r * 0.3} ${y - r * 0.3} ${x - r * 0.34} ${y - r * 0.6} ${x - r * 0.3} ${y - r * 0.8} Z`;
  let s = lay(d, c);
  s += gD(pD(`M${x + r * 0.1} ${y - r * 0.3} C${x + r * 0.5} ${y - r * 0.3} ${x + r * 0.7} ${y} ${x + r * 0.6} ${y + r * 0.3} C${x + r * 0.5} ${y} ${x + r * 0.3} ${y - r * 0.18} ${x + r * 0.1} ${y - r * 0.2} Z`, c.light, ' opacity="0.6"'), "paperCut");
  return s;
}
/** Mũ bảo hiểm xe đạp trơn nhìn nghiêng: vỏ vòm gỉ đồng, khe thông gió sẫm, lót kem, không nhãn. (x, y) đáy giữa, w rộng. */
export function helmet(x, y, w, { c = F.helmetC } = {}) {
  const h = w * 0.56;
  const d = `M${x - w / 2} ${y} C${x - w / 2} ${y - h * 0.9} ${x - w * 0.1} ${y - h * 1.04} ${x + w * 0.12} ${y - h} C${x + w * 0.4} ${y - h * 0.94} ${x + w * 0.56} ${y - h * 0.5} ${x + w * 0.5} ${y - h * 0.12} L${x + w * 0.56} ${y} Z`;
  let s = gD(pD(`M${x - w * 0.48} ${y} L${x + w * 0.54} ${y} L${x + w * 0.5} ${y + h * 0.08} L${x - w * 0.46} ${y + h * 0.08} Z`, "#EFE3C8"), "paperFlat");
  s += lay(d, c);
  let v = "";
  for (let i = 0; i < 4; i++) { const vx = x - w * 0.3 + i * w * 0.2; v += `M${vx} ${y - h * (0.62 + (i === 1 || i === 2 ? 0.18 : 0))} C${vx + w * 0.04} ${y - h * 0.78} ${vx + w * 0.12} ${y - h * 0.76} ${vx + w * 0.12} ${y - h * 0.6} L${vx + w * 0.1} ${y - h * 0.4} C${vx + w * 0.06} ${y - h * 0.46} ${vx + w * 0.02} ${y - h * 0.46} ${vx} ${y - h * 0.4} Z `; }
  s += gD(pD(v, c.vent), "paperCut");
  s += gD(pD(`M${x - w * 0.42} ${y - h * 0.5} C${x - w * 0.3} ${y - h * 0.86} ${x} ${y - h * 0.96} ${x + w * 0.1} ${y - h * 0.94} C${x - w * 0.1} ${y - h * 0.86} ${x - w * 0.3} ${y - h * 0.7} ${x - w * 0.38} ${y - h * 0.4} Z`, c.light, ' opacity="0.6"'), "paperCut");
  return s;
}
