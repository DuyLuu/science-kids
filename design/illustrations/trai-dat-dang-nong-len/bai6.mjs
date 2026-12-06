// SK-110 (designer 2, 05/12): hình giấy cắt bài 6 "Năng lượng từ gió"
// (content/scientist/trai-dat-dang-nong-len/06-nang-luong-tu-gio.md, brief "[hình vẽ]"; mảnh chung ở kit58.mjs).
// Dải khí: kem cam là khí ấm, xanh nhạt là khí mát, kem là gió; luôn có bản mờ phía sau chỉ chiều, không đầu mũi tên.
// read_p4 `tradeBelt`: quả cầu bộ mảnh chung Discoverer #7 (../he-mat-troi/kit.mjs earth): mảng đất tròn méo trừu tượng,
// không giống bờ biển thật nào, không vùng nào nhận ra được; dải mây xích đạo và dải gió vẽ đè lên. pm 05/12 đồng ý theo
// điều kiện này (dự phòng thuyền buồm không cần dùng).
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai6.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, T, K, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, card, docLight, tf, G, qpts, ribbon,
  roundLeaf, stem, canopyBlob, rain, grassClump, youngTree, birdAway, dog, fluffSeed, palm, earth, storyCard, think, opt,
  full, band, pp, sun, sunPlain, beam, cloudW, cloudG, air, rise, mango, eagle, grassBlades, ringPts, run,
} from "./kit58.mjs";

const L6 = "nang-luong-tu-gio";

// ---------------------------------------------------------------------------
// Mảnh riêng
/** Chim lớn cánh dài đang lượn (nhìn từ dưới, bóng nâu). */
function glider(x, y, w, { c = "#6A5A4A", deg = 0 } = {}) {
  const d = `M${r2(-w / 2)} ${r2(-w * 0.02)} C${r2(-w * 0.3)} ${r2(-w * 0.1)} ${r2(-w * 0.12)} ${r2(-w * 0.08)} 0 ${r2(-w * 0.04)} C${r2(w * 0.12)} ${r2(-w * 0.08)} ${r2(w * 0.3)} ${r2(-w * 0.1)} ${r2(w / 2)} ${r2(-w * 0.02)} C${r2(w * 0.3)} ${r2(w * 0.02)} ${r2(w * 0.12)} ${r2(w * 0.04)} ${r2(w * 0.04)} ${r2(w * 0.1)} L${r2(-w * 0.04)} ${r2(w * 0.1)} C${r2(-w * 0.12)} ${r2(w * 0.04)} ${r2(-w * 0.3)} ${r2(w * 0.02)} ${r2(-w / 2)} ${r2(-w * 0.02)} Z`;
  return tf(x, y, gD(pD(d, c), "paperFlat"), { rot: deg });
}
/** Con cò trắng nhỏ lượn (nhìn từ dưới, cánh trắng mút đen). */
function storkSmall(x, y, w) {
  return glider(x, y, w, { c: "#2E2A26" }) + glider(x, y + w * 0.01, w * 0.72, { c: "#F4F1EA" }) + gD(rect(x - w * 0.02, y - w * 0.12, w * 0.04, w * 0.1, "#F4F1EA") + rect(x - w * 0.01, y - w * 0.2, w * 0.02, w * 0.08, "#D9643A"), "paperFlat");
}
/** Đồi cỏ có một cây (tán nghiêng theo gió nếu wind > 0). */
function hill(x, y, w, h, { wind = 0, sky = "#D6E6EA", tree = true, dusty = false, grassLean = 0 } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, sky);
  const hp = `M${r2(x - 20)} ${r2(y + h + 20)} L${r2(x - 20)} ${r2(y + h * 0.72)} C${r2(x + w * 0.2)} ${r2(y + h * 0.5)} ${r2(x + w * 0.62)} ${r2(y + h * 0.46)} ${r2(x + w + 20)} ${r2(y + h * 0.66)} L${r2(x + w + 20)} ${r2(y + h + 20)} Z`;
  s += pp(hp, K.meadow, "paperE", 0, -8);
  if (tree) {
    const tx = x + w * 0.58, ty = y + h * 0.5;
    s += stem([[tx, ty + 10], [tx + wind * w * 0.02, ty - h * 0.16], [tx + wind * w * 0.05, ty - h * 0.28]], w * 0.03, w * 0.018, K.bark.face);
    s += canopyBlob(tx + wind * w * 0.07, ty - h * 0.32, w * 0.13 * (1 + wind * 0.2), h * 0.11, G.canopy, { seed: 4 });
  }
  let tufts = "";
  for (const [kx, ky] of [[0.18, 0.68], [0.34, 0.62], [0.8, 0.66], [0.44, 0.8], [0.7, 0.86]]) tufts += grassBlades(x + w * kx - 26, x + w * kx + 26, y + h * ky, h * 0.09, { n: 4, seed: Math.round(kx * 40) + (grassLean ? 100 : 0), c: K.grass });
  s += grassLean ? tf(0, 0, tufts, {}) : tufts;
  return s;
}
/** Bãi biển vắng: trời, biển, cát, khóm cỏ biển (bend = độ rạp của cỏ). */
function beach(x, y, w, h, { sky = "#D3E6EE", sunAt = [0.5, 0.18], bend = 0, palmTree = false, grey = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, grey ? "#A9AEB2" : sky);
  if (sunAt) s += sunPlain(x + w * sunAt[0], y + h * sunAt[1], w * 0.07);
  s += band(x - 20, x + w + 20, y + h * 0.46, y + h * 0.66, grey ? { face: "#6E8494", deep: "#566A7A", light: "#8EA0AC" } : K.sea, 4, 4);
  s += band(x - 20, x + w + 20, y + h * 0.62, y + h + 20, K.sand, 6, 6);
  if (palmTree) s += palm(x + w * 0.62, y + h * 0.84, h * 0.7, { lean: 0.55 });
  const rand = rng(7);
  for (const [kx, ky] of [[0.18, 0.86], [0.4, 0.8], [0.78, 0.9]]) {
    let d = "";
    for (let i = 0; i < 6; i++) {
      const bx = x + w * kx + (i - 2.5) * w * 0.012, hh = h * (0.1 + rand() * 0.05);
      const lean = -hh * (0.15 + bend * 1.1) + (rand() - 0.5) * hh * 0.2;
      d += pD(ribbon(qpts([bx, y + h * ky], [bx + lean * 0.2, y + h * ky - hh * 0.6], [bx + lean, y + h * ky - hh * (1 - bend * 0.35)], 8), 7, 1.5), i % 2 ? "#A3B36A" : "#8C9C56");
    }
    s += gD(d, "paperFlat");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p3 `fieldLake`: cánh đồng nâu vàng dưới nắng (trái) · hồ xanh thẫm và rừng (phải); khí ấm bốc lên trên đồng, khí mát sát đất từ hồ sang đồng; cò lượn trên cao. */
function p3({ W, H } = R32) {
  // k: tỉ lệ theo chiều cao khung 3:2 gốc (683) để bản 5:2 câu hỏi mở giữ cỡ vật tương đối.
  const k = H / R32.H;
  let s = rect(-5, -5, W + 10, H + 10, "#D6E6EA");
  s += sun(W * 0.16, H * 0.14, 48 * k);
  s += canopyBlob(W * 0.84, H * 0.6, W * 0.2, H * 0.08, G.canopy, { seed: 5 }) + canopyBlob(W * 0.66, H * 0.62, W * 0.14, H * 0.06, G.canopyFar, { seed: 6 });
  s += band(-20, W * 0.52, H * 0.68, H + 20, K.field, 4, 5);
  s += band(W * 0.5, W + 20, H * 0.68, H + 20, K.lake, 5, 4);
  for (const kx of [0.12, 0.26, 0.4]) s += rise(W * kx, H * 0.66, H * 0.26, { w1: 22 * k, bend: 30 * k });
  for (const ky of [0.76, 0.86]) s += air([W * 0.86, H * ky], [W * 0.46, H * ky - 6 * k], "cool", { w: 18 * k, bend: 8 * k });
  s += storkSmall(W * 0.3, H * 0.12, 120 * k);
  return card(W, H, s);
}
/** read_p4 `tradeBelt`: quả cầu trừu tượng trên nền chàm, dải mây xích đạo, dải gió hai bên chéo về giữa, thuyền buồm nhỏ. */
function p4() {
  const { W, H } = R32;
  const cx = W * 0.5, cy = H * 0.5, R = H * 0.44;
  let s = rect(-5, -5, W + 10, H + 10, K.nightDeep);
  let stars = "";
  const rand = rng(8);
  for (let i = 0; i < 26; i++) { const sx = rand() * W, sy = rand() * H; if (Math.hypot(sx - cx, sy - cy) > R + 30) stars += cD(sx, sy, 2 + rand() * 2.5, "#E8E2CC", ' opacity="0.8"'); }
  s += gD(stars, "paperCut");
  s += earth({ cx, cy, R, night: false, clouds: false, spin: 40 });
  // dải mây trắng dày quanh xích đạo (cắt theo quả cầu)
  s += `<defs><clipPath id="tb110"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * 0.95)}"/></clipPath></defs>`;
  let cl = "";
  for (let i = 0; i < 12; i++) { const t = i / 11; const px = cx - R + t * 2 * R; cl += cD(px, cy + Math.sin(t * 6) * 6, R * (0.08 + (i % 3) * 0.02), "#F6F3EC"); }
  s += `<g clip-path="url(#tb110)">${gD(rect(cx - R, cy - R * 0.07, 2 * R, R * 0.14, "#F6F3EC"), "paperFlat")}${gD(cl, "paperFlat")}`;
  // dải gió kem từ trên và dưới chéo về dải giữa
  for (const k of [-1, 1]) for (const dx of [-0.42, 0.22]) {
    const A = [cx + R * (dx + 0.32), cy + k * R * 0.66], B = [cx + R * dx, cy + k * R * 0.17];
    cl = air(A, B, "wind", { w: 13, bend: k * 14, ghosts: 1 });
    s += cl;
  }
  s += "</g>";
  // thuyền buồm nhỏ xíu trên biển
  const bx = cx + R * 0.18, by = cy + R * 0.42;
  s += gD(pD(`M${r2(bx - 16)} ${r2(by)} L${r2(bx + 16)} ${r2(by)} L${r2(bx + 10)} ${r2(by + 7)} L${r2(bx - 10)} ${r2(by + 7)} Z`, "#7A5B42") + pD(`M${r2(bx - 1)} ${r2(by - 2)} L${r2(bx - 1)} ${r2(by - 30)} L${r2(bx + 14)} ${r2(by - 4)} Z`, "#F6F3EC"), "paperFlat");
  return docLight(W, H, s, { bg: K.nightDeep });
}
/** Ba lựa chọn Dừng lại nghĩ `riseThink`: cùng mảng đất nắng. */
function thinkGround(x, y, w, h) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  return s + band(x - 10, x + w + 10, y + h * 0.7, y + h + 10, K.fieldWarm, 3, 5);
}
const thinkLight = () => think((x, y, w, h) => thinkGround(x, y, w, h) + sunPlain(x + w * 0.78, y + h * 0.18, w * 0.08) + rise(x + w * 0.3, y + h * 0.68, y + h * 0.26, { w1: 18, bend: 20 }) + rise(x + w * 0.52, y + h * 0.68, y + h * 0.3, { w1: 18, bend: 24 }) + rise(x + w * 0.72, y + h * 0.68, y + h * 0.36, { w1: 16, bend: 18 }));
const thinkTrees = () => think((x, y, w, h) => {
  let s = thinkGround(x, y, w, h);
  for (const [kx, sd] of [[0.26, 3], [0.5, 5], [0.74, 7]]) {
    const tx = x + w * kx, ty = y + h * 0.72;
    s += stem([[tx, ty], [tx + w * 0.02, ty - h * 0.14], [tx + w * 0.05, ty - h * 0.24]], w * 0.025, w * 0.015, K.bark.face);
    s += canopyBlob(tx + w * 0.06, ty - h * 0.28, w * 0.09, h * 0.08, G.canopy, { seed: sd });
  }
  return s + air([x + w * 0.12, y + h * 0.24], [x + w * 0.86, y + h * 0.2], "wind", { w: 12, bend: -10 });
});
const thinkBirds = () => think((x, y, w, h) => thinkGround(x, y, w, h) + air([x + w * 0.14, y + h * 0.58], [x + w * 0.84, y + h * 0.54], "wind", { w: 12, bend: -8 }) + birdAway(x + w * 0.38, y + h * 0.3, w / 520) + birdAway(x + w * 0.64, y + h * 0.36, w / 600, { dir: -1 }));

// ---------------------------------------------------------------------------
// Chơi `airCards`: năm thẻ cùng nền trời xanh nhạt và cánh đồng
function airBg(x, y, w, h, { warm = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  return s + band(x - 20, x + w + 20, y + h * 0.74, y + h + 20, warm ? K.fieldWarm : K.field, 4, 6);
}
const aCard = (inner, o) => storyCard((x, y, w, h) => airBg(x, y, w, h, o) + inner(x, y, w, h));
const cardSink = () => aCard((x, y, w, h) => air([x + w * 0.3, y + h * 0.12], [x + w * 0.34, y + h * 0.62], "cool", { w: 18, bend: 10 }) + air([x + w * 0.62, y + h * 0.08], [x + w * 0.66, y + h * 0.6], "cool", { w: 18, bend: -10 }));
const cardWind = () => aCard((x, y, w, h) => {
  let s = "";
  for (const [kx, sd] of [[0.2, 2], [0.5, 3], [0.8, 4]]) s += tf(x + w * kx, y + h * 0.78, grassBlades(-30, 30, 0, h * 0.14, { n: 4, seed: sd }), { rot: -18 });
  return s + air([x + w * 0.9, y + h * 0.62], [x + w * 0.12, y + h * 0.6], "cool", { w: 18, bend: 6 }) + air([x + w * 0.94, y + h * 0.48], [x + w * 0.24, y + h * 0.46], "cool", { w: 16, bend: -6 });
}, {});
const cardWarm = () => aCard((x, y, w, h) => {
  let s = sun(x + w * 0.5, y + h * 0.2, w * 0.1);
  for (const tx of [0.2, 0.4, 0.6, 0.8]) s += beam([x + w * 0.5, y + h * 0.28], [x + w * tx, y + h * 0.76], 14, 0.65);
  return s;
}, { warm: true });
const cardRise = () => aCard((x, y, w, h) => rise(x + w * 0.3, y + h * 0.74, y + h * 0.2, { w1: 22, bend: 30 }) + rise(x + w * 0.56, y + h * 0.74, y + h * 0.14, { w1: 24, bend: 36 }) + rise(x + w * 0.78, y + h * 0.74, y + h * 0.28, { w1: 20, bend: 26 }), { warm: true });
const cardCool = () => aCard((x, y, w, h) => {
  let s = cloudW(x + w * 0.5, y + h * 0.16, w * 0.36, 5);
  // dải khí đi ngang trên cao, nửa đầu kem cam, nửa sau xanh nhạt (hai mảnh giấy nối nhau, không chuyển màu)
  for (const ky of [0.34, 0.48]) {
    s += air([x + w * 0.12, y + h * ky + 6], [x + w * 0.48, y + h * ky], "warm", { w: 16, bend: -4, ghosts: 1 });
    s += air([x + w * 0.5, y + h * ky], [x + w * 0.9, y + h * ky + 4], "cool", { w: 16, bend: 4, ghosts: 0 });
  }
  return s;
});
/** background_image `airRing` 5:6: đồng nâu vàng, trời xanh nhạt, Mặt Trời góc trên, vòng năm chỗ trống kem. */
function airRing() {
  const { W, H } = B56;
  let s = rect(-5, -5, W + 10, H + 10, "#D6E6EA");
  s += sun(W * 0.86, H * 0.08, 46);
  s += band(-20, W + 20, H * 0.7, H + 20, K.field, 4, 8);
  const cx = W / 2, cy = H * 0.5, R = W * 0.32, sr = W * 0.12;
  const ring = `M${r2(cx - R - 12)} ${r2(cy)} A${r2(R + 12)} ${r2(R + 12)} 0 1 0 ${r2(cx + R + 12)} ${r2(cy)} A${r2(R + 12)} ${r2(R + 12)} 0 1 0 ${r2(cx - R - 12)} ${r2(cy)} Z M${r2(cx - R + 12)} ${r2(cy)} A${r2(R - 12)} ${r2(R - 12)} 0 1 1 ${r2(cx + R - 12)} ${r2(cy)} A${r2(R - 12)} ${r2(R - 12)} 0 1 1 ${r2(cx - R + 12)} ${r2(cy)} Z`;
  s += gD(pD(ring, "#FFFFFF", ' fill-rule="evenodd" opacity="0.45"'), "paperCut");
  for (const [px, py] of ringPts(cx, cy, R, 5)) s += gD(cD(px, py, sr + 8, T.giay_lom), "paperFlat") + gD(cD(px, py, sr, T.giay), "paperE");
  return docLight(W, H, s, { bg: T.diep });
}

// ---------------------------------------------------------------------------
// Quiz
const q1 = () => full(Q43, (x, y, w, h) => hill(x, y, w, h));
const hCircle = (inner, o = {}) => opt((x, y, w, h) => hill(x, y, w, h, o) + inner(x, y, w, h));
const q1Air = () => hCircle((x, y, w, h) => air([x + w * 0.08, y + h * 0.3], [x + w * 0.9, y + h * 0.26], "wind", { w: 14, bend: -8 }) + air([x + w * 0.04, y + h * 0.44], [x + w * 0.8, y + h * 0.4], "wind", { w: 13, bend: -6 }), { wind: 1 });
const q1Clouds = () => hCircle((x, y, w, h) => cloudW(x + w * 0.28, y + h * 0.18, w * 0.26, 2) + cloudW(x + w * 0.62, y + h * 0.12, w * 0.3, 4) + cloudW(x + w * 0.8, y + h * 0.28, w * 0.22, 6));
const q1Rain = () => hCircle((x, y, w, h) => cloudG(x + w * 0.5, y + h * 0.14, w * 0.6, 3) + rain(x + w * 0.2, x + w * 0.8, y + h * 0.22, y + h * 0.66, { n: 22, len: 30, w: 5, slant: 0, seed: 4 }), { sky: "#C3CCD0" });
const q1Dust = () => hCircle((x, y, w, h) => {
  let s = "";
  const rand = rng(5);
  for (let i = 0; i < 9; i++) s += ell(x + w * (0.1 + rand() * 0.8), y + h * (0.48 + rand() * 0.16), w * (0.1 + rand() * 0.08), h * 0.035, "#C2A27A", ' opacity="0.55"');
  return gD(s, "paperFlat");
});
/** q3 (ẩn): đồng nâu đầy nắng, khí ấm bốc lên, ba chim lớn lượn vòng trên cao. */
const q3 = () => full(Q43, (x, y, w, h) => {
  let s = rect(-5, -5, w + 10, h + 10, "#D6E6EA") + sunPlain(w * 0.88, h * 0.12, 40);
  s += band(-20, w + 20, h * 0.74, h + 20, K.field, 4, 6);
  for (const kx of [0.22, 0.48, 0.72]) s += rise(w * kx, h * 0.72, h * 0.34, { w1: 20, bend: 26 });
  s += glider(w * 0.34, h * 0.16, 150, { deg: -8 }) + glider(w * 0.56, h * 0.24, 130, { deg: 10 }) + glider(w * 0.46, h * 0.1, 120, { deg: 4 });
  return s;
});
/** Bốn thẻ `eagleVerbs`: cùng khung vuông, cùng con đại bàng. */
const eCard = (inner) => storyCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA") + inner(x, y, w, h));
const q3Soar = () => eCard((x, y, w, h) => rise(x + w * 0.34, y + h * 0.95, y + h * 0.62, { w1: 18, bend: 18 }) + rise(x + w * 0.64, y + h * 0.95, y + h * 0.64, { w1: 18, bend: 20 }) + eagle(x + w * 0.5, y + h * 0.42, w / 680));
const q3Dive = () => eCard((x, y, w, h) => {
  let s = "";
  for (const k of [2, 1]) s += `<g opacity="${r2(0.14 + 0.1 * (2 - k))}">${eagle(x + w * 0.5 - k * w * 0.12, y + h * 0.46 - k * h * 0.12, w / 560, { pose: "dive" })}</g>`;
  return s + eagle(x + w * 0.5, y + h * 0.46, w / 560, { pose: "dive" });
});
const q3Perch = () => eCard((x, y, w, h) => {
  let s = stem([[x - 10, y + h * 0.74], [x + w * 0.5, y + h * 0.7], [x + w * 0.9, y + h * 0.62]], h * 0.05, h * 0.025, "#8A7258");
  s += stem([[x + w * 0.7, y + h * 0.66], [x + w * 0.8, y + h * 0.5], [x + w * 0.86, y + h * 0.42]], h * 0.02, h * 0.01, "#8A7258");
  return s + eagle(x + w * 0.46, y + h * 0.44, w / 560, { pose: "perch" });
});
const q3Swim = () => eCard((x, y, w, h) => {
  let s = band(x - 20, x + w + 20, y + h * 0.36, y + h + 20, K.lake, 4, 4);
  let rp = "";
  for (const [kx, ky, k] of [[0.3, 0.52, 1], [0.66, 0.6, 1.2], [0.4, 0.74, 1.1], [0.72, 0.86, 0.9], [0.22, 0.9, 0.8]]) rp += ell(x + w * kx, y + h * ky, w * 0.12 * k, h * 0.012, K.lake.light, ' opacity="0.85"');
  return s + gD(rp, "paperCut");
});
/** q4 (ẩn): bãi cỏ mở có vài khóm cây non. */
const meadowOpen = (x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA") + band(x - 20, x + w + 20, y + h * 0.56, y + h + 20, K.meadow, 4, 6);
const q4 = () => full(Q43, (x, y, w, h) => {
  let s = meadowOpen(x, y, w, h);
  for (const [kx, ky, k] of [[0.18, 0.7, 1], [0.42, 0.82, 0.8], [0.68, 0.66, 0.9], [0.86, 0.86, 1.1]]) s += youngTree(w * kx, h * ky, h * 0.2 * k, { seed: Math.round(kx * 10) });
  return s;
});
const q4Dandelion = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  for (const [kx, ky, k, r] of [[0.3, 0.36, 1.6, -20], [0.56, 0.26, 1.8, 10], [0.7, 0.52, 1.5, 24], [0.42, 0.62, 1.4, -8]]) s += gD(fluffSeed(x + w * kx, y + h * ky, k * 2.6, r), "paperFlat");
  return s;
});
/** Quả ké tròn đầy gai móc. */
function burr(x, y, r) {
  let sp = "";
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; sp += pD(poly([[x + Math.cos(a - 0.12) * r * 0.8, y + Math.sin(a - 0.12) * r * 0.8], [x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5], [x + Math.cos(a + 0.12) * r * 0.8, y + Math.sin(a + 0.12) * r * 0.8]]), "#7A6A3A"); }
  return gD(sp, "paperFlat") + gD(cD(x + 2, y + 3, r, "#6A5A2E") + cD(x, y, r * 0.92, "#9C8A4E"), "paperE");
}
const q4Burr = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  // lưng chó nâu cận cảnh: mảng lông với các túm lông
  s += gD(pD(`M${r2(x - 10)} ${r2(y + h * 0.42)} C${r2(x + w * 0.3)} ${r2(y + h * 0.3)} ${r2(x + w * 0.7)} ${r2(y + h * 0.3)} ${r2(x + w + 10)} ${r2(y + h * 0.4)} L${r2(x + w + 10)} ${r2(y + h + 10)} L${r2(x - 10)} ${r2(y + h + 10)} Z`, "#A57A46"), "paperE");
  s += gD(pD(`M${r2(x - 10)} ${r2(y + h * 0.45)} C${r2(x + w * 0.3)} ${r2(y + h * 0.34)} ${r2(x + w * 0.7)} ${r2(y + h * 0.34)} ${r2(x + w + 10)} ${r2(y + h * 0.43)} L${r2(x + w + 10)} ${r2(y + h + 10)} L${r2(x - 10)} ${r2(y + h + 10)} Z`, "#C99A62"), "paperCut");
  let fur = "";
  const rand = rng(3);
  for (let i = 0; i < 26; i++) { const fx = x + rand() * w, fy = y + h * (0.42 + rand() * 0.55); fur += pD(ribbon(qpts([fx, fy], [fx + 10, fy - 14], [fx + 24, fy - 18], 6), 9, 1), i % 2 ? "#B58A54" : "#DDB27E"); }
  s += gD(fur, "paperCut");
  for (const [kx, ky, k] of [[0.3, 0.52, 1], [0.58, 0.48, 1.1], [0.46, 0.68, 0.9], [0.72, 0.64, 1]]) s += burr(x + w * kx, y + h * ky, w * 0.045 * k);
  return s;
});
const q4Mango = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  s += stem([[x - 10, y + h * 0.16], [x + w * 0.5, y + h * 0.12], [x + w + 10, y + h * 0.18]], h * 0.03, h * 0.02, K.bark.face);
  for (const [kx, deg] of [[0.2, 120], [0.36, 60], [0.64, 130], [0.8, 50]]) s += roundLeaf(x + w * kx, y + h * 0.14, w * 0.24, w * 0.08, deg, K.mangoLeaf);
  for (const k of [2, 1]) s += `<g opacity="${r2(0.16 + 0.12 * (2 - k))}">${mango(x + w * 0.5, y + h * 0.6 - k * h * 0.13, w * 0.08, 90)}</g>`;
  return s + mango(x + w * 0.5, y + h * 0.62, w * 0.08, 90) + band(x - 10, x + w + 10, y + h * 0.86, y + h + 10, K.meadow, 3, 3);
});
const q4Pea = () => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  const cx = x + w * 0.5, cy = y + h * 0.5;
  // hai nửa vỏ đậu khô nâu nhạt tách đôi, xoắn cong
  const half = (k) => ribbon(qpts([cx - w * 0.3, cy + k * 8], [cx, cy + k * h * 0.16], [cx + w * 0.3, cy + k * h * 0.02 - k * 30], 14), w * 0.09, w * 0.02);
  s += pp(half(1), { face: "#C9AE7A", deep: "#A68C5A" }, "paperE") + pp(half(-1), { face: "#D9C08E", deep: "#A68C5A" }, "paperE");
  for (const [kx, ky, gx, gy] of [[0.2, 0.26, 0.28, 0.32], [0.8, 0.3, 0.72, 0.36], [0.16, 0.72, 0.24, 0.66], [0.84, 0.7, 0.76, 0.64]]) {
    s += gD(cD(x + w * gx, y + h * gy, w * 0.03, "#8EAA5A", ' opacity="0.35"'), "paperCut");
    s += gD(cD(x + w * kx + 2, y + h * ky + 3, w * 0.036, "#6E8A42") + cD(x + w * kx, y + h * ky, w * 0.033, "#AEC67C"), "paperE");
  }
  return s;
});
/** q5 (ẩn) và bốn lựa chọn `beachClues`. */
const q5 = () => full(Q43, (x, y, w, h) => beach(x, y, w, h));
const q5Afternoon = () => opt((x, y, w, h) => beach(x, y, w, h, { sunAt: [0.72, 0.24], bend: 0.9, sky: "#E2E0CC" }) + air([x + w * 0.9, y + h * 0.5], [x + w * 0.2, y + h * 0.56], "wind", { w: 14, bend: 6 }) + air([x + w * 0.96, y + h * 0.36], [x + w * 0.3, y + h * 0.4], "wind", { w: 12, bend: -6 }));
const q5Bend = () => opt((x, y, w, h) => beach(x, y, w, h, { palmTree: true, bend: 0.5 }));
const q5Invisible = () => opt((x, y, w, h) => beach(x, y, w, h, { bend: 0 }));
const q5Cloudy = () => opt((x, y, w, h) => beach(x, y, w, h, { sunAt: null, grey: true, bend: 0.35 }) + cloudG(x + w * 0.3, y + h * 0.18, w * 0.5, 2) + cloudG(x + w * 0.74, y + h * 0.26, w * 0.44, 6));


// q2, q6: ảnh thật không tìm được hợp giấy phép (đồng cày cạnh hồ; hàng cây nghiêng trong gió) nên vẽ (designer 2, 05/12).
/** q2: cánh đồng đất vừa cày nâu ngay cạnh hồ xanh, trời nắng; không khí, không mũi tên (không lộ đáp án). */
const q2 = () => full(Q43, (x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.sky);
  s += sunPlain(x + w * 0.8, y + h * 0.16, w * 0.06);
  s += cloudW(x + w * 0.3, y + h * 0.16, w * 0.22, 3);
  s += band(x - 20, x + w + 20, y + h * 0.4, y + h + 20, c3hill, 5, 10);
  // hồ bên phải
  const lp = `M${r2(x + w * 0.5)} ${r2(y + h + 20)} C${r2(x + w * 0.52)} ${r2(y + h * 0.7)} ${r2(x + w * 0.6)} ${r2(y + h * 0.5)} ${r2(x + w * 0.76)} ${r2(y + h * 0.47)} C${r2(x + w * 0.9)} ${r2(y + h * 0.45)} ${r2(x + w + 20)} ${r2(y + h * 0.46)} ${r2(x + w + 20)} ${r2(y + h * 0.48)} L${r2(x + w + 20)} ${r2(y + h + 20)} Z`;
  s += pp(lp, K.lake, "paperE", -3, -5);
  s += gD(rect(x + w * 0.66, y + h * 0.62, w * 0.18, 7, K.lake.light, ' opacity="0.8"') + rect(x + w * 0.74, y + h * 0.78, w * 0.16, 7, K.lake.light, ' opacity="0.8"'), "paperFlat");
  // đồng cày bên trái: nền đất và các luống sẫm chạy xiên
  const fp = `M${r2(x - 20)} ${r2(y + h + 20)} L${r2(x - 20)} ${r2(y + h * 0.5)} C${r2(x + w * 0.2)} ${r2(y + h * 0.49)} ${r2(x + w * 0.38)} ${r2(y + h * 0.5)} ${r2(x + w * 0.5)} ${r2(y + h * 0.52)} C${r2(x + w * 0.47)} ${r2(y + h * 0.7)} ${r2(x + w * 0.44)} ${r2(y + h * 0.86)} ${r2(x + w * 0.46)} ${r2(y + h + 20)} Z`;
  s += pp(fp, K.soil, "paperE", 2, -5);
  let fur = "";
  for (let i = 0; i < 9; i++) {
    const t0 = i / 9, xa = x - 20 + (w * 0.5 + 20) * t0, xb = x - 20 + (w * 0.66) * t0 - w * 0.06;
    fur += pD(`M${r2(xa)} ${r2(y + h * 0.52)} L${r2(xa + 10)} ${r2(y + h * 0.52)} L${r2(xb + 26)} ${r2(y + h + 20)} L${r2(xb)} ${r2(y + h + 20)} Z`, K.soil.deep);
  }
  s += `<clipPath id="q2f"><path d="${fp}"/></clipPath>` + gD(`<g clip-path="url(#q2f)">${fur}</g>`, "paperFlat");
  return s;
});
const c3hill = { face: "#9DB46A", deep: "#7E9650", light: "#B9CC8A" };
/** q6: một hàng cây tán nghiêng hẳn về một phía, trời mây; không dải gió (không lộ đáp án). */
const q6 = () => full(Q43, (x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#C8CDCC");
  s += cloudG(x + w * 0.26, y + h * 0.16, w * 0.4, 3) + cloudG(x + w * 0.72, y + h * 0.12, w * 0.46, 7);
  s += band(x - 20, x + w + 20, y + h * 0.7, y + h + 20, K.meadow, 4, 6);
  for (const [kx, sd, sc] of [[0.12, 3, 0.9], [0.31, 5, 1.05], [0.5, 7, 0.95], [0.69, 9, 1.1], [0.88, 11, 0.9]]) {
    const tx = x + w * kx, ty = y + h * 0.74;
    s += stem([[tx, ty], [tx + w * 0.025 * sc, ty - h * 0.16 * sc], [tx + w * 0.06 * sc, ty - h * 0.28 * sc]], w * 0.022 * sc, w * 0.013 * sc, K.bark.face);
    s += canopyBlob(tx + w * 0.085 * sc, ty - h * 0.34 * sc, w * 0.085 * sc, h * 0.075 * sc, G.canopy, { seed: sd });
  }
  for (const kx of [0.06, 0.24, 0.42, 0.6, 0.78, 0.94]) s += grassBlades(x + w * kx - 24, x + w * kx + 24, y + h * 0.9, h * 0.07, { n: 4, seed: Math.round(kx * 50), c: K.grass });
  return s;
});

const N = (k) => `${L6}.${k}`;
await run([
  [N("learn.read.read_p3"), () => p3()],
  [N("open_response.open"), () => p3(R52)], // SK-110 lượt 9: cùng cảnh đoạn ba, khung 5:2 riêng (same_as 3:2 lệch khung)
  [N("learn.read.read_p4"), p4],
  [N("learn.read.read_think_light"), thinkLight],
  [N("learn.read.read_think_trees"), thinkTrees],
  [N("learn.read.read_think_birds"), thinkBirds],
  [N("arrange.arrange_sink"), cardSink],
  [N("arrange.arrange_wind"), cardWind],
  [N("arrange.arrange_warm"), cardWarm],
  [N("arrange.arrange_rise"), cardRise],
  [N("arrange.arrange_cool"), cardCool],
  [N("arrange.background_image"), airRing],
  [N("q1"), q1],
  [N("q1.q1_air"), q1Air],
  [N("q1.q1_clouds"), q1Clouds],
  [N("q1.q1_rain"), q1Rain],
  [N("q1.q1_dust"), q1Dust],
  [N("q2"), q2],
  [N("q3"), q3],
  [N("q3.q3_soar"), q3Soar],
  [N("q3.q3_dive"), q3Dive],
  [N("q3.q3_perch"), q3Perch],
  [N("q3.q3_swim"), q3Swim],
  [N("q4"), q4],
  [N("q4.q4_dandelion"), q4Dandelion],
  [N("q4.q4_burr"), q4Burr],
  [N("q4.q4_mango"), q4Mango],
  [N("q4.q4_pea"), q4Pea],
  [N("q5"), q5],
  [N("q5.q5_afternoon"), q5Afternoon],
  [N("q5.q5_bend"), q5Bend],
  [N("q5.q5_invisible"), q5Invisible],
  [N("q5.q5_cloudy"), q5Cloudy],
  [N("q6"), q6],
], "sk110d2");
