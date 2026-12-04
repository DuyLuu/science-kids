// SK-106 (designer 1, 04/12, lượt 7): hình giấy cắt bài 3 "Vòng đời của ếch và côn trùng"
// (content/scientist/vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md, brief "[hình vẽ]"). Chơi cycle: chuồn chuồn
// (biến thái không hoàn toàn), năm thẻ cùng một góc ao + nền bảng 5:6 nhạt.
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai3.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, BG56, V, T, doc, roundWin, halves, g, P, rect, ell, circ, r2, rng, mix, tornBand, taperRibbon,
  birdOnNest, nest, nestWithEggs, eggShape, milkDrop, pondScene, waterVeil, reed, twig, dragonfly, nymph, nymphSkin,
  eggCluster, wrigglers, pupa, butterflySide, tadpole, grasshopper, frog, burrowSection, run,
} from "./kit14.mjs";

const L = "vong-doi-ech-va-con-trung";

/** Bông tuyết giấy nhỏ. */
function snow(x, y, r) {
  let s = "";
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; s += P(taperRibbon([[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], r * 0.34, r * 0.16, 3), T.giay); }
  return s + circ(x, y, r * 0.3, T.giay);
}
function groundBand(W, y0, y1, { col = "#D9C99A", deep = "#BFAE7C", seed = 4 } = {}) {
  return g(P(tornBand(-20, W + 20, y0 - 4, y1, 7, seed), deep), "paperFlat") + g(P(tornBand(-20, W + 20, y0 + 8, y1, 6, seed + 3), col), "paperFlat");
}

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, cùng nền kem, cùng trứng): chim ủ ấm · trứng dưới nước · trứng vùi đất lạnh · giọt sữa rơi xuống trứng.
function w2(kind) {
  const { W, H } = R45;
  const gy = H * 0.74;
  if (kind === "warm") return doc(W, H, groundBand(W, gy, H + 20) + birdOnNest(W / 2, gy + 110, 440, { warm: true }));
  if (kind === "water") {
    let s = groundBand(W, gy - 120, H + 20);
    // vũng nước: elip xanh lơ, trứng nằm dưới làn nước
    s += g(ell(W / 2, gy + 60, W * 0.42, 150, V.waterDeep), "paperFlat") + g(ell(W / 2, gy + 64, W * 0.39, 136, V.water), "paperCut");
    s += eggShape(W / 2, gy + 90, 80);
    s += g(ell(W / 2, gy + 64, W * 0.39, 136, V.water, ' opacity="0.45"'), "paperCut");
    s += g(P(taperRibbon([[W * 0.3, gy + 10], [W * 0.4, gy + 4], [W * 0.5, gy + 10]], 6, 2, 6), V.waterLight) + P(taperRibbon([[W * 0.56, gy + 140], [W * 0.66, gy + 134], [W * 0.74, gy + 140]], 6, 2, 6), V.waterLight), "paperCut");
    return doc(W, H, s);
  }
  if (kind === "bury") {
    let s = burrowSection(W, H, { gy: H * 0.4, cold: true, hx: W / 2, hy: H * 0.7, r: 0.01 });
    s += eggShape(W / 2, H * 0.72, 86);
    s += g(rect(-5, H * 0.4 + 20, W + 10, H, V.soilCold, ' opacity="0.35"'), "paperCut");
    const rand = rng(8);
    let fl = "";
    for (let i = 0; i < 12; i++) fl += snow(40 + rand() * (W - 80), H * 0.08 + rand() * H * 0.26, 11 + rand() * 8);
    s += g(fl, "paperFlat");
    return doc(W, H, s);
  }
  let s = groundBand(W, gy, H + 20) + nestWithEggs(W / 2, gy + 110, 440, [[0, 0.2]]);
  s += milkDrop(W / 2 + 10, H * 0.26, 64);
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn): cùng thân cỏ nước, cùng mặt ao.
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const W = R32.W, H = R32.H, waterY = cy + r * 0.2;
    let s = pondScene(W, H, { waterY, bottom: false, sides: false });
    const rx = cx + 20;
    s += g(reed(rx, H + 10, H + 10 - (cy - r * 0.85), { lean: -12, w: 18 }), "paperE");
    if (kind === "yes") s += pupa(rx - 2, cy - r * 0.5, 150, { rot: 0 }) + g(P(taperRibbon([[rx - 8, cy - r * 0.52], [rx + 2, cy - r * 0.48]], 10, 10, 2), V.reed), "paperCut");
    else if (kind === "no") s += nymph(rx + 4, waterY - 70, 0.9, { rot: -80 });
    else {
      s += tadpole(rx - 120, waterY + 120, 1.6, { dir: 1 });
      s += waterVeil(W, H, waterY, 0.22);
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi cycle: năm thẻ vuông cùng góc ao (mặt nước ở 40% chiều cao, một thân cỏ nước ở giữa trái).
function pondCard() {
  const { W, H } = SQ;
  const waterY = H * 0.4;
  let s = pondScene(W, H, { waterY, bottom: true });
  s += g(reed(W * 0.42, H - H * 0.06, H * 0.84, { lean: 14, w: 20 }), "paperE");
  return { s, W, H, waterY };
}
function arrange(kind) {
  const c = pondCard();
  let { s } = c;
  const { W, H, waterY } = c;
  if (kind === "eggs") s += eggCluster(W * 0.44, H * 0.66, 70, { n: 22, seed: 4 }) + waterVeil(W, H, waterY, 0.18);
  else if (kind === "nymph") s += nymph(W * 0.58, H * 0.9, 1.5) + wrigglers(W * 0.8, H * 0.6, 5, { s: 1.4 }) + waterVeil(W, H, waterY, 0.15);
  else if (kind === "moult") s += nymphSkin(W * 0.26, H * 0.91, 1.3, { dir: 1 }) + nymph(W * 0.66, H * 0.9, 1.9) + waterVeil(W, H, waterY, 0.15);
  else if (kind === "emerge") s += emergeOnReed(W * 0.42 + 6, waterY - 4, 0.98);
  else {
    const k = 1.5, ox = W * 0.66, oy = waterY + 8 - 94 * k;
    s += ripples(ox - 177 * k, waterY + 12) + dragonfly(ox, oy, k, { pose: "dip", rot: -28 });
  }
  return doc(W, H, s);
}
/** Chuồn chuồn đang chui ra khỏi vỏ thiếu trùng trên thân cỏ: vỏ bám thân (đầu hướng lên), thân chuồn chuồn mới nhô
 * ra từ lưng vỏ, cánh còn gấp nhỏ, trong nhạt. (x, y) điểm bám thấp nhất. */
function emergeOnReed(x, y, s) {
  let o = nymphSkin(x - 18 * s, y, s, { rot: -86, dir: 1 });
  // thân mới: dải xanh lam cong ra khỏi lưng vỏ, đầu tròn
  const bx = x - 6 * s, by = y - 120 * s;
  o += g(P(taperRibbon([[bx, by + 60 * s], [bx + 30 * s, by - 10 * s], [bx + 60 * s, by - 90 * s], [bx + 70 * s, by - 170 * s]], 26 * s, 12 * s, 14), V.dfly.face), "paperE");
  o += g(circ(bx + 6 * s, by + 54 * s, 22 * s, V.dfly.light) + circ(bx + 12 * s, by + 50 * s, 13 * s, mix(V.dfly.light, T.than_tre, 0.25)), "paperFlat");
  // cánh gấp: hai giọt dài trong nhạt dọc theo lưng
  o += g(P(`M${r2(bx + 20 * s)} ${r2(by + 30 * s)} Q${r2(bx + 90 * s)} ${r2(by - 10 * s)} ${r2(bx + 70 * s)} ${r2(by - 70 * s)} Q${r2(bx + 30 * s)} ${r2(by - 10 * s)} ${r2(bx + 20 * s)} ${r2(by + 30 * s)} Z`, V.dfly.wing, ' opacity="0.75"'), "paperFlat");
  o += g(P(`M${r2(bx + 14 * s)} ${r2(by + 34 * s)} Q${r2(bx + 64 * s)} ${r2(by + 20 * s)} ${r2(bx + 58 * s)} ${r2(by - 40 * s)} Q${r2(bx + 24 * s)} ${r2(by)} ${r2(bx + 14 * s)} ${r2(by + 34 * s)} Z`, V.dfly.wingDeep, ' opacity="0.7"'), "paperFlat");
  return o;
}
function ripples(x, y) {
  let s = "";
  for (const [rx, ry] of [[40, 9], [80, 16], [120, 22]]) s += P(`M${r2(x - rx)} ${r2(y)} A${rx} ${ry} 0 0 0 ${r2(x + rx)} ${r2(y)} A${rx} ${ry - 4} 0 0 1 ${r2(x - rx)} ${r2(y)} Z`, V.waterLight);
  return g(s, "paperCut");
}
/** Nền bảng cycle 5:6: góc ao nhạt, giữa khung trống. */
function background() {
  const { W, H } = BG56;
  return doc(W, H, pondScene(W, H, { waterY: H * 0.52, pale: true, bottom: true }));
}

// ---------------------------------------------------------------------------
// Câu 5: cành ngang có vỏ nhộng rỗng (hình câu 4:3, app ẩn); bốn lựa chọn 4:5 cùng cành.
function q5Question() {
  const { W, H } = Q43;
  let s = twig(W * 0.06, H * 0.34, W * 0.94, H * 0.3, { w: 30, leaves: 4, seed: 6 });
  s += pupa(W * 0.5, H * 0.33, 260, { empty: true });
  return doc(W, H, s);
}
function q5(kind) {
  const { W, H } = R45;
  const ty = H * 0.56;
  let s = twig(-20, ty + 10, W + 20, ty - 20, { w: 30, leaves: 3, seed: 6 });
  const y = ty - 14;
  if (kind === "four") s += butterflySide(W * 0.5, y, 1.7);
  else if (kind === "dragonfly") s += dragonfly(W * 0.58, y - 32, 1.3, { pose: "perch" });
  else if (kind === "frog") s += frog(W * 0.54, y + 4, 1.25, -1).svg;
  else s += grasshopper(W * 0.5, y - 2, 2.4, { dir: 1 });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): trái bướm cạnh vỏ nhộng rỗng trên cành; phải chuồn chuồn trên thân cỏ cạnh vỏ thiếu trùng, ao dưới.
function openResp() {
  const { W, H } = R52;
  const left = (x0, x1) => {
    const cx = (x0 + x1) / 2;
    return twig(x0 - 20, H * 0.3, x1 + 20, H * 0.26, { w: 22, leaves: 2, seed: 3 }) + pupa(cx - 90, H * 0.28, 170, { empty: true }) + butterflySide(cx + 90, H * 0.92, 1.0);
  };
  const right = (x0, x1) => {
    const cx = (x0 + x1) / 2, waterY = H * 0.74;
    let s = pondScene(W, H, { waterY, bottom: false, sides: false, sky: V.cream });
    s += g(reed(cx - 40, H + 10, H * 0.95, { lean: 10, w: 16 }), "paperE");
    s += nymphSkin(cx - 56, waterY - 40, 0.8, { rot: -84 });
    s += dragonfly(cx + 120, H * 0.36, 0.85, { pose: "perch", dir: -1 });
    return s;
  };
  return halves(W, H, left, right);
}

const jobs = [
  ...["warm", "water", "bury", "milk"].map((k) => [`${L}.w2.w2_${k}`, () => w2(k)]),
  ...["yes", "no", "tadpole"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["eggs", "nymph", "moult", "emerge", "lay"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, background],
  [`${L}.q5`, q5Question],
  ...["four", "dragonfly", "frog", "grasshopper"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openResp],
];

// Đoạn 2 (3:2, thay ảnh không tìm được): ếch con còn đuôi ngắn ngồi trên hòn đá mép ao.
function readP2() {
  const { W, H } = R32;
  const waterY = H * 0.58;
  let s = pondScene(W, H, { waterY, bottom: false, sides: false, sky: V.cream });
  for (const [x, h, l] of [[0.06, 300, -20], [0.12, 360, 14], [0.2, 260, 30], [0.86, 330, -24], [0.93, 280, 10]]) s += reed(W * x, H + 10, h, { lean: l });
  // hòn đá: ba lớp giấy xám ấm
  const sx = W * 0.5, sy = H * 0.84;
  s += g(P(`M${r2(sx - 260)} ${r2(sy + 40)} Q${r2(sx - 230)} ${r2(sy - 110)} ${r2(sx)} ${r2(sy - 120)} Q${r2(sx + 230)} ${r2(sy - 110)} ${r2(sx + 270)} ${r2(sy + 40)} Z`, "#8F8778"), "paperE");
  s += g(P(`M${r2(sx - 200)} ${r2(sy - 60)} Q${r2(sx - 60)} ${r2(sy - 140)} ${r2(sx + 160)} ${r2(sy - 84)} Q${r2(sx + 40)} ${r2(sy - 110)} ${r2(sx - 200)} ${r2(sy - 60)} Z`, "#ADA594"), "paperCut");
  s += waterVeil(W, H, sy + 10, 0.35);
  // đuôi ngắn (vẽ trước để thân phủ lên), rồi ếch con
  const fx = sx - 70, fy = sy - 100, fs = 0.78;
  s += g(P(taperRibbon([[fx + 110 * fs, fy - 34 * fs], [fx + 170 * fs, fy - 40 * fs], [fx + 230 * fs, fy - 24 * fs]], 38 * fs, 4, 10), "#5E8A3C"), "paperFlat");
  s += frog(fx, fy, fs, -1).svg;
  return doc(W, H, s);
}
jobs.push([`${L}.learn.read.read_p2`, readP2]);
void nest;
await run(jobs);
