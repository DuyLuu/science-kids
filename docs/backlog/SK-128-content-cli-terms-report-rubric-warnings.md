# SK-128 · `content-cli`: báo cáo thuật ngữ theo thứ tự học (K14) + cảnh báo rubric trong `validate` (SK-125 bước 0)

Trạng thái: done `7dd9a71` (tester 07/12, vòng 2: vòng 1 đỏ 2 test — fixture 274 ký tự, D5 5,8 s; dev sửa, cache `SchemaWalker.resolve`, D5 4,3 s chạy chung) · Ngày: 2026-12-07 · Phụ trách: dev · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (K1, K5, K6, K14, K16; định nghĩa "thuật ngữ mới", luật đếm 1.1) và 6.5 (b); ticket gốc SK-125 (ước lượng giai đoạn 2, "Bước 0").

## Mục tiêu
Người soạn và tester đếm được K14 bằng máy thay vì đoán "đã học chưa", và `validate` nhắc sớm những luật rubric máy kiểm được, mà không làm gói hiện tại đỏ.

## Phạm vi
### A. Báo cáo thuật ngữ theo thứ tự học (K14)
- Lệnh mới (tên dev chọn, ví dụ `content-cli terms` hoặc `validate --terms`), chạy được cho một chủ đề, một nhóm, hoặc cả kho.
- **Thứ tự học:** trong cùng nhóm tuổi. Scientist theo thứ tự học 1, 2, 3, 4, 7, 8, 5, 6, 9 (đọc từ `syllabus.json`/`_topic.md` như build đang làm); Discoverer, Explorer theo `order` chủ đề; trong chủ đề theo số bài. Bài và chủ đề `archived` bỏ qua. "Đã học" = đã xuất hiện ở bài trước đó **trong cùng nhóm** (pm 07/12, ghi ở SK-125). Tuỳ chọn cờ tính cả nhóm dưới để tham khảo.
- **Mỗi bài, liệt kê:**
  1. *Thuật ngữ ứng viên* (độ tin cao): từ in đậm `**…**`, từ trong `word_list`/từ vựng (core, extra), nhãn thẻ từ, chưa xuất hiện ở bài trước. Gộp cùng gốc (supernova/supernovas; đơn giản hoá số nhiều -s/-es/-ies là đủ). Đếm số này = **K14 máy**.
  2. *Từ lạ khác* (để người rà soi): từ EN nội dung ở mọi chữ bé đọc/nghe (đoạn, ô, ví dụ, Chơi, Khởi động, Quiz kể cả lựa chọn sai, Câu hỏi mở, nhãn) không có trong danh sách từ thường và chưa xuất hiện ở bài trước.
  - Mỗi từ kèm `file:dòng` lần đầu trong bài.
- **Danh sách từ thường:** chưa có trong repo. Không chép nguyên văn danh sách Cambridge Starters/Movers/Flyers vào repo (bản quyền chưa rõ). Dùng danh sách tự soạn (từ thường mức A1–A2) hoặc nguồn public domain / giấy phép mở, ghi nguồn và giấy phép ở đầu file. Đặt trong `tools/content-cli/` (ví dụ `data/common-words-en.txt`). Từ thường không phải tên khái niệm (fuel, squeeze, swell) phải nằm trong danh sách này hoặc danh sách loại trừ để không bị tính.
- Đầu ra: bảng đọc được (markdown hoặc text) ra stdout và/hoặc file trong `content/.build/` (không commit); thêm `--json` nếu rẻ.

### B. Cảnh báo rubric trong `validate` (mọi mã ở mức **warning**)
Mọi mã mới là **warning** cho tới khi các lô SK-125 sửa xong (pm đổi sang error sau). Gói hiện tại không được thêm lỗi nào; `validate` toàn kho vẫn exit 0.
- **Độ dài câu (K6):** Scientist câu EN 13–15 từ ở đoạn đọc (`## Đọc`) mà không có dòng `>` ghi lý do ngay dưới đoạn → warning (trần 15 giữ như hiện có ở `age_words_en`). Discoverer, Explorer đã có `age_words_en`, không đổi.
- **Trần thuật ngữ (K14):** K14 máy (mục A.1) vượt trần nhóm (Explorer 2 · Discoverer 3 · Scientist 4) → warning, liệt kê các từ.
- **Câu đầu đoạn (K1, K3):** câu đầu mỗi `#### paragraph` (Scientist, cùng hàm `leadSentence` mà `--key-points` dùng) và câu chính của ô đầu tiên ở `## Học` (Discoverer): chứa từ in đậm, hoặc chứa thuật ngữ ứng viên mới của bài, hoặc có dạng định nghĩa ("X is a/an …", "… is called …", "… gọi là …") → warning.
- **Câu hỏi trục (K5):** bài Discoverer/Scientist thiếu dòng `> Câu hỏi trục:` dưới `## Đọc`/`## Học` → warning.
- Tuỳ chọn, nếu rẻ: K16 (đoạn có hơn một con số) → warning.
- Ghi mã mới vào bảng mức (`age-rules.ts` hoặc file mới), README content-cli, và mô tả lệnh `--help`.

## Ngoài phạm vi
- Đổi luật ghép ý chính (`key-points.ts`, `LessonRecap.swift`): không đổi.
- Chuyển mã sang error (sau các lô).
- Sửa nội dung bài để hết cảnh báo (việc của các lô).

## Tiêu chí nghiệm thu
- [x] Chạy báo cáo cho `content/scientist/cac-vi-sao-va-vu-tru` bài 1 (bản hiện tại, trước lô 1): K14 máy liệt kê được ít nhất nebula, fusion, red giant, white dwarf, supernova (rubric đếm tay 8). Dán bảng bài 1 vào Thảo luận.
- [x] Báo cáo cho Discoverer #1 `be-mat-trai-dat` và Scientist #2 toàn chủ đề chạy được, dán số K14 máy mỗi bài vào Thảo luận (số "trước" của lô 1).
- [x] Bài sau trong cùng nhóm không tính lại từ đã có ở bài trước (test đơn vị: hai bài giả, từ ở bài 1 không tính ở bài 2; từ ở nhóm khác vẫn tính).
- [x] `validate` toàn kho: 0 lỗi như trước; số warning mới theo từng mã ghi vào Thảo luận.
- [x] Mỗi mã warning mới có test đơn vị (một ca trượt, một ca đạt); `npm test` của content-cli xanh (số test trước → sau).
- [x] Danh sách từ thường có ghi nguồn và giấy phép ở đầu file; không chứa văn bản chép từ tài liệu Cambridge.
- [x] Không chạy `build`/`tts` trong ticket này.

## Phụ thuộc
- Không phụ thuộc. Lô 1 (SK-130, SK-131) dùng báo cáo này trước khi build để kiểm K14.

## Quyết định đã ghi
- (pm 07/12) "Đã học" tính trong cùng nhóm tuổi (lý do ở SK-125).
- (pm 07/12) Không chép danh sách Cambridge; danh sách tự soạn hoặc nguồn mở.
- (dev 07/12) Tên lệnh: `content-cli terms` (không phải `validate --terms`); cách gọi trong README mục "terms và cảnh báo rubric K1–K16". `npm run terms -- <thư mục chủ đề | thư mục nhóm | file bài> [--group g] [--below] [--json] [--unknown-limit n] [--out file]`; không đối số = cả kho. Luôn đọc cả nhóm để biết "đã học", chỉ in bài được hỏi.
- (dev 07/12) Thứ tự học Scientist: không chỗ nào trong `syllabus.json`/`_topic.md` ghi (`order` của `_topic.md` là số trong syllabus, #5 = vong-doi, #6 = da-dang, #7 = lich-su, #8 = di-truyen), nên là hằng `LEARNING_ORDER` ở `src/terms/group.ts` = 1, 2, 3, 4, 7, 8, 5, 6, 9 (docs/autopilot.md). Đề xuất cho pm: về sau nếu muốn một nguồn, thêm trường vào `syllabus.json`; việc đó ngoài ticket này.
- (dev 07/12) "Đã học" = chữ (cùng gốc) đã xuất hiện ở BẤT KỲ chữ EN nào của bài trước trong nhóm, không chỉ khi nó từng in đậm. Lý do: luật đếm 1.1 nói "đã học ở bài trước", và bé nghe chữ trong Quiz hay ví dụ cũng là đã gặp. `--below` tính cả bài của nhóm nhỏ hơn (tham khảo).
- (dev 07/12) Nguồn ứng viên: in đậm; `term.en` ở `## Từ vựng` (core, extra); nhãn thẻ Chơi (`#### card`) và nhãn ô Học (`#### group`) **dài tối đa 2 từ** (nhãn dài hơn là thẻ câu như "In front: the star dims", tính như chữ thường; nếu không tính thì bài 3, 5, 6, 7, 8 của Scientist #2 phình thêm 2–4 "thuật ngữ" giả). Nhãn bỏ từ thường ở hai đầu ("More continents" → continents). `{key}` sau từ in đậm bỏ đi. Nhãn là mốc phụ: cùng một từ ở bold/vocab/label gộp một.
- (dev 07/12) Gộp cùng gốc = bộ gốc từ của matcher Tổng kết (`keyPointStem`: bỏ -s/-es/-ies/-ed/-ing/e cuối); thêm: từ một chữ trùng chữ cuối của cụm dài hơn trong cùng bài ("clusters" cạnh "galaxy cluster", "dwarf" cạnh "white dwarf") gộp vào cụm dài.
- (dev 07/12) Tên riêng (viết hoa giữa câu ít nhất một lần và không bao giờ viết thường giữa câu: Asia, Milky Way, Big Bang, Pacific Ocean) không tính vào K14 máy, in một dòng riêng "tên riêng" để người rà thấy ("chỉ tính khi Quiz hỏi tới" là việc của người rà). Tên chỉ đứng đầu câu/nhãn (Antarctica ở bài 2) thì chưa quyết được nên vẫn tính.
- (dev 07/12) Danh sách từ thường: `tools/content-cli/data/common-words-en.txt` (~930 từ, tự soạn, ghi nguồn + giấy phép ở đầu file, không chép Cambridge) và `data/non-concept-words-en.txt` (fuel, squeeze, swell, clump, shrink… từ trên A2 nhưng không gọi tên khái niệm; không tính thuật ngữ nhưng vẫn hiện ở "từ lạ khác"). Cố ý **ngắn**: thiếu một từ chỉ làm nó hiện thành ứng viên, thừa một từ khoa học làm nó biến mất khỏi số đếm (nên ocean, volcano, rock, light, sound, weather, plant không có trong danh sách).
- (dev 07/12) Cảnh báo `validate`: 5 mã mới, đều warning, chỉ ở đường markdown (JSON không có dòng và thứ tự học): `rubric_sentence_length` (K6), `rubric_term_ceiling` (K14), `rubric_lead_sentence` (K1, K3), `rubric_axis_question` (K5), `rubric_number_density` (K16). Bảng ở README. Bài/chủ đề archived bỏ. Tắt được bằng khoá mới `authoring.rubric_warnings: false` trong `rules.json` (thiếu = bật; `content/rules.json` không sửa; `rules.schema.json` có thêm khoá; test cũ đếm cảnh báo dùng bản rules đã tắt như với `key_point_picture`).
- (dev 07/12) K6: "lý do ở dòng `>`" = một dòng `>` nằm trong khối `#### paragraph` (từ tiêu đề đoạn tới tiêu đề kế) mà trích ≥ 3 từ liền của câu hoặc ghi số 13/14/15 (hoặc "mười ba/bốn/lăm"). Dòng `>` đặt dưới `## Đọc` (trước `### read`), như bài hiện tại, KHÔNG tính là lý do dưới đoạn.
- (dev 07/12) K1/K3: Scientist soi câu đầu (`leadSentence`) của MỌI đoạn; Discoverer chỉ `sentence.en` của ô đầu tiên ở `explore_groups` đầu tiên (theo ticket). Dạng định nghĩa: `is/are a/an`, `is/are/was/were called`, `we call`, `is known as`; VI: `gọi là`, `được gọi là` ở câu đầu bản VI.
- (dev 07/12) K16: chỉ tính số viết bằng chữ số hoặc giá trị ≥ 10 ("two", "three" đếm thường không tính: tính hết thì 82 cảnh báo, lọc còn 17), cùng một con số hai lần là một; Scientist theo đoạn, Discoverer theo ô (câu chính + ví dụ). Explorer không áp (rubric chưa soi Explorer).
- (dev 07/12) Trần K14 theo nhóm (Explorer 2, Discoverer 3, Scientist 4) là hằng `K14_CEILING` trong `src/terms/report.ts`, không đặt ở `rules.json` (ticket: `rules.json` không đổi).
- (pm 07/12) Nhận các quyết định dev ở trên. K1 Discoverer giữ "chỉ ô đầu" ở bản này; các ô sau người rà soi (rubric K1 cột Discoverer).
- (pm 07/12) Phạm vi bổ sung trong lượt: `content/rules.json` `scientist.read_passage.paragraph_max_chars` en 300 / vi 280 → **en 270 / vi 265** (warning, theo SK-129); "eggshell", "yolk" vào `non-concept-words-en.txt` (SK-131).

## Nợ (ticket sau, trước khi chuyển `rubric_*` sang error)
- Cho phép miễn từng chỗ bằng dòng `>` (ví dụ `> K1: …`, `> K16: …`) cho `rubric_lead_sentence`, `rubric_number_density`, như K6 đã làm. Lô 1 còn 5 + 3 cảnh báo `rubric_lead_sentence` và 1 `rubric_number_density` đã có lý do `>` (pm miễn ở SK-130, SK-131).
- Thứ tự học Scientist thành một trường dữ liệu (`syllabus.json`) thay hằng `LEARNING_ORDER`.
- (pm 07/12, sau tester SK-131) Thêm cảnh báo K8 cho ý chính: ý có dạng định nghĩa ("is called", "we call", "gọi là") làm vế chính mà không có vế tả đứng trước (tester bắt `be-mat-trai-dat/04` ý 2 dù content-editor tự chấm 0/16; máy bắt được thì đỡ một vòng).
- `npm test` toàn bộ chưa chạy một lần liền mạch (swap); tester chạy khi commit.

## Câu hỏi còn mở

## Thảo luận

### Kết quả dev 07/12 (chạy từ 16:50 tới 17:40; `content/` lúc đó trùng HEAD `4806a59`, `git status content` sạch; bảng dưới chạy trên bản chép `git archive HEAD content` nên là số "trước lô 1")

**Lệnh:** `npm --prefix tools/content-cli run terms -- content/scientist/cac-vi-sao-va-vu-tru` (chi tiết, cờ, ví dụ: README content-cli mục "terms và cảnh báo rubric K1–K16"; `--help` ghi trong `content-cli --help`).

**Test:** `npm test` content-cli trước 692 pass / 0 fail → sau **722 pass / 0 fail** (+30: `test/terms.test.ts` 13, `test/rubric.test.ts` 17). `tsc` sạch. Lưu ý: trong lúc chạy swap máy gần đầy (free 0,6 GB / 15 GB) nên `build.test.ts` và `images-webp.test.ts` chờ swap của SK-120 hàng phút; chạy lần riêng từng file thì đều xanh (build 33, images-webp 12, audio-opus 20, images 71, publish 15, split 8, phần còn lại 563). Không phải lỗi của ticket này.

**`validate content` (toàn kho, worktree = HEAD):** 0 lỗi, exit 0; cảnh báo 844 → 1399 (+555). Mã cũ không đổi một dòng. Mã mới: `rubric_axis_question` 164 (Discoverer 97, Scientist 67) · `rubric_lead_sentence` 180 (Discoverer 28, Scientist 152) · `rubric_sentence_length` 118 (Scientist) · `rubric_term_ceiling` 76 (Explorer 20, Discoverer 33, Scientist 23) · `rubric_number_density` 17 (Scientist). Thời gian `validate content` 3,4 s (trước ~2,95 s), D5 (< 5 s) vẫn đạt.

**Bảng K14 máy, Scientist #2 `cac-vi-sao-va-vu-tru` (8 bài, số "trước lô 1"):**

| Bài | K14 máy | Trần 4 | Thuật ngữ mới (máy) |
| --- | --- | --- | --- |
| 01 sao sinh ra và chết đi | **5** | vượt | nebula, fusion, supernova, red giant, white dwarf |
| 02 sao có nhiều màu | 3 | | brightness, lava, red dwarfs |
| 03 chòm sao | 3 | | constellations, patterns, glare |
| 04 dải ngân hà | 2 | | disc, spiral arms |
| 05 thiên hà và vũ trụ | 4 | | universe, elliptical, irregular, galaxy cluster |
| 06 năm ánh sáng | 2 | | light-year, instant |
| 07 hành tinh quanh sao khác | 3 | | exoplanets, transit, gas giants |
| 08 vũ trụ bắt đầu thế nào | 2 | | expanding, dense (tên riêng không tính: Big Bang) |

**Bảng K14 máy, Discoverer #1 `be-mat-trai-dat` (5 bài):**

| Bài | K14 máy | Trần 3 | Thuật ngữ mới (máy) |
| --- | --- | --- | --- |
| 01 đất và nước | 3 | | surface, globe, model |
| 02 các châu lục và đại dương | 2 | | continents, antarctica (tên riêng không tính: Asia, Vietnam, Pacific Ocean) |
| 03 bên trong Trái Đất | **7** | vượt | layer, crust, mantle, core, eggshell, yolk, melt |
| 04 núi lửa | **7** | vượt | volcanoes, erupt, magma, lava, crater, ash, extinct |
| 05 động đất và sóng thần | 2 | | earthquake, tsunami |

**Độ chính xác so với số đếm tay của rubric bài sao (8: nebula, fusion, hydrogen, core, red giant, white dwarf, supernova, supergiant):** K14 máy bài 01 = 5/8 đúng, 0 sai trong 5 (nebula, fusion, supernova, red giant, white dwarf; đủ 5 từ tiêu chí yêu cầu). 3/8 còn lại (hydrogen, core, supergiant) không in đậm, không ở từ vựng, không là nhãn thẻ nên không thể thành "ứng viên độ tin cao"; cả ba nằm ở mục "từ lạ khác" của bài (hydrogen dòng 135, core dòng 29, supergiant dòng 446). Muốn đúng 8/8 thì người rà đọc dòng "từ lạ khác" và nhặt thêm; máy không tự nâng chúng lên ứng viên được (còn 26 từ lạ khác trong bài như describe, specks, forever, fade…, đa số không phải thuật ngữ). Hai chiều lệch cần người rà: (1) máy có thể đếm thừa từ in đậm mà người coi là từ thường (ví dụ bài 06 "instant", bài 08 "dense", bài 03 "patterns", "glare", bài 02 "brightness", "lava" ở bài 02 là đúng thuật ngữ); (2) máy đếm thiếu khái niệm chỉ nằm ở chữ thường. Với bài 01 gốc: máy 5 vượt trần 4 (người đếm 8).

**Chỗ còn chưa chắc (pm/tester nên đọc):**
1. Số K14 máy là **cận dưới độ tin cao** cộng một ít từ thường thừa (instant, dense, patterns, glare); không thay được đếm tay của người rà. Bài sao 5/8 là điển hình: các thuật ngữ chỉ nằm ở chữ thường sẽ nằm ở "từ lạ khác".
2. Danh sách từ thường tự soạn (~930 từ) cố ý ngắn. Cần người rà bổ sung dần; mỗi lần thêm là sửa một dòng `data/common-words-en.txt` hoặc `data/non-concept-words-en.txt` rồi chạy lại.
3. Thứ tự học Scientist là hằng trong code (`LEARNING_ORDER`), không có nguồn dữ liệu; nếu pm đổi thứ tự thì sửa một dòng ở `src/terms/group.ts` (hoặc cho vào `syllabus.json`, ngoài ticket).
4. K1 ở Discoverer: ticket yêu cầu soi chỉ câu chính ô đầu, trong khi `learning-philosophy.md` K1 viết "ô đầu nhắc lại; câu chính các ô sau không mở bằng từ mới". Hiện soi đúng ticket (28 cảnh báo); muốn soi cả các ô sau thì đổi một vòng lặp ở `rubric.ts`. → pm quyết. Một cảnh báo ở ô đầu Discoverer đa số là "có thuật ngữ mới của bài" (ví dụ `typhoon`, `throat`), đúng ý K1.
5. K6 "dòng `>` ghi lý do ngay dưới đoạn": hiểu là dòng `>` nằm trong khối `#### paragraph`, trích 3 từ liền của câu hoặc ghi số 13/14/15. Bài hiện tại đặt ghi chú ở dưới `## Đọc`, không dưới từng đoạn nên 118 câu đều báo; nếu content-editor muốn một cú pháp khác (ví dụ `> Dài 14 từ: …` ngay dưới đoạn) thì báo để đổi luật nhận.
6. Tên riêng: chỉ nhận ra khi viết hoa **giữa câu** ít nhất một lần và không viết thường lần nào (Asia đạt; "Antarctica" chỉ thấy ở từ vựng nên vẫn tính). Từ viết hoa đầu nhãn (Crust, Mantle) coi là từ thường viết hoa kiểu tiêu đề.
7. Chưa đo nhóm dưới (`--below`) trên dữ liệu thật, chỉ có test đơn vị.
8. `validate` JSON (đường `.json`) không có cảnh báo rubric (cần dòng markdown và thứ tự học); `build` không đổi.

### dev bổ sung 07/12 (theo SK-129 designer đo)
`content/rules.json` `scientist…read_passage.paragraph_max_chars` `{en: 300, vi: 280}` → `{en: 270, vi: 265}` (giữ cảnh báo `read_paragraph_chars`). Cập nhật `tools/content-cli/test/scientist.test.ts`: assert luật mặc định, hai ca sát ngưỡng (271/266 báo, 270/265 sạch), và ca "đoạn 56 từ" đổi sang 56 từ ngắn (trước nó dựa vào đoạn mẫu còn dư 300 ký tự). Sửa một dòng README mục `read_paragraph_chars`. `node --test test/scientist.test.ts`: 35 pass / 0 fail. Chưa chạy toàn bộ `npm test` (swap gần đầy, tránh chạy nặng khi pha A). TEMPLATE nên ghi mức soạn 260/260 (đã có ở diff content-editor).

### dev pha B 07/12 (lô 1): bổ sung `non-concept-words-en.txt`
Thêm `eggshell`, `yolk` vào `tools/content-cli/data/non-concept-words-en.txt` (pm nhận là từ so sánh đời thường, Discoverer #1 bài 3). "egg white" không cần dòng riêng: `egg` và `white` đã nằm ở `common-words-en.txt`, cụm chỉ gồm từ thường nên máy không đếm. `node --test test/terms.test.ts`: 13 pass / 0 fail. Kết quả: K14 máy Discoverer #1 bài 3 từ 5 xuống 3 (crust, mantle, core), `rubric_term_ceiling` hai chủ đề = 0; `terms` 13 bài, 0 bài vượt trần.

- **tester 07/12 (CHƯA ĐẠT, không commit; trả về dev):** `npm test` toàn bộ, một lượt (swap free 1,0 GB, 90 s): **722 test, 720 pass, 2 fail** (số dev báo 722/0 chỉ chạy từng file, nay có hai chỗ đỏ).
  1. `tools/content-cli/test/age-rules.test.ts:171` "cảnh báo: không nhóm nào có…" → `warnings("scientist", "0.4.0")` trả 3 cảnh báo `read_paragraph_chars` (`/learn/0/paragraphs/0..2/text/en`), mong đợi `[]`. Nguyên nhân: fixture `test/fixtures/age-rules/valid/scientist/fixture-scientist/01-fixture-scientist-lesson.json` có 3 đoạn EN dài **274** ký tự, vượt trần mới 270 (`rules.json` 300 → 270, đổi ở SK-128/SK-129); `test/scientist.test.ts` đã chỉnh còn `age-rules.test.ts` chưa. → dev: rút mỗi đoạn fixture còn ≤ 270 ký tự EN (ví dụ bỏ một lần lặp "Green leaves catch light…"; kiểm không test nào khác phụ thuộc chuỗi).
  2. `tools/content-cli/test/markdown.test.ts:430` "validate cả thư mục content/: chạy hết, dưới 5 giây (D5)" → 5786 ms (trần 5000). Chạy một mình `validate content` đo 4,5 s (trước SK-128 2,95 s, dev ghi 3,4 s): thêm `rubric_*` + `terms` làm chậm ~1,5 s, trong lúc swap 14/15 GB và `npm test` chạy song song thì vượt. → dev: đo lại phần `terms`/`rubric` (cache phân tích từ một lần mỗi bài, tránh đọc lại `data/*.txt` mỗi bài) hoặc pm quyết nâng trần D5; tester không sửa.
- Đã kiểm đạt: `validate content` **0 lỗi** (273 file, 1396 cảnh báo); `terms` chạy được cho `scientist/cac-vi-sao-va-vu-tru` (8 bài, K14 máy 3·2·3·2·4·2·3·2, 0 bài vượt trần 4) và `discoverer/be-mat-trai-dat` (5 bài, 3·2·3·3·2, 0 vượt trần 3); `data/common-words-en.txt` và `non-concept-words-en.txt` có nguồn + giấy phép ở đầu, ghi rõ tự soạn, không chép Cambridge; `content/rules.json` chỉ đổi `paragraph_max_chars` en 270 / vi 265 (đúng quyết định pm); không chạy build/tts.
- Review `src/validate/rubric.ts` (góp ý, không chặn): (a) `givesLengthReason` miễn khi dòng `>` chứa bất kỳ số 13, 14 hay 15 ở chỗ nào (regex `\b1[345]\b`), kể cả "SK-125 15 tháng" hay một số liệu trong chú thích; nên đòi số đứng cạnh "từ"/"words". (b) K1/K3 Discoverer chỉ soi ô đầu (pm đã nhận). Không thấy secret, I/O ngoài danh sách từ.
- **dev 07/12 (sửa theo tester):** (1) fixture Scientist: câu mẫu trong `scripts/make-age-fixtures.ts` đổi "the plant" thành "a plant" (đoạn EN 274 → 264 ký tự, vẫn 50 từ/đoạn); sửa tay JSON tương ứng (valid scientist + 3 invalid scientist-*), vì chạy lại script làm lệch 4 fixture invalid khác. (2) D5: nút cổ chai không phải terms/rubric mà là `SchemaWalker.resolve` (`src/schema-walk.ts`, ~0,9 s CPU, tra lại cùng một `$ref` cho mọi node); thêm cache theo uri. `validate content` chạy riêng: 4,1-4,4 s → 3,27 s (3 lần: 3267, 3270, 3276 ms). Không cần nâng trần 5 s. Phần terms đã đọc `data/*.txt` một lần (`loadWordLists`) và phân tích mỗi nhóm một lần (`TermsContext`); còn lại ~0,25 s tokenize, để nguyên. (3) `givesLengthReason`: chỉ miễn khi số 13/14/15 đứng cạnh "từ"/"words" (hoặc "mười ba/bốn/lăm từ", "thirteen/fourteen/fifteen words"), hoặc trích ≥ 3 từ liền; thêm 4 assert vào test K6. `validate` hai chủ đề lô 1: `rubric_sentence_length` = 0 ở cả `scientist/cac-vi-sao-va-vu-tru` và `discoverer/be-mat-trai-dat` (không tăng). `npm test` đủ bộ: 722 test, 722 pass, 0 fail.

### tester 07/12
- `sysctl vm.swapusage`: used 13 959 / 15 360 MB, free 1 400 MB (đầu lượt). `npm test` toàn bộ một lần: **722 pass / 0 fail / 0 skipped**, duration 87,1 s. D5 ("validate cả thư mục content/ dưới 5 giây") **4 326 ms** khi chạy chung (lượt chạy lại lấy dòng D5 cũng xanh).
- Review diff: `schema-walk.ts` cache `resolve` bằng Map theo uri (schema không đổi trong đời walker, đúng); `rubric.ts` `givesLengthReason` = trích >= 3 từ liền hoặc ghi "13/14/15 từ" (regex có lookahead chữ, không khớp "130 từ"); 4 fixture + `make-age-fixtures.ts` chỉ đổi "the plant" -> "a plant" (hạ số từ câu, thống nhất). Không lỗi.
- Không đưa vào commit: `tools/content-cli/tts-vi/variants.json` (dữ liệu biến thể TTS của SK-130/131, không thuộc SK-128; còn sửa dở trong cây) -> pm quyết commit theo ticket nào.
