# SK-161 · Lô E1 Explorer: soi #1 *Gọi tên và nhóm động vật*, #2 *Sinh vật sống ở đâu?*, #3 *Chuỗi thức ăn* theo rubric K1–K16 ngưỡng Explorer (SK-125 giai đoạn 2, bước soi Explorer, lô 1/3)

Trạng thái: done (pm nghiệm thu 10/12, 24/26 ô; ô commit chờ hash, ô T1–T5 + P3 chuyển SK-162 bước 0; xem `### pm nghiệm thu (10/12)`) · commit: `59ad5cc` · Ngày: 2026-12-10 · Phụ trách: pm (ngưỡng Explorer, bước 0) → dev pha 0 (máy đo Explorer) ∥ content-editor (S: #1, 8 bài; T: #2 + #3, 11 bài) → designer (ảnh nếu lựa chọn đổi) → dev (pipeline) → ios-dev (test) · Tester: tester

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
| E2 | [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md) (mở 10/12) | #4 *Những nơi sống trên Trái Đất* (8), #5 *Thời tiết và các mùa* (6), #6 *Cơ thể của em* (6) | 20 | Tiếp thứ tự học; #6 có ngoại lệ chủ đề cơ thể người (TEMPLATE). |
| E3 | mở sau E2 | #7 *Cây quanh em* (7), #8 *Lớn lên* (6), #9 *Núi, sông và biển* (6), #10 *Bầu trời ngày và đêm* (6) | 25 | #9, #10 ở mức "thấy", dự kiến nhẹ nhất. |
Tổng 64 bài. Mỗi lô một ticket, một lần build, một lượt simulator, một bản `run-vi.sh`.

## Ngưỡng Explorer (**bản chốt pm 10/12**, sau phản biện S, T và số trước của dev; áp cho lô E1, chép vào `learning-philosophy.md` mục 6 khi E1 nghiệm thu, chỉnh nếu E1 thấy vướng; lý do từng dòng ở Thảo luận `### pm chốt ngưỡng Explorer (10/12)`)
Rubric 1.1 giữ nguyên mã, cách chấm, tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14) và bốn bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại). Thước chung: **bé 5–7 tuổi nghe một lần, nhìn hình là hiểu**; chỗ nào đúng TEMPLATE mà không cản bé hiểu thì không bắt sửa. Khi ngưỡng và TEMPLATE khác nhau, bảng ghi rõ theo bên nào.

Hai định nghĩa riêng của Explorer:
- **Tên thấy được**: tên một con vật, cây, vật cụ thể, hoặc một bộ phận nhìn thấy ngoài cơ thể (fur, feathers, scales, fins, shell, beak, wings, trunk, tail, stem, roots, bark), **được nói lúc hình của chính nó đang hiện** (nhãn lựa chọn, thẻ, ô có ảnh vật đó, hoặc câu chính của ô có ảnh cho thấy bộ phận đó). Danh sách máy: `tools/content-cli/data/explorer-picture-names-en.txt` (dev pha 0; pm duyệt từng từ). **Không** là tên thấy được: tên nhóm (mammal, reptile, amphibian, insect, arthropod, mollusc, pets, farm animal), quá trình, quan hệ (food chain, arrow, role, graze, hunt), nơi sống chung (habitat, microhabitat), bộ phận không thấy (gills, backbone, brain, heart).
- **Thuật ngữ khái niệm**: thuật ngữ mới theo luật đếm 1.1 trừ tên thấy được và trừ chữ thường (`common-words-en.txt`).

| Mã | Explorer (chốt) | Đo / kiểm |
| --- | --- | --- |
| K1 | Ô đầu: ảnh là con vật, vật bé thấy hằng ngày; câu chính không là định nghĩa giải nghĩa một thuật ngữ ("A habitat is the place where…"). Thuật ngữ mới trong câu chính ô đầu được, nếu K3 đạt. | Máy `rubric_lead_sentence` (dev pha 0 mở cho Explorer); chỗ đạt nhờ K3 thì im bằng dòng `> K1, K3: <khoá ảnh> cho thấy <dấu hiệu>`; tester mở `image.brief` kiểm. |
| K2 | Mỗi ô một ý; ví dụ (nếu app đọc) minh hoạ đúng ý đó. `fact` là điều thú vị cùng con vật của ô (TEMPLATE `fact` luật 2, 4), không tính là ý thứ hai, kể cả khi mang ý ví dụ cho Quiz theo ngoại lệ luật 4. | Người chấm. |
| K3 | Thuật ngữ mới đạt khi (a) ảnh của ô cho thấy dấu hiệu và câu chính nói dấu hiệu đó trong cùng câu hoặc câu liền sau, **hoặc** (b) tên ô là phần tả (mẫu `gn/02:128` "Hair or fur") và tên nhóm ở câu chính. Tên ô được là tên nhóm khi (a) đạt. `image.brief` của ô ghi dấu hiệu thấy được. Tên thấy được luôn đi cùng hình của chính nó. | Người chấm; tester mở `image.brief`. |
| K4 | Chỉ áp cho ý bé không thấy trong hình (bên trong cơ thể, rất nhỏ, rất xa, rất lâu). Ý thấy được thì hình là đủ. So sánh mới có `> [CẦN KIỂM]`. | Người chấm. |
| K5 | Dòng `> Câu hỏi trục: <EN> · <VI>` dưới `## Học`; ô cuối trả lời, hoặc các ô cùng trả lời (bài kể các nhóm) mà không ô nào lạc trục. Các ô đi theo một trật tự bé theo được: **mạch kể** (cùng một con vật, một chuỗi, từ nối Then/But/So) **hoặc khuôn song song** (các ô cùng một khuôn câu: "Birds have…" / "Reptiles have…"). **Không bắt câu hỏi dẫn** ở nhãn hay câu chính; không dùng `prompt` của `explore_groups` (app Explorer không đọc, không hiện, xem Thảo luận). | Máy `rubric_axis_question` (dev pha 0); trật tự ô: người chấm. |
| K6 | Câu EN ≤ 8 từ (máy `max_words_en`, theo TEMPLATE; **bỏ "soạn nhắm ≤ 6"**). Một mệnh đề mỗi câu: một động từ với danh sách ≤ 3 danh từ là một mệnh đề; hai vị ngữ nối "and/but" là hai câu. `prompt` tối đa hai câu: một dữ kiện + một câu hỏi. Màn Học: câu chính + `fact` ≤ 15 từ EN (**không tính tên ô**, TEMPLATE `fact` luật 8); giọng đầu trang (tên ô + câu chính + `fact`) ≤ 12 giây. Màn Khởi động, Quiz: `prompt` + `instruction` + `statement` ≤ 15 từ (TEMPLATE luật 3). VI: không trần âm tiết riêng; câu viết để nghe, giọng đầu trang VI ≤ 12 giây. | Máy `age_words_en`, `hint_too_long`, `fact_words_en`; script đo của dev (`tools/content-cli/scripts/`, pha 0) cho màn và giây. |
| K7 | Như Discoverer: VI là lời kể cho bé nghe, không dịch sát; không từ Hán Việt dài trước khi tả. | Người chấm. |
| K8, K9 | Ý chính ≤ 2 câu, mỗi câu ≤ 8 từ; ≤ 1 thuật ngữ khái niệm mỗi ý, đứng sau phần tả; ghép được ảnh Tổng kết. | Máy `rubric_key_point_name` (pha 0), `--key-points` 0 `key_point_picture`. |
| K10 | Mỗi câu Khởi động, Quiz có dòng `> dựa trên ô <nhãn>` (Khởi động: `> ôn bài <slug>, ô <nhãn>`). **Điều cần để chọn** (dấu hiệu, nhóm, chỗ sống, thức ăn) đã nói ở ô Học hoặc thấy rõ trong hình ô đó. **Tên loài của lựa chọn đúng** chỉ cần đã gặp ở ô Học, ở thẻ Chơi của bài, hoặc ở bài trước; không cần nằm trong lời đọc của ô. | Máy `rubric_basis_missing` (pha 0); nội dung: người chấm. |
| K11 | Như rubric, cộng: ba hình khác nhau rõ (khác loài, khác dáng, không hai con gần giống); đáp án quyết định bằng dấu hiệu bé đã học, không bằng tên hay đếm quá ba. **Phủ định**: `prompt`, `statement`, `instruction` và nhãn lựa chọn không có not/no/never/none/cannot · không/chưa/chẳng, **trừ** khi cụm phủ định chính là nhãn một nhóm Học hay giỏ Chơi của bài (vd "Never alive" `sv/03:158`), ghi `> K11:`. `feedback`, giải thích dạng đối chiếu "X, not Y" được (TEMPLATE mục Phản hồi). `true_false` giữ luật 5 TEMPLATE (0 phủ định). | Grep ở tiêu chí; người chấm. |
| K12 | Gợi ý trỏ bé nhìn dấu hiệu thấy trong hình; được nhắc dấu hiệu của câu chính, không chép nguyên câu, không nói tên đáp án hay nhóm của đáp án. Ý không thấy được (thứ tự, nhân quả) thì nhắc thứ bé đã nghe ("Start with the plant.") hoặc tên ô bé đã nghe (TEMPLATE, main session 12/11; ưu tiên tên vật trong ảnh ô, như "the egret in the field"). Trượt: gợi ý là câu hỏi chép hay diễn lại `prompt`; câu có/không quyết định đáp án (SK-047); nhắc đáp án ("Remember: a buffalo is a mammal."). "Remember the X picture" với X là tên ô bé đã nghe **không bắt sửa**; đổi khi đang sửa câu đó. | Grep ở tiêu chí; người chấm. |
| K13 | Một câu lý do ≤ 8 từ; lý do được là dấu hiệu thấy được ("A gecko has dry, scaly skin."), không bắt so/because. "Yes!", "This is true." · "This is false." là câu riêng, không tính vào 8 từ. `explanation_wrong`: `single_choice` "The answer is …" + một câu lý do; `true_false` "This is true/false." + một câu lý do; `order_sequence` "The order is …" được thay lý do bằng một câu quan hệ ("A chick comes out of an egg."). Trượt: lý do chỉ nhắc lại kết luận ("It is a bird."), hoặc là phủ định/chép câu hỏi ("A stone was never alive."). Thẻ ôn: `explanation_correct` câu `true_false` đáp án Sai đứng một mình (TEMPLATE SK-047). | Người chấm. |
| K14 | **≤ 2 thuật ngữ khái niệm** cả bài (luật đếm 1.1; "đã học" theo `order` Explorer). Tên thấy được không tính nhưng phải đạt K3. Core Explorer 2–3 của TEMPLATE giữ nguyên (core được là tên thấy được hay chữ thường). | Máy `content-cli terms --group explorer` (mặc định) sau khi dev pha 0 thêm hai danh sách; `--unbold group` in để pm soi, không làm cổng. |
| K15 | Áp cho chữ bé nghe và thấy: câu chính một sự kiện; `fact` một câu một ý. Ô có `fact`: `examples` không đọc, không in, **không tính**. Ô không `fact`: ≤ 3 ví dụ (ví dụ Việt Nam theo G5 không tính). | Người chấm. |
| K16 | Không số đo có đơn vị (độ dài, khối lượng, nhiệt độ, tốc độ, %); "one day", "every day", ban đêm, mùa là mốc quen, không tính. Số đếm ≤ 10, viết bằng chữ; ảnh minh hoạ đếm được số đó (designer chọn ảnh đếm được; không đếm được thì đổi chữ). Số đếm mới cần `> [CẦN KIỂM]` (vd cua "ten legs" có tính càng). | Máy `fact_numbers`, `rubric_number_density` (pha 0); grep đơn vị ở tiêu chí. |

## Phạm vi
**Bước 0 (pm, trước khi content-editor chấm):** xong 10/12: S, T phản biện, dev số trước, pm chốt bảng ngưỡng trên (Thảo luận `### pm chốt ngưỡng Explorer (10/12)`).

**Dev pha 0 (song song với S, T chấm; xong trước A1):** mở máy đo Explorer để các tiêu chí "= 0" không đạt giả. Mục việc ở Thảo luận `### pm chốt ngưỡng Explorer (10/12)` › "Việc dev pha 0".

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
1. pm chốt ngưỡng Explorer (bước 0) sau phản biện của S, T. **Xong 10/12.**
1b. Dev pha 0 (song song bước 3): hai danh sách từ, mở rubric Explorer trong `rubric.ts`, `rubric_basis_missing`, script đo màn; chạy lại `terms`, `validate` toàn Explorer làm **mốc "trước" mới** (số trước 10/12 ở mục 2 giữ để đối chiếu).
2. Dev "số trước" trên HEAD (xong 10/12) (chỉ lệnh đọc): `terms --group explorer` (mặc định và `--unbold group`), `validate --min-app-version 0.4.0 --key-points` (ba chủ đề và toàn kho; ghi số `key_point_picture` Explorer, A3 lô 11 đếm 33 ở Explorer), `ids`, **`images check` kèm thư mục `content/images/explorer/<chủ đề>` (dán số file đã kiểm)**, đo câu EN > 8 từ và từ EN mỗi màn; liệt kê `same_as` chéo trỏ vào ba chủ đề.
3. S, T tự chấm và sửa; dev pha A (A1 đo, A2 sau sửa, A3 trước TTS); pm quyết K14 từng từ sau A1.
4. Tester rubric vòng 1 → S, T sửa → tester vòng 2 (lưới). Designer làm ảnh nếu lựa chọn đổi, song song.
5. Dev `tts` EN + VI, `build`, `check-pack`, `check-bundle`. ios-dev sửa test, chạy test. Tester chơi trên iPhone 16.
6. pm nghiệm thu, commit một lần.

## Tiêu chí nghiệm thu

**Rubric**
Ký hiệu lệnh: `E1=content/explorer/{goi-ten-va-nhom-dong-vat,sinh-vat-song-o-dau,chuoi-thuc-an}`; mọi lệnh máy chạy **sau dev pha 0** (trước pha 0 các mã rubric Explorer không chạy, số 0 là giả).
- [x] pm chốt bảng ngưỡng Explorer ở Quyết định (sau phản biện S, T) trước khi chấm. (pm 10/12)
- [x] Dev pha 0 xong và tester kiểm (mục "Việc dev pha 0", tiêu chí xong ở đó) trước A1. (pm 10/12: D0.1–D0.7 xong ở `### dev pha 0`, lượt 2 tách `explorer-common-words-en.txt`; `typecheck` sạch, `terms`/`rubric`/`measure-explorer` 104/104. **Tester không có mục review diff `tools/content-cli` riêng**; pm nhận thay thế bằng kiểm hành vi: tester chạy lại máy ba vòng, số khớp dev (axis 19 → 0, basis 162 → 0, K14 lô 0/19), Discoverer/Scientist K14 0 bài đổi (dev A2, A3). Xem Quyết định.)
- [x] 19/19 bài có dòng tự chấm và `> Câu hỏi trục:`: `grep -L '^> Câu hỏi trục:' $E1/[0-9]*.md` rỗng; `validate` `rubric_axis_question` = 0 ở ba chủ đề. (pm grep 10/12: `^> Câu hỏi trục:` + `^> K1–K16 (SK-161` = 38 dòng ở 19/19 file, mỗi file 2; axis 19 → 0 từ dev A, A3 "0 mã rubric".)
- [x] K10: `rubric_basis_missing` = 0 ở ba chủ đề; đối chiếu tay mỗi file `grep -cE '^### (w|q)[0-9]+' f` = `grep -cE '^> (dựa trên ô|ôn bài) ' f`. (162 → 4 (A) → 0 (A2, A3); pm grep 10/12: 162 khối = 162 dòng, khớp 19/19 file.)
- [x] K1: `rubric_lead_sentence` = 0 ở ba chủ đề; mỗi dòng `> K1, K3:` có khoá ảnh và dấu hiệu, tester mở `image.brief` khoá đó (`grep -n '^> K1, K3:' $E1/*.md`). (2 → 2 (A, dòng miễn sai khối) → 0 (A2, A3), 2 dòng miễn gn/02 `explore_fur`, gn/07 `explore_backbone` nằm trong khối ô đầu; tester vòng 2, 3 cột K1, K3 Đ 19/19.)
- [x] K8, K16: `rubric_key_point_name`, `rubric_number_density` = 0 ở ba chủ đề (hoặc có `> K8:` / `> K16:` pm đã nhận). (0 từ mốc pha 0 tới A3; không dòng miễn K8, K16.)
  - Tester chấm đủ K1–K16 **≥ 6 bài** trước TTS: mỗi chủ đề ≥ 2 bài (bài mở chủ đề và bài K14 máy cao nhất), **cộng mọi bài dựng lại**; bài còn lại soát K3, K5, K10, K12, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng rubric vòng 2 dạng lưới** (mỗi bài đã chấm một dòng × 16 cột, ô Đ/T, ô T có `file:dòng`, cuối có kết luận). Thiếu hàng, cột hay bảng theo bài thì pm không tick.
  - (pm 10/12: tester chấm đủ **19/19 bài** cả ba vòng; lưới vòng 2 và vòng 3 đủ 19 hàng × 16 cột, ô T có `file:dòng`, có kết luận; vòng 3 ĐẠT, 0 T ở tiêu chí nặng; N1, N2 nhẹ phiên chính sửa trước A3.)

**Nội dung**
- [x] (pm 10/12: A2, A3 câu EN > 8 từ = 0; tester vòng 1–3 chấm K12, K13 từng câu; lựa chọn phân biệt bằng hình: vòng 2 bắt M2 gn/02 q5 dơi vs cò, vòng 3 đạt thỏ vs cò.) Nghe và nhìn: tester đọc to (hoặc nghe clip EN) mọi gợi ý, giải thích của ≥ 6 bài đã chấm; mỗi câu ≤ 8 từ EN (không tính "Yes!", "This is true/false."); gợi ý theo K12, giải thích theo K13; 0 lựa chọn chỉ phân biệt được bằng chữ (che `label`, đọc `image.brief` cạnh nhau).
- [x] (pm grep 10/12: 1 dòng `sv/03:358` "Which one was never alive?", có `> K11:` `sv/03:36`; `sv/01` q4 "non-living" không khớp grep, vẫn có `> K11:` `sv/01:34` (M6); `true_false` 0.) Phủ định (K11): `grep -nE '^(prompt|statement|instruction)\.en:.*\b(not|no|never|none|nothing|cannot|can.t|isn.t|doesn.t|don.t|aren.t)\b' $E1/*.md` chỉ còn dòng có `> K11:` trỏ nhãn nhóm Học/giỏ Chơi của bài; `true_false` 0 dòng. `feedback`, giải thích "X, not Y" không tính.
- [x] (58 → 4 (A) → 0 (A2); pm grep 10/12 cả hai mẫu: 0 dòng; tester vòng 1 L5 (7 dòng) và vòng 2 M5 đã sửa; "Remember the X picture" chỉ còn khi X không là tên đáp án.) Gợi ý (K12): tester in `grep -nE '^hint\.en:.*\?\s*$' $E1/*.md` (hiện ước 58) và `grep -nE '^hint\.en:' $E1/*.md | grep -iE 'remember: |is (it|a|an) '`; mỗi dòng xếp đạt/trượt theo K12; 0 dòng trượt (chép `prompt`, có/không quyết định đáp án, nhắc đáp án).
- [x] (**pm kiểm thay tester 10/12**, tester không có mục grep này: ba `_topic.md` không có bảng chữ cấm, chỉ có dòng "không dùng" ở bảng Tên gọi; grep chữ bé nghe ra **3 chỗ lệch nhẹ có từ HEAD**: `gn/04:448` "Frog eggs hatch into tadpoles.", `gn/04:467` "Chicks hatch out." (`gn/_topic.md:249`: không dùng "hatch" trong câu cho bé), `ct/04:388` VI "sâu bọ" (`sv/_topic.md:223`, `ct/_topic.md:183`); pm nhận, sửa kèm lượt TTS lô E2 (SK-162). Ví dụ Việt Nam: chỉ thẻ Thưởng voọc `gn/01:638–641` (một thẻ sưu tầm con vật, đạt G5); 0 ô, câu chỉ có ví dụ Việt Nam.) G1–G5 và chữ cấm `_topic.md` (nếu có): tester grep cả ba chủ đề (chữ bé nghe, kể cả `alt`; trừ dòng `>`, `image.brief`, `note`, Ghi chú); 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
- [x] (pm grep 10/12: 0 dòng; `fact_numbers`, `fact_words_en` 0 từ mốc tới A3.) Số liệu (K16): `grep -nE '^[a-z_.0-9]+\.(en|vi):.*([0-9]|\b(mm|cm|km|kg|metres?|meters?|kilograms?|degrees?|percent|tons?|mét|ki-lô|lít|độ C|phần trăm|tấn)\b)' $E1/*.md` 0 dòng; `fact_numbers` = 0 (`fact`: 0 chữ số 0–9, tối đa một số viết bằng chữ ≤ 10, không đơn vị); `fact_words_en` = 0.

**Máy kiểm**
- [x] K14: `content-cli terms --group explorer` (mặc định, **sau pha 0** có `explorer-picture-names-en.txt` và `common-words-en.txt` bổ sung): 19/19 bài của lô ≤ 2, trừ dòng pm nhận ở Quyết định (bài, từ, lý do). Bảng trước (mốc pha 0) → sau ở Thảo luận, in cả `--unbold group` để pm soi từ khái niệm lọt; không bài Explorer ngoài lô (#4–#10) tăng K14 mặc định so với mốc pha 0 (hoặc pm nhận). Mọi từ thêm vào hai danh sách có pm duyệt ở Thảo luận. (pm 10/12: mốc pha 0 lô vượt 1 (gn/06 = 4) → A3 **0/19** (gn 1·1·1·2·0·2·2·2, sv 2·0·0·1·0·1·0, ct 2·2·1·0; tay gn/01 = 2 vì máy bỏ qua `wild`); `--unbold group` tham khảo gn/04 4, gn/07 3. Ngoài lô tăng 2 bài, **pm nhận**: `co-the-cua-em/03` 1 → 3 (nợ SK-162), `noi-song-tren-trai-dat/05` 1 → 2 (trong trần); ngoài lô vượt 12 → 13. Discoverer/Scientist 0 bài đổi. Danh sách: 41 tên + 19 từ thường Explorer-only + `eater`, pm duyệt ở `### pm chốt ngưỡng Explorer` và `### phiên chính sau dev pha 0`.)
- [x] K14, K3 cho tên thấy được: tester chọn ≥ 10 từ trong danh sách mà bài lô dùng (ưu tiên bài K14 máy cao nhất ở mốc 10/12: gn/08, gn/02, gn/06, gn/07, gn/01), kiểm chỗ từ đó xuất hiện lần đầu trong bài có hình của chính nó (khoá ảnh ghi ở Thảo luận). (tester vòng 1: 10 từ, 6/10 đạt (L6 owl, buffalo, grasshopper, mouse đạt; mudskipper, starfish, millipedes, hearts trượt; egret, sparrow nhẹ) → vòng 2 L6 "đã sửa" (viết lại thành tên chung, gn/08 bỏ hearts/brain, ct/04 "Birds" khớp ảnh chim ăn thóc); L8 lựa chọn có ảnh riêng là đạt.)
- [x] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở ba chủ đề; `rubric_*` trước (mốc pha 0) → sau ở Thảo luận; `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `fact_words_en` ở ba chủ đề = 0 **trước TTS**; mọi lệnh miễn (`> K1, K3:`, `> K8:`, `> K11:`, `> K16:`) có lý do và pm đã nhận. (A3: toàn kho 0 lỗi, 977 cảnh báo (mốc pha 0 1 172); ba chủ đề 55 → 31 cảnh báo, chỉ `md_needs_check` 22, `topic_play_*` 9 (nợ nhận); `key_point_picture` 9 → 0; bảng mã pha 0 → A → A2 ở Thảo luận. Lệnh miễn 4, pm nhận ở Quyết định: `> K1, K3:` gn/02, gn/07; `> K11:` sv/03, sv/01.)
- [x] K6 màn và giây (script dev pha 0, lệnh dán ở Thảo luận): 0 ô Học có câu chính + `fact` > 15 từ EN; 0 màn Khởi động/Quiz có `prompt` + `instruction` + `statement` > 15 từ EN; giọng đầu trang ước (tên ô + câu chính + `fact`) ≤ 12 giây cả EN lẫn VI. Đo sau mỗi vòng sửa chữ và trước TTS (gộp với dòng ký tự dài nhất dưới đây). (`measure-explorer`: A 0 → A2 1 (`sv/06:163` 16 từ, M7) → tester vòng 3, A3 **0**; ô dài nhất 15 từ `ct/01:164`, màn 11 từ; giọng EN 8,8 s, VI 8,5 s.)
- [x] **Dev A3 ghi bảng dòng đỏ lần đầu** theo cột (lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp. (Dev lập bảng theo cột ở pha A (11 dòng) và A2 (4 dòng); **A3 không lập bảng**; pm gộp bảng đủ ở `### pm nghiệm thu (10/12)`.)
- [x] Dev ghi ký tự EN, VI dài nhất của ô Học và thời lượng ước giọng đầu trang dài nhất (≤ 12 giây) sau mỗi vòng sửa chữ, trước TTS. (số trước, pha 0, A, A2, A3: EN 51, VI 61; EN 8,8 s, VI 8,5 s.)
- [x] Không `id:` cũ bị đổi hay xoá ngoài khối bỏ có lý do; `version` HEAD + 1; dev in bảng khối đổi `version` **đếm bằng grep**. (`ids` 0 trống; 3 id bỏ có lý do: `farm_animal`, `omnivore`, `arthropod`; 1 id mới `chick`. `version`: A3 19 khối, đều +1; pm grep `^version: 2` 10/12 = **19** ở 12 file, khớp.)

**Ảnh**
- [x] (A3: **19 file chọn ảnh** · lệch khung 2 → **0** · `image_small` 0 · `twice_in_run` 4 → **0** · `option_and_card` 9 → **0** · `places_in_lesson` 34 → **29**; 64 file Explorer exit 0, 0 con trỏ chết, khoá bỏ đã gỡ khỏi JSON sau grep `same_as` (designer vòng 1–3); khoá bị mượn (`gn/01` `w1`, `gn/02` `q6`, `tray_hat`, `q5_bat`) giữ. Ảnh ngoài mới: 6 Commons (CC BY 2.0/4.0, giấy phép qua API Commons) + 1 StockSnap CC0 "Water Horizon" **chưa mở trang gốc** → `cho-duy.md` mục 8; 1 hình giấy cắt `q5_stone`, 2 hình ghép 2:1. Không AI.) `images check` **kèm thư mục JSON ảnh** của ba chủ đề, dán số file đã kiểm (≥ 19): `twice_in_run` 4 → **0** (Explorer: ảnh hiện ba lần trở lên); `option_and_card` 9 → **0**; `places_in_lesson` 34 → **không tăng**; lệch khung 2 → không tăng; `image_small` 0 → 0. Ảnh mới (nếu có) chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E, có credit, không AI, trang gốc đã mở hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`. Không khoá mồ côi, không con trỏ chết (kể cả chủ đề khác trỏ vào).

**TTS và build**
- [x] **Một bản `run-vi.sh` cho lô:** người khởi động dán vào Thảo luận (1) `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ngay sau khi khởi động; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick. (Đủ ba, đúng thứ tự, cuối mục `### ios-dev 10/12`: `pgrep` rỗng → "TTS VI: dev, bắt đầu 20:01, PID 43479" → "VIDONE 21:38"; A3 nhắc lại cùng PID, giờ.)
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0. Số clip mới EN/VI, thời gian TTS VI, cờ ASR ở Thảo luận; pm cộng cờ vào `cho-duy.md` mục 8 (danh sách Explorer cũ `vi-asr-flags-explorer.md` thay phần đã sinh lại). (A3: sáu bước exit 0, ALLDONE 23:00; EN 303 clip mới, VI 300 + 1 (#14 "Cô-xta Ri-ca"); VI gn 2 125 s, sv 1 691 s, ct 1 840 s; cờ tổng chủ đề gn 65, sv 31, ct 12, #14 63 → `cho-duy.md` mục 8 (10/12). Thiếu: số clip **mới** còn cờ và hash gói mới A3 không ghi; xem nghiệm thu.)

**Test iOS**
- [x] (tester simulator: iPhone 16, 138/138 pass; `SK161ExplorerE1UITests` 3/3 (gn/06 tới Thưởng, mở Chơi 19 bài); swap trước 830 MB, **sau không ghi**.) Test xanh: `KeyPointPicturesTests` (dòng của ba chủ đề), `ContentPackTests`, `InfoPlistTests`, UI test Explorer chạm ba chủ đề (`SK084ExplorerHintUITests` và test grep được theo slug, khoá), `SK116ArrangeLabelsUITests` nếu có bảng Explorer. iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô và mở Chơi cả 19 bài; ghi swap trước/sau.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9. (5 cái mới, `cho-duy.md` mục 9 dòng "lô E1"; dòng cờ ba chủ đề 113 → 120.)
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-161`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (commit: `59ad5cc`; phiên chính tick sau khi commit.)
- [x] pm cập nhật SK-125 (Explorer 19/64), `autopilot.md`, `progress-<ngày>.md`, chép ngưỡng Explorer vào `learning-philosophy.md` mục 6 (đề xuất P1–P3 ở Thảo luận `### pm chốt ngưỡng Explorer (10/12)`); mở ticket lô E2. (pm 10/12: P1, P2 chép, mục 6.6 mới; SK-125, `autopilot.md`, `progress-2026-12-10.md`, `cho-duy.md`; mở [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md).)
- [ ] content-editor chép đề xuất T1–T5 vào `content/TEMPLATE.md` (cùng commit); pm sửa P3 `syllabus-progression.md:286`, `:289`. (Chưa làm; chuyển **SK-162 bước 0**, xong trước khi U, V chấm. Lý do: TEMPLATE là vùng content-editor, lượt nghiệm thu này pm chỉ sửa `docs/`.)

## Phụ thuộc
- SK-160 commit trước (SK-125 giai đoạn 2 phần viết lại xong 164/164; gói mới nhất `a11dcdffb83d`).
- Máy đếm K14 đã đọc `order` Explorer (SK-128, SK-150); dev xác nhận ở số trước.
- TTS chạy tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay test.
- Không chặn và không bị chặn bởi việc Duy thử bản Explorer trên máy thật (`cho-duy.md` mục 7); bản Duy đang cầm là gói cũ.

## Quyết định đã ghi
- (pm 10/12) **Soi Explorer chia 3 lô theo `order`: E1 #1–#3 (19), E2 #4–#6 (20), E3 #7–#10 (25).** Lý do: K14 "đã học" đi theo thứ tự học nên lô phải đi từ #1; mỗi lô 19–25 bài vì phần lớn sửa tại chỗ (SK-125); lô đầu gồm ba chủ đề cùng mạch sinh vật.
- (pm 10/12) **Ngưỡng Explorer: bản chốt** như bảng trên (thay bản pm sáng 10/12). Lý do chung: rubric 1.1 chỉ ghi K14 cho Explorer; các ngưỡng lấy từ TEMPLATE (luật đã chạy trên app) và mục 3.1; chỗ phản biện S, T và số dev cho thấy bản đầu làm trượt hàng loạt mà bé không hiểu thêm (479 câu 7–8 từ, 43 ô nếu tính tên ô, cả #1 trượt K1) thì nới về TEMPLATE. Lý do từng câu ở Thảo luận `### pm chốt ngưỡng Explorer (10/12)`.
- (pm 10/12) **K14 Explorer đếm thuật ngữ khái niệm; tên thấy được (vật, bộ phận ngoài có hình ngay lúc nói) không tính, qua danh sách máy `explorer-picture-names-en.txt`; chữ thường máy đếm sai vào `common-words-en.txt`.** Lý do: Explorer học "chỉ mặt gọi tên" (mục 3.1), tên có hình là thứ bé hiểu ngay khi nhìn; tên nhóm, quá trình, quan hệ mới là chỗ bé 5–7 cần giải thích nên giữ trần 2. Ước theo bảng dev: lô còn **1 bài vượt thật** (gn/06: herbivore, carnivore, omnivore, insects), đúng chỗ cản hiểu. Không chọn "nâng #1 lên ≤ 3" (vẫn để lọt ba tên nhóm một bài) hay "miễn tên nhóm là khái niệm bài dạy" (bỏ trần đúng chỗ khó nhất). Không chọn miễn từng bài bằng dòng `>`: `rubric_term_ceiling` không đọc dòng miễn, và danh sách cho số máy đúng luật ở cả E2, E3.
- (pm 10/12) **Tester chấm đủ ≥ 6 bài** (mỗi chủ đề ≥ 2) cộng mọi bài dựng lại. Lý do: ba chủ đề, ngưỡng mới áp lần đầu.
- (pm 10/12) **Dev pha 0 trước A1, S, T chấm song song.** Lý do: S, T chấm bằng người theo bảng chốt, không cần máy; máy cần có trước A1 để số "= 0" không đạt giả và để K14 đo đúng luật.
- (pm 10/12) **Nợ `topic_play_variety`/`topic_play_repeat` của `sv` (1 dạng Chơi) và `ct` (2 dạng): nhận, ngoài phạm vi, không tăng.** Lý do: ticket không đổi dạng Chơi; ghi nợ ở SK-125 để xét sau E3.
- (pm nghiệm thu 10/12, gom các quyết định trong lô; lý do chi tiết ở mục Thảo luận ghi kèm)
  - **K14 Explorer ≤ 2 chỉ đếm thuật ngữ khái niệm; tên thấy được không đếm** (tên vật, cây, bộ phận ngoài, nói lúc hình của chính nó đang hiện; máy `explorer-picture-names-en.txt`, 41 mục). Bộ phận không thấy (hearts, brain, gills, backbone) và tên nhóm vẫn đếm (phiên chính sau tester vòng 1). Lý do: Explorer học "chỉ mặt gọi tên"; tên có hình bé hiểu khi nhìn, tên nhóm và quá trình mới cần giải thích.
  - **"wild animal(s)" tính** (gn/01 = 2: pets, wild animals; máy bỏ qua vì `wild` ở `non-concept-words-en.txt`, tester kiểm tay; không sửa danh sách vì Discoverer cần). **"farm animals" không tính** (cụm hai chữ thường tả nơi con vật sống, bài không dạy như khái niệm; không bắt sửa `gn/01:190`, `gn/02:71`, `ct/01:30`, `:211`).
  - **Câu EN ≤ 8 từ** (máy `max_words_en`, bỏ "soạn nhắm ≤ 6": 479 câu 7–8 từ đúng TEMPLATE); không trần âm tiết VI (giọng đầu trang VI ≤ 12 giây đã chặn).
  - **Màn Học ≤ 15 từ EN = câu chính + `fact`, không tính tên ô** (TEMPLATE `fact` luật 8); tên ô vẫn tính vào giọng ≤ 12 giây. Màn Khởi động/Quiz: `prompt` + `instruction` + `statement` ≤ 15.
  - **`places_in_lesson`: không tăng so mốc HEAD 34** (đo 29); không siết về 0. `twice_in_run`, `option_and_card` về 0.
  - **`vocab.chick` trỏ `vocab.animal`** (cùng ảnh gà mái với gà con, crop 2:1 sẵn; trỏ `explore_animals` vuông làm lệch khung thẻ từ).
  - **Danh sách chữ thường Explorer-only tách khỏi danh sách chung**: 19 từ (plant, light, sound, rock, air, soil…) ở `explorer-common-words-en.txt`, chỉ áp bài Explorer; `common-words-en.txt` về HEAD vì với Discoverer/Scientist các từ này là khái niệm của cả chủ đề. `eater` vào `non-concept-words-en.txt` (giữ "Plant-eaters" không làm tăng K14 *Khủng long* 04).
  - **"Remember the X picture" chỉ được khi X không là tên đáp án** (`gn/02:468`, `gn/05:307` đổi). K12 không áp cho `feedback` thẻ Chơi.
  - **Bump `version` 19 khối, không reset tiến trình bé** (SK-047: version tăng thì app coi là câu mới). `gn/05` q3 chỉ đổi lời đề, giữ version 1.
  - **Lệnh miễn nhận (4):** `> K1, K3:` gn/02 (`explore_fur` cho thấy lông), gn/07 (`explore_backbone`); `> K11:` sv/03 q6 "never alive" và sv/01 q4 "non-living" (cụm là nhãn nhóm Học, giỏ Chơi của chính bài).
  - **Ngoài lô tăng K14 nhận:** `co-the-cua-em/03` 1 → 3 (heart, lungs, brain thành mới vì gn/08 bỏ hearts/brain; đó là khái niệm bài đó dạy, xử lý ở SK-162); `noi-song-tren-trai-dat/05` 1 → 2 (trong trần).
  - **Tester không review diff `tools/content-cli` pha 0: nhận thay thế** bằng kiểm hành vi (tester chạy lại máy ba vòng, số khớp dev; dev 104/104 test mới; Discoverer/Scientist 0 bài đổi K14). Lô sau tester ghi một mục review diff ngắn nếu dev đổi code.
  - **3 chỗ lệch `_topic.md` (pm kiểm thay tester):** `gn/04:448`, `:467` "hatch", `ct/04:388` VI "sâu bọ": có từ HEAD, nhẹ; không mở lại TTS lô này (một lần build), sửa kèm lượt TTS SK-162 như "Cô-xta Ri-ca" đã đi kèm lô này.

## Câu hỏi còn mở
- (→ content-editor S, T) ~~Phản biện bảng ngưỡng~~ Đã trả lời 10/12 (Thảo luận `### pm chốt ngưỡng Explorer (10/12)`).
- (→ dev) ~~`terms --group explorer`, `age_words_en` Explorer~~ Đã trả lời trong số trước 10/12: có cả hai.
- (→ dev, S) ~~Danh sách `explorer-picture-names-en.txt` và từ thêm vào `common-words-en.txt`~~ Xong: E1 không thêm từ sau A1; từ đề xuất cho E2, E3 pm duyệt ở SK-162.

## Thảo luận

### phiên chính 10/12 (mở lô E1)
- SK-160 `2e12b42`, chốt lượt `282398a`; HEAD lúc mở lô `282398a`.
- Đi kèm lượt TTS lô E1 (nợ SK-160 pm): "Cốt-xta Ri-ca" → "Cô-xta Ri-ca" ở `content/discoverer/bao-ve-thien-nhien/06-giu-thien-nhien.md:201`, `:622` và `_topic.md:214` cho khớp *Đại dương* 06 và Scientist *Khí hậu* 07. content-editor T sửa ở vòng 1 (chỉ chữ VI, không bump); dev A3 lô E1 sinh lại clip VI liên quan.
- Bước 0 chạy song song: dev số trước (kèm trả lời hai câu hỏi `terms --group explorer`, `age_words_en` Explorer) và S, T phản biện bảng ngưỡng; pm chốt rồi S, T mới chấm.

### content-editor S + T phản biện ngưỡng (10/12)
Chưa chấm, chưa sửa bài nào. Đọc TEMPLATE mục A, learning-philosophy 3.1 và 6, `#1` bài 02, 03, 05, 07, `#3` bài 02, `#2` bài 03. Ví dụ `file:dòng` dưới đây viết tắt: `gn` = `goi-ten-va-nhom-dong-vat`, `ct` = `chuoi-thuc-an`, `sv` = `sinh-vat-song-o-dau`. Chưa có số `terms` của dev, nên mọi nhận định K14 là ước.

**Đồng ý nguyên văn:** K2 (phần ví dụ, xem chỗ thêm dưới), K4, K7, K8/K9 phần số từ, K16 phần "không số đo có đơn vị". K8, K9 vừa với Tổng kết hiện có: `gn/03:26-30` (7, 6, 5+5 từ), `gn/05:26-30`, `gn/07:29-33` (câu dài nhất 8 từ), `ct/02:26-30` đều ≤ 2 câu, ≤ 8 từ.

**Đề xuất sửa (chữ cụ thể)**

- **K1 + K3 (nặng; dễ làm trượt hàng loạt).**
  - Vấn đề: app đọc tên ô trước câu chính (TEMPLATE `fact`). Ô "Birds", "Reptiles", "Insects", "Spiders" (`gn/03:114`, `:160`; `gn/07:172`, `:195`) mở bằng tên nhóm trước dấu hiệu. `gn/02:131` "Mammals have hair or fur." chứa thuật ngữ mới trong câu chính của ô đầu. Đọc chặt K1 ("câu chính không chứa thuật ngữ mới") thì gần như cả #1 trượt nặng, mà bé không hiểu thêm gì: tên nhóm là chính nội dung của chủ đề gọi tên.
  - Đề xuất K3 Explorer: "Thuật ngữ mới đạt khi (a) ảnh của ô cho thấy dấu hiệu và câu chính nói dấu hiệu đó ngay trong cùng câu hay câu liền sau, hoặc (b) tên ô là phần tả, tên nhóm ở câu chính (mẫu `gn/02:128` nhãn 'Hair or fur' rồi 'Mammals have…'). Tên ô được là tên nhóm khi (a) đạt; `image.brief` của ô phải ghi dấu hiệu thấy được (vảy, lông vũ, sáu chân)."
  - Đề xuất K1 Explorer: "Ô đầu mở bằng con vật, vật quen (ảnh quen), không là định nghĩa dạng 'X là Y'; thuật ngữ mới trong câu chính được nếu K3 đạt."
  - Lý do: chấm được khách quan, không ép đổi tên ô (tên ô còn là khoá nhóm của Chơi, thẻ).
- **K5.**
  - Vấn đề: nhãn ô Explorer là tên ("Milk", "Legs", "Fins and tail") được đọc như tên; đổi thành câu hỏi làm bé nghe sai tên. Câu chính ≤ 8 từ, một sự kiện. Chữ in trên trang (câu chính + `fact`) đã gần trần 15 từ: `gn/03:117` + `:119` = 7 + 7 = 14 từ.
  - Đề xuất K5 Explorer: "Có dòng `> Câu hỏi trục:` và ô cuối trả lời; cộng một trong hai: (a) mạch kể: ô sau nối ô trước bằng một từ nối hoặc cùng một con vật (mẫu `ct/02:119-141`: sâu → ếch → cỏ, xếp chuỗi); (b) `prompt` của khối Học là câu hỏi trục ngắn (≤ 8 từ) thay 'Tap each picture'. Không bắt câu hỏi dẫn ở nhãn hay câu chính."
  - Câu hỏi cho pm: app có đọc `prompt` của `explore_groups` ở đầu khối không, và hướng "prompt = câu hỏi trục" có được phép không (hiện cả 19 bài đều dùng 'Tap each picture · Chạm từng hình')? Nếu không đọc thì chỉ giữ (a).
- **K6.**
  - Bỏ "soạn nhắm ≤ 6": câu hiện có đã 5–8 từ (`gn/03:117` 7 từ, `gn/02:153` 7 từ); ép ≤ 6 là viết lại hàng loạt, bé không hiểu thêm. TEMPLATE nói 6–8.
  - Thêm: "mỗi màn ≤ 15 từ EN tính ở màn Học là câu chính + `fact` (không tính tên ô, như TEMPLATE `fact` luật 8); ở màn Quiz là `prompt` + `instruction`; `hint`, `explanation_*` tính từng câu ≤ 8".
  - Thêm: "danh sách tối đa ba danh từ ('feathers, wings and a beak') là một mệnh đề; hai vị ngữ nối 'and' là hai câu". Vì thế `gn/07:175` "Insects have six legs and no backbone." trượt K6.
  - Thêm: VI (soạn, không máy): mỗi câu ≤ 14 âm tiết, vì app đọc cả VI (TTS) và giọng đầu trang ≤ 12 giây có tính VI. Câu hỏi cho pm: có nhận không?
- **K10.**
  - Vấn đề: "kể cả chữ của lựa chọn đúng đã nói ở ô Học" quá chặt cho Explorer. Lựa chọn Explorer là hình không chữ, app chỉ đọc tên sau khi chạm, nên bé chọn bằng dấu hiệu đã học chứ không bằng tên loài. Ví dụ: đáp án `gn/03:398` thạch sùng và `:499` rùa chỉ xuất hiện ở thẻ Chơi và ở `examples` (không đọc khi ô có `fact`, `gn/03:172-177`). Đọc chặt thì q3, q5 trượt nặng dù dấu hiệu (da khô, vảy) đã nói ở ô "Reptiles" và bé vừa chạm thẻ ở Chơi.
  - Đề xuất K10 Explorer: "Điều cần để chọn (dấu hiệu, nhóm, chỗ sống, thức ăn) đã nói ở ô Học hoặc thấy rõ trong hình ô đó. Tên loài của lựa chọn đúng chỉ cần có ở ô Học, ở thẻ Chơi của bài, hoặc ở bài trước; không cần đứng trong lời đọc của ô."
  - Cần chốt khuôn dòng: `> dựa trên ô <nhãn>`; Khởi động thì `> ôn bài <slug>, ô <nhãn>`.
- **K11.**
  - Câu "lựa chọn phân biệt được bằng hình" dễ bị đọc là "đáp án nhìn hình là biết". Chọn "Which small animal is a mammal?" (`gn/02:401`, chuột / kiến / cá vàng) cần bé nhớ dấu hiệu (lông), không đoán từ hình. Sửa chữ: "ba hình khác nhau rõ (khác loài, khác dáng, không hai con gần giống); đáp án quyết định bằng dấu hiệu bé đã học".
  - Phủ định: `gn/05:412` "Which animal with wings is not a bird?" trượt (có 'not'). Phạm vi phủ định xin ghi rõ ở ticket: **câu hỏi, `prompt` và nhãn lựa chọn không phủ định**; `feedback` dạng đối chiếu 'X, not Y' vẫn được, vì chính TEMPLATE (mục Phản hồi) dùng 'A bat has fur, not feathers.'; câu `true_false` giữ luật 5 TEMPLATE. Nếu không ghi, tiêu chí nghiệm thu "0 câu phủ định" ở gợi ý, giải thích sẽ trượt gần mọi feedback sai (`gn/03:331`, `:349`, `:408`, `:418`).
- **K12.**
  - Mâu thuẫn TEMPLATE: pm "không chép câu chính", nhưng ví dụ Đạt của TEMPLATE là "Look for feathers and a beak." (gần nguyên câu chính `gn/03:117`), và hiện `gn/03:389` "Look for dry skin with scales." gần nguyên `gn/03:163`. Dấu hiệu nhìn được chính là cách trỏ đúng ở DOK 1.
  - Đề xuất: "trỏ bé nhìn dấu hiệu thấy trong hình; được nhắc dấu hiệu của câu chính nhưng không chép nguyên câu và không nói tên đáp án hay nhóm. Ý không thấy được (thứ tự, nhân quả) thì nhắc bằng thứ bé đã nghe ('Start with the plant.' `ct/02:440`), như TEMPLATE hint (main session 12/11)."
  - Thêm: hint 'Remember the Hunt picture.' (`ct/02:51`, cũng `:324`, `:371`, `:391`) gọi bằng tên ô, bé chưa đọc nên không nghĩ ra ô nào; đổi sang vật bé thấy ('Remember the egret in the field.'). Không viết thành lệnh lớn; để vào bước chấm.
  - Thêm cấm (SK-047, đã có ở TEMPLATE): gợi ý câu có/không quyết định đáp án. Hiện có `gn/03:368` "Is a crocodile a reptile?" và `sv/03:480` "Was a stone ever alive?".
- **K13.**
  - 'Một câu lý do ≤ 8 từ' đồng ý. Sửa: lý do **có thể là dấu hiệu thấy được** ('A gecko has dry, scaly skin.' `gn/03:391`), không bắt 'so/because'; máy chỉ cần không chép câu hỏi.
  - 'Yes!', 'This is true/false.' là một câu riêng, không tính vào ≤ 8 (như TEMPLATE `explanation_correct` 'Yes!' + câu).
  - Trượt điển hình: nhắc lại tên nhóm làm lý do. `gn/03:327` "The answer is the sparrow. It is a bird." (lý do = kết luận); `gn/03:372` "This is true. Crocodiles lay eggs." (chép câu hỏi); `sv/03:484` "This is false. A stone was never alive."
  - `order_sequence` (`gn/03:441` "The order is egg, chick, hen.") khó có lý do: đề xuất cho phép nối bằng 'then' hoặc một câu quan hệ ('A chick comes out of an egg.') thay cho lý do.
  - Cần chốt khuôn `explanation_wrong` của `true_false` (TEMPLATE mẫu 'This is false.' + câu).
- **K14 (nặng; K14 ≤ 2 có khả thi không).**
  - Chưa có số của dev; ước theo bài:
    - `gn/03` (hai nhóm chim, bò sát): `term_keys` core 3 (bird, reptile, feathers) + extra 2 (scales, egg) (`:210`), cộng beak, penguin, gecko trong chữ bé nghe. Nếu máy loại Starters/Movers (bird, egg) thì còn reptile, feathers, scales, beak = 4 > 2.
    - `gn/07` (backbone, insect, spider, crab, millipede, centipede, `:269`, `:146-246`) vượt chắc.
    - `gn/04` (fish, amphibian) và `gn/08` (ốc, bạch tuộc) nhiều khả năng vượt. `ct/02` (food chain, arrow, caterpillar, grasshopper, `:207`) đạt nếu côn trùng không tính. `sv/03` (dead, never alive, `:185`) đạt.
  - Mâu thuẫn TEMPLATE: core Explorer vẫn 2–3 (TEMPLATE mục A, 'Từ mới'); K14 ≤ 2 mà core 3 thì mọi bài core 3 (như `gn/03`) trượt ngay từ từ vựng.
  - Đề xuất, chờ số dev: (1) đếm **tên nhóm/khái niệm** (mammal, reptile, insect, food chain), không đếm bộ phận cơ thể nhìn thấy trong ảnh ô khi K3 đạt (feathers, scales, fins, shell, legs, beak) và không đếm tên loài cụ thể (penguin, gecko, caterpillar); (2) nếu pm muốn đếm cả bộ phận thì nâng **#1 lên ≤ 3** (chủ đề gọi tên, mục tiêu 3.1 'gọi tên 60–80 thứ') và ghi miễn theo bài; (3) hạ core Explorer 2–3 → 2–3 giữ nguyên nhưng `tier: extra` không tính K14 nếu từ là bộ phận/tên loài (cần dev ghi rõ máy tính thế nào). Ngoài ra bài `gn/07` ý `backbone` là ý bé không thấy: K4 áp (đã có 'Feel it on your back' `:29`, đạt).
  - Câu hỏi cho pm: "bird, egg, fish, legs, wings" có trong Starters/Movers không và máy `terms` đã loại chưa (dev trả lời).
- **K15.**
  - Bỏ '≤ 3 ví dụ mỗi ô' cho Explorer: TEMPLATE (mục C) cho 1–4; ô có `fact` không đọc và không in `examples`, nên bớt ví dụ không giúp bé nghe gì thêm, mà kéo theo rà 'bảng hệ quả' luật 6 (ví dụ là chỗ chứa đáp án q5 rùa `gn/03:176`). Hiện 4 ví dụ ở gần mọi ô (`gn/03:126-133`, `:148-155`).
  - Đề xuất: "K15 Explorer áp cho chữ bé nghe và thấy: câu chính một sự kiện, `fact` một câu một ý. `examples` không đọc thì không tính."
- **K2.** Thêm một dòng: "`fact` là điều thú vị cùng con vật của ô (TEMPLATE `fact` luật 2, 4); không tính là ý thứ hai khi nó mang ý của ví dụ cho Quiz theo ngoại lệ luật 4" (mẫu `gn/03:141`, `:165`, `:188`). Không thì mọi ô có `fact` có thể bị chấm 'hai ý'.
- **K16.**
  - 'Số đếm ≤ 10 và thấy được trong hình' khó kiểm: 'ten legs' của cua (`gn/07:222`) gồm cả hai càng, ảnh cua thường chỉ đếm được tám chân; 'six legs' của côn trùng nhỏ (`gn/07:175`) khó đếm trên ảnh.
  - Đề xuất: "số đếm ≤ 10; ảnh minh hoạ phải đếm được số đó (người duyệt kiểm bằng mắt, designer chọn ảnh cho đếm được); số không đếm được trong ảnh thì đổi chữ". Quan trọng: cua 'ten legs' cần [CẦN KIỂM] (có phải tính cả càng).
  - Ghi rõ: tiêu chí nghiệm thu 'fact 0 chữ số' có nghĩa chữ số 0–9 hay mọi con số? TEMPLATE cho ≤ 1 số ≤ 10 trong `fact`; hiện `fact` viết số bằng chữ.

**Ngưỡng thiếu (đề xuất thêm, mỗi cái một dòng)**
- **K-L1 Nghe một lần:** mỗi câu `hint`, `explanation_*`, `feedback` ≤ 8 từ EN **và** không phụ thuộc chữ bé chưa đọc (không 'picture' của ô, không tên thẻ). Mẫu trượt `ct/02:51`.
- **K-L2 Chữ trên lựa chọn:** `image.brief` mọi lựa chọn, thẻ ghi 'không có chữ'; `alt.vi` không chứa chữ của câu hỏi (mẫu SK-054, `gn/03:506`). Máy đã có phần nào, người duyệt kiểm.
- **K-L3 Prompt hai việc:** `prompt` một việc một lúc (mục 3.1 'một việc một lúc'): 'A bat can fly. What makes it a mammal?' (`gn/02:453`) và 'Fish swim fast. What do they use?' (`gn/05:364`) là hai câu, ổn nếu mỗi câu ≤ 8 và cả màn ≤ 15, nhưng nên ghi 'tối đa hai câu: một dữ kiện và một câu hỏi'.
- **K-L4 DOK 2 phân loại:** câu DOK 2 Explorer chọn theo dấu hiệu đã học, không theo tên loài hay đếm quá ba.

**Câu hỏi cho pm**
1. K14: chọn (1) đếm tên nhóm/khái niệm, (2) #1 ≤ 3, hay (3) giữ ≤ 2 và cho `gn/03`, `gn/07` miễn theo bài? Chờ số dev.
2. K3/K1: nhận 'ảnh ô cho thấy dấu hiệu + câu chính nói dấu hiệu ngay' là đạt cho tên ô là tên nhóm?
3. K5: app có đọc `prompt` của `explore_groups` không (để dùng làm câu hỏi trục)?
4. Phạm vi 'phủ định' ở tiêu chí nghiệm thu: chỉ `prompt`/nhãn lựa chọn, hay cả `feedback`/giải thích?
5. K15 bỏ '≤ 3 ví dụ'; K6 bỏ 'nhắm ≤ 6' và thêm trần VI ≤ 14 âm tiết (soạn): nhận không?
6. `fact` 0 chữ số: chữ số hay số bằng chữ (TEMPLATE cho một số ≤ 10)?

### dev số trước (10/12)
(dev 10/12, HEAD `282398a`, cây làm việc sạch ngoài chính ticket này; lô SK-160 đã commit.) Chỉ lệnh đọc: `terms --group explorer` (mặc định và `--unbold group`, ba chủ đề và cả nhóm), `validate --min-app-version 0.4.0 --key-points` (ba chủ đề và toàn kho), `ids`, `images check` kèm thư mục JSON ảnh, `kp.mjs` với `reference-engine.mjs`, script đo chữ và grep trên md. Không `tts`, `build`, `run-vi.sh`, không sửa `content/`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|cli.ts|run-vi'` rỗng lúc đo. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/E1/` (`terms-*.txt`, `terms-summary.txt`, `validate.txt`, `validate-all.txt`, `ids.txt`, `images.txt`, `kp.txt`, `same_as_in.txt`, `recall_in.txt`, `md_reuse_other_groups.txt`, `measure.py`, `measure.json`). Ghi chú ký hiệu: `gn` = `goi-ten-va-nhom-dong-vat`, `sv` = `sinh-vat-song-o-dau`, `ct` = `chuoi-thuc-an`.

**0. Trả lời hai câu hỏi mở (→ pm, content-editor S, T)**
- **`terms` có nhóm Explorer chưa: CÓ, đã đủ.** `--group explorer` chạy (`knownGroup`, `GROUP_RANK = explorer, discoverer, scientist`); trần `K14_CEILING.explorer = 2` (`terms/report.ts:9`); "đã học" đếm **theo `order` của `_topic.md` Explorer** (`terms/group.ts`: sắp theo `topicRank` rồi số bài; `LEARNING_ORDER` rỗng, `order` chính là vị trí học, SK-153), nên #1 → #2 → #3 đúng thứ tự lô. `validate` in `rubric_term_ceiling` cho Explorer (K14 máy, cảnh báo). Cần biết: **chỉ cần `--group explorer`** (không cờ `--below`; Discoverer không tính vào "đã học" của Explorer vì Explorer học trước).
- **Máy đếm gì là "từ mới":** từ in đậm, từ ở khối Từ vựng, nhãn thẻ Chơi và nhãn nhóm Học (nhãn ≤ 3 từ), trừ từ đã gặp ở bài trước trong nhóm, trừ từ thường (`tools/content-cli/data/common-words-en.txt`, 934 từ, **viết từ đầu cho repo, không chép Starters/Movers**) và `non-concept-words-en.txt` (73 dòng). Trả lời câu hỏi của S, T: **máy đã loại** `bird, egg, fish, leg(s), milk, cat, spider, ant`; **máy vẫn tính** `wings, wing, pet(s), plant, fur, insect(s)`. Tên con vật cụ thể (dolphin, bat, crab, octopus, starfish…) **máy vẫn tính** là từ mới nếu là nhãn thẻ hoặc có trong Từ vựng; không có miễn "tên loài". Mục "từ lạ khác" (không tính) liệt kê chữ xuất hiện không in đậm, không nhãn, không từ vựng.
- **`--unbold` (SK-150):** chữ không in đậm nhưng lại là từ vựng/nhãn ở bài khác cũng bị tính khi nó xuất hiện trong bài này lần đầu (`*` trong bảng dưới). `group` rộng hơn mặc định (cả nhóm Explorer), nên số cao hơn.
- **`validate` có ngưỡng riêng cho Explorer: CÓ, đọc từ `content/rules.json`.** `explorer.authoring.max_words_en = 8` (Discoverer 10); `age_words_en` (câu EN trong chữ bé nghe, `age-rules.ts:879`), `hint_too_long` (cả `hint.en` một câu ≤ 8), `fact_words_en` (≤ 8, lỗi), `fact_numbers` (Explorer: ≤ 1 số ≤ 10, không đơn vị, `degrees: never`), `alt_words_en`, `arrange_label_long`, `arrange_slot_count_explorer`, `age_image_required` đều đang chạy cho Explorer. Máy đếm từ bằng cách tách khoảng trắng: **"grown-up" tính 1 từ**.
- **Cái CHƯA có cho Explorer (đề xuất, chưa code; việc của dev, không đổi `rules.json`):**
  1. **Mã rubric K1, K5, K8, K16 không chạy cho Explorer:** `validate/rubric.ts:223` `if (!learn || (group !== "scientist" && group !== "discoverer")) return issues;` chặn mọi thứ sau K14. Vì thế **`rubric_axis_question` ở Explorer hiện = 0 dù 0/19 bài có `> Câu hỏi trục:`** (tiêu chí nghiệm thu "`rubric_axis_question` = 0 ở ba chủ đề" **sẽ đạt giả** nếu không mở). Đề xuất: cho `explorer` vào nhánh Discoverer (`rubric_axis_question`, `rubric_lead_sentence` trên câu chính ô đầu, `rubric_number_density` mỗi ô, `rubric_key_point_name`); K16 Explorer là "số ≤ 10 không đơn vị", dùng riêng `fact_numbers`. Ước **0,5 ngày** (sửa một điều kiện + test fixture `make-age-fixtures` + README; kèm đo lại toàn Explorer 64 bài để biết nợ E2, E3: có thể hiện ~60 `rubric_axis_question`).
  2. **K6 "≤ 15 từ EN mỗi màn":** chưa có mã. Đề xuất `screen_words_en` (cảnh báo): Học = `label` + `sentence` + `fact` (xem ý 3 dưới: app đọc cả nhãn); Quiz = `prompt` + nhãn lựa chọn. Ước **0,5 ngày**. Không bắt buộc; số đo dưới đã có để pm quyết có cần máy hay không.
  3. **K10 `> dựa trên ô`:** không có mã; 0/162 câu Khởi động + Quiz đang có dòng này. Đề xuất `rubric_basis_missing` (cảnh báo) cho Explorer: câu Khởi động/Quiz không có dòng `> dựa trên ô`/`> ôn bài`. Ước **0,5 ngày**; hoặc để tester đếm bằng grep như SK-160.
  4. **K12/K11:** không có mã. Hint "Remember the X picture", hint dạng câu hỏi chép lại prompt, hay phủ định trong `prompt`/nhãn lựa chọn đều chỉ đếm bằng grep (xem mục 5). Đề xuất bỏ; tester đo.
- **App đọc gì ở ô Học Explorer (trả lời câu hỏi 3 của S, T cho phần máy; ios-dev xác nhận nếu cần):** `LessonSpeech.swift:160-175` (`.learn`) đọc **`explore.prompt`** (ở đầu khối), rồi từng nhóm: **`label`, `sentence`, `examples` (chỉ khi nhóm không có `fact`), `fact`**. Nghĩa là (a) `prompt` của `explore_groups` **có được đọc**, nên "prompt = câu hỏi trục" khả thi về kỹ thuật (hiện 19/19 bài dùng "Tap each picture · Chạm từng hình"); (b) màn Học Explorer **có đọc `label`**, nên đo "mỗi màn ≤ 15 từ" **không nên bỏ nhãn**; con số theo hai cách ở mục 4.

**1. K14 máy (`terms --group explorer`, trần 2). Mặc định: 11/19 bài của lô vượt; `--unbold group`: 15/19.** (`*` = chữ không in đậm.)
| Bài | mặc định | `group` | Từ (dòng) | Thêm ở `group` |
| --- | --- | --- | --- | --- |
| gn/01 | **4 (!)** | **8 (!)** | pets `:20`, wings* `:108`, farm animal `:179`, fins* `:317` | chicks `:137`, feed `:160`, mud `:184`, kitten `:423` |
| gn/02 | **5 (!)** | **6 (!)** | mammal `:15`, fur `:26`, dolphin `:180`, bat `:191`, scales* `:337` | human `:169` |
| gn/03 | **3 (!)** | **6 (!)** | reptiles `:14`, feathers `:25`, shell* `:176` | seeds `:52`, pond `:128`, branch `:130` |
| gn/04 | **3 (!)** | **6 (!)** | amphibians `:15`, gills `:28`, tadpoles `:207` | breathe `:28`, hatch `:439`, air `:541` |
| gn/05 | 2 | **3 (!)** | trunk `:194`, puppy `:275` | compare `:20` |
| gn/06 | **5 (!)** | **5 (!)** | herbivore `:27`, carnivore `:27`, plant `:27`, insects* `:156`, omnivore `:211` | |
| gn/07 | **5 (!)** | **6 (!)** | backbone `:21`, shrimp `:219`, crab `:219`, millipede `:244`, arthropod `:615` | grasshoppers `:177` |
| gn/08 | **6 (!)** | **12 (!)** | starfish `:29`, spiny skin `:29`, octopus `:144`, jellyfish `:212`, sea sponge `:452`, mollusc `:653` | hearts `:144`, rocks `:175`, brain `:192`, flows `:202`, fern `:560`, shade `:560` |
| sv/01 | 2 | **3 (!)** | non-living `:15`, plastic* `:439` | light `:171` |
| sv/02 | 2 | **3 (!)** | vine `:153`, sensitive plant `:169` | stem `:174` |
| sv/03 | 0 | 0 | | |
| sv/04 | **3 (!)** | **4 (!)** | habitat `:15`, mangrove `:213`, mudskipper `:216` | roots `:218` |
| sv/05 | 2 | 2 | cactus `:28`, moss* `:192` | |
| sv/06 | **3 (!)** | **5 (!)** | microhabitat `:15`, earthworm `:142`, cricket `:296` | soil `:170`, bark `:191` |
| sv/07 | **4 (!)** | **4 (!)** | rubbish `:30`, harm `:30`, gently `:162`, protect `:488` | |
| ct/01 | 2 | **5 (!)** | graze `:28`, hunt `:28` | owl `:183`, sounds `:185`, zebra `:278` |
| ct/02 | **3 (!)** | **3 (!)** | food chain `:15`, arrow `:30`, caterpillar `:119` | |
| ct/03 | 1 | 1 | role `:15` | |
| ct/04 | 0 | 0 | | |
- Nhận xét: **K14 không bắt đầu từ chữ in đậm mà từ nhãn thẻ + khối Từ vựng.** #1 (chủ đề gọi tên) là nơi vượt nặng nhất; nếu pm nhận "tên con vật cụ thể có ảnh" (dolphin, bat, shrimp, crab, millipede, octopus, starfish, jellyfish, sea sponge, tadpoles, caterpillar, mudskipper, earthworm, cricket) thì mặc định còn vượt: gn/01 **4**, gn/02 **3** (mammal, fur, scales), gn/03 **3**, gn/04 **2→đạt** (amphibians, gills; tadpoles là tên giai đoạn), gn/06 **5** (plant là chữ thường nên 4), gn/07 **2→đạt** (backbone, arthropod), gn/08 **2→đạt** (spiny skin, mollusc), sv/04 đạt, sv/06 đạt, **sv/07 vẫn 4** (rubbish, harm, gently, protect đều là chữ thường, máy chưa liệt vào `common-words`), ct/02 đạt (food chain, arrow). Tức dù nhận tên loài, vẫn phải sửa gn/01, 02, 03, 06 và sv/07. Con số để pm cân K14 (1)/(2)/(3) của S, T. (Số trong đoạn này là suy từ bảng, chưa chạy lại máy với miễn tên loài vì máy chưa có miễn đó.)
- **Dây chuyền "đã học":** bỏ một từ ở bài trước làm nó thành từ mới ở bài sau (ví dụ gn/01 `wings`, `fins` hiện "đã gặp" ở gn/02, 05; gn/02 `scales`, `fur` thành "đã gặp" của gn/03, 06; `plant` gn/06 là từ mới đẩy sang sv/01, sv/02). Sau mỗi bài sửa, chạy lại `terms` từ bài đó trở xuống cả #1 → #2 → #3.
- Toàn nhóm Explorer 64 bài (HEAD `282398a`): mặc định **23 bài vượt** (lô 11; **ngoài lô 12**: #4 01, 02, 03, 04, 06, 07 · #5 01, 02 · #7 01 · #9 06 · #10 03, 05); `--unbold group` **28 bài vượt** (lô 15; **ngoài lô 13**: #4 01–04, 06, 07 · #5 01, 02 · #6 04 · #7 01 · #9 06 · #10 03, 05). Đây là mốc "trước" cho tiêu chí "không bài Explorer ngoài lô tăng K14" (nhớ #4–#10 đếm "đã học" từ #1–#3, nên bỏ từ ở #1–#3 có thể làm bài sau tăng). Lô SK-161 đang kèm: nếu mặc định sau sửa tăng ở #4–#10 thì tách ra liệt kê.

**2. `validate` (ba chủ đề): 0 lỗi, 55 cảnh báo; toàn kho: 0 lỗi, 570 cảnh báo.** Theo mã (lô): `md_needs_check` **22** (19 bài + 3 `_topic`; **113 dòng** `[CẦN KIỂM]`: 91 ở bài, 22 ở `_topic`) · `rubric_term_ceiling` **11** · `key_point_picture` **9** · `topic_play_repeat` **7** · `age_words_en` **3** · `topic_play_variety` **2** · `hint_too_long` **1**. **0** `rubric_axis_question` (mã không chạy cho Explorer, xem mục 0), `rubric_lead_sentence`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `fact_words_en`, `alt_words_en`, `arrange_label_long`, `image_reuse_target_missing`, `md_bad_value`, `md_ref_unknown`. `ids`: 0 id trống, 0 id mới (22 file). Toàn kho theo mã: `md_needs_check` 261 · `arrange_label_long` 90 · `topic_play_repeat` 52 · `rubric_term_ceiling` 41 · `key_point_picture` **33 (tất cả Explorer; lô 9, E2/E3 24)** · `topic_quiz_same_sequence` 20 · `alt_words_en` 12 · `topic_play_variety` 11 · `age_words_en` 11 · `warmup_same_format` 7 · `rubric_lead_sentence` 7 · `hint_too_long` 6 · `topic_format_unused` 5 · `arrange_layout_mismatch` 4 · `topic_last_not_capstone` 3 · `play_message_long` 3 · `image_reuse_target_missing` 2 · `experiment_material_count` 2.
| Dòng | Mã | Nội dung | Ai |
| --- | --- | --- | --- |
| `gn/02:460` (`quiz/4/explanation_correct`) | age_words_en | "A bat has fur, so it is a mammal." 9 từ | S |
| `gn/05:369` (`quiz/2/hint`) | hint_too_long | "Look at the sides and back of a fish." 9 từ | S |
| `gn/08:119` (`warmup/2/feedback_false`) | age_words_en | "A hen pecks seeds and worms in the yard." 9 từ | S |
| `sv/07:512` (`quiz/4/options/1/feedback`) | age_words_en | "A dish of water helps them drink, not hide." 9 từ | T |
| `gn/01:179`, `gn/02:180`, `gn/03:176`, `gn/04:207`, `gn/06:27`, `gn/07:219`, `gn/08:144` | rubric_term_ceiling | xem mục 1 (7 bài) | S |
| `sv/04:216`, `sv/06:296`, `sv/07:162` · `ct/02:119` | rubric_term_ceiling | xem mục 1 (4 bài) | T |
| `ct/01:28` ý chính 2, `ct/04:28` ý chính 2 | key_point_picture no_shared_words | ý 2 chung ≤ 1 từ EN với ô Học nào | T |
| `sv/01:29` ý 3 | key_point_picture same_best_group | ý 2 và 3 cùng nhắm ô 4 "Non-living things" | T |
| `sv/02:27` ý 1 · `sv/04:30`, `:32` ý 2, 3 · `sv/05:30`, `:32` ý 2, 3 · `sv/06:32` ý 3 | key_point_picture no_shared_words | ý chung ≤ 1 từ với ô Học nào | T |
| `ct/_topic.md:66`, `:81` · `sv/_topic.md:90`, `:105`, `:113`, `:121`, `:129`, `:137`, `:145` | topic_play_variety, topic_play_repeat | `ct` dùng 2 dạng Chơi khác nhau (cần ≥ 3, `rules.json topic.min_play_types`), `sv` chỉ **1 dạng** (cả 7 bài `sort_into_groups`) và sáu cặp liền nhau cùng dạng; `gn` không dính | nợ cũ SK-125 (ngoài phạm vi ticket: "không đổi dạng Chơi") → pm nhận miễn hay mở ticket |
- Số trước → sau cần theo: `rubric_term_ceiling` 11 → ?; `key_point_picture` 9 → **0 (tiêu chí)**; `age_words_en`+`hint_too_long` 4 → 0.

**3. Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`: hai nguồn khớp 19/19 bài; so với `KeyPointPicturesTests.table` `QuizWaveOneTests.swift` 615–647: 14 dòng khớp, 5 bài không có dòng vì ra mặc định [1,2,3]; 0 lệch).**
| Bài | ô ghép (kp.mjs) | bảng `table` | gap (điểm ô chọn − ô kế) |
| --- | --- | --- | --- |
| gn/01 | [2,4,3] | khớp (`:627`) | 3-2, 4-3, **2-2 (hoà ý 3)** |
| gn/02 | [1,2,4] | khớp (`:628`) | 3-1, 5-1, 2-1 |
| gn/03 | [1,3,4] | khớp (`:629`) | 4-1, 4-1, 4-1 |
| gn/04 | [1,2,3] | không có dòng (mặc định) | 4-2, 4-2, 4-2 |
| gn/05 | [4,3,1] | khớp (`:631`) | 2-1, 4-3, 2-1 |
| gn/06 | [1,2,4] | khớp (`:633`) | 4-2, **3-3 (hoà ý 2)**, 4-3 |
| gn/07 | [1,2,5] | khớp (`:632`) | 2-1, 2-1, 2-1 |
| gn/08 | [1,2,3] | không có dòng | 4-0, 4-0, 4-0 |
| sv/01 | [1,2,4] | khớp (`:634`) | **2-2 (hoà ý 1)**, 0-3 (ý 2 thua), 4-1 |
| sv/02 | [1,2,4] | khớp (`:635`) | 1-0, 3-1, 2-1 |
| sv/03 | [1,2,3] | không có dòng | 3-2, 5-3, 3-1 |
| sv/04 | [1,2,3] | không có dòng | **3-3 hoà**, **0-0**, **1-1** |
| sv/05 | [1,2,3] | không có dòng | **3-3 hoà**, **0-0**, **0-0** |
| sv/06 | [1,4,3] | khớp (`:636`) | 4-1, 4-0, **0-1 (ý 3 thua)** |
| sv/07 | [1,3,4] | khớp (`:647`) | 2-0, 3-0, 3-0 |
| ct/01 | [1,2,4] | khớp (`:623`) | 4-1, **1-1 (hoà ý 2)**, 5-1 |
| ct/02 | [1,4,3] | khớp (`:624`) | **2-2 (hoà ý 1)**, 4-2, 2-1 |
| ct/03 | [1,2,4] | khớp (`:625`) | 3-1, 3-1, 2-0 |
| ct/04 | [1,2,4] | khớp (`:626`) | 3-1, **1-1 (hoà ý 2)**, 3-1 |
- Cả 19 bài ghép ra đủ 3 ô, **không bài nào ra `none`**; các `gap` 0 là hoà (ô trước thắng) hoặc ý ghép với ô còn lại. Máy `key_point_picture` chỉ cảnh báo 9 ý (mục 2); tiêu chí "`--key-points` 0 `key_point_picture` ở ba chủ đề" cần sửa 9 ý ở **T** (sv/01, 02, 04, 05, 06; ct/01, 04), **S không có dòng nào**. Sửa xong chạy lại `--key-points`; sửa làm đổi ô ghép thì báo **ios-dev** sửa `table` (hiện 5 bài mặc định [1,2,3]: gn/04, gn/08, sv/03, sv/04, sv/05; nếu một bài rời mặc định thì thêm dòng).
- K8, K9 đo trên 57 ý chính của 19 bài: **0 ý > 2 câu**, **0 câu > 8 từ**; 12 ý gồm 2 câu (`gn/03:29`, `gn/05:28` 10 từ, `gn/06:27`, `gn/07:29`, `sv/03:30` 10 từ, `sv/04:28`, `sv/05:28` 11 từ, `sv/07:34`, `ct/01:28`, `ct/03:27`…); 27 câu dài 7–8 từ. **K8/K9 vừa với Tổng kết hiện có (khớp nhận định S, T).**

**4. Đo chữ bé nghe (script `measure.py`, trên md, bỏ dòng `>`, `image.brief`, Ghi chú; câu = tách theo dấu `. ! ?`; "grown-up" tính 2 từ nên có 1 câu hơn máy)**
- **Câu EN > 8 từ (cả hint, giải thích, phản hồi, alt, fact, ví dụ, từ vựng, nhãn): 5** (máy 4): `gn/02:460`, `gn/05:369`, `gn/08:119`, `sv/07:512` (khớp mục 2) và `sv/07:165` `sentence.en` "Look with a grown-up, then put it back." (8 theo máy, 9 theo đo tách gạch nối; **máy không báo**, đã đạt trần). Ngoài lô: không đo.
- **Câu EN > 6 và ≤ 8 từ: 479 câu** (chưa gồm > 8). Theo loại: `feedback` 103 · `fact` 79 · `explanation_correct` 52 · `prompt` 42 · câu chính (`sentence`) 31 · `hint` 31 · `feedback_false` 29 · `alt` 28 · `feedback_true` 23 · `examples` 19 · từ vựng `example` 10 · `explanation_wrong` 7 · `messages` 7 · khác 18. Theo bài: 19–37 câu mỗi bài (cao nhất sv/07 37, sv/04 32, sv/06 31, gn/01 29). **K6 "soạn nhắm ≤ 6" nếu giữ nguyên là sửa ≥ 479 câu**; con số cho pm cân đề nghị của S, T bỏ "nhắm ≤ 6".
- **≤ 15 từ EN mỗi màn.** Màn Học (app đọc `label` + `sentence` + `fact`, mục 0): **43/76 ô > 15 từ** (tối đa 19); cách đo "chỉ `sentence` + `fact` không tính nhãn" (đề xuất S, T): **0/76 ô > 15** (tối đa 15; 29 ô đúng 15, 21 ô 14). Quiz và Khởi động (`prompt` + nhãn lựa chọn): **0/162 màn > 15** (tối đa 14). Số ô Học > 15 (đếm cả nhãn) theo bài, kèm dòng nhãn đầu ô (tổng từ): gn/01 `:179`(17) `:203`(17) · gn/02 `:128`(16) `:175`(16) · gn/03 `:114`(16) `:136`(18) · gn/04 `:181`(16) · gn/05 `:125`(16) `:168`(18) `:189`(17) · gn/06 0 · gn/07 `:146`(16) `:219`(17) `:241`(18) · gn/08 `:163`(17) `:187`(18) `:212`(16) → **S 16 ô** · sv/01 `:136`(16) `:178`(18) · sv/02 `:126`(16) `:148`(16) `:190`(17) · sv/03 `:115`(16) `:158`(17) · sv/04 `:152`(16) `:193`(16) · sv/05 `:114`(18) `:134`(18) `:155`(17) · sv/06 `:137`(18) `:158`(17) `:179`(19) `:200`(19) · sv/07 `:141`(16) `:162`(16) `:184`(16) → **T #2 19 ô** · ct/01 `:159`(16) `:202`(16) · ct/02 `:181`(17) · ct/03 `:198`(16) · ct/04 `:135`(16) `:156`(17) `:177`(18) `:201`(16) → **T #3 8 ô**. **Cần pm chốt cách đo "màn"** (đã nêu ở S, T: không tính tên ô); tôi giữ hai số.
- **`fact` EN:** 95 ô có `fact` (khối Học 94 + thẻ Thưởng); dài 5–8 từ (13 chỉ ở thẻ Thưởng `gn/01:625` "This monkey lives in forests in Vietnam. Its legs look like red socks.", hai câu, 13 từ; thẻ sưu tầm không phải giọng đầu trang). **0 `fact` ô Học > 8 từ**, 0 chữ số; phân bố 8 từ ×39, 7 ×40, 6 ×11, 5 ×4. Giọng đầu trang ước (≈ 2,5 từ/giây EN): `fact` dài nhất 8 từ ≈ 3,2 giây; câu chính + `fact` dài nhất 15 từ ≈ 6 giây; **≤ 12 giây, đạt** với mọi ô. Ký tự dài nhất một trường Học: EN **51** (`sv/07:209` `sentence.en`), VI **61** (`sv/01:182` `sentence.vi`); theo bài EN 36–51, VI 44–61.
- **Số có đơn vị:** **0** số có chữ số trong chữ bé nghe (mọi `.en`, `.vi`); 0 `mm/cm/m/km/kg/g/lít/độ/%`. Gần "số + đơn vị": `sv/01:142`, `:141` `fact` Học "Chicks walk and peck on their first day." / "…mới nở một ngày đã biết đi…" (một ngày) và `sv/01:622` thẻ Thưởng "Some bamboo grows a lot in one day." (một ngày); `sv/02:478` "A vine takes hours to curl up." Đều là thời gian chung, không là số đo; **tester/pm quyết có coi "one day" là đơn vị** (K16). `ct/01`, `gn/01`… dùng "every day" (không số). Số bằng chữ ≥ 11 hay "dozens/hundred": 0.
- **Ý chính** (xem mục 3): 57 ý, 0 ý > 2 câu, 0 câu > 8 từ.
- **Dòng `> dựa trên ô`: 0/162 câu** Khởi động + Quiz (3 hay 6 câu Khởi động và Quiz mỗi bài; cả 19 bài thiếu hết). **`> Câu hỏi trục:` thiếu 19/19 bài.** **Lời Na: 0** (không `speaker:`, không "check Na's idea" trong chữ bé nghe; khớp thiết kế).
- **Phủ định** (`not/no/never/none/cannot` và `không/chưa/chẳng` ở `prompt`, nhãn): **0 lựa chọn Quiz phủ định**; 0 `true_false` phủ định. Còn: 3 `prompt` single_choice phủ định: `gn/05:412` "Which animal with wings is not a bird?", `gn/08:484` "Which animal has no backbone?", `gn/08:534` "None of them can walk. Which one is an animal?"; `sv/03:350` "Which one was never alive?" (EN "never"); nhãn nhóm Học phủ định: `gn/03:136` "Some birds cannot fly", `sv/02:190` "Not alive", `sv/03:158` "Never alive"; nhãn nhóm Chơi: `sv/01:238` "Not alive", `sv/03:224` "Never alive", `sv/06:258` "Not an insect" (VI: Vật không sống / Chưa từng sống / Không phải côn trùng). Chủ đề `sv/01` còn "non-living" là từ vựng (hiện `sv/01:431` VI "Cái nào là vật không sống?"). Phạm vi "phủ định" quyết ở pm (câu hỏi 4 của S, T): với phạm vi "`prompt` và nhãn lựa chọn" thì 4 `prompt` (3 S, 1 T) cần sửa; nhãn nhóm Học/Chơi không phải "lựa chọn" nên miễn nếu pm nhận.
- **Hint (K12, phân loại bằng chữ đầu, ước):** 162 hint: **trỏ nhìn dấu hiệu thấy được** ("Look…", "Count…") **46**; "Remember…" (gọi lại, gồm "Remember the X picture"/tên ô) **39**; "Think…" 12; **dạng câu hỏi chép lại prompt** (Which/Who/What/Where/Is/Does/Can/Do/Was/Did/How) **58**; dạng câu khẳng định 7 (`gn/07:450` "Insects and spiders have no backbone.", `sv/05:362` "Plants need water, light and air.", `sv/07:55`, `sv/06:434`, `ct/02:440` "Start with the plant.", `sv/03:402`, `gn/02:385` "Remember: a buffalo is a mammal." lộ đáp án). Máy `hint_names_position`, `hint_reveals_answer` đều 0. S, T xem lại cả 162 theo K12: ít nhất **58 hint câu hỏi** và `Remember the … picture` (đếm `grep -c 'picture'` ở hint) là ứng viên sửa.

**5. `images check` kèm thư mục JSON ảnh** (`content/images/explorer/{goi-ten-va-nhom-dong-vat,sinh-vat-song-o-dau,chuoi-thuc-an}`): **19 file chọn ảnh đã kiểm (≠ 0, mỗi bài một file JSON)**, exit 0 · lệch khung **2** · `image_small` **0** · `image_reused` **47** (`places_in_lesson` 34 · `option_and_card` **9** · `twice_in_run` **4**). Theo chủ đề: gn 1 (`gn/08:197`) · sv 27 · ct 19.
- Lệch khung 2 (ct, ảnh `vocab` thẻ từ vựng khung 2:1 mà ảnh gốc 1:1; sửa là ảnh ghép `content/images/composed/chuoi-thuc-an/…explore_chain.jpg`, `…explore_whole.jpg` theo khung 2:1): `ct/02` `vocab.food_chain`, `ct/03` `vocab.role`. Nợ cũ, dev/designer, **không tăng** là đủ.
- **`twice_in_run` 4 (tiêu chí = 0):** `ct/01:85` (w2 `q1_goldfish` `q3_goldfish` 3 lần) · `ct/03:108` (w3, `q1_owl`, `q4_owl` 3 lần) · `ct/03:330` (`q1_mouse`, `q2`, `q3_mouse`, `q4_mouse` 4 lần) · `sv/01:336` (`q1_ball`, `q2`, `q3_ball`, `q5_ball` 4 lần). → T (đổi ảnh/khoá, designer nếu cần ảnh mới).
- **`option_and_card` 9 (tiêu chí = 0):** `ct/02:336` (cabbage q1, q3, q4) · `ct/03:320` (rice q1, q3, q4, q5) · `ct/04:72` (w1_rice, q5) · `ct/04:502` (grasshopper q4, q5) · `sv/02:406` (q3_vine, q4_vine, q5) · `sv/03:311` (green q1, q4) · `sv/03:321` (dry_leaf q1, q2, q3) · `sv/06:336` (sea q1, q5) · `sv/06:354` (stone q1, q5). Cả 9 thuộc T.
- `places_in_lesson` 34 (một ảnh ≥ 4 chỗ trong bài, tối đa 3; mã này **không có trong tiêu chí** nhưng cùng loại `image_reused`): gn/08 1, sv 21, ct 12. Danh sách đủ `images.txt`. Khuyên: pm chốt mã nào tính vào "không tăng" trước khi T/S sửa ảnh.
- **Chỗ chạm chủ đề khác (câu nói "khoá phải giữ"):**
  - **Chỉ Explorer #4–#10 mượn ảnh của ba chủ đề này qua `same_as` trong JSON ảnh: 320 mục, 71 khoá đích khác nhau, 7 chủ đề** (bau-troi-ngay-va-dem, cay-quanh-em, co-the-cua-em, lon-len, noi-song-tren-trai-dat, nui-song-va-bien, thoi-tiet-va-cac-mua). Discoverer và Scientist **không** có `same_as` vào ba chủ đề này (nhưng có 21 dòng `image.brief` "Dùng lại hình `<khoá>` ở bài `<chủ đề>/<bài>`" của Discoverer trỏ Explorer, xem ba nhóm dưới).
  - **Khoá đích phải giữ (bài đích: khoá ×số bài mượn; chép từ `same_as_in.txt`):** `ct/chuoi-thuc-an-la-gi`: explore_plant_food×6, q1.q1_cabbage×1, **tray.tray_hat×3** (khoá nêu ở ticket), tray.tray_straw×1 · `ct/con-vat-kiem-an-the-nao`: explore_fed×1 · `gn/ca-va-luong-cu`: arrange.arrange_eggs, explore_fish×4, explore_tadpoles×6, q1×4, q3.q3_kitten×2, q4.q4_hen_eggs, q6, tray_carp, tray_duck, tray_frog, tray_perch, w1.w1_cat (12 khoá, 24 chỗ) · `gn/chim-va-bo-sat`: explore_eggs×6, tray_egret, tray_sparrow, w1.w1_chick×4 · `gn/co-the-cac-con-vat`: q5.q5_carp, tray.tray_hen · `gn/con-trung-va-con-vat-nhieu-chan`: explore_millipedes · `gn/con-vat-an-gi`: explore_plants×3, q1, q1.q1_worm, q3.q3_buffalo×2, tray_buffalo×2, vocab.plant (6 khoá, 10 chỗ) · **`gn/con-vat-nuoi-trong-nha`: 12 khoá, 173 chỗ mượn, 41 bài ngoài: `w1`×151 (!), w1.w1_lotus×7, w1.w1_hat×3, q4×3, q2.q2_douc×2, explore_animals, explore_farm, explore_wild, q4.q4_banana, q4.q4_grass, tray_douc, tray_goldfish** · `gn/dong-vat-co-vu`: **q6×26**, q3×4, arrange.tray_dolphin×2, arrange.tray_bat, explore_big_small, explore_fur · `gn/oc-bach-tuoc-va-con-vat-bien`: q3×8 · `sv/dang-song-da-chet-chua-tung-song`: vocab.leaf×9, q4.q4_green×4, explore_alive×2, reward.almond_card×3, tray_marble, tray_stick · `sv/nhung-noi-song-nho-xiu`: explore_leaves, explore_trunk · `sv/noi-song-cua-cay`: q3.q3_mangrove, q5.q5_rice×2, tray_mangrove×2, tray_rice×2 · `sv/noi-song-cua-con-vat`: explore_mangrove, q3.q3_forest, reward.mudskipper_card, vocab.mudskipper · `sv/vat-song-hay-khong-song`: explore_plants×3, q5.q5_car, q5.q5_seedlings, tray_car×3, tray_seedlings · `sv/vat-song-nao-cung-cu-dong`: explore_sensitive×1.
  - Hệ quả: **không đổi khoá ảnh, không xoá khối `w1` của `gn/01` và `q6` của `gn/02`** (hai khoá gốc có 151 và 26 chỗ mượn). Ảnh cùng khoá mà **đổi nội dung ảnh** lan sang 41 bài (gn/01) nên phải báo designer. Nếu cần đổi một khoá vì K10/K11 (lựa chọn đổi), sửa cả `same_as` ở các bài mượn (dev chuyển con trỏ, như `bare` ở SK-160).
  - **`recall_from.lesson` từ chủ đề khác vào ba chủ đề này: 34 dòng, 27 vào Explorer (cùng nhóm) và 7 vào Scientist** (`da-dang-su-song` 01, 02, 03, 07, 08 · `vong-doi-va-sinh-san/01` · `di-truyen-va-thich-nghi/02`). Giữ slug bài và chữ/nội dung ô được hỏi lại: gn/`dong-vat-co-vu` (5 chỗ: scientist `da-dang-su-song/08`, `vong-doi-va-sinh-san/01`; explorer `lon-len/02`, `co-the-cua-em/01`, `noi-song-tren-trai-dat/05`), gn/`chim-va-bo-sat` (6), gn/`con-vat-an-gi` (3), gn/`con-vat-nuoi-trong-nha` (1), gn/`co-the-cac-con-vat` (1), gn/`ca-va-luong-cu` (1), gn/`con-trung…` (2), sv/`vat-song-hay-khong-song` (3), sv/`noi-song-cua-cay` (5), sv/`noi-song-cua-con-vat` (2), sv/`dang-song-da-chet-chua-tung-song`, sv/`vat-song-nao-cung-cu-dong`, sv/`nhung-noi-song-nho-xiu`, ct/`con-vat-kiem-an-the-nao` (2). Chi tiết dòng: `recall_in.txt`. **Đổi `slug` hay `order` thì vỡ; đổi nội dung bài (hỏi lại gì) thì S, T báo content-editor chủ đề đó.**
  - **Dòng `image.brief` "Dùng lại hình `<khoá>`" của Discoverer trỏ vào Explorer (21 dòng, 5 chủ đề):** `nao-bo-va-giac-quan/04:107,335,400,517,528,635,684` (explore_insects, tray_ant, explore_hunt, explore_pets) · `dai-duong/08:165` (explore_insects) · `am-thanh-quanh-ta/05:75`, `06:394` (w1_lotus) · `ho-hap/04:330,340,350,361,373,413,507,567,628,653,699` (tray_goldfish, tray_ant, explore_crabs, q1_worm, explore_insects, explore_tadpoles). Đây là **brief chữ**; JSON ảnh Discoverer chép nguyên mục gốc (không có `same_as`), nên đổi ảnh Explorer **không làm vỡ** Discoverer, nhưng khoá gốc `explore_insects`, `tray_ant`, `explore_hunt`, `explore_pets`, `explore_crabs`, `q1_worm`, `tray_goldfish`, `explore_tadpoles`, `w1_lotus` nên giữ để brief còn nghĩa.
  - Discoverer #14 bài 01 *Lưới thức ăn* (nhắc ý chuỗi thức ăn của ct): chỉ nhắc ý, không có `same_as` hay `recall_from` vào `ct`; soi Explorer không đụng.

**6. Đề xuất chia việc S (#1, 8 bài) / T (#2 + #3, 11 bài), theo bài**
| Phần | Việc nặng nhất (số liệu mục 1–5) | Chỗ phải sửa `file:dòng` |
| --- | --- | --- |
| **S gn/01** | K14 4 (`group` 8); Học 2 ô > 15 (có nhãn); `w1` 151 chỗ mượn: **không đổi ảnh** | `:20`, `:108`, `:179`, `:317` (từ); `:179`, `:203` (ô > 15); `_topic.md` |
| **S gn/02** | K14 5 (+`human` ở `group`); `age_words_en` | `:15`, `:26`, `:180`, `:191`, `:337`; `:460`; `:128`, `:175` (ô > 15) |
| **S gn/03** | K14 3; phủ định nhãn Học; K10 (đáp án gecko `:398`, rùa `:499` theo S, T) | `:14`, `:25`, `:176`; `:136`; `:114`, `:136` (ô > 15) |
| **S gn/04** | K14 3 (đạt nếu nhận tadpoles là tên giai đoạn, còn 2 từ khái niệm) | `:15`, `:28`, `:207`; `:181` (ô > 15) |
| **S gn/05** | K14 2 (đạt mặc định, `compare` thêm ở `group`); `hint_too_long`; phủ định `prompt` | `:369`; `:412`; `:125`, `:168`, `:189` (ô > 15) |
| **S gn/06** | K14 5 (herbivore, carnivore, omnivore, plant, insects*) → nặng nhất sau gn/08 | `:27`, `:156`, `:211`; 0 ô > 15; ý ghép hoà ý 2 (không có cảnh báo) |
| **S gn/07** | K14 5; 3 ô > 15; K16 "ten legs" của cua, "six legs" (theo S, T) | `:21`, `:219`, `:244`, `:615`; `:146`, `:219`, `:241` (ô > 15) |
| **S gn/08** | K14 **6 (!), `group` 12 (!)** → nặng nhất; `age_words_en`; phủ định `prompt` ×2 | `:29`, `:144`, `:212`, `:452`, `:653`; `:119`; `:484`, `:534`; `:163`, `:187`, `:212` (ô > 15) |
| **T sv/01** | 1 ý chính `same_best_group`; ảnh `twice_in_run` (`q1_ball` 4 lần) | `:29` (ý 3); `:336`; `:136`, `:178` (ô > 15); `:622` thẻ Thưởng "one day" |
| **T sv/02** | ý chính 1; `option_and_card` (`q3_vine`); ô > 15 ×3 | `:27`; `:406`; `:126`, `:148`, `:190`; `:190` nhãn "Not alive" |
| **T sv/03** | K14 0; `option_and_card` ×2; phủ định `prompt`; ô > 15 ×2 | `:311`, `:321`; `:350`; `:115`, `:158` |
| **T sv/04** | K14 3; ý chính 2, 3 | `:15`, `:213`, `:216`; `:30`, `:32`; `:152`, `:193` |
| **T sv/05** | ý chính 2, 3 (0 điểm chung); ô > 15 ×3 | `:30`, `:32`; `:114`, `:134`, `:155` |
| **T sv/06** | K14 3 (`group` 5); ý chính 3; `option_and_card` ×2; ô > 15 ×4 | `:15`, `:142`, `:296`; `:32`; `:336`, `:354`; `:137`, `:158`, `:179`, `:200`; `:258` nhãn Chơi |
| **T sv/07** | K14 **4 (rubbish, harm, gently, protect: chữ thường, máy đếm)**; `age_words_en` | `:30`, `:162`, `:488`; `:512`; `:165` (8 từ); `:141`, `:162`, `:184` (ô > 15) |
| **T ct/01** | ý chính 2 (`no_shared_words`); `twice_in_run` | `:28`; `:85`; `:159`, `:202` (ô > 15); `group` thêm owl, sounds, zebra |
| **T ct/02** | K14 3; `option_and_card` (cabbage); lệch khung `vocab.food_chain` | `:15`, `:30`, `:119`; `:336`; `:181` (ô > 15) |
| **T ct/03** | `twice_in_run` ×2, `option_and_card`; lệch khung `vocab.role` | `:108`, `:330`, `:320`; `:198` (ô > 15) |
| **T ct/04** | ý chính 2; `option_and_card` ×2; ô > 15 ×4 | `:28`; `:72`, `:502`; `:135`, `:156`, `:177`, `:201` |
- Khối lượng ước: **S ≈ 8 bài với K14 nặng (6 trong 8 vượt hẳn, 7/8 có ô > 15 từ)** vì chủ đề gọi tên; **T ≈ 11 bài với 9 `key_point_picture`, 4 `twice_in_run`, 9 `option_and_card` (ảnh/chọn lựa)**. Chia hiện tại **cân về số bài (8 / 11) nhưng không cân về nặng K14 (S 17 từ trên trần ở mặc định: 2+3+1+1+3+3+4; T 5 từ: 1+1+2+1)**; T thay vào đó nặng việc ảnh (ảnh = designer). Đề xuất giữ S, T như ticket; nếu pm muốn cân, chuyển `gn/06` (K14 5, 0 ô > 15) hoặc `gn/05` sang T. 
- `_topic.md` (phần S: `gn/_topic.md`, T: `sv`, `ct`): `sv/_topic.md:90–145` và `ct/_topic.md:66`, `:81` còn `topic_play_variety`/`topic_play_repeat` (mục 2, nợ cũ, ngoài phạm vi trừ khi pm nhận).
- **Thứ tự làm đề xuất (K14 là dây chuyền):** S xong gn/01 → 08 trước; T chờ chốt K14 mới đụng sv/04–07 (bỏ `plant`/`wings` ở #1 làm sv/01, 02 và gn/05… đổi theo). Dev chạy `terms --group explorer` (mặc định và `--unbold group`, cả nhóm 64 bài) ngay sau vòng 1 của S, T để pm quyết từng từ.

**7. Việc dev cần pm chốt trước khi chấm**
1. Có mở rubric K1/K5/K8 cho Explorer trong `rubric.ts` không (mục 0, ước 0,5 ngày; **không mở thì tiêu chí "`rubric_axis_question` = 0" đạt giả, 0/19 bài có `> Câu hỏi trục:`**)? Dev làm được trước vòng 1 nếu pm đồng ý.
2. Có thêm `screen_words_en` (≤ 15 từ mỗi màn) và `rubric_basis_missing` (K10 `> dựa trên ô`)? Mỗi cái ≤ 0,5 ngày; hoặc tester đếm bằng grep.
3. Cách đo "màn Học ≤ 15 từ": có tính `label` (app đọc nó) hay không (43 ô vượt hay 0).
4. Mã `image_reused` nào tính vào "không tăng": chỉ `twice_in_run` và `option_and_card` (13 dòng) hay cả `places_in_lesson` (34 dòng).
5. K14: miễn "tên con vật cụ thể" (máy chưa có miễn; mục 1 nói số còn lại) hay nâng #1 lên 3 (S, T câu hỏi 1); ghi `> K14:` miễn theo bài chỉ giúp lệnh `validate`, không đổi bảng `terms`.
6. Nợ cũ ngoài phạm vi nhưng chạm: `topic_play_variety`/`topic_play_repeat` của `sv` (1 dạng Chơi cả chủ đề), `ct` (2 dạng).

### pm chốt ngưỡng Explorer (10/12)
Đọc: phản biện S + T, số trước dev, `learning-philosophy.md` mục 3.1, 6; `content/TEMPLATE.md` mục A (Chữ cho trẻ, Phản hồi, Luật soạn câu Explorer, `fact`); `syllabus-progression.md:286`, `:289`. Thước: bé 5–7 nghe một lần, nhìn hình là hiểu; sửa chỗ cản hiểu thật, không tạo sửa vô ích; ngưỡng khác TEMPLATE thì chọn một bên và ghi. Bảng chốt ở mục "Ngưỡng Explorer" đầu ticket; dưới đây là quyết định từng câu.

**Sửa một nhận định của số trước (→ dev, S, T): app Explorer không đọc, không hiện `prompt` của `explore_groups`.** Màn Học tự đọc nhóm đang hiện (`LessonSpeech.swift:109-117` → `explorerGroupUtterance`), nhóm đọc `label, sentence, fact` hoặc `label, sentence, examples` (`:403-405`); `explore.prompt` chỉ nằm trong danh sách nạp trước clip (`spokenShown`, `:172-173`); `ExplorerLearnStep.swift` không in `prompt`. Chú thích ở `:97` ("Học: the instruction of `explore_groups`") đã cũ (→ ios-dev sửa chú thích khi chạm file, không phải việc lô này). Phần "app đọc `label`" của dev đúng.

**Sáu câu của S, T**
1. **K14: chọn cách riêng, gần (1) của S, T: đếm thuật ngữ khái niệm, không đếm tên thấy được** (định nghĩa ở đầu bảng: tên vật, cây, bộ phận ngoài, nói lúc hình của chính nó đang hiện). Không chọn (2) #1 ≤ 3 hay (3) miễn từng bài. Lý do: Explorer học "chỉ mặt gọi tên" (3.1, cuối lứa gọi tên 60–80 thứ); tên có hình bé hiểu ngay khi nhìn, còn tên nhóm, quá trình, quan hệ mới cần giải thích, nên trần 2 giữ đúng chỗ đó. (2) vẫn để ba tên nhóm một bài; (3) không đo được bằng máy (`rubric_term_ceiling` không đọc dòng miễn, `rubric.ts:217-219`). Đo: danh sách `explorer-picture-names-en.txt` (Explorer) + bổ sung `common-words-en.txt` (dev pha 0), rồi `terms --group explorer` mặc định ≤ 2; tester kiểm điều kiện "có hình" ở ≥ 10 từ (tiêu chí Máy kiểm). Bộ phận không thấy (gills, backbone) và tên nhóm vẫn tính. Core Explorer 2–3 (TEMPLATE) giữ: core được là tên thấy được, nên không mâu thuẫn K14.
   - Ước theo bảng dev mục 1 (mặc định) với luật mới: gn/01 2 (pets, farm animal) · gn/02 1 (mammal) · gn/03 1 (reptiles) · gn/04 2 (amphibians, gills) · gn/05 0 · **gn/06 4 (herbivore, carnivore, omnivore, insects) → vượt** · gn/07 2 (backbone, arthropod) · gn/08 2 (spiny skin, mollusc) · sv/01 1 (non-living) · sv/02 0 · sv/03 0 · sv/04 1 (habitat) · sv/05 0 · sv/06 1 (microhabitat) · sv/07 0 · ct/01 2 (graze, hunt) · ct/02 2 (food chain, arrow) · ct/03 1 (role) · ct/04 0. Số thật lấy từ mốc dev pha 0.
   - gn/06: ba tên "-vore" một bài là chỗ bé 5–7 vấp thật; S giữ tối đa hai khái niệm (ví dụ tả "eats plants and meat" thay cho tên thứ ba). Bỏ thuật ngữ đang ở Chơi hay Quiz thì bài là **dựng lại** (rubric 1.1), ghi Thảo luận, tester chấm đủ K1–K16.
2. **K3/K1: nhận** đề xuất S, T (bảng K1, K3). Tên ô là tên nhóm đạt khi ảnh ô cho thấy dấu hiệu và câu chính nói dấu hiệu ngay; hoặc tên ô là phần tả. Lý do: app hiện ảnh cùng lúc đọc tên ô, nên "chỉ cho thấy" bằng hình là thật; đọc chặt bản pm thì cả #1 trượt nặng mà bé không hiểu thêm, và tên ô còn là khoá nhóm Chơi. Định nghĩa trượt K1 hẹp lại: câu chính ô đầu là định nghĩa giải nghĩa một thuật ngữ, hoặc ảnh ô đầu không phải vật bé quen. Máy: `rubric_lead_sentence` mở cho Explorer; chỗ đạt nhờ K3 ghi `> K1, K3: <khoá ảnh> cho thấy <dấu hiệu>` (tối đa một dòng mỗi bài, chỉ ô đầu).
3. **K5: app không đọc `prompt` (đoạn sửa ở trên), nên bỏ hướng (b); giữ (a) và thêm "khuôn song song".** K5 Explorer = dòng `> Câu hỏi trục:` + ô cuối (hoặc các ô cùng) trả lời + trật tự bé theo được (mạch kể hoặc các ô cùng một khuôn câu). Không bắt câu hỏi dẫn. Lý do: Explorer không có kênh đọc câu hỏi dẫn ngoài câu chính ≤ 8 từ, đổi câu chính thành câu hỏi thì mất chỗ cho dấu hiệu; bài #1 kể các nhóm đi theo khuôn "X have Y" là cách bé nghe dễ nhất. Đổi app để đọc `prompt` là việc ios-dev, ngoài phạm vi; ai muốn thì ghi đề xuất cho lô sau. Các `prompt` "Tap each picture" giữ nguyên.
4. **Phủ định: chỉ ở `prompt`, `statement`, `instruction` và nhãn lựa chọn; trừ cụm là nhãn nhóm Học hay giỏ Chơi của chính bài.** `feedback`, giải thích "X, not Y" được (TEMPLATE mục Phản hồi dùng đúng mẫu này; rubric 1.1 K11 không áp cho `explanation_*`). Lý do: phủ định trong câu hỏi làm bé phải nghe kịp chữ "not" rồi đảo nghĩa; trong giải thích sau khi đã thấy đáp án thì "có lông, không có lông vũ" là đối chiếu giúp hiểu. Theo số dev: sửa `gn/05:412`, `gn/08:534` (S), `gn/08:484` (S: giữ được chỉ khi "no backbone" là nhãn nhóm của bài, ghi `> K11:`; không thì sửa), `sv/03:350` "Which one was never alive?" **giữ** (cụm là nhãn nhóm "Never alive" `sv/03:158`, `:224`), T ghi `> K11:`. Nhãn nhóm "Some birds cannot fly" `gn/03:136`, "Not alive" `sv/02:190`, `sv/01:238`, "Not an insect" `sv/06:258`: không phải lựa chọn, không bắt sửa.
5. **K15 bỏ "≤ 3 ví dụ" ở ô có `fact`: nhận; ô không `fact` vẫn ≤ 3** (app đọc ví dụ, kéo dài giọng đầu trang). **K6 bỏ "nhắm ≤ 6": nhận** (TEMPLATE "6–8", máy 8; 479 câu 7–8 từ đúng TEMPLATE, sửa không làm bé hiểu thêm). **Trần VI ≤ 14 âm tiết: không nhận.** Lý do: chưa có bằng chứng câu VI hiện có làm bé không hiểu; giọng đầu trang VI ≤ 12 giây (TEMPLATE luật 8, dev đo) đã chặn độ dài nghe; thêm trần mới sinh sửa hàng loạt không đo được bằng máy. Người chấm K7 vẫn đánh trượt câu VI dài khó nghe, từng câu. Nhận thêm của S, T: danh sách ≤ 3 danh từ sau một động từ là một mệnh đề. "Insects have six legs and no backbone." (`gn/07:175`) vì thế **đạt K6** nhưng **trượt K15** (hai sự kiện: một thấy được, một không), S sửa theo K15.
6. **`fact` "0 chữ số" = 0 chữ số 0–9**; được một số viết bằng chữ ≤ 10, không đơn vị (TEMPLATE `fact` luật 2; máy `fact_numbers`). Hiện 0 chữ số, đạt.

**Đề xuất khác của S, T:** K2 (`fact` không tính ý thứ hai): nhận. K10 (tên loài của đáp án được ở ô Học, thẻ Chơi bài này, bài trước; dấu hiệu phải ở ô Học hay ảnh ô): nhận; khuôn dòng `> dựa trên ô <nhãn>`, Khởi động `> ôn bài <slug>, ô <nhãn>`. K11 chữ "ba hình khác nhau rõ; đáp án quyết định bằng dấu hiệu đã học": nhận. K12: nhận phần "được nhắc dấu hiệu, không chép nguyên câu, không tên đáp án hay nhóm"; hint câu hỏi chỉ trượt khi chép/diễn lại `prompt` hoặc có/không quyết định đáp án (`gn/03:368`, `sv/03:480` trượt); "Remember the X picture" (`ct/02:51`…) **không bắt sửa** vì TEMPLATE cho nhắc tên ô khi điều cần không thấy được và app đã đọc tên ô cho bé nghe; đổi sang vật trong ảnh khi đang sửa câu đó. K13: nhận cả ba ý ("Yes!", "This is true/false." không tính 8 từ; lý do được là dấu hiệu; `order_sequence` được câu quan hệ); khuôn `true_false` `explanation_wrong` = "This is true/false." + một câu lý do. K16: nhận ("ảnh đếm được số đó"); cua "ten legs" thêm `> [CẦN KIỂM]` (mười chân gồm hai càng). "one day", "every day": mốc quen, không tính đơn vị. K-L1 → gộp vào K12, K13 (≤ 8 từ đã có máy). K-L2 → TEMPLATE luật 4 đã có, tester kiểm ở K11. K-L3 → gộp vào K6 ("`prompt` tối đa hai câu: một dữ kiện, một câu hỏi"). K-L4 → gộp vào K11. Không thêm mã mới: rubric giữ 16 mã cho mọi lứa.

**Sáu câu của dev (mục 7)**
1. **Mở K1, K5, K8, K16 cho Explorer trong `rubric.ts`: có**, dev pha 0 (D0.3). Lý do: không mở thì `rubric_axis_question` = 0 là giả.
2. **`rubric_basis_missing`: có** (D0.4), cảnh báo, chỉ Explorer. Lý do: 162 câu cần dòng mới, máy rẻ hơn tester đếm tay ở ba lô E1–E3. **`screen_words_en`: không làm mã**; dev chuyển `measure.py` thành script trong `tools/content-cli/scripts/` (D0.5) để tester chạy lại. Lý do: theo cách đo đã chốt (câu 3) hiện 0/76 ô Học và 0/162 màn vượt; một script đọc là đủ, không cần cảnh báo thường trực.
3. **Màn Học ≤ 15 từ: không tính tên ô** (TEMPLATE `fact` luật 8: "câu chính cộng `fact`, không tính tên ô"). Tên ô vẫn tính vào giọng đầu trang ≤ 12 giây. Lý do: TEMPLATE là luật đã chạy trên app; tính tên ô làm 43 ô "vượt" trong khi giọng đầu dài nhất ≈ 6 giây, bé không chờ lâu hơn.
4. **`image_reused`:** `twice_in_run` 4 → 0 và `option_and_card` 9 → 0 (luật TEMPLATE, tiêu chí đã có); `places_in_lesson` 34 → **không tăng** (không bắt về 0 ở lô này). Lý do: hai mã đầu để bé trả lời bằng trí nhớ thay vì dấu hiệu; mã thứ ba là dùng lại trong một bài, không cản hiểu.
5. **K14:** như câu 1 của S, T (danh sách tên thấy được, không nâng trần, không miễn từng bài). Bài còn vượt sau sửa: pm nhận từng từ ở Quyết định, có lý do.
6. **`topic_play_variety`/`topic_play_repeat` `sv`, `ct`:** nhận là nợ, ngoài phạm vi (không đổi dạng Chơi), không tăng; pm ghi vào SK-125 xét sau E3.

**Danh sách từ, bản đầu pm duyệt 10/12** (dev nạp ở D0.1, D0.2; từ khác phát sinh ở A1 dev đề xuất, pm duyệt từng từ):
- `explorer-picture-names-en.txt` (chỉ Explorer; điều kiện "có hình lúc nói" do người chấm, tester kiểm): dolphin, bat, shrimp, crab, millipede, centipede, octopus, starfish, jellyfish, sea sponge, tadpole, caterpillar, grasshopper, mudskipper, earthworm, cricket, penguin, gecko, kitten, puppy, chick, owl, zebra, mangrove, cactus, moss, vine, sensitive plant, fern; bộ phận ngoài: fur, feathers, scales, fins, shell, beak, wings, trunk, tail, stem, roots, bark.
- Thêm vào `common-words-en.txt` (mọi nhóm; chỉ làm giảm K14): plant, rubbish, harm, gently, protect, plastic, compare, feed, mud, pond, branch, air, light, sounds, rocks, flows, shade, soil, human.
- **Vẫn tính (không vào danh sách nào):** pets, farm animal, wild animal, mammal, reptile, amphibian, insect, arthropod, mollusc, herbivore, carnivore, omnivore, backbone, gills, spiny skin, brain, heart, hatch, breathe, habitat, microhabitat, non-living, food chain, arrow, role, graze, hunt.

**Việc dev pha 0** (→ dev; chạy song song với S, T chấm; **xong trước A1**; không sửa `content/`; không chạy khi ios-dev build/test; ước 1–1,5 ngày)
- D0.1 Thêm `tools/content-cli/data/explorer-picture-names-en.txt` (luật gốc từ, số nhiều như `common-words`), chỉ áp khi nhóm là `explorer`, cho cả `terms` và `rubric_term_ceiling`. Bảng `terms` in riêng dòng "tên thấy được (không tính)" của mỗi bài để tester thấy từ nào được bỏ qua.
- D0.2 Thêm các từ pm duyệt vào `tools/content-cli/data/common-words-en.txt`. In danh sách bài Discoverer, Scientist có K14 máy đổi (chỉ được giảm).
- D0.3 `validate/rubric.ts:223`: cho `explorer` đi nhánh Discoverer: `rubric_key_point_name`, `rubric_axis_question`, `rubric_lead_sentence` (câu chính ô đầu), `rubric_number_density` (mỗi ô; Explorer ô có `fact` thì đếm câu chính + `fact`, không đếm `examples` vì app không đọc). Lệnh miễn `> K1, K3:`, `> K8:`, `> K16:` chạy như Discoverer.
- D0.4 Mã mới `rubric_basis_missing` (cảnh báo, chỉ Explorer): mỗi `### w<n>`, `### q<n>` không có dòng `> dựa trên ô ` hoặc `> ôn bài ` trong khối của nó.
- D0.5 Chuyển `measure.py` (scratchpad E1) vào `tools/content-cli/scripts/` (tên do dev đặt), chỉ đọc: ô Học câu chính + `fact` > 15 từ EN; màn Khởi động/Quiz `prompt` + `instruction` + `statement` > 15; giọng đầu trang ước EN (0,4 s/từ) và VI (0,27 s/âm tiết) + 0,4 s nghỉ mỗi đoạn cho tên ô + câu chính + `fact`; ký tự EN, VI dài nhất ô Học. In `file:dòng`. Lệnh chạy dán vào Thảo luận.
- D0.6 Fixture cho mỗi mã mới và hai danh sách (ca Explorer đạt và trượt), README `content-cli`; test `content-cli` xanh; `validate --min-app-version 0.4.0` toàn kho 0 lỗi.
- D0.7 Chạy lại trên HEAD (trước sửa của S, T, hoặc tách riêng phần đã sửa): `terms --group explorer` (mặc định và `--unbold group`, 64 bài) và `validate` Explorer theo mã. Dán **mốc "trước" mới**: theo bài cho lô, theo mã cho #4–#10 (nợ E2, E3, dự kiến ~45 `rubric_axis_question`, ~380 `rubric_basis_missing`).
- Xong là: D0.1–D0.7 có `file:dòng` hay lệnh + số ở Thảo luận; tester xem diff `tools/content-cli` (nhẹ, không chấm rubric).

**S, T bắt đầu chấm ngay, không chờ dev.** Chấm và sửa bằng người theo bảng chốt; máy đo lại ở A1 sau pha 0.
- Cả hai: thêm `> Câu hỏi trục:` (19 bài), `> dựa trên ô` / `> ôn bài` (162 câu), dòng tự chấm; 4 câu > 8 từ (`gn/02:460`, `gn/05:369`, `gn/08:119`, `sv/07:512`).
- S: gn/01 → gn/08 theo thứ tự; **gn/06 là bài K14 duy nhất vượt thật**, quyết bậc sớm (dựng lại nếu bỏ thuật ngữ ở Chơi/Quiz). Không đổi khoá `w1` của gn/01 và `q6` của gn/02 (151 và 26 chỗ mượn).
- T: không cần chờ S (sv, ct ước đều ≤ 2 theo luật mới); gửi designer sớm 13 chỗ ảnh (`twice_in_run` 4, `option_and_card` 9); 9 `key_point_picture`; đổi ô ghép thì báo ios-dev sửa `table`.

**Đề xuất đổi tài liệu, chép khi E1 nghiệm thu** (TEMPLATE là vùng content-editor; ba tài liệu kia là vùng pm)
- T1 `content/TEMPLATE.md:64` "Explorer ≤ 6–8" → "Explorer ≤ 8 (máy `max_words_en`; SK-161 bỏ mức nhắm thấp hơn)".
- T2 `content/TEMPLATE.md:68` câu "Rubric áp cho Discoverer và Scientist; Explorer soi sau, ngưỡng riêng." → "Explorer áp ngưỡng riêng (`learning-philosophy.md` mục 6, bảng Explorer, SK-161): K14 đếm thuật ngữ khái niệm, tên thấy được trong hình không tính (`explorer-picture-names-en.txt`)."
- T3 `content/TEMPLATE.md:185` ô `hint` Explorer: thêm "được nhắc dấu hiệu của câu chính, không chép nguyên câu; không câu hỏi chép lại `prompt`".
- T4 `content/TEMPLATE.md:186-187` ô `explanation_*` Explorer: thêm "'Yes!', 'This is true/false.' không tính vào tám từ; lý do được là dấu hiệu thấy được; `true_false`: 'This is true/false.' + một câu lý do; `order_sequence`: 'The order is …' + một câu quan hệ".
- T5 `content/TEMPLATE.md:232` (luật 3): thêm "`prompt` tối đa hai câu: một dữ kiện và một câu hỏi"; luật 5 hoặc luật mới: phạm vi phủ định (`prompt`, `statement`, `instruction`, nhãn lựa chọn; trừ nhãn nhóm của bài). Mục "Lời đọc ở `## Học`" (`:73`) thêm Explorer: câu hỏi trục, trật tự ô (mạch kể hoặc khuôn song song), dòng `> dựa trên ô`.
- P1 `docs/learning-philosophy.md:162` "Áp cho Discoverer và Scientist; Explorer soi ở cuối giai đoạn 2 với ngưỡng riêng…" → "Explorer áp ngưỡng riêng ở 6.6 (SK-161)"; thêm mục 6.6 chép bảng chốt.
- P2 `docs/learning-philosophy.md:166` (Từ dùng trong mục này): thêm "tên thấy được" và "thuật ngữ khái niệm" (Explorer).
- P3 `syllabus-progression.md:286` ô Explorer "≤ 6–8" → "≤ 8"; `:289` ô Explorer "2" thêm "(thuật ngữ khái niệm; tên thấy được không tính, SK-161)".

### content-editor S: quyết bậc gn/06 (10/12, ghi sớm theo lệnh pm; bảng đủ ở `### content-editor S vòng 1` khi xong)
- `gn/06` *Con vật ăn gì?* = **dựng lại** (bỏ một thuật ngữ ở ô Học, Từ vựng, Quiz q5). Lý do: K14 máy 3 khái niệm (herbivore, carnivore, omnivore) + insects chữ không đậm ở ví dụ ô "Different food". Giữ **herbivore, carnivore** (hai nhóm có ảnh rõ, Discoverer *Khủng long ăn gì* bài 04 dạy lại hai từ này); bỏ **omnivore** (nhóm khó nhất, chỉ cần "eat both" đã là nhãn ô). Ô "Eat both" nói "Some animals eat plants and meat."; Từ vựng bỏ `omnivore`; q5 đổi câu hỏi (bump `version`, điều được hỏi đổi); VI vẫn dùng "ăn tạp" (nhãn ô). "insects" ở ví dụ ô 1 đổi sang "ants".
- Hệ quả (grep `omnivore` trong `.md`): chỉ `gn/06`, `gn/08:117` ("A hen is an omnivore." trong `explanation_wrong`, S sửa), `gn/_topic.md` và `scientist/da-dang-su-song/_topic.md:217` (ghi chú). Không md nào ngoài lô dạy từ này, nên K14 Discoverer, Scientist không tăng (dev A1 xác nhận bằng `terms`). Khoá ảnh `vocab.omnivore` trong `content/images/explorer/goi-ten-va-nhom-dong-vat/con-vat-an-gi.json:412` thành khoá mồ côi khi bỏ từ: **việc cho dev/designer** (xoá khoá hay giữ cho tới khi `images check` báo; không `same_as` nào trỏ vào khoá này theo bảng dev).

### content-editor S vòng 1 (10/12)
Phạm vi: Explorer #1 `gn/01`–`gn/08` + `gn/_topic.md`. Tất cả vẫn là nháp AI. Chưa chạy máy (`terms`, `validate`): cột K14 là dự kiến theo ngưỡng pm. Mọi bài đã có: câu hỏi trục dưới `## Học`, `> dựa trên ô` mọi câu Quiz, `> ôn bài …, ô …` mọi câu Khởi động, dòng `> K1–K16 (SK-161, 10/12)` dưới Ý chính, dòng trạng thái đổi sang ghi chú lô.

| Bài | Bậc | Đã đổi | K14 dự kiến | Bump `version` | Việc cho designer / dev / pm |
| --- | --- | --- | --- | --- | --- |
| gn/01 Con vật nuôi trong nhà | sửa tại chỗ | Câu trục, dòng K, dựa/ôn; w2 giải thích bỏ "wings"; hint q2, q3, q5 thành "Remember the … picture."; giải thích q1, q4, q5, q6 chữ lại; feedback q6_croc. Không đụng `w1` (151 bên mượn) | 2 (pets, farm animal); "wild animal" dev xem máy có tính | không | dev: xác nhận đếm "wild animal" |
| gn/02 Động vật có vú | sửa tại chỗ | Dòng K1,K3 (`explore_fur`), câu trục; hint w2, q3, q5, q6; giải thích q1–q6 chữ lại (q3 "A buffalo has a calf, not an egg."). Không đụng `q6` (26 bên mượn) | 1 (mammal); 2 nếu máy không nhận "dolphin" là tên thấy được | không | dev: dolphin có nằm trong danh sách tên thấy được không (đang có) |
| gn/03 Chim và bò sát | sửa tại chỗ | Dòng K1,K3 (`explore_birds`); câu chính ô chim cánh cụt "A penguin is a bird that swims." (VI "…biết bơi rất giỏi"); hint w1, q2, q3, q5; giải thích w1, w2, q1, q2, q4, q5, q6 | 1 (reptile) | không | ios-dev/dev: clip EN+VI mới cho câu chính ô chim cánh cụt (chữ đổi, không bump vì không phải câu hỏi) |
| gn/04 Cá và lưỡng cư | sửa tại chỗ | Câu trục; hint w1, w2, w3, q4, q5; giải thích chữ lại; q5 bỏ ý "không vảy" (chỉ ở ví dụ app không đọc); q6 "A baby dolphin drinks its mother's milk." | 2 (amphibians, gills) | không | dev: xác nhận "gills" tính một khái niệm |
| gn/05 Cơ thể các con vật | sửa tại chỗ | Câu trục; hint q3 rút còn bảy từ, hint khác thành "Remember the … picture."; giải thích w1, w2, q2 chữ lại; **q4 đổi điều được hỏi**: "Which animal with wings is a mammal?" (đáp án dơi) | 0–1 (body part nếu máy tính) | **q4: 1 → 2** | dev/ios-dev: clip EN+VI mới cho q4 (prompt, giải thích). pm: nhắc `table` nếu có test theo prompt |
| gn/06 Con vật ăn gì? | dựng lại (ghi sớm ở trên) | Bỏ `omnivore`: Ý chính 2 "Plant-eaters eat only plants. Meat-eaters eat other animals."; ô Eat both "Some animals eat plants and meat."; bỏ khối Từ vựng omnivore; ví dụ "insects" → "ants"; **q5 đổi** "Egrets eat fish, so they eat plants and meat." (Sai); hint, giải thích w1, w3, q2–q4, q6 chữ lại | 2 (herbivore, carnivore) | **q5: 1 → 2** | designer/dev: khoá ảnh `vocab.omnivore` mồ côi (content không xoá). ios-dev: `KeyPointPicturesTests` bảng ý chính của gn/06 (ý hai đổi chữ); clip EN+VI mới cho Ý chính 2, ô Eat both, q5. dev A1: chạy lại `terms` Discoverer, Scientist |
| gn/07 Côn trùng và con vật nhiều chân | sửa tại chỗ | Câu trục; dòng K1,K3 (`t_rex`) ; **K15**: câu chính ô Insects tách còn "Insects have six legs.", `fact` mới "An insect has no backbone inside." (bỏ `fact` châu chấu nghe bằng bụng, không ai hỏi lại); hint w2, q4, q6 hết câu có/không hay chép ý chính; giải thích w1, w2, q2, q3, q4, q6 chữ lại; w1 bỏ chữ "Eat both" cũ trong `explanation_wrong` ("It eats rice and snails."); cua "ten legs" thêm `> [CẦN KIỂM]`; **bỏ Từ vựng `arthropod`** (K14) | 2 (backbone, insect); thành 3 nếu máy không nhận "centipede" ở `fact` cảnh báo là tên thấy được | không | dev/designer: khoá ảnh `vocab.arthropod` mồ côi (không đổi `tray_shrimp`, `q1_shrimp`). dev A1: chạy lại `terms` Scientist `da-dang-su-song/03` (ghi chú dòng 160 "arthropod đã là core Explorer" nay lệch; nếu K14 tăng quá trần thì pm quyết). ios-dev: clip mới cho câu chính, `fact` ô Insects. tester: K10 của q5 (ý "chân gập ở khớp" chưa nằm trong chữ ô nào, chỉ trong ý chính 3 và ảnh); nếu không nhận thì S thêm vào `fact` ô Lots of legs vòng 2 |
| gn/08 Ốc, bạch tuộc và con vật biển | sửa tại chỗ | Câu trục; w3 `explanation_wrong` bỏ "omnivore", `feedback_false` còn sáu từ; w1 bỏ "scorpions"; hint q1, q3, q4, q5, q6 chữ lại; giải thích q2, q3, q6 chữ lại. K11: **q4** thành "Which animal has spiny skin, like a starfish?" (đáp án nhím biển; feedback cá heo, cá vàng đổi theo), **q5** thành "Which one is an animal?" (bỏ "None of them can walk.") | 2–3 (spiny skin, mollusc; brain ở `fact` bọt biển nếu máy tính; khi 3 thì bỏ khối `mollusc` `extra`) | **q4: 1 → 2; q5: 1 → 2** | ios-dev: clip EN+VI mới (q4, q5 prompt, hint, giải thích; w3 giải thích, feedback). tester: q5 sau khi bỏ câu mở còn đủ DOK 2 không (S cho là đủ vì bọt biển giống cây, đá; nếu không thì đổi dương xỉ, đá cuội sang hai con vật ở biển, cần pm chốt) |

**Bump `version` (tổng 5 câu):** gn/05 q4, gn/06 q5, gn/08 q4, gn/08 q5 (ba lý do: điều được hỏi đổi hoặc bỏ phủ định). Dev ghi lại nếu cần reset tiến trình học sinh đã làm các câu này.

**`[CẦN KIỂM]` mới ở vòng này:** gn/07 cua "ten legs" · "mười chân" (gồm hai càng; ảnh cua đồng thấy tám chân bò, hai càng). Ngoài ra không có số liệu mới.

**Chưa làm / để người khác:** (1) Không chạy `terms`, `validate`, grep đếm cuối cùng bằng máy (S chỉ có Read/Grep/Edit): dev chạy A1 và báo K14 thật, chủ yếu ba chỗ chưa chắc ở bảng trên. (2) Khối `feedback` thẻ Chơi dạng câu có/không ("Look! Does it have feathers and a beak?") ở gn/03, gn/08 giữ vì K12 chỉ nói gợi ý; pm xem có áp cho cả `feedback` thẻ không. (3) Không đụng mục chờ Duy; không đổi khoá ảnh nào bên khác mượn (`w1` gn/01, `q6` gn/02, `tray_ant`, `explore_millipedes`, `q4_butterfly`).

### T → designer (10/12)
Phạm vi: Explorer #2 `sv/01`–`sv/07`, Explorer #3 `ct/01`–`ct/04`. Biên tập sửa brief, `alt` trong md; designer sửa JSON ảnh (`content/images/explorer/...`). Sửa hai lỗi: ảnh hiện ba lần trong lượt Khởi động + Quiz (`twice_in_run`), ảnh vừa là lựa chọn vừa là thẻ `order_sequence` (`option_and_card`). Mọi khoá cũ dưới đây không bài khác mượn (đã grep `content/`).

**Ảnh mới cần tìm (tám, đều là thẻ `order_sequence` dọc khoảng 0,72:1, brief nằm ở chính thẻ trong md):**

| # | Bài · thẻ | Ảnh | Vì sao |
| --- | --- | --- | --- |
| 1 | `sv/02` q4 `q4_vine` | cây dây leo trên giàn tre, dọc | thẻ trùng ảnh lựa chọn |
| 2 | `sv/03` q4 `q4_dry` | cành khô, dọc, khác `tray_stick`, `explore_dead` | như trên |
| 3 | `sv/03` q4 `q4_green` | cành xanh còn lá, dọc | như trên |
| 4 | `sv/06` q5 `q5_sea` | mặt biển rộng có chân trời, dọc, khác rạn san hô `q4` của *Hô hấp* | thẻ trùng ảnh `q1_sea` |
| 5 | `sv/06` q5 `q5_stone` | hòn đá trên đất ẩm, dọc, khác `explore_stone` | thẻ trùng ảnh `q1_stone` |
| 6 | `ct/02` q4 `q4_cabbage` | cả cây cải trong luống, dọc, khác `tray_cabbage` (một lá cận) | thẻ trùng `q1_cabbage`, `q3_cabbage` |
| 7 | `ct/03` q5 `q5_rice` | khóm lúa xanh đẻ nhánh, dọc, không bông chín | thẻ trùng `q1_rice`, `q4_rice` |
| 8 | `ct/04` q5 `q5_grasshopper` | châu chấu bám dọc thân cỏ, dọc | thẻ trùng ảnh `w2`, `q4_grasshopper` |

**Chỉ đổi `same_as` (không ảnh mới), khoá cũ bỏ:**
- `sv/01` q3, q5: `q3_ball` → `q3_stone`, `q5_ball` → `q5_stone` (cùng `w1_stone` của *Hô hấp*; `q5_stone` có thể `same_as` `q3_stone`).
- `sv/03` q3: `q3_dry_leaf` → `q3_stick` (`same_as` `tray_stick`).
- `ct/01` q1: `q1_goldfish` → `q1_dog` (`same_as` `tray_dog`); q3: `q3_owl` → `q3_zebra` (`same_as` `tray.tray_zebra`).
- `ct/03` q1: bỏ `q1_owl`, `q1_mouse`, thêm `q1_buffalo` (`same_as` `w1_buffalo` của *Khủng long*), `q1_hen` (`same_as` `w3_hen` của *Khủng long*); q3: `q3_rice` → `q3_cabbage` (`same_as` `chuoi-thuc-an-la-gi/tray_cabbage`); ảnh câu q2 đổi sang `ho-hap/vi-sao-ta-phai-tho/w1` (ruộng lúa).
- `ct/04` q5: thẻ `q5_rice` `same_as` `moi-loai-mot-vai/q5_rice` (ảnh mới số 7); `q5_grasshopper` là ảnh mới số 8.

**Giữ khoá:** `tray_cabbage` (ct/02), `explore_hunt`, `tray_zebra`, `tray_hat` và mọi khoá `recall_from` trỏ tới; chỉ bỏ các khoá đã nêu. Nếu đếm 13 chỗ của pm không khớp tám ảnh mới cộng chín `same_as` ở trên, báo lại, biên tập đối chiếu.

### content-editor T vòng 1 (10/12)
Phạm vi: Explorer #2 `sv/01`–`sv/07`, Explorer #3 `ct/01`–`ct/04`, hai `_topic.md`; nợ SK-160 "Cốt-xta Ri-ca" → "Cô-xta Ri-ca" (chỉ VI, ba chỗ, không bump). Tất cả vẫn là nháp AI. Chưa chạy máy (T chỉ có Read/Grep/Edit): cột K14 và bảng ghép ý chính là dự kiến, dev đo lại. Mọi bài đã có: câu hỏi trục dưới `## Học`, `> dựa trên ô` mọi câu Quiz, `> ôn bài <slug>, ô <nhãn>` mọi câu Khởi động, dòng `> K1–K16 (SK-161, 10/12)` dưới Ý chính, dòng trạng thái đổi sang ghi chú lô. Chơi giữ nguyên (nợ giỏ đã chấp nhận).

| Bài | Bậc | Đã đổi | K14 dự kiến | Ý chính → ô (bảng `KeyPointPicturesTests.table`) | Bump `version` | Việc cho designer / dev / ios-dev / pm |
| --- | --- | --- | --- | --- | --- | --- |
| sv/01 Vật sống hay không sống | sửa tại chỗ | Ý 2 "Animals and plants grow and need water."; trục, K, ôn/dựa; hint, giải thích; q3, q5 đổi lựa chọn quả bóng → hòn đá | dev đo | [1,3,4] (cũ khác) | **q3, q5: 1 → 2** | designer: `same_as` ở trên; ios-dev: sửa hàng bảng |
| sv/02 Vật sống nào cũng cử động | sửa tại chỗ | Ô 1 "Animals walk, swim, fly and hop."; trục, K, ôn/dựa; hint, giải thích; thẻ `q4_vine` ảnh dọc mới | dev đo | [1,2,4] | không | designer: ảnh số 1 |
| sv/03 Đang sống, đã chết, chưa từng sống | sửa tại chỗ | Trục, K, `> K11:` cho "never" ở q6 (giữ, vì là nhãn giỏ của bài); ôn/dựa; hint q3 "Remember the smooth stone.", q6; q3 `q3_dry_leaf` → `q3_stick`; thẻ `q4_dry`, `q4_green` ảnh dọc mới; giải thích q6 | dev đo | [1,2,3] | **q3: 1 → 2** | designer: ảnh số 2, 3; `q3_stick` |
| sv/04 Nơi sống của con vật | sửa tại chỗ | Cả ba ý chính viết lại ("Doucs live in forests. Starfish live in the sea."; "A pond gives frogs food and hiding places. It is a habitat."; "Sea turtles live in the sea. They find what they need there."); trục, K, ôn/dựa; hint, giải thích | 1; thành 2 nếu máy không nhận "mudskipper" là tên thấy được (ô mangrove không có ảnh cá) | [2,1,3] (**hàng mới**) | không | ios-dev: thêm hàng; clip mới cho ba ý chính |
| sv/05 Nơi sống của cây | sửa tại chỗ | Ba ý chính viết lại ("A lotus grows in a pond."; "A cactus keeps water inside. It grows in dry sand."; "Mangrove trees grow in salty mud. Each plant needs its own habitat."); trục, K, ôn/dựa; hint q3 "Remember what young plants need." (hint cũ nêu cả ba nhu cầu) | dev đo | [1,2,3] | không | ios-dev: sửa hàng, clip mới |
| sv/06 Những nơi sống nhỏ xíu | sửa tại chỗ | Ý 3 "Dry leaves are a tiny habitat."; trục, K, ôn/dựa; hint, giải thích; thẻ `q5_sea`, `q5_stone` ảnh dọc mới | dev đo | [1,4,2] (bảng đang [1,4,3]) | không | designer: ảnh số 4, 5; ios-dev: sửa hàng |
| sv/07 Con vật nhỏ cần gì | sửa tại chỗ | Câu chính ô Look gently tách hai câu (hết 9 từ "grown-up"); trục, K, ôn/dựa; hint w2, q1, q2, q3, q4, q5; giải thích q1, q2, q4, q6; `q5_water_dish` feedback rút còn 7 từ | 0 | [1,3,4] (không đổi) | không | ios-dev: clip mới cho câu chính ô Look gently |
| ct/01 Con vật kiếm ăn thế nào | sửa tại chỗ | Ý 2 "A buffalo grazes. An owl hunts." (cũ chỉ chung một từ với ô); trục, K, ôn/dựa; hint w1, w2, q1–q6; giải thích chữ lại; q1 `q1_goldfish` → `q1_dog`, q3 `q3_owl` → `q3_zebra` | 2 (graze, hunt) | [1,2,4] (cũ không ghép) | **q1, q3: 1 → 2** | designer: `same_as` ở trên; ios-dev: sửa hàng |
| ct/02 Chuỗi thức ăn là gì | sửa tại chỗ | Trục, K, ôn/dựa; hint w1, q1–q6; giải thích chữ lại; **w2** "A mouse is a mammal." → "A mouse has fur." (bỏ khái niệm thứ ba); thẻ `q4_cabbage` ảnh dọc mới | 2 (food chain, arrow) | [1,4,3] (không đổi) | **w2: 1 → 2** | designer: ảnh số 6; ios-dev: clip mới cho w2; pm: `_topic.md` đã sửa bảng Đúng/Sai |
| ct/03 Mỗi loài một vai | sửa tại chỗ | Trục, K, ôn/dựa; hint w2, q2–q4; giải thích chữ lại; q1 hai lựa chọn con vật → trâu, gà; q3 `q3_rice` → `q3_cabbage`; ảnh câu q2 đổi; thẻ `q5_rice` ảnh dọc mới | 2 (role, food chain) | [1,2,4] (không đổi) | **q1, q3: 1 → 2** | designer: ảnh số 7 và `same_as` ở trên |
| ct/04 So sánh các chuỗi thức ăn | sửa tại chỗ | **Ý 2** "A plant is food for many animals." (cũ "One animal can be in many chains." chỉ chung hai từ chức năng); trục, K, ôn/dựa; hint w3, q2, q3, q4, q6; giải thích chữ lại; thẻ `q5_grasshopper` ảnh dọc mới; thẻ `q5_rice` mượn ảnh bài 3 | 2 (compare, food chain); `same`, `different`, `both` là chữ thường | [1,2,4] (cũ ý 2 không ghép) | không | designer: ảnh số 8; ios-dev: clip mới ý 2; pm: ý "một con vật có mặt trong nhiều chuỗi" còn ở `fact` ô Compare, q2, q4, q5, không còn ở ý chính, báo nếu muốn giữ |

**Bump `version` (tổng 8 câu):** sv/01 q3, q5; sv/03 q3; ct/01 q1, q3; ct/02 w2; ct/03 q1, q3. Lý do: đổi lựa chọn hay điều được hỏi (câu hỏi thật sự đổi). Các thẻ `order_sequence` đổi ảnh không bump.

**Việc cho ios-dev (`KeyPointPicturesTests.table`):** sv/01 [1,3,4], sv/04 [2,1,3] (hàng mới), sv/06 [1,4,2]; đối chiếu sv/02, 05, ct/01, ct/04 theo cột trên (nếu bảng đang ghi cách ghép cũ). Clip EN + VI mới: ý chính sv/01 ý 2, sv/04 ba ý, sv/05 ba ý, sv/06 ý 3, ct/01 ý 2, ct/04 ý 2; câu chính ô Look gently sv/07 (hai câu); ô Học sv/02 ô 1; ct/02 w2 prompt, mọi hint, giải thích đã chữ lại.

**Việc cho dev:** đo K14 thật (`terms`), `--key-points`, `images check` (`twice_in_run`, `option_and_card`) cho 11 bài; bốn chỗ chưa chắc: sv/04 "mudskipper", ct/01 `food`, ct/04 `compare`/`same`, đếm "habitat" ở sv/04–07. Chờ dev gỡ khoá ảnh mồ côi (liệt kê trong mục T → designer).

**Gửi S (ôn bài):** T trỏ vào nhãn ô #1 ở: `con-vat-an-gi` (Plant-eaters, Meat-eaters), `con-vat-nuoi-trong-nha` (Pets), `con-trung-va-con-vat-nhieu-chan` (Insects, Spiders), `dong-vat-co-vu` (Hair or fur), `chim-va-bo-sat` (Birds, Reptiles). Nếu S đổi tên các ô này (chữ nhãn) thì báo T hay pm sửa dòng `> ôn bài`.

**`[CẦN KIỂM]` mới:** không có số liệu mới. Các câu cũ (ví dụ thằn lằn phơi nắng ở sv/07 q6, cá vàng, ếch ăn côn trùng) giữ cờ.

**T sau designer (10/12):** đã sửa brief/alt trong md theo ảnh designer chọn: sv/03 `q4_dry` (lá khô trên cỏ); sv/02 `q4_vine` (giàn, không còn "giàn tre"; alt "A vine climbing a trellis"); sv/06 `q5_stone` (`[hình vẽ]` giấy cắt, alt "A grey stone on damp soil") và `q5_sea` (bỏ "sóng nhỏ", alt "Open blue sea and horizon"); ct/04 `q5_grasshopper` (châu chấu nâu bám thân cây, alt "A brown grasshopper on a plant stem"); ct/02 `q4_cabbage` (cả cây cải bắp trên ruộng); sv/01 `q3_stone`, `q5_stone` (alt "A pebble on the sand" · "Hòn cuội trên cát"); ct/03 alt `q5_rice` ("Khóm lúa xanh non ngoài ruộng") và ghi chú `q1_mouse` → `q3_mouse`; con trỏ `q1_buffalo`, `q1_hen`, `q3_cabbage`, ảnh câu q2 trong md đã khớp. Không đổi lựa chọn hay điều được hỏi nên không bump thêm. Alt EN ≤ 8 từ, alt.vi không chứa chữ của câu hỏi. Lưu ý: ảnh `q5_sea` StockSnap cần người duyệt xác nhận CC0 (designer đã ghi).

**Chưa làm / để người khác:** (1) Không có Bash: chưa đếm chữ bằng máy; số từ EN tính tay, dev đo lại. (2) Chơi và `play` giữ nguyên, nợ `topic_play_variety` chấp nhận. (3) Hint feedback thẻ Chơi dạng câu có/không (như ct/01 tray) giữ, như S: K12 nói gợi ý Quiz; pm xem có áp cho `feedback` thẻ. (4) Không đụng mục chờ Duy, không commit.

### phiên chính sau S, T vòng 1 (10/12)
- **K12 có áp cho `feedback` thẻ Chơi không:** không bắt. K12 chỉ xét gợi ý Quiz/Khởi động; `feedback` thẻ Chơi dạng câu có/không (gn/03, gn/08, ct/01) giữ, vì nó hiện ngay sau khi bé đặt sai và trỏ lại dấu hiệu, không quyết đáp án hộ bé (SK-071). Tester không chấm trượt chỗ này.
- **ct/04 ý chính hai** đổi thành "A plant is food for many animals.": nhận (ý "một con vật trong nhiều chuỗi" vẫn ở `fact` ô Compare và q2, q4, q5).
- **gn/06 dựng lại (bỏ `omnivore`) và gn/07 bỏ `arthropod`:** nhận, kèm điều kiện dev pha A đo K14 Discoverer/Scientist (vd. `scientist/da-dang-su-song/03:160`) — nếu bài nào vượt trần vì mất "đã học Explorer" thì báo pm trước khi chốt.
- **Bump version** S 4 câu, T 8 câu: nhận; dev kiểm ≤ HEAD + 1. Tiến trình bé: không reset (luật SK-047, version tăng thì app coi là câu mới).
- **Ảnh:** designer làm theo `### T → designer (10/12)` (đối chiếu số: 8 ảnh dọc mới cho thẻ `order_sequence` + 9 `same_as`; ảnh mới là giấy cắt style E tự vẽ hoặc ảnh CC0/PD/CC BY, không AI) và gỡ các khoá mồ côi S, T liệt kê (`vocab.omnivore`, `vocab.arthropod`, `q3_ball`, `q5_ball`, `q3_dry_leaf`, `q1_goldfish`, `q3_owl`, `q1_owl`, `q1_mouse`, `q3_rice`) sau khi xác nhận không chủ đề nào mượn.
- Kế: designer (ngay) ‖ chờ dev pha 0 xong → dev pha A đo 19 bài → tester rubric vòng 1.

### dev pha 0 (10/12)
(dev 10/12. Không sửa `content/`, `apps/ios`; không tts/build; `pgrep` rỗng. Mốc đo trên **HEAD `282398a`** bằng `git worktree` tạm ở scratchpad (đã gỡ), chạy code mới của working tree với `--content-root` trỏ vào worktree, nên S, T sửa song song không lẫn vào số.) Xong **D0.1–D0.7**. Tester xem diff `tools/content-cli`.

**File đã đổi (tất cả trong `tools/content-cli/`)**
- D0.1: `data/explorer-picture-names-en.txt` (mới, 29 tên con vật/cây + 12 bộ phận ngoài đúng danh sách pm duyệt, nguồn/giấy phép ở đầu file); `src/terms/words.ts` (nạp danh sách, `WordLists.explorerPictureNames`), `src/terms/analyze.ts` (`LessonTerms.pictureNames`, nhãn đúng một tên giữ nguyên cả nhãn: "Sea sponge" không bị cắt thành "sponge"), `src/terms/report.ts` (chỉ **bài Explorer** áp danh sách: `analyzeGroup` truyền `pictureNames` theo nhóm; dòng text "tên thấy được, không tính", cột cuối của bảng markdown, `--json` `picture_names`). `rubric_term_ceiling` đọc `terms.candidates` nên tự theo.
- D0.2: `data/common-words-en.txt` (+19 từ, mục SK-161 ở cuối); `data/non-concept-words-en.txt` (+`eater`, **xin pm xác nhận**, lý do dưới); `src/terms/analyze.ts` (miễn cả nhãn `non-concept` đọc trên nhãn nguyên văn, trước khi cắt từ thường: mục cụm "plant eater" không còn bị vô hiệu khi `plant` thành từ thường).
- D0.3: `src/validate/rubric.ts` `:224` Explorer đi nhánh Discoverer (`rubric_key_point_name`, `rubric_axis_question`, `rubric_lead_sentence`, `rubric_number_density`); K16 Explorer: ô có `fact` đếm câu chính + `fact`, không đếm `examples`. Lệnh miễn `> K1, K3:`, `> K8:`, `> K16:` chạy như Discoverer.
- D0.4: `src/validate/rubric.ts` mã mới `rubric_basis_missing` (cảnh báo, chỉ Explorer; `hasBasisLine`, `blockSpanNotes`). Khối = từ `### w<n>`/`### q<n>` tới `##`/`###` kế, nên dòng đặt sau các `#### option` vẫn tính. Nhận `> dựa trên ô <nhãn>` hoặc `> ôn bài <tên bài>, ô <nhãn>` (hoa thường, dấu không phân biệt, cả hai mục). **Chi tiết cần pm biết:** bài mở đầu nhóm (gn/01) không có bài trước, S đang ghi `> ôn bài kiến thức nền (…), ô Animals …`; máy nhận (đòi có `, ô <nhãn>` sau tên bài, không đòi slug thật). Ghi chú văn xuôi "Ôn bài bảy của chủ đề…" (ct/01 w3) **không** tính vì thiếu `, ô`. Mã không miễn được: thêm dòng.
- D0.5: `scripts/measure-explorer.ts` (mới, TS, đọc bằng parser markdown của CLI thay cho `measure.py`), `package.json` script `measure-explorer`.
- D0.6: `test/rubric.test.ts` (+ca Explorer: `rubric_basis_missing`, K1/K3, K16 ô có `fact`, K5/K8 giờ áp; sửa 4 ca cũ "Explorer không áp"), `test/terms.test.ts` (+ca tên thấy được, từ thường, "plant eater"; sửa ca `space rock` vì `rock` thành từ thường), `test/measure-explorer.test.ts` (mới), `README.md` (mục `terms`, bảng mã rubric, bảng miễn, mục đo màn), `src/cli.ts` (help).

**Lệnh dán cho tester**
```sh
node tools/content-cli/scripts/measure-explorer.ts content/explorer/goi-ten-va-nhom-dong-vat content/explorer/sinh-vat-song-o-dau content/explorer/chuoi-thuc-an [--all] [--fail]
node tools/content-cli/src/cli.ts terms --group explorer                 # K14 mặc định; thêm --unbold group để soi
node tools/content-cli/src/cli.ts validate content --min-app-version 0.4.0 --key-points
```
`measure-explorer` in `<file>:<dòng> học_quá_15 | màn_quá_15 | giọng_quá_12s <số>` rồi tổng kết (ô Học: câu chính + `fact` > 15 từ EN, ô không `fact` cộng ví dụ vì app đọc, không tính tên ô; màn: `prompt`+`instruction`+`statement` > 15, không tính nhãn lựa chọn; giọng đầu trang EN 0,4 s/từ, VI 0,27 s/âm tiết, +0,4 s mỗi đoạn, > 12 s; ký tự EN, VI dài nhất). Trên HEAD cả 64 bài: **0 vượt**; ô Học dài nhất 15 từ; màn dài nhất 11 từ; giọng dài nhất EN 8,8 s · VI 8,5 s; ký tự dài nhất ô Học EN 55 (cay-quanh-em/04:118, ngoài lô; lô: EN 51 `sv/07:209`, VI 61 `sv/01:182`, như số trước).

**Test (trên working tree lúc ghi)**
- `npm run typecheck` sạch. `node --test` riêng: `rubric` 38/38, `terms` 59/59 (+ca mới), `measure-explorer` 6/6, `markdown` 114/114 (có "validate cả `content/`, dưới 5 giây" 3,7 s, bằng HEAD).
- `npm test` đủ: 795 test, **3 đỏ cùng một nhóm** `audio-opus.test.ts` "mẫu 1–3 vi: cùng thời lượng với opus16 của Duy, cùng PCM giải mã" (MD5 PCM khác). **Không do thay đổi này:** chạy riêng `audio-opus.test.ts` 20/20 xanh hai lần; trên worktree HEAD (code cũ) chạy gộp cũng có lúc đỏ 1 ca (771 xanh, 1 đỏ). Là test phụ thuộc thứ tự/tải ở `docs/audio-samples`, không liên quan `terms`/`validate`. Báo để tester không đổ cho pha 0.
- `validate --min-app-version 0.4.0` toàn kho trên HEAD: **0 lỗi**, 1172 cảnh báo (trước pha 0: 570; cộng mã Explorer mới `rubric_basis_missing` 532, `rubric_axis_question` 64, `rubric_lead_sentence` + `rubric_key_point_name` 17, trừ phần K14 giảm). Trên cây làm việc hiện có **1 lỗi** `md_duplicate_field` ở `gn/07:628` (`### crab`, hai trường viết hai lần): của S đang sửa, không phải pha 0.

**Đổi K14 của Discoverer, Scientist do D0.2 (HEAD; chỉ giảm hoặc giữ, không bài nào tăng)**
| Bài | trước → sau (mặc định) | Từ bỏ | Từ đổi chỗ |
| --- | --- | --- | --- |
| discoverer/be-mat-trai-dat/01 | 5 → 4 | rocks | |
| discoverer/dai-duong/05 | 4 → 4 | | "light fades" → "fades" |
| discoverer/dai-duong/06 | 3 → 3 | | "air breathers" → "breathers" |
| scientist/cac-vi-sao-va-vu-tru/06 | 2 → 1 | light-year | |
| scientist/lich-su-trai-dat-va-su-song/06 | 4 → 3 | early humans | |
`--unbold group`: thêm be-mat-trai-dat/04 7 → 5 (soil, red soil), khung-long/03 8 → 7 (mud), ho-hap/03 8 → 6 (shade, compare), khung-long/05 6 → 6 (air → space), be-mat-trai-dat/01 8 → 6 (ponds, rocks). Số bài vượt trần: Discoverer 13 → 13 (mặc định), 30 → 30 (`group`); Scientist 5 → 5, 17 → 17.
- **Cần pm biết (→ pm):** `light`, `sound`, `rock`, `air`, `plant`, `soil` là từ khái niệm của chủ đề Discoverer/Scientist (ánh sáng, âm thanh, đá, không khí); thêm vào `common-words` "mọi nhóm" làm chúng thôi được đếm ở các nhóm đó (header file này từng dặn "không tên khái niệm"). Số đo trên cho thấy hiệu ứng nhỏ (4 bài giảm 1, 3 bài đổi từ), nên tôi làm đúng lệnh; nếu pm muốn chỉ Explorer hưởng thì tách một danh sách riêng (nửa ngày).
- **`eater` vào `non-concept-words-en.txt` (xin pm xác nhận):** khi `plant`, `meat` thành từ thường, nhãn "Plant-eaters"/"Meat-eaters" (discoverer/khung-long/04:186, :207) bị cắt còn "eaters" và **tăng** K14 bài đó 3 → 4 (trái "chỉ được giảm"). "eater" không là khái niệm (khái niệm là herbivore, carnivore), nên thêm; sau đó khung-long/04 về 3.

**Mốc "trước" mới, HEAD `282398a` (D0.7), `terms --group explorer` mặc định và `--unbold group`, validate theo mã**
Toàn Explorer 64 bài: K14 **mặc định vượt 13 bài** (số trước 23): **lô 1** (gn/06), ngoài lô **12** (không đổi so với số trước: #4 01, 02, 03, 04, 06, 07 · #5 01, 02 · #7 01 · #9 06 · #10 03, 05); `--unbold group` vượt **16** (số trước 28): lô 3 (gn/04, 06, 08), ngoài lô **13** (không đổi). Tức danh sách tên thấy được chỉ hạ bài trong lô, như pm ước (gn/06 = 4: herbivore, carnivore, insects, omnivore).

| Bài | K14 mặc định | K14 `group` | Thuật ngữ mới (mặc định) | axis | basis | lead | kp_pic | term_ceiling |
|---|---|---|---|---|---|---|---|---|
| gn/01 | 2 | 2 | pets, farm animal | 1 | 8 | 0 | 0 | 0 |
| gn/02 | 1 | 1 | mammal | 1 | 8 | 1 | 0 | 0 |
| gn/03 | 1 | 2 | reptiles | 1 | 8 | 0 | 0 | 0 |
| gn/04 | 2 | 4 (!) | amphibians, gills | 1 | 9 | 0 | 0 | 0 |
| gn/05 | 0 | 0 | - | 1 | 8 | 0 | 0 | 0 |
| gn/06 | 4 (!) | 4 (!) | herbivore, carnivore, insects, omnivore | 1 | 9 | 0 | 0 | 1 |
| gn/07 | 2 | 2 | backbone, arthropod | 1 | 9 | 1 | 0 | 0 |
| gn/08 | 2 | 4 (!) | spiny skin, mollusc | 1 | 9 | 0 | 0 | 0 |
| sv/01 | 1 | 1 | non-living | 1 | 8 | 0 | 1 | 0 |
| sv/02 | 0 | 0 | - | 1 | 8 | 0 | 1 | 0 |
| sv/03 | 0 | 0 | - | 1 | 8 | 0 | 0 | 0 |
| sv/04 | 1 | 1 | habitat | 1 | 9 | 0 | 2 | 0 |
| sv/05 | 0 | 0 | - | 1 | 8 | 0 | 2 | 0 |
| sv/06 | 1 | 1 | microhabitat | 1 | 9 | 0 | 1 | 0 |
| sv/07 | 0 | 0 | - | 1 | 9 | 0 | 0 | 0 |
| ct/01 | 2 | 2 | graze, hunt | 1 | 9 | 0 | 1 | 0 |
| ct/02 | 2 | 2 | food chain, arrow | 1 | 8 | 0 | 0 | 0 |
| ct/03 | 1 | 1 | role | 1 | 9 | 0 | 0 | 0 |
| ct/04 | 0 | 0 | - | 1 | 9 | 0 | 1 | 0 |
(cột `axis`: 1 = thiếu dòng `> Câu hỏi trục:`; `basis` = số câu thiếu dòng cơ sở: **162** ở lô = 162 câu Khởi động + Quiz, khớp đếm tay; `lead`: gn/02 `:131` ô đầu `explore_fur` có "mammal" là thuật ngữ mới, gn/07 `:149` ô đầu `explore_backbone` có "backbone" mới; `kp_pic` 9, như số trước; `term_ceiling` 1 = gn/06.) `--unbold group` vượt: **gn/04** 4 (amphibians, gills, breathe, hatch), **gn/06** 4 (như mặc định), **gn/08** 4 (spiny skin, hearts, brain, mollusc); `--unbold group` cũng hạ nhiều bài nhờ danh sách (gn/01 8 → 2, gn/02 6 → 1, gn/03 6 → 2, gn/05 3 → 0, gn/07 6 → 2, sv/06 5 → 1…). `rubric_number_density` và `rubric_key_point_name` = 0 ở lô.
Tên thấy được bị bỏ qua mỗi bài: xem `terms --group explorer` (dòng "tên thấy được, không tính"). Gồm cả từ chỉ nhắc ở Quiz/lựa chọn sai (`gn/03` "bat", "fur"; `gn/05` "bats"…): điều kiện "hình của chính nó đang hiện" tester kiểm ≥ 10 từ như tiêu chí.

**#4–#10 (nợ E2, E3), validate theo mã:** `rubric_axis_question` **45** (= số bài ngoài lô), `rubric_basis_missing` **370**, `rubric_term_ceiling` 12 (mặc định), `rubric_lead_sentence` 8, `rubric_key_point_name` 7, `key_point_picture` 24, `rubric_number_density` 0. Theo chủ đề (axis · basis · ceiling · lead · kp_name · kp_pic): noi-song-tren-trai-dat 8 · 66 · 6 · 3 · 0 · 7; cay-quanh-em 7 · 57 · 1 · 1 · 1 · 6; thoi-tiet-va-cac-mua 6 · 49 · 2 · 1 · 1 · 2; bau-troi-ngay-va-dem 6 · 50 · 2 · 0 · 0 · 0; co-the-cua-em 6 · 49 · 0 · 1 · 2 · 7; lon-len 6 · 49 · 0 · 1 · 1 · 2; nui-song-va-bien 6 · 50 · 1 · 1 · 2 · 0. (Dự kiến pm ~45 và ~380: 45 đúng, 370 vì 162 + 370 = 532 câu toàn Explorer.)

**Từ đề xuất thêm, cần pm duyệt (cho lô E1: không có)**
- **E1 không cần từ nào thêm:** chỉ gn/06 còn vượt (mặc định), đúng chỗ pm giao S giảm.
- Cho E2/E3 (pm duyệt khi mở lô, không nạp bây giờ): tên con vật/vật có hình đang là thuật ngữ mới ở bài vượt ngoài lô: polar bear, seal, arctic fox, walrus, emperor penguin, whale, gibbon, hornbill, sloth, fiddler crab, crane, camel, fennec fox, giraffe, cicada, stalactite, mung bean (nhãn "mung beans"), hump, raincoat, scarf, puddle, torch, coat, t-shirt. Không đề xuất (là nơi sống/khái niệm): rainforest, savanna, swamp, desert, oasis, cave, ocean, ice, weather, spring/summer/autumn, herd, huddle, shoot, noon, sunset, twinkle.
- Lỗ nhỏ của `definitionShape` (không sửa, ngoài D0): chỉ bắt "is/are a/an …", không bắt "is the place where…" (ví dụ K1 của pm); bắt được khi từ đó là thuật ngữ mới của bài (habitat là từ vựng nên vẫn bị báo).

### phiên chính sau dev pha 0 (10/12)
- **`eater` vào `non-concept-words-en.txt`:** nhận (giữ discoverer/khung-long/04 ở 3, không tăng).
- **`light`, `sound`, `rock`, `air`, `plant`, `soil` trong `common-words-en.txt` chung mọi nhóm:** KHÔNG nhận. Với Discoverer/Scientist đây là từ khái niệm (cả chủ đề *Ánh sáng*, *Âm thanh*), coi là chữ thường thì K14 của các nhóm đó giảm sai. Dev tách danh sách chữ thường riêng Explorer (`data/explorer-common-words-en.txt`, chỉ áp bài Explorer như danh sách tên thấy được), chuyển sáu từ này (và từ nào khác trong +19 chỉ hợp Explorer) sang đó; Discoverer/Scientist trở lại số đếm cũ (trừ `eater`). In lại các bài Discoverer/Scientist có K14 đổi (kỳ vọng 0 ngoài khung-long/04).
- **Từ đề xuất E2/E3:** để khi mở lô E2/E3, không nạp bây giờ.
- **`definitionShape` chưa bắt "is the place where…":** ghi nợ cho E2 (habitat đã bị báo qua đường thuật ngữ).
- **`gn/07:628` `md_duplicate_field` (`### crab`):** lỗi do S vòng 1, S sửa ngay.
- **3 test đỏ `audio-opus.test.ts`:** nhận là test chập chờn có từ trước (HEAD cũng đỏ khi chạy gộp); ghi nợ dev, không chặn lô.

**dev pha 0, lượt 2 (10/12, theo phiên chính)**
- 19 từ (plant, rubbish, harm, gently, protect, plastic, compare, feed, mud, pond, branch, air, light, sound, rock, flow, shade, soil, human) **chuyển** từ `common-words-en.txt` sang `tools/content-cli/data/explorer-common-words-en.txt`, chỉ cộng vào từ thường của bài Explorer (`terms/report.ts` `analyzeGroup`, cùng cơ chế `explorer-picture-names-en.txt`; `WordLists.explorerCommon`). `common-words-en.txt` về đúng HEAD. `eater` giữ ở `non-concept-words-en.txt` (đã nhận).
- Bỏ đoạn miễn nhãn "plant eater" đọc nguyên văn ở `analyze.ts` (lượt 1): không còn cần, và nó làm discoverer/khung-long/05 (`--unbold group`) tăng 6 → 7 ("space" lọt ra vì nhãn "Space rock" không còn vào `merged`).
- **Discoverer, Scientist so HEAD: 0 bài đổi K14** (mặc định và `--unbold group`); không bài nào tăng. (khung-long/04 cũng không đổi: nhãn "Plant-eaters" vẫn khớp mục cụm vì `plant` không còn là từ thường ở Discoverer.)
- **Mốc lô E1 trên HEAD (worktree tạm, đã gỡ): không đổi** so bảng lượt 1: mặc định vượt 1 (gn/06 = 4), `--unbold group` vượt 3 (gn/04, 06, 08); toàn Explorer 13 và 16 bài vượt.
- Test: `typecheck` sạch; `terms`, `rubric`, `measure-explorer` 104/104; test `space rock` cũ khôi phục nguyên. `npm test` đủ 796: 4 đỏ **không do thay đổi này**: 3 ca `audio-opus` (như lượt 1) và "validate cả `content/` dưới 5 giây" 5,3 s khi chạy gộp (riêng 3,7 s, xanh). `validate --min-app-version 0.4.0` toàn kho: HEAD 0 lỗi (1173 cảnh báo); cây làm việc hiện 0 lỗi (987 cảnh báo).

### designer (10/12)
(designer 10/12; chỉ sửa JSON chọn ảnh, `design/illustrations/explorer-e1/`, `content/images/own/`, `content/images/composed/`; không sửa md, không tts/build.)

**Kết quả đo (sau sửa):** `images check` ba thư mục: `images check: 19 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 29 (places_in_lesson 29, option_and_card 0, twice_in_run 0)` (trước: lệch 2, `option_and_card` 9, `twice_in_run` 1 ở cây hiện tại / 4 ở HEAD, `places_in_lesson` 32-34). `validate --min-app-version 0.4.0 content/explorer`: 0 lỗi, 608 cảnh báo, 0 `image_reuse_target_missing` (toàn `content/`: 0 lỗi, 2 `image_reuse_target_missing` cũ của Discoverer *Sông bắt đầu từ đâu*, `q2_cloud`, không thuộc lô này). `images fetch` đã chạy cho `sinh-vat-song-o-dau` và `chuoi-thuc-an` (cache `content/.images`, git bỏ qua).

**Ảnh mới (sáu ảnh thật + một hình vẽ + hai hình ghép 2:1), đều thẻ dọc, crop 0,72:1:**
| Khoá | Ảnh | Nguồn · giấy phép |
| --- | --- | --- |
| sv/02 `q4.q4_vine` | dây dưa chuột leo giàn, thấy tua cuốn | Commons "Starr-220604-0502-Cucumis sativus-Marketmore vine on trellis…", Forest and Kim Starr, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Starr-220604-0502-Cucumis_sativus-Marketmore_vine_on_trellis-Hawea_Pl_Olinda-Maui_(52449316933).jpg |
| sv/03 `q4.q4_dry` | một chiếc lá khô nâu nằm trên cỏ | Commons "Dry leaf that fell from a tree on the grass", Shixart1985, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Dry_leaf_that_fell_from_a_tree_on_the_grass.jpg |
| sv/03 `q4.q4_green` | cành chùm lá xanh tươi (chùm ngây) | Commons "Vibrant Green of Moringa leaf at Songhai Farm Rivers State", Officialbernard1, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Vibrant_Green_of_Moringa_leaf_at_Songhai_Farm_Rivers_State.jpg |
| sv/06 `q5.q5_sea` | mặt biển rộng, chân trời, trời quang | Openverse/StockSnap "Water Horizon", Free Nature Stock, CC0 1.0, https://stocksnap.io/photo/water-horizon-D9ZHOKOSQ5 (Openverse id `d76b36bb-55fa-4413-af6b-349a629b4adc`). **Trang StockSnap không mở được bằng curl (trang động); giấy phép mới xác nhận qua Openverse: người duyệt mở trang xác nhận CC0 trước khi phát hành** (`images fetch` cũng nhắc như vậy) |
| sv/06 `q5.q5_stone` | hòn đá xám trên đất ẩm, cỏ non ở mép | **hình giấy cắt tự vẽ** (style E, 768×1024, không nét viền): `design/illustrations/explorer-e1/sinh-vat-song-o-dau.mjs` → `content/images/own/sinh-vat-song-o-dau/nhung-noi-song-nho-xiu.q5.q5_stone.jpg` (+ svg ở `design/illustrations/explorer-e1/svg/`). Lý do: không tìm được ảnh CC0/PD/CC BY của một hòn đá đơn trên đất ẩm (nhiều lượt Commons, Openverse) |
| ct/02 `q4.q4_cabbage` | cả cây cải bắp xanh trên ruộng | Commons "Freshly grown Cabbage", Depressedlymotivated, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Freshly_grown_Cabbage.jpg |
| ct/03 `q5.q5_rice` | khóm lúa xanh non đẻ nhánh, không bông | Commons "Young paddy in promise", Aerospectra, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Young_paddy_in_promise.jpg |
| ct/04 `q5.q5_grasshopper` | châu chấu nâu bám dọc thân cây | Commons "Grasshopper on a green plant", Beendy234, CC0 1.0, https://commons.wikimedia.org/wiki/File:Grasshopper_on_a_green_plant.jpg |
| ct/02 `vocab.food_chain`, ct/03 `vocab.role` | bản 2:1 của hình ghép chuỗi (dải giữa của `explore_chain`, `explore_whole`, phóng 1,11) | `content/images/composed/chuoi-thuc-an/chuoi-thuc-an-la-gi.vocab.food_chain.jpg`, `…/moi-loai-mot-vai.vocab.role.jpg`, cùng ảnh thành phần, CC BY 2.0 |

Đã mở ảnh xem thử từng cái trước khi chọn; giấy phép và tác giả lấy từ API Commons (trang gốc). Không ảnh AI. Ảnh bị loại: loạt "SaatPilot" (khung vuông, nghi dựng bằng máy), ảnh có người, ảnh có con vật khác.

**Con trỏ đổi (`same_as` và mục sao chép):**
- sv/01: bỏ `q3.q3_ball`, `q5.q5_ball`; thêm `q3.q3_stone` (chép mục `w1.w1_stone` của Discoverer *Hô hấp*, vì `same_as` không trỏ sang nhóm tuổi khác: "hòn cuội vàng nâu trên cát"), `q5.q5_stone` `same_as` `q3.q3_stone`.
- sv/03: bỏ `q3.q3_dry_leaf`; `q3.q3_stick` `same_as` `q5.q5_stick` (không phải `tray_stick`: thẻ `tray_stick` là khung 1:1, lựa chọn q3 cần 5:2, `q5_stick` là crop 5:2 cùng ảnh).
- ct/01: bỏ `q1.q1_goldfish`, `q3.q3_owl`; `q1.q1_dog` `same_as` `q1.q1_dog` của *Cơ thể các con vật* (cùng ảnh chó `tray_dog` nhưng crop 5:2; `same_as` trỏ thẳng tới mục có ảnh); `q3.q3_zebra` `same_as` `q1.q1_zebra` của *Đồng cỏ xa-van* (cùng ảnh `tray_zebra`, crop 5:2).
- ct/03: bỏ `q1.q1_owl`, `q3.q3_rice`; **`q1.q1_mouse` chuyển thành `q3.q3_mouse` (mục đầy đủ, crop 5:2) vì gn/04 `q4_mouse` (dong-vat-co-vu) mượn nó; `q4.q4_mouse` của ct/03 và gn `q4.q4_mouse` nay trỏ `q3.q3_mouse`**; thêm `q1.q1_buffalo` (chép `w1.w1_buffalo` của Discoverer *Khủng long*, crop 5:2), `q1.q1_hen` (chép `w3.w3_hen`, crop 5:2 mới), `q3.q3_cabbage` (cùng ảnh cải của `tray_cabbage`, crop 5:2 như `q1_cabbage` của ct/02); `q2` = ảnh ruộng lúa (chép `w1` của *Hô hấp*).
- ct/04: `q5.q5_rice` `same_as` `q5.q5_rice` của ct/03 (ảnh mới); `q5.q5_grasshopper` ảnh mới.
- Mồ côi gỡ: `vocab.omnivore` (gn/06), `vocab.arthropod` (gn/07), `q3_ball`, `q5_ball`, `q3_dry_leaf`, `q1_goldfish`, `q3_owl` (ct/01), `q1_owl`, `q1_mouse`, `q3_rice` (ct/03), sau khi grep `same_as` toàn `content/images` (chỉ `q1_mouse` có người mượn, đã chuyển) và grep md (các "Dùng lại hình `q3_owl`/`q3_rice`" còn thấy là của bài Discoverer khác, khoá khác). Không đổi khoá bị mượn.

**Số đối chiếu 13 chỗ của pm:** khớp 8 ảnh mới (sv/02 q4_vine; sv/03 q4_dry, q4_green; sv/06 q5_sea, q5_stone; ct/02 q4_cabbage; ct/03 q5_rice; ct/04 q5_grasshopper) cộng chín con trỏ đổi (sv/01 q3, q5; sv/03 q3; ct/01 q1, q3; ct/03 q1 hai lựa chọn, q3, q2) và thêm hai việc ngoài danh sách: lệch khung `vocab.food_chain`, `vocab.role`, chuyển khoá `q1_mouse`.

**Việc cho content-editor S/T (brief/alt trong md, designer không sửa):**
1. **T, sv/03 `q4_dry`:** bảng `T → designer` ghi "cành khô" nhưng brief trong md là **chiếc lá khô nâu** (thẻ lá xanh, vàng, khô); designer theo md. Ảnh là chiếc lá nằm **trên cỏ** → sửa `alt` thành "Chiếc lá khô màu nâu trên cỏ" ("A brown dry leaf on the grass"); brief "trên nền đất hoặc cỏ khô" nên đổi "trên cỏ".
2. **T, sv/02 `q4_vine`:** brief nói "giàn tre"; ảnh là **dây dưa chuột leo giàn lưới sắt**. Sửa brief/alt thành "dây leo trên giàn" ("A vine climbing a trellis"; "Dây leo bám trên giàn").
3. **T, sv/06 `q5_stone`:** nay là hình vẽ; đổi brief thành dạng `[hình vẽ]` (hình giấy cắt, một hòn đá xám trên đất ẩm, cỏ non ở mép, thẻ dọc), giữ alt "A grey stone on damp soil" / "Hòn đá xám trên đất ẩm".
4. **T, sv/06 `q5_sea`:** alt vẫn đúng ("Mặt biển xanh rộng có chân trời"); bỏ ý "sóng nhỏ" (ảnh gần như phẳng, gợn nhẹ).
5. **T, ct/04 `q5_grasshopper`:** brief "châu chấu **xanh** bám dọc trên **thân cỏ**"; ảnh là châu chấu **nâu** bám **thân cây** thân thảo xanh. Sửa brief/alt ("A brown grasshopper clinging to a plant stem"; "Con châu chấu nâu bám trên thân cây"). Đây vẫn là châu chấu (bé nhận ra chân sau dài); báo nếu muốn tìm ảnh khác màu xanh.
6. **T, ct/02 `q4_cabbage`:** ảnh là **cả cây cải bắp** xanh trên ruộng (không phải luống cải con); brief "cây cải xanh nguyên cây mọc trong luống rau" đổi cho khớp ("a whole cabbage plant"), alt "Cả cây cải bắp trên ruộng".
7. **T, ct/03 `q5_rice`:** brief đã khớp; alt "Khóm lúa xanh non ngoài ruộng" là đủ. `q1_hen` là ảnh gà mái (ảnh *Chicken Posing*, CC BY 3.0) crop ngang; brief "Dùng lại hình `w3_hen`" đúng.
8. **S/T (sv/01):** `q3_stone`, `q5_stone` là **hòn cuội vàng nâu trên cát** (ảnh `w1_stone` của *Hô hấp*), không phải "đá xám"; alt cần "A pebble on the sand" / "Hòn cuội trên cát" (chính ghi chú ở `w1_stone` đã đề xuất).
9. **S/T:** ba nơi trong ct/03 vẫn nhắc `q1_mouse` trong ghi chú md (dòng "q1, q3, q4: lúa, chuột, cú", mục ảnh cuối bài): khoá mới là `q3_mouse`; dev/T cập nhật ghi chú nếu cần.
10. Tên trường trong ghi chú md `explore_chain`, `explore_whole` không đổi; chỉ thêm hai khoá JSON `vocab.food_chain`, `vocab.role` có hình ghép riêng 2:1 (md vẫn "Dùng lại hình `explore_chain`" / "`explore_whole`": đúng, không phải sửa).

**Chưa làm / chưa chắc:** (1) StockSnap chưa mở được trang gốc (xem trên). (2) `places_in_lesson` 29 (không tăng so 34); mục tiêu "không tăng" đạt, không cố giảm thêm. (3) Mười hai ảnh cũ trong cache nhỏ hơn 1000 px cạnh dài sau crop (`images fetch --larger` gợi ý): nợ cũ, không đụng. (4) `design/illustrations/explorer-e1/sinh-vat-song-o-dau.mjs` còn import thừa (`ell`, `taperRibbon`, `tornBand`, `rng`) không ảnh hưởng chạy. Không commit; file đã đổi liệt kê ở báo cáo cho phiên chính.

### dev pha A (10/12)
(dev 10/12, đo trên **cây làm việc** sau S, T vòng 1 và designer; so mốc HEAD `282398a` của `### dev pha 0`. Chỉ lệnh đọc: không tts/build/ghi content. `pgrep` rỗng. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/A/`.) Kết luận: **0 lỗi** (lô và toàn kho); K14 mặc định **0/19 bài vượt**; còn **11 dòng đỏ** (bảng dưới), phần lớn là dòng `>` đặt sai khối hay thiếu.

**1. `validate --min-app-version 0.4.0 --key-points`**: ba chủ đề **0 lỗi, 42 cảnh báo**; toàn kho **0 lỗi, 987 cảnh báo** (HEAD pha 0: 1172). Theo mã, lô (mốc HEAD → nay): `rubric_axis_question` 19 → **0** · `rubric_basis_missing` 162 → **4** · `rubric_lead_sentence` 2 → **2** · `rubric_term_ceiling` 1 → **0** · `rubric_key_point_name` 0 → 0 · `rubric_number_density` 0 → 0 · `key_point_picture` 9 → **1** · `age_words_en` 3 → **2** · `hint_too_long` 1 → **0** · `alt_words_en` 0 → 0 · `fact_*` 0 → 0 · `hint_reveals_answer` 0 → **2 (mới)** · `md_needs_check` 22 (không đổi số file; `[CẦN KIỂM]` S, T đã ghi) · `topic_play_variety` 2, `topic_play_repeat` 7 (nợ nhận). `image_reuse_target_missing`: **0** ở lô (2 ở toàn kho, cả hai Discoverer `song-ho-va-vong-tuan-hoan-nuoc` 01:410, 06:330 trỏ `q2_cloud` của `be-mat-trai-dat`: nợ cũ, có từ HEAD). Ngoài lô (#4–#10): `rubric_axis_question` 45, `rubric_basis_missing` 370, `rubric_term_ceiling` 12: **không đổi** so mốc.

**Dòng đỏ lần đầu (không ghi gộp)**
| Lần đầu ở | `file:dòng` | Mã | Nội dung | Ai sửa | Chạy lại |
| --- | --- | --- | --- | --- | --- |
| pha A (đo sau S/T vòng 1) | `gn/02:137` | rubric_lead_sentence | ô đầu `explore_fur` có "mammal" mới; dòng `> K1, K3:` đang ở `:34` (đầu bài), máy chỉ nhận trong **khối ô đầu** (dưới `#### group explore_fur`) | S: chuyển dòng xuống dưới ô đầu | chưa |
| pha A | `gn/07:156` | rubric_lead_sentence | như trên, "backbone", dòng `> K1, K3:` ở `:38` | S: chuyển dòng | chưa |
| pha A | `gn/07:31` | key_point_picture no_shared_words | ý chính 2 chung ≤ 1 từ với mọi ô Học (app ghép ô 2 "Insects") | S: sửa ý 2 hay câu chính ô | chưa |
| pha A | `gn/02:468` | hint_reveals_answer | q5 hint "Remember the Hair or fur picture." (đáp án "fur"); pm 10/12 nói "Remember the X picture" không bắt sửa: **pm nhận hay S đổi** | pm → S | chưa |
| pha A | `gn/05:307` | hint_reveals_answer | q1 hint "Remember the Wings picture." (đáp án "wings"); như trên | pm → S | chưa |
| pha A | `gn/06:509` | age_words_en | q5 `prompt` "Egrets eat fish, so they eat plants and meat." 9 từ | S | chưa |
| pha A | `ct/03:394` | age_words_en | q2 option 2 `feedback` "A cabbage leaf is a plant, not an animal." 9 từ | T | chưa |
| pha A | `ct/02:481` | rubric_basis_missing | q5 có dòng `> dựa trên bài con-vat-kiem-an-the-nao, ô Hunt …` (`:497`), không phải khuôn `> dựa trên ô <nhãn>` | T: đổi thành `> dựa trên ô …` | chưa |
| pha A | `ct/04:401` | rubric_basis_missing | q2 không có dòng | T | chưa |
| pha A | `gn/08:488` | rubric_basis_missing | q4 không có dòng (dòng `:495` là ghi chú SK-161, không phải khuôn) | S | chưa |
| pha A | `gn/08:539` | rubric_basis_missing | q5 không có dòng | S | chưa |
Đối chiếu tay `grep -cE '^### (w|q)[0-9]+'` = `grep -cE '^> (dựa trên ô|ôn bài) '`: 16/19 bài khớp; lệch đúng ba bài: `ct/02` (8/7), `ct/04` (9/8), `gn/08` (9/7). Không dòng nào đỏ ở pha 0 (pha 0 chỉ mở máy).

**2. K14: `terms --group explorer`** (mặc định, trần 2): **0/19 bài của lô vượt** (HEAD: gn/06 = 4). gn/06 4 → **2** (herbivore, carnivore). `sv/01` 1 → **2** (non-living `:15` và non-living things `:20` máy tính hai ứng viên; vẫn ≤ 2, pm xem có muốn gộp). Còn lại không đổi so mốc: gn/01 2 (pets, farm animal) · gn/02 1 · gn/03 1 · gn/04 2 (amphibians, gills) · gn/05 0 · gn/07 2 (insects, backbone: `insects` thay `arthropod`) · gn/08 2 (spiny skin, mollusc) · sv/02–03 0 · sv/04 1 · sv/05 0 · sv/06 1 · sv/07 0 · ct/01 2 · ct/02 2 · ct/03 1 · ct/04 0. `--unbold group`: **gn/04 4** (amphibians, gills, breathe `:28`, hatch `:448`) và **gn/08 4** (spiny skin, hearts `:150`, brain `:198`, mollusc) vượt, gn/06 hết (4 → 2), gn/03 2 (reptiles, seeds). Đây là số tham khảo cho pm, không làm cổng. Ngoài lô: vượt mặc định **12** và `group` **13** như mốc, **không bài nào đổi** (Explorer #4–#10 không tăng). Tên thấy được bị bỏ qua mỗi bài: dòng "tên thấy được, không tính" của `terms` (lưu `A/terms-explorer.txt`); ví dụ gn/08: starfish, octopus, jellyfish, sea sponge, crab, shell, fins, scales, feathers; gn/07: shrimp, crab, millipede, bat, tadpoles…; tester chọn ≥ 10 từ.
**K14 Discoverer + Scientist so HEAD** (mặc định và `--unbold group`): **0 bài đổi, không bài nào tăng hay vượt thêm** (Discoverer 13 và 30 vượt, Scientist 5 và 17, như mốc). `scientist/da-dang-su-song/03` (ghi chú dòng 160): K14 **4** = trần 4, không vượt; ứng viên invertebrate (`:21`), moulting (`:29`), exoskeleton (`:140`), arachnids (`:153`); `arthropod` không còn là ứng viên ở bài này (đã là chữ thường trong bài, không in đậm), nên bỏ `arthropod` ở Explorer gn/07 không đổi số Scientist. (Nhóm Explorer không tính vào "đã học" của Discoverer, Scientist.)

**3. `measure-explorer` và grep**
- `measure-explorer` ba chủ đề: **0 vượt**; ô Học dài nhất 15 từ EN (`ct/01:164`); màn Khởi động/Quiz dài nhất 11 từ (`ct/03:412`); giọng đầu trang dài nhất EN **8,8 s** (`sv/06:184`), VI **8,5 s** (`sv/02:194`), ≤ 12 s; ký tự dài nhất ô Học EN **51** (`sv/07:215`), VI **61** (`sv/01:187`). Đúng số HEAD.
- Câu EN > 8 từ (mọi `.en` bé nghe, gạch nối tách): **2** (`gn/06:509`, `ct/03:394`: hai dòng `age_words_en` ở trên); HEAD 5.
- `fact`: 0 chữ số, 0 `fact_words_en`/`fact_numbers`; không chữ số hay đơn vị ở mọi `.en`/`.vi` bé nghe (grep tiêu chí 0 dòng). Lời Na: 0 (`speaker:`, "Na's idea").
- Phủ định (`prompt`/`statement`/`instruction`): **1 dòng**: `sv/03:358` "Which one was never alive?" có `> K11:` ở `sv/03:36` (trỏ nhãn nhóm "Never alive" của bài) ✓; nhãn lựa chọn Quiz/Khởi động: **0**; `true_false` 0.
- Gợi ý (K12): 162 `hint.en`; dạng câu hỏi **4** (`sv/05:92` "Where did the stick grow?", `sv/03:343` "Where did the leaf grow?", `ct/04:528` "Who eats the grasshopper?", `ct/03:518` "What does the grasshopper eat?": HEAD ước 58); `Remember: `/`is (it|a|an) ` 0 dòng. Tester xếp đạt/trượt 4 dòng theo K12 (chép `prompt` hay không).

**4. `ids`, `version`:** `ids`: 0 id trống, 0 id mới (22 file). Hai `id:` mất, đều khối Từ vựng bỏ có lý do: `gn/06` `omnivore` (`7f8b5b91-…`), `gn/07` `arthropod` (`e069d021-…`). **`version` đổi 11 câu**, đúng HEAD + 1 (grep `version:` từng khối, so `git show HEAD:`): S **4** (gn/05 q4, gn/06 q5, gn/08 q4, gn/08 q5) ✓; T **7** (sv/01 q3, q5 · sv/03 q3 · ct/01 q1, q3 · ct/02 w2 · ct/03 q3). **Thiếu 1 so ghi chú T: `ct/03` q1 chưa bump** (T ghi "q1 hai lựa chọn con vật → trâu, gà", `version` vẫn 1) → T bump 1 → 2 hoặc báo vì sao không.

**5. Ảnh:** `images check` kèm ba thư mục JSON: **19 file chọn ảnh đã kiểm** · lệch khung **0** (mốc 2: `vocab.food_chain`, `vocab.role` đã ghép lại 2:1) · `image_small` 0 · `image_reused` **29** (`places_in_lesson` 29, mốc 34 → **không tăng**) · `option_and_card` **0** (mốc 9) · `twice_in_run` **0** (mốc 4); exit 0; 0 `image_reuse_target_missing` ở lô. Chạy trên cả 64 file Explorer: exit 0, không con trỏ hỏng. Khoá bỏ/thêm so HEAD: bỏ `vocab.omnivore`, `vocab.arthropod`, `q1.q1_goldfish`, `q3.q3_owl`, `q3.q3_rice`, `q3.q3_dry_leaf`, `q3.q3_ball`, `q5.q5_ball`, `q1.q1_owl`/`q1.q1_mouse` (ở `moi-loai-mot-vai`); thêm `q1.q1_dog`, `q3.q3_zebra`, `q1.q1_buffalo`, `q1.q1_hen`, `q3.q3_cabbage`, `q3.q3_stick`, `q3.q3_stone`, `q5.q5_stone`. Không `same_as` nào trỏ vào khoá đã bỏ (`vocab.omnivore`, `vocab.arthropod`, `q1_goldfish`, `q3_rice`, `q3_dry_leaf`, `q3_ball`, `q5_ball` 0 con trỏ; `q3.q3_owl` còn 1 con trỏ từ Discoverer `bao-ve-thien-nhien/luoi-thuc-an` tới `q3.q3_owl` của **`am-thanh-quanh-ta`**, khoá khác, không phải của ct/01). `same_as` mới/đổi trong E1: 6 (ct/01 `q1_dog` → gn/05; ct/03 `q4_mouse`; ct/04 `q5_rice`; gn/02 `q4_mouse` → ct/03 `q3_mouse`; sv/03 `q3_stick`; sv/01 `q5_stone`). `same_as` từ chủ đề khác vào ba chủ đề này: 320, đích đều còn (`images check` không báo). Khoá phải giữ: `gn/01` `w1` và `gn/02` `q6` còn; `tray_hat` (ct/02) còn. Mồ côi: `vocab.omnivore`, `vocab.arthropod` đã gỡ khỏi JSON; không khoá mồ côi nào `images check` báo. `recall_from.lesson` trỏ vào ba chủ đề: 0 trỏ hỏng (slug bài, thứ tự không đổi).

**6. Ghép ý chính** (`--key-points`, so `KeyPointPicturesTests.table` `QuizWaveOneTests.swift:585+`; 19 bài đều ghép ra đủ 3 ô). **Dòng ios-dev phải thêm/sửa (4):**
| Bài | Hành động | Bảng hiện có | Máy nay |
| --- | --- | --- | --- |
| `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (gn/06) | **sửa** | [1, 2, 4] | **[1, 3, 4]** |
| `sinh-vat-song-o-dau/vat-song-hay-khong-song` (sv/01) | **sửa** | [1, 2, 4] | **[1, 3, 4]** |
| `sinh-vat-song-o-dau/noi-song-cua-con-vat` (sv/04) | **thêm** (hiện ra mặc định) | [1, 2, 3] | **[2, 1, 3]** |
| `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu` (sv/06) | **sửa** | [1, 4, 3] | **[1, 4, 2]** |
Mười lăm bài còn lại **khớp bảng** (kể cả sv/02 [1,2,4], sv/05 mặc định [1,2,3], ct/01 [1,2,4], ct/04 [1,2,4], sv/03, gn/04, gn/08 mặc định, gn/01, 02, 03, 05, 07, ct/02, ct/03, sv/07). Khớp dự kiến T (sv/01, sv/04, sv/06, ct/01, ct/04) và S (gn/06). Một nguồn (máy `--key-points`); chưa chạy chéo `kp.mjs`.

**7. Chưa làm / cần người khác:** (1) 11 dòng đỏ ở bảng; sau khi S, T sửa, dev chạy lại pha A (A2). (2) `hint_reveals_answer` gn/02, gn/05 cần pm quyết ("Remember the X picture" khi X trùng đáp án). (3) ios-dev: bốn hàng `table`; clip EN+VI mới (danh sách ở S, T vòng 1) sau khi chữ chốt. (4) Chưa `tts`, `build`, `check-pack` (sau A2).

### phiên chính sau dev pha A (10/12)
- **`hint_reveals_answer` `gn/02:468`, `gn/05:307`:** S đổi. "Remember the X picture" chỉ được khi tên ô KHÔNG phải tên đáp án; ở hai chỗ này tên ô chính là đáp án nên gợi ý nói hộ bé. Đổi thành gợi ý trỏ dấu hiệu nhìn thấy (K12).
- **sv/01 "non-living" / "non-living things" tính hai ứng viên:** vẫn ≤ 2, không gộp, không sửa.
- **`gn/04`, `gn/08` vượt ở `--unbold group`:** tham khảo, không làm cổng (như pm chốt).
- 11 dòng đỏ dev liệt kê gộp vào vòng 2 của S, T cùng kết quả tester vòng 1 (tester chấm ngay bây giờ trên bản này).

### tester rubric vòng 1 (10/12)

Chấm 19 bài theo ngưỡng Explorer, bản chưa commit (HEAD `282398a`). Đọc từng file bằng bộ rút gọn (Ý chính, Học, Quiz, gợi ý, giải thích, nhãn lựa chọn, dòng `>`), đối chiếu `git diff HEAD`. Máy đã chạy lại: `terms --group explorer`, `validate --min-app-version 0.4.0 --key-points`, `measure-explorer.ts` cho 3 thư mục: 0 lỗi, 11 dòng đỏ như dev pha A, K14 mặc định 0/19 vượt, measure 0 vượt (khớp dev). Số dòng dưới đây lấy từ file; chỗ ghi `q#` là theo nhãn câu vì tôi chưa dò hết số dòng, người sửa tra theo nhãn.

**Kết luận: KHÔNG ĐẠT vòng 1.** Có T ở các tiêu chí nặng (K1, K3, K5, K10, K14) ở gn/01, 02, 07, sv/04, 06, ct/03, ct/04, ngoài 11 dòng đỏ của máy. Chưa kiểm sâu: ct/01 (K10 q3, q4; K13 q3; cú, ngựa vằn có ảnh riêng khi nói lần đầu) và gn/04; ghi Đ tạm, vòng 2 soi lại.

**Lưới 19 x K1-K16** (Đ = đạt; số trong ngoặc là mã lỗi ở danh sách dưới; mọi ô không ghi là Đ):

| Bài | K1 | K3 | K5 | K10 | K11 | K12 | K13 | K14 | Còn lại |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gn/01 | Đ | Đ | Đ | T nặng (L4: q4) | Đ | Đ | Đ | T nặng (L7: "wild animal" máy bỏ qua) | Đ |
| gn/02 | T nặng (L1) | T nặng (L1) | Đ | Đ | T (L9: q5) | Đ | Đ | Đ | Đ |
| gn/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T (L8: "bat", "fur" chỉ ở Quiz) | Đ |
| gn/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (chưa soi sâu) |
| gn/05 | Đ | Đ | Đ | Đ | T (L9: q1, q3) | Đ | T (L10) | T (L8: "bats") | Đ |
| gn/06 | Đ | Đ | Đ | T nặng (L4: q6) | Đ | Đ | Đ | Đ | K7 T: câu EN > 8 từ `:509` |
| gn/07 | T nặng (L1) | T nặng (L1) | T nặng (L3) | T nặng (L4: q2, q4, q5) | Đ | Đ | Đ | T nặng (L6, L7) | Đ |
| gn/08 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T nặng (L6: hearts, brain) | Đ |
| sv/01 | Đ | Đ | Đ | Đ | Đ | T (L5: `:376`) | Đ | Đ | Đ |
| sv/02 | Đ | Đ | Đ | Đ | Đ | T (L5: `:370`, `:482`) | Đ | Đ | Đ |
| sv/03 | Đ | Đ | Đ | Đ | Đ | T (L5: `:343`) | T (L10: `:495`) | Đ | K11 có `> K11:` Đ |
| sv/04 | Đ | Đ | Đ | T nặng (L4: q6) | Đ | Đ | Đ | T nặng (L6: mudskipper, doucs, starfish, turtles) | Đ |
| sv/05 | Đ | Đ | Đ | T nặng (L4: q3) | Đ | T (L5: `:92`) | Đ | Đ | Đ |
| sv/06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T nặng (L6: millipedes) | Đ |
| sv/07 | Đ | Đ | Đ | Đ | T (L9: q5) | Đ | T (L10: `:366`) | Đ | Đ |
| ct/01 | Đ | Đ | Đ | chưa kiểm sâu | Đ | Đ | chưa kiểm sâu | Đ | Đ tạm |
| ct/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | đỏ máy `:481` (xem L11) |
| ct/03 | Đ | Đ | Đ | T nặng (L4: q6, ô The whole chain không có ếch, châu chấu) | Đ | T (L5: `:518`) | Đ | Đ | version q1 (L12); đỏ máy `:394` |
| ct/04 | Đ | Đ | Đ | T (L4: q5, gà ăn gì không có ở Học) | Đ | T (L5: `:528`) | Đ | Đ | đỏ máy `:401` |

**Lỗi theo mã** (mức: lỗi chặn / lỗi / góp ý):
- **L1 (lỗi chặn, K1, K3):** dòng `> K1, K3:` của gn/02 và gn/07 nằm ngoài khối ô đầu tiên, máy `rubric_lead_sentence` chỉ đọc trong ô đầu nên coi như thiếu. Mong đợi: dòng nằm trong khối ô đầu. Thực tế: máy báo đỏ. Việc của S (#1).
- **L3 (lỗi, K5):** gn/07, trục ý chính (xương sống) lệch với câu hỏi trục và mẫu song song của các ô (đếm chân). Mong đợi: một trục. S đổi câu hỏi trục hoặc thứ tự ô.
- **L4 (lỗi chặn, K10):** dòng `> dựa trên ô` trỏ ô không chứa dấu hiệu cần để chọn: gn/01 q4, gn/06 q6, gn/07 q2, q4, q5, sv/04 q6, sv/05 q3, ct/03 q6 (câu nói ếch cần cỏ, ô The whole chain chỉ có lúa, chuột, cú), ct/04 q5 (gà ăn lúa, châu chấu: gà không có ở Học nào của bài). Mong đợi: dấu hiệu nằm trong chữ ô được trỏ hoặc hiện trên hình ô. Sửa: đổi ô trỏ, thêm vào `fact`/`sentence`, hoặc đổi câu.
- **L5 (lỗi, K12):** gợi ý dạng câu hỏi chép gần như đề hoặc chỉ ra đáp án: sv/05:92, sv/03:343, ct/04:528, ct/03:518 (bốn dòng đã biết) cộng sv/01:376, sv/02:370, sv/02:482 (gợi ý true_false gọi tên ô chứa đáp án). Mong đợi: gợi ý chỉ nói dấu hiệu, không đáp án, không câu hỏi có/không quyết đáp án.
- **L6 (lỗi chặn, K14, tên thấy được):** từ nằm ở danh sách "tên thấy được" nhưng ô lúc nói chưa hiện hình riêng của vật đó: sv/04 (mudskipper, doucs, starfish, turtles), sv/06 (millipedes), gn/07 (centipede, shrimp, tadpoles), gn/08 (hearts, brain: bộ phận ẩn, không hình). Mong đợi: hình đúng vật đang hiện ở lần xuất hiện đầu, hoặc tính vào K14. Thực tế: máy loại, K14 thật vượt 2.
- **L7 (lỗi chặn, K14):** `wild animal` máy bỏ qua vì `non-concept-words-en.txt:73` có `wild`; pm đã ghi "vẫn tính". gn/01 K14 thật = 3 (> 2). dev sửa máy, S bỏ hoặc đổi một từ.
- **L8 (lỗi, K14):** từ chỉ nằm ở Quiz hoặc lựa chọn sai (gn/03 "bat", "fur"; gn/05 "bats") không có hình riêng lúc đó; tính vào K14 trừ khi ô có đúng hình.
- **L9 (lỗi, K11, mơ hồ):** có hai cách đọc hợp lý: sv/07 q5, gn/02 q5, gn/05 q1, q3. S rà lại câu và đáp án.
- **L10 (lỗi, K13):** giải thích chỉ nhắc lại kết luận hoặc "X chưa bao giờ sống": sv/03:495, sv/07:366, gn/05 (q-giải thích), mong đợi một lý do <= 8 từ.
- **L11 (lỗi):** 11 dòng đỏ của máy (dev pha A) vẫn còn: ct/02:481, ct/04:401, ct/03:394, gn/06:509 và các dòng còn lại trong bảng dev; sửa cùng vòng 2.
- **L12 (lỗi, quy trình):** ct/03 q1 đổi lựa chọn (bỏ `q1_owl`, `q1_mouse`; thêm `q1_buffalo`, `q1_hen`; `ct/03:313`, `:323`) mà `version: 1` không tăng (câu hỏi cũ nhận câu mới). 11 câu khác đã tăng đúng (ct/01 q1 q3; ct/02 w2; ct/03 q3; gn/05 q4; gn/06 q5; gn/08 q4 q5; sv/01 q3 q5; sv/03 q3). S tăng `version: 2` cho ct/03 q1.

**Các kiểm riêng:**
- **Tiền đọc (5-7 tuổi):** nghe một lần hiểu, lựa chọn phân biệt bằng hình, không phủ định ở đề, nhãn: đạt, trừ ngoại lệ `sv/03:358` "never alive" có `> K11:`. Cảnh báo: sv/04 và gn/07 có hình lựa chọn trùng hình ô khác (nhãn cần hình riêng, thuộc designer).
- **K12:** bốn gợi ý dạng câu hỏi đều T (L5), không chỉ dòng "Remember the X picture". **K13:** xem L10; còn lại có lý do <= 8 từ.
- **K14:** bảng 10 từ "tên thấy được", hình riêng đang hiện lúc nói: owl (ct/01 ô Hunt, có), buffalo (ct/01 ô Graze, có), egret (ct/02 `fact` ô Food from animals, hình ếch, không có hình cò: T nhẹ), grasshopper (ct/02 ô Arrow, có), sparrow (ct/04 q1 chỉ có hình ở lựa chọn, ô không: T nhẹ), mouse (ct/02 w2, có), mudskipper (sv/04, không: L6), starfish (sv/04, không), millipedes (sv/06, không), hearts (gn/08, không). Đạt 6/10, không đạt 4/10.
- **gn/06 dựng lại (bỏ `omnivore`):** thứ tự ô và câu đúng thứ tự Học, chấm đạt trừ q6 (L4) và `:509` (K7).
- **Sự thật:** cua "mười chân" `[CẦN KIỂM]` vẫn là cua (thân và càng) trong khoa học phổ thông: cần nguồn hoặc nói "cua có mười chân kể cả càng" (góp ý). So sánh mới và ảnh mới khớp câu/alt nhìn chung (sv/02 q4_vine, sv/03 q4_dry, q4_green, sv/06 q5_sea, q5_stone, ct/02 q4_cabbage, ct/03 q5_rice, ct/04 q5_grasshopper), chưa phát hiện sai.
- **11 câu tăng version:** đáp án đúng theo ô Học trong 10 câu; câu ct/03 q3 (cú ăn chuột) đạt; sv/03 q3 đạt. Chưa phát hiện sai đáp án.
- **K7 (VI):** lấy mẫu `sentence.vi`, `fact.vi` cả 19 bài: câu ngắn, không dấu chấm kép; không lỗi chặn. Góp ý: gn/07 `fact.vi` "chỉ nhìn thôi, đừng chạm vào" nhắc an toàn nhẹ, chấp nhận.

**Việc theo người:**
- **S (#1, gn/01-08):** L1 (gn/02, gn/07), L3 (gn/07), L4 (gn/01 q4, gn/06 q6, gn/07 q2 q4 q5), L5 (không có ở gn), L6 (gn/07, gn/08), L7 (gn/01), L8 (gn/03, gn/05), L9 (gn/02 q5, gn/05 q1 q3), L10 (gn/05), L11 (gn/06:509).
- **T (#2, #3):** sv/01 `:376`, sv/02 `:370` `:482`, sv/03 `:343` `:495`, sv/04 L4 q6 + L6, sv/05 `:92` + L4 q3, sv/06 L6, sv/07 q5 + `:366`; ct/03 L4 q6, `:518`, `:394`, L12; ct/04 L4 q5, `:528`, `:401`; ct/02 `:481`; soi lại ct/01.
- **designer:** hình riêng cho mudskipper, doucs, starfish, turtles, millipedes, centipede, shrimp, tadpoles, egret, sparrow ở đúng ô lúc nói; hoặc báo bỏ từ.
- **pm:** chốt `wild animal` có tính K14 không (sửa máy `non-concept-words-en.txt:73` thuộc dev), chốt xử lý "hearts, brain" (bộ phận ẩn), xác nhận 4 dòng ios-dev (gn/06, sv/01, sv/04, sv/06) vẫn cần khi S đổi ô.
- **dev:** sửa máy cho `wild`; chạy lại pha A sau vòng 2.

Không sửa `content/`; chỉ thêm mục này. Chưa chạy simulator (không cần cho vòng này).

### phiên chính sau tester vòng 1 (10/12)
- **L7 `wild animal` (gn/01):** tính là thuật ngữ khái niệm (bài dạy con vật nuôi khác con vật hoang dã), gn/01 K14 thật = 3 → S giảm còn ≤ 2 (bỏ hoặc tả thường một thuật ngữ khác). Không sửa `non-concept-words-en.txt` (`wild` cần ở Discoverer, vd. #14 02); tester kiểm tay chỗ này ở vòng 2.
- **L6 tên "thấy được" mà lúc nói chưa có hình riêng** (sv/04 mudskipper, doucs, starfish, turtles; sv/06 millipedes; gn/07 centipede, shrimp, tadpoles): ưu tiên **viết lại chữ** — bỏ tên con vật phụ khỏi câu/ví dụ, hoặc nói tên đúng ở ô/thẻ đang hiện hình nó. Chỉ khi tên là cốt của ô mới xin designer hình (ghi `→ designer` kèm lý do). Mục tiêu: không thêm ảnh mới ngoài chỗ thật cần; egret, sparrow tương tự.
- **Bộ phận không thấy (gn/08 hearts, brain):** theo định nghĩa pm là thuật ngữ khái niệm → tính K14. S bỏ khỏi chữ bé nghe hoặc thay bằng điều thấy được, giữ gn/08 ≤ 2.
- **L8 từ chỉ ở Quiz/lựa chọn sai (gn/03 bat, fur; gn/05 bats):** lựa chọn có hình riêng (thẻ lựa chọn) là đạt nếu ảnh lựa chọn chính là con đó; nếu không thì S sửa.
- **L4 (K10) nặng:** sửa `> dựa trên ô` trỏ đúng ô có dấu hiệu, hoặc thêm dấu hiệu vào ô; ct/04 q5 gà chưa có ở Học → đổi lựa chọn sang con đã gặp (bump) hoặc thêm vào ô.
- **L1, L3, L5, L9–L12 và 11 dòng đỏ dev:** S, T sửa hết ở vòng 2. `hint_reveals_answer` theo quyết định phiên chính sau dev pha A.
- **4 dòng `KeyPointPicturesTests.table`:** ios-dev làm ở bước test (sau A2, theo số A2).
- Kế: S, T vòng 2 song song → dev A2 + tester vòng 2.

### content-editor T vòng 2 (10/12)

Bản nháp do AI soạn; chưa duyệt. Phạm vi: Explorer #2 sv/01–07, #3 ct/01–04. Không chạy máy được (không có Bash), nên các mục "dev đo lại" dưới đây chờ A2/tester.

| Mã | Chỗ | Cách sửa | Trạng thái |
| --- | --- | --- | --- |
| L4 | sv/04 q6 | `fact` ô Pond thành "Pond plants hide tadpoles and feed them." (13 từ), có dấu hiệu "thức ăn"; `> dựa trên` ghi rõ `fact`. Thêm `[CẦN KIỂM]` (nòng nọc ăn gì) | đã sửa |
| L4 | sv/05 q3 | `fact` ô In a pond thành "A lotus needs sun to grow and bloom." (14 từ); trỏ ô In a pond và On sand hills. Thêm `[CẦN KIỂM]` | đã sửa |
| L4 | ct/03 q6 | trỏ thêm ô Food from animals (bài hai) và hình chuỗi của chính câu; không đổi lựa chọn | đã sửa |
| L4 | ct/04 q5 | gà bỏ; chuỗi mới lúa, chuột, cú (thẻ `q5_rice`, `q5_mouse`, `q5_owl`); **version 1 → 2** | đã sửa, chờ designer xác nhận hình ô Compare có chuột và cú |
| L4 | ct/01 q3 | đáp án cá vàng → gà mái (`q3_hen`, thấy ở ảnh ô Fed by people); giải thích thành lý do; q3 đã version 2 ở vòng 1, không bump thêm | đã sửa |
| L5 K12 | sv/05 w2, sv/03 q2, ct/04 q5, ct/03 q6 (hỏi dạng câu hỏi) | gợi ý viết thành lời nhắc nhìn/nghĩ, không là câu hỏi | đã sửa |
| L5 K12 | sv/01 q2, w2; sv/02 q2, q5 (gợi ý nêu tên ô đáp án) | gợi ý đổi sang vật quen ("Think of a ball on the floor", ...) | đã sửa |
| L6 K14 | sv/04 (voọc, sao biển, rùa biển, cá thòi lòi) | ô Forest/Sea/Mangrove và ý chính 1, 3 chuyển sang tên chung (monkeys, fish, small fish); tên con vật phụ còn ở thẻ, từ vựng có ảnh | đã sửa |
| L6 K14 | sv/06 (cuốn chiếu) | ô In dry leaves: "Small bugs", "Some bugs" | đã sửa |
| L6 K14 | ct/02 egret (`fact` ô Food from animals) | "Some birds wade in fields to eat frogs." | đã sửa |
| L6 K14 | ct/04 sparrow (ô Food for many) | giữ tên (cốt của ô, q3 hỏi). `→ designer`: ảnh ô thêm vài chú chim sẻ đậu ăn thóc; nếu không có ảnh, báo T đổi `fact` và q3 | còn, chờ designer |
| L9 | sv/07 q5 | câu thành "Which one is a place to hide?" (một đáp án); **version 1 → 2**; gợi ý mới | đã sửa |
| L10 | sv/03 q6 (:495), sv/07 q1 (:366) | giải thích nêu lý do nhìn thấy, không nhắc lại kết luận | đã sửa |
| L12 | ct/03 q1 | **version 1 → 2** (đã đổi lựa chọn ở vòng 1 mà chưa bump) | đã sửa |
| Đỏ máy | ct/02 q5 `rubric_basis_missing` | dòng mở đầu `> dựa trên ô Food chain ...` | đã sửa |
| Đỏ máy | ct/04 q2 `rubric_basis_missing` | dòng mở đầu `> dựa trên ô Same start ...` (bản cũ mở bằng "bài ...") | đã sửa |
| Đỏ máy | ct/03 `age_words_en` (q3_cabbage) | "A cabbage leaf is a plant." (6 từ); VI "Lá cải là một loại cây." | đã sửa |
| Soi lại | ct/01 q3, q4 (K10), q3 (K13) | q3 xem hàng L4; q4 cú đã có ở ô Hunt, giữ | đã sửa / giữ |

**Bump version vòng 2:** sv/07 q5 (1 → 2), ct/03 q1 (1 → 2), ct/04 q5 (1 → 2). ct/01 q3 giữ version 2.

**Cho designer:**
- ct/01 q3: `q3_hen` mượn `moi-loai-mot-vai/q1.q1_hen` (gà mái, crop ngang 5:2); bỏ `q3.q3_goldfish`.
- ct/04 q5: hai thẻ mới `q5_mouse`, `q5_owl` (dùng lại `tray_mouse`, `tray_owl` của Chơi bài này; chọn `crop` khác nếu trùng ảnh lựa chọn); bỏ `q5_grasshopper`, `q5_hen`. Xác nhận hình ô Compare có cả chuột và cú.
- ct/04 ô Food for many: ảnh bông lúa kèm chim sẻ đậu ăn thóc (L6).

**Cho dev / ios-dev:** key point sv/04 đổi chữ (ý 1 "Monkeys and birds live in forests.", ý 3 "Fish live in the sea. ..."); T dự kiến [2,1,3] giữ nguyên, nhờ A2 đo lại. sv/05 ý 1 vẫn [1,2,3]. K14 sv/04, sv/06, ct/02 giảm 1 chỗ; đo lại. `fact` sv/04 Pond (13 từ) và sv/05 Pond (14 từ) gần ngưỡng K6 15 từ; đo lại.

**Cho người kiểm chuyên môn:** [CẦN KIỂM] mới ở sv/04 (nòng nọc ăn cây thuỷ sinh) và sv/05 (sen cần nắng).

**T vòng 2b (sau designer, ct/04 L6 sparrow):** designer không có ảnh chim sẻ; ảnh ô Food for many là chú chim ăn thóc (CC BY 2.0). `fact` đổi "Birds come in big groups to eat rice."; alt ảnh ô "A bird eating ripe rice in a field". q3 đổi thành "A bird eats rice, like a mouse." (đáp án vẫn Đúng, ảnh câu là ảnh ô, gợi ý "Look at the ripe rice ears."), **version 1 → 2**. Thẻ `q5_owl` giữ cú sừng lớn, alt/brief đã khớp. "sparrow" còn ở ct/04 chỉ là lựa chọn q1_sparrow (có ảnh riêng `tray_sparrow`) và hình ghép ô Compare; không còn ở `fact`, q3. Bump vòng 2 thêm: ct/04 q3 (1 → 2).

**Còn lại:** không còn mục L6 treo. Chưa chạy thước đo máy nên K14, K6 chưa kiểm số.

### content-editor S vòng 2 (10/12)

Bản nháp do AI soạn; chưa duyệt. Phạm vi: Explorer #1 gn/01–08 + `gn/_topic.md`. Không có Bash: chưa chạy `validate`, `terms`, `--key-points`; số từ EN tính tay, ghép ý chính gn/07 tính tay theo `key-points.ts` (dev đo lại ở A2). Đã sửa thêm một lỗi của vòng 1: gn/07 sau khi bỏ khối `arthropod` còn sót hai dòng `image.alt` ngay dưới `### crab` (`md_duplicate_field`), đã xoá; khối `crab` giữ `id`.

| Mã | Chỗ | Cách sửa | Trạng thái |
| --- | --- | --- | --- |
| L1 | gn/02, gn/07 | dòng `> K1, K3:` chuyển từ đầu bài xuống dưới `#### group` ô đầu (`explore_fur`, `explore_backbone`) | đã sửa |
| L3 | gn/07 trục | câu hỏi trục đổi thành "How many legs do animals with no backbone have?", khớp mẫu đếm chân của bốn ô sau; ý chính giữ | đã sửa |
| `key_point_picture` | gn/07:31 | câu chính ô Insects thành hai câu "Insects have six legs. They have no backbone." (mỗi câu một ý); ý chính hai nay chung "insect", "backbone" với ô này (tính tay: 2). `fact` ô đổi sang "A grasshopper jumps on strong back legs." | đã sửa, dev đo lại |
| L4 K10 | gn/01 q4 | `fact` ô Pets đổi thành "We feed kittens fish. Fish can be pets." (cá nằm ngay trong chữ ô); hint "Remember what we feed kittens."; q6 trỏ đúng `fact` mới | đã sửa |
| L4 K10 | gn/06 q6 | hỏi cá sấu thay mèo ("What does a crocodile eat?"), dấu hiệu ở `fact` ô Meat-eaters; **version 1 → 2** | đã sửa |
| L4 K10 | gn/07 q2, q4 | `fact` ô Backbone thành "Fish, frogs and snakes have backbones." (cá, ếch ngay trong chữ ô); q4 thêm trỏ câu chính ô Insects | đã sửa |
| L4 K10 | gn/07 q5 | `fact` ô Crabs thành "A crab's legs bend at little joints." | đã sửa |
| L6 K14 | gn/07 centipede | bỏ "centipede" khỏi câu chính và `fact` ô Lots of legs ("Millipedes have lots of legs.", `fact` "A millipede moves its legs in waves." `[CẦN KIỂM]`), đổi hai ví dụ rết sang cuốn chiếu | đã sửa |
| L6 K14 | gn/07 shrimp | nhãn ô "Crabs and shrimps" → "Crabs" (tôm còn ở thẻ Chơi và lựa chọn q1 có ảnh riêng) | đã sửa |
| L6 K14 | gn/07 tadpoles | w3 `explanation_correct` thành "Yes! Frog eggs float in the water." | đã sửa |
| L6 K14 | gn/08 hearts, brain | `fact` bạch tuộc "An octopus has eight soft arms.", `fact` bọt biển "A sponge stays in one place." | đã sửa |
| L7 K14 | gn/01 wild animal | K14 giảm còn 2 (pets, wild animals): nhãn ô "Farm animals" đổi "Animals in the yard" (bốn từ, thẻ câu), bỏ khối từ vựng `farm_animal`; gn/02 w2 hint và dòng ôn đổi theo nhãn mới | đã sửa; tester kiểm tay |
| L8 | gn/03 bat, fur | lựa chọn `q6_bat` có ảnh dơi riêng (đạt theo pm); không đổi. `fur` chỉ ở `feedback` kèm ảnh con đó | giữ, nhờ tester xác nhận |
| L8 | gn/05 bats | ô Wings giữ "bats"/"bat" (cốt của q4); gn/05 K14 dự kiến 0–1 cộng "bat" ≤ 2 nếu máy tính | giữ, dev đo lại |
| L9 | gn/02 q5 | đổi thành "Which one do all mammals have?" (một cách đọc); **version 1 → 2** | đã sửa |
| L9 | gn/05 q1, q3 | q1 đọc lại: một cách đọc, giữ; q3 prompt "Which body part do fish use to swim?", không đổi đáp án, không bump | đã sửa |
| L10 | gn/05 giải thích | q1, q2, q3 nêu dấu hiệu thấy được | đã sửa |
| `hint_reveals_answer` | gn/02:468 q5 | hint "Remember the rabbit picture." | đã sửa |
| `hint_reveals_answer` | gn/05:307 q1 | hint "Remember the egret in the sky." | đã sửa |
| `age_words_en` | gn/06:509 | q5 prompt "An egret eats plants and meat." (6 từ), đáp án vẫn Sai | đã sửa |
| `rubric_basis_missing` | gn/08 q4, q5 | thêm dòng mở đầu `> dựa trên ô Spiny skin`, `> dựa trên ô Full of holes` | đã sửa |

**Bump `version` vòng 2:** gn/02 q5 (1 → 2), gn/06 q6 (1 → 2). Vòng 1 giữ: gn/05 q4, gn/06 q5, gn/08 q4, gn/08 q5 (không bump thêm). Tổng bốn của vòng 1 cộng hai của vòng 2 là sáu câu.

**K14 dự kiến sau vòng 2:** gn/01 2, gn/02 1, gn/03 1, gn/04 2, gn/05 0–1 (+ bat), gn/06 2, gn/07 2 (backbone, insect), gn/08 2 (spiny skin, mollusc).

**Cho designer:** (1) khoá ảnh `vocab.farm_animal` (gn/01) mồ côi; không đổi `w1_buffalo`. (2) gn/06 q6: ảnh câu hỏi `w3_cat` không còn khớp đề (hỏi cá sấu); app ẩn hình câu hỏi khi mọi lựa chọn có ảnh, nếu không ẩn thì thay ảnh trung tính, không đổi khoá. (3) gn/07 ô Crabs, Insects: ảnh giữ.

**Cho dev / ios-dev:** clip EN+VI mới cho: gn/01 `fact` Pets, q4 hint; gn/02 q5 (prompt, hint, giải thích), w2 hint; gn/05 q1 hint, giải thích, q2, q3 prompt, giải thích; gn/06 q5 prompt, q6 (prompt, hint, giải thích); gn/07 câu chính ô Insects, `fact` ô Backbone, Insects, Crabs, ô Lots of legs (câu chính, `fact`), nhãn ô Crabs, w3 giải thích; gn/08 `fact` bạch tuộc, bọt biển. `KeyPointPicturesTests.table` gn/07: tính tay ý chính hai ghép ô Insects, bảng [1,2,3] giữ.

**Cho người kiểm chuyên môn:** [CẦN KIỂM] mới: gn/07 cuốn chiếu cử động chân thành từng đợt sóng; "mèo ăn cá" ở gn/01 (kiến thức phổ thông, không cờ).

**Bổ sung vòng 2 (S, 10/12, sau lỗi `validate` gn/01:581):** (1) gn/01 thêm lại từ vựng thứ tư `chick` · "gà con" (`tier: core`, `id:` để trống cho dev cấp, ví dụ "A chick is a baby hen.", brief "Dùng lại hình `explore_animals`"): "chick" nằm trong `explorer-picture-names-en.txt` và ảnh gà mẹ, gà con của ô Animals đang hiện nên không tăng K14 (vẫn 2). → designer: thêm khoá `vocab.chick` trỏ `explore_animals`; nếu thấy ảnh này trùng với từ `animal` (luật 11) thì báo S để đổi hình khác. (2) gn/06 q6: `image.brief` và `alt` đã đổi sang "Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`" (cá sấu trên bờ sông, alt "A crocodile on a riverbank" · "Con cá sấu trên bờ sông"), hết nhắc mèo; khoá `q6` giữ, designer theo `q4_croc`/`q1_reptiles` như đã ghi ở mục designer vòng 2 điểm 5 (từ `meat` vẫn dùng `w3_cat`, không đổi).

### designer vòng 2 (10/12)
(designer 10/12; chỉ sửa JSON chọn ảnh; không sửa md, không tts/build, không commit.)

**Đo:** `images check` ba thư mục Explorer: `images check: 19 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 28 (places_in_lesson 28, option_and_card 0, twice_in_run 0)`. **Lưu ý:** 8 file JSON `goi-ten-va-nhom-dong-vat` hiện "chưa kiểm" (md chưa hợp lệ) nên con số trên chưa tính gn: `validate content/explorer` đang 1 lỗi `gn/01-con-vat-nuoi-trong-nha.md:581 [schema] ## Từ vựng: cần ít nhất 4 từ (###), đang có 3` (S bỏ `farm_animal` còn 3 từ; **S bổ sung một từ hay hạ ngưỡng, không phải việc designer**). Chạy lại `images check` sau khi S sửa. 0 `image_reuse_target_missing`.

**Việc làm:**
1. **ct/04 ô Food for many (`explore_many`):** không có ảnh chim sẻ ăn lúa CC0/PD/CC BY đủ lớn (tìm Commons và Openverse nhiều lượt: chỉ có ảnh sẻ nhỏ 500×375, hay chim di, chim sẻ Java). Đã đổi sang ảnh **chim di ba màu đậu ăn thóc trên bông lúa chín** (Commons "A Tricolored Munia grabbing paddy off the harvest (50590306796)", Hari Patibanda, CC BY 2.0, https://commons.wikimedia.org/wiki/File:A_Tricolored_Munia_grabbing_paddy_off_the_harvest_(50590306796).jpg; crop vuông bỏ dòng tên tác giả in ở góc ảnh). Đây **không phải chim sẻ**. → **T:** đổi `fact` thành "Birds come in big groups to eat rice." / nhãn chim chung, và q3/thẻ "chim sẻ ăn lúa" nên sửa để ảnh khớp chữ (hoặc báo designer nếu muốn giữ "Sparrows" và tìm tiếp). `alt` ô: "A bird eating ripe rice in a field" / "Con chim ăn bông lúa chín ngoài đồng".
2. **ct/01 q3:** `q3.q3_hen` `same_as` `q1.q1_hen` của `moi-loai-mot-vai` (crop 5:2); bỏ `q3.q3_goldfish` (không ai mượn).
3. **ct/04 q5:** thêm `q5.q5_mouse` (`same_as` `tray.tray_mouse` của `moi-loai-mot-vai`); `q5.q5_owl` **không** dùng `tray_owl` (cùng ảnh cú con với `w1_owl`, `w3`: vi phạm `option_and_card`), mà `same_as` `q5.q5_owl` của *Trên bầu trời có gì* (cú sừng lớn, PD, USFWS Pacific, thẻ dọc đã có sẵn). Bỏ `q5_grasshopper` (ảnh châu chấu mới tuần trước: bỏ khỏi JSON, file nguồn Commons còn trong cache không dùng) và `q5_hen`; không ai mượn. **Hình ô Compare (`explore_compare`) có cả chuột và cú ở hàng trên (lúa, chuột, cú), hàng dưới lúa, chuột, mèo: xác nhận.** Cú ở q5 là cú sừng lớn, khác loài trong ảnh Compare (cú con): → T nếu muốn thẻ khớp ảnh Compare thì báo, designer tìm ảnh cú con thẻ dọc (hiện không có ảnh khác).
4. **gn/01:** gỡ `vocab.farm_animal` (không ai mượn); `w1_buffalo` không đổi.
5. **gn/06 q6:** mọi lựa chọn (`q6_grass`, `q6_banana`, `q6_fish`) đều có ảnh, nên Explorer ẩn ảnh câu hỏi (`image-slots.json`: `hide_question_image_with_picture_choices: true` cho explorer): bé không thấy ảnh mèo `q6`. Giữ khoá `q6` (không ai mượn nhưng không đổi theo luật); → **S:** sửa brief/alt của `q6` cho hết nhắc mèo ("Dùng lại hình `q4_croc`…", alt "A crocodile on a riverbank") cho đồng bộ với đề; JSON sẽ theo khi S báo.

### dev pha A2 (10/12)
(dev 10/12; đo trên cây làm việc sau S, T vòng 2 và designer vòng 2; chỉ sửa cơ khí 2 việc dưới; không sửa md nội dung, không tts/build, không commit. Đầu ra ở `/private/tmp/claude-501/s/235946646309/scratchpad/A2/`.)

**Việc cơ khí trước khi đo**
- (a) `content-cli ids` trên ba thư mục: 1 id mới trong 1 file, khối `### chick` gn/01 (dòng 618) nhận `a39ed658-4675-4a9e-b7a5-e6594c123939`.
- (b) `content/images/explorer/goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha.json`: thêm `vocab.chick`. Lần đầu theo đúng lời dặn (`same_as` `learn.explore.explore_animals`) thì `images check` báo **lệch khung 1** (ảnh vuông 1024×1024 vào khung thẻ từ vựng 2:1). `explore_animals` là ảnh vuông, còn `vocab.animal` cùng ảnh gà mái với gà con đã được crop 2:1 (SK-043). Đã đổi thành `"same_as": "vocab.animal"` (cùng bài, cùng ảnh hen with chicks, crop 2:1) → lệch khung 0. Designer đọc lại nếu muốn ảnh khác. Brief của khối vẫn nói "dùng lại hình explore_animals"; không lệch về mặt hình (cùng ảnh gốc).

**Kết quả**
| Đo | Kết quả |
| --- | --- |
| validate ba chủ đề (`--min-app-version 0.4.0 --key-points`) | 22 file (19 bài) · **0 lỗi** · 31 cảnh báo, toàn `md_needs_check` 22, `topic_play_repeat` 7, `topic_play_variety` 2 (cảnh báo cũ, không phải rubric). Không còn `rubric_lead_sentence`, `rubric_basis_missing`, `hint_reveals_answer`, `age_words_en`, `no_shared_words` nào ở lô |
| validate toàn kho | 273 file (239 bài) · **0 lỗi** · 977 cảnh báo (pha A: 987). Ngoài lô: basis_missing 370, axis_question 45, term_ceiling 31, lead_sentence 15, key_point_name 7, image_reuse_target_missing 2: đều ngoài lô E1, không đổi do dev |
| `image_reuse_target_missing` trong lô | **0** (2 ca nằm ngoài lô) |
| K14 Explorer mặc định (lô) | **0/19 vượt**. Đổi so pha A: gn/01 2→1 (`pets`; `chick` là tên thấy được nên không tính); gn/06 4→2 (`herbivore`, `carnivore`); sv/01 1→2 (`non-living`, `non-living things`) |
| K14 `--unbold group` (lô) | gn/04 = 4 (`amphibians`, `gills`, `breathe`, `hatch`) và gn/07 = 3 (`insects`, `backbone`, `waves`) **vượt trần 2**; gn/08 4→2; sv/05 0→1 (`bloom`); gn/01 1, gn/06 2, sv/01 2. Chế độ này là tham khảo (không phải cổng) |
| K14 ngoài lô Explorer | mặc định đổi 2 bài (do bổ sung `coral reef`/`sea turtle` ở noi-song-tren-trai-dat/05: 1→2; co-the-cua-em/03: 1→3 `heart`, `lungs`, `brain`); `--unbold group` đổi thêm noi-song-tren-trai-dat/04 5→4, thoi-tiet-va-cac-mua/02 6→5. Chưa truy nguyên nhân từng bài (nội dung hoặc danh sách từ đổi sau pha A); dev không sửa content/. Mặc định ngoài lô còn 13 bài vượt (pha A: cùng tập), cần pm biết co-the-cua-em/03 tăng lên 3 (trần 2) |
| K14 Discoverer / Scientist | so HEAD (`D0/after-*`): **0 bài đổi** ở cả mặc định và `--unbold group` (Disc vượt 13/30, Sci 5/17, giữ nguyên) |
| `measure-explorer` | 19 bài · 76 ô Học · 162 màn · **1 vượt**: `học_quá_15` sv/06:163 `explore_leaves` 16 từ EN (câu chính 8 + fact 8, tối đa 15). Dài nhất màn 11 từ (ct/03:412); giọng EN 8.8 s, VI 8.5 s; ký tự EN 51, VI 61 |
| Câu EN > 8 từ | 0 trong bài (chỉ `_topic.md` sv:46 "A toy car moves, but it is not alive." phần mô tả chủ đề, không phải màn). Pha A có gn/06:509 và ct/03:394, nay hết |
| Fact (chữ số / đơn vị đo) | 0 dòng `.en`/`.vi` có chữ số hoặc đơn vị |
| Lời Na (`speaker:`) | 0 |
| Phủ định trong prompt/statement/instruction EN | 1: sv/03:358 `prompt.en: Which one was never alive?` (có ghi K11 ở dòng 36, cố ý) |
| `hint.en` kết thúc bằng `?` | 0 |
| Version ≤ HEAD+1 | **17 câu bump đều đúng +1, không câu nào vượt** (xem dưới) |
| `images check` ba thư mục | `19 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 29 (places_in_lesson 29, option_and_card 0, twice_in_run 0)` |
| Ghép ý chính ↔ `KeyPointPicturesTests.table` | 19 bài, **15 khớp, 4 dòng ios-dev sửa/thêm** (dưới) |

**`places_in_lesson` 29 (ticket đặt ≤ 28)**: designer vòng 2 đo 28, dev đo lại trên cây hiện tại ra 29 (pha A cũng 29); chênh 1 chưa truy được nguyên nhân (có thể do `vocab.chick` mượn `vocab.animal` hoặc sửa S/T sau lúc designer đo). `option_and_card 0`, `twice_in_run 0`, không lỗi; pm quyết giữ hay siết ngưỡng. Phân bố 29 chỗ theo bài: ct/01 1, ct/02 2, ct/03 3, ct/04 3, gn/08 1, sv/01 3, sv/02 4, sv/03 3, sv/04 2, sv/05 2, sv/06 3, sv/07 2.

**Câu bump version (17, tất cả +1)**
ct/01 q1, q3; ct/02 w2; ct/03 q1 (nay đã bump, pha A là thiếu), q3; ct/04 q3 ("Birds"), q5; gn/02 q5; gn/05 q4; gn/06 q5, q6; gn/08 q4, q5; sv/01 q3, q5; sv/03 q3; sv/07 q5. Pha A: 11; thêm so pha A: ct/03 q1, ct/04 q3, ct/04 q5, gn/02 q5, gn/06 q6, sv/07 q5.

**Id mất / mới** (HEAD → cây): gn/01 mất `farm_animal` (8a0a6443-…; khối đã gỡ, designer cũng gỡ `vocab.farm_animal`), mới `chick` a39ed658-…; gn/06 mất `omnivore` (7f8b5b91-…); gn/07 mất `arthropod` (e069d021-…). Cả ba là từ vựng bị bỏ có chủ ý (S); gói đã phát hành cũ không dùng id này nên không ảnh hưởng tiến độ, nhưng nếu `vocab_progress` của bản beta đã trỏ tới thì ios-dev biết id đã đổi.

**Dòng ios-dev sửa/thêm trong `KeyPointPicturesTests.table`** (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`)
- SỬA `goi-ten-va-nhom-dong-vat/con-vat-an-gi`: `[1,2,4]` → `[1,3,4]`
- SỬA `sinh-vat-song-o-dau/vat-song-hay-khong-song`: `[1,2,4]` → `[1,3,4]`
- THÊM `sinh-vat-song-o-dau/noi-song-cua-con-vat`: `[2,1,3]` (mặc định hiện có `[1,2,3]`)
- SỬA `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`: `[1,4,3]` → `[1,4,2]`
(15 bài còn lại khớp bảng/mặc định. Giống pha A; không thêm dòng mới.)

**Bảng dòng đỏ còn lại**
| Thấy lần đầu | File:dòng | Mã | Ai sửa | Chạy lại |
| --- | --- | --- | --- | --- |
| pha A (còn nguyên) | sv/06:163 (`explore_leaves`) | `học_quá_15` 16 từ EN (8+8) | S (cắt fact xuống ≤ 7 từ hoặc câu chính ≤ 7) | measure-explorer: 1 vượt |
| pha A2 (chế độ tham khảo) | gn/04 | K14 `--unbold group` 4 > 2 | S nếu muốn sạch ở chế độ group (không phải cổng) | `terms --group explorer --unbold group` |
| pha A2 (chế độ tham khảo) | gn/07 | K14 `--unbold group` 3 > 2 (mặc định 2 đạt) | như trên | như trên |
| pha A2 (ngoài lô) | co-the-cua-em/03 | K14 mặc định 3 > 2 (`heart`, `lungs`, `brain` cùng vào dòng nhãn 30, đếm từ nhãn + vocab) | pm quyết: nhận vào lô riêng của chủ đề đó hoặc mở rộng danh sách tên thấy được | `terms --group explorer` |

Hết dòng đỏ pha A đã sạch ở vòng này: gn/02:137 và gn/07:156 (lead), gn/07:31, gn/02:468 và gn/05:307 (hint), gn/06:509 và ct/03:394 (age_words_en), `rubric_basis_missing` ct/02:481, ct/04:401, gn/08:488, gn/08:539.

### tester rubric vòng 2 (10/12)

Chấm lại 19 bài theo ngưỡng Explorer trên cây làm việc sau S, T, designer vòng 2 và dev A2 (HEAD `282398a`, chưa commit). Đọc lại chữ Học, Quiz, gợi ý, giải thích, dòng `>` của cả 19 bài, đối chiếu `git show HEAD:`. Máy chạy lại (đầu ra ở scratchpad `T/r2-*`): `terms --group explorer` ba thư mục: 0 bài vượt K14 mặc định (gn 8, sv 7, ct 4); `validate --min-app-version 0.4.0 --key-points` ba thư mục: 0 lỗi, chỉ cảnh báo cũ (`md_needs_check`, `topic_play_*`), không còn dòng đỏ rubric nào; `measure-explorer.ts` ba thư mục: **1 vượt** `sv/06:163`; `images check` ba thư mục: lệch khung 0, `image_small` 0, `image_reused` chỉ cảnh báo. Số bump version: 17 câu đều +1 (đếm lại, khớp dev A2); không câu nào đổi đề/đáp án/lựa chọn mà còn `version: 1`, trừ `gn/05` q3 (chỉ đổi lời, xem G2).

**Kết luận: KHÔNG ĐẠT vòng 2 (gần đạt).** 13/19 bài sạch ở mọi tiêu chí nặng. 6 bài còn T: gn/01, gn/02 (K14, chờ pm chốt `farm animal`), gn/06 (K10), sv/02 (K10 nặng), sv/06 (máy đỏ K6), sv/07 (K10). Thêm một lỗi tiền đọc ở gn/02 q5. Mọi 12 mã vòng 1 đã sửa hoặc có kết luận, nhưng sửa vòng 2 sinh ra lỗi mới ở nhóm dưới đây. Cần vòng 3 (còn trong 3 vòng).

**Lưới 19 x K1-K16** (Đ = đạt; T kèm `file:dòng`, mức; K2, K4, K9, K15, K16 không phát hiện gì ở cả 19 bài nên chỉ ghi Đ; K6 = độ dài ô/màn do `measure-explorer`; K7 = VI; K8 = ý chính; K1, K3 = dòng `> K1, K3` và dấu hiệu đầu ô; K5 = trục; K10 = cơ sở `> dựa trên ô`; K11 = một cách đọc; K12 = gợi ý; K13 = giải thích; K14 = thuật ngữ):

| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gn/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý: `:495` cò không có thẻ Chơi) | Đ | Đ | Đ | **T lỗi** `:190` (M1) | Đ | Đ |
| gn/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T lỗi** `:480-493` (M2) | Đ | Đ | **T lỗi** `:71` (M1) | Đ | Đ |
| gn/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý `:552` q6 chỉ dựa bài trước) | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý G2) |
| gn/06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T lỗi** `:472` q4 (M3) | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/07 | Đ | Đ | Đ | Đ | Đ (góp ý G3) | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:420` q2 (M5) | Đ | Đ | Đ | Đ |
| gn/08 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:439` q4 (M6) | Đ | Đ | Đ | Đ | Đ |
| sv/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nặng** `:445`, `:490` q4, q5 (M4) | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (`> K11` `:36`) | Đ (góp ý `:493` q6) | Đ | Đ | Đ | Đ |
| sv/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý `:537` q5) | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/06 | Đ | Đ | Đ | Đ | Đ | **T lỗi** `:163` (M7) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/07 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T lỗi** `:549` q6 (M8) | Đ | Đ | **T nhẹ** `:97` w2 (M9) | Đ | Đ | Đ |
| ct/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý `:551` q6) | Đ | Đ | Đ (góp ý `:403` q2) | Đ | Đ | Đ |
| ct/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| ct/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| ct/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |

**Lỗi mới / còn lại vòng 2 (mã M):**
- **M1 (lỗi, K14, chờ pm):** S đổi nhãn ô `explore_farm` thành "Animals in the yard" và bỏ từ vựng `farm_animal`, nhưng "farm animals" vẫn nói ở `gn/01:190` (câu chính ô), `gn/02:71` (đề w2 "Which one is a farm animal?"), `ct/01:30`, `ct/01:211` mà không ô nào dạy. Máy đếm 1 (chỉ `pets`), tay: `pets` + `wild animals` = 2, cộng `farm animals` = 3 nếu pm vẫn coi đây là thuật ngữ khái niệm (pm đã coi là từ vựng ở vòng 1). Nếu tính thì gn/01 = 3 > 2. Cách sửa: đổi chữ thành "animals in the yard"/"animals at home" ở các chỗ trên, hoặc pm chốt không tính. `chick` đúng là tên thấy được có hình (ô Animals có gà mẹ, gà con; `vocab.chick` mượn ảnh ô, dev đã crop 2:1): không tính.
- **M2 (lỗi, K11/tiền đọc):** `gn/02:480-493` q5 "Which one do all mammals have?": lựa chọn "fur" là ảnh con dơi quả dang rộng cánh, "wings" là ảnh con cò bay. Bé 5-7 tuổi nhìn hình thấy cả hai đều có cánh; dơi vừa là thú, vừa có cánh nên "wings" cũng đọc được là đúng. Mong đợi: hai hình phân biệt được bằng hình (ảnh lông thú cận cảnh so với ảnh cánh chim); thực tế: hai ảnh con vật bay. S và designer sửa; đổi ảnh `q5_bat` sang ảnh lông (mèo, thỏ), không dùng dơi cho nhãn "fur".
- **M3 (lỗi, K10):** `gn/06:472` q4 "Who else eats plants and meat?" đáp án gà. Dấu hiệu gà ăn cả hai chỉ ở `examples` ô Eat both (`:228` "a hen eats seeds and worms"), mà app chỉ đọc `examples` khi ô không có `fact` (ô này có `fact` gấu); ô Different food chỉ nói gà nuốt sỏi. Gà không phải thẻ Chơi (thẻ: thỏ, voi, cá sấu, vịt). Mong đợi: dấu hiệu nằm trong `sentence`/`fact` hoặc hình ô. Cách sửa: thêm vào `fact` ô Eat both, hoặc đổi đáp án sang vịt (đã có thẻ Chơi ở giỏ Eats both).
- **M4 (lỗi nặng, K10):** `sv/02:445`, `:490` q4, q5: "plants move slower than a snail". Không ô nào nói cây chậm hơn ốc sên. Ô Plants move slowly chỉ nói "very, very slowly"; ốc sên không có ở Học hay thẻ Chơi bài này (chỉ là thẻ q4); câu so sánh nằm ở dòng `[CẦN KIỂM]` `:448` mà app không đọc. Tái hiện: đọc `fact`/`sentence` ô Plants move slowly (`sv/02:156-158`): không có "snail". Mong đợi: một ô có "slower than a snail", hoặc đổi so sánh sang thứ ô nói rõ. Sửa: T (thêm vào `fact` ô Plants move slowly hoặc đổi q4, q5; bump nếu đổi đáp án).
- **M5 (lỗi nhẹ, K12):** `gn/07:420` q2 "A fish has a backbone." gợi ý "Think of the bones in fish you eat." gần như nói đáp án Đúng (xương cá, xương sống). Chỉ nên nhắc dấu hiệu chung: "Look at the picture." hoặc "Remember the Backbone picture." (tên ô là "Backbone": không phải đáp án, được).
- **M6 (lỗi nhẹ, K11):** `sv/01:439` q4 "Which one is non-living?" có tiền tố phủ định "non-"; chỉ `sv/03:36` có dòng `> K11:` cho phép. "Non-living" là nhãn ô (`Non-living things`) và từ khoá bài; cần dòng `> K11:` giống sv/03 (pm nhận) hoặc đổi thành "Which one is not alive?" (cũng phủ định, nên ưu tiên ghi `> K11:`).
- **M7 (lỗi, K6, máy đỏ):** `sv/06:163` `explore_leaves` 16 từ EN (8 + 8) > 15. T vòng 2 đổi "Small bugs"... làm câu dài hơn. Cắt `fact` xuống 7 từ ("Some bugs curl up to stay safe.").
- **M8 (lỗi, K10):** `sv/07:549` q6 "Which one likes to sit in the sun?" (thằn lằn). Dấu hiệu "thằn lằn phơi nắng" chỉ ở dòng `[CẦN KIỂM]` `:552`, không ở ô nào; ô Flowers chỉ nói bướm ưa nắng, thằn lằn ở bài chim-va-bo-sat nói da khô có vảy, không nói phơi nắng. Gợi ý "dry, scaly skin" không dẫn tới "sun". Sửa: đổi câu (hỏi thứ ô nói rõ, như bướm) hoặc thêm vào `fact`.
- **M9 (lỗi nhẹ, K13):** `sv/07:97` w2 explanation_correct "A plastic bottle was never alive." không phải lý do cho câu "made in a factory"; lý do nằm ở `explanation_wrong` ("People make bottles from plastic."). Đổi sang lý do đó.

**Góp ý (không chặn):**
- G1: `ct/01:551` q6 `> dựa trên` trỏ ô Graze cho "voọc tự tìm ăn" (trâu là vật nuôi); đúng ra trỏ `gn/01` ô Wild animals (`fact` voọc tự tìm thức ăn). `ct/01:403` q2 giải thích "Food helps baby animals grow" gần như chép lại đề.
- G2: `gn/05` q3 đổi lời đề ("Which body part do fish use to swim?") không bump; cùng nghĩa nên chấp nhận, ghi để biết.
- G3: `gn/07` K5: câu hỏi trục đếm chân, nhưng ý chính ba nói khớp chân; ghép được, chỉ lệch nhẹ.
- G4: `sv/03:493` q6 hint "Dead things were alive once." gần là định nghĩa quyết đáp án; chấp nhận vì cần cho bé, nên đổi thành nhắc hình hòn đá.
- G5: `gn/01:495` q5 (cò) và `gn/04:552` q6 (cá heo): chỉ có dấu hiệu ở bài trước hoặc hình giỏ Chơi; đạt vì bài trước có chữ, nhưng nên nhắc lại ở một ô.
- G6: dev A2 `places_in_lesson` 29 vs designer 28 (cảnh báo, không phải cổng).

**Bảng L1-L12 vòng 1 → vòng 2:**
| Mã | Vòng 1 | Vòng 2 |
| --- | --- | --- |
| L1 dòng `> K1, K3` ngoài ô đầu (gn/02, gn/07) | lỗi chặn | **đã sửa** (`gn/02:145`, `gn/07:165` trong khối ô đầu; máy hết đỏ) |
| L3 trục gn/07 | lỗi | **đã sửa** (câu trục đếm chân khớp bốn ô; còn G3) |
| L4 K10 (gn/01 q4, gn/06 q6, gn/07 q2 q4 q5, sv/04 q6, sv/05 q3, ct/03 q6, ct/04 q5) | lỗi chặn | **đã sửa** cả chín chỗ (dấu hiệu nằm trong `fact`/`sentence` hoặc chuỗi đổi); **còn mới** M3, M4, M8 |
| L5 K12 (bốn gợi ý dạng câu hỏi + sv/01, sv/02) | lỗi | **đã sửa** (0 gợi ý kết thúc `?`; `hint_reveals_answer` 0); còn M5, G4 |
| L6 K14 tên thấy được thiếu hình (sv/04, sv/06, gn/07, gn/08, egret, sparrow) | lỗi chặn | **đã sửa** (viết lại chữ thành tên chung; mudskipper chỉ ở từ vựng có ảnh; "Birds" ở ct/04 khớp ảnh chim ăn thóc) |
| L7 `wild animal` gn/01 | lỗi chặn | **còn một phần**: `wild animals` + `pets` = 2 đạt, nhưng M1 (`farm animals`) có thể là 3 |
| L8 bat, fur, bats | lỗi | **đã sửa/chấp nhận** (`q6_bat` có ảnh bat riêng; `bats` ở gn/05 chỉ 1 chỗ, K14 ≤ 2) |
| L9 K11 mơ hồ (sv/07 q5, gn/02 q5, gn/05 q1 q3) | lỗi | **đã sửa** (một đáp án mỗi câu); **còn mới** M2 (gn/02 q5 ảnh) |
| L10 K13 | lỗi | **đã sửa** (sv/03 q6, sv/07 q1, gn/05: có lý do <= 8 từ); còn M9 |
| L11 11 dòng đỏ máy | lỗi | **đã sửa** 10/11; **còn** `sv/06:163` (M7) |
| L12 ct/03 q1 version | lỗi | **đã sửa** (1 -> 2, đã kiểm) |

**ct/01 và gn/04 (vòng 1 ghi Đ tạm), soi lại:** ct/01: q3 (hen có trong ô Fed by people), q4 (cú ở ô Hunt, cò ở gn/06 Meat-eaters), K13 q3 đạt; chỉ G1. gn/04: K10 mọi câu trỏ ô có dấu hiệu (q6 chỉ dựa bài trước, G5), K12 hint không chép đề, K14 = 2 (`amphibians`, `gills`), K5 song song. Đạt cả hai.

**Kiểm riêng theo lời pm:**
- **gn/01 K14 tay:** `pets` (nhãn ô Pets, từ vựng) + `wild animals` (nhãn ô, ý chính 2, tính vì máy bỏ qua `wild`) = 2; M1 `farm animals` có thể là 3. `chick`: tên thấy được, ảnh gà mẹ gà con của ô Animals hiện lúc nói `fact` (`:143`): không tính. Kết luận: **2 chắc, 3 nếu pm tính M1.**
- **gn/05 hint "Remember the egret in the sky."** (`gn/05:307`): ô Wings có ảnh cò bay (`tray_egret`, alt "An egret flying over the grass"): bài **có** con cò trên trời (ô Wings), nên hint khớp; tên ô "Wings" chính là đáp án nhưng hint nêu con cò, không nêu tên ô: **đạt**.
- **gn/06 q5 "An egret eats plants and meat." (Sai):** đạt K11: một đáp án Sai (cò ăn cá, ếch, côn trùng, không ăn cây; `fact` ô Meat-eaters "Crocodiles and egrets like to eat fish"; giải thích "An egret eats fish, not plants." có lý do); chỉ lưu ý câu có hai vế nên bé có thể nghe nửa đúng, hint "Remember the egret with a fish." đã chỉ về ô Meat-eaters. 6 từ, không phủ định.
- **ct/04 "Birds come in big groups to eat rice." (`ct/04:168`) và q3 "A bird eats rice, like a mouse.":** sự thật đúng (chim ăn lúa theo đàn: nguồn HKBWS, IRRI Rice Today ghi ở `ct/04:170-171`, đã kiểm SK-111); đổi "Sparrows" thành "Birds" khớp ảnh chim di ăn thóc (alt "A bird eating ripe rice in a field"), q3 trỏ ô Food for many và ảnh ô. Không cần `[CẦN KIỂM]` mới (dòng nguồn đã có). `sparrow` còn ở ct/04 chỉ là lựa chọn q1 có ảnh riêng: đạt.
- **`[CẦN KIỂM]` mới:** sv/04 nòng nọc ăn cây thuỷ sinh/tảo (`sv/04:166`): đúng cho đa số nòng nọc (chủ yếu ăn tảo, thực vật; một số ăn thêm thịt): chấp nhận, giữ cờ cho người duyệt; sv/05 sen cần nắng (`sv/05:126`): đúng (sen cần nắng đầy đủ để lớn và nở), giữ cờ; gn/07 cuốn chiếu chân lượn sóng (`gn/07:258`): đúng (chân đi thành sóng nối nhau), giữ cờ; cua mười chân (`gn/07:235`): đúng theo cách đếm phổ thông (cả hai càng), ảnh cua đồng thấy tám chân bò và hai càng, nên chấp nhận, giữ cờ.

**Việc theo người (vòng 3):**
- **S (#1):** M1 (đổi "farm animals" ở gn/01:190, gn/02:71, ct/01:30, ct/01:211 hoặc xin pm chốt), M2 (ảnh `q5_bat` gn/02), M3 (gn/06 q4), M5 (gn/07 q2 hint).
- **T (#2, #3):** M4 (sv/02 q4, q5), M6 (sv/01 q4 + `> K11:`), M7 (sv/06:163), M8 (sv/07 q6), M9 (sv/07 w2); G1 (ct/01), G4 (sv/03).
- **designer:** M2 ảnh lông thú cận cảnh cho `q5_bat` gn/02 (và ảnh cánh phân biệt nếu cần).
- **pm:** chốt M1 (`farm animals` có tính K14 không; nếu không thì ghi vào danh sách); G6 ngưỡng `places_in_lesson`.
- **dev:** không việc mới (máy đã khớp); sau vòng 3 chạy lại `terms`, `validate`, `measure-explorer`.

Chỉ sửa ticket, không đụng `content/`, không commit. Không dùng simulator.

### phiên chính sau tester vòng 2 + dev A2 (10/12)
- **M1 "farm animals":** KHÔNG tính K14 — cụm hai chữ thường bé dùng hằng ngày ("farm" + "animals"), tả nơi con vật sống, không phải tên nhóm khoa học; bài không dạy nó như khái niệm. gn/01 K14 = 2 (pets, wild animals). Không bắt sửa `gn/01:190`, `gn/02:71`, `ct/01:30`, `:211`.
- **`places_in_lesson`:** ngưỡng là "không tăng so mốc HEAD 34"; 29 đạt. Không siết.
- **co-the-cua-em/03 (Explorer #6, lô E2) K14 1 → 3 (heart, lungs, brain)** do gn/08 bỏ hearts/brain: nhận. Đó chính là các khái niệm bài đó dạy; ghi nợ cho SK E2 xử lý theo ngưỡng Explorer (bài cơ thể người, ngoại lệ TEMPLATE). noi-song-tren-trai-dat/05 1 → 2: trong trần.
- **`vocab.chick` trỏ `vocab.animal`** (dev, tránh lệch khung): nhận.
- Vòng 3 (cuối, giới hạn 3 vòng): S M2, M3, M5 (+ gn/05 q3 xem có cần bump); T M4, M6, M7 (`sv/06:163` ≤ 15 từ), M8, M9 + góp ý `ct/01:551`, `:403`, sv/03. M2 ưu tiên đổi lựa chọn sang ảnh có sẵn khác hẳn nhau; chỉ cần ảnh mới thì designer.

### content-editor S vòng 3 (10/12)

Bản nháp do AI soạn; chưa duyệt. Phạm vi: Explorer #1. Không có Bash: chưa chạy máy, dev chạy lại `validate`, `terms`, `measure-explorer`.

| Mã | Chỗ | Cách sửa | Trạng thái |
| --- | --- | --- | --- |
| M1 | gn/01 `farm animals` | không sửa (pm: không tính K14) | giữ |
| M2 | gn/02 q5 | lựa chọn "fur" đổi từ ảnh dơi dang cánh sang ảnh thỏ của ô Hair or fur (`explore_fur`), "wings" vẫn cò bay: hai hình khác hẳn. Option đổi tên `q5_rabbit`; hint thành "Think how a cat feels to touch." (không để hint "rabbit" trùng ảnh đáp án); `explanation_correct` "Yes! A rabbit has soft fur." Đề, đáp án (nhãn "fur"), nhãn giữ; q5 đã bump 2 ở vòng 2 nên **không bump thêm** | đã sửa, chờ designer |
| M3 | gn/06 q4 | `fact` ô Eat both thành "Hens eat both seeds and worms." (thay gấu; gà đã hiện ở ô Different food); `> dựa trên` trỏ `fact` mới. Q4 không đổi chữ, đáp án, lựa chọn: không bump | đã sửa |
| M5 | gn/07 q2 | hint thành "Remember the Backbone picture." (tên ô, không phải đáp án) | đã sửa |
| G2 | gn/05 q3 | không bump: vòng 2 chỉ đổi lời đề ("Fish swim fast. What do they use?" → "Which body part do fish use to swim?"); điều được hỏi (cá bơi bằng bộ phận nào), đáp án "fins" và ba lựa chọn giữ nguyên, nên theo luật chỉ bump khi đổi câu hỏi/đáp án/lựa chọn thì không bump; cần clip EN+VI mới | giữ |

**Cho designer (gn/02 q5):** thêm khoá `q5.q5_rabbit` `same_as` `explore_fur` (thỏ trắng trên cỏ, crop 5:2 lấy thân thỏ; alt "A white rabbit on the grass" · "Con thỏ trắng trên cỏ"). **Không xoá** `q5.q5_bat`: là gốc `same_as` của từ `bat` bài hai, `q4_bat` bài năm, `q6_bat` bài ba, w2 bài bảy; chỉ là q5 không còn dùng trực tiếp. Ảnh thỏ nay một chỗ dùng nữa (ô Học, từ `mammal`, gn/03 q3, gn/06, lựa chọn này): kiểm trần ba chỗ. Không cần ảnh mới.

**Cho dev / ios-dev:** clip EN+VI mới: gn/02 q5 hint, `explanation_correct`; gn/06 `fact` ô Eat both; gn/07 q2 hint. K14 gn/06 vẫn 2 (herbivore, carnivore); các bài khác không đổi. Bump version vòng 3: không.

### content-editor T vòng 3 (10/12)

Bản nháp do AI soạn; chưa duyệt. Phạm vi: Explorer #2 sv, #3 ct. Không có Bash: chưa chạy máy.

| Mã | Chỗ | Cách sửa | Trạng thái |
| --- | --- | --- | --- |
| M4 | sv/02 q4, q5 | `fact` ô Plants move slowly thành "Vine tips circle, even slower than a snail." (7 + 7 = 14 từ); `> dựa trên` q4, q5 trỏ `fact`. Đề, đáp án, lựa chọn không đổi, không bump. Thêm [CẦN KIỂM] tốc độ tua cuốn so với ốc sên | đã sửa; dev đo lại K14 (`snail` có thể thành thuật ngữ thứ ba vì ô chưa có ảnh ốc sên) |
| M6 | sv/01 q4 | dòng `> K11:` (nhãn nhóm Học, giỏ Chơi, từ vựng `non-living`) như sv/03 | đã sửa |
| M7 | sv/06 ô In dry leaves | "Small bugs hide in dry leaves." + "Some bugs curl up to stay safe." = 13 từ | đã sửa |
| M8 | sv/07 q6 | đáp án thằn lằn → bướm (`q6_butterfly`, ảnh `q4_butterfly`; dấu hiệu ở câu chính ô Flowers "Butterflies visit sunny flowers."); đề "Which one likes the sun?"; **version 1 → 2** | đã sửa |
| M9 | sv/07 w2 | giải thích khi đúng "Yes! People make bottles from plastic."; khi sai "A factory makes plastic bottles." | đã sửa |
| G1 | ct/01 q6, q2 | q6 trỏ ô Wild animals bài `con-vat-nuoi-trong-nha` (voọc tự tìm ăn) đối lại ô Fed by people; q2 giải thích khi đúng "Yes! Chicks peck food every day." (không chép đề), khi sai nói chim sẻ non ăn côn trùng | đã sửa |
| G4 | sv/03 q6 | gợi ý "Look closely at the stone." (không nêu định nghĩa) | đã sửa |

**Bump vòng 3:** sv/07 q6 (1 → 2). Các câu khác không đổi điều được hỏi.

**Cho designer:** không có ảnh mới. sv/07 q6 `q6_butterfly` mượn `q4_butterfly` (ảnh cũng ở ô Flowers; ô + lựa chọn = hai lần); bỏ `q6_lizard` (`w3_lizard` bớt một chỗ dùng).

**Cho dev:** clip EN+VI mới: sv/02 `fact` ô Plants move slowly; sv/06 câu chính và `fact` ô In dry leaves; sv/07 q6 đề, hint, hai giải thích, w2 hai giải thích; ct/01 q2 hai giải thích; sv/03 q6 hint. Đo lại `terms` (sv/02 `snail`), `measure-explorer` (sv/06 ≤ 15), `key-points` sv/06 (ô In dry leaves đổi chữ; ý 3 "Dry leaves are a tiny habitat." vẫn bám `dry`, `leaf`, nhưng câu ô nay chỉ có "dry", "leaves").

**Còn lại:** không còn mục treo của T. Chưa kiểm số bằng máy.

### designer vòng 3 (10/12)
- **Đo:** `images check` ba thư mục: `images check: 19 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 29 (places_in_lesson 29, option_and_card 0, twice_in_run 0)` (gn nay đã kiểm được). `validate --min-app-version 0.4.0 content/explorer`: 0 lỗi, 602 cảnh báo.
- **gn/02 `q5.q5_rabbit`:** `same_as` `q3.q3_rabbit` của `chim-va-bo-sat` (cùng ảnh thỏ trắng `explore_fur`, crop 5:2 sẵn; trỏ thẳng `explore_fur` sẽ lệch khung vì crop của nó là dọc). Giữ `q5.q5_bat`. Không có cảnh báo `places_in_lesson` cho ảnh thỏ ở gn/02 (trần ba chỗ đạt).
- **sv/07:** thêm `q6.q6_butterfly` `same_as` `q4.q4_butterfly` của `con-trung-va-con-vat-nhieu-chan` (crop 5:2 sẵn); bỏ `q6.q6_lizard` (không ai mượn).
- **sv/02 ô Plants move slowly:** ảnh `explore_slow_plants` là tua dây lạc tiên cuộn tròn (thấy rõ tua cuốn): hợp `fact` "Vine tips circle…". Không có ảnh ốc sên; chỉ báo, không cần đổi. `alt` nên nhắc "tua dây leo cuốn" nếu S/T muốn.

### tester rubric vòng 3 (10/12)

Chấm lại cuối (vòng 3/3) 19 bài theo ngưỡng Explorer, cây làm việc sau S, T, designer vòng 3 (HEAD `282398a`, chưa commit). Đọc lại chữ các chỗ vòng 3 chạm (gn/02 q5, gn/06 ô Eat both + q4, gn/07 q2, sv/01 q4, sv/02 ô Plants move slowly + q4, q5, sv/03 q6, sv/06 ô In dry leaves, sv/07 w2 + q6, ct/01 q2 + q6), bài không đổi giữ kết quả vòng 2. Đã đọc lại cuối file ticket ngay trước khi ghi (cuối file là `designer vòng 3`; chưa có mục ios-dev).

**Máy chạy lại (đầu ra scratchpad `T/r3-*`):**
- `terms --group explorer` (mặc định) ba thư mục: **0 bài vượt K14** (gn 8 bài: 1, 1, 1, 2, 0, 2, 2, 2; sv 7 bài: 2, 0, 0, 1, 0, 1, 0; ct 4 bài: 2, 2, 1, 0). `snail` không nằm trong danh sách thuật ngữ, tên thấy được hay "từ lạ" của sv/02: K14 sv/02 vẫn **0**.
- `validate --min-app-version 0.4.0 --key-points` ba thư mục: **0 lỗi** (gn 13, sv 15, ct 7 cảnh báo). Không còn `rubric_lead_sentence` (chỉ 2 chỗ miễn bằng dòng `>` ở gn), `rubric_basis_missing`, `hint_reveals_answer`, `age_words_en`. Ghép ý chính 19 bài khớp bảng như A2 (sv/06 vẫn [1,4,2]; 4 dòng ios-dev không đổi).
- `measure-explorer.ts`: **0 vượt** (ô Học dài nhất 15 từ `ct/01:164`; màn dài nhất 11 từ).
- `images check` ba thư mục: lệch khung 0, `image_small` 0, `image_reused` chỉ cảnh báo (gn 1, sv 19, ct 9; `option_and_card` 0, `twice_in_run` 0). Nhưng `validate` gn có 3 cảnh báo `image_reuse_target_missing` mới (xem N2).
- Version so `git show HEAD:`: 19 câu bump, **đều +1** (không câu nào +2); thêm `sv/07` q6 (1 -> 2) so vòng 2. `gn/05` q3 chỉ đổi lời đề, giữ `version: 1`: chấp nhận (cùng điều được hỏi, đáp án và lựa chọn).

**Kết luận: ĐẠT vòng 3 (cuối), kèm hai việc nhẹ không chặn (N1, N2) nên sửa trước khi commit.** Không còn T ở tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14) ở bài nào; K14 máy 0/19 vượt; mọi M1-M9 đã sửa hoặc pm quyết.

**Lưới 19 x K1-K16** (Đ = đạt; T kèm `file:dòng`; cột K2, K4, K9, K15, K16 không phát hiện gì nên chỉ ghi Đ):

| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gn/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2: pets, wild animals; M1 pm: không tính) | Đ | Đ |
| gn/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M2 sửa: thỏ vs cò) | Đ | Đ | Đ | Đ | Đ |
| gn/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (góp ý q6 chỉ dựa bài trước) | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M3 sửa) | Đ | Đ | Đ | Đ | Đ | Đ |
| gn/07 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M5 sửa) | Đ | Đ | Đ | Đ |
| gn/08 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M6: `> K11` `:34`) | Đ | Đ | Đ | Đ | Đ |
| sv/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M4 sửa) | **T nhẹ** `:477` q5 (N1) | Đ | Đ | Đ (0) | Đ | Đ |
| sv/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (G4 sửa) | Đ | Đ | Đ | Đ |
| sv/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/06 | Đ | Đ | Đ | Đ | Đ | Đ (M7 sửa: 7+6 = 13 từ) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| sv/07 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (M8 sửa: bướm) | Đ | Đ | Đ (M9 sửa) | Đ | Đ | Đ |
| ct/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (G1 sửa `:551`) | Đ | Đ | Đ (G1 sửa `:403`) | Đ | Đ | Đ |
| ct/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| ct/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| ct/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |

**Lỗi nhẹ còn lại (không chặn, không thuộc tiêu chí nặng):**
- **N1 (lỗi nhẹ, K11):** `sv/02:477` q5 "A plant moves faster than a snail." (Sai). Câu nói chung "a plant", mà ô Sensitive plant ngay trong bài cho thấy lá cây trinh nữ cụp lại trong vài giây; dấu hiệu "chậm hơn ốc sên" chỉ nói cho "vine tips" (`fact` `:158`). Bé có thể đọc "cây trinh nữ nhanh hơn ốc sên" nên câu mơ hồ. Mong đợi: một cách đọc. Cách sửa: đề "A vine moves faster than a snail." (đáp án vẫn Sai; bump 1 -> 2 vì đổi đề), giải thích "Plants move even slower than a snail." đổi "A vine moves even slower than a snail." T sửa.
- **N2 (lỗi nhẹ, ảnh/pipeline):** S giữ khoá `q5_bat` ở JSON nhưng **bỏ lựa chọn `q5_bat` khỏi md gn/02** (nay `q5_rabbit`). Hậu quả: `validate` gn báo 3 `image_reuse_target_missing`: `gn/03:557` (`q6_bat`), `gn/05:446` (`q4_bat`), `gn/07:94` (w2) vẫn ghi "Dùng lại hình `q5_bat` ở bài `dong-vat-co-vu`", mà bài đó không còn hình này; thêm `image_brief_keywords` `gn/02:568` (`vocab.bat` brief "Dùng lại hình `q5_bat`" không nêu key hợp lệ). Pha A2 báo 0 chỗ này; vòng 3 sinh ra. Mong đợi: 0. Sửa: S đổi bốn brief trỏ tới key còn trong gn/02 (vd `tray_bat` hoặc `vocab.bat`) hoặc giữ một chỗ dùng `q5_bat` ở md; dev/designer rà `images check` sau đó.

**Bảng M1-M9 vòng 2 → vòng 3:**
| Mã | Vòng 2 | Vòng 3 |
| --- | --- | --- |
| M1 `farm animals` K14 | lỗi, chờ pm | **đã chốt** (pm: không tính); gn/01 K14 = 2 |
| M2 gn/02 q5 ảnh bat vs egret | lỗi tiền đọc | **đã sửa** (`gn/02:480` "fur" là ảnh thỏ trắng trên cỏ, "wings" là cò bay; hai hình khác hẳn, hint "Think how a cat feels to touch."); phát sinh N2 |
| M3 gn/06 q4 gà | lỗi K10 | **đã sửa** (`gn/06:219` `fact` "Hens eat both seeds and worms.", q4 trỏ `fact`; K14 vẫn 2) |
| M4 sv/02 q4, q5 | lỗi nặng K10 | **đã sửa** (`sv/02:158` `fact` "Vine tips circle, even slower than a snail." 14 từ); phát sinh N1 |
| M5 gn/07 q2 hint | lỗi nhẹ | **đã sửa** (`gn/07:420` "Remember the Backbone picture.") |
| M6 sv/01 q4 K11 | lỗi nhẹ | **đã sửa** (`sv/01:34` dòng `> K11:`) |
| M7 sv/06:163 | lỗi, máy đỏ | **đã sửa** (13 từ; measure 0 vượt) |
| M8 sv/07 q6 | lỗi K10 | **đã sửa** (đáp án bướm, `sv/07:549` trỏ câu chính ô Flowers, version 2) |
| M9 sv/07 w2 | lỗi nhẹ K13 | **đã sửa** (`sv/07:97` "People make bottles from plastic.") |

**Kiểm riêng theo lời yêu cầu:**
- **sv/02 `fact` "Vine tips circle, even slower than a snail."** (`sv/02:158`): sự thật đúng (tua dây leo xoay trong hàng giờ, ốc sên bò vài cm mỗi phút); `[CẦN KIỂM]` mới ở `:449` giữ cho người duyệt, hợp lý. K14: **không tính `snail`** (máy `terms` sv/02 = 0; `snail` không có trong danh sách thuật ngữ hay "từ lạ khác"); ô 14 từ EN, dưới 15. Ảnh ô là tua cuốn quanh que (alt "A vine curling around a stick") khớp `fact`; ảnh ốc sên chỉ ở thẻ q4 (có hình riêng): đạt. Còn N1.
- **sv/07 q6 bướm** (`sv/07:538-549`, version 2): đạt. Đề "Which one likes the sun?", đáp án bướm dựa câu chính ô Flowers "Butterflies visit sunny flowers." và ảnh ô là bướm trên hoa; giun ("hides from the sun") và cuốn chiếu ("damp, shady leaves") phân biệt bằng chữ ô và ảnh; một đáp án; giải thích có lý do; version +1. Ảnh `q6_butterfly` mượn `q4_butterfly` (ô + lựa chọn = hai chỗ, không vi phạm `option_and_card`).
- **gn/02 q5 ảnh thỏ vs cò** (`gn/02:458-494`, version 2): đạt tiền đọc. Hai hình khác nhau rõ (thỏ trắng có lông, cò bay dang cánh), nhãn "fur" / "wings" hợp hình, hint không nêu đáp án; không còn dơi có cánh ở nhãn "fur". Đề "Which one do all mammals have?" một cách đọc. Phát sinh N2 ở các brief trỏ `q5_bat`.
- **gn/06 `fact` "Hens eat both seeds and worms."** (`gn/06:219`): đúng (gà ăn cả hạt lẫn giun, côn trùng), 6 từ; ô Eat both nay 6 + 7 = 13 từ; q4 đáp án gà có dấu hiệu ngay trong `fact`; giải thích có lý do. Gấu đã bỏ khỏi chữ bé nghe (dòng `[CẦN KIỂM]`/ghi chú cũ về gấu còn ở `gn/06:222`, không phải chữ hiển thị). Ô Eat both vẫn có ảnh mâm cơm người, gà thấy ở ô Different food: chữ đủ, đạt K10.

**Việc còn lại:**
- **T:** N1 (`sv/02:477` q5 và giải thích, bump 2).
- **S (hoặc dev theo thoả thuận):** N2 (bốn brief `q5_bat` ở gn/02, gn/03, gn/05, gn/07).
- **designer:** xác nhận crop `q5.q5_rabbit` 5:2 sau N2 (không việc mới).
- **dev:** sau N1, N2 chạy lại `validate`, `images check` (mong đợi `image_reuse_target_missing` 0).
- **pm:** đánh dấu đạt có điều kiện; góp ý G5 (gn/01 `:495`, gn/04 `:552`) để ghi nợ.

Chỉ sửa ticket, không đụng `content/`, không commit. Không dùng simulator.

### phiên chính sau tester vòng 3 (10/12)
- **N1 (`sv/02` q5):** "A plant moves faster than a snail." → "A vine moves faster than a snail." · "Dây leo cử động nhanh hơn ốc sên."; `explanation_correct` "A vine moves even slower than a snail." · "Dây leo cử động còn chậm hơn cả ốc sên."; `version` 1 → 2 (dòng ghi chú trong file). Đáp án vẫn Sai.
- **N2 (brief trỏ `q5_bat` đã bỏ khỏi md gn/02):** `gn/03:557`, `gn/05:446`, `gn/07:94` đổi thành "Dùng lại hình `bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (từ vựng `bat`: ảnh dơi quả đang bay…)"; `gn/02:568` (brief từ `bat`) ghi rõ mục `vocab.bat` cùng ảnh `q5.q5_bat` giữ trong JSON. Không trỏ `tray_bat` (đó là ảnh dơi treo, khác ảnh). JSON không đổi.
- Đo lại: `validate --min-app-version 0.4.0 --key-points` ba chủ đề 0 lỗi, 0 `image_reuse_target_missing`, 0 `image_brief_keywords`; `images check` ba thư mục như dòng dưới; validate toàn kho như dòng dưới.
- Nợ G5 tester (`gn/01:495`, `gn/04:552`): ghi nợ nhẹ, không làm lô này.
- Kế: dev A3 + TTS EN/VI + build (một bản `run-vi.sh`, ghi `pgrep` + dòng PID ở đây; kèm clip VI "Cô-xta Ri-ca" của #14 06) ‖ ios-dev đang soạn test (không build).

### ios-dev 10/12 (test lô E1)
(ios-dev 10/12. Chỉ sửa `apps/ios`, chỉ code test: **chưa build, chưa chạy test, không simulator** vì dev đang A3/TTS/build; chỉ `xcrun swiftc -parse` hai file sửa: đạt (không type-check). Đã chạy `apps/ios/bootstrap.sh` (chỉ `xcodegen generate`, không build) để file test mới vào project. Không `content/`. Không commit.)

**Đối chiếu md (cây làm việc sau phiên chính sau tester vòng 3) với test**
- `KeyPointPicturesTests.table`: bốn dòng theo dev A2: SỬA `goi-ten-va-nhom-dong-vat/con-vat-an-gi` [1,2,4] → [1,3,4]; SỬA `sinh-vat-song-o-dau/vat-song-hay-khong-song` [1,2,4] → [1,3,4]; THÊM `sinh-vat-song-o-dau/noi-song-cua-con-vat` [2,1,3]; SỬA `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu` [1,4,3] → [1,4,2]. 15 bài còn lại giữ. **→ dev A3:** T vòng 3 đổi chữ ô In dry leaves sv/06 (M7) và T đổi `fact` ô Plants move slowly sv/02 (M4) sau A2; dev A3 đo lại `--key-points` hai bài này: hàng sv/06 khác [1,4,2] hay sv/02 rời mặc định [1,2,3]… thì ghi vào đây, ios-dev sửa bảng (test `designerTableOnThePack` còn đếm `moved == table.count`, nên hàng nào thêm/bớt cũng phải theo).
- `RecapTests.mythCardsOfTheTicketLessons`: gn/06 `recap.words.count == 3` → `recap.words.map(\.key) == ["herbivore", "carnivore"]` (bỏ `omnivore`). gn/08 vẫn có thẻ myth (q6 `true_false` Sai), gn/06 q6 `single_choice`, gn/07 q6 `true_false` Đúng: không đổi.
- Grep `apps/ios/ScienceKidsUITests`, `ScienceKidsTests`, `Packages/SKKit/Tests` (bỏ `TestContent`): `omnivore`, `arthropod`, `farm_animal`, `Farm animals`, `Animals in the yard`, `Crabs and shrimps`, `chick` (chỉ có trong fixture vòng đời gà, không dính gói), mọi khoá lựa chọn/ảnh bỏ/thêm (`q5_bat`, `q5_rabbit`, `q6_lizard`, `q6_butterfly`, `q1_goldfish`, `q1_dog`, `q3_owl`, `q3_zebra`, `q3_hen`, `q3_ball`/`q5_ball`, `q3_stone`/`q5_stone`, `q3_dry_leaf`, `q3_stick`, `q1_owl`, `q1_mouse`, `q1_buffalo`, `q1_hen`, `q3_rice`, `q3_cabbage`, `q5_grasshopper`, `q5_hen`, `q5_mouse`, `q5_owl`…): **0 chỗ gắn** ngoài hai chỗ trên. 17 + 2 câu bump (dev A2 + sv/07 q6 vòng 3 + sv/02 q5 N1): không test nào chép đáp án; mọi UI test Explorer chạm ba chủ đề đọc khoá, chữ, đáp án từ gói (`SK084ExplorerHintUITests` gn/01 w1, w2; `SK071RealLessonUITests`, `SK071OneBasketUITests`, `SK112PlayIPadUITests` gn/01 Chơi không đổi; `SK054ChoiceVoiceOverUITests` gn/01 w1; `BasketFlyUITests` sv/03 Chơi không đổi; `SK047FlowUITests.testExplorerRecapWithAndWithoutMythCard` gn/08, gn/06; `SK047ShotsUITests` ct/02–04, gn/04, gn/07 chỉ chụp) → **không sửa**. `PlayPackTests` (gn 8 bài đều có Chơi, gn/01 giỏ) khớp. `ContentPackTests`, `InfoPlistTests` (bộ thẻ `animals`, `living_things` không đổi), `SyllabusTests`, `JourneySegmentTests`: không có số hay chữ của ba chủ đề đổi.
- Nợ cũ (không thuộc lô, không sửa): `SK071RealLessonUITests.testShotsLesson2And5` dựng `Sort` trên gn/02, gn/05 mà hai bài này là `arrange_board` từ E4 30/11, nên đỏ nếu chạy; không đưa vào lượt này.

**File đổi (2 + 1 mới)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`: bốn dòng bảng + chú thích SK-161; `RecapTests` gn/06 hai từ.
- `apps/ios/ScienceKidsUITests/SK161ExplorerE1UITests.swift` (**mới**), ba test:
  - `testE1PackRebuiltForSK161` (không mở app, vài giây): số bài 8/7/4; gn/01 nhãn "Animals in the yard", không "Farm animals", từ `chick`, không `farm_animal`; gn/02 q5 đúng `q5_rabbit`, không `q5_bat`; gn/06 `word_list` = herbivore, carnivore, không khoá `omnivore`, **0 dòng EN nào chứa "omnivore"**, ô "Eat both" còn, q5 "An egret eats plants and meat." Sai; gn/07 "Crabs", không "Crabs and shrimps", không `arthropod` (cả dòng EN); sv/01 q3, q5 có `stone`, không `ball`; sv/02 q5 "A vine moves faster than a snail." Sai; **sv/07 q6 đáp án `q6_butterfly`**, không `q6_lizard`; ct/01 q1 `q1_dog`, q3 đúng `q3_hen`; ct/03 q1 {buffalo, hen, rice}; **ct/04 q3 "A bird eats rice, like a mouse." Đúng**, q5 thứ tự rice → mouse → owl. Gói cũ thì báo "(pack not rebuilt after SK-161?)".
  - `testAnimalsLesson6BasketsToReward`: chơi trọn **gn/06** (bài duy nhất dựng lại) Khởi động → Học → giỏ từng giỏ một → Quiz → Tổng kết đối chiếu gói (mỗi ý chính một thẻ đúng chữ; trang 2 **đúng bằng** từ của `word_list`, không `omnivore`; mục tiêu; không thẻ myth) → Thưởng. Ảnh `sk161-a6-00…05`.
  - `testEveryE1LessonOpensItsPlay`: 19 bài mở thẳng Chơi (`-SKOpenAtPlay`): giỏ mở (Explorer từng giỏ một, có probe `lesson.play.sort.stage`) hoặc bảng Explorer có thẻ đầu (không nút Kiểm tra). Ảnh `sk161-play-gn1…8`, `sv1…7`, `ct1…4`.

*Quyết định:* chơi trọn **gn/06** theo đề nghị (bài dựng lại; `SK047FlowUITests.testExplorerRecapWithAndWithoutMythCard` cũng đi qua gn/06 nhưng chỉ kiểm từ có mặt, không kiểm thừa từ, không kiểm chữ ý chính). Test Explorer viết riêng (không dùng `PackPlay.warmup`/`answerRight`/`recapToRewardCheckingPack` vì ba hàm đó chờ `lesson.result.next` của Discoverer, và nhãn thẻ ý chính Explorer là "Key point n of 3: …" nên so bằng `contains`). Test kiểm gói tách riêng để báo rõ gói chưa build lại.

**Lệnh cho tester (chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev xong `tts` + `build` (phẳng + `--split`) + `check-bundle`, có `VIDONE`/`ALLDONE`; `pgrep -fl 'content-cli|cli.ts|run-vi'` và `pgrep -fl xcodebuild` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Nếu dev A3 báo hàng `KeyPointPicturesTests` khác, chờ ios-dev sửa trước. Project đã sinh lại có file mới; nếu ai đã chạy lại `bootstrap.sh` thì không sao (nguồn là `project.yml`, cả thư mục `ScienceKidsUITests`). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk161-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở hai file trên thì trả ios-dev. Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=naming-and-grouping-animals,living-things-and-where-they-live,introduction-to-food-chains \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk161.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/SeededOrderTests \
  -only-testing:LessonPlayerTests/OrderLockTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ContentKitTests/JourneySegmentTests \
  -only-testing:ContentModelTests/SyllabusTests \
  -only-testing:ScienceKidsTests/OnboardingModelTests \
  -only-testing:ScienceKidsTests/AppModelTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/ContentTextTests \
  -only-testing:ScienceKidsTests/ArtTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testExplorerRecapWithAndWithoutMythCard \
  -only-testing:ScienceKidsUITests/SK084ExplorerHintUITests \
  -only-testing:ScienceKidsUITests/SK054ChoiceVoiceOverUITests/testExplorerQuestionPictureHiddenAndChoicesSayTheirAlt \
  -only-testing:ScienceKidsUITests/BasketFlyUITests \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryExplorerBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testExplorerBubble \
  2>&1 | tee build/sk161.log
```
`SK116_TOPICS` lọc `testEveryExplorerBoard` còn 5 bảng (gn/02 `axis`, gn/04 `cycle`, gn/05 `axis`, gn/07 `axis`, ct/03 `row`; sv không có bảng). Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`). Dán số test/đạt/đỏ thật từ `build/sk161.log` và đường dẫn ảnh trong `build/sk161.xcresult`.

*Thời lượng ước:* build 1–5 phút; unit ~5 phút (`ContentPackTests` phần lớn); SK161 ~5 phút (kiểm gói vài giây, gn/06 tới Thưởng ~2 phút, mở Chơi 19 bài ~2,5 phút); SK047 Explorer 2 bài ~3,5 phút; SK084 2 test ~2,5 phút (chờ 8 s im lặng); SK054 + BasketFly ~1 phút; SK116 5 bảng ~2,5 phút + bubble ~30 s. **Tổng test ≈ 20 phút** (cộng build ≈ 21–25 phút). Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `RecapTests`, `PlayPackTests`, `ContentPackTests`, `InfoPlistTests`, `SK161ExplorerE1UITests` (cả ba), `SK116…/testEveryExplorerBoard` (≈ 13 phút).

*Chưa kiểm:* máy khác iPhone 16, iPad (`SK112PlayIPadUITests` tự bỏ qua trên iPhone), VoiceOver đầy đủ; nghe clip VI mới (tắt tiếng); `SK071PackPlayThroughUITests` (10 chủ đề, dài) không chạy lượt này.

- **TTS VI (dev 10/12):** `pgrep -fl run-vi.sh` rỗng, `pgrep -fl "content-cli|cli.ts|xcodebuild"` rỗng. TTS VI: dev, bắt đầu 20:01, PID 43479 (`L12run/run-vi.sh`: ba chủ đề E1 + `discoverer/bao-ve-thien-nhien` cho clip "Cô-xta Ri-ca" #14 06). EN xong 20:01 (gn 178 s, sv 147 s, ct 99 s, bao-ve 1 s: clip có sẵn).
- **VIDONE 21:38** (dev 10/12, `L12run/progress.txt`): VI xong 4 chủ đề, mọi lệnh exit 0. Không có `run-vi.sh` nào khác chạy.

### dev pha A3 (10/12)
(dev 10/12; sau S, T vòng 3, designer vòng 3, tester rubric vòng 3 ĐẠT và N1, N2 của phiên chính. Không sửa `content/` ở pha này, không commit. Số liệu: `/private/tmp/claude-501/s/235946646309/scratchpad/A3/`; TTS/build: `.../scratchpad/L12run/`.)

**1. Đo lại**
| Đo | Kết quả |
| --- | --- |
| validate ba chủ đề (`--min-app-version 0.4.0 --key-points`) | 19 bài · **0 lỗi** · 31 cảnh báo (`md_needs_check` 22, `topic_play_repeat` 7, `topic_play_variety` 2); 0 mã rubric, 0 `image_reuse_target_missing` trong lô |
| validate toàn kho | 239 bài · **0 lỗi** · 977 cảnh báo (như A2) |
| K14 Explorer mặc định (lô) | **0/19 vượt** (gn/01 1, gn/06 2, sv/01 2; không đổi so A2); ngoài lô 13 bài vượt (như A2) |
| K14 `--unbold group` (lô, tham khảo) | gn/04 = 4, gn/07 = 3 (như A2) |
| K14 Discoverer / Scientist so HEAD (`D0/after-*`) | **0 bài đổi**, mặc định và `--unbold group` |
| `measure-explorer` | 19 bài · 76 ô Học · 162 màn · **0 vượt**. Dài nhất: ô Học 15 từ EN (ct/01:164), màn 11 từ; giọng EN 8.8 s, VI 8.5 s; ký tự EN 51, VI 61 |
| `images check` ba thư mục | `19 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 29 (places_in_lesson 29, option_and_card 0, twice_in_run 0)` |
| Version ≤ HEAD+1 | **19 câu bump, tất cả đúng +1, 0 câu vượt**: ct/01 q1, q3; ct/02 w2; ct/03 q1, q3; ct/04 q3, q5; gn/02 q5; gn/05 q4; gn/06 q5, q6; gn/08 q4, q5; sv/01 q3, q5; sv/02 q5; sv/03 q3; sv/07 q5, q6. So A2: thêm sv/02 q5 (N1) và sv/07 q6 |
| Ghép ý chính ↔ `KeyPointPicturesTests.table` | 19 bài; so bảng hiện tại (ios-dev đã sửa 4 dòng A2) **0 dòng lệch, không thêm dòng nào**; sv/06 `nhung-noi-song-nho-xiu` vẫn `[1,4,2]`, khớp |

**2. TTS (một `run-vi.sh`, `L12run/`)**
- EN: import + `images fetch` 19:53, EN xong 20:01. Clip mới: gn 128, sv 103, ct 72 (tổng 303); bao-ve-thien-nhien 0 mới.
- VI: `pgrep` rỗng trước; **bắt đầu 20:01, PID 43479; VIDONE 21:38** (gn 2125 s, sv 1691 s, ct 1840 s, bao-ve 154 s). Clip VI mới: gn 128, sv 102, ct 70 (tổng 300); `discoverer/bao-ve-thien-nhien` sinh mới 1 clip (clip "Cô-xta Ri-ca" #14 06; 657 clip còn lại dùng lại). Tự kiểm Whisper: gn còn đánh dấu 65/713, sv 31/692, ct 12/384, bao-ve 63/657 (phần lớn dùng biến thể đã chọn trước).
- `tools/content-cli/tts-vi/variants.json` cập nhật (+1324 dòng so HEAD).

**3. Build 6 bước (`L12run/build-progress.txt`, ALLDONE 23:00)**
| Bước | Kết quả |
| --- | --- |
| build flat (273 file, `--require-lang en,vi`) | exit 0, 76 s |
| build `--split` | exit 0, 53 s |
| `publish --dry-run` | exit 0, 52 s (54 683 file, 478,8 MB ghi ra `content/.build/r2-dryrun`, không upload) |
| check-pack flat | exit 0, OK, 5648 ảnh 158,3 MB, 1685 s |
| check-pack remote | exit 0, OK, 5648 ảnh 158,3 MB, 2621 s |
| check-bundle | exit 0, lỗi 0, 86 164 KB (75 297 759 byte), 437 s |
Cảnh báo build còn lại (`option_and_card`, bài thoi-tiet-va-cac-mua/06) ở ngoài lô E1, có từ trước.

**File gói đổi**: `content/.build/pack/` (flat, 5648 ảnh), `content/.build/pack-split/{remote,bundle}`, `content/.build/r2-dryrun`; audio ở `content/.audio` (cache, 66 790+ clip) và `content/.build/tts/explorer/{goi-ten-va-nhom-dong-vat,sinh-vat-song-o-dau,chuoi-thuc-an}`. Thư mục `content/.build` không theo dõi git. File theo dõi git đổi bởi pha này: `tools/content-cli/tts-vi/variants.json` và ticket.

### tester simulator (10/12)

Một lượt duy nhất, một máy: iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA` (iOS 18.3), đã boot sẵn, âm lượng đã hạ 20 lần (không tăng), `SK_MUTE_AUDIO=1`. Trước khi chạy `pgrep -f 'xcodebuild|run-vi|content-cli'` rỗng, swap free 830 MB (đủ). Chạy đúng lệnh ở mục `### ios-dev 10/12 (test lô E1)`, không chạy lại, không mở máy thứ hai, không iPhone 16 Pro. Xong đã `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không còn máy nào Booted).

**Kết quả: 138/138 pass, 0 fail, 0 skip** (`xcresulttool get test-results summary`: result Passed, passedTests 138, failedTests 0).
- `build-for-testing`: `** TEST BUILD SUCCEEDED **` (log `apps/ios/build/sk161-build.log`).
- `test-without-building`: `** TEST EXECUTE SUCCEEDED **`, exit 0 (log `apps/ios/build/sk161.log`; xcresult `/Users/buiduyluu/Documents/personal/science-kids/apps/ios/build/sk161.xcresult`).
- Unit (Swift Testing): ScienceKidsTests 50 (InfoPlistTests, MaterialIconTests, OnboardingModelTests, AppModelTests, BundledContentTests 5,3 s, ContentTextTests, ArtTests), ContentModelTests 6 (SyllabusTests), ContentKitTests 29 (ContentPackTests 57,8 s, JourneySegmentTests, LessonCoversTests), LessonPlayerTests 43 (ArrangeFit, ArrangePack, PackVoice, PlayPack, SeededOrder, OrderLock, Recap, KeyPointPictures, WordFitLayout) = 128.
- UI (XCTest, 10 test, 699,6 s): `SK161ExplorerE1UITests` 3/3 (156,7 s: gói dựng lại đúng, gn/06 chơi trọn tới Thưởng, 19 bài mở Chơi), `SK047FlowUITests.testExplorerRecapWithAndWithoutMythCard` pass, `SK054ChoiceVoiceOverUITests.testExplorerQuestionPictureHiddenAndChoicesSayTheirAlt` pass, `SK084ExplorerHintUITests` 2/2, `BasketFlyUITests` pass, `SK116ArrangeLabelsUITests` 2/2 (`testEveryExplorerBoard`, `testExplorerBubble`).
- Hệ quả: `KeyPointPicturesTests` (bảng ios-dev, 0 hàng lệch), `RecapTests` (gn/06 chỉ `herbivore`, `carnivore`), `PlayPackTests`, `ContentPackTests`, `InfoPlistTests` đều đạt trên gói A3.

**Ảnh chụp** (xuất từ xcresult, 40 ảnh; đã xem `sk161-a6-00-learn1`, `a6-02-quiz-q5`, `a6-04-recap2`, `sk161-play-gn6`, `play-gn2`, `play-sv7`, `play-ct4`): hình đúng bài, chữ không tràn khung.
- `a6-00-learn1` (gn/06 ô Different food): ảnh gà mẹ với gà con khớp `fact` "Hens even swallow tiny stones to grind food." / VI "Gà còn nuốt cả sỏi nhỏ để nghiền thức ăn."; EN + VI vừa khung, nút VI, nút tiếp theo hiện đủ.
- `a6-02-quiz-q5`: "An egret eats plants and meat." / "Cò ăn cả thực vật lẫn thịt." kèm ảnh cò bay; hai nút Đúng/Sai lớn, rõ.
- `a6-04-recap2`: hai thẻ từ HERBIVORE (trâu) và CARNIVORE (cò) đúng, không có omnivore; mục tiêu "I can sort animals by what they eat." vừa khung.
- `play-gn6`, `play-sv7`, `play-ct4`: giỏ từng giỏ một (1/3, 2/3, 3/3), ảnh thẻ đúng loại (gn/06: voi, cá sấu, thỏ, vịt; ct/04 giỏ PLANTS: lá cải, cỏ, cú, châu chấu, chuột, cò; sv Chơi: hoa lục bình, cá chép, cá heo, ốc, sao biển, cuốn chiếu). `play-gn2` bảng xếp từ nhỏ đến lớn: voi, mèo, cá heo, dơi, chữ vừa.
- **Góp ý UI (nhẹ, không chặn): `play-gn6`** lời mascot giỏ "PLANT-EATER Tap the pictures for this basket." / VI bị cắt "Ăn thực vật. Em chạm vào những hì…" (dấu ba chấm): nhãn giỏ dài hơn làm EN xuống ba dòng, VI mất một nửa. Giỏ ngắn (Pond, Plants) hiển thị đủ hai dòng. Nguyên nhân: giới hạn số dòng của bóng mascot ở màn giỏ; ios-dev xem có nới hoặc rút gọn VI cho nhãn dài.

**Chưa kiểm:** máy khác iPhone 16; iPad (`SK112PlayIPadUITests` bỏ qua trên iPhone); VoiceOver đầy đủ (chỉ `SK054` một test); nghe clip VI mới (tắt tiếng theo luật); `SK071PackPlayThroughUITests` (dài, không đưa vào lượt này); `SK071RealLessonUITests.testShotsLesson2And5` (nợ cũ, `Sort` trên gn/02, gn/05 là `arrange_board`).

**Kết luận: ĐẠT** (138/138, không fail). Lô E1 trên gói A3 qua test simulator. Còn hai việc nhẹ từ trước (N1 `sv/02:477`, N2 brief `q5_bat`) chưa nằm trong lượt này; góp ý UI một dòng ở trên.

Chỉ sửa ticket, không đụng code, không commit.

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 26 ô tiêu chí: **24/26 tick**. Chưa tick: ô commit (commit: `59ad5cc`, phiên chính tick sau khi commit) và ô T1–T5 + P3 (chuyển SK-162 bước 0). Trạng thái `done`.

**Bằng chứng theo nhóm (tóm tắt; số chi tiết ở từng ô)**
- Rubric: tester chấm lưới **19/19 bài × 16 cột** ba vòng; vòng 1 KHÔNG ĐẠT (L1–L12, nặng ở K1, K3, K5, K10, K14), vòng 2 gần đạt (M1–M9), **vòng 3 ĐẠT**, 0 T nặng. Bài dựng lại: gn/06 (bỏ `omnivore`). Câu hỏi trục, dòng tự chấm 19/19; `> dựa trên ô`/`> ôn bài` 162/162 (pm grep).
- Máy: K14 mặc định lô 1 → **0/19** vượt; `rubric_axis_question` 19 → 0, `rubric_basis_missing` 162 → 0, `rubric_lead_sentence` 2 → 0 (2 miễn), `key_point_picture` 9 → 0, `age_words_en` + `hint_too_long` 4 → 0; `measure-explorer` 0 vượt; toàn kho 0 lỗi.
- Ảnh: `twice_in_run` 4 → 0, `option_and_card` 9 → 0, `places_in_lesson` 34 → 29, lệch khung 2 → 0; 6 ảnh Commons mới + 1 StockSnap CC0 chưa mở trang gốc (`cho-duy.md` mục 8).
- TTS, build: một `run-vi.sh` đủ ba bằng chứng (PID 43479, 20:01 → VIDONE 21:38); EN 303, VI 300 + 1 clip mới; sáu bước exit 0 (ALLDONE 23:00).
- iPhone 16: 138/138; gn/06 tới Thưởng, 19 bài mở Chơi.
- **Bản cuối có sửa sau tester vòng 3** (phiên chính N1 `sv/02` q5 "A vine moves faster than a snail." bump 2; N2 bốn brief `q5_bat` → `bat`). pm đọc lại: N1 đổi điều được hỏi đúng hướng tester đề nghị, đáp án vẫn Sai, `version` +1 (A3 đếm 19); N2 chỉ chữ brief, JSON không đổi. A3 đo lại sau cả hai (0 lỗi, 0 `image_reuse_target_missing`), `SK161ExplorerE1UITests` kiểm đúng câu N1 trên gói. Dòng "N1, N2 chưa nằm trong lượt này" ở mục tester simulator là ghi chú cũ: cả hai đã vào gói A3.

**Bảng dòng đỏ lần đầu (số trước → pha 0 → A → A2 → A3, cộng tester; pm gộp vì A3 không lập)**
| Lần đầu ở | `file:dòng` | Mã | Ai sửa | Kết quả |
| --- | --- | --- | --- | --- |
| số trước | 19 bài | thiếu `> Câu hỏi trục:` (máy chưa chạy Explorer) | S, T vòng 1 | pha A `rubric_axis_question` 0 |
| số trước | 162 câu | thiếu `> dựa trên ô` | S, T vòng 1 | pha A 4 → A2 0 |
| số trước | `gn/02:460`, `gn/05:369`, `gn/08:119`, `sv/07:512` | `age_words_en`, `hint_too_long` | S, T vòng 1 | pha A 0 |
| số trước | 9 ý (`sv/01`, `02`, `04`, `05`, `06`, `ct/01`, `04`) | `key_point_picture` | T vòng 1 | pha A 1 (`gn/07:31`) → A2 0 |
| số trước | 13 chỗ ảnh | `twice_in_run` 4, `option_and_card` 9 | designer vòng 1 | pha A 0 |
| số trước | `ct/02`, `ct/03` vocab | lệch khung 2 | designer vòng 1 | 0 |
| pha 0 | `gn/06` | `rubric_term_ceiling` 4 | S (dựng lại) | pha A 2 |
| pha 0 | `gn/07:628` | `md_duplicate_field` | S | vòng 2 0 |
| pha A | `gn/02:137`, `gn/07:156` | `rubric_lead_sentence` (dòng miễn sai khối) | S vòng 2 | A2 0 |
| pha A | `gn/07:31` | `key_point_picture` | S vòng 2 | A2 0 |
| pha A | `gn/02:468`, `gn/05:307` | `hint_reveals_answer` | S vòng 2 | A2 0 |
| pha A | `gn/06:509`, `ct/03:394` | `age_words_en` | S, T vòng 2 | A2 0 |
| pha A | `ct/02:481`, `ct/04:401`, `gn/08:488`, `:539` | `rubric_basis_missing` | S, T vòng 2 | A2 0 |
| pha A | `ct/03` q1 | `version` thiếu bump | T vòng 2 | A2 +1 |
| tester vòng 1 | L1–L12 (19 bài) | K1, K3, K5, K10, K11, K12, K13, K14 | S, T, designer vòng 2 | tester vòng 2 |
| tester vòng 1 | `gn/01` | K14 tay 3 (`wild animal`) | S vòng 2 | tester vòng 2: 2 |
| designer vòng 2 | `gn/01:581` | schema từ vựng < 4 | S (thêm `chick`) | A2 0 |
| A2 | `sv/06:163` | `measure-explorer` 16 từ | T vòng 3 | tester vòng 3, A3 0 |
| A2 (ngoài lô) | `co-the-cua-em/03` | K14 1 → 3 | không sửa, pm nhận | nợ SK-162 |
| A2 (ngoài lô) | `noi-song-tren-trai-dat/05` | K14 1 → 2 | không sửa (trong trần) | — |
| A2 (tham khảo) | `gn/04`, `gn/07` | K14 `--unbold group` 4, 3 | không sửa (không làm cổng) | A3 như A2 |
| tester vòng 2 | M1–M9 | K10, K11, K12, K13, K6, K14 | S, T vòng 3 | tester vòng 3 Đ |
| tester vòng 3 | `sv/02:477`; `gn/03:557`, `gn/05:446`, `gn/07:94`, `gn/02:568` | K11 (N1); `image_reuse_target_missing` ×3 + `image_brief_keywords` (N2) | phiên chính | A3 0 |
| pm nghiệm thu | `gn/04:448`, `:467`, `ct/04:388` | lệch "không dùng" của `_topic.md` (có từ HEAD) | content-editor, kèm SK-162 | nợ |
| ngoài lô (từ HEAD) | Discoverer `song-ho…/01:410`, `06:330` | `image_reuse_target_missing` `q2_cloud` | không sửa | còn (nợ A5 cũ) |

**`[CẦN KIỂM]` mới của lô** (dòng cờ ba chủ đề 113 → **120**: bài 91 → 99, `_topic` 22 → 21); đã cộng `cho-duy.md` mục 9:
- `gn/07:235` cua "ten legs" · "mười chân" (gồm hai càng; ảnh thấy tám chân bò + hai càng).
- `gn/07:258` cuốn chiếu cử động chân thành từng đợt sóng nối nhau (`fact` ô Lots of legs).
- `sv/02:160`, `:449`, `:493` tua dây leo xoay vòng chậm hơn ốc sên bò (`fact` ô Plants move slowly, q4, q5).
- `sv/04:166` nòng nọc ăn tảo, cây thuỷ sinh ("Pond plants hide tadpoles and feed them.").
- `sv/05:126` sen cần nắng để lớn và nở ("A lotus needs sun to grow and bloom.").

**Nợ còn lại (ghi `autopilot.md` A5 hoặc SK-162)**
- → SK-162: `co-the-cua-em/03` K14 1 → 3 (heart, lungs, brain); ba chỗ lệch `_topic.md` (`gn/04:448`, `:467`, `ct/04:388`); T1–T5 TEMPLATE + P3 `syllabus-progression.md`; `definitionShape` chưa bắt "is the place where…" (dev).
- → A5 ios-dev: lời mascot màn giỏ cắt dòng VI khi nhãn giỏ dài (`sk161-play-gn6`: "PLANT-EATER…", VI "Ăn thực vật. Em chạm vào những hì…"); `SK071RealLessonUITests.testShotsLesson2And5` dựng `Sort` trên gn/02, gn/05 nay là `arrange_board` (đỏ nếu chạy, nợ cũ từ E4 30/11).
- → A5 content-editor: góp ý G5 tester `gn/01:495` q5 (cò) và `gn/04:552` q6 (cá heo) chỉ có dấu hiệu ở bài trước hoặc hình giỏ; nên nhắc lại ở một ô.
- → A5 dev: `audio-opus.test.ts` chập chờn khi chạy gộp (3 ca, có từ HEAD); "validate dưới 5 giây" 5,3 s khi chạy gộp.
- Nợ nhận từ đầu lô: `topic_play_variety`/`topic_play_repeat` `sv` (1 dạng Chơi), `ct` (2 dạng): xét sau E3.
- Thiếu ghi của lượt: số clip VI **mới** còn cờ (A3 chỉ ghi tổng chủ đề), hash gói phẳng/tách mới (A3 không in): phiên chính lấy khi commit nếu cần; dev lô E2 ghi đủ.

**Bài học lô E1 (chép vào SK-162)**
- Dev A3 vẫn chưa lập bảng dòng đỏ theo cột (lần thứ hai sau lô 10); brief A3 lô E2 dán sẵn mẫu bảng, pm không tick nếu thiếu.
- Dev đổi code `tools/` (pha 0) thì tester ghi một mục review diff ngắn trước A1, đúng tiêu chí.
- Tester grep chữ cấm/"không dùng" của `_topic.md` thành một mục riêng (lô này pm kiểm thay và bắt 3 chỗ).
- Tester lượt simulator ghi swap cả trước và sau.
- Danh sách "tên thấy được" làm máy bỏ qua tên chưa có hình lúc nói (L6: 4/10 từ trượt ở vòng 1): tester kiểm ≥ 10 từ là cần, giữ.
- Đổi nhãn ô hay bỏ từ vựng ở một bài làm lệch chữ ở bài khác (M1 "farm animals", N2 `q5_bat`): khi bỏ một khoá hay từ, grep cả nhóm tuổi, cả brief "Dùng lại hình".
