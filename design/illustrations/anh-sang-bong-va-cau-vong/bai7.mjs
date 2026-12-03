// SK-096 bài 7 Mặt hồ, gương và ánh sáng phản chiếu (07-mat-ho-guong-va-anh-sang-phan-chieu.md):
// hình câu q4 (hồ lặng, cây bên bờ, hình cây lộn ngược rõ) và bốn thẻ q4 cùng cảnh: vịt bay tới; vịt đáp nước té nước;
// sóng gợn làm vỡ hình; nước lặng lại, hình rõ (có cả hình vịt). Hình phản chiếu lộn ngược, nằm đúng dưới vật.
import { L, C, T, doc, g, P, circ, ell, rect, r2, rng, hedgeRow, tornBand, tree, cloud, duckFloat, duckFly, rippleRing } from "./kit58.mjs";

const LS = "mat-ho-guong-va-anh-sang-phan-chieu";
const Q43 = [1024, 768], CARD = [768, 1024];
let clipN = 0;

/** Những thứ trên bờ (được phản chiếu): hàng cây xa, dải bờ cỏ, cái cây. */
function shore(W, B, treeX, th) {
  let s = hedgeRow(-20, W + 20, B - 14, Math.min(W, 800) * 0.05, 71);
  s += g(P(`M-20 ${r2(B + 2)} L-20 ${r2(B - 18)} Q${r2(W * 0.3)} ${r2(B - 26)} ${r2(W * 0.6)} ${r2(B - 20)} Q${r2(W * 0.85)} ${r2(B - 15)} ${r2(W + 20)} ${r2(B - 20)} L${r2(W + 20)} ${r2(B + 2)} Z`, L.grass), "paperFlat");
  s += tree(treeX, B - 8, th, 8);
  return s;
}

/**
 * Cảnh hồ cỡ W×H, bờ ở y = B. mode: "calm" | "broken". duck: null | { kind: "fly"|"splash"|"float", x, y? }.
 */
function lake(W, H, { mode = "calm", duck = null, Bk = 0.5, treeX = 0.34, seed = 70 } = {}) {
  const B = H * Bk;
  const th = Math.min(W, H) * 0.36;
  let s = rect(0, 0, W, H, L.skyDay) + cloud(W * 0.76, H * 0.13, Math.min(W, H) * 0.07);
  const up = shore(W, B, W * treeX, th);
  s += up;
  // mặt nước
  const id = `lakeClip${++clipN}`;
  s += `<clipPath id="${id}"><rect x="0" y="${r2(B)}" width="${W}" height="${r2(H - B)}"/></clipPath>`;
  s += g(rect(-10, B, W + 20, H - B + 10, L.lake), "paperFlat");
  const mirror = (dx = 0) => `<g transform="translate(${r2(dx)} ${r2(2 * B)}) scale(1 -1)">${rect(0, B - 40, W, 40, L.skyDay)}${up}</g>`;
  const duckMirror = duck && (duck.kind === "float") && mode === "calm" ? duckFloat(duck.x, duck.y, duck.s, { flip: true }) : "";
  if (mode === "calm") {
    s += `<g clip-path="url(#${id})" opacity="0.62">${mirror()}${duckMirror}</g>`;
  } else {
    // hình vỡ: các dải ngang lệch trái phải
    const strip = 26;
    let parts = "";
    const rand = rng(seed);
    for (let y = B, i = 0; y < H; y += strip, i++) {
      const cid = `${id}s${i}`;
      const dx = (i % 2 ? 1 : -1) * (10 + rand() * 22);
      parts += `<clipPath id="${cid}"><rect x="0" y="${r2(y + 3)}" width="${W}" height="${r2(strip - 5)}"/></clipPath><g clip-path="url(#${cid})">${mirror(dx)}</g>`;
    }
    s += `<g clip-path="url(#${id})" opacity="0.82">${parts}</g>`;
  }
  // lớp nước phủ nhẹ để hình dưới nước nhạt hơn
  s += `<g clip-path="url(#${id})">${rect(0, B, W, H - B, L.lakeLight, ' opacity="0.25"')}</g>`;
  if (duck) {
    if (duck.kind === "fly") s += duckFly(duck.x, duck.y, duck.s);
    if (duck.kind === "splash") {
      s += rippleRing(duck.x, duck.y + 4, duck.s * 0.75, 9);
      s += duckFloat(duck.x, duck.y, duck.s);
      const rand = rng(seed + 3);
      let drops = "";
      for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const dx = side * (duck.s * (0.35 + rand() * 0.45)), dy = -duck.s * (0.08 + rand() * 0.5);
          drops += ell(duck.x + dx, duck.y + dy, 7 + rand() * 6, 10 + rand() * 8, L.splash, ` transform="rotate(${r2(side * (20 + rand() * 30))} ${r2(duck.x + dx)} ${r2(duck.y + dy)})"`);
        }
      }
      drops += P(`M${r2(duck.x - duck.s * 0.6)} ${r2(duck.y + 2)} Q${r2(duck.x - duck.s * 0.5)} ${r2(duck.y - duck.s * 0.25)} ${r2(duck.x - duck.s * 0.35)} ${r2(duck.y + 2)} Z M${r2(duck.x + duck.s * 0.4)} ${r2(duck.y + 2)} Q${r2(duck.x + duck.s * 0.55)} ${r2(duck.y - duck.s * 0.28)} ${r2(duck.x + duck.s * 0.68)} ${r2(duck.y + 2)} Z`, L.splash);
      s += g(drops, "paperFlat");
    }
    if (duck.kind === "float") {
      if (mode === "broken") for (const k of [0.7, 1.35, 2.1, 2.9]) s += rippleRing(duck.x, duck.y + 4, duck.s * k, 8, L.ripple, 0.85);
      s += duckFloat(duck.x, duck.y, duck.s);
    }
  }
  return s;
}

export const jobs = [
  [`${LS}.q4`, Q43, () => doc(Q43, lake(...Q43, { Bk: 0.5, treeX: 0.36 }), { seed: 80 })],
  [`${LS}.q4.q4_still`, CARD, () => doc(CARD, lake(...CARD, { duck: { kind: "fly", x: 530, y: 330, s: 170 } }), { seed: 81 })],
  [`${LS}.q4.q4_duck`, CARD, () => doc(CARD, lake(...CARD, { mode: "calm", duck: { kind: "splash", x: 500, y: 720, s: 190 } }), { seed: 82 })],
  [`${LS}.q4.q4_broken`, CARD, () => doc(CARD, lake(...CARD, { mode: "broken", duck: { kind: "float", x: 500, y: 720, s: 190 } }), { seed: 83 })],
  [`${LS}.q4.q4_calm`, CARD, () => doc(CARD, lake(...CARD, { mode: "calm", duck: { kind: "float", x: 520, y: 690, s: 190 } }), { seed: 84 })],
];
