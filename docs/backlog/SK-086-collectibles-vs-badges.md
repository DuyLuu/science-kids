# SK-086 · Thẻ sưu tầm và huy hiệu: giữ cả hai, gộp, hay mỗi nhóm một?

Trạng thái: done-chờ-commit (01/12/2026; Duy xem lại khi tiện) · Ngày: 2026-11-30, cập nhật 2026-12-01 · Phụ trách: pm (phân tích, đề xuất), designer (màn Bộ thẻ / Huy hiệu), content-editor (chi phí nội dung thẻ), dev (bảng, RPC) · Tester: tester
Nguồn: Duy 30/11; `prd.md` mục 3 (persona Discoverer: "Quiz, điểm, huy hiệu, streak"), mục 5 ("Gamification: sao, streak, huy hiệu theo Big Questions"), mục 8 màn 6; `technical-plan.md` dòng 49, 103, 125 (canvas thêm XP, thẻ sưu tầm, thử thách tuần — "Duy cần xác nhận phạm vi MVP"), B5 (`cms_collectibles`, `cms_badges`, `child_collectibles`, `child_badges`, `weekly_challenges`), quyết định mở 8 và 13; canvas Discoverer 17 màn (Thưởng, Bộ thẻ); gói hiện có bộ thẻ theo chủ đề (`collectible.set.*`, ví dụ `solar_system`, `ocean`, `rivers_lakes`).

## Mục tiêu
Chốt hệ thưởng dài hạn cho MVP: một hay hai hệ (thẻ sưu tầm, huy hiệu), cho từng nhóm tuổi, để bé hiểu ngay mình được gì, nội dung không phải soạn hai lần, và vẫn giữ luật "thưởng nỗ lực, không xếp hạng, không loot box".

## Hiện trạng (30/11)
- **Thẻ sưu tầm**: đã có trong nội dung (mỗi bài một thẻ ở `## Thưởng`, bộ thẻ theo chủ đề), app có màn Thưởng và Bộ thẻ; bảng `child_collectibles` có ở kế hoạch.
- **Huy hiệu**: có ở PRD và bảng `cms_badges`/`child_badges` (kế hoạch), quy tắc chưa chốt (theo 15 Big Questions hay 6 mạch — quyết định mở 8); chưa có nội dung, chưa có màn trong app (cần designer xác nhận canvas).
- Sao (3 mức đề xuất), chuỗi ngày, XP (chỉ Discoverer; Explorer không XP từ SK-040), thử thách tuần (canvas).

## Phân tích
| Tiêu chí | Thẻ sưu tầm | Huy hiệu |
| --- | --- | --- |
| Thưởng cho | Học xong một bài (nỗ lực ngắn) | Mốc dài: hết một mạch/Big Question, chuỗi ngày |
| Bé 5–7 hiểu | Dễ: một con vật/vật thật có ảnh, nghe tên | Khó: biểu tượng trừu tượng, cần đọc |
| Bé 7–9 hiểu | Dễ; có `fact` để đọc | Được; thích "sưu tập đủ" |
| Chi phí nội dung | Cao: mỗi bài một ảnh + câu `fact` EN/VI + clip (đã làm cho bài hiện có) | Thấp: vài chục biểu tượng + luật |
| Trùng chức năng | Bộ thẻ đủ một chủ đề ≈ huy hiệu chủ đề | Huy hiệu chủ đề ≈ hoàn thành bộ thẻ |

## Phương án
| | Mô tả | Ưu | Nhược |
| --- | --- | --- | --- |
| A | Giữ cả hai như PRD + canvas | Đủ tầng thưởng ngắn/dài | Hai màn, hai luật; bé nhỏ dễ rối; thêm việc cho mốc 16/1 |
| B | Chỉ thẻ sưu tầm; "đủ bộ" là mốc dài (khung vàng cho bộ đủ) | Một hệ, đã có nội dung; dễ cho 5–7 | Mất mốc ngoài chủ đề (chuỗi ngày, mạch) |
| C | Thẻ cho mọi nhóm; huy hiệu chỉ Discoverer+ cho mốc dài không theo chủ đề (chuỗi ngày, mạch) | Hợp tuổi; huy hiệu ít, rẻ | Hai hệ ở Discoverer, cần luật rõ để không trùng "đủ bộ" |
| D | Chỉ huy hiệu, bỏ thẻ | Rẻ nhất về sau | Bỏ phần đã làm, mất động lực chính của pilot (technical-plan QĐ 13) |

**Khuyến nghị PM:** **B cho MVP** (Explorer và Discoverer), huy hiệu lùi sau beta; nếu Duy muốn mốc dài ngay thì **C** với huy hiệu chỉ cho chuỗi ngày và mạch, không có huy hiệu chủ đề (để không trùng "đủ bộ"). Lý do: thẻ đã có nội dung và màn, bé 5–7 hiểu thẻ hơn biểu tượng, mốc 16/1 không đủ thời gian cho hệ thứ hai.

## Tiêu chí nghiệm thu
- [ ] Ticket có bảng hiện trạng đối chiếu canvas (designer xác nhận màn Huy hiệu có hay không) và nội dung (đếm thẻ đã soạn theo nhóm).
- [ ] Duy chọn phương án; PM sửa `prd.md` mục 5, 8, `technical-plan.md` (dòng 49, 125, QĐ 8, 13, bảng B5, sprint S5) cho khớp, ghi ngày.
- [ ] Nếu bỏ/lùi huy hiệu: ticket con cho dev (bảng không tạo ở MVP) và designer (màn 6 đổi tên/nội dung).

## Ngoài phạm vi
Code; soạn thẻ mới; luật XP, sao.

## Quyết định PM (01/12/2026, chế độ tự chạy; Duy xem lại khi tiện, `docs/cho-duy.md` mục 11)
Phát hiện khi rà: tab Huy hiệu **đã có trong app từ SK-035** (`BadgesTab`, `StrandBadge` trong `ContentKit`): mỗi mạch một huy hiệu, tiến độ tính từ chủ đề đã xong, cộng tổng sao và chuỗi ngày. Không cần nội dung soạn thêm, không cần bảng `cms_badges`/`child_badges`. Bảng phân tích trên tính "chi phí huy hiệu" như phải làm mới, nên phương án B (bỏ huy hiệu) nay là **gỡ một tính năng đang chạy**.

**Chốt: phương án C' = giữ hiện trạng, đóng băng phạm vi.**
1. Thẻ sưu tầm: thưởng chính cho mọi nhóm (mỗi bài một thẻ, bộ đủ = mốc chủ đề). Không đổi.
2. Huy hiệu: chỉ là huy hiệu **mạch** tính tự động từ tiến độ (như SK-035), cho Explorer, Discoverer, Scientist. **Không** thêm huy hiệu chủ đề (trùng "đủ bộ thẻ"), không huy hiệu Big Questions, không nội dung huy hiệu riêng.
3. Thử thách tuần: **ngoài MVP** (không có trong PRD; canvas giữ làm ý tưởng).
4. Server: huy hiệu tính lại từ `lesson_attempts`/tiến độ, không tạo bảng `cms_badges`, `child_badges`, `weekly_challenges` ở MVP.
5. Explorer (5–7): tab Huy hiệu phải đọc to tên mạch khi chạm (bé chưa đọc). Giao designer + ios-dev kiểm trong SK-112 mục E (Bộ sưu tập iPad); nếu chưa đọc to thì thêm vào mục E.
Lý do: không thêm việc cho mốc nội dung; không gỡ thứ đang chạy; giữ luật thưởng nỗ lực, không xếp hạng, không loot box.

Việc kéo theo: PM sửa `prd.md` mục 5 và 8, `technical-plan.md` (B5 bỏ ba bảng ở MVP, QĐ mở 8 chốt "6 mạch", QĐ 13) — **đã làm 01/12/2026**, xem dưới.

## Quyết định đã ghi (01/12/2026)
- C' như trên. Tại mọi chỗ sửa có ghi "(đổi 01/12/2026, SK-086)" hoặc "Chốt 01/12/2026, SK-086".
- Luật giữ nguyên: thưởng cho nỗ lực, không xếp hạng giữa trẻ, không loot box. Huy hiệu mạch chỉ đo tiến độ của chính bé.
- Tiêu chí nghiệm thu 1 (bảng đối chiếu canvas/đếm thẻ): thay bằng phát hiện "tab Huy hiệu đã chạy từ SK-035"; không cần designer xác nhận màn mới vì không thêm màn.
- Tiêu chí 3 (ticket con): không cần ticket dev, vì `child_badges`/`weekly_challenges` chưa được tạo (SK-021 để ngoài phạm vi); không cần ticket designer, màn Huy hiệu giữ. Việc đọc to tên mạch cho Explorer nằm ở SK-112 mục E.

## File đã sửa (01/12/2026)
- `prd.md`: mục 3 (persona Discoverer, cột "Tính năng chính": thử thách tuần ngoài MVP), mục 5 (dòng Gamification), mục 8 (màn 6 Huy hiệu & tiến độ: bỏ tiến độ Big Questions, huy hiệu 6 mạch, Explorer đọc to).
- `technical-plan.md`: A2 (Discoverer), A3 (Gamification), A5 (huy hiệu 6 mạch chốt), A8 (hai gạch đầu dòng gamification, huy hiệu), B4.1 (`reward` không có huy hiệu), B5.2 (`cms_badges` bỏ ở MVP), B5.3 (`child_badges`, `weekly_challenges` không tạo ở MVP), B5.5 (`submit_attempts`, `get_home` bỏ huy hiệu ghi và thử thách tuần), B16 sprint S5, B18 QĐ 8 và 13.
- `docs/autopilot.md`: dòng #9 cập nhật trạng thái.

## Câu hỏi cho Duy (đã chốt thay ở trên, giữ để tra)
1. Chọn A, B, C hay D (PM đề xuất B, dự phòng C).
2. Nếu có huy hiệu: theo 6 mạch hay 15 Big Questions (quyết định mở 8)?
3. Thử thách tuần có trong MVP không (canvas có, PRD không)?
