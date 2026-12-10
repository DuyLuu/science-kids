# SK-161 · Lô E1 Explorer: soi #1 *Gọi tên và nhóm động vật*, #2 *Sinh vật sống ở đâu?*, #3 *Chuỗi thức ăn* theo rubric K1–K16 ngưỡng Explorer (SK-125 giai đoạn 2, bước soi Explorer, lô 1/3)

Trạng thái: todo · Ngày: 2026-12-10 · Phụ trách: pm (ngưỡng Explorer, bước 0) → content-editor (S: #1, 8 bài; T: #2 + #3, 11 bài) → designer (ảnh nếu lựa chọn đổi) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 3.1 (Explorer 5–7: quan sát, chỉ mặt gọi tên, phân loại cơ bản; "một việc một lúc") và mục 6 (rubric K1–K16 bản 1.1; K14 Explorer ≤ 2; "Explorer soi ở cuối giai đoạn 2 với ngưỡng riêng, các ngưỡng khác chỉnh khi tới lượt").
- `docs/backlog/SK-125-kid-friendly-explanations-rubric.md` mục "Chia lô" dòng 3: Explorer 64 bài, soi theo ngưỡng Explorer, 2–3 lô, phần lớn sửa tại chỗ (gợi ý, giải thích).
- `content/TEMPLATE.md` mục A: "Chữ cho trẻ" (Explorer câu ≤ 6–8 từ, ≤ 15 từ EN mỗi màn, core 2–3), "Luật soạn câu Explorer" (bảy luật nghe và nhìn), `fact` Explorer (SK-070: một câu ≤ 8 từ, giọng đầu trang ≤ 12 giây; ô có `fact` thì app không đọc `examples`), "Bảng luật theo nhóm tuổi" (Explorer: `single_choice` 2–3 lựa chọn, `true_false` biểu tượng, `order_sequence` 3 thẻ; DOK 3·3·0; câu 6 misconception bằng hình; không lời Na; không nút gợi ý, gợi ý tự đọc sau lần sai).
- `syllabus.md` mục 3 (Explorer 10 chủ đề, 64 bài); `syllabus-progression.md` mục 8.
- `_topic.md` của ba chủ đề (Tên gọi thống nhất, Ranh giới, chữ cấm nếu có, Quy ước hình).
- SK-160 (khuôn ticket lô mới nhất, mục "pm nghiệm thu" và "Bài học lô 11"); SK-131 (lô 1 Discoverer: lô đầu kiểm quy trình nên giữ nhỏ); SK-075 (G1–G5 áp ngược cho Explorer); SK-071 (Chơi giỏ Explorer, chế độ từng giỏ một).
- Memory `feedback-generic-nature-content` (G1–G5) và `feedback-explain-like-grade-5`.

## Mục tiêu
Bé Explorer (5–7 tuổi, phần lớn chưa đọc được) **nghe và nhìn** 19 bài của ba chủ đề đầu là hiểu: mỗi lời đọc, gợi ý, giải thích là một câu ngắn bé nghe một lần là nắm, nói điều bé thấy được trong hình, đặt tên sau khi đã chỉ cho bé thấy.

## Chia lô soi Explorer (pm 10/12)
| Lô | Ticket | Chủ đề (theo `order`) | Bài | Lý do |
| --- | --- | --- | --- | --- |
| **E1** | **SK-161 (ticket này)** | #1 *Gọi tên và nhóm động vật* (8), #2 *Sinh vật sống ở đâu?* (7), #3 *Chuỗi thức ăn* (4) | **19** | Đầu thứ tự học (K14 "đã học" của #4–#10 phụ thuộc #1–#3); cùng mạch sinh vật, nối nhau: tên con vật → nơi sống → ăn gì. Lô đầu kiểm luôn ngưỡng Explorer và quy trình. |
| E2 | mở sau khi E1 nghiệm thu | #4 *Những nơi sống trên Trái Đất* (8), #5 *Thời tiết và các mùa* (6), #6 *Cơ thể của em* (6) | 20 | Tiếp thứ tự học; #6 có ngoại lệ chủ đề cơ thể người (TEMPLATE). |
| E3 | mở sau E2 | #7 *Cây quanh em* (7), #8 *Lớn lên* (6), #9 *Núi, sông và biển* (6), #10 *Bầu trời ngày và đêm* (6) | 25 | #9, #10 ở mức "thấy", dự kiến nhẹ nhất. |
Tổng 64 bài. Mỗi lô một ticket, một lần build, một lượt simulator, một bản `run-vi.sh`.

## Ngưỡng Explorer (pm 10/12; áp cho lô E1, chép vào `learning-philosophy.md` mục 6 khi E1 nghiệm thu, chỉnh nếu E1 thấy vướng)
Rubric 1.1 giữ nguyên mã, cách chấm, tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14) và bốn bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại). Cột Explorer:
| Mã | Explorer |
| --- | --- |
| K1 | Ô đầu mở bằng thứ bé thấy hằng ngày (con vật nuôi, cái cây, bữa ăn); câu chính không chứa thuật ngữ mới, không là định nghĩa. |
| K2 | Mỗi ô một ý; ví dụ (nếu app đọc) minh hoạ đúng ý đó. |
| K3 | Tên sau khi bé đã được chỉ cho thấy, bằng lời hay bằng hình đang hiện ("Look at its feathers. It is a bird."). |
| K4 | Chỉ áp cho ý bé không thấy trong hình (bên trong cơ thể, rất nhỏ, rất xa, rất lâu). Ý thấy được thì hình là đủ, không ép thêm so sánh. So sánh mới có `> [CẦN KIỂM]`. |
| K5 | Dòng `> Câu hỏi trục:` dưới `## Học`; ô cuối trả lời. ≥ 1 câu hỏi dẫn ở **nhãn hoặc câu chính** (ô có `fact` thì app không đọc `examples`, nên câu hỏi dẫn đặt ở ví dụ chỉ tính khi ô đó không có `fact`), hoặc một mạch kể. |
| K6 | Câu EN ≤ 8 từ (máy `max_words_en`), soạn nhắm ≤ 6; ≤ 15 từ EN mỗi màn; giọng đầu trang ≤ 12 giây (TEMPLATE `fact`). Một mệnh đề mỗi câu. |
| K7 | Như Discoverer: VI là lời kể cho bé nghe, không dịch sát; không từ Hán Việt dài trước khi tả. |
| K8, K9 | Ý chính ≤ 2 câu, mỗi câu ≤ 8 từ; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả; vẫn ghép được ảnh Tổng kết (`--key-points` 0 `key_point_picture`). |
| K10 | Mỗi câu Khởi động, Quiz có dòng `> dựa trên ô <nhãn>`; điều câu cần (kể cả chữ của lựa chọn đúng) đã nói ở ô Học của bài này hoặc thấy rõ trong hình của ô đó. |
| K11 | Như rubric, cộng: lựa chọn phân biệt được **bằng hình** (bé không đọc nhãn); không hai hình gần giống nhau làm bé chọn theo may rủi; không phủ định (TEMPLATE luật 5). |
| K12 | Gợi ý (tự đọc sau lần sai) trỏ bé nhìn một dấu hiệu trong hình ("Look at its legs."), không nói tên đáp án, không chép câu chính. |
| K13 | Giải thích một câu lý do ≤ 8 từ ("It has feathers, so it is a bird."); `explanation_wrong` "The answer is …" + một câu lý do (TEMPLATE). |
| K14 | **≤ 2** thuật ngữ mới cả bài (luật đếm 1.1; "đã học" theo `order` Explorer). |
| K15 | Câu chính một sự kiện; `fact` một câu; ≤ 3 ví dụ mỗi ô (ví dụ Việt Nam theo G5 không tính). |
| K16 | Không số đo có đơn vị; số đếm ≤ 10 và thấy được trong hình (đếm chân, đếm cánh). |

## Phạm vi
**Bước 0 (pm, trước khi content-editor chấm):** bảng ngưỡng trên là bản pm 10/12. content-editor S, T phản biện ở Thảo luận trước khi chấm; pm chốt.

**Soi và sửa 19 bài + ba `_topic.md`.** Chấm K1–K16 từng bài theo ngưỡng Explorer, xếp bậc, sửa theo bậc. Dự kiến (SK-125) phần lớn là **sửa tại chỗ** (gợi ý, giải thích, ví dụ thừa); bài nào cần đổi thứ tự ô, thêm hay bỏ ô là **dựng lại**, ghi Thảo luận, tester chấm đủ K1–K16 bài đó.
- S: #1 (8 bài) và `_topic.md` của #1. T: #2, #3 (11 bài) và hai `_topic.md`.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; đổi phần chung thì ghi Thảo luận.
- Dòng trạng thái "nháp do AI soạn, chưa duyệt" ở đầu file: thay bằng ghi chú lô này.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình (TEMPLATE luật 1–13; Explorer một ảnh tối đa hai lần trong lượt, ở hai câu hỏi hai điều khác nhau), SK-044, SK-047, SK-070 (`fact`), SK-071 (Chơi giỏ từng giỏ một), Explorer không lời Na, câu 6 misconception bằng hình. Không đổi dạng Chơi, `format`, DOK (3·3·0) trừ bài dựng lại có lý do.

**Chỗ chạm chủ đề khác (giữ ý và khoá; đổi thì ghi Thảo luận → pm):**
- Discoverer #14 *Bảo vệ thiên nhiên* bài 01 nhắc lại ý chuỗi thức ăn của Explorer #3 ("đã học Explorer không tính" cho K14 Discoverer): soi Explorer không làm đổi K14 Discoverer.
- Ảnh mượn chéo: dev số trước liệt kê mọi `same_as` trỏ vào ba chủ đề này từ chủ đề khác (ví dụ khoá `tray_hat` của #3 bài 02 mà *Thời tiết và các mùa* trỏ tới).
- Việc đang chờ Duy trong ba chủ đề này (`cho-duy.md` mục 4 bản đồ Việt Nam `explore_vietnam` nếu nằm trong lô, mục 7 Duy thử bản Explorer trên iPhone, tên/ảnh "agent xong, chờ Duy" ở `autopilot.md` dòng "Agent xong, chờ Duy"): **không đụng**; chỗ rubric đòi sửa mà chạm việc chờ Duy thì ghi Thảo luận → pm đưa `cho-duy.md`.

**Luật soạn (như SK-160, áp ngưỡng Explorer):** `id:` giữ, khối mới để trống; `version` HEAD + 1 khi đổi đáp án, lựa chọn hay điều được hỏi; `text.vi:` không `**`; mỗi so sánh mới một dòng `> [CẦN KIỂM]`; tự chấm ghi `> K1–K16 (SK-161, <ngày>): …` dưới `## Ý chính`; lệnh miễn `> K<số>:` có lý do, pm nhận ở Quyết định. Sửa một lỗi dữ kiện thì grep cùng ý cả EN lẫn VI trong chủ đề (bài học lô 10).

**Pipeline riêng:** một lần build, một lượt simulator, một bản `run-vi.sh`, ghi ở Thảo luận ticket này.

## Ngoài phạm vi
- Explorer #4–#10 (lô E2, E3). Discoverer, Scientist.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi; thêm lời Na hay nút gợi ý cho Explorer.
- Nợ cũ không thuộc rubric (lệch khung, `image_small`, `topic_route_mismatch`) trừ khi rẻ và chạm chỗ đang sửa.
- Publish R2, production.

## Nhịp lô
1. pm chốt ngưỡng Explorer (bước 0) sau phản biện của S, T.
2. Dev "số trước" trên HEAD (chỉ lệnh đọc): `terms --group explorer` (mặc định và `--unbold group`), `validate --min-app-version 0.4.0 --key-points` (ba chủ đề và toàn kho; ghi số `key_point_picture` Explorer, A3 lô 11 đếm 33 ở Explorer), `ids`, **`images check` kèm thư mục `content/images/explorer/<chủ đề>` (dán số file đã kiểm)**, đo câu EN > 8 từ và từ EN mỗi màn; liệt kê `same_as` chéo trỏ vào ba chủ đề.
3. S, T tự chấm và sửa; dev pha A (A1 đo, A2 sau sửa, A3 trước TTS); pm quyết K14 từng từ sau A1.
4. Tester rubric vòng 1 → S, T sửa → tester vòng 2 (lưới). Designer làm ảnh nếu lựa chọn đổi, song song.
5. Dev `tts` EN + VI, `build`, `check-pack`, `check-bundle`. ios-dev sửa test, chạy test. Tester chơi trên iPhone 16.
6. pm nghiệm thu, commit một lần.

## Tiêu chí nghiệm thu

**Rubric**
- [ ] pm chốt bảng ngưỡng Explorer ở Quyết định (sau phản biện S, T) trước khi chấm.
- [ ] 19/19 bài có dòng tự chấm và `> Câu hỏi trục:`; `rubric_axis_question` = 0 ở ba chủ đề.
  - Tester chấm đủ K1–K16 **≥ 6 bài** trước TTS: mỗi chủ đề ≥ 2 bài (bài mở chủ đề và bài K14 máy cao nhất), **cộng mọi bài dựng lại**; bài còn lại soát K3, K5, K10, K12, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng rubric vòng 2 dạng lưới** (mỗi bài đã chấm một dòng × 16 cột, ô Đ/T, ô T có `file:dòng`, cuối có kết luận). Thiếu hàng, cột hay bảng theo bài thì pm không tick.

**Nội dung**
- [ ] Nghe và nhìn: tester đọc to (hoặc nghe clip EN) mọi gợi ý, giải thích của ≥ 6 bài đã chấm; mỗi câu ≤ 8 từ EN, nói điều thấy trong hình; 0 lựa chọn chỉ phân biệt được bằng chữ; 0 câu phủ định.
- [ ] G1–G5 và chữ cấm `_topic.md` (nếu có): tester grep cả ba chủ đề (chữ bé nghe, kể cả `alt`; trừ dòng `>`, `image.brief`, `note`, Ghi chú); 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
- [ ] Số liệu: 0 số đo có đơn vị trong chữ bé nghe; `fact` 0 chữ số, ≤ 8 từ EN.

**Máy kiểm**
- [ ] `content-cli terms` (`--group explorer`): không bài nào của lô có K14 máy > 2, trừ phần vượt chỉ gồm từ đời thường hay tên cụ thể pm nhận có lý do; bảng trước → sau ở Thảo luận, in cả `--unbold group`; không bài Explorer ngoài lô tăng K14 (hoặc pm nhận).
- [ ] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở ba chủ đề; `rubric_*` trước → sau ở Thảo luận; `age_words_en`, `hint_too_long`, `hint_names_position`, `fact_numbers` mới = 0 **trước TTS**; mọi lệnh miễn có lý do và pm đã nhận.
- [ ] **Dev A3 ghi bảng dòng đỏ lần đầu** theo cột (lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp.
- [ ] Dev ghi ký tự EN, VI dài nhất của ô Học và thời lượng ước giọng đầu trang dài nhất (≤ 12 giây) sau mỗi vòng sửa chữ, trước TTS.
- [ ] Không `id:` cũ bị đổi hay xoá ngoài khối bỏ có lý do; `version` HEAD + 1; dev in bảng khối đổi `version` **đếm bằng grep**.

**Ảnh**
- [ ] `images check` **kèm thư mục JSON ảnh** của ba chủ đề, dán số file đã kiểm: lệch khung, `image_small` không tăng; `twice_in_run` 0 (Explorer: ảnh hiện ba lần trở lên); `option_and_card` 0. Ảnh mới (nếu có) chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E, có credit, không AI, trang gốc đã mở hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`. Không khoá mồ côi, không con trỏ chết (kể cả chủ đề khác trỏ vào).

**TTS và build**
- [ ] **Một bản `run-vi.sh` cho lô:** người khởi động dán vào Thảo luận (1) `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ngay sau khi khởi động; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick.
- [ ] `tts` EN + VI, `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0. Số clip mới EN/VI, thời gian TTS VI, cờ ASR ở Thảo luận; pm cộng cờ vào `cho-duy.md` mục 8 (danh sách Explorer cũ `vi-asr-flags-explorer.md` thay phần đã sinh lại).

**Test iOS**
- [ ] Test xanh: `KeyPointPicturesTests` (dòng của ba chủ đề), `ContentPackTests`, `InfoPlistTests`, UI test Explorer chạm ba chủ đề (`SK084ExplorerHintUITests` và test grep được theo slug, khoá), `SK116ArrangeLabelsUITests` nếu có bảng Explorer. iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô và mở Chơi cả 19 bài; ghi swap trước/sau.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-161`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.
- [ ] pm cập nhật SK-125 (Explorer 19/64), `autopilot.md`, `progress-<ngày>.md`, chép ngưỡng Explorer vào `learning-philosophy.md` mục 6; mở ticket lô E2.

## Phụ thuộc
- SK-160 commit trước (SK-125 giai đoạn 2 phần viết lại xong 164/164; gói mới nhất `a11dcdffb83d`).
- Máy đếm K14 đã đọc `order` Explorer (SK-128, SK-150); dev xác nhận ở số trước.
- TTS chạy tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay test.
- Không chặn và không bị chặn bởi việc Duy thử bản Explorer trên máy thật (`cho-duy.md` mục 7); bản Duy đang cầm là gói cũ.

## Quyết định đã ghi
- (pm 10/12) **Soi Explorer chia 3 lô theo `order`: E1 #1–#3 (19), E2 #4–#6 (20), E3 #7–#10 (25).** Lý do: K14 "đã học" đi theo thứ tự học nên lô phải đi từ #1; mỗi lô 19–25 bài vì phần lớn sửa tại chỗ (SK-125); lô đầu gồm ba chủ đề cùng mạch sinh vật.
- (pm 10/12) **Ngưỡng Explorer** như bảng trên (bản pm, chờ phản biện S, T). Lý do: rubric 1.1 chỉ ghi K14 cho Explorer; các ngưỡng còn lại lấy từ TEMPLATE (câu ≤ 8 từ, ≤ 15 từ mỗi màn, giọng đầu ≤ 12 giây, `fact`, Luật soạn câu Explorer) và mục 3.1 (bé nghe và nhìn, một việc một lúc).
- (pm 10/12) **Tester chấm đủ ≥ 6 bài** (mỗi chủ đề ≥ 2) cộng mọi bài dựng lại. Lý do: ba chủ đề, ngưỡng mới áp lần đầu.

## Câu hỏi còn mở
- (→ content-editor S, T) Phản biện bảng ngưỡng Explorer, nhất là K5 (câu hỏi dẫn ở nhãn hay câu chính khi ô có `fact`) và K8, K9 (ý chính ≤ 2 câu × 8 từ có vừa với Tổng kết Explorer hiện có không).
- (→ dev) `terms` có cờ `--group explorer` chưa, hay dùng `--group` mặc định theo đường dẫn? `validate` có khoá `age_words_en` riêng cho Explorer (8) chưa?

## Thảo luận
