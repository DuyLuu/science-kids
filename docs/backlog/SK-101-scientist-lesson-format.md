# SK-101 · Format bài Scientist: đoạn đọc dài, thí nghiệm tại nhà, câu hỏi mở

Trạng thái: done `7026a85` (02/12, chung SK-100b; 3 vòng tester; pm nghiệm thu 5/5 tiêu chí: canvas 9 artboard, schema + 17 mã validate, vector 236/236 + Swift 14/14, bài mẫu đi trọn tới Thưởng trên iPhone 16 và iPad Air, không lưu dữ liệu bé tạo. Nợ không chặn: đoạn 5 bài mẫu thiếu ~21 pt khi bật VI trên iPhone → content-editor rút chữ; fixture iOS còn chữ lạc → ios-dev; nhãn thẻ Chơi/Tổng kết iPhone cắt một dòng → ios-dev, designer; ảnh tag fact iPad chưa chụp; VoiceOver, Giảm chuyển động, iPad ngang chưa kiểm máy; `min_app_version` theo chủ đề trước khi publish → dev) · Ngày: 2026-12-01 · Phụ trách: pm (spec, dưới) → designer (canvas iPhone + iPad dọc/ngang) · dev (schema, `rules.json › scientist`, content-cli) · tester (vector, luật) · ios-dev (app) · content-editor (TEMPLATE Scientist, bài mẫu) · Tester: tester
Nguồn: Duy 01/12 ("xong hết topics và lessons ở cả 3 category"; Scientist cần "đoạn đọc dài hơn, thí nghiệm tại nhà, câu hỏi mở — team tự thiết kế"); `syllabus.md` mục 1, 5; `syllabus-progression.md` (DOK, ngưỡng); `prd.md` (trẻ < 13: không nội dung người dùng tạo, dữ liệu tối thiểu); SK-112 (iPad); SK-080 (`arrange_board`); SK-085 (nhịp quiz).

## Mục tiêu
Bé 9–11 học một bài Scientist 10–12 phút: đọc hiểu một đoạn EN dài hơn, làm một thí nghiệm nhỏ ở nhà cùng người lớn, và trả lời một câu hỏi mở mà không phải gõ chữ gửi đi đâu.

## Spec PM (bản đầu; designer, dev được phản biện ở Thảo luận)
Cấu trúc bài: Khởi động (3) → **Đọc** (thay Học) → Từ vựng (4–6) → Chơi (giỏ / `arrange_board`, dùng lại) → **Thí nghiệm** (tuỳ bài, ≥ 1 bài mỗi chủ đề có, tối đa 1/2 số bài) → Quiz 6 câu + **1 câu mở** → Tổng kết (bản Discoverer) → Thưởng.

1. **Đọc (`read_passage`)**: 150–250 từ EN chia 3–5 đoạn, mỗi đoạn một ý chính, có ảnh hoặc sơ đồ; phụ đề VI theo đoạn (ẩn/hiện); clip EN + VI theo đoạn; câu "dừng lại nghĩ" giữa đoạn (chọn nhanh, không chấm). Từ vựng in đậm chạm để xem nghĩa. `fact` "Did you know?" như Explorer/Discoverer.
2. **Thí nghiệm (`home_experiment`)**: mục tiêu, dự đoán (bé chọn trước 1 trong 2–3 khả năng), đồ dùng (chỉ đồ nhà bếp/học tập phổ biến; không lửa, không dao, không điện lưới, không hoá chất; ô "Cùng người lớn" bắt buộc), 3–6 bước có ảnh, quan sát (bé chọn điều thấy được), giải thích. Có nút "Làm sau" (bỏ qua không mất sao). Không chụp ảnh, không ghi âm, không nhập chữ.
3. **Câu hỏi mở (`open_response`)**: câu "vì sao / điều gì sẽ xảy ra nếu…"; bé nghĩ (có thể nói to với người lớn), rồi chạm "Xem câu trả lời mẫu"; app hiện câu mẫu + 2–3 ý chấm; bé tự đánh dấu ý mình đã nghĩ tới. **Không ô nhập chữ, không lưu, không gửi**: chỉ lưu số ý tự đánh dấu trên máy để Tổng kết. Không tính vào sao (sao chỉ từ 6 câu quiz), cho +XP nỗ lực cố định.
4. DOK: Quiz Scientist theo `syllabus-progression.md` (tỉ lệ DOK 2–3 cao hơn Discoverer); câu mở tính DOK 3.
5. **iPad từ đầu**: mọi màn mới có artboard iPad dọc + ngang theo nguyên tắc SK-112 (Đọc: đoạn chữ cột 640 max + ảnh cột bên khi ngang).
6. Giọng đọc: chế độ EN / VI / cả hai như hiện tại.

## Phạm vi theo người
- designer: canvas iPhone + iPad dọc/ngang cho Đọc, Thí nghiệm (mở đầu, bước, quan sát), Câu hỏi mở; spec chuyển động + Giảm chuyển động.
- dev: schema block `read_passage`, `home_experiment`, `open_response`; `rules.json › scientist` (số từ, số đoạn, luật an toàn đồ dùng bằng danh sách cấm, `open_response` 1/bài); `validate`, `build`, `tts` theo đoạn; vector chấm (câu mở không vào sao).
- tester: vector; ca `validate` bật/tắt từng mã mới.
- ios-dev: model Codable, ba bước mới trong LessonPlayer, iPhone + iPad, VoiceOver, UI test trên fixture.
- content-editor: `content/TEMPLATE.md` phần Scientist; bài mẫu Scientist #1 bài 1 (SK-102) để kiểm toàn đường.

## Ngoài phạm vi
Ô nhập chữ, ghi âm, chụp ảnh; chấm câu mở bằng máy; Android.

## Tiêu chí nghiệm thu
- [ ] Canvas: 3 màn × (iPhone, iPad dọc, iPad ngang), style E, `canvas.json` hợp lệ.
- [ ] Schema + `rules.json › scientist`; `validate` có mã mới, tester bật/tắt đúng từng mã; `npm test` xanh (số thật).
- [ ] Vector: câu mở không đổi sao; XP nỗ lực cố định; Swift engine chạy cùng vector xanh.
- [ ] Bài mẫu Scientist đi trọn markdown → gói → app trên iPhone 16 và iPad (một lượt mỗi máy), tới Thưởng.
- [ ] Không có trường nào lưu chữ/ảnh/âm do bé tạo (tester rà schema + `AttemptStore`).

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Sau SK-100 (danh mục); song song luồng nội dung Discoverer. Layout theo SK-112.
- Quyết định PM: câu mở không nhập chữ (luật trẻ < 13, không nội dung người dùng tạo); thí nghiệm có "Làm sau".

## Thảo luận
- (designer 02/12) **D1 · Từ vựng không thành ô bước riêng → pm.** Header bài Scientist có 5 ô: Khởi động · Đọc · Chơi · Thí nghiệm · Quiz (bài không có thí nghiệm còn 4). Từ vựng (4–6) là trang cuối của Đọc, nút "Từ vựng" ở đoạn cuối, giống Từ mới trong Học Discoverer; Câu hỏi mở là câu cuối của Quiz. Lý do: 6–7 ô có nhãn không vừa header iPhone 390, và Discoverer đã quen nhịp này. Nếu pm muốn Từ vựng là ô riêng thì header iPhone bỏ nhãn, chỉ còn ô.
- (designer 02/12) **D2 · "Dừng lại nghĩ" là trang riêng giữa hai đoạn, không chồng lên đoạn → pm, dev.** Trên iPhone, đoạn dài cộng phụ đề VI cộng thẻ câu hỏi vượt 844. Trang riêng có ảnh đoạn trước thu nhỏ để bé nhìn lại; chỉ báo đoạn có ô thoi giữa hai thanh. Schema: `read_passage.paragraphs[]` cộng `stop_and_think { after_paragraph, question, options[2..3] }`, tối đa 1 mỗi bài (đề xuất).
- (designer 02/12) **D3 · Giới hạn chữ để vừa màn → dev (`rules.json › scientist`), content-editor.** Đo trên canvas ở trạng thái bật VI: đoạn ≤ 55 từ EN (150–250 từ thì 3–5 đoạn; 250 từ phải là 5 đoạn); câu Dừng lại nghĩ ≤ 15 từ, lựa chọn ≤ 6 từ; bước thí nghiệm ≤ 22 từ; mục tiêu ≤ 12 từ; giải thích ≤ 45 từ; câu hỏi mở ≤ 15 từ; câu trả lời mẫu ≤ 40 từ; ý chấm 2–3, mỗi ý ≤ 6 từ; đồ dùng ≤ 4 món (5–6 món thì iPhone thành 2 hàng, đã còn chỗ ở Chuẩn bị). Dynamic Type lớn hơn mặc định thì thân thẻ cuộn, không cắt chữ.
- (designer 02/12) **D4 · Hình đồ dùng là bộ icon giấy cắt dùng chung → pm, content-editor.** Đèn pin, giấy kẻ ô, bút chì, thước... vẽ một lần (thư viện `material_id`), không cần tìm ảnh thật cho từng bài. Ảnh bước thí nghiệm thì theo `image-slots` như ảnh khác (vẽ giấy cắt hoặc ảnh thật CC0/PD/CC BY). Cần pm xác nhận việc này hợp chính sách hình (hình vẽ của designer, không AI).
- (designer 02/12) **D5 · "Làm sau" → pm.** Có ở Chuẩn bị, Dự đoán, Làm; không có ở Quan sát (bé đã làm xong). Bấm là đi thẳng sang Quiz, không hỏi lại (không mất gì nên không cần xác nhận). Đề xuất: thẻ bài trong danh sách có nhãn nhỏ "Thí nghiệm để dành", mở lại được từ đó; không nhắc bằng thông báo. Ô "Cùng người lớn" phải đánh dấu lại mỗi lần mở thí nghiệm, không nhớ.
- (designer 02/12) **D6 · Không chấm Dự đoán, Quan sát, Dừng lại nghĩ → dev, tester.** Cả ba chỉ đóng triện "đã chọn" (đỏ son), không lá tre, không mẩu sai. Quan sát cho chọn rồi luôn hiện Giải thích; "Em đã đoán" hiện cạnh câu hỏi Quan sát, không so đúng sai (kết quả thật ở nhà có thể khác). +XP câu mở hiện "+10 XP" trên canvas là số mẫu; số thật lấy từ `rules.json`.
- (designer 02/12) **D7 · Từ vựng inline thấp hơn 48 → ios-dev, tester.** Từ in đậm trong câu chỉ cao một dòng (~26). Đây là ngoại lệ chữ trong câu; ios-dev nới vùng chạm theo dòng (contentShape đệm dọc đến mép dòng trên dưới, không chồng nhau) và đưa từ vào rotor Liên kết của VoiceOver. Danh sách đủ từ vẫn có ở trang Từ vựng với ô 48+.
- **pm chốt (02/12, chế độ tự chạy), các mục này thành spec:**
  - D1 nhận: header 5 ô (Khởi động · Đọc · Chơi · Thí nghiệm · Quiz; bài không thí nghiệm 4 ô). Từ vựng là trang cuối của Đọc, câu mở là câu thứ 7 của Quiz. Spec PM mục "Cấu trúc bài" đọc theo cách này.
  - D2 nhận: `stop_and_think { after_paragraph, question, options[2..3] }` là trang riêng, **0–1 mỗi bài**, không chấm.
  - D3 nhận làm luật `rules.json › scientist` (dev), mức lỗi: vượt giới hạn = `error` với đoạn, câu mẫu, câu hỏi mở; `warning` với các giới hạn còn lại. ios-dev kiểm lại trên iPhone 16 cỡ chữ mặc định; Dynamic Type lớn thì cuộn.
  - D4 nhận: icon đồ dùng là hình giấy cắt do designer vẽ (theo luật Duy 10/11: hình vẽ của designer, credit "Science Kids", `changes: ["drawn"]`, không ảnh AI tạo sinh, không chữ trên hình). Ảnh bước, Dự đoán, Quan sát vẫn theo chính sách ảnh (mọi lựa chọn có hình; ảnh thật CC0/PD/CC BY trước, vẽ khi không có ảnh hợp lệ).
  - D5 nhận: "Làm sau" ở Chuẩn bị, Dự đoán, Làm; sang thẳng Quiz; nhãn "Thí nghiệm để dành" trên thẻ bài là trạng thái **chỉ trên máy** (không đồng bộ, không thông báo). Ô "Cùng người lớn" đánh dấu lại mỗi lần.
  - D6 nhận: Dự đoán, Quan sát, Dừng lại nghĩ không chấm, không vào sao, không lưu lựa chọn sau khi rời bài. XP câu mở lấy từ `rules.json` (dev đề xuất số, cùng thang XP nỗ lực hiện có).
  - D7 nhận: ngoại lệ chạm chữ trong câu, có rotor Liên kết; trang Từ vựng giữ ô ≥ 48.
  - **pm trả lời câu hỏi dev (02/12, sau "Kết quả dev"):** (Q1) bản app 0.4.0 → ios-dev xác nhận khi làm app. (Q2) **Thí nghiệm có XP nỗ lực**: `xp_experiment` cố định (đề xuất 10, cùng thang `xp_open_response`), cộng khi bé tới bước Giải thích; "Làm sau" thì 0 XP, không mất sao; không vào sao. Dev thêm khoá + vector ở lượt kế; app thiếu khoá thì 0. (Q3) Giấm, muối nở được phép (đồ bếp phổ biến, đã có ô "Cùng người lớn"); kéo được phép, ghi rõ "kéo trẻ em đầu tròn" và bước dùng kéo phải có `adult.*`; dao, lửa, nến, bếp, điện lưới, nước nóng, thuỷ tinh vỡ, hoá chất tẩy rửa giữ cấm. (Q4) designer vẽ thư viện icon cho 44 `material_ids` và gửi tỉ lệ khung ảnh → dev thêm `image-slots.json`. (Q5) tester rà vector khi kiểm ticket. Luật `experiment_topic_count` là cảnh báo: nhận, pm kiểm khi đóng từng chủ đề Scientist.
  - **pm chốt lượt 2 (02/12):** (a) id kéo là `scissors` (designer đã vẽ, kéo trẻ em đầu tròn), không dùng `safety_scissors`; dev thêm vào `material_ids`, chữ "kéo" không vào danh sách chữ cấm. (b) Bỏ `peanut` khỏi `material_ids` (dị ứng); `glass_jar` giữ, nhãn ghi "lọ (nhựa hoặc thuỷ tinh)", ưu tiên nhựa. (c) Nhận hai luật an toàn content-editor thêm ở TEMPLATE: không bước nào bảo bé nếm, ngửi, ăn đồ thí nghiệm; không bước nào bảo chụp, quay, ghi âm hay gửi kết quả. (d) Ngoại lệ "sơ đồ Trái Đất nhìn từ vũ trụ" của Discoverer #7 áp cho mọi chủ đề Scientist mạch Trái Đất & bầu trời. (e) Tên VI bài 4 giữ như danh mục (app xuống dòng được), không đổi `syllabus.json`. (f) Tổng kết ghép ý chính với câu đầu mỗi đoạn đọc: nhận đề xuất content-editor → dev/ios-dev. (g) "Thí nghiệm để dành" chỉ là nhãn ở bản này; lối vào thẳng thí nghiệm để sau, không chặn. (h) VoiceOver từ in đậm đọc "…, link" chấp nhận tạm; ghi nợ.
  - **pm chốt lượt 3 (02/12):** (a) Nhãn fact Scientist là "Did you know?" / **"Em có biết?"** ở cả iPhone và iPad (bé 9–11 xưng "em"); Explorer, Discoverer giữ "Bé có biết?". iPad Scientist đang dùng chuỗi cũ → ios-dev sửa ở vòng kế (không chặn commit nếu tester không thấy lỗi khác). (b) Gói build `--min-app-version 0.4.0` cho cả gói: nhận cho gói nhúng trong app; **trước khi publish gói lên server** phải đặt `min_app_version` theo chủ đề (ghi nợ dev, publish là việc Duy). (c) SK-100b (Duy giữ 2 bài vi sinh vật) và SK-101 sửa chung `syllabus.json` và `SyllabusTests.swift`, nên **commit chung một lần**, message ghi cả hai mã.
  - Kế: dev phần schema + `rules.json › scientist` + validate/build/tts theo đoạn + vector (sau SK-100); content-editor TEMPLATE Scientist + bài mẫu `he-mat-troi-va-trong-luc` bài 4 *Vì sao có mùa?* (chữ trên artboard) làm fixture; ios-dev xuất lại `Tokens.swift` (`npm run export:swift`, để design-tokens 10/10) và app.
- → dev (content-editor 02/12, sau designer lượt 3): đồng ý thêm cảnh báo `read_paragraph_chars` (EN > 300, VI > 280, bỏ `**`/`{key}`); TEMPLATE ghi mức soạn 290 / 270 để còn dư dưới ngưỡng máy.
- → designer (content-editor 02/12): alt bốn ảnh thật và brief `read_p1` đã sửa theo đề xuất; đoạn năm bài 4 rút còn khoảng 283 ký tự EN, ảnh `read_p5` giữ (chữ đoạn không nói "mưa rào lớn").

## Hợp đồng markdown Scientist (dev 02/12)

Viết như các block hiện có trong `content/TEMPLATE.md` (mỗi dòng `tên: giá trị`, cặp `.en` / `.vi`, hình ba dòng `.brief` / `.alt.en` / `.alt.vi`, `### <key>` cho block, `#### <loại> <key>` cho phần tử con, dòng `>` máy bỏ qua, `id:` để trống rồi chạy `ids`). Key theo luật cũ: chữ thường không dấu, số, `_`, duy nhất trong bài, key con = key cha + `_` + tên ngắn.

**Thứ tự mục của một bài Scientist** (tên mục cố định, máy kiểm thứ tự như cũ):

| Mục | Nội dung | Bắt buộc ở Scientist |
| --- | --- | --- |
| `## Tiêu đề`, `## Mục tiêu`, `## Ý chính`, `## Khởi động` | như Discoverer | có |
| `## Đọc` | `### read` (`type: read_passage`), rồi `### new_words` (`type: word_list`, trang Từ vựng cuối Đọc) | có, đúng 1 `read_passage` |
| `## Chơi` | như hiện có (`arrange_board`) | như hiện có |
| `## Thí nghiệm` | 0 hoặc 1 `### exp` (`type: home_experiment`) | tuỳ bài; cả chủ đề ≥ 1 bài có và ≤ 1/2 số bài |
| `## Quiz` | `q1`…`q6` như Discoverer (DOK 1·3·2) | có, đúng 6 câu |
| `## Câu hỏi mở` | đúng 1 `### open` (`type: open_response`); app hiện như câu thứ 7 của Quiz | có, đúng 1 |
| `## Từ vựng`, `## Thưởng`, Ghi chú | như hiện có | có |

`## Đọc` là tên Scientist của mục `## Học` (cùng một mục, máy nhận cả hai tên, JSON vẫn là `learn[]`); bài Explorer, Discoverer giữ `## Học`. Bài không có thí nghiệm thì bỏ hẳn dòng `## Thí nghiệm` (như `## Chơi`). Chữ giao diện (Đoạn 2/4, Dừng lại nghĩ, Em làm cùng người lớn, Làm sau, Xem câu trả lời mẫu, Em đã nghĩ tới ý nào?, Did you know?) là chuỗi của app, không viết trong bài.

```markdown
## Đọc

### read
id:
type: read_passage
version: 1
stop.after: 2                                  (tuỳ chọn, 0–1 câu Dừng lại nghĩ mỗi bài: hiện sau đoạn thứ mấy, 1…số đoạn − 1)
stop.question.en: Why is one place warmer than the other?   (≤ 15 từ)
stop.question.vi: Vì sao nơi này ấm hơn nơi kia?

#### paragraph read_p1                         (3–5 đoạn, theo thứ tự đọc; mỗi đoạn một ý chính)
text.en: Earth spins on an **axis**. The axis is **tilted**{tilt}, so it leans to one side.   (≤ 55 từ)
text.vi: Trái Đất quay quanh một trục. Trục này nghiêng, nên Trái Đất lệch về một bên.
image.brief: [hình vẽ] … (giấy cắt style E, SK-101)
image.alt.en: …
image.alt.vi: …
fact.en: …                                     (tuỳ chọn, "Did you know?"; tối đa 1 đoạn mỗi bài)
fact.vi: …
> [CẦN KIỂM] … Nguồn: …

#### paragraph read_p2
…

#### think read_think_slant                    (2–3 lựa chọn của câu Dừng lại nghĩ; không chấm, không có correct)
label.en: Sunlight hits it straight            (≤ 6 từ)
label.vi: Nắng chiếu thẳng
image.brief: …
image.alt.en: …
image.alt.vi: …

### new_words
id:
type: word_list
title.en: New words
title.vi: Từ vựng
term_keys: axis, tilt, hemisphere, season
```

- **Từ vựng in đậm:** chỉ trong `text.en`. `**axis**` trỏ tới từ ở `## Từ vựng` có `term.en` trùng chữ in đậm (không phân biệt hoa thường; nhận biến thể -s, -es, -ed, -ing). Chữ in đậm khác dạng hẳn (tilted ↔ tilt) thì ghi key ngay sau: `**tilted**{tilt}`. Máy bỏ dấu `**` và `{…}` khỏi chữ đọc và chữ hiện, ghi vị trí từ vào JSON (`terms[]`); từ không tìm thấy là lỗi `md_ref_unknown`; `**` trong `text.vi` hay thiếu dấu đóng là lỗi `md_bad_value`.
- **Dừng lại nghĩ** (D2, D6): `stop.*` ở cấp `### read` cộng các `#### think`; có `stop.after` thì phải có `stop.question.*` và 2–3 `#### think`, và ngược lại. Không `correct`, không `feedback`, không chấm.

```markdown
## Thí nghiệm

### exp
id:
type: home_experiment
version: 1
minutes: 10                                    (thời gian làm, số phút, 1–30)
title.en: Straight and slanted light
title.vi: Nắng thẳng, nắng nghiêng
goal.en: See how slanted light spreads out.   (mục tiêu, ≤ 12 từ)
goal.vi: Xem ánh sáng nghiêng toả rộng ra thế nào.
safety.en: Only a battery torch. Never shine it into eyes.   (dòng an toàn, bắt buộc; ô "Em làm cùng người lớn" là của app)
safety.vi: Chỉ dùng đèn pin chạy pin. Không chiếu vào mắt ai.
predict.question.en: If you tilt the torch, what will happen to the patch of light?
predict.question.vi: Nếu em nghiêng đèn pin, vệt sáng sẽ thế nào?
observe.question.en: What did you see when you tilted the torch?
observe.question.vi: Khi nghiêng đèn, em thấy vệt sáng thế nào?
explanation.en: …                              (giải thích, ≤ 45 từ)
explanation.vi: …

#### material exp_torch                        (1–6 món, nên ≤ 4; icon giấy cắt dùng chung, không ảnh riêng)
material_id: torch                             (id trong thư viện `rules.json › scientist.authoring.home_experiment.material_ids`)
label.en: torch (battery)
label.vi: đèn pin (chạy pin)

#### predict exp_pred_bigger                   (2–3 lựa chọn Dự đoán, có hình; không correct)
label.en: It gets bigger
label.vi: Vệt sáng to ra
image.brief: …
image.alt.en: …
image.alt.vi: …

#### step exp_s1                               (3–6 bước theo thứ tự, mỗi bước có hình)
text.en: Hold the torch straight down, 30 cm above the paper. Draw round the patch of light.   (≤ 22 từ)
text.vi: …
adult.en: A grown-up holds the torch. You draw.   (tuỳ chọn: việc người lớn làm ở bước này)
adult.vi: Người lớn giữ đèn, em vẽ.
image.brief: …
image.alt.en: …
image.alt.vi: …

#### observe exp_obs_bigger                    (2–3 lựa chọn Quan sát, có hình; không correct)
label.en: …
label.vi: …
image.brief: …
image.alt.en: …
image.alt.vi: …
```

- Đồ dùng chỉ là đồ nhà bếp, học tập phổ biến; máy chặn (lỗi) chữ trong danh sách cấm ở `label` đồ dùng, `material_id` và chữ của bước (lửa, nến, diêm, dao, điện lưới, ổ cắm, hoá chất, thuốc tẩy, nước sôi…; danh sách ở `rules.json`).
- Không có trường nào để bé nhập chữ, chụp ảnh, ghi âm; Dự đoán và Quan sát không chấm, không lưu sau khi rời bài (D6).

```markdown
## Câu hỏi mở

### open
id:
type: open_response
version: 1
dok: 3                                         (luôn 3)
prompt.en: What would happen to our seasons if Earth's axis were not tilted?   (≤ 15 từ)
prompt.vi: Nếu trục Trái Đất không nghiêng thì các mùa sẽ thế nào?
image.brief: …
image.alt.en: …
image.alt.vi: …
hints.1.en: Think about where sunlight hits straight.   (Gợi ý nghĩ, 1–3 câu, đánh số liền)
hints.1.vi: Em nghĩ xem nắng chiếu thẳng vào đâu.
hints.2.en: …
hints.2.vi: …
sample.en: Sunlight would hit each place the same way all year. …   (câu trả lời mẫu, ≤ 40 từ)
sample.vi: …

#### point open_same_light                     (2–3 ý chấm, mỗi ý ≤ 6 từ; bé tự đánh dấu, không chấm)
text.en: Same sunlight all year
text.vi: Nắng như nhau cả năm
```

**JSON (gói nội dung), để ios-dev làm model Codable** — thêm, không đổi trường cũ:
- `lesson.learn[]` có thêm block `read_passage`: `{ id, key, type, version, min_app_version?, paragraphs: [{ key, text: Spoken, terms?: [{ term_key, start, length }], image?: Image, fact?: Spoken }] (1–6), stop_and_think?: { after_paragraph, question: Spoken, options: [{ key, label: Spoken, image?: Image }] (2–3) } }`. `start`, `length` tính theo **UTF-16** trên `text.en` đã bỏ dấu (khớp `NSRange` của Swift).
- `lesson.experiment?` (mới, block `home_experiment`): `{ id, key, type, version, min_app_version?, minutes, title, goal, safety, materials: [{ key, material_id, label }] (1–6), predict: { question, options (2–3) }, steps: [{ key, text, adult?, image? }] (3–6), observe: { question, options (2–3) }, explanation }` (mọi chữ là Spoken; `options[]` như của Dừng lại nghĩ).
- `lesson.open_response?` (mới, block `open_response`): `{ id, key, type, version, min_app_version?, dok: 3, prompt, image?, hints: Spoken[] (1–3), sample_answer: Spoken, points: [{ key, text: Spoken }] (2–3) }`.
- App cũ (0.3.0) bỏ qua `experiment`, `open_response` (khoá lạ) và block `read_passage` (type lạ, ghi analytics). `build` chặn gói có ba block này khi `--min-app-version` thấp hơn bản app vẽ được (bảng `BLOCK_FIRST_APP_VERSION`, đặt tạm 0.4.0; ios-dev xác nhận số khi ship).

## Kết quả designer (02/12)

Dựng 3 màn × (iPhone 390 × 844, iPad dọc 820 × 1180, iPad ngang 1180 × 820) trên canvas, style E, khung Scientist (thẻ sổ hồ sơ có tab, chàm, bo 6–8, chạm ≥ 48), khung bài như luồng Discoverer (header về + tên bài + VI, hàng bước; nút chính đỏ son ở đáy; iPad theo SK-112: cột lời 372 / vùng nội dung 712 khi ngang, dải trên + nội dung 756 khi dọc, nút 360 / mũi tên 200 góc dưới phải). Chữ là chữ mẫu từ bài *Vì sao có mùa?* (Scientist *Hệ Mặt Trời và trọng lực* bài 4); content-editor soạn thật. Chưa publish canvas.

### Artboard (`design/play-ui/project/`, mục cuối canvas y = 37300)
| Màn | iPhone | iPad dọc / ngang | Tweak `state` (cộng `vi`: tắt, bật) |
| --- | --- | --- | --- |
| Đọc `read_passage` | `Scientist-Read.dc.html` | `Scientist-Read-iPad-Portrait.dc.html`, `Scientist-Read-iPad-Landscape.dc.html` | Đoạn 2 · đọc; Đoạn 2 · chạm từ axis; Dừng lại nghĩ · đã chọn; Đoạn 4 · Did you know? |
| Thí nghiệm `home_experiment` | `Scientist-Experiment.dc.html` | `Scientist-Experiment-iPad-Portrait.dc.html`, `Scientist-Experiment-iPad-Landscape.dc.html` | Chuẩn bị · chưa đánh dấu; Chuẩn bị · đã đánh dấu; Dự đoán · đã chọn; Làm · bước 2/4; Quan sát · chưa chọn; Giải thích |
| Câu hỏi mở `open_response` | `Scientist-OpenResponse.dc.html` | `Scientist-OpenResponse-iPad-Portrait.dc.html`, `Scientist-OpenResponse-iPad-Landscape.dc.html` | Nghĩ; Câu mẫu; Đã đánh dấu 2/3 |

Cạnh mỗi hàng có note `sk101Read`, `sk101Experiment`, `sk101OpenResponse` (số đo, hành vi, VoiceOver, motion), note chung `sk101Rules`. Sinh bằng `design/play-ui/ipad-gen/gen_s101.py` (dùng `common.py` của SK-112; sửa script rồi chạy lại, không sửa tay `.dc.html`). Đã chụp 78 khối bằng Chrome headless và dò tràn khung bằng script: không phần tử nào ra ngoài khung ở mọi trạng thái, kể cả bật VI (iPhone 844 vừa). HTML không có gradient, nét đứt, viền khối, emoji; nét chỉ ở icon nhỏ (mũi tên, loa, dấu tick, X đóng).

### Bố cục chính
- **Đọc.** iPhone: thẻ sổ "Đoạn n/N" (ảnh 150, đoạn EN 17/1,55 + loa chàm, phụ đề VI 14 khi bật), đáy: về đoạn trước | chỉ báo đoạn (thanh 28 × 8, ô thoi cho Dừng lại nghĩ, chữ "Đoạn 2/4") | mũi tên. Từ in đậm là nút inline nền giấy lõm; chạm thì nền vàng hoè và mẩu giấy từ trượt lên ở đáy (từ, nghĩa VI, định nghĩa EN + VI, loa, Đóng). iPad ngang: cột chữ 640 trái, ảnh 444 × 420 cột phải, mũi tên 200 góc dưới phải; mẩu giấy từ ở đáy cột chữ. iPad dọc: ảnh 756 cao 300–560 trên, thẻ chữ (dòng ≤ 640) dưới.
- **Thí nghiệm.** Bốn chặng trong thẻ sổ: 1 Chuẩn bị (tên, mục tiêu, 4 ô đồ dùng, dòng an toàn, ô "Em làm cùng người lớn" role checkbox nhãn Bắt buộc; nút chính xám "Đánh dấu ô người lớn" tới khi đánh dấu), 2 Dự đoán (2–3 lựa chọn có ảnh, "Đoán thế nào cũng được"), 3 Làm (ảnh bước, thanh "Bước 2/4", chữ + loa, nhãn gỉ đồng "Người lớn giữ đèn, em vẽ"; iPad có danh sách bước), 4 Quan sát → Giải thích (rise). "Làm sau" luôn cạnh nút chính (iPhone 128, iPad 180).
- **Câu hỏi mở.** Câu cuối Quiz, bộ đếm 6 ô + tròn vàng hoè. Nghĩ: thẻ "Câu hỏi mở · không chấm điểm" (hình + câu + loa), "Gợi ý nghĩ" 2 mẩu giấy, thẻ gấp góc "Nói to câu trả lời của em cho người lớn nghe", nút "Xem câu trả lời mẫu". iPad giữ chỗ câu trả lời bằng ô giấy lõm để mở ra không xô bố cục. Câu mẫu (rise): thẻ câu mẫu + loa, "Em đã nghĩ tới ý nào?", chip +XP, 2–3 ý role checkbox (iPhone 52, iPad 64), đánh dấu = triện đỏ son. "Tiếp" bấm được với 0 ý. Không ô nhập chữ, không ghi âm, không chụp ảnh.

### Chuyển động và Giảm chuyển động
Mỗi màn một lượt `lay` (header → hình → thẻ → nút, xong ≤ 0,5 s). Đổi đoạn, đổi chặng, đổi bước: `slide` 360. Mẩu giấy từ, câu trả lời mẫu, Giải thích: `rise` 440. Chọn, đánh dấu: `stamp` 520. Chip +XP: `pop` 380. Không chuyển động lặp, không giấy vụn (giấy vụn chỉ ở Thưởng). Loa đang đọc tô vàng hoè (đổi màu, không động). Giảm chuyển động: tắt hết preset, trạng thái đổi tức thì, mẩu giấy hiện ngay ở chỗ cuối.

### VoiceOver (nhãn chính)
- Header: "Về danh sách bài"; "Phụ đề tiếng Việt" (nút bật tắt, aria-pressed); hàng bước "Bước 2 trên 5: Đọc"; bộ đếm "Câu mở, sau 6 câu Quiz".
- Đọc: thẻ "Đoạn 2 trên 4"; loa "Nghe đoạn 2"; từ "axis, từ vựng. Chạm để xem nghĩa" (mở: dialog "Nghĩa của từ axis", nút "Nghe từ axis", "Đóng nghĩa từ"); chỉ báo "Đoạn 2 trên 4" / "Dừng lại nghĩ, sau đoạn 2"; "Đoạn trước", "Đoạn sau", "Đọc tiếp, đoạn 3", "Sang Từ vựng"; Dừng lại nghĩ: nhóm chọn "Chọn nhanh, không chấm điểm", lựa chọn đã chọn đọc "Đã chọn". Sơ đồ có nhãn mô tả nội dung.
- Thí nghiệm: "Em làm cùng người lớn. Bắt buộc" (checkbox); nút xám đọc "Đánh dấu ô người lớn", bị tắt; danh sách "Đồ dùng"; "Dự đoán của em" (nhóm chọn); "Bước 2 trên 4", "Nghe bước 2", danh sách bước "đã xong / đang làm"; "Xong bước 2, sang bước 3"; "Làm sau. Bỏ qua thí nghiệm, không mất sao"; "Điều em thấy"; "Xong thí nghiệm, sang Quiz".
- Câu hỏi mở: "Câu hỏi mở", "Nghe câu hỏi", "Xem câu trả lời mẫu", "Câu trả lời mẫu", nhóm "Các ý của câu trả lời mẫu" (mỗi ý là checkbox), "Cộng 10 XP vì em đã suy nghĩ", "Tiếp, sang Tổng kết".
- Thứ tự đọc iPad: vùng lời / câu hỏi trước, vùng nội dung sau (section có nhãn), đúng SK-112.

### Token mới (`packages/design-tokens/tokens.json`, 15 lá, tổng 244)
`typography.reading` (17/1,55), `reading_regular` (18), `reading_vi` (14/1,45), `reading_vi_regular` (15); `shape.folder_tab_height` 26, `folder_tab_slant` 16, `folder_corner` 6; nhóm mới `layout.scientist`: `read_picture_height` 150, `option_row_min_height` 64, `choice_row_min_height` 56, `experiment_picture_height` 200; `layout.ipad.read_side_picture_height` 420, `read_picture_max_height_portrait` 560, `experiment_picture_height_landscape` 460, `experiment_picture_height_portrait` 470. `layout.ipad.reading_max_width` (640) mở rộng mô tả sang cột đoạn đọc. README token có đoạn SK-101.

`npm test` trong `packages/design-tokens`: **8 pass, 2 fail** (`committed Tokens.swift is up to date`, `CLI --check ...`). Hai ca đỏ chỉ vì `apps/ios/.../Generated/Tokens.swift` chưa xuất lại (designer không sửa `apps/ios`). `node scripts/export-swift.mjs --out <scratch>` sinh được đủ 244 hằng (đã thử). **→ ios-dev: chạy `cd packages/design-tokens && npm run export:swift` rồi `npm test` sẽ xanh 10/10.**

### Còn chưa chắc
- Hình (sơ đồ mùa, xích đạo, Trái Đất trục thẳng, đèn pin, đồ dùng) là giấy cắt tạm để dựng bố cục, chưa phải hình thật của bài; hình bài thật làm sau khi content-editor có kịch bản (artboard SVG riêng, xuất WebP).
- Giới hạn chữ ở D3 đo trên Chrome với Be Vietnam Pro; ios-dev nên kiểm lại trên iPhone 16 ở cỡ chữ mặc định.
- Ý D1, D2, D5 cần pm chốt; D4 cần pm xác nhận theo chính sách hình.

## Kết quả dev (02/12)

Hợp đồng markdown ở mục "Hợp đồng markdown Scientist (dev 02/12)" phía trên; content-editor viết TEMPLATE Scientist và bài mẫu theo đó. Không chạy `build`/`tts` thật trên kho; mọi kiểm bằng fixture. Không commit, không sửa `apps/ios`.

**Đã làm**
- Schema (`packages/content-schema`): block `read_passage` (trong `learn[]`), `home_experiment` (`lesson.experiment?`), `open_response` (`lesson.open_response?`), cùng `ReadParagraph`, `ReadTerm`, `PictureChoice`, `StopAndThink`, `ChoicePrompt`, `ExperimentMaterial`, `ExperimentStep`, `OpenPoint`; zod mirror; `refs.mjs` kiểm `after_paragraph` ≤ số đoạn − 1, `term_key` có trong vocab, vị trí từ in đậm hợp lệ. Thêm trường tuỳ chọn, `schema_version` giữ 1. Fixture: `fixtures/variants/scientist-blocks.json`, bốn fixture sai (`read-stop-after-last`, `read-term-unknown`, `experiment-two-steps`, `open-response-dok-2`).
- `rules.json › scientist`: `xp_open_response: 10` (cấp nhóm, app đọc); `authoring.read_passage`, `authoring.home_experiment` (giới hạn chữ, `material_count_ok` 4, thư viện `material_ids` 44 id, `banned` EN/VI, `banned_exceptions`, `per_topic_min` 1, `per_topic_max_share` 0,5), `authoring.open_response`; `image_expected` thêm 5 chỗ hình mới. `rules.schema.json` có `ReadPassageRules`, `HomeExperimentRules`, `OpenResponseRules`.
- `content-cli`: mục `## Đọc` (tên khác của `## Học`), `## Thí nghiệm`, `## Câu hỏi mở`; `####` mới `paragraph`, `think`, `material`, `predict`, `step`, `observe`, `point`; từ in đậm → `terms[]`; `ids` nhận ba block; `validate`/`build` có 15 mã mới (dưới); `format_not_rendered` cho ba block dưới app 0.4.0; `tts` không cần sửa (mọi chữ là `Spoken`, mỗi đoạn, bước, câu hỏi mở, gợi ý, câu mẫu, ý có clip EN + VI riêng, test kiểm).
- Vector: bộ mới `test-vectors/lesson-xp.json` (`compute_xp`, 10 case) và `lesson-score-012` (câu mở gửi nhầm vào `quiz_results` → `invalid_results`); `vector.schema.json`, `check-vectors.mjs`, `reference-engine.mjs`, `run-reference.mjs`, README cập nhật.

**Mã validate mới** (mức ở `ISSUE_LEVELS`): lỗi `read_passage_count`, `read_paragraph_count`, `read_words_total`, `read_paragraph_words`, `experiment_material_banned`, `open_response_count`, `open_response_words`; cảnh báo `read_stop_words`, `read_fact_count`, `experiment_words`, `experiment_material_count`, `experiment_material_unknown`, `experiment_topic_count`, `open_response_point_words`, `lesson_block_age_group`. Hình thiếu dùng mã cũ `image_missing` / `age_image_required` với chỗ mới `read_paragraph`, `read_choice`, `experiment_choice`, `experiment_step`, `open_question`. Bảng mã và cách bật từng mã: `tools/content-cli/README.md` mục "Bài Scientist"; test bật/tắt từng mã: `tools/content-cli/test/scientist.test.ts`.

**Test (số thật, 02/12):** `packages/content-schema` `npm test` 225/225 pass (trước 209), `npm run typecheck` sạch; `node test-vectors/tools/check-vectors.mjs` OK 11 bộ, 232 case; `run-reference.mjs` 232/232 khớp. `tools/content-cli` `npm test` 617/617 pass (trước 588), `tsc` sạch. `validate` trên `content/explorer`, `content/discoverer`, `content/scientist`: 0 lỗi, không mã SK-101 nào nổ.

**Cho ios-dev (không sửa app ở lượt này)**
- Model Codable (tên JSON snake_case): `ReadPassage { id, key, type, version, min_app_version?, paragraphs: [ReadParagraph], stop_and_think?: StopAndThink }`, `ReadParagraph { key, text: Spoken, terms?: [ReadTerm], image?: Image, fact?: Spoken }`, `ReadTerm { term_key, start, length }` (UTF-16 trên `text.en`: `NSRange(location: start, length: length)`), `StopAndThink { after_paragraph, question, options: [PictureChoice] }`, `PictureChoice { key, label, image? }`, `HomeExperiment { …BlockBase, minutes, title, goal, safety, materials: [{ key, material_id, label }], predict: ChoicePrompt, steps: [{ key, text, adult?, image? }], observe: ChoicePrompt, explanation }`, `ChoicePrompt { question, options }`, `OpenResponse { …BlockBase, dok, prompt, image?, hints: [Spoken], sample_answer, points: [{ key, text }] }`. `Lesson` thêm `experiment?`, `open_response?`; `LearnBlock` thêm case `read_passage`. Fixture decode: `packages/content-schema/fixtures/variants/scientist-blocks.json`; bài markdown đủ ba block: `tools/content-cli/test/fixtures/scientist/`.
- XP: `XPRules` thêm `openResponse` = `xp_open_response` (`decodeIfPresent`, thiếu = 0); `XPAward` thêm phần câu mở; harness Swift thêm bộ `lesson-xp` (`compute_xp(score, game_completed, open_response, rules)`, kết quả `{ correct, game_complete, lesson_complete, open_response, total }`, lỗi `invalid_open_response`). `lesson-score-012` chạy ngay với `scoreLesson` hiện có (cùng dạng case 011).
- Lưu trên máy: chỉ `revealed` và số ý tự đánh dấu của câu mở (để Tổng kết), cờ "Thí nghiệm để dành"; không lưu lựa chọn Dự đoán, Quan sát, Dừng lại nghĩ sau khi rời bài; không trường chữ, ảnh, âm của bé; không gửi server.
- Gói có ba block build với `--min-app-version 0.4.0` (`BLOCK_FIRST_APP_VERSION` trong `tools/content-cli/src/validate/format-renderers.ts`, đặt tạm theo `MARKETING_VERSION` kế 0.3.0): ios-dev xác nhận hoặc sửa số khi ship.

**Quyết định đã ghi (dev, chế độ tự chạy)**
1. `## Đọc` là tên khác của `## Học` (cùng `learn[]`), không thêm mục mới: một đường đọc cho mọi nhóm, Từ vựng là `### new_words` (`word_list`) ngay sau `### read` như Từ mới của Discoverer (D1).
2. Câu mở là `lesson.open_response` riêng, không phải câu quiz thứ 7: `quiz` giữ đúng 6 câu, sao và `score_lesson` không đổi, app cũ không vỡ.
3. Từ in đậm lưu thành `terms[]` có vị trí UTF-16, không để dấu `**` trong chữ: `tts` đọc chữ sạch, app không phải tự phân tích markdown.
4. Lựa chọn Dừng lại nghĩ, Dự đoán, Quan sát là `PictureChoice` không có `correct` (D6).
5. `xp_open_response` = 10, cùng thang `xp_game_complete`; cộng khi bé xem câu trả lời mẫu, không theo số ý; nằm ở cấp nhóm (app đọc), chỉ Scientist có.
6. Luật cấp chủ đề "≥ 1 bài, ≤ 1/2 số bài có thí nghiệm" là cảnh báo (`experiment_topic_count`), vì chủ đề được viết dần từng bài; cuối chủ đề tester xem cảnh báo này.
7. Chữ cấm so cả từ ở nhãn đồ dùng, `material_id` và chữ của bước, có danh sách ngoại lệ (núi lửa, cồn cát, dao động); giấm, muối nở, đèn pin chạy pin để được (đồ bếp, đồ học tập).
8. Thư viện `material_ids` (44 id) đặt ở `rules.json › scientist.authoring.home_experiment`, `material_id` lạ chỉ cảnh báo, để designer vẽ thêm icon mà không chặn biên tập.
9. Vector `lesson-xp` do dev thêm theo yêu cầu phiên chính (thư mục vector thuộc tester): tester rà lại ở lượt kiểm.

**Câu hỏi còn mở**
- → ios-dev: xác nhận bản app vẽ được ba block (đặt tạm 0.4.0).
- → pm: thí nghiệm có cho XP không (hiện không: "Làm sau" không mất gì, làm xong cũng không thêm XP)? Nếu có thì thêm `xp_experiment_complete` và case vector.
- → pm, content-editor: duyệt danh sách chữ cấm và ngoại lệ trong `rules.json` (giấm, muối nở đang được phép; kéo không có trong danh sách cấm).
- → designer: thư viện icon đồ dùng theo `material_ids` (đổi id thì báo dev); tỉ lệ khung ảnh đoạn đọc, bước, lựa chọn thí nghiệm để dev thêm vào `tools/content-cli/image-slots.json` (hiện chưa kiểm lệch khung cho các chỗ này).
- → tester: rà `lesson-xp.json`, `lesson-score-012` và test bật/tắt mã trong `tools/content-cli/test/scientist.test.ts`.

## content-editor 02/12

Nháp AI, chưa duyệt. Không chạy `content-cli` (phiên chính validate), không commit.

**File đã viết**
- `content/TEMPLATE.md`: dòng đầu trỏ bài mẫu Scientist; mục A thêm đoạn **Bài Scientist (SK-101)** (cấu trúc bài, bảng giới hạn chữ D3 kèm mức lỗi/cảnh báo, luật Đọc, Dừng lại nghĩ, `fact`, luật an toàn đồ dùng theo Q3, không lưu gì của bé, Dự đoán/Quan sát, câu hỏi mở, Quiz DOK 1·3·2, luật hình: mọi lựa chọn có hình, ảnh thật CC0/PD/CC BY trước, giấy cắt khi không có, icon đồ dùng theo `material_id`, G1–G5, danh sách tự rà); mục B thêm khung bài Scientist; mục C thêm mẫu đủ dòng ba block (đúng hợp đồng dev); mục D thêm hàng `## Đọc`, `## Thí nghiệm`, `## Câu hỏi mở` và ba block.
- `content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` *Why do we have seasons?* · *Vì sao có mùa? Trục Trái Đất nghiêng* (tên, slug theo bảng "Danh sách bài"). Đủ ba block: `read_passage` năm đoạn (244 từ đếm tay; 42 · 50 · 49 · 53 · 50), Dừng lại nghĩ sau đoạn 3 (hai lựa chọn), một `fact` (đoạn 4), sáu từ in đậm có một `**tilted**{tilt}`; `home_experiment` đèn pin chạy pin + giấy kẻ ô + bút chì + thước (bốn `material_id` trong thư viện), ba Dự đoán, bốn bước (`adult.*` bước 2, 3), ba Quan sát dùng lại hình Dự đoán; `open_response` (hai gợi ý, ba ý). Khởi động hai `true_false` `prior_knowledge`; Chơi `arrange_board` `row` sáu ô (một ô mốc, năm thẻ); Quiz `fill_blank_bank`, `single_choice` ×3, `multi_choice` (hai đúng trong năm), `true_false` lời Na; DOK 1, 2, 2, 2, 3, 3; misconception q5, q6. `[CẦN KIỂM]` ở mọi số liệu (độ lệch tâm, độ nghiêng trục, cận nhật tháng Một, mùa mưa Nam Bộ và miền bắc nước Úc, đêm vùng cực, khoảng dời do nghiêng), nguồn ghi "chưa mở" (agent không mở được web). Brief ảnh thật có `Từ khoá tìm ảnh (EN)`; bảng số chỗ dùng mỗi ảnh ở Ghi chú cho hoạ sĩ.
- `content/scientist/he-mat-troi-va-trong-luc/_topic.md`: thêm hai misconception `seasons_from_distance`, `tilt_brings_closer` (`id` trống: chạy `ids` cho `_topic.md` trước bài); `## Lộ trình` thêm dòng `>` dạng đích bài 4 và kế hoạch thí nghiệm của chủ đề (đề xuất ba bài: 2, 4, 6). Chưa viết khối `###` vì mới có một bài.

**Chưa làm:** bài 1, 2, 3, 5–8 của chủ đề (mới xong bài mẫu); khối `## Lộ trình`. `experiment_topic_count` sẽ đạt (một bài có trên tám) khi validate cả chủ đề.

**Chỗ hợp đồng chưa đủ / cần chốt**
- → dev: brief "Dùng lại hình `read_p1`", `read_p2`, `read_p5`, `read_think_faster`, `exp_pred_*` trỏ key của `#### paragraph`, `#### think`, `#### predict`. `images search` có hiểu các key con mới này không (khoá ảnh đầy đủ có thể là `learn.read.read_p1`, `experiment.exp_pred_bigger`)? Nếu không, báo cách viết.
- → dev: `fact` trong `#### paragraph` có bị mã cũ `fact_not_explorer` (cảnh báo `fact` ở bài không phải Explorer) bắt nhầm không? Nếu có, cần loại trừ `paragraphs[].fact`.
- → dev: `age_words_en` có đếm cả `text.en` của đoạn đọc theo câu không (bài mẫu giữ mọi câu ≤ 15 từ để an toàn)? Từ in đậm có dấu `{key}` có bị đếm thành từ không?
- → dev, ios-dev: `KeyPointPictures.match` (Tổng kết) chưa đọc `read_passage`; đề xuất lấy câu đầu mỗi đoạn làm "nhãn cộng câu chính" để ghép ý chính (ghi ở Ghi chú cho dev của bài).
- → dev, designer: thư viện `material_ids` chưa có `scissors` (Q3 cho phép "kéo trẻ em đầu tròn"); bài có kéo sẽ nhận `experiment_material_unknown`. Đề xuất thêm `safety_scissors`.
- → pm: nới ngoại lệ "sơ đồ Trái Đất từ vũ trụ" của Discoverer #7 (SK-065 Quyết định 3, bộ mảnh chung không châu lục thật) sang Scientist #1 cho các sơ đồ trục nghiêng; bài mẫu đang viết brief theo ngoại lệ đó.
- → pm: tên VI bài 4 trong bảng `_topic.md` là "Vì sao có mùa? Trục Trái Đất nghiêng" (dài, hai câu); bài mẫu giữ đúng bảng. Muốn gọn "Vì sao có mùa?" thì sửa cả bảng, danh mục và bài một lượt.
- → pm: TEMPLATE thêm hai luật an toàn biên tập tự đề xuất ngoài Q3: không bước nào bảo bé nếm, ngửi hay ăn đồ thí nghiệm; không bước nào bảo bé chụp, quay, ghi âm hay gửi kết quả. Xác nhận hoặc bỏ.
- → designer: hình bài thật (sơ đồ đoạn 2–4, ba hình Dự đoán, bốn bước, bốn thẻ q1, bốn lựa chọn q2, năm q3, bốn q5, câu hỏi mở, sáu thẻ Chơi) theo brief; canvas đang dùng chữ mẫu cũ (đoạn 2, giải thích, câu mở): chữ thật đổi đôi chỗ ("Straight and slanted light" giữ; mục tiêu, bước, câu mẫu, ý chấm đổi), kiểm lại tràn khung iPhone khi bật VI.

## Kết quả designer lượt 2 (02/12)

Làm theo D4 (pm chốt) và câu hỏi dev "→ designer". Chỉ sửa trong `design/`; không commit, không chạy content-cli, xcodebuild. Canvas chưa publish.

### 1. Thư viện icon đồ dùng (`material_id`)
- **File app dùng:** `design/icons/materials/<material_id>.svg`, 45 file: đủ 44 id của `rules.json › scientist.authoring.home_experiment.material_ids` + **`scissors`** (kéo trẻ em đầu tròn: lưỡi ngắn, đầu tròn, quai đỏ son).
- **Nguồn vẽ:** `design/icons/make_materials.py` (sửa ở đây rồi chạy `python3 design/icons/make_materials.py`; script dừng nếu thiếu id nào của `rules.json` hoặc file có stroke/filter/opacity/chữ/gradient/clipPath/use).
- Khung 64 × 64, cùng luật icon chủ đề (`design/play-ui/journey-roadmap-spec.md` mục 8): chỉ `path`, `circle`, `ellipse`, `rect`, `g fill`, `transform`, `fill-rule="evenodd"`; lớp giấy từ dưới lên, không bóng trong file (app thêm `shadow.paper_1`). Màu token + màu tự nhiên dịu đã có ở icon chủ đề (băng `#CFDCD8`, thép `#B8C4C2`, lá `#6F8F3E`; không dùng lá tre `#3F7A33` vì màu đó chỉ để báo đúng). Không chữ, không số (đồng xu không mệnh giá). Đồ trắng (giấy, bông, đường, muối, bột) luôn có lớp giấy lõm dưới để tách khỏi nền điệp của ô.
- Mỗi file có comment: hình vẽ của designer Science Kids, credit "Science Kids", `changes: ["drawn"]`, không ảnh AI tạo sinh.
- Cỡ trên màn: iPhone ô 54 icon 48; iPad ô 112 icon 96 (artboard `Scientist-Experiment*` đã thay hình tạm bằng icon thư viện: `torch`, `squared_paper`, `pencil`, `ruler`). Đã kiểm còn nhận ra ở cỡ 28.
- **→ dev:** thêm `scissors` vào `material_ids` (pm 02/12 cho kéo; bước dùng kéo phải có `adult.*`). Nếu luật chữ cấm có so chữ "kéo" ở nhãn VI thì cần ngoại lệ. Đổi hay thêm id thì báo designer vẽ trước, `make_materials.py` sẽ báo thiếu.
- **→ ios-dev (đề xuất, designer không sửa `apps/ios`):** chép icon vào app như icon chủ đề: script mới `apps/ios/scripts/import-material-icons.sh`, sao `import-topic-icons.sh` với `src="design/icons/materials"`, `dst=".../Assets.xcassets/Art/Materials"`, tên image set `Material-<id>` (vector, `preserves-vector-representation`). Ô Đồ dùng vẽ `Image("Material-\(material_id)").resizable().scaledToFit()` + `.paperDropShadow(Tokens.Shadow.paper1)`, `accessibilityHidden` (nhãn là chữ trong ô). `material_id` không có asset (id mới chưa vẽ) thì ô giấy lõm trống, không vỡ bố cục, không icon dự phòng. Icon nằm trong app, không vào content pack (giống icon chủ đề); Android về sau nhập cùng thư mục thành VectorDrawable.
- **→ pm, content-editor (lưu ý nội dung, không chặn):** `peanut` là đồ dễ dị ứng, đề xuất chỉ dùng khi không có đồ thay thế và dòng `safety` nhắc dị ứng; `glass_jar` nên ghi "hoặc lọ nhựa" ở nhãn vì thuỷ tinh vỡ nằm trong danh sách cấm.

### 2. Tỉ lệ khung ảnh 5 chỗ hình mới (→ dev, `tools/content-cli/image-slots.json`)
Đo bằng Chrome headless trên 78 khối của 9 artboard SK-101 (khung ảnh thật sau khi trừ lề thẻ, đơn vị pt):

| Chỗ hình | iPhone 390 | iPad ngang 1180 | iPad dọc 820 | Tỉ lệ | Lệch xa nhất | Xuất (vẽ giấy cắt) | `max_factors` đề xuất |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `read_paragraph` | 322 × 150 (đoạn ngắn 322 × 170) | 424 × 400 | 736 × 540 (co tới 736 × 280 khi đoạn dài) | **3:2** | 1,43 (iPhone), 1,41 (iPad ngang), 1,75 (iPad dọc co nhỏ) | 1536 × 1024 | 1,4 |
| `read_choice` (Dừng lại nghĩ) | 84 × 56 | 120 × 80 | 120 × 80 | **3:2** | 1,0 | 768 × 512 | mặc định |
| `experiment_choice` (Dự đoán, Quan sát) | 84 × 56 | 207 × 150 (khi có Giải thích 207 × 110) | 221 × 150 | **3:2** | 1,25 | 768 × 512 | mặc định |
| `experiment_step` | 322 × 200 | 692 × 440 | 736 × 450 | **8:5** | 1,03 | 1536 × 960 | mặc định |
| `open_question` | 322 × 130 (trạng thái Câu mẫu ẩn hình) | 344 × 150 | 728 × 200 | **5:2** | 1,46 (iPad dọc) | 1600 × 640 | 1,6 |

- Ảnh thật (CC0/PD/CC BY) theo bản 1280 như pipeline hiện có là đủ; app phóng nhẹ trên iPad.
- `read_paragraph` thường là sơ đồ: đặt phần chính trong vùng 70 % giữa cả ngang lẫn dọc (khung iPhone cắt trên dưới, iPad ngang cắt hai bên). Trang Dừng lại nghĩ hiện lại ảnh đoạn trước ở 338 × 120 / 428 × 284 / 736 × 280 **dạng fit (không cắt)**, nền giấy sáng: ios-dev dùng `scaledToFit` ở chỗ này, không dùng `PictureFit`.
- `max_factors` đề xuất: `read_paragraph` 1,4 để cảnh báo ảnh vuông hoặc dọc cho sơ đồ (ảnh vuông lệch 1,5); `open_question` 1,6 để cảnh báo ảnh 4:3 (lệch 1,88). Ba chỗ còn lại theo `max_factor` 2,2 chung.
- Gợi ý JSON (dev quyết cách đặt): `"age_groups": { "scientist": { "ratios": { "read_paragraph": "3:2", "read_choice": "3:2", "experiment_choice": "3:2", "experiment_step": "8:5", "open_question": "5:2" }, "max_factors": { "read_paragraph": 1.4, "open_question": 1.6 } } }`, thêm cùng năm khoá vào `default` nếu các chỗ này chỉ Scientist dùng.

### 3. Canvas (đã sửa, chưa publish)
- Board mới `design/play-ui/project/Material-Icons.dc.html` (1440 × 1500, y = 41700, dưới mục SK-101): 45 icon ở cỡ ô iPad, hàng ô iPhone, hàng cỡ 28, luật vẽ; note `matIconsTitle`, `matIconsNote`. Sinh bằng `design/play-ui/ipad-gen/gen_s101_materials.py`.
- `gen_s101.py` sửa: ô Đồ dùng lấy icon thư viện; Dừng lại nghĩ có ảnh 3:2 ở mỗi lựa chọn (hàng iPhone 64 ảnh 84 × 56, iPad 88 ảnh 120 × 80) theo luật "mọi lựa chọn có hình"; ảnh lựa chọn thí nghiệm iPhone thành đúng 84 × 56; note `sk101Read`, `sk101Experiment` cập nhật. Đã chạy lại: 9 file `Scientist-{Read,Experiment,OpenResponse}*.dc.html` ghi lại.
- Kiểm: `canvas.json` parse được, 117 board = 117 `order`, mọi board có file. Dò tràn khung 78 khối + board icon: không phần tử nào ra ngoài khung (chỉ có Mặt Trời của sơ đồ xích đạo cố ý nằm ngoài viewBox, bị khung ảnh cắt, như cũ); trang Dừng lại nghĩ iPhone bật VI vẫn vừa 844.
- File đã đổi: `design/icons/make_materials.py` (mới), `design/icons/materials/*.svg` (45, mới), `design/play-ui/ipad-gen/gen_s101.py`, `design/play-ui/ipad-gen/gen_s101_materials.py` (mới), `design/play-ui/ipad-gen/README.md`, `design/play-ui/project/Material-Icons.dc.html` (mới), 9 file `design/play-ui/project/Scientist-{Read,Experiment,OpenResponse}*.dc.html`, `design/play-ui/project/canvas.json`.

### Còn chưa chắc
- Icon ở cỡ 48 trên iPhone mới kiểm bằng Chrome; ios-dev xem lại trên iPhone 16 sau khi import (nhất là `paper`, `cotton_wool`, `sugar`: đồ trắng trên nền điệp).
- `vinegar` và `oil` cùng dạng chai, phân biệt bằng dáng (bụng tròn nút gỗ / chai cao có giọt dầu) và màu; nhãn chữ trong ô vẫn là chính.

## Kết quả ios-dev (02/12)

Chỉ code + `build-for-testing`; **không chạy `xcodebuild test`** (tester chạy). Không commit. Xem nhanh trên một simulator iPhone 16 (tắt tiếng: `SK_MUTE_AUDIO=1` + `-SKMuteAudio YES`, VOLUME_DOWN ×20 sau khi boot), đã tắt máy. `npm test` trong `packages/design-tokens`: 10/10 (Tokens.swift đã có 15 token SK-101).

**Đã làm theo việc được giao**
1. **Model** (`ContentModel/ScientistBlocks.swift`): `ReadPassage`, `ReadParagraph` (`terms` UTF-16 → `ReadTerm.range: NSRange`; `validTerms` bỏ vị trí ra ngoài/chồng nhau, không crash), `StopAndThink`, `PictureChoice`, `HomeExperiment`, `ExperimentMaterial`, `ExperimentStep`, `ChoicePrompt`, `OpenResponse`, `OpenPoint`. `LearnBlock.readPassage`; `Lesson.experiment?`, `Lesson.openResponse?` đọc lỏng: sai `type` hay hình dạng lạ → bỏ, ghi `skipped` (`/experiment`, `/open_response`), bài vẫn mở. `read_passage` hỏng → block lạ (bỏ, log). Decode được `fixtures/variants/scientist-blocks.json`, round-trip giữ nguyên. **XP**: `XPRules.openResponse` (`xp_open_response`) và `XPRules.experiment` (`xp_experiment`), thiếu khoá = 0; `XPAward` thêm hai phần; `computeLessonXP(score:gameCompleted:openResponse:experimentDone:rules:)` trả `Result` với lỗi `invalid_open_response` đúng như `reference-engine.mjs`. Harness Swift thêm bộ `lesson-xp` (tối thiểu 10 case); `lesson-score-012` chạy với `scoreLesson` có sẵn.
2. **LessonPlayer**: bước mới `.experiment` (sau Chơi), `.openResponse` (sau câu 6, trước Tổng kết); ô header `Phase.read`, `.experiment` → Khởi động · Đọc · Chơi · Thí nghiệm · Quiz (không Chơi / không thí nghiệm thì bớt ô; fixture không có Chơi nên 4 ô). Màn: `ScientistReadStep` (thẻ sổ "Đoạn n/N", ảnh, đoạn EN + loa, phụ đề VI theo nút VI ở header, Did you know?, trang Dừng lại nghĩ riêng, trang Từ vựng cuối, chỉ báo thanh + ô thoi), `ReadingText` (UITextView TextKit 1: từ in đậm nền giấy lõm, vàng hoè khi mở; mỗi từ là link → rotor Liên kết; vùng chạm nới tới giữa khoảng cách dòng trên/dưới + 6pt hai bên, không chồng từ khác), mẩu giấy từ trượt lên ở đáy (`rise`, chạm ngoài đóng, `isModal`); `ScientistExperimentStep` (Chuẩn bị với ô "Em làm cùng người lớn" bắt buộc, không nhớ; Dự đoán; Làm bước n/N + nhãn người lớn; Quan sát + "Em đã đoán" → Giải thích; "Làm sau" ở 3 chặng đầu sang thẳng Quiz); `ScientistOpenResponseStep` (bộ đếm 6 ô + tròn vàng hoè, gợi ý nghĩ, thẻ gấp góc "Nói to…", "Xem câu trả lời mẫu", ý tự đánh dấu, chip +XP, "Tiếp" bấm được với 0 ý; không ô nhập chữ). Tổng kết trang 2 có dòng "Câu hỏi mở: em nghĩ tới x/y ý". Danh sách bài có nhãn "Thí nghiệm để dành" (`SavedExperimentStore`, file `saved_experiments.json` cạnh attempts, chỉ trên máy, xoá khi tới Giải thích).
   Lưu trên máy (`AttemptProgress`, khoá tuỳ chọn): `experiment_done`, `open_response_revealed`, `open_response_points` (số). Không lưu lựa chọn Dự đoán/Quan sát/Dừng lại nghĩ, ô người lớn, khoá ý; không chữ/ảnh/âm của bé; không gửi server (`AttemptRecord` chỉ có `xp` tổng, như cũ). Sao chỉ từ 6 câu quiz.
3. **iPad**: cùng màn, `LayoutMetrics.ipadZones`: Đọc ngang = thẻ cột ≤ 640 + ảnh phải cao 420; dọc = ảnh trên + thẻ; Thí nghiệm lựa chọn thành thẻ một hàng (ảnh 150), ảnh bước 460/470; Câu hỏi mở hai vùng (câu hỏi + gợi ý | ô giấy lõm giữ chỗ → câu mẫu), dòng phản hồi số ý. Nút chính góc dưới phải (360, mũi tên 200), "Làm sau" 180. **Giảm chuyển động**: chuyển trang/chặng không động (transition `.identity`), `rise`/`stamp`/`pop` qua `.motion` (tự tắt). **VoiceOver**: nhãn theo mục "VoiceOver (nhãn chính)" của designer (Về danh sách bài, Phụ đề tiếng Việt (toggle), Bước n trên N: Đọc, Đoạn n trên N, Dừng lại nghĩ sau đoạn n, Chọn nhanh không chấm điểm / Đã chọn, Em làm cùng người lớn. Bắt buộc (toggle), Làm sau. Bỏ qua thí nghiệm, không mất sao, Bước n trên N, Xong bước n sang bước n+1, Câu mở sau 6 câu Quiz, Các ý của câu trả lời mẫu (toggle Đã đánh dấu), Cộng 10 XP vì em đã suy nghĩ, Tiếp sang Tổng kết). 79 chuỗi mới trong `Localizable.xcstrings` EN + VI.
4. **`min_app_version` = 0.4.0: xác nhận.** App này vẽ được cả ba block; đã nâng `MARKETING_VERSION` 0.3.0 → **0.4.0** (`Config/Base.xcconfig`, `InfoPlistTests` theo), vì `ContentPack` từ chối chủ đề có `min_app_version` cao hơn bản app. → dev: giữ `BLOCK_FIRST_APP_VERSION` 0.4.0, build gói Scientist với `--min-app-version 0.4.0`.
5. **UI test** `ScienceKidsUITests/SK101ScientistUITests` (2 test, qua `SKApp.make()` tắt tiếng) trên bài test `apps/ios/TestContent/scientist/fixture-scientist-blocks/` (= fixture `scientist-blocks.json` làm chủ đề Scientist, id `…010101`, mở bằng `-SKContentFolder` + `-SKOpenLesson`): (a) Khởi động → Đọc (link từ, mẩu giấy, VI, Dừng lại nghĩ "Chosen", Từ vựng) → Thí nghiệm nút xám → tick → "Làm sau" → Quiz 6 → Câu mở (xem mẫu, đánh 1 ý) → Tổng kết (dòng 1/2) → Thưởng; (b) Thí nghiệm đi hết (dự đoán, 3 bước, quan sát, Giải thích, không còn "Làm sau") → Quiz → Câu mở 0 ý → Tổng kết (0/2) → Thưởng. Unit test mới: `ContentModelTests/ScientistBlocksTests` (6), `LessonPlayerTests/ScientistSessionTests` (8: ô header, XP nỗ lực, Làm sau, mở lại từ Chuẩn bị, file progress không có khoá lựa chọn, khoá rules, mã bước).
6. `LessonCoversTests` `noi-song-tren-trai-dat` bài 1: `b9e362a87a94` → **`03cb461e6a2a`**; đã kiểm trên `content/.build/pack` (`topics/60baa168…/cd6743c0044e/pack.json`: ứng viên đầu bài 1 là `03cb461e6a2a…`, file `assets/03cb461e6a2a75230c….jpg` có; bài 8 vẫn ra `119cde94537b`).
7. `OnboardingUITests/testEveryGroupAndAnUnwrittenTopic`: ở tab Scientist mở `new-moving-earth` (kiểm syllabus chưa soạn), `topic.progress` = "Sắp có", có `topic.lesson.soon.1`, về Home.

**Quyết định đã ghi (ios-dev, chế độ tự chạy)**
1. Đoạn đọc vẽ bằng `UITextView` (không phải SwiftUI `Text`) vì chỉ TextKit cho vị trí từ để nới vùng chạm (D7) và cho rotor Liên kết sẵn. Link VoiceOver đọc chính từ ("energy, link"), chưa đọc được "…, từ vựng. Chạm để xem nghĩa" (UIKit không cho nhãn riêng từng link); thẻ đoạn có nhãn "Đoạn n trên N".
2. Bài có `read_passage` thì bước Học là Đọc; `explore_groups` trong cùng bài (fixture có) không hiện; Đọc không tự đọc (bé đọc, loa đọc khi chạm), không có cổng nghe SK-070.
3. Đoạn đọc luôn EN là dòng chính (vị trí từ in đậm tính trên `text.en`), VI là phụ đề; nút VI mặc định tắt, bật sẵn khi hồ sơ "Tiếng Việt". Các dòng khác của ba màn theo `languageMode.sentence` như Discoverer.
4. Thí nghiệm: Dự đoán và Quan sát phải chọn một mới đi tiếp (nút xám, như canvas Quan sát); trạng thái chặng chỉ trong bộ nhớ, mở lại bài vào lại Chuẩn bị. XP thí nghiệm cộng khi chọn Quan sát (= lúc hiện Giải thích), kể cả khi sau đó thoát trước Quiz.
5. Câu mở: XP khi chạm "Xem câu trả lời mẫu"; số ý lưu trong progress nhưng khi mở lại bài giữa chừng thì dấu ý không khôi phục (chỉ có số, không có khoá) → số đặt lại 0 cùng với dấu.
6. "Thí nghiệm để dành" chỉ là nhãn trên thẻ bài (D5); chạm thẻ mở bài như thường (bài đã xong thì làm lại từ đầu), chưa có lối vào thẳng thí nghiệm.
7. `LessonCovers` thêm ảnh các đoạn `read_passage` làm ứng viên thumbnail (sau `explore_groups`/`sentence_card`). → designer: `design/play-ui/export/topic-thumbs/check-coverage.py` chưa có luật này; gói hiện chưa có bài Scientist nên chưa lệch.

**File sửa** (`apps/ios/`): mới `Packages/SKKit/Sources/ContentModel/ScientistBlocks.swift`, `Sources/LessonPlayer/ScientistSession.swift`, `Sources/LessonPlayer/Views/{ScientistParts,ScientistReadStep,ReadingText,ScientistExperimentStep,ScientistOpenResponseStep}.swift`, `Tests/ContentModelTests/ScientistBlocksTests.swift`, `Tests/LessonPlayerTests/ScientistSessionTests.swift`, `ScienceKidsUITests/SK101ScientistUITests.swift`, `TestContent/scientist/fixture-scientist-blocks/{topic.json,01-fixture-scientist-blocks-lesson.json}`. Sửa: `ContentModel/{Blocks,Lesson}.swift`, `ContentKit/LessonCovers.swift`, `LessonEngine/{Rules,XP}.swift`, `LessonPlayer/{AttemptStore,LessonSession,LessonSpeech,LessonPlayerView}.swift`, `LessonPlayer/Views/{IPadParts,PictureBookParts,RecapStep}.swift`, `Tests/LessonEngineTests/{VectorHarness,VectorTests}.swift`, `Tests/LessonPlayerTests/{LessonSpeechTests,QuizWaveOneTests}.swift` (switch thêm bước mới), `Tests/ContentKitTests/LessonCoversTests.swift`, `ScienceKids/Topic/TopicScreen.swift`, `ScienceKids/Resources/Localizable.xcstrings`, `ScienceKidsTests/InfoPlistTests.swift`, `ScienceKidsUITests/OnboardingUITests.swift`, `Config/Base.xcconfig`. (`Generated/Tokens.swift`, `TokensExportTests.swift` đã có thay đổi token SK-101 từ trước, không sửa thêm.)

**Build**: `xcodegen generate` (có file UI test mới) rồi `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator'` → **TEST BUILD SUCCEEDED**, 0 lỗi, 3 cảnh báo cũ (appintents). Swap trước build ~13,8–15,7/16 GB.

**Lệnh cho tester** (sửa ở vòng 2: `-only-testing:` phải là **tên suite** `@Suite struct …`/`class …`, không phải tên file; định danh sai thì xcodebuild lặng lẽ chạy 0 test) — xem mục "ios-dev vòng 2 (02/12)" bên dưới.

**Chưa kiểm / chưa chắc**
- Chưa xem bằng mắt (không boot simulator lượt này): ba chỗ designer ghi "sát" (Giải thích bật VI dư 8, Câu mẫu bật VI dư 2, đoạn 5 ảnh 108) cần tester chụp iPhone 16 so artboard; icon đồ trắng (`paper`, `cotton_wool`, `sugar`) trên nền ô lõm.
- Tag fact phủ trên hàng tab: vùng chạm 48 lấn ~11 pt xuống đầu thân thẻ (đệm thẻ 16, không đè chữ) — cần nhìn thực tế.
- iPad ngang: thẻ Đọc vẫn `containerWidth × 0,55` (≤ 640); danh sách bước xem trước ở Chuẩn bị/Làm iPad vẫn chưa làm.
- VoiceOver link từ in đậm vẫn đọc "…, link" (nợ pm (h)).

## Kiểm tester (02/12) — CHƯA ĐẠT: 1 lỗi chặn (3 UI test đỏ trên cả hai máy), chưa commit

Một lượt mỗi máy, một simulator một lúc: iPhone 16 (iOS 18.3) trước, `xcrun simctl shutdown all`, rồi iPad Air 11-inch (M3) `9AE0EA6E`, tắt máy khi xong. `sysctl vm.swapusage` trống: **903 MB** đầu lượt (< 1 GB → **chỉ bộ thu hẹp**), 930 MB trước lượt iPhone, 1.646 MB trước lượt iPad, 687 MB cuối. Tắt tiếng bằng cờ SK-113 trong `SKApp.make()` (không có tool simulator để bấm VOLUME_DOWN ×20). Không chạy `build`/`tts`.

### 1. Nội dung, schema, vector (số thật)
| Lệnh | Kết quả |
| --- | --- |
| `packages/content-schema` → `npm test` | **225 pass / 0 fail** |
| `tools/content-cli` → `npm test` | **625 pass / 0 fail** (51 s) |
| `packages/design-tokens` → `npm test` | **10 pass / 0 fail** (Tokens.swift đã xuất lại) |
| `node test-vectors/tools/check-vectors.mjs` | OK **11 file, 236 case**, 0 lỗi hình dạng |
| `node test-vectors/tools/run-reference.mjs` | **236/236 khớp**, `lesson-xp 14/14`, `lesson-score 12/12` |
| `node tools/content-cli/src/cli.ts validate content` | `173 file markdown (30 topic, 143 bài) · **0 lỗi** · 432 cảnh báo`, dòng danh mục `(3 nhóm, 33 chủ đề, 228 bài; 132 bài có lesson_id)` |
| `… validate content/scientist --min-app-version 0.4.0` | `10 file (9 topic, 1 bài) · **0 lỗi** · 20 cảnh báo` (`md_needs_check` 10, `topic_format_unused` 9, `topic_last_not_capstone` 1); **0** mã SK-101, **0** `alt_words_en`, **0** `topic_route_missing`, **0** `image_reused`, **0** `format_not_rendered` |
| `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` | **exit 0 · OK** — 29.962 file khớp manifest, `"brief"` 0 ở 22 pack.json, audio thiếu 0, en 13.566 / vi 13.917, **2.457 ảnh kiểm JPEG + credit + giấy phép: lỗi 0**; chủ đề Scientist `fb0b4266…` 304 chỗ dùng / 294 hash. Manifest `content_version` **2159434a3473**, mọi chủ đề `min_app_version 0.4.0` |

- **Bật/tắt từng mã validate mới: 17/17 mã có ca báo** trong `tools/content-cli/test/scientist.test.ts` (`NEW_CODES` dòng 32–36, bảng `cases` dòng 211–257, cộng ba test riêng `experiment_topic_count`, `lesson_block_age_group`, hình). **Ca sạch: 17/17** — chủ yếu qua một ca chung "bài mẫu sạch" (dòng 196, `codes(issues) == []`); ca sạch **sát ngưỡng riêng** chỉ có 5: 300/280 ký tự, `glass_jar` ghi nhựa + `scissors`, "xăng-ti-mét", `experiment_topic_count` 1/3 và 2/4. Góp ý ở mục 5.
- Vector tester rà tay: `lesson-xp` 14 case lấy XP từ `rules` (case 006 thiếu `xp_open_response` → 0, 010 `xp_open_response` 15 → 15, 014 thiếu `xp_experiment` → 0; 012 "Làm sau" → 0), **không case nào đổi sao**; `lesson-score-012` gửi 7 kết quả vào `quiz_results` → `invalid_results` (sao vẫn chỉ tính trên 6 câu). `content/rules.json › scientist`: `xp_open_response` 10, `xp_experiment` 10.

### 2. Canvas
`design/play-ui/project/canvas.json` parse được: **117 board = 117 `order`**, mọi board có file trên đĩa. Đủ 9 artboard Scientist (`Scientist-{Read,Experiment,OpenResponse}` × iPhone / iPad-Portrait / iPad-Landscape) + `Material-Icons.dc.html`.

### 3. Không lưu chữ/ảnh/âm của bé — ĐẠT
- `AttemptProgress` (`apps/ios/.../LessonPlayer/AttemptStore.swift:54–106`) chỉ thêm `experiment_done` (Bool?), `open_response_revealed` (Bool?), `open_response_points` (Int?). `AttemptRecord` (gửi server) **không có** khoá nào của ba block mới. `SavedExperimentStore` (`ScientistSession.swift:204`) chỉ lưu UUID hồ sơ ↔ UUID bài.
- Schema: `ReadPassage`, `HomeExperiment`, `OpenResponse` đều `unevaluatedProperties: false`, các `$defs` con `additionalProperties: false` → không lọt trường lạ. Không có `TextField`/`TextEditor`/`AVAudioRecorder`/`UIImagePicker`/`PhotosPicker` trong `LessonPlayer/` và `ContentModel/ScientistBlocks.swift`.
- Giấy phép ảnh bài mẫu (`content/images/scientist/he-mat-troi-va-trong-luc/vi-sao-co-mua.json`, 60 chỗ): 39 hình tự vẽ, 13 `same_as`, 8 ảnh thật = PD 3 · CC0 2 · CC BY 2.0 2 · CC BY 3.0 1; không ảnh AI.

### 4. iOS (số thật)
**iPhone 16, một lượt, bộ thu hẹp theo lệnh của ios-dev:** `** TEST FAILED **`
- swift-testing **70 test pass / 0 fail**: `InfoPlistTests` + `MaterialIconTests` 14 · `TokensExportTests` 9 · `SyllabusTests` 6 · `ContentPackTests` + `JourneyTests` + `LessonCoversTests` 30 · `ArrangePackTests` + `ScientistSessionTests` 11.
- XCTest UI: `Executed 4 tests, with 3 failures` — `OnboardingUITests/testEveryGroupAndAnUnwrittenTopic` pass (31,6 s), **`SK101ScientistUITests` 3/3 fail** (64,0 s).
- **Hai định danh trong lệnh không khớp suite nào nên lặng lẽ chạy 0 test:** `-only-testing:LessonEngineTests/VectorTests` (suite thật là `SharedVectors`, `HarnessSelfCheck`) và `-only-testing:ScienceKidsTests/OnboardingTests` (suite thật là `OnboardingModelTests`, `AppModelTests`, `BundledContentTests`, `ContentTextTests`, `ArtTests`). Tester chạy bù hai bộ **chưa từng chạy** này, mỗi bộ một lượt: `-only-testing:LessonEngineTests` → **36 test pass**, log có `vectors lesson-xp: 14/14 pass` và `vectors all: 195/195 pass`; 5 suite của `OnboardingTests.swift` → **32 test pass**.
- Bộ `key-point-pictures` (14 case, `LessonPlayerTests/KeyPointPicturesVectorTests`) và `warmup-selection` nằm ngoài bộ thu hẹp → **chưa chạy lượt này** (41 case vector Swift chưa kiểm; đáng quan tâm vì SK-101 đổi `recapGroups`).

**iPad Air 11-inch (M3), một lượt:** `** TEST FAILED **` — `ScientistSessionTests` **10 test pass**, `SK101ScientistUITests` `Executed 3 tests, with 3 failures` (89,1 s), cùng hai nguyên nhân như iPhone.

**Ảnh chụp được** (`TEST_RUNNER_SK_SHOT_DIR`): chỉ `sk101-01-read-p1`, `sk101-02-read-word`, `sk101-30-topic` trên mỗi máy — test dừng trước Thí nghiệm, Câu mở, Tổng kết, Thưởng. Màn Đọc khớp artboard ở phần dựng được: thẻ sổ có tab "PARAGRAPH 1/3", ảnh trên, chữ EN 17 với từ in đậm nền giấy lõm, chạm từ → từ tô vàng hoè + mẩu giấy trượt lên (từ, nghĩa VI, định nghĩa EN, nút Đóng), hàng đáy = chỉ báo đoạn (ô thoi cho Dừng lại nghĩ) + nút chính đỏ son; iPad dọc: header 4 ô có nhãn (Warm-up · Read · Experiment · Quiz), ảnh trên, thẻ chữ dưới, nút góc dưới phải. Vùng chạm đo từ cây AX của iPhone: `lesson.back` 56×56, `lesson.scientist.vi` 56×56, `lesson.experiment.adult` 353×75, `lesson.experiment.later` 76×56, `lesson.experiment.next` 213×65 — **đều ≥ 48**.

### 5. Lỗi
**Lỗi chặn 1 → ios-dev · `apps/ios/ScienceKidsUITests/SK101ScientistUITests.swift:51, 108, 171` (và `LessonFixture.swift:325–328`)**
- Bước tái hiện: `xcodebuild test … -only-testing:ScienceKidsUITests/SK101ScientistUITests` trên iPhone 16 **hoặc** iPad Air.
- Mong đợi: 3 test xanh, bài mẫu đi trọn tới Thưởng (tiêu chí nghiệm thu dòng 4).
- Thực tế: 3/3 đỏ trên cả hai máy.
  - `testExperimentAllTheWay` dòng 108: `failed - no button lesson.experiment.adult after 5 s; on screen: buttons ["lesson.back", "lesson.experiment.later", "lesson.experiment.next"]`.
  - `testReadThenLaterThenOpenQuestion` dòng 51 và `testSampleLessonFromTheMap` dòng 171: `Failed to tap "lesson.scientist.vi" Button: No matches found`.
- Nguyên nhân (đã xác minh bằng `xcresulttool export attachments` → "App UI hierarchy"): hai phần tử **có mặt nhưng là `Switch`**, không phải `Button`, vì `.accessibilityAddTraits(.isToggle)` (`LessonPlayer/Views/ScientistParts.swift:154` cho VI, `:361` cho hàng checkbox) khiến XCUI xếp loại phần tử là Switch:
  `Switch, …, identifier: 'lesson.scientist.vi', label: 'Vietnamese subtitles', value: 0`
  `Switch, …, identifier: 'lesson.experiment.adult', label: 'I am doing this with a grown-up. Required', value: Not ticked`
  Test lại hỏi `app.buttons[identifier]` (`A2Lesson.tap`, `LessonFixture.swift:326`). **Lỗi ở test, không phải ở app** — trait toggle là đúng theo spec VoiceOver của designer; tester không sửa file của ios-dev. Đề xuất: truy vấn `app.switches[...]` (như `GalleryUITests.swift:154`) hoặc `app.descendants(matching: .any).matching(identifier:)`.
- Hệ quả: tiêu chí "bài mẫu đi trọn tới Thưởng trên iPhone 16 và iPad" **chưa chứng minh được**; **chưa commit** (SK-100b đi chung commit theo pm chốt lượt 3 (c)).

**Lỗi không chặn**
1. → ios-dev · `LessonPlayer/Views/ScientistReadStep.swift:108`: nhánh iPad dùng `LearnFactNote` nên tag fact đọc chuỗi cũ `lesson.learn.fact_tag` = "Bé có biết?", trong khi iPhone dùng `lesson.read.fact_tag` = "Em có biết?" (pm chốt lượt 3 (a) đã cho nợ; ghi lại để đừng quên).
2. → ios-dev, designer: "Làm sau" trên iPhone rộng **76 pt**, canvas ghi 128 (`Kết quả designer` mục Bố cục). Cao 56 nên vẫn đạt vùng chạm; xem lại có cố ý không.
3. → tester (lượt sau): góp ý thêm ca sạch **sát ngưỡng** cho `read_paragraph_words` (đúng 55 từ), `read_words_total` (đúng 150 và 250), `open_response_words` (15 / 40), `read_stop_words` (15 / 6), `experiment_words` (12 / 22 / 45), `experiment_material_count` (đúng 4) — hiện chỉ có ca sạch chung, một lỗi "off-by-one" theo chiều nới lỏng sẽ không bị bắt.
4. → ios-dev: mục "Lệnh cho tester" trong ticket dùng tên **file** test thay cho tên **suite** (`VectorTests`, `OnboardingTests`), nên 68 test im lặng không chạy; sửa lệnh trong ticket để lượt sau không hiểu nhầm là đã kiểm.

### 6. Chưa kiểm
- Màn **Thí nghiệm** (Chuẩn bị → Dự đoán → Làm → Quan sát → Giải thích), **Câu hỏi mở**, Dừng lại nghĩ, trang Từ vựng, Tổng kết, Thưởng: **chưa xem bằng mắt** trên cả hai máy (test dừng ở lỗi chặn 1). Ba chỗ designer ghi "sát" (Giải thích bật VI dư 8 px, Câu mẫu bật VI dư 2 px, đoạn 5 ảnh 108) **chưa đo trên máy**; icon đồ trắng (`paper`, `cotton_wool`, `sugar`) chưa nhìn ở cỡ 48.
- Bật phụ đề VI chưa chạy được lần nào (nút VI là chỗ test đỏ) → chưa kiểm tràn khung khi bật VI trên máy thật.
- Mẩu nghĩa từ trên fixture **không thấy nút loa** (artboard có); chưa chắc vì bài fixture không có clip audio — kiểm lại khi chạy bài mẫu thật.
- 41 case vector Swift (`key-point-pictures`, `warmup-selection`) không nằm trong bộ thu hẹp.
- VoiceOver, Giảm chuyển động, iPad ngang: chưa kiểm (ngoài bộ lệnh được giao, và máy chỉ chạy dọc).

## ios-dev vòng 2 (02/12)

Chỉ code + `build-for-testing` iPhone 16; không `xcodebuild test`, không boot simulator, không content-cli, không commit. Swap trước build: dùng 15.000 / 16.384 MB, trống **1.383 MB**; không có xcodebuild/content-cli khác chạy, không máy nào đang bật.

**Đã sửa**
1. **Lỗi chặn (UI test hỏi `buttons` cho phần tử là `Switch`).** Thêm `A2Lesson.toggle(app, id)` (`LessonFixture.swift`, truy `app.switches[id]`, chung đường chờ/cuộn/tap với `A2Lesson.tap`); `screenNow` in thêm `switches [...]` khi có. `SK101ScientistUITests`: `lesson.scientist.vi` (dòng 51, 173), `lesson.experiment.adult` (76, 110, 226), `lesson.open.point.<key>` (288, cả `value` đọc qua `app.switches`) → `toggle`. Đọc code view rà cả đường tới Thưởng: ba chỗ trên là **mọi** phần tử `.isToggle` (`ScientistParts.swift` `viButton` và `ScientistCheckRow`); lựa chọn Dừng lại nghĩ / Dự đoán / Quan sát là `PictureChoiceButton` (Button, value "Chosen"), tag fact chỉ `.isSelected` (vẫn Button), `lesson.experiment.later/next`, `lesson.open.reveal/next`, `lesson.recap.next/to_reward`, `lesson.arrange.card.*` đều Button → giữ `buttons`. Thêm kiểm `value == "Ticked"` sau khi đánh dấu ô người lớn.
2. **Nhãn fact iPad Scientist → "Em có biết?".** `LearnFactNote` thêm `scientist: Bool = false`; `ScientistReadStep` truyền `true` → tag dùng `lesson.read.fact_tag` (VI "Em có biết?"), nhãn VoiceOver dùng chuỗi mới `lesson.read.fact_a11y %@` ("Did you know? %@" / "Em có biết? %@"). Explorer/Discoverer giữ `lesson.learn.*` ("Bé có biết?"). Định danh `lesson.learn.fact` không đổi (test iPad vẫn tìm được).
3. **"Làm sau" theo canvas.** Nguyên nhân 76: khung 128 đã có (`ScientistMetrics.laterWidth`) nhưng mặt nút `.secondary` của `TwoLayerButton` ôm chữ, nên chỉ vẽ 76 ở giữa ô 128. Sửa trong `ScientistMainButton`: nhãn vai `.secondary` `.frame(maxWidth: .infinity)` → mặt nút rộng đủ ô (iPhone **128**, iPad **180**), chữ canh giữa. Vừa hàng: iPhone 16 hàng 353 = 128 + 12 + 213 (nút chính vẫn 213 như tester đo, vì ô 128 đã chiếm chỗ từ trước); iPhone 16e (hàng ~343) nút chính ~203, nhãn dài co tới 0,6 như cũ. Không vẽ icon đồng hồ của canvas (chưa có `PaperIcon` cho nó; → designer nếu muốn thêm). Cao giữ 56 (canvas 60, vùng chạm đạt).
4. **Lệnh test** dùng tên suite thật (đã grep `@Suite` từng file) — bên dưới.
5. **Ảnh đính kèm.** `shot()` vốn đã gắn `XCTAttachment` `lifetime = .keepAlways` cho mọi ảnh (và ghi PNG nếu có `SK_SHOT_DIR`); vòng này thêm 2 ảnh: `sk101-19-experiment-prepare` (Chuẩn bị trong `testExperimentAllTheWay`), `sk101-08b-open-sample` (Câu mở vừa mở câu mẫu, trước khi đánh dấu ý). Ảnh theo yêu cầu: Đọc bật VI `sk101-03-read-vi`, `sk101-31-sample-p1-vi`; Thí nghiệm Chuẩn bị `sk101-06-experiment-prepare`, `sk101-19-…`, `sk101-36-sample-prepare`; Giải thích `sk101-22-experiment-explain`, `sk101-37-sample-explain`; Câu mở câu mẫu `sk101-08b-open-sample`, `sk101-09-open-answer-{0,1,2}`; Tổng kết `sk101-10-recap`, `sk101-38-sample-recap`. Lấy: `xcrun xcresulttool export attachments --path <.xcresult> --output-path <thư mục>`.

**Build:** không có file mới nên không chạy lại `xcodegen`. `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -quiet` → **exit 0, 0 lỗi**, không cảnh báo mới ở file đã sửa.

**Lệnh cho tester** (trong `apps/ios`; một lượt mỗi máy; thêm `-resultBundlePath <đường>.xcresult` để lấy ảnh):
- iPhone 16:
  `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -only-testing:LessonEngineTests/SharedVectors -only-testing:LessonEngineTests/HarnessSelfCheck -only-testing:ContentModelTests/SyllabusTests -only-testing:ContentKitTests/JourneyTests -only-testing:ContentKitTests/ContentPackTests -only-testing:LessonPlayerTests/ScientistSessionTests -only-testing:LessonPlayerTests/ArrangePackTests -only-testing:LessonPlayerTests/KeyPointPicturesVectorTests -only-testing:LessonPlayerTests/KeyPointPicturesTests -only-testing:LessonPlayerTests/RecapTests -only-testing:ScienceKidsTests/MaterialIconTests -only-testing:ScienceKidsTests/OnboardingModelTests -only-testing:ScienceKidsTests/AppModelTests -only-testing:ScienceKidsTests/BundledContentTests -only-testing:ScienceKidsTests/ContentTextTests -only-testing:ScienceKidsTests/ArtTests -only-testing:ScienceKidsUITests/SK101ScientistUITests -resultBundlePath /tmp/sk101-iphone16.xcresult`
- Sau đó iPad Air 11-inch (M3), dọc:
  `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=9AE0EA6E-068C-40C2-A486-B2E8B0C95E5F' -only-testing:ScienceKidsUITests/SK101ScientistUITests -only-testing:LessonPlayerTests/ScientistSessionTests -resultBundlePath /tmp/sk101-ipad-air.xcresult`
- Trong log: `vectors lesson-xp: 14/14 pass`, `vectors all: 195/195 pass` (`SharedVectors`), `KeyPointPicturesVectorTests` 14 case.
- **`warmup-selection`: app không có harness Swift** cho vector này (grep `apps/ios` không có chỗ nào đọc `warmup-selection.json`; `select_warmup` chạy ở server, `get_warmup_items`), nên không có `-only-testing:` nào; vector được kiểm bằng `node packages/content-schema/test-vectors/tools/run-reference.mjs`. `recapGroups` đổi ở SK-101 không đụng chọn câu khởi động; phần recap được phủ bởi `KeyPointPicturesVectorTests`, `KeyPointPicturesTests`, `RecapTests`, `ScientistSessionTests`.

**Chưa kiểm:** chưa chạy test nào vòng này (theo lệnh). Đường sau Thí nghiệm (Quiz → Câu mở → Tổng kết → Thưởng) của 3 UI test mới chỉ rà bằng đọc code, chưa chạy lần nào; "Làm sau" 128 và tag iPad "Em có biết?" chưa nhìn trên máy.

## Kiểm tester vòng 2 (02/12) — CHƯA ĐẠT: 2 lỗi chặn (2 test đỏ), chưa commit

Một lượt mỗi máy, một simulator một lúc, đúng lệnh ở mục "ios-dev vòng 2": iPhone 16 (iOS 18.3) trước, `xcrun simctl shutdown all`, rồi iPad Air 11-inch (M3) `9AE0EA6E`, tắt máy khi xong (`simctl list devices booted` trống). `sysctl vm.swapusage` trống: **1.567 MB** trước lượt iPhone, **1.167 MB** giữa hai lượt, **911 MB** cuối. Tắt tiếng bằng cờ SK-113 trong `SKApp.make()` (phiên này không có tool simulator để bấm VOLUME_DOWN ×20). Không chạy `build`/`tts`, không `content-cli`.
Phần vòng 1 đã đạt (npm test ×3, check-vectors/run-reference, `validate`, `check-pack`, canvas, rà lưu dữ liệu) **không chạy lại**: mtime mọi file ngoài `apps/ios` đều ≤ 11:13 (trước lượt 1), chỉ `docs/backlog/SK-100*`, `SK-101*` đổi sau đó.

### 1. iOS (số thật)
**iPhone 16, một lượt:** `** TEST FAILED **` (exit 65)
- swift-testing: **90 test, 89 pass / 1 fail** — `ScienceKidsTests` 33 (MaterialIcon, OnboardingModel, AppModel, BundledContent, ContentText, Art) · `SyllabusTests` 6 · `LessonEngineTests` 5 (`SharedVectors`, `HarnessSelfCheck`) · `ContentKitTests` 23 (`ContentPackTests`, `JourneyTests`) · `LessonPlayerTests` 23 (`ArrangePackTests`, `KeyPointPicturesVectorTests`, `RecapTests`, `ScientistSessionTests` xanh; **`KeyPointPicturesTests` đỏ**).
- Log có `vectors lesson-xp: 14/14 pass · confirmed 14/14` (dòng 2530) và `vectors all: 195/195 pass · confirmed 142/142 · proposed 53/53` (2542), cộng `vectors with default_rules.pass_threshold 4/6: 195/195 pass`. `KeyPointPicturesVectorTests` (14 case) nay đã chạy — hết nợ vòng 1; `warmup-selection` đúng là không có harness Swift (nhận giải thích của ios-dev).
- XCTest UI: `Executed 3 tests, with 1 failure` (193,1 s) — `testReadThenLaterThenOpenQuestion` và `testExperimentAllTheWay` **xanh, đi tới Thưởng**; `testSampleLessonFromTheMap` **đỏ**. Sửa `toggle`/`switches` của vòng 2 **đúng**: `lesson.scientist.vi`, `lesson.experiment.adult`, `lesson.open.point.*` bấm được, `value == "Ticked"` qua.

**iPad Air 11-inch (M3), dọc, một lượt:** `** TEST FAILED **` (exit 65) — `ScientistSessionTests` **10 pass**, UI `Executed 3 tests, with 1 failure` (212,4 s): hai test fixture xanh tới Thưởng, `testSampleLessonFromTheMap` đỏ cùng một chỗ.

### 2. Lỗi chặn
**Lỗi chặn 1 → ios-dev · `apps/ios/ScienceKidsUITests/SK101ScientistUITests.swift:207–212`** (đỏ trên **cả hai máy**)
- Tái hiện: lệnh iPhone 16 hoặc iPad ở mục trên, test `testSampleLessonFromTheMap`.
- Mong đợi: bài mẫu *Vì sao có mùa?* đi trọn tới Thưởng (tiêu chí nghiệm thu dòng 4).
- Thực tế: `XCTAssertTrue failed - card arrange_tilt; … buttons [… "lesson.arrange.slot.arrange_s2" … "arrange_s6", "lesson.arrange.card.arrange_packed", "…high", "…summer", "…lean", "…warm"]`.
- Nguyên nhân: gói có `play.fixed = ["arrange_s1"]` (ô đầu đã đặt sẵn, `pack.json` chủ đề `fb0b4266…/c66323bb8dbd`), nên thẻ `arrange_tilt` không nằm trong khay và ô `arrange_s1` không phải nút. `Lesson.arrangeAnswers` (dòng 382–387) duyệt **mọi** `slots[]`, kể cả ô `fixed`. **Lỗi ở test, không phải ở app** (màn Chơi vẽ đúng SK-080). Đề xuất: bỏ qua slot có key nằm trong `play.fixed`.
- Hệ quả: đường bài mẫu sau Chơi (Thí nghiệm thật, Câu mở thật, Tổng kết, Thưởng) **vẫn chưa chạy lần nào** trên cả hai máy.

**Lỗi chặn 2 → ios-dev · `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift:771, 775`** (đỏ trên iPhone; iPad không chạy bộ này)
- Tái hiện: `-only-testing:LessonPlayerTests/KeyPointPicturesTests` (nằm trong lệnh iPhone), test `designerTableOnThePack()`.
- Thực tế: `(matched.map { ($0 ?? -1) + 1 } → [0, 0, 0]) == (expected → [1, 2, 3])` cho `he-mat-troi-va-trong-luc/vi-sao-co-mua`, và `(moved → 87) == (Self.table.count → 86)`.
- Nguyên nhân: bài Scientist mới **không có `explore_groups`**; test gọi thẳng `KeyPointPictures.match(... groups: explore_groups)` (dòng 764–768) nên được `[nil, nil, nil]`, trong khi app dùng `LessonSession.recapGroups` có nhánh dự phòng theo đoạn `read_passage` (pm chốt lượt 2 (f), `LessonRecap.swift:61–66`). **App đúng, test cũ chưa biết nhánh mới** → đỏ do chính nội dung của SK-101 đưa vào gói, không phải đỏ có sẵn. Đề xuất: test dùng `recapGroups` (hoặc bỏ qua bài không có `explore_groups`) rồi chỉnh `Self.table`.

### 3. Lỗi không chặn
1. → ios-dev, designer · iPad header cắt tên bài: `VÌ SAO CÓ MÙA? TRỤC TRÁI ĐẤT NG…` và `Hệ Mặt Trời và trọng lực · Le…` (ảnh `shots-ipad/sk101-34-sample-p5-vi.png`), trong khi iPhone xuống 2 dòng đủ chữ. pm chốt lượt 2 (e) giữ tên dài vì "app xuống dòng được" — trên iPad thì không.
2. → ios-dev · Đọc đoạn 5 bật VI trên iPhone 16 (cỡ chữ mặc định): ảnh vẫn ~150 (designer đo cần 108), phụ đề VI chạy quá mép thẻ và **bị cắt giữa dòng 3** (`shots-iphone/sk101-34-sample-p5-vi.png`). Không mất chữ vì thân thẻ là `ScrollView` (`ScientistParts.swift:471`), nhưng không có dấu hiệu còn chữ bên dưới và `ScientistReadStep.fittedHeight` (dòng 258) đã không thu ảnh xuống 104. Ba chỗ "sát" còn lại: **Câu mẫu + VI đạt** (`sk101-08b-open-sample.png`, còn dư nhiều); **Giải thích + VI chưa đo** (test 2 không bật VI).
3. → ios-dev, designer · iPad Quan sát: hai thẻ lựa chọn kéo cao ~620 pt, chữ và hình dồn lên đỉnh, giữa thẻ trống (`shots-ipad/sk101-22-experiment-explain.png`); canvas ghi thẻ một hàng, ảnh 150.
4. → dev · fixture `packages/content-schema/fixtures/variants/scientist-blocks.json` (dùng làm bài test trong app) bảo bé chà **lạc (peanut)** lên giấy; pm chốt lượt 2 (b) bỏ `peanut` khỏi `material_ids` vì dị ứng. Chỉ là nội dung test, không ship, nhưng nên đổi cho khớp luật.
5. → ios-dev · tag fact iPad "Em có biết?" **chỉ kiểm được bằng code + chuỗi** (`ScientistReadStep.swift:108` truyền `scientist: true`; `Localizable.xcstrings`: `lesson.read.fact_tag` vi "Em có biết?", `lesson.read.fact_a11y %@` vi "Em có biết? %@"; `lesson.learn.fact_tag` vẫn "Bé có biết?"); UI test chạy ngôn ngữ EN và chỉ chụp nhánh iPhone nên **không có ảnh iPad** để nhìn. 0 chuỗi nào trong `Localizable.xcstrings` thiếu `en` hoặc `vi`.
6. → ios-dev · tag fact iPhone dùng nền vàng hoè + chữ đậm (`ScientistReadStep.swift:356`), nhánh iPad `LearnFactNote` dùng nền than tre + chữ trên nền đậm (`ExplorerLearnStep.swift:665`): hai máy khác màu cho cùng một tag.

### 4. Đã xác nhận đạt (nhìn ảnh, số đo)
- "Làm sau" đúng canvas: iPhone **128** (`sk101-19-experiment-prepare.png`, 381 px /3), iPad **180** (`shots-ipad/sk101-19…`, 359 px /2). Cao 56.
- Icon đồ trắng trên nền ô lõm: `paper` (giấy trắng) nhìn rõ ở cỡ thật trên cả hai máy; `pencil` rõ. (`cotton_wool`, `sugar` không có trong bài test → chưa nhìn.)
- Tag fact iPhone nằm trên hàng tab, **không đè** chữ "PARAGRAPH 4/5" và không đè thân thẻ; mẩu fact trượt lên có loa EN + loa VI + nút đóng (`sk101-33-sample-fact.png`).
- XP: Thưởng hiện **+90** = 6 × 10 + 20 (xong bài) + 10 (`xp_open_response`), thí nghiệm "Làm sau" = 0 — khớp `content/rules.json › scientist`. Sao 2/3 với 6/6 là **đúng** `compute_stars` (sao 3 cần ôn lại sau `mastery_gap_days`).
- Header 5 ô có nhãn trên iPad (Warm-up · Read · Play · Experiment · Quiz) cho bài mẫu, 4 ô cho fixture (không có Chơi).
- Tổng kết trang 2 có dòng "Open question: you thought of 1 of 2 ideas." (fixture, 1 ý); bản 0 ý cũng qua.

### 5. Chưa kiểm
- Bài mẫu thật: Chơi (sau ô `fixed`), Thí nghiệm, Câu mở, Tổng kết, Thưởng — chặn bởi lỗi chặn 1, cả iPhone lẫn iPad.
- Giải thích + VI (chỗ designer ghi dư 8 px); iPad ngang; VoiceOver; Giảm chuyển động; Dynamic Type lớn.
- Giao diện tiếng Việt trên máy (UI test ép `-AppleLanguages (en)`).

**dev 02/12 · fixture bỏ lạc (theo pm chốt lượt 2 b):** thí nghiệm của `packages/content-schema/fixtures/variants/scientist-blocks.json` (sinh từ `scripts/make-invalid-fixtures.mjs`, chạy lại sinh cả `fixtures/invalid/*`) đổi hạt lạc → dầu ăn: đồ dùng thêm `oil`, `apple` (4 món, đều trong `material_ids`), khoá `exp_pred_nut`/`exp_obs_nut` → `exp_pred_oil`/`exp_obs_oil`, sửa bước 2, việc người lớn, hình, giải thích. Còn "lạc" ở ví dụ ăn của Khám phá và hình từ `fat` (chép từ bài Discoverer mẫu, không phải đồ trẻ cầm) — giữ. content-schema `npm test` 225/225.
→ ios-dev: chép lại fixture vào `apps/ios/TestContent/scientist/fixture-scientist-blocks/` (bản chép còn chữ lạc ở bước thí nghiệm, dòng 446–538).

## ios-dev vòng 3 (02/12)

Chỉ code + `build-for-testing` iPhone 16; không `xcodebuild test`, không boot simulator, không content-cli, không commit. Swap trước build: dùng 14.392 / 15.360 MB, trống **968 MB** (lượt build lại: 885 MB); không có xcodebuild/content-cli khác chạy, không máy nào đang bật.

**Lỗi chặn**
1. **`testSampleLessonFromTheMap` vấp ô `fixed`.** `Lesson.arrangeAnswers` bỏ ô có key trong `play.fixed` (bài mẫu: `arrange_s1`), còn 5 cặp thẻ → ô. Thẻ và ô bấm qua `A2Lesson.tap` (chờ + cuộn khi bị che), kiểm nút kiểm tra `isEnabled` trước khi bấm. Đã đọc đường sau Chơi của bài mẫu thật trong `content/.build/pack` (`fb0b4266…/c66323bb8dbd`) đối với code view: Khởi động 2 `true_false` (đã qua ở vòng 2); Thí nghiệm 4 đồ (`exp_torch`, `exp_paper`, …; lưới 4 cột iPhone, 1 hàng iPad, đều trong màn nên `.exists` được), Dự đoán 3 lựa chọn, 4 bước, Quan sát 3 lựa chọn; Quiz 6 câu `fill_blank_bank`, `single_choice` ×3, `multi_choice`, `true_false` — đủ các dạng bài fixture đã đi qua xanh ở vòng 2, cùng định danh (`lesson.bank.*`, `lesson.choice.*` + `lesson.check`, `lesson.tf.*`); Câu mở 3 ý, test đánh 2 → Tổng kết "2 of 3"; Thưởng. Không thấy chỗ vấp kế tiếp bằng đọc code; **vẫn chưa chạy lần nào**.
2. **`designerTableOnThePack` cùng đường với app.** Tách `LessonSession.recapGroups(explore:read:)` (static, `nonisolated`), app và test cùng gọi: nhóm Học, không có thì các đoạn `read_passage` (nhãn "", câu đầu đoạn). Thêm dòng bảng `"he-mat-troi-va-trong-luc/vi-sao-co-mua": [2, 3, 1]` — đối chiếu bằng `keyPointPictures` của `reference-engine.mjs` trên gói 02/12 (0-based `[1, 2, 0]`), nên `moved` 87 = bảng 87.

**Không chặn (pm chốt)**
3. **Header iPad cắt tên.** Nguyên nhân: tên đã `lineLimit(2)` nhưng ô tên chỉ còn ~170 pt cạnh 5 ô bước (5 × 84). Sửa: đo tên (Phudu `title_s`, Dynamic Type có trần) ở bề rộng ô; cần quá 2 dòng thì header iPad xếp hai tầng: hàng 1 = quay lại · tên (tối đa 2 dòng) · VI; hàng 2 = ô bước canh phải. Dòng phụ iPad cũng tối đa 2 dòng. Tên ngắn giữ một hàng như canvas.
4. **Đọc đoạn 5 + VI iPhone.** Nguyên nhân thật: `ScientistReadStep` đọc `@Environment(\.scientistContentHeight)` nhưng giá trị đó do `ScientistScreen` (con của nó) đặt cho cây con → luôn `nil` → `fitPicture` không bao giờ chạy (iPhone lẫn iPad dọc). Sửa: `ScientistScreen(measured: $contentHeight)` đẩy chiều cao vùng nội dung lên bằng binding; bỏ environment; khi chiều cao tới sau thì fit lại với chiều cao trang đã đo. Ảnh giờ thu từ 150 xuống tới sàn 104 (iPad dọc 560 → 300). **Chưa đo được** có vừa ở 104 không (không chạy máy): UI test bài mẫu ghi một dòng log + attachment `sk101-34-fit`: "subtitle bottom …, bottom row top …, gap … pt" ở đoạn cuối bật VI → tester đọc số; nếu `gap` âm sau khi ảnh đã 104 thì đó là số pt thiếu → content-editor rút chữ đoạn 5.
5. **iPad Quan sát thẻ cao ~620.** Thẻ lựa chọn iPad có `maxHeight: .infinity` (để các thẻ cùng cao) nhưng hàng không giới hạn nên chiếm cả vùng. Thêm `.fixedSize(vertical:)` cho hàng thẻ iPad: thẻ cao theo nội dung (ảnh 150 + chữ), cả hàng bằng thẻ cao nhất. Áp cho Dự đoán và Quan sát.
6. **Tag fact iPad** (`LearnFactNote`, `scientist: true`) dùng vàng hoè + chữ `textPrimary` như tag iPhone; Explorer/Discoverer giữ than tre.

**File sửa** (`apps/ios/`): `ScienceKidsUITests/SK101ScientistUITests.swift`; `Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`; `Packages/SKKit/Sources/LessonPlayer/Views/{ScientistParts,ScientistReadStep,ScientistExperimentStep,ExplorerLearnStep}.swift`; `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`. Không file mới → không chạy `xcodegen`.

**Build:** `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -quiet` → lần 1 **lỗi** (`QuizWaveOneTests.swift:779` gọi hàm static của `LessonSession` @MainActor từ test async → thêm `nonisolated`), lần 2 **exit 0, 0 lỗi**, không cảnh báo mới ở file đã sửa.

**Lệnh cho tester** (giữ lệnh vòng 2; suite thật của `QuizWaveOneTests.swift` chứa `designerTableOnThePack` là **`KeyPointPicturesTests`**, đã có trong lệnh — file này không có suite tên `QuizWaveOneTests`, `-only-testing:LessonPlayerTests/QuizWaveOneTests` sẽ chạy 0 test):
- iPhone 16:
  `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -only-testing:LessonEngineTests/SharedVectors -only-testing:LessonEngineTests/HarnessSelfCheck -only-testing:ContentModelTests/SyllabusTests -only-testing:ContentKitTests/JourneyTests -only-testing:ContentKitTests/ContentPackTests -only-testing:LessonPlayerTests/ScientistSessionTests -only-testing:LessonPlayerTests/ArrangePackTests -only-testing:LessonPlayerTests/KeyPointPicturesVectorTests -only-testing:LessonPlayerTests/KeyPointPicturesTests -only-testing:LessonPlayerTests/RecapTests -only-testing:ScienceKidsTests/MaterialIconTests -only-testing:ScienceKidsTests/OnboardingModelTests -only-testing:ScienceKidsTests/AppModelTests -only-testing:ScienceKidsTests/BundledContentTests -only-testing:ScienceKidsTests/ContentTextTests -only-testing:ScienceKidsTests/ArtTests -only-testing:ScienceKidsUITests/SK101ScientistUITests -resultBundlePath /tmp/sk101-iphone16-r3.xcresult`
- iPad Air 11-inch (M3), dọc:
  `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=9AE0EA6E-068C-40C2-A486-B2E8B0C95E5F' -only-testing:ScienceKidsUITests/SK101ScientistUITests -only-testing:LessonPlayerTests/ScientistSessionTests -resultBundlePath /tmp/sk101-ipad-air-r3.xcresult`
- Trong log: dòng `SK101 fit (window …) last paragraph + VI: … gap … pt` (mỗi máy một dòng); ảnh mới cần nhìn: `sk101-34-sample-p5-vi` (iPhone: ảnh nhỏ lại, VI hết bị cắt; iPad: header hai tầng, tên đủ), `sk101-35-sample-play`, `sk101-36-sample-prepare`, `sk101-37-sample-explain` (iPad: thẻ Quan sát thấp), `sk101-38-sample-recap`, `sk101-39-sample-reward`.

**Quyết định đã ghi (ios-dev)**
1. Header iPad hai tầng chỉ khi tên cần hơn 2 dòng cạnh ô bước (đo bằng font thật); ô bước canh phải ở hàng dưới. Trạng thái "xếp tầng" không quay lại trong cùng một màn (tránh nhảy qua lại); mỗi bước (Đọc, Thí nghiệm, Câu mở) đo lại, có thể thấy một khung hình hàng đơn trước khi xếp tầng. → designer: nếu muốn bố cục khác cho tên dài trên iPad (thu ô bước, chữ nhỏ hơn), ghi vào ticket.
2. Báo đo đoạn 5 là log/attachment, không làm test đỏ: tiêu chí là số đo cho content-editor, không phải luật cứng của test.

**Chưa kiểm / chưa chắc**
- Chưa chạy test nào vòng này (theo lệnh). Đường bài mẫu sau Chơi chỉ rà bằng đọc code.
- Chưa biết đoạn 5 + VI có vừa ở ảnh 104 trên iPhone 16 không — chờ số `gap` của tester.
- Fit ảnh nay chạy cả trên iPad dọc (trước đây không bao giờ chạy): ảnh Đọc iPad dọc có thể nhỏ hơn 560 ở đoạn dài; cần nhìn lại ảnh iPad.
- Câu mở 3 ý + câu mẫu trên iPhone có thể phải cuộn để chạm ý 2 (`A2Lesson.toggle` vuốt lên tối đa 3 lần).

## Kiểm tester vòng 3 (02/12) — ĐẠT, đã commit chung SK-101 + SK-100b

Một lượt mỗi máy, đúng lệnh ở mục "ios-dev vòng 3"; một simulator một lúc, `xcrun simctl shutdown all` sau mỗi máy (`simctl list devices booted` trống cả hai lần). Tắt tiếng bằng cờ SK-113 (`SKApp.make()` → `-SKMuteAudio YES` + `SK_MUTE_AUDIO=1`); phiên này không có tool simulator nên không bấm VOLUME_DOWN ×20, âm lượng máy không bị đụng tới. `sysctl vm.swapusage` trống: **956 MB** trước lượt iPhone (dưới 1 GB → chỉ chạy bộ đã thu hẹp của ios-dev), **1.690 MB** giữa hai lượt, **825 MB** sau lượt iPad. Không chạy `content-cli build`/`tts`.

### 1. Số thật
- `packages/content-schema` `npm test` (chạy lại sau khi dev sinh lại fixture): **225 pass / 0 fail**, 2 suite.
- **iPhone 16 (iOS 18.3), một lượt:** `** TEST SUCCEEDED **` (exit 0).
  - swift-testing: **90 test, 90 pass / 0 fail** — 16 suite đều xanh: `AppModelTests`, `ArrangePackTests`, `ArtTests`, `BundledContentTests`, `ContentPackTests`, `ContentTextTests`, `HarnessSelfCheck`, `JourneyTests`, **`KeyPointPicturesTests`**, `KeyPointPicturesVectorTests`, `MaterialIconTests`, `OnboardingModelTests`, `RecapTests`, `ScientistSessionTests`, `SharedVectors`, `SyllabusTests`. `designerTableOnThePack()` **passed** (0,246 s).
  - Log vector: `vectors lesson-xp: 14/14 pass · confirmed 14/14`; `vectors all: 195/195 pass · confirmed 142/142 · proposed 53/53`; `vectors arrange-board 37/37`, `arrange-board-scoring 7/7`; `vectors with default_rules.pass_threshold 4/6: 195/195 pass`.
  - UI: `Executed 3 tests, with 0 failures` (265,4 s) — `testExperimentAllTheWay` 74,1 s · `testReadThenLaterThenOpenQuestion` 68,0 s · **`testSampleLessonFromTheMap` 123,3 s, đi trọn bài mẫu thật tới Thưởng**.
- **iPad Air 11-inch (M3) `9AE0EA6E`, dọc, một lượt:** `** TEST SUCCEEDED **` (exit 0) — `ScientistSessionTests` **10 pass**; UI `Executed 3 tests, with 0 failures` (287,9 s), `testSampleLessonFromTheMap` 122,2 s tới Thưởng.
- **Hai lỗi chặn vòng 2 hết**; không lỗi đỏ mới trên cả hai máy.

### 2. Số đo đoạn 5 + VI (log `SK101 fit`)
- iPhone 16 (window 393): `subtitle bottom 766, bottom row top 745, **gap −21 pt**` — ảnh đã thu về sàn 104 (ảnh `shots-iphone/sk101-34-sample-p5-vi.png`), phụ đề VI vẫn bị cắt giữa dòng 4 ("…nước Úc là như vậy…"); thân thẻ cuộn được nên không mất chữ → **không chặn**.
  → content-editor: rút chữ đoạn 5 bài `he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` khoảng **một dòng VI (~21 pt)** để vừa khung ở cỡ chữ mặc định.
- iPad Air dọc (window 820): `subtitle bottom 1022, bottom row top 1062, **gap +40 pt**` — vừa, ảnh Đọc giữ ~560.

### 3. Ba chỗ không chặn của vòng 2 đã sửa (nhìn ảnh)
- **Header iPad đủ tên:** `shots-ipad/sk101-34-sample-p5-vi.png`, `sk101-37-sample-explain.png` — hàng 1 "VÌ SAO CÓ MÙA? TRỤC TRÁI ĐẤT NGHIÊNG" trọn một dòng + dòng phụ "Hệ Mặt Trời và trọng lực · Lesson 4/8" đủ chữ, hàng 2 là 5 ô bước có nhãn. Hết cắt chữ.
- **Thẻ Quan sát iPad thấp:** bài mẫu 3 thẻ cao ~215 pt (`shots-ipad/sk101-37-sample-explain.png`), fixture 2 thẻ ~195 pt (`shots-ipad/sk101-22-experiment-explain.png`) — trước là ~620 pt.
- **Tag fact vàng hoè:** chỉ kiểm được bằng code (`ExplorerLearnStep.swift` `LearnFactNote` nay nhận `scientist`, dùng `Tokens.Palette.vangHoe` + `textPrimary` và chuỗi `lesson.read.fact_tag` / `lesson.read.fact_a11y`); **chưa có ảnh iPad** vì `shot("sk101-33-sample-fact")` chỉ chạy nhánh iPhone.

### 4. Đã xác nhận đạt thêm (bài mẫu thật, lần đầu chạy trọn)
- Chơi (`sk101-35-sample-play`): bảng trục 6 thẻ, ô `arrange_s1` đặt sẵn, 5 thẻ còn lại vào đúng ô, mũi tên nối đúng.
- Thí nghiệm (`sk101-36-sample-prepare`, `sk101-37-sample-explain`): 4 icon đồ dùng (torch/squared paper/pencil/ruler) rõ, dòng an toàn có khiên, ô "I am doing this with a grown-up" + nhãn REQUIRED, "LATER" rộng ~128 pt; Quan sát có "Your guess" và "Why it happens" đủ EN + VI.
- Tổng kết (`sk101-38-sample-recap`) 3 thẻ ý chính có hình đúng nhóm (bảng `[2, 3, 1]` của `recapGroups` theo đoạn Đọc), mỗi thẻ có loa EN + loa VI.
- Thưởng (`sk101-39-sample-reward`): 6/6, **+110 XP** = 6×10 + 20 (xong bài) + 10 (Chơi) + 10 (thí nghiệm) + 10 (câu mở), khớp `content/rules.json › scientist`; sao 2/3 đúng `compute_stars` (sao 3 cần ôn lại sau `mastery_gap_days`).

### 5. Lỗi không chặn (nợ, không chặn commit)
1. → content-editor: đoạn 5 bài mẫu dài hơn khung iPhone ~21 pt (mục 2).
2. → ios-dev: bản chép fixture `apps/ios/TestContent/scientist/fixture-scientist-blocks/` vẫn còn "peanut/lạc" ở bước thí nghiệm (thấy trên `shots-ipad/sk101-22-experiment-explain.png`: "The peanut spot", "A peanut"), trong khi `packages/content-schema/fixtures/variants/scientist-blocks.json` đã đổi sang dầu ăn. Nội dung test, không ship.
3. → ios-dev, designer: nhãn dài bị cắt một dòng ở thẻ Chơi ("Light packed in a small pa…") và thẻ ý chính Tổng kết trên iPhone ("…longer d…"); vùng dưới màn iPad còn trống nhiều khi nội dung ngắn (bài fixture).
4. → ios-dev: tag fact iPad chưa nhìn trên máy (không có ảnh), chỉ đối chiếu code.

### 6. Chưa kiểm
- VoiceOver, Giảm chuyển động, Dynamic Type lớn, iPad ngang, giao diện tiếng Việt toàn app (UI test ép `-AppleLanguages (en)`).
- 41 case vector `key-point-pictures` ngoài 14 case đã chạy, `warmup-selection` (không có harness Swift; đã kiểm bằng `run-reference.mjs` ở vòng 1).
- Phần vòng 1 (npm test ×3, `check-vectors`/`run-reference`, `validate`, `check-pack`, canvas, rà lưu dữ liệu) không chạy lại ở vòng này; chỉ `packages/content-schema` chạy lại vì dev sinh lại fixture.

## ios-dev 02/12 · trả nợ (sau `7026a85`)

Chưa commit; build chung lượt SK-112 A (`build-for-testing` generic iOS Simulator: `** TEST BUILD SUCCEEDED **`), chưa chạy test.
- **(a) Fixture iOS còn "lạc":** `apps/ios/TestContent/scientist/fixture-scientist-blocks/01-fixture-scientist-blocks-lesson.json` lấy lại nguyên khối `experiment` từ `packages/content-schema/fixtures/variants/scientist-blocks.json` (dầu ăn: đồ dùng `paper, pencil, oil, apple`, khoá `exp_pred_oil`/`exp_obs_oil`, bước 2, việc người lớn, hình, giải thích); id/slug của bản chép giữ nguyên, ngoài `experiment` không đổi gì. Còn "lạc" ở ví dụ ăn của Khám phá và hình từ `fat` (dev giữ có chủ ý). Kèm sửa `ContentModelTests/ScientistBlocksTests`: mong đợi đồ dùng cũ `["paper", "pencil"]` → `["paper", "pencil", "oil", "apple"]` (test này đọc thẳng fixture của `packages`, sẽ đỏ nếu không sửa). Ảnh icon `Material-oil`, `Material-apple` đã có trong Assets.
- **(b) Nhãn dài bị cắt (iPhone):** thẻ Ráp hình (`ArrangeCardFace`, `ArrangeBoardView.swift`): tên tối đa 3 dòng (`nameLines`), ưu tiên bố cục cho chữ, ảnh nhường chiều cao (`frame(minHeight: 0, maxHeight:)`), thẻ giữ nguyên cỡ ô, vẫn co tối đa `PlayLayout.minimumScale` 0,85 trước khi cắt. Ý chính Tổng kết (`RecapStep.keyPointCard`): bỏ trần 4 dòng (`RecapMetrics.keyPointLines` xoá), thẻ cao theo chữ, trang đã cuộn trong `PaperFrame(scrolls: true)`. → designer: không cần token mới; nếu muốn ảnh thẻ Ráp hình không co khi tên 3 dòng thì cần cho ô cao hơn (đổi geometry bảng).
- **(c) Nhãn fact iPad "Em có biết?":** đã có từ vòng trước (`ScientistReadStep.swift:117` truyền `scientist: true` → `lesson.read.fact_tag`), không sửa thêm; chưa có ảnh iPad.
- **Cho tester:** lượt iPhone 16 trong lệnh của SK-112 "Kết quả ios-dev mục A" (`SK101ScientistUITests`, `SK080ArrangeUITests`, `ContentModelTests/ScientistBlocksTests`); nhìn ảnh `sk101-22-experiment-explain` (không còn "peanut"), `sk101-35-sample-play` (đủ "Light packed in a small patch"), `sk101-38-sample-recap` (ý 2 đủ chữ).

