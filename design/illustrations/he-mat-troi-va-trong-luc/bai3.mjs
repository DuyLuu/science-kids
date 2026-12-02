// SK-102 (designer 02/12, lượt 6): 23 hình giấy cắt bài 3 "Trọng lực giữ các hành tinh"
// (content/scientist/he-mat-troi-va-trong-luc/03-trong-luc-giu-cac-hanh-tinh.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai3.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, K, PAL, T, C, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix,
  starField, sunDisc, orbitBand, earth, planet, sunSky, leafyTree, tornBand, ball, redBall, fullMoon, ghost, fades, galaxy, flatSea, dayCloud, run,
} from "./kit13.mjs";

const L = "trong-luc-giu-cac-hanh-tinh";
const ST32 = [[110, 100, 13, "star"], [930, 110, 12, "star"], [120, 590, 12, "star"], [900, 600, 13, "star"], [330, 70, 4.5, "dot"], [650, 80, 4, "dot"], [990, 360, 4, "dot"], [40, 330, 4, "dot"], [520, 640, 4.5, "dot"], [290, 620, 4, "dot"], [720, 620, 4, "dot"]];
const ST45 = [[90, 120, 13, "star"], [730, 110, 12, "star"], [720, 920, 14, "star"], [100, 900, 11, "star"], [420, 50, 4.5, "dot"], [790, 520, 4, "dot"], [30, 560, 4, "dot"], [300, 980, 4, "dot"], [560, 990, 4, "dot"]];
const greenPlanet = (x, y, r) => planet({ cx: x, cy: y, r, color: K.planetGreen, deep: K.planetGreenDeep });
const mercury = (x, y, r) => planet({ cx: x, cy: y, r, color: K.mercury, deep: K.mercuryDeep }) + gD(cD(x - r * 0.3, y - r * 0.2, r * 0.18, K.mercuryDeep) + cD(x + r * 0.32, y + r * 0.25, r * 0.13, K.mercuryDeep), "paperCut");
/** Dải thẳng rất mờ (đường "sẽ đi" nếu không có lực kéo), không đầu mũi tên. */
function faintLine(a, b, w = 10, color = K.sight, op = 0.32) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang) * w / 2, ny = Math.cos(ang) * w / 2;
  return gD(pD(poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]), color, ` opacity="${op}"`), "paperCut");
}

// ---------------------------------------------------------------------------
// Đoạn 1: nhìn từ trên xuống, Mặt Trời giữa khung, dải quỹ đạo kem, Trái Đất nhỏ trên dải.
function readP1() {
  const { W, H } = R32;
  const cx = 512, cy = 342, r = 236, deg = -38;
  const [ex, ey] = at(cx, cy, r, deg);
  return doc(W, H, starField({ W, H, stars: ST32 }) + orbitBand({ cx, cy, r, w: 9, opacity: 0.5 }) + sunDisc({ cx, cy, r: 74, rays: 14 }) + earth({ cx: ex, cy: ey, R: 40, sunDeg: deg + 180 }), { seed: 6 });
}

// ---------------------------------------------------------------------------
// Đoạn 2 + Dừng lại nghĩ: nền kem trơn, nút gỗ ở giữa, dây mực tới quả bóng đỏ son; sáu bản mờ xếp vòng.
const KN = [512, 342], RB = 220, BR = 28;
const knob = () => gD(cD(KN[0], KN[1], 30, K.knobDeep)) + gD(cD(KN[0] - 2, KN[1] - 3, 24, K.knob), "paperFlat") + gD(cD(KN[0] - 8, KN[1] - 9, 7, C.woodLight), "paperCut");
function stringTo(deg, len) {
  const [x, y] = at(KN[0], KN[1], len, deg);
  const ang = (deg * Math.PI) / 180, nx = -Math.sin(ang) * 2.5, ny = Math.cos(ang) * 2.5;
  return gD(pD(poly([[KN[0] + nx, KN[1] + ny], [x + nx, y + ny], [x - nx, y - ny], [KN[0] - nx, KN[1] - ny]]), K.string), "paperFlat");
}
function swing(kind) {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, K.bgCream);
  if (kind === "spin") {
    const deg = -20, op = fades(7, 0.12);
    for (let i = 0; i < 6; i++) s += ghost(redBall(...at(KN[0], KN[1], RB, deg - (6 - i) * 46), BR), op[i]);
    s += stringTo(deg, RB - BR * 0.6) + knob() + redBall(...at(KN[0], KN[1], RB, deg), BR);
    return docLight(W, H, s, { bg: K.bgCream });
  }
  // dây đứt ở góc -30°: mẩu dây ngắn còn ở nút; vòng cũ là dải kem rất nhạt
  const br = -30;
  s += orbitBand({ cx: KN[0], cy: KN[1], r: RB, w: 12, opacity: 0.9, color: K.pathCream });
  s += stringTo(br, 58) + knob();
  const P0 = at(KN[0], KN[1], RB, br), op = fades(5, 0.2);
  let pts;
  if (kind === "straight") {
    const a = ((br + 90) * Math.PI) / 180; // tiếp tuyến theo chiều quay (chiều kim đồng hồ trên màn hình)
    pts = [0, 80, 160, 240, 320].map((t) => [P0[0] + Math.cos(a) * t, P0[1] + Math.sin(a) * t]);
  } else if (kind === "circle") pts = [0, 36, 72, 108, 144].map((d) => at(KN[0], KN[1], RB, br + d));
  else pts = [RB, RB - 36, RB - 72, RB - 108, RB - 144].map((rr) => at(KN[0], KN[1], rr, br));
  pts.forEach((p, i) => (s += ghost(redBall(p[0], p[1], BR), op[i])));
  return docLight(W, H, s, { bg: K.bgCream });
}

// ---------------------------------------------------------------------------
// Đoạn 3, 4 (cặp, cùng khung, cùng cỡ): Mặt Trời trái, dải quỹ đạo rất nhạt; Trái Đất rời quỹ đạo theo đường thẳng
// (đoạn 3) / đi theo quỹ đạo, kèm vệt thẳng rất mờ của đường "sẽ đi" (đoạn 4).
const S3 = { cx: 230, cy: 342, r: 255, start: -62 };
function pull(kind) {
  const { W, H } = R32;
  let s = starField({ W, H, stars: ST32.filter(([x, y]) => Math.hypot(x - S3.cx, y - S3.cy) > 140) });
  s += orbitBand({ cx: S3.cx, cy: S3.cy, r: S3.r, w: 9, opacity: 0.26 });
  s += sunDisc({ cx: S3.cx, cy: S3.cy, r: 78, rays: 14 });
  const P0 = at(S3.cx, S3.cy, S3.r, S3.start);
  const a = ((S3.start + 90) * Math.PI) / 180, dir = [Math.cos(a), Math.sin(a)];
  const op = fades(5, 0.2);
  let pts;
  if (kind === "straight") pts = [0, 150, 300, 450, 600].map((t) => [P0[0] + dir[0] * t, P0[1] + dir[1] * t]);
  else {
    s += faintLine(P0, [P0[0] + dir[0] * 820, P0[1] + dir[1] * 820], 10, K.sight, 0.3);
    pts = [0, 22, 44, 66, 88].map((d) => at(S3.cx, S3.cy, S3.r, S3.start + d));
  }
  pts.forEach((p, i) => (s += ghost(earth({ cx: p[0], cy: p[1], R: 38, sunDeg: (Math.atan2(S3.cy - p[1], S3.cx - p[0]) * 180) / Math.PI }), op[i])));
  return doc(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Nền bảng Chơi (5:6): năm tầng giấy màu vũ trụ, trên cùng tím chàm có quầng; giữa các tầng một dải quỹ đạo kem cong.
function stackBg() {
  const { W, H } = B56;
  const cols = ["#3A2F5B", "#30365F", "#2A3F64", "#2D4A6D", "#355878"];
  const h = H / 5;
  let s = "";
  cols.forEach((c, i) => (s += gD(rect(-10, i * h - (i ? 6 : 0), W + 20, h + 12, c), i ? "paperFlat" : "")));
  s += gD(ell(W / 2, h * 0.5, W * 0.36, h * 0.36, "#5A4C7E", ' opacity="0.55"'), "paperCut") + gD(ell(W / 2, h * 0.5, W * 0.2, h * 0.22, "#7A6A9C", ' opacity="0.5"'), "paperCut");
  for (let i = 1; i < 5; i++) {
    const y = i * h;
    s += gD(pD(`M-10 ${r2(y + 10)} Q${r2(W / 2)} ${r2(y - 26)} ${W + 10} ${r2(y + 10)} L${W + 10} ${r2(y + 17)} Q${r2(W / 2)} ${r2(y - 19)} -10 ${r2(y + 17)} Z`, T.giay_lom, ' opacity="0.55"'), "paperCut");
  }
  return doc(W, H, s, { seed: 7, bg: cols[0] });
}

// ---------------------------------------------------------------------------
// q1 (4:3, nội dung trong hình vuông giữa vì thẻ từ cắt 1:1): quỹ đạo hành tinh xanh, thiên hà, biển–trời, cây và bóng.
function q1Orbit() {
  const { W, H } = Q43;
  const cx = 512, cy = 384, r = 230;
  return doc(W, H, starField({ W, H, stars: [[180, 110, 12, "star"], [850, 640, 13, "star"], [860, 120, 4, "dot"], [170, 650, 4, "dot"], [512, 60, 4, "dot"]] }) + orbitBand({ cx, cy, r, w: 10, opacity: 0.55 }) + sunDisc({ cx, cy, r: 58, rays: 12 }) + greenPlanet(...at(cx, cy, r, 32), 30), { seed: 5 });
}
const q1Galaxy = () => doc(Q43.W, Q43.H, starField({ W: Q43.W, H: Q43.H, stars: [[150, 110, 11, "star"], [880, 650, 12, "star"], [880, 120, 4, "dot"], [140, 660, 4, "dot"]] }) + galaxy(512, 384, 330), { seed: 5 });
function q1Horizon() {
  const { W, H } = Q43;
  return docLight(W, H, rect(0, 0, W, H, K.sky) + gD(rect(-10, 260, W + 20, 140, K.skyPale), "paperCut") + dayCloud(360, 150, 230, 3) + flatSea(W, H, 400, 3));
}
function q1Shadow() {
  const { W, H } = Q43;
  const gy = 470;
  let s = rect(0, 0, W, H, "#C9D9DE") + gD(rect(-10, 300, W + 20, 180, "#E5D7B4"), "paperCut");
  s += sunSky(190, 330, 46, { rays: 10, rayLen: 0.35 });
  s += gD(P(tornBand(-10, W + 10, gy, H + 10, 4, 61, 80), K.grassTop), "paperFlat");
  s += gD(P(tornBand(-10, W + 10, gy + 60, H + 10, 5, 62, 90), K.grass), "paperFlat");
  const tx = 420, ty = gy + 150;
  // bóng cây: thân bóng dài và tán bóng tròn méo, đổ sang phải, xanh sẫm trong mờ (nằm trên cỏ)
  const sh = `M${tx - 14} ${ty} L${tx + 330} ${ty - 22} Q${tx + 470} ${ty - 70} ${tx + 560} ${ty - 30} Q${tx + 600} ${ty + 30} ${tx + 470} ${ty + 34} Q${tx + 400} ${ty + 30} ${tx + 330} ${ty + 4} L${tx + 14} ${ty + 12} Z`;
  s += gD(pD(sh, K.grassDeep, ' opacity="0.8"'), "paperCut");
  s += leafyTree(tx, ty + 6, 330, 8);
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// q2 (4:5): Mặt Trời giữa, dải quỹ đạo; hành tinh xanh lá với bốn bản mờ.
const Q2 = { cx: 410, cy: 512, r: 270 };
function q2(kind) {
  const { W, H } = P45;
  let s = starField({ W, H, stars: ST45 }) + orbitBand({ cx: Q2.cx, cy: Q2.cy, r: Q2.r, w: 9, opacity: 0.42 }) + sunDisc({ cx: Q2.cx, cy: Q2.cy, r: 82, rays: 14 });
  const op = fades(5, 0.2);
  let pts = null;
  if (kind === "both") pts = [150, 172, 194, 216, 238].map((d) => at(Q2.cx, Q2.cy, Q2.r, d));
  else if (kind === "pull") pts = [380, 330, 280, 230, 180].map((rr) => at(Q2.cx, Q2.cy, rr, -125));
  else if (kind === "speed") pts = [0, 95, 190, 285, 380].map((t) => [Q2.cx - 40 + t, Q2.cy - Q2.r]);
  if (pts) pts.forEach((p, i) => (s += ghost(greenPlanet(p[0], p[1], 32), op[i])));
  else {
    // gió và nắng: hành tinh đứng yên, dải giấy xoăn trắng quanh, tia giấy vàng nhạt từ Mặt Trời
    const [px, py] = at(Q2.cx, Q2.cy, Q2.r, -35);
    let rays = "";
    for (const d of [-48, -35, -22]) {
      const a0 = at(Q2.cx, Q2.cy, 112, d - 2.5), a1 = at(Q2.cx, Q2.cy, 112, d + 2.5), tip = at(Q2.cx, Q2.cy, Q2.r - 60, d);
      rays += pD(poly([a0, tip, a1]), C.beam, ' opacity="0.85"');
    }
    s += gD(rays, "paperCut");
    let swirl = "";
    for (const [dx, dy, rr, a0] of [[-70, -64, 36, 200], [74, -40, 30, 280], [20, 78, 40, 30]]) {
      const cx = px + dx, cy = py + dy;
      const p0 = at(cx, cy, rr, a0), p1 = at(cx, cy, rr, a0 + 250), q0 = at(cx, cy, rr - 9, a0 + 250), q1 = at(cx, cy, rr - 9, a0);
      swirl += pD(`M${r2(p0[0])} ${r2(p0[1])} A${rr} ${rr} 0 1 1 ${r2(p1[0])} ${r2(p1[1])} L${r2(q0[0])} ${r2(q0[1])} A${rr - 9} ${rr - 9} 0 1 0 ${r2(q1[0])} ${r2(q1[1])} Z`, T.giay);
    }
    s += greenPlanet(px, py, 32) + gD(swirl, "paperFlat");
  }
  return doc(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// q5: Mặt Trời giữa, hai dải quỹ đạo (trong, ngoài). Câu hỏi 4:3 không hành tinh; bốn lựa chọn 4:5.
function q5Question() {
  const { W, H } = Q43;
  const cx = 512, cy = 384;
  return doc(W, H, starField({ W, H, stars: [[110, 100, 12, "star"], [920, 660, 12, "star"], [920, 110, 4, "dot"], [100, 660, 4, "dot"]] }) + orbitBand({ cx, cy, r: 150, w: 8, opacity: 0.5 }) + orbitBand({ cx, cy, r: 300, w: 8, opacity: 0.5 }) + sunDisc({ cx, cy, r: 62, rays: 12 }), { seed: 5 });
}
function q5(kind) {
  const { W, H } = P45;
  const cx = 410, cy = 512;
  let s = starField({ W, H, stars: ST45 });
  if (kind === "closer") {
    s += orbitBand({ cx, cy, r: 150, w: 8, opacity: 0.5 }) + orbitBand({ cx, cy, r: 300, w: 8, opacity: 0.5 }) + sunDisc({ cx, cy, r: 62, rays: 12 });
    s += mercury(...at(cx, cy, 150, -40), 18) + earth({ cx: at(cx, cy, 300, 130)[0], cy: at(cx, cy, 300, 130)[1], R: 40, sunDeg: -50 });
  } else if (kind === "lighter") {
    s += mercury(220, 512, 42) + earth({ cx: 530, cy: 512, R: 112, night: false });
  } else if (kind === "hotter") {
    s += gD(cD(cx, cy, 200, K.hotHalo, ' opacity="0.28"'), "paperFlat") + gD(cD(cx, cy, 165, K.hotHalo, ' opacity="0.42"'), "paperFlat");
    s += mercury(cx, cy, 130) + gD(cD(cx - 6, cy - 8, 118, K.hot, ' opacity="0.82"'), "paperFlat") + gD(cD(cx - 40, cy - 40, 26, "#E98A5A") + cD(cx + 46, cy + 36, 18, "#E98A5A"), "paperCut");
  } else {
    s += mercury(210, 600, 42) + earth({ cx: 520, cy: 470, R: 108, night: false }) + fullMoon(690, 300, 30);
  }
  return doc(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): Trái Đất giữa, dải quỹ đạo quanh Trái Đất, Mặt Trăng với ba bản mờ trên dải.
function openQ() {
  const { W, H } = R52;
  const cx = 512, cy = 205, r = 160;
  let s = starField({ W, H, stars: [[110, 80, 11, "star"], [920, 300, 12, "star"], [250, 330, 4, "dot"], [820, 70, 4, "dot"], [980, 160, 4, "dot"], [40, 250, 4, "dot"]] });
  s += orbitBand({ cx, cy, r, w: 8, opacity: 0.5 }) + earth({ cx, cy, R: 82, night: false });
  const op = fades(4, 0.22);
  [100, 125, 150, 175].forEach((d, i) => {
    const [x, y] = at(cx, cy, r, d);
    s += ghost(fullMoon(x, y, 24, 3 + i), op[i]);
  });
  return doc(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Thẻ thưởng (1:1): thiên hà xoắn ốc nhìn từ trên, chấm vàng hoè có quầng (Mặt Trời) cách lõi khoảng 2/3 bán kính,
// dải quỹ đạo kem mảnh rất nhạt quanh lõi đi qua chấm đó.
function reward() {
  const { W, H } = SQ;
  const cx = 512, cy = 512, R = 440, tilt = 0.8, rot = -18;
  let s = starField({ W, H, stars: [[110, 110, 12, "star"], [920, 930, 13, "star"], [900, 110, 4, "dot"], [100, 930, 4, "dot"]] }) + galaxy(cx, cy, R, 23, { tilt, rot });
  // vị trí trên cánh xoắn ~2/3 bán kính, tính trong hệ toạ độ đã nghiêng của thiên hà
  const rr = R * 0.66, a = 150;
  const [lx, ly] = at(0, 0, rr, a);
  const ry = ly * tilt, ar = (rot * Math.PI) / 180;
  const sx = cx + lx * Math.cos(ar) - ry * Math.sin(ar), sy = cy + lx * Math.sin(ar) + ry * Math.cos(ar);
  s += `<g transform="rotate(${rot} ${cx} ${cy})">${gD(`<path d="M${r2(cx - rr - 4)} ${cy} A${r2(rr + 4)} ${r2((rr + 4) * tilt)} 0 1 0 ${r2(cx + rr + 4)} ${cy} A${r2(rr + 4)} ${r2((rr + 4) * tilt)} 0 1 0 ${r2(cx - rr - 4)} ${cy} Z M${r2(cx - rr + 4)} ${cy} A${r2(rr - 4)} ${r2((rr - 4) * tilt)} 0 1 1 ${r2(cx + rr - 4)} ${cy} A${r2(rr - 4)} ${r2((rr - 4) * tilt)} 0 1 1 ${r2(cx - rr + 4)} ${cy} Z" fill="${T.giay}" fill-rule="evenodd" opacity="0.45"/>`, "paperCut")}</g>`;
  s += gD(cD(sx, sy, 34, T.vang_hoe_light, ' opacity="0.5"'), "paperFlat") + gD(cD(sx, sy, 16, T.vang_hoe)) + gD(cD(sx - 3, sy - 3, 9, PAL.sunCore), "paperCut");
  return doc(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, () => swing("spin")],
  [`${L}.learn.read.read_think_straight`, () => swing("straight")],
  [`${L}.learn.read.read_think_circle`, () => swing("circle")],
  [`${L}.learn.read.read_think_inward`, () => swing("inward")],
  [`${L}.learn.read.read_p3`, () => pull("straight")],
  [`${L}.learn.read.read_p4`, () => pull("bend")],
  [`${L}.arrange.background_image`, stackBg],
  [`${L}.q1.q1_orbit`, q1Orbit],
  [`${L}.q1.q1_galaxy`, q1Galaxy],
  [`${L}.q1.q1_horizon`, q1Horizon],
  [`${L}.q1.q1_shadow`, q1Shadow],
  [`${L}.q2.q2_both`, () => q2("both")],
  [`${L}.q2.q2_pull_only`, () => q2("pull")],
  [`${L}.q2.q2_speed_only`, () => q2("speed")],
  [`${L}.q2.q2_wind`, () => q2("wind")],
  [`${L}.q5`, q5Question],
  [`${L}.q5.q5_closer`, () => q5("closer")],
  [`${L}.q5.q5_lighter`, () => q5("lighter")],
  [`${L}.q5.q5_hotter`, () => q5("hotter")],
  [`${L}.q5.q5_no_moon`, () => q5("nomoon")],
  [`${L}.open_response.open`, openQ],
  [`${L}.reward.galactic_year`, reward],
]);
