# SK-054 · VoiceOver trên thẻ lựa chọn Explorer không được lộ đáp án

Trạng thái: in_progress (27/11 lượt 3: phần app xong và PM nghiệm thu, xem "Nghiệm thu PM đợt 2" cuối ticket; còn máy quét `alt` của tester (đợt 4), sửa `alt` theo SK-071, VoiceOver thật của Duy) · phương án A đã chốt 27/11 (PM, chế độ auto) · Ngày: 2026-11-19 · Phụ trách: ios-dev (app) · tester (máy quét `alt`) · content-editor (sửa `alt` máy báo, trong lượt SK-071) · Tester: tester
Nguồn: SK-053, mục "Ghi chú content-editor (19/11, lượt 2)" (phát hiện) và "Rà ảnh (tester 19/11, lượt 2)" c11; `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerQuestionStep.swift:165, 173`; SK-040 (app chạy bài Explorer, "chưa VoiceOver thật"); SK-044, SK-047

## Mục tiêu

Bé dùng VoiceOver nghe được thẻ lựa chọn Explorer là hình gì, nhưng không nghe ra đáp án trước khi chọn. Như vậy câu hỏi vẫn là câu hỏi với mọi bé.

## Vấn đề

`ExplorerQuestionStep` dựng ảnh của thẻ lựa chọn bằng `ContentPicture(…, accessibilityLabel: nil)`, rồi gắn `.accessibilityLabel(Text(verbatim: mode.sentence(option.label)))`. Hệ quả:
- VoiceOver đọc `label` của lựa chọn, không bao giờ đọc `alt` của ảnh;
- `label` thường chứa đúng chữ phân biệt đáp án.

Ví dụ ở *Lớn lên*:
- bài 1 q5 "Which plant is old?": `label` "old tree" · "cây già", đứng giữa hai nhãn "young";
- bài 2 w2 "Which dog is old?": "old dog";
- bài 3 q5 "Which baby starts in an egg, too?": "baby sea turtles".

Content-editor đã viết `alt` riêng không lộ đáp án cho ba câu này, nhưng app chưa đọc `alt` ở thẻ lựa chọn. Lỗi này có ở cả repo, không riêng SK-053.

## Phương án (PM chốt trước khi ios-dev làm)

| | Cách làm | Được | Mất |
| --- | --- | --- | --- |
| A | Trước khi trả lời, VoiceOver đọc `alt` của ảnh lựa chọn. Sau khi trả lời (đúng, hoặc sai rồi hiện `feedback`) thì đọc `label`. | Bé biết hình gì mà không nghe đáp án. Dùng lại các `alt` đã viết. | Phải có luật: `alt` của lựa chọn không chứa chữ phân biệt đáp án. Cần rà `alt` cả Explorer; có thể thêm cảnh báo trong `validate`. |
| B | Trước khi trả lời, đọc "Lựa chọn một / hai / ba". | Dễ làm, không lộ đáp án. | Bé khiếm thị không biết hình là gì, nên câu hỏi vô nghĩa với bé. |
| C | Giữ đọc `label`, sửa `label` để không chứa chữ phân biệt (vd "old tree" thành "big tree"). | Không đổi app. | `label` còn hiện ở chỗ khác (Tổng kết, `feedback`) nên mất nghĩa. Phải sửa nội dung cả repo và chạy lại `tts`. |

**PM đề xuất A.** Lý do:
- giữ được nghĩa của `label` ở các chỗ khác;
- `alt` đã có cho 100% ảnh (luật SK-033);
- ba câu của SK-053 đã có `alt` đúng kiểu này.

## Phạm vi / Ngoài phạm vi

### Phạm vi (theo phương án A; nếu chọn khác thì PM sửa ticket)
- **ios-dev:**
  - Thẻ `single_choice` có hình của Explorer: trước khi trả lời, VoiceOver đọc `mode.sentence(alt)`; sau khi trả lời thì đọc `label` như hiện tại.
  - Kiểm thêm thẻ `order_sequence` và món kệ Chơi của Explorer xem có cùng kiểu lộ không; có thì làm cùng luật.
  - Kiểm `label` có được hiện thành chữ, hoặc được giọng app đọc to ở chế độ nghe, trước khi trả lời không. Nếu có thì đây là lỗi lớn hơn, báo PM ngay.
- **ios-dev, thêm 27/11 (hình câu hỏi giữ chỗ "hàng rào tre"):** viết một test khẳng định rằng khi mọi lựa chọn có hình, hình câu hỏi không có phần tử accessibility nào, ở cả Explorer và Discoverer. Không ai được nghe `alt` "A bamboo fence in a garden" hay `alt` của hình câu hỏi bị ẩn. PM đọc code ngày 27/11: hình đó không được vẽ (`ExplorerQuestionStep.showsQuestionPicture`, `DiscovererQuestionStep.questionPictureHeight`), nên test này chỉ để giữ hành vi, không phải sửa lỗi. Nếu test cho thấy VoiceOver vẫn đọc được hình đó thì báo PM ngay.
- **tester** (đổi 27/11, thay phần rà tay của content-editor): viết máy quét `alt` của mọi lựa chọn và mọi thẻ xếp trong `content/explorer/**`. Máy báo `alt` của lựa chọn đúng nếu nó chứa từ có trong câu hỏi hoặc trong `label` đáp án mà các lựa chọn sai không có. Ghi danh sách vào ticket, theo chủ đề. Tester SK-053 đã quét *Lớn lên*: 0 `alt` của lựa chọn đúng trùng chữ câu hỏi.
- **content-editor:** sửa các `alt` máy báo trong lượt SK-071 của chủ đề đó (bước 1 cho #1, bước 2 cho #2–#10), để mỗi bài chỉ mở một lần.
- **dev** (tuỳ chọn, PM quyết sau khi có số của máy quét): đưa máy quét thành cảnh báo `validate`.

### Ngoài phạm vi
- Discoverer, Scientist: bé đọc được chữ, `label` hiện trên thẻ là chủ ý.
- VoiceOver cho các màn khác (Học, Từ, Tổng kết); làm ở ticket VoiceOver chung khi có.
- Đổi `label` trong nội dung.

## Tiêu chí nghiệm thu
- [x] PM ghi phương án đã chốt vào ticket. Phương án A được chốt thì các tiêu chí dưới áp dụng nguyên văn. *(PM 27/11, chế độ auto: phương án A)*
- [x] Test hình câu hỏi bị ẩn (thêm 27/11): mở một câu Explorer có mọi lựa chọn là hình và hình câu hỏi là "hàng rào tre" (gốc ở `w1` của `goi-ten-va-nhom-dong-vat/01`; ios-dev chọn một câu dùng hình đó và ghi tên câu vào ticket). Cây accessibility không có phần tử nào mang `alt` của hình câu hỏi. Làm tương tự với một câu Discoverer có mọi lựa chọn là hình. Test xanh trên iPhone 16. *(`SK054ChoiceVoiceOverUITests` 2/2 pass trên iPhone 16, gói thật: Explorer w1 `con-vat-nuoi-trong-nha`, Discoverer w1 `dat-va-nuoc-tren-trai-dat`. PM 27/11)*
- [ ] Trên simulator iPhone 16, bật VoiceOver, mở *Lớn lên* bài 1 q5 rồi vuốt qua ba thẻ. Nghe được "Small green plants in the soil", "A big tree with many roots", "A tree with a thin trunk" (hoặc bản VI theo chế độ), **không** nghe "old tree". Chọn sai một thẻ, rồi vuốt lại thẻ đó: nghe `label` hoặc `feedback`.
- [ ] Làm tương tự với *Lớn lên* bài 2 w2 và bài 3 q5: trước khi trả lời không nghe "old dog", "baby sea turtles".
- [x] Unit test cho hàm chọn chuỗi accessibility của thẻ (đang chờ trả lời → `alt`; đã trả lời → `label`), cả ba chế độ ngôn ngữ. *(`ChoiceAccessibilityTests` trong LessonPlayer 196 pass. PM 27/11)*
- [ ] Tester nộp kết quả máy quét `alt` lựa chọn cho toàn Explorer (số câu đã quét, số `alt` bị báo, theo chủ đề). Content-editor sửa hết các chỗ bị báo trong lượt SK-071 của từng chủ đề; `validate content` 0 lỗi. Tiêu chí này đóng khi SK-071 bước 2 xong.
- [ ] `ContentModelTests`, `ContentKitTests`, `LessonPlayerTests`, `ScienceKidsTests` xanh trên iPhone 16, một máy, một lượt. *(27/11: ContentModel 33, LessonPlayer 196 pass; ContentKitTests, ScienceKidsTests chưa có trong lượt này, chạy ở lượt unit đầy đủ của đợt 4)*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:** SK-040 (màn Explorer). Phần app không phụ thuộc nội dung. Phần sửa `alt` đi theo SK-071. Không đụng các file đang có thay đổi chưa commit của phiên khác trong `apps/ios` khi chưa hỏi phiên chính. SK-073 còn sửa `LessonPlayer` mà chưa commit; ios-dev làm trên bản hiện tại.

**Quyết định đã ghi** (PM, 27/11, chế độ auto: Duy 17/11, 22/11; Duy không trả lời câu 4 của bản rà `docs/audit-template-2026-11-27.md`):
1. Chọn phương án A, như đề xuất ngày 19/11.
2. Hình câu hỏi giữ chỗ "hàng rào tre" (khoảng 240 chỗ ở 64 bài Explorer) không sửa trong nội dung. App không vẽ hình đó khi mọi lựa chọn có hình, nên VoiceOver không đọc. Ticket này chỉ thêm test giữ hành vi đó.
3. Phần rà `alt` dùng máy quét của tester thay cho rà tay. Content-editor sửa chỗ máy báo trong lượt SK-071, để không mở 64 bài thêm một lần.
4. Chế độ "Cả hai": VoiceOver đọc `alt` theo `mode.sentence`, giống cách đang đọc `label`.

**Câu hỏi còn mở:**
- Duy có muốn coi trẻ khiếm thị là người dùng mục tiêu của Explorer ở GĐ 0 không? Không chặn: ticket vẫn làm trước khi lên store, vì Apple xét accessibility.

## ios-dev (27/11) · phần app, phương án A

**Đã làm**
- Thêm `ChoiceAccessibility.label(label:alt:answered:mode:)` trong `LessonPlayer/ChoiceAccessibility.swift`.
  - Thẻ `single_choice` của Explorer: trước khi trả lời, VoiceOver đọc `mode.sentence(alt)`.
  - Thẻ đã thử, hoặc câu đã xong (`status.isDone || tried.contains(key)`): đọc `label` như cũ.
  - "Cả hai" đọc EN (Quyết định 4).
  - Lựa chọn không có `alt` thì đọc `label`. Nội dung đã phát hành không có ca này, vì SK-033 bắt mọi ảnh có `alt`.
  - Dùng ở `ExplorerQuestionStep.choiceCards`.
- Luật "hình câu hỏi chỉ vẽ khi có lựa chọn thiếu hình" tách ra `QuestionPicture.explorerShows` / `QuestionPicture.discoverer`. `ExplorerQuestionStep` và `DiscovererQuestionStep` gọi hai hàm này, hành vi giữ nguyên.
- **Đã kiểm theo phạm vi:**
  - Thẻ `order_sequence` Explorer đọc tên của bước. Tên bước không lộ thứ tự, nên không đổi.
  - Món kệ Chơi (khay và giỏ) chỉ đọc tên món, không lộ nhóm. Giữ như SK-031.
  - `label` không hiện thành chữ trên thẻ Explorer trước khi trả lời. Giọng chỉ đọc `label` sau lần chạm, mà lần chạm chính là câu trả lời (D4). Vì vậy không có lỗi lớn hơn cần báo PM.
- **Test**
  - Unit `LessonPlayerTests/ChoiceAccessibilityTests`:
    - `alt` trước khi trả lời, `label` sau khi trả lời, ở ba chế độ, lấy ví dụ "old tree" của *Lớn lên*;
    - không có `alt` thì đọc `label`;
    - hình câu hỏi bị ẩn khi mọi lựa chọn có hình, ở Explorer và Discoverer;
    - các câu `single_choice` của fixture Explorer iOS.
  - UI `ScienceKidsUITests/SK054ChoiceVoiceOverUITests`:
    - Explorer: câu w1 của `con-vat-nuoi-trong-nha` (Explorer #1 bài 1), hình câu hỏi là "A bamboo fence in a garden". Cây accessibility không có phần tử nào mang `alt` đó (EN hoặc VI), và mỗi thẻ đọc đúng `alt` của ảnh mình.
    - Discoverer: câu w1 của `dat-va-nuoc-tren-trai-dat`, hình câu hỏi "Earth seen from space".
    - Test đọc gói `content/.build/pack`; không có bài thì bỏ qua (skip).

**Chưa kiểm:** chưa chạy simulator. Các tiêu chí nghe bằng VoiceOver thật (*Lớn lên* bài 1 q5, bài 2 w2, bài 3 q5) chưa thử, vì simulator không có VoiceOver. Hàm chọn chuỗi đã có unit test.

## Nghiệm thu PM đợt 2 (27/11, lượt 3, chế độ auto)

Phần app (ios-dev) của phương án A: **đạt**. Phiên chính chạy một lần trên iPhone 16: unit LessonPlayer 196 pass (gồm `ChoiceAccessibilityTests`), UI `SK054ChoiceVoiceOverUITests` 2/2 pass trên gói thật. ios-dev đã kiểm ba điểm phạm vi: `order_sequence` và món kệ không lộ; `label` không hiện thành chữ hay giọng trước khi trả lời. Không có lỗi lớn hơn cần báo.

Nhận thêm (SK-071 Quyết định 20): nhãn VoiceOver có chèn tên nội dung đọc khung câu theo ngôn ngữ máy, tên EN trước, rồi tên đang hiện nếu khác (`LanguageMode.spokenName`). Thẻ lựa chọn Explorer vẫn theo Quyết định 4 ở đây (`mode.sentence(alt)`). Hai luật áp cho hai chỗ khác nhau, không mâu thuẫn. Nếu Duy chọn hướng B của câu "chữ khung theo chế độ học" (SK-070 "Nghiệm thu PM lô 1" mục 4) thì sửa cả hai cùng lượt.

Tester chưa rà diff phần app của ticket này; tester rà cùng lượt máy quét ở đợt 4.

**Còn lại:**
- *Agent, đợt 4 của SK-074:* tester viết máy quét `alt` lựa chọn, chạy toàn Explorer, ghi số theo chủ đề vào ticket **trước** khi content-editor mở #1; content-editor sửa chỗ máy báo ở #1 trong lượt SK-071 bước 1. Chủ đề #2–#10 sửa ở đợt 10. Lượt unit đầy đủ (thêm ContentKitTests, ScienceKidsTests).
- *Duy, máy thật:* VoiceOver ở *Lớn lên* bài 1 q5, bài 2 w2, bài 3 q5 (hai tiêu chí còn mở). Câu hỏi trẻ khiếm thị: vẫn mở, không chặn.
