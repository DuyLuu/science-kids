# SK-165 · Đa dạng dạng Chơi Explorer (ưu tiên Cây quanh em, Thời tiết, Lớn lên)

Trạng thái: todo · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, chọn bài) → content-editor ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester
Nguồn: `docs/autopilot.md` dòng A5b; quyết định bước 0 [SK-164](SK-164-explorer-debt-after-review.md) (nhận nợ `topic_play_*`, mở ticket riêng); bảng `topic_play_*` mười chủ đề ở Thảo luận SK-164 (dev số trước, mục 3); `docs/learning-philosophy.md` 6.6; `content/TEMPLATE.md`.

## Mục tiêu
Bé Explorer (5–7 tuổi) không phải chơi phân loại giỏ gần như mọi bài: đổi một số bài phân loại sang dạng xếp (`arrange_board` `row`/`cycle`/`axis`) ở những bài có thứ tự, chu kỳ hay trục thật, để mỗi chủ đề có nhiều dạng Chơi hơn và ít lặp liền nhau.

## Bối cảnh (số máy trên HEAD sau SK-163, ghi ở SK-164)
- 64 bài Explorer: phân loại giỏ (`sort_into_groups`/`one_group`) **53 bài (83%)**, `arrange_board` 11 bài (17%).
- **9/10 chủ đề có dưới 3 dạng Chơi** (chỉ *Gọi tên và nhóm động vật* đủ 3); `topic_play_repeat` 38 lặp liền nhau, `topic_play_variety` 9 cảnh báo. Bốn chủ đề thuần một dạng: *Sinh vật sống ở đâu?*, *Những nơi sống trên Trái Đất*, *Cơ thể của em*, *Núi, sông và biển*.
- Engine đã có `row`, `cycle`, `axis`: đổi một bài là đổi `type:` Chơi + lời + ảnh thẻ của bài đó, không phải sửa app. Nhưng bài phải có thứ tự, chu kỳ hay trục thật.

## Phạm vi
- Ưu tiên theo đề xuất dev SK-164: `cay-quanh-em` (07 hay 05 có thể thành `row` hay `cycle` ra hoa → quả), `thoi-tiet-va-cac-mua` (đã có 2 AB), `lon-len`.
- Bước 0: pm cùng content-editor chọn bài đổi (mỗi bài ghi lý do có thứ tự/chu kỳ/trục thật), designer liệt kê ảnh thẻ cần; chưa sửa.
- Mỗi bài đổi: khối Chơi mới, lời mascot, ảnh thẻ (CC0/PD/CC BY hoặc giấy cắt style E), `_topic.md` khối `## Lộ trình`; câu Quiz dựa vào Chơi kiểm lại K10.
- Pipeline như lô soi: `validate`, `images check`, `tts` EN + VI một bản `run-vi.sh`, `build` 6 bước; một lượt iPhone 16.

## Ngoài phạm vi
- Dạng Chơi mới mà engine chưa có (cần sửa app): ticket riêng.
- Chủ đề thuần phân loại (`sv`, `noi`, `ct`, `nui`) nếu không có bài nào có thứ tự thật: ghi lý do, không ép.
- Đổi thứ tự/tên/số bài; Discoverer, Scientist.

## Tiêu chí nghiệm thu
- [ ] Bước 0: Thảo luận có bảng bài đổi (chủ đề · bài · dạng cũ → mới · thứ tự/chu kỳ/trục thật là gì) và pm chốt ở Quyết định.
- [ ] `validate` Explorer: `topic_play_variety` ở ba chủ đề `cay`, `tt`, `lon` = 0 (mỗi chủ đề ≥ 3 dạng) hoặc có lý do pm nhận; `topic_play_repeat` toàn Explorer giảm so 38 (dán số trước → sau); 0 lỗi toàn kho.
- [ ] Mỗi bài đổi: tester chấm đủ K1–K16 và chơi trọn tới Thưởng trên iPhone 16 (UI test mới), lời mascot không cắt chữ VI.
- [ ] Lượt iPhone 16 chạy lại quét SK161/162/163 EveryLessonOpensItsPlay (`SK161ExplorerE1UITests`, `SK162ExplorerE2UITests`, `SK163ExplorerE3UITests` `…EveryE{1,2,3}LessonOpensItsPlay`) xanh, `grep moves=1` = 0; kèm xem `lon-len/02` `q2_calf` trong app (nợ SK-164, Quyết định (b), (d)).
- [ ] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E; `images check` `twice_in_run` 0, `option_and_card` 0.
- [ ] Một bản `run-vi.sh` có dòng PID; sáu bước build exit 0; ghi hash gói trước → sau.
- [ ] Commit một lần, message có `SK-165`; không push.

## Phụ thuộc
- SK-164 commit trước (số trước đo trên HEAD sau commit đó).
- Không chạy `build`/`tts` khi ios-dev đang build hay tester đang test; một simulator iPhone 16.

## Quyết định đã ghi
- (pm 11/12) Mở ticket riêng thay vì đổi Chơi ở SK-164. Lý do: đổi Chơi là dựng lại màn (lời, ảnh thẻ, test), SK-164 là nợ nhẹ; cả hai mã `topic_play_*` là `warning`, không chặn phát hành.

## Nợ không chặn (từ SK-164)
- Khoảng trống ~57 pt giữa bong bóng mascot và miệng giỏ ở màn phân loại một giỏ: `gap` 12 + `openTop` 22 của canvas + vành nắp giỏ (ios-dev đo, SK-164 "ios-dev sửa vòng 2"). Không thuộc SK-165; nếu muốn giảm thì giao designer xem lại `openTop` trên canvas `Explorer-Play-OneBasket` (ghi ở `autopilot.md` A5). Không sửa trong ticket này trừ khi bài đổi sang `arrange_board` cần.

## Câu hỏi còn mở
- (→ content-editor) Bài nào trong `cay`, `tt`, `lon` có thứ tự/chu kỳ/trục thật để đổi?
- (→ designer) Ảnh thẻ xếp cần thêm bao nhiêu?

## Thảo luận
