# SK-211 · Web: cảnh động giải thích khái niệm

Trạng thái: done (23/12, tester PASS có điều kiện, ba lỗi đã sửa) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [SK-188](SK-188-motion-scene-pilot.md) mục "Hợp đồng `motion_scene`"; [SK-189](SK-189-motion-scene-followups.md); [web-plan.md](../web-plan.md) mục 6; Duy giao 22/12

## Mục tiêu
Ba cảnh tuần trăng, tiếng vọng và sét chạy trên web giống app: bé đoán trước, xem, và kéo thanh để tự khám phá.

## Phạm vi
**Được sửa:** `apps/web/src/features/scene/**` (gồm `register.ts`), test của phần đó.

- **Tính cảnh** thuần TS, tách khỏi phần vẽ, theo `SceneEngine.swift`, `ScenePlayback.swift`, `SceneDriver.swift`: nội suy keyframe (`linear`, `ease_in`, `ease_out`, `ease_in_out`, `hold`), quỹ đạo, `run_seconds` mặc định 3 và tối đa 4.
- **Vẽ** khung 360 × 300 đơn vị, co theo bề rộng: ảnh, `lit_disc`, `wave_ring` (mặt nạ theo ảnh nền phủ khung), `glow_dots` (cùng dãy số với iOS), nhãn EN/VI. Hình lạ thì bỏ lớp đó.
- **Luồng** (`ScenePage.swift`; canvas `Discoverer-Scene`): câu đoán trước không tính điểm → chạy từng mốc kèm lời đọc → thanh kéo và nút từng bước. Nút sang trang mở khi đã đoán và tới mốc cuối.
- Thanh kéo là `input type="range"` thật, có nhãn và `alt` của mốc hiện tại; mũi tên trái/phải nhảy mốc.
- Giảm chuyển động: không tự chạy, mỗi mốc hiện ngay trạng thái cuối. Ẩn tab thì dừng.

## Ngoài phạm vi
Cảnh mới, sửa hợp đồng hay dữ liệu cảnh, Lottie, Rive, WebGL.

## Tiêu chí nghiệm thu
- [x] Hàm tính cảnh khớp số trong test Swift của cảnh (chép bảng số sang test TS, ghi tên file nguồn), gồm 3 chấm đầu của `glow_dots`.
- [x] Ba bài `he-mat-troi/04`, `am-thanh-quanh-ta/07`, `thoi-tiet-va-thien-tai/02`: ảnh chụp web ở từng mốc so với `content/.build/scene-review.html` (hoặc bản dựng lại bằng `tools/content-cli/scripts/scene-review`), tester duyệt bằng mắt, không lệch lớp hay mất nhãn.
- [x] Đoán sai vẫn đi tiếp được, điểm và sao không đổi.
- [x] Chạy hết cảnh bằng chuột, chạm và bàn phím; giảm chuyển động không có khung hình nào tự chạy.
- [x] Lời đọc và mốc hình khớp nhau: mốc sau không chạy khi lời mốc trước chưa xong; clip lỗi thì cảnh vẫn đi tiếp.
- [x] Ở 1280 × 640 thấy cùng lúc cảnh, lời giải thích và thanh kéo.

## Phụ thuộc
SK-204 (màn Học chừa chỗ trang cảnh, âm thanh).

## Quyết định đã ghi
- (22/12, pm) Tách khỏi SK-204: chỉ 3 bài dùng, hợp đồng riêng và dày; làm sau không chặn 158 bài Explorer và Discoverer còn lại.
- (23/12, dev) Vẽ bằng một `svg` `viewBox 360 × 300`, không dùng canvas: co theo cỡ mà không phải giải mã lại ảnh, test đọc được từng lớp. Ảnh tải xong mới vẽ lớp (như iOS), nên không có ô ảnh vỡ. Mặt nạ sóng: alpha ảnh nền qua `feComponentTransfer` 10 bậc, chỉ bậc từ 0,9 là giấy.
- (23/12, dev) Phần tính (`engine.ts`), trạng thái chạy (`playback.ts`) và phần gắn lời đọc với đồng hồ (`driver.ts`) không đụng React, DOM; `node --test` chạy được. Số lấy từ `SceneEngineTests.swift`; ba cảnh mẫu đọc từ `apps/ios/TestContent/discoverer/fixture-discoverer-scene` (chỉ đọc).
- (23/12, dev) Khác iOS: (a) lời đang đọc bị tắt từ ngoài (ẩn tab) thì cảnh dừng, bấm Chạy đọc lại câu đó rồi mới đi tiếp; (b) nút nghe lại làm cảnh đợi clip nghe lại xong; (c) không có nhánh VoiceOver (web không biết trình đọc màn hình có bật), mọi mốc có clip đều phát; (d) thanh kéo là `input range` của trình duyệt, kéo dọc để cuộn trang nhờ `touch-action: pan-y`, không có luật "6 pt mới quyết hướng"; (e) mép tờ rách và hình con triện dùng token web.
- (23/12, dev) Bàn phím: trên thanh kéo, mũi tên, PageUp/Down nhảy mốc, Home/End tới mốc đầu, cuối. Giữ Enter hay Space chỉ tính một lần; cú bấm thứ hai của bấm đúp bị bỏ. Sau khi đoán, tiêu điểm chuyển sang nút Chạy.
- (23/12, dev) Bố cục: dưới 1024 một cột, hàng nút trang dính đáy; từ 1024 cảnh và thanh kéo bên trái, lời và nút bên phải (spec web 1.2). Điện thoại thu cảnh còn tối đa `max(264px, (100dvh − 590px) × 1,2)`, mốc cuối 264px, để ở 390 × 844 thấy ◀ Chạy ▶ mà không cuộn. Cửa sổ thấp hơn 640 (và ≥ 744, hoặc thấp hơn 480) thì cả trang cuộn; CSS của cảnh mở `overflow` của khung Học bằng `:global([data-page='scene'] > div):has(> .root)`.
- (23/12, dev) Không thêm chữ mới: dùng khoá `lesson.scene.*` của iOS, `strings.json` để trống.

## Câu hỏi còn mở
Không.

## Thảo luận
- **→ tester / người giữ `e2e/204` (dev, 23/12):** `e2e/204/all-lessons.spec.ts` sẽ đỏ ở 3 bài có cảnh: từ ticket này trang cảnh được vẽ và mũi tên khoá tới khi đoán và tới mốc cuối, còn test chỉ bấm "trang tiếp". Đề xuất: khi `[data-page="scene"]` thì bấm một `[data-option]`, rồi `locator('input[type="range"]').press('End')`. Tôi không sửa (ngoài vùng) và chưa chạy file đó.
- **→ phiên chính, `features/lesson/parts.tsx` (dev, 23/12):** mũi tên đang khoá ở trang cảnh vẫn hiện hình loa và đọc cho trình đọc màn hình "đang nghe" (`lesson.learn.listening`, `lesson.learn.locked_hint`). iOS hiện ổ khoá với `lesson.scene.locked`, `lesson.scene.locked_hint` (khoá đã có). Đề xuất `NextButton` nhận thêm lý do khoá và `learn.tsx` truyền `scene`.
- **→ phiên chính, `packages/lesson-engine/src/session/content.ts` (dev, 23/12):** engine nhận mọi `motion_scene`, kể cả `version` lớn hơn 1; iOS bỏ qua block đó. Đề xuất chỉ đưa vào `content.scenes` khi `version === 1` và có mốc, còn lại ghi `skipped`. Hiện cả ba cảnh đều version 1.
- **→ designer (dev, 23/12):** ở 390 × 844 cảnh còn khoảng 304px (board 350px) vì header và hàng nút trang của web cao hơn; nhãn trong cảnh còn khoảng 9px. Nếu muốn giữ 350px thì phải chấp nhận cuộn để thấy ◀ Chạy ▶.
- **(23/12, phiên chính) Đã xử lý bốn mục trên và thêm một mục về bố cục:**
  (1) `e2e/204/all-lessons.spec.ts` đoán và xem hết cảnh rồi mới sang trang: 161 bài, 842 trang Học, 3 cảnh.
  (2) `features/lesson/parts.tsx`, `features/learn/learn.tsx`: nút đang khoá ở trang cảnh hiện ổ khoá, đọc `lesson.scene.locked` và `lesson.scene.locked_hint` như iOS.
  (3) `packages/lesson-engine/src/session/content.ts`: `isScenePlayable` theo `MotionScene.isPlayable` của iOS (version, trục, khung, mốc, số lựa chọn); cảnh không chạy được thì bỏ trang đó, bài vẫn học tiếp. Thêm 1 test bảy trường hợp.
  (4) Chữ nhãn trong cảnh: 13 đơn vị dưới 744px (khoảng 11px ở 390 × 844), 17 đơn vị khi điện thoại nằm ngang. Giữ cảnh 304px ở 390 × 844 để thấy nút Chạy.
  (5) Điện thoại nằm ngang (rộng dưới 1024, cao dưới 480): cảnh và thanh kéo bên trái, lời và nút bên phải. Trước đó cảnh chiếm hết màn, bé bấm Chạy thì không thấy cảnh. Test mới ở 844 × 390, 932 × 430, 740 × 360.
  Chạy: `e2e/211` + `e2e/204` 50/50, `npm test` web 113/113, engine 299/299, typecheck hai nơi đạt.
- **(23/12, tester) Kết luận: PASS có điều kiện.** Sáu tiêu chí đạt. Không có lỗi chặn. Điều kiện để commit: sửa L1 (nhỏ); L2, L3 có thể làm trong ticket hoặc ghi việc tiếp.
  **Đã chạy:** `e2e/211` + `e2e/204` 50/50 (7,3 phút); `npm test` web 113/113; engine 299/299; `tsc` web đạt. Biên dịch nguồn Swift (`ContentModel/*.swift`, trừ `ReportIndex`) thành chương trình đối chiếu: 644.038 giá trị (1001 điểm `t` mỗi cảnh, mọi lớp, quỹ đạo, `lit_disc`, `glow_dots`) và 26.898 bước playback ngẫu nhiên, lệch 0. Ảnh 16 mốc ở 820 × 1180 đặt cạnh `scene-review.html` (lời và lớp của trang này khớp gói hiện tại): không lệch lớp, không mất nhãn, sóng cắt đúng theo tờ nền. Ba chế độ ngôn ngữ × 9 cỡ (cả 200%) × ba bài: không cuộn ngang, nhãn không đè nhau, không cắt chữ. axe không có lỗi ở đoán, chạy, giải thích. Không lúc nào quá một nguồn âm; lùi trang, thoát bài giữa lúc đọc thì im. Trang Học thường của Explorer, Discoverer vẫn hiện loa và dải nghe.
  **L1 · lỗi (vừa) · mọi cỡ.** Bấm hoặc chạm ▶ liên tiếp nhanh thì mất lượt. Tái hiện: đoán xong, bấm ▶ 5 lần cách nhau 150 ms: chỉ tới mốc 2/6 (mong đợi 6/6, như iOS mỗi lần một mốc); chạm 4 lần trên cảm ứng giả lập: tới mốc 3/6 (mong đợi 5/6). Áp cho cả ◀ và Chạy/Dừng. Nguyên nhân: `once()` trong `scene-page.tsx` bỏ mọi cú có `event.detail > 1`, không riêng cú thứ hai của bấm đúp. Test đỏ: hai test "dồn" trong `e2e/211/tester.spec.ts`.
  **L2 · lỗi (tiềm ẩn, chưa lộ với ba bài) · `canvas.tsx`.** Lớp không ghi `color`/`dark_color` (schema cho phép) thì web tô `giay_lom`; iOS mặc định `giay`, `glow_dots` là `vang_hoe`, mặt tối `cham_deep` (`MotionScene.swift` `colorKey`, `darkColorKey`). Riêng `lit_disc` thiếu cả hai thì sáng và tối cùng màu, không thấy pha trăng. Tìm ra bằng đọc mã.
  **L3 · lỗi (nhẹ) · 390 × 844 chữ 200%.** Khác iOS mà chưa nêu: iOS ghim cảnh, chỉ cuộn phần dưới (SK-189 mục 2); web cuộn cả cột. Đo ở `bilingual`: vừa bấm Chạy, cảnh còn thấy 51% (trăng), 36% (tiếng vọng), 79% (sét); ở màn giải thích cả ba chế độ còn 0–42%, bé không thấy cảnh và lời giải thích cùng lúc. Test đỏ: "ngôn ngữ bilingual". Chữ thường thì đạt.
  **Góp ý.** (a) Sau khi đoán, tiêu điểm ở nút Chạy; bấm ← thì lật về trang trước (4 → 3) chứ không lùi mốc. (b) Thanh kéo `step="any"`: trình đọc màn hình vuốt tăng giảm sẽ không nhảy theo mốc như iOS (suy từ mã, chưa thử). (c) `engine.ts` còn `isPlayable` (`version === 1`) không nơi nào trong app dùng, khác `isScenePlayable`. (d) 740 × 360: khung tiêu điểm của thanh kéo đè lên dòng tiếng Việt của tên trục.
  **Chỗ khác iOS dev đã nêu (a)–(e):** chấp nhận được. **Giống iOS, không tính lỗi:** ở mốc cuối nút chính ghi "Play" và chạy lại từ đầu (đang đọc nốt thì ghi "Pause"); xem lần hai nút sang trang vẫn mở; rời trang giữa chừng rồi vào lại thì cảnh về đầu, không tự chạy; tải lại trang thì về trang nhóm, phải đoán lại.
  **Bản xuất tĩnh:** chỉ đọc mã, không thấy chỗ nào của ticket phụ thuộc cờ debug ngoài `data-*` cho test; chưa build. **Chưa kiểm:** Safari, Firefox, máy cảm ứng thật, trình đọc màn hình thật, nghe tiếng thật.
  **Ghi chú về `tester.spec.ts`:** ba test đỏ ở trên là cố ý để tái hiện L1, L3. Lần chạy đầu hai test "mốc cuối" và "đổi trang" quá giờ do lỗi của test (thời hạn 30 giây, sai bộ chọn nút thoát); đã sửa, phần còn thiếu (thoát bài, tải lại) chạy bằng test riêng, đạt; hai test đó chưa chạy lại trọn ở bản cuối.
- **(23/12, phiên chính) Vòng 2, sửa theo báo cáo của tester:**
  (L1) Mỗi cú bấm ◀ ▶ Chạy đều được tính, kể cả bấm dồn; chỉ bỏ cú thứ hai của bấm đúp bắt đầu từ thẻ lựa chọn. Thay quyết định "cú bấm thứ hai của bấm đúp bị bỏ" ở trên.
  (L2) Màu mặc định theo hợp đồng: `giay`, riêng `glow_dots` là `vang_hoe`, mặt tối `cham_deep`.
  (L3) Bố cục một cột ghim cảnh ở mép trên, lời và nút cuộn bên dưới; có test ở chữ 100% và 200%.
  Góp ý: ← → trên các nút của cảnh nhảy mốc, không lật trang; bỏ `isPlayable` thừa ở `engine.ts`; 740 × 360 viền tiêu điểm nằm ở tay nắm nên không đè tên trục. Còn để SK-208: bước nhảy của thanh kéo khi dùng trình đọc màn hình.
  Chạy: `e2e/211` + `e2e/204/learn` 55/55 (gồm ba test tester để đỏ), web 113/113, engine 299/299.
