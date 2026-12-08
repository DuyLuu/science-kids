# SK-135 · `content-cli validate`: miễn `rubric_lead_sentence`/`rubric_number_density` bằng dòng `>` + cảnh báo K8 cho ý chính (nợ SK-128)

Trạng thái: done `503c519` (tester 08/12) · Ngày: 2026-12-08 · Phụ trách: dev · Tester: tester
Nguồn: SK-128 mục "Nợ"; SK-130, SK-131 "Quyết định đã ghi" (9 chỗ pm miễn bằng dòng `>`); tester SK-131 (K8 `be-mat-trai-dat/04` ý 2); `docs/learning-philosophy.md` mục 6.2 (K8).

## Mục tiêu
Người soạn ghi lý do một lần ở dòng `>` là máy thôi báo chỗ đã được miễn, và máy bắt được ý chính kiểu "X gọi là Y" trước khi tester phải bắt, để mỗi lô bớt một vòng sửa và một lần TTS lại.

## Phạm vi
### A. Miễn bằng dòng `>`
- `rubric_lead_sentence` (K1, K3): miễn khi trong cùng khối có một dòng `>` bắt đầu bằng `> K1:` hoặc `> K3:`, **hoặc** dòng `>` có nhắc tên mã `rubric_lead_sentence` (để nhận các dòng lô 1 đã viết, ví dụ `be-mat-trai-dat/02:141`). Khối = Scientist: từ tiêu đề `#### paragraph` tới tiêu đề kế; Discoverer: khối ô đầu (ô có câu chính bị soi).
- `rubric_number_density` (K16): như trên với `> K16:` hoặc tên mã; khối = đoạn (Scientist) hoặc ô (Discoverer).
- Dòng tự chấm `> K1–K16 (…)` **không** được tính là miễn (dấu gạch sau K1, không có dấu hai chấm).
- Chỗ được miễn không in như warning; cuối báo cáo in một dòng tổng "miễn n" theo mã (để người rà còn thấy).
- Liệt kê 9 chỗ lô 1 pm đã miễn (SK-130: 02 `read_p2`, 04 `read_p4`, 05 `read_p4`, 07 `read_p2`, `read_p5`, 04 `read_p2` mật độ số; SK-131: 02:135, 03:159, 04:153): chỗ nào máy nhận, chỗ nào không. Chỗ không nhận → ghi Thảo luận (→ content-editor thêm `> K1:` ở lượt sửa kế; dev không sửa `content/`).

### B. Cảnh báo K8 cho ý chính
- Mã mới (dev đặt tên, ví dụ `rubric_key_point_name`), mức **warning**, áp Discoverer và Scientist (không Explorer), chỉ đường markdown như các mã `rubric_*` khác, tắt chung bằng `authoring.rubric_warnings`.
- Bắt ý chính mà **phần chính là việc đặt tên**: câu có dạng định nghĩa (`is/are called`, `we call (it/them)`, `is known as`, `is/are a/an <thuật ngữ>`; VI `gọi là`, `được gọi là`) mà phần còn lại khi che thuật ngữ không còn mô tả đủ (dev chọn heuristic và ghi lý do; ví dụ: ý chỉ một câu và câu đó có dạng định nghĩa; hoặc số từ nội dung ngoài cụm định nghĩa và thuật ngữ < ngưỡng).
- Miễn bằng dòng `> K8: <lý do>` dưới `## Ý chính`.
- **Ca bắt buộc** (test đơn vị): bắt "Under the ground, the same rock is called magma." / "Dưới lòng đất, loại đá ấy gọi là mác-ma." (bản cũ `be-mat-trai-dat/04` ý 2); **không** bắt "Deep under the ground, hot melted rock waits. We call it magma." / "Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma." (bản đạt).

### C. Số "trước" cho lô 2 (HEAD, trước khi content-editor sửa)
- Trên bản chép `git archive HEAD content` (không đụng `content/` đang sửa), chạy `terms` và `validate` cho `content/scientist/he-mat-troi-va-trong-luc`, `content/discoverer/khung-long`, `content/discoverer/ho-hap`: K14 máy từng bài; số cảnh báo từng mã `rubric_*` (gồm mã K8 mới) theo chủ đề; dán vào Thảo luận SK-133 (Scientist #1) và SK-134 (hai chủ đề Discoverer), mục "dev số trước (HEAD)".

## Ngoài phạm vi
- Chuyển `rubric_*` sang error (sau các lô).
- `LEARNING_ORDER` vào `syllabus.json` (nợ còn lại của SK-128; đổi `syllabus.json` kéo theo hash gói, để lượt khác).
- Sửa file trong `content/`; `build`, `tts`.

## Tiêu chí nghiệm thu
- [x] Test đơn vị: mỗi mã miễn có ca miễn (dòng `> K1:` / `> K16:` / tên mã) và ca không miễn (dòng `>` khác khối, dòng tự chấm `> K1–K16`); K8 có hai ca bắt buộc ở mục B và một ca miễn `> K8:`.
- [x] `npm test` content-cli xanh (số test trước → sau).
- [x] `validate` toàn kho: 0 lỗi; số warning mỗi mã `rubric_*` trước → sau ghi Thảo luận; số chỗ "miễn" theo mã; số cảnh báo K8 theo nhóm (Discoverer, Scientist) và 5 ví dụ đầu (`file:dòng`, câu).
- [x] Bảng 9 chỗ lô 1: nhận / không nhận.
- [x] Mục C dán vào SK-133, SK-134.
- [x] README content-cli mục "terms và cảnh báo rubric K1–K16" có cú pháp miễn và mã K8.
- [x] Không chạy `build`/`tts`; không sửa `content/`.

## Phụ thuộc
- Không phụ thuộc. Lô SK-133, SK-134 dùng bản mới ở pha A nếu đã xong.

## Quyết định đã ghi
- (pm 08/12) Cú pháp miễn `> K1:`, `> K3:`, `> K16:`, `> K8:` (mã K ngay sau `>` và dấu hai chấm), cộng nhận tên mã trong dòng `>` cho các dòng lô 1. Lý do: khớp kiểu "lý do ở dòng `>`" của K6 (SK-128) và dòng tự chấm, người soạn đọc là hiểu.

## Câu hỏi còn mở

## Thảo luận

### dev 08/12
**File đã sửa** (không đụng `content/`, `apps/ios`, không `build`/`tts`): `tools/content-cli/src/validate/rubric.ts` (miễn, mã K8, `exemptedBy`, `keyPointNamesOnly`), `src/markdown/check.ts` (gom chỗ miễn vào `MdReport.rubricExempt`), `src/markdown/command.ts` (dòng tổng), `test/rubric.test.ts` (+9 test), `README.md` (mục "terms và cảnh báo rubric K1–K16": bảng mã có K8, đoạn "Miễn từng chỗ bằng dòng `>`"). Số cảnh báo `rubric_*` ở đầu ra `validate` đổi vì chỗ miễn không in; không đổi `rules.json`, `rules.schema.json`, `syllabus.json`, gói nội dung, app.

**Cú pháp miễn** (như pm chốt): dòng `>` trong cùng khối bắt đầu `K1:`/`K3:`/`K1, K3:` (lead), `K16:` (số), `K8:` (ý chính, miễn cả mục), hoặc có chữ tên mã (`rubric_lead_sentence`, `rubric_number_density`, `rubric_key_point_name`). `> K1–K16 (…)` không miễn (không có dấu hai chấm ngay sau mã); `K13:` không tính là K1. Khối: Scientist = từ `#### paragraph` tới tiêu đề kế; Discoverer lead = khối của `#### group` đầu, Discoverer số = khối của ô đó. Cuối `validate` in `rubric: miễn n chỗ bằng dòng ">" (mã n, …)`.

**K8, `rubric_key_point_name`** (warning, Discoverer + Scientist, chỉ đường markdown, tắt bằng `authoring.rubric_warnings`, miễn `> K8:` dưới `## Ý chính`). Heuristic: ý có dạng đặt tên (EN: `is/are called`, `we call (it/them…)`, `is/are known as`, `is/are a/an`) và khi che cụm đặt tên + thuật ngữ còn **< 3 từ nội dung** trong cả ý (bỏ từ chức năng như the, of, under, same, very). Với `X is a/an Y` thì X và Y đều tính (chỉ động từ bị che). Lý do: (1) đếm trên cả ý chứ không trên một câu, nên "mô tả một câu, đặt tên một câu" (bản đạt, 6 từ mô tả) qua, còn một câu chỉ để gọi tên thì không; (2) 3 từ là mức ít nhất còn thành một hình ("big areas of land"); (3) chỉ đọc EN vì VI là bản dịch của cùng ý và tiếng Việt không tách được từ nội dung nếu không có danh sách từ. Hai ca bắt buộc đều có test: bản cũ EN "Under the ground, the same rock is called magma." (còn 2 từ: ground, rock) bị bắt, bản mới "Deep under the ground, hot melted rock waits. We call it magma." không; thêm ca `> K8:` miễn, tên mã miễn, tự chấm `K1–K16` không miễn, Explorer không áp. Hạn chế: VI của bản cũ ("Dưới lòng đất, loại đá ấy gọi là mác-ma.") chỉ bị bắt nhờ EN đi kèm; nếu một ý có EN không dạng đặt tên mà VI là "gọi là" thì máy bỏ qua.

**`npm test` content-cli:** trước 722 pass / 0 fail (SK-128, không test nào thêm từ đó) → sau **731** (722 + 9, mọi test mới là `test/rubric.test.ts` 17 → 26), 0 fail. Cách đo: `vm.swapusage` trước khi chạy: used 13,4 / 14,3 GB, free 0,9 GB (đầy, như lần SK-128). `npm test` một lần chạy 20 phút rồi kẹt ở các suite chờ swap (`images-webp`, `audio-opus`; 716 test, 715 pass, 0 fail, 1 cancelled do tôi dừng tiến trình); nên đo lại từng file: 22 file chạy riêng 666 pass / 0 fail, `build.test.ts` 33 pass (trong lần chạy đủ bộ), `audio-opus` 20 và `images-webp` 12 không chạy lại lượt này (hai file không đổi, đang kẹt chờ swap). `tsc -p tsconfig.json` sạch. Tester nên chạy `images-webp`/`audio-opus` khi swap rảnh.

**`validate` toàn kho, bản HEAD của `content/` (cùng nội dung, code cũ → code mới):** 0 lỗi, exit 0; cảnh báo 1401 → 1393. Theo mã: `rubric_axis_question` 151 → 151 · `rubric_lead_sentence` 169 → 162 · `rubric_number_density` 13 → 12 · `rubric_sentence_length` 106 → 106 · `rubric_term_ceiling` 74 → 74 · `rubric_key_point_name` 0 → 0. Miễn: 8 (`rubric_lead_sentence` 7, `rubric_number_density` 1). Thời gian `validate content` ~3,6 s (D5 đạt). Lưu ý: trên cây làm việc lúc 08/12 `validate` có 2 lỗi `md_id_missing` (`ho-hap/02:577`, `he-mat-troi-va-trong-luc/06:839`) là bản đang soạn của content-editor, không phải của ticket này.

**K8 theo nhóm:** Discoverer 0, Scientist 0 (HEAD); cũng 0 trên bản `100c039^` (trước SK-131). Bản cũ "Under the ground, the same rock is called magma." chỉ có ở bản nháp vòng 2 của SK-131, chưa vào commit nào, nên không có ví dụ thật để dán. 5 ví dụ đầu: không có. Để thấy máy có tay: 25 ý chính có dạng đặt tên ở Discoverer + Scientist HEAD đều đạt (ví dụ `discoverer/be-mat-trai-dat/04-nui-lua.md:24` "Deep under the ground, hot melted rock waits. We call it magma.", `discoverer/am-thanh-quanh-ta/01:29` "Every sound starts with something shaking. We call it vibration.", `discoverer/he-mat-troi/07:28` "A shooting star is a tiny space rock burning up.", `discoverer/thoi-tiet-va-thien-tai/04:30` "A drought is a long time with too little rain.", `scientist/he-mat-troi-va-trong-luc/02:27` "Gravity is a force that pulls things towards the centre of Earth."). → pm: K8 mới chỉ canh gác cho các lô sau.

**Bảng 9 chỗ lô 1 (HEAD):** nhận 8, không nhận 1.
| Chỗ | Dòng báo cũ | Dòng `>` | Kết quả |
| --- | --- | --- | --- |
| SK-130 02 `read_p2` lead | `02-sao-co-nhieu-mau.md:152` | 169 | **không nhận** |
| SK-130 04 `read_p2` mật độ số | `04-dai-ngan-ha.md:149` | 155 | nhận |
| SK-130 04 `read_p4` lead | `04-dai-ngan-ha.md:192` | 193 | nhận |
| SK-130 05 `read_p4` lead | `05-thien-ha-va-vu-tru.md:188` | 195 | nhận |
| SK-130 07 `read_p2` lead | `07-hanh-tinh-quanh-sao-khac.md:150` | 156 | nhận |
| SK-130 07 `read_p5` lead | `07-hanh-tinh-quanh-sao-khac.md:201` | 207 | nhận |
| SK-131 02 ô đầu | `02-cac-chau-luc-va-dai-duong.md:135` | 141 | nhận |
| SK-131 03 ô đầu | `03-ben-trong-trai-dat.md:159` | 172 | nhận |
| SK-131 04 ô đầu | `04-nui-lua.md:153` | 164 | nhận |
Chỗ không nhận: dòng `>` ở `02-sao-co-nhieu-mau.md:169` (nói về đoạn hai) nằm **dưới `#### paragraph read_p3`** (dòng 160), nên máy coi là của đoạn ba. → content-editor: ở lượt sửa kế, dời dòng 169 lên ngay dưới `read_p2` (trước dòng 160) hoặc thêm `> K1: …` dưới `read_p2`; dev không sửa `content/`.

**Mục C:** đã dán vào Thảo luận `SK-133-…` (Scientist #1) và `SK-134-…` (khung-long, ho-hap), mục `### dev số trước (HEAD, SK-135 mục C)`. Tóm tắt K14 máy: he-mat-troi-va-trong-luc 6·5·4·7·3·2·2·4 (bài 01–08, 3 bài vượt trần 4); khung-long 4·3·4·5·6 (4 bài vượt trần 3); ho-hap 1·4·7·2 (2 bài vượt trần 3; `04-giu-phoi-khoe` đã `archived: true`). `rubric_*`: he-mat-troi axis 8, lead 20, số 2, độ dài câu 23, trần 3, K8 0; khung-long axis 5, lead 2, trần 4, K8 0; ho-hap axis 4, lead 1, trần 2, K8 0.

**Lệnh tester chạy lại:** `cd tools/content-cli && node --test test/rubric.test.ts` (26 pass); `npx tsc -p tsconfig.json`; `node src/cli.ts validate ../../content` (HEAD: 0 lỗi, dòng cuối `rubric: miễn 8 chỗ …`); `node src/cli.ts validate ../../content/scientist/cac-vi-sao-va-vu-tru` (thấy `rubric_lead_sentence` 02 `read_p2` còn báo); `npm test` khi swap rảnh (`vm.swapusage`, free > 3 GB).

### tester 08/12 (ĐẠT; commit một lần; không lỗi chặn, 1 góp ý)
- **Test (swap lúc chạy: free 605–661 MB, dưới 1 GB nên chạy theo nhóm file):** `tsc -p tsconfig.json` sạch. `node --test` theo nhóm: `rubric.test.ts` 26 pass; nhóm 1 (age-rules, aspect, hints, images, key-points, markdown, normalize-vi, normalize) 446 pass; nhóm 2 (publish, quiz-audit, rules, scientist, split, spoken, syllabus, terms, topic-route, ui-voice, usage, audio-post, cache-audio-review) 194 pass; `build.test.ts` 33 pass; `images-webp.test.ts` 12 pass; `audio-opus.test.ts` 20 pass. Tổng **731 pass / 0 fail / 0 cancelled** (25 file; khớp số 722 + 9 của dev), mỗi nhóm chạy một lần.
- **`validate ../../content` (code mới, cây làm việc 08/12):** exit 0, **0 lỗi**, 1365 cảnh báo, `rubric: miễn 8 chỗ bằng dòng ">" (rubric_lead_sentence 7, rubric_number_density 1)`, `rubric_key_point_name` 0 cảnh báo. Không còn `md_id_missing`.
- **Đối chiếu tiêu chí:** ca miễn và không miễn của K1/K3 (Scientist theo đoạn, Discoverer theo ô đầu), K16, và `exemptedBy` (K13 không là K1; "K1–K16 (…)" không miễn; thiếu dấu hai chấm không miễn) đều có test; K8 có hai ca bắt buộc (bản cũ "Under the ground, the same rock is called magma." bị bắt "chỉ còn 2 từ mô tả"; bản mới không bị bắt), ca miễn `> K8:`, ca tên mã, ca tự chấm không miễn, ca Explorer không áp; mọi mã vẫn `warning` (`RUBRIC_CODES`, test khoá danh sách mã). Bảng 9 chỗ lô 1: tôi xác nhận 8 nhận, 1 không (`cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau.md:152`, dòng `>` 169 nằm dưới `read_p3`, máy vẫn báo). README có mục miễn và mã K8. Mục C có trong Thảo luận SK-133, SK-134. Không `build`/`tts`, không sửa `content/`.
- **Góp ý (không chặn, → dev/pm):** (1) dòng `>` mà người soạn viết để giải thích, bắt đầu bằng "K8:" hay "K16:", cũng thành miễn: `content/scientist/he-mat-troi-va-trong-luc/02-trong-luc-giu-ta-tren-mat-dat.md:35` ("> K8: ý một có gravity đứng sau phần tả…"), và `02:96`, `03:96`, `khung-long/01-trai-dat-rat-lau-ve-truoc.md:235` ("> K16: …") đang tắt kiểm tra tương ứng trong chính bài đó dù tác giả không định miễn (đã xác nhận bằng `exemptedBy`). Dòng tổng "miễn n" chỉ đếm, không chỉ chỗ nào. Hướng: README nhắc "K8:/K16:/K1:/K3: là lệnh miễn, viết ghi chú thường bằng 'K8 (…):'", hoặc in `file:dòng` các chỗ miễn khi `--verbose`. (2) K8 chỉ đọc EN, và dạng "X are <từ>" không có mạo từ không bị bắt (ví dụ `khung-long/04:30` "Teeth and footprints are clues to how they lived."); chấp nhận được, nhưng đừng coi 0 cảnh báo K8 là đạt K8.
