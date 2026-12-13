# SK-082 · Rà 21 chủ đề đã làm: điểm cần đạt, từ vựng, template (`quiz audit`)

Trạng thái: **done phần dev/tester; phần content-editor hết hiệu lực** (*pm 13/12:* 21 chủ đề đã viết lại ở SK-125 và trả nợ ở SK-164–SK-170, nên 819 ô `[?]` và kết luận 21 chủ đề không còn ý nghĩa; `quiz audit` giữ làm bước 1 của SK-083 khi mở lại). Trước: in_progress (*29/11 sáng, PM:* phần dev và tester đạt (ô chắc khác tay 7,7 % / 6,7 %); còn content-editor giải 819 ô `[?]` và viết kết luận 21 chủ đề, PM thứ tự sửa. Trước: Duy 28/11 chỉ tạo task; thiết kế engine chưa chốt, 4 câu mục 8 của `quiz-engine-proposal.md` còn mở) · Ngày: 2026-11-28 · Phụ trách: dev (lệnh `quiz audit`), content-editor (đọc 21 bảng, kết luận), pm (thứ tự sửa) · Tester: tester
Nguồn: Duy 28/11 ("rà lại tất cả chủ đề đã làm theo ba nguồn: điểm cần đạt, từ vựng bé có thể học, template quiz phù hợp"); [docs/quiz-engine-proposal.md](../quiz-engine-proposal.md) mục 1, 3.1, 5, 7 (bước 1), 8 (câu 3); [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 11 (R1–R6, bảng bậc, hai lộ trình mẫu); [docs/quiz-system-proposal.md](../quiz-system-proposal.md) mục 4.1 (khung 6 vai); `content/rules.json` (`<nhóm>.authoring`); `syllabus-progression.md` mục 7, 8; [SK-069](SK-069-content-cli-image-warnings.md) (tiền lệ cảnh báo máy, bộ tách từ `src/validate/key-points.ts`, bảng số theo chủ đề); [SK-074](SK-074-update-old-lessons-to-template.md) (luật một bài mở một lần, các đợt).

## Mục tiêu

PM và content-editor nhìn được cả 21 chủ đề đã soạn bằng **một thước đo chung** do máy tính: ý chính nào chưa được hỏi hay chỉ hỏi ở DOK 1, từ core nào chưa được kiểm hay chưa được ôn, bài nào lặp dãy format hay lặp dạng Chơi, bậc có tăng không; từ đó xếp thứ tự sửa mà không mở bài nào thêm lượt ngoài các đợt đã có của SK-074, SK-079, SK-081.

**Ticket này không sửa bài nào trong `content/`.** Kết quả là bảng rà và thứ tự sửa; việc sửa đi vào đợt có sẵn hoặc ticket riêng.

## Phạm vi

### Đối tượng rà

21 thư mục chủ đề có `_topic.md`: 10 Explorer (`content/explorer/*`, 64 bài) và 11 Discoverer (`content/discoverer/*`, **78 file bài = 67 chơi được + 9 bài lưu kho trong chủ đề đang chạy + 2 bài `an-uong-lanh-manh`** lưu kho cả chủ đề, `archived: true`; *rà 28/11 tối*). Scientist chưa có bài, ngoài phạm vi. Chủ đề lưu kho vẫn chạy để có bảng, nhưng tách riêng trong tổng hợp (Quyết định 3).

Đầu vào máy đọc được từ bài hiện có (không cần spec mới của SK-083): `## Ý chính` (3 ý `n.en`/`n.vi`), `## Khởi động` (w1–w3: `format`, `dok`, `recall_from` nếu có), `## Chơi` (`### tray`, `type`), `## Quiz` (q1–q6: `format`, `dok`, `misconception`, lựa chọn, kho từ, thẻ), `## Từ vựng` (`### key`, `tier`, `term.en`), `## Misconceptions` ở `_topic.md`, và bảng lộ trình bài · Chơi · câu 5 · bậc ở `_topic.md` nếu SK-081 đã thêm. Khung 6 vai suy theo **vị trí** câu q1–q6 (không có trường `role:`).

### dev · lệnh `quiz audit` trong `tools/content-cli` (đề xuất mục 3.1)

1. **Cú pháp:** `node src/cli.ts quiz audit <thư mục chủ đề>... [--all] [--content-root <dir>] [--rules <file>] [--out <dir>] [--force]`. `--all` quét mọi thư mục có `_topic.md` dưới `content/`. Mặc định `--out docs/audit/`. Không gọi mạng, không đụng `content/`, không cần ảnh.
2. **Rút và chấm, mỗi chủ đề:**
   - **Ý chính (LP tạm):** lấy 3 ý chính mỗi bài làm danh sách LP của chủ đề (chưa gộp; gộp là việc SK-083 bước 2). Ghép **mỗi câu** w1–w3, q1–q6 với ý chính gần nhất trong **cả chủ đề** (ưu tiên ý của bài hiện tại, rồi bài mà `recall_from.lesson` trỏ tới, rồi bài trước). Cách so: dùng lại bộ tách từ, từ dừng và cắt đuôi của `src/validate/key-points.ts` (SK-069, chép từ `KeyPointPictures` của app) trên câu hỏi cộng nhãn đáp án đúng; **đánh `[?]`** khi điểm cao nhất < 2 từ chung hoặc hai ý hoà điểm (cùng ngưỡng `no_shared_words` của SK-069). Báo: ý chính không được câu nào hỏi; ý chỉ được hỏi ở DOK 1; ý được hỏi quá 4 lần.
   - **Từ vựng:** mỗi từ `core`: bài giới thiệu; **được kiểm** ở bài đó không (là đáp án đúng của một câu, là thẻ đúng trong kho `fill_blank_bank`, hoặc nằm trong câu hỏi của q2 "Từ mới"); **được ôn** ở bài sau trong cùng chủ đề không (xuất hiện ở Khởi động hoặc Quiz bài sau). So theo `term.en` sau cắt đuôi. Từ `extra` chỉ liệt kê, không chấm. Dev ghi định nghĩa "được kiểm", "được ôn" vào README để tester đối chiếu tay theo cùng định nghĩa.
   - **Template:** dãy format q1–q6 từng bài; cặp bài liền nhau có dãy y hệt (R3); format trong `quiz_formats` của nhóm chưa dùng lần nào cả chủ đề; dạng Chơi từng bài (`sort_into_groups`, `build_tray` cũ, không có) và cặp bài liền nhau cùng dạng (R2); số dạng Khởi động mỗi bài (R5); **bậc** mỗi bài: đọc bảng lộ trình ở `_topic.md` nếu có (SK-081), không có thì ước theo bảng bậc mục 11.2 của đề xuất thinking-tools từ format và số lựa chọn/thẻ, ghi "(ước)"; báo bậc giảm (R1).
3. **Xuất:**
   - `docs/audit/quiz-<slug>.md`: bảng người đọc, gồm (a) ý chính × số lần hỏi × DOK cao nhất × câu nào; (b) ghép từng ô (w1–w3, play, q1–q6) → ý chính, cột "chắc?" (`[?]` khi không chắc); (c) từ core: bài giới thiệu, kiểm ở đâu, ôn ở bài nào; (d) dãy format, dạng Chơi, bậc từng bài; (e) danh sách cảnh báo. Cuối file để sẵn mục trống `## Kết luận (content-editor)`.
   - `docs/audit/quiz-<slug>.json`: cùng dữ liệu, có cấu trúc, để `quiz report` (SK-083 bước 4) đọc lại. Dev ghi cấu trúc vào README; chỉ cần ổn định về tên trường, không cần schema riêng.
   - `docs/audit/quiz-summary.md` (khi `--all`): một dòng mỗi chủ đề, cột tối thiểu: nhóm tuổi, số bài, số ý chính, **ý chính chưa được hỏi**, ý chỉ hỏi DOK 1, số từ core, **từ core chưa kiểm**, từ core chưa ôn, **số cặp bài liền nhau cùng dãy format**, số dạng Chơi khác nhau, bậc có tăng không, số ô `[?]`. Chủ đề lưu kho ở bảng riêng, không cộng vào tổng.
   - Lệnh chạy lại **không ghi đè** file `.md` đã có nội dung trong `## Kết luận (content-editor)` trừ khi `--force`; file `.json` ghi đè bình thường.
4. **Test:** fixture chủ đề nhỏ (3 bài) cố ý có: 1 ý chính không câu nào hỏi, 1 ý chỉ DOK 1, 1 từ core không được kiểm, 1 từ core không được ôn, 2 bài liền nhau cùng dãy format, 2 bài liền nhau cùng dạng Chơi → audit báo đúng từng mục, không báo thừa. Một test cho `[?]` (câu không chung đủ 2 từ với ý nào). `npm test` xanh, ghi số.
5. README `tools/content-cli` thêm mục `quiz audit`. `validate`, `build` không đổi hành vi.

### tester · kiểm máy bằng tay trên hai chủ đề mẫu

Hai chủ đề mẫu đã chốt: Explorer #1 `goi-ten-va-nhom-dong-vat` (8 bài) và Discoverer `song-ho-va-vong-tuan-hoan-nuoc` (7 bài).

- Trước khi xem kết quả máy, tự ghép tay mọi câu Khởi động và Quiz của 15 bài với ý chính, lập bảng từ core (kiểm ở đâu, ôn ở bài nào) theo đúng định nghĩa dev ghi ở README, và dãy format từng bài.
- So với máy, ghi vào ticket: mọi ô máy ghép khác tay; số ô máy đánh `[?]`; chỗ tay cũng không chắc.
- Chạy fixture của dev và đọc diff `src/` phần ghép.

### content-editor · đọc 21 bảng, kết luận

- Mở từng `docs/audit/quiz-<slug>.md`: thay mọi `[?]` bằng ý chính đúng, hoặc `—` nếu câu không hỏi ý chính nào (ghi ngắn vì sao: câu hỏi kiến thức nền, câu ôn chủ đề khác…). Chỗ máy ghép không `[?]` mà sai thì sửa và đánh dấu `(sửa)` để dev biết mẫu lỗi.
- Viết `## Kết luận (content-editor)` **một đoạn** mỗi chủ đề: thiếu gì (ý chưa hỏi, từ chưa kiểm), lặp gì (dãy, Chơi, bậc phẳng), sửa ở đâu (bài nào, ô nào, việc gì: thêm câu ôn, đổi format ô, đổi Chơi), và ước số bài phải mở. Không viết lại câu hỏi trong ticket này.
- Chỉ sửa `docs/audit/quiz-*.md` (ngoại lệ vùng `docs/` cho ticket này, Quyết định 5) và ticket. **Không mở file nào trong `content/`.**

### pm · thứ tự sửa

- Thêm vào `docs/audit/quiz-summary.md` mục `## Thứ tự sửa (PM)`: mỗi chủ đề → sửa ở đợt nào, theo ba luật xếp thứ tự của SK-074 (một file một phiên; mỗi bài mở ít lần nhất; pilot Discoverer #1–#6 trước vì mốc 16/1/2027). Explorer: gộp vào SK-071 bước 2 (đợt 10 của SK-074, mỗi lượt một chủ đề). Discoverer: gộp vào lô `fact` SK-076 (đợt 5, 7–9, 11) và lượt Chơi mới SK-079, cùng bảng lộ trình SK-081, để mỗi bài Discoverer vẫn chỉ mở một lần.
- Chủ đề lệch nhiều (ví dụ cả chủ đề một dãy, nhiều ý chưa hỏi) thì ghi "soạn lại theo kế hoạch SK-083" thay vì vá; PM liệt kê và hỏi Duy.
- Ghi kết quả vào SK-071, SK-074, SK-079, SK-081 (một dòng trỏ về `quiz-summary.md`) khi các ticket đó không còn phiên khác đang sửa.

### Thứ tự làm

1. dev viết `quiz audit`, chạy hai chủ đề mẫu, rồi `--all`; ghi số vào ticket.
2. tester kiểm hai chủ đề mẫu; dev chỉnh cách ghép nếu lệch quá ngưỡng (tiêu chí), chạy lại `--all` **trước khi** content-editor bắt đầu (vì sau đó `.md` không ghi đè).
3. content-editor đọc 21 bảng, viết kết luận.
4. pm tổng hợp thứ tự sửa, nghiệm thu.

Nên xong trước khi SK-074 đợt 7 (lô `fact` D1, Discoverer #2–#4) mở bài, để chữ sửa theo bảng rà gộp được vào lô đó.

## Ngoài phạm vi

- Sửa bài, thêm câu, đổi format, đổi Chơi: làm ở đợt SK-074/SK-071 bước 2 (Explorer), SK-076 + SK-079 (Discoverer), hoặc ticket soạn lại theo SK-083.
- Gộp ý chính thành LP cấp chủ đề, spec `## Điểm cần đạt`, `## Từ vựng chủ đề`, `quiz plan`, `quiz check`, `quiz report`: [SK-083](SK-083-quiz-engine-plan-check-report.md).
- Luật R1–R6 thành cảnh báo `validate` (`topic_*`, `warmup_same_format`): SK-081. `quiz audit` chỉ **báo cáo** các điều cùng tên, không chặn.
- Bỏ `build_tray` (SK-078), `arrange_board` và `thinking_tool` (SK-080).
- Scientist; đổi schema gói; app.

## Tiêu chí nghiệm thu

- [x] `quiz audit content/explorer/goi-ten-va-nhom-dong-vat content/discoverer/song-ho-va-vong-tuan-hoan-nuoc` exit 0, sinh 2 cặp `docs/audit/quiz-<slug>.md` + `.json`; mỗi `.md` có đủ 5 bảng (a)–(e) và mục trống `## Kết luận (content-editor)`.
- [x] `quiz audit --all` chạy 21 chủ đề một lượt, exit 0, không cần mạng; sinh 21 cặp file và `docs/audit/quiz-summary.md`. Bảng tổng hợp có đúng 20 dòng chủ đề đang chơi được và 1 dòng lưu kho ở bảng riêng; cột tối thiểu như mục dev 3.
- [x] Trên `song-ho-va-vong-tuan-hoan-nuoc` (7 bài; PM đếm `format:` ngày 28/11: bài 1, 3, 4, 5, 6 cùng dãy SC · FB · MC · OS · TF · TF; bài 2 có q3 là SC; bài 7 có q4 là `picture_bar_chart`): cột "cặp bài liền nhau cùng dãy format" = **3** (bài 3–4, 4–5, 5–6); số bài có Khởi động một dạng (R5) = **7** (21/21 câu w là `true_false`); dạng Chơi = 7/7 `build_tray` theo markdown (SK-078 bỏ khay khỏi gói nhưng giữ block trong markdown; bảng ghi rõ "khay cũ, chờ SK-079").
- [x] Trên `goi-ten-va-nhom-dong-vat` (8 bài): 8/8 Chơi `sort_into_groups` → cột cặp liền nhau cùng dạng Chơi = **7**; bảng từ core có đủ 2–3 từ core mỗi bài (theo `_topic.md` "Khuôn chung mỗi bài"); mọi câu Khởi động có `recall_from.lesson` được ghi đúng bài nguồn theo trường đó (ví dụ bài 4 w2 "Every bird can fly." → bài 3) và câu q6 của 8 bài được ghi đúng key `misconception:` (8 key khác nhau).
- [x] Tester: dãy format 15 bài và bảng từ core (kiểm ở đâu, ôn ở bài nào) máy trùng tay **100%**; ở các ô ghép câu ↔ ý chính mà máy **không** đánh `[?]`, số ô máy khác tay **≤ 10%** (dev chỉnh cách ghép hoặc hạ xuống `[?]` nếu vượt). Bảng đối chiếu ghi trong ticket. *(29/11: dãy format 15/15 và từ core 45/45 trùng 100% — đạt; ô "chắc" khác tay 25,0% Explorer và 18,2% Discoverer — **chưa đạt**, xem "Đối chiếu tester (29/11)". **Tester chạy lại trên `docs/audit/` lượt 2 (02:07): đạt** — dãy format 15/15 và từ core 45/45 trùng 100 %; ô chắc khác tay **1/13 = 7,7 %** (Explorer) và **2/30 = 6,7 %** (Discoverer), đều dưới 10 %; xem "Đối chiếu tester › Lượt 2". Lưu ý mẫu ô chắc co lại (24 → 13 và 44 → 30) nên ngưỡng 10 % nay chỉ cách 1 ô ở Explorer.)*
- [x] Fixture 3 bài: audit báo đúng 6 mục cố ý (mục dev 4), 0 báo thừa; `npm test` `tools/content-cli` xanh, số test ghi vào ticket; `validate content` không đổi số lỗi/cảnh báo so với trước ticket.
- [x] Chạy lại `quiz audit` sau khi content-editor đã viết kết luận: file `.md` **không** bị ghi đè (có `--force` mới ghi); `.json` ghi lại. *(29/11 tester: kiểm trên bản chép file thật `quiz-goi-ten-va-nhom-dong-vat.md` + `.json` trong scratchpad, thêm một dòng vào `## Kết luận (content-editor)`, chạy `--out` trỏ vào bản chép: `.md` giữ nguyên sha, `.json` ghi lại, `--force` ghi đè. Chưa chạy trên `docs/audit/` thật vì content-editor chưa viết kết luận.)*
- [ ] 21 file `docs/audit/quiz-<slug>.md`: 0 ô còn `[?]`; mỗi file có `## Kết luận (content-editor)` một đoạn nêu đủ ba ý: thiếu gì, lặp gì, sửa ở đâu.
- [ ] `docs/audit/quiz-summary.md` có mục `## Thứ tự sửa (PM)`: mỗi chủ đề đang chơi được có đúng một đợt/ticket đích, hoặc "soạn lại theo SK-083" kèm lý do; không chủ đề nào tạo thêm lượt mở bài ngoài các đợt SK-074 đã có (đối chiếu bảng "Thứ tự (đợt)" của SK-074).
- [ ] `git status`: không file nào trong `content/` thay đổi.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- Không chặn bởi ticket nào: đọc bài hiện có. Nếu SK-081 đã thêm bảng lộ trình vào `_topic.md` thì audit đọc bậc từ đó; chưa có thì ước.
- SK-083 bước 2 dùng lại code của `quiz audit` (bộ đọc bài, ghép câu ↔ ý chính, bảng từ core) để sinh nháp spec; nên cùng dev làm nối nhau (đề xuất mục 8 câu 3).
- Kết quả là đầu vào của SK-071 bước 2 (đợt 10), SK-076 lô D1–D5, SK-079, SK-081.

**Quyết định đã ghi** (theo [đề xuất](../quiz-engine-proposal.md); đổi thì sửa ở đây và ở đề xuất)
1. Audit không cần spec; LP tạm = 3 ý chính mỗi bài (đề xuất 3.1). Gộp LP là việc SK-083.
2. Ghép câu ↔ ý chính dùng cùng bộ tách từ và ngưỡng 2 từ chung của SK-069; dưới ngưỡng hoặc hoà điểm thì `[?]` để người sửa tay. (đ, hiệu chỉnh sau khi tester đối chiếu.) *Hiệu chỉnh lượt 2 (29/11, dev):* ý của bài chứa ô hoặc bài `recall_from` cộng 1 điểm; chắc khi ≥ 2 từ chung và hơn ý kế ≥ 2 điểm; Khởi động không so với ý của bài mình.
3. Chủ đề `an-uong-lanh-manh` (`archived: true`) vẫn chạy audit để có bảng, tách riêng trong tổng hợp, không vào thứ tự sửa; nếu Duy mở lại chủ đề này thì dùng bảng đó.
4. `quiz audit` là báo cáo, không phải cảnh báo `validate`; các điều cùng tên với R1–R6 sẽ thành cảnh báo ở SK-081, `quiz check` ở SK-083.
5. Ngoại lệ vùng sửa cho ticket này: content-editor sửa `docs/audit/quiz-*.md` (chỉ ô `[?]` và mục Kết luận); PM sửa `docs/audit/quiz-summary.md`. Máy không ghi đè `.md` đã có kết luận.
6. Đầu ra đặt ở `docs/audit/` (trong git) chứ không ở `content/.build/`, vì content-editor và PM viết thêm vào đó và Duy cần đọc lại sau.

**Câu hỏi còn mở**
- Cho PM/Duy sau khi có số: chủ đề nào vá, chủ đề nào soạn lại theo kế hoạch SK-083 (ngưỡng đề xuất (đ): soạn lại khi ≥ 1/3 ý chính chưa được hỏi hoặc mọi bài cùng dãy).
- Ba câu còn lại của đề xuất mục 8 (gộp LP, ai duyệt kế hoạch, LP vào gói) thuộc SK-083, không chặn ticket này.

**PM 29/11 trưa (trả lời "Cần PM/Duy quyết" của content-editor; PM chốt, Duy xem lại):**
1. *Thời tiết và thiên tai*: **vá trong đợt 8 (D2)**, mỗi bài đổi ≥ 2 ô format để hết dãy lặp; không soạn lại theo SK-083 trước mốc 16/1 (SK-083 chưa có engine). Ghi "chạm ngưỡng soạn lại" để xem lại sau mốc.
2. **Nới A1 sang Quiz** cho bài Explorer mở ở A1: được sửa câu 5 theo lộ trình và vá ô audit của chính bài đó trong cùng lượt (luật "mỗi bài mở ít lần nhất").
3. Bài Explorer đã qua đợt 10 đi theo **đợt 12** ("theo máy báo") cho phần audit.

## Đề xuất cho tài liệu khác (PM không sửa trong ticket này)

- `technical-plan.md`, phần `content-cli`: thêm lệnh `quiz audit` và thư mục `docs/audit/`.
- `tools/content-cli/README.md`: dev thêm mục `quiz audit`, định nghĩa "được kiểm", "được ôn", cấu trúc JSON (vùng dev).
- SK-071 (bước 2), SK-074 (đợt 10, 11), SK-079, SK-081: thêm một dòng "đầu vào: `docs/audit/quiz-summary.md` mục Thứ tự sửa" khi PM phụ trách các ticket đó rảnh tay.
- `docs/quiz-engine-proposal.md`: khi Duy trả lời mục 8, cập nhật trạng thái và ghi ngày.
- ~~`docs/quiz-thinking-tools-proposal.md` mục 11.1: dòng Sông hồ ghi "7/7 cùng dãy"~~ *(đã sửa 28/11 tối thành 5/7 cùng dãy, 3 cặp liền nhau trùng; SK-081 dòng Hiện trạng cũng đã sửa)*.

## Kết quả dev (29/11)

Chạy lúc **2026-11-29 00:52** (giờ VN), lượt `--all` đầu (tester chưa đối chiếu tay; `.md` chưa có kết luận nên chạy lại ghi đè được). Hai content-editor đang đổi khay → giỏ ở `content/explorer/*` và vài bài Discoverer cùng lúc: số Chơi trong bảng là của giờ chạy trên.

**File**
- Mới: `tools/content-cli/src/quiz/audit.ts` (đọc markdown bằng `syntax.ts`, ghép, chấm; thuần), `src/quiz/render.ts` (`.md`, `.json`, tổng hợp), `src/quiz/command.ts` (I/O, không ghi đè); `test/quiz-audit.test.ts`; fixture `test/fixtures/quiz-audit/` (`rules.json` + `explorer/audit-mau/` 3 bài).
- Sửa: `src/cli.ts` (đăng ký `quiz audit`, mục usage), `package.json` (script `quiz`), `README.md` (mục "quiz audit": định nghĩa được hỏi, được kiểm, được ôn, bậc ước, cấu trúc JSON `quiz-audit/1`).
- Đầu ra: `docs/audit/quiz-<slug>.md` + `.json` × 21, `docs/audit/quiz-summary.md`.
- Không sửa `content/`, `content/rules.json`, `src/validate/age-rules.ts`; không chạy `build`, `tts`.

**Test:** `npm test` 531/531 xanh (11 test mới); `npm run typecheck` sạch. `validate` không đổi hành vi: chạy trên một bản chép `content/` lúc 00:53 bằng `cli.ts` có và không có khối `quiz`, output trùng từng byte (0 lỗi · 324 cảnh báo trên bản chép đó). Chạy `validate content` thật lúc 00:42 được 0 lỗi · 330 cảnh báo, lúc 00:53 được 6 lỗi · 311 cảnh báo: 6 lỗi `md_ref_unknown` ở `explorer/noi-song-tren-trai-dat/02-nam-cuc.md` do bài đang được content-editor đổi khay → giỏ dở dang, không do ticket này.

**Hai chủ đề mẫu** (đối chiếu tiêu chí):
- `song-ho-va-vong-tuan-hoan-nuoc`: cặp liền nhau cùng dãy format **3** (3–4, 4–5, 5–6; dãy SC · FB · MC · OS · TF · TF); Khởi động một dạng **7/7**; Chơi **7/7** `build_tray`, bảng ghi "khay cũ, chờ SK-079". Ý chưa hỏi 4/21, chỉ DOK 1 4, core chưa kiểm 9/21, chưa ôn 8, `[?]` 14/70.
- `goi-ten-va-nhom-dong-vat`: 8/8 `sort_into_groups`, cặp cùng dạng Chơi **7**; 3 từ core mỗi bài (24); mọi câu Khởi động ghi `recall_from` và bài nguồn (4·w2 "Every bird can fly." → bài 3; 1·w1, 1·w2 `prior_knowledge`); q6 của 8 bài ghi đúng 8 key `misconception` khác nhau. Ý chưa hỏi 15/24, core chưa kiểm 15/24, `[?]` 50/76.

**`--all`:** exit 0, 21 chủ đề, 43 file (21 cặp + tổng hợp). Tổng hợp: 20 dòng đang chơi được (131 bài: 67 Discoverer + 64 Explorer; 9 bài lưu kho trong chủ đề đang chạy bị bỏ qua và ghi tên ở đầu bảng) + 1 dòng lưu kho (`an-uong-lanh-manh`, 2 bài) ở bảng riêng. Tổng (20 chủ đề): 393 ý chính, 124 chưa hỏi, 102 chỉ DOK 1; 363 từ core, 163 chưa kiểm (78 trong đó có trong câu hỏi Quiz khác), 114 chưa ôn; 33 cặp cùng dãy format; 97 cặp cùng dạng Chơi (phần lớn khay–khay); 31 bài Khởi động một dạng; **484 ô `[?]`** (+11 ở chủ đề lưu kho = 495 / 1266 ô; 138 ô `—` ngoài chủ đề).

**Quyết định dev (ghi để tester đối chiếu theo cùng định nghĩa, chi tiết ở README)**
1. Đọc cấu trúc markdown (`syntax.ts`), không qua content-schema: bài còn `build_tray` (SK-078 bỏ khỏi JSON) vẫn rà được.
2. Ứng viên ghép chỉ gồm ý của bài hiện tại và các bài **trước** (câu không hỏi điều bài sau mới dạy). Điểm cao nhất thắng; ưu tiên (bài này → bài `recall_from` → bài trước) chỉ dùng khi hoà; hoà cùng mức ưu tiên → `[?]`.
3. Câu Khởi động `recall_from` trỏ chủ đề khác, hoặc `kind: prior_knowledge` → `—` (máy chắc, không đếm, không `[?]`).
4. "Được hỏi" chỉ đếm Khởi động + Quiz ghép chắc; ô Chơi ghép chắc ghi cột riêng, không đếm; ô `[?]` không đếm, ghi ở cột "[?] có thể".
5. "Được kiểm" theo đúng định nghĩa ticket, chỉ trong Quiz của bài giới thiệu (Khởi động đứng trước ô Học nên không tính); thẻ `order_sequence` tính là đáp án. Thêm cột thông tin "Chỉ trong câu hỏi" (từ nằm trong câu hỏi một câu Quiz khác q2, vd "Which one is a mammal?") để PM thấy định nghĩa hẹp tới đâu; không tính là kiểm.
6. Ô `[?]` có thêm "gợi ý thêm lời giải" (ghép lại khi cộng `explanation_correct.en`): 215/495 ô `[?]` thành chắc theo cách này. Chỉ gợi ý cho content-editor và dữ liệu để hiệu chỉnh sau tester (Quyết định 2), không đổi số đếm.
7. Chưa chủ đề nào có bảng lộ trình (SK-081) nên mọi bậc là "(ước)" theo công thức ở README (Explorer: giỏ theo số giỏ/thẻ, câu 5 theo số lựa chọn; Discoverer: giỏ = 1, OS/BC = 2). Khay cũ không có bậc.
8. Cặp cùng dạng Chơi tính cả khay–khay; hai bài cùng không có Chơi không tính.

**Còn chưa chắc**
- Tỉ lệ `[?]` cao ở Explorer (vd #1 50/76): câu Explorer ngắn ("Which one has feathers?" + "sparrow") thường chỉ chung 1 từ với ý chính. Đúng ngưỡng 2 từ của Quyết định 2; nếu tester thấy ô `[?]` phần lớn đoán đúng thì có thể cho gợi ý-lời-giải vào phép đếm (cần PM chốt), chạy lại `--all` trước khi content-editor bắt đầu.
- "Bậc giảm" ở nhiều chủ đề Explorer là do bài đầu có giỏ 3 giỏ (ước bậc 3) rồi bài sau 2 giỏ: số ước thô, chỉ để tham khảo tới khi SK-081 có bảng.
- Tiêu chí "chạy lại không ghi đè `.md` đã có kết luận" đã kiểm bằng test (fixture: `.md` giữ, `.json` ghi lại, `--force` ghi đè); chưa kiểm trên file thật vì chưa ai viết kết luận.
- `.json` không nhận lại chữ content-editor sửa trong `.md` (ô `[?]` đã giải): `quiz report` (SK-083) cần đọc cả `.md` hoặc cho editor sửa ở chỗ khác; ghi để SK-083 quyết.

### Lượt 2 (29/11)

Sửa theo "Đối chiếu tester (29/11)", chạy lại `--all` lúc **2026-11-29 02:07** (giờ VN). Không mở file nào trong `content/`; content-editor vẫn đang đổi khay → giỏ nên số Chơi là của giờ chạy này (hai chủ đề mẫu không đổi từ lượt 1: `git status` sạch ở hai thư mục đó).

**Sửa trong `src/quiz/audit.ts`**
1. *Lỗi 1 (ưu tiên bài chỉ phá hoà):* ý của bài chứa ô (Quiz, Chơi) và ý của bài `recall_from` được **cộng 1 điểm** (`OWN_LESSON_BONUS`), không chỉ phá hoà. Bằng điểm thì đoán ý của bài này trước.
2. *Ngưỡng chắc:* ô **chắc** khi có ≥ 2 từ chung **và** hơn ứng viên kế ≥ 2 điểm (`MIN_LEAD`); dẫn 1 điểm thành `[?]` (lý do "hoà điểm: …" hoặc "cách ý kế dưới 2 điểm: …").
3. *Khởi động không so với ý của bài mình* (đứng trước ô Học, cùng lý do với định nghĩa "được kiểm").
4. *Lỗi 2 (cột "[?] có thể"):* gồm mọi ô `[?]` có ý đó là đoán chính, **một trong 3 ứng viên**, hoặc gợi ý lời giải (`mayAsk`). Cảnh báo `lp_dok1_only` cũng ghi "(có thể thêm: … [?])".
5. *Góp ý 3:* câu có `statement.en`/`sentence.en` chỉ đem chữ đó đi so, bỏ `prompt.en` khuôn mẫu; trường mới `question_match_en` trong `.json` (thêm trường, không đổi `quiz-audit/1`).
- `render.ts`: chú thích bảng (a), (b) theo luật mới. README mục `quiz audit`: luật ghép mới, cột "[?] có thể", trường JSON mới.
- Fixture: `03-nhen-va-oc.md` (bài 3 fixture) đổi nhãn giỏ "Spins silk"/"Has a shell" → "Spins a silk web"/"Spins no web" để ô Chơi vẫn chắc theo luật mới (fixture vẫn "không ô `[?]`", vẫn đúng sáu cảnh báo).

**Đo lại bằng bảng tay của tester** (script `compare.mjs`, `compare2.mjs` của tester, không sửa, chạy trên `docs/audit/` mới; thêm `lot2/measure.ts` trong scratchpad phiên):

| Hạng mục | `goi-ten-va-nhom-dong-vat` | `song-ho-va-vong-tuan-hoan-nuoc` |
| --- | --- | --- |
| Dãy format · bảng từ core | 100 % · 100 % (24/24) | 100 % · 100 % (21/21) |
| Ô máy ghi **chắc** khác tay | **1/13 = 7,7 %** (lượt 1: 6/24 = 25,0 %) | **2/30 = 6,7 %** (lượt 1: 8/44 = 18,2 %) |
| trong đó khác hẳn (không trùng cả ý phụ của tay) | 0 | 1 (D 6·w1 → 5.1, tay 5.3) |
| Ô `[?]` | 61/76 (lượt 1: 50) · đoán chính trùng tay 43 = 70,5 % | 28/70 (lượt 1: 14) · trùng tay 20 = 71,4 % |
| Ý tay của ô `[?]` có trong cột "[?] có thể" | 57/61 | 25/28 |
| Ý chưa hỏi · chỉ DOK 1 | 17/24 · 5 | 6/21 · 7 |

Ô chắc còn khác tay: E 6·play → 6.3 (tay "6.2 (?) 6.3"), D 1·q6 → 1.3 (tay "1.1 (?) 1.3"), D 6·w1 → 5.1 (tay 5.3). Ba ý tester nêu ở lỗi 2 nay có ô để xem: 2.3 ← 2·q6, 6·w3 (cùng 2·play, 2·q5); 6.3 ← 6·q4; 7.3 ← 7·q4. D 4·q6, 5·q6 không còn ghép chắc vào 1.3 (thành `[?]`, đoán 4.1 và 5.2, đúng ý tay); ý 1.3 Discoverer hết "4 lần hỏi"; `lp_dok1_only` của 5.2 vẫn còn (5·q2 DOK 1 là ô chắc duy nhất) nhưng ghi "(có thể thêm: 5·q6 … [?])".

**Đổi lại:** nhiều ô `[?]` hơn hẳn: **805 ô** ở 20 chủ đề đang chơi được (lượt 1: 484), + 14 ở chủ đề lưu kho = **819 / 1266 ô** (309 chắc, 138 `—`). Vì "được hỏi" chỉ đếm ô chắc, cột "Ý chưa hỏi" của tổng hợp tăng từ 124 lên **217/393** (chỉ 4 ý trong đó không có ô `[?]` nào "có thể"); "chỉ DOK 1" 103. Hai cột này là **cận trên** tới khi content-editor giải `[?]`; PM nên dùng số sau khi giải để áp ngưỡng "soạn lại khi ≥ 1/3 ý chưa hỏi".

**Test:** `npm test` **541/541 xanh** (73 suite, 42,8 s; `quiz-audit.test.ts` 14/14, thêm 3: lỗi 1 (câu bài sau chung 2 từ với ý bài trước, 1 từ với ý bài mình → `[?]`, đoán ý bài mình; Khởi động `recall_from` được cộng, không so ý bài mình), lỗi 2 (ý chỉ là ứng viên thứ hai có trong "[?] có thể" và trong `lp_unasked`; `lp_dok1_only` ghi ô `[?]`), bỏ prompt khuôn mẫu); `npm run typecheck` sạch. `validate`, `build` không đụng.

**`--all`:** exit 0, 21 chủ đề, **43 file** (21 cặp + `quiz-summary.md`). Trước khi chạy đã kiểm: không file `.md` nào trong `docs/audit/` có chữ trong `## Kết luận (content-editor)` (summary chỉ có chú thích `<!-- -->` ở `## Thứ tự sửa (PM)`), nên chạy không `--force`, không file nào bị "giữ".

**Còn chưa chắc**
- Tỉ lệ `[?]` ~65 % (Explorer #1 80 %): việc giải tay của content-editor tăng (805 so với 484 ô). Cách giảm đã thử trong scratchpad: cho gợi ý lời giải xác nhận ô dẫn 1 điểm thì Discoverer lên 9,4 % (sát ngưỡng), không giữ. Ngưỡng hiện tại có dư (7,7 % và 6,7 %) cho bài đổi sau này.
- Đo trên 2 chủ đề mẫu (43 ô chắc); 19 chủ đề còn lại chưa ai đối chiếu tay. Tester nên đối chiếu lại hai chủ đề mẫu bằng bảng tay đã có để xác nhận số trên.

## Đối chiếu tester (29/11)

Cách làm: tester tự đọc 15 bài, lập bảng tay (dãy format, từ core theo đúng định nghĩa README, ghép từng ô ↔ ý chính) **trước** khi mở `docs/audit/`, bằng bộ đọc markdown riêng (không dùng `src/quiz/`). Hai chủ đề mẫu không bị sửa từ 25/11 và 28/11 nên cùng trạng thái file với lượt máy chạy 00:52. Bảng tay và script đối chiếu ở scratchpad phiên (`sk082/hand-match.md`, `hand-ex1.md`, `hand-d1.md`, `compare*.mjs`); không commit.

### Kết quả đối chiếu

| Hạng mục | `goi-ten-va-nhom-dong-vat` | `song-ho-va-vong-tuan-hoan-nuoc` |
| --- | --- | --- |
| Dãy format q1–q6 (+ Khởi động, Chơi, câu 5, cặp cùng dãy, cặp cùng Chơi, Khởi động một dạng) | **trùng 100%** (8/8 bài) | **trùng 100%** (7/7 bài) |
| Bảng từ core (kiểm ở đâu, chỉ trong câu hỏi, ôn ở bài nào) | **trùng 100%** (24/24 dòng) | **trùng 100%** (21/21 dòng) |
| Ô `—` (ngoài chủ đề / kiến thức nền) | 2 ô, khác tay **0** | 12 ô, khác tay **0** |
| Ô máy ghi **chắc** | 24 ô · khác tay **6 = 25,0%** (khác hẳn 4 = 16,7%) | 44 ô · khác tay **8 = 18,2%** (khác hẳn 7 = 15,9%) |
| Chỉ tính ô Khởi động + Quiz (bỏ Chơi) | 19 ô · khác **3 = 15,8%** | 39 ô · khác **7 = 17,9%** |
| Ô `[?]` | **50/76**; đoán chính của máy trùng tay 35 (70,0%) | **14/70**; trùng tay 9 (64,3%) |
| Gợi ý thêm lời giải | 47 ô · đúng 35 = **74,5%**; riêng 16 ô gợi ý thành "chắc" đúng 13 = **81,3%** | 12 ô · đúng 7 = **58,3%**; riêng 7 ô thành "chắc" đúng 6 = **85,7%** |

Tiêu chí "≤ 10% ở ô không `[?]`": **chưa đạt** ở cả hai chủ đề (25,0% và 18,2%; bỏ ô Chơi vẫn 15,8% và 17,9%).

### Ô "chắc" máy khác tay (14 ô)

| Ô | Câu | Máy | Tay | Nhận xét |
| --- | --- | --- | --- | --- |
| E 1·q3 | Pets find their own food. (Sai) | 1.2 | 1.1 (phụ: 1.2) | Câu nói về thú cưng; máy ăn "find, food" của ý 1.2 |
| E 2·q6 | You have hair, so you are a mammal. | 2.1 | **2.3** | Câu misconception `people_not_animals`, đúng là 2.3 "People are mammals, too." → máy làm 2.3 thành "chưa hỏi" |
| E 3·play | Bird / Reptile | 3.3 | 3.1 · 3.2 | Nhãn giỏ "bird", "reptile" trùng ý 3.3 (câu về trứng) |
| E 6·play | Plant-eater / Meat-eater / Eats both | 6.3 | 6.2 (phụ: 6.3) | Chấp nhận được |
| E 7·w3 | Frogs lay eggs in water. (ôn bài 4) | 3.3 | **4.3** | `recall_from` trỏ bài 4 nhưng chỉ phá hoà, không cộng điểm |
| E 7·play | Six legs / More than six legs | 5.3 | 7.2 · 7.3 | Ghép vào ý **bài 5** |
| D 1·q4 | Put the river in order, mountain to sea | 1.2 | 1.3 | Nhãn thẻ "streams joining" ăn điểm |
| D 1·q6 | Rivers flow into the sea… | 1.3 | 1.1 (phụ: 1.3) | Chấp nhận được |
| D 4·q6 | …So people dug every lake. (Sai) | **1.3** | 4.1 | Ghép vào ý **bài 1** chỉ vì chung "water, lak" |
| D 5·q6 | …not a hidden lake. (Sai) | **1.3** | 5.2 | Như trên; làm ý 5.2 thành `lp_dok1_only` sai |
| D 6·w1 | Rain that soaks into the ground is gone for good. | 5.1 | 5.3 | Đáp án Sai → ý "nước trồi lại ở mạch" |
| D 6·play | Build a water cycle | 6.1 | 6.3 | |
| D 6·q4 | Start at the sea… đặt thứ tự | 6.2 | 6.3 | Cả vòng tuần hoàn = 6.3 |
| D 6·q6 | This rain is new water… (Sai) | 6.2 | 6.3 | Lời giải "Rain is old water…" = 6.3 |

Chỗ **tay cũng không chắc** (đã ghi `(?)` trong bảng tay, 18 ô): E 1·play, 1·q3, 1·q4, 2·w2 (không ý nào), 2·q4 (không ý nào), 3·w2, 3·play, 4·play, 6·play, 7·play, 8·play, 8·q4, 8·q5; D 1·play, 1·q6, 2·play, 3·q3, 3·q6, 5·q4, 5·q5, 6·q3, 6·q5. Máy đánh `[?]` đúng ở E 2·q4 (0 từ chung, tay cũng không ghép được).

### Lỗi tìm trong `src/quiz/`

1. **Lỗi · ưu tiên bài chỉ phá hoà, không cộng điểm** (`audit.ts:265–272`, `tier` chỉ vào `sort` sau `b.score - a.score`). Một câu của bài sau ghép **chắc** vào ý của bài trước khi điểm cao hơn đúng một chút: 3 ô (E 7·play → 5.3; D 4·q6 → 1.3; D 5·q6 → 1.3), cả ba đều thắng với **đúng 2 điểm** (ngưỡng tối thiểu) trong khi ý của chính bài đó được 1. Hệ quả: bảng (a) ghi ý 1.3 của Discoverer "4 lần hỏi" (đúng 2), và cảnh báo `lp_dok1_only` cho ý 5.2 là **báo nhầm**. Đề xuất: cộng điểm ưu tiên (ý bài hiện tại +1, ý bài `recall_from` +0,5) hoặc hạ xuống `[?]` khi `best.score === MIN_SHARED_WORDS` mà ý thắng thuộc bài trước và bài hiện tại có ứng viên điểm ≥ 1.
2. **Lỗi · cột "`[?]` có thể" chỉ nhận ứng viên tốt nhất** (`audit.ts:483`, `maybe` lọc theo `match.key_point`). Ba ý Explorer bị báo `lp_unasked` mà **không có ô `[?]` nào** để content-editor xem lại, trong khi tay tìm được câu hỏi: **2.3** ← 2·q6, 6·w3; **6.3** ← 6·q4; **7.3** ← 7·q4. Đề xuất: `maybe` gồm mọi ứng viên điểm ≥ 1 của ô `[?]` (và của ô "chắc" sát ngưỡng), không chỉ ứng viên nhất.
3. **Góp ý · chữ khuôn mẫu lọt vào phép so** (`audit.ts:96`): ô `fill_blank_bank` nối cả `prompt.en` "Pick the missing word" vào chữ đem so; ô q6 Discoverer nối "Is Na right?". Hiện không gây lệch (không ý chính nào chứa các từ đó) nhưng nên bỏ `prompt` khi đã có `sentence.en`/`statement.en`.
4. **Góp ý · ngưỡng 2 từ quá thô cho Explorer**: 50/76 ô `[?]` vì câu Explorer ngắn ("Which one has feathers?" + "sparrow"). Số liệu cho Quyết định 2 và cho câu hỏi của dev (có đưa gợi ý vào phép đếm không): đoán chính ở ô `[?]` đúng 70,0% (E) và 64,3% (D); gợi ý lời giải đúng 74,5% và 58,3%; **riêng 23 ô mà gợi ý thành "chắc" đúng 19 = 82,6%**, tức ngang độ đúng của ô "chắc" hiện nay (75,0% E, 81,8% D). Nếu PM muốn giảm `[?]`, đưa **chỉ** nhóm `hint.sure` vào phép đếm là đổi ngang chất lượng, không phải cải thiện; sửa lỗi 1 và 2 nên làm trước.

### Test và "không ghi đè"

- `npm test` `tools/content-cli` (chạy lại 29/11 01:35): **538/538 xanh, 0 fail**, 73 suite, 43,4 s (dev ghi 531 lúc 00:52; chênh 7 test là của phiên khác, không phải `quiz audit`). Riêng `test/quiz-audit.test.ts`: **11/11 xanh** (fixture 3 bài sáu điều cố ý, `[?]`, `termIn`, bảng lộ trình, ghi file, CLI).
- Fixture của dev không có ca nào cho lỗi 1 và 2 ở trên; nên thêm: một bài sau có câu chung 2 từ với ý bài trước và 1 từ với ý bài mình; một ý chính chỉ là ứng viên thứ hai của một ô `[?]`.
- **Không ghi đè (kiểm trên file thật, chép ra scratchpad, không đụng `docs/audit/`):** chép `quiz-goi-ten-va-nhom-dong-vat.{md,json}`, thêm một dòng vào `## Kết luận (content-editor)`, chạy `quiz audit content/explorer/goi-ten-va-nhom-dong-vat --out <bản chép>` → in `giữ …: mục "Kết luận (content-editor)" đã có chữ`, `.md` giữ nguyên sha `f0b9fc90…`, `.json` ghi lại (sha đổi), exit 0. Chạy lại với `--force` → `.md` bị ghi đè, dòng thử mất. Đúng như mục 3 phần dev.
- `git status`: `content/` không có file nào đổi vì phiên tester (các file `content/` đang M là của content-editor đổi khay → giỏ); `docs/audit/` không bị phiên này ghi.

### Việc còn lại trước khi content-editor bắt đầu

Dev sửa lỗi 1 và 2, chạy lại `--all` (vì `.md` chưa có kết luận nên còn ghi đè được), rồi tester đối chiếu lại hai chủ đề mẫu trên bảng tay đã có.

### Lượt 2 (29/11) — xác nhận

Chạy lại `compare.mjs`, `compare2.mjs` (bảng tay 29/11, không sửa) trên `docs/audit/` sinh lúc 02:07, thêm `lot2b/verify.mjs` cho cột "[?] có thể". Hai chủ đề mẫu trong `content/` không đổi từ lượt 1 (`git status` sạch ở hai thư mục đó), nên bảng tay vẫn dùng được nguyên.

| Hạng mục | `goi-ten-va-nhom-dong-vat` | `song-ho-va-vong-tuan-hoan-nuoc` |
| --- | --- | --- |
| Dãy format · bảng từ core | **100 %** (8/8 bài) · **100 %** (24/24 dòng) | **100 %** (7/7 bài) · **100 %** (21/21 dòng) |
| Ô máy ghi **chắc** | 13 ô (lượt 1: 24) · khác tay **1 = 7,7 %** | 30 ô (lượt 1: 44) · khác tay **2 = 6,7 %** |
| trong đó khác hẳn (không trùng cả ý phụ của tay) | 0 | 1 (6·w1 → 5.1, tay 5.3) |
| Ô `—` (ngoài chủ đề / kiến thức nền) | 2, khác tay **0** | 12, khác tay **0** |
| Ô `[?]` | **61/76** (80 %) · đoán chính trùng tay 43 = **70,5 %** (77,0 % kể ý phụ) | **28/70** (40 %) · trùng tay 20 = **71,4 %** (78,6 %) |
| Ý tay của ô `[?]` nằm trong cột "[?] có thể" | **55/61 = 90,2 %** (tính cả ý phụ của tay: 57/61 = 93,4 %, = số dev ghi) | **25/28 = 89,3 %** (tính ý phụ: 26/28) |
| Gợi ý lời giải đúng | 54 ô · 39 = 72,2 %; riêng 11 ô `hint.sure` đúng 9 = 81,8 % | 23 ô · 15 = 65,2 %; riêng 9 ô `hint.sure` đúng 7 = 77,8 % |
| Ý chưa hỏi · chỉ DOK 1 | 17/24 · 5 | 6/21 · 7 |

**Tiêu chí tester "≤ 10 % ở ô không `[?]`": đạt** (7,7 % và 6,7 %); dãy format và từ core 100 % — đạt. Số trùng khớp với bảng dev ghi ở "Kết quả dev › Lượt 2"; chênh duy nhất là cột "[?] có thể" của Explorer (55 vs 57) do cách đếm: dev tính cả ô mà ý trùng là **ý phụ** của bảng tay và 2 ô tay ghi "không ý nào" (2·w2, 2·q4).

**Hai lỗi lượt 1 đã hết**
- *Lỗi 1 (ưu tiên bài chỉ phá hoà):* cả ba ô dẫn chứng nay là `[?]` với đoán chính đúng ý tay — E 7·play (ứng viên 7.2, 7.3, 5.3 cùng 2 điểm), D 4·q6 → 4.1 (tay 4.1), D 5·q6 → 5.2 (tay 5.2). Ý 1.3 Discoverer hết "4 lần hỏi"; cảnh báo `lp_dok1_only` của 5.2 vẫn còn nhưng nay kèm "(có thể thêm: 5·q1, 5·q4, 5·q5, 5·q6, 7·w3 [?])" nên content-editor có ô để xem.
- *Lỗi 2 (cột "[?] có thể" chỉ nhận ứng viên nhất):* ba ý tester nêu nay đều có ô — Explorer 2.3 ← 2·play, 2·q5, 2·q6, 6·w3; 6.3 ← 6·q1…6·q6, 7·w1, 8·w3; 7.3 ← 7·play, 7·q3, 7·q4, 8·w1. Trên cả 21 chủ đề: 221 ý chưa hỏi, chỉ **4** ý không có ô `[?]` nào gợi.
- *Góp ý 3 (chữ khuôn mẫu):* đã bỏ. Quét `content/` cho thấy chỉ có 3 mẫu `prompt.en` bị bỏ khi đã có `statement`/`sentence`: "Pick the missing word" (78), "Is Na right?" (78), "Pick the missing words" (3) — đều là câu khuôn, không mất chữ thật ở chủ đề nào.

**Đọc `src/quiz/audit.ts` lượt 2 — không thấy lỗi mới.** `OWN_LESSON_BONUS` chỉ cộng khi ý có ít nhất 1 từ chung (`audit.ts:304`); Khởi động không lấy ý bài mình làm ứng viên (`ownLesson = null`, `audit.ts:297`, `301`); `MIN_LEAD` tính trên điểm đã cộng thưởng (`audit.ts:314`); `mayAsk` nhận đoán chính, mọi ứng viên và gợi ý lời giải (`audit.ts:505`). Ba góp ý nhỏ (không chặn):

1. *Góp ý · cột "[?] có thể" bị cắt ở 3 ứng viên* (`MAX_CANDIDATES = 3`, `audit.ts:260, 309`; `mayAsk` đọc `match.candidates`, không đọc ứng viên của `hint`). 4/61 ô Explorer và 3/28 ô Discoverer có ý tay rơi ngoài top 3, nên không xuất hiện ở cột "[?] có thể" của ý đó: E 4·q3, 4·q4 (tay 4.3), 8·q4 (tay 8.2), 1·q4 (tay 1.1); D 6·play, 6·q4 (tay 6.3), 5·q4 (tay 5.3). Ví dụ ý 6.3 Discoverer: cảnh báo `lp_dok1_only` không trỏ 6·q4 và 6·play, đúng hai ô tay cho là hỏi 6.3. Đề xuất: giữ mọi ứng viên có ≥ 1 từ chung trong `maybe` (vẫn cắt 3 ở cột "Điểm" của bảng (b)), hoặc gộp thêm ứng viên của `hint`.
2. *Góp ý · mẫu đo đã co lại.* Ô "chắc" Explorer còn 13/76; 1 ô sai là 7,7 %, 2 ô là 15,4 %. Số 7,7 % đạt ngưỡng nhưng độ tin cậy thấp; nếu PM muốn chắc hơn thì nên đối chiếu tay thêm một chủ đề thứ ba (chưa kiểm: 19 chủ đề còn lại).
3. *Góp ý · chi phí cho content-editor.* Tiêu chí "0 ô `[?]`" nay là **819/1266 ô** (Explorer #1: 61/76, có cả những ô rõ như 1·q1 "A cat can be a pet." → 1.1, `[?]` chỉ vì chung đúng 1 từ "pet"), và nhiều cột "[?] có thể" dài 7–12 ô (ý 1.2 Explorer: 12 ô). Số đo chất lượng: đoán chính của máy ở ô `[?]` đúng ~70 % — nghĩa là phần lớn việc là xác nhận, nhưng khối lượng gấp 1,7 lần lượt 1. PM nên biết trước khi giao cho content-editor; đưa `hint.sure` vào phép đếm chỉ đổi ngang chất lượng (81,8 % và 77,8 %, ngang ô chắc), không nên.

**Fixture sửa theo luật mới:** dev đổi nhãn giỏ bài 3 fixture (`test/fixtures/quiz-audit/explorer/audit-mau/03-nhen-va-oc.md`) để ô Chơi vẫn "chắc". Hợp lệ (fixture, không phải `content/`), nhưng ghi lại: fixture được chỉnh theo code, nên nó không còn là phép kiểm độc lập cho ô Chơi; sáu cảnh báo cố ý vẫn đúng.

**Test (chạy một lần, 29/11 ~02:40):** `npm test` `tools/content-cli` → **541 tests · 73 suites · pass 541 · fail 0**, 47,9 s. Không có test đỏ ở `validate` (phiên SK-081 song song không làm đỏ gì ở lượt chạy này). `test/quiz-audit.test.ts`: **14/14**, có đúng hai ca mới cho lỗi 1 (`lượt 2 · lỗi 1: câu bài sau…`) và lỗi 2 (`lượt 2 · lỗi 2: ý chỉ là ứng viên thứ hai…`) như tester đề nghị, cộng ca bỏ prompt khuôn mẫu.

**Đối chiếu `quiz-summary.md` (02:07):** tổng 131 bài · 393 ý · **217 ý chưa hỏi** · 103 chỉ DOK 1 · 363 từ core (163 chưa kiểm, 114 chưa ôn) · 33 cặp cùng dãy · **805 ô `[?]`**; đếm lại từ 21 file `.json`: 1266 ô = 309 chắc + 819 `[?]` (805 + 14 lưu kho) + 138 `—` — khớp. Hai dòng chủ đề mẫu khớp tiêu chí nghiệm thu (Sông hồ: 3 cặp cùng dãy, 7 bài Khởi động một dạng, 7/7 khay cũ; Gọi tên: 7 cặp cùng Chơi, 24 từ core).

Tester không sửa `content/`, `docs/audit/`, `tools/`; chỉ ghi mục này. `git status`: `docs/audit/` không bị phiên này ghi.

## Kết luận content-editor 29/11

Làm trên bảng máy lúc 02:07 (không chạy lại `quiz audit`, không mở file nào trong `content/` để sửa; chỉ đọc câu hỏi, đáp án, lời giải qua `.json` của audit, vốn rút từ bài). Hai content-editor khác đang sửa Explorer #1 và *Sông hồ* nên bài thật có thể đã khác bảng; phần giải là của bản 02:07.

**Cú pháp giải** (theo README `quiz audit` mục đầu ra): ở cột "Chắc?" bảng (b), `[?]` thay bằng id ý (ví dụ `4.3`) hoặc `— (lý do)`; ô máy "chắc" mà sai ghi `id (sửa)`; ghi chú thêm (ý phụ, lý do) nối vào cột "Ghi chú" với tiền tố `CE:`. Bảng (a) và (e) giữ nguyên số máy (dòng `match_unsure` ở (e) vẫn còn chữ `[?]`); đếm lại sau giải ở `quiz-summary.md` mục "Thứ tự sửa (PM)". `.json` không nhận phần giải (đúng như README); `quiz report` (SK-083) cần đọc cột "Chắc?" của `.md`.

**Tiến độ:** xong 2 chủ đề mẫu và 6 chủ đề pilot Discoverer #1–#6 (8/20 chủ đề đang chơi được). Ô `[?]`: **805 → 480** ở 20 chủ đề (+14 ở chủ đề lưu kho, chưa làm). Còn 12 chủ đề chưa giải: Discoverer #7 *Hệ Mặt Trời* (48), #8 *Đại dương* (39), #9 *Nước đổi dạng* (33); Explorer #2–#10 (360 ô).

| Chủ đề | `[?]` | Ô `—` mới | Ô "chắc" sửa | Ý chưa hỏi sau giải | Đề xuất · đợt |
| --- | --- | --- | --- | --- | --- |
| goi-ten-va-nhom-dong-vat | 61 → 0 | 3 | 0/13 | 0/24 | vá · A1 (bài 2, 4, 5, 7) + đợt 12 hoặc chờ SK-083 (bài 6, 8) |
| song-ho-va-vong-tuan-hoan-nuoc | 28 → 0 | 1 | 1/30 (6·w1) | 0/21 | vá · đợt 11 (D5) |
| be-mat-trai-dat | 36 → 0 | 1 | 0/9 | 1/15 (2.3) | vá · đợt 5 (D0) |
| khung-long | 35 → 0 | 1 | 1/11 (5·q6) | 0/15 | vá · đợt 7 (D1) |
| ho-hap | 27 → 0 | 3 | 0/7 | 0/12 | vá · đợt 7 (D1) |
| nao-bo-va-giac-quan | 25 → 0 | 0 | 0/8 | 0/12 | vá (3/4 bài một dãy, sát ngưỡng) · đợt 7 (D1) |
| thoi-tiet-va-thien-tai | 24 → 0 | 1 | 0/18 | 0/15 | **soạn lại theo SK-083** (5/5 bài một dãy) hoặc vá format · đợt 8 (D2) |
| da-va-dat | 89 → 0 | 1 | 3/35 (11·q3, 11·q4, 12·w1) | 1/42 (13.3) | vá · đợt 8 (bài 1–7), đợt 9 (bài 8–14) |

**Đối chiếu ô "chắc" (đề nghị của tester):** trên 6 chủ đề pilot, máy ghi chắc 88 ô, content-editor sửa **4 = 4,5 %**; cộng hai chủ đề mẫu 6/131 = 4,6 % (Explorer #1 0/13; *Sông hồ* 1/30, trùng đúng ô tester đã nêu). Dưới ngưỡng 10 %, mẫu nay đủ lớn (131 ô). Mẫu lỗi: câu Sai mà lời giải nói ý khác ý chung từ với câu (D *Sông hồ* 6·w1, *Khủng long* 5·q6); câu kết luận thí nghiệm chung bộ từ với ý "cách làm" (*Đá và đất* 11·q3, 11·q4, 12·w1).

**Điều rút ra sau giải:** máy báo 217/393 ý chưa hỏi chủ yếu do ngưỡng 2 từ; sau giải, 8 chủ đề chỉ còn 2/156 ý chưa hỏi. Vấn đề thật nằm ở chỗ khác: (1) **từ core chưa kiểm** cao (Khủng long 12/16, Đá và đất 18/46, Explorer #1 15/24), vì câu hỏi dùng từ đơn giản thay từ core ("meat-eater" thay "carnivore"); (2) **dãy format lặp** (Thời tiết và thiên tai 5/5, Đá và đất 9/14, Não bộ 3/4, *Sông hồ* 5/7); (3) **ý chỉ hỏi DOK 1** (2–6 ý mỗi chủ đề, Đá và đất là các ý kỹ năng thí nghiệm chỉ hỏi "dùng dụng cụ gì"); (4) **ý hỏi quá 4 lần** (Đá và đất 3.2 hỏi 7 lần, Explorer #1 6.2 hỏi 6 lần) trong khi ý bên cạnh chỉ một câu; (5) vài câu q6 misconception không gắn ý chính (*Bề mặt Trái Đất* 4·q6) và vài câu hỏi ngoài ý chính (*Hô hấp* 1·q5, *Khủng long* 5·q3, *Thời tiết và thiên tai* 1·q3). Chi tiết từng bài, ô, việc ở mục `## Kết luận (content-editor)` của từng `quiz-<slug>.md`.

**File đã sửa:** `docs/audit/quiz-goi-ten-va-nhom-dong-vat.md`, `quiz-song-ho-va-vong-tuan-hoan-nuoc.md`, `quiz-be-mat-trai-dat.md`, `quiz-khung-long.md`, `quiz-ho-hap.md`, `quiz-nao-bo-va-giac-quan.md`, `quiz-thoi-tiet-va-thien-tai.md`, `quiz-da-va-dat.md` (cột "Chắc?", cột "Ghi chú" phần `CE:`, mục Kết luận); `docs/audit/quiz-summary.md` mục `## Thứ tự sửa (PM)` (nháp, PM xác nhận); ticket này (mục này). Sau khi `quiz-summary.md` có chữ ở mục PM, chạy lại `--all` sẽ **giữ** file tổng hợp; muốn số máy mới thì phải `--force` và chép lại nháp.

**Chưa chắc:** (a) ô Chơi và ô hỏi cả một chuỗi (OS cả vòng tuần hoàn, cả bốn lớp Trái Đất) được ghi một ý, ý phụ ghi ở `CE:`; người khác có thể chọn ý phụ, không đổi kết luận vì ô Chơi không đếm và các ý đó đều đã có câu khác. (b) Ba ô gần ranh giới tôi chọn theo lời giải: *Sông hồ* 3·q6 → 3.2, *Bề mặt* 5·q4 → 5.3, *Đá và đất* 12·q4 → 12.2; nếu đổi thì 3.2, 12.2 vẫn được hỏi ở chỗ khác hoặc thành chỉ một câu, không thành "chưa hỏi" (trừ 3.2 *Sông hồ*: chỉ có 3·q6). (c) Đề xuất đợt cho Explorer phụ thuộc PM nới phạm vi A1 và dùng đợt 12; nếu không, các bài Explorer đã qua đợt 10 chỉ còn đường SK-083. (d) Tiêu chí "21 file 0 ô `[?]`" chưa đạt: còn 12 chủ đề + chủ đề lưu kho.

## Explorer #2–#10 (content-editor 29/11 tối)

Bước E1b của [docs/explorer-device-plan.md](../explorer-device-plan.md). Làm trên bảng máy 02:07, cùng cú pháp lượt trước (cột "Chắc?": id ý, `— (lý do)`, `id (sửa)`; ý phụ ở "Ghi chú" mở đầu `CE:`). Không chạy lại `quiz audit`, không sửa file nào trong `content/`. **Đối chiếu bài thật:** đọc `prompt.en`, `format`, dạng Chơi và nhãn giỏ của 57 bài lúc giải (một content-editor khác đang sửa `content/explorer/` theo E1a, nên bài có thể đổi tiếp sau lúc đọc). 13 bài không đổi từ 02:07; các bài còn lại đổi chủ yếu ở `## Chơi` (khay cũ thành giỏ hoặc `arrange_board`, ghi ở ô Chơi từng bảng). **Quiz lệch bảng 02:07 ở 3 ô:** *Những nơi sống* 8·q2 nay "A buffalo is a wild animal." (hỏi 8.3, bản 02:07 là "sloth" 3.3); *Cây quanh em* 5·q1 nay "Eggs come from plants." (hỏi 5.1, bản 02:07 là "root we eat" 5.2); *Gọi tên* (#1) 4·q4 nay "Which one will grow into a frog?" (thay OS "How does a frog grow?", vì Chơi bài 4 đã thành `arrange_board` vòng đời ếch). Hai ô đầu ghi id theo bài thật kèm `CE:` ở ô.

### Bảng `[?]` trước/sau

| # | Chủ đề | `[?]` | Ô `—` mới | Ô "chắc" sửa | Ý chưa hỏi (máy → sau giải) | Chỉ DOK 1 · hỏi > 4 lần (sau giải) | Dãy lặp | Đề xuất |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | sinh-vat-song-o-dau | 43 → 0 | 2 | 0/17 | 12 → **1/21** (5.2) | 6 · 4 (1.2, 3.2, 4.1, 5.1) | 0 cặp; Khởi động bài 2 một dạng | vá, 5 bài |
| 3 | chuoi-thuc-an | 30 → 0 | 0 | 0/3 | 10 → **1/12** (1.1) | 2 · 1 (1.2) | 1 cặp (3–4) | vá, 3 bài |
| 4 | noi-song-tren-trai-dat | 40 → 0 | 3 | 0/25 | 13 → **3/24** (4.1, 6.2, 7.3) | 8 · 1 (1.2, 6 lần) | 4 cặp; Khởi động bài 5, 6 một dạng | vá (12,5 % < 1/3), 8 bài |
| 5 | thoi-tiet-va-cac-mua | 39 → 0 | 0 | 1/10 (1·q5) | 11 → **0/18** | 3 · 1 (2.2) | 1 cặp (5–6) | vá, 3 bài |
| 6 | co-the-cua-em | 39 → 0 | 1 | 0/11 | 14 → **3/18** (1.2, 2.3, 4.1) | 2 · 3 (1.3, 2.2, 4.2) | 1 cặp (2–3) | vá, 5 bài |
| 7 | cay-quanh-em | 49 → 0 | 0 | 0/8 | 16 → **1/21** (4.2) | 5 · 2 (1.1; 4.3 6 lần) | 0 cặp; Khởi động bài 1, 3 một dạng | vá, 6 bài |
| 8 | lon-len | 38 → 0 | 0 | 1/10 (6·q5) | 14 → **2/18** (1.3, 6.2) | 4 · 1 (6.1) | **4 cặp, bài 1–5 cùng một dãy** (5/6); Khởi động 3 bài một dạng | vá có điều kiện (hết dãy chung sau E1a + E2), 5 bài |
| 9 | nui-song-va-bien | 40 → 0 | 1 | 0/10 | 10 → **1/18** (1.3) | 6 · 2 (1.2, 3.1) | 0 cặp; Khởi động bài 1, 4 một dạng | vá, 5 bài |
| 10 | bau-troi-ngay-va-dem | 42 → 0 | 0 | 0/10 | 9 → **0/18** | 6 · 1 (1.2, 6 lần) | 1 cặp (1–2); Khởi động bài 1, 3, 4 một dạng | vá, 5 bài |
| | **Tổng 9 chủ đề** | **360 → 0** | 7 | **2/104 = 1,9 %** | 109 → **12/168 = 7,1 %** | 42 · 16 | | vá cả 9 |

- **Ô "chắc" máy sai: 2/104 = 1,9 %** (cả hai cùng mẫu: câu nói về người hoặc về việc mặc đồ nhưng chung bộ từ với ý bên cạnh: *Thời tiết và các mùa* 1·q5 "A scarf is good for a hot day." → 1.3 thay 1.2; *Lớn lên* 6·q5 "People need food, water and air, like animals." → 6.3 thay 6.1). Cộng lượt trước: 8/235 = 3,4 % trên 17 chủ đề, dưới ngưỡng 10 %.
- **Ô `—` mới (7):** câu misconception hoặc Chơi thuộc kiến thức chủ đề khác hay ngoài ý chính: #2 6·play (giỏ côn trùng), 6·q6 (giun không phải côn trùng); #4 6·play (giỏ theo thức ăn), 6·q4 (OS so chiều cao), 7·q6 (bướu lạc đà); #6 4·q5 (OS vị trí mắt, mũi, miệng); #9 6·q5 (tự nhiên hay do người làm).
- **Ý chưa hỏi sau giải: 12/168**, không chủ đề nào chạm ngưỡng (đ) 1/3 (cao nhất *Những nơi sống* và *Cơ thể của em* 3 ý). Như lượt trước, phần lớn số máy báo là do ngưỡng 2 từ. Vấn đề thật: **ý chỉ hỏi DOK 1** (42 ý), **ý hỏi quá 4 lần đứng cạnh ý chưa hỏi** (16 ý; ví dụ *Cơ thể của em* 1.3, 2.2, 4.2 mỗi ý 5 lần, đúng bên cạnh 1.2, 2.3, 4.1 chưa hỏi), **từ core chưa có trong Quiz bài giới thiệu** (habitat, microhabitat, treetop, ocean, sense, skin, light, fruit, life cycle, adult, rock, sky…), và câu không gắn ý nào (6 câu).
- **Ý chưa hỏi (12):** #2 5.2; #3 1.1; #4 4.1, 6.2, 7.3; #6 1.2, 2.3, 4.1; #7 4.2; #8 1.3, 6.2; #9 1.3.
- **Dãy lặp:** chỉ *Lớn lên* gần ngưỡng "mọi bài cùng dãy" (bài 1–5 SC · TF · TF · OS · SC · TF). Danh sách E2 dưới đây đổi format ở bài 1, 2 (TF → SC); bài 3–4 vẫn trùng nhau, cần E1a ("dãy Quiz lặp liền nhau") hoặc E2 đổi ≥ 1 ô format ở bài 3. Các cặp lặp khác (*Những nơi sống* 4 cặp, *Chuỗi thức ăn* 3–4, *Cơ thể* 2–3) có mục E2 đổi format kèm theo.
- **Đề xuất:** **vá cả 9 chủ đề** trong E2, không chủ đề nào cần soạn lại theo SK-083.

### Danh sách sửa Quiz Explorer (cho E2)

Luật áp (theo `content/rules.json` `explorer.authoring` và luật Explorer đang dùng): câu mới giữ **đúng ô và DOK** của câu bị thay (giữ phân bổ DOK 3 · 3 · 0, q1 luôn DOK 1); SC 2–3 lựa chọn, mọi lựa chọn và câu TF có hình; **không thêm `order_sequence` mới** (chỉ giữ OS cũ; được bỏ OS khi câu đó không gắn ý); q6 giữ đúng một câu misconception, đổi khung thì giữ key ở `_topic.md`. Khi chọn câu bị thay, ưu tiên câu của ý đang hỏi quá nhiều lần cùng vai (DOK) và tránh q5 khi `## Lộ trình` (E1a) đã khoá câu 5; nếu lộ trình khoá ô nào trong danh sách, E2 chọn ô khác cùng DOK và ghi lại. "Thêm từ X" nghĩa là đưa từ core X vào câu hỏi hoặc nhãn đáp án của câu đó, không đổi ý. Chỉ là đề xuất; chữ câu do E2 viết. E2 đọc lại bài trước khi áp (bài đang được E1a sửa).

**#1 Gọi tên và nhóm động vật** (từ kết luận lượt trước, cập nhật theo bài thật)

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 2 · q5 | "Which one is a mammal?" (2.1) | 2.1, thêm từ mammal, fur vào nhãn đáp án | SC | 2 | core mammal, fur chưa kiểm |
| 4 · q4 | "Which one will grow into a frog?" (4.3, trùng q3 và Chơi `cycle` ếch) | 4.2 | SC | 2 | 4.2 chỉ DOK 1; 4.3 đã có q3, q5, Chơi |
| 5 · q1 | "Which animal has wings?" (5.1) | 5.1, nhãn đáp án là bộ phận (wing) | SC | 1 | core wing, body part chưa kiểm |
| 5 · q3 | "Which animal has a hard shell?" (5.1) | 5.2, nhãn đáp án fin | SC | 1 | core fin chưa kiểm |
| 6 · q1 | "What does a buffalo eat?" (6.2) | 6.2, thêm từ herbivore | SC | 1 | core herbivore, carnivore chưa kiểm |
| 6 · q5 | "An egret eats fish, so it eats meat." (6.2) | 6.3 (omnivore) | TF | 2 | 6.2 hỏi 6 lần, 6.3 một câu |
| 7 · q5 | "Which one has no backbone?" (7.2) | 7.3 | SC | 2 | 7.2 hỏi 5 lần, 7.3 một câu |
| 7 · w1 (Khởi động) | "Which one is a meat-eater?" (ôn 6.2) | ôn 6.1 hoặc 6.3 | SC | 1 | bớt 6.2 |
| 8 · q5 | "Which one has a backbone?" (ôn 7.1) | 8.3 hoặc 8.1 | SC | 2 | 8.1, 8.3 chỉ DOK 1 |
| 8 · w3 (Khởi động) | "A buffalo eats meat." (ôn 6.2) | ôn 6.3 | TF | 1 | bớt 6.2 |

**#2 Sinh vật sống ở đâu?**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 3 · q5 | "Which one is dead now?" (3.2) | 3.1 | SC | 2 | 3.1 chỉ DOK 1; 3.2 hỏi 5 lần |
| 4 · q3 | "Where does a starfish live?" (4.1) | 4.2, thêm từ habitat | SC | 1 | habitat chưa có trong Quiz bài 4; 4.1 hỏi 5 lần |
| 5 · q3 | "Which plant grows in salty mud?" (5.1) | 5.2 | SC | 1 | 5.2 chưa hỏi; 5.1 hỏi 5 lần |
| 6 · q6 | "An earthworm is an insect." (`—`) | giữ key `small_animals_are_insects`, đặt trong nơi sống nhỏ để gắn 6.1 | TF | 2 | câu không gắn ý; 6.1 chỉ DOK 1 |
| 6 · q1 | "Which one is a tiny habitat?" (6.3) | 6.3, thêm từ microhabitat | SC | 1 | microhabitat chưa kiểm |
| 7 · q5 | "Which one needs a dark, damp place?" (7.3) | 7.2, thêm từ protect nếu vừa câu | SC | 2 | 7.2 chỉ DOK 1; protect chưa kiểm; 7.3 còn q3, q6 |

**#3 Chuỗi thức ăn**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q2 | "An owl hunts for its food." (1.2) | 1.1 | TF | 1 | 1.1 chưa hỏi; 1.2 hỏi 5 lần |
| 4 · q2 | "A frog is food for an egret." (2.3, không gắn ý bài 4) | 4.3, thêm từ compare hoặc same | SC (thay TF) | 1 | core compare, same chưa kiểm; hết dãy lặp 3–4 |
| 4 · q4 | "A mouse is food for an owl. Who else eats mice?" (4.2) | 4.3, thêm từ different | SC | 2 | 4.3 chỉ DOK 1; 4.2 còn q6 |
| 3 · q4 | "Rice, mouse, owl. Which one eats and is food?" (3.2) | 3.2, thêm từ role | SC | 2 | role chưa kiểm |

**#4 Những nơi sống trên Trái Đất**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q5 | "White fur helps polar bears hide on ice." (1.2) | 1.1 | TF | 2 | 1.2 hỏi 6 lần; 1.1 chỉ DOK 1 |
| 2 · q5 | "Thick feathers keep a penguin warm." (1.2) | 2.3 | TF | 2 | 2.3 chỉ DOK 1; bớt 1.2 |
| 3 · q1 | "Which animal lives in the rainforest?" (3.3) | 3.3, nhãn đáp án treetop | SC | 1 | treetop chưa kiểm |
| 4 · q3 | "Which animal digs holes in the mud?" (4.3) | 4.1, thêm từ mud | SC | 1 | 4.1 chưa hỏi; 4.3 hỏi 4 lần |
| 5 · q1 | "Which one swims in the wide open sea?" (5.1) | 5.1, thêm từ ocean | SC | 1 | ocean chưa kiểm |
| 6 · q4 | OS "Order from shortest to tallest." (`—`) | 6.2 (nối 6.3) | TF (bỏ OS) | 2 | 6.2 chưa hỏi; câu không gắn ý; hết dãy lặp 5–6, 6–7 |
| 7 · q3 | "Where can desert animals find water?" (7.1) | 7.3 | SC | 1 | 7.3 chưa hỏi; 7.1 hỏi 4 lần. 7·q6 bướu lạc đà giữ (misconception chủ đề, ghi ngoại lệ) |
| 8 · q3 | "Where does a sea turtle live?" (ôn 5.2) | 8.1, thêm từ hot, cold hoặc Earth | SC | 1 | Earth, hot, cold chưa kiểm |

**#5 Thời tiết và các mùa**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q3 | "Which picture shows a rainy day?" (1.1) | 1.1, thêm từ weather | SC | 1 | weather chưa có trong Quiz bài 1 |
| 2 · q3 | "Which picture shows new leaves?" (2.2) | 2.1 | SC | 1 | 2.2 hỏi 5 lần; 2.1 chỉ được hỏi ở bài 3 |
| 6 · q1 | "Which one do you wear on hot days?" (6.3) | 6.3, nhãn đáp án warm | SC | 1 | warm chưa kiểm |
| 6 · q6 | "The weather is the same all year." (6.1, misconception) | giữ 6.1 và key, thêm từ change | TF | 2 | change chưa kiểm |

**#6 Cơ thể của em**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q3 | "Which animal has hair or fur, like you?" (1.3) | 1.2, thêm từ feature | SC | 1 | 1.2 chưa hỏi; 1.3 hỏi 5 lần |
| 2 · q3 | "Which part do you stand on?" (2.2) | 2.3 | TF (thay SC) | 1 | 2.3 chưa hỏi; 2.2 hỏi 5 lần; hết dãy lặp 2–3 |
| 4 · q3 | "Which part hears the school drum?" (4.2) | 4.1, thêm từ sense | SC | 1 | 4.1 chưa hỏi; 4.2 hỏi 5 lần |
| 4 · q6 | "Only your hands can feel things." (4.3, misconception) | giữ 4.3 và key, thêm từ skin | TF | 2 | skin chưa kiểm. 4·q5 OS không gắn ý: giữ (OS cũ), ghi ngoại lệ |
| 5 · q3 | "Which light tells you to stop?" (5.2) | 5.2, thêm từ danger | SC | 1 | danger chưa kiểm |
| 6 · q3 | "Which one feels prickly?" (6.2) | 6.2, thêm từ touch | SC | 1 | touch chưa kiểm |

**#7 Cây quanh em**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q5 | "A mango seed grows into what?" (1.1) | 1.3, nhãn đáp án shoot | SC | 2 | 1.1 hỏi 5 lần; 1.3 chỉ DOK 1 |
| 2 · q1 | "Which one helps a dry plant?" (2.1, đáp án nước) | 2.1, nhãn đáp án light | SC | 1 | light chưa kiểm (water đã kiểm ở q3, q6) |
| 3 · q5 | "Which plant has a big, strong trunk?" (3.1) | 3.3, nhãn branch hoặc trunk | SC | 2 | 3.3 chỉ DOK 1; branch chưa kiểm |
| 4 · q5 | "A mango grows from which part?" (4.3) | 4.2 (kèm 4.1) | SC | 2 | 4.2 chưa hỏi; 4.3 hỏi 6 lần |
| 5 · q5 | "Which one grew from a flower?" (5.3) | 5.3, thêm từ fruit hoặc vegetable | SC | 2 | fruit, vegetable chưa kiểm |
| 7 · q5 | "Where do sunflower seeds grow?" (ôn 4.3) | 7.3 | SC | 2 | câu không gắn ý bài 7; 7.3 chỉ DOK 1 |
| 7 · q1 | "Which flower is yellow?" (7.2) | 7.2, thêm từ colour hoặc petal | SC | 1 | colour, petal chưa kiểm |

**#8 Lớn lên**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q3 | "Puppies are born with their eyes open." (1.1) | 1.3, thêm từ life cycle | SC (thay TF) | 1 | 1.3 chưa hỏi; life cycle chưa kiểm; hết dãy chung 1–2 |
| 2 · q2 | "A calf grows into a buffalo." (2.2) | 2.2, nhãn đáp án adult | SC (thay TF) | 1 | adult chưa kiểm; hết dãy chung 2–3 |
| 2 · q5 | "A calf grows up. What will it be?" (2.2) | 2.1 | SC | 2 | 2.1 chỉ DOK 1 |
| 4 · q5 | "Which baby looks like its parents?" (4.1) | 4.2 | SC | 2 | 4.2 chỉ DOK 1; 4.1 còn q6 |
| 5 · q5 | "Which one has a seed inside?" (5.2) | 5.3 | SC | 2 | 5.3 chỉ DOK 1 |
| 6 · q4 | "A buffalo and a cat both need what?" (6.1) | 6.2 | SC | 2 | 6.2 chưa hỏi; 6.1 hỏi 5 lần |

Kèm: bài 3 và 4 vẫn cùng dãy sau các mục trên; E1a hoặc E2 đổi ≥ 1 ô format ở bài 3 (ví dụ q3 TF → SC, giữ ý 3.1).

**#9 Núi, sông và biển**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q3 | "Which one is flat land?" (1.2) | 1.3 | SC | 1 | 1.3 chưa hỏi; 1.2 hỏi 5 lần |
| 3 · q4 | "Which land is easier to walk across?" (3.1) | 3.2 | SC | 2 | 3.2 chỉ DOK 1; 3.1 hỏi 5 lần |
| 4 · q5 | "From up high, which one is a river?" (4.1) | 4.3 | SC | 2 | 4.3 chỉ DOK 1 |
| 5 · q5 | "A lake is land with water all around." (5.2) | 5.3 | TF | 2 | 5.3 chỉ DOK 1; bay chưa được ôn |
| 6 · q5 | "Which one did people make?" (`—`) | 6.1, thêm từ rock | SC | 2 | câu không gắn ý; rock chưa kiểm; 6.1 chỉ DOK 1 |

**#10 Bầu trời ngày và đêm**

| Bài · ô bị thay | Câu hiện tại (ý) | Ý cần hỏi | Format | DOK | Lý do |
| --- | --- | --- | --- | --- | --- |
| 1 · q5 | "Plants grow well in a dark cupboard." (ngoài chữ ý chính, ghi 1.2) | 1.1 | TF | 2 | 1.2 hỏi 6 lần (3 câu "cây cần nắng"); 1.1 chỉ DOK 1 |
| 2 · q4 | "What do we do at night?" (2.2) | 2.1 | SC | 2 | 2.1 chỉ DOK 1 |
| 4 · q5 | "Which one is up in the night sky?" (4.2) | 4.1 | SC | 2 | 4.1 chỉ DOK 1; 4.2 hỏi 4 lần |
| 4 · w2 (Khởi động) | "Plants grow best in the dark." (ôn ngoài ý chính) | ôn 1.3 hoặc 1.1 | TF | 1 | bớt câu ngoài ý chính |
| 5 · q4 | "Which light is far up in the sky?" (5.3) | 5.2 | SC | 2 | 5.2 chỉ DOK 1; 5.3 còn q6 |
| 6 · q5 | "Which one is the farthest away?" (6.3) | 6.1 hoặc 6.2, thêm từ sky | SC | 2 | 6.1, 6.2 chỉ DOK 1; sky chưa kiểm; 6.3 hỏi 4 lần |

**Tổng:** 62 mục (59 ô Quiz + 3 ô Khởi động) ở 51 bài: #1 10 mục (6 bài), #2 6 (5), #3 4 (3), #4 8 (8), #5 4 (3), #6 6 (5), #7 7 (6), #8 6 (5), #9 5 (5), #10 6 (5). Theo lý do (một mục có thể nhiều lý do): 12 mục cho ý chưa hỏi, 23 mục cho ý chỉ DOK 1, 30 mục có thêm từ core chưa kiểm, 6 mục thay câu không gắn ý (gồm *Bầu trời* 1·q5 ngoài chữ ý chính), 5 mục đổi format để hết dãy lặp, 3 mục Khởi động bớt ý hỏi quá nhiều. Chấp nhận, không đưa vào danh sách: các ý chỉ DOK 1 còn lại (bài chỉ có ba ô DOK 2 và các ô đó đang hỏi ý chưa có câu thay); các ô `—` giữ lại (#4 7·q6 misconception bướu lạc đà, #6 4·q5 OS cũ, Chơi #2 6·play và #4 6·play); câu "cây cần nắng" còn lại ở *Bầu trời* 1·q3.

**File đã sửa:** `docs/audit/quiz-sinh-vat-song-o-dau.md`, `quiz-chuoi-thuc-an.md`, `quiz-noi-song-tren-trai-dat.md`, `quiz-thoi-tiet-va-cac-mua.md`, `quiz-co-the-cua-em.md`, `quiz-cay-quanh-em.md`, `quiz-lon-len.md`, `quiz-nui-song-va-bien.md`, `quiz-bau-troi-ngay-va-dem.md` (cột "Chắc?", phần `CE:` ở "Ghi chú", mục `## Kết luận (content-editor)`); ticket này (mục này). Không sửa `quiz-summary.md` (mục "Chưa giải" ở nháp PM nay cũ phần Explorer; PM cập nhật khi tổng hợp).

**Chưa chắc:** (a) ô Chơi và ô hỏi cả chuỗi ghi một ý, ý phụ ở `CE:`; người khác có thể chọn ý phụ, không đổi kết luận. (b) Ba ô gần ranh giới chọn theo lời giải hoặc lựa chọn: *Sinh vật* 7·q2 "We put the stone back" → 7.2; *Thời tiết và các mùa* 4·q4 "What comes after heavy rain?" → 4.2; *Những nơi sống* 8·q3 "sea turtle" → 5.2. (c) E1a đang sửa cùng các bài: ô trong danh sách có thể đã đổi lúc E2 mở bài; E2 đọc lại và chọn ô khác cùng DOK nếu cần. (d) Tiêu chí "21 file 0 ô `[?]`" còn 3 chủ đề Discoverer (#7–#9, 120 ô) và chủ đề lưu kho (14 ô).

## E2 #1–#5 (content-editor 29/11 tối)

Bước E2 của [docs/explorer-device-plan.md](../explorer-device-plan.md) (mục "PM chốt sau E1"), chế độ auto, nháp AI. Chỉ sửa `content/explorer/` 5 chủ đề #1–#5 (bài + `_topic.md`); không sửa `content/images/`, không chạy `build`/`tts`/`validate` (không có shell trong phiên). Mọi câu mới đọc lại trên bài thật sau E1a; mỗi chỗ đổi có dòng `> E2 (content-editor 29/11 tối…)` ngay dưới câu, ghi ý, ô, DOK, lý do, khoá bỏ/mới, chữ cần clip. Không có câu mới cần `id:` (mọi câu thay giữ `id` cũ của ô; lựa chọn không có `id`).

### 1. Danh sách sửa Quiz Explorer — 30/32 mục đã áp

Luật giữ: đúng ô và DOK; SC/TF có hình (mọi lựa chọn dùng lại ảnh có sẵn); không thêm OS mới; q6 giữ misconception và key. Câu 5 có ở `## Lộ trình` thì giữ format như dòng "Hiện tại".

| # | Bài · ô | Đã làm | Format |
| --- | --- | --- | --- |
| 1 | 2 · q5 | "A bat can fly. What makes it a mammal?" → `fur` (dơi) / `wings` (cò); 2 lựa chọn | SC giữ (Lộ trình đích TF chờ `axis`) |
| 1 | 4 · q4 | **Không áp** (xem dưới) | — |
| 1 | 5 · q1 | "Which body part helps a bird fly?" → `wings` (vịt) / `shell` / `legs` | SC |
| 1 | 5 · q3 | "Fish swim fast. What do they use?" → `fins` (rô đồng) / `legs` (ếch) / `wings` (chim sẻ) | SC |
| 1 | 6 · q1 | thêm `herbivore` vào câu hỏi | SC |
| 1 | 6 · q5 | "Egrets eat fish, so they are omnivores." (Sai) → 6.3 | TF |
| 1 | 7 · w1 | ôn ăn tạp: "Which one eats plants and meat?" (thỏ / vịt) | SC |
| 1 | 7 · q5 | 7.3: "Which one has legs with little joints?" (cua / giun / rắn) | SC |
| 1 | 8 · q5 | 8.3: "None of them can walk. Which one is an animal?" (bọt biển / dương xỉ / đá cuội) | SC |
| 1 | 8 · w3 | ôn ăn tạp: "A hen eats both seeds and worms." (Đúng) | TF |
| 2 | 3 · q5 | 3.1: "Both come from plants. Which one is alive?" (cây non / cành khô) | SC |
| 2 | 4 · q3 | 4.2 + `habitat`: "Tadpoles hide in water plants. Which habitat is it?" (ao) | SC |
| 2 | 5 · q3 | 5.2 (ý chưa hỏi): "What does a plant need to grow?" (ánh nắng / chai nhựa) | SC |
| 2 | 6 · q6 | "The earthworm under the stone is an insect." (giữ key, gắn 6.1) | TF |
| 2 | 6 · q1 | thêm `microhabitat` ("a microhabitat, a tiny habitat") | SC |
| 2 | 7 · q5 | 7.2 + `protect`: "What can we make to protect tiny animals?" (đống cành / đĩa nước) | SC |
| 3 | 1 · q2 | 1.1 (ý chưa hỏi): "Baby animals need food to grow." | TF |
| 3 | 3 · q4 | thêm `role` ("Whose role is to eat and be food?") | SC |
| 3 | 4 · q2 | 4.3 + `same`: "A grasshopper eats grass. Who eats the same?" (trâu / ếch / cò) | **TF → SC**; dãy bài 4 thành SC·SC·TF·SC·OS·TF |
| 3 | 4 · q4 | **Không áp** (xem dưới) | — |
| 4 | 1 · q5 | 1.1: "A T-shirt keeps you warm in the Arctic." (Sai) | TF |
| 4 | 2 · q5 | 2.3: "In a big group, penguins stay warmer." (Đúng) | TF |
| 4 | 3 · q1 | thêm `treetop` ("rainforest treetops") | SC |
| 4 | 4 · q3 | 4.1 (ý chưa hỏi) + `mud`: "Which place is wet and muddy?" (rừng ngập mặn / sa mạc / băng Bắc Cực) | SC |
| 4 | 5 · q1 | "open sea" → "open ocean" (`ocean`) | SC |
| 4 | 6 · q4 | 6.2 (ý chưa hỏi), nối 6.3: "The dry season has lots of water." (Sai); bỏ OS so chiều cao | **OS → TF**; dãy bài 6 thành SC·TF·TF·TF·SC·TF |
| 4 | 7 · q3 | 7.3 (ý chưa hỏi): "Which desert animal hides from the sun?" (cáo fennec / lạc đà) | SC |
| 4 | 8 · q3 | 8.1 + `Earth`, `hot`: "This place on Earth is hot and dry." (ảnh núi tuyết, Sai) | TF (E1a đã đổi ô này SC → TF; giữ TF) |
| 5 | 1 · q3 | "rainy day" → "rainy weather" (`weather`) | SC |
| 5 | 2 · q3 | 2.1: "Which picture shows four seasons?" (hình ghép bốn mùa / lá vàng) | SC |
| 5 | 6 · q1 | "cold days" → đáp án `warm coat`; khăn len đổi sang nón lá | SC |
| 5 | 6 · q6 | thêm `change`: "The weather changes from season to season." (Đúng; giữ key) | TF |

**Không áp (2):**
- *#1 bài 4 · q4* (4.2, DOK 2): lựa chọn đúng `q4_eggs` là **hình gốc** mà `lon-len/04` (hình ghép, thẻ) và thẻ Chơi `arrange_eggs` trỏ tới; thay câu thì mất khoá gốc (ngoài vùng sửa của phiên này). Ô DOK 2 khác: q5 khoá Lộ trình và `q5_toad` là hình gốc *Gọi tên* bài 5 trỏ; q6 là misconception. 4.2 vẫn chỉ có q2 (DOK 1). Đề xuất: lượt sau, khi phiên #6–#10 rảnh, chuyển brief gốc `q4_eggs` sang `arrange_eggs` (sửa trỏ ở `lon-len/04`) rồi thay q4 bằng câu mang (cá chép / rùa / vịt: "Which one has gills?").
- *#3 bài 4 · q4* (4.3 + `different`): q4 là câu DOK 2 duy nhất của ý 4.2 ("một con vật ở nhiều chuỗi"); thay thì 4.2 chỉ còn q6. 4.3 nay đã có q2 (`same`) và q3 ("like a mouse"). Câu DOK 2 "tìm chỗ khác nhau giữa hai chuỗi" cần hình hai chuỗi đặt cạnh nhau, chưa có ảnh. Để SK-083.

**Dãy format sau E2, hai bài liền nhau không trùng:** #1, #2 không đổi format. #3: bài 3 SC·TF·SC·SC·OS·TF, bài 4 SC·SC·TF·SC·OS·TF. #4: bài 5 SC·TF·SC·OS·SC·TF, bài 6 SC·TF·TF·TF·SC·TF, bài 7 SC·TF·SC·OS·SC·TF (5 và 7 trùng nhưng không liền). #5: bài 4 SC·TF·SC·SC·TF·TF, bài 5 SC·TF·SC·SC·SC·TF, bài 6 SC·TF·TF·OS·SC·TF. Phân bổ DOK 3·3·0 giữ ở mọi bài.

### 2. Lỗi nội dung tester E1e (SK-071) thuộc #1–#5

- `chuoi-thuc-an/02` q6: "This arrow starts at the food." (EN khớp VI "Mũi tên này…"); bảng Đúng/Sai ở `_topic.md` sửa theo.
- `thoi-tiet-va-cac-mua/05` q4: `order_sequence` lặp bảng ráp → `single_choice` cùng vai "School starts again. What came just before?" (nghỉ hè / Tết; đi ngược một bước trên vòng). Dòng `>` "cần PM xem" ở khối `### arrange` ghi đã xử lý.
- `thoi-tiet-va-cac-mua/06` ba `feedback` thẻ mùa: viết lại thành dấu hiệu trên ảnh + câu hỏi thứ tự, không nói tên mùa, không nói ô ("Red flowers and long, hot days. When do they come?"; "A yellow leaf. Do the hot days come first?"; "A thick coat for cold days. What comes before the cold?").
- `age_words_en` #1–#5 (4 chỗ): `noi-song-tren-trai-dat/04` `start` + `done`, `/05` `done`, `/06` `done` rút còn ≤ 8 từ mỗi câu; VI không đổi.
- Ảnh giỏ cùng vật với thẻ (mục 4 tester): 6 chỗ đều ở #6–#10 (`bau-troi`, `cay-quanh-em`, `co-the-cua-em`, `lon-len`), **không có chỗ nào ở #1–#5**.

### 3. Brief theo đề xuất designer (SK-071 "designer 29/11 tối")

- `thoi-tiet-va-cac-mua/02` `tray_spring`: brief theo ảnh thật (cây sồi ra lá non, bỏ bàng/xoan/sấu, bỏ "mờ sương"); `alt` giữ.
- `chuoi-thuc-an/04` `tray_eats_plants`: brief trỏ thẳng `explore_plants` ở `goi-ten-va-nhom-dong-vat/con-vat-an-gi`.

### 4. `[CẦN KIỂM]` ở #1–#5: 479 → 419

- **Đã xử lý 60 dòng:** 50 dòng đổi `[CẦN KIỂM]` thành `Đã kiểm E2 (nguồn đã dẫn)` (18 dòng, nguồn và trích dẫn đã có trên dòng) hoặc `Đã kiểm E2 (kiến thức phổ thông)` (32 dòng: phân loại nhóm động vật, cá sấu đẻ trứng, côn trùng sáu chân, mèo bắt chuột…), chỉ ở *Gọi tên* (bài 2–8) và *Chuỗi thức ăn* (bài 1–4); 10 dòng hết chỗ dùng vì câu chứa nó đã thay ở E2 (ghi "cờ cũ hết chỗ dùng" ở dòng `>` của câu mới). Không thêm cờ mới.
- **Còn 419 dòng, gom theo loại** (đếm bằng từ khoá, một dòng có thể thuộc hai loại):
  - *Có nguồn đã dẫn, chưa đổi nhãn* (chủ yếu các dòng `fact` SK-070 ở #2, #4, #5): **118**. Kiểm được bằng nguồn trên dòng; phiên này hết thời gian, việc đổi nhãn là cơ học. **Trừ 8 dòng nguồn chỉ đỡ một phần, cần người duyệt:** `goi-ten…/02:181` (cá heo bú dưới nước, chỉ SeaWorld), `goi-ten…/03:121` (tuyến dầu vịt), `noi-song…/02:177` (Adélie phóng lên băng, SeaWorld), `noi-song…/03:133`, `sinh-vat…/05:141` (xương rồng Mỹ → nói chung), `thoi-tiet…/02:128`, `/05:154`, `/06:220`.
  - *Số liệu* (số, độ C, mét, tháng…): **~61**, nhiều nhất `noi-song…/_topic.md` (9), `thoi-tiet…/_topic.md` (13), `thoi-tiet…/05` (6), `noi-song…/08` (6).
  - *Tên loài, ảnh là loài gì*: **~50**, nhiều nhất `noi-song…/_topic.md` (7), `noi-song…/05` (4), `thoi-tiet…/05` (4).
  - *An toàn* (nọc, độc, châm, cắn): **14**: `goi-ten…/03:478` (rắn không độc), `/04:224`, `/07:257` (rết), `/08:219` (sứa dạt bờ vẫn châm), `noi-song…/03:206, :219` (ếch phi tiêu độc), `noi-song…/_topic.md:367, :865, :867`, `sinh-vat…/04:159`, `/07:191, :202, :440` (ong đơn độc).
  - *Khác* (biên tập nhớ, cách nói cho bé, tên tiếng Việt, đối chiếu chương trình): phần còn lại, ~176. Cần chuyên gia: `chuoi-thuc-an/03:441` ("cây không ăn"), `noi-song…/_topic.md:367` (cách viết tên VI), `goi-ten…/_topic.md:188` (CT GDPT 2018).

### Khoá cần `tts` (EN + VI trừ khi ghi)

- *Gọi tên:* 02 q5 (`prompt`, `hint`, 2 `explanation`, nhãn `q5_bat`, `q5_egret` + `feedback`); 05 q1, q3 (cả câu, 6 lựa chọn mới); 06 q1 (`prompt`, `explanation_correct`), q5 (cả câu, `feedback_true`); 07 w1 (cả câu, `w1_duck`), q5 (cả câu, `q5_worm`, `q5_snake`); 08 w3, q5 (cả câu, `q5_sponge`, `q5_fern`, `q5_stone`).
- *Sinh vật:* 03 q5 (cả câu, `q5_plants`, `feedback` `q5_stick`); 04 q3 (cả câu, `feedback` `q3_sea`, `q3_forest`); 05 q3 (cả câu, `q3_sun`, `q3_bottle`); 06 q1 (`prompt.en`), q6 (`prompt`); 07 q5 (cả câu, `q5_sticks`, `q5_water_dish`).
- *Chuỗi thức ăn:* 01 q2 (cả câu); 02 q6 (`prompt.en`); 03 q4 (`prompt`); 04 q2 (cả câu, 3 lựa chọn).
- *Những nơi sống:* 01 q5, 02 q5, 04 q3 (+3 lựa chọn), 06 q4, 07 q3 (+2), 08 q3 (cả câu); 03 q1, 05 q1 (`prompt`); 04 `tray` `start.en`, `done.en`; 05, 06 `tray` `done.en`.
- *Thời tiết:* 01 q3 (`prompt`); 02 q3 (cả câu, `q3_seasons`, `q3_autumn`); 05 q4 (cả câu; nhãn `q4_holiday`, `q4_tet` chữ cũ, `feedback` `q4_tet` mới); 06 `arrange` 3 `feedback`, q1 (cả câu, `q1_coat` nhãn mới, `q1_hat`, `feedback` `q1_tshirt`), q6 (`prompt`, `explanation_wrong`, `feedback_false`).

### Việc ảnh cho designer (không tìm ảnh mới; mọi lựa chọn "Dùng lại hình")

- **Khoá mới cần mục `same_as`:** *Gọi tên* 02 (không; `q5_bat`, `q5_egret` giữ khoá); 05 `q1_wings`→`w1_duck` (`con-vat-nuoi-trong-nha`), `q1_shell`→`q3_turtle` (`khung-long/vi-sao-khung-long-bien-mat`), `q3_fins`→`q1_perch` (`ca-va-luong-cu`), `q3_legs`→`q4_frog` (`khung-long/khung-long-la-gi`), `q3_wings`→`tray_sparrow` (*Hô hấp*, chép mục); 07 `w1_duck`→`w1_duck`, `q5_worm`→`q1_worm` (`con-vat-an-gi`), `q5_snake`→`q5` (`chim-va-bo-sat`); 08 hình câu `w3`→`w3_hen` (*Khủng long*), `q5_sponge`→`explore_sponge`, `q5_fern`→`tray_fern` (*Khủng long*, chép mục như `sinh-vat…/05`), `q5_stone`→`w1_stone` (*Hô hấp*). *Sinh vật* 03 `q5_plants`→`explore_plants` (`vat-song-hay-khong-song`); 04 hình câu q3→`explore_tadpoles` (`ca-va-luong-cu`); 05 `q3_sun`→`explore_sunny` (`thoi-tiet-hom-nay`), `q3_bottle`→`q4_bottle` (*Hô hấp*); 07 `q5_sticks`→`explore_wild_corner`, `q5_water_dish`→`q1_water_dish`. *Chuỗi thức ăn* 01 hình câu q2→`explore_animals` (`con-vat-nuoi-trong-nha`); 04 hình câu q2→`explore_insects` (`con-trung…`), `q2_buffalo`→`w1_buffalo` (*Khủng long*), `q2_frog`→`q4_frog`, `q2_egret`→`tray_egret`. *Những nơi sống* 01 hình câu q5→`tray_tshirt` (`thoi-tiet-hom-nay`); 04 `q3_mangrove`→`explore_mangrove`, `q3_desert`→`explore_sahara` (`sa-mac`), `q3_ice`→`explore_ice` (`bac-cuc`); 06 hình câu q4→`tray_zebra`; 07 `q3_fennec`→`explore_fennec`, `q3_camel`→`explore_camel`; 08 hình câu q3→`explore_land` (`nam-cuc`). *Thời tiết* 02 `q3_seasons`→`explore_seasons`, `q3_autumn`→`q4_yellow` (`mua-thu-va-mua-dong`); 05 hình câu q4→`explore_school`, `item q4_holiday`/`q4_tet` thành `option` (cùng ảnh, khung lựa chọn 5:2 thay thẻ vuông); 06 `q1_hat`→`w1_hat` (`con-vat-nuoi-trong-nha`).
- **Khoá bỏ (mục chọn ảnh thành khoá lạ):** *Gọi tên* 02 `q5_sparrow`; 05 `q1_duck`, `q1_toad`, `q3_lizard`, `q3_turtle`, `q3_hen`; 07 `w1_egret`, `q5_frog`, `q5_sparrow`; 08 `q5_octopus`, `q5_starfish`, **`q5_seahorse` (hình gốc, ảnh cá ngựa không còn chỗ dùng)**. *Sinh vật* 03 `q5_snail`, `q5_marble`; 05 `q3_mangrove`, `q3_bamboo`, `q3_lotus`; 07 `q5_butterfly`, **`q5_earthworm` (mục có `crop` riêng)**, `q5_sparrow`. *Những nơi sống* 04 `q3_sloth`, `q3_seal`, `q3_crab`; 06 **`q4_giraffe` (mục cắt vuông riêng)**, `q4_zebra`, `q4_elephant`; 07 `q3_oasis`, `q3_dunes`. *Thời tiết* 02 `q3_yellow`, `q3_dry`, `q3_buds`; 05 `q4_school`; 06 `q1_scarf`.
- **Vượt trần ba chỗ (PM xem):** `goi-ten…/08` ảnh bọt biển `explore_sponge` bốn chỗ (ô Học, q3, q5, từ `sponge`); không lấy ảnh mới vì đáp án sẽ thành ảnh mới duy nhất của câu.

### Còn chưa chắc / cho PM

- Chưa chạy `validate` (phiên không có shell): E3 của dev chạy; nếu có `md_ref_unknown` thì do khoá ảnh bỏ ở trên.
- `thoi-tiet…/06`: sau q6 đổi đáp án, ba câu TF của bài (q2, q3, q6) đều Đúng. `goi-ten…/02` q5, `sinh-vat…/03` q5, `/05` q3, `/07` q5, `thoi-tiet…/02` q3, `/05` q4, `noi-song…/07` q3 nay hai lựa chọn (Explorer cho 2–3).
- Bảng "Số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ các bài sửa chưa cập nhật số (đã ghi dòng E2 ở *Gọi tên* 05; các bài khác ghi ở dòng `>` của câu).
- 118 dòng `[CẦN KIỂM]` có nguồn ở #2, #4, #5 chưa đổi nhãn: làm tiếp ở lượt sau (cơ học, trừ 8 dòng nguồn đỡ một phần).

## E2 #6–#10 (content-editor 29/11 đêm)

Bước E2 #6–#10 của [docs/explorer-device-plan.md](../explorer-device-plan.md) (mục "PM chốt sau E1"), chế độ auto, nháp AI. Lượt trước (29/11 tối) bị ngắt giữa chừng, không bàn giao; lượt này kiểm chỗ dở rồi làm tiếp. Chỉ sửa `content/explorer/co-the-cua-em`, `cay-quanh-em`, `lon-len`, `nui-song-va-bien`, `bau-troi-ngay-va-dem`; không sửa `content/images/`, không chạy `build`/`tts`/`validate` (phiên không có shell). Dòng `>` lượt trước ghi "E2 29/11 tối", giữ nguyên chữ đó.

### Tiến độ (ghi sau mỗi bước)

- **Bước 0 (vá chỗ dở):** lượt trước đã áp gần hết danh sách #6–#10 nhưng để `id:` trống ở **28 câu thay** (trái luật "câu thay giữ `id` cũ của ô"). Đã gắn lại `id` cũ lấy từ `content/.build/json/explorer/…` (bản build trước E2, khớp khoá `qN`/`wN`), sửa chữ "Câu mới, `id` để trống" ở dòng `>` thành "Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm)". 28 ô: *Bầu trời* 01 q5, 02 q4, 03 q4, 04 w2 + q5, 05 q4, 06 q5; *Cây* 01 q4, 02 q1, 03 q5, 04 q5, 07 q5; *Cơ thể* 01 q3, 02 q3, 04 q3; *Lớn lên* 01 q3, 02 q2 + q5, 04 q5, 05 q4 + q5, 06 q4; *Núi sông* 01 q3, 03 q4, 04 q5, 05 q5, 06 q5. (`goi-ten…/04` `### arrange` cũng `id:` trống, ngoài vùng phiên này.)
- **#6 Cơ thể của em — xong (đọc lại 29/11 đêm).** 6/6 mục danh sách lượt trước đã áp, khối lành (đủ trường, đáp án, `feedback` lựa chọn sai). Vá thêm: hai dòng `>` cũ ở `02` giỏ `tray_bend` còn nói "chờ hình vẽ" (ghi "trước E2"). Tester: `age_words_en` `04`, `06` `start` đã rút; `06` ảnh giỏ cùng vật đã hết từ E1a; `02` `tray_bend` brief `[ảnh]` đã đổi.
- **#7 Cây quanh em — xong (đọc lại 29/11 đêm).** 7/7 mục đã áp (1·q5 chuyển sang ô q4 vì câu 5 khoá SC, ghi ở bài). Vá thêm: `01` bốn dòng `>`/Ghi chú cũ (bảng ráp "ảnh chụp", "Giá đỗ", dev q4 OS); `02` `tray_pale` `feedback` sang số nhiều cho khớp nhãn "Potato sprouts", bảng số chỗ dùng ảnh, ví dụ kiểm màn Chơi, Ghi chú hoạ sĩ; `03` `hint` q5 cũ trỏ thẳng ảnh đáp án (chùm xoài) → cách nghĩ; `04` `feedback` `q5_leaf` chín từ → tám; `07` `explanation_correct` q5 viết lại cho xuôi; `_topic.md` dòng bài 1 bảng Chơi (còn "chờ SK-080") và dòng ảnh mới `tray_pale`.
- **#8 Lớn lên — xong (đọc lại 29/11 đêm).** 6/6 mục đã áp (1·q3, 2·q2 giữ format như E1a đã đổi; 5·q4 OS → TF vì lặp bảng ráp). **Bài 3 không đổi format** (lệch lời PM "đổi ≥ 1 ô để khác bài 4"): điều kiện đó viết theo bảng 02:07; E1a đã đổi bài 4 câu q3 sang SC nên bài 3 (SC·TF·TF·OS·SC·TF) đã khác bài 2 (SC·SC·TF·OS·SC·TF) và bài 4 (SC·TF·SC·OS·SC·TF). Đổi q2 hay q3 sang SC làm bài 3 trùng đúng bài 2 hay bài 4; đổi q1 sang TF cho ra ba câu TF đầu bài và mất câu SC DOK 1 duy nhất (con non nở từ trứng). Bài 1 và 3 cùng dãy nhưng không liền nhau. Vá thêm: `04` `feedback` `q5_fish` chín từ → hai câu ngắn; dòng `>` cũ ở `05` (Chơi nhắc q4 OS), `06` (ảnh giỏ Food). Tester: `04` giỏ ếch với thẻ trứng ếch **giữ** (tên giỏ "Becomes a frog" buộc ảnh là con ếch, khác loài, khác dáng; lý do ở bài); `06` giỏ Food đã đổi sang tay rải thóc; `05` câu OS trùng bảng ráp đã đổi.
- **#9 Núi, sông và biển — xong (đọc lại 29/11 đêm).** 5/5 mục đã áp, không đổi format ô nào; khối lành, không cần vá ngoài `id`. Không có lỗi tester E1e nào ở chủ đề này.
- **#10 Bầu trời ngày và đêm — xong (đọc lại 29/11 đêm).** 6/6 mục đã áp; thêm 3·q4 OS → SC (lặp bảng ráp, PM mục 8); bài 6 capstone ba giỏ sáu thẻ toàn ảnh chụp có sẵn (PM mục 7). Vá thêm: `04` hai dòng `>` cũ ở q5 (còn nói đáp án trăng lưỡi liềm) ghi "trước E2"; `06` số chỗ dùng `explore_sunrise` (hai); `01` q5 ghi "chưa chắc" (gần câu w1, cùng ảnh). Tester: `05` giỏ "Far away" đã sang ảnh chụp Mặt Trời mọc; `04` hai giỏ hình vẽ trăng **giữ** (không có ảnh trăng chụp sẵn nào ngoài bốn thẻ; việc tìm ảnh cho designer ở dòng `>` giỏ, chờ PM); `03` câu OS trùng bảng ráp đã đổi.

### Tóm tắt E2 #6–#10

- **Danh sách sửa Quiz:** 30/30 mục #6–#10 đã áp (lượt trước viết chữ, lượt này đọc lại, vá, gắn `id`). Chỗ lệch có ghi lý do ở bài: *Cây* 1·q5 → làm ở ô q4 (câu 5 khoá SC; q4 OS lặp bảng ráp); *Cơ thể* 2·q3 giữ SC, *Lớn lên* 1·q3, 2·q2 giữ format (E1a đã làm khác dãy); *Lớn lên* bài 3 không đổi format (xem dòng #8). Ngoài danh sách (PM mục 8): ba câu OS trùng bảng ráp đổi cùng vai (*Cây* 01 q4 → TF, *Lớn lên* 05 q4 → TF, *Bầu trời* 03 q4 → SC). Hai bài liền nhau không trùng dãy ở cả năm chủ đề (kiểm bằng grep `format` 29/11 đêm).
- **Lỗi tester E1e thuộc #6–#10:** `arrange_sprouts` đã thôi dùng `explore_dark` (bảng ráp `cay-quanh-em/01` thành ba hình vẽ cùng nét); ảnh giỏ cùng vật: đã đổi `cay-quanh-em/03` (rễ), `lon-len/06` (Food), `co-the-cua-em/06` hết từ E1a; **giữ có lý do** `lon-len/04` (giỏ ếch, khác loài), `cay-quanh-em/06` (lá li ti, không có ảnh thay), `bau-troi/04` (trăng, không có ảnh thay); ảnh giỏ hình vẽ giữa thẻ ảnh chụp: đã đổi `cay-quanh-em/02`, `bau-troi/05`; **giữ** `bau-troi/04`. `age_words_en` hai chỗ còn lại (`co-the-cua-em/04`, `cay-quanh-em/04`) đã rút; thêm hai `feedback` chín từ tự bắt được (`cay-quanh-em/04` `q5_leaf`, `lon-len/04` `q5_fish`).
- **Brief:** `cay-quanh-em/02` `tray_pale` mầm khoai tây (nhãn, `feedback`, `alt`, brief); `co-the-cua-em/02` `tray_bend` `[ảnh]`; `cay-quanh-em/06` `tray_round` có `[CẦN KIỂM]` loài (sen hay súng).
- **`[CẦN KIỂM]` (bước 5):** *(PM sửa 29/11 đêm theo bàn giao content-editor: dòng cũ ghi "chưa đổi nhãn dòng nào" là sai.)* **Đã đổi 28 dòng** thành "Đã kiểm E2 (nguồn đã dẫn)" (*Bầu trời* 01–06: 23, *Núi sông* 01: 4, 02 "Dê núi": 1). Còn khoảng **380 dòng**: có nguồn chưa đổi nhãn 108 (17 dòng "Khớp" ở *Núi sông* 02–06 đổi cơ học được), số liệu ~73, tên loài ~35, an toàn ~22, khác ~140 (đếm theo từ khoá, chồng nhau).
- **Chưa chắc / cho PM:** `co-the-cua-em/02` kệ năm thẻ hình vẽ với ba ảnh giỏ chụp (trộn loại hình ngược chiều, từ trước E2, tester không liệt kê); `cay-quanh-em/03` q5 làm số chỗ dùng ảnh vượt trần luật 7 (`mango_card` bốn, `explore_tree_trunk` sáu, `explore_roots` năm); `lon-len/04` q5 đáp án `q4_frog` cũng là ảnh giỏ "Becomes a frog"; `bau-troi/01` q5 gần câu w1 cùng ảnh. Chưa chạy `validate` (không có shell).

## designer 29/11 đêm · E2b

Ảnh cho Quiz/Chơi mới của 10 chủ đề Explorer (E2 #1–#5 và #6–#10). Chỉ sửa `content/images/explorer/` (40 file chọn ảnh) và thêm `content/images/own/cay-quanh-em/bean-seeds.4x3.jpg`; không sửa `.md`, không `build`/`tts`.

- **Khoá mới: 62 mục**, mọi khoá trong bài nay có mục ảnh (đếm bằng `images search --cache-only` so với file chọn ảnh: **0 khoá thiếu**). `same_as` trỏ thẳng ảnh gốc (không hai bước); brief trỏ Discoverer thì chép mục (24 mục: `khung-long`, `ho-hap`, `nao-bo-va-giac-quan`, `be-mat-trai-dat`, `da-va-dat`). Thêm 32 chỗ brief đổi đích (hình câu `q2`–`q5` các bài, giỏ `tren-bau-troi-co-gi`, `cac-vi-sao` `tray_far`, `cay-can-gi-de-lon` `tray_no_water`, `cay-to-re` `tray_root`, `muon-lon-len` `tray_food`).
- **Khung:** 14 lựa chọn ba thẻ mới là ảnh vuông/dọc → mục cắt 5:2 riêng (đã xem từng ảnh: `q5_full` lấy dải có trăng, `q5_stem` dời lên thấy hoa và thân). `muoi-hai-thang` `q4_holiday` → ảnh bãi biển ngang (`oc-bach-tuoc…` `q3`), `q4_tet` → bản 5:2 `q1_banh_chung`.
- **`cay-moc-len-tu-hat`:** `q4_seed` → `arrange.arrange_seeds`, `q4_seedling` → `arrange.arrange_seedling` (hình vẽ cũ), `arrange_sprouts` → `same_as explore_sprout`, hình câu `q4` = `bean-seeds.4x3.jpg` (bản cắt 4:3 của hình vẽ hạt đậu).
- **Ảnh mới:** `cay-can-gi-de-lon` `tray.tray_pale` ← Commons "Sprouted potato boxes basement" (CC0, B137), cắt vuông phần mầm, bỏ hộp sơn.
- **Dọn khoá:** xoá 83 khoá Quiz không còn trong bài và không chỗ nào trỏ (kể cả `q5_seahorse`, `q5_earthworm`, `q4_giraffe`: grep lại, không còn ai trỏ). **Giữ 8** vì còn được trỏ: `nam-giac-quan` `q3_tongue`, `con-trung…` `w1_egret`, `q4_ant`, `con-vat-an-gi` `w2_croc`, `rung-ngap-man` `q3_sloth`, `noi-song-cua-cay` `q3_mangrove`, `mua-xuan-va-mua-he` `q3_yellow`, `q3_buds`. Khoá `tray.*` của khay cũ không đụng. Hai ảnh gốc bị đổi đích được chuyển khoá cho chỗ trỏ khỏi gãy: ảnh cú `con-vat-kiem-an` `q2` → `q4`, ảnh gấu `bac-cuc` `q5` → `q6`.
- **Số `images check content/images/explorer` (đầu → cuối):** lỗi file chọn ảnh 0 → 0; lệch khung 30 → 30 (27 thẻ từ `vocab` cũ + 3 hình vẽ `mat-troi-moc` `q4_*`, có từ trước); `image_small` 49 → 49 (mới: `tray_thin_moon`, ảnh trăng khuyết cắt nhỏ; hết: `con-vat-doi-hinh-dang` `q3`); `image_reused` 202 → 209.
- **Còn mở:** `tren-bau-troi-co-gi` `tray_thin_moon` dưới 600 px (theo PM, lượt này không tìm ảnh trăng mới). Ảnh `q4_evening/morning/noon` vẫn là hình vẽ vuông trong khung 5:2 (cần vẽ lại bản 5:2). Chưa chạy `validate`/`build` (E3 của dev).
