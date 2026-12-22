# SK-205 · Web: câu hỏi Khởi động và Quiz, gợi ý, Tổng kết

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 6; spec SK-202; SK-026, SK-043, SK-047; `syllabus-progression.md` (DOK, ngưỡng đạt); Duy giao 22/12

## Mục tiêu
Bé trả lời đủ các dạng câu hỏi bằng chuột, ngón tay hoặc bàn phím, được gợi ý khi sai, và xem lại ba ý chính cuối bài.

## Phạm vi
**Được sửa:** `apps/web/src/features/quiz/**` (gồm `register.ts`, `recap/`), test của phần đó.

- **Khung câu hỏi** cho cả Khởi động và Quiz: câu hỏi, hình, nút nghe, nút gợi ý, phần thân theo dạng, tờ phản hồi, nút tiếp. Tham chiếu `DiscovererQuestionStep.swift`, `ExplorerQuestionStep.swift`, `IPadQuizParts.swift`, `ExplorerHint.swift`.
- **Thân câu theo dạng:** `single_choice` (chữ, hình, hoặc cả hai), `true_false` (có câu Na và thường), `multi_choice`, `fill_blank_bank` (`FillBlankSentence.swift`), `order_sequence` (`ExplorerOrderSequence.swift`), `picture_bar_chart`. Dạng `arrange_board` do SK-206 đăng ký.
- **Luật theo nhóm tuổi**, lấy từ `lesson-engine`, không viết lại trong màn:
  - Explorer: không hiện số câu đúng, không điểm; im 8 giây thì đọc lại câu hỏi và gợi ý một lần; sai lần một thì đáp án đúng nhún nhẹ; hết lượt thì đáp án đúng nâng lên, bé chạm để đi tiếp.
  - Discoverer, Scientist: nút gợi ý, phản hồi in ra chữ, sai thì thử lại theo số lượt; mở gợi ý không đổi điểm.
- **Bàn phím:** phím số 1–6 hoặc mũi tên để chọn, Enter để trả lời, phím mũi tên và Enter để xếp thứ tự; focus vào tờ phản hồi khi nó hiện và quay về đúng chỗ khi đóng.
- **Trình đọc màn hình:** nhóm lựa chọn là radio hoặc checkbox thật; kết quả đúng/sai đọc qua vùng `aria-live`; biểu đồ cột có bảng số thay thế.
- **Tổng kết** (`RecapStep.swift`, `LessonRecap.swift`): trang ba ý chính có hình, đọc nối tiếp; trang ý sai → ý đúng, từ mới, câu "I can…".
- Canvas: `Discoverer-{Warmup,Quiz,QuizFill,QuizMyth}`, `Explorer-{Quiz,Quiz-Hint,QuizTF}`, `Scientist-Quiz`, `iPad-{Warmup,Quiz,QuizResult,Recap}-*`.

## Ngoài phạm vi
Câu hỏi mở của Scientist (SK-210), Thưởng (SK-207), sửa chữ câu hỏi (SK-191 và content-editor), đổi luật chấm.

## Tiêu chí nghiệm thu
- [ ] Mỗi dạng câu có một bài mẫu và một test Playwright: đúng ngay, sai rồi đúng, hết lượt; điểm bằng kết quả `scoreItem`.
- [ ] Mọi câu Khởi động và Quiz của 228 bài vẽ được, trừ 2 câu `arrange_board` khi SK-206 chưa xong; script in số câu theo dạng và 0 lỗi console.
- [ ] Explorer: không có chữ số điểm nào trên màn câu hỏi và Tổng kết; gợi ý khi im 8 giây chạy đúng một lần (test bằng đồng hồ giả).
- [ ] Discoverer: nút gợi ý hiện gợi ý, `hint_used` được ghi, điểm không đổi.
- [ ] Thứ tự lựa chọn giống nhau khi tải lại trang giữa câu; đúng/sai và cột biểu đồ không bị xáo.
- [ ] Làm trọn 6 câu Quiz chỉ bằng bàn phím; axe không báo lỗi mức nghiêm trọng ở mỗi dạng.
- [ ] Vùng chạm đo được ít nhất 72 / 56 / 48 px theo nhóm tuổi ở 390 px; 1280 × 640 thấy đủ câu hỏi, lựa chọn và nút chính với bài mẫu chữ dài nhất.
- [ ] Vào Tổng kết thì lượt làm bài được lưu một lần duy nhất (tải lại trang không tạo thêm).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard Quiz. Song song SK-203, 204, 206. Chưa có âm thanh thật thì dùng bản câm của SK-200.

## Quyết định đã ghi
- (22/12, pm) Gộp Khởi động vào đây (đề xuất đầu để ở SK-204) vì cùng một màn câu hỏi.

## Câu hỏi còn mở
Không.

## Thảo luận
