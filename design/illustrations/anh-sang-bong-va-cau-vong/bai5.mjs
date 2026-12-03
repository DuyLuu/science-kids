// SK-096 bài 5 Bóng từ đâu ra? (05-bong-tu-dau-ra.md): bộ "hang và đèn pin" (ô Học explore_closer, bốn thẻ Chơi,
// hình câu q5) và bộ "mây trôi qua đồng" (hình câu q4 và bốn thẻ xếp thứ tự).
// Đèn pin luôn nằm trên tảng đá, chiếu vào vách hang, không tay. Thẻ Chơi và q5 không vẽ bóng (bé tự suy).
import { L, C, T, K, doc, g, P, circ, ell, rect, r2, cave, torchOnRock, torchBeam, moth, mothShadow, frog, meadow, tree, treeShadow, sun, cloud } from "./kit58.mjs";

const LS = "bong-tu-dau-ra";
const Q43 = [1024, 768], SQ = [1024, 1024], CARD = [768, 1024];

/** Cảnh hang cỡ W×H; mothX = vị trí bướm (tỉ lệ từ đầu đèn 0 tới vách 1), onWall = bướm đậu trên vách; shadow = vẽ bóng. */
export function caveScene(W, H, { mothAt = null, onWall = false, shadow = false, frogOn = false, wallX = W * 0.8, mothK = 0.16, seed = 5 } = {}) {
  const m = Math.min(W, H);
  const c = cave(W, H, frogOn
    ? { wallX, floorY: H * 0.8, rockX: W * 0.26, rockW: W * 0.4, torchSize: m * 0.22, headAt: 0.05, seed }
    : { wallX, floorY: H * 0.8, rockX: W * 0.22, rockW: W * 0.28, torchSize: m * 0.22, headAt: 0.4, seed });
  const [hx, hy] = c.torchHead;
  let s = c.back;
  s += torchBeam(hx, hy, c.torchSize, c.wallX, { spread: 0.36 });
  const ms = Math.min(W, H) * mothK;
  if (mothAt !== null || onWall) {
    const mx = onWall ? c.wallX + (W - c.wallX) * 0.5 : hx + (c.wallX - hx) * mothAt;
    const my = hy - (onWall ? 0 : H * 0.02);
    if (shadow) {
      const d = Math.max(mx - hx, 1);
      const k = Math.min((c.wallX - hx) / d, 4.2);
      s += mothShadow(c.wallX + (W - c.wallX) * 0.5, hy, ms * k * 0.9);
    }
    s += c.front + torchOnRock(hx, hy, c.torchSize);
    s += moth(mx, my, ms, onWall ? 0 : -8);
  } else {
    s += c.front + torchOnRock(hx, hy, c.torchSize);
  }
  if (frogOn) s += frog(hx + m * 0.17, c.topY + 6, m * 0.2);
  return s;
}

/** Ô Học: hai nửa cùng cảnh, nửa trên bướm sát đèn (bóng to), nửa dưới bướm sát vách (bóng nhỏ). */
function closer() {
  const [W, H] = Q43;
  const hh = H / 2 - 4;
  const top = `<svg x="0" y="0" width="${W}" height="${hh}" viewBox="0 0 ${W} ${r2(hh)}">${caveScene(W, hh, { mothAt: 0.16, shadow: true, wallX: W * 0.66, seed: 5 })}</svg>`;
  const bot = `<svg x="0" y="${r2(H / 2 + 4)}" width="${W}" height="${hh}" viewBox="0 0 ${W} ${r2(hh)}">${caveScene(W, hh, { mothAt: 0.86, shadow: true, wallX: W * 0.66, seed: 6 })}</svg>`;
  return rect(0, 0, W, H, T.giay_lom) + top + bot;
}

/* --- mây trôi qua đồng --- */
function cloudField(W, H, cloudX = null, { seed = 21 } = {}) {
  const m = meadow(W, H, { G: H * 0.62, top: H * 0.2, seed });
  let s = m.back + sun(W * 0.1, H * 0.1, Math.min(W, H) * 0.06, { rays: 12 });
  s += m.ground;
  const tx = W * 0.52, ty = m.G + m.top * 0.5, th = Math.min(W, H) * 0.34;
  const shadowX = cloudX === null ? null : cloudX + W * 0.05;
  const covered = shadowX !== null && Math.abs(shadowX - tx) < W * 0.1;
  if (shadowX !== null) s += g(ell(shadowX, m.G + m.top * 0.52, W * 0.15, m.top * 0.34, L.shadowGrass, ` opacity="0.82"`), "paperCut");
  if (!covered) s += treeShadow(tx, ty, th * 0.32, 1, { trunkW: th * 0.08, crown: th * 0.2 });
  let t = tree(tx, ty, th, 4);
  if (covered) t = t.replace(/#6F9A45/g, "#55783A").replace(/#8FB45E/g, "#6F9450").replace(/#4F7A38/g, "#3F6330");
  s += t;
  if (cloudX !== null) s += cloud(cloudX, H * 0.3, Math.min(W, H) * 0.11);
  return s;
}

export const jobs = [
  [`${LS}.learn.explore.explore_closer`, Q43, () => doc(Q43, closer(), { seed: 50 })],
  [`${LS}.arrange.arrange_wall`, SQ, () => doc(SQ, caveScene(...SQ, { onWall: true, seed: 51 }), { seed: 51 })],
  [`${LS}.arrange.arrange_near_wall`, SQ, () => doc(SQ, caveScene(...SQ, { mothAt: 0.86, seed: 51 }), { seed: 52 })],
  [`${LS}.arrange.arrange_middle`, SQ, () => doc(SQ, caveScene(...SQ, { mothAt: 0.5, seed: 51 }), { seed: 53 })],
  [`${LS}.arrange.arrange_torch`, SQ, () => doc(SQ, caveScene(...SQ, { mothAt: 0.2, seed: 51 }), { seed: 54 })],
  [`${LS}.q5`, Q43, () => doc(Q43, caveScene(...Q43, { frogOn: true, seed: 55 }), { seed: 55 })],
  [`${LS}.q4`, Q43, () => doc(Q43, cloudField(...Q43, null), { seed: 56 })],
  [`${LS}.q4.q4_sunny`, CARD, () => doc(CARD, cloudField(...CARD, CARD[0] * 0.14), { seed: 57 })],
  [`${LS}.q4.q4_cloud`, CARD, () => doc(CARD, cloudField(...CARD, CARD[0] * 0.3), { seed: 57 })],
  [`${LS}.q4.q4_patch`, CARD, () => doc(CARD, cloudField(...CARD, CARD[0] * 0.48), { seed: 57 })],
  [`${LS}.q4.q4_gone`, CARD, () => doc(CARD, cloudField(...CARD, CARD[0] * 0.86), { seed: 57 })],
];
