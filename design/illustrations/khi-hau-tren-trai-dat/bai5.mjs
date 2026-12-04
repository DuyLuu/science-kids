// SK-105 (designer 2, 04/12, lượt 7): hình giấy cắt bài 5 "Sa mạc hình thành thế nào?"
// (content/scientist/khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md, brief "[hình vẽ]"; read_p3 vẽ thay ảnh, xem ticket).
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai5.mjs [--repo] [lọc]
import {
  R32, SQ, P45, Q43, T, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, mix, blob, tornBand, sunSky, dayCloud,
  globeZones, windRibbon, sunBeam, dune, jungle, grassTuft, rainStreaks, landSea, leafyTree, SKY, ICE, SEA, WIND, ZONE, run,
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

// Q1 thẻ từ (vuông): sông băng, thung lũng, hẻm núi; cùng bầu trời.
function bank(kind) {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, SKY.day);
  if (kind === "glacier") {
    s += gD(pD("M-10 1040 L-10 300 L180 180 L330 330 L420 260 L470 1040 Z", ROCK.face)) + gD(pD("M1034 1040 L1034 280 L860 160 L720 320 L620 270 L560 1040 Z", ROCK.deep));
    s += gD(pD("M150 205 L180 180 L215 214 Z M840 175 L860 160 L888 182 Z", ICE.face), "paperCut");
    s += gD(pD("M380 300 Q512 330 650 300 L760 1034 L260 1034 Z", ICE.deep)) + gD(pD("M395 310 Q512 340 640 310 L740 1034 L280 1034 Z", "#E6F0F3"), "paperFlat");
    let cr = "";
    for (const [y, w] of [[700, 110], [790, 150], [880, 190], [960, 220]]) cr += pD(`M${512 - w} ${y} L${512 - w + 40} ${y - 12} L${512 - w + 70} ${y + 10} Z M${512 + w - 60} ${y + 4} L${512 + w - 20} ${y - 14} L${512 + w} ${y + 12} Z M${512 - 30} ${y + 8} L${512} ${y - 10} L${512 + 34} ${y + 6} Z`, ICE.crack);
    s += gD(cr, "paperCut") + gD(pD("M470 330 L520 330 L560 1034 L500 1034 Z", "#FFFFFF", ' opacity="0.5"'), "paperCut");
  } else if (kind === "valley") {
    s += gD(pD("M-10 760 L-10 380 Q200 300 420 560 L520 760 Z", "#6E9A4C")) + gD(pD("M1034 760 L1034 360 Q820 300 600 560 L500 760 Z", "#5F8F45"));
    s += gD(rect(-10, 640, W + 20, H, "#8FB466"), "paperFlat");
    s += gD(pD("M480 640 Q560 720 450 800 Q330 880 520 940 Q640 980 560 1040 L660 1040 Q740 960 600 920 Q470 870 560 800 Q660 720 540 640 Z", "#6FA9C8"), "paperFlat");
    s += leafyTree(200, 760, 200, 3) + leafyTree(840, 780, 180, 6);
  } else {
    s += gD(rect(-10, 260, W + 20, H, "#B65E3A"));
    const layers = ["#C9774A", "#B5603C", "#D58C5A", "#A9553A", "#C26E45"];
    layers.forEach((c, i) => { s += gD(pD(`M-10 ${300 + i * 140} L400 ${310 + i * 140} L${430 + i * 16} ${440 + i * 140} L-10 ${440 + i * 140} Z`, c), "paperFlat"); s += gD(pD(`M1034 ${300 + i * 140} L620 ${310 + i * 140} L${590 - i * 16} ${440 + i * 140} L1034 ${440 + i * 140} Z`, mix(c, "#5A2E1E", 0.15)), "paperFlat"); });
    s += gD(pD("M400 260 L620 260 L520 1040 L500 1040 Z", "#6E3A26"), "paperFlat");
    s += gD(pD("M490 900 Q520 960 500 1040 L540 1040 Q560 960 520 900 Z", "#5F9DC2"), "paperFlat");
    s += gD(rect(-10, 250, W + 20, 30, "#C98A5C"), "paperFlat");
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
    if (kind === "trees") return rect(x - 4, y - 4, w + 8, h + 8, "#9DB3BC") + jungle(x - 40, x + w + 40, y + h * 0.95, h * 0.72, 5) + gD(rect(x - 4, y + h * 0.85, w + 8, h, ZONE.tropical.deep), "paperFlat");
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
  ...["glacier", "valley", "canyon"].map((k) => [`${L}.q1.q1_${k}`, () => bank(k)]),
  ...["mountains", "inland", "equator", "trees", "sea_wind"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["trip", "sun", "sand", "always_hot"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["west", "east", "east_slope", "same"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk105-5");
