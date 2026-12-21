# SK-189 · Việc còn lại sau cảnh động SK-188

Trạng thái: done (21/12, tester PASS có điều kiện vòng 1) · Ngày: 2026-12-21 · Phụ trách: ios-dev, dev, designer · Tester: tester
Nguồn: [SK-188](SK-188-motion-scene-pilot.md), mục "Tester vòng 2 (21/12)", "Tester vòng 3 (21/12)", "Nghiệm thu".

## Mục tiêu
Đóng các việc không chặn mà tester ghi khi nghiệm thu SK-188, để cảnh động vững trước khi làm thêm cảnh.

## Phạm vi
1. (dev, designer) Ghi quy ước "lớp đầu là ảnh phủ cả khung; `wave_ring` chỉ vẽ trên phần giấy theo alpha ảnh đó" vào hợp đồng `motion_scene` và Spec hình; `validate` cảnh báo khi cảnh có `wave_ring` mà lớp đầu không phủ khung.
2. (designer, ios-dev, content-editor) Nhãn "From above / We see" của cảnh trăng bị cuộn khỏi khung khi tờ giải thích đoán sai dài trên màn 844 pt. Chọn: rút `explanation_wrong`, ghim phần cảnh, hoặc chấp nhận; ghi lý do.
3. (ios-dev) UI test đoán sai khi bật Giảm chuyển động (trang nhảy tới tờ giải thích, không hoạt ảnh).
4. (ios-dev) UI test vuốt đổi trang ở trang Học thường liền sau trang cảnh (vuốt trang không hỏng ngoài trang cảnh).
5. (ios-dev) Ghi vào hướng dẫn chạy test: scheme `SKKit-Package` lỗi nội bộ Xcode (exit 134); unit `MotionSceneSessionTests` chạy bằng `-only-testing:LessonPlayerTests/...` qua scheme app.
6. (dev) `test:audio` 17/20 trên máy tester, 20/20 trên máy dev (`audio-opus.test.ts`, MD5 PCM mẫu vi): ghi phiên bản `opusenc`/`ffmpeg` vào log test, ghim bản hoặc cập nhật mẫu. Có từ trước SK-188.
7. (tester) Kiểm tay VoiceOver vuốt tăng/giảm trên khung cảnh và thanh kéo; iPad khi `cho-duy.md` mục 17 có trả lời.

## Ngoài phạm vi
Cảnh mới, Explorer/Scientist, Android, playtest với trẻ (Duy sắp xếp, `cho-duy.md` mục 5), build `--split` (làm ở lần build phát hành).

## Tiêu chí nghiệm thu
- [ ] Hợp đồng và Spec hình có quy ước mặt nạ; `validate` trên fixture có `wave_ring` mà lớp đầu không phủ khung → cảnh báo có mã riêng.
- [ ] Quyết định về nhãn trăng ghi trong ticket; nếu sửa, ảnh mốc cuối đoán sai trên iPhone 16 thấy cả nhãn lẫn chữ giải thích.
- [ ] Hai UI test mới (mục 3, 4) xanh trên iPhone 16, tắt tiếng.
- [ ] Hướng dẫn chạy test có hai ghi chú mục 5.
- [ ] `test:audio` cho cùng kết quả trên hai máy, hoặc ghi rõ phiên bản và lý do lệch.
- [ ] Kết quả kiểm tay VoiceOver ghi trong ticket.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-188 (commit cùng ngày).
- **Quyết định (ios-dev, 21/12) · mục 2: ghim cảnh khi trang phải cuộn, không rút chữ, không co cảnh dưới 180 pt.** Ở bố cục cuộn của trang cảnh trên điện thoại (chỉ dùng khi ngay cả cảnh 180 pt cũng không vừa: tờ giải thích dài, chữ lớn), dải "Em đoán" và khung cảnh 180 pt đứng yên ở trên; chỉ phần dưới (hàng trục, thanh kéo, ◀ ▶, phụ đề hoặc tờ giải thích) cuộn, và khi tờ giải thích hiện thì phần đó tự cuộn tới tờ (như quyết định 51 của SK-188, Giảm chuyển động thì nhảy không hoạt ảnh). Lý do: lời giải thích nói về chính hình ("We see more or less of the lit half"), bé cần thấy hình, nhãn "From above / We see" và lời cùng lúc; rút `explanation_wrong` chỉ chữa một cảnh và cảnh mới dài hơn sẽ lặp lại lỗi; co cảnh dưới 180 pt thì nhãn 11 u còn khoảng 6 pt, không đọc được (designer chốt 180 là tối thiểu). Không cuộn lồng: trang có một `ScrollView` duy nhất. Bố cục vừa màn (mặc định, đang chạy) không đổi gì. Đổi lại: ở bài 04 gói thật, đoán sai, mốc cuối, phần cuộn đi 25 pt nên dòng EN của nhãn trục ("One trip, about a month") và bộ đếm "6/6" khuất dưới mép khung, còn dòng VI; ở mốc này hai thứ đó không cần để hiểu, kéo phần dưới xuống là thấy. Ảnh: `/private/tmp/claude-501/s/950871985066/scratchpad/shots-sk189/sk189-real-moon-wrong-reduce-last.png`.
- **Quyết định (ios-dev, 21/12) · mục 3, 4: test.** Mục 3 dùng gói thật (bài 04 trăng, đoán sai dài nhất) vì chỉ ở đó trang phải cuộn; fixture không có audio nên tờ ngắn hơn và vừa màn. "Không hoạt ảnh" kiểm bằng khung tờ giải thích không đổi qua 7 lần nhìn trong 1,5 s (từ 0,2 s sau khi tờ hiện); "trang tới tờ" = tờ trọn trong màn mà không vuốt tay lần nào. Mục 4 dùng fixture (trang cảnh = trang 4/6): vuốt trên câu hỏi, trên cảnh, trên phụ đề không đổi trang và không đổi `t`; trang 5 (Học thường liền sau) vuốt lùi về trang cảnh, vuốt tới sang trang 6.
- **Quyết định (ios-dev, 21/12) · kiểm tờ giải thích chặt hơn.** `explanationReadable` (dùng cho mọi lượt đoán ở mốc cuối, fixture và gói thật) nay đòi thêm: khung cảnh trọn trong màn và nằm trên tờ giải thích (tờ không cuộn chui dưới cảnh, cảnh không cuộn khỏi đỉnh), và trả số lần phải vuốt tay.
- Quyết định (dev, 21/12) mục 1: `validate` thêm mã `scene_wave_ring_no_backdrop` (cảnh báo cả validate lẫn build, không chặn): cảnh có lớp primitive `wave_ring` mà lớp hình đầu tiên (bỏ qua nhãn) không phải `image` phủ khung (x = frame.width/2, y = frame.height/2, w và h >= frame, dung sai 0.5 u, đọc giá trị tĩnh của lớp). Chỉ cảnh báo vì ảnh có thể đang chờ; con trỏ trỏ vào lớp wave_ring đầu tiên. Mô tả quy ước nằm trong `packages/content-schema/schema/block.schema.json` (SceneLayer.shape và motion_scene). Chạy `validate` trên he-mat-troi/04, am-thanh-quanh-ta/07, thoi-tiet-va-thien-tai/02: không có cảnh báo mới.
- Quyết định (dev, 21/12) mục 6: lệch 17/20 là 3 test so MD5 PCM giải mã với mẫu Duy (chỉ mẫu vi). MD5 đó phụ thuộc phiên bản libopus trong ffmpeg và bộ giải AAC của afconvert (macOS); máy dev: ffmpeg 7.1.1, macOS 15.3.1, 20/20. Test giờ in phiên bản công cụ vào log và: MD5 bằng nhau thì qua; lệch thì so PCM cùng độ dài và sai số RMS tương đối < 5% (khác bitrate 16k/20k cho 14.8%, nên ngưỡng vẫn bắt được đổi tham số). Thời lượng vẫn so chặt. Tôi không tái hiện được 17/20 trên máy này; nếu máy tester vẫn đỏ thì log `# tools:` và `# mẫu n: MD5 PCM lệch ... %` cho biết phiên bản và độ lệch thật.

## Đề xuất cho pm (dev, 21/12)
→ pm: thêm vào hợp đồng SK-188 mục 5 và vào "Spec hình" câu sau: "Lớp hình đầu tiên của cảnh (không tính nhãn) là ảnh phủ cả khung 360×300 (x 180, y 150, w 360, h 300). `wave_ring` chỉ vẽ trên phần giấy của ảnh đó (alpha ≥ 0.9) và bị cắt theo khung bo góc 6 u; nếu cảnh có `wave_ring` mà lớp đầu không phủ khung thì `content-cli validate` cảnh báo `scene_wave_ring_no_backdrop`."
→ designer: Spec hình của cảnh có `wave_ring` (design/illustrations/motion-scene) cần ghi cùng câu trên: ảnh nền phủ khung là lớp đầu, phần trong suốt của nó là chỗ sóng không được vẽ.

## Thảo luận
- **pm ← dev (21/12):** đã chép câu quy ước vào SK-188 hợp đồng mục 2 (`wave_ring`) và Spec hình cảnh 2 (thay câu "không cần kẹp" cũ). Spec hình của designer chỉ sống trong ticket SK-188 (`design/illustrations/motion-scene` chỉ có script và `spec.json`), nên không cần sửa thêm file của designer.
- **→ content-editor (ios-dev, 21/12):** không cần rút `explanation_wrong` của cảnh trăng; trang ghim cảnh nên lời dài vẫn đọc trọn cùng hình. Nếu sau này muốn tờ vừa màn không cuộn ở 844 pt Song ngữ thì mốc là EN ≤ 3 dòng và VI ≤ 3 dòng ở cột ~250 pt (bản hiện tại EN 4 + VI 4), không bắt buộc.
- **→ designer (ios-dev, 21/12):** ở bố cục ghim (chỉ khi trang phải cuộn), mốc cuối đoán sai của trăng giấu dòng EN của nhãn trục và "6/6" dưới mép khung (ảnh ở Quyết định). Nếu muốn gọn hơn: ẩn hàng trục khi tờ giải thích mở ở bố cục ghim (khi đó bài 04 vừa không cần cuộn). Tôi chưa làm vì đổi spec "Trạng thái giải thích"; bạn chọn thì tôi làm.

### ios-dev (21/12): mục 2, 3, 4, 5
- **Mục 2** `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ScenePage.swift`: bố cục cuộn của điện thoại thành `pinnedSceneColumn` (dải đoán + cảnh 180 pt ghim, phần dưới trong `ScrollView` có `ScrollViewReader` tự cuộn tới tờ). iPad không đổi.
- **Mục 3** `SK188RealPackScenesUITests.testMoonWrongReduceMotion`: Giảm chuyển động, đoán sai; sau 3 s `t=0.00 cue=0 playing=0`, nút "Next step"; mốc cuối: tờ không di chuyển, trọn trong màn, 0 lần vuốt tay, cảnh trọn trên tờ, tên cảnh có hai nhãn.
- **Mục 4** `SK188MotionSceneUITests.testSK189SwipeTurnsPagesAroundTheScene`.
- **Mục 5** `apps/ios/README.md` mục "Build và test": `-only-testing:LessonPlayerTests/MotionSceneSessionTests` qua scheme app (ghi `ScienceKidsTests/...` thì chạy 0 test), scheme `SKKit-Package` lỗi nội bộ Xcode exit 134, phần chạy trên Mac dùng `SKKIT_PORTABLE=1 swift test`.
- **Kết quả (một lượt, iPhone 16 `3E0435D8…` iOS 18.3, VOLUME_DOWN ×20 sau khi boot, UI test tắt tiếng qua `SKApp.make()`):** `build-for-testing` generic simulator **TEST BUILD SUCCEEDED** (`apps/ios/build/sk189-bft.log`); `xcodebuild test-without-building` `SK188MotionSceneUITests` + `SK188RealPackScenesUITests` (gói thật `content/.build/pack`) + `LessonPlayerTests/MotionSceneSessionTests`: **31/31 xanh** (UI 15 = fixture 8 + gói thật 7, unit 16), 754 s, **TEST EXECUTE SUCCEEDED** (`apps/ios/build/sk189-iosdev.log`, `sk189-iosdev.xcresult`); `SKKIT_PORTABLE=1 swift test` **297/297 xanh** (`apps/ios/build/sk189-swifttest.log`). Simulator đã tắt (0 máy bật).
- Ảnh: `/private/tmp/claude-501/s/950871985066/scratchpad/shots-sk189/` (`sk189-real-moon-wrong-reduce-last.png` nhãn + tờ trọn; `sk188-real-moon-last-readable.png` cùng mốc ở lượt gói thật thường; `sk189-swipe-back-to-scene.png`, `sk189-swipe-forward-after-scene.png`; các ảnh `sk188-*` còn lại của lượt này).
- **Cho tester:** đọc diff `ScenePage.swift` (bố cục ghim chỉ ở nhánh cuộn); kiểm tay XXXL trên trang cảnh (phần dưới cuộn trong khoảng còn lại dưới cảnh 180 pt; `testSK188FitsAndLargeText` xanh); iPad chưa kiểm thật (không đổi mã iPad); VoiceOver thật vẫn ở mục 7.

## Tester (21/12)

**Kết luận: PASS có điều kiện (1 vòng).** Điều kiện: mục 7 (VoiceOver thật) chưa kiểm tay, chờ máy thật/Duy; không tính là FAIL. Tester không chạy simulator (luật một lượt test mỗi ticket), đọc log và ảnh của ios-dev.

| Tiêu chí | Kết quả | Bằng chứng |
| --- | --- | --- |
| 1. Quy ước mặt nạ trong hợp đồng + Spec hình; validate cảnh báo mã riêng | Đạt | SK-188 dòng 194, 398, 911 có câu quy ước; `block.schema.json` mô tả ở `SceneLayer.shape` và `MotionScene`; `scene-rules.ts` thêm `scene_wave_ring_no_backdrop` (warning); test `scene.test.ts` phủ: đúng im, ảnh to hơn khung im, nhãn không tính lớp đầu, wave_ring trước ảnh, ảnh nhỏ, lệch tâm, lớp đầu là primitive → cảnh báo đúng con trỏ. `validate` he-mat-troi (0 lỗi, 19 cảnh báo), am-thanh-quanh-ta (0 lỗi, 16), thoi-tiet-va-thien-tai (0 lỗi, 18): 0 dòng `scene_wave_ring_no_backdrop` cả ba. |
| 2. Quyết định nhãn trăng; ảnh mốc cuối thấy nhãn lẫn chữ giải thích | Đạt | Quyết định ghim cảnh ghi ở trên. Ảnh `sk189-real-moon-wrong-reduce-last.png` (iPhone 16, đoán sai, Giảm chuyển động): "From above / We see", EN + VI của tờ giải thích đều trọn trong màn. Đúng như ios-dev ghi: dòng EN của nhãn trục và "6/6" khuất, chấp nhận được. |
| 3. UI test đoán sai + Giảm chuyển động | Đạt | Log `sk189-iosdev.log`: `testMoonWrongReduceMotion` passed (41.8 s). |
| 4. UI test vuốt đổi trang quanh trang cảnh | Đạt | `testSK189SwipeTurnsPagesAroundTheScene` passed (48.4 s). Cả lượt: `Executed 8 tests` (fixture) + `Executed 7 tests` (gói thật) = 15, 0 failures; unit `Test run with 16 tests passed` (`MotionSceneSessionTests`) → 31/31, `TEST EXECUTE SUCCEEDED`. `SKKIT_PORTABLE=1 swift test` `sk189-swifttest.log`: `Test run with 297 tests passed`. |
| 5. README có hai ghi chú | Đạt | `apps/ios/README.md` +9 dòng: `-only-testing:LessonPlayerTests/...` qua scheme app (ghi `ScienceKidsTests/` chạy 0 test), `SKKit-Package` lỗi exit 134, dùng `SKKIT_PORTABLE=1 swift test`. |
| 6. `test:audio` hai máy | Đạt có ghi chú | Máy tester: `npm run test:audio` 20/20 xanh (trước đây 17/20), dòng `# tools: ffmpeg version 7.1.1 ... \| macOS 15.3.1` có in. Tức cùng phiên bản với máy dev nên chưa chứng minh được nhánh nới 5% trên máy khác; nhánh đó chưa được chạy thật (không mẫu nào lệch MD5 trên máy này). |
| 7. VoiceOver thật bằng tay | Chưa kiểm tay | Chờ máy thật/Duy; iPad chờ `cho-duy.md` mục 17. Không phải FAIL. |

Số tự chạy: `packages/content-schema` `npm test` 240/240; `tools/content-cli` `npm test` 901/901 (không kể audio) + `test:audio` 20/20.

### Review diff
- `ScenePage.swift` 206-241 (`pinnedSceneColumn`): chỉ là nhánh thứ hai của `ViewThatFits`, nên bố cục vừa màn (`sceneColumn`) và iPad (`phoneSceneBody` chỉ dùng ở điện thoại, dòng 61) không đổi. Một `ScrollView` duy nhất, không cuộn lồng. Giảm chuyển động: `showExplanation` dùng `MotionPolicy.animation(..., reduced:)` nên nhảy không hoạt ảnh, đúng. Không lỗi logic tìm thấy.
- `scene-rules.ts`: không thấy dương tính giả trên 3 chủ đề thật. Âm tính giả (góp ý, không chặn): chỉ đọc giá trị tĩnh của lớp đầu, nên ảnh nền bị track `x/y/w/h` dời đi vẫn qua; `wave_ring` mà `kind` khác `primitive` không bị xét. Có thể bỏ qua vì chỉ là cảnh báo.
- `audio-opus.test.ts` (góp ý, không chặn): ngưỡng 5% hợp lý (đổi bitrate 16k/20k lệch 14.8%). Nhưng nếu `ffmpeg` không chạy được thì `decodedMd5` trả chuỗi rỗng cho cả hai (bằng nhau, qua) và `pcm()` trả mảng rỗng (sai số 0, qua): test xanh giả khi thiếu ffmpeg. Nên thêm kiểm `ffmpeg -version` thành công hoặc `a.length > 0`. Việc của dev.
- Chưa tìm thấy lỗi chặn hay lỗi.

## Nghiệm thu (pm, 21/12)
- Đạt 6/7 tiêu chí; mục 7 (VoiceOver thật, iPad) chưa kiểm tay, chuyển sang playtest/máy thật của Duy (`cho-duy.md` mục 5, 17), không chặn.
- Góp ý audio của tester đã sửa trước commit: `audio-opus.test.ts` đòi MD5 không rỗng (ffmpeg giải mã được) và PCM không rỗng; chạy lại `test:audio` 20/20, `npm test` 901/901.
- Việc nhỏ để lại, không mở ticket: ẩn hàng trục khi tờ giải thích mở (câu hỏi ios-dev → designer ở Thảo luận), `scene_wave_ring_no_backdrop` chưa xét track dời ảnh nền. Gom vào lần làm cảnh mới.
