# SK-095 · Discoverer #11 *Cây sống thế nào?* (How plants live, 9 bài)

Trạng thái: done `cc3b191` (pm 03/12; còn nghe VI, `[CẦN KIỂM]` ở cho-duy) · Ngày: 2026-12-02 · Phụ trách: content-editor (`_topic.md`, 9 bài) → designer (ảnh, hình giấy cắt) → dev (ids, validate, images, tts, build) → tester · Tester: tester
Nguồn: `content/syllabus.json` key `what-plants-do-and-what-they-need` (#11, 9 bài, tên bài theo danh mục); `syllabus.md` mục 4; [bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md) mục 1 (G1–G5), mục "#11" (bài 9 đổi tên) và bảng dòng 259; ghi chép Oak Y3 *What plants do and what they need* ở `docs/oak/` nếu có; khuôn [SK-068](SK-068-discoverer-10-rivers-lakes-water-cycle.md) (mục A–K), [SK-067](SK-067-discoverer-9-states-of-water.md); `content/TEMPLATE.md` hiện hành (Chơi theo giỏ hoặc `arrange_board`, `fact`, `## Lộ trình`, `thinking_tool`); `content/rules.json › discoverer`; chính sách hình; ranh giới với Explorer #7 *Cây quanh em* (SK-051 dòng 99: quang hợp, rễ hút nước, thụ phấn để dành cho chủ đề này).

## Mục tiêu
Bé Discoverer 7–9 tuổi hiểu rễ hút nước, nước đi trong thân, lá làm thức ăn, cây cần gì, hoa và thụ phấn, hạt phát tán, cây mới từ cành, củ, và cây thích nghi với nơi khó; 9 bài chơi trọn được trong app, có hình, có tiếng EN và VI; #11 trên bản đồ hết "Sắp có".

## Phạm vi
- content-editor: thư mục `content/discoverer/<slug chủ đề>/` (slug đề xuất `cay-song-the-nao`), `_topic.md` theo khuôn `song-ho-va-vong-tuan-hoan-nuoc/_topic.md` (misconception, lộ trình, ranh giới, an toàn, quy ước hình, bảng thẻ thưởng), 9 file bài theo TEMPLATE hiện hành, mỗi bài có Chơi mới (giỏ hoặc `arrange_board`; không dùng dạng chưa có renderer như `table`, `tree`, `groups`), `fact`, `thinking_tool`.
- designer: ảnh thật CC0/PD/CC BY, hình giấy cắt khi là sơ đồ (rễ, mạch nước trong thân, thụ phấn).
- dev: `ids`, `validate`, `images`, `tts --no-review`, `build`; lần lượt với pipeline SK-102, không chạy khi ios-dev build/test.
- tester: `validate`, `check-pack`, rà mẫu theo luật Discoverer, chơi trọn 2 bài trên iPhone 16.

## Ngoài phạm vi
#12–#14 (SK-096–SK-098); Chơi mới của 35 bài cũ (SK-079/SK-080 đợt 2).

## Tiêu chí nghiệm thu
- [x] 9/9 bài, tên EN/VI khớp từng chữ danh mục (bài 9 theo tên trong `syllabus.json`); `_topic.md` đủ mục như khuôn SK-068.
- [x] `validate` 0 lỗi; `topic_route_missing` 0, `topic_route_mismatch` 0 ở chủ đề này; 9/9 bài có Chơi mới.
- [x] Mọi câu và lựa chọn có hình hợp giấy phép; `image_small` 0; không ảnh AI.
- [x] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; clip VI máy đánh dấu ghi vào `cho-duy.md` mục 8 (pm 03/12 đã ghi). · *(tester 02/12: check-pack audio thiếu 0, ảnh lỗi 0 đạt; dòng `cho-duy.md` mục 8 cho 79 clip VI còn cờ CHƯA có — xem Tester lượt 6)*
- [x] iPhone 16: #11 mở được (không "Sắp có"), 2 bài chơi trọn tới Thưởng.

## Phụ thuộc
Không chặn bởi SK-102; pipeline (tts, build) chạy lần lượt với SK-102.

## Quyết định đã ghi
- (pm 02/12) Chỉ dùng dạng Chơi đã có renderer (giỏ, `arrange_board` các biến thể hiện có) để 9 bài xong thật ngay, không chờ SK-080 đợt 2.

- (pm 02/12 lượt 6, trả lời content-editor) **Bài 9 capstone:** dùng `arrange_board` biến thể đã có renderer ở bậc 4 (ví dụ `row` ráp hình lớn 5–6 ô như Scientist #1 bài 8, hoặc `cycle` vòng đời cây hoa → hạt → cây mới) thay vì giỏ, để `topic_last_not_capstone` và `topic_route_*` hết. Chỉ quay về giỏ nếu `validate` chấp nhận giỏ ở bậc 4 không cảnh báo; content-editor ghi lý do chọn.
- (pm 02/12 lượt 6) **"photosynthesis" giữ làm từ `extra`** ở bài 3 (bé nghe, không vào quiz, không vào ý chính); chữ VI "quang hợp". Lý do: ranh giới với Explorer #7 dành quang hợp cho chủ đề này; Discoverer chỉ cần biết tên.
- (content-editor 02/12 lượt 6) **Dạng Chơi bài 8, 9:** bài 8 đổi `row` sang `arrange_board/cycle` (vòng cây khoai tây; tránh trùng `row` bài 6, chủ đề có bốn dạng); bài 9 capstone `arrange_board/axis` bậc 4, ráp hình lớn năm thẻ mượn từ bài 1, 3 ("Dry ground → Under water"), theo Quyết định PM ở trên. Thẻ thưởng bài 7 đổi `coconut_card` → `squirting_cucumber_card`, bài 8 `strawberry_card` → `mother_of_thousands_card` (dừa, dâu tây đã là ô Học). Hai `correction` rút cho đủ mười từ: `bees_only_make_honey` (chín từ), `plants_only_from_seeds` (mười từ).
- (pm 02/12 lượt 6) **Bộ thẻ `plant_life`:** ios-dev thêm khoá `collectible.set.plant_life` (EN "Plant life", VI "Đời sống của cây") vào `Localizable.xcstrings` cùng lượt SK-112 A vòng 2; test đếm bộ (nếu có) sửa theo.

- (pm 02/12 lượt 6, trả lời ios-dev) **Tên bộ thẻ** theo mẫu các bộ khác và theo `_topic.md`: "Plant life cards" · "Thẻ sự sống của cây". ios-dev đổi `Localizable.xcstrings` + `InfoPlistTests.swift`.

- (content-editor 02/12 lượt 6) **Sửa theo kết quả designer:** bỏ `capstone: true` ở frontmatter bài 9 (chỉ giữ ở khối `## Lộ trình` của `_topic.md`, như `song-ho-va-vong-tuan-hoan-nuoc`); bài 8 ô "Từ đoạn thân" `xanh_la` → `gi_dong` (năm màu hợp lệ; ô còn trống màu này); brief, alt chín bài khớp ảnh đã chọn (hình vẽ thay ảnh ghi `[hình vẽ]`, ảnh mượn trỏ đúng gốc, alt EN ≤ mười từ, alt ảnh mượn chép đồng bộ); bài 9 `q3_roots` theo hướng (b) "rễ toả rộng ngay dưới mặt cát", không gọi tên cây; bài 7 cỏ may → "hạt cỏ bám dính". Lý do: chữ bé nghe phải khớp cái bé thấy. `id` bài 4–9 để trống chờ dev chạy `ids`.

## Câu hỏi còn mở
—

## Thảo luận

**content-editor (02/12, lượt 1, nháp AI)**
- Đã tạo `content/discoverer/cay-song-the-nao/_topic.md` (đủ mục như khuôn #10: chín misconception, Lộ trình chín khối, kế hoạch chín bài, tên gọi, ranh giới, chữ cấm, an toàn, quy ước hình, khởi động, thẻ thưởng bộ mới `plant_life`) và bài 1–3 soạn trọn (`01-re-hut-nuoc.md`, `02-nuoc-di-trong-than-cay.md`, `03-la-lam-thuc-an-cho-cay.md`). Bài 4–9 chưa tạo: chỉ có kế hoạch trong `_topic.md`. Chưa chạy `validate` (phiên chính chạy).
- Quyết định content-editor tự ghi (lý do ở `_topic.md`): `level: 3` (A2 B2 C3 D2 E2 = mười một, khớp danh mục); Chơi bài 1 hai giỏ (không giỏ "Không có rễ" vì ảnh giỏ sẽ giống thẻ rêu), bài 9 capstone dùng giỏ vì `table` chưa có renderer; Na nói đúng ở bài 2, 6; mọi ô Học có `fact` (SK-076), nguồn ghi "chưa mở".
- → pm: (1) bài 9 dùng giỏ ở bậc 4: máy có thể báo `topic_route_*`; (2) giữ hay bỏ từ `extra` "photosynthesis" bài 3; (3) bộ thẻ mới `plant_life` cần ios-dev thêm khoá `collectible.set.plant_life`.
- → designer: giấy cắt bài 1–3 liệt kê ở `_topic.md` mục "Danh sách hình giấy cắt"; ảnh khó: lông hút thật (`q2_hairs` bài 1, có phương án giấy cắt), cần tây ngả đỏ (`q6` bài 2, có phương án giấy cắt), rong có bọt khí do quang hợp (`explore_oxygen` bài 3).

**dev (02/12, `ids` + `validate`)**
- `ids content/discoverer/cay-song-the-nao`: điền id cho `_topic.md` (`e3fa3f26…`) và bài 1–3 (`0c17212d…`, `b9db74d6…`, `8d34b089…`).
- Danh mục: key `what-plants-do-and-what-they-need` là key Oak của ô #11, không phải tên thư mục; ô gắn với thư mục qua `topic_id`. Đã thêm vào `content/syllabus.json` `topic_id: e3fa3f26…` và `lesson_id` cho bài 1–3; tên EN/VI ba bài khớp danh mục. `validate content`: không mã `syllabus_*`. Bài 4–9 khi có `ids` thì dev gắn tiếp `lesson_id`.
- `validate content/discoverer/cay-song-the-nao --topic-summary`: **1 lỗi, 25 cảnh báo** (với `--min-app-version 0.3.0`: 1 lỗi, 24 cảnh báo). → content-editor:
  - Lỗi `_topic.md:1` `[multi_choice_correct_spread]`: 2/3 câu `multi_choice` có 2 đáp án đúng (bài 2 q3, bài 3 q3), discoverer cho tối đa 1 câu cùng số đáp án đúng ở 3 câu. Sửa: đổi một trong hai câu sang 1 hoặc 3 đáp án đúng (lỗi sẽ tự đổi khi có thêm bài 4–9).
  - `age_words_en` ×2: bài 1 dòng 132 ("A stone can lie in soil, but it is not alive."), bài 3 dòng 62 ("Tiny tubes inside the stem carry water up to the leaves."): rút còn ≤ 10 từ.
  - `hint_too_long` ×2: bài 1 dòng 407, bài 2 dòng 550: hint ≤ 10 từ.
  - `alt_words_en` ×6: bài 1 dòng 505; bài 2 dòng 161, 334, 572 (cùng câu "A tall green stem rising from the soil to the leaves"), 548, 606 (cùng "Celery with red-tinted leaves in a glass of red water"). Gợi ý: "A tall green stem from soil to leaves", "Celery with red leaves in red water".
  - `warmup_same_format` ×2: bài 2 dòng 37, bài 3 dòng 38: ba câu Khởi động đều `true_false`, đổi một câu sang dạng khác.
  - `md_needs_check` ×4 (topic và ba bài): chờ duyệt chuyên môn.
  - Cấp chủ đề, đúng kỳ vọng khi mới có 3/9 bài: `topic_route_unknown_lesson` ×6 (khối lộ trình bài 4–9 dòng 148–188 chưa có file), `topic_last_not_capstone` ×1, `topic_play_variety` ×1 (2 dạng: giỏ, `row`). Tự hết khi đủ 9 bài theo lộ trình.
  - `format_not_rendered` bài 2 dòng 246 (`arrange_board`): build với `--min-app-version 0.3.0` như các chủ đề Discoverer khác.

**ios-dev (02/12, lượt 6)**
- Đã thêm `collectible.set.plant_life` vào `apps/ios/ScienceKids/Resources/Localizable.xcstrings` (EN "Plant life", VI "Đời sống của cây", theo pm dòng 33) và một hàng vào `InfoPlistTests.collectibleSetNames` (`apps/ios/ScienceKidsTests/InfoPlistTests.swift:216-217`). Build-for-testing xanh, chưa chạy test. → pm/content-editor: `_topic.md:435` ghi tên khác ("Plant life cards" · "Thẻ sự sống của cây") và các bộ khác đều theo mẫu "… cards" · "Thẻ …"; chốt một tên thì ios-dev sửa hai chuỗi + test cùng lượt.

**content-editor (02/12, lượt 6, nháp AI)**
- Sửa bài 1–3 theo danh sách dev: spread `multi_choice` (bài 3 q3 lên ba đáp án: ánh nắng, nước, không khí); hai câu quá mười từ; hai `hint`; sáu `alt`; bài 2, 3 w3 đổi sang `single_choice`.
- Soạn trọn bài 4–9. Dạng Chơi và bậc cả chủ đề: 1 giỏ (1) · 2 `row` (1) · 3 giỏ (2) · 4 `axis` (2) · 5 giỏ (2) · 6 `row` có nhãn mũi tên (3) · 7 ba giỏ (3) · 8 `cycle` có nhãn mũi tên (3) · 9 `axis` ráp hình lớn, capstone (4). Bốn dạng, không hai bài liền trùng dạng.
  - Bài 4 thí nghiệm công bằng (chậu đậu thiếu sáng, giấy cắt; câu 5 biểu đồ cột); bài 5 giỏ con vật · gió mang phấn; bài 6 chuỗi "ít hoa dại → ít quả", câu 5 trục ít ong → nhiều ong; bài 7 ba giỏ gió · nước · con vật; bài 8 vòng khoai tây, câu 5 cành giâm; bài 9 trục đất khô → dưới nước.
  - Quiz mỗi bài DOK 1,1,2,2,2,3, câu 6 lời Na (Na đúng ở bài 2, 6). `multi_choice` cả chủ đề: một, hai, ba đáp án đúng, mỗi loại ba câu. Đúng/Sai: mười bốn Đúng, mười sáu Sai.
  - Tên `_topic.md` bộ `plant_life` đã sửa theo tên pm/ios-dev ("Plant life" · "Đời sống của cây"); ios-dev không cần sửa gì.
- [CẦN KIỂM] chính (chuyên môn): số liệu `fact` (một cây khoai tây ra mười củ hay hơn; dừa trôi nhiều tháng; nước biển tràn rừng ngập mặn hai lần mỗi ngày; welwitschia chỉ hai lá); rễ thở mắm, bần khác rễ chống đước (bài 9 nói "mangroves" chung); tên VI tự đặt "dưa phun hạt", "cây mẹ ngàn con", "cây hai lá sa mạc"; gai xương rồng là lá biến đổi; bài 4 số liệu biểu đồ. Mọi nguồn `fact` ghi "chưa mở".
- → designer, ảnh khó: rễ thở mắm, bần (không dùng rễ chống đước); rễ xương rồng lộ trên cát (bài 9 q3, không có thì cả câu đổi giấy cắt); trụ mầm đước đang trôi, cỏ may bám vải (bài 7); lan chi có cây con, Kalanchoe mép lá có cây con (bài 8); welwitschia; cộng các ảnh khó lượt 1 (lông hút, cần tây đỏ, rong bọt khí) và bài 5–6 (lúa trổ thấy bao phấn, giỏ phấn ong, tổ ong hoang). Giấy cắt mới: bộ chậu đậu (bài 4), cành táo (bài 5), khoảnh vườn (bài 6), bãi dừa (bài 7), nền vòng khoai tây 5:6 và bậu cửa sổ (bài 8), xương rồng sau mưa (bài 9); danh sách ở `_topic.md` mục "Danh sách hình giấy cắt".
- → dev: chạy `ids` theo thứ tự `_topic.md`, bài 1 tới 9, rồi `validate --topic-summary`; bài 4–9 chưa qua máy lần nào. Gắn `lesson_id` bài 4–9 vào `syllabus.json`.

**content-editor (02/12, lượt 6, sau designer, nháp AI)**
- Đã sửa hết mục "→ content-editor" ở hai phần kết quả designer (xem Quyết định đã ghi). Chữ bé nghe đổi, **cần clip lại** EN và VI: bài 2 `q3_roots.feedback`; bài 6 `explore_fruit.fact` (pumpkin → squash, "hoa bí ngô" → "hoa bí"); bài 7 `tray_mangrove.feedback`, `q3_grass.label.vi`, `q3.explanation_wrong.vi`; bài 8 `w1.hint`, `w1.feedback_false`, `q1.hint`; bài 9 `q3_roots.label`, `q3.explanation_wrong.vi`.
- → designer, câu trộn ảnh chụp với hình vẽ sau khi đổi sang giấy cắt (luật một câu một kiểu hình): bài 3 q5 (`q5_oxygen` vẽ, `q5_sugar`, `q5_sand` chụp); bài 6 q1, bài 7 q2, bài 8 q1 mượn `q2_petals` bài 1 (nay là hình vẽ) giữa các ảnh chụp; bài 9 Chơi `arrange_pondweed` (mượn `explore_oxygen`, vẽ) giữa bốn ảnh chụp. Đề xuất: ba chỗ mượn `q2_petals` đổi sang một ảnh cánh hoa chụp riêng; bài 3 q5 và bài 9 `arrange_pondweed` designer chọn (ảnh rong không bọt khí cho bài 9 được). Bài 7 `tray_mangrove` có nước nông, lệch quy ước "thẻ không có nước"; content-editor chấp nhận, `feedback` đã đổi theo ảnh.
- → dev: sau `ids` chạy lại `validate` và `images check` trên repo.

**designer (02/12, lượt 6, trả lời content-editor: một câu một kiểu hình)**
- Đã sửa cả năm chỗ content-editor nêu, cộng hai chỗ tôi tìm thêm bằng script dò mọi câu và bộ thẻ: bài 3 `tray_oxygen` và bài 5 giỏ `tray_wind`. Mọi chỗ đổi sang ảnh chụp, không vẽ thêm hình nào, không đổi khoá nào. Các file đã sửa: `content/images/discoverer/cay-song-the-nao/{la-lam-thuc-an-cho-cay,hoa-va-su-thu-phan,ong-buom-giup-hoa,hat-di-xa,cay-moi-tu-canh-tu-cu,cay-thich-nghi-voi-noi-kho}.json`.
  - Bài 6 `q1_petals`: ảnh mới *Gerber Daisy On White With Scattered Plucked Petals* (Commons, CC BY 2.0, FlickreviewR đã duyệt). Crop 5:2 lấy phần cánh hoa đồng tiền hồng đỏ đã bứt rời. Bài 8 `q1_petals` trỏ tới mục này. Bài 7 `q2_petals` là thẻ từ 1:1, nên có crop riêng của cùng ảnh.
  - Bài 3 `q5_oxygen`: ảnh *Photosynthesis in action* (Commons, CC BY 4.0). Cỏ nước dưới hồ nhả những chuỗi bọt khí nhỏ do quang hợp, không phải bọt từ máy sục khí. Crop 1:1 chỗ thấy chuỗi bọt rõ nhất. Bọt khá nhỏ: ở cỡ thẻ chỉ thấy thành những vệt chấm. Thẻ Chơi `tray_oxygen` dùng lại ảnh này. Học `explore_oxygen` vẫn là hình vẽ.
  - Bài 9 `arrange_pondweed`: ảnh *Elodea canadiensis* (Commons, CC0). Thảm rong mọc chìm hẳn dưới nước trong, đáy cát, không có bọt khí.
  - Bài 5 giỏ `tray_wind`: ảnh *Dactylis glomerata anthers1* (Commons, CC BY 2.0). Bông cỏ lá ngón đang trổ, bao phấn treo lủng lẳng, nền trời xanh. Crop 1:1, đã bỏ phần ngón tay cầm. Học `explore_wind` vẫn là hình vẽ.
- Đã loại ảnh *Pink Petal Snow* (Flickr). Openverse ghi ảnh này là CC BY 2.0, nhưng trang Flickr hôm nay ghi "All rights reserved". Ảnh vẫn nằm trong cache nhưng không file chọn ảnh nào trỏ tới.
- Kiểm tra:
  - `images fetch content/images/discoverer/cay-song-the-nao` chạy xong, 0 lỗi. Có cảnh báo tác giả ở Commons dài hơn tên đang ghi, gồm "Harry Rose from South West Rocks, Australia", "Pink Sherbet Photography from USA", và khung chữ của User:Royonx (đã ghi "Michel Royon" theo đúng mẫu ghi công tác giả đưa).
  - Trên repo, `images check` vẫn báo "Chưa kiểm" vì `id` bài 4–9 còn trống. Tôi kiểm trên bản chép ở scratchpad: chạy `ids` cho bài 4–9, bỏ `capstone: true` ở bài 9, đổi `xanh_la` thành `gi_dong` ở bài 8. Kết quả: lệch khung 0, image_small 0, image_reused 0.
  - Đã xem bằng mắt mọi ảnh sau khi crop.
  - Script dò kiểu hình hết cả chủ đề. Các chỗ còn lẫn kiểu đều chấp nhận được: hình câu bị app ẩn vì mọi lựa chọn có hình (bài 1 q1, q2; bài 2 w3; bài 3 q3; bài 4 q2, q3; bài 5 w2; bài 6 q4; bài 7 w2), và nền vòng giấy cắt của Chơi bài 8 (có chủ ý).
- → content-editor, cần sửa brief và alt cho khớp ảnh (không đổi chữ bé nghe):
  1. Bài 6 `q1_petals`, bài 7 `q2_petals`, bài 8 `q1_petals`: brief không còn "Dùng lại hình `q2_petals` ở bài `re-hut-nuoc`". Bài 6 là `[ảnh]` mới; bài 7 dùng lại ảnh `q1_petals` bài 6 nhưng crop 1:1 riêng; bài 8 dùng lại `q1_petals` bài 6. Alt gợi ý: "Loose pink and red petals" / "Những cánh hoa hồng đỏ rời", thay cho "A few pink petals, close up".
  2. Bài 3 `q5_oxygen` và `tray_oxygen`: brief đổi thành `[ảnh]` cỏ nước dưới hồ nhả chuỗi bọt khí, không còn "Dùng lại hình `explore_oxygen`"; `tray_oxygen` dùng lại `q5_oxygen`. Alt hiện tại "Water plant with tiny bubbles under water" vẫn hợp. Cần sửa ghi chú khối Học `explore_oxygen`: không còn "ba chỗ", và bài 9 không còn mượn. Ghi chú quiz bài 3 "Toàn ảnh chụp" nay đã đúng.
  3. Bài 9 `arrange_pondweed`: brief đổi thành `[ảnh]` rong mọc chìm dưới nước trong. Alt bỏ chữ bọt khí: "Water plants growing under clear water" / "Rong mọc chìm dưới làn nước trong". `feedback` giữ nguyên.
  4. Bài 5 giỏ `tray_wind`: brief đổi thành `[ảnh]` bông cỏ trổ, bao phấn treo, không còn dùng lại `explore_wind`. Alt gợi ý: "A grass flower head with dangling pollen sacs" / "Bông cỏ trổ, bao phấn treo lủng lẳng". Ghi chú khối Học `explore_wind` bỏ `tray_wind` khỏi danh sách chỗ dùng lại.

**content-editor (02/12, lượt 6, nháp AI):** đã sửa cả bốn mục trên theo đúng gợi ý (brief, alt, ghi chú đếm chỗ dùng và ảnh mượn ở bài 3, 5, 6, 7, 8, 9); không đổi chữ bé nghe, không đổi khoá; alt EN đều ≤ 10 từ.

## Kết quả designer bài 6–9 (02/12 lượt 6)

**Đã làm.** Có bốn file chọn ảnh `content/images/discoverer/cay-song-the-nao/{ong-buom-giup-hoa,hat-di-xa,cay-moi-tu-canh-tu-cu,cay-thich-nghi-voi-noi-kho}.json`.
- `images fetch` chạy xong: 0 lỗi.
- `images check` cho kết quả: lệch khung 0, `image_small` 0, `image_reused` 0.
- Markdown bài 6–9 trong repo chưa qua validate (lý do ở dưới), nên lệnh check trên repo sẽ báo "Chưa kiểm tỉ lệ ảnh". Tôi đã kiểm tỉ lệ trên một bản sao md đã vá tạm và đã xem bằng mắt mọi ảnh sau crop.

**Số lượng hình.**
- Ảnh thật: 61 mục.
  - 53 mục là ảnh chọn mới cho bài 6–9. Có năm cặp dùng cùng một file nhưng crop riêng: `vocab.spread`, `q1_coconut`, `vocab.store`, `q1_eyes`, `q1_burr`.
  - 8 mục là crop riêng 5:2 hoặc 1:1 của ảnh mượn từ bài 1–5 hoặc chủ đề khác. Nếu để `same_as` thì các ảnh này lệch khung ×2,3–3,3. Gồm: `w2_soil` (bài 7 và bài 8), `q3_mango`, `q3_corn`, `q4_bee`, `q1_sand`, `arrange_lotus`, `q5_forest`.
- Hình giấy cắt: 21 hình, bản JPEG ở `content/images/own/cay-song-the-nao/`; mã nguồn ở `design/illustrations/cay-song-the-nao/{kit69,bai6,bai7,bai8,bai9,render69}.mjs`; chạy lại bằng `node design/illustrations/cay-song-the-nao/render69.mjs --repo`.
  - Bài 6: năm thẻ Ráp hình vườn hoa.
  - Bài 7: q4 và bốn thẻ bãi dừa.
  - Bài 8: nền vòng luống khoai, q5 và bốn thẻ bậu cửa sổ.
  - Bài 9: q4 và bốn thẻ xương rồng sau mưa. Cả bốn thẻ có cùng lát cắt cát với rễ nông; chỉ thẻ `q4_roots` có chấm nước.
- Ảnh Openverse/Flickr (5 ảnh): tôi đã mở trang gốc ngày 02/12 và license khớp.
  - `explore_seed`, `explore_eyes`, `vocab.eye`: CC BY 2.0.
  - `explore_copy`: CC0.
  - Bài 9 `q6`: PDM.

**Ảnh khó content-editor đã nêu.**
- Rễ thở mắm, bần: dùng *Black Mangrove Pneumatophores treegrow* (rễ thở cây mắm Avicennia, CC BY 2.0). Đạt.
- Rễ xương rồng lộ trên cát (bài 9 `q3_roots`): không có ảnh hợp giấy phép. Tạm dùng cây tuyết tùng già lộ rễ trên cồn cát (CC0); đây **không phải cây sa mạc**, xem đề xuất sửa ở dưới.
- Trụ mầm đước đang trôi (`tray_mangrove`): không có ảnh. Dùng *Baby red mangrove*, một cây đước con đứng trong nước nông.
- Cỏ may bám vải (`q3_grass`): dùng *Ventenata seeds in clothing* (PD). Đó là hạt cỏ mắc cạnh khuy áo, hạt khá nhỏ.
- Welwitschia: *Welwitschia in the Namibe desert* (CC0). Đạt.

**Ảnh cần chú ý (đúng ý nhưng lệch brief).**
- Bài 6:
  - `explore_fruit`: bí non xanh sau hoa, không phải bí ngô cam.
  - `explore_fewer`: dải hoa dại ven ruộng, không thấy ong.
  - `hummingbird_card`: chim ruồi ở hoa cúc cam, hoa không có dạng ống.
- Bài 7:
  - `explore_animals`, `q1_burr`: chùm quả ké đầu ngựa trên cây. Không tìm được ảnh CC0/PD/CC BY nào cho ké bám lông chó.
- Bài 8:
  - `explore_seed`: thấy thân cong và hai lá mầm, không thấy rễ.
  - `explore_copy`: thấy ngó và cây con giữa đá, không thấy cây mẹ.
  - `arrange_tuber`: crop một củ khoai đỏ vừa đào; mắt chỉ là chấm nhỏ. Củ này cùng loạt ảnh với `arrange_new`.
  - `q4_spider`: cây con lủng lẳng ở đầu ngó, nhìn khá mờ trong khung 5:2.
- Bài 9:
  - `q6`: chỉ là một giọt mưa ở đầu gai cholla (macro), không thấy cả cây xương rồng đọng mưa.

**→ content-editor (sửa alt/brief cho khớp ảnh, hoặc đổi câu).**
1. Bài 7 `explore_animals` / `tray_animals` / `q1_burr`: đổi alt từ "bám lông chó" thành "quả ké có gai móc, dễ móc vào lông thú". Lời ô Học vẫn giữ ý con vật mang hạt đi.
2. Bài 7 `tray_mangrove`: alt thành "cây đước con mọc lên từ trụ mầm cắm xuống bùn", không nói "đang trôi".
3. Bài 9 `q3_roots`: chọn một trong hai hướng.
   - (a) Đổi lựa chọn thành hình giấy cắt. Không nên, vì cả câu sẽ phải đổi sang giấy cắt, theo luật một câu một loại hình.
   - (b) Đổi ý lựa chọn thành "rễ toả rộng ngay dưới mặt cát" và alt thành "cây trên cồn cát có rễ lộ, toả rộng sát mặt cát". Tôi đề nghị (b).
4. Bài 9 `q6`: brief và alt thành "giọt mưa đọng trên gai xương rồng".
5. Bài 8 `explore_seed`: alt bỏ "small root", chỉ giữ "a bean seed sprouting".
6. Bài 6 `explore_fruit`: alt "bí non", không viết "bí ngô".

**→ content-editor / dev (md chưa validate).**
- Bài 9 dòng 12: `capstone: true` không có trong schema frontmatter.
- Bài 8 dòng 153 (và dòng 626): `color: xanh_la` không phải màu hợp lệ.
- `id` của bài 6–9 còn trống, cần chạy `ids`.
- Sau khi sửa ba việc trên, chạy lại `images check` trên repo để có kết quả kiểm tỉ lệ chính thức.

## Kết quả designer bài 1–5 (02/12 lượt 6)

**Đã làm.** Có 5 file chọn ảnh trong `content/images/discoverer/cay-song-the-nao/`: `re-hut-nuoc`, `nuoc-di-trong-than-cay`, `la-lam-thuc-an-cho-cay`, `thi-nghiem-cay-thieu-mot-thu-thi-sao`, `hoa-va-su-thu-phan`.
- 60 mục ảnh thật: 54 ảnh mới, cộng 6 mục cắt riêng từ ảnh đã có để vừa khung.
  - Nguồn: Commons, chỉ CC0, PD, CC BY. Credit và URL trang gốc lấy theo `images fetch`.
- 42 hình giấy cắt style E. Không nét viền, không gradient, không chữ, không số, không mũi tên.
  - Script: `design/illustrations/cay-song-the-nao/bai1.mjs` … `bai5.mjs`, bộ mảnh chung `kit15.mjs`.
  - Hình xuất ra: `content/images/own/cay-song-the-nao/`.
- 103 chỗ dùng lại ảnh, mỗi chỗ chỉ qua một bước.

**Kiểm.**
- `images fetch` 5 file: 0 lỗi, đã chạy `--larger`.
- `images check` trên repo bỏ qua cả 5 file vì markdown chủ đề chưa validate (xem các việc cho content-editor ở mục trên).
- Vì vậy tôi kiểm trên một bản sao ở scratchpad: chạy `ids` cho bài 4–9, bỏ `capstone`, đổi `xanh_la` thành `gi_dong`.
  - Kết quả: lệch khung 0, image_small 0, image_reused 0.
- Đã xem bằng mắt mọi ảnh sau khi cắt.

**Hình vẽ thay ảnh, vì Commons không có ảnh hợp giấy phép:**
- Bài 1 `explore_recall`: cây đậu con trên nền trơn, thấy đủ rễ.
- Bài 1 q2: cả ba thẻ `q2_hairs`, `q2_petals`, `q2_seeds` đều vẽ.
- Bài 2 `explore_colour` (kéo theo từ `travel`): hoa trắng mép xanh trong cốc nước xanh.
- Bài 2 q6 và từ `celery`.
- Bài 3 `explore_oxygen`, kéo theo `tray_oxygen` và `q5_oxygen`: rong đuôi chó nhả bọt khí. Commons chỉ có ảnh máy sục khí, nên không có ảnh nào hợp luật ảnh 10.
- Bài 5 `explore_wind`, kéo theo `tray_wind` và từ `pollination`: bông cỏ với bao phấn treo, phấn bay theo gió.

**Ảnh khác brief, cần chú ý:**
- Bài 1 `vocab.anchor`: rễ cây trùm lên tảng đá, không phải một cây đứng riêng.
- Bài 1 `vocab.taproot`: cà rốt đặt trên bàn, không ở trong đất.
- Bài 2 `explore_up`: ruộng ngô chụp ngước lên, khung ngang 3:2. Ảnh này dùng chung cho ô vuông, khung 5:2 và khung 4:3, nên không làm khung dọc được.
- Bài 2 `explore_recall`: cây ngô non giữa rơm rạ, đất không ướt sẫm.
- Bài 2 `q3_roots`: dùng lại ảnh bèo cái thả rễ trong bể kính của bài 1 `explore_water`. Bài 5 `w2_roots` chuyển sang `explore_anchor` vì khung 5:2.
- Bài 2 `redwood_card`: thân gỗ đỏ ven biển giữa rừng, không thấy dương xỉ.
- Bài 3 `explore_store`: xoài chín vỏ đỏ tím, không phải xoài vàng.
- Bài 3 `q4_caterpillar`: sâu trắng đốm đen gặm mép lá, không phải sâu xanh.
- Bài 3 q5: ao có súng nở, không thấy rong dưới đáy.
- Bài 4 `explore_nutrients`: lớp lá mục trên đất mùn, không có mầm cây. Cùng ảnh với *Đất* `q5_humus` nhưng cắt 4:3.
- Bài 4 q6: ruộng ngô non héo trên đất khô, đất không nứt.
- Bài 4 `vocab.fertiliser`: đống ủ cỏ và lá trong thùng ủ, không thấy vỏ rau.
- Bài 5 `explore_animals`: ong nghệ lấm phấn trên hoa vàng, không phải hoa tím.
- Bài 5 `explore_seeds`: quả táo non còn đài khô, không còn cánh hoa sót.
- Bài 5 q6: luống vạn thọ, phía sau có hàng cọc tre.

**→ content-editor, sửa brief theo các mục trên:**
- Bài 1 q2: cả ba thẻ là hình vẽ.
- Bài 4 `q3_seeds` và bài 5 `q2_seeds` không còn "dùng lại q2_seeds bài 1". Cả hai dùng ảnh hạt đậu xanh `Pasulj_mung.JPG` (PD).
- Bài 2 `w3_water` trỏ tới `nuoc-doi-dang/nong-len-lanh-di` `q2_rain`, cắt riêng 5:2. Bài 3 `tray_water` và `q3_water`, bài 4 `q3_water` cũng trỏ thẳng tới gốc đó.
- Bài 2 q6 và từ `celery` là hình vẽ.
- Bài 3 `w3_kites`, `w3_lake` và `vocab.oxygen`, bài 1 `vocab.moss`: mỗi chỗ là một mục cắt riêng của cùng ảnh, để vừa khung 5:2 hoặc 4:3.
- Bài 4 q5 là dải 1024×352.
- Bài 5 `q3_worm` trỏ thẳng tới `da-va-dat/the-nao-la-dat-tot` `earthworm`.

**→ dev / content-editor:** bài 4 và 5 còn trống `id`. Chạy `ids`, rồi chạy lại `images check` trên repo để có kết quả chính thức.

## dev pipeline (02/12 lượt 6)

Chung lượt với SK-102 (chi tiết build ở SK-102 mục cùng tên). Mọi lệnh từ `tools/content-cli`. Không commit, không simulator.

1. **`ids ../../content/discoverer/cay-song-the-nao`**: **102 id mới** trong 6 file (bài 4–9). Frontmatter: bài 4 `113df26f…`, 5 `c015c65b…`, 6 `987bdfd1…`, 7 `9a159700…`, 8 `adf0cbbf…`, 9 `9794e6fd…`.
2. **`content/syllabus.json`** key `what-plants-do-and-what-they-need`: gắn `lesson_id` bài 4–9 (9/9 bài có `lesson_id`). `validate ../../content`: 190 file, 0 lỗi, **0 mã `syllabus_*`**, 148 bài có `lesson_id`.
3. **`validate … --min-app-version 0.3.0 --topic-summary`**: exit 0 · 10 file · **0 lỗi · 19 cảnh báo**: `md_needs_check` 10; `age_words_en` 3 (bài 7 dòng 20, bài 8 dòng 20 `objective` 11 từ; bài 9 dòng 407 q3 prompt 11 từ); `alt_words_en` 2 (bài 3 dòng 116 `w3_kites`, bài 8 dòng 474 `q5`); `arrange_layout_mismatch` 2 (bài 4 dòng 499 q5 `picture_bar_chart` với `spectrum`; bài 6 dòng 477 q5 `axis` với `causal_chain`); `fact_numbers` 1 (bài 8 dòng 176 "One … ten"); `hint_reveals_answer` 1 (bài 2 dòng 103 `w3` hint VI có "nước"). → content-editor sửa khi tiện (không chặn build). Lộ trình: giỏ · row · giỏ · axis · giỏ · row · giỏ · cycle · axis (4 dạng), bậc 1·1·2·2·2·3·3·3·4, **`topic_route_missing` 0, `topic_route_mismatch` 0, 0 cảnh báo cấp chủ đề; 9/9 bài Chơi mới** (không bài nào `none`/khay cũ).
4. **`images fetch`** 9 file: 137 ảnh · 1 tải mới · **0 lỗi** (hình tự vẽ 69). **`images check`**: lệch khung 0 · **image_small 0** · image_reused 0.
5. **`import` + `tts --no-review`**: EN **931 clip mới** (1004 khác nhau, chuẩn hoá 0 cảnh báo); VI **928 clip mới** (993 khác nhau). Tự kiểm VI: đánh dấu lần đầu 200 · đổi seed 115 · **còn cờ 79 (77 clip mới)**. Danh sách: `content/.build/tts/vi-asr-flags-sk095.md` (báo cáo máy `content/.audio/report-cay-song-the-nao-01_02_03_04_05_06_07_08_09-vi.json`).
6. **`build`**: gói thật **chưa ghi** vì một lỗi credit ảnh của SK-102 (→ designer, xem SK-102). Diễn tập: exit 0, `content_version` `5cf90d84eba5`; chủ đề mới **`cay-song-the-nao` `6a323c84fb39`**, `min_app_version` 0.4.0 (cờ gói nhúng).
7. **`build` gói thật (02/12 lượt 6b, sau khi designer sửa credit SK-102):** exit 0 · `content_version` **`3d5e5f925b61`** (ra `content/.build/pack`) · chủ đề này **`cay-song-the-nao` `6a323c84fb39`** (trùng diễn tập), `min_app_version` 0.4.0. `check-pack`: exit 0 · OK · audio thiếu 0 · ảnh lỗi 0. Chi tiết và việc ios-dev (build phase tự chép gói, chỉ cần build + test lại): SK-102 mục "dev pipeline (02/12 lượt 6b: gói thật)".

## ios-dev test nghiệm thu (lượt 6)
Test tự động `apps/ios/ScienceKidsUITests/SK095PlantsUITests.swift` (#11 mở được không "Sắp có", 9 dòng bài; bài 1 giỏ và bài 9 `arrange_board` chơi trọn tới Thưởng) và `ContentPackTests.builtPackEveryLessonDecodes`; build-for-testing đạt, lệnh chạy cho tester ở SK-102 mục "ios-dev test nghiệm thu (lượt 6)".

## Tester (02/12 lượt 6)

Gói `3d5e5f925b61`, chủ đề `cay-song-the-nao` `6a323c84fb39` (mới), `min_app_version` 0.4.0. Chạy lại mọi lệnh từ repo; không `build`, không `tts`, không sửa code sản phẩm.

**Pipeline**
- `validate ../../content/discoverer/cay-song-the-nao --min-app-version 0.3.0 --topic-summary`: exit 0 · 10 file · **0 lỗi · 19 cảnh báo**. Lộ trình giỏ·row·giỏ·axis·giỏ·row·giỏ·cycle·axis (4 dạng), bậc 1·1·2·2·2·3·3·3·4, **0 cảnh báo cấp chủ đề → `topic_route_missing` 0, `topic_route_mismatch` 0**; 9/9 bài có Chơi mới (không bài nào `none`).
  - 19 cảnh báo: `md_needs_check` 10; `age_words_en` 3 (bài 7 dòng 20, bài 8 dòng 20, bài 9 dòng 407); `alt_words_en` 2 (bài 3 dòng 116, bài 8 dòng 474); `arrange_layout_mismatch` 2 (bài 4 dòng 499, bài 6 dòng 477); `fact_numbers` 1 (bài 8 dòng 176); `hint_reveals_answer` 1 (bài 2 dòng 103) — đúng danh sách dev đã bàn giao, không chặn.
- `images check ../../content/images/discoverer/cay-song-the-nao`: 9 file · lệch khung 0 · **`image_small` 0** · `image_reused` 0 (kiểm chính thức trên repo, `id` bài 4–9 nay đã có).
- `check-pack` gói thật: exit 0 · OK · audio thiếu 0 · ảnh lỗi 0 (chi tiết ở SK-102).

**Rà nội dung (script riêng của tester)**
- Tên EN/VI và số thứ tự 9 bài khớp từng chữ `content/syllabus.json` (so qua `lesson_id`): 0 lệch. `_topic.md` đủ 5 mục như khuôn SK-068 (`Tiêu đề`, `Câu hỏi lớn`, `Misconceptions`, `Lộ trình`, `Ghi chú`).
- Quiz 9/9 bài: 6 câu, DOK `1·1·2·2·2·3` đúng `dok_mix` của `rules.json › discoverer`, câu 1 DOK 1, **đúng 1 câu misconception**, số lựa chọn đúng → 0 vi phạm.
- Song ngữ: 0 chuỗi thiếu `en`/`vi`; mọi hình có `alt.en` + `alt.vi`.
- Hình: mọi câu, lựa chọn, thẻ bank, đoạn đọc, thẻ Chơi có hình. Hai chỗ script báo "thiếu" là **đúng thiết kế**, không phải lỗi: bài 4 q5 `picture_bar_chart` (hình nằm ở câu — dải 1024×352, ba lựa chọn là cột đọc trên biểu đồ) và bài 6 q5 `arrange_board` (hình nằm ở ba thẻ).
- Giấy phép 9 file chọn ảnh: `Public domain` 30, `CC0 1.0` 28, `CC BY 2.0` 27, `CC BY 4.0` 24, `CC BY 3.0` 8, `CC BY 3.0 us` 6, `CC BY 2.5` 2, `PDM 1.0` 1 — **không SA/NC/ND**, 0 mục thiếu credit, không ảnh AI.
- Đọc kỹ bài 4 (thí nghiệm công bằng): ô "Fair test" nói đúng luật một biến ("A fair test changes one thing. Everything else stays the same." · "cùng hạt, cùng chậu, cùng đất", "chỉ có ánh sáng là khác"), ô "Results" nối đúng kết quả với cái đã đổi. Bài 4 không có `home_experiment` (khối `explore_groups`), nên không áp luật đồ dùng cấm.
- Bốn chủ đề ngoài phạm vi đổi version (`dai-duong`, `da-va-dat`, `nuoc-doi-dang`, `song-ho-va-vong-tuan-hoan-nuoc`): đã xác nhận nguyên nhân là **ảnh dùng chung** với chủ đề này (`grep` cho thấy "Fis01016", "Funnel Ant hole", "Dirty Raindrops", "Pangetkon…" nằm cả trong `cay-song-the-nao` và bốn chủ đề đó), không file `.md` hay `.json` nào của bốn chủ đề bị sửa (`git status`). Xem bằng mắt 4 ảnh xuất từ gói (`q2_rain`, `q1_plankton`, `explore_tunnels`, `q1_field`): đúng `alt`, không hỏng, không lệch crop.

**App — một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, bản DEBUG tắt tiếng (SK-113)**, chung lệnh với SK-102 (bảng đầy đủ ở ticket đó), `find apps/ios content/.build/pack -newer <xctestrun>` trống.

| Test | Kết quả |
| --- | --- |
| `SK095PlantsUITests/testTopicOpensNineLessons` | **passed** 26,8 s — #11 mở được, không "Sắp có", đủ 9 dòng bài |
| `SK095PlantsUITests/testLesson1BasketsToReward` | **passed** 120,7 s — bài 1 (giỏ) chơi trọn tới Thưởng |
| `SK095PlantsUITests/testLesson9ArrangeBoardToReward` | **passed** 83,3 s — bài 9 capstone `arrange_board/axis` chơi trọn tới Thưởng |
| `ContentKitTests/ContentPackTests` | **15/15 passed**, `builtPackEveryLessonDecodes` chạy thật và khẳng định chủ đề này có đúng 9 bài trong library |

Không bộ nào fail, `xcodebuild` **exit 0**. Xong `xcrun simctl shutdown all`, đã xác nhận không còn máy booted.

**Kết luận: ĐẠT** (commit riêng, commit B).

**Còn mở → dev/pm (không chặn commit, chặn "done")**
1. **Lỗi (nhẹ, tiêu chí viết rõ):** `docs/cho-duy.md` mục 8 chưa có dòng cho SK-095 (79 clip VI còn cờ, danh sách `content/.build/tts/vi-asr-flags-sk095.md`). Tái hiện: `grep -n "sk095" docs/cho-duy.md` → không có dòng nào. Vùng của pm nên tester không sửa.
2. **Góp ý:** 7 cảnh báo nội dung "sửa khi tiện" của dev (`age_words_en` 3, `alt_words_en` 2, `fact_numbers` 1, `hint_reveals_answer` 1) vẫn còn trong gói; `hint_reveals_answer` bài 2 dòng 103 đáng sửa nhất vì làm câu Khởi động mất ý nghĩa.
3. **Góp ý:** 2 `arrange_layout_mismatch` (bài 4 q5, bài 6 q5) là lệch `thinking_tool` của bài, nhìn trên máy không sai, nhưng nên thống nhất với SK-080.
4. **Góp ý:** 10 file còn `md_needs_check` — chờ duyệt chuyên môn, chặn phát hành.
