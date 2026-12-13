# SK-019 · Kiểm luồng vàng bản iOS, ba nhóm tuổi, một lượt iPhone 16

Trạng thái: review (hết 3 vòng 13/12, chờ Duy `cho-duy.md` mục 16; phạm vi mới 13/12/2026, pm viết lại theo CLAUDE.md "Luật chạy chung" 01/12: một simulator iPhone 16, một lượt, tắt tiếng; thay ma trận 5 simulator của bản 28/10) · Ngày: 2026-10-28, viết lại 2026-12-13 · Phụ trách: tester · Sửa lỗi: ios-dev (ticket riêng) · Nghiệm thu: pm
Nguồn: docs/ios-test-build.md mốc 1 việc T1 và "Đích"; technical-plan.md B7.8 (trợ năng, vùng chạm 72/56/48pt theo nhóm, Dynamic Type có trần), B15 (UI test luồng vàng); CLAUDE.md "Luật chạy chung"; `.claude/agents/tester.md`; canvas Discoverer 1, 2, 4, 5, 8–13

## Mục tiêu
Tester xác nhận bé ở cả ba nhóm tuổi (Explorer, Discoverer, Scientist) chơi trọn một bài từ lúc cài mới tới màn Thưởng trên iPhone 16, đạt trợ năng (VoiceOver audit, giảm chuyển động, chữ to nhất, vùng chạm) và dừng giữa bài vẫn vào đúng chỗ, trong một lượt dưới ~60 phút; lỗi tìm được ghi bảng theo mức để ios-dev sửa ở ticket riêng trước khi lên máy thật (SK-020).

## Phạm vi

**Máy và luật chạy**
- Một simulator: iPhone 16, iOS 18.4, UDID `3E0435D8-0B03-460B-B11D-6C953E81D0EA`. Không bao giờ dùng iPhone 16 Pro, không mở máy thứ hai.
- Tắt tiếng SK-113: UI test tự bật qua `SKApp.make()`; mọi lần mở app tay thêm `-SKMuteAudio YES`. Phiên có tool simulator control thì sau boot bấm VOLUME_DOWN 20 lần, không tăng âm lượng.
- Một lượt = một `build-for-testing` + hai pha `test-without-building` liền nhau trên cùng máy (pha 2 chỉ để bật Giảm chuyển động hệ thống, xem dưới). Không chạy lại cả bộ; test đỏ chỉ chạy lại đúng test đó tối đa một lần để phân biệt lỗi chập chờn, ghi vào báo cáo.
- Không chạy cùng lúc `content-cli build`/`tts` (báo dev trước khi bắt đầu).

**Luồng vàng mỗi nhóm:** cài mới (`-SKResetProfile YES`) → Chào mừng → Tạo hồ sơ (chọn lớp theo nhóm) → Trang chủ → Chủ đề → Khởi động → Học → Chơi (nếu bài có) → Quiz → Tổng kết → Thưởng. Discoverer chạy hai đường: đúng hết, và có sai để thấy gợi ý và giải thích.

**Gom UI test đã có** (`apps/ios/ScienceKidsUITests`), không viết lại:

| Bước / tiêu chí | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- |
| 4 màn mở app (Chào mừng, Tạo hồ sơ, Trang chủ, Chủ đề), mở lại giữ hồ sơ | `OnboardingUITests/testEnglishFirstFlowAndRelaunch`, `testEveryGroupAndAnUnwrittenTopic` (chung ba nhóm) | như cột trái | như cột trái |
| Vùng chạm + nhãn, 4 màn mở app | `OnboardingUITests/testEveryButtonIsAtLeast56ptAndLabelled` (chung) | như cột trái | như cột trái |
| Audit trợ năng, 4 màn mở app | `OnboardingUITests/testAccessibilityAudit` (chung) | như cột trái | như cột trái |
| Luồng vàng tới Thưởng | `SK161ExplorerE1UITests/testAnimalsLesson6BasketsToReward`; `SK047FlowUITests/testExplorerRecapWithAndWithoutMythCard` | `LessonUITests/testGoldenPathAllRight` | `SK101ScientistUITests/testExperimentAllTheWay`; `SK102ScientistTopic1UITests/testLesson2WithExperimentToReward` |
| Có sai: gợi ý, giải thích, sao | — | `SK047FlowUITests/testDiscovererGoldenFlowWithHintAndRecap`; `LessonUITests/testFourOfSixOneStar`, `testFillBlankWrongTwice` | — |
| Dừng giữa bài, mở lại đúng câu | — | `LessonUITests/testCutOffAtQuestion3ResumesThere`, `testCloseButtonKeepsTheAttempt` | — |
| Vùng chạm + nhãn, màn bài học | (thiếu, viết mới) | `LessonUITests/testEveryButtonIsAtLeast56ptAndLabelled` | (thiếu, viết mới) |
| Audit trợ năng, màn bài học | (thiếu, viết mới) | `LessonUITests/testAccessibilityAudit` | (thiếu, viết mới) |
| VoiceOver: hình câu hỏi ẩn, lựa chọn đọc `alt` | `SK054ChoiceVoiceOverUITests/testExplorerQuestionPictureHiddenAndChoicesSayTheirAlt` | `SK054ChoiceVoiceOverUITests/testDiscovererQuestionPictureHidden` | (audit mới phủ) |
| Giảm chuyển động bằng cờ app | `SK071RealLessonUITests/testReduceMotionIsImmediate` | mọi test trên chạy `-SKReduceMotion YES` | như cột giữa |
| Giảm chuyển động hệ thống (pha 2) | (thiếu, viết mới) | `LessonUITests/testGoldenPathWithSystemReduceMotion` (tự skip khi tắt) | (thiếu, viết mới) |
| Chữ to nhất | (thiếu, viết mới) | (thiếu, viết mới) | `SK102ScientistTopic1UITests/testLesson4Paragraph5WithVIFits` (một phần) + viết mới |
| Âm thanh (probe, không loa) | `AudioUITests/testEveryListenButtonAndWordSpeaksEnglish` (bài Discoverer, phủ cơ chế nút nghe chung) | như cột trái + `testVoiceOverStopsAutoplayOnly` | như cột trái |

**Viết mới, chỉ phần thiếu,** một file `apps/ios/ScienceKidsUITests/SK019GoldenPathUITests.swift` (dùng lại helper `SKApp`, `LessonFixture`, `ExplorerBatch`, `PlayDrag`, `A2Lesson`; được thêm helper chung vào thư mục test):
1. `testExplorerTouchTargetsAndAudit`: cài mới, hồ sơ Explorer, một bài có Chơi tới Thưởng; ở mỗi màn (Khởi động, Học, Chơi, mỗi câu Quiz và màn kết quả, Tổng kết, Thưởng) duyệt `buttons` hittable đọc `frame`, rồi `performAccessibilityAudit` với cùng bộ loại và cùng danh sách cho phép như `LessonUITests/testAccessibilityAudit`.
2. `testScientistTouchTargetsAndAudit`: như trên cho một bài Scientist có thí nghiệm, kể cả màn đọc đoạn và câu trả lời mở.
3. `testLargestTextEveryGroup`: chạy với `-UIPreferredContentSizeCategoryName UICTContentSizeCategoryAccessibilityXXXL` (app tự chặn ở trần `Tokens.Typography.DynamicType.maxCategory` = xxxLarge, B7.8); một bài mỗi nhóm, mỗi màn chạy audit `.textClipped` và kiểm mọi `staticTexts` có `frame` nằm trong cửa sổ, không chồng nút.
4. `testSystemReduceMotionExplorerAndScientist`: `XCTSkipUnless(UIAccessibility.isReduceMotionEnabled)`, mở bài Explorer và Scientist không cờ `-SKReduceMotion`, chụp hai ảnh cách 0,3 s ở lúc lật thẻ thưởng và bay vào giỏ: phải giống nhau (cùng cách `GalleryUITests/testReplayDoesNothingWhenMotionIsReduced`).

**Hai pha trong một lượt**
- Pha 1 (Giảm chuyển động hệ thống tắt): toàn bộ bảng trên trừ các test của pha 2.
- Pha 2: `xcrun simctl spawn 3E0435D8-0B03-460B-B11D-6C953E81D0EA defaults write com.apple.Accessibility ReduceMotionEnabled -bool YES`, chạy `LessonUITests/testGoldenPathWithSystemReduceMotion` và `SK019GoldenPathUITests/testSystemReduceMotionExplorerAndScientist`, xong ghi lại `-bool NO`.

**Lệnh dự kiến** (đường dẫn project, scheme theo `apps/ios/README.md`):
```
xcodebuild build-for-testing -scheme ScienceKids -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA'
xcodebuild test-without-building ... -destination 'id=3E0435D8-…' \
  -only-testing:ScienceKidsUITests/OnboardingUITests/<4 test trên> \
  -only-testing:ScienceKidsUITests/LessonUITests/<7 test trên, trừ SystemReduceMotion> \
  -only-testing:… (SK047, SK054, SK071RealLesson, SK101, SK102, SK161, AudioUITests như bảng) \
  -only-testing:ScienceKidsUITests/SK019GoldenPathUITests/testExplorerTouchTargetsAndAudit … testLargestTextEveryGroup
# pha 2 sau khi bật ReduceMotionEnabled
xcodebuild test-without-building … -only-testing:ScienceKidsUITests/LessonUITests/testGoldenPathWithSystemReduceMotion \
  -only-testing:ScienceKidsUITests/SK019GoldenPathUITests/testSystemReduceMotionExplorerAndScientist
```

**Ước lượng thời gian** (bộ UI đầy đủ trước đây ~110 phút; lượt này chỉ chọn lọc):

| Phần | Ước lượng |
| --- | --- |
| build-for-testing | ~5 phút |
| Onboarding 4 test | ~8 phút |
| LessonUITests 7 test (audit ~6, vùng chạm ~4) | ~18 phút |
| SK047 ×2, SK054 ×2, SK071 ×1, SK101, SK102 ×2, SK161 | ~12 phút |
| AudioUITests ×2 | ~4 phút |
| SK019 mới ×3 (pha 1) | ~10 phút |
| Pha 2 (2 test) | ~4 phút |
| **Tổng** | **~55–60 phút** |

Nếu sau pha 1 đã quá 50 phút: bỏ `SK047FlowUITests/testExplorerRecapWithAndWithoutMythCard` và `SK102/testLesson4Paragraph5WithVIFits` (đã phủ bởi test khác), ghi lý do; không bỏ test viết mới hay test audit. Ghi thời gian thật từng phần vào báo cáo.

**Báo cáo** (mục "Kết quả" trong ticket này):
- Bảng lỗi theo mức (lỗi chặn · lỗi · góp ý). Mỗi dòng: nhóm tuổi, màn, bước tái hiện, mong đợi, thực tế, đường dẫn ảnh chụp, file và dòng nếu biết.
- Mỗi lỗi chặn hoặc lỗi: pm mở ticket sửa riêng (mã SK kế tiếp còn trống) giao ios-dev; ticket này chỉ ghi mã ticket sửa.

## Ngoài phạm vi
- iPad (mọi cỡ, xoay giữa bài): ngoài phạm vi lượt này, chờ lượt iPad riêng (máy RAM hạn chế, không chạy iPhone và iPad cùng lúc). Các test iPad đã có (`IPadLayoutUITests`, `SK112*IPadUITests`) không chạy ở đây.
- Kiểm âm thanh qua loa: simulator phải im lặng; âm thanh chỉ kiểm bằng probe (`-SKAudioProbe YES`). Nghe thật ở SK-020.
- Máy thật, nút gạt im lặng, VoiceOver bằng tay trên máy: SK-020 (và phần chờ Duy của SK-034).
- iPhone nhỏ 375×667, iPhone 16e, Pro Max: không có trong máy, không chạy.
- Sửa code sản phẩm: tester không sửa gì ngoài `apps/ios/ScienceKidsUITests/`.
- Split View, snapshot đủ ma trận: để sau.

## Tiêu chí nghiệm thu
- [ ] Lượt chạy trên đúng UDID `3E0435D8-0B03-460B-B11D-6C953E81D0EA` (iPhone 16), có dòng lệnh và log tóm tắt dán vào ticket; không có simulator nào khác được boot trong lượt (`xcrun simctl list devices booted` trước và sau chỉ thấy 1 máy).
- [ ] Tổng thời gian lượt ≤ 60 phút (build + pha 1 + pha 2), ghi số phút từng phần.
- [ ] Luồng vàng tới màn Thưởng đạt ở 3/3 nhóm tuổi; Discoverer đạt cả đường đúng hết và đường có sai (gợi ý hiện sau lần sai đầu). Mỗi nhóm có 2 ảnh chụp: một câu Quiz và màn Thưởng.
- [ ] Dừng giữa bài: `testCutOffAtQuestion3ResumesThere` mở lại đúng "Question 3 of 6"; `testCloseButtonKeepsTheAttempt` giữ lần thử.
- [ ] Bảng vùng chạm theo nhóm: số màn, số phần tử đã đo, số phần tử dưới ngưỡng. Mong đợi: Explorer 0 phần tử < 72pt; Discoverer 0 < 56pt; Scientist 0 < 48pt (B7.8), phần tử Scientist 48–56pt liệt kê ở mức góp ý; mọi nhóm 0 nút không nhãn.
- [ ] `performAccessibilityAudit` chạy trên 4 màn mở app và mọi màn bài học của 3 nhóm (Discoverer ≥ 6 màn, Explorer và Scientist mỗi nhóm ≥ 6 màn). Ghi số vấn đề theo loại audit; mọi vấn đề ngoài danh sách cho phép có dòng trong bảng lỗi.
- [ ] Chữ to nhất: 3/3 nhóm chạy hết bài ở AccessibilityXXXL; số vấn đề `.textClipped` và số chữ ra ngoài cửa sổ = 0, hoặc từng cái có dòng trong bảng lỗi.
- [ ] Giảm chuyển động: pha 2 chạy với hệ thống bật (log cho thấy test không skip); 3/3 nhóm ảnh trước/sau giống nhau ở lật thẻ và bay vào giỏ. Sau lượt, `ReduceMotionEnabled` đã trả về `NO`.
- [ ] Âm thanh qua probe: `AudioUITests` 2/2 test chọn xanh; không có tiếng phát ra loa Mac trong lượt (cờ SK-113 có trong launch arguments mọi test mới).
- [ ] Test mới chỉ nằm trong `apps/ios/ScienceKidsUITests/`; `git diff --stat` không có file nào ngoài thư mục này và ticket.
- [ ] Báo cáo có bảng lỗi theo mức và kết luận: "đạt để lên máy thật (SK-020)" hoặc danh sách lỗi chặn kèm mã ticket sửa cho ios-dev.
- [ ] Theo "Nhịp một ticket": tester đạt thì commit một lần, message có `SK-019`, không push.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- SK-171 done (`8b76928`), SK-113 (cờ tắt tiếng), SK-091 (âm thanh không làm đứng app).
- Không có ios-dev đang build/test trên cùng simulator trong lượt.

**Quyết định đã ghi**
1. (28/10) Vùng chạm Discoverer 56pt.
2. (13/12, pm) Bỏ ma trận 5 simulator: trái luật một simulator 01/12 và máy RAM hạn chế. Thay bằng iPhone 16 cho ba nhóm tuổi vì nay app có đủ Explorer, Discoverer, Scientist (bản 28/10 chỉ có Discoverer).
3. (13/12, pm) Ngưỡng vùng chạm theo nhóm từ technical-plan.md B7.8 (72/56/48pt); giữ mục tiêu 56pt làm sàn mong muốn nên Scientist 48–56pt ghi góp ý, không phải lỗi.
4. (13/12, pm) iPad ra khỏi lượt này; lượt iPad riêng do pm xếp sau khi lượt iPhone đạt.
5. (13/12, pm) Bỏ kiểm âm thanh qua loa; kiểm bằng probe. Lý do: simulator phải im lặng (Duy 01/12).
6. (13/12, pm) Gom test có sẵn, chỉ viết mới 4 test thiếu, để lượt ≤ 60 phút thay vì ~110 phút của bộ đầy đủ.
7. (13/12, pm) Lỗi giao ios-dev ở ticket sửa riêng, không mở lại ticket gốc (SK-011, SK-012, SK-013, SK-016 đã đóng).
8. (13/12, phiên chính thay pm, vòng 3) Tương phản thấp từ audit KHÔNG assert: ghi ra log/attachment thành danh sách góp ý, test không fail vì contrast. Lý do: mắt thường đọc được, B7 không đặt ngưỡng tương phản cứng; designer kiểm tỉ số ở ticket riêng.
9. (13/12, phiên chính, vòng 3) "Chữ chồng nút" bỏ qua: chữ trong khung chính nút (nhãn của nút), chữ có khung giao vùng scroll view, nhãn đếm "n/m" của giỏ Explorer (regex ^\d+/\d+$). Vẫn assert clipped/outside.
10. (13/12, phiên chính, vòng 3) Chụp ảnh luôn (không chỉ khi lỗi) ở 4 chỗ để nghiệm thu bằng mắt.

**Câu hỏi còn mở**
- Không có.

## Thảo luận

## Kết quả

- Tester 13/12 (vá nhiễu, chưa build/chạy): audit và đo chữ bỏ phần tử probe `-SKPlayProbe` (khung rộng/cao < 2 pt, `isProbe`); phép đo "chữ chồng nút" bỏ qua chữ nằm trong scroll view (không phân biệt được phần cuộn xuống dưới thanh nút); giữ nguyên textClipped, dòng phụ Scientist, câu hỏi Discoverer XXXL, nút STEP 1 XXXL.

Tester, 13/12/2026. Chưa commit (theo yêu cầu phiên); chưa đánh dấu done. Máy: iPhone 16 UDID `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, runtime thật là **iOS 18.3** (ticket ghi 18.4; máy không có 18.4). Một máy duy nhất được boot (`simctl list devices booted` trước: 0 máy; trong lượt: 1; sau `shutdown`: 0). Tắt tiếng: `TEST_RUNNER_SK_MUTE_AUDIO=1` + `SKApp.make()`. Scheme `ScienceKids` (project `apps/ios/ScienceKids.xcodeproj`, sinh lại bằng `xcodegen generate`). Không có xcodebuild hay content-cli nào khác đang chạy trước lượt.

### Kết luận
**Không đạt để lên máy thật (SK-020) theo tiêu chí của ticket**: 3 test mới đỏ ở pha 1 (vì lỗi app thật cộng nhiễu của test, tách rõ bên dưới) và test Scientist đỏ lần chạy lại; không có lỗi chặn. Mọi luồng vàng, dừng giữa bài, vùng chạm, giảm chuyển động hệ thống đều đạt. Phần chưa đạt: audit trợ năng (4 nhóm phát hiện thật), chữ to nhất (3 chỗ cắt thật). Đề nghị pm mở một ticket sửa "Lỗi" cho ios-dev (mục 1–5) rồi chạy lại đúng 3 test SK019 (hoặc sau khi tester vá lọc nhiễu probe, mục "Việc test tự sửa").

### Lệnh và thời gian
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'id=3E04…' -derivedDataPath build/dd019   # 58 s
TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk019-shots xcodebuild test-without-building … -only-testing:<25 test của bảng>   # pha 1
simctl spawn $U defaults write com.apple.Accessibility ReduceMotionEnabled -bool YES ; test-without-building … 2 test pha 2 ; … -bool NO
```
| Phần | Thực tế |
| --- | --- |
| build-for-testing (lần 1) | ~1 phút |
| Pha 1, 25 test | 46,2 phút (2770 s); không phải bỏ test nào |
| Build lần 2 + chạy lại 1 test Scientist (xem dưới) | ~4 phút |
| Pha 2, 2 test | 5,3 phút |
| Tổng | ~57 phút (≤ 60, đạt) |

Thời gian từng test pha 1 (giây): AudioUITests 456 + 30; LessonUITests audit 135, vùng chạm 103, sai 97, golden 94, cắt giữa bài 96, đóng giữa bài 82, điền chỗ trống 71; Onboarding 17/32/20/41; SK047 406 (Explorer) và 103 (Discoverer); SK054 4 + 4; SK071 40; SK101 76; SK102 125 + 33; SK161 72; SK019 109 (Explorer), 434 (chữ to nhất), 48 (Scientist, đổ giữa chừng do lỗi test, xem dưới).

Log: `apps/ios/build/sk019-p1.log`, `sk019-p1b.log` (chạy lại Scientist), `sk019-p2.log`, `sk019-build.log`, `sk019-build2.log`. Ảnh: `apps/ios/build/sk019-shots/` (94 file: `sk019-<nhóm>-quiz.png`, `sk019-<nhóm>-reward.png`, `sk019-xxxl-<nhóm>-quiz|reward.png`, `sk019-motion-*`, `sk019-audit-*` và `sk019-xxxl-*-<nhãn>.png` cho từng vấn đề).

### Số test
| | Pass | Fail | Skip |
| --- | --- | --- | --- |
| Pha 1 (25 test) | 22 | 3 (cả ba là SK019 mới) | 0 |
| Chạy lại 1 lần `testScientistTouchTargetsAndAudit` (sau khi sửa lỗi test, mục dưới) | 0 | 1 | 0 |
| Pha 2 (2 test) | 2 | 0 | 0 (không skip: `isReduceMotionEnabled` = true) |

22 test dùng lại đều xanh: Onboarding 4, LessonUITests 7 (có `testCutOffAtQuestion3ResumesThere`, `testCloseButtonKeepsTheAttempt`, `testFourOfSixOneStar`, `testFillBlankWrongTwice`), SK047 2, SK054 2, SK071 1, SK101 1, SK102 2, SK161 1, AudioUITests 2. Cộng `LessonUITests/testGoldenPathWithSystemReduceMotion` ở pha 2 = 23 test dùng lại xanh. Luồng vàng tới Thưởng 3/3 nhóm xanh, Discoverer cả đường đúng hết lẫn đường có sai (gợi ý hiện sau lần sai đầu). Dừng giữa bài: mở lại đúng "Question 3 of 6" và giữ lần thử.

### Bảng vùng chạm (nút + công tắc đo `frame`, nhãn không rỗng)
| Nhóm | Ngưỡng B7.8 | Số màn | Số phần tử đo | Dưới ngưỡng | Nút không nhãn | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| Explorer (gn/06) | 72 pt | 23 | 132 | **0** | 0 | |
| Discoverer | 56 pt | 6 màn bài học (test có sẵn `LessonUITests/testEveryButtonIsAtLeast56ptAndLabelled`, xanh) + 4 màn mở app | không xuất số | **0** | 0 | số phần tử không in ra log |
| Scientist (earth-sun-and-moon 2) | 48 pt | 26 | 200 | **0** | 0 | 1 góp ý: `lesson.read.fact_tag` 121×48 (mức 48–56) ở đoạn đọc 6 |

### Kết quả audit (`performAccessibilityAudit`, gộp 7 loại như test sẵn có)
Màn đã audit: Explorer 8 (khởi động câu 1, Học trang 1, Chơi giỏ, quiz câu 1, kết quả câu 1, quiz câu 6, Tổng kết 1, Thưởng); Scientist 9 (khởi động câu 1, Đọc đoạn 1, Dừng lại nghĩ, Chơi bảng, thí nghiệm vật liệu, quiz câu 1, câu hỏi mở, Tổng kết 1, Thưởng); Discoverer 6 màn + 4 màn mở app: test sẵn có, xanh. Số thô theo loại: Explorer Dynamic Type 52 / contrast 5 / "potentially inaccessible text" 2; Scientist Dynamic Type 96 / contrast 10 / textClipped 4.
Sau khi bỏ phần được cho phép (Dynamic Type "partially unsupported" theo trần B7.8) và **nhiễu do chính test** (phần tử probe `-SKPlayProbe`, chữ " " rộng 0,33 pt ở (0,33; 58,8), gây "Dynamic Type unsupported" và vài "contrast" trên màn Chơi: test sẵn có `LessonUITests` không bật probe nên không gặp), còn các phát hiện thật ở bảng lỗi bên dưới.

### Chữ to nhất (AccessibilityXXXL, app chặn ở trần xxxLarge), mỗi nhóm một bài chạy hết tới Thưởng
Explorer 23 màn, Discoverer 18 màn, Scientist 26 màn: 3/3 nhóm chạy hết bài. `.textClipped` thật: Explorer 0; Discoverer 1; Scientist 2 loại (chủ đề phụ ở đầu màn, chữ nút "Step 1 done"). Chữ ra ngoài cửa sổ: 0 thật. Chồng nút: kết quả thô 1 (Explorer) + 4 (Discoverer) + nhiều (Scientist), **đều là nhiễu của phép đo** (chữ nằm trong vùng cuộn, khung kéo xuống dưới thanh nút cố định ở đáy hoặc chỉ chạm mép 0,8 pt; xem ảnh `sk019-xxxl-discoverer-reward.png`, `sk019-xxxl-scientist-experiment-materials-*.png`: nội dung cuộn đúng dưới thanh nút). Một chỗ thật hơn: Explorer Chơi giỏ, nhãn đếm "1/3" đè lên mép giỏ (thiết kế nhãn dán, không phải lỗi). Đã xem bằng mắt `sk019-xxxl-explorer-quiz`, `-explorer-reward`, `-discoverer-quiz`, `-discoverer-reward`, `-scientist-quiz`, `-scientist-reward`, và bản thường `sk019-explorer-quiz`/`-reward`: bố cục chịu được chữ to nhất, riêng các chỗ bị cắt ở bảng lỗi.

### Giảm chuyển động hệ thống (pha 2)
`defaults write … ReduceMotionEnabled -bool YES` đã đọc lại `1`; test chạy thật, không skip. `LessonUITests/testGoldenPathWithSystemReduceMotion` xanh (96 s). `testSystemReduceMotionExplorerAndScientist` xanh (212 s): Explorer thẻ bay vào giỏ ảnh sau chạm / +0,15 s / +0,3 s giống nhau, thẻ rời kệ; Explorer thẻ thưởng ảnh lúc hiện tiêu đề = sau 0,3 s = sau 1,5 s; Scientist thẻ thưởng giống y hệt. Sau lượt đã ghi `-bool NO` và đọc lại `0`. Giới hạn: ảnh "bay vào giỏ" chụp sau khi lệnh chạm trả về (XCUI đợi app rảnh) nên chỉ chứng minh không còn chuyển động sau chạm; bản đối chứng bật chuyển động không chạy trong lượt này.

### Âm thanh qua probe
`AudioUITests/testEveryListenButtonAndWordSpeaksEnglish` và `testVoiceOverStopsAutoplayOnly` xanh (2/2). Mọi test mới dùng `SKApp.make()` nên có cờ tắt tiếng.

### Bảng lỗi (đều thuộc nhóm "Lỗi" hoặc "Góp ý"; **không có lỗi chặn**)
Mọi dòng dưới đây cần pm mở ticket sửa riêng giao ios-dev (mã SK kế tiếp còn trống; tôi không tự gán mã). File:dòng là nơi test báo; dòng của code app chưa xác định (tester không sửa/đọc sâu code sản phẩm).

**Lỗi**
| # | Nhóm · màn | Tái hiện | Mong đợi | Thực tế | Ảnh | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Scientist · mọi màn có tiêu đề bài (Đọc, Dừng lại nghĩ, Từ vựng, câu hỏi mở) | Mở bài 2 `earth-sun-and-moon`, chữ mặc định, chạy `performAccessibilityAudit` ở Đọc đoạn 1 | Dòng phụ đầu màn "Hệ Mặt Trời và trọng lực · Lesson 2/8" đọc trọn | audit `textClipped` ngay ở cỡ chữ mặc định: khung 213×15 pt, chữ bị cắt (cũng ở "Home experiment · 10 minutes" ở màn thí nghiệm) | `sk019-audit-scientist-read-paragraph-1-Hệ-Mặt-Trời-và-trọng-lực-·-Lesson-2-8.png` | `SK019GoldenPathUITests.swift:449` (assert cuối), log `sk019-p1b.log`; ở XXXL hiện "Home experiment · 10 min…" có dấu ba chấm (`sk019-xxxl-scientist-experiment-materials-Home-experiment-·-10-minutes.png`) |
| 2 | Discoverer · Chơi giỏ, XXXL | Mở bài mẫu `87429abc…`, đặt chữ `AccessibilityXXXL`, đến Chơi | Câu hỏi của chú gấu hiển thị trọn | "Which basket fits each place? Water covers…" bị cắt bằng "…", phần "Water covers most of Earth." mất ở dòng EN (dòng VI vẫn đủ) | `sk019-xxxl-discoverer-play-baskets-Which-basket-fits-each-place?-Water-covers-most-of-Earth..png` | `SK019GoldenPathUITests.swift:103` |
| 3 | Scientist · thí nghiệm bước 1, XXXL | Đến "Step 1/4" ở chữ to nhất | Chữ nút chính đọc trọn | Nút đỏ "STEP 1 D…" (Step 1 done) bị cắt | `sk019-xxxl-scientist-experiment-step-1-Step-1-done.png` | cùng `:103` |

**Góp ý**
| # | Nhóm · màn | Mô tả | Ảnh |
| --- | --- | --- | --- |
| 4 | Explorer · Học trang 1, Scientist · câu hỏi mở | Nút "VI" audit đo tương phản thấp (chữ xanh trên nền kem trong chip). Mắt thường đọc được; ghi để designer kiểm số đo | `sk019-audit-explorer-learn-page-1-VI.png` |
| 5 | Explorer · Chơi giỏ | Audit: tương phản thấp ở nhãn đếm "2/3", "3/3" trên giỏ mờ, ở khung giỏ đang mở và ở lời bóng thoại tiếng Việt; thêm 2 cảnh báo "Potentially inaccessible text" (chữ vẽ không qua accessibility API; có thể là nhãn trên giỏ) | `sk019-audit-explorer-play-baskets-3-3.png`, `…-2-3.png`, `…-Ăn-thực-vật.-Em-chạm….png` |
| 6 | Scientist · Dừng lại nghĩ | "No marks here. Read on to check." tương phản thấp ở audit | `sk019-audit-scientist-read-stop-(think)-No-marks-here.-Read-on-to-check..png` |
| 7 | Scientist · quiz câu 1 (thẻ từ vựng) | Audit tương phản: nhãn "mass", "force", "horizon" trên thẻ có ảnh (nhãn dán đáy thẻ). Mắt thường đọc rõ (ảnh `sk019-xxxl-scientist-quiz.png`) | (không có ảnh riêng) |
| 8 | Scientist · Đọc đoạn 6 | `lesson.read.fact_tag` 121×48 pt: đúng ngưỡng 48, dưới 56 mong muốn | log `sk019-p1b.log` |
| 9 | Discoverer · quiz câu 1 "Which one is land?" | Ảnh lựa chọn đầu là hồ nhiều cây phản chiếu mây, dễ gây nhầm với đất liền; nhờ biên tập viên xem lại ảnh (nội dung, không phải lỗi app) | `sk019-xxxl-discoverer-quiz.png` |
| 10 | Mọi nhóm | Đã gặp 1 đoạn "Review tomorrow for the 3rd star · mastery" ở thưởng Explorer XXXL: chấm giữa câu xuống dòng riêng, trông lệch | `sk019-xxxl-explorer-reward.png` |

### Việc test tự sửa (lỗi do chính test viết, ghi rõ, không phải lỗi app)
- `measure()` ban đầu lọc bằng `isHittable`; trên bảng Chơi của Scientist, thẻ nằm trong dải cuộn ngang làm `isHittable` ném "Activation point invalid" (cùng lỗi ghi ở `PackPlay.showCard`) nên `testScientistTouchTargetsAndAudit` dừng ở màn Chơi ở lần chạy đầu. Đã đổi sang lọc bằng khung nằm trong cửa sổ, build lại và chạy lại đúng test đó một lần (đúng luật ticket); Explorer chạy bằng phiên bản cũ của `measure()` (cho cùng kết quả 0 dưới ngưỡng).
- Audit và đo chữ chồng nút chưa lọc được hai nguồn nhiễu: phần tử probe `-SKPlayProbe` (nên bỏ `PlayDrag.probe` khỏi launch args hoặc lọc nhãn " " rộng < 2 pt) và chữ trong vùng cuộn nằm dưới thanh nút cố định (chỉ so khung khi `isHittable` hoặc bỏ phần dưới thanh nút). Vì lý do này 3 test SK019 hiện kết luận "đỏ" cả khi chỉ còn phát hiện thật bên trên. Chưa sửa tiếp trong lượt này vì ticket chỉ cho chạy lại mỗi test tối đa một lần.

### Đối chiếu tiêu chí nghiệm thu
- [x] Một máy đúng UDID; không máy nào khác được boot.
- [x] Tổng ≤ 60 phút (~57), có số phút từng phần.
- [x] Luồng vàng 3/3 nhóm; Discoverer đủ hai đường; ảnh quiz + Thưởng mỗi nhóm có.
- [x] Dừng giữa bài.
- [x] Bảng vùng chạm: 0 dưới ngưỡng cả ba nhóm, 0 nút không nhãn.
- [ ] Audit: chạy đủ số màn (8 / 9 / 6) nhưng còn phát hiện thật (lỗi 1, góp ý 4–7); các test SK019 đỏ.
- [ ] Chữ to nhất: chạy hết 3/3 nhóm nhưng có 3 chỗ cắt thật (lỗi 1–3).
- [x] Giảm chuyển động: pha 2 chạy thật không skip, 3 ảnh trước/sau giống nhau, đã trả về NO. (Ghi chú: nhóm Discoverer không có ảnh trước/sau riêng; pha 2 phủ Explorer và Scientist theo ticket, Discoverer bằng `testGoldenPathWithSystemReduceMotion`.)
- [x] Âm thanh probe 2/2.
- [x] Chỉ thêm `apps/ios/ScienceKidsUITests/SK019GoldenPathUITests.swift` (mới, chưa trong git) và mục này.
- [ ] Báo cáo "đạt để lên máy thật": **chưa**; chờ sửa mục Lỗi 1–3 rồi chạy lại.
- [ ] Commit: chưa (không đạt và yêu cầu phiên là không commit).

## Sửa vòng 2 (ios-dev, 13/12)

Sửa 3 dòng "Lỗi" (#1–#3) trong `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/` (code các màn nằm ở package SKKit, không ở target `ScienceKids`); không đụng `ScienceKidsUITests/`.

| # | File · chỗ sửa | Cách sửa | Lý do |
| --- | --- | --- | --- |
| 1 | `ScientistParts.swift`, `ScientistHeader.titles` (dòng phụ, ~dòng 154–161) | `lineLimit(2)` + `fixedSize(vertical: true)` cho cả iPhone (trước: iPhone 1 dòng, chỉ iPad 2 dòng) | "Hệ Mặt Trời và trọng lực · Lesson 2/8" và "Home experiment · 10 minutes" (cùng khe `subtitle`) dài hơn 213 pt ở cỡ mặc định; cho xuống dòng thay vì cắt, chữ không co. Đầu màn cao thêm một dòng caption khi tên chủ đề dài. |
| 2 | `PlayParts.swift`, `DiscovererPlayMessageRow` (+ `MessageRowHeight` mới, `static func grows`) | Cỡ chữ lớn hơn mặc định (`dynamicTypeSize > .large`): bỏ `lineLimit` hai dòng EN/VI, `fixedSize(vertical:)`, hàng cao tối thiểu `height` và giãn theo chữ. Cỡ mặc định giữ nguyên hàng cao cố định (SK-079 B: câu dài không xê dịch giỏ). | Ở XXXL hàng 100–118 pt không đủ cho "Which basket fits each place? Water covers most of Earth." nên cắt "…". Trang Chơi đã cuộn (`PaperFrame(scrolls: true)`). |
| 2b | `SortStep.swift`, `wantedDragMode` (~dòng 683) + env `dynamicTypeSize` | Discoverer: khi hàng giãn (`grows`) thì kéo kiểu `.hold` thay vì `.immediate` | Hàng giãn làm trang có thể cuộn; `.immediate` tắt cuộn sẽ khiến kệ dưới không với tới được. |
| 3 | `ScientistParts.swift`, `ScientistMainButton` (~dòng 435–445) | `lineLimit(2)` (trước 1), `multilineTextAlignment(.center)`, `fixedSize(vertical: true)`; vẫn giữ `minimumScaleFactor 0.6` | "STEP 1 DONE" cạnh "Làm sau" 128 pt bị cắt "STEP 1 D…". Nay xuống dòng; mặt nút giữ `minHeight = max(buttonFaceHeight, touchTarget 48)` và cao thêm theo dòng thứ hai, vùng chạm ≥ 48 pt. Áp cho mọi nút chính Scientist (Đọc, thí nghiệm, câu hỏi mở): nhãn dài ở cỡ mặc định giờ xuống dòng trước khi co chữ. |

Build: `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/dd019 -quiet` → exit 0, không error, không warning mới ở 3 file (log `apps/ios/build/sk019-iosdev-build.log`). Không boot simulator, không chạy UI test (tester chạy lại 3 test SK019).

Chưa chắc / tester cần xem:
- Ảnh XXXL Discoverer Chơi giỏ và Chơi `arrange_board` (cùng hàng `DiscovererPlayMessageRow`): bong bóng không còn kéo đầy chiều cao tối thiểu khi chữ ngắn hơn (hàng canh giữa trong khung min). Trên iPad ở chữ lớn, hàng Arrange cũng giãn (chưa kiểm, ngoài phạm vi lượt này).
- Probe `-SKPlayProbe` (`BubbleLineProbe`) vẫn đo theo số dòng cũ (2+2 / 5) nên ở chữ lớn có thể báo `cut` dù bong bóng hiện đủ; test dựa vào probe ở chữ lớn nên đọc `textClipped` của audit thay vì probe.
- Nút chính Scientist ở cỡ mặc định với nhãn dài (VD "Pick what you saw", tiếng Việt) giờ có thể hai dòng thay vì co chữ; designer xem lại ảnh nếu cần.

## Kết quả vòng 2

Tester, 13/12/2026. Không commit. Một máy iPhone 16 `3E0435D8…` (iOS 18.3), tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`; không có tool simulator control nên bỏ bước VOLUME_DOWN. ReduceMotion hệ thống đọc lại = 0 (tắt) trước lượt. Build-for-testing lại (file test biên dịch được, 13 s). Sau lượt đã `shutdown`, 0 máy đang chạy.

### Kết luận
**Ba lỗi cắt chữ vòng 1 (#1–#3) ĐÃ SỬA**: `textClipped` = 0 ở mọi màn của cả 3 nhóm ở chữ XXXL (Explorer 23 màn, Discoverer 18, Scientist 26), và audit Scientist cỡ mặc định không còn `textClipped` (dòng phụ, nút STEP 1). Không hồi quy: 11/11 test luồng vàng và kéo giỏ xanh.
**3 test SK019 vẫn đỏ, không phải vì lỗi cắt chữ** mà vì (a) audit tương phản (góp ý cũ #4–#7, test đang assert cứng) và (b) phép đo "chữ chồng nút" vẫn nhiễu. Kết luận: **không đạt theo chữ test SK019 (3 fail); đạt về phần sửa lỗi và hồi quy**. Đề nghị pm: hạ tương phản thành "góp ý cho designer" (không assert) và để tester vá nốt lọc nhiễu "crossing", rồi chấp nhận SK-019; không cần ios-dev sửa thêm.

### Số test (14 test, 1 lượt, 28 phút 58 s, log `apps/ios/build/sk019-r2.log`)
Pass 11, fail 3, skip 0.
| Test | Kết quả | Giây |
| --- | --- | --- |
| SK019 testExplorerTouchTargetsAndAudit | fail | 108 |
| SK019 testScientistTouchTargetsAndAudit | fail | 180 |
| SK019 testLargestTextEveryGroup | fail | 430 |
| LessonUITests testGoldenPathAllRight (Explorer) | pass | 93 |
| LessonUITests testEveryButtonIsAtLeast56ptAndLabelled | pass | 109 |
| SK047 testDiscovererGoldenFlowWithHintAndRecap | pass | 102 |
| SK101 testExperimentAllTheWay, testReadThenLaterThenOpenQuestion (Scientist) | pass | 75 + 68 |
| SK102 testLesson2WithExperimentToReward (Scientist) | pass | 124 |
| SK071 testDiscovererRealBasketsToReward | pass | 99 |
| SK079 testDiscovererBaskets, testDragWithMotion (kéo giỏ Discoverer, chế độ .hold) | pass | 67 + 21 |
| SK117 testEarthLesson4BasketsToReward, testSolarLesson8ThreeBasketsToReward | pass | 111 + 106 |

### Chi tiết 3 test đỏ
- Explorer: vùng chạm 0 dưới 72 pt; fail duy nhất ở `SK019GoldenPathUITests.swift:461`: audit "Contrast failed" nút "VI" ở Học trang 1 (cùng góp ý #4); thêm "Potentially inaccessible text" ở Chơi giỏ (#5).
- Scientist: vùng chạm 0 dưới 48 pt; fail ở `:461`: tương phản thấp ở "Quả táo có ít khối lượng nhất…", "Weaker pull", "Kéo yếu hơn", "Apple" (Chơi bảng), "force/horizon/mass" (quiz câu 1), "VI" (câu hỏi mở). Không còn `textClipped`. `lesson.read.fact_tag` 121×48 (góp ý #8).
- Chữ to nhất (`:103`): clipped 0, outside 0 thật ở cả 3 nhóm. Còn lại chỉ "crossing": Explorer "1/3" đè mép giỏ (nhãn dán theo thiết kế); Scientist 13 dòng "chữ chồng nút" ở Dừng lại nghĩ, thí nghiệm, câu hỏi mở, Tổng kết, đều là chữ trong vùng cuộn nằm sau thanh nút cố định hoặc chính chữ của nút (vd "Quiz", "Next" so với nút "Next"): nhiễu phép đo, test cần lọc thêm.

### Ảnh
`apps/ios/build/sk019-shots-r2/` (20 file). Test chỉ chụp khi có lỗi, nay 3 chỗ từng bị cắt không còn lỗi nên **không có ảnh riêng**: chưa xem bằng mắt dòng phụ Scientist cỡ mặc định, câu hỏi giỏ Discoverer XXXL, nút STEP 1 XXXL, và nút chính Scientist 2 dòng (bằng chứng là số đo `clipped 0`). Đã xem `sk019-scientist-play.png` và `sk019-xxxl-scientist-play.png` (câu hỏi bong bóng, đủ chữ EN+VI ở cả hai cỡ, không cắt, bố cục ổn). Nếu pm cần ảnh 3 chỗ, tester chụp riêng 1 lượt ngắn.

### Góp ý cho designer
Tương phản đo thấp (không đổi so với vòng 1): chip "VI", nhãn dưới thẻ có ảnh (force/horizon/mass, Apple), "Weaker pull"/"Kéo yếu hơn", lời bóng thoại tiếng Việt ở Chơi bảng. Mắt thường đọc được; cần designer kiểm tỉ số.

## Kết quả vòng 3

Tester, 13/12/2026. Không commit. Một lượt, 3 test SK019, iPhone 16 `3E0435D8…`, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, ReduceMotion hệ thống = 0, không có tool simulator control nên bỏ VOLUME_DOWN. Đã `shutdown`, 0 máy đang chạy. Chỉ sửa file test (`ScienceKidsUITests/SK019GoldenPathUITests.swift`): contrast thành góp ý, lọc crossing theo quyết định 9, thêm 4 ảnh. Biên dịch ngay, không chạy lại. Log `apps/ios/build/sk019-r3.log`, ảnh `apps/ios/build/sk019-shots-r3/` (17 file).

### Kết luận: KHÔNG ĐẠT theo chữ test (3/3 fail, 735 s), nhưng không có lỗi cắt chữ, không có vùng chạm dưới sàn
Pass 0, fail 3, skip 0. Fail còn lại không phải contrast và không phải cắt chữ:
| Test | Fail vì | Dòng |
| --- | --- | --- |
| testExplorerTouchTargetsAndAudit (113 s) | audit "Potentially inaccessible text" (loại 2, elementDetection) ở màn Chơi giỏ, không gắn element | :474 |
| testScientistTouchTargetsAndAudit (182 s) | cùng loại, ở màn Chơi bảng, không gắn element | :474 |
| testLargestTextEveryGroup (440 s) | còn 10 dòng "crossing" ở Scientist XXXL (Dừng lại nghĩ, thí nghiệm vật liệu/giải thích, câu hỏi mở), clipped 0, outside 0 ở cả 3 nhóm | :103 |

- Vùng chạm: Explorer 0 dưới 72 pt (23 màn, 133 nút), Scientist 0 dưới 48 pt (26 màn, 200 nút); góp ý cũ `lesson.read.fact_tag` 121×48.
- Chữ XXXL: Explorer 23, Discoverer 18, Scientist 26 màn; `textClipped` = 0, chữ rời cửa sổ = 0.
- "Potentially inaccessible text": audit báo một phần tử vẽ chữ nhưng không có trong cây trợ năng, không nêu phần tử; nghi là chữ vẽ trong thẻ/hình ở màn kéo (vd nhãn vẽ trong tranh). Cần ios-dev xác định phần tử (audit không chỉ ra), hoặc pm chốt cho phép như góp ý. Chưa thể coi là lỗi chặn.
- Crossing còn lại là nhiễu đo, không phải chồng thật: chữ nằm dưới thanh nút cố định trong vùng cuộn mà `app.scrollViews` không trả về (vd "Gravity speeds up…" cao 239 pt kéo dài dưới nút "Next"), nhãn của nút lớn hơn khung nút con ("Quiz", "Next", "See the model answer"), và 1 chỗ chạm 0,7 pt ("Stop and think" sát nút "light"). Đề xuất: pm chấp nhận, hoặc tester vá lọc theo "chữ có phần khung ngoài cửa sổ" ở lượt kế.

### Nhận xét ảnh (xem bằng mắt)
- `sk019-scientist-read1.png` (Đọc, cỡ mặc định): dòng phụ "Hệ Mặt Trời và trọng lực · Lesson 2/8" xuống 2 dòng, "2/8" mồ côi dòng dưới; không bị cắt, không đè chip VI. Góp ý nhẹ: trộn VI trong tiêu đề, EN "Lesson" trong dòng phụ.
- `sk019-scientist-step1.png` và `sk019-xxxl-scientist-step1.png`: nút chính "STEP 1 DONE" xuống 2 dòng ở CẢ cỡ mặc định lẫn XXXL (kèm mũi tên bên phải). Đọc đủ, không cắt, nút cao đủ; nhưng 2 dòng ở cỡ mặc định trông chật và lệch cân với nút "LATER" 1 dòng. Góp ý designer: rút chữ ("DONE") hoặc co rộng nút "LATER", hoặc cho mũi tên xuống dưới; không phải lỗi.
- `sk019-xxxl-discoverer-baskets.png`: câu hỏi giỏ XXXL (EN 4 dòng + VI 3 dòng) vừa trong bóng thoại, không cắt; ba giỏ và thẻ đủ chữ; thẻ cuối "Ha Long Bay" bị đáy màn hình/thanh home cắt vì lưới cuộn, đúng hành vi cuộn.

### Góp ý tương phản cho designer (không assert, đo audit)
- Explorer: chip "VI" ở Học trang 1 (301,237 72×72).
- Scientist Chơi bảng: "Quả táo có ít khối lượng nhất. Tiếp theo là gì?" (lời bóng thoại VI), "Kéo yếu hơn", "Apple" (nhãn dưới thẻ có ảnh).
- Scientist quiz câu 1: nhãn dưới thẻ có ảnh "force", "mass", "horizon".
- Scientist câu hỏi mở: chip "VI" (307,782 56×56).
Cần designer đo tỉ số (chữ nhỏ cần 4,5:1) và sửa màu chip VI, nhãn trên nền ảnh.

### Đề nghị cho pm
Phần sửa lỗi cắt chữ và hồi quy đạt (vòng 2: 11/11). Hết 3 vòng, theo luật chuyển ghi `docs/cho-duy.md` hoặc chấp nhận có điều kiện: (1) cho phép "Potentially inaccessible text" ở màn Chơi như góp ý, ticket ios-dev riêng nếu muốn tìm phần tử; (2) crossing còn lại là nhiễu đo.
