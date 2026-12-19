# SK-187 · Hai UI test chụp ảnh có tiền đề cũ, một test chập chờn

Trạng thái: done (19/12: tester PASS có điều kiện, 1 vòng, không lỗi; nhánh chạm lại của A2Lesson.next chưa chạy lần nào, lượt đầy đủ kế tiếp grep log "A2Lesson.next: the result sheet"; góp ý không chặn: SK047 thêm assert cứng 14 chủ đề đều có bài) · Ngày: 2026-12-18 · Phụ trách: ios-dev · Tester: tester
Nguồn: lượt `xcodebuild test` đầy đủ của SK-186 (18/12, có `TEST_RUNNER_SK_SHOT_DIR`, log `apps/ios/build/sk186-test.log`), mục "Kết quả tester" trong [SK-186](SK-186-pre-existing-red-ui-tests.md).

## Mục tiêu
Lượt đầy đủ có bật chụp ảnh cũng xanh, và không còn test chập chờn.

## Phạm vi
- `SK047FlowUITests.testSK062RunThrough`:
  - Chỉ chạy khi có `SK_SHOT_DIR`.
  - Tiền đề cũ: coi chủ đề Discoverer #11–#14 còn "Sắp có", trong khi các chủ đề này đã có bài.
- `SK061SkyRunUITests.testSkyTopicRun`:
  - Chỉ chạy khi có `SK_SHOT_DIR`.
  - Tiền đề cũ: coi bài chủ đề Bầu trời không có phần Chơi, trong khi bài đã có Chơi.
- `SK109 testLesson3RebuiltAxisToReward`:
  - Đỏ 1 lần ở lượt SK-186 ("no button lesson.tf.true after 20 s", lúc màn đang ở câu single_choice w1).
  - Lượt SK-185 pass; tester chạy lại riêng cũng pass.
  - Cần tìm chỗ chờ chưa chắc (đáp án hay chuyển câu) và làm cho test chờ đúng.

## Tiêu chí nghiệm thu
- [ ] Hai test chụp ảnh xanh khi chạy có `SK_SHOT_DIR`, sau khi đổi tiền đề theo nội dung hiện tại mà vẫn giữ ý định kiểm.
- [ ] SK109 chạy 3 lần liền xanh. Mỗi lần chỉ chạy riêng test đó, trên iPhone 16, tắt tiếng.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Không cần Duy.

### Quyết định đã ghi (ios-dev 19/12)
1. **`testSK062RunThrough`: tiền đề đọc từ gói, không fixture.** Gói 18/12 có đủ bài cho cả 14 chủ đề Discoverer (97 bài; #11–#14 có 9 · 8 · 7 · 6 bài), nên không còn chủ đề "Sắp có" nào để chụp. Luật vẫn giữ nhưng đọc từ gói thay cho con số viết cứng: một trạm ghi "Sắp có" đúng khi chủ đề không có bài nào trong gói (`Pack.lessons(ofTopic:)`), và mọi bài của mọi chủ đề có bài là một hàng chơi được, không hàng "Sắp có" (số mong đợi = số bài trong gói, thay cho 67). Vòng mở chủ đề chạy cả 14 chủ đề thay cho #1–#10; `openTopicOnMap` vuốt tối đa 20 lần (7 xuống rồi 13 lên) để tới #11–#14 ở cuối bản đồ. Không dựng fixture "Sắp có" trong `TestContent` vì test này kiểm bản đồ thật trên gói thật, còn luật "Sắp có" (trạm và từng bài `comingSoon` khi chủ đề chưa có bài) đã có unit test trên dữ liệu mẫu (`Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift`); chọn cách đơn giản nhất.
2. **`testSkyTopicRun`: chơi Chơi theo gói.** Bài 3 *Mặt Trời mọc, Mặt Trời lặn* nay có `arrange_board` (`row`, xếp một ngày: sunrise · noon · streetlights) và bài 2 *Ngày và đêm* có hai giỏ (`sort_into_groups`). Test thêm bước Chơi đọc loại và thẻ từ gói (`arrangeCards`, `sortCards`; bàn xếp bằng `PlayDrag.arrangeAll`, giỏ bằng `PlayDrag.sortAll`), chụp `08-play-start` / `08-play-done` (bài 3), `18-lesson2-play-start`, rồi `19-lesson2-quiz` sau khi chờ quiz. Bài nào mất Chơi trong gói thì test lại kiểm "Học → quiz" như cũ.
3. **SK109 `testLesson3RebuiltAxisToReward`: chạm bị mất, sửa ở helper chờ, không sửa app.** Bằng chứng trong `apps/ios/build/sk186-test.xcresult` (video, sự kiện chạm, cây UI lúc fail): đáp án w1 đã ăn (ô `w1_fur_fat` có dấu tích, tờ kết quả "Yes. Thick fur…" hiện từ giây ~4,5); `A2Lesson.next` chạm `lesson.result.next` lúc ~6,0 s tại (196,5; 777,5), đúng tâm nút (khung 20,745,353×65), nút enabled và hittable; sau đó màn không đổi trong 20 s. Vậy không phải "đáp án chưa ăn" hay "chuyển câu chậm" mà là một lần chạm tổng hợp của XCUITest không tới action của `Button` (app không có cổng nào chặn: `ArrowButton` → `session.advance` đồng bộ, không `disabled`/`allowsHitTesting`). Sửa `A2Lesson.next` (`ScienceKidsUITests/LessonFixture.swift`): sau khi chạm thì chờ tờ kết quả biến mất (bước sau không có tờ kết quả tới khi được trả lời); còn trên màn sau 3 s mà nút vẫn hittable thì chạm lại, tối đa 2 lần, mỗi lần chỉ khi tờ vẫn còn, nên không thể nhảy qua bước. Helper này dùng chung cho mọi test Discoverer/Scientist qua `A2Lesson.next`, nên các test khác cũng hết loại chập chờn này.


### Kết quả ios-dev (19/12, iPhone 16 `3E0435D8…`, tắt tiếng, một lượt mỗi lệnh)
- `build-for-testing` (generic iOS Simulator, DerivedData `build/DerivedData-sk186`): TEST BUILD SUCCEEDED, `apps/ios/build/sk187-build.log`.
- Hai test chụp ảnh (`TEST_RUNNER_SK_SHOT_DIR=apps/ios/build/sk187-shots`): 2/2 pass. `testSK062RunThrough` 326 s ("playable: 97 of 97 in 14 topics"), `testSkyTopicRun` 180 s. Log `apps/ios/build/sk187-shots.log`, xcresult `sk187-shots.xcresult`, ảnh trong `apps/ios/build/sk187-shots/`.
- SK109 `testLesson3RebuiltAxisToReward`, `-test-iterations 3`: 3/3 pass (110 s, 107 s, 107 s). Log `apps/ios/build/sk187-sk109.log`, xcresult `sk187-sk109.xcresult`. Trong 3 lượt này nhánh chạm lại của `A2Lesson.next` không lần nào chạy (không có dòng log "tap 2"), tức chưa tái hiện được lần chạm mất; bản sửa chỉ được chứng minh là không làm hỏng luồng thường.
- Không chạy lượt đầy đủ (theo yêu cầu). Tester cần kiểm: lượt đầy đủ kế tiếp có bật `SK_SHOT_DIR` xanh; grep log tìm "A2Lesson.next: the result sheet is still on screen" để biết chạm lại có xảy ra ở đâu.

### Kết quả tester (19/12, 1 vòng) — PASS có điều kiện
Review diff (3 file UI test, không đụng code sản phẩm):
- `A2Lesson.next`: `lesson.result.next` chỉ có ở `DiscovererQuestionStep` (tờ kết quả iPhone) và `IPadQuizParts` (dock iPad), cả hai chỉ dựng sau khi câu được trả lời; bước kế chưa trả lời thì không có nút. `LessonSession.advance` đổi `progress.step` đồng bộ nên tờ cũ biến mất ngay; Tổng kết / Thưởng dùng id khác (`lesson.recap.next`, `lesson.reward.*`), nên bước cuối sang Tổng kết không bị chạm lại nhầm. Giảm chuyển động: không animation, nhánh chạm lại càng không chạy. Kết luận: không thấy đường nhảy bước trong điều kiện thường.
- Rủi ro còn lại (góp ý, không chặn): nếu máy rất chậm và tờ cũ còn trong cây UI > 3 s dù chạm đầu đã ăn, lần chạm thứ 2 có thể gọi `advance` lần nữa. Xác suất thấp; nhánh chạm lại chưa từng chạy (0 dòng log "A2Lesson.next: the result sheet" ở mọi log), nên chưa được chứng minh bằng thực tế.
- SK047: vẫn bắt được lỗi thật (chủ đề có bài mà trạm hiện "Sắp có" → XCTAssertEqual sai; hàng bài hiện "Sắp có" hoặc thiếu hàng → đếm playable lệch; số bài gói khác số bài syllabus → assert `topic.lessons`). Điểm yếu nhỏ: chủ đề mất hết bài khỏi gói thì test tự đổi mong đợi sang "Sắp có" (không báo); nên thêm assert cứng 14 chủ đề đều có bài nếu muốn chặn hồi quy gói.
- SK061: nhánh "bài mất Chơi" chỉ chạy khi gói thật không có Chơi (đọc `lesson.hasPlay`), và còn assert không có `lesson.play.message`; Chơi có trong gói mà hỏng thì `XCTAssertTrue(waitForExistence)` / `waitAnyBasket` đỏ. Không làm test xanh giả.
Số liệu (xcresulttool, `get test-results summary`): `sk187-shots.xcresult` 2 passed / 0 failed / 0 skipped, iPhone 16; `sk187-sk109.xcresult` Passed (3 lần lặp, log 3 dòng passed: 109.9 s, 106.7 s, 106.8 s). Ảnh trong `build/sk187-shots/` (08-play-start/done, 18-lesson2-play-start, 19-lesson2-quiz, sk062-*) có đủ.
Lượt nhỏ của tester (iPhone 16 `3E0435D8…`, `SK_MUTE_AUDIO=1` + `TEST_RUNNER_SK_MUTE_AUDIO=1`, không máy khác boot, đã shutdown; test bundle build 10:05 sau khi sửa 3 file lúc 10:04–10:05):
`xcodebuild test-without-building -xctestrun build/DerivedData-sk186/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun -destination "platform=iOS Simulator,id=3E0435D8-…" -resultBundlePath build/sk187-tester.xcresult -only-testing:` SK093LessonChromeUITests/testEnglishDeviceVietnameseMode (bước cuối → Thưởng, giảm chuyển động) · SK168DiscovererDebtUITests/testSessionAPlantsLesson2ToReward · SK101ScientistUITests/testSampleLessonFromTheMap → 3/3 passed (101,4 s · 150,0 s · 114,2 s), TEST EXECUTE SUCCEEDED, log `apps/ios/build/sk187-tester.log`, không có dòng chạm lại.
Chưa kiểm: lượt đầy đủ; iPad (SK112QuizIPad dùng `A2Lesson.next`); chế độ giảm chuyển động của hệ thống (test bị skip khi không bật).
