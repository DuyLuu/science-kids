// SK-105 (designer 1, 03/12, lượt 7): hình giấy cắt bài 2 "Vì sao xích đạo nóng và hai cực lạnh?"
// (content/scientist/khi-hau-tren-trai-dat/02-vi-sao-xich-dao-nong.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai2.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, tornBand, leafyTree, sunSky, dayCloud,
  globeZones, skySquare, windRibbon, taperPath, sunBeam, lightPatch, snowFlakes, flake, miniCloud, miniSun, starField, ghost,
  SKY, ICE, ZONE, SEA, SUN, PAL, run,
} from "./kit14.mjs";

const L = "vi-sao-xich-dao-nong";

// ---------------------------------------------------------------------------
// w1 (4:3): cánh đồng cỏ chiều muộn, Mặt Trời cam thấp bên trái, bóng hai cây đổ dài sang phải.
function w1() {
  const { W, H } = Q43;
  const gy = 520;
  let s = rect(-4, -4, W + 8, gy + 10, "#EFCF9F") + rect(-4, -4, W + 8, 220, "#E9BE8E") + rect(-4, -4, W + 8, 110, "#D9A98A");
  s += sunSky(120, gy - 30, 58, { rays: 0 });
  s += gD(pD(`M-10 ${gy - 10} Q300 ${gy - 40} 620 ${gy - 18} Q840 ${gy - 6} ${W + 10} ${gy - 24} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, "#8DA35C"));
  s += gD(rect(-10, gy, W + 20, H - gy + 10, "#A2B56C"), "paperFlat");
  for (const [x, h, len] of [[360, 250, 460], [640, 200, 330]]) {
    s += gD(pD(`M${x - 10} ${gy + 30} L${x + len} ${gy + 52} Q${x + len + 30} ${gy + 62} ${x + len} ${gy + 72} L${x + 10} ${gy + 40} Z`, "#5F7444", ' opacity="0.75"'), "paperCut");
    s += leafyTree(x, gy + 36, h, x);
  }
  return docLight(W, H, s, { seed: 4 });
}

// w2_tomorrow (4:5 nền kem): một ô bầu trời nhạt như giấy can, bóng mờ của mây và Mặt Trời.
function w2Tomorrow() {
  const { W, H } = P45;
  const sz = 520, x = (W - sz) / 2, y = (H - sz) / 2;
  let s = `<g opacity="0.5">${gD(rect(x + 18, y + 24, sz, sz, "#D3C5A6", ' rx="60"') + rect(x, y, sz, sz, "#E9E0CC", ' rx="60"'), "paperFlat")}</g>`;
  s += `<g opacity="0.3">${gD(miniSun(x + sz * 0.36, y + sz * 0.38, sz * 0.13) + miniCloud(x + sz * 0.58, y + sz * 0.6, sz * 0.5, "#FFFFFF", "#D0D6D9"), "paperCut")}</g>`;
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Đất cát nhìn nghiêng trong khung (x, y, w, h): trời, mặt cát dày.
function sandFrame(x, y, w, h, id) {
  const gy = y + h * 0.7;
  const inner = rect(x - 2, y - 2, w + 4, h + 4, SKY.day) + gD(rect(x - 4, gy, w + 8, h * 0.32, "#C9AA74"), "paperFlat") + gD(rect(x - 4, gy + 8, w + 8, h * 0.32, "#E2C690"), "paperFlat");
  return { gy, body: gD(rect(x - 10, y - 10, w + 20, h + 20, T.giay_lom, ' rx="12"'), "paperLift") + `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath></defs><g clip-path="url(#${id})">${inner}` };
}
// Đoạn 1 (3:2): hai khung cùng mặt cát: nắng thẳng (vệt nhỏ đậm) · nắng xiên (vệt dài loe nhạt).
function readP1() {
  const { W, H } = R32;
  const fw = 440, fh = 520, y0 = (H - fh) / 2, bw = 90;
  let s = "";
  const A = sandFrame(50, y0, fw, fh, "p1a");
  s += A.body + sunBeam([50 + fw / 2, y0 - 20], [50 + fw / 2, A.gy + 4], bw, { taper: 1 }) + lightPatch(50 + fw / 2, A.gy + 14, bw / 2 + 4, 14) + "</g>";
  const B = sandFrame(W - 50 - fw, y0, fw, fh, "p1b");
  const xb = W - 50 - fw, ang = 26 * Math.PI / 180, len = bw / Math.sin(ang);
  const hitC = xb + fw * 0.56, S = [hitC - Math.cos(ang) * 700, B.gy + 4 - Math.sin(ang) * 700];
  s += B.body + sunBeam(S, [hitC, B.gy + 4], bw, { taper: 1 }) + lightPatch(hitC + 10, B.gy + 14, len / 2, 16, { hot: false }) + "</g>";
  return docLight(W, H, s, { seed: 6 });
}

// Quả cầu đới bên phải + dải nắng song song từ mép trái. Ở giữa chạm gần thẳng (vệt nhỏ đậm), gần cực lướt xiên.
function globeBeams(W, H, cx, cy, R, { lats = [-62, -36, 0, 36, 62], bw = 46 } = {}) {
  let s = "";
  let beams = "", patches = "";
  for (const lat of lats) {
    const a = (lat * Math.PI) / 180, y = cy + R * Math.sin(a), xHit = cx - R * Math.cos(a);
    beams += sunBeam([-10, y], [xHit + 6, y], bw, { taper: 1, op: 0.82 });
    // vệt sáng trên mặt cầu: thấu kính dọc mép cầu, dài theo 1/cos(lat)
    const k = 1 / Math.max(0.3, Math.cos(a)), hot = Math.abs(lat) < 10;
    const half = (bw / 2) * k;
    patches += gD(ell(xHit + 10, y, 12 + (hot ? 4 : 0), half, hot ? SUN.hot : SUN.pale, ` opacity="${hot ? 0.95 : 0.8}" transform="rotate(${r2(lat)} ${r2(xHit + 10)} ${r2(y)})"`), "paperFlat");
  }
  s += globeZones(cx, cy, R) + beams + patches;
  return s;
}
const readP3 = () => docLight(R32.W, R32.H, globeBeams(R32.W, R32.H, 690, 342, 270), { seed: 8 });

// ---------------------------------------------------------------------------
// Vùng băng cực nhìn nghiêng trong khung (0, 0, W, H). horizon = phần H.
function polar(W, H, { hz = 0.6, sky = SKY.polar, ground = "ice", seaRight = false, pile = 0, puddles = false, frost = false } = {}) {
  const gy = H * hz;
  let s = rect(-4, -4, W + 8, H + 8, sky);
  if (seaRight) s += gD(rect(W * 0.7, gy - 6, W * 0.32, H, SEA.deep), "paperFlat") + gD(rect(W * 0.7, gy, W * 0.32, H, "#3E6788"), "paperFlat");
  const right = seaRight ? W * 0.72 : W + 10;
  const col = ground === "ice" ? [ICE.deep, ICE.face] : ground === "soil" ? ["#4A3524", "#5E4430"] : ["#5E8445", "#7FA55A"];
  if (pile) {
    s += gD(pD(`M-10 ${gy + 10} L-10 ${gy - pile * 0.7} L${W * 0.18} ${gy - pile} L${W * 0.34} ${gy - pile * 0.62} L${W * 0.52} ${gy - pile * 1.08} L${W * 0.7} ${gy - pile * 0.7} L${W * 0.86} ${gy - pile * 0.94} L${W + 10} ${gy - pile * 0.6} L${W + 10} ${gy + 10} Z`, ICE.blue));
    s += gD(pD(`M-10 ${gy + 10} L-10 ${gy - pile * 0.5} L${W * 0.2} ${gy - pile * 0.76} L${W * 0.4} ${gy - pile * 0.42} L${W * 0.56} ${gy - pile * 0.82} L${W * 0.76} ${gy - pile * 0.5} L${W + 10} ${gy - pile * 0.44} L${W + 10} ${gy + 10} Z`, ICE.face), "paperFlat");
  }
  s += gD(pD(tornBand(-10, right, gy, H + 10, 7, 5, 70), col[0]));
  s += gD(pD(tornBand(-10, right, gy + 10, H + 10, 5, 9, 60), col[1]), "paperFlat");
  if (ground === "ice" && !pile) s += gD(pD(`M-10 ${gy - 2} L${W * 0.1} ${gy - 34} L${W * 0.2} ${gy - 12} L${W * 0.33} ${gy - 46} L${W * 0.45} ${gy - 4} Z`, ICE.blue, ' opacity="0.6"'), "paperCut");
  if (puddles) for (const [x, y, rx] of [[0.25, 0.8, 70], [0.6, 0.88, 90], [0.82, 0.76, 50]]) s += gD(ell(W * x, H * y, rx, rx * 0.2, "#7FA9C4"), "paperCut");
  if (frost) {
    let cr = "";
    for (const [x0, y0, x1, y1] of [[0.1, 0.72, 0.36, 0.86], [0.5, 0.78, 0.8, 0.7], [0.3, 0.92, 0.62, 0.96]]) cr += pD(taperPath([W * x0, H * y0], [W * x1, H * y1], 4, 9, 18, 10).d, ICE.crack);
    s += gD(cr, "paperCut") + snowFlakes(0, gy + 20, W, H, 10, { r: 8, col: "#FFFFFF", seed: 3 });
  }
  return { s, gy };
}
/** Mặt Trời thấp: đĩa cam (ánh chiều tà), ba lớp giấy, không tia. */
const lowSun = (x, y, r) => gD(cD(x + r * 0.06, y + r * 0.08, r, "#C9662F")) + gD(cD(x, y, r, "#E8873A"), "paperFlat") + gD(cD(x - r * 0.08, y - r * 0.08, r * 0.7, "#F2AA5E"), "paperCut");

// Đoạn 4 (3:2): mặt băng, trời dày; nắng dài mảnh chiếu xiên từ trái thành vệt dài nhạt; dải mờ bật ngược lên;
// mép phải là biển xanh thẫm không bị phản chiếu.
function readP4() {
  const { W, H } = R32;
  const P = polar(W, H, { hz: 0.66, sky: "#B7D0DD", seaRight: true });
  let s = P.s + gD(rect(-4, 0, W + 8, P.gy * 0.55, "#A3C3D4", ' opacity="0.65"'), "paperCut");
  const hits = [240, 380, 520];
  for (const hx of hits) s += sunBeam([hx - 600, P.gy - 270], [hx, P.gy + 4], 30, { taper: 1, op: 0.85 });
  s += lightPatch(390, P.gy + 18, 230, 14, { hot: false });
  for (const hx of hits) s += sunBeam([hx + 30, P.gy - 6], [hx + 380, P.gy - 300], 22, { taper: 1, op: 0.38 });
  return docLight(W, H, s, { seed: 3 });
}

// Dừng lại nghĩ (khung tròn): hot = băng tan thành cỏ xanh, Mặt Trời cao chói; cool = băng trắng, Mặt Trời sát chân trời.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const hot = kind === "hot";
    const P = polar(2 * r, 2 * r, { hz: 0.62, sky: hot ? SKY.day : SKY.polar, ground: hot ? "grass" : "ice" });
    let s = `<g transform="translate(${r2(cx - r)} ${r2(cy - r)})">${P.s}`;
    s += hot ? sunSky(r, r * 0.42, r * 0.17, { rays: 14 }) : lowSun(r * 0.62, P.gy - r * 0.06, r * 0.13);
    return s + "</g>";
  });
}

// Đoạn 5 (3:2): hai khung cùng vùng băng: hè (Mặt Trời thấp, bốn năm bản mờ đi ngang sát chân trời) · đông (trời chàm, sao).
function circlingSun(W, gy, r, n = 5, { x0 = 0.18, x1 = 0.82 } = {}) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = W * (x0 + (x1 - x0) * t), y = gy - r * 1.6 - Math.sin(Math.PI * t) * r * 1.4;
    s += ghost(lowSun(x, y, r), 0.28 + 0.72 * t);
  }
  return s;
}
function readP5() {
  const { W, H } = R32;
  const fw = 450, fh = 520, y0 = (H - fh) / 2;
  const frame = (x, inner, id) => gD(rect(x - 10, y0 - 10, fw + 20, fh + 20, T.giay_lom, ' rx="12"'), "paperLift") + `<defs><clipPath id="${id}"><rect x="${x}" y="${y0}" width="${fw}" height="${fh}" rx="6"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${x} ${y0})">${inner}</g></g>`;
  const A = polar(fw, fh, { hz: 0.66 });
  const sum = A.s + circlingSun(fw, A.gy, 30);
  const B = polar(fw, fh, { hz: 0.66, sky: SKY.night });
  const win = B.s.replace(new RegExp(ICE.face, "g"), "#A9B7C6").replace(new RegExp(ICE.deep, "g"), "#7D8EA3").replace(new RegExp(ICE.blue, "g"), "#5D6F88") + starField({ W: fw, H: fh * 0.6, n: 22, seed: 7 });
  return docLight(W, H, frame(40, sum, "p5a") + frame(W - 40 - fw, win, "p5b"), { seed: 10 });
}

// ---------------------------------------------------------------------------
// Chơi: năm thẻ vuông nền kem, cùng mặt cắt vùng cực, cùng Mặt Trời cam sát mép trái.
function arrange(kind) {
  const { W, H } = SQ;
  const fx = 70, fy = 150, fw = W - 140, fh = H - 300, id = `ar${kind}`;
  const gy = fh * 0.66, skyTop = fh * 0.12;
  let in_ = rect(-4, -4, fw + 8, fh + 8, "#CFE1EA") + rect(-4, skyTop, fw + 8, gy - skyTop, "#B2CEDC", ' opacity="0.8"');
  in_ += gD(pD(tornBand(-10, fw + 10, gy, fh + 10, 6, 5, 70), ICE.deep)) + gD(pD(tornBand(-10, fw + 10, gy + 10, fh + 10, 5, 9, 60), ICE.face), "paperFlat");
  // lớp không khí dày: ba dải trời trong mờ chồng nhau phía trên băng
  for (let i = 0; i < 3; i++) in_ += gD(rect(-4, skyTop + 40 + i * 70, fw + 8, gy - skyTop - 40 - i * 70, "#9FC0D2", ' opacity="0.28"'), "paperCut");
  const sx = 78, sy = gy - 62;
  in_ += lowSun(sx, sy, 52);
  const hit = [fw * 0.7, gy + 4];
  const dir = [hit[0] - sx, hit[1] - sy], dl = Math.hypot(...dir), u = [dir[0] / dl, dir[1] / dl];
  const P0 = [sx + u[0] * 56, sy + u[1] * 56];
  const seg = (t0, t1, op) => sunBeam([P0[0] + u[0] * dl * t0, P0[1] + u[1] * dl * t0], [P0[0] + u[0] * dl * t1, P0[1] + u[1] * dl * t1], 46, { taper: 1, op });
  if (kind === "slant") in_ += seg(0, 0.42, 0.9);
  if (kind === "air") in_ += seg(0, 0.3, 0.9) + seg(0.3, 0.5, 0.62) + seg(0.5, 0.66, 0.4) + seg(0.66, 0.76, 0.2);
  if (kind === "spread" || kind === "reflect") {
    in_ += seg(0, 0.9, 0.85) + lightPatch(hit[0] - 30, gy + 16, 190, 14, { hot: false });
    if (kind === "reflect") for (const dx of [-110, 0, 110]) in_ += sunBeam([hit[0] + dx - 20, gy], [hit[0] + dx + 150, gy - 320], 30, { taper: 1, op: 0.42 });
  }
  if (kind === "cold") {
    let cr = "";
    for (const [x0, y0, x1, y1] of [[0.1, 0.78, 0.4, 0.86], [0.5, 0.8, 0.86, 0.74], [0.3, 0.93, 0.66, 0.96]]) cr += pD(taperPath([fw * x0, fh * y0], [fw * x1, fh * y1], 4, 9, 14, 10).d, ICE.crack);
    in_ += gD(cr, "paperCut") + snowFlakes(0, gy + 20, fw, fh, 9, { r: 9, seed: 5 });
  }
  const s = gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="14"'), "paperLift") + `<defs><clipPath id="${id}"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="8"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${fx} ${fy})">${in_}</g></g>`;
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Q2: bốn thẻ từ 1:1 nền kem.
function q2(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "latitude") {
    const cx = W / 2, cy = H / 2, R = 300;
    s += globeZones(cx, cy, R, { zones: false, equator: false });
    for (const [lat, bold] of [[-48, 0], [-22, 0], [0, 0], [22, 0], [48, 0], [68, 1]]) {
      const y = cy - R * Math.sin((lat * Math.PI) / 180), rx = R * Math.cos((lat * Math.PI) / 180), ry = rx * 0.12;
      const t = bold ? 16 : 8;
      const ring = `M${r2(cx - rx)} ${r2(y)} A${r2(rx)} ${r2(ry)} 0 0 0 ${r2(cx + rx)} ${r2(y)} L${r2(cx + rx - 2)} ${r2(y - t)} A${r2(rx - 2)} ${r2(ry)} 0 0 1 ${r2(cx - rx + 2)} ${r2(y - t)} Z`;
      s += gD(pD(ring, bold ? T.vang_hoe : "#FBF1D6", bold ? "" : ' opacity="0.9"'), "paperFlat");
    }
  } else if (kind === "temperature") {
    const x = W / 2, top = 180, bot = 760;
    s += gD(rect(x - 52, top, 104, bot - top, "#E9E3D6", ' rx="52"') + cD(x, bot + 30, 96, "#E9E3D6"));
    s += gD(rect(x - 22, top + 40, 44, bot - top - 20, "#F8F5EE", ' rx="22"'), "paperCut");
    s += gD(rect(x - 22, (top + bot) / 2 + 20, 44, bot - (top + bot) / 2 + 10, T.do_son, ' rx="10"') + cD(x, bot + 30, 66, T.do_son), "paperFlat");
    s += gD(cD(x - 20, bot + 10, 18, "#C8644D"), "paperCut");
  } else if (kind === "season") {
    const x = W / 2, by = 820, h = 640;
    s += gD(pD(poly([[x - 34, by], [x + 34, by], [x + 20, by - h * 0.5], [x - 20, by - h * 0.5]]), C.bark));
    const cy = by - h * 0.66, R = 250;
    const quad = [["#E8A9A0", "#D98C82", -180, -90], ["#7FA55A", "#5F8445", -90, 0], ["#E0893A", "#B0632A", 0, 90], ["#E9EEF0", "#BFCDD3", 90, 180]];
    for (const [f, d, a0, a1] of quad) {
      const p0 = at(x, cy, R, a0), p1 = at(x, cy, R, a1);
      const path = `M${x} ${cy} L${r2(p0[0])} ${r2(p0[1])} A${R} ${R} 0 0 1 ${r2(p1[0])} ${r2(p1[1])} Z`;
      s += gD(pD(path, d, ' transform="translate(6 8)"')) + gD(pD(path, f), "paperFlat");
    }
    // cành trơ ở góc tuyết (dưới trái) và hoa ở góc hoa
    s += gD(pD(taperPath([x - 10, cy + 20], [x - 170, cy + 150], 16, 5, -20, 10).d, C.bark) + pD(taperPath([x - 60, cy + 70], [x - 90, cy + 190], 10, 4, 10, 8).d, C.bark), "paperFlat");
    s += snowFlakes(x - 220, cy + 40, x - 40, cy + 220, 6, { r: 12, col: "#FFFFFF", seed: 4 });
    let fl = "";
    for (let i = 0; i < 7; i++) { const [fx, fy] = at(x - 90, cy - 110, 40 + (i % 3) * 40, i * 50 - 160); fl += cD(fx, fy, 14, "#F6E3DE"); }
    s += gD(fl, "paperCut");
  } else {
    const gy = 700;
    s += rect(0, 0, W, gy, "#B9D6E4") + sunSky(W / 2, 150, 70, { rays: 12 });
    s += gD(rect(-10, gy, W + 20, H - gy + 10, C.grassTop), "paperFlat");
    s += gD(ell(W / 2, gy + 30, 130, 28, "#5F8445"), "paperCut") + leafyTree(W / 2, gy + 26, 360, 7);
  }
  return card(W, H, s);
}

// Q3: bốn lựa chọn 4:5 cùng vùng băng.
function q3(kind) {
  const { W, H } = P45;
  if (kind === "snow") {
    let s = rect(0, 0, W, H, "#DDE8EE");
    s += gD(pD(`M-10 ${H * 0.3} Q${W * 0.3} ${H * 0.22} ${W * 0.6} ${H * 0.3} Q${W * 0.85} ${H * 0.36} ${W + 10} ${H * 0.28} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, ICE.deep));
    s += gD(pD(`M-10 ${H * 0.36} Q${W * 0.3} ${H * 0.3} ${W * 0.6} ${H * 0.38} Q${W * 0.85} ${H * 0.44} ${W + 10} ${H * 0.36} L${W + 10} ${H + 10} L-10 ${H + 10} Z`, "#F8FBFC"), "paperFlat");
    const rand = rng(9);
    let sp = "";
    for (let i = 0; i < 30; i++) {
      const x = rand() * W, y = H * 0.4 + rand() * H * 0.58, r = 8 + rand() * 16;
      sp += pD(poly([[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]]), i % 3 ? "#FFFFFF" : "#FBE7A6");
    }
    return docLight(W, H, s + gD(sp, "paperFlat"), { seed: 4 });
  }
  const night = kind === "nosun" || kind === "space";
  const P = polar(W, H, { hz: 0.62, sky: night ? SKY.night : SKY.polar });
  let s = P.s;
  if (night) {
    s = s.replace(new RegExp(ICE.face, "g"), "#A9B7C6").replace(new RegExp(ICE.deep, "g"), "#7D8EA3").replace(new RegExp(ICE.blue, "g"), "#5D6F88");
    s += starField({ W, H: H * 0.5, n: 26, seed: kind === "space" ? 3 : 8 });
    if (kind === "space") for (const [x0, x1] of [[200, 330], [430, 520], [640, 700]]) s += windRibbon([x0 - 120, 40], [x1, P.gy - 40], { w1: 40, bend: 90, ghosts: 2, lag: 50, color: "#DCE9F0" });
  } else s += lowSun(W * 0.5, P.gy - 34, 46);
  return docLight(W, H, s, { seed: 5 });
}

// Q5: bốn lựa chọn 4:5 cùng đường chân trời.
function q5(kind) {
  const { W, H } = P45;
  const opt = { warmer: { ground: "soil", puddles: true }, colder: { pile: 170 }, same: {}, highsun: { ground: "soil" } }[kind];
  const P = polar(W, H, { hz: 0.62, ...opt });
  let s = P.s;
  s += kind === "highsun" ? sunSky(W / 2, 150, 66, { rays: 12 }) : lowSun(W * 0.7, P.gy - 34, 44);
  return docLight(W, H, s, { seed: 7 });
}

// Câu hỏi mở (5:2): vùng băng mùa hè, Mặt Trời thấp với năm sáu bản mờ đi một vòng ngang sát chân trời.
function openQ() {
  const { W, H } = R52;
  const P = polar(W, H, { hz: 0.72 });
  return docLight(W, H, P.s + circlingSun(W, P.gy, 24, 6, { x0: 0.12, x1: 0.88 }), { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.w1`, w1],
  [`${L}.w2.w2_tomorrow`, w2Tomorrow],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_think_hot`, () => think("hot")],
  [`${L}.learn.read.read_think_cool`, () => think("cool")],
  [`${L}.learn.read.read_p5`, readP5],
  ...["slant", "air", "spread", "reflect", "cold"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  ...["latitude", "temperature", "season", "noon"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  ...["low", "snow", "nosun", "space"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["warmer", "colder", "same", "highsun"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openQ],
], "sk105-2");
