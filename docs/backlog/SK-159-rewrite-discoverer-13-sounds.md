# SK-159 · Lô D11 Discoverer: viết lại #13 *Âm thanh quanh ta* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu 13/14 ô; commit `6f4a264`) · Ngày: 2026-12-10 · Phụ trách: content-editor (O: bài 01–04 + phần chung `_topic.md`; P: bài 05–07) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1).
- `content/discoverer/am-thanh-quanh-ta/_topic.md`: Câu hỏi lớn, Misconceptions, Lộ trình, Bảng map bài → lesson Oak, Kế hoạch bảy bài, Luật chung, **Tên gọi thống nhất**, Ranh giới, **Chữ cấm trong chữ bé nghe**, **An toàn (G3)**, Quy ước hình, Khởi động, Đáp án Đúng/Sai, `multi_choice`, Thẻ thưởng (`nature_sounds`), Còn mở.
- Oak unit Y3 *Introduction to sound* (`introduction-to-sound`): đối chiếu `syllabus.md` mục 4 (#13, 7 bài) và `content/syllabus.json`.
- `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8.
- `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer).
- `docs/audit/sk-125-ra-mau-discoverer.md` **B6: chính là bài 05 của chủ đề này**; K4, K5, K12 trượt nặng; K2, K6, K10, K11, K13, K15 trượt nhẹ; VI "cao độ" là thuật ngữ nhạc `[CẦN KIỂM]`.
- SK-158 (chạy song song), SK-157, SK-155 (luật soạn, quyết định K14, `version`, bài học về dòng đỏ và `run-vi.sh`); SK-097 (soạn gốc chủ đề); SK-150 (máy đếm K14).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 7 bài *Âm thanh quanh ta* là hiểu. Mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, nói ý trước rồi mới đặt tên.

Các ý khó thấy cần có so sánh đời thường đúng khoa học:
- mọi âm thanh bắt đầu từ vật rung; hết rung thì hết tiếng;
- rung động đi qua không khí, vật rắn, nước tới tai;
- dưới nước, âm thanh đi xa (cá voi gọi nhau);
- rung mạnh thì to; đi xa thì nhỏ dần; thấy chớp trước, nghe sấm sau;
- rung nhanh thì cao, rung chậm thì thấp; cao thấp khác với to nhỏ;
- tiếng vọng là tiếng cũ dội lại; vọng nhanh là gần;
- vách cứng phẳng hắt tiếng, tuyết và lá mềm hút tiếng.

Gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Danh sách bài (7; thứ tự học)

| Bài | File | EN · VI | Oak (`syllabus.json`) | Người |
| --- | --- | --- | --- | --- |
| 01 | `01-am-thanh-sinh-ra-tu-rung-dong` | Sounds come from vibrations · Âm thanh sinh ra từ rung động | `how-sounds-are-made` | O |
| 02 | `02-am-thanh-di-toi-tai` | Sound travels to our ears · Âm thanh đi tới tai | `how-vibrations-travel`, `vibrations-and-solid-materials` | O |
| 03 | `03-am-thanh-duoi-nuoc` | Sounds under water · Âm thanh dưới nước | (mở rộng) | O |
| 04 | `04-to-va-nho-gan-va-xa` | Loud and quiet, near and far · To và nhỏ, gần và xa | `louder-and-quieter-sounds`, `measuring-the-volume-of-sounds`, `distance-from-sounds-plan`, `-do-and-review` | O |
| 05 | `05-am-cao-va-am-thap` | High and low sounds · Âm cao và âm thấp | `higher-and-lower-sounds`, `changing-the-pitch-of-sounds` | P |
| 06 | `06-doi-va-ca-heo-nhin-bang-am-thanh` | Bats and dolphins use echoes · Dơi và cá heo "nhìn" bằng âm thanh | (mở rộng, `apply`) | P |
| 07 | `07-tieng-vong-trong-hang-va-trong-nui` | Echoes in caves and mountains · Tiếng vọng trong hang và trong núi | (mở rộng, capstone `review`) | P |

**Thứ tự học:** "đã học" là Discoverer #1–#12 theo `order` (#12 viết lại cùng lô ở SK-158; kiểm bằng `terms` sau khi SK-158 chốt chữ), rồi tới các bài trước trong chủ đề này. Không tính Explorer.

## Phạm vi

**Viết lại 7 bài trên và `_topic.md`.** Chia việc:
- O sửa phần chung: Câu hỏi lớn nếu cần, "Tên gọi thống nhất", "Ranh giới", "Chữ cấm", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, "Còn mở", Chấm Mức nếu đổi tải từ; misconception và `## Lộ trình` bài 01–04. O xoá mục "Còn mở" 1, 2 (đã xong ở SK-097) và bảng "Tiến độ (03/12)" cũ.
- P sửa misconception và `## Lộ trình` bài 05–07.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; muốn đổi phần chung thì ghi Thảo luận.

**Chấm và sửa.** Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc.
- **Đổi thứ tự ô Học, thêm hay bỏ ô tính là "dựng lại"** (pm 10/12): ghi ở Thảo luận, tester chấm đủ K1–K16 bài đó.
- **Bài 05 bắt đầu từ bảng B6 của bản rà mẫu:**
  - K4 nặng: "Fast vibrations make high sounds" không có so sánh tự thử được; gợi ý mẫu là thước kẻ gảy trên mép bàn (ngắn kêu cao, dài kêu thấp). Không nhạc cụ làm chủ thể (G2): nếu dùng thước kẻ thì là so sánh, có `[CẦN KIỂM]`.
  - K5 nặng: chưa có câu trục; gợi ý "Why does a mouse squeak high?" ở ô Nhỏ và to; đổi w2 thành câu ôn rung và âm thanh nếu không còn nối.
  - K12 nặng: q1, q4 chép câu chính; q2 gợi ý nói luôn quy tắc; q6 là câu có/không quyết định đáp án (trái SK-047).
  - K10: ý "cao khác với to" (q6) phải có ở một ô Học.
  - VI "cao độ": cân nhắc "độ cao của âm" hay nói bằng lời thường; ghi `[CẦN KIỂM]`.
- Bài 07 (capstone, `review`) ghép cả chủ đề vào một chuỗi từ cổ họng con sói tới tai nó, và trả lời lại Câu hỏi lớn.

**Chữ cấm, tên gọi thống nhất.** Dùng đúng bảng trong `_topic.md`. Tester grep danh sách "Chữ cấm trong chữ bé nghe":
- mức hiểu, để sau: frequency, tần số, amplitude, biên độ, hertz, héc, decibel, đề-xi-ben, ultrasound, ultrasonic, siêu âm, infrasound, hạ âm, echolocation, sonar, định vị bằng tiếng vang, eardrum, màng nhĩ, sound wave;
- G3: shout, scream, yell, hét, la to; headphones, tai nghe;
- G2: guitar, violin, đàn, loa, speaker, phone, điện thoại; "drum" chỉ được làm động từ của chim gõ kiến hay trong so sánh (thẻ ve sầu, thẻ cồn cát);
- pháp lý: map, bản đồ;
- "tiếng vang" không dùng (dùng "tiếng vọng").

**Trần K14 = 3 mỗi bài** (Discoverer). Kế hoạch gốc mỗi bài có 3 từ `core` + 1 từ `extra` (xem "Bài dễ vượt trần").

**Nợ mang vào (đã mở, của chủ đề này)**
- Bảng B6 bản rà mẫu (bài 05): như mục trên.
- `image_reuse_target_missing` `02:325` trỏ `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (khoá không còn, có từ trước lô 9). Designer sửa: trỏ `w3.w3_cloud` của `cay-song-the-nao/re-hut-nuoc` (CC0, đã kiểm ở SK-157) hoặc ảnh mây khác đúng brief.
- `_topic.md` "Còn mở" 3 (chuyên môn: thứ tự tiếng vọng vách đá > rừng lá > rừng tuyết; "con nhỏ thường kêu cao"; voi con kêu cao hơn voi mẹ; số lần đập cánh muỗi, ong; tên thác Victoria "khói biết gầm"): giữ cho `cho-duy.md` mục 9; mục 4 (ảnh khó tìm) chỉ làm khi chữ đổi chạm tới.
- `cho-duy.md` mục 8: 90 clip VI của SK-097 còn cờ (nhãn "to" → "trâu" ở cả 9 seed, "ễnh ương", "muỗi", "ruồi", "ong" → "ông", "coquí", "Chuột chũi vàng"). Clip sẽ sinh lại; nhãn "to" nên đổi cách nói (ví dụ "to tiếng", "tiếng to") để máy và bé nghe rõ.
- `autopilot.md` A5: lệch khung, `image_small`. Dev pha A liệt kê chỗ nào rơi vào chủ đề này; designer sửa nếu rẻ, không thì để nợ.

**Ảnh: chữ đổi, ảnh giữ.** Chỉ làm ảnh mới khi lựa chọn bị thay, thẻ Chơi hay `order_sequence` đổi, hoặc ô đổi hẳn chủ thể. Chỉ dùng CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, không bản đồ. Theo "Quy ước hình" của `_topic.md`:
- không bàn tay, không người làm chủ thể; không người hét, tai nghe, loa, nhạc cụ; không sét đánh vào người, nhà; không con vật trong chuồng, bể kính; không dơi trong tay người, không người trong hang;
- rung động trên giấy cắt là vòng cung mảnh đồng tâm, **không đầu mũi tên**; tiếng đi ra màu `vang_hoe`, tiếng vọng màu `cham`.

Ảnh ngoài mới phải **mở trang gốc** trước khi giao; không mở được thì ghi tên, URL vào Thảo luận để pm đưa lên `cho-duy.md` mục 8.

**Pipeline chung với SK-158** (một lần build, một lượt simulator, một bản `run-vi.sh` ghi ở Thảo luận SK-158).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1–#12, #14; Scientist). Câu Khởi động trỏ `recall_from` sang chủ đề khác: chỉ sửa phía bài này. Chữ của #12 do SK-158 sửa.
- Đổi thứ tự, tên hay số bài. Đổi dạng Chơi (SK-117). Đổi `format`/DOK, trừ khi bài dựng lại cần (ghi lý do).
- Publish R2, production.

## Luật nội dung riêng (bắt buộc; tester đọc cả 7 bài theo mục này)

**An toàn (G3), giữ đúng `_topic.md`.**
- Bài 01 gợi ý q1 "Touch your throat gently and hum." (chạm nhẹ, ngân nhỏ), không hét.
- Bài 04: **đúng một câu an toàn** về giông ("hear thunder? Go inside with a grown-up."), và một ví dụ "very loud sounds can hurt our ears" (không dạy thêm).
- Bài 07: tiếng gọi là tiếng sói tru, tiếng vỗ tay; không rủ bé vào hang hay hét vào vách núi.
- Không câu nào bảo bé chọc vật vào tai, áp tai vào đường ray, đập vật gần tai, ra ngoài khi có giông. Không rủ bắt dơi, ếch, dế.
- Không câu Khởi động hay Quiz nào hỏi về an toàn.

**Ví dụ khắp thế giới (G5).** Ví dụ ở nhiều nơi (thác Victoria, khỉ rú Nam Mỹ, ếch coquí, cá heo sông Amazon, chim dầu, cồn cát hát); ví dụ gần bé (dế, ve sầu, ếch, ễnh ương, chích choè) đứng cạnh, không là ví dụ duy nhất. Cả chủ đề ≥ 4 châu lục; tester dán bảng ví dụ theo châu lục, mỗi bài một dòng.

**Tự nhiên trước (G1, G2).** Âm thanh trong tự nhiên (con vật, sấm, thác, sóng, gió, hang, núi, cồn cát). Không nhạc cụ, máy móc làm ví dụ chính; "clap" chỉ một lần ở bài 07.

**Không lẫn cao với to.** Mọi câu nói về cao/thấp không dùng "to/nhỏ" để chỉ cao độ, và ngược lại (misconception `high_means_loud`).

**So sánh mới không trái Quy ước hình và An toàn.** Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.

## Luật soạn (bắt buộc; chi tiết ở SK-158, SK-157, SK-155)

**`id:` và `version`**
- Giữ `id:`; khối mới để `id:` trống.
- `version` theo SK-047: đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng; chỉ đổi chữ cùng nghĩa thì **giữ**.
- Mỗi khối **chỉ HEAD + 1** trong cả lô.

**Trần (Discoverer)**
- K14 ≤ 3 thuật ngữ mới mỗi bài, đếm theo thứ tự học ở trên; máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao.
- Từ core 2–4. Câu chính và ví dụ EN ≤ 10 từ; ví dụ nên ≤ 8 từ.
- K15: câu chính một sự kiện; ≤ 3 ví dụ mỗi ô (ví dụ gần bé theo G5 không tính).
- K16: ≤ 1 số mỗi ô; số phải có mốc quen (số lần đập cánh muỗi, ong: chỉ ở dòng `>` nếu không có mốc).

**Bài dễ vượt trần (đọc trước khi soạn; kế hoạch gốc `core` · `extra`)**
- 01: vibration, buzz, croak · throat.
- 02: travel, solid, rumble · woodpecker (`travel`, `solid` đã gặp ở *Cây sống* 02, *Nước đổi dạng*: dev xem máy có tính không).
- 03: underwater, song, call · beluga.
- 04: loud, quiet, thunder · distance.
- 05: high, low, pitch · peep.
- 06: echo, click, murky · moth.
- 07: wall, soak up, fade · howl.

Cách giảm: từ `extra` không cần cho ý chính thì nói bằng lời thường; từ đã học (`bounce` ở #12, `cliff`, `canyon`, `cave`, `thunder` ở *Thời tiết*) dùng không in đậm; từ thường (loud, quiet, high, low, wall) pm xét không tính; tên con vật cụ thể có ảnh (beluga, woodpecker, moth) pm xét nhận ở mức bài.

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

**Bài học lô D1–D9** (như SK-158): K5 ô cuối trả lời câu trục; K8 tả trước, tên sau; K10 mọi lựa chọn (cả sai) chỉ dùng điều ô Học **của bài này** đã nói, mỗi câu có dòng `> dựa trên ô <nhãn>`; K13 có "vì / nên"; K4 gợi ý không lộ đáp án; K11 không lựa chọn vô lý lấp chỗ; feedback đúng dữ kiện câu và hình; từ vựng ≥ 4 khối; grep chữ cấm cả `alt`.

**Câu Khởi động trỏ bài đã viết lại.** Soát mọi `recall_from`; câu nào không còn hỏi đúng điều bài kia **nay** dạy thì đổi và tăng `version`:
- 01 w1 → #12 bài 08 `cau-vong-anh-sang-co-nhieu-mau` ("Sunlight is a mix of many colours.") — **SK-158 viết lại cùng lô**.
- 01 w2 → #12 bài 03 `anh-sang-di-theo-duong-thang` (đường đi ánh sáng, cột nắng vào hang) — **SK-158**.
- 01 w3 → *Nước đổi dạng* `khong-khi-o-quanh-ta`.
- 02 w2 → *Nước đổi dạng* `the-ran-long-va-khi` ("Which one is a gas?").
- 03 w2 → *Đại dương* `ca-voi-va-rua-bien-di-xa` (lô 6 viết lại; "Why do mother sea turtles come to the beach?").
- 04 w2 → #12 bài 02 `nguon-sang-trong-tu-nhien` ("Which one only bounces light?") — **SK-158**.
- 05 w2 → *Sông hồ* 07 `sinh-vat-o-song-va-ho` (lô 8 **dựng lại**; "Which picture shows baby frogs?"). Bản rà B6 gợi ý đổi w2 sang câu ôn rung và âm thanh: P quyết, ghi lý do.
- 06 w2 → #12 bài 07 `mat-ho-guong-va-anh-sang-phan-chieu` ("Which one shows a clear reflection?") — **SK-158**.
- 07 w2 → *Sông hồ* `thac-nuoc-va-hem-nui` (lô 8 viết lại; "Which picture shows a deep gorge?").
- Các câu w1 trỏ bài trước trong chủ đề: soát lại sau khi O và P chốt chữ.

**Phụ thuộc chéo với SK-158.** Bốn câu Khởi động trỏ #12 (01 w1, 01 w2, 04 w2, 06 w2). O, P chỉ chốt các câu này **sau khi M, N báo câu chính ô được trỏ** ở Thảo luận ticket này; tester soát lại bốn câu ở vòng 2.

**So sánh mới và tự chấm**
- Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.
- Tự chấm ghi `> K1–K16 (SK-159, <ngày>): …` dưới `## Ý chính`.
- Tự soát K3, K5, K8, K10, K13 từng bài.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu

**Rubric**
- [x] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, an toàn "hum gently"), 04 (to/nhỏ, xa/gần, câu an toàn giông), **05 (B6: K4, K5, K12 nặng)**, 07 (capstone), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng. Bài 05: mọi ô trượt nặng của bảng B6 đã hết, có `file:dòng`.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Bảng theo bài (không lưới) như lô 9 thì pm không tick ô này.
  - (pm 10/12) grep: 7/7 bài có `> Câu hỏi trục:` và dòng `> K1–K16 (SK-159, …)`; `rubric_axis_question` 7 → 0. Bài dựng lại duy nhất: **05** (P đổi thứ tự, bỏ ô voi, thêm ô "High is not loud"). Tester vòng 1 chấm lưới **cả 7 bài**, 1 nặng (05 K5: ô Học không có câu hỏi dẫn); vòng 2 dán **lưới 7 bài × K1–K16**, chấm lại đủ 05 và 01: **0 NẶNG**, kết luận ĐẠT. B6 bài 05: K4 thước kẻ dựng cảnh `05:183–188`, cổ họng nhỏ `05:207`; K5 câu trục `05:116`, câu hỏi dẫn `05:145`; K12 q1, q4, q6 (tester vòng 1 "đã hết"; vòng 2 ghi q4 hint `05:481` hơi sát, nhẹ); K10 q6 dựa ô "High is not loud" `05:150–168`. Ô nhẹ ghi `file:dòng` ở các bảng O1–O14, P1–P12 và mục 4 vòng 2, không trong ô lưới; pm nhận.
- [x] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại; "drum" chỉ ở chỗ cho phép.
  - (pm 10/12) Tester vòng 1 grep đủ danh sách kể cả "tiếng vang", "cao độ": 0; dev A2, A3 grep lại: 0. `drum` chỉ ở thẻ ve sầu (`01:654–656`), chim gõ kiến (02, `03:62`), thẻ cồn cát (`07:598`). `clap` / "vỗ tay" đúng một lần `07:168–169`. "đàn" toàn nghĩa bầy (phiên chính nhận). `yell` chỉ trong *yellow*. Hint "Whales make music" `03:327` đã đổi (bỏ "music").
- [x] **An toàn, cao/to và ví dụ khắp thế giới:** đọc cả 7 bài.
  - Bài 04 đúng một câu an toàn giông (`file:dòng`); bài 01 "hum gently"; 0 câu hét, tai nghe, vào hang.
  - 0 chỗ dùng "to/nhỏ" thay "cao/thấp" hay ngược lại.
  - Bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
  - (pm 10/12) Tester vòng 1: giông đúng một câu `04:204` "hear thunder? Go inside with a grown-up." cộng ví dụ `04:145` "very loud sounds can hurt our ears"; `01:352` "Touch your throat gently and hum."; 0 câu hét, tai nghe, vào hang, áp tai xuống đất, bắt dơi, ếch, dế; bài 07 tiếng sói tru và một lần vỗ tay. Cao ≠ to: 0 chỗ lẫn (vòng 2 soát lại chữ đổi). Bảng châu lục **≥ 6** (Á, Phi, Âu, Bắc Mỹ, Nam Mỹ, Nam Cực; thêm Bắc Cực); 0 ô chỉ có ví dụ Việt Nam.

**Máy kiểm**
- [x] `content-cli terms content/discoverer/am-thanh-quanh-ta` (chạy **sau** khi SK-158 chốt chữ, vì #12 là "đã học"):
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
  - (pm 10/12) Dev A chạy sau khi M, N chốt chữ #12. HEAD → A3 (mặc định = `group`): 01 **6 → 3** (bỏ `croak` khỏi từ vựng, `howls`/`clicking` nói bằng lời thường); 02 2; 03 1; 04 0 → 1 (`howls` không in đậm, vì `howl` là từ vựng bài 07); 05 2; 06 2 → 3 (`click` nay mới ở 06, đúng trần); 07 0. **0 bài > 3.** Cả nhóm Discoverer: 17 → 16 (mặc định), 34 → 33 (`group`); ngoài lô không tăng. Scientist không file nào đổi.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - `image_reuse_target_missing` `02:325` = 0.
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
  - (pm 10/12) A3: toàn kho 0 lỗi, 584 cảnh báo. Chủ đề 29 → 8, chỉ còn `md_needs_check`: `rubric_term_ceiling` 1 → 0, `rubric_lead_sentence` 2 → 0, `rubric_axis_question` 7 → 0, `arrange_label_long` 10 → 0, `image_reuse_target_missing` `02:325` 1 → 0; `fact_numbers` 2 mới ở A2 (`03:172–173`) → 0 ở A3. `age_words_en`, `hint_*` = 0 ở mọi pha. Không lệnh miễn nào ở #13. `--key-points`: 0 `key_point_picture`, 7/7 khớp `KeyPointPicturesTests.table` (05 dựng lại vẫn [1, 3, 4]).
- [x] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
  - (pm 10/12) Như SK-158: dev A3 ghi "0 dòng đỏ", không lập bảng theo cột; dữ kiện đủ ở dev A, A2 (`fact_numbers` `03:172–173`), A3. pm lập bảng đối chiếu ở mục "pm nghiệm thu" và tick.
- [x] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận; không chỗ nào > 235.
  - (pm 10/12) Dev A, A2 ghi từng bài; A3 đo lại sau khi phiên chính đổi `fact` `03:172–173` và VI ý ba bài 05. Câu EN > 10 từ: 0; câu chính dài nhất 10. Ký tự EN / VI (A2): 01 64/70 · 02 58/58 · 03 54/59 · **04 68/77** · 05 66/54 · 06 49/65 · 07 57/66; A3: dài nhất vẫn 04 68/77. Không chỗ nào > 235.
- [x] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1.
  - (pm 10/12) Bỏ một khối có lý do: từ vựng `croak` bài 01 (`55b64e69…`, hạ K14 6 → 3); thêm `shake` (`8ae7a6cb…`, `ids` điền). Nhóm `explore_loud` và lựa chọn `q2_grow` không có dòng `id:` (khớp HEAD). `version` tăng 1: 05 `explore`, `q1`; 06 `explore`; 07 `w2` ("gorge" → "canyon"), `q2` (`freeze` → `grow`). A3: 0 khối > HEAD + 1.

**Ảnh**
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - Ảnh bỏ đã grep `same_as` chéo chủ đề.
  - Không khoá mồ côi, không con trỏ chết.
  - (pm 10/12) Ảnh mới duy nhất: `05 explore_loud` "Cabin Coulee Thunderstorm" (USFWS, Public domain, Commons), designer **đã mở trang gốc 10/12**. `05 tray_low` crop riêng chỉ voi mẹ và `q5` thành mục riêng, cùng ảnh CC BY 4.0 (Panchalmaulik01) đã mở trang gốc; alt giỏ sửa theo ảnh. Khoá bỏ `explore_rumble`, `q2_freeze`, `vocab.croak`: grep `same_as` không chỗ nào mượn. `02 q1_cloud` trỏ `w3_cloud` của `cay-song-the-nao/re-hut-nuoc`; `q2_grow` mượn `tray_sunflower`. A2, A3: 0 thiếu, 0 mồ côi, 0 `same_as` chết, lệch khung 0, `image_small` 0, `image_reused` 0.

**TTS và build**
- [x] **Chỉ một bản `run-vi.sh` cho cả lô:** người khởi động ghi ở Thảo luận **SK-158** (luật đủ ở tiêu chí SK-158: `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng, dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi ngay sau khi khởi động, giờ `VIDONE`); người khác không chạy. Ticket này chỉ trỏ sang dòng đó.
  - (pm 10/12) Theo ô tương ứng SK-158: đủ ba bằng chứng (`pgrep` rỗng, dòng `TTS VI: dev A3 lô 10, bắt đầu 11:15, PID 30763`, `VIDONE` 12:57:32). #13 chạy sau #12 trong cùng một lượt.
- [x] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 90 clip SK-097 cho phần đã sinh lại.
  - (pm 10/12) A3: sáu bước exit 0; gói phẳng `7ccc7932621c`, tách `dadf1abd4498`, chủ đề version `96684ce314a3`. Clip mới #13 EN 171 / VI 158; TTS VI #13 3 739 s. Cờ VI mới: 20 `asr` (bài 05 ×12, 06 ×4; phần lớn "ễnh ương", "nòng nọc"), 0 `long_pause`; tổng cờ cả chủ đề **92** (`still_flagged`; SK-097 cũ 90). pm đã cộng vào `cho-duy.md` mục 8 (dòng "lô 10"), ghi rõ thay số 90.

**Test iOS**
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `am-thanh-quanh-ta/*` trong `QuizWaveOneTests.swift`), `SK097SoundsUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `nature_sounds`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô (nên là bài 05), và mở Chơi cả 7 bài.
  - Swap < 0,5 GB thì ghi nợ.
  - (pm 10/12) Lượt chung với SK-158: **138/138 pass**. `SK097SoundsUITests` 3, `InfoPlistTests` (`nature_sounds`), `SK116…testEveryDiscovererBoard` (gồm 4 bảng #13), `SK117…testSoundLesson5BasketsToReward` (chơi trọn bài 05 dựng lại tới Thưởng, khẳng định không còn `explore_rumble`), `testEveryLightAndSoundLessonOpensItsPlay` (mở Chơi 7 bài). Log, xcresult như SK-158. Swap: tester không ghi; dev A3 sau build trống 1 203 MB, không nợ.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
  - (pm 10/12) Danh sách ở mục "pm nghiệm thu"; `cho-duy.md` mục 9 dòng "lô 10".
- [x] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-159`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (`6f4a264`; phiên chính tick sau khi commit.)

## Phụ thuộc
- SK-158 (#12) chạy song song: một lần build, một lượt simulator chung, một bản `run-vi.sh`. Bốn câu Khởi động và số K14 của ticket này phụ thuộc chữ đã chốt của SK-158.
- SK-155 (*Sông hồ*), SK-148 (*Đại dương*), SK-152 (*Nước đổi dạng*) done: các bài được Khởi động trỏ tới đã viết lại.
- SK-150, SK-153 (máy đếm) done. Dev đo "số trước" trên bản chép HEAD lúc mở lô.
- TTS chạy tuần tự. Không chạy `build`/`tts` khi ios-dev đang build hay test.

## Quyết định đã ghi
- (pm 10/12) **Lô 10 = SK-158 + SK-159 song song** (xem SK-158). #13 cần #12 làm bài trước (`prerequisites`), nên SK-159 chốt bốn câu Khởi động trỏ #12 sau khi SK-158 chốt chữ các ô được trỏ.
- (pm 10/12) **Một ticket 7 bài, hai content-editor:** O làm 01–04 (sinh ra, đi tới tai, dưới nước, to/nhỏ) + phần chung; P làm 05–07 (cao/thấp, dơi và cá heo, tiếng vọng). Lý do: 06 và 07 dính nhau (tiếng vọng); 05 nặng nhất (B6) nên P có ít bài hơn.
- (pm 10/12) **Tester chấm đủ ≥ 4 bài** (01, 04, 05, 07) cộng mọi bài dựng lại. Lý do: 05 có ba lỗi nặng ở bản rà mẫu; 04 có câu an toàn giông duy nhất; 07 là capstone.
- (pm 10/12, chép SK-157) K14 máy vượt trần: từ đời thường không gọi tên khái niệm thì không tính; tên con vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm thì nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 10/12) `age_words_en` / `hint_too_long` / `hint_names_position` mới: sửa trước TTS, không miễn.
- (pm 10/12) Đổi thứ tự ô Học, thêm hay bỏ ô = dựng lại (bài học SK-157 bài 05).
- (pm 10/12, lúc nghiệm thu) Nhận `fact` cá voi xanh `03:172–173` bản cuối của phiên chính ("A blue whale's call can travel very far at sea." · "Tiếng gọi của cá voi xanh có thể đi rất xa trong biển."), dù tester vòng 2 duyệt bản trước ("hundreds of kilometres"). Lý do: cùng ý "đi xa" tester đã xác nhận đúng, chỉ bỏ số và đơn vị cho hết `fact_numbers`; A3 sạch. Số liệu ở dòng `[CẦN KIỂM]` `03:174`.
- (pm 10/12, lúc nghiệm thu) Giữ "ễnh ương" cho ảnh American bullfrog ở lô này (tester K7 nhẹ: ễnh ương ở Việt Nam là loài khác). Đưa lên `cho-duy.md` mục 9 cho chuyên môn chọn tên; nếu đổi thì sửa 05, 06 và sinh lại khoảng 8 clip VI (cũng đang có cờ ASR ở mục 8).
- (pm 10/12, lúc nghiệm thu) Ô "dòng đỏ" tick dù dev A3 không lập bảng theo cột (như SK-158).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (10/12)
(dev 10/12, HEAD `16ec959`, cây làm việc sạch) Chỉ lệnh đọc: `terms` (mặc định và `--unbold group`), `validate --min-app-version 0.4.0 --key-points`, `ids`, `images check`, `import --out`, `kp.mjs` với `reference-engine.mjs`, script đo chữ trên md. Không `tts`, `build`, `run-vi.sh`, không sửa `content/`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|run-vi'` rỗng lúc đo. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/L10/` (`terms-am-thanh-quanh-ta-{topic,group}.txt`, `validate-am-thanh-quanh-ta.txt`, `ids-version-images.txt`, `measure.json`). **Lưu ý:** "đã học" của #13 tính cả #12 ở bản HEAD hiện tại; SK-158 đổi chữ thì số K14 của #13 có thể đổi: dev A2 chạy lại `terms` sau khi M, N chốt.

**1. K14 máy (`terms`, trần 3): 1 bài vượt trần (01), cả hai chế độ giống nhau**
| Bài | mặc định | `group` | Từ (mặc định) |
| --- | --- | --- | --- |
| 01 | **6 (!)** | **6 (!)** | vibration, throat, croak, howls, buzz, clicking |
| 02 | 2 | 2 | rumble, woodpecker |
| 03 | 1 | 1 | beluga |
| 04 | 0 | 0 | (không) |
| 05 | 2 | 2 | pitch, peep |
| 06 | 2 | 2 | echo, murky |
| 07 | 0 | 0 | (không) |
Chi tiết bài 01 (cần bỏ ≥ 3 để về 3): `vibration` (`01:15`, nhãn + từ vựng), `throat` (`01:27`, từ vựng `extra`), `croak` (`01:165`, từ vựng), `buzz` (`01:224`, từ vựng), **`howls`** (`01:169`, **không in đậm**: do `howl` là từ vựng `extra` của bài 07), **`clicking`** (`01:643`, **không in đậm**: do `click` là từ vựng của bài 06). → O: `howls` và `clicking` nằm ở chữ thẻ/ô, nói bằng lời thường ("a wolf calls", "makes a clicking sound" → "makes a click" cũng là `click`; dễ nhất là đổi sang "calls"/"sound"); `throat` (kế hoạch gốc `extra`) hoặc `croak` bỏ khỏi khối từ vựng và nói bằng lời thường; khối từ vựng còn **đúng 4** (sàn schema `/vocab ≥ 4`): bỏ một khối thì phải thay khối khác (từ thường như `shake`/`sound`). Giữ `vibration` (từ chủ đạo cả chủ đề).
Các bài khác: `travel` "bỏ qua (từ thường)", `solid` "đã gặp ở bài trước" (*Cây sống* 02, *Nước đổi dạng*), nên 02 chỉ còn `rumble`, `woodpecker` (woodpecker là tên con vật có ảnh; pm xét nhận ở mức bài nếu thêm từ). 03 `beluga` 1; `underwater`, `song`, `call` là từ thường. 04 K14 = 0 (`thunder` đã học ở *Thời tiết*, `distance`, `loud`, `quiet` thường). 05 `high`, `low` thường; `pitch`, `peep` mới. 06 `moth` (`extra`) đã gặp ở #12 bài 05, `click` ở bài 06 là từ vựng nhưng máy xếp "đã gặp ở bài trước"; hai từ mới là `echo`, `murky`. 07 `wall`, `soak up`, `fade`, `howl`: 0 mới.
`terms --group discoverer` (HEAD): 97 bài, **17 bài vượt trần** mặc định (`am-thanh-quanh-ta/01` là bài này); `--unbold group`: 34 bài vượt trần. Đầu ra `terms-discoverer-all{,-group}.txt`.

**2. `validate`: 0 lỗi, 29 cảnh báo** (7 bài + `_topic`). Theo mã: `arrange_label_long` **10** · `md_needs_check` 8 (7 bài + `_topic`) · `rubric_axis_question` 7 (mọi bài, nợ HEAD) · `rubric_lead_sentence` 2 · `rubric_term_ceiling` 1 · `image_reuse_target_missing` 1. **0** `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `alt_words_en`, `key_point_picture`, `md_bad_value`, `md_ref_unknown`.
| Dòng | Mã | Nội dung | Ai |
| --- | --- | --- | --- |
| `01:169` | rubric_term_ceiling | K14 6 > 3 (xem mục 1) | O |
| `01:157` | rubric_lead_sentence | ô đầu `explore_animal`: "Animals shake their wings or throats to make sounds." có thuật ngữ mới `throat` | O |
| `06:130` | rubric_lead_sentence | ô đầu `explore_echo`: "An echo is a sound that bounces back to you." có thuật ngữ mới + dạng định nghĩa ("is a sound that") | P |
| `02:243`, `:251`, `:260`, `:269` | arrange_label_long | 4 thẻ Chơi bài 02 (`arrange_throat` EN 24; `arrange_ear` EN 26/VI 25; `arrange_spread` EN 35/VI 33; `arrange_air` EN 25/VI 27; trần EN 22, VI 21) | O |
| `04:273` | arrange_label_long | `arrange_forest` EN 23 > 22 | O |
| `06:264`, `:281` | arrange_label_long | `arrange_click` VI 24; `arrange_hit` VI 23 > 21 | P |
| `07:250`, `:258`, `:276` | arrange_label_long | `arrange_throat` EN 24; `arrange_back` EN 24; `arrange_hear` EN 23 > 22 | P |
| `02:325` | image_reuse_target_missing | q1 option `q1_cloud` dùng lại `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (khoá không còn) | designer: `w3.w3_cloud` của `cay-song-the-nao/re-hut-nuoc` |
`rubric_axis_question`: 01:136, 02:113, 03:112, 04:113, 05:112, 06:113, 07:113 → O, P thêm dòng `> Câu hỏi trục:` dưới `## Học`.
`[CẦN KIỂM]` máy đếm: 01 **7** · 02 **7** · 03 **9** · 04 **6** · 05 **8** · 06 **9** · 07 **7** · `_topic` 10. Tổng 7 bài: 53 dòng.

**3. Ô Học (Discoverer không có đoạn đọc; đo trên md) và câu > 10 từ**
| Bài | EN dài nhất ô Học (ký tự) | VI dài nhất (ký tự) | câu chính dài nhất | ví dụ > 8 từ |
| --- | --- | --- | --- | --- |
| 01 | 64 (`sentence.en` :176) | 70 (:177) | 10 từ | 0 |
| 02 | 59 (`fact.en` :170) | 58 (:188) | hai câu: 11 từ cộng, mỗi câu ≤ 10 | 1 |
| 03 | 54 (:167) | 56 (`fact.vi` :132) | 10 | 1 |
| 04 | **68** (:130) | **77** (:188) | 10 | 0 |
| 05 | 66 (:167) | 72 (`fact.vi` :132) | hai câu: 11 từ cộng | 1 |
| 06 | 49 (`fact.en` :132) | 65 (`fact.vi` :133) | 10 | 0 |
| 07 | 57 (:130) | 66 (:131) | 10 | 0 |
Không chuỗi ô Học nào > 77 ký tự (trần 235). **Câu EN > 10 từ trong chữ bé đọc hay nghe (kể cả hint, feedback, explanation, alt, fact, ví dụ, từ vựng): 0** (gạch nối tính hai). Câu chính hai câu (05 `:167` "Fast vibrations make high sounds. Slow vibrations make low sounds."; 02 ô Drumming on wood `:168`) mỗi câu ≤ 10.

**4. Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`; hai nguồn khớp; 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | gap (điểm ô chọn − ô kế) | `QuizWaveOneTests.swift` 776–780 |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 4, 4, **1** | khớp (778) |
| 02 | [1,2,4] | 3, 4, 3 | khớp (777) |
| 03 | [1,2,3] | 4, 4, 5 | không có dòng (mặc định [1,2,3]) |
| 04 | [1,2,3] | 6, 4, 7 | không có dòng (mặc định [1,2,3]) |
| 05 | [1,3,4] | 5, 5, 7 | khớp (776) |
| 06 | [2,3,4] | 4, 4, 5 | khớp (779) |
| 07 | [1,3,4] | 4, 4, 5 | khớp (780) |
Gần hoà duy nhất: **01 ý 3** → ô 4 "Quiet again" 3 từ chung vs 2 ("Vibration"): content-editor làm rõ chữ ý 3 hay nhãn ô 4 (ý 3 chỉ có `vibration`, `stop`, `sound`). → ios-dev: hai bài [1,2,3] (03, 04) không có dòng; xác nhận mặc định. Đổi ô thì báo.

**5. Khối từ vựng (`id` 8 ký tự đầu · `tier`) và `version`.** Mọi khối `warmup`/`learn`/`quiz` hiện `version: 1` (HEAD + 1 = 2 khi đổi nghĩa). `ids` báo 0 id trống.
01 vibration `2972b6a5`, buzz `23ce1f66`, croak `55b64e69`, throat `9637097c` (extra) · 02 travel `b6080564`, solid `2056bd55`, rumble `4cebb7e9`, woodpecker `59e28116` (extra) · 03 underwater `a0e40de5`, song `f40caac7`, call `93ac90e2`, beluga `a70099f4` (extra) · 04 loud `9d8e0535`, quiet `2d0986b7`, thunder `87c31188`, distance `c77fbe29` (extra) · 05 high `37d46871`, low `a3f36a45`, pitch `726554df`, peep `7bd76ef5` (extra) · 06 echo `6b855f6f`, click `48b8ac0a`, murky `ea6d97c1`, moth `2d4563d5` (extra) · 07 wall `1b794c72`, soak_up `0742410c`, fade `d42b6bd0`, howl `ea7a1b82` (extra). Mỗi bài đúng 4 khối (sàn schema). Thẻ thưởng (`nature_sounds`): cicada_card `af662714`, golden_mole_card `3f39d6eb`, snapping_shrimp_card `23f9f1b1`, howler_monkey_card `49cf3619`, coqui_card `8e977536`, oilbird_card `07c7f52c`, singing_dunes_card `046f9e00` (rare).

**6. `id` ảnh (khoá `image`)** — danh sách đầy đủ 7 bài ở `ids-version-images.txt`. Khoá cần để ý:
- Bị chủ đề khác mượn (gỡ hay đổi khoá thì sửa chỗ mượn): `bao-ve-thien-nhien` 01 (`explore_soft` của bài 07 `:52`; `explore_animal` `:369`, `q3_owl` `:379`, `tray_wolf` `:425`, `tray_lion` `:508` của bài 01), 02 (`explore_vibration` của bài 01 `:374`), 04 (`explore_animal` `:415`), 05 (`q3_eagle` `:354`, `explore_air` của bài 02 `:466`), 06 (`q3_snow` của bài 04 `:419`, `explore_reef` của bài 03 `:480`).
- Mượn trong chủ đề (đổi khoá thì sửa cả hai chỗ): bài 05 mượn nhiều nhất từ bài 01 (`explore_stop`, `tray_lion`, `tray_hummingbird`, `tray_mosquito`, `q3_butterfly`, `q3_owl`, `q3_eagle`) và 02, 04; bài 06 từ 01, 02, 03, 05; bài 07 từ 01 (`tray_wolf` ×2), 02, 04, 06.
- Mượn của *Ánh sáng* (SK-158): 17 chỗ (`explore_order` 08, `explore_gaps`/`q3_spiral`/`q1_river`/`explore_forest` 03, `explore_block` 05 ×2, `explore_bounced`, `tray_snow` ×3, `tray_firefly`, `tray_lava`, `explore_sun`, `q4_rainbow` 02, `explore_ripples`/`tray_heron`/`tray_windy`/`tray_bark`/`explore_everything` 07). SK-158 giữ khoá hay báo.
- `images check`: 0 file chọn ảnh lỗi, lệch khung **0**, `image_small` **0**, `image_reused` **0**. Nợ A5 lệch khung/`image_small` không rơi vào chủ đề này.

**7. Chữ cấm (grep chữ bé đọc, nghe kể cả `alt`; trừ dòng `>`, `image.brief`, `note`, Ghi chú)**
| Chữ | Kết quả | `file:dòng` | Ai |
| --- | --- | --- | --- |
| frequency, tần số, amplitude, biên độ, hertz, decibel, ultrasound, siêu âm, hạ âm, echolocation, sonar, màng nhĩ, sound wave, shout, scream, hét, la to, headphones, tai nghe, guitar, violin, loa, speaker, phone, điện thoại, map, bản đồ | **0** | | |
| **"tiếng vang"** (cấm: dùng "tiếng vọng") | **1** | `02:171` `fact.vi`: "Chim gõ kiến hay gõ vào cây rỗng, vì tiếng vang to hơn." (EN `:170`) | O |
| `drum` ngoài chỗ cho phép (chim gõ kiến, so sánh ve sầu, cồn cát) | **2** | `01:207` `examples.3.en` "rain drums on big leaves"; `03:156` `examples.1.en` "some fish drum with a bubble inside them" | O (01, 03): đổi động từ ("patters" / "make a thumping sound" tránh "drum") hoặc pm nhận là so sánh |
| `drum` đúng chỗ cho phép | giữ | chim gõ kiến `02:165` (nhãn "Drumming on wood"), `02:168`, `:170`, `:509`, `:570`, `03:61`; ve sầu `01:641`, `:643`; cồn cát `07:583` | |
| `clap` (chỉ một lần ở bài 07) | 1 | `07:161`–`:162` | đúng |
| "đàn" (nhạc cụ) | **0 nhạc cụ**; **12 chữ "đàn" = bầy** (đàn voi, đàn chim cánh cụt, đàn cá heo, đàn dơi) | alt.vi `02:156`, `:402`, `:563`, `03:53`, `:193`, `:241`, `:589`, `05:318`, `06:175`, `:319`, `:413`, `:558`, `07:54`; hint.vi `02:521`, `03:56` | pm/O: từ khớp máy grep nhưng không phải nhạc cụ; cân nhắc "bầy" để tránh nhầm khi tester grep |
| `yell` | chỉ chuỗi con của "yellow" (alt `01:496`, `:511`, `:518`, `04:389`, `07:428`) | | không phải vi phạm |
**Cao độ (nợ B6):** `05:142` `examples.3.vi` "tiếng cao hay thấp gọi là cao độ"; `05:586` từ vựng `pitch` VI "cao độ (độ cao thấp của tiếng)"; `05:588` ví dụ VI "cao độ cao". → P: "độ cao của âm" hay lời thường, ghi `[CẦN KIỂM]`.

**8. Số liệu và tên địa danh trong chữ bé đọc (K16, G5)** (số có nguồn ở dòng `>` ngay dưới; "chưa mở" = nguồn đã ghi nhưng người duyệt chuyên môn chưa mở)
| Số / tên | `file:dòng` | Nguồn |
| --- | --- | --- |
| "many times in just one blink" · "rất nhiều lần chỉ trong một cái chớp mắt" (ong đập cánh; thật khoảng 230 lần/giây) | `01:178`–`:179` | Altshuler 2005 PNAS; Britannica "Honeybee" (chưa mở, `01:180`) |
| "over ten minutes" · "hơn mười phút" (bài hát cá voi lưng gù; thật 10–20 phút) | `03:131`–`:132` | NOAA Fisheries "Humpback whale"; Discovery of Sound in the Sea (chưa mở, `03:133`) |
| "about four times faster" · "khoảng bốn lần" (âm thanh trong nước so với không khí; thật khoảng 1 500 so 340 m/s) | `03:169`–`:170` | NOAA Ocean Explorer "Sound in the sea"; DOSITS (chưa mở, `03:171`) |
| "hundreds of times each second" · "hàng trăm lần mỗi giây" (cánh muỗi; thật 500–800) | `05:169`–`:170` | Bomphrey 2017 Nature; Smithsonian (chưa mở, `05:171`) |
| "two-note call" · "Two notes, low then high" (ếch coquí; thẻ thưởng) | `05:612`, `:614` | USGS "Coqui frog"; Narins & Capranica 1976 (chưa mở, `05:619`) |
| "hundreds of insects each night" · "hàng trăm con côn trùng" (dơi) | `06:151`–`:152` | USFWS "Bats: natural pest control"; BCI (chưa mở, `06:153`) |
| "several times" · "nhiều lần" (tiếng vọng trong hẻm núi sâu) | `07:132`–`:133` | NPS "Grand Canyon soundscape"; Britannica "Echo" (chưa mở, `07:134`) |
| "some dunes" (cồn cát hát; `>` ghi khoảng 30 nơi, chữ bé không có số) | `07:583` | Andreotti 2004 PRL; NPS Kelso Dunes (chưa mở, `07:589`) |
| "Sahara" · "Xa-ha-ra" (alt cồn cát) | `03:109`–`:110` | mô tả ảnh, không phải dữ kiện học |
| "Cá sấu Mỹ" (nhãn thẻ Chơi, American alligator) | `05:284`, `:376` | tên loài, nguồn ở `>` `05:291` (chưa mở) |
| "Coquí frog" (tên thẻ thưởng; Puerto Rico chỉ ở `image.brief`) | `05:610` | USGS (chưa mở) |
| Cánh muỗi, ong "bao nhiêu lần/giây" ở dòng `>` (K16: số có mốc quen) | `01:180`, `05:171` | có nguồn; chữ bé không có con số |
**Không có số liệu "chưa có nguồn".** Ghi chú cũ `04:606` còn nói "`fact` nói tên thác" (thác Victoria) nhưng `fact` hiện không nêu tên thác: P/O sửa dòng `>` cho khớp, hoặc đưa tên thác vào chữ nếu muốn (khi đó cần ảnh đúng thác Victoria). Chữ bé đọc nói gì về nơi chốn: chỉ Sahara (alt), Cá sấu Mỹ, Coquí; G5 (≥ 4 châu lục) tester dán bảng.

**9. Tham chiếu chéo**
- `image_reuse_target_missing` **`02:325`**: `q2_cloud` của `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đã xác nhận). Cách sửa: `w3_cloud` của `cay-song-the-nao/re-hut-nuoc` → designer.
- `recall_from` (Khởi động; câu → dòng → hỏi gì → trỏ tới). Bốn câu trỏ #12 (đổi theo SK-158):
| Câu | Dòng | Hỏi gì (đáp án) | Trỏ tới | Câu chính hiện tại của ô được trỏ |
| --- | --- | --- | --- | --- |
| 01 w1 | `01:49` | "Sunlight is a mix of many colours." (True) | #12 bài 08 | `explore_white` `08:130` "Sunlight looks white, but it is a mix of colours." (câu này đang bị `rubric_lead_sentence`: N có thể đổi) |
| 01 w2 | `01:71` | "Which one shows the path light takes?" (a straight sunbeam) | #12 bài 03 | `explore_beams` `03:133` "Sunbeams look straight. Light travels in straight lines." |
| 04 w2 | `04:71` | "Which one only bounces light?" (a snowy mountain) | #12 bài 02 | `explore_bounced` `02:217` "Many bright things only bounce light, like water and snow." |
| 06 w2 | `06:71` | "Which one shows a clear reflection?" (a heron on a calm pond) | #12 bài 07 | `explore_still` `07:149` "Smooth, still water reflects a clear picture, like a mirror." |
Các câu còn lại: 01 w3 `01:119` "Air is all around us, but we cannot see it." (True) → `nuoc-doi-dang/khong-khi-o-quanh-ta`; 02 w2 `02:71` "Which one is a gas?" (air bubbles) → `nuoc-doi-dang/the-ran-long-va-khi`; 03 w2 `03:70` "Why do mother sea turtles come to the beach?" (to lay eggs) → `dai-duong/ca-voi-va-rua-bien-di-xa` (lô 6); 05 w2 `05:70` "Which picture shows baby frogs?" (tadpoles) → `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho` (lô 8 **dựng lại**; bản rà B6 gợi ý đổi sang câu ôn rung); 07 w2 `07:71` "Which picture shows a deep gorge?" (a narrow gorge) → `song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui` (lô 8). w1 trong chủ đề: 02 w1 `02:49` (bài 01), 03 w1 `03:48` (02), 04 w1 `04:49` (03), 05 w1 `05:48` (04), 06 w1 `06:48` (05), 07 w1 `07:49` (06).
- Chiều ngược lại: không có chỗ nào ở #12 trỏ vào *Âm thanh*.
→ **content-editor (O, P):** (1) bài 01 hạ K14 từ 6 về ≤ 3 (mục 1); (2) thêm `> Câu hỏi trục:` mọi bài; (3) ô đầu 01 (`01:157`) và 06 (`06:130`) `rubric_lead_sentence`; (4) rút nhãn 10 thẻ Chơi `arrange_label_long` (02 ×4, 04, 06 ×2, 07 ×3); (5) "tiếng vang" → "tiếng vọng" `02:171`; (6) `drum` ở `01:207`, `03:156`; (7) "cao độ" (bài 05); (8) cân nhắc "bầy" thay "đàn" ở các `alt.vi`/`hint.vi` liệt kê; (9) chốt bốn câu Khởi động trỏ #12 sau khi M, N báo. → **designer:** `02:325` trỏ `w3_cloud`. → **ios-dev:** 03, 04 không có dòng [1,2,3]; xác nhận mặc định.

### phiên chính sau dev số trước (10/12)
- **Nhận 12 chữ "đàn" nghĩa là bầy** (đàn voi, đàn cá heo…): luật G2 cấm "đàn" nhạc cụ. Giữ; không thêm "đàn" nghĩa nhạc cụ ở đâu.
- Phải sửa: "tiếng vang" `02:171`; `drum` ngoài chỗ cho phép `01:207`, `03:156`; "cao độ" `05:142`, `:586`, `:588`; ghi chú `04:606` sai với `fact` hiện tại; `q2_cloud` trỏ chết `02:325`.
- Bài 01 K14 6 → ≤ 3 là việc nặng nhất của O. `howls`/`clicking` (01:169, 01:643) bị tính vì là từ vựng bài sau: đổi chữ ở bài 01 chứ không đổi từ vựng bài 06, 07.
- Khởi động trỏ sang #12: O/P viết theo bốn câu chính dev đã ghi (`08:130`, `03:133`, `02:217`, `07:149` của #12); M/N sẽ báo nếu đổi. Chạy lại `terms` sau khi SK-158 chốt chữ (dev pha A).

### content-editor O vòng 1 (10/12)
(content-editor O, bài 01–04 và `_topic.md`. **Phiên này không có công cụ chạy lệnh, nên chưa chạy `validate`, `terms`.** Mọi số K14, số từ, số ký tự dưới đây là tay đếm; dev hoặc phiên chính chạy `validate` (+ `--key-points`) và `terms` hai chế độ rồi dán. Không `tts`, `build`, không commit. Không sửa 05–07. Bản vẫn là nháp AI.)

**Đổi gì mỗi bài (không đổi thứ tự ô, số ô, thẻ Chơi, đáp án; không bài nào dựng lại)**
| Bài | Bậc | Đổi |
| --- | --- | --- |
| 01 | viết lại chữ | K14 6 → 3. Từ vựng: bỏ `croak`, thêm `shake` (thường), giữ vibration, buzz, throat. Bỏ `howl`, `click` khỏi chữ bài (sói "calls", ve sầu "shaking tiny drums"; thẻ sói "Calling wolf"). Ý chính một và câu chính ô đầu bỏ `throat`: "Animals make sound by shaking parts of their bodies." (hết `rubric_lead_sentence` 01:157); `throat` vào ví dụ một. Ý ba "When the shaking stops, the sound goes quiet." (tách ý 3 khỏi ô Vibration, gap 1 → 2–3). Thêm câu trục "Does every sound need something to shake?"; ô cuối Quiet again trả lời; ví dụ ba ô một là câu hỏi dẫn. K4: rung động như khối thạch lắc. Ví dụ "cánh đập nhanh thì vo ve, đập chậm thì im" (chỗ dựa cho q3, K10). `drum` 01:207 → "rain taps on big leaves". Feedback q3 (bướm, cú, đại bàng) chỉ dùng "đập chậm", "cánh đứng yên". w1 đổi theo N: "Sunlight hides a mix of colours." q2, q3 giải thích có lý do (K13). `dựa trên` mọi câu. |
| 02 | sửa tại chỗ | Câu trục "How does a sound reach your ears?"; ô cuối Catching sound trả lời; ví dụ một ô đầu là câu hỏi dẫn. K4: rung động lan "như vòng sóng trên mặt ao" (ô đầu, nhắc ở q1), tai "như cái bát" (ô cuối; hint q4 "bowl"). "tiếng vang" 02:171 → "cây rỗng kêu to hơn". Rút nhãn bốn thẻ Chơi (EN 20 · 20 · 19 · 17, VI 17 · 17 · 19 · 21; hết `arrange_label_long`). q1, q2, q3 giải thích có lý do (K13). Feedback hải cẩu, rùa chỉ nói "vành tai" như ô Học (K10). `q2_cloud` (02:325) → brief trỏ `w3_cloud` của `cay-song-the-nao/re-hut-nuoc`. `dựa trên` mọi câu. |
| 03 | sửa tại chỗ | Câu trục "Do calls travel through water, air, or both?"; ô cuối Above the waves trả lời (ví dụ ba "so calls travel through both water and air"); ví dụ một ô Far and wide là câu hỏi dẫn. `drum` 03:156 → "some fish shake a bubble inside them". q1, q3 giải thích có lý do. Feedback sao biển bỏ "bò chậm" (K10). K4: không có so sánh an toàn cho "nước mang âm thanh xa hơn", tả bằng kết quả (ghi ở dòng tự chấm). `dựa trên` mọi câu. |
| 04 | sửa tại chỗ | Câu trục "How can we tell how far away a storm is?"; ô cuối Count the seconds trả lời; ví dụ hai ô Flash là câu hỏi dẫn. K4: âm thanh yếu dần xa "như vòng sóng ao" (ô Near and far), ánh sáng và âm thanh "như cuộc chạy đua" (ô Flash). Nhãn thẻ `arrange_forest` EN "Deer by the forest" (18 ký tự, hết `arrange_label_long`). q2 giải thích có lý do. Ghi chú hoạ sĩ 04:606 sửa khớp `fact` (xem dưới). `dựa trên` mọi câu. |
| `_topic.md` | phần chung | Xoá bảng "Tiến độ (03/12)" và "Còn mở" 1, 2, đánh số lại; thêm mục "Viết lại theo rubric K1–K16 (SK-159)"; bảng Kế hoạch (bài 1 từ core), Tên gọi (`shake`, dòng "kêu"), Thẻ thưởng (ve sầu), Khởi động (w1 bài 1, ghi bốn câu trỏ #12), Đáp án Đúng/Sai (01 w1), Chấm Mức D, "Còn mở" 3 thêm các so sánh mới. |

**K14 trước (dev, HEAD) → sau (tay đếm; trần 3)**
| Bài | Trước mặc định / group | Sau (tay) | Từ |
| --- | --- | --- | --- |
| 01 | 6 / 6 | **3** / 3 | vibration, throat, buzz (bỏ croak, howls, clicking) |
| 02 | 2 / 2 | 2 / 2 | rumble, woodpecker |
| 03 | 1 / 1 | 1 / 1 | beluga |
| 04 | 0 / 0 | **1** / 1 | howl (gặp đầu tiên ở bài 04 vì bài 01 không còn; vẫn ≤ 3) |
Lưu ý → dev: bỏ khối `croak` thì `croak` không còn là thuật ngữ vì không còn khối từ vựng nào mang nó (05, 06 chỉ dùng chữ bình thường); máy sẽ xác nhận. Bài 01 vẫn còn "chirp", "hum", "wobble", "jelly", "cicada", "hummingbird" (tên con vật, từ thường); nếu máy tính thì báo. `quiet` (ý ba 01) là từ vựng bài 04: dev nói `quiet`, `loud` là từ thường, mong khớp.

**`version` (HEAD + 1, tối đa)**: **không bump khối nào.** Lý do: chỉ đổi chữ cùng nghĩa (ý chính, ví dụ, giải thích, feedback, nhãn thẻ, w1 bài 01 theo N); không đổi đáp án, lựa chọn đúng/sai hay điều được hỏi. Hai chỗ có thể xét lại ở tester: 01 q3 (feedback cú "đập chậm" thay "lông mềm", lý do khác nhưng đáp án cùng; nếu tester cho là hỏi điều khác thì 1 → 2); 03 q3 (explanation_correct nay nêu lý do thay vì kể tên ba con).
Khối thêm/bỏ: **bỏ** từ vựng `croak` bài 01 (id `55b64e69-ff54-457d-ae46-d53b36688e01`); **thêm** từ vựng `shake` bài 01 (`id:` trống, ảnh dùng lại `tray_hummingbird`). Không đổi `id:` khác.

**Ảnh cần mới (→ designer):** không có. Chỉ đổi con trỏ: 02 `q1_cloud` trỏ `w3_cloud` của `cay-song-the-nao/re-hut-nuoc` (N cũng trỏ cùng khoá cho `08 q2_cloud`: khoá này nay dùng ở 4 chỗ qua các bài; designer xem có cần crop riêng). Bài 01 bỏ mượn `explore_recall` (*Sinh vật ở sông và hồ*): designer kiểm `same_as` ngược nếu có. Ảnh `tray_hummingbird` nay ba chỗ trong bài 01. `alt.en` đổi: 01 `tray_wolf` ×2 ("calling" thay "howling"); không đổi hình. Ảnh hợp lệ cho 04 `explore_big` phải là thác Victoria (chữ vẫn nói tên địa phương của thác).
**Ghi chú 04:606:** `fact` nói "tên địa phương của thác này nghĩa là làn khói biết gầm", không gọi tên Victoria; ghi chú nay nói rõ chữ chỉ đúng với thác Victoria nên ảnh vẫn phải đúng thác; không đổi `fact`.

**Ghép ý chính (→ dev, ios-dev):** 01 ý một và ý ba đổi chữ (ý một bỏ `throat`; ý ba bỏ `vibration`, thêm `shaking`, `quiet`); dòng `QuizWaveOneTests` bài 01 hiện [1,2,4], mong giữ, gap ý ba tăng. 02, 03, 04 không đổi ý chính; ô được ghép [1,2,4], [1,2,3], [1,2,3] mong giữ. Dev chạy `validate --key-points`.

**`[CẦN KIỂM]` mới (pm cộng `cho-duy.md` mục 9)**
1. 01 ô Vibration: rung động như khối thạch lắc.
2. 01 q3: cú đập cánh chậm nên bay êm (chữ bé chỉ nói "đập chậm, nên im"; lý do thật gồm cả lông mềm).
3. 02 ô Through the air: rung động lan ra như vòng sóng trên mặt ao (sóng nước lên xuống, không khí rung tới lui).
4. 02 ô Catching sound: tai hứng âm thanh như cái bát múc nước.
5. 04 ô Near and far: âm thanh đi xa yếu dần như vòng sóng ao rộng dần.
6. 04 ô Flash, then boom: ánh sáng và âm thanh như cuộc chạy đua, ánh sáng thắng.
(Đã nằm trong `_topic.md` "Còn mở" 1.)

**Chữ cấm, G3 (tay grep trên 01–04, bỏ dòng `>`, `image.brief`, Ghi chú):** không còn "tiếng vang"; `drum` chỉ ở chim gõ kiến (02 nhãn, câu chính, fact, q6, từ vựng; 03 w1 feedback), thẻ ve sầu 01 ("A drum on its body", "tiny drums"); `howl`, `click`, `croak` 0 ở 01; `alt` không có chữ cấm. Câu an toàn giông: 04 ví dụ ba ô Count the seconds, đúng một; 01 hint q1 "Touch your throat gently and hum." giữ. 12 chữ "đàn" nghĩa bầy giữ (02, 03, và bài của P).

**Câu hỏi cho người khác**
- → **content-editor P:** (1) `croak` không còn là từ vựng ở bài 01; bài 05 (bullfrog "croaks") và 06 dùng bình thường, nếu máy báo thì báo O. (2) Bài 04 nay có `howl` (gặp đầu tiên); bài 05, 06 dùng `howl` thì không thêm K14 cho bạn, nhưng 07 `howl` (từ `extra`) không còn "đã gặp ở bài 01". (3) Ngoài 01 không còn `click`, nên 06 `click` core vẫn mới ở 06 như dự kiến. (4) `_topic.md`: bảng Tên gọi "cao độ" và misconception/Lộ trình 05–07 là của P, O không đụng; bảng Đáp án Đúng/Sai hàng 05–07, `multi_choice` 05–07 O chưa đổi. (5) Câu 06 w2 (→ #12 bài 07 `07:149`): N nói giữ nguyên, bạn không cần sửa.
- → **content-editor M (#12 bài 01–04):** chưa thấy báo vòng 1. Cần xác nhận `03:133` "Sunbeams look straight. Light travels in straight lines." và `02:217` "Many bright things only bounce light, like water and snow." giữ nguyên (01 w2, 04 w2 dựa vào đó). Nếu đổi: ghi ở đây `→ content-editor O`.
- → **dev (pha A):** chạy `terms` hai chế độ cho `am-thanh-quanh-ta` và `terms --group discoverer` để xác nhận không bài ngoài lô tăng; chú ý `croak` ở 05/06 và `howl` ở 04.
- → **tester:** chấm đủ K1–K16 bài 01 (viết lại) và 04; soát 02, 03 theo K3, K5, K8, K10, K13. Nợ K10 mức nhẹ để tester xem: 03 q3 (đáp án đúng "cá voi trắng", "cá mú" không có ảnh chữ ở ô Học; chỉ "reef fish" và "whales" có), 03 q2 lựa chọn "in space" (ý bài 02, không có ở ô Học bài 03; giữ vì là ý "đặt sai chỗ" theo K11).

### content-editor P vòng 1 (10/12)
(content-editor P, bài 05–07 và các khối `_topic.md` của 05–07. **Phiên này cũng không có công cụ chạy lệnh: chưa chạy `validate`, `terms`.** Mọi số K14, số từ là tay đếm; dev hoặc phiên chính chạy `validate` (+ `--key-points`), `terms` hai chế độ rồi dán. Không `tts`, `build`, không commit. Bản vẫn là nháp AI.)

**Đổi gì mỗi bài**
| Bài | Bậc | Đổi |
| --- | --- | --- |
| 05 | **dựng lại** (đổi thứ tự ô, bỏ một ô, thêm một ô; → tester chấm đủ K1–K16) | Câu trục "Why does a mouse squeak high, but a bullfrog croak low?"; ô cuối Small and big trả lời. Ô Học còn bốn: High and low · **High is not loud (mới, thay ô Very low của voi)** · Fast and slow · Small and big; ô ghép ý chính vẫn [1, 3, 4]. K4: chiếc thước kẻ gảy trên mép bàn (đầu ngắn kêu cao, đầu dài kêu trầm) ở ô Fast and slow; "cổ họng nhỏ giống đầu thước ngắn" ở ô Small and big; "rung mạnh thì to, rung nhanh thì cao" ở ô mới. K10: ô mới nêu "cao khác to" bằng sấm (to mà trầm) và muỗi (nhỏ mà cao), không dùng sư tử, dế để hai thẻ khó của Chơi còn là chuyển giao. Ý chính một đổi "Songbirds sing high notes" → "A songbird sings high. A bullfrog croaks low." (cùng nghĩa). "cao độ" → "độ cao của tiếng" ở ví dụ ô một, `term.vi`, ví dụ từ vựng (đủ ba chỗ 05:142, :586, :588); ví dụ EN `pitch` đổi thành "Pitch tells us if a sound is high or low." Bỏ "dawn chorus" khỏi chữ bé. Khởi động w1 giữ câu, sửa hint (nhắc đúng cảnh ảnh sói) và giải thích có "so"; w2 **giữ** (ý chính hai bài *Sinh vật ở sông và hồ* vẫn có nòng nọc, ví dụ một ô Lúc nhỏ dưới nước), giải thích có "so". Quiz: q1 hỏi tiếng ễnh ương (không còn hỏi con voi vì ô voi bỏ); q1, q2, q4, q5, q6 viết lại gợi ý, giải thích (K12: bỏ câu có/không ở q6; q4 không chép câu chính; K13: có "so"). Chơi giữ nguyên chữ. |
| 06 | viết lại chữ | `rubric_lead_sentence` 06:130 hết: câu chính ô đầu "Sound can bounce off a wall, like a ball." (cảnh quen và so sánh quả bóng, K4; nhãn "What is an echo?" là câu hỏi dẫn). Câu trục "How does a bat know where a moth is in the dark?"; ô cuối Near or far trả lời, ví dụ một là câu hỏi dẫn, ví dụ hai "like a ball, close comes back fast". Ý hai: "murky water" → "muddy water" (K3; `murky` ở ví dụ và từ vựng). Ô Bats: ví dụ một "a bat can see, but night is dark" (K10 cho q6) và ví dụ ba chim yến hang (K10 cho q3). Ô Dolphins: ví dụ hai cá voi trắng và cá heo (K10 cho q3). Từ vựng `click` giữ nguyên nghĩa. Rút hai nhãn thẻ VI (`arrange_label_long` 06:264, :281). Khởi động w1 giải thích có lý do; w2 (→ #12 bài 07) hint, giải thích viết lại, giữ câu. Quiz: gợi ý q2, q3, q4, q5, q6 viết lại (hết câu có/không q5, lộ số "ba" q3), giải thích có lý do. |
| 07 | viết lại chữ | Câu trục "Why do we hear echoes in some places, but not in others?"; ô cuối Soft places trả lời; ví dụ một ô cuối là câu hỏi dẫn. Câu chính cả bốn ô **giữ nguyên**. K4: ô Cliffs "hard rock bounces the howl, like a ball"; ô Soft places "like a sponge, soft snow soaks up sound" (bọt biển đứng trước tên "soak up", K3). Ô Big caves ví dụ ba "big caves have hard walls, so they echo" (K10 cho q3). Rút ba nhãn thẻ EN (`arrange_label_long` 07:250, :258, :276): "A wolf's throat shakes", "It goes back, quieter", "The wolf hears itself". Khởi động w1 dùng "muddy" và giải thích có "so"; **w2 đổi "gorge" → "canyon"** (bài *Thác nước và hẻm núi* đã bỏ từ "gorge"). Quiz: q2 thẻ `freeze` → `grow` (K11); q3 hỏi "a wolf's howl" thay "a call" (không gợi bé gọi); gợi ý q2, q3, q4 viết lại (q4 hết lộ hai đầu); giải thích q1, q3–q6 có "so". |

**K14 trước (dev, HEAD) → sau (tay đếm; trần 3)**
| Bài | Trước mặc định / group | Sau (tay) | Từ |
| --- | --- | --- | --- |
| 05 | 2 / 2 | 2 / 2 | pitch, peep (bỏ `rumble` thêm nhắc; `croak` không còn là từ vựng vì O bỏ khối ở bài 01; `thunder` đã học ở *Thời tiết*, `rumble` ở bài 02, `vibrations` bài 01) |
| 06 | 2 / 2 | **3** / 3 | echo, click, murky (`click` thành mới ở 06 vì O bỏ "clicking" khỏi bài 01, đúng như O dự kiến; `moth` đã gặp ở #12 bài 05; `beluga` bài 03; `swiftlet`, `oilbird` là tên con vật có ảnh, không core) |
| 07 | 0 / 0 | 0 / 0 | không từ mới (`howl` gặp đầu ở bài 04 theo O; `wall`, `soak up`, `fade` là từ thường; `sponge`, `ball` là vật quen) |
Lưu ý → dev: 06 có thể bị máy tính thêm `swiftlet` (tên con vật có ảnh, nhắc ở ô Bats ví dụ ba và q3) hoặc `dodge` (fact ô Near or far, đã có từ trước); nếu máy báo > 3 ở 06 thì báo P, pm xét "tên cụ thể".

**`version` (HEAD + 1, tối đa)**
- 05: `explore` 1 → 2 (thêm ô, bỏ ô, đổi thứ tự: hỏi điều khác); `q1` 1 → 2 (hỏi tiếng ễnh ương thay tiếng voi). Còn lại giữ 1 (chỉ đổi gợi ý, giải thích, ví dụ, nhãn).
- 06: `explore` 1 → 2 (câu chính ô đầu đổi từ định nghĩa sang cảnh quen; ví dụ đổi; thêm ý "dơi nhìn thấy", "chim yến", "cá voi trắng"). Còn lại giữ 1.
- 07: `w2` 1 → 2 (nhãn lựa chọn đúng "narrow gorge" → "deep canyon"); `q2` 1 → 2 (thẻ `freeze` → `grow`). Còn lại giữ 1.
Khối thêm/bỏ: 05 bỏ nhóm `explore_rumble`, thêm nhóm `explore_loud` (group không có `id:`); 07 bỏ lựa chọn `q2_freeze`, thêm `q2_grow` (`id:` trống). Không đổi `id:` khác; không bỏ khối từ vựng nào (05 vẫn high, low, pitch, peep; 06 echo, click, murky, moth; 07 wall, soak_up, fade, howl).

**Ảnh cần mới (→ designer)**
1. 05 `explore_loud` (ô Học mới): mây giông sẫm trên cánh đồng phẳng, không sét đánh xuống, không người, không nhà (brief trong file; CC0/PD/CC BY).
2. 05: ảnh voi mẹ và voi con chuyển khoá từ `explore_rumble` (ô đã bỏ) sang **giỏ `tray_low`**; q5 trỏ `tray_low`. → dev gỡ khoá `explore_rumble`, grep `same_as` chéo chủ đề (brief cũ chỉ ghi q5, giỏ). Ảnh chưa chọn từ SK-097 nên không có file cần di chuyển.
3. 05 q1 hình câu (app ẩn) trỏ `explore_size` (ếch peeper), ba chỗ.
4. 07 `q2_grow`: mượn `tray_sunflower` của `cay-song-the-nao/re-hut-nuoc` (ảnh có sẵn), không ảnh mới. `explore_freeze` không còn mượn.
5. 07 w2: alt EN của `tray_gorge` đổi "gorge" → "canyon" (chỉ chữ, không đổi hình).
Không có ảnh bắt buộc mở trang gốc từ phía P (không chọn ảnh ngoài).

**`[CẦN KIỂM]` mới (pm cộng `cho-duy.md` mục 9)**
1. 05 ô High and low, `term.vi` pitch: tên VI "độ cao của tiếng" thay "cao độ" (nợ B6); nhờ người duyệt chuyên môn xác nhận hoặc chọn "độ cao của âm".
2. 05 ô Fast and slow: chiếc thước kẻ gảy (đầu ngắn rung nhanh, kêu cao; đầu dài rung chậm, kêu trầm).
3. 05 ô Small and big: "cổ họng nhỏ giống đầu thước ngắn" (xu hướng, có ngoại lệ).
4. 05 ô High is not loud: sấm to mà trầm; muỗi vo ve nhỏ mà cao; fact "sấm có thể gầm gừ nhiều giây liền".
5. 06 ô What is an echo?: âm thanh dội lại như quả bóng nảy khỏi tường.
6. 06 ô Near or far: ném bóng vào tường gần thì về nhanh, xa thì về chậm (bóng chậm hơn âm thanh nhiều, chỉ là so sánh).
7. 06 ô Bats ví dụ một, ba: dơi có mắt, nhìn được; chim yến hang kêu lách cách người nghe được. Ô Dolphins ví dụ hai: cá voi trắng cũng kêu lách cách.
8. 07 ô Cliffs: đá cứng hắt tiếng như quả bóng; ô Soft places: tuyết mềm hút âm như bọt biển hút nước.
(Mọi dòng đã có `> [CẦN KIỂM]` ngay dưới ví dụ hay fact trong file.)

**Chữ cấm, G3 (tay grep trên 05–07, bỏ dòng `>`, `image.brief`, Ghi chú):** 0 "cao độ", "tiếng vang", `shout`, `hét`, `loa`, `phone`, `bản đồ`, `echolocation`, `siêu âm`, `tần số`, `sonar`; "đàn" chỉ nghĩa bầy (alt.vi 06 ×3, 07 ×1; 05 `đàn voi` chỉ ở brief). `drum` chỉ ở thẻ cồn cát (07 fact thẻ thưởng, so sánh). `clap` một lần (07 ví dụ ba ô Your own sound, giữ). Không câu nào rủ bé vào hang, hét, ra ngoài khi có giông; q3 07 đã đổi "a call" → "a wolf's howl". Câu nói về cao/thấp không dùng "to/nhỏ" thay cao độ và ngược lại (ô "High is not loud" tách rõ).

**Ví dụ theo châu lục (G5) phần của P:** 05 chích choè/chim hót (châu Âu, Á), ễnh ương (Bắc Mỹ), cá sấu Mỹ (Bắc Mỹ), ếch coquí (Bắc Mỹ, Puerto Rico), voi (châu Phi, Á), muỗi, chuột nhắt (khắp nơi), sấm (khắp nơi); 06 dơi (khắp nơi), cá heo mũi chai, cá heo sông Amazon (Nam Mỹ), chim yến hang (Đông Nam Á), chim dầu (Nam Mỹ), cá voi trắng (Bắc cực); 07 sói (Bắc Mỹ, Âu Á), hẻm núi, hang dung nham (Bắc Mỹ), rừng vân sam tuyết (Bắc Mỹ), cồn cát (Bắc Mỹ, châu Phi, Trung Đông).

**Việc phải xác nhận (tôi không có công cụ chạy lệnh)**
- `validate` toàn chủ đề, `--key-points` (05 ô mới `explore_loud`: ô ghép mong vẫn [1, 3, 4]; 06 ô đầu đổi câu chính: ô ghép mong vẫn [2, 3, 4]), `terms` hai chế độ.
- Số ký tự ô Học dài nhất (tay ước, mọi bài dưới 80), `age_words_en`, `hint_too_long`, `hint_names_position` (đã đếm tay từng câu EN ≤ 10 từ ở chỗ tôi viết lại; xin máy xác nhận).

**Câu hỏi cho người khác**
- → **content-editor O** (`_topic.md`, phần của bạn): (1) bảng Khởi động dòng 7 (khoảng dòng 333) còn "deep gorge · hẻm núi hẹp": đổi thành "deep canyon · hẻm núi sâu" (07 w2 nay hỏi canyon). (2) Bảng "Bảng map bài → lesson Oak" dòng 5 (khoảng dòng 192) còn "Không đổi cao độ bằng ống hút": đổi "cao độ" → "độ cao của tiếng". (3) Bảng "Đáp án Đúng/Sai" và "multi_choice" 05–07 không đổi (kiểm lại: q3 bài 06 vẫn ba đáp án đúng; q3 bài 07 vẫn hai). (4) Giữ khoá ảnh bài 01 mà 05 mượn: `explore_stop`, `tray_lion`, `tray_hummingbird`, `tray_mosquito`, `q3_butterfly`, `q3_owl`, `q3_eagle`; ảnh `explore_far` bài 04 (05 w1, 07 q3 mượn) và ô 04 "đi xa thì nhỏ dần" (05 w1 dựa vào đó). (5) Tôi đã sửa trong `_topic.md` các khối của P: ghi chú misconception `high_means_loud`, `bats_are_blind`, `## Lộ trình` 05, 06, 07, và hai dòng "Tên gọi" cho "cao độ" (O ghi là của P). Không đụng khối khác.
- → **content-editor N** (#12 bài 07): w2 bài 06 phụ thuộc câu chính `explore_still` ("Smooth, still water reflects a clear picture, like a mirror."). Nếu đổi, ghi ở đây `→ content-editor P`.
- → **ios-dev:** (a) 05 ô ghép ý chính vẫn [1, 3, 4] (dòng 776 `QuizWaveOneTests.swift` không phải đổi); 06 [2, 3, 4], 07 [1, 3, 4] giữ. (b) 07 nhãn EN ba thẻ Chơi đổi; nếu `SK116ArrangeLabelsUITests` hay test khác đọc nhãn theo chữ, cập nhật. (c) 05 giỏ `tray_low` đổi nguồn ảnh (khoá `explore_rumble` bỏ).
- → **dev:** gỡ khoá ảnh `explore_rumble` (05), thêm `explore_loud`; 07 `q2_freeze` → `q2_grow`; chạy `ids` cho khối mới (`explore_loud` là group không có `id:`; `q2_grow` bank không có `id:`).
- → **tester:** chấm đủ K1–K16 05 (dựng lại, bảng B6: K4 `05` ô Fast and slow ví dụ một, hai và ô Small and big ví dụ ba; K5 câu trục và ô cuối; K12 q1, q2, q4, q6; K10 q6 dựa ô High is not loud), 07 (capstone); 06 soát thêm K1, K10, K12. Nợ nhẹ để tester xem: 05 q2 gợi ý "Remember the sorting game. Who is biggest?" (DOK 1, trỏ trò Chơi; có thể bị coi gần lộ đáp án); 06 q3 lựa chọn "owl" ("Owls use ears") ngoài ô Học (lựa chọn sai bé có thể nghĩ thật); 07 q4 thứ tự rừng lá > rừng tuyết (K10 suy từ ví dụ ba ô Soft places, `[CẦN KIỂM]` mục 3 "Còn mở" giữ cho `cho-duy.md` mục 9).

### dev pha A (10/12)
(dev, so với HEAD `16ec959`; chỉ lệnh đọc + `ids` + sửa JSON chọn ảnh phần pipeline. Không `tts`, `build`, `run-vi.sh`, không sửa `content/*.md`, không đụng `apps/ios`. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/L10b/`. Đo sau khi M, N (SK-158) đã chốt chữ: "đã học" tính theo #12 mới.)

**Kết luận: 0 dòng đỏ chặn trong 7 bài + `_topic.md`.** `validate --min-app-version 0.4.0 --key-points`: **0 lỗi, 8 cảnh báo, đều `md_needs_check`** (HEAD 29 ở #13: hết `rubric_term_ceiling` 01, `rubric_lead_sentence` 01 và 06, `rubric_axis_question` ×7, `arrange_label_long` ×10, `image_reuse_target_missing` 02). Toàn kho: 0 lỗi, 584 cảnh báo (HEAD 624), không cảnh báo mới ở chủ đề khác.

**`ids` (bài 01):** 1 id mới: khối từ vựng `shake` `01:623` = `8ae7a6cb-417a-4e58-82ee-6b4651c27da6`. Khối `croak` (`55b64e69…`) đã bỏ, không còn ở file. Nhóm `explore_loud` (05) và lựa chọn `q2_grow` (07) không có dòng `id:` nên `ids` không điền (khớp HEAD: group/bank không có id). 0 id trống.

**K14 (`terms`, trần 3): mặc định = `--unbold group`**
| Bài | máy | Từ | HEAD |
| --- | --- | --- | --- |
| 01 | **3** (chạm trần) | vibration, throat, buzz (`shake` thường: không tính) | **6** |
| 02 | 2 | rumble, woodpecker | 2 |
| 03 | 1 | beluga | 1 |
| 04 | 1 | howls (không in đậm; `howl` là từ vựng 07) | 0 |
| 05 | 2 | pitch, peep (`croak` không còn là từ: đúng như O/P dự kiến) | 2 |
| 06 | **3** (chạm trần) | echo, click, murky (`moth` đã gặp ở #12 bài 05; `swiftlet`, `dodge` máy không tính) | 2 |
| 07 | 0 | (không) | 0 |
0 bài vượt trần. Tay đếm của O, P khớp máy 7/7. **Cả kho Discoverer:** mặc định 16 bài vượt (HEAD 17, hết `am-thanh/01`), `group` 33 (HEAD 34); chỉ #13 01, 04, 06 và #12 01 đổi, không bài ngoài lô tăng. Bỏ `clicking`/`howls` ở 01 hợp lý: `howl` mới ở 04 (1), `click` mới ở 06 (3, ở trần); 06 không còn chỗ thêm thuật ngữ in đậm hay nhãn. Không đề xuất thêm `non-concept-words-en.txt`.

**Số từ / ô Học (đo trên md)**
- Câu EN > 10 từ trong chữ bé đọc/nghe (kể cả `alt`): **0**.
- Ô Học dài nhất (ký tự, EN / VI): 01 64 / 70 · 02 59 / 58 · 03 54 / 56 · 04 **68 / 77** · 05 66 / 64 · 06 49 / 65 · 07 57 / 66 (trần 235 còn rộng).
- Ví dụ 9 từ (mềm ≤ 8): `02:163` "a spider feels a fly land on its web", `03:182` "in the dark sea, sound helps more than eyes". Hết ví dụ 10 từ.

**`version`**: không khối nào > HEAD + 1. Tăng: 05 `explore` 1→2, 05 `q1` 1→2, 06 `explore` 1→2, 07 `w2` 1→2, 07 `q2` 1→2 (khớp P). Không bump nhưng nhãn/chữ đổi cùng nghĩa: 01 `w1` ("Sunlight hides a mix of colours."), 01 `tray` ("Howling wolf" → "Calling wolf"), nhãn thẻ Chơi 02, 04, 07, 07 `q3` ("a call" → "a wolf's howl"): hợp lệ (cùng điều được hỏi). Nhẹ cho tester: 07 `q3` đổi chữ câu hỏi, O/P nói giữ 1; 01 `q3` O nêu có thể 1→2 nếu tester cho là hỏi điều khác.

**Chữ cấm (grep chữ bé đọc, cả `alt`, trừ `>`, `image.brief`, `note`, Ghi chú)**: frequency/tần số, amplitude/biên độ, decibel, siêu âm, hạ âm, echolocation, sonar, màng nhĩ, sound wave, shout, scream, hét, la to, tai nghe, guitar, violin, loa, speaker, phone, điện thoại, map, bản đồ, **tiếng vang, cao độ**: **0**. `yell` chỉ là chuỗi con của *yellow* (`01:504,520,527`, `04:397`, `07:440`). `đàn` toàn nghĩa bầy (voi, cá heo, dơi, chim cánh cụt; phiên chính đã nhận). `drum` chỉ ở chỗ cho phép: chim gõ kiến (02 `:169,172,174,519,581`; 03 `:62`), thẻ ve sầu (`01:653,655`), thẻ cồn cát (`07:598`). `clap`: **một lần** `07:168` (+ VI `:169`), đúng luật. `howl`/`click`/`croak` ở 01: 0 chữ bé (ngoài `alt` "A bat clicking" `06:278`, thuộc bài 06, hợp lệ).
Tester sẽ hỏi: `03:327` hint "Whales make music with their voices" (từ "music"/"nhạc" ở bài tự nhiên; ticket cấm nhạc cụ chứ không cấm "music", nhẹ; → **O** nếu muốn đổi thành "Whales sing with their voices"). Câu an toàn giông ở 04: giữ đúng một (O). Khởi động: 0 câu hỏi an toàn.

**Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`: khớp nhau 7/7, 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | điểm ô chọn − ô kế | dòng `QuizWaveOneTests.swift` |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 6-2 · 6-2 · **3-2** | 778 khớp |
| 02 | [1,2,4] | 5-2 · 6-2 · 5-2 | 777 khớp |
| 03 | [1,2,3] | 5-1 · 6-2 · 7-2 | không có dòng (mặc định) khớp |
| 04 | [1,2,3] | 7-1 · 6-2 · 7-0 | không có dòng (mặc định) khớp |
| 05 | [1,3,4] | 6-2 · 7-2 · 8-1 | 776 khớp |
| 06 | [2,3,4] | 6-2 · 6-2 · 6-1 | 779 khớp |
| 07 | [1,3,4] | 8-4 · 7-3 · 7-2 | 780 khớp |
→ **ios-dev: không thêm, sửa hay xoá dòng nào trong `KeyPointPicturesTests.table` cho #13** (05 ô mới `explore_loud` không đổi ô ghép [1,3,4]). Gần hoà duy nhất: **01 ý ba** 3 từ chung với ô "Quiet again" so với 2 ở ô kế (gap 1; HEAD cũng 1; O mong tăng, chưa tăng): không sai, nhưng đổi chữ ý ba hay ô Học 01 thì chạy lại. → **O** (tuỳ chọn): thêm một từ trùng giữa ý ba và ô cuối (vd. "stops"/"quiet" ở nhãn hay câu chính).

**Ảnh** (`images check` 7 file: lệch khung **0**, `image_small` 0, `image_reused` 0)
- md vs JSON chọn ảnh: lệch ở 3 bài do khoá đổi. **Đã sửa (dev, mọi sửa là chuyển con trỏ, không chọn ảnh mới)** trong `content/images/discoverer/am-thanh-quanh-ta/`:
  - `am-thanh-sinh-ra-tu-rung-dong.json`: gỡ `vocab.croak`; thêm `vocab.shake` → `same_as tray.tray_hummingbird` (đúng brief `01:629`).
  - `am-cao-va-am-thap.json`: ảnh voi mẹ và con (CC BY 4.0, Panchalmaulik01, crop 1:1) chuyển từ `learn.explore.explore_rumble` sang `tray.tray_low` (mục riêng, giữ nguồn, crop, giấy phép; ghi chú SK-159), gỡ `explore_rumble`; `q5` → `same_as tray.tray_low`; `q1` (hình câu) từ `explore_ground` của bài 02 sang `learn.explore.explore_size` (đúng brief `05:327`).
  - `am-thanh-di-toi-tai.json`: `q1.q1_cloud` từ `q2.q2_cloud` của *Đất và nước trên Trái Đất* (đích bài đó đã gỡ khoá) sang `w3.w3_cloud` của `cay-song-the-nao/re-hut-nuoc` (đúng brief `02:332`; 5:2 cho lựa chọn: 0 lệch khung).
  - `tieng-vong-trong-hang-va-trong-nui.json`: gỡ `q2.q2_freeze`; thêm `q2.q2_grow` → `same_as tray.tray_sunflower` ở `cay-song-the-nao/re-hut-nuoc` (đúng brief `07:383`).
  Sau sửa: 0 thiếu/mồ côi ở 7 bài ngoại trừ khoá dưới; 0 `same_as` chết trong cả `content/images` (kiểm mọi file, giải chuỗi); không chỗ nào khác mượn `explore_rumble`, `q2_freeze`, `croak`.
- **Khoá thiếu hình → designer:** **`05 learn.explore.explore_loud`** (ô Học "High is not loud": mây giông sẫm trên cánh đồng phẳng, không sét đánh xuống, không người, không nhà; CC0/PD/CC BY; brief `05:161`). Đây là khoá duy nhất thiếu hình ở #13 (thiếu hình thì build vẫn chạy, ô hiện không ảnh như tám ảnh chưa chọn của SK-097). Không khoá mồ côi nào còn lại.
- Khoá của #13 bị chủ đề khác mượn: giữ nguyên (`explore_far` 04 ← 05 w1, 07 q3; ảnh bài 01 mà 05 mượn: `explore_stop`, `tray_lion`, `tray_hummingbird`, `tray_mosquito`, `q3_butterfly`, `q3_owl`, `q3_eagle`: đều còn).

**Việc cho người khác (không chặn)**
- → **O**: (tuỳ chọn) `03:327` "music"; 01 ý ba gap 1.
- → **designer**: `explore_loud` (05); xem lại ảnh `tray_low` (nay mục riêng) nếu muốn đổi crop.
- → **tester**: ví dụ 9 từ ở 02, 03; 07 `q3` đổi "a call" → "a wolf's howl" không bump; K14 01 và 06 đều ở trần 3 (thêm một nhãn/từ in đậm là vượt).

### phiên chính sau dev pha A (10/12)
- Không dòng đỏ chặn → sang tester rubric vòng 1 + designer (`explore_loud` bài 05).
- Phiên chính sửa `_topic.md` (việc P báo cho O): dòng Khởi động bài 07 "deep gorge" → "deep canyon"; bảng map Oak bài 5 "cao độ" → "độ cao của tiếng". Dòng `>` 78 giữ chữ "cao độ" vì là ghi chú biên tập.
- Hai việc tuỳ chọn của O (hint `03:327` "Whales make music", tăng khoảng cách ghép ý ba bài 01) để tester vòng 1 quyết.

### designer (10/12)
- **`05 learn.explore.explore_loud`** (ảnh mới): "Cabin Coulee Thunderstorm", USFWS Mountain Prairie (chụp Paula Gouse/USFWS), **Public domain**, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Cabin_Coulee_Thunderstorm_(48433188642).jpg. **Đã mở trang gốc 10/12** (HTTP 200; license Public domain, tác giả, nguồn Flickr usfwsmtnprairie/48433188642 khớp). Crop vuông `{left 0.2, top 0, width 0.75, height 1}`, ra 1024x1024. Mây giông xanh sẫm trên đồi cỏ, không sét, không người, không nhà, không cột điện, không chữ. Đã loại hai ảnh CC0 (Eschenhahn, Ehrenbach): trời xanh nhiều, mây chưa sẫm, có cây to và đồ vật.
- **Lệch nhẹ brief/alt (→ content-editor, không chặn):** ảnh là đồi cỏ nhấp nhô có cây thông nhỏ và vũng nước, không "phẳng hẳn". Nếu muốn khớp: alt EN "Dark storm clouds over wide, grassy hills", VI "Mây giông sẫm kéo trên đồi cỏ rộng". Tôi không sửa alt.
- **Khoá đã xem bằng mắt (ảnh trong cache `images fetch`):** `02 q1_cloud` (mây trắng 5:2, khớp "A white cloud in the sky"); `02 q2_grow` và `07 q2_grow` (mượn `tray_sunflower`: một đám hướng dương nhiều bông, không phải "một cây"; alt "A tall sunflower growing in a field" hơi lệch, đề nghị "Sunflowers growing tall in a field" / "Hướng dương cao mọc trên ruộng"); `05 tray_low` (voi mẹ và voi con bú, khớp alt, crop vuông ổn); `01 vocab.shake` (chim ruồi bay đứng bên hoa, cánh nhoè, khớp alt).
- `images check` am-thanh-quanh-ta: 7 file, lệch khung 0, image_small 0, thiếu 0, image_reused 0.

### tester rubric vòng 1 (10/12)
(tester; chỉ đọc. Đọc cả 7 bài + `_topic.md`; chấm đủ K1–K16 cả 7 bài (bắt buộc 01, 04, 05, 07; 05 dựng lại chấm kỹ). Số K14, câu ≤ 10 từ lấy của dev pha A; tự chạy lại `terms` (7 bài, 0 vượt trần, khớp dev). `validate`: không cảnh báo nào ngoài `md_needs_check` ở #13. Dòng = số dòng file hiện tại. Không `tts`, `build`, simulator. Ô: Đ = đạt · nhẹ = nên sửa/ghi nhận, không chặn · **NẶNG** = chặn.)

**Lưới K1–K16**
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 (viết lại) | Đ | Đ | Đ | nhẹ | Đ | Đ | nhẹ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (3) | Đ | Đ |
| 02 | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | nhẹ | nhẹ | Đ | Đ (2) | Đ | Đ |
| 03 | Đ | nhẹ | Đ | Đ* | Đ | Đ | nhẹ | Đ | Đ | nhẹ | Đ | nhẹ | Đ | Đ (1) | Đ | Đ |
| 04 | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (1) | Đ | Đ |
| **05 (dựng lại)** | Đ | nhẹ | Đ | nhẹ | **NẶNG** | Đ | nhẹ | Đ | nhẹ | nhẹ | nhẹ | nhẹ | Đ | Đ (2) | Đ | Đ |
| 06 | Đ | nhẹ | nhẹ | Đ | Đ | nhẹ | Đ | nhẹ | Đ | nhẹ | Đ | nhẹ | Đ | Đ (3) | Đ | Đ |
| 07 (capstone) | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | nhẹ | Đ | Đ (0) | Đ | Đ |
(* 03 K4: lối thoát 1.1 hợp lệ, có dòng `>` "không có so sánh an toàn" `03:35`.)

**Kết luận: KHÔNG ĐẠT vòng 1.** Một lỗi nặng: **05 K5** (sửa một dòng ví dụ). Không có lỗi nặng ở 01–04, 06, 07, không sai dữ kiện nặng, không vi phạm nhạy cảm/G3. Mọi K nặng khác của bảng B6 (K4, K12 q1/q4/q6, K10 q6, "cao độ") đã hết ở 05.

**Lỗi nặng**
| # | file:dòng · trích | Lý do | Đề xuất | Người |
| --- | --- | --- | --- | --- |
| N1 | `05:130–208` (cả `## Học`); chỉ có `05:116` là câu trục | K5 + Luật soạn "≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc có mạch kể": ô Học 05 **không có dấu hỏi nào** (grep `?` trong Học: 0; 01, 02, 03, 04, 06, 07 đều có). Ô cuối trả lời câu trục (đạt) nhưng không có câu hỏi nào đặt trước. Dòng tự chấm `05:35` nói K5 đạt: sai. Đúng chỗ bảng B6 gợi ý ("Why does a mouse squeak high?"). | `05:145–146` ví dụ 2 ô High and low (đang lặp câu chính "a bullfrog croaks low and deep"): đổi thành câu hỏi "why is a bullfrog's croak so low?" (7 từ) · "vì sao ễnh ương kêu trầm như vậy?". Câu hỏi nằm ở ô 1, trước câu trả lời ở ô 3, 4. Sửa dòng tự chấm `05:35`. `version` ô Học giữ 2. | **→ content-editor P** |

**Lỗi nhẹ nên sửa vòng 2 (cụ thể)**
| # | file:dòng · trích | K | Đề xuất | Người |
| --- | --- | --- | --- | --- |
| O1 | `01:53` w1 VI "Ánh nắng ẩn bên trong nhiều màu." đọc thành "ánh nắng bị giấu trong nhiều màu" (đảo nghĩa EN "Sunlight hides a mix of colours") | K7 | "Ánh nắng giấu nhiều màu bên trong." (giữ `version`) | O |
| O2 | `01:555–556` q5 hint "Can you hear waves crash? Then something shakes." trả lời luôn "Đúng" | K12 | "Think of the waves hitting the rocks. What moves?" · "Em nghĩ tới sóng đập vào đá. Cái gì chuyển động?" | O |
| O3 | `01:192–193`, `:208–209` "the shaking makes the air shake too", "waves crash and the air shakes": ý "không khí rung" (không thấy được) chưa có so sánh, mà q5 `01:549` hỏi đúng ý này; vòng sóng ao chỉ có ở bài 02 | K4 | ví dụ 3 `01:192`: "the air shakes too, like pond ripples" (7 từ) · "không khí cũng rung, như vòng sóng ao"; thêm `> [CẦN KIỂM]` (đã có mục "vòng sóng ao" ở `_topic` Còn mở 1) | O |
| O4 | `02:78–79` w2 hint "A gas spreads out to fill any space." chép nguyên câu chính ô Gases của bài nguồn, là định nghĩa của đáp án | K12 | "Think of what fills a balloon." · "Em nghĩ tới thứ làm phồng quả bóng bay." | O |
| O5 | `02:174–175` fact "Woodpeckers often drum on hollow trees, which sound louder." (nói to/nhỏ, trước bài 04) không minh hoạ "thân cây mang âm thanh" | K2 | "Hollow trees carry the drumming even better." · "Cây rỗng mang tiếng gõ đi còn tốt hơn." (+ `[CẦN KIỂM]`) | O |
| O6 | `02:191–192`, `:32–33` câu chính ô cuối và ý 3 gồm hai điều ("Ears catch the vibrations. Big ears catch more sound.") | K9 (K15) | chấp nhận (cả hai câu ≤ 10 từ, một mạch "tai hứng → tai to hứng nhiều"); nếu sửa: ý 3 "Ears catch the vibrations, like a bowl." | O (tuỳ) |
| O7 | `03:153–154` fact VI "kêu ụt ịt như ếch": "ụt ịt" là tiếng lợn (EN "grunt and croak like frogs") | K7 | "kêu ục ục, ộp ộp như ếch" | O |
| O8 | `03:172–173` fact "In water, sound moves about four times faster." đứng dưới câu chính "even farther than in air" `03:170`: nhanh ≠ xa, bé dễ suy sai; "bốn lần" không mốc | K2 (K10, K16) | fact: "A blue whale's call can cross a whole ocean." (9 từ) · "Tiếng gọi của cá voi xanh có thể vượt cả một đại dương." + `[CẦN KIỂM]`; không câu Quiz nào dùng "bốn lần" | O |
| O9 | `03:327–328` hint q1 "Whales make music with their voices. What is it called?" | K12 | xem **Quyết 1** | O |
| O10 | `03:371–372` q2 hint "Remember the far whale in wide blue water." chính là alt của đáp án đúng `03:385` (trỏ hình đáp án) | K12 | "Think of how whales hear each other far away." · "Em nghĩ tới cách cá voi nghe nhau từ rất xa." | O |
| O11 | `03:420–421` q3 hint "Think of who you heard in the game." Màn Chơi không có âm thanh | K12 | "Think of who you sorted in the game." · "Em nhớ những con vật em đã xếp trong trò chơi." | O |
| O12 | `_topic.md:333` bảng Khởi động bài 7 "hẻm núi hẹp" (07:76 VI "hẻm núi sâu") | nhất quán | "hẻm núi sâu" | O |
| O13 | `_topic.md` bảng `multi_choice` dòng bài 7 "Where would a call make a strong echo?" (07:392 "a wolf's howl") | nhất quán | "Where would a wolf's howl make a strong echo?" | O |
| O14 | `01:31–32` ý 3 vs `01:219` câu chính ô Quiet again (ghép 3-2) | ghép ý | xem **Quyết 2** | O |
| P1 | `05:183–186`, `:207–208` so sánh thước kẻ: "like a ruler, a short end sounds high" chưa dựng cảnh; thước tự nó không kêu, bé chưa tự thử không hiểu; ảnh ô là muỗi, ếch | K4 | ví dụ 1 `05:183`: "flick a ruler on a desk edge" (7) · "gảy chiếc thước trên mép bàn"; ví dụ 2 `05:185`: "short end sounds high, long end low" (7) · "đầu ngắn kêu cao, đầu dài kêu trầm"; ví dụ 3 giữ (muỗi). `[CẦN KIỂM]` có sẵn | P |
| P2 | `05:31–32`, `:194–195` "Small animals often vibrate faster." (cả con vật rung?) | K9, K7 | "Small animals' voices often shake faster. They sound higher." (ý 3 và câu chính ô 4 đổi đồng bộ; ghép ý [1,3,4] giữ, nhờ dev chạy lại `--key-points`) | P |
| P3 | `05:78–79` w2 hint "Baby frogs live in water and have tails." "have tails" không có ở bài nguồn *Sinh vật ở sông và hồ* (chỉ "grows legs, then hops onto land") và là đặc điểm của đáp án | K10, K12 | "Think of where baby frogs live and grow legs." · "Em nghĩ ếch con sống ở đâu và mọc chân ra sao." | P |
| P4 | `05:244–250` giỏ Low sound dùng ảnh **voi con bú mẹ**, còn q5 `05:522` nói voi con kêu **cao hơn** voi mẹ: bé thấy giỏ "tiếng thấp" là con voi con | K11 | designer: cắt voi mẹ làm ảnh giỏ (hoặc ảnh voi trưởng thành riêng); q5 giữ ảnh cặp mẹ con. → designer + P ghi ở Thảo luận | P / designer |
| P5 | `05:167` ví dụ 3 ô High is not loud "strong shakes are loud; fast shakes are high" dạy trước ý ô Fast and slow `05:174` | K2 | "a loud sound can be high or low" · "tiếng to có thể cao hoặc trầm" (tuỳ; q6 không cần câu này) | P |
| P6 | `06:149–150` "echo" chỉ xuất hiện ở ví dụ 3 "the bat hears the echo come back", không có câu đặt tên; nhãn ô hỏi "What is an echo?" | K3 | "a sound that comes back is an echo" (8) · "âm thanh quay lại gọi là tiếng vọng" | P |
| P7 | `06:206–207` "like a ball, close comes back fast" thiếu chủ ngữ, VI mơ hồ | K6 | "from a near wall, a ball returns fast" (8) · "từ bức tường gần, quả bóng về nhanh" | P |
| P8 | `06:428–429` q3 feedback "Owls hunt with sharp ears" (`06:414` "Owls use ears") ngoài ô Học | K10 | "Owls hunt in the dark, but they do not click." (10) · "Cú cũng săn mồi trong tối, nhưng không phát tiếng lách cách."; `06:414` "An owl does not click." | P |
| P9 | `06:78–79` w2 hint "Think of a pond with no wind." ~ nhãn đúng "a heron on a calm pond" `06:89` | K12 | "Think of a mirror." · "Em nghĩ tới tấm gương." (khớp "like a mirror" của #12 `07:155`) | P |
| P10 | `07:455–456` q4 hint "Think of a ball hitting rock, then soft snow." gọi tên **hai đầu** (đá, tuyết) nên mục giữa suy ra được; P ghi "hết lộ hai đầu" nhưng chữ vẫn còn | K12 (SK-047) | "Think of a ball hitting hard things and soft things." · "Em nghĩ tới quả bóng đập vào vật cứng và vật mềm." | P |
| P11 | `07:498` q5 hint "Is fresh snow hard or soft?" là câu chọn quyết định đáp án | K12 (SK-047) | "Think of a sponge." · "Em nghĩ tới miếng bọt biển." | P |
| P12 | `06:27` ý 1 "Bats click and listen for echoes…" hai thuật ngữ mới (`click`, `echo`) trong một ý | K8 (biên) | chấp nhận (che "echoes" câu vẫn có nghĩa; `click` là tiếng thường). Muốn sạch: ý 1 "Bats listen for echoes to find food." (bỏ `click` khỏi ý 1, ô Bats đổi cùng) | P (tuỳ) |

**Góp ý (không bắt sửa)**
- K11 lấp chỗ ở câu điền từ: `01:369` q1_sunlight (lặp `02:316`), `04:330` q1_moon ("The Moon is far away and silent"), `05:358` q1_shiny, `06:389` q2_smell. Bé không nghĩ vậy thật; đổi lựa chọn kéo ảnh và `version`, nên để lô sau.
- K10 DOK2 áp quy luật cho vật mới, chấp nhận: `01:468–490` q3 bướm, cú, đại bàng; `03:430` q3 cá voi trắng, cá mú, sao biển (chỉ có ở Chơi, suy từ "whales", "fish"); `04:408–440` q3 sóng (bài 01), bướm, tuyết; `05:372`, `:522` q2 cá sấu, q5 voi (suy từ "con to rung chậm").
- K2: `04:135` fact "tên địa phương của thác" không minh hoạ "rung mạnh thì to"; `05:136`, `:156` fact (chim hót rộ lúc bình minh; sấm gầm nhiều giây) lệch ý cao/thấp; `06:138` fact "dơi kêu quá cao người không nghe được" mâu thuẫn nhẹ với ví dụ chim yến `06:168` (người nghe được); `07:187` ví dụ ba ô Big caves nói "vì sao hang vọng" khác ý "vách xa → vọng muộn" (q3 cần, giữ).
- K3 `07:195`: dòng tự chấm `07:36` nói bọt biển đứng trước "soak up", nhưng câu chính (có "soak up") đứng trước ví dụ 2. `soak up` là từ thường, không chặn; sửa chữ dòng tự chấm.
- K7 `05:28`, `:135` "ễnh ương" cho ảnh American bullfrog (`05:288`): ễnh ương ở Việt Nam là loài khác (Kaloula); tên đúng thường là "ếch trâu/ếch bò". Giữ nhưng thêm vào `cho-duy.md` mục 8 cùng cờ ASR "ễnh ương". `05:148` VI "tiếng cao hay thấp ra sao: đó là độ cao của tiếng" hơi gượng.
- `02:480` q4 "A tortoise has tiny ears" (rùa cạn không có vành tai ngoài): đúng ý "ít đón âm" nhưng thêm vào `[CẦN KIỂM]`.
- `02:519` q6 `statement` chép nguyên câu chính ô Wood: DOK 3 thành nhớ câu (K10 đạt, DOK lệch). `05` w2 giữ (xem Quyết các nợ nhẹ).

**Quyết hai việc tuỳ chọn của dev**
1. **Hint `03:327` "Whales make music": ĐỔI.** Lý do: (a) "music/nhạc" lệch G1/G2 (nhạc là của người), VI "tiếng nhạc"; (b) "make music" gần như gọi tên đáp án "songs". Chữ mới: "Humpbacks make long, changing sounds. What are they?" (5 + 3 từ) · "Cá voi lưng gù tạo ra những tiếng dài, đổi dần. Đó là gì?" Câu không có "sing", không chép câu hỏi. `version` giữ 1. → O.
2. **Tăng khoảng cách ghép ý ba bài 01: LÀM.** Gap 3-2 gần hoà; chữ rẻ, cùng nghĩa. Cách sửa: đổi câu chính ô Quiet again `01:219–220` thành đúng ý 3 "When the shaking stops, the sound goes quiet." · "Khi vật thôi rung, âm thanh cũng im lặng." (ô 4 vẫn là ô cuối trả lời câu trục; "vibration" đã ở ô 2). Ý chính ghép nguyên câu như 02–07. `version` giữ 1. Dev chạy lại `validate --key-points` ngay sau (→ dev); ios-dev: dòng 778 [1,2,4] giữ. → O.

**Quyết các nợ nhẹ của O và P**
- `01 q3` version: **giữ 1** (câu hỏi, lựa chọn, đáp án không đổi; chỉ đổi giải thích/feedback).
- `07 q3` "a call" → "a wolf's howl": **giữ 1** (cùng điều được hỏi).
- `03 q3` "cá voi trắng, cá mú": **chấp nhận** (nhẹ K10; đúng suy từ "whales", "fish" ô Học + Chơi; sao biển loại bằng "không có trong danh sách"). Không đổi.
- `05 q2` hint "Remember the sorting game. Who is biggest?": **giữ** (DOK 1 trỏ trò Chơi, không gọi tên con vật; đúng K12 cho DOK 1).
- `06 q3` "owl": **giữ lựa chọn** (sai nhưng bé có thể nghĩ thật, K11 đạt); **sửa feedback** như P8.
- `07 q4` thứ tự rừng lá > rừng tuyết: **giữ** (suy được từ fact ô Soft places "fresh snow makes a forest very quiet" `07:197` và "thick moss and leaves do it too"); bắt buộc sửa hint (P10); "Còn mở" 1 giữ cho `cho-duy.md` mục 9, dòng `>` fallback "bãi cỏ thưa" `07:463` giữ.
- `05 w2` (nòng nọc, 05:70): **giữ câu**, sửa hint (P3). Không đổi sang câu ôn rung vì w1 đã ôn bài trong chủ đề.
- "độ cao của tiếng" (`05:598`): **giữ** (nhất quán "tiếng cao/giọng trầm" của chủ đề; "độ cao của âm" gần trùng "âm cao" `05:15`); ghi `[CẦN KIỂM]` đã có.

**Khởi động trỏ #12 (soát với chữ #12 hiện tại, đã đọc `anh-sang-bong-va-cau-vong/*`):**
| Câu | Chữ #12 hiện tại | Kết quả |
| --- | --- | --- |
| 01 w1 `01:52` "Sunlight hides a mix of colours." | ô Hidden colours `08:28` (ý chính một) "Sunlight looks white, but it hides a mix of colours." (N 10/12) | khớp, hint "prism" (`08:550` nhắc lăng kính) khớp. VI lỗi: O1 |
| 01 w2 `01:74` | `03:137` "Sunbeams look straight. Light travels in straight lines." | khớp |
| 04 w2 `04:73` | `02:221` "Many bright things only bounce light, like water and snow." | khớp |
| 06 w2 `06:73` | `07:155` "Smooth, still water reflects a clear picture, like a mirror." | khớp; hint cần sửa (P9) |
Ô The Sun bài 02 (M: "The Sun makes its own light.") không có câu nào của #13 nối vào. Thông báo "Chiều ngược lại: không chỗ nào #12 trỏ vào #13": giữ.

**Chữ cấm, an toàn, cao/to, ví dụ khắp thế giới**
- **Chữ cấm** (grep chữ bé đọc/nghe kể cả `alt`, trừ `>`, `image.brief`, ghi chú): frequency, tần số, amplitude, biên độ, hertz, héc, decibel, ultrasound, siêu âm, hạ âm, echolocation, sonar, định vị, màng nhĩ, sound wave, shout, scream, yell, hét, la to, headphones, tai nghe, guitar, violin, loa, speaker, phone, điện thoại, map, bản đồ, tiếng vang, cao độ: **0**. `drum`: chỉ thẻ ve sầu `01:653,655`, gõ kiến `02:172,174,519,581`, `03:62`, cồn cát `07:598`: đúng chỗ cho phép. `clap`: **một lần** `07:168`. "đàn": 2 lần ở hint.vi `02:531`, `03:57` đều nghĩa bầy (đàn voi). Còn lại "nhạc": `03:327–328` (Quyết 1).
- **An toàn (G3):** bài 04 **đúng một** câu giông `04:204` "hear thunder? Go inside with a grown-up." + `04:145` "very loud sounds can hurt our ears" (không dạy thêm); bài 01 `01:352` "Touch your throat gently and hum." (chạm nhẹ, ngân nhỏ); 0 câu hét, tai nghe, vào hang, áp tai xuống đất, ra ngoài khi giông, bắt dơi/ếch/dế; bài 07 gọi là sói tru + một lần vỗ tay `07:168`, không rủ bé vào hang. 0 câu Khởi động/Quiz hỏi an toàn.
- **Cao ≠ to:** đọc cả 7 bài, **0 chỗ** dùng "to/nhỏ" thay "cao/thấp" hay ngược lại (`05:243–312` thẻ dế, sư tử cố ý tách; `05:566` q6 feedback "Quiet is not the same as low"). Ô "High is not loud" `05:150–168` có sấm, muỗi (K10 cho q6 đạt).
- **Dữ kiện:** không sai nặng. Đúng: rung → tiếng; âm thanh đi qua khí, rắn, nước; nước truyền âm xa hơn (1 500 so 340 m/s); to ↔ rung mạnh, yếu dần theo khoảng cách; chớp trước sấm sau (ánh sáng nhanh hơn); rung nhanh → cao, vật nhỏ thường kêu cao ("often"); tiếng vọng nhanh = gần, vách cứng hắt, tuyết/lá hút; dơi có mắt, cá heo/cá voi trắng/chim yến/chim dầu dùng tiếng lách cách. Dùng "tiếng vọng" nhất quán. Dơi và cá heo không gọi là "định vị bằng tiếng vang" trong chữ bé. Nhẹ: O8 (nhanh ≠ xa), `02:480` rùa.

**Ví dụ theo châu lục (G5), mỗi bài một dòng**
| Bài | Ví dụ |
| --- | --- |
| 01 | Mỹ: chim ruồi, sói (Bắc Mỹ) · Âu/Á: sói, ve sầu (Địa Trung Hải) · Phi: sư tử · khắp nơi: ong, muỗi, dế, ếch, sóng, thác |
| 02 | Á: vượn · Phi: voi, chuột chũi vàng (Namib) · Bắc Phi: cáo sa mạc · khắp nơi: gõ kiến, nhện, rắn |
| 03 | mọi đại dương: cá voi lưng gù, cá voi xanh · Nam Cực: hải cẩu Weddell, chim cánh cụt vua · Bắc Cực: cá voi trắng · Đại Tây Dương (Mỹ): cá mú khổng lồ · rạn nhiệt đới: tôm gõ mõ |
| 04 | Phi: thác Victoria · Bắc Mỹ: sói (Yellowstone) · Nam Mỹ: khỉ rú · hươu, giông đồng cỏ |
| 05 | Âu: chích choè/chim hót · Bắc Mỹ: ếch peeper, bullfrog, cá sấu Mỹ, ếch coquí (Puerto Rico) · Phi/Á: voi · chuột nhắt, muỗi, sấm (khắp nơi) |
| 06 | khắp nơi: dơi · Nam Mỹ: cá heo sông Amazon, chim dầu · Đông Nam Á: chim yến hang · Bắc Cực: cá voi trắng · cá heo mũi chai |
| 07 | Bắc Mỹ: sói, vách/hang dung nham, rừng vân sam tuyết, cồn cát Kelso · Phi/Trung Đông: cồn cát hát · Nam Mỹ, ĐNÁ: chim dầu, chim yến |
Cả chủ đề **≥ 6 châu lục** (Á, Phi, Âu, Bắc Mỹ, Nam Mỹ, Nam Cực; thêm Bắc Cực). 0 ô, thẻ, câu chỉ có ví dụ Việt Nam. Nhận xét: ảnh 07 nghiêng Bắc Mỹ (chữ không nêu địa danh), không chặn.

**Số liệu và K14 (chạy lại `terms` 10/12):** 01 = 3 (vibration, throat, buzz) · 02 = 2 · 03 = 1 · 04 = 1 (howls) · 05 = 2 · 06 = 3 (echo, click, murky) · 07 = 0; **0 bài vượt trần**; 01 và 06 chạm trần (thêm một từ in đậm hay thuật ngữ là vượt: vòng 2 sửa chữ không được thêm thuật ngữ). Khớp dev pha A.

**Chưa kiểm (không thuộc lượt này):** TTS/ASR VI, `build`, test iOS, simulator, mở trang nguồn `[CẦN KIỂM]`, ảnh `explore_loud` (designer), `--key-points` sau khi sửa Quyết 2 và P2 (dev chạy lại), `terms --group discoverer` toàn nhóm (dev pha A đã đo).

**Việc quay lại:** O: O1–O14, Quyết 1, Quyết 2. P: **N1 (bắt buộc)**, P1–P3, P5–P11 (P4 → designer, P12 tuỳ). Sau khi sửa: tester chấm lại vòng 2 (05 đủ K1–K16 lần nữa, 01, 04, 07; soát bốn câu Khởi động #12 và hint mới).

### phiên chính sau tester vòng 1 (10/12)
- Nhận lỗi nặng 05 K5 của P: đổi ví dụ 2 ô High and low (`05:145–146`) thành câu hỏi dẫn (đề xuất tester), sửa dòng tự chấm `05:35`.
- Nhận hai quyết định tuỳ chọn của tester: đổi hint `03:327` (bỏ "music"); đổi câu chính ô Quiet again `01:219` đúng ý 3 (cùng nghĩa, version giữ 1).
- Vòng 2: O sửa O1–O14, P sửa P1–P3, P5–P11 (P12 tuỳ chọn); nhẹ nào để lại thì ghi lý do. Gộp hai đề xuất `alt` của designer: 05 `explore_loud` "Dark storm clouds over wide, grassy hills" / "Mây giông sẫm kéo trên đồi cỏ rộng" (P); `q2_grow` 07 và chỗ mượn ở 02 "Sunflowers growing tall in a field" / "Hướng dương cao mọc trên ruộng" (P cho 07, O cho 02).
- P4 (ảnh giỏ Low sound là voi con bú mẹ, lệch q5 "voi con kêu cao hơn mẹ") → designer vòng 2 sau khi P chốt chữ.
- Bài 01 và 06 đang chạm trần K14 3: không thêm thuật ngữ.

### content-editor P vòng 2 (10/12)
(P; vẫn không có công cụ chạy lệnh: chưa chạy `validate`, `terms`; số từ đếm tay. Không commit.)
- **N1 (nặng, 05 K5): sửa.** Ví dụ hai ô High and low (`05:145`) đổi thành câu hỏi dẫn "why is a bullfrog's croak so low?" · "vì sao ễnh ương kêu trầm như vậy?" (7 từ); đặt ở ô 1, trước câu trả lời ở ô Fast and slow, Small and big. Dòng tự chấm `05:35` sửa lại cho đúng. `version` ô Học giữ 2.
- **P1:** ô Fast and slow dựng cảnh trước: ví dụ 1 "a ruler flicked on a desk edge" · "chiếc thước gảy trên mép bàn"; ví dụ 2 "short end sounds high, long end low" · "đầu ngắn kêu cao, đầu dài kêu trầm"; ví dụ 3 (muỗi) giữ.
- **P2:** ý ba và câu chính ô Small and big đổi đồng bộ: "Small animals' voices often shake faster. They sound higher." · "Giọng con vật nhỏ thường rung nhanh hơn. Nghe cao hơn." (7 từ). → dev chạy lại `--key-points` (ô ghép mong vẫn [1,3,4]); ios-dev dòng 776 không đổi.
- **P3:** 05 w2 hint "Think of where baby frogs live and grow legs." (bỏ "have tails").
- **P5:** ví dụ 3 ô High is not loud đổi "a loud sound can be high or low" · "tiếng to có thể cao hoặc trầm" (không dạy trước ý ô Fast and slow). K10 cho q6 vẫn đạt (ví dụ 1, 2: sấm, muỗi).
- **P6:** 06 ví dụ 3 ô What is an echo? "a sound that comes back is an echo" · "âm thanh quay lại gọi là tiếng vọng" (có câu đặt tên). Bước "dơi nghe tiếng vọng" vẫn ở câu chính ô Bats và nhãn thẻ Chơi.
- **P7:** 06 ví dụ 2 ô Near or far "from a near wall, a ball returns fast" · "từ bức tường gần, quả bóng về nhanh".
- **P8:** 06 q3 feedback cú "Owls hunt in the dark, but they do not click."; `explanation_wrong` "An owl does not." (không còn "ears").
- **P9:** 06 w2 hint "Think of a mirror." · "Em nghĩ tới tấm gương."
- **P10:** 07 q4 hint "Think of a ball hitting hard things and soft things." (hết gọi tên hai đầu).
- **P11:** 07 q5 hint "Think of a sponge." · "Em nghĩ tới miếng bọt biển."
- **P12:** không làm (tester cho phép chấp nhận). **P4:** chữ không đổi; q5 giữ câu và ảnh cặp mẹ con, giỏ Low sound cần ảnh voi mẹ/voi trưởng thành riêng → designer.
- **alt (theo designer):** 05 `explore_loud` "Dark storm clouds over wide, grassy hills" · "Mây giông sẫm kéo trên đồi cỏ rộng"; 07 `q2_grow` "Sunflowers growing tall in a field" · "Hướng dương cao mọc trên ruộng". (Brief `explore_loud` còn chữ "phẳng": designer đã ghi ảnh thật là đồi cỏ.)
- **`version`:** không bump thêm (không đổi đáp án, lựa chọn). K14: không thêm thuật ngữ (05 = 2, 06 = 3, 07 = 0).
- Nợ nhẹ để lại: `07:36` dòng tự chấm nói bọt biển đứng trước "soak up" (chưa sửa chữ); "ễnh ương" cho American bullfrog (đề xuất `cho-duy.md` mục 8 của tester, pm).

### content-editor O vòng 2 (10/12)
(content-editor O. Không có công cụ chạy lệnh: chưa chạy `validate`, `terms`, `--key-points`; số từ tay đếm. Không `tts`, `build`, không commit. Không thêm thuật ngữ nào; K14 01 giữ 3. Không đổi đáp án hay lựa chọn nên **không bump `version`** nào.)

| # | Việc | Kết quả |
| --- | --- | --- |
| O1 | 01 w1 VI | "Ánh nắng giấu nhiều màu bên trong." (hết đảo nghĩa) |
| O2 | 01 q5 hint | "Think of the waves hitting the rocks. What moves?" · "Em nghĩ tới sóng đập vào đá. Cái gì chuyển động?" |
| O3 | 01 ô Vibration ví dụ ba | "the air shakes too, like pond ripples" · "không khí cũng rung, như vòng sóng ao"; thêm `[CẦN KIỂM]` |
| O4 | 02 w2 hint | "Think of what fills a balloon." · "Em nghĩ tới thứ làm phồng quả bóng bay." |
| O5 | 02 fact ô Wood | "Hollow trees carry the drumming even better." · "Cây rỗng mang tiếng gõ đi còn tốt hơn." + `[CẦN KIỂM]` |
| O6 | 02 ý 3 / câu chính ô cuối | **Để lại**: hai câu ≤ 10 từ, một mạch "tai hứng, tai to hứng nhiều" (tester cho phép). |
| O7 | 03 fact VI | "kêu ục ục, ộp ộp như ếch" |
| O8 | 03 fact ô Far and wide | "A blue whale's call can cross a whole ocean." (9 từ) · "Tiếng gọi của cá voi xanh có thể vượt cả một đại dương." Hết "bốn lần" trong chữ bé đọc. `[CẦN KIỂM]` mới: "cả một đại dương" là cách nói tròn, nếu chuyên môn thấy quá thì đổi "a very long way". |
| O9 | 03 q1 hint (Quyết 1) | "Humpbacks make long, changing sounds. What are they?" · "Cá voi lưng gù tạo ra những tiếng dài, đổi dần. Đó là gì?" |
| O10 | 03 q2 hint | "Think of how whales hear each other far away." |
| O11 | 03 q3 hint | "Think of who you sorted in the game." · "Em nhớ những con vật em đã xếp trong trò chơi." |
| O12 | `_topic.md` Khởi động bài 7 | "hẻm núi sâu" |
| O13 | `_topic.md` `multi_choice` bài 7 | "Where would a wolf's howl make a strong echo?" |
| O14 | 01 câu chính ô Quiet again (Quyết 2) | "When the shaking stops, the sound goes quiet." · "Khi vật thôi rung, âm thanh cũng im lặng." đúng ý 3; `version` giữ 1. Ô vẫn là ô cuối. |
| — | 02 rùa cạn (`02:480`) | feedback "A tortoise has no outer ears. It catches little sound." · "Rùa cạn không có vành tai. Nó đón được ít âm thanh." + `[CẦN KIỂM]` (rùa không có vành tai ngoài). |
| — | 02 alt `tray_sunflower` (q2_grow) | "Sunflowers growing tall in a field" · "Hướng dương cao mọc trên ruộng" |

**`[CẦN KIỂM]` mới vòng 2 (pm cộng `cho-duy.md` mục 9):** (1) 01 không khí rung như vòng sóng ao; (2) 02 cây rỗng mang tiếng gõ tốt hơn; (3) 02 rùa cạn không có vành tai; (4) 03 tiếng gọi cá voi xanh vượt "cả một đại dương".
**→ dev:** chạy lại `validate --key-points` 01 (ý ba nay trùng nguyên câu ô Quiet again, mong gap tăng) và `terms` (01 giữ 3). **→ designer:** không ảnh mới; alt `tray_sunflower` ở 02 đã đổi.
**→ tester:** O1–O14, Quyết 1, 2 xong; O6 để lại có lý do.

### designer vòng 2 (10/12)

- **P4 xong (chỉ JSON ảnh):** `content/images/discoverer/am-thanh-quanh-ta/am-cao-va-am-thap.json`. `tray.tray_low` giờ crop riêng chỉ thấy **voi mẹ** (đầu, tai, lưng, không có voi con): `left 0, top 0.01, width 0.6, height 0.545`, khung 1:1, đáy crop nằm trên đỉnh đầu voi con. Voi mẹ cắt cụt vòi vì ảnh gốc voi con đứng sát chân mẹ; vẫn nhận ra voi trưởng thành, nên không cần đổi ảnh khác. `q5` thành mục riêng cùng nguồn với crop cũ (cặp mẹ con, `top 0.05, height 0.909`), không còn `same_as tray.tray_low`.
- **Nguồn và giấy phép (đã mở trang gốc Commons 10/12):** "Asian elephant calf nursing from its mother in Jim Corbett National Park", tác giả Panchalmaulik01, **CC BY 4.0**; credit không đổi.
- **`alt` giỏ lệch:** `tray_low` alt hiện "A baby elephant drinking milk from its mother" / "Voi con đang bú sữa voi mẹ" không còn đúng ảnh (chỉ có voi mẹ). Đề xuất cho **P** (designer không sửa chữ bé đọc): EN "A big elephant standing by the water" · VI "Con voi lớn đứng bên mặt nước". Brief `05:248` cũng cần đổi sang "voi mẹ, chỉ một con trưởng thành" (alt q5 giữ). → P
- **Kiểm:** `images fetch` chủ đề `am-thanh-quanh-ta`: 7 file · 0 lỗi (1 tải mới); `images check`: lệch khung 0, `image_small` 0, `image_reused` 0, thiếu 0.
- Chưa chạy `tts`/`build`, chưa commit.

### tester rubric vòng 2 (10/12)
(tester; chỉ đọc. Chấm lại đủ K1–K16 cho 05 và 01, soát từng câu đã đổi ở 02, 03, 06, 07 và `_topic`. Dòng = số dòng file hiện tại. Không `tts`, `build`, simulator. Số K14, câu ≤ 10 từ: dev pha A2 đang đo, tôi chỉ đếm tay chữ mới; chưa chạy `validate --key-points` sau Quyết 2 và P2 nên ghi "chưa kiểm". Ô: Đ = đạt · nhẹ = ghi nhận, không chặn · **NẶNG** = chặn.)

**Kết luận: ĐẠT vòng 2.** 0 lỗi nặng ở cả 7 bài. 05 K5 hết lỗi nặng. Còn lỗi nhẹ, không chặn.

**Lưới K1–K16 vòng 2**
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (3) | Đ | Đ |
| 02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ (2) | Đ | Đ |
| 03 | Đ | Đ | Đ | Đ* | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | nhẹ | Đ | Đ (1) | Đ | nhẹ |
| 04 | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (1) | Đ | Đ |
| 05 | Đ | nhẹ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | nhẹ | nhẹ | nhẹ | Đ | Đ (2) | Đ | Đ |
| 06 | Đ | nhẹ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | nhẹ | Đ | Đ | Đ | Đ (3) | Đ | Đ |
| 07 | Đ | nhẹ | nhẹ | Đ | Đ | Đ | Đ | Đ | Đ | nhẹ | Đ | Đ | Đ | Đ (0) | Đ | Đ |
(* 03 K4: lối thoát 1.1, `03:35`. Bài 04 không đổi chữ sau vòng 1; giữ ô vòng 1. Bài 02 K11 nhẹ giữ từ vòng 1 (góp ý lấp chỗ), không đổi.)

**1. Lỗi nặng 05 K5: HẾT.** `05:145` "why is a bullfrog's croak so low?" · "vì sao ễnh ương kêu trầm như vậy?" (7 từ, có dấu hỏi, VI cũng là câu hỏi), đứng ở ô 1 (High and low), trước câu trả lời ở ô 3 (`05:174` rung chậm thì thấp, `05:183–188` thước) và ô 4 (`05:205–206` ễnh ương to kêu trầm). Có `Câu hỏi trục` `05:116`, ô cuối trả lời. Dòng tự chấm `05:35` đã sửa đúng. Đạt.

**2. Chấm kỹ 05 (dựng lại)**
- K1, K3: ô đầu mở bằng chim, ếch bé đã nghe; `pitch` đứng sau câu tả cao/thấp (`05:147–148`). Đạt.
- K4: thước kẻ nay dựng cảnh trước (`05:183` gảy trên mép bàn) rồi mới nêu đầu ngắn/dài (`05:185`), cổ họng nhỏ như đầu thước (`05:207`); ô High is not loud có sấm, muỗi. P1 xong. Đạt (vòng 1 nhẹ).
- K6: mọi câu chính ≤ 10 từ, ví dụ ≤ 8 (`05:185` 7 từ, `05:167` 8 từ, `05:207` 7 từ). Đạt. K16: `05:176` "hundreds" không số cụ thể, một số mỗi ô. Đạt.
- **P2 ("Small animals' voices often shake faster. They sound higher.", `05:31–32`, `:194–195`): ĐÚNG khoa học và NHẬN.** Cao độ do dây thanh rung nhanh hay chậm; con vật nhỏ, dây thanh nhỏ nhẹ thường rung nhanh nên kêu cao; có "often" (xu hướng, có ngoại lệ; `[CẦN KIỂM]` `05:34` ghi đúng). Đổi chủ ngữ thành "voices" hết nghĩa "cả con vật rung". Dễ hiểu với bé: "shake" đã là từ vựng core của bài 01 (cổ họng rung khi kêu) và ô Fast and slow ngay trên nói "rung nhanh/chậm", nên "giọng rung nhanh hơn" nối thẳng. Câu EN ngắn, hai câu ≤ 10 từ. Đạt K9. Nhẹ K7 (không chặn): VI "Giọng con vật nhỏ thường rung nhanh hơn" có thể nghe thoáng như "giọng run" (run giọng). Gợi ý nếu muốn sạch: "Cổ họng con vật nhỏ thường rung nhanh hơn. Tiếng nghe cao hơn." ("throat" đã học ở 01 và `05:207` "small throats"). Tuỳ chọn, không bắt sửa.
- Nhẹ giữ từ vòng 1, không bắt sửa: K2 fact `05:136` (chim hót rộ rạng sáng), `:156` (sấm gầm nhiều giây) lệch ý cao/thấp; K7 "ễnh ương" cho American bullfrog (đã đề xuất `cho-duy.md` mục 8); K10 q2 (cá sấu), q5 (voi) áp quy luật cho vật mới, chấp nhận; K11 `05:358` q1_shiny lấp chỗ và P4 (xem mục 4); K12 q4 hint `05:481` "short end of a ruler" gần với ví dụ ô 3 (trỏ so sánh của bài, hợp K12, hơi sát đáp án).
- Chưa kiểm: `validate --key-points` ghép ý [1,3,4] sau P2 (→ dev).

**3. Chấm kỹ 01**
- **O3 (`01:192`, `:193`, ví dụ ba ô Vibration "the air shakes too, like pond ripples" · "không khí cũng rung, như vòng sóng ao"): NHẬN.** 7 từ, đúng ý (vật rung làm không khí rung rồi lan ra), dòng `>` `01:197` nói rõ chỗ khác thật (không khí rung tới lui, không nhấp nhô). Hợp với q5 `01:549` và ô Nature's sounds `01:208`. Vòng sóng ao là cảnh bé quen, không thuật ngữ mới, K14 vẫn 3. K4 đạt (vòng 1 nhẹ).
- O1 (`01:53` VI "Ánh nắng giấu nhiều màu bên trong."): hết đảo nghĩa. O2 (q5 hint `01:555`): trỏ cảnh, không nói đáp án. O14 (câu chính ô Quiet again = ý 3 nguyên câu): ghép ý khớp, ô vẫn là ô cuối trả lời câu trục. Đạt.
- K5: câu trục `01:116`, ví dụ ba ô 1 "what shakes when a wolf calls?" là câu hỏi dẫn trước ô 4. K8: ý 2 một thuật ngữ đứng sau phần tả. K9: ba ý đều ≤ 10 từ EN. K14 = 3 (vibration, throat, buzz); vòng 2 không thêm thuật ngữ. Đạt.
- Nhẹ giữ: K10 q4 (thứ tự "hover" không có ở ô Học, chỉ ở hình); K11 q1_sunlight (lấp chỗ, lặp `02:316`); K12 q2 hint `01:...` "What do we call a fast shake that makes sound?" gần định nghĩa (DOK 1, K12 cho phép trỏ ô).

**4. Lỗi nhẹ O, P để lại: NHẬN hay KHÔNG**
| # | Quyết | Lý do |
| --- | --- | --- |
| O6 (02 ý 3, câu chính ô cuối: "Ears catch the vibrations. Big ears catch more sound.") | **Nhận để lại** | Hai câu ≤ 10 từ, K9 cho tối đa 2 câu; một mạch "tai hứng, tai to hứng nhiều". Không phải lỗi. |
| P12 (06 ý 1 có `click` và `echoes`) | **Nhận để lại** | Che "echoes" câu vẫn nghĩa; `click` là tiếng thường trong ý nhưng máy tính K14 = 3 chạm trần, không vượt. Ghi nhẹ ở K8 bài 06. |
| Dòng tự chấm `07:36` và `07:209` ("so sánh bọt biển trước tên soak up") | **KHÔNG nhận: sai thật, nhưng chỉ ở ghi chú soạn** | Câu chính `07:195` có "soak up" trước ví dụ bọt biển `07:205`. `soak up` là từ thường không tính K14 nên chữ bé không trượt nặng; ghi K3 nhẹ ở 07. Việc: content-editor P sửa chữ hai dòng ghi chú cho đúng (hoặc dời "like a sponge" thành ví dụ 1). Không chặn. |
| P4 (giỏ Low sound `05:244–250` dùng voi con bú mẹ, q5 nói voi con kêu cao hơn mẹ) | **Ảnh xong (designer), chữ còn nợ, không chặn** | Designer đã crop giỏ `tray_low` chỉ còn voi mẹ (đọc `### designer vòng 2`, tôi chưa mở ảnh). Còn nợ P: `05:248` brief và `05:249–250` alt giỏ vẫn nói voi con bú mẹ, lệch ảnh mới (đề xuất của designer: "A big elephant standing by the water" · "Con voi lớn đứng bên mặt nước"). Alt q5 `05:525` giữ. |

**5. Câu mới còn lại soát**
- **03:172–173 cá voi xanh "A blue whale's call can travel hundreds of kilometres." · "đi xa hàng trăm ki-lô-mét": ĐÚNG dữ kiện.** Tiếng gọi tần số thấp, rất to của cá voi xanh nghe được xa hàng trăm km (có ghi nhận xa hơn trong điều kiện thuận lợi); "hundreds" là mức an toàn, hơn "cross a whole ocean". Cùng ý với câu chính "even farther than in air" (hết lệch nhanh/xa). Nhẹ K16: km chưa có mốc bé hình dung; không bắt sửa, nếu muốn thêm "farther than a long car trip" (chưa chắc, ghi `[CẦN KIỂM]`). Dòng `>` dưới fact còn nhắc "cả một đại dương" chỉ để ghi lịch sử sửa; không ảnh hưởng chữ bé.
- O7 (03 "kêu ục ục, ộp ộp như ếch"): đạt. O9 (03 q1 hint "Humpbacks make long, changing sounds. What are they?"): bỏ "music", không có "sing"; hint nhắc "changing" từ ô Học nên hợp K12, hơi giống câu hỏi nhưng không chép. O10, O11: hết trỏ hình đáp án, hết trỏ âm trong màn Chơi. Đạt.
- 02 O4 (w2 hint "Think of what fills a balloon."), O5 (fact "Hollow trees carry the drumming even better." minh hoạ "thân cây mang âm thanh"), rùa cạn (`02:480` "no outer ears", có `[CẦN KIỂM]`): đạt, đúng khoa học (rùa cạn không có vành tai ngoài, có màng nhĩ lộ).
- 06 P6 (`06:149–150` "a sound that comes back is an echo", câu đặt tên sau cảnh), P7 (ví dụ 2 "from a near wall, a ball returns fast"), P9 (w2 hint "Think of a mirror." khớp #12 `07:155`): đạt. P8 (q3 feedback "Owls hunt in the dark, but they do not click."): hết "ears"; "hunt in the dark" vẫn không có ở ô Học nhưng là tri thức chung, nhẹ K10, chấp nhận.
- 07 P10 (q4 hint "hard things and soft things", hết gọi tên hai đầu), P11 (q5 hint "Think of a sponge." trỏ so sánh của bài): đạt K12. O12, O13 (`_topic.md`): đã khớp 07.
- alt (designer): 05 `explore_loud`, 07 `q2_grow`, 02 `tray_sunflower` đã đổi đúng chữ. Brief `explore_loud` còn "phẳng" (ghi chú, designer đã nêu).

**Chữ cấm, an toàn, cao/to:** không có chữ mới nào thuộc danh sách cấm (soát chữ đã đổi: "voices", "ripples", "hundreds of kilometres", "mirror", "sponge"); không thêm câu an toàn hay hét; không chỗ nào lẫn to/nhỏ với cao/thấp ở chữ đã đổi.

**Chưa kiểm:** `validate --key-points` (01 sau Quyết 2, 05 sau P2), `terms` và độ dài câu (dev pha A2), TTS/ASR VI, `build`, test iOS, ảnh `tray_low` thật (chỉ đọc ghi chú designer), mở trang nguồn `[CẦN KIỂM]` (4 mục O + cá voi xanh).

**Việc quay lại (đều không chặn đóng ticket):** P: sửa chữ ghi chú `07:36`, `07:209`; brief và alt giỏ `tray_low` (`05:248–250`) theo ảnh voi mẹ; tuỳ chọn VI "Cổ họng con vật nhỏ…" ở 05 ý 3 / ô 4. designer: không còn việc. dev: `--key-points` 01 và 05, `terms` 7 bài. pm: `cho-duy.md` mục 9 cộng 5 `[CẦN KIỂM]` mới.

### phiên chính sau tester vòng 2 (10/12)
- P4: phiên chính đổi brief + alt giỏ `tray_low` `05:248–250` theo crop voi mẹ của designer ("A big elephant standing by the water" / "Con voi lớn đứng bên mặt nước").
- Theo gợi ý tuỳ chọn K7 của tester: VI ý ba và câu chính ô Small and big `05:32`, `05:195` "Giọng con vật nhỏ…" → "Cổ họng con vật nhỏ thường rung nhanh hơn. Nghe cao hơn." (EN giữ). Dev A3 đo lại ghép ý 05.
- Ghi chú `07:209` sửa thứ tự ("đặt sau câu chính có 'soak up'"). Dòng tự chấm `07:36` giữ (chỉ là ghi chú, nợ nhẹ K3 tester đã ghi).

### dev pha A2 (10/12)
(dev, so với HEAD `16ec959`, sau vòng 2 của O, P và sửa của phiên chính (`03:172–174`, `_topic.md` hai dòng). Chỉ lệnh đọc, cùng bộ lệnh với `### dev pha A2` của SK-158; `images check` chạy sau cùng. Không `tts`, `build`, `run-vi.sh`, không sửa `content/*.md`, không đụng `apps/ios`. Số liệu: `/private/tmp/claude-501/s/235946646309/scratchpad/L10c/`.)

**Dòng đỏ chặn (1)**
| `file:dòng` | Việc | Ai |
| --- | --- | --- |
| `03-am-thanh-duoi-nuoc.md:172` (EN) và `:173` (VI) | `fact_numbers` (cảnh báo mới, pha A 0): "A blue whale's call can travel hundreds of kilometres." / "…hàng trăm ki-lô-mét." Nhóm Discoverer không dùng đơn vị đo (K16: so với vật quen); máy báo cả EN lẫn VI. Gợi ý bỏ đơn vị, giữ ý "xa nhất": "A blue whale's call can travel across a whole sea." / "Tiếng gọi của cá voi xanh vang đi khắp một vùng biển." Hoặc so với vật quen nếu có nguồn. Sửa trước TTS. | → content-editor O |
Không dòng đỏ nào khác. Dòng `03:174` (nguồn `[CẦN KIỂM]`) chưa nằm trong cảnh báo; O sửa fact thì sửa nguồn cho khớp.

**validate** (`--min-app-version 0.4.0 --key-points`): #13 **0 lỗi, 10 cảnh báo** = 8 `md_needs_check` (như pha A) + 2 `fact_numbers` (dòng đỏ). `[CẦN KIỂM]`: `_topic` 11 · 01 9 · 02 10 · 03 9 · 04 8 · 05 13 · 06 13 · 07 9. Toàn kho 0 lỗi, 586 cảnh báo (pha A 584; HEAD 624; +2 chỉ là hai dòng trên). `ids`: 0 id mới, 0 id trống. `import`: sạch.

**K14 (`terms`, trần 3): 0 bài vượt, mặc định = `--unbold group`; bằng pha A**
| Bài | máy | Từ |
| --- | --- | --- |
| 01 | **3** (trần) | vibration, throat, buzz |
| 02 | 2 | rumble, woodpecker |
| 03 | 1 | beluga |
| 04 | 1 | howls (không in đậm) |
| 05 | 2 | pitch, peep |
| 06 | **3** (trần) | echo, click, murky |
| 07 | 0 | (không) |
01 và 06 đều ở trần; thêm một thuật ngữ in đậm hay nhãn mới là vượt. `muddy` (06, ví dụ "muddy, murky water") không tính. Cả kho Discoverer: **16** vượt (mặc định), **33** (`group`), bằng pha A; không bài ngoài lô tăng.

**Ghép ý chính** (`validate --key-points` và `kp.mjs` khớp nhau; 0 `key_point_picture`; `QuizWaveOneTests.swift` dòng 776–780)
| Bài | ô ghép | điểm ô chọn − ô kế | table |
| --- | --- | --- | --- |
| 01 | [1,2,4] | 6-2 · 6-2 · **5-2** | 778 khớp (ý ba 3-2 → 5-2, gap 1 → 3: hết gần hoà) |
| 02 | [1,2,4] | 5-2 · 6-2 · 5-2 | 777 khớp |
| 03 | [1,2,3] | 5-1 · 6-2 · 7-2 | không có dòng (mặc định) khớp |
| 04 | [1,2,3] | 7-1 · 6-2 · 7-0 | không có dòng (mặc định) khớp |
| 05 | [1,3,4] | 6-2 · 7-2 · 8-1 | 776 khớp |
| 06 | [2,3,4] | 6-2 · 6-2 · 6-1 | 779 khớp |
| 07 | [1,3,4] | 8-4 · 7-3 · 7-2 | 780 khớp |
→ **ios-dev: không thêm, sửa, xoá dòng nào cho #13** (07 bài khớp, cùng 8 bài #12). Gần hoà còn: 03 ý một (gap 1), 04 ý một (gap 1), 05 ý ba (gap 1), 06 ý ba (gap 1); đổi nhãn hay câu chính các ô này thì chạy lại.

**Số từ, ô Học**: câu EN > 10 từ (kể cả `alt`): **0**; câu chính dài nhất 10 từ (03, 07). Ô Học dài nhất (EN / VI, ký tự): 01 64/70 · 02 58/58 · 03 54/59 · **04 68/77** · 05 66/54 · 06 49/65 · 07 57/66. Ví dụ 9 từ: `02:163`, `03:182`.

**`version`**: không khối nào > HEAD + 1; không khối mới/bị xoá. Tăng: 05 `explore` 1→2 (ô `explore_rumble` bỏ, `explore_loud` thêm), 05 `q1` 1→2, 06 `explore` 1→2, 07 `w2` 1→2 ("gorge" → "canyon"), 07 `q2` 1→2 (`q2_freeze` → `q2_grow`): khớp pha A, đều có lý do. Đổi chữ cùng nghĩa, không bump: 01 `w1` ("Sunlight hides a mix of colours."), 01 `tray` ("Calling wolf"), 02/04/07 `arrange` (rút nhãn), 07 `q3` ("a wolf's howl"); Học 01–04, 07 đổi ví dụ/câu hỏi dẫn (01 ô đầu: "Animals make sound by shaking parts of their bodies.", cùng ý). Phiên chính sửa `03:172–174` (fact cá voi xanh, đổi từ "four times faster"): `explore` 03 giữ 1, hợp lệ (fact không phải điều bé được hỏi).

**Chữ cấm (grep chữ bé đọc, cả `alt`)**: frequency, tần số, amplitude, biên độ, decibel, siêu âm, hạ âm, echolocation, sonar, màng nhĩ, sound wave, shout, scream, hét, la to, tai nghe, guitar, violin, loa, speaker, phone, điện thoại, map, bản đồ, tiếng vang, cao độ: **0**. `yell` chỉ trong *yellow*. `đàn` toàn nghĩa bầy. `drum`: chỉ ở chỗ cho phép (ve sầu `01:654, 656`, gõ kiến `02:169, 172, 174, 520, 582`, `03:62`, cồn cát `07:598`). `clap`/`vỗ tay`: một lần, `07:168–169`.

**Ảnh** (chạy sau cùng, sau khi designer đổi JSON): `images check` 7 file: **lệch khung 0, `image_small` 0, `image_reused` 0**. Chênh khoá md ↔ file chọn ảnh (7 bài): **0 thiếu, 0 mồ côi** (gồm `05 explore_loud`, nay đã có hình). 0 `same_as` chết.

**Việc nhẹ (không chặn)**: không có thêm so với pha A.

### phiên chính sau dev pha A2 (10/12)
- Dòng đỏ 1 (`fact_numbers`): fact cá voi xanh `03:172–173` → "A blue whale's call can travel very far at sea." / "Tiếng gọi của cá voi xanh có thể đi rất xa trong biển." (≤ 10 từ, không đơn vị); số liệu chỉ còn ở dòng `[CẦN KIỂM]` `:174`. Validate hai chủ đề `--min-app-version 0.4.0`: 0 lỗi.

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
(pm 10/12) Đối chiếu 14 tiêu chí: **13/14 tick**. Chưa tick: ô commit (phiên chính tick sau khi commit `6f4a264`). Trạng thái `done` theo lệnh phiên chính.

**Đối chiếu dòng đỏ lần đầu (dev số trước → A → A2 → A3)**
| Lần đầu ở | `file:dòng` · mã | Người sửa | Kết quả chạy lại |
| --- | --- | --- | --- |
| dev số trước (HEAD) | `rubric_term_ceiling` `01:169` (K14 6); `rubric_lead_sentence` `01:157`, `06:130`; `rubric_axis_question` ×7; `arrange_label_long` `02:243–269` ×4, `04:273`, `06:264`, `:281`, `07:250`, `:258`, `:276`; `image_reuse_target_missing` `02:325` | O (01–04), P (05–07), designer/dev (`02:325`) | dev A: 0 |
| dev số trước | chữ cấm "tiếng vang" `02:171`; `drum` ngoài chỗ cho phép `01:207`, `03:156`; "cao độ" `05:142`, `:586`, `:588`; ghi chú `04:606` lệch `fact` | O, P | dev A: 0 |
| dev A | khoá ảnh đổi theo chữ: `vocab.croak` → `vocab.shake`, `explore_rumble` → `tray_low`, `q2_freeze` → `q2_grow`, `q1_cloud` trỏ chết | dev (JSON chọn ảnh, chỉ chuyển con trỏ) | dev A: 0 thiếu, 0 mồ côi, trừ `05 explore_loud` |
| dev A | `05 learn.explore.explore_loud` thiếu hình | designer: ảnh PD mới, mở trang gốc | A2: 0 thiếu |
| A2 | `fact_numbers` `03:172–173` ("hundreds of kilometres") | phiên chính: "very far at sea", số về dòng `>` `03:174` | A3: 0 |
| ngoài lô | không có | — | — |

**`[CẦN KIỂM]` mới của lô** (dòng cờ 7 bài HEAD 53 → A2 71; `_topic` 10 → 11):
- `01` rung động "như khối thạch rung lắc" (`01:195`); không khí rung "như vòng sóng ao" (`01:194`); cú đập cánh chậm nên bay êm (`01:457`; lý do thật gồm lông mềm).
- `02` rung động lan "như vòng sóng trên mặt ao" (`02:147`); vành tai hứng âm "như cái bát múc nước" (`02:205`); cây rỗng mang tiếng gõ tốt hơn (`02:176`); rùa cạn không có vành tai ngoài (`02:482`).
- **`03` tiếng gọi cá voi xanh "đi rất xa trong biển"** (`03:174`; số "hàng trăm km" chỉ ở ghi chú, NOAA chưa mở; bỏ "nhanh hơn bốn lần" vì nhanh khác xa).
- `04` âm thanh xa yếu dần "như vòng sóng ao rộng dần" (`04:166`); ánh sáng và âm thanh "như cuộc chạy đua" (`04:186`).
- **`05` "độ cao của tiếng" thay "cao độ"** cho *pitch* (`05:604`; nợ B6); **thước kẻ gảy trên mép bàn**, đầu ngắn kêu cao, đầu dài kêu trầm (`05:179`); cổ họng nhỏ "như đầu thước ngắn" (`05:199`, xu hướng); sấm to mà trầm, muỗi nhỏ mà cao (`05:159`); "ễnh ương" cho American bullfrog (tester K7).
- `06` tiếng vọng "như quả bóng nảy khỏi tường" (`06:140`); bóng ném vào tường gần về nhanh, xa về chậm (`06:210`); dơi có mắt, nhìn được; chim yến hang kêu lách cách người nghe được (`06:170`); cá voi trắng cũng kêu lách cách (`06:190`).
- `07` đá cứng hắt tiếng như quả bóng; tuyết mềm hút âm "như bọt biển" (`07:209`); thứ tự tiếng vọng vách đá > rừng lá > rừng tuyết (`07:463`, dòng cũ, nay q4 dựa vào).

**Nợ mới (ghi `autopilot.md` A5)**
- K11 lựa chọn lấp chỗ cần ảnh mới: 01 `q1_sunlight`, 04 `q1_moon`, 05 `q1_shiny`, 06 `q2_smell`.
- Dòng tự chấm `07:36` ghi sai thứ tự "bọt biển trước soak up" (ghi chú; tester K3 nhẹ).
- K2 nhẹ còn: `fact` `05:136` (chim hót rạng sáng), `05:156` (sấm gầm nhiều giây), `06:138` (dơi kêu quá cao người không nghe) lệch ý ô.
