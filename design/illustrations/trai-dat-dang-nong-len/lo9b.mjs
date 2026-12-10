// SK-156 (designer 10/12, lô 9 vòng 2): thẻ q3_swim bài 5 (thay q3_sleep): cùng con cá sấu, đang bơi dưới nước mát, trời nhiều mây, không nắng chiếu lên lưng.
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/lo9b.mjs [--repo] [lọc]
import { K, gD, rect, ell, band, storyCard, cloudG, cloudW, croc, run } from "./kit58.mjs";

const swim = () => storyCard((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#D5DDDF");
  s += cloudG(x + w * 0.28, y + h * 0.2, w * 0.4, 5) + cloudG(x + w * 0.7, y + h * 0.14, w * 0.34, 8) + cloudW(x + w * 0.52, y + h * 0.32, w * 0.3, 3);
  s += band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, K.lake, 3, 4);
  s += croc(x + w * 0.46, y + h * 0.68, w / 740);
  s += gD(rect(x - 10, y + h * 0.66, w + 20, h * 0.5, K.lake.face, ' opacity="0.8"'), "paperCut");
  s += gD(rect(x - 10, y + h * 0.66, w + 20, 6, K.lake.light, ' opacity="0.9"'), "paperCut");
  s += gD(ell(x + w * 0.3, y + h * 0.82, w * 0.14, h * 0.015, K.lake.light, ' opacity="0.7"') + ell(x + w * 0.66, y + h * 0.9, w * 0.12, h * 0.014, K.lake.light, ' opacity="0.7"'), "paperCut");
  return s;
});
await run([["nang-luong-tu-anh-nang.q3.q3_swim", swim]]);
