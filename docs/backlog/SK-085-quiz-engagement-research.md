# SK-085 · Nghiên cứu: quiz giữ hứng thú, bé không bỏ giữa chừng

Trạng thái: todo (sau P2 Explorer → máy thật) · Ngày: 2026-11-30 · Phụ trách: pm (đề xuất), content-editor (nhịp câu theo tuổi), designer (tiến độ nhìn thấy, thưởng giữa chừng), dev (tham số `rules`, đo cục bộ), ios-dev (đọc `AttemptStore`) · Tester: tester
Nguồn: Duy 30/11; [SK-083](SK-083-quiz-engine-plan-check-report.md) (engine), [SK-084](SK-084-explorer-auto-hint-and-correct-option-animation.md) (gợi ý tự động), `docs/learning-philosophy.md`, `docs/quiz-engine-proposal.md`, `docs/quiz-thinking-tools-proposal.md` mục 10 (số việc mỗi câu), `technical-plan.md` B4.4 ("dừng giữa bài": lưu `attempt_id`, mở lại tiếp đúng chỗ, bỏ dở quá 7 ngày thì huỷ), `apps/ios/Packages/SKKit/Sources/LessonPlayer/AttemptStore.swift`.

## Mục tiêu
Bé 5–7 và 7–9 làm hết Khởi động + Quiz 6 câu mà không bỏ giữa chừng, nhờ nhịp câu, phản hồi và tiến độ hợp tuổi; ra bộ tham số cho engine (SK-083) và chỉ số đo được mà không dùng SDK bên thứ ba.

## Hiện trạng (30/11)
- Quiz 6 câu cố định mỗi bài + 3 câu Khởi động; khung 6 vai, `dok_mix`, `first_item_dok` (câu đầu dễ). Lộ trình chủ đề SK-081 lo độ khó tăng **giữa các bài**, chưa có luật nhịp **trong một bài** (ví dụ không để hai câu DOK cao liền nhau).
- Phản hồi ngay sau mỗi câu, giải thích; Explorer gợi ý tự động hai bậc (SK-084), Discoverer nút gợi ý. Explorer không XP (SK-040), Discoverer XP + sao.
- Thoát giữa chừng: `AttemptStore` lưu bước + câu đã trả lời trên máy (`in_progress/<lesson>.json`), mở lại tiếp đúng chỗ, bỏ dở 7 ngày thì huỷ; `history.json` giữ lần làm xong. Chưa đếm "bỏ ở câu nào".
- Tiến độ: thanh bước 4 chặng của bài; trong Quiz có chỉ số câu (cần designer xác nhận cách hiện ở cả hai nhóm).
- Chưa có dữ liệu bé thật (chưa beta).

## Câu hỏi nghiên cứu
1. Độ dài: 6 câu + 3 Khởi động có quá dài cho 5–7 tuổi không (thời gian thật trên máy, đo ở playtest)?
2. Nhịp đúng/sai: tránh bé sai liền ≥ 2 câu (chèn câu dễ, hay gợi ý mạnh hơn ở câu sau)? Đường dễ → khó → dễ trong một bài?
3. Phản hồi và thưởng giữa chừng: dấu tiến độ nhìn thấy (5/6), khen nhỏ giữa quiz, không biến thành loot box hay điểm so sánh.
4. Thoát rồi quay lại: lời mời "làm tiếp" ở Trang chủ; bé quay lại sau bao lâu.
5. Đo tỉ lệ bỏ: đếm cục bộ (bài bắt đầu / bài xong, câu bỏ cuối cùng), gửi lên server dạng tổng hợp theo hồ sơ hay không gửi.

## Phương án đo (dữ liệu trẻ tối thiểu, không SDK bên thứ ba)
| | Cách | Ưu | Nhược |
| --- | --- | --- | --- |
| A | Chỉ trên máy: `AttemptStore` thêm `abandoned_at_step`, màn debug/Góc phụ huynh xem | Không dữ liệu lên server | Không thấy xu hướng nhiều máy |
| B | Ghi vào `lesson_attempts` có sẵn (trạng thái `abandoned`, bước dừng) khi đồng bộ | Dùng bảng sẵn, RLS sẵn; không thêm định danh | Chỉ có ở hồ sơ đã đồng bộ |
| C | Playtest có quan sát (5–8 bé mỗi nhóm, ghi tay) trước beta | Hiểu "vì sao" bỏ | Mẫu nhỏ, tốn công |

**Khuyến nghị PM:** C trước beta (ra tham số ban đầu), B khi beta (không thêm cột định danh, chỉ bước dừng và thời lượng). A làm luôn vì rẻ, phục vụ playtest.

## Đầu ra mong đợi
- Đề xuất tham số `rules` (đ): `quiz_length` theo nhóm, luật nhịp trong bài (ví dụ `max_consecutive_hard`), khi nào gợi ý mạnh hơn sau chuỗi sai, dấu tiến độ, lời mời làm tiếp. Mỗi tham số ghi nguồn (nghiên cứu, playtest) và giá trị (đ).
- Bảng chỉ số: tỉ lệ làm xong Quiz, câu bỏ nhiều nhất, thời gian mỗi câu theo nhóm tuổi.

## Ngoài phạm vi
Code engine (SK-083); bảng xếp hạng; SDK analytics; đổi số câu của bài đã soạn trước khi Duy chốt.

## Tiêu chí nghiệm thu
- [ ] Ticket có tóm tắt nguồn (ít nhất 3 nguồn về độ dài/nhịp quiz cho trẻ 5–9, ghi link) và hiện trạng app (đọc `AttemptStore`, đếm bước, câu).
- [ ] Bảng tham số đề xuất cho SK-083, mỗi dòng có giá trị (đ), lý do, cách kiểm bằng vector.
- [ ] Kế hoạch playtest (C): số bé, kịch bản, chỉ số, mẫu ghi; không thu dữ liệu nhận dạng trẻ.
- [ ] Phương án đo (A/B) ghi rõ trường nào, ở đâu, RLS; tester xác nhận không thêm dữ liệu cá nhân.
- [ ] Duy chọn tham số và phương án đo.

## Đề xuất PM (01/12/2026, chế độ tự chạy)
Tham số ban đầu (đ = đề xuất, chưa có dữ liệu bé thật; sống trong `content/rules.json` khi SK-083 làm `quiz check`):

| Tham số | Explorer | Discoverer | Scientist | Lý do | Kiểm |
| --- | --- | --- | --- | --- | --- |
| `quiz_length` | 6 (giữ) | 6 | 6 (+ 1 câu mở, SK-101) | Không đổi bài đã soạn trước khi có playtest | `validate` đếm |
| `max_consecutive_hard` (DOK ≥ 2 liền nhau) | 1 | 2 | 2 | Bé nhỏ dễ nản khi khó liền | cảnh báo `quiz_hard_run` (dev) |
| `first_item_dok` | 1 | 1 | 1 | Đã có | có |
| `last_item_easy` (câu 6 không là câu khó nhất) | có | có | không | Kết thúc bằng thành công | cảnh báo |
| Gợi ý mạnh hơn sau 2 câu sai liền | bậc 2 SK-084 ngay câu kế | nút gợi ý nháy nhẹ | như Discoverer | Tránh chuỗi sai | vector `hint_escalate` (tester) |
| Dấu tiến độ trong Quiz | chấm tròn n/6 | "Câu n/6" | như Discoverer | Thấy còn bao xa | UI test |
| Lời mời làm tiếp ở Trang chủ | thẻ "Học tiếp" mở đúng bước dở | như Explorer | như Explorer | Đã có `AttemptStore` | UI test |

Đo: **phương án A làm luôn** (trên máy, `AttemptStore` thêm `abandoned_at_step` + thời lượng, hiện ở Góc phụ huynh, không gửi đi). B (gửi số tổng hợp lên server) và playtest C cần Duy: `docs/cho-duy.md` mục 5.
*(pm 13/12)* Ticket con không còn chờ SK-083 (SK-083 lùi; các tham số dưới đây là cảnh báo `validate` và đo trên máy, không cần planner). Số đề xuất: **SK-174**, pm viết khi tới lượt, sau SK-173. Ticket con khi tới lượt (P4): dev (`quiz_hard_run`, `last_item_easy` cảnh báo, vector `hint_escalate`), ios-dev (đo A, dấu tiến độ nếu thiếu). Nguồn nghiên cứu (tiêu chí 1) PM bổ sung khi có agent web.
*(pm 13/12, đã viết [SK-174](SK-174-validate-quiz-pacing-warnings.md))* SK-174 chỉ làm hai cảnh báo validate, mặc định tắt. Lý do: `max_consecutive_hard` và `last_item_easy` (đổi tên thành `last_item_not_hardest`) mâu thuẫn với luật "quiz xếp dễ → khó" ở `syllabus-progression.md` mục 7; riêng Explorer 3·3·0 thì không có cách xếp nào đạt. `hint_escalate` và đo A tách ra, chờ Duy: `cho-duy.md` mục 5 (c), (d). Ghi chú "A làm luôn" ở trên không còn đúng.

## Phụ thuộc · Câu hỏi cho Duy
- Phụ thuộc: SK-083 (nơi tham số sống), SK-084 (gợi ý). Sau P2.
- Cho Duy: (1) Có đo bỏ dở lên server (B) ở beta không, hay chỉ trên máy (A)? (2) Có playtest có quan sát trước beta không, ai tổ chức? (3) Quiz Explorer có được ngắn hơn 6 câu không (ảnh hưởng khung 6 vai)?
