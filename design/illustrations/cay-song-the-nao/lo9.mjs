// SK-157 (designer 10/12, lô 9): hình giấy cắt mới cho Discoverer #11 Cây sống thế nào?
// q2.q2_leaves (bài 1): thẻ vài chiếc lá xanh trên nền đất sẫm, cùng bộ với q2_hairs, q2_seeds (thay q2_petals).
// Chạy từ gốc repo: node design/illustrations/cay-song-the-nao/lo9.mjs [--repo] [lọc]
import { SQ, K, T, docLight, g, P, rect, rng, mix, leafShape, leaf, run } from "./kit15.mjs";

const L = "re-hut-nuoc";
const BG = K.soilDeep;
function leavesCard() {
  const W = SQ.W, H = SQ.H;
  let b = rect(0, 0, W, H, BG);
  const rand = rng(53);
  // năm chiếc lá hình giọt, hai tông xanh, chồng nhau nhẹ như năm mảnh giấy cắt
  const spec = [[230, 300, 30, 300, 150, 0], [600, 210, 115, 290, 140, 1], [820, 520, 165, 300, 150, 0], [210, 690, -20, 290, 145, 1], [560, 840, -75, 300, 150, 0]];
  for (const [x, y, deg, len, w, alt] of spec) {
    const col = alt ? mix(K.leaf, "#B8CF7E", 0.35) : K.leaf;
    const deep = alt ? mix(K.leafDeep, K.leaf, 0.4) : K.leafDeep;
    b += leaf(x, y, deg, len, w, { col, deep, vein: true });
  }
  return docLight(W, H, b, { bg: BG });
}
await run([[`${L}.q2.q2_leaves`, leavesCard]], "sk157-lo9");
