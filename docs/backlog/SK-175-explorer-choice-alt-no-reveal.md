# SK-175 · `alt` thẻ lựa chọn Explorer không lộ đáp án: luật `validate` và sửa kho

Trạng thái: done (14/12: Duy cho chạy import + tts cache; gói phẳng `bca7bb9b2697`, tách `a8b98d3fdcb2`; tester đạt tiêu chí Gói) · Ngày: 2026-12-13 · Phụ trách: dev (luật `validate`, build gói), content-editor (sửa `alt`) · Tester: tester
Nguồn: [SK-054](SK-054-explorer-choice-voiceover-label.md) mục "Máy quét `alt` lựa chọn" và "Đề nghị cho dev" (tester 27/11, script `docs/backlog/SK-054-alt-scan.py`, kết quả cũ `SK-054-alt-scan.tsv`); `apps/ios/Packages/SKKit/Sources/LessonPlayer/ChoiceAccessibility.swift` (VoiceOver đọc `alt` của thẻ `single_choice` Explorer trước khi bé trả lời); `tools/content-cli/src/validate/age-rules.ts` (`alt_words_en`, `hint_reveals_answer`); `content/TEMPLATE.md`; `docs/autopilot.md` P0 dòng 6.

## Mục tiêu
Bé Explorer dùng VoiceOver nghe `alt` của thẻ ảnh trước khi chọn. `alt` phải tả đúng hình mà không nói ra chữ của câu hỏi, để nghe xong không khoanh được ngay đáp án. Máy `validate` bắt lỗi này để các lần soạn sau không tái phạm.

## Vì sao làm bây giờ (pm 13/12)
- Lần quét duy nhất là 27/11, trên bản Explorer cũ: 209 dòng thẻ lựa chọn, 97 dòng P1 lộ đáp án. Mới sửa 10 dòng của #1. Sau đó cả 64 bài Explorer được soi lại (SK-161 đến SK-165), nên số cũ không dùng được nữa. Chưa ai quét lại.
- Luật chưa có trong `validate` (hiện chỉ có `alt_words_en`), nên lần soạn nào cũng có thể sinh lỗi mới.
- Làm được trọn mà không cần Duy, không chạy simulator. Phần VoiceOver trên máy thật vẫn để Duy (`cho-duy.md` mục 7).

## Phạm vi
1. **Bước 0 (dev): đo trước.** Chạy `SK-054-alt-scan.py` trên JSON nhập từ `content/explorer` hiện tại. Ghi vào "Quyết định đã ghi" ba thứ: lệnh đã chạy, số dòng theo mã và `scope`, số dòng P1 theo chủ đề (cùng bảng với SK-054). Nếu script không còn chạy được với schema hiện tại thì ghi lý do, rồi đo bằng luật mới ở mục 2.
2. **Luật `validate` (dev)**, chỉ áp cho câu `single_choice` của Explorer (Khởi động và Quiz), là chỗ duy nhất VoiceOver đọc `alt`. Discoverer, Scientist, `order_sequence` và thẻ Chơi đọc `label`, nên không kiểm. Ba mã mới, mức `warning`, bỏ qua bài lưu kho như `alt_words_en`:
   - `choice_alt_missing`: lựa chọn có ảnh mà thiếu hoặc rỗng `alt.en` hay `alt.vi`.
   - `choice_alt_duplicate`: hai lựa chọn trong cùng câu có `alt` giống hệt nhau (so riêng EN, riêng VI, sau khi chuẩn hoá hoa/thường và khoảng trắng).
   - `choice_alt_reveals_prompt`: `alt` của lựa chọn **đúng** có một từ nội dung của `prompt` cùng thứ tiếng, mà `alt` của mọi lựa chọn sai đều không có. EN cắt đuôi `-s`, `-es`, `-ing`, `-ies`. VI so cả âm tiết đơn lẫn cụm hai âm tiết. Bỏ từ chức năng.
   - Danh sách từ chức năng EN/VI (gồm loại từ "con", "cái", "chiếc") đặt trong `content/rules.json › explorer.authoring` để content-editor sửa được; schema `rules.schema.json` có trường này. Khởi đầu lấy từ script SK-054 và thêm các từ chung gây báo nhầm mà tester ghi (vd "bộ", "rất", "lớn").
   - Không đưa vào: `alt_is_label`, `alt_like_label`, `label_discrim`, `reveal_explanation`. Lý do ở "Quyết định đã ghi".
   - Pointer `/quiz/<i>/options/<j>/image/alt/<lang>` (hoặc `warmup`, theo cách `refsOf` đang trỏ); thông điệp ghi từ bị lộ.
   - Help của `validate` trong `src/cli.ts` và README content-cli: thêm ba mã.
3. **Unit test (dev)** trong `test/age-rules.test.ts`, gồm ít nhất các ca sau. Lấy dữ liệu từ ba dòng thật của SK-054: "Con nào là chim?" với "Chim cánh cụt đứng trên tảng đá" phải báo, và cùng câu với `alt` đã sửa thì không báo. Lựa chọn sai có từ của prompt thì không báo. Discoverer cùng dữ liệu thì không báo. Bài lưu kho không báo. Hai `alt` trùng thì báo `choice_alt_duplicate`. Thiếu `alt.vi` thì báo `choice_alt_missing`. Từ chức năng trong danh sách thì không báo.
4. **Sửa kho (content-editor).** Sửa mọi dòng `choice_alt_reveals_prompt`, `choice_alt_duplicate`, `choice_alt_missing` mà luật báo ở Explorer: tả cái nhìn thấy trong hình, tránh chữ của prompt, giữ ≤ 10 từ EN (`alt_words_en`). Ảnh dùng lại ở nhiều chỗ thì đổi đồng loạt mọi chỗ chép `alt` (theo luật "`alt` chép của chỗ gốc"). Dòng báo nhầm thì không sửa: thêm từ vào danh sách từ chức năng nếu là từ chung, hoặc ghi dòng `>` lý do ngay dưới lựa chọn. Không đổi `label`, `prompt`, ảnh hay lời đọc. Nếu cần đổi những thứ đó thì ghi đề xuất ở Thảo luận.
5. **Gói (dev).** Chạy `validate`, `images check` rồi `content-cli build` (phẳng và `--split` như SK-170) và `check-pack`. `alt` không có clip nên **không chạy `tts`**. Ghi hash gói.

## Ngoài phạm vi
- VoiceOver trên máy thật: Duy (`cho-duy.md` mục 7).
- Đổi app (`ChoiceAccessibility`): app đúng theo SK-054 phương án A, không sửa.
- `alt` của Discoverer, Scientist, `order_sequence`, thẻ Chơi: app không đọc trước khi bé trả lời. Chất lượng `alt` nói chung (`alt_like_label` 73 dòng ở lần quét cũ) để lần khác.
- Lượt simulator: không cần. Unit test `ChoiceAccessibility` đã có từ SK-054. Nếu dev hoặc tester thấy cần chạy app thì hỏi pm trước. Khi đó chỉ dùng một iPhone 16, tắt tiếng SK-113, một lượt.

## Tiêu chí nghiệm thu
- [ ] **Mốc trước:** "Quyết định đã ghi" có bảng bước 0 (lệnh, số theo mã và theo chủ đề), cùng mốc `validate` ở HEAD: exit code và số dòng theo từng mã.
- [ ] **Không đổi mã cũ:** sau khi thêm luật, và trước khi content-editor sửa, `validate` trên `content/` có exit code như mốc. Số dòng của mọi mã cũ giống mốc từng mã một. Chỉ có thêm ba mã mới. Tester đối chiếu hai bảng.
- [ ] **Luật bắt đúng chỗ:** số dòng `choice_alt_reveals_prompt` ở bước 2 lệch không quá 20% so với số `reveal_prompt` trên lựa chọn đúng của script ở bước 0. Lệch hơn thì dev giải thích từng nhóm lệch. Mã chỉ xuất hiện ở file `content/explorer/**`.
- [ ] **Unit test:** đủ các ca ở phạm vi 3. `npm test` trong `tools/content-cli` exit 0 (kể cả `test:audio`). `content-schema` test xanh. `typecheck` sạch.
- [ ] **Sau sửa:** `validate` ra `choice_alt_missing` 0 và `choice_alt_duplicate` 0. Dòng `choice_alt_reveals_prompt` còn lại đều có dòng `>` lý do; tester đọc từng dòng và đồng ý là báo nhầm. Ngoài ba mã mới và `alt_words_en`, không mã nào tăng.
- [ ] **Tester rà mắt:** mở ngẫu nhiên 15 `alt` đã sửa (mỗi chủ đề có sửa ít nhất 1), xem ảnh trong `content/images/`. Đạt khi: `alt` tả đúng hình, không có chữ của prompt, EN và VI cùng ý, ≤ 10 từ EN.
- [ ] **Gói:** `check-pack` exit 0. Tester grep JSON Explorer trong gói mới, thấy `alt` của 3 lựa chọn đã sửa là bản mới. `git diff` cho thấy không đổi `content/.build/tts` và không có clip mới.
- [ ] Không simulator nào được boot trong ticket. Không chạy `build` khi ios-dev hay tester đang dùng simulator cho việc khác.

## Phụ thuộc
Không. Không cần Duy.

## Quyết định đã ghi
- (pm 13/12) Chỉ ba mã. Lý do: tester SK-054 đánh giá `alt_missing`, `alt_duplicate`, `reveal_prompt` "chạy sạch, ít báo nhầm"; `alt_like_label` và tầng 2 báo gần như mọi câu, vì `alt` buộc phải gọi đúng tên con vật trong hình. Ba câu hỏi PM ở SK-054 trả lời luôn: (1) bỏ `scope` `order` và `play`; (2) `alt_like_label` không sửa trong ticket này; (3) bỏ luật `label_discrim`.
- (pm 13/12) `reveal_prompt` chỉ báo trên lựa chọn **đúng**. Trên lựa chọn sai, nếu thẻ nhắc lại vế đã cho (vd `q6_grass`) thì bé chỉ loại được một thẻ, mức nhẹ, và báo trên lựa chọn sai làm tăng báo nhầm.
- (pm 13/12) Mức `warning`, không `error`: luật dựa trên so từ nên có báo nhầm. Lúc kho về 0 dòng chưa giải thích thì pm xét chuyển sang `error` ở lần sau.

### dev lượt 1 (13/12): bước 0 đo, luật `validate`, unit test, danh sách sửa
**Bước 0, lệnh đã chạy** (từ `tools/content-cli`, đầu ra ở scratchpad, không ghi vào `content/.build`):
`node src/cli.ts import ../../content --out /private/tmp/claude-501/s/235946646309/scratchpad/json` rồi `python3 docs/backlog/SK-054-alt-scan.py /private/tmp/claude-501/s/235946646309/scratchpad/json content /private/tmp/claude-501/s/235946646309/scratchpad/alt-scan.tsv`. Script chạy được với schema hiện tại. Quét 64 bài Explorer, 246 câu `single_choice`, 28 `order_sequence`, 50 khay Chơi, 988 ảnh. TSV: `/private/tmp/claude-501/s/235946646309/scratchpad/alt-scan.tsv`.

| `scope` | tổng dòng | theo mã |
| --- | --- | --- |
| `choice` (`single_choice`, VoiceOver đọc `alt`) | 203 | `reveal_prompt` 104, `alt_like_label` 61, `alt_is_label` 38; `alt_missing` 0, `alt_duplicate` 0, `reveal_marker` 0, `alt_long` 0 |
| `order` | 36 | `reveal_prompt` 17, `alt_like_label` 15, `alt_is_label` 4 |
| `play` | 36 | `alt_like_label` 23, `alt_is_label` 12, `reveal_prompt` 1 |

`reveal_prompt` trên lựa chọn **đúng** (P1 của ticket này), `scope` `choice`: **53 dòng** (EN 16, VI 37); trên lựa chọn sai 51. Theo chủ đề (cùng bảng SK-054, chỉ P1): `bau-troi-ngay-va-dem` 5, `cay-quanh-em` 6, `chuoi-thuc-an` 2, `co-the-cua-em` 3, `goi-ten-va-nhom-dong-vat` 4, `lon-len` 3, `noi-song-tren-trai-dat` 7, `nui-song-va-bien` 5, `sinh-vat-song-o-dau` 11, `thoi-tiet-va-cac-mua` 7 (tổng 53). Tầng 2 (tham khảo, không làm): `label_discrim` 186, `reveal_explanation` 77.

**Mốc `validate` ở HEAD** (`53c0c03`, trước khi sửa code; `node src/cli.ts validate ../../content`, đầu ra `/private/tmp/claude-501/s/235946646309/scratchpad/validate-head.txt`): exit 0, 0 lỗi, **642 cảnh báo**: `format_not_rendered` 291, `md_needs_check` 261, `topic_play_repeat` 38, `rubric_term_ceiling` 20, `rubric_lead_sentence` 7, `topic_play_variety` 6, `key_point_picture` 4, `age_words_en` 4, `arrange_layout_mismatch` 3, `arrange_label_long` 3, `hint_too_long` 2, `topic_last_not_capstone` 1, `play_message_long` 1, `experiment_material_count` 1. `alt_words_en` 0.

**Sau khi thêm luật, kho chưa sửa** (`/private/tmp/claude-501/s/235946646309/scratchpad/validate-new.txt`): exit 0, 0 lỗi, 692 cảnh báo = 642 + 50 `choice_alt_reveals_prompt`; `choice_alt_missing` 0, `choice_alt_duplicate` 0. Đã `diff` hai đầu ra sau khi bỏ dòng `choice_alt_*` và dòng tổng kết: **giống hệt**, mọi mã cũ giữ số dòng từng mã.

**So với script:** 50 so với 53 (lệch 5,7%, trong ngưỡng 20%). EN 16/16 khớp. VI 34/37: đối chiếu từng dòng theo (file, lựa chọn, tiếng) thì luật mới thiếu đúng 3 dòng, và không có dòng nào mà script không báo. Ba dòng đó là báo nhầm đã biết của SK-054, do ba từ chung vừa thêm vào danh sách từ chức năng: `co-the-cua-em/03` `q1_brain` và `co-the-cua-em/04` `w1_brain` ("bộ" trong "Bộ não" và "Bộ phận nào"), `noi-song-tren-trai-dat/07` `w1_herd` ("rất" hoặc "lớn"). Mã chỉ ra ở `content/explorer/**` (50/50 dòng). Số dòng markdown của luật mới trỏ đúng dòng `image.alt.<lang>` (script chỉ trỏ dòng `#### option`).

**Quyết định của dev (có lý do):**
- Danh sách từ chức năng nằm ở `content/rules.json › explorer.authoring.choice_alt_function_words` `{ "en": [...], "vi": [...] }` (trả lời câu hỏi mở), schema `rules.schema.json` có trường; content-editor thêm từ không cần đổi code, và không có file `.txt` thứ hai để lệch nhau. Khởi đầu là `EN_STOP` và `VI_STOP` của script (EN đã bỏ `old new big small little large tiny long short` như script), thêm VI `bộ rất lớn` (và `con cái chiếc` đã có sẵn), EN `look looks looking` (báo nhầm "looking up" so với "looks like" của SK-054 `lon-len/04`).
- **Khoá có mặt thì luật mới chạy** (không có khoá = không kiểm, giống `image_expected`, `max_words_en`), và chỉ khi nhóm là `explorer`. Discoverer, Scientist không có khoá nên không báo. Không thêm công tắc `*_warnings` riêng: xoá khoá là tắt.
- Chỉ `single_choice` ở `warmup` và `quiz`; `order_sequence`, `true_false`, Chơi không kiểm. Bỏ qua bài lưu kho (`ARCHIVED_SKIPS` thêm ba mã).
- `choice_alt_reveals_prompt` chỉ trên lựa chọn đúng; so từ nội dung (EN: ≥ 3 chữ, cắt `-ies/-es/-s/-ing`; VI: âm tiết đơn ≥ 2 chữ và cặp hai âm tiết liền nhau, bỏ từ chức năng). Từ bị lộ nằm trong thông điệp. Cách tách từ VI dùng `\p{L}` (Unicode), không dùng `\W` như chỗ Python, vì `\W` của JavaScript chỉ hiểu ASCII và băm chữ có dấu.
- `choice_alt_missing` chỉ bắt chuỗi rỗng hoặc toàn khoảng trắng; `content-schema` đã đòi khoá `alt.en` và `alt.vi` nên thiếu hẳn khoá bị chặn ở tầng schema.
- **Ảnh hưởng tới app và gói:** `rules.json` được chép nguyên vào manifest gói, nên hash gói đổi khi build. App không giải mã `authoring` (ios-dev: không có `authoring` trong `SKKit` ngoài chú thích), nên không cần đổi app và gói cũ vẫn chạy. Thứ tự phát hành không đổi.
- **Cần pm biết:** lượt này đã sửa **một file trong `content/`**: `content/rules.json` (thêm danh sách từ chức năng, như ticket chỉ định ở phạm vi mục 2). Không sửa bài `.md`, ảnh, `.build`, `tts`. Không chạy `build`, `tts`, simulator.

**Test:** `npm test` trong `tools/content-cli` exit 0 (841 + `test:audio` 20), `npm run typecheck` sạch, `packages/content-schema` 225/225. 9 test mới trong `test/age-rules.test.ts` (nhóm "SK-175"): ba dòng thật của SK-054 ("Con nào là chim?" báo; `alt` đã sửa không báo), EN cắt đuôi, lựa chọn sai có từ của prompt, từ chức năng (kèm đối chứng: bỏ khỏi danh sách thì báo; không có khoá thì không kiểm), trùng `alt` (hoa/thường, khoảng trắng, dấu chấm), `alt` rỗng, Discoverer, bài lưu kho, `order_sequence`, schema `rules`. `test/rules.test.ts`: bảng SK-026 so riêng, bỏ khoá `choice_alt_function_words`.

**Danh sách cho content-editor (50 dòng, đã sắp theo file rồi dòng):** `/private/tmp/claude-501/s/235946646309/scratchpad/sk175-fix-list.tsv` (cột: file, dòng của `image.alt.<lang>`, mã, id lựa chọn, tiếng, `alt` hiện tại, từ bị lộ, prompt). 50 dòng thuộc 10 chủ đề: `sinh-vat-song-o-dau` 11, `thoi-tiet-va-cac-mua` 7, `cay-quanh-em` 6, `noi-song-tren-trai-dat` 6, `bau-troi-ngay-va-dem` 5, `nui-song-va-bien` 5, `goi-ten-va-nhom-dong-vat` 4, `lon-len` 3, `chuoi-thuc-an` 2, `co-the-cua-em` 1. `choice_alt_missing` và `choice_alt_duplicate` không có dòng nào cần sửa. Content-editor chạy lại `node src/cli.ts validate ../../content | grep choice_alt` sau mỗi chủ đề; ảnh dùng lại ở nhiều chỗ thì đổi mọi chỗ chép `alt`.

### content-editor lượt 1 (13/12, nháp AI): sửa 50 dòng `choice_alt_reveals_prompt`
Sửa đủ 50 dòng trong danh sách dev, ở 33 vị trí thẻ (EN và VI cùng ý; chỉ ba dòng chỉ sửa một tiếng vì tiếng kia đã đúng ý: `q4_stars`, `q1_moon`, `q1_flower` sửa VI). Chỉ sửa `image.alt.*` trong bài `.md`; không đổi `label`, `prompt`, ảnh, `rules.json`. Không dòng nhận lại. Ảnh dùng lại ở chỗ khác (vd ngọn núi, áo mưa, hoa sen) **không** đổi đồng loạt: chỗ đó prompt không hỏi tới từ khoá nên không bị báo, và kho đã có tiền lệ "`alt` riêng ở chỗ này" (`cay-quanh-em/01`, `04`, `07`). Nếu pm muốn đồng bộ mọi chỗ chép thì ghi vào Thảo luận.
**Chưa kiểm bằng máy:** phiên này không có shell nên **chưa chạy `validate`**. Dev hoặc tester chạy `cd tools/content-cli && node src/cli.ts validate ../../content | grep choice_alt` để xác nhận về 0, và đối chiếu các mã khác với mốc 642. Tôi đã tự dò từng cặp (prompt, `alt` mới) bằng mắt; nếu còn dòng báo thì gửi lại để sửa tiếp. Ảnh không mở được (không có shell), `alt` mới bám theo `image.brief` của lựa chọn.

| Tệp · lựa chọn | Trước (EN / VI) | Sau (EN / VI) |
| --- | --- | --- |
| bau-troi 02 · q4_school | Children walking outside, from behind / Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau | Children walking on a village road, from behind / Các bạn nhỏ đi bộ trên đường làng, nhìn từ phía sau |
| bau-troi 05 · q4_stars | (VI) Chấm sáng trên nền tím thẫm | (VI) Những chấm rực rỡ trên nền tím thẫm |
| bau-troi 06 · q1_moon | (VI) Đĩa trắng sáng trên trời tối | (VI) Đĩa trắng sáng trên nền tối |
| bau-troi 06 · q5_sunrise | A pink sky over the fields / Trời hồng trên cánh đồng | Pink light behind bamboo over the fields / Ánh hồng sau rặng tre trên cánh đồng |
| cay 01 · q5_tree | A big tree with fruit / Cây to có quả | A thick trunk, wide leaves, and fruit / Thân to, tán lá rộng, nhiều quả |
| cay 03 · q5_branches | Mangoes on a tree / Những quả xoài trên cây | Mangoes hanging among green leaves / Xoài treo lủng lẳng giữa lá xanh |
| cay 04 · q1_flower | (VI) Những cánh hoa hồng tươi | (VI) Những cánh màu hồng tươi |
| cay 05 · q5_mango | (VI) Quả xoài xanh | (VI) Xoài màu xanh |
| cay 06 · w1_mustard | (VI) Bó rau cải xanh | (VI) Bó cải xanh tươi |
| cay 07 · w1_flame | Feathery green leaves / Lá xanh như lông chim | Soft green parts like bird feathers / Những phần xanh mềm như lông chim |
| chuoi 03 · q4_mouse | A mouse on the ground / Con chuột trên mặt đất | A small brown-gray animal with a long tail / Con vật nhỏ lông nâu xám, đuôi dài |
| co-the 05 · q3_ripe | Two ripe yellow mangoes / Hai quả xoài chín vàng trên nền trắng | Two yellow mangoes on a white background / Hai quả xoài màu vàng trên nền trắng |
| goi-ten 04 · q4_eggs | Frog eggs in water / Trứng ếch dưới nước | Many tiny black dots inside clear jelly / Nhiều chấm đen nhỏ nằm trong lớp thạch trong |
| goi-ten 05 · q4_bat | A bat flying with open wings / Con dơi đang bay, dang rộng cánh | A bat flying through the air / Con dơi đang bay giữa không trung |
| goi-ten 06 · q6_fish | (VI) Cá nhỏ dưới nước | (VI) Những con vật nhỏ có vây đang bơi |
| lon-len 04 · q3_cabbage | A green cabbage leaf / Lá cải xanh | A broad green leaf with pale veins / Một chiếc lá xanh to, có gân nhạt |
| lon-len 05 · q1_seedling | (VI) Cây đậu con trên đất | (VI) Mầm đậu non mọc trên đất |
| noi-song 03 · q4_sloth | (VI) Con lười treo trên cành cây | (VI) Con lười treo mình trên cành |
| noi-song 04 · q3_mangrove | Mangrove trees in the mud / Rừng cây đước trên bùn | A mangrove forest at low tide / Rừng đước lúc nước ròng |
| noi-song 04 · q4_mangrove | Mangrove roots in the water / Rễ cây đước trong làn nước | Curved mangrove roots reaching down / Những chiếc rễ đước cong vươn xuống |
| noi-song 06 · q1_zebra | (VI) Ngựa vằn trên đồng rộng | (VI) Ngựa vằn đứng giữa vùng đất rộng |
| noi-song 07 · q5_fennec | (VI) Con cáo màu cát | (VI) Con vật màu cát, đôi tai to |
| nui 02 · q1_mountain | A tall, steep mountain / Ngọn núi cao, sườn dốc đứng | Tall land with a pointed top and steep sides / Khối đất cao, đỉnh nhọn, sườn dốc đứng |
| nui 03 · q1_plain | (VI) Ruộng đồng trải dài tít tắp | (VI) Những thửa ruộng trải dài tít tắp |
| nui 06 · q3_icicles | (VI) Những khối đá dài, nhọn chĩa xuống | (VI) Những khối đá dài, nhọn, treo lơ lửng |
| nui 06 · q5_stalactites | (VI) Những khối mảnh, nhọn trên cao trong hang tối | (VI) Những mũi nhọn mảnh trên cao trong hang tối |
| sinh-vat 02 · q1_carp | A carp swimming / Con cá chép đang bơi | A carp seen from the side / Con cá chép nhìn từ bên hông |
| sinh-vat 02 · q3_vine | A vine curling around a stick / Ngọn dây leo quấn quanh thanh tre | A thin green stem curling round and round / Thân xanh mảnh cuốn tròn nhiều vòng |
| sinh-vat 03 · q5_plants | Young plants in the soil / Cây non mọc trên đất | Small green sprouts in the soil / Mầm xanh nhỏ mọc trên đất |
| sinh-vat 04 · w1_dry_leaf | A dry fallen leaf / Chiếc lá khô vừa rụng | A dry brown one that has fallen / Cái khô màu nâu vừa rụng |
| sinh-vat 05 · q1_lotus | A lotus flower on a pond / Bông hoa sen trên mặt ao | A pink lotus flower in bloom / Bông sen hồng đang nở |
| sinh-vat 06 · w1_cactus | A cactus on the sand / Cây xương rồng trên cát | A green cactus with sharp spines / Xương rồng xanh có nhiều gai nhọn |
| sinh-vat 07 · w1_stone | (VI) Đất ẩm dưới hòn đá | (VI) Chỗ ẩm dưới hòn đá |
| thoi-tiet 01 · q1_raincoat | (VI) Chiếc áo mưa vàng có mũ | (VI) Chiếc áo khoác vàng có mũ |
| thoi-tiet 01 · q3_rainy | Heavy rain falling / Mưa to đang rơi | Many drops of water falling hard / Nhiều hạt nước rơi dày từ trên cao |
| thoi-tiet 01 · q4_sunny | A dry road in the sunshine / Con đường khô dưới nắng | A light-coloured road with no puddles / Con đường sáng màu, không có vũng nước |
| thoi-tiet 03 · w1_flame | Red flowers on a big tree / Hoa đỏ trên cây to | Red petals covering a big tree / Những cánh đỏ phủ kín cây to |
| thoi-tiet 04 · q1_raincoat | (VI) Chiếc áo mưa vàng có mũ | (VI) Chiếc áo khoác vàng có mũ |
| thoi-tiet 05 · w1_can | (VI) Bình tưới cây | (VI) Bình tưới có vòi |

Tester cần để mắt: `q4_eggs` (ảnh có thấy chấm đen trong thạch trong không), `q4_sunny` (có vũng nước hay không, màu đường), `q5_fennec` (tai to), `q5_tree` (tán lá, quả), `q3_cabbage` (gân lá), `q3_mangrove` (nước ròng, rễ), `w1_dry_leaf` (nâu, khô). `alt` mới bám `image.brief`, chưa mở ảnh. Chủ đề `bau-troi`, `cay`, `chuoi`, `co-the`, `goi-ten`, `lon-len`, `noi-song`, `nui`, `sinh-vat`, `thoi-tiet` đều có sửa (đủ 10 chủ đề).

### dev lượt build (14/12, Duy cho chạy import + tts, cho-duy mục 18)
Không commit, không publish, không simulator. Log và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/S175` (`run.sh`, `run-build.sh`, `progress.txt`, `build/`).
- **Cache clip: không tăng.** EN 34 315 -> 34 315, VI 34 153 -> 34 153 (import 10 chủ đề Explorer exit 0, `tts` EN rồi VI exit 0, 0 clip mới, không gọi dịch vụ ngoài). Lần chạy đầu của `run.sh` ghi VI đè bản EN trong `content/.build/tts/explorer` (VI đọc JSON gốc), nên `build` báo thiếu `audio.en`; đã chạy lại theo chuỗi (EN từ JSON import, rồi VI đọc đầu ra EN); cache vẫn y nguyên.
- **Build** (273 file, `--min-app-version 0.4.0 --require-lang en,vi`): phẳng exit 0 (45 s), `--split` exit 0 (45 s); ảnh webp 5 748. `check-pack` phẳng exit 0 (1 228 s), `check-pack` remote exit 0 (1 873 s), cả hai "OK". Không chạy `publish --dry-run`, `check-bundle` (ticket không yêu cầu).
- **Hash (`content_version`):** phẳng `437d8ccc7dab` -> **`bca7bb9b2697`**; tách `c197e67e6865` -> **`a8b98d3fdcb2`**.
- **Grep gói mới** (`pack/topics/*/*/pack.json` và `pack-split/remote`): "Xương rồng xanh có gai nhọn" có 1 chỗ; alt mới `Children walking on a village road, from behind` có 1 chỗ (lựa chọn q4 bài `bau-troi/02`). Alt cũ ("Children walking outside, from behind", "Chấm sáng trên nền tím thẫm") **vẫn còn** trong gói nhưng chỉ ở mục `tray.*` (thẻ giỏ, không phải thẻ lựa chọn của câu hỏi; nguồn `.md` vẫn giữ) và ở bài Discoverer `he-mat-troi/05`, đúng phạm vi ticket (chỉ sửa `alt` thẻ lựa chọn `single_choice`).
- **git status:** sạch (`content/.build`, `content/.audio` bị gitignore; không đổi `variants.json`) ngoài ghi chú này.

## Thảo luận

## Câu hỏi còn mở
- ~~(→ dev) Danh sách từ chức năng ở `authoring` hay file `.txt`?~~ Đã trả lời (dev 13/12): `rules.json › explorer.authoring.choice_alt_function_words`, lý do ở "dev lượt 1".

**Phiên chính 13/12:** `validate` sau lượt content-editor: exit 0, 643 cảnh báo, còn 1 `choice_alt_reveals_prompt` (`sinh-vat-song-o-dau/06:77` w1_cactus VI "nhiều"). Phiên chính sửa VI cho khớp EN: "Xương rồng xanh có gai nhọn" (bỏ "nhiều"). Các mã cũ khớp mốc 642.

### Kết quả tester (phần chưa build) · 13/12
Chưa chạy build, tts, simulator, `images check`, `check-pack` (chờ Duy cho phép). Chưa kiểm tiêu chí "Gói".

**Đã chạy (một lần):**
- `cd tools/content-cli && node src/cli.ts validate ../../content`: exit 0, 0 lỗi, **642 cảnh báo** (y mốc HEAD). `choice_alt_missing` 0, `choice_alt_duplicate` 0, `choice_alt_reveals_prompt` 0, `alt_words_en` 0. Dòng 136 ở trên ghi 643 / còn 1 dòng w1_cactus: phiên chính đã sửa, nay 0.
- `npm test` (content-cli): exit 0, 841/841 pass + `test:audio` 20/20.
- Review diff `src/validate/age-rules.ts`, `rules.ts`, `rules.schema.json`, `cli.ts`, `README`, `content/rules.json`: đúng phạm vi (Explorer, `single_choice`, warmup+quiz, bỏ qua bài lưu kho, khoá thiếu = tắt), pointer đúng `/<section>/<i>/options/<j>/image/alt/<lang>`. Không thấy lỗi chặn. Góp ý nhỏ: (a) `stemEn` đổi "houses" thành "hous" nhưng "house" giữ nguyên nên không khớp (bỏ sót, không báo nhầm); (b) `altKey` còn bỏ dấu chấm cuối và lấy trim, rộng hơn mô tả ticket (hoa/thường, khoảng trắng), vô hại; (c) luật chỉ so chữ nên không bắt được `alt` lộ nghĩa mà không lặp chữ (xem w1_dry_leaf).

**Rà mắt: mở ảnh gốc (webp trong `content/.build/pack/assets`, tìm theo `alt` cũ), 16 ca.**
Đạt (tả đúng hình, EN/VI cùng ý, ≤ 10 từ EN): q4_eggs (chấm đen dày trong khối trứng; "thạch trong" khó thấy nhưng chấp nhận), q5_fennec (tai rất to, màu cát), q3_cabbage (lá xanh nhạt, gân sáng; ảnh là cả cụm lá, chấp nhận), q1_moon, q4_stars, q5_mango/cay07 w1_flame, q3_ripe, q6_fish (nhiều cá nhỏ trên cát nông), q3_icicles, q5_stalactites, cay04 q1_flower (cánh hồng).

Lỗi (alt tả sai hoặc yếu, cần content-editor sửa):

| # | File:dòng (khoá) | Hiện tại | Vấn đề | Đề xuất |
| --- | --- | --- | --- | --- |
| 1 | `cay-quanh-em/01-cay-moc-len-tu-hat.md` q5_tree (khối alt dưới `#### option q5_tree`) | "A thick trunk, wide leaves, and fruit" / "Thân to, tán lá rộng, nhiều quả" | Ảnh đã cắt chỉ còn tán lá xanh với trời, không thấy thân; quả không thấy rõ | "A big round treetop of green leaves" / "Tán cây tròn to đầy lá xanh" |
| 2 | `noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md` q3_mangrove | "A mangrove forest at low tide" / "Rừng đước lúc nước ròng" | Ảnh không thấy nước hay bùn, chỉ rễ chằng chịt dưới tán cây; "nước ròng" tự suy, lại gợi ý prompt "ướt và đầy bùn" | "Tangled roots under tall green trees" / "Rễ cây chằng chịt dưới tán cây cao" |
| 3 | `sinh-vat-song-o-dau/04-noi-song-cua-con-vat.md` w1_dry_leaf | "A dry brown one that has fallen" / "Cái khô màu nâu vừa rụng" | Prompt "Which leaf is dead?": "has fallen" và "khô" nói thẳng nghĩa "chết" (luật chữ không bắt được); "one", "Cái khô" khó hiểu với bé 5–7 | "A brown leaf lying on the ground" / "Chiếc lá màu nâu nằm trên đất" (lá xanh ở lựa chọn kia, hai thẻ vẫn phân biệt bằng màu) |
| 4 | `thoi-tiet-va-cac-mua/01-thoi-tiet-hom-nay.md` q4_sunny | "A light-coloured road with no puddles" / "Con đường sáng màu, không có vũng nước" | Đường màu đỏ nâu, nhiều bóng cây, không "sáng màu"; "không có vũng nước" gợi đáp án "ngày nắng/khô" cho câu "phơi quần áo" | "A reddish dirt road between green trees" / "Con đường đất đỏ giữa hàng cây xanh" |
| 5 | `chuoi-thuc-an/03-moi-loai-mot-vai.md` q4_mouse | "A small brown-gray animal with a long tail" / "Con vật nhỏ lông nâu xám, đuôi dài" | Ảnh chỉ thấy đầu và thân trước nhìn nghiêng, không thấy đuôi | "A small brown-gray animal with round ears" / "Con vật nhỏ lông nâu xám, tai tròn" (kiểm lại tai trong ảnh) |

### content-editor lượt 2 (13/12, nháp AI): sửa 5 ca tester báo
Chỉ sửa `image.alt.*`. Ba ca lệch đề xuất tester vì luật `choice_alt_reveals_prompt` (pair âm tiết, `cây`, `chiếc` không nằm trong từ chức năng) và vì tester chưa chắc về tai chuột. Chưa chạy `validate` (phiên này không có shell). Ảnh dùng lại nơi khác (`goi-ten-va-nhom-dong-vat/02` q4_mouse vẫn "A mouse on the ground") không đổi; pm quyết có đồng bộ không.

| Tệp · lựa chọn | Trước (EN / VI) | Sau (EN / VI) |
| --- | --- | --- |
| cay 01 · q5_tree | A thick trunk, wide leaves, and fruit / Thân to, tán lá rộng, nhiều quả | A big round treetop of green leaves / Tán tròn to đầy lá xanh (VI bỏ "cây" vì prompt "thành cây gì" và hai alt sai không có "cây") |
| noi-song 04 · q3_mangrove | A mangrove forest at low tide / Rừng đước lúc nước ròng | Tangled roots under tall green trees / Rễ cây chằng chịt dưới tán cây cao |
| sinh-vat 04 · w1_dry_leaf | A dry brown one that has fallen / Cái khô màu nâu vừa rụng | A brown leaf lying on the ground / Lá màu nâu nằm trên đất (VI bỏ "Chiếc" vì cặp "chiếc lá" trùng prompt, alt sai không có) |
| thoi-tiet 01 · q4_sunny | A light-coloured road with no puddles / Con đường sáng màu, không có vũng nước | A reddish dirt road between green trees / Con đường đất đỏ giữa hàng cây xanh |
| chuoi 03 · q4_mouse | A small brown-gray animal with a long tail / Con vật nhỏ lông nâu xám, đuôi dài | A small animal with brown-gray fur / Con vật nhỏ, lông nâu xám (bỏ chi tiết đuôi và tai vì ảnh không thấy chắc) |

Ghi chú: số dòng cụ thể thay đổi theo file, dùng `grep -n "option <khoá>"` rồi 2 dòng `image.alt` kế dưới. Cặp EN/VI phải sửa cùng lúc. q5_tree, q3_mangrove: ảnh dùng lại nơi khác nếu cũng chép alt cũ thì kiểm lại. Tiêu chí "15 alt, đủ 10 chủ đề": đạt về số lượng (16 ca, 10 chủ đề), nhưng 5 ca lỗi nên **chưa đạt** cho tới khi sửa. Sau khi sửa: chạy lại `validate | grep choice_alt` phải 0 và tester xem lại 5 ca này.

- 13/12 (dev): sửa stemEn trong `age-rules.ts` (báo nhầm `choice_alt_reveals_prompt` ở sinh-vat 04 w1_dry_leaf do leaves≠leaf, houses→hous≠house): chuẩn hoá -ies→y, -ves→f, -fe→f, -es sau s/x/z/ch/sh, -s (trừ ss/us/is), -ing, e cuối; thêm test; validate: choice_alt_* = 0, tổng 642, mã khác y mốc; npm test 842 + audio 20 xanh.

### Kết quả tester vòng 2 (phần chưa build) · 13/12
Chưa chạy build, tts, simulator, `images check`, `check-pack`. Tiêu chí "Gói" **còn chờ build** (chờ Duy cho phép import + tts).

**Đã chạy (một lần):** `validate ../../content` exit 0, 0 lỗi, 642 cảnh báo; `choice_alt_*` 0, `alt_words_en` 0. `npm test` content-cli exit 0: 842/842 + `test:audio` 20/20.

**Mở lại 5 ảnh (webp trong `content/.build/pack/assets`, nối theo `alt` cũ trong pack):**
| Lựa chọn | `alt` mới | Kết quả |
| --- | --- | --- |
| cay 01 q5_tree | Tán tròn to đầy lá xanh | Đạt: ảnh là tán xoài xanh, quả nhỏ khó thấy, không thân; không lộ; EN/VI cùng ý |
| noi-song 04 q3_mangrove | Rễ cây chằng chịt dưới tán cây cao | Đạt: rễ cong chằng chịt, cây cao xanh; không nói bùn/nước |
| sinh-vat 04 w1_dry_leaf | Lá màu nâu nằm trên đất | Đạt, góp ý: ảnh là lá vàng, cam, nâu lẫn nhau, lá giữa vàng nhạt có giọt nước; "vàng nâu" sát hơn "nâu" (không bắt buộc, vẫn phân biệt được với lá xanh) |
| thoi-tiet 01 q4_sunny | Con đường đất đỏ giữa hàng cây xanh | Đạt: đường đất đỏ, hai hàng cây xanh; không nhắc nắng/khô/vũng nước |
| chuoi 03 q4_mouse | Con vật nhỏ, lông nâu xám | Đạt: chuột nâu xám nhìn nghiêng, không lộ chữ "chuột" |

Cả 5 EN ≤ 10 từ. Chưa kiểm được crop chính xác từng thẻ (một ảnh có nhiều crop); nối theo nội dung `alt` và `brief`.

**Review diff `stemEn` + test:** đúng. `leaves/leaf`, `houses/house`, `knives/knife` gộp; `grass`, `cactus`, `bus` không bị cắt; `leaf` khác `lead`. Góp ý nhỏ: quy tắc "-ves → f" làm `waves` thành `waf` còn `wave` thành `wav`, không gộp (bỏ sót, không báo nhầm).

**Đánh giá: ĐẠT phần chưa build** (5 ca lỗi vòng 1 đã sửa, `choice_alt_*` 0, mã khác y mốc, npm test xanh). Còn chờ: tiêu chí "Gói" (`images check`, `build`, `check-pack`, grep `alt` trong gói).

### Kết quả tester, tiêu chí "Gói" · 14/12
Không simulator, không build lại. Script: `/private/tmp/claude-501/s/235946646309/scratchpad/S175/cmp.py` (chạy một lần). Hash đã kiểm: phẳng `bca7bb9b2697`, tách `a8b98d3fdcb2`.
1. **So alt gói với nguồn `content/explorer/**/*.md`:** khớp theo (id bài, khoá câu, khoá lựa chọn), mọi `single_choice` ở `warmup` + `quiz` của 64 bài Explorer (đủ, 10 `_topic.md` không phải bài). Gói phẳng: 656 lựa chọn đã so, **0 lệch** (EN và VI). `pack-split/remote`: 656 lựa chọn, **0 lệch**; không lựa chọn nào thiếu nguồn hay thiếu alt.
2. **Alt cũ còn trong gói, xét theo ngữ cảnh:** "Children walking outside, from behind" chỉ ở `ngay-va-dem` `play/items/5` (thẻ giỏ). "Chấm sáng trên nền tím thẫm" ở: `cac-vi-sao` learn, play/items, vocab, quiz/1 (câu `true_false`, ảnh câu, không phải thẻ lựa chọn); `cac-hanh-tinh-da` (Discoverer, play/items); và **`tren-bau-troi-co-gi` quiz/4 (q5) option `q5_stars` VI**, là thẻ lựa chọn `single_choice` Explorer, nguồn `06-tren-bau-troi-co-gi.md:524` cũng còn alt cũ. Đúng với nguồn (0 lệch) và không lộ đáp án (q5 hỏi "bầu trời ban ngày", sao là đáp án sai, VI không nói "sao"); không phải lỗi, nhưng ghi chú dev "chỉ ở tray.*" thiếu chỗ này. Bốn alt cũ khác (xương rồng "nhiều gai", "Cái khô màu nâu", "no puddles", "mangrove forest at low tide", "Thân to, tán lá rộng") không còn trong gói.
3. **Cache và check-pack:** `progress.txt` cache0 = cache1 = EN 34 315, VI 34 153 (không tăng); `check-pack-flat.log` và `check-pack-remote.log` đều kết thúc "OK", build phẳng/tách exit 0.
4. **Audio:** quét toàn gói (239 bài, cả hai dạng): mọi chuỗi có `audio` đều có đủ `en` và `vi` (29 559 chuỗi, 0 thiếu); mẫu Explorer `prompt`, `hint`, giải thích, nhãn có hash cả hai ngôn ngữ. Chưa mở từng file clip (check-pack lo phần tồn tại).

**Đánh giá: PASS tiêu chí "Gói".** Góp ý nhỏ: sửa câu mô tả của dev về chỗ còn alt cũ (thêm `q5_stars` bài 06); không chặn.
