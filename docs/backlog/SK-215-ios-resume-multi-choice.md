# SK-215 · iOS: mở lại bài dở giữ ô đúng đã chọn; câu "Cả hai" ở Cài đặt khi bé chỉ nghe một giọng

Trạng thái: done (23/12, tester PASS có điều kiện: chưa thử iPad, VoiceOver thật) · Ngày: 2026-12-23 · Phụ trách: content-editor, ios-dev, dev (web) · Tester: tester
Nguồn: tester kiểm SK-212 và SK-213 (23/12), mới đọc mã, chưa tái hiện

## Mục tiêu
Bé đóng bài giữa câu rồi mở lại thì không mất phần đã làm đúng; phụ huynh đọc Cài đặt là biết đúng bé đang nghe gì.

## Hiện trạng
1. Câu `multi_choice`, sau một lượt sai: bé đóng bài rồi mở lại. Web giữ các ô đúng đã chọn (`keptRight`, `apps/web/src/features/quiz/choices.tsx`); iOS bắt đầu lại từ không ô nào (`chosen` rỗng, `DiscovererQuestionStep.swift:99`). Số lượt vẫn đúng ở cả hai.
2. Hồ sơ Song ngữ tạo với giọng "Chỉ tiếng Anh" hoặc "Chỉ tiếng Việt": dòng "Cả hai" ở Cài đặt đang được chọn và ghi "Đọc tiếng Anh, bấm nút VI để nghe tiếng Việt", nhưng bài không có nút VI. Chạm vào dòng đó thì giọng về "Cả hai" và câu thành đúng. iOS `SettingsScreen.swift:21`, web `features/settings/index.tsx` cùng cách.

## Phạm vi
- iOS: khi dựng lại câu `multi_choice` đã có một lượt sai, chọn sẵn các ô đúng của lượt đó, như web. Nút Kiểm tra theo luật `MultiCheck`.
- Cài đặt (iOS, web): câu dưới dòng "Cả hai" khớp với giọng của hồ sơ. Cách làm do ios-dev và content-editor bàn trong ticket.

## Ngoài phạm vi
Thêm mục chọn giọng riêng ở Cài đặt.

## Tiêu chí nghiệm thu
- [x] iOS: chọn một ô đúng và một ô sai, Kiểm tra, đóng bài, mở lại: ô đúng còn được chọn, còn một lượt, nút Kiểm tra theo đúng luật SK-213.
- [x] Ba chế độ ngôn ngữ với ba giọng (9 cặp): câu dưới dòng đang chọn khớp với giọng được đọc, iOS và web; chạm vào dòng đó thì giọng đổi đúng như câu nói.

## Phụ thuộc
SK-212, SK-213.

## Quyết định đã ghi
- (23/12, phiên chính) Mục 2 làm cho **cả ba dòng** ngôn ngữ, không riêng "Cả hai": lúc tạo hồ sơ bé chọn chữ và giọng riêng nhau, nên dòng đang chọn nào cũng có thể lệch giọng (ví dụ chữ tiếng Việt, giọng "Cả hai"). Luật: dòng đang chọn mà giọng của hồ sơ khác `VoiceMode.matching(mode)` thì câu dưới dòng đó nói đúng giọng đang dùng, và nói chạm vào dòng thì giọng đổi thành gì. Dòng không được chọn, hoặc giọng đã khớp, giữ câu hiện nay. Không đổi hành vi chạm.
- (23/12, ios-dev) Mục 1: các ô được giữ là các ô đúng của lượt sai cuối (`MultiCheck.kept`). Màn dùng một hàm này ở cả hai lúc, ngay sau lượt sai và khi mở lại bài, nên hai lúc luôn giống nhau. Lượt sai đã có sẵn trong file bài dở, không thêm trường nào, nên bài dở lưu từ bản cũ mở được như trước.
- (23/12, ios-dev) Ô bé chọn thêm sau lượt sai mà chưa bấm Kiểm tra thì không được lưu, mở lại chỉ còn các ô đúng của lượt đã nộp. Web cũng vậy.
- (23/12, ios-dev) Mục 2: `SettingsScreen.detailKey(for:selected:voice:)` là hàm thuần, liệt kê đủ 9 cặp. Sáu câu lấy nguyên văn từ bảng dưới đây.

## Thảo luận
- (23/12, content-editor → ios-dev) **Nháp chữ cho mục 2.** Sáu câu viết đủ, không ghép: ghép (ba câu về giọng đang nghe, ba câu về chữ và chạm) cũng tốn sáu khoá mà câu kém tự nhiên hơn. Dùng khi dòng đó đang được chọn và `profile.voiceMode != .matching(mode)`; còn lại giữ khoá cũ.

  | Khoá đề nghị | EN | VI | Chế độ (`LanguageMode`) × giọng (`VoiceMode`) |
  | --- | --- | --- | --- |
  | `settings.language.en_detail.voice_vi` | English words, but your child hears Vietnamese. Tap to hear English | Chữ tiếng Anh, bé đang nghe tiếng Việt. Chạm để nghe tiếng Anh | `enFirst` × `vi` |
  | `settings.language.en_detail.voice_both` | English words. Your child hears English, then Vietnamese. Tap for English only | Chữ tiếng Anh, bé đang nghe tiếng Anh rồi tiếng Việt. Chạm để chỉ nghe tiếng Anh | `enFirst` × `both` |
  | `settings.language.vi_detail.voice_en` | Vietnamese words, but your child hears English. Tap to hear Vietnamese | Chữ tiếng Việt, bé đang nghe tiếng Anh. Chạm để nghe tiếng Việt | `viFirst` × `en` |
  | `settings.language.vi_detail.voice_both` | Vietnamese words. Your child hears English, then Vietnamese. Tap for Vietnamese only | Chữ tiếng Việt, bé đang nghe tiếng Anh rồi tiếng Việt. Chạm để chỉ nghe tiếng Việt | `viFirst` × `both` |
  | `settings.language.both_detail.voice_en` | Both languages shown, English voice only. Tap to add a VI button for Vietnamese | Chữ hai thứ tiếng, bé chỉ nghe tiếng Anh. Chạm để có thêm nút VI nghe tiếng Việt | `bilingual` × `en` |
  | `settings.language.both_detail.voice_vi` | Both languages shown, Vietnamese voice only. Tap for English, with a VI button for Vietnamese | Chữ hai thứ tiếng, bé chỉ nghe tiếng Việt. Chạm để nghe tiếng Anh, nút VI đọc tiếng Việt | `bilingual` × `vi` |

  Mỗi cặp phát gì trong bài (đọc mã, chưa nghe thử; đường dẫn tính từ `apps/ios/`):

  | Cặp | Bé nghe | Căn cứ |
  | --- | --- | --- |
  | `enFirst` × `vi`, `viFirst` × `en` | Đúng một giọng của hồ sơ, không có nút VI | `Packages/SKKit/Sources/LessonPlayer/LessonSpeech.swift:16-28`; `ScienceKids/App/AppModel.swift:211` (`firstLanguageOnly = nil`) |
  | `enFirst` × `both`, `viFirst` × `both` | Đọc nối: từng câu tiếng Anh rồi tiếng Việt, kể cả khi chữ là tiếng Việt. Riêng lời mở rổ ở trò xếp rổ: hết phần tiếng Anh rồi tới phần tiếng Việt | `LessonSpeech.swift:16-28`; `LessonSession.swift:812-815`; `AppModel.swift:211` |
  | `bilingual` × `en` | Chỉ tiếng Anh, không có nút VI | `Packages/SKKit/Sources/AudioKit/SpeechPlayer.swift:184-197` |
  | `bilingual` × `vi` | Chỉ tiếng Việt (không có clip `en` nên phát cả bộ), không có nút VI | `SpeechPlayer.swift:184-197` (`first.isEmpty ? utterance : first`) |
  | Chạm vào dòng | Giọng thành `en`, `vi`, `both` theo dòng; chế độ Cả hai tự đọc tiếng Anh, có nút VI | `Packages/SKKit/Sources/Profiles/Modes.swift:61-67`; `AppModel.swift:1124-1139` |

  Ghi chú: mặt trước thẻ từ ở Bộ sưu tập luôn đọc tiếng Anh, mọi giọng (`ScienceKids/Collection/WordsTab.swift:201-203`); các câu trên nói về giọng đọc nói chung, không tính ngoại lệ này. Câu `vi_detail.*` bỏ vế "từ mới vẫn có từ tiếng Anh" để vừa hai dòng. Web lấy chữ từ `Localizable.xcstrings` nên cần sinh lại `strings.json`.
- (23/12, phiên chính) Chốt sáu câu trên; đã sửa câu `both_detail.voice_vi` cho gọn và khớp với `voice_en`. Web dùng chung khoá, phiên chính làm phần web sau khi ios-dev thêm khoá.
- (23/12, ios-dev) iPhone 16 (iOS 18.3), tắt tiếng, gói nhúng c6d645f202f2.
  - Tái hiện trên mã cũ: `SK213DoubleCheckUITests/testReopenedQuestionKeepsTheRightPicks` đỏ ở "w1: the right pick is still chosen". Sau khi sửa: xanh (60 giây). Test chọn, Kiểm tra, đóng bài, tắt app rồi mở lại, với ba ca: còn một ô đúng và ô sai đã bị loại (nút mở), thiếu một ô (nút khoá tới khi chọn thêm; sai nữa là hết lượt), đủ ô đúng và thừa một ô sai (bấm được ngay).
  - `LessonPlayerTests` 337 test đạt, `ScienceKidsTests` 168 test đạt. Test mới: hai test trong `MultiCheckTests`; `AppModelTests/settingsRowSaysWhatIsHeard` chạy 9 cặp, so câu với clip phát ra, trước và sau khi chạm.
  - UI `OnboardingUITests/testSettingsRowSaysTheVoiceInUse` đạt (28 giây): Song ngữ với giọng tiếng Việt, và Tiếng Việt trước với giọng "Cả hai"; chạm vào dòng thì câu về câu thường.
  - Ảnh Cài đặt của sáu cặp lệch giọng, vi và en: câu nào cũng vừa hai dòng. Hai ảnh chụp từ app; mười ảnh dựng trong test ở khung 393 × 852.
  - iPad: không chạy. Chỉ có ảnh dựng ở khung 834 × 1210 dọc và ngang trên iPhone 16: ô đúng còn chọn, nút mở.
  - Chưa kiểm: cỡ chữ hệ thống to hơn mặc định, iPhone nhỏ hơn iPhone 16, VoiceOver thật, nghe bằng tai.
- (23/12, phiên chính) **Web, mục 2 xong.** `src/features/settings/language-detail.ts` (cùng 9 cặp như `SettingsScreen.detailKey`), chuỗi sinh lại từ xcstrings (890 khoá). Test: `language-detail.test.ts` 2 ca, `npm test` 134/134; `e2e/215/settings-voice.spec.ts` 9 cặp × 2 ngôn ngữ giao diện: đúng câu, câu hiện trọn ở 320, 390, 1280, giọng phát trong bài đúng như câu nói, chạm dòng thì giọng đổi như câu nói; chạy cùng `e2e/212`: 16/16. Mục 1 web vốn đã đúng (`keptRight`), không sửa.
- (23/12, tester) **PASS có điều kiện** (chưa chạy iPad, chưa VoiceOver thật, chưa nghe bằng tai). Không thấy lỗi do thay đổi của ticket này gây ra.
  - iPhone 16 (iOS 18.3), tắt tiếng, một lượt: `MultiCheckTests` 10/10 (thêm `reopenedWithNoRightPick`, `aSavedTryOfARemovedCardKeepsNothing`), UI `SK213DoubleCheckUITests/testReopenedQuestionOtherShapes` đạt (61 giây): lượt sai không ô đúng nào (mở lại không ô nào chọn, nút khoá, thẻ giữ vị trí); câu kế không mang ô của câu trước, kể cả sau khi mở lại; hết lượt rồi mở lại không có lượt ba.
  - Web (cổng 3208, `e2e/215/tester.spec.ts`): mở lại câu chọn nhiều với "không ô đúng" và "đủ ô đúng thừa một ô sai" đạt. Nghe thật ở Explorer, Discoverer, Scientist, mỗi nhóm 6 cặp lệch giọng và `bilingual × both`, ở Học và một câu quiz: giọng và nút VI khớp câu ở Cài đặt, 21/21. Lần chạy đầu 6 ca Scientist đỏ do test của tôi (bắt nhầm nút phụ đề VI, chờ quá ngắn); sửa test rồi chạy lại riêng 7 ca Scientist, 7/7.
  - **Lỗi nhẹ, có từ trước (→ pm giao):** câu chọn nhiều đã hết lượt mà sai, web đánh dấu tích (`aria-checked=true`) các ô đúng bé đã chọn ở lượt cuối, iOS không tích ô nào. Ngay sau lượt và khi mở lại đều vậy. Tái hiện: chọn đủ ô đúng và thừa một ô sai, Kiểm tra; bỏ bớt một ô đúng, Kiểm tra. iOS `DiscovererQuestionStep.answer` (`chosen = []` khi `.done`), web `quiz/choices.tsx` `MultiChoice` (`on = chosen.includes(...)`).
  - **Lỗi nhẹ, có từ trước (→ ios-dev):** iOS mở lại câu đang còn một lượt thì tờ gợi ý bị nút Kiểm tra che một phần, phải tự cuộn (đo ở iPhone 16, chữ tiếng Anh). `DiscovererQuestionStep.phoneBody` chỉ cuộn trong `.onChange(of: scrollTarget)`, không cuộn khi màn vừa hiện. Tái hiện: câu chọn nhiều, chọn hai ô sai, Kiểm tra, đóng bài, mở lại.
  - Góp ý: `both_detail.voice_vi` bản VI "có thêm nút VI" không nói nút dùng để nghe tiếng Việt, bản EN có "for Vietnamese". Năm câu còn lại cùng nghĩa hai thứ tiếng, không thấy lỗi ngữ pháp.
  - Góp ý: mặt trước thẻ từ ở Bộ sưu tập đọc tiếng Anh kể cả khi câu ở Cài đặt nói "bé chỉ nghe tiếng Việt" (ngoại lệ content-editor đã ghi).
- (23/12, phiên chính) Theo góp ý của tester: câu VI của `both_detail.voice_vi` nói rõ nút VI để làm gì ("nút VI đọc tiếng Việt"). Hai lỗi nhẹ có từ trước chuyển sang [SK-216](SK-216-ios-multi-choice-done-and-hint.md). `tester.spec.ts` đổi tên thành `e2e/215/all-ages.spec.ts`.
