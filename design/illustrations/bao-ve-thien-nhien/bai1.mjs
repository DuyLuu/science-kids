// SK-098 (designer 1, 03/12): hình giấy cắt bài 1 "Lưới thức ăn"
// (content/discoverer/bao-ve-thien-nhien/01-luoi-thuc-an.md), ô Học `explore_web` (khung 1:1; thẻ từ `food_web` 4:3 dùng lại).
// Đồng cỏ có bìa rừng. Ba tầng, mỗi sinh vật trên một tấm giấy tròn sáng:
// - dưới: khóm cỏ, bụi quả mọng, cây sồi có quả;
// - giữa: thỏ cúi gặm, chuột, châu chấu, ếch;
// - trên: cáo đỏ (ngậm miệng), cú đậu cành.
// Dải giấy mảnh hai đầu tròn nối "ai ăn ai" (mười hai dải, đan chéo), không mũi tên, không chữ, không số, không cảnh ăn thịt.
// Chạy từ gốc repo: node design/illustrations/bao-ve-thien-nhien/bai1.mjs [--repo] [lọc]
import { SQ, K, T, doc, g, P, rect, circ, mix, tornBand, hedgeRow, pine, foodMat, webLink, grassTuft, berryBush, oakTree, fox, grasshopper, rabbit, mouse, frog, owl, branch, run } from "./kit14.mjs";

const L = "luoi-thuc-an";
const { W, H } = SQ;

function web() {
  // nền: trời mảnh, bìa rừng, đồng cỏ
  let b = rect(0, 0, W, 170, K.skyPale);
  let trees = "";
  for (const [x, h] of [[40, 190], [120, 150], [880, 170], [960, 200], [1010, 150]]) trees += pine(x, 205, h, K.forest, K.forestDeep);
  b += g(trees, "paperFlat");
  b += hedgeRow(-20, W + 20, 200, 46, 5, K.forest, K.forestDeep);
  b += g(P(tornBand(-10, W + 10, 196, H + 10, 6, 3, 90), K.meadow));
  b += g(P(tornBand(-10, W + 10, 470, H + 10, 8, 4, 120), mix(K.meadow, K.grassTop, 0.35)), "paperCut");
  b += g(P(tornBand(-10, W + 10, 760, H + 10, 8, 5, 120), mix(K.meadow, K.grass, 0.4)), "paperCut");

  // tâm các tấm giấy
  const N = {
    fox: [290, 300, 122], owl: [745, 290, 118],
    rabbit: [140, 590, 102], mouse: [392, 612, 96], hopper: [642, 600, 96], frog: [886, 588, 102],
    grass: [190, 884, 106], berry: [512, 892, 106], oak: [836, 878, 112],
  };
  const c = (k) => [N[k][0], N[k][1]];
  // dải nối: ai ăn ai (bend đổi phía để dải không chồng khít nhau)
  const links = [
    ["grass", "rabbit", 0.08], ["grass", "hopper", 0.12], ["grass", "mouse", 0.1],
    ["oak", "mouse", -0.08], ["berry", "mouse", 0.1], ["berry", "fox", 0.2],
    ["hopper", "frog", 0.12], ["hopper", "mouse", -0.14],
    ["rabbit", "fox", -0.1], ["mouse", "fox", 0.08], ["mouse", "owl", -0.06], ["frog", "owl", 0.1],
  ];
  for (const [a, z, bend] of links) b += webLink(c(a), c(z), { w: 12, bend });
  for (const [, [x, y, r]] of Object.entries(N)) b += foodMat(x, y, r);

  // tầng dưới
  b += grassTuft(150, 944, 120, { seed: 4, n: 11, spread: 0.9 }) + grassTuft(228, 950, 104, { seed: 7, n: 9, spread: 0.8 });
  b += berryBush(512, 950, 176, { seed: 5, berries: 16 });
  b += oakTree(836, 964, 178, { seed: 3, acorns: 6 });
  // tầng giữa
  b += rabbit(128, 656, 0.56, { dir: 1, ears: "up", look: "down" }).svg;
  b += mouse(404, 650, 0.86, { dir: -1, tailLen: 70 });
  b += grasshopper(612, 636, 0.74, { dir: 1 });
  b += frog(890, 646, 0.5, -1).svg;
  // tầng trên
  b += fox(282, 352, 0.44, { dir: 1 });
  b += branch(680, 382, 822, 372, 16);
  b += owl(748, 378, 0.66, { dir: -1 });
  return doc(W, H, b);
}

const jobs = [[`${L}.learn.explore.explore_web`, web]];
await run(jobs, "sk098-b1");
