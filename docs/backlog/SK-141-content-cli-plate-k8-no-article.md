# SK-141 · Nợ máy đếm SK-128/SK-135: bỏ `plate` khỏi danh sách từ thường, K8 bắt "X are <thuật ngữ>" không mạo từ

Trạng thái: done · Ngày: 2026-12-08 · Phụ trách: dev · Tester: tester
Nguồn: SK-136 Quyết định đã ghi (`plate` không phải từ thường; máy bỏ qua vì `plate` có trong `tools/content-cli/data/common-words-en.txt:610`); SK-134 Thảo luận tester ("Teeth and footprints are clues to how they lived." dạng "X are <từ vựng>", máy K8 không bắt); SK-135 (mã `rubric_key_point_name`, cú pháp miễn `> K8:`); SK-125 mục "Nợ mới" lô 3.

## Mục tiêu
Máy đếm K14 và cảnh báo K8 bắt đúng hai chỗ tester đang phải bắt tay, để các lô sau (từ SK-138, SK-139, SK-140) đo "trước" và "sau" bằng cùng một bản `content-cli` đáng tin hơn.

## Phạm vi
1. **`plate`:** bỏ `plate` khỏi `common-words-en.txt`. Vì `plate` cũng là "cái đĩa" ở bài khác, liệt kê mọi bài mà K14 máy đổi do việc này (cả kho, ba nhóm), mỗi chỗ: bài, nhãn/câu, nghĩa (mảng kiến tạo hay cái đĩa). Chỗ nghĩa "cái đĩa" là nhãn đời thường: đề xuất dòng nhiều từ trong `non-concept-words-en.txt` đúng nhãn đó (ví dụ `dinner plate`), pm nhận trước khi thêm. Kết quả mong đợi: `trai-dat-chuyen-dong/01` K14 máy 3 → 4 (crust, mantle, core, plate, khớp đếm tay SK-136).
2. **K8 không mạo từ:** mở rộng `rubric_key_point_name` (warning, EN) để bắt câu ý chính có dạng chủ ngữ + `is`/`are` + **thuật ngữ của bài** (khối `## Từ vựng` hay từ in đậm, cả số nhiều) **không có mạo từ hay từ hạn định đứng trước**, khi đó thuật ngữ là phần chính của câu. Ca bắt buộc (test đơn vị): bắt "Teeth and footprints are clues to how they lived." khi `clue` là thuật ngữ của bài; vẫn bắt các ca cũ SK-135; **không** bắt "Very old bones and teeth are found in rock. We call them fossils.", "Deep under the ground, hot melted rock waits. We call it magma.", "Air has a part your body needs. We call it oxygen.", và câu mà sau `is/are` là tính từ hay cụm thường không phải thuật ngữ (ví dụ "Rocks are hard or soft."). Miễn bằng `> K8:` như cũ.
3. Đo toàn kho trước → sau cho hai việc: số `rubric_key_point_name` theo chủ đề, số bài đổi K14 theo nhóm; liệt kê chỗ mới ở các chủ đề **đã viết lại** (SK-130–SK-137: Scientist #1, #2, #3; Discoverer #1–#5) để pm quyết (sửa ở lượt soi lại hay miễn).
4. `npm test` content-cli chạy **trọn một lần liền** (nợ từ SK-134); thiếu swap thì chạy theo nhóm, ghi rõ.

## Ngoài phạm vi
- Sửa nội dung bài (`content/`). K8 tiếng Việt (máy vẫn chỉ đọc EN; ghi rõ ở README). `LEARNING_ORDER` vào `syllabus.json`, chuyển `rubric_*` sang error (nợ SK-128 khác, để sau).

## Tiêu chí nghiệm thu
- [x] `common-words-en.txt` không còn dòng `plate`; danh sách mọi bài đổi K14 kèm nghĩa ở Thảo luận; dòng nhiều từ (nếu có) chỉ thêm sau khi pm nhận. ~~`trai-dat-chuyen-dong` bài 01 ra K14 máy 4~~: **đổi theo pm 08/12** (Quyết định đã ghi): máy giữ 3 vì `plate` "đã gặp" ở Scientist #1 bài 01 (nghĩa cái đĩa); tay 4 là chuẩn. Kiểm: `terms` bài 01 ra 3 và `be-mat-trai-dat/05` ra 3 (earthquake, tsunami, plates).
- [x] Test đơn vị mới cho K8 không mạo từ: các ca bắt và không bắt ở Phạm vi 2 đều có, pass.
- [x] `npm test` (content-cli) pass, số test trước → sau; `tsc` sạch.
- [x] `validate` toàn kho 0 lỗi; số `rubric_key_point_name` trước → sau theo chủ đề và danh sách chỗ mới ở chủ đề đã viết lại ở Thảo luận.
- [x] README/ghi chú luật cập nhật (K8 bắt thêm dạng gì, chỉ EN).
- [x] Tester review diff (không làm yếu kiểm cũ), chạy lại `npm test`, commit một lần (không simulator).

## Phụ thuộc
- Chạy trước pha A của SK-138, SK-139, SK-140 (để số "trước" của ba ticket đo bằng bản mới). Không chạy `build`/`tts`.

## Quyết định đã ghi
- (pm 08/12) Gộp hai nợ máy đếm vào một ticket dev (cùng vùng `tools/content-cli`, cùng một lượt test).
- (pm 08/12, sau dev) **`plate` ở `trai-dat-chuyen-dong/01`: chọn (b), nhận K14 máy 3 / tay 4.** Không sửa `he-mat-troi-va-trong-luc/01:115` "flat plate": chủ đề đó đóng sẵn trong bản cài và đã nghiệm thu (SK-133), đổi chữ phải sinh clip và đổi bundle chỉ để máy đếm khớp tay; không đổi `SeenText` (đổi luật đo mọi bài). Tay 4 đã ghi ở dòng tự chấm SK-136. Lý do bỏ `plate` khỏi danh sách từ thường vẫn đúng: ở Discoverer (`be-mat-trai-dat/05`) máy nay đếm đúng 3.
- (pm 08/12) **Không thêm** dòng `flat plate`, `white plate` vào `non-concept-words-en.txt`: hai chỗ chỉ đổi "từ lạ khác", không đổi K14; giữ danh sách gọn.
- (pm 08/12) **Nhận giới hạn K8 với vị ngữ tính từ in đậm** ("Rock is natural."): là cảnh báo cho người soạn xét, sửa chữ hoặc miễn `> K8:` có lý do. Ba chỗ mới ở HEAD: `da-va-dat/01:29`, `14:30` xử trong SK-139/SK-140 (đang viết lại); `discoverer/he-mat-troi/05:28` ("The four nearest the Sun are rocky planets.") xử ở lô Discoverer #7 (SK-125 lô D5).

## Câu hỏi còn mở

## Thảo luận

### dev 08/12
(dev, đo trên bản chép `git archive HEAD` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/head/`, cùng nội dung cho trước và sau; `terms` ba nhóm trước/sau ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/before/` và `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk138-140/after/`.)

**1. `plate`:** đã bỏ dòng `plate` khỏi `tools/content-cli/data/common-words-en.txt`. **Tiêu chí "01 K14 máy 3 → 4" KHÔNG đạt, và không đạt được chỉ bằng máy:** `plates` ở `trai-dat-chuyen-dong/01` chuyển từ "bỏ qua (từ thường)" sang "đã gặp ở bài trước (không tính)", vì máy `SeenText` coi một từ là "đã học" khi nó xuất hiện ở **bất kỳ** chữ EN của bài trước trong nhóm: `he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md:115` (`prompt.en: Earth is shaped like a flat plate.`, nghĩa cái đĩa) nằm ở Scientist #1. Máy vẫn 3, tay SK-136 là 4. Dòng nhiều từ ở `non-concept-words-en.txt` **không** giải được (danh sách đó chỉ lọc ứng viên, không lọc "đã gặp"). Chọn cho pm: (a) content-editor đổi `flat plate` ở dòng đó (ví dụ `flat disc`/`flat pancake`) thì bài 01 lên 4; (b) pm nhận K14 máy 3 và tay 4 (đã ghi ở dòng tự chấm SK-136); (c) dev đổi `SeenText` bỏ qua từ chung (đề xuất không làm, đổi luật đo mọi bài).
**Mọi bài đổi do bỏ `plate` (cả kho, ba nhóm; Explorer 0 bài đổi K14, Discoverer 1, Scientist 0):**
| Bài | Chỗ | Nghĩa | Đổi gì |
| --- | --- | --- | --- |
| `discoverer/be-mat-trai-dat/05-dong-dat-va-song-than.md` | `:28` nhãn ô + từ vựng `plates` | mảng kiến tạo | K14 máy **2 → 3** (earthquake, tsunami, plates; trần 3, không vượt). Kéo theo 1 `rubric_lead_sentence` mới ở `:198` (câu chính ô đầu `explore_plates` có thuật ngữ mới `plates`) |
| `scientist/trai-dat-chuyen-dong/01-cac-lop-cua-trai-dat.md` | `:167` đoạn 5 (in đậm `plates`), nhãn thẻ `:377`, từ vựng | mảng kiến tạo | K14 máy **3 → 3** (xem trên: `plates` thành "đã gặp") |
| `scientist/he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md` | `:115` prompt "flat plate" | cái đĩa | chỉ "từ lạ khác" +1 (`plate`); K14 không đổi; **là nguồn "đã gặp"** ở trên |
| `explorer/bau-troi-ngay-va-dem/04-mat-trang-doi-hinh.md` | `:116` ví dụ "it looks like a white plate" | cái đĩa | chỉ "từ lạ khác" +1 (`plate`); K14 không đổi |
Đề xuất dòng nhiều từ cho nghĩa "cái đĩa", **chưa thêm**, pm nhận trước: `flat plate`, `white plate` (một dòng một cụm; hai chỗ trên chỉ ảnh hưởng "từ lạ khác", không K14). Không cần dòng cho `dinner plate`: không có trong kho.

**2. K8 không mạo từ:** `rubric_key_point_name` (`tools/content-cli/src/validate/rubric.ts`: `bareTermPredicate`, `keyPointNamesOnly(en, terms)`) bắt thêm dạng "X is/are <thuật ngữ>" khi: câu **đầu** của ý; is/are đầu tiên của câu, chủ ngữ không là đại từ (they, it, this, that, these, those, he, she, we, you, there, here; tính cả mệnh đề sau `:`/`;`); thuật ngữ (khối `## Từ vựng` hay in đậm trong bài, không tính nhãn thẻ/ô) mở ngay vị ngữ; thuật ngữ không có `:` hay `,` đi liền. Thu hẹp như vậy vì bản đầu (bất kỳ câu nào, bất kỳ is/are) báo 21 chỗ mới, phần lớn là dạng "tả trước, tên sau" đúng K8 ("Plants … make their own food. They are producers."). Ca bắt: "Teeth and footprints are clues to how they lived." (`clue` là từ vựng hay in đậm). Ca không bắt (test đơn vị): "Very old bones and teeth are found in rock. We call them fossils.", "Deep under the ground, hot melted rock waits. We call it magma.", "Air has a part your body needs. We call it oxygen.", "Rocks are hard or soft.", "Plants make their own food. They are producers.", "Lava is hot rock.", "… no backbone: they are invertebrates.", "Birds are warm-blooded: …". Cú pháp miễn `> K8:` giữ nguyên; chỉ đọc EN (README ghi).
**Giới hạn đã biết:** vị ngữ tính từ cũng là thuật ngữ vẫn bị bắt ("Rock is natural." khi `natural` in đậm) vì máy không phân biệt danh từ và tính từ; coi là cảnh báo để người soạn xét hay miễn.

**3. Đo toàn kho trước → sau (HEAD, `validate --min-app-version 0.4.0`):** 0 lỗi → 0 lỗi; cảnh báo 955 → 959 (+3 K8, +1 lead_sentence do `plates`). `rubric_key_point_name` theo chủ đề: mọi chủ đề 0 → 0 **trừ** `discoverer/da-va-dat` 0 → **2** (`01-lam-quen-voi-da.md:29` ý 2 "Rock is natural. …"; `14-xuong-toi-loi-trai-dat.md:30` ý 2 "At the very centre, the inner core is solid metal."), `discoverer/he-mat-troi` 0 → **1** (`05-cac-hanh-tinh-da.md:28` ý 2 "The four nearest the Sun are rocky planets."). **Chủ đề đã viết lại SK-130–SK-137 (Scientist #1, #2, #3; Discoverer #1–#5): 0 chỗ mới.** Bài đổi K14 theo nhóm: Explorer 0, Discoverer 1, Scientist 0.

**4. Kiểm:** `npm test` (content-cli) chạy **trọn một lần** (swap free 1,4 GB): trước 732 test pass → sau **735 pass, 0 fail** (+3 test `rubric_key_point_name (K8, SK-141)`; `terms.test.ts` vẫn pass sau khi bỏ `plate`). `npx tsc --noEmit` sạch. README mục `rubric_key_point_name` cập nhật. File đổi: `tools/content-cli/data/common-words-en.txt`, `src/validate/rubric.ts`, `test/rubric.test.ts`, `README.md`. Chưa commit (tester review). → pm: chọn (a)/(b) cho `plate` ở bài 01; nhận hay không hai dòng `flat plate`, `white plate`.

### tester 08/12 (nghiệm thu)
Đạt. Review diff 4 file: kiểm K8 cũ (naming/is-a) giữ nguyên, kiểm mới chạy trước và chỉ thêm; miễn `> K8:` còn chạy (có test); Explorer không áp (có test). Ca bắt "Teeth and footprints are clues…" và các ca không bắt của ticket đều có test. Swap free 1,5 GB: `npm test` trọn một lần 735 pass, 0 fail (trước 732); `npx tsc --noEmit` sạch. `validate` bản chép HEAD (`--content-root`): exit 0, 0 lỗi, 959 cảnh báo, `rubric_key_point_name` 3 chỗ (đúng như dev ghi). `terms` bản chép: `be-mat-trai-dat/05` = 3, `trai-dat-chuyen-dong/01` = 3 (đúng quyết định pm). Giới hạn K8 với tính từ in đậm: đã nhận. Commit một lần (không simulator).
