// SK-098 (designer 1, 03/12): hình giấy cắt bài 3 "Khi một loài biến mất"
// (content/discoverer/bao-ve-thien-nhien/03-khi-mot-loai-bien-mat.md), Chơi arrange_board/row, năm thẻ vuông 1:1.
// Một cảnh: rừng tảo bẹ nhìn ngang, mặt nước ở trên, đáy đá ở dưới; vị trí tảo, nhím, cá gieo cố định (kit14 kelpScene),
// nên giữa các thẻ chỉ đổi số nhím, độ dày tảo, số cá (chiều "mất dần", ngược với đồi bài 6):
// - arrange_gone: tảo dày, mặt biển trống (không rái cá), vài nhím dưới đáy, nhiều cá;
// - arrange_urchins: tảo vẫn dày, đáy đá đầy nhím;
// - arrange_eat: nhím bò lên gốc tảo, tảo thưa, vài mẩu tảo đứt trôi;
// - arrange_bare: đáy đá trơ phủ nhím, chỉ còn vài gốc tảo ngắn, vài cá nhỏ;
// - arrange_fish: đáy đá trơ, nhím, không còn tảo; hai con cá bơi ra mép phải.
// Không rái cá chết, không chữ, không số, không mũi tên.
// Chạy từ gốc repo: node design/illustrations/bao-ve-thien-nhien/bai3.mjs [--repo] [lọc]
import { kelpScene, run } from "./kit14.mjs";

const L = "khi-mot-loai-bien-mat";
const jobs = [
  [`${L}.arrange.arrange_gone`, () => kelpScene({ kelp: 1, urchins: 4, fish: 9 })],
  [`${L}.arrange.arrange_urchins`, () => kelpScene({ kelp: 1, urchins: 24, fish: 7 })],
  [`${L}.arrange.arrange_eat`, () => kelpScene({ kelp: 0.5, stubs: 2, thin: 0.55, drift: 3, urchins: 20, climb: 6, fish: 4 })],
  [`${L}.arrange.arrange_bare`, () => kelpScene({ kelp: 0, stubs: 3, urchins: 30, fish: 3 })],
  [`${L}.arrange.arrange_fish`, () => kelpScene({ kelp: 0, stubs: 0, urchins: 28, fishAway: true })],
];
await run(jobs, "sk098-b3");
