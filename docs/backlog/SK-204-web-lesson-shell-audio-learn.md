# SK-204 · Web: khung bài học, âm thanh, màn Học

Trạng thái: done (còn ô 5: chạy thật một bài trên Safari, chờ Duy) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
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
- [x] Mở thẳng `/lesson?id=…` trong tab mới (Chrome với chính sách chặn tự phát): không phát tiếng, không lỗi console trước khi chạm; chạm nút bắt đầu thì clip đầu chạy.
- [x] Không bao giờ có hai clip kêu cùng lúc: test bấm nhanh 10 lần vào các nút nghe, sang trang lúc đang đọc.
- [x] Ba chế độ giọng (EN, VI, cả hai) đọc đúng danh sách clip của `lesson-engine`; nút tiếng thứ hai chỉ có ở "cả hai".
- [x] Khoá nghe: nút sang trang mở khi clip kết thúc; chặn file clip (trả 404) thì nút vẫn mở và bài đi tiếp.
- [ ] Ép trình duyệt không nhận Ogg (test giả `canPlayType`) thì tải `.caf`. **Chạy thật một bài trên Safari của máy này** và ghi phiên bản Safari, file đã tải.
- [x] Tải lại trang giữa bài: quay lại đúng bước; trong Học thì về đúng trang nhóm, còn trang "Từ mới", trang cảnh động và trang Đọc thì về trang nhóm gần nhất hoặc đầu bước, như engine và iOS lưu. Thoát rồi vào lại cũng vậy.
- [x] Màn Học của một bài Explorer và một bài Discoverer khớp canvas ở 390 × 844, 820 × 1180, 1280 × 640; nút sang trang luôn thấy.
- [x] Mọi bài Explorer và Discoverer (161 bài) mở được bước Học không lỗi console (script chạy bằng `&step=learn`).
- [x] Giảm chuyển động: lật trang không trượt. Tắt tiếng khi test (`--mute-audio`).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard nút bắt đầu, Học. Mở khoá SK-210, SK-211.

## Quyết định đã ghi
- (22/12, pm) Khởi động chuyển sang SK-205: trên iOS Khởi động và Quiz dùng chung một màn câu hỏi, tách ra hai ticket là viết hai lần.
- (22/12, pm) Web không dò được trình đọc màn hình nên thay luật "VoiceOver bật thì không tự đọc" bằng công tắc Tự đọc, mặc định bật.
- (22/12, phiên chính, tester SK-200 nêu) Tiêu chí tải lại theo đúng những gì iOS lưu; không thêm trường vào `AttemptProgress` vì trường này sẽ đẩy lên `submit_attempts` cùng dạng với iOS, mà đọc lại một trang không mất kết quả nào.
- (22/12, phiên chính) Vỏ bài chỉ vẽ đầu trang và chọn renderer; renderer của bước tự đọc lúc mở và tự vẽ nút đi tiếp, theo quy ước ở đầu `registry.ts` và `web-plan.md` mục 9.
- (22/12, dev) Web Audio, không dùng thẻ `audio`: clip giải mã trước nên nối nhau không hở, một chạm mở khoá cho mọi clip trên iPhone Safari, giải mã được trước khi có cử chỉ. Hệ quả: nút gạt im lặng của iPhone làm tắt tiếng, giống app iOS (`.ambient`).
- (22/12, dev) Màn bắt đầu hiện khi `speech.unlocked` chưa có; bản debug có `&step=` thì bỏ qua (`&start=1` để giữ). Chưa bấm thì chưa ghi bài dở.
- (22/12, dev) Trình duyệt Back trong Chơi về Học (thêm một mục history khi vào Chơi); rời bài dùng `router.replace` để Back không quay lại bài.
- (22/12, dev) "Ví dụ khi không có `fact`": theo iOS, ví dụ được đọc sau câu chính nhưng không in ra màn.
- (22/12, dev) Discoverer "Cả hai" chỉ in câu tiếng Anh (SK-042, theo iOS), dù board web có in tiếng Việt.
- (22/12, dev) Nút sang trang đang khoá dùng `aria-disabled`, không dùng `disabled`: bé bấm vẫn thấy rung.
- (22/12, phiên chính, tester nêu) Tách hai hạn của giọng đọc. Hạn 750 ms chỉ tính từ lúc clip đã tải và giải mã xong tới lúc kêu. Tải có hạn riêng: tổng thời gian chờ tải của một lượt đọc tối đa 5 giây; hết hạn thì clip nào chưa sẵn sàng bị bỏ ngay. Lỗi tải (404, mất mạng) thì bỏ ngay, không chờ hết hạn. Trong lúc chờ tải, nút sang trang vẫn khoá và mốc an toàn của khoá nghe tính thêm phần chờ này (cộng vào `knownDuration` khi gọi engine; không sửa `listen-gate.ts`, trần 25 giây giữ nguyên). Lý do: iOS có file sẵn trong máy nên một hạn là đủ; trên web, mạng chậm hơn 750 ms làm bé chưa biết đọc mất cả trang.
- (22/12, phiên chính) Chuẩn bố cục Học ở 390 × 844 là app iOS đang chạy (sách tranh, `PictureBookParts.swift`), không phải board `Explorer-Learn`, `Discoverer-Learn` vẽ trước đó. Nhãn nhóm ghi một thứ tiếng như iOS.
- (22/12, phiên chính) Tải trước cả hình của trang kế, không chỉ clip.
- (22/12, phiên chính, sửa lỗi A1 của tester vòng 2) Clip tải lỗi muộn cũng tính vào 5 giây chờ chung (`player.ts`); thêm test "files that fail late share the 5 s too". Chạy lại: unit 69/69, `e2e/204/audio` và `e2e/200` 25/25.

## Câu hỏi còn mở
Dùng thẻ `audio` hay Web Audio: dev chọn, ghi lý do. Yêu cầu là không có khoảng lặng nghe thấy được giữa hai clip và mở khoá được bằng một chạm trên iPhone Safari. (Đã chọn Web Audio, xem Quyết định; iPhone thật chưa kiểm.)

## Thảo luận

- (22/12, tester) SK-204: PASS có điều kiện. Đạt 1, 2, 3, 4, 6, 8, 9; để trống 5 và 7. `e2e/204` 23/24 (161 bài, 839 trang Học không lỗi console).
  - Ô 5: `.caf` khi không nhận Ogg đạt; chưa chạy một bài thật trên Safari (không bật tự động hoá Safari).
  - Ô 7: nút đi tiếp luôn thấy, không cuộn ngang ở ba cỡ; bố cục khớp `Web-Learn-1280x640` và `iPad-Learn-Portrait` (khác: board ghi nhãn hai thứ tiếng, web và iOS ghi một). Board điện thoại `Explorer-Learn`, `Discoverer-Learn` là thiết kế trước sách tranh, không so được → pm chốt lấy gì làm chuẩn ở 390.
  - Ca đỏ `audio.spec.ts:58` (khoảng lặng giữa hai clip): không có cặp clip nào nối nhau; cả ca chạy 2,8 s nên nhiều khả năng clip bị bỏ ở mốc 750 ms vì máy đầy swap (suy luận). Ô 4 tick nhờ ba ca chế độ giọng và ca 404.
  - → dev, lỗi: `parts.tsx` `NextButton` đổi `key` khi mở khoá (`held` → `open`) nên nút bị dựng lại, focus bàn phím và trình đọc màn hình rơi về `body`. Test: `e2e/208/sk203-204.spec.ts` (đang `test.fail`).
  - → dev / pm, lỗi: `player.ts` tính 750 ms gồm cả tải file. Clip trả sau 1,2 s: trang Học đầu không đọc gì (bỏ 3/3), mũi tên vẫn mở. Đúng chữ ticket nhưng bé không biết đọc thì mất cả trang. Đề xuất: hạn riêng cho tải (dài hơn) và cho bắt đầu phát. Test đang `test.fail`.
  - Góp ý: mất mạng giữa Học thì hình trang 2–5 không hiện (chưa hứa học offline; có thể tải trước hình trang kế).
  - Việc test: `e2e/200/lesson.spec.ts` nay bấm nút bắt đầu rồi mở từng bước bằng `&step=` (nút Sau/Trước tạm không còn); 14/14. Đã bỏ `e2e/208/contract.spec.ts`: hai tiêu chí tải lại đã sửa trong SK-204 và SK-210.

## Kết quả (22/12, dev)
- `npm run typecheck` qua; `npm test` 57/57; `playwright test e2e/204` 24/24 (Chrome, `--mute-audio`), gồm 161 bài Explorer và Discoverer, 839 trang Học, không lỗi console.
- `e2e/200/lesson.spec.ts` 4 ca đỏ vì mở `/lesson?id=` không có `&step=` nay gặp màn bắt đầu (đúng ticket): tester cập nhật (bấm nút bắt đầu trước). `e2e/208/lessons.spec.ts` 1 ca đỏ: `quiz: no renderer for "arrange_board"`, thuộc SK-206.
- Safari 18.3 (macOS 15.3.1), qua trang thử riêng dùng đúng mã nguồn, gain 0: `canPlayType` Ogg Opus rỗng, tải `.caf`; Web Audio giải mã CAF Opus đúng độ dài; khoảng lặng giữa hai clip 5 và 16 ms. Chrome đo bằng đồng hồ JS: 0 ms (chưa kể khoảng lặng sẵn trong file, khoảng 60 ms đầu và 160 ms cuối).
- **Chưa kiểm:** player thật phát trong Safari sau một chạm thật, và chạy trọn một bài trên Safari (không có quyền điều khiển máy; không chạm thì AudioContext ở `suspended`, clip bị bỏ sau 750 ms và bài vẫn đi tiếp). iPhone, iPad thật; vuốt để lật trang; dải "Bây giờ chưa có mạng" giữa bài.

### Cho các ticket sau
- Gốc của renderer đặt `data-fill="screen"` thì trang cao đúng bằng cửa sổ, nội dung cuộn bên trong.
- Dùng lại `Companion`, `Speakers`, `NextButton`, `FactNote`, `PageDots` ở `features/lesson/parts.tsx`. Test Playwright bấm nút đang khoá cần `click({ force: true })`.
- SK-210: `registry.learn.read_passage` nhận `{block, ctx}`, Scientist không có khoá nghe. SK-211: `motion_scene` nhận `{block, ctx, footer}`, phải vẽ `footer`, tự đọc lời của mình, mũi tên khoá tới khi `sceneOpens`.
- Đầu trang ẩn dải bước ở `recap` và `reward`. Bản debug có `window.__skSpeech` (heard, finished, interrupted, failed, maxPlaying, times).

## Kết quả vòng 2 (22/12, dev)
- Nút đi tiếp là cùng một phần tử trước và sau khi mở (focus giữ nguyên). Lúc mở, một vùng `aria-live="polite"` đọc tên nút bằng chữ có sẵn (`lesson.learn.next_page`, …).
- `player.ts`: chờ file tối đa 5 giây một lượt đọc, 750 ms tính từ lúc clip sẵn sàng, lỗi tải bỏ ngay. `knownDuration` cộng thêm 5 giây.
- Tải trước hình của trang Học kế (trang nhóm và "Từ mới").
- 390 × 844 so với mã iOS (`ExplorerStepHeader`, `ExplorerLearnStep`): khác ở đầu trang. Đã sửa: trên điện thoại, Học chỉ có nút quay lại và các ô bước, không tên bài, không nhãn (tên bài vẫn cho trình đọc màn hình). Thân trang, "Từ mới", thanh trang và nút đã khớp. So bằng đọc mã, chưa chạy simulator.
- `npm test` 68/68; `playwright test e2e/204` 25/25; hai ca `test.fail` của tester báo "Expected to fail, but passed" (tester gỡ `test.fail`).
- Còn hạn chế: trong lúc chờ file, loa và dải "đang nghe" đã sáng (`Speech` không có trạng thái "đang tải", `types.ts` đã khoá).

## Tester vòng 2 (22/12)

- (22/12, tester) SK-204: PASS có điều kiện, commit được. Chạy: `e2e/204` 25/25 (161 bài, 839 trang Học); `e2e/208/sk203-204.spec.ts` + `lessons.spec.ts` 21/21 (bỏ qua các ca "Nguồn hình", "xoá" của SK-203). Đã gỡ hai `test.fail`, cả hai đạt (focus giữ trên nút; mạng chậm 1,2 s nghe đủ 3 clip).
  - Ô 7 tick: 390 × 844 khớp mã iOS (`ExplorerStepHeader`, chip VI `isOffered = false`, `ExplorerLearnStep`), 820 × 1180 và 1280 × 640 nút luôn thấy, không cuộn ngang. So iOS bằng đọc mã, không chạy simulator.
  - Ô 5 để trống: chưa chạy một bài thật trên Safari (chờ Duy).
  - Clip về muộn khi ẩn tab, khi rời bài (file trễ 2,5 s): 0 giọng kêu. Đọc `player.ts`: mọi đường về muộn đều bị chặn bằng `turn`.
  - → dev, lỗi (nhẹ): hạn "tổng chờ tải 5 giây" không tính thời gian của clip **lỗi** muộn. `audio/player.ts:135-141, 188`: `.catch(skip)` không cộng `clock() - since` vào `waited`. Tái hiện bằng `createPlayer` với `load` reject sau 4 s, 3 clip: kết thúc sau 12006 ms (mong đợi ≤ 5000, theo quyết định 22/12).
  - Ngưỡng khoảng lặng 500 ms: với file trên localhost, một clip không được tải trước chỉ trễ vài chục ms nên cả 80 lẫn 500 đều không bắt được. Đã sửa ca `audio.spec.ts:58`: làm trễ mỗi file 700 ms rồi mới bấm bắt đầu; clip không tải trước sẽ hở ≥ 700 ms. Chạy 1/1 đạt, khoảng lặng 0, 0. Số này là giữa sự kiện `ended` và lúc `start`, không gồm khoảng lặng sẵn trong file.
  - Góp ý: một `fetch` treo mãi nằm lại trong cache, không bao giờ được tải lại (`player.ts`, `load`); nên có hạn hủy.
  - Góp ý: mất mạng giữa Học, trang 3–5 không có hình (chỉ trang kế được tải trước, đúng phạm vi đã quyết).

