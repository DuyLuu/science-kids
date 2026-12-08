// SK-105 (designer 2, 04/12, lượt 7): hình giấy cắt bài 5 "Sa mạc hình thành thế nào?"
// (content/scientist/khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md, brief "[hình vẽ]"; read_p3 vẽ thay ảnh, xem ticket).
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai5.mjs [--repo] [lọc]
import {
  R32, SQ, P45, Q43, T, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, mix, blob, tornBand, sunSky, dayCloud,
  globeZones, windRibbon, taperPath, uid, sunBeam, dune, jungle, grassTuft, rainStreaks, landSea, leafyTree, SKY, ICE, SEA, WIND, ZONE, run,
} from "./kit14.mjs";
import { rainShadow, airBelts, islandWind, clipBox, ROCK, SAND } from "./kit57.mjs";

const L = "sa-mac-hinh-thanh";
const mirror = (W, frag) => `<g transform="translate(${W} 0) scale(-1 1)">${frag}</g>`;

// w1 (4:3): biển trái, đất xanh phải, gió ẩm mang mây mưa vào đất (sơ đồ đất–biển kit14, lật ngang).
const w1 = () => docLight(Q43.W, Q43.H, mirror(Q43.W, landSea(0, 0, Q43.W, Q43.H, { land: "green", winds: "in", wet: true, clouds: "rain", fields: true, windW: 1.2 })), { seed: 3 });

// w2 (4:3): Mặt Trời mép trái, quả cầu cực trắng giữa xanh, tia nắng.
function w2() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, "#1F2C45");
  const rand = rng(4);
  let st = "";
  for (let i = 0; i < 40; i++) st += cD(rand() * W, rand() * H, 1.5 + rand() * 2.2, "#F6F1E6", ` opacity="${r2(0.4 + rand() * 0.5)}"`);
  s += gD(st, "paperCut");
  s += sunSky(40, H / 2, 150, { rays: 14 });
  for (const v of [-0.55, -0.2, 0.15, 0.5]) s += sunBeam([200, H / 2 + v * 200], [560, H / 2 + v * 300], 50, { op: 0.92, color: "#F3DE9C" });
  s += globeZones(W * 0.66, H / 2, 260, { tint: 0.12 });
  return docLight(W, H, s, { seed: 3, bg: "#1F2C45" });
}

// Đoạn 2 (3:2): bóng mưa đầy đủ.
const readP2 = () => docLight(R32.W, R32.H, rainShadow(0, 0, R32.W, R32.H), { seed: 2 });

// Đoạn 3 (3:2, vẽ thay ảnh Gô-bi): đồi cát với tuyết mỏng loang lổ, trời nhạt, núi thấp xa.
function readP3() {
  const { W, H } = R32;
  let s = rect(0, 0, W, H, "#CBD6DA");
  s += gD(pD(`M-10 430 L120 360 L230 400 L360 330 L500 395 L640 350 L780 400 L900 340 L1040 390 L1040 460 L-10 460 Z`, "#9FA6AA")) + gD(pD(`M330 345 L360 330 L392 348 L372 352 Z M870 352 L900 340 L926 356 Z`, "#E9EEEE"), "paperCut");
  s += dune(-120, 620, 470, 120, { face: "#D7B984", shade: "#B99A66" }) + dune(380, 1160, 480, 90, { face: "#CFAF79", shade: "#B3925E" });
  s += gD(rect(-10, 470, W + 20, H, "#C9A974"), "paperFlat");
  s += dune(-60, 520, H + 30, 170, { face: "#D9BC88", shade: "#BC9C68" }) + dune(420, 1140, H + 40, 150, { face: "#D2B37E", shade: "#B5955F" });
  // tuyết mỏng loang lổ
  const rand = rng(7);
  let sn = "";
  for (let i = 0; i < 16; i++) {
    const x = rand() * W, y = 450 + rand() * 220, rx = 50 + rand() * 120, ry = 8 + rand() * 16, n = 12, pts = [];
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, j = 0.55 + rand() * 0.6; pts.push([x + Math.cos(a) * rx * j, y + Math.sin(a) * ry * j]); }
    sn += pD(blob(pts), "#F3F5F2", ` opacity="${r2(0.8 + rand() * 0.2)}"`);
  }
  s += gD(sn, "paperFlat");
  for (const [x, y] of [[180, 600], [760, 560], [520, 650]]) s += grassTuft(x, y, 36, { col: "#A08A5C", deep: "#7F6C45", seed: x });
  return docLight(W, H, s, { seed: 6 });
}

// Đoạn 4 (3:2): vòng khí quanh quả cầu.
const readP4 = () => docLight(R32.W, R32.H, airBelts(R32.W / 2, R32.H / 2, 236), { seed: 4 });

// Dừng lại nghĩ (khung tròn): cùng mặt đất cát nâu; khô / ướt / muối.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r, gy = y + h * 0.66;
    let s = rect(x - 4, y - 4, w + 8, h + 8, kind === "wet" ? "#A9B6BC" : "#B9D6E4");
    if (kind === "wet") s += dayCloud(cx - r * 0.2, y + h * 0.22, w * 0.5, 3, { col: "#9AA6AD", shade: "#77848C" }) + dayCloud(cx + r * 0.35, y + h * 0.18, w * 0.4, 6, { col: "#A7B1B7", shade: "#86929A" });
    s += gD(pD(tornBand(x - 6, x + w + 6, gy, y + h + 6, 3, 5, 40), SAND.deep)) + gD(pD(tornBand(x - 6, x + w + 6, gy + 8, y + h + 6, 3, 6, 40), SAND.face), "paperFlat");
    s += grassTuft(cx - r * 0.5, gy + h * 0.14, h * 0.07, { seed: 3 }) + grassTuft(cx + r * 0.45, gy + h * 0.2, h * 0.06, { seed: 6 });
    if (kind === "dry") for (const [v, b] of [[0.34, 10], [0.5, -8]]) s += windRibbon([x + w * 0.95, y + h * v], [x + w * 0.1, y + h * (v + 0.02)], { w0: 2, w1: h * 0.025, bend: b, ghosts: 1, lag: 30, op: 0.65 });
    if (kind === "wet") {
      s += rainStreaks(x + w * 0.12, y + h * 0.3, x + w * 0.88, gy, 30, { w: 5, len: 34, slant: 8 });
      s += windRibbon([x + w * 0.98, y + h * 0.5], [x + w * 0.08, y + h * 0.52], { w0: 4, w1: h * 0.08, bend: 12, ghosts: 1, lag: 40, color: WIND.wet });
    }
    if (kind === "salty") {
      s += windRibbon([x + w * 0.98, y + h * 0.42], [x + w * 0.08, y + h * 0.45], { w0: 4, w1: h * 0.06, bend: -10, ghosts: 1, lag: 40 });
      const rand = rng(3);
      let sp = "";
      for (let i = 0; i < 26; i++) sp += cD(x + w * (0.12 + rand() * 0.8), y + h * (0.32 + rand() * 0.24), 3 + rand() * 4, "#FFFFFF");
      s += gD(sp, "paperFlat");
    }
    return s;
  });
}

// Thẻ Chơi (vuông): cùng cảnh bóng mưa, một chặng sáng.
const arrange = (hi) => card(SQ.W, SQ.H, gD(rect(48, 108, SQ.W - 96, SQ.H - 216, T.giay_lom, ' rx="16"'), "paperLift") + rainShadow(60, 120, SQ.W - 120, SQ.H - 240, { hi }));

// Q1 thẻ từ (SK-138, 08/12): sa mạc vùng cực, gió mùa, đới khí hậu; khung ngang 3:2 như thẻ `q1_rain_shadow` (read_p2).
// Thay ba thẻ cũ (sông băng, thung lũng, hẻm núi).
function bank(kind) {
  const { W, H } = R32;
  let s = "";
  if (kind === "polar_desert") {
    // mặt băng phẳng tới chân trời: các lớp giấy trắng xanh chồng nhau, trời xanh nhạt, không núi, không cây
    s += rect(0, 0, W, H, SKY.polar);
    s += gD(pD(tornBand(-10, W + 10, 296, 330, 2, 4, 90), "#DCE8EC")) + gD(pD(tornBand(-10, W + 10, 304, 330, 2, 5, 90), "#EAF1F2"), "paperFlat");
    s += gD(rect(-10, 322, W + 20, H, ICE.deep)) + gD(rect(-10, 330, W + 20, H, ICE.face), "paperFlat");
    s += gD(rect(-10, 430, W + 20, H, "#F3F8F8"), "paperFlat") + gD(rect(-10, 560, W + 20, H, "#FAFCFC"), "paperFlat");
    let cr = "";
    for (const [x, y, w] of [[140, 380, 150], [610, 400, 190], [860, 470, 120], [330, 500, 210], [90, 610, 160], [700, 620, 230]]) cr += pD(taperPath([x, y], [x + w, y + 4], 2, 6, 3, 8).d, ICE.crack, ' opacity="0.7"');
    s += gD(cr, "paperCut");
  } else if (kind === "monsoon") {
    // biển trái, đất liền phải; một dải gió dày từ biển vào đất, vài đám mây xám trên đất liền (không mưa, khác w1)
    s += mirror(W, landSea(0, 0, W, H, { land: "neutral", winds: "in", windN: 1, wet: true, clouds: "mid", windW: 1.7, ghosts: 2 }));
    s += dayCloud(W * 0.9, H * 0.3, W * 0.17, 6, { col: "#B4BEC4", shade: "#8E9AA2" });
  } else {
    // một phần quả cầu: vòm giấy với ba dải ngang (ôn hoà trên, khô giữa, nhiệt đới dưới), không châu lục, không lưới
    const cx = W / 2, cy = H + 40, R = 560, id = uid("clipBand3");
    s += rect(0, 0, W, H, SKY.cream);
    s += gD(cD(cx + 6, cy + 8, R + 2, "#8A7556", ' opacity="0.45"'), "paperLift");
    const band = (yTop, c, d, seed) => `${gD(pD(tornBand(cx - R - 20, cx + R + 20, yTop, cy + R, 5, seed, 70), d, ' transform="translate(0 7)"'))}${gD(pD(tornBand(cx - R - 20, cx + R + 20, yTop, cy + R, 5, seed, 70), c), "paperFlat")}`;
    let inner = rect(0, 0, W, H + 400, ZONE.temperate.deep);
    inner += band(cy - R, ZONE.temperate.face, ZONE.temperate.deep, 3);
    inner += band(268, ZONE.dry.face, ZONE.dry.deep, 5);
    inner += band(430, ZONE.tropical.face, ZONE.tropical.deep, 7);
    inner += gD(pD(`M${r2(cx - R)} ${r2(cy)} A${R} ${R} 0 0 0 ${r2(cx + R)} ${r2(cy)} A${r2(R * 1.15)} ${R} 0 0 1 ${r2(cx - R)} ${r2(cy)} Z`, "#2A2018", ` opacity="0.09" transform="rotate(-35 ${r2(cx)} ${r2(cy)})"`), "paperCut");
    s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${R}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  }
  return docLight(W, H, s, { seed: 5 });
}

// Q3 lựa chọn (4:5, khung tròn nền kem).
function q3(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
    if (kind === "mountains") return rainShadow(x - w * 0.1, y, w * 1.25, h, { winds: false });
    if (kind === "equator") return rect(x, y, w, h, "#1F2C45") + airBelts(cx, cy + r * 0.05, r * 1.25, { loops: false });
    if (kind === "climbing") {
      // SK-138: gió ẩm dày leo lên sườn đồi, đám mây xám đang mưa ngay trên đỉnh đồi đó
      let s = rect(x - 4, y - 4, w + 8, h + 8, "#B3C8D2");
      const hd = `M${x - 20} ${y + h + 10} L${x - 20} ${y + h * 0.8} Q${x + w * 0.3} ${y + h * 0.74} ${x + w * 0.46} ${y + h * 0.56} Q${x + w * 0.62} ${y + h * 0.44} ${x + w * 0.8} ${y + h * 0.58} Q${x + w * 0.92} ${y + h * 0.7} ${x + w + 20} ${y + h * 0.82} L${x + w + 20} ${y + h + 10} Z`;
      s += gD(pD(hd, "#5F8F45")) + gD(pD(hd, "#7FA55A", ` transform="translate(0 8)"`), "paperFlat");
      s += gD(rect(x - 20, y + h * 0.9, w + 40, h, "#6E9A4C"), "paperFlat");
      s += dayCloud(x + w * 0.6, y + h * 0.2, w * 0.62, 4, { col: "#9AA6AD", shade: "#77848C" });
      s += rainStreaks(x + w * 0.4, y + h * 0.3, x + w * 0.82, y + h * 0.5, 16, { w: 5, len: 36, slant: 8 });
      s += windRibbon([x + w * 0.02, y + h * 0.78], [x + w * 0.58, y + h * 0.43], { w0: 4, w1: h * 0.12, bend: -h * 0.05, ghosts: 1, lag: 40, color: WIND.wet, drops: 2 });
      return s;
    }
    if (kind === "sea_wind") return mirror(2 * cx, landSea(x, y, w, h, { land: "neutral", winds: "in", wet: true, clouds: "mid", windW: 1.4, coast: 0.62 }));
    // inland: đồng bằng nâu rất xa, biển nhỏ ở chân trời trái, gió mảnh dần
    const gy = y + h * 0.45;
    let s = rect(x - 4, y - 4, w + 8, h + 8, "#BBD5E2");
    s += gD(rect(x - 4, gy - 8, w * 0.22, 14, SEA.face), "paperFlat");
    s += gD(pD(tornBand(x + w * 0.16, x + w + 6, gy - 10, y + h + 6, 3, 4, 40), "#B08A5E")) + gD(rect(x - 6, gy + 4, w + 12, h, "#C49C6B"), "paperFlat") + gD(rect(x - 6, gy + h * 0.22, w + 12, h, "#B48C5C"), "paperFlat");
    for (let i = 0; i < 4; i++) s += windRibbon([x + w * (0.08 + i * 0.22), gy - h * 0.12], [x + w * (0.26 + i * 0.22), gy - h * 0.12 + 4], { w0: 2, w1: h * (0.06 - i * 0.013), ghosts: 0, op: 1 - i * 0.2 });
    s += grassTuft(cx + r * 0.2, y + h * 0.8, h * 0.06, { seed: 4 });
    return s;
  });
}

// Q4 lựa chọn (4:5, khung tròn nền kem).
function q4(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r, gy = y + h * 0.62;
    let s = rect(x - 4, y - 4, w + 8, h + 8, kind === "always_hot" ? "#E8CFA0" : "#B9D6E4");
    if (kind === "trip") {
      s += gD(pD(tornBand(x - 6, x + w + 6, gy, y + h + 6, 3, 4, 40), "#A9A07A")) + gD(pD(`M${x + w * 0.4} ${gy + 2} Q${x + w * 0.6} ${gy - h * 0.16} ${x + w * 0.8} ${gy + 2} Z`, "#8F9A6A"), "paperFlat") + gD(rect(x - 6, gy + 20, w + 12, h, "#BFAE7E"), "paperFlat");
      for (let i = 0; i < 4; i++) s += windRibbon([x + w * (0.02 + i * 0.24), y + h * 0.4], [x + w * (0.22 + i * 0.24), y + h * 0.4 + 3], { w0: 2, w1: h * (0.08 - i * 0.017), ghosts: 0, op: 1 - i * 0.2 });
      s += dayCloud(x + w * 0.16, y + h * 0.24, w * 0.16, 3, { col: "#C9D1D5", shade: "#A3AEB4" }) + dayCloud(x + w * 0.3, y + h * 0.22, w * 0.1, 5, { col: "#C9D1D5", shade: "#A3AEB4" });
      return s;
    }
    if (kind === "sun") s += sunSky(cx, y + h * 0.36, r * 0.42, { rays: 14 });
    if (kind === "always_hot") s += sunSky(cx + r * 0.3, y + h * 0.22, r * 0.2, { rays: 16, rayLen: 0.6 });
    const face = kind === "always_hot" ? ["#E59A55", "#C77B3C"] : ["#E3C07C", "#C99F5E"];
    s += dune(x - w * 0.2, x + w * 1.1, gy + h * 0.1, h * 0.24, { face: face[0], shade: face[1] }) + gD(rect(x - 6, gy + h * 0.08, w + 12, h, face[0]), "paperFlat");
    if (kind === "sand") {
      s += gD(pD(`M${x + w * 0.24} ${gy - h * 0.02} L${x + w * 0.76} ${gy - h * 0.02} L${x + w * 0.72} ${gy + h * 0.06} L${x + w * 0.28} ${gy + h * 0.06} Z`, "#F7F3EC", ' opacity="0.85"'), "paperFlat");
      s += dayCloud(cx, gy - h * 0.06, w * 0.5, 4, { col: "#F7F3EC", shade: "#D9DCD8" });
      s += gD(pD(tornBand(x - 6, x + w + 6, gy + h * 0.02, y + h + 6, 5, 9, 30), face[0]), "paperFlat");
    }
    if (kind === "always_hot") for (const u of [0.25, 0.45, 0.65]) s += gD(pD(`M${x + w * u} ${gy + h * 0.06} q-16 -30 0 -60 q16 -30 0 -60 l10 0 q16 30 0 60 q-16 30 0 60 Z`, "#F4C995", ' opacity="0.8"'), "paperFlat");
    return s;
  });
}

// Q5: câu hỏi (4:3, bị ẩn khi lựa chọn có hình) và bốn lựa chọn 4:5 cùng hòn đảo.
const q5 = () => docLight(Q43.W, Q43.H, islandWind(0, 0, Q43.W, Q43.H), { seed: 5 });
const q5opt = (star) => docLight(P45.W, P45.H, islandWind(-60, 120, P45.W + 120, P45.H - 120, { star }) + rect(0, 0, P45.W, 122, SKY.day), { seed: 5 });

await run([
  [`${L}.w1`, w1],
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  ...["dry", "wet", "salty"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["rain", "desert", "wind", "sink", "rise"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  ...["polar_desert", "monsoon", "climate_zone"].map((k) => [`${L}.q1.q1_${k}`, () => bank(k)]),
  ...["mountains", "inland", "equator", "climbing", "sea_wind"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["trip", "sun", "sand", "always_hot"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["west", "east", "east_slope", "same"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk105-5");
