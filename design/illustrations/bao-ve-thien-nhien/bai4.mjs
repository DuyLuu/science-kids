// SK-098 (designer 2, 03/12): hình giấy cắt bài 4 "Con người thay đổi nơi sống"
// (content/discoverer/bao-ve-thien-nhien/04-con-nguoi-thay-doi-noi-song.md), câu q4 order_sequence, ba thẻ dọc 768×1024.
// Cùng một chiếc chai nhựa xanh nhạt, nắp chàm (kit46 bottle): q4_bank nằm trên bờ cỏ sát mép nước → q4_float nổi
// giữa khúc sông rộng, xa xa thấy dải biển → q4_sea nằm ở mép sóng trên bãi cát, một con cua nhỏ ở xa (không chạm chai).
// Ít rác (một chai), không bãi rác, không con vật mắc rác, không người, không chữ, không số, không mũi tên.
// Ảnh chụp của bài ở content/images/discoverer/bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song.json.
// Chạy từ gốc repo: node design/illustrations/bao-ve-thien-nhien/bai4.mjs [--repo] [lọc]
import { run } from "./kit14.mjs";
import { riverBankScene, riverFloatScene, seaEdgeScene } from "./kit46.mjs";

const L = "con-nguoi-thay-doi-noi-song";
const jobs = [
  [`${L}.q4.q4_bank`, () => riverBankScene()],
  [`${L}.q4.q4_float`, () => riverFloatScene()],
  [`${L}.q4.q4_sea`, () => seaEdgeScene()],
];
await run(jobs, "sk098-b4");
