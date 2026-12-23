# SK-213 · iOS: câu chọn nhiều, bấm đúp nút Kiểm tra mất cả hai lượt

Trạng thái: done (23/12, còn VoiceOver thật chưa thử) · Ngày: 2026-12-22 · Phụ trách: ios-dev · Tester: tester
Nguồn: tester SK-205 (lỗi B1 của bản web); phiên chính đọc `DiscovererQuestionStep.swift` 22/12

## Mục tiêu
Bé bấm nhanh hai lần vào nút Kiểm tra thì chỉ mất một lượt.

## Hiện trạng
Câu `multi_choice` có 2 lượt. Sau lượt sai, `answer(_:pick:name:)` giữ lại các ô đúng đã chọn (`chosen.filter { rightKeys.contains($0) }`), còn nút Kiểm tra chỉ khoá khi `chosen.isEmpty || !isEditing`. Bé vừa chọn một ô đúng, một ô sai mà bấm hai lần thì lần hai nộp luôn phần còn lại (thiếu ô), câu đóng là sai và bé không kịp xem gợi ý.

Mới xác nhận bằng cách đọc mã, chưa tái hiện trên simulator. Bản web có cùng lỗi và đã đo được (bài `abdeac8f`, quiz câu 3): hai lần bấm cách 120 ms là mất hai lượt.

## Phạm vi
- Sau lượt sai của `multi_choice`: các ô còn chọn giống hệt lượt vừa nộp thì nút Kiểm tra khoá tới khi bé đổi lựa chọn; đã khác (ô sai vừa bị gỡ) thì khoá 800 ms rồi mở. Cùng luật với bản web (Quyết định của SK-205).
- Xem cùng đường với bảng `arrange_board` (nút Kiểm tra của bảng) và `fill_blank_bank`: có mất lượt khi bấm đúp không.

## Ngoài phạm vi
Đổi số lượt, đổi luật chấm hay test vector.

## Tiêu chí nghiệm thu
- [x] Chọn một ô đúng và một ô sai, bấm Kiểm tra hai lần liên tiếp: chỉ ghi một lượt, gợi ý hiện, còn một lượt.
- [x] Bé chọn thiếu ô: nút mở lại khi đổi lựa chọn. Bé chọn đủ và thừa một ô sai: sau 800 ms nộp lại được ngay. Lượt hai chấm như cũ.
- [ ] VoiceOver đọc được vì sao nút đang khoá.
- [x] Test UI hoặc unit cho ca bấm đúp; test cũ của quiz xanh.

## Phụ thuộc
Không.

## Quyết định đã ghi
- (23/12, ios-dev) Luật nằm ở `MultiCheck` (SKKit `LessonPlayer`, không SwiftUI): `lock(chosen:tries:settling:)` trả về lý do khoá (`nothingChosen`, `sameAsLastTry`, `settling`) hoặc `nil`. Màn hỏi luật này ở hai chỗ: `.disabled` của nút, và trong hành động bấm, vì cú bấm thứ hai có thể tới trước khi nút kịp vẽ mờ.
- 800 ms tính từ lúc nộp, cho mọi lượt nộp, như web. Bé đổi lựa chọn trong 800 ms thì vẫn phải chờ hết.
- VoiceOver: gợi ý của nút đang khoá là "Chưa đúng. <lời dặn của câu>" (`lesson.mark.wrong` + `instruction`), như web. Thêm so với web: chưa chọn ô nào thì gợi ý là lời dặn của câu.
- `arrange_board`: không sửa. Lượt sai trả thẻ sai về kho nên bảng hết đầy, nút khoá theo `arrangeFull`, engine cũng không tính lượt khi bảng chưa đầy.
- `fill_blank_bank`: không sửa. Chạm từ là nộp; ngay sau đó màn đọc tên từ 900 ms và không nhận chạm (`isEditing`), hết 900 ms thì từ sai đã tắt. Câu nhiều chỗ trống bắt đầu lại từ ô trống nên một cú chạm không nộp được.

## Thảo luận
- (23/12, ios-dev) Tái hiện trước khi sửa: UI test `SK213DoubleCheckUITests` trên iPhone 16 đỏ ở câu đầu, "w1: two taps took both tries". Sau khi sửa: xanh (55 giây). Test chạy trên bài thử mới `TestContent/discoverer/fixture-discoverer-multi`, vì cả ba ca cần ba câu chọn nhiều mà bài thật mỗi bài chỉ có một:
  - 1 đúng + 1 sai, bấm đúp: một lượt, có gợi ý, nút mở lại; thêm ô còn thiếu thì đúng ở lượt hai.
  - Thiếu một ô, bấm đúp: một lượt, nút khoá; chọn thêm ô thì mở.
  - Đủ ô đúng và thừa một ô sai: chờ rồi bấm lại ngay được, không phải đổi ô nào.
  - `fill_blank_bank`: chạm đúp vào từ sai mất một lượt.
- Unit: `MultiCheckTests` 6 test, `ArrangeSessionTests/quizSecondCheckInARowIsNotATry`, đều đạt. Test cũ `LessonUITests/testFourOfSixOneStar` (sai cả hai lượt câu chọn nhiều) đạt. `A2Lesson.answer` chờ nút mở lại trước khi bấm.
- Cả `LessonPlayerTests` 335 test có 1 test đỏ, không do ticket này: `RecapTests/mythCardsOfTheTicketLessons` còn mong Na nói đúng ở `ho-hap/03`, mà SK-194 (e5ba8c40) đã đổi thành Na nói sai. → pm giao ai sửa `QuizWaveOneTests.swift:550`.
- Đã thử thêm: bấm đúp khi chọn đúng hết thì tờ kết quả hiện ra và không bị nhảy qua, dù mũi tên của nó nằm đúng chỗ nút Kiểm tra. Mới thử một lần với nhịp bấm của XCUITest, chưa thử hai cú cách 200–400 ms.
- Chưa kiểm: VoiceOver thật đọc gợi ý của nút khoá (simulator không có VoiceOver, XCUITest không đọc được gợi ý; chỉ có unit test cho chữ).
- (23/12, tester) **PASS có điều kiện** (còn VoiceOver thật). iPhone 16 (iOS 18.3), tắt tiếng: `LessonPlayerTests` 335/335 (test đỏ `mythCardsOfTheTicketLessons` nay xanh), `SK213DoubleCheckUITests/testDoubleTapCostsOneTry` đạt.
  - Ca mới `testSecondTapDoesNotSkipTheResultSheet`: chọn đúng hết rồi hai chạm cách 0,2 / 0,3 / 0,4 giây ở Khởi động, có hoạt ảnh. Tờ kết quả giữ nguyên cả ba lần, dù điểm chạm nằm trong mũi tên của tờ. Hai chạm phát qua bộ tổng hợp sự kiện của XCTest (API riêng, chỉ trong test); đối chứng cùng cách phát trên hai thẻ thì cả hai được chọn. Đạt.
  - Đọc mã: trạng thái chờ 800 ms không lan sang câu kế (`.id(item.id)`); đổi ô trong lúc chờ không mở sớm; Scientist đi cùng màn này, Explorer không có câu chọn nhiều.
  - Góp ý (đọc mã, chưa tái hiện, có từ trước ticket): mở lại bài dở sau lượt sai thì iOS không còn ô đúng đã chọn (`DiscovererQuestionStep.swift:99`, `chosen` bắt đầu rỗng), web giữ (`choices.tsx`, `keptRight`). Nếu bé chọn lại đúng y bộ cũ thì nút khoá, đúng luật.
  - Góp ý nhỏ: khi mọi ô đã chọn đều sai (`chosen` rỗng), gợi ý VoiceOver vẫn mở đầu "Chưa đúng"; web không có mô tả lúc đó.
  - Chưa kiểm: VoiceOver thật; bấm đúp ở câu quiz chọn đúng hết (chỉ đo ở Khởi động). `LessonUITests/testFourOfSixOneStar` tôi không chạy lại.
