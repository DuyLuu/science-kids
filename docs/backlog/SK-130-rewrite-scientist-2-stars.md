# SK-130 · Lô 1 Scientist: viết lại #2 *Các vì sao và vũ trụ* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `87c40a0` (tester 07/12, vòng 1) · Ngày: 2026-12-07 · Phụ trách: content-editor (A: bài 1–4 + `_topic.md`; B: bài 5–8) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, luật phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (bản mẫu bài sao, Duy gật 07/12); `docs/audit/sk-125-ra-mau-scientist.md`; `content/scientist/cac-vi-sao-va-vu-tru/_topic.md` (luật chủ đề: không "fire", "lửa", "cháy", "burn" cho sao; "năm ánh sáng" chỉ ở bài 6; không nhìn Mặt Trời; thí nghiệm không lửa/nến); SK-128 (báo cáo `content-cli terms`); SK-129 (trần ký tự đoạn đọc); ticket gốc SK-125 (ước lượng, nhịp lô).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 8 bài chủ đề sao là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau, so sánh đời thường, quiz hỏi điều vừa giải thích và giải thích nói vì sao.

## Phạm vi
- 8 bài `content/scientist/cac-vi-sao-va-vu-tru/01…08` và `_topic.md` (misconception `correction`, Lộ trình nếu đổi Chơi hay câu 5, ghi chú chủ đề).
- Bài 1 (sao sinh ra và chết đi) **áp bản mẫu** `docs/audit/sk-125-mau-truoc-sau.md` bài 1 vào file thật (lời đọc, ý chính, q2, q4, q6, và các phần mẫu chưa viết: Khởi động, q1, q3, q5, Chơi, Câu hỏi mở, Thí nghiệm nếu có, theo cùng giọng), kèm việc kéo theo ở mục 1.8 của file mẫu. Đoạn 3 và 5 rút cho vừa trần mới (SK-129).
- Bài 2–8: chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại) theo 6 "Phân loại", rồi sửa theo bậc.
- Ảnh: **chữ đổi, ảnh giữ.** Cần ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ `order_sequence`, hoặc ô/đoạn đổi hẳn chủ thể. Brief ảnh mới ghi ngay trong bài theo TEMPLATE và liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc hình giấy cắt designer vẽ; không ảnh AI. Ảnh và thẻ từ của thuật ngữ bị bỏ thì gỡ khỏi bài.
- Pipeline sau khi soạn: dev `ids`, `validate`, `validate --key-points`, `terms`, `tts` EN + VI chỉ clip đổi (cache giữ clip cũ), `build` (gói phẳng + `--split`), `check-pack`; ios-dev sửa test phụ thuộc chữ bài; tester kiểm, một lượt iPhone 16, commit.

## Ngoài phạm vi
- Chủ đề khác (kể cả khi bài sau ở chủ đề khác dùng thuật ngữ bị bỏ: ghi vào Thảo luận để lô của chủ đề đó xử).
- Đổi thứ tự bài, tên bài, số bài; đổi `format`/DOK của câu (trừ khi dựng lại cần, ghi lý do); đổi luật app.
- Publish R2, production.

## Luật soạn (bắt buộc)
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng. Khối mới để `id:` trống (dev chạy `ids`).
- **`version`** (quy ước SK-047, ghi ở SK-125): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng `version` câu đó; chỉ đổi chữ cùng nghĩa (diễn đạt, gợi ý, giải thích, `feedback`) → giữ.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới (đếm tay theo luật 1.1, đối chiếu `content-cli terms`); từ core 3–5 (13e); câu EN soạn ≤ 12 từ, 13–15 từ phải có dòng `>` lý do **nằm trong khối `#### paragraph`** trích ≥ 3 từ liền của câu hoặc ghi số từ (cú pháp máy SK-128 đọc); đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≈ ≤ 260 ký tự và VI ≈ ≤ 260 ký tự** (SK-129: chiều cao chữ EN + VI ≤ 363 pt trên iPhone 16; chắc chắn khi EN ≤ 241 hoặc VI ≤ 254); K15 mỗi đoạn ≤ 3 câu sự kiện mới và ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc.
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; đoạn cuối trả lời câu đó.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`.
- **Tự chấm:** dòng `> K1–K16 (SK-130, 07/12): bậc <…> → trượt <n>/16 sau sửa; K14 = <n> (<các từ>); …` dưới `## Ý chính`.
- Giữ G1–G5, thứ tự Oak, luật `_topic.md`, song ngữ cùng ý, luật hình, SK-044, SK-047 (gợi ý không lộ đáp án).

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và dòng `> Câu hỏi trục:`; tester chấm lại 2 bài (bài 1 và một bài content-editor B), không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] `content-cli terms content/scientist/cac-vi-sao-va-vu-tru`: không bài nào K14 máy > 4; bảng trước (SK-128) → sau dán vào Thảo luận.
- [x] `validate` 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; số cảnh báo `rubric_*` của chủ đề trước → sau ghi ở Thảo luận (mong giảm; `rubric_axis_question` = 0).
- [x] grep chủ đề: không "fire", "lửa", "cháy", "burn" nói về sao (trừ `núi lửa` được phép và dòng `>` giải thích).
- [x] Không `id:` nào cũ bị đổi hay xoá ngoài các khối được bỏ có ghi lý do (tester `git diff` lọc dòng `id:`); câu đổi đáp án/lựa chọn có `version` tăng.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; `images` không lệch khung mới; mỗi ảnh hiện một lần trong lượt.
- [x] `tts` EN + VI, `build`, `check-pack` exit 0; số clip mới EN/VI ghi ở Thảo luận; clip VI có cờ ASR ghi vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài (`KeyPointPicturesTests` trong `QuizWaveOneTests.swift`, `SK103ScientistTopic2UITests`, test khác grep được) xanh; iPhone 16 (tắt tiếng SK-113) chơi trọn bài 1; log `SK102 fit` đoạn dài nhất bật VI có `gap` ≥ 0 (đối chiếu SK-129).
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-128 (báo cáo `terms`, cảnh báo `rubric_*`): dev xong 07/12, chưa commit; dùng được.
- SK-129 (trần ký tự): designer đo xong 07/12 (EN ≈ ≤ 260, VI ≈ ≤ 260).
- Không chạy `build`/`tts` cùng lúc với SK-131 hay lúc ios-dev build/test.

## Quyết định đã ghi
- (pm 07/12) **Bậc "dựng lại theo luật, làm ở mức viết lại chữ"** (bài 06, và các bài giữ khung ảnh) được nhận: luật "dựng lại" cho phép đổi thứ tự đoạn, bỏ ô, đổi lựa chọn, không bắt phải đổi; tiêu chí là sau sửa không trượt tiêu chí nặng.
- (pm 07/12) **5 cảnh báo `rubric_lead_sentence` còn lại** (02 `read_p2`, 04 `read_p4`, 05 `read_p4`, 07 `read_p2`, `read_p5`) và 1 `rubric_number_density` (04 `read_p2`, "hundreds of billions" có mốc hạt thóc) được miễn: mỗi chỗ có dòng `>` lý do (thuật ngữ đã tả ở đoạn trước, hoặc câu hỏi dẫn máy đọc nhầm). Máy chưa đọc dòng `>` cho các mã này → nợ SK-128 (mã `rubric_*` đọc dòng `> K1:`/`> K16:` để miễn), làm trước khi chuyển các mã sang error.
- (pm 07/12) Bài 05 q3: bốn lựa chọn dùng lại hình thẻ Chơi cùng bài (designer: luật 11 chỉ xét Khởi động + Quiz, không báo). Nhận; `arrange_universe` cắt 4:5 xén mép vòng tròn tối, mạng thiên hà còn nguyên, không vẽ riêng.
- (pm 07/12) Chia hai content-editor: A bài 1–4 + `_topic.md`, B bài 5–8 (B ghi đề xuất sửa `_topic.md` cho bài 5–8 vào Thảo luận, hoặc sửa thẳng đúng phần của bài 5–8 sau khi đọc lại file; không sửa phần của bài 1–4).

## Câu hỏi còn mở

## Thảo luận

### content-editor A (bài 1–4 và `_topic.md`, 07/12, nháp AI, chưa người duyệt)

Không chạy lệnh nào (dev chạy `ids`, `validate`, `terms`, `tts`, `build`). Số liệu dưới là đếm tay, máy đếm lại.

| Bài | Bậc | Trượt trước → sau | K14 tay (máy trước lô) | Đoạn / từ | EN dài nhất · VI dài nhất (ký tự) |
| --- | --- | --- | --- | --- | --- |
| 01 sao sinh ra và chết đi | dựng lại (áp bản mẫu bài 1) | 16 → 0 (K4, K15 đạt có chú thích) | 3: nebula, red giant, supernova; `fuel` từ thường (5) | 5 / 228 | ≈ 255 (đoạn hai) · ≈ 254 (đoạn hai) |
| 02 sao có nhiều màu | viết lại chữ | 10 → 0 | 3: brightness, red dwarf, lava (3) | 5 / 180 | ≈ 253 (đoạn ba) · ≈ 252 (đoạn năm) |
| 03 chòm sao | viết lại chữ | 11 → 0 | 3: constellation, North Star, glare (3) | 5 / ≈ 230 | ≈ 249 (đoạn hai) · ≈ 258 (đoạn hai) |
| 04 dải Ngân Hà | viết lại chữ (đoạn hai tới năm) | 5 → 0 (K3 K4 K9 K12 K15) | 3: disc, bulge, spiral arm; Milky Way đã dạy ở Scientist #1 bài 3 (2) | 5 / 208 | ≈ 236 (đoạn một) · ≈ 248 (đoạn bốn) |

Số đo sát trần cần dev/designer đo `SK102 fit` bật VI: bài 1 đoạn hai, bài 2 đoạn năm, bài 3 đoạn hai (VI ≈ 258, trên mức chắc chắn 254, trong trần 260), bài 3 đoạn năm (VI ≈ 255).

**`id` bỏ (có lý do):** bài 1 từ `fusion` (`cf2407f3-1fde-405d-aa46-98dd1700565f`) và `white_dwarf` (`007e4403-ce1f-42ad-9bf3-5ab50c4a754e`) vì thuật ngữ vượt K14; lựa chọn `q3_fusion`, `q3_spin` (lấp chỗ, K11) và thẻ `q4_supergiant` (đoạn đọc không còn nói). Bài 3 từ `pattern` (`465464b2-d7db-4f5c-870a-f150302086e1`, từ thường, nhẹ K14). Bài 2 và 4 không bỏ `id`. Khối mới `id:` trống: bài 1 `q3_wind`, `q3_magnet`, `q4_new`, từ `fuel`.

**`version` tăng:** bài 1 q3 (1 → 2), q4 (1 → 2), `open` (1 → 2); bài 2 w2 (1 → 2, bốn lựa chọn đổi). Mọi câu khác chỉ đổi chữ cùng nghĩa, giữ `version`. Bài 4: không đổi `version` nào.

**Ảnh mới → designer:** bốn hình giấy cắt, tất cả ở bài 1 (brief ngay trong bài): `q3_wind` (lá bay nghiêng), `q3_magnet` (nam châm móng ngựa hút đinh), `q4_new` (đám khí sáng có sao mới, khung dọc), thẻ từ `fuel` (xe máy ở cột bơm xăng). Bài 2, 3, 4 không ảnh mới. Ảnh bỏ khỏi bài: `q3_fusion`, `q3_spin`, `q4_supergiant`, thẻ từ `fusion`, `white_dwarf` (bài 1), thẻ từ `pattern` (bài 3; `read_p1` vẫn dùng ở đoạn một). `q4_blue`, `arrange_dwarf` giữ hình, đổi nhãn và `alt`. Bài 2 w2 mượn ảnh bài 1 (không vẽ mới).

**`[CẦN KIỂM]` mới (pm cộng vào `docs/cho-duy.md` mục 9):**
- Bài 1: so sánh bơm xe đạp (đoạn hai), dung nham (đoạn ba), xe ô tô hết nhiên liệu (đoạn bốn), xe tải chạy nhanh hết nhiên liệu (đoạn năm); "khí ở phần giữa hao dần, đơn giản hoá thành nhiên liệu của sao", sợ bé hiểu sao cháy như xăng.
- Bài 2: so sánh đèn (đoạn năm), và các so sánh đã ghi dưới từng đoạn trong bài.
- Bài 3: hàng đèn đường (đoạn ba), cây đèn (đoạn bốn); bỏ câu "đuôi con gấu" (không còn cần kiểm).
- Bài 4: đĩa ăn cơm (đoạn ba), hạt thóc trên cánh đồng (đoạn hai; cánh đồng chỉ có chừng hàng chục triệu hạt, ít hơn số sao, chỉ để hình dung), cái rừng nhìn ngang và nhìn lên (đoạn bốn), tấm rèm dày chắn sao (đoạn năm).
- `_topic.md`: không thêm `[CẦN KIỂM]`; `correction` của `stars_never_change` bỏ mốc "hàng triệu hay hàng tỉ năm", dòng `[CẦN KIỂM]` cũ giữ làm nguồn.

**Đã làm ở `_topic.md`:** `stars_never_change.correction` (EN + VI) bỏ con số; Lộ trình bài 1 ("lõi nhỏ và nóng", chuỗi q4 mới, bỏ `fusion`, `white_dwarf`); thẻ `betelgeuse` đổi `tag`; mục "Từ đã bỏ ở lô SK-130". Chơi và q5 của bài 2–4 không đổi dạng nên Lộ trình các bài này giữ. Không sửa phần bài 5–8.

→ content-editor B: bài 8 `open.sample` (khoảng dòng 626–627) và một `point` (khoảng dòng 631–632, "Stars: hot gas, shining by fusion") còn dùng "fusion", mà bài 1 đã bỏ từ này; ghi chú bài 8 còn gọi nó là "từ core bài 1 (ôn từ cũ)". Nhờ B kiểm lại (bài 8 dòng tự chấm nói đã bỏ "fusion"). Bài 5 chỉ còn từ khoá tìm ảnh "white dwarf" ở một brief (không phải chữ cho trẻ, không cần sửa). Bài 1 không còn từ nào bài 5–8 phải ôn.

→ designer: ngoài bốn ảnh mới ở trên, đo `SK102 fit` các đoạn sát trần ở bảng; `read_p3` bài 4 vẫn khớp chữ mới ("đĩa ăn cơm đang quay": đĩa nhìn từ trên là tròn, lõi sáng, nhánh xoắn). Bài 4 đoạn bốn chữ nay có "cái rừng" (chỉ lời, không cần ảnh).

→ ios-dev / dev: chữ đổi ở mọi bài 1–4 (đoạn đọc, ý chính, hint, explanation, nhãn thẻ q4 bài 1, lựa chọn q3 bài 1 và w2 bài 2); test khớp chữ cũ ("fusion", "white dwarf", "pattern", câu đoạn đọc) phải cập nhật. Bài 4 không đổi `id` nào, `terms` đoạn hai tới năm cần chạy lại; `validate --key-points` cần chạy để xác nhận câu đầu đoạn một, ba, bốn khớp ý chính (bài 4 đoạn hai có hai từ chung với ý hai nhưng đoạn ba có ba).

Điều chưa chắc: (1) K14 bài 4: đếm tay 3, máy trước lô 2 (có thể máy không đếm `disc`); (2) pairing bài 4 đoạn hai/ba (ghi trên); (3) chưa xác nhận `[CẦN KIỂM]` nguồn nào (đều "chưa mở"); (4) VI bài 3 đoạn hai ≈ 258 ký tự (sát trần 260).

### content-editor B (bài 5–8), 07/12, nháp AI chưa người duyệt

Mỗi bài có dòng `> SK-130 (07/12)`, `> Câu hỏi trục:`, dòng tự chấm K1–K16 dưới `## Ý chính`, `[CẦN KIỂM]` cho từng so sánh mới. Mọi số đếm tay; dev đối chiếu bằng `terms`, `validate --key-points`, SK-129.

| Bài | Bậc | Trượt trước → sau | K14 (từ) | Đoạn / từ EN | Dài nhất EN / VI (ký tự) |
| --- | --- | --- | --- | --- | --- |
| 05 thiên hà và vũ trụ | dựng lại | 15/16 → 0/16 | 4 (universe, elliptical, irregular, galaxy cluster) | 5 / 179 | 236 / 248 |
| 06 năm ánh sáng | dựng lại theo luật (5 nặng trượt), làm ở mức viết lại chữ vì giữ khung ảnh | 13/16 → 1/16 (K11 `years`) | 3 (light-year, instant, Betelgeuse) | 5 / 189 | 220 / 238 |
| 07 hành tinh quanh sao khác | viết lại chữ (K3, K5) | 8/16 → 1/16 (K11 `q4_daytime`) | 3 (exoplanet, transit, gas giant; "dim" là từ thường) | 5 / 194 | 220 / 247 |
| 08 vũ trụ bắt đầu thế nào | dựng lại | 10/16 → 0/16 | 3 (expand, dense, Big Bang) | 5 / 177 | 227 / 217 |

- **`id` bỏ:** không có. Lựa chọn (`#### option`) không mang `id:`; 05 q3 bỏ năm lựa chọn cũ (`q3_andromeda`, `q3_lmc`, `q3_orion`, `q3_ring`, `q3_sirius`) và thay bằng bốn lựa chọn mới (`q3_group`, `q3_universe`, `q3_milky`, `q3_small`, `id:` không có) vì đổi cả câu hỏi (K10, K11, và tên "Andromeda", "Magellanic" thành đáp án làm K14 vượt trần).
- **`version` tăng:** chỉ bài 05: q2 → 2 (hỏi "elliptical" bằng mô tả hình, đổi nhãn lựa chọn), q3 → 2 (hỏi "which hold many galaxies", hai đáp án đúng). Bài 06, 07, 08: không tăng (đáp án và lựa chọn giữ; chỉ đổi gợi ý, giải thích, `feedback`, câu mẫu).
- **Ảnh mới:** không cần. 05 gỡ ảnh `q3_lmc` (Đám Mây Ma-gien-lăng Lớn Paranal, ESO/P. Horálek CC BY 4.0; gỡ khỏi danh sách credit) và không còn trỏ tới ba ảnh mượn (`read_p1` bài 2, `read_p4` bài 1, `read_p5` bài 2); q3 mới dùng lại thẻ Chơi bài 4 và bài này. → designer: chỉ cần bỏ `q3_lmc` khỏi pack; 07 `read_p5` vẫn vẽ hành tinh đỏ rực ở giữa dù chữ không còn nhắc "scorching" (giữ ảnh, hiểu là "quá nóng"); 06 `read_p3` vẽ dải bốn khúc dù chữ không còn nói "bốn năm ánh sáng" (giữ, ảnh chỉ nói "xa").
- **Ảnh tác động ngoài phần mình:** `_topic.md` (đã sửa, xem dưới); bài khác mượn ảnh bài 5, 6, 7, 8 không đổi.
- **`_topic.md` đã sửa (chỉ phần bài 5–8, đọc lại ngay trước khi sửa):** `milky_way_is_universe` correction "billions" → "countless / vô số"; `exoplanets_like_earth` correction "Most … hot gas giants. Few" → "Many … huge gas giants. Only a few" (theo bài 7 viết lại). Không sửa Lộ trình.
- **Đề xuất → content-editor A (phần dùng chung):** (1) `_topic.md` dòng Mạch ý (line 110) còn "hàng tỉ thiên hà" (bài 5) và "xưa kia mọi thứ ở gần nhau" (bài 8): bài 5 giờ nói "vô số", bài 8 không còn mốc năm; nên đổi "hàng tỉ" → "vô số". (2) Nếu bài 1 bỏ "fusion", các bài khác ở 05–08 không còn dùng; 08 câu hỏi mở đã đổi sang "hot balls of gas / shine because very hot inside". (3) Câu hỏi lớn của chủ đề ("What are stars, and how big is the universe?") 08 trả lời bằng "stretching for a very long time"; nếu A đổi câu hỏi lớn, báo B.
- **Câu `[CẦN KIỂM]` mới (pm cộng vào `docs/cho-duy.md` mục 9):**
  - 05: ánh đèn thành phố xa (Tiên Nữ nhoè thành một vầng sáng); chong chóng và quả trứng (hình dạng thiên hà); mưa chảy về ao (trọng lực); làng và thành phố (nhóm, đám thiên hà).
  - 06: "bảy lần" (làm tròn xuống bảy lần rưỡi); "xa hơn nhiều so với đi bộ hay đi xe"; "ảnh cũ" cho ánh sáng sao; "trước cả khi các cụ của em ra đời" (Bê-tên-giơ, ít nhất khoảng năm trăm năm); "có thể sao đã nổ tung"; mốc "trước khi loài người hiện đại xuất hiện" (Tiên Nữ hai triệu rưỡi năm ánh sáng, loài người khoảng ba trăm nghìn năm).
  - 07: "con bọ bay ngang trước ngọn đèn" (mô hình transit); "from far away you could not spot it"; "Many are gas giants" thay "Most"; câu mở "Mặt Trời có các hành tinh quay quanh".
  - 08: xe buýt đông nghẹt (định nghĩa "đặc"); bát canh nóng (nguội dần); `fact` "Part of the water you drink is as old as the universe!" (đúng phần hiđrô, phần ôxi do sao tạo ra; nếu người duyệt không nhận, phải đưa lại "hydrogen" và K14 tăng); "it looks redder" (dịch chuyển đỏ); câu mẫu "shine because they are very hot inside".
- **Hai chỗ tôi chưa chắc (người duyệt hoặc tester xem):**
  1. Bài 06: bảng luật nói ≥ 5 tiêu chí nặng trượt là "dựng lại", nhưng ảnh giữ nguyên; tôi ghi bậc "dựng lại theo luật, làm ở mức viết lại chữ". Nếu pm muốn tuân luật nghiêm thì bài 06 phải xem lại cả khung ảnh (tôi không thấy cần).
  2. Bài 08 đoạn ba: tôi tính câu "So rewind time: everything packs closer together." là câu đỡ (bước suy ngược), câu "dense, like a crowded bus" là câu đỡ định nghĩa; ba câu sự kiện: young universe dense and hot, Big Bang, not a bang. Nếu máy hay người duyệt tính câu đầu là sự kiện thứ tư thì K15 vượt một câu.
- **Chỗ hẹp khi chạy `validate --key-points`:** mỗi ý chính chỉ chung đúng hai từ nội dung với câu đầu đoạn đã ghép ở bài 07 (cả ba ý) và bài 08 ý ba ("universe, cooled"); nếu báo `key_point_picture`, sửa câu đầu đoạn (thêm một từ), đừng đổi ý chính. Số ký tự đều đếm tay; bài 05 đoạn hai (VI 248) và bài 07 đoạn bốn (VI 247) sát mức chắc chắn 254, nhờ SK-129 đo lại.
- **Cờ cho tester:** `grep -i "fire"` khớp "firefly" ở bài 07 (con đom đóm, không nói về sao); cần grep theo ranh giới từ (`\bfire\b`). "núi lửa" không dùng ở 05–08.
- **Việc còn lại cho dev:** `ids` (nhưng không `id` mới ở 05–08 ngoài bốn lựa chọn q3 bài 05 không mang `id:`), `validate`, `validate --key-points`, `terms`, `tts` clip đổi (đoạn một đến năm cả 4 bài, ý chính, nhiều `hint` và `explanation_*`, câu hỏi mở, các `point`), `build`, `check-pack`; ios-dev kiểm test phụ thuộc chữ 05 q3 (năm lựa chọn → bốn, hai đáp án đúng).

### dev pha A (kiểm máy, 07/12; chưa TTS, chưa build; swap lúc bắt đầu 14,5 / 15 GB, free 0,8 GB)

**Lỗi `validate` đang chặn chủ đề (content-editor sửa trước TTS):**
1. `_topic.md:42` `/misconceptions/0/note` `[md_bad_value]`: "không viết [CẦN KIỂM] trong giá trị"; câu "…[CẦN KIỂM] trên giữ nguyên làm nguồn kiểm" trong `note` của `stars_never_change` chứa chuỗi cấm. Viết lại không kèm ngoặc vuông.
2. `03-chom-sao.md:749` `/vocab` `[schema]`: "cần ít nhất 4 từ (###), đang có 3". Bỏ `pattern` còn 3 từ; luật schema là tổng từ vựng ≥ 4 (TEMPLATE mới ghi core 3–5 nhưng tổng vẫn 4–8). Thêm 1 từ `tier: extra` (không in đậm, không hình mới bắt buộc) hoặc nâng một từ; chú ý K14 máy bài 03 đang 2.
Các bài khác trong chủ đề qua bước 1–2. Tôi chạy tiếp rubric/key-points/terms trên bản chép scratch (bài 03 thêm 1 từ extra giả, không đụng file thật).

**`ids`:** 1 id mới: bài 01 từ `fuel` (`e8dba1a5-cd03-4852-8270-3422b21f7581`, dòng 659). Lựa chọn/thẻ Chơi không có `id` nên `q3_wind`, `q3_magnet`, `q4_new` không cần.
**Dòng `-id:` (git diff):** đúng 3 id content-editor báo bỏ: `cf2407f3…` (fusion), `007e4403…` (white_dwarf), `465464b2…` (pattern). Không dòng `-id:` nào khác.

**`--key-points` (bản scratch): 0 `key_point_picture`.** Bảng ghép ý chính → ô Đọc (ý 1, 2, 3):
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| 01 | đoạn 2 | đoạn 3 | đoạn 4 |
| 02 | đoạn 1 | đoạn 3 | đoạn 5 |
| 03 | đoạn 1 | đoạn 3 | đoạn 4 |
| 04 | đoạn 1 | đoạn 3 | đoạn 4 |
| 05 | đoạn 2 | đoạn 3 | đoạn 5 |
| 06 | đoạn 1 | đoạn 3 | đoạn 4 |
| 07 | đoạn 1 | đoạn 3 | đoạn 5 |
| 08 | đoạn 1 | đoạn 3 | đoạn 4 |
(bài 02 ý 1 → đoạn 1 chỉ hơn 2 điểm so với 1; bài 05, 06 ý 3, 07, 08 ý 1 và 3, điểm 2 thôi: chạm ngưỡng thấp, mong ios-dev đối chiếu `KeyPointPicturesTests`.)

**`terms` (K14 máy, trần 4), trước (HEAD, SK-128) → sau:** 01: 5 → 3 (nebulas, red giant, supernova) · 02: 3 → 2 · 03: 3 → 2 · 04: 2 → 2 · 05: 4 → 4 (universe, elliptical, irregular, galaxy cluster; sát trần) · 06: 2 → 2 · 07: 3 → 3 · 08: 2 → 2. Không bài nào > 4.

**Cảnh báo `rubric_*` và `read_paragraph_chars` của chủ đề, trước (HEAD, trần cũ 300/280) → sau (trần mới 270/265):**
| mã | trước | sau |
| --- | --- | --- |
| `read_paragraph_chars` | 5 | 0 |
| `rubric_axis_question` | 8 | 0 |
| `rubric_lead_sentence` | 15 | 5 |
| `rubric_number_density` | 5 | 1 |
| `rubric_sentence_length` | 17 | 1 |
| `rubric_term_ceiling` | 1 | 0 |
Còn lại (nhẹ, content-editor cân nhắc): 02:152 `read_p2` mở bằng "Very hot things glow, like lava." (có từ in đậm); 04:141 câu 14 từ chưa có dòng `>` lý do; 04:149 `read_p2` 2 con số (hundreds, billions); 04:191 `read_p4` mở bằng "disc"; 05:188 `read_p4` "But is a dark patch of sky really empty?" (máy đọc là dạng định nghĩa, thực ra câu hỏi: có thể bỏ qua); 07:150 `read_p2` và 07:200 `read_p5` mở bằng "exoplanets".

**Grep chữ cho trẻ (`\bfire\b`, `\bburn`, lửa, cháy):** sạch. 13 dòng khớp, đều là `núi lửa` hoặc dòng `>`, trừ `_topic.md:215` (gạch đầu dòng luật thí nghiệm "không lửa, nến…", ghi chú nội bộ, không phải chữ cho trẻ).

**Ước lượng clip mới (không có dry-run `tts`; so chuỗi Spoken bản mới với HEAD cùng chủ đề, cận trên vì chưa tính chuẩn hoá và cache dùng chung):** EN ≈ 200, VI ≈ 198 (so tổng 956 EN / 945 VI chuỗi Spoken). Đếm theo nội dung cache `content/.audio/index.json` chưa có: 209 EN / 207 VI (chênh do chuỗi HEAD cũ cũng chưa có ở cache). VI cần chạy tự kiểm ASR, ước vài giờ trên máy hiện tại.

**SK-128/SK-129 bổ sung:** `paragraph_max_chars` đổi `{300,280}` → `{270,265}` (xem ticket SK-128).

### designer 07/12 (lô 1, hình): bốn hình mới bài 1, khung và file chọn ảnh bài 1–2, hai chỗ chữ đổi ảnh giữ

**Hình mới (giấy cắt style E, `design/illustrations/cac-vi-sao-va-vu-tru/bai1.mjs`, xuất `--repo`: SVG + JPEG).** `content/images/own/cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di.`
- `q3.q3_wind.jpg` (820×1024, khung tròn nền chàm như `q3_gravity`): lá giấy xanh nghiêng bay lên, bốn dải giấy xanh nhạt cong lượn quanh; không cỏ, không cây.
- `q3.q3_magnet.jpg` (820×1024, cùng khung): nam châm móng ngựa đỏ son, hai đầu bạc, ba chiếc đinh cách đầu bạc một khoảng ngắn, mũi hướng lên; không chữ N, S, không mũi tên.
- `q4.q4_new.jpg` (738×1024, ~0,72 : 1, cùng bộ q4): đám khí tím hồng loang, bốn ngôi sao nhỏ mới sáng (hai vàng nhạt, hai trắng, có quầng); khác `q4_cloud` (cột mây tối chưa có sao).
- `vocab.fuel.jpg` (1024×1024, nền kem): xe máy chàm, bình xăng vàng hoè, đứng cạnh cột bơm đỏ son, vòi bơm cắm vào bình; màn cột bơm chỉ có một giọt giấy kem, không số, không chữ, không logo, không người.

**Hình gỡ.** Xoá `…q3.q3_fusion`, `…q3.q3_spin`, `…q4.q4_supergiant` (JPEG ở `content/images/own/cac-vi-sao-va-vu-tru/` và SVG ở `design/illustrations/cac-vi-sao-va-vu-tru/svg/`; grep: không chủ đề nào trỏ, bỏ cả ba job khỏi `bai1.mjs`). Thẻ từ `fusion`, `white_dwarf` chỉ là `same_as` tới `read_p3`, `read_p4` (không có file riêng): bỏ khỏi file chọn ảnh, hai ảnh đoạn đọc còn nguyên.

**File chọn ảnh.** `content/images/scientist/cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di.json`: bỏ `q3.q3_fusion`, `q3.q3_spin`, `q4.q4_supergiant`, `vocab.fusion`, `vocab.white_dwarf`; thêm `q3.q3_wind`, `q3.q3_magnet`, `q4.q4_new`, `vocab.fuel` (`own`, `method: drawn`, `title` = `alt.en`). Máy đối chiếu khoá của md với file chọn ảnh (script ở scratchpad dùng `imageRefs`): **bài 1 thiếu 0, thừa 0**.

**Bài 2 `w2_dark`, `w2_same` (sửa nhỏ, ngoài brief "dùng lại").** Brief ghi "dùng lại `read_think_out` / `read_think_same`, cắt riêng bản cho khung lựa chọn", nhưng `same_as` không cắt riêng được từng chỗ dùng (crop đặt ở mục gốc) và hai hình gốc là 3:2 có cửa sổ tròn rộng ~0,88 chiều cao: cắt xuống 4:5 sẽ xén hai bên vòng tròn. Tôi vẽ **bản 4:5 riêng** (`thinkChoice` trong `bai1.mjs`, cùng cảnh, cùng khung tròn của q3, sao và vòng tối to 1,2 lần): `sao-co-nhieu-mau.w2.w2_dark.jpg`, `sao-co-nhieu-mau.w2.w2_same.jpg`. File chọn ảnh `sao-co-nhieu-mau.json`: `w2.w2_dwarf` → `w2.w2_dark`, `w2.w2_nebula` → `w2.w2_same` (cả hai `own`); `w2_giant` (`arrange_giant` 1:1) và `w2_supernova` (`q4_supernova` 0,72:1) giữ `same_as`, cả hai nằm gọn trong 4:5. Bài 2: **thiếu 0, thừa 0**. Dọn thêm `chom-sao.json`: bỏ `vocab.pattern` (từ đã bỏ ở bài 3, chỉ là `same_as`).

**Kiểm ảnh.** Vì `content/.images` là cache dùng chung và dev đang chạy pipeline, tôi chạy trên **bản chép ở scratchpad** (cache chép 490 MB, md và file chọn ảnh chép, `ids` + `images fetch` + `images check`; own/composed trỏ về repo). Cả chủ đề Scientist #2 (8 file chọn ảnh): `images fetch` 0 lỗi, 0 tải mới (6 hình vẽ mới xử lý); **`images check`: lệch khung 0 · `image_small` 0 · `image_reused` 0** (places_in_lesson 0, option_and_card 0, twice_in_run 0). Lượt kiểm cần hai chỗ đệm trong bản chép, **không phải sửa của tôi**, xem câu hỏi dưới.

**Hai chỗ chữ đổi, ảnh giữ.**
- Bài 7 `read_p5` (hành tinh đỏ rực ở giữa): **giữ**. Chữ nay là "A few are rocky, not too hot or cold for liquid water": hình đỏ rực là hành tinh đá "quá nóng", hình xanh là "vừa phải", hình sọc là hành tinh khí; ba hành tinh cùng cỡ nên bé so ba loại, không đọc thành "sao hoả nóng bỏng = có sự sống". Ảnh làm rõ "not too hot" chứ không mâu thuẫn chữ nào. Chỗ dùng lại ở q5 (hình câu hỏi, ẩn vì bốn lựa chọn có hình) không lộ đáp án thêm.
- Bài 6 `read_p3` (dải bốn khúc): **giữ**. Chữ không còn "bốn năm ánh sáng", nên bốn khúc không còn là con số nào đọc được; bé thấy một dải rất dài chia khúc bằng nhau, hợp "ta đo bằng năm ánh sáng" (mỗi khúc như một đơn vị). Bốn khúc cũng đúng với thực tế (~4,2), không gây hiểu sai. Không có số, không có chữ.

**Chưa chắc / đề xuất.**
- → content-editor (bài 2): `w2_dark`, `w2_same` trong md vẫn ghi "Dùng lại hình `read_think_out` / `read_think_same` ở bài …, cắt riêng bản". Hai hình nay là **hình vẽ riêng 4:5**: đổi `image.brief` thành "[hình vẽ] Bản 4:5 của hình `read_think_out` (`read_think_same`) ở bài 1, cùng khung tròn nền chàm của ba lựa chọn còn lại" và sửa dòng "Số chỗ dùng" cho khớp (`read_think_out`, `read_think_same` còn một chỗ ở bài 1; hai hình mới mỗi hình một chỗ). `alt` giữ nguyên, khớp hình.
- → content-editor (bài 1): dòng "Hình vẽ mới: hai mươi lăm" ở Ghi chú cho hoạ sĩ đã đúng (gồm `fuel`); thêm một dòng nói bài 2 có hai hình vẽ 4:5 mới nếu muốn đếm đủ.
- → pm / dev: trong lúc kiểm, `validate` bản chép dừng ở hai chỗ **không thuộc lô hình**: (1) `content/scientist/cac-vi-sao-va-vu-tru/_topic.md:42` `misconceptions/0/note` có `[CẦN KIỂM]` trong giá trị (`md_bad_value`: phải đổi thành dòng `> [CẦN KIỂM] …`); (2) `03-chom-sao.md` `/vocab` báo "cần ít nhất 4 từ, đang có 3" (nay SK-130 bài 3 có ba từ core). Cả hai chặn `images check` của cả chủ đề (md "chưa hợp lệ"); tôi đệm tạm ở bản chép (xoá `[CẦN KIỂM]`, thêm một từ giả), không sửa repo. Bài 5 (`thien-ha-va-vu-tru`): md đang trỏ khoá `q3.q3_group`, `q3.q3_universe`, `q3.q3_milky`, `q3.q3_small` mà file chọn ảnh còn `q3_andromeda`, `q3_lmc`, `q3_orion`, `q3_ring`, `q3_sirius` → lô sau, khi bốn lựa chọn q3 bài 5 chốt, designer cập nhật hình và file chọn ảnh (chưa làm, không phải lô 1).
- → dev: trước khi `build`, chạy `images fetch` cho `content/images/scientist/cac-vi-sao-va-vu-tru` (sáu hình vẽ mới chưa vào `content/.images`: `q3_wind`, `q3_magnet`, `q4_new`, `vocab.fuel`, `sao-co-nhieu-mau.w2_dark`, `w2_same`); tôi không ghi vào cache chung. Clip VI/EN của hình không liên quan; hình mới không đổi `image_small` (cạnh dài ≥ 738).
- Chưa tự xem trên máy: hình qua simulator (không boot). Đã xem từng JPEG sau xuất; vòi bơm ở `fuel` nhỏ, đọc được ở cỡ thẻ từ (còn xem lại ở cỡ thật nếu tester thấy rối).

### content-editor vòng 2 (07/12, nháp AI, chưa người duyệt)

- `_topic.md:42`: bỏ chuỗi `[CẦN KIỂM]` khỏi `note` của `stars_never_change` (dòng `>` nguồn dòng 41 giữ). Dòng 110: "hàng tỉ thiên hà" thành "vô số thiên hà". Dòng 237: ghi lại "bài 8 không còn fusion trong chữ cho trẻ"; bài 3 `pattern` khôi phục.
- `03-chom-sao.md`: khôi phục từ `pattern` `id: 465464b2-d7db-4f5c-870a-f150302086e1`, `tier: extra`, dùng lại ảnh `read_p1` (bảy sao hình cái muôi; alt EN/VI theo ảnh); ví dụ EN/VI viết lại vì không còn bản HEAD để chép. Không in đậm, không tính K14; sửa bảng "Số chỗ dùng" (`read_p1` 3 chỗ) và dòng tự chấm. → designer: thêm lại mục `vocab.pattern` (`same_as read_p1`) vào `chom-sao.json`.
- `02-sao-co-nhieu-mau.md`: `w2_dark`, `w2_same` brief thành `[hình vẽ]` giấy cắt 4:5 riêng; sửa ghi chú trước các lựa chọn, bảng liệt kê ảnh mượn và đếm hình vẽ mới (25 thành 27). Thêm dòng `>` đoạn hai (từ `lava` thường, không tính K14).
- `04-dai-ngan-ha.md`: câu đầu đoạn một rút 14 thành 12 từ ("Far from city lights, a misty band stretches across the night sky."; bỏ "of light"); VI không đổi. Ghép ý chính một giữ misty + band. Thêm dòng `>` cho đoạn hai (một con số) và đoạn bốn (disc đã tả ở đoạn ba).
- `07-hanh-tinh-quanh-sao-khac.md`, `05-thien-ha-va-vu-tru.md`: thêm dòng `>` lý do cho `read_p2`, `read_p5` (exoplanets đã tả ở đoạn một) và `read_p4` bài 5 (câu hỏi dẫn).
- Không đổi `id`, `version`. Câu đầu đoạn đổi: chỉ bài 4 `read_p1`; dev chạy lại `--key-points` bài 4 (và `tts` EN cho câu này). Chưa chắc: ví dụ EN/VI của `pattern` là bản mới, không phải bản HEAD; nếu cần giữ clip TTS cũ, dev báo để pm đối chiếu cache âm thanh.

### designer vòng 2 (07/12): q3 bài 5, `pattern` bài 3

- `thien-ha-va-vu-tru.json`: bỏ năm khoá `q3.q3_andromeda`, `q3_lmc`, `q3_orion`, `q3_ring`, `q3_sirius`; thêm `q3.q3_group` (`same_as arrange.arrange_group`), `q3.q3_universe` (`arrange.arrange_universe`), `q3.q3_milky` (`same_as arrange_galaxy`, `lesson cac-vi-sao-va-vu-tru/dai-ngan-ha`; đó cũng là hình thẻ Chơi `arrange_milky`), `q3.q3_small` (`arrange.arrange_small`). Khoá `q3` (hình câu hỏi, app ẩn) đổi từ `arrange.arrange_group` sang `learn.read.read_p3` cho khớp brief mới (Bộ Năm Stephan); trước đó nó trùng `q3_group`. Không có file ảnh riêng nào của q3 để xoá (năm ảnh cũ là ảnh thật mượn, `q3_lmc` là mục duy nhất có nguồn; gỡ cùng mục nên credit ESO/P. Horálek CC BY 4.0 tự rớt khỏi gói; `q3_andromeda`, `q3_orion`, `q3_ring`, `q3_sirius` chỉ là `same_as`). Không vẽ hình mới.
- Khung: bốn thẻ Chơi đều 1024×1024, ô lựa chọn q3 là 4:5. Tôi cắt thử giữa 820×1024 và xem từng hình: `arrange_group`, `arrange_milky` (`arrange_galaxy`), `arrange_small` giữ trọn vật; `arrange_universe` bị xén hai mép vòng tròn tối nhưng cả mạng thiên hà vẫn còn nguyên và đọc được. `images check` không báo lệch khung, nên `same_as` đủ, không vẽ bản 4:5 riêng như `w2_dark`/`w2_same`. Nếu content-editor muốn vòng tròn trọn thì nói, tôi vẽ bản 4:5 (một hình).
- Luật một ảnh hiện một lượt (luật 11): lựa chọn q3 trùng hình thẻ Chơi cùng bài nhưng thẻ Chơi không thuộc "Khởi động + Quiz" nên không tính `twice_in_run`; luật 7 (`option_and_card`) và luật 3 chỗ (`places_in_lesson`) cũng không báo (arrange_group ba chỗ: thẻ, q3_group, và không còn q3 câu hỏi). Không cần sửa.
- `chom-sao.json`: thêm lại `vocab.pattern` (`same_as learn.read.read_p1`), đúng chỗ và đúng nội dung như HEAD (diff với HEAD ở mục này bằng 0).
- `images fetch` Scientist #2: 8 file chọn ảnh · 50 ảnh khác nhau · 0 tải mới · 0 lỗi (6 hình tự vẽ xử lý mới: các hình bài 1, 2 vòng trước). `images check`: lệch khung 0 · `image_small` 0 · `image_reused` 0. `validate` chủ đề: 0 lỗi, không cảnh báo nào về ảnh (không `image_missing`, không khoá lạ).
- Chưa chắc: `image_reused` 0 là con số của cả chủ đề, tôi không có số HEAD để so (HEAD chưa có q3 mới); không tăng so với trạng thái trước khi sửa vì tôi chỉ bỏ chỗ dùng.

### dev pha B (07/12; TTS, build, check-pack; swap lúc bắt đầu 14,25 / 15 GB, free 1,1 GB (cuối lượt 13,2 / 14 GB, free 1,1 GB); chạy tuần tự, không song song)

**Bước 2-3 (kiểm lại):** `ids` 0 id mới (không còn `id:` trống). `validate` toàn kho: **0 lỗi** (273 file, 1396 cảnh báo). `validate content/scientist/cac-vi-sao-va-vu-tru --min-app-version 0.4.0`: 0 lỗi, 35 cảnh báo; `--key-points`: **0 `key_point_picture`**. `terms`: bài 01..08 = 3, 2, 3, 2, 4, 2, 3, 2 (trần 4, 0 bài vượt; bài 03 tính `pattern` là 3: constellation, glare, pattern).
Cảnh báo cuối (mã: trước HEAD trần 300/280 → sau): `read_paragraph_chars` 5 → 0 · `rubric_axis_question` 8 → 0 · `rubric_term_ceiling` 1 → 0 · `rubric_sentence_length` 17 → 0 (đo cùng điều kiện `--min-app-version 0.4.0`; bản pha A là 1, nay 0 sau vòng 2) · `rubric_lead_sentence` 15 → 5 · `rubric_number_density` 5 → 1. Còn lại không thuộc rubric: `arrange_label_long` 18, `md_needs_check` 9, `play_message_long` 1, `age_words_en` 1. (Các con số "trước" lấy từ pha A, không chạy lại HEAD.)
Bảng ghép ý chính cuối cùng (ý 1, 2, 3 → ô Đọc; điểm ô thắng, dòng sát ngưỡng đánh dấu *): 
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| 01 | đoạn 2 (5) | đoạn 3 (3) | đoạn 4 (3) |
| 02 | đoạn 1 (2)* | đoạn 3 (3) | đoạn 5 (3) |
| 03 | đoạn 1 (3) | đoạn 3 (4) | đoạn 4 (3) |
| 04 | đoạn 1 (2)* | đoạn 3 (3) | đoạn 4 (3) |
| 05 | đoạn 2 (2)* | đoạn 3 (2)* | đoạn 5 (2)* |
| 06 | đoạn 1 (3) | đoạn 3 (4) | đoạn 4 (2)* |
| 07 | đoạn 1 (2)* | đoạn 3 (2)* | đoạn 5 (2)* |
| 08 | đoạn 1 (2)* | đoạn 3 (3) | đoạn 4 (2)* |
Bài 04 ý 1 đổi câu đầu đoạn một ở vòng 2 mà vẫn ghép đoạn 1 (điểm 2, đoạn 2 và 5 điểm 1, 0, 1: thắng rõ). Bài 05 ý 2 điểm [0,1,2,0,1] đoạn 3 hơn 1 điểm: ios-dev đối chiếu `KeyPointPicturesTests`.

**Bước 4 (TTS, cache giữ clip cũ, `--no-review`, VI có tự kiểm ASR, `--max-variants` mặc định 4):**
- EN: **199 clip mới** (956 khác nhau, dùng lại 757), 5 phút 21 s.
- VI: **198 clip mới** (947 khác nhau, dùng lại 749), 91 phút 51 s (tự kiểm 84 phút 45 s). Tự kiểm: bị đánh dấu lần đầu 95, đổi seed được 33, **còn đánh dấu 67 trong cả chủ đề; trong 198 clip mới: 19 còn cờ (17 `asr` sai chữ hoặc thanh, 2 `long_pause`)**; 48 cờ còn lại thuộc clip cũ dùng lại (đã có từ các lô trước). Cảnh báo `loanword` 21 (vd chữ "W" bài 3 thí nghiệm). Báo cáo (ngoài git): `content/.audio/report-cac-vi-sao-va-vu-tru-01_02_03_04_05_06_07_08-vi.json` (EN: `…-01_02_03_04_05_06_07_08.json`); mỗi clip có `status`, `check.flags`, `check.heard`. Không ai nghe tay: người nghe nên ưu tiên 19 clip cờ mới (lọc `status != reused` và `check.flags` khác rỗng).
- `ids` hay chữ bài không bị sửa; `content/` không đổi bởi lượt này ngoài `tools/content-cli/data/non-concept-words-en.txt` (xem SK-128).

**Bước 5-6 (build, check-pack):** `version` chủ đề `cac-vi-sao-va-vu-tru`: `d54866425c7c` → **`03a59e1a943d`** (8 bài, pack.json 634,7 KB, `min_app_version` 0.4.0). Xem mục kết quả chung ở SK-131 (cùng một lượt build). Chưa chắc: ASR đã đánh dấu 17 clip `asr` mới là "máy nghe khác chữ", chưa xem từng dòng `heard`, chưa nghe tay.

### ios-dev 07/12 (test theo gói `2e2a56aee253` / tách `87ba87c869d2`; chung cho SK-130 và SK-131)

Không sửa code app, không sửa `content/`, `tools/`; không đụng 4 file đang sửa dở chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`). Không chạy test trên simulator, không boot máy.

**1. `KeyPointPicturesTests` (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`).** Chạy `keyPointPictures` của `reference-engine.mjs` trên cả 228 bài đang hiện của gói phẳng (đường của app: ô Học, không có thì câu đầu từng đoạn đọc): 175 bài lệch 1, 2, 3, so với bảng Swift sau sửa **0 dòng khác**. Đổi **2 giá trị**: `sao-sinh-ra-va-chet-di` [2, 3, 5] → **[2, 3, 4]** (ý 3 "fuel runs low" nay ghép đoạn 4 "A car stops when its fuel runs low"; đoạn 5 là siêu tân tinh), `dai-ngan-ha` [2, 3, 4] → **[1, 3, 4]** (ý 1 "misty band" ghép đoạn 1). Sáu dòng Scientist #2 còn lại giữ số, cả 8 dòng dời xuống một khối chú thích SK-130/SK-131 cuối bảng (ghi từ chung của từng ô sát ngưỡng). Số dòng bảng giữ 175 = số bài lệch, nên `moved == table.count` vẫn đúng. Khớp bảng "dev pha B" từng ô.
- Ô sát ngưỡng (* của dev), đã đọc câu đầu đoạn: bài 02 ý 1 {star, white}; 04 ý 1 {misty, band}; 05 ý 1 {galaxy, shape}, ý 2 {gravity, pull} (điểm [0, 1, 2, 0, 1]: đoạn 3 thắng 1 điểm, đúng như dev ghi), ý 3 {countless, galaxy}; 06 ý 3 {look, star}; 07 ý 1 {planet, sun}, ý 2 {cross, front}, ý 3 {exoplanet, earth}; 08 ý 1 {galaxy, moving}, ý 3 {universe, cooled}. Không ô nào ghép sai nghĩa; mất một từ chung là ý đó rơi về đoạn cùng số thứ tự (→ content-editor: sửa câu đầu đoạn sau này thì chạy lại `validate --key-points`).
- Discoverer #1 (SK-131): `dat-va-nuoc-tren-trai-dat` và `cac-chau-luc-va-dai-duong` giữ [1, 3, 2]; bài 3, 4, 5 giữ 1, 2, 3 (không vào bảng). Không đổi dòng nào.

**2. Grep các test khác.** Không test nào ghi cứng key, nhãn, chữ, số lựa chọn, `content_version` hay sha của hai chủ đề (grep `q2_cloud`, `q2_ball`, `q2_ash`, `q2_water`, `q3_fusion`, `q3_spin`, `q4_supergiant`, `q4_new`, "White dwarf", "fusion", `layer`/`melt`/`erupt`/`crater`/`ash`/`extinct`, sáu mã version cũ/mới: 0 kết quả). Các test chạm hai chủ đề đều đọc dữ liệu từ gói: `SK103ScientistTopic2UITests`, `LessonFixture` (bài mẫu Discoverer #1 bài 1: `LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `SK112*`, `SyncUITests`, `OnboardingUITests`), `SK047FlowUITests`, `SK054ChoiceVoiceOverUITests`, `SK117DiscovererPlayUITests` (bài 3, 5), `SK124DownloadUITests` (`new-earth-surface` đóng sẵn), `BundledContentTests` (so bundle ↔ `pack-split/remote` ↔ `pack`, 5 bài, tên bài VI), `ContentPackTests` (tên chủ đề, tên bài 1 EN, Scientist #2 = 8 bài), `PackVoiceTests` (clip VI bài mẫu). Đối chiếu với gói: cấu trúc bài 1 Discoverer giữ (w1 single 3, w2 tf; q1 single, q2 bank, q3 multi, q4–q5 single, q6 tf), tên chủ đề/bài không đổi, Scientist #2 vẫn 8 bài, bài 3 vẫn có thí nghiệm, bài 8 vẫn `row`. **Không sửa dữ liệu mong đợi nào ngoài `KeyPointPicturesTests`.**

**3. Test thêm (chỉ test, không đổi ý kiểm của test cũ).**
- `SK103ScientistTopic2UITests.testLesson1ToReward`: bài 1 (q3 lựa chọn mới, q4 `order_sequence` có `q4_new`, bảng `row` có thẻ đổi nhãn) Khởi động → Thưởng, qua `PackPlay.scientistToReward` (Đọc bật VI, Chơi, quiz đúng, câu hỏi mở, Tổng kết).
- `SK103ScientistTopic2UITests.testLesson5TwoRightChoicesToReward`: bài 5, kiểm câu `multi_choice` có 4 lựa chọn, 2 đúng (ý content-editor B), rồi tới Thưởng.
- `SK103ScientistTopic2UITests.testEveryParagraphWithVIFits` (mục 3 của việc, SK-129): mọi đoạn của mọi bài, bật VI, mỗi đoạn một dòng `SK102 fit (window …) <chủ đề> lesson n paragraph p (EN a / VI b chars) + VI: card …, subtitle bottom …, bottom row top …, gap x.x pt` (in ra log và đính kèm), cuối cùng một bảng tóm tắt xếp từ chặt nhất (đính kèm `sk130-fit-summary`); ảnh chụp chỉ khi gap < 12 pt; **đỏ** nếu đoạn nào phải cuộn ở cỡ chữ mặc định (cùng ba điều kiện của `testLesson4Paragraph5WithVIFits`: thẻ bắt đầu trong màn, VI và thẻ kết thúc trên hàng nút). Thu hẹp được qua môi trường runner: `TEST_RUNNER_SK_FIT_LESSONS=1,3`, `TEST_RUNNER_SK_FIT_TOPIC=<khoá syllabus>` (mặc định chủ đề này, mọi bài; không cần đặt gì). Helper chung `PackPlay.readFit` (+ `Pack.Lesson.paragraphTexts`) ở `SK102ScientistTopic1UITests.swift`; test SK102 cũ giữ nguyên.
- `SK117DiscovererPlayUITests.testEarthLesson3StackToReward` (Discoverer #1 bài 3, `stack`) và `testEarthLesson4BasketsToReward` (bài 4, hai giỏ, q2 thẻ `q2_water`, q4 `multi_choice`), Khởi động → Thưởng.

**Dự đoán fit trước lượt simulator** (mô hình của designer SK-129: Be Vietnam Pro trong Chrome headless, cột EN 263 pt 17/26,35, VI 321 pt 14/20,3, ngân sách 363 pt; chạy trên chữ của gói, không phải số đếm tay): 5 đoạn ra **9 + 6 dòng = 359 pt, dư 4 pt** (trong sai số ±2 pt cộng chênh Chrome/TextKit): **bài 1 đoạn 2** (EN 254 / VI 253), **bài 2 đoạn 3** (253 / 243), **bài 3 đoạn 1** (249 / 238), **bài 3 đoạn 2** (249 / 257), **bài 3 đoạn 3** (247 / 249). 35 đoạn còn lại dư ≥ 30 pt. Hai đoạn vượt trần soạn VI 260 theo đếm máy mà vẫn dư 30 pt vì EN ngắn (8 dòng): **bài 3 đoạn 5 VI 261** (content-editor A đếm tay ≈ 255) và **bài 6 đoạn 5 VI 264** (→ content-editor/pm: số đếm tay lệch máy; không chặn nếu log simulator xanh). Nếu một trong 5 đoạn trên ra 10 dòng EN trên máy thì tràn ≈ 22 pt: rút EN đoạn đó ≤ 241 ký tự.

**4. Build.** `sysctl vm.swapusage` trước build: free 1 635 MB (lúc bắt đầu 1 707 MB; sau build 1 050 MB). `cd apps/ios && xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData` → **`** TEST BUILD SUCCEEDED **`**, exit 0 (21:39:06–21:40:08). Bước nhúng gói: "Content pack embedded from …/content/.build/pack-split/bundle (6604 files)"; `ScienceKids.app/pack` có `content_version` **`87ba87c869d2`**, `be-mat-trai-dat` `e92d2aeb600e`. Không lỗi, không cảnh báo mới ở các file test đã sửa. Simulator không boot.

**5. Lệnh cho tester (một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không iPhone 16 Pro).**
1. `sysctl vm.swapusage` (free < 0,5 GB thì hoãn). Không chạy `content-cli build`/`tts` trong lượt. Gói hay code đổi sau 21:40 07/12 thì chạy lại lệnh build ở mục 4 trước.
2. `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì bấm VOLUME_DOWN 20 lần. Tắt tiếng SK-113: UI test tự bật qua `SKApp.make()`; mở app tay thì thêm `-SKMuteAudio YES`.
3. (Tuỳ chọn, chỉ cho `SK124DownloadUITests/testDownloadThenOpen`; không có thì ca này skip, ba ca kia vẫn chạy): `cd content/.build/r2-dryrun && python3 -m http.server 8765` ở cửa sổ khác, rồi đặt `TEST_RUNNER_SK124_SERVER=http://localhost:8765` trước lệnh dưới. Các test còn lại **không cần server** (UI test đọc `pack-split/remote` qua `SK_CONTENT_PACK`).
4. Từ `apps/ios`:
```
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk130-131.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsUITests/SK103ScientistTopic2UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEarthLesson3StackToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEarthLesson4BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch4LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/LessonUITests/testGoldenPathAllRight \
  -only-testing:ScienceKidsUITests/LessonUITests/testCloseButtonKeepsTheAttempt \
  -only-testing:ScienceKidsUITests/SK054ChoiceVoiceOverUITests/testDiscovererQuestionPictureHidden \
  -only-testing:ScienceKidsUITests/SK124DownloadUITests \
  2>&1 | tee build/sk130-131.log
```
   `SK103ScientistTopic2UITests` cả lớp = bản đồ 8 bài, bài 3 (thí nghiệm), bài 8, **bài 1 chơi trọn**, bài 5, **đo fit** (đo fit dài nhất, ~8 lần mở app). `testCloseButtonKeepsTheAttempt` dùng thẻ sai đầu tiên của q2 bài mẫu (bank đổi `q2_cloud` → `q2_ball`). Bài Discoverer #1 chơi trọn: bài 3 và bài 4.
5. **Đo fit:** `grep "SK102 fit" build/sk130-131.log` (hoặc `xcrun xcresulttool export attachments` lấy `sk130-fit-summary`). Đạt khi mọi dòng `gap` ≥ 0 (không dòng nào có "DOES NOT FIT"); ghi 5 dòng chặt nhất vào Thảo luận, so với dự đoán trên (dư ≈ 4 pt ở 5 đoạn). Đỏ ở đây là lỗi nội dung (→ content-editor rút đoạn), không phải lỗi test.
6. **Nợ SK-132** (chạy kèm trong lệnh trên, chỉ ghi nguyên nhân thật vào SK-132, không chặn lô): `PlayPackTests` (2 đỏ), `WordFitLayoutTests` (1), `LessonCoversTests.builtPackMatchesTheDesignerScript`. Gợi ý để xác nhận, chưa kiểm trên máy: gói hiện không còn bài nào thiếu `play` (Explorer 64, Discoverer 97, Scientist 67 bài đang hiện, 0 bài không `play`), nên `everyLessonHasBasketsOrNoPlay` (`withoutPlay > 0`) và `discovererLessonGoesFromLearnToQuiz` (`#require` một bài Discoverer không `play`) đỏ từ khi SK-117 đưa Chơi vào mọi bài, không phải SK-124; Discoverer nay có 100 câu `fill_blank_bank` (test ghim 99 × 2 = 198); số này bằng HEAD (113 khối trong md Discoverer cả trước và sau lô), không do SK-131. `LessonCoversTests`: prefix sha ảnh bìa trước SK-120 (WebP).
7. Xong: `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`); tắt server 8765 nếu mở.

**Chưa chắc.** (1) Bốn test mới và `readFit` chưa chạy lần nào (chỉ build). (2) `-only-testing` cho Swift Testing để ở mức suite (`LessonPlayerTests/KeyPointPicturesTests`…), như các lượt trước. (3) Thư mục `build/DerivedData/Build/Products` còn `ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun` cũ (06/12) bên cạnh bản arm64 mới (07/12 21:40); lệnh `-scheme` + `-destination id` dùng bản vừa build, nếu nghi thì thêm `-xctestrun build/DerivedData/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun` thay `-scheme`/`-project`. (4) Build có kèm 4 file sửa dở của Duy (cách bay của thẻ vào giỏ); `testEarthLesson4BasketsToReward`, `LessonUITests` kéo thẻ vào giỏ nên chạy qua code đó: nếu đỏ ở bước giỏ, xem có phải do phần sửa dở không trước khi quy cho nội dung. (5) Dự đoán fit là mô hình Chrome, không phải TextKit; log simulator mới là số chốt.

### tester 07/12 (kiểm lô 1 Scientist #2; không commit lẫn file Duy)
- **Chấm lại theo rubric mục 6** (bài 01 và bài 05; cả hai **Đạt K1–K16, không trượt tiêu chí nặng**):
  - Bài 01: K1 đạt (câu đầu 5 đoạn: sao đêm nào cũng như cũ · First, gravity pulls… · Lava shines because it is very hot · A car stops when its fuel runs low · But a big truck…; không thuật ngữ mới), K3 đạt (nebula, fuel, red giant, supernova đều đứng sau câu tả; 01:151, 162, 197, 207), K4 đạt (bơm xe đạp, dung nham, ô tô, xe tải; "hạt khí ghép lại" có dòng lối thoát ở 01:171), K5 đạt (câu hỏi trục 01:126; `Do they stay the same forever?` 01:143; từ nối First, But, So, Later), K8 đạt (ba ý EN 10·11·10 từ, không thuật ngữ), K10 đạt (q1 đoạn 2; q2 đoạn 3; q3 đoạn 2; q4, q5 đoạn 5; q6 đoạn 1, 4, 5), K11 đạt (q3 đổi lựa chọn lấp chỗ `q3_spin` thành gió, nam châm), K13 đạt, K14 = 3 (máy và tay), K15 đạt, K16 đạt (không số). Góp ý nhẹ: K2 đoạn 5 (01:207) dồn ba ý (sao lớn tàn sớm, siêu tân tinh, khí thành sao mới); K12 q3 hint "Think about why a ball falls" (01:q3) gần như chỉ ra "gravity".
  - Bài 05: K1 đạt (05:139 On a dark night…, 05:148 Do all galaxies have the same shape?, 05:157 Rain runs into a pond…, 05:188, 05:199), K3 đạt (elliptical, irregular, clusters, universe sau câu tả), K4 đạt (đèn thành phố, chong chóng, quả trứng, ao, làng/thành phố, hạt cát ở `fact`), K5 đạt, K8 đạt, K10 đạt (q2 đoạn 2, q3 đoạn 3 và 5, q4 đoạn 4, q5 đoạn 4–5, q6 đoạn 1), K14 = 4 (sát trần; máy 4). Góp ý nhẹ: K11 q1 (def→tên) và q2 (tên→mô tả) cùng hỏi kiểu định nghĩa; K2 đoạn 5 (05:199) hai ý (số thiên hà; đặt tên vũ trụ); K16 "thousands" ở đoạn 4 chỉ có mốc ở `fact` hạt cát.
- **id/version:** `git diff -U0 | grep '^[-+]id:'` trong hai chủ đề: Scientist chỉ bỏ `cf2407f3…` (fusion), `007e4403…` (white_dwarf), `465464b2…` (pattern; **cùng id** được thêm lại dưới tier extra, không đổi giá trị), thêm `e8dba1a5…` (fuel). Không id cũ nào đổi giá trị. `version` 1 → 2 đúng chỗ: bài 01 q3, q4, open; 02 w2; 05 q2, q3 (và không câu nào khác).
- **Grep** `\bfire\b|\bburn|lửa|cháy|đốt` ở chữ cho trẻ (không tính dòng `>` và "núi lửa"): 0 dòng; chỉ còn `_topic.md:215` (ghi chú luật thí nghiệm).
- **Ảnh:** xem 6 hình mới (q3_magnet, q3_wind, q4_new, vocab.fuel, w2_dark, w2_same): giấy cắt style E, không chữ, đúng tiêu đề/brief (nam châm hút ba cái đinh; lá bị gió thổi; sao mới trong đám khí; xe máy ở trạm nhiên liệu; vòng tròn tối; sao vàng sáng như cũ), khung tròn nền chàm khớp các lựa chọn khác. `content/images/scientist/...json` ghi `own/drawn`, không ảnh ngoài mới ở lô này.
- **Máy:** `validate` chủ đề 0 lỗi (62 cảnh báo; `rubric_lead_sentence` 5 và `rubric_number_density` 1 đã được pm miễn; `rubric_axis_question` 0); `validate --key-points` 0 `key_point_picture`; `terms` K14 3·2·3·2·4·2·3·2; 8/8 bài có dòng tự chấm và câu hỏi trục.
- **Simulator** (iPhone 16 một lượt, gói `2e2a56aee253`): `SK103ScientistTopic2UITests` 6/6 pass (kể cả `testLesson1ToReward`, `testLesson5TwoRightChoicesToReward`, `testEveryParagraphWithVIFits` 292 s); `KeyPointPicturesTests`, `PackVoiceTests`, `ArrangeFitTests`, `ContentPackTests`, `BundledContentTests` pass. **Đo fit: 40 đoạn, mọi `gap` ≥ 30,3 pt (nhỏ nhất 30,3 pt ở bài 3 đoạn 1–5 và bài 6 đoạn 5; 40,7 pt ở bài 1 đoạn 2–3…), không dòng "DOES NOT FIT"**; mô hình designer dự đoán dư 4 pt, máy thật dư nhiều hơn. Hai đoạn VI vượt trần soạn 260 theo máy (bài 3 đoạn 5 VI 261, bài 6 đoạn 5 VI 264) vẫn dư 30,3 pt.
- Không kiểm: nghe clip, chuyên môn `[CẦN KIỂM]`, `tts`/`build`/`check-pack` (dev đã chạy, tester không chạy lại), nguồn pm cộng vào `docs/cho-duy.md`.
- Kết luận: **ĐẠT**, commit theo lô.
