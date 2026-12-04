// SK-105 (designer 1, 03/12, lượt 7): hình giấy cắt bài 3 "Các đới khí hậu"
// (content/scientist/khi-hau-tren-trai-dat/03-cac-doi-khi-hau.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai3.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B65, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, leafyTree, sunSky, dayCloud,
  globeZones, paleHalfGlobe, climateGraph, skySquare, windRibbon, sunBeam, pine, palm, dune, iceberg, jungle, grassTuft, rainStreaks, snowFlakes,
  miniCloud, miniSun, drops, SKY, ICE, ZONE, SEA, SUN, run,
} from "./kit14.mjs";

const L = "cac-doi-khi-hau";

// ---------------------------------------------------------------------------
// w2: bốn lựa chọn 4:5 nền kem. Hai biểu đồ (số liệu Rô-ma, rõ cả hai hàng) chỉ khác hàng sáng.
function w2(kind) {
  const { W, H } = P45;
  let s = "";
  const gx = 70, gy = 230, gw = 680, gh = 700;
  if (kind === "rain" || kind === "warm") {
    s += climateGraph(gx, gy, gw, gh, "rome", { dimT: kind === "rain", dimP: kind === "warm", rowGap: 0.2 });
    if (kind === "warm") s += gD(miniSun(W / 2, 140, 52), "paperFlat");
    else s += gD(miniCloud(W / 2, gy + gh * 0.4 + gh * 0.1 - 30, 180, "#8FB3CE", "#6B91AE"), "paperFlat") + gD(drops(W / 2, gy + gh * 0.4 + gh * 0.1 + 6, 110, 3, "#2F5E8A", 5, 0.22), "paperFlat");
  } else if (kind === "wind") {
    for (const [y, b] of [[300, 30], [480, -24], [660, 26]]) s += windRibbon([740, y], [90, y + 10], { w1: 44, bend: b, ghosts: 2, lag: 60, color: "#EADCB8" });
  } else {
    for (let i = 0; i < 5; i++) s += skySquare(58 + i * 144, H / 2 - 62, 124, "sun");
  }
  return card(W, H, s);
}

// Đoạn 1 (3:2): quả cầu đới ở giữa khung.
const readP1 = () => docLight(R32.W, R32.H, globeZones(R32.W / 2, R32.H / 2, 290), { seed: 4 });

// ---------------------------------------------------------------------------
// Năm cảnh nhỏ dùng chung (thẻ Chơi, dải cảnh đoạn ba): vẽ trong khung (0, 0, w, h), chân trời gy.
function scene(kind, w, h, gy, seed = 3) {
  let s = "";
  if (kind === "polar") {
    s += rect(-4, -4, w + 8, gy + 6, SKY.polar);
    s += gD(rect(-4, gy, w + 8, h - gy + 6, "#3E6788"), "paperFlat") + iceberg(w * 0.62, gy + (h - gy) * 0.3, w * 0.34, h * 0.26, { seed });
    s += gD(pD(tornBand(-10, w * 0.4, gy + (h - gy) * 0.55, h + 10, 6, seed, 50), ICE.deep)) + gD(pD(tornBand(-10, w * 0.38, gy + (h - gy) * 0.6, h + 10, 5, seed + 2, 40), ICE.face), "paperFlat");
  } else if (kind === "cold") {
    s += rect(-4, -4, w + 8, gy + 6, "#C3CACC");
    s += gD(rect(-4, gy, w + 8, h - gy + 6, ICE.face), "paperFlat");
    const n = Math.max(3, Math.round(w / (h * 0.16)));
    for (let i = 0; i < n; i++) s += pine(w * ((i + 0.5) / n) + ((i * 37) % 20) - 10, gy + 10 + (i % 2) * h * 0.05, h * (0.42 + (i % 3) * 0.06), { snow: true, seed: i + seed });
    s += snowFlakes(0, 0, w, gy, Math.round(w / 60), { r: 7, seed });
  } else if (kind === "temperate") {
    s += rect(-4, -4, w + 8, gy + 6, SKY.day);
    s += gD(rect(-4, gy, w + 8, h - gy + 6, ZONE.temperate.face), "paperFlat") + gD(rect(-4, gy + (h - gy) * 0.45, w + 8, h, mix(ZONE.temperate.face, "#5F8445", 0.25)), "paperFlat");
    s += leafyTree(w * 0.32, gy + 14, h * 0.56, seed) + leafyTree(w * 0.7, gy + 24, h * 0.48, seed + 4);
  } else if (kind === "dry") {
    s += rect(-4, -4, w + 8, gy + 6, "#B9D6E4");
    s += dune(-w * 0.2, w * 0.66, gy + 10, h * 0.24) + dune(w * 0.3, w * 1.2, gy + 20, h * 0.18, { face: "#E3C07C", shade: "#C99F5E" });
    s += gD(rect(-4, gy + 10, w + 8, h - gy, ZONE.dry.face), "paperFlat");
    s += grassTuft(w * 0.3, gy + (h - gy) * 0.5, h * 0.1, { seed }) + grassTuft(w * 0.72, gy + (h - gy) * 0.7, h * 0.08, { seed: seed + 3 });
  } else {
    s += rect(-4, -4, w + 8, gy + 6, "#9DB3BC");
    s += jungle(-w * 0.1, w * 1.1, gy + 30, h * 0.44, seed) + gD(rect(-4, gy + 10, w + 8, h - gy, ZONE.tropical.deep), "paperFlat");
    s += rainStreaks(0, 0, w, h, Math.round(w / 26), { col: "#E2ECF0", op: 0.75, w: 4, len: h * 0.07, seed });
  }
  return s;
}

// Đoạn 3 (3:2): dải cảnh liền nhau từ trái sang phải, chuyển dần (mép mỗi cảnh mờ chồng lên cảnh kế).
function readP3() {
  const { W, H } = R32;
  const y0 = 110, h = 460, gy = 300;
  const kinds = ["tropical", "dry", "temperate", "cold", "polar"];
  const sw = (W - 60) / 5;
  let s = gD(rect(20, y0 - 10, W - 40, h + 20, T.giay_lom, ' rx="12"'), "paperLift");
  s += `<defs><clipPath id="strip"><rect x="30" y="${y0}" width="${W - 60}" height="${h}" rx="6"/></clipPath></defs><g clip-path="url(#strip)">`;
  kinds.forEach((k, i) => {
    const x = 30 + i * sw, id = `sc${i}`, over = 34;
    const x0 = i === 0 ? x : x - over, ww = sw + (i === 0 ? 0 : over) + (i === 4 ? 0 : 6);
    s += `<defs><clipPath id="${id}"><path d="M${r2(x0 + (i ? 26 : 0))} ${y0} L${r2(x0 + ww)} ${y0} L${r2(x0 + ww)} ${y0 + h} L${r2(x0)} ${y0 + h} Z"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${r2(x0)} ${y0})">${scene(k, ww, h, gy, 3 + i)}</g></g>`;
  });
  return docLight(W, H, s + "</g>", { seed: 6 });
}

// Đoạn 4 (3:2): ba biểu đồ nhỏ (Ma-nau · Cai-rô · Alert), mỗi cái có hình cảnh nhỏ phía trên.
function readP4() {
  const { W, H } = R32;
  const gw = 290, gh = 430, y0 = 210, gap = (W - 3 * gw) / 4;
  let s = "";
  const places = [["manaus", "tropical"], ["cairo", "dry"], ["alert", "polar"]];
  places.forEach(([p, k], i) => {
    const x = gap + i * (gw + gap);
    s += gD(rect(x - 10, y0 - 10, gw + 20, gh + 20, "#F7F0E0", ' rx="12"'), "paperFlat") + climateGraph(x, y0, gw, gh, p, { pad: 0.04 });
    const cx = x + gw / 2, cy = 110;
    if (k === "tropical") s += jungle(cx - 70, cx + 70, cy + 70, 130, 4);
    else if (k === "dry") s += dune(cx - 100, cx + 100, cy + 70, 90);
    else s += gD(rect(cx - 100, cy + 50, 200, 22, "#3E6788", ' rx="8"'), "paperFlat") + iceberg(cx, cy + 56, 140, 110);
  });
  return docLight(W, H, s, { seed: 8 });
}

// Dừng lại nghĩ (khung tròn): cùng ngọn núi trên đồng cỏ; chỉ khác đỉnh (tuyết · rừng tới đỉnh · cát).
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const gy = cy + r * 0.5, top = [cx - r * 0.05, cy - r * 0.55];
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, SKY.day);
    const mtn = `M${r2(cx - r * 1.1)} ${r2(gy + 10)} L${r2(top[0])} ${r2(top[1])} L${r2(cx + r * 1.1)} ${r2(gy + 10)} Z`;
    s += gD(pD(mtn, kind === "forest" ? ZONE.tropical.deep : "#8A8178"));
    if (kind === "forest") s += gD(pD(`M${r2(cx - r * 1.1)} ${r2(gy + 10)} L${r2(top[0])} ${r2(top[1] + 4)} L${r2(cx + r * 0.2)} ${r2(gy + 10)} Z`, ZONE.tropical.face), "paperFlat") + jungle(cx - r * 0.7, cx + r * 0.7, gy + 10, r * 0.5, 5);
    else s += gD(pD(`M${r2(cx - r * 1.1)} ${r2(gy + 10)} L${r2(top[0])} ${r2(top[1] + 4)} L${r2(cx - r * 0.1)} ${r2(gy + 10)} Z`, "#A59C92"), "paperFlat");
    const capY = top[1] + r * 0.34, k = (capY - top[1]) / (gy + 10 - top[1]);
    const lx = top[0] + (cx - r * 1.1 - top[0]) * k, rx = top[0] + (cx + r * 1.1 - top[0]) * k;
    if (kind === "snow") s += gD(pD(`M${r2(top[0])} ${r2(top[1])} L${r2(rx)} ${r2(capY)} L${r2(rx - 26)} ${r2(capY - 10)} L${r2(top[0] + 20)} ${r2(capY + 6)} L${r2(top[0] - 20)} ${r2(capY - 8)} L${r2(lx + 20)} ${r2(capY + 4)} L${r2(lx)} ${r2(capY)} Z`, ICE.face), "paperFlat");
    if (kind === "forest") {
      let tops = "";
      for (let i = 0; i < 6; i++) tops += cD(top[0] - r * 0.14 + i * r * 0.06, top[1] + r * 0.1 + (i % 2) * 10, r * 0.07, ZONE.tropical.face);
      s += gD(tops, "paperFlat");
    }
    if (kind === "sand") s += gD(pD(`M${r2(top[0])} ${r2(top[1] - 8)} Q${r2(rx - 10)} ${r2(capY - 30)} ${r2(rx)} ${r2(capY)} Q${r2(top[0])} ${r2(capY + 20)} ${r2(lx)} ${r2(capY)} Q${r2(lx + 20)} ${r2(capY - 40)} ${r2(top[0])} ${r2(top[1] - 8)} Z`, "#E9C98A"), "paperFlat");
    s += gD(rect(cx - r - 4, gy, 2 * r + 8, r, C.grassTop), "paperFlat");
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi: năm thẻ vuông nền kem, cùng khung, cùng đường chân trời.
function arrange(kind) {
  const { W, H } = SQ;
  const fx = 90, fy = 90, fw = W - 180, fh = H - 180, id = `ar${kind}`;
  const s = gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="16"'), "paperLift") +
    `<defs><clipPath id="${id}"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="10"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${fx} ${fy})">${scene(kind, fw, fh, fh * 0.58, 5)}</g></g>`;
  return card(W, H, s);
}
const background = () => docLight(B65.W, B65.H, paleHalfGlobe(B65.W, B65.H), { seed: 3 });

// Q1: bốn thẻ từ 1:1, cùng quả cầu, chỉ khác dải sáng.
const q1 = (z) => card(SQ.W, SQ.H, globeZones(SQ.W / 2, SQ.H / 2, 330, { lit: z }));

// Q4 (4:3): biểu đồ Cai-rô, không hình cảnh.
const q4 = () => card(Q43.W, Q43.H, climateGraph(110, 70, 804, 628, "cairo"));

// Câu hỏi mở (5:2): quả cầu đới bên phải, dải nắng song song từ mép trái.
function openQ() {
  const { W, H } = R52;
  const cx = 760, cy = H / 2, R = 180;
  let beams = "", patches = "";
  for (const lat of [-58, -30, 0, 30, 58]) {
    const a = (lat * Math.PI) / 180, y = cy + R * Math.sin(a), xHit = cx - R * Math.cos(a);
    beams += sunBeam([-10, y], [xHit + 6, y], 32, { taper: 1, op: 0.82 });
    const hot = lat === 0, half = 16 / Math.max(0.3, Math.cos(a));
    patches += gD(ell(xHit + 8, y, hot ? 12 : 9, half, hot ? SUN.hot : SUN.pale, ` opacity="${hot ? 0.95 : 0.8}" transform="rotate(${lat} ${r2(xHit + 8)} ${r2(y)})"`), "paperFlat");
  }
  return docLight(W, H, globeZones(cx, cy, R) + beams + patches, { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  ...["rain", "warm", "wind", "sunny"].map((k) => [`${L}.w2.w2_${k}`, () => w2(k)]),
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  ...["snow", "forest", "sand"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["polar", "cold", "temperate", "dry", "tropical"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, background],
  ...["tropical", "temperate", "polar", "dry"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  [`${L}.q4`, q4],
  [`${L}.open_response.open`, openQ],
], "sk105-3");
