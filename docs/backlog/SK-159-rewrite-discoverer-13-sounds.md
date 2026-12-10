# SK-159 · Lô D11 Discoverer: viết lại #13 *Âm thanh quanh ta* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: todo · Ngày: 2026-12-10 · Phụ trách: content-editor (O: bài 01–04 + phần chung `_topic.md`; P: bài 05–07) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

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
- [ ] 7/7 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, an toàn "hum gently"), 04 (to/nhỏ, xa/gần, câu an toàn giông), **05 (B6: K4, K5, K12 nặng)**, 07 (capstone), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng. Bài 05: mọi ô trượt nặng của bảng B6 đã hết, có `file:dòng`.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Bảng theo bài (không lưới) như lô 9 thì pm không tick ô này.

**Nội dung**
- [ ] **Chữ cấm** của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại; "drum" chỉ ở chỗ cho phép.
- [ ] **An toàn, cao/to và ví dụ khắp thế giới:** đọc cả 7 bài.
  - Bài 04 đúng một câu an toàn giông (`file:dòng`); bài 01 "hum gently"; 0 câu hét, tai nghe, vào hang.
  - 0 chỗ dùng "to/nhỏ" thay "cao/thấp" hay ngược lại.
  - Bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.

**Máy kiểm**
- [ ] `content-cli terms content/discoverer/am-thanh-quanh-ta` (chạy **sau** khi SK-158 chốt chữ, vì #12 là "đã học"):
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
- [ ] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - `image_reuse_target_missing` `02:325` = 0.
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
- [ ] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
- [ ] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận; không chỗ nào > 235.
- [ ] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1.

**Ảnh**
- [ ] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - Ảnh bỏ đã grep `same_as` chéo chủ đề.
  - Không khoá mồ côi, không con trỏ chết.

**TTS và build**
- [ ] **Chỉ một bản `run-vi.sh` cho cả lô:** người khởi động ghi ở Thảo luận **SK-158** (luật đủ ở tiêu chí SK-158: `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng, dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi ngay sau khi khởi động, giờ `VIDONE`); người khác không chạy. Ticket này chỉ trỏ sang dòng đó.
- [ ] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 90 clip SK-097 cho phần đã sinh lại.

**Test iOS**
- [ ] Test iOS xanh: `KeyPointPicturesTests` (dòng `am-thanh-quanh-ta/*` trong `QuizWaveOneTests.swift`), `SK097SoundsUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `nature_sounds`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô (nên là bài 05), và mở Chơi cả 7 bài.
  - Swap < 0,5 GB thì ghi nợ.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-159`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.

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

## Câu hỏi còn mở

## Thảo luận
