// SK-102 (designer 02/12, lượt 6): 28 hình giấy cắt bài 2 "Trọng lực giữ ta trên mặt đất"
// (content/scientist/he-mat-troi-va-trong-luc/02-trong-luc-giu-ta-tren-mat-dat.md, brief "[hình vẽ]"; q4 bốn lựa
// chọn brief "[ảnh]" vẽ giấy cắt cùng một nền xám vì ảnh thật không cùng nền, cùng ánh sáng, xem ticket).
// Chạy từ gốc repo: node design/illustrations/he-mat-troi-va-trong-luc/bai2.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, K, PAL, T, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, tornBand,
  starField, earth, ball, redBall, fullMoon, ghost, fades, room, book, bookTopY, bookTopFront, sheet, crumple, pebble, apple, hammer, feather, moonGround, run,
} from "./kit13.mjs";

const L = "trong-luc-giu-ta-tren-mat-dat";
const ST32 = [[110, 100, 13, "star"], [930, 110, 12, "star"], [120, 590, 12, "star"], [900, 600, 13, "star"], [330, 70, 4.5, "dot"], [650, 80, 4, "dot"], [990, 360, 4, "dot"], [40, 330, 4, "dot"], [520, 640, 4.5, "dot"], [290, 620, 4, "dot"], [720, 620, 4, "dot"]];

// ---------------------------------------------------------------------------
// Đoạn 1: Trái Đất giữa khung, bốn phía mỗi phía một quả bóng đỏ son rơi về mặt đất (ba bản, bản xa mờ nhất).
function readP1() {
  const { W, H } = R32;
  const cx = 512, cy = 342, R = 122;
  let s = starField({ W, H, stars: ST32 }) + earth({ cx, cy, R, night: false });
  for (const deg of [-90, 0, 90, 180]) {
    [[124, 0.3], [80, 0.6], [36, 1]].forEach(([d, op]) => {
      const [x, y] = at(cx, cy, R + d, deg);
      s += ghost(redBall(x, y, 19), op);
    });
  }
  return doc(W, H, s, { seed: 6 });
}
// Đoạn 2: Trái Đất to bên trái, Mặt Trăng nhỏ bên phải (cỡ gần đúng tỉ lệ: một phần tư bề ngang).
const readP2 = () => doc(R32.W, R32.H, starField({ W: R32.W, H: R32.H, stars: ST32 }) + earth({ cx: 380, cy: 342, R: 176, night: false }) + fullMoon(800, 342, 46), { seed: 6 });

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2): sàn gỗ, tường kem; bóng to chàm (nặng), bóng nhỏ vàng nhạt (nhẹ).
const FY = 560;
const heavy = (x, y) => ball(x, y, 72, K.ballHeavy, K.ballHeavyDeep, "#4E6A8E");
const light = (x, y) => ball(x, y, 34, K.ballLight, K.ballLightDeep, "#F7DD94");
function think(kind) {
  const { W, H } = R32;
  const hx = 400, lx = 640, mid = 250;
  const hy = kind === "light" ? mid : FY - 72 + 4;
  const ly = kind === "heavy" ? mid : FY - 34 + 3;
  return docLight(W, H, room(W, H, FY) + heavy(hx, hy) + light(lx, ly));
}
// Đoạn 4: hai bóng rơi song song (bốn bản cách đều), lông chim rơi chậm bên phải (bốn bản sát nhau, lượn).
function readP4() {
  const { W, H } = R32;
  const fy = 600;
  let s = room(W, H, fy, { wall: "#DCCDAF" });
  const ys = [150, 260, 370, 480], op = fades(4);
  ys.forEach((y, i) => (s += ghost(ball(250, y, 42, K.ballHeavy, K.ballHeavyDeep, "#4E6A8E") + ball(390, y + 20, 22, K.ballLight, K.ballLightDeep, "#F7DD94"), op[i])));
  [[750, 150, -14], [800, 205, 12], [745, 260, -12], [795, 315, 10]].forEach(([x, y, r], i) => (s += ghost(feather(x, y, 170, r), op[i])));
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// Thí nghiệm: sách bìa đỏ son, tờ giấy trắng nhỏ hơn bìa, cục giấy vo. Không tay.
const BOOK_W = 300, PAPER_W = 230;
function predict(kind) {
  const { W, H } = R32;
  const bx = 470, by = 380;
  let s = room(W, H, 600) + book(bx, by, BOOK_W);
  const top = bookTopFront(by, BOOK_W); // mép trước mặt bìa trên
  if (kind === "together") s += sheet(bx + 14, top - 10, PAPER_W);
  else if (kind === "behind") s += sheet(bx - 30, 160, PAPER_W, { rot: -11 });
  else s += sheet(bx + 215, top + 42, PAPER_W, { rot: 24 });
  return docLight(W, H, s);
}
function step(kind) {
  const { W, H } = R85;
  let s = room(W, H, 540);
  const by = 270;
  if (kind === "s3") {
    s += book(512, by, BOOK_W) + sheet(526, bookTopFront(by, BOOK_W) - 10, PAPER_W);
  } else {
    s += book(340, by, BOOK_W);
    s += kind === "s1" ? sheet(700, by - 8, PAPER_W) : crumple(700, by - 4, 62);
  }
  return docLight(W, H, s);
}
function step4() {
  const { W, H } = R85;
  const m = 22, gap = 18, pw = (W - 2 * m - 2 * gap) / 3, ph = H - 2 * m, fy = 470;
  const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  const bw = 170, onFloor = fy - bw * 0.16 / 2 - 2;
  const panels = [
    book(pw / 2 - 40, onFloor, bw) + sheet(pw / 2 + 30, 150, 130, { rot: -9 }),
    book(pw / 2 - 50, onFloor, bw) + crumple(pw / 2 + 95, fy - 34, 34),
    book(pw / 2, onFloor, bw) + sheet(pw / 2 + 8, bookTopFront(onFloor, bw) - 6, 130),
  ];
  let body = "";
  panels.forEach((inner, i) => {
    const x = m + i * (pw + gap);
    body += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="6" fill="${K.wallDeep}" filter="url(#sh)"/>`;
    body += `<svg x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" viewBox="0 0 ${r2(pw)} ${r2(ph)}">${room(pw, ph, fy)}${inner}</svg>`;
  });
  return docLight(W, H, `<defs>${shadow}</defs>${body}`);
}

// ---------------------------------------------------------------------------
// q3: Trái Đất, chấm đỏ son ở phía dưới quả cầu; bóng vàng (ba bản) đi theo bốn cách.
const ST45 = [[90, 140, 13, "star"], [720, 130, 12, "star"], [700, 900, 14, "star"], [120, 900, 11, "star"], [420, 60, 4.5, "dot"], [780, 500, 4, "dot"], [40, 600, 4, "dot"], [260, 960, 4, "dot"], [600, 990, 4, "dot"]];
const dot = (x, y) => gD(cD(x, y, 24, K.redDeep)) + gD(cD(x - 2, y - 2.5, 19, K.red), "paperFlat");
const yball = (x, y) => ball(x, y, 24, T.vang_hoe, T.vang_hoe_deep, "#F7DD94");
function q3Question() {
  const { W, H } = Q43;
  return doc(W, H, starField({ W, H, stars: [[110, 100, 13, "star"], [920, 110, 12, "star"], [130, 680, 12, "star"], [900, 670, 13, "star"], [340, 70, 4, "dot"], [700, 700, 4, "dot"]] }) + earth({ cx: 512, cy: 360, R: 220, night: false }) + dot(512, 566), { seed: 5 });
}
function q3(kind) {
  const { W, H } = P45;
  const cx = 410, cy = 420, R = 220;
  let s = starField({ W, H, stars: ST45 }) + earth({ cx, cy, R, night: false }) + dot(cx, cy + R - 14);
  if (kind === "centre") [[880, 0.28], [800, 0.58], [712, 1]].forEach(([y, op]) => (s += ghost(yball(cx, y), op)));
  else if (kind === "space") [[712, 0.28], [800, 0.58], [888, 1]].forEach(([y, op]) => (s += ghost(yball(cx, y), op)));
  else if (kind === "north") [[62, 0.28], [2, 0.58], [-58, 1]].forEach(([deg, op]) => (s += ghost(yball(...at(cx, cy, R + 34, deg)), op)));
  else s += yball(cx, cy + R + 64);
  return doc(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// q4 (4:5): bốn vật trên cùng một nền trơn xám nhạt, cùng ánh sáng (bóng giấy cùng hướng).
function q4(kind) {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.greyBg);
  if (kind === "sheet") {
    const tf = ' transform="rotate(-8 410 512)"';
    s += gD(`<g${tf}>${rect(210 + 6, 250 + 8, 400, 520, K.paperShade)}</g>`, "paperFlat") + gD(`<g${tf}>${rect(210, 250, 400, 520, K.paperWhite)}</g>`);
  } else if (kind === "crumpled") s += crumple(410, 520, 160, 13);
  else if (kind === "pebble") s += pebble(410, 530, 180, 118);
  else s += apple(410, 540, 175);
  return docLight(W, H, s, { bg: K.greyBg });
}

// ---------------------------------------------------------------------------
// q5 (4:5): mặt đất Mặt Trăng xám có hố, trời đen; búa và lông chim (cùng cỡ ở bốn hình).
const GY = 720;
function q5(kind) {
  const { W, H } = P45;
  let s = rect(0, 0, W, H, K.blackSky) + starField({ W, H, stars: [[110, 120, 11, "star"], [720, 200, 12, "star"], [420, 60, 4, "dot"], [640, 420, 4, "dot"], [80, 480, 4, "dot"]] }) + moonGround(W, H, GY);
  const hGround = [290, GY - 30], fGround = [570, GY - 2];
  const h = kind === "neither" ? [290, 430] : hGround;
  const f = kind === "together" ? fGround : kind === "hammer" ? [570, 400] : kind === "floats" ? [560, 130] : [570, 430];
  const fr = kind === "together" ? -4 : kind === "floats" ? 18 : -22;
  s += hammer(h[0], h[1], 240, 0) + feather(f[0], f[1], 220, fr);
  return doc(W, H, s, { seed: 4, bg: K.blackSky });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): hai khung cạnh nhau; quả bóng đỏ son nảy thành vòng cung năm bản, bên Mặt Trăng cao gấp mấy lần.
function openQ() {
  const { W, H } = R52;
  const m = 16, gap = 16, pw = (W - 2 * m - gap) / 2, ph = H - 2 * m, gy = 300;
  const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  const arc = (peak) => {
    let a = "";
    const op = fades(5, 0.25);
    for (let i = 0; i < 5; i++) {
      const t = i / 4, x = 70 + t * (pw - 140), y = gy - 20 - 4 * peak * t * (1 - t);
      a += ghost(redBall(x, y, 18), op[i]);
    }
    return a;
  };
  const earthP = rect(0, 0, pw, ph, K.sky) + gD(P(tornBand(-10, pw + 10, gy, ph + 10, 4, 21, 70), K.grassTop)) + gD(P(tornBand(-10, pw + 10, gy + 30, ph + 10, 5, 22, 80), K.grass), "paperFlat") + arc(60);
  const moonP = rect(0, 0, pw, ph, K.blackSky) + starField({ W: pw, H: ph, stars: [[60, 50, 9, "star"], [420, 70, 4, "dot"], [300, 40, 4, "dot"]] }) + moonGround(pw, ph, gy, 12) + arc(240);
  let body = "";
  [earthP, moonP].forEach((inner, i) => {
    const x = m + i * (pw + gap);
    body += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="6" fill="${K.wallDeep}" filter="url(#sh)"/>`;
    body += `<svg x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" viewBox="0 0 ${r2(pw)} ${r2(ph)}">${inner}</svg>`;
  });
  return docLight(W, H, `<defs>${shadow}</defs>${body}`);
}

// ---------------------------------------------------------------------------
// Thẻ thưởng (1:1): búa và lông chim ưng nâu rơi song song cùng độ cao trên Mặt Trăng, Trái Đất nhỏ góc trên.
function reward() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, K.blackSky) + starField({ W, H, stars: [[120, 140, 12, "star"], [520, 90, 4, "dot"], [300, 300, 4, "dot"], [900, 420, 4, "dot"], [80, 560, 4, "dot"]] });
  s += earth({ cx: 840, cy: 190, R: 78, sunDeg: 180 });
  s += moonGround(W, H, 800, 14);
  const op = [0.22, 0.5, 1];
  [250, 390, 530].forEach((y, i) => (s += ghost(hammer(330, y, 230, -8) + feather(700, y + 10, 220, 6, { col: K.hawk, shade: K.hawkDeep, quill: K.hawkLight }), op[i])));
  return doc(W, H, s, { seed: 4, bg: K.blackSky });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_heavy`, () => think("heavy")],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.learn.read.read_think_light`, () => think("light")],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.experiment.exp.exp_pred_together`, () => predict("together")],
  [`${L}.experiment.exp.exp_pred_behind`, () => predict("behind")],
  [`${L}.experiment.exp.exp_pred_off`, () => predict("off")],
  [`${L}.experiment.exp.exp_s1`, () => step("s1")],
  [`${L}.experiment.exp.exp_s2`, () => step("s2")],
  [`${L}.experiment.exp.exp_s3`, () => step("s3")],
  [`${L}.experiment.exp.exp_s4`, step4],
  [`${L}.q3`, q3Question],
  [`${L}.q3.q3_centre`, () => q3("centre")],
  [`${L}.q3.q3_space`, () => q3("space")],
  [`${L}.q3.q3_north`, () => q3("north")],
  [`${L}.q3.q3_still`, () => q3("still")],
  [`${L}.q4.q4_sheet`, () => q4("sheet")],
  [`${L}.q4.q4_crumpled`, () => q4("crumpled")],
  [`${L}.q4.q4_pebble`, () => q4("pebble")],
  [`${L}.q4.q4_apple`, () => q4("apple")],
  [`${L}.q5.q5_together`, () => q5("together")],
  [`${L}.q5.q5_hammer`, () => q5("hammer")],
  [`${L}.q5.q5_floats`, () => q5("floats")],
  [`${L}.q5.q5_neither`, () => q5("neither")],
  [`${L}.open_response.open`, openQ],
  [`${L}.reward.hammer_feather`, reward],
]);
