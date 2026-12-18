# SK-187 · Hai UI test chụp ảnh có tiền đề cũ, một test chập chờn

Trạng thái: todo · Ngày: 2026-12-18 · Phụ trách: ios-dev · Tester: tester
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
