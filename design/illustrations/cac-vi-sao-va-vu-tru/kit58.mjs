// SK-103 (designer bài 5–8, 03/12, lượt 6): mảnh giấy cắt riêng cho bài 5–8 của Scientist #2 "Các vì sao và vũ trụ"
// (bai5.mjs … bai8.mjs). Bảng màu sao SC, nền SP, starDisc, roundWin, gasCloud, gasShell, galaxyTop, máy xuất run:
// import từ kit14.mjs (designer bài 1–4), không sửa file đó.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp giấy chồng
// và bóng giấy (paperE / paperFlat / paperCut / paperLift, nướng sẵn khi xuất JPEG). Máy xuất chặn stroke/gradient/text.
// Mẫu chung bài 5–8 (ghi ở SK-103 "Kết quả designer bài 5–8"):
//   miniSpiral / miniEllip / miniIrr   ba dạng thiên hà (xoắn ốc kem + chàm nhạt, elip vàng cam trơn sáng dần vào giữa,
//                                      không đều xanh lam + hồng lổn nhổn), cỡ nào cũng dùng được
//   lightStrip   "ánh sáng đi": dải giấy kem dài/ngắn, mép hơi gợn, tuỳ chọn khấc (bài 6, bài 8 q5)
//   transit      quỹ đạo nhìn ngang (sao, dải quỹ đạo dẹt, hành tinh trước/sau sao, quầng to/nhỏ) cho bài 7
//   dipBand      dải độ sáng có chỗ trũng (bài 7)
//   balloon      bóng bay xanh sáu chấm vàng (bài 8); burst = vỡ thành mảnh (chỉ ở q2_exploding)
//   glowField    lớp sáng đều khắp, không tâm, không tia (Vụ Nổ Lớn, bài 8) — khác hẳn supernova (tâm chói + tia)
//   supernova    siêu tân tinh: chấm trắng chói, tia giấy vàng cam đỏ, vỏ khí
// Chạy:  node design/illustrations/cac-vi-sao-va-vu-tru/bai5.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  starField, sunDisc, orbitBand, earth, planet, star4, sunSky, tornBand, ball, fullMoon, ghost, fades, nightHills, brightStar, uid, room, dayCloud,
  SC, SP, starDisc, starDot, skyDots, roundWin, gasCloud, gasShell, galaxyTop, orion, run,
} from "./kit14.mjs";
import { sunArc } from "../he-mat-troi/kit.mjs";
import { torch } from "../he-mat-troi-va-trong-luc/scene.mjs";

export {
  R32, R85, R52, SQ, P45, Q43, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  starField, sunDisc, orbitBand, earth, planet, star4, sunSky, tornBand, ball, fullMoon, ghost, fades, nightHills, brightStar, uid, room, dayCloud,
  SC, SP, starDisc, starDot, skyDots, roundWin, gasCloud, gasShell, galaxyTop, orion, run, sunArc, torch,
};

// Màu thêm (pha từ token và màu tự nhiên dịu)
export const M = {
  ellFace: "#EFC489", // thiên hà elip: vàng cam nhạt (SC.orange.light pha giấy)
  ellMid: "#F4D6A0",
  ellCore: "#FBEBC6",
  ellHalo: "#D9A26A",
  irrBlue: "#9DBBE3", // thiên hà không đều: xanh lam (SC.blue) + hồng (SP.gasPink)
  irrBlueDeep: "#6E8FC4",
  irrPink: "#E3A9BB",
  irrPinkDeep: "#B97A90",
  strip: "#F3E9C8", // dải ánh sáng: giấy kem (K.sight bài 5 Scientist #1)
  stripDeep: "#D9C99A",
  lamp: "#F6D77A", // đèn hải đăng, quầng
  firefly: "#C8E07A", // đom đóm vàng xanh
  rock: "#2A3346", // mỏm đá đêm
  rockDeep: "#1E2535",
  tower: "#F1EADB", // thân hải đăng trắng
  towerRed: T.do_son,
  wallNight: "#3A3F4E", // tường phòng tối
  wallLit: "#4A5062",
  patch: "#F4E3A1", // vệt sáng đèn pin trên tường
  beam: "#F7E6A6",
  marble: "#5E93B5", // bi thuỷ tinh xanh
  marbleLight: "#A9D0E4",
  lime: "#D8DA5A", // bóng tennis vàng chanh
  limeDeep: "#AEB03C",
  balloon: "#4F86C0", // bóng bay xanh lam
  balloonDeep: "#3A6A9E",
  balloonLight: "#86B2DD",
  dotY: T.vang_hoe,
  dotYDeep: T.vang_hoe_deep,
  glowA: "#FFF9E8", // lớp sáng Vụ Nổ Lớn: trắng vàng
  glowB: "#FDF0C8",
  glowC: "#F9E2A0",
  hot: "#E2572C", // hành tinh nóng đỏ rực (than hồng)
  hotDeep: "#A8361E",
  hotLight: "#F59A4E",
  blueRock: "#4F86B0",
  blueRockDeep: "#3A6A8E",
  greenPatch: "#6E9A55",
  icy: "#E8EEF0",
  icyDeep: "#BCCBD2",
  gasStripe1: "#E3C9A0",
  gasStripe2: "#C08A5C",
  gasBase: "#D8B98E",
  gasDeep: "#A9855E",
  grey: "#9A9F9E",
  greyDeep: "#767B7A",
  cloudGrey: "#8B929A",
  cloudGreyDeep: "#6E757D",
  cloudGreyLight: "#A9AFB5",
  daySky: "#A9CBDC",
  dayHill: "#86A65C",
  dayHillDeep: "#6E9150",
  rockA: "#9C6B48", // vách đá nhiều lớp
  rockB: "#C98A55",
  rockC: "#E6CFA0",
  rockD: "#B57A50",
  coin: "#E2B23F",
  coinDeep: "#B58A22",
  coinLight: "#F3D37C",
  chair: "#7A5A3C",
  chairCloth: "#3B6E6A",
  road: "#7E7B76",
  roadDeep: "#66635E",
  ground: "#5B4B3A",
  thermo: "#EFE8D6",
  thermoDeep: "#C9BFA8",
  sand: "#E3D2A6",
  frameOld: "#B89A72", // khung ảnh cũ nâu nhạt ngả màu
  frameOldDeep: "#8E7352",
  frameOldLight: "#D2B994",
};

// ---------------------------------------------------------------------------
// Nền vũ trụ phẳng (không khung tròn): chàm sẫm + chấm sao.
export function space(W, H, body, { n = 36, seed = 3, avoid = [], big = 3, bg = SP.space } = {}) {
  return doc(W, H, skyDots(W, H, { n, seed, avoid, big }) + body, { bg });
}

// ---------------------------------------------------------------------------
// Ba dạng thiên hà nhỏ (mẫu chung bài 5–8). r = bán kính; rot = xoay; tilt = độ dẹt (1 = tròn).
export function miniSpiral(cx, cy, r, { rot = 0, tilt = 0.75, seed = 5, op = 1, warm = 0 } = {}) {
  const rand = rng(seed);
  const tf = ` transform="rotate(${r2(rot)} ${r2(cx)} ${r2(cy)}) translate(${r2(cx)} ${r2(cy)}) scale(1 ${tilt}) translate(${r2(-cx)} ${r2(-cy)})"`;
  const armC = warm ? mix(SP.armBlue, SC.orange.light, warm) : SP.armBlue;
  const armD = warm ? mix(SP.armBlueDeep, SC.red.deep, warm) : SP.armBlueDeep;
  let back = "", mid = "", front = "";
  for (const a0 of [0, 180]) {
    const n = Math.max(8, Math.round(r / 3.2));
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), a = a0 + t * 300, rr = r * (0.18 + 0.78 * t);
      const [x, y] = at(cx, cy, rr, a);
      const pr = r * (0.2 - 0.12 * t) * (0.9 + rand() * 0.2);
      back += cD(x + 1.5, y + 2, pr * 1.2, armD);
      mid += cD(x, y, pr, armC);
      if (i % 2 === 0) front += cD(x, y, pr * 0.45, SP.armCream);
    }
  }
  const core = cD(cx, cy, r * 0.3, SP.bulge) + cD(cx - r * 0.02, cy - r * 0.02, r * 0.17, SP.bulgeCore);
  const s = `<g${tf}>${gD(cD(cx, cy, r * 1.05, armD, ' opacity="0.22"'), "paperCut")}${gD(back, "paperFlat")}${gD(mid, "paperCut")}${gD(front, "paperCut")}${gD(core, "paperFlat")}</g>`;
  return op < 1 ? `<g opacity="${r2(op)}">${s}</g>` : s;
}
export function miniEllip(cx, cy, r, { rot = 0, tilt = 0.7, op = 1, warm = 0 } = {}) {
  const tf = ` transform="rotate(${r2(rot)} ${r2(cx)} ${r2(cy)})"`;
  const face = warm ? mix(M.ellFace, SC.red.light, warm) : M.ellFace;
  const s = `<g${tf}>${gD(ell(cx, cy, r * 1.12, r * tilt * 1.12, M.ellHalo, ' opacity="0.3"'), "paperCut")}${gD(ell(cx, cy, r, r * tilt, face))}${gD(ell(cx - r * 0.04, cy - r * 0.04, r * 0.66, r * tilt * 0.66, M.ellMid), "paperFlat")}${gD(ell(cx - r * 0.06, cy - r * 0.06, r * 0.34, r * tilt * 0.34, M.ellCore), "paperCut")}</g>`;
  return op < 1 ? `<g opacity="${r2(op)}">${s}</g>` : s;
}
export function miniIrr(cx, cy, r, { seed = 7, op = 1, bar = false, cols = null } = {}) {
  // mảng sao lổn nhổn: nhiều cụm nhỏ rời nhau (có khe tối giữa các cụm), xanh lam + hồng + chấm trắng
  const rand = rng(seed);
  const [cB, cBd, cP, cPd] = cols || [M.irrBlue, M.irrBlueDeep, M.irrPink, M.irrPinkDeep];
  let haze = "", deep = "", face = "", pink = "", dots = "";
  const big = r > 90, n = big ? Math.round(r / 3.2) : Math.max(6, Math.round(r / 6));
  for (let i = 0; i < n; i++) {
    const [x, y] = at(cx, cy, r * 0.8 * Math.pow(rand(), 0.6), rand() * 360);
    const pr = r * (big ? 0.035 + rand() * 0.06 : 0.07 + rand() * 0.12);
    haze += cD(x, y, pr * 1.9, cBd, ' opacity="0.12"');
    const m = 2 + Math.floor(rand() * 3);
    for (let k = 0; k < m; k++) {
      const [qx, qy] = at(x, y, pr * 0.7 * rand(), rand() * 360), qr = pr * (0.45 + rand() * 0.45);
      deep += cD(qx + 1.5, qy + 2, qr, cBd);
      face += cD(qx, qy, qr * 0.9, rand() > 0.3 ? cB : mix(cB, "#FFFFFF", 0.35));
    }
    if (rand() > 0.5) pink += cD(...at(x, y, pr * 0.6, rand() * 360), pr * (0.45 + rand() * 0.3), rand() > 0.5 ? cP : cPd);
    for (let k = 0; k < 2; k++) if (rand() > 0.35) dots += cD(...at(x, y, pr * 1.3 * rand(), rand() * 360), Math.max(1.4, r * 0.022), SC.white.face);
  }
  let base = "";
  if (big) {
    const pts = [], pts2 = [];
    for (let i = 0; i < 11; i++) pts.push(at(cx, cy, r * (0.62 + rand() * 0.32), i * 32.7 + rand() * 12));
    for (let i = 0; i < 9; i++) pts2.push(at(cx + r * 0.08, cy - r * 0.05, r * (0.35 + rand() * 0.3), i * 40 + rand() * 14));
    base = gD(pD(blob(pts), cBd, ' opacity="0.28"'), "paperCut") + gD(pD(blob(pts2), cB, ' opacity="0.22"'), "paperCut");
  }
  let s = base + gD(haze, "paperCut") + gD(deep, "paperCut") + gD(face, "paperFlat") + gD(pink, "paperCut") + gD(dots, "paperCut");
  if (bar) s = gD(ell(cx - r * 0.1, cy, r * 0.55, r * 0.14, cB, ` opacity="0.55" transform="rotate(-20 ${r2(cx)} ${r2(cy)})"`), "paperCut") + s + gD(ell(cx - r * 0.1, cy, r * 0.42, r * 0.09, "#FBF1D6", ` opacity="0.9" transform="rotate(-20 ${r2(cx)} ${r2(cy)})"`), "paperFlat");
  return op < 1 ? `<g opacity="${r2(op)}">${s}</g>` : s;
}
/** Thiên hà nhỏ theo kiểu: "s" | "e" | "i". */
export function miniGal(kind, cx, cy, r, o = {}) {
  return kind === "s" ? miniSpiral(cx, cy, r, o) : kind === "e" ? miniEllip(cx, cy, r, o) : miniIrr(cx, cy, r, o);
}
/** Thiên hà li ti (vài px) cho nền "kín thiên hà": một chấm elip hai lớp. */
export function speck(x, y, r, col, rot = 0) {
  return ell(x, y, r, r * 0.62, col, ` transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"`);
}
export function speckField(W, H, n, seed, { x0 = 0, y0 = 0, rMin = 3, rMax = 9, cols = [M.ellFace, SC.orange.face, SP.armBlue, SC.yellow.light, SC.white.face, SC.red.light], inside = null } = {}) {
  const rand = rng(seed);
  let s = "", hi = "";
  let k = 0, tries = 0;
  while (k < n && tries++ < n * 20) {
    const x = x0 + rand() * W, y = y0 + rand() * H;
    if (inside && !inside(x, y)) continue;
    const r = rMin + Math.pow(rand(), 2.2) * (rMax - rMin), c = cols[Math.floor(rand() * cols.length)], rot = rand() * 180;
    s += speck(x, y, r, c, rot);
    if (r > rMin + (rMax - rMin) * 0.45) hi += cD(x, y, r * 0.35, SC.white.light, ' opacity="0.8"');
    k++;
  }
  return gD(s, "paperCut") + gD(hi, "paperCut");
}

// ---------------------------------------------------------------------------
// Dải ánh sáng: giấy kem mép hơi gợn từ (x0,y0) tới (x1,y1), rộng w. notches = số khấc chia đều (bài 6 read_p3);
// faint = mờ (0..1). Đầu dải bo tròn, không nhọn (không thành mũi tên).
export function lightStrip(x0, y0, x1, y1, w, { notches = 0, op = 1, seed = 3, col = M.strip, deep = M.stripDeep } = {}) {
  const rand = rng(seed);
  const L = Math.hypot(x1 - x0, y1 - y0), ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const tf = ` transform="translate(${r2(x0)} ${r2(y0)}) rotate(${r2(ang)})"`;
  const top = [], bot = [], n = Math.max(6, Math.round(L / 60));
  for (let i = 0; i <= n; i++) {
    const x = (L * i) / n;
    top.push([x, -w / 2 - (rand() - 0.5) * w * 0.14]);
    bot.push([x, w / 2 + (rand() - 0.5) * w * 0.14]);
  }
  const body = `M0 ${r2(-w / 2)} ` + top.map(([x, y]) => `L${r2(x)} ${r2(y)}`).join(" ") + ` A${r2(w / 2)} ${r2(w / 2)} 0 0 1 ${r2(L)} ${r2(w / 2)} ` + bot.reverse().map(([x, y]) => `L${r2(x)} ${r2(y)}`).join(" ") + ` L0 ${r2(w / 2)} A${r2(w / 2)} ${r2(w / 2)} 0 0 1 0 ${r2(-w / 2)} Z`;
  let s = gD(`<g${tf}>${P(body, deep, ` transform="translate(1.5 2.5)"`)}${P(body, col)}</g>`, "paperFlat");
  s += gD(`<g${tf}>${rect(w * 0.3, -w * 0.12, L - w * 0.6, w * 0.24, T.giay, ' opacity="0.7"')}</g>`, "paperCut");
  if (notches) {
    let nt = "";
    for (let i = 1; i <= notches; i++) {
      const x = (L * i) / (notches + 1);
      nt += rect(x - w * 0.26, -w * 1.05, w * 0.52, w * 2.1, "#B79B5E", ` rx="${r2(w * 0.2)}"`);
    }
    s += gD(`<g${tf}>${nt}</g>`, "paperFlat");
  }
  return op < 1 ? `<g opacity="${r2(op)}">${s}</g>` : s;
}

// ---------------------------------------------------------------------------
// Siêu tân tinh: vỏ khí, tia giấy tam giác vàng cam đỏ toả ra, lõi trắng chói (khác hẳn glowField).
export function supernova(cx, cy, r, { seed = 13, rays = 14 } = {}) {
  const rand = rng(seed);
  let s = gasShell(cx, cy, r * 1.05, { seed, cols: [SC.red.face, SC.orange.face, SP.gasLilac], op: 0.7, thick: 0.3 });
  const ray = (len, wDeg, col) => {
    let d = "";
    for (let i = 0; i < rays; i++) {
      const a = (360 / rays) * i + rand() * 12;
      const L = r * len * (0.75 + rand() * 0.4);
      d += poly([at(cx, cy, r * 0.18, a - wDeg), at(cx, cy, L, a), at(cx, cy, r * 0.18, a + wDeg)]);
    }
    return pD(d, col);
  };
  s += gD(ray(0.95, 9, SC.red.face), "paperFlat") + gD(ray(0.75, 8, SC.orange.face), "paperFlat") + gD(ray(0.55, 7, SC.yellow.face), "paperFlat");
  s += gD(cD(cx, cy, r * 0.3, SC.yellow.light)) + gD(cD(cx, cy, r * 0.19, "#FFFFFF"), "paperFlat");
  return s;
}

// ---------------------------------------------------------------------------
// Lớp sáng đều khắp (Vụ Nổ Lớn): kín khung, nhiều mảng giấy sáng chồng ngẫu nhiên (không tâm, không tia),
// dày đặc hạt li ti. pal = [nền, mảng 1, mảng 2, hạt]. density = số hạt trên 100×100 px.
export function glowField(W, H, { seed = 21, pal = [M.glowC, M.glowB, M.glowA, "#FFFFFF"], density = 4.5, grains = null, x0 = 0, y0 = 0 } = {}) {
  const rand = rng(seed);
  let s = rect(x0 - 4, y0 - 4, W + 8, H + 8, pal[0]);
  let p1 = "", p2 = "";
  const cell = 120;
  for (let y = y0 - cell / 2; y < y0 + H + cell; y += cell) for (let x = x0 - cell / 2; x < x0 + W + cell; x += cell) {
    const jx = x + (rand() - 0.5) * cell * 0.8, jy = y + (rand() - 0.5) * cell * 0.8;
    const pts = [];
    for (let i = 0; i < 8; i++) pts.push(at(jx, jy, cell * (0.42 + rand() * 0.22), i * 45 + rand() * 20));
    p1 += pD(blob(pts), pal[1]);
    const pts2 = [];
    const [kx, ky] = at(jx, jy, cell * 0.2, rand() * 360);
    for (let i = 0; i < 7; i++) pts2.push(at(kx, ky, cell * (0.18 + rand() * 0.12), i * 51 + rand() * 20));
    p2 += pD(blob(pts2), pal[2]);
  }
  s += gD(p1, "paperCut", ' opacity="0.7"') + gD(p2, "paperCut", ' opacity="0.75"');
  const n = Math.round(((W * H) / 10000) * density);
  let gr = "";
  const gcols = grains || [pal[3], pal[3], "#F3C46A", "#F7D88E"];
  for (let i = 0; i < n; i++) gr += cD(x0 + rand() * W, y0 + rand() * H, 1.4 + rand() * 2.2, gcols[Math.floor(rand() * gcols.length)], ` opacity="${r2(0.7 + rand() * 0.3)}"`);
  s += gD(gr, "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// Bài 7: sao và quỹ đạo nhìn ngang (mẫu chung Đọc, Chơi, Quiz).
// pos = vị trí hành tinh: góc trên quỹ đạo (90 = phía trước, ngay trước sao; 270 = phía sau; 0 = mép phải; 180 = mép trái).
// halo = "small" | "big" (cỡ quầng: sao mờ đi khi hành tinh che). pr = bán kính hành tinh.
export function transit(cx, cy, R, { pos = 90, halo = "big", a = R * 2.5, b = R * 0.42, pr = R * 0.15, pcol = [M.greyDeep, "#4E5458"], showPlanet = true, band = 20 } = {}) {
  const [px, py] = [cx + a * Math.cos((pos * Math.PI) / 180), cy + b * Math.sin((pos * Math.PI) / 180)];
  const front = Math.sin((pos * Math.PI) / 180) >= 0;
  const e = (aa, bb, sweep) => `M${r2(cx - aa)} ${r2(cy)} A${r2(aa)} ${r2(bb)} 0 0 ${sweep} ${r2(cx + aa)} ${r2(cy)}`;
  // nửa sau (trên) và nửa trước (dưới) của dải quỹ đạo dẹt: dải = hai cung lồng nhau
  const half = (isFront) => {
    const sw = isFront ? 0 : 1;
    const o1 = e(a + band / 2, b + band / 2, sw), o2 = `L${r2(cx + a - band / 2)} ${r2(cy)} A${r2(a - band / 2)} ${r2(b - band / 2)} 0 0 ${1 - sw} ${r2(cx - a + band / 2)} ${r2(cy)} Z`;
    return pD(o1 + " " + o2, M.strip, ' opacity="0.7"');
  };
  const planetBody = (x, y) => gD(cD(x, y, pr, pcol[1])) + gD(cD(x - pr * 0.1, y - pr * 0.12, pr * 0.8, pcol[0]), "paperFlat");
  let s = gD(half(false), "paperFlat");
  if (showPlanet && !front) s += planetBody(px, py);
  s += starDisc(cx, cy, R, "yellow", { halo: { big: 1.95, mid: 1.6, small: 1.28 }[halo] ?? 1.28, haloOp: { big: 1.25, mid: 0.95, small: 0.7 }[halo] ?? 0.7 });
  s += gD(half(true), "paperFlat");
  if (showPlanet && front) s += planetBody(px, py);
  return s;
}

// Dải độ sáng (bài 7): giấy vàng nhạt nằm ngang từ x0 tới x1 quanh y, dày h; dips = [[tâm x, rộng, sâu]].
export function dipBand(x0, x1, y, h, dips, { col = SC.yellow.light, deep = SC.yellow.deep } = {}) {
  const f = (x) => dips.reduce((acc, [dx, dw, dd]) => {
    const u = Math.abs(x - dx) / (dw / 2);
    return u >= 1 ? acc : acc + dd * (u < 0.3 ? 1 : 0.5 + 0.5 * Math.cos(((u - 0.3) / 0.7) * Math.PI));
  }, 0);
  const n = 160, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n, d = f(x);
    top.push([x, y - h / 2 + d]);
    bot.push([x, y + h / 2 + d]);
  }
  const d = poly([...top, ...bot.reverse()]);
  return gD(pD(d, deep, ' transform="translate(2 3)"')) + gD(pD(d, col), "paperFlat");
}

// ---------------------------------------------------------------------------
// Bóng bay xanh lam sáu chấm vàng (bài 8). k = cỡ (bán kính ngang). spread = độ dãn các chấm (1 = gốc); op = mờ.
export const BALLOON_DOTS = [[-0.42, -0.38], [0.18, -0.52], [0.5, -0.1], [-0.12, 0.02], [-0.5, 0.32], [0.3, 0.38]];
export function balloon(cx, cy, k, { op = 1, dotR = 0.075, spread = 1 } = {}) {
  const w = k, h = k * 1.18;
  const shape = `M${r2(cx)} ${r2(cy + h)} C${r2(cx - w * 0.35)} ${r2(cy + h * 0.92)} ${r2(cx - w * 1.02)} ${r2(cy + h * 0.45)} ${r2(cx - w)} ${r2(cy - h * 0.12)} C${r2(cx - w * 0.98)} ${r2(cy - h * 0.72)} ${r2(cx - w * 0.52)} ${r2(cy - h)} ${r2(cx)} ${r2(cy - h)} C${r2(cx + w * 0.52)} ${r2(cy - h)} ${r2(cx + w * 0.98)} ${r2(cy - h * 0.72)} ${r2(cx + w)} ${r2(cy - h * 0.12)} C${r2(cx + w * 1.02)} ${r2(cy + h * 0.45)} ${r2(cx + w * 0.35)} ${r2(cy + h * 0.92)} ${r2(cx)} ${r2(cy + h)} Z`;
  const knot = poly([[cx - k * 0.08, cy + h + k * 0.1], [cx + k * 0.08, cy + h + k * 0.1], [cx + k * 0.03, cy + h - k * 0.02], [cx - k * 0.03, cy + h - k * 0.02]]);
  const tail = `M${r2(cx - 2)} ${r2(cy + h + k * 0.1)} Q${r2(cx - k * 0.1)} ${r2(cy + h + k * 0.25)} ${r2(cx + 1)} ${r2(cy + h + k * 0.36)} L${r2(cx + 5)} ${r2(cy + h + k * 0.36)} Q${r2(cx - k * 0.06)} ${r2(cy + h + k * 0.25)} ${r2(cx + 3)} ${r2(cy + h + k * 0.1)} Z`;
  let s = gD(P(shape, M.balloonDeep)) + gD(P(shape, M.balloon, ` transform="translate(${r2(-k * 0.04)} ${r2(-k * 0.05)}) scale(1)"`), "paperFlat");
  s += gD(P(knot, M.balloonDeep) + P(tail, M.balloonDeep), "paperFlat");
  s += gD(ell(cx - w * 0.48, cy - h * 0.55, w * 0.16, h * 0.1, M.balloonLight, ` transform="rotate(-35 ${r2(cx - w * 0.48)} ${r2(cy - h * 0.55)})" opacity="0.85"`), "paperCut");
  let dd = "", dl = "";
  for (const [dx, dy] of BALLOON_DOTS) {
    const x = cx + dx * w * spread, y = cy + dy * h * spread;
    dd += cD(x + 1, y + 1.5, k * dotR, M.dotYDeep);
    dl += cD(x, y, k * dotR * 0.86, M.dotY);
  }
  s += gD(dd, "paperCut") + gD(dl, "paperCut");
  return op < 1 ? `<g opacity="${r2(op)}">${s}</g>` : s;
}
/** Bóng bay vỡ: các mảnh giấy xanh văng ra từ một điểm (chỉ cho q2_exploding). */
export function balloonBurst(cx, cy, k, { seed = 9 } = {}) {
  const rand = rng(seed);
  let back = "", face = "", dots = "";
  for (let i = 0; i < 13; i++) {
    const a = (360 / 13) * i + rand() * 18, dist = k * (0.55 + rand() * 0.75);
    const [x, y] = at(cx, cy, dist, a);
    const sz = k * (0.16 + rand() * 0.14);
    const pts = [at(x, y, sz, a + 20), at(x, y, sz * 0.7, a + 130), at(x, y, sz * 0.9, a + 220), at(x, y, sz * 0.5, a + 300)];
    back += pD(poly(pts.map(([px, py]) => [px + 2, py + 3])), M.balloonDeep);
    face += pD(poly(pts), i % 3 ? M.balloon : M.balloonLight);
    if (i % 2 === 0) dots += cD(x, y, k * 0.06, M.dotY);
  }
  // vài vụn nhỏ gần tâm
  let bits = "";
  for (let i = 0; i < 10; i++) {
    const [x, y] = at(cx, cy, k * (0.15 + rand() * 0.3), rand() * 360);
    bits += cD(x, y, k * 0.04, M.balloonLight);
  }
  return gD(back, "paperFlat") + gD(face, "paperFlat") + gD(dots + bits, "paperCut");
}

// ---------------------------------------------------------------------------
// Hành tinh ngoài Hệ Mặt Trời (bài 7)
export function gasGiant(cx, cy, r, { hot = 0 } = {}) {
  const base = hot ? mix(M.gasBase, M.hot, hot) : M.gasBase, deep = hot ? mix(M.gasDeep, M.hotDeep, hot) : M.gasDeep;
  const s1 = hot ? mix(M.gasStripe1, M.hotLight, hot) : M.gasStripe1, s2 = hot ? mix(M.gasStripe2, M.hotDeep, hot) : M.gasStripe2;
  let s = "";
  if (hot) s += gD(cD(cx, cy, r * 1.35, M.hotLight, ' opacity="0.25"'), "paperCut") + gD(cD(cx, cy, r * 1.15, M.hotLight, ' opacity="0.3"'), "paperCut");
  return s + planet({ cx, cy, r, color: base, deep, stripes: [[-0.55, 0.14, s1], [-0.2, 0.18, s2], [0.15, 0.14, s1], [0.45, 0.16, s2], [0.72, 0.1, s1]] });
}
export function hotRock(cx, cy, r, { seed = 4 } = {}) {
  const rand = rng(seed);
  let s = gD(cD(cx, cy, r * 1.4, M.hotLight, ' opacity="0.22"'), "paperCut") + gD(cD(cx, cy, r * 1.18, M.hotLight, ' opacity="0.3"'), "paperCut");
  s += gD(cD(cx, cy, r, M.hotDeep)) + gD(cD(cx - r * 0.05, cy - r * 0.06, r * 0.9, M.hot), "paperFlat");
  let cracks = "";
  for (let i = 0; i < 6; i++) {
    const [x, y] = at(cx, cy, r * 0.55 * Math.sqrt(rand()), rand() * 360);
    const pts = [];
    for (let j = 0; j < 6; j++) pts.push(at(x, y, r * (0.1 + rand() * 0.1), j * 60 + rand() * 20));
    cracks += pD(blob(pts), i % 2 ? M.hotLight : "#F7C26A");
  }
  return s + gD(cracks, "paperCut");
}
export function blueRock(cx, cy, r, { seed = 6, clouds = true } = {}) {
  const rand = rng(seed);
  const id = uid("clipBR");
  let s = gD(cD(cx, cy, r, M.blueRockDeep)) + gD(cD(cx - r * 0.05, cy - r * 0.06, r * 0.92, M.blueRock), "paperFlat");
  let land = "", cl = "";
  for (let i = 0; i < 4; i++) {
    const [x, y] = at(cx, cy, r * 0.55 * Math.sqrt(rand() + 0.1), i * 90 + rand() * 40);
    const pts = [];
    for (let j = 0; j < 7; j++) pts.push(at(x, y, r * (0.16 + rand() * 0.14), j * 51 + rand() * 15));
    land += pD(blob(pts), M.greenPatch);
  }
  if (clouds) for (let i = 0; i < 3; i++) {
    const y = cy - r * 0.5 + i * r * 0.5 + (rand() - 0.5) * r * 0.1;
    cl += ell(cx + (rand() - 0.5) * r * 0.4, y, r * (0.45 + rand() * 0.2), r * 0.07, T.giay, ' opacity="0.9"');
  }
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx - r * 0.05)}" cy="${r2(cy - r * 0.06)}" r="${r2(r * 0.92)}"/></clipPath></defs><g clip-path="url(#${id})">${gD(land, "paperFlat")}${gD(cl, "paperCut")}</g>`;
  return s;
}
export function icyRock(cx, cy, r, { seed = 8 } = {}) {
  const rand = rng(seed);
  let s = gD(cD(cx, cy, r, M.icyDeep)) + gD(cD(cx - r * 0.05, cy - r * 0.06, r * 0.92, M.icy), "paperFlat");
  let p = "";
  for (let i = 0; i < 5; i++) {
    const [x, y] = at(cx, cy, r * 0.55 * Math.sqrt(rand()), rand() * 360);
    p += cD(x, y, r * (0.08 + rand() * 0.1), M.icyDeep, ' opacity="0.7"');
  }
  return s + gD(p, "paperCut");
}
export function rockPlanet(cx, cy, r, col, deep, { seed = 3 } = {}) {
  const rand = rng(seed);
  let p = "";
  for (let i = 0; i < 4; i++) p += cD(...at(cx, cy, r * 0.5 * Math.sqrt(rand()), rand() * 360), r * (0.1 + rand() * 0.1), deep, ' opacity="0.7"');
  return gD(cD(cx, cy, r, deep)) + gD(cD(cx - r * 0.06, cy - r * 0.07, r * 0.9, col), "paperFlat") + gD(p, "paperCut");
}

// ---------------------------------------------------------------------------
// Mây xám (che sao) và mây trắng ban ngày
export function greyCloud(cx, cy, w, seed = 5, { op = 1 } = {}) {
  const rand = rng(seed);
  let a = "", b = "", c = "";
  for (let i = 0; i < 6; i++) {
    const x = cx - w / 2 + (w * (i + 0.5)) / 6, y = cy - (Math.sin((i / 5) * Math.PI) * w * 0.12) + (rand() - 0.5) * w * 0.04;
    const r = w * (0.12 + Math.sin((i / 5) * Math.PI) * 0.08 + rand() * 0.03);
    a += cD(x + 3, y + 5, r, M.cloudGreyDeep);
    b += cD(x, y, r, M.cloudGrey);
    if (i % 2) c += cD(x - r * 0.2, y - r * 0.25, r * 0.5, M.cloudGreyLight);
  }
  b += rect(cx - w / 2 + w * 0.05, cy - w * 0.02, w * 0.9, w * 0.12, M.cloudGrey, ` rx="${r2(w * 0.05)}"`);
  const s = gD(a, "paperFlat") + gD(b, "paperFlat") + gD(c, "paperCut");
  return op < 1 ? `<g opacity="${op}">${s}</g>` : s;
}

// ---------------------------------------------------------------------------
// Bài 7 read_p1 (và bài 8 q3_planets): vài ngôi sao khác màu, mỗi sao một hai dải quỹ đạo kem mảnh, mỗi dải một hành
// tinh nhỏ. sys = [{ x, y, c (khoá SC), r, orbits: [[bán kính, độ dẹt, góc hành tinh, bán kính hành tinh, màu]] }].
export const PCOL = { grey: [M.grey, M.greyDeep], blue: [M.blueRock, M.blueRockDeep], brown: ["#B9824F", "#8E5E36"], teal: ["#7FB5B0", "#5A8F8A"] };
export function systems(sys) {
  let s = "";
  for (const { x, y, c, r, orbits } of sys) {
    for (const [R, k] of orbits) s += orbitBand({ cx: x, cy: y, r: R, ry: R * k, w: 9, opacity: 0.6, color: M.strip });
    s += starDisc(x, y, r, c, { halo: 1.7 });
    for (const [R, k, a, pr, pc] of orbits) {
      const px = x + R * Math.cos((a * Math.PI) / 180), py = y + R * k * Math.sin((a * Math.PI) / 180);
      const [f, d] = PCOL[pc];
      s += gD(cD(px, py, pr, d)) + gD(cD(px - pr * 0.12, py - pr * 0.14, pr * 0.8, f), "paperFlat");
    }
  }
  return s;
}
