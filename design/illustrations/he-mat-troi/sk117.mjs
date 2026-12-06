// SK-117 lô 3 (designer 05/12): hình giấy cắt cho giỏ Chơi mới của Discoverer #7 bài 8 *Nhật thực và nguyệt thực*.
// Kệ toàn giấy cắt style E, khung vuông 1024:
//   tray_moon_middle   bản vuông của explore_solar: cung Mặt Trời mép trái, Mặt Trăng giữa, Trái Đất phải, dải bóng hẹp và
//                      mái nhà trong đốm tối; ba vật to hơn bản 4:3 để đọc được ở cỡ thẻ; còn mái nhà và chấm sao (khác q4_solar).
//   tray_earth_middle  bản vuông của explore_lunar: Trái Đất giữa có mái nhà ở nửa tối, dải bóng chàm sang phải, trăng đỏ nâu
//                      trong dải bóng (khác q4_lunar: còn mái nhà, chấm sao).
//   tray_blocked       bản vuông của explore_near_far (ngón cái che ngọn đèn xa): cùng mảnh, khung cắt quanh ngón tay.
//   tray_dark_day      MỚI: cánh đồng ban ngày lúc nhật thực toàn phần. Cỏ, cây vẫn xanh; trời chàm sẫm; đĩa đen có quầng
//                      sáng trắng mảnh; vài chấm sao; hai con chim bay về phía cây; cửa sổ một nhà thấp sáng đèn vàng;
//                      dải cam nhạt sát chân trời. Không người, không con vật ngẩng nhìn.
//   tray_full_moon_night MỚI: trăng tròn giấy sáng (không mép tối, không đỏ) trên bờ ao ban đêm, rặng cây, vệt trăng trên mặt
//                      nước, vài chấm sao. Không mặt người trên trăng.
// tray_rare dùng thẳng explore_moon_orbit của bài 4 (đã là khung vuông 1024), không vẽ lại.
// Không chữ, không số, không mũi tên, không nét viền, không gradient; bóng giấy nướng sẵn trong JPEG.
// Chạy từ gốc repo:  node design/illustrations/he-mat-troi/sk117.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/he-mat-troi/svg/, JPEG vào content/images/own/he-mat-troi/
//   không --repo: <tmpdir>/sk117-hmt-render/{svg,jpg}
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL, T, g, path as p, circle, poly, blob, rng, mix, r2 } from "./lib.mjs";
import { starField, sunArc, earth, marker, moon } from "./kit.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const SQ = 1024;
// Màu bài 8 (chép bai5-8.mjs để hai bộ hình cùng màu)
const C = { shadow: "#0A0F18", shadowOpacity: 0.92, redMoon: "#8E3B26", redMoonDeep: "#6E2A1A" };
const shadowBand = (x0, x1, y, h0, h1) =>
  g(p(poly([[x0, y - h0], [x1, y - h1], [x1, y + h1], [x0, y + h0]]), C.shadow, ` opacity="${C.shadowOpacity}"`), "paperFlat");
let clipN = 0;
const spotOnEarth = (cx, cy, R, sx, sy, sr) => {
  const id = `clipSpotSq${++clipN}`;
  return `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * 0.97)}"/></clipPath></defs><g clip-path="url(#${id})">${g(circle(sx, sy, sr, C.shadow, ` opacity="0.72"`), "paperFlat")}</g>`;
};
const redMoon = (cx, cy, r) => {
  const rand = rng(7);
  const pts = [];
  const mx = cx - r * 0.3, my = cy - r * 0.2;
  for (let i = 0; i < 7; i++) {
    const a = ((360 / 7) * i + rand() * 20) * (Math.PI / 180);
    const rr = r * 0.24 * (0.75 + rand() * 0.45);
    pts.push([mx + rr * Math.cos(a), my + rr * Math.sin(a)]);
  }
  return g(circle(cx, cy, r, C.redMoon)) + g(p(blob(pts), C.redMoonDeep) + circle(cx + r * 0.42, cy + r * 0.38, r * 0.12, C.redMoonDeep), "paperCut");
};

// Bóng giấy trên cảnh sáng (cỏ, cây): mực nâu nhạt như grownUp() của render.mjs, không dùng bóng tối của nền vũ trụ.
const warmShadows = (svg) =>
  svg
    .replaceAll('flood-color="#06080D" flood-opacity="0.55"', 'flood-color="#2A1A08" flood-opacity="0.32"')
    .replaceAll('flood-color="#06080D" flood-opacity="0.6"', 'flood-color="#2A1A08" flood-opacity="0.4"')
    .replaceAll('flood-color="#06080D" flood-opacity="0.4"', 'flood-color="#2A1A08" flood-opacity="0.26"');

// ---------------------------------------------------------------------------
// Sơ đồ vuông: cung Mặt Trời mép trái (như SUN_SQ của render.mjs), vật to hơn bản 4:3.
const SUN_SQ = { cx: -360, cy: 512, r: 470, fromDeg: -44, toDeg: 44, rays: 9 };
const Y = 512;
const STARS_SOLAR = [[330, 150, 15, "star"], [900, 120, 13, "star"], [880, 900, 15, "star"], [360, 880, 12, "star"], [560, 230, 5, "dot"], [700, 90, 5, "dot"], [990, 500, 4.5, "dot"], [560, 800, 5, "dot"], [250, 330, 4, "dot"], [250, 700, 4, "dot"]];

function moonMiddle() {
  const mx = 360, ex = 742, ER = 196, MR = 54;
  const body =
    starField({ W: SQ, H: SQ, stars: STARS_SOLAR }) +
    sunArc(SUN_SQ) +
    shadowBand(mx, ex - ER + 20, Y, MR * 0.92, 22) +
    earth({ cx: ex, cy: Y, R: ER }) +
    spotOnEarth(ex, Y, ER, ex - ER * 0.9, Y - 6, 62) +
    marker({ cx: ex, cy: Y, R: ER, deg: 187, size: 58, dim: 0.42 }) +
    moon({ cx: mx, cy: Y, r: MR });
  return doc(SQ, SQ, body, { seed: 8 });
}

function earthMiddle() {
  const ex = 470, mx = 870, ER = 196, MR = 58;
  const stars = [[300, 150, 14, "star"], [880, 160, 13, "star"], [860, 880, 15, "star"], [320, 890, 12, "star"], [640, 120, 5, "dot"], [980, 300, 4.5, "dot"], [640, 900, 5, "dot"], [240, 330, 4, "dot"], [240, 700, 4, "dot"]];
  const body =
    starField({ W: SQ, H: SQ, stars }) +
    sunArc(SUN_SQ) +
    shadowBand(ex, SQ + 20, Y, ER * 0.96, ER * 0.62) +
    earth({ cx: ex, cy: Y, R: ER }) +
    marker({ cx: ex, cy: Y, R: ER, deg: 338, size: 60, dim: 0.3 }) +
    redMoon(mx, Y, MR);
  return doc(SQ, SQ, body, { seed: 9 });
}

// ---------------------------------------------------------------------------
// tray_blocked: chép explore_near_far của bai5-8.mjs (khung 1024×768, cùng toạ độ), rồi cắt viewBox vuông quanh ngón cái.
const W43 = 1024, H43 = 768;
const SKIN = "#C98E66", SKIN_DEEP = "#A8704E", HAIR = "#2A211B", HAIR_HI = "#3B2E24";
function nearFar43() {
  const W = W43, H = H43;
  const vx = 598, vy = 470;
  const wave = (y, amp, seed, n = 9) => {
    const rand = rng(seed);
    const pts = [[-20, H + 20]];
    for (let i = 0; i <= n; i++) pts.push([-20 + ((W + 40) * i) / n, y + (rand() - 0.5) * amp]);
    pts.push([W + 20, H + 20]);
    return poly(pts);
  };
  let s = "";
  s += `<rect width="${W}" height="${H}" fill="${T.cham_deep}"/>`;
  s += g(p(wave(300, 30, 3), "#33507A"), "paperFlat");
  s += g(p(wave(410, 20, 5), "#5A6E8E"), "paperFlat");
  s += g(p(wave(448, 14, 6), "#C98B5A", ` opacity="0.85"`), "paperFlat");
  s += starField({ W, H, stars: [[180, 90, 11, "star"], [860, 120, 10, "star"], [520, 70, 4, "dot"], [700, 180, 4, "dot"], [320, 210, 4, "dot"]] });
  s += g(p(wave(462, 26, 9, 14), "#1F2E3F"));
  s += g(p(wave(478, 6, 11, 6), "#2F4A36"));
  s += g(p(poly([[vx - 6, vy + 6], [vx + 6, vy + 6], [820, H + 10], [380, H + 10]]), "#7A6A50"), "paperFlat");
  s += g(p(poly([[vx - 3, vy + 8], [vx + 3, vy + 8], [640, H + 10], [560, H + 10]]), "#8E7D5E"), "paperCut");
  const lx = vx + 2, ly = vy - 34;
  s += g(circle(lx, ly, 46, T.vang_hoe_light, ` opacity="0.32"`), "paperCut");
  s += g(circle(lx, ly, 30, T.vang_hoe_light, ` opacity="0.6"`), "paperCut");
  s += g(p(poly([[lx - 2, ly], [lx + 2, ly], [lx + 2, vy + 4], [lx - 2, vy + 4]]), "#141B26"), "paperFlat");
  s += g(circle(lx, ly, 7, "#F7DD94"), "paperFlat");
  s += g(p(blob([[548, H + 40], [700, H + 40], [668, 640], [640, 560], [590, 560], [590, 640]]), T.do_son));
  s += g(p(blob([[572, 590], [660, 590], [672, 530], [654, 482], [598, 478], [566, 520]]), SKIN));
  s += g(p(blob([[580, 528], [600, 510], [636, 506], [660, 520], [652, 538], [596, 542]]), SKIN_DEEP), "paperCut");
  s += g(p(blob([[584, 556], [610, 548], [650, 552], [646, 566], [600, 568]]), SKIN_DEEP), "paperCut");
  s += g(p(blob([[580, 496], [582, 450], [588, ly - 24], [616, ly - 26], [626, 450], [626, 496]]), SKIN));
  s += g(p(blob([[592, ly - 12], [601, ly - 20], [612, ly - 14], [610, ly + 2], [594, ly + 2]]), "#D9A27C"), "paperCut");
  s += g(p(blob([[60, H + 60], [120, 650], [300, 610], [470, 640], [560, H + 60]]), mix(T.do_son, "#6E2216", 0.25)));
  s += g(p(poly([[262, 640], [338, 640], [334, 586], [266, 586]]), SKIN_DEEP), "paperFlat");
  s += g(p(blob([[170, 600], [178, 470], [240, 400], [320, 392], [392, 440], [418, 540], [400, 620], [300, 640]]), HAIR), "paperLift");
  s += g(p(blob([[230, 430], [290, 404], [350, 420], [320, 452], [262, 456]]), HAIR_HI), "paperCut");
  return doc(W, H, s, { seed: 13, bg: T.cham_deep });
}
function blocked() {
  // SK-118: khung vuông 400 sát ngón cái (x 600, đèn y 436): ngón tay và quầng sáng chiếm giữa khung, bỏ tóc bạn nhỏ
  const side = 400, x0 = 425, y0 = 270; // SK-118: cắt sát ngón cái và quầng đèn (trước 640 @ 300,128)
  return nearFar43().replace(`width="${W43}" height="${H43}" viewBox="0 0 ${W43} ${H43}"`, `width="${SQ}" height="${SQ}" viewBox="${x0} ${y0} ${side} ${side}"`);
}

// ---------------------------------------------------------------------------
// tray_dark_day: cánh đồng ban ngày dưới trời nhật thực toàn phần.
function darkDay() {
  const S = SQ;
  const P = {
    sky: "#1E2B45", // chàm sẫm (cham_deep pha than tre nhẹ): trời tối giữa ban ngày
    skyLow: "#2E4A6E", // cham: trời sáng hơn một chút gần chân trời
    glow: "#D9A066", // dải cam nhạt sát chân trời (vang_hoe pha giay_lom)
    glowHi: "#ECC690",
    hill: "#3E5F45", // đồi xa xanh thẫm
    field: "#6E9A45", // cỏ xanh: vẫn là ban ngày
    fieldDeep: "#4F7F3A",
    fieldNear: "#86A85C",
    trunk: "#5E4630",
    leaf: "#3F7A33", // lá tre
    leafDk: "#2F5E2A",
    leafHi: "#5E8E3E",
    wall: "#C9B993", // giay_lom_deep
    roof: "#8C3F29",
    window: T.vang_hoe,
    corona: T.giay,
    disc: "#0B0E14",
    bird: "#1B1E24",
  };
  const wave = (y, amp, seed, n = 8) => {
    const rand = rng(seed);
    const pts = [[-20, S + 20]];
    for (let i = 0; i <= n; i++) pts.push([-20 + ((S + 40) * i) / n, y + (rand() - 0.5) * amp]);
    pts.push([S + 20, S + 20]);
    return poly(pts);
  };
  let b = `<rect width="${S}" height="${S}" fill="${P.sky}"/>`;
  // trời: hai lớp giấy phẳng, lớp dưới sáng hơn; dải cam nhạt sát chân trời (hai mẩu giấy, không chuyển màu)
  b += g(p(wave(470, 20, 4, 6), P.skyLow), "paperFlat");
  b += g(p(wave(560, 14, 5, 7), P.glow, ` opacity="0.9"`), "paperFlat");
  b += g(p(wave(585, 10, 6, 7), P.glowHi, ` opacity="0.85"`), "paperFlat");
  // vài chấm sao hiện ra
  b += starField({ W: S, H: S, stars: [[150, 130, 12, "star"], [860, 300, 11, "star"], [700, 110, 4.5, "dot"], [300, 300, 4, "dot"], [960, 120, 4, "dot"], [80, 380, 4, "dot"]] });
  // nhật thực: quầng sáng trắng mảnh hình cánh hoa (một mẩu giấy blob) + đĩa đen đè lên
  const sx = 520, sy = 250, sr = 78;
  const rand = rng(31);
  const pts = [];
  const n = 28;
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + rand() * 4;
    const rr = sr * (1.24 + rand() * 0.14 + (i % 7 === 0 ? 0.1 : 0));
    const rad = (a * Math.PI) / 180;
    pts.push([sx + rr * Math.cos(rad), sy + rr * Math.sin(rad)]);
  }
  b += g(p(blob(pts), P.corona, ` opacity="0.55"`), "paperCut");
  b += g(circle(sx, sy, sr * 1.13, P.corona, ` opacity="0.95"`), "paperFlat");
  b += g(circle(sx, sy, sr, P.disc), "paperLift");
  // đồi xa và cánh đồng
  b += g(p(wave(600, 40, 9, 6), P.hill));
  b += g(p(wave(650, 18, 11, 6), P.fieldDeep));
  b += g(p(wave(690, 22, 12, 5), P.field), "paperFlat");
  b += g(p(blob([[-80, S + 60], [-60, 860], [300, 820], [700, 850], [S + 80, 820], [S + 80, S + 60]]), P.fieldNear), "paperFlat");
  // nhà thấp ở xa, cửa sổ vừa bật đèn vàng
  const hx = 760, hy = 646;
  b += g(p(poly([[hx - 70, hy], [hx + 70, hy], [hx + 70, hy - 66], [hx - 70, hy - 66]]), P.wall));
  b += g(p(poly([[hx - 88, hy - 62], [hx - 4, hy - 120], [hx + 88, hy - 62]]), P.roof));
  b += g(p(poly([[hx + 14, hy - 22], [hx + 46, hy - 22], [hx + 46, hy - 50], [hx + 14, hy - 50]]), P.window) + p(poly([[hx - 46, hy - 18], [hx - 20, hy - 18], [hx - 20, hy - 48], [hx - 46, hy - 48]]), "#6B5A44"), "paperCut");
  // cây: một cây to bên trái, hai cây nhỏ phía xa
  const tree = (x, y, r, k = 1) => {
    let t = g(p(poly([[x - 12 * k, y + r * 1.9], [x + 12 * k, y + r * 1.9], [x + 8 * k, y + r * 0.4], [x - 8 * k, y + r * 0.4]]), P.trunk));
    t += g(circle(x, y, r, P.leafDk) + circle(x - r * 0.62, y + r * 0.35, r * 0.72, P.leafDk) + circle(x + r * 0.62, y + r * 0.3, r * 0.74, P.leafDk));
    t += g(circle(x - r * 0.12, y - r * 0.08, r * 0.82, P.leaf) + circle(x - r * 0.6, y + r * 0.28, r * 0.58, P.leaf) + circle(x + r * 0.56, y + r * 0.24, r * 0.6, P.leaf), "paperFlat");
    t += g(circle(x - r * 0.3, y - r * 0.32, r * 0.36, P.leafHi), "paperCut");
    return t;
  };
  b += tree(960, 600, 44, 0.6) + tree(560, 618, 36, 0.5);
  b += tree(200, 600, 120, 1.4);
  // hai con chim bay về phía cây to (dáng chữ V giấy cắt, bay ngang, không ngẩng nhìn)
  const bird = (x, y, s) => p(`M${r2(x - s)} ${r2(y - s * 0.2)} Q${r2(x - s * 0.5)} ${r2(y - s * 0.62)} ${r2(x)} ${r2(y)} Q${r2(x + s * 0.5)} ${r2(y - s * 0.62)} ${r2(x + s)} ${r2(y - s * 0.2)} Q${r2(x + s * 0.5)} ${r2(y - s * 0.3)} ${r2(x)} ${r2(y + s * 0.24)} Q${r2(x - s * 0.5)} ${r2(y - s * 0.3)} ${r2(x - s)} ${r2(y - s * 0.2)} Z`, P.bird);
  b += g(bird(420, 470, 30) + bird(500, 430, 22), "paperFlat");
  // cỏ gần: vài lá cỏ giấy ở chân khung
  const grass = (x, h, w, c) => p(poly([[x - w, S + 10], [x - w * 0.2, S - h], [x + w * 0.1, S - h * 0.95], [x + w, S + 10]]), c);
  b += g(grass(80, 120, 22, P.fieldDeep) + grass(130, 90, 18, P.field) + grass(880, 110, 22, P.fieldDeep) + grass(940, 140, 20, P.field) + grass(990, 90, 16, P.fieldDeep), "paperFlat");
  return warmShadows(doc(S, S, b, { bg: P.sky, seed: 15 }));
}

// ---------------------------------------------------------------------------
// tray_full_moon_night: trăng tròn trên bờ ao ban đêm.
function fullMoonNight() {
  const S = SQ;
  const P = {
    sky: "#1A2437", // PAL.space
    skyLow: "#24395A", // cham_deep
    trees: "#132033",
    treesHi: "#1C2D45",
    bank: "#1F3329",
    water: "#203454",
    waterHi: "#2B4468",
    moon: "#F4EEDC", // giay sáng hơi ấm: trăng tròn, không mép tối
    moonPatch: "#E2D7BC",
    glint: "#EFE3BE",
    reed: "#2B4235",
  };
  const wave = (y, amp, seed, n = 9) => {
    const rand = rng(seed);
    const pts = [[-20, S + 20]];
    for (let i = 0; i <= n; i++) pts.push([-20 + ((S + 40) * i) / n, y + (rand() - 0.5) * amp]);
    pts.push([S + 20, S + 20]);
    return poly(pts);
  };
  let b = `<rect width="${S}" height="${S}" fill="${P.sky}"/>`;
  b += g(p(wave(430, 24, 3, 6), P.skyLow), "paperFlat");
  b += starField({ W: S, H: S, stars: [[140, 140, 14, "star"], [860, 120, 12, "star"], [930, 380, 11, "star"], [320, 80, 4.5, "dot"], [700, 230, 4.5, "dot"], [80, 330, 4, "dot"], [980, 250, 4, "dot"], [250, 420, 4, "dot"]] });
  // trăng tròn: hai lớp giấy tròn, vài mảng hơi sẫm đặt lệch (không thành mặt người)
  const mx = 560, my = 270, mr = 118;
  b += g(circle(mx, my, mr * 1.32, T.giay, ` opacity="0.12"`), "paperCut");
  b += g(circle(mx, my, mr, P.moon), "paperLift");
  const patch = (cx, cy, r, seed) => {
    const rr = rng(seed);
    const pts = [];
    for (let i = 0; i < 7; i++) {
      const a = ((360 / 7) * i + rr() * 20) * (Math.PI / 180);
      const k = r * (0.7 + rr() * 0.5);
      pts.push([cx + k * Math.cos(a), cy + k * Math.sin(a)]);
    }
    return p(blob(pts), P.moonPatch);
  };
  b += g(patch(mx - 40, my - 30, 34, 5) + patch(mx + 48, my + 34, 22, 9) + circle(mx - 10, my + 62, 12, P.moonPatch), "paperCut");
  // rặng cây bên kia ao (khối tròn chồng nhau), thấp dần sang phải
  let crowns = "", crownsHi = "";
  const rt = rng(23);
  for (let x = -40; x < S + 60; x += 62) {
    const r = 54 + rt() * 34 - (x / S) * 18, y = 560 - rt() * 40 + (x / S) * 30;
    crowns += circle(x, y, r, P.trees);
    crownsHi += circle(x - r * 0.2, y - r * 0.25, r * 0.5, P.treesHi);
  }
  b += g(crowns + p(poly([[-20, 560], [S + 20, 590], [S + 20, 640], [-20, 640]]), P.trees));
  b += g(crownsHi, "paperCut");
  // bờ ao và mặt nước
  b += g(p(wave(628, 10, 31, 6), P.bank));
  b += g(p(wave(650, 8, 33, 6), P.water), "paperFlat");
  // vệt trăng trên mặt nước: các mảnh giấy sáng nằm ngang, ngắn dần xuống dưới (một mảnh giấy mỗi gợn)
  let glints = "";
  const rows = [[680, 70], [712, 92], [748, 64], [786, 104], [828, 76], [874, 118], [924, 84], [978, 130]];
  rows.forEach(([y, w], i) => {
    const dx = (i % 2 ? 1 : -1) * 10;
    glints += p(`M${r2(mx + dx - w / 2)} ${y} Q${r2(mx + dx)} ${y - 8} ${r2(mx + dx + w / 2)} ${y} Q${r2(mx + dx)} ${y + 6} ${r2(mx + dx - w / 2)} ${y} Z`, P.glint);
  });
  b += g(glints, "paperFlat");
  // vài gợn sẫm hơn trên mặt nước, và lau sậy ở hai góc dưới
  b += g(p(poly([[60, 720], [260, 716], [250, 728], [70, 732]]), P.waterHi) + p(poly([[760, 820], [980, 812], [970, 826], [770, 832]]), P.waterHi), "paperCut");
  const reed = (x, h, lean) => p(poly([[x - 6, S + 10], [x + lean, S - h], [x + lean + 8, S - h + 4], [x + 6, S + 10]]), P.reed);
  b += g(reed(40, 260, -10) + reed(70, 200, 6) + reed(100, 300, 14) + reed(930, 240, -12) + reed(965, 310, -4) + reed(1000, 220, 8), "paperFlat");
  b += g(p(blob([[96, 724], [114, 700], [130, 724], [122, 790], [104, 790]]), "#4A3A2A") + p(blob([[958, 714], [974, 690], [990, 714], [982, 780], [966, 780]]), "#4A3A2A"), "paperFlat");
  return doc(S, S, b, { bg: P.sky, seed: 16 });
}

// ===========================================================================
const L8 = "nhat-thuc-va-nguyet-thuc";
const jobs = [
  [`${L8}.tray.tray_moon_middle`, moonMiddle, PAL.space],
  [`${L8}.tray.tray_earth_middle`, earthMiddle, PAL.space],
  [`${L8}.tray.tray_blocked`, blocked, T.cham_deep],
  [`${L8}.tray.tray_dark_day`, darkDay, "#1E2B45"],
  [`${L8}.tray.tray_full_moon_night`, fullMoonNight, PAL.space],
];

const OUTBASE = path.join(os.tmpdir(), "sk117-hmt-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/he-mat-troi/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/he-mat-troi") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make, bg] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: bg }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
