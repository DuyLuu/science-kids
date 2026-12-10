# SK-157 · Lô D9 Discoverer: viết lại #11 *Cây sống thế nào?* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu; commit `ea57788`; ô `run-vi.sh` phiên chính nhận 10/12, xem SK-156) · Ngày: 2026-12-10 · Phụ trách: content-editor (K: bài 01–04 + phần chung `_topic.md`; L: bài 05–09) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1).
- `content/discoverer/cay-song-the-nao/_topic.md`: Câu hỏi lớn, Misconceptions, Lộ trình, Bảng map bài → lesson Oak, Luật chung cho cả chín bài, **Tên gọi thống nhất**, Ranh giới với các nhóm khác, **Chữ cấm trong chữ bé nghe**, An toàn (G3), Quy ước hình, Hình dùng chung, Khởi động, Đáp án Đúng/Sai, `multi_choice`, Thẻ thưởng, Còn mở.
- Oak unit Y3 *What plants do and what they need* (`what-plants-do-and-what-they-need`): đối chiếu `syllabus.md` mục 4 (#11, 9 bài) và `content/syllabus.json`.
- `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8.
- `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer).
- `docs/audit/sk-125-ra-mau-discoverer.md` B4: chính là bài 03 của chủ đề này; K4 trượt nặng, K6, K11, K12, K13, K15 trượt nhẹ.
- SK-155, SK-152 (lô D8, D7: luật soạn, quyết định K14, `version`); SK-095 (soạn gốc chủ đề); SK-150 (máy đếm K14).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 9 bài *Cây sống thế nào?* là hiểu. Mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, nói ý trước rồi mới đặt tên. Ví dụ là cây trên khắp thế giới.

Các ý khó thấy cần có so sánh đời thường đúng khoa học:
- rễ giữ cây và hút nước nhờ lông hút;
- nước đi lên trong những ống nhỏ trong thân;
- lá dùng ánh nắng, nước và không khí làm thức ăn, đất chỉ cho chất khoáng;
- thử nghiệm công bằng chỉ đổi một thứ;
- hoa giúp cây tạo hạt, phấn phải tới hoa khác;
- ong, bướm mang phấn;
- hạt đi xa nhờ gió, nước, con vật;
- cây mới mọc từ cành, từ củ;
- cây thích nghi với nơi khó: thân trữ nước, rễ thở, lá nổi.

Gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Danh sách bài (9; thứ tự học)

| Bài | File | EN · VI | Oak (`syllabus.json`) | Người |
| --- | --- | --- | --- | --- |
| 01 | `01-re-hut-nuoc` | Roots take up water · Rễ hút nước | `the-function-of-roots`, `plants-without-roots` | K |
| 02 | `02-nuoc-di-trong-than-cay` | Water moves up the stem · Nước đi trong thân cây | `how-water-is-transported-in-plants` | K |
| 03 | `03-la-lam-thuc-an-cho-cay` | Leaves make food · Lá làm thức ăn cho cây | `the-function-of-leaves` | K |
| 04 | `04-thi-nghiem-cay-thieu-mot-thu-thi-sao` | Testing what plants need · Thí nghiệm: cây thiếu một thứ thì sao? | `what-plants-need-plan`, `-do`, `nutrients-and-fertilisers-for-plants-non-statutory`, `-review`, `-final-review` | K |
| 05 | `05-hoa-va-su-thu-phan` | Flowers and pollination · Hoa và sự thụ phấn | `the-function-of-flowers`, `the-parts-of-a-flower`, `pollination` | L |
| 06 | `06-ong-buom-giup-hoa` | Bees and butterflies help flowers · Ong, bướm giúp hoa; vì sao chúng ít dần? | (mở rộng, không lesson Oak) | L |
| 07 | `07-hat-di-xa` | How seeds travel · Hạt đi xa: nhờ gió, nước và con vật | `seed-formation-and-seed-dispersal` | L |
| 08 | `08-cay-moi-tu-canh-tu-cu` | New plants from cuttings · Cây mới từ cành, từ củ | (mở rộng) | L |
| 09 | `09-cay-thich-nghi-voi-noi-kho` | Plants adapted to hard places · Cây thích nghi với nơi khó | `comparing-what-plants-need-in-different-habitats` (capstone) | L |

**Thứ tự học:** "đã học" là Discoverer #1–#10 theo `order` (đã viết lại hết ở lô 1–8; kiểm bằng `terms`), rồi tới các bài trước trong chủ đề này. Không tính Explorer.

## Phạm vi

**Viết lại 9 bài trên và `_topic.md`.** Chia việc:
- K sửa phần chung: Câu hỏi lớn nếu cần, "Tên gọi thống nhất", "Ranh giới", "Chữ cấm", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, "Còn mở", Chấm Mức nếu đổi tải từ. K cũng sửa misconception và `## Lộ trình` bài 01–04.
- L sửa misconception và `## Lộ trình` bài 05–09.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; muốn đổi phần chung thì ghi Thảo luận.

**Chấm và sửa.** Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc.
- Bài 03 bắt đầu từ bảng B4 của bản rà mẫu: K4 nặng ("the leaf joins them into sugar" không có so sánh); gợi ý so với nấu ăn, có dòng `[CẦN KIỂM]`.
- Bài 09 (capstone, `review`) giữ vai trò ôn và trả lời lại Câu hỏi lớn.
- Bài 02, 04 chỉ **kể** thí nghiệm (ảnh, giấy cắt), không phải `home_experiment`; giữ nguyên như vậy.

**Chữ cấm, tên gọi thống nhất.** Dùng đúng bảng trong `_topic.md`. Tester grep danh sách "Chữ cấm trong chữ bé nghe":
- mức hiểu, để dành cho Scientist: xylem, phloem, chlorophyll, stomata, transpiration, carbon dioxide, glucose, cell, anther, stigma, ovary, dispersal, natural selection;
- để dành cho #14: pesticide, pollution, endangered, extinct, climate change;
- G3: ăn, nếm, hái, thuốc;
- pháp lý: map, bản đồ;
- "photosynthesis" / "quang hợp" chỉ được ở từ vựng `extra` bài 03.

**Trần K14 = 3 mỗi bài** (Discoverer).

**Nợ mang vào (đã mở, của chủ đề này)**
- Bảng B4 bản rà mẫu (bài 03): K4 nặng; K6 (ví dụ 10 từ `:193`), K11 (q5 lựa chọn "sand"), K12 (gợi ý q3, q5), K13 (q1, q6 chép ý chính, q3 lặp câu hỏi), K15 (ô Ô-xi mở ý khác, hai ô ngoài ba ý chính) nhẹ.
- K14 đã nhận ở lô trước, dev đo lại:
  - `04` máy 2: `nutrients` (SK-140 nhận);
  - `08` máy 2: bỏ `runner` (SK-144 nhận).
  - Dev pha A báo bài nào của chủ đề nằm trong 18 bài Discoverer đang vượt trần.
- `_topic.md` mục "Còn mở":
  - mục 3: giữ hay bỏ `photosynthesis` `extra` ở bài 03; pm quyết sau dev pha A, xem Quyết định;
  - mục 5: các ảnh khó tìm, chỉ làm khi chữ đổi chạm tới;
  - mục 6: "mangroves" và rễ thở: để chuyên môn (`cho-duy.md` mục 9);
  - mục 1 đã xong ở SK-095: K xoá.
- `cho-duy.md` mục 8: 79 clip VI của SK-095 còn cờ. Clip sẽ sinh lại; chữ ASR hay nghe sai thì đổi đồng nghĩa sớm.
- `autopilot.md` A5: lệch khung, `image_small`. Dev pha A liệt kê chỗ nào rơi vào chủ đề này; designer sửa nếu rẻ, không thì để nợ.

**Ảnh: chữ đổi, ảnh giữ.** Chỉ làm ảnh mới khi lựa chọn bị thay, thẻ Chơi hay `order_sequence` đổi, hoặc ô đổi hẳn chủ thể. Chỉ dùng CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, không bản đồ. Theo "Quy ước hình" của `_topic.md`:
- không bàn tay, không người làm chủ thể;
- không vật có nhãn, chữ;
- không mũi tên, chữ, số trên giấy cắt;
- ảnh đúng loài, đúng bộ phận.

**Pipeline chung với SK-156** (một lần build). *Cây sống thế nào?* có nằm trong bundle đóng sẵn hay không thì dev ghi ở `check-bundle`. ios-dev sửa test ghi cứng chữ (xem Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1–#10, #12–#14; Scientist). Câu Khởi động trỏ `recall_from` sang chủ đề khác: chỉ sửa phía bài này.
- Đổi thứ tự, tên hay số bài. Đổi dạng Chơi (SK-117). Đổi `format`/DOK, trừ khi bài dựng lại cần (ghi lý do).
- Publish R2, production.

## Luật nội dung riêng (bắt buộc; tester đọc cả 9 bài theo mục này)

**Ví dụ khắp thế giới (G5, luật lô 9).** Chủ đề không xoay quanh Việt Nam:
- Mỗi ô có ví dụ Việt Nam (rau muống, lúa, sen, đước, mắm, bần, khoai lang, dâm bụt, bông gạo…) thì phải có ví dụ nơi khác đứng cạnh.
- Không ô, không thẻ Chơi, không câu Quiz nào chỉ có cây Việt Nam.
- Cả chủ đề lấy ví dụ ở ≥ 4 châu lục, như `_topic.md` "Luật chung".
- Tester dán vào Thảo luận một bảng ví dụ theo châu lục, mỗi bài một dòng.

**Không Lamarck (bài 09, 07 và mọi chỗ).**
- Không viết "cây cố gắng", "cây muốn", "cần thì mọc".
- Cây "có" thân trữ nước, rễ thở, lá nổi; không giải thích vì sao qua nhiều thế hệ (để dành cho Scientist #6 bài 4).
- Không "chọn lọc".

**Bài 06 (ong, bướm ít dần): giọng không doạ.**
- Nói nhẹ: ít hoa dại, ít chỗ làm tổ.
- Không "tuyệt chủng", "nguy cấp", "thuốc trừ sâu", "ô nhiễm"; không cảnh ong chết.
- Kết bằng hy vọng: hoa dại mọc lại thì ong, bướm quay lại.
- Không giao bé việc phải làm (G3).

**An toàn (G3).**
- Không rủ bé ăn, nếm lá, hoa, quả, hạt.
- Không hái hoa, không nhổ cây, không chạm ong bướm, không sờ gai xương rồng, hạt ké ("chỉ ngắm").
- Không dao, kéo; không bảo bé tự cắt cần tây.
- Không câu Khởi động hay Quiz nào hỏi về an toàn.

**So sánh mới không trái Quy ước hình và An toàn.** Ví dụ: không so lá với món ăn bé được rủ nếm; "bếp" chỉ đúng ở chỗ cần năng lượng, ghi `[CẦN KIỂM]`.

## Luật soạn (bắt buộc; chi tiết ở SK-155, SK-152)

**`id:` và `version`**
- Giữ `id:`; khối mới để `id:` trống.
- `version` theo SK-047: đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng; chỉ đổi chữ cùng nghĩa thì **giữ**.
- Mỗi khối **chỉ HEAD + 1** trong cả lô.

**Trần (Discoverer)**
- K14 ≤ 3 thuật ngữ mới mỗi bài, đếm theo thứ tự học ở trên. Từ SK-150, máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao.
- Từ core 2–4.
- Câu chính và ví dụ EN ≤ 10 từ; ví dụ nên ≤ 8 từ.
- K15: câu chính một sự kiện; **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính).
- K16: ≤ 1 số mỗi ô; số phải có mốc quen.

**Bài dễ vượt trần (đọc trước khi soạn)**
- 01: root hair, anchor, moss, taproot.
- 03: sunlight, sugar, oxygen, photosynthesis.
- 04: fair test, nutrient, result, fertiliser.
- 05: pollen, pollination, petal, nectar.
- 06: nectar, pollinator, hive, wildflower.
- 07: spread, hook, float, parachute.
- 08: cutting, tuber, eye, runner.
- 09: adapt, spine, store, breathing root.

Cách giảm:
- Từ `extra` không cần cho ý chính thì nói bằng lời thường.
- Từ dùng lại đã học (`stem`, `petal` ở Explorer; `oxygen` ở *Hô hấp*; `float`, `migrate`…) thì dùng không in đậm.
- Từ thường (leaf, rain, soil, seed) pm xét không tính.

**Giải thích, gợi ý, `feedback`**
- Mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`.
- Không gọi vật theo vị trí trong hình.
- **Đếm từ** trước khi giao.

**Câu hỏi trục**
- Ghi `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi.
- **Ô cuối trả lời câu trục.**
- Có ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc có mạch kể.

**Ghép ý chính**
- Ghép với nhãn + câu chính của ô; `validate --key-points` báo 0 `key_point_picture`.
- Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9).
- Đổi ô ghép thì ghi → ios-dev.

**Chữ VI và lệnh miễn**
- `text.vi:` không có `**`.
- Dòng `>` mở bằng `K<số>:` là lệnh miễn cảnh báo máy (SK-135). Ưu tiên sửa chữ.

**Bài học lô D1–D8**
- K5: ô cuối trả lời câu trục.
- K8: ý chính tả trước, tên sau; không "X is called Y".
- K10: Quiz, Khởi động, thẻ Chơi, lựa chọn đúng **và cả con vật, cây trong lựa chọn sai** chỉ dùng điều ô Học **của bài này** đã nói. Mỗi câu có dòng `> dựa trên ô <nhãn>`.
- K13: có "vì / nên" hoặc so sánh, không chép câu chính.
- K4: gợi ý không lộ đáp án.
- K11: "chọn tất cả" khớp số đáp án; không có chữ tuyệt đối ("never", "only", "every") lộ đáp án ở lời Na sai.
- Feedback đúng dữ kiện của câu và của hình.
- Từ vựng ≥ 4 khối.

**Câu Khởi động trỏ bài đã viết lại.** Soát mọi `recall_from`; câu nào không còn hỏi đúng điều bài kia **nay** dạy thì đổi và tăng `version`:
- 01 w1 → *Sông hồ* 07 `sinh-vat-o-song-va-ho` (lô 8 **dựng lại**).
- 01 w2 → *Sông hồ* 05 `nuoc-ngam` (lô 8 **dựng lại**; câu "Rain stays on top of the ground. It never soaks in.").
- 01 w3 → *Đá và đất* `the-nao-la-dat-tot`.
- 02 w2 → *Sông hồ* 01.
- 02 w3 → *Đá và đất* `dat-gom-nhung-gi`.
- 03 w2 → *Đại dương* `sinh-vat-phu-du`.
- 03 w3 → *Nước đổi dạng* `khong-khi-o-quanh-ta`.
- 04 w2 → *Đá và đất* `nuoc-tham-qua-dat-nao-nhanh-hon` (thử nghiệm công bằng).
- Bài 05–09: w1 và w2 trỏ bài trước trong chủ đề; soát lại sau khi K chốt chữ.

**Phụ thuộc chéo với SK-156.** Bài 03 là bài được Scientist #9 bài 01 w2 trỏ tới ("lá dùng nắng làm thức ăn"). K chốt câu chính ô Làm thức ăn sớm và báo I ở Thảo luận.

**So sánh mới và tự chấm**
- Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.
- Tự chấm ghi `> K1–K16 (SK-157, <ngày>): …` dưới `## Ý chính`.
- Tự soát K3, K5, K8, K10, K13 từng bài.

**Giữ nguyên:** G1–G5 (bài tự nhiên; ví dụ tự nhiên trước, đồ vật sau), luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu

**Rubric**
- [x] 9/9 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 03 (B4, K4 nặng), 04 (thử nghiệm công bằng; lô D7 lỗi nặng đúng chỗ này), 06 (giọng không doạ), 09 (capstone), **cộng mọi bài dựng lại**. Bài còn lại soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng chấm rubric vòng 2 vào Thảo luận** (mục "tester rubric vòng 2"): mỗi bài đã chấm × K1–K16, Đạt/Trượt, mỗi ô trượt có `file:dòng`, cuối có kết luận. Thiếu bảng thì pm không tick ô này.
  - (pm 10/12) grep: 9/9 bài có `> Câu hỏi trục:` và dòng tự chấm K1–K16. Tester vòng 1 chấm đủ 03, 04, 06, 09 và 01 (dựng lại nhẹ), soát 02, 05, 07, 08; lỗi nặng ở 03 (K5 biên), 06 (K10 q3), 09 (K10 q3, K3). Vòng 2 chấm lại 03, 06, 09, đọc lướt sáu bài còn lại: **ĐẠT**, 0 trượt nặng. Bảng vòng 2 kẻ theo bài (kết quả, `file:dòng`, đề xuất, kết luận), không kẻ lưới đủ 9 × 16; pm nhận như SK-156. **Phán xét của pm:** bài 05 L đổi thứ tự hai ô Học (Wind lên trước Carrying pollen); theo tiền lệ SK-155, đổi thứ tự ô là "dựng lại", lẽ ra tester chấm đủ K1–K16. Tester mới soát 05 (K1, K2, K5; ghép ý chính [1, 2, 4] khớp máy). pm nhận không chấm lại vì mọi khối Quiz và `version` của 05 giữ nguyên, K5 và ghép ý chính đã kiểm bằng máy và test. Phiên chính có thể lật lại.
- [x] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại.
  - "photosynthesis" / "quang hợp" chỉ ở từ vựng `extra` bài 03 (hoặc 0 nếu pm bỏ).
  - 0 chỗ "cố gắng" / "muốn" / "tried" / "wanted" mang nghĩa Lamarck.
  - (pm 10/12) Tester vòng 1 grep 25 chữ cấm: 0 hit; `photosynthesis` / `quang hợp` chỉ ở `03:635–641` (khối `extra`). Lamarck: chỉ `09:580,582` ("carefully", "to use later") → L sửa vòng 2; dev A2 mục 5 grep lại: 0 hit. "bao phấn" ở alt `05:253` → "túi phấn nhỏ" (L vòng 1b).
- [x] **Ví dụ khắp thế giới và luật riêng:** đọc cả 9 bài.
  - Bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ hay câu chỉ có cây Việt Nam.
  - Bài 06 đạt luật không doạ, có câu hy vọng (`file:dòng`).
  - An toàn G3 đạt.
  - (pm 10/12) Bảng tester vòng 1: ≥ 5 châu lục (Á, Âu, Bắc Mỹ, Nam Mỹ, Phi, Úc), 0 ô chỉ có cây Việt Nam; vòng 2 xác nhận vẫn đủ sau khi bỏ bao báp (châu Phi còn lô hội, welwitschia, cây nhện, cây trường sinh). Bài 06 không doạ, câu hy vọng `06:208`. G3 đạt ("Do not touch!" `09:372` là "chỉ ngắm"). Nhẹ: ô "Catching light" `03:195` chỉ có chuối, sen (nhiệt đới Á), ghi A5.
- [x] `content-cli terms content/discoverer/cay-song-the-nao` (bản sau SK-150):
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cây cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD `9f58114`) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
  - (pm 10/12) `topic` / `group`, HEAD (dev số trước) → A2, A3: 01 6 → 3; 02 1 → 3 (`stem`, `petals` dời từ bài khác, vẫn trong trần); 03 1; 04 2; 05 3; 06 3/4 → 3/3; 07 2/3; 08 2; 09 2. Không bài > 3. Ngoài lô: *Bảo vệ thiên nhiên* 02 lên 4 vì `wild`; phiên chính thêm `wild` vào `non-concept-words-en.txt` → A3 về 3. Quét 228 bài (A2 mục 2): không bài Discoverer nào khác đổi.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - (pm 10/12) A3: 0 lỗi. Chủ đề (không tính `_topic`) HEAD 33 → 11 (A2 mục 1): `axis` 9 → 0, `lead_sentence` 2 → 0, `age_words_en` 3 → 0, `term_ceiling` → 0, `image_reuse_target_missing` 2 → 0; còn `md_needs_check` 9 và `arrange_layout_mismatch` 2 (`04:502`, `06:481`, có từ HEAD, tester xác nhận không lệch ý: nợ A5). 0 `key_point_picture`, không hoà (gap thấp nhất 2). `hint_*` = 0.
- [x] **Dev A3 ghi rõ từng dòng đỏ lần đầu:** `file:dòng`, mã lỗi hoặc cảnh báo, ai sửa, kết quả chạy lại. Không ghi gộp kiểu "N chỗ đã sửa".
  - (pm 10/12) pm đối chiếu từng dòng qua dev A → A2 → A3 (bảng ở mục "pm nghiệm thu"). A3 không còn dòng đỏ do lô.
- [x] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; ký tự EN, VI dài nhất ghi ở Thảo luận; không chỗ nào > 235.
  - (pm 10/12) Dev A (sau vòng 1) và A2 (sau vòng 2): câu EN dài nhất 10 từ ở cả 9 bài, 0 câu > 10. Dev không ghi ký tự dài nhất của ô Học; pm đo trên JSON import của A3: chỉ hai chuỗi ô Học ≥ 70 ký tự (03 ô làm thức ăn EN 68 / VI khoảng 77; 04 ô chất khoáng EN khoảng 77 / VI 74); A3 ghi "Discoverer không đoạn nào > 235".
- [x] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1.
  - (pm 10/12) A2 mục 4: `-id` 01 `taproot`, 06 `nectar` (có lý do; `wildflower` khôi phục); `+id` 01 `float`, 06 `visit`, `fruit`; 06 `hive` giữ id thành `nest`. `version` tăng 1 ở 01 w1, q2; 03 q5; 06 q3, đều có lý do. 0 khối > HEAD + 1.

**Ảnh**
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI.
  - Ảnh bỏ đã grep `same_as` chéo chủ đề (*Sông hồ* và *Trái Đất đang nóng lên* có trỏ vào chủ đề này).
  - Không khoá mồ côi, không con trỏ chết.
  - (pm 10/12) Designer: `01 q2_leaves` giấy cắt tự vẽ. Ảnh ngoài có credit, giấy phép đúng: `w3_cloud` (HO JJ, CC0, chép mục đã kiểm), `tray_makes` (CSIRO, CC BY 3.0), `w2_roots` (cogdogblog, CC BY 2.0), `06 q3_rice` (katorisi, CC BY 2.5, Commons), **`03 q5_water` ảnh mới duy nhất chưa từng kiểm** ("Under the Stream", halseike, CC BY 2.0, Openverse/Flickr; trang gốc chưa mở bằng trình duyệt → `cho-duy.md` mục 8). Không AI. Gỡ khoá bỏ sau grep `same_as` chéo chủ đề; sửa con trỏ chết ngoài lô (*Bảo vệ thiên nhiên* 01, 04; *Ánh sáng* 07). `images check`: 0 lệch khung, 0 thiếu, 0 mồ côi, 0 `same_as` chết. Còn 4 `image_reuse_target_missing` trỏ `q2_cloud` có từ HEAD, ngoài lô (nợ A5; hai chỗ giao lô 10).

**TTS và build**
- [x] **Chỉ một bản `run-vi.sh` cho cả lô:** người khởi động ghi tên ở Thảo luận **SK-156** (luật đủ ở tiêu chí SK-156); người khác không chạy. Ticket này chỉ trỏ sang dòng đó. (phiên chính 10/12: nhận theo xác nhận ở ô tương ứng SK-156; một lần chạy duy nhất do dev A3, 06:19:05 → VIDONE 08:25:42.)
  - (pm 10/12) **Chưa tick**, cùng lý do ô tương ứng ở SK-156: thiếu PID, thiếu `pgrep -fl 'content-cli|cli.ts'`, dòng ghi tên viết sau khi chạy. Thực chất một bản (dev A3, 06:19:05 → `VIDONE` 08:25:42).
- [x] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 79 clip SK-095 cho phần đã sinh lại.
  - (pm 10/12) Dev A3: EN 80 / VI 74 clip mới, TTS VI 745 s. Gói phẳng `5d6310d0fd43`, tách `66e95ee210cd`, chủ đề version `99cfdc22a9f6`; sáu bước exit 0. Cờ: 7 `asr`, 0 `long_pause`. pm đã cộng vào `cho-duy.md` mục 8 (dòng "lô 9") và ghi chú dòng 79 clip SK-095: tổng cờ cả chủ đề nay **79** (7 clip mới + 72 clip cũ dùng lại).

**Test iOS**
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `cay-song-the-nao/*` trong `QuizWaveOneTests.swift`), `SK117DiscovererPlayUITests` (Chơi 9 bài), `ContentPackTests`, `InfoPlistTests` (bộ thẻ `plant_life`), cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô.
  - Swap < 0,5 GB thì ghi nợ.
  - (pm 10/12) Tester lượt simulator 10/12, iPhone 16, tắt tiếng: **140/140 đạt**. `KeyPointPicturesTests` có dòng mới `hoa-va-su-thu-phan` [1, 2, 4]; `SK117` 2/2 (`testPlantsLesson6RowToReward` chơi trọn bài 06 tới Thưởng; `testEveryPlantsLessonOpensItsPlay` mở Chơi 9 bài); `SK095PlantsUITests` 3/3; `ContentPackTests`, `InfoPlistTests` (`plant_life`) xanh. Swap trống ≥ 1,1 GB, không nợ.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
  - (pm 10/12) Danh sách ở mục "pm nghiệm thu"; `cho-duy.md` mục 9 dòng "lô 9".
- [x] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-157`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (`ea57788`, 10/12; phiên chính tick sau khi commit.)

## Phụ thuộc
- SK-156 chạy song song: một lần build, một lượt simulator chung, một bản `run-vi.sh`.
- SK-155 (lô D8, *Sông hồ*) đã done (`f48adec`). Bài 01 Khởi động trỏ vào hai bài vừa dựng lại ở đó (05, 07).
- SK-150 (máy đếm) đã done. Dev đo "số trước" trên bản chép HEAD `9f58114`.
- TTS chạy tuần tự. Không chạy `build`/`tts` khi ios-dev đang build hay test.

## Quyết định đã ghi
- (pm 10/12) **Một ticket 9 bài, hai content-editor:** K làm 01–04 (uống, ăn, thử nghiệm) + phần chung; L làm 05–09 (hoa, ong, hạt, cành, nơi khó). Lý do chia: bài 05 và 06 dính nhau (phấn hoa, con vật thụ phấn) nên chung một người. L có năm bài nhưng bài 07, 08 ngắn và ít rủi ro.
- (pm 10/12) **Tester chấm đủ ≥ 4 bài** (03, 04, 06, 09) cộng mọi bài dựng lại. Lý do: lô D8 có hai bài dựng lại, và tester bắt lỗi nặng đúng ở các bài đó; bài 03 đã có K4 nặng ở bản rà mẫu; bài 04 cùng kiểu lỗi thử nghiệm công bằng của lô D7.
- (pm 10/12) `photosynthesis` (`extra` bài 03): giữ nếu K14 máy bài 03 ≤ 3 sau dev pha A, vì *Đại dương* đã hẹn "quang hợp ở #11 bài 3". Nếu vượt trần thì bỏ khối từ vựng và nói bằng lời thường; khi đó grep chỗ *Đại dương* hẹn để ghi Thảo luận.
- (phiên chính 10/12, sau K và L vòng 1)
  - `arrange_layout_mismatch` ở 04 q5 và 06 q5 (cảnh báo có từ HEAD, không chặn): giữ như nợ cũ chủ đề. Tester rubric vòng 1 xem câu đó có lệch hình tư duy thật không (K-lỗi); nếu có thì sửa ở vòng 2, không thì ghi A5.
  - Châu Phi chưa có ví dụ (K: 01–04 có Á, Bắc Mỹ, Nam Mỹ, Âu, Úc): vòng 2 thêm ít nhất một cây châu Phi ở bài 05–09 (ví dụ bao báp ở 07/09 hay một cây hoa vùng khô), không thêm từ vựng mới.
  - Ghép ý chính 05 L tự đếm `[1, 2, 4]`: chờ dev pha A đo máy rồi mới báo ios-dev.
- (pm 10/12, chép SK-155) K14 máy vượt trần: từ đời thường không gọi tên khái niệm thì không tính; tên cây, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm thì nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 10/12) `age_words_en` / `hint_too_long` / `hint_names_position` mới: sửa trước TTS, không miễn.
- (pm 10/12, lúc nghiệm thu) Bài 05 đổi thứ tự hai ô Học không tính là "dựng lại" ở lô này (lý do ở ô Rubric). Từ lô 10, ticket ghi rõ: đổi thứ tự ô Học là dựng lại, tester chấm đủ K1–K16.
- (pm 10/12, lúc nghiệm thu) Giữ `03` so sánh "lá như gian bếp, nắng như bếp lửa": tester vòng 1, 2 thấy đạt K4. Rủi ro "lá được nấu bằng lửa" đưa lên `cho-duy.md` mục 9 cho chuyên môn.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 9f58114)
(dev 10/12) Chỉ lệnh đọc (`terms`, `validate --min-app-version 0.4.0 --key-points`, `images check`, `import --out` ra scratchpad); không `tts`, `build`, `images fetch`, không sửa `content/`, không đụng `apps/ios`. `pgrep xcodebuild` rỗng. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/L9/` (`terms-cay-song-the-nao-{topic,group}.txt`, `validate-cay-song-the-nao.txt`, `images-cay-song-the-nao.txt`, `json/`). Chủ đề: *Cây sống thế nào*, 9 bài, Discoverer #11 (thư mục `content/discoverer/cay-song-the-nao`).

**1. K14 máy (`terms`, trần 3), mặc định (`--unbold topic`) và `--unbold group`**
| Bài | mặc định | `group` | Từ (mặc định) |
| --- | --- | --- | --- |
| 01 | **6 (!)** | **6 (!)** | root hair, stem, moss, petals, anchor, taproot |
| 02 | 1 | 1 | celery |
| 03 | 1 | 1 | photosynthesis |
| 04 | 2 | 2 | nutrients, fertiliser |
| 05 | 3 | 3 | pollination, pollen, nectar |
| 06 | 3 | **4 (!)** | fewer bees, hive, wildflower (+ `wild`, không in đậm) |
| 07 | 2 | 3 | hook, parachute (+ `mangrove`, không in đậm) |
| 08 | 2 | 2 | tuber, leafy plant |
| 09 | 2 | 2 | adapted, breathing root |
Mặc định: **1 bài vượt trần (01)**; `group`: **2 bài (01, 06)**. `stem` và `petals` (01) nằm trong K14 vì khối từ vựng/in đậm ở bài sau của chủ đề (`stem` ở 02, `petal` ở 05) mà 01 dùng không in đậm. Discoverer toàn kho (mặc định) 18 bài vượt trần, gồm bài 01 này. `fewer bees` (06) là nhãn ô Học.

**2. `validate`: 0 lỗi, 34 cảnh báo.** Theo mã: `md_needs_check` 10 (9 bài + `_topic`) · `rubric_axis_question` 9 (mọi bài) · `age_words_en` **3** · `rubric_lead_sentence` 2 · `image_reuse_target_missing` 2 · `arrange_layout_mismatch` 2 · `rubric_term_ceiling` 1 · `hint_reveals_answer` **1** · `fact_numbers` 1 · `arrange_word_long` 1 · `arrange_label_long` 1 · `alt_words_en` 1. **0** `key_point_picture`, `hint_too_long`, `hint_names_position`, `md_bad_value`, `md_ref_unknown`, `rubric_*` khác.
Chi tiết cần sửa trước TTS:
| Dòng | Mã | Nội dung |
| --- | --- | --- |
| `07:20` | age_words_en | objective EN 11 từ: "I can tell how seeds travel by wind, water and animals." |
| `08:20` | age_words_en | objective EN 11 từ: "I can tell how new plants grow from stems and tubers." |
| `09:407` | age_words_en | q3 prompt EN 11 từ: "Which ones help a plant live in a very dry place?" |
| `08:474` | alt_words_en | q5 alt EN 11 từ (gạch nối tính hai): "A glass of water and a pot on a sunny sill" |
| `02:103` | hint_reveals_answer | w3 hint.vi nói tên đáp án ("nước"): "Em nhớ lại lọ đất ngâm nước tách ra những gì nhé." |
| `08:176` | fact_numbers | fact EN hai con số ("One potato plant can grow ten or more new potatoes.") |
| `06:267` | arrange_label_long / arrange_word_long | `arrange_bees` label.en 26 > 22 ký tự; "butterflies" 11 > 10 ký tự |
| `04:499` | arrange_layout_mismatch | q5 `picture_bar_chart` lệch hình tư duy `spectrum` (hợp `axis`) |
| `06:477` | arrange_layout_mismatch | q5 `arrange_board` layout `axis` lệch `causal_chain` (hợp `row`) |
| `01:126`, `02:134` | image_reuse_target_missing | hình w3 `w3_cloud` dùng lại `q2_cloud` của *Đất và nước trên Trái Đất*, bài đó không còn hình này (cùng lỗi như SK-155, nợ cũ) |
| `01:163`, `04:137` | rubric_lead_sentence | câu chính ô đầu (`explore_recall`, `explore_needs`) có thuật ngữ mới (stem; nutrients) |
| `01:417` | rubric_term_ceiling | K14 6 > 3 |
Bài `03`, `05` chỉ có `md_needs_check` và `rubric_axis_question`.

**3. Ô Học (Discoverer không có đoạn đọc; đo từ JSON `import`)**
- Câu chính (đếm theo câu): dài nhất 10 từ (02 "Tall trees", 05 "Carrying pollen", 09 "Salty mud"); các bài còn lại 9. Không câu nào > 10. Ký tự EN dài nhất 67 (03), VI dài nhất 75 (03).
- Ví dụ: **0 ví dụ > 10 từ**; 8 ví dụ 9–10 từ (01 ×1, 02 ×3, 03 ×1, 05 ×1, 07 ×1, 08 ×1; mục tiêu mềm ≤ 8).
- Số ví dụ: mọi ô 3 ví dụ, trừ ô "Making food" (03) có **4**.

**4. Ghép ý chính (`--key-points`; 0 `key_point_picture`, không hoà; gap = điểm ô chọn − ô cao kế)**
| Bài | ô ghép | gap | `QuizWaveOneTests.swift` 792–799 |
| --- | --- | --- | --- |
| 01 | [2,3,5] | 3, 5, 4 | khớp |
| 02 | [2,3,5] | 3, 4, 5 | khớp |
| 03 | [2,3,4] | 3, 5, 2 | khớp |
| 04 | [1,3,4] | 5, 7, 4 | khớp |
| 05 | [1,2,3] | **1**, 4, 2 | **thiếu dòng** `cay-song-the-nao/hoa-va-su-thu-phan` |
| 06 | [2,3,4] | 4, 4, 5 | khớp |
| 07 | [1,2,4] | 4, 5, 5 | khớp |
| 08 | [2,3,4] | 3, 2, **1** | khớp |
| 09 | [2,3,4] | 4, 5, 4 | khớp |
→ ios-dev: thêm dòng `"cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 3]` (không có trong test hiện tại; grep `hoa-va-su` trong `apps/ios` = 0). Gap 1 ở **05 ý 1** và **08 ý 3** (ý chọn đúng ô nhưng chỉ hơn ô kế 1 từ chung): gần hoà, nên content-editor làm rõ chữ hai ô đó nếu sửa.

**5. Khối từ vựng (`id` 8 ký tự đầu, `key`)**
01 root_hair `fe3d3981`, anchor `87d97236`, moss `b75e9449`, taproot `a2f6f725` · 02 stem `379e5bf2`, tube `bd37683a`, travel `f2cff53c`, celery `f0a66c3a` · 03 sunlight `5e2f3d48`, sugar `2c1ea660`, oxygen `cd78047c`, photosynthesis `21b0ef9e` · 04 fair_test `df2a53ca`, nutrient `43b0d08b`, result `77bfbbfe`, fertiliser `a92acd6d` · 05 pollen `ef724d84`, petal `06320e00`, pollination `93e2c971`, nectar `da6293ed` · 06 nectar `634c3506`, pollinator `015528d9`, hive `47ccc85c`, wildflower `1957b8e5` · 07 spread `3e1b3e20`, hook `3857921c`, float `9576f3ff`, parachute `8d123592` · 08 cutting `2fb9a367`, tuber `bc99bd2e`, eye `5802190f`, runner `00003eb6` · 09 adapt `324195c5`, spine `95cbcac6`, store `3e7add74`, breathing_root `229e84b3`. Mọi khối có `id`. **`nectar` có hai khối khác `id`** (05 `da6293ed`, 06 `634c3506`): từ lặp ở hai bài, content-editor quyết giữ hay đổi sang từ khác ở 06.

**6. `images check`:** 9 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **0**.

**7. `[CẦN KIỂM]` (số "còn N dòng" của máy):** 01 **10** · 02 **10** · 03 **9** · 04 **9** · 05 **10** · 06 **11** · 07 **11** · 08 **10** · 09 **12** · `_topic` 12. Tổng 9 bài: 92 dòng.

**Nặng nhất:** bài **01** (K14 6, vượt trần ở cả hai chế độ), bài **06** (K14 4 theo `group`; `arrange_bees` nhãn dài, layout lệch), `age_words_en` ×3 (07, 08, 09), `hint_reveals_answer` 02:103.

### content-editor K (10/12)
Bài 01–04 và `_topic.md`. Không chạy được lệnh; K14, số từ tự đếm tay. Bản nháp AI, chờ tester.

**Tóm tắt từng bài**
- **01 Rễ hút nước** (dựng lại nhẹ): bỏ `stem`, `petals`, `taproot` khỏi bài; Học ô đầu "Plants have roots, leaves and often flowers."; lông hút có so sánh chổi bông xù `[CẦN KIỂM]`; trục "Do all plants need roots to get water?", ô cuối rêu trả lời; w1 đổi sang "not salty" (K10); w2 bỏ "never"; hint w3 không nêu bộ phận; q2 đổi thẻ `petals` → `leaves`; q1, q2 giải thích có lý do.
- **02 Nước đi trong thân** (sửa tại chỗ): sửa `hint_reveals_answer` 02:103 (VI nay "lọ đất đã lắng thành từng lớp", không nói "nước"); ống nhỏ so với ống hút mảnh `[CẦN KIỂM]`; hint q5 không dùng chữ định nghĩa; ví dụ dừa → bạch đàn Úc `[CẦN KIỂM]`; trục "How does water reach the top of a tall tree?", ô cuối trả lời.
- **03 Lá làm thức ăn** (viết lại chữ): so sánh bếp (K4, `[CẦN KIỂM]`, bỏ ví dụ "joins them into sugar", còn 3 ví dụ); ví dụ 10 từ → 7; bỏ ô "Thức ăn để dành" (K15, K5); ô Ô-xi một ý; q1, q3 giải thích có lý do; hint q3, q5 mở lối nghĩ; q5 "sand" → "water" (K11).
- **04 Thí nghiệm** (viết lại chữ): ý chính một bỏ "nutrients" nên ô đầu hết thuật ngữ mới (K1, máy 04:137); ô Chất khoáng tả trước, gọi tên sau (K3), giữ so sánh vitamin; trục "How can we find out what a plant needs?", ô cuối Kết quả trả lời.

**K14 tự đếm (trần 3; "đã học" = Discoverer #1–#10)**: 01 = 3 (root hair, anchor, moss; trước 6) · 02 = 1 (celery) · 03 = 1 (photosynthesis) · 04 = 2 (nutrients, fertiliser). Từ thường/tên cây: float, soak, pondweed, gum tree, oak.
**Số từ** câu chính ≤ 10 (dài nhất 9); ví dụ ≤ 8; feedback, hint, giải thích mới viết ≤ 10; alt mới ≤ 10; ≤ 3 ví dụ mỗi ô. Dev đo lại.

**Khối bỏ / thêm**
- Bỏ: 01 từ vựng `taproot` (`id` a2f6f725…), thẻ q2 `q2_petals`; 03 ô Học `explore_store`, thẻ q5 `q5_sand`.
- Thêm (`id:` trống): 01 từ vựng `float`, thẻ `q2_leaves`; 03 thẻ `q5_water`.
- `version`: 01 w1 1→2, q2 1→2; 03 q5 1→2. Còn lại giữ. Đáp án đổi chỉ ở 03 q5 (lựa chọn sai đổi, đúng vẫn oxygen).
- Ghép ý chính: 01, 02, 03 giữ [2,3,5], [2,3,5], [2,3,4]; **04** đổi chữ ô 1 và ý chính một (bỏ nutrients) → ios-dev/dev chạy `--key-points`, mong [1,3,4] giữ, gap ô 1 có thể giảm.

**Hình cần mới (→ designer)**: `w3_cloud` (01, mây trắng, bài 2 dùng lại; ảnh `q2_cloud` cũ không còn, hết `image_reuse_target_missing` 01:126, 02:134); `q2_leaves` giấy cắt (01); `q5_water` ảnh suối trong (03). Bỏ ảnh: cà rốt `taproot` (grep `same_as`), thẻ `q2_petals`, ảnh `tray_sand` mượn ở 03 (hết dùng). Ảnh xoài của 03 giữ, chỉ làm ảnh giỏ. `alt` 01 `explore_recall`/`q1` bỏ chữ "stem". 02 w3 nay dùng lại `w3_cloud` của 01.
**Warm-up soát**: 01 w2 (Sông hồ `nuoc-ngam`) và w3 (`the-nao-la-dat-tot`), 02 w2 (`song-bat-dau-tu-dau`: vẫn "always flows downhill") và w3 (`dat-gom-nhung-gi`), 04 w2 (`nuoc-tham-qua-dat-nao-nhanh-hon`), 03 w2/w3: đối chiếu chữ, đúng. 01 w1 đổi (xem trên). 03 w2 → `sinh-vat-phu-du`, 03 w3 → `khong-khi-o-quanh-ta`: **chưa mở lại file kia**, nhờ tester soát.

**Quyết định `photosynthesis`**: **giữ** ở từ vựng `extra` bài 03, không ở Học/Chơi/Quiz. Lý do: K14 máy HEAD bài 03 = 1 (≤ 3); #8 *Đại dương* đã hẹn "quang hợp ở #11 bài 3"; theo quyết định pm 10/12. `_topic.md` "Còn mở" 3 đã ghi.
**Ví dụ châu lục (K, bài 01–04)**: Á (lúa, sen, tre, chuối, mía, đa), Bắc Mỹ (gỗ đỏ, hướng dương), Nam Mỹ (lục bình, súng nia), Âu (bồ công anh, rêu, cần tây), Úc (bạch đàn). Không ô nào chỉ có cây Việt Nam. Châu Phi chưa có → L xem.
**Không Lamarck**: bài 01–04 không có "cố gắng/muốn".

**`[CẦN KIỂM]` mới (cho cho-duy.md mục 9)**: (1) 01 lông hút như chổi bông xù; (2) 02 ống nhỏ như ống hút mảnh; (3) 02 bạch đàn núi Úc cao hơn một trăm mét (chưa mở nguồn); (4) 03 lá như gian bếp, ánh nắng như bếp lửa, "trộn thành đường"; (5) 03 `fact` rong nhả bọt nhanh hơn khi sáng hơn.

**Chưa sửa / để lại**: 04 `arrange_layout_mismatch` (q5 `picture_bar_chart` vs `spectrum`), 06/08 không thuộc K. `age_words_en` ở 07/08/09, `alt_words_en` 08: của L. `_topic.md` mục 6 (mangroves, rễ thở) giữ cho chuyên môn.

**Câu hỏi**
- → pm: 04 `arrange_layout_mismatch` đổi `thinking_tool` hay để nợ? (K không đổi `format`.)
- → L: bài 05–09 cần ví dụ châu Phi; nếu đổi `nectar` ở 06 thì báo K sửa bảng Tên gọi.
- → tester: soát hai câu Khởi động bài 03 chưa mở lại nguồn; kiểm 03 `explore_oxygen` đã là ô cuối.

### content-editor K vòng 2 (10/12)
- 03: câu trục đổi "What goes into a leaf, and what comes out?" (ô cuối Oxygen trả lời nửa sau); hint w3 bỏ "lift". Ghép [2,3,4] giữ.
- 01: hint w1 không nhắc biển; feedback q2 "seeds" không còn kiến thức ngoài ô.
- 04: thẻ q4_water thành "…all week" (hết hoán được); Chơi "Pale"; feedback q2_seedling bỏ nghĩa chưa dạy.
- Không sửa (cần đổi `image.*`): 01 q3 "cactus" → "sunflower" cần ảnh mới → designer nếu pm muốn. 02 lỗi nhẹ để nguyên.
- 04 `arrange_layout_mismatch`: ghi nợ A5, không sửa.
- `_topic.md` misconception `desert_plants_need_no_water`: `correction` khớp q6 bài 09 ("Many hold it in thick stems."), bỏ "carefully"; không Lamarck.

### content-editor L (10/12)
(content-editor L, bài 05–09; không sửa `_topic.md`; không chạy được lệnh, tự đếm tay; mọi `version` giữ nguyên, chỉ đổi chữ cùng nghĩa.)

**Tóm tắt từng bài**
- **05 Hoa và sự thụ phấn:** đổi ý chính hai và câu chính ô Pollen thành "Pollen must reach the middle of a flower." (bỏ "To make seeds" để ô Seeds from flowers không chung ba từ; gap ý một từ 1 lên ≥ 2). Đưa ô Wind lên trước ô Carrying pollen để ô cuối trả lời câu trục "Who carries pollen from flower to flower?". Khối `nectar` (extra) là khối dạy duy nhất. Thêm tự chấm và câu trục.
- **06 Ong, bướm giúp hoa:** ý ba đổi thành "With fewer flowers and nests, there are fewer bees." (bỏ "wild", "nesting"); nhãn ô "Fewer bees" thành "Fewer flowers"; ví dụ ba kết bằng hy vọng "when flowers grow back, bees return". Fact bướm bỏ chữ "tastes" (G3, "nếm"). Chơi: "Fewer wild flowers" thành "Fewer flowers", "Fewer bees and butterflies" thành "Fewer visitors" (hết `arrange_label_long`, `arrange_word_long`). Quiz: bank "hives" thành "nests", "Wild meadow" thành "Flower meadow". Câu trục "What happens when flowers get fewer?". Giọng không doạ: không tuyệt chủng, nguy cấp, thuốc trừ sâu, ô nhiễm, ong chết.
- **07 Hạt đi xa:** mục tiêu EN còn 7 từ ("I can name three ways seeds travel."); ý một bỏ ý định của hạt: "Seeds that land far away get room to grow." (không còn "để tìm chỗ"); ví dụ ba ô Room to grow tương ứng. Câu trục "How do seeds get far from their parent plant?".
- **08 Cây mới từ cành, từ củ:** mục tiêu EN 9 từ; ý ba đổi thành "The baby plant is a copy of its parent." (hết gap 1); `fact` ô Potato eyes bỏ số (hết `fact_numbers`); `alt` q5 còn 10 từ. Câu trục "Do new plants from stems and tubers match their parent?".
- **09 Cây thích nghi với nơi khó:** q3 prompt còn 9 từ; ý ba và câu ô Pond "…floating leaves that catch sunlight." (bỏ "to reach"); ví dụ hai ô Salty mud bỏ "poke up to get air"; ví dụ ba ô Pond thành câu đóng bài "so each hard place has plants that fit it". Không còn chữ nghe như cây có ý định.

**K14 tự đếm (Discoverer #1–#10 + bài 01–04 là "đã học"; chưa chạy máy)**
| Bài | Từ mới (mặc định) | `--unbold group` dự kiến |
| --- | --- | --- |
| 05 | pollen, pollination, nectar = 3 | 3 |
| 06 | pollinator = 1 (nectar học ở 05; `nest`, `visit`, `fruit` là từ thường) | ≤ 2 (bỏ hive, wildflower, wild, nhãn "fewer bees") |
| 07 | hook, parachute = 2 | 3 (+ mangrove như HEAD) |
| 08 | tuber, leafy plant = 2 | 2 |
| 09 | adapted, breathing root = 2 | 2 |
→ Nhờ dev đo lại; nếu máy vẫn đếm "fewer bees" từ câu chính ý ba thì báo, tôi đổi câu.

**Khối bỏ hoặc thêm**
- Bỏ khối `nectar` của bài 06 (`id` 634c3506): chỉ giữ một khối dạy, bài 05 (`da6293ed`, extra). Bài 06 dùng "nectar" như chữ thường, không in đậm, không khối từ vựng, không `same_as`. Thêm khối `visit` (core, `id` trống, mượn ảnh `explore_nectar`) thay chỗ.
- Bài 06: `hive` (id 47ccc85c) đổi thành `nest` (giữ id; từ thường); `wildflower` (id 1957b8e5) bỏ, thay bằng khối mới `fruit` (extra, `id` trống, mượn ảnh `explore_fruit`). Designer grep `same_as` trỏ vào `nectar`, `hive`, `wildflower` của bài 06 ở chủ đề khác trước khi dev build (tôi chưa tra được).
- Bài 05: không bỏ khối nào; chỉ đổi thứ tự hai ô Học (Gió lên trước Mang phấn).

**Ghép ý chính (tính tay, nhờ dev chạy `--key-points`)**: 05 ý một, hai, ba (gap dự kiến ≥ 2 mỗi ý); 08 ý ba (≥ 3). Ô ghép không đổi nên dòng test `QuizWaveOneTests`: 05 `[1, 2, 3]` giữ như thứ tự ô cũ → **ios-dev lưu ý:** ở 05 ô Wind nay là ô số 3, ô Carrying pollen là ô số 4, nên dòng phải là `[1, 2, 4]` (ý ba ghép ô Carrying pollen). Các bài khác giữ.

**Hình cần mới:** không có hình mới. Chỉ đổi `alt` EN khi chữ đổi: 06 `explore_fewer`, `q5_meadow` ("A strip of flowers beside a field"); `q4_hives` và từ `nest` ("A bee nest hanging from a branch"); 08 hình câu q5 (còn 10 từ). → designer: không việc.

**[CẦN KIỂM] mới:** (1) 06 fact "A butterfly senses sweetness with its feet" (đổi chữ, cùng nguồn Smithsonian); (2) 08 fact "many new potatoes" (bỏ số, nguồn UMN/CIP). [CẦN KIỂM] cũ về hiệu ứng lá sen ở 09 đã bỏ cùng ví dụ.

**Câu hỏi / việc cho K (sửa `_topic.md`)**
- → content-editor K: bảng "Kế hoạch chín bài" cột Từ core bài 6 nay là "pollinator, nest, visit · fruit" (bỏ nectar, hive, wildflower); bảng Tên gọi "mật hoa": `extra` bài 5 (bỏ "core bài 6"); ý chính bài 7 một ("Hạt rơi xa cây mẹ thì có chỗ để mọc"), bài 6 ba ("Có ít hoa và ít chỗ làm tổ thì ong cũng ít đi"), bài 9 ba ("…lá nổi trên mặt nước, đón được nắng"), bài 8 ba ("Cây con là bản sao của cây mẹ"); Lộ trình bài 05–09 (Chơi, q5, tier) không đổi; "Hình dùng chung" không đổi; "Lộ trình" bài 6 vẫn mô tả đúng.
- → pm: ô cuối bài 09 trả lời câu trục bằng ví dụ đóng bài; nhờ tester xem K5 bài 09 và K1 ô Pollen (câu chính mở bằng "Pollen").
- Chưa sửa: 06:477 `arrange_layout_mismatch` (q5 axis lệch causal_chain) và hai `image_reuse_target_missing` thuộc bài 01, 02 (K). Nếu pm muốn, tôi đổi q5 bài 06 sang `row`.

### dev pha A (10/12)
(dev, so với HEAD `9f58114`; chỉ lệnh đọc; hai chỗ sửa đã làm: `ids` cho chủ đề này (3 id mới: 01 `float` `39120a0e`, 06 `visit` `35acff7b`, `fruit` `94d5bdec`) và `coal` vào `non-concept-words-en.txt`. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/A9/`.)

**Cảnh báo toàn kho:** xem SK-156 (2 lỗi đều ở Scientist, không có lỗi ở chủ đề này). Chủ đề này: HEAD 34 cảnh báo → còn `md_needs_check` 10 và 4 cảnh báo khác, đều là **nợ do lô làm lộ ra**:
- `image_reuse_target_missing` ×4 trong chủ đề + ×4 ngoài chủ đề (8 mới; HEAD 2 ở chủ đề, nay hết): khoá bị bỏ mà hình khác còn mượn → **designer** (đổi `same_as` / brief), hoặc **K/L** (đổi brief):
  - `explore_store` (03, K bỏ): `03` json `tray.tray_makes` → `learn.explore.explore_store` (mồ côi chết); `06:404` q3_mango; `08:75`, `08:90`... (w2 và `w2.w2_roots` → `taproot` của 01, K bỏ); ngoài chủ đề: *Bảo vệ thiên nhiên* 01 `:89` (w2_food), 04 `:366` (q2_food).
  - `q5_sand` (03, K bỏ): `09:354` q1_sand; ngoài chủ đề: *Ánh sáng, bóng, cầu vồng* 07 `:299` (tray_sand), `:445` (q3_sand).
  - `content/images/discoverer/cay-song-the-nao/la-lam-thuc-an-cho-cay.json`: `tray.tray_makes` → `learn.explore.explore_store`; `cay-moi-tu-canh-tu-cu.json`: `w2` → `explore_store`, `w2.w2_roots` → `taproot` (đều `same_as` chết) → **designer**.
- `arrange_layout_mismatch` ×2 (04 `:502` q5 `picture_bar_chart` vs `spectrum`; 06 `:480` q5 `axis` vs `causal_chain`): nợ HEAD, **K** (04), **L** (06) hoặc pm. Hết: axis (9), lead (2), age_words_en (3), alt_words_en, hint_reveals_answer, fact_numbers, arrange_label/word_long, term_ceiling.
- Do lô gây ra, ngoài chủ đề: **`rubric_term_ceiling` mới ở Discoverer *Bảo vệ thiên nhiên* 02: 3 → 4 (VƯỢT)**: prey, fewer hares, fewer lynx, **wild**. Nguyên nhân: L bỏ `wild`/`wildflower` ở 06, nên `wild` thành từ mới ở bài 02 chủ đề #14. → **L** (hoặc content-editor #14): đổi `wild` ở bài 02 kia thành chữ đã học, hoặc khôi phục `wild`.

**K14 (`terms`, trần 3; mặc định `topic` / `group`):** 01 **3** / 3 (root hair, moss, anchor; HEAD 6) · 02 **3** / 3 (stem, celery, **petals**; HEAD 1) · 03 1 / 1 · 04 2 / 2 · 05 3 / 3 (pollination, pollen, nectar) · 06 **2** / 2 (fewer flowers, fewer visitors; HEAD 3 / 4) · 07 2 / **3** (hook, parachute, mangrove ở `group`) · 08 2 / 2 · 09 2 / 2. Không bài nào > 3 trong chủ đề. Lưu ý: 02 = 3 chứ không phải 1 như K tự đếm, vì `stem` (K đã bỏ khỏi 01) và `petals` (in đậm ở 05) tính ở 02; còn đúng trần, không vượt.

**Học (từ JSON import):** mỗi câu EN trong câu chính ≤ **10** từ, 0 câu > 10 (11 ô là hai câu ngắn, nhiều nhất 13 từ cộng lại: 01 moss, 03 food, 04 nutrients… không phải một câu). Ví dụ ≤ 10 từ, nhưng **K ghi ≤ 8 cho bài 01–04** mà `02` có 2 ví dụ dài hơn (`explore_tall` 10 từ, `explore_tubes` 9). Mọi ô 3 ví dụ. Câu EN dài nhất mọi chỗ ngoài alt/brief: 10.

**`version`:** không khối nào vượt HEAD + 1. Tăng: 01 w1 1→2, q2 1→2; 03 q5 1→2: khớp K. L giữ nguyên mọi `version` (đúng).
**`-id`/`+id`:** `-` 01 `taproot` `a2f6f725`; 06 `nectar` `634c3506`, `wildflower` `1957b8e5`. `+` 01 `float`; 06 `visit`, `fruit`. Khớp K và L. 06 `hive` giữ `id` `47ccc85c` thành `nest` (đúng ghi của L). Thẻ mới q2_leaves, q5_water không có `id`.

**Chữ cấm (`_topic.md` mục "Chữ cấm", bỏ dòng `>`, `image.brief`, `note`):** chỉ `photosynthesis`/`quang hợp` ở khối từ vựng 03 (cho phép). **`bao phấn` ở `05:253` `image.alt.vi`** ("Bông cỏ trổ, bao phấn treo lủng lẳng"): chữ mức hiểu bị cấm → **L** đổi alt. 0 hit: tuyệt chủng, nguy cấp, thuốc, bản đồ, hái, nếm.

**Ghép ý chính (`--key-points`):** 0 `key_point_picture`, không hoà. Ô ghép (gap): 01 [2,3,5] (3,5,4) · 02 [2,3,5] (3,4,5) · 03 [2,3,4] (3,5,2) · 04 [1,3,4] (5,7,4) · **05 [1,2,4]** (3,3,2) · 06 [2,3,4] (4,4,**2**) · 07 [1,2,4] (5,5,5) · 08 [2,3,4] (3,2,3) · 09 [2,3,4] (4,5,4). L đúng: 05 đổi từ [1,2,3] sang **[1,2,4]**; còn lại giữ.
→ **ios-dev, `QuizWaveOneTests.swift`:** dòng 792–799 khớp cho 8 bài; **thiếu dòng cho 05**: thêm `"cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 4],` (grep `hoa-va-su-thu-phan` trong file = 0). Không dòng nào khác cần đổi.

**`images check`:** xem SK-156 (17 file, lệch khung 0, `image_small` 0, `image_reused` 0). **Khoá mồ côi** → **designer**: 01 `q2.q2_petals`, `vocab.taproot` · 03 `learn.explore.explore_store`, `q5.q5_sand` · 06 `vocab.nectar`, `vocab.hive`, `vocab.wildflower`. **Khoá thiếu hình:** 01 `q2.q2_leaves`, `vocab.float` · 03 `q5.q5_water` · 06 `vocab.visit`, `vocab.nest`, `vocab.fruit` (`nest` cần đổi tên khoá `hive` → `nest`; L nói mượn ảnh `explore_nectar`, `explore_fruit`, chưa có trong file chọn ảnh).

### content-editor L vòng 2 (10/12)
- 06 q3: `q3_sugarcane` thay bằng `q3_rice` (đã dạy ở bài 05), `version` 1 thành 2; ảnh mượn `tray_rice`, không hình mới; hint, giải thích đổi theo. → designer: bỏ chỗ dùng `tray_sugar` ở 06.
- 06 ý hai và câu ô Fruit: "Bees carry pollen between flowers, so plants make fruit."
- 09 q3: sửa ở ô Học thay vì đổi lựa chọn. Ô Desert ví dụ một "African aloes store water in juicy leaves", ví dụ ba "wide, shallow roots catch rain fast" (bao báp bỏ; lô hội vẫn là ví dụ châu Phi). [CẦN KIỂM] lô hội, rễ xương rồng: Kew, NPS.
- 09 K3: ví dụ ba ô đầu thành "each plant fits the place where it lives"; "adapted" dời xuống ví dụ ba ô Pond.
- 09 q6: bỏ "carefully", "to use later". → K: sửa `correction` của `desert_plants_need_no_water` trong `_topic.md` thành "Desert plants need water, too. Many hold it in thick stems." (VI: "Cây sa mạc cũng cần nước. Nhiều cây giữ nước trong thân mập.") để khớp `explanation_correct`.
- 05 ví dụ hai ô Pollen và 07 ví dụ ba ô Wind (bỏ dipterocarp) đã sửa. 08 q4 spider plant: chưa sửa, vì đổi thành ngó dâu thì `explore_copy` thành bốn chỗ dùng (vượt ba) → nhờ designer/pm quyết.

### content-editor L vòng 1b (10/12)
1. 06: khôi phục khối `wildflower` (`id` 1957b8e5, extra, chữ HEAD, alt bỏ "wild"); K14 bài 06 dự kiến 2 (pollinator, wildflower), ≤ 3. Khoá ảnh `vocab.wildflower` dùng lại `explore_fewer` → designer: khoá này không còn mồ côi.
2. 05:253 `alt.vi` đổi "bao phấn" thành "túi phấn nhỏ".
3. 09 ô Desert: ví dụ ba thành "African baobabs store water in thick trunks" (7 từ; thay ví dụ gai). [CẦN KIỂM] bao báp, nguồn Kew, Britannica (ghi ở file). Không hình mới, không khối từ vựng mới. Cả chủ đề nay có châu Phi (baobab, welwitschia, lô hội).

### designer (10/12)
(designer, lô 9; chỉ sửa `content/images/**`, `design/illustrations/**` và các dòng `image.*` trong md; không sửa chữ bài.)

**Đã làm**
- `01 q2.q2_leaves`: thẻ giấy cắt vuông, năm chiếc lá xanh trên nền đất sẫm, cùng bộ `q2_hairs`, `q2_seeds` (mã `design/illustrations/cay-song-the-nao/lo9.mjs`, tự vẽ, không AI).
- `01 w3.w3_cloud`: mục riêng, ảnh mây trắng trời xanh "Cumulus congestus clouds (27075262952)", HO JJ, **CC0 1.0**, Wikimedia Commons (chép từ mục đã kiểm của `khung-long/khung-long-la-gi`), crop 5:2. `02 w3.w3_cloud` → `same_as` `w3.w3_cloud` ở `re-hut-nuoc` (hết `q2_cloud` chết).
- `03 q5.q5_water`: ảnh sỏi dưới nước suối trong, "Under the Stream", halseike, **CC BY 2.0**, Openverse/Flickr (`openverse_id` 6bf26447-222b-40e6-a2d1-cc8aad52ae0b), crop 1:1 614 px, bỏ bọt li ti ở góc để khỏi giống thẻ oxygen. `images fetch` kiểm lại ở nguồn OK. Trang Flickr gốc **chưa mở bằng trình duyệt**: ghi cho `cho-duy.md`.
- `03 tray.tray_makes`: thay `same_as explore_store` chết bằng mục riêng (ảnh xoài chín CSIRO, CC BY 3.0, giữ nguyên crop).
- `08 w2` → `same_as tray.tray_makes` (bài 03). `08 w2.w2_roots`: mục riêng ảnh cà rốt (cogdogblog, CC BY 2.0, chép từ `taproot`).
- `01 vocab.float` → `tray.tray_hyacinth`. `06`: `vocab.visit` → `explore_nectar`, `vocab.nest` → `q4.q4_hives`, `vocab.fruit` → `explore_fruit` (đổi `hive` thành `nest`). `vocab.wildflower` giữ nguyên (L khôi phục): không gỡ.

**Đã gỡ khoá:** `01 vocab.taproot`, `q2.q2_petals` (xoá cả jpg, svg); `03 learn.explore.explore_store`, `q5.q5_sand`; `06 vocab.nectar`, `vocab.hive`. Con trỏ chết ngoài lô, sửa ở dòng `image.brief` của md: `06:404` (q3_mango), `08:75`, `08:90` (brief cà rốt chuyển thành `[ảnh]` riêng), *Bảo vệ thiên nhiên* `01:89`, `04:366` → trỏ `tray_makes`; `09:355` và *Ánh sáng, bóng, cầu vồng* `07:299`, `07:445` → trỏ `tray_sand` ở `nuoc-doi-dang/the-ran-long-va-khi`. Ví dụ châu Phi của L không cần hình.

**Kết quả:** `images check` (17 file): 0 lệch khung, 0 `image_small`, 0 `image_reused`. Chênh khoá chữ ↔ file chọn ảnh ở 9 bài: **0 thiếu, 0 mồ côi, 0 `same_as` chết**. `validate` toàn kho: 0 `image_reuse_target_missing` ở chủ đề này và ở các bài ngoài lô đã nêu. Còn 4 cảnh báo cùng mã ở chỗ khác, có từ trước, không do lô này (đều trỏ `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`): *Âm thanh quanh ta* `02:325`, *Ánh sáng* `08:376`, *Sông hồ* `01:410`, `06:330`. Đề nghị pm giao; sửa rẻ bằng cách trỏ brief sang `w3_cloud` của bài 01 ở đây.
- Tệp đã đổi: `content/images/discoverer/cay-song-the-nao/{re-hut-nuoc,nuoc-di-trong-than-cay,la-lam-thuc-an-cho-cay,cay-moi-tu-canh-tu-cu,ong-buom-giup-hoa}.json`.

### tester rubric vòng 1 (10/12)
(tester; chỉ đọc; chấm đủ 03, 04, 06, 09 và bài dựng lại 01; soát K3, K5, K8, K10, chữ cấm, Lamarck, G3, G5 ở 02, 05, 07, 08. Không bắt lại lỗi đã có tên người sửa ở `### dev pha A` / `### content-editor L vòng 1b` (châu Phi, `bao phấn`, `wild`, `plankton`). Dòng = số dòng file bài hiện tại. Không simulator.)

**Bảng chấm**
| Bài | Trượt | Mức | file:dòng · trích | Đề xuất | Người |
| --- | --- | --- | --- | --- | --- |
| 01 (dựng lại nhẹ) | K10, K12 (nhẹ) | nhẹ | `01:483` q3 đáp án đúng "cactus" chưa có trong ô Học (chỉ suy từ "Plants have roots"); `01:437` q2 feedback "Seeds…" ngoài ô; `01:59` hint w1 "Think of the sea. Is a river the same?" gần lộ đáp án. Mọi K nặng đạt: K3 `root hair`, `moss` sau câu tả; K5 ô cuối "No real roots" trả lời `01:143`; K14 = 3; so sánh chổi bông xù (`01:214`) đúng. | Giữ. q3 đổi "cactus" thành "sunflower" (có ở ô `01:198`). | K |
| 02 | (soát) K10 nhẹ | nhẹ | `02:251` "a redwood can be taller than a very tall building" mơ hồ; `02:457` q3_soil lấp chỗ. K3, K5 (ô cuối Tall trees trả lời `02:141`), K8 đạt. Khởi động w1 ↔ 02 ô "Tiny tubes", w2 ↔ Sông hồ 01, w3 ↔ Đá và đất: đúng nguồn. | Giữ. | K |
| 03 | **K5 (biên)**, K10, K12 (nhẹ) | **nặng (sửa 1 dòng)** | `03:142` câu trục "What does a leaf do with sunlight, water and air?" nhưng ô cuối là Oxygen `03:221–237` (chỉ nói thứ lá nhả ra; câu trả lời "làm thức ăn" ở ô 3 `:200`). `03:468` q3 "moonlight… far too dim" ngoài ô. `03:104` hint w3 "what moving air can push or lift" gần lộ "kites". K4 đạt (bếp, bếp lửa `03:212–216`); K3, K8 đạt; K14 = 1. | Đổi câu trục thành "What goes into a leaf, and what comes out?" (khớp Chơi `03:259`, ô cuối trả lời nửa sau). Hint w3 bỏ "lift". Giữ `photosynthesis` extra (đúng Quyết định pm). | K |
| 04 | K11/K10 (nhẹ) | nhẹ | `04:463` q4 xếp "same plants → one in dark → same water → compare": hai bước giữa hoán được ("the same water every day" `04:190`), đáp án mơ hồ nếu app chấm đúng thứ tự. `04:274` Chơi thẻ "Pale and thin" feedback nói "Yellow". `04:385` q2 wrong "seedling" chưa dạy. Thử nghiệm công bằng đúng: q3 một đáp án (đổi ánh sáng), q6 Na đổi hai thứ, q5 ba cột chỉ đổi một yếu tố mỗi cột. K3 `nutrients` sau câu tả đạt; K5 ô cuối Results `04:196` trả lời `04:118`. | Bỏ item q4_water (còn ba bước, thứ tự không hoán được) hoặc đổi chữ "both get the same water **all week**" để nó rõ là bước chạy song song với "compare after a week". Sửa "Yellow" → "Pale". | K |
| 05 (soát) | K2 (nhẹ), K1 (nhẹ) | nhẹ | `05:168` ví dụ 2 "it grows near the middle of the flower" mâu thuẫn câu chính `05:158` "Pollen must reach the middle": bé hỏi "sao phải tới, nó mọc ngay đó?". `05:139` ô đầu là ý chính, không phải nhắc lại. K5 đạt (ô cuối Carrying pollen `05:194` trả lời `05:117`). Ghép ý chính [1,2,4] khớp dev. | Ví dụ 2: "it is made on thin stalks inside the flower". | L |
| 06 | **K10 (q3)**, K2/K13 (nhẹ), K12 | **nặng** | `06:420` q3_sugarcane feedback "Sugarcane is grown from pieces of stem" và `06:395` explanation: kiến thức của bài 08 (chưa học), và không giải thích vì sao **không** nhờ thú thụ phấn (mía thụ phấn bằng gió). `06:438` q4 "Bees, birds and bats" chưa có ở ô Học (chỉ có ở từ vựng). `06:176` ô cuối ý hai "Pollen sticks to them, so plants can make fruit": nguyên nhân sai, dính vào mình ong chưa đủ, phải được mang tới hoa khác. `06:391` hint q3 "a bright, sweet flower": hoa xoài nhỏ, không sặc sỡ. Đạt: giọng không doạ (không "tuyệt chủng/nguy cấp/thuốc/ô nhiễm/ong chết"), hy vọng `06:208` "when flowers grow back, bees return"; G3 (không hái, nếm, chạm); K5 ô cuối "Fewer flowers" `06:192` trả lời `06:116`; K14 = 2. | q3: đổi sugarcane thành "a pine tree" (gió, đã có ở bài 05) hoặc "carrot" tương tự bé biết; hoặc bỏ lựa chọn. Ý hai: "Bees carry pollen from flower to flower, so plants make fruit." Hint q3: "Think which one needs visitors, as the ô Fruit says." | L |
| 07 (soát) | K14/K15 (nhẹ) | nhẹ | `07:169` ví dụ "dipterocarp fruits have two long wings": từ khó cho Discoverer, TTS dễ lỗi. K3, K5 (ô cuối By animals `07:192`), K8 đạt; w1/w2 đúng nguồn 06, 02. | Đổi "ironwood fruits" hoặc "some rainforest tree fruits". | L |
| 08 (soát) | K10 (nhẹ) | nhẹ | `08:440` q4 đáp án đúng "spider plant babies" chưa dạy (khái niệm đã dạy qua ngó dâu `08:199`); `08:461` "rotting leaves" ngoài ô. K3 `cutting`, `tuber`, K5 (ô cuối Just like the parent `08:193`) đạt. | Đổi thẻ đúng thành "strawberry runner" (có ở ô). | L |
| 09 | **K10 (q3)**, **K3**, K2 (nhẹ), Lamarck (nhẹ) | **nặng** | `09:428,437` q3 đáp án đúng "thick, juicy leaves" và **"wide roots just under the sand"** (`09:420`, `09:422` "Wide roots catch rain fast"): ô Desert `09:153–172` nói thân dày, gai, bao báp; không nói lá mọng hay rễ rộng (lá mọng chỉ ở ví dụ từ vựng `09:619`). `09:149` ví dụ ô 1 "each plant is **adapted** to where it lives": thuật ngữ xuất hiện trước mọi ca (xương rồng, ngập mặn, súng) nên không có phần tả trước (K3). `09:210` ví dụ 3 ô cuối "so each hard place has plants that fit it" là kết luận, không minh hoạ súng (K2); chấp nhận được cho K5. `09:580,582` "They store it **carefully**", "stores rain **to use later**": ngụ ý cây có chủ đích (luật không Lamarck). `09:397` q2 "hooks… on burrs" từ bài 07; `09:475` hint "Roots drink first" ngoài ô; Chơi `09:261–300` rice, sunflower, pondweed ngoài ô (nhẹ). K5, K1 đạt. | q3 đúng đổi thành "a thick stem that holds water" + "thin spines instead of wide leaves" (đều có ở ô Desert). `09:149` → "each plant fits where it lives"; dời "adapted" xuống ví dụ 3 ô Pond. Giải thích q6: "A cactus holds rain in its stem for dry days." | L |

**Kết luận từng bài:** ĐẠT (nhẹ): 01, 02, 04, 05, 07, 08. CẦN SỬA (có lỗi nặng): 03 (K5 biên, 1 dòng), 06 (K10 q3), 09 (K10 q3, K3).
**SK-157: KHÔNG ĐẠT vòng 1.** Mỗi lỗi nặng sửa gọn trong một câu hỏi hoặc một dòng ví dụ.

**`arrange_layout_mismatch`**
- `04` q5 (`picture_bar_chart` vs `thinking_tool: spectrum`, `04:502`): **không lệch thật.** Chơi (`04:231`) đã là trục ít → nhiều ánh sáng đúng `spectrum`; q5 là đọc kết quả ba cột (tối, thiếu nước, đủ cả), đúng với ô Results. Ghi nợ A5, không sửa.
- `06` q5 (`axis` vs `causal_chain`, `06:480`): **lệch nhãn, không lệch ý.** Chơi là chuỗi "ít hoa → ít khách → ít quả" (row), q5 xếp nơi theo số ong (trục). Bé không bị hiểu sai; nợ A5. Nếu muốn xanh cảnh báo thì đổi `thinking_tool` bài 06 sang hình khớp cả hai, đừng đổi q5.

**Hai câu Khởi động bài 03 (K nhờ soát)**
- w2 (`03:75`) "Some plankton use sunlight to make food, like plants." ↔ Đại dương 08 ô "Two kinds" (`08-sinh-vat-phu-du.md:197`: "Some are like tiny plants, using sunlight for food"): **khớp đúng**; hint "the two kinds of plankton" khớp nhãn ô.
- w3 (`03:98`) "We cannot see air. Which one shows it is there?" (kites) ↔ Nước đổi dạng 02 ô "Signs of air" (`02-khong-khi-o-quanh-ta.md:203–212`: "a kite flies on moving air"): **khớp đúng**. Nhẹ: hint `03:104` "what moving air can push or lift" gần lộ "kites".
- w1 (`03:46`) đúng ô "Tiny tubes" bài 02.

**Luật riêng**
- **Chữ cấm** (grep bỏ dòng `>`, `image.brief`, `note`): xylem, phloem, chlorophyll, stomata, transpiration, carbon dioxide, glucose, cell, anther, stigma, ovary, dispersal, natural selection, pesticide, pollution, endangered, extinct, climate change, map/bản đồ, nếm, hái, thuốc, bao phấn, nhụy, nhị, tế bào: **0 hit**. `photosynthesis` / `quang hợp` chỉ ở từ vựng `extra` `03:635–641` (đúng luật).
- **Lamarck:** "tried/wanted/muốn/cố gắng/chọn lọc" gắn cây: 0. Chỉ có `09:580,582` ("carefully", "to use later"): nhẹ, nêu ở bảng.
- **G3:** không rủ ăn, nếm, hái; "Do not touch!" ở `09:372` là gợi ý "chỉ ngắm", đạt. 02 kể thí nghiệm cần tây "was sliced" thể bị động, không bảo bé cắt.
- **Bài 06 không doạ:** đạt (xem dòng 06).
- **G5 / châu lục (bảng ví dụ):**
| Bài | Ví dụ (tạm theo châu lục) |
| --- | --- |
| 01 | Á: lúa, sen, đa · Âu: bồ công anh, rêu · Bắc Mỹ: hướng dương · Nam Mỹ: lục bình |
| 02 | Á: tre · Bắc Mỹ: gỗ đỏ, hướng dương · Úc: bạch đàn · Âu: cần tây |
| 03 | Á: chuối, sen · Nam Mỹ: súng khổng lồ (thẻ) · rong (khắp nơi). Ô "Catching light" `03:195` chỉ có chuối, sen (nhiệt đới Á): nên thêm một cây nơi khác (G5, nhẹ). |
| 04 | Mỹ: đậu, hướng dương (ít tên cây; không có ô nào chỉ cây Việt Nam) |
| 05 | Á: dâm bụt, sen, lúa, titan arum (Su-ma-tra) · Mỹ: ngô, hướng dương · Âu: bạch dương |
| 06 | Á: xoài, mía · Mỹ: bí, chim ruồi, táo, ngô · Âu: ong mật |
| 07 | Bắc Mỹ/Á: phong · Á: dipterocarp, sen · vùng nhiệt đới: dừa, gòn · Âu/Bắc Mỹ: sồi (acorns) · Địa Trung Hải: dưa phun hạt |
| 08 | Á: rau muống, chuối · Âu: húng, bạc hà, liễu · Mỹ: khoai tây, khoai lang, hướng dương · châu Phi: cây nhện (Nam Phi), cây trường sinh (Madagascar, thẻ) |
| 09 | Bắc Mỹ: xương rồng sa-gu-a-rô · **châu Phi: bao báp, welwitschia** (nay có) · Á: lúa, sen, đước · hướng dương |
Cả chủ đề: **≥ 5 châu lục** (Á, Âu, Bắc Mỹ, Nam Mỹ, Phi, Úc). 0 ô, thẻ, câu chỉ có cây Việt Nam.

**Chưa kiểm:** TTS/ASR VI, fit, simulator, bảng `terms` sau sửa (không thuộc lượt này).

### designer vòng 2 (10/12)
- `06 q3.q3_rice`: `same_as tray_rice` đúng đích nhưng ảnh vuông lệch khung 5:2. Đổi thành mục riêng (bông lúa trổ hoa, katorisi, CC BY 2.5, Commons, crop 5:2, 1024×546). Gỡ `q3.q3_sugarcane`.
- `09` ô Học: ví dụ đổi sang lô hội và rễ nông là chữ `examples`; ảnh `explore_cactus` (sa-gu-a-rô) vẫn khớp câu và `fact`, không sửa.
- `images check` hai chủ đề: 0 lệch khung, 0 `image_small`, 0 `image_reused`; 0 thiếu, 0 mồ côi, 0 `same_as` chết. `validate` toàn kho: 0 lỗi, 0 cảnh báo `image_reuse_target_missing` ở chủ đề này (còn 4 cũ ngoài lô về `q2_cloud`).

### tester rubric vòng 2 (10/12)
(tester; chỉ đọc, không sửa `content/`; chấm lại 03, 06, 09; đọc lướt 01, 02, 04, 05, 07, 08. Dòng = số dòng file bài hiện tại. Không simulator; TTS/ASR chưa kiểm.)

| Bài | Kết quả | file:dòng · trích | Đề xuất |
| --- | --- | --- | --- |
| 01 | ĐẠT (nhẹ, phiên chính nhận) | q3 "cactus" chưa có ở ô Học (cần hình) | Giữ |
| 02 | ĐẠT | không đổi | Giữ |
| 03 | ĐẠT | `03:142` câu trục "What goes into a leaf, and what comes out?": ô 3 (`:204` vào, làm đường) + ô cuối Oxygen (`:225`, ra) trả lời đủ; Chơi "Leaf uses/Leaf makes" khớp (K5 xong). Hint w3 `03:104` "what moving air can push" hết "lift". Nhẹ: q3 moonlight "far too dim" (`~03:468`) ngoài ô, giữ | Giữ |
| 04 | ĐẠT | thẻ q4_water "…all week", Chơi "Pale": đã sửa; thí nghiệm công bằng đúng | Giữ |
| 05 | ĐẠT | `05:168` ví dụ 2 "it is made on thin stalks inside the flower" hết mâu thuẫn; ô Wind ví dụ 1 "corn, rice and grasses" (`05:185`) làm nền q3 bài 06 | Giữ |
| 06 | ĐẠT | `06:176` ô Fruit "Bees carry pollen between flowers, so plants make fruit." nguyên nhân đúng. q3 nay mango/corn/rice (`06:397-427`): đúng khoa học (xoài nhờ ruồi, ong; ngô, lúa nhờ gió), một đáp án, rice đã dạy bài 05 (K10 xong), hint "which fruit needs visitors" khớp ô Fruit ví dụ 1. Nhẹ: q4 `06:439` "Bees, birds and bats" chỉ có từ vựng, ô Học chưa nêu chim, dơi | Giữ; ảnh `tray_rice` mượn, designer bỏ `tray_sugar` |
| 07 | ĐẠT | `07:169` "some rainforest tree fruits have long wings": hết dipterocarp; K3, K5 giữ | Giữ |
| 08 | ĐẠT (nhẹ, phiên chính nhận) | q4 spider plant `~08:440` chưa dạy; ghi nợ | Giữ |
| 09 | ĐẠT | `09:149` ví dụ 3 ô 1 "each plant fits the place where it lives": hết "adapted" trước ca; "adapted" đầu tiên ở `09:210` sau mô tả xương rồng, mangrove, súng (K3 xong). q3 `09:157-169` ô Desert nay có ví dụ "aloes store water in juicy leaves" và "wide, shallow roots catch rain fast": hai đáp án đúng có trong ô Học (K10 xong), đúng khoa học; ví dụ 2 "thin spines lose less water" đúng. q6: hết "carefully", "to use later", giải thích "A cactus holds rain in its stem" (hết Lamarck). `_topic.md:114` correction khớp q6 | Giữ |

Chữ cấm, Lamarck, G3, G5 (vẫn đủ 5 châu lục, lô hội châu Phi): không thêm lỗi.

**Kết luận SK-157: ĐẠT vòng 2.** Nợ nhẹ: 01 q3 cactus, 08 q4 spider plant (cần hình), `_topic.md` `arrange_layout_mismatch` bài 04/06 (nợ A5).

### dev pha A2 (10/12; Discoverer #11; chỉ lệnh đọc + `ids`; chưa `tts`, chưa `build`, không đụng `apps/ios`; HEAD `9f58114`)
(dev) `ids`: 0 id mới. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/A10/`. Phần toàn kho, ký tự, `images check` dùng chung với SK-156 (cùng lần chạy).
**1. `validate` toàn kho: 0 lỗi, 625 cảnh báo (HEAD 683).** Chủ đề này (không tính `_topic`): HEAD 33 → **11**: `md_needs_check` 9 và `arrange_layout_mismatch` 2 (`04:502` picture_bar_chart vs spectrum; `06:481` axis vs causal_chain), **cả hai có từ HEAD**. Hết: axis (9), lead (2), age_words_en (3), alt_words_en, hint_reveals_answer, fact_numbers, arrange_label/word_long, term_ceiling, `image_reuse_target_missing` (2). **Do lô sinh ra trong chủ đề: 0.** **Ngoài lô mới phát sinh: 1, VẪN CÒN:** `rubric_term_ceiling` *Bảo vệ thiên nhiên* 02 (xem 2). `image_reuse_target_missing` còn 4 chỗ nhưng **đều có từ HEAD**, đều trỏ `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (*Âm thanh* 02:325, *Ánh sáng* 08:376, *Sông hồ* 01:410 và 06:330); các chỗ lô này gây ra (`explore_store`, `q5_sand`) đã hết.
**2. K14 máy (`terms`, trần 3; `topic` / `group`):** 01 **3** / 3 (root hair, moss, anchor; HEAD 6) · 02 **3** / 3 (stem, celery, petals; HEAD 1) · 03 1 / 1 (photosynthesis) · 04 2 / 2 · 05 3 / 3 · 06 **3** / 3 (fewer flowers, fewer visitors, wildflower; HEAD 3 / 4) · 07 2 / **3** (hook, parachute, mangrove ở `group`) · 08 2 / 2 · 09 2 / 2. Không bài nào > 3. `photosynthesis` 03: K14 máy 1, **giữ** (đúng điều kiện pm 10/12; *Đại dương* hẹn "quang hợp ở #11 bài 3" vẫn đúng).
- **`Bảo vệ thiên nhiên` 02: CHƯA về ≤ 3, vẫn 4** (prey, fewer hares, fewer lynx, **wild** tại `02:421` nhãn "More wild flowers grow"). Khôi phục khối `wildflower` ở *Cây sống* 06 **không** giúp: máy so gốc từ, `wildflower` ≠ `wild`. HEAD đạt 3 vì 06 có câu "Fewer wild flowers and nesting places…" in thành chữ rời `wild`. → **L** (hoặc content-editor #14, hoặc pm): hoặc đổi nhãn `02:421` thành "More flowers grow" (nhãn thẻ, không mất ý), hoặc đưa "wild flowers" vào ví dụ khối `wildflower` ở 06 (câu rời, không in đậm), hoặc pm nhận `wild` là từ thường.
- **Mọi bài ngoài lô K14 đổi so HEAD** (cả hai chế độ, quét 228 bài): chỉ *Bảo vệ thiên nhiên* 02 (3 → 4). Thêm ở `group` (hai bài Scientist, do khối ôn `coral`/`habitat` ở SK-156 04): `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5; xem SK-156 mục 2.
**3. Câu dài nhất (EN, mọi chỗ ngoài alt/brief; từ gạch nối là một):** **10** ở cả 9 bài; 0 câu > 10.
**4. `version` / `id`:** không khối nào vượt HEAD + 1. Tăng: 01 w1, q2; 03 q5; 06 q3 (L vòng 2, `q3_sugarcane` → `q3_rice`): lý do đều đã ghi. `-id`: 01 `taproot` `a2f6f725`; 06 `nectar` `634c3506`; (`wildflower` `1957b8e5` khôi phục, **không còn bị bỏ**). `+id`: 01 `float` `39120a0e`; 06 `visit` `35acff7b`, `fruit` `94d5bdec`. 06 `hive` `47ccc85c` giữ id, đổi thành `nest`. Khớp ghi chú K và L.
**5. Chữ cấm (`_topic.md` "Chữ cấm", chữ bé đọc, nghe):** `bao phấn` 0 (alt đã đổi "túi phấn nhỏ"), `carbon dioxide`, `cell`, `tế bào`, `pollution`, `endangered`, `extinct`, `map`, `bản đồ`, `thuốc`, `nếm`, `hái`: 0. `photosynthesis`/`quang hợp`: chỉ khối từ vựng 03 (cho phép). "eat" chỉ nói về con vật/sâu bướm/chim. **Lamarck:** "carefully", "to use later", "tries", "wants to", "decides", "on purpose": 0 hit. Duy nhất "You want to test light" (`04` prompt, ngôi bé, không phải cây). `wild`: 0 ở bài lô này (xem 2). Ghi chú `_topic.md` `desert_plants_need_no_water` (L nhờ K sửa): chưa kiểm ở bản này.
**6. Ghép ý chính (ô; gap thấp nhất):** 01 [2,3,5] (3,5,4) · 02 [2,3,5] (3,4,5) · 03 [2,3,4] (3,5,**2**) · 04 [1,3,4] (5,7,4) · **05 [1,2,4]** (3,3,**2**) · 06 [2,3,4] (4,6,**2**) · 07 [1,2,4] (5,5,5) · 08 [2,3,4] (3,**2**,3) · 09 [2,3,4] (4,5,4). 0 `key_point_picture`, không hoà. **Gap thấp nhất 2** (03 ý 3, 05 ý 3, 06 ý 3, 08 ý 2).
→ **ios-dev, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`:** dòng 792–799 đang có 8 bài và **khớp đủ** (08 `[2,3,4]`, 09 `[2,3,4]`, 07 `[1,2,4]`, 03 `[2,3,4]`, 02 `[2,3,5]`, 06 `[2,3,4]`, 01 `[2,3,5]`, 04 `[1,3,4]`). **Thiếu duy nhất bài 05:** thêm `"cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 4],` (trong khối 792–799, theo thứ tự chữ cái đứng sau `"cay-song-the-nao/hat-di-xa"` dòng 794). Không dòng nào khác đổi. `KeyPointPicturesTests`: cùng bảng.
**7. `images check`:** xem SK-156 (17 file: lệch khung 0, `image_small` 0, `image_reused` 0). Khoá chữ ↔ file chọn ảnh: **0 thiếu, 0 mồ côi** cả 9 bài (42/40/42/38/42/37/43/38/42 khoá).
**Cần làm:** (a) **L / content-editor #14 / pm**: `wild` ở *Bảo vệ thiên nhiên* 02 (K14 4 > 3), chọn một trong ba hướng ở mục 2. (b) **ios-dev**: thêm dòng bài 05 (mục 6). (c) Còn lại: không có lỗi cho dev.

### phiên chính sau dev pha A2 (10/12)
- Tester rubric vòng 2 ĐẠT cả hai ticket (bảng ở `### tester rubric vòng 2 (10/12)`).
- Quyết định:
  - `wild` thêm vào `tools/content-cli/data/non-concept-words-en.txt`. Lý do: tính từ đời thường "hoang dã", không gọi tên khái niệm (cùng kiểu `coal`). *Bảo vệ thiên nhiên* 02 về K14 3, đúng trần.
  - Nhận khối ôn `coral`, `habitat` (Scientist 04) và `sea_level`, `ice_age` (03). Chế độ mặc định không đổi bài nào ngoài lô. Chỉ ở `--unbold group`: `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5. Ghi nợ A5 cùng nợ `drought` lô 8, soát khi viết lại các chủ đề đó.
  - Scientist 01 đoạn 2 VI 248 → 244 (bỏ chữ "một"), phiên chính sửa.
  - "fluffy" ở Scientist 06 `explanation_wrong` q4: tester nhận, vì chữ này hiện sau khi trả lời, giữ nguyên.
- Chỉ **dev pha A3** được chạy `run-vi.sh` (bài học lô 8). Phiên chính không khởi động TTS.

### ios-dev 10/12 (test lô 9)
(ios-dev 10/12; chi tiết, lệnh tester ở SK-156 mục cùng tên.) Chỉ sửa code `apps/ios`, chưa build, chưa simulator. `kp.mjs` lô 8 trên md: 9 bài khớp dev A2. `QuizWaveOneTests.swift` thêm `"cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 4]` (8 dòng khác giữ). `SK117DiscovererPlayUITests`: mới `testPlantsLesson6RowToReward` (bài 06 tới Thưởng, Tổng kết đối chiếu gói) và `testEveryPlantsLessonOpensItsPlay` (mở Chơi 9 bài). `SK095PlantsUITests`, `ContentPackTests` (9 bài), `InfoPlistTests` (`plant_life`): đúng như cũ, không sửa. Grep khoá đổi (`taproot`, `q2_petals`, `explore_store`, `q5_sand`, `nectar`, `hive`, `q3_sugarcane`): 0 chỗ gắn. `TEST_RUNNER_SK116_TOPICS=climate-change-and-sustainability-non-statutory,what-plants-do-and-what-they-need`.

### dev pha A3 + TTS + build (10/12)
- Người chạy: dev pha A3 (phiên con của phiên chính), HEAD `9f58114`, số liệu và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/L9run/`. Không commit, không publish thật, không sửa `content/*.md`, không đụng `apps/ios`.
- **A3 chặn: đạt.** `ids` 0 id mới. `validate content --min-app-version 0.4.0 --key-points`: 0 lỗi, 624 cảnh báo toàn kho. Cảnh báo ở hai chủ đề lô 9 còn lại là nợ HEAD, không do lô: `md_needs_check` (mọi bài), Scientist 07 `experiment_material_count` (5 món), Scientist 08 `:224` `rubric_lead_sentence`, Discoverer 04 `:502` và 06 `:481` `arrange_layout_mismatch` (pm ghi nợ A5). `terms`: Scientist tối đa 4/4 (01, 03, 06 = 4), Discoverer tối đa 3/3, cả `--unbold topic` và `group`; cả hai chế độ cùng số. *Bảo vệ thiên nhiên* 02 K14 về 3 sau `wild`; 01, 04, 06 của chủ đề đó vượt trần có từ trước lô (chỉ đổi dòng `image.brief`). Ký tự đoạn Scientist: lớn nhất VI 244 (01 p2), 241 (03 p1), 240 (01 p5), 238 (02 p2); EN các đoạn đó 216, 231, 228, 218 (đều ≤ 235 khi VI ≥ 235). Discoverer: không đoạn nào > 235. `version` khối ≤ HEAD + 1: 0 vi phạm (Scientist 01:1, 02:2, 03:2, 04:1, 05:1; Discoverer 01:2, 03:1, 06:1 khối tăng).
- `pgrep xcodebuild` rỗng trước TTS và trước build. Swap: đầu lượt used 13 828 MB / free 1 531 MB; sau VI used 12 508 MB / free 804 MB (total 13 312 MB).
- `run-vi.sh` chỉ một bản, do dev pha A3 khởi động lúc 06:19:05 (`pgrep -f run-vi.sh` rỗng trước đó); `nohup … & disown`, tiến độ `L9run/progress.txt`, kết thúc `VIDONE` lúc 08:25:42, không `FAIL`.
- `import` exit 0 · `images fetch` exit 0 (hai chủ đề).
- `tools/content-cli/tts-vi/variants.json`: +1 846 dòng, 0 dòng xoá (135 823 → 137 669). `tools/content-cli/data/non-concept-words-en.txt` +2 dòng (do phiên chính, không phải build).
- Build toàn kho (273 file JSON, `--min-app-version 0.4.0 --require-lang en,vi`): gói phẳng `content_version` **5d6310d0fd43**; gói tách **66e95ee210cd**. Ảnh 5 641 (`CHECK_PACK_IMAGE_COUNT`). Exit code: `build` phẳng 0 · `build --split` 0 · `publish --dry-run` 0 · `check-pack` phẳng 0 · `check-pack` remote 0 · `check-bundle` 0. Không publish thật.
- Clip EN: 80 mới / 918 dùng lại (998 duy nhất). Clip VI: 74 mới / 914 dùng lại (988 duy nhất). Thời gian VI: 745 s (xong 08:25:29).
- Cờ ASR clip VI mới: **7 `asr`**, 0 `long_pause` (chữ đầy đủ trong `content/.audio/report-cay-song-the-nao-01_02_03_04_05_06_07_08_09-vi.json`; `L9run/flags.txt`): 01 ×1 (`warmup/1/prompt` "Nước mưa đọng trên mặt đất…") · 02 ×2 (`learn/0/groups/2/examples/1` "ống hút rất mảnh", `quiz/4/hint`) · 03 ×1 (`quiz/4/sentence` "bọt … nhỏ li ti") · 06 ×3 (`key_points/1`, `key_points/2`, `learn/0/groups/3/examples/2`). Cần tai người nghe lại.
- Mã gói chủ đề (phẳng và tách giống nhau): `cay-song-the-nao` pack.json 607,3 KB · version **99cfdc22a9f6**.

### tester lượt simulator (10/12)
(tester 10/12; một lượt chung SK-156 + SK-157; iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không máy khác; không sửa code, không commit.)

- **Kết luận phần test iOS: ĐẠT.** 0 hỏng, 0 chập chờn, không chạy lại lần nào.
- **Lệnh:** đúng như mục `ios-dev 10/12 (test lô 9)`, từ `apps/ios`: `xcodebuild build-for-testing` (log `apps/ios/build/sk156-157-build.log`, `** TEST BUILD SUCCEEDED **`, exit 0, 16 s, 3 file test của ios-dev biên dịch sạch) rồi `TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK116_TOPICS=climate-change-and-sustainability-non-statutory,what-plants-do-and-what-they-need xcodebuild test-without-building ...` đủ 26 `-only-testing`. Trước chạy `pgrep` rỗng (không xcodebuild/content-cli/run-vi). Simulator đã boot sẵn (phiên chính hạ âm lượng); sau lượt đã `xcrun simctl shutdown 3E0435D8-...` (trạng thái Shutdown).
- **Swap (free / total 13 312 MB):** trước build 1 457 MB; trước test 1 146 MB; sau test 1 722 MB. Đều ≥ 0,5 GB.
- **Thời lượng:** test 09:26:28 → 09:50:49, `Testing started completed` 1 453,6 s (≈ 24 phút 14 s; ước 35 phút). Kết thúc `** TEST EXECUTE SUCCEEDED **`.
- **Log:** `apps/ios/build/sk156-157.log` · xcresult `apps/ios/build/sk156-157.xcresult`.

| Lớp | Chạy | Đạt | Hỏng | Ghi chú |
| --- | --- | --- | --- | --- |
| LessonPlayerTests (9 suite: KeyPointPictures, Recap, SeededOrder, OrderLock, PlayPack, WordFitLayout, PackVoice, ArrangeFit, ArrangePack) | 43 | 43 | 0 | `KeyPointPicturesTests` 0,45 s: bảng `table` mới có `hoa-va-su-thu-phan` khớp reference-engine |
| ContentKitTests (ContentPack, LessonCovers, JourneySegment) | 29 | 29 | 0 | ContentPackTests 51,7 s (9 và 8 bài, gói phẳng) |
| ContentModelTests (Syllabus) | 6 | 6 | 0 | |
| ScienceKidsTests (OnboardingModel, AppModel, BundledContent, ContentText, Art, InfoPlist, MaterialIcon) | 50 | 50 | 0 | InfoPlistTests: bộ thẻ `green_planet`, `plant_life` đạt |
| UI: SK095PlantsUITests | 3 | 3 | 0 | bài 1 rổ 98 s, bài 9 bảng 95 s, mở 9 bài 27 s |
| UI: SK110ScientistTopic9UITests | 5 | 5 | 0 | 632 s; gồm `testLesson2RewrittenToReward` (mới) và `testEveryParagraphWithVIFits` (mới, 40 đoạn, 281 s) |
| UI: SK116ArrangeLabelsUITests (`testEveryScientistBoard` 8 bảng 241 s; `testEveryDiscovererBoard` 5 bảng 134 s) | 2 | 2 | 0 | |
| UI: SK117DiscovererPlayUITests (`testPlantsLesson6RowToReward` 92 s; `testEveryPlantsLessonOpensItsPlay` 45 s) | 2 | 2 | 0 | |
| **Tổng** | **140** (128 unit + 12 UI) | **140** | **0** | |

- **Test hỏng:** không có. Không có lỗi nội dung, lỗi test, hay lỗi môi trường để chuyển ai.
- **Chưa kiểm (ngoài phạm vi lượt):** máy khác iPhone 16, iPad, VoiceOver; nghe thử clip VI mới (cờ ASR chờ Duy, `cho-duy.md` mục 8).

**Tiêu chí nghiệm thu phần test iOS đã kiểm (không tự tick, để pm):**
- Test iOS xanh: `KeyPointPicturesTests` (kể cả dòng mới `cay-song-the-nao/hoa-va-su-thu-phan`), `SK117DiscovererPlayUITests` (Chơi 9 bài mở được: `testEveryPlantsLessonOpensItsPlay`), `ContentPackTests`, `InfoPlistTests` (`plant_life`), `SK095PlantsUITests` (3), cùng `SK116` bảng Discoverer.
- Chơi trọn một bài trên iPhone 16 tắt tiếng: bài 06 `testPlantsLesson6RowToReward` (4 ô Học, bảng 5 chỗ, q5 sắp xếp, Tổng kết đối chiếu gói không `nectar`, không `hive`) đạt.
- Swap ≥ 0,5 GB, không phát sinh nợ.
- Gói test: `5d6310d0fd43` (phẳng) / `66e95ee210cd` (tách); các tiêu chí rubric, máy kiểm, ảnh, TTS, build, commit không thuộc lượt này.

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 14 tiêu chí: **12/14 tick**. Chưa tick: ô `run-vi.sh` (cùng khoảng trống như SK-156) và ô commit (phiên chính tick sau khi commit `ea57788`). Trạng thái `done` theo lệnh phiên chính.

**Đối chiếu dòng đỏ lần đầu (dev A → A2 → A3)**
| Lần đầu ở | `file:dòng` · mã | Người sửa | Kết quả chạy lại |
| --- | --- | --- | --- |
| dev A | `image_reuse_target_missing` ×8: `explore_store` (03 `tray_makes`, `06:404`, `08:75`, `08:90`, *Bảo vệ thiên nhiên* `01:89`, `04:366`), `q5_sand` (`09:354`, *Ánh sáng* `07:299`, `07:445`) | designer: mục riêng hoặc trỏ `tray_makes`, `tray_sand` | designer, A2: 0 ở chủ đề và các chỗ đã nêu |
| dev A | `05:253` alt VI "bao phấn" (chữ cấm) | L vòng 1b: "túi phấn nhỏ" | A2: 0 |
| dev A | ngoài lô *Bảo vệ thiên nhiên* 02 K14 3 → 4 (`wild`) | L khôi phục `wildflower` (không đủ), phiên chính thêm `wild` vào `non-concept-words-en.txt` | A2 còn 4; A3: 3 |
| dev A | khoá thiếu hình `q2_leaves`, `float`, `q5_water`, `visit`, `nest`, `fruit`; khoá mồ côi `q2_petals`, `taproot`, `explore_store`, `q5_sand`, `nectar`, `hive` | designer | A2, A3: 0 thiếu, 0 mồ côi |
| dev A | ghép ý chính 05 đổi sang [1, 2, 4], `QuizWaveOneTests.swift` thiếu dòng | ios-dev thêm dòng | test 10/12 xanh |
| dev A | `arrange_layout_mismatch` `04:502`, `06:481` | không sửa: có từ HEAD, tester xác nhận không lệch ý | nợ A5 |
| A2 | 4 `image_reuse_target_missing` trỏ `q2_cloud` (*Âm thanh* `02:325`, *Ánh sáng* `08:376`, *Sông hồ* `01:410`, `06:330`) | không do lô (có từ HEAD) | nợ A5; hai chỗ đầu giao SK-158, SK-159 |

**Nợ mới (ghi `autopilot.md` A5)**
- Lỗi nhẹ phiên chính đã nhận, cần hình mới mới sửa được: 01 q3 "cactus" chưa có trong ô Học (đổi "sunflower"); 08 q4 "spider plant babies" chưa dạy (đổi "strawberry runner" thì `explore_copy` thành bốn chỗ dùng); 06 q4 "Bees, birds and bats" chỉ có ở từ vựng; 03 q3 "moonlight" ngoài ô; 02 câu gỗ đỏ "taller than a very tall building" mơ hồ, `q3_soil` lấp chỗ.
- G5 nhẹ: ô "Catching light" `03:195` chỉ có chuối, sen; thêm một cây nơi khác khi sửa lần tới.
- Ghép ý chính gap 2 ở 03 ý 3, 05 ý 3, 06 ý 3, 08 ý 2 (không hoà).

**`[CẦN KIỂM]` mới của lô** (so bản chép HEAD `L9run/head/`; 104 → 109 lần cờ cả chủ đề):
- `01` lông hút "như chổi bông xù" (`01:220`).
- **`02` ống nhỏ trong thân "như ống hút rất mảnh"** (`02:217`). Rủi ro: bé nghĩ cây "hút" như người hút ống hút (thật ra lá bay hơi nước kéo nước lên).
- `02` bạch đàn núi ở Úc cao hơn 100 m (chưa mở nguồn); gỗ đỏ khoảng 115 m "cao hơn toà nhà rất cao" (`02:258`, NPS).
- **`03` lá như gian bếp, ánh nắng như bếp lửa, nước và không khí "trộn thành đường"** (`03:218`). Rủi ro: bé nghĩ lá được nấu bằng lửa, hay lá nóng lên mới làm được thức ăn.
- `03` `fact`: rong nhả bọt nhanh hơn khi sáng hơn.
- `06` `fact`: bướm cảm nhận vị ngọt bằng chân (Smithsonian, `06:161`).
- `08` `fact`: "many new potatoes" (bỏ số; UMN Extension, CIP: một cây khoảng 5–20 củ, `08:181`).
- `09` lô hội (châu Phi) trữ nước trong lá mọng; rễ xương rồng nông, toả rộng (`09:171`; Kew, NPS).
