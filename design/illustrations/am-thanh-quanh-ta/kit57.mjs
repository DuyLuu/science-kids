// SK-097 (designer 2, 03/12, lượt 7): mảnh giấy cắt riêng cho bài 5–7 của Discoverer #13 "Âm thanh quanh ta".
// Vòng cung âm thanh, khung, màu chung, máy xuất lấy từ ./kit14.mjs (designer 1, không sửa). File này thêm: dơi, sói,
// muỗi, vách núi, trời chạng vạng, rừng đêm, cửa hang; bướm đêm dùng lại moth() của #12 (../anh-sang-bong-va-cau-vong/kit58.mjs).
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng lớp
// giấy chồng và bóng giấy (paperE / paperFlat / paperCut / paperDeep, nướng sẵn khi xuất JPEG).
// Quy ước màu tiếng (giữ cố định bài 6 → bài 7): tiếng đi ra vàng hoè (tone "out"), tiếng vọng chàm lót giấy sáng (tone "echo").
import { K, T, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, tornBand, soundRings, wingBlur } from "./kit14.mjs";
import { moth } from "../anh-sang-bong-va-cau-vong/kit58.mjs";

export { moth };

/** Màu thêm cho bài 5–7: token style E hoặc màu tự nhiên dịu pha từ token (ghi pha gì). */
export const M = {
  // trời đêm tím sẫm (bài 6): chàm sẫm pha đỏ son, than tre
  violetHigh: mix(mix(T.cham_deep, T.do_son, 0.2), T.than_tre, 0.35),
  violet: mix(T.cham_deep, T.do_son, 0.22),
  violetLow: mix(mix(T.cham, T.do_son, 0.3), T.giay, 0.08),
  treeNight: mix(T.than_tre, T.cham_deep, 0.35), // ngọn cây đen
  treeNightBack: mix(T.cham_deep, T.than_tre, 0.15),
  caveMouth: mix(T.than_tre, T.cham_deep, 0.15),
  caveRim: mix(T.cham_deep, T.giay_lom_deep, 0.28),
  caveRimLight: mix(T.cham, T.giay_lom_deep, 0.45),
  // chạng vạng tím (bài 7): chàm pha đỏ son, sáng dần xuống chân trời hồng
  duskHigh: mix(mix(T.cham, T.do_son, 0.3), T.than_tre, 0.15),
  duskMid: mix(mix(T.cham, T.do_son, 0.42), T.giay, 0.18),
  duskLow: mix(mix(T.do_son, T.vang_hoe_light, 0.35), T.giay, 0.42),
  hillDusk: mix(mix(T.cham_deep, T.do_son, 0.22), T.giay, 0.06),
  hillDuskFar: mix(mix(T.cham, T.do_son, 0.32), T.giay, 0.22),
  // vách núi nâu đất
  cliff: "#8A6A4E",
  cliffDeep: "#6B4F38",
  cliffLight: "#A88768",
  cliffShade: "#5A4231",
  // mỏm đá dưới chân sói (xám ấm)
  ledge: "#7C7368",
  ledgeDeep: "#5F584F",
  ledgeLight: "#9A9085",
  // sói xám
  wolf: "#8D8880",
  wolfDeep: "#68635C",
  wolfLight: "#CFC8BA",
  wolfDark: "#46423D",
  // dơi nâu (sáng hơn than tre để đọc được trên nền đêm)
  bat: "#7B6352",
  batDeep: "#5B4738",
  batWing: "#9A8270",
  batWingDeep: "#7D6656",
  batFace: "#A48C78",
  batEar: "#C89C8C", // trong tai: hồng nhạt, đỏ son pha giấy
  mouth: T.than_tre,
  // vách đá xám (bài 6)
  rockWall: "#8E8A84",
  rockWallDeep: "#6D6A65",
  rockWallLight: "#AAA59D",
  // muỗi
  mosq: "#5B4B3C",
  mosqDeep: "#3E3329",
  mosqLeg: "#4B3E32",
  // ao ban ngày (bài 5)
  pondDay: mix(T.gi_dong, T.giay, 0.5),
  pondDayDeep: mix(T.gi_dong, T.giay, 0.28),
  pondDayLight: mix(T.gi_dong, T.giay, 0.7),
  skyDay: K.skyPale,
  reed: "#6F9A45",
  reedDeep: "#4F7A38",
};

const rotA = (deg, x, y) => ` transform="rotate(${r2(deg)} ${r2(x)} ${r2(y)})"`;

// ---------------------------------------------------------------------------
// Dơi đang bay, nhìn chếch 3/4, mặt về dir (1 = phải). (x, y) tâm thân; s cỡ (1 ≈ sải cánh 420).
// mouth: "open" (đang phát tiếng lách cách) | "closed" (đang nghe). ears: "up" (dựng, tai to).
// Trả về { svg, mouth: [x, y], ear: [x, y] } để vòng cung bắt đầu ở miệng, chạm đúng tai.
export function bat(x, y, s = 1, { dir = 1, mouth = "open", wingUp = 0.55 } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  // cánh xoè nâng lên: cổ tay cao, đầu cánh chếch lên; mép sau ba thùy cong vào
  const wy = -40 - 90 * wingUp, ty = -10 - 80 * wingUp;
  const wing = (k) => {
    const sh = pt(k * 22, -16), wr = pt(k * 115, wy), tip = pt(k * 225, ty);
    const f1 = pt(k * 180, 26), f2 = pt(k * 125, 34), f3 = pt(k * 74, 40), hip = pt(k * 24, 34);
    const q = (A, B, dip) => { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; return `Q${r2(mx)} ${r2(my - dip * s)} ${r2(B[0])} ${r2(B[1])}`; };
    return `M${r2(sh[0])} ${r2(sh[1])} Q${r2(X(k * 60))} ${r2(Y(wy - 10))} ${r2(wr[0])} ${r2(wr[1])} L${r2(tip[0])} ${r2(tip[1])} ${q(tip, f1, 26)} ${q(f1, f2, 22)} ${q(f2, f3, 18)} ${q(f3, hip, 10)} Z`;
  };
  const finger = (k, to) => {
    const a = pt(k * 115, wy), b = pt(...to);
    const nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1, w = 3.4 * s;
    return P(poly([[a[0] + (nx / L) * w, a[1] + (ny / L) * w], [b[0], b[1]], [a[0] - (nx / L) * w, a[1] - (ny / L) * w]]), M.batWingDeep);
  };
  let svg = "";
  svg += g(P(wing(-1), M.batWingDeep), "paperDeep");
  svg += g(finger(-1, [-180, 26]) + finger(-1, [-125, 34]), "paperCut");
  svg += g(P(wing(1), M.batWing), "paperDeep");
  svg += g(finger(1, [225, ty]) + finger(1, [180, 26]) + finger(1, [125, 34]), "paperCut");
  // thân
  svg += g(ell(X(0), Y(12), 30 * s, 50 * s, M.bat), "paperDeep");
  svg += g(ell(X(4), Y(18), 18 * s, 34 * s, M.batFace, ' opacity="0.55"'), "paperCut");
  // chân nhỏ dưới thân
  svg += g(P(poly([pt(-14, 52), pt(-6, 52), pt(-10, 74)]), M.batDeep) + P(poly([pt(6, 52), pt(14, 52), pt(10, 74)]), M.batDeep), "paperCut");
  // đầu (lệch về phía mặt), hai tai to
  const hx = 14, hy = -40;
  const earL = poly([pt(hx - 28, hy - 8), pt(hx - 40, hy - 56), pt(hx - 4, hy - 22)]);
  const earR = poly([pt(hx + 2, hy - 22), pt(hx + 34, hy - 58), pt(hx + 30, hy - 6)]);
  const earInL = poly([pt(hx - 24, hy - 14), pt(hx - 34, hy - 46), pt(hx - 10, hy - 22)]);
  const earInR = poly([pt(hx + 8, hy - 22), pt(hx + 29, hy - 46), pt(hx + 26, hy - 12)]);
  svg += g(P(earL, M.batDeep) + P(earR, M.bat), "paperDeep");
  svg += g(P(earInL, M.batEar, ' opacity="0.8"') + P(earInR, M.batEar), "paperCut");
  svg += g(ell(X(hx), Y(hy), 30 * s, 26 * s, M.bat), "paperDeep");
  // mõm lệch về phía mặt
  svg += g(ell(X(hx + 24), Y(hy + 8), 15 * s, 12 * s, M.batFace), "paperCut");
  // mắt nhỏ
  svg += g(circ(X(hx + 12), Y(hy - 6), 4.6 * s, T.than_tre) + circ(X(hx + 13), Y(hy - 7.5), 1.6 * s, T.giay), "paperCut");
  // miệng
  const mx = X(hx + 36), my = Y(hy + 12);
  if (mouth === "open") {
    svg += g(P(poly([pt(hx + 22, hy + 10), pt(hx + 40, hy + 4), pt(hx + 42, hy + 22), pt(hx + 24, hy + 18)]), M.mouth) + P(poly([pt(hx + 26, hy + 15), pt(hx + 38, hy + 14), pt(hx + 38, hy + 19), pt(hx + 27, hy + 18)]), M.batEar), "paperCut");
  } else {
    svg += g(P(poly([pt(hx + 22, hy + 13), pt(hx + 38, hy + 11), pt(hx + 38, hy + 14), pt(hx + 22, hy + 16)]), M.batDeep), "paperCut");
  }
  // điểm tai (đầu tai gần) để vòng tiếng vọng chạm tới
  const ear = pt(hx + 30, hy - 44);
  return { svg, mouth: [mx, my], ear };
}

// ---------------------------------------------------------------------------
// Sói xám ngồi trên mỏm đá, nhìn nghiêng, mặt về dir (1 = phải). (x, y) chỗ chân sau chạm đá; s cỡ (1 ≈ cao 400).
// pose: "howl" (ngửa cổ, miệng mở) | "listen" (đầu ngang, ngậm miệng, tai dựng). Trả về { svg, mouth, throat, ear }.
export function wolf(x, y, s = 1, { dir = 1, pose = "howl" } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // đuôi rậm vắt xuống đá phía sau
  svg += g(P(blob([pt(-70, -40), pt(-150, -30), pt(-200, 0), pt(-180, 10), pt(-120, 4), pt(-60, -6)]), M.wolfDeep), "paperFlat");
  svg += g(P(blob([pt(-170, 0), pt(-200, 2), pt(-190, 10), pt(-160, 8)]), M.wolfDark), "paperCut");
  // thân ngồi: lưng dốc lên vai
  const body = blob([pt(-110, -10), pt(-120, -100), pt(-70, -170), pt(10, -220), pt(70, -210), pt(90, -140), pt(70, -40), pt(40, 0), pt(-60, 4)]);
  svg += g(P(body, M.wolf));
  // lớp lông lưng sẫm
  svg += g(P(blob([pt(-110, -70), pt(-80, -160), pt(-10, -212), pt(40, -214), pt(-20, -170), pt(-80, -110)]), M.wolfDeep, ' opacity="0.85"'), "paperCut");
  // đùi sau
  svg += g(P(blob([pt(-118, -40), pt(-100, -112), pt(-40, -128), pt(10, -90), pt(14, -30), pt(-40, -4), pt(-100, -6)]), M.wolfDeep), "paperFlat");
  svg += g(P(blob([pt(-96, -92), pt(-60, -116), pt(-26, -100), pt(-60, -84)]), M.wolfLight, ' opacity="0.45"'), "paperCut");
  // bàn chân sau
  svg += g(ell(X(-10), Y(-4), 48 * s, 12 * s, M.wolfDeep), "paperFlat");
  // ngực sáng
  svg += g(P(blob([pt(40, -200), pt(86, -160), pt(84, -70), pt(60, -30), pt(36, -90)]), M.wolfLight), "paperCut");
  // hai chân trước thẳng
  for (const [lx, c] of [[40, M.wolfDeep], [64, M.wolf]]) {
    svg += g(P(poly([pt(lx - 12, -120), pt(lx + 12, -120), pt(lx + 10, -6), pt(lx + 20, 2), pt(lx - 12, 2)]), c), "paperFlat");
  }
  // cổ và đầu
  let mouthPt, throatPt, earPt;
  if (pose === "howl") {
    // cổ vươn lên chéo về phía mặt
    svg += g(P(blob([pt(10, -200), pt(30, -280), pt(80, -330), pt(120, -300), pt(100, -230), pt(80, -170)]), M.wolf));
    svg += g(P(blob([pt(70, -200), pt(100, -270), pt(118, -296), pt(110, -240), pt(92, -190)]), M.wolfLight, ' opacity="0.9"'), "paperCut");
    // tai (ngả ra sau)
    svg += g(P(poly([pt(50, -330), pt(22, -380), pt(80, -356)]), M.wolfDeep), "paperFlat");
    svg += g(P(poly([pt(54, -340), pt(34, -370), pt(72, -354)]), M.wolfDark, ' opacity="0.6"'), "paperCut");
    // sọ
    svg += g(P(blob([pt(52, -320), pt(70, -370), pt(118, -380), pt(140, -344), pt(118, -306), pt(76, -300)]), M.wolf), "paperE");
    // mõm trên ngửa lên (về phía mặt, chếch trên)
    svg += g(P(poly([pt(112, -372), pt(196, -420), pt(206, -408), pt(140, -352)]), M.wolf), "paperFlat");
    // mũi
    svg += g(circ(X(201), Y(-416), 8 * s, M.wolfDark), "paperCut");
    // hàm dưới hạ xuống, miệng mở (khe tối)
    svg += g(P(poly([pt(138, -344), pt(196, -400), pt(190, -380), pt(134, -326)]), M.wolfDark), "paperCut");
    svg += g(P(poly([pt(126, -330), pt(186, -378), pt(182, -366), pt(124, -316)]), M.wolfLight), "paperFlat");
    // mắt khép (dải mảnh)
    svg += g(P(poly([pt(98, -362), pt(114, -368), pt(115, -364), pt(99, -358)]), M.wolfDark), "paperCut");
    mouthPt = pt(196, -398);
    throatPt = pt(118, -306);
    earPt = pt(30, -374);
  } else {
    // cổ thẳng, đầu ngang nhìn về phía vách, ngậm miệng, hai tai dựng to
    svg += g(P(blob([pt(10, -200), pt(34, -270), pt(90, -300), pt(124, -268), pt(104, -206), pt(80, -170)]), M.wolf));
    svg += g(P(blob([pt(80, -200), pt(108, -256), pt(120, -262), pt(112, -226), pt(94, -190)]), M.wolfLight, ' opacity="0.9"'), "paperCut");
    // tai sau (sẫm) và tai trước (to, có lòng tai)
    svg += g(P(poly([pt(52, -318), pt(54, -398), pt(96, -332)]), M.wolfDeep), "paperFlat");
    svg += g(P(poly([pt(84, -326), pt(104, -404), pt(134, -322)]), M.wolf), "paperE");
    svg += g(P(poly([pt(94, -330), pt(105, -384), pt(124, -328)]), M.wolfDark, ' opacity="0.55"'), "paperCut");
    // sọ tròn
    svg += g(P(blob([pt(46, -290), pt(56, -338), pt(104, -350), pt(146, -320), pt(140, -276), pt(84, -262)]), M.wolf), "paperE");
    // mõm dày, thuôn về phía mặt, ngậm
    svg += g(P(blob([pt(124, -326), pt(196, -306), pt(214, -294), pt(206, -282), pt(150, -274), pt(124, -282)]), M.wolf), "paperFlat");
    svg += g(P(blob([pt(130, -288), pt(200, -288), pt(196, -278), pt(146, -272)]), M.wolfLight), "paperCut");
    svg += g(ell(X(210), Y(-298), 10 * s, 8 * s, M.wolfDark), "paperCut");
    svg += g(P(poly([pt(150, -284), pt(200, -286), pt(200, -283), pt(150, -281)]), M.wolfDark, ' opacity="0.7"'), "paperCut");
    // mắt mở
    svg += g(circ(X(118), Y(-318), 7 * s, T.than_tre) + circ(X(120), Y(-320), 2.4 * s, T.giay), "paperCut");
    mouthPt = pt(200, -284);
    throatPt = pt(118, -262);
    earPt = pt(124, -368); // mép trước tai, nửa trên
  }
  return { svg, mouth: mouthPt, throat: throatPt, ear: earPt };
}

// ---------------------------------------------------------------------------
// Muỗi nhìn nghiêng, đầu về dir; (x, y) tâm ngực; s cỡ (1 ≈ dài 180). Cánh nhòe (đang đập nhanh).
// Trả về { svg, wing: [x, y] } (gốc cánh, tâm vòng rung).
export function mosquito(x, y, s = 1, { dir = -1 } = {}) {
  const X = (dx) => x + dir * dx * s, Y = (dy) => y + dy * s;
  const pt = (dx, dy) => [X(dx), Y(dy)];
  let svg = "";
  // chân dài mảnh (dải giấy tô đặc)
  const leg = (a, b, c) => {
    const w = 2.6 * s;
    const seg = (p, q) => {
      const nx = -(q[1] - p[1]), ny = q[0] - p[0], L = Math.hypot(nx, ny) || 1;
      return P(poly([[p[0] + (nx / L) * w, p[1] + (ny / L) * w], [q[0] + (nx / L) * w * 0.7, q[1] + (ny / L) * w * 0.7], [q[0] - (nx / L) * w * 0.7, q[1] - (ny / L) * w * 0.7], [p[0] - (nx / L) * w, p[1] - (ny / L) * w]]), M.mosqLeg);
    };
    return seg(pt(...a), pt(...b)) + seg(pt(...b), pt(...c));
  };
  svg += g(leg([10, 8], [40, 50], [70, 110]) + leg([0, 10], [-10, 60], [-30, 116]) + leg([-10, 8], [-60, 40], [-100, 100]), "paperCut");
  // bụng thon dài (đuôi về phía sau)
  svg += g(P(blob([pt(-14, -4), pt(-60, -12), pt(-120, 2), pt(-150, 16), pt(-118, 18), pt(-56, 12), pt(-14, 10)]), M.mosq), "paperFlat");
  // vằn bụng sáng
  let bands = "";
  for (const dx of [-40, -66, -92, -118]) bands += ell(X(dx), Y(4 + (dx + 40) * -0.08), 5 * s, 9 * s, M.batFace, ' opacity="0.7"');
  svg += g(bands, "paperCut");
  // ngực
  svg += g(ell(X(0), Y(0), 22 * s, 17 * s, M.mosqDeep), "paperFlat");
  // đầu, mắt, vòi
  svg += g(circ(X(30), Y(-4), 12 * s, M.mosqDeep), "paperFlat");
  svg += g(circ(X(34), Y(-7), 6 * s, mix(M.mosqDeep, T.cham, 0.4)), "paperCut");
  svg += g(P(poly([pt(38, 0), pt(96, 18), pt(95, 21), pt(37, 5)]), M.mosqLeg), "paperCut");
  // râu
  svg += g(P(poly([pt(36, -10), pt(64, -34), pt(66, -32), pt(38, -7)]), M.mosqLeg), "paperCut");
  // cánh nhòe dựng lên phía sau
  const wx = X(-4), wy = Y(-12);
  svg += wingBlur(wx, wy, 120 * s, 30 * s, dir === 1 ? -150 : -30, { n: 4, fan: 54, op: 0.5 });
  return { svg, wing: [wx, wy - 40 * s] };
}

// ---------------------------------------------------------------------------
// Cảnh đêm tím sẫm: trời, vài sao.
export function violetNight(W, H, { horizon = H * 0.7, stars = 16, seed = 6 } = {}) {
  const rand = rng(seed);
  let s = rect(0, 0, W, H, M.violetHigh);
  s += g(P(tornBand(-10, W + 10, horizon * 0.42, H + 10, 6, seed + 1, 130), M.violet), "paperCut");
  s += g(P(tornBand(-10, W + 10, horizon * 0.78, H + 10, 5, seed + 2, 150), M.violetLow), "paperCut");
  let st = "";
  for (let i = 0; i < stars; i++) {
    const x = rand() * W, y = rand() * horizon * 0.7, r = 2.4 + rand() * 3.2;
    st += circ(x, y, r, K.star, ` opacity="${r2(0.55 + rand() * 0.4)}"`);
  }
  return s + g(st, "paperCut");
}

/** Hàng ngọn cây đen dọc mép dưới: tán nhọn (cây lá kim) và tán tròn xen nhau, hai lớp. */
export function treeLine(x0, x1, base, h, seed = 3, { back = true } = {}) {
  const rand = rng(seed);
  const layer = (yOff, hk, color, sd) => {
    const r = rng(sd);
    let d = `M${r2(x0 - 20)} ${r2(base + 400)} L${r2(x0 - 20)} ${r2(base - h * 0.35 + yOff)}`;
    let x = x0 - 20;
    while (x < x1 + 20) {
      const w = h * (0.28 + r() * 0.22), th = h * hk * (0.65 + r() * 0.45);
      if (r() < 0.6) {
        // ngọn nhọn
        d += ` L${r2(x + w * 0.5)} ${r2(base - th + yOff)} L${r2(x + w)} ${r2(base - h * 0.3 + yOff)}`;
      } else {
        d += ` Q${r2(x + w * 0.05)} ${r2(base - th * 0.85 + yOff)} ${r2(x + w * 0.5)} ${r2(base - th * 0.85 + yOff)} Q${r2(x + w * 0.95)} ${r2(base - th * 0.85 + yOff)} ${r2(x + w)} ${r2(base - h * 0.3 + yOff)}`;
      }
      x += w;
    }
    d += ` L${r2(x1 + 20)} ${r2(base + 400)} Z`;
    return P(d, color);
  };
  let s = "";
  if (back) s += g(layer(-h * 0.25, 1.05, M.treeNightBack, seed + 5), "paperDeep");
  s += g(layer(0, 1, M.treeNight, seed), "paperDeep");
  rand();
  return s;
}

/** Cửa hang tối ở góc: khối đá vòm, lòng hang đen. (cx, base) đáy giữa cửa; w, h kích thước cửa. */
export function caveMouth(cx, base, w, h, { rockW = w * 2.2, rockH = h * 1.7, seed = 4 } = {}) {
  const rand = rng(seed);
  const pts = [];
  const n = 10;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = Math.PI + t * Math.PI;
    const rr = 0.9 + rand() * 0.14;
    pts.push([cx + Math.cos(a) * (rockW / 2) * rr, base + Math.sin(a) * rockH * rr]);
  }
  pts.push([cx + rockW / 2, base + 200], [cx - rockW / 2, base + 200]);
  let s = g(P(blob(pts), M.caveRim), "paperDeep");
  s += g(P(blob(pts.slice(1, 6).map(([px, py]) => [px + (cx - px) * 0.12, py + (base - py) * 0.1]).concat([[cx, base - rockH * 0.4], [cx - rockW * 0.42, base - rockH * 0.1]])), M.caveRimLight, ' opacity="0.55"'), "paperCut");
  const mouth = `M${r2(cx - w / 2)} ${r2(base + 4)} Q${r2(cx - w * 0.52)} ${r2(base - h * 0.95)} ${r2(cx)} ${r2(base - h)} Q${r2(cx + w * 0.5)} ${r2(base - h * 0.95)} ${r2(cx + w / 2)} ${r2(base + 4)} Z`;
  s += g(P(mouth, M.caveMouth), "paperFlat");
  return s;
}

/** Vách đá xám dựng đứng ở mép phải (bài 6), mặt trái xé. Trả về { svg, face } (x của mặt vách theo y). */
export function rockWallRight(W, H, x, { seed = 8, color = M.rockWall, deep = M.rockWallDeep, light = M.rockWallLight } = {}) {
  const rand = rng(seed);
  let d = `M${r2(W + 20)} -20 L${r2(x + 10)} -20`;
  const pts = [];
  for (let y = 0; y <= H + 20; y += H / 9) {
    const xx = x + (rand() - 0.5) * W * 0.03;
    pts.push([xx, y]);
    d += ` L${r2(xx)} ${r2(y)}`;
  }
  d += ` L${r2(W + 20)} ${r2(H + 20)} Z`;
  let s = g(P(d, deep), "paperDeep");
  s += g(P(d, color, ` transform="translate(${r2(W * 0.018)} 0)"`), "paperFlat");
  let ledges = "";
  for (let i = 0; i < 6; i++) {
    const y = H * (0.1 + rand() * 0.8), xx = x + W * 0.04 + rand() * (W - x) * 0.5, ww = W * (0.04 + rand() * 0.06);
    ledges += rect(xx, y, ww, 9, light, ' rx="4"');
  }
  s += g(ledges, "paperCut");
  return { svg: s, faceX: x + W * 0.018 };
}

/** Vách núi nâu đất bên phải (bài 7): núi đá có đỉnh lởm chởm trong khung, mặt trái dựng gần thẳng; lớp đá nằm ngang
 * (dải giấy sáng mảnh), mép sáng ánh chiều dọc mặt vách. x: mép vách ở đáy khung; top: đỉnh núi. Trả về { svg, faceAt(y) }. */
export function cliffRight(W, H, x, { top = H * 0.12, seed = 9 } = {}) {
  const rand = rng(seed);
  const xTop = x + W * 0.05;
  const face = (y) => xTop + ((x - xTop) * (y - top)) / (H - top);
  // đường viền: mặt vách (trái) có khấc nhỏ, đỉnh lởm chởm đi lên sang phải
  const pts = [];
  for (let i = 0; i <= 8; i++) {
    const y = H + 20 - ((H + 20 - top) * i) / 8;
    pts.push([face(y) + (i % 2 ? W * 0.012 : -W * 0.006) * (0.5 + rand()), y]);
  }
  const summit = [[xTop + W * 0.03, top - 26], [xTop + W * 0.07, top + 4], [xTop + W * 0.11, top - 46], [xTop + W * 0.16, top - 20], [W + 20, top - 70]];
  const outline = poly([[W + 20, H + 20], ...pts, ...summit]);
  let s = g(P(outline, M.cliffDeep), "paperE");
  s += g(P(outline, M.cliff, ` transform="translate(${r2(W * 0.024)} 6)"`), "paperFlat");
  // lớp đá nằm ngang: dải mảnh sáng/sẫm xen kẽ, hơi nghiêng
  let strata = "";
  for (let i = 0; i < 9; i++) {
    const y = top + 40 + ((H - top) * (i + rand() * 0.4)) / 9.2;
    const x0 = face(y) + W * 0.03, tilt = 8 + rand() * 10, th = 6 + rand() * 7;
    strata += P(poly([[x0, y], [W + 20, y - tilt], [W + 20, y - tilt + th], [x0 + 6, y + th]]), i % 3 === 1 ? M.cliffShade : M.cliffLight, ` opacity="${i % 3 === 1 ? 0.55 : 0.7}"`);
  }
  s += g(strata, "paperCut");
  // mép sáng ánh chiều dọc mặt vách
  const lit = poly([...pts.slice(1, 8).map(([px, py]) => [px + W * 0.024, py]), ...pts.slice(1, 8).reverse().map(([px, py]) => [px + W * 0.05, py + 6])]);
  s += g(P(lit, M.cliffLight, ' opacity="0.65"'), "paperCut");
  return { svg: s, faceAt: (y) => face(y) + W * 0.024 };
}

/** Trời chạng vạng tím: ba dải, chân trời hồng; đồi xa hai lớp. */
export function duskSky(W, H, { horizon = H * 0.62, seed = 5, stars = 5 } = {}) {
  const rand = rng(seed);
  let s = rect(0, 0, W, H, M.duskHigh);
  s += g(P(tornBand(-10, W + 10, horizon * 0.45, H + 10, 6, seed + 1, 140), M.duskMid), "paperCut");
  s += g(P(tornBand(-10, W + 10, horizon * 0.82, H + 10, 5, seed + 2, 160), M.duskLow), "paperCut");
  let st = "";
  for (let i = 0; i < stars; i++) st += circ(rand() * W * 0.7, rand() * horizon * 0.35, 2.5 + rand() * 2.5, K.star, ` opacity="${r2(0.55 + rand() * 0.3)}"`);
  s += g(st, "paperCut");
  s += g(P(tornBand(-10, W + 10, horizon - 30, H + 10, 26, seed + 3, 120), M.hillDuskFar), "paperFlat");
  s += g(P(tornBand(-10, W + 10, horizon + 30, H + 10, 18, seed + 4, 150), M.hillDusk), "paperFlat");
  return s;
}

/** Mỏm đá dưới chân sói ở bên trái: khối nghiêng nhô ra, ba lớp. (x0..x1, top) mặt đá. */
export function ledgeLeft(x0, x1, top, H, seed = 3) {
  const rand = rng(seed);
  const d = `M${r2(x0 - 20)} ${r2(H + 20)} L${r2(x0 - 20)} ${r2(top + 10)} L${r2(x0 + (x1 - x0) * 0.4)} ${r2(top - 6)} L${r2(x1)} ${r2(top + 6)} L${r2(x1 - 20)} ${r2(top + 40)} L${r2(x1 - 70)} ${r2(top + 120)} L${r2(x1 - 60 - rand() * 40)} ${r2(H + 20)} Z`;
  let s = g(P(d, M.ledgeDeep), "paperE");
  s += g(P(`M${r2(x0 - 20)} ${r2(top + 10)} L${r2(x0 + (x1 - x0) * 0.4)} ${r2(top - 6)} L${r2(x1)} ${r2(top + 6)} L${r2(x1 - 24)} ${r2(top + 28)} L${r2(x0 - 20)} ${r2(top + 34)} Z`, M.ledge), "paperFlat");
  s += g(P(poly([[x0 + 30, top + 4], [x0 + (x1 - x0) * 0.4, top - 2], [x0 + (x1 - x0) * 0.6, top + 6], [x0 + 40, top + 12]]), M.ledgeLight, ' opacity="0.8"'), "paperCut");
  return s;
}

export { soundRings };
