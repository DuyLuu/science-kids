# SK-204 · Web: khung bài học, âm thanh, màn Học

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 3, 6; spec SK-202; SK-042, SK-070, SK-091; Duy giao 22/12

## Mục tiêu
Bé bấm một nút là vào bài, giọng đọc tự chạy từ đó, và lật từng trang Học như sách tranh.

## Phạm vi
**Được sửa:** `apps/web/src/features/lesson/**` trừ `registry.ts`, `apps/web/src/features/learn/**`, `apps/web/src/audio/**` trừ `types.ts`, test của các phần đó.

- **Khung bài** (`LessonPlayerView.swift`): tải bài, tạo hoặc mở lại phiên học, vẽ bước hiện tại qua registry, đầu trang (quay lại, tên chủ đề, bài x/y, dải bước), lưu sau mỗi thay đổi, thoát giữa chừng thì giữ bài dở, nút Back của trình duyệt hoạt động như nút quay lại. Giữ tham số debug `&step=` của SK-200.
- **Nút bắt đầu:** trang chưa có cử chỉ nào thì hiện màn bắt đầu (tên bài, ảnh bìa, một nút lớn); chạm nút gọi `speech.unlock()` rồi vào bước. Từ `/home` hoặc `/topic` bấm vào bài đã là cử chỉ thì vào thẳng nếu trình duyệt cho phát.
- **Âm thanh thật** (theo `SpeechPlayer.swift`): một giọng tại một thời điểm; nghe theo danh sách clip; "cả hai" chỉ tự đọc EN, VI ở nút nhỏ; tải trước clip bước này và bước kế; `.ogg` khi `canPlayType` nhận, không thì `.caf`; clip không bắt đầu sau 750 ms hoặc lỗi thì bỏ qua, chữ vẫn còn và bài đi tiếp; ẩn tab hoặc rời bài thì dừng. Công tắc Tự đọc tắt thì chỉ đọc khi bấm. Câu giao diện lấy ở `ui-voice`.
- **Khoá nghe** (`LearnListenGate.swift`): Explorer, Discoverer chỉ mở nút sang trang khi nghe hết giọng đầu, có mốc an toàn; Scientist không khoá. Không phát được tiếng (chưa mở, tắt Tự đọc, lỗi) thì nút mở ngay.
- **Học** (`ExplorerLearnStep.swift`, `PictureBookParts.swift`; canvas `Explorer-Learn`, `Discoverer-Learn`, `iPad-Learn-*`): `explore_groups` từng trang một nhóm (ảnh, tên, câu chính, "Bé có biết?", ví dụ khi không có `fact`), `word_list`. Phím mũi tên lật trang, chạm ảnh hoặc chữ để nghe lại.
- Bài có `read_passage` (Scientist) thì cả bước Học giao cho `registry.learn.read_passage` (SK-210); chưa có thì hiện trang giữ chỗ.
- Chừa chỗ cho trang cảnh động đứng sau nhóm `after_group`: gọi `registry.learn.motion_scene` nếu có (SK-211), không có thì bỏ trang.

## Ngoài phạm vi
Khởi động, Quiz, Tổng kết (SK-205), Chơi (SK-206), Thưởng (SK-207), Đọc và các bước riêng của Scientist (SK-210), cảnh động (SK-211).

## Tiêu chí nghiệm thu
- [ ] Mở thẳng `/lesson?id=…` trong tab mới (Chrome với chính sách chặn tự phát): không phát tiếng, không lỗi console trước khi chạm; chạm nút bắt đầu thì clip đầu chạy.
- [ ] Không bao giờ có hai clip kêu cùng lúc: test bấm nhanh 10 lần vào các nút nghe, sang trang lúc đang đọc.
- [ ] Ba chế độ giọng (EN, VI, cả hai) đọc đúng danh sách clip của `lesson-engine`; nút tiếng thứ hai chỉ có ở "cả hai".
- [ ] Khoá nghe: nút sang trang mở khi clip kết thúc; chặn file clip (trả 404) thì nút vẫn mở và bài đi tiếp.
- [ ] Ép trình duyệt không nhận Ogg (test giả `canPlayType`) thì tải `.caf`. **Chạy thật một bài trên Safari của máy này** và ghi phiên bản Safari, file đã tải.
- [ ] Tải lại trang giữa bài: quay lại đúng bước; trong Học thì về đúng trang nhóm, còn trang "Từ mới", trang cảnh động và trang Đọc thì về trang nhóm gần nhất hoặc đầu bước, như engine và iOS lưu. Thoát rồi vào lại cũng vậy.
- [ ] Màn Học của một bài Explorer và một bài Discoverer khớp canvas ở 390 × 844, 820 × 1180, 1280 × 640; nút sang trang luôn thấy.
- [ ] Mọi bài Explorer và Discoverer (161 bài) mở được bước Học không lỗi console (script chạy bằng `&step=learn`).
- [ ] Giảm chuyển động: lật trang không trượt. Tắt tiếng khi test (`--mute-audio`).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard nút bắt đầu, Học. Mở khoá SK-210, SK-211.

## Quyết định đã ghi
- (22/12, pm) Khởi động chuyển sang SK-205: trên iOS Khởi động và Quiz dùng chung một màn câu hỏi, tách ra hai ticket là viết hai lần.
- (22/12, pm) Web không dò được trình đọc màn hình nên thay luật "VoiceOver bật thì không tự đọc" bằng công tắc Tự đọc, mặc định bật.
- (22/12, phiên chính, tester SK-200 nêu) Tiêu chí tải lại theo đúng những gì iOS lưu; không thêm trường vào `AttemptProgress` vì trường này sẽ đẩy lên `submit_attempts` cùng dạng với iOS, mà đọc lại một trang không mất kết quả nào.
- (22/12, phiên chính) Vỏ bài chỉ vẽ đầu trang và chọn renderer; renderer của bước tự đọc lúc mở và tự vẽ nút đi tiếp, theo quy ước ở đầu `registry.ts` và `web-plan.md` mục 9.

## Câu hỏi còn mở
Dùng thẻ `audio` hay Web Audio: dev chọn, ghi lý do. Yêu cầu là không có khoảng lặng nghe thấy được giữa hai clip và mở khoá được bằng một chạm trên iPhone Safari.

## Thảo luận
