// SK-098 (designer 2, 03/12): hình giấy cắt bài 6 "Giữ thiên nhiên: khu bảo tồn và trồng rừng"
// (content/discoverer/bao-ve-thien-nhien/06-giu-thien-nhien.md).
// - Chơi capstone arrange_board/row, sáu thẻ vuông 1:1, cùng một ngọn đồi (kit14 hillScene + HILL_STAGES của designer 1,
//   chiều "quay về", ngược với rừng tảo bẹ bài 3): arrange_hill đồi trọc cỏ khô → arrange_saplings cây non nhiều loại lá →
//   arrange_tall cây cao có hoa, vài quả, chưa con vật → arrange_insects bướm, ong, sâu trên lá, hai chim nhỏ đậu →
//   arrange_seeds cây nhiều quả, một chim bay ngang, cây con mới mọc chen dưới tán → arrange_hunters rừng nhiều tầng,
//   cú đậu, cáo ở bìa rừng. kit46 chỉ chồng thêm tiền cảnh (cây con, sâu trên lá) để bé thấy rõ; vị trí cố định nên
//   những gì đã có ở thẻ trước đứng nguyên chỗ ở thẻ sau.
// - Câu q4 order_sequence, ba thẻ dọc 768×1024, cùng một con chim hồng hoàng (kit46 hornbill): q4_eat ngậm quả sung
//   trên cây → q4_fly bay trên bãi đất trống → q4_sprout cây sung con nhú lên, chim chỉ còn bóng nhỏ trên trời.
//   Không vẽ hạt rơi bằng nét, không mũi tên, không chữ, không số, không người, không xẻng.
// Chạy từ gốc repo: node design/illustrations/bao-ve-thien-nhien/bai6.mjs [--repo] [lọc]
import { run, hillScene, HILL_STAGES } from "./kit14.mjs";
import { overlay, seedlingFront, caterpillarLeaf, figForestScene, openGroundScene } from "./kit46.mjs";

const L = "giu-thien-nhien";
const hill = (stage, extra = "") => overlay(hillScene(HILL_STAGES[stage]), extra);
const jobs = [
  [`${L}.arrange.arrange_hill`, () => hill("hill")],
  [`${L}.arrange.arrange_saplings`, () => hill("saplings")],
  [`${L}.arrange.arrange_tall`, () => hill("tall")],
  [`${L}.arrange.arrange_insects`, () => hill("insects", caterpillarLeaf(890, 1000, 0.9))],
  [`${L}.arrange.arrange_seeds`, () => hill("seeds", seedlingFront())],
  [`${L}.arrange.arrange_hunters`, () => hill("hunters", seedlingFront() + caterpillarLeaf(890, 1000, 0.9))],
  [`${L}.q4.q4_eat`, () => figForestScene()],
  [`${L}.q4.q4_fly`, () => openGroundScene({ bird: "fly" })],
  [`${L}.q4.q4_sprout`, () => openGroundScene({ bird: "far", sprout: true, young: true })],
];
await run(jobs, "sk098-b6");
