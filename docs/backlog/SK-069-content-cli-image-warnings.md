# SK-069 · Cảnh báo ảnh và ghép ý chính trong `content-cli`, tải bản gốc khi cắt nhỏ

Trạng thái: **review (27/11 lượt 3: PM nghiệm thu mục 1–9 và hai lượt fetch, 14/14 tiêu chí; tester dev lượt 2 0 lỗi chặn; ba góp ý nhỏ giao dev ở mục 10, không chặn; xem "Nghiệm thu PM đợt 2 · lượt 3" cuối ticket; Duy: commit)** · Lịch sử: in_progress (27/11 lượt 2: dev xong mục 9 và cột `line` của TSV, xem "Dev (27/11 lượt 2)"; 27/11: dev xong mục 1–8 trừ hai lượt fetch cần mạng, xem "Dev (27/11)"; 27/11: thêm mục 7, 8; chốt 4 điểm vector ghép ý chính ở Quyết định 5–8; 27/11 lượt 2: PM chốt luật 11 cho Explorer, thêm mục 9 cho dev, xem Quyết định 9–13) · Ngày: 2026-11-25 · Phụ trách: dev; tester viết vector ghép ý chính; ios-dev chạy vector đó bằng Swift · Tester: tester
Nguồn:
- [SK-068](SK-068-discoverer-10-rivers-lakes-water-cycle.md): mục K, tiêu chí dev, Quyết định 21 và 23. Mục K mang từ [SK-067](SK-067-discoverer-9-states-of-water.md) mục K.
- Các mục tester của SK-068: vòng 2 lỗi chặn 5, vòng 2 góp ý 5, vòng 3 nên sửa 2 và 10.
- `content/TEMPLATE.md`, đoạn "Khung ảnh, ghép ý chính, nguồn ảnh", luật 1, 2, 5, 11.
- [SK-056](SK-056-images-fetch-commons-small-thumb.md): `images fetch` tải thumbnail Commons để tránh HTTP 429.
- SK-066 "Dev sửa sau vòng 2": tải bản 960 px cho ảnh rộng 961–1280 px.

## Mục tiêu

Máy bắt sẵn các lỗi ảnh mà ba chủ đề Discoverer #8–#10 phải nhờ tester và designer bắt bằng tay. Mục đích: tester mở ảnh để xem nội dung, không phải để đếm, đo hay so khoá. Ảnh cắt nhỏ cũng không còn tụt dưới ngưỡng chỉ vì pipeline tải bản thu nhỏ.

## Phạm vi

Làm trong `tools/content-cli`. Các cảnh báo đặt ở `images fetch`, ở `check-pack`, hoặc ở cả hai; dev chọn chỗ. Mức là **cảnh báo**, không phải lỗi. Mỗi cảnh báo kèm khoá ảnh và bài.

1. **`image_small`:** ảnh sau xử lý có cạnh dài < 600 px.
   - Tính cả các chỗ trỏ tới ảnh qua `same_as`, kể cả `warmup` mượn của bài khác.
   - Ví dụ cần bắt: `w2` của SK-068 bài 3, cỡ 499×228, mượn từ `be-mat-trai-dat/nui-lua`.
2. **`image_reused`:** một asset (cùng `sha256` hoặc cùng `source_url`) rơi vào một trong ba trường hợp sau:
   - dùng từ 4 chỗ trở lên trong một bài. Đếm mọi chỗ khai báo, **kể cả** hình câu hỏi app ẩn (SK-068 Quyết định 21);
   - vừa là lựa chọn của câu này vừa là thẻ của câu khác;
   - hiện hai lần trong một lượt Khởi động + Quiz. Tính cả hình câu `true_false`. **Không** tính hình câu hỏi app ẩn theo `image-slots.json` `hide_question_image_with_picture_choices`.
3. **`alt_words_en`:** `alt.en` dài quá 10 từ. Từ có gạch nối tính là hai từ, như cách content-editor đếm ở SK-068.
4. **Cảnh báo trộn kiểu hình** (làm thì theo luật này, không bắt buộc làm trong ticket này): không phân loại theo `credit.source`.
   - Ảnh chụp đã ghép hay đã chỉnh (`composed` từ ảnh chụp, ví dụ `tray_bien_ho` của SK-068) vẫn là ảnh chụp.
   - Nếu không phân biệt được "ghép từ ảnh chụp" với "hình vẽ hay mẫu vật cắt rời nền studio" thì không làm cảnh báo này; ghi lý do vào ticket.
5. **Tải bản lớn hơn khi `crop` nhỏ:** khi `crop` làm cạnh dài sau cắt < 1000 px mà ảnh nguồn lớn hơn bản đang tải, thì tải bản lớn hơn (bản gốc, hoặc thumbnail Commons cỡ lớn hơn) rồi mới cắt.
   - Gồm ảnh StockSnap: lấy bản gốc thay cho `img-thumbs/960w`.
   - Giữ cách tránh HTTP 429 của SK-056 và SK-066, ví dụ chỉ tải bản lớn cho các mục cần.
   - Ca cần sửa: Lower Twin (SK-068 bài 4 `explore_recall`, nguồn 5025 px, nay 623×623), `q3_hail` 546×683, `vocab.river_mouth` 614×460 (nguồn chỉ 1280 px, nên không khá hơn được).
6. Unit test cho từng cảnh báo và cho phần tải ảnh; `npm test` xanh.
7. **Cảnh báo ghép ý chính `key_point_picture`** (thêm 27/11, bản rà template T11; mở theo quyết định ở `docs/audit-template-2026-11-27.md` mục 8). Đặt ở `validate`, vì chỉ cần chữ, không cần ảnh.
   - Chép đúng cách tính `KeyPointPictures.match` của app (`apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`, tả ở TEMPLATE "Khung ảnh" luật 4) sang TypeScript. Dev đọc code Swift, không chỉ đọc TEMPLATE. Chỗ nào TEMPLATE và code khác nhau thì theo code và báo PM.
   - Để hai bên chắc chắn ra cùng kết quả, có một file vector chung, ví dụ `packages/content-schema/test-vectors/key-point-pictures.json` (≥ 8 ca, có ca hoà điểm, ca ô nhắc lại đứng đầu). Tester viết vector (vùng của tester), lấy kết quả mong đợi từ code Swift hiện tại. TS chạy vector này. ios-dev thêm một unit test Swift chạy cùng vector; việc này nhỏ, giao cùng lượt SK-076 phần app.
   - Báo cảnh báo `key_point_picture` trong ba trường hợp (sửa 27/11, Quyết định 5 và 8). Mỗi trường hợp có trường `reason` riêng, và mục 8 đếm theo từng `reason`. Hai trường hợp đầu tính trên **ma trận điểm** S, không suy từ kết quả `match`:
     - `no_shared_words`: một ý chính i không có ô nào chung đủ hai từ, tức max_j S[i][j] < 2.
     - `same_best_group`: hai ý chính có cùng "ô tốt nhất". Ô tốt nhất của ý i là ô của cặp (i, j) đứng đầu trong danh sách cặp đã lọc và sắp ở bước 3 của `match`. Ý nào không có cặp thì không xét.
     - `declared_mismatch`: ý chính thứ i ghép vào ô khác với ô mà bài ghi ở dòng `>` "Ghép ý chính". Chỉ xét khi bài có dòng đó.
   - `validate` có thêm cờ `--key-points` để in bảng ghép của mỗi bài (ý chính → ô, số từ chung). Nhờ bảng này, chủ đề cũ không phải viết bù bảng "Ghép ý chính" bằng tay (PM 27/11).
8. **Chạy cả `content/`** sau khi xong mục 1–7: ghi số cảnh báo theo loại, theo chủ đề vào ticket. Danh sách này là đầu vào của [SK-077](SK-077-image-fixes-rules-6-13.md) (ảnh) và của lượt sửa ý chính trong SK-071 bước 2 (Explorer), SK-076 (Discoverer).
9. **Luật 11 theo nhóm tuổi** (thêm 27/11 lượt 2, Quyết định 9–10). Việc nhỏ của dev, làm cùng lượt với SK-076 mục B4.
   - Số lần một ảnh được hiện trong một lượt Khởi động + Quiz: Explorer **2**, Discoverer **1**, Scientist **1**. Để mặc định trong code (bảng theo tuổi, như `TRAY_RULE_BY_AGE`), kèm khoá tuỳ chọn `authoring.image_max_per_run` trong `rules.schema.json`. Không sửa `content/rules.json`.
   - Tách lý do mới **`option_and_card`**: ảnh vừa là lựa chọn của câu này vừa là thẻ (thẻ từ, thẻ xếp thứ tự) của câu khác trong cùng bài (TEMPLATE luật 7). Báo ở **mọi** nhóm tuổi, không phụ thuộc ngưỡng trên. Mỗi ảnh mỗi bài vẫn chỉ một dòng: có cặp lựa chọn–thẻ thì báo `option_and_card`; không có thì báo `twice_in_run` khi số lần hiện vượt ngưỡng của nhóm tuổi.
   - `places_in_lesson` (luật 7, ≤ 3 chỗ một bài) giữ như cũ ở mọi nhóm tuổi.
   - Test: Explorer 2 lần không báo, 3 lần báo `twice_in_run`; Explorer lựa chọn–thẻ 2 lần báo `option_and_card`; Discoverer 2 lần báo như cũ. `npm test` xanh, ghi số.
   - Chạy lại mục 8, sửa bảng kết quả và `SK-069-canh-bao.tsv`, ghi số mới theo `reason`.
10. **Ba sửa nhỏ sau tester dev lượt 2** (thêm 27/11 lượt 3, Quyết định 14; không chặn, ticket vẫn `review`): pointer và `line` của dòng `option_and_card` trỏ vào lựa chọn hay thẻ của cặp bị bắt; tóm tắt `images check` tách ba `reason`; `images check` nhận `--rules` hoặc có test qua rules giả. `npm test` xanh, sinh lại TSV.

## Ngoài phạm vi

- Sửa ảnh trong `content/`: designer làm ở lượt sửa ảnh #10 (`docs/tasks.md` mục 4).
- Nâng cảnh báo thành lỗi chặn build: PM quyết sau khi có số thật.
- Đổi cách app chọn ảnh, cách app ẩn hình câu hỏi.

## Tiêu chí nghiệm thu

- [x] Chạy `images fetch` hoặc `check-pack` trên gói của commit `cceed3a` (trước SK-068) và trên gói hiện tại. Ghi vào ticket số cảnh báo theo từng loại và từng chủ đề. *(dev: số y hệt theo từng chủ đề)*
- [x] `image_small` bắt được `be-mat-trai-dat/nui-lua` `tray_red_soil` (499×228) ở mọi chỗ dùng: chủ đề gốc và bốn chỗ ở *Đá và đất*. *(bắt 5 chỗ ở Đá và đất)*
- [x] `image_reused` bắt được:
  - một ca giả lập "một ảnh ở w3 và q6 cùng bài, cả hai là `true_false`";
  - không báo ca SK-068 bài 4 Lower Twin (ô Học, hình câu q1 bị ẩn, hình câu q6 = 3 chỗ).
- [x] Chạy trên `nuoc-doi-dang` và ghi số thật vào ticket. Kết quả dự kiến: `Iceberg Ocean` của SK-067 nếu đếm cả chủ đề; trong một bài thì 0. *(`places_in_lesson` 0; 4 dòng lượt Quiz, chuyển SK-077)*
- [x] `alt_words_en` báo 0 ở `song-ho-va-vong-tuan-hoan-nuoc`. Ghi số đếm ở các chủ đề khác.
- [x] Sau khi tải lại, `explore_recall` bài 4 của SK-068 có cạnh dài ≥ 1000 px, với `crop` giữ nguyên. *(phiên chính 27/11: `--larger` tải lại 6 ảnh của bài, nhỏ nhất 870×1024, cạnh dài ≥ 1024)*
- [x] Ghi ở ticket các ảnh StockSnap của #6–#9 đã lấy bản gốc. *(thay thế, PM nhận: máy không lấy được bản gốc StockSnap (404/403); 10 mục giữ bản 960, mục nào crop nhỏ thì designer đổi ảnh ở SK-077. Quyết định dev 7)*
- [x] Không có HTTP 429 trong một lượt `images fetch` cả thư mục `content/images/discoverer`. *(phiên chính 27/11: 911 ảnh, 0 lỗi. Lượt `--larger` Lower Twin có gặp 429, tự thử lại, không lỗi)*
- [x] Có unit test cho từng cảnh báo; `npm test` xanh, ghi số test. *(493/493)*
- [x] *(mục 7)* Vector `key-point-pictures` có ít nhất 8 ca, TS qua 100%. *(14 case; Swift chạy cùng vector: `KeyPointPicturesVectorTests` trong LessonPlayer 196 pass trên iPhone 16)* Trên `song-ho-va-vong-tuan-hoan-nuoc` (có bảng ghép viết tay), bảng in bằng `--key-points` có **ô ghép** trùng bảng ở `_topic.md` ở cả 7 bài. Số điểm theo code: tester đã đối chiếu 27/11, 5 ô lệch so với bảng tay; xem Quyết định 8.
- [x] *(mục 7)* Unit test TS chạy hai cảnh báo trên 14 case vector, kết quả mong đợi (PM tính tay từ `derived.key_point_scores`, 27/11):
  - `same_best_group`: chỉ case 010 (ý 1 và ý 2 cùng nhắm ô 3).
  - `no_shared_words`: case 004 (cả 3 ý, vì không có ô), 005 (cả 3 ý), 007 (ý 1), 011 (cả 2 ý), 013 (ý 2).
  - Các case còn lại không có cảnh báo.
- [x] *(mục 7)* Sửa ý chính một bài fixture cho nó không còn chung từ nào với ô của mình thì `validate` báo `key_point_picture`.
- [x] *(mục 8)* Ticket có bảng số cảnh báo `image_small`, `image_reused`, `alt_words_en`, `key_point_picture` theo 20 chủ đề đang chơi được, cộng danh sách chi tiết ở một file kèm theo ticket. *(bảng ở "Dev (27/11)", `SK-069-canh-bao.tsv` 668 dòng, mọi dòng có số dòng)*
- [x] *(mục 9)* Ảnh hiện 2 lần trong một lượt ở bài Explorer không bị báo; 3 lần thì báo `twice_in_run`. Ảnh vừa là lựa chọn vừa là thẻ thì báo `option_and_card` ở cả Explorer và Discoverer. Ở Discoverer, `twice_in_run` cộng `option_and_card` vẫn bằng 115 như lần chạy 27/11. Bảng mục 8 chạy lại có cột `option_and_card`.

## Vector ghép ý chính (tester, 27/11 — đợt 2 của SK-074)

**File:** `packages/content-schema/test-vectors/key-point-pictures.json`, **14 case** (mục 7 đòi ≥ 8), `status: confirmed` cả 14 vì kết quả lấy từ mã đang chạy chứ không từ một quyết định còn treo.

**Hàm:** `key_point_pictures(key_points, groups) -> [group_index | null]`, `platforms: ["app", "tools"]`.
- `key_points` là `lesson.key_points[].en` theo thứ tự; `groups` là ô Học theo thứ tự, mỗi ô `{label, sentence}` = `label.en`, `sentence.en`. Không truyền `rules`.
- Kết quả dài bằng `key_points`: chỉ số ô của từng ý, `null` khi hết ô.
- `derived.key_point_scores` của mỗi case là ma trận điểm bước 2 (hàng = ý chính, cột = ô): đây đúng là các số mà `--key-points` phải in và là cơ sở của cảnh báo "không ô nào chung đủ hai từ". `run-reference.mjs` tính lại ma trận này.

**Expected lấy từ đâu.** Trích nguyên văn `enum KeyPointPictures` (dòng 118–188 của `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`, commit `8363323`) ra một file riêng, biên dịch bằng `swiftc` (Apple Swift 6.1) và chạy cả 14 case: **14/14 khớp** cả mảng kết quả lẫn ma trận điểm. Không sửa mã app. Bản JS trong `test-vectors/tools/reference-engine.mjs` (`keyPointPictures`, `keyPointWords`, `keyPointStem`) là bản chép để tester kiểm; dev viết TypeScript thì đọc Swift, dùng bản JS này để đối chiếu.

**Phủ:** ba bài thật của `song-ho-va-vong-tuan-hoan-nuoc` (case 001 bài 1 — bốn ô, ô nhắc lại đứng đầu; 002 bài 2 — năm ô, có ô "With grown-ups"; 003 bài 4 — ý 1 chung hai từ với ô của chính nó mà vẫn sang ô khác); không có ô nào → toàn `null` (004); ít ô hơn ý → ý cuối `null` (005); hoà điểm, `|i − j|` nhỏ thắng (006); hoà điểm và `|i − j|` bằng nhau → **j lớn thắng** (007); ô cùng thứ tự chỉ mất khi ô khác **hơn** điểm, hoà thì giữ (008) và ca đối chứng hơn một điểm thì đổi ô (009); hai ý tranh cùng một ô (010); dưới ngưỡng hai từ chung thì bước 4 vẫn phát ô cùng thứ tự (005, 011); cắt đuôi `rivers/river`, `flowed/flows/flowing`, `melted/melts` (012); `flies` **không** gộp với `fly` (013); gạch nối tách hai từ và từ dừng bị bỏ (014).

**Cách chạy** (từ `packages/content-schema`):
```sh
node test-vectors/tools/check-vectors.mjs     # 9 bộ, 225 case: OK
node test-vectors/tools/run-reference.mjs     # 225/225 khớp; 14/14 ma trận điểm khớp
```

**Đối chiếu với bảng viết tay ở `song-ho-va-vong-tuan-hoan-nuoc/_topic.md`** (tiêu chí nghiệm thu mục 7). Chạy bản chép JS **và** bản Swift trên cả bảy bài của chủ đề, hai bên ra cùng kết quả:

| Bài | Ghép (code) | Bảng tay | Điểm lệch |
| --- | --- | --- | --- |
| 1 | ý 1 → ô 1, ý 2 → ô 2, ý 3 → ô 3 | như code | — |
| 2 | 1, 2, 3 | như code | ý 1: bảng 4 (waterfall, river, drop, cliff), code **5** — thêm `wher` của "where" |
| 3 | 1, 2, 3 | như code | — |
| 4 | 1, 2, 3 | như code | — |
| 5 | 1, 2, 3 | như code | — |
| 6 | 1, 2, 3 | như code | ý 1: bảng 8, code **7**; ý 3: bảng 11, code **9** |
| 7 | 1, 2, 3 | như code | ý 1: bảng 10, code **9**; ý 3: bảng 8, code **7** |

Kết luận: **ô ghép đúng ở cả 7 bài**, chỉ 5 ô số điểm đếm tay bị lệch 1–2 đơn vị, không ô nào tụt xuống dưới ngưỡng 2 nên không bài nào phải sửa chữ. Đề nghị PM: sau khi có cờ `--key-points` thì in lại bảng và dán đè bảng tay, thay vì sửa từng số.

**Một cảnh báo của mục 7 không bao giờ nổ được.** Mục 7 ghi "báo cảnh báo khi … **hai ý chính ghép cùng một ô**". Bước 3 và bước 4 của `match` đều giữ một tập `used` và chỉ phát mỗi ô cho đúng một ý, nên trạng thái đó không tồn tại; `check-vectors` còn ghim bất biến này cho cả 14 case. **PM chốt lại ý định**, đề xuất của tester: đổi thành "hai ý chính có điểm cao nhất rơi vào cùng một ô" (tính trên ma trận điểm, tức ý bị đẩy sang ô khác như case 010), vì đó mới là dấu hiệu bài viết hai ô quá giống nhau. Tương tự, cảnh báo "không ô nào chung đủ hai từ" phải tính trên **ma trận điểm**, không suy từ kết quả ghép: hàm luôn trả về một ô cho mọi ý khi còn ô (case 005, 011).

**Hai chỗ dev cần biết trước khi viết TypeScript**
1. `which`, `when`, `what`, `why`, `how`, `who` nằm trong `stopWords` nhưng **`where` thì không** (nó thành `wher`). Đó là lý do bài 2 ý 1 lệch. **Cần PM/dev chốt:** giữ nguyên (TypeScript chép y hệt, bảng tay sửa theo) hay thêm `where` vào `stopWords` — cách sau đổi mã app và phải tính lại bảng ghép của mọi bài, nên tester nghiêng về giữ nguyên.
2. Cắt đuôi không gộp `flies` với `fly`: `ies → y` chỉ áp dụng khi cắt xong còn ≥ 3 chữ, nên `flies` rơi xuống nhánh `es` và thành `fli`. Case 013 ghim hành vi này để bản TypeScript không "sửa cho đúng ngữ pháp" rồi lệch app.

## Dev (27/11) · mục 1–8

**Đặt ở đâu** (câu hỏi mở 1): cả hai, một hàm chung như PM nghiêng.
- `image_small`, `image_reused` (cần ảnh): `src/images/usage.ts`, chạy ở `build` (asset mỗi Image), cuối `images fetch`, và lệnh mới **`images check`** (cùng phần cảnh báo của fetch trên ảnh đã có trong cache; không gọi mạng, không ghi gì). Không đặt trong `check-pack.sh`: gói không còn `brief`, `same_as`, khoá hình; `images check` đọc thẳng `content/` và cache nên chạy được cả trên bản chép của commit cũ.
- `alt_words_en`, `key_point_picture` (chỉ cần chữ): `validate` (và `build`, cùng luật), có số dòng markdown.
- Bài lưu kho (SK-062) không đếm, như `image_missing`.

**Quyết định dev**
1. **`image_reused` có hai lý do** (`places_in_lesson`, `twice_in_run`), in ở đầu thông báo. Ca "vừa là lựa chọn câu này vừa là thẻ câu khác" (mục 2 ý 2) gộp vào `twice_in_run`: lựa chọn và thẻ không bao giờ bị ẩn, nên ca đó luôn là "hiện hai lần trong một lượt"; tách riêng thì mỗi ca thành hai dòng trùng nhau.
2. **Cùng ảnh** = cùng `sha256`, hoặc cùng `source_url` (hai crop khác nhau của một ảnh vẫn là một ảnh), nối bắc cầu.
3. **`alt_words_en`, `key_point_picture` bật mặc định**, `rules.json` tắt được (`authoring.alt_max_words_en`, `authoring.key_point_picture: false`; khoá tuỳ chọn mới trong `rules.schema.json`). Lý do: phiên dev không sửa `content/rules.json`; test cũ của SK-026 tắt hai khoá này như các cảnh báo thêm sau (`test/helpers.ts`).
4. **`declared_mismatch`** đọc dòng `>` có "Ghép ý chính" của bài: "ý một|hai|ba… ghép ô <nhãn>", nhận `label.en`, `label.vi` hay khoá ô (dài nhất trước, không phân biệt hoa thường). Không đọc được nhãn thì bỏ qua ý đó, không báo. Đọc đúng cả 7 bài *Sông, hồ*.
5. **Mục 5, ảnh mới:** `images fetch` tự hỏi Commons bản 1920 hoặc 3840 px (cỡ chuẩn, có trong cache Wikimedia), hay bản gốc khi cần hơn 3840 hoặc ảnh gốc nhỏ hơn cỡ chuẩn đủ dùng, khi crop làm cạnh dài dưới 1000 px trên bản đang tải. Thêm đúng một lượt imageinfo qua hàng đợi lịch sự của SK-056/SK-066.
6. **Mục 5, ảnh đã có trong cache: chỉ tải lại khi có cờ `--larger`.** Ngày 27/11 cache có **575** ảnh thuộc diện này (crop, cạnh dài < 1000, lấy từ bản thu nhỏ Commons < 3840 px), ở cả 20 chủ đề. Tải lại một lượt cả thư mục là hơn 1 700 lần gọi mạng và đổi 575 asset: dễ gặp HTTP 429 và đổi ảnh của mọi chủ đề cùng lúc. Không có cờ thì cuối lượt fetch in số ảnh còn tải được bản lớn hơn. Đề xuất: designer chạy `images fetch --larger <thư mục chủ đề>` trong lượt sửa ảnh SK-077 của từng chủ đề, rồi xem lại khung (ảnh mới lớn hơn nên `crop` cũ vẫn đúng chỗ, chỉ nét hơn).
7. **StockSnap: không làm được bằng máy.** `cdn.stocksnap.io/img-thumbs/1280w|1920w|2880w/<id>.jpg` trả 404, `stocksnap.io/download-photo/<id>` trả 403 cho máy (chặn bot; không vượt). CDN chỉ có bản 960 px (đã thử 27/11 trên `I9KYDCMQK0`: 960×639). 10 mục StockSnap ở `content/images` giữ bản 960; mục nào crop nhỏ thì designer đổi ảnh khác (SK-077).
8. **Mục 4 (trộn kiểu hình): không làm**, đúng điều kiện ở mục 4: máy không phân biệt được ảnh ghép từ ảnh chụp với hình vẽ hay mẫu vật cắt nền khi không phân loại theo `credit.source`.
9. **Từ dừng, cắt đuôi:** chép y Swift (Quyết định 6, 7). Test ghim `where` → `wher`, `flies` → `fli`.

**Cờ `validate --key-points`:** in sau báo cáo, mỗi bài: danh sách ô, rồi `ý i → ô j "<nhãn>" · n từ chung (các từ đã cắt đuôi) · điểm theo ô [..]`. Trên *Sông, hồ* (7 bài): ô ghép trùng bảng tay ở cả 7 bài, các số điểm khớp bảng đối chiếu của tester (bài 2 ý 1 = 5, bài 6 ý 1 = 7, ý 3 = 9, bài 7 ý 1 = 9, ý 3 = 7). Content-editor dán bảng in ra đè bảng tay (Quyết định 8).

**Test** (`tools/content-cli`, `npm test`): **485/485** pass, `npm run typecheck` sạch. Mới cho ticket này:
- `test/key-points.test.ts` (17): 14 ca vector `key-point-pictures.json` (kết quả ghép, ma trận điểm, `key_point_warnings` ở ca có ghim), bảng cảnh báo của PM trên 14 ca (`no_shared_words` 004, 005, 007, 011, 013; `same_best_group` chỉ 010), cách tách từ của app.
- `test/usage.test.ts` (6): `image_small`; ca giả lập "w3 và q6 cùng ảnh, cả hai `true_false`" → `twice_in_run`; ca Lower Twin (ô Học, hình câu q1 bị ẩn, hình câu q6) → không báo; 4 chỗ kể cả hình bị ẩn → `places_in_lesson`; cùng `source_url`; lựa chọn của hai câu.
- `test/markdown.test.ts` (6): `no_shared_words` trên bài mẫu; sửa ý chính cho mất từ chung thì báo; `same_best_group`; `declared_mismatch` sai/đúng; `alt_words_en` 11/10 từ có gạch nối; `--key-points`.
- `test/images.test.ts` (1 mới, 1 sửa): crop nhỏ hỏi bản 1920, 3840; luật chọn cỡ (cả bản gốc); ảnh cache cũ không tải lại khi thiếu `--larger`, tải lại khi có, lần sau không gọi mạng. Test cũ "crop áp trên bản thu nhỏ" đổi sang crop vẫn ≥ 1000 px trên bản 1280 (crop nửa ảnh giờ thuộc luật mới).
- `test/build.test.ts`: dòng `image_reused` (cả hai lý do) trong mục Cảnh báo của `build`.

**Kết quả chạy (27/11 lượt 2, sau mục 9; 20 chủ đề đang chơi được; `validate content` + `images check content/images`).** Danh sách chi tiết từng dòng: [`SK-069-canh-bao.tsv`](SK-069-canh-bao.tsv) (668 dòng: mã, lý do, nhóm tuổi, chủ đề, bài, dòng, pointer, thông báo; mọi dòng có số dòng markdown, kể cả dòng ảnh). Lần chạy đầu 27/11 (trước mục 9) có 789 dòng, `twice_in_run` 313; bảng dưới thay bảng đó.

| Chủ đề | image_small | image_reused · places_in_lesson | image_reused · option_and_card | image_reused · twice_in_run | alt_words_en | key_point_picture · no_shared_words | key_point_picture · same_best_group | key_point_picture · declared_mismatch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| discoverer/be-mat-trai-dat | 6 | 10 | 10 | 12 | 0 | 0 | 0 | 0 |
| discoverer/da-va-dat | 13 | 8 | 4 | 5 | 2 | 1 | 3 | 0 |
| discoverer/dai-duong | 3 | 19 | 16 | 12 | 1 | 0 | 0 | 0 |
| discoverer/he-mat-troi | 8 | 26 | 13 | 18 | 0 | 0 | 0 | 0 |
| discoverer/ho-hap | 9 | 1 | 0 | 2 | 5 | 1 | 0 | 0 |
| discoverer/khung-long | 12 | 3 | 0 | 6 | 0 | 1 | 0 | 0 |
| discoverer/nao-bo-va-giac-quan | 6 | 6 | 4 | 7 | 4 | 2 | 0 | 0 |
| discoverer/nuoc-doi-dang | 0 | 0 | 0 | 4 | 5 | 0 | 0 | 0 |
| discoverer/song-ho-va-vong-tuan-hoan-nuoc | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| discoverer/thoi-tiet-va-thien-tai | 0 | 5 | 0 | 2 | 0 | 1 | 0 | 0 |
| explorer/bau-troi-ngay-va-dem | 11 | 14 | 1 | 2 | 0 | 0 | 0 | 0 |
| explorer/cay-quanh-em | 2 | 22 | 5 | 5 | 0 | 6 | 0 | 0 |
| explorer/chuoi-thuc-an | 6 | 12 | 4 | 5 | 0 | 2 | 0 | 0 |
| explorer/co-the-cua-em | 8 | 10 | 0 | 2 | 3 | 6 | 1 | 0 |
| explorer/goi-ten-va-nhom-dong-vat | 10 | 13 | 7 | 4 | 0 | 2 | 2 | 0 |
| explorer/lon-len | 8 | 15 | 6 | 1 | 0 | 2 | 0 | 0 |
| explorer/noi-song-tren-trai-dat | 13 | 31 | 5 | 2 | 0 | 7 | 0 | 0 |
| explorer/nui-song-va-bien | 9 | 20 | 6 | 6 | 0 | 0 | 0 | 0 |
| explorer/sinh-vat-song-o-dau | 8 | 24 | 5 | 1 | 0 | 7 | 2 | 0 |
| explorer/thoi-tiet-va-cac-mua | 13 | 18 | 7 | 3 | 0 | 7 | 1 | 0 |
| **Tổng** | **145** | **257** | **93** | **99** | **20** | **45** | **9** | **0** |

Theo nhóm tuổi: Discoverer `option_and_card` 47 + `twice_in_run` 68 = **115**, bằng `twice_in_run` lần chạy đầu (từng chủ đề cũng bằng). Explorer `option_and_card` 46 + `twice_in_run` 31 = 77 (trước 198): 121 dòng ảnh hiện đúng 2 lần không còn báo; `twice_in_run` 31 cộng 21 dòng `option_and_card` hiện từ 3 lần = 52, đúng số "hiện từ 3 lần" PM đếm ở Quyết định 9; 25 dòng `option_and_card` còn lại hiện đúng 2 lần (báo theo luật 7).

Theo tiêu chí:
- `image_small` bắt `tray_red_soil` 499×228 ở mọi chỗ dùng: `be-mat-trai-dat/04-nui-lua` `tray.tray_red_soil`, và ở *Đá và đất*: bài 09 `w3.w3_red`, `learn.explore.explore_red`, `tray.tray_red_soil`, `reward.red_soil_card`, bài 07 `q2.q2_soil` (5 chỗ; ticket ghi bốn).
- `image_reused`: ca giả lập w3/q6 có test; Lower Twin (SK-068 bài 4) không bị báo (test và chạy thật: *Sông, hồ* 0 dòng).
- `nuoc-doi-dang`: `places_in_lesson` **0** (trong một bài, đúng dự kiến). `twice_in_run` **4**: bài 2 `w2` (true_false) với `q2.q2_blue` (cùng `tray_deep_ocean` mượn từ *Đá và đất*); bài 5 `w2` với `q3.q3_rocks`, `q3.q3_waterhole` với `q6`; bài 6 `w3` với `q3.q3_cloud`. Luật 11 có sau SK-067 nên đây là lỗi thật, chuyển SK-077.
- `alt_words_en` ở `song-ho-va-vong-tuan-hoan-nuoc`: **0**. Các chủ đề khác: bảng trên (tổng 20).
- So với commit `cceed3a` (trước SK-068; chép `content/` của commit đó, `images check` với cache hiện tại): số cảnh báo ảnh **y hệt** theo từng chủ đề, mã và lý do (36 ô khác 0 trùng nhau). Chủ đề #10 thêm sau đó có 0 dòng.
- `explore_recall` bài 4 *Sông, hồ* (Lower Twin, 623×623 từ bản 1280 của ảnh 5025 px): thuộc diện mục 5; **chưa tải lại** (cần mạng và ghi `content/.images`, phiên dev không đụng `content/`). Lệnh: `npm --prefix tools/content-cli run images -- fetch --larger content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc.json`.
- HTTP 429 khi fetch cả `content/images/discoverer`: **chưa chạy** (cùng lý do). Không có `--larger` thì lượt fetch đó không tải lại ảnh cũ nào nên không thêm lượt gọi.

**Việc còn lại (không phải dev):** phiên chính chạy `images fetch --larger` cho bài 4 *Sông, hồ* (tiêu chí Lower Twin) và một lượt `images fetch content/images/discoverer` (tiêu chí 429); content-editor thay bảng tay ở `_topic.md` *Sông, hồ* bằng bảng `--key-points` và thêm câu vào TEMPLATE luật 4 (Quyết định 8); PM quyết có coi `twice_in_run` ở Explorer là lỗi cần sửa (313 dòng, phần lớn ở Explorer) hay nới luật 11 cho Explorer.

**File đã sửa:** `tools/content-cli/src/images/usage.ts` (mới), `src/images/check.ts` (mới), `src/validate/key-points.ts` (mới), `src/images/aspect.ts`, `src/images/aspect-report.ts`, `src/images/fetch.ts`, `src/images/sources.ts`, `src/build/command.ts`, `src/build/rules.ts`, `src/validate/age-rules.ts`, `src/markdown/check.ts`, `src/markdown/command.ts`, `src/cli.ts`, `schema/rules.schema.json`, `README.md`; test: `test/key-points.test.ts`, `test/usage.test.ts` (mới), `test/markdown.test.ts`, `test/images.test.ts`, `test/build.test.ts`, `test/aspect.test.ts`, `test/age-rules.test.ts`, `test/helpers.ts`; `docs/backlog/SK-069-canh-bao.tsv` (mới).

## Tester đợt 2 (27/11) · rà diff dev mục 1–8

Chạy một lần, không simulator. Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-d2/` (`cli-test.log`, `schema-test.log`, `validate-content.log`, `images-check.log`, `keypoints.log`).

**Lỗi chặn:** không có.

**Nên sửa**

1. **Vector `key-point-pictures` chưa chạy bằng Swift** (mục 7 ghi "ios-dev thêm một unit test Swift chạy cùng vector"; luật repo: cùng một vector chạy trên Swift và tools).
   - Tái hiện: `grep -rn "key-point-pictures" apps/ios/Packages/SKKit/Tests` → 0 dòng. `engineSuites` (`apps/ios/Packages/SKKit/Tests/LessonEngineTests/VectorTests.swift:5–15`) có 7 bộ (đã thêm `sort-into-groups`) nhưng **không có `key-point-pictures`**. Suite `KeyPointPicturesTests` (`Tests/LessonPlayerTests/QuizWaveOneTests.swift:575`) vẫn là bảng designer cũ (3 test: `wordsAndStems`, `groupsAreTakenByWordsThenByPlace`, `designerTableOnThePack`).
   - Mong đợi: 14 case của `packages/content-schema/test-vectors/key-point-pictures.json` (`platforms: ["app","tools"]`) chạy được bằng Swift trong lượt test thường.
   - Thực tế: chỉ TypeScript chạy (`test/key-points.test.ts`); phía app mới được đối chiếu một lần bằng `swiftc` thủ công ở đợt 1, không nằm trong test. TS và app có thể lệch mà không ai thấy.
   - Ghi chú cách làm: `KeyPointPictures` nằm ở `LessonPlayer/LessonRecap.swift`, không ở `LessonEngine`, nên không thêm vào `engineSuites` được; cần một suite đọc file vector ở `LessonPlayerTests`.

2. **`SK-069-canh-bao.tsv` để trống cột `line` cho mọi dòng ảnh** (`image_small`, `image_reused`). Dòng chữ (`alt_words_en`, `key_point_picture`) có số dòng. Người sửa ảnh phải tự tìm khoá trong file. Không chặn; đề nghị điền hoặc ghi rõ "ảnh: không có số dòng".

**Ghi chú (đã kiểm, đạt)**

- `npm test` một lần ở cả hai gói: `tools/content-cli` **485/485 pass** (exit 0), `packages/content-schema` **196/196 pass** (exit 0). Test đo giờ "validate cả `content/` dưới 2 giây" **xanh** (đo riêng bằng `time`: 1,8 s).
- `validate content`: **0 lỗi**, 290 cảnh báo = 151 `md_needs_check` + 64 `explorer_play_legacy` + 54 `key_point_picture` + 20 `alt_words_en` + 1 `age_words_en`. Khớp bảng của dev (45 + 9 + 0 = 54 `key_point_picture`).
- `images check content/images`: 140 file chọn ảnh · lệch khung 30 · `image_small` **145** · `image_reused` **570** (= 257 `places_in_lesson` + 313 `twice_in_run`), không có dòng "Chưa kiểm". Khớp bảng.
- **Đối chiếu từng dòng với TSV:** 715 dòng ảnh và 74 dòng chữ chạy lại hôm nay **trùng tuyệt đối** với `docs/backlog/SK-069-canh-bao.tsv` (`diff` rỗng; TSV 789 dòng + tiêu đề).
- `validate --key-points` trên `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc`: **ô ghép trùng bảng tay ở cả 7 bài**; đúng 5 ô lệch điểm mà tester đợt 1 đã ghi (bài 2 ý 1 code 5 / bảng 4; bài 6 ý 1 7/8, ý 3 9/11; bài 7 ý 1 9/10, ý 3 7/8). Các số "own" trong ngoặc của bảng tay cũng khớp cột "điểm theo ô".
- Mã mới kiểm bằng fixture (bản chép `content/` trong scratchpad, không đụng repo):
  - `alt_words_en`: `alt.en` "A friendly yellow dog standing on a sunny front-yard path" → báo **11 từ** (gạch nối tính hai), đúng pointer `/play/items/0/image/alt/en`;
  - `key_point_picture` đủ ba `reason`: `no_shared_words` và `same_best_group` nổ trên nội dung thật (ví dụ `thoi-tiet-va-cac-mua/02`, `/04`), `declared_mismatch` dựng tay bằng một dòng `> Ghép ý chính: ý một ghép ô ...` sai → báo đúng ý, đúng số dòng của dòng `>`, đọc được cả khoá ô (`explore_wild`) lẫn `label.en`.
- Đọc code `src/validate/key-points.ts` đối chiếu từng bước với `enum KeyPointPictures` (`LessonRecap.swift:118–188`): cùng `stopWords`, cùng thứ tự cắt đuôi + `break`, cùng luật sắp cặp (`score` ↓, `|i−j|` ↑, `i` ↑, `j` ↓), cùng bước 4. Không thấy chỗ lệch.
- Phần cần mạng (`images fetch --larger`, lượt fetch cả `content/images/discoverer` để kiểm 429): **chưa kiểm**, như dev ghi.

## ios-dev (27/11) · sửa theo tester đợt 2, mục "Nên sửa" 1

- **Vector `key-point-pictures` chạy bằng Swift:** suite mới `KeyPointPicturesVectorTests` (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/KeyPointPicturesVectorTests.swift`) đọc thẳng `packages/content-schema/test-vectors/key-point-pictures.json` qua `#filePath` (không chép vào apps/ios), một test cho mỗi case (`@Test(arguments:)`), so ba thứ: `expected` với `KeyPointPictures.match`; `derived.key_point_scores` với `KeyPointPictures.scores`; `derived.key_point_warnings` (case nào có) với hai cảnh báo tính từ ma trận điểm và thứ tự bước 3 của chính Swift (`no_shared_words`: hàng có max < 2; `same_best_group`: ô của cặp đứng đầu của mỗi ý, ô có ≥ 2 ý). Thêm `theFileIsForTheApp`: `platforms` có `app`, đủ 14 case, mọi case `confirmed`.
- **Mã app:** tách `match` thành `scores(keyPoints:groups:)` (bước 2) và `rankedPairs(scores:groupCount:)` (bước 3) trong `LessonRecap.swift`; hành vi không đổi (cùng thứ tự sắp, cùng điều kiện). Lý do: để test so được ma trận điểm và "ô tốt nhất" bằng đúng mã app, không viết lại luật trong test. App không hiện cảnh báo nào.
- **Giữ/thay `KeyPointPicturesTests` cũ:** giữ `wordsAndStems` (ghim vài đuôi không có trong vector: `bodies`, `breathes`, `dies`, `sleeping`) và `designerTableOnThePack` (chạy trên mọi bài của gói thật, việc vector không làm). Bỏ `groupsAreTakenByWordsThenByPlace`: ba ca tay của nó đã có trong vector (001–003 ghép theo từ, 005/011 rơi về chỗ, 004 không có ô).
- Kiểm trước khi bàn giao (không simulator): trích `enum KeyPointPictures` sau khi tách hàm, biên dịch cùng một driver bằng `swiftc` trên Mac, chạy 14 case kể cả phần cảnh báo: **14/14**. Bản thật trong `xcodebuild test` chưa chạy (chờ lượt chạy một lần của phiên chính).
- Nếu tester ghim thêm `key_point_warnings` ở 004, 007, 013 (PM đã đồng ý): suite tự đọc, không phải sửa Swift.

## Dev (27/11 lượt 2) · mục 9 và góp ý tester đợt 2

**Đã làm** (`tools/content-cli`, không đụng `content/`):
1. **Ngưỡng luật 11 theo nhóm tuổi:** `IMAGE_MAX_PER_RUN_BY_AGE = { explorer: 2 }`, mặc định 1 (Discoverer, Scientist), hàm `imageMaxPerRun(nhóm, authoring)` trong `src/images/usage.ts`. Khoá tuỳ chọn `authoring.image_max_per_run` (integer ≥ 1) thêm vào `schema/rules.schema.json` và kiểu `Authoring`; có thì ghi đè bảng. `content/rules.json` không sửa. `build` và `images check`/`images fetch` đọc khoá này từ rules (build: `--rules`; images: `content/rules.json`).
2. **Lý do mới `option_and_card`** (TEMPLATE luật 7): trong lượt Khởi động + Quiz, một chỗ là lựa chọn (`/options/`) của câu này và một chỗ là thẻ (`/bank/` thẻ từ, `/items/` thẻ xếp thứ tự) của **câu khác**. Báo ở mọi nhóm tuổi, không theo ngưỡng. Mỗi ảnh mỗi bài một dòng cho lượt: có cặp lựa chọn–thẻ thì `option_and_card`, không thì `twice_in_run` khi số lần hiện > ngưỡng. Hai lựa chọn của hai câu, hay hai thẻ của hai câu, không phải `option_and_card` (theo ngưỡng). `places_in_lesson` giữ nguyên. Thay Quyết định dev 1 (gộp lựa chọn–thẻ vào `twice_in_run`).
3. Thông báo `twice_in_run` ghi ngưỡng: "hiện 3 lần … (tối đa 2)".
4. **Góp ý tester đợt 2 mục 2 (cột `line`):** dòng `image_small`/`image_reused` của `images check` và cuối `images fetch` nay mở đầu bằng `<file .md>:<dòng>` (dòng của mục hình trong markdown, cùng cách `validate` tìm dòng từ pointer). TSV điền cột `line` cho mọi dòng (0 dòng trống). `build` (đầu vào JSON) không có số dòng, giữ như cũ.

**Test** (`npm test` trong `tools/content-cli`): **493/493 pass** (trước 485), `npm run typecheck` sạch. Mới/sửa cho mục 9:
- `test/usage.test.ts` (11, thêm 5): ngưỡng theo tuổi và ghi đè `image_max_per_run`; Explorer 2 lần không báo, 3 lần `twice_in_run` "(tối đa 2)"; lựa chọn–thẻ từ 2 lần → `option_and_card` ở Explorer, Discoverer, Scientist; lựa chọn–thẻ xếp thứ tự hiện 3 lần ở Explorer → chỉ một dòng `option_and_card`; hai thẻ của hai câu → Explorer không báo, Discoverer `twice_in_run`; Discoverer hai lựa chọn 2 lần → `twice_in_run` như cũ.
- `test/aspect.test.ts`: dòng `images check` có `file.md:<dòng>` trỏ đúng mục hình `q1_rice`.
- `test/build.test.ts`: regex dòng `twice_in_run` thêm "(tối đa 1)".
- `test/ui-voice.test.ts` (không thuộc ticket này, đỏ do `content/ui-voice/strings.json` đã thêm 3 khoá SK-071): test nay ghim 4 khoá SK-059 + 3 khoá SK-071 và đếm clip theo số khoá thay cho số 8 cố định.
- Test đo giờ "validate cả `content/` dưới 2 giây": 1,92 s trong lượt chạy đủ (một lượt trước đó 2,06 s khi máy bận; chạy riêng 1,74–1,86 s). Sát trần; nếu còn đỏ chập chờn thì PM cân nhắc nới trần hay đo riêng.

**Chạy lại mục 8** (27/11 lượt 2): `images check content/images`: 140 file chọn ảnh · lệch khung 30 · `image_small` 145 · `image_reused` **449** (= 257 `places_in_lesson` + 93 `option_and_card` + 99 `twice_in_run`), không có dòng "Chưa kiểm". `validate content`: 0 lỗi, 290 cảnh báo (không đổi). Bảng mục 8 ở "Dev (27/11)" đã thay bằng số mới; TSV 668 dòng. Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk069-9/` (`images-check.log`, `validate.log`, `tsv.py` sinh TSV và bảng).

Theo tiêu chí mục 9: Explorer 2 lần không báo, 3 lần báo (test và chạy thật); lựa chọn–thẻ báo `option_and_card` ở cả hai nhóm (Explorer 46, Discoverer 47); Discoverer `twice_in_run` + `option_and_card` = 115 (khớp từng chủ đề); bảng có cột `option_and_card`.

**File đã sửa lượt này:** `tools/content-cli/src/images/usage.ts`, `src/images/aspect-report.ts`, `src/build/command.ts`, `src/build/rules.ts`, `schema/rules.schema.json`, `README.md`; test: `test/usage.test.ts`, `test/aspect.test.ts`, `test/build.test.ts`, `test/ui-voice.test.ts`; `docs/backlog/SK-069-canh-bao.tsv` (sinh lại).

**Việc tester cần kiểm:** rà diff `usage.ts` (luật chọn lý do, regex vai lựa chọn/thẻ); chạy lại `images check content/images` so với TSV; mở vài dòng `option_and_card` Explorer hiện đúng 2 lần (25 dòng) xem có đúng là lựa chọn của câu này và thẻ xếp thứ tự của câu khác.

## Tester dev lượt 2 (27/11) · mục 9

Chạy một lần, không simulator, không sửa mã sản phẩm. Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk069-d3/` (`cli-test.log`, `schema-test.log`, `validate-content.log`, `images-check.log`, `run.tsv`, `tsv.diff`).

**Lỗi chặn:** không có.

**Nên sửa**

1. **Dòng `option_and_card` trỏ vào chỗ không phải lựa chọn cũng không phải thẻ.** `usage.ts:82` lấy `key`/`pointer` của `shown[0]`, tức chỗ đầu tiên trong lượt, có khi là hình câu `true_false`.
   - Ví dụ: `content/explorer/bau-troi-ngay-va-dem/06-tren-bau-troi-co-gi.md`, pointer `/quiz/1/image` (hình câu q2), trong khi cặp vi phạm là `q4.q4_kite` (thẻ) và `q5.q5_kite` (lựa chọn). Cột `line` của TSV theo pointer đó nên cũng trỏ vào q2.
   - Mong đợi: trỏ vào chỗ lựa chọn (hoặc thẻ) của cặp bị bắt, để người sửa mở đúng dòng. Không chặn; `places` trong thông báo vẫn liệt kê đủ.

2. **`images check` tóm tắt cuối chỉ in `image_reused <tổng>`**, không tách ba `reason`; muốn số theo `reason` phải đọc từng dòng hoặc đọc TSV. Dòng chi tiết đã có `reason`, nên chỉ là tiện dụng.

**Chưa kiểm**

- `authoring.image_max_per_run` mới được kiểm bằng unit test gọi thẳng `imageMaxPerRun`. Đường dây thật (`loadRules(DEFAULT_RULES_FILE)` → `authoringOf` → `imageUsageWarnings`) chỉ đọc code: `DEFAULT_RULES_FILE` cố định ở `content/rules.json` (`tools/content-cli/src/paths.ts:18`) nên không thay bằng rules fixture để chạy `images check` được, mà phiên tester không sửa `content/rules.json`. Đề nghị dev thêm một test gọi `selectionShapeWarnings` với rules giả, hoặc cho `images check` nhận `--rules`.
- Phần cần mạng (`images fetch --larger`, lượt fetch cả `content/images/discoverer` để kiểm 429): chưa kiểm, như dev ghi.

**Ghi chú (đã kiểm, đạt)**

- `npm test` một lượt, exit 0: `tools/content-cli` **493/493 pass**, `packages/content-schema` **196/196 pass**. Không có test đỏ chập chờn trong lượt này (test đo giờ `validate content` xanh).
- `validate content`: **0 lỗi**, 290 cảnh báo = 151 `md_needs_check` + 64 `explorer_play_legacy` + 54 `key_point_picture` + 20 `alt_words_en` + 1 `age_words_en`. Khớp bảng dev.
- `images check content/images`: 140 file chọn ảnh · lệch khung 30 · `image_small` **145** · `image_reused` **449** = 257 `places_in_lesson` + **93** `option_and_card` + **99** `twice_in_run`, không có dòng "Chưa kiểm". Khớp bảng dev.
- **Dựng lại TSV từ log hôm nay** (ảnh + chữ, cùng 8 cột) được **668 dòng**; `diff` với `docs/backlog/SK-069-canh-bao.tsv` **rỗng**. Cột `line` **0 dòng trống** → góp ý tester đợt 2 mục 2 đã xong. Soát hai dòng bất kỳ: `line` trỏ đúng dòng `image.brief:` của hình (`be-mat-trai-dat/01` dòng 466 = `q3_pond`, dòng 100 = `w2`).
- **Luật 11 theo tuổi đúng số:** Discoverer `option_and_card` + `twice_in_run` = **115** (bằng `twice_in_run` lần chạy đầu). Explorer: `option_and_card` 46 dòng, trong đó **25 dòng hiện đúng 2 lần** và 21 dòng hiện từ 3 lần; `twice_in_run` 31; 31 + 21 = **52** đúng số "hiện từ 3 lần" của Quyết định 9.
- **Mở 4 bài trong 25 dòng `option_and_card` Explorer hiện đúng 2 lần** — đều đúng luật 7, không phải báo nhầm:
  - `cay-quanh-em/03`: `q1` là `single_choice` (`#### option q1_leaves`), `q4` là thẻ xếp thứ tự (`#### item q4_leaves`);
  - `cay-quanh-em/04`: `q4` thẻ xếp thứ tự `q4_flower` + `q5` lựa chọn `q5_flower`;
  - `thoi-tiet-va-cac-mua/05`: `q4` thẻ `q4_school`, `q4_holiday` + `q5` lựa chọn cùng ảnh;
  - `sinh-vat-song-o-dau/06` và `chuoi-thuc-an/04`: lựa chọn `q1`/`w1` + thẻ xếp thứ tự `q5`.
  - Discoverer cũng đúng: `be-mat-trai-dat/02` `q1` là `fill_blank_bank` (thẻ từ `q1_oceans`) + lựa chọn `q3.q3_pacific`.
- **Rà `usage.ts`**: `IMAGE_MAX_PER_RUN_BY_AGE = { explorer: 2 }`, mặc định 1 (Discoverer, Scientist) đúng Quyết định 9; `RUN_ROLE` nhận đúng ba vai `options` (lựa chọn), `items`/`bank` (thẻ) của `warmup`/`quiz`, và đòi **khác câu** (`card.item !== option.item`); món Chơi `/play/items/` không rơi vào lượt — đúng, vì luật 11 chỉ tính Khởi động + Quiz và luật 7 nói thẻ từ, thẻ xếp thứ tự. Thứ tự ưu tiên `option_and_card` trước `twice_in_run`, mỗi ảnh mỗi bài một dòng cho lượt: đúng mục 9. Hình câu app ẩn chỉ có thể là pointer 3 đoạn (`isHiddenQuestionImage`, `aspect.ts:95–101`), nên bộ lọc `hidden` không bao giờ bỏ sót một lựa chọn hay một thẻ. `places_in_lesson` vẫn là `> 3` chỗ, tính cả hình bị ẩn.
- **Bài lưu kho không đếm:** 12 file `archived: true` (gồm cả `an-uong-lanh-manh/_topic.md`) có **0 dòng** trong TSV, ở cả cảnh báo ảnh lẫn cảnh báo chữ.
- `rules.json` không bị sửa (`git status` sạch ở `content/rules.json`).

## Dev (27/11 lượt 3) · sửa theo "Tester dev lượt 2"

**Đã làm** (`tools/content-cli`, không đụng `content/`):
1. **Nên sửa 1 — dòng `option_and_card` trỏ vào lựa chọn của cặp.** `optionAndCard` (`src/images/usage.ts`) nay trả về chỗ **lựa chọn** của cặp lựa chọn–thẻ đầu tiên theo thứ tự bài (lựa chọn đầu tiên có thẻ của câu khác), thay cho `shown[0]`; `key`, `pointer` và cột `line` theo chỗ đó. `places` trong thông báo không đổi (vẫn đủ mọi chỗ của lượt). Quyết định dev: trỏ vào lựa chọn chứ không vào thẻ, vì luật 7 nói lựa chọn không được là thẻ của câu khác, và mỗi cặp luôn có đúng một lựa chọn để mở; ảnh có hai lựa chọn thì lấy lựa chọn đứng trước trong bài. `places_in_lesson`, `twice_in_run` giữ chỗ đầu tiên như cũ.
   - Ví dụ của tester: `bau-troi-ngay-va-dem/06` nay là `/quiz/4/options/0/image` (`q5.q5_kite`), dòng 484 = `image.brief:` của `q5_kite` (trước: `/quiz/1/image`, hình câu q2).
2. **Nên sửa 2 — tóm tắt cuối `images check` tách `image_reused` theo `reason`:** `images check: … · image_small 145 · image_reused 449 (places_in_lesson 257, option_and_card 93, twice_in_run 99) · …`. Đếm ở `report.usage.byReason` (`src/images/aspect-report.ts`), danh sách lý do lấy từ `USAGE_REASONS` (`usage.ts`), lý do 0 dòng vẫn in số 0.
3. README: thêm câu "pointer của `option_and_card` là lựa chọn của cặp" và dòng tổng mới.

**Test** (`npm test`): `tools/content-cli` **497/497 pass** (trước 493), `npm run typecheck` sạch; `packages/content-schema` **196/196 pass**. Mới/sửa cho ticket này:
- `test/usage.test.ts` (+2 test, 1 test sửa): ca của tester (hình câu q2 đứng đầu, thẻ q4 trước lựa chọn q5) → pointer `/quiz/4/options/1/image` `q5.q5_kite` ở Explorer và Discoverer; hai lựa chọn cùng thẻ → lựa chọn đứng trước; thẻ cùng câu với lựa chọn không tính, trỏ vào lựa chọn của câu khác; ca cũ `w3` + lựa chọn + thẻ nay ghim pointer là lựa chọn `q2.q2_a`.
- `test/aspect.test.ts`: `report.usage.byReason`; gọi thẳng `runImagesCheck` trên fixture, dòng tổng có `image_reused 1 (places_in_lesson 0, option_and_card 0, twice_in_run 1)`.

**Chạy lại mục 8** (27/11 lượt 3): `images check content/images`: 140 file chọn ảnh · lệch khung 30 · `image_small` 145 · `image_reused` 449 (257 + 93 + 99), **không đổi số**. `validate content`: 0 lỗi, 290 cảnh báo (không đổi). `SK-069-canh-bao.tsv` **sinh lại**: vẫn 668 dòng, 0 dòng trống cột `line`; khác bản trước đúng **22 dòng `option_and_card`** (16 Discoverer, 6 Explorer) đổi `line` + `pointer` (trước trỏ vào thẻ `bank` 12, thẻ `items` 4, hình câu khởi động 4, hình câu quiz 2); nay **93/93 dòng `option_and_card` trỏ vào `/options/`**. Bảng số theo chủ đề ở "Dev (27/11)" không đổi. Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk069-l3/` (`cli-test.log`, `schema-test.log`, `typecheck.log`, `validate.log`, `images-check.log`, `tsv.diff`).

**Chưa làm:** mục "Chưa kiểm" của tester (đường dây thật `authoring.image_max_per_run` qua `content/rules.json`, đề nghị cho `images check` nhận `--rules`) không thuộc lượt này; ghi lại để PM quyết có làm không.

**File đã sửa lượt này:** `tools/content-cli/src/images/usage.ts`, `src/images/aspect-report.ts`, `src/images/check.ts`, `README.md`; test: `test/usage.test.ts`, `test/aspect.test.ts`; `docs/backlog/SK-069-canh-bao.tsv` (sinh lại). Cùng lượt có sửa của SK-076 B4 (`src/validate/age-rules.ts`), xem ticket đó.

**Việc tester cần kiểm:** mở vài dòng `option_and_card` trong 22 dòng đổi (vd `be-mat-trai-dat/04` dòng 524, `dai-duong/02` dòng 381) xem đúng mục lựa chọn; dòng tổng `images check` có ba số cộng bằng `image_reused`.

## Dev (27/11, đợt 4 của SK-074) · mục 10: `--rules` cho `images check`

**Đã làm** (`tools/content-cli`, không đụng `content/`):
- `images check` và `images fetch` nhận `--rules <file>` (mặc định `content/rules.json`). `selectionShapeWarnings` (`src/images/aspect-report.ts`) có tham số `rulesFile`, dùng cho cả `checkMarkdown` (đọc bài) lẫn `authoring.image_max_per_run`; trước đây cả hai cố định `DEFAULT_RULES_FILE`. Quyết định dev: thêm cho cả `fetch` vì hai lệnh dùng chung bộ cờ và chung phần kiểm cuối lượt.
- File `--rules` không nạp được (không có, JSON hỏng, sai `rules.schema.json`): in `<file> [pointer] / <lý do>` và exit 1, như đường dẫn thiếu. Trước khi chặn, lần thử đầu cho thấy file rules thiếu làm mọi bài thành "Chưa kiểm" và số về 0 mà vẫn exit 0 (`rulesFileProblems` trong `aspect-report.ts`, gọi ở đầu `runImagesCheck` và `runImagesFetch`).
- Usage của `images` và README (mục "Ảnh nhỏ, ảnh dùng lại") ghi cờ mới.
- Hai sửa còn lại của mục 10 (pointer `option_and_card`, tóm tắt theo `reason`) và TSV đã xong ở "Dev (27/11 lượt 3)". Lượt này không đổi số cảnh báo nên **không sinh lại TSV**.

**Test:** `test/aspect.test.ts` (sửa test có sẵn, không thêm test mới), ca fixture Discoverer (`q1_rice` ở q1 và q5, mặc định `twice_in_run` 1): chép `content/rules.json`, đặt `discoverer.authoring.image_max_per_run = 2`, gọi `runImagesCheck` với `rulesFile` đó → dòng tổng `image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0)`. Đây là đường dây thật rules → `authoringOf` → `imageUsageWarnings` mà tester dev lượt 2 ghi "Chưa kiểm". Cùng test: `rulesFile` trỏ file không có → exit 1, một dòng `no-rules.json / không tìm thấy file`.

**Kết quả:** `tools/content-cli` `npm test` **498/498 pass**, typecheck sạch. `validate content`: 0 lỗi, 290 cảnh báo (lần chạy cuối 289, chênh do content-editor đợt 3 đang sửa `thoi-tiet-va-cac-mua/02`, xem SK-071 dev đợt 4). `images check content/images/explorer/goi-ten-va-nhom-dong-vat` có và không có `--rules content/rules.json`: cùng kết quả (`image_reused` 24 = 13 + 7 + 4).

**Việc tester cần kiểm:** chạy `images check <thư mục> --rules <bản chép rules.json có image_max_per_run khác>` trên một chủ đề thật, số `twice_in_run` đổi theo; `--rules` trỏ file không có hay JSON hỏng thì exit 1, có dòng lý do.

## Tester dev lượt 3 (27/11, đợt 4 của SK-074) · rà mục 10

Chạy một lượt lúc **19:55–19:57 ngày 27/11** từ gốc repo, trên bản làm việc hiện tại (dev đã commit phần
máy ở `624d55f`; `tools/content-cli` không có thay đổi chưa commit trừ `test/rules.test.ts` của SK-071).

**Kết luận: 0 lỗi chặn. Ba việc của mục 10 đều đạt.**

### (b) Pointer `option_and_card` trỏ vào ô lựa chọn — đạt

`node tools/content-cli/src/cli.ts images check content/images` → **93/93 dòng `option_and_card`
có pointer dạng `/…/options/<n>/image`**, không còn dòng nào trỏ vào hình câu, thẻ `bank` hay thẻ `items`
(đếm: `grep option_and_card | grep -c '/options/[0-9]*/image'` = 93, bằng tổng).

Mở ba dòng bằng mắt, dòng markdown rơi đúng vào ô lựa chọn:

| Dòng máy báo | Kiểm |
| --- | --- |
| `explorer/bau-troi-ngay-va-dem/06-tren-bau-troi-co-gi.md:484` `/quiz/4/options/0/image` (ví dụ của dev) | `#### option q5_kite` ở dòng 478, dòng 484 là `image.brief:` của chính ô đó ✔ |
| `discoverer/be-mat-trai-dat/03-ben-trong-trai-dat.md:355` `/quiz/0/options/0/image` | `#### option q1_crust` ở dòng 351, 355 là `image.brief:` ✔ ; `places` liệt kê `q1.q1_crust, q2.q2_crust`, chỗ đầu khớp pointer |
| `discoverer/be-mat-trai-dat/05-dong-dat-va-song-than.md:94` `/warmup/0/options/2/image` | `#### option w1_lava` ở dòng 90, 94 là `image.brief:` ✔ |

### (c) Dòng tóm tắt `images check` tách theo `reason` — đạt

```
images check: 140 file chọn ảnh · lệch khung 30 · image_small 130 · image_reused 449
  (places_in_lesson 257, option_and_card 93, twice_in_run 99) · cache content/.images (không tải, không ghi)
```

Đếm lại từng dòng trong thân log: `places_in_lesson` 257, `option_and_card` 93, `twice_in_run` 99,
cộng đúng **449** = số trong dòng tổng. Dòng theo chủ đề (`Ảnh nhỏ, ảnh dùng lại (SK-069)`) cộng lại cũng
ra 449 và 130. Lý do 0 dòng vẫn in số 0: `images check content/images/discoverer/nuoc-doi-dang` →
`image_reused 4 (places_in_lesson 0, option_and_card 0, twice_in_run 4)` ✔

### `--rules` cho `images check` (phần còn lại của mục 10) — đạt

Chạy trên chủ đề thật `content/images/explorer/goi-ten-va-nhom-dong-vat`:

| Lệnh | Kết quả |
| --- | --- |
| không `--rules` | `image_reused 24 (places_in_lesson 13, option_and_card 7, twice_in_run 4)` |
| `--rules <bản chép rules.json, explorer.authoring.image_max_per_run = 1>` | `image_reused 40 (… twice_in_run **20**)` — đường dây rules → `authoringOf` → `imageUsageWarnings` chạy thật ✔ |
| `--rules <file không có>` | `… / không tìm thấy file`, **exit 1** ✔ |
| `--rules <JSON hỏng>` | `… / JSON không hợp lệ: Unexpected end of JSON input`, **exit 1** ✔ |

### Số của lượt này (lưu ý khác số cũ)

- `validate content`: **0 lỗi · 284 cảnh báo** = 151 `md_needs_check` + 64 `explorer_play_legacy`
  + 48 `key_point_picture` + 20 `alt_words_en` + 1 `age_words_en`. Trước là 290; chênh 6 là
  `key_point_picture` 54 → 48, do content-editor đợt 3 (SK-075) đang sửa `thoi-tiet-va-cac-mua/02`–`05`
  lúc 19:49–19:53. **Không phải lỗi của dev**; PM đếm lại sau khi đợt 3 xong.
- `images check content/images`: `image_small` **130** (trước 145), `image_reused` 449 (không đổi),
  lệch khung 30. Chênh 15 của `image_small` theo chủ đề: `goi-ten-va-nhom-dong-vat` 10 → **2**
  (designer chạy `images fetch --larger` cho #1 theo đợt 4 bước 3), và `co-the-cua-em` 8 → 6,
  `noi-song-tren-trai-dat` 13 → 11, `sinh-vat-song-o-dau` 8 → 6, `chuoi-thuc-an` 6 → 5. Bốn chủ đề sau
  không ai fetch; nhiều ảnh của #1 được dùng lại ở các chủ đề đó nên tải bản lớn một lần là đỡ cả bốn.
  Designer xác nhận lại trong SK-077 phần C; **`SK-069-canh-bao.tsv` giờ lệch 15 dòng `image_small`
  so với thực tế**, nên sinh lại trước khi dùng cho đợt 10.
- `npm test` trong `tools/content-cli`: **498/498 pass, 0 fail** (gồm `usage.test.ts`, `aspect.test.ts`,
  `rules.test.ts` của SK-071). Test "validate cả thư mục content/: chạy hết, dưới 2 giây" chạy mất
  **1,81 s**, vẫn sát trần như PM đã ghi.

### Góp ý (không chặn)

1. Dòng theo chủ đề `Ảnh nhỏ, ảnh dùng lại (SK-069)` vẫn gộp `image_reused` một số, trong khi dòng tổng
   đã tách ba `reason`. Tách luôn cho đồng bộ thì designer đỡ phải mở log chi tiết. (Nhỏ, tuỳ dev.)
2. `SK-069-canh-bao.tsv` không có cột `reason` cho `image_small` (trống) nhưng số `image_small` đã cũ;
   nếu PM dùng TSV làm nguồn cho đợt 10 thì nên sinh lại sau mỗi lượt `fetch --larger`.

## Dev (27/11 lượt 4) · góp ý 1 của "Tester dev lượt 3"

- **Dòng theo chủ đề tách `image_reused` theo lý do**, như dòng tổng, kể cả lý do 0 dòng. Hàm mới `countUsageWarning` trong `src/images/aspect-report.ts` đếm thêm khoá `image_reused.<reason>`; `usageCountsText` in `image_reused N (places_in_lesson a, option_and_card b, twice_in_run c)`. Một hàm chung nên dòng này đổi ở cả `images check`, `images fetch` và cảnh báo của `build` (`src/build/command.ts` dùng cùng hàm). Ví dụ thật: `be-mat-trai-dat image_small 6, image_reused 32 (places_in_lesson 10, option_and_card 10, twice_in_run 12)`.
- **Test đo giờ:** "validate cả `content/` dưới 2 giây" đỏ hai lần trong lượt này (2,38 s trong `npm test`, 2,08 s chạy riêng; lượt thứ ba 1,96 s). Theo dòng "Còn lại" (PM chốt trước) đã nới trần lên **3 s** trong `test/markdown.test.ts`.
- **Không** sinh lại `SK-069-canh-bao.tsv` (phiên chính chưa bảo); góp ý 2 của tester vẫn để đó.

Kết quả chạy (27/11, khoảng 20:00–20:10):
- `npm test` trong `tools/content-cli`: **503/503 pass, 0 fail** (thêm 1 test `usageCountsText` và một assert dòng theo chủ đề của `runImagesCheck` trong `test/aspect.test.ts`; 4 test còn lại là của SK-076 B5).
- `npm run typecheck`: sạch.
- `node tools/content-cli/src/cli.ts images check content/images`: dòng tổng `image_small 128 · image_reused 449 (places_in_lesson 257, option_and_card 93, twice_in_run 99)`. Cộng các dòng theo chủ đề ra đúng 128 / 449 / 257 / 93 / 99. `image_small` 130 → 128 là do designer đang fetch ảnh lớn, không do sửa này.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:**
- Không chặn ai. Lượt sửa ảnh #10 nên chạy sau mục 5, để chọn lại khung Lower Twin trên ảnh lớn.
- Liên quan SK-056: cùng chỗ code tải ảnh; đọc trước khi sửa.

**Quyết định đã ghi** (PM, 25/11, chế độ auto):
1. Mức cảnh báo, không chặn build.
2. Hai cách đếm "chỗ" theo SK-068 Quyết định 21: luật 2 tính cả hình bị ẩn; luật 11 không tính hình bị ẩn.
3. *(27/11)* Thêm mục 7 (ghép ý chính) và mục 8 (chạy cả `content/`), vì bản rà template ngày 27/11 cần máy kiểm T11, T12, T13 trên 131 bài thay cho rà tay. Ticket là đợt 2 của [SK-074](SK-074-update-old-lessons-to-template.md). Đợt này không chặn đợt 1 vì chỉ sửa `tools/`, `packages/`, không đụng `content/`.
4. *(27/11)* Thứ tự việc của dev: làm phần pipeline của SK-076 trước (một hằng số và test), rồi schema và `validate` của SK-071 bước 1 (nằm trên đường găng vì còn chờ Duy thử), rồi ticket này.
5. *(27/11, chốt 4 điểm ở mục "Vector ghép ý chính")* **Đổi định nghĩa cảnh báo "hai ý chính ghép cùng một ô"** thành `same_best_group` (định nghĩa ở Phạm vi mục 7). Lý do: `match` không bao giờ phát một ô cho hai ý, nên cảnh báo cũ không thể nổ. Điều cần bắt là hai ý cùng nhắm một ô, khiến một ý bị đẩy sang ô khác (case 010); đó là dấu hiệu hai ô hoặc hai ý viết quá giống nhau. Chọn "ô tốt nhất theo thứ tự bước 3", thay cho "điểm cao nhất" trơn, để luật hoà điểm khớp với app.
6. **Giữ nguyên `stopWords` của app**: `where` không phải từ dừng (thành `wher`). TypeScript chép y hệt danh sách và cách cắt đuôi của Swift; không sửa mã app.
   - Lý do: thêm `where` chỉ đổi điểm (bài 2 ý 1 của #10, từ 5 về 4) chứ không đổi ô. Nhưng nó đổi mã app và buộc tính lại bảng ghép của mọi bài, trong khi chưa có lỗi ghép nào do `where`.
   - Muốn sửa danh sách từ dừng về sau: làm một ticket riêng, sửa Swift, TS và vector cùng lúc, rồi chạy lại mục 8.
7. **Giữ cách cắt đuôi hiện tại:** `flies` thành `fli`, không gộp với `fly`. Case 013 ghim hành vi này; TS không được "sửa cho đúng ngữ pháp". Không sửa mã app, cùng lý do với quyết định 6.
8. **Cảnh báo "không ô nào chung đủ hai từ" (`no_shared_words`) tính trên ma trận điểm** `derived.key_point_scores`, không tính trên kết quả ghép. Lý do: bước 4 vẫn phát ô cho mọi ý khi còn ô (case 005, 011).
   - Bảng "Ghép ý chính" viết tay ở `_topic.md` của `song-ho-va-vong-tuan-hoan-nuoc` **được thay bằng bảng in từ `validate --key-points`**, không sửa tay từng số. Đây là việc của content-editor (vùng `content/`), làm sau khi dev xong cờ `--key-points`.
   - Cùng lượt đó, content-editor thêm vào `content/TEMPLATE.md` luật 4 ("Khung ảnh") một câu: bảng ghép lấy từ `validate --key-points`, không đếm tay. Lượt này không được trùng lúc với lượt sửa TEMPLATE của SK-071 bước 1 hay SK-075.
   - **Việc của tester:** 14 case vector đã `confirmed`, không phải đổi. Đề xuất (không bắt buộc): thêm `derived.key_point_warnings` (`no_shared_words`, `same_best_group`) vào các case 005, 010, 011, để TS và Swift dùng chung một kết quả mong đợi cho cảnh báo.
   - *(tester, 27/11 — đã làm)* `derived.key_point_warnings` có ở case 005, 010, 011 của `packages/content-schema/test-vectors/key-point-pictures.json`; `vector.schema.json` thêm định nghĩa trường (chỉ số ý chính và chỉ số ô tính **từ 0**), `check-vectors.mjs` tính lại từ ma trận điểm, `run-reference.mjs` tính lại từ chữ EN (`keyPointWarnings` trong `reference-engine.mjs`) và in cảnh báo của cả 14 case. Hai đường tính độc lập cho cùng kết quả, và kết quả **khớp bảng PM tính tay** ở tiêu chí nghiệm thu mục 7 (ghi theo chỉ số từ 0): `no_shared_words` ở 004 (ý 0,1,2) · 005 (ý 0,1,2) · 007 (ý 0) · 011 (ý 0,1) · 013 (ý 1); `same_best_group` chỉ ở 010 (ô 2 ← ý 0,1). Hai lệnh `check-vectors` và `run-reference` đều exit 0 (225/225 case).
   - *(tester đề xuất)* Nếu dev muốn oracle đầy đủ cho unit test TS thì ghim thêm `derived.key_point_warnings` ở case 004, 007, 013 (ba case còn lại có cảnh báo nổ); hiện ba case đó chỉ được in ra, không ghim trong file. Tester làm khi PM đồng ý.

### Nghiệm thu PM đợt 2 (27/11 lượt 2, chế độ auto)

PM đọc mục "Dev (27/11)" và `SK-069-canh-bao.tsv`. Mục 1–8 đạt phần dev; còn hai lượt fetch cần mạng (phiên chính) và mục 9 mới.

9. **Luật 11 áp cho Explorer, nhưng nới ngưỡng: một ảnh hiện tối đa hai lần trong một lượt Khởi động + Quiz.** Discoverer, Scientist giữ một lần.
   - Số liệu: 198/313 dòng `twice_in_run` ở Explorer, rơi vào **cả 64/64 bài**, khoảng 3 dòng mỗi bài; 146 dòng hiện đúng 2 lần, 52 dòng hiện từ 3 lần. Đây là cách soạn có chủ ý của Explorer (bộ hình nhỏ, hỏi lại cùng vật bằng câu khác), không phải lỗi rải rác như ở Discoverer #9.
   - Lý do giữ ngưỡng 2: bé 5–7 chưa đọc, chỉ dựa vào hình; gặp lại cùng một vật ở câu khác là ôn lại, không làm hỏng câu hỏi. Sửa trọn 198 dòng cần khoảng 200 ảnh thật mới có giấy phép, dồn vào đợt 10 vốn đã có 56 bài đổi giỏ, trong khi chưa có lỗi nào bé gặp do việc này.
   - Lý do không bỏ hẳn: ảnh hiện từ 3 lần trong sáu câu thì lượt Quiz lặp và bé dễ trả lời bằng trí nhớ. Ảnh vừa là lựa chọn vừa là thẻ thì trái luật 7, áp cho mọi tuổi.
   - Kiểm bằng mắt (content-editor, đợt 4 và đợt 10, không phải máy): hai lần hiện của một ảnh ở Explorer phải ở hai câu hỏi hai điều khác nhau; lần sau không được để bé trả lời bằng cách nhớ đáp án của câu trước.
   - Chữ luật ghi vào `content/TEMPLATE.md` luật 11 ở [SK-075](SK-075-explorer-g1-g5-and-template.md) mục B7 (lượt sửa TEMPLATE của đợt 3).
10. **Máy làm theo luật mới:** mục 9 của Phạm vi (ngưỡng theo tuổi, lý do `option_and_card` tách riêng). Dev làm ngay, cùng lượt SK-076 mục B4, trước SK-074 đợt 4. Sửa Quyết định dev 1: lựa chọn–thẻ nay là lý do riêng, vì ở Explorer nó phải báo dù chỉ hiện 2 lần.
11. **Lịch sửa** (chi tiết ở [SK-074](SK-074-update-old-lessons-to-template.md) "Phân cảnh báo máy vào đợt"): Explorer #1 ở đợt 4 (SK-071 bước 1), Explorer #2–#10 ở đợt 10 (SK-071 bước 2 + SK-077 phần C); Discoverer pilot theo từng lô `fact` D0–D3 (SK-077 phần A đi trước từng lô); Discoverer #7–#10 ở đợt 11.
12. **Việc còn lại của ticket này:**
    - Phiên chính chạy ngay (không chờ đợt khác, không đụng file bài): `images fetch --larger` cho `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc.json` (tiêu chí Lower Twin), rồi một lượt `images fetch content/images/discoverer` không có `--larger` (tiêu chí 429). Ghi kích thước mới và số lần gọi vào ticket; `build`, `check-pack`. Khung Lower Twin designer xem lại ở SK-077 phần B.
    - `--larger` cho các chủ đề khác: designer chạy theo từng chủ đề, ở đầu lượt SK-077 của chủ đề đó (Quyết định dev 6), rồi `images check` lại trước khi sửa tay.
    - Bảng tay ở `song-ho-va-vong-tuan-hoan-nuoc/_topic.md`: content-editor thay bằng bảng `validate --key-points` ở lô D5 của SK-076 (lúc mở chủ đề đó), in sau khi lô sửa xong. Câu "bảng ghép lấy từ `validate --key-points`" vào TEMPLATE luật 4 ở SK-075 mục B8.
    - Tester: **đồng ý** ghim thêm `derived.key_point_warnings` ở case 004, 007, 013. Không chặn.
    - Sau mục 9 và hai lượt fetch: tester rà diff và chạy lại; PM nghiệm thu, chuyển `review`.
13. **Mức cảnh báo giữ nguyên** (Quyết định 1). Không nâng thành lỗi chặn build trong SK-074; xem lại ở đợt 12 khi số còn lại về gần 0.

### Nghiệm thu PM đợt 2 · lượt 3 (27/11, chế độ auto)

PM đọc "Dev (27/11 lượt 2)", "Tester dev lượt 2" và kết quả của phiên chính (fetch, chạy một lần trên iPhone 16).

**Kết luận: đạt 14/14 tiêu chí, ticket chuyển `review`.** Tester dev lượt 2: 0 lỗi chặn, TSV dựng lại trùng khít 668 dòng, 25 dòng `option_and_card` Explorer hiện 2 lần mở thử đều đúng luật 7. Phần sửa nội dung theo máy báo nằm ở SK-071, SK-076, SK-077 (lịch ở SK-074).

14. **Ba góp ý của tester dev lượt 2 thành mục 10 cho dev** (việc nhỏ, không chặn, làm cùng lượt dev ở đợt 4 của SK-074):
    - dòng `option_and_card` trỏ vào chỗ lựa chọn (hoặc thẻ) của cặp bị bắt, không trỏ `shown[0]`; cột `line` của TSV theo đó;
    - tóm tắt cuối `images check` tách ba `reason`;
    - `images check` nhận `--rules` (hoặc thêm test gọi qua rules giả), để kiểm đường dây `authoring.image_max_per_run` thật.
    Chạy lại TSV sau khi sửa.

| Việc | Bằng chứng |
| --- | --- |
| Mục 9 (luật 11 theo tuổi, `option_and_card`) | `IMAGE_MAX_PER_RUN_BY_AGE` (Explorer 2, còn lại 1), khoá tuỳ chọn `authoring.image_max_per_run`. `content-cli` 493/493. Chạy lại mục 8: `image_reused` 449 = 257 `places_in_lesson` + 93 `option_and_card` + 99 `twice_in_run`. Discoverer `option_and_card` + `twice_in_run` = 115, khớp lần đầu |
| Cột `line` của TSV (tester đợt 2, Nên sửa 2) | Đã sửa: 668 dòng, 0 dòng trống |
| Vector chạy bằng Swift (tester đợt 2, Nên sửa 1) | `KeyPointPicturesVectorTests` 14 case, trong LessonPlayer 196 pass trên iPhone 16 |
| Ghim `key_point_warnings` case 004, 007, 013 | PM đã đồng ý (Quyết định 12). Tester lượt 2 chưa nhắc; làm khi rảnh, không chặn |
| Tester dev lượt 2 | 0 lỗi chặn; `content-cli` 493/493, `content-schema` 196/196; `validate` 290 cảnh báo, `images check` 449, khớp dev; bài lưu kho 0 dòng |
| Lower Twin (mục 5) | `--larger` tải lại 6 ảnh, nhỏ nhất 870×1024; có 429, tự thử lại |
| 429 cả `content/images/discoverer` | 911 ảnh, 0 lỗi |

**Còn lại (không chặn đợt 3, 4):**
- ~~Dev: mục 10 (Quyết định 14), cùng lượt đợt 4; tester chạy lại `images check` sau khi sửa.~~ **xong 27/11: dev ở "Dev (27/11, đợt 4 của SK-074)", tester ở "Tester dev lượt 3" — 3/3 đạt. Còn việc: sinh lại `SK-069-canh-bao.tsv` vì `image_small` đã 128 (trước 145), chờ phiên chính bảo. Góp ý 1 (tách lý do ở dòng theo chủ đề) dev sửa ở "Dev (27/11 lượt 4)".**
- Khung Lower Twin trên ảnh lớn: designer xem ở SK-077 phần B (đợt 11).
- ~~Test đo giờ "validate dưới 2 giây" sát trần (1,92 s). Nếu đỏ chập chờn hai lần, dev nới trần lên 3 s (PM chốt trước, không cần hỏi lại).~~ **Đỏ hai lần ngày 27/11 (2,08 s, 2,38 s); dev đã nới trần lên 3 s.**
- Duy: commit.

**Câu hỏi còn mở:**
1. ~~*(dev)* Đặt cảnh báo ở `images fetch` (lúc designer làm) hay ở `check-pack` (lúc đóng gói). PM nghiêng về cả hai, dùng chung một hàm.~~ Dev trả lời 27/11: cả hai, một hàm chung, cộng lệnh `images check`. PM nhận.
