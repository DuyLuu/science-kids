# SK-080 · Format `arrange_board` (bảy layout) và trường `thinking_tool`

Trạng thái: done đợt 0–1 (4 layout `row`, `cycle`, `axis`, `stack` chạy trong gói); **đợt 2 (`table`, `tree`, `groups`) lùi** (pm 13/12: kho 0 bài dùng, 228/228 bài đã có Chơi; mở lại cùng SK-083 khi có đợt chủ đề mới hoặc CMS GĐ 2; `docs/autopilot.md` P2 dòng 12) · Ghi cũ: in_progress (*29/11 sáng, PM:* đợt 0: designer 8 artboard 4 layout × 2 nhóm + 2 nền SVG; tester vector `arrange-board.json` 37 ca `proposed` (T1–T11); còn nháp block mẫu (content-editor), lượt TEMPLATE `arrange_board`, iPad, Duy duyệt; đợt 1 sau `claim_check`) · Ngày: 2026-11-28 · Phụ trách: dev (schema v1.1 chỉ thêm, `rules.json`, `content-cli`), tester (vector `arrange-board.json`), designer (canvas 3 layout × 2 nhóm tuổi; hình nền giấy cắt SVG), ios-dev (màn `ArrangeStep`, 3 layout đầu), content-editor (mẫu Explorer #8 *Lớn lên* và Discoverer *Sông hồ*) · Tester: tester · PM nghiệm thu
Nguồn: [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 2, 3, 4 (trường và bảng layout), 5 (`thinking_tool`), 6, 7 (lộ trình), 9.3 (Explorer từng ô một), 10, 12 (quyết định 1–7, 11, 13); [docs/quiz-system-proposal.md](../quiz-system-proposal.md) mục 4.2 (component "đặt thẻ vào ô" dùng chung), Đợt 2 (`claim_check`); [SK-026](SK-026-quiz-formats-by-age.md) luật tương thích 3 (ý mới thì format mới); [SK-047](SK-047-quiz-system-wave-1.md) (`order_sequence`: thẻ đúng khoá, thẻ sai về kho); [SK-071](SK-071-explorer-play-sort-into-groups.md) (engine giỏ, dùng lại cho `groups`).

## Mục tiêu

Bé ráp lại "hình tư duy" của bài (vòng, thang, tầng, chuỗi, cây, bảng, nhóm) bằng **một** cách chơi: chạm thẻ trong kho rồi chạm ô trên bảng (hoặc kéo). Một dạng `arrange_board` với `layout` đổi hình bảng, dùng ở Chơi và ở Quiz câu 5; mỗi bài khai báo `thinking_tool` để Học, Chơi, Tổng kết cùng một hình.

## Hình dạng (dev chốt chi tiết khi làm, ghi vào ticket; lấy từ đề xuất mục 4)

Một sub-schema `ArrangeBoard` dùng ở hai chỗ: block Chơi (`lesson.play`, `type: arrange_board`, `version: 1`) và câu quiz (`format: arrange_board`, trường chung của `quiz_item` giữ nguyên: `id`, `dok`, `prompt`, `hint`, `explanation_*`, `audio`; `options[]` không dùng).

| Trường | Ý nghĩa |
| --- | --- |
| `layout` | `row` · `axis` · `cycle` · `stack` · `tree` · `table` · `groups` · `venn` |
| `slots[]` | mỗi ô: `key`, `label?` (Spoken, nhãn chữ trên ô; Discoverer `stack` có nhãn tầng), `answer` (key thẻ đúng); `tree`: thêm `parent`, `branch` (có/không); `table`: `row`, `col` |
| `cards[]` | mỗi thẻ: `key`, `label` (Spoken), `image` (bắt buộc ở Explorer và Discoverer), `feedback?` (Spoken, gợi ý khi đặt sai, không nói đáp án) |
| `fixed[]` | key ô đặt sẵn làm mốc (thẻ `answer` của ô hiện từ đầu, không chạm được). **`cycle` luôn có ít nhất một** (quyết định 7) |
| `axis` | riêng layout `axis`: `ends { low: Spoken, high: Spoken }`, `ticks?[]` (mốc có số đo, Discoverer bậc 3) |
| `arrows?[]` | riêng `cycle`, `row`: nhãn mũi tên giữa hai ô (`from`, `to`, `label` Spoken), Discoverer bậc 3 |
| `distractors[]` | thẻ thừa gây nhiễu, chỉ Scientist, sau beta |
| `background_image?` | hình nền cho `stack`, `cycle`; được dùng hình giấy cắt SVG (quyết định 5) |
| `messages { start, done }` | block Chơi; câu quiz không có |
| `follow_up?` | một `single_choice` hỏi trên hình vừa ráp; Scientist, sau beta |

Chấm: mỗi ô một thẻ đúng (như `order_sequence`). `cycle` có ô mốc nên không cần luật xoay vòng. `groups`/`venn` dùng lại engine `sortIntoGroups` (mỗi thẻ về đúng nhóm; `venn`: nhóm "cả hai").

Chế độ theo nhóm tuổi (`rules.json › <nhóm>.authoring.arrange_mode`, đ):
- **Explorer `one_slot_at_a_time`** (quyết định 11, mục 9.3): ô 1 sáng; bé chạm thẻ trong kho → thẻ vào ô đang sáng, không cần chạm ô; sai → thẻ nảy về, không dấu sai, đếm `wrong_counts`; sai ≥ `max_tries` → thẻ đúng sáng (`hinted`); đúng → ô kế sáng. `cycle` sáng theo chiều mũi tên từ ô mốc; `stack` từ tầng trên xuống; `axis` từ trái sang. Không nút Xong, không bỏ ra, không đổi chỗ.
- **Discoverer, Scientist `check_all`**: đặt thẻ vào ô (chạm thẻ rồi chạm ô, hoặc kéo), được đổi chỗ trước khi chấm; nút Kiểm tra; lần 1 sai: ô đúng khoá, thẻ sai về kho (SK-047); lần 2: kết quả, thẻ đúng hiện. Tối đa 2 lần (`max_tries`). Discoverer có nút gợi ý; Scientist không đọc gợi ý tự động.

`thinking_tool` (cấp bài, frontmatter, tuỳ chọn, 12 giá trị): `sequence`, `cluster`, `feedback_loop`, `spectrum`, `layer`, `comparison`, `timeline`, `causal_chain`, `hierarchy`, `tension`, `constellation`, `open_field`. App chỉ lưu, chưa vẽ (Tổng kết hiện lại hình là việc sau). `validate` cảnh báo `arrange_layout_mismatch` khi `thinking_tool` và layout của Chơi/câu 5 lệch bảng: sequence, causal_chain → `row`; cluster → `groups`, `venn`, `tree`; feedback_loop → `cycle`; spectrum, timeline → `axis`; layer → `stack`; comparison → `table`, `picture_bar_chart`; hierarchy → `tree`.

`rules.json` mỗi nhóm (đ; Explorer theo mục 3 và 10, không có `table`, `tree`, `venn`):
- explorer: `arrange_layouts: ["row", "cycle", "axis", "stack", "groups"]`, `arrange_card_count: [3, 5]` (bậc 1–2 ba thẻ, bậc 3–4 bốn tới năm thẻ, bảng bậc SK-081), `arrange_mode: "one_slot_at_a_time"`.
- discoverer: `arrange_layouts: ["row", "axis", "cycle", "stack", "tree", "table", "groups"]`, `arrange_card_count: [3, 6]`, `arrange_mode: "check_all"`; `quiz_formats` thêm `arrange_board`.
- scientist: cả 7 layout (`groups`/`venn` là một; *rà 28/11 tối*), `arrange_card_count: [4, 6]`, `arrange_mode: "check_all"`; `quiz_formats` thêm `arrange_board`.

Tương thích: `schema_version` **giữ 1** ("v1.1" chỉ là tên đợt thêm, không đổi số); `arrange_board` vào bảng format → bản app, `build` chặn gói có format mới cho app cũ (đã có từ SK-026). `order_sequence` giữ nguyên cho 65 câu đang có; bài mới dùng `arrange_board` `row`. Dữ liệu `quiz_answers.answer` thêm hình dạng `{slot_key: card_key}`, không thêm cột.

## Phạm vi, theo đợt

**Đợt 0 · không đụng code (chạy song song Đợt 2 của quiz-system)**
- dev: viết hình dạng block và câu quiz (bảng trên, chốt tên trường) vào ticket; tester đọc rồi viết vector.
- tester: `packages/content-schema/test-vectors/arrange-board.json`, `status: proposed`, ≥ 15 ca, hàm `arrange_board(block, placed, actions, rules) -> {placed, locked, wrong_counts, hinted, tries, done, message} | {error}`; ca bắt buộc: mỗi ô một thẻ đúng; `row` có mũi tên và `row` mắt giữa trống (ô giữa trống, hai ô hai đầu là `fixed`); `cycle` không có `fixed` → lỗi `cycle_needs_fixed`; `fixed` không đổi được; Explorer từng ô một (đúng → ô kế; sai → nảy về và đếm; sai `max_tries` → `hinted`; xong khi ô cuối đúng, không nút Xong); Discoverer `check_all` (chấm lần 1 sai 2 ô → 2 ô đúng khoá, 2 thẻ về kho; lần 2 → `done`, `revealed`; đổi chỗ trước khi chấm); khoá lạ → `unknown_card`, `unknown_slot`; `invalid_placed`. `check-vectors` bất biến: số ô = số thẻ đúng, `fixed` ⊆ `slots`, `cycle` có `fixed`. Bản cài tham chiếu trong `reference-engine.mjs`.
- designer: canvas `row`, `cycle`, `axis`, `stack` cho Explorer (từng ô một: ô sáng, thẻ bay vào ô, nảy về) và Discoverer (ráp rồi chấm: nút Kiểm tra, ô khoá, thẻ về kho), iPhone 16 (844) và iPad; trạng thái Reduce Motion; VoiceOver. Hai hình nền giấy cắt SVG mẫu: tầng nước ngầm (*Sông hồ* bài 5) và vòng tuần hoàn nước (*Sông hồ* bài 6), style E, không nét viền, không chữ. Duy duyệt hình trước khi ios-dev làm.
- content-editor: chọn bài mẫu và viết nháp block (chưa qua `convert`): Explorer #8 *Lớn lên* bài 1 vòng đời (`cycle` 3 thẻ, ô mốc) và một bài `axis` (nhỏ → lớn); Discoverer *Sông hồ* bài 1 `row` 4 thẻ có mũi tên, bài 3 `row` mắt giữa trống, bài 5 `stack`, bài 6 `cycle` có tên mũi tên, câu 5 bài 6 `axis`. Dùng lại ảnh có sẵn của bài; ảnh mới theo chính sách ảnh thật.

**Đợt 1 · code, 4 layout `row`, `cycle`, `axis`, `stack` (sau `claim_check`; `row` thêm vào đợt này theo Duy 28/11 tối)**
- dev: `block.schema.json`, `quiz_item` format mới, zod, fixture hợp lệ và không hợp lệ; `thinking_tool` ở `lesson.schema.json` và `convert` đọc frontmatter; `content-cli` `convert` (block `### arrange` với `#### slot`, `#### card`, dòng `fixed:`, `layout:`; quiz `#### slot`/`#### card`), `validate` (layout trong `arrange_layouts`, số thẻ trong `arrange_card_count`, `cycle` có `fixed`, mỗi ô có `answer` trỏ thẻ có thật, thẻ không trùng ô, ảnh bắt buộc theo nhóm, `feedback` ≤ `max_words_en`, `arrange_layout_mismatch`), `build`, `images/aspect` (`background_image` tỉ lệ riêng), bảng format → bản app, `rules.schema.json`. Sinh TTS cho `label`, `feedback`, `arrows`, `messages`.
- ios-dev: `ArrangeBoard` trong ContentModel (Chơi và quiz); `arrangeBoard` trong LessonEngine qua vector; màn `ArrangeStep` dùng chung component "đặt thẻ vào ô" với `order_sequence` (quiz-system 4.2) và kệ của SK-059, SK-073; bốn cách vẽ bảng; Explorer từng ô một, Discoverer ráp rồi chấm; quiz câu 5 chấm như OS (`max_tries` 2, giải thích sau); XP: Chơi `xp_game_complete`, quiz `xp_per_correct`; tự đọc theo nhóm tuổi; VoiceOver: thẻ có action "Đặt vào <ô>" từng ô (Explorer: chỉ "Đặt vào ô đang sáng"), ô mốc đọc "đã đặt sẵn", nhãn không lộ đáp án (SK-054); Reduce Motion. Chạy một lần trên iPhone 16. *(rà 28/11 tối)* Component dùng chung "đặt thẻ vào ô" phải **tách hành vi theo nhóm tuổi**: Explorer `one_slot_at_a_time` không cho lấy thẻ ra khỏi ô; Discoverer/Scientist `check_all` cho lấy ra và đổi chỗ trước khi chấm (quiz-system 4.2).
- content-editor: hoàn thiện mẫu đợt 0 trong file bài thật; `TEMPLATE.md` mục Chơi và câu 5 thêm khung `arrange_board`, (mục Chơi Discoverer đã đổi từ khay sang giỏ ở lượt TEMPLATE của SK-081; lượt này chỉ thêm `arrange_board` vào mục đó; *rà 28/11 tối*). Thứ tự sửa TEMPLATE: SK-081 → SK-080 → SK-083; không sửa cùng lúc với SK-081, SK-083.
- tester: vector sang `confirmed`; rà diff; UI test một bài Explorer và một bài Discoverer.

**Đợt 2 · `tree`, `table`, `groups`/`venn`**
- Như đợt 1 cho ba layout còn lại; `groups` dùng lại `sortIntoGroups` và vector SK-071; `venn` thêm nhóm "cả hai".
- **`groups` 2 ngăn thay `multi_choice` ở bài mới** (quyết định 13): `TEMPLATE.md` ghi; `validate` cảnh báo mức thấp `multi_choice_prefer_groups` cho câu `multi_choice` ở bài có `created` sau ngày đợt 2 phát hành (đ, dev chốt cách nhận biết "bài mới", ví dụ theo ticket của chủ đề hay theo frontmatter). 77 câu cũ đổi khi mở lại bài, không đổi hàng loạt.
- Bài *Sông hồ* 7 (`table`), câu 5 bài 7 (`tree`): content-editor viết ở SK-079 / SK-081 khi đợt này xong. (Bài 1, 3 `row` đã ở đợt 1.)
- *(rà 28/11 tối; Duy chốt 28/11 ở `learning-philosophy.md` mục 2: Discoverer = "hệ thống hoá và khám phá quy luật")* **Dạng rút luật cho Discoverer**, dùng `table` (đợt này) và `row` (có từ đợt 1), không thêm format: `table` so sánh 3–4 ví dụ → bé chọn luật đúng; `row` dự đoán ca tiếp theo (ô cuối trống, bé chọn thẻ). Nằm ở câu 5 của bài giữa chủ đề ("luật là gì?", không chỉ "ráp lại"). Dev ghi cách khai báo (ô "luật" là một `slot` có `answer`, hay `follow_up` kéo lên trước beta) vào ticket; chưa chốt (đ).

**Đợt 3 · sau beta:** `follow_up`, `distractors`, `balance` (biến thể `claim_check`), `web_effect` (Scientist). Không nằm trong ticket này; mở ticket mới khi tới.

## Ngoài phạm vi

- Thay 78 khay Discoverer *(rà 28/11 tối)* và lộ trình từng chủ đề (SK-079, SK-081).
- `claim_check`, `skill`, `key_point` (Đợt 2 quiz-system, ticket riêng).
- Tổng kết hiện lại hình tư duy (mục 5 của đề xuất): làm sau khi `thinking_tool` có ở bài, ticket riêng.
- Chuyển 65 câu `order_sequence` sang `arrange_board`.
- Android, CMS.

## Tiêu chí nghiệm thu

Đợt 0:
- [ ] Hình dạng block, câu quiz và tên trường ghi ở ticket; tester xác nhận đủ để viết vector.
- [ ] Vector `arrange-board.json` ≥ 15 ca, đủ ca bắt buộc ở trên; `check-vectors.mjs` và `run-reference.mjs` OK.
- [ ] Canvas: 8 artboard (4 layout × Explorer, Discoverer) trong `design/play-ui/project/`, vừa 844 pt, đủ trạng thái; 2 hình nền SVG; Duy duyệt.
- [ ] Nháp block mẫu cho 6 bài (2 Explorer #8, 4 *Sông hồ*: bài 1, 3, 5, 6) và 1 câu quiz `axis` nằm trong ticket hoặc file bài (dạng `>` nháp), content-editor ghi ảnh cần thêm.

Đợt 1:
- [ ] content-schema: fixture `arrange_board` Chơi và quiz hợp lệ qua; `cycle` không `fixed` → lỗi `cycle_needs_fixed`; layout ngoài `arrange_layouts` nhóm → lỗi `arrange_layout_not_allowed`; số thẻ ngoài khoảng → lỗi `arrange_card_count`; `thinking_tool` ngoài 12 giá trị → lỗi; `schema_version` vẫn 1.
- [ ] `validate`: lệch `thinking_tool` và layout → cảnh báo `arrange_layout_mismatch` đúng dòng. `validate content` 0 lỗi; `build` chặn gói mới cho bản app cũ theo bảng format; `check-pack` OK.
- [ ] Swift `arrangeBoard` qua 100% vector; unit SKKit một lượt trên iPhone 16.
- [ ] iPhone 16, Explorer #8 bài 1 (`cycle`, 3 thẻ, ô mốc): ô sáng theo chiều mũi tên; chạm thẻ sai → nảy về, không dấu sai, không đọc gợi ý lần 1; chạm thẻ đúng → vào ô, ô kế sáng; sai lần 2 → thẻ đúng sáng; không nút Xong; xong → câu khen, mũi tên sang Quiz (*sửa 29/11 tối theo tester: Explorer không có XP theo SK-040, nên không có `xp_game_complete`; XP Chơi chỉ áp Discoverer*). Reduce Motion: không nảy.
- [ ] iPhone 16, *Sông hồ* bài 5 (`stack` 4 tầng có nhãn, nền giấy cắt): đặt 4 thẻ, đổi chỗ được trước khi chấm; chấm lần 1 sai 2 → 2 ô đúng khoá, 2 thẻ về kho; lần 2 → kết quả. Bài 6 `cycle` 4 bước có ô mốc và tên mũi tên.
- [ ] iPhone 16, *Sông hồ* bài 1 (`row` 4 thẻ có mũi tên) và bài 3 (`row` mắt giữa trống, hai đầu đặt sẵn): ráp rồi chấm như OS; Explorer: một câu `row` 3 thẻ từng ô một (dùng Explorer #1 bài 3 câu 5 nếu đã viết, không thì fixture).
- [ ] Quiz câu 5 `arrange_board` `axis` ở *Sông hồ* bài 6: `max_tries` 2, giải thích hiện sau, đếm vào sao và `xp_per_correct` như câu khác.
- [ ] VoiceOver và iPad (Duy máy thật): `cycle` 4 ô và `stack` 4 tầng vừa một màn.
- [ ] `TEMPLATE.md` có khung `arrange_board`.

Đợt 2:
- [ ] Ba layout còn lại (`tree`, `table`, `groups`/`venn`) qua các tiêu chí tương ứng; `groups` chạy vector `sort-into-groups.json` không sửa ca nào; cảnh báo `multi_choice_prefer_groups` chỉ bật ở bài mới.

## Phụ thuộc

- Đợt 0 làm được ngay, song song Đợt 2 của quiz-system (không đụng code).
- Đợt 1 sau `claim_check` (quyết định 3), vì cùng cần gộp component "đặt thẻ vào ô". **Duy 28/11 tối chọn "giỏ trước" cho mốc 16/1** (SK-079): không kéo đợt 1 lên trước `claim_check`; pilot Discoverer trước mốc chỉ có giỏ ở bài loại (a). Nếu Đợt 2 quiz-system vẫn chưa có ticket khi đợt 0 xong, PM nhắc Duy mở ticket Đợt 2.
- SK-078 (gói không còn khay) trước đợt 1. SK-079 và SK-081 dùng kết quả ticket này.
- Designer: hình nền giấy cắt làm theo chính sách ảnh (ngoại lệ ở quyết định 5 chỉ cho hình nền sơ đồ, không cho thẻ).
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác.
- **SK-083** *(PM 29/11)*: planner của SK-083 đọc `thinking_tool` (frontmatter bài) và hình dạng `arrange_board`. Đổi tên trường, giá trị `thinking_tool` hay cú pháp `### arrange` thì ghi một dòng vào SK-083 trước khi gộp.

## Quyết định đã ghi

- **Duy 28/11 chiều** (đề xuất mục 12): 1 (một dạng `arrange_board` nhiều layout, không mỗi công cụ một dạng); 2 (bảng 12 × 3; Explorer không dùng timeline, hierarchy, tension, constellation); 3 (ba layout đầu `cycle`, `axis`, `stack`, song song Đợt 2, code sau `claim_check`); 4 (kéo `stack` và `groups` lên trước beta, thay kế hoạch sau beta của SK-043); 5 (hình giấy cắt SVG làm nền `stack`, `cycle`); 6 (mẫu Explorer #8 *Lớn lên* và Discoverer *Sông hồ*); 7 (`cycle` luôn có ô mốc); 11 (Explorer luôn từng ô một); 13 (`multi_choice` bài mới thay bằng giỏ 2 ngăn, câu cũ đổi khi mở lại bài).
- **Duy 28/11 tối: `row` vào đợt 1** (cùng cơ chế `order_sequence`, rẻ; để hai lộ trình mẫu *Sông hồ* và Explorer #1 trọn từ đợt 1). Đợt 1 thành 4 layout `row`, `cycle`, `axis`, `stack`; đợt 2 còn `tree`, `table`, `groups`/`venn`.
- PM 28/11 (chế độ auto): bảng trường và `rules.json` ở trên là (đ), dev chốt tên; Explorer không có `table` trong `arrange_layouts` (mục 6 ví dụ có `table`, mục 10 chấm "Quá sức": theo mục 10); `schema_version` giữ 1; `thinking_tool` là frontmatter tuỳ chọn.
- **Duy 29/11 sáng: theo đề xuất PM** ("ok theo đề xuất tiếp tục làm"; Chờ Duy 11, 5; ghi ở `docs/progress-2026-11-29.md`):
  1. **`arrange_mode` nằm ngoài `authoring`**, cấp nhóm cạnh `max_tries`, như `explorer.play_mode` (SK-071): `rules.json › <nhóm>.arrange_mode`. Engine và app đọc khoá phẳng; `arrange_layouts`, `arrange_card_count` vẫn ở `authoring` (chỉ `validate` dùng). Bảng "Hình dạng" ở trên ghi `authoring.arrange_mode` là bản cũ.
  2. **Không giữ bước nhấc `held`** (khuyến nghị tester T3): bốn hành động nguyên tử `{card}`, `{card, to}`, `{take}`, `{check}`; kết quả không có `held`. App giữ trạng thái "thẻ đang chọn" ở tầng màn (như chế độ từng giỏ một, SK-084 QĐ 10 `held` luôn `null`).
  3. **Câu quiz `arrange_board` chấm hai tầng** (theo dòng ios-dev đợt 1 của ticket "chấm như OS"): `arrangeBoard` lo trạng thái bảng (khoá ô, thẻ về kho, `tries`, `done`, `revealed`) với `max_tries` 2; khi `done`, câu **đúng** nếu `message` là `done` (không phải `revealed`), rồi đưa kết quả đúng/sai đó vào `score_item` như mọi câu (sao, `xp_per_correct`). Không viết lại luật điểm trong `arrangeBoard`. Dev ghi ca vector nối hai tầng nếu cần (tester viết thêm).
  4. Vector `arrange-board.json`: đổi `proposed` → `confirmed` sau khi dev đối chiếu xong ba điểm trên ở đợt 1 (không sửa vector cho khớp code).
  5. Hình (Chờ Duy 5): 8 artboard `Explorer-Arrange-*`, `Discoverer-Arrange-*` và 2 nền SVG duyệt theo đề xuất designer; Duy vẫn xem lại khi mở canvas.
- **PM 29/11 trưa (sau kết quả dev đợt 1):** *Sông hồ* bài 3 `row` mắt giữa trống viết **5 ô, 2 ô mốc ở hai đầu, 3 thẻ bé đặt** (đề xuất dev), giữ `arrange_card_count` Discoverer [3, 6] đếm thẻ bé đặt; bậc 2 không đổi. `arrange_feedback_required` giữ là lỗi ở mọi nhóm (như giỏ). App 0.3.0 khi có `ArrangeStep`: ios-dev đặt `MARKETING_VERSION`, dev ghi vào bảng bản app.
- **PM 29/11 chiều (sau tester và ios-dev; PM chốt, Duy xem lại):**
  1. **SK-080/T12 — câu quiz `arrange_board` ở Explorer:** hướng (b) cho đợt 1: bỏ `arrange_board` khỏi `explorer.authoring.quiz_formats` (Chơi Explorer vẫn có). App chưa có màn câu Explorer; lộ trình Explorer #1 câu 5 bài 3, 8 (`row`) để `topic_route_mismatch` tới đợt 2. Đợt 2 xét hướng (a) (một lần thử, đúng khi `wrong_counts` rỗng); ca 007 giữ `proposed` tới lúc đó.
  2. Tiêu chí "layout ngoài `arrange_layouts` → `arrange_layout_not_allowed`": đợt 1 kiểm bằng unit test (rules trong bộ nhớ), vì `rules.json` và enum schema cùng đúng bốn layout; kiểm bằng nội dung thật ở đợt 2.
  3. Explorer sai lần 1: **theo designer, tự đọc `feedback`** (bé 5–7 chưa đọc chữ; hình designer đã duyệt theo đề xuất 29/11). Tiêu chí đợt 1 dòng Explorer "không đọc gợi ý lần 1" đọc là "không dấu sai, không làm sáng thẻ ở lần 1".
  4. `quiz_answers.answer` của câu `arrange_board` là mảng lần thử `[{board: {ô: thẻ}}]` (ios-dev); thay câu "thêm hình dạng `{slot_key: card_key}`" ở mục Tương thích. Dev kiểm khi làm RPC ghi câu trả lời.
  5. Bản app 0.3.0 cho `arrange_board` (Chơi mọi nhóm, câu quiz Discoverer); cột Explorer của câu quiz giữ `null`.
- **Duy 29/11 sáng: làm đợt 1 ngay** (brief phiên chính, mục F): làm `arrange_board` bốn layout `row`, `cycle`, `axis`, `stack` bây giờ, không chờ `claim_check` (thay câu "Đợt 1 sau `claim_check`" ở Phụ thuộc cho lượt này). Đổi 7 bài Explorer đang chờ và *Sông hồ* bài 1, 3, 5, 6.

## Câu hỏi còn mở

- ~~(Duy) `row` vào đợt 1?~~ **Duy chốt 28/11 tối: có.**
- (Duy, không chặn) Explorer có `table` trong `arrange_layouts` không: mục 6 ghi có, mục 10 chấm Quá sức. PM theo mục 10 (không).
- (dev) Cách nhận biết "bài mới" cho `multi_choice_prefer_groups`.
- (ios-dev) `ArrangeStep` và `order_sequence` gộp thành một component: vì `row` nay ở đợt 1, đề xuất gộp ngay đợt 1 (65 câu `order_sequence` vẫn giữ format cũ, chỉ dùng chung màn). ios-dev chốt, ghi vào ticket.

## Đợt 0 designer (28–29/11)

> Designer làm qua đêm (chế độ auto, PM điều phối). Chỗ ghi "designer chốt qua đêm" là chỗ nhỏ chốt theo khuyến nghị ticket, Duy xem lại. Tiêu chí canvas vẫn để trống vì cần Duy duyệt. Phần vector (tester) và nháp block (content-editor) không thuộc mục này.

### File (chưa publish; phiên chính publish khi Duy chốt)

**8 artboard, mỗi board 390 × 844** trong `design/play-ui/project/`, đặt ở mục "Ráp hình arrange_board" của canvas (y 19180):

| Layout | Explorer: từng ô một | Discoverer: ráp rồi chấm |
| --- | --- | --- |
| `row` | `Explorer-Arrange-Row.dc.html`: trứng → gà con → gà mái, 3 thẻ | `Discoverer-Arrange-Row.dc.html`: *Sông hồ* bài 1, nguồn → suối → sông → biển, 4 thẻ có mũi tên |
| `cycle` | `Explorer-Arrange-Cycle.dc.html`: vòng đời ếch, ô mốc là trứng, 3 thẻ | `Discoverer-Arrange-Cycle.dc.html`: *Sông hồ* bài 6, ô mốc là biển, 3 thẻ, tên 4 mũi tên, nền giấy cắt |
| `axis` | `Explorer-Arrange-Axis.dc.html`: nhỏ → to, chuột · chó · voi | `Discoverer-Arrange-Axis.dc.html`: ít → nhiều nước, giọt mưa · vũng · ao · hồ (mẫu cho câu 5 dạng `axis`) |
| `stack` | `Explorer-Arrange-Stack.dc.html`: ao 3 tầng, vịt · cá · ốc | `Discoverer-Arrange-Stack.dc.html`: *Sông hồ* bài 5, 4 tầng có nhãn, nền giấy cắt |

Cách dùng board:
- Mỗi board có tweak `state` và `reduceMotion`. Chạm trên board để chơi tiếp từ trạng thái đang chọn.
- Explorer có 5 trạng thái: 1 bắt đầu (ô 1 sáng), 2 đúng, 3 sai (nảy về), 4 sai lần 2 (thẻ đúng sáng), 5 xong.
- Discoverer có 6 trạng thái: 1 bảng trống, 2 đã nhấc một thẻ, 3 đặt đủ (đổi chỗ được), 4 chấm lần 1, 5 lần 2 đúng hết, 6 lần 2 vẫn sai (hiện thẻ đúng).

**2 hình nền SVG** trong `design/play-ui/export/arrange-bg/`:
- `nuoc-ngam.svg`: tầng nước ngầm, *Sông hồ* bài 5.
- `vong-tuan-hoan-nuoc.svg`: vòng tuần hoàn nước, *Sông hồ* bài 6.
- Board xem chung: `Art-SongHo-Arrange-BG.dc.html` (1560 × 700). Board hiện mỗi nền hai lần: một lần trơn, một lần có chỗ ô, để thấy ô không che chi tiết chính.
- Cả hai nền theo style E: giấy cắt, `paperE`, không nét viền, không chữ, không gradient, không mũi tên.

**Chữ và hình trên canvas đều là tạm:**
- Hình thẻ là hình giấy cắt vẽ tạm. App dùng ảnh của bài (thẻ vẫn theo chính sách ảnh thật; ngoại lệ ở quyết định 5 chỉ áp cho hình nền).
- Mọi câu (`start`, `done`, `feedback`, nhãn) là nháp designer. Content-editor viết bản thật.

### 1. Cách chơi chung (một component, hai chế độ)

Bé chạm thẻ trong kho rồi chạm ô (hoặc kéo, theo SK-073: thẻ nổi ×1,08, nghiêng −3°). Bảng đổi hình theo `layout`, cách chơi không đổi.

| | Explorer `one_slot_at_a_time` | Discoverer `check_all` |
| --- | --- | --- |
| **Ô** | Ô đang chờ sáng: nền `vang_hoe_light`, lớp dưới `vang_hoe` lệch 7, nâng 4. Ô chưa tới lượt là lỗ lõm (`surface_sunken`, `shadow.sunken`) | Mọi ô trống là lỗ lõm. Khi đang nhấc một thẻ, ô nhận được chuyển sang vàng hoè nhạt (#F3DDA6, tức `vang_hoe_light` pha giấy 50 %, *designer chốt qua đêm*) |
| **Chạm thẻ** | Thẻ vào ô đang sáng, không cần chạm ô | Thẻ nhấc lên: lệch 6, nghiêng −3°, ×1,06, `shadow.offset_accent`. Chạm ô để đặt. Chạm thẻ trong ô để lấy ra; khi đang nhấc thẻ khác mà chạm ô đã có thẻ thì hai thẻ đổi chỗ, thẻ cũ về kho |
| **Đúng** | Thẻ bay vào ô 220 ms (co 0,8 → 1). Lớp `la_tre` lệch (4, 5) trong 0,9 s. Ô kế sáng. Đọc tên thẻ | (chưa chấm) |
| **Sai** | Thẻ nhảy về phía ô rồi về kho (`eHop` 440 ms), mẩu gấp góc 34 (`giay_lom`), ảnh nhạt 50 % trong 0,9 s. Linh vật nghĩ, tự đọc `feedback` (Explorer luôn tự đọc, SK-084). Không dấu X, không rung | — |
| **Sai lần 2** (`max_tries`) | Thẻ đúng trong kho sáng (như SK-084 bậc 2: nền `vang_hoe_light`, lớp dưới 7, nâng 6, nhún `eHint1`) | — |
| **Nút** | Không có nút Xong | Nút mũi tên hai lớp (66, bo 10), nhãn VoiceOver "Xong, kiểm tra" như A2. Bảng chưa đủ thì nút ở trạng thái mờ: `action_disabled` và lớp dưới `action_disabled_under`, chạm không làm gì |
| **Chấm lần 1** | — | Ô đúng khoá: lớp `la_tre` lệch (5, 6) (`shadow.offset_correct`) và triện lá tre 26 ở góc. Thẻ sai trượt về chỗ cũ trong kho 280 ms, có mẩu gấp góc 26. Bong bóng in "Còn n chỗ chưa đúng. Em thử lại nhé." Nút loa đổi nền vàng hoè, nhãn "Nghe gợi ý"; bấm thì đọc `feedback` của từng thẻ vừa về kho (ở Quiz: đọc `hint`). Không tự đọc |
| **Lần 2** | — | Đúng hết: mọi ô khoá lá tre, in và tự đọc `messages.done`, chip XP đóng triện, nút thành "Sang phần Quiz" (`pop`, rồi `nudge` 1,2 s). Vẫn sai: thẻ đúng hiện ở ô sai với `feedback_missed` (nền `vang_hoe_light`, lớp `vang_hoe` lệch 5/6). Ô đã đúng giữ lá tre. Bong bóng in "Đây là thứ tự đúng. Em nhìn lại nhé." |
| **Xong** | Ô cuối đúng: mũi tên đỏ son 84 thay chỗ kho; in và tự đọc `messages.done` | Như hàng trên |
| **Ô mốc (`fixed`)** | Thẻ hiện sẵn, có ghim giấy `nau_dat` 28 ở mép trên, không nhận chạm | Như Explorer |

**Luật ô sáng của Explorer** (vector của tester quyết định thứ tự):
- `row`, `axis`: sáng từ trái sang phải.
- `cycle`: sáng theo chiều mũi tên, bắt đầu từ ô ngay sau ô mốc.
- `stack`: sáng từ tầng trên xuống.

### 2. Bố cục iPhone (390 × 844)

**Khung chung:**
- Explorer: lấy từ màn giỏ Explorer. Header 72 (không chip XP), hàng lời 122, khe 12. Kho 1 hàng, 3 thẻ, mỗi ô 108 × 108 (ảnh 96), bo 20, không chữ.
- Discoverer: lấy từ màn giỏ Discoverer của SK-079. Header 56 có chip "+10 XP", hàng lời 112, khe 10. Kho 4 cột, ô 80 × 104 (ảnh 60, tên 13/1.15, 2 dòng), bo 10. Nút kiểm tra 66 ở đáy.
- Thẻ đã đặt để lại lỗ lõm ở kho. Kho không dồn lại.

**Bảng** (rộng 350, toạ độ trong khung bảng):

| Layout | Explorer | Discoverer |
| --- | --- | --- |
| `row` | Cao 250. 3 ô 96 × 100 ở x 0 · 127 · 254. Mũi tên giấy dài ≈ 27 giữa hai ô | Cao 250. 4 ô 70 × 120 ở x 0 · 93 · 187 · 280. Mũi tên ≈ 19. Tên thẻ 12 px |
| `cycle` | Cao 440. 4 ô 100 × 100 xếp hình thoi (trên · phải · dưới · trái), mũi tên cong theo chiều kim đồng hồ. Giữa vòng là ao giấy trang trí | Cao 420, trên nền `vong-tuan-hoan-nuoc`. 4 ô 100 × 122 ở bốn góc (cách mép 14–16). Ô mốc "biển" ở dưới trái. Mũi tên cong; nhãn mũi tên là thẻ giấy ở giữa mũi tên (EN Phudu 13 + VI 12) |
| `axis` | Cao 280. 3 ô 100 × 100. Dưới ô là nêm giấy mảnh → dày; hai đầu là chấm giấy nhỏ và chấm giấy to, không chữ | Cao 290. 4 ô 79 × 120. Nêm giấy ở y 172; hai đầu là thẻ chữ ("Less water · Ít nước", "More water · Nhiều nước"). Mốc số đo (`ticks`, bậc 3) là thẻ giấy nhỏ dưới nêm, thẳng cột với ô (chưa vẽ trên canvas) |
| `stack` | Cao 450, nền ao 3 tầng (mặt nước · giữa nước · đáy bùn). Ô 110 × 110 giữa mỗi tầng | Cao 420, trên nền `nuoc-ngam`. 4 tầng cao 105. Ô 120 × 96 bên phải (x 222). Nhãn tầng là thẻ giấy bên trái (EN Phudu 15 + VI 12) |

**Chiều cao dài nhất:**
- Discoverer `cycle`/`stack`: 16 + 56 + 10 + 112 + 10 + 420 + 10 + 104 + 10 + 10 + 66 + 20 = 844, vừa đúng 844 (đo bằng Chrome: đáy nút kiểm tra ở y 824). Khe thứ hai trước nút là của khoảng giãn.
- Explorer (đo bằng Chrome, lề dưới 22 nên giới hạn là y 822): đáy kho của `cycle` ở y 796, của `stack` (bảng cao 450) ở y 806. Vừa.

**Mũi tên** (*designer chốt qua đêm*):
- App vẽ mũi tên như một mảnh giấy tô màu, không dùng nét. Thân rộng 10 (Explorer) hoặc 8 (Discoverer), đầu 24 × 16 hoặc 20 × 13, bóng `paperE`.
- Màu: trên nền trơn dùng `giay_lom_deep`; trên hình nền dùng `giay`.
- Mũi tên không nằm trong hình nền, để một nền dùng được cho cả Explorer lẫn Discoverer, và cho bài có hoặc không có `arrows[]`.

**Kho khi nhiều thẻ hơn mẫu** (chưa dựng; cần dev và PM xem cùng `arrange_card_count`):
- Explorer 4 thẻ: 4 cột, ô 80 (vẫn ≥ 72). Explorer 5 thẻ: 2 hàng (3 + 2), ô 100, nên bảng phải thấp đi 112. Hệ quả: `row` và `axis` vẫn vừa; `cycle` 6 ô phải thu ô còn 88.
- Discoverer 5 thẻ: 5 cột, ô 62 × 100, tên 12. Discoverer 6 thẻ: 2 hàng 3 cột, ô 108 × 84 (ảnh 46), nên bảng thấp đi 94. Khi đó tầng của `stack` chỉ còn 81 (vẫn chạm được, ≥ 56).
- **Đề xuất (đ):** với `stack` và `cycle` có hình nền, Discoverer nên tối đa 5 thẻ trên iPhone.

### 3. Hình nền (`background_image`)

- **Khung chung:** 350 × 420, tỉ lệ 5 : 6. `images/aspect` nên nhận `background_image` theo 5 : 6 (dev). App phủ nền kín khung bảng, bo theo nhóm tuổi (10 hoặc 20), bóng `paper_3`.
- **Xuất file:** như mọi hình giấy cắt, `content-cli assets` xuất WebP với bóng nướng sẵn (technical-plan B9), không chạy filter lúc chạy.
- **`nuoc-ngam.svg`:**
  - Bốn tầng cao bằng nhau 105: mặt đất (cỏ, cây, mây mưa nhỏ) · đất (rễ, giun, cục đất) · tầng nước ngầm (cát sỏi; nước xanh lấp kẽ; dải xanh nhạt ở đỉnh tầng là mặt nước ngầm) · đá liền (khối đá ghép).
  - Cột x 150–220 để trống cho cây và rễ nối tầng 1 với tầng 2.
  - Ô ở x 222. Nhãn ở x 12.
- **`vong-tuan-hoan-nuoc.svg`:**
  - Bốn góc khớp bốn ô: biển ba lớp sóng (dưới trái) · hơi nước bốc lên (trên trái) · mây và mưa (trên phải) · núi tuyết, sông chảy về biển (dưới phải). Mặt trời ở giữa trên.
  - Giữa vòng để trống cho mũi tên và nhãn.
- **Màu:** gần bảng màu style E, dùng tông tự nhiên dịu: trời #DCE6E4, nước #6E93AE · #4F7A92 · `cham`, đất #9A6E48, cát #D8C08E, đá #7D7368, cỏ #6F9A4E, cây `la_tre`. Không cần token mới, vì đây là màu hình minh hoạ, không phải màu UI.
- **[CẦN KIỂM] Khoa học:**
  - Hình tầng nước ngầm vẽ nước lấp kẽ cát sỏi, nằm trên đá liền (đá không thấm). Đây là mô hình đơn giản thường dùng cho trẻ; content-editor đối chiếu với ý chính bài 5.
  - Hình vòng nước chỉ vẽ bốn chặng của bảng 11.3.

### 4. Giảm chuyển động (tweak `reduceMotion` ở mọi board)

- **Tắt:** lượt hiện, bay vào ô, nhảy về, trượt về kho, `pop`, `eHint1`, nhún nút. Linh vật không đung đưa.
- **Vẫn còn:** ô sáng vàng hoè, lớp lá tre 0,9 s, mẩu gấp góc, thẻ đúng sáng, triện khoá, `feedback_missed`, nút loa vàng hoè.
- Thẻ đổi chỗ ngay. Mũi tên và nền là tĩnh.
- Mỗi màn chỉ có một chuyển động lặp: linh vật đung đưa khi chơi, nút → nhún khi xong.

### 5. VoiceOver (ios-dev, khớp tiêu chí đợt 1)

- **Bảng:** một nhóm, nhãn là tên hình, ví dụ "Vòng tuần hoàn của nước". Ô đọc theo thứ tự `slots[]`.
- **Ô:**
  - Ô trống: "Ô 2 trên 4, trống"; Discoverer `stack` đọc nhãn tầng ("Ô trống: Tầng nước ngầm").
  - Ô có thẻ: "<tên thẻ>, chạm để lấy ra"; khi đã khoá: "<tên thẻ>, đã khoá".
  - Ô mốc: "<tên thẻ>, đã đặt sẵn".
  - Explorer: ô đang sáng đọc "Ô đang sáng".
  - Nhãn ô không lộ đáp án (SK-054). Nhãn mũi tên đọc ở hint của ô đích, ví dụ "Sau mũi tên bay hơi".
- **Thẻ trong kho:** đọc tên thẻ.
  - Discoverer: action "Đặt vào <ô>" cho từng ô trống.
  - Explorer: chỉ có "Đặt vào ô đang sáng".
  - Thẻ đang nhấc có trạng thái "đang nhấc" (`aria-pressed`).
- **Nút kiểm tra:** "Xong, kiểm tra"; khi mờ thì đọc thêm "đặt đủ thẻ trước". Khi xong: "Sang phần Quiz".
- **Bong bóng:** `aria-live` polite.

### 6. iPad (chưa dựng artboard; B7.10: khung giấy 600 canh giữa, nội dung 544, vùng chạm không co)

- **Dọc:**
  - Bảng phóng ×1,55 theo bề ngang (544). Ô `row` Discoverer 4 × 109 × 186. Ô `cycle`/`stack` phóng theo, nền giữ 5 : 6 (544 × 653).
  - Kho: Discoverer 4 cột ô 124 × 150; Explorer 3 cột ô 150.
  - Chiều cao ước 56 + 112 + 653 + 150 + 66 + khe ≈ 1090, vừa 1194.
- **Ngang:**
  - Hai cột. Bảng bên trái, phóng ×1,4 (490 × 588). Bên phải là hàng lời trên, kho lưới 2 cột, nút kiểm tra ở đáy.
  - Tiêu chí đợt 1 "`cycle` 4 ô và `stack` 4 tầng vừa một màn" đạt ở cả hai hướng theo số này. Duy kiểm máy thật.

### 7. Quyết định designer (chốt qua đêm, Duy xem lại)

1. **Ô mốc dùng ghim giấy `nau_dat`.** Không dùng triện đỏ son, vì triện đỏ son là dấu "đã chọn". Không dùng lá tre, vì lá tre là "đúng".
2. **Nút kiểm tra Discoverer dùng lại nút mũi tên A2** ("Xong, kiểm tra"). Nút mờ tới khi đủ ô. Không thêm nút chữ "Kiểm tra" mới.
3. **Nút gợi ý của Discoverer là nút loa ở hàng lời,** đổi sang vàng hoè sau lần chấm 1. Không thêm nút thứ hai trên màn.
4. **Thẻ đúng hiện ở lần 2 dùng `feedback_missed`** (vàng hoè nhạt), giống câu hết lượt ở Quiz, để phân biệt với ô bé tự làm đúng (lá tre).
5. **Explorer xong:** mũi tên thay chỗ kho ở cuối màn (vùng ngón cái), không đặt ngay dưới bảng như màn giỏ, vì bảng `cycle`/`stack` cao.
6. **Trục là nêm giấy,** không phải đường kẻ có mũi tên (không dùng nét).
7. **Nhãn tầng của Discoverer `stack` đặt bên trái, ô bên phải.** Không đặt nhãn trong ô, để ô đã có thẻ vẫn thấy nhãn.

### 8. Điều ios-dev cần biết

- Một `ArrangeStep` gồm bốn cách vẽ bảng. Mỗi layout là danh sách khung ô cộng phần trang trí:
  - mũi tên: `Path` tô màu, sinh từ cung bậc hai giữa mép hai ô;
  - nêm trục;
  - nhãn: thẻ giấy;
  - hình nền.
  Toạ độ ở bảng mục 2 là cho khung 350; app co giãn theo bề ngang bảng.
- Kho, hàng lời, header, chip XP, nút kiểm tra dùng lại component của màn giỏ (`SortStep`, SK-079). Không token mới.
- `order_sequence` cũ có thể vẽ bằng `row` của component này (đúng câu hỏi mở ios-dev ở trên).
- Giảm chuyển động và VoiceOver như mục 4, 5.

### 9. Còn chưa chắc

- Số đo do Chrome tính bằng font web; SwiftUI có thể lệch vài pt.
- Chưa dựng artboard iPad và iPhone SE. Trên SE, `cycle`/`stack` Discoverer không vừa nếu không thu nền.
- Chưa vẽ `row` mắt giữa trống (*Sông hồ* bài 3). Hình sẽ là hai ô đầu và cuối có ghim (`fixed`), ô giữa sáng hoặc trống, như ô mốc của `cycle`. Content-editor chốt số thẻ: nếu chỉ một ô trống thì kho chỉ có một thẻ, dưới `arrange_card_count` Discoverer [3, 6].
- Chưa vẽ `axis` có `ticks`.
- Kho 5–6 thẻ chưa dựng (mục 2).
- Hình thẻ giấy cắt chỉ là tạm. Ảnh thật cho các thẻ của *Sông hồ* (nguồn, suối, hơi nước, mây…) là việc content-editor và designer làm ở SK-079 bước C. Ảnh `q4_*` hiện có của bài là cùng một cảnh tô sáng từng đoạn, nên khi thu nhỏ thành thẻ, các thẻ trông gần như nhau.

## Vector đợt 0 (tester 29/11)

> Tester làm qua đêm (chế độ auto, PM điều phối). File: `packages/content-schema/test-vectors/arrange-board.json` (37 case, tất cả `status: proposed`), bản cài tham chiếu `arrangeBoard` trong `test-vectors/tools/reference-engine.mjs`, bất biến và tình huống bắt buộc trong `tools/check-vectors.mjs`, mục README tương ứng.
>
> Hàm: `arrange_board(block, placed, actions, rules) -> {placed, locked, wrong_counts, hinted, tries, done, message} | {error}`.
>
> Đợt 0 chưa đụng code nên hình dạng trường và tên khoá lời nhắn là **lựa chọn tạm của tester**, suy từ bảng "Hình dạng" ở trên cộng mục 4, 9.3, 10 của đề xuất. Dev chốt khi làm đợt 1: chỗ nào chốt khác thì sửa `expected` rồi sửa bản cài tham chiếu, **không sửa vector cho khớp code**. Chốt rồi thì đổi case sang `confirmed` và xoá `decision`.

- **T1 · `placed` là bản đồ `{ô: thẻ}`,** đúng hình dạng `quiz_answers.answer` mà mục "Tương thích" của ticket đã chọn, không phải mảng có thứ tự như `order_sequence`. Kết quả trả cả bảng (gồm ô mốc), input chỉ có ô bé đặt.
- **T2 · Thứ tự ô là thứ tự `slots[]`,** không suy từ `arrows[]`. `row`, `axis` trái → phải; `stack` trên → xuống; `cycle` thì ô sáng đầu tiên là ô **ngay sau ô mốc đầu tiên** rồi vòng lại. `arrows[]` chỉ là trang trí và nhãn, nên trong vector chỉ giữ `from`, `to` để kiểm khoá ô có thật. Hệ quả: biên tập phải viết `#### slot` theo đúng chiều mũi tên.
- **T3 · Bốn hành động nguyên tử, không mô hình "thẻ đang nhấc":** `{card}` (Explorer: đặt vào ô đang sáng; `check_all`: mới nhấc, lời nhắn `pick_slot`), `{card, to}` (đặt vào ô, kể cả kéo), `{take}` (nhấc khỏi ô về kho, chỉ `check_all`), `{check: true}`. Lý do: hình dạng kết quả ở ticket không có `held`. Nếu dev muốn giữ bước nhấc như `sort_into_groups` thì phải thêm trường vào kết quả; tester viết thêm ca trong ngày.
- **T4 · `wrong_counts` đếm theo THẺ, mỗi lần đặt sai một lần:** Explorer đếm khi thẻ nảy về kho; `check_all` đếm lúc chấm, mỗi thẻ nằm sai ô tăng 1. Nhấc ra, đổi chỗ, chạm ô đã khoá đều **không** tính sai. Số này chỉ để PM xem sau playtest, không gửi lên server.
- **T5 · Explorer: `hinted` sáng theo Ô, không theo thẻ.** Sai ≥ `max_tries` lần **cộng dồn trong ô đang sáng** thì `hinted` = `[thẻ đúng của ô đó]` (một phần tử); đếm về 0 khi sang ô khác. Giống luật "cộng dồn trong giỏ" của SK-071/T7.
- **T6 · `check_all` không tự sáng: `hinted` luôn rỗng.** Nút gợi ý của Discoverer (nút loa, mục 1 phần designer) chỉ đọc `feedback`/`hint`, không làm sáng thẻ nào, nên không có trạng thái để trả về.
- **T7 · `tries` là số lần bấm Kiểm tra đã dùng.** Explorer luôn 0 (không có nút Xong; `{check}` trả `no_check`, `{take}` trả `no_take`). Bấm khi bảng chưa đủ thẻ không tính (`fill_all`), vì lần chấm là tài nguyên hiếm.
- **T8 · Hết lượt mà còn ô sai: `done: true` + `message: "revealed"`,** `placed` **giữ nguyên** những ô bé làm đúng, không ghi đè đáp án. App lấy đáp án từ `slots[].answer` để hiện thẻ đúng (`feedback_missed`), nên phân biệt được ô bé tự làm đúng (lá tre) với ô app hiện hộ.
- **T9 · Xong rồi thì mọi hành động sau bị bỏ qua,** lời nhắn giữ `done`/`revealed` và `tries` không tăng. Bảng đã chuyển sang nút Sang phần Quiz.
- **T10 · Ô mốc do engine điền, không nằm ở input.** `fixed[]` làm ô hiện sẵn thẻ `answer` và nằm trong `locked` ngay từ đầu; ghi ô mốc vào `placed` là `invalid_placed`. Chạm vào ô mốc hay thẻ của nó trả `fixed.<ô>`, không đổi gì, không tính sai.
- **T11 · Bốn mã lỗi, kiểm theo thứ tự:** `cycle_needs_fixed` → `unknown_card`, `unknown_slot` → `invalid_placed`. `invalid_placed` gồm: một thẻ ở hai ô; ghi ô mốc vào `placed`; riêng Explorer còn có thẻ sai nằm trên bảng và ô đã điền không liền mạch từ ô đầu.

**Khoá lời nhắn đề xuất** (app map sang chữ, không phải chữ): theo thẻ `placed.<thẻ>`, `wrong.<thẻ>`, `took.<thẻ>`; theo ô `closed.<ô>` (ô không nhận chạm), `fixed.<ô>`, `empty.<ô>`; trơn `start`, `done`, `revealed`, `check_partial`, `fill_all`, `pick_slot`, `no_check`, `no_take`.

**Cần dev hoặc Duy chốt (không chặn đợt 0):**
1. `rules.arrange_mode` phải nằm chỗ engine đọc được (cạnh `max_tries`), không phải trong `<nhóm>.authoring.*` vốn chỉ dành cho `validate` — cùng ý đã ghi ở SK-071 cho `play_mode`. Bảng `rules.json` ở ticket đang để trong `authoring`.
2. Có giữ bước "nhấc thẻ lên" trong kết quả không (T3). Nếu có thì kết quả thêm `held` và vector thêm khoảng 4 ca.
3. Câu quiz `arrange_board` chấm bằng chính hàm này hay bằng `score_item` (`max_tries` 2, giải thích sau)? Vector đợt 0 chỉ mô tả trạng thái bảng; phần điểm, sao, XP chưa có ca nào.
4. Ô "luật" của dạng rút luật Discoverer (đợt 2, `table`/`row`): là một `slot` có `answer`, hay `follow_up`. Chưa có ca.

## Kết quả dev đợt 1 (29/11)

> Dev, chế độ auto (PM điều phối). Không commit, không chạy `build`/`tts`, không đụng DB. Ba quyết định Duy 29/11 sáng đã áp: `arrange_mode` cấp nhóm ngoài `authoring`; không có `held` (bốn hành động nguyên tử); câu quiz chấm hai tầng.

### Hình dạng đã chốt (content schema v1, `schema_version` vẫn 1, chỉ thêm)

- `common.schema.json`: `ThinkingTool` (12 giá trị), `ArrangeLayout` (đợt 1: `row`, `cycle`, `axis`, `stack`), `ArrangeSlot {key, label?, answer}`, `ArrangeCard {key, label, image?, feedback?}`, `ArrangeArrow {from, to, label}`, `ArrangeTick {slot, label}`, `ArrangeAxis {ends {low, high}, ticks?}`.
- Chơi: `block.schema.json` `ArrangeBoard` = `id, key, type: arrange_board, version, min_app_version?, prompt, layout, slots (2–8), cards (2–8), fixed?, axis?, arrows?, background_image?, messages {start, done}`; có trong `PlayBlock` và `Block`.
- Quiz: `quiz-item.schema.json` `ArrangeBoardItem` = trường chung của câu + `layout, slots, cards, fixed?, axis?, arrows?, background_image?` (không `options`).
- Bài: `lesson.thinking_tool?` (sau `ai_draft`).
- Luật chéo (`scripts/lib/refs.mjs`, mã ở đầu thông báo): `cycle_needs_fixed`; `arrange_answer_unknown`, `arrange_answer_twice`, `arrange_card_slot_count` (số thẻ = số ô, mỗi thẻ là đáp án đúng một ô, kể cả thẻ của ô mốc); `arrange_fixed_unknown`, `arrange_all_fixed`; `arrange_field_layout` (`axis` chỉ ở `axis`, `arrows` chỉ ở `row`/`cycle`, `background_image` chỉ ở `stack`/`cycle`); `arrange_arrow_not_next` (mũi tên nối hai ô liền nhau theo `slots[]`; `cycle` thêm ô cuối → ô đầu), `arrange_arrow_unknown`, `arrange_arrow_twice`; `arrange_tick_unknown`.
- Quyết định dev:
  1. **Mũi tên:** app luôn vẽ mũi tên giữa các ô liền nhau của `row` và `cycle` (vòng: cả ô cuối → ô đầu); `arrows[]` chỉ ghi **mũi tên có nhãn** (`label` bắt buộc). Vector giữ `arrows[].from/to` không nhãn vì vector bỏ chữ hiển thị; không mâu thuẫn.
  2. **`fixed`** không có thì bỏ khoá (không ghi `[]`); engine coi thiếu là `[]`.
  3. **`arrange_card_count` đếm thẻ bé phải đặt** = `cards` trừ thẻ của ô mốc (theo cách designer đếm: "vòng đời ếch, ô mốc là trứng, 3 thẻ" = 4 ô, 3 thẻ).
  4. **`feedback`** bắt buộc ở thẻ Chơi bé phải đặt (`arrange_feedback_required`, như giỏ), không bắt buộc ở thẻ câu quiz (đã có `hint`, `explanation_*`) và thẻ của ô mốc.
  5. **Hình câu hỏi** của câu `arrange_board` không được đòi (bảng là hình); hình thẻ đòi qua chỗ ảnh mới `arrange_card` (`image_required` Explorer và Discoverer → `age_image_required`).
  6. **Layout trong schema chỉ bốn** của đợt 1 (bảy layout không rẻ: `tree` cần `parent/branch`, `table` cần `row/col`, `groups` chấm theo nhóm, chưa chốt). Đợt 2 thêm giá trị enum (chỉ thêm). **ios-dev:** gặp `layout` lạ thì coi cả block Chơi / câu như loại lạ (bỏ, ghi analytics), như `type` lạ.
  7. `arrange_layouts` trong `rules.json` hiện chỉ ghi bốn layout đợt 1 ở cả ba nhóm (rules.schema nhận đủ tám tên để đợt 2 chỉ sửa rules.json); ticket ghi thêm `groups` (Explorer), `tree, table, groups` (Discoverer), thêm khi schema có.
  8. Dạng Chơi cũng có bảng bản app (`PLAY_FIRST_APP_VERSION` trong `src/validate/format-renderers.ts`): `sort_into_groups` 0.1.0, `arrange_board` `null`. Format quiz `arrange_board` `null` ở cả hai cột. Mã `format_not_rendered` dùng chung (cảnh báo ở `validate`, lỗi ở `build`, `/play/type` hay `/quiz/<i>/format`).

### `rules.json` (đã sửa)

| Khoá | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- |
| `arrange_mode` (cấp nhóm) | `one_slot_at_a_time` | `check_all` | `check_all` |
| `authoring.play_types` | `sort_into_groups`, `arrange_board` | `sort_into_groups`, `arrange_board` | `arrange_board` |
| `authoring.quiz_formats` | thêm `arrange_board` | thêm `arrange_board` | thêm `arrange_board` |
| `authoring.arrange_layouts` | `row, cycle, axis, stack` | `row, cycle, axis, stack` | `row, cycle, axis, stack` |
| `authoring.arrange_card_count` | `[3, 5]` | `[3, 6]` | `[4, 6]` |
| `authoring.image_required` | thêm `arrange_card` | `["arrange_card"]` | `[]` |

### `validate` (mã mới)

| Mã | Mức | Khi nào | Chỗ |
| --- | --- | --- | --- |
| `arrange_layout_not_allowed` | lỗi | layout ngoài `arrange_layouts` của nhóm | `/play/layout`, `/quiz/<i>/layout` |
| `arrange_card_count` | lỗi | số thẻ bé phải đặt ngoài `arrange_card_count` | `/play/cards`, `/quiz/<i>/cards` |
| `arrange_feedback_required` | lỗi | thẻ Chơi bé phải đặt thiếu `feedback.*` | `/play/cards/<j>` |
| `arrange_layout_mismatch` | cảnh báo | `thinking_tool` lệch layout của Chơi / câu 5 theo bảng ở mục "Hình dạng" (giỏ `sort_into_groups` tính là `groups`; câu 5 `picture_bar_chart` tính cho `comparison`) | dòng `layout:` (hay `type:` / `format:`) |
| `cycle_needs_fixed` và các `arrange_*` của content-schema | lỗi (`schema`) | xem trên | dòng tương ứng |
| `format_not_rendered` | cảnh báo / lỗi build | chưa app nào vẽ `arrange_board` | `/play/type`, `/quiz/<i>/format` |

`## Lộ trình` (SK-081): danh sách 12 hình tư duy nay đọc từ content schema; R6 (`topic_route_mismatch`) so thêm `thinking_tool:` của khối bài với frontmatter bài (bài chưa ghi thì không so).

### Cú pháp markdown chính xác

**Frontmatter bài:** thêm một dòng tuỳ chọn `thinking_tool: <một trong 12 hình>` (vd `thinking_tool: feedback_loop`), đặt sau `ai_draft:`.

**Chơi** (`## Chơi`, đúng một `###`):

```
### arrange
id:
type: arrange_board
version: 1
layout: <row | cycle | axis | stack>
prompt.en: …
prompt.vi: …
fixed: <key ô>, <key ô>                 (tuỳ chọn; cycle bắt buộc ít nhất một)
axis.low.en: …  axis.low.vi: …          (tuỳ chọn, chỉ axis; viết mỗi trường một dòng)
axis.high.en: … axis.high.vi: …
background_image.brief: …               (tuỳ chọn, chỉ stack, cycle; khung 5:6)
background_image.alt.en: …
background_image.alt.vi: …
messages.start.en: …
messages.start.vi: …
messages.done.en: …
messages.done.vi: …

#### slot <key ô>                        (theo thứ tự bảng)
answer: <key thẻ đúng>
label.en: … label.vi: …                 (tuỳ chọn: chữ trên ô, vd tên tầng; không lộ đáp án)
arrow.en: … arrow.vi: …                 (tuỳ chọn, row/cycle: nhãn mũi tên ĐI VÀO ô này từ ô trước)
tick.en: … tick.vi: …                   (tuỳ chọn, axis: mốc số đo dưới ô)

#### card <key thẻ>
label.en: … label.vi: …
image.brief: … image.alt.en: … image.alt.vi: …
feedback.en: … feedback.vi: …           (bắt buộc ở thẻ bé phải đặt; thẻ của ô mốc không cần)
```

**Câu quiz** (thường `### q5`): trường chung như mọi câu (`id`, `format: arrange_board`, `version`, `dok`, `prompt.*`, `hint.*`, `explanation_correct.*`, `explanation_wrong.*`, `misconception:` nếu có), rồi `layout:`, `fixed:`, `axis.*`, `background_image.*` và các `#### slot` / `#### card` y như Chơi; **không** có `messages.*`, không `#### option`; `feedback.*` của thẻ tuỳ chọn; không cần `image.*` của câu.

Luật viết:
- `#### slot` theo **thứ tự bảng**: `row`, `axis` trái → phải; `stack` trên → xuống; `cycle` theo chiều mũi tên (ô đầu thường là ô mốc). Engine sáng ô Explorer theo đúng thứ tự này (T2).
- Mỗi thẻ là đáp án của đúng một ô; số `#### card` = số `#### slot` (thẻ của ô mốc cũng viết).
- Key ô và key thẻ là key trong bài: không trùng nhau, không trùng key khác (đặt tiền tố `arrange_` cho Chơi, `q5_` cho câu 5).
- `arrow.*` ở ô đầu: chỉ `cycle` (mũi tên từ ô cuối về ô đầu); ở `row` là lỗi `md_bad_value`. Mũi tên không nhãn không cần viết (app tự vẽ).
- Số thẻ bé phải đặt (= thẻ − ô mốc): Explorer 3–5, Discoverer 3–6.

**Ví dụ `row`** (Discoverer, *Sông hồ* bài 1; chữ là ví dụ cú pháp, content-editor viết bản thật):

```
### arrange
id:
type: arrange_board
version: 1
layout: row
prompt.en: Follow the water from the hills to the sea.
prompt.vi: Em theo dòng nước từ núi ra biển.
messages.start.en: Tap a card, then a box.
messages.start.vi: Em chạm một thẻ, rồi chạm một ô.
messages.done.en: Well done! The river reached the sea.
messages.done.vi: Giỏi quá! Sông đã ra tới biển.

#### slot arrange_s1
answer: arrange_source

#### slot arrange_s2
answer: arrange_stream
arrow.en: flows down
arrow.vi: chảy xuống

#### slot arrange_s3
answer: arrange_river
arrow.en: joins
arrow.vi: nhập lại

#### slot arrange_s4
answer: arrange_sea
arrow.en: flows out
arrow.vi: đổ ra

#### card arrange_source
label.en: Spring
label.vi: Mạch nguồn
image.brief: Mạch nước nhỏ chảy ra từ khe đá trên núi. Từ khoá tìm ảnh (EN): mountain spring water rocks
image.alt.en: Water coming out of rocks
image.alt.vi: Nước chảy ra từ khe đá
feedback.en: Where does the water start?
feedback.vi: Nước bắt đầu từ đâu?

#### card arrange_stream
…(như trên, 3 thẻ còn lại)
```

**Ví dụ `row` mắt giữa trống** (*Sông hồ* bài 3): `fixed: arrange_s1, arrange_s5` với 5 ô, bé đặt 3 ô giữa. Nếu chỉ một ô giữa trống thì kho chỉ còn 1 thẻ, dưới `arrange_card_count` Discoverer `[3, 6]` → lỗi (xem "Còn chưa chắc").

**Ví dụ `cycle`** (Explorer #8 *Lớn lên*, vòng đời ếch, ô mốc là trứng, bé đặt 3 thẻ):

```
### arrange
id:
type: arrange_board
version: 1
layout: cycle
prompt.en: How does a frog grow?
prompt.vi: Ếch lớn lên thế nào?
fixed: arrange_s1
messages.start.en: Tap the next picture.
messages.start.vi: Em chạm hình tiếp theo.
messages.done.en: Yes! Frogs lay eggs again.
messages.done.vi: Đúng rồi! Ếch lại đẻ trứng.

#### slot arrange_s1
answer: arrange_eggs

#### slot arrange_s2
answer: arrange_tadpole

#### slot arrange_s3
answer: arrange_froglet

#### slot arrange_s4
answer: arrange_frog

#### card arrange_eggs
label.en: Eggs
label.vi: Trứng
image.brief: Đám trứng ếch trong nước. Từ khoá tìm ảnh (EN): frog spawn
image.alt.en: Frog eggs in water
image.alt.vi: Trứng ếch trong nước

#### card arrange_tadpole
label.en: Tadpole
label.vi: Nòng nọc
image.brief: …
image.alt.en: A tadpole
image.alt.vi: Con nòng nọc
feedback.en: What comes out of the egg?
feedback.vi: Cái gì nở ra từ trứng?

#### card arrange_froglet
…
#### card arrange_frog
…
```

Discoverer `cycle` (*Sông hồ* bài 6) thêm `background_image.*` (hình nền `vong-tuan-hoan-nuoc`) và `arrow.*` ở **cả bốn** ô (ô đầu = mũi tên từ ô cuối về, vd `arrow.en: flows back`).

**Ví dụ `axis`** (Explorer, nhỏ → to; Explorer không cần chữ hai đầu):

```
### arrange
id:
type: arrange_board
version: 1
layout: axis
prompt.en: Put them from small to big.
prompt.vi: Em xếp từ nhỏ đến to.
messages.start.en: Tap the smallest one.
messages.start.vi: Em chạm con nhỏ nhất.
messages.done.en: Small, bigger, biggest!
messages.done.vi: Nhỏ, to hơn, to nhất!

#### slot arrange_s1
answer: arrange_mouse

#### slot arrange_s2
answer: arrange_dog

#### slot arrange_s3
answer: arrange_elephant

#### card arrange_mouse
label.en: Mouse
label.vi: Con chuột
image.brief: … Từ khoá tìm ảnh (EN): mouse
image.alt.en: A small mouse
image.alt.vi: Con chuột nhỏ
feedback.en: Find the smallest one.
feedback.vi: Em tìm con nhỏ nhất.
…(dog, elephant như trên)
```

**Ví dụ `stack`** (Discoverer, *Sông hồ* bài 5, 4 tầng có nhãn, nền giấy cắt):

```
### arrange
id:
type: arrange_board
version: 1
layout: stack
prompt.en: What is under the ground?
prompt.vi: Dưới mặt đất có gì?
background_image.brief: [hình vẽ] Nền giấy cắt tầng nước ngầm (design/play-ui/export/arrange-bg/nuoc-ngam.svg)
background_image.alt.en: Layers under the ground
background_image.alt.vi: Các tầng dưới mặt đất
messages.start.en: Put each card on its layer.
messages.start.vi: Em đặt mỗi thẻ vào đúng tầng.
messages.done.en: Well done! Water hides under the soil.
messages.done.vi: Giỏi quá! Nước nằm dưới lớp đất.

#### slot arrange_s1
answer: arrange_grass
label.en: Ground
label.vi: Mặt đất

#### slot arrange_s2
answer: arrange_soil
label.en: Soil
label.vi: Lớp đất

#### slot arrange_s3
answer: arrange_groundwater
label.en: Water layer
label.vi: Tầng chứa nước

#### slot arrange_s4
answer: arrange_rock
label.en: Rock
label.vi: Đá

#### card arrange_grass
…(4 thẻ: label, image, feedback)
```

(Nhãn tầng không được lộ đáp án: nếu thẻ là "nước ngầm" thì nhãn tầng không viết "nước ngầm".)

**Ví dụ câu quiz `axis`** (*Sông hồ* bài 6 câu 5; có chữ hai đầu và một mốc):

```
### q5
id:
format: arrange_board
version: 1
dok: 2
layout: axis
prompt.en: Put them from less water to more water.
prompt.vi: Em xếp từ ít nước đến nhiều nước.
hint.en: Which one holds the most water?
hint.vi: Chỗ nào chứa nhiều nước nhất?
explanation_correct.en: Yes. A lake holds the most water.
explanation_correct.vi: Đúng. Hồ chứa nhiều nước nhất.
explanation_wrong.en: A raindrop is tiny. A lake is huge.
explanation_wrong.vi: Giọt mưa rất nhỏ. Hồ rất lớn.
axis.low.en: Less water
axis.low.vi: Ít nước
axis.high.en: More water
axis.high.vi: Nhiều nước

#### slot q5_s1
answer: q5_drop

#### slot q5_s2
answer: q5_puddle

#### slot q5_s3
answer: q5_pond

#### slot q5_s4
answer: q5_lake

#### card q5_drop
label.en: Raindrop
label.vi: Giọt mưa
image.brief: … Từ khoá tìm ảnh (EN): raindrop
image.alt.en: A raindrop
image.alt.vi: Một giọt mưa
…(puddle, pond, lake)
```

Câu `row` 3 thẻ của Explorer viết như ví dụ `row` (không `arrow.*` thì không có nhãn mũi tên) với `format: arrange_board` thay `type:`.

### JSON ra (để ios-dev đối chiếu)

- Chơi: `{"id","key":"arrange","type":"arrange_board","version":1,"prompt","layout","slots":[{"key","label"?,"answer"}],"cards":[{"key","label","image"?,"feedback"?}],"fixed"?:["…"],"axis"?:{"ends":{"low","high"},"ticks"?:[{"slot","label"}]},"arrows"?:[{"from","to","label"}],"background_image"?,"messages":{"start","done"}}`.
- Câu: trường chung + `"format":"arrange_board","layout","slots","cards","fixed"?,"axis"?,"arrows"?,"background_image"?`.
- Mẫu hợp lệ: `packages/content-schema/fixtures/variants/play-arrange-board.json` (Chơi `row`, có `thinking_tool`), `quiz-arrange-board-axis.json` (câu 5 `axis`).
- Chấm câu quiz: `arrangeBoard` với `rules.max_tries` (2), xong mà `message == "done"` thì đúng, `"revealed"` thì sai; kết quả vào `score_item` như mọi câu (sao, `xp_per_correct`). Đáp án lưu `quiz_answers.answer` dạng `{slot_key: card_key}`.

### Build, TTS, ảnh, bản app

- `build`: chưa app nào vẽ `arrange_board` nên bảng ghi `null` ở cả format quiz (hai cột) và dạng Chơi → `build` **chặn** gói có `arrange_board` (`format_not_rendered`, lỗi), `validate` chỉ cảnh báo. **`min_app_version` không đổi** (`PACK_MIN_APP_VERSION` vẫn 0.2.0; `thinking_tool`, `arrange_mode` là khoá mới app cũ bỏ qua; Chơi lạ app cũ bỏ bước Chơi). Khi `ArrangeStep` vào app, ios-dev báo bản `MARKETING_VERSION`, dev ghi số vào `FORMAT_FIRST_APP_VERSION`, `FORMAT_FIRST_APP_VERSION_BY_GROUP.explorer`, `PLAY_FIRST_APP_VERSION`; build gói có `arrange_board` khi đó cần `--min-app-version` ≥ bản đó (như quy ước 12/11).
- TTS: chưa chạy. Spoken mới tự vào `tts`/`build` qua schema (không sửa code): `prompt`, `label` ô và thẻ, `feedback`, nhãn mũi tên, `axis.ends.low/high`, `ticks[].label`, `messages.start/done` (test `spoken.test.ts`). PM gọi `tts` + `build` sau khi content-editor đổi bài và ios-dev xong.
- Ảnh: khung `arrange_card` 1:1, `arrange_background` 5:6 (`image-slots.json`); khoá ảnh nền trong file chọn ảnh là `<key block>.background_image` (vd `arrange.background_image`). Thẻ `arrange_board` được tính là "thẻ" trong luật dùng lại ảnh (`image_reused` option_and_card).

### Vector

`arrange-board.json`: đối chiếu 37 ca với ba quyết định, **không ca nào phải sửa `expected`** (vector đã viết theo khoá phẳng `rules.arrange_mode`, bốn hành động nguyên tử, không `held`, và chỉ mô tả trạng thái bảng). Cả 37 ca đổi `proposed` → `confirmed`, xoá `decision`; ghi chú đầu file và README cập nhật. `check-vectors` OK, `run-reference` 37/37.

**Đề xuất cho tester** (ca nối hai tầng chấm, file `item-scoring.json` hoặc ca mới): câu 5 `arrange_board` Discoverer, `max_tries` 2: (a) lần chấm 1 đúng hết → `done` → `score_item` đúng ở lần thử 1 (XP `xp_per_correct`); (b) lần 1 sai, lần 2 đúng hết → `done` → đúng ở lần thử 2 (không XP lần đầu, theo luật `score_item` hiện có); (c) lần 2 vẫn sai → `revealed` → sai. Cần chốt "số lần thử" đưa vào `score_item` = `tries` của bảng.

### Còn chưa chắc

- *Sông hồ* bài 3 `row` mắt giữa trống: nếu chỉ một ô giữa trống (3 ô, 2 mốc) thì 1 thẻ bé đặt < 3 → `arrange_card_count` lỗi. Hai lựa chọn: (a) 5 ô, 2 mốc, 3 thẻ (khớp luật hiện tại); (b) PM hạ min Discoverer hoặc đếm cả thẻ mốc. Dev theo (a) tới khi PM chốt.
- `arrange_layout_mismatch` chỉ so Chơi và câu 5; câu `arrange_board` ở vị trí khác không so.
- `arrange_feedback_required` là lỗi cho mọi nhóm (như giỏ); nếu Discoverer muốn thẻ không có feedback thì PM đổi thành cảnh báo.

## Tester 29/11 chiều

> Tester, chế độ auto (PM điều phối). Không commit, không mở simulator, không `xcodebuild`, không `content-cli build`/`tts` trên `content/`. Vùng sửa: `packages/content-schema/test-vectors/` (vector, `tools/`, README) và mục này. Bản chép markdown để thử nằm trong thư mục tạm của phiên, không nằm trong `content/`.

### Số thật (chạy một lần, 29/11)

| Lệnh | Giờ | Kết quả |
| --- | --- | --- |
| `npm test` ở `packages/content-schema` | 12:12 | 206/206 pass, 0 fail (gồm fixture `play-arrange-board.json`, `quiz-arrange-board-axis.json` và 4 fixture không hợp lệ `arrange-*`) |
| `npm test` ở `tools/content-cli` | 12:12 | 581/581 pass, 0 fail, 78 suite (44,5 s) |
| `check-vectors.mjs` | 12:13 | OK: 9 file vector, 214 case *(trước khi thêm bộ mới; số sau khi thêm ở dưới)* |
| `run-reference.mjs` | 12:13 | OK: 214/214 case khớp |
| `validate content` | **12:13** (content-editor đang sửa `content/`, nên số này là của lúc đó) | **0 lỗi · 311 cảnh báo** · 163 file (21 topic, 142 bài). Mã: `md_needs_check` 151 · `play_legacy_tray` 47 · `key_point_picture` 42 · `alt_words_en` 19 · `topic_route_missing` 18 · `topic_route_mismatch` 13 · `age_words_en` 6 · `warmup_same_format` 5 · `hint_too_long` 5 · `hint_reveals_answer` 5 |
| `check-vectors` + `run-reference` sau khi thêm bộ vector mới | 12:31 | exit 0 cả hai: **10 file vector, 221 case**, tình huống bắt buộc 111/111; **221/221 case khớp** bản cài tham chiếu |

`npm test` của hai gói chạy **trước** khi tester thêm bộ vector mới; hai bộ test đó không đọc `test-vectors/` (đã `grep`), nên không phải chạy lại. Vector có `check-vectors` và `run-reference` làm cổng riêng.

### Tiêu chí đợt 1, phần dev: kiểm bằng bản chép markdown

Cách làm: chép cả `content/` sang thư mục tạm (chỉ `.md` + `rules.json` + `syllabus.json`), thay mục `## Chơi` (hoặc câu `### q5`) của bản chép *Sông hồ* bài 6 bằng từng biến thể, chạy `validate <file> --content-root <bản chép>`. Baseline bản chép: 0 lỗi · 25 cảnh báo.

| Ca | Kết quả thật | Đúng? |
| --- | --- | --- |
| Chơi `arrange_board` `cycle` hợp lệ (4 ô, 1 ô mốc, 3 thẻ bé đặt) | 0 lỗi; chỉ `format_not_rendered` ở `/play/type` dòng 248 | đạt |
| Câu quiz `arrange_board` `axis` hợp lệ (4 ô, 4 thẻ) | 0 lỗi; `format_not_rendered` ở `/quiz/4/format`; **không** đòi ảnh của câu (đúng quyết định dev 5) | đạt |
| Chơi `arrange_board` `cycle` ở **Explorer** (*Lớn lên* bài 1, ô mốc là trứng, 3 thẻ bé đặt) | 0 lỗi; thẻ của ô mốc không bị đòi `feedback` (đúng quyết định dev 4) | đạt |
| `cycle` không `fixed:` | `06…:250 /play/layout [schema] cycle_needs_fixed` — đúng dòng `layout:` | đạt |
| Số thẻ ngoài khoảng (2 ô mốc → 2 thẻ bé đặt) | `…:244 /play/cards [arrange_card_count] … có 2 thẻ bé phải đặt (4 thẻ, 2 ở ô mốc); nhóm discoverer cần 3–6` | đạt (dòng: xem góp ý 2) |
| Câu quiz 3 ô mốc → 1 thẻ bé đặt | `…:598 /quiz/4/cards [arrange_card_count]`, dòng `### q5` | đạt |
| `thinking_tool: loop_feedback` (ngoài 12 giá trị) | `…:11 /thinking_tool [schema] giá trị … không hợp lệ; được phép: sequence, cluster, …` — đúng dòng frontmatter | đạt |
| `schema_version` sau `import` | `1`; `thinking_tool` nằm ở cấp bài; `play` ra đúng thứ tự khoá `id, key, type, version, prompt, layout, slots, cards, fixed, arrows, messages` | đạt |
| `arrange_layout_mismatch` (`thinking_tool: layer`, Chơi `cycle`) | `…:250 /play/layout [arrange_layout_mismatch] cảnh báo: … (hình hợp: stack)` — **đúng dòng `layout:`** | đạt |
| `thinking_tool: feedback_loop`, Chơi `stack` | cảnh báo ở dòng `layout:`, "hình hợp: cycle" | đạt |
| `thinking_tool: spectrum`, câu 5 `axis` | không cảnh báo | đạt |
| 5 thẻ cho 4 ô | `…:244 /play/cards [schema] arrange_card_slot_count: 5 thẻ cho 4 ô` | đạt |
| `axis.*` ở layout `cycle` | `…:254 /play/axis [schema] arrange_field_layout: axis chỉ dùng với layout axis, đang là cycle` | đạt |
| `background_image.*` ở layout `row` | `…:253 /play/background_image [schema] arrange_field_layout: … chỉ dùng với layout stack, cycle` | đạt |
| Hai ô cùng một thẻ | `…:270 /play/slots/2/answer [schema] arrange_answer_twice` — đúng dòng `answer:` | đạt |
| Mọi ô là ô mốc | `…:253 /play/fixed [schema] arrange_all_fixed` — đúng dòng `fixed:` | đạt |
| `fixed:` trỏ ô không có | `…:253 /play/fixed/0 [md_ref_unknown] không có #### slot "arrange_s9". Có phải "arrange_s1"?` | đạt |
| Hai `#### slot` trùng key | `…:269 /play/slots/2/key [schema] key "arrange_s2" trùng trong bài (đã có ở dòng 264)` | đạt |
| Thiếu `axis.high.*` ở câu `axis` | `…:612 /quiz/4/axis/ends/high [schema] ### q5 thiếu axis.ends.high` | đạt |
| `arrow.*` ở ô đầu của `row` | `…:261 /play/slots/0 [md_bad_value] arrow: ô đầu tiên không có mũi tên đi vào` | đạt |

**`build` chặn gói có `arrange_board`:** `import` bản chép *Sông hồ* ra JSON trong thư mục tạm rồi `build --out <tạm>` → **exit 1**, dòng đầu là
`…/06-vong-tuan-hoan-cua-nuoc.json /play/type [format_not_rendered] Chơi arrange_board chưa hiện được ở app 0.1.0 … app cũ sẽ bỏ bước Chơi`, kết thúc "Không build được (853 lỗi). Chưa ghi gì vào …". (852 lỗi còn lại là thiếu clip TTS vì bản chép chưa chạy `tts`; đó là cách gọi của tester, không phải lỗi của dev.) Không chạy `build` trên `content/`.

**`check-pack`:** *chưa kiểm* — `build` chặn nên chưa có gói `arrange_board` để soi.

### SK-081, dev xử lý góp ý: kiểm lại 6 mục

| Mục | Kết quả thật |
| --- | --- |
| (1) bỏ nhánh `route.orphan` chết | `grep orphan` ở `topic-route.ts`: không còn. Dòng `tier: 2` mồ côi ngay dưới `## Lộ trình` → `_topic.md:104 /route [md_unknown_field]` (**lỗi**, chủ đề dừng ở bước 1, luật cấp chủ đề không chạy) — đúng chú thích mới |
| (2) `####` trong khối | `#### the` → `_topic.md:123 /route/3 [md_heading_level]` (lỗi) ✓. `#### card abc` (đúng khuôn) → `topic_route_invalid` cảnh báo + khối mất mọi khoá ("thiếu dòng thinking_tool:, play:, q5:, q6:, tier:") ✓ như README mô tả |
| (3) R2 qua chỗ trống | Bỏ dòng `play:` của khối bài 02 → `_topic.md:123 [topic_play_repeat] "03-song-boi-dat" và "01-song-bat-dau-tu-dau" liền nhau cùng dạng Chơi arrange_board/row` ✓ (hai bài kẹp bài thiếu khối tính là liền nhau). Đặt `play: none` ở khối 02 → **không** có `topic_play_repeat` ✓ (`none` ngắt chuỗi) |
| (4) khối không khớp bài nào | Thêm khối `### 99-khong-co-bai-nay` có `tier: 9` → **đúng một dòng** `topic_route_unknown_lesson`, không đọc dòng trong khối (không có `topic_route_invalid` cho `tier: 9`) ✓ |
| (5) `--topic-summary` trên bài lẻ | In `--topic-summary: …/_topic.md: lần gọi không đủ bài của chủ đề, luật cấp chủ đề không chạy` ✓, không còn "Tổng: 0" |
| (6) `free` → `all_at_once` | `vector.schema.json` `RulePlayMode` chỉ còn `all_at_once`, `one_group_at_a_time`; `grep '"free"'` trong `test-vectors/`: không còn; `check-vectors` và `run-reference` xanh ✓ |

### Vector mới: `arrange-board-scoring.json` (7 case)

Nối hai tầng chấm của câu quiz `arrange_board` theo **quyết định 3 của Duy 29/11 sáng**, theo đề xuất của dev ở mục "Kết quả dev đợt 1". File riêng, **không sửa ca nào** của `arrange-board.json` (37) hay `item-scoring.json` (33).

- Hàm: `score_arrange_item(block, actions, rules) -> {board_message, board_tries, points, try_results, final_correct, tries_used} | {error}`.
- Luật nối (không có luật mới): một lần bấm Kiểm tra **có chấm** = một lần thử của `score_item`; `fill_all` không thành lần thử; mọi lần chấm trừ lần cuối là sai; lần cuối đúng ⇔ `board.message == "done"`. Luật điểm vẫn chỉ ở `score_item` (D1).
- Ca: 001 đúng ở lần chấm 1 → **1 điểm**, `tries_used` 1 · 002 đúng ở lần chấm 2 → **0 điểm**, `final_correct` true · 003 `revealed` → 0 điểm, `final_correct` false · 004 `fill_all` không tiêu lần thử (câu `axis` *Sông hồ* 6) · 005 chưa bấm Kiểm tra → `board_not_done` · 006 lỗi tầng bảng truyền thẳng (`cycle_needs_fixed`) · 007 **`proposed`** (xem T12).
- 001–006 `status: confirmed`. Trạng thái bảng của 002 và 003 trùng chuỗi `arrange-board-023`, `arrange-board-024`.
- **T12 · Câu `arrange_board` ở Explorer chưa có luật tính điểm.** Explorer chạy `one_slot_at_a_time`, không có nút Kiểm tra nên `tries` luôn 0 (T7); ghép thẳng hai tầng thì không có lần thử nào và `score_item` trả `no_tries`. Tiêu chí đợt 1 lại có dòng "Explorer: một câu `row` 3 thẻ từng ô một". Hai hướng để dev/PM chọn: **(a)** câu Explorer tính **1 lần thử**, đúng khi `wrong_counts` rỗng (bé chưa đặt sai thẻ nào), sai khi có sai — khớp "đúng ngay lần đầu thì có điểm"; **(b)** Explorer **không** dùng `arrange_board` ở Quiz, chỉ ở Chơi, và bỏ `arrange_board` khỏi `explorer.authoring.quiz_formats`. Case 007 ghim hành vi hiện tại (`no_tries`) để không ai âm thầm cho điểm. Tester đổi sang `confirmed` khi có trả lời.

**Hàm Swift ios-dev cần có** (để nối vào, không phải viết lại luật):

1. `arrangeBoard(block:placed:actions:rules:)` trong `LessonEngine` — đã ở kế hoạch đợt 1, chạy bộ `arrange-board.json`.
2. Thêm một case vào `ScoringItem` ở `apps/ios/Packages/SKKit/Sources/LessonEngine/ItemScoring.swift`: `case arrangeBoard`, chấm bằng `Try.value(Bool)` (dùng lại hình dạng `{"value": …}` của `true_false`) — tầng bảng đã quyết đúng/sai, `scoreItem` **không** chấm lại bảng.
3. `scoreArrangeItem(block:actions:rules:) -> Result<ArrangeItemScore, …>` (hoặc tên tương đương) gọi `arrangeBoard` rồi `scoreItem`, là nơi chạy bộ `arrange-board-scoring.json`. Trong `LessonPlayer`, màn `ArrangeStep` chỉ cần dựng mảng `[Try]` từ kết quả bảng: `board.tries` phần tử, phần tử cuối là `.value(board.message == .done)`, các phần tử trước là `.value(false)`.
4. Lưu `quiz_answers.answer` vẫn là `{ô: thẻ}` của bảng, không phải mảng lần thử.
5. Đăng ký bộ mới ở `apps/ios/Packages/SKKit/Tests/LessonEngineTests/VectorTests.swift` (bảng `suites`): thêm `("arrange-board-scoring", 5)`, và một nhánh `case "arrange-board-scoring"` ở `Harness.evaluate` của `VectorHarness.swift`. Danh sách suite bên Swift là **liệt kê tay**, nên thêm file vector không làm hỏng test iOS đang có; bộ mới chỉ chưa được Swift chạy tới khi ios-dev thêm hai chỗ này.

`tools/content-cli/test/rules.test.ts` đọc **mọi** file trong `test-vectors/` để so `default_rules`; chạy lại riêng file test đó sau khi thêm bộ mới (12:32): 22/22 pass.

### Lỗi và góp ý cho dev

**Lỗi chặn:** không có.

**Lỗi (không chặn):**

1. **`arrange_layout_not_allowed` hiện không thể bật qua markdown.** `tools/content-cli/src/validate/age-rules.ts:489` so `board.layout` với `authoring.arrange_layouts`, nhưng `content/rules.json` cho **cả ba nhóm** đúng bốn layout của enum `ArrangeLayout` (`packages/content-schema/schema/common.schema.json:94`), nên không có giá trị nào vừa qua được schema vừa rớt luật nhóm. Thử `layout: tree` → `…:250 /play/layout [schema] layout: giá trị "tree" không hợp lệ; được phép: row, cycle, axis, stack`, không phải `arrange_layout_not_allowed`. Mã này chỉ được phủ bằng unit test có sửa `rules` trong bộ nhớ (`tools/content-cli/test/age-rules.test.ts:876`). Không chặn đợt 1 (thông báo schema vẫn dễ hiểu), nhưng tiêu chí nghiệm thu "layout ngoài `arrange_layouts` nhóm → lỗi `arrange_layout_not_allowed`" **chưa kiểm được bằng nội dung thật**; nó chỉ thành thật ở đợt 2, khi enum có 8 layout mà `explorer.arrange_layouts` chỉ có 5. Đề xuất: PM ghi một dòng vào tiêu chí ("đợt 1 kiểm bằng unit test"), hoặc dev bỏ `stack` khỏi `explorer.arrange_layouts` nếu mục 10 của đề xuất thật sự không cho Explorer dùng `stack`.

**Góp ý:**

2. **Dòng của `/play/cards` trỏ về `## Chơi`, không về thẻ.** `arrange_card_count` và `arrange_card_slot_count` in dòng 244 = `## Chơi`, trong khi `#### card` đầu tiên ở dòng 279. `tools/content-cli/src/markdown/convert.ts:628–636` không gọi `ctx.loc.mark` cho `${p}/slots` và `${p}/cards` (chỉ các phần tử con mới có dòng). Một dòng `ctx.loc.mark(`${p}/cards`, <dòng #### card đầu>)` là đủ; `/quiz/<i>/cards` thì rơi về dòng `### q5` nên đã chấp nhận được.
3. **`fixedCards` đếm nhầm khi `fixed` trỏ ô lạ.** `age-rules.ts:493` dựng Set bằng `board.slots?.find(...)?.answer`, ô không có thì nhét `undefined` vào Set, rồi `age-rules.ts:497` in `(… , N ở ô mốc)` với N tính cả `undefined`. Thực tế ít gặp (ô lạ đã là lỗi `md_ref_unknown`/`arrange_fixed_unknown` và `validate` dừng trước), nhưng lọc `undefined` ra là một dòng.
4. **Khối `## Lộ trình` mất sạch khoá khi có một dòng `#### <loại> <key>`.** Đã thấy ở mục (2) phần SK-081: khối 03 báo "thiếu dòng thinking_tool:, play:, q5:, q6:, tier:" và R2 nhảy qua bài đó. Hành vi khớp README, chỉ là hai cảnh báo ấy nên nằm gần nhau trong thông báo để biên tập hiểu nguyên nhân là dòng `####`.
5. **`arrange_feedback_required` chỉ kiểm ở `/play`** (`age-rules.ts:504`). Đúng quyết định dev 4. Nếu sau này có `arrange_board` ở **Khởi động**, thẻ sẽ không bị đòi gì cả — ghi lại để đợt 2 nhớ.

### Chưa kiểm

- Swift `arrangeBoard` và `scoreArrangeItem`: ios-dev chưa có code; không mở simulator lượt này (Duy chốt 29/10: một máy, một lần).
- UI test một bài Explorer và một bài Discoverer (dòng tester của đợt 1): chờ `ArrangeStep`.
- `check-pack`, `tts` cho chữ mới của `arrange_board`, `images/aspect` trên ảnh thật (`arrange_card` 1:1, `arrange_background` 5:6 đã có trong `image-slots.json`, chưa có ảnh để đo).

## content-editor 29/11 chiều

> Content-editor, chế độ auto (PM điều phối), nháp AI. Chỉ sửa `content/` và mục này. Không commit, không chạy `build`/`tts`. **Chưa validate** (agent không có shell): phiên chính chạy `validate` cho hai chủ đề *Sông hồ* và bảy bài Explorer dưới, gửi lại dòng lỗi. Cú pháp theo mục "Kết quả dev đợt 1 › Cú pháp markdown chính xác". Khoá ô, thẻ có tiền tố `arrange_` (Chơi), `q5_` (câu 5). Ảnh chỉ dùng ảnh có sẵn ("Dùng lại hình" ghi đủ `<chủ đề>/<bài>`), trừ **một ảnh mới cần tìm** (cát ướt, *Sông hồ* bài 5).

### Việc 1 · *Sông hồ*: bốn bảng Chơi, câu 5 bài 6, `thinking_tool`, Khởi động

| Bài | Chơi `arrange_board` | Ô · ô mốc · thẻ bé đặt | Bậc | Ghi chú |
| --- | --- | --- | --- | --- |
| 1 | `row` nguồn → suối → sông → biển | 4 · 0 · 4 | 1 | Không nhãn mũi tên (app tự vẽ; nhãn là dấu bậc 3). Thẻ "Nguồn" là ảnh sông băng (`explore_source` đã ba chỗ) |
| 3 | `row` mắt giữa trống: suối xiết cuốn bùn (mốc) → sông chảy chậm → bùn lắng → phù sa bồi ở cửa sông → châu thổ lớn dần (mốc) | 5 · 2 (hai đầu) · 3 | 2 | Theo PM 29/11 trưa |
| 5 | `stack` bốn tầng có nhãn Mặt đất · Lớp đất · Tầng nước ngầm · Lớp đá; thẻ nước mưa · rễ cây · cát ướt · đá gốc; nền `nuoc-ngam.svg` | 4 · 0 · 4 | 3 | Nhãn tầng không lộ thẻ (thẻ tầng ba là "cát ướt", không là "nước ngầm") |
| 6 | `cycle` biển (mốc) → hơi nước → mây → sông; nhãn mũi tên bay hơi · ngưng tụ · rơi thành mưa · chảy về; nền `vong-tuan-hoan-nuoc.svg` | 4 · 1 · 3 | 3 | `arrow.*` ở ô một là mũi tên sông → biển. Câu 5 thay bằng `arrange_board` `axis` ít → nhiều nước (giọt nước · vũng nước · ao · hồ), DOK 2, không `ticks`, `id` để trống |

- `thinking_tool` lên frontmatter cả bảy bài theo `## Lộ trình`: sequence · cluster · causal_chain · cluster · layer · feedback_loop · comparison; bỏ dòng `> Hình tư duy` ở đầu Quiz. Bài 7 (`comparison`) Chơi còn khay cũ, câu 5 còn TF: có thể có cảnh báo `arrange_layout_mismatch`/`topic_route_mismatch` tới đợt 2, đúng.
- Khay `build_tray` bài 1, 3, 5, 6 đã xoá. Ảnh gốc nằm trong khay chuyển sang chỗ còn sống: `tray_spring` → `q3_spring` (bài 1; brief `q1_spring` bài 5 sửa trỏ theo), `tray_seep` → `q2_groundwater` (bài 5). Ảnh chỉ ở khay bỏ hẳn: `tray_lake_end` (bài 1), `tray_spring_pool`, `tray_oasis2` (bài 5).
- `_topic.md`: dòng `>` "Hiện tại" của khối 01, 03, 05, 06 cập nhật. Không sửa bảng "Sáu ý bắt buộc" (xem câu hỏi 2).
- **Khởi động** bài 2, 4, 5, 6, 7: mỗi bài đổi một câu `true_false` sang `single_choice` ba lựa chọn có ảnh, giữ ý và `recall_from`, giữ gợi ý và giải thích cũ khi còn đúng (đã có clip):

| Bài · câu | Ý giữ | Ba lựa chọn (đáp án in đậm) |
| --- | --- | --- |
| 2 · w1 | suối nhập thành sông | **sông lớn** (`explore_join` bài 1) · sông băng · đồi cát |
| 4 · w1 | sông chậm thì cát bùn lắng | **lắng xuống đáy** (`explore_settle` bài 3) · nổi lên · đóng băng (ba thẻ từ câu q2 bài 3). Không dùng w3 vì ảnh sông băng là ảnh giỏ Chơi bài 4 |
| 5 · w3 | có đá cho nước thấm | **sa thạch** · cẩm thạch · đá hoa cương (*Đá và đất*) |
| 6 · w1 | nước thấm xuống thành nước ngầm, không mất | **nước ngầm** (`q2_groundwater` bài 5) · băng · đá. Gợi ý đổi (bản cũ trỏ thẳng ảnh đáp án) |
| 7 · w2 | câu "Em nghĩ sao?" bài 1 | **mưa, tuyết tan, mạch nước trên cao** (`explore_source` bài 1) · biển · đồi cát khô |

  Mỗi ảnh hiện một lần trong lượt Khởi động + Quiz (đã soát từng bài; ghi bảng số chỗ ở Ghi chú cho hoạ sĩ). Hình câu hỏi khác ảnh mọi lựa chọn.

### Việc 2 · Bảy bài Explorer (từng ô một)

| Bài | Layout (ghi chờ SK-071 → làm) | Ô · ô mốc · thẻ bé đặt | `thinking_tool` | Lệch, lý do |
| --- | --- | --- | --- | --- |
| *Chuỗi thức ăn* 3 | `row` lúa → chuột → cú | 3 · 0 · 3 | sequence | Không |
| *Thời tiết và các mùa* 5 | `cycle` Tết (mốc) → nghỉ hè → khai giảng → mùa đông lạnh | 4 · 1 · 3 | feedback_loop | Đề xuất ba ô (Tết đặt sẵn) chỉ còn hai thẻ < 3; thêm ô Mùa đông lạnh (ảnh áo khoác bài 1). Bài 5/6 (bậc 3) mà ba thẻ: vòng năm chỉ có bốn mốc rõ cho bé |
| *Thời tiết và các mùa* 6 | `cycle` xuân (mốc) → hè → thu → đông | 4 · 1 · 3 | feedback_loop | Bài cuối (bậc 4) nhưng vòng bốn mùa chỉ có bốn ô, một ô phải là mốc |
| *Lớn lên* 1 | `cycle` chó con mới sinh (mốc) → chó con lớn dần → chó đã lớn → chó mẹ và đàn con | 4 · 1 · 3 | feedback_loop | Đề xuất có chó già trong vòng: mũi tên cuối chó già → chó con mới sinh nói sai. Thay bằng chó đã lớn (ảnh `explore_pets` *Gọi tên và nhóm động vật* bài 1). Câu q4 (sinh ra → lớn → già) khác bảng |
| *Lớn lên* 5 | `cycle` hạt (mốc) → cây con → hoa → quả → cây khô | 5 · 1 · 4 | feedback_loop | Không (đúng đề xuất năm ô, khác câu q4) |
| *Cây quanh em* 1 | `row` hạt đậu xanh → giá đỗ → cây đậu con | 3 · 0 · 3 | sequence | Đề xuất hàng cây xoài làm sẵn đáp án câu q5 ("A mango seed grows into what?") và câu q6 (`trees_not_from_seeds`), lại cần hai ảnh mới; hàng đậu dùng ảnh có sẵn, gần câu q4 |
| *Bầu trời ngày và đêm* 3 | `row` bình minh có sương → nắng trưa → đèn đường bật (ba hình vẽ của kệ cũ) | 3 · 0 · 3 | sequence | Đề xuất ô đầu đặt sẵn và hai thẻ mỗi ô: SK-080 chấm một thẻ một ô, đặt sẵn thì còn hai thẻ < 3 |

- Thẻ có ảnh, `label` để đọc, `feedback` ≤ 8 từ EN tả điều nhìn thấy hay điều đã học, không nói ô; `messages.start`/`done` mỗi bài; không nhãn mũi tên; không thẻ nhiễu.
- Ảnh gốc nằm trong khay chuyển chỗ: `tray_bucket` → `q1_bucket` (*Thời tiết* 5), `tray_tomato` → từ `fruit` (*Lớn lên* 5), `tray_seedling` → từ `soil` (*Cây quanh em* 1; *Lớn lên* 5 đổi năm chỗ trỏ sang `soil`), ba hình vẽ `tray_sunrise`, `tray_noon`, `tray_streetlights` → ba thẻ `arrange_*` (*Bầu trời* 3). Ảnh chỉ ở khay bỏ hẳn: tượng cú gỗ, chuột đồ chơi (*Chuỗi thức ăn* 3), bàn chải, bát cơm, phao bơi (*Thời tiết* 5), `tray_rooster`, `tray_windows`, `tray_noon_rest` của *Bầu trời* 3. Grep 29/11 cả `content/` (`.md`): không bài nào khác trỏ khoá khay đã xoá.

### Việc 3 · `content/TEMPLATE.md`

- Mục B: frontmatter có dòng `thinking_tool:`; dòng `### tray` nhắc `### arrange`.
- Mục C: khung `### arrange` (Chơi) và `### q5` `format: arrange_board` theo cú pháp dev.
- Mục A: đoạn mới "Ráp hình `arrange_board`" (chọn layout theo `thinking_tool`, thứ tự ô, số thẻ theo nhóm và bậc, `cycle` luôn có mốc và chỉ đặt chặng thật sự nối vòng, mũi tên, nhãn ô không lộ đáp án, ảnh 1:1 và nền 5:6, `feedback`, chế độ theo nhóm tuổi, kiểm trùng với câu `order_sequence`).
- Mục D: dòng `arrange_board` ở bảng QuizItem theo format và Block theo type; `thinking_tool` ở bảng Lesson.

### Khoá cần `tts` (EN và VI; mọi chuỗi mới)

- *Sông hồ* 1: `play` `prompt`, `messages.start`, `messages.done`, nhãn bốn thẻ, bốn `feedback`.
- *Sông hồ* 3: `play` `prompt`, `start`, `done`, nhãn năm thẻ, ba `feedback`.
- *Sông hồ* 5: `play` `prompt`, `start`, `done`, bốn nhãn tầng, nhãn bốn thẻ, bốn `feedback`; w3 `prompt`, `explanation_wrong`, ba nhãn, hai `feedback`.
- *Sông hồ* 6: `play` `prompt`, `start`, `done`, bốn nhãn mũi tên, nhãn bốn thẻ, ba `feedback`; q5 `prompt`, `hint`, hai giải thích, `axis.low/high`, nhãn bốn thẻ; w1 `prompt`, `hint`, ba nhãn, hai `feedback`.
- *Sông hồ* 2 w1, 4 w1, 7 w2: `prompt`, ba nhãn, hai `feedback` (bài 7 `feedback` lựa chọn cát khô trùng chữ câu q3 bài 1).
- Bảy bài Explorer: `play` `prompt`, `start`, `done`, mọi `feedback`; nhãn thẻ (phần lớn trùng chữ món kệ cũ nhưng khoá mới, nên sinh lại).

### Ảnh cần designer

- **Ảnh mới cần tìm (một):** `arrange_wet_sand` (*Sông hồ* 5): cát ướt sũng nước nhìn gần, nước lấp lánh giữa hạt, không người, tay, xẻng, chữ; ảnh chụp, crop 1:1.
- **Nền 5:6 (hai):** chép `design/play-ui/export/arrange-bg/nuoc-ngam.svg` vào chỗ ảnh của *Sông hồ* 5 và `vong-tuan-hoan-nuoc.svg` của *Sông hồ* 6, khoá `arrange.background_image`, mục `own`, `method: "drawn"`, xuất WebP.
- **Crop 1:1 thẻ:** mọi thẻ của mười một bảng và câu q5 bài 6 (ảnh có sẵn, cắt vuông lại quanh chủ thể). Cần xem kỹ: thẻ "Hơi nước" (*Sông hồ* 6, ảnh vũng nước đang khô) có đọc được ở cỡ thẻ không; ao phải trông nhỏ hơn hồ (câu q5 bài 6); suối núi trong vắt cho thẻ "Suối xiết cuốn bùn" (*Sông hồ* 3).
- **Đổi khoá mục ảnh** (ảnh gốc chuyển chỗ, xem trên). Tên khoá đích trong file chọn ảnh ghi ở từng bài là đoán (`quiz.q3_spring`, `vocab.soil`…): dev xác nhận dạng khoá.

### Câu hỏi cho PM (không chặn)

1. **Trùng với câu `order_sequence`:** bảng Chơi hỏi gần cùng thứ tự câu q4 ở *Sông hồ* 1, 6, *Thời tiết* 5, *Cây quanh em* 1, *Bầu trời* 3. Đề xuất đổi câu q4 khi mở lại Quiz các bài đó (không thuộc lượt này).
2. ***Sông hồ* 6, Oak ý sáu** (vòng chạy cả khi lạnh) rời Quiz vì câu 5 cũ bị thay; còn ở ô Học và bài 7 câu w1. PM xem có cần chỗ hỏi trong bài 6 không; nếu không, sửa dòng ý 6 bảng "Sáu ý bắt buộc" ở `_topic.md` (cột Quiz trong `Ghi chú cho dev` bài 6 đã sửa).
3. **Bậc Explorer:** *Thời tiết* 5 (bậc 3) và 6 (bậc 4) chỉ có ba thẻ bé đặt vì vòng năm, vòng mùa có bốn mốc. Giữ ba thẻ, hay thêm mốc (dễ lẫn thứ tự)?
4. **Thẻ "Hơi nước"** (*Sông hồ* 6): nếu bé không hiểu ảnh vũng nước đang khô, chọn (a) bỏ ô Hơi nước (chỉ còn hai thẻ, dưới min) hay (b) thẻ giấy cắt cho cả bốn thẻ.
5. **Tầng đá** (*Sông hồ* 5): nền `nuoc-ngam.svg` vẽ đá liền không thấm; ô Học nói khe đá cũng chứa nước ngầm. Người duyệt chuyên môn xem nền. Nhãn tầng bốn "Lớp đá" và thẻ "Đá gốc" chung chữ "đá" (chỗ dễ của bảng); đổi nhãn thành "Dưới cùng" nếu PM thấy quá dễ.
6. `_topic.md` của *Cây quanh em*, *Lớn lên*, *Sinh vật sống ở đâu?*, *Thời tiết và các mùa* còn nhắc `tray_seedling`, `tray_tomato`, `tray_bucket` ở bảng ảnh: content-editor không mở các file đó lượt này; sửa khi mở lại chủ đề.

## ios-dev 29/11 ngày (đợt 1 app)

*(Chế độ auto, PM điều phối. Không mở simulator, không chạy test: `xcodebuild build-for-testing` scheme `ScienceKids`, đích `generic/platform=iOS Simulator` → **TEST BUILD SUCCEEDED** (app, unit, UI). Riêng engine: biên dịch `LessonEngine/*.swift` bằng `swiftc` trên macOS với một driver đọc `arrange-board.json` → **37/37**.)*

**Đã làm (`apps/ios`)**
- **ContentModel** `ArrangeBoard.swift`: `ArrangeLayout` (đợt 1: `row`, `cycle`, `axis`, `stack`), `ArrangeSlot`, `ArrangeCard`, `ArrangeArrow`, `ArrangeAxis` (`ends`, `ticks`), `ArrangeBoardFields` (thiếu `fixed`/`arrows` = `[]`), Chơi `ArrangeBoard` (`PlayBlock.arrangeBoard`), câu `QuizItem.Answer.arrangeBoard`, `Lesson.thinkingTool` (`ThinkingTool`, chỉ lưu). Layout lạ → block `.unknown(type: "arrange_board")` / câu `.unknown(format:)`, như loại lạ.
- **LessonEngine** `arrangeBoard(block:placed:actions:rules:)` theo vector (bốn hành động nguyên tử, không `held`); `Rules.arrangeMode` đọc khoá phẳng `arrange_mode` (vắng → `check_all`, `arrangeModeMissing` để app cho Explorer từng ô một với manifest cũ). Nối vào `SharedVectors` (`arrange-board`, tối thiểu 15). **Chấm hai tầng:** `ScoringItem.arrangeBoard(answer:)` + `Try.board([ô: thẻ])`; mỗi lần Kiểm tra (bảng đủ) là một lần thử với bảng lúc bấm; đúng ⇔ bảng = đáp án ⇔ engine `done` (không `revealed`); rồi `scoreItem` như mọi câu.
- **LessonPlayer:** `ArrangeSession.swift` (Chơi: mở/khôi phục bảng `arrange_placed` trong tiến độ, `arrangeMove`, ô sáng, bong bóng, lời; câu: dựng lại bảng từ các lần thử + nước đi nháp, `arrangeQuizMove`), `ArrangeBoardGeometry` (thuần, toạ độ bốn layout theo mục 2 designer, co giãn theo bề ngang, iPad tới × 1,55), `Views/ArrangeBoardView` (component "đặt thẻ vào ô" hai chế độ), `Views/ArrangeStep` (màn Chơi), câu Discoverer trong `DiscovererQuestionStep` (nút mũi tên dưới đáy "Done, check", kết quả bằng tờ kết quả như câu khác). XP Chơi `xp_game_complete` (chip Discoverer đóng triện khi xong).
- Explorer `one_slot_at_a_time`: ô sáng vàng hoè nhạt + lớp dưới 7 + nâng 4; chạm thẻ là trả lời; sai nảy về (Giảm chuyển động: không nảy), ảnh nhạt 0,9 s, không dấu sai, tự đọc `feedback`; sai `max_tries` trong lượt ô → thẻ đúng mang bậc 2 SK-084 (VoiceOver "Answer"); đúng → đọc tên, ô kế sáng; không nút Xong, không lấy ra; xong → `messages.done`, mũi tên thay kho.
- Discoverer `check_all`: chạm thẻ (nhấc −6, −3°, × 1,06) rồi chạm ô, hoặc kéo (kéo hệ thống); ô đầy thì đổi chỗ; chạm thẻ trong ô để lấy ra; nút mờ tới khi đủ; chấm lần 1: ô đúng khoá (lá tre + triện), thẻ sai về kho, bong bóng "Còn n chỗ chưa đúng…", nút loa vàng hoè "Nghe gợi ý" đọc `feedback` các thẻ vừa về (không tự đọc); lần 2 vẫn sai → `revealed`: thẻ đúng hiện ở ô sai trên `feedback_missed`, "Đây là thứ tự đúng…".
- Ô mốc: thẻ hiện sẵn, ghim giấy nâu đất 28, không chạm. Mũi tên là dải giấy tô (không nét), có đầu; `cycle` cong ra ngoài; nhãn mũi tên là thẻ giấy; trục là nêm giấy; nền `background_image` dưới `stack`/`cycle`.
- VoiceOver: bảng một nhóm tên là `prompt`; ô theo thứ tự `slots[]` ("Place 2 of 4, empty" / "Empty place: <nhãn>" / "<thẻ>, tap to take it out" / "<thẻ>, locked" / "<thẻ>, placed already" / "<thẻ>, the right card"; Explorer ô sáng có value "The lit place"; hint "After the arrow <tên>"); thẻ kho đọc tên, action "Put in <ô>" từng ô mở (Explorer chỉ "Put in the lit place"), thẻ đang nhấc có value "lifted". Nhãn ô không lộ đáp án.
- Tự đọc khi mở: Explorer `prompt` rồi `messages.start`; Discoverer chỉ `messages.start` (như màn giỏ).
- **17 chuỗi giao diện mới** EN + VI (`lesson.arrange.*`, `Localizable.xcstrings`), gồm hai câu bong bóng `lesson.arrange.check_partial` ("%lld places are not right yet. Try again." · "Còn %lld chỗ chưa đúng. Em thử lại nhé.") và `lesson.arrange.revealed` (chữ nháp designer §1).
- **`MARKETING_VERSION` = 0.3.0** (`apps/ios/Config/Base.xcconfig`; `InfoPlistTests` sửa theo).
- **Câu hỏi mở (ios-dev) — chốt:** `ArrangeBoardView` là component dùng chung cho Chơi và câu `arrange_board`; **chưa** chuyển màn `order_sequence` (`ExplorerOrderSequence`) sang component này ở đợt 1 (65 câu cũ đang chạy và vừa có thang gợi ý SK-084; đổi màn thì phải chạy lại toàn bộ UI test Quiz). Đề xuất gộp ở đợt 2 cùng `tree`/`table`.

**Bài thử** (`apps/ios/TestContent`, chạy bằng `-SKContentFolder`, qua `node scripts/validate.mjs` của content-schema phần `arrange_board`): `explorer/fixture-explorer-arrange/01` (`cycle` ếch, ô mốc trứng, 3 thẻ), `/02` (`row` trứng → gà mái); `discoverer/fixture-discoverer-arrange/01` (`stack` 4 tầng có nhãn, nền; câu 5 `axis` có hai đầu), `/02` (`row` 4 thẻ, 3 mũi tên có tên). Chữ là dữ liệu test, lấy từ ví dụ cú pháp của dev.

**Test mới (chưa chạy):** unit `ArrangeBoardModelTests` (5), `ArrangeBoardExtra` (8: khoá phẳng, cờ chính xác, ba ca hai tầng (a)(b)(c) dev đề xuất, `Try.board` Codable, thứ tự `cycle`), `ArrangeSessionTests` (10: Explorer `cycle` từng ô một, mở bài đọc, lưu bảng; Discoverer `stack` hai lần chấm, `row` đúng ngay, mở chỉ `start`; câu `axis` hai tầng, đúng ngay có XP, dựng lại từ lần thử; hình học vừa bề ngang và vùng chạm); UI `SK080ArrangeUITests` (4: `testExplorerCycleOnePlaceAtATime`, `testExplorerRowReduceMotion`, `testDiscovererStackThenQuizAxis`, `testDiscovererRowRightFirstCheck`).

**Cho dev:** ghi bản app **0.3.0** vào `FORMAT_FIRST_APP_VERSION` (`arrange_board`, cột Discoverer), `PLAY_FIRST_APP_VERSION` (`arrange_board`); **giữ `null` ở `FORMAT_FIRST_APP_VERSION_BY_GROUP.explorer`** cho câu quiz `arrange_board` (đợt 1 app chưa có câu `arrange_board` Explorer: `hasRenderer` bỏ câu, log). Gói có `arrange_board` build với `--min-app-version 0.3.0`. `quiz_answers.answer` của câu này là mảng lần thử, mỗi phần tử `{"board": {ô: thẻ}}` (cùng kiểu `{order: […]}` của `order_sequence`), không phải `{ô: thẻ}` trần; nếu RPC/tester cần khác thì báo.
**Cho designer:** (1) Discoverer `stack`/`cycle` trên iPhone 16 thật (trang 719) cần ≈ 56 + 10 + 118 + 10 + 420 + 10 + 104 + 10 + 66 ≈ 804 → trang cuộn (canvas 844 tính cả thanh trạng thái); đề xuất co bảng 420 → ≈ 340 hoặc kho thấp hơn; (2) Explorer `row`/`axis` 5 ô: ô chỉ còn ≈ 56 (< 72), chưa có spec; (3) bàn tay `fitted` cho ô `order_sequence` (SK-084) chưa có canvas.
**Cho content-editor:** hai câu bong bóng `check_partial`, `revealed` là nháp designer; chưa có clip `ui-voice` (in chữ, không đọc).
**Còn mở / chưa làm:** câu `arrange_board` Explorer (từng ô một, chấm ngầm); gợi ý lần đầu (bàn tay) cho màn ráp hình; ô `ticks` mới vẽ đơn giản (thẻ giấy dưới nêm); iPad chưa xem; không có "thẻ bay vào ô" (thẻ hiện ở ô bằng `pop`); Giảm chuyển động đã tắt nảy/nhấc/xoay nhưng chưa kiểm bằng mắt.

## dev 29/11 chiều (bảng bản app, T12 (b), góp ý tester)

- **Bảng bản app** (`tools/content-cli/src/validate/format-renderers.ts`): `arrange_board` = **0.3.0** ở `FORMAT_FIRST_APP_VERSION` (Discoverer, Scientist) và `PLAY_FIRST_APP_VERSION`; `FORMAT_FIRST_APP_VERSION_BY_GROUP.explorer.arrange_board` giữ `null`.
- **`PACK_MIN_APP_VERSION` giữ 0.2.0; gói có `arrange_board` build với `--min-app-version 0.3.0`.** Lý do: sàn gói chỉ nâng khi app cũ không decode được gói (SK-078); app trước 0.3.0 vẫn decode gói có `arrange_board` (Chơi lạ bỏ bước, câu lạ bỏ câu), nên đây là cổng theo format như SK-026 (quy ước 12/11), đúng đề nghị ios-dev. Không cờ: `build` lỗi `format_not_rendered`, `validate` cảnh báo. Cờ áp mọi chủ đề trong lần build, cả gói thành 0.3.0 (bằng bản app hiện tại). Ghi ở README content-cli và chú thích `PACK_MIN_APP_VERSION`.
- **T12 (b):** bỏ `arrange_board` khỏi `content/rules.json › explorer.authoring.quiz_formats` (Chơi Explorer vẫn có). Câu `arrange_board` ở bài Explorer giờ là lỗi `age_format_not_allowed` (không kèm `format_not_rendered`). `validate content` lúc 12:5x: không bài Explorer nào có câu `arrange_board`.
- **Góp ý tester:** (2) `/play/cards`, `/play/slots` (và `/quiz/<i>/cards|slots`) trỏ dòng `#### card`/`#### slot` đầu (`convert.ts`); (3) `fixed` trỏ ô lạ không thêm `undefined` vào tập thẻ ô mốc (`age-rules.ts`). Có test.
- **`ui-voice/strings.json`:** thêm 1 khoá `lesson.arrange.revealed` (app đọc bằng giọng mascot). 15 khoá `lesson.arrange.a11y.*` là nhãn VoiceOver (giọng hệ thống), không vào file. `lesson.arrange.check_partial` không thêm: app chỉ in bong bóng (không đọc), và câu có `%lld` thì một clip không khớp chữ đã thay số; muốn đọc thì cần câu không có số hoặc clip theo từng số (content-editor/ios-dev chốt). Cả hai câu là chữ nháp designer, chờ content-editor duyệt. Chưa chạy `ui-voice build`.


## designer 29/11 chiều

*(Chế độ auto, PM điều phối. Không commit, không tải ảnh mới, không vẽ AI, không simulator, không `build`/`tts`. Đã chạy `images check` (chỉ đọc cache) trên các chủ đề đã sửa: không lỗi file chọn ảnh, không cảnh báo lệch khung mới. Artboard canvas **chưa** sửa theo spec dưới; số đo tính từ code `ArrangeBoardGeometry` và khung canvas 350.)*

### A. Spec bố cục `ArrangeStep` cho ios-dev

Quy ước: "trang" là chiều cao nội dung đo được (iPhone 16 ≈ 719, SE ≈ 607). Khe giữ nguyên (Discoverer 10, Explorer 12). Bảng luôn **co đều cả hai chiều** (giữ tỉ lệ khung canvas), canh giữa theo ngang: gọi `ArrangeBoardGeometry.of(width: chiều cao bảng × rộng/cao canvas)`. Chữ trên bảng không co dưới sàn: nhãn tầng và nhãn mũi tên EN Phudu ≥ 13, VI ≥ 11; ghim mốc 28 không co. Vùng chạm không bao giờ dưới mức nhóm (Explorer 72, Discoverer 56). Làm như `DiscovererSortLayout.of(height:)`: một struct thuần `ArrangeFit.of(height:layout:slotCount:bankCount:isExplorer:)` trả cỡ hàng lời, bảng, kho và `fits`.

**A1. Discoverer `cycle`/`stack` (khung 5 : 6, canvas 350 × 420)**

Cố định: header 56 + khe 4 × 10 + nút kiểm tra 66 = 162. Cỡ canvas: hàng lời 118 + bảng 420 + kho 104 = 642, tổng 804.

Thứ tự co (dừng ngay khi vừa):
1. Ô kho 104 → **96** (ảnh 60 → 52, tên 2 dòng 13/1.15 giữ).
2. Bảng 420 → **360** (× 0,857; rộng 300).
3. Hàng lời 118 → **100** (đúng sàn của màn giỏ).
4. Bảng 360 → **300** (× 0,714; rộng 250). Sàn cuối.
5. Vẫn dư: `fits = false`, trang cuộn, kéo thẻ phải giữ như màn giỏ.

| Máy | Kết quả | Ô `cycle` | Tầng / ô `stack` |
| --- | --- | --- | --- |
| Canvas 844 | 118 · 420 · 104 | 100 × 122 | 105 / 120 × 96 |
| **iPhone 16 (719)** | dư 85 → kho 96 (−8), bảng 360 (−60), hàng lời 101 (−17). 56 + 101 + 360 + 96 + 66 + 40 = 719 | 86 × 105 | 90 / 103 × 82 |
| iPhone SE (607) | kho 96, bảng 300, hàng lời 100 → 724, dư 117 → cuộn | 71 × 87 | 75 / 86 × 69 |

Bảng 360 trên nền 5:6: mũi tên thân 8 → 7, đầu 20 × 13 → 17 × 11; ô vẫn cách mép nền 12. Nhãn tầng `stack` đặt trong `room = slot.minX − 20 × scale` (bảng 300: ~140 pt, "Tầng nước ngầm" VI 11 xuống 2 dòng, được).

**A2. Explorer `cycle`/`stack`** (ios-dev chưa hỏi nhưng cùng lỗi: canvas 778 / 788 > 719)

Cố định: header 72 + khe 3 × 12 = 108 (khi xong, mũi tên 80 thay kho). Thứ tự co: (1) ô kho 108 → **100** (4 thẻ: 100 → **88**), (2) hàng lời 122 → **108**, (3) bảng co đều tới sàn × 0,8 (`cycle` 4 ô: 352, ô 80; `stack` 3 tầng: 360, ô 88).

| Bài | iPhone 16 |
| --- | --- |
| `cycle` 4 ô, 3 thẻ | dư 59 → kho 100, hàng lời 108, bảng 403 (× 0,916, ô 92) |
| `stack` 3 tầng | dư 69 → kho 100, hàng lời 108, bảng 403 (× 0,896, tầng 134, ô 98) |
| `cycle` 5 ô, 4 thẻ (*Lớn lên* 5) | 108 + 122 + 440 + 100 = 770, dư 51 → kho 88, hàng lời 108, bảng 415 (× 0,943, ô 87) |

**A3. Năm ô trở lên (Explorer 72, Discoverer 56)**

Code hiện tại chia đều một hàng: Explorer `row`/`axis` 5 ô = (348 − 4 × 18) / 5 ≈ **55**; Discoverer `row` 5 ô (*Sông hồ* 3, bài thật) = (348 − 4 × 23) / 5 ≈ **51**, cả hai dưới mức chạm. *Designer chốt qua đêm, Duy xem lại:* **đường rắn hai hàng** (như bàn cờ đi đường), không thu ô.

- **`row` 5–6 ô, Explorer:** ô 96 × 100 ở x 0 · 127 · 254. Hàng trên y 8 đi trái → phải (ô 1–3); mũi tên ô 3 → ô 4 thẳng xuống ở giữa cột 3 (dài 36); hàng dưới y 152 đi phải → trái (ô 4 ở x 254, ô 5 ở x 127, ô 6 ở x 0). Cao bảng 8 + 100 + 44 + 100 + 8 = **260**. Ô sáng vẫn theo `slots[]` nên bé không phải tự đọc đường. Kho 5 thẻ: 3 cột × 2 hàng, ô ≈ 109 × 100, cao 210. Tổng 108 + 122 + 260 + 210 = **700** (vừa 719, không co).
- **`row` 5–6 ô, Discoverer:** ô 92 × 112 ở x 0 · 129 · 258 (khe 37 cho mũi tên ≈ 29). Hàng trên y 8, hàng dưới y 160 (khe 40; có nhãn mũi tên thì khe **48**, thẻ nhãn nằm trong khe, mũi tên rẽ xuống mang nhãn đặt bên trái mũi tên). Cao **280** (288 nếu có nhãn). *Sông hồ* 3: ô 1 (mốc) trên trái, ô 5 (mốc) dưới giữa, kho 3 thẻ 3 cột × 104 → 162 + 118 + 280 + 104 = **664**.
- **`axis`:** không gập (trục ít → nhiều phải là một đường). `axis` không có mũi tên nên khe Explorer 31/18 → **12**, Discoverer 23 → **10**. Explorer 4 ô = (348 − 36) / 4 = **78**; 5 ô = 61 (không đạt). Đề xuất luật nội dung: Explorer `axis` ≤ 4 ô.
- **`cycle` 5 ô, Explorer** (*Lớn lên* 5): bỏ hình elip đều (ô 1 và ô 2 chỉ cách nhau ~10 theo đường chéo, mũi tên âm). Ô **92**, tâm trong khung 350 × 440: ô 1 (175, 60) · ô 2 (300, 196) · ô 3 (250, 374) · ô 4 (100, 374) · ô 5 (50, 196). Khe nhỏ nhất ô 1–ô 2: ngang 33, dọc 44 (mũi tên ≈ 39 sau đệm). Ao trang trí ở giữa (175, 250), rộng ≤ 150.
- **`cycle` 6 ô, Explorer:** ô 84, tâm (175, 50) · (296, 150) · (296, 290) · (175, 390) · (54, 290) · (54, 150). Kho 5 thẻ hai hàng làm tổng 880, co tới ô 60 (< 72): **không vừa iPhone**. Đề xuất luật: Explorer `cycle` ≤ 5 ô; `stack` ≤ 4 tầng (4 tầng 112 + kho 4 thẻ: bảng co còn 415, ô ≥ 88).
- **`cycle` 5 ô, Discoverer** (chưa có bài): ô 88 × 108, tâm trong 350 × 420: (175, 62) · (296, 186) · (250, 350) · (100, 350) · (54, 186). Nền `vong-tuan-hoan-nuoc` chỉ khớp 4 góc; bài 5 ô cần nền riêng.

PM/dev ghi luật: Explorer `axis` ≤ 4, `cycle` ≤ 5, `stack` ≤ 4; Discoverer `cycle`/`stack` có nền ≤ 5 thẻ (đề xuất (đ) cũ). Dạng cảnh báo `validate`, không chặn.

**A4. Bàn tay `.fitted` (ô `order_sequence`, SK-084)**

Bản ios-dev (cao 62 % cạnh ngắn, giữa ô, đáy tay ở đáy ô): ô 96 → tay 46 × 60, che khoảng nửa giữa dưới của ảnh, đúng chỗ chủ thể (ảnh thẻ cắt chủ thể giữa khung). **Chưa ổn.** Spec mới:
- Cao tay = **44 %** cạnh ngắn, trong khoảng **36 … 89 × scale** (ô 96 → 42, scale 0,475 → 32 × 42).
- Đặt ở **góc phải dưới, nằm trong ô:** mép phải tay = rộng − 6, đáy tay = cao − 6 (6 = lề ảnh `s6`). Đầu ngón = (rộng − 6 − 68s + 26s, cao − 6 − 89s + 5s) → ô 96: (70, 50).
- Che ≈ 15 % ô, không đụng thẻ số ở góc trái trên; ô đang gợi ý không bao giờ có triện khoá ở góc phải trên.
- Dùng lại cho thẻ kho Explorer của bảng ráp hình khi `hinted` (một thẻ, T5) dưới Giảm chuyển động: kho 108 → tay 47 (hiện đang `.none`, khác spec SK-084 bậc 2). Discoverer không có `hinted`, giữ `.none`.
- `fittedShare` 0,62 → 0,44; đổi điểm đặt trong `handPlacement(.fitted)`; unit `fittedHandStaysInsideASmallPlace` vẫn đúng.

### B. Ảnh: đã làm (file chọn ảnh, không tải)

Mọi crop là phân số trên ảnh gốc, tính từ ảnh trong cache. `same_as` không mang được crop riêng, nên thẻ cần crop khác ảnh gốc được ghi **đủ nguồn** (chép credit y hệt mục gốc + `crop` mới, `fetch` không báo lệch credit). Ảnh đã gần vuông (lệch ≤ 5 %) thì dùng `same_as`. **Cần chạy `images fetch`** cho các mục crop mới (tải lại bản gốc Commons để cắt; việc của PM/dev, không phải ảnh mới).

1. **Thẻ `arrange_card` 1:1, 11 bảng + câu q5 *Sông hồ* 6** (khoá `arrange.<thẻ>`, `q5.<thẻ>`):
   - Crop vuông mới (24): *Sông hồ* 1 `source`, `stream`, `river`, `sea`; bài 3 `carry`, `slow`, `settle`, `pile`, `delta`; bài 5 `roots`, `bedrock` (lấy hết chiều cao ảnh gốc, bản cũ chỉ 409 px); bài 6 `sea`, `vapour`, `river`, `q5_pond`; *Cây quanh em* 1 `seedling`; *Lớn lên* 5 `seedling`, `pods`; *Chuỗi thức ăn* 3 `rice`, `mouse`; *Lớn lên* 1 `born`, `grown`, `young`; *Thời tiết* 5 `holiday`.
   - `same_as` (ảnh đã vuông, 19): bài 5 `rain`; bài 6 `cloud`, `q5_drops`, `q5_puddle`, `q5_lake`; *Cây quanh em* 1 `seeds`, `sprouts`; *Chuỗi thức ăn* 3 `owl`; *Lớn lên* 1 `grow`; *Lớn lên* 5 `seeds`, `flowers`, `dry`; *Thời tiết* 5 `tet`, `school`, `winter`; *Thời tiết* 6 cả bốn thẻ.
   - *Bầu trời* 3: ba hình vẽ vuông chuyển khoá `tray.tray_sunrise` → `arrange.arrange_sunrise`, `tray_streetlights` → `arrange_streetlights`, `tray_noon` → `arrange_noon` (đổi tên hai file `own` theo khoá mới).
   - Thiếu: `arrange.arrange_wet_sand` (ảnh mới, mục D).
2. **Nền 5:6:** `content/images/own/song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam.arrange.background_image.jpg` và `vong-tuan-hoan-cua-nuoc.arrange.background_image.jpg`, 854 × 1024, xuất từ hai SVG bằng sharp, bóng `paperE` nướng sẵn. Mục `arrange.background_image`, `own`, `method: drawn`.
3. **Đổi khoá ảnh gốc** (dạng khoá theo `slots.ts`: `q3.q3_spring`, `q2.q2_groundwater`, `q1.q1_bucket`, `vocab.fruit`, `vocab.soil`; dự đoán của content-editor đúng):
   - `song-bat-dau-tu-dau` `tray.tray_spring` → `q3.q3_spring` (mục q3 trước là `same_as` tới khay).
   - `nuoc-ngam` `tray.tray_seep` → `q2.q2_groundwater`.
   - `vong-doi-cua-cay` `tray.tray_tomato` → `vocab.fruit`.
   - `muoi-hai-thang` `tray.tray_bucket`: `q1.q1_bucket` đã là bản chép đủ, chỉ xoá mục khay.
   - `cay-moc-len-tu-hat` `tray.tray_seedling`: `vocab.soil` đã là bản chép đủ; ba mục ở `lon-len/vong-doi-cua-cay` trỏ `tray_seedling` (`explore_seedling`, `q4.q4_seedling`, `tray_bean_seedling`) nay trỏ `vocab.soil`.
4. **Dọn mục khay chết** ở 11 bài (bài không còn `### tray`, không mục nào trỏ tới, không brief nào nhắc "ở bài" đó): 69 mục `tray.*`. Giữ `chuoi-thuc-an/moi-loai-mot-vai` `tray.tray_mouse`, `tray.tray_rice` (bài khác còn trỏ). File vẽ cũ `tray_rooster`, `tray_windows`, `tray_noon_rest` vẫn nằm trong `own/bau-troi-ngay-va-dem/`, không mục nào dùng.

### C. Lô 2 (SK-071, SK-079) và Khởi động mới *Sông hồ*

- **Giỏ "River"** `explorer/nui-song-va-bien/04` `tray.tray_rivers`: dải ngang → vuông `{0.17, 0.35, 0.667, 0.5}` (cùng crop thẻ `arrange_stream`).
- **`tray_great_lakes`** *Sông hồ* 4: crop vuông `{0.14, 0, 0.75, 1}`, giữ mặt hồ phía xa và sông đổ vào.
- **Giỏ "Thác nước"** *Sông hồ* 2: `tray.tray_falls` từ hình giấy cắt `explore_steps` sang ảnh chụp *Waterfall Forest* (`nuoc-doi-dang/suong-may-va-giot-nuoc` `tray.tray_waterfall`, crop vuông có sẵn), khác hai ảnh thẻ thác (Whirinaki, Iguazu). **Content-editor cần sửa `image.brief` và `alt` của `#### group tray_falls`**: alt hiện tả lát cắt đá cứng/đá mềm. Đề xuất alt: "A wide waterfall pouring into a dark pool in a mossy forest" · "Thác nước rộng đổ xuống vực nước tối giữa rừng rêu". Giỏ "Canyon" (`canyon_card`) đã là ảnh chụp.
- **Khởi động mới, lựa chọn 3 thẻ 5:2:** 15 mục chưa có, nay đã ghi.
  - Crop 5:2 mới: bài 2 `w1_river`, `w1_glacier`, `w1_dunes`; bài 4 `w1_settle`, `w1_float`, `w1_freeze`; bài 6 `w1_groundwater`, `w1_ice`; bài 7 `w2_high`, `w2_sea`, `w2_sand`.
  - `same_as`: bài 5 ba mẫu đá (hình ghép 4:3 nền trơn, như câu w1 bài 3); bài 6 `w1_rock` (crop `q1_bedrock` đã 5:2).
  - Bài 1 `w3_clouds`, `w3_sun`, `w3_wind` (content-editor nhờ xem): đổi `same_as` thành bản chép có crop 5:2.
- **`alt.vi` bài 1 w3:**
  - Đã đối chiếu: hình câu ("Giọt mưa rơi xuống vũng nước thành những vòng tròn"), `w3_clouds`, `w3_sun` đúng ảnh.
  - `w3_wind` "Gió thổi qua cánh đồng lúa" tả điều không thấy: ảnh là ruộng lúa xanh nhìn gần, lá hơi nghiêng. Đề xuất alt "Cánh đồng lúa xanh, lá lúa ngả về một phía" · "A green rice field, leaves leaning one way".
  - `images check` báo bài 1 `w3_clouds` cùng ảnh với thẻ `q2.q2_cloud` (`option_and_card`): content-editor xem.
- **`same_as` mới của lô 2** (`tray_frog_eggs`, `tray_puppies`, `tray_millipede`, `tray_in_antarctic`, q2 trâu, q1 trứng): `images check` không báo lệch khung; chưa xem bằng mắt.

### D. Ảnh thật sự mới, cần Duy (không tìm, không tải)

| # | Chỗ | Brief |
| --- | --- | --- |
| 1 | *Sông hồ* 5, thẻ `arrange_wet_sand` (1:1) | Cát ướt sũng nước nhìn gần, nước lấp lánh giữa hạt; không người, tay, xẻng, chữ; ảnh chụp. Từ khoá: wet sand close up water between grains |
| 2 | *Sông hồ* 4, thẻ thứ sáu giỏ "Do sông" | Hồ hình móng ngựa khác `tray_oxbow`, chụp ngang tầm từ bờ hay đồi thấp, thấy hồ cong cạnh sông; không người, thuyền, nhà, ruộng, chữ, ảnh vệ tinh. Từ khoá: oxbow lake shore view meander |
| 3 | *Sông hồ* 2, giỏ và thẻ "Cả hai" (cần **hai** ảnh) | Thác đổ trong lòng hẻm núi sâu, thấy cả vách hẻm lẫn thác (ví dụ Lower Falls, Grand Canyon of the Yellowstone, NPS PD); không người, lan can, lối đi, chữ |
| 4 | `explorer/co-the-cua-em/02` giỏ `tray_bend` | Hình vẽ cùng khuôn `explore_bend`: bạn nhỏ ngồi xổm ôm gối, không tô màu riêng tay chân |
| 5 | `explorer/thoi-tiet-va-cac-mua/02` giỏ `tray_spring` | Ảnh cả tán một cây lớn ra lộc non xanh nhạt, không hoa, chụp xa vừa |
| 6 | `discoverer/da-va-dat/11` giỏ `tray_change_group` | Hình vẽ nét "Thí nghiệm chai": ba thìa đất khác màu trên nửa chai rỗng |
| 7 | `discoverer/khung-long/02` giỏ `tray_small` | Tranh phục dựng khủng long nhỏ ăn cỏ đi hai chân (Hypsilophodon), nền trắng, CC0/PD/CC BY |
| 8 | `discoverer/khung-long/02` giỏ `tray_not_dinosaurs` | Tranh phục dựng cá sấu khổng lồ thời khủng long (Deinosuchus), miệng khép, nền trắng |
| 9 | (tuỳ PM) `discoverer/da-va-dat/10` giỏ "Diggers" | Hình vẽ dế dũi đào đất |

Mục 4, 6, 9 là hình vẽ. Nếu Duy cho designer agent vẽ (như SK-058), làm được ngay; lượt này không vẽ vì PM dặn "không AI".

### E. Còn chưa chắc

- Thẻ ở cỡ kho (Discoverer ảnh 52–60) khó đọc:
  - `arrange_vapour` (*Sông hồ* 6) trông như vũng nước nứt đất, không như hơi nước. Câu hỏi 4 của content-editor nên chọn (b) thẻ giấy cắt, hoặc ảnh mới có hơi bốc rõ.
  - `arrange_cloud` là đỉnh núi quấn mây.
  - `arrange_dry` (*Lớn lên* 5) là ruộng đậu khô, trông như mảng vân nâu.
  - `arrange_river` và `arrange_slow` (*Sông hồ* 1 và 3) cùng một ảnh, ở hai bài khác nhau.
- Ao (`q5_pond`, mặt ao lá súng nhìn gần) và hồ (`q5_lake`, hồ thung lũng nhìn từ cao): khác cỡ rõ, nhưng một cảnh gần, một cảnh xa. Bé có thể so "gần/xa" thay vì "nhỏ/to".
- `arrange_summer` 595 px (`image_small`, đã có từ trước).
- Crop `arrange_holiday`, `bedrock`, `seedling`, `w1_groundwater` tính trên ảnh gốc ngoài vùng cache, chưa thấy bằng mắt; xem lại sau `images fetch`.
- Spec A chưa kiểm trên máy; số đo SwiftUI có thể lệch vài pt. Đường rắn hai hàng và luật số ô là quyết định designer, chờ Duy.

## content-editor 29/11 tối (trước build)

> Chế độ auto, PM điều phối, nháp AI. Chỉ sửa `content/` và mục này. Không commit, không `build`/`tts`, **chưa validate** (agent không có shell): phiên chính chạy `validate` và `images check` cho *Sông hồ*.

**1. *Sông hồ* 2, giỏ `tray_falls`:** brief trỏ `tray_waterfall` ở bài `nuoc-doi-dang/suong-may-va-giot-nuoc` (*Waterfall Forest*, bản vuông có sẵn); alt theo designer: "A wide waterfall pouring into a dark pool in a mossy forest" · "Thác nước rộng đổ xuống vực nước tối giữa rừng rêu". Sửa theo: dòng `>` dưới giỏ, ghi chú "Ảnh giỏ khác ảnh thẻ", bảng số chỗ ảnh (`explore_steps` về hai chỗ; ảnh giỏ một chỗ).

**2. *Sông hồ* 1:**
- `w3_wind` alt: "A green rice field, leaves leaning one way" · "Cánh đồng lúa xanh, lá lúa ngả về một phía".
- Trùng ảnh `w3_clouds` / `q2_cloud`: đổi **thẻ `q2_cloud`** (không đổi lựa chọn w3, vì ba lựa chọn w3 là ba ảnh ô Học của bài được ôn) sang ảnh `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (một đám mây trắng trời xanh); alt "A white cloud in the sky" · "Đám mây trắng trên trời". Chữ thẻ giữ. Nay mỗi ảnh một lần trong lượt. Designer: mục ảnh `q2.q2_cloud` của bài 1 trỏ ảnh mới (khung thẻ từ như cũ).

**3. *Sông hồ* 6:**
- `/play/background_image/alt/en` → "Sea, rising vapour, rain clouds and river in a loop" (mười từ). VI giữ.
- q5 `axis`: **giữ**, thêm dòng `>` lý do (lộ trình `_topic.md` khối 06 ghi `q5: arrange_board/axis`; Chơi đã là `cycle`). Cảnh báo `arrange_layout_mismatch` còn, đúng.

**4. Chữ app (ios-dev chép vào `Localizable.xcstrings`; dev chép vào `content/ui-voice/strings.json`). Không sửa hai file đó.**

| Khoá | EN chốt | VI chốt | Lý do |
| --- | --- | --- | --- |
| `lesson.arrange.check_partial` | Not every card is right yet. Try again. | Vẫn còn thẻ chưa đúng chỗ. Em thử lại nhé. | Bản nháp có `%lld`: "1 places" sai ngữ pháp (chuỗi không có biến thể số nhiều), số in bằng chữ số, không đọc được bằng một clip. Câu không số đúng với một hay nhiều thẻ; số thẻ sai bé đã thấy trên bảng (thẻ sai về kho). Tám từ EN, không lộ đáp án. |
| `lesson.arrange.revealed` | Here is where each card goes. Look closely. | Đây là chỗ đúng của từng thẻ. Em xem kỹ nhé. | "Right order" không hợp `stack` (tầng) và `cycle` không có đầu cuối; câu mới hợp cả bốn layout. Tám từ EN. Câu này hiện sau khi hết lượt nên được lộ đáp án (đó là việc của nó). |

- **Đề xuất `check_partial`: đổi sang câu không số trên, cho app đọc** (giọng mascot, như `revealed`); dev thêm khoá vào `ui-voice/strings.json`. Nếu ios-dev muốn giữ số trên bong bóng: phải thêm biến thể số nhiều EN ("1 place is not right yet." / "%lld places are not right yet.") và chỉ in, không đọc. Content-editor nghiêng về câu không số (bé năm tới tám tuổi nghe tốt hơn đọc).

**5. Thẻ khó đọc ở cỡ kho:**
- `arrange_cloud` (*Sông hồ* 6): **đã đổi** sang ảnh `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (một đám mây trắng trên trời trơn). Designer: mục `arrange.arrange_cloud` của `vong-tuan-hoan-cua-nuoc` chép đủ nguồn từ ảnh đó, **crop vuông quanh đám mây**. `tray_peak_cloud` ở bài 6 còn hai chỗ (w2, hình q3). Ảnh này ở bài 1 cũng là thẻ `q2_cloud` (khác bài, được).
- `arrange_vapour` (*Sông hồ* 6): **giữ cho build tối nay.** Không có ảnh sẵn hợp: hơi nước không nhìn thấy, mọi ảnh "hơi bốc lên" thật ra là giọt nước ngưng tụ (sương, hơi trên mặt hồ), trái SK-067 Quyết định 5 và dạy sai. Đề xuất cho PM/Duy (câu hỏi 4 cũ): (b) **thẻ giấy cắt cho cả bốn thẻ**, cùng nét nền `vong-tuan-hoan-nuoc.svg` (biển · mặt nước có Mặt Trời và mũi tên mờ đi lên không tô làn khói · mây · sông), cần designer vẽ (chờ Duy cho vẽ).
- `arrange_dry` (*Lớn lên* 5, Explorer): **giữ ảnh, xin crop lại** `arrange.arrange_dry` sát một cây đậu khô thấy rõ thân và quả khô (không lấy cả ruộng). Không dùng chậu cây khô vẽ của *Cây quanh em* 2 (`q4_dry`): khác kiểu với ba thẻ ảnh, và "khô vì thiếu nước" khác "già, hết vòng đời". Crop vẫn khó đọc thì cần ảnh mới (cây đậu già khô một cây, có quả, nền đất trơn).

**Khoá cần `tts`:** không chuỗi bài học nào mới (chỉ đổi `alt`, `image.brief`; nhãn, `feedback` giữ). `ui-voice build`: `lesson.arrange.revealed` (chữ mới), `lesson.arrange.check_partial` nếu nhận đề xuất.

**Còn chưa chắc:** chưa validate; dạng khoá mục ảnh designer cần đổi (`q2.q2_cloud` bài 1, `arrange.arrange_cloud` bài 6, `tray.tray_falls` bài 2) theo `slots.ts`.

## designer 29/11 tối

- *Sông hồ* 1 `q2.q2_cloud`: `same_as` `q2.q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (mây Cumulus congestus, CC0), nguyên khung; ảnh đã có trong cache. *Sông hồ* 2 `tray.tray_falls` đã trỏ `tray.tray_waterfall` của `nuoc-doi-dang/suong-may-va-giot-nuoc` (*Waterfall Forest*, crop vuông có sẵn) từ chiều; giữ.
- *Sông hồ* 6 `arrange.arrange_cloud`: chép đủ nguồn ảnh mây trên, crop vuông cả chiều cao quanh tháp mây `{left 0.2, top 0, width 0.667, height 1}`.
- *Lớn lên* 5 `arrange.arrange_dry`: chép đủ nguồn `explore_dry`, crop vuông sát một thân đậu khô có chùm quả `{left 0.567, top 0.2, width 0.391, height 0.2607}` (xem trên bản cache). Ảnh gốc là cả hàng ruộng, không có cây đứng riêng: crop đọc được hơn nhưng vẫn rậm; nếu còn khó đọc thì cần ảnh mới (một cây đậu già khô có quả, nền trơn).
- `images check` *Sông hồ* + *Lớn lên* (cache): exit 0, lệch khung 0, không lỗi file chọn ảnh. Hai crop mới (`arrange_cloud`, `arrange_dry`) chưa có trong cache: cần `images fetch` hai file đó trước `build`.

## dev 29/11 tối · build

> Chế độ auto, PM điều phối. Không commit, không DB, không simulator. Gói cũ `content/.build/pack-before-sk078` giữ nguyên. Không lệnh nào bị hệ thống quyền chặn.

**1. `content/ui-voice/strings.json`:** `lesson.arrange.revealed` đổi sang chữ chốt content-editor ("Here is where each card goes. Look closely." · "Đây là chỗ đúng của từng thẻ. Em xem kỹ nhé."); thêm `lesson.arrange.check_partial` ("Not every card is right yet. Try again." · "Vẫn còn thẻ chưa đúng chỗ. Em thử lại nhé."), `ticket: SK-080`. Nay 9 khoá. **ios-dev:** chép cùng chữ vào `Localizable.xcstrings` (bỏ `%lld` ở `check_partial`); tới khi đó `UIVoiceStringsTests` (so hai file) sẽ đỏ. Test content-cli `ui-voice.test.ts` ghim danh sách khoá: đã thêm `check_partial`.

**2. Ảnh.** `images fetch content/images` (cả 140 file; ảnh đã có trong cache bỏ qua, không gọi mạng, nên chỉ tải phần thiếu): **36 ảnh tải mới**, 4 hình tự vẽ xử lý mới (hai nền 5:6 *Sông hồ* 5, 6 và hai hình *Bầu trời* 3 đổi khoá), 0 hình ghép mới, 5 lượt HTTP 429 (chờ rồi qua). **2 lỗi**: *Sông hồ* 3 `w1.w1_chalk`, `w1.w1_granite` là `same_as` tới `q3.q3_chalk`/`q3.q3_granite` bài 2, mà hai mục đó lại `same_as` sang `da-va-dat` (chỉ đi được một bước sang bài khác). **Dev sửa cơ học theo gợi ý của lệnh** (vùng content-editor, ghi lại ở đây): hai mục trỏ thẳng `da-va-dat/da-nao-cung-hon vocab.chalk` và `da-va-dat/nhin-ky-cac-loai-da vocab.granite`, cùng ảnh như cũ; fetch lại file đó: 0 lỗi. Hai dòng "Kiểm tay" Openverse/Flickr (CC BY 2.0) như trước. 489 ảnh còn có thể tải bản lớn hơn (`--larger`, không chạy lượt này).
- `images check content/images`: exit 0 · **lệch khung 30** (da-va-dat 1, ho-hap 1, khung-long 1, chuoi-thuc-an 2, noi-song-tren-trai-dat 25; đều là thẻ từ vựng, không ảnh nào của SK-080) · **`image_small` 113** · **`image_reused` 397** (`places_in_lesson` 217, `option_and_card` 86, `twice_in_run` 94). *Sông hồ*: `image_small` 1 (`05-nuoc-ngam` `arrange.arrange_roots` 599 × 599, thiếu 1 px), `image_reused` 0.
- **Ảnh Chơi còn thiếu (trong gói): 12** · `song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam` `/play/cards/2` (`arrange_wet_sand`, mục D designer) và 11 giỏ cũ: `chuoi-thuc-an/chuoi-thuc-an-la-gi` groups/1; `cay-quanh-em/cay-can-gi-de-lon` items/3, `cay-co-hoa-re-than-la-hoa` groups/1, `la-cay-nhieu-hinh-nhieu-co` groups/1 + items/0; `be-mat-trai-dat/cac-chau-luc-va-dai-duong` groups/2; `khung-long/khung-long-la-gi` groups/1; `nao-bo-va-giac-quan/giac-quan-cua-con-vat` groups/2; `thoi-tiet-va-thien-tai/giong-sam-va-set` groups/0; `da-va-dat/da-nao-tham-nuoc` groups/0 + groups/1. Cả gói: 63 Image chưa có ảnh (app vẽ hình giữ chỗ).

**3. `validate content --min-app-version 0.3.0`:** exit 0 · 163 file (21 topic, 142 bài) · **0 lỗi · 297 cảnh báo**: `md_needs_check` 151 · `key_point_picture` 42 · `play_legacy_tray` 36 · `alt_words_en` 20 · `topic_route_missing` 18 · `topic_route_mismatch` 12 · `age_words_en` 7 · `hint_too_long` 5 · `hint_reveals_answer` 5 · `arrange_layout_mismatch` 1 (*Sông hồ* 6 q5 `axis` / Chơi `cycle`, content-editor giữ có lý do).

**4. TTS.** `import content` → `tts --lang en` → `tts --lang vi` cho cả 21 chủ đề (script lặp trong thư mục tạm), 0 lượt lỗi. **Sinh mới EN 196 · VI 189** clip (*Sông hồ* 94/90, *Lớn lên* 23/22, *Cây quanh em* 12/12, *Thời tiết và các mùa* 12/13, *Đá và đất* 11/10, *Thời tiết và thiên tai* 9/9, *Chuỗi thức ăn* 8/6, *Nơi sống trên Trái Đất* 8/7, *Bầu trời* 6/6, *Gọi tên và nhóm động vật* 4/4, *Bề mặt Trái Đất* 3/3, còn lại 0–2). VI tự kiểm: 23 clip mới bị đánh dấu ở lần đầu, đổi seed 11 lượt; **2 clip mới còn cờ ASR**: "Đá hoa cương gần như không có khe. Nước đọng lại ở trên." (*Sông hồ*, máy nghe "động") và "Em nhìn xem, nó có vây và có vảy không?" (*Gọi tên…*, máy nghe "vẫy"). Tổng clip còn cờ (cũ + mới, đếm theo chủ đề, clip chung có thể lặp): 798; phần lớn tên riêng phiên âm (Mê Kông, I-goa-xu…) và "khoét". Danh sách cho Duy nghe: thư mục tạm của phiên dev, file `vi-asr-flags.md` (đường dẫn trong bàn giao). `ui-voice build`: 9 khoá × 2 = 18 clip, sinh mới EN 2 · VI 2 (`revealed`, `check_partial`), tự kiểm VI không cờ.

**5. Gói.** `build <163 file tts> --min-app-version 0.3.0` → exit 0 · **`content_version 01df1e358c92`** · 21 chủ đề, 142 bài · `min_app_version` **0.3.0 ở cả 21** · 2423 file ảnh (101 hình ghép, 673 hình tự vẽ) cho 5472 Image · 947 cảnh báo (`image_reused` 397, `image_small` 113, `key_point_picture` 42, `alt_words_en` 20, `age_words_en` 7, `hint_too_long` 5, `hint_reveals_answer` 5, `arrange_layout_mismatch` 1, còn lại lệch khung và dòng `ai_draft`).
- `check-pack.sh`: **OK**, exit 0 · 29621 file khớp manifest (21 `pack.json`, 29600 asset) · audio en 13407, vi 13770 · ảnh 2423, kiểm JPEG/metadata/credit/giấy phép lỗi 0.
- Grep gói: Discoverer 78 bài, **31 có `play`** (`sort_into_groups` 27, `arrange_board` 4: `row` 2, `cycle` 1, `stack` 1); Explorer 64 bài, **64 có `play`** (`sort_into_groups` 57, `arrange_board` 7: `cycle` 4, `row` 3). Câu quiz `arrange_board`: 1 (`axis`, *Sông hồ* 6 q5). Manifest `rules.*.arrange_mode`: explorer `one_slot_at_a_time`, discoverer `check_all`, scientist `check_all`; `play_types` explorer/discoverer `[sort_into_groups, arrange_board]`, scientist `[arrange_board]`.

**6. Test.** content-cli `npm test` (sau `ui-voice build`): lần đầu 581/582 (test ghim khoá ui-voice thiếu `check_partial`), sửa test → **582/582 pass**, 78 suite. content-schema **206/206**. `check-vectors` OK 10 file, 221 case, tình huống bắt buộc 111/111. `run-reference` **221/221**.

**File đổi:** `content/ui-voice/strings.json`, `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/song-boi-dat.json` (2 mục `same_as`), `tools/content-cli/test/ui-voice.test.ts`, mục này. Sản phẩm ngoài git: `content/.build/{json,tts,pack,ui-voice}`, `content/.images`, `content/.audio`.

**Còn mở:** ios-dev chép hai câu vào `Localizable.xcstrings`; ảnh `arrange_wet_sand` và 11 ảnh giỏ cũ chờ Duy (mục D); `arrange_roots` 599 px; 2 clip VI mới còn cờ chờ Duy nghe.

## ios-dev 29/11 tối (E1d)

> Chế độ auto, PM điều phối (`docs/explorer-device-plan.md` E1d). Không commit, không mở simulator, không chạy test. Chỉ sửa `apps/ios/`.

**Build:** `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator'` → lần 1 **TEST BUILD FAILED** (2 lỗi ở file test mới: `#expect` nhận `String` thay vì `Comment`; gọi `ArrangeWordTag.first` ngoài main actor), sửa → lần 2 **TEST BUILD SUCCEEDED**, exit 0 (app, `ScienceKidsTests`, `ScienceKidsUITests`, mọi test target SKKit). Ngoài ra biên dịch riêng `ArrangeFit.swift` + `ArrangeBoardGeometry.swift` bằng `swiftc` trên macOS với một driver in số: khớp bảng dưới. Chưa chạy unit/UI nào: để E4.

**1. Hai câu `lesson.arrange.*`.** `Localizable.xcstrings` nay khớp từng ký tự `content/ui-voice/strings.json` (đã so bằng script): `check_partial` "Not every card is right yet. Try again." · "Vẫn còn thẻ chưa đúng chỗ. Em thử lại nhé." (bỏ `%lld`), `revealed` "Here is where each card goes. Look closely." · "Đây là chỗ đúng của từng thẻ. Em xem kỹ nhé.". `ArrangeAppLine.checkPartial()` không còn tham số đếm, lấy clip `ui-voice` như các câu giỏ (`SortAppLine.spoken`). `arrangeMoveUtterance` đọc `check_partial` như câu mascot (id `play.arrange.check_partial.<lượt>`); `feedback` của thẻ bị trả về vẫn nằm ở nút loa vàng hoè như designer §1. `UIVoiceStringsTests.everyKeyTheScreensReadHasWords` thêm hai khoá này; `ArrangeSessionTests.discovererStackChecksTwice` sửa theo (trước khẳng định "không tự đọc").

**2. `ArrangeFit` (spec designer 29/11 chiều A).** Struct thuần `ArrangeFit.of(height:layout:slotCount:bankCount:isExplorer:named:ticks:)` trong `LessonPlayer/ArrangeFit.swift`, trả `messageRow`, `board`, `boardScale`, `bankCell`, `bankColumns`, `bankRows`, `fits`. `ArrangeStep` đo chiều cao trang như `SortStep` (SK-079 B) và truyền `fit` cho `ArrangeBoardView`; iPad giữ cỡ canvas (`fit = nil`), câu hỏi Discoverer cũng vậy (trang câu hỏi có thêm phần khác, ngoài phạm vi spec).
- Thứ tự co đúng spec: Discoverer kho 104 → 96, bảng → × 6/7, hàng lời 118 → 100, bảng → × 5/7; Explorer kho 108 → 100 (4 thẻ trở lên 100 → 88), bảng → × 0,8. Bảng `cycle`/`stack` co đều, giữ tỉ lệ canvas, canh giữa. `row`/`axis` không co bảng.
- **Lệch spec có chủ ý:** hàng lời Explorer là `PlayBubbleRow`, cao đúng 112 với mọi câu (cột loa 72 + 4 + nút VI 36; bong bóng tối thiểu 112; hai dòng EN + hai dòng VI = 105). Mức 122 → 108 của designer không xảy ra được trong component này nên phép tính dùng 112 thật. Hệ quả iPhone 16: bảng Explorer `cycle` 4 là 399 (designer 403), `cycle` 5 là 411 (designer 415). Muốn đúng 108 thì phải đổi `PlayBubbleRow` (dùng chung mọi màn Chơi Explorer): chưa làm, cần designer/PM nói.
- Số trên iPhone 16 (trang 719): Discoverer `cycle`/`stack` 4 (3–4 thẻ): kho 96, bảng 360 (rộng 300, ô `cycle` 86 × 105), hàng lời 101 → 719, vừa. Explorer `cycle` 4 / `stack` 3: kho 100, bảng 399, vừa; `cycle` 5 (*Lớn lên* 5, 4 thẻ): kho 88, bảng 411 (ô 86), vừa. Máy nhỏ 607: Discoverer dừng ở sàn (kho 96, hàng lời 100, bảng 300), tổng 658, `fits = false`, trang cuộn (designer ghi 724 là cộng nhầm; ô vẫn ≥ 56).
- **Năm ô trở lên:** `row` ≥ 5 ô gập thành **đường rắn hai hàng** (`ArrangeBoardGeometry.snake`): ba cột, hàng trên trái → phải, mũi tên thẳng xuống ở cột cuối, hàng dưới phải → trái. Explorer ô 96 × 100 ở x 0 · 127 · 254, hàng dưới y 152, bảng 260; Discoverer ô 92 × 112 ở x 0 · 129 · 258, hàng dưới y 160 (168 khi có mũi tên tên), bảng 280 (+30 chỗ thẻ tên dưới hàng cuối). Mũi tên thẳng nay đi được cả sang trái và đi xuống. Thẻ tên mũi tên: mũi tên ngang như `row` thường (dưới hàng của nó); mũi tên rẽ xuống: thẻ trong khe, bên trái mũi tên. Explorer `row` 5 + kho 5 thẻ (3 cột × 2 hàng, ô 100): 108 + 112 + 260 + 210 = 690, vừa. Discoverer *Sông hồ* 3: 664, vừa.
- `axis` không gập; khe `axis` 12 (Explorer) / 10 (Discoverer) vì không có mũi tên: Explorer 4 ô = 78,5.
- `cycle` 5 Explorer (ô 92), 6 Explorer (ô 84), 5 Discoverer (ô 88 × 108) theo toạ độ tâm của designer, co theo `scale`, canh giữa. Chưa vẽ ao trang trí ở giữa (spec ghi "ao trang trí", không có hình): việc sau nếu designer có hình.
- Chữ trên bảng có sàn: EN Phudu ≥ 13, VI ≥ 11 (cả `minimumScaleFactor` không xuống dưới sàn).
- Đề xuất luật `validate` của designer (Explorer `axis` ≤ 4, `cycle` ≤ 5, `stack` ≤ 4) là việc của dev; app không chặn, chỉ vẽ.

**Bàn tay `.fitted` (spec A4).** `ChoiceHintMotion`: `fittedShare` 0,62 → **0,44**, cao trong khoảng 36 … 89 × scale, góc phải dưới, mép phải và đáy cách mép ô 6 (`fittedInset`); ô 96 → tay 42 cao, đầu ngón (70, 50). Áp cho ô `order_sequence` (SK-084) và nay cho **thẻ kho Explorer của bảng ráp hình** khi `hinted` (bậc 2) dưới Giảm chuyển động (`choiceHint(hint, hand: .fitted)`; Discoverer giữ `.none`). Unit `fittedHandStaysInsideASmallPlace` sửa theo vị trí mới (bỏ "giữa ô", thêm góc phải dưới, đầu ngón, sàn 36).

**3. SK-054 phần Explorer.** Không còn phần app thiếu. Đã đạt (27/11, PM nghiệm thu): thẻ `single_choice` Explorer đọc `alt` trước khi trả lời, `label` sau (`ChoiceAccessibility`); hình câu hỏi bị ẩn khi mọi lựa chọn có hình (UI `SK054ChoiceVoiceOverUITests`). Kiểm thêm lượt này: bảng ráp hình Explorer (Chơi) đọc tên thẻ ở kho (như `order_sequence`, tên không lộ chỗ), ô trống đọc "Ô n trên m, trống" hoặc chữ của ô (không bao giờ chữ của thẻ đúng), ô đang sáng có giá trị "đang sáng", thao tác VoiceOver duy nhất "Đặt vào ô đang sáng"; thẻ được gợi ý (bậc 2) chỉ sau `max_tries` lần sai, như bậc 2 của câu hỏi. Explorer không có câu hỏi `arrange_board` (Explorer quiz không vẽ `.arrangeBoard`). Hai tiêu chí còn mở của SK-054 vẫn là VoiceOver thật trên máy (Duy) và máy quét `alt` lượt cuối (tester/content-editor).

**4. Gói thật.** Có harness đọc `content/.build/pack` (`EmbeddedPack`, `PackVoiceTests.builtPack`), nhưng SKKit chỉ khai `platforms: [.iOS(.v17)]` nên test chỉ chạy trên simulator: để E4. Đã viết `ArrangePackTests.everyBoardOfThePackPlaysAndFitsIPhone16`: mở gói với `appVersion` "0.3.0" (không topic nào bị từ chối), mọi bảng Chơi `isPlayable`, vừa trang 719 với `ArrangeFit`, ô ≥ vùng chạm, Explorer ≥ 7 bảng (`cycle` ≥ 4, `row` ≥ 3), có `lon-len/vong-doi-cua-cay cycle 5`. Không ghim `content_version` (E3 sẽ build gói mới); test in ra. Đọc tay manifest gói hiện tại bằng Python: `content_version` 01df1e358c92, `min_app_version` 0.3.0 cả 21 chủ đề; app `MARKETING_VERSION` 0.3.0 nên mở được; Explorer 7 bảng: `cycle` 4 ô ×3 + `cycle` 5 ô (*Lớn lên* 5), `row` 3 ô ×3; Discoverer *Sông hồ* `row` 4, `row` 5 (2 ghim, gập rắn), `stack` 4, `cycle` 4 (4 mũi tên tên) + câu `axis`.

**Test mới / sửa (chạy ở E4):**
- Mới `LessonPlayerTests/ArrangeFitTests.swift`: `discovererCycleFitsIPhone16InTheDesignersOrder`, `discovererStackOnTheSmallPhoneStopsAtTheFloorAndScrolls`, `canvasSizesBeforeTheHeightIsKnown`, `explorerCycleAndStackFitIPhone16`, `explorerBoardNeverShrinksUnderEightTenths`, `explorerRowOfFiveIsATwoRowSnake`, `discovererRowOfFiveIsATwoRowSnake`, `axisNeverFoldsAndHasNoArrowRoom`, `cycleOfFiveUsesTheDesignersCentres`, `fiveAndSixPlacesKeepTouchTargets`, `wordsOnABoardNeverGoUnderTheFloor`; suite `ArrangePackTests.everyBoardOfThePackPlaysAndFitsIPhone16`.
- Sửa: `ArrangeSessionTests.discovererStackChecksTwice` (câu `check_partial` không đếm, được đọc), `UIVoiceStringsTests.everyKeyTheScreensReadHasWords`, `ExplorerHintTests.fittedHandStaysInsideASmallPlace`.

**Chưa kiểm:** chưa nhìn bằng mắt bố cục mới (bảng co, đường rắn, tay ở góc) trên máy nào; số đo SwiftUI thật (header Explorer 72, nút kiểm tra Discoverer 66) lấy theo spec, có thể lệch vài pt, khi lệch thì `fits` sai vài pt và trang cuộn nhẹ. iPad chưa áp `ArrangeFit`. Đường rắn khi có mũi tên tên: thẻ tên của mũi tên ngang cuối hàng trên và thẻ của mũi tên rẽ có thể chạm nhau (chưa có bài nào như vậy).

**File đổi:** `apps/ios/ScienceKids/Resources/Localizable.xcstrings`; `apps/ios/Packages/SKKit/Sources/LessonPlayer/{ArrangeFit.swift (mới), ArrangeBoardGeometry.swift, ArrangeSession.swift, Views/ArrangeBoardView.swift, Views/ArrangeStep.swift}`; `apps/ios/Packages/SKKit/Sources/DesignSystem/Components/ChoiceHint.swift`; `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/{ArrangeFitTests.swift (mới), ArrangeSessionTests.swift, UIVoiceStringsTests.swift, ExplorerHintTests.swift}`; mục này.

## Tester 29/11 tối · Explorer (E1e)

> Chế độ auto, PM điều phối (`docs/explorer-device-plan.md` E1e). Chỉ đọc; không commit, không simulator, không `xcodebuild`, không `build`/`tts`. Driver và bản chép nằm trong thư mục tạm của phiên. Phần nội dung 64 bài Explorer ghi ở SK-071 mục cùng tên. **Lưu ý giờ:** ios-dev sửa `apps/ios` lúc 14:46–14:52 (mục "ios-dev 29/11 tối" ở trên) **trong lúc** tester đang đọc; mọi kết luận dưới đây đã đọc lại bản 14:52 (`ArrangeStep`, `ArrangeBoardView`, `ArrangeSession`, `ChoiceHint`, `ArrangeBoardGeometry`). `LessonEngine/*.swift` không đổi từ 12:27 nên số vector dưới đây là của bản hiện tại.

### Số thật (chạy một lần)

| Việc | Giờ | Kết quả |
| --- | --- | --- |
| `swiftc -O` biên dịch cả `Sources/LessonEngine/*.swift` + driver JSON của tester (macOS, không simulator) | 14:47 | biên dịch sạch |
| Bộ `arrange-board.json` trên engine Swift | 14:47 | **37/37 khớp** (gồm 8 ca lỗi: `cycle_needs_fixed`, `unknown_slot`, `unknown_card`, 4 × `invalid_placed`) |
| Bộ `arrange-board-scoring.json` (nối hai tầng như `ArrangeSession.arrangeQuizMove`: mỗi lần `check` có chấm → `Try.board(bảng lúc bấm)` → `scoreItem`) | 14:47 | **7/7 khớp** (6 `confirmed` + ca 007 `proposed` khớp khi chạy đúng `rules` của ca) |
| Tự kiểm driver (sửa một `expected` mỗi bộ trong bản chép) | 14:48 | đúng hai ca đỏ, exit 1 (driver biết đỏ) |
| `swiftc` riêng `ArrangeBoardGeometry.swift` + driver in số (width 353 như unit test của ios-dev) | 14:55 | bảng vùng chạm dưới đây |

Vùng chạm ô (ô nhỏ nhất, width 353, iPhone): `row` 3/4/5 Explorer 97 · 74,8 · 96 (sàn 72) — `row` 5 là đường rắn; `cycle` 3/4/5/6 Explorer 100 · 100 · 92 · 84; `stack` 3/4/5 Explorer 110 · 96 · 96; Discoverer mọi ca ≥ 62,6 (sàn 56). **Chỉ `axis` 5 ô Explorer = 61,0 < 72.** Mọi bố cục nằm trong khung ngang và trong chiều cao bảng.

### Tiêu chí đợt 1 phần Explorer (đọc mã, chưa chạy máy)

| Tiêu chí | Chỗ trong mã | Đạt? |
| --- | --- | --- |
| Ô sáng theo thứ tự `slots[]`; `cycle` bắt đầu sau ô mốc | `LessonEngine/ArrangeBoard.swift:37-41` (`boardOrder`), `LessonPlayer/ArrangeSession.swift:130-133` (`arrangeLitSlot`) | đạt (vector ca 011–017) |
| Chạm thẻ là trả lời, không chạm ô | `Views/ArrangeBoardView.swift:404-412` (`tapCard` → `onCard`), `414` (`tapPlace` thoát khi `oneAtATime`) | đạt |
| Sai → nảy về, đếm `wrong_counts`, không dấu sai | engine `:297-301`; `Views/ArrangeStep.swift:167-174` (`refused` mờ 0,9 s, `hops`), không có `Seal` sai ở Explorer (`ArrangeBoardView.swift:231` chỉ `locked, !isExplorer`) | đạt |
| `hinted` theo ô sau `max_tries` (2), không sáng ở lần sai 1 | engine `:307` (`slotWrong >= rules.maxTries`, đếm lại khi ô kế sáng); `ArrangeBoardView.swift:341,363` bậc 2 + tay `.fitted` (Giảm chuyển động) | đạt |
| Không nút Xong, không lấy thẻ ra | `ArrangeStep.swift:98` (`else if !oneAtATime` mới hiện nút); engine `:267-272` `no_check`, `no_take`; `ArrangeBoardView.swift:239` kéo tắt khi `oneAtATime` | đạt |
| Tự đọc `feedback` lần sai (PM 29/11 chiều, điểm 3) | `ArrangeSession.swift:166-177` (`.wrong` → `utterance` khi `isExplorer`) | đạt |
| VoiceOver "Đặt vào ô đang sáng", nhãn không lộ đáp án | `ArrangeBoardView.swift:386-387` (`lesson.arrange.a11y.put_in_lit`), `:273-276` nhãn ô trống là "Ô n trên m, trống" hoặc chữ của ô; `Localizable.xcstrings` 17 khoá `lesson.arrange.*` đủ `en` + `vi` | đạt (máy thật chưa kiểm) |
| Giảm chuyển động | `ArrangeStep.swift:97,102,171`; `ArrangeBoardView.swift` `still`/`reduced` ở nảy, nhấc, xoay; bậc 2 vẫn có nền vàng hoè (`ChoiceHintLook.fill` luôn trả màu cho `.strong`) | đạt theo mã |
| XP `xp_game_complete` một lần | `LessonSession.swift:348` (`playCompleted` khi `advance` từ Chơi), `:814-816` | **Explorer nhận 0 XP** theo SK-040 — xem lỗi 6 |

### Lỗi và góp ý cho ios-dev

**Lỗi chặn:** không có.

**Lỗi (không chặn):**

1. **Bộ vector chung `arrange-board-scoring.json` chưa chạy trên Swift.** `apps/ios/Packages/SKKit/Tests/LessonEngineTests/VectorTests.swift:15` chỉ khai `("arrange-board", 15)`; `VectorHarness.swift:139` chỉ có nhánh `case "arrange-board"`. Hai chỗ tester đã ghi ở mục "Tester 29/11 chiều" (`("arrange-board-scoring", 5)` + nhánh harness) chưa làm; thay vào đó là ba ca viết tay ở `Tests/LessonEngineTests/ArrangeBoardTests.swift:54-84`. Hành vi hiện **đúng** (driver của tester 7/7), nhưng bộ vector chung không canh hồi quy bên Swift, trái luật "cùng một vector chạy trên Swift, Kotlin, pgTAP". Sửa: thêm hai chỗ đó, không đổi vector.
2. **Câu quiz `arrange_board` ép `check_all` bất kể `rules.arrange_mode`.** `LessonPlayer/ArrangeSession.swift:194-198` (`arrangeQuizRules` gán `rules.arrangeMode = .checkAll`). Chạy ca `arrange-board-scoring-007` (Explorer, `one_slot_at_a_time`) qua đường của app ra `board_not_done`, trong khi vector ghi `no_tries`. Không hại ở đợt 1 (T12 (b): Explorer không có câu `arrange_board`, `hasRenderer` loại câu), nhưng khi đợt 2 xét hướng (a) thì chỗ này quyết định sai. Đề nghị: khi mở hướng (a), đọc `arrange_mode` thật và chốt lại ca 007.
3. **Explorer `axis` từ 5 ô: ô 61 pt < 72** (`ArrangeBoardGeometry.row`, nhánh `axis` không gập, khe 12). Hiện 0 bài Explorer dùng `axis` nên không chặn; `validate` cũng chưa có luật designer đề xuất (Explorer `axis` ≤ 4, `cycle` ≤ 5, `stack` ≤ 4). Hai việc rời nhau: dev thêm cảnh báo `validate`; ios-dev đặt sàn ô (hoặc gập `axis`) để app không bao giờ vẽ dưới vùng chạm.

**Góp ý:**

4. `Views/ArrangeStep.swift:111` `.task(id: refused)`: chạm sai **cùng một thẻ** hai lần trong 0,9 s thì `refused` giữ nguyên giá trị → task không khởi động lại, lớp mờ của lần sai thứ hai tắt sớm (lần nảy vẫn đúng vì `hops` là bộ đếm). Dùng một bộ đếm cho `refused` là xong.
5. `quiz_answers.answer`: `Try.board` và `ArrangeState.answer` (`LessonEngine/ArrangeBoard.swift:151`) chứa **cả ô mốc**. Khớp `ScoringItem.arrangeBoard(answer:)` nên chấm đúng, nhưng khác câu "`{slot_key: card_key}`" ở mục Tương thích và khác câu "mảng lần thử" ở PM 29/11 chiều điểm 4. Dev chốt một hình dạng trước khi viết RPC.
6. **Tiêu chí đợt 1 dòng Explorer mâu thuẫn SK-040.** Dòng "xong → câu khen, mũi tên sang Quiz, `xp_game_complete`" không thể đạt: `LessonSession.swift:814-816` cho Explorer `XPAward(0, 0, 0)` và `playXP` (`:648-651`) trả `nil` cho Explorer theo SK-040 (main session 12/11, hướng b). Code đúng theo SK-040; PM sửa dòng tiêu chí (hoặc mở lại quyết định XP của Explorer).
7. Hai điều tester định báo đã được ios-dev sửa trong lượt 14:46–14:52, ghi lại để khỏi mở lại: `ArrangeAppLine.checkPartial` không còn `String(format:)` trên câu đã bỏ `%lld`; thẻ kho Explorer khi `hinted` nay có tay `.fitted` theo spec designer A4.

### Chưa kiểm

- Mọi thứ cần máy: unit `ArrangeSessionTests`, `ArrangeFitTests`, `ArrangeBoardModelTests`, `ArrangePackTests`; UI `SK080ArrangeUITests` (4 ca, có `testExplorerCycleOnePlaceAtATime` và `testExplorerRowReduceMotion`); Giảm chuyển động và VoiceOver bằng mắt/tai; iPad. Duy chốt 29/10: một máy, một lần — để E4.
- `ArrangeFit` (file mới 14:52) mới đọc lướt phần Explorer; số đo của nó chưa được tester chạy lại bằng driver riêng.

## dev 30/11 · E3 build

> Chế độ auto, PM điều phối (`docs/explorer-device-plan.md` E3). Không commit, không DB, không simulator. Gói cũ `content/.build/pack-before-sk078` giữ nguyên. Không lệnh nào bị hệ thống quyền chặn. Không sửa chữ bài nào.

**1. `ids content/explorer content/discoverer`:** exit 0 · đọc 163 file · **1 id mới**: `explorer/goi-ten-va-nhom-dong-vat/04-ca-va-luong-cu.md:244` (khối `### arrange`). Chỉ file đó đổi giờ ghi; dòng 244 là `id: <uuid>`, phần còn lại không chạm (`ids` chỉ điền dòng `id:` trống).

**2. Cảnh báo mới `arrange_slot_count_explorer`** (đề xuất designer 29/11, tester E1e lỗi 3). `src/validate/age-rules.ts`: hằng `EXPLORER_ARRANGE_MAX_SLOTS = { axis: 4, cycle: 5, stack: 4 }`; bảng `arrange_board` của nhóm Explorer có số ô (`slots`, **tính cả ô mốc**) lớn hơn mức của layout thì cảnh báo ở `<pointer>/slots`, cả `validate` và `build` (không chặn build). `row` không giới hạn (từ 5 ô app gập đường rắn). Câu quiz Explorer không có `arrange_board` (`age_format_not_allowed` dừng câu trước), nên thực tế chỉ xét Chơi. Thông báo: `arrange_board layout cycle có 6 ô; Explorer nên ≤ 5 ô (ô nhỏ hơn vùng chạm 72 pt trên iPhone; designer/tester SK-080)`. **Quyết định:** giới hạn để trong code (như `THINKING_TOOL_SHAPES`), không thêm khoá `rules.json`, để manifest và app không đổi. Test: `age-rules.test.ts` ca mới "arrange_slot_count_explorer…" (axis 4/5, cycle 5/6 có ô mốc, stack 4/5, row 6, Discoverer axis 5, câu quiz Explorer, mức `warning` ở build, chữ thông báo) + dòng mã trong bảng mức. README: thêm mã vào danh sách luật `arrange_board` và bảng mã. Nội dung hiện tại: **0** cảnh báo này (Explorer có `cycle` 4 ×4, `cycle` 5 ×1, `row` 3 ×3).

**3. `validate content --min-app-version 0.3.0`:** exit 0 · 163 file (21 topic, 142 bài) · **0 lỗi · 337 cảnh báo**: `md_needs_check` 151 · `key_point_picture` 42 · `topic_play_repeat` 38 · `play_legacy_tray` 36 · `alt_words_en` 20 · `topic_route_mismatch` 11 · `topic_route_missing` 9 · `topic_play_variety` 9 · `hint_too_long` 9 · `age_words_en` 8 · `hint_reveals_answer` 3 · `arrange_layout_mismatch` 1.
- **Riêng `content/explorer`: 173 cảnh báo** · `md_needs_check` 74 · `topic_play_repeat` 38 · `key_point_picture` 33 · `topic_play_variety` 9 · `age_words_en` 7 · `topic_route_mismatch` 5 (cả 5 ở *Gọi tên và nhóm động vật* `_topic.md`: lộ trình khai báo `arrange_board/axis` hay câu 5 `arrange_board/row` mà bài là giỏ / `single_choice`) · `hint_too_long` 4 · `alt_words_en` 3. **0** `play_legacy_tray`, **0** `warmup_same_format`, **0** `topic_route_missing`, 0 `arrange_slot_count_explorer`. `age_words_en` 7 (9 từ, tối đa 8): `bau-troi/01:454` q5 prompt, `bau-troi/06:486` q5 prompt, `goi-ten/02:465` q5 explanation_correct, `goi-ten/08:119` w3 feedback_false, `noi-song/02:420` q3 feedback_false, `noi-song/02:494` q5 feedback_false, `sinh-vat/07:511` q5 option 1 feedback. `hint_too_long` 4: `goi-ten/05:415`, `lon-len/02:383`, `noi-song/07:409`, `nui-song/03:417`.

**4. `images check content/images`:** exit 0 · 140 file chọn ảnh · lệch khung 33 · `image_small` 100 · `image_reused` 380 (`places_in_lesson` 210, `option_and_card` 77, `twice_in_run` 93). **Explorer:** lệch khung 30 (`bau-troi-ngay-va-dem` 3: hình tự vẽ q4 1:1 trong khung 5:2 bài 3; `chuoi-thuc-an` 2: thẻ từ vựng hình ghép 1:1 trong khung 2:1; `noi-song-tren-trai-dat` 25: thẻ từ vựng) · `image_small` 49 · `image_reused` 209 (`places_in_lesson` 154, `option_and_card` 30, `twice_in_run` 25). Ảnh thiếu: xem bước 6 (gói).

**5. TTS.** `import content --min-app-version 0.3.0` (163 file, 0 lỗi) → `tts --lang en` → `tts --lang vi` từng chủ đề (script lặp trong thư mục tạm, `--no-review`), **0 lượt lỗi**, chuẩn hoá EN 0 cảnh báo. **Sinh mới: Explorer EN 377 · VI 370; Discoverer 0 · 0.** Theo chủ đề Explorer (EN/VI): *Bầu trời* 47/48, *Cây quanh em* 45/41, *Chuỗi thức ăn* 21/20, *Cơ thể của em* 33/31, *Gọi tên và nhóm động vật* 56/57, *Lớn lên* 54/55, *Nơi sống trên Trái Đất* 44/40, *Núi sông và biển* 22/22, *Sinh vật sống ở đâu* 30/30, *Thời tiết và các mùa* 25/26 (nhiều hơn ~90 câu SK-082 E2 vì hai lượt content-editor còn đổi lời giỏ, gợi ý, `feedback` và câu PM chốt 29/11).
- **Clip VI Explorer còn cờ tự kiểm:** Explorer dùng 6032 clip VI; **còn cờ 335, trong đó 25 clip mới** của lượt này (đều `asr`: "lập loè", "nòng nọc", "trâu", "gập", "vây/vảy", "cáo fennec", "Ò ó o"…). Danh sách cho Duy nghe trên máy (mới xếp trước; chữ, máy nghe, đường dẫn clip, chỗ dùng đầu tiên): **`content/.build/tts/vi-asr-flags-explorer.md`** (ngoài git; bản chép trong thư mục tạm của phiên).
- `tools/content-cli/tts-vi/variants.json` (trong git) có thêm lựa chọn seed của clip mới (bản hiện tại 3335 câu, HEAD 3130).
- `ui-voice build`: exit 0 · 9 khoá × 2 = 18 clip · sinh mới 0 (dùng lại 9 + 9).

**6. Gói.** `build <163 file tts> --min-app-version 0.3.0` → exit 0 · **`content_version 68a72d33ba4c`** · 21 chủ đề, 142 bài · `min_app_version` **0.3.0 ở cả 21** · asset 29628 (audio vi 13784, en 13427, ảnh 2417: 101 hình ghép, 669 hình tự vẽ) cho 5463 Image · **58 Image chưa có ảnh, đều Discoverer; Explorer 0** · gói 910,9 MB · 952 cảnh báo (`image_reused` 380, `image_small` 100, `key_point_picture` 42, `alt_words_en` 20, `hint_too_long` 9, `age_words_en` 8, `hint_reveals_answer` 3, `arrange_layout_mismatch` 1, còn lại lệch khung và 163 dòng `ai_draft`).
- `check-pack.sh`: **OK** · 29649 file khớp manifest (21 `pack.json`, 29628 asset) · tên asset = sha256 · `brief` 0, audio thiếu file 0 · audio en 13427, vi 13784 · ảnh 2417 (101 hình ghép, 669 hình tự vẽ) kiểm JPEG/metadata/kích thước/credit/giấy phép lỗi 0. Chạy khoảng 3 giờ trên máy (bước ảnh gọi `jq` từng ảnh trên manifest 8,2 MB).
- Grep gói (`pack.json`, Python): Explorer 64 bài, **64 có `play`**: `sort_into_groups` 56, `arrange_board` 8 (`cycle` 5: 4 ô ×4 + 5 ô ×1; `row` 3 ô ×3); câu quiz `arrange_board` 0. Discoverer 78 bài, 31 có `play` (`sort_into_groups` 27, `arrange_board` 4: `row` 4 ô, `row` 5 ô, `stack` 4, `cycle` 4) + 1 câu `axis`. Manifest `rules.*.arrange_mode`: explorer `one_slot_at_a_time`, discoverer/scientist `check_all`; `play_types` explorer/discoverer `[sort_into_groups, arrange_board]`, scientist `[arrange_board]`.

**7. Test.** content-cli `npm test`: **583/583 pass**, 78 suite (582 + ca mới). content-schema **206/206**. `check-vectors` OK 10 file, 221 case, tình huống bắt buộc 111/111. `run-reference` **221/221**.

**File đổi:** `tools/content-cli/src/validate/age-rules.ts`, `tools/content-cli/test/age-rules.test.ts`, `tools/content-cli/README.md`, `tools/content-cli/tts-vi/variants.json` (lệnh `tts` ghi), `content/explorer/goi-ten-va-nhom-dong-vat/04-ca-va-luong-cu.md` (lệnh `ids`, một dòng `id:`), mục này. Sản phẩm ngoài git: `content/.build/{json,tts,pack,ui-voice}`, `content/.audio`, `content/.build/tts/vi-asr-flags-explorer.md`.

**Còn mở:** 25 clip VI Explorer mới còn cờ (và 310 clip cũ) chờ Duy nghe; 5 `topic_route_mismatch` *Gọi tên…* (content-editor sửa `## Lộ trình` hay bài); 7 `age_words_en` + 4 `hint_too_long` Explorer (cảnh báo, content-editor); lệch khung 30 / `image_small` 49 Explorer (designer, không chặn).

## ios-dev 30/11 · E4–E5

> Chế độ auto, PM điều phối (`docs/explorer-device-plan.md` E4, E5). Chỉ sửa `apps/ios/`; không commit. Một máy: simulator **iPhone 16** (3E0435D8), boot một lần, đã `shutdown` khi xong. Gói nhúng `content/.build/pack` = `content_version` **68a72d33ba4c** (script "Embed content pack" chép lúc build, không đổi cách nhúng; log app: `pack opened: content_version 68a72d33ba4c, 20 topic(s), 0 rejected, 29628 asset(s)`).

### E4 · Sửa góp ý tester (mục "Tester 29/11 tối · Explorer (E1e)")

1. **Bộ vector `arrange-board-scoring` chạy trên Swift.** `VectorTests.swift`: thêm `("arrange-board-scoring", 7)`. `VectorHarness.swift`: nhánh `case "arrange-board-scoring"` → `arrangeQuizScore(block:actions:rules:)` theo README (`score_arrange_item`): bảng bắt đầu trống, phát lại từng `action`; mỗi `check` làm `tries` tăng → `Try.board(bảng lúc bấm)` (đúng như `ArrangeSession.arrangeQuizMove`); bảng không `done` → `board_not_done`; lỗi tầng bảng truyền thẳng; rồi `scoreItem(.arrangeBoard(answer:), tries, rules)` + `board_message`, `board_tries`. Dùng `rules` của từng ca (không ép `check_all`). Ca 007 `proposed` chạy như mọi ca proposed khác (harness chạy cả proposed) và **khớp** `no_tries`. Kết quả: `vectors arrange-board-scoring: 7/7 pass · confirmed 6/6 · proposed 1/1`; `arrange-board` 37/37.
2. **`ArrangeStep.swift` `.task(id: refused)`** → `.task(id: refusals)`: bộ đếm `refusals` tăng ở mỗi lần chạm sai, nên chạm sai cùng một thẻ hai lần liên tiếp vẫn khởi động lại lớp mờ 0,9 s.
3. **Ghi chú, không sửa:** `ArrangeSession.arrangeQuizRules` ép `check_all` cho câu quiz `arrange_board`; thêm chú thích ngay trên hàm: đợt 2 nếu mở câu Explorer (hướng (a)) thì đọc `arrange_mode` thật và chốt lại ca 007.

### E4 · Một lượt trên iPhone 16 (08:02–09:52)

`xcodebuild test -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-…'` (toàn bộ unit SKKit + app + UI): **TEST FAILED**, `totalTestCount` 689 · **667 pass · 10 fail · 12 skip** (máy đếm cả ca tham số: 752 pass).
- Unit (SKKit 9 target + `ScienceKidsTests`): 600 · **594 pass · 6 fail · 0 skip**.
- UI (`ScienceKidsUITests`): 89 · **73 pass · 4 fail · 12 skip** (skip có sẵn: ảnh chụp, `*WithSystemReduceMotion`, SK047 Shots tắt, `SK061SkyRunUITests`).

Mười test đỏ, nguyên nhân và cách sửa:

| Test | Vì sao đỏ | Sửa |
| --- | --- | --- |
| `ScienceKidsTests/InfoPlistTests.versionAndBuild` | build "2" (E5 tăng build) ≠ "1" | mong đợi "2" |
| `ContentKitTests/ContentPackTests.builtPackOpens` | test mở gói với `appVersion: "0.2.0"`; gói đòi 0.3.0 → 21 topic bị từ chối | "0.3.0" |
| `LessonEngineTests/rulesDecodeFromVectorDefaults` | `default_rules` của vector không có `arrange_mode` → `arrangeModeMissing: true` | mong đợi `arrangeModeMissing: true` |
| `LessonPlayerTests/PlayPackTests.everyLessonHasBasketsOrNoPlay` | *Gọi tên…* có 7 giỏ + 1 bảng (bài 4 `cycle`) | đếm giỏ + bảng của chủ đề = 8 |
| `PlayPackTests.discovererLessonGoesFromLearnToQuiz` | `song-bat-dau-tu-dau` nay có Chơi `row` | lấy bài Discoverer đầu tiên không có `play` trong gói |
| `PlayPackTests.explorerLessonsWithAndWithoutBaskets` | `cay-moc-len-tu-hat` nay có Chơi `row` | kiểm bài đó là `.arrangeBoard` `row`, session có bước Chơi |
| `SK047ShotsUITests.testExplorerRecapsNotSeenBefore` | `ca-va-luong-cu` nay có Chơi `cycle`; helper chỉ biết giỏ | `Pack.Lesson.arrangeCards` + `PlayDrag.arrangeAll` (chạm thẻ theo thứ tự nội dung, vòng lại tới khi xong, rồi mũi tên); dùng ở `SK047ShotsUITests.playTray` và `SK047FlowUITests` |
| `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz` | `muoi-hai-thang` và `song-bat-dau-tu-dau` nay có Chơi; Explorer không còn bài nào không có Chơi | chọn bài từ gói: Explorer đầu tiên không có `play` (không có → bỏ nửa Explorer, in log), Discoverer đầu tiên không có `play` |
| `SK084ExplorerHintUITests.testSingleChoiceAndTrueFalseLadder` và `.testReduceMotionStillHints` | câu TF w2 mới của `con-vat-nuoi-trong-nha` ("A buffalo can fly.") có bong bóng bậc 2 dài (4 dòng EN + VI); khung XCUI của ô `lesson.tf.false` (525, cao 198/220) chạm mép thanh 723 + 28. Ảnh chụp tay: bàn tay `.bottomTrailing` thò 50 pt dưới ô **bị thanh mũi tên cắt** | `ExplorerQuestionStep`: ô TF dùng `hand: .fitted` (tay nằm trong góc phải dưới của ô, như ô `order_sequence` và thẻ bảng ráp) |

**Chạy lại riêng 10 test đỏ một lần** (`-only-testing`, cùng máy): **7 pass · 3 fail**. Ba test còn đỏ lần hai, dừng theo luật:
- `SK084ExplorerHintUITests.testSingleChoiceAndTrueFalseLadder` và `.testReduceMotionStillHints`: vẫn `lesson.tf.false (200.0, 525.0, 168.0, 198.0) is under the bar (top 723.0)`. Ảnh sau khi sửa (`tf-strong-rm-after-fix.png`): ô 168 kết thúc ~695, lớp dưới ~700, thanh 731, **tay nằm trong ô, không bị che**. Khung XCUI vẫn cao 198 (hơn ô 30 pt), có lẽ do khung hint/bóng của `choiceHint` cộng vào khung trợ năng. Cần tester xem lại cách đo (khung ô hay khung trợ năng) hoặc designer đổi `barGap`/bố cục cho bong bóng 4 dòng. Chưa sửa thêm.
- `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz`: bài Discoverer không Chơi đầu tiên có câu Khởi động `fill_blank_bank` (w2), mà `answerRight` của file này chạm `lesson.choice.w2_surface` thay vì `lesson.bank.*` → `no button lesson.choice.w2_surface after 20 s`. Lỗi của helper test, không phải app. Dừng, chưa sửa.

### E4 · Ảnh chụp (gói 68a72d33ba4c, iPhone 16)

Trong thư mục tạm của phiên `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/e4-shots/`:
- `cycle4-lon-len-01-start.png`, `-02-wrong.png`, `-03-placed.png`, `-04-done.png`: *Lớn lên* 1 `cycle` 4 ô (ô mốc trên cùng, ô kế sáng vàng hoè, sai nảy về, đúng khoá viền xanh, xong → `messages.done` + mũi tên thay kho).
- `cycle5-lon-len-05-start.png`, `-hinted.png`: *Lớn lên* 5 `cycle` 5 ô, 4 thẻ kho một hàng; sai 2 lần → thẻ đúng bậc 2.
- `row3-cay-quanh-em-01-rm-start.png`, `-rm-hinted.png`: *Cây quanh em* 1 `row` 3 ô với **Giảm chuyển động** (bậc 2 có tay đứng yên `.fitted`).
- `run1-pack-e01-dong-vat-co-vu-baskets.png`, `run1-pack-e08-con-vat-de-con-baskets.png`: giỏ một giỏ mở (gói thật, từ UI test).
- `run1-sk084-01-idle.png` (gợi ý tự động sau 8 s, ảnh ở Khởi động; Quiz dùng cùng cơ chế), `run1-sk084-02-soft.png`, `run1-sk084-03-strong.png`, `run1-sk084-12-rm-strong.png`.
- `tf-strong-rm-after-fix.png`: ô TF bậc 2 sau khi sửa, Giảm chuyển động, không bị thanh che.
- `run1-sk080-e01/e03/e05*.png`: bảng ráp Explorer từ `TestContent` (UI test SK080).
Nhận xét: `cycle` 5 ô và kho 4 thẻ vừa khung iPhone 16; thẻ kho bậc 2 (lớp dưới) ở `cycle` 5 gần chạm vạch home (~10 pt), không che.

### E5 · Release lên "iPhone Luu"

- `MARKETING_VERSION` **0.3.0** (đã có), `CURRENT_PROJECT_VERSION` **1 → 2** (`Config/Base.xcconfig`).
- Máy: `xcrun devicectl list devices` lúc 10:12 → `iPhone Luu … BDC8A870-… available (paired)`; ngay sau đó `unavailable` (`tunnelState: unavailable`, `ddiServicesAvailable: false`). `xcodebuild -configuration Release -destination 'platform=iOS,id=00008110-0014248C2632401E'` → exit 70:
  > xcodebuild: error: Timed out waiting for all destinations matching the provided destination specifier to become available … error:Browsing on the local area network for iPhone Luu, which has previously reported preparation errors Ensure the device is unlocked and attached with a cable or associated with the same local area network as this Mac. The device must be opted into Developer Mode to connect wirelessly.
- Build không cần máy (`-destination 'generic/platform=iOS' -configuration Release`) → **BUILD FAILED**, lỗi ký nguyên văn:
  > /Users/buiduyluu/Documents/personal/science-kids/apps/ios/ScienceKids.xcodeproj: error: Signing for "ScienceKids" requires a development team. Select a development team in the Signing & Capabilities editor. (in target 'ScienceKids' from project 'ScienceKids')
- Theo luật: **dừng**, không đặt team, không `-allowProvisioningUpdates`, không cài. `DEVELOPMENT_TEAM` đang trống ở `Base.xcconfig` và `Local.xcconfig` không có. Chỉ đọc (không đổi): bản Release cài máy trước đây (27/11, 0.1.0 build 1) ký bằng "Apple Development: Luu Bui (QCAN6CATP2)", TeamIdentifier `QR744Y44FV`; máy có profile "iOS Team Provisioning Profile: *" (`QR744Y44FV.*`, có UDID iPhone Luu) **hết hạn 2026-12-05**.

**Duy tự build (một trong hai cách):**
1. *Xcode:* `cd apps/ios && ./bootstrap.sh` → mở `ScienceKids.xcodeproj` → target **ScienceKids** → Signing & Capabilities → Team = team của Duy (bản trước dùng `QR744Y44FV`), "Automatically manage signing" giữ nguyên. Product → Scheme → Edit Scheme → Run → Build Configuration **Release**. Mở khoá iPhone Luu, cắm cáp (hoặc cùng Wi‑Fi), chọn **iPhone Luu** ở thanh đích → ⌘R. Lưu ý: `xcodegen generate` chạy lại sẽ xoá team chọn trong Xcode; muốn giữ thì thêm dòng `DEVELOPMENT_TEAM = <Team ID>` vào `apps/ios/Config/Local.xcconfig` (gitignore).
2. *Dòng lệnh* (sau khi có `DEVELOPMENT_TEAM` trong `Local.xcconfig`, máy mở khoá và kết nối):
   `xcodebuild build -project apps/ios/ScienceKids.xcodeproj -scheme ScienceKids -configuration Release -destination 'platform=iOS,id=00008110-0014248C2632401E' -derivedDataPath /tmp/sk-device`
   `xcrun devicectl device install app --device BDC8A870-4C2F-5BF5-8F29-A4F9FC8199B1 /tmp/sk-device/Build/Products/Release-iphoneos/ScienceKids.app`
   `xcrun devicectl device process launch --device BDC8A870-4C2F-5BF5-8F29-A4F9FC8199B1 vn.sciencekids.app`
   Gói 910 MB nên bước cài mất vài phút.

### File đổi (apps/ios)

`Config/Base.xcconfig` (build 2) · `Packages/SKKit/Sources/LessonPlayer/Views/ArrangeStep.swift` · `…/LessonPlayer/ArrangeSession.swift` (chú thích) · `…/LessonPlayer/Views/ExplorerQuestionStep.swift` (tay TF `.fitted`) · `Packages/SKKit/Tests/LessonEngineTests/{VectorTests,VectorHarness,LessonEngineTests}.swift` · `Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift` · `Packages/SKKit/Tests/LessonPlayerTests/PlayPackTests.swift` · `ScienceKidsTests/InfoPlistTests.swift` · `ScienceKidsUITests/{PlayDrag,SK047FlowUITests,SK047ShotsUITests,SK071RealLessonUITests}.swift`.

**Còn mở:** cài máy (Duy đặt team, mở khoá máy); 3 UI test đỏ ở trên (tester: cách đo SK-084; helper `fill_blank_bank` của `SK071RealLessonUITests`); designer/Duy xem tay TF `.fitted`. Chưa kiểm: iPad, máy nhỏ (iPhone 16e) trên simulator; VoiceOver thật.
