// SK-103 (designer 03/12, lượt 6): hình giấy cắt bài 4 "Dải Ngân Hà" (content/scientist/cac-vi-sao-va-vu-tru/04-dai-ngan-ha.md,
// brief "[hình vẽ]"). Ngân Hà: mẫu chung kit14 galaxyTop / galaxySide, Mặt Trời ở ~nửa bán kính (pm chốt 03/12).
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai4.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, B56, K, PAL, T, C, SC, SP, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, orbitBand, sunDisc, planet, fullMoon, dayCloud, starDisc, starDot, skyDots, roundWin, galaxyTop, galaxySide, milkyBand, sunDot, gasCloud, run,
} from "./kit14.mjs";

const L = "dai-ngan-ha";

/** Dãy đồi tối (như bài 3). */
function hills(W, H, y, { c1 = "#111827", c2 = "#0A0F18", seed = 91, x0 = 0 } = {}) {
  const ridge = (yy, amp, sd, col) => {
    const rand = rng(sd);
    let d = `M${x0 - 10} ${H + 10} L${x0 - 10} ${r2(yy)}`;
    let x = x0 - 10;
    while (x < x0 + W + 10) {
      const nx = x + W * (0.22 + rand() * 0.16);
      d += ` Q${r2((x + nx) / 2)} ${r2(yy - amp * (0.5 + rand()))} ${r2(nx)} ${r2(yy + (rand() - 0.5) * amp * 0.4)}`;
      x = nx;
    }
    return P(d + ` L${x0 + W + 10} ${H + 10} Z`, col);
  };
  return gD(ridge(y, H * 0.05, seed, c1), "paperFlat") + gD(ridge(y + H * 0.05, H * 0.04, seed + 3, c2));
}
/** Khối sao tròn dày đặc (cụm cầu / phần phình): chấm giấy dày ở giữa, thưa ra mép. flat = tỉ lệ dẹt. */
function starBall(cx, cy, R, { n = 260, seed = 92, flat = 1, glow = true, cols = ["white", "yellow", "yellow", "orange"] } = {}) {
  const rand = rng(seed);
  let s = "";
  if (glow) s += gD(ell(cx, cy, R * 1.05, R * 1.05 * flat, SP.bulge, ' opacity="0.22"'), "paperCut") + gD(ell(cx, cy, R * 0.62, R * 0.62 * flat, SP.bulge, ' opacity="0.4"'), "paperCut") + gD(ell(cx, cy, R * 0.3, R * 0.3 * flat, SP.bulgeCore, ' opacity="0.7"'), "paperFlat");
  let d = "";
  for (let i = 0; i < n; i++) {
    const rr = R * Math.pow(rand(), 1.7), a = rand() * Math.PI * 2;
    const c = SC[cols[Math.floor(rand() * cols.length)]];
    d += cD(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * flat, 2.4 + rand() * 3.2, c.face);
  }
  return s + gD(d, "paperCut");
}

// ---------------------------------------------------------------------------
// Đoạn 3 (3:2; khung đọc 3:2 theo image-slots, nên đĩa tròn đặt giữa khung): Ngân Hà nhìn từ trên, không Mặt Trời.
const readP3 = () => doc(R32.W, R32.H, skyDots(R32.W, R32.H, { n: 18, seed: 93, big: 3, avoid: [[512, 342, 340]] }) + galaxyTop(512, 342, 320, { sun: null }), { seed: 6 });
// Đoạn 4 (3:2): nhìn ngang, Mặt Trời ở nửa bán kính.
const readP4 = () => doc(R32.W, R32.H, skyDots(R32.W, R32.H, { n: 22, seed: 94, big: 3, avoid: [[512, 342, 160]] }) + galaxySide(512, 342, 450), { seed: 6 });

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn, cùng đồi): dải sao, sao đều, khối sao tròn.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, SP.space);
    if (kind === "band") s += skyDots(W, H, { n: 8, seed: 95, big: 1, margin: cx - r, avoid: [[cx, cy - 20, 150]] }) + milkyBand(cx - r - 30, cy + r * 0.3, cx, cy - 40, cx + r + 30, cy - r * 0.75, 130, { seed: 96, op: 0.55, dots: 90 });
    else if (kind === "even") {
      let d = "";
      for (let y = cy - r + 20; y < cy + r * 0.55; y += 34) for (let x = cx - r + ((y / 34) % 2) * 17; x < cx + r; x += 34) d += cD(x + ((x * 7 + y * 3) % 11) - 5, y + ((x * 3 + y * 5) % 9) - 4, 2.6, PAL.starHi);
      s += gD(d, "paperCut");
    } else s += skyDots(W, H, { n: 4, seed: 97, big: 0, margin: cx - r, avoid: [[cx, cy - 40, 200]] }) + starBall(cx, cy - 40, 110, { n: 200, glow: false, cols: ["white", "white", "yellow"] });
    return s + hills(W, H, cy + r * 0.55, { seed: 98 });
  });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi (vuông, cùng nền, vật cỡ gần bằng nhau).
const cardBg = (seed, avoid = [[512, 512, 400]]) => skyDots(SQ.W, SQ.H, { n: 18, seed, big: 2, avoid });
function card(kind) {
  const { W, H } = SQ;
  const cx = 512, cy = 512;
  let s = "";
  if (kind === "galaxy") s += cardBg(101) + galaxyTop(cx, cy, 400, { sun: null });
  else if (kind === "arm") {
    // một đoạn nhánh xoắn: cung rộng nhiều lớp, hai đầu nhạt
    s += cardBg(102);
    const rand = rng(103);
    let back = "", mid = "", front = "", dots = "";
    for (let i = 0; i < 60; i++) {
      const t = i / 59, a = 200 + t * 120, rr = 560 - 160 * t;
      const [x, y] = at(cx + 40, cy + 470, rr, a);
      const fade = Math.sin(Math.PI * t);
      const pr = 95 * (0.4 + 0.6 * fade) * (0.85 + rand() * 0.3);
      back += cD(x + 4, y + 5, pr * 1.2, SP.armBlueDeep, ` opacity="${r2(0.3 + 0.7 * fade)}"`);
      mid += cD(x, y, pr, SP.armBlue, ` opacity="${r2(0.3 + 0.7 * fade)}"`);
      if (i % 3 === 0) front += cD(x + (rand() - 0.5) * pr * 0.5, y + (rand() - 0.5) * pr * 0.5, pr * 0.42, SP.armCream, ` opacity="${r2(0.3 + 0.7 * fade)}"`);
      for (let k = 0; k < 4; k++) dots += cD(x + (rand() - 0.5) * pr * 1.8, y + (rand() - 0.5) * pr * 1.8, 2.5 + rand() * 3, PAL.starHi, ` opacity="${r2(0.4 + 0.6 * fade)}"`);
    }
    s += gD(back, "paperFlat") + gD(mid, "paperFlat") + gD(front, "paperCut") + gD(dots, "paperCut");
  } else if (kind === "nearby") {
    s += cardBg(104, [[cx, cy, 440]]);
    const pos = [[-300, -260, "red", 26], [-60, -330, "white", 20], [250, -280, "blue", 30], [330, -40, "orange", 22], [290, 250, "white", 24], [40, 330, "red", 18], [-250, 290, "blue", 22], [-340, 30, "orange", 26], [-150, -110, "white", 16], [160, 110, "red", 16]];
    for (const [dx, dy, c, r] of pos) s += starDisc(cx + dx, cy + dy, r, c, { halo: 1.7 });
    s += starDisc(cx, cy, 52, "yellow", { halo: 1.8 });
  } else if (kind === "solar") {
    s += cardBg(105, [[cx, cy, 420]]);
    for (const [r, a, pr, col, deep] of [[160, -40, 20, "#B5A99A", "#8F8476"], [270, 130, 30, K.planetGreen, K.planetGreenDeep], [380, 40, 26, "#C9744A", "#A0552F"]]) {
      s += orbitBand({ cx, cy, r, w: 9, opacity: 0.5 });
      const [x, y] = at(cx, cy, r, a);
      s += planet({ cx: x, cy: y, r: pr, color: col, deep });
    }
    s += sunDisc({ cx, cy, r: 70, rays: 12 });
  } else s += cardBg(106) + earth({ cx, cy, R: 330, night: false });
  return doc(W, H, s, { seed: 6 });
}
// Nền bảng (5:6): năm tầng cao bằng nhau, mép cong lõm ôm tầng dưới như bát lồng nhau; trên chàm sẫm có sao.
function stackBg() {
  const { W, H } = B56;
  const cols = [SP.space, "#24314B", "#2F3E5B", "#3B4C6C", "#4A5C7E"];
  const h = H / 5;
  let s = rect(0, 0, W, H, cols[0]) + skyDots(W, h, { n: 10, seed: 107, big: 1, rMax: 3 });
  for (let i = 1; i < 5; i++) {
    const y = i * h;
    s += gD(pD(`M-10 ${r2(y - 24)} Q${r2(W / 2)} ${r2(y + 30)} ${W + 10} ${r2(y - 24)} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, cols[i]), "paperFlat");
  }
  return doc(W, H, s, { seed: 7, bg: cols[0] });
}

// ---------------------------------------------------------------------------
// Thí nghiệm "Thiên hà bằng gạo": bàn gỗ nhạt, tường kem, đĩa nhựa trắng, gạo.
const RICE = "#F4EEDC", RICE_D = "#D8CDB0";
function grains(cx, cy, rx, ry, n, seed, { size = 1 } = {}) {
  const rand = rng(seed);
  let d = "", sh = "";
  for (let i = 0; i < n; i++) {
    const rr = Math.sqrt(rand()), a = rand() * Math.PI * 2;
    const x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry, rot = rand() * 180;
    sh += `<ellipse cx="${r2(x + 1)}" cy="${r2(y + 1.5)}" rx="${r2(6 * size)}" ry="${r2(2.6 * size)}" fill="${RICE_D}" transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"/>`;
    d += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(5.4 * size)}" ry="${r2(2.3 * size)}" fill="${RICE}" transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"/>`;
  }
  return gD(sh, "paperCut") + gD(d, "paperCut");
}
/** Đĩa nhựa trắng: elip (ry nhỏ = nhìn nghiêng), vành và lòng đĩa. */
function plate(cx, cy, rx, ry) {
  return gD(ell(cx, cy + Math.max(3, ry * 0.08), rx, ry, "#D9D3C6")) + gD(ell(cx, cy, rx, ry, "#FBF8F1"), "paperFlat") + gD(ell(cx, cy, rx * 0.8, ry * 0.8, "#F1ECE0"), "paperCut");
}
/** Cảnh mép bàn nhìn ngang (tường kem, mặt bàn là dải mỏng). */
function tableSide(W, H, ty) {
  return rect(0, 0, W, H, K.wall) + gD(rect(-10, ty, W + 20, 26, C.woodLight)) + gD(rect(-10, ty + 26, W + 20, H, C.wood), "paperFlat") + gD(rect(-10, ty + 60, W + 20, 4, C.woodDeep), "paperCut");
}
function pred(kind) {
  const { W, H } = R32;
  const ty = 470, cx = 512;
  if (kind === "round") {
    let s = rect(0, 0, W, H, C.woodLight);
    let seams = "";
    for (let y = 60; y < H; y += 150) seams += rect(-10, y, W + 20, 4, C.woodDeep);
    s += gD(seams, "paperCut") + plate(cx, 342, 270, 270) + grains(cx, 342, 205, 205, 230, 108);
    return docLight(W, H, s);
  }
  let s = tableSide(W, H, ty);
  s += gD(rect(cx - 440, ty - 28, 880, 28, "#FBF8F1", ' rx="14"')) + gD(rect(cx - 430, ty - 10, 860, 10, "#D9D3C6"), "paperCut");
  if (kind === "line") s += grains(cx, ty - 50, 400, 18, 210, 109, { size: 2.6 });
  else s += grains(cx, ty - 42, 360, 4, 4, 110, { size: 3.2 });
  return docLight(W, H, s);
}
function step1() {
  const { W, H } = R85;
  let s = rect(0, 0, W, H, C.woodLight);
  let seams = "";
  for (let y = 80; y < H; y += 160) seams += rect(-10, y, W + 20, 4, C.woodDeep);
  s += gD(seams, "paperCut") + plate(512, 320, 330, 200) + grains(512, 320, 262, 158, 330, 111);
  s += grains(880, 520, 30, 18, 5, 112) + grains(150, 140, 20, 12, 3, 113);
  return docLight(W, H, s);
}
function step3() {
  const { W, H } = R85;
  const ty = 430;
  let s = tableSide(W, H, ty);
  s += gD(ell(600, ty - 8, 300, 16, "#FBF8F1")) + gD(ell(600, ty - 12, 250, 9, "#F1ECE0"), "paperCut") + grains(600, ty - 16, 220, 5, 90, 114, { size: 1.3 });
  // chấm đỏ son lơ lửng ngang mặt đĩa, ngay mép bàn bên trái (chỗ mắt nhìn)
  s += gD(cD(120, ty - 16, 34, T.do_son)) + gD(cD(111, ty - 25, 11, "#C8644D"), "paperCut");
  return docLight(W, H, s);
}
function step4() {
  const { W, H } = R85;
  const m = 24, gap = 24, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  let s = `<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter></defs>`;
  const x1 = m, x2 = m + pw + gap;
  s += `<rect x="${x1}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${C.woodLight}" filter="url(#sh)"/>`;
  s += plate(x1 + pw / 2, m + ph / 2, 190, 190) + grains(x1 + pw / 2, m + ph / 2, 145, 145, 150, 115);
  s += `<defs><clipPath id="s4r"><rect x="${r2(x2)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8"/></clipPath></defs>`;
  s += `<rect x="${r2(x2)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${K.wall}" filter="url(#sh)"/>`;
  s += `<g clip-path="url(#s4r)">${gD(rect(x2 - 10, m + ph * 0.6, pw + 20, 22, C.woodLight))}${gD(rect(x2 - 10, m + ph * 0.6 + 22, pw + 20, ph, C.wood), "paperFlat")}${gD(rect(x2 + pw / 2 - 190, m + ph * 0.6 - 10, 380, 10, "#FBF8F1", ' rx="5"'))}</g>`;
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q2 thẻ từ (vuông): phần phình, quả cầu sao.
const q2Bulge = () => doc(SQ.W, SQ.H, cardBg(116, [[512, 512, 430]]) + starBall(512, 512, 380, { n: 420, flat: 0.62, seed: 117 }), { seed: 6 });
const q2Sphere = () => doc(SQ.W, SQ.H, cardBg(118, [[512, 512, 420]]) + starBall(512, 512, 360, { n: 520, flat: 1, seed: 119, glow: false, cols: ["white", "yellow", "white", "blue"] }), { seed: 6 });

// ---------------------------------------------------------------------------
// q3 (4:5): dải sao vắt ngang trời đêm trên đồi; bốn kiểu che.
function q3(kind) {
  const { W, H } = P45;
  const hy = 760;
  let s = skyDots(W, H, { n: 16, seed: 120, big: 2, avoid: [[W / 2, 430, 220]] });
  if (kind === "empty") {
    const id = "gap";
    s += `<defs><mask id="${id}"><rect width="${W}" height="${H}" fill="#FFFFFF"/><ellipse cx="${W / 2 + 20}" cy="420" rx="120" ry="95" fill="#000000"/></mask></defs>`;
    s += `<g mask="url(#${id})">${milkyBand(-60, 640, W / 2, 380, W + 60, 230, 200, { seed: 121, op: 0.6, dots: 120 })}</g>`;
  } else s += milkyBand(-60, 640, W / 2, 380, W + 60, 230, 200, { seed: 121, op: 0.6, dots: 120 });
  if (kind === "dust") {
    const rand = rng(122);
    let outer = "", inner = "";
    for (let i = 0; i < 11; i++) {
      const t = i / 10, x = W / 2 - 200 + t * 420, y = 470 - t * 110 + (rand() - 0.5) * 40, r = 70 + Math.sin(Math.PI * t) * 60 + rand() * 20;
      outer += cD(x, y, r * 1.2, "#7A5340");
      inner += cD(x + (rand() - 0.5) * 20, y + 8, r * 0.85, SP.gasBrownDeep);
    }
    s += gD(outer, "paperE", ' opacity="0.75"') + gD(inner, "paperFlat");
    s += gD(cD(W / 2 - 170, 360, 3.5, PAL.starHi, ' opacity="0.6"') + cD(W / 2 + 190, 470, 3.5, PAL.starHi, ' opacity="0.6"') + cD(W / 2 + 150, 340, 3, PAL.starHi, ' opacity="0.5"'), "paperCut");
  } else if (kind === "moon") {
    s += gD(pD(poly([[640, 150], [700, 150], [560, 620], [220, 620]]), "#8E949E", ' opacity="0.42"'), "paperCut");
    s += fullMoon(670, 140, 62);
  } else if (kind === "clouds") {
    s += dayCloud(240, 640, 330, 3, { col: "#8C939C", shade: "#6F7680" }) + dayCloud(600, 610, 300, 5, { col: "#8C939C", shade: "#6F7680" });
  }
  s += hills(W, H, hy, { seed: 123 });
  return doc(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// q4 (4:5): thiên hà nhìn ngang, chỉ khác chỗ chấm vàng.
function q4(kind) {
  const { W, H } = P45;
  const pos = { inside: { x: 0.5, y: 0 }, centre: { x: 0, y: 0 }, above: { x: 0.12, y: -0.62 }, edge: { x: 1.2, y: 0 } }[kind];
  return doc(W, H, skyDots(W, H, { n: 18, seed: 124, big: 2, avoid: [[W / 2, H / 2, 120]] }) + galaxySide(360, H / 2 + 40, 330, { sun: pos, sunR: 18 }), { seed: 8 });
}

// ---------------------------------------------------------------------------
// q5 (4:5, khung tròn nền chàm): tàu trong đĩa, thiên hà bầu dục, trống, máy ảnh.
function craft(x, y, s) {
  const tf = ` transform="translate(${x} ${y}) rotate(-20)"`;
  return gD(`<g${tf}>${rect(-s, -s * 0.28, s * 1.6, s * 0.56, T.giay, ` rx="${r2(s * 0.2)}"`)}${pD(poly([[s * 0.6, -s * 0.28], [s * 1.1, 0], [s * 0.6, s * 0.28]]), T.giay)}${rect(-s * 0.4, -s * 0.95, s * 0.5, s * 0.6, T.giay_lom)}${rect(-s * 0.4, s * 0.35, s * 0.5, s * 0.6, T.giay_lom)}</g>`) + gD(`<g${tf}>${cD(s * 0.2, 0, s * 0.13, T.cham)}</g>`, "paperCut");
}
function camera(x, y, s) {
  const tf = ` transform="translate(${x} ${y}) rotate(-25)"`;
  return gD(`<g${tf}>${rect(-s, -s * 0.6, s * 2, s * 1.2, "#8F8C86", ` rx="${r2(s * 0.14)}"`)}${rect(-s * 0.7, -s * 0.82, s * 0.6, s * 0.3, "#7A7772", ` rx="${r2(s * 0.06)}"`)}</g>`) +
    gD(`<g${tf}>${cD(s * 0.15, 0, s * 0.5, "#5E5C58")}${cD(s * 0.15, 0, s * 0.36, "#3F4A5E")}${cD(s * 0.05, -s * 0.1, s * 0.1, "#9FB2C8")}</g>`, "paperFlat") +
    gD(`<g${tf}>${rect(s * 0.55, -s * 0.48, s * 0.28, s * 0.16, "#ABA8A1")}</g>`, "paperCut");
}
function q5(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = "";
    if (kind === "outside") {
      s += skyDots(W, H, { n: 10, seed: 125, big: 1, margin: cx - r, avoid: [[cx, cy, 120]] }) + galaxySide(cx, cy, 345, { sunR: 13 });
      s += craft(cx - 345 * 0.5 + 62, cy - 34, 40);
    } else if (kind === "not_spiral") {
      s += skyDots(W, H, { n: 12, seed: 126, big: 1, margin: cx - r, avoid: [[cx, cy, 260]] });
      for (const [k, c, op] of [[1, SP.armBlueDeep, 0.35], [0.8, SP.armCream, 0.55], [0.58, SP.bulge, 0.8], [0.34, SP.bulgeCore, 1]]) s += gD(ell(cx, cy, 250 * k, 160 * k, c, ` opacity="${op}"`), k === 1 ? "paperCut" : "paperFlat");
    } else if (kind === "no_spirals") s += skyDots(W, H, { n: 9, seed: 127, big: 1, margin: cx - r + 20 });
    else s += skyDots(W, H, { n: 18, seed: 128, big: 3, margin: cx - r, avoid: [[cx - 30, cy + 110, 170]] }) + camera(cx - 30, cy + 110, 110);
    return s;
  }, { r: 360 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): trái thiên hà xoắn từ trên, phải trời đêm trên đồi với dải sao mờ chéo.
function openQ() {
  const { W, H } = R52;
  const m = 16, gap = 16, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  let s = `<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter></defs>`;
  [m, m + pw + gap].forEach((x, i) => {
    s += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8" fill="${SP.space}" filter="url(#sh)"/>`;
    s += `<defs><clipPath id="oq${i}"><rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="8"/></clipPath></defs>`;
    const inner = i === 0
      ? skyDots(pw, ph, { n: 8, seed: 129, big: 1, avoid: [[pw / 2, ph / 2, 170]] }) + galaxyTop(pw / 2, ph / 2, 165, { sun: null, dots: false })
      : skyDots(pw, ph, { n: 10, seed: 130, big: 1 }) + milkyBand(-30, ph * 0.75, pw * 0.5, ph * 0.4, pw + 30, ph * 0.05, 80, { seed: 131, op: 0.4, dots: 50 }) + hills(pw, ph, ph * 0.8, { seed: 132 });
    s += `<g clip-path="url(#oq${i})"><g transform="translate(${r2(x)} ${m})">${inner}</g></g>`;
  });
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_think_band`, () => think("band")],
  [`${L}.learn.read.read_think_even`, () => think("even")],
  [`${L}.learn.read.read_think_ball`, () => think("ball")],
  [`${L}.arrange.arrange_galaxy`, () => card("galaxy")],
  [`${L}.arrange.arrange_arm`, () => card("arm")],
  [`${L}.arrange.arrange_nearby`, () => card("nearby")],
  [`${L}.arrange.arrange_solar`, () => card("solar")],
  [`${L}.arrange.arrange_earth`, () => card("earth")],
  [`${L}.arrange.background_image`, stackBg],
  [`${L}.experiment.exp.exp_pred_line`, () => pred("line")],
  [`${L}.experiment.exp.exp_pred_round`, () => pred("round")],
  [`${L}.experiment.exp.exp_pred_few`, () => pred("few")],
  [`${L}.experiment.exp.exp_s1`, step1],
  [`${L}.experiment.exp.exp_s3`, step3],
  [`${L}.experiment.exp.exp_s4`, step4],
  [`${L}.q2.q2_bulge`, q2Bulge],
  [`${L}.q2.q2_sphere`, q2Sphere],
  [`${L}.q3.q3_dust`, () => q3("dust")],
  [`${L}.q3.q3_empty`, () => q3("empty")],
  [`${L}.q3.q3_moon`, () => q3("moon")],
  [`${L}.q3.q3_clouds`, () => q3("clouds")],
  [`${L}.q4.q4_inside`, () => q4("inside")],
  [`${L}.q4.q4_centre`, () => q4("centre")],
  [`${L}.q4.q4_above`, () => q4("above")],
  [`${L}.q4.q4_edge`, () => q4("edge")],
  [`${L}.q5.q5_outside`, () => q5("outside")],
  [`${L}.q5.q5_not_spiral`, () => q5("not_spiral")],
  [`${L}.q5.q5_no_spirals`, () => q5("no_spirals")],
  [`${L}.q5.q5_camera`, () => q5("camera")],
  [`${L}.open_response.open`, openQ],
], "sk103-4");
