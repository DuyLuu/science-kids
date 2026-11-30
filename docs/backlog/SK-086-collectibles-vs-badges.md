# SK-086 · Thẻ sưu tầm và huy hiệu: giữ cả hai, gộp, hay mỗi nhóm một?

Trạng thái: todo (sau P2 Explorer → máy thật) · Ngày: 2026-11-30 · Phụ trách: pm (phân tích, đề xuất), designer (màn Bộ thẻ / Huy hiệu), content-editor (chi phí nội dung thẻ), dev (bảng, RPC) · Tester: tester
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

## Câu hỏi cho Duy
1. Chọn A, B, C hay D (PM đề xuất B, dự phòng C).
2. Nếu có huy hiệu: theo 6 mạch hay 15 Big Questions (quyết định mở 8)?
3. Thử thách tuần có trong MVP không (canvas có, PRD không)?
