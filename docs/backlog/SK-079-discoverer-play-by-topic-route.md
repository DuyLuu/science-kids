# SK-079 · Chơi mới cho 78 bài Discoverer theo lộ trình chủ đề

Trạng thái: done (pm 13/12: phần còn lại gộp SK-117 done `944e440`, Chơi mới 97/97, 0 khay; *Sông hồ* bài 7 `table` không làm theo SK-080 đợt 2 lùi) · Ghi cũ: in_progress (*29/11 sáng, PM:* bước A xong; mục B dev, designer, ios-dev xong (bài thật `nao-bo-va-giac-quan/01` chơi tới Thưởng +90 trên iPhone 16); 25/25 bài (a) pilot đã đổi sang giỏ; còn *Sông hồ* (chờ Duy bài 4), bài (b) chờ SK-080, #7–#10 (a), Duy duyệt canvas và máy thật) · Ngày: 2026-11-28 · Phụ trách: content-editor (rà 78 khay, viết Chơi mới), designer (biến thể màn giỏ Discoverer có nhãn chữ), ios-dev (màn giỏ Discoverer), dev (`rules.json`, `validate` luật giỏ Discoverer) · Tester: tester · PM nghiệm thu từng chủ đề
Nguồn: [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 2 (ba nấc theo tuổi), 10 (T07, T07'), 11.3 (lộ trình mẫu *Sông hồ*), 11.4, 12 (quyết định 12); [SK-078](SK-078-remove-build-tray.md); [SK-071](SK-071-explorer-play-sort-into-groups.md) (luật chơi giỏ, vector `sort-into-groups.json`, màn `SortStep`); [SK-080](SK-080-arrange-board-and-thinking-tool.md); [SK-081](SK-081-topic-quiz-route-rules.md); `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md`.

## Mục tiêu

Mỗi bài Discoverer có lại phần Chơi, nhưng là dạng đúng với "hình dạng kiến thức" của bài và nằm trong lộ trình tăng dần của chủ đề (SK-081), thay cho 78 khay đã bỏ ở SK-078 *(rà 28/11 tối: tester đếm bằng máy 78, trước ghi 79)*. Mỗi bài **đổi một lần** sang dạng cuối (quyết định 12a), không đổi tạm sang giỏ rồi đổi lại.

## Hiện trạng (28/11)

- 78 bài Discoverer ở `content/discoverer` đều có `### tray` `build_tray` (67 bài chơi được + 11 bài `archived`: 9 bài trong chủ đề đang chạy và 2 bài *Ăn uống lành mạnh*; *rà 28/11 tối*). Sau SK-078, block này không vào gói; `validate` cảnh báo `play_legacy_tray` ở bài không lưu kho (bài `archived` không báo, SK-078 Quyết định 6).
- Hai loại khay nhìn thấy khi rà *Sông hồ* (7 bài, 7 khay): khay thực chất là **phân nhóm** (bài 2 thác / hẻm núi; bài 4 ba cách hồ hình thành) và khay bị **ép** từ vòng, chuỗi, tầng, thang (bài 6 "ghép một vòng tuần hoàn, mỗi chặng một hình"). Số của 71 khay còn lại chưa đếm *(rà 28/11 tối)*: việc đầu của ticket.
- Engine giỏ `sortIntoGroups`, vector 27 ca, màn `SortStep` đã có cho Explorer (SK-071 bước 1). `rules.json › discoverer.authoring.play_types` sau SK-078 là `[]`.
- Ghi chú trong `_topic.md` và bài còn tả khay (ví dụ `song-ho.../_topic.md` note `all_lakes_dug_by_people`: "kệ Chơi (ba cách hồ hình thành)"; bảng "Sáu ý bắt buộc bài 6" dòng 3: "kệ Chơi").

## Phạm vi

**A. Rà 78 khay (content-editor, bước 1; làm cùng lúc gắn `thinking_tool` ở SK-081, không mở bài)**
- Một bảng ở ticket này: chủ đề · bài · khay hiện tại (một câu) · loại **(a) phân nhóm** → `sort_into_groups` 3 giỏ cùng lúc, hay **(b) vòng / chuỗi / tầng / thang / bảng** → `arrange_board` và layout nào (`cycle`, `axis`, `stack`, `row`, `table`, `tree`) · bậc 1–4 (bảng bậc SK-081) · ghi chú (ý chính hay misconception đang dựa vào khay).
- Bài `archived` (SK-062: 9 bài trong chủ đề đang chạy và 2 bài *Ăn uống lành mạnh*, tổng 11; *rà 28/11 tối*): chỉ ghi loại, không đổi; đổi khi mở lại bài.
- Tổng kết: số bài (a), số bài (b) theo layout; bài nào làm được ngay (a), bài nào chờ SK-080 (b). PM dùng số này để xếp đợt.

**B. Giỏ Discoverer (dev, designer, ios-dev; chỉ việc nhỏ, dùng lại SK-071)**
- Luật chơi **giữ nguyên SK-071**: thẻ sai không vào giỏ, không bỏ ra, không món bẫy, sai hai lần giỏ đúng sáng (`max_tries` discoverer = 2), xong khi hết thẻ, không nút Xong, XP `xp_game_complete`. **Ba giỏ cùng lúc** (không từng giỏ một: mục 10 chấm T07' là "quá dễ" ở Discoverer; chỉ dùng từng giỏ một khi bài có ≥ 4 nhóm, hiện chưa có).
- Luật nội dung (đ, dev chốt khoảng, tester kiểm): 2–3 giỏ, **4–8 thẻ**; giỏ và thẻ có ảnh **và nhãn chữ hiện trên màn** (bé 7–9 đọc được; khác Explorer chỉ hình); mọi thẻ có `feedback` ≤ 10 từ EN không nói đáp án; ảnh giỏ không trùng ảnh thẻ. Dev đưa khoảng số giỏ và thẻ vào `rules.json` (`sort_group_count`, `sort_item_count` theo nhóm, đ) thay vì khoá cứng 2–3 / 4–6 trong `validate`; Explorer giữ 2–3 / 4–6.
- `rules.json › discoverer.authoring.play_types: ["sort_into_groups"]` (dev; SK-080 thêm `arrange_board` sau). `validate` áp luật giỏ Discoverer với mã có sẵn (`sort_feedback_required`, `sort_image_required`, `sort_image_reused`) và mã khoảng số (đ).
- Designer: biến thể màn giỏ cho Discoverer trên canvas (`Discoverer-Play` thay màn khay): bộ A2 Discoverer, nhãn chữ trên giỏ và thẻ, chip XP giữ (Explorer bỏ chip, Discoverer có), 3 giỏ + 8 thẻ vừa iPhone 16 (844) và iPad, trạng thái như SK-071 (bắt đầu, nhấc, kéo, đúng, sai nảy về, giỏ sáng, xong, Reduce Motion). Giữ kệ trung tính và xem to, nút Chọn, kéo của SK-059, SK-073.
- ios-dev: `SortStep` theo `ageGroup` discoverer: nhãn chữ, tự đọc theo luật Discoverer (B4.1: tự đọc câu hỏi khi mở; gợi ý có nút nghe, không tự đọc tên thẻ khi nhấc trừ `voice_mode` yêu cầu), chip XP, bo góc và vùng chạm Discoverer. Engine không đổi. Chạy một lần trên iPhone 16.

**C. Viết Chơi mới theo chủ đề (content-editor; mỗi lượt một chủ đề; designer lấy ảnh giỏ, ảnh nền nếu cần)**
- **Mẫu đầu: *Sông, hồ và vòng tuần hoàn nước*** theo bảng 11.3 của đề xuất (bậc trong ngoặc):
  1. `row` 4 thẻ nguồn → suối → sông → biển, có mũi tên (1)
  2. giỏ 3 giỏ thác / hẻm núi / cả hai (1)
  3. `row` chuỗi nhân quả, mắt giữa trống: nước chảy chậm → ? → châu thổ (2)
  4. giỏ 3 giỏ theo cách hình thành: băng / núi lửa / người đắp (2)
  5. `stack` 4 tầng có nhãn: mặt đất · đất · tầng nước ngầm · đá (3)
  6. `cycle` 4 bước, gắn tên mũi tên: bay hơi, ngưng tụ, mưa, chảy (3)
  7. ráp hình lớn: `table` nơi sống × sinh vật, thẻ từ bài 1–6 (4)
  Bài 2 và 4 làm ngay sau mục B. Bài 5 và 6 khi SK-080 có `stack`, `cycle` (đợt 1 của SK-080; đây cũng là bài mẫu của SK-080). Bài 1, 3 (`row`) cùng đợt 1 của SK-080 (Duy 28/11 tối); bài 7 (`table`) chờ đợt 2. Câu 5 và câu 6 của bảng 11.3 (`axis`, `tree`, `claim_check`) thuộc SK-080 và SK-081, không làm ở đây.
- Các chủ đề còn lại theo bảng rà ở A và lộ trình ở `_topic.md` (SK-081). Thứ tự đề xuất: pilot #1–#6 trước (mốc 16/1/2027), mỗi chủ đề sau khi lô `fact` của nó (SK-076) đóng, không mở bài đang ở lô `fact`; rồi #7–#10.
- Khi đổi một bài: nhóm `required` thành giỏ hoặc ô; bỏ món bẫy và nhóm `limit`, ghi lý do bằng dòng `>`; viết `feedback` từng thẻ; chọn ảnh giỏ (ưu tiên ô Học, luật SK-071 Quyết định 24); sửa `messages.*`; cập nhật bảng "số chỗ dùng mỗi ảnh"; rà dòng `>` và `note` trong `_topic.md` còn tả khay; nếu ý phân biệt của bẫy cũ chưa có câu Quiz nào hỏi thì ghi đề xuất, không tự thêm câu. Khối `### tray` cũ xoá khi block mới đã `validate` 0 lỗi.
- `content/TEMPLATE.md`: mục Chơi Discoverer đổi từ khay sang giỏ và `arrange_board`. *(rà 28/11 tối)* **SK-079 không mở TEMPLATE**: việc này gộp vào lượt TEMPLATE đầu của SK-081 (ngay sau SK-078, để TEMPLATE không tả khay đã bỏ; phiên chính chốt 28/11 tối); thứ tự sửa TEMPLATE là SK-081 → SK-080 → SK-083, không hai ticket cùng lúc. Content-editor của SK-079 chỉ đọc TEMPLATE và ghi đề xuất vào SK-080 nếu thấy thiếu.

**D. Tester**
- Sau B: dựng bản chép một bài *Sông hồ* với 4 giỏ, 9 thẻ, thiếu `feedback`, ảnh giỏ trùng thẻ → `validate` báo đúng mã và dòng.
- Mỗi chủ đề: `validate` 0 lỗi, `play_legacy_tray` của chủ đề = 0, `check-pack` OK, luật R1–R6 (SK-081) không cảnh báo `topic_*` cho dạng đã có; chơi trọn một bài giỏ và một bài `arrange_board` (khi có) trên iPhone 16; rà chữ `feedback` không lộ đáp án; `reuse.py` cho "Dùng lại hình".

## Ngoài phạm vi

- Format `arrange_board`, trường `thinking_tool`, vector, màn ráp (SK-080). Bảng lộ trình và luật `topic_*` (SK-081).
- Chơi Explorer (SK-071 bước 2).
- `claim_check`, câu 6 (Đợt 2 của `docs/quiz-system-proposal.md`).
- Scientist (chưa có bài).
- Sửa ý chính, `fact`, ảnh ngoài phần Chơi (thuộc lô SK-076, SK-077); nếu phải sửa vì khay cũ là chỗ dạy ý đó, ghi đề xuất vào ticket.

## Tiêu chí nghiệm thu

Bước A:
- [x] Bảng rà 78 khay đủ cột, mỗi khay đúng một loại (a) hoặc (b) kèm layout; tổng số theo loại ghi ở đầu bảng. Tester đối chiếu ngẫu nhiên 10 khay. *(PM 29/11: tick sau lượt sửa của content-editor — 12 ô Bậc sửa theo thang PM chốt, `he-mat-troi/08` → (b) `table` bậc 4, `song-ho/05` đủ 2 bẫy; (a) 51 · (b) 27, `row` 9, `table` 2; xem mục "Lượt 2".)* *(29/11, tester: đếm máy 78 dòng, đủ 6 cột, mỗi dòng một loại; (a) 51 · (b) 27 khớp ô Tổng; archived 11 khớp; 78 slug khớp file. 10 khay: 9 đúng, `he-mat-troi/08` ngờ (lý do "thẳng hàng" không thuộc `row`; khay thật 2 nhóm → (a) hoặc `table`); `song-ho/05` cột khay ghi 1 bẫy, file có 2. **Lỗi chặn tick:** cột Bậc không theo đúng quy ước dòng 112 (`row` mắt trống = 3 ở dòng 192, 202, 232 nhưng = 2 ở dòng 304; `stack` = 2 ở dòng 190 nhưng 3 ở 255, 281, 306; `row` = 1 ở dòng 302), làm sinh "R1 gãy" giả ở #3, #5. PM chốt qua đêm thang bậc theo 11.3 (Duy đã duyệt): Discoverer `row` có mũi tên không mắt trống = 1, `row` mắt trống = 2, `stack`/`cycle` có nhãn hay gắn tên = 3, `table`/`tree`/ráp hình lớn = 4; content-editor sửa cột Bậc theo thang này)*

Bước B:
- [x] `rules.json` discoverer `play_types: ["sort_into_groups"]`, có khoảng số giỏ và thẻ; `validate` trên bản chép lỗi (4 giỏ, 9 thẻ, thiếu `feedback`, ảnh giỏ trùng) báo đúng mã và dòng. *(dev 29/11: `authoring.sort_group_count`/`sort_item_count` explorer `[2,3]`/`[4,6]`, discoverer `[2,3]`/`[4,8]`; mã mới `sort_count` (lỗi) trỏ `/play/groups` hay `/play/items`; ba mã `sort_*` áp cả Discoverer; `feedback` Discoverer ≤ 10 từ qua `age_words_en`; nhãn giỏ/thẻ đã bắt buộc ở schema. Schema `SortIntoGroups.items` nâng tối đa 6 → 8 (`block.schema.json`, zod, fixture `sort-nine-cards`); Explorer 7 thẻ qua schema nhưng lỗi `sort_count`. Ca bản chép lỗi có test markdown: 4 giỏ, 9 thẻ là lỗi `schema`, thiếu `feedback` và ảnh trùng đúng mã, đúng dòng. content-schema 188/188, content-cli 520/520. Tester chưa dựng lại bằng tay trên bản chép *Sông hồ*: làm ở lượt tester kế)*
- [ ] Canvas màn giỏ Discoverer có đủ trạng thái, 3 giỏ + 8 thẻ vừa 844 pt; Duy duyệt.
- [x] iPhone 16, một bài giỏ Discoverer: nhãn chữ hiện trên giỏ và thẻ; chạm thẻ sai rồi giỏ sai → nảy về, nghe `feedback` qua nút; sai lần hai → giỏ đúng sáng; xếp hết → câu khen, mũi tên sang Quiz, `xp_game_complete` cộng một lần; thẻ trong giỏ không bỏ ra được. Chip XP hiện. Reduce Motion không nảy. *(ios-dev 29/11: đạt **trên bài thử** `apps/ios/TestContent/discoverer/fixture-discoverer-sort` (3 giỏ × 8 thẻ, chữ của `nao-bo/01`), không phải gói thật: gói hiện tại build trước lô giỏ, chưa bài Discoverer nào có `play`. "Nghe `feedback` qua nút": bài thử không có tiếng, kiểm bằng unit test (không tự đọc) và nhãn nút loa "Listen to the hint"; nghe thật chờ gói. Chạy lại `SK079DiscovererSortUITests` trên một bài thật sau khi build gói; xem "Kết quả ios-dev mục B (29/11)")*
- [ ] VoiceOver: thẻ có action "Xếp vào <giỏ>" cho từng giỏ; nhãn không lộ đáp án (SK-054).
- [ ] iPad: 3 giỏ và 8 thẻ vừa một màn (Duy kiểm máy thật).

Bước C, mẫu *Sông hồ*:
- [ ] Bài 2, 4 dùng giỏ theo bảng 11.3; bài 1, 3, 5, 6 dùng `row`, `stack`, `cycle` khi SK-080 đợt 1 xong; bài 7 khi đợt 2 xong. Mỗi mốc: `validate` 0 lỗi, `play_legacy_tray` chỉ còn ở bài chưa tới lượt, `check-pack` OK.
- [ ] Khi cả 7 bài xong: `validate` cấp chủ đề (SK-081) không có `topic_play_repeat`, `topic_play_variety`, `topic_curve_drop`, `topic_last_not_capstone` cho *Sông hồ*.
- [ ] `_topic.md` *Sông hồ*: không còn chữ "kệ Chơi", "khay" tả bài hiện tại (note `all_lakes_dug_by_people`, bảng sáu ý bài 6).
- [ ] Chơi trọn bài 2 (giỏ) và bài 6 (`cycle`) tới Thưởng trên iPhone 16.
- [ ] Duy xem mẫu *Sông hồ* trước khi làm chủ đề kế.

Mỗi chủ đề còn lại:
- [ ] Như mẫu; ghi vào ticket: số bài giỏ, số bài `arrange_board`, số bài chờ layout.

Toàn ticket:
- [ ] `validate content`: `play_legacy_tray` ở `content/discoverer` = **0** (bài `archived` không báo nhờ `ARCHIVED_SKIPS`, SK-078 Quyết định 6; tiêu chí "= 0 ở chủ đề đã đổi" ở trên cũng chỉ tính bài không lưu kho). Ghi riêng vào ticket số bài `archived` còn block khay trong markdown (11 nếu không bài nào được mở lại). *(rà 28/11 tối; trước ghi "= số bài archived còn khay")*
- [ ] `content/TEMPLATE.md` mục Chơi Discoverer đã đổi (làm ở lượt TEMPLATE của SK-081; SK-079 chỉ kiểm là có, *rà 28/11 tối*).

## Phụ thuộc

- **SK-078** xong trước (gói không còn khay, `play` tuỳ chọn, mã `play_legacy_tray`).
- **SK-081**: bảng lộ trình trong `_topic.md` của chủ đề phải có trước khi viết Chơi của chủ đề đó (bậc và dạng lấy từ bảng). *(rà 28/11 tối)* Bước A rà khay của SK-079 và bảng lộ trình của SK-081 làm **chung một lượt rà** do content-editor, PM chủ trì; SK-081 chốt bảng, SK-079 dùng.
- **SK-080**: bài loại (b) chờ layout: `row`, `cycle`, `axis`, `stack` ở đợt 1; `tree`, `table`, `groups` ở đợt 2.
- **SK-082** *(rà 28/11 tối)*: đầu vào từ SK-082 (bảng rà `docs/audit/quiz-summary.md`) nếu đã có; không chặn.
- SK-076 lô `fact` D0–D5 và SK-077 phần A: không mở bài cùng lúc; mỗi chủ đề làm ở đây **sau** lô `fact` của nó. Đây là lượt mở thứ hai của bài Discoverer, khác câu "mỗi bài Discoverer mở một lần" ở SK-074; PM cập nhật SK-074 khi xếp đợt (xem Câu hỏi còn mở).
- SK-071 bước 2 chạy song song, khác thư mục. *(rà 28/11 tối)* **Thứ tự sửa `SortStep`** (ba ticket cùng đụng): SK-071 bước 2 → SK-084 → SK-079; hai phiên không mở `SortStep` cùng lúc. Thứ tự sửa TEMPLATE: SK-081 → SK-080 → SK-083 (SK-079 không mở TEMPLATE).
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác.

## Quyết định đã ghi

- **Duy 28/11 chiều** (đề xuất mục 12): quyết định 12 (bỏ khay trước, mỗi bài đổi một lần sang dạng cuối; khay thực chất là phân nhóm thì sang giỏ ngay được); quyết định 2 (Discoverer: hệ thống hoá và tìm quy luật, ráp rồi chấm; *chữ đổi 28/11 tối theo Duy chốt ở `learning-philosophy.md` mục 2, trước ghi "tự dựng và gọi tên"*); quyết định 6 (mẫu Discoverer là *Sông hồ*); quyết định 13 (`multi_choice` bài mới thay bằng giỏ 2 ngăn, thuộc SK-080); quyết định 14, 15 (luật R1–R6 và hai mẫu, thuộc SK-081).
- PM 28/11 (chế độ auto):
  1. Discoverer dùng **3 giỏ cùng lúc**, có nhãn chữ; không từng giỏ một (mục 10).
  2. Khoảng số giỏ và thẻ Discoverer 2–3 / 4–8 là (đ), để trong `rules.json`, dev chốt số.
  3. Bài `archived` không đổi trong ticket này.
  4. Thứ tự chủ đề: pilot #1–#6 trước, mỗi chủ đề sau lô `fact` của nó.
- **Duy 28/11 tối: mốc 16/1/2027, giỏ trước.** Trước mốc chỉ đổi các bài loại (a) (khay thực chất là phân nhóm) sang giỏ 3 giỏ, ưu tiên pilot #1–#6; bài loại (b) (vòng, chuỗi, tầng, thang) chờ SK-080 và đổi một lần. SK-080 giữ thứ tự sau `claim_check` (quyết định 3 không đổi). Hệ quả: tới mốc, bài pilot loại (b) có thể chưa có Chơi; chấp nhận. Bước A rà khay phải ra danh sách loại (a) của pilot sớm nhất, vì đó là việc trên đường găng tới 16/1.

- **Duy 29/11 sáng: theo đề xuất PM** ("ok theo đề xuất tiếp tục làm"; `docs/overnight-2026-11-29.md` mục "Chờ Duy", ghi ở `docs/progress-2026-11-29.md`):
  1. *Sông hồ* bài 4 (Chờ Duy 1): giỏ theo **ý chính**, nhóm thứ ba là hồ do **sông** để lại (hồ móng ngựa), không phải "người đắp" của 11.3. Dạng, bậc (2) không đổi; chỉ sửa dòng `>` khối 04 ở lộ trình và Chơi bài 4.
  2. Hình (Chờ Duy 5): màn giỏ Discoverer `Discoverer-Play-Sort.dc.html` duyệt theo đề xuất designer (kệ 3 cột, nhãn giỏ hai thứ tiếng ở "Cả hai", nút gợi ý là nút loa). Duy vẫn xem lại khi mở canvas; tiêu chí canvas tick kèm ghi chú này.
  3. Câu gợi ý bị cắt ở "Cả hai" (Chờ Duy 14): **PM chọn hướng (2)**, hàng lời cao lên khi đang hiện gợi ý, vì không rút chữ bé nghe và giữ VI trên màn. Designer kiểm bố cục ca dài nhất (8 thẻ, iPhone 16 trang 719 pt). Nếu (2) không vừa thì dùng **hướng (3)**: ở "Cả hai" câu gợi ý chỉ in EN, VI vẫn đọc (khớp luật A2 "Cả hai chỉ in tên EN" của thẻ). Không chọn (1) rút câu. Designer ghi spec, ios-dev làm.
  4. Tự đọc khi mở màn giỏ Discoverer (Chờ Duy 15): **theo spec, chỉ `messages.start`**, bỏ `prompt` khỏi lượt tự đọc; `prompt` vẫn in. ios-dev đổi `LessonSpeech.autoplayUtterance` nhánh Discoverer. Content-editor kiểm 25 câu `start` pilot đứng một mình vẫn đủ nghĩa; nếu có lý do khác thì ghi ở đây.
  5. Câu Quiz đề xuất (Chờ Duy 13): thêm câu ở `thoi-tiet-va-thien-tai/01` (ý "thời tiết ở ngoài trời") và tuỳ chọn `nao-bo/01`, theo đúng luật nhóm tuổi; `validate` sau khi thêm.
- **PM 29/11 trưa (nhận spec designer):** hướng (2) không vừa ở 7–8 thẻ (thiếu 53–73 pt), nên dùng **hướng (3) cho mọi số thẻ**: ở "Cả hai" câu gợi ý chỉ in EN, giọng đọc EN rồi VI; hàng lời cố định 112 → 118; `lineLimit` dòng một thứ tiếng 3 → 5 (English/Tiếng Việt cũng đang cắt). Spec ở mục "Câu gợi ý trong hàng lời: đo và spec (designer 29/11)". Lô 2 tester: chấp nhận chia 5/3 trên 2 giỏ (lệch ≤ 2 thẻ); giỏ chỉ 1 thẻ phải sửa.
- **Duy 29/11 sáng: R2 phương án (1)** (SK-081): chấp nhận cảnh báo `topic_play_repeat` ở chủ đề nhiều bài phân nhóm cho mốc 16/1; không chuyển bài (a) sang (b).

## Câu hỏi còn mở

- ~~**(Duy) Mốc 16/1/2027 và Chơi của 37 bài pilot.**~~ **Duy chốt 28/11 tối: (b) giỏ trước** (ghi ở Quyết định đã ghi).
- ~~(Duy) `row` vào SK-080 đợt 1?~~ **Duy chốt 28/11 tối: có.** *Sông hồ* chỉ còn bài 7 (`table`) chờ đợt 2.
- ~~(PM) SK-074 cần thêm một đợt cho ticket này (lượt mở thứ hai của bài Discoverer) sau khi có bảng rà ở bước A; PM sửa SK-074 lúc đó.~~ *PM 29/11: đã thêm vào bảng đợt SK-074 (đợt "SK-079 giỏ pilot trước lô `fact`").*

## Bảng rà 78 khay (bước A, content-editor 28–29/11)

> **Nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, PM chủ trì. Chỉ đọc `content/discoverer/*/` (khối `## Chơi`, `### tray`, ý chính), không sửa file nào. Phân loại theo **hình dạng kiến thức** của bài (ý chính, misconception), không chỉ theo cách nhóm khay; *Sông hồ* theo đúng bảng 11.3 của đề xuất.
> Cách ghi bậc: bậc của **dạng đích**, theo thang PM chốt qua đêm 29/11 (theo 11.3, Duy đã duyệt): giỏ ở đầu chủ đề (bài 1–2) = 1, giỏ ở giữa chủ đề (từ bài 3) = 2; `row` có mũi tên, không mắt trống = 1; `row` có mắt trống = 2; `stack`, `cycle`, `axis` không nhãn, không số = 2; `stack` có nhãn tầng, `cycle` gắn tên mũi tên, `axis` có số đo = 3; `table`, `tree`, ráp hình lớn = 4. Bậc ghi theo bảng mà bài định ráp (cột ghi chú nói rõ có mắt trống, nhãn, số hay không). *(Sửa 29/11 theo tester: bản trước ghi `row` = 2, `row` mắt trống = 3, áp không đều, sinh "R1 gãy" giả ở #3, #5.)* Đường bậc và R2 chốt ở `## Lộ trình` (SK-081); chỗ vướng R1, R2, R4 ghi ở cột ghi chú và bảng theo chủ đề.
> "Đổi thẳng" = nhóm `required` thành giỏ, bỏ nhóm `limit` và món bẫy (mục C). "Chia lại giỏ" = nhóm khay không dạy ý chính hoặc lệch số món, cần nhóm giỏ khác (ghi đề xuất). Số trong ngoặc là số món mỗi nhóm `required` hiện có.

### Tổng

| | Số |
| --- | --- |
| Tổng khay | **78** = 67 bài chơi được + 11 bài `archived` |
| **(a) phân nhóm** → `sort_into_groups` 3 giỏ cùng lúc | **51** (chơi được 41 · archived 10) |
| **(b)** → `arrange_board` | **27** (chơi được 26 · archived 1) |
| (b) theo layout | `row` **9** · `axis` **7** · `stack` **5** · `cycle` **4** · `table` **2** · `tree` **0** *(29/11: `he-mat-troi/08` từ `row` sang `table`)* |
| Bài `archived` | **11**: (a) 10 · (b) 1 (`da-va-dat/04-thang-do-cung-mohs`, `axis`) |
| Làm được ngay sau mục B | **41** bài (a) chơi được |
| Chờ SK-080 đợt 1 | **24**: `row` 9 · `axis` 6 · `stack` 5 · `cycle` 4 |
| Chờ SK-080 đợt 2 | **2**: `table` (*Sông hồ* bài 7, `he-mat-troi/08`) |
| Pilot #1–#6 (37 bài chơi được) | **(a) 25** (đổi thẳng 15 · chia lại giỏ 10) · **(b) 12** (`row` 5 · `axis` 4 · `stack` 3) |

### Danh sách (a) của pilot #1–#6 (việc kế tiếp, đường găng 16/1)

Pilot = 6 chủ đề đầu Discoverer (`syllabus.md` mục 4; SK-074): #1 `be-mat-trai-dat`, #2 `khung-long`, #3 `ho-hap`, #4 `nao-bo-va-giac-quan`, #5 `thoi-tiet-va-thien-tai`, #6 `da-va-dat`. 25 bài; dấu * là bài cần chia lại giỏ.

| Chủ đề | Bài (a) | Giỏ đề xuất |
| --- | --- | --- |
| #1 `be-mat-trai-dat` | `01-dat-va-nuoc-tren-trai-dat` | Biển · Sông và suối · Hồ và ao (1·2·2; thêm một thẻ biển) |
| | `02-cac-chau-luc-va-dai-duong` * | Châu lục · Đại dương · Quốc gia (3·3·2), giữ `continent_is_country` thành giỏ |
| | `04-nui-lua` * | 2 giỏ Do núi lửa (4) · Không do núi lửa (3) |
| #2 `khung-long` | `02-khung-long-la-gi` * | Khủng long khổng lồ · Khủng long nhỏ · Không phải khủng long (2·2·3) |
| | `03-hoa-thach-ke-chuyen-khung-long` * | 2 giỏ Hoá thạch · Không phải hoá thạch (6 + 3, bớt còn 8) |
| | `04-khung-long-an-gi-song-ra-sao` * | 2 giỏ Ăn thực vật · Ăn thịt (7 + 3, bớt còn 8) |
| #3 `ho-hap` | `01-vi-sao-ta-phai-tho` * | 2 giỏ Biết thở · Không biết thở (6 + 3, bớt còn 8) |
| | `04-moi-loai-tho-mot-kieu` | Mang · Da ẩm · Lỗ thở (2·2·2) |
| #4 `nao-bo-va-giac-quan` | `01-nao-dieu-khien-co-the` | Suy nghĩ và ghi nhớ · Cử động · Không cần nghĩ (2·2·2) |
| | `03-giac-quan-gui-tin-ve-nao` | Tai · Mũi · Da (2·2·2) |
| | `04-giac-quan-cua-con-vat` | Ngửi · Nhìn trong tối · Cảm nhận hơi ấm (2·2·2) |
| #5 `thoi-tiet-va-thien-tai` | `01-nang-mua-gio-may` | Nắng · Mưa · Gió (2·2·2) |
| | `02-giong-sam-va-set` | Mây giông · Tia sét · Mưa hoặc mưa đá (2·2·2) |
| | `03-mua-mua-bao` * | 2 giỏ Giúp bão mạnh lên (5) · Làm bão yếu đi (3) |
| | `05-sat-lo-dat-va-lu-quet` * | 2 giỏ Làm đất dễ sạt lở · Giữ đất lại (6 + 3, bớt còn 8) |
| #6 `da-va-dat` | `01-lam-quen-voi-da` * | 2 giỏ Đá tự nhiên · Do người làm (6 + 3, bớt còn 8) |
| | `02-nhin-ky-cac-loai-da` | Hạt lấp lánh · Có lỗ nhỏ · Có từng lớp (2·2·2) |
| | `04-da-sinh-ra-the-nao` | Từ đá nóng chảy · Từ các lớp · Đá biến đổi (2·2·2) |
| | `05-da-nao-tham-nuoc` * | 2 giỏ Thấm nước (6) · Không thấm (3), bớt còn 8 |
| | `06-da-bi-bao-mon-theo-thoi-gian` | Nước · Gió · Cây (2·2·2) |
| | `07-hoa-thach-hinh-thanh-the-nao` | Hoá đá · Dấu in · Trong hổ phách (2·2·2) |
| | `08-dat-gom-nhung-gi` | Mảnh đá · Chất hữu cơ · Nước (2·2·2) |
| | `09-cac-loai-dat-o-viet-nam` | Đất phù sa · Đất đỏ · Đất cát (2·2·2) |
| | `10-the-nao-la-dat-tot` | Con vật đào đất · Rễ cây · Thứ đang mục (2·2·2) |
| | `11-nuoc-tham-qua-dat-nao-nhanh-hon` | Giữ giống nhau · Thứ duy nhất thay đổi · Thứ cần đo (2·2·2) |

> Giỏ 2 ngăn vẫn trong khoảng 2–3 giỏ của mục B. Ở 10 bài *, nhóm `limit` cũ thường chính là ý chính hay misconception (ví dụ bão yếu đi khi vào đất liền, rễ cây giữ đất), nên được giữ lại thành giỏ, không bỏ. Đây là đề xuất; biên tập chốt khi mở bài ở bước C.
> Pilot loại (b) chưa có Chơi tới mốc 16/1 (Duy đã chấp nhận): `be-mat-trai-dat/03` `stack`, `/05` `row`; `khung-long/01` `axis`, `/05` `row`; `ho-hap/02` `row`, `/03` `axis`; `nao-bo-va-giac-quan/02` `row`; `thoi-tiet-va-thien-tai/04` `row`; `da-va-dat/03` `axis`, `/12` `stack`, `/13` `axis`, `/14` `stack`.

### Theo chủ đề (bài chơi được)

| Chủ đề | Bài | (a) | (b) | Vướng luật SK-081 nếu giữ dạng ở bảng này |
| --- | --- | --- | --- | --- |
| #1 `be-mat-trai-dat` | 5 | 3 | 2: `stack`, `row` | Bậc 1·1·2·2·2. R2 cặp 01–02; R4 bài cuối chưa ráp hình lớn |
| #2 `khung-long` | 5 | 3 | 2: `axis`, `row` | Bậc 2·1·2·2·2. R1 gãy 01 → 02 (bài 1 `axis` bậc 2, bài 2 giỏ đầu chủ đề bậc 1); R2 cặp 02–03, 03–04; R4 |
| #3 `ho-hap` | 4 | 2 | 2: `row`, `axis` | Bậc 1·1·2·2. R1 không gãy *(29/11: trước ghi gãy 03 → 04, giả)*; R4 |
| #4 `nao-bo-va-giac-quan` | 4 | 3 | 1: `row` | Bậc 1·1·2·2. R2 cặp 03–04; chỉ 2 dạng (`topic_play_variety`); R4 |
| #5 `thoi-tiet-va-thien-tai` | 5 | 4 | 1: `row` | Bậc 1·1·2·2·2. R2 cặp 01–02, 02–03; chỉ 2 dạng; R1 không gãy *(29/11: trước ghi gãy 04 → 05, giả)*; R4 |
| #6 `da-va-dat` | 14 | 10 | 4: `axis` 2, `stack` 2 | Bậc 1·1·2·2·…·2·3·3·4. R2 cặp 01–02 và bảy cặp liền nhau từ 04 tới 11; bài 13 bậc 3 cần số đo, không có số thì bậc 2 và R1 gãy 12 → 13 |
| #7 `he-mat-troi` | 8 | 4 | 4: `cycle` 2, `axis`, `table` | Bậc 2·1·2·3·2·2·2·4. R1 gãy 01 → 02 (bài 1 `cycle` bậc 2), 04 → 05; R2 cặp 02–03 *(29/11: bài 6 `axis` không số về bậc 2 nên hết gãy 06 → 07; bài 8 sang `table` nên R4 đạt)* |
| #8 `dai-duong` | 8 | 4 | 4: `row` 2, `stack`, `cycle` | Bậc 1·1·2·2·3·3·2·2. R2 cặp 03–04; R1 gãy 06 → 07; R4 |
| #9 `nuoc-doi-dang` | 7 | 6 | 1: `axis` | Bậc 1·1·2·3·2·2·2. R2 cặp 01–02, 02–03, 05–06, 06–07; chỉ 2 dạng; R1 gãy 04 → 05; R4 |
| #10 `song-ho-va-vong-tuan-hoan-nuoc` | 7 | 2 | 5: `row` 2, `stack`, `cycle`, `table` | không (bảng 11.3) |
| **Cộng** | **67** | **41** | **26** | R2: 20 cặp bài (a) liền nhau; 3 chủ đề chỉ 2 dạng Chơi; R1 gãy thật 5 chỗ (#2 01 → 02, #7 01 → 02 và 04 → 05, #8 06 → 07, #9 04 → 05) |

> Hệ quả cho SK-081 (đề xuất, không tự chốt): phân loại theo hình dạng kiến thức cho ra nhiều bài phân nhóm liền nhau, nhất là `da-va-dat`. R2 tính dạng = `type` + `layout`, nên câu 5 đa dạng không gỡ được `topic_play_repeat`. PM chọn: (1) chấp nhận cảnh báo R2 ở các chủ đề này; (2) chuyển vài bài lưỡng lự dưới đây sang (b) (ví dụ `da-va-dat/06` `row`, `/08` `stack`; `nuoc-doi-dang/03` `cycle`); hay (3) cho giỏ 2 ngăn và giỏ 3 ngăn tính là hai dạng. Bài cuối các chủ đề #1–#9 chưa ráp hình lớn: mỗi dòng có gợi ý, SK-081 chốt.

### Bảng chi tiết

**#1 `be-mat-trai-dat`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #1 | `01-dat-va-nuoc-tren-trai-dat` | Chọn ba nơi có nước (biển · sông suối · hồ ao); bẫy hòn đảo và nơi là đất. | (a) | 1 | Ý chính một (mặt đất có đất và nước). Đổi thẳng, nhóm Biển chỉ một món. Bẫy đảo ("có nước bao quanh nhưng là đất") mất khi bỏ `limit`; nếu chưa câu Quiz nào hỏi thì ghi đề xuất. |
| #1 | `02-cac-chau-luc-va-dai-duong` | Chọn châu Á, một châu lục khác, một đại dương; bẫy cờ Việt Nam, Nhật Bản. | (a) | 1 | `continent_is_country` đang ở bẫy cờ. Nhóm khay (1·2·3) chia được nhưng mất ý sai: đề xuất giỏ Châu lục · Đại dương · Quốc gia. |
| #1 | `03-ben-trong-trai-dat` | Ghép phần quả trứng, quả bơ vào ba lớp vỏ · manti · nhân; bẫy "biển đá nóng chảy". | (b) `stack` | 2 | Ba lớp từ ngoài vào tâm (đề xuất mục 5 lấy bài này làm ví dụ layer); **không nhãn tầng** (bé xếp ba thẻ hình lớp ngoài → tâm; tên vỏ · manti · nhân hỏi ở Quiz), nên bậc 2 (`stack` có nhãn là bậc 3, để dành `da-va-dat/12`). Bẫy `inside_is_lava` mất (Discoverer không có thẻ nhiễu): cần câu Quiz giữ ý này. (lưỡng lự: khay chia 3 giỏ Vỏ · Manti · Nhân được, 2·2·2; chọn `stack` vì là tầng) |
| #1 | `04-nui-lua` | Chọn ba dấu vết núi lửa đã tắt (đá dung nham · đất đỏ · miệng núi lửa); bẫy vỏ ốc, cây dừa, thuyền. | (a) | 2 | Nhóm `required` lệch 2·1·1, không chia 3 giỏ đều được. Đề xuất 2 giỏ Do núi lửa · Không do núi lửa: giữ câu hỏi "thứ này do đâu mà có" và bước sửa thứ hai của `volcanoes_far_away`. |
| #1 | `05-dong-dat-va-song-than` | Chọn ba bước mảng trượt · rung lắc · sóng thần; bẫy sóng do gió, mưa to. | (b) `row` | 2 | Ba ý chính là một chuỗi nhân quả; mắt giữa trống. Bẫy `tsunami_from_wind` mất. Bài cuối: R4 cần bậc 4 (ví dụ câu 5 ráp chuỗi dài hơn, thẻ bài 3–5). |

**#2 `khung-long`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #2 | `01-trai-dat-rat-lau-ve-truoc` | Dựng cảnh thời khủng long (cây · khủng long · con vật nhỏ thời đó); bẫy voi ma mút, con trâu, bạn nhỏ thả diều. | (b) `axis` | 2 | Dòng thời gian có mốc: thời khủng long → voi ma mút → con người (đề xuất mục 5: timeline). `people_with_dinosaurs` sửa bằng vị trí trên trục. Bài 1 thành bậc 2. (lưỡng lự: 2 giỏ Thời khủng long · Muộn hơn nhiều làm ngay được, bậc 1) |
| #2 | `02-khung-long-la-gi` | Chọn khủng long khổng lồ · nhỏ · có sừng hoặc giáp; bẫy thằn lằn bay, bò sát biển, voi ma mút. | (a) | 1 | Ý chính một (nhiều loại) và ba (`big_old_animal_is_dinosaur`, đang ở bẫy). Đề xuất giỏ Khổng lồ · Nhỏ · Không phải khủng long (2·2·3); nhóm sừng hoặc giáp bỏ. Giỏ đầu chủ đề = 1, nên R1 gãy 01 → 02 (bài 1 `axis` bậc 2). |
| #2 | `03-hoa-thach-ke-chuyen-khung-long` | Tìm xương hoặc răng · dấu chân · trứng hoá thạch; bẫy xương gà, dấu chân chó, khủng long đồ chơi. | (a) | 2 | Nhóm 2·2·2 đổi thẳng được, nhưng `fossil_is_old_bone` nằm ở bẫy. Đề xuất 2 giỏ Hoá thạch · Không phải hoá thạch. R2 liền bài 02. |
| #2 | `04-khung-long-an-gi-song-ra-sao` | Gom manh mối khủng long ăn thực vật (răng · thức ăn · tự vệ); bẫy răng bạo chúa, cá, thằn lằn nhỏ. | (a) | 2 | Hình dạng là so sánh ăn thực vật / ăn thịt (`all_dinosaurs_ate_meat`). Đề xuất 2 giỏ Ăn thực vật · Ăn thịt. R2 liền bài 03. |
| #2 | `05-vi-sao-khung-long-bien-mat` | Chọn điều xảy ra tiếp cho bầu trời · cây cối · khủng long; bẫy trời nắng, cây xanh, nhiều thức ăn. | (b) `row` | 2 | Chuỗi nhân quả ba ý chính (đề xuất mục 5): đá đâm → bụi che nắng → cây chết → khủng long hết thức ăn; mắt giữa trống. R4: cần bậc 4 (ví dụ `axis` dòng thời gian lớn, thẻ bài 1–5). |

**#3 `ho-hap`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #3 | `01-vi-sao-ta-phai-tho` | Chọn ba con vật biết thở (trên cạn · dưới nước · biết bay); bẫy cánh diều, bóng bay, cá đồ chơi. | (a) | 1 | Nhóm theo chỗ sống không dạy ý chính hai (người và con vật đều thở, cả cá). Đề xuất 2 giỏ Biết thở · Không biết thở. |
| #3 | `02-duong-di-cua-khong-khi` | Dựng đường không khí: lối vào · khí quản · phổi; bẫy thực quản, dạ dày, tim, xương sườn. | (b) `row` | 1 | Ba ý chính là ba bước một chiều (đề xuất mục 5 ví dụ sequence); có mũi tên, không mắt trống. Bẫy `air_goes_to_belly` mất: cần câu Quiz giữ. |
| #3 | `03-tho-khi-chay-nhay` | Chọn ba trò làm thở nhanh (nhảy · đá · chạy); bẫy trò ngồi yên. | (b) `axis` | 2 | Ý chính là mức vận động quyết định nhịp thở: trục ngồi yên → đi bộ → chạy, thở chậm → nhanh; không số đo. Nhóm khay (nhảy, đá, chạy) không mang ý. (lưỡng lự: 2 giỏ Thở nhanh · Thở chậm làm ngay được, bậc 1) |
| #3 | `04-giu-phoi-khoe` | archived | (a) | – | |
| #3 | `04-moi-loai-tho-mot-kieu` | Chọn con thở bằng mang · da ẩm · lỗ thở; bẫy cá voi, rùa biển (chỉ thở bằng phổi). | (a) | 2 | Đổi thẳng (2·2·2). Không thêm giỏ Phổi vì ếch thở cả phổi lẫn da (ý chính hai), một thẻ thuộc hai giỏ. Bài cuối: R4. (lưỡng lự: `table` con vật × cách thở đánh dấu được ếch hai ô, đúng hình hơn, chờ đợt 2) |

**#4 `nao-bo-va-giac-quan`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #4 | `01-nao-dieu-khien-co-the` | Chọn việc não làm: suy nghĩ · cử động · tự làm không cần nghĩ; bẫy kim đồng hồ, quạt, mưa. | (a) | 1 | Đổi thẳng (2·2·2). Giỏ "Không cần nghĩ" giữ `brain_stops_when_resting`. |
| #4 | `02-day-than-kinh-truyen-tin` | Dựng đường tin khi muỗi đốt: chỗ cảm thấy · đường mang tin · não; bẫy dây điện, gân xanh, điện thoại ống bơ. | (b) `row` | 1 | Tin đi một chiều da → dây thần kinh → não; có mũi tên, không mắt trống. Bẫy `veins_are_nerves` mất: cần câu Quiz giữ. |
| #4 | `03-giac-quan-gui-tin-ve-nao` | Mắt nhắm, tìm tin cho tai · mũi · da; bẫy cầu vồng, cánh bướm (chỉ mắt thấy). | (a) | 2 | Đổi thẳng Tai · Mũi · Da (2·2·2); nhóm "chỉ mắt" bỏ. |
| #4 | `04-giac-quan-cua-con-vat` | Chọn giác quan con vật: ngửi · nhìn trong tối · cảm nhận hơi ấm; bẫy mai rùa, cánh cò. | (a) | 2 | Đổi thẳng (2·2·2). R2 liền bài 03; bài cuối R4. (lưỡng lự: `table` con vật × giác quan, so với người, là ráp hình lớn đúng hơn, chờ đợt 2) |
| #4 | `04-ngu-du-giac-va-doi-mu-bao-hiem` | archived | (a) | – | |

**#5 `thoi-tiet-va-thien-tai`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #5 | `01-nang-mua-gio-may` | Tìm dấu hiệu nắng · mưa · gió ngoài trời; bẫy quạt bàn, vòi hoa sen, đèn bàn. | (a) | 1 | Đổi thẳng (2·2·2). Ý chính một "thời tiết ở ngoài trời" đang ở bẫy trong nhà, mất khi bỏ. |
| #5 | `02-do-thoi-tiet` | archived | (a) | – | (lưỡng lự: đề xuất mục 5 xếp bài đo là comparison) |
| #5 | `02-giong-sam-va-set` | Tìm mây giông · tia sét · mưa hoặc mưa đá; bẫy mây trắng, đom đóm, nắng chói. | (a) | 1 | Đổi thẳng (2·2·2). R2 liền bài 01. |
| #5 | `03-mua-mua-bao` | Tìm thứ giúp bão lớn (biển ấm · mây mưa · gió xoáy); bẫy núi cao, biển băng, sa mạc. | (a) | 2 | Nhóm `limit` là ý chính ba (vào đất liền bão yếu đi), không phải bẫy. Đề xuất 2 giỏ Giúp bão mạnh lên · Làm bão yếu đi (nhóm gió xoáy chỉ một món). R2 liền bài 02. |
| #5 | `04-lu-lut-va-han-han` | Tìm cảnh lũ · cảnh hạn · cách trữ nước; bẫy việc phí nước. | (b) `row` | 2 | Ý chính ba là chuỗi nhân quả: mưa to nơi xa → nước đổ về sông → sông tràn ngập ở đây; mắt giữa trống (đề xuất mục 5: causal chain). (lưỡng lự: 3 giỏ Lũ · Hạn · Trữ nước chia được, 2·2·2) |
| #5 | `05-an-toan-khi-co-bao-lu` | archived | (a) | – | (lưỡng lự: trước · trong · sau có thứ tự, nhưng vẫn là xếp việc vào giai đoạn) |
| #5 | `05-sat-lo-dat-va-lu-quet` | Tìm điều làm đất dễ sạt (mưa nhiều · sườn dốc · đất trống); bẫy rễ cây, rừng, đồi cỏ. | (a) | 2 | Nhóm `limit` là ý chính ba (rễ cây giữ đất). Đề xuất 2 giỏ Làm đất dễ sạt lở · Giữ đất lại. Bài cuối: R4 (ví dụ giỏ ráp hình lớn Bão · Lũ · Sạt lở, thẻ dấu hiệu bài 3–5, bậc 4). |

**#6 `da-va-dat`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #6 | `01-lam-quen-voi-da` | Tìm đá ở núi · suối sông · biển; bẫy chồng gạch, khối bê tông, đường nhựa. | (a) | 1 | Nhóm theo nơi không dạy ý chính hai (đá là tự nhiên; gạch, bê tông do người làm). Đề xuất 2 giỏ Đá tự nhiên · Do người làm. |
| #6 | `02-nhin-ky-cac-loai-da` | Chọn đá có hạt lấp lánh · lỗ nhỏ · từng lớp; bẫy bọt biển, khúc gỗ, đường phèn. | (a) | 1 | Đổi thẳng (2·2·2). R2 liền bài 01. |
| #6 | `03-da-nao-cung-hon` | Chọn đá móng tay cào được · chỉ thìa cào được · không cào xước; bẫy đậu phụ, nến, tẩy. | (b) `axis` | 2 | Ba mức trên một thang mềm → cứng, nối thang Mohs; không số đo. (lưỡng lự: ý chính ba nói "group rocks", 3 giỏ 2·2·2 làm ngay được) |
| #6 | `04-da-sinh-ra-the-nao` | Chọn đá từ đá nóng chảy · từ các lớp · đá biến đổi; bẫy đường phèn, bê tông, gạch. | (a) | 2 | Đổi thẳng (2·2·2). |
| #6 | `04-thang-do-cung-mohs` | archived | (b) `axis` | – | |
| #6 | `05-da-nao-tham-nuoc` | Chọn ba dấu hiệu nước thấm (giọt biến mất · bọt khí · vết ướt loang); bẫy cảnh nước không thấm. | (a) | 2 | Ba nhóm khay đều là "thấm"; ý chính hai, ba là thấm / không thấm. Đề xuất 2 giỏ Thấm nước · Không thấm. R2. |
| #6 | `06-da-bi-bao-mon-theo-thoi-gian` | Tìm lực làm đá đổi: nước · gió · cây; bẫy gầu máy xúc, cái đục. | (a) | 2 | Đổi thẳng (2·2·2). R2. (lưỡng lự: ý hai, ba là chuỗi phong hoá → xói mòn, `row`) |
| #6 | `06-da-dung-lam-gi` | archived | (a) | – | |
| #6 | `07-hoa-thach-hinh-thanh-the-nao` | Tìm hoá thạch hoá đá · dấu in · trong hổ phách; bẫy vỏ ốc, lá khô, mật ong. | (a) | 2 | Đổi thẳng (2·2·2). R2. (lưỡng lự: đề xuất mục 5 xếp bài này là sequence; ý chính sau SK-063 là ba cách, nên chọn giỏ) |
| #6 | `08-dat-gom-nhung-gi` | Tìm mảnh đá · chất hữu cơ · nước; bẫy túi nhựa, chai nhựa, vỏ lon. | (a) | 2 | Đổi thẳng (2·2·2). R2. (lưỡng lự: ý chính một là các lớp lắng trong lọ, `stack`) |
| #6 | `09-cac-loai-dat-o-viet-nam` | Tìm nơi có đất cát · phù sa · đất đỏ; bẫy sân xi măng, đường nhựa, gạch lát. | (a) | 2 | Đổi thẳng (2·2·2). R2. |
| #6 | `09-nhieu-cach-tao-thanh-hoa-thach` | archived | (a) | – | |
| #6 | `10-mary-anning-nguoi-san-hoa-thach` | archived | (a) | – | |
| #6 | `10-the-nao-la-dat-tot` | Tìm con vật đào đất · rễ cây · thứ đang mục; bẫy dây ni-lông, dây chun, túi ni-lông. | (a) | 2 | Đổi thẳng (2·2·2). R2. |
| #6 | `11-nuoc-tham-qua-dat-nao-nhanh-hon` | Dựng thí nghiệm công bằng: giữ giống nhau · thay một thứ · thứ cần đo; bẫy cách làm không công bằng. | (a) | 2 | Đổi thẳng (2·2·2), kỹ năng biến số. R2. (lưỡng lự: đề xuất mục 5 xếp là comparison, `table` cát / sét; `table` bậc 4 chỉ hợp bài cuối) |
| #6 | `12-duoi-lop-dat-la-gi` | Tìm nơi thấy lớp đất đá (vách ven đường · bờ sông lở · hố đào); bẫy mặt đất phẳng. | (b) `stack` | 3 | Ba ý chính là bốn tầng có nhãn: đất mặt → đất nhạt → đá vụn → đá gốc. Khay hiện dạy "nơi thấy lớp", chưa dạy thứ tự tầng. |
| #6 | `13-vo-trai-dat` | Tìm nơi vỏ dày nhất · dày · mỏng; bẫy mặt Mặt Trăng, mây, băng trôi. | (b) `axis` | 3 | Ý chính hai là mức độ: đại dương sâu (mỏng) → đồng bằng → dãy núi lớn (dày nhất); có số đo nếu nguồn chắc [CẦN KIỂM]; không có số thì bậc 2 và R1 gãy 12 → 13. (lưỡng lự: 3 giỏ 2·2·2 làm ngay được) |
| #6 | `14-xuong-toi-loi-trai-dat` | Tìm thứ giống nhân ngoài · nhân trong · manh mối sóng động đất; bẫy cốc nước, đá hoa cương, nước đá. | (b) `stack` | 4 | Bài cuối: ráp hình lớn từ mặt đất tới tâm (đất · vỏ · manti · nhân ngoài · nhân trong), thẻ từ bài 12–14 và *Bên trong Trái Đất*; `capstone`. (lưỡng lự: khay chia 3 giỏ được, 2·2·2) |
| #6 | `15-nha-dia-chat-lam-gi` | archived | (a) | – | |

**#7 `he-mat-troi`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #7 | `01-trai-dat-tu-quay-ngay-va-dem` | Chọn đồ làm mô hình ngày đêm: vật chiếu sáng · quả cầu · dấu nhà em; bẫy cái đĩa, hộp, quạt. | (b) `cycle` | 2 | Ý hai, ba: Trái Đất quay, nhà em đi qua ngày → tối → đêm → sáng; `cycle` có ô mốc, không tên mũi tên (bậc 2). Nhóm khay là vai trong mô hình, không dạy ý quay. (lưỡng lự: 3 giỏ vai mô hình làm được, 2·2·2) |
| #7 | `02-trai-dat-quay-quanh-mat-troi-mot-nam` | Tìm điều trở lại mỗi năm (cây · con vật · thời tiết, sông nước); bẫy điều lặp mỗi ngày. | (a) | 1 | Ý phân biệt năm / ngày đang ở bẫy; nhóm khay không mang ý. Đề xuất 2 giỏ Mỗi năm một lần · Mỗi ngày một lần. Giỏ đầu chủ đề = 1, nên R1 gãy 01 → 02 (bài 1 `cycle` bậc 2). |
| #7 | `03-mat-troi-la-ngoi-sao-gan-ta-nhat` | Chọn ảnh Mặt Trời và các vì sao; bẫy trăng tròn, đèn đường, đèn lồng. | (a) | 2 | Chỉ 2 nhóm `required` (3·2). Đề xuất 2 giỏ Là ngôi sao · Không phải ngôi sao. R2 liền bài 02. |
| #7 | `04-mat-trang-trang-tron-trang-khuyet` | Chọn trăng lưỡi liềm · bán nguyệt · tròn; bẫy đèn tự phát sáng. | (b) `cycle` | 3 | Ý hai, ba là vòng pha trăng trong một tháng; gắn tên pha. Bẫy (trăng không tự sáng, ý một) mất: Quiz giữ. |
| #7 | `05-cac-hanh-tinh-da` | Ghép bốn hành tinh đá với nét riêng (mỗi nhóm một món); bẫy Mặt Trăng, Sao Mộc, các vì sao. | (a) | 2 | Nhóm 1·1·1·1 không chia 2–3 giỏ được. Đề xuất 2 giỏ Hành tinh đá (4) · Không phải hành tinh đá (3). R1 gãy sau bài 04. (lưỡng lự: thứ tự từ Mặt Trời là `axis`; để cho bài 06) |
| #7 | `06-cac-hanh-tinh-khong-lo` | Ghép bốn hành tinh khổng lồ với tên; bẫy Diêm Vương, Sao Hoả, Trái Đất. | (b) `axis` | 2 | Tám hành tinh theo thứ tự từ Mặt Trời (hay theo cỡ), thẻ lấy cả bài 05; không số đo. (lưỡng lự: 2 giỏ Khổng lồ · Không phải khổng lồ) |
| #7 | `07-sao-choi-thien-thach-va-sao-bang` | Tìm sao chổi · sao băng · thiên thạch; bẫy tia sét, pháo hoa, hòn cuội. | (a) | 2 | Đổi thẳng (2·2·2). (lưỡng lự: ý hai, ba là chuỗi đá vũ trụ → sao băng → thiên thạch, `row`) |
| #7 | `08-nhat-thuc-va-nguyet-thuc` | Tìm nhật thực, nguyệt thực (hai nhóm); bẫy trăng khuyết, mây che, hoàng hôn. | (b) `table` | 4 | *(29/11, xét lại theo tester: trước ghi `row` bậc 3; "thẳng hàng" là vị trí, không phải chuỗi hay trình tự nên không thuộc `row`.)* Hình dạng là **so sánh hai hiện tượng** theo cùng các mặt (ý một, hai, ba): `table` hai hàng Nhật thực · Nguyệt thực × ba cột Vật ở giữa (Mặt Trăng / Trái Đất) · Thứ bị che (Mặt Trời / Mặt Trăng) · Thấy khi nào (ban ngày / đêm trăng tròn), thẻ lấy cả bài 1, 3, 4. Bài cuối `review` nên là ráp hình lớn bậc 4, R4 đạt. Chờ SK-080 đợt 2. Không chọn 2 giỏ Nhật thực · Nguyệt thực: chỉ nhận ảnh (4 thẻ), bậc 2, bài cuối gãy R4. (lưỡng lự: 2 giỏ làm ngay được nếu PM muốn có Chơi trước đợt 2) |

**#8 `dai-duong`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #8 | `01-day-bien-co-gi` | Chọn thềm nông · đáy sâu · núi ở biển; bẫy núi trên đất liền, sa mạc. | (a) | 1 | Đổi thẳng (2·2·2). (lưỡng lự: mặt cắt từ bờ ra khơi, `axis` độ sâu) |
| #8 | `02-vi-sao-nuoc-bien-man` | Lần theo muối: đất đá · sông suối · biển; bẫy con vật biển. | (b) `row` | 1 | Chuỗi một chiều ý hai, ba: đá → sông → biển; có mũi tên, không mắt trống. Bẫy `sea_animals_make_salt` mất: Quiz giữ. |
| #8 | `03-song-va-thuy-trieu` | Chọn sóng · triều lên · triều xuống; bẫy thác, suối. | (a) | 2 | Đổi thẳng (2·2·2). (lưỡng lự: triều lên xuống mỗi ngày là vòng) |
| #8 | `04-ran-san-ho` | Dựng rạn san hô: san hô · cá rạn · con vật khác; bẫy gấu trắng, chim cánh cụt. | (a) | 2 | Đổi thẳng (2·2·2). R2 liền bài 03. |
| #8 | `05-bien-sau-toi-tam` | Lấp biển sâu: tự phát sáng · thân mềm nước lạnh · thức ăn từ trên xuống; bẫy rong, cỏ biển, san hô. | (b) `stack` | 3 | Ý một, hai là tầng có nhãn: nắng tới → tối dần → đáy lạnh (đề xuất mục 5 ví dụ layer). Ý sai `plants_grow_in_deep_sea` thành tầng trên có nắng. |
| #8 | `06-ca-voi-va-rua-bien-di-xa` | Ba chặng hành trình: biển lạnh kiếm ăn · biển ấm sinh con · bãi biển đẻ trứng; bẫy đồi cát, ao. | (b) `cycle` | 3 | Di cư là đi rồi về mỗi năm (ý một): vòng cá voi biển lạnh → biển ấm → biển lạnh, gắn tên mũi tên (đi kiếm ăn · đi sinh con). Khay trộn cá voi và rùa; vòng chọn một loài. |
| #8 | `07-bo-bien-va-vung-trieu` | Ba cách giữ mình: đóng chặt · bám chặt · trốn kín; bẫy cá chép, nòng nọc. | (a) | 2 | Đổi thẳng (2·2·2). R1 gãy sau bài 06. |
| #8 | `08-sinh-vat-phu-du` | Ba vai trong chuỗi thức ăn: dùng nắng · con vật tí hon · ăn phù du; bẫy cỏ, châu chấu. | (b) `row` | 2 | Chuỗi thức ăn phù du giống cây → phù du con vật → cá voi, mắt giữa trống (khay ghi "không mũi tên, thứ tự ở q4"). R4 cần bậc 4 (ví dụ `stack` hay `table` vùng biển × sinh vật, thẻ bài 1–7). |

**#9 `nuoc-doi-dang`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #9 | `01-the-ran-long-va-khi` | Tìm vật rắn · chất lỏng · chất khí; bẫy cầu vồng, tia nắng. | (a) | 1 | Đổi thẳng (2·2·2). |
| #9 | `02-khong-khi-o-quanh-ta` | Tìm dấu vết bọt khí · gió; bẫy mặt hồ, giọt mưa (chỉ có nước). | (a) | 1 | Hai nhóm (2·3). Đề xuất 3 giỏ Bọt khí · Gió · Không thấy dấu vết (7 thẻ). R2 liền bài 01. |
| #9 | `03-bang-tan-nuoc-dong-bang` | Tìm cảnh tan chảy · đóng băng; bẫy đá cuội, cát. | (a) | 2 | Hai nhóm (2·2): 2 giỏ 4 thẻ, hoặc thêm giỏ Không phải nước (6). R2. (lưỡng lự: nước ⇄ băng đổi chiều, `cycle` hai bước) |
| #9 | `04-nong-len-lanh-di` | Chọn nơi dưới · trên không độ C; bẫy dung nham, suối sôi. | (b) `axis` | 3 | Ý một, hai là thang nhiệt độ có số đo: băng (dưới không độ) → nước → sôi (một trăm độ) → dung nham (ý ba). Nhóm `limit` thành mốc trên trục. |
| #9 | `05-nuoc-bay-hoi` | Giúp vũng nước mau khô: nắng · gió; bẫy mưa, nhiều mây. | (a) | 2 | Đề xuất 3 giỏ Nắng · Gió · Làm lâu khô (2·2·2). R1 gãy sau bài 04. |
| #9 | `06-suong-may-va-giot-nuoc` | Tìm giọt sương · sương mù · mây; bẫy suối, thác. | (a) | 2 | Đổi thẳng (2·2·2). R2 liền bài 05. |
| #9 | `07-bang-o-hai-cuc-va-tren-nui-cao` | Tìm nơi băng quanh năm: vùng cực · núi cao; bẫy sa mạc, ruộng lúa. | (a) | 2 | Đề xuất 3 giỏ Vùng cực · Núi cao · Nơi ấm (2·2·2). R2 liền bài 06; R4 cần bậc 4 (ví dụ `cycle` ba thể của nước, thẻ bài 3–6). |

**#10 `song-ho-va-vong-tuan-hoan-nuoc`** (theo bảng 11.3)

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| #10 | `01-song-bat-dau-tu-dau` | Chọn đầu sông · cuối sông; bẫy khúc giữa sông. | (b) `row` | 1 | 11.3: bốn thẻ nguồn → suối → sông → biển, có mũi tên. Nhóm "khúc giữa" là ô giữa của hàng, không phải bẫy. |
| #10 | `02-thac-nuoc-va-hem-nui` | Chọn thác nước · hẻm núi; bẫy núi lửa, đồi cát. | (a) | 1 | 11.3: thác · hẻm núi · cả hai. Giỏ "cả hai" chưa có ảnh (cần cảnh thác đổ trong hẻm). Không có ảnh hợp lệ thì giỏ ba là Không do sông tạo nên (đã có ảnh). (lưỡng lự: giỏ thứ ba) |
| #10 | `03-song-boi-dat` | Chọn nơi nước xiết cuốn bùn · nơi nước chậm bùn lắng; bẫy đồi cát, núi lửa. | (b) `row` | 2 | 11.3: chuỗi nhân quả, mắt giữa trống: nước chảy chậm → ? → châu thổ. |
| #10 | `04-ho-dam-va-vung-ngap-nuoc` | Chọn hồ miệng núi lửa · hồ sông băng · hồ móng ngựa do sông; bẫy suối, thác. | (a) | 2 | 11.3 ghi giỏ băng · núi lửa · **người đắp**; khay và ý chính một là băng · núi lửa · **sông**. Nhóm `required` lệch (băng 1 · núi lửa 2 · sông 1), cần thêm ảnh. (lưỡng lự: PM chốt giỏ ba là "sông để lại" theo ý chính, hay "người đắp" theo 11.3 để nói thẳng vào `all_lakes_dug_by_people`) |
| #10 | `05-nuoc-ngam` | Chọn mạch nước · ốc đảo; bẫy vũng nước sau mưa, mưa vừa rơi. | (b) `stack` | 3 | 11.3: bốn tầng có nhãn mặt đất · đất · tầng nước ngầm · đá. |
| #10 | `06-vong-tuan-hoan-cua-nuoc` | Ghép vòng tuần hoàn bốn chặng (nước bay hơi · mây · mưa · nước chảy về); bẫy đồi cát. | (b) `cycle` | 3 | 11.3: bốn bước, gắn tên mũi tên bay hơi · ngưng tụ · mưa · chảy. Khay là vòng bị ép vào khay (ví dụ ở 11.1). |
| #10 | `07-sinh-vat-o-song-va-ho` | Chọn cây dưới nước · cá · con non dưới nước cho cái ao; bẫy sao biển, cá rạn. | (b) `table` | 4 | 11.3: ráp hình lớn `table` nơi sống × sinh vật, thẻ bài 1–6; `capstone`. Chờ SK-080 đợt 2. |

**Lưu kho `an-uong-lanh-manh`**

| Chủ đề | Bài | Khay hiện tại | Loại | Bậc | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| lưu kho | `01-thuc-an-cho-ta-nhung-gi` | archived | (a) | – | |
| lưu kho | `02-mam-com-can-bang` | archived | (a) | – | |

> Còn chưa chắc: (1) các chỗ ghi "lưỡng lự" (23 bài chơi được, trong đó 10 bài (b) có thể làm giỏ ngay, 7 ở pilot: `be-mat-trai-dat/03`; `khung-long/01`; `ho-hap/03`, `/04-moi-loai`; `nao-bo-va-giac-quan/04`; `thoi-tiet-va-thien-tai/04`; `da-va-dat/03`, `/06`, `/07`, `/08`, `/11`, `/13`, `/14`; `he-mat-troi/01`, `/05`, `/06`, `/07`, `/08`; `dai-duong/01`, `/03`; `nuoc-doi-dang/03`; `song-ho.../02`, `/04`). Đổi một bài lưỡng lự từ (b) sang (a) thì số "làm ngay" tăng một. (2) Số món "bớt còn 8" chưa chọn món nào bỏ. (3) Ý mà bẫy cũ đang giữ (ghi ở cột ghi chú) chưa đối chiếu với Quiz từng bài; bước C làm khi mở bài.

## Spec màn giỏ Discoverer (designer 28–29/11)

> Designer làm qua đêm (chế độ auto, PM điều phối). Chỗ ghi "designer chốt qua đêm" là chỗ nhỏ chốt theo khuyến nghị ticket, Duy xem lại. Tiêu chí "Duy duyệt" vẫn để trống.

**Canvas** (chưa publish; phiên chính publish khi Duy chốt):
- `design/play-ui/project/Discoverer-Play-Sort.dc.html`: board "Discoverer 10b · Chơi · xếp vào ba giỏ (SK-079)".
- `design/play-ui/project/Discoverer-Play-Sort-RM.dc.html`: cùng màn, bật sẵn giảm chuyển động.
- Màn khay cũ `Discoverer-Play.dc.html` và `Discoverer-Play-iPad.dc.html` **giữ nguyên file**, chỉ thêm "(khay, đã bỏ SK-078)" vào tiêu đề board trong `canvas.json`. Lý do: cách ít phá nhất. Không đổi tên file, link từ màn Học vẫn chạy, Duy vẫn so được với màn cũ. Board mới đặt ở mục riêng "Discoverer · Chơi xếp vào ba giỏ (SK-079)" (y 17830).
- Tweak `state` có 9 trạng thái: 1 bắt đầu, 2 xem to (hàng giỏ mini), 3 nhấc thẻ, 4 kéo qua giỏ, 5 đúng, 6 sai rồi nảy về, 7 sai lần 2 (giỏ đúng sáng), 8 gần xong, 9 xong. Chạm thẻ trên board để mở xem to, chạm giỏ mini để chơi tiếp.
- Tweak `cards` có hai giá trị: `6 · bài thật` và `8 · tối đa`. Bản 8 thẻ thêm hai thẻ nháp "Run", "Blink" (có dấu *, dùng ảnh có sẵn của chủ đề) để kiểm trần 8 thẻ. Đây không phải nội dung.
- Tweak `mode` có ba giá trị: Cả hai, English, Tiếng Việt.
- **Ví dụ thật:** bài `nao-bo-va-giac-quan/01-nao-dieu-khien-co-the`, loại (a) "đổi thẳng 2·2·2" trong bảng rà.
  - Giỏ: Think and remember · Suy nghĩ và ghi nhớ (`cham`); Move · Cử động (`do_son`); Without thinking · Không cần nghĩ (`gi_dong`). Ba màu lấy theo khay cũ.
  - Thẻ: 6 món `required` của khay. Bỏ ba món bẫy (quạt, mưa, đồng hồ).
  - Ảnh thẻ: ảnh gói thu nhỏ, nhúng trong file.
  - Ảnh giỏ là ảnh ô Học, không trùng ảnh thẻ nào: `explore_head` (đầu có não), `explore_move` (đá bóng, CC0), `explore_always` (ngủ trong màn). Giỏ "Suy nghĩ" không dùng `explore_think` vì ảnh đó đã là thẻ "Ghép tranh". Đây là đề xuất ảnh giỏ cho bước C, biên tập chốt.
  - Lời `messages.start` và `feedback` từng thẻ là **nháp designer** (bài chưa có). Content-editor viết lại ở bước C. `messages.done` lấy từ `balanced` của khay.

**1. Bố cục iPhone** (390 × 844, lề 16 trên, 20 hai bên, 20 dưới; khe dọc 10)
- **Header 56:** nút quay lại 56 (`a` thật) · 4 ô bước 20 (giống A2) · chip XP. Chip "+10 XP" lấy từ `xp_game_complete`: Phudu 17, cao 40, bo `tag` 3, `shadow.paper_2`. Chip có ở Discoverer, Explorer bỏ.
- **Hàng lời, cao cố định 112:**
  - linh vật 52 (đáy hàng);
  - bong bóng giấy bo 10/10/10/3: EN `item_title` 16/1.22 đậm, VI 14/1.28 `text_secondary`;
  - nút loa 56.
  - Cao cố định để câu dài nhất không đẩy giỏ. Đo bằng câu `feedback` 10 từ EN cộng câu VI 13 từ: vừa (2 dòng EN + 2 dòng VI). Một thứ tiếng thì chữ canh giữa dọc, hàng vẫn 112.
- **Hàng giỏ:** 3 giỏ cùng lúc, mỗi giỏ 110 × 210, khe 10. Phía trên chừa 8 để đĩa nhô khỏi miệng giỏ, nên cả hàng cao 218.
- **Kệ 3 cột** (ô rộng ≈ 108, khe 10, lề phải 5 như `PlayShelfLayout`):
  - 4–6 thẻ: 2 hàng, ô cao 140, ảnh 88;
  - 7–8 thẻ: 3 hàng, ô cao 118, ảnh 68.
  - Trường hợp dài nhất (8 thẻ, Cả hai): đáy kệ ở y ≈ 806, còn 18 tới mép dưới. Trang vừa một màn nên kéo dùng chế độ "ngay" (SK-073 B1).
  - *Designer chốt qua đêm:* luôn 3 cột, không 4 cột. Ô 4 cột chỉ rộng 80, nhãn VI hai dòng bị chật và ảnh nhỏ. 3 hàng vẫn vừa 844.
- **Xong:**
  - các lỗ trên kệ mờ đi 160 ms;
  - nút → hai lớp đỏ son (52 + lớp dưới 7, tổng 66, bo 10) hiện ngay dưới hàng giỏ, khe 10, rộng hết nội dung, link sang Quiz;
  - chip XP `stamp` một lần.

**2. Giỏ** (một `Button`, vùng chạm 110 × 210 ≥ 56, không viền; cùng `Shape` với giỏ Explorer, chỉ đổi số)
- **Miệng:** bầu dục 108 × 26 (`dip` 13), `giay_lom_deep`, lòng miệng `shadow.sunken`.
- **Thân:** từ y = 14. Mép trên lõm theo nửa dưới bầu dục, thành vành trước. Vành `<màu>_deep` cao 8. Hai góc dưới bo `radius.discoverer` 10. Dải tối 8 % cao 26 ở đáy. Bóng `paper_3`.
- **Ảnh giỏ:** giấy sáng 96 × 84 bo 8 ở y 30; ảnh 90 × 78 bo 6, `object-fit: cover`.
- **Nhãn chữ** (khác Explorer, luôn hiện) ở y 120–186, chữ `text_on_content.<màu>`:
  - Cả hai: tên EN Phudu `label` 15/1.13 (Phudu chỉ có chữ hoa), dưới là VI Be Vietnam Pro 12/1.22 đậm 600. Mỗi dòng giữ tối đa 2 dòng.
  - Một thứ tiếng: Phudu 16/1.13, tối đa 2 dòng.
  - Tên dài nhất thử trên canvas là "Think and remember" / "Suy nghĩ và ghi nhớ": vừa. Content-editor giữ tên giỏ ≤ 20 ký tự mỗi thứ tiếng.
- **Thẻ trong giỏ:**
  - đĩa 40, viền giấy 3, đỉnh đĩa cao hơn đỉnh miệng giỏ 9; vành trước che phần đáy đĩa;
  - từ 2 đĩa trở lên thì chồng −14 (margin −7 mỗi bên); trần 8 thẻ cho tối đa 3 đĩa một giỏ;
  - đĩa không phải nút, không kéo ra được.

**3. Thẻ trên kệ** (kệ trung tính SK-031: không màu nhóm, không lộ giỏ)
- **Hình dạng:** `Button` bo 10, nền `giay`, `shadow.paper_3`, đệm 5.
- **Ảnh:** rộng hết ô, bo 7, cover.
- **Nhãn chữ** dưới ảnh: `caption` 13 đậm 700, canh giữa, tối đa 2 dòng. Nhãn theo một thứ tiếng: English thì EN, Tiếng Việt thì VI, Cả hai thì EN, theo luật A2 "Cả hai chỉ in tên EN". Tên VI nằm ở xem to và ở giọng.
  - *Designer chốt qua đêm:* nhãn giỏ in cả hai thứ tiếng ở chế độ Cả hai, vì giỏ mang tiêu chí bé phải đọc để quyết định. Thẻ đã có ảnh nhận diện nên in một thứ tiếng là đủ.
- **Thẻ đã vào giỏ:** để lại lỗ lõm (`surface_sunken`, `shadow.sunken`, bo 10). Kệ không dồn lại.

**4. Trạng thái** (luật chơi giữ nguyên SK-071; số ms giữ nguyên spec `ExplorerSortStep` ở SK-071 mục "Designer (27/11)")

| Trạng thái | Hình | Lời và giọng (B4.1 Discoverer) |
| --- | --- | --- |
| Bắt đầu | Lượt hiện: header → hàng lời → giỏ → kệ (mỗi thẻ trễ 30 ms), xong trong ~0,5 s | In và **tự đọc** `messages.start` một lần khi mở |
| Xem to | SK-059: lớp mờ 62 %, tờ giấy 350 bo 10, lớp dưới `nau_dat` lệch 7. Ảnh 330 × 232, tên Phudu 28 (Cả hai: thêm VI 15), loa 56 nền gỉ đồng. **Hàng giỏ mini** thay nút "Chọn" (SK-071 hướng 1, đang chốt tạm): 3 giỏ ≈ 104 × 150, ảnh 52, nhãn như giỏ trên màn (EN 14, VI 12). Đóng 56 góc phải trên | Tự đọc tên thẻ một lần khi mở, vì bé chủ động chạm để xem (giống khay). Chạm giỏ mini = một thao tác trọn `{drag, to}`: tờ tắt rồi mới phản hồi; sai thì không có đoạn trượt |
| Nhấc | Thẻ nổi ×1,08, nghiêng −3°, `shadow.offset_accent`; ô gốc thành lỗ lõm. Giỏ chưa đổi | **Không đọc tên thẻ** khi nhấc, trừ khi `voice_mode` yêu cầu |
| Kéo qua giỏ | Thẻ co ×0,7. Giỏ dưới ngón tay: miệng `vang_hoe_light`, lớp vàng hoè lệch (3, 7) sau thân, phóng ×1,03 trong 120 ms, rung `.selection`. Giỏ nào cũng như nhau, không lộ đúng sai | Không lời |
| Đúng | Thẻ bay vào miệng giỏ 220 ms rồi `pop`. Đĩa mới có lớp `la_tre` lệch (3, 4) trong 0,9 s. Linh vật vui | Đọc tên giỏ (ngắn). Bong bóng giữ lời đang hiện |
| Sai, nảy về | Thẻ không bao giờ vào giỏ. Kéo thả: thẻ trượt từ giỏ (co 0,7) về ô trong 280 ms; về tới ô thì hiện mẩu giấy gấp góc 28 (`giay_lom`) và ảnh nhạt 50 % trong 0,9 s. Không dấu X, không rung, không đỏ. Linh vật nghĩ | In `feedback` của thẻ (EN + VI). **Không tự đọc.** Nút loa đổi nền vàng hoè và `pop` một lần, nhãn "Nghe gợi ý"; bé bấm thì đọc. Từ xem to: ô chỉ gấp góc, không trượt |
| Sai lần 2 | Giỏ đúng sáng như lúc kéo qua và nhún một lần 380 ms. Hai giỏ kia mờ 40 % và vẫn nhận chạm. Mỗi lúc chỉ một giỏ sáng, theo luật sáng của SK-071 QĐ 10. Hàng giỏ mini trong xem to mờ y như vậy | Như sai lần 1 (đọc lại `feedback` khi bấm loa) |
| Xong | Hết thẻ: lỗ mờ, nút → `pop` rồi `nudge` sau 1,2 s. Không có nút Xong | In và tự đọc `messages.done`. Cộng `xp_game_complete` một lần |

- **Chạm giỏ trên màn khi không kéo gì:** in `pick_first` ("Tap a picture first." · "Em chạm một hình trước nhé."), đọc tên giỏ, rồi đọc tên các thẻ đã có trong giỏ (SK-071 mục 4).
- **Chuyển động lặp:** chỉ một mỗi lúc. Linh vật đung đưa khi chơi, dừng khi đang hiện `feedback` hoặc khi xong. Lúc xong, nút → là chuyển động lặp duy nhất.

**5. Giảm chuyển động** (board `-RM`, tweak `reduceMotion`)
- Không có lượt hiện, không bay, không trượt, không `pop`, không nhún, không phóng giỏ.
- Vẫn còn: đổi màu miệng giỏ và lớp vàng hoè, độ mờ 40 %, lớp lá tre 0,9 s, mẩu gấp góc, nút loa vàng hoè.
- Thẻ đúng hiện ngay trong giỏ. Thẻ sai hiện lại ngay ở ô.
- Xem to mờ dần 150 ms.
- Linh vật không đung đưa, nút → không nhún.

**6. VoiceOver** (giữ SK-071 mục 7)
- **Thẻ:** đọc tên thẻ, không lộ giỏ (SK-054). Chạm đúp để xem to. Action "Xếp vào <tên giỏ>" cho từng giỏ (`lesson.play.a11y.sort_into`).
- **Giỏ:** một phần tử, nhãn "<tên>, có <các thẻ>" hoặc "<tên>, chưa có hình nào".
- **Nút loa:** khi có `feedback` thì nhãn là "Nghe gợi ý", ngoài ra là "Nghe lại lời nhắn".
- **Chip XP:** nhãn "Xong phần Chơi được 10 XP".
- **Bong bóng:** `aria-live` polite, nên `feedback` mới được đọc khi VoiceOver bật. Đây là ngoại lệ của luật "không tự đọc", vì VoiceOver là người dùng tự yêu cầu.

**7. iPad** (chưa dựng artboard; theo B7.10, khung giấy 600 canh giữa, nội dung 544, vùng chạm không co)
- Header và hàng lời như iPhone; hàng lời cao 112, bong bóng rộng hơn.
- Giỏ 3 × 175 × 280: ảnh 159 × 112, nhãn EN `button_s` 19, VI 14, đĩa 48.
- Kệ 4 cột, ô ≈ 128 × 150 (ảnh 96): 8 thẻ nằm trong 2 hàng, 6 thẻ cũng 2 hàng (4 + 2).
- Dọc 834 × 1194: 56 + 112 + 288 + 2 × 150 + khe và lề ≈ 840, vừa thoải mái.
- Ngang 1194 × 834 (cao dùng được ≈ 790): không vừa với số trên. Ở ngang dùng giỏ cao 260 (ảnh 96) và ô kệ 128 × 130 (ảnh 80): 56 + 112 + 268 + 2 × 130 + khe và lề ≈ 782, vừa.
- Xem to: tờ 520, giỏ mini ảnh 80.

**8. Điều ios-dev cần biết**
- **Dùng lại `SortStep`:** engine không đổi. Tách theo `ageGroup`:

  | | Explorer | Discoverer |
  | --- | --- | --- |
  | Bo góc | `radius.explorer` 20 | `radius.discoverer` 10 |
  | Vùng chạm | 72 | 56 |
  | Nhãn chữ | không | trên giỏ và thẻ |
  | Chip XP | không | có |
  | Nút loa | — | khi có gợi ý |
  | Header | 72, linh vật ở header | 56, linh vật ở hàng lời |
  | Kệ | `PlayShelfLayout` 2 cột ≤ 6 thẻ | luôn 3 cột, ô 140 hay 118 |
- **Luật tự đọc Discoverer:** tự đọc `messages.start`, `messages.done`, tên thẻ khi xem to. `feedback` chỉ đọc khi bấm loa. Không đọc khi nhấc.
- **Không token mới:** mọi màu là token có sẵn, kể cả `giay_lom_deep`, `vang_hoe_light`, `la_tre`, `<màu>_deep` (bảng màu nhóm có `nau_dat` nhưng chưa có `nau_dat_deep`; nếu bài dùng giỏ nâu đất thì dùng `muc_bong` cho vành, ghi lại khi gặp).
- **Hàng lời cố định 112** là cố ý, để giỏ không nhảy khi lời đổi.

**9. Còn chưa chắc**
- Số đo do Chrome tính bằng font web; SwiftUI có thể lệch vài pt. Phudu chỉ có chữ hoa, nên tên giỏ EN hiện chữ hoa như giỏ Explorer.
- Chưa dựng artboard iPad và iPhone SE. Trên SE (667 pt), 8 thẻ không vừa: hoặc kệ cuộn, hoặc kệ đổi 4 cột. Đề xuất dùng 4 cột khi chiều cao nội dung < 760.
- Số iPad ngang chỉ là ước tính (chưa dựng); Duy kiểm máy thật theo tiêu chí bước B.
- Ảnh giỏ "Cử động" là ảnh chụp, hai giỏ kia là hình vẽ: khác kiểu. Bước C có thể chọn ảnh vẽ khác.
- Hai thẻ nháp "Run", "Blink" và mọi câu `feedback` trên canvas là chữ tạm.

## Lô giỏ pilot (content-editor 28–29/11)

> **Nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, PM điều phối. Chỗ lệch bảng rà ghi "(PM chốt qua đêm, Duy xem lại)". Content-editor không chạy được `content-cli`: tester chạy `validate`, `images check`, `tts`, `build`, `check-pack`. Chỉ sửa `content/discoverer/<chủ đề đang làm>/` và mục này.

### Lượt 1: bảy bài "đổi thẳng" (chủ đề #4, #5, #3, #1)

Mỗi bài: khối `### tray` giữ `id`, đổi `type: sort_into_groups`, bỏ `capacity`, `success_when`, `messages.full`, `has_limited`, `missing.*`, nhóm `limit`, món bẫy; thêm ảnh giỏ, `feedback` từng thẻ (≤ 10 từ EN, không gọi tên giỏ); `messages.done` giữ chữ `balanced` cũ trừ khi ghi khác; sửa dòng `>`, Ghi chú cho hoạ sĩ (thêm bảng "Số chỗ dùng mỗi ảnh"), Ghi chú cho dev (block, ví dụ kiểm màn Chơi), `_topic.md` (bảng kế hoạch, `note`, quy ước còn tả khay).

| Bài | Giỏ (số thẻ) | Tổng | Ảnh giỏ | Ghi chú |
| --- | --- | --- | --- | --- |
| #4 `nao-bo-va-giac-quan/01` | Think and remember (2) · Move (2) · Without thinking (2) | 3 giỏ, 6 thẻ | ô Học `explore_head`, `explore_move`, `explore_always` (theo designer) | bỏ quạt, mưa, đồng hồ |
| #4 `/03` | Ears (2) · Nose (2) · Skin (2) | 3 giỏ, 6 thẻ | hình vẽ bộ giác quan: tai `w1_ear`, mũi `ho-hap/.../tray_nose`, bàn tay `q5_hand` | ô Học không dùng được (hình ghép, trống trường là nguồn tiếng, phở đủ ba chỗ) |
| #4 `/04` | Smell (2) · In the dark (2) · Warmth (2) | 3 giỏ, 6 thẻ | gấu `q3_bear`, bìa rừng chạng vạng (hình câu q1), **ảnh mới** ảnh nhiệt con chuột | ba ô Học đã là ảnh thẻ |
| #5 `thoi-tiet-va-thien-tai/01` | Sunny (2) · Rainy (2) · Windy (2) | 3 giỏ, 6 thẻ | trời xanh `cac-chau-luc-va-dai-duong/w1_sky`, mưa trên mái `giac-quan-gui-tin-ve-nao/tray_rain_roof`, ô Học lúa nghiêng | ảnh nắng, mưa ô Học đã đủ ba chỗ; đổi bốn nhãn thẻ để nhãn không nói sẵn tên giỏ |
| #5 `/02` | Storm cloud (2) · Lightning (2) · Rain or hail (2) | 3 giỏ, 6 thẻ | **ảnh mới** mây giông trên đồng, ô Học `explore_tall`, mưa trên mái | đổi năm nhãn thẻ (cũ nói sẵn tên giỏ) |
| #3 `ho-hap/04-moi-loai-tho-mot-kieu` | Gills (2) · Wet skin (1) · Tiny holes (2) | 3 giỏ, **5 thẻ** | ô Học mang cá, ếch trên lá sen (trước là thẻ), con bướm (`giac-quan-gui-tin-ve-nao/tray_butterfly`) | lệch 2·2·2: ảnh ô Học "Wet skin", "Tiny holes" đã đủ ba chỗ (PM chốt qua đêm, Duy xem lại) |
| #1 `be-mat-trai-dat/01` | Sea (2) · Rivers and streams (1) · Lakes and ponds (1) | 3 giỏ, **4 thẻ** | ảnh khay cũ biển, sông, hồ (khoá giỏ `tray_sea`, `tray_river`, `tray_lake` trùng khoá món cũ) | lệch 1·2·2 + thẻ biển: ô Học không có ảnh riêng biển, sông, hồ; thẻ mới biển khơi (`q5_east_sea` bài hai), vịnh Hạ Long (thẻ thưởng) (PM chốt qua đêm, Duy xem lại) |

- **Bài 7–8 thẻ:** không có. Không bài nào cần trần 8 của dev.
- **Ảnh mới (hai, brief đủ ở bài; CC0, PD, CC BY; không AI):** giỏ "Warmth" `nao-bo-va-giac-quan/04` (ảnh nhiệt con chuột hoặc con mèo, không thang nhiệt, không chữ; phương án dự phòng ghi ở bài); giỏ "Storm cloud" `thoi-tiet-va-thien-tai/02` (mây vũ tích đang lớn trên đồng bằng, khác ảnh thẻ).
- **Mục chọn ảnh phải giữ** ở `content/images` dù món đã bỏ khỏi `.md` (bài khác còn "Dùng lại hình"; SK-078 nói mục chọn ảnh của khay cũ còn): `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao` `tray.tray_butterfly` (bài bốn *Não bộ* q1, q5; giỏ "Tiny holes" *Hô hấp* bài bốn), `tray.tray_rainbow` (Explorer *Cơ thể của em* bài bốn, năm); `thoi-tiet-va-thien-tai/giong-sam-va-set` `tray.tray_white_cloud` (`he-mat-troi/04`); `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray.tray_island`, `tray.tray_mountain`, `tray.tray_forest` (nhiều bài #1, #5, #6, #8). **Nhờ tester chạy `images check` toàn kho**: nếu chuỗi "Dùng lại hình … ở bài …" không theo được tới mục chọn ảnh của món đã bỏ, PM chọn (1) dev cho `images` đọc mục chọn ảnh mồ côi, hay (2) content-editor trỏ lại các chỗ dùng lại về khoá mới.
- **Brief gốc chuyển chỗ trong bài** (chỉ chuyển brief, ảnh, nhãn, chữ Quiz không đổi): `thoi-tiet-va-thien-tai/02` → `q1_white`; `be-mat-trai-dat/01` → `q1_mountain`, `q3_island` (từ `island` trỏ `q3_island`). Designer trỏ mục chọn ảnh mới (`q1.q1_white`, `q1.q1_mountain`, `q3.q3_island`) về đúng ảnh cũ.
- **Đổi nhãn thẻ, chạy lại `tts`:** `thoi-tiet-va-thien-tai/01` ("Rice drying in the yard", "Vũng nước", "Chiếc lá ướt", "Hàng cây nghiêng"); `/02` ("A tall, dark cloud" · "Đám mây cao, tối sẫm", "A bright zigzag" · "Vệt sáng ngoằn ngoèo", "Water pouring down" · "Nước trút xuống", "A cloud lit up" · "Đám mây sáng rực", "Little balls of ice" · "Những viên băng nhỏ"). `done` mới: `ho-hap/04`. `prompt`, `start`, `feedback` mới ở cả bảy bài.
- **Số chỗ mỗi ảnh:** không ảnh giỏ nào làm số chỗ vượt ba. Các ảnh đã quá ba từ trước (không do giỏ) ghi ở bảng từng bài, chuyển SK-077: `nao-bo/01` `explore_think`, `q2_brain`; `/03` `q1_tongue`; `/04` `explore_nose`; `thoi-tiet/01` `explore_cloudy`; `/02` `explore_cloud`, `explore_ice`, `explore_lightning`; `be-mat-trai-dat/01` `tray_sea`, `tray_lake`, `explore_land`.

**Ý của bẫy cũ và Quiz** (không tự thêm câu):

| Bài | Ý bẫy cũ | Quiz đã hỏi? | Đề xuất |
| --- | --- | --- | --- |
| `nao-bo/01` | máy "tự chạy" (quạt, đồng hồ) không phải việc bộ não làm | chưa | Không bắt buộc (không phải ý chính). Nếu PM muốn: thay một lựa chọn sai ở q3 bằng "kim đồng hồ chạy" (dùng lại mục chọn ảnh `tray_clock`), hỏi "bộ não của Mai vẫn làm gì khi ngủ", để bé loại thứ không thuộc cơ thể. |
| `nao-bo/03` | màu sắc chỉ mắt thấy | có (q3, q4, feedback q1_eye) | không |
| `nao-bo/04` | bộ phận giúp sống nhưng không phải giác quan | có (q2: đuôi, bàn chân mèo) | không |
| `thoi-tiet/01` | **ý chính một: thời tiết ở ngoài trời** (quạt, vòi sen, đèn bàn) | **chưa** | **Đề xuất:** câu `single_choice` DOK 2 "Which one is a sign of the weather?" · "Hình nào là dấu hiệu của thời tiết?", ba lựa chọn hình vẽ sẵn: hàng cây nghiêng (`tray_bending`, đúng), quạt bàn (`do-thoi-tiet/tray_fan`), vòi hoa sen (mục chọn ảnh `tray_shower` còn); `feedback` sai "A fan makes moving air inside, not weather." Thay câu nào (q1 cùng dạng "dấu hiệu của gió") do PM chọn. |
| `thoi-tiet/02` | thứ của trời êm không phải giông | có (q1: mây trắng nhỏ, mây ti) | không |
| `ho-hap/04` | sống dưới nước mà thở bằng phổi | có (q3 rùa biển; ô Học cá voi) | không |
| `be-mat-trai-dat/01` | đảo, núi, rừng là đất | có (q1 núi, q3 đảo) | không |

**Còn chưa chắc:** (1) hai bài ít thẻ (`ho-hap/04` 5 thẻ, `be-mat-trai-dat/01` 4 thẻ) và việc dùng ảnh khay cũ làm ảnh giỏ; (2) `nao-bo/04` ba tên giỏ khác dạng ngữ pháp, giữ cho khớp ô Học; (3) giỏ `thoi-tiet/02` "Rain or hail" và giỏ `thoi-tiet/01` "Rainy" dùng chung ảnh mưa trên mái (khác bài); (4) `[CẦN KIỂM]` mới: ảnh nhiệt, vịnh là phần của biển, mây vũ tích trong ảnh mới.

**Còn lại (a) pilot: 18 bài.** Đổi thẳng 8 (#6 `da-va-dat` 02, 04, 06, 07, 08, 09, 10, 11); chia giỏ lại 10 (*): #1 02, 04; #2 02, 03, 04; #3 01; #5 03, 05; #6 01, 05. Chủ đề #2 không có bài đổi thẳng.

### Lượt 2: chín bài #6 `da-va-dat` (tám đổi thẳng + bài 01 chia giỏ lại; content-editor 29/11)

Cách làm như lượt 1. Thêm: nhãn thẻ nói sẵn tên giỏ thì đổi (ghi **chạy lại `tts`** ở bài); món bỏ là gốc của "Dùng lại hình" trong cùng bài thì chuyển brief gốc xuống chỗ dùng lại; bài khác trỏ thẳng "ở bài …" thì ghi **mục chọn ảnh phải giữ**.

| Bài | Giỏ (số thẻ) | Tổng | Ảnh giỏ | Ghi chú |
| --- | --- | --- | --- | --- |
| `01-lam-quen-voi-da` * | Natural rock (5) · Made by people (3) | **2 giỏ, 8 thẻ** | ô Học `explore_slow`; `q2_tools` (đồ dùng nhà bếp) | chia lại: nhóm `limit` cũ (gạch, bê tông, đường nhựa) là ý chính hai → giỏ thật (PM chốt qua đêm, Duy xem lại); bỏ thẻ `tray_peak` để còn 8 |
| `02-nhin-ky-cac-loai-da` | Grains (2) · Tiny holes (2) · Layers (2) | 3 giỏ, 6 thẻ | ba hình vẽ đồ ăn câu q2 (hạt gạo, bánh bò, bánh da lợn) | ô Học chính là ảnh thẻ; giỏ "Shiny grains" đổi tên "Grains" · "Có hạt" theo ô Học; `done` mới; thẻ hạt gạo của q2 bé đã thấy ở giỏ (PM chốt qua đêm) |
| `04-da-sinh-ra-the-nao` | From melted rock · From layers · Changed rock (2·2·2) | 3 giỏ, 6 thẻ | ba ô Học | |
| `06-da-bi-bao-mon-theo-thoi-gian` | Water · Wind · Plants (2·2·2) | 3 giỏ, 6 thẻ | ô Học `explore_forces`, `explore_slow`; `da-sinh-ra-the-nao/q2_wind` | đổi bốn nhãn thẻ |
| `07-hoa-thach-hinh-thanh-the-nao` | Turned to rock · Imprints · In amber (2·2·2) | 3 giỏ, 6 thẻ | ô Học `explore_not_dino`, `explore_imprint`; từ `amber` | đổi sáu nhãn thẻ; `alt` thẻ còn chữ "in amber", "turned to rock" (nhờ tester xem theo SK-054) |
| `08-dat-gom-nhung-gi` | Bits of rock · Organic matter · Water (2·2·2) | 3 giỏ, 6 thẻ | `da-bi-bao-mon/q1` (đá vụn); ô Học `explore_organic`; `da-nao-cung-hon/q1_water` | ô "Bits of rock" là hình ghép có hai ảnh thẻ; đổi hai nhãn |
| `09-cac-loai-dat-o-viet-nam` | Alluvial soil · Red soil · Sandy soil (2·2·2) | 3 giỏ, 6 thẻ | ô Học (sông lở bờ); `q4_red`; từ `sandy_soil` | ô Đất đỏ là ảnh thẻ (đã năm chỗ) |
| `10-the-nao-la-dat-tot` | Diggers · Roots · Rotting things (2·2·2) | 3 giỏ, 6 thẻ | ô Học `explore_tunnels`, `explore_roots`; `dat-gom/tray_rotting_twig` | `explore_humus` đã bốn chỗ; đổi bốn nhãn |
| `11-nuoc-tham-qua-dat-nao-nhanh-hon` | Same for both · The one change · What we measure (2·2·2) | 3 giỏ, 6 thẻ | `q3_soil`; `cac-loai-dat/explore_sandy`; từ `data` | ba ô Học đã ba chỗ, cùng bộ với thẻ; giỏ "The one change" dễ ghép theo hình, hình giỏ "Same for both" là một đáp án đúng q3 (PM chốt qua đêm, Duy xem lại); đổi hai nhãn |

- **Bài 7–8 thẻ:** `da-va-dat/01` (2 giỏ, 8 thẻ, kệ ba hàng). Không bài nào 7 thẻ.
- **Ảnh mới:** không. Mọi ảnh giỏ là ảnh có sẵn.
- **Brief gốc chuyển chỗ trong bài** (ảnh, nhãn, chữ Quiz không đổi; designer trỏ mục chọn ảnh mới về đúng ảnh cũ): `02` `tray_rock_sugar` → `q5_sugar`, `tray_sponge` → `q5_sponge`; `06` `tray_digger` → `q1_digger`, `tray_chisel` → `q1_chisel`; `08` `tray_plastic_bag` → `q3_bag`.
- **Mục chọn ảnh phải giữ** (bài khác trỏ thẳng "ở bài …"): `nhin-ky-cac-loai-da` `tray.tray_rock_sugar` (bài lưu kho `04-thang-do-cung-mohs`); `hoa-thach-hinh-thanh-the-nao` `tray.tray_honey` (bài tám w1), `tray.tray_dry_leaf` (bài mười `q2_leaves`, bài lưu kho chín w1, ba bài Explorer *Sinh vật sống ở đâu* 03, 04 và *Thời tiết và các mùa* 02). Mục không còn chỗ trỏ (designer bỏ được): `tray.tray_log` (02), `tray.tray_cement`, `tray.tray_tiles` (09), `tray.tray_string`, `tray.tray_rubber_band` (10), `tray.tray_bottle`, `tray.tray_can` (08), ba món bẫy 11, `tray.tray_peak` (01).
- **Đổi nhãn thẻ, chạy lại `tts`:** `06` bốn nhãn, `07` sáu, `08` hai, `10` bốn, `11` hai. `prompt`, `start`, `feedback` mới ở cả chín bài; `done` mới ở `02`.
- **Số chỗ mỗi ảnh:** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh đã quá ba từ trước (không do giỏ), ghi ở bảng từng bài, chuyển SK-077: `02` `granite` (5), `pumice` (4); `09` `tray_red_soil` (5); `10` `explore_humus` (4).
- **`_topic.md`:** note `bricks_are_rocks`, `dead_leaves_rot_alone`; dòng khung bài (mục kế hoạch); mục "Phần Chơi: mặc định" thêm đoạn giỏ. Các dòng "Chơi:" kế hoạch từng bài giữ để tra (ghi rõ là kế hoạch khay cũ).

**Ý của bẫy cũ và Quiz:** cả chín bài đều không cần câu mới. Bẫy là ý chính đã có câu hỏi: `02` (q5 đá thật hay giống đá), `06` (q1 máy xúc, cái đục), `08` (q3 túi nhựa), `11` (q2, q3 thí nghiệm công bằng). Bẫy không phải ý chính: `04`, `07` (q5 chạm ý mật ong), `09`, `10`. `01`: bẫy thành giỏ thật.

**Còn chưa chắc:** (1) ba giỏ khác kiểu hình nhau ở `06`, `07`, `08` (ảnh và hình vẽ trộn), như lượt 1; (2) ảnh giỏ cùng đề tài với thẻ dù khác hình (`10` ụ đất kiến và thẻ kiến; `11` giỏ "The one change"); (3) `07` giỏ hổ phách và thẻ côn trùng trong hổ phách đều vàng óng; (4) `02` câu q2 dễ hơn vì bé đã thấy thẻ hạt gạo ở giỏ.

**Còn lại (a) pilot: 9 bài**, đều là chia giỏ lại (*): #1 `be-mat-trai-dat/02`, `/04`; #2 `khung-long/02`, `/03`, `/04`; #3 `ho-hap/01`; #5 `thoi-tiet-va-thien-tai/03`, `/05`; #6 `da-va-dat/05`.

### Lượt 3: bảy bài "chia giỏ lại" (#2, #3, #1, #6, #5; content-editor 29/11)

> **Nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, PM điều phối. Trừ `be-mat-trai-dat/02` và `thoi-tiet-va-thien-tai/03` (một phiên khác đang sửa brief ở hai file đó; để lượt sau). Cách làm như lượt 1, 2, thêm ba bài học của tester: (1) `feedback` không có chữ của nhãn giỏ đúng, cả EN lẫn VI (với giỏ "Không …" tránh cả "không", "not"; với "Thấm nước" tránh cả "nước"); (2) trước khi bỏ một thẻ, đã grep toàn `content/` tên khoá; (3) đổi nhãn thì ghi chạy lại `tts`. Nhóm `limit` cũ của cả bảy bài là ý chính hay misconception, nên thành giỏ thật (PM chốt qua đêm, Duy xem lại). Không sửa ý chính, Học, `fact`, Quiz (chỉ chuyển một brief hình, xem dưới).

| Bài | Giỏ (số thẻ) | Tổng | Ảnh giỏ | Ghi chú |
| --- | --- | --- | --- | --- |
| #2 `khung-long/02-khung-long-la-gi` | Big dinosaurs (3) · Small dinosaurs (2) · Not dinosaurs (3) | 3 giỏ, 8 thẻ | ảnh bộ xương câu q4; **ảnh mới** hoá thạch khủng long nhỏ; thằn lằn `w3_lizard` | lệch bảng rà 2·2·3: giữ thẻ ba sừng trong giỏ "to" (đổi tên giỏ "Giant" thành "Big" theo ý chính một; khoá `tray_triceratops` được năm chỗ trỏ); bỏ nhóm sừng hoặc giáp, thẻ phiến sừng, bọc giáp (PM chốt qua đêm, Duy xem lại); đổi hai nhãn bỏ chữ "nhỏ" |
| #2 `khung-long/03-hoa-thach-ke-chuyen-khung-long` | Fossils (5) · Not fossils (3) | 2 giỏ, 8 thẻ | ô Học `explore_bones` (`t_rex` bài một); mèo `w3_cat` bài hai | bỏ thẻ răng trong đá; `alt` ba thẻ bỏ chữ "fossil" · "hoá thạch" (SK-054) |
| #2 `khung-long/04-khung-long-an-gi-song-ra-sao` | Plant-eaters (5) · Meat-eaters (3) | 2 giỏ, 8 thẻ | ô Học `explore_plants`; `t_rex` bài một (`explore_meat` đã bốn chỗ) | bỏ thẻ ba chiếc sừng, dấu chân cả đàn; `done` mới |
| #3 `ho-hap/01-vi-sao-ta-phai-tho` | Breathes (5) · Does not breathe (3) | 2 giỏ, 8 thẻ | ô Học `explore_in_out`; hòn cuội `w1_stone` | bỏ thẻ con trâu; `done` mới; hòn cuội và vỏ ốc cùng trên cát, nhờ tester xem có giống thẻ không (dự phòng: cốc nước `w1_water`) |
| #1 `be-mat-trai-dat/04-nui-lua` | From volcanoes (4) · Not from volcanoes (3) | 2 giỏ, **7 thẻ** | ô Học `explore_magma` (sơ đồ); ảnh làng quê câu w1 (`ben-trong-trai-dat/w2`) | không bỏ thẻ; `done` mới; **ngoại lệ**: nhãn VI "Miệng núi lửa trên đảo" có chữ "núi lửa" (tên VI duy nhất của crater, gợi ý q6 dùng đúng chữ này), PM xem |
| #6 `da-va-dat/05-da-nao-tham-nuoc` | Permeable (5) · Impermeable (3) | 2 giỏ, 8 thẻ | **hai hình vẽ mới** bộ "Bàn tay thử đá" (mặt cắt trong đá) | bỏ thẻ giọt nước trên đá phấn; ô Học và ảnh mẫu đá không dùng được (ba chỗ, hoặc là lựa chọn câu q3); `done` mới |
| #5 `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet` | Makes slides likely (5) · Holds the soil (3) | 2 giỏ, 8 thẻ | ô Học `explore_where`; hình vẽ thẻ thưởng `vetiver_roots` | bỏ thẻ thung lũng dốc; `done` mới; giỏ "Giữ đất lại" dùng hình thẻ thưởng (bé gặp trước khi nhận thẻ), PM xem |

- **Bài 7–8 thẻ:** sáu bài tám thẻ, `be-mat-trai-dat/04` bảy thẻ (kệ ba hàng).
- **Ảnh mới (ba; brief đủ ở bài; CC0, phạm vi công cộng, CC BY; không AI):** giỏ "Small dinosaurs" `khung-long/02` (`tray_small`: ảnh bộ xương hoá thạch khủng long nhỏ trong phiến đá, loại ảnh CC BY-SA; không dùng ảnh gà mái); hai giỏ `da-va-dat/05` (`tray_permeable`, `tray_impermeable`: designer vẽ, mặt cắt sa thạch có khe giữa hạt, đá cẩm thạch tinh thể khít chặt).
- **Brief gốc chuyển chỗ trong bài** (ảnh, nhãn, chữ Quiz không đổi; designer trỏ mục chọn ảnh mới về đúng ảnh cũ): `khung-long/02` `tray_stegosaurus` → `q3_stegosaurus`.
- **Mục chọn ảnh phải giữ** (bài khác trỏ thẳng "ở bài …" hay "`<bài>/<khoá>`"): `khung-long/khung-long-la-gi` `tray.tray_stegosaurus` (*Khủng long* bài một, khung hai hình ghép `explore_dinosaurs`). Mục không còn chỗ trỏ (designer bỏ được; đã grep toàn `content/`): `khung-long-la-gi` `tray.tray_armoured`; `hoa-thach-ke-chuyen-khung-long` `tray.tray_rock_tooth`; `khung-long-an-gi-song-ra-sao` `tray.tray_horns`, `tray.tray_herd_tracks`; `ho-hap/vi-sao-ta-phai-tho` `tray.tray_buffalo`; `da-va-dat/da-nao-tham-nuoc` `tray.tray_drop_chalk`; `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` `tray.tray_valley`. Các khoá thẻ còn được trỏ từ bài khác (`tray_triceratops`, `tray_rock_print`, `tray_rock_bone`, `tray_rock_egg`, `tray_rock_nest`, `tray_sparrow`, `tray_shrimp`, `tray_egret`, `tray_shell`, `tray_dark_rock`, `tray_red_soil`, `tray_shore_rocks`, `tray_hill_rain`, `tray_loose_soil`, `tray_flat_teeth`, `tray_pencil_teeth`, `tray_sharp_tooth`) đều giữ làm thẻ.
- **Đổi nhãn, chạy lại `tts`:** `khung-long/02` "Khủng long cỡ con gà" (VI), "Feathered dinosaur" · "Khủng long có lông vũ". `alt` đổi (chạy `tts` nếu `alt` có tiếng): `khung-long/03` `tray_rock_egg`, `tray_rock_bone`, `tray_rock_nest`; `khung-long/04` giỏ `tray_plants` (rút gọn). `prompt`, `start`, `feedback` mới ở cả bảy bài; `done` mới ở năm bài (`khung-long/04`, `ho-hap/01`, `be-mat-trai-dat/04`, `da-va-dat/05`, `thoi-tiet/05`), giữ chữ `balanced` cũ ở `khung-long/02`, `/03` (chỉ đổi khoá).
- **Số chỗ mỗi ảnh:** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh đã quá ba từ trước (không do giỏ), ghi ở bảng từng bài, chuyển SK-077: `khung-long/02` `tray_mammoth` (4); `khung-long/04` `explore_meat` (4); `be-mat-trai-dat/04` `q4_slope` (4).
- **Tên giỏ dài:** "Không phải khủng long" hai mươi mốt ký tự (`khung-long/02`, hơn trần designer một ký tự; giữ đúng tên ô Học), nhờ designer xem hai dòng trên giỏ 110.
- **`_topic.md`:** *Khủng long* (note `big_old_animal_is_dinosaur`, `dinosaurs_all_alike`, `fossil_is_old_bone`, `all_dinosaurs_ate_meat`; dòng Chơi bài hai, ba, bốn trong bảng kế hoạch; luật "món trong một nhóm"; mục "Phần Chơi" thêm đoạn SK-079; bảng hình dùng chung `t_rex`, `w3_lizard`, `w3_cat` mới, `tray_stegosaurus`); *Hô hấp* (note `fish_do_not_breathe`, dòng Chơi bài một, mục "Phần Chơi"); *Bề mặt Trái Đất* (note `volcanoes_far_away`, dòng Chơi bài bốn, mục "Chơi"); *Đá và đất* (note `rocks_never_soak_water`, mục "Phần Chơi: mặc định"); *Thời tiết* (note `trees_make_hills_slide`, dòng Chơi bài năm, mục "Phần Chơi"). Chỉ sửa dòng của bài lượt này; dòng của `be-mat-trai-dat/02`, `thoi-tiet/03` không đụng.

**Ý của bẫy cũ và Quiz:** cả bảy bài không cần câu mới. Bẫy cũ của cả bảy bài thành giỏ thật, nên ý vẫn còn trong trò chơi. Thẻ bỏ không mang ý riêng: nhóm "Có sừng hoặc giáp" (`khung-long/02`; sừng và giáp có ở ô "Cách tự vệ" bài bốn), dấu chân cả đàn (`khung-long/04`, ý đàn ở câu q4), ba chiếc sừng (`khung-long/04`, ví dụ ô "Cách tự vệ", mô hình ở câu q5), răng trong đá (`khung-long/03`, ô "Xương và răng"), con trâu, thung lũng dốc, giọt nước trên đá phấn (cùng loại với thẻ còn lại).

**Còn chưa chắc:** (1) `khung-long/02` lệch bảng rà (3·2·3 thay 2·2·3) và tên giỏ "Big" thay "Giant"; [CẦN KIỂM] kích thước khủng long ba sừng. (2) Ảnh giỏ cùng đề tài với thẻ dù khác hình: `khung-long/04` giỏ hộp sọ răng bút chì và thẻ răng bút chì; `khung-long/03` giỏ bộ xương bạo chúa và thẻ xương đùi; `ho-hap/01` hòn cuội và vỏ ốc. (3) Hai ngoại lệ nhãn (`be-mat-trai-dat/04` "Miệng núi lửa", `khung-long/02` tên có "khủng long"). (4) `thoi-tiet/05` giỏ dùng hình thẻ thưởng. (5) "Dùng lại hình `vetiver_roots`" (khoá thẻ thưởng) và "Dùng lại hình `q4`" (khoá câu hỏi) nhờ tester xem `images check` theo được. (6) [CẦN KIỂM] mới: kích thước loài trong hai tranh khủng long nhỏ, khe rỗng sa thạch và tinh thể đá cẩm thạch (hai hình vẽ giỏ), "Living things breathe" (giản lược).

**Còn lại (a) pilot: 2 bài**, đều chia giỏ lại (*): #1 `be-mat-trai-dat/02`, #5 `thoi-tiet-va-thien-tai/03` (chờ phiên sửa brief xong).

**Sửa theo tester 29/11** *(content-editor, nháp AI; PM chọn phương án (2) của mục "Mục chọn ảnh phải giữ": trỏ lại các chỗ dùng lại về khoá còn trong bài)*. Ba mươi sáu dòng `image.brief` "Dùng lại hình …" đã trỏ về khoá còn dùng; không đổi ảnh, không đổi chữ câu hỏi. Mỗi ảnh một nơi giữ brief đầy đủ:

| Khoá đã bỏ | Nơi giữ brief đầy đủ | Số dòng đã trỏ lại |
| --- | --- | --- |
| `tray_mountain` | `q1_mountain` ở `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đã có từ lượt 1) | 11: `be-mat-trai-dat/03`; `da-va-dat/01`; `dai-duong/01` (hai); `he-mat-troi/03`; `thoi-tiet-va-thien-tai/02` (dòng này tester chưa liệt kê), `/03` (hai), `/04`, `/05` (hai) |
| `tray_island` | `q3_island` ở `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đã có) | 4: `be-mat-trai-dat/02` (hai); `dai-duong/01`; `thoi-tiet-va-thien-tai/05` |
| `tray_forest` | **mới:** `w1_forest` ở `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (brief gốc lấy lại từ `content/.build/images`, thêm tên ảnh đã chọn) | 11 + chỗ giữ: `thoi-tiet-va-thien-tai/03`, `/05` (hai); Explorer `noi-song-tren-trai-dat/01`, `/02`, `/03`, `sinh-vat-song-o-dau/04` (bốn), `/06` |
| `tray_white_cloud` | `q1_white` ở `thoi-tiet-va-thien-tai/giong-sam-va-set` (đã có) | 1: `he-mat-troi/04` |
| `tray_butterfly` | **mới:** `q1_butterfly` ở `nao-bo-va-giac-quan/giac-quan-cua-con-vat` (brief viết lại theo mục chọn ảnh và `alt`; không có bản cũ trong `.build`) | 2 + chỗ giữ: `nao-bo-va-giac-quan/04` q5; `ho-hap/04` giỏ "Tiny holes" |
| `tray_rainbow` | **mới:** `q1_rainbow` ở Explorer `co-the-cua-em/nhin-ngui-va-nghe` (lựa chọn Quiz, không phải món kệ: kệ *Cơ thể của em* còn là khay, món cầu vồng là bẫy, sẽ bỏ khi đổi giỏ) | 3 + chỗ giữ: `co-the-cua-em/04`, `/05` món kệ; `bau-troi-ngay-va-dem/06` q1 |
| `tray_carp` (Explorer `noi-song-tren-trai-dat/05`) | `explore_fish` ở `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` | 1: `dai-duong/07` |

- **Việc designer:** trỏ mục chọn ảnh của ba nơi giữ mới về đúng ảnh cũ: `thoi-tiet-va-thien-tai/lu-lut-va-han-han` `w1.w1_forest` (nay `same_as` `tray_forest` của bài một *Bề mặt Trái Đất*), `nao-bo-va-giac-quan/giac-quan-cua-con-vat` `q1.q1_butterfly` (nay `same_as` `tray.tray_butterfly` bài ba); `co-the-cua-em/nhin-ngui-va-nghe` `q1.q1_rainbow` đã là bản chép đầy đủ. Sau đó các mục `same_as` khác (Discoverer) trỏ về nơi giữ mới, và bỏ được `tray.tray_island`, `tray.tray_mountain`, `tray.tray_forest`, `tray.tray_butterfly`, `tray.tray_rainbow`, `tray.tray_white_cloud` khi `images check` không còn chỗ trỏ. Mục Explorer là bản chép, không phải đổi.
- **Ba câu `feedback` lộ tên giỏ (viết lại, chạy lại `tts`):** `thoi-tiet-va-thien-tai/02` thẻ mây đen kéo tới "Look closely. Is anything falling or flashing yet?" · "Em nhìn kỹ nhé. Đã có gì rơi xuống hay loé sáng chưa?" (tám từ; câu cũ "…before a storm" lộ "Storm cloud"); `ho-hap/04` thẻ giun "It has no lungs or gills. Look at its body." · "Giun không có phổi, cũng không có mang. Em nhìn thân giun nhé." (mười từ; câu cũ "stays wet" · "ẩm" lộ "Wet skin" · "Da ẩm"). Explorer xem SK-071 "Lô bước 2", dòng "Sửa theo tester 29/11".
- **Còn chưa chắc:** brief bướm và cầu vồng viết lại từ mục chọn ảnh (không có bản gốc để chép nguyên văn); xref `q2_gills`, `q2_fins`, `tray_steps`… trong `xref.log` không thuộc lượt này.

### Lượt 4: hai bài (a) pilot cuối, chia giỏ lại (#1, #5; content-editor 29/11)

> **Nháp do AI soạn (content-editor), chưa duyệt.** Chế độ auto, PM điều phối. Cách làm như lượt 1–3 và ba bài học của tester (lượt 3). Nhóm `limit` cũ của cả hai bài là misconception hay ý chính, nên thành giỏ thật (PM chốt qua đêm, Duy xem lại). Không bỏ thẻ nào, nên không có khoá món nào mất; khoá nhóm cũ không có hình, đã grep toàn `content/` không chỗ nào trỏ. Không sửa ý chính, Học, `fact`, Quiz.

| Bài | Giỏ (số thẻ) | Tổng | Ảnh giỏ | Ghi chú |
| --- | --- | --- | --- | --- |
| #1 `be-mat-trai-dat/02-cac-chau-luc-va-dai-duong` | Continents · Châu lục (3) · Oceans · Đại dương (3) · Countries · Quốc gia (2) | 3 giỏ, 8 thẻ | ô Học `explore_more_continents`, `explore_more_oceans`; **ảnh mới** hàng cột cờ nhiều nước (`tray_countries`) | đúng bảng rà 3·3·2; nhóm "châu lục của mình" và "châu lục khác" gộp; hai lá cờ (bẫy cũ) thành thẻ giỏ "Quốc gia" (`continent_is_country`); nhãn EN "Pacific Ocean", "Atlantic Ocean" → "The Pacific", "The Atlantic"; **ngoại lệ, PM xem:** "Arctic Ocean" giữ đủ tên ("the Arctic" là cả vùng, có đất), nhãn VI tên riêng có "Châu", "Dương"; `done` giữ chữ `balanced` |
| #5 `thoi-tiet-va-thien-tai/03-mua-mua-bao` | Makes it stronger · Giúp bão mạnh lên (5) · Makes it weaker · Làm bão yếu đi (3) | 2 giỏ, 8 thẻ | hàng dừa trong gió bão (`q3_wind`, ảnh); ô Học `explore_land` (hình vẽ) | đúng bảng rà 2 giỏ 5·3; ba nhóm `required` cũ gộp; nhóm `limit` (ý chính ba) thành giỏ; nhãn thẻ giữ; `done` mới |

- **Bài 7–8 thẻ:** cả hai bài tám thẻ (kệ ba hàng).
- **Ảnh mới (một; brief đủ ở bài; CC0, phạm vi công cộng, CC BY; không AI):** giỏ "Countries" `be-mat-trai-dat/02` (`tray_countries`: hàng cột cờ nhiều nước bay trên trời xanh, không có cờ Việt Nam, Nhật Bản, chỉ cờ quốc gia thành viên Liên Hợp Quốc, không cờ vùng tranh chấp). [CẦN KIỂM] người chọn ảnh kiểm từng lá cờ; PM hoặc Duy duyệt (ảnh cờ có thể nhạy cảm). Phương án dự phòng nếu PM thấy rủi ro: giỏ "Quốc gia" không có ảnh riêng thì không được (luật `sort_image_required`); có thể dùng ảnh một cột cờ trơn không cờ, hoặc ảnh cổng biên giới chung chung, PM chọn.
- **Ảnh giỏ không lấy ô Học** (đã ba chỗ trở lên hoặc trùng thẻ): `be-mat-trai-dat/02` ô `explore_continents` (bốn chỗ), `explore_oceans` (ba chỗ), `explore_vietnam` (bản đồ duy nhất cần duyệt pháp lý, gợi thẳng thẻ cờ Việt Nam); `thoi-tiet/03` ô "Biển ấm" (`q1_storm` trùng thẻ mây xoáy tròn), "Bão" (ba chỗ), "Mắt bão" (bốn chỗ).
- **Brief chuyển chỗ:** không trong hai bài này. Kèm theo (sửa `image_reuse_target_missing`, ghi ở SK-071 "Lô bước 2"): `thoi-tiet-va-thien-tai/01` thẻ `q2_clouds` nay giữ brief đầy đủ của hình vẽ mây đen (trước trỏ `tray_dark` của bài ba bản cũ), hình câu q3 trỏ `q2_clouds`; designer chuyển mục `own` `tray.tray_dark` của `mua-mua-bao.json` sang `q2.q2_clouds` của `nang-mua-gio-may.json`. Cùng lượt: `da-va-dat/08` `w1_honey` giữ brief mật ong (món `tray_honey` bài bảy đã bỏ), `da-va-dat/10` `q2_leaves` trỏ `explore_dead` của Explorer *Sinh vật sống ở đâu* bài ba (món `tray_dry_leaf` bài bảy đã bỏ); `da-va-dat/07` dòng `>` ghi theo.
- **Mục chọn ảnh phải giữ:** không thêm. Mục không còn chỗ trỏ (designer bỏ được): không có (cả tám món mỗi bài đều còn là thẻ).
- **Đổi nhãn, chạy lại `tts`:** `be-mat-trai-dat/02` "The Pacific", "The Atlantic" (EN). `prompt`, `start`, `feedback` (tám câu mỗi bài) mới ở cả hai bài; `done` mới ở `thoi-tiet/03` ("Great! Warm seas feed typhoons. Land and cold seas weaken them." · "Tuyệt! Biển ấm nuôi bão lớn. Đất liền và biển lạnh làm bão yếu đi."); `be-mat-trai-dat/02` giữ chữ `balanced` (chỉ đổi khoá).
- **Số chỗ mỗi ảnh:** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh đã quá ba từ trước (không do giỏ), ghi ở bảng từng bài, chuyển SK-077: `be-mat-trai-dat/02` `tray_asia` (4), `tray_vietnam` (4), `tray_pacific` (5), `explore_continents` (4); `thoi-tiet/03` `q1_storm` (4), `explore_eye` (4).
- **`_topic.md`:** *Bề mặt Trái Đất* (note `continent_is_country`, dòng Chơi bài hai trong bảng kế hoạch, mục "Chơi"); *Thời tiết* (dòng Chơi bài ba trong bảng kế hoạch, Quy ước hình mục hai, bảng hình dùng chung dòng `tray_dark`).

**Ý của bẫy cũ và Quiz:** cả hai bài không cần câu mới. Bẫy cũ thành giỏ thật: `be-mat-trai-dat/02` hai lá cờ (q6 gắn `continent_is_country`, q4 so lồng nhau); `thoi-tiet/03` núi cao, biển băng giá, sa mạc khô (ý chính ba; q1 núi, q4 vùng núi).

**Còn chưa chắc:** (1) `be-mat-trai-dat/02` nhãn tên riêng còn chữ của tên giỏ ("Arctic Ocean"; VI "Châu…", "…Dương"): ba thẻ đại dương ở chế độ Tiếng Việt và thẻ Bắc Băng Dương ở EN ghép được bằng chữ; thử thách thật nằm ở hai lá cờ và châu Á (bé dễ đặt châu Á vào "Quốc gia"). (2) Ảnh mới hàng cờ cần duyệt. (3) Giỏ "Đại dương" (băng trôi) và thẻ Bắc Băng Dương (gấu trắng trên băng) cùng có băng; giỏ "Làm bão yếu đi" (đồi xanh vẽ) và thẻ núi cao cùng đề tài. (4) `thoi-tiet/03` giỏ EN "Makes it …": "it" dựa vào câu `prompt`; nếu tester thấy khó hiểu khi nghe tên giỏ đứng riêng, đổi thành "Typhoon grows" · "Bão mạnh lên" / "Typhoon fades" · "Bão yếu đi". (5) `[CẦN KIỂM]` mới: dưới băng châu Nam Cực là đất đá; biển lạnh làm bão yếu đi; mây trên biển lấy hơi nước từ biển ấm.

**Còn lại (a) pilot: 0 bài.** 25/25 bài (a) của pilot #1–#6 đã có giỏ (chờ tester `validate`, `images check`, `tts`, `build`, `check-pack`).

- **Sửa `image_reuse_target_missing` cuối, 29/11** (content-editor): `khung-long/01` dòng 178, ô Học `explore_dinosaurs` khung hai trỏ `khung-long/khung-long-la-gi/q3_stegosaurus` (trước `khung-long-la-gi/tray_stegosaurus`, món đã bỏ, brief gốc chuyển ở lượt 3). Ảnh không đổi. Chưa chạy lại `validate`; ghi chú hoạ sĩ dòng 802 và `_topic.md` dòng 290 vẫn ghi `tray_stegosaurus` (không sửa theo phạm vi việc).

## Kết quả ios-dev mục B (29/11)

> ios-dev làm qua đêm (chế độ auto, PM điều phối). Chỗ ghi "ios-dev chốt qua đêm" là chỗ nhỏ chốt theo spec designer, Duy xem lại. Engine không đổi (`sortIntoGroups`, vector 27 ca); `rules.discoverer` không có `play_mode` nên Discoverer luôn là chế độ cả giỏ cùng lúc (`SortStep`).

**Đã làm (`apps/ios`)**
- `SortStep` tách theo `ageGroup` (Explorer không đổi): Discoverer có header 56 với chip "+10 XP" (`xp_game_complete` của `rules`, `stamp` một lần khi xong), hàng lời cao cố định (linh vật 52 đung đưa, dừng khi đang hiện `feedback` và khi xong · bong bóng bo 10/10/10/3, EN 16 đậm + VI 14 ở "Cả hai" · nút loa 56); giỏ 110 × 210 bo 10, vành `<màu>_deep` 8, ảnh giỏ trên giấy, nhãn hai thứ tiếng ở "Cả hai" (EN Phudu 15, VI 12), một thứ tiếng thì Phudu 16; đĩa 40 nhô 8 trên miệng; kệ luôn 3 cột (iPad 4), thẻ bo 10 có ảnh và tên một thứ tiếng (Cả hai và English: EN; Tiếng Việt: VI); xem to có hàng giỏ mini nhãn hai thứ tiếng; thẻ nổi khi kéo mang cả tên.
- Giọng (B4.1 Discoverer): tự đọc khi mở như trước (`prompt` rồi `messages.start`); đúng: tên giỏ; xong: tên giỏ rồi `messages.done`; xem to: tên thẻ; nhấc: không đọc. **Sai: `feedback` chỉ in, không tự đọc**; nút loa đổi nền vàng hoè, `pop` mỗi lần sai, nhãn VoiceOver "Nghe gợi ý" (ngoài ra "Nghe lại lời nhắn"); bấm mới đọc. VoiceOver vẫn nghe `feedback` qua thông báo (ngoại lệ designer §6).
- VoiceOver (giữ SK-071): thẻ có action "Xếp vào <giỏ>" cho từng giỏ, giỏ mini nhãn "Put in …"; nhãn thẻ chỉ là tên (UI test kiểm nhãn "Heart beating" không chứa tên giỏ nào); chip XP nhãn "Xong phần Chơi được 10 XP". Tiêu chí VoiceOver để [ ] chờ kiểm bằng VoiceOver thật.
- Sai hai lần → giỏ đúng sáng (`max_tries` discoverer 2, luật sáng SK-071 QĐ 10, không đổi); thẻ trong giỏ không bỏ ra được; Reduce Motion: không lượt hiện, không bay/trượt/`pop`, linh vật không đung đưa.
- `DiscovererSortLayout` (thuần, có unit test): cỡ canvas là cỡ lớn nhất, co theo chiều cao trang. *ios-dev chốt qua đêm, Duy xem lại:* canvas 844 không tính thanh trạng thái và vạch home; trang iPhone 16 thật chỉ cao 719 pt, nên 8 thẻ không vừa ở cỡ canvas (cần 790). Thứ tự co: ô kệ (118 → tối thiểu 100), rồi giỏ (210 → tối thiểu 186), rồi hàng lời (112 → tối thiểu 100). iPhone 16, 8 thẻ: ô 100 (ảnh 50), giỏ 193, hàng lời 112, vừa một màn, kéo chế độ "ngay". 4–6 thẻ giữ cỡ canvas (ô 140, giỏ 210). Nhỏ hơn mức tối thiểu thì trang cuộn và kéo phải giữ (SK-073). iPad: 4 cột, giỏ 280 (ngang co tới 260), ô 150 (ngang tới 130), hàng lời không co.
- Bài thử `apps/ios/TestContent/discoverer/fixture-discoverer-sort` (3 giỏ × 8 thẻ): chữ giỏ, thẻ, `feedback`, `start`, `done` lấy từ `content/discoverer/nao-bo-va-giac-quan/01`; hai thẻ "Run", "Blink" là thẻ nháp 8 thẻ của designer (dữ liệu test, không phải nội dung); quiz 2 câu.
- Chuỗi giao diện mới (EN + VI): `lesson.play.listen_hint` "Listen to the hint" · "Nghe gợi ý", `lesson.play.listen_again` "Listen again" · "Nghe lại lời nhắn", `lesson.play.xp_chip_a11y` "Finish the game to get %lld XP" · "Xong phần Chơi được %lld XP".
- Việc kèm: `UIVoiceStringsTests` bỏ hai danh sách tạm (`rewrittenInStep2`, `awaitingClips`), kiểm khớp từng chữ toàn bộ `content/ui-voice/strings.json` với catalog, và bốn khoá gợi ý khay không còn ở cả hai file. UI test `testLessonsWithoutPlayGoFromLearnToQuiz` đổi bài Explorer không Chơi từ `cay-quanh-em/01` sang `thoi-tiet-va-cac-mua/05` (`muoi-hai-thang`, chờ `arrange_board/cycle` SK-080); giữ `song-ho/01` cho Discoverer.

**Chạy thử (iPhone 16, một máy, Xcode 16.3)**
- Lượt gộp: unit **558/558** pass (549 cũ + 9 `DiscovererSortTests`); UI **5/7** pass: `SK071SortUITests` 2/2 (Explorer không vỡ), `SK071RealLessonUITests.testPlayOnRealLesson`, `testLessonsWithoutPlayGoFromLearnToQuiz` (bài mới), `SK079…testDragWithMotion` pass; `SK079…testDiscovererBaskets` và `testOneLanguageShots` đỏ cùng một lỗi của app: đo chiều cao trang trừ vùng an toàn hai lần (626 thay 719) nên tưởng không vừa và co sai.
- Sửa đo chiều cao, chạy lại riêng hai test đỏ một lần: `testOneLanguageShots` pass; `testDiscovererBaskets` chạy hết mọi bước (vừa một màn, kéo "ngay", 8 thẻ trên màn, vùng chạm, sai → `feedback` in + loa "Listen to the hint", sai lần 2 → giỏ `tray_auto` sáng, đúng → vào giỏ, đĩa không kéo ra được, xếp hết → câu khen + mũi tên, Quiz, Tổng kết, Thưởng) và đỏ ở **dòng cuối do kỳ vọng của test sai**: test chờ +50 nhưng bài thử chỉ có 2 câu nên không tính `xp_lesson_complete` (cần đủ 6 câu, `scoreLesson`); màn Thưởng hiện **+30 = 2 × 10 + `xp_game_complete` 10 một lần**, đúng tiêu chí. Đã sửa kỳ vọng thành +30, **chưa chạy lại** (đúng luật một lần).
- Sau lượt chạy đổi thêm một chỗ nhìn: giỏ mini trong xem to, vùng nhãn "Cả hai" 58 → 64 (ảnh chụp thấy "THINK AND REME…" bị cắt). Build qua, **chưa chụp lại**.
- Ảnh (iPhone 16): bắt đầu, xem to, sai + gợi ý, sai lần 2 giỏ sáng, xong, kéo có chuyển động, English, Tiếng Việt. Chưa kiểm: iPhone 16e, Pro Max, iPad (chỉ unit test `DiscovererSortLayout`), VoiceOver thật.

**Còn mở**
- **Chạy lại trên gói thật** sau khi tester/dev build gói có lô giỏ (lượt 1–3): `SK079DiscovererSortUITests` (đổi `-SKContentFolder` sang bài thật, ví dụ `nao-bo-va-giac-quan/01`), nghe thật nút loa gợi ý, ảnh giỏ thật, tên giỏ dài nhất "Không phải khủng long" (21 ký tự) trên giỏ 110.
- Gợi ý lần đầu (`hint.first.sort` "Look at the basket. Tap a picture that fits.") viết cho chế độ từng giỏ một của Explorer; Discoverer ba giỏ cũng dùng câu này. Đề xuất content-editor viết câu riêng cho Discoverer (hoặc tắt gợi ý ở Discoverer); app chưa đổi.
- Tự đọc khi mở: app giữ `prompt` rồi `messages.start` như Explorer; spec bảng trạng thái chỉ ghi `messages.start`. *ios-dev chốt qua đêm, Duy xem lại* (đổi một dòng ở `LessonSpeech.autoplayUtterance` nếu Duy muốn bỏ `prompt`).
- Cỡ chip XP: dùng `typography.number` (Phudu 18) thay 17 của canvas để không thêm cỡ chữ lẻ.

### Lượt gói thật (ios-dev 29/11, đêm)

Gói `63dac8bca3f4` (Discoverer 25 bài có giỏ), iPhone 16 `3E0435D8-…`, một lượt gộp unit + UI (06:12–07:52), log `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/run1.log`, ảnh `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/shots/pack-d01…d04-*`.
- **Câu gợi ý riêng:** `lesson.play.hint.first.sort_discoverer`, `lesson.play.hint.again.sort_discoverer` vào `Localizable.xcstrings`, EN/VI chép bằng máy từ `content/ui-voice/strings.json` (trùng từng ký tự; `UIVoiceStringsTests` pass, thêm hai khoá vào `everyKeyTheScreensReadHasWords`). `SortAppLine.hintKey(_:discoverer:)`; màn giỏ Discoverer (`SortStep`, nhánh `isDiscoverer`) in và đọc hai khoá này, Explorer giữ `….sort`. Lúc phát giữ như cũ (*ios-dev chốt qua đêm, Duy xem lại*): `first` lần đầu vào màn giỏ; `again` khi đóng xem to lần thứ ba mà chưa xếp được thẻ nào (luật `PlayHintState` sẵn có, không thêm hẹn giờ). Bàn tay gợi ý chỉ chạm thẻ đầu (phương án dự phòng của content-editor), chưa lướt hàng giỏ mini.
- **UI test bài thật** `SK071PackPlayThroughUITests`: `testDiscovererRealBasketsToReward` (`nao-bo-va-giac-quan/01`, `nao-dieu-khien-co-the`): ba giỏ mở cùng lúc, chip "+10 XP", xếp hết 6 thẻ qua xem to, mũi tên sang Quiz, `lesson.play.completed` = true, Quiz đúng hết, Thưởng **+90 = 6 × 10 + 20 + `xp_game_complete` 10 một lần** (đọc luật từ manifest) — pass. `testDiscovererBasketsHintLines`: bong bóng `lesson.play.hint` hiện chữ `first.sort_discoverer` (không phải câu Explorer), ba lần mở/đóng xem to → chữ `again.sort_discoverer` — pass. `SK079DiscovererSortUITests` (bài thử) 3/3 pass, Thưởng +30 như kỳ vọng đã sửa; không chuyển sang bài thật vì test trên đã phủ bài thật.
- **Tổng lượt:** UI 67 pass · 0 đỏ · 12 bỏ qua; unit 556/558 → hai test đỏ do kỳ vọng theo gói cũ (`PlayPackTests`, `PackVoiceTests`; bài mẫu `be-mat-trai-dat/01` nay có giỏ), sửa và chạy lại riêng hai test một lần: pass. Các UI test chơi bài mẫu (`LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `SyncUITests`) đi qua giỏ bằng `A2Lesson.learnThroughPlay`; XP kỳ vọng cộng `xp_game_complete` khi bài có giỏ. Simulator đã tắt.
- **Ảnh thiếu:** `nao-dieu-khien-co-the` thiếu cả 3 ảnh giỏ: giỏ vẽ ô giấy giữ chỗ (khung giấy + hình tròn), nhãn chữ vẫn đủ, không crash, kéo và chạm bình thường.
- **Còn mở (cho designer, content-editor, PM):** cả hai câu gợi ý **bị cắt "…"** trong hàng lời cao cố định ở "Cả hai" trên iPhone 16 (EN 2 dòng, VI 2 dòng; `first` 21 từ EN, `again` 15 từ), dù giọng đọc và VoiceOver đủ câu (`pack-d03-hint-first`, `pack-d04-hint-again`). App chưa đổi vì cần chọn: (1) content-editor rút câu (khoảng 10 từ EN mỗi câu gợi ý); (2) designer cho hàng lời cao lên khi đang hiện gợi ý (giỏ dịch một lần lúc mở màn); (3) gợi ý ở "Cả hai" chỉ in EN, VI chỉ đọc. Chưa kiểm: iPhone 16e, 16 Pro Max, iPad, VoiceOver thật, nghe thật clip `ui-voice` của hai khoá mới (`content/.build/ui-voice/manifest.json` đã có hai khoá, app nhúng khi build; test không kiểm tiếng).

## Câu gợi ý Chơi Discoverer (content-editor 29/11)

*(Nháp AI, PM chốt qua đêm, Duy xem lại.)* Trả lời "Còn mở" thứ hai của ios-dev mục B. Hai câu Explorer `hint.first.sort`, `hint.again.sort` giữ nguyên cho chế độ từng giỏ một. Discoverer có ba giỏ mở cùng lúc, nhãn chữ, chạm thẻ để xem to rồi chạm giỏ mini, hoặc kéo thẻ vào giỏ (spec designer mục trạng thái), nên cần câu riêng. Chuỗi chung của app, không phải trường của bài. Content-editor không sửa `content/ui-voice/strings.json` lượt này: **ios-dev** chép đúng từng ký tự vào `Localizable.xcstrings`, **phiên chính hoặc dev** chép vào `strings.json` (`ticket: SK-079`) và chạy `ui-voice build`.

| Khoá | EN | VI | Từ EN |
| --- | --- | --- | --- |
| `lesson.play.hint.first.sort_discoverer` | Tap a picture to see it up close. Then tap the basket where it belongs. You can also drag it there. | Em chạm vào một hình để xem to hơn. Rồi em chạm vào giỏ hợp với hình đó. Em cũng có thể kéo hình vào giỏ. | 8 + 7 + 6 |
| `lesson.play.hint.again.sort_discoverer` | Your turn! Read the names on the baskets. Tap a picture, then tap its basket. | Đến lượt em rồi! Em đọc tên trên các giỏ nhé. Rồi chạm một hình, và chạm vào giỏ của nó. | 2 + 6 + 7 |

- `first` theo đúng thứ tự thao tác trên màn: chạm thẻ (mở xem to), chạm giỏ (giỏ mini trong xem to hoặc giỏ lớn), cách thứ hai là kéo. Giữ cách nói của câu gợi ý khay Discoverer cũ (SK-059, SK-073: "xem to hơn", "Em cũng có thể kéo hình vào…"), bé bảy tới chín tuổi đã quen.
- `again` mở bằng câu ngắn như `again.sort` của Explorer, rồi nhắc **đọc tên giỏ**: Discoverer có nhãn chữ, ba giỏ cùng mở, nên việc bé hay bỏ qua là so tên ba giỏ. Không nhắc kéo để câu ngắn.
- Không câu nào lộ đáp án hay nói "đúng/sai". Mỗi câu dưới mười từ EN (giới hạn Discoverer); câu VI ngắn, không ký hiệu, đọc TTS xuôi.
- **Bàn tay gợi ý (đề xuất ios-dev, designer):** `first` nói kéo nên bàn tay được diễn kéo (SK-073 nghiệm thu PM 27/11). Ba giỏ cùng mở thì bàn tay chỉ một giỏ cụ thể là lộ đáp án; đề xuất bàn tay chạm một thẻ (mở xem to) rồi lướt qua hàng giỏ mini, **không dừng ở giỏ nào**, không xếp hộ. Nếu khó dựng, bàn tay chỉ chạm thẻ.
- **Lúc phát:** `first` như `hint.first.sort` hiện tại (lần đầu vào màn giỏ Discoverer); `again` khi bé chưa xếp được thẻ nào sau một khoảng không chạm, ios-dev chọn số giây (như `again.sort`). Hai câu theo luật Discoverer B4.1: có nút loa, ios-dev giữ cách tự đọc đang dùng cho câu gợi ý.
- **Lựa chọn "tắt gợi ý ở Discoverer"** (ios-dev nêu): không chọn, vì đây là lần đầu bé Discoverer gặp màn giỏ (trước đó chỉ có khay), cần một câu chỉ cách xem to và kéo.

## Câu gợi ý trong hàng lời: đo và spec (designer 29/11)

> Chế độ auto, PM điều phối. Trả lời Quyết định "Duy 29/11 sáng" mục 3. Số đo bằng CoreText với font Be Vietnam Pro của app (`apps/ios/ScienceKids/Resources/Fonts`), bề rộng chữ lấy từ code `DiscovererPlayMessageRow`. Kết luận: **hướng (2) không vừa ở 7–8 thẻ, chọn hướng (3) cho mọi số thẻ, kèm nâng hàng lời cố định từ 112 lên 118.** Không có gì chuyển động thêm.

**1. Số đo (iPhone 16, trang 719 pt)**
- Bề rộng chữ trong bong bóng: nội dung 353, trừ linh vật 52, loa 56, hai khe 6, đệm 12 hai bên, còn **209**. (iPhone 16e: 206, Pro Max: 256, iPad: ≈ 400.)
- Cao một dòng thật: EN 16 đậm **20,24** (chiều cao tự nhiên của font lớn hơn 1,22 × 16, nên `lineSpacing` = 0); VI 14 **17,92**. Bong bóng có đệm 8 trên, 8 dưới, khe 3 giữa hai thứ tiếng.

| Câu | Dòng ở 209 | "Cả hai" cần | Một thứ tiếng cần |
| --- | --- | --- | --- |
| `first.sort_discoverer` | EN 5 · VI (14) 4 · VI (16 đậm) 5 | 101,2 + 3 + 71,7 + 16 = **192** | 5 × 20,24 + 16 = **117,2** |
| `again.sort_discoverer` | EN 4 · VI (14) 4 · VI (16 đậm) 4 | 81 + 3 + 71,7 + 16 = **172** | 4 × 20,24 + 16 = **97** |

- **Phát hiện thêm:** chế độ English và Tiếng Việt cũng bị cắt câu `first`, không chỉ "Cả hai". Câu một thứ tiếng cần 5 dòng nhưng `lineLimit` hiện là 3. Co chữ 0,85 cũng chỉ còn 4 dòng, vẫn cắt.
- **Hướng (2) ở 7–8 thẻ:** 56 + 10 + 112 + 10 + 8 + 193 + 10 + (3 × 100 + 20) = 719. Trang đã khít, ô kệ đã ở mức tối thiểu 100. Chỉ còn giỏ 193 → 186, tức 7 pt, nên hàng lời cao tối đa **119**. Câu `first` cần 192, thiếu **73**; câu `again` cần 172, thiếu **53**. Không vừa.
- **Hướng (2) ở 4–6 thẻ:** còn dư 13. Muốn hàng lời 192 thì ô kệ phải co 140 → 106 (ảnh 88 → 56) ngay lúc gợi ý hiện, rồi giãn lại khi gợi ý tắt. Câu `again` hiện giữa lượt chơi, nên kệ đổi cỡ hai lần trong lúc bé đang nhìn. Bong bóng thành 9 dòng chữ, quá dài với bé 7–9 tuổi. **Không chọn (2) cho 4–6 thẻ.** Lý do thêm: một luật cho mọi số thẻ thì ios-dev và tester đỡ phải tách hai nhánh.

**2. Spec (ios-dev)**
1. **Gợi ý in một thứ tiếng (hướng 3), mọi số thẻ, iPhone và iPad.** Khi bong bóng đang hiện `hint.first.sort_discoverer` hoặc `hint.again.sort_discoverer` ở "Cả hai", chỉ in EN (khớp luật A2 "Cả hai chỉ in tên EN"). English in EN, Tiếng Việt in VI.
   - Giọng giữ như hiện nay: đọc EN rồi VI (`hintUtterance` không đổi).
   - Nhãn VoiceOver của bong bóng là câu EN (`mode.sentence`), như hiện nay.
   - Lời của bài (`messages.start`, `feedback`, `done`, `pick_first`) ở "Cả hai" vẫn in hai thứ tiếng như cũ.
   - Cách làm gợi ý: `DiscovererPlayMessageRow` thêm `isHint: Bool`; `secondShown = showsSecond && !isHint && …`.
2. **Hàng lời cao cố định 118** (trước 112) trên mọi trang giỏ Discoverer: `DiscovererSortLayout.messageRowMost` 112 → 118. Mức tối thiểu 100 và thứ tự co giữ nguyên (ô kệ, rồi giỏ, rồi hàng lời).
   - Hàng không đổi cao khi gợi ý hiện hay tắt, nên giỏ và kệ không dịch. Không có chuyển động mới, không có gì phải làm riêng cho Giảm chuyển động. Câu `again` hiện giữa lượt cũng không làm màn nhảy.
   - Lý do chọn cố định thay vì "cao lên khi có gợi ý": chỉ chênh 6 pt. Cho hàng đổi cao thì giỏ dịch hai lần (lúc `first` tắt và lúc `again` hiện), trái với luật "hàng lời cố định để giỏ không nhảy" (spec mục 1).
3. **`lineLimit` của dòng một thứ tiếng: 3 → 5**, áp cho cả gợi ý và lời bài khi chỉ in một thứ tiếng. Giữ `minimumScaleFactor` 0,85 làm lưới an toàn.
   - Ở "Cả hai", lời bài giữ EN 2 dòng + VI 2 dòng.
   - *Tuỳ chọn:* có thể cho EN 3 dòng + VI 2 dòng, vì 60,7 + 3 + 35,8 + 16 = 115,5, vẫn vừa 118. Không bắt buộc, vì câu `feedback` ≤ 10 từ đã vừa 2 dòng.
4. **Kiểm bố cục với hàng lời 118** (trang 719):
   - 7–8 thẻ: 56 + 10 + 118 + 10 + 8 + **187** + 10 + 320 = 719. Ô kệ 100 (ảnh 50), giỏ 187 (≥ 186), vừa một màn, kéo vẫn chế độ "ngay".
   - 4–6 thẻ: 56 + 10 + 118 + 10 + 8 + 210 + 10 + 290 = 712 ≤ 719. Không co gì: ô 140, giỏ 210.
   - iPhone 16e: trang cao hơn chút (vạch trên 47 thay 59), nên dư hơn. iPhone SE: vẫn cuộn như trước (SK-073).
   - iPad: hàng lời 118. Dọc dư nhiều. Ngang ≈ 788 / 790; nếu thiếu, giỏ 280 → 260 và ô 150 → 130 tự co như hiện nay.
   - Ở iPad, bề rộng ≈ 400 thì câu `first` ở "Cả hai" vừa cả hai thứ tiếng (EN 3 + VI 2 = 115,5). Vẫn giữ một luật in EN cho đồng bộ.
5. **Test:**
   - Unit `DiscovererSortLayout.of(height: 719, itemCount: 8)` → hàng lời 118, ô 100, giỏ 187, `fits`. Với `itemCount: 6` → 118 / 140 / 210, `fits`. Sửa các kỳ vọng cũ 112/193.
   - UI `testDiscovererBasketsHintLines`: chữ bong bóng `lesson.play.hint` là trọn câu EN, không có dòng VI ở "Cả hai". Chụp lại ảnh `first`, `again` ở cả ba chế độ.

**3. Canvas (chưa publish)**
- `design/play-ui/project/Discoverer-Play-Sort.dc.html` và `Discoverer-Play-Sort-RM.dc.html`:
  - hàng lời 112 → 118 (cả hai file, kể cả toạ độ kệ và giỏ trong script);
  - tweak `state` thêm "1b · gợi ý lần đầu (Cả hai chỉ in EN)" và "2b · gợi ý nhắc lại (Cả hai chỉ in EN)", chữ đúng bảng trên.
- Tên board và `canvas.json` không đổi.
- Trên canvas 844, bản 8 thẻ có đáy kệ ở y ≈ 812, còn 12 tới mép.

**4. Còn chưa chắc**
- Câu `first` một thứ tiếng cần 117,2 trong hàng 118, chỉ dư 0,8 pt. CoreText và SwiftUI có thể ngắt dòng lệch. Nếu ảnh chụp vẫn thấy "…", lưới 0,85 sẽ co chữ; nếu vẫn cắt thì đệm dọc bong bóng 8 → 6 khi là gợi ý. Không nâng hàng thêm, vì 8 thẻ đã khít 719.
- Cỡ chữ hệ thống lớn (Dynamic Type) vẫn có thể cắt sau mức co 0,85. Đây là giới hạn chung của hàng lời cố định, không riêng câu gợi ý.
- Chưa dựng lại canvas trong trình duyệt để chụp; số trên canvas tính tay.

## content-editor 29/11 ngày

*(Nháp AI, chế độ auto, PM điều phối; Duy 29/11 sáng: theo đề xuất PM. Không commit. Không chạy `content-cli` (agent không có shell): **chưa validate, chưa `images check`**. Không `build`/`tts`.)*

**3. *Sông hồ* bài 4 và bài 2: giỏ Discoverer (khối `### tray` khay cũ đã xoá, thay bằng `sort_into_groups`).**
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/04-ho-dam-va-vung-ngap-nuoc.md`: 3 giỏ cùng lúc theo cách hình thành, "From a glacier" · "Do sông băng", "From a volcano" · "Do núi lửa", "From a river" · "Do sông" (Duy 29/11 sáng: theo ý chính một). 5 thẻ 2·2·1: hồ dưới sông băng, **Ngũ Đại Hồ** (thẻ mới, ảnh sông Hurricane đổ vào hồ Su-pi-ri-ơ, cùng ảnh `tray_lake_end` bài 1); hồ Crây-tơ, hồ nhỏ nước đục; hồ hình móng ngựa. Bậc 2: hai thẻ khó theo nguyên nhân (Ngũ Đại Hồ có sông trong ảnh mà do sông băng; hồ maar không giống núi lửa). `feedback` ≤ 9 từ EN, không gọi tên giỏ. Bỏ nhóm `limit` "Nước đang chảy" (`tray_rapids`, `tray_falls`; grep: không bài nào trỏ). Ảnh giỏ: `explore_glacier` (*Băng ở hai cực*), `explore_erupt` (*Núi lửa*), `explore_recall` bài 1; không ảnh mới. Ngoại lệ ghi ở bài: nhãn thẻ "Hồ dưới sông băng" có chữ "sông băng".
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/02-thac-nuoc-va-hem-nui.md` (bài 2 chưa có giỏ nên viết luôn): **2 giỏ** "Waterfall" · "Thác nước", "Canyon" · "Hẻm núi", 4 thẻ 2·2, bậc 1. **Lệch 11.3** ("thác / hẻm núi / cả hai"): không có ảnh nào thấy cả thác lẫn hẻm núi, nên chưa có giỏ "cả hai"; bỏ nhóm `limit` (núi lửa, đồi cát). Ảnh giỏ: `explore_steps` (giấy cắt lát cắt thác; giỏ hình vẽ giữa thẻ ảnh chụp, designer xem có ổn không), `canyon_card`.
- `_topic.md`: `note` của `all_lakes_dug_by_people` bỏ "kệ Chơi", ghi ba giỏ; "kệ Chơi" ở bảng sáu ý bài 6 ghi "khay cũ, chờ SK-080"; mục Còn mở 4 (kệ ba nhóm) gạch, đóng.
- Mục chọn ảnh: `content/images/discoverer/song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc.json` thêm `tray.tray_glacier`, `tray.tray_volcano`, `tray.tray_river` (`same_as` khác bài), `tray.tray_great_lakes` (chép nguồn, **chưa crop**); bỏ `tray.tray_rapids`, `tray.tray_falls`. `thac-nuoc-va-hem-nui.json` thêm `tray.tray_falls`, `tray.tray_canyon`; bỏ `tray.tray_volcano`, `tray.tray_dunes`.
- **Brief ảnh mới (không tải, không AI; khi có thì thêm thẻ):** (a) bài 4, thẻ thứ sáu giỏ "Do sông": một hồ hình móng ngựa khác ảnh `tray_oxbow`, chụp ngang tầm từ bờ hay từ đồi thấp, thấy rõ hồ cong nằm cạnh dòng sông; không người, thuyền, nhà, ruộng, chữ; không ảnh vệ tinh; từ khoá (EN): oxbow lake shore view meander. (b) bài 2, giỏ "Both" · "Cả hai": một thác đổ xuống trong lòng một hẻm núi sâu, thấy cả vách hẻm lẫn thác trong một khung (ví dụ thác Lower Falls trong Grand Canyon of the Yellowstone, ảnh NPS phạm vi công cộng); không người, lan can, lối đi, chữ; từ khoá (EN): Lower Falls Yellowstone canyon NPS. Cần hai ảnh như vậy (một thẻ, một ảnh giỏ khác thẻ).

**7. Kiểm 25 câu `messages.start` của bài giỏ pilot (màn giỏ Discoverer chỉ tự đọc `start`).** 20/25 đứng một mình đủ nghĩa (nói việc và tiêu chí, hoặc câu hỏi có/không gắn với tên giỏ). **Sửa 5 câu** (dòng `>` lý do ở từng bài; chữ mới):
- `thoi-tiet-va-thien-tai/03-mua-mua-bao`: "Think about warm water, cold water and land." → "Does each one make a typhoon stronger or weaker?" · "Mỗi thứ làm cơn bão mạnh lên hay yếu đi?"
- `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet`: "Think about rain, slopes and roots." → "Does each one cause landslides, or hold the soil?" · "Mỗi thứ làm đất dễ sạt lở, hay giữ đất lại?"
- `da-va-dat/10-the-nao-la-dat-tot`: "Look at each picture. Where does it belong?" → "Is it a digger, a root, or a rotting thing?" · "Đây là con vật đào đất, rễ cây, hay thứ đang mục?"
- `da-va-dat/02-nhin-ky-cac-loai-da`: "… What do you see?" → "Look closely at each rock. Grains, holes or layers?" · "Em nhìn kỹ từng hòn đá. Có hạt, có lỗ, hay có lớp?"
- `nao-bo-va-giac-quan/01-nao-dieu-khien-co-the`: "Look at each job. Which basket fits it?" → "Your brain does each job. Which kind of job is it?" · "Bộ não làm từng việc này. Đó là loại việc nào?"
- Giữ 20 câu: `be-mat-trai-dat/01, 02, 04`, `thoi-tiet-va-thien-tai/01, 02`, `da-va-dat/01, 04, 05, 06, 07, 08, 09, 11`, `ho-hap/01, 04`, `khung-long/02, 03, 04`, `nao-bo-va-giac-quan/03, 04`. Bài 2, 4 *Sông hồ* mới viết cũng đứng một mình được. Không bài nào cần `prompt` mới hiểu.

**Chữ mới cần clip** (`tts` sau khi `validate` sạch; khoá theo bài · khối):
- Explorer `goi-ten-va-nhom-dong-vat/08`: `play.messages.start`, `play.messages.done`, nhãn ba giỏ (`tray_bird` "Bird/Chim", `tray_fish` "Fish/Cá"; `tray_soft` giữ), nhãn và `feedback` thẻ `tray_penguin`, `tray_sparrow`, `tray_carp`, `tray_perch`, `tray_octopus` (chép chữ bài 3, 4 thì có thể đã có clip theo chữ; `tray_carp`, `tray_octopus` `feedback` mới).
- *Sông hồ* 04: `prompt`, `start`, `done`, ba nhãn giỏ, năm `feedback` thẻ, nhãn `tray_great_lakes`. *Sông hồ* 02: `prompt`, `start`, hai nhãn giỏ, bốn `feedback` thẻ (`done` giữ).
- *Sông hồ* 01 w3: `prompt`, `explanation_correct`, ba nhãn (`w3_clouds`, `w3_sun`, `w3_wind`), hai `feedback`. *Sông hồ* 03 w1: `prompt` (nhãn, `feedback` chép câu q3 bài 2).
- Năm `messages.start` ở việc 7.

**Còn chưa chắc:** (1) chưa có số `validate`, `images check` cho mọi thay đổi trên; (2) `tray_great_lakes` chưa có crop, ảnh giỏ "Thác nước" là hình vẽ; (3) `alt.vi` của ba lựa chọn bài 1 w3 do biên tập viết theo `alt.en` gốc, designer đối chiếu ảnh thật.

## Tester 29/11 ngày (mục B: màn giỏ Discoverer)

Phiên chỉ đọc; không mở simulator, không `xcodebuild`. Số chạy thật và 4 test đỏ của content-cli ghi ở **SK-071 mục "Tester 29/11 ngày"**.

### Lỗi chặn
Không có.

### Lỗi (không chặn, ios-dev)

1. **Mọi `feedback` dùng chung một id lời `"play.message"`** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/SortStep.swift:256` (`listen: session.utterance("play.message", text)`), trong khi nhánh Explorer dùng id theo thẻ (`LessonSession.swift:568`, `"play.sort.wrong.<thẻ>.<lần>"`). Bé xếp sai thẻ A rồi thẻ B: hai lời khác chữ nhưng cùng id. Chỗ nào so `speech.speaking == id` (ví dụ `speakerBadge`, `DiscovererPlayMessageRow.speaking`, và mọi chỗ chống phát đè) sẽ coi là **cùng một lời** — nút loa có thể không đọc lại, hoặc đọc nhầm lời cũ. Tiêu chí "chạm thẻ sai rồi giỏ sai → nghe `feedback` qua nút" chưa được UI test phủ (bài thử không có tiếng), nên chỗ này chưa ai chạm tới. Đề xuất: id theo thẻ và theo số lần sai, như Explorer.

2. **`isDiscoverer` định nghĩa là `!session.isExplorer`** — `SortStep.swift:99`. Scientist (khi có bài có `## Chơi`) sẽ rơi vào nhánh Discoverer: nhãn chữ, chip XP, `DiscovererSortLayout` tính theo cỡ Discoverer, `ageGroup.radius` và vùng chạm của Scientist. Hiện Scientist chưa có `play_types` nên chưa nổ, nhưng đây là bẫy im lặng. Đề xuất: `session.ageGroup == .discoverer`, và `#if DEBUG` log khi là Scientist.

3. **`showsSecond` đổi nghĩa cho mọi nhóm** — `SortStep.swift:97` đổi từ `session.isExplorer && session.showsSecondLanguage` sang `session.showsSecondLanguage`. Đúng với Discoverer (spec §1), nhưng cũng bật dòng VI cho Scientist ở `PlayZoomSheet` và trên giỏ. Cùng gốc với mục 2.

### Góp ý

4. **`DiscovererSortLayout` co cỡ nhưng không có test cho đường "không vừa"** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/DiscovererSortLayout.swift:63-76`. `fits == false` đổi `PlayDragMode` sang `.hold` (`SortStep.swift:476-481`), tức **cách kéo thẻ đổi theo chiều cao máy**. Trên máy thấp hơn iPhone 16 (iPhone SE, Dynamic Type lớn) bé phải giữ rồi mới kéo được, khác hẳn thao tác đã quay phim. `DiscovererSortTests` có 9 test; đề nghị thêm một ca ghim `fits == false` ở chiều cao SE và ghi vào tiêu chí rằng hai cách kéo đều phải chơi được.

5. **Tiêu chí "nghe `feedback` qua nút" vẫn chưa kiểm được** (ios-dev đã ghi): bài thử không có clip. Sau khi dev build lại gói có bài Discoverer, chạy `SK079DiscovererSortUITests` + `SK071PackPlayThroughUITests.testDiscovererRealBasketsToReward` một lượt trên iPhone 16 và nghe bằng tai một lần. Giữ nguyên trạng thái "chưa kiểm" tới lúc đó.

6. **Chưa kiểm**: iPhone 16e / Pro Max / iPad, VoiceOver thật, Giảm chuyển động của hệ thống. Phiên này không được mở simulator.

### Đã kiểm, đạt
- Hai câu gợi ý riêng có đủ `en` và `vi` trong `apps/ios/ScienceKids/Resources/Localizable.xcstrings` và **trùng từng ký tự** với `content/ui-voice/strings.json` (`lesson.play.hint.first.sort_discoverer`, `lesson.play.hint.again.sort_discoverer`). `SortAppLine.hintKey(_:discoverer:)` (`PlaySort.swift:126-128`) chỉ thêm hậu tố cho nhánh Discoverer; Explorer giữ `….sort`.
- Bốn chuỗi VoiceOver của giỏ (`lesson.play.a11y.basket_open_empty|basket_open_with|basket_done|basket_waiting`) và `lesson.play.a11y.sort_into_open` có đủ `en` + `vi`.
- B4.1 "không tự đọc `feedback`": `LessonSession.sortUtterance` case `.wrong` có `guard isExplorer else { return nil }` (`LessonSession.swift:567-570`); nút loa đổi `Tokens.Role.stateCurrent` khi `sortShowsFeedback` (`PlayParts.swift`, `DiscovererPlayMessageRow.speaker`).
- Giảm chuyển động ở nhánh Discoverer: nhún giỏ chỉ tăng khi `!reduced` (`SortStep.swift:201`), chuyển cảnh kệ `reduced ? nil : .easeOut` (`SortStep.swift:576`), linh vật `LoopMotion(active: sways)`.
- Chip XP: `playXP` chỉ khác `nil` cho nhóm không phải Explorer và khi `rules.xp.gameComplete > 0` (`LessonSession.swift:605-608`).

### Nội dung lô giỏ Discoverer (content-editor)
Bảng ảnh giỏ giống thẻ, bàn tay trong ảnh, kệ trộn kiểu hình, tên giỏ lệch quy ước: **SK-071 mục "Tester 29/11 ngày", phần "Lô nội dung 2"** (các dòng `discoverer/da-va-dat/07`, `/10`, `/11`, `khung-long/02`). Riêng luật Discoverer "`label` của thẻ … không lộ giỏ" (TEMPLATE dòng 703) — nhãn thẻ **hiện trên màn**, nên đây là lỗi thấy được:

| Bài : dòng | Thẻ | Giỏ của nó | Vì sao lộ |
| --- | --- | --- | --- |
| `content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md:234` | "Open sea" | "Sea" | nhãn thẻ chứa tên giỏ |
| `…/01-…md:256` | "Pond" | "Lakes and ponds" | nt |
| `…/01-…md:267` | "Stream" | "Rivers and streams" | nt — 3/4 thẻ của bài tự lộ giỏ, bé đọc là xong |
| `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md:362` | "Arctic Ocean" | "Oceans" | nt |
| `content/discoverer/khung-long/02-khung-long-la-gi.md:332` | "Chicken-sized dinosaur" | "Small dinosaurs" | "chicken-sized" = "small" |
| `content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md:317` | "A tall, dark cloud" | "Storm cloud" | nt |
| `…/02-…md:348` | "Dark clouds rolling in" | "Storm cloud" | nt |
| `content/discoverer/da-va-dat/05-da-nao-tham-nuoc.md:301–372` (cả 8 thẻ) | "Wet patch spreads on chalk", "Drop stays round on marble", "Water runs off slate", "Only two bubbles from granite", "Bubbles keep rising from …", "Drop disappears on sandstone" | "Permeable" / "Impermeable" | **cả 8 nhãn thẻ đều kể luôn kết quả**: "spreads", "disappears", "bubbles keep rising" = thấm; "stays round", "runs off", "only two bubbles" = không thấm. Bài thành đọc hiểu, không còn phân loại |

Thêm: `content/discoverer/ho-hap/04-moi-loai-tho-mot-kieu.md:352` thẻ `tray_earthworm` (giỏ "Wet skin") có `feedback` "It has no lungs or gills." / "Giun không có phổi, cũng không có mang." — **gọi tên hai giỏ kia**, bé loại trừ là ra, trái luật "`feedback` … không gọi tên giỏ" (TEMPLATE dòng 703).

Góp ý thêm: 7 bài Discoverer chia thẻ **5/3** trên 2 giỏ (`da-va-dat/01`, `/05`, `ho-hap/01`, `khung-long/03`, `/04`, `thoi-tiet-va-thien-tai/03`, `/05`), trong khi TEMPLATE dòng 702 ghi "4–8 thẻ, **chia đều** cho các giỏ". Có thể có lý do nội dung (nhiều yếu tố "làm mạnh" hơn "làm yếu"); PM chốt rồi ghi vào TEMPLATE, hoặc content-editor cân lại 4/4.

## content-editor 29/11 chiều, lô 2

*(Nháp AI, chế độ auto, PM điều phối. Không commit. Không có shell: **chưa validate, chưa `images check`**, không `build`/`tts`. Phần Explorer, khoá `tts` đủ và mục "Còn chưa chắc" chung ở **SK-071 mục cùng tên**.)* Lý do từng chỗ ở dòng `>` trong bài; mục chọn ảnh sửa theo.

**Không sửa (PM chốt 29/11):** bảy bài chia 5/3 trên hai giỏ (góp ý cuối mục tester) giữ nguyên.

### 1. Ảnh giỏ (tester SK-071 mục a, b)

| Bài : khoá giỏ | Trước | Sau |
| --- | --- | --- |
| `da-va-dat/07` : `tray_rock_group` | phiến đá vỏ sò (giống thẻ vỏ xoắn trong đá) | bộ xương bò sát biển trong đá (từ `fossil` của bài) |
| `da-va-dat/07` : `tray_imprint_group` | hình vẽ đôi tay ấn vỏ ốc (bàn tay làm chủ thể) | dấu chân khủng long trên đá (`khung-long/hoa-thach-ke-chuyen-khung-long` `tray_rock_print`) |
| `da-va-dat/07` : `tray_amber_group` | mẩu hổ phách (cùng vật hai thẻ) | nhựa thông trên thân cây (từ `resin` của bài) |
| `da-va-dat/10` : `tray_roots_group` | rễ len trong đất (gần như cùng hình thẻ) | rễ cây trùm tường đá (`da-va-dat/da-bi-bao-mon-theo-thoi-gian` `explore_weathering`) |
| `da-va-dat/10` : `tray_diggers_group` | ụ đất kiến (cùng loài thẻ kiến) | cua cát đào hang (`dai-duong/sinh-vat-phu-du` `q2_dig`); không dùng chuột chũi vì câu q3 cần con vật mới. Phương án khác cho PM: hình vẽ dế dũi (brief ở bài) |
| `da-va-dat/11` : `tray_change_group` | đất cát cạnh khối đất sét (gần như cùng hình thẻ) | **brief hình vẽ mới** ba thìa đất trên chiếc chai rỗng; mục chọn ảnh tạm giữ ảnh cũ (`note` TẠM) |
| `khung-long/02` : `tray_giant` | ảnh bộ xương (giữa tám thẻ tranh phục dựng) | tranh khủng long phiến sừng (`tray.tray_stegosaurus` có sẵn); câu q3 nay là ảnh bé thấy ở giỏ (đúng ý dòng `>` câu q3) |
| `khung-long/02` : `tray_small` | brief ảnh bộ xương hoá thạch (chưa có ảnh) | **brief tranh mới** khủng long nhỏ ăn cỏ (ví dụ Hypsilophodon) |
| `khung-long/02` : `tray_not_dinosaurs` | ảnh thằn lằn bóng | **brief tranh mới** cá sấu khổng lồ thời khủng long (ví dụ Deinosuchus); mục chọn ảnh tạm trỏ `w3_lizard`. Không dùng tranh thằn lằn cá, tê giác lông dày (lựa chọn câu q5, bé phải chưa gặp) |

Ô Học `da-va-dat/07` `explore_imprint` (đôi tay ấn vỏ ốc) vẫn có bàn tay làm chủ thể; ngoài phạm vi (tester chỉ nêu giỏ), ghi cho SK-077.

### 2. Nhãn thẻ lộ giỏ, tên giỏ, `feedback`

| Bài : khoá | Trước | Sau |
| --- | --- | --- |
| `be-mat-trai-dat/01` : `tray_east_sea` | Open sea · Biển khơi | Water to the sky · Nước tới chân trời |
| `be-mat-trai-dat/01` : `tray_pond` | Pond · Cái ao | Water with lotus leaves · Mặt nước có lá sen |
| `be-mat-trai-dat/01` : `tray_stream` | Stream · Con suối | Water between rocks · Nước giữa những hòn đá |
| `be-mat-trai-dat/02` : `tray_arctic` | Arctic Ocean · Bắc Băng Dương | The Arctic · Bắc Băng Dương (VI là tên riêng, cùng kiểu hai thẻ đại dương kia) |
| `khung-long/02` : `tray_chicken_size` | Chicken-sized dinosaur · Khủng long cỡ con gà | Slim dinosaur · Khủng long dáng mảnh |
| `khung-long/02` : giỏ `tray_not_dinosaurs` VI | Không phải khủng long (21 ký tự) | Không là khủng long (19) |
| `thoi-tiet-va-thien-tai/02` : `tray_tall_cloud` | A tall, dark cloud · Đám mây cao, tối sẫm | A dark tower in the sky · Khối xám cao vút trên trời |
| `thoi-tiet-va-thien-tai/02` : `tray_dark_base` | Dark clouds rolling in · Mây đen ùn ùn kéo tới | A dark sky rolling in · Trời tối sầm kéo tới (`alt` giữ, câu q3 dùng) |
| `da-va-dat/05` : cả tám thẻ | nhãn kể kết quả ("spreads", "stays round", "bubbles keep rising"…) | nhãn chỉ gọi phép thử và tên đá: "Drops on chalk / marble / slate / sandstone" · "Nhỏ nước lên …"; "Sandstone, a bit later" · "Sa thạch, một lát sau"; "Sandstone / Granite / Chalk in water" · "… trong cốc nước". `feedback` giữ |
| `da-va-dat/11` : giỏ `tray_change_group` EN | The one change | What we change (cùng dạng "What we measure") |
| `ho-hap/04` : `tray_earthworm` `feedback` | It has no lungs or gills. Look at its body. | It has no nose. Where can air get in? · Giun không có mũi. Không khí vào người giun bằng đường nào? [CẦN KIỂM] |

### 3. Câu Quiz mới `thoi-tiet-va-thien-tai/01` (SK-079 "Duy 29/11 sáng" mục 5)

- **q5 mới** `true_false` DOK 2: "A fan blowing in the house is weather." · "Quạt thổi gió trong nhà cũng là thời tiết." Đáp án Sai. Hình: quạt bàn vẽ của bài lưu kho `do-thoi-tiet` (`tray_fan`). Hỏi ý chính một (thời tiết ở ngoài trời; audit: ý 1.1 hỏi 0 lần), và tách "không khí chuyển động" (ý hai) khỏi "thời tiết".
- **Câu bị thay:** q5 cũ "A kite needs wind to fly high." (TF DOK 2, Đúng; id `4d39b170-ff1d-44dc-9341-c28c8021dc49`). Lý do: cùng vai; ý gió (1.2) đang hỏi nhiều nhất bài (q1, q5, q6), bỏ q5 vẫn còn q1, q6. Khung sáu vai, `dok_mix` 2·3·1, `first_item_dok` giữ. `id:` để trống chờ `ids`. Không làm đề xuất `single_choice` cũ ở bảng "Lô giỏ pilot" vì sẽ đổi vai câu q1 (DOK 1 → 2).
- **Không làm** câu tuỳ chọn `nao-bo-va-giac-quan/01`.

### 4. Khoá cần `tts` (Discoverer)

- `be-mat-trai-dat/01`: nhãn `tray_east_sea`, `tray_pond`, `tray_stream` EN, VI.
- `be-mat-trai-dat/02`: nhãn `tray_arctic` EN.
- `khung-long/02`: nhãn `tray_chicken_size` EN, VI; nhãn giỏ `tray_not_dinosaurs` VI.
- `thoi-tiet-va-thien-tai/02`: nhãn `tray_tall_cloud`, `tray_dark_base` EN, VI.
- `da-va-dat/05`: tám nhãn thẻ EN, VI (16 chuỗi).
- `da-va-dat/11`: nhãn giỏ `tray_change_group` EN.
- `ho-hap/04`: `feedback` `tray_earthworm` EN, VI.
- `thoi-tiet-va-thien-tai/01`: câu q5 mới (`prompt`, `hint`, `explanation_correct`, `explanation_wrong`, `feedback_true`, EN và VI).
- `alt` giỏ mới ở `da-va-dat/07`, `/10`, `/11`, `khung-long/02` nếu `alt` có clip.

### 5. Brief ảnh mới (Discoverer; không tải, không AI)

1. `da-va-dat/11` giỏ "What we change": hình vẽ cùng nét "Thí nghiệm chai", ba thìa đất khác màu trên một nửa chai rỗng, không đống đất đặt cạnh nhau.
2. `khung-long/02` giỏ "Small dinosaurs": tranh phục dựng khủng long nhỏ ăn cỏ đi hai chân (Hypsilophodon), nền trắng, màu xanh lá hay xám xanh, CC0/PD/CC BY.
3. `khung-long/02` giỏ "Not dinosaurs": tranh phục dựng cá sấu khổng lồ thời khủng long (Deinosuchus), miệng khép, nền trắng, CC0/PD/CC BY.
4. (Tuỳ PM) `da-va-dat/10` giỏ "Diggers": hình vẽ dế dũi đào đất.

Điều chưa chắc: SK-071 mục "content-editor 29/11 chiều, lô 2" phần 9; thêm: [CẦN KIỂM] kích thước Hypsilophodon, Deinosuchus, khủng long phiến sừng; giun không có mũi.

## ios-dev 29/11 ngày

*(Chế độ auto, PM điều phối. Lượt này không mở simulator, không chạy test: chỉ build `build-for-testing` đích `generic/platform=iOS Simulator`, **TEST BUILD SUCCEEDED**, app + mọi target test. Test mới chạy ở lượt PM gọi trên gói mới.)*

- **Câu gợi ý (spec designer 29/11, QĐ PM 29/11 trưa):** `DiscovererPlayMessageRow` thêm `isHint`; ở "Cả hai" bong bóng gợi ý chỉ in EN (giọng vẫn EN rồi VI, nhãn VoiceOver câu EN); `lineLimit` một thứ tiếng 3 → 5 (`oneLanguageLines`); `DiscovererSortLayout.messageRowMost` 112 → 118. Unit `DiscovererSortTests`: 8 thẻ → 118 / ô 100 / ảnh 50 / giỏ 187, 6 thẻ → 118 / 140 / 210 (cao 712); thêm `iPhoneSEPageScrolls` (trang 607, 8 thẻ `fits == false` → kéo phải giữ; góp ý tester 4).
- **Probe mới** (`-SKPlayProbe YES`): `<id bong bóng>.first` = `whole|cut;second=<bool>;shown=…;needs=…` (đo câu dòng đầu ở cỡ chữ đủ so với chỗ có). UI test: `SK071PackPlayThroughUITests.testDiscovererBasketsHintLines` (Cả hai: nhãn bong bóng = trọn câu EN, probe `whole`, `second=false`) và mới `testDiscovererBasketsHintLinesOneLanguage` (English, Tiếng Việt; ảnh `pack-d03/d04-hint-*-en|vi`).
- **Tự đọc khi mở (QĐ Duy 29/11 sáng mục 4):** `LessonSpeech.autoplayUtterance(.play)` nhánh Discoverer chỉ `messages.start` (`isDiscovererGroup`); Explorer giữ `prompt` rồi bong bóng. `LessonSpeechTests` sửa kỳ vọng.
- **Lỗi tester mục B:** (1) `feedback` có id theo thẻ và lần sai (`LessonSession.sortBubbleUtterance` → `play.sort.wrong.<thẻ>.<n>`); (2) `SortStep.isDiscoverer` = `session.isDiscovererGroup` (`age_group == "discoverer"`), Scientist có log debug; (3) `showsSecond` chỉ bật cho Explorer và Discoverer.
- Chưa chắc: câu `first` một thứ tiếng cần 117,2 trong 118 (designer §4); nếu probe báo `cut` ở lượt chạy thì đệm dọc bong bóng gợi ý 8 → 6.

## designer 29/11 chiều (lô 2, ảnh)

Chi tiết ở SK-080 mục "designer 29/11 chiều" phần C, D.
- `thac-nuoc-va-hem-nui` giỏ `tray_falls`: đổi từ hình giấy cắt sang ảnh chụp *Waterfall Forest* (`nuoc-doi-dang/suong-may-va-giot-nuoc` `tray.tray_waterfall`). **Content-editor sửa brief và alt của `#### group tray_falls`.**
- `ho-dam-va-vung-ngap-nuoc` `tray_great_lakes`: crop vuông.
- Năm giỏ tạm (`tray_change_group`, `tray_small`, `tray_not_dinosaurs`, cùng hai giỏ Explorer ở SK-071) và hai ảnh "Do sông", "Cả hai" của *Sông hồ* vào danh sách ảnh mới cho Duy. Không tìm, không tải.

## Spec đường bay vào giỏ (SK-090)

*designer 01/12, duyệt số ios-dev đặt ở commit `0696bc3`. Bảng này giống hệt ở SK-071 và SK-079; nguồn số trong code: `PlayDragMetrics` (`Views/PlayDragParts.swift`), `FlightPath`, `BasketNod`, `SortBasketLook.discShift`, `OneBasketMetrics.discShift`. Áp cho cả màn một giỏ (Explorer, `OneBasketSortStep`) và màn hàng giỏ (Discoverer, `SortStep`). Thay dòng "thẻ bay vào miệng giỏ 220 ms rồi `pop`" của spec cũ.*

| Thông số | App hiện tại (`0696bc3`) | Spec duyệt | Lý do |
| --- | --- | --- | --- |
| Hình đường bay | Một cung bậc hai; điểm khống chế ở giữa theo chiều ngang, cao hơn đầu cao hơn của hai đầu | **Giữ** | Một cung, không gãy, không đi ngược sang ngang: mắt bé 5–7 bám được một đường. Giống tay đặt mảnh giấy vào giỏ, hợp style E |
| Độ cao cung | 22 % khoảng cách, tối đa 56 pt (`flightArc`, `flightArcMost`) | **Giữ 22 %, tối đa 56 pt** | Từ kệ lên giỏ (~350–450 pt) cung chạm trần 56: thẻ nhô lên khỏi miệng giỏ rồi rơi vào, đọc ra là "bỏ vào giỏ". Thả gần giỏ (~60–120 pt) cung chỉ 13–26 pt, không vòng vô ích. Cao hơn 56 thì thẻ đè lên hàng lời và linh vật |
| Thời lượng bay khi chạm (từ ô kệ hoặc xem to) | 340 ms (`flight`) | **Giữ 340 ms trên iPhone (compact). Đổi: 420 ms trên iPad (regular width)** | iPhone: ~1,0–1,3 pt/ms trung bình, mắt bé theo kịp; 220 ms cũ là nguyên nhân Duy thấy "nhảy". 8 thẻ × 340 ms ≈ 2,7 s chuyển động cả lượt, không chậm. iPad đường dài ~550–700 pt: 340 ms là ~2 pt/ms, đỉnh tốc độ gần gấp đôi, lại thành "nhảy"; 420 ms đưa về ~1,5 pt/ms. 8 thẻ ≈ 3,4 s, vẫn ổn |
| Thời lượng bay khi thả (ngón tay đã ở gần giỏ) | 260 ms (`flightFromDrop`) | **Giữ 260 ms, mọi cỡ màn** | Đường ngắn, bé đã tự đưa thẻ tới; dài hơn thì thấy trễ sau khi nhấc tay |
| Đường cong thời gian | `timingCurve(0.45, 0, 0.25, 1)`, ease-in-out | **Giữ** | Khởi đầu êm, frame đầu chỉ nhích ít (sửa lỗi "đi nửa đường trong frame đầu" của đường cong 0.2/0.8 cũ), cuối đặt xuống nhẹ như tờ giấy |
| Cỡ và độ nghiêng khi bay | Co tuyến tính theo tiến độ từ cỡ lúc bay (1 khi chạm; 1,08 nhấc hoặc 0,7 trên giỏ khi thả) về cỡ đĩa; nghiêng −3° về 0° | **Giữ** | Tới miệng giỏ thẻ đã đúng cỡ đĩa, không đổi cỡ sau khi đáp |
| Đĩa nhường chỗ | Các đĩa trong giỏ dịch sang chỗ mới trong lúc thẻ bay, 240 ms ease-in-out (`discShift`) | **Giữ** | Xong trước khi thẻ đáp (240 < 260 < 340), nên không có gì dịch ngang sau khi đáp |
| Đĩa hiện khi thẻ đáp | Đĩa mới chạy `pop` (380 ms, cỡ 0,4 → 1,12 → 1, mờ → rõ) ngay khi thẻ bay biến mất | **Đổi: đĩa đến bằng đường bay thì hiện ngay đúng cỡ, không `pop`.** `pop` chỉ giữ cho đường không có cú bay (thiếu khung, nhánh dự phòng) | Thẻ bay đã co đúng cỡ đĩa; `pop` bắt đầu từ 0,4 nên đĩa co lại rồi nở ra lần nữa, thành "đáp hai lần", đúng kiểu lỗi Duy chê 30/11. Đánh dấu đáp đã có nảy giỏ và vòng lá tre 0,9 s. *(Đọc từ code, chưa xem trên máy)* |
| Nảy giỏ khi đáp | Scale 1,04, neo đáy giỏ (`basketNod`) | **Giữ 1,04, neo đáy** | Giỏ giấy "nhận" thẻ, đủ thấy mà không thành nhún; neo đáy nên giỏ không bay lên |
| Thời lượng nảy | 300 ms: lên 120 ms (cubic), về 180 ms (`SpringKeyframe`, `basketNodDuration` 0.3) | **Giữ 300 ms** (ticket ghi 260 ms là nhầm: 260 ms là bay khi thả) | Chạy sau khi đáp, không khoá chạm, không làm chậm lượt kế. Giấy không đàn hồi: tester xem lúc về không lún dưới 1 |
| Trượt về chỗ (thả ngoài giỏ, xếp sai) | 280 ms, `timingCurve(0.2, 0.8, 0.2, 1)` (`slideBack`) | **Giữ** | Khớp spec SK-071/SK-079 (280 ms). Ngoài phạm vi đường bay, ghi để một nguồn |
| Giảm chuyển động | Không bay, không nảy, đĩa không dịch, không `pop`; đĩa hiện ngay ở chỗ mới | **Giữ** | Vẫn còn vòng lá tre 0,9 s và lời đọc, đủ báo đúng. Trượt về chỗ cũng tắt (thẻ về ngay) |
