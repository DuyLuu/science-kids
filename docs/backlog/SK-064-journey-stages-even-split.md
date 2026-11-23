# SK-064 · Chặng bản đồ chia đều 4–5 chủ đề, nhãn "Chặng n", áp cả ba nhóm

Trạng thái: review (PM nghiệm thu 22/11; tester chưa rà riêng, xem mục tester; chờ Duy review, commit) · Ngày: 2026-11-22 · Phụ trách: ios-dev (luật chia, test) · designer (spec, 4 artboard bản đồ) · pm (tài liệu) · Tester: tester
Nguồn: Duy 22/11 "làm đi, không cần confirm thêm": các câu còn chờ chốt theo đề xuất PM, trong đó có [SK-062](SK-062-discoverer-catalog-2026-11-20.md) câu hỏi 1, phương án **(B)**; [SK-057](SK-057-explorer-catalog-earth-sky.md) câu hỏi 1 (Explorer giữ luật năm Oak tạm, chờ xét lại cả ba nhóm); [SK-034](SK-034-journey-roadmap.md) (Duy 10/11: "Chặng n", không ghi Year); `design/play-ui/journey-roadmap-spec.md` mục 2 ý 3, mục 6, 7, 10, 12, 13 câu 4; `apps/ios/Packages/SKKit/Sources/ContentKit/JourneyProgress.swift:145–178` (`JourneySegment.of`, luật hiện hành gom chủ đề liền nhau cùng `oakYear`).

## Mục tiêu

Bé ở cả ba nhóm thấy bản đồ Hành trình chia thành các chặng đều nhau, 4–5 chủ đề một chặng, nhãn "Chặng *n*", để mỗi chặng là một đích ngắn vừa sức thay cho các chặng một chủ đề lẻ do luật năm Oak sinh ra (Discoverer đang ra 7 chặng, ba chặng chỉ có một chủ đề).

## Phạm vi / Ngoài phạm vi

### Phạm vi

**1. Luật chia chặng (chốt, xem Quyết định 2, 3)**

*N* = số chủ đề trên hành trình của nhóm (mọi `JourneyStop`, gồm cả chủ đề chỉ có trong nội dung).
- *N* = 0: không có chặng.
- Số chặng *k* = ⌈*N* / 5⌉: tối đa 5 chủ đề một chặng, ít chặng nhất có thể.
- Chia đều: mỗi chặng ⌊*N* / *k*⌋ chủ đề; phần dư *r* = *N* mod *k* chia cho *r* chặng **đầu**, mỗi chặng thêm 1.
- Giữ thứ tự hành trình. Không nhìn `oakYear`, mạch, mức hay trạng thái của chủ đề.

| *N* | Chặng | *N* | Chặng |
| --- | --- | --- | --- |
| 0 | không có | 10 | 5 · 5 (**Explorer**) |
| 1–5 | *N* (một chặng) | 11 | 4 · 4 · 3 |
| 6 | 3 · 3 | 12 | 4 · 4 · 4 |
| 7 | 4 · 3 | 13 | 5 · 4 · 4 |
| 8 | 4 · 4 | 14 | 5 · 5 · 4 (**Discoverer**) |
| 9 | 5 · 4 | 15 | 5 · 5 · 5 |
| | | 16 | 4 · 4 · 4 · 4 (**Scientist**) |
| | | 17 | 5 · 4 · 4 · 4 |

**Kết quả theo danh mục hiện hành** (40 chủ đề, sau SK-062):

| Nhóm | Trước (luật năm Oak) | Sau | `stopRange` | `topicCount` |
| --- | --- | --- | --- | --- |
| Discoverer (14) | 7 chặng `[5, 1, 2, 1, 1, 2, 2]` | **3 chặng** | `[0..<5, 5..<10, 10..<14]` | `[5, 5, 4]` |
| Explorer (10) | 6 chặng `[1, 2, 2, 2, 1, 2]` | **2 chặng** | `[0..<5, 5..<10]` | `[5, 5]` |
| Scientist (16) | 3 chặng `[3, 6, 7]` | **4 chặng** | `[0..<4, 4..<8, 8..<12, 12..<16]` | `[4, 4, 4, 4]` |

Discoverer: Chặng 1 #1–#5 (`new-earth-surface` … `new-weather`); Chặng 2 #6–#10 (`rocks-and-soils`, `new-solar-system`, `new-oceans`, `introduction-to-states-of-matter-and-changing-states`, `new-rivers-and-lakes`); Chặng 3 #11–#14 (`what-plants-do-and-what-they-need` … `living-things-and-the-environment`). Explorer: Chặng 1 #1–#5, Chặng 2 #6–#10.

**2. App (ios-dev).** Chỉ `apps/ios`.
- `Packages/SKKit/Sources/ContentKit/JourneyProgress.swift:145–178`: `JourneySegment.of(_:)` theo luật mục 1. Bỏ thuộc tính `oakYear` của `JourneySegment` (không màn nào hiện, Duy bỏ Year từ 10/11). Đề xuất tách một hàm thuần cho kích thước chặng (ví dụ `JourneySegment.sizes(forTopicCount:)`, hằng số 5) để test bảng; tên do ios-dev chọn. Sửa chú thích (đang ghi "same Oak year", "Discoverer: 1–5, 6–11 (Year 3), 12–17 (Year 4)").
- Giữ `JourneyTopic.oakYear` (`Journey.swift:21–23`) và `Syllabus.TopicEntry.oakYear` (`Syllabus.swift:107`): là dữ liệu danh mục, test đang kiểm; chỉ sửa chú thích "dùng để chia chặng" thành "không còn dùng để chia chặng (SK-064)".
- Chuỗi: **không đổi key, không thêm chuỗi.** App đã không có chữ Year ở chặng từ 10/11 (SK-034): `home.journey.segment %lld` "Chặng %lld" / "Stage %lld", `home.journey.segment_done %lld %lld` "%1$lld/%2$lld xong" / "done", `home.journey.segment_a11y %lld %lld %lld` "Chặng %1$lld, đã xong %2$lld trên %3$lld chủ đề" / "Stage %1$lld, %2$lld of %3$lld topics done". Key `home.journey.segment_year_done` chưa từng vào app; `ScienceKidsTests/InfoPlistTests.swift:155–157` kiểm nó vắng mặt: giữ test này.
- Test:
  - `Packages/SKKit/Tests/ContentKitTests/JourneySegmentTests.swift`:
    - `:6–7` chú thích suite: luật chia đều, không theo năm Oak.
    - `stagesOfTheSyllabus` (`:9–37`): ba nhóm theo bảng kết quả mục 1; bỏ các dòng `oakYear` của chặng; giữ chú thích lịch sử, thêm một dòng SK-064.
    - `yearOfEachTopic` (`:39–54`): giữ phần năm Oak của từng chủ đề (dữ liệu). Chủ đề fixture ngoài danh mục nối sau #14 nên Discoverer có 15 chủ đề: chặng `[0..<5, 5..<10, 10..<15]`; bỏ kiểm `oakYear` của chặng.
    - `doneCountAndBreaks` (`:56–79`): viết lại. Năm khác nhau không còn cắt chặng: 4 chủ đề năm 3, 3, 4, 3 → một chặng `0..<4`, `doneCount` 2; hành trình rỗng → không chặng.
    - Thêm test bảng *N* = 0…17 theo bảng mục 1.
  - `ScienceKidsTests/JourneyMapAppTests.swift:41–88` (`mapItemsOfEachGroup`): Discoverer `3 + 14 + 1` = 18 mục, `Array(0..<18)`, 18 id; cột mốc ở `[0, 6, 12]`; cờ 14 chủ đề, 0 xong; Explorer `2 + 10 + 1`; Scientist `4 + 16 + 1`; chiều cao bản đồ ở 390 pt = **2058** (34 + (592 + 592 + 468) + 2 × 104 + 110 + 54; cùng công thức chú thích `:82–85`).
  - `ScienceKidsUITests/SK061SkyRunUITests.swift:4`, `:44–45`, `:52`: Explorer còn 2 chặng: `home.segment.2` có, `home.segment.3` không. Test này chỉ chạy khi có `SK_SHOT_DIR`; sửa và build.
  - Không đổi: `IPadLayoutUITests.swift:149` (`home.sidebar.segment.1` vẫn có); `DesignSystemTests/JourneyMapGeometryTests.swift` (số của canvas 10/11, 5 + 6 + 6, là test hình học thuần không gắn danh mục; chỉ sửa chú thích nếu muốn ghi "canvas 10/11").
- Grep lại `apps/ios` sau khi sửa: `\.oakYear` chỉ còn ở chủ đề, danh mục và test của chúng; không còn `0..<22`, `7 + 14`, `6 + 10`, `3 + 16`, `2362`, "same Oak year".

**3. Spec và canvas (designer).** Chỉ `design/`.
- `design/play-ui/journey-roadmap-spec.md`:
  - mục 2 ý 3: thay luật gom theo `oakYear` bằng luật mục 1 (công thức, bảng *N*, kết quả ba nhóm); bỏ đoạn 7 chặng và A/B/C. Ý 1 (năm Oak): ghi "không còn dùng để chia chặng (SK-064)". Luật nằm ở đây để Android làm theo sau beta.
  - mục 1 (dòng 17–21): tình huống artboard và ghi chú "chờ câu hỏi 1" theo bản vẽ mới.
  - mục 6 (dòng 98), mục 7 (dòng 108): dòng 2 của cột mốc chỉ "0/5 xong", bỏ "Year 3 ·" và câu "chặng không có năm".
  - mục 10 (dòng 219): nhãn VoiceOver cột mốc như app: "Chặng 2, đã xong 0 trên 5 chủ đề".
  - mục 12 (dòng 240–246): bỏ dòng `segment_year_done`; `segment_a11y` ba tham số, không Year; bảng khớp key app đang có (`segment`, `segment_done`, `segment_a11y`, `finish`, `finish_done`, `stars_a11y`).
  - mục 13 câu 4: ghi "Đã chốt 22/11 (Duy, theo PM): chia đều 4–5 chủ đề, SK-064".
- Vẽ lại bốn artboard `design/play-ui/project/Discoverer-Home-Roadmap.dc.html`, `-Full`, `-B`, `-B-Full`: 14 chủ đề danh mục 22/11 với icon hiện hành (40 icon, SK-062); 3 cột mốc, 5 · 5 · 4; chữ cột mốc "Chặng *n*" / "*x*/*y* xong", không chữ Year; không còn *Ăn uống lành mạnh*. Tình huống khớp nội dung thật sau SK-062: #1 đang học (thẻ Học tiếp), #2 đã xong, #3–#6 chưa học (có bài đã soạn), #7–#14 Sắp có. Vùng bản đồ `-Full` (A) cao theo công thức spec mục 6: 2058 ở bề rộng 390. Không đổi tên màn; đổi khung thì sửa `canvas.json`. Không publish.

**4. Tài liệu (pm), khi đóng ticket.** Ghi kết quả chốt vào SK-062 (câu 1), SK-057 (câu 1), SK-034; `syllabus.md` mục 0 (dòng 22/11) và mục 8 câu 4; `technical-plan.md` A5 (các dòng 19/11–22/11 nói "giữ luật chia chặng"); `docs/backlog/README.md`, `docs/tasks.md`.

### Ngoài phạm vi

- Phương án (C), ghi chặng và tên chặng tay trong danh mục ("Vũ trụ", "Nước trên Trái Đất"): để dành khi chốt lộ trình Scientist. Không đổi schema, `validate`, danh mục, server.
- Tiêu đề "Hành trình Year 3" (`home.journey.title`, năm học của bé theo hồ sơ): không phải nhãn chặng, giữ.
- Hình cột mốc, cờ đích, khoảng cách và đường đi (`JourneyMapGeometry`), vòng bài, sao, trạng thái chủ đề: không đổi.
- Artboard iPad, artboard bản đồ cho Explorer, Scientist: không có, không vẽ thêm.
- Android: làm theo spec mục 2 khi dựng (sau beta).

## Tiêu chí nghiệm thu

PM nghiệm thu 22/11. Bằng chứng ở "Ghi chú ios-dev", "Ghi chú designer" bên dưới và SK-062 "Ghi chú ios-dev" Lượt 4.

### ios-dev
- [x] `JourneySegment.of` theo luật mục 1; `JourneySegment` không còn `oakYear`; `grep -n oakYear apps/ios/Packages/SKKit/Sources/ContentKit/JourneyProgress.swift` → không dòng nào. *(PM đọc `JourneyProgress.swift:166–189`: `sizes(forTopicCount:)` đúng công thức, `of(_:)` chỉ cắt theo kích thước.)*
- [x] Test bảng *N* = 0…17: kích thước chặng đúng bảng mục 1 (ví dụ 0 → `[]`, 6 → `[3, 3]`, 11 → `[4, 4, 3]`, 14 → `[5, 5, 4]`, 16 → `[4, 4, 4, 4]`, 17 → `[5, 4, 4, 4]`). Với mọi *N*: mỗi chặng ≤ 5, chặng trước ≥ chặng sau, chênh nhau ≤ 1, tổng = *N*, `number` 1…*k*, `stopRange` nối liền phủ đủ `0..<N`. *(`stageSizesByTopicCount` bảng 0…17 và tính chất với 0…60; `stagesCoverTheJourney`.)*
- [x] `stagesOfTheSyllabus` trên danh mục thật: `stopRange` và `topicCount` ba nhóm đúng bảng kết quả mục 1; Discoverer `number` `[1, 2, 3]`.
- [x] `yearOfEachTopic`: năm Oak của các chủ đề giữ như cũ; với fixture ngoài danh mục, chặng Discoverer `[0..<5, 5..<10, 10..<15]`. `doneCountAndBreaks` viết lại như mục 2.
- [x] `JourneyMapAppTests.mapItemsOfEachGroup`: Discoverer 18 mục, cột mốc `[0, 6, 12]`, cao 2058; Explorer 13 mục; Scientist 21 mục.
- [x] `InfoPlistTests.roadmapStringsFillIn` không sửa và xanh. `Localizable.xcstrings`: không key `home.journey.segment*` nào có chữ "Year" ở EN hay VI.
- [x] `SK061SkyRunUITests` sửa số chặng Explorer, build được. *(Chỉ build, **chưa chạy**; cần `SK_SHOT_DIR`.)*
- [x] Unit test (`ContentKitTests`, `ScienceKidsTests` và các bộ khác) xanh trên simulator **iPhone 16**, một máy, chạy một lần; nên gom vào lần chạy chung của SK-062. Không dùng iPhone 16 Pro. `IPadLayoutUITests` chỉ build, ghi "chưa chạy". *(445 unit đạt, 0 đỏ; `IPadLayoutUITests` **chưa chạy**.)*
- [x] Chạy thử Trang chủ (cùng lần chạy): Discoverer 3 cột mốc "Chặng 1", "Chặng 2", "Chặng 3", dòng dưới "*x*/5 xong", "*x*/5 xong", "*x*/4 xong"; Explorer 2 cột mốc; Scientist 4; không chữ "Year" ở cột mốc. Chụp một ảnh bản đồ Discoverer, ghi đường dẫn vào ticket. *(Discoverer, Explorer kiểm trên máy, ảnh `sk062-01`, `-02`, `-03`, `-05`. Scientist **chưa kiểm trên máy**, chỉ unit test 4 chặng.)*

### designer
- [x] Spec mục 2 có luật mục 1, bảng *N*, kết quả ba nhóm; không còn đoạn 7 chặng, A/B/C. `grep -n "Year" design/play-ui/journey-roadmap-spec.md`: chỉ còn tiêu đề "Hành trình Year 3" và dòng lịch sử có ngày. *(`grep -nw Year` → 4 dòng: tiêu đề và 3 dòng lịch sử; 2 dòng nữa là tên biến `oakYear`.)*
- [x] Mục 6, 7, 10, 12, 13 câu 4 sửa như mục 3; bảng chuỗi mục 12 trùng key và câu chữ trong `Localizable.xcstrings`.
- [x] Bốn artboard: 14 chủ đề, 3 cột mốc 5 · 5 · 4, không Year, không *Ăn uống lành mạnh*; mở trên trình duyệt không lỗi; vùng bản đồ `-Full` cao 2058. Ghi chú designer trong ticket: tình huống vẽ, khung mới. *(Mở bằng Chrome headless, không có `support.js` của canvas; xem lại trên canvas khi publish.)*

### tester
Tester chưa rà riêng ticket này (lượt rà SK-062 đọc diff iOS lúc còn luật 7 chặng). PM kiểm thay hai ý đầu; ý ba **chưa kiểm**.
- [x] Đọc diff `JourneyProgress.swift` và test: luật đúng công thức, test bảng đủ *N* = 0…17, không còn test dựa vào năm Oak để cắt chặng. *(PM đọc code và tên, nội dung test theo ghi chú ios-dev.)*
- [x] Đọc kết quả test iOS (máy iPhone 16, số test, đỏ/xanh); xem ảnh bản đồ: số cột mốc, số chủ đề mỗi chặng, không Year. *(PM đọc kết quả Lượt 4: 479 test, 475 đạt, 0 đỏ, 4 skip; ảnh do phiên chính mô tả, PM chưa mở ảnh.)*
- [ ] Mở bốn artboard, so với spec và ảnh app: cùng 3 chặng 5 · 5 · 4, cùng câu chữ cột mốc. ***Chưa kiểm.***

### pm (đóng ticket)
- [x] SK-062, SK-057, SK-034, `syllabus.md`, `technical-plan.md`, `docs/backlog/README.md`, `docs/tasks.md` ghi luật mới và số chặng ba nhóm, có ngày; không còn chỗ nào nói "giữ luật năm Oak" như luật hiện hành. *(22/11.)*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:**
- Sau SK-062 bước 6 (ios-dev đã sửa `JourneySegmentTests`, `JourneyMapAppTests` theo luật cũ, 7 chặng; chưa commit). Làm tiếp trên nhánh hiện tại, sửa thẳng lên các test đó. Nên xong trước lần chạy gom trên iPhone 16 của SK-062/SK-063 để chỉ chạy test một lần.
- Designer vẽ lại artboard dùng icon và danh mục của SK-062 (đã giao 22/11).
- SK-034 (in_progress) đóng sau ticket này, vì spec mục 13 câu 4 là của SK-034.
- Không cần dev: không đổi schema, danh mục, gói nội dung, RPC.

**Quyết định đã ghi:**
1. *(Duy 22/11, "làm đi, không cần confirm thêm", chốt theo đề xuất PM ở SK-062 câu hỏi 1)* Phương án (B): chia đều 4–5 chủ đề một chặng, nhãn "Chặng *n*", bỏ chữ Year, áp cả ba nhóm, ticket riêng.
2. *(PM)* Luật chia: tối đa 5, ít chặng nhất, chia đều, dư cho các chặng **đầu**. Lý do: ra đúng 5 · 5 · 4 và 5 · 5 như câu hỏi Duy đã đồng ý; các chặng chênh nhau tối đa 1. Không dùng "5 cố định, chặng cuối nhận phần dư", vì Scientist 16 sẽ thành 5 · 5 · 5 · 1, lại sinh chặng một chủ đề. Không ép tối thiểu 4: *N* = 6, 7, 11 không chia được thành 4–5, nên nhận chặng 3 chủ đề; ba nhóm hiện tại (14, 10, 16) đều trong 4–5.
3. *(PM)* *N* đếm mọi chủ đề trên hành trình, kể cả chủ đề chỉ có trong nội dung (chỉ gặp ở bản build không có gói, SK-062 ghi chú ios-dev Quyết định 2). Luật chỉ phụ thuộc số đếm, không cần biết chủ đề nào thuộc danh mục.
4. *(PM)* Bỏ `JourneySegment.oakYear`; giữ `JourneyTopic.oakYear` và `Syllabus.TopicEntry.oakYear` (dữ liệu danh mục, bỏ thì phải sửa thêm test không liên quan).
5. *(PM)* Không đổi chuỗi app: chữ Year đã bỏ ở chặng từ 10/11 (SK-034); chỗ còn Year là spec mục 6, 7, 10, 12 và bốn artboard, sửa ở designer.
6. *(PM)* Thay quyết định Duy 16/11 ở SK-048 (Explorer #4 *Những nơi sống trên Trái Đất* là một chặng riêng): với (B), #4 và #5 vào Chặng 1 cùng #1–#3. Câu hỏi 1 của SK-062 đã nêu "áp cả ba nhóm (Explorer 5 · 5)", nên coi là Duy đã chọn; ghi lại để Duy thấy khi review.
7. *(PM)* Chặng chỉ là cách hiện trên app, không có luật ở server; Android theo spec mục 2.

**Câu hỏi còn mở:** không có câu chặn. Duy xem khi review: Quyết định 6 (Explorer #4 hết chặng riêng). Danh sách đầy đủ ở "Nghiệm thu PM" cuối ticket.

## Ghi chú ios-dev (22/11)

**Đã làm phần ios-dev (mục 2).** Chưa commit. Chỉ build: `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16'` → `** TEST BUILD SUCCEEDED **` (không boot simulator). Chưa chạy test: gom vào lần chạy chung của SK-062 trên iPhone 16 (lệnh ở SK-062, "Ghi chú ios-dev", "Lượt 2"; không đổi lệnh).

- **Luật:** `JourneySegment.sizes(forTopicCount:)` (hàm thuần, hằng `JourneySegment.maxTopics = 5`): k = ⌈N / 5⌉, mỗi chặng ⌊N / k⌋, *N* mod *k* chặng đầu thêm 1, *N* = 0 → `[]`. `JourneySegment.of(_:)` cắt `stops` theo các kích thước đó, giữ thứ tự, `doneCount` như cũ. Bỏ `JourneySegment.oakYear` (app không dùng; `grep -n oakYear apps/ios/Packages/SKKit/Sources/ContentKit/JourneyProgress.swift` → không dòng nào). Giữ `JourneyTopic.oakYear`, `Syllabus.TopicEntry.oakYear`, chỉ sửa chú thích ("không còn dùng để chia chặng, SK-064"). Không đổi chuỗi, không đổi view: `JourneyMapEntry.entries` và cột tiến độ iPad đọc `progress.segments` như trước.
- **Test** (`Packages/SKKit/Tests/ContentKitTests/JourneySegmentTests.swift`):
  - `stageSizesByTopicCount`: bảng *N* = 0…17 đúng từng dòng bảng mục 1; với *N* = 0…60: tổng = *N*, số chặng = ⌈*N*/5⌉, mỗi chặng 1…5, chặng trước ≥ chặng sau, chênh ≤ 1.
  - `stagesCoverTheJourney`: *N* = 0…17 chủ đề thật (năm Oak xen kẽ `nil`, 3, 4 để chắc năm không cắt chặng): `topicCount` đúng bảng, `number` 1…*k*, `stopRange` nối liền, phủ đủ `0..<N`.
  - `stagesOfTheSyllabus`: Discoverer `[0..<5, 5..<10, 10..<14]`, `number` `[1, 2, 3]`, `topicCount` `[5, 5, 4]`; Explorer `[0..<5, 5..<10]`; Scientist `[0..<4, 4..<8, 8..<12, 12..<16]`. Chú thích giữ lịch sử luật năm Oak.
  - `yearOfEachTopic`: năm Oak từng chủ đề giữ; với fixture ngoài danh mục (15 chủ đề) chặng `[0..<5, 5..<10, 10..<15]`.
  - `doneCountAndBreaks`: 4 chủ đề năm 3, 3, 4, 3 → một chặng `0..<4`, `doneCount` 2; hành trình rỗng → không chặng; thêm 7 chủ đề → `[0..<4, 4..<7]`, `doneCount` `[2, 1]`.
- `ScienceKidsTests/JourneyMapAppTests.mapItemsOfEachGroup`: Discoverer 3 + 14 + 1 = 18 mục, `Array(0..<18)`, 18 id, cột mốc `[0, 6, 12]`, cờ 14 chủ đề 0 xong; Explorer 2 + 10 + 1; Scientist 4 + 16 + 1; cao 390 pt = **2058** (34 + (592 + 592 + 468) + 2 × 104 + 110 + 54; Học tiếp ở #6 trong test này, đĩa 80 không làm giãn bước).
- `ScienceKidsUITests/SK061SkyRunUITests`: Explorer `home.segment.2` có, `home.segment.3` không. Cột mốc chặng 2 đứng trước #6, bản đồ vẽ lười nên test ghi nhận cột mốc 2 trong lúc cuộn xuống #10 thay vì kiểm sau khi cuộn. Chỉ chạy khi có `SK_SHOT_DIR`: đã build, không nằm trong lần chạy gom.
- Không đổi: `IPadLayoutUITests` (`home.sidebar.segment.1` vẫn có), `InfoPlistTests.roadmapStringsFillIn` (key `segment_year_done` vẫn kiểm vắng mặt), `JourneyMapGeometryTests` (số của canvas 10/11; chỉ thêm chú thích "canvas 10/11, không phải danh mục"). `Localizable.xcstrings`: không key `home.journey.segment*` nào có chữ "Year" (chỉ chú thích "Duy 10/11: no Year").
- Grep `apps/ios`: không còn `0..<22`, `7 + 14`, `6 + 10`, `3 + 16`, `2362`, "same Oak year", `segment.6`/`segment.7`; `.oakYear` chỉ còn ở chủ đề, danh mục và test của chúng.
- Còn lại cho lần chạy gom: chụp ảnh bản đồ Discoverer (3 cột mốc, "x/5 xong", "x/5 xong", "x/4 xong") và xem Explorer 2, Scientist 4 cột mốc; ghi đường dẫn ảnh vào đây.

## Ghi chú designer (22/11)

**Đã làm phần designer (mục 3).** Chưa commit, canvas chưa publish. Không đụng `apps/`, `content/`.

- **Spec** `design/play-ui/journey-roadmap-spec.md`:
  - Mục 2 ý 3: luật mới (công thức, bảng *N* = 0…17, kết quả ba nhóm có `stopRange`, `topicCount`, chủ đề từng chặng của Discoverer), ghi rõ Android làm theo luật này. Bỏ đoạn 7 chặng và A/B/C; luật năm Oak còn một dòng lịch sử có ngày. Ý 1: năm Oak "không còn dùng để chia chặng (SK-064)". Ý 2 (sao) ghi đã chốt 10/11.
  - Mục 1: khung mới, tình huống vẽ mới; dòng trạng thái đầu file ghi các chốt của SK-034 và SK-064 (trước đó còn "chờ Duy chọn A hoặc B").
  - Mục 6: cột mốc dòng 2 "0/5 xong" (`segment_done`), thêm ví dụ chiều cao 2058 và y của cột mốc (34, 730, 1426), cờ (2004). Mục 7: "Chặng 2" "0/5 xong" cùng hàng; B 1458, A 2058.
  - Mục 10: cột mốc "Chặng 2, đã xong 0 trên 5 chủ đề"; ví dụ nhãn chủ đề theo chuỗi app (`learning_a11y`, `level_a11y`).
  - Mục 12: đổi thành "Chuỗi của bản đồ", bảng sáu key app đang có (`segment`, `segment_done`, `segment_a11y` ba tham số, `finish`, `finish_done`, `stars_a11y`), câu chữ chép từ `Localizable.xcstrings`; `segment_year_done` và `finish_detail` chỉ còn trong dòng lịch sử.
  - Mục 13 câu 4: "Đã chốt 22/11 (Duy, theo PM): chia đều 4–5 chủ đề…, SK-064".
  - `grep -nw Year` còn 4 dòng: tiêu đề "Hành trình Year 3" (mục 1) và ba dòng lịch sử có ngày (dòng trạng thái 10/11, mục 2, mục 12). `grep -n Year` thêm 2 dòng có tên biến `oakYear` (mục 2 ý 1 và ý 3).
- **Bốn artboard** `design/play-ui/project/Discoverer-Home-Roadmap.dc.html`, `-Full`, `-B`, `-B-Full`: vẽ lại vùng bản đồ bằng script (vị trí theo công thức spec mục 6, 7; icon chép từ `Topic-Icons.dc.html`, đã so bằng máy: trùng 40 file `design/icons/topics/*.svg`). Phần trên bản đồ, thẻ Học tiếp, tab bar, khung `support.js` giữ nguyên; đĩa chủ đề 1 (vòng bài, avatar) và chủ đề 2 (triện, sao) chép nguyên từ bản cũ vì cùng vị trí.
  - 14 chủ đề theo `content/syllabus.json` (#9 *Nước đổi dạng: rắn, lỏng, khí*, #10 *Sông, hồ và vòng tuần hoàn nước*); 3 cột mốc 5 · 5 · 4: "Chặng 1" "1/5 xong", "Chặng 2" "0/5 xong", "Chặng 3" "0/4 xong"; cờ "14 chủ đề · 1 đã xong"; dòng tiêu đề "Hành trình Year 3 · 14 chủ đề · 2 đã bắt đầu". Không còn *Ăn uống lành mạnh*, không chữ Year ở cột mốc.
  - Tình huống: #1 đang học 3/5 (thẻ Học tiếp, bài 4 *Núi lửa*); #2 đã xong 5/5, 3 sao; #3–#6 chưa học: *Hô hấp* "Mức 3 · 0/4 bài", *Não bộ và giác quan* "Mức 3 · 0/4 bài", *Thời tiết và thiên tai* "Mức 2 · 0/5 bài", *Đá và đất* "Mức 3 · 0/14 bài" (mẫu số là số bài của danh mục, như `JourneyStop.lessonCount`); #7–#14 "Sắp có".
  - Nhãn VoiceOver trên canvas theo chuỗi app: cột mốc "Chặng 1, đã xong 1 trên 5 chủ đề"; chủ đề "Hô hấp. Mức 3, đã xong 0 trên 4 bài", "Hệ Mặt Trời. Sắp có" (bỏ tiền tố "Chủ đề n:" của bản cũ).
  - A: vùng bản đồ **2058** (khớp `JourneyMapAppTests`), cảnh bên đường theo vòng đồi, ao, bụi cây, ruộng, bỏ chủ đề ngay trước cột mốc hoặc cờ (#5, #10, #14). B: vùng bản đồ 1458.
  - **Khung mới:** `-Full` 390×3000 → **390×2628**; `-B-Full` 390×2286 → **390×2028** (vùng bản đồ + 570 như cũ). Hai bản 844 giữ 390×844, cuộn bên trong.
- **`canvas.json`:** chiều cao và tên hai board `-Full` ("(14 chủ đề, 3 chặng)"); tiêu đề nhóm bản đồ ghi Duy chọn A (SK-034) và chặng chia đều (SK-064); ghi chú `discovererRoadmapRules`: luật chặng mới và số chặng ba nhóm, tình huống vẽ; gọi mỗi chủ đề là "điểm dừng" để khỏi lẫn với chặng. Không đổi tên, toạ độ board.
- **Đã kiểm:** mở bốn file bằng Chrome headless, không lỗi; thẻ `a`, `div`, `svg` đóng đủ; mỗi file 14 chủ đề, 3 cột mốc. Ảnh chụp (thư mục tạm, có thể bị xoá): `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/shots/Discoverer-Home-Roadmap-Full.png`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/shots/Discoverer-Home-Roadmap-B-Full.png`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/shots/Discoverer-Home-Roadmap.png`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/shots/Discoverer-Home-Roadmap-B.png`. Ảnh chụp không có `support.js` của canvas (chỉ HTML tĩnh); xem lại trên canvas khi publish.
- **Còn lại, không thuộc ticket này:**
  - Header artboard vẫn ghi "Discoverer · Year 3" dưới "Chào Minh!" (năm học của bé theo hồ sơ, cùng loại với tiêu đề "Hành trình Year 3"); giữ.
  - Đề xuất cho ios-dev (không chặn): nhãn VoiceOver chủ đề ghép `tên + ". "` nên *Cây sống thế nào?* đọc thành "Cây sống thế nào?. Sắp có"; canvas bỏ dấu chấm sau "?".
  - Board `Topic-Icons.dc.html` trên canvas vẫn tên "Icon chủ đề (45) …" trong `canvas.json` (nay 40); chưa sửa vì ngoài phạm vi.

**Chạy trên iPhone 16 (22/11, gom với SK-062, gói 22:10).** Chi tiết ở SK-062, "Ghi chú ios-dev", "Lượt 4".
- Unit: 445 test đạt, 0 đỏ (gồm `stageSizesByTopicCount`, `stagesCoverTheJourney`, `stagesOfTheSyllabus`, `yearOfEachTopic`, `doneCountAndBreaks`, `mapItemsOfEachGroup` cao 2058, `InfoPlistTests.roadmapStringsFillIn` không sửa). UI gom: 34 test, 0 đỏ. Result bundle `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/SK-062-run1.xcresult`.
- Chạy thử (`SK047FlowUITests.testSK062RunThrough`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/SK-062-run2.xcresult`): Discoverer **3 cột mốc** với nhãn VoiceOver "Chặng 1, đã xong 0 trên 5 chủ đề", "Chặng 2, đã xong 0 trên 5 chủ đề", "Chặng 3, đã xong 0 trên 4 chủ đề"; chữ cột mốc "Chặng *n*" / "0/5 xong" / "0/4 xong", không Year. Explorer **2 cột mốc** (5 · 5). Scientist chưa chụp (đã kiểm bằng unit test: 4 chặng).
- Ảnh bản đồ Discoverer: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk062-shots/sk062-01-home-discoverer-top.png` (Chặng 1), `sk062-02-home-discoverer-stage-2.png` (Chặng 3 "0/4 xong"), `sk062-03-home-discoverer-finish.png`. Explorer: `sk062-05-home-explorer.png`.
- `SK061SkyRunUITests` (Explorer 2 chặng): chỉ build, không chạy (cần `SK_SHOT_DIR`; Explorer 2 cột mốc đã thấy ở bài chạy thử trên).
- `IPadLayoutUITests`: chưa chạy (luật một simulator).

## Nghiệm thu PM (22/11)

Đạt 15/16 tiêu chí; trạng thái `review`. Chưa kiểm: tester mở bốn artboard so với app; Scientist trên máy; `IPadLayoutUITests`, `SK061SkyRunUITests` (chỉ build). Đề xuất designer cho ios-dev về nhãn VoiceOver "?. " đã làm ở SK-062 Lượt 4 (`SpokenJoin`).

Tài liệu đã sửa: `syllabus.md` mục 0, 8 câu 4; `technical-plan.md` A5; SK-062 (Quyết định 14), SK-057 (câu hỏi 1), SK-034; `docs/backlog/README.md`, `docs/tasks.md`.

**Còn mở cho Duy**
1. **Explorer #4 hết chặng riêng** (Quyết định 6): chia đều thay quyết định 16/11 ở SK-048; #4 *Những nơi sống trên Trái Đất* nay chung Chặng 1 với #1–#3, #5. PM đề xuất giữ (một luật cho cả ba nhóm). Duy muốn #4 đứng riêng thì phải quay về chặng ghi tay (phương án C).
2. Review, commit cùng SK-062, SK-063 (chung file test, chưa commit). Publish canvas bốn artboard khi Duy chốt.
3. Ảnh chạy thử nằm trong scratchpad phiên (`sk062-shots/`, `shots/`), có thể bị xoá: chép ra nếu muốn giữ.

