// SK-104 (designer 2, 03/12, lượt 7): mẫu giấy cắt riêng cho bài 5–7 của Scientist #3 "Trái Đất chuyển động"
// (bai5.mjs, bai6.mjs, bai7.mjs). Bộ màu lớp LY, lớp trầm tích SED, sedLayers, volcano, lavaStream, roundWin, card,
// máy xuất run: import từ kit14.mjs (designer 1), không sửa file đó.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp giấy chồng
// và bóng giấy (paperE / paperFlat / paperCut / paperLift, nướng sẵn khi xuất JPEG). Máy xuất chặn stroke/gradient/text.
// Mẫu chung bài 5–7 (ghi ở SK-104 "Kết quả designer bài 5–7"):
//   faultBlock  khối vỏ Trái Đất nhìn chéo từ trên, đứt gãy chạy dọc giữa (theo chiều sâu), một hàng cây nhỏ đều nhau
//               chạy ngang qua đứt gãy. state: straight | bend (amp, width) | slip | push | shake | melt | faded | waves
//   quakeField  vùng đồi nhìn từ trên (cỏ, rừng thưa, không nhà): chấm đỏ tâm chấn, vòng giấy kem mờ dần, sao vàng tuỳ chọn
//   quakeSection mặt cắt vỏ (lớp nâu đậm dần xuống dưới), đốm trượt vàng cam, vòng kem lan ra, chấm đỏ trên mặt đất
//   bookScene   bàn gỗ nhìn ngang: sách bìa cứng chàm, dây trắng, dây chun vàng nhạt (đầu chun "treo"), không vẽ tay
//   grains      mặt đá ghép từ hạt góc cạnh (hoa cương: hồng, trắng, xám trong, đen); lattice: lưới hạt hai màu
//   quartz, saltCube, lens, graniteLump, stripedRock, bandedRock, obsidian, fineRock, star5, rainCloud, magmaPocket
// Chạy:  node design/illustrations/trai-dat-chuyen-dong/bai5.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, T, C, LY, SED, SC, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob,
  sedLayers, foldSine, volcano, lavaStream, steamWisp, roundWin, card, ghost, fades, uid, dayCloud, sunSky, bandBetween,
  wobble, seaBand, skyBand, rockChunk, dim, run,
} from "./kit14.mjs";

export * from "./kit14.mjs";

// ---------------------------------------------------------------------------
// Màu thêm (token style E pha màu đất, đá, cỏ tự nhiên dịu)
export const M = {
  grass: "#9DBA6E", grassDeep: "#7E9F55", grassDark: "#5F8445", grassLight: "#B5CC88",
  forest: "#4F7A38", forestDeep: "#3E6430", forestLight: "#6F9A45",
  hill: "#8FB063", hillLight: "#A9C47E",
  // mặt trước khối vỏ: nâu đất đậm dần xuống dưới (vỏ lục địa LY.crust làm lớp trên)
  rock: [LY.crust.face, "#B48C62", "#9C7650", "#82603F"],
  rockSide: ["#AE8B62", "#9A774F", "#846443", "#6C4F34"],
  crack: "#4E3E30",
  ring: "#FBF3DC", // vòng sóng: giấy kem
  focus: "#F2B24A", focusCore: "#FBE3A0", // chỗ trượt: vàng cam sáng
  epi: T.do_son, epiDeep: "#6E2216", // tâm chấn: đỏ son
  star: T.vang_hoe, starDeep: T.vang_hoe_deep, starLight: "#F4D27A",
  trunk: "#6E4D31", leaf: "#6F9A45", leafDeep: "#4F7A38", leafLight: "#8FB45E",
  // sách thí nghiệm
  book: T.cham, bookDeep: T.cham_deep, bookLight: "#4F6E8E", pages: "#F3ECDC", pagesShade: "#DCD2BC",
  stringW: "#FBF8F1", stringShade: "#DCD5C6",
  band: "#F0C873", bandDeep: "#D9A743",
  wall: "#EFE5CF", wallDeep: "#DED0B0", table: "#C99A68", tableDeep: "#A97B4E", tableLight: "#D9B07E",
  // khoáng vật, đá
  pink: "#D99A84", pinkDeep: "#B97A66", white: "#F2ECE0", whiteDeep: "#D6CDBB", clear: "#BFC3BE", clearDeep: "#9EA39E",
  black: "#34302C", blackDeep: "#1F1C1A", granite: "#C9BFB3",
  quartz: "#DCE3E0", quartzDeep: "#AFBDB9", quartzLight: "#F6F9F7", quartzMid: "#C6D1CD",
  salt: "#F4F2EC", saltDeep: "#D3D0C6", saltMid: "#E6E3DA",
  pA: "#9DB88E", pADeep: "#7A9A6C", pB: "#B8A9CF", pBDeep: "#9585B0", // hạt muối: xanh rêu nhạt, tím nhạt
  pC: "#A9BDB8", pCDeep: "#86A09A", pD: "#EDE3CB", pDDeep: "#CFC2A3", // hạt thạch anh: xám ngọc, kem
  basalt: "#4A4744", basaltDeep: "#34312F", basaltSpeck: "#6A6662",
  obsidian: "#1F1D1E", obsidianMid: "#2E2B2D", obsidianLight: "#5C5860",
  mud: ["#8A6A4A", "#73573C", "#9C7C58"],
  water: LY.sea.face, waterDeep: LY.sea.deep, waterLight: LY.sea.light,
  steam: "#F4F1EA",
  cloud: "#B9B8B4", cloudDeep: "#9C9B97", cloudLight: "#D3D2CE", rain: "#8DBBD3",
  ice: "#EAF2F4", iceDeep: "#C5D6DA",
  moss: "#6F9A45", mossDeep: "#557A33", mossLight: "#8FB45E",
  warm: "#D9895E", warmDeep: "#C2653E", // ánh đỏ cam ấm dưới sâu (manti, LY.mantle.light)
  meta: ["#E8E4DC", "#9E9A94", "#C9C4BB", "#7D7973"], // dải đá biến chất: trắng, xám
  soil: "#8A6544", soilDeep: "#6B4A2E", soilLight: "#A47D52", root: "#D8C3A0",
  stone: "#9A968F", stoneDeep: "#76726C", stoneLight: "#BDB9B2",
  river: "#6FA3C4", riverDeep: "#5089AE",
  sand: "#E3CB94", sandDeep: "#C9AE74",
};

// ---------------------------------------------------------------------------
// Hình nhỏ
/** Ngôi sao năm cánh vàng hoè (đánh dấu chỗ trên sơ đồ). r = bán kính ngoài. */
export function star5(x, y, r) {
  const pts = (k, dx = 0, dy = 0) => Array.from({ length: 10 }, (_, i) => at(x + dx, y + dy, i % 2 ? r * k * 0.45 : r * k, -90 + i * 36));
  return gD(pD(poly(pts(1.1, 2, 3)), M.starDeep), "paperE") + gD(pD(poly(pts(1)), M.star), "paperFlat") + gD(pD(poly(pts(0.45, -r * 0.12, -r * 0.12)), M.starLight, ' opacity="0.8"'), "paperCut");
}
/** Chấm đỏ tâm chấn. */
export const epiDot = (x, y, r = 14) => gD(cD(x + 2, y + 3, r * 1.12, M.epiDeep), "paperE") + gD(cD(x, y, r, M.epi), "paperFlat") + gD(cD(x - r * 0.3, y - r * 0.3, r * 0.35, "#C9584A"), "paperCut");
/** Đốm vàng cam sáng (chỗ đá trượt / tâm sóng). */
export function focusSpot(x, y, r) {
  return gD(cD(x, y, r * 1.9, M.focus, ' opacity="0.28"'), "paperCut") + gD(cD(x, y, r * 1.35, M.focus, ' opacity="0.5"'), "paperCut") +
    gD(cD(x, y, r, M.focus), "paperFlat") + gD(cD(x - r * 0.2, y - r * 0.2, r * 0.5, M.focusCore), "paperCut");
}
/** Vành tròn đặc (giấy cắt hình nhẫn) tâm (x, y), bán kính r, bề dày w; sx/sy = co giãn elip; op = độ mờ. */
export function annulus(x, y, r, w, col, { sx = 1, sy = 1, op = 1, rot = 0 } = {}) {
  const ro = r, ri = Math.max(0.5, r - w);
  const d = `M${r2(x - ro * sx)} ${r2(y)} A${r2(ro * sx)} ${r2(ro * sy)} 0 1 0 ${r2(x + ro * sx)} ${r2(y)} A${r2(ro * sx)} ${r2(ro * sy)} 0 1 0 ${r2(x - ro * sx)} ${r2(y)} Z M${r2(x - ri * sx)} ${r2(y)} A${r2(ri * sx)} ${r2(ri * sy)} 0 1 1 ${r2(x + ri * sx)} ${r2(y)} A${r2(ri * sx)} ${r2(ri * sy)} 0 1 1 ${r2(x - ri * sx)} ${r2(y)} Z`;
  const tf = rot ? ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"` : "";
  return pD(d, col, ` fill-rule="evenodd" opacity="${r2(op)}"${tf}`);
}
/** Cây nhỏ tròn (hàng cây trên khối): thân + tán hai lớp + mảnh sáng. (x, y) = gốc; s = cao. */
export function tree(x, y, s, { lean = 0 } = {}) {
  const tf = lean ? ` transform="rotate(${r2(lean)} ${r2(x)} ${r2(y)})"` : "";
  const tw = s * 0.11, R = s * 0.34, cy = y - s * 0.62;
  const trunk = poly([[x - tw, y], [x + tw, y], [x + tw * 0.7, y - s * 0.45], [x - tw * 0.7, y - s * 0.45]]);
  return gD(`<g${tf}>${pD(trunk, M.trunk)}${cD(x + R * 0.12, cy + R * 0.12, R * 1.02, M.leafDeep)}</g>`, "paperFlat") +
    gD(`<g${tf}>${cD(x, cy, R, M.leaf)}${cD(x - R * 0.32, cy - R * 0.3, R * 0.42, M.leafLight)}</g>`, "paperCut");
}
/** Mây xám có mưa: cụm tròn ba lớp + vệt mưa (viên thuôn xanh nhạt nghiêng). */
export function rainCloud(cx, cy, w, { rain = true, seed = 5, drops = 9, len = 1 } = {}) {
  const rand = rng(seed);
  let back = "", mid = "", front = "", r = "";
  const puffs = [[-0.36, 0.06, 0.24], [-0.12, -0.12, 0.3], [0.16, -0.08, 0.27], [0.38, 0.06, 0.22], [0, 0.1, 0.3]];
  for (const [px, py, pr] of puffs) {
    back += cD(cx + px * w + 4, cy + py * w + 5, pr * w, M.cloudDeep);
    mid += cD(cx + px * w, cy + py * w, pr * w * 0.96, M.cloud);
  }
  front += cD(cx - w * 0.14, cy - w * 0.16, w * 0.14, M.cloudLight) + cD(cx + w * 0.12, cy - w * 0.12, w * 0.1, M.cloudLight);
  if (rain) {
    for (let i = 0; i < drops; i++) {
      const x = cx - w * 0.42 + (w * 0.84 * (i + 0.5)) / drops + (rand() - 0.5) * 8, y = cy + w * 0.3 + rand() * w * 0.25;
      const l = w * (0.1 + rand() * 0.06) * len, d = l * 0.18;
      r += pD(`M${r2(x)} ${r2(y)} L${r2(x + d + 2.5)} ${r2(y)} L${r2(x - d + 2.5)} ${r2(y + l)} L${r2(x - d - 2.5)} ${r2(y + l)} Z`, M.rain);
    }
  }
  return (rain ? gD(r, "paperFlat") : "") + gD(back, "paperE") + gD(mid, "paperFlat") + gD(front, "paperCut", ' opacity="0.9"');
}
/** Túi mác-ma: giọt cam đỏ phát sáng, quầng mờ, mảnh sáng. */
export function magmaPocket(cx, cy, rx, ry, { halo = true } = {}) {
  const drop = (k, dx = 0, dy = 0) => {
    const x = cx + dx, y = cy + dy, a = rx * k, b = ry * k;
    return `M${r2(x)} ${r2(y - b * 1.2)} C${r2(x + a * 0.55)} ${r2(y - b * 0.9)} ${r2(x + a)} ${r2(y - b * 0.3)} ${r2(x + a)} ${r2(y + b * 0.2)} C${r2(x + a)} ${r2(y + b)} ${r2(x - a)} ${r2(y + b)} ${r2(x - a)} ${r2(y + b * 0.2)} C${r2(x - a)} ${r2(y - b * 0.3)} ${r2(x - a * 0.55)} ${r2(y - b * 0.9)} ${r2(x)} ${r2(y - b * 1.2)} Z`;
  };
  let s = halo ? gD(pD(drop(1.5), LY.magma.light, ' opacity="0.3"'), "paperCut") : "";
  s += gD(pD(drop(1.04, 2, 4), LY.magma.deep), "paperE") + gD(pD(drop(0.94), LY.magma.face), "paperFlat");
  s += gD(ell(cx - rx * 0.25, cy - ry * 0.05, rx * 0.32, ry * 0.3, LY.magma.light), "paperCut") + gD(ell(cx - rx * 0.32, cy - ry * 0.15, rx * 0.12, ry * 0.1, "#FBD9A8"), "paperCut");
  return s;
}
/** Cung nhẫn (một đoạn vành tròn) từ góc a0 tới a1 (độ, 0 = phải, chiều kim đồng hồ). */
export function arcBand(cx, cy, r, w, a0, a1, col, extra = "") {
  const [ax, ay] = at(cx, cy, r, a0), [bx, by] = at(cx, cy, r, a1), [cx2, cy2] = at(cx, cy, r - w, a1), [dx2, dy2] = at(cx, cy, r - w, a0);
  const big = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return pD(`M${r2(ax)} ${r2(ay)} A${r2(r)} ${r2(r)} 0 ${big} 1 ${r2(bx)} ${r2(by)} L${r2(cx2)} ${r2(cy2)} A${r2(r - w)} ${r2(r - w)} 0 ${big} 0 ${r2(dx2)} ${r2(dy2)} Z`, col, extra);
}
/** Kính lúp mờ ở góc thẻ: đĩa sáng trong mờ + vành giấy lõm trong mờ (gợi "phóng to"). */
export function lens(x, y, r) {
  return gD(cD(x, y, r, "#FFFFFF", ' opacity="0.22"') + annulus(x, y, r + 8, 12, T.giay_lom_deep, { op: 0.55 }), "paperCut");
}

// ---------------------------------------------------------------------------
/**
 * Khối vỏ Trái Đất nhìn chéo (mẫu faultBlock). (cx, cy) = giữa khối; bw = bề ngang; tỉ lệ sâu/dày theo bw.
 * Mặt trên phủ cỏ; đứt gãy chạy theo chiều sâu ở giữa (u = 0.5); hàng cây ngang qua (u: 0 → 1, v ≈ 0.5).
 * state:
 *   straight  hàng cây thẳng, đứt gãy là vết nứt mảnh
 *   bend      hàng cây cong chữ S quanh đứt gãy (amp = độ lệch xa đứt gãy theo v; width = độ rộng chỗ cong)
 *   slip      hai nửa khối lệch nhau dọc đứt gãy, hàng cây thẳng nhưng bị cắt lệch; glow = vệt sáng dọc đứt gãy
 *   push      hàng cây thẳng, mỗi nửa có bản mờ lệch về hai phía ngược nhau (đang bị đẩy)
 *   shake     vòng kem quanh chấm đỏ trên mặt cỏ, cây gần chấm lắc (hai bản chồng), cây xa đứng yên
 *   melt      đứt gãy thành dải dung nham phát sáng, không có cây
 *   faded     hàng cây thẳng, vết đứt gãy mờ gần như biến mất
 *   waves     mặt trước dày hơn: đốm vàng cam sâu trong khối, vòng kem lan ra tới mặt cỏ, chấm đỏ ngay trên
 * spots = số đốm vàng nhạt dọc đứt gãy (năng lượng đang tích).
 */
export function faultBlock(cx, cy, bw, opts = {}) {
  const { state = "straight", amp = 0.16, width = 0.16, off = 0.16, glow = false, spots = 0, seed = 7, trees = 11, depthK = 0.5, skewK = 0.18, thickK = null } = opts;
  const dx = bw * skewK, dh = bw * depthK, th = bw * (thickK ?? (state === "waves" ? 0.42 : 0.22));
  const x0 = cx - bw / 2 - dx / 2, yF = cy + dh / 2 - th / 2 + (state === "waves" ? -th * 0.1 : 0);
  const P = (u, v, sv = 0) => [x0 + u * bw + (v + sv) * dx, yF - (v + sv) * dh];
  const split = state === "slip" || state === "push";
  const halfOff = split ? off / 2 : 0;
  const rand = rng(seed);
  let s = "";
  // bóng đổ mềm dưới khối
  s += gD(pD(poly([P(-0.02, -0.05), P(1.04, -0.05), [P(1.04, 0.5)[0] + 6, P(1.04, -0.05)[1] + th + 14], [P(-0.02, 0)[0] + 10, P(-0.02, 0)[1] + th + 18]]), mix(T.giay_lom_deep, "#8C7A5A", 0.3), ' opacity="0.35"'), "paperCut");

  const topFace = (u0, u1, sv) => poly([P(u0, 0, sv), P(u1, 0, sv), P(u1, 1, sv), P(u0, 1, sv)]);
  const frontFace = (u0, u1, sv, cols = M.rock) => {
    let f = "";
    const n = cols.length;
    for (let i = 0; i < n; i++) {
      const a = P(u0, 0, sv), b = P(u1, 0, sv);
      const y0 = (th * i) / n, y1 = (th * (i + 1)) / n;
      const wb = (x) => (i ? Math.sin((x + i * 37) / 23) * 2.2 : 0);
      f += pD(poly([[a[0], a[1] + y0 + wb(a[0])], [b[0], b[1] + y0 + wb(b[0])], [b[0], b[1] + y1], [a[0], a[1] + y1]]), cols[i]);
    }
    return f;
  };
  const sideFace = (u, sv, cols = M.rockSide) => {
    let f = "";
    const n = cols.length;
    for (let i = 0; i < n; i++) {
      const a = P(u, 0, sv), b = P(u, 1, sv);
      const y0 = (th * i) / n, y1 = (th * (i + 1)) / n;
      f += pD(poly([[a[0], a[1] + y0], [b[0], b[1] + y0], [b[0], b[1] + y1], [a[0], a[1] + y1]]), cols[i]);
    }
    return f;
  };
  const grassTop = (u0, u1, sv) => {
    let gpatch = "";
    const r2s = rng(seed + Math.round(u0 * 10));
    for (let i = 0; i < 5; i++) {
      const u = u0 + 0.06 + r2s() * (u1 - u0 - 0.12), v = 0.12 + r2s() * 0.76;
      const [px, py] = P(u, v, sv);
      gpatch += ell(px, py, bw * (0.04 + r2s() * 0.04), bw * (0.012 + r2s() * 0.01), M.grassLight, ' opacity="0.7"');
    }
    return gD(pD(topFace(u0, u1, sv), M.grassDeep), "paperFlat") + gD(pD(poly([P(u0 + 0.006, 0.02, sv), P(u1 - 0.006, 0.02, sv), P(u1 - 0.006, 0.985, sv), P(u0 + 0.006, 0.985, sv)]), M.grass), "paperCut") + gD(gpatch, "paperCut");
  };
  const half = (u0, u1, sv, withSide) => gD(frontFace(u0, u1, sv) + (withSide ? sideFace(u1, sv) : "")) + grassTop(u0, u1, sv);

  // --- thân khối
  if (split) {
    const sL = -halfOff, sR = halfOff;
    if (state === "push") {
      // bản mờ: nửa trái lùi về trước, nửa phải lùi về sau (đang bị đẩy hai hướng ngược nhau)
      s += ghost(gD(pD(topFace(0, 0.5, sL - 0.1), M.grass) + frontFace(0, 0.5, sL - 0.1)), 0.28);
      s += ghost(gD(pD(topFace(0.5, 1, sR + 0.1), M.grass) + sideFace(1, sR + 0.1)), 0.28);
    }
    // nửa trái (xa người xem theo hướng u), có mặt bên ở đứt gãy
    s += gD(frontFace(0, 0.5, sL) + sideFace(0.5, sL)) + grassTop(0, 0.5, sL);
    // nửa phải
    s += half(0.5, 1, sR, true);
    if (glow) {
      const a = P(0.5, 0, Math.max(sL, sR)), b = P(0.5, 1, Math.min(sL, sR));
      s += gD(pD(poly([[a[0] - 5, a[1]], [a[0] + 5, a[1]], [b[0] + 4, b[1]], [b[0] - 4, b[1]]]), M.focus, ' opacity="0.85"'), "paperCut");
      s += gD(pD(poly([[a[0] - 2, a[1]], [a[0] + 2, a[1]], [b[0] + 1.5, b[1]], [b[0] - 1.5, b[1]]]), M.focusCore), "paperCut");
    }
  } else {
    s += half(0, 1, 0, true);
    // vết đứt gãy
    const faultOp = state === "faded" ? 0.16 : 1;
    if (state === "melt") {
      const w = 0.035;
      const lava = poly([P(0.5 - w, 0), P(0.5 + w, 0), P(0.5 + w * 0.8, 1), P(0.5 - w * 0.8, 1)]);
      const a = P(0.5 - w, 0), b = P(0.5 + w, 0);
      s += gD(pD(lava, LY.magma.deep), "paperFlat") + gD(pD(poly([P(0.5 - w * 0.55, 0), P(0.5 + w * 0.55, 0), P(0.5 + w * 0.4, 1), P(0.5 - w * 0.4, 1)]), LY.magma.face), "paperCut");
      s += gD(pD(poly([P(0.5 - w * 0.2, 0.05), P(0.5 + w * 0.2, 0.05), P(0.5 + w * 0.15, 0.95), P(0.5 - w * 0.15, 0.95)]), LY.magma.light), "paperCut");
      s += gD(pD(poly([a, b, [b[0] - 4, b[1] + th], [a[0] + 4, a[1] + th]]), LY.magma.face), "paperFlat");
      // quầng sáng
      s += gD(pD(poly([P(0.5 - w * 3, 0), P(0.5 + w * 3, 0), P(0.5 + w * 2.5, 1), P(0.5 - w * 2.5, 1)]), LY.magma.light, ' opacity="0.22"'), "paperCut");
    } else {
      const a = P(0.5, 0), b = P(0.5, 1);
      s += gD(pD(poly([[a[0] - 2.5, a[1]], [a[0] + 2.5, a[1]], [b[0] + 1.8, b[1]], [b[0] - 1.8, b[1]]]), M.crack, ` opacity="${faultOp}"`), "paperCut");
      s += gD(pD(poly([[a[0] - 2.5, a[1]], [a[0] + 2.5, a[1]], [a[0] + 1.5, a[1] + th], [a[0] - 1.5, a[1] + th]]), M.crack, ` opacity="${faultOp}"`), "paperCut");
    }
    if (spots) {
      let sp = "";
      for (let i = 0; i < spots; i++) {
        const v = 0.12 + (0.76 * i) / Math.max(1, spots - 1) + (rand() - 0.5) * 0.05;
        const [px, py] = P(0.5, v);
        sp += cD(px, py, bw * 0.022, M.focusCore, ' opacity="0.95"') + cD(px, py, bw * 0.04, M.focus, ' opacity="0.35"');
      }
      s += gD(sp, "paperCut");
    }
  }

  // --- sóng (mặt cắt): đốm sâu trong mặt trước, vòng kem cắt theo mặt trước
  let epi = null;
  if (state === "waves") {
    const a = P(0, 0), b = P(1, 0);
    const fx = (a[0] + b[0]) / 2, fy = a[1] + th * 0.72;
    const id = uid("wv");
    let rings = "";
    for (let k = 1; k <= 6; k++) rings += annulus(fx, fy, th * 0.17 * k, Math.max(3, 10 - k * 1.2), M.ring, { op: 1 - k * 0.13 });
    s += `<defs><clipPath id="${id}"><path d="${poly([[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + th], [a[0], a[1] + th]])}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${id})">${gD(rings, "paperCut")}${focusSpot(fx, fy, th * 0.08)}</g>`;
    // vòng nhỏ trên mặt cỏ quanh chỗ sóng chạm tới
    const tid = uid("wt");
    const [ex, ey] = P(0.5, 0.06);
    let tr = "";
    for (let k = 1; k <= 3; k++) tr += annulus(ex, ey, bw * 0.06 * k, 6, M.ring, { sy: 0.42, op: 0.9 - k * 0.22 });
    s += `<defs><clipPath id="${tid}"><path d="${topFace(0, 1, 0)}"/></clipPath></defs><g clip-path="url(#${tid})">${gD(tr, "paperCut")}</g>`;
    epi = [ex, ey];
  }
  // --- vòng rung trên mặt cỏ
  let shakeAt = null;
  if (state === "shake") {
    const [ex, ey] = P(0.5, 0.62);
    shakeAt = [ex, ey];
    const tid = uid("sk");
    let tr = "";
    for (let k = 1; k <= 5; k++) tr += annulus(ex, ey, bw * 0.075 * k, Math.max(3, 9 - k), M.ring, { sx: 1, sy: 0.48, op: 1 - k * 0.17, rot: -12 });
    s += `<defs><clipPath id="${tid}"><path d="${topFace(0, 1, 0)}"/></clipPath></defs><g clip-path="url(#${tid})">${gD(tr, "paperCut")}</g>`;
  }

  // --- hàng cây
  if (state !== "melt" && trees > 0) {
    const tz = bw * 0.09;
    const list = [];
    for (let i = 0; i < trees; i++) {
      const u = 0.06 + (0.88 * i) / (trees - 1);
      const uu = Math.abs(u - 0.5) < 0.02 ? u + 0.03 : u;
      let v = 0.5, sv = 0;
      if (state === "bend") v = 0.5 + amp * Math.tanh((uu - 0.5) / width) / Math.tanh(0.5 / width);
      if (split) sv = uu < 0.5 ? -halfOff : halfOff;
      list.push([uu, v, sv]);
    }
    list.sort((p, q) => p[1] + p[2] - (q[1] + q[2]));
    // vẽ cây sau trước (v lớn trước)
    for (const [u, v, sv] of list.reverse()) {
      const [x, y] = P(u, v, sv);
      if (state === "shake") {
        const d = Math.hypot(x - shakeAt[0], (y - shakeAt[1]) * 2);
        if (d < bw * 0.26) {
          s += ghost(tree(x, y, tz, { lean: -9 }), 0.4) + tree(x, y, tz, { lean: 8 });
          continue;
        }
      }
      s += tree(x, y, tz);
    }
  }
  if (shakeAt) s += epiDot(shakeAt[0], shakeAt[1], bw * 0.022);
  if (epi) s += epiDot(epi[0], epi[1], bw * 0.02);
  return s;
}

// ---------------------------------------------------------------------------
/**
 * Vùng đồi nhìn từ trên (mẫu quakeField): nền cỏ, đồi tròn, rừng thưa; vòng giấy kem quanh tâm chấn (ex, ey) mờ và
 * mảnh dần ra xa (tới maxR); star = [x, y] ngôi sao vàng; noRings = chỉ cảnh. Trả về phần thân (không bọc doc).
 */
export function quakeField(W, H, { ex, ey, maxR = null, n = 7, star = null, seed = 9, starR = null, starUnder = false } = {}) {
  const rand = rng(seed);
  let s = rect(-5, -5, W + 10, H + 10, M.grass);
  // đồi tròn (mảng cỏ sáng có mép sẫm)
  let hills = "", hillTop = "";
  for (let i = 0; i < 7; i++) {
    const x = rand() * W, y = rand() * H, rx = W * (0.14 + rand() * 0.14), ry = rx * (0.6 + rand() * 0.3), rot = rand() * 180;
    hills += ell(x + 6, y + 8, rx, ry, M.grassDeep, ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`);
    hillTop += ell(x, y, rx * 0.92, ry * 0.9, M.hill, ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`) + ell(x - rx * 0.2, y - ry * 0.2, rx * 0.45, ry * 0.4, M.hillLight, ` opacity="0.7" transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`);
  }
  s += gD(hills, "paperFlat") + gD(hillTop, "paperCut");
  // rừng thưa: cụm cây tròn nhìn từ trên
  let fb = "", ff = "", fl = "";
  for (let c = 0; c < 6; c++) {
    const gx = rand() * W, gy = rand() * H;
    for (let k = 0; k < 7; k++) {
      const [x, y] = at(gx, gy, Math.sqrt(rand()) * W * 0.06, rand() * 360), r = W * (0.014 + rand() * 0.01);
      fb += cD(x + 3, y + 4, r, M.forestDeep);
      ff += cD(x, y, r, M.forest);
      fl += cD(x - r * 0.3, y - r * 0.3, r * 0.4, M.forestLight);
    }
  }
  s += gD(fb, "paperFlat") + gD(ff, "paperCut") + gD(fl, "paperCut");
  // vòng sóng
  const R = maxR ?? Math.hypot(W, H);
  let rings = "";
  for (let k = 1; k <= n; k++) {
    const t = k / n, r = R * t;
    rings += annulus(ex, ey, r, Math.max(2.5, 16 * (1 - t) + 2.5), M.ring, { op: Math.max(0.08, 1 - t * 0.95) });
  }
  s += gD(rings, "paperCut");
  const st = star ? star5(star[0], star[1], starR ?? Math.min(W, H) * 0.05) : "";
  if (starUnder) s += st;
  s += epiDot(ex, ey, Math.min(W, H) * 0.024);
  if (!starUnder) s += st;
  return s;
}

/**
 * Mặt cắt vỏ (mẫu quakeSection): mặt đất ở gy (đồi thấp, cây thưa), các lớp nâu đậm dần xuống dưới; đốm trượt ở (fx, fy),
 * vòng kem lan ra (cắt dưới mặt đất); chấm đỏ tâm chấn trên mặt đất ngay phía trên. bg = trời.
 */
export function quakeSection(W, H, { gy = null, fx = null, fy = null, n = 6, seed = 5, rings = true, trees = true } = {}) {
  const G = gy ?? H * 0.3, X = fx ?? W / 2, Y = fy ?? H * 0.72;
  const wb = wobble(seed, 10, 160);
  const ground = (x) => G + wb(x) - 14 * Math.exp(-Math.pow((x - W * 0.25) / 120, 2)) - 18 * Math.exp(-Math.pow((x - W * 0.78) / 140, 2));
  let s = skyBand(W, G + 20, SC.skyPale);
  const cols = ["#C9A57A", "#B48C62", "#9C7650", "#82603F", "#6C4F34"];
  const n2 = cols.length;
  for (let i = 0; i < n2; i++) {
    const top = (x) => (i === 0 ? ground(x) : G + ((H - G) * i) / n2 + Math.sin((x + i * 90) / 70) * 4);
    s += gD(pD(bandBetween(-10, W + 10, top, () => H + 10), mix(cols[i], "#000000", 0.08)), i ? "paperFlat" : "paperE");
    s += gD(pD(bandBetween(-10, W + 10, (x) => top(x) + 5, () => H + 10), cols[i]), "paperCut");
  }
  s += gD(pD(bandBetween(-10, W + 10, (x) => ground(x) - 4, (x) => ground(x) + 9), M.grassDeep), "paperFlat") + gD(pD(bandBetween(-10, W + 10, (x) => ground(x) - 4, (x) => ground(x) + 5), M.grass), "paperCut");
  if (trees) {
    const rand = rng(seed + 2);
    for (const x of [W * 0.1, W * 0.2, W * 0.36, W * 0.62, W * 0.7, W * 0.88]) s += tree(x + (rand() - 0.5) * 20, ground(x) + 2, 46 + rand() * 18);
  }
  if (rings) {
    const id = uid("qs");
    let rg = "";
    for (let k = 1; k <= n; k++) rg += annulus(X, Y, (H * 0.13) * k, Math.max(3, 11 - k * 1.3), M.ring, { op: Math.max(0.12, 1 - k * 0.14) });
    s += `<defs><clipPath id="${id}"><path d="${bandBetween(-10, W + 10, (x) => ground(x) + 6, () => H + 10)}"/></clipPath></defs><g clip-path="url(#${id})">${gD(rg, "paperCut")}</g>`;
    s += focusSpot(X, Y, H * 0.035);
  }
  s += epiDot(X, ground(X) - 2, H * 0.022);
  return s;
}

// ---------------------------------------------------------------------------
/**
 * Bàn thí nghiệm nhìn ngang (mẫu bookPull). W×H; mặt bàn ở ty. books = [[x, op], …] (x = mép trái sách); band = độ dài
 * dây chun (px) tính từ nút dây; slack = chun chùng (cong võng, ngắn). Trả về SVG đầy đủ (docLight).
 */
export function bookScene(W, H, { books = [[W * 0.18, 1]], band = W * 0.2, slack = false, ty = null } = {}) {
  const TY = ty ?? H * 0.62;
  const bw = W * 0.3, bh = H * 0.24;
  let s = rect(0, 0, W, TY, M.wall);
  s += gD(rect(-10, TY - 8, W + 20, 14, M.wallDeep), "paperFlat");
  // mặt bàn gỗ (nhìn ngang, hơi thấy mặt trên)
  s += gD(rect(-10, TY, W + 20, H - TY + 10, M.tableDeep));
  s += gD(rect(-10, TY, W + 20, (H - TY) * 0.52, M.table), "paperFlat");
  let grain = "";
  const rand = rng(4);
  for (let i = 0; i < 9; i++) grain += rect(rand() * W, TY + 8 + rand() * (H - TY) * 0.4, 90 + rand() * 160, 4, M.tableLight, ' rx="2" opacity="0.8"');
  s += gD(grain, "paperCut");
  const by = TY + (H - TY) * 0.18; // đáy sách (trên mặt bàn)
  const oneBook = (x) => {
    const top = by - bh;
    let b = gD(rect(x + 4, by - 3, bw, 8, mix(M.tableDeep, "#000000", 0.2), ' rx="4" opacity="0.5"'), "paperCut");
    b += gD(rect(x, top, bw, bh, M.bookDeep, ' rx="5"'));
    b += gD(rect(x + bw * 0.03, top + bh * 0.2, bw * 0.95, bh * 0.6, M.pages), "paperFlat");
    let ln = "";
    for (let i = 1; i < 4; i++) ln += rect(x + bw * 0.035, top + bh * 0.2 + (bh * 0.6 * i) / 4 - 1, bw * 0.93, 2, M.pagesShade);
    b += gD(ln, "paperCut");
    b += gD(rect(x, top, bw, bh * 0.2, M.book, ' rx="4"') + rect(x, by - bh * 0.2, bw, bh * 0.2, M.book, ' rx="4"'), "paperCut");
    // dây trắng quấn dọc thân sách + nút ở mép phải
    b += gD(rect(x + bw * 0.62, top - 3, 9, bh + 6, M.stringW, ' rx="3"'), "paperFlat");
    b += gD(cD(x + bw + 8, by - bh * 0.5, 9, M.stringShade) + cD(x + bw + 7, by - bh * 0.52, 7, M.stringW), "paperFlat");
    b += gD(rect(x + bw - 4, by - bh * 0.5 - 3, 14, 6, M.stringW), "paperCut");
    return b;
  };
  books.forEach(([x, op]) => { s += ghost(oneBook(x), op); });
  // dây chun từ nút của bản sách cuối (rõ nhất)
  const [lx] = books[books.length - 1];
  const kx = lx + bw + 14, ky = by - bh * 0.5;
  if (slack) {
    // chun chùng: vòng ngắn võng xuống, đầu chun treo phía trên
    const ex = kx + band, ey = ky - bh * 0.6;
    s += gD(pD(`M${r2(kx)} ${r2(ky - 4)} Q${r2(kx + band * 0.5)} ${r2(ky + bh * 0.7)} ${r2(ex)} ${r2(ey - 4)} L${r2(ex)} ${r2(ey + 8)} Q${r2(kx + band * 0.5)} ${r2(ky + bh * 0.95)} ${r2(kx)} ${r2(ky + 8)} Z`, M.bandDeep), "paperFlat");
    s += gD(pD(`M${r2(kx)} ${r2(ky - 2)} Q${r2(kx + band * 0.5)} ${r2(ky + bh * 0.66)} ${r2(ex)} ${r2(ey - 2)} L${r2(ex)} ${r2(ey + 1)} Q${r2(kx + band * 0.5)} ${r2(ky + bh * 0.74)} ${r2(kx)} ${r2(ky + 1.5)} Z`, M.band), "paperCut");
    s += gD(annulus(ex + 15, ey, 17, 7, M.band), "paperFlat");
  } else {
    // chun căng: hai dải song song mảnh dần, đầu vòng tròn treo
    const ex = kx + band, th2 = Math.max(4, 8 - band / 160);
    s += gD(pD(poly([[kx, ky - 9], [ex, ky - 6], [ex, ky - 6 + th2], [kx, ky - 9 + th2 + 2]]), M.band) + pD(poly([[kx, ky + 5], [ex, ky + 2], [ex, ky + 2 + th2], [kx, ky + 5 + th2 + 2]]), M.bandDeep), "paperFlat");
    s += gD(annulus(ex + 14, ky, 17, 7, M.band), "paperFlat");
  }
  return docLight(W, H, s, { bg: M.wall });
}

// ---------------------------------------------------------------------------
// Khoáng vật, đá
/**
 * Mặt đá ghép từ hạt góc cạnh (lưới nhiễu): x, y, w, h vùng; cell = cỡ hạt; pal = [[màu, sẫm, tỉ lệ], …].
 * Mỗi hạt là tứ giác (bốn góc nhiễu) lùi vào chút để lộ nền sẫm như kẽ hạt. Trả về SVG (không clip).
 */
export function grains(x, y, w, h, cell, pal, { seed = 3, jitter = 0.42, gapCol = "#4A433D", inset = 0.9 } = {}) {
  const rand = rng(seed);
  const nx = Math.ceil(w / cell) + 2, ny = Math.ceil(h / cell) + 2;
  const p = [];
  for (let j = 0; j <= ny; j++) {
    p.push([]);
    for (let i = 0; i <= nx; i++) p[j].push([x - cell + i * cell + (rand() - 0.5) * cell * jitter * 2, y - cell + j * cell + (rand() - 0.5) * cell * jitter * 2]);
  }
  const tot = pal.reduce((a, q) => a + q[2], 0);
  const pick = () => { let r = rand() * tot; for (const q of pal) { if ((r -= q[2]) <= 0) return q; } return pal[0]; };
  let base = rect(x - 2, y - 2, w + 4, h + 4, gapCol), deep = "", face = "", light = "";
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const q = [p[j][i], p[j][i + 1], p[j + 1][i + 1], p[j + 1][i]];
    const c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
    const [col, dcol] = pick();
    const sh = (k) => q.map(([qx, qy]) => [c[0] + (qx - c[0]) * k, c[1] + (qy - c[1]) * k]);
    deep += pD(poly(sh(inset)), dcol);
    face += pD(poly(sh(inset).map(([qx, qy]) => [qx - 1.5, qy - 2]).map(([qx, qy]) => [c[0] + (qx - c[0]) * 0.9, c[1] + (qy - c[1]) * 0.9])), col);
    if (rand() < 0.35) light += pD(poly(sh(inset * 0.4).map(([qx, qy]) => [qx - cell * 0.12, qy - cell * 0.12])), mix(col, "#FFFFFF", 0.35), ' opacity="0.7"');
  }
  return gD(base, "paperFlat") + gD(deep, "paperFlat") + gD(face, "paperCut") + gD(light, "paperCut");
}
/** Bảng hạt hoa cương: hồng, trắng, xám trong, đen. */
export const GRANITE = [[M.pink, M.pinkDeep, 4], [M.white, M.whiteDeep, 3], [M.clear, M.clearDeep, 2.2], [M.black, M.blackDeep, 1.6]];
/** Lưới hạt hai màu xếp thẳng hàng, xen kẽ (khuôn tinh thể). (x, y) = góc trên trái; nx×ny hạt; step = bước. */
export function lattice(x, y, nx, ny, step, { A = [M.pA, M.pADeep], B = [M.pB, M.pBDeep], rA = 0.36, rB = 0.24 } = {}) {
  let deep = "", face = "", hi = "";
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const isA = (i + j) % 2 === 0, [c, d] = isA ? A : B, r = step * (isA ? rA : rB);
    const px = x + i * step, py = y + j * step;
    deep += cD(px + 2, py + 3, r, d);
    face += cD(px, py, r, c);
    hi += cD(px - r * 0.3, py - r * 0.3, r * 0.32, mix(c, "#FFFFFF", 0.5));
  }
  return gD(deep, "paperFlat") + gD(face, "paperCut") + gD(hi, "paperCut", ' opacity="0.8"');
}
/** Tinh thể thạch anh: lăng trụ sáu mặt dựng đứng, đầu nhọn. (cx, cy) = giữa, h = cao, w = rộng, rot = nghiêng. */
export function quartz(cx, cy, w, h, { rot = 0, col = null } = {}) {
  const c = col ?? { face: M.quartz, deep: M.quartzDeep, light: M.quartzLight, mid: M.quartzMid };
  const tf = ` transform="rotate(${r2(rot)} ${r2(cx)} ${r2(cy)})"`;
  const bx = cx - w / 2, top = cy - h / 2, bot = cy + h / 2, sh = h * 0.3;
  const outline = poly([[bx, bot], [bx, top + sh], [cx, top], [bx + w, top + sh], [bx + w, bot]]);
  const left = poly([[bx, bot], [bx, top + sh], [cx - w * 0.12, top + sh * 0.9], [cx - w * 0.12, bot]]);
  const mid = poly([[cx - w * 0.12, bot], [cx - w * 0.12, top + sh * 0.9], [cx + w * 0.18, top + sh * 0.95], [cx + w * 0.18, bot]]);
  const right = poly([[cx + w * 0.18, bot], [cx + w * 0.18, top + sh * 0.95], [bx + w, top + sh], [bx + w, bot]]);
  const capL = poly([[bx, top + sh], [cx, top], [cx - w * 0.12, top + sh * 0.9]]);
  const capM = poly([[cx - w * 0.12, top + sh * 0.9], [cx, top], [cx + w * 0.18, top + sh * 0.95]]);
  const capR = poly([[cx + w * 0.18, top + sh * 0.95], [cx, top], [bx + w, top + sh]]);
  return gD(`<g${tf}>${pD(outline, c.deep)}</g>`) + gD(`<g${tf}>${pD(left, c.face)}${pD(mid, c.light)}${pD(right, c.mid)}${pD(capL, c.light)}${pD(capM, c.face)}${pD(capR, c.deep)}</g>`, "paperCut") +
    gD(`<g${tf}>${rect(cx - w * 0.06, top + sh * 1.2, w * 0.06, h * 0.45, "#FFFFFF", ' opacity="0.6"')}</g>`, "paperCut");
}
/** Hạt muối hình lập phương nhìn chéo (trắng trong). (x, y) = đỉnh trên cùng, s = cạnh. */
export function saltCube(x, y, s) {
  const hh = s * 0.5;
  const top = poly([[x, y], [x + s, y + hh], [x, y + 2 * hh], [x - s, y + hh]]);
  const left = poly([[x - s, y + hh], [x, y + 2 * hh], [x, y + 2 * hh + s], [x - s, y + hh + s]]);
  const right = poly([[x, y + 2 * hh], [x + s, y + hh], [x + s, y + hh + s], [x, y + 2 * hh + s]]);
  return gD(pD(poly([[x, y - 3], [x + s + 3, y + hh], [x + s + 3, y + hh + s + 3], [x, y + 2 * hh + s + 5], [x - s - 3, y + hh + s + 3], [x - s - 3, y + hh]]), M.saltDeep)) +
    gD(pD(left, M.saltMid) + pD(right, M.saltDeep) + pD(top, M.salt), "paperCut") + gD(pD(poly([[x - s * 0.6, y + hh * 0.9], [x - s * 0.1, y + hh * 0.6], [x - s * 0.05, y + hh * 0.8], [x - s * 0.55, y + hh * 1.1]]), "#FFFFFF", ' opacity="0.8"'), "paperCut");
}
/** Hòn đá tròn (blob) tô bằng hàm fill(clipId) bên trong; col = màu mép sẫm. Trả về SVG. */
export function rockBlob(cx, cy, rx, ry, inner, { seed = 3, n = 11, deep = "#5E5650", sharp = false } = {}) {
  const rand = rng(seed), pts = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + rand() * (200 / n), k = 0.84 + rand() * 0.2;
    pts.push([cx + Math.cos((a * Math.PI) / 180) * rx * k, cy + Math.sin((a * Math.PI) / 180) * ry * k]);
  }
  const shape = sharp ? poly : blob;
  const id = uid("rb");
  const innerPts = pts.map(([x, y]) => [cx + (x - cx) * 0.95 - 2, cy + (y - cy) * 0.93 - 3]);
  return gD(pD(shape(pts.map(([x, y]) => [x + 3, y + 5])), deep), "paperE") +
    `<defs><clipPath id="${id}"><path d="${shape(innerPts)}"/></clipPath></defs><g clip-path="url(#${id})">${inner(cx, cy, rx, ry)}</g>`;
}
/** Hòn hoa cương lốm đốm. */
export const graniteLump = (cx, cy, rx, ry, seed = 5, cell = null) => rockBlob(cx, cy, rx, ry, () => grains(cx - rx, cy - ry, rx * 2, ry * 2, cell ?? Math.max(10, rx * 0.16), GRANITE, { seed, gapCol: "#8C8278" }), { seed, deep: "#6E655C" });
/** Hòn đá sọc ngang theo bộ màu trầm tích. */
export const stripedRock = (cx, cy, rx, ry, seed = 6) => rockBlob(cx, cy, rx, ry, () => {
  let s = "";
  const n = 7, h = (ry * 2) / n;
  for (let i = 0; i < n; i++) {
    const c = SED[i % SED.length];
    s += pD(bandBetween(cx - rx - 5, cx + rx + 5, (x) => cy - ry + i * h + Math.sin((x + i * 30) / 40) * 2, () => cy + ry + 5), c.face);
  }
  return gD(s, "paperCut") + gD(ell(cx - rx * 0.35, cy - ry * 0.4, rx * 0.3, ry * 0.15, "#FFFFFF", ' opacity="0.25"'), "paperCut");
}, { seed, deep: "#8E6E4E" });
/** Hòn đá dải uốn lượn xám trắng (biến chất). */
export const bandedRock = (cx, cy, rx, ry, seed = 8, { cols = M.meta, wave = 0.18, n = 9 } = {}) => rockBlob(cx, cy, rx, ry, () => {
  let s = "";
  const h = (ry * 2.4) / n;
  for (let i = 0; i < n; i++) {
    const f = (x) => cy - ry * 1.2 + i * h + Math.sin(((x - cx) / rx) * 3.2 + i * 0.35) * ry * wave;
    s += pD(bandBetween(cx - rx - 5, cx + rx + 5, f, () => cy + ry + 30), cols[i % cols.length]);
  }
  return gD(s, "paperCut");
}, { seed, deep: "#5E5A55" });
/** Mặt đá sẫm hạt rất nhỏ (ba-dan): nền xám sẫm + lấm tấm. */
export function fineRock(x, y, w, h, { seed = 4, n = 260, base = M.basalt } = {}) {
  const rand = rng(seed);
  let sp = "";
  for (let i = 0; i < n; i++) sp += cD(x + rand() * w, y + rand() * h, 1.4 + rand() * 1.8, rand() > 0.5 ? M.basaltSpeck : "#3C3936", ' opacity="0.9"');
  return gD(rect(x, y, w, h, base), "paperFlat") + gD(sp, "paperCut");
}
/** Đá vỏ chai: mảng đen bóng, mép vỡ cong (vỏ sò), một vệt sáng phản chiếu. */
export function obsidian(cx, cy, r, { seed = 5 } = {}) {
  const rand = rng(seed);
  let ridges = "";
  for (let k = 0; k < 4; k++) {
    const rr = r * (0.35 + k * 0.17), a0 = 200 + rand() * 30;
    ridges += annulus(cx + r * 0.25, cy + r * 0.2, rr, r * 0.05, k % 2 ? M.obsidianMid : "#29262A", { op: 0.9 });
  }
  const id = uid("ob");
  const pts = [];
  for (let i = 0; i < 9; i++) pts.push(at(cx, cy, r * (0.85 + rand() * 0.2), i * 40 + rand() * 15));
  return gD(pD(blob(pts.map(([x, y]) => [x + 4, y + 6])), "#0F0E0F"), "paperE") +
    `<defs><clipPath id="${id}"><path d="${blob(pts)}"/></clipPath></defs><g clip-path="url(#${id})">${rect(cx - r * 1.3, cy - r * 1.3, r * 2.6, r * 2.6, M.obsidian)}${gD(ridges, "paperCut")}</g>` +
    gD(pD(`M${r2(cx - r * 0.55)} ${r2(cy - r * 0.2)} Q${r2(cx - r * 0.3)} ${r2(cy - r * 0.62)} ${r2(cx + r * 0.15)} ${r2(cy - r * 0.6)} Q${r2(cx - r * 0.25)} ${r2(cy - r * 0.45)} ${r2(cx - r * 0.45)} ${r2(cy - r * 0.1)} Z`, "#E9E7EC", ' opacity="0.75"'), "paperCut");
}
