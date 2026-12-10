# SK-158 · Lô D10 Discoverer: viết lại #12 *Ánh sáng, bóng và cầu vồng* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: todo · Ngày: 2026-12-10 · Phụ trách: content-editor (M: bài 01–04 + phần chung `_topic.md`; N: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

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
- [ ] 8/8 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, ý "ánh sáng vào mắt"), 04 (ba thuật ngữ khó), 06 (Na nói đúng, bóng theo giờ), 08 (capstone, chuỗi cầu vồng), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Bảng theo bài (không lưới) như lô 9 thì pm không tick ô này.

**Nội dung**
- [ ] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại. "torch" / "đèn pin" chỉ ở bài 05.
- [ ] **An toàn và ví dụ khắp thế giới:** đọc cả 8 bài.
  - Ba câu an toàn Mặt Trời đúng chỗ (02, 06, 08) có `file:dòng`; 0 câu bảo bé nhìn Mặt Trời hay chiếu đèn vào mắt.
  - Bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.

**Máy kiểm**
- [ ] `content-cli terms content/discoverer/anh-sang-bong-va-cau-vong`:
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
- [ ] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - `image_reuse_target_missing` `08:376` = 0.
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
- [ ] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
- [ ] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận (lô 9 dev bỏ sót, pm phải tự đo); không chỗ nào > 235.
- [ ] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1.

**Ảnh**
- [ ] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - Ảnh bỏ đã grep `same_as` chéo chủ đề (*Âm thanh* và *Đại dương* có trỏ vào chủ đề này).
  - Không khoá mồ côi, không con trỏ chết.

**TTS và build**
- [ ] **Một bản `run-vi.sh` duy nhất cho cả lô (SK-158 + SK-159):** trước khi chạy, người khởi động dán vào Thảo luận SK-158: (1) kết quả `pgrep -fl 'content-cli|cli.ts|run-vi'` (rỗng); (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi **ngay sau khi khởi động**, trước khi chờ xong; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick (lô 9 thiếu PID và `pgrep content-cli`). Người khác không chạy.
- [ ] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 65 clip SK-096 cho phần đã sinh lại.

**Test iOS**
- [ ] Test iOS xanh: `KeyPointPicturesTests` (dòng `anh-sang-bong-va-cau-vong/*` trong `QuizWaveOneTests.swift`), `SK096LightUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `light_colour`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô, và mở Chơi cả 8 bài.
  - Swap < 0,5 GB thì ghi nợ.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-158`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.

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

## Câu hỏi còn mở

## Thảo luận
