# SK-191 · Luật kiểm quiz trong `validate`, chạy trên cả 228 bài

Trạng thái: done (22/12, tester PASS vòng 2) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [`docs/content-review-2026-12-20.md`](../content-review-2026-12-20.md) mục 3, 5.A.1, mục 7 bước 2. Duy chọn "Làm bước 2" 22/12.

## Mục tiêu
Máy chỉ ra được câu quiz nào bé đoán đúng mà không cần học, để lượt sửa quiz sau có danh sách cụ thể thay vì đọc lại 228 bài.

## Số nền (đếm trên gói ngày 21/12)
| | Explorer (64 bài) | Discoverer (97) | Scientist (67) |
| --- | --- | --- | --- |
| Bài có hơn 2 câu đúng/sai trong Quiz | 36 (28 bài 3 câu, 8 bài 4 câu) | 4 | 0 |
| Câu Na: đáp án Đúng / Sai | không dùng | 33 / 64 | 0 / 67 |
| `multi_choice`: 1 đáp án đúng / nhiều | không dùng | 23 / 75 | 15 / 38 |

## Phạm vi
Năm luật (ban đầu sáu; luật 6 bỏ theo quyết định pm 22/12), tất cả là **cảnh báo** (không chặn `validate` hay `build`), bỏ qua bài lưu kho. Ngưỡng để trong `content/rules.json` theo nhóm tuổi (`authoring.quiz_lint`, giá trị ghi ở đây); dev đổi tên mã được nếu có lý do.

1. `quiz_true_false_count`: Quiz có hơn 2 câu `true_false` (kể cả câu Na).
2. `topic_na_balance` (Discoverer, Scientist): trong một chủ đề, số câu Na có đáp án Đúng nằm ngoài khoảng 1/3–1/2 (làm tròn nới ra: từ `floor(n/3)` tới `ceil(n/2)`).
3. `quiz_na_absolute`: lời Na (`statement`) có chữ tuyệt đối. EN: always, never, only, every, all, none, nothing, everything. VI: luôn, không bao giờ, chỉ, mọi, tất cả, hoàn toàn. Khớp nguyên từ; VI giữ dấu.
4. `topic_longest_answer` (Scientist): trong một chủ đề, tỉ lệ câu `single_choice` (Khởi động + Quiz) có đáp án đúng là lựa chọn dài nhất duy nhất vượt 40% (ngẫu nhiên khoảng 25%). Thông báo liệt kê các câu đó.
5. `quiz_prompt_says_answer`: từ có nghĩa trong câu hỏi trùng với nhãn đáp án đúng mà không trùng nhãn sai nào (`single_choice`, `fill_blank_bank`). Dùng lại cách so chữ của `hintSays`/`foldText`. Ca mẫu phải bắt: hẻm núi cũ, "Which picture shows a deep canyon?" với nhãn "a deep canyon".
6. ~~`quiz_asks_unspoken`: câu Khởi động hoặc Quiz mà dòng `> dựa trên ô <nhãn>` chỉ dẫn `ví dụ …`, trong khi ô đó có `fact` (app không đọc `examples` của ô có `fact`, `content/TEMPLATE.md` mục `fact`). Dev kiểm trong code app xem nhóm tuổi nào thật sự bỏ `examples` rồi mới áp.~~ **Bỏ (pm, 22/12), xem "Quyết định đã ghi" và "Câu phải đọc tay".**

Lời dặn `multi_choice` không được lộ số đáp án (ý cuối của 5.A.1): dev kiểm `multi_choice_single_correct` hiện có, vì luật này đang bắt câu một đáp án phải dùng lời dặn khác, tức là lời dặn lộ số đáp án. **Không đổi luật cũ trong ticket này**: ghi số câu và đề xuất lời dặn chung vào Thảo luận.

Kết quả chạy: `docs/quiz-lint-2026-12-22.md`, gồm bảng tổng (luật × nhóm tuổi), bảng theo chủ đề xếp từ nhiều lỗi nhất, và danh sách câu (file:dòng, chữ câu hỏi, luật). File do một script trong `tools/content-cli` sinh ra để chạy lại được.

## Ngoài phạm vi
Sửa nội dung bài, đổi app hay cách tính sao, luật cũ, các bước 3–4 của bản rà.

## Tiêu chí nghiệm thu
- [ ] ~~Sáu~~ Năm luật có trong `validate`, mức cảnh báo; mỗi luật có test ca bắt và ca không bắt.
- [ ] `validate` trên cả kho: 0 lỗi mới; số cảnh báo của các mã cũ không đổi so với `8d7ff02`.
- [ ] Số của luật 1 và 2 khớp bảng số nền (luật 1: 36 / 4 / 0 bài; Scientist mọi chủ đề đều bị luật 2 bắt).
- [ ] Mỗi luật 3, 5~~, 6~~ (luật 6 bỏ, pm 22/12): tester lấy mẫu ngẫu nhiên 20 dòng (hoặc hết nếu ít hơn), ít nhất 16 dòng bắt đúng. Dưới mức đó thì chỉnh luật.
- [ ] `docs/quiz-lint-2026-12-22.md` có đủ ba phần, script chạy lại ra cùng kết quả.
- [ ] `content/TEMPLATE.md` hoặc README của content-cli ghi các mã mới. `npm test` xanh.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- **(pm, 22/12) Bỏ luật 6 `quiz_asks_unspoken`, gỡ hẳn khỏi code.** Lý do: không bắt được ca thật nào của bản rà 20/12 (nhộng, trăng đổi theo từng đêm, mèo ăn chuột), mẫu còn 6 dòng, và thứ cần kiểm là **ý** đã được đọc hay chưa, so chữ không thấy được. Việc này chuyển thành mục người đọc phải soát: mục "Câu phải đọc tay". Các quyết định và số liệu về luật 6 phía dưới là lịch sử.
- Phụ thuộc: SK-190 (`8d7ff02`).
- (pm, 22/12) Tất cả là cảnh báo vì kho hiện có nhiều câu vi phạm; nâng lên lỗi sau khi sửa quiz theo lô, như cách làm với SK-128.
- (pm, 22/12) `content/rules.json` thuộc vùng content-editor nhưng là tham số cho máy; dev được thêm khoá `quiz_lint` trong ticket này.
- (dev, 22/12) Giữ sáu tên mã. Ngưỡng ở `rules.<nhóm>.authoring.quiz_lint` (`true_false_max`, `na_true_share`, `na_absolute_words`, `longest_answer.max_share` và `min_items` = 5, `prompt_says_answer`, `asks_unspoken`); thiếu khoá là tắt luật. `build` gộp sáu mã thành một dòng đếm. App không đọc `authoring` nên bản đang chạy không bị ảnh hưởng.
- (dev, 22/12) `quiz_na_absolute` chỉ bắt lời Na **có đáp án Sai**: lời đúng có chữ tuyệt đối thì bé đoán theo chữ sẽ sai, không lộ gì. Kho hiện không có câu Na đúng nào chứa chữ tuyệt đối nên số dòng không đổi.
- (dev, 22/12) `quiz_prompt_says_answer` chỉ so tiếng Anh (tiếng Việt tách âm tiết trùng ngẫu nhiên nhiều). Thêm hai nới lỏng: bỏ chữ hỏi chung (`keep`, `stay`, `seem`, `live`, `part`, `away`…), và bỏ qua khi một lựa chọn sai lặp một chữ khác của câu hỏi (câu hỏi nêu sẵn các lựa chọn: "more land or more water?"). Lần đầu 61 dòng, nay 41.
- (dev, 22/12) `quiz_asks_unspoken`: định nghĩa trong ticket cho 41 dòng, đọc 22 dòng chỉ khoảng 9 đúng (dòng `>` hay dẫn cả câu chính lẫn ví dụ, ý đã được đọc). Thêm điều kiện: có chữ của câu hay đáp án **chỉ nằm trong ví dụ được dẫn**, Học không đọc ở đâu khác (nhãn, câu chính, `fact`, ví dụ của ô không có `fact`, cảnh động, từ vựng ở "Từ mới"); một chữ thì phải thuộc đáp án, chữ lẻ của khung cảnh thì cần hai. Còn 11 dòng. Đổi lại bỏ sót được câu hỏi ý chỉ khác nhau ở quan hệ mà chữ đã đọc rồi (vd "Rails … goats … cái nào cao hơn").
- (dev, 22/12) Áp `quiz_asks_unspoken` cho Explorer và Discoverer: `LearnFact.onByAgeGroup` (apps/ios `LearnListenGate.swift`) bật đúng hai nhóm này, Scientist tắt; `LessonSpeech.groupSpoken` bỏ `examples` khi ô có `fact`, không màn nào in `examples`.
- (dev, 22/12) Fixture bài 1 của content-schema có lời Na "All fat is bad for you" (bắt đúng). Không sửa fixture vì app iOS dùng chung; test cũ tắt `quiz_lint` trong `withoutLaterWarnings`, như các cảnh báo ra sau.

## Kết quả (dev, 22/12)

| Luật | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- |
| `quiz_true_false_count` (bài) | 36 | 4 | 0 |
| `topic_na_balance` (chủ đề / câu liệt kê) | 0 | 2 / 14 | 9 / 67 |
| `quiz_na_absolute` (câu) | 0 | 18 | 34 |
| `topic_longest_answer` (chủ đề / câu liệt kê) | 0 | 0 | 8 / 89 |
| `quiz_prompt_says_answer` (câu) | 23 | 10 | 8 |
| `quiz_asks_unspoken` (câu) | 3 | 8 | 0 |

`validate` cả kho: 0 lỗi, 658 → 821 cảnh báo; bỏ sáu mã mới thì đầu ra trùng từng dòng với bản `8d7ff02` (trừ dòng tổng).

Tỉ lệ bắt đúng dev tự đọc (tester lấy mẫu độc lập):

- `quiz_na_absolute`: 20/20 mẫu ngẫu nhiên đúng. Cả 52 dòng còn khoảng 2 báo nhầm: "vẫn ngon như mọi khi" (`nao-bo-va-giac-quan/03`), "chỉ một năm" (`vong-doi-va-sinh-san/08`, "chỉ" nghĩa là "vỏn vẹn"). Câu "chỉ là …" tính là đúng.
- `quiz_prompt_says_answer`: 20/20 đúng theo định nghĩa. Lưu ý phần lớn dòng Explorer là dạng gọi tên hình "Which one is a cave?" với nhãn "cave" (đúng kiểu ca mẫu hẻm núi); đây là cách Explorer dạy từ, sửa hay để là việc của content-editor → xem Thảo luận.
- `quiz_asks_unspoken`: đọc cả 11 dòng, 10 đúng. Báo nhầm: `am-thanh-quanh-ta/02` q1 (chữ "gibbon", "song" là khung cảnh, đáp án "air" đoán được từ nhãn ô).

## Câu phải đọc tay (cho content-editor ở lượt sửa quiz)

Câu hỏi ý mà bé chưa được đọc (chỉ có ở `examples` hay ở hình). Máy không kiểm; người soát quiz đọc và đối chiếu với câu chính, `fact` và Chơi.

| Câu | Ý chưa được đọc | Nguồn phán |
| --- | --- | --- |
| `content/discoverer/am-thanh-quanh-ta/02-am-thanh-di-toi-tai.md` q3 | rắn cảm nhận rung qua đất | tester đúng |
| `content/discoverer/am-thanh-quanh-ta/06-doi-va-ca-heo-nhin-bang-am-thanh.md` q3 | chim yến hang, cá voi trắng cũng phát tiếng lách cách (chữ "beluga" đã đọc ở thẻ Chơi bài 3, ý thì chưa) | tester đúng |
| `content/discoverer/anh-sang-bong-va-cau-vong/06-bong-doi-theo-gio.md` q3 | trời cam là Mặt Trời thấp | tester đúng |
| `content/discoverer/anh-sang-bong-va-cau-vong/08-cau-vong-anh-sang-co-nhieu-mau.md` q4 | thứ tự màu cầu vồng | tester đúng |
| `content/discoverer/bao-ve-thien-nhien/05-loai-dang-gap-nguy-hiem.md` q5 | cá voi lưng gù quay lại nhờ được bảo vệ | tester đúng (sát biên) |
| `content/explorer/goi-ten-va-nhom-dong-vat/04-ca-va-luong-cu.md` q5 | cóc là lưỡng cư | tester đúng (sát biên; DOK 2 chuyển ý có chủ đích) |
| `content/explorer/chuoi-thuc-an/04-so-sanh-cac-chuoi-thuc-an.md` q4 | mèo ăn chuột | bản rà 20/12; máy không thấy |

Hai ca khác của bản rà 20/12: nhộng (`lon-len/05` w1, `lon-len/04` q4) thì chữ "chrysalis" nay đã đọc ở bài 4 thẻ q4, người soát xem bé có hiểu không; "trăng đổi theo từng đêm" không tìm thấy câu nào hỏi trong bài hiện tại.

## Thảo luận

- (dev, 22/12) → content-editor, pm: lời dặn `multi_choice` đang lộ số đáp án. Bài chưa lưu kho: Discoverer 75 câu "Pick all the right answers." (đều nhiều đáp án) và 23 câu "Pick the right answer or answers." (đều một đáp án); Scientist 38 và 10, thêm 5 câu một đáp án dùng "Pick the answer that is true." / "Pick the right answer." / "Pick the question that works.". Đề xuất một lời dặn cho **mọi** câu `multi_choice`: "Pick the right answer or answers." · "Chọn đáp án đúng, có thể hơn một.". Lời này không bị `multi_choice_single_correct` bắt (không cần đổi luật cũ); sửa luôn `content/TEMPLATE.md` dòng `multi_choice` đang dặn giữ "Pick all the right answers." kể cả câu một đáp án (ngược với SK-166).
- (dev, 22/12) → content-editor: Explorer "Which one is a X?" với nhãn thẻ "X" (18 trong 23 dòng `quiz_prompt_says_answer` của Explorer). Nếu muốn giữ dạng gọi tên hình thì có thể tắt `prompt_says_answer` cho Explorer trong `rules.json`; dev để bật vì ticket yêu cầu bắt ca hẻm núi.

## Tester (22/12)

**Kết luận: FAIL** ở tiêu chí lấy mẫu, chỉ riêng luật 6 (`quiz_asks_unspoken`: 6/11, cần khoảng 9/11). Các tiêu chí khác đạt. Không chạy `build`/`tts`/simulator, không sửa code hay bài, không commit.

### Theo tiêu chí
| Tiêu chí | Kết quả | Bằng chứng |
| --- | --- | --- |
| Sáu luật, mức cảnh báo, test bắt / không bắt | Đạt | `test/quiz-lint.test.ts` có đủ ca cho sáu mã; `ISSUE_LEVELS` đều `warning` |
| 0 lỗi mới, mã cũ không đổi so `8d7ff02` | Đạt | worktree `8d7ff02`: 0 lỗi, 658 cảnh báo; nay 0 lỗi, 821. Bỏ sáu mã mới rồi `diff` (đã chuẩn hoá đường dẫn): chỉ khác dòng tổng. 821 − 658 = 163 |
| Luật 1, 2 khớp số nền (kiểm thêm luật 4) | Đạt | script đếm riêng từ markdown: luật 1 = 36 (28 + 8) / 4 / 0; luật 2 = 2 chủ đề Discoverer (14 câu), 9/9 chủ đề Scientist (67 câu); Na Discoverer 33 Đúng / 64 Sai; luật 4 = 8 chủ đề, 89 câu |
| Mẫu luật 3, 5, 6 | **Không đạt (luật 6)** | xem dưới |
| Báo cáo đủ ba phần, chạy lại ra cùng file | Đạt | chạy hai lần, `cmp` trùng nhau và trùng `docs/quiz-lint-2026-12-22.md` (163 cảnh báo, 32 chủ đề) |
| README, `npm test` | Đạt | content-schema 240/240; content-cli 912/912 + audio 20/20; typecheck cả hai sạch |

### Lấy mẫu (seed `19122`, `random.Random`, rút `na_absolute` trước rồi `prompt_says_answer`)
- **Luật 3: 18/20.** Báo nhầm: `anh-sang-bong-va-cau-vong/01` q6 ("bóng tối hoàn toàn" là tên trạng thái bài dạy, câu EN không có chữ tuyệt đối); `da-dang-su-song/01` q6 ("all" nằm ở tiền đề đúng "can all fly").
- **Luật 5: 19/20** (đạt theo mục đích "khớp chữ là đúng"). Báo nhầm: `lon-len/03` q5 ("baby": cả ba lựa chọn đều là con non). Ca lỏng nhưng vẫn tính đúng: `sinh-vat-song-o-dau/03` q5, `trai-dat-dang-nong-len/04` q5.
- **Luật 6: 6/11** (đọc cả 11 dòng).

| Dòng | Phán | Lý do |
| --- | --- | --- |
| `am-thanh-quanh-ta/02` q1 gibbon | nhầm | đáp án "air" có ở câu chính; "gibbon", "song" là khung cảnh |
| `am-thanh-quanh-ta/02` q3 snake | đúng | |
| `am-thanh-quanh-ta/06` q3 beluga, swiftlet | đúng | |
| `anh-sang-bong-va-cau-vong/05` q3 opaque, darkest | **nhầm** | "opaque" đã đọc ở bài 4 (câu chính ô Opaque) và ở Khởi động cùng bài "Which one is opaque?"; câu hỏi cũng nêu sẵn "Opaque things block light" |
| `.../06` q3 sunset | đúng | |
| `.../07` q3 puddle, ice | **nhầm** | Chơi cùng bài, ngay trước Quiz, bé xếp "Still puddle", "Smooth ice" vào "Clear reflection" |
| `.../08` q4 thứ tự màu | đúng | |
| `bao-ve-thien-nhien/05` q5 humpback | đúng (sát biên) | |
| `co-the-cua-em/01` q5 babies, kittens, milk | **nhầm** | câu ôn bài `dong-vat-co-vu`, ô Milk: câu chính "Baby mammals drink milk from their mother." đã đọc. Thông báo "Học không nói chữ này ở đâu khác" là sai |
| `goi-ten-va-nhom-dong-vat/04` q1 perch | nhầm | chọn "cá" bằng vây, đã dạy; "perch" chỉ là tên loài trên thẻ |
| `.../04` q5 toad | đúng (sát biên) | DOK 2 chuyển ý có chủ đích |

Kể cả tính perch là đúng thì 7/11 = 64%. Dev ghi 10/11.

### Lỗi (→ dev)
1. **Lỗi (chặn ticket).** `tools/content-cli/src/validate/quiz-lint.ts:162-171` và `:261`: `ôn bài <slug>, ô X` trỏ sang chủ đề khác không được tìm (`lessons` chỉ gồm bài cùng chủ đề). 34/106 dòng `ôn bài …, ô` trong kho là khác chủ đề. Khi không thấy bài được nêu, `named` rỗng nên còn có thể khớp nhầm một ô trùng nhãn ở chủ đề hiện tại. Tái hiện: `validate content/explorer/co-the-cua-em` → `01…md:478 quiz_asks_unspoken` chữ "milk". Mong đợi: không báo. README và test chỉ kiểm ôn bài cùng chủ đề.
2. **Lỗi (chặn ticket).** `quiz-lint.ts:206-215`, `:263`: "đã nghe" chỉ tính Học và Từ mới, bỏ chữ của Chơi (trước Quiz) và Khởi động cùng bài. Tái hiện: `anh-sang-bong-va-cau-vong/07` q3 và `05` q3 ở trên. Mong đợi: câu Quiz tính cả nhãn thẻ Chơi và chữ Khởi động; chữ của bài trước trong chủ đề (ví dụ "opaque") nên cân nhắc.
   Sửa 1 và 2 thì theo đọc tay còn khoảng 6/8, vẫn dưới 80%: cần xét thêm "perch" (tên loài trong nhãn đáp án) và "gibbon, song" (khung cảnh), hoặc chỉnh luật khác rồi đọc lại cả danh sách.

### Góp ý
- Luật 3 chỉ xét lời Na nên bỏ Explorer: `co-the-cua-em/02` q6 "Your whole body is just one part.", `.../05` q6 "Senses are only for nice things." đoán được cùng kiểu ("just" cũng chưa có trong danh sách). Đúng phạm vi ticket, để pm quyết.
- `quiz-lint.ts:121`: một lựa chọn sai lặp một chữ bất kỳ của câu hỏi là tắt cả câu, kể cả khi chữ khác vẫn lộ đáp án. Có thể bỏ sót.
- `quiz-lint.ts:298` chỉ đo `label.en`; độ dài nhãn VI chưa được kiểm.
- Bỏ sót: đọc Khởi động + Quiz của 15 bài ngẫu nhiên (cùng seed `19122`, trong 141 bài không có dòng luật 3/5/6): không thấy ca rõ ràng nào của luật 5; luật 3 chỉ có hai câu Explorer nêu trên; luật 6 chưa đối chiếu Học cho 15 bài này.

### `quiz_lint` trong `content/rules.json` và gói
- `build` chép nguyên `rules` vào `manifest.rules` (`src/build/command.ts`, khối `body`), nên lần `build` sau `manifest.json` có thêm `quiz_lint` và `content_version` đổi. Phiên bản từng gói chủ đề không đổi.
- App không giải mã `rules` của manifest (`ContentKit/PackManifest.swift` chỉ đọc `schema_version`, `content_version`, `generated_at`, `topics`, `assets`; khoá lạ bị bỏ qua). Không ảnh hưởng app. Chưa chạy `build` để xác nhận.
- Đã kiểm: `LearnFact.onByAgeGroup` bật Explorer, Discoverer, tắt Scientist; `groupSpoken` bỏ `examples` khi có `fact`. Đúng như dev ghi.

## Vòng 2 (dev, 22/12): sửa luật 6 sau khi tester FAIL

**Kết luận: máy không làm tốt được luật này, đề xuất pm bỏ `quiz_asks_unspoken` khỏi `validate`** (tắt bằng cách xoá khoá `asks_unspoken` trong `content/rules.json`; chưa xoá, chờ pm). Số đúng nay 5/6, nhưng mẫu quá nhỏ và luật không bắt được ca nào trong ba ca thật của bản rà 20/12 mục 3.6.

### Đã sửa (thay định nghĩa ở quyết định ngày 22/12 phía trên)
- Lỗi 1: ô được tìm trong bài mà dòng `>` nêu (`chủ đề/bài`, slug, `*tên bài*`, `*tên chủ đề* bài N`, `bài N`), kể cả chủ đề khác, đọc từ thư mục nội dung. Nêu bài mà không tìm thấy thì bỏ qua câu dẫn đó. Chạy từng chủ đề (Explorer, Discoverer) và chạy cả kho cho cùng các dòng luật 6 (đã `diff`). Đường JSON không có dòng `>` nên luật không chạy ở đó.
- Lỗi 2: "đã nghe" gồm Khởi động đứng trước; câu Quiz thêm Học, "Từ mới" (nay chỉ `term_keys`) và Chơi (nhãn giỏ, nhãn thẻ, đề, lời Na; không tính `feedback`); các bài trước trong chủ đề; bài được dòng dựa trên nhắc. Nhãn lựa chọn: Explorer chỉ tính đáp án đúng (thẻ ảnh không in tên, `ExplorerQuestionStep`), Discoverer tính mọi nhãn. Không tính gợi ý, giải thích (tuỳ bé trả lời). Câu Khởi động không còn được tính Học của chính bài.
- Câu có đáp án đúng để gọi tên (chọn một, chọn nhiều, điền chữ): chỉ báo khi chính đáp án có chữ chưa nghe. Đây là chỗ siết duy nhất, để bỏ ca "gibbon", "song"; không siết thì 5/7.

### Đọc lại cả danh sách (6 dòng)
| Dòng | Phán | Lý do |
| --- | --- | --- |
| `am-thanh-quanh-ta/02` q3 snake | đúng | rắn cảm nhận rung đất chỉ có ở ví dụ |
| `am-thanh-quanh-ta/06` q3 cave, swiftlet | đúng | chim yến hang chỉ có ở ví dụ ô Bats ("beluga" nay tính đã nghe: thẻ Chơi bài 3) |
| `anh-sang-bong-va-cau-vong/06` q3 orange, sunset | đúng | trời cam lúc hoàng hôn chỉ có ở ví dụ ô Low Sun |
| `anh-sang-bong-va-cau-vong/08` q4 violet, blue, yellow | đúng | thứ tự màu chỉ có ở ví dụ ("green" đã nghe) |
| `goi-ten-va-nhom-dong-vat/04` q1 perch | nhầm | chọn bằng vây, không cần biết tên "perch"; không tách được bằng máy khỏi ca "toad" mà không viết luật riêng |
| `goi-ten-va-nhom-dong-vat/04` q5 toad | đúng (sát biên) | cóc là lưỡng cư chỉ có ở ví dụ |

Dòng cũ đã mất: "gibbon, song", "opaque, darkest", "puddle, ice", "babies, kittens, milk" (bốn ca nhầm của tester) và "humpback, whales" (tester chấm đúng sát biên: chữ đã đọc ở câu "Humpback whales swim to warm seas…" bài 2 cùng chủ đề, dù ý "được bảo vệ nên quay lại" thì chưa dạy).

### Ba ca thật của bản rà 20/12 mục 3.6
| Ca | Trong bài hiện tại | Luật có bắt | Vì sao |
| --- | --- | --- | --- |
| Nhộng | `lon-len/05` w1 "What comes out of a chrysalis?", `lon-len/04` q4 | không | dòng `>` dẫn hình và câu chính, không dẫn `ví dụ`; chữ "chrysalis" nay đã đọc ở nhãn thẻ và gợi ý q4 bài 4 |
| Trăng đổi theo từng đêm | không tìm thấy câu nào hỏi ý này trong đề các chủ đề Explorer; "night by night, its shape changes" còn là ví dụ ở `bau-troi-ngay-va-dem/04` | không | không có câu để bắt |
| Mèo ăn chuột | `chuoi-thuc-an/04` q4 "Who else eats mice?" đáp án cat | không | dòng `>` dẫn hình ghép và `fact`, không dẫn `ví dụ`; chữ "cat" đã đọc ở bài 3 ("like a cat"). Thiếu là ý "mèo ăn chuột", so chữ không thấy |

Đã thử bỏ điều kiện dòng `>` phải dẫn `ví dụ`: 34 dòng, phần lớn là chữ khung cảnh, vẫn không có ca mèo hay nhộng.

### Danh sách đọc tay nên giữ cho content-editor nếu bỏ luật
`am-thanh-quanh-ta/02` q3 (rắn) · `am-thanh-quanh-ta/06` q3 (yến hang) · `anh-sang-bong-va-cau-vong/06` q3 (trời cam) · `.../08` q4 (thứ tự màu) · `bao-ve-thien-nhien/05` q5 (cá voi được bảo vệ) · `goi-ten-va-nhom-dong-vat/04` q5 (cóc) · `chuoi-thuc-an/04` q4 (mèo ăn chuột).

Năm luật kia: các dòng cảnh báo giống hệt vòng 1. `validate` cả kho: 0 lỗi, 816 cảnh báo (658 cũ + 158); bỏ sáu mã mới thì chỉ khác dòng tổng so với trước ticket. `docs/quiz-lint-2026-12-22.md` sinh lại, chạy hai lần trùng nhau. content-cli 915/915 + audio 20/20, typecheck sạch; content-schema 240/240.

## Số cuối sau khi gỡ luật 6 (dev, 22/12)

- Đã gỡ hẳn: mã, `ISSUE_LEVELS`, `ARCHIVED_SKIPS`, phần tìm ô và gom chữ đã nghe trong `quiz-lint.ts`, phần đọc dòng `>` và thư viện bài trong `markdown/check.ts` và `files.ts`, khoá `asks_unspoken` trong `content/rules.json` và schema, test, README. `related` trong `check.ts` / `source.ts` giữ vì `topic_na_balance` và `topic_longest_answer` cần.
- `validate` cả kho: 0 lỗi, 810 cảnh báo (658 cũ + 152). Dòng của năm luật giống hệt vòng 1 và 2; bỏ năm mã thì chỉ khác dòng tổng so với trước ticket.
- `docs/quiz-lint-2026-12-22.md` sinh lại, chạy hai lần trùng nhau.
- `npm test`: content-cli 909/909 + audio 20/20, content-schema 240/240; typecheck hai gói sạch.

## Tester vòng 2 (22/12)

**Kết luận: PASS.** Luật 6 đã bỏ theo quyết định pm; năm luật còn lại đạt tiêu chí (tỉ lệ lấy mẫu luật 3: 18/20, luật 5: 19/20 giữ từ vòng 1, không lấy lại). Không chạy `build`/`tts`/simulator, không sửa code hay bài, không commit.

| Kiểm | Kết quả | Bằng chứng |
| --- | --- | --- |
| Không còn dấu vết luật 6 | Đạt | grep `asks_unspoken`, `namedLessons`, `citedUnspoken`, `heardInLearn`, `itemNotes`, `unspoken`… trong `tools/content-cli`, `packages/content-schema`, `content/rules.json`: 0 dòng. Đọc lại `quiz-lint.ts` và diff: không còn hàm hay tham số riêng của luật 6; `related` còn dùng cho hai luật chủ đề và script báo cáo |
| Năm luật giống vòng 1 | Đạt | `diff` các dòng cảnh báo năm mã giữa đầu ra vòng 1 và nay: trùng hoàn toàn (152 dòng). Đếm theo nhóm: 36/4/0 · 0/2/9 · 0/18/34 · 0/0/8 · 23/10/8 |
| Mã cũ và lỗi | Đạt | worktree `8d7ff02` (đã gỡ): 658 cảnh báo; nay 0 lỗi, 810. Bỏ năm mã thì chỉ khác dòng tổng |
| Script báo cáo | Đạt | chạy ra file trùng từng byte với `docs/quiz-lint-2026-12-22.md` (152 cảnh báo, 32 chủ đề) |
| `npm test`, typecheck | Đạt | content-schema 240/240; content-cli 909/909 + audio 20/20; typecheck hai gói exit 0 |
| "Câu phải đọc tay" (7 câu) | Đạt | mở từng bài: đúng file, đúng số câu, đúng mô tả |

### "Câu phải đọc tay": đã đối chiếu
Dòng của `### qN`: rắn `am-thanh-quanh-ta/02:383` · yến hang `.../06:402` · trời cam `anh-sang-bong-va-cau-vong/06:401` · thứ tự màu `.../08:453` · cá voi `bao-ve-thien-nhien/05:518` · cóc `goi-ten-va-nhom-dong-vat/04:487` · mèo ăn chuột `chuoi-thuc-an/04:473`.
- Ý của cả bảy câu chỉ nằm ở `examples` của ô có `fact` (app không đọc) hoặc ở hình. "a cat watches for mice" (`chuoi-thuc-an/01`) cũng thuộc ô có `fact`.
- Chữ "beluga" đúng là đã đọc ở thẻ Chơi bài 3.
- Cá voi vẫn là ca sát biên: câu chính "With help, some species have come back." đã đọc, chỉ ví dụ riêng về cá voi lưng gù là chưa.

### Góp ý (không chặn)
- `tools/content-cli/src/validate/quiz-lint.ts:32`: trường `items?` của kiểu `Item` không còn chỗ dùng (chỉ phục vụ luật 6), nên xoá.
- Các góp ý vòng 1 về luật 3 (Explorer), `quiz-lint.ts` phần bỏ qua của luật 5 và độ dài nhãn VI vẫn để pm quyết.

## Nghiệm thu (pm, 22/12)
- Đạt với năm luật; luật 6 bỏ theo quyết định ở trên (đổi phạm vi, không phải đạt).
- Đã xoá trường `items?` thừa trong `quiz-lint.ts` theo góp ý của tester.
- Chuyển sang lượt sửa quiz: danh sách `docs/quiz-lint-2026-12-22.md`, mục "Câu phải đọc tay", lời dặn chung cho `multi_choice` (kèm sửa `content/TEMPLATE.md`), quyết định giữ hay bỏ dạng "Which one is a X?" ở Explorer, hai câu Explorer có chữ tuyệt đối mà luật 3 không xét.
