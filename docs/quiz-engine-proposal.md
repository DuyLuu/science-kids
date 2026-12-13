# Đề xuất · Quiz engine: máy lập kế hoạch và kiểm bài quiz cho từng chủ đề

Trạng thái: *(pm 13/12)* SK-083 **lùi** và viết lại bản gọn (bỏ `quiz report` HTML, thêm Scientist); 4 câu mục 8 pm chốt theo khuyến nghị, ghi ở SK-083 mục "Làm mới 13/12"; mở lại khi Duy mở đợt chủ đề mới hoặc CMS GĐ 2. Trước đó: nháp thiết kế; **Duy 28/11 yêu cầu "chỉ tạo task"** nên SK-082, SK-083 đã mở với phạm vi theo bản này, còn 4 câu ở mục 8 chưa có trả lời (ticket giữ làm "Câu hỏi còn mở") · Ngày: 2026-11-28 · Người viết: phiên chính
Nguồn: Duy 28/11 ("cần thiết kế engine tạo bài quiz cho mỗi topic: learning point cần đạt, từ vựng bé có thể học, template quiz phù hợp; phần tạo engine để tạo bài mới quan trọng"); [quiz-thinking-tools-proposal.md](quiz-thinking-tools-proposal.md) (đã chốt 28/11: `arrange_board`, lộ trình chủ đề R1–R6, độ khó theo nhóm tuổi); [quiz-system-proposal.md](quiz-system-proposal.md) (khung 6 vai); `content/rules.json`; `content/TEMPLATE.md`; cấu trúc `_topic.md` và bài hiện có.

Ký hiệu **(đ)** là đề xuất chưa có nguồn, hiệu chỉnh sau khi chạy thử.

## 0. Tóm tắt

- **Engine không viết chữ.** Nó là ba việc máy làm được: **lập kế hoạch** quiz cho cả chủ đề từ ba nguồn (điểm cần đạt, từ vựng, template phù hợp), **kiểm** bài đã viết có đúng kế hoạch và phủ đủ không, và **rà** các chủ đề đã làm theo cùng thước đo. Chữ cho trẻ vẫn do content-editor (GĐ 0) hoặc AI trong CMS (GĐ 2) viết theo kế hoạch.
- **Một chủ đề có một bản đặc tả** (topic spec) nằm trong `_topic.md`: điểm cần đạt LP1–LPn, bảng từ vựng chủ đề, hình tư duy và template cho phép, lộ trình bài · Chơi · câu 5 · bậc.
- **Kế hoạch là thứ Duy duyệt trước khi ai viết chữ:** một bảng bài × ô (Khởi động, Chơi, 6 câu) ghi vai, DOK, format, điểm cần đạt, từ, quan niệm sai. Đổi kế hoạch rẻ; đổi 48 câu đã viết đắt.
- Lệnh mới trong `content-cli`: `quiz audit`, `quiz plan`, `quiz check`, `quiz report`. `quiz draft` (AI viết nháp theo kế hoạch) để GĐ 2, trong CMS.
- Ticket: SK-082 rà 21 chủ đề đã làm bằng `quiz audit`; SK-083 engine.

## 1. Vì sao cần

Cách soạn hiện nay: content-editor mở từng bài, viết 3 ý chính, 6 câu theo khung 6 vai, từ vựng của bài. Kết quả đã thấy ở [quiz-thinking-tools-proposal.md](quiz-thinking-tools-proposal.md) mục 11.1: cả chủ đề một khuôn, độ khó không tăng. Nguyên nhân không phải người viết, mà là **không có gì nhìn cả chủ đề một lúc**:

- Điểm cần đạt nằm rải trong "Ý chính" của từng bài (8 bài × 3 ý = 24 ý), không ai biết ý nào được hỏi mấy lần, ở DOK nào, ý nào chỉ được hỏi một lần rồi thôi.
- Từ vựng nằm trong `## Từ vựng` của từng bài; không biết từ nào được kiểm lại ở bài sau, từ nào chỉ xuất hiện trong ô Học.
- Template chọn theo vai cứng (câu 2 luôn điền từ, câu 3 luôn chọn nhiều…), không theo hình dạng kiến thức.
- Chủ đề mới soạn lại từ đầu; lỗi cũ lặp lại. 21 chủ đề đã làm không có thước đo chung để rà.

## 2. Ba nguồn của một chủ đề (topic spec)

Đặt trong `_topic.md`, ba mục mới (đ). Schema gói **không đổi** ở GĐ 0: `content-cli` đọc ba mục này để lập kế hoạch và kiểm, chưa đóng vào gói.

### 2.1 `## Điểm cần đạt` (learning points)

Gộp từ "Ý chính" các bài thành **6–10 LP cấp chủ đề**; một LP có thể trải qua nhiều bài.

```
### lp_feathers
en: Birds have feathers, wings and a beak.
vi: Chim có lông vũ, có cánh và có mỏ.
lessons: [03]                 bài giới thiệu (và bài ôn, nếu có)
dok_target: 2                 DOK cao nhất chủ đề cần hỏi tới, theo nhóm tuổi
thinking_tool: cluster        hình tư duy hợp với LP này
misconception: all_birds_fly  key ở ## Misconceptions, nếu có
```

Luật phủ (đ): mỗi LP được hỏi **ít nhất 2 lần** trong chủ đề, lần sau DOK cao hơn hoặc ở dạng khác; lần đầu ở bài giới thiệu, lần sau ở Khởi động hoặc Quiz bài sau. LP có `misconception` thì câu 6 của bài giới thiệu gắn key đó (đã là luật).

### 2.2 `## Từ vựng chủ đề`

Bảng tổng hợp từ `## Từ vựng` các bài, máy sinh được rồi editor sửa:

| key | en | vi | tier | bài giới thiệu | bài ôn | ngoài Starters/Movers? |
| --- | --- | --- | --- | --- | --- | --- |

Luật phủ (đ): từ `core` được kiểm ở bài giới thiệu (câu Từ mới, hoặc là lựa chọn đúng của một câu khác) **và** ít nhất một lần ở bài sau (Khởi động hoặc Quiz). Từ `extra` không bắt buộc. Số từ core mỗi bài theo syllabus-progression mục 8.

### 2.3 Template phù hợp

Không phải danh sách tự do, mà suy từ ba thứ đã có:

- `rules.json › <nhóm>.authoring`: `quiz_formats`, `play_types`, `dok_mix`, `option_count`, `min_formats`.
- `thinking_tool` của chủ đề và của từng bài (SK-080) → layout `arrange_board`, dạng Chơi.
- Lộ trình chủ đề (SK-081): bảng bài · Chơi · câu 5 · bậc, luật R1–R6.

Bảng chọn format cho một ô, theo **vai × hình tư duy × nhóm tuổi** (đ, engine dùng; editor được đổi nếu ghi lý do):

| Vai | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- |
| 1 Nhớ | SC 2–3 hình, TF | SC, TF | SC, TF |
| 2 Từ mới | SC có hình (từ là đáp án) | điền từ từ kho | điền từ (kho hoặc tự gõ) |
| 3 Hiểu | SC, TF | giỏ 2 ngăn (`arrange_board` `groups`), SC | giỏ 2 ngăn, `table` |
| 4 Áp dụng | SC, cặp "vì… nên…" (`row` 2 ô) | `row` chuỗi nhân quả, SC | `row` rẽ nhánh, SC |
| 5 Kỹ năng của bài | `arrange_board` theo `thinking_tool`, từng ô một | `arrange_board` theo `thinking_tool`, biểu đồ cột | `arrange_board` + `follow_up` |
| 6 Quan niệm sai | TF có hình | TF hoặc `claim_check` (luân phiên) | `claim_check`, `balance` |

Hai ô liền nhau trong một bài không cùng format trừ SC; cả bài đạt `min_formats`.

## 3. Engine: bốn lệnh trong `content-cli`

### 3.1 `quiz audit <chủ đề>` · rà chủ đề đã làm

Đọc các bài đang có, **không cần spec**. Rút ra và chấm:

- LP: lấy 3 ý chính mỗi bài; ghép mỗi câu quiz với ý chính gần nhất (so từ khoá EN, có `[?]` khi không chắc để editor sửa tay). Báo: ý chính không được câu nào hỏi; ý chỉ hỏi ở DOK 1; ý hỏi quá 4 lần.
- Từ vựng: từ core nào không xuất hiện trong lựa chọn đúng hay kho từ của bài nào; từ nào không được ôn ở bài sau.
- Template: dãy format từng bài; dãy lặp y hệt giữa hai bài liền nhau; format cho phép chưa dùng; dạng Chơi lặp; bậc (theo bảng độ khó) không tăng.
- Xuất: `docs/audit/quiz-<chủ đề>.md` (bảng để người đọc) và JSON (để `quiz report`). Chạy cho cả 21 chủ đề một lượt: `quiz audit --all`.

Đây là việc SK-082. Phần máy làm được khoảng 70%; content-editor sửa chỗ `[?]` và viết kết luận mỗi chủ đề; PM tổng hợp thứ tự sửa.

### 3.2 `quiz plan <chủ đề>` · lập kế hoạch

Đầu vào: spec (mục 2) + `rules.json` + lộ trình. Đầu ra: `quiz-plan.md` trong thư mục chủ đề, một bảng mỗi bài:

| Ô | Vai | DOK | Format | LP | Từ | Misconception | Gợi ý hình |
| --- | --- | --- | --- | --- | --- | --- | --- |
| w1 | ôn bài trước | 1 | TF | lp_feathers | — | all_birds_fly | dùng lại hình bài 3 |
| play | — | — | giỏ 2 giỏ, từng giỏ một | lp_feathers, lp_scales | bird, reptile | — | 4 thẻ |
| q1 | Nhớ | 1 | SC 3 hình | lp_feathers | — | — | … |
| … | | | | | | | |

Cách chọn (đ), chạy theo thứ tự ràng buộc chặt → lỏng, có seed để chạy lại ra cùng kết quả:

1. Cố định: `dok_mix`, `first_item_dok`, `misconception_items`, 6 vai, số câu Khởi động, dạng Chơi và câu 5 theo lộ trình (R1–R2), `option_count`.
2. Gán LP cho từng ô: LP của bài hiện tại vào câu 1, 3, 4, 5; LP bài trước vào Khởi động; LP có `misconception` vào câu 6; đảm bảo mỗi LP ≥ 2 lần cả chủ đề với DOK tăng.
3. Gán từ: từ core của bài vào câu 2 (hoặc là đáp án đúng của câu khác nếu bài có > 1 từ core); từ core bài trước vào một câu Khởi động.
4. Gán format theo bảng 2.3, rồi kiểm R3 (dãy không lặp với bài liền trước; cả chủ đề dùng hết format cho phép), `min_formats`.
5. Không thoả thì nới theo thứ tự: đổi format ô 3/4 → đổi LP ôn ở Khởi động → báo lỗi để người sửa spec.

Kế hoạch là file người đọc và sửa được. **Duy duyệt kế hoạch** trước khi editor viết chữ; chỗ editor đổi phải ghi lý do trong cột ghi chú.

### 3.3 `quiz check <chủ đề>` · kiểm bài theo kế hoạch

Gắn vào `validate`. So bài đã viết với `quiz-plan.md` và spec:

- `plan_mismatch`: ô có format, DOK, vai khác kế hoạch mà không có ghi chú lý do.
- `lp_uncovered`, `lp_dok_flat`: LP chưa được hỏi đủ hai lần, hoặc chỉ ở DOK 1.
- `word_untested`, `word_not_reviewed`: từ core không được kiểm, không được ôn.
- `topic_*`, `warmup_same_format`: luật R1–R6 (SK-081).

Mức: cảnh báo ở GĐ 0 (bài cũ chưa có kế hoạch), lỗi với chủ đề soạn mới từ SK-083 trở đi.

### 3.4 `quiz report <chủ đề>` · trang review một chủ đề

Sinh một trang HTML tĩnh (cùng kiểu trang template đang dùng): lưới bài × ô, mỗi ô ghi format, DOK, LP, từ, hình thu nhỏ; màu theo bậc; cảnh báo của `quiz check` hiện ngay tại ô. Duy duyệt một chủ đề bằng một trang, không mở 8 file markdown. Khi có artifact: đăng trang này làm artifact có nút nhận xét như trang template.

### 3.5 `quiz draft` · để GĐ 2

Trong CMS: gọi Claude với kế hoạch của một ô + ý chính + từ + luật G1–G5 + `max_words_en` + chính sách hình → nháp block markdown của ô đó; editor sửa; `quiz check` chạy ngay. Ở GĐ 0, content-editor (agent) làm đúng việc này bằng tay theo `quiz-plan.md`; brief của agent chính là kế hoạch.

### 3.6 Gợi ý (hint) là một phần của kế hoạch (Duy 28/11: "cần thêm hint; Explorer auto hint; animation cho option đúng")

Hiện có: mọi câu đã có `hint` (một câu, không nói đáp án), `feedback` theo lựa chọn, `explanation_correct/wrong`. Explorer: sai thì app đọc `feedback` rồi `hint`, không có nút; Discoverer: nút gợi ý mở được trước khi trả lời. Thiếu hai thứ: Explorer chưa **tự** gợi ý khi bé đứng im, và chưa có **gợi ý bằng mắt** (lựa chọn đúng động đậy) để bé 5–7 không bao giờ kẹt.

**Thang gợi ý theo lứa (đ), app làm, engine kiểm:**

| Lúc | Explorer 5–7 (tự động, không nút) | Discoverer 7–9 | Scientist 9–11 |
| --- | --- | --- | --- |
| Mở câu | Linh vật đọc câu hỏi (có) | Đọc câu hỏi; nút gợi ý | Nút gợi ý, không đọc |
| Đứng im (đ: 8 s / 20 s / —) | Đọc lại câu hỏi rồi `hint`; chưa chỉ đáp án | Nút gợi ý nhún một nhịp, không lộ đáp án | Không nhắc |
| Sai lần 1 | Đọc `feedback` + `hint`; **lựa chọn đúng nhún nhẹ hai nhịp** sau khi đọc xong (bậc 1, kín đáo; Duy chốt 28/11: nhún ngay) | Hiện mẩu gợi ý (chữ) + nút nghe; không động đậy | Giải thích theo lựa chọn sai; nút Thử lại |
| Hết lượt (sai lần 2; `true_false` là lần 1) | **Lựa chọn đúng nâng lên và nhún rõ**, app đọc tên nó + `explanation_wrong`; bé chạm nó để đi tiếp, không chấm | Lựa chọn đúng nâng lên (tĩnh) + giải thích | Đánh dấu đáp án + giải thích |
| Giỏ, `arrange_board` | Sai 2 lần → giỏ/ô đúng sáng (SK-071, đã có); thêm: thẻ đúng nhún khi ô sáng | Như SK-047: thẻ đúng khoá, thẻ sai về kho | Không gợi ý tự động |
| Giảm chuyển động | Thay nhún bằng nâng tĩnh (bóng hai lớp dày hơn, nền `vang_hoe_light`) + bàn tay chỉ (SK-059) | Như Explorer, không nhún | — |

Style E: không viền; "nhún" là scale 1 → 1,06 → 1 trong 300 ms, hai nhịp; "nâng" là lớp bóng hai tầng dày hơn. Designer chốt số trong SK-084.

**Engine:** `quiz plan` ghi `hint_kind` cho từng ô (đ): `look` (chỉ chỗ nhìn, Explorer mặc định), `recall` (nhắc ô Học), `eliminate` (loại một lựa chọn, Discoverer), `ask_back` (hỏi ngược, Scientist). `quiz check` thêm: `hint_missing`, `hint_reveals_answer` (hint chứa nhãn của lựa chọn đúng), `hint_too_long` (theo `max_words_en`), `hint_names_position` (đã có luật ở TEMPLATE, nay thành mã máy). Không thêm trường nội dung cho animation: app suy từ `correct`.

## 4. Luồng soạn một chủ đề mới

```
PM + content-editor viết spec trong _topic.md (từ syllabus.md, Oak, syllabus-progression)
  → quiz plan → Duy duyệt kế hoạch (sửa trên file hoặc trang report)
  → content-editor viết chữ theo kế hoạch · designer hình
  → quiz check (trong validate) → tester theo tiêu chí ticket
  → quiz report → Duy duyệt chủ đề
```

## 5. Áp cho 21 chủ đề đã làm

`quiz audit --all` → mỗi chủ đề một bảng lệch → content-editor và PM xếp thứ tự → **chỉ sửa chỗ thiếu** (thêm câu ôn LP chưa phủ, đổi format ở ô lặp, đổi Chơi theo lộ trình), không viết lại bài. Việc này đi cùng SK-079 (Chơi mới Discoverer) và SK-081 (lộ trình) để mỗi bài chỉ mở một lần.

## 6. Ảnh hưởng

- **Markdown:** `_topic.md` thêm `## Điểm cần đạt`, `## Từ vựng chủ đề` (máy sinh nháp từ bài), `quiz-plan.md` mỗi chủ đề. Bài không đổi cấu trúc; thêm ghi chú `>` "theo kế hoạch ô q3" là đủ.
- **Schema gói:** không đổi GĐ 0. Sau beta có thể đóng LP vào gói để app hiện "điểm em đã đạt" ở Tổng kết (Duy quyết, mục 8).
- **`content-cli`:** lệnh `quiz` với 4 lệnh con; `validate` thêm mã cảnh báo ở 3.3; `rules.json` thêm `coverage` (đ): `lp_min_hits: 2`, `word_core_review: 1`.
- **Agent:** brief của content-editor đổi từ "soạn bài N" thành "viết chữ cho kế hoạch bài N"; tester kiểm `quiz check` 0 lỗi thay vì đọc tay.
- **CMS (GĐ 2):** dùng lại planner và checker nguyên, thêm `quiz draft`.

## 7. Lộ trình

| Bước | Việc | Ticket |
| --- | --- | --- |
| 1 | `quiz audit` + chạy cho 21 chủ đề; content-editor đọc, PM xếp thứ tự sửa | SK-082 |
| 2 | Định dạng spec trong `_topic.md`; máy sinh nháp spec từ bài có sẵn cho 2 chủ đề mẫu (Explorer #1, Discoverer Sông hồ) | SK-083 |
| 3 | `quiz plan`, `quiz check`; chạy trên 2 chủ đề mẫu, so với bài đang có | SK-083 |
| 4 | `quiz report`; Duy duyệt 2 chủ đề mẫu bằng trang | SK-083 |
| 5 | Soạn chủ đề mới đầu tiên hoàn toàn theo luồng mục 4 (chủ đề Scientist #1, hoặc chủ đề Explorer thêm mới nếu có; Explorer hiện chỉ có 10) | ticket riêng |
| 6 | `quiz draft` trong CMS | GĐ 2 |

## 8. Cần Duy quyết

1. **LP cấp chủ đề:** gộp 3 ý/bài thành 6–10 LP cấp chủ đề (khuyến nghị), hay giữ nguyên mỗi ý chính là một LP (24/chủ đề, dễ máy làm, khó đọc)?
2. **Ai chốt kế hoạch:** máy đề xuất, Duy duyệt từng chủ đề (khuyến nghị cho 21 chủ đề đầu); sau đó PM duyệt, Duy chỉ xem report?
3. **Thứ tự:** SK-082 rà trước (để thấy lệch thật) rồi SK-083; hay làm engine trước rồi rà bằng engine? Khuyến nghị: `quiz audit` là phần đầu của engine, nên SK-082 chính là bước 1 của SK-083; làm nối nhau, cùng dev.
4. **LP vào gói app** để hiện "điểm em đã đạt": sau beta?
