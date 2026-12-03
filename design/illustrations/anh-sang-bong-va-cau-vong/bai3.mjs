// SK-096 (designer 03/12, lượt 6): hình giấy cắt bài 3 "Ánh sáng đi theo đường thẳng"
// (content/discoverer/anh-sang-bong-va-cau-vong/03-anh-sang-di-theo-duong-thang.md).
// - nền Chơi arrange.background_image (5:6): lát cắt rừng mưa bốn tầng cao bằng nhau, sáng nhất ở trên; dải nắng
//   thẳng từ trên xuống ngắn dần, chỉ một dải tới tầng ba, không dải nào tới đáy; không con vật, không chữ;
// - hình câu q4 (4:3): cú trên cành bên trái nhìn sang phải, tảng đá xám giữa, khúc gỗ rỗng nằm ngang (miệng quay
//   ra xa cú), trời chạng vạng tím nhạt, không chuột;
// - ba lựa chọn (5:2, cùng cảnh): q4_front chuột ở trước tảng đá phía cú, chỗ trống; q4_behind chuột nấp sau đá phía
//   xa cú, chỉ thấy chóp đuôi; q4_log chuột nằm sâu trong lòng khúc gỗ (vẽ lát cắt hở mặt phía người xem).
// Chạy từ gốc repo: node design/illustrations/anh-sang-bong-va-cau-vong/bai3.mjs [--repo] [lọc]
import { BG56, Q43, R52, K, T, docLight, g, P, rect, circ, ell, mix, rng, blob, tornBand, shaft, owl, mouse, mouseTailTip, rock, hollowLog, branch, leaf, run } from "./kit14.mjs";

const L = "anh-sang-di-theo-duong-thang";

// ---------------------------------------------------------------------------
// Nền rừng mưa bốn tầng
function canopyPuffs(W, y0, y1, n, cols, seed, rMin, rMax) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = rand() * W, y = y0 + rand() * (y1 - y0), r = rMin + rand() * (rMax - rMin);
    s += circ(x, y, r, cols[Math.floor(rand() * cols.length)]);
  }
  return s;
}
function rainforest() {
  const { W, H } = BG56, q = H / 4;
  let b = rect(0, 0, W, H, mix(K.sky, T.giay, 0.2));
  b += rect(0, q * 0.45, W, q * 0.6, K.canopyDeep) + rect(0, q, W, q, K.midDeep);
  // tầng 4 (đáy): nền đất tối, lá mục
  b += g(rect(0, q * 3, W, q + 10, K.floor), "paperFlat");
  b += g(P(tornBand(-10, W + 10, q * 3 + q * 0.55, H + 10, 6, 41, 70), K.floorDeep), "paperFlat");
  const r4 = rng(44);
  let litter = "";
  for (let i = 0; i < 26; i++) { const x = r4() * W, y = q * 3 + 30 + r4() * (q - 50); litter += ell(x, y, 22 + r4() * 16, 8 + r4() * 5, r4() < 0.5 ? K.litter : K.litterLight, ` transform="rotate(${Math.round(r4() * 60 - 30)} ${Math.round(x)} ${Math.round(y)})"`); }
  b += g(litter, "paperCut");
  // tầng 3: bụi cây thấp, dương xỉ xanh sẫm
  b += g(rect(0, q * 2, W, q + 6, K.under), "paperFlat");
  let ferns = "";
  const r3 = rng(33);
  for (let i = 0; i < 14; i++) { const x = r3() * W, y = q * 3 - 6; ferns += leaf(x, y, -90 + (r3() - 0.5) * 80, 110 + r3() * 60, 26, { col: K.mid, deep: K.underDeep, filter: "paperFlat" }); }
  b += ferns;
  // thân cây xuyên tầng 2–3
  for (const [x, w] of [[150, 46], [470, 58], [720, 40]]) b += g(P(`M${x - w / 2} ${q * 3} L${x - w * 0.35} ${q} L${x + w * 0.35} ${q} L${x + w / 2} ${q * 3} Z`, K.bark), "paperE");
  // tầng 2: cành lớn, dây leo, tán giữa
  b += g(canopyPuffs(W, q * 1.05, q * 1.9, 18, [K.mid, K.canopyDeep], 22, 40, 70), "paperFlat");
  let vines = "";
  for (const x of [90, 320, 600, 800]) vines += P(`M${x} ${q} L${x + 8} ${q} L${x + 14} ${q * 1.85} L${x + 6} ${q * 1.85} Z`, K.vine);
  b += g(vines, "paperCut");
  // tầng 1: ngọn cây đầy nắng
  b += g(canopyPuffs(W, q * 0.25, q * 1.0, 22, [K.canopy, K.canopyLight, K.canopyDeep], 11, 55, 95));
  b += g(canopyPuffs(W, q * 0.2, q * 0.8, 10, [K.canopyLight], 12, 30, 50), "paperFlat");
  // mảng nắng: nhiều ở tầng 1, ít ở tầng 2, vài đốm nhỏ ở tầng 3
  const spots = (n, y0, y1, r, seed) => { const rr = rng(seed); let s = ""; for (let i = 0; i < n; i++) s += ell(rr() * W, y0 + rr() * (y1 - y0), r * (0.7 + rr() * 0.6), r * 0.55, T.vang_hoe_light, ' opacity="0.85"'); return g(s, "paperCut"); };
  b += spots(12, q * 0.2, q * 0.95, 34, 5);
  b += spots(5, q * 1.1, q * 1.9, 22, 6);
  b += spots(3, q * 2.2, q * 2.9, 13, 7);
  // dải nắng thẳng từ trên xuống, ngắn dần; chỉ một dải tới tầng ba
  for (const [x, w, y1] of [[240, 34, q * 1.25], [400, 28, q * 1.6], [560, 40, q * 2.55], [690, 24, q * 1.1], [90, 22, q * 0.9]]) {
    b += shaft([x - w / 2, 0], [x + w / 2, 0], [x + w / 2 + 14, y1], [x - w / 2 + 14, y1], { opacity: 0.5 });
  }
  return docLight(W, H, b);
}

// ---------------------------------------------------------------------------
// Cảnh cú, đá, gỗ lúc chạng vạng. mode: null | "front" | "behind" | "log"
function duskScene(W, H, mode) {
  const wide = W / H > 2; // lựa chọn 5:2: phóng to cảnh, mặt đất sát đáy
  const k = wide ? 0.86 : H / 768;
  const G = wide ? H * 0.78 : H * 0.74;
  let b = rect(0, 0, W, H, K.dusk);
  b += g(rect(0, 0, W, H * 0.3, K.duskHigh, ' opacity="0.55"'), "paperCut");
  b += g(P(tornBand(-10, W + 10, G - 120 * k, G + 10, 14 * k, 8, 160), K.duskLow, ' opacity="0.7"'), "paperCut");
  b += g(P(tornBand(-10, W + 10, G - 70 * k, H + 10, 18 * k, 9, 140), K.duskHill), "paperFlat");
  b += g(P(tornBand(-10, W + 10, G, H + 10, 4, 10, 80), K.duskGrass));
  b += g(P(tornBand(-10, W + 10, G + 60 * k, H + 10, 5, 11, 90), K.duskGrassDeep), "paperFlat");
  // thân cây bên trái và cành
  const tx = W * 0.07;
  b += g(P(`M${tx - 40 * k} ${H + 10} L${tx - 28 * k} 0 L${tx + 28 * k} 0 L${tx + 40 * k} ${H + 10} Z`, K.barkDeep));
  const by = wide ? H * 0.52 : H * 0.36;
  b += branch(tx, by + 10 * k, W * 0.3, by - 6 * k, 30 * k);
  b += owl(W * 0.19, by + 2 * k, 0.78 * k);
  // tảng đá và khúc gỗ
  const rx = W * 0.52, rw = 260 * k, rh = 190 * k;
  const lx0 = W * 0.7, lx1 = W * 0.93, lr = 62 * k;
  const log = hollowLog(lx0, lx1, G + 40 * k, lr, { mouth: 1, cut: mode === "log" });
  b += log.back;
  if (mode === "log") { const [xa, xb, cy] = log.inside; b += mouse((xa + xb) / 2 + 10 * k, cy + 40 * k, 0.62 * k, { dir: -1, tailLen: 70 }); }
  b += log.front;
  if (mode === "behind") b += mouseTailTip(rx + rw * 0.3, G + 24 * k, 1.5 * k, 1);
  b += rock(rx, G + 34 * k, rw, rh, 4);
  if (mode === "front") b += mouse(W * 0.34, G + 50 * k, 0.8 * k, { dir: 1 });
  return docLight(W, H, b);
}

await run([
  [`${L}.arrange.background_image`, rainforest],
  [`${L}.q4`, () => duskScene(Q43.W, Q43.H, null)],
  [`${L}.q4.q4_front`, () => duskScene(R52.W, R52.H, "front")],
  [`${L}.q4.q4_behind`, () => duskScene(R52.W, R52.H, "behind")],
  [`${L}.q4.q4_log`, () => duskScene(R52.W, R52.H, "log")],
]);
