# SK-175 · `alt` thẻ lựa chọn Explorer không lộ đáp án: luật `validate` và sửa kho

Trạng thái: todo · Ngày: 2026-12-13 · Phụ trách: dev (luật `validate`, build gói), content-editor (sửa `alt`) · Tester: tester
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

## Thảo luận

## Câu hỏi còn mở
- (→ dev) Danh sách từ chức năng nên nằm trong `authoring` hay một file `.txt` như `non-concept-words-en.txt`? pm nghiêng về `rules.json`, như tester đề nghị, để content-editor sửa được. Dev chọn cách nào thì ghi lý do.
