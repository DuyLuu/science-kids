# SK-210 · Web: Đọc, Thí nghiệm tại nhà, Câu hỏi mở (Scientist)

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 6; spec SK-202; SK-101; Duy giao 22/12

## Mục tiêu
Bé 9–11 tuổi đọc trọn bài, làm thí nghiệm và tự trả lời câu hỏi mở trên web, đủ 67 bài Scientist.

## Phạm vi
**Được sửa:** `apps/web/src/features/scientist/**` (gồm `register.ts`), test của phần đó.

| Bước | Tham chiếu iOS | Canvas |
| --- | --- | --- |
| Đọc: `read_passage` + `word_list` | `ScientistReadStep.swift` | `Scientist-Read`, `Scientist-Read-iPad-*` |
| Thí nghiệm: `home_experiment` | `ScientistExperimentStep.swift` | `Scientist-Experiment`, `Scientist-Experiment-iPad-*` |
| Câu hỏi mở: `open_response` | `ScientistOpenResponseStep.swift` | `Scientist-OpenResponse`, `Scientist-OpenResponse-iPad-*` |

- **Đọc:** từng đoạn một trang, hình cạnh chữ khi đủ rộng, chữ đậm bấm được để xem nghĩa, "Did you know?", trang Dừng lại nghĩ (`stop_and_think`) giữa hai đoạn, cuối cùng là Từ vựng. Không tự đọc, không khoá nghe; có nút nghe từng đoạn. Bài có `read_passage` thì cả bước Học là màn này, tự lấy `word_list` của bài; renderer `word_list` của SK-204 không dùng ở đây.
- **Thí nghiệm:** bốn chặng Chuẩn bị (ô "Em làm cùng người lớn" phải đánh dấu mới đi tiếp, lần nào cũng hỏi) → Dự đoán → Làm từng bước → Quan sát và giải thích. "Làm sau" đi thẳng sang Quiz. Hình đồ dùng lấy từ `Art/Materials`. XP theo `xp_experiment`.
- **Câu hỏi mở:** bé nghĩ, nói to với người lớn, mở câu trả lời mẫu, tự đánh dấu các ý mình đã nghĩ tới (0 ý vẫn đi tiếp). Không có ô nhập chữ, không ghi âm. XP theo `xp_open_response`, cố định, không tính vào sao.
- Trạng thái lưu qua phiên học (`experiment_done`, `open_response_revealed`, `open_response_points`).

## Ngoài phạm vi
Quiz, Chơi, Thưởng của Scientist (SK-205, 206, 207), chấm câu trả lời mở, in ra giấy.

## Tiêu chí nghiệm thu
- [ ] 67/67 bài Scientist mở được bước Đọc; mọi bài có Thí nghiệm và Câu hỏi mở mở được hai bước đó, 0 lỗi console; script in số bài có từng bước và đối chiếu với gói.
- [ ] Đoạn dài nhất trong kho (EN + VI) không bị cắt ở 390 × 844, 820 × 1180, 1280 × 640 và khi phóng chữ 200%.
- [ ] Từ mới mở và đóng bằng chuột, chạm, Enter và Esc; đọc được bằng trình đọc màn hình.
- [ ] Thí nghiệm: chưa đánh dấu "Em làm cùng người lớn" thì không sang được Dự đoán. "Làm sau": bài vẫn xong, XP không cộng phần đó; làm thì cộng đúng một lần kể cả khi quay lại.
- [ ] Câu hỏi mở: không ô nhập chữ nào trên màn; tải lại trang giữa bước này thì mở lại đúng bước, các ý đánh dấu lại từ đầu như iOS, XP không cộng hai lần.
- [ ] Trọn một bài Scientist từ Khởi động tới Thưởng bằng Playwright (sau khi SK-207 xong thì chạy lại phần Thưởng).

## Phụ thuộc
SK-201, SK-204 (khung bài, âm thanh), SK-205 (để chạy trọn luồng).

## Quyết định đã ghi
- (22/12, pm) Tách thành ticket riêng: đề xuất đầu chưa nêu Thí nghiệm và Câu hỏi mở, nhưng cả hai là bước có thật trong app iOS (SK-101) và chỉ Scientist dùng.
- (22/12, pm) Không có ô nhập chữ như iOS: ràng buộc "không nội dung người dùng tạo" cho trẻ dưới 13.

## Câu hỏi còn mở
Không.

## Thảo luận
