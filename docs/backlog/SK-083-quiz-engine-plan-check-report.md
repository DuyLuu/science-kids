# SK-083 · Quiz engine: topic spec, `quiz plan`, `quiz check`, `quiz report`

Trạng thái: **lùi** (pm 13/12: làm mới phạm vi, chưa mở; mở lại theo điều kiện ở mục "Làm mới 13/12") · Ngày: 2026-11-28, làm mới 2026-12-13 · Phụ trách khi mở: dev (parser spec, `quiz plan`, `quiz check`); content-editor (spec tay, bảng lệch); tester (vector planner, ca lệch cố ý); ios-dev không có việc (gói không đổi); designer không có việc (bỏ `quiz report` HTML) · Tester: tester
Nguồn: Duy 28/11 ("thiết kế engine tạo bài quiz cho mỗi topic: learning point cần đạt, từ vựng bé có thể học, template quiz phù hợp; phần tạo engine để tạo bài mới quan trọng"); [docs/quiz-engine-proposal.md](../quiz-engine-proposal.md) mục 2 (topic spec), 3.2–3.4 (ba lệnh), 4 (luồng soạn chủ đề mới), 6 (ảnh hưởng), 7 (bước 2, 3, 4), 8 (câu hỏi cho Duy); [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 2, 10, 11 (bậc, R1–R6, hai lộ trình mẫu, quyết định 12/28/11); [docs/quiz-system-proposal.md](../quiz-system-proposal.md) mục 4.1 (khung 6 vai, DOK theo câu); `content/rules.json`; `syllabus-progression.md` mục 7, 8; `docs/quiz-templates.html` (kiểu trang review); [SK-082](SK-082-quiz-audit-21-chu-de.md) (bước 1 của engine); SK-080 (`arrange_board`, `thinking_tool`), SK-081 (lộ trình chủ đề R1–R6, `rules.json › topic.*`).

## Làm mới 13/12 (pm) · thay phạm vi và tiêu chí bản 28/11

### Quyết định: lùi, chưa mở

Lý do (pm tự quyết theo CLAUDE.md "phạm vi trong ticket, thứ tự làm"; không bỏ ticket, vì engine là yêu cầu của Duy 28/11):
1. **Không còn bài nào để engine phục vụ trước beta.** Đích Duy 01/12 đã chạm và đã qua đợt viết lại SK-125: 34 chủ đề / 228 bài (Explorer 10/64, Discoverer 14/97, Scientist 9/67), khớp `syllabus.md` mục 1. Engine chỉ có ích khi soạn chủ đề **mới**; hiện không có đợt chủ đề mới nào trong hàng đợi.
2. **Phần "kiểm" của bản 28/11 phần lớn đã có ở `validate`:** lộ trình R1–R6 và `topic_*` (SK-081, `src/validate/topic-route.ts`), `topic_quiz_same_sequence`, `topic_format_unused`, `warmup_same_format` (SK-169 đưa về 0), `multi_choice_single_correct` (SK-166), rubric K1–K16 và `terms` (SK-128), `dok_mix`, `first_item_dok`, `min_formats` cấp bài. Phần còn thiếu thật chỉ là **độ phủ** (điểm cần đạt được hỏi mấy lần, từ core được ôn ở bài sau) và **lập kế hoạch trước khi viết**.
3. **Bản 28/11 đã cũ:** viết cho 21 chủ đề, hai chủ đề mẫu đếm ý chính trước đợt viết lại (24 và 21 ý), chưa có Scientist, còn phụ thuộc SK-078/079/080/081 nay đã xong hoặc thay đổi; trang `quiz report` HTML và việc của designer không cần khi Duy chưa có kế hoạch nào để duyệt.
4. Việc chuẩn bị beta (SK-171, SK-019 đã chạy; SK-020 chờ Duy) và nợ test (SK-173) có giá trị hơn ngay lúc này.

**Mở lại khi** (một trong hai): Duy mở một đợt chủ đề mới (sau beta hoặc bản 1.1), hoặc bắt đầu CMS GĐ 2 cần planner. Khi mở, pm đọc lại mục này, đếm lại số trong tiêu chí bằng máy trên HEAD lúc đó, rồi giao.

**Đã chuyển ra khỏi ticket này:** tham số nhịp của SK-085 (`max_consecutive_hard`, `last_item_easy`, `hint_escalate`) không cần planner; chúng thành cảnh báo `validate` riêng ở ticket con SK-085 (đề xuất SK-174), không chờ SK-083.

**Bốn câu mục 8 của đề xuất, pm chốt theo khuyến nghị** (đổi thì sửa ở đây và ở `docs/quiz-engine-proposal.md`):
1. Gộp ý chính thành 6–10 điểm cần đạt (LP) cấp chủ đề.
2. Máy lập kế hoạch; Duy duyệt kế hoạch của **chủ đề mới đầu tiên**, sau đó pm duyệt, Duy chỉ xem bảng.
3. SK-082 (`quiz audit`) là bước 1: phần dev đã xong 29/11; phần content-editor (819 ô `[?]`, kết luận 21 chủ đề) hết hiệu lực vì bài đã viết lại ở SK-125, không làm nữa.
4. LP vào gói app để hiện "điểm em đã đạt": sau beta, ngoài ticket này.
Câu PM 5: `quiz-plan.md` commit vào thư mục chủ đề. Câu 6: dev chốt chỗ đặt `coverage` cạnh `topic.*` khi làm. Câu 7: hết hiệu lực (không sửa bài cũ theo kế hoạch).

### Phạm vi khi mở lại (bản gọn)

Mọi lệnh trong `tools/content-cli` dưới `quiz`, như `quiz audit`. Schema gói, app iOS, `content/rules.json` (trừ khoá `coverage` phiên chính thêm khi pm xác nhận) không đổi.

**A · Spec trong `_topic.md` (dev).** Hai mục tuỳ chọn `## Điểm cần đạt` (`### <lp_key>`: `en`, `vi`, `lessons`, `dok_target`, `thinking_tool`, `misconception`) và `## Từ vựng chủ đề` (bảng `key | en | vi | tier | bài giới thiệu | bài ôn`), cú pháp như bản 28/11 mục dev 1. Kiểm: key trùng, bài không có, misconception không có, `dok_target` vượt mức nhóm (lấy từ `dok_mix` trong `rules.json`, không ghi cứng), `thinking_tool` ngoài enum `ThinkingTool`, từ trong bảng không có ở bài nào (lỗi), từ core của bài thiếu trong bảng (cảnh báo). Chủ đề không có hai mục này: không dòng nào mới. `quiz audit <chủ đề> --draft-spec` ghi nháp vào `content/.build/quiz/<slug>/spec-draft.md`.

**B · `quiz plan <chủ đề> --seed <n>` (dev).** Thứ tự ràng buộc như bản 28/11 mục dev bước 3.1, đọc mọi số từ `rules.json › <nhóm>` (`dok_mix`, `first_item_dok`, `min_formats`, `quiz_formats`, `warmup.*`, `topic.*`) và bảng `## Lộ trình` của SK-081; có cả **Scientist** (format SK-101: đoạn đọc, câu mở; planner chỉ xếp ô quiz, không xếp đoạn đọc). Ra `content/<nhóm>/<slug>/quiz-plan.md`; không thoả thì exit 1 `plan_infeasible` nêu LP hay ràng buộc kẹt.

**C · `quiz check` (dev), chạy trong `validate` khi chủ đề có spec hoặc `quiz-plan.md`.** Chỉ các mã độ phủ chưa có ở `validate`: `plan_mismatch`, `lp_uncovered`, `lp_dok_flat`, `word_untested`, `word_not_reviewed`. Không chép lại `topic_*`, `rubric_*`. Cảnh báo mặc định; lỗi khi `--strict-plan` hoặc `coverage.level: "error"`.

**D · Spec mẫu và bảng lệch (content-editor).** Một chủ đề mỗi nhóm, chép vào scratchpad (không sửa `content/`): Explorer `goi-ten-va-nhom-dong-vat`, Discoverer `song-ho-va-vong-tuan-hoan-nuoc`, một chủ đề Scientist do content-editor chọn. Viết spec tay từ nháp máy, ghi bảng lệch (bài, ô, kế hoạch, hiện có, bên nào đúng) vào ticket. Chủ đề mới đầu tiên của đợt mở lại thì viết spec thật trong `content/` và chạy `--strict-plan`.

**E · Vector và ca lệch (tester).** Vector planner như bản 28/11 (≥ 8 ca, expected viết tay trước khi chạy code; thêm 1 ca Scientist); 6 ca lệch cố ý cho `quiz check`.

**Ngoài phạm vi (bản gọn):** `quiz report` HTML và spec trang của designer (bảng `quiz-plan.md` đủ cho pm/Duy duyệt; làm lại khi CMS cần); `quiz draft` (GĐ 2); sửa bài đã có theo kế hoạch; LP vào gói; app iOS; tham số nhịp SK-085.

**Ràng buộc chạy:** ticket chỉ đụng `tools/content-cli`, `packages/content-schema/test-vectors` (tester), scratchpad. Không cần simulator, không cần `content-cli build` hay `tts`; dev và tester chạy `npm test` được bất cứ lúc nào. Nếu lượt sau có ai cần `build`/`tts` thì không chạy khi ios-dev hoặc tester đang build/test trên simulator (luật chung). Cần `npm test` xanh làm mốc: làm sau SK-173.

### Tiêu chí nghiệm thu (bản gọn; thay mục "Tiêu chí nghiệm thu" bản 28/11)

- [ ] `validate content` trên HEAD sau khi có parser: số lỗi và số cảnh báo theo từng mã **bằng mốc trước khi sửa** (dev ghi mốc vào ticket trước khi code); không chủ đề nào có dòng `quiz check`.
- [ ] Fixture `_topic.md` có spec: mỗi lỗi ở mục A được báo đúng mã và đúng `<file>:<dòng>`; từ core thiếu trong bảng → cảnh báo; tester đối chiếu bằng test.
- [ ] `quiz audit --draft-spec` trên ba chủ đề mẫu ghi `spec-draft.md` có đủ mọi từ core của mọi bài (tester đếm so với `## Từ vựng` các bài); không file nào trong `content/` đổi (`git status`).
- [ ] `quiz plan --seed 1` trên ba spec mẫu: mỗi bài DOK q1–q6 đúng `dok_mix` và `first_item_dok` của nhóm; format chỉ trong `quiz_formats`; ≥ `min_formats` mỗi bài; không hai bài liền nhau cùng dãy q1–q6; mỗi LP ≥ 2 lần, lần sau DOK ≥ lần trước, đạt `dok_target`; Khởi động chỉ lấy LP và từ của bài trước; cột Chơi và q5 trùng `## Lộ trình`. Tester kiểm bằng script đọc `quiz-plan.md`, không đọc tay.
- [ ] Chạy hai lần cùng seed → hai file giống từng byte; `--seed 2` → vẫn thoả mọi dòng trên.
- [ ] Rules giả thêm một format mới vào `quiz_formats` → planner dùng được, không đổi code (test).
- [ ] Spec không thể thoả (ví dụ `dok_target` 3 ở Explorer) → exit 1 `plan_infeasible` nêu đúng LP.
- [ ] `quiz check`: 6 ca lệch cố ý của tester, mỗi ca đúng một mã, đúng `<file>:<dòng>`, không báo thừa; trên bản chép ba chủ đề mẫu, tập cảnh báo trùng bảng lệch content-editor (khác đều có giải thích trong ticket).
- [ ] `--strict-plan` hoặc `coverage.level: "error"` → exit 1; mặc định exit 0. `quiz-plan.md` không bị `validate`/`import`/`build` coi là bài (test).
- [ ] `npm test` ở `tools/content-cli` và `packages/content-schema` xanh trọn (kể cả `test:audio`), ghi số; `npm run typecheck` sạch.
- [ ] README `tools/content-cli`: cú pháp spec, `quiz plan`, `quiz check`, mã cảnh báo, dòng `>` "theo kế hoạch ô qN". content-editor chép cú pháp vào `content/TEMPLATE.md`.
- [ ] Ticket có mục "Brief content-editor theo kế hoạch" (pm) cho chủ đề mới đầu tiên.

---

# Bản 28/11 (lưu tham khảo; phạm vi, tiêu chí và thứ tự dưới đây đã thay bằng mục "Làm mới 13/12")

## Mục tiêu

Khi soạn một chủ đề mới, PM và content-editor viết **đặc tả chủ đề** (điểm cần đạt, từ vựng chủ đề) trong `_topic.md`; máy **lập kế hoạch** quiz cho cả chủ đề (bài × ô: vai, DOK, format, điểm cần đạt, từ, quan niệm sai) thoả mọi luật đã có; Duy **duyệt kế hoạch** trước khi ai viết chữ; máy **kiểm** bài đã viết theo kế hoạch và độ phủ; Duy duyệt cả chủ đề bằng **một trang** report. Engine không viết chữ cho trẻ.

Đo được: trên hai chủ đề mẫu, `quiz plan` ra kế hoạch thoả ràng buộc và lặp lại được; `quiz check` bắt đúng số lệch content-editor ghi tay; `quiz report` hiện đúng kế hoạch và cảnh báo trên một trang.

## Phạm vi

Chia theo bước 2, 3, 4 của lộ trình đề xuất mục 7. Hai chủ đề mẫu: Explorer #1 `goi-ten-va-nhom-dong-vat` (8 bài) và Discoverer `song-ho-va-vong-tuan-hoan-nuoc` (7 bài). Mọi lệnh nằm trong `tools/content-cli` dưới `quiz`, cùng cách gọi với `quiz audit` (SK-082).

### Bước 2 · Định dạng spec trong `_topic.md`; nháp spec từ bài có sẵn

**dev**
1. Parser (`src/markdown/`) đọc hai mục mới, tuỳ chọn, trong `_topic.md`:
   - `## Điểm cần đạt`: mỗi `### <lp_key>` có `en`, `vi`, `lessons` (danh sách số bài, bài đầu là bài giới thiệu), `dok_target` (1–3), `thinking_tool` (một trong 12 giá trị của SK-080, tuỳ chọn), `misconception` (key ở `## Misconceptions`, tuỳ chọn). Dòng `>` là ghi chú.
   - `## Từ vựng chủ đề`: bảng `key | en | vi | tier | bài giới thiệu | bài ôn | ngoài Starters/Movers?`.
   - Kiểm: `lp_key` trùng; `lessons` trỏ bài không có; `misconception` không có key; `dok_target` vượt DOK cho phép của nhóm (Explorer tối đa 2 theo `dok_mix` 3·3·0); `thinking_tool` ngoài danh sách; từ trong bảng không có ở `## Từ vựng` của bài nào (lỗi) và từ core của bài không có trong bảng (cảnh báo). `_topic.md` **không có** hai mục này thì không lỗi, không cảnh báo: 21 chủ đề hiện có `validate` y như trước.
   - Schema gói không đổi; `import`/`build` bỏ qua hai mục này (đề xuất mục 6).
2. **Nháp spec từ bài có sẵn:** cờ `quiz audit <chủ đề> --draft-spec` (hoặc lệnh con dev đặt tên) ghi `content/.build/quiz/<slug>/spec-draft.md` chứa hai mục trên ở dạng dán thẳng vào `_topic.md`: mỗi ý chính một LP ứng viên (`lessons` = bài của ý, `dok_target` = DOK cao nhất đã hỏi theo audit, `misconception` = key của q6 bài đó nếu câu q6 ghép vào ý này), cộng danh sách "gợi ý gộp" cho các cặp ý chung ≥ 2 từ sau cắt đuôi; bảng từ chủ đề lấy từ `## Từ vựng` các bài với cột bài giới thiệu, bài ôn điền theo audit. Không ghi vào `content/<nhóm>/`.
3. `content/TEMPLATE.md` là vùng content-editor; dev gửi content-editor đoạn mô tả cú pháp (qua ticket) để content-editor chép vào TEMPLATE.

**content-editor**
- Viết spec tay cho hai chủ đề mẫu trong `_topic.md` từ nháp máy: gộp 24 (Explorer #1) và 21 (Sông hồ) ý chính thành 6–10 LP cấp chủ đề **nếu Duy chọn gộp** (mục 8 câu 1; chưa trả lời thì làm theo khuyến nghị gộp, ghi `>` lý do gộp từng LP); mỗi LP đủ `lessons`, `dok_target` theo nhóm tuổi, `thinking_tool`, `misconception` khi có. Bảng từ chủ đề đủ mọi từ core của mọi bài; cột "ngoài Starters/Movers?" điền theo hiểu biết hiện có (danh sách máy là SK-070 Quyết định 30, chưa có).
- Chép cú pháp hai mục vào `content/TEMPLATE.md` (khung `_topic.md`) theo đoạn dev gửi; thêm dòng mẫu `>` "theo kế hoạch ô q3" cho bài. *(rà 28/11 tối)* Thứ tự sửa TEMPLATE: SK-081 → SK-080 → **SK-083** (SK-079 không mở TEMPLATE); không sửa TEMPLATE cùng lúc với SK-081, SK-080.
- Chỉ sửa `_topic.md` của hai chủ đề mẫu và `TEMPLATE.md`; không mở file bài.

### Bước 3 · `quiz plan`, `quiz check`

**dev**
1. **`quiz plan <chủ đề> [--seed <n>] [--rules <file>] [--out <file>]`** (đề xuất 3.2). Đầu vào: spec, `rules.json › <nhóm>` (`authoring.*`, `warmup.*`, và `topic.*` của SK-081 nếu có), bảng lộ trình bài · Chơi · câu 5 · bậc trong `_topic.md` (SK-081) nếu có. Đầu ra mặc định `content/<nhóm>/<slug>/quiz-plan.md`: một bảng mỗi bài, dòng w1–w3 (số câu theo `warmup.min`–`max`), `play`, q1–q6; cột `Ô | Vai | DOK | Format | LP | Từ | Misconception | Gợi ý hình | Ghi chú`. Đầu file ghi seed, ngày, phiên bản rules để chạy lại ra đúng kết quả.
   - Thứ tự ràng buộc chặt → lỏng theo mục 3.2: (1) cố định `dok_mix`, `first_item_dok`, `misconception_items`, 6 vai theo vị trí, số câu Khởi động, `warmup_formats`, `warmup.exclude_dok`, dạng Chơi và câu 5 theo lộ trình R1–R2, `option_count`; (2) gán LP: LP của bài vào q1, q3, q4, q5; LP bài trước vào Khởi động; LP có `misconception` vào q6; mỗi LP ≥ `coverage.lp_min_hits` lần cả chủ đề, lần sau DOK ≥ lần trước và tới `dok_target`; (3) gán từ: từ core của bài vào q2 (hoặc là đáp án đúng của câu khác khi bài có > 1 từ core); từ core bài trước vào một câu Khởi động; (4) gán format theo bảng 2.3 (vai × hình tư duy × nhóm tuổi), rồi kiểm R3 (dãy q1–q6 không lặp với bài liền trước; cả chủ đề dùng hết format cho phép) và `min_formats`; hai ô liền nhau trong một bài không cùng format trừ `single_choice`; (5) không thoả thì nới: đổi format ô q3/q4 → đổi LP ôn ở Khởi động → exit 1 với mã `plan_infeasible` nêu LP hoặc ràng buộc kẹt.
   - **Chỉ dùng format có trong `quiz_formats`/`play_types`/`warmup_formats` của rules.** Bảng 2.3 là thứ tự ưu tiên trong mỗi ô; format chưa có trong rules (`arrange_board` tới khi SK-080 xong, `claim_check` tới khi Đợt 2 quiz-system xong) thì lấy format kế trong cùng ô. Thêm format vào rules thì planner dùng được **không đổi code** (test bằng rules giả có `arrange_board`).
   - Có seed: cùng spec + rules + seed → cùng file. Seed khác → kế hoạch khác được nhưng vẫn thoả mọi ràng buộc.
   - Cột "Gợi ý hình" chỉ gợi ý dùng lại hình của bài giới thiệu LP (theo "Hình dùng chung" ở `_topic.md` nếu đọc được), không bắt buộc.
   - *(rà 28/11 tối; Duy chốt 28/11, `learning-philosophy.md` mục 2 và 4)* Cột **Ghi chú** của dòng `q5` ghi **động từ câu 5 theo lứa** (đ): Explorer `name` / `sort`; Discoverer `find_rule` / `predict_next`; Scientist `explain_why` / `link_strands`. Chỉ là chữ gợi cho content-editor, chưa là ràng buộc máy kiểm; chốt thành khoá `rules.json` (ví dụ `authoring.q5_verbs`) khi Duy duyệt hai kế hoạch mẫu.
2. **`quiz check <chủ đề>`** (đề xuất 3.3), gắn vào `validate`: tự chạy khi thư mục chủ đề có spec hoặc `quiz-plan.md`. Mã cảnh báo, mỗi dòng `<file .md>:<dòng> <pointer> [<mã>] <thông báo>` như SK-069:
   - `plan_mismatch`: ô có `format`, `dok`, hoặc LP/từ/misconception khác kế hoạch mà bài không có dòng `>` "theo kế hoạch … đổi vì …" ở ô đó (cú pháp dev chốt, content-editor chép vào TEMPLATE).
   - `lp_uncovered`: LP được hỏi ít hơn `coverage.lp_min_hits`; `lp_dok_flat`: LP có `dok_target` ≥ 2 mà mọi lần hỏi đều DOK 1.
   - `word_untested`: từ core không được kiểm ở bài giới thiệu; `word_not_reviewed`: từ core không được ôn ở bài sau ít nhất `coverage.word_core_review` lần (định nghĩa "được kiểm", "được ôn" theo SK-082 README).
   - `topic_*`, `warmup_same_format` là của SK-081; `quiz check` không chép lại, chỉ chạy cùng lượt `validate`.
   - Mức: **cảnh báo** mặc định (bài cũ chưa có kế hoạch); **lỗi** khi `rules.json › <nhóm>.coverage.level: "error"` hoặc cờ `validate --strict-plan` (dùng cho chủ đề soạn mới từ ticket này trở đi).
   - Ghép câu ↔ LP khi kiểm: ưu tiên dòng `>` "theo kế hoạch ô qN" hay cột LP của kế hoạch; không có thì ghép tự động như audit và đánh `[?]` trong thông báo.
3. **`rules.json`:** khoá tuỳ chọn `<nhóm>.coverage` `{ lp_min_hits: 2, word_core_review: 1, level: "warn" | "error" }` trong `rules.schema.json`, mặc định trong code (tiền lệ SK-069 Quyết định dev 3); dev **không sửa** `content/rules.json`; phiên chính thêm khoá khi PM xác nhận. Đặt cùng cấp với `topic.*` của SK-081 (dev đối chiếu SK-081 trước khi chốt chỗ đặt). `test/rules.test.ts` cập nhật.
4. `validate`, `import`, `build` không coi `quiz-plan.md` là bài (không khớp mẫu `<nn>-<slug>.md`; dev thêm test).
5. README: ba lệnh, cú pháp spec, cú pháp dòng `>` theo kế hoạch, mã cảnh báo.

**tester**
- **Vector planner** `packages/content-schema/test-vectors/quiz-plan.json`, `platforms: ["tools"]`, ≥ 8 ca, kết quả mong đợi viết tay **trước** khi chạy code: (1) spec 3 bài + seed → kế hoạch xác định; (2) cùng seed chạy hai lần → bằng nhau; (3) `dok_mix` 2·3·1 Discoverer được giữ ở mọi bài; (4) `min_formats` 3; (5) R3: hai bài liền nhau không cùng dãy; (6) `lp_min_hits` 2 với DOK tăng; (7) LP chỉ có `lessons: [bài cuối]` → lần hai nằm trong cùng bài ở ô khác với DOK cao hơn (Quyết định 4) chứ không `plan_infeasible`; (8) rules giả có `arrange_board` → câu 5 dùng `arrange_board` theo `thinking_tool`; (9) spec không thể thoả (ví dụ `dok_target` 3 ở Explorer) → `plan_infeasible` nêu đúng LP. Nếu `vector.schema.json` không chứa được đầu ra kế hoạch thì đặt ở `tools/content-cli/test/fixtures/quiz-plan/`, vẫn do tester viết expected.
- **Kiểm `quiz check`:** trên bản chép hai chủ đề mẫu trong scratchpad, tạo lệch cố ý từng ca: đổi `format` q3 không ghi lý do → `plan_mismatch`; cùng chỗ có dòng `>` lý do → không báo; xoá câu hỏi LP lần hai → `lp_uncovered`; hạ DOK mọi câu của một LP về 1 → `lp_dok_flat`; bỏ từ core khỏi đáp án → `word_untested`; bỏ từ core khỏi mọi bài sau → `word_not_reviewed`. Mỗi ca bắt đúng mã, đúng `<file>:<dòng>`, không báo thừa.
- Trên bản gốc hai chủ đề mẫu (chưa sửa bài), so danh sách cảnh báo của `quiz check` với bảng lệch content-editor ghi tay: trùng ± chỗ có lý do.
- Rà diff `src/` của dev theo thứ tự ràng buộc mục 3.2.

**content-editor**
- Đối chiếu `quiz-plan.md` máy sinh với bài đang có ở hai chủ đề mẫu: bảng lệch (bài, ô, kế hoạch, hiện có, nên theo bên nào và vì sao) ghi vào ticket. Không sửa bài. Số lệch này là số `quiz check` phải báo.
- Ghi chỗ kế hoạch máy **không hợp lý** với người (ví dụ LP ôn quá xa, từ ôn không có hình trong bài) để dev chỉnh thứ tự ưu tiên hoặc PM ghi vào Câu hỏi còn mở.

### Bước 4 · `quiz report`

**designer**
- Spec bố cục trang (file trong `design/`, markdown hoặc canvas): dùng lại kiểu trang `docs/quiz-templates.html` (tiêu đề, màu, font có tiếng Việt, nút "Chép nhận xét"); style E, màu và chữ từ design tokens, không nét viền trên khối; lưới **bài × ô** (w1–w3, play, q1–q6), mỗi ô: format, DOK, vai, LP, từ, misconception, hình thu nhỏ; màu nền ô theo bậc 1–4; cảnh báo của `quiz check` hiện ngay tại ô (biểu tượng + chữ khi mở); chú thích màu; vừa 1280 px ngang, đọc được trên iPad; không chuyển động.

**dev**
- **`quiz report <chủ đề> [--out <file>]`** (đề xuất 3.4): một file HTML tĩnh, CSS nhúng, không script ngoài, không gọi mạng; hình thu nhỏ đọc từ cache `content/.images` (nhúng base64 hoặc đường dẫn tương đối, dev chọn, ghi README); thiếu ảnh thì ô giữ chỗ. Nội dung ghép từ: JSON audit (SK-082), `quiz-plan.md`, cảnh báo `quiz check`. Mặc định `content/.build/quiz/<slug>/report.html`. Nút "Chép nhận xét" như trang template (gom ý kiến từng ô thành văn bản để dán vào ticket).
- Khi có artifact: phiên chính đăng trang làm artifact có nút nhận xét (ngoài ticket; Duy nói mới publish).

**tester**
- Mở hai trang: chọn ngẫu nhiên 10 ô mỗi trang, đối chiếu với `quiz-plan.md` và dòng `quiz check`; mọi cảnh báo của `quiz check` đều có mặt trên trang đúng ô; không script ngoài, không link ra mạng (grep `http` trong HTML chỉ còn credit ảnh nếu có); mở được khi không có mạng.

### pm (xuyên suốt)
- Viết **brief mẫu mới** cho content-editor vào ticket này (mục "Brief content-editor theo kế hoạch"): thay "soạn bài N" bằng "viết chữ cho kế hoạch bài N trong `quiz-plan.md`: mỗi ô đúng vai, DOK, format, LP, từ, misconception; lệch thì ghi `>` lý do; chạy `validate --strict-plan` 0 lỗi". Tester kiểm `quiz check` 0 lỗi thay vì đọc tay.
- Đề xuất sửa `.claude/agents/content-editor.md` và `tester.md` (chỉ đề xuất; Duy hoặc phiên chính sửa cấu hình).
- Hỏi Duy bốn câu mục 8 (chép ở Câu hỏi còn mở) trước khi content-editor viết spec; chưa có trả lời thì làm theo khuyến nghị, ghi rõ.

### Thứ tự làm

Bước 2 → 3 → 4 nối nhau, cùng dev với SK-082. Bước 2 dev có thể làm song song đuôi SK-082 (parser độc lập), nhưng `--draft-spec` cần code audit. Content-editor bắt đầu spec tay sau khi có nháp máy. Designer làm spec trang ngay từ đầu (chỉ cần `docs/quiz-templates.html` và mô tả ô), không chờ dev. Vector của tester viết song song bước 3.

## Ngoài phạm vi

- `quiz draft` (AI viết nháp theo kế hoạch): GĐ 2, trong CMS.
- Sửa 21 chủ đề cũ theo kế hoạch: theo thứ tự sửa của SK-082 và các đợt SK-074, SK-071 bước 2, SK-076, SK-079; hoặc ticket soạn lại riêng.
- Soạn chủ đề mới đầu tiên hoàn toàn theo luồng mục 4 của đề xuất (bước 5, Explorer #11 hoặc Scientist đầu): ticket riêng sau khi Duy duyệt hai kế hoạch mẫu.
- Implement `arrange_board`, `thinking_tool` cấp bài (SK-080); luật R1–R6 và `rules.json › topic.*` (SK-081); bỏ `build_tray` (SK-078); Chơi mới Discoverer (SK-079). Planner chỉ **đọc** kết quả của chúng.
- Đóng LP vào gói để app hiện "điểm em đã đạt" (mục 8 câu 4); đổi schema gói; app iOS.
- Scientist (chưa có bài); CMS.

## Tiêu chí nghiệm thu

**Bước 2**
- [ ] `validate content` sau khi có parser: 21 chủ đề không thêm lỗi hay cảnh báo nào (hai mục spec là tuỳ chọn).
- [ ] Fixture `_topic.md` có spec: mỗi lỗi ở mục dev 1 (key trùng, bài không có, misconception không có, `dok_target` vượt nhóm, `thinking_tool` lạ, từ không có trong bài nào) được báo đúng dòng; từ core của bài thiếu trong bảng → cảnh báo.
- [ ] `quiz audit --draft-spec` cho hai chủ đề mẫu ghi `content/.build/quiz/<slug>/spec-draft.md`; nháp Explorer #1 có 24 LP ứng viên, Sông hồ 21, mỗi LP có `lessons` và `dok_target` đúng theo bảng audit; bảng từ có đủ mọi từ core của mọi bài (Explorer #1: 2–3 từ core × 8 bài; Sông hồ: 3 từ core × 7 bài theo "Kế hoạch bảy bài" ở `_topic.md`).
- [ ] `_topic.md` hai chủ đề mẫu có `## Điểm cần đạt` (6–10 LP mỗi chủ đề nếu gộp; mỗi LP có `lessons`, `dok_target`, và `misconception` cho đủ 8 (Explorer #1) và 7 (Sông hồ) key ở `## Misconceptions`) và `## Từ vựng chủ đề`; `validate` 0 lỗi. `TEMPLATE.md` có cú pháp hai mục và dòng `>` theo kế hoạch.

**Bước 3**
- [ ] `quiz plan content/explorer/goi-ten-va-nhom-dong-vat --seed 1`: sinh **8 bảng**; mỗi bảng có 2–3 dòng w, 1 dòng play, 6 dòng q; DOK q1–q6 = 1·1·1·2·2·2 (`dok_mix` 3·3·0, `first_item_dok` 1); đúng một ô misconception ở q6, key thuộc LP có `misconception`; format chỉ trong `single_choice`, `true_false`, `order_sequence` (và `arrange_board` nếu rules đã có); Khởi động chỉ `single_choice`, `true_false`, DOK ≤ 2, LP và từ lấy từ bài trước; **mỗi LP ≥ 2 lần, lần sau DOK ≥ lần trước, LP có `dok_target` 2 được hỏi ít nhất một lần ở DOK 2**; **không hai bài liền nhau cùng dãy q1–q6**; mỗi bài ≥ 2 format; từ core của bài ở q2 hoặc là đáp án đúng của một câu khác; nếu `_topic.md` có bảng lộ trình SK-081 thì cột Chơi và q5 trùng bảng đó.
- [ ] `quiz plan content/discoverer/song-ho-va-vong-tuan-hoan-nuoc --seed 1`: **7 bảng**; DOK 1·1·2·2·2·3; ≥ 3 format mỗi bài; q6 là `true_false` (hoặc luân phiên `claim_check` chỉ khi rules có); không bài liền nhau cùng dãy; mọi LP ≥ 2 lần với DOK tăng; mỗi format trong `quiz_formats` của Discoverer xuất hiện ít nhất một lần cả chủ đề (R3) hoặc kế hoạch ghi rõ format nào không dùng và vì sao (ví dụ `multi_choice` theo quyết định 13 ngày 28/11).
- [ ] Cùng lệnh chạy hai lần → hai file `quiz-plan.md` giống nhau từng byte. `--seed 2` → file khác được nhưng tester kiểm lại các ràng buộc trên vẫn đúng.
- [ ] Rules giả có `arrange_board` trong `quiz_formats` và `play_types`: câu 5 hoặc Chơi của bài có `thinking_tool` dùng `arrange_board` đúng layout theo bảng 2.3; không đổi code.
- [ ] Vector/fixture planner ≥ 8 ca của tester qua 100%; `npm test` `tools/content-cli` và `packages/content-schema` xanh, ghi số.
- [ ] `quiz check` trên bản gốc hai chủ đề mẫu: tập cảnh báo trùng bảng lệch content-editor ghi tay (dòng nào khác đều có giải thích trong ticket); 6 ca lệch cố ý của tester mỗi ca ra đúng một mã, đúng `<file>:<dòng>`.
- [ ] `validate` mặc định: cảnh báo; `--strict-plan` hoặc `coverage.level: "error"`: exit 1. Chủ đề không có spec/kế hoạch: không có dòng nào của `quiz check`.
- [ ] `quiz-plan.md` nằm trong thư mục chủ đề mà `validate`, `import`, `build` không coi là bài (test).
- [ ] `rules.schema.json` có `coverage`; `content/rules.json` chưa đổi cho tới khi PM xác nhận (ghi vào ticket khi phiên chính thêm).

**Bước 4**
- [ ] Spec bố cục của designer có trong `design/`, PM đã đọc và đồng ý với dev trước khi dev viết template.
- [ ] `quiz report` sinh hai trang cho hai chủ đề mẫu; mỗi ô hiện đủ format, DOK, vai, LP, từ, misconception; màu theo bậc; mọi dòng `quiz check` hiện đúng ô; tester đối chiếu 10 ô ngẫu nhiên mỗi trang: 0 lệch.
- [ ] Trang mở được không mạng; không script ngoài; nút "Chép nhận xét" ra văn bản dán được.
- [ ] Duy duyệt hai kế hoạch mẫu bằng trang (việc của Duy; ghi kết luận vào ticket).

**Chung**
- [ ] README `tools/content-cli` có `quiz plan`, `quiz check`, `quiz report`, cú pháp spec, dòng `>` theo kế hoạch, bảng mã cảnh báo.
- [ ] Ticket có mục "Brief content-editor theo kế hoạch" (PM) và danh sách quyết định dev (chỗ đặt `coverage`, cú pháp dòng `>`, cách nhúng ảnh).
- [ ] `git status`: ngoài `_topic.md` của hai chủ đề mẫu, `quiz-plan.md` của hai chủ đề, `TEMPLATE.md`, không file nào khác trong `content/` thay đổi.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- **SK-082** (bước 1): bộ đọc bài, ghép câu ↔ ý chính, bảng từ core; `--draft-spec` và `quiz check` dùng lại. Nên cùng dev, làm nối nhau (đề xuất mục 8 câu 3).
- **SK-081** (luật R1–R6, bảng lộ trình trong `_topic.md`, `rules.json › topic.*`): planner đọc bảng lộ trình và `topic.*`; chưa có thì planner tự xếp Chơi và câu 5 theo R1–R2 và ghi "(đ)" trong kế hoạch. `quiz check` không chép mã `topic_*`.
- **SK-080** (`arrange_board`, `thinking_tool` cấp bài): để bảng chọn format mục 2.3 dùng được trọn; chưa có thì planner chỉ dùng format hiện có trong rules. `thinking_tool` ở LP (spec) là gợi ý; khi bài đã có `thinking_tool` cấp bài (SK-080) thì planner ưu tiên giá trị cấp bài cho Chơi và câu 5.
  - *(dev SK-080 đợt 1, 29/11)* Đã có trong code: `thinking_tool:` là dòng frontmatter bài (12 giá trị, enum `ThinkingTool` của `packages/content-schema/schema/common.schema.json`, JSON `lesson.thinking_tool`); Chơi `### arrange` với `type: arrange_board`, câu `format: arrange_board`, cùng các dòng `layout:` (`row`, `cycle`, `axis`, `stack`), `fixed:`, `#### slot <key>` (`answer:`, `label.*`, `arrow.*`, `tick.*`), `#### card <key>`, `axis.low.*`/`axis.high.*`, `background_image.*`; `rules.json` có `arrange_mode` cấp nhóm, `authoring.arrange_layouts`, `authoring.arrange_card_count`, `arrange_board` trong `play_types` và `quiz_formats` của cả ba nhóm. Cú pháp đủ ở SK-080 mục "Kết quả dev đợt 1 (29/11)".
- **SK-078** (bỏ `build_tray`), **SK-079** (Chơi mới Discoverer): kế hoạch Sông hồ cột `play` chỉ có nghĩa khi dạng Chơi mới đã chọn; trước đó cột ghi dạng theo lộ trình mẫu 11.3 và đánh "(chờ SK-079)".
- `claim_check` (Đợt 2 quiz-system) chưa có trong rules: q6 Discoverer là `true_false` tới khi có.
- Danh sách Starters/Movers máy (SK-070 Quyết định 30) chưa có: cột "ngoài Starters/Movers?" điền tay.
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác. Khoá `coverage` (và `rules.schema.json`, `test/rules.test.ts`) của ticket này sửa **sau** SK-080.

**Quyết định đã ghi** (theo [đề xuất](../quiz-engine-proposal.md); đổi thì sửa ở đây và ở đề xuất)
1. Engine không viết chữ; ba việc máy làm: lập kế hoạch, kiểm, rà (mục 0). Kế hoạch là file người đọc và sửa được; Duy duyệt kế hoạch trước khi viết chữ.
2. Spec nằm trong `_topic.md` (hai mục mới), kế hoạch ở `content/<nhóm>/<slug>/quiz-plan.md`, bài không đổi cấu trúc, chỉ thêm dòng `>` "theo kế hoạch ô qN" (mục 6). Schema gói không đổi GĐ 0.
3. `coverage.lp_min_hits: 2`, `coverage.word_core_review: 1` (đ, mục 6); mặc định trong code, khoá tuỳ chọn trong `rules.schema.json`; `content/rules.json` do phiên chính thêm sau khi PM xác nhận (tiền lệ SK-069).
4. (đ, PM) Luật "lần sau ở bài sau" của LP (mục 2.1) có ngoại lệ cho LP chỉ gắn với bài cuối chủ đề: lần hai nằm trong cùng bài, ô khác, DOK cao hơn. Tester ghim bằng vector ca 7.
5. Planner chỉ dùng format có trong rules; bảng 2.3 là thứ tự ưu tiên; thêm format vào rules là đủ để planner dùng.
6. `quiz check` mức cảnh báo mặc định; lỗi khi `coverage.level: "error"` hoặc `--strict-plan` (mục 3.3). Chủ đề soạn mới từ ticket này trở đi chạy ở mức lỗi.
7. Nháp spec là cờ của `quiz audit` (dùng lại code SK-082), ghi vào `content/.build/`, content-editor dán tay vào `_topic.md`; máy không ghi vào `content/<nhóm>/`.
8. Report là HTML tĩnh một file, cùng kiểu `docs/quiz-templates.html`, có nút "Chép nhận xét"; đăng artifact khi Duy nói.

**Câu hỏi còn mở** (bốn câu mục 8 của đề xuất, chờ Duy; chưa trả lời thì làm theo khuyến nghị và ghi rõ)
1. **LP cấp chủ đề:** gộp 3 ý/bài thành 6–10 LP cấp chủ đề (khuyến nghị), hay giữ nguyên mỗi ý chính là một LP (24/chủ đề, dễ máy làm, khó đọc)?
2. **Ai chốt kế hoạch:** máy đề xuất, Duy duyệt từng chủ đề (khuyến nghị cho 21 chủ đề đầu); sau đó PM duyệt, Duy chỉ xem report?
3. **Thứ tự:** SK-082 rà trước (để thấy lệch thật) rồi SK-083; hay làm engine trước rồi rà bằng engine? Khuyến nghị: `quiz audit` là phần đầu của engine, nên SK-082 chính là bước 1 của SK-083; làm nối nhau, cùng dev.
4. **LP vào gói app** để hiện "điểm em đã đạt": sau beta?

Thêm của PM:
5. `quiz-plan.md` có commit vào `content/` (khuyến nghị: có, vì là thứ Duy duyệt và `quiz check` đối chiếu) hay chỉ ở `content/.build/`?
6. Chỗ đặt `coverage` trong `rules.json` (cùng cấp `topic.*` của SK-081 hay trong `authoring`): dev chốt sau khi đọc SK-081, ghi vào ticket.
7. Hai chủ đề mẫu sau khi có kế hoạch: sửa bài theo kế hoạch ngay (mở lại 15 bài, ngoài đợt SK-074) hay chỉ giữ làm mẫu cho tới lượt mở bài có sẵn? Khuyến nghị: giữ kế hoạch, sửa bài ở lượt có sẵn (Explorer #1: đợt 10 chưa mở lại #1 trừ khi Duy thử mẫu xong phải sửa; Sông hồ: lô D4 SK-076, vì #10 không thuộc pilot).

## Đề xuất cho tài liệu khác (PM không sửa trong ticket này)

- `technical-plan.md`, phần content pack và `content-cli`: thêm topic spec (hai mục `_topic.md`), `quiz-plan.md`, ba lệnh `quiz plan/check/report`, mã cảnh báo mới, khoá `coverage`; luồng soạn chủ đề mới theo đề xuất mục 4; CMS GĐ 2 dùng lại planner và checker, thêm `quiz draft`.
- `CLAUDE.md` "Luồng một tính năng": bước content-editor đổi thành "viết chữ theo `quiz-plan.md` đã duyệt"; tester kiểm `quiz check` 0 lỗi (Duy duyệt mới sửa).
- `.claude/agents/content-editor.md`, `tester.md`: brief theo kế hoạch (đề xuất, Duy hoặc phiên chính sửa cấu hình).
- `content/TEMPLATE.md`: content-editor làm trong ticket này (bước 2).
- `syllabus-progression.md` mục 8: nếu Duy chốt số từ core mỗi bài khác bảng "Từ mới mỗi bài" (2–3 · 3–4 · 4–5) thì sửa ở đó, vì planner lấy số này.
- `docs/quiz-engine-proposal.md`: cập nhật trạng thái và ngày khi Duy trả lời mục 8; ghi SK-082/SK-083 đã mở.
- SK-080, SK-081: thêm một dòng "SK-083 planner đọc `thinking_tool` và bảng lộ trình; đổi cú pháp thì báo SK-083".
