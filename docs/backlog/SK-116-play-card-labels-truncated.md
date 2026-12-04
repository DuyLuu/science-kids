# SK-116 · Nhãn thẻ Chơi và bong bóng mascot bị cắt trên iPhone 16

Trạng thái: todo · Ngày: 2026-12-04 · Phụ trách: designer (quy tắc chữ thẻ) → ios-dev → tester · Tester: tester
Nguồn: tester 04/12 (SK-105, SK-098), ảnh `sk098-l6-00-bank.png`, `sk105-l4-02-play.png`, `sk105-l7-02-play.png` (scratchpad `t-shots/`); `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift:467` (`nameLines = 3` + `minimumScaleFactor`).

## Mục tiêu
Bé đọc đủ nhãn mọi thẻ Chơi `arrange_board` và câu mascot trên iPhone 16 và iPad, không có "…".

## Phạm vi
- Thẻ trên băng 5–6 thẻ (Scientist nhãn tới ~45 ký tự: `trai-dat-chuyen-dong`, `cac-vi-sao-va-vu-tru`, `khi-hau-tren-trai-dat` bài 4); bong bóng mascot cắt dòng EN ("What ha…") ở màn Chơi.
- `stack` 5 thẻ chồng mép che ảnh (SK-105 bài 7).
- Hướng: designer chốt cách (băng cuộn ngang với thẻ rộng hơn, hoặc nhãn hiện dưới thẻ khi chọn, hoặc giới hạn ký tự trong `rules.json` để validate chặn); ios-dev làm; dev thêm luật validate nếu chọn giới hạn ký tự.

## Tiêu chí nghiệm thu
- [ ] UI test duyệt mọi thẻ `arrange_board` trong gói trên iPhone 16: không nhãn nào bị cắt (đo bằng ảnh hoặc so `Text` đo kích thước).
- [ ] Bong bóng mascot màn Chơi hiện đủ câu EN và VI.
- [ ] `stack` 5 thẻ: ảnh mỗi thẻ thấy ≥ 60%.

## Quyết định đã ghi
- (pm 04/12) Không chặn các chủ đề đang làm; content-editor rút nhãn mới khi tiện. Đo thật (SK-098 bài 6, hàng sáu ô, iPhone 16): nhãn 22 ký tự vẫn bị cắt, chỉ hiện 19; tạm dùng EN ≤ 18, VI ≤ 17 ký tự cho hàng sáu ô.

## Đo thêm (tester 04/12, lượt 2 — SK-106, gói `c0db1e5d1c43`, iPhone 16)

- **Bài 8 *Vì sao loài đẻ ít dễ bị đe doạ?* (axis, băng 5 thẻ): cả năm nhãn bị cắt.** "Mouse: dozens of babi…", "Sparrow: about twelve…", "Red deer: one cal…", "Albatros s: one egg ev…" (ngắt giữa từ "Albatross"), "Elephant : one calf every f…". Nhãn gốc 25–31 ký tự EN. Ảnh: scratchpad `t2-shots/sk106-l8-02-play.png`.
- **Bong bóng mascot màn Chơi cắt cả hai thứ tiếng** ở cùng màn: EN "…and how many yo…", VI "…mỗi năm có bao nh…" (câu hai dòng mỗi thứ tiếng, bị giới hạn số dòng). Trước đây mới ghi nhận cắt dòng EN.
- **Bài 6 (row, băng 5 thẻ): một nhãn bị cắt** — "A dry seed rests, using almost no fo…" (38 ký tự); bốn nhãn còn lại ≤ 30 ký tự hiện đủ ba dòng. Ảnh: `t2-shots/sk106-l6-02-play.png`.
- Đối chứng đã đạt: SK-098 bài 6 sau khi rút còn ≤ 18 ký tự EN — cả năm thẻ hiện đủ, không "…" (`t2-shots/sk098-l6-00-bank.png`). Ngưỡng tạm EN ≤ 18 / VI ≤ 17 dùng được cho băng 5–6 thẻ.
