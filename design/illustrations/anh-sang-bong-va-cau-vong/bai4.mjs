// SK-096 (designer 03/12, lượt 6): hình giấy cắt bài 4 "Vật nào cho ánh sáng đi qua?"
// (content/discoverer/anh-sang-bong-va-cau-vong/04-vat-nao-cho-anh-sang-di-qua.md).
// - hình câu q4 (4:3): Mặt Trời ở góc trên, một dải nắng thẳng chiếu xuống nền đất phẳng nâu nhạt, nền trống;
// - ba lựa chọn (5:2, cùng cảnh): một vật lơ lửng trên dải nắng (viên băng trong; chiếc lá xanh mỏng; vỏ ốc nâu dày).
//   Dải nắng vẽ từ Mặt Trời tới vật rồi dừng; dưới vật để trống, **không vẽ vệt dưới đất** (bé tự suy ra). Không đèn pin.
// Chạy từ gốc repo: node design/illustrations/anh-sang-bong-va-cau-vong/bai4.mjs [--repo] [lọc]
import { Q43, R52, K, T, docLight, g, P, rect, circ, ell, mix, poly, tornBand, sunSky, lightBand, leaf, run } from "./kit14.mjs";

const L = "vat-nao-cho-anh-sang-di-qua";

function iceCube(x, y, s) {
  const h = 70 * s;
  let b = g(P(poly([[x - h, y - h * 0.6], [x + h * 0.2, y - h], [x + h, y - h * 0.4], [x + h * 0.9, y + h * 0.7], [x - h * 0.2, y + h], [x - h, y + h * 0.5]]), K.iceDeep, ' opacity="0.85"'), "paperE");
  b += g(P(poly([[x - h * 0.85, y - h * 0.5], [x + h * 0.2, y - h * 0.85], [x + h * 0.85, y - h * 0.35], [x - h * 0.15, y]]), K.ice, ' opacity="0.9"'), "paperFlat");
  b += g(P(poly([[x - h * 0.6, y - h * 0.45], [x + h * 0.1, y - h * 0.68], [x + h * 0.2, y - h * 0.58], [x - h * 0.5, y - h * 0.36]]), K.iceLight), "paperCut");
  b += g(P(poly([[x - h * 0.85, y - h * 0.4], [x - h * 0.15, y + h * 0.08], [x - h * 0.2, y + h * 0.85], [x - h * 0.85, y + h * 0.45]]), mix(K.ice, T.giay, 0.4), ' opacity="0.75"'), "paperCut");
  return b;
}
function snailShell(x, y, s) {
  const r = 72 * s;
  let b = g(circ(x + 4, y + 6, r, K.shellDeep), "paperE");
  b += g(circ(x, y, r * 0.96, K.shell), "paperFlat");
  b += g(circ(x + r * 0.14, y - r * 0.06, r * 0.66, K.shellLight), "paperCut");
  b += g(circ(x + r * 0.24, y - r * 0.1, r * 0.44, K.shell), "paperCut");
  b += g(circ(x + r * 0.3, y - r * 0.12, r * 0.24, K.shellDeep), "paperCut");
  // miệng vỏ
  b += g(ell(x - r * 0.7, y + r * 0.55, r * 0.38, r * 0.24, K.shellDeep, ` transform="rotate(-30 ${x - r * 0.7} ${y + r * 0.55})"`), "paperFlat");
  return b;
}

function scene(W, H, obj) {
  const wide = W / H > 2;
  const G = wide ? H * 0.8 : H * 0.72;
  const sun = wide ? [120, 85, 52] : [150, 135, 66];
  let b = rect(0, 0, W, H, K.sky);
  b += g(P(tornBand(-10, W + 10, G, H + 10, 3, 14, 90), K.ground), "paperFlat");
  b += g(P(tornBand(-10, W + 10, G + (H - G) * 0.45, H + 10, 4, 15, 110), K.groundDeep), "paperFlat");
  b += sunSky(sun[0], sun[1], sun[2], { rays: 12 });
  const land = wide ? [W * 0.62, G + 6] : [W * 0.62, G + 10];
  const objAt = [sun[0] + (land[0] - sun[0]) * 0.58, sun[1] + (land[1] - sun[1]) * 0.58];
  const w = wide ? 22 : 26;
  if (!obj) b += lightBand([sun[0], sun[1]], land, w, { start: sun[2] * 1.75 });
  else {
    const s = wide ? 0.85 : 1;
    b += lightBand([sun[0], sun[1]], objAt, w, { start: sun[2] * 1.75, end: 30 * s });
    if (obj === "ice") b += iceCube(objAt[0], objAt[1], s);
    if (obj === "leaf") b += leaf(objAt[0] - 80 * s, objAt[1] + 10 * s, -10, 170 * s, 50 * s);
    if (obj === "shell") b += snailShell(objAt[0], objAt[1], s);
  }
  return docLight(W, H, b);
}

await run([
  [`${L}.q4`, () => scene(Q43.W, Q43.H, null)],
  [`${L}.q4.q4_ice`, () => scene(R52.W, R52.H, "ice")],
  [`${L}.q4.q4_leaf`, () => scene(R52.W, R52.H, "leaf")],
  [`${L}.q4.q4_shell`, () => scene(R52.W, R52.H, "shell")],
]);
