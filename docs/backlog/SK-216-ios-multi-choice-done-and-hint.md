# SK-216 · iOS: câu chọn nhiều đã xong vẫn cho thấy ô bé chọn; mở lại câu thì thấy ngay gợi ý

Trạng thái: done (23/12, tester PASS có điều kiện: chưa thử iPad, VoiceOver thật) · Ngày: 2026-12-23 · Phụ trách: ios-dev · Tester: tester
Nguồn: tester kiểm SK-215 (23/12), hai lỗi nhẹ có từ trước ticket đó

## Mục tiêu
Bé xem lại câu đã làm biết mình chọn được những ô nào; mở lại bài đang dở thì đọc được gợi ý mà không phải tự cuộn.

## Hiện trạng
1. Câu `multi_choice` đã hết lượt mà sai: web giữ dấu tích ở các ô đúng bé đã chọn trong lượt cuối, iOS bỏ hết dấu tích (`DiscovererQuestionStep.swift`, hàm `answer`, nhánh `.done` đặt `chosen = []`). Ngay sau lượt cuối và khi mở lại đều vậy. Tái hiện: chọn đủ ô đúng và thừa một ô sai, Kiểm tra; bỏ bớt một ô đúng, Kiểm tra lần nữa.
2. Mở lại câu còn một lượt: tờ gợi ý bị nút Kiểm tra che một phần, trong khi ngay sau lượt sai thì màn tự cuộn tới gợi ý. `phoneBody` chỉ cuộn trong `.onChange(of: scrollTarget)`, không cuộn khi màn vừa hiện. Tái hiện trên iPhone 16, chữ tiếng Anh: chọn hai ô sai, Kiểm tra, đóng bài, mở lại.

## Phạm vi
- Mục 1: iOS làm như web, cho cả câu làm đúng lẫn câu hết lượt; VoiceOver đọc ô đó là đã chọn.
- Mục 2: cuộn tới gợi ý khi mở lại, cho mọi kiểu câu dùng chung bước này; tôn trọng giảm chuyển động (không chạy hiệu ứng lúc vừa mở).

## Ngoài phạm vi
Đổi màu, chữ hay bố cục của câu đã xong. Đổi bản web.

## Tiêu chí nghiệm thu
- [x] Hết lượt mà sai, và làm đúng ngay lượt đầu: các ô đúng bé đã chọn ở lượt cuối còn dấu tích, ngay sau lượt và sau khi đóng rồi mở lại; ô sai không có dấu tích. Giống web cùng ca.
- [x] Mở lại câu còn một lượt trên iPhone 16, chữ tiếng Anh và tiếng Việt: thấy trọn tờ gợi ý mà không phải cuộn.
- [x] Mở câu chưa làm lượt nào: màn vẫn bắt đầu từ đầu câu.

## Phụ thuộc
SK-213, SK-215.

## Quyết định đã ghi
- (23/12, phiên chính) Theo cách của web: dấu tích cho bé biết mình đã tìm được ô nào, màu cho biết ô nào đúng. Bỏ hết dấu tích thì bé không phân biệt được ô mình chọn đúng với ô app chỉ ra.
- (23/12, ios-dev) Mục 1: sau mỗi lượt, `chosen` là các ô đúng của lượt cuối (`MultiCheck.kept`), còn lượt hay đã xong đều vậy, giống `keptRight` của web. Ô đúng bé không chọn ở lượt cuối: nền vàng hoè nhạt, ô tích trống, VoiceOver đọc giá trị "đáp án" và không đọc "đã chọn". Ô đúng bé chọn ở lượt trước rồi bỏ ra thì không có dấu tích, vì web cũng chỉ xét lượt cuối.
- (23/12, ios-dev) Mục 2: màn dùng lại đúng đích cuộn có sẵn, gọi thêm một lần lúc vừa hiện và lần đó không có hiệu ứng, kể cả khi máy không bật giảm chuyển động. Câu chưa làm lượt nào không có đích nên đứng ở đầu.
- (23/12, ios-dev) Kèm theo mục 2: câu đã xong mở lại cũng đứng ở đáy các ô trả lời, như ngay sau lượt cuối, để tờ kết quả không che ô.
- (23/12, ios-dev) iPad không sửa gì cho mục 2: tờ gợi ý nằm ở thanh dưới, ngoài vùng cuộn. Khung hẹp (Slide Over, Split 1/3) dùng `phoneBody` nên được sửa theo.

## Thảo luận
**ios-dev, 23/12.** Đã làm cả hai mục, chờ tester.

File sửa trong `apps/ios`: `Packages/SKKit/Sources/LessonPlayer/MultiCheck.swift`, `Packages/SKKit/Sources/LessonPlayer/Views/DiscovererQuestionStep.swift`, `README.md`. Test: `MultiCheckTests.swift`, `SK213DoubleCheckUITests.swift` (thêm `testDoneQuestionKeepsTheTicks`, `testReopenedQuestionShowsTheWholeSlip`), `SK216ReopenedQuestionTests.swift` (mới), `HostedPicture.swift` (tách hàm `show`), `OnboardingUITests.swift` (chụp thêm một dòng Cài đặt). Hai test cũ đổi kỳ vọng theo luật mới: `nothingElseIsKept` và phần w2 của `testReopenedQuestionOtherShapes` (test của tester, trước ghi mọi ô không được chọn, nay ô cá phải được chọn).

Đỏ trên mã cũ (iPhone 16, iOS 18.3):
- Mục 1: `testDoneQuestionKeepsTheTicks` hỏng 6 chỗ, `aDoneQuestionKeepsTheRightPicksOfTheLastTry` hỏng 5 chỗ.
- Mục 2: `testReopenedQuestionShowsTheWholeSlip` hỏng 4 chỗ. Tờ gợi ý của w1 xuống tới 748,3 trong khi nút bắt đầu ở 745; ngay sau lượt sai thì tới 737. Test dựng màn hỏng 11 chỗ.

Sau khi sửa, một lượt trên iPhone 16, tắt tiếng: LessonPlayerTests 340/340, ScienceKidsTests 172/172, UI test 7/7. Mở lại w1 bằng tiếng Anh và tiếng Việt, tờ gợi ý đứng đúng chỗ như ngay sau lượt sai (tới 737).

Dòng `settings.language.both_detail.voice_vi` tiếng Việt với chữ mới: vừa hai dòng trên iPhone 16.

Chưa kiểm:
- Máy iPad: chỉ dựng ảnh ở cỡ iPad 11 inch trên iPhone 16, và đọc mã.
- VoiceOver thật: test chỉ đọc trạng thái "đã chọn" và giá trị của ô.
- Câu làm đúng ở lượt hai: có chạy qua trong UI test nhưng không test nào hỏi riêng dấu tích của ca này. → tester
- Câu điền từ (q1) chưa thấy đỏ trên mã cũ, vì ở khung thử lúc đó trang vừa khít. Điều kiện "không chạy hiệu ứng" cũng chưa thấy đỏ riêng, vì mã cũ không cuộn lúc mở.
- Cỡ chữ lớn và iPhone nhỏ hơn iPhone 16.

**tester, 23/12. PASS có điều kiện** (chưa iPad thật, chưa VoiceOver thật). Không thấy lỗi.
- Một lượt trên iPhone 16, tắt tiếng bằng `SK_MUTE_AUDIO=1` và `SKApp.make()`: `SK216ReopenedQuestionTests` 8/8 (gồm 4 test mới của tester), UI test mới `testSecondTryRightKeepsTheTicks` 1/1. Không chạy lại LessonPlayerTests và 7 UI test của ios-dev. Đã tắt simulator.
- Đúng ở lượt hai: ô đúng còn dấu tích, đọc "đã chọn" và "đúng"; ô sai không tích; ngay sau lượt và sau khi mở lại.
- Mọi kiểu câu trong test, sau từng lượt: mở lại đứng đúng vị trí như ngay sau lượt đó (kể cả câu đã xong). Câu kế sau câu đã xong bắt đầu từ đầu (bật và tắt chuyển động). Mở lại câu đã xong chỉ nhảy một lần.
- Hai kỳ vọng cũ đổi đúng theo luật mới; ca `done` bị bỏ khỏi `nothingElseIsKept` đã có `aDoneQuestionKeepsTheRightPicksOfTheLastTry` thay. Còn một chỗ đổi thứ ba chưa ghi ở trên: `testReopenedQuestionOtherShapes` lấy vị trí ô `before` sau lượt sai thay vì trước lượt, đúng vì nay màn mở lại đứng ở tờ gợi ý.
- So web (đọc mã, không chạy): dấu tích, màu đỏ son khi hết lượt, trạng thái đọc trùng nhau. Câu đúng thì web vẽ triện lá tre, iOS vẽ ô tích lá tre (khác sẵn từ trước).
- Chưa kiểm: `picture_bar_chart` (không có bài mẫu Discoverer trong `TestContent`), cỡ chữ lớn, iPhone nhỏ, Slide Over.
