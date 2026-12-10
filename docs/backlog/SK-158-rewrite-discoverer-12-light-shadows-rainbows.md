# SK-158 · Lô D10 Discoverer: viết lại #12 *Ánh sáng, bóng và cầu vồng* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu 13/14 ô; commit `63cbedc`) · Ngày: 2026-12-10 · Phụ trách: content-editor (M: bài 01–04 + phần chung `_topic.md`; N: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1).
- `content/discoverer/anh-sang-bong-va-cau-vong/_topic.md`: Câu hỏi lớn, Misconceptions, Lộ trình, Bảng map bài → lesson Oak, Kế hoạch tám bài, Luật chung, **Tên gọi thống nhất**, Ranh giới, **Chữ cấm trong chữ bé nghe**, **An toàn (G3)**, Quy ước hình, Khởi động, Đáp án Đúng/Sai, `multi_choice`, Thẻ thưởng (`light_colour`), Còn mở.
- Oak unit Y3 *Introduction to light and shadows* (`introduction-to-light-and-shadows`): đối chiếu `syllabus.md` mục 4 (#12, 8 bài) và `content/syllabus.json`.
- `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8.
- `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer). Chủ đề này không có bài trong bản rà mẫu.
- SK-157, SK-155 (lô D9, D8: luật soạn, quyết định K14, `version`, bài học về dòng đỏ và `run-vi.sh`); SK-096 (soạn gốc chủ đề); SK-150 (máy đếm K14).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 8 bài *Ánh sáng, bóng và cầu vồng* là hiểu. Mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, nói ý trước rồi mới đặt tên.

Các ý khó thấy cần có so sánh đời thường đúng khoa học:
- phải có ánh sáng hắt từ vật vào mắt thì mới thấy; tối đen thì không ai thấy;
- nguồn sáng tự phát sáng; vật lấp lánh chỉ hắt lại ánh sáng;
- ánh sáng đi thẳng, không rẽ qua góc;
- trong suốt, trong mờ, chắn sáng;
- bóng là chỗ ánh sáng bị chắn, có đường viền của vật; gần nguồn sáng thì bóng to;
- Mặt Trời thấp thì bóng dài, cao thì bóng ngắn, bóng ngả ngược phía Mặt Trời;
- mặt nhẵn, lặng cho hình phản chiếu rõ; mặt gợn làm hình vỡ;
- ánh nắng là hỗn hợp nhiều màu; giọt mưa tách màu thành cầu vồng.

Gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Danh sách bài (8; thứ tự học)

| Bài | File | EN · VI | Oak (`syllabus.json`) | Người |
| --- | --- | --- | --- | --- |
| 01 | `01-can-anh-sang-de-nhin-thay` | We need light to see · Cần ánh sáng để nhìn thấy | `light-and-seeing` | M |
| 02 | `02-nguon-sang-trong-tu-nhien` | Natural light sources · Nguồn sáng trong tự nhiên | `light-sources` | M |
| 03 | `03-anh-sang-di-theo-duong-thang` | Light travels in straight lines · Ánh sáng đi theo đường thẳng | (mở rộng) | M |
| 04 | `04-vat-nao-cho-anh-sang-di-qua` | What lets light through? · Vật nào cho ánh sáng đi qua? | `opaque-transparent-and-translucent` | M |
| 05 | `05-bong-tu-dau-ra` | Where do shadows come from? · Bóng từ đâu ra? | `making-shadows` | N |
| 06 | `06-bong-doi-theo-gio` | Shadows change during the day · Bóng đổi theo giờ | `shadow-size-plan`, `-do`, `-review` | N |
| 07 | `07-mat-ho-guong-va-anh-sang-phan-chieu` | Reflections in water and mirrors · Mặt hồ, gương và ánh sáng phản chiếu | `reflected-light-plan`, `-do-and-review` | N |
| 08 | `08-cau-vong-anh-sang-co-nhieu-mau` | Rainbows: light has many colours · Cầu vồng: ánh sáng có nhiều màu | (mở rộng, capstone `review`) | N |

**Thứ tự học:** "đã học" là Discoverer #1–#11 theo `order` (đã viết lại hết ở lô 1–9; kiểm bằng `terms`), rồi tới các bài trước trong chủ đề này. Không tính Explorer.

## Phạm vi

**Viết lại 8 bài trên và `_topic.md`.** Chia việc:
- M sửa phần chung: Câu hỏi lớn nếu cần, "Tên gọi thống nhất", "Ranh giới", "Chữ cấm", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, "Còn mở", Chấm Mức nếu đổi tải từ; misconception và `## Lộ trình` bài 01–04. M xoá mục "Còn mở" 1, 2 (đã xong ở SK-096) và bảng "Tiến độ (03/12)" cũ.
- N sửa misconception và `## Lộ trình` bài 05–08.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; muốn đổi phần chung thì ghi Thảo luận.

**Chấm và sửa.** Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc.
- **Đổi thứ tự ô Học, thêm hay bỏ ô tính là "dựng lại"** (pm 10/12, rút từ SK-157 bài 05): ghi ở Thảo luận, tester chấm đủ K1–K16 bài đó.
- Bài 08 (capstone, `review`) giữ vai trò ôn và trả lời lại Câu hỏi lớn. Chuỗi cầu vồng (vào giọt → tách màu → dội lại → ra mắt) là giản lược; giữ dòng `[CẦN KIỂM]`.
- Bài 06 dạy bóng đổi theo vị trí Mặt Trời trong ngày; không đo bằng dụng cụ, không theo mùa, vĩ độ (Scientist #3).

**Chữ cấm, tên gọi thống nhất.** Dùng đúng bảng trong `_topic.md`. Tester grep danh sách "Chữ cấm trong chữ bé nghe":
- mức hiểu, để sau: refraction, refract, khúc xạ, wavelength, bước sóng, photon, spectrum, quang phổ, retina, võng mạc, lens, thấu kính, angle of incidence, góc tới;
- G3: laser, candle, nến, fire, lửa, flame, broken mirror, gương vỡ, glass (đồ thuỷ tinh bé cầm);
- pháp lý: map, bản đồ;
- "torch" · "đèn pin" chỉ ở bài 05 (Chơi, q5), luôn chiếu vào vách.

**Trần K14 = 3 mỗi bài** (Discoverer). Kế hoạch gốc mỗi bài có 3 từ `core` + 1 từ `extra`, nên dễ chạm 4 (xem "Bài dễ vượt trần").

**Nợ mang vào (đã mở, của chủ đề này)**
- `image_reuse_target_missing` `08:376` trỏ `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (khoá không còn, có từ trước lô 9). Designer sửa: trỏ `w3.w3_cloud` của `cay-song-the-nao/re-hut-nuoc` (CC0, đã kiểm ở SK-157) hoặc ảnh mây khác đúng brief.
- `07:299`, `07:445` designer SK-157 đã đổi sang `tray_sand` của `nuoc-doi-dang/the-ran-long-va-khi`: soát lại khi N sửa bài 07.
- Ảnh muối `q2_salty` chuyển từ *Đại dương* sang đây ở SK-148: giữ đúng khoá.
- `_topic.md` "Còn mở" 3 (chuyên môn: chuỗi cầu vồng, "sương mù là vật trong mờ", bóng bướm đêm theo khoảng cách, ngày không bóng): giữ cho `cho-duy.md` mục 9; mục 4 (ảnh khó tìm) chỉ làm khi chữ đổi chạm tới.
- `cho-duy.md` mục 8: 65 clip VI của SK-096 còn cờ ("cầu vồng" → "cầu vòng" 23, "trong" → "trông/trồng" 16, "óng ánh", "Uyuni"). Clip sẽ sinh lại; chữ ASR hay nghe sai thì cân nhắc đồng nghĩa sớm.
- `autopilot.md` A5: lệch khung, `image_small`. Dev pha A liệt kê chỗ nào rơi vào chủ đề này; designer sửa nếu rẻ, không thì để nợ.

**Ảnh: chữ đổi, ảnh giữ.** Chỉ làm ảnh mới khi lựa chọn bị thay, thẻ Chơi hay `order_sequence` đổi, hoặc ô đổi hẳn chủ thể. Chỉ dùng CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, không bản đồ, không ảnh vệ tinh. Theo "Quy ước hình" của `_topic.md`:
- không bàn tay (kể cả cầm lăng kính, đèn pin), không người làm chủ thể;
- không Mặt Trời chói trắng giữa khung; không đèn điện, đèn lồng; không gương nhà tắm;
- ảnh đúng khoa học: cầu vồng đỏ ngoài tím trong, bóng ngả ngược phía nắng;
- đường đi ánh sáng trên giấy cắt là dải mảnh, **không đầu mũi tên**.

Ảnh ngoài mới phải **mở trang gốc** trước khi giao; không mở được thì ghi tên, URL vào Thảo luận để pm đưa lên `cho-duy.md` mục 8 (như `q5_water` lô 9).

**Pipeline chung với SK-159** (một lần build, một lượt simulator, một bản `run-vi.sh`). *Ánh sáng* có nằm trong bundle đóng sẵn hay không thì dev ghi ở `check-bundle`. ios-dev sửa test ghi cứng chữ (xem Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1–#11, #13, #14; Scientist). Câu Khởi động trỏ `recall_from` sang chủ đề khác: chỉ sửa phía bài này.
- Đổi thứ tự, tên hay số bài. Đổi dạng Chơi (SK-117). Đổi `format`/DOK, trừ khi bài dựng lại cần (ghi lý do).
- Publish R2, production.

## Luật nội dung riêng (bắt buộc; tester đọc cả 8 bài theo mục này)

**An toàn (G3), giữ đúng `_topic.md`.**
- Bài 02 ô "Our Sun" có "never look straight at the Sun" · "không bao giờ nhìn thẳng vào Mặt Trời".
- Bài 06 nói vị trí Mặt Trời qua bóng, không bảo bé nhìn lên tìm Mặt Trời.
- Bài 08 dạy "quay lưng về Mặt Trời mới thấy cầu vồng"; không rủ nhìn qua lăng kính về phía Mặt Trời.
- Không laser, nến, lửa, gương vỡ; đèn pin chỉ chiếu vào vách (bài 05), không chiếu vào mắt.
- Dung nham (bài 02) chỉ là ảnh xa. Không rủ bắt đom đóm, chạm sứa, bắt ếch thuỷ tinh.
- Không câu Khởi động hay Quiz nào hỏi về an toàn.

**Ví dụ khắp thế giới (G5).** Mỗi ý có ví dụ ở nhiều nơi (sa mạc, rừng mưa, cánh đồng muối Bolivia, thác nước); ví dụ gần bé (đom đóm, ruộng, ao có cò) đứng cạnh, không là ví dụ duy nhất. Cả chủ đề ≥ 4 châu lục; tester dán bảng ví dụ theo châu lục, mỗi bài một dòng.

**Tự nhiên trước (G1, G2).** Nguồn sáng là Mặt Trời, sét, đom đóm, sinh vật biển, dung nham; không đèn điện làm ví dụ. Gương là một ô ở bài 07 (tên bài có "gương"), mặt hồ là ví dụ chính.

**So sánh mới không trái Quy ước hình và An toàn.** Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.

## Luật soạn (bắt buộc; chi tiết ở SK-157, SK-155)

**`id:` và `version`**
- Giữ `id:`; khối mới để `id:` trống.
- `version` theo SK-047: đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng; chỉ đổi chữ cùng nghĩa thì **giữ**.
- Mỗi khối **chỉ HEAD + 1** trong cả lô.

**Trần (Discoverer)**
- K14 ≤ 3 thuật ngữ mới mỗi bài, đếm theo thứ tự học ở trên; máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao.
- Từ core 2–4. Câu chính và ví dụ EN ≤ 10 từ; ví dụ nên ≤ 8 từ.
- K15: câu chính một sự kiện; ≤ 3 ví dụ mỗi ô (ví dụ gần bé theo G5 không tính).
- K16: ≤ 1 số mỗi ô; số phải có mốc quen.

**Bài dễ vượt trần (đọc trước khi soạn; kế hoạch gốc `core` · `extra`)**
- 01: dim, darkness, bounce · pupil.
- 02: light source, glow, sparkle · lava.
- 03: straight, block, sunbeam · ray.
- 04: transparent, translucent, opaque · blurry (ba từ khó cùng một bài; dễ nhất là bỏ `blurry` khỏi khối từ vựng).
- 05: shadow, outline, cast · shade.
- 06: noon, length, opposite · sundial.
- 07: reflect, mirror, smooth · ripple.
- 08: rainbow, mix, split · prism.

Cách giảm: từ `extra` không cần cho ý chính thì nói bằng lời thường; từ đã học (`shadow` ở *Hệ Mặt Trời*, `rainbow` ở Explorer) dùng không in đậm; từ thường (light, dark, straight, mix) pm xét không tính.

**Giải thích, gợi ý, `feedback`**
- Mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`.
- Không gọi vật theo vị trí trong hình. **Đếm từ** trước khi giao.

**Câu hỏi trục**
- Ghi `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi.
- **Ô cuối trả lời câu trục.** Có ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc có mạch kể.

**Ghép ý chính**
- Ghép với nhãn + câu chính của ô; `validate --key-points` báo 0 `key_point_picture`.
- Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Đổi ô ghép thì ghi → ios-dev.

**Chữ VI và lệnh miễn**
- `text.vi:` không có `**`.
- Dòng `>` mở bằng `K<số>:` là lệnh miễn cảnh báo máy (SK-135). Ưu tiên sửa chữ; mỗi lệnh miễn có lý do, pm nhận ở Quyết định.

**Bài học lô D1–D9**
- K5: ô cuối trả lời câu trục (lô 9 trượt ở *Cây sống* 03 vì ô cuối nói ý khác).
- K8: ý chính tả trước, tên sau; không "X is called Y".
- K10: Quiz, Khởi động, thẻ Chơi, lựa chọn đúng **và cả lựa chọn sai** chỉ dùng điều ô Học **của bài này** đã nói (lô 9: đáp án đúng chỉ có ở khối từ vựng hay ở bài khác là trượt nặng). Mỗi câu có dòng `> dựa trên ô <nhãn>`.
- K13: có "vì / nên" hoặc so sánh, không chép câu chính.
- K4: gợi ý không lộ đáp án.
- K11: "chọn tất cả" khớp số đáp án; không chữ tuyệt đối lộ đáp án ở lời Na sai; không lựa chọn vô lý lấp chỗ.
- Feedback đúng dữ kiện của câu và của hình. Từ vựng ≥ 4 khối (lô 9 lỗi schema khi bỏ khối còn 3).
- Chữ trong `image.alt` cũng là chữ bé nghe: grep chữ cấm cả `alt` (lô 9 bắt "bao phấn" trong alt).

**Câu Khởi động trỏ bài đã viết lại.** Soát mọi `recall_from`; câu nào không còn hỏi đúng điều bài kia **nay** dạy thì đổi và tăng `version`:
- 01 w1 → *Cây sống* 09 `cay-thich-nghi-voi-noi-kho` (lô 9 viết lại; "Water lilies have floating leaves to reach the sunlight": soát ô Pond).
- 01 w2 → *Cây sống* 03 `la-lam-thuc-an-cho-cay` (lô 9 viết lại; "What do green leaves spread out to catch?": soát ô Catching light).
- 01 w3 → *Đại dương* `bien-sau-toi-tam`.
- 02 w2 → *Cây sống* 04 `thi-nghiem-cay-thieu-mot-thu-thi-sao` (lô 9 sửa thẻ "Pale and thin": câu "cây vàng nhợt trong hộp tối" phải khớp chữ mới).
- 02 w3 → *Hệ Mặt Trời* `mat-trang-trang-tron-trang-khuyet`.
- 03 w2 → *Hệ Mặt Trời* `nhat-thuc-va-nguyet-thuc`.
- 04 w2 → *Nước đổi dạng* `suong-may-va-giot-nuoc`.
- 05 w2 → *Cây sống* 04 ("A fair test changes only one thing.").
- 06 w2 → *Hệ Mặt Trời* `trai-dat-tu-quay-ngay-va-dem`.
- Các câu w1 và 07 w2, 08 w2 trỏ bài trước trong chủ đề: soát lại sau khi M và N chốt chữ.

**Phụ thuộc chéo với SK-159.** *Âm thanh* trỏ bốn bài của chủ đề này: bài 08 (Sunlight is a mix of many colours), bài 03 (đường đi ánh sáng, cột nắng vào hang), bài 02 (nguồn sáng), bài 07 (mặt hồ phản chiếu, cho tiếng vọng). M, N chốt câu chính các ô đó sớm và báo O, P ở Thảo luận SK-159.

**So sánh mới và tự chấm**
- Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.
- Tự chấm ghi `> K1–K16 (SK-158, <ngày>): …` dưới `## Ý chính`.
- Tự soát K3, K5, K8, K10, K13 từng bài.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu

**Rubric**
- [x] 8/8 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, ý "ánh sáng vào mắt"), 04 (ba thuật ngữ khó), 06 (Na nói đúng, bóng theo giờ), 08 (capstone, chuỗi cầu vồng), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Bảng theo bài (không lưới) như lô 9 thì pm không tick ô này.
  - (pm 10/12) grep: 8/8 bài có `> Câu hỏi trục:` và dòng `> K1–K16 (SK-158, …)`; `rubric_axis_question` 8 → 0 từ dev A. Tester vòng 1 chấm lưới đủ K1–K16 **cả 8 bài** (vượt mức ≥ 4), bắt 2 nặng của N: 08 K4 (giọt mưa tách màu không có so sánh), 07 dữ kiện ("Light bounces off everything" sai với nguồn sáng). Vòng 2 dán **lưới 8 bài × K1–K16** (thêm cột DK, G) ở mục 4: **0 NẶNG**, 13 ô nhẹ, kết luận ĐẠT. Không bài dựng lại (M, N không đổi thứ tự, số ô; dev A2: không khối mới hay bị xoá). Ô nhẹ không ghi `file:dòng` trong ô lưới mà ở các bảng M1–M11, N1–N13, V1–V3 ngay dưới; pm nhận.
- [x] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại. "torch" / "đèn pin" chỉ ở bài 05.
  - (pm 10/12) Tester vòng 1 grep đủ danh sách, kể cả `alt`: 0 hit; dev A2, A3 grep lại: 0. `fire` chỉ là chuỗi con của *firefly*. `glass` chỉ ở thẻ "Glass frog" (`04:622–630`; phiên chính nhận: tên con vật, không phải đồ thuỷ tinh bé cầm). `torch` / `đèn pin` chỉ bài 05 (alt ô Học `05:203–204`, Chơi, q5 `05:503–510`); 06 w1 đổi thành "the moth closest to the light". Luật ticket ghi "Chơi, q5" nhưng ô Học 05 cũng dùng: phiên chính nhận, `_topic.md:283`, `:307` sửa thành "ô Học, Chơi, câu q5". `thinking_tool: spectrum` (frontmatter 05) không phải chữ bé nghe, phiên chính nhận.
- [x] **An toàn và ví dụ khắp thế giới:** đọc cả 8 bài.
  - Ba câu an toàn Mặt Trời đúng chỗ (02, 06, 08) có `file:dòng`; 0 câu bảo bé nhìn Mặt Trời hay chiếu đèn vào mắt.
  - Bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
  - (pm 10/12) Tester vòng 1: `02:174–175` "never look straight at the Sun" · "không bao giờ nhìn thẳng vào Mặt Trời"; bài 06 0 câu bảo nhìn Mặt Trời; `08:169–170` "turn your back to the Sun", q5 `08:512–523` dùng "face the Sun" làm câu Sai. Đèn pin luôn chiếu vào vách; dung nham chỉ ảnh xa; 0 câu Khởi động hay Quiz hỏi về an toàn. Bảng châu lục: **≥ 5** (Á, Âu, Bắc Mỹ, Nam Mỹ, châu Phi, châu Đại Dương); 0 ô chỉ có ví dụ Việt Nam. Nhẹ: bài 01–04 chưa có ví dụ châu Phi, Úc (có ở 02 thẻ thưởng và 05–08).

**Máy kiểm**
- [x] `content-cli terms content/discoverer/anh-sang-bong-va-cau-vong`:
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
  - (pm 10/12) HEAD `16ec959` (dev số trước) → A3, mặc định / `group`: 01 3/3 → 2/2 (hết `moonlit night`); 02 1; 03 2; 04 3 (trần, không đổi); 05 2/3 → 2/3 (`moth` ở `group`, phiên chính nhận: tên con vật có ảnh, không in đậm); 06 1; 07 1; 08 1. **0 bài > 3** ở cả hai chế độ. Cả nhóm Discoverer: vượt trần mặc định 17 → 16, `group` 34 → 33; so từng bài, chỉ bài của lô đổi, **ngoài lô không tăng**. Scientist: không file nào đổi, không chạy lại riêng.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - `image_reuse_target_missing` `08:376` = 0.
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
  - (pm 10/12) A3: toàn kho 0 lỗi, 584 cảnh báo (HEAD 624). Chủ đề 28 → 9, chỉ còn `md_needs_check`: `rubric_axis_question` 8 → 0, `rubric_lead_sentence` 4 → 0 (một chỗ miễn `04:147` `> K1, K3:` ô dạy từ `transparent`, phiên chính nhận), `arrange_label_long` 6 → 0, `image_reuse_target_missing` `08:376` 1 → 0. `age_words_en`, `hint_too_long`, `hint_names_position` = 0 ở HEAD, A, A2, A3. `--key-points`: 0 `key_point_picture`, 8/8 bài khớp `KeyPointPicturesTests.table`, không hoà.
- [x] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
  - (pm 10/12) Dev A3 ghi "0 dòng đỏ" nhưng **không lập bảng theo cột**. Dữ kiện đủ để đối chiếu: dev A ghi từng dòng, A2 có bảng một dòng đỏ (`03:492` `version`), A3 chạy lại sạch. pm lập bảng đối chiếu ở mục "pm nghiệm thu" (như lô 9) và tick; bài học ghi cho lô 11.
- [x] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận (lô 9 dev bỏ sót, pm phải tự đo); không chỗ nào > 235.
  - (pm 10/12) Đo ba lần: dev A (sau vòng 1), A2 (sau vòng 2 và ba chỗ V1–V3 phiên chính sửa), A3 (trước TTS). Câu EN > 10 từ trong chữ bé đọc, nghe (kể cả `alt`): 0; câu chính dài nhất 10 từ. Ký tự ô Học dài nhất EN / VI: 01 53/78 · 02 58/64 · 03 56/62 · **04 78/82** · 05 53/48 · 06 52/75 · 07 60/60 · 08 59/70; không chỗ nào > 235.
- [x] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1.
  - (pm 10/12) `ids`: 0 id mới, 0 id trống; không khối thêm hay bỏ. `version` tăng 1 (HEAD + 1) ở 03 `q5` (dòng đỏ A2: câu hỏi đổi từ "ánh sáng có tới sau khúc rẽ" sang "tia sáng có cong"), 05 `q2`, 06, 07, 08 `explore`, đều có lý do. A3: 0 khối > HEAD + 1.

**Ảnh**
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - Ảnh bỏ đã grep `same_as` chéo chủ đề (*Âm thanh* và *Đại dương* có trỏ vào chủ đề này).
  - Không khoá mồ côi, không con trỏ chết.
  - (pm 10/12) Không ảnh ngoài mới. `08 q2_cloud` thành mục riêng cùng nguồn CC0 (HO JJ, Commons) đã mở trang gốc ở SK-157, crop vuông, designer xem bằng mắt. Không khoá nào bị bỏ; khoá #12 mà *Âm thanh*, *Nước đổi dạng*, *Bảo vệ thiên nhiên* mượn giữ nguyên. `images check` 8 file: lệch khung 0, `image_small` 0, `image_reused` 0; 0 thiếu, 0 mồ côi; 0 `same_as` chết cả kho.

**TTS và build**
- [x] **Một bản `run-vi.sh` duy nhất cho cả lô (SK-158 + SK-159):** trước khi chạy, người khởi động dán vào Thảo luận SK-158: (1) kết quả `pgrep -fl 'content-cli|cli.ts|run-vi'` (rỗng); (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi **ngay sau khi khởi động**, trước khi chờ xong; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick (lô 9 thiếu PID và `pgrep content-cli`). Người khác không chạy.
  - (pm 10/12) Đủ ba: (1) `pgrep -fl run-vi.sh` và `pgrep -fl "content-cli|cli.ts"` rỗng, ghi ngay trong dòng TTS VI và ở mục A3 "Môi trường"; (2) dòng `TTS VI: dev A3 lô 10, bắt đầu 11:15, PID 30763` nằm cuối mục "ios-dev 10/12 (test lô 10)", **trước** mục A3, đúng lúc ios-dev ghi "dev đang `tts`/`build`", tức trước khi VI xong; (3) `VIDONE` 12:57:32 (mục A3). Một bản duy nhất, không `FAIL`. Ghi nhận nhỏ: A3 viết "ghi trước khi chạy" mà dòng đã có PID, nên pm hiểu là ghi ngay sau khi khởi động tiến trình (11:15), trước clip VI đầu tiên (11:15:30); dòng nằm trong mục ios-dev thay vì mục riêng. Không ảnh hưởng tick.
- [x] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 65 clip SK-096 cho phần đã sinh lại.
  - (pm 10/12) A3: sáu bước exit 0; gói phẳng `7ccc7932621c`, tách `dadf1abd4498`, chủ đề version `20e7ad17f689`. Clip mới #12 EN 101 / VI 100; TTS VI #12 2 381 s. Cờ VI mới: 10 `asr`, 0 `long_pause`; tổng cờ cả chủ đề **66** (`still_flagged` của báo cáo VI; SK-096 cũ 65). pm đã cộng vào `cho-duy.md` mục 8 (dòng "lô 10"), ghi rõ thay số 65.

**Test iOS**
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `anh-sang-bong-va-cau-vong/*` trong `QuizWaveOneTests.swift`), `SK096LightUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `light_colour`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô, và mở Chơi cả 8 bài.
  - Swap < 0,5 GB thì ghi nợ.
  - (pm 10/12) Tester một lượt chung, iPhone 16 `3E0435D8`, `TEST_RUNNER_SK_MUTE_AUDIO=1`: **138/138 pass**, khoảng 19 phút. `KeyPointPicturesTests` (15/15 bài #12 + #13 khớp, không đổi dòng), `SK096LightUITests` 3, `ContentPackTests`, `InfoPlistTests` (`light_colour`), `SK116…testEveryDiscovererBoard` (9 bảng), `SK117…testLightLesson7BasketsToReward` (chơi trọn bài 07 tới Thưởng), `testEveryLightAndSoundLessonOpensItsPlay` (mở Chơi 8 + 7 bài). Log `apps/ios/build/sk158-159.log`, xcresult `apps/ios/build/sk158-159.xcresult`. Tester không ghi swap lượt này; dev A3 đo sau build trống 1 203 MB (≥ 0,5 GB), không nợ.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
  - (pm 10/12) Danh sách ở mục "pm nghiệm thu"; `cho-duy.md` mục 9 dòng "lô 10".
- [x] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-158`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (`63cbedc`; phiên chính tick sau khi commit.)

## Phụ thuộc
- SK-159 chạy song song: một lần build, một lượt simulator chung, một bản `run-vi.sh`.
- SK-157 (lô D9, *Cây sống*) done. Bài 01, 02, 05 Khởi động trỏ vào các bài vừa viết lại ở đó (03, 04, 09).
- SK-150, SK-153 (máy đếm) done. Dev đo "số trước" trên bản chép HEAD lúc mở lô.
- TTS chạy tuần tự. Không chạy `build`/`tts` khi ios-dev đang build hay test.

## Quyết định đã ghi
- (pm 10/12) **Lô 10 chạy hai ticket Discoverer song song** (SK-158 #12, SK-159 #13), vì Scientist đã xong 67/67 ở lô 9. Lý do: giữ nhịp hai ticket mỗi lượt; #12 và #13 cùng Mức 3, cùng mạch năng lượng. #14 *Bảo vệ thiên nhiên* (6 bài, chủ đề nhạy cảm) để lô 11, một mình.
- (pm 10/12) **Một ticket 8 bài, hai content-editor:** M làm 01–04 (thấy, nguồn sáng, đi thẳng, cho qua) + phần chung; N làm 05–08 (bóng, bóng theo giờ, phản chiếu, cầu vồng). Lý do: 05 và 06 dính nhau (bóng) nên chung một người.
- (pm 10/12) **Tester chấm đủ ≥ 4 bài** (01, 04, 06, 08) cộng mọi bài dựng lại. Lý do: 04 dễ vượt trần thuật ngữ; 06 có Na nói đúng, dễ lẫn misconception; 08 là capstone có chuỗi giản lược.
- (pm 10/12, chép SK-157) K14 máy vượt trần: từ đời thường không gọi tên khái niệm thì không tính; tên con vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm thì nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 10/12) `age_words_en` / `hint_too_long` / `hint_names_position` mới: sửa trước TTS, không miễn.
- (pm 10/12) Đổi thứ tự ô Học, thêm hay bỏ ô = dựng lại (bài học SK-157 bài 05).
- (pm 10/12, lúc nghiệm thu) Ô "dòng đỏ" tick dù dev A3 không lập bảng theo cột: dữ kiện đủ ở dev A, A2, A3, pm lập bảng đối chiếu. Lô 11 ghi rõ trong brief dev A3 phải dán bảng.
- (pm 10/12, lúc nghiệm thu) Nhận dòng `TTS VI:` nằm cuối mục ios-dev (không có mục riêng), vì đủ ba bằng chứng và đứng trước mục A3.
- (pm 10/12, lúc nghiệm thu) Bài 01 ý chính 3 và câu chính ô "Into our eyes" (`01:33`, `01:223`): EN "Light bounces off things…" đúng, nhưng VI "Ánh sáng hắt lại từ **mọi** vật…" nói quá, cùng kiểu lỗi N-B đã sửa ở 07. Tester không bắt. Xếp nhẹ (K7, lệch EN–VI; EN là ngôn ngữ chính đúng), không chặn đóng ticket; ghi A5: đổi VI thành "Ánh sáng hắt lại từ các vật rồi đi vào mắt ta." và sinh lại clip VI dùng chung khi sửa lần tới. Ghi chú `_topic.md:97`, `:233`, `07:33`, `:119`, `:567`, `:640` còn "mọi vật" (bé không đọc), sửa cùng lúc.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (10/12)
(dev 10/12, HEAD `16ec959`, cây làm việc sạch) Chỉ lệnh đọc: `terms` (mặc định và `--unbold group`), `validate --min-app-version 0.4.0 --key-points`, `ids`, `images check`, `import --out` ra scratchpad, `kp.mjs` với `reference-engine.mjs`, và script đo chữ trên md (`measure.py`). Không `tts`, `build`, `run-vi.sh`, không sửa `content/`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|run-vi'` rỗng lúc đo. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/L10/` (`terms-anh-sang-bong-va-cau-vong-{topic,group}.txt`, `validate-anh-sang-bong-va-cau-vong.txt`, `ids-version-images.txt`, `measure.json`, `json/`).

**1. K14 máy (`terms`, trần 3): 0 bài vượt trần ở cả hai chế độ**
| Bài | mặc định | `group` | Từ (mặc định) |
| --- | --- | --- | --- |
| 01 | **3** (chạm trần) | 3 | total darkness, bounce, moonlit night |
| 02 | 1 | 1 | light source |
| 03 | 2 | 2 | treetops, ray |
| 04 | **3** (chạm trần) | 3 | transparent, translucent, opaque |
| 05 | 2 | **3** | outline, cast (+ `moth` ở `group`, không in đậm, từ ảnh/tên con vật) |
| 06 | 1 | 1 | sundial |
| 07 | 1 | 1 | reflects |
| 08 | 1 | 1 | prism |
Ghi chú để content-editor tính K14: (a) 01 ăn trần bằng `total darkness` (nhãn + từ vựng, `01:30`), `bounce` (từ vựng, `01:32`), `moonlit night` (nhãn thẻ Chơi `arrange_moonlit`, `01:305`); `dim light`, `dim`, `noon`, `dawn` máy xếp "đã gặp ở bài trước" (không tính). Thêm một thuật ngữ in đậm hay nhãn mới ở 01 là vượt trần. (b) 04 ăn trần bằng đúng ba từ khó; `blurry` đã "gặp ở bài trước" (không tính), vì vậy **giữ `blurry` trong khối từ vựng không làm 04 vượt trần**. Nếu thêm một thuật ngữ in đậm hay nhãn mới thì 04 thành 4. (c) 05 `group` = 3 do `moth` (nhãn thẻ Chơi `arrange_near_wall`/q-cards dùng không in đậm; con vật cụ thể, pm xét nhận ở mức bài). (d) Bài 02 chỉ 1 vì `sparkle`, `lava`, `lightning`, `darkness` đều đã học ở bài trước hay ở #1–#11; bài 02 còn chỗ cho 2 từ mới.
`terms --group discoverer` (HEAD): 97 bài, **17 bài vượt trần** mặc định (gồm `am-thanh-quanh-ta/01` của SK-159; không bài nào thuộc #12); `--unbold group`: 34 bài vượt trần. Đầu ra `terms-discoverer-all{,-group}.txt`. Sau khi viết, tester chạy lại để so "ngoài lô không tăng" (bảng trên lấy làm mốc: mọi bài #12 ≤ 3 ở cả hai chế độ).

**2. `validate`: 0 lỗi, 28 cảnh báo** (8 bài + `_topic`). Theo mã: `md_needs_check` 9 (8 bài + `_topic`) · `rubric_axis_question` 8 (mọi bài, nợ HEAD, hết khi có `> Câu hỏi trục:`) · `arrange_label_long` 6 · `rubric_lead_sentence` 4 · `image_reuse_target_missing` 1. **0** `rubric_term_ceiling`, `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `key_point_picture`, `alt_words_en`, `md_bad_value`, `md_ref_unknown`.
| Dòng | Mã | Nội dung | Ai |
| --- | --- | --- | --- |
| `02:158` | rubric_lead_sentence | ô đầu `explore_sun`: "A light source makes its own light. The Sun is one." có thuật ngữ mới `light source` | M |
| `04:129` | rubric_lead_sentence | ô đầu `explore_clear`: "Transparent things let light through. …" có thuật ngữ mới | M |
| `07:129` | rubric_lead_sentence | ô đầu `explore_everything`: "Light bounces off everything. This is called reflection." dạng định nghĩa ("is called") | N |
| `08:130` | rubric_lead_sentence | ô đầu `explore_white`: "Sunlight looks white, but it is a mix of colours." dạng định nghĩa | N |
| `03:266` | arrange_label_long | thẻ `arrange_shade` label.vi 23 > 21 ký tự | M |
| `08:263`, `:272`, `:281`, `:290`, `:299` | arrange_label_long | 5 thẻ Chơi bài 08 (`arrange_split` 27, `arrange_eyes` 25, `arrange_straight` 25, `arrange_bounce` 23, `arrange_enter` 26 ký tự EN > 22) | N |
| `08:376` | image_reuse_target_missing | q2 `q2_cloud` trỏ `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (khoá không còn) | designer: `w3.w3_cloud` của `cay-song-the-nao/re-hut-nuoc` |
`rubric_axis_question`: 01:138, 02:136, 03:112, 04:112, 05:114, 06:113, 07:112, 08:113 → N, M thêm dòng `> Câu hỏi trục:` dưới `## Học`.
`[CẦN KIỂM]` máy đếm (số "còn N dòng"): 01 **7** · 02 **7** · 03 **6** · 04 **6** · 05 **6** · 06 **6** · 07 **6** · 08 **7** · `_topic` 12. Tổng 8 bài: 51 dòng.

**3. Ô Học (Discoverer không có đoạn đọc; đo trên md) và câu > 10 từ**
| Bài | EN dài nhất ô Học (ký tự) | VI dài nhất (ký tự) | câu chính dài nhất | ví dụ > 8 từ |
| --- | --- | --- | --- | --- |
| 01 | 53 (`sentence.en` :180) | **78** (`sentence.vi` :181) | 10 từ | 2 |
| 02 | 58 (`sentence.en` :197, hai câu) | 66 (:159) | 11 từ cộng hai câu, mỗi câu ≤ 10 | 0 |
| 03 | 56 (:133) | 62 (:153) | 9 | 1 |
| 04 | **66** (:129) | 62 (:168) | 10 | 0 |
| 05 | 53 (:154) | 48 (`fact.vi` :157) | 9 | 2 |
| 06 | 56 (:188) | **75** (`fact.vi` :172) | 10 | 1 |
| 07 | **60** (:149) | 62 (:130) | 10 | 1 |
| 08 | 56 (:149) | 64 (:131) | 10 | 1 |
Không chuỗi ô Học nào > 78 ký tự (trần 235 còn rộng). **Câu EN > 10 từ trong chữ bé đọc hay nghe (kể cả hint, feedback, explanation, alt, fact, ví dụ, từ vựng): 0** (đếm gạch nối là hai). Ví dụ 9–10 từ rải ở 01 ×2, 03 ×1, 05 ×2, 06 ×1, 07 ×1, 08 ×1 (mục tiêu mềm ≤ 8). Số ví dụ mỗi ô: tối đa 3 theo `explore_groups`; không đếm sâu hơn.

**4. Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`; hai nguồn khớp; 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | gap (điểm ô chọn − ô kế) | `QuizWaveOneTests.swift` 781–786 |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 2, 5, 4 | khớp (783) |
| 02 | [1,3,4] | 3, 3, 4 | khớp (785) |
| 03 | [1,2,4] | 4, 5, 4 | khớp (781) |
| 04 | [1,3,4] | 3, 3, 3 | khớp (786) |
| 05 | [1,3,4] | 3, 3, 3 | khớp (782) |
| 06 | [1,2,3] | 5, 2, 2 | không có dòng (mặc định [1,2,3]) |
| 07 | [1,2,4] | 6, 3, 4 | khớp (784) |
| 08 | [1,2,3] | 3, 4, 4 | không có dòng (mặc định [1,2,3]) |
(Gap theo `validate --key-points`: ô chọn − ô cao kế; `kp.mjs` in "điểm ô chọn − điểm cao kế khác": 01 4-2 7-2 6-2, 02 5-2 6-3 6-2, 03 6-2 6-1 7-3, 04 7-4 ×3, 05 5-2 4-1 5-2, 06 6-1 4-2 4-2, 07 6-0 7-4 5-1, 08 5-2 6-2 6-2.) Gần hoà (hơn ô kế ≤ 2 từ chung): 01 ý 1 (gap 2), 06 ý 2 và ý 3 (gap 2: "Low Sun" 4 vs 2, "High Sun" 4 vs 2). 06 là nơi dễ hoà nhất nếu N đổi nhãn "Low Sun"/"High Sun". → ios-dev: dòng trong test là ngoại lệ; hai bài [1,2,3] (06, 08) không có dòng. Đổi ô thì báo.

**5. Khối từ vựng (`id` 8 ký tự đầu · `tier`) và `version`.** Mọi khối `warmup`/`learn`/`quiz` hiện `version: 1` (HEAD + 1 = 2 khi đổi nghĩa). Mọi `id:` đầy đủ, `ids` báo 0 id trống.
01 dim `fb2ed60f`, darkness `834a3343`, bounce `6d700e5a`, pupil `2e7fcfd8` (extra) · 02 light_source `a9266791`, glow `7c06440f`, sparkle `01132a6a`, lava `1cbda8aa` (extra) · 03 straight `b9bd728a`, block `2058dedc`, sunbeam `47b08649`, ray `5406ef5b` (extra) · 04 transparent `899ad1d0`, translucent `fbeb1050`, opaque `f8ae5f74`, blurry `7eecb458` (extra) · 05 shadow `934a5ed7`, outline `e9c4f6af`, cast `f9087b5b`, shade `d26ad51b` (extra) · 06 noon `4f78f242`, length `1b43c277`, opposite `2385d9d6`, sundial `12949b22` (extra) · 07 reflect `2b93ac99`, mirror `504fa2c5`, smooth `b386867d`, ripple `206252e2` (extra) · 08 rainbow `237c925d`, mix `e109ae40`, split `2e967d7c`, prism `4fe66629` (extra). Thẻ thưởng (`light_colour`): tarsier_card `72c347d2`, glowworm_card `c6447fd7`, sun_dapples_card `9cb80417`, glass_frog_card `7f66df64`, black_heron_card `ddbca916`, zero_shadow_day_card `2265e3ae`, salt_flat_mirror_card `998eecba`, moonbow_card `a130b46d`. Mỗi bài đúng 4 khối từ vựng (còn đúng sàn `/vocab ≥ 4`: **bỏ một khối là lỗi schema**; nếu bỏ `blurry` ở 04 hay `pupil` ở 01 thì phải thêm khối khác).

**6. `id` ảnh (khoá `image`)** — danh sách đầy đủ 8 bài ở `ids-version-images.txt` (scratchpad). Khoá cần để ý:
- Bị chủ đề khác mượn (đổi hay bỏ khoá thì giữ khoá hoặc sửa chỗ mượn): `01 arrange_noon` ← `nuoc-doi-dang/05:296`; `01 q2_salty` ← `nuoc-doi-dang/06:336` (còn mượn nội bộ `04:108`, `06:385`); `02 tray_snow` ← `nuoc-doi-dang/07:281`; `07 explore_everything` ← `bao-ve-thien-nhien/06:371`.
- Bị *Âm thanh* (SK-159) mượn: `08 explore_order`, `03 explore_gaps`, `03 q3_spiral`, `03 q1_river`, `05 explore_block`, `02 q4_rainbow` (từ `am-thanh/01`); `02 explore_bounced` (từ `am-thanh/02:371`); `05 explore_block` (từ `am-thanh/03:352`); `02 tray_snow`, `tray_firefly`, `tray_lava`, `explore_sun` (từ `am-thanh/04`); `02 tray_snow` (`am-thanh/05:351`); `07 explore_ripples`, `tray_heron`, `tray_windy`, `tray_bark` (từ `am-thanh/06`); `07 explore_everything`, `03 explore_forest`, `02 tray_snow` (từ `am-thanh/07`). Ngược lại #12 không mượn ảnh nào của *Âm thanh*. → designer, N, M: gỡ hay đổi các khoá trên thì báo O, P (SK-159).
- `images check`: 0 file chọn ảnh lỗi, lệch khung **0**, `image_small` **0**, `image_reused` **0**. Nợ A5 lệch khung/`image_small` không rơi vào chủ đề này.

**7. Chữ cấm (grep chữ bé đọc, nghe kể cả `alt`; trừ dòng `>`, `image.brief`, `note`, Ghi chú)**
| Chữ | Kết quả | `file:dòng` | Ai |
| --- | --- | --- | --- |
| refraction, khúc xạ, wavelength, bước sóng, photon, spectrum, quang phổ, retina, võng mạc, lens, thấu kính, góc tới | **0** | | |
| laser, candle, nến, flame, gương vỡ, broken mirror, lửa, `fire` (từ độc lập), map, bản đồ | **0** (`fire` chỉ là chuỗi con trong *firefly* ở 02, 03, 07: không phải vi phạm) | | |
| `glass` | **chỉ tên thẻ**: "Glass frog" (ếch thuỷ tinh, con vật) | `04:615` (name), `:619` (fact), `:622` (alt) | N/M xin pm nhận; `_topic` cấm "glass" khi nói đồ thuỷ tinh bé cầm, con vật thì giữ |
| `torch` / `đèn pin` | **vượt phạm vi "chỉ bài 05 (Chơi, q5)"** | bài 05: ô Học `explore_closer` ví dụ 1 `05:200`, `:201` (+ alt `:198`, `:199`); Chơi `05:232`, `:233`, `:259`, `:260`, `:264`, `:265`, `:270`, `:271`, `:282`, `:283`; q5 `05:494`–`:501`. **Bài 06 mượn lại** ở Khởi động w1 (`06:53`–`:89`: alt, đáp án "the moth by the torch", feedback, nhãn "the moth by the torch") | N (05, 06): luật ticket "chỉ bài 05, Chơi, q5" khác với hiện trạng (ô Học 05, Khởi động 06 cũng dùng). Chọn: đổi chữ ở 05 ô Học và 06 w1 sang cách nói không có "torch" (vd "a lamp on a rock" cũng cấm đèn điện, nên nói "the light"), hoặc ghi Thảo luận xin pm nới luật "chỉ bài 05" thành "chỉ bài 05 và Khởi động 06 ôn lại" |
Mọi đèn pin ở 05/06 đều chiếu vào vách hay đứng cạnh con vật; chưa dòng nào bảo bé chiếu vào mắt.

**8. Số liệu và tên địa danh trong chữ bé đọc (K16, G5)** (số có nguồn ở dòng `>` ngay dưới; tên "chưa mở" nghĩa là nguồn đã ghi nhưng người duyệt chuyên môn chưa mở)
| Số / tên | `file:dòng` | Nguồn |
| --- | --- | --- |
| "about eight minutes" · "tám phút" (ánh nắng tới Trái Đất; thật 8 phút 20 giây) | `02:160`–`:161` | NASA Science "Sun: facts"; Britannica "Sun" (chưa mở, dòng `>` `02:162`) |
| "not always at twelve" · "mười hai giờ" (giữa trưa lệch giờ đồng hồ) | `06:171`–`:172` | Britannica "Noon"/"Solar time"; Royal Museums Greenwich "What is solar noon?" (chưa mở) |
| "four layers" (alt nền Chơi: rừng mưa bốn tầng) | `03:227` | chưa có nguồn (chỉ là đếm trong ảnh, không khẳng định số ngoài đời; N/M cân nhắc bỏ số khỏi alt) |
| "three sunbeams" (đếm trong hình q3) | `03:399` | đếm trong hình, không cần nguồn |
| "Salar de Uyuni" · "Cánh đồng muối Uyuni" (thẻ thưởng; Bolivia ở `image.brief`) | `07:608`–`:609` | Britannica "Uyuni Salt Flat"; NASA Earth Observatory (chưa mở, `07:617`) |
| "Zero shadow day" (thẻ thưởng, "near the equator", "some noons") | `06:594`–`:598` | Astronomical Society of India; NASA "Subsolar point" (chưa mở, `06:603`) |
| "Roman numerals" · "chữ số La Mã" (alt đồng hồ mặt trời) | `06:585`–`:586` | mô tả ảnh, không phải dữ kiện học |
| `digit` trong VI (kể cả bé đọc): chỉ ô trống `{1}` | | |
Không có số liệu "chưa có nguồn" ngoài alt `03:227`. Số trong `fact` đúng ≤ 1 mỗi ô.

**9. Tham chiếu chéo**
- `image_reuse_target_missing` **`08:376`**: `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đã xác nhận, 1 cảnh báo). Cách sửa: `w3_cloud` của `cay-song-the-nao/re-hut-nuoc` → designer.
- `07:299`, `07:445`: máy không còn báo (đã chuyển sang `tray_sand` ở SK-157); N soát lại khi sửa 07.
- `recall_from` (Khởi động; câu → bài trỏ → dòng):
| Câu | Dòng | Hỏi gì (đáp án) | Trỏ tới |
| --- | --- | --- | --- |
| 01 w1 | `01:50` | "Water lilies have floating leaves to reach the sunlight." (True) | `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` (lô 9 viết lại; soát ô Pond) |
| 01 w2 | `01:73` | "What do green leaves spread out to catch?" (sunlight) | `cay-song-the-nao/la-lam-thuc-an-cho-cay` (lô 9; soát ô Catching light) |
| 01 w3 | `01:121` | "Deep down in the sea, it is very dark." (True) | `dai-duong/bien-sau-toi-tam` |
| 02 w1 | `02:49` | "In total darkness, no eyes can see." (True) | bài 01 cùng chủ đề |
| 02 w2 | `02:71` | "Which bean plant grew in the dark box?" (the pale, thin plant) | `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (lô 9 sửa thẻ "Pale and thin") |
| 02 w3 | `02:119` | "The Moon makes its own light." (False) | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` |
| 03 w1 | `03:48` | "A firefly makes its own light." (True) | bài 02 |
| 03 w2 | `03:70` | "In a solar eclipse, what blocks the Sun?" (the Moon) | `he-mat-troi/nhat-thuc-va-nguyet-thuc` |
| 04 w1 | `04:48` | "Light travels in straight lines." (True) | bài 03 |
| 04 w2 | `04:70` | "What is fog made of?" (tiny water drops) | `nuoc-doi-dang/suong-may-va-giot-nuoc` |
| 05 w1 | `05:50` | "Which one is opaque?" (a tree trunk) | bài 04 |
| 05 w2 | `05:98` | "A fair test changes only one thing." (True) | `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` |
| 06 w1 | `06:49` | "Which moth makes the biggest shadow?" (the moth by the torch) | bài 05 (**có `torch`**, xem mục 7) |
| 06 w2 | `06:97` | "Earth spins, so the Sun seems to cross the sky." (True) | `he-mat-troi/trai-dat-tu-quay-ngay-va-dem` |
| 07 w1 | `07:48` | "At noon, shadows are shortest." (True) | bài 06 |
| 07 w2 | `07:70` | "Which one makes its own light?" (a firefly) | bài 02 |
| 08 w1 | `08:49` | "A calm lake can show a clear reflection." (True) | bài 07 |
| 08 w2 | `08:71` | "How does sunlight travel?" (in straight lines) | bài 03 |
- *Âm thanh* trỏ vào bài này (SK-159 sẽ chốt câu chính sau khi M, N báo): 08 ô `explore_white` (`08:130` "Sunlight looks white, but it is a mix of colours." hiện ghép ý 1 ô 1), 03 ô `explore_beams` (`03:133` "Sunbeams look straight. Light travels in straight lines."), 02 ô `explore_bounced` (`02:217` "Many bright things only bounce light, like water and snow."), 07 ô `explore_still` (`07:149` "Smooth, still water reflects a clear picture, like a mirror.") và `explore_everything` (`07:129`). **Câu chính hiện tại phải giữ hay báo O, P khi đổi** (đặc biệt `08:130`, vì `am-thanh/01` w1 hỏi đúng câu này: "Sunlight is a mix of many colours.").
→ **content-editor (M, N):** (1) thêm `> Câu hỏi trục:` mọi bài; (2) sửa 4 ô đầu `rubric_lead_sentence` (02, 04, 07, 08); (3) rút nhãn thẻ Chơi 03 `arrange_shade` (VI ≤ 21) và 5 thẻ bài 08 (EN ≤ 22); (4) quyết `torch` ở 05 ô Học và 06 w1 (mục 7); (5) báo SK-159 câu chính 02, 03, 07, 08 sớm; (6) giữ 4 khối từ vựng mỗi bài. → **designer:** `08:376` trỏ `w3_cloud`. → **ios-dev:** không có dòng mới ở `QuizWaveOneTests` cho 06, 08 (mặc định [1,2,3]); xác nhận mặc định.

### phiên chính sau dev số trước (10/12)
- **Nhận `glass` trong "Glass frog"** (04:615–622): là tên con vật (ếch thuỷ tinh), không phải đồ thuỷ tinh bé cầm; luật G3 nhắm đồ vật. Giữ thẻ. Không thêm chữ "glass" ở chỗ khác.
- `torch`/`đèn pin` ngoài bài 05 (05:200 ô Học thì trong bài 05, hợp lệ; 06 w1 thì phải đổi) → N sửa 06 w1.
- `q2_cloud` trỏ chết 08:376 → N sửa (chọn khoá ảnh có thật hoặc để designer vẽ).
- Bốn câu chính mà *Âm thanh* (SK-159) trỏ tới (`08:130`, `03:133`, `02:217`, `07:149`): M, N giữ ý; nếu đổi chữ thì ghi rõ câu mới ở Thảo luận `→ content-editor O/P` ngay trong vòng 1.
- Bài 06 và 08 ghép ý [1,2,3] (06 gap 2): sau khi viết lại, dev pha A đo lại; lệch thì ios-dev thêm dòng.

### content-editor M vòng 1 (10/12)
(content-editor M, bài 01–04 và `_topic.md`. **Phiên này không có công cụ chạy lệnh** (không Bash): `validate`, `terms` (mặc định và `--unbold group`) **chưa chạy**; K14, số từ, `rubric_*` tự đếm tay và đối chiếu mã nguồn `tools/content-cli/src/validate/rubric.ts`. Dev pha A đo lại; chỗ nào máy báo khác thì sửa ở vòng sau. Bản nháp AI, chờ tester. Chỉ sửa bài 01–04 và `_topic.md`, không đụng 05–08, không tts/build, không commit.)

**Đổi gì mỗi bài (bậc)**
- **01 Cần ánh sáng để nhìn thấy** (sửa tại chỗ, có sửa Học): thêm `> Câu hỏi trục` ("What must happen for our eyes to see something?"); ví dụ ba ô đầu thành câu hỏi dẫn, ô cuối "Into our eyes" trả lời; ô cuối có so sánh quả bóng nảy khỏi tường (K4) và ví dụ ba "ánh nắng cũng hắt lại từ Mặt Trăng" để q5 có chỗ dựa (K10); hint q3, q4, q5, q6 viết lại (bỏ câu có/không, bỏ hint lộ thứ tự Mặt Trời → mắt); `explanation` q3 có lý do; w1 chép lại câu chính ô Pond của *Cây thích nghi* ("…that catch sunlight", cùng nghĩa); thẻ Chơi "Moonlit night" → "Full Moon night" (và lựa chọn q3 "a full Moon night") để bỏ thuật ngữ `moonlit night`; thêm dòng `> Dựa trên ô` và tự chấm.
- **02 Nguồn sáng trong tự nhiên** (viết lại chữ): ô đầu và ý chính một còn **"The Sun makes its own light."** (một câu; tên "nguồn sáng" chuyển xuống ví dụ hai, "the Sun and far stars are light sources"): hết `rubric_lead_sentence` 02:158, không cần lệnh miễn; câu trục ("How can we tell if something makes its own light?"), ô cuối Bounced trả lời bằng phép thử "would it still shine in the dark?"; so sánh quả bóng (biển hắt ánh nắng); ô Living: ví dụ hai thành "nấm và sóng biển phát sáng" (q3 hỏi nấm, sóng; trước chỉ có ở từ vựng, K10), ví dụ ba là câu hỏi dẫn; ô Sun ví dụ một "tia nắng và cầu vồng cần Mặt Trời" (chỗ dựa cho hai lựa chọn sai q4); giải thích q1, q3, q5 có lý do.
- **03 Ánh sáng đi theo đường thẳng** (sửa tại chỗ, có sửa Học): câu trục ("What happens when something gets in light's way?", ô cuối Dim forest floor trả lời); ví dụ ô Sunbeams nói hang và biển (q3 hỏi hai nơi ấy, trước chỉ có ở từ vựng) và so sánh sợi dây kéo căng; ví dụ một ô Round corners là câu hỏi dẫn; hint q5, q6 bỏ câu có/không; giải thích q1, q2, q5 có lý do; thẻ Chơi `arrange_shade` VI "Dương xỉ dưới tán lá" (20 ký tự, hết `arrange_label_long` 03:266); `background_image.alt` bỏ số "four layers" (dev báo 03:227, số không nguồn).
- **04 Vật nào cho ánh sáng đi qua?** (viết lại chữ): ba câu chính và ba ý chính viết lại, tả bằng vật quen trước, tên sau ("Light passes right through clear water. It is transparent." · "Light glows through thin petals, but shapes look blurry. They are translucent." · "A rock blocks all light. It is opaque."); câu trục ("Which things let no light through at all?"); ví dụ ba ô Transparent là câu hỏi dẫn; ô Translucent so sánh sương mù với cánh hoa; ô Opaque thêm "đá màu trắng cũng chắn sáng" (q6 cần; trước ô Học không nói gì về màu) và so sánh bức tường; `fact` ô Transparent đổi thành "Mud turns clear water brown and cloudy." (q5 cần); hint q4, q5 viết lại; giải thích q2, q3 có lý do. **Giữ đủ bốn khối từ vựng** (transparent, translucent, opaque, blurry).
- `_topic.md`: xoá bảng "Tiến độ (03/12)" và "Còn mở" 1, 2 (giữ số 3, 4); thêm dòng SK-158 ở Trạng thái và Luật chung (câu trục, K1, K10, so sánh mới); bảng Khởi động và Đáp án Đúng/Sai: 01 w1 theo chữ mới. Không đổi Câu hỏi lớn, Misconceptions, Tên gọi, Ranh giới, Chữ cấm, `multi_choice`, Chấm Mức (tải từ không đổi). Lộ trình bài 01–04 giữ nguyên (Chơi không đổi dạng). Lộ trình và misconception bài 05–08 để N.

**Soát Khởi động trỏ bài đã viết lại**
- 01 w1 đổi chữ theo ô Pond (cùng nghĩa, giữ `version`); 01 w2 khớp ô Catching light; 01 w3 khớp ô Light fades ("Deeper water is darker"); 02 w2 khớp thẻ "Pale and thin" và `fact` "Plants kept in the dark…"; 02 w3 khớp ô Sunlight ("sunlight makes it shine"); 03 w2 trỏ *Nhật thực* ("The Moon covers the Sun…", hỏi "blocks": cùng nghĩa, giữ); 04 w2 khớp ô Fog ("Clouds and fog are made of tiny drops of water."). 03 w1, 04 w1 trỏ bài 02, 03 của chủ đề này: đúng với chữ mới.

**K14 (tự đếm; "đã học" = Discoverer #1–#11 và bài trước trong chủ đề; chưa chạy `terms`)**
| Bài | HEAD (dev, mặc định · `group`) | sau (tự đếm) | Từ |
| --- | --- | --- | --- |
| 01 | 3 · 3 | **2** | total darkness, bounce (hết `moonlit night`) |
| 02 | 1 · 1 | 1 | light source |
| 03 | 2 · 2 | 2 | treetops, ray |
| 04 | 3 · 3 | 3 (chạm trần, không thêm) | transparent, translucent, opaque |
Từ mới thêm vào chữ: ball, wall, pulled string, mud, cloudy, rock, rainbows, sea waves, mushrooms: từ thường. `group` (không in đậm) cần dev chạy; chỗ có thể tăng: 02 "mushrooms", "waves" (đã có ở q3 từ trước), 04 "mud", "cloudy".

**`version`: không khối nào tăng.** Lý do: không đổi đáp án, lựa chọn, hay hỏi điều khác; mọi đổi ở Quiz và Khởi động là hint, giải thích, hay chữ cùng nghĩa (01 w1, nhãn "Full Moon night"). Khối còn lại HEAD, không khối nào HEAD + 2.

**Ảnh cần mới (→ designer): không có.** Không đổi lựa chọn, thẻ Chơi (chỉ nhãn chữ 01 và 03), `order_sequence`, chủ thể ô. 03 chỉ đổi `background_image.alt` (brief giữ). `grep same_as`: không gỡ ảnh nào. Ảnh bài khác đang mượn khoá của M (`01 arrange_noon`, `q2_salty`; `02 tray_snow`, `explore_sun`, `explore_bounced`, `q4_rainbow`; `03 explore_gaps`, `q3_spiral`, `q1_river`, `explore_forest`) giữ nguyên khoá, hình, `alt`.

**Báo SK-159 (→ content-editor O/P)**: `03:133` "Sunbeams look straight. Light travels in straight lines." **giữ nguyên**; `02:217` "Many bright things only bounce light, like water and snow." **giữ nguyên** (nay có ví dụ một "the sea bounces sunlight, like a ball"). Đổi duy nhất đáng chú ý: ô The Sun của bài 02, câu chính và ý chính một, nay **"The Sun makes its own light."** (trước "A light source makes its own light. The Sun is one."); tên "light source" nay ở ví dụ hai ô này. Nếu `am-thanh` có câu nối vào "light source" thì dùng ô Sun ví dụ hai hoặc từ vựng.

**Ghép ý chính (→ ios-dev, dev)**: 01, 03 không đổi nhãn, câu chính → giữ [1,2,4]. 02 ý một rút còn một câu (ô The Sun): kỳ vọng vẫn [1,3,4]. **04 đổi chữ cả ba ý chính và câu chính ba ô** (nhãn giữ): kỳ vọng [1,3,4], dev chạy lại `--key-points` (04 trước gap 3, 3, 3) và ios-dev xem dòng 786 `QuizWaveOneTests.swift`.

**`[CẦN KIỂM]` mới (→ pm đưa `cho-duy.md` mục 9)**: (1) 01 ô Into our eyes, 02 ô Bounced: ánh sáng hắt khỏi vật như quả bóng nảy khỏi bức tường; (2) 03 ô Sunbeams: tia nắng thẳng như sợi dây kéo căng; (3) 04 ô Translucent: sương mù dày giống cánh hoa mỏng (cho ánh sáng qua nhưng làm hình nhoè); (4) 04 ô Opaque: vật chắn sáng như bức tường với ánh sáng; (5) 04 `fact` "Mud turns clear water brown and cloudy." (nguồn chưa mở); (6) 02 ô Living: "sea waves glow" (do sinh vật phù du; nguồn đã có ở `q3_waves`), "far stars are light sources". Chưa nhận thêm nguồn nào; hai nguồn mỗi dòng đã ghi ở dòng `>` kèm "chưa mở".

**Lệnh miễn xin pm nhận**: một. 04 ô Transparent, dòng `> K1, K3:`: ô đầu là ô dạy từ `transparent`; câu đầu tả bằng nước trong, tên gọi ở câu hai và ý chính một giữ tên để ba ý đồng nhất; máy sẽ báo `rubric_lead_sentence` vì câu hai có thuật ngữ mới. Phương án khác ghi trong dòng `>` đó (bỏ tên khỏi ý chính một thì lệch ba ý, hoặc đổi thứ tự ô = dựng lại).

**Số từ**: câu chính ≤ 10 (dài nhất: 01 ý ba 9; 02 ô Bounced 10 (giữ nguyên chữ cho *Âm thanh*); 03 9; 04 ô Translucent câu một 9). Ví dụ ≤ 8 trừ một ví dụ 10 từ (03 ô Round corners ví dụ một, câu hỏi "can we see a fox behind a log or rock?"; nếu máy hay tester coi ≤ 8 là cứng thì rút "a log or rock" còn "a log"). Hint, giải thích, feedback mới viết ≤ 10 (đếm tay từng câu). Không `torch`, `glass` (ngoài thẻ "Glass frog" đã được nhận), `fire`, `candle`, `map` ở chữ bé đọc bài 01–04 (đã grep cả `alt`).

**An toàn và G5 (bài 01–04)**: an toàn Mặt Trời ở bài 02 giữ ("never look straight at the Sun" ví dụ ba ô The Sun); 01, 03, 04 không có câu bảo nhìn Mặt Trời. Ví dụ theo châu lục (M, theo `image.brief` và ví dụ hiện có; chưa mở lại ảnh): Á (đồng cỏ hoa, đom đóm, khỉ lùn tarsier Philippines hay Indonesia, nấm phát sáng), Âu (vách đá phấn kiểu Seven Sisters, rừng thông sương mù), Nam Mỹ (khỉ mũ, ếch thuỷ tinh, sông đục rừng nhiệt đới), Bắc Mỹ (cú lợn, rừng mưa ngoài ảnh: chưa chắc), Úc và châu Phi: bài 01–04 chưa có ví dụ rõ ràng. Chủ đề đã ≥ 4 châu lục nếu tính cả N; N xem 05–08, tester dán bảng.

**Tự soát còn nợ nhẹ (không sửa vì đụng ảnh khoá đang được mượn)**: K11 nhẹ ở lựa chọn "cột băng", "vỏ ốc xoắn", "hòn đá", "lá" của các câu Từ mới và q3 bài 02, 03 (thẻ hơi vô lý, kiểu câu Từ mới); K10 nhẹ: ví dụ q4 bài 03 nói "tảng đá, khúc gỗ rỗng" khi ô Học chỉ có "khúc gỗ", "tảng đá" (ví dụ một ô Round corners nay có cả hai).

**Câu hỏi**
- → pm: nhận lệnh miễn K1, K3 ở 04? Hoặc bảo M chọn phương án khác.
- → dev pha A: chạy `validate` (kỳ vọng `rubric_lead_sentence` 04 còn nếu pm không nhận lệnh miễn; `arrange_label_long` 03 hết; `rubric_axis_question` 01–04 hết), `terms` mặc định và `--unbold group` cho 01–04, `--key-points` 02, 04, `measure.py` ô Học.
- → content-editor N: so sánh "quả bóng nảy" dùng ở 01, 02 cho "bounce"; bài 07 ("reflect", "mirror") nên dùng lại cùng hình ảnh cho đồng nhất, hoặc ghi lý do nếu đổi.
- → tester: đọc 02, 04 kỹ K1, K3, K8 (ý chính đổi) và K10 (q3 bài 02: nấm, sóng nay có ở Học).

### content-editor N vòng 1 (10/12)
(content-editor N, bài 05–08. **Phiên này không có công cụ chạy lệnh, nên chưa chạy `validate` và `terms`**; mọi số K14, số từ dưới đây là tay đếm. Dev hoặc phiên chính chạy hai lệnh ở cả hai chế độ rồi dán kết quả. Không `tts`, `build`, không commit. Không sửa bài 01–04, `_topic.md`.)

**Đổi gì mỗi bài (không đổi thứ tự ô, số ô, số khối từ vựng; không bài nào dựng lại)**
| Bài | Bậc | Đổi |
| --- | --- | --- |
| 05 | sửa tại chỗ + chữ | Thêm `> Câu hỏi trục: How can we make a shadow bigger?`; ô cuối "Closer to light" trả lời, ví dụ một thành câu hỏi dẫn ("what if a moth flies close to the light?"). Ý chính hai và ô ba: "outline" → "shape" (nhãn "Same shape"); `outline` đặt tên ở ví dụ hai ("the edge of the shadow is its outline") sau khi ý đã tả (K3, K8). Ô một ví dụ hai: "with no light, there is nothing to block" (chỗ dựa cho q6, K10). q3: ba lời giải thích sai chỉ dùng "not opaque" (chữ của ô); hint q3 không lộ đáp án (K4). Thêm dòng `dựa trên` mọi câu. Torch giữ ở bài 05 (ô Học 05:200 là trong bài 05, hợp lệ theo phiên chính). |
| 06 | sửa tại chỗ + chữ | Thêm câu trục `Which way does a shadow point as the Sun moves?`; ô cuối "Opposite sides" đổi câu chính thành "A shadow always points away from the Sun." (trả lời câu trục, chỗ dựa cho q5). Ô Low Sun: fact đổi thành "A late afternoon shadow can be longer than the tree." (ý "bóng sáng ngả phía tây" chuyển xuống ví dụ ô cuối), ví dụ ba "the sky glows orange at sunrise and sunset" (chỗ dựa cho lựa chọn `q3_sunset`, K10). **Khởi động w1 bỏ "torch", "đèn pin"**: câu hỏi giữ, nhãn "the moth by the torch" → "the moth closest to the light", `alt` và feedback đổi "light"; khoá, hình giữ. `dựa trên` mọi câu. |
| 07 | sửa tại chỗ + chữ | Câu trục `Why does a lake show a clear picture only sometimes?`; ô cuối "Ripples" trả lời, ví dụ một là câu hỏi dẫn. **07:129** bỏ "This is called reflection" (xem bên dưới); `reflect` đặt tên ở ví dụ hai ô một ("light that bounces back is reflected"). Ví dụ ô một đổi: bỏ "so they show no clear picture". `dựa trên` mọi câu; q3 "sand" dựa chữ "rough". |
| 08 | sửa tại chỗ + chữ | Câu trục `What do we need to see a rainbow?`; ô cuối "More rainbows" đổi câu chính thành "Sunlight and water drops make rainbows, even at waterfalls." để trả lời. **08:130** đổi chữ (xem bên dưới). Ô Raindrops: ví dụ một "sunlight goes straight into falling raindrops", ví dụ hai "the colours bounce back out of the drop" (chỗ dựa cho thẻ Chơi, K10). Năm thẻ Chơi rút nhãn: Drop splits the light 21 · Rabbit sees rainbow 19 · Sunlight goes straight 22 · Colours bounce back 19 · Light enters the drop 21 (EN ≤ 22; thẻ còn lại giữ). `q2_cloud` (08:376): brief và `content/images/discoverer/anh-sang-bong-va-cau-vong/cau-vong-anh-sang-co-nhieu-mau.json` nay `same_as: w3.w3_cloud`, `lesson: cay-song-the-nao/re-hut-nuoc`. |
Mọi bài có dòng `> K1–K16 (SK-158, 10/12, content-editor N): …` dưới `## Ý chính`.

**`rubric_lead_sentence` (đã sửa chữ, không dùng lệnh miễn)**
- 07:129 trước "Light bounces off everything. This is called reflection." → sau "Light bounces off everything we can see." · "Ánh sáng hắt lại từ mọi vật ta nhìn thấy." (cùng sửa ý chính một).
- 08:130 trước "Sunlight looks white, but it is a mix of colours." (dính "is a") → sau "Sunlight looks white, but it hides a mix of colours." · "Ánh nắng trông có màu trắng, nhưng bên trong ẩn một hỗn hợp nhiều màu." (cùng sửa ý chính một).

**→ content-editor O, P (SK-159 *Âm thanh*)**
- `07:149` ô Still water: **giữ nguyên** "Smooth, still water reflects a clear picture, like a mirror."
- `08:130` ô Hidden colours: **đổi chữ, giữ ý** thành "Sunlight looks white, but it hides a mix of colours." Từ `mix` và ý "nhiều màu" còn. Nếu `am-thanh/01` w1 hỏi "Sunlight is a mix of many colours." (đúng/sai) thì vẫn đúng nội dung, nhưng K10 cần câu hỏi bám chữ mới: đề nghị "Sunlight hides a mix of colours." hoặc giữ câu cũ và dẫn `recall_from` tới ô này (câu của bạn cùng nghĩa, không bắt buộc trùng chữ). Q6 của 08 giữ `explanation_correct` "Sunlight is a mix of many colours." đúng chữ `correction` của misconception.
- `07:129` ô Everything reflects: câu chính đổi thành "Light bounces off everything we can see." (bỏ "This is called reflection"). Nếu bài 07 của *Âm thanh* (`explore_everything` mượn ảnh) hay câu nào dựa vào "called reflection" thì báo lại.
- Ảnh các khoá bạn mượn từ 05–08 (`05 explore_block`, `07 explore_ripples`, `tray_heron`, `tray_windy`, `tray_bark`, `07 explore_everything`, `08 explore_order`): **không đổi khoá, không đổi ảnh**.

**K14 (tay đếm; chưa có số máy)**
| Bài | HEAD (dev) mặc định / group | Sau (tay, mặc định) | Ghi chú |
| --- | --- | --- | --- |
| 05 | 2 / 3 (`moth` ở group) | 2 (outline, cast) | `moth` ở group: nhãn thẻ Chơi, tên con vật, không in đậm. Xin pm nhận như dev đã đề nghị (đổi sang butterfly thì phải vẽ lại bốn thẻ). `outline` nay nằm ở ví dụ ô ba, từ vựng, q2, bank, không ở nhãn ô. |
| 06 | 1 / 1 | 1 (sundial) | `noon`, `dawn` đã học ở bài 01. Thêm "sunrise", "sunset" ở ví dụ ô Low Sun: từ đời thường, bé đã học ở Explorer; nếu máy đếm thì báo. |
| 07 | 1 / 1 | 1 (reflect) | `reflected` ở ví dụ ô một; `ripple`, `mirror`, `smooth` giữ như HEAD. |
| 08 | 1 / 1 | 1 (prism) | `bounce`, `straight` đã học ở bài 01, 03. |
Tester, dev: chạy `terms` mặc định và `--unbold group`, in bảng trước/sau.

**`version` (mỗi khối HEAD + 1)**
- 05 `quiz/q2` 1 → 2: hỏi điều khác ("A shadow has the same {1} as the thing." → "The edge of a shadow is its {1}."), vì ô ba nay tả hình dạng rồi mới đặt tên `outline`. Đáp án `q2_outline` và ba thẻ giữ.
- 06 `learn/explore` 1 → 2: câu chính ô Opposite sides đổi ý.
- 08 `learn/explore` 1 → 2: câu chính ô More rainbows đổi ý (trả lời câu trục); ô Hidden colours đổi chữ cùng ý.
- Giữ `version: 1` (chỉ đổi chữ cùng nghĩa hoặc đổi chú thích): 05 `explore`, `warmup/w1`, `w2`, q3 (feedback, hint); 06 `warmup/w1`; 07 `explore` (ô một và ô bốn đổi ví dụ, câu chính ô một cùng ý); 08 `arrange` (nhãn thẻ rút), `q2`. Nếu tester cho 07 `explore` cần tăng vì ô cuối nay có câu hỏi dẫn thì tăng 1 → 2 (vẫn HEAD + 1).

**Ảnh cần mới:** không. Chỉ đổi con trỏ `q2_cloud` (08, một dòng JSON) → designer kiểm `w3.w3_cloud` có crop dùng được cho thẻ bank (ảnh bài `re-hut-nuoc`, CC0 theo SK-157). `alt` đổi chữ ở 06 w1 (ba lựa chọn và ảnh câu hỏi, bỏ "torch"); hình giữ.

**`[CẦN KIỂM]` mới (pm cộng vào `cho-duy.md` mục 9)**
1. 06 ô Low Sun fact: bóng chiều muộn có thể dài hơn cái cây (Mặt Trời thấp hơn khoảng bốn mươi lăm độ thì bóng dài hơn vật).
2. 06 ô Low Sun ví dụ ba: trời ửng cam lúc Mặt Trời mọc và lặn (chữ cho bé không giải thích vì sao).
3. 06 ô Opposite sides: bóng sáng ngả tây, chiều ngả đông (đúng gần như khắp nơi; đúng hẳn đông, tây chỉ vào ngày phân).
4. 07 ô Everything reflects: vật sần "hắt ánh sáng đi lộn xộn mọi hướng" nên không cho hình rõ.
5. 08 ô Raindrops: chuỗi giản lược "đi thẳng vào giọt, tách màu, hắt ngược ra" (nối `_topic.md` Còn mở 3).

**Tự kiểm đã làm tay (không có lệnh)**
- grep chữ cấm (refraction, khúc xạ, wavelength, bước sóng, photon, spectrum, quang phổ, retina, lens, laser, candle, nến, flame, fire, lửa, map, bản đồ, glass, thuỷ tinh, gương vỡ) trên 05–08, bỏ dòng `>`: chỉ còn `thinking_tool: spectrum` (khoá frontmatter 05, không hiển thị; có từ HEAD) và các `image.brief` (08, "glass prism" là từ khoá tìm ảnh). Chữ bé nghe và `alt`: 0.
- `torch`, `đèn pin`: chỉ còn trong 05 (ô Học, Chơi, q5, alt, hint) và `image.brief`/ghi chú của 06 (mượn `arrange_torch`, không phải chữ bé nghe). Bài 06 chữ bé nghe và `alt`: 0.
- Câu EN mới ≤ 10 từ; ví dụ mới ≤ 9 từ (ví dụ ≥ 9 từ: 05 "what if a moth flies close to the light?" 9; 08 "Sunlight and water drops make rainbows, even at waterfalls." là câu chính 9 từ).
- Số: không thêm số nào; K16 không đổi.
- An toàn: ba câu Mặt Trời giữ nguyên chỗ (06 không bảo nhìn lên Mặt Trời; 08 "turn your back to the Sun to see it" ở ô Raindrops, q5); đèn pin chỉ chiếu vào vách, ếch quay lưng.

**Câu hỏi cho người khác**
- → pm: nhận `moth` ở `--unbold group` bài 05 như tên con vật (xem K14); và `thinking_tool: spectrum` ở frontmatter 05 không phải chữ bé nghe (grep của tester sẽ bắt, đã có từ HEAD).
- → dev: chạy `validate` (+ `--key-points`) và `terms` hai chế độ. Chú ý ghép ý: 05 ý hai (ô Same shape), 07 ý một, 08 ý một, 06 ý hai/ba vẫn gap 2 (không đổi nhãn). Nếu `key_point_picture` báo → ios-dev thêm dòng ở `QuizWaveOneTests`.
- → ios-dev: nhãn thẻ Chơi bài 08 đổi chữ (khoá giữ); test ghi cứng chữ "Light goes into a raindrop" hay nhãn cũ thì cập nhật. 05 ô ba đổi nhãn "Same outline" → "Same shape" (nếu có test).
- → designer: `08 q2_cloud` (xem trên); `06 w1` ba ảnh mượn không đổi.

### dev pha A (10/12)
(dev, so với HEAD `16ec959`; chỉ lệnh đọc + `ids` + sửa JSON chọn ảnh phần pipeline. Không `tts`, `build`, `run-vi.sh`, không sửa `content/*.md`, không đụng `apps/ios`. `pgrep` rỗng lúc đo. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/L10b/` (`validate-*.txt`, `terms-*.txt`, `kp.txt`, `measure.json`, `ver.py`, `keys.ts`, `reuse.ts`).)

**Kết luận: 0 dòng đỏ chặn trong 8 bài + `_topic.md`.** `validate --min-app-version 0.4.0 --key-points`: **0 lỗi, 9 cảnh báo, đều `md_needs_check`** (HEAD 28). Hết hẳn `rubric_axis_question` (8), `rubric_lead_sentence` (4, trừ 04 miễn), `arrange_label_long` (6), `image_reuse_target_missing` (1). Toàn kho: 0 lỗi, 584 cảnh báo (HEAD 624; −40, mọi thay đổi nằm trong hai chủ đề #12, #13, không cảnh báo mới ở chỗ khác). `ids`: 0 id mới, không id trống. `import`: sạch.

**Nhẹ / pm quyết (→ pm)**
- `04:147` (dòng `> K1, K3:`): miễn `rubric_lead_sentence` cho ô đầu Transparent, máy ghi "miễn 1 chỗ" (toàn kho 13 → 14). pm nhận hay không (M xin ở vòng 1). Không có cảnh báo nào khác ở 04.
- `[CẦN KIỂM]` còn: `_topic` 13 · 01 **8** · 02 **9** · 03 **7** · 04 **8** · 05 **6** · 06 **8** · 07 **8** · 08 **8** (HEAD 7·7·6·6·6·6·6·7; tăng do các so sánh mới; cho `cho-duy.md` mục 9).

**K14 (`terms`, trần 3), mặc định = `--unbold group`, trừ 05**
| Bài | máy | Từ | HEAD |
| --- | --- | --- | --- |
| 01 | **2** | total darkness, bounce (hết `moonlit night`) | 3 |
| 02 | 1 | light source | 1 |
| 03 | 2 | treetops, ray | 2 |
| 04 | **3** (chạm trần) | transparent, translucent, opaque (`blurry` đã gặp: không tính) | 3 |
| 05 | 2 · `group` **3** | cast, outline (+ `moth` không in đậm ở `group`) | 2 · 3 |
| 06 | 1 | sundial | 1 |
| 07 | 1 | reflects | 1 |
| 08 | 1 | prism | 1 |
0 bài vượt trần ở cả hai chế độ. 05 `group` = 3 do `moth` (tên con vật, như HEAD; pm nhận như N xin). **Cả kho Discoverer** (`terms --group discoverer`, 97 bài): mặc định **16 bài vượt** (HEAD 17, hết `am-thanh/01`); `--unbold group` **33** (HEAD 34). So từng bài với HEAD: chỉ đổi ở bài của lô (#12 01: 3→2; #13 01: 6→3, 04: 0→1, 06: 2→3); **không bài ngoài lô tăng**, không bài nào mới vượt. Không đề xuất thêm `non-concept-words-en.txt` (không từ thường nào bị tính nhầm: `shake`, `quiet` đã được bỏ qua đúng).

**Số từ / ô Học (đo trên md)**
- Câu EN > 10 từ trong chữ bé đọc/nghe (kể cả `alt`, hint, feedback, fact, ví dụ, từ vựng): **0**.
- Ô Học dài nhất (ký tự, EN / VI): 01 53 / 78 · 02 58 / 64 · 03 56 / 62 · **04 78 / 82** (hai câu, vẫn xa trần 235) · 05 53 / 48 · 06 52 / 75 · 07 60 / 60 · 08 59 / 70.
- Ví dụ 9–10 từ (mục tiêu mềm ≤ 8): `01:196` 9, **`03:165` 10** ("can we see a fox behind a log or rock?"; M đã nêu), `03:169` 9, `05:148` 9, `05:205` 9, `06:146` 9, `07:142` 9, `08:169` 9.

**`version`**: không khối nào > HEAD + 1. Tăng: 05 `q2` 1→2, 06 `explore` 1→2, 08 `explore` 1→2 (khớp N). Khối đổi chữ không bump: 01 `w1`/`arrange`/`q3`, 06 `w1`, 08 `arrange` (nhãn đổi cùng nghĩa: "Moonlit night" → "Full Moon night", "the moth by the torch" → "closest to the light", rút nhãn 08): hợp lệ, không bắt bump. Ô `explore` 01–05, 07 đổi ví dụ/câu hỏi dẫn, giữ nghĩa câu chính: giữ 1 (N hỏi 07: giữ).

**Chữ cấm (grep chữ bé đọc, cả `alt`, trừ `>`, `image.brief`, `note`)**: refraction, khúc xạ, wavelength, photon, spectrum, retina, lens, laser, candle, nến, flame, lửa, gương vỡ, map, bản đồ: **0**. `fire` chỉ là chuỗi con của *firefly* (02, 03, 07). `glass` chỉ "Glass frog" `04:622`, `:626`, `:629` (phiên chính đã nhận). **`torch`/`đèn pin` chỉ còn ở bài 05** (ô Học `05:203–204` alt; Chơi `:237–238`, `:264–265`, `:269–270`, `:275–276`, `:287–288`; q5 `:503–510`); bài 06 chữ bé nghe: 0 (đã sạch). Tester sẽ hỏi: (a) luật ticket "chỉ bài 05, Chơi, q5" nhưng ô Học 05 cũng có (phiên chính đã nhận); **`_topic.md:283` còn ghi "Chỉ trong bài 5 (Chơi, câu q5)" → M: sửa cho khớp** ("bài 5: ô Học, Chơi, q5"). (b) `05:267` VI "gần đèn nhất": chữ "đèn" không kèm "pin", dễ đọc thành đèn điện; nhẹ, → N nếu muốn "gần đèn pin nhất".
An toàn: "never look straight at the Sun" `02:174` còn; 08 "turn your back to the Sun" `08:169` còn; số trong chữ bé (K16): máy 0 `fact_numbers`.

**Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`: khớp nhau 8/8, 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | điểm ô chọn − ô kế | dòng trong `QuizWaveOneTests.swift` |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 4-2 · 7-2 · 6-2 | 783 khớp |
| 02 | [1,3,4] | 4-2 · 6-3 · 6-2 | 785 khớp |
| 03 | [1,2,4] | 6-2 · 6-1 · 7-3 | 781 khớp |
| 04 | [1,3,4] | 7-2 · 9-2 · 4-1 | 786 khớp |
| 05 | [1,3,4] | 5-2 · 4-1 · 5-2 | 782 khớp |
| 06 | [1,2,3] | 6-1 · 4-2 · 4-2 | không có dòng (mặc định [1,2,3]) khớp |
| 07 | [1,2,4] | 5-0 · 7-4 · 5-1 | 784 khớp |
| 08 | [1,2,3] | 6-2 · 6-2 · 6-2 | không có dòng (mặc định) khớp |
→ **ios-dev: không thêm, sửa hay xoá dòng nào trong `KeyPointPicturesTests.table` cho #12.** Gần hoà nhất (hơn ô kế 2 từ chung): 01 ý một, 06 ý hai và ý ba ("Low Sun" 4 vs 2, "High Sun" 4 vs 2; không đổi so với HEAD): đổi nhãn hay câu chính ô 06 thì chạy lại. Nhãn thẻ Chơi bài 08, 01 đổi chữ, nhãn ô 05 "Same outline" → "Same shape": `grep` `apps/ios` không có test ghi cứng nhãn nào đã đổi.

**Ảnh** (`images check` 8 file: lệch khung **0**, `image_small` 0, `image_reused` 0)
- Chênh khoá chữ ↔ file chọn ảnh (md vs JSON, 8 bài): **0 thiếu, 0 mồ côi**; 0 `same_as` chết ở cả kho (đã kiểm hết mọi file `content/images`).
- **Đã sửa (pipeline, dev):** `cau-vong-anh-sang-co-nhieu-mau.json` `q2.q2_cloud`: N trỏ `same_as w3.w3_cloud` (ảnh 5:2) nhưng đây là thẻ từ 1:1 → `images check` báo lệch khung ×2,5. Đổi thành mục riêng, cùng nguồn CC0 (HO JJ, Commons, "Cumulus congestus clouds (27075262952)", chép credit từ `re-hut-nuoc` `w3.w3_cloud`), crop vuông `{left 0.2, top 0, width 0.667, height 1}` (cùng crop đã duyệt ở `khung-long-la-gi` q2.q2_sky). `images fetch` 0 lỗi, `images check` lệch khung 1 → 0. Brief md `08:389` vẫn ghi "Dùng lại hình `w3_cloud`": → **designer** xem lại vị trí crop và chỉnh dòng brief nếu muốn khớp JSON (mục riêng thay vì dùng lại). Không chọn ảnh mới.
- Khoá của #12 bị *Âm thanh* mượn: giữ nguyên, hết `same_as` chết (`02 tray_snow`, `03 explore_gaps`... đều còn).
- Không khoá nào thiếu hình cho designer ở #12.

**Việc cho người khác (không chặn)**
- → **M**: `_topic.md:283` (xem trên). 03 ví dụ 10 từ `03:165` nếu muốn ≤ 8.
- → **N**: (tuỳ chọn) `05:267` "đèn" → "đèn pin".
- → **pm**: nhận miễn `04:147`; nhận `moth` ở `group` 05.
- → **tester**: ví dụ 9–10 từ ở trên; ghép ý gần hoà ở 06 (hơn 2 từ chung); `04:622` Glass frog.

### phiên chính sau dev pha A (10/12)
- Không dòng đỏ chặn → sang tester rubric vòng 1 + designer.
- **Nhận** lệnh miễn `rubric_lead_sentence` ô Transparent `04:147` (M; ô dạy từ, tên ở câu hai; tiền lệ SK-156). **Nhận** `moth` ở `--unbold group` bài 05 (tên con vật có ảnh, 3 = trần). **Nhận** `thinking_tool: spectrum` ở frontmatter 05 (không phải chữ bé nghe). Ví dụ 10 từ `03:165` trong trần 10.
- Phiên chính sửa `_topic.md:283`: `torch` "Chỉ trong bài 5 (ô Học, Chơi, câu q5)". Giữ `05:267` VI "gần đèn nhất" (khớp EN "closest to the light").

### designer (10/12)
- **`08 q2.q2_cloud`**: mục riêng, nguồn "Cumulus congestus clouds (27075262952)", HO JJ, **CC0 1.0**, https://commons.wikimedia.org/wiki/File:Cumulus_congestus_clouds_(27075262952).jpg (chép nguyên từ `cay-song-the-nao/re-hut-nuoc w3_cloud`, SK-157 đã mở trang gốc). Crop vuông `{0.2, 0, 0.667, 1}` ra 1024x1023: xem bằng mắt, cụm mây trắng nằm trọn giữa, trời xanh đậm, đẹp cho thẻ 1:1, giữ nguyên. Khớp alt "A white cloud in the sky".
- Đã sửa dòng `image.brief` của `q2_cloud` ở `08-cau-vong-anh-sang-co-nhieu-mau.md` thành "Mục riêng `q2_cloud`, cùng nguồn CC0 với `w3_cloud` ...", hết câu "Dùng lại hình `w3_cloud`". Chữ bé không đổi.
- `images check` anh-sang-bong-va-cau-vong: 8 file, lệch khung 0, image_small 0, thiếu 0, image_reused 0.

### tester rubric vòng 1 (10/12)
(tester; chỉ đọc, không sửa `content/`, không tts/build/simulator. Đọc đủ 8 bài và `_topic.md`; chấm đủ K1–K16 cả 8 bài (bắt buộc 01, 04, 06, 08). Chạy `terms` (khớp dev), grep chữ cấm, grep an toàn; không chạy lại `validate`, không đếm lại câu ≤ 10 từ và K14 (dùng số máy của dev pha A). Dòng = số dòng file bài hiện tại (lệch +5…+7 so với số dòng trong "dev số trước"). Mức theo `docs/learning-philosophy.md` mục 6: nặng = K1, K3, K4, K5, K8, K10, K14, nhạy cảm, sai dữ kiện.)

**Lưới K1–K16** (Đ = đạt · nhẹ · NẶNG; DK = đúng dữ kiện khoa học; G = chữ cấm, an toàn G3, G5)
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 | DK | G |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (2) | Đ | Đ | nhẹ | Đ |
| 02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ | Đ | Đ (1) | Đ | Đ | Đ | Đ |
| 03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (2) | Đ | Đ | nhẹ | Đ |
| 04 | Đ (miễn đã nhận) | nhẹ | Đ (miễn đã nhận) | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ (3) | Đ | Đ | Đ | Đ |
| 05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ | Đ | Đ (2; group 3 đã nhận) | Đ | Đ | Đ | Đ |
| 06 | Đ | Đ | nhẹ | Đ | Đ | Đ | nhẹ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (1) | Đ | Đ | nhẹ | Đ |
| 07 | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ | Đ (1) | Đ | Đ | **NẶNG** | Đ |
| 08 | Đ | Đ | Đ | **NẶNG** | Đ | nhẹ | nhẹ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ (1) | Đ | Đ | nhẹ | Đ |

**KẾT LUẬN: KHÔNG ĐẠT vòng 1.** 2 lỗi nặng (đều sửa trong vài dòng): 08 K4 (N), 07 dữ kiện (N, kéo theo `_topic.md` → M). Lỗi nặng theo người: **M 0 · N 2**. Lỗi nhẹ: **M 11 · N 13** (bảng dưới). Bài 01–05 và 06 không có lỗi nặng.

**Lỗi nặng**
| # | Bài · cột | file:dòng · trích | Lý do | Đề xuất | Người |
| --- | --- | --- | --- | --- | --- |
| N-A | 08 · K4 | `08:156–171` ô Raindrops; `08:137` ô Hidden colours. "Raindrops split sunlight into colours" và "it hides a mix of colours" không có so sánh đời thường nào; dòng tự chấm `08:35` bỏ K4; không có dòng `>` "không có so sánh an toàn". Ô Hidden chỉ cho thấy lăng kính (ảnh), ô Raindrops không nối giọt mưa với lăng kính. Mục tiêu ticket (dòng 24) liệt kê đúng hai ý này là ý cần so sánh | Hai ý bé không thấy bên trong ánh nắng và giọt nước; K4 nặng. Cầu nối sẵn có và đúng khoa học là giọt mưa làm việc như lăng kính tí hon | Đổi `fact` ô Raindrops `08:158–159` thành EN "Each raindrop works like a tiny prism." · VI "Mỗi giọt mưa giống như một lăng kính tí hon." (7 từ; bỏ fact cũ "just one colour", ý khó K15, không câu nào dựa vào). Thêm `> [CẦN KIỂM]` so sánh mới (chỗ khác thật: giọt tròn, màu tách nhờ ánh sáng đi vào rồi hắt ra mặt sau; ví dụ không nói). Không đổi nhãn, câu chính: ghép ý chính giữ [1,2,3]; `version` explore đã 2 (HEAD+1), giữ. Cập nhật dòng tự chấm có K4 | N |
| N-B | 07 · DK | `07:134` (câu chính ô Everything reflects) "Light bounces off everything we can see."; `07:27` ý chính 1; `07:131` nhãn "Everything reflects"; `07:559–560` `explanation_correct` q6 "Everything we see reflects light."; `_topic.md:95–96` `correction` `only_shiny_things_reflect` | Sai với nguồn sáng: Mặt Trời, sét, đom đóm ta thấy vì ánh sáng của chính chúng đi vào mắt, không hắt từ vật. Bài 02 vừa dạy "tự phát sáng" và 07 w2 (`07:73`) hỏi đom đóm ngay trước ô này; bé 9 tuổi sẽ hỏi "đom đóm cũng hắt ánh sáng à?" | EN "Light bounces off most things we can see." · VI "Ánh sáng hắt lại từ hầu hết các vật ta nhìn thấy." (đổi cả ý chính 1). Nhãn "Most things reflect" · "Hầu hết vật hắt sáng". `07:559` "Most things we see reflect light. Smooth things show clear pictures." + `_topic.md` `correction` cùng chữ (SK-047: `explanation_correct` = `correction`). Đổi nghĩa câu chính → `version` explore 1 → 2 (HEAD+1). Dev chạy lại `--key-points` 07 (đang [1,2,4], dòng 784 `QuizWaveOneTests`; đổi nhãn có thể làm lệch); ios-dev xem. SK-159 chỉ mượn ảnh `explore_everything`, không trích câu này | N (07); M (`_topic.md:95–96`) |

**Lỗi nhẹ → content-editor M (01–04, `_topic.md`)**
| # | Bài · cột | file:dòng · trích | Đề xuất |
| --- | --- | --- | --- |
| M1 | 01 · K3 | `01:222` câu chính ô Into our eyes: "bounces" (thuật ngữ K14) mở câu trước khi có phần tả; "like a ball" ở ví dụ 1 `01:230` đến sau | Có thể nhận (từ thường, máy xếp 2). Nếu sửa: ví dụ 1 lên trước hoặc nói "Light goes from things into our eyes. It bounces off them first" (không cần nếu pm nhận) |
| M2 | 01 · DK nhẹ | `01:186` fact "An owl's eyes are so big they cannot turn." nguyên nhân sai: mắt cú hình ống, gắn chặt trong hốc mắt, không phải "to quá nên không quay" | "An owl's eyes are fixed, so it turns its whole head." · "Mắt cú không đảo được, nên cú xoay cả cái đầu." (K13) |
| M3 | 01 · K11 | `01:400–416` q2 thẻ "salty", "sticky": lựa chọn lấp chỗ ("ánh sáng dính / mặn"). M đã tự ghi | Giữ (ảnh `q2_salty` đang được bài khác mượn); nhẹ, không bắt sửa |
| M4 | 02 · K10 | Chơi `02:289–297` thẻ Hot lava, `:309–317` Shiny beetle, `:329–337` Dewdrops: ô Học không nói dung nham, bọ cánh cứng, sương; lava chỉ có ở từ vựng `02:633` và feedback thẻ. Luật nói thẻ Chơi chỉ dùng điều ô Học bài này | Thay ví dụ 2 ô Lightning `02:193–194` ("its light comes and goes in a blink") bằng "very hot lava glows like this, too" (8 từ) để lava có ở ô Học; beetle và dew dùng phép thử "trong tối nó có sáng không" của ô Bounced (ví dụ 3, `:233`) nên giữ |
| M5 | 02 · K11 | `02:402–404`, `:420–436` q2 "A firefly is a tiny rock/leaf with wings" (lựa chọn lấp chỗ); `02:466–493` q3 "shiny seashell", "sparkling icicle" (ngoài Học, lấp chỗ) | Nhẹ. Nếu sửa: q2 thẻ sai đổi thành "light" loại từ cùng nghĩa gần ("star", "cloud": có ở bài) ; q3 đổi vỏ ốc/cột băng thành "snow", "water" (có ở ô Bounced `02:221`) |
| M6 | 03 · K11 | `03:417–426` q3_spiral "a curly snail shell": vô lý lấp chỗ | Nhận, ảnh đang được `am-thanh/01` mượn; không đổi |
| M7 | 03 · DK nhẹ | `03:494–507` q5 "A cave turns a corner. Sunlight shines past the bend." + `explanation_correct` "so the bend stays dark": hang thật vẫn sáng mờ sau khúc rẽ vì ánh sáng hắt từ vách; "stays dark" đơn giản quá | Câu EN "A cave turns a corner. A sunbeam curves round the bend." (Sai); `explanation_correct` "Light goes straight, so a beam cannot curve round." Đổi bảng `_topic.md:377` cho khớp. Cùng nghĩa với đáp án Sai: giữ `version` |
| M8 | 04 · K2 | `04:194` fact ô Opaque "Deep down, even clear water lets no light through." mâu thuẫn với ô 1 (nước trong là trong suốt): bé hỏi "vậy nước trong có chắn sáng không?" | Đổi sang ý cùng ô: "Cave walls are opaque, so deep caves stay dark." · "Vách hang chắn sáng, nên hang sâu tối đen." (nối bài 01) |
| M9 | 04 · K6 | `04:172` "Light glows through thin petals, but shapes look blurry. They are translucent." hai mệnh đề nối "but" (và `04:29` ý chính 2) | Nhẹ; nhận nếu pm coi "but" đối lập trong một ý là một câu. Nếu sửa: "Thin petals glow, but shapes look blurry." |
| M10 | 04 · K12, K13 | `04:428` hint q3 "Light glows through, but shapes are not clear." chép gần nguyên câu hỏi `:421`; `04:430` `explanation_correct` "Light glows through them, but shapes look blurry." chép câu hỏi, không có "vì" | Hint: "Think of a petal held up to the sun." · explanation: "Petals and fog scatter light, so shapes look blurry." hoặc dùng so sánh sương mù ở `04:182` |
| M11 | `_topic.md` | (a) `_topic.md:307` "Torch · đèn pin chỉ ở bài 5 (Chơi, câu q5)" còn bản cũ, lệch `:283` "(ô Học, Chơi, câu q5)"; (b) bảng Đáp án Đúng/Sai (`_topic.md:360–389`) thiếu 08 q1 "To see a rainbow, we need sunshine and rain." (Đúng) nên "hai mươi sáu câu, mười bốn Đúng, mười hai Sai" (`:389`) sai: đếm file là 27 câu, 16 Đúng, 11 Sai | Sửa `:307` cho khớp `:283`; thêm dòng 08 q1 vào bảng, sửa tổng thành 27/16/11 (sau khi N-B và M7 không đổi đáp án) |

**Lỗi nhẹ → content-editor N (05–08)**
| # | Bài · cột | file:dòng · trích | Đề xuất |
| --- | --- | --- | --- |
| N1 | 05 · K10 | `05:392–448` q3 "Which one makes the darkest shadow?": đáp án đúng "tortoise shell" và ba lựa chọn sai (băng, lá mỏng, sương mù) chỉ phân loại được bằng bài 04 (mai rùa, băng trong, sương), không có ở ô Học bài 05 (ô Blocking light ví dụ 3 chỉ nói "opaque things make the darkest shadows"). Cùng chủ đề và là điều bé vừa học hôm trước (w1 ôn opaque), nên tôi xếp nhẹ; luật chữ "của bài này" đọc nghiêm thì nặng → pm quyết | Muốn đạt chắc: ví dụ 3 ô Blocking `05:152` "a thick shell makes the darkest shadow" hoặc dòng `>` pm nhận "q3 là câu nối bài 04" |
| N2 | 05 · K11 | `05:382–389` q2 thẻ "smell" (con cáo đánh hơi): lựa chọn lấp chỗ; `05:361` `explanation_wrong` "Shadows have no colour or smell." | Nhẹ; đổi "smell" thành "size" hoặc "shape" thì thành bẫy thật (bài này dạy hình dạng) |
| N3 | 06 · K7 | `06:113` `feedback_false.vi` "ngày và đêm có là do Trái Đất quay." (lỗi gõ) | "ngày và đêm là do Trái Đất quay." |
| N4 | 06 · K3 | `06:197` fact "Sundials tell the time using a moving shadow." tên `sundial` đứng trước phần tả | "A moving shadow can tell the time, like a sundial." · "Một cái bóng di chuyển có thể chỉ giờ, như đồng hồ mặt trời." |
| N5 | 06 · K10 | Chơi `06:280–287` thẻ Night: "no light, no shadow" là ý bài 05; ô Học 06 không nói | Ví dụ 3 ô The Sun's path `06:148`: "it sets in the west, and shadows vanish" · "Mặt Trời lặn ở phía tây, bóng biến mất" |
| N6 | 06, 07, 08 · K12 (hint lộ đáp án, SK-047) | `06:56` hint w1 "Which moth is closest to the light?" = đúng nhãn đáp án `06:87`; `06:465` q4 "As the Sun climbs, the shadow gets shorter." nói luôn quy luật xếp (nhãn thẻ còn ghi cả giờ); `06:513` q5 "Is the shadow on the Sun's side, or opposite?" hỏi lại nhị phân; `07:325` q1 "Look for still, smooth water." = đáp án "a still lake"; `07:477` q4 "Ripples come after the splash, then fade away." cho cả thứ tự; `08:463` q4 "Red is outside. Violet is inside." cho đầu và cuối | `06:56` "Think how far each moth is from the light." · `06:465` "Think of a tree's shadow just after sunrise." · `06:513` "Think where the tree blocks the light." · `07:325` "Which one could you use to see your face?" · `07:477` "Think what a splash does to still water." · `08:463` "Think of the bands, from the outside in." Ghi chú: ticket (dòng 148) gọi lỗi này là "K4"; theo rubric 1.1 đây là K12 (nhẹ). Nếu pm giữ cách gọi của ticket thì nặng |
| N7 | 06, 07 · K11 | `06:381–397` q2 thẻ "smell", "taste"; `07:391–407` q2 thẻ "melt", "grow" ("water cannot melt trees"): lựa chọn lấp chỗ | Nhẹ; giữ nếu cần khuôn câu Từ mới |
| N8 | 06 · DK nhẹ | `06:612–613` thẻ Ngày không bóng "Near the equator, some noons have almost no shadows." Ảnh chọn ở Lahaina (21 độ Bắc, không gần xích đạo); ngày không bóng xảy ra trong vùng nhiệt đới. [CẦN KIỂM] `06:617` đã nêu | "In the tropics, a few noons have almost no shadows." · "Ở vùng nhiệt đới, có vài buổi trưa gần như không có bóng." (cả `_topic.md` bảng Thẻ thưởng, hàng 6, → M) |
| N9 | 07 · K3 | `07:193` câu chính ô Ripples và `07:31` ý chính 3: `ripple` (từ vựng extra) mở câu trước khi có phần tả; ví dụ 2 `:203` mới nói "wind makes ripples" | "Little waves and rough surfaces break the picture up." · "Sóng nhỏ và mặt sần sùi làm hình phản chiếu vỡ ra."; ví dụ 2 "wind makes ripples, or little waves". Đổi câu chính: dev chạy lại `--key-points` 07 |
| N10 | 07 · DK nhẹ | `07:176` fact "Elephants and magpies can recognise themselves in mirrors." chim ác là còn tranh luận (ghi ở `07:178`), nói chắc quá | "Elephants can recognise themselves in mirrors." · "Voi nhận ra chính mình trong gương." |
| N11 | 08 · K6 | `08:137` (và `08:28` ý chính 1) "Sunlight looks white, but it hides a mix of colours." hai mệnh đề nối "but" | Nhẹ; nhận nếu pm coi là một câu. Nếu tách: "Sunlight looks white. It hides a mix of colours." (giữ cụm "hides a mix of colours" cho SK-159) |
| N12 | 08 · K7 | `08:474`, `:495` nhãn VI q4 "xanh lục", "xanh lam" lệch ô Colour order `08:185` "lục, lam" | Thống nhất: ô `08:185` "đỏ, cam, vàng, xanh lục, xanh lam, tím" (clip VI đọc sai "lục", "lam" hay gặp) |
| N13 | 08 · DK nhẹ | `08:178–179` fact "Red is always on the outside of a rainbow." và `08:186` "the order never changes": đúng với cầu vồng chính; cầu vồng phụ đảo ngược, bé thấy cầu vồng đôi sẽ hỏi (đã trong `_topic` Còn mở 3) | "In a main rainbow, red is always on the outside." hoặc giữ và để Duy duyệt ở `cho-duy.md` mục 9 |

**Góp ý (không tính lỗi)**
- Cả chủ đề: câu Từ mới có `explanation_correct` chỉ điền lại chữ vào câu hỏi (01 q2, 04 q2, 08 q2 `08:361` "Yes! Sunlight is a mix of colours."); chấp nhận theo khuôn.
- `03:139` fact "Nothing in the universe travels faster than light." lệch ý bài (K2), không có mốc; thay bằng ý có thể thấy (đốm nắng tròn đã có ở ô Gaps).
- q3 `multi_choice` có một đáp án đúng (01, 05, 08) mà `instruction` vẫn "Pick all the right answers": đúng bảng `_topic.md` (SK-047), nhưng bé đọc "all" rồi thấy một; cân nhắc dòng chữ "Pick the right answer" khi một đáp án (→ dev/ios-dev, không phải nội dung).
- 07 q3 "sand" dựa chữ "rough" (N đã ghi): giữ.

**K14 (`terms` tôi chạy lại, khớp dev)**: 01 2 · 02 1 · 03 2 · 04 3 · 05 2 (group 3, `moth`, đã nhận) · 06 1 · 07 1 · 08 1; 0 bài vượt trần. Không chạy lại nhóm Discoverer/Scientist (dùng số của dev pha A).

**Chữ cấm** (grep bỏ dòng `>`, `image.brief`, `thinking_tool`, mục Ghi chú; kể cả `alt`): refraction, khúc xạ, wavelength, bước sóng, photon, spectrum, quang phổ, retina, võng mạc, lens, thấu kính, góc tới, laser, candle, nến, flame, gương vỡ, broken mirror, lửa, `fire` (từ độc lập), map, bản đồ: **0 hit**. `glass`/`thuỷ tinh`: chỉ thẻ "Glass frog" `04:622–630` (phiên chính đã nhận). `torch`/`đèn pin`: chỉ bài 05 (alt ô Học `05:203–204`, Chơi `:237–288`, q5 `:503–507`); bài 06 chỉ còn khoá `w1_torch` `06:85` (id, không hiện). Đèn pin luôn trên đá chiếu vào vách, ếch quay lưng (`05:505`): 0 chiếu vào mắt.

**An toàn G3**: Mặt Trời `02:174–175` ("never look straight at the Sun" · "không bao giờ nhìn thẳng vào Mặt Trời", ví dụ 3 ô The Sun) đúng chỗ; bài 06: 0 câu bảo nhìn Mặt Trời (grep "look at the Sun/nhìn ... Mặt Trời": chỉ có câu SAI của q5 bài 08); bài 08 `08:169–170` "turn your back to the Sun to see it" · "quay lưng về Mặt Trời thì mới thấy cầu vồng" đúng chỗ; q5 `08:512–523` dùng "face the Sun" làm câu Sai và giải thích "Turn your back to the Sun": đạt, không bảo bé nhìn. Lăng kính chỉ là ảnh (`08:142`). 0 câu chiếu đèn vào mắt. Dung nham chỉ ảnh xa. Không câu Khởi động hay Quiz nào hỏi về an toàn. Không rủ bắt đom đóm, chạm sứa, bắt ếch.

**Ví dụ theo châu lục** (theo `image.brief`, `alt`, thẻ thưởng; ảnh "đã chọn" chưa mở lại; chữ bé đọc hầu như không nêu tên nơi, chỉ `Uyuni` `07:620`)
| Bài | Ví dụ (tạm theo châu lục) |
| --- | --- |
| 01 | Á: đồng hoa, khỉ lùn tarsier (Philippines/Indonesia, thẻ) · Bắc Mỹ: cá hang mù (Mexico) · khắp nơi: cú, ếch, bướm, hang. Châu Phi, Úc: chưa có (M báo đúng) |
| 02 | Châu Đại Dương: ấu trùng phát sáng New Zealand/Úc (thẻ) · Bắc Mỹ/Đại Dương: dung nham Hawaii · Á: sóng phát sáng (Maldives) · khắp nơi: đom đóm, sét, nấm, tuyết |
| 03 | Nam Mỹ: khỉ mũ, rừng mưa · Âu: cáo · khắp nơi: cá nhám voi, tia nắng qua hang, qua mây |
| 04 | Trung/Nam Mỹ: ếch thuỷ tinh (thẻ) · Âu: vách đá phấn (Seven Sisters) · khắp nơi: sứa, chuồn chuồn, rùa cạn, sương rừng thông |
| 05 | **Châu Phi: cây keo thảo nguyên, diệc đen (thẻ)** · Á/Trung Đông: lạc đà sa mạc · khắp nơi: bóng mây, bướm đêm |
| 06 | Bắc Âu/Bắc cực: cây trên tuyết, Mặt Trời không lặn vùng cực · Âu: Balos (Hy Lạp) · Hawaii: Lahaina (thẻ) · **Châu Phi: ngựa vằn (vườn thú)** · vùng nhiệt đới: dừa |
| 07 | Nam Mỹ: Salar de Uyuni (Bolivia, thẻ) · Âu: vách đá cát, chim ác là · Châu Phi/Á: voi · khắp nơi: diệc, vũng nước, mặt băng, mèo |
| 08 | Nam Mỹ/Châu Phi: thác Iguazu hay Victoria (brief) · Bắc Mỹ: Yosemite (thẻ moonbow, brief) · Âu: oải hương · Nam Mỹ: bướm Morpho · đầm lầy |
Cả chủ đề: **≥ 5 châu lục** (Á, Âu, Bắc Mỹ, Nam Mỹ, Châu Phi, Châu Đại Dương). Châu Phi và Úc/Châu Đại Dương nằm ở 02, 05, 06, 07, 08: nhẹ cho 01–04, không cần thêm. 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.

**Quiz chỉ hỏi điều ô Học đã dạy (K10)**: 01, 03, 04, 07, 08 đạt (`dựa trên ô` đúng; q6 Na bài 04 có chỗ dựa `04:202` "white rocks block all the light"; bài 08 năm thẻ Chơi có chỗ dựa ô Raindrops). Lỗi nhẹ: M4 (02, Chơi), N1 (05 q3), N5 (06 Chơi).

**Khởi động trỏ bài viết lại** (đọc nguồn): 01 w1 ↔ `cay-thich-nghi` câu 3 ("Water lilies have floating leaves that catch sunlight.") khớp; 01 w2 ↔ `la-lam-thuc-an` ý 1 ("Green leaves spread out to catch sunlight.") khớp; 01 w3 ↔ `bien-sau-toi-tam` ("Deeper water is darker.") khớp; 02 w2 ↔ `thi-nghiem-cay` (cây vàng nhợt) khớp; 04 w2 ↔ `suong-may` ("Clouds and fog are made of tiny drops of water.") khớp; 05 w2 ↔ `thi-nghiem-cay` ý 2 ("A fair test changes one thing.") khớp (hỏi "only one thing": cùng nghĩa). 02 w3, 03 w2, 06 w2: hỏi điều bài gốc dạy, không chữ cấm; không đọc lại bài gốc từng dòng.

**Câu *Âm thanh* (SK-159) trỏ vào #12: vẫn đúng ý**
| Câu trỏ tới | Dòng nay | Kết quả |
| --- | --- | --- |
| 02 ô The Sun (hình `explore_sun`) | `02:162` "The Sun makes its own light." | Đúng. `am-thanh` không trích "light source"/câu ô này (grep 0); chỉ mượn ảnh (04 `explore_sun`) |
| 03 `explore_beams` | `03:137` "Sunbeams look straight. Light travels in straight lines." (giữ nguyên) | Đúng với `am-thanh/01` w2 "Which one shows the path light takes?" (tia nắng thẳng; lựa chọn "curly snail shell" cùng `q3_spiral`) |
| 02 `explore_bounced` | `02:221` "Many bright things only bounce light, like water and snow." (giữ nguyên) | Đúng với `am-thanh/04` w2 "Which one only bounces light?" (núi tuyết; sai: đom đóm, dung nham) |
| 07 `explore_still` | `07:155` "Smooth, still water reflects a clear picture, like a mirror." (giữ nguyên) | Đúng với `am-thanh/06` w2 (diệc ao lặng; sai: hồ có gió, vỏ cây) |
| 08 `explore_white` | `08:137` "Sunlight looks white, but it hides a mix of colours." | Đúng với `am-thanh/01` w1 "Sunlight hides a mix of colours." (Đúng); hint "prism" khớp ví dụ 1–2 `08:145–148`; explanation "Raindrops split sunlight…" khớp ô Raindrops. Nếu N-A/N11 đổi: giữ cụm "hides a mix of colours" và không đụng câu chính ô Raindrops |
Sửa N-B đổi `07:134` (ô Everything reflects): SK-159 chỉ mượn ảnh `explore_everything` (`07:613`), không trích câu: không báo O, P ngoài việc báo ngày.

**Chưa kiểm**: ảnh thật (chọn đúng alt/brief, cầu vồng đỏ ngoài tím trong, bóng ngả ngược Mặt Trời trong ảnh), nguồn `[CẦN KIỂM]` (chưa mở), TTS/ASR VI, `validate` chạy lại sau sửa, test iOS, simulator. Số từ ≤ 10 và K14 dùng số máy dev pha A.

**Vòng 2 cần tester chấm lại**: 07 và 08 đủ K1–K16 (cả hai đổi câu chính hay fact), cộng mọi dòng ở bảng nhẹ mà người sửa chọn đổi; các bài còn lại soát lại K3, K5, K8, K10, K13 ở dòng đổi.

### phiên chính sau tester vòng 1 (10/12)
- Nhận hai lỗi nặng của N: N-A (08 K4: theo đề xuất tester, `fact` 08:158 "Each raindrop works like a tiny prism." + `[CẦN KIỂM]`), N-B (07 "everything" → "most things" ở cả bốn chỗ + `_topic.md:95–96` (M); `explore` 07 version 1 → 2).
- **05 q3:** xếp **nhẹ** (ôn bài trước hợp K11), nhưng N vẫn sửa theo thứ tự ưu tiên đã chốt ở lô 9: 1) đổi lời câu hỏi/hint để nhắc lại ý "vật chắn sáng" ngay trong câu; 2) nếu không được thì thêm một mệnh đề ở ô Học 05.
- **Hint lộ đáp án:** theo rubric 1.1 là K12 (nhẹ); dòng 148 ticket gọi "K4" là nhầm tên. Dù nhẹ, N sửa cả sáu hint (`06:56`, `06:465`, `06:513`, `07:325`, `07:477`, `08:463`) ở vòng 2.
- Vòng 2: M, N sửa mọi lỗi nhẹ rẻ (lỗi gõ, fact "gần xích đạo", K11 lựa chọn lấp chỗ, `_topic.md` lệch/tổng số câu); nhẹ nào để lại thì ghi lý do. Tester vòng 2 chấm lại đủ lưới cho 07, 08 và các ô đổi.

### content-editor M vòng 2 (10/12)
(M; vẫn không có công cụ chạy lệnh, `validate`/`terms` chưa chạy; đếm tay. Không đổi đáp án hay lựa chọn: không bump `version`, mọi khối còn HEAD. Không ảnh mới.)

**Đã sửa**
- **M2** 01 `fact` ô Dim light: "An owl's eyes are fixed, so it turns its head." · "Mắt cú không đảo được, nên cú xoay cả cái đầu." (9 từ, có "vì" K13; sửa nguyên nhân sai).
- **M4** 02 ô Lightning ví dụ hai: "very hot lava glows like this, too" · "dung nham rất nóng cũng phát sáng như thế" (thay "its light comes and goes in a blink"): dung nham có ở ô Học. Bọ cánh cứng, giọt sương: **giữ**, không thêm chữ vì ví dụ ba ô Bounced ("ask: would it still shine in the dark?") là phép thử cho mọi vật lấp lánh và thẻ Chơi có `feedback` nói đúng phép thử ấy; thêm nữa thì ô Bounced vượt ba ví dụ hay mất so sánh quả bóng.
- **M7** 03 q5: "A cave turns a corner. A sunbeam curves round the bend." (vẫn **Sai**); `explanation_correct` "Light goes straight, so a beam cannot curve round." · "…nên tia nắng không cong theo khúc rẽ được." Bảng Đúng/Sai `_topic.md` khớp. Cùng nghĩa, cùng đáp án: giữ `version`.
- **M8** 04 `fact` ô Opaque: "Cave walls are opaque, so deep caves stay dark." · "Vách hang chắn sáng, nên hang sâu tối đen." (9 từ); hết mâu thuẫn với ô Transparent; xoá [CẦN KIỂM] về nước sâu (dòng `>` mới giải thích).
- **M10** 04 hint q3 "Think of a leaf held up to the sun." (không dùng "petal", đáp án đúng); `explanation_correct` q3 "Yes! Like thick fog, they pass light but blur shapes." (có so sánh sương mù của ô Translucent, không chép câu hỏi).
- **M11** `_topic.md`: (a) dòng "Torch · đèn pin" ở Chữ cấm khớp bảng Tên gọi: "(ô Học, Chơi, câu q5)"; (b) thêm 08 q1 "To see a rainbow, we need sunshine and rain." · Đúng vào bảng Đáp án Đúng/Sai; tổng **27 câu, 16 Đúng, 11 Sai**; (c) `correction` `only_shiny_things_reflect`: "Most things we see reflect light. Smooth things show clear pictures." · "Hầu hết vật ta nhìn thấy hắt lại ánh sáng. Vật nhẵn cho hình rõ." (khớp `explanation_correct` q6 bài 07 theo đề xuất của tester cho N-B; N cần đối chiếu cùng chữ).

**Để lại (có lý do)**
- **M1** 01 K3 (câu chính ô Into our eyes có "bounces" trước phần tả): để, từ thường, máy xếp bounce vào 2/3; ví dụ một đã có so sánh quả bóng và ô trước đã tả ánh sáng đi tới vật. Xin tester xếp nhẹ.
- **M3, M5** K11 ở 01 q2 ("salty", "sticky"), 02 q2 ("rock", "leaf") và 02 q3 ("shiny seashell", "sparkling icicle"): để. Sửa thì phải đổi lựa chọn kèm ảnh mới hay đổi khoá ảnh đang bị bài khác mượn (01 `q2_salty` ← *Nước đổi dạng* và bài 04; 02 `q3_ice` ← bài 04 `tray_icicle`; "snow", "water" tạo trùng ảnh Chơi, hình câu q6 của chính bài 02, trái luật ảnh 11). Đây là kiểu câu Từ mới và q3 hai-đáp-án; làm ở lô sau nếu pm muốn, kèm designer.
- **M6** 03 q3 "curly snail shell": ảnh `q3_spiral` đang được `am-thanh/01` mượn; để như tester nhận.
- **M9** 04 K6 "but" trong một câu (ô Translucent, ý chính 2): để, một ý đối lập (cho ánh sáng qua mà làm nhoè); tách thì đổi ý chính và câu chính 04, ghép ý phải đo lại, không đáng cho lỗi nhẹ.
- Góp ý `03:139` fact "Nothing in the universe travels faster than light.": để (không tính lỗi); chưa có ý thay đủ chắc, nếu pm muốn đổi thì dùng đốm nắng tròn ở ô Gaps.

**Cho tester vòng 2**: soát lại K10, K13 ở 02 (ô Lightning ví dụ hai, giải thích), K2, K10 ở 04 (fact ô Opaque, hint, giải thích q3), K13 ở 03 q5, K3 ở 01 ô Into our eyes.
**Cho dev**: ghép ý chính không đổi so với vòng 1 (không đổi nhãn, câu chính ở vòng này). Số từ mới thêm ≤ 10 (đếm tay).

### content-editor N vòng 2 (10/12)
(N; vẫn không có công cụ chạy lệnh: `validate`, `terms`, `--key-points` chưa chạy, số từ đếm tay. Không ảnh mới.)

**Hai lỗi nặng**
- **N-A (08, K4):** `fact` ô Raindrops → "Each raindrop works like a tiny prism." · "Mỗi giọt mưa giống như một lăng kính tí hon." (7 từ), kèm `> [CẦN KIỂM]` so sánh mới (giọt tròn, màu tách nhờ đi vào rồi hắt ra mặt sau; ví dụ không nói). Sửa dòng tự chấm: thêm K4 đạt. Câu chính và nhãn không đổi; `explore` 08 vẫn version 2.
- **N-B (07):** "everything" → "most things" ở ý chính 1 ("Light bounces off most things we can see." · "…hầu hết các vật ta nhìn thấy."), câu chính ô một (cùng chữ), nhãn ô ("Most things reflect" · "Hầu hết vật hắt sáng"), `explanation_correct` q6 ("Most things we see reflect light. Smooth things show clear pictures." · "Hầu hết vật ta nhìn thấy đều hắt lại ánh sáng. Vật nhẵn cho hình rõ."), cả các dòng `dựa trên`. Khớp `correction` M đã sửa. **`explore` 07 version 1 → 2** (HEAD + 1): câu chính ô một đổi nghĩa (nguồn sáng tự phát không hắt), nhãn đổi, ô Ripples đổi câu chính (N9).

**05 q3 (nhẹ N1):** lời câu hỏi nay nhắc ý ngay trong câu: "Opaque things block light. Which makes the darkest shadow?" · "Vật chắn sáng chặn ánh sáng. Thứ nào tạo ra bóng tối nhất?" (hai câu, 4 và 5 từ). Cùng nghĩa, đáp án đúng, lựa chọn giữ: giữ `version`.

**Sáu hint (K12), đúng chữ tester đề xuất**
- 06 w1 "Think how far each moth is from the light." · 06 q4 "Think of a tree's shadow just after sunrise." · 06 q5 "Think where the tree blocks the light."
- 07 q1 "Which one could you use to see your face?" · 07 q4 "Think what a splash does to still water."
- 08 q4 "Think of the bands, from the outside in."
(VI tương ứng, đã đổi cả hai ngôn ngữ; không bump `version` vì hint không đổi đáp án.)

**Lỗi nhẹ đã sửa**
- N3 06 lỗi gõ: "ngày và đêm là do Trái Đất quay."
- N4 06 fact ô Opposite sides: "A moving shadow can tell the time, like a sundial." (`sundial` sau phần tả).
- N5 06 ô The Sun's path ví dụ ba: "it sets in the west, and shadows vanish" · "Mặt Trời lặn ở phía tây, bóng biến mất" (chỗ dựa cho thẻ Night).
- N8 06 thẻ Ngày không bóng: "In the tropics, a few noons have almost no shadows." · "Ở vùng nhiệt đới, có vài buổi trưa gần như không có bóng." → **content-editor M**: `_topic.md` bảng Thẻ thưởng hàng 6 đổi cùng chữ.
- N9 07 ô Ripples và ý chính 3: "Little waves and rough surfaces break the picture up." · "Sóng nhỏ và mặt sần sùi làm hình phản chiếu vỡ ra."; ví dụ hai "wind makes ripples, or little waves". Từ `ripple` vẫn là nhãn ô và từ vựng extra. **Dev chạy lại `--key-points` 07** (ý 3 ghép ô Ripples, nhãn giữ).
- N10 07 fact ô Mirror: "Elephants can recognise themselves in mirrors." · "Voi nhận ra được chính mình trong gương." (bỏ chim ác là; dòng `[CẦN KIỂM]` còn nhắc chim ác là, để nguyên).
- N12 08 ô Colour order ví dụ một VI: "đỏ, cam, vàng, xanh lục, xanh lam, tím" (khớp nhãn q4).
- N13 08 fact ô Colour order: "In a main rainbow, red is on the outside." · "Ở cầu vồng chính, màu đỏ nằm ở mép ngoài." (bỏ "always"). Ví dụ hai "the order never changes" giữ: nói về thứ tự trong một cầu vồng; xin tester xếp nhẹ.

**Để lại (có lý do)**
- N2 05 q2 thẻ "smell" (con cáo): để; đổi thành "size", "shape" thì phải có ảnh mới cho thẻ.
- N7 06 q2 ("smell", "taste"), 07 q2 ("melt", "grow"): để, khuôn câu Từ mới (đổi cần ảnh mới hay đổi khoá ảnh đang mượn).
- N11 08 K6 "but" ở câu chính ô Hidden colours và ý chính 1: để; tách "Sunlight looks white. It hides a mix of colours." thì ý chính 1 thành hai câu, K9 vẫn ≤ 2 câu mỗi câu ≤ 10 từ, nhưng `am-thanh/01` đang bám đúng câu hiện tại; một ý đối lập (trông trắng, thật ra nhiều màu). Nếu pm muốn tách, đổi cả ô và ý chính một lần.

**Giữ ý cho SK-159:** `07:155` ô Still water (không đổi chữ); `08:137` ô Hidden colours (không đổi chữ vòng 2). 07 ô một đổi "everything" → "most things": SK-159 chỉ mượn ảnh `explore_everything`, khoá giữ.

**Cho tester vòng 2:** chấm lại đủ 07 (câu chính ô một, nhãn, ô Ripples, fact Mirror, q1, q4, q6) và 08 (ô Raindrops fact, ô Colour order, q4); soát 05 q3 (K10, K13), 06 (hint q4, q5, w1, ô The Sun's path, fact ô Opposite sides, thẻ thưởng).
**`[CẦN KIỂM]` mới vòng 2:** 08 ô Raindrops "giọt mưa như lăng kính tí hon".


### tester rubric vòng 2 (10/12)
(tester; chỉ đọc, không sửa `content/`, không tts/build/simulator, không chạy `validate`/`terms`; K14 và độ dài câu dùng số máy của dev pha A2. Dòng = số dòng file bài hiện tại. Mức theo `docs/learning-philosophy.md` mục 6.)

**KẾT LUẬN: ĐẠT vòng 2.** 0 lỗi nặng. Hai lỗi nặng vòng 1 đã hết (bằng chứng ngay dưới). Lỗi nhẹ còn lại: 13 ô trong lưới (mục 4), không cái nào chặn; ba cái mới do chữ sửa vòng 2 (V1, V2, V3) đã nằm trong số đó.

**1. Hai lỗi nặng**
- **N-A (08 K4) HẾT.** `08:158–159` fact ô Raindrops "Each raindrop works like a tiny prism." · "Mỗi giọt mưa giống như một lăng kính tí hon." Ảnh lăng kính ở ô Hidden colours (`08:142–144`, ví dụ 1–2 `:145–148`) nên bé đã thấy vật so sánh trước khi gặp giọt mưa. Đúng ở điểm được so (cả hai tách ánh sáng trắng thành nhiều màu); chỗ khác thật (giọt tròn, màu tách khi vào rồi hắt ra mặt sau) có dòng `>` ở `08:160–161`, ví dụ 1–2 `:165–168` nói chuỗi giản lược không dùng "khúc xạ". Hỏi "suy ra điều sai nào": bé có thể nghĩ giọt mưa có góc cạnh, vô hại. Dòng tự chấm `08:35` đã có K4. `explore` version 2 giữ (`08:128`). Không còn chữ cấm trong chữ bé đọc.
- **N-B (07) HẾT.** grep "everything|mọi vật" ở chữ bé đọc: 0 hit. Còn "most things / hầu hết" nhất quán ở ý chính 1 (`07:27–28`), câu chính ô một (`:135–136`), nhãn (`:132–133`), q6 `explanation_correct` (`:560–561`), `_topic.md:96` `correction` (cùng chữ, SK-047 khớp). `explore` `version: 2` (`07:125`) kèm dòng giải thích `:126`. Các chỗ còn "everything" chỉ là khoá `explore_everything` (id), không hiện. Fact ô một "The Moon reflects only a little…" không mâu thuẫn "most things".

**2. Lưới K1–K16 vòng 2** (đủ cho 07, 08; 01–06 soát ô và câu đã đổi, các ô còn lại giữ như vòng 1). Dán nguyên lưới ở mục 4.

Soát 07 (đủ lưới): K1 ô đầu mở bằng vách đá bé thấy nhờ ánh sáng hắt lại; "reflected" đặt tên sau khi ý tả (`:145`). K2 mỗi ô một ý. K3 `ripple` nay sau câu tả "Little waves…" (`:194`, `:204`). K4 hình phản chiếu có so sánh gương; "bounces it every which way" có dòng `>` `:150`. K5 câu trục `:117`, ô cuối trả lời. K8 đạt. K10 q1, q3, q4, q5, q6 đều có chỗ dựa. K11 q2 "melt/grow" nhẹ (N7 để lại). K12 q1, q4 hint mới đạt (trỏ cảnh quen, không lộ đáp án); q3 hint "Which ones are smooth and still?" dùng đúng cụm câu chính (nhẹ, mới). K13 đạt (q6 `explanation_correct` không có "vì" nhưng phải đúng chữ `correction`; nhận). K16 không số.
Soát 08 (đủ lưới): K1 ô đầu mở bằng ánh nắng trắng bé đã thấy. K3 `prism` chỉ ở ví dụ sau khi ý "hides a mix" đã nói. K5 câu trục `:118`, ô More rainbows trả lời. K6 "Sunlight looks white, but it hides…" nhẹ (N11). K7 N12 đã khớp "xanh lục, xanh lam" ở `:185`, `:475`, `:495`. K10 năm thẻ Chơi dựa ô Raindrops; q5 dựa ví dụ 3. K12 q4 hint "from the outside in" đạt; q3 hint `:405` "You need sunlight and water drops together." gần chép câu chính ô More rainbows (nhẹ, mới). K13 q6 `explanation_correct` chép lại ý (đúng `correction`, nhận). An toàn G3: "turn your back to the Sun" `:169–170`, q5 `:512–523`; lăng kính chỉ là ảnh. DK: cầu vồng chính đỏ ở ngoài đã giới hạn ở fact `:178`; fact "Each raindrop… prism", vòng tròn, moonbow đúng.
Soát các câu đổi ở bài khác: **05 q3** (`:396`) lời câu hỏi nay nhắc "Opaque things block light" nên K10 đỡ hẳn; còn phải biết mai rùa, băng, lá, sương mù là loại nào từ bài 04, xếp nhẹ, nhận (ôn bài hôm trước, w1 ôn opaque). **03 q5** (`:494–505`) K13 đạt ("so a beam cannot curve round"), đáp án Sai giữ. **Sáu hint**: 06 w1 `:56`, q4 `:465`, q5 `:513`; 07 q1 `:326`, q4 `:478`; 08 q4 `:463`: cả sáu không còn lộ đáp án, đều trỏ cảnh quen hay bước nghĩ (K12 đạt, SK-047 đạt). **Fact mới**: 01 `:186` cú (đúng, có "so"); 01 `:224` lỗ nhỏ đen; 04 `:194` vách hang chắn sáng, hết mâu thuẫn ô 1; 06 `:197` sundial đứng sau phần tả (K3 đạt); 06 `:148` ví dụ 3 "it sets in the west, and shadows vanish" cho thẻ Night (K10 đạt, "and" trong mẩu ví dụ, nhẹ K6 bỏ qua); 06 `:612` "In the tropics…" và `_topic.md:418` khớp. 06 `:113` lỗi gõ đã hết. 02 `:192` "very hot lava glows like this, too": lava có ở ô Học, K10 đạt.

**3. Lỗi nhẹ M, N để lại: nhận hay không**
| # | Nội dung | Quyết định | Lý do |
| --- | --- | --- | --- |
| M1 | 01 K3 "bounces" trước phần tả | Nhận | Từ thường, ví dụ 1 có quả bóng |
| M3, M5 | 01 q2 "salty/sticky", 02 q2 "rock/leaf", q3 "seashell/icicle" lấp chỗ | Nhận | Khuôn câu Từ mới; đổi phải đổi ảnh đang được bài khác mượn |
| M6 | 03 q3 "curly snail shell" | Nhận | Ảnh `q3_spiral` được `am-thanh/01` mượn |
| M9 | 04 K6 "but" ở ô Translucent | Nhận | Một ý đối lập; ghép ý chính đã đo, không đáng bump |
| M-03:139 | fact "Nothing… faster than light" lệch ý | Nhận (góp ý) | Không tính lỗi |
| N2, N7 | 05 q2 "smell", 06 q2 "smell/taste", 07 q2 "melt/grow" | Nhận | Như M3, M5 |
| N11 | 08 K6 "but" câu chính ô Hidden, ý chính 1 | Nhận | Một ý đối lập; `am-thanh/01` bám đúng câu này. Nếu sau này tách thì đổi cả ô và ý chính |
| N13 (còn) | 08 ví dụ 2 "the order never changes", ý chính 3 "always" | Nhận | Nói trong một cầu vồng; cầu vồng phụ đã ở `_topic.md` Còn mở 3 và fact ghi "main rainbow" |
| N1 (còn) | 05 q3 phụ thuộc phân loại bài 04 | Nhận | Xem mục 2 |

**Lỗi nhẹ mới (không chặn, content-editor xem khi rảnh; không cần vòng 3)**
| # | Bài · cột | file:dòng | Đề xuất |
| --- | --- | --- | --- |
| V1 | 08 · K12 | `08:405–406` hint q3 gần chép câu chính ô More | "Think what a waterfall throws into the air." · "Em nghĩ thác nước tung gì lên không." |
| V2 | 07 · K12 | `07:422–423` hint q3 dùng đúng cụm câu chính | "Which ones could show your face?" · "Thứ nào cho em thấy mặt mình?" |
| V3 | 04 · K13 | `04:430–431` "Like thick fog, they pass light…" mà sương mù cũng là một đáp án đúng (so sánh vật với chính nó) | "Yes! Petals and fog pass some light but blur shapes." · "Đúng rồi! Cánh hoa và sương mù cho một phần ánh sáng qua nhưng làm hình nhoè." |

**Góp ý (không tính lỗi)**
- `_topic.md:97` ("ánh sáng hắt lại từ mọi vật") và `:233` (hàng bài 7 "Mọi vật hắt lại ánh sáng") còn bản "mọi", đổi sang "hầu hết" cho khớp. Cùng kiểu: `07:33`, `:35` (dòng [CẦN KIỂM] "Mọi vật nhìn thấy được đều phản xạ"), `:119`, `:640`. Đây là ghi chú, bé không đọc; `:35` nên đổi vì nó khẳng định đúng điều đã bị sửa.
- `07:33` ghi "Bảy; mười; tám từ" cho ba ý chính; đếm tay giờ là 8; 10; 9. Dev A2 đo bằng máy, chỉ cập nhật ghi chú.
- q3 một đáp án đúng nhưng `instruction` "Pick all the right answers" (05, 08): giữ góp ý vòng 1 → dev/ios-dev.
- 08 ô Raindrops: ví dụ 3 "turn your back to the Sun" trả lời "đứng đâu" chứ không phải "tách màu thế nào"; K2 vẫn đạt vì nó là điều kiện "ta thấy cầu vồng" và q5, Chơi dựa vào đó.

**Chưa kiểm**: ảnh thật, nguồn `[CẦN KIỂM]` (kể cả mục mới "giọt mưa như lăng kính" `08:160`), TTS/ASR VI, `validate`/`--key-points` sau sửa (dev chạy lại cho 07 vì đổi câu chính ô một và ô Ripples; nhãn "Most things reflect" có thể làm lệch ghép [1,2,3]), K14 và độ dài câu (dev A2), test iOS, simulator.

**4. Lưới K1–K16 vòng 2, cả 8 bài** (Đ = đạt · nhẹ · NẶNG; DK = đúng dữ kiện; G = chữ cấm, an toàn G3, G5; K14 ghi số thuật ngữ theo máy dev pha A, chưa chạy lại)
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 | DK | G |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (2) | Đ | Đ | Đ | Đ |
| 02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (1) | Đ | Đ | Đ | Đ |
| 03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (2) | Đ | Đ | Đ | Đ |
| 04 | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ (3) | Đ | Đ | Đ | Đ |
| 05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ | Đ | Đ (2; group 3 đã nhận) | Đ | Đ | Đ | Đ |
| 06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (1) | Đ | Đ | Đ | Đ |
| 07 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | Đ | Đ (1) | Đ | Đ | Đ | Đ |
| 08 | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ (1) | Đ | Đ | Đ | Đ |

Tổng ô: 0 NẶNG · 13 nhẹ (01: 2 · 02: 1 · 03: 1 · 04: 2 · 05: 2 · 06: 1 · 07: 2 · 08: 2). Khác vòng 1: 01 DK, 02 K10, 03 DK, 04 K2/K12, 06 K3/K7/K10/K12/DK, 07 K3/K10/DK, 08 K4/K7/DK từ nhẹ/NẶNG lên Đ; 04 K13 và 07/08 K12 là ba ô nhẹ mới.

### phiên chính sau tester vòng 2 (10/12)
- Áp đúng chữ tester đề xuất cho V1 (`08:405–406`), V2 (`07:422–423`), V3 (`04:430–431`); sửa ghi chú `[CẦN KIỂM]` `07:35` ("Hầu hết vật…", vật tự phát sáng là ngoại lệ). Không đổi đáp án/lựa chọn, không bump version. Dev A3 đo lại.

### dev pha A2 (10/12)
(dev, so với HEAD `16ec959`, sau vòng 2 của M, N và sửa của phiên chính (`_topic.md:418`). Chỉ lệnh đọc: `ids`, `validate --min-app-version 0.4.0 --key-points`, `terms` (mặc định và `--unbold group`), `import --out` ra scratchpad, `kp.mjs` + `reference-engine.mjs`, `images check` (chạy sau cùng), `measure.py`, `ver.py`. Không `tts`, `build`, `run-vi.sh`, không sửa `content/*.md`, không đụng `apps/ios`; `pgrep` rỗng. Số liệu: `/private/tmp/claude-501/s/235946646309/scratchpad/L10c/`.)

**Dòng đỏ chặn (1)**
| `file:dòng` | Việc | Ai |
| --- | --- | --- |
| `03-anh-sang-di-theo-duong-thang.md:492` (`version: 1`, khối `q5`) | q5 đổi lời câu: "Sunlight shines past the bend." → "A sunbeam curves round the bend." Đáp án vẫn `false`, nhưng câu hỏi **điều khác** (trước: ánh sáng có tới được sau khúc rẽ không; nay: tia sáng có cong không), cả hai `explanation` và hint cũng đổi. Theo SK-047 ("hỏi điều khác thì tăng") và tiền lệ SK-157 03 q5: **cần bump 1 → 2** (HEAD + 1, hợp lệ). | → content-editor M |
Không dòng đỏ nào khác. Không cần chạy lại gì ngoài `version` (máy không bắt được lỗi này; tôi tìm bằng so chữ với HEAD).

**validate** (`--min-app-version 0.4.0 --key-points`): #12 **0 lỗi, 9 cảnh báo, đều `md_needs_check`** (như pha A). `[CẦN KIỂM]`: `_topic` 13 · 01 8 · 02 9 · 03 7 · 04 8 · 05 6 · 06 8 · 07 8 · 08 8 (không đổi so pha A). Lệnh miễn: 1 (04, đã nhận). Toàn kho: 0 lỗi, **586** cảnh báo (pha A 584; HEAD 624); +2 là `fact_numbers` ở **SK-159 03:172–173**, không phải #12. `ids`: 0 id mới, 0 id trống. `import`: sạch.

**K14 (`terms`, trần 3): 0 bài vượt ở cả hai chế độ**
| Bài | mặc định | `group` | Từ |
| --- | --- | --- | --- |
| 01 | 2 | 2 | total darkness, bounce |
| 02 | 1 | 1 | light source |
| 03 | 2 | 2 | treetops, ray |
| 04 | **3** (trần) | **3** | transparent, translucent, opaque |
| 05 | 2 | **3** | cast, outline (+ `moth`, không in đậm, `group`; đã nhận) |
| 06 | 1 | 1 | sundial |
| 07 | 1 | 1 | `reflect` (nay ở ví dụ ô một; trước `reflects`) |
| 08 | 1 | 1 | prism |
`tropics` (06:612, `fact`) máy xếp "từ lạ khác", **không tính K14** (06 vẫn 1). 01 còn 2, 04 vẫn đúng ở trần (không thêm thuật ngữ in đậm/nhãn). Cả kho Discoverer (97 bài): mặc định **16** vượt, `group` **33**: bằng pha A; so từng dòng với pha A chỉ đổi chữ `reflects` → `reflect` ở 07; không bài ngoài lô tăng.

**Ghép ý chính** (`validate --key-points` và `kp.mjs` khớp nhau; 0 `key_point_picture`; so `KeyPointPicturesTests.table`, `QuizWaveOneTests.swift` dòng 781–786)
| Bài | ô ghép | điểm ô chọn − ô kế | table |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 4-2 · 7-2 · 6-2 | 783 khớp |
| 02 | [1,3,4] | 4-2 · 6-3 · 6-2 | 785 khớp |
| 03 | [1,2,4] | 6-2 · 6-1 · 7-3 | 781 khớp |
| 04 | [1,3,4] | 7-2 · 9-2 · 4-1 | 786 khớp |
| 05 | [1,3,4] | 5-2 · 4-1 · 5-2 | 782 khớp |
| 06 | [1,2,3] | 6-1 · 4-2 · 4-2 | không có dòng (mặc định) khớp |
| 07 | [1,2,4] | 5-0 · 7-4 · 6-1 | 784 khớp (ý ba 5-1 → 6-1 do "Most things reflect") |
| 08 | [1,2,3] | 6-2 · 6-2 · 6-2 | không có dòng (mặc định) khớp |
→ **ios-dev: không thêm, sửa, xoá dòng nào cho #12** (15/15 bài #12+#13 khớp). Gần hoà vẫn là 06 ý hai, ý ba (hơn 2 từ chung) và 01 ý một (gap 2), như pha A.

**Số từ, ô Học**: câu EN > 10 từ trong chữ bé đọc/nghe (kể cả `alt`, hint, feedback, fact, ví dụ, từ vựng): **0**. Câu chính dài nhất 10 từ (02, 06, 07, 08). Ô Học dài nhất (ký tự EN / VI): 01 53/78 · 02 58/64 · 03 56/62 · **04 78/82** · 05 53/48 · 06 52/75 · 07 60/60 · 08 59/70 (trần 235 còn rộng). Ví dụ 9–10 từ: `01:196` 9, **`03:165` 10** (phiên chính đã cho qua), `03:169` 9, `05:148` 9, `05:205` 9, `06:146` 9, `07:143` 9, `08:169` 9.

**`version`**: không khối nào > HEAD + 1; không khối mới/bị xoá. Tăng: 05 `q2`, 06 `explore`, **07 `explore`** (mới so pha A; nhãn "Everything reflects" → "Most things reflect", câu chính nhẹ đi: hợp lệ), 08 `explore`. Đổi chữ cùng nghĩa, không bump: 01 `w1` ("to reach the sunlight" → "that catch sunlight"), 01 `arrange` và `q3` ("Moonlit night" → "Full Moon night"), 05 `q3` (thêm "Opaque things block light." vào lời câu, cùng điều hỏi), 06 `w1` (nhãn "closest to the light"), 08 `arrange` (rút nhãn); Học 01–05 đổi ví dụ/câu hỏi dẫn, câu chính cùng ý (04 viết lại ba câu chính, ý giữ). **Ngoại lệ phải bump: 03 `q5` (dòng đỏ trên).**

**Chữ cấm (grep chữ bé đọc, cả `alt`)**: refraction, khúc xạ, wavelength, photon, spectrum, retina, lens, thấu kính, góc tới, laser, candle, nến, flame, lửa, gương vỡ, map, bản đồ: **0**. `fire` chỉ trong *firefly*. `glass` chỉ "Glass frog" `04:622, 626, 629` (đã nhận). `torch`/`đèn pin`: chỉ bài 05 (ô Học `:203–204`, Chơi, q5 `:503–510`); 06 sạch.

**Ảnh** (chạy sau cùng): `images check` 8 file: **lệch khung 0, `image_small` 0, `image_reused` 0**. Chênh khoá md ↔ file chọn ảnh (8 bài): **0 thiếu, 0 mồ côi**. 0 `same_as` chết (cả hai chủ đề).

**Việc nhẹ (không chặn)**: không có thêm so với pha A.

### phiên chính sau dev pha A2 (10/12)
- Dòng đỏ 2: `03` q5 `version` 1 → 2, có dòng lý do. Validate hai chủ đề `--min-app-version 0.4.0`: 0 lỗi.

### ios-dev 10/12 (test lô 10)
(ios-dev 10/12; chung SK-158 + SK-159. Chỉ sửa `apps/ios`, chỉ code test: **chưa build, chưa chạy test, không simulator** vì dev đang `tts`/`build`. Không `content/`. Không commit.)

**Ghép ý chính đối chiếu:** `/private/tmp/claude-501/s/235946646309/scratchpad/ios-lo8/kp.mjs` với `packages/content-schema/test-vectors/tools/reference-engine.mjs` trên md hiện tại, 15 bài: khớp đủ bảng dev A2 của hai ticket và `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift`). #12: 01 [1,2,4] · 02 [1,3,4] · 03 [1,2,4] · 04 [1,3,4] · 05 [1,3,4] · 06 [1,2,3] · 07 [1,2,4] · 08 [1,2,3]. #13: 01, 02 [1,2,4] · 03, 04 [1,2,3] · 05 [1,3,4] (Học dựng lại, `explore_loud` ô hai) · 06 [2,3,4] · 07 [1,3,4]. 11 bài có dòng, 4 bài 1-2-3 không dòng (mặc định): **không thêm, sửa, xoá dòng nào**; chỉ thêm chú thích SK-158 / SK-159 trên khối. Ô yếu (điểm ô chọn thấp nhất 4): #12 01 ý một 4-2, 02 ý một 4-2, 04 ý ba 4-1, 05 ý hai 4-1, 06 ý hai và ba 4-2; gap thấp nhất #12 là 2 (01 ý một, 02 ý một, 06 ý hai và ba), #13 là 3 (01 ý ba 5-2, 02 ý một và ba 5-2); không hoà.

**File đổi (4)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`: chỉ chú thích SK-158 / SK-159 trên khối SK-116 vòng 2 (15/15 khớp; giá trị không đổi).
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: hằng `lightKey`, `soundKey`; chú thích lô 10; **mới** `testLightLesson7BasketsToReward` (#12 bài 07 *Reflections in water and mirrors*: 4 ô Học, 2 giỏ, q4 `order_sequence`, Tổng kết đối chiếu gói, `word_list` nên không `ripple`; ảnh `sk158-l7-*`), `testSoundLesson5BasketsToReward` (#13 bài 05 dựng lại: 4 ô Học, không `explore_rumble`, 2 giỏ, Tổng kết đối chiếu gói, không `peep`; ảnh `sk159-s5-*`), `testEveryLightAndSoundLessonOpensItsPlay` (8 + 7 = 15 bài mở thẳng Chơi; ảnh `sk117-play-li1…8`, `so1…7`).
- `apps/ios/ScienceKidsUITests/SK096LightUITests.swift`, `SK097SoundsUITests.swift`: chỉ chú thích (đọc lại với md, khớp; tên EN #13 nay *Sounds in nature*).

*Quyết định:* test mới đặt ở `SK117DiscovererPlayUITests` (như lô 9 đặt bài cây ở đó dù có `SK095PlantsUITests`) để dùng chung `playToRewardCheckingRecap` và `openEveryPlay`; SK096/SK097 giữ nguyên test. #12 chọn bài 07 (giỏ, ô Học một đổi nhãn, chưa test nào chơi tới Thưởng) thay vì 08 (đã có `SK096…testLesson8ArrangeBoardToReward` chơi bảng `row`; nhãn rút gọn của 08 được `SK116…testEveryDiscovererBoard` đo). `testSoundLesson5…` khẳng định không còn `explore_rumble` để bắt gói chưa build lại.

**Grep lại `apps/ios` (test, app; bỏ `TestContent`, `.build`, `build/`)**: `Everything reflects`, `explore_everything`, `Same outline`, `q2_outline`, `Moonlit night`, `moonlit`, `Full Moon night`, `In the tropics`, `croak`, `shake` (khoá), `explore_rumble`, `explore_loud`, `tray_low`, `tray_high`, `q2_freeze`, `q2_grow`, `gorge`, `canyon`, `Deer at the forest`, `Deer by the forest`, `arrange_forest`, `Very low`, `High is not loud`, `Howling wolf`, `Calling wolf`, `throat shakes`, `wolf hears`, nhãn cũ/mới thẻ Chơi 08 (`splits the`, `Light goes into`, `Light enters`, `bounce back`, `Sunlight travels`, `Sunlight goes`, `Rabbit`), `moth by the torch`, `closest to the light`: **0 chỗ gắn**. Slug 15 bài: chỉ ở bảng `KeyPointPicturesTests` (11 dòng, khớp). Slug/topic id chủ đề: `ContentPackTests:107–112` (8 và 7 bài, khớp md), `Art.swift:67` và asset `Topic-introduction-to-*` (ảnh chủ đề, không đổi), `SK096LightUITests` (bản đồ 8 bài, bài 4 ba giỏ, bài 8 `row` 6 chỗ một cố định, q1 `true_false`: khớp), `SK097SoundsUITests` (bản đồ 7 bài, bài 1 hai giỏ, q4 `order_sequence`; bài 7 `row` 6 chỗ một cố định, q1 `true_false`: khớp). Mọi test đọc thẻ, giỏ, đáp án từ gói: **không sửa test cũ**. `InfoPlistTests` `collectibleSetNames`: `light_colour` "Light and colour cards"/"Thẻ ánh sáng và màu sắc", `nature_sounds` "Nature sounds cards"/"Thẻ âm thanh thiên nhiên", khớp `_topic.md`; md dùng đúng hai bộ (8 thẻ `light_colour`, 7 `nature_sounds`): **không sửa**. `SK116ArrangeLabelsUITests` lọc theo `SK116_TOPICS`: 9 bảng (#12: 01 `axis`, 03 `stack`, 05 `axis`, 06 `cycle`, 08 `row`; #13: 02 `row`, 04 `axis`, 06 `cycle`, 07 `row`).

**Lệnh cho tester (một lượt chung SK-158 + SK-159, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev đã `tts` + `build` xong (phẳng + `--split`), `pgrep -fl "content-cli|cli.ts|run-vi.sh"` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk158-159-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở 4 file trên thì trả ios-dev. Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=introduction-to-light-and-shadows,introduction-to-sound \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk158-159.xcresult \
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
  -only-testing:ScienceKidsUITests/SK096LightUITests \
  -only-testing:ScienceKidsUITests/SK097SoundsUITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testLightLesson7BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testSoundLesson5BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryLightAndSoundLessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  2>&1 | tee build/sk158-159.log
```
Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

*Thời lượng ước:* build 1–5 phút; unit ~5 phút (lô 9 thật: ContentPackTests 52 s, còn lại vài giây); SK096 3 test ~4 phút (bản đồ ~30 s, bài 4 ba giỏ ~100 s, bài 8 ~95 s); SK097 3 test ~4 phút; SK117 3 test ~4 phút (bài 7 ~95 s, bài 5 ~95 s, mở Chơi 15 bài ~75 s); SK116 `testEveryDiscovererBoard` 9 bảng ~4 phút (lô 9: 5 bảng 134 s). **Tổng ≈ 25 phút** (lô 9 ước 35, thật 24). Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `ContentPackTests`, `InfoPlistTests`, `SK117…/testLightLesson7BasketsToReward`, `SK117…/testSoundLesson5BasketsToReward`, `SK117…/testEveryLightAndSoundLessonOpensItsPlay`, `SK116…/testEveryDiscovererBoard` (≈ 15 phút).

*Chưa kiểm:* máy khác iPhone 16, iPad, VoiceOver.

- TTS VI: dev A3 lô 10, bắt đầu 11:15, PID 30763 (`run-vi.sh` một bản duy nhất; `pgrep -fl run-vi.sh` và `pgrep -fl "content-cli|cli.ts"` rỗng trước khi khởi động; swap free 1 173 MB / total 16 384 MB). Cả hai chủ đề #12, #13 chạy tuần tự trong cùng một lượt. Đừng chạy `content-cli`/`tts`/`build` hay `xcodebuild` đến khi có `VIDONE`.

### dev pha A3 + TTS + build (10/12)
- Người chạy: dev pha A3 (phiên con của phiên chính), HEAD `16ec959`, số liệu và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/L10run/` (cùng một lượt cho SK-158 và SK-159). Không commit, không publish thật, không sửa `content/*.md`, không đụng `apps/ios`.
- **A3 chặn: đạt, 0 dòng đỏ.** `ids` 0 id mới, 0 id trống. `validate content --min-app-version 0.4.0 --key-points`: 0 lỗi, **584** cảnh báo toàn kho (HEAD 624; A2 586, hai `fact_numbers` ở SK-159 03 đã hết). Hai chủ đề: #12 9 cảnh báo, #13 8, toàn bộ `md_needs_check` (không còn mã khác; `rubric_lead_sentence` #12 có 1 chỗ miễn bằng dòng `>` đã nhận). Hai `image_reuse_target_missing` còn lại ở toàn kho là của *Sông, hồ* `01:410`, `06:330` (nợ HEAD, A5, không thuộc lô). `terms` (trần 3, mặc định và `--unbold group`): #12 tối đa 3 (04 = 3; 05 = 2, ở `group` 3 vì `moth`), #13 tối đa 3 (01, 06); **0 bài vượt** ở cả hai chế độ. Ghép ý chính (`validate --key-points`) so `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift` 776–786): **15/15 khớp** (06 và 08 của #12, 03 và 04 của #13 dùng mặc định [1,2,3]); ios-dev không cần thêm dòng. Câu EN > 10 từ (kể cả `alt`): **0**; ô Học dài nhất (EN/VI ký tự): #12 04 78/82 (cao nhất), #13 04 68/77, còn lại ≤ 66/78; đều rất dưới 235. `version` ≤ HEAD + 1: **0 vi phạm**; bump #12: 03 q5, 05 q2, 06/07/08 explore; #13: 05 explore, q1, 06 explore, 07 w2, q2 (khớp A2). Chữ cấm (grep chữ bé đọc, cả `alt`): chỉ các chỗ đã cho phép (firefly, glass frog, torch ở #12 bài 05, drum ở chỗ gõ kiến/ve sầu/cồn cát, `Đàn` nghĩa bầy, yellow, clap một lần `07:168`). `images check` 15 file: lệch khung 0, `image_small` 0, `image_reused` 0.
- **Môi trường.** `pgrep -fl run-vi.sh` rỗng, `pgrep -fl 'content-cli|cli.ts'` rỗng, `pgrep xcodebuild` rỗng (trước EN và trước VI; EN của chính tôi đã xong lúc khởi động VI). Swap (used/free/total): đầu lượt 13 476 / 860 / 14 336 MB; trước VI 15 211 / 1 173 / 16 384; sau VI 17 129 / 1 303 / 18 432; sau build 13 133 / 1 203 / 14 336 MB. Không lúc nào free < 0,3 GB.
- **Chạy.** `import` exit 0 · `images fetch` exit 0 (hai chủ đề, 11:08). EN 11:08 → 11:15:10 (#12 152 s, #13 275 s). `run-vi.sh` chỉ một bản, **PID 30763**, bắt đầu 11:15:30 (dòng Thảo luận ghi trước khi chạy), `VIDONE` **12:57:32**, không `FAIL` (#12 2 381 s, #13 3 739 s; lâu hơn lô 9 vì có 258 clip mới và tự kiểm ASR thử lại 26 + 54 clip).
- **Clip EN** (mới / dùng lại): #12 **101** / 778 (879 duy nhất); #13 **171** / 603 (774). **Clip VI**: #12 **100** / 780 (880 duy nhất); #13 **158** / 617 (775). Mới VI tổng 258. Cảnh báo chuẩn hoá EN chỉ `non_english` "Coquí frog" (#13 05, tên thẻ).
- `tools/content-cli/tts-vi/variants.json`: **+1 580 dòng, 0 dòng xoá** (137 669 → 139 249).
- Build toàn kho (273 file JSON, `--min-app-version 0.4.0 --require-lang en,vi`): gói phẳng `content_version` **7ccc7932621c**; gói tách **dadf1abd4498**. Ảnh 5 643 (`CHECK_PACK_IMAGE_COUNT`). Exit code: `build` phẳng 0 · `build --split` 0 · `publish --dry-run` 0 · `check-pack` phẳng 0 (1 564 s) · `check-pack` remote 0 (2 572 s) · `check-bundle` 0 (460 s). Không publish thật.
- Mã gói chủ đề (phẳng và tách giống nhau): `anh-sang-bong-va-cau-vong` pack.json 528,6 KB · version **20e7ad17f689** (tải 16,9 MB); `am-thanh-quanh-ta` pack.json 457,1 KB · version **96684ce314a3** (tải 14,8 MB).
- **Cờ nghe lại (VI mới): 30 `asr`, 0 `long_pause`** (chữ đầy đủ: `L10run/flags.txt`; báo cáo `content/.audio/report-anh-sang-bong-va-cau-vong-01_02_03_04_05_06_07_08-vi.json`, `report-am-thanh-quanh-ta-01_02_03_04_05_06_07-vi.json`). Theo bài: **#12** 01 ×1 · 02 ×2 · 03 ×1 · 04 ×3 · 06 ×1 · 08 ×2 (10); **#13** 01 ×2 · 02 ×2 · **05 ×12** · 06 ×4 (20). Phần lớn bài 05 và 06 của #13 là chữ "ễnh ương" (và "nòng nọc"): máy nghe ra khác; cần tai người nghe.

### tester lượt simulator (10/12)
(tester; một lượt chung SK-158 + SK-159, đúng lệnh ở mục "ios-dev 10/12", chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không chạy lại, không sửa code. Trước khi chạy `pgrep -fl xcodebuild`, `run-vi.sh`, `content-cli|cli.ts` đều rỗng.)
- `build-for-testing`: `** TEST BUILD SUCCEEDED **`, exit 0 (log `apps/ios/build/sk158-159-build.log`).
- `test-without-building` (`TEST_RUNNER_SK_MUTE_AUDIO=1`, `TEST_RUNNER_SK116_TOPICS=introduction-to-light-and-shadows,introduction-to-sound`, 26 `-only-testing`): `** TEST EXECUTE SUCCEEDED **`, exit 0. xcresult: **138 test, 138 pass, 0 fail, 0 skip** (Swift Testing 50 + 6 + 29 + 43 = 128 trường hợp trong 4 lượt, cộng XCTest UI; số tổng lấy từ `xcresulttool get test-results summary`).
- Thời gian: 14:19:25 → 14:38:28, **1 136,8 s (~19 phút)** cho test (build riêng trước đó). UI: SK096 (3 test) xong 14:24:11, SK097 (3) 14:28:13, SK116 `testEveryDiscovererBoard` 247 s, SK117 `testEveryLightAndSoundLessonOpensItsPlay` 79 s, `testLightLesson7BasketsToReward` 105 s, `testSoundLesson5BasketsToReward` 99 s.
- Log: `apps/ios/build/sk158-159.log`; xcresult: `apps/ios/build/sk158-159.xcresult`.
- Gói đã kiểm: phẳng `7ccc7932621c`, tách `dadf1abd4498`; `anh-sang-bong-va-cau-vong` `20e7ad17f689`; `am-thanh-quanh-ta` `96684ce314a3` (theo dev A3; app đọc gói đã build, `ContentPackTests`/`BundledContentTests` xanh).
- **Kết luận: ĐẠT.** Không lỗi chặn, không lỗi, không test đỏ.
- **Chưa kiểm:** máy khác iPhone 16, iPad, VoiceOver/TalkBack; nghe VI (30 cờ `asr`, nhất là #13 bài 05 "ễnh ương"/"nòng nọc") cần tai người; ảnh thật và `[CẦN KIỂM]`. Đã `xcrun simctl shutdown` máy 3E0435D8.

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 14 tiêu chí: **13/14 tick**. Chưa tick: ô commit (phiên chính tick sau khi commit `63cbedc`). Ô `run-vi.sh` lần này đủ ba bằng chứng (lô 9 thiếu). Trạng thái `done` theo lệnh phiên chính.

**Đối chiếu dòng đỏ lần đầu (dev số trước → A → A2 → A3)**
| Lần đầu ở | `file:dòng` · mã | Người sửa | Kết quả chạy lại |
| --- | --- | --- | --- |
| dev số trước (HEAD, cảnh báo) | `rubric_axis_question` ×8 (`01:138` … `08:113`); `rubric_lead_sentence` `02:158`, `04:129`, `07:129`, `08:130`; `arrange_label_long` `03:266`, `08:263–299` ×5; `image_reuse_target_missing` `08:376` | M (01–04), N (05–08), designer/dev (`08:376`) | dev A: 0, trừ `04:147` miễn `> K1, K3:` (phiên chính nhận) |
| dev số trước | chữ cấm `torch` ở 06 w1 (`06:53–89`) | N: "the moth closest to the light" | dev A, A2, A3: 06 sạch |
| dev A | `images check` lệch khung ×2,5 ở `08 q2.q2_cloud` (`same_as w3_cloud` 5:2 cho thẻ 1:1) | dev: mục riêng cùng nguồn CC0, crop vuông | dev A: lệch khung 0 |
| dev A | `_topic.md:283` luật `torch` lệch hiện trạng | phiên chính | A2: khớp |
| A2 | `03:492` `version: 1` khối q5 (câu hỏi đổi điều được hỏi) | phiên chính: 1 → 2, có dòng lý do | A3: 0 vi phạm `version` |
| ngoài lô | không có (A, A2, A3: không bài ngoài lô tăng K14, không cảnh báo mới) | — | — |

**`[CẦN KIỂM]` mới của lô** (dòng cờ 8 bài HEAD 51 → A2 62; `_topic` 12 → 13):
- `01` ánh nắng hắt khỏi bông hoa "như quả bóng nảy khỏi bức tường" (`01:237`); `02` biển, tuyết hắt ánh nắng cùng so sánh (`02:235`).
- `01` `fact` mắt cú không đảo được nên cú xoay cả đầu (`01:188`; sửa nguyên nhân cũ "mắt to quá").
- `02` ô Sinh vật phát sáng: sóng biển phát sáng (phù du), "far stars are light sources" (`02:215`).
- `03` tia nắng thẳng "như sợi dây kéo căng" (`03:151`).
- `04` sương mù dày giống cánh hoa mỏng: cho ánh sáng qua, làm nhoè hình (`04:184`; "sương mù là vật trong mờ" vẫn ở `_topic` Còn mở 3); `fact` bùn làm nước trong thành nâu, đục (`04:137`); vật chắn sáng như bức tường; `fact` vách hang chắn sáng nên hang sâu tối đen (thay câu "nước sâu chắn hết ánh sáng", mâu thuẫn ô 1).
- `06` bóng chiều muộn có thể dài hơn cây (Mặt Trời thấp hơn khoảng 45 độ, `06:160`); trời ửng cam lúc mọc và lặn (`06:161`); bóng sáng ngả tây, chiều ngả đông (đúng hẳn chỉ ngày phân, `06:200`); thẻ Ngày không bóng "In the tropics" thay "near the equator" (`06:617`, khớp ảnh Lahaina).
- **`07` "Hầu hết vật" hắt ánh sáng** (sửa từ "mọi vật"; vật tự phát sáng là ngoại lệ, `07:35`); vật sần hắt ánh sáng "every which way" (`07:150`); voi nhận ra mình trong gương (bỏ chim ác là khỏi chữ bé đọc, `07:179`).
- **`08` giọt mưa "như một lăng kính tí hon"** (`08:160`; rủi ro bé nghĩ giọt mưa có góc cạnh); chuỗi giản lược "đi thẳng vào giọt → tách màu → hắt ra" (`08:161`); "ở cầu vồng chính, đỏ ở mép ngoài" (`08:180`).

**Nợ mới (ghi `autopilot.md` A5)**
- VI "hắt lại từ **mọi** vật" ở `01:33`, `01:223` (xem Quyết định); ghi chú "mọi vật" ở `_topic.md:97`, `:233`, `07:33`, `:119`, `:567`, `:640`.
- Lỗi nhẹ nhận để lại, cần ảnh mới mới sửa được (K11 lựa chọn lấp chỗ): 01 q2 "salty/sticky", 02 q2 "rock/leaf", q3 "seashell/icicle", 03 q3 "snail shell", 05 q2 "smell", 06 q2 "smell/taste", 07 q2 "melt/grow".
- K6 "but" trong một câu ở 04 ô Translucent và 08 ô Hidden colours (nhận; *Âm thanh* 01 w1 bám câu 08).
- Góp ý `03:139` `fact` "Nothing in the universe travels faster than light." lệch ý bài.
- `multi_choice` q3 chỉ một đáp án đúng (01, 05, 08) mà `instruction` vẫn "Pick all the right answers" → dev/ios-dev xét chữ hướng dẫn theo số đáp án.
- Dev A3 chưa lập bảng dòng đỏ theo cột; tester lượt simulator không ghi swap.
