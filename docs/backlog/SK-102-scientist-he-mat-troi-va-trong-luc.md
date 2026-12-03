# SK-102 · Scientist #1 *Hệ Mặt Trời và trọng lực*: 7 bài còn lại

Trạng thái: done `2180eec` (pm 03/12; còn nghe VI, `[CẦN KIỂM]` ở cho-duy) · Ngày: 2026-12-02 · Phụ trách: content-editor (chữ) → designer (hình) → dev (ids, validate, images, tts, build) → tester · Tester: tester
Nguồn: `syllabus.md` mục 5 (Scientist #1); `content/scientist/he-mat-troi-va-trong-luc/_topic.md` (danh sách 8 bài, lộ trình, lệch Oak); `content/TEMPLATE.md` phần Scientist; SK-101 (format, hợp đồng markdown, D1–D7, luật an toàn đồ dùng); bài mẫu `04-vi-sao-co-mua.md`; `syllabus-progression.md` (DOK, ngưỡng); chính sách hình (CC0/PD/CC BY, không AI; hình vẽ giấy cắt của designer được).

## Mục tiêu
Bé 9–11 học trọn chủ đề Scientist đầu tiên (8 bài) trên iPhone và iPad: mỗi bài có Đọc, Chơi, Quiz 6 câu + câu hỏi mở, một số bài có thí nghiệm tại nhà, đủ hình và clip EN + VI.

## Phạm vi
- content-editor: soạn bài 1, 2, 3, 5, 6, 7, 8 theo bảng ở `_topic.md` mục "Danh sách bài" và TEMPLATE Scientist; thêm khối `## Lộ trình` cho từng bài; misconception mới vào `_topic.md`; sửa nợ bài 4 (đoạn 5 bật VI thiếu ~21 pt trên iPhone 16: rút chữ đoạn 5 cả EN và VI).
- designer: hình cho 7 bài (đoạn đọc, Dừng lại nghĩ, Chơi, thí nghiệm, quiz, câu mở) theo `image-slots`; ảnh thật CC0/PD/CC BY trước (ảnh NASA là PD), vẽ giấy cắt style E khi không có ảnh hợp lệ hoặc là sơ đồ.
- dev: `ids`, `validate`, `images`, `tts --no-review` EN + VI, `build` gói; `min_app_version` theo chủ đề nếu đã làm được (nợ SK-101), không thì giữ 0.4.0 cho gói nhúng.
- tester: `validate`, `check-pack`, rà nội dung theo luật nhóm tuổi (mẫu), app mở và chơi trọn trên iPhone 16 (bộ thu hẹp).

## Ngoài phạm vi
Các chủ đề Scientist khác (SK-103 trở đi); publish gói lên server; nghe clip VI bằng người, chuyên môn đọc `[CẦN KIỂM]` (ghi `cho-duy.md`).

## Tiêu chí nghiệm thu
- [x] 8/8 file bài có trong `content/scientist/he-mat-troi-va-trong-luc/`, tên file và tên EN/VI khớp `_topic.md` và `syllabus.json`; mỗi bài có `lesson_id` sau `ids`.
- [x] `validate content` 0 lỗi; không mã SK-101 nào báo lỗi ở chủ đề này; `experiment_topic_count` không cảnh báo (1 ≤ số bài có thí nghiệm ≤ 4); `required_formats` của chủ đề đủ (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`); `topic_route_missing` 0, `topic_route_mismatch` 0 ở chủ đề này.
- [x] Mỗi câu hỏi, lựa chọn, đoạn đọc, bước thí nghiệm có hình; ảnh thật đều CC0/PD/CC BY có credit; không ảnh AI; `image_small` 0 ở chủ đề này.
- [x] Clip EN + VI đủ cho mọi chữ Spoken của 8 bài (`check-pack` audio thiếu 0); clip VI máy đánh dấu ghi vào `cho-duy.md` mục 8 (pm 03/12 đã ghi). · *(tester 02/12: audio thiếu 0 đạt; dòng `cho-duy.md` mục 8 cho 79 clip VI còn cờ CHƯA có — xem Tester lượt 6)*
- [x] `check-pack` exit 0, ảnh lỗi 0.
- [x] Không bước thí nghiệm nào dùng đồ cấm (lửa, dao, điện lưới, nước nóng, hoá chất…), không bảo nếm/ngửi/ăn, không bảo chụp/quay/gửi; bước có kéo có `adult.*`.
- [x] iPhone 16: mở chủ đề, 8 bài hiện đúng thứ tự trên bản đồ; ít nhất 2 bài mới (một bài có thí nghiệm) chơi trọn tới Thưởng; mọi bài trong gói decode được bằng model Swift (test tự động). Bài 4 đoạn 5 bật VI không cần cuộn trên iPhone 16.

## Phụ thuộc
SK-101 done `7026a85`; SK-100, SK-100b done.

## Quyết định đã ghi
- (pm 02/12) Thí nghiệm của chủ đề: bài 4 (có sẵn) + đề xuất bài 2 (thả hai vật rơi) và bài 6 (mô hình tỉ lệ), tổng 3/8. content-editor được đổi bài, giữ 1–4.
- (pm 02/12) `order_sequence` đặt ở bài 7 (thứ tự các ý tưởng qua thời gian) như ghi chú lộ trình.
- (pm 02/12) Bài 8 là capstone (`tier 4`, `capstone: true`), nối bài 3, 4, 6.
- (pm 02/12) Hai content-editor soạn song song: một người bài 1, 2, 3 (+ nợ bài 4), một người bài 5, 6, 7, 8. Chỉ sửa file bài của mình; `_topic.md` mỗi người chỉ thêm khối lộ trình và misconception của bài mình, đọc lại file ngay trước khi sửa.
- (content-editor 02/12, bài 1–3) Chơi: bài 1 `row` (con tàu khuất dần, `sequence`), bài 2 `axis` (khối lượng → lực kéo, `spectrum`), bài 3 `stack` ("ai đi quanh ai", `layer`). Lý do: không hai bài liền nhau trùng dạng (bài 4 là `row`, nên bài 3 không `row`), cả chủ đề đã có ba dạng.
- (content-editor 02/12) Thí nghiệm chỉ ở bài 2 ("Cuộc đua rơi": sách bìa cứng, tờ giấy; `book`, `paper`; người lớn xem chỗ rơi). Bài 1, 3 không thí nghiệm: bài 1 là bằng chứng nhìn từ xa (biển, trời đêm), bài 3 có "quả bóng buộc dây" chỉ là thí nghiệm nghĩ (quay bóng thật trong nhà dễ va người, đồ vật). Chủ đề đến nay hai bài có thí nghiệm (2, 4).
- (content-editor 02/12) Bài 3 câu q4 là `order_sequence` (xếp bốn hành tinh theo độ dài một năm). Format bắt buộc của chủ đề vì vậy đã đủ ở bài 1–4; bài 7 vẫn dùng được, không bắt buộc.
- (content-editor 02/12) Misconception mới ở `_topic.md`: `looks_flat_is_flat` (bài 1 q6), `heavy_falls_faster` (bài 2 q5, bài 3 q5), `no_gravity_in_space` (bài 2 q6), `gravity_one_way` (bài 3 q6).
- (content-editor 02/12) Nợ bài 4 đoạn năm: rút còn khoảng 246 ký tự EN, 212 VI (trước khoảng 283, 266), giữ ý nhiệt đới mùa mưa, mùa khô và ví dụ miền Nam Việt Nam, miền bắc nước Úc, Ca-na-đa.
- (content-editor 02/12, bài 5–8) Chơi: bài 5 `stack` (bốn mức nước trên cột gỗ, `layer`), bài 6 `axis` (gần → xa Trái Đất, `spectrum`), bài 7 `cycle` (vòng khoa học quan sát → mô hình → kiểm → bằng chứng → đổi mô hình, `feedback_loop`), bài 8 `row` sáu ô ráp hình lớn (Mặt Trời → sinh vật, `causal_chain`). Lý do: bài 5 không `row` (bài 4); `cycle` của thuỷ triều chỉ có bốn chặng (ba thẻ, dưới `arrange_card_count` bốn) nên dùng mức nước; không hai bài liền nhau trùng dạng; cả chủ đề năm dạng (row, axis, stack, cycle; row ở 1, 4, 8, axis 2, 6, stack 3, 5 không liền nhau). Bậc: bài 5, 6, 7 `tier: 2`, bài 8 `tier: 4` + `capstone: true`.
- (content-editor 02/12) Thí nghiệm bài 6 "A seed-sized Earth": `ball`, `seeds`, `salt`, `ruler`; ra sân, đi ba mươi lăm bước, người lớn đi cùng (`adult.*` bước ba); an toàn: xa xe cộ, không nhìn Mặt Trời thật. Dự đoán hỏi điều đoạn đọc chưa nói (từ chỗ Trái Đất, quả bóng trông to cỡ nào: cỡ Mặt Trời thật). Bài 5, 7, 8 không thí nghiệm. Chủ đề: ba bài có thí nghiệm (2, 4, 6).
- (content-editor 02/12) Bài 6 Chơi xếp theo **khoảng cách** (không theo cỡ) vì bài 2 Chơi và Discoverer *Hệ Mặt Trời* bài 3 q5 đã xếp theo cỡ (G4).
- (content-editor 02/12) Bài 7 câu q2 `order_sequence` bốn thẻ theo thời gian (Trái Đất ở giữa → Mặt Trời ở giữa → mặt trăng Sao Mộc → trọng lực), Chơi là vòng các bước, không trùng. Tên người chỉ ở phần Đọc.
- (content-editor 02/12) Misconception mới ở `_topic.md`: `one_high_tide_a_day` (bài 5 q6), `sun_no_tides` (bài 5 q5), `planets_close_together` (bài 6 q6), `sun_circles_earth` (bài 7 q6), `mars_no_water` (bài 8 q6).
- (content-editor 02/12) Khởi động bài 5–8 chỉ trỏ bài đã có `id` (bài 4, Discoverer), hai câu `true_false` mỗi bài; ghi chú trong bài đề xuất thêm w3 ôn bài 5, 6, 7 sau khi chạy `ids`.

- (pm 02/12 lượt 6, trả lời Thảo luận) **Bậc:** giữ bài 1, 2 `tier: 1` (`arrange_board` có mốc, không nhãn mũi tên, không số đo = bậc 1 Scientist); bài 3, 5, 6, 7 bậc 2; bài 8 bậc 4. Cách đọc này ghi vào cột Scientist bảng bậc SK-081. Lý do: đường bậc không giảm, máy chỉ kiểm `topic_curve_drop`, và cột Scientist cần một bậc khởi đầu cho bài mở chủ đề.
- (pm 02/12 lượt 6) **Bài 5 giữ `stack`** (mức nước là các lớp trên một cột, không phải thang liên tục); tránh trùng `axis` với bài 6 (R2).
- (pm 02/12 lượt 6) **Câu hỏi lớn đổi** theo đề xuất: "How do gravity and the Sun shape Earth and its neighbours?" · "Trọng lực và Mặt Trời làm nên Trái Đất và các hàng xóm của nó thế nào?". content-editor sửa `_topic.md`.
- (pm 02/12 lượt 6) **w3 ôn bài:** nay mọi bài đã có `id`; content-editor thêm w3 ôn bài trước cho bài 4 (ôn bài 3) và bài 5, 6, 7 như ghi chú, nếu không làm Khởi động quá 3 câu; dev chạy `ids` lại sau đó.
- (pm 02/12 lượt 6) **Giấy phép ảnh NASA/JPL, HiRISE:** designer kiểm từng ảnh trên trang gốc. Ảnh do NASA/JPL-Caltech tạo, không ghi bản quyền bên thứ ba, coi là PD theo chính sách NASA. HiRISE (NASA/JPL/University of Arizona): chỉ dùng nếu trang gốc ghi rõ dùng tự do có ghi công; không chắc thì thay bằng ảnh rover/orbiter của NASA/JPL hoặc vẽ giấy cắt, **không ghi cho-duy** (agent tự chọn ảnh hợp giấy phép). Không ảnh ESA (CC BY-SA IGO), không ảnh có ghi "Malin Space Science Systems" mà không kèm NASA.
- (pm 02/12 lượt 6) **Ảnh Trái Đất nhìn từ vũ trụ** (bài 6 `earthrise`, bài 7 `read_p5`, bài 8 `read_p3`): chỉ chọn ảnh không thấy vùng Đông Nam Á/Biển Đông (luật bản đồ Việt Nam). Earthrise 1968 (AS08-14-2383) không thấy Đông Nam Á, dùng được; ảnh khác designer kiểm bằng mắt. Không tìm được thì vẽ giấy cắt theo ngoại lệ "sơ đồ Trái Đất nhìn từ vũ trụ" (quyết định PM 02/12 số 5).

- (content-editor 02/12 lượt 6) Lỗi `md_bad_value` bài 8 `read_p4`: "[CẦN KIỂM] giấy phép…" chuyển ra dòng `> [CẦN KIỂM] …` ngay dưới `image.brief`; brief giữ "Từ khoá tìm ảnh (EN): …" ở cuối.
- (content-editor 02/12 lượt 6) `alt_words_en` ×14 rút còn ≤ 10 từ, chỉ `alt.en` (không đọc thành tiếng, không cần clip): bài 1 ×3, bài 2 ×4 (hai chỗ cùng câu), bài 6 ×5 (ba chỗ cùng câu "Ball and dot at opposite ends of a long pool"), bài 7 ×1, bài 8 ×1.
- (content-editor 02/12 lượt 6) `key_point_picture`: bài 1 ý ba thêm "Today" để chung "today", "evidence" với câu đầu đoạn năm; bài 3 ý ba đổi thành "Gravity shapes paths all through space, for moons, planets and stars." · "Trọng lực uốn đường đi của mặt trăng, hành tinh và cả các ngôi sao khắp vũ trụ." (chung năm từ với câu đầu đoạn năm, chỉ một từ với đoạn bốn). Đếm tay theo `keyPointWords`; máy kiểm lại.
- (content-editor 02/12 lượt 6) Câu hỏi lớn `_topic.md` đổi theo pm chốt.
- (content-editor 02/12 lượt 6) w3 ôn bài liền trước, mỗi bài một câu `single_choice` DOK 1 (bốn lựa chọn, hình mượn bài được ôn, không hình mới), `id` trống: bài 4 ôn bài 3 (đường đi do tốc độ cộng lực kéo), bài 6 ôn bài 5 (lực nào làm hai khối nước phồng; có lựa chọn "ánh trăng"), bài 7 ôn bài 6 (Trái Đất là hạt nhỏ thì Mặt Trời cỡ quả bóng đá), bài 8 ôn bài 7 (mô hình Mặt Trời ở giữa). **Bài 5 không thêm**: w1 đã ôn bài 4 (bài liền trước); hiểu ghi chú "w3 ôn bài 5, 6, 7" là câu ôn các bài đó đặt ở bài 6, 7, 8. Mỗi bài nay ba câu Khởi động, hai `true_false` + một `single_choice`.
- (content-editor 02/12 lượt 6) Nợ bài 4 đoạn năm: không rút thêm. Đếm tay VI khoảng 211 ký tự, ngắn nhất nhì bài (đoạn hai khoảng 270, đoạn bốn khoảng 253 kèm `fact`); EN khoảng 246 (đoạn bốn khoảng 281). Nếu tester vẫn thấy cuộn ở đoạn năm thì nguyên nhân không phải độ dài chữ (ví dụ nút cuối đoạn đọc) → ios-dev.
- (content-editor 02/12 lượt 6, brief theo ảnh) Sửa brief, ghi chú hoạ sĩ cho khớp hình designer chọn, không đổi khoá hình: bài 3 năm hành tinh → "Dùng lại hình `tray_jupiter`/`explore_*` ở bài `he-mat-troi/cac-hanh-tinh-da`, `cac-hanh-tinh-khong-lo`", `q4_earth` → `arrange_earth` bài 2, ảnh mới còn hai, bỏ `[CẦN KIỂM]` ảnh Apollo (AS11 đúng quỹ đạo Mặt Trăng); bài 2 q4 và bài 6 q2 → `[hình vẽ]` (số ảnh, hình vẽ trong ghi chú sửa theo); bài 2 `arrange_pebble` vàng nhạt, `q1_force` chuỗi diều; bài 1 `q1_curve` đường qua cánh đồng ngang tầm mắt, `q1_horizon` chấp nhận đảo nhỏ, `q4` chấp nhận vệt sao băng; bài 4 w3 trỏ `arrange_sun` bài 2; bài 5 `tidal_bore` ảnh đen trắng USGS; bài 7 `read_p4` ba mặt trăng; bài 8 q2 que trục màu kem, `read_p4` bỏ `[CẦN KIỂM]` giấy phép (PIA16453 PD), `read_p5` châu thổ Eberswalde. Alt sửa (chỉ `alt`, không clip): bài 1 `q1_curve` + từ `curve`, bài 2 `arrange_pebble`, `q1_force` + từ `force`, bài 6 `q2_rice`, bài 7 `read_p4` + câu hỏi mở. Chữ Spoken đổi một chỗ: bài 1 từ vựng `curve` câu ví dụ "The road makes a gentle curve across the field." · "Con đường uốn một đường cong nhẹ qua cánh đồng." (ảnh mới không có đồi) → dev chạy `tts` lại câu này.
- (content-editor 02/12, TTS tên người) Bài 7: "Ptô-lê-mê" đổi thành **"Tô-lê-mê"**, vì giọng VI đọc "Ptô" thành "bê tô". Chọn "Tô-lê-mê" thay vì "Pơ-tô-lê-mê": chữ P trong "Ptolemy" câm khi đọc tiếng Anh, nên tên ở bản VI khớp với tên trẻ nghe ở bản EN, và không thêm âm "pơ" thừa. Sửa đồng bộ sáu chỗ trong `07-mat-troi-o-giua.md`: một chữ Spoken và năm ghi chú (dòng G2, ghi chú Đọc, hai dòng [CẦN KIỂM], ghi chú dev). Ngoài bài 7, `content/scientist/` không còn chỗ nào dùng tên này. **Cần chạy `tts` lại một câu:** bài 7 `learn/0/paragraphs/1/text` (VI) "Từ xa xưa, … Gần hai nghìn năm trước, Tô-lê-mê ghi lại mô hình này rất tỉ mỉ. …". Các tên khác trong `vi-asr-flags-sk102.md` giữ nguyên: A-rít-tác (máy nghe "aritak") và Ga-li-lê ("gali lê") đọc đúng âm; Cô-péc-ních và Niu-tơn không bị cờ; Ga-ni-mét trong câu `fact` đọc đúng ("ganymede"). Riêng clip ngắn `reward/collectible/name` "Ga-ni-mét" bị máy nghe thành "gà nì mét" (có thể chỉ do clip quá ngắn) → dev nghe thử. Nếu lệch dấu thật thì báo lại để biên tập đổi cách viết.

## Câu hỏi còn mở
—

## Thảo luận
- (content-editor 02/12, bài 1–3) **Thang bậc Scientist → pm.** Cột Scientist bảng bậc SK-081 xếp mọi `arrange_board` vào bậc 2, mà Scientist chỉ có Chơi `arrange_board`, nên "bài 1, 2 bậc 1" không đạt được theo đúng chữ. Bài 1 (`row`, có mốc, không nhãn mũi tên) và bài 2 (`axis`, có mốc, không số đo) ghi `tier: 1` theo cách đọc thang Discoverer; bài 3 `tier: 2`. Máy không kiểm bậc tuyệt đối (chỉ `topic_curve_drop`), nên không có cảnh báo. pm chốt: giữ cách đọc này (ghi vào SK-081 cột Scientist), hay đổi bài 1, 2 sang `tier: 2`.
- (content-editor 02/12) **Chạy `ids` theo thứ tự → dev.** Bài 2 w1, w2 trỏ bài 1; bài 3 w1 trỏ bài 2 (`recall_from.lesson`). Chạy `ids` cho `_topic.md`, rồi bài 1, bài 2, bài 3 (hoặc chạy hai lượt), để không bị `md_ref_unknown`. Bài 4 có ghi chú thêm câu w3 ôn bài 3 khi bài 3 có `id`; chưa thêm lượt này.
- (content-editor 02/12) **Ảnh mượn giữa các bài → designer.** Bài 2, 3 mượn ảnh của bài 1, 2 (Trái Đất `read_p5` bài 1, Mặt Trời và Mặt Trăng ở thẻ Chơi bài 2, `q1_horizon`, `q1_shadow`, `arrange_low`, `w1`). Bài 3 q3, q4 cần ảnh NASA năm hành tinh: nếu Discoverer *Hệ Mặt Trời* bài 5, 6 đã có ảnh hợp lệ thì dùng lại và báo để sửa brief thành "Dùng lại hình …".
- (content-editor 02/12, bài 5–8) **Thang bậc → pm.** Bài 5, 6, 7 ghi `tier: 2` (mọi `arrange_board` Scientist là bậc 2; bậc 3 cần `follow_up` chưa có). Bài 8 `tier: 4` theo "ráp hình lớn" (sáu ô, năm thẻ lấy ý từ bài 2, 3, 4, 6). Nếu pm chốt cách đọc khác cho bài 1, 2 thì đường bậc vẫn không giảm.
- (content-editor 02/12, bài 5) **`stack` cho mức nước → pm.** Bài 5 dùng `thinking_tool: layer` + `stack` cho bốn vạch nước trên một cột (trên → dưới). Có thể coi đây là `spectrum`; khi đó `axis` trùng dạng với bài 6 (R2). Đề xuất giữ `stack`.
- (content-editor 02/12, bài 5–8) **Ảnh → designer.** Ảnh thật mới: bài 5 hai, bài 6 tám (bốn ảnh quả trên nền trắng ở q2), bài 7 bốn, bài 8 năm; hình vẽ giấy cắt mới khoảng ba mươi mỗi bài (chi tiết và bảng số chỗ dùng ở "Ghi chú cho hoạ sĩ" từng bài). Cần kiểm kỹ: ảnh có Trái Đất (bài 6 `earthrise`, bài 7 `read_p5`, bài 8 `read_p3`) không thấy Đông Nam Á; ảnh Sao Hoả từ xe tự hành và từ quỹ đạo (bài 8 `read_p4`, `read_p5`) credit "NASA/JPL-Caltech" hay HiRISE: xác nhận giấy phép thương mại, không chắc thì ghi `cho-duy.md`; không ảnh ESA (CC BY-SA IGO).
- (content-editor 02/12, bài 6, 8) **Ảnh mượn trỏ bài 5 → dev.** Bài 6, 8 "Dùng lại hình `q1_orbit`" và bài 8 "`q2_wind`" ở `he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu`: chạy `ids`, `images` bài 5 trước bài 6, 8 nếu máy cần bài gốc có `id`.
- (content-editor 02/12, bài 7) **Tên người đọc bằng giọng VI → dev, tester.** Chữ VI viết phiên âm Ptô-lê-mê, Cô-péc-ních, Ga-li-lê, Niu-tơn, A-rít-tác, Ga-ni-mét: nghe thử clip VI; đọc lạ thì báo để đổi cách viết.
- (content-editor 02/12) **Câu hỏi lớn → pm.** Câu hiện tại ("What keeps Earth, the Moon and the planets moving the way they do?") hợp bài 2, 3, 5; bài 6–8 (cỡ, ý tưởng, sự sống) rộng hơn. Đề xuất: "How do gravity and the Sun shape Earth and its neighbours?" · "Trọng lực và Mặt Trời làm nên Trái Đất và các hàng xóm của nó thế nào?". Chưa sửa `_topic.md` (người soạn bài 1–3 cùng sửa file); pm chốt.
- (content-editor 02/12, bài 5–8) `[CẦN KIỂM]` chính (chép sang `cho-duy.md` khi pm gom): lực thuỷ triều Mặt Trời khoảng bốn mươi sáu phần trăm, nhật triều ở Hòn Dấu và vịnh Mê-hi-cô, mười hai giờ hai mươi lăm phút; đường kính, khoảng cách NASA (một trăm lẻ chín, ba mươi Trái Đất, bốn trăm lần, một trăm năm mươi triệu ki-lô-mét), góc nhìn quả bóng hai mươi bốn mét, bước chân trẻ; mốc lịch sử Ptô-lê-mê, Cô-péc-ních, Ga-li-lê, Niu-tơn, A-rít-tác; khí quyển Sao Hoả, băng Sao Hoả, Sao Hoả mất khí quyển, "chưa tìm thấy sự sống".

- (content-editor 02/12 lượt 6 → dev) Đã sửa lỗi dòng 152 bài 8 và 16 cảnh báo (chi tiết ở "Quyết định đã ghi"). Cần chạy `ids` lại cho bài 4, 6, 7, 8 (bốn câu w3 mới, `id` trống) trước `validate`. Chữ Spoken mới hay đổi cần clip EN + VI: bài 1 ý chính ba; bài 3 ý chính ba; bốn câu w3 (prompt, hint, hai explanation, nhãn và feedback bốn lựa chọn); Câu hỏi lớn ở `_topic.md` nếu có clip. Bài 4 đã có clip từ SK-101, chỉ w3 là mới.
- (content-editor 02/12 lượt 6 → designer) Bốn câu w3 chỉ mượn hình có sẵn ("Dùng lại hình …"), không khoá mới. Bài 8 w3 mượn hai thẻ Chơi vuông và hai hình Dừng lại nghĩ khung tròn của bài 7 làm lựa chọn: xem crop khung lựa chọn. Bài 7 w3 lấy hình câu hỏi `q2` bài 6 (quả bóng đá) làm lựa chọn đúng.

- (designer 02/12 lượt 6 → dev) Bài 2 `arrange.arrange_pebble`: `author` sửa thành `"Foncea ( talk )"` cho khớp 5 file khác dùng Beach_pebble.jpg; `images fetch` bài 2 xong (13 ảnh đã có, 0 lỗi). Quét mọi `content/images` theo `file_url` + `crop` (đúng khoá cache) cho SK-102 và SK-095: không còn ảnh dùng chung nào lệch credit. Dev chạy tiếp build + check-pack.

**dev (02/12, `ids` + `validate`)**
- `ids content/scientist/he-mat-troi-va-trong-luc` chạy một lượt (máy tự giải `recall_from.lesson: <chủ đề>/<slug>` theo slug, không cần thứ tự): điền id cho `_topic.md` và bài 1–3, 5–8 (bài 4 đã đủ). Frontmatter: bài 1 `0827b01c…`, 2 `fdf2deba…`, 3 `59af5aa1…`, 5 `f4de12d5…`, 6 `eb50829f…`, 7 `4288b2f5…`, 8 `c30126d6…`. Đã gắn bảy `lesson_id` này vào `content/syllabus.json` (chủ đề `earth-sun-and-moon`, `topic_id` có sẵn); `validate content`: không mã `syllabus_*` nào, 142 bài có `lesson_id`.
- `validate content/scientist/he-mat-troi-va-trong-luc --topic-summary`: **1 lỗi, 9 cảnh báo**, dừng ở bước 1 (cú pháp) nên chưa kiểm schema và luật tuổi:
  - → content-editor: `08-sao-hoa-co-su-song-khong.md:152` `[md_bad_value]` `image.brief` của `read_p4` có `[CẦN KIỂM]` trong giá trị. Sửa: chuyển phần "[CẦN KIỂM] giấy phép dùng thương mại…" thành dòng `> [CẦN KIỂM] …` ngay dưới, và giữ "Từ khoá tìm ảnh (EN): …" ở cuối dòng `image.brief` (nếu không sẽ thành `image_brief_keywords`).
  - `md_needs_check` ×9 (mọi file, 6–12 dòng mỗi file): chờ duyệt chuyên môn, không chặn build.
- Chạy thử trên bản chép (scratchpad, bỏ `[CẦN KIỂM]` ở dòng 152, `--min-app-version 0.4.0`): **0 lỗi**, 17 cảnh báo ngoài `md_needs_check` → content-editor sửa khi tiện:
  - `alt_words_en` ×14 (alt.en 11 từ, tối đa 10): bài 1 dòng 69, 79, 547; bài 2 dòng 334, 351, 529, 678; bài 6 dòng 139, 146, 154, 400, 784; bài 7 dòng 387; bài 8 dòng 530. Gợi ý: bỏ một từ, ví dụ "A ball and a dot at opposite ends of a pool" → "Ball and dot at opposite ends of a pool".
  - `key_point_picture` ×2: bài 1 dòng 32 (ý chính 3 không chung đủ hai từ EN với ô Học nào), bài 3 dòng 30 (ý 2 và 3 cùng nhắm đoạn 4). Sửa chữ ý chính cho sát câu chính của đoạn tương ứng.
  - `image_brief_keywords` ×1: bài 8 dòng 152 (hệ quả của cách sửa lỗi trên).
  - Không có `md_ref_unknown`, không `image_reuse_target_missing` (ảnh mượn bài 5, bài 1–2 và `be-mat-trai-dat` đều tìm thấy). Lộ trình: 8 bài, Chơi row · axis · stack · row · stack · axis · cycle · row (4 dạng), bậc 1·1·2·2·2·2·2·4, 0 cảnh báo cấp chủ đề.
  - Không cờ `--min-app-version 0.4.0` thì `format_not_rendered` ở mọi `read_passage`, `home_experiment`, `open_response` (0.4.0) và `arrange_board` (0.3.0): bình thường, build phải có cờ.
- **Phần pipeline còn lại (lượt sau, khi ios-dev không build/test):**
  1. Sau khi content-editor sửa dòng 152: `validate content/scientist/he-mat-troi-va-trong-luc --min-app-version 0.4.0 --topic-summary` phải 0 lỗi.
  2. `images` (search/fetch) cho bài 1–3, 5–8: chạy bài 1, 2, 5 trước (bài 2, 3 mượn ảnh bài 1, 2; bài 6, 8 mượn `q1_orbit`, `q2_wind` của bài 5). Ảnh NASA/JPL (bài 8 `read_p4`, `read_p5`) chờ designer xác nhận giấy phép; không ảnh ESA.
  3. `tts --no-review` EN + VI cho 8 bài; nghe thử tên phiên âm bài 7 (Ptô-lê-mê, Cô-péc-ních…).
  4. `build --min-app-version 0.4.0` (chủ đề cần 0.4.0 vì `read_passage`/`home_experiment`/`open_response`; `topics[].min_app_version` lấy max của cờ và block nên không cần thêm trường vào `_topic.md`), rồi `check-pack` (audio thiếu 0, ảnh lỗi 0).

## Kết quả designer bài 5–8 (02/12 lượt 6)

**Số lượng.** 15 ảnh thật mới, 9 mục chép nguyên từ Discoverer (same_as không được sang nhóm tuổi khác), 127 hình vẽ giấy cắt style E (bài 5: 30, bài 6: 37, bài 7: 29, bài 8: 31), phần còn lại dùng `same_as` trong bài hoặc sang bài khác cùng chủ đề. Hình vẽ không có stroke, gradient, chữ, số hay mũi tên (máy xuất tự chặn); bóng giấy nướng sẵn vào JPEG.

**File.** Chọn ảnh: `content/images/scientist/he-mat-troi-va-trong-luc/{mat-trang-va-thuy-trieu,to-va-xa-co-nao,mat-troi-o-giua,sao-hoa-co-su-song-khong}.json`. Hình: `content/images/own/he-mat-troi-va-trong-luc/` (JPEG) và `design/illustrations/he-mat-troi-va-trong-luc/svg/` (SVG). Nguồn vẽ: `design/illustrations/he-mat-troi-va-trong-luc/kit58.mjs` + `bai5.mjs`…`bai8.mjs` (`node …/baiN.mjs --repo [lọc]`). Đã thêm mục cho bốn câu w3 mới (bài 6, 7 mượn hình bài 5, 6; bài 8 mượn bài 7).

**Ảnh NASA (đều PD, tác phẩm của cơ quan liên bang Mỹ; đã mở trang gốc Commons):**
- Bài 6 `earthrise`: NASA-Apollo8-Dec24-Earthrise, NASA/Bill Anders.
- Bài 7 `read_p5`: Dark side of the Moon, NASA/NOAA DSCOVR EPIC. Thấy Thái Bình Dương và Bắc Mỹ, không thấy Đông Nam Á, Biển Đông.
- Bài 7 `ganymede`: Ganymede g1 true-edit, NASA/JPL.
- Bài 8 `read_p3`: ISS-51 Mặt Trăng trên rìa Trái Đất, NASA. Chỉ có biển và mây.
- Bài 8 `read_p4`: PIA16453 Rocknest, NASA/JPL-Caltech/MSSS. Commons ghi PD theo chính sách ảnh JPL.
- Bài 8 `read_p5`: châu thổ Eberswalde, NASA/JPL/Malin Space Science Systems (MOC, không phải HiRISE). Crop bỏ thước tỉ lệ.
- Bài 8 `mars_ice_cap`: Viking MDIM21 cực bắc, NASA/JPL/USGS.
- Không dùng ảnh HiRISE, ESA hay CC BY-SA nào. Ảnh khác: `tidal_bore` (USGS, PD); Sao Mộc nghiệp dư `read_p4` bài 7 (PD, tác giả nhả quyền); ESO "Into the vortex" (CC BY 2.0, ESO không phải ESA).

**Ảnh Openverse (đã mở trang gốc xác nhận giấy phép 02/12):** Southport (Flickr, CC BY 2.0), trăng mọc Flag Mountain (Flickr, CC BY 2.0), ESO (Flickr, CC BY 2.0), mây (Flickr, CC0), Still Items (StockSnap, CC0), suối rừng (WordPress Photo Directory, CC0).

**Cần chú ý**
- Bài 5 `tidal_bore` là ảnh đen trắng (sóng triều sông Araguari), crop vào phần có gợn sóng.
- Bài 6 q2 (chanh, dưa hấu, nho, gạo): brief xin ảnh thật, nhưng tôi vẽ giấy cắt cả bốn. Không tìm được bộ bốn ảnh hợp giấy phép cùng nền (dưa hấu nguyên quả, một quả nho, hạt gạo đều thiếu), mà bộ lựa chọn lệch kiểu thì trẻ đoán theo kiểu ảnh.
- Bài 7 `read_p4` (Sao Mộc và ba mặt trăng) crop 1,8:1, dùng chung cho câu hỏi mở 5:2. Ảnh 1024×569; fetch gợi ý `--larger`, không bắt buộc.
- Bài 8 q2 trục nghiêng: que màu kem thay vì "mực" để nổi trên nền trời tối.
- → designer bài 1–3: `trong-luc-giu-ta-tren-mat-dat.json` `learn.read.read_p3` có `license_url` mã hoá dấu nháy (`%27`) khác bản ghi trên Commons, nên fetch báo lỗi giấy phép. Không sửa vì không phải file của tôi.

**Lệnh đã chạy** (trong `tools/content-cli`, chỉ cache `content/.images` và file của bài 5–8):
- `images search` ×4.
- `node design/illustrations/he-mat-troi-va-trong-luc/bai{5,6,7,8}.mjs --repo`.
- `images fetch` cho 4 file.
- `images check` cho 4 file: lệch khung 0 · image_small 0 · image_reused 0.

Đã xem bằng mắt mọi hình vẽ (contact sheet) và 22 ảnh thật sau crop. Không chạy `build`/`tts`, không mở simulator, không sửa `.md` bài.

## Kết quả designer bài 1–3 (02/12 lượt 6)

**Số hình** (file chọn ảnh `content/images/scientist/he-mat-troi-va-trong-luc/<slug>.json`, hình vẽ `content/images/own/he-mat-troi-va-trong-luc/`, nguồn SVG `design/illustrations/he-mat-troi-va-trong-luc/kit13.mjs`, `bai1.mjs`, `bai2.mjs`, `bai3.mjs`):
- Bài 1 `lam-sao-biet-trai-dat-tron` (52 khoá): 12 ảnh thật, 29 hình vẽ giấy cắt, còn lại dùng lại trong bài.
- Bài 2 `trong-luc-giu-ta-tren-mat-dat` (55 khoá): 10 ảnh thật mới, 28 hình vẽ; `w2`, `q1_horizon`, `q1_shadow` mượn bài 1.
- Bài 3 `trong-luc-giu-cac-hanh-tinh` (49 khoá): 3 ảnh thật mới (Ngân Hà ESO `read_p5` và bản vuông `arrange_centre`, tàu Apollo 11 CSM bản MET CC0) + 5 ảnh hành tinh chép từ Discoverer `he-mat-troi/cac-hanh-tinh-da`, `cac-hanh-tinh-khong-lo` (Sao Mộc, Sao Thổ, Sao Thuỷ, Sao Kim, Sao Hoả; `same_as` không sang nhóm tuổi nên chép nguyên mục), 23 hình vẽ; Mặt Trời, Mặt Trăng, Trái Đất mượn bài 2.
- Bài 4 `vi-sao-co-mua`: thêm 5 khoá cho câu w3 mới (`w3` → `arrange.arrange_sun` bài 2, trỏ thẳng bài gốc vì `same_as` chỉ được một bước; bốn lựa chọn → `q2_*` bài 3). Đủ 65/65 khoá.
- Giấy phép: chỉ CC0, PD (NASA, NPS), CC BY 2.0/4.0 (Flickr, ESO, Commons); không CC BY-SA, không ESA. Đã mở trang gốc kiểm 6 ảnh Flickr (CC BY 2.0). Trái Đất từ vũ trụ: EPIC nhìn châu Mỹ, ISS trên biển mây; không thấy Đông Nam Á.

**Ảnh cần để ý / khác brief:**
- Bài 1 `q1_curve`: thay ảnh Rawpixel (không kiểm được giấy phép ở trang gốc) bằng Flickr "The green ribbon" (kewl, CC BY 2.0), cắt vuông vì dùng cả ô lựa chọn 4:5 và thẻ từ `curve` 4:3; chụp ngang tầm mắt, không từ trên cao; có một cột mốc nhỏ xa.
- Bài 1 `q1_horizon`: có một đảo nhỏ có nhà trên đường chân trời. `q4`: có một vệt sao băng mảnh.
- Bài 2 `arrange_pebble`: sỏi vàng nhạt, không xám (640 px, vẫn trên ngưỡng 600). `q1_force`: Rawpixel CC0 (slug ghi public domain; trang chặn đọc máy), một dây nhiều diều. `arrange_sun`: đã cắt bỏ dòng giờ SDO.
- Bài 2 q4 (tờ giấy, giấy vo, sỏi, táo): **vẽ giấy cắt** thay vì ảnh, vì không tìm được bốn ảnh cùng nền, cùng ánh sáng (luật khung 8).
- Bài 3 `arrange_craft`: bản in MET (CC0) của ảnh NASA AS11, cắt bỏ phần đầu trang.

**Lệnh đã chạy:** `images fetch` từng file bài 1, 2, 3, 4 (0 lỗi); `images check content/images/scientist/he-mat-troi-va-trong-luc` → 8 file, lệch khung 0, image_small 0, image_reused 0; `images search … 04-vi-sao-co-mua.md --cache-only` (dựng lại danh sách khoá bài 4). Đã xem từng ảnh sau cắt. Không chạy build, tts.

- (designer 02/12 lượt 6 → content-editor) Sửa brief cho khớp hình đã chọn (designer không sửa .md):
  - Bài 3 `q3_jupiter`, `q3_saturn`, `q4_mercury`, `q4_venus`, `q4_mars`: đổi thành "Dùng lại hình … ở Discoverer `he-mat-troi/cac-hanh-tinh-khong-lo` / `cac-hanh-tinh-da`" (đã chép mục); ghi chú cho hoạ sĩ bài 3 dòng 686: ảnh mới còn hai.
  - Bài 2 `q4_sheet`, `q4_crumpled`, `q4_pebble`, `q4_apple`: `[ảnh]` → `[hình vẽ]`.
  - Bài 2 `arrange_pebble`: bỏ chữ "màu xám" hoặc chấp nhận sỏi vàng nhạt; bài 1 `q1_curve`: bỏ ý "từ trên cao".
  - Bài 4 w3 câu hỏi: hình Mặt Trời gốc là `arrange_sun` bài 2 (bài 3 cũng mượn bài 2); có thể sửa brief thành bài 2.

## dev pipeline (02/12 lượt 6)

Mọi lệnh từ `tools/content-cli`, foreground (tts dài hơn 10 phút thì chạy nền rồi chờ xong, không bỏ lệnh nền khi bàn giao). Không commit, không simulator, không publish, không DB. Log: thư mục tạm của phiên (`scratchpad/l6/`). Chung lượt với SK-115 (Explorer *Gọi tên*) và SK-095 (Discoverer #11).

1. **`ids ../../content/scientist/he-mat-troi-va-trong-luc`**: 4 id mới đúng bốn câu w3 (bài 4 dòng 94, bài 6 dòng 87, bài 7 dòng 86, bài 8 dòng 88).
2. **`validate … --min-app-version 0.4.0 --topic-summary`**: exit 0 · 9 file · **0 lỗi · 9 cảnh báo** (chỉ `md_needs_check`). Không còn `alt_words_en`, `key_point_picture`, `image_brief_keywords`. Lộ trình: row · axis · stack · row · stack · axis · cycle · row (4 dạng), bậc 1·1·2·2·2·2·2·4, **0 cảnh báo cấp chủ đề**. `validate ../../content` toàn bộ: 190 file, 0 lỗi, 0 mã `syllabus_*`.
3. **`images fetch ../../content/images/scientist/he-mat-troi-va-trong-luc`**: 8 file · 60 ảnh · 1 tải mới · **0 lỗi** (hình tự vẽ 247, hình ghép 1). Mục `learn.read.read_p3` (`%27`) **không lỗi**, nên không sửa URL. Một gợi ý `--larger` (bài 7 `read_p4`, designer đã ghi không bắt buộc), không chạy. **`images check`**: lệch khung 0 · **image_small 0** · image_reused 0.
4. **`import` + `tts --no-review`** (8 bài + `_topic.md`): EN **823 clip mới** (996 clip khác nhau, chuẩn hoá EN 0 cảnh báo); VI **820 clip mới** (985 khác nhau). Tự kiểm VI: đánh dấu lần đầu 155 · đổi seed 82 · **còn cờ 80 (73 clip mới)**. Danh sách: `content/.build/tts/vi-asr-flags-sk102.md` (báo cáo máy: `content/.audio/report-he-mat-troi-va-trong-luc-01_02_03_04_05_06_07_08-vi.json`). Phần lớn là máy nghe lệch dấu ("cong" → "công", "vì sao" → "vị sao", "buồm" → "bùm"), cần người nghe.
   - Tên phiên âm bài 7 (→ content-editor, tester): **"Ptô-lê-mê"** máy đọc thành **"bê tô lê mê"**; `tts` cảnh báo `loanword` ("Ptô" không phải âm tiết tiếng Việt), `07-mat-troi-o-giua.md` đoạn Đọc 2 (`/learn/0/paragraphs/1/text`). Sửa: viết **"Tô-lê-mê"** (hoặc "Pô-tô-lê-mê"), rồi dev chạy `tts` lại câu đó. Cô-péc-ních nghe "cô pét nít", A-rít-tác "aritak", Ga-li-lê "gali lê", Ga-ni-mét "gà nì mét"/"ganymede": máy nghe được, tester nghe thử trong app.
5. **`build` gói nhúng** (182 file tts: 23 chủ đề, 159 bài, `--min-app-version 0.4.0`): **exit 1, 1 lỗi, chưa ghi gói** (`content/.build/pack` vẫn là `2159434a3473`):
   - `02-trong-luc-giu-ta-tren-mat-dat.json /play/cards/0/image hình arrange.arrange_pebble: … đổi nguồn hoặc giấy phép sau lần fetch trước`. Nguyên nhân: `content/images/scientist/he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat.json` mục `arrange.arrange_pebble` ghi `"author": "Foncea"`, còn năm file khác dùng cùng ảnh `Beach_pebble.jpg` (cùng `file_url`, cùng khoá cache) ghi `"author": "Foncea ( talk )"` (`discoverer/ho-hap/vi-sao-ta-phai-tho.json`, `discoverer/cay-song-the-nao` w3_stone, ba file Explorer). Cache chỉ giữ một credit cho một ảnh, lượt fetch SK-095 ghi lại bản "( talk )", nên file bài 2 lệch.
   - **→ designer:** sửa đúng chuỗi đó thành `"author": "Foncea ( talk )",`, chạy `images fetch` file bài 2 (không tải lại), rồi dev build lại. (dev thử sửa, bị chặn vì file của designer; không sửa.)
   - **Diễn tập** (bản chép các file chọn ảnh ở scratchpad, chỉ đổi chuỗi trên, `--images <bản chép> --out <scratchpad>/pack-rehearse`): **exit 0** · `content_version` **`5cf90d84eba5`** · 23 chủ đề, 159 bài · asset 33864 (audio vi 15667, en 15304, ảnh 2893: 101 hình ghép, 978 hình tự vẽ) cho 6253 Image · 58 Image chưa có ảnh (như cũ) · 1.069 MB · 923 cảnh báo (`image_reused` 379, `image_small` 48 như cũ, `key_point_picture` 42, `alt_words_en` 22…). Chủ đề này `c66323bb8dbd` → **`caf6a314b164`**. Gói thật sẽ trùng hash này khi designer sửa chuỗi (cùng input).
   - So gói cũ: thêm 4 chủ đề đổi version **ngoài phạm vi** (`dai-duong`, `da-va-dat`, `nuoc-doi-dang`, `song-ho-va-vong-tuan-hoan-nuoc`): chỉ đổi asset của ảnh dùng chung (vd "Fis01016", "Funnel Ant hole", "Sky, Cloud and Kite", "Dirty Raindrops", "Pangetkon…") vì cache đã xử lý lại các ảnh đó (lượt designer SK-095); chữ, audio không đổi. Tester nhìn qua mấy ảnh này.
6. **`check-pack`** trên gói diễn tập: xem dòng cuối mục này.
   - **`sh tools/content-cli/scripts/check-pack.sh <scratchpad>/pack-rehearse`**: **exit 0 · OK** · 23/23 pack.json `"brief"` 0 · audio thiếu file 0 · `assets/` 33864 (audio 30971 + ảnh 2893) · en 15304 / vi 15667 khớp manifest · **2893 ảnh kiểm JPEG, metadata, credit, giấy phép: lỗi 0**. Chủ đề này 2186 chỗ dùng audio / 1981 hash.
7. **Việc còn lại sau khi designer sửa chuỗi `author`:** `images fetch` file bài 2 → `build <182 file tts> --min-app-version 0.4.0` (ra `content/.build/pack`, mong đợi `5cf90d84eba5`) → `check-pack` gói thật. Gói diễn tập đã xoá khỏi scratchpad thì build lại mất ~10 s, check-pack ~15 phút.
- **File trong git đổi bởi lượt dev:** `id:` trong bài 4, 6, 7, 8 (chủ đề này) và bài 4–9 SK-095; `content/syllabus.json` (SK-095); `tools/content-cli/tts-vi/variants.json` (+6882 dòng, chọn seed cho clip VI mới của SK-102, SK-095; commit cùng ticket). Ngoài git: `content/.build/{json,tts}`, `content/.audio`, `content/.images`, `content/.build/tts/vi-asr-flags-sk102.md`, `vi-asr-flags-sk095.md`.

## dev pipeline (02/12 lượt 6b: gói thật)

Sau khi designer sửa credit `arrange_pebble` (file bài 2 dòng 90 `"Foncea ( talk )"`, đã fetch) và content-editor đổi "Ptô-lê-mê" → "Tô-lê-mê" (bài 7). Mọi lệnh từ `tools/content-cli`, foreground; check-pack (~15 phút) chạy nền và chờ xong trước khi bàn giao. Không commit, không simulator, không DB.

1. **`validate ../../content/scientist/he-mat-troi-va-trong-luc --min-app-version 0.4.0 --topic-summary`**: exit 0 · 9 file · **0 lỗi · 9 cảnh báo** (chỉ `md_needs_check`), 0 cảnh báo cấp chủ đề. `import`: exit 0.
2. **`tts --no-review`**: EN **0 clip mới** (996 dùng lại). VI **1 clip mới**, đúng đoạn Đọc 2 bài 7 (`/learn/0/paragraphs/1/text`). Cảnh báo `loanword` **hết** (0). Tự kiểm: biến thể 0 bị cờ, thử thêm 4 seed, **giữ biến thể 1, sạch**: máy nghe "… gần hai nghìn năm trước **tô lê mê** ghi lại mô hình này …" cả hai lượt (asr_errors 0). Chủ đề còn 79 clip VI cờ cũ (0 mới); `content/.build/tts/vi-asr-flags-sk102.md` đã sinh lại (không còn dòng Ptô/Tô-lê-mê). `tts-vi/variants.json` thêm mục câu này (+19 dòng).
3. **Kiểm `reward/collectible/name` "Ga-ni-mét"** (clip `content/.audio/vi/d6b803f2….m4a`, 5 seed đều cờ `asr`, máy nghe "gà nì mét" / "ganymed"). Đo cao độ (librosa pyin), so với clip tham chiếu "gà con" cùng giọng (huyền "gà" rơi 232→174 Hz, ngang "con" phẳng ~228 Hz):
   - "Ga" phẳng ~210–225 Hz: **thanh ngang, đúng**; "gà" của máy nghe là sai.
   - "ni" phẳng thấp ~175–190 Hz, thấp hơn mức ngang khoảng 3–4 cung, không rơi như huyền: **lệch nhẹ**, tai người có thể nghe thành "nì".
   - "mét" vọt 185→355 Hz: **sắc, đúng**.
   - Câu fact "Ga-ni-mét là mặt trăng lớn nhất…" (cũng cờ, máy nghe "ganymede"): "Ga" và "ni" đều phẳng ~205–230 Hz, **đúng thanh**; máy chỉ nhận ra từ tiếng Anh.
   - **→ content-editor, tester:** clip tên đứng một mình có âm "ni" hơi thấp. Tester nghe ở thẻ sưu tầm bài 7; nếu nghe ra "nì" thì content-editor chọn cách viết khác cho chỗ `name` (vd thêm chữ để giọng không đọc tên đứng một mình: "Mặt trăng Ga-ni-mét"), dev chạy `tts` lại một câu. Nếu nghe chấp nhận được thì giữ, không chặn ticket.
4. **`build`** 182 file tts (23 chủ đề, 159 bài, `--min-app-version 0.4.0`, ra `content/.build/pack`): **exit 0** · **`content_version` `3d5e5f925b61`** · asset 33864 (audio vi 15667, en 15304, ảnh 2893: 101 hình ghép, 978 hình tự vẽ) · 58 Image chưa có ảnh (như cũ) · 1.069,2 MB · 923 cảnh báo (như diễn tập). Khác diễn tập `5cf90d84eba5` chỉ ở chủ đề này (clip Tô-lê-mê); 22 chủ đề còn lại trùng version diễn tập.
   - Hash 3 chủ đề của lượt: **SK-102 `he-mat-troi-va-trong-luc` `ba0803d731a3`** (gói cũ `c66323bb8dbd`, diễn tập `caf6a314b164`) · **SK-115 *Gọi tên* `goi-ten-va-nhom-dong-vat` `98d1a715cf0e`** · **SK-095 `cay-song-the-nao` `6a323c84fb39`** (mới).
   - Bốn chủ đề ngoài phạm vi đổi version do ảnh dùng chung xử lý lại (ghi ở mục 5 lượt 6) vẫn đúng với gói thật.
5. **`check-pack`** gói thật: **exit 0 · OK** · sha256 + size 33887 file khớp manifest (23 pack.json, 33864 asset), không thừa thiếu · 23/23 pack.json `"brief"` 0 · **audio thiếu file 0** · en 15304 / vi 15667 khớp manifest · **2893 ảnh kiểm JPEG, metadata, credit, giấy phép: lỗi 0** · chủ đề này `fb0b4266…/ba0803d731a3` 2186 chỗ dùng audio / 1981 hash. Log: scratchpad phiên `l6/checkpack-real.txt`.
6. **Cách app iOS nhận gói mới (→ ios-dev):** không cần chép tay. Build phase "Embed content pack" (`apps/ios/scripts/embed-content-pack.sh`, khai ở `project.yml`) chép `content/.build/pack` (`SK_CONTENT_PACK_DIR`) vào bundle thành `pack/` **mỗi lần xcodebuild**, xoá gói cũ trước; unit test (`EmbeddedPack`, `PackVoiceTests.builtPack`) và UI test (`LessonFixture`) cũng đọc thẳng `content/.build/pack`. Việc ios-dev: (a) chạy lại build + test một lượt khi có slot simulator (không cần `bootstrap.sh`, không đổi Swift: gói không có block hay trường mới, `min_app_version` vẫn 0.4.0); (b) tuỳ chọn: sửa chú thích hash cũ `2159434a3473` trong `ContentPackTests.swift` dòng 63 và `ArrangeFitTests.swift` dòng 189 thành `3d5e5f925b61` (chỉ là chữ trong comment/thông báo, không assert); (c) thử nhanh không cần rebuild: `-SKContentPack <đường dẫn tuyệt đối content/.build/pack> -SKSyncOff YES` (bản Debug, kèm `-SKMuteAudio YES`).
- **File trong git đổi thêm ở lượt 6b:** `tools/content-cli/tts-vi/variants.json` (+19 dòng, câu Tô-lê-mê; tổng +6901 so với HEAD). Ngoài git: `content/.build/{json,tts,pack}`, `content/.audio`, `content/.build/tts/vi-asr-flags-sk102.md`.

## ios-dev test nghiệm thu (lượt 6)

Gói nhúng `3d5e5f925b61` (build phase `embed-content-pack.sh` tự chép). Không đổi code app; chỉ thêm test. `xcodegen generate` + `xcodebuild build-for-testing -destination 'generic/platform=iOS Simulator' -derivedDataPath /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l6-content-dd`: **`** TEST BUILD SUCCEEDED **`** (chưa chạy test, chưa boot simulator).

- `apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift` (mới): `testTopicOnTheMapEightLessonsInOrder` (Home → Scientist → #1 không "Coming soon" → 8 dòng `topic.lesson.1…8`, nhãn "Lesson n: <tên VI syllabus n>", không dòng "soon"); `testLesson2WithExperimentToReward` (bài 2, có thí nghiệm, tới Thưởng); `testLesson3NoExperimentToReward` (bài 3, `order_sequence` q4, tới Thưởng); `testLesson8CapstoneToReward` (bài 8 capstone); `testLesson4Paragraph5WithVIFits` (bài 4 đoạn 5 bật VI: **assert** khung đoạn bắt đầu trên màn, dòng VI cuối và đáy khung nằm trên hàng nút dưới, không vuốt; in và đính kèm số đo `sk102-40-fit`). Cũng chứa helper dùng chung `PackPlay` (launch tắt tiếng, Khởi động, trả lời đúng mọi format kể cả `order_sequence`/`arrange_board`, bảng `arrange_board`, mở chủ đề trên bản đồ, kiểm dòng bài).
- `apps/ios/ScienceKidsUITests/SK095PlantsUITests.swift` (mới, SK-095): `testTopicOpensNineLessons`, `testLesson1BasketsToReward` (giỏ), `testLesson9ArrangeBoardToReward` (`arrange_board` axis).
- `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift`: thêm `builtPackEveryLessonDecodes` (mọi bài của mọi `pack.json` decode bằng `ContentDecoder`, `skipped` rỗng, có trong library; Scientist #1 = 8 bài, Discoverer #11 = 9 bài). Trước đó chỉ kiểm `rejected` (cấp chủ đề), một bài không decode chỉ bị log. Chú thích hash cập nhật ở đây và `ArrangeFitTests.swift:189`.
- Đáp án, khoá thẻ, tên bài đọc từ `content/.build/pack` và `content/syllabus.json`, không chép vào test.

**Lệnh cho tester (iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, KHÔNG iPhone 16 Pro), chạy một lần:**

```sh
cd apps/ios
xcodebuild test-without-building \
  -xctestrun /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l6-content-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -only-testing:ScienceKidsUITests/SK102ScientistTopic1UITests \
  -only-testing:ScienceKidsUITests/SK095PlantsUITests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:LessonPlayerTests/ArrangePackTests
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```

Ảnh màn ra file: thêm `TEST_RUNNER_SK_SHOT_DIR=<thư mục>` trước lệnh. Bản build đã là gói `3d5e5f925b61`; nếu dev build gói lại thì chạy lại `build-for-testing` cùng derivedData trước khi test.

Còn chưa chắc: (1) thời gian dài, 8 test UI × một lần mở app; (2) `testLesson4Paragraph5WithVIFits` nay **fail** nếu đoạn 5 còn thiếu chỗ (SK-101 chỉ log) — fail thì gửi số đo trong log cho content-editor/ios-dev; (3) dòng bài trên màn Chủ đề so tên VI (hồ sơ Song ngữ hiện tên VI).

## Tester (02/12 lượt 6)

Gói nhúng `3d5e5f925b61` (`content/.build/pack/catalog/v1/manifest.json`), chủ đề này `ba0803d731a3`. Không chạy `build`/`tts`, không sửa code sản phẩm. Một lượt simulator duy nhất, iPhone 16 `3E0435D8-…`, xong `xcrun simctl shutdown all` (đã xác nhận không còn máy booted).

**Pipeline (chạy lại từ repo, không tin số của dev)**
- `validate ../../content/scientist/he-mat-troi-va-trong-luc --min-app-version 0.4.0 --topic-summary`: exit 0 · 9 file · **0 lỗi · 9 cảnh báo** (chỉ `md_needs_check`). Lộ trình row·axis·stack·row·stack·axis·cycle·row (4 dạng), bậc 1·1·2·2·2·2·2·4, **0 cảnh báo cấp chủ đề** → `topic_route_missing` 0, `topic_route_mismatch` 0, không `experiment_topic_count` (3/8 bài có thí nghiệm, trong khoảng 1–4), `required_formats` đủ.
- `images check ../../content/images/scientist/he-mat-troi-va-trong-luc`: 8 file · lệch khung 0 · **`image_small` 0** · `image_reused` 0.
- `sh tools/content-cli/scripts/check-pack.sh content/.build/pack`: **exit 0 · OK** · 23/23 pack.json `"brief"` 0 · **audio thiếu file 0** · en 15304 / vi 15667 khớp manifest · **2893 ảnh kiểm JPEG, metadata, credit, giấy phép: lỗi 0**. Log: `…/scratchpad/tester-checkpack.txt`.

**Rà nội dung (tester tự kiểm, script riêng, không dùng validate)**
- Cấu trúc quiz 8/8 bài: 6 câu, DOK `1·2·2·2·3·3` = `dok_mix [1,3,2]` của `rules.json › scientist`, câu 1 DOK 1, **đúng 1 câu misconception**, số lựa chọn trong khoảng → 0 vi phạm.
- Song ngữ: 0 chuỗi thiếu `en` hoặc `vi` trong cả chủ đề; mọi hình có `alt.en` + `alt.vi`.
- Hình: mọi câu hỏi, lựa chọn, thẻ bank, đoạn đọc, bước thí nghiệm, lựa chọn Dự đoán/Quan sát, câu hỏi mở đều có hình → 0 chỗ thiếu.
- Giấy phép 8 file chọn ảnh: chỉ `Public domain` 27, `CC0 1.0` 14, `CC BY 2.0` 11, `CC BY 4.0` 7, `CC BY 3.0` 2 — **không CC BY-SA, không NC/ND**, 0 mục thiếu credit.
- Tên EN/VI và thứ tự 8 bài khớp từng chữ với `content/syllabus.json` (so bằng `lesson_id` ↔ gói): 0 lệch.
- **An toàn thí nghiệm (bài 2, 4, 6):** đồ dùng đều trong `material_ids` (`book`, `paper` · `torch`, `squared_paper`, `pencil`, `ruler` · `ball`, `seeds`, `salt`, `ruler`); không chữ nào trong `banned`; không bước nào bảo nếm, ngửi, ăn, chụp, quay, gửi; không bài nào dùng kéo (nên không cần `adult.*` cho kéo); `adult.*` có ở bước thả đồ (bài 2 bước 1, 2), bước cầm đèn (bài 4 bước 2, 3), bước đi xa (bài 6 bước 3). Các chỗ grep bắt được "nếm/ngửi/cái kéo/photo" đều là ghi chú cho dev, nghĩa "lực kéo", hay "ảnh chụp từ vũ trụ" trong đoạn đọc — không phải chỉ dẫn cho bé.
- **Ảnh Trái Đất nhìn từ vũ trụ** (xuất từ gói, xem bằng mắt): bài 6 `earthrise` (Apollo 8, Trái Đất nhỏ, chỉ mây và biển), bài 7 `read_p5` (DSCOVR EPIC, thấy Thái Bình Dương và Bắc Mỹ), bài 8 `read_p3` (ISS, rìa khí quyển, không bờ biển nhận ra được) — **không ảnh nào thấy Đông Nam Á hay Biển Đông**. Đạt luật bản đồ.
- Đọc kỹ bài 5 và bài 8 (đoạn đọc + quiz): nội dung đúng, chữ hợp 9–11 tuổi, không chỗ nào sai khoa học rõ ràng.

**App — một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, bản DEBUG tắt tiếng (SK-113, `SKApp.make()` đặt `SK_MUTE_AUDIO=1`; đã kiểm 3 file test không dùng `XCUIApplication()` trần).** `find apps/ios content/.build/pack -newer <xctestrun>` **trống** → bản build đúng gói `3d5e5f925b61`.

```
xcodebuild test-without-building -xctestrun …/l6-content-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -only-testing:ScienceKidsUITests/SK102ScientistTopic1UITests \
  -only-testing:ScienceKidsUITests/SK095PlantsUITests \
  -only-testing:ScienceKidsUITests/SK101ScientistUITests \
  -only-testing:ContentKitTests/ContentPackTests      → EXIT 0
```

| Bộ | Kết quả |
| --- | --- |
| `SK102ScientistTopic1UITests` | **5/5 passed** · `testTopicOnTheMapEightLessonsInOrder` 7,6 s · `testLesson2WithExperimentToReward` 110,7 s · `testLesson3NoExperimentToReward` 91,2 s · `testLesson8CapstoneToReward` 96,6 s · `testLesson4Paragraph5WithVIFits` 31,3 s |
| `SK095PlantsUITests` | **3/3 passed** (xem SK-095) |
| `SK101ScientistUITests` | **3/3 passed** · `testExperimentAllTheWay`, `testReadThenLaterThenOpenQuestion`, `testSampleLessonFromTheMap` — không hồi quy với gói mới |
| `ContentKitTests/ContentPackTests` | **15/15 passed**, trong đó `builtPackEveryLessonDecodes` **chạy thật** (0,4 s, không bị skip) |

- **Nợ SK-101 đã hết:** `SK102 fit (window 393×852 pt) lesson 4 paragraph 5 + VI: card 174–738, subtitle bottom 720, bottom row top 745, gap 24 pt` — đoạn 5 bật VI nằm trọn trên màn, **không phải cuộn**, còn thừa 24 pt tới hàng nút.
- Log đầy đủ: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/tester-uitest.txt`.

**Kết luận: ĐẠT** (commit cùng SK-115).

**Còn mở → dev/pm (không chặn commit, chặn "done")**
1. **Lỗi (nhẹ, tiêu chí viết rõ):** `docs/cho-duy.md` mục 8 **chưa có** dòng cho lượt này. Tái hiện: `grep -n "sk102\|sk095" docs/cho-duy.md` → chỉ ra dòng SK-101 cũ. Mong đợi: một dòng "Thêm 02/12 (SK-102): 79 clip VI còn cờ, danh sách `content/.build/tts/vi-asr-flags-sk102.md`" (và dòng tương tự cho SK-095). Vùng của pm nên tester không sửa.
2. **Góp ý:** thẻ sưu tầm "Ga-ni-mét" (bài 7) — lượt này chạy bằng bản tắt tiếng nên **chưa nghe được**; vẫn là việc nghe tay của dev/content-editor như ghi ở lượt 6b.
3. **Góp ý:** 9 file còn `md_needs_check` (79 dòng `[CẦN KIỂM]`) — chờ duyệt chuyên môn, không chặn build nhưng chặn phát hành.
