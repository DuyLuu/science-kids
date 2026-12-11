// SK-110 (designer 2, 05/12): hình giấy cắt bài 7 "Năng lượng từ dòng nước"
// (content/scientist/trai-dat-dang-nong-len/07-nang-luong-tu-dong-nuoc.md, brief "[hình vẽ]"; mảnh chung ở kit58.mjs).
// Thí nghiệm "Water from higher up": cốc nhựa "treo" (không tay), thước dựng đứng không vạch, không số; gạo trên khay.
// Chuyển động của nước, sỏi, đá = bản mờ phía sau; không mũi tên, không chữ.
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai7.mjs [--repo] [lọc]
import {
  R32, R85, SQ, P45, Q43, T, K, gD, pD, cD, rect, ell, r2, rng, poly, mix, tornBand, card, tf, G, qpts, ribbon, roundLeaf,
  canopyBlob, rain, storyCard, think, opt, full, band, pp, lit, veil, sun, sunPlain, beam, cloudW, cloudG, air, wave,
  seaRock, fullMoon, snowMountains, cupHang, plainRuler, smooth, run,
} from "./kit58.mjs";

const L7 = "nang-luong-tu-dong-nuoc";

// ---------------------------------------------------------------------------
// Mảnh riêng
/** Bọt trắng: vài elip dẹt dọc theo các điểm. */
function foamAlong(pts, r, seed = 3) {
  const rand = rng(seed);
  return gD(pts.map(([x, y]) => ell(x + (rand() - 0.5) * r, y + (rand() - 0.5) * r * 0.5, r * (0.7 + rand() * 0.6), r * 0.32, K.foam, ' opacity="0.95"')).join(""), "paperFlat");
}
/** Dòng nước (dải giấy xanh thuôn) qua các điểm; foam = có bọt trắng. */
function stream(pts0, w0, w1, { foam = false, c = K.water, seed = 4 } = {}) {
  const pts = smooth(pts0);
  let s = gD(pD(ribbon(pts, w0 + 8, w1 + 8), c.deep), "paperE") + gD(pD(ribbon(pts, w0, w1), c.face), "paperCut");
  if (foam) s += foamAlong(pts0.flatMap((p, i) => i ? [[(p[0] + pts0[i - 1][0]) / 2, (p[1] + pts0[i - 1][1]) / 2], p] : [p]), Math.max(w0, w1) * 0.35, seed);
  return s;
}
/** Hơi nước bốc lên: dải kem mờ cong lên. */
const vapour = (x, yBot, yTop, w = 14) => air([x, yBot], [x + 14, yTop], "wind", { w, bend: 22, ghosts: 1, op: 0.7 });
/** Hòn sỏi tròn (hai lớp). */
const pebble = (x, y, r, c = K.rock) => gD(ell(x + 2, y + 3, r * 1.15, r * 0.85, c.deep), "paperFlat") + gD(ell(x, y, r * 1.08, r * 0.78, c.face) + ell(x - r * 0.3, y - r * 0.3, r * 0.36, r * 0.18, c.light, ' opacity="0.8"'), "paperCut");
/** Cá lớn nhìn ngang, bóng sẫm trong nước. */
function fishShadow(x, y, L, c = "#2E5A7A") {
  const d = `M${r2(x - L / 2)} ${r2(y)} C${r2(x - L * 0.2)} ${r2(y - L * 0.22)} ${r2(x + L * 0.25)} ${r2(y - L * 0.2)} ${r2(x + L * 0.4)} ${r2(y)} C${r2(x + L * 0.25)} ${r2(y + L * 0.18)} ${r2(x - L * 0.2)} ${r2(y + L * 0.2)} ${r2(x - L / 2)} ${r2(y)} Z M${r2(x - L * 0.46)} ${r2(y)} L${r2(x - L * 0.68)} ${r2(y - L * 0.16)} L${r2(x - L * 0.64)} ${r2(y)} L${r2(x - L * 0.68)} ${r2(y + L * 0.16)} Z`;
  return gD(pD(d, c, ' opacity="0.75"'), "paperFlat");
}

// ---------------------------------------------------------------------------
// Đọc
/** read_p2 `liftAndFall`: biển dưới nắng (phải) bốc hơi, mây xám trôi về núi (trái), mưa tuyết trên đỉnh, suối chảy xuống thành sông ra biển. */
function p2() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#DCE8EA");
  s += sun(W * 0.88, H * 0.14, 46);
  s += snowMountains({ base: H * 0.8, peaks: [[W * 0.2, H * 0.22, W * 0.22], [W * 0.38, H * 0.4, W * 0.16]] });
  s += band(-20, W + 20, H * 0.78, H + 20, K.meadow, 4, 5);
  s += band(W * 0.6, W + 20, H * 0.76, H + 20, K.sea, 6, 4);
  for (const kx of [0.68, 0.78, 0.88]) s += vapour(W * kx, H * 0.72, H * 0.42, 12);
  s += cloudG(W * 0.36, H * 0.16, W * 0.22, 4);
  s += `<g opacity="0.35">${cloudG(W * 0.56, H * 0.2, W * 0.18, 4)}</g>`;
  s += rain(W * 0.14, W * 0.42, H * 0.22, H * 0.38, { n: 12, len: 24, w: 4, seed: 3 });
  let sn = "";
  const rand = rng(6);
  for (let i = 0; i < 10; i++) sn += cD(W * (0.12 + rand() * 0.18), H * (0.18 + rand() * 0.14), 5, "#FFFFFF");
  s += gD(sn, "paperCut");
  const river = [[W * 0.2, H * 0.32], [W * 0.24, H * 0.5], [W * 0.3, H * 0.66], [W * 0.42, H * 0.8], [W * 0.54, H * 0.86], [W * 0.66, H * 0.86]];
  s += stream(river, 8, 34, { foam: false });
  // bản mờ chỉ chiều chảy: vệt sáng ngắn trên mặt sông
  s += gD([0.3, 0.55, 0.8].map((t) => { const p = river[Math.round(t * (river.length - 1))]; return ell(p[0] + 8, p[1] - 2, 18, 4, K.water.light, ' opacity="0.9"'); }).join(""), "paperCut");
  return card(W, H, s);
}
/** Ba lựa chọn Dừng lại nghĩ `waveThink`: cùng bãi biển, cùng con sóng. */
function waveBeach(x, y, w, h, { night = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, night ? K.night : "#D6E6EA");
  s += band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, night ? K.seaDeep : K.sea, 4, 4);
  s += wave(x + w * 0.46, y + h * 0.78, h * 0.3, night ? { col: "#3E6E8E", deep: "#2E5A7A", light: "#6E9AB8" } : {});
  s += band(x - 20, x + w + 20, y + h * 0.8, y + h + 20, night ? { face: "#8A7E62", deep: "#6E6450", light: "#A09478" } : K.sand, 5, 5);
  return s;
}
const thinkWind = () => think((x, y, w, h) => waveBeach(x, y, w, h) + air([x + w * 0.1, y + h * 0.26], [x + w * 0.84, y + h * 0.32], "wind", { w: 10, bend: 8 }) + air([x + w * 0.16, y + h * 0.4], [x + w * 0.9, y + h * 0.44], "wind", { w: 9, bend: -6 }));
const thinkMoon = () => think((x, y, w, h) => waveBeach(x, y, w, h, { night: true }) + fullMoon(x + w * 0.72, y + h * 0.22, w * 0.08));
const thinkFish = () => think((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D6E6EA");
  s += band(x - 20, x + w + 20, y + h * 0.46, y + h + 20, K.sea, 4, 4);
  s += fishShadow(x + w * 0.3, y + h * 0.6, w * 0.2) + fishShadow(x + w * 0.66, y + h * 0.66, w * 0.24);
  s += wave(x + w * 0.46, y + h * 0.78, h * 0.3);
  return s + band(x - 20, x + w + 20, y + h * 0.8, y + h + 20, K.sand, 5, 5);
});

// ---------------------------------------------------------------------------
// Chơi `streamCards`: mặt cắt nghiêng một lòng suối, cùng khung, cùng góc nhìn
function streamBed(x, y, w, h, { flow = "mid" } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#E4EBE2");
  // bờ đất hai bên và đáy suối nghiêng
  const top = y + h * 0.42, bed = y + h * 0.78;
  s += gD(pD(poly([[x - 10, top - 10], [x + w + 10, top + 20], [x + w + 10, y + h + 10], [x - 10, y + h + 10]]), K.soil.deep), "paperE");
  const water = flow === "still" ? "#7FB2C6" : flow === "fast" ? "#5E95AE" : "#6FA6BE";
  s += gD(pD(poly([[x - 10, top], [x + w + 10, top + 30], [x + w + 10, bed + 26], [x - 10, bed - 6]]), water), "paperCut");
  s += gD(pD(poly([[x - 10, bed - 6], [x + w + 10, bed + 26], [x + w + 10, y + h + 10], [x - 10, y + h + 10]]), "#B59A70"), "paperFlat");
  s += gD(rect(x - 10, top - 2, w + 20, 8, K.water.light, ` opacity="0.8" transform="rotate(${r2((Math.atan2(30, w) * 180) / Math.PI)} ${r2(x)} ${r2(top)})"`), "paperCut");
  return s;
}
const bedY = (x, y, w, h, kx) => y + h * 0.78 - 6 + (32 * kx);
const sCard = (inner, o) => storyCard((x, y, w, h) => streamBed(x, y, w, h, o) + inner(x, y, w, h));
const cardPebbles = () => sCard((x, y, w, h) => {
  let s = foamAlong([[x + w * 0.2, y + h * 0.5], [x + w * 0.5, y + h * 0.52], [x + w * 0.8, y + h * 0.55]], 26, 4);
  for (const [kx, r] of [[0.3, 36], [0.64, 42]]) {
    for (const g of [2, 1]) s += `<g opacity="${r2(0.18 + 0.12 * (2 - g))}">${pebble(x + w * (kx - g * 0.07), bedY(x, y, w, h, kx - g * 0.07) - r * 0.7, r)}</g>`;
    s += pebble(x + w * kx, bedY(x, y, w, h, kx) - r * 0.7, r);
  }
  return s;
});
const cardStill = () => sCard((x, y, w, h) => {
  let s = "";
  const rand = rng(5);
  for (let i = 0; i < 26; i++) { const kx = rand(); s += gD(cD(x + w * kx, bedY(x, y, w, h, kx) - 6 - rand() * 8, 6, "#E8D2A0"), "paperCut"); }
  s += pebble(x + w * 0.36, bedY(x, y, w, h, 0.36) - 24, 36) + pebble(x + w * 0.7, bedY(x, y, w, h, 0.7) - 22, 32);
  s += roundLeaf(x + w * 0.5, y + h * 0.455, w * 0.16, w * 0.06, 10, { face: "#C49A3A", deep: "#9C7A2A", light: "#DDB866" });
  return s;
}, { flow: "still" });
const cardRocks = () => sCard((x, y, w, h) => {
  let s = foamAlong([[x + w * 0.12, y + h * 0.48], [x + w * 0.3, y + h * 0.5], [x + w * 0.5, y + h * 0.52], [x + w * 0.7, y + h * 0.55], [x + w * 0.88, y + h * 0.58], [x + w * 0.4, y + h * 0.62], [x + w * 0.7, y + h * 0.66]], 34, 6);
  for (const g of [2, 1]) s += `<g opacity="${r2(0.16 + 0.12 * (2 - g))}">${tf(x + w * (0.54 - g * 0.1), bedY(x, y, w, h, 0.54 - g * 0.1) - 46, pebble(0, 0, 54, K.rockDark), { rot: -g * 20 })}</g>`;
  return s + tf(x + w * 0.56, bedY(x, y, w, h, 0.56) - 46, pebble(0, 0, 54, K.rockDark), { rot: 15 });
}, { flow: "fast" });
const cardSand = () => sCard((x, y, w, h) => {
  let s = gD(ell(x + w * 0.4, y + h * 0.52, w * 0.12, 4, K.water.light, ' opacity="0.9"') + ell(x + w * 0.72, y + h * 0.56, w * 0.1, 4, K.water.light, ' opacity="0.9"'), "paperCut");
  const rand = rng(9);
  let g = "";
  for (let i = 0; i < 30; i++) { const kx = rand(); g += cD(x + w * kx, bedY(x, y, w, h, kx) - 12 - rand() * 40, 6, "#E8D2A0", ` opacity="${r2(0.7 + rand() * 0.3)}"`); }
  s += gD(g, "paperCut");
  return s + pebble(x + w * 0.3, bedY(x, y, w, h, 0.3) - 22, 34) + pebble(x + w * 0.76, bedY(x, y, w, h, 0.76) - 20, 30);
});

// ---------------------------------------------------------------------------
// Thí nghiệm `riceTray`
/** Khay nhìn từ trên xuống trong khung tròn; spread: far | near | half. */
function trayTopView(x, y, w, h, spread) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.tile.face);
  const tx = x + w * 0.14, ty = y + h * 0.2, tw = w * 0.72, th = h * 0.6;
  s += gD(rect(tx + 6, ty + 8, tw, th, "#6E777B", ' rx="18"'), "paperE") + gD(rect(tx, ty, tw, th, "#AAB3B6", ' rx="18"') + rect(tx + 14, ty + 14, tw - 28, th - 28, "#C2C9CC", ' rx="12"'), "paperCut");
  const rice = (cx, cy, R, n, seed, heap) => {
    const rand = rng(seed);
    let r = "";
    if (heap) r += gD(ell(cx + 2, cy + 3, heap, heap * 0.9, K.riceDeep) + ell(cx, cy, heap * 0.94, heap * 0.84, K.rice), "paperFlat");
    for (let i = 0; i < n; i++) { const a = rand() * Math.PI * 2, d = R * Math.sqrt(rand()); r += ell(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 5, 2.4, K.rice, ` transform="rotate(${Math.round(rand() * 180)} ${r2(cx + Math.cos(a) * d)} ${r2(cy + Math.sin(a) * d * 0.8)})"`); }
    return r + "";
  };
  if (spread === "half") {
    s += gD(rect(x + w * 0.495, ty + 14, 6, th - 28, "#AAB3B6"), "paperCut");
    for (const kx of [0.32, 0.68]) {
      s += gD(ell(x + w * kx, y + h * 0.5, w * 0.06, h * 0.05, "#9FC3D2", ' opacity="0.8"'), "paperCut");
      s += gD(rice(x + w * kx, y + h * 0.5, w * 0.12, 40, kx * 10, w * 0.035), "paperCut");
    }
  } else {
    const far = spread === "far";
    s += gD(ell(x + w * 0.5, y + h * 0.5, w * (far ? 0.12 : 0.08), h * (far ? 0.1 : 0.07), "#9FC3D2", ' opacity="0.8"'), "paperCut");
    s += gD(rice(x + w * 0.5, y + h * 0.5, far ? w * 0.32 : w * 0.09, far ? 120 : 26, 3, far ? 0 : w * 0.08), "paperCut");
  }
  return s;
}
const predMore = () => think((x, y, w, h) => trayTopView(x, y, w, h, "far"));
const predLess = () => think((x, y, w, h) => trayTopView(x, y, w, h, "near"));
const predSame = () => think((x, y, w, h) => trayTopView(x, y, w, h, "half"));

/** Bước thí nghiệm 8:5: khay nhìn chếch trên nền gạch sân; heap = đống gạo (scatter 0…1); cup: null | { y (đáy cốc), tilt, pour }. */
function stepScene({ heap = 1, scatter = 0, cup = null, ruler = null, cupSide = false, haze = false } = {}) {
  const { W, H } = R85;
  let s = rect(-5, -5, W + 10, H + 10, K.tile.face);
  let tiles = "";
  for (let i = 0; i < 6; i++) tiles += rect(-5, H * 0.52 + i * 60, W + 10, 3, K.tile.deep, ' opacity="0.5"');
  for (let i = 0; i < 9; i++) tiles += rect(i * 130 - 20, H * 0.52, 3, H, K.tile.deep, ' opacity="0.35"');
  s += gD(rect(-5, -5, W + 10, H * 0.52, "#E4D8C2"), "paperCut") + gD(tiles, "paperCut");
  // khay
  const tx = W * 0.22, tw = W * 0.56, ty = H * 0.7, th = H * 0.18;
  s += gD(pD(poly([[tx, ty], [tx + tw, ty], [tx + tw + 30, ty + th], [tx - 30, ty + th]]), "#6E777B", ' transform="translate(5 7)"') + pD(poly([[tx, ty], [tx + tw, ty], [tx + tw + 30, ty + th], [tx - 30, ty + th]]), "#AAB3B6"), "paperE");
  s += gD(pD(poly([[tx + 16, ty + 8], [tx + tw - 16, ty + 8], [tx + tw + 12, ty + th - 8], [tx - 12, ty + th - 8]]), "#C2C9CC"), "paperCut");
  const hx = W * 0.5, hy = ty + th * 0.6;
  if (heap > 0) {
    const hw = 80 * heap, hh = 62 * heap;
    s += gD(pD(`M${r2(hx - hw)} ${r2(hy)} Q${r2(hx)} ${r2(hy - hh * 2)} ${r2(hx + hw)} ${r2(hy)} Z`, K.riceDeep, ' transform="translate(3 4)"') + pD(`M${r2(hx - hw)} ${r2(hy)} Q${r2(hx)} ${r2(hy - hh * 2)} ${r2(hx + hw)} ${r2(hy)} Z`, K.rice), "paperE");
  }
  if (scatter > 0) {
    const rand = rng(4);
    let r = "";
    for (let i = 0; i < 26; i++) { const sx = hx + (rand() - 0.5) * 2 * (90 + 160 * scatter), sy = hy - 6 + (rand() - 0.5) * 22; r += ell(sx, sy, 6, 3, K.rice); }
    s += gD(r, "paperCut") + gD(ell(hx, hy + 2, 70 + 40 * scatter, 9, "#9FC3D2", ' opacity="0.7"'), "paperCut");
  }
  if (ruler) s += plainRuler(W * 0.84, ruler, ty + th * 0.5, 30);
  if (cup) {
    const cx = hx + (cup.pour ? -40 : 0);
    if (cup.pour) {
      // dòng nước rơi từ miệng cốc xuống đống gạo
      s += gD(pD(ribbon([[cx + 44, cup.y - 70], [hx + 6, (cup.y + hy) / 2], [hx, hy - 50]], 18, 12), K.water.face, ' opacity="0.9"'), "paperFlat");
    }
    s += cupHang(cx, cup.y, 150, { tilt: cup.tilt || 0, level: cup.pour ? 0.5 : 0.82 });
  }
  if (cupSide) s += cupHang(W * 0.12, ty + th * 0.6, 150, { level: 0.82 });
  if (haze) s += gD(ell(hx, hy - 20, 200, 60, K.tile.face, ' opacity="0.55"'), "paperCut");
  return card(W, H, s);
}
const s1 = () => stepScene({ heap: 1 });
const s2 = () => stepScene({ heap: 1, cup: { y: 370 } });
const s3 = () => stepScene({ heap: 0.9, scatter: 0.25, cup: { y: 360, tilt: 60, pour: true } });
const s4 = () => stepScene({ heap: 1, cupSide: true });
const s5 = () => stepScene({ heap: 0.9, cup: { y: 150, tilt: 60, pour: true }, haze: true });

// ---------------------------------------------------------------------------
// Quiz
/** Bốn thẻ `riverSteps` (order_item): cùng nền kem, cùng khung vuông. */
const oCard = (inner) => storyCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA") + inner(x, y, w, h));
const q2Sun = () => oCard((x, y, w, h) => {
  let s = sun(x + w * 0.5, y + h * 0.24, w * 0.12) + band(x - 20, x + w + 20, y + h * 0.6, y + h + 20, K.sea, 4, 4);
  let gl = "";
  for (const [kx, ky] of [[0.3, 0.7], [0.56, 0.76], [0.74, 0.68], [0.42, 0.86], [0.66, 0.9]]) gl += ell(x + w * kx, y + h * ky, w * 0.06, 4, "#F6E3A0", ' opacity="0.9"');
  return s + gD(gl, "paperCut");
});
const q2Vapour = () => oCard((x, y, w, h) => band(x - 20, x + w + 20, y + h * 0.72, y + h + 20, K.sea, 4, 4) + vapour(x + w * 0.3, y + h * 0.7, y + h * 0.36, 12) + vapour(x + w * 0.5, y + h * 0.7, y + h * 0.34, 12) + vapour(x + w * 0.7, y + h * 0.7, y + h * 0.38, 12) + cloudW(x + w * 0.52, y + h * 0.2, w * 0.36, 3));
const q2Rain = () => oCard((x, y, w, h) => snowMountains({ base: y + h + 10, peaks: [[x + w * 0.5, y + h * 0.4, w * 0.5]] }) + cloudG(x + w * 0.5, y + h * 0.16, w * 0.5, 4) + rain(x + w * 0.24, x + w * 0.76, y + h * 0.26, y + h * 0.56, { n: 16, len: 28, w: 5, seed: 6 }));
const q2River = () => oCard((x, y, w, h) => {
  let s = gD(pD(poly([[x - 10, y + h * 0.2], [x + w * 0.5, y + h * 0.1], [x + w + 10, y + h * 0.3], [x + w + 10, y + h + 10], [x - 10, y + h + 10]]), K.rockDark.face), "paperE");
  for (const [kx, ky, r] of [[0.2, 0.5, 40], [0.78, 0.6, 46], [0.3, 0.86, 50], [0.8, 0.9, 40]]) s += pebble(x + w * kx, y + h * ky, r, K.rock);
  return s + stream([[x + w * 0.46, y + h * 0.1], [x + w * 0.5, y + h * 0.4], [x + w * 0.44, y + h * 0.7], [x + w * 0.54, y + h + 20]], 22, 60, { foam: true, seed: 7 });
});
/** q3 (ẩn): bãi biển vắng, sóng dài đều chạy vào bờ, trời lặng gió. */
function evenWaves(x, y, w, h, n, top, bot) {
  let s = "";
  for (let i = 0; i < n; i++) { const yy = top + ((bot - top) * i) / (n - 1); s += gD(pD(ribbon(qpts([x - 20, yy], [x + w / 2, yy - 10], [x + w + 20, yy], 10), 10, 10), K.sea.light, ' opacity="0.85"'), "paperCut"); }
  return s;
}
const q3 = () => full(Q43, (x, y, w, h) => {
  let s = rect(-5, -5, w + 10, h + 10, "#DCE8EA");
  s += band(-20, w + 20, h * 0.4, h + 20, K.sea, 4, 3) + evenWaves(0, 0, w, h, 5, h * 0.46, h * 0.66);
  return s + band(-20, w + 20, h * 0.72, h + 20, K.sand, 5, 5) + foamAlong([[w * 0.1, h * 0.71], [w * 0.3, h * 0.72], [w * 0.5, h * 0.71], [w * 0.7, h * 0.72], [w * 0.9, h * 0.71]], 30, 3);
});
/** Bốn thẻ `seaWords`: cùng khung vuông, cùng nền kem. */
const wCard = (inner) => storyCard((x, y, w, h) => inner(x, y, w, h));
const q3Swell = () => wCard((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, K.seaDeep.face) + evenWaves(x, y, w, h, 6, y + h * 0.12, y + h * 0.88));
const q3Tide = () => wCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += gD(pD(poly([[x - 10, y + h * 0.2], [x + w * 0.55, y + h * 0.3], [x + w * 0.62, y + h + 10], [x - 10, y + h + 10]]), K.rock.face), "paperE");
  // vạch nước cao: dải đá ẩm sẫm
  s += gD(pD(poly([[x - 10, y + h * 0.5], [x + w * 0.58, y + h * 0.56], [x + w * 0.62, y + h + 10], [x - 10, y + h + 10]]), K.rockDark.face), "paperCut");
  return s + band(x - 20, x + w + 20, y + h * 0.78, y + h + 20, K.sea, 4, 3);
});
// SK-167: `stream` = dòng suối nhỏ giữa hai bờ cỏ; `ripple` = gợn tròn lan trên mặt nước phẳng
const q3Current = () => wCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#9CB86A");
  s += gD(rect(x - 5, y - 5, w + 10, h * 0.12, "#7E9A4E"), "paperFlat");
  const pts = qpts([x + w * 0.3, y - 20], [x + w * 0.62, y + h * 0.5], [x + w * 0.4, y + h + 20], 18);
  s += gD(pD(ribbon(pts.map(([a, b]) => [a + 10, b + 6]), h * 0.095, h * 0.095), "#7C9455"), "paperFlat");
  s += gD(pD(ribbon(pts, h * 0.07, h * 0.07), K.sea.face), "paperCut");
  s += gD(pD(ribbon(pts.map(([a, b]) => [a - 14, b]), h * 0.016, h * 0.016), "#FFFFFF", ' opacity="0.55"'), "paperCut");
  for (const [u, v] of [[0.1, 0.35], [0.82, 0.25], [0.15, 0.78], [0.85, 0.8]]) s += gD(ell(x + w * u, y + h * v, w * 0.05, h * 0.025, "#7E9A4E"), "paperFlat");
  return s;
});
const q3Puddle = () => wCard((x, y, w, h) => {
  const cx = x + w * 0.5, cy = y + h * 0.5;
  let s = rect(x - 5, y - 5, w + 10, h + 10, K.sea.face);
  s += gD(ell(cx, cy, w * 0.42, h * 0.3, K.sea.light), "paperFlat") + gD(ell(cx, cy, w * 0.34, h * 0.24, K.sea.face), "paperCut");
  s += gD(ell(cx, cy, w * 0.26, h * 0.18, K.sea.light), "paperCut") + gD(ell(cx, cy, w * 0.18, h * 0.12, K.sea.face), "paperCut");
  return s + gD(ell(cx, cy, w * 0.09, h * 0.06, K.sea.light), "paperCut");
});
/** q4 (ẩn): vùng ven biển nhìn ngang: núi, sông, biển, trời có Mặt Trời và Mặt Trăng mờ. */
const q4 = () => full(Q43, (x, y, w, h) => {
  let s = rect(-5, -5, w + 10, h + 10, "#DCE8EA");
  s += sunPlain(w * 0.18, h * 0.14, 40) + `<g opacity="0.55">${fullMoon(w * 0.82, h * 0.12, 30)}</g>`;
  s += snowMountains({ base: h * 0.66, peaks: [[w * 0.2, h * 0.26, w * 0.2], [w * 0.4, h * 0.36, w * 0.16]] });
  s += band(-20, w + 20, h * 0.64, h + 20, K.meadow, 4, 5) + band(w * 0.62, w + 20, h * 0.62, h + 20, K.sea, 6, 4);
  return s + stream([[w * 0.26, h * 0.62], [w * 0.36, h * 0.74], [w * 0.5, h * 0.8], [w * 0.64, h * 0.8]], 10, 28);
});
const sCircle = (inner, sky = "#DCE8EA") => opt((x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, sky) + inner(x, y, w, h));
const q4River = () => sCircle((x, y, w, h) => {
  let s = pp(`M${r2(x - 10)} ${r2(y + h * 0.4)} C${r2(x + w * 0.2)} ${r2(y + h * 0.3)} ${r2(x + w * 0.36)} ${r2(y + h * 0.44)} ${r2(x + w * 0.42)} ${r2(y + h + 10)} L${r2(x - 10)} ${r2(y + h + 10)} Z`, K.meadow);
  s += pp(`M${r2(x + w + 10)} ${r2(y + h * 0.36)} C${r2(x + w * 0.8)} ${r2(y + h * 0.3)} ${r2(x + w * 0.64)} ${r2(y + h * 0.44)} ${r2(x + w * 0.6)} ${r2(y + h + 10)} L${r2(x + w + 10)} ${r2(y + h + 10)} Z`, K.meadow);
  return s + stream([[x + w * 0.5, y + h * 0.4], [x + w * 0.52, y + h * 0.6], [x + w * 0.5, y + h + 20]], 20, 90, { foam: false }) + gD(ell(x + w * 0.5, y + h * 0.7, 30, 5, K.water.light) + ell(x + w * 0.52, y + h * 0.86, 40, 6, K.water.light), "paperCut");
});
const q4Waves = () => sCircle((x, y, w, h) => band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, K.sea, 4, 4) + wave(x + w * 0.34, y + h * 0.74, h * 0.22) + wave(x + w * 0.74, y + h * 0.82, h * 0.18) + air([x + w * 0.1, y + h * 0.26], [x + w * 0.8, y + h * 0.3], "wind", { w: 9, bend: 6 }), "#D6E6EA");
const q4Cloud = () => sCircle((x, y, w, h) => cloudG(x + w * 0.5, y + h * 0.3, w * 0.8, 5) + rain(x + w * 0.16, x + w * 0.84, y + h * 0.44, y + h * 0.9, { n: 26, len: 30, w: 5, seed: 5 }), "#BFC8CC");
const q4Tide = () => sCircle((x, y, w, h) => fullMoon(x + w * 0.7, y + h * 0.2, w * 0.08) + seaRock(x + w * 0.42, y + h * 0.7, w * 0.4, h * 0.36, 4) + band(x - 20, x + w + 20, y + h * 0.58, y + h + 20, K.seaDeep, 4, 4), K.night);
/** q5 (ẩn): đồi xanh, suối dốc đứng bên trái, suối uốn lượn bên phải, đá dưới chân đồi. */
const STEEP = (x, y, w, h) => [[x + w * 0.42, y + h * 0.18], [x + w * 0.36, y + h * 0.38], [x + w * 0.3, y + h * 0.58], [x + w * 0.24, y + h * 0.8]];
const GENTLE = (x, y, w, h) => [[x + w * 0.5, y + h * 0.18], [x + w * 0.66, y + h * 0.28], [x + w * 0.56, y + h * 0.4], [x + w * 0.74, y + h * 0.52], [x + w * 0.62, y + h * 0.64], [x + w * 0.82, y + h * 0.76], [x + w * 0.76, y + h * 0.84]];
function twoStreamsHill(x, y, w, h) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += pp(`M${r2(x - 10)} ${r2(y + h * 0.9)} L${r2(x + w * 0.44)} ${r2(y + h * 0.14)} C${r2(x + w * 0.6)} ${r2(y + h * 0.18)} ${r2(x + w * 0.9)} ${r2(y + h * 0.6)} ${r2(x + w + 10)} ${r2(y + h * 0.86)} L${r2(x + w + 10)} ${r2(y + h + 10)} L${r2(x - 10)} ${r2(y + h + 10)} Z`, K.meadow);
  s += band(x - 20, x + w + 20, y + h * 0.86, y + h + 20, K.soil, 4, 4);
  s += stream(STEEP(x, y, w, h), 10, 20) + stream(GENTLE(x, y, w, h), 10, 16);
  s += pebble(x + w * 0.16, y + h * 0.9, 18) + pebble(x + w * 0.3, y + h * 0.92, 12) + pebble(x + w * 0.7, y + h * 0.92, 20) + pebble(x + w * 0.86, y + h * 0.9, 14);
  return s;
}
const q5 = () => full(Q43, (x, y, w, h) => twoStreamsHill(x, y, w, h));
const q5Steep = () => opt(lit(twoStreamsHill, (x, y, w, h) => {
  const pts = STEEP(x, y, w, h);
  let s = stream(pts, 14, 26, { foam: true, seed: 3 });
  for (const g of [2, 1]) s += `<g opacity="${r2(0.2 + 0.14 * (2 - g))}">${pebble(pts[1][0] + g * 8, pts[1][1] - g * 40, 40, K.rockDark)}</g>`;
  return s + pebble(pts[2][0], pts[2][1], 40, K.rockDark);
}));
const q5Gentle = () => opt(lit(twoStreamsHill, (x, y, w, h) => {
  const pts = GENTLE(x, y, w, h);
  return stream(pts.slice(3), 12, 18) + pebble(pts[4][0] + 34, pts[4][1] + 4, 14) + pebble(pts[5][0] - 36, pts[5][1], 12);
}));
const q5Longer = () => opt(lit(twoStreamsHill, (x, y, w, h) => stream(GENTLE(x, y, w, h), 14, 20)));
const q5Same = () => opt(lit(twoStreamsHill, (x, y, w, h) => stream(STEEP(x, y, w, h), 12, 22) + stream(GENTLE(x, y, w, h), 12, 18)));


/** q1 (designer 2, 05/12: không có ảnh hợp giấy phép thấy rõ cả ghềnh lẫn đoạn lặng nên vẽ): thung lũng xanh nhìn từ trên
 *  cao, đoạn sông trên hẹp có đá và bọt trắng, đoạn dưới rộng phẳng lặng. */
const q1 = () => full(Q43, (x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += snowMountains({ base: y + h * 0.3, peaks: [[x + w * 0.3, y + h * 0.06, w * 0.22], [x + w * 0.62, y + h * 0.1, w * 0.2]] });
  s += band(x - 20, x + w + 20, y + h * 0.26, y + h + 20, K.meadow, 4, 8);
  for (const [kx, ky, sd] of [[0.12, 0.42, 3], [0.2, 0.62, 5], [0.86, 0.4, 7], [0.8, 0.66, 9], [0.1, 0.86, 11], [0.92, 0.9, 13]]) s += canopyBlob(x + w * kx, y + h * ky, w * 0.06, h * 0.05, G.canopy, { seed: sd });
  const top = [[x + w * 0.46, y + h * 0.27], [x + w * 0.5, y + h * 0.36], [x + w * 0.44, y + h * 0.46], [x + w * 0.5, y + h * 0.56]];
  const bot = [[x + w * 0.5, y + h * 0.56], [x + w * 0.56, y + h * 0.68], [x + w * 0.46, y + h * 0.82], [x + w * 0.52, y + h + 20]];
  s += stream(bot, 70, 180);
  s += stream(top, 34, 70);
  s += foamAlong([[x + w * 0.47, y + h * 0.29], [x + w * 0.46, y + h * 0.34], [x + w * 0.48, y + h * 0.38], [x + w * 0.46, y + h * 0.42], [x + w * 0.48, y + h * 0.47], [x + w * 0.47, y + h * 0.52], [x + w * 0.5, y + h * 0.56]], 24, 8);
  s += foamAlong([[x + w * 0.49, y + h * 0.31], [x + w * 0.49, y + h * 0.34], [x + w * 0.45, y + h * 0.38], [x + w * 0.49, y + h * 0.42], [x + w * 0.45, y + h * 0.47], [x + w * 0.47, y + h * 0.52], [x + w * 0.5, y + h * 0.56]], 20, 12);
  for (const [kx, ky, r] of [[0.43, 0.33, 14], [0.5, 0.39, 18], [0.45, 0.45, 16], [0.52, 0.5, 15], [0.42, 0.52, 12], [0.49, 0.3, 11]]) s += pebble(x + w * kx, y + h * ky, r, K.rockDark);
  s += gD(ell(x + w * 0.5, y + h * 0.74, 40, 5, K.water.light, ' opacity="0.8"') + ell(x + w * 0.52, y + h * 0.9, 56, 6, K.water.light, ' opacity="0.8"'), "paperCut");
  return s;
});


/** read_p3 (designer 2, 05/12: ảnh sóng lừng hợp giấy phép đều xám phẳng, không thấy dải sóng nên vẽ): biển khơi nhìn từ cao,
 *  không bờ, những dải sóng lừng dài đều nhau, mỗi dải một lớp giấy sẫm dưới lớp sáng; trời có ít mây. */
const p3 = () => full(R32, (x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#DCE8EA");
  s += cloudW(x + w * 0.24, y + h * 0.1, w * 0.2, 3) + cloudW(x + w * 0.7, y + h * 0.14, w * 0.16, 6);
  s += band(x - 20, x + w + 20, y + h * 0.24, y + h + 20, K.sea, 4, 2);
  for (let i = 0; i < 7; i++) {
    const t0 = i / 6, yy = y + h * (0.3 + 0.64 * t0 * t0 * 0.6 + 0.64 * t0 * 0.4), th = 6 + 16 * t0, sag = 6 + 14 * t0;
    const pts = qpts([x - 30, yy], [x + w / 2, yy - sag], [x + w + 30, yy + sag * 0.3], 12);
    s += gD(pD(ribbon(pts.map(([a, b]) => [a, b + th * 0.7]), th * 1.2, th * 1.2), K.seaDeep.face), "paperFlat");
    s += gD(pD(ribbon(pts, th, th), K.sea.light, ' opacity="0.9"'), "paperCut");
  }
  return s;
});

const N = (k) => `${L7}.${k}`;
await run([
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p3"), p3],
  [N("learn.read.read_think_wind"), thinkWind],
  [N("learn.read.read_think_moon"), thinkMoon],
  [N("learn.read.read_think_fish"), thinkFish],
  [N("arrange.arrange_pebbles"), cardPebbles],
  [N("arrange.arrange_still"), cardStill],
  [N("arrange.arrange_rocks"), cardRocks],
  [N("arrange.arrange_sand"), cardSand],
  [N("experiment.exp.exp_pred_more"), predMore],
  [N("experiment.exp.exp_pred_less"), predLess],
  [N("experiment.exp.exp_pred_same"), predSame],
  [N("experiment.exp.exp_s1"), s1],
  [N("experiment.exp.exp_s2"), s2],
  [N("experiment.exp.exp_s3"), s3],
  [N("experiment.exp.exp_s4"), s4],
  [N("experiment.exp.exp_s5"), s5],
  [N("q1"), q1],
  [N("q2.q2_sun"), q2Sun],
  [N("q2.q2_vapour"), q2Vapour],
  [N("q2.q2_rain"), q2Rain],
  [N("q2.q2_river"), q2River],
  [N("q3"), q3],
  [N("q3.q3_swell"), q3Swell],
  [N("q3.q3_tide"), q3Tide],
  [N("q3.q3_current"), q3Current],
  [N("q3.q3_puddle"), q3Puddle],
  [N("q4"), q4],
  [N("q4.q4_river"), q4River],
  [N("q4.q4_waves"), q4Waves],
  [N("q4.q4_cloud"), q4Cloud],
  [N("q4.q4_tide"), q4Tide],
  [N("q5"), q5],
  [N("q5.q5_steep"), q5Steep],
  [N("q5.q5_gentle"), q5Gentle],
  [N("q5.q5_longer"), q5Longer],
  [N("q5.q5_same"), q5Same],
], "sk110d2");
