# SK-054 · VoiceOver trên thẻ lựa chọn Explorer không được lộ đáp án

Trạng thái: done phần agent (pm 13/12: phần app done 27/11; máy quét và sửa `alt` chuyển sang [SK-175](SK-175-explorer-choice-alt-no-reveal.md), ba câu hỏi PM bên dưới trả lời ở đó; VoiceOver thật → `cho-duy.md` 7) · Ghi cũ: in_progress (27/11 lượt 3: phần app xong và PM nghiệm thu, xem "Nghiệm thu PM đợt 2" cuối ticket; còn máy quét `alt` của tester (đợt 4), sửa `alt` theo SK-071, VoiceOver thật của Duy) · phương án A đã chốt 27/11 (PM, chế độ auto) · Ngày: 2026-11-19 · Phụ trách: ios-dev (app) · tester (máy quét `alt`) · content-editor (sửa `alt` máy báo, trong lượt SK-071) · Tester: tester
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
- *Agent, đợt 4 của SK-074:* ~~tester viết máy quét `alt` lựa chọn~~ **xong 27/11, xem "Máy quét `alt` lựa chọn (tester, đợt 4)" bên dưới**; content-editor sửa chỗ máy báo ở #1 trong lượt SK-071 bước 1. Chủ đề #2–#10 sửa ở đợt 10. Lượt unit đầy đủ (thêm ContentKitTests, ScienceKidsTests).
- *Duy, máy thật:* VoiceOver ở *Lớn lên* bài 1 q5, bài 2 w2, bài 3 q5 (hai tiêu chí còn mở). Câu hỏi trẻ khiếm thị: vẫn mở, không chặn.

## Máy quét `alt` lựa chọn (tester, 27/11, đợt 4 của SK-074)

### Máy quét

Script: **`docs/backlog/SK-054-alt-scan.py`** (chép từ scratchpad phiên này để đợt 10 chạy lại được;
PM dời chỗ nếu muốn — không đặt vào `tools/content-cli/src` vì đó là vùng của dev). Không sửa code sản phẩm.

Cách chạy (một lượt, 27/11):

```
node tools/content-cli/src/cli.ts import content/explorer --content-root content --out <scratch>/json
python3 docs/backlog/SK-054-alt-scan.py <scratch>/json content <scratch>/alt-scan.tsv
```

Đọc JSON schema v1 do `content-cli import` sinh từ markdown hiện tại (không dùng `content/.build/json` cũ
ngày 25/11), rồi tra lại số dòng markdown theo `#### option <id>`.

Kết quả từng dòng: **`docs/backlog/SK-054-alt-scan.tsv`** (624 dòng + tiêu đề; cột
`tier, scope, topic, file, line, question, option, code, lang, correct, detail`).

**Phạm vi ba mức `scope`** (đọc code app 27/11):
- `choice` — thẻ `single_choice` của Explorer. **Đây là chỗ VoiceOver thật sự đọc `alt`**
  (`ExplorerQuestionStep.swift:168` → `ChoiceAccessibility.label`). Chỉ các dòng này là việc của SK-054.
- `order` — thẻ `order_sequence`. App đọc **label**, không đọc `alt`
  (`ExplorerOrderSequence.swift:258`, `:179`). Báo để tham khảo.
- `play` — món khay/giỏ Chơi. App đọc label (ios-dev 27/11). Báo để tham khảo.

**Luật máy quét**

| Mã | Báo khi | Vì sao |
| --- | --- | --- |
| `alt_missing` | lựa chọn có ảnh nhưng thiếu/rỗng `alt.en` hoặc `alt.vi` | VoiceOver không có gì để đọc |
| `alt_duplicate` | hai lựa chọn cùng câu có `alt` giống hệt (en hoặc vi) | bé không phân biệt được hai thẻ |
| `alt_is_label` | `alt` trùng nguyên văn `label` của chính lựa chọn đó | nghe `alt` = nghe `label`, đúng cái SK-054 muốn tránh; `alt` cũng không nói gì thêm về hình |
| `alt_like_label` | `alt` chỉ khác `label` một mạo từ/loại từ ("A conical hat" vs "conical hat") | như trên, mức nhẹ hơn |
| `reveal_prompt` | `alt` chứa một từ nội dung của `prompt` mà **không** `alt` nào của lựa chọn khác có | nghe xong là khoanh được thẻ, chưa cần biết đáp án |
| `reveal_marker` | `alt` chứa chữ chỉ đúng/sai ("the answer is", "đáp án"…) | lộ thẳng |
| `alt_long` | `alt.en` > 10 từ (ngưỡng Explorer `ALT_MAX_WORDS_EN`, `validate/age-rules.ts:735`) | nghe quá dài trước khi trả lời |
| `label_discrim` (tầng 2) | `alt` của lựa chọn **đúng** chứa từ phân biệt của `label` đáp án (từ có trong label đúng mà không label sai nào có) | luật nguyên văn của ticket; rất nhiễu, xem ghi chú |
| `reveal_explanation` (tầng 2) | `alt` của lựa chọn đúng chứa từ riêng của `explanation_correct` (trừ từ của prompt và của chính label) | "chữ của ý đúng–sai" |

Bỏ qua từ chức năng EN/VI (gồm loại từ "con", "cái", "chiếc"); EN có cắt đuôi đơn giản (`-s`, `-ing`, `-ies`);
VI so cả cụm hai âm tiết ("con gà", "sa mạc") lẫn âm tiết đơn.

**Mốc nội dung:** ảnh chụp markdown lúc **19:46 ngày 27/11**. Chủ đề #1 `goi-ten-va-nhom-dong-vat`
không ai sửa từ 25/11 nên bảng #1 dưới đây đúng với bản hiện tại. Riêng **7 bài của đợt 3 (SK-075)**
(`thoi-tiet-va-cac-mua/02`–`05`, `nui-song-va-bien/03`, `noi-song-tren-trai-dat/03`,
`sinh-vat-song-o-dau/07`) đang được content-editor sửa ngay lúc quét (19:49–19:57), nên **số dòng
markdown của các bài đó đã trôi** (vd `nui-song-va-bien/03` `q1_plain` 345 → 350). Nội dung các dòng báo
chưa đổi, nhưng phải chạy lại máy quét khi đợt 3 xong (~1 phút, lệnh ở trên) trước khi dùng số của #8, #9, #10.

**Đã quét:** 64/64 bài Explorer · 244 câu `single_choice` có lựa chọn (58 Khởi động + 186 Quiz) ·
37 câu `order_sequence` · 64 khay Chơi · **1224 ảnh lựa chọn/thẻ**.

**Không có dòng nào** `alt_missing`, `alt_duplicate`, `reveal_marker`, `alt_long`:
mọi lựa chọn có ảnh đều đủ `alt` EN và VI, không `alt` nào trùng nhau trong cùng một câu, không `alt` nào
quá 10 từ EN, không `alt` nào nói thẳng "đáp án".

### Số theo chủ đề (dòng `tier1`)

Cột "P1 lộ đáp án" = dòng trên **lựa chọn đúng**, mã `reveal_prompt`, hoặc `alt_is_label`/`alt_like_label`
mà `label` của lựa chọn đúng lại chính là từ phân biệt (`label_discrim` cũng báo) — nghĩa là nghe `alt`
trước khi trả lời là nghe được chữ phân biệt đáp án. Đây là danh sách content-editor nên sửa trước.

| Chủ đề | Dòng báo (thẻ lựa chọn) | trong đó P1 lộ đáp án | `reveal_prompt` | `alt_is_label` | `alt_like_label` | `order_sequence`* | khay Chơi* |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #1 `goi-ten-va-nhom-dong-vat` | 10 | 5 | 6 | 3 | 1 | 4 | 3 |
| #2 `co-the-cua-em` | 60 | 24 | 3 | 18 | 39 | 15 | 28 |
| #3 `cay-quanh-em` | 26 | 12 | 15 | 6 | 5 | 3 | 15 |
| #4 `sinh-vat-song-o-dau` | 26 | 19 | 17 | 2 | 7 | 0 | 5 |
| #5 `lon-len` | 12 | 7 | 5 | 6 | 1 | 8 | 8 |
| #6 `chuoi-thuc-an` | 9 | 3 | 6 | 3 | 0 | 0 | 3 |
| #7 `bau-troi-ngay-va-dem` | 13 | 4 | 9 | 0 | 4 | 4 | 5 |
| #8 `thoi-tiet-va-cac-mua` | 27 | 12 | 12 | 2 | 13 | 3 | 25 |
| #9 `nui-song-va-bien` | 9 | 2 | 7 | 0 | 2 | 3 | 6 |
| #10 `noi-song-tren-trai-dat` | 17 | 9 | 13 | 3 | 1 | 1 | 6 |
| **Tổng** | **209** | **97** | **93** | **43** | **73** | **41** | **104** |

\* Hai cột cuối là `scope` `order` và `play`: app **không** đọc `alt` ở đó, nên không phải việc của SK-054.
Để lại cho PM quyết (xem "Câu hỏi cho PM").

Tầng 2 trên thẻ lựa chọn: `label_discrim` 193 dòng, `reveal_explanation` 77 dòng. **Không dùng làm việc
phải sửa**: `alt` buộc phải gọi đúng con vật/đồ vật trong hình, mà `label` cũng là tên con vật đó, nên luật
nguyên văn "alt chứa từ phân biệt của label đáp án" báo gần như mọi câu (vd `w1_duck` của #1: `alt` "A duck
standing on the grass", `label` "duck"). Đã để trong TSV (`tier2`) để PM và content-editor đọc khi cần.

**Đối chiếu với tester SK-053:** máy quét cho *Lớn lên* 0 dòng P1 ở đúng ba câu của SK-053
(bài 1 q5, bài 2 w2, bài 3 q5) — khớp với kết luận rà tay lượt 2.

**Báo nhầm đã biết (khoảng 6/44 dòng `reveal_prompt` trên lựa chọn đúng):** từ chung trùng ngẫu nhiên —
`co-the-cua-em/03:359` và `/04:70` ("bộ" trong "Bộ não" vs "Bộ phận nào…"), `noi-song-tren-trai-dat/06:441`
và `/07:69` ("rất"), `noi-song-tren-trai-dat/05:361` ("lớn"), `lon-len/04:491` ("look" trong "looking up" vs
"looks like"). Content-editor bỏ qua được, ghi lý do vào lượt của mình.

### Danh sách đầy đủ chủ đề #1 `goi-ten-va-nhom-dong-vat` (cho SK-071 bước 1)

Thẻ lựa chọn `single_choice` — chỗ VoiceOver đọc `alt`. 10 dòng, trong đó 5 dòng P1 (số 3, 4, 5, 6, 7).

| # | File : dòng | Câu · id lựa chọn | Đáp án? | Mã | `alt.en` | `alt.vi` | Lý do |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `01-con-vat-nuoi-trong-nha.md` : 79 | `w1` · `w1_hat` | sai | `alt_like_label` (en) | A conical hat | Chiếc nón lá | `alt.en` chỉ khác mạo từ so với `label.en` "conical hat" |
| 2 | `01-con-vat-nuoi-trong-nha.md` : 79 | `w1` · `w1_hat` | sai | `alt_is_label` (vi) | A conical hat | Chiếc nón lá | `alt.vi` trùng `label.vi` "chiếc nón lá"; nghe `alt` = nghe `label` |
| 3 | `02-dong-vat-co-vu.md` : 93 | `w2` · `w2_buffalo` | **ĐÚNG** | `alt_is_label` (vi) | A water buffalo | Con trâu | `alt.vi` trùng `label.vi` "con trâu" → bé nghe đúng tên đáp án trước khi chọn (bản EN có thêm "water", đỡ hơn) |
| 4 | `03-chim-va-bo-sat.md` : 514 | `q5` · `q5_turtle` | **ĐÚNG** | `reveal_prompt` (vi) | A turtle walking | Con rùa đang bò | "bò" có trong `prompt.vi` "Con nào là **bò** sát, giống con rắn?" mà hai `alt` kia không có |
| 5 | `03-chim-va-bo-sat.md` : 573 | `q6` · `q6_penguin` | **ĐÚNG** | `reveal_prompt` (vi) | A penguin on a rock | Chim cánh cụt đứng trên tảng đá | "chim" có trong `prompt.vi` "Con nào là **chim**?" mà hai `alt` kia không có |
| 6 | `04-ca-va-luong-cu.md` : 360 | `q1` · `q1_perch` | **ĐÚNG** | `reveal_prompt` (vi) | A climbing perch in water | Cá rô đồng dưới nước | "cá" có trong `prompt.vi` "Con nào là **cá**?" mà hai `alt` kia không có |
| 7 | `05-co-the-cac-con-vat.md` : 526 | `q5` · `q5_carp` | **ĐÚNG** | `reveal_prompt` (vi) | A carp swimming | Con cá chép đang bơi | "bơi" có trong `prompt.vi` "Con nào **bơi** bằng vây?" mà hai `alt` kia không có |
| 8 | `06-con-vat-an-gi.md` : 438 | `q3` · `q3_buffalo` | sai | `alt_is_label` (vi) | A water buffalo | Con trâu | `alt.vi` trùng `label.vi` "con trâu" |
| 9 | `06-con-vat-an-gi.md` : 556 | `q6` · `q6_grass` | sai | `reveal_prompt` (en) | Fresh green grass | Cỏ tươi | "grass" có trong `prompt.en` "A buffalo eats **grass**. What does a cat eat?" → nghe là biết thẻ này nhắc lại vế đã cho, dễ loại trừ |
| 10 | `06-con-vat-an-gi.md` : 556 | `q6` · `q6_grass` | sai | `reveal_prompt` (vi) | Fresh green grass | Cỏ tươi | như trên, `prompt.vi` "Trâu ăn **cỏ**. Còn mèo ăn gì?" |

Bốn dòng 4–7 đều là tiếng Việt và cùng một kiểu: câu hỏi hỏi "con nào là X", `alt.vi` của đáp án mở đầu
bằng đúng chữ X. Bản EN của cùng bốn câu **không** bị (vd "A penguin on a rock" cho "Which one is a bird?"),
nên sửa chỉ cần đổi `alt.vi`, không phải đổi hình hay `label`. Gợi ý hướng sửa (content-editor quyết):
- 4 `q5_turtle`: "Con rùa đang bò" → tả cái nhìn thấy, tránh chữ "bò" (mai cứng, bốn chân ngắn).
- 5 `q6_penguin`: "Chim cánh cụt đứng trên tảng đá" → tránh chữ "chim" (vd "Con vật đen trắng đứng trên tảng đá").
- 6 `q1_perch`: "Cá rô đồng dưới nước" → tránh chữ "cá".
- 7 `q5_carp`: "Con cá chép đang bơi" → tránh cả "cá" và "bơi".
- 3 `w2_buffalo`: `alt.vi` nên tả thêm như bản EN (vd "Con vật to, có sừng cong"); hình này dùng lại nhiều
  chỗ (#1 bài 2 `q4`, khay bài 2 và bài 6, `chuoi-thuc-an`, `lon-len`) nên đổi thì đổi đồng loạt — xem
  ghi chú `alt` dùng lại ở bài 1 w2.
- 1, 2 `w1_hat` và 8 `q3_buffalo`: lựa chọn sai, mức nhẹ, sửa nếu tiện.

Dòng ngoài phạm vi đọc `alt` của #1 (app đọc `label`, **không** cần sửa cho SK-054):

- `order` `02-dong-vat-co-vu.md`:458 `q4`·`q4_buffalo` — `alt.vi` trùng `label.vi` "Con trâu"
- `order` `03-chim-va-bo-sat.md`:468 `q4`·`q4_hen` — "hen" / "con gà" có trong prompt "How does a hen grow?"
- `order` `04-ca-va-luong-cu.md`:475 `q4`·`q4_frog` — "con ếch" có trong prompt "Con ếch lớn lên thế nào?"
- `play` `02-dong-vat-co-vu.md`:272 `tray`·`tray_buffalo` — `alt.vi` trùng `label.vi` "Con trâu"
- `play` `03-chim-va-bo-sat.md`:315 `tray`·`tray_turtle` — "bò" có trong prompt "Chọn chim và bò sát"
- `play` `06-con-vat-an-gi.md`:284 `tray`·`tray_buffalo` — `alt.vi` trùng `label.vi` "Con trâu"

### Content-editor đợt 4 (27/11) · đã sửa 10 dòng của #1 *(nháp AI)*

Sửa trong lượt SK-071 bước 1; bảng cũ/mới ở SK-071 mục "Content-editor bước 1 (đợt 4)", mục 4.
- 5 dòng P1 (số 3–7): `w2_buffalo` (bài 2), `q5_turtle`, `q6_penguin` (bài 3), `q1_perch` (bài 4), `q5_carp` (bài 5). Bốn dòng `reveal_prompt` chỉ sửa `alt.vi`; `w2_buffalo` sửa cả hai thứ tiếng.
- 5 dòng còn lại: `w1_hat` (bài 1, hai dòng), `q3_buffalo` (bài 6), `q6_grass` (bài 6, hai dòng).
- Dòng `order`, `play` không sửa (ngoài phạm vi). Khay cũ đã thành giỏ; thẻ giỏ app đọc tên, không đọc `alt`.
- Chạy lại máy quét trên #1 sau khi phiên chính build: mong đợi 0 dòng `tier1` `choice` ở #1.

**Chỗ cần sửa ngoài #1 (đợt 10 hay lượt của chủ đề đó; content-editor đợt 4 không mở):**
- **Ảnh trâu bên suối** (`w1_buffalo` của *Khủng long*): trong #1 `alt` mới là "A buffalo drinking at a stream" · "Con trâu uống nước bên suối", đổi ở mọi chỗ dùng. Các bài sau còn `alt.vi` "Con trâu" (grep `alt.vi: Con trâu$`, 27/11). Không phải mọi dòng là cùng ảnh; người mở bài đối chiếu brief:
  - Explorer: `chuoi-thuc-an/01` (2 chỗ), `/02`, `/03`, `/04`; `co-the-cua-em/01` (3 chỗ); `lon-len/02`; `noi-song-tren-trai-dat/01`, `/02`, `/06`, `/08`; `thoi-tiet-va-cac-mua/06`.
  - Discoverer: `ho-hap/01`, `/03`; `khung-long/01` (2 chỗ), `/03`.
  - Chỗ nào là lựa chọn đúng của câu hỏi "con nào là…" thì là P1 như `w2_buffalo`.
- **Ảnh nón lá** (`w1_hat` bài 1): `alt` gốc đổi thành "A hat with a pointed top" · "Chiếc nón lá có chóp nhọn". Các chỗ "Dùng lại hình `w1_hat`" (`thoi-tiet-va-cac-mua/01`–`/04`, `/06`, `_topic.md`; `chuoi-thuc-an/02`) còn `alt` cũ nếu đã chép. Theo luật "`alt` chép của chỗ gốc", chép lại khi mở bài.

### Câu hỏi cho PM

1. `order_sequence` (41 dòng) và khay/giỏ Chơi (104 dòng): app đang đọc `label`, nên không lộ. Có muốn
   áp cùng luật `alt` cho hai chỗ này không (ios-dev 27/11 đã kết luận "không cần đổi")? Nếu không thì
   bỏ hẳn hai `scope` đó khỏi các lượt sau, chỉ còn 209 dòng.
2. `alt_like_label` (73 dòng, riêng #2 `co-the-cua-em` đã 39) phần lớn là ô bộ phận cơ thể, `label` "hand"
   và `alt` "A hand". Không lộ đáp án, chỉ là `alt` không thêm thông tin gì cho bé khiếm thị. Sửa ở đợt 10
   hay bỏ qua?
3. Tầng 2 `label_discrim` 193 dòng là luật nguyên văn trong Phạm vi của ticket. Đề nghị **bỏ luật đó**,
   thay bằng P1 như trên; PM xác nhận để sửa dòng 44 của ticket.

### Đề nghị cho dev (mục "dev (tuỳ chọn)" của Phạm vi)

Nếu PM muốn đưa máy quét vào `validate`: ba mã `alt_missing`, `alt_duplicate`, `reveal_prompt` chạy sạch,
không báo nhầm nhiều, hợp làm cảnh báo. `alt_like_label` và tầng 2 thì không. Ngưỡng và danh sách từ chức
năng VI nên đặt trong `content/rules.json` để content-editor sửa được. Script mẫu ở `docs/backlog/SK-054-alt-scan.py`,
dev chép lại được; luật đủ ở bảng trên.
