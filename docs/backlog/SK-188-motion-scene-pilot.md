# SK-188 · Làm thử cảnh chuyển động giải thích khái niệm (3 cảnh Discoverer)

Trạng thái: done (21/12, tester PASS vòng 3) · Ngày: 2026-12-20 · Phụ trách: dev (schema, `content-cli`), ios-dev (renderer, app); designer, content-editor · Tester: tester
Nguồn: Duy 20/12/2026: sau bản rà [content-review-2026-12-20.md](../content-review-2026-12-20.md), Duy hỏi "có thể làm dạng motion để giải thích cho dễ hiểu hơn không?". Phiên chính dựng bản mẫu tuần trăng trong cuộc trò chuyện, Duy bấm **"Mở ticket làm thử"**. Tài liệu liên quan: bản rà mục 3.5, 4, 5B, 5F; `prd.md` mục 5 (dòng Media bài học); `technical-plan.md` A3 (Media), B4.1, B4.2, B9 (sửa 20/12 theo ticket này); `docs/learning-philosophy.md` mục 1.3 (nguyên tắc 8), 3.2, 6 (K1–K16); `content/TEMPLATE.md`; canvas `Discoverer-Learn.dc.html`, `Discoverer-Learn-iPad.dc.html`.

**Phạm vi giai đoạn:** PRD và technical plan xếp animation minh hoạ vào GĐ 2. Ticket này **kéo một phần GĐ 2 lên làm thử, theo quyết định của Duy ngày 20/12**: 3 cảnh, chỉ nhóm Discoverer. Phạm vi MVP không đổi. Làm rộng ra nữa hay không thì chờ kết quả thử và Duy quyết.

## Mục tiêu
Bé Discoverer 7–9 tuổi tự kéo hoặc bấm qua từng bước của một cảnh chuyển động có lời đọc, để hiểu ba quá trình mà chữ tĩnh khó giải thích: vì sao trăng đổi hình, vì sao vách xa thì tiếng vọng về chậm, vì sao trong mây giông có sét. Đội làm cảnh dưới dạng dữ liệu trong gói nội dung, nên sau này Android và các bài khác dùng lại được mà không viết lại code.

## Cách làm (pm chốt 20/12)
- **Cảnh là dữ liệu trong gói nội dung, không thêm thư viện.** Mỗi cảnh gồm:
  - các lớp hình giấy cắt của designer;
  - tham số và keyframe theo **một biến tiến trình `t`**, có đơn vị có tên;
  - các mốc lời đọc EN/VI theo `t`.
  App iOS vẽ bằng SwiftUI. Android về sau đọc cùng dữ liệu đó.
- **Lựa chọn bị loại:**
  - Lottie hoặc Rive: thêm phụ thuộc bên thứ ba, khó giữ style E (giấy cắt, không viền, màu từ tokens), khó làm song ngữ và đồng bộ lời đọc theo mốc. Mỗi file là một khối đóng, `content-cli` không lint được.
  - Video timelapse PD: nặng, bé không điều khiển được, không có hình nhìn từ trên xuống (tuần trăng), không giảm chuyển động được.
- **Không có biểu thức hay script trong nội dung.** Nội dung chỉ được khai báo:
  - keyframe số (vị trí, góc, độ mờ, tỉ lệ, bán kính) nội suy tuyến tính hoặc theo vài kiểu easing có tên;
  - vài **hình nguyên thuỷ có tên** do app vẽ bằng `Shape`, màu lấy từ tokens. Đề xuất ban đầu (dev và ios-dev chốt danh sách, ghi vào Quyết định):
    - `lit_disc`: phần sáng của Mặt Trăng tính từ góc lệch;
    - `wave_ring`: vòng sóng, có bán kính và độ mờ;
    - `glow_dots`: các chấm sáng tích dần.
  Lý do: hai nền tảng phải cho cùng kết quả, `validate` kiểm được, và gói nội dung không bao giờ chạy code.

## Phạm vi

### A. Ba cảnh (đều thuộc Discoverer)
1. **Tuần trăng**: `content/discoverer/he-mat-troi/04-mat-trang-trang-tron-trang-khuyet.md`.
   - Bên trái là hình nhìn từ trên xuống: ánh nắng từ trái, Trái Đất ở giữa, Mặt Trăng đi trên quỹ đạo, nửa quay về Mặt Trời luôn sáng. Bên phải là hình "Bé nhìn lên trời thấy": phần sáng tính từ góc lệch e = (t / 29,5) × 360°, nhìn từ nửa phía bắc Trái Đất (phần sáng bên phải khi trăng đang tròn dần), khớp với brief ảnh của bài.
   - `t` là số ngày tính từ trăng non, 0–29,5.
   - Cảnh phải nói đúng điều này: **trăng đổi hình vì ta nhìn thấy nhiều hay ít phần được chiếu sáng, không phải vì bóng Trái Đất**. Không vẽ bóng Trái Đất rơi lên trăng. Lúc trăng tròn, quỹ đạo vẽ hơi lệch để trăng không rơi vào bóng Trái Đất; câu này dạy ở bài 08.
   - Theo luật của bài (`04:24`, G2) và K16:
     - nhãn trẻ thấy **không ghi "âm lịch", "rằm", không hiện số ngày**; thanh kéo ghi "Một vòng, khoảng một tháng · One trip, about a month";
     - chỉ dùng bốn tên pha bài đã dạy: trăng non, trăng lưỡi liềm, trăng bán nguyệt, trăng tròn. Pha khuyết dần dùng lại tên lưỡi liềm và bán nguyệt.
   - Bản mẫu của phiên chính ghi "thanh kéo ngày âm lịch 0–29,5". Ticket đổi phần nhãn này; cách tính vẫn giữ.
2. **Tiếng vọng**: `content/discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md`, ý chính 2 "A far wall makes the echo come back later".
   - `t` là thời gian tính từ lúc gọi.
   - Đề xuất của pm (designer có thể đổi, ghi lý do): hai làn cùng một lúc. Làn trên là vách gần, làn dưới là vách xa. Một tiếng gọi tạo `wave_ring` đi tới vách rồi dội lại; tiếng vọng ở làn gần về tới tai trước. Cách này cho bé so sánh mà vẫn chỉ cần một biến `t`.
   - Không có số, không có tốc độ âm thanh.
3. **Sét**: `content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md`, ý chính 2 và 3.
   - Các bước: trong mây giông cao, hạt băng va vào nhau (giống cọ bóng bay lên tóc, ví dụ đã có ở ô Băng trong mây) → điện tích dần (`glow_dots`) → tia sét loé, đánh vào vật cao nhất.
   - **Bỏ "thấy chớp trước, nghe sấm sau"** dù phiên chính có đề xuất. Lý do: bài này ghi rõ không dạy ý đó (`02:23`, `:218`, `:331`); ý đó dạy ở *Âm thanh quanh ta* bài 04. Sấm chỉ được nhắc đúng một câu, ở ô Tia sét. Cảnh không có tiếng sấm, không đếm giây.

### B. Trải nghiệm của bé (pm chốt, designer và ios-dev có thể chỉnh ở Thảo luận)
- **Vị trí:** pm nghiêng về phương án ít phá luồng nhất: cảnh là **một trang trong bước Học**, đứng ngay sau ô mà nó giải thích (trường `after_group`), dùng chung thanh trang và nút sang trang của Học. Không thêm bước mới vào vòng lặp bài học, không đụng Chơi hay Quiz. Câu hỏi để chốt ở mục Thảo luận.
- **Đoán, xem, giải thích (POE), trên cùng trang:**
  1. Hỏi trước: một câu, 2–3 lựa chọn có hình (theo chính sách hình). Bé chọn xong mới mở phần cảnh.
  2. Xem: cảnh chạy (xem phần điều khiển bên dưới).
  3. Giải thích: khi tới mốc cuối, hiện "Em đoán: … · You guessed: …" kèm dấu đúng hoặc dấu "chưa đúng, không sao", và một câu giải thích.
- **Câu đoán không tính điểm.** Không cộng sao, XP, không vào điểm quiz, không gửi server. Lý do:
  - đoán trước khi học mà bị trừ điểm khi sai là đi ngược nguyên tắc "thưởng cho nỗ lực";
  - giá trị của câu đoán nằm ở chỗ bé phải chọn một ý, không nằm ở điểm;
  - giữ nguyên `submit_attempts` và schema DB, nên không cần migration;
  - thu ít dữ liệu trẻ hơn.
  Muốn đo POE thì làm ở ticket sau.
- **Điều khiển:**
  - thanh kéo theo `t`;
  - nút Chạy/Dừng;
  - nút ◀ ▶ nhảy tới mốc trước hoặc sau. Mỗi đoạn giữa hai mốc chạy ≤ 4 s.
  - Sau khi bé trả lời câu đoán, cảnh tự chạy một lượt nếu Giảm chuyển động đang tắt. Bé dừng, kéo hay bấm bước lúc nào cũng được.
- **Lời đọc khớp hình:**
  - Mỗi mốc có phụ đề EN, VI và clip đọc theo lựa chọn giọng đọc của bé (chỉ EN, chỉ VI, hoặc cả hai).
  - Khi bé kéo nhanh, app chỉ đọc mốc nơi bé dừng tay (khoảng 0,4 s), không đọc chồng nhiều clip.
  - Khi Chạy, cảnh chờ clip của mốc đọc xong rồi mới chạy tiếp.
- **Mở nút sang trang (theo luật "nghe hết mới sang trang" của Học, SK-070):** bé đã trả lời câu đoán và cảnh đã tới mốc cuối ít nhất một lần, bằng cách chạy hoặc kéo. Cờ `-SKLearnGateOff YES` (bản Debug) bỏ qua khoá này như với các trang Học khác.
- **Giảm chuyển động (`accessibilityReduceMotion`):**
  - không tự chạy;
  - nút Chạy đổi thành "Bước kế · Next step", nhảy thẳng tới mốc sau, không có chuyển động chuyển tiếp;
  - kéo thanh vẫn đổi hình theo tay bé;
  - vòng sóng và chấm sáng hiện ở trạng thái tĩnh của mốc, không lan, không nhấp nháy;
  - tia sét không loé sáng cả màn (luật chung chống nhấp nháy, áp dụng cả khi Giảm chuyển động đang tắt: không quá 3 lần loé mỗi giây).
- **VoiceOver:**
  - Cảnh là một phần tử `adjustable`. Vuốt lên hoặc xuống để chuyển mốc.
  - Nhãn là tên cảnh. Giá trị là `alt` của mốc hiện tại, tả trạng thái đang thấy, ví dụ "Mặt Trăng ở bên phải Trái Đất. Bé thấy nửa vầng trăng sáng". Ngôn ngữ theo luật nhãn VoiceOver hiện hành (SK-093).
  - Các nút có nhãn riêng.

### C. Phân việc
| Agent | Việc |
| --- | --- |
| **dev** | (1) Block `motion_scene` trong content schema (JSON Schema, `version`, `min_app_version`). Trường: `id`, `after_group`, `axis` (`unit`, `min`, `max`, `label`), `layers` (ảnh hoặc hình nguyên thuỷ), `tracks` (keyframe theo `t`), `cues` (`t`, `say.en/vi`, `alt.en/vi`, `audio`), `predict` (dùng lại cấu trúc lựa chọn của `quiz_item`: `prompt`, `options[]`, `explanation_correct`, `explanation_wrong`). (2) Cú pháp markdown `### scene` trong `## Học`, parser. (3) `validate` với mã lỗi riêng, tối thiểu: `scene_cue_not_increasing` (mốc `t` lùi hoặc trùng), `scene_t_out_of_range`, `scene_keyframe_not_increasing`, `scene_layer_missing` (track trỏ lớp không có), `scene_image_missing` (lớp trỏ ảnh không có trong manifest), `scene_say_too_long` (vượt trần ký tự), `scene_after_group_missing`, `scene_cue_count` (3–6 mốc), `scene_primitive_unknown`. (4) Trần ký tự ở `rules.json › discoverer.authoring.scene`, mặc định `say` EN ≤ 60 / VI ≤ 70 ký tự, EN ≤ 10 từ (Discoverer); content-editor có thể đề nghị đổi, ghi ở Thảo luận. (5) `build` đưa cảnh và lớp hình vào gói chủ đề, `tts` sinh clip cho `cues` (EN Kokoro, VI VieNeu theo B9), `check-pack` kiểm. (6) Test fixture cho từng mã lỗi; `npm test` xanh. (7) Ghi kích thước tăng thêm của từng gói chủ đề. |
| **designer** | Lớp hình giấy cắt cho 3 cảnh theo style E (không viền trên hình khối, màu từ tokens, xuất lớp có nền trong suốt theo pipeline B9, hoặc dùng hình nguyên thuỷ nếu đủ); spec chuyển động cho mỗi cảnh: các mốc `t`, vị trí, easing, khung tĩnh khi Giảm chuyển động; bố cục trang cảnh iPhone (vừa 844 pt) và iPad dọc/ngang; thêm artboard trang cảnh vào `Discoverer-Learn.dc.html` và `Discoverer-Learn-iPad.dc.html` (trạng thái: câu đoán, đang chạy, mốc cuối + giải thích, Giảm chuyển động). Hình cho câu đoán và lựa chọn. |
| **content-editor** | Viết `### scene` cho 3 bài: lời đọc EN/VI cho các mốc, `alt` từng mốc, câu đoán, các lựa chọn và giải thích. Viết theo `docs/learning-philosophy.md` (K1–K16, nguyên tắc 8 "giải thích như cho lớp 5") và luật "Không dạy" của từng bài. Thêm mục `### scene` vào `content/TEMPLATE.md`. Sửa `he-mat-troi/04:532`, `:533` (bản rà mục 4): thêm ý "Mặt Trăng đi hơi lệch, nên thường không vào bóng Trái Đất", để bài 04 không mâu thuẫn với bài 08 và với cảnh. Không sửa quiz khác. |
| **ios-dev** | Renderer SwiftUI đọc `motion_scene` (model Codable viết tay theo schema), nội suy keyframe, hình nguyên thuỷ, thanh kéo, Chạy/Dừng, nhảy mốc, đồng bộ lời đọc và phụ đề với AudioKit (tôn trọng SK-113), luật mở trang, Giảm chuyển động, VoiceOver `adjustable`, bố cục iPhone và iPad. App gặp `motion_scene` không biết phiên bản thì bỏ qua block, không crash (B4.2). Unit test: nội suy, chọn mốc theo `t`, debounce lời đọc, luật mở trang, Giảm chuyển động. UI test cho bài 04. Có cờ DEBUG mở thẳng bài nếu chưa có. |
| **tester** | Kiểm theo tiêu chí: review diff, chạy `npm test`, `swift test`, một lượt UI trên iPhone 16, máy im lặng (SK-113, VOLUME_DOWN theo luật chạy chung). Đọc nội dung 3 cảnh theo luật "Không dạy" của từng bài. |

Thứ tự: dev viết schema và mã lỗi trước. Designer và content-editor làm song song theo bản schema nháp. ios-dev bắt đầu renderer với dữ liệu fixture, ráp cảnh thật khi `build` xong. Chỉ chạy `build`/`tts` khi không ai đang dùng simulator.

## Ngoài phạm vi
- Cảnh cho Explorer và Scientist, cảnh cho bài khác ngoài 3 bài trên.
- Công cụ soạn cảnh trong CMS (GĐ 2).
- Sửa hàng loạt quiz theo bản rà (mục 5A–5D). Duy chưa duyệt; mục 4 ngoài `04:532` cũng chưa làm.
- Lưu hoặc gửi kết quả câu đoán lên server, tính điểm câu đoán.
- Playtest với trẻ thật. **Đề xuất** làm bước sau: so một bài có cảnh với bản không có cảnh, theo bản rà mục 6. Việc này cần Duy sắp xếp, gộp vào `cho-duy.md` mục 5 (playtest) khi ticket xong. Không phải tiêu chí của ticket này.
- Lượt chạy simulator iPad: chờ `cho-duy.md` mục 17. Ticket này kiểm iPad bằng test bố cục.
- Android.

## Tiêu chí nghiệm thu
- [ ] **Validate bắt cảnh hỏng.** Có một fixture cho mỗi lỗi: mốc `t` lùi (cue 2 có `t` = 10, cue 3 có `t` = 8) → `validate` thoát khác 0 với `scene_cue_not_increasing` kèm file:dòng; track trỏ lớp `moon_x` không có → `scene_layer_missing`; `say.en` 61 ký tự → `scene_say_too_long`; `t` ngoài `[min, max]` → `scene_t_out_of_range`; `after_group` không có → `scene_after_group_missing`. Ba bài thật cho 0 lỗi `scene_*`.
- [ ] **Ba cảnh có trong gói build.** Sau `build`, manifest của `he-mat-troi`, `am-thanh-quanh-ta`, `thoi-tiet-va-thien-tai` có block `motion_scene` trong `learn` của đúng bài 04, 07, 02; mọi lớp hình và clip EN/VI của các mốc có trong gói, sha khớp; `check-pack` thoát 0. Ghi kích thước mỗi gói trước và sau; tổng tăng ≤ 3 MB cho 3 cảnh (nếu vượt, ghi lý do và pm xét).
- [ ] **Bài 04 trên iPhone 16 (UI test):** mở bài 04 → tới trang cảnh ở Học, ngay sau ô "Quanh Trái Đất" → câu đoán hiện, phần cảnh chưa mở → chọn một lựa chọn → cảnh tự chạy (Giảm chuyển động tắt) → kéo thanh tới khoảng giữa vòng → hình "Bé nhìn lên trời thấy" là trăng tròn, phụ đề đổi sang mốc trăng tròn → kéo về đầu thì phụ đề trở lại mốc trăng non → tới mốc cuối thì hiện câu giải thích kèm lựa chọn bé đã chọn, và nút sang trang mở. Trước khi tới mốc cuối, nút sang trang vẫn khoá.
- [ ] **Hai cảnh còn lại chơi trọn:** bài 07 và bài 02 tới được mốc cuối bằng nút ▶ và có giải thích (UI test hoặc unit test trên dữ liệu gói thật).
- [ ] **Giảm chuyển động:** chạy với Giảm chuyển động bật (cờ test hoặc cài đặt simulator). Sau khi chọn câu đoán, `t` vẫn ở 0 sau 3 s (không tự chạy); có nút "Bước kế"; kéo thanh vẫn đổi hình và phụ đề. Unit test xác nhận vòng sóng và chấm sáng vẽ ở trạng thái tĩnh. Tia sét không loé quá 3 lần mỗi giây ở cả hai chế độ.
- [ ] **VoiceOver:** cảnh là phần tử `adjustable` có nhãn là tên cảnh. Gọi `increment` → giá trị (`accessibilityValue`) đổi sang `alt` của mốc kế. Audit trợ năng (`performAccessibilityAudit`) trên trang cảnh không có lỗi mới.
- [ ] **Câu đoán không ảnh hưởng điểm:** làm bài 04 với câu đoán sai và quiz đúng hết → sao và điểm quiz bằng với lượt chọn đúng câu đoán (unit test trên `LessonSession` hoặc engine). Payload `submit_attempts` không có thêm trường nào cho câu đoán.
- [ ] **Vừa màn hình:** trang cảnh ở cả ba trạng thái (câu đoán, đang chạy, giải thích) vừa 844 pt trên iPhone 16, không cắt chữ ở cỡ chữ mặc định. Test bố cục cho iPad 13" dọc và ngang theo bố cục iPad SK-112 không tràn, không chồng lên nhau.
- [ ] **Luật nội dung:** tester đọc 3 cảnh. Cảnh trăng không có "âm lịch", "rằm", số ngày; chỉ có bốn tên pha; không có bóng Trái Đất gây ra pha. Cảnh sét không có sấm hay "thấy chớp trước". Cảnh tiếng vọng không có số. Lời đọc đạt K1–K16 theo lưới của tester. `04:532` đã có ý "hơi lệch".
- [ ] **Test xanh:** `npm test` (content-cli, content-schema) và `swift test` xanh; lượt UI iPhone 16 của ticket xanh, chạy tắt tiếng.
- [ ] **Không thêm thư viện bên thứ ba:** diff không thêm gói Swift Package, CocoaPods hay npm runtime nào cho app (Lottie, Rive hay khác). `Package.resolved` và `project.pbxproj` không có phụ thuộc mới.
- [ ] **Tài liệu:** `content/TEMPLATE.md` có mục `### scene`. `technical-plan.md` B4.2 ghi trường chính của `motion_scene` như dev đã chốt. Mục "Quyết định đã ghi" có danh sách hình nguyên thuỷ và vị trí cảnh đã chốt.

## Phụ thuộc
- Không cần migration, không đụng production.
- Bài 04, 07, 02 đều đã viết lại theo K1–K16 (SK-144, SK-159, SK-137). Cảnh thêm vào, không viết lại bài.
- `he-mat-troi`, `am-thanh-quanh-ta`, `thoi-tiet-va-thien-tai` có thể là chủ đề tải về (SK-121). Nếu cần, UI test dùng gói phẳng hoặc cách đang dùng cho chủ đề không đóng sẵn.
- Chính sách hình: hình cảnh là hình giấy cắt tự vẽ. Nếu có ảnh thì chỉ CC0, PD, CC BY, không ảnh AI.

## Quyết định đã ghi
1. *(pm, 20/12)* Cảnh là dữ liệu (lớp hình, keyframe theo một biến `t`, mốc lời đọc), app vẽ native, không dùng Lottie, Rive hay video. Lý do ở mục "Cách làm".
2. *(pm, 20/12)* Không có biểu thức hay script trong nội dung, chỉ keyframe số và hình nguyên thuỷ có tên. Lý do: Android vẽ ra giống iOS, `validate` kiểm được, gói không chạy code.
3. *(pm, 20/12)* Câu đoán không tính sao, XP, không gửi server. Lý do ở mục B.
4. *(pm, 20/12)* Cảnh trăng không ghi "âm lịch" và không hiện số ngày, dù bản mẫu có thanh "ngày âm lịch". Lý do: luật "Không dạy" của bài 04 (G2) và K16.
5. *(pm, 20/12)* Cảnh sét bỏ ý "thấy chớp trước, nghe sấm sau". Lý do: bài 02 ghi không dạy ý đó; ý đó thuộc *Âm thanh quanh ta* bài 04.
6. *(pm, 20/12)* Trong mục 4 của bản rà, chỉ gộp `he-mat-troi/04:532` vào ticket này. Cảnh trăng chạm đúng chỗ mâu thuẫn đó, không sửa thì cảnh và quiz nói khác nhau. Các lỗi còn lại của mục 4 để ticket riêng.
7. *(pm, 20/12)* Vị trí đề xuất: một trang trong Học, sau ô liên quan. Chốt sau khi designer và ios-dev trả lời ở Thảo luận.

## Spec hình (designer, 20/12)

**File.** Nguồn SVG và script: `design/illustrations/motion-scene/scenes.mjs` (chạy `node design/illustrations/motion-scene/scenes.mjs [--preview <thư mục>] [--raster <thư mục>]` từ gốc repo). Mỗi cảnh có `design/illustrations/motion-scene/<moon|echo|storm>/svg/<lớp>.svg` (nền trong suốt, bóng nướng sẵn bằng bộ lọc `paperE`/`paperD` ở thang pt, không nét viền, không gradient) và `<cảnh>/spec.json` do chính script tính ra theo đúng hợp đồng `motion_scene` của dev (`layers` có `key/kind/image|shape/x/y/w/h`, `tracks` có `frames[{t,v,ease}]`, `cues` có `key/t`; thêm `state` = mô tả trạng thái hình ở mốc cho content-editor viết `say` và `alt`, `word` = tên pha bài đã dạy). Artboard: `design/play-ui/project/Discoverer-Scene.dc.html` (đã thêm vào `canvas.json`, đứng trước `Discoverer-Learn-iPad`).

**Khung toạ độ (dev chưa ghi nên dùng khung logic).** `frame` = 360 × 300 u, 1 u = 1 pt, gốc ở góc trên trái, y hướng xuống. `(x, y)` của lớp = TÂM lớp; lớp đầy khung có `(x, y, w, h)` = `(180, 150, 360, 300)`; sprite có `(w, h)` đúng cỡ sprite. Ảnh xuất @2x (720 × 600 px; sprite = cỡ × 2). Màu chỉ token hoặc pha giữa hai token (ghi trong script). Trang hiện khung 350 × 292 pt trong cột 350 pt của Học, co đều.

**Dung lượng.** 3 cảnh, 25 file lớp (moon 9, echo 6, storm 10; echo dùng lại `caller_call`, `caller_hear` cho hai làn), xuất WebP có alpha @2x thử bằng `--raster`: tổng khoảng 130 KB, rất xa trần 3 MB. Lớp lớn nhất 12 KB.

**Khoá ảnh đề xuất (→ content-editor, vì khoá đăng ký trong `content/images/`).** Mỗi lớp là một mục `own` của file chọn ảnh bài, khoá `learn.scene.<lớp>` (vd `learn.scene.earth_top`), file `<slug bài>.learn.scene.<lớp>.webp`. Cảnh echo có 12 lớp trong `layers` (trần 12) nhưng chỉ 6 ảnh vì 4 lớp là hình nguyên thuỷ và `caller_*` dùng chung ảnh: hai lớp cùng trỏ một `image`.

**Phát hiện cho dev.** Pipeline ảnh hiện chỉ xử lý JPEG (`content/.images/<sha256>.jpg`, `images/fetch.ts`), không giữ kênh alpha; lớp giấy cắt cần nền trong suốt (WebP hoặc PNG có alpha). Cần mở rộng nhánh `own` cho định dạng có alpha, hoặc ghi quyết định khác. Cho tới khi có, `scene_image_missing` chỉ là cảnh báo.

### Trang cảnh · trạng thái giải thích (designer, 20/12; cho ios-dev)
Điều kiện vào: `t ≥ cues.last.t` (mốc cuối). Rời mốc cuối (kéo lùi, ◀) thì trả về bố cục đang chạy. Trong artboard `Discoverer-Scene.dc.html` (prop `stage = done`), đã đo ở Chrome 390 × 844, bản "chưa đúng" dài nhất (24 từ EN = 4 câu ngắn):
- **Thẻ "Em đoán" riêng biến mất**, được gộp vào dòng đầu của tờ giải thích (tiết kiệm 62 pt): "Em đoán · You guessed: <lựa chọn> · chưa đúng, không sao", cùng con triện lá tre khi đúng; nút nghe lại ở cuối dòng (vùng chạm 56 × 40 trong ảnh, thực tế vùng bấm 56 pt rộng và 48 pt cao trở lên: ios-dev giữ ≥ 56 pt).
- **Khung cảnh co đều** từ 350 × 292 xuống **300 × 250** pt, canh giữa (nhỏ hơn 14%, chữ trong ảnh vẫn ≥ 9 pt).
- Hàng nhãn trục + thanh kéo + ba nút ◀ Chạy ▶ giữ nguyên (bé còn xem lại được).
- **Tờ giải thích** thay tờ phụ đề: mép trên rách, nền giấy sáng; dòng đoán (12 pt, 1 đến 2 dòng); lời giải thích EN **15 pt đậm, tối đa 4 dòng**; VI **13 pt, tối đa 4 dòng**, cách nhau 6 pt. Chiều cao tối đa khoảng 190 pt: thẻ ở y 552 đến 740, nút "Trang sau" ở y 762, dư ~22 pt. Cỡ chữ lớn hơn thì tờ giải thích cuộn trong chính nó (tối đa 190 pt), không đẩy nút "Trang sau" ra ngoài. Mốc cuối chỉ đọc `say` của mốc rồi giải thích; clip giải thích đọc sau (nếu dev chốt Q4 theo hướng đó).
- Bản "đúng" dài 2 câu nên tờ ngắn hơn; bố cục cố định theo bản dài để trang không nhảy khi bé đổi đáp án.

### Cảnh 1 · Tuần trăng (`he-mat-troi/04`, sau ô `explore_moon_orbit`)
`axis`: `unit: day`, 0 – 29,5, nhãn "One trip, about a month · Một vòng, khoảng một tháng", **không hiện số** (số chỉ là nội bộ). Bên trái: sơ đồ nhìn từ trên, nắng từ trái; bên phải: "Bé nhìn lên trời thấy". Không bóng Trái Đất ở đâu cả. Quỹ đạo hơi lệch: `y = 150 + 58 sin e + 6 cos e`, nên trăng tròn đi hơi cao hơn đường nối (khớp bài 08 và `04:532` sau khi content-editor thêm ý "hơi lệch").

| z | key | loại | tâm · cỡ | ghi chú |
| --- | --- | --- | --- | --- |
| 0 | `bg_panels` | ảnh | khung | hai tờ nền: sơ đồ (chàm sẫm, trái), trời đêm (phải) |
| 1 | `sun_arc` | ảnh | khung | cung Mặt Trời mép trái, không mặt |
| 2 | `orbit_band` | ảnh | khung | dải quỹ đạo kem nhạt, hơi lệch |
| 3 | `earth_top` | ảnh | khung | Trái Đất tâm (118,150) r 20, nửa trái sáng, nửa phải chàm |
| 4 | `marker_dot` | ảnh sprite 12×12 | chạy theo track | chấm vàng hoè trên mép Trái Đất, ở phía trăng; nối hai tờ |
| 5 | `moon_top` | ảnh sprite 28×28 | chạy theo track | nửa trái giấy sáng luôn quay về Mặt Trời; chỉ dịch chuyển, không xoay |
| 6 | `hills_sky` | ảnh | khung | hai dải đồi chàm |
| 7 | `kid_back` | ảnh sprite 36×52 | (278, 262) | bé nhìn từ sau lưng, áo đỏ son, không mặt |
| 8 | `moon_lit` | nguyên thuỷ `lit_disc` | (278, 104), 96×96 | `color: giay`, `dark_color: cham_deep` |
| 9 | `moon_sky_marks` | ảnh sprite 108×108 | (278, 104) | vài mảng sẫm nhạt (55%), đứng trên `lit_disc` |

Tracks (5): `moon_lit.angle` 0 → 360 tuyến tính theo `t` (e = t / 29,5 × 360); `moon_top.x`, `moon_top.y`, `marker_dot.x`, `marker_dot.y`: 24 khoá cách đều theo góc (đúng trần 24), tuyến tính, sai lệch dây cung dưới 0,55 pt. Schema có `orbit` + `orbit_angle` nhưng quỹ đạo lệch không phải đường tròn; nếu dev muốn đơn giản có thể bỏ độ lệch 6 u, nhưng khi đó "không rơi vào bóng" chỉ còn là lời.

`lit_disc` (yêu cầu): vẽ đĩa `dark_color`, rồi phần sáng `color` tính từ `angle` = e độ: 0 → 180 sáng dần bên phải, 180 → 360 mất dần bên phải (sáng bên trái); đường phân cách là nửa elip rộng `r·|cos e|`, lồi về phía sáng khi lưỡi liềm (e < 90 hoặc e > 270), lồi về phía tối khi gần tròn. Cài đặt mẫu: `litDiscPath()` trong `scenes.mjs`.

Mốc (6): 

| key | `t` | `word` (chỉ 4 tên bài dạy) | hình |
| --- | --- | --- | --- |
| `new` | 0 | trăng non | trăng ở giữa Trái Đất và Mặt Trời (trái Trái Đất); ta nhìn mặt tối, trời đêm chỉ có đĩa tối mờ |
| `crescent` | 4,51 | trăng lưỡi liềm | trăng lệch xuống dưới; sợi sáng mảnh bên phải |
| `half` | 7,38 | trăng bán nguyệt | trăng ngay dưới Trái Đất; đúng nửa vầng sáng bên phải |
| `full` | 14,75 | trăng tròn | trăng bên phải Trái Đất, đối diện Mặt Trời, hơi cao; trọn phần sáng |
| `half_waning` | 22,13 | trăng bán nguyệt | trăng phía trên Trái Đất; nửa sáng bên TRÁI |
| `new_again` | 29,5 | trăng non | về chỗ cũ: hết một vòng |

Khung tĩnh (Giảm chuyển động, ảnh nền khi chưa trả lời): `t = 14,75`. Pha khuyết dần dùng lại tên "bán nguyệt" (và "lưỡi liềm" nếu muốn thêm mốc); không có tên pha thứ năm. Đoạn dài nhất 7,38 ngày: ios-dev chạy mỗi đoạn tối đa 4 s bằng cách đặt tốc độ theo từng đoạn (≥ 1,85 ngày mỗi giây), không phải một tốc độ chung.

### Cảnh 2 · Tiếng vọng (`am-thanh-quanh-ta/07`, sau ô `explore_cave`)
Hai làn cùng một lúc, người gọi cùng chỗ (x = 50) ở cả hai: làn trên (y 8–146) vách gần, mặt vách x = 196; làn dưới (y 154–292) vách xa, mặt vách x = 332. Tiếng đi 56 u mỗi nhịp ở mọi làn. `axis`: `unit: second`, 0 – 10, nhãn "Time after the call · Thời gian sau tiếng gọi", không hiện số. **Giữ đề xuất hai làn của pm**; đổi duy nhất: người gọi là một bé (áo đỏ son, VỖ TAY theo quyết định 28, không khum tay gọi), không phải sói như hình `explore_own`, vì cảnh này cần pose "đưa tay lên tai" ở mốc vọng về và cần cùng một người ở hai làn để bé so sánh.

| z | key | loại | ghi chú |
| --- | --- | --- | --- |
| 0 | `bg_lanes` | ảnh khung | hai làn chạng vạng tím, vệt cam nhạt, đồi xa nhạt ở làn dưới |
| 1–4 | `ring_out_a`, `ring_back_a`, `ring_out_b`, `ring_back_b` | `wave_ring` | vàng hoè đi ra, chàm đi về |
| 5 | `cliff_near` | ảnh khung | đá nâu đất, cứng, phẳng |
| 6 | `cliff_far` | ảnh khung | cùng đá nhưng phai xanh vì xa |
| 7 | `ground_lanes` | ảnh khung | đất nâu sẫm ở chân mỗi làn |
| 8–11 | `caller_call_a/_hear_a/_call_b/_hear_b` | ảnh sprite 40×52 | tại (50, 102) và (50, 248); `call` vỗ tay, miệng cười ngậm; `hear` tay sau tai, miệng ngậm |

`wave_ring` (yêu cầu): tâm = `(x, y)`; `radius` u; `angle` = hướng của cung (0 = sang phải, 180 = sang trái, ngược chiều kim đồng hồ); cung ±16° quanh hướng đó, hai dải cách 9 u, bề dày `thickness`; *(sửa SK-189, 21/12)* ảnh nền phủ cả khung phải là lớp đầu; phần trong suốt của ảnh đó là chỗ sóng không được vẽ (app lấy alpha ảnh nền làm mặt nạ, ngưỡng 0.9, và cắt theo khung bo góc 6 u), thay cho cách cũ dựa vào thứ tự z. Tâm vòng đi ra = miệng người gọi (52, 90) và (52, 236); tâm vòng về = mặt vách (196, 90) và (332, 236).

Tracks (12): `radius` tuyến tính (đi 56 u mỗi nhịp), `opacity` (đi ra 0,9; vọng gần 0,8 → 0,6; vọng xa 0,6 → 0,45: vọng nhạt hơn tiếng gọi, "giống hệt, chỉ nhỏ hơn"); `caller_*` đổi tư thế bằng `opacity` trong 0,25 nhịp.

Mốc (5): `call` 0 (hai vòng vàng hoè rời miệng); `near_hit` 2,57 (làn trên chạm vách gần); `near_back` 5,14 (vọng làn trên về tới người, người đưa tay lên tai; làn dưới vừa chạm vách xa, chưa có vọng); `far_wait` 7,8 (làn trên yên; vọng làn dưới còn giữa đường); `far_back` 10 (vọng làn dưới về tới: vách xa thì vọng về muộn). Khung tĩnh: `t = 7,8` (thấy cả hai làn, trên đã có vọng, dưới còn đợi). Không số, không "giây", không tốc độ âm thanh; trục không có nhãn số.

### Cảnh 3 · Sét (`thoi-tiet-va-thien-tai/02`, sau ô `explore_tall`)
Bãi đất trống: nhà thấp (đỉnh y 211), bụi thấp (đỉnh y 236), một cột cao (đỉnh y 170); đáy mây y 124, nên khoảng từ mây tới cột (46 u) ngắn hơn tới nhà (87 u): hình tự nói "vật cao gần mây hơn". Không dùng cây một mình, tháp trên đồi hay đỉnh núi (là lựa chọn câu q3). `axis`: `unit: stage`, 0 – 11, nhãn "Inside the storm cloud · Trong đám mây giông", không hiện số. **Không có sấm, không có chớp trước, không đếm giây**; không có lớp hay track nào nói tới tiếng.

Lớp (11): `bg_storm`, `cloud` (đỉnh xoè phẳng, đáy tối), `ice_a`, `ice_b` (mỗi nhóm tám mẩu hình thoi giấy sáng, sprite 72×56), `charge` (nguyên thuỷ `glow_dots`, tâm (190,102), 180×44, `dots: 18`, `dot_size: 6`, `color: vang_hoe`, lõi `vang_hoe_light`), `ground_field`, `hut_low`, `bush_low`, `pole_tall`, `bolt_halo`, `bolt`.

Tracks (9): `ice_a.y`/`ice_b.y` ngược pha (lên, xuống, lên) `ease_in_out`, gặp nhau tại (176/184, 86) lúc `t = 6`; `ice_*.opacity` 0 → 1 trong `t` 0–1; `charge.fill` 0 (đến `t = 4,5`) → 0,22 (`t = 6`) → 1 (`t = 9`) → 0,33 (`t = 11`, đã xả bớt); `bolt.opacity` và `bolt_halo.opacity` 0 → 1 trong `t` 10,6–10,8 rồi giữ.

Mốc (5): `cloud` 0; `ice_toss` 3 (hạt băng bị gió tung lên xuống, nhóm trái thấp, nhóm phải cao); `bump` 6 (hai nhóm va vào nhau, vài chấm sáng đầu tiên); `charged` 9 (mười tám chấm sáng); `strike` 11 (tia từ đáy mây xuống đỉnh cột; nhà và bụi không bị đánh). Khung tĩnh: `t = 11`. Chống chớp: tia hiện **một lần** trong 0,2 rồi giữ; quầng `bolt_halo` là mảnh giấy vàng hoè nhạt hẹp, không toả sáng cả màn, không nhấp nháy (qua được luật 3 lần mỗi giây, kể cả khi Giảm chuyển động tắt).

### Sửa vòng 2 (designer, 21/12): màu vòng vọng và nhãn trên cảnh

**Màu vòng vọng (cảnh tiếng vọng).** Đo lại: chàm `#2E4A6E` trên đồi cũ `#6D7A86` chỉ 2,07:1, và trên trời chạng vạng `#534559` chỉ khoảng 1,3:1, nên làm tối đồi không cứu được vòng chàm (vòng chàm là màu tối trên nền tối). Chọn **đổi màu vòng vọng** (và làm tối đồi để vòng tách khỏi nền cả hai bên):
- `ring_back_a`, `ring_back_b`: `color: cham` → **`color: giay`** (`#FBF6EA`). Vòng đi ra giữ `vang_hoe`. Lý do: kem sáng trên nền tối; vàng đi ra, kem đi về vẫn là hai màu khác hẳn nhau.
- Đồi làn dưới (`bg_lanes`): `hazeHill` `#6D7A86` → **`#343D5A`** (chàm sẫm pha tím, vẫn hơn trời một chút nên còn là đồi, vẫn "phai xa" vì tối và lạnh hơn đá `cliff_far`). Đã chép `bg_lanes.svg` vào `content/images/own/am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui.learn.scene.bg_lanes.svg`. Một ngôi sao làn trên dời từ (150, 24) sang (98, 22) để nhường chỗ nhãn.
- Tương phản của vòng kem (đã tính): trên đồi mới ≥ 3,37:1 và trên trời ≥ 3,05:1 **ở độ mờ thấp nhất hiện có (0,45)**; độ mờ 0,6 cho 4,7 và 4,2. Không cần đổi `opacity` của track. Cũ cho so sánh: vòng kem trên đồi cũ chỉ 2,04:1 ở 0,45.
- **→ content-editor (bài 07, vùng của bạn), việc phải chép:** (1) trong block cảnh, hai lớp `ring_back_a`, `ring_back_b`: `color: giay`; (2) mọi chữ nói "vòng chàm/blue echo" của cảnh này sang "vòng kem/pale" (ví dụ `alt` mốc `far_wait`, dòng ~499–500, và ghi chú dòng ~233); (3) các thẻ hình (`guess_*`, `explore_own`) giữ chàm như bài 6 vì nằm trên thẻ nền khác, **chỉ cảnh động đổi** — nếu muốn đồng bộ thì nói lại, tôi vẽ lại `guess_*`. (4) `spec.json` `state` của `near_back`, `far_wait` đã đổi sang "vòng kem".
- **→ dev/ios-dev:** `giay` đã có trong enum `SceneColor`; không cần đổi code.

**Nhãn trên cảnh (`kind: label`).** Khung 360 × 300 u, `x`, `y` là **đường cơ sở dòng EN** (dòng VI nằm dưới 12 u), cỡ chữ 11 pt (EN 700, VI 600). `tone: light` = chữ sáng cho nền tối (EN `#F6EBC4`; VI nên dùng `giay_lom` `#E2D4B4` để ≥ 4,5:1 trên trời `#534559`; `#C9B993` trong artboard chỉ ~4,4). Cả bốn nhãn đều trên nền tối, nên đều `light`.

| Cảnh | Nhãn (EN / VI) | x | y (EN) | anchor | tone | Vì sao ở đó |
| --- | --- | --- | --- | --- | --- | --- |
| Trăng | From above / Nhìn từ trên | 14 | 24 | leading | light | góc trên trái tờ sơ đồ; Trái Đất (118,150) và quỹ đạo thấp nhất ở y 92, cung Mặt Trời bắt đầu từ y 66, ngôi sao gần nhất (170,24) cách đuôi chữ ~90 u |
| Trăng | We see / Bé thấy | 210 | 24 | leading | light | góc trên trái tờ trời đêm; đĩa trăng (278,104) r 48 bắt đầu từ y 56, ngôi sao (222,76) ở dưới nhãn 40 u |
| Tiếng vọng | Near wall / Vách gần | 150 | 24 | center | light | làn trên, giữa người gọi và vách (x 196); vòng sóng chỉ ở y 50 đến 130 nên không chạm; mặt vách bắt đầu từ x 196, nhãn kéo dài khoảng 122 đến 178 |
| Tiếng vọng | Far wall / Vách xa | 270 | 170 | center | light | làn dưới, trên đồi (đỉnh y ~214), gần vách xa (x 332); sóng ở y 196 đến 276 nên không chạm |

Độ dài: EN ≤ 16 ký tự (9 và 8 ký tự), VI ≤ 20 (12, 8, 8, 8). Đã kiểm bằng toạ độ ở mọi mốc (quỹ đạo, bán kính sóng, vị trí sprite; nhãn chưa vẽ vào ảnh xem trước): không nhãn nào đè vòng sóng, trăng, Trái Đất, chấm đánh dấu, người, hay vách. **Cảnh sét: không nhãn.** Mây, nhà, bụi, cột đã đủ rõ và trục có nhãn "Inside the storm cloud"; thêm chữ vào hình sẽ chen với tia sét và cột (đỉnh y 170 đến 124).

### Trang cảnh trong Học (artboard `Discoverer-Scene.dc.html`)
Có đủ ba trạng thái qua prop `stage` (`predict`, `run`, `done`) và prop `reduceMotion` (hoặc `prefers-reduced-motion`); trạng thái bấm được thật (thanh kéo, ◀ ▶, Chạy/Dừng, chọn đáp án).
- **Đoán trước (`predict`)**: tiêu đề, thanh bốn bước (Học vàng hoè), thẻ câu hỏi (EN to, VI nhỏ), ba lựa chọn có hình mỗi nút cao 76 pt (hình 56 pt tự vẽ: bóng che, nửa sáng, mây che; lời lựa chọn trong artboard chỉ là lời mẫu, content-editor viết lại), dải giấy lõm "Pick one to open the scene · Chọn một ý để mở cảnh", nút "Trang sau" xám khoá. Cảnh chưa hiện.
- **Chạy (`run`)**: thẻ "Em đoán · You guessed" (giấy gấp góc phải dưới), cảnh 350 × 292, hàng nhãn thanh kéo ("One trip, about a month" / "Một vòng, khoảng một tháng") với "Mốc 4/6" bên phải, thanh kéo cao 44 pt (ngón nắm 26 × 40, đỏ son, rãnh giấy lõm), hàng ba nút 56 pt (◀, Chạy · Play vàng hoè, ▶), thẻ phụ đề (EN 17 pt đậm, VI 14 pt; nút nghe lại 56 pt), nút "Trang sau · Next page" khoá (giấy lõm, chữ phụ).
- **Giải thích (`done`)**: thẻ đoán thêm dấu đúng (lá tre `#3F7A33`, triện) hoặc "chưa đúng, không sao" (không X, không rung); phụ đề mốc cuối là câu giải thích; nút "Trang sau" đỏ son mở (khi đã trả lời và đã tới mốc cuối).
- **Giảm chuyển động**: nút Chạy đổi thành "Bước kế · Next step", nhảy thẳng tới mốc sau; thanh kéo vẫn đổi hình. Vòng sóng và chấm sáng vẽ ở trạng thái của `t` hiện tại, không lan.
- **Vừa 844 pt**: trạng thái đang chạy (thẻ đoán + khung 350 × 292 + phụ đề hai dòng) tới khoảng 826 pt, dư ~18 pt; trạng thái giải thích xem mục "Trang cảnh · trạng thái giải thích" (dư ~22 pt ở bản dài nhất). Tên bài trong tiêu đề dùng bản ngắn một dòng.
- **Chạm**: mọi nút ≥ 56 pt (Discoverer), thanh kéo ngón nắm 40 pt cao, vùng bấm của input cao 44 pt.
- **VoiceOver**: toàn bộ khung cảnh là một phần tử `adjustable` (nhãn = tên cảnh, giá trị = `alt` của mốc); thanh kéo trong artboard là `<input type="range">` có `aria-valuetext` = `alt` mốc.
- **iPad (technical-plan B7.10)**: khung giấy tối đa ~600 pt canh giữa; trang cảnh iPad chia hai cột: trái cảnh (phóng tới ~560 × 467 pt, vẫn khung 360:300, ảnh @2x đủ nét tới ~1,5x; ở 3x cần xuất @3x hoặc chấp nhận 2x trên iPad), phải cột điều khiển gồm thẻ đoán, thanh kéo, ba nút, phụ đề, nút sang trang. Vùng chạm không co (56 pt), thanh kéo dài hơn nhưng ngón nắm vẫn 26 × 40. Khi cảnh được hai cột thì trục dọc vừa 1194 pt không cần cuộn. Chưa dựng artboard iPad (ticket chỉ yêu cầu iPhone cộng ghi chú; dựng khi Duy chốt vị trí cảnh).
- **Hình lựa chọn câu đoán**: đã xuất đủ 9 file (quyết định 29). Artboard dùng đúng ba hình trăng trong ba nút 56 pt.

8. *(dev, 20/12)* Block `motion_scene` là một block của `lesson.learn[]` (`type: motion_scene`, `BlockBase`: `id`, `key`, `version`, `min_app_version`), không đổi `schema_version` (v1 = 1, chỉ thêm giá trị `type`; app cũ coi là block lạ và bỏ qua). Vị trí trong mảng không quyết định trang: `after_group` (key của một `#### group` trong `explore_groups` của cùng bài) quyết định, nên block đặt ngay sau `explore_groups` trong file cho dễ đọc. Lý do: cùng cơ chế với `read_passage`, không migration, không đụng DB, `submit_attempts` giữ nguyên. Đã làm theo vị trí (a) của pm ở Q1; designer và ios-dev vẫn có thể phản biện ở Q1.
9. *(dev, 20/12)* Khung cảnh `frame` (width × height, đơn vị logic **u**) do nội dung khai; **đề xuất 360 × 300** (tỉ lệ 6:5). App co đều (aspect-fit) vào chiều ngang trang, nên iPad chỉ phóng to. Gốc (0,0) ở góc trên trái, x sang phải, y xuống dưới. Designer vẽ mọi lớp ảnh theo khung này (cảnh trăng chia đôi: hình nhìn từ trên xuống ở nửa trái, tâm khoảng (95,150); hình "Bé nhìn lên trời thấy" ở nửa phải, tâm khoảng (270,150)). Lý do: hai nền tảng cùng một toạ độ, không có pt/px lẫn lộn.
10. *(dev, 20/12)* Lớp là `kind: image` (ảnh giấy cắt, `image` có `alt`, `brief`, `asset` như mọi Image, nên đi qua pipeline chọn ảnh/WebP hiện có với khoá `learn.<key cảnh>.<key lớp>`) hoặc `kind: primitive` (`shape` do app vẽ). Màu hình nguyên thuỷ là khoá của `color.palette` trong `packages/design-tokens/tokens.json` (enum `SceneColor`, không có hex trong nội dung).
11. *(dev, 20/12)* Biến `t` là số thực trong `[axis.min, axis.max]`, `axis.unit` ∈ {`day`, `second`, `stage`} chỉ để mô tả. Giá trị theo `t` chỉ khai bằng **track** `{ layer, prop, frames:[{t, v, ease?}] }`: nội suy tuyến tính hoặc easing có tên (`linear`, `ease_in`, `ease_out`, `ease_in_out`, `hold`), giữ giá trị ngoài mốc đầu và cuối. Không biểu thức, không script. `prop` là enum đóng: `x y scale rotation opacity angle radius fill orbit_angle`. Lớp có `orbit` (tâm + bán kính) đi trên đường tròn theo `orbit_angle`, nên cảnh trăng chỉ cần hai keyframe cho cả vòng quay (nội suy tuyến tính trên góc, không phải trên toạ độ).
12. *(dev, 20/12)* Cảnh "không có chuyển động tắt" không cần trường riêng: **khung tĩnh khi Giảm chuyển động = trạng thái của cảnh tại `cue.t`** (đánh giá các track tại đó). Vòng sóng, chấm sáng vẽ đúng giá trị `radius`, `fill`, `opacity` tại mốc, không tween. Lý do: không thêm trường mà designer phải duy trì song song với keyframe.
13. *(dev, 20/12)* Mốc lời đọc `cue` = `{ key, t, say: Spoken, alt: Text }`. `say` là Spoken (có `audio.en`, `audio.vi` như mọi chữ đọc, nên `tts` và `build` nhận không cần sửa); `alt` là mô tả VoiceOver, chỉ Text (không clip). `title` và `axis.label` cũng là Text (không đọc thành tiếng). Câu đoán `predict` = `question` (Spoken), 2–3 `options` (`label` Spoken, `image` bắt buộc theo chính sách hình, `correct: true` đúng một lựa chọn), `explanation_correct`, `explanation_wrong` (Spoken). Không có `points`, không `dok`, không lưu: đúng quyết định 3.
14. *(dev, 20/12)* `shape` trong schema là Key mở, danh sách đóng nằm ở `validate` (`scene_primitive_unknown`), vì thêm hình nguyên thuỷ không nên đổi schema; hình mới đi kèm `min_app_version` của block. App gặp `shape` lạ thì bỏ lớp đó (không bỏ cả cảnh) và ghi analytics.
15. *(dev, 20/12; sửa 20/12 chiều)* `scene_image_missing`: ở `validate` là **cảnh báo** (content-editor viết cảnh trước khi designer giao ảnh); ở `build` là **lỗi chặn** (pointer `/learn/N/layers/J/image`) từ khi pipeline ảnh có đường giữ alpha (quyết định 18). Hình lựa chọn của câu đoán vẫn theo đường chung (`--require-assets`).
16. *(dev, 20/12)* Thêm mã `scene_axis_range` (min ≥ max), `scene_track_prop_invalid` (prop không dùng được cho lớp đó), `scene_track_duplicate` (hai track cùng layer + prop), `scene_option_image_missing` (lựa chọn câu đoán không hình), `scene_predict_no_answer`, `scene_predict_many_answers`, `scene_flash_rate` (một track `opacity` sáng lên quá 3 lần: chống nhấp nháy). `scene_lang_missing` (thiếu EN hoặc VI) báo ở bước markdown vì schema chỉ nói chung chung "thiếu trường bắt buộc". Trần ký tự và số mốc mặc định nằm trong `SCENE_DEFAULTS` của `tools/content-cli/src/validate/scene-rules.ts`; đổi được bằng `rules.<nhóm>.authoring.scene` ở `content/rules.json` (schema đã nhận khoá; **dev không sửa `content/rules.json`**, vùng của content-editor: nếu muốn đổi trần thì ghi vào Q3).
17. *(dev, 20/12)* `BLOCK_FIRST_APP_VERSION.motion_scene = "0.5.0"` (MARKETING_VERSION kế sau 0.4.0). Từ nay `build` của chủ đề có cảnh đòi `--min-app-version 0.5.0` (hoặc `min_app_version: 0.5.0` ở block, như bài mẫu); ios-dev xác nhận hoặc sửa số này khi renderer vào.
18. *(dev, 20/12 chiều)* **Đường ảnh có alpha cho lớp cảnh.** Mục `own` trong file chọn ảnh nhận thêm `.svg`, `.png`, `.webp` (ngoài `.jpg`): `images fetch` giữ alpha, SVG rasterize 144 dpi (2 px mỗi u của khung 360 × 300), cạnh dài ≤ 1440 px, không phóng to, sRGB, WebP lossy chất lượng 90 + alpha lossless, không metadata; cache `content/.images/<sha256>.webp` (entry có `alpha: true`, khoá cache theo `ALPHA_PROCESS`). `build` đưa đúng file đó vào gói (`assets/<sha256>.webp`, không qua bước JPEG → WebP của SK-120, không flatten). Nguồn đề xuất: SVG của designer ở `design/illustrations/motion-scene/<scene>/svg/<layer>.svg` chép (hoặc xuất) vào `content/images/own/<chủ đề>/<tên>.svg`; chọn ảnh bằng `own` + `method: drawn`, khoá `learn.<scene>.<layer>` (hai lớp dùng chung ảnh thì lớp sau `same_as` lớp trước). Việc chép file vào `content/images/own/` thuộc content-editor/designer.
19. *(dev, 20/12 chiều)* `wave_ring` có prop `angle` (độ, 0 = sang phải, ngược chiều kim đồng hồ trên màn); cung cố định ±16° quanh `angle`, hai dải cách nhau 9 u, `thickness` = bề dày mỗi dải. `lit_disc.dark_color` giữ nguyên (đã có trong schema). Chi tiết vẽ ở mục 2.
20. *(dev, 20/12 chiều)* `glow_dots` rải điểm **bằng LCG có seed cố định 77** (thay công thức xoắn ốc cũ): công thức bằng số nguyên ở mục 2, có test cố định 3 điểm đầu (`tools/content-cli/test/scene.test.ts`) để iOS và Android so cùng số. Seed không phải trường dữ liệu.
21. *(dev, 20/12 chiều)* `axis.show_number` **không thêm** vào schema (schema nghiêm, trường lạ bị từ chối): app không bao giờ vẽ số trên thanh kéo; mọi chữ trên trục nằm trong `axis.label` (Text). Cảnh trăng vì thế không thể hiện số ngày. → designer: xoá `show_number` khỏi `spec.json`.
22. *(dev, 20/12 chiều)* Trần keyframe mỗi track nâng từ 24 lên **48** (quỹ đạo trăng hơi lệch tròn cần 24 mốc cho x, y; 48 cho dư chỗ). Số track mỗi cảnh vẫn ≤ 24, lớp ≤ 12, cue 1–12.
23. *(dev, 20/12 chiều)* Tốc độ theo đoạn nằm trong dữ liệu: `cue.run_seconds` (số, 1–4, tuỳ chọn; mặc định 3) = số giây app chạy đoạn **từ mốc trước tới mốc này** khi bé bấm Chạy; mốc đầu không dùng. Markdown: dòng `run_seconds:` trong `#### cue`. Cảnh tiếng vọng đoạn 0,5 s dùng `run_seconds` ngắn, cảnh trăng đoạn 7 ngày dùng 3–4. Giảm chuyển động bỏ qua (nhảy tới mốc, không tween).
24. *(designer, 20/12)* Vị trí cảnh: **(a)** một trang trong Học. Lý do ở Thảo luận Q1.
25. *(designer, 20/12)* Ba hình nguyên thuỷ đủ cho ba cảnh với điều kiện `lit_disc` có `dark_color`, `wave_ring` có `angle` (hướng cung) và cung cố định ±16°; tia sét là **lớp ảnh** (`bolt`, `bolt_halo`), không phải hình nguyên thuỷ. Lý do ở Thảo luận Q2.
26. *(designer, 20/12)* Khung logic 360 × 300 u, `(x, y)` = tâm lớp, ảnh @2x; spec từng cảnh ở mục "Spec hình".
27. *(designer, 20/12)* Cảnh tiếng vọng đổi người gọi thành một bé (không phải sói) để dùng cùng một nhân vật ở hai làn và có pose nghe.
28. *(phiên chính, thay pm, 20/12; designer vẽ)* **G3 cảnh tiếng vọng: giữ bạn nhỏ nhưng bạn VỖ TAY**, không khum tay gọi, không há miệng. Lý do: bài 07 đã chọn tiếng vỗ tay để không rủ bé hét trong hang hay trên núi (07:24, 07:615). Pose nghe vẫn là đưa tay lên tai. `caller_call` vẽ lại: hai bàn tay chạm nhau trước ngực, vài mảnh vàng hoè quanh tay, miệng cười ngậm. Đã sửa `scenes.mjs`, `echo/svg/caller_call.svg` và chép vào `content/images/own/am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui.learn.scene.caller_call_a.svg`. Tên lớp `caller_call_*` giữ nguyên (không đổi spec, không đổi markdown).
29. *(designer, 20/12)* **Chín hình lựa chọn câu đoán** làm xong: thẻ vuông 200 × 200 u (xuất 400 px, tờ giấy phủ kín thẻ, không alpha), giấy cắt, không nét viền, màu từ tokens; nguồn `design/illustrations/motion-scene/guess.mjs` (chạy từ gốc repo), file ở `<cảnh>/svg/guess_*.svg`, bản chép ở `content/images/own/<chủ đề>/<slug>.learn.scene.guess_*.svg`; ba file chọn ảnh `content/images/discoverer/<chủ đề>/<slug>.json` đã đổi 9 khoá `learn.scene.guess_*` từ `.jpg` sang `.svg`. `guess_fire` và `guess_rain` không có tia sét (không hình nào có). `guess_shadow` vẽ bóng Trái Đất phủ lên trăng như một ý *đoán* (không có Mặt Trời trong hình, dải bóng từ Trái Đất sang trăng) và là lựa chọn sai duy nhất vẽ ý sai; ở mốc cuối cảnh trăng vẫn không có bóng nào. Ba hình mỗi cảnh khác nhau về hình lớn khi thu 56 pt (đĩa trăng bị bóng che / nửa sáng nửa tối / mây che; hai bạn một vách gần / một vách xa / hai làn; lửa / băng và chấm vàng / mưa xiên).
30. *(designer, 20/12)* `axis.show_number` xoá khỏi ba `spec.json` và khỏi `scenes.mjs` (theo quyết định 21 của dev: app không vẽ số).
31. *(designer, 20/12)* **Trang cảnh ở trạng thái giải thích chứa được 4 câu ngắn.** Spec cho ios-dev ở mục "Trang cảnh · trạng thái giải thích" bên dưới.

## Câu hỏi còn mở
- Vị trí cảnh trong luồng bài (Thảo luận Q1).
- Danh sách hình nguyên thuỷ đủ cho 3 cảnh hay cần lớp hình (Thảo luận Q2).
- Trần ký tự lời đọc mốc (Thảo luận Q3).
- Sau khi xong: có làm thêm cảnh (mùa, gió mùa, vòng tuần hoàn nước) và playtest hay không là việc Duy quyết, dựa trên bản chạy thử. pm sẽ ghi vào `cho-duy.md` khi ticket done.

## Hợp đồng `motion_scene` (dev, 20/12; ios-dev render theo mục này, content-editor và designer viết theo)

Nguồn sự thật: `packages/content-schema/schema/block.schema.json` (`MotionScene` và các `$defs` `Scene*`), bản zod `packages/content-schema/src/block.ts`, luật kiểm `tools/content-cli/src/validate/scene-rules.ts`, parser `tools/content-cli/src/markdown/convert.ts`. Bài mẫu chạy được: `tools/content-cli/test/fixtures/scene/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.md` (`### moon_scene`; nội dung chỉ để thử).

### 1. Ví dụ markdown đầy đủ (cảnh trăng, rút gọn lời; content-editor viết lời thật)

Đặt trong `## Học`, ngay sau `### explore` (block `explore_groups` có `#### group explore_carb`). Mỗi dòng `tên: giá trị`; `#### <loại> <key>` là con của block.

```markdown
### moon_scene
id: 9b1f2c7e-5d0a-4a33-8e61-2f4c7d9a1b01     <- content-cli ids tự điền nếu để trống
type: motion_scene
version: 1
min_app_version: 0.5.0
after_group: explore_carb                      <- key của #### group mà cảnh đứng sau
title.en: The Moon in a month                  <- tên cảnh (nhãn VoiceOver), không đọc to
title.vi: Mặt Trăng trong một tháng
frame.width: 360                               <- khung logic, đơn vị u (đề xuất 360 × 300)
frame.height: 300
axis.unit: day                                 <- day | second | stage
axis.min: 0                                    <- t chạy từ min tới max
axis.max: 29.5
axis.label.en: One trip, about a month         <- chú thích thanh kéo (không ghi "âm lịch", không số ngày)
axis.label.vi: Một vòng, khoảng một tháng
predict.question.en: What will the Moon look like all month?
predict.question.vi: Cả tháng, Mặt Trăng sẽ trông thế nào?
predict.explanation_correct.en: Yes! We see more or less of its lit side.
predict.explanation_correct.vi: Đúng rồi! Ta thấy nhiều hay ít phần được chiếu sáng.
predict.explanation_wrong.en: Not quite, and that is fine. We see more or less of its lit side.
predict.explanation_wrong.vi: Chưa đúng, không sao. Ta thấy nhiều hay ít phần được chiếu sáng.

#### predict opt_same                          <- 2–3 lựa chọn của câu đoán, đủ hình, đúng một "correct: true"
label.en: Always round
label.vi: Luôn tròn
image.brief: Vầng trăng tròn đầy trên nền trời đêm. Từ khoá tìm ảnh (EN): full moon night sky
image.alt.en: A round Moon
image.alt.vi: Vầng trăng tròn

#### predict opt_change
label.en: Its shape changes
label.vi: Hình của nó đổi
image.brief: Bốn vầng trăng: non, lưỡi liềm, bán nguyệt, tròn. Từ khoá tìm ảnh (EN): moon phases
image.alt.en: Four Moon shapes
image.alt.vi: Bốn hình dạng của trăng
correct: true

#### layer space                               <- lớp ảnh (giấy cắt): không có "shape:", có image.*
image.brief: Nền không gian tối, hai nửa. Từ khoá tìm ảnh (EN): night sky
image.alt.en: Dark space
image.alt.vi: Không gian tối
x: 180                                         <- tâm lớp, đơn vị u
y: 150
w: 360                                         <- cỡ khung của lớp, đơn vị u
h: 300

#### layer moon_top                            <- lớp hình nguyên thuỷ: có "shape:", màu là khoá token
shape: lit_disc
color: giay
dark_color: cham_deep
x: 95
y: 150
w: 24
h: 24
angle: 90                                      <- góc lệch e (độ): 90 = nửa vầng sáng
rotation: 180                                  <- xoay lớp (độ, theo chiều kim đồng hồ): quay phần sáng về phía Mặt Trời (bên trái)
orbit.cx: 95                                   <- đi trên đường tròn tâm (95,150) bán kính 60; x, y bị bỏ qua
orbit.cy: 150
orbit.radius: 60
orbit_angle: 180                               <- 180° = bên trái Trái Đất (trăng non)

#### layer moon_sky
shape: lit_disc
color: giay
dark_color: cham_deep
x: 270
y: 150
w: 100
h: 100
angle: 0

#### track moon_top_orbit                       <- keyframe: layer, prop, kf.<n>: t | giá trị | easing (easing có thể bỏ)
layer: moon_top
prop: orbit_angle
kf.1: 0 | 180
kf.2: 29.5 | 540

#### track moon_sky_angle
layer: moon_sky
prop: angle
kf.1: 0 | 0
kf.2: 29.5 | 360

#### cue c_new                                 <- 3–6 mốc, t tăng dần
t: 0
say.en: At new Moon, its lit side faces away from us.     <- phụ đề + clip đọc (EN ≤ 60 ký tự và ≤ 10 từ; VI ≤ 70 ký tự)
say.vi: Trăng non: mặt sáng quay đi, ta không thấy.
alt.en: The Moon is left of Earth, near the Sun. The sky view is dark.   <- VoiceOver: tả đúng điều đang thấy
alt.vi: Mặt Trăng ở bên trái Trái Đất, gần Mặt Trời. Bầu trời tối.

#### cue c_half
t: 7.4
say.en: Now we see half of its lit side.
say.vi: Giờ ta thấy một nửa phần được chiếu sáng.
alt.en: The Moon is below Earth. A half Moon shines on the right.
alt.vi: Mặt Trăng ở phía dưới Trái Đất. Nửa vầng trăng sáng ở bên phải.
```

Cú pháp phụ:
- Một cảnh khác có thể dùng nhiều track cho một lớp (mỗi prop một track), tối đa 24 track, 12 lớp, 12 mốc (schema); luật nội dung chặt hơn (3–6 mốc).
- Số viết bằng dấu chấm (`29.5`), không dấu phẩy.
- Lớp `wave_ring`: `shape: wave_ring`, `color:`, `thickness:` (mặc định 6); track `radius`, `opacity`. Lớp `glow_dots`: `shape: glow_dots`, `color:`, `dots:` (3–24, mặc định 12), `dot_size:` (mặc định 5); track `fill` (0–1), `opacity`. Tia sét là **lớp ảnh** (`#### layer bolt`) với track `opacity` kiểu `hold`, ví dụ `kf.1: 0 | 0 | hold`, `kf.2: 2.4 | 1 | hold`, `kf.3: 2.6 | 0`.

### 2. Hợp đồng JSON cho ios-dev (đường dẫn: `lesson.learn[i]` với `type == "motion_scene"`)

Trường theo thứ tự schema: `id, key, type, version, min_app_version?, after_group, title{en,vi}, frame{width,height}, axis{unit,min,max,label{en,vi}}, layers[], tracks[], cues[], predict{...}`.

**Đơn vị và toạ độ.** Mọi toạ độ, cỡ, bán kính, độ dày là **u** trong khung `frame` (gốc ở góc trên trái, x sang phải, y xuống dưới); app nhân một hệ số đều `scale = chiều ngang trang / frame.width`. Góc tính bằng **độ**. `opacity`, `fill` trong [0,1]. `x, y` = tâm lớp; `w, h` = cỡ khung lớp; `rotation` quay quanh tâm lớp, **theo chiều kim đồng hồ** trên màn; `scale` nhân `w`, `h` quanh tâm (mặc định 1).

**Giá trị mặc định của lớp** (khi không có track): `rotation 0, opacity 1, scale 1, angle 0, radius 0, fill 0, orbit_angle 0, thickness 6, dots 12, dot_size 5`. Màu mặc định: `lit_disc` color `giay`, dark_color `cham_deep`; `wave_ring` color `giay`; `glow_dots` color `vang_hoe`. Thứ tự vẽ: lớp đầu mảng ở dưới cùng. Không có nét viền trên hình (style E); `thickness` chỉ là độ dày vòng sóng.

**Giá trị tại `t`.** Với mỗi lớp và mỗi `prop` có track: tìm đoạn `frames[k]`, `frames[k+1]` chứa `t` (`frames[k].t ≤ t < frames[k+1].t`); `u = (t − t_k) / (t_{k+1} − t_k)`; `v = v_k + (v_{k+1} − v_k) · e(u)` với `e` theo `frames[k].ease` (mặc định `linear`): `linear: u`, `ease_in: u²`, `ease_out: 1 − (1 − u)²`, `ease_in_out: 3u² − 2u³`, `hold: 0` (giữ `v_k` tới `t_{k+1}`, rồi nhảy). `t` trước mốc đầu giữ `v` của mốc đầu; sau mốc cuối giữ `v` của mốc cuối. Prop không có track dùng giá trị tĩnh của lớp. Mỗi cặp (layer, prop) tối đa một track; `t` các mốc tăng chặt (validate bảo đảm). Nội suy trên số thực, không làm tròn.

**Lớp có `orbit {cx, cy, radius}`:** vị trí tâm lớp = `(cx + radius · cos a, cy − radius · sin a)` với `a = orbit_angle` (độ), 0° là bên phải tâm, tăng ngược chiều kim đồng hồ trên màn; `x`, `y` bị bỏ qua.

**Hình nguyên thuỷ** (chỉ ba hình; `shape` lạ: bỏ lớp, ghi analytics, không bỏ cảnh):
- `lit_disc`: đĩa đường kính `min(w, h) · scale` tại tâm lớp, vẽ đĩa tối (`dark_color`) rồi phần sáng (`color`), sau đó cả hai xoay theo `rotation`. Props: `x y scale rotation opacity angle` (+ `orbit_angle` nếu có `orbit`). `angle` = góc lệch `e` (độ, mọi số thực, lấy `e mod 360`). Phần sáng: `e ∈ (0,180)` sáng ở **bên phải** (trăng đang tròn dần nhìn từ nửa cầu bắc), `e ∈ (180,360)` sáng ở **bên trái** (trăng khuyết dần), `e = 0` hoàn toàn tối, `e = 180` sáng cả đĩa. Hình học: gọi R là bán kính, `c = cos e`; nửa phía sáng là nửa đĩa bên sáng; đường ranh (terminator) là nửa elip bán trục ngang `R · |c|`, bán trục dọc `R`: nếu `c > 0` (lưỡi liềm) phần sáng = nửa đĩa bên sáng **trừ** nửa elip nằm trong nửa đó; nếu `c < 0` (gần tròn) phần sáng = nửa đĩa bên sáng **cộng** nửa elip nằm ở nửa đối diện; `c = 0` đúng nửa đĩa. Tỉ lệ diện tích sáng = `(1 − cos e) / 2`. Nội dung không khai "ngày" hay "âm lịch": cảnh trăng tuần chỉ đặt `angle` = `360 · t / 29.5`.
- `wave_ring`: **cung sóng**, không phải vòng kín: tâm `(x, y)`, bán kính ngoài `radius` (u), hướng `angle` (độ, 0 = sang phải, 180 = sang trái, ngược chiều kim đồng hồ trên màn), cung ±16° quanh hướng đó. Hai dải đồng tâm: dải ngoài có mép ngoài ở `radius`, dải trong có mép ngoài ở `radius − 9`; mỗi dải dày `thickness` (u) hướng vào tâm, đầu cung cắt phẳng theo bán kính, màu `color`, độ mờ `opacity`, không viền. Props: `x y opacity radius angle`. `radius ≤ 0` hoặc `opacity ≤ 0`: không vẽ. *(Sửa SK-189, 21/12: thay câu "không kẹp" cũ.)* Lớp hình đầu tiên của cảnh (không tính nhãn) là ảnh phủ cả khung 360×300 (x 180, y 150, w 360, h 300); `wave_ring` chỉ vẽ trên phần giấy của ảnh đó (alpha ≥ 0.9) và bị cắt theo khung bo góc 6 u; cảnh có `wave_ring` mà lớp đầu không phủ khung thì `content-cli validate` cảnh báo `scene_wave_ring_no_backdrop`. Khi Giảm chuyển động: vẽ tại `radius`, `opacity` của mốc, không lan.
- `glow_dots`: `dots` chấm tròn bán kính `dot_size/2` (lõi) tại các điểm rải trong hộp `w × h` tâm `(x, y)`. **Điểm rải (Double, chính xác bit, iOS = Android):** `s = 77` (uint32); mỗi lần lấy số: `s = (s · 1664525 + 1013904223) mod 2^32` rồi `r = s / 4294967296`. Ứng viên: `px = x − w/2 + r₁ · w`, `py = y − h/2 + r₂ · h` (`r₁` lấy trước, `r₂` sau). Nhận ứng viên nếu cách mọi điểm đã nhận **≥ 11 u** (`hypot`), không thì bỏ cả hai số và lấy ứng viên mới; sau 500 lần bỏ liên tiếp thì nhận luôn. Lặp tới đủ `dots` điểm. `s · 1664525` < 2^53 nên Double/Int64 đều đúng; Swift dùng `UInt64` hoặc `&*` trên `UInt32` rồi `&+`. Vector: hộp `x 190, y 102, w 180, h 44, dots 18` cho ba điểm đầu `(147.863712, 91.5613)`, `(197.572731, 102.797591)`, `(226.356259, 88.603947)` (sai số 1e-6). Chấm `k` (0-based) sáng khi `k < round(dots · fill)` (làm tròn xa 0); các điểm giữ nguyên chỗ khi `fill` tăng. Vẽ: quầng `dot_size · 0.95` bán kính opacity 0.45 · `opacity`, lõi `dot_size/2` màu `color` (token `vang_hoe_light` cho lõi). Props: `x y opacity fill`. Không nhấp nháy.
- Tia sét **không phải** hình nguyên thuỷ: là lớp ảnh giấy cắt với track `opacity` (kiểu `hold` nếu muốn loé). Luật chống nhấp nháy: một track `opacity` sáng lên tối đa 3 lần (validate: `scene_flash_rate`); app phải giữ mỗi đoạn giữa hai mốc ≥ 1 s khi chạy.

**Mốc và điều khiển.** Thanh kéo chạy theo `t ∈ [axis.min, axis.max]` (`axis.label` là chú thích, Text). Mốc hiện tại = `cue` cuối cùng có `cue.t ≤ t` (chưa tới mốc đầu thì dùng mốc đầu). ◀ ▶ nhảy tới `cue.t` trước/sau. "Tới mốc cuối" = `t ≥ cues.last.t` (ít nhất một lần, chạy hay kéo). Chạy: đoạn từ mốc trước tới mốc này chạy đều theo `t` trong `cue.run_seconds` giây (mặc định 3, tối đa 4; quyết định 23), rồi chờ clip của mốc đọc xong. Tốc độ theo `t` mỗi đoạn thế là `(cue.t − mốc_trước.t) / run_seconds`.

**Lời đọc.** `cue.say = { en, vi, audio:{en, vi} }`: phụ đề EN/VI + clip theo giọng bé chọn, hash trong `audio` là asset `assets/<sha256>.<ext>` của gói như mọi Spoken khác (tải, bundle, check-pack không đổi). `cue.alt = {en, vi}`: `accessibilityValue` của mốc hiện tại; `title` là `accessibilityLabel` của cảnh. `predict.question`, `predict.options[].label`, `predict.explanation_correct`, `predict.explanation_wrong` cũng là Spoken có clip. `predict.options[].image` là Image (asset là ảnh đã qua pipeline như mọi lựa chọn).

**Câu đoán.** `options[]` có đúng một `correct: true` (`validate` bảo đảm); các lựa chọn khác không có trường `correct`. Khi bé chọn xong: so khớp với `correct`, hiện `explanation_correct` nếu trúng, `explanation_wrong` nếu chưa trúng. Không điểm, không lưu, không gửi (quyết định 3).

**Giảm chuyển động.** Không có trường riêng: khung tĩnh = đánh giá mọi track tại `t = cue.t`. Nút "Bước kế" nhảy `t` tới `cue.t` kế, không tween; kéo thanh vẫn đánh giá tại `t` của tay bé.

**Tương thích.** App không biết `type: motion_scene` (app cũ): bỏ block. Chủ đề có cảnh: `build` đòi `min_app_version` ≥ 0.5.0 (quyết định 17), nên app cũ thấy "cần cập nhật" thay vì mất trang. `after_group` không tìm thấy trong bài (không xảy ra sau `validate`): bỏ block. Block có field lạ bị schema từ chối ở `validate` (strict), nên app không gặp field lạ trong gói do content-cli tạo.

### 3. Đề xuất đoạn cho `content/TEMPLATE.md` (content-editor chép; dev không sửa `content/`)

> **### scene (Học, `type: motion_scene`, Discoverer)** — một trang Học chạy cảnh chuyển động giải thích một quá trình, kèm một câu đoán trước. Đặt ngay sau `### explore`, `after_group:` ghi key của `#### group` mà cảnh đứng sau. Mỗi cảnh: 3–6 mốc `#### cue` (lời đọc `say.en/vi` ≤ 60/70 ký tự, EN ≤ 10 từ, một ý mỗi mốc; `alt.en/vi` tả điều đang thấy cho VoiceOver); 2–3 lựa chọn `#### predict` có hình (đúng một `correct: true`) và hai lời giải thích `predict.explanation_correct`, `predict.explanation_wrong` (lời "chưa đúng, không sao"); `#### layer` (ảnh giấy cắt `image.*`, hoặc `shape:` là `lit_disc`, `wave_ring`, `glow_dots`) và `#### track` (keyframe `kf.<n>: t | giá trị | easing`) là phần designer đặc tả, content-editor chỉ viết chữ và nhờ designer điền lớp, track. Chữ không có "âm lịch", không số ngày, không số đo mà bài không dạy. Mã lỗi: `scene_*` (xem ticket SK-188).

### 4. Việc còn lại của dev trên mục này
- Đã xong 20/12 chiều: đường ảnh alpha (quyết định 18), `wave_ring.angle`, `glow_dots` có seed, trần 48 keyframe, `run_seconds`, `scene_image_missing` là lỗi ở `build`. Chưa có: lớp `kind: label` (chữ trên khung) nếu designer/ios-dev cần.
- ~~Chưa chạy `tts` và `build`~~ Đã chạy ở vòng 3, số đo ở mục 6.

### 5. Vòng 2 của dev (20/12): fetch ảnh, hợp đồng khoá audio, lệnh chờ chạy

**`images fetch` (xong).** Chạy cho đúng 3 file chọn ảnh (`content/images/discoverer/{he-mat-troi/mat-trang-trang-tron-trang-khuyet,am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui,thoi-tiet-va-thien-tai/giong-sam-va-set}.json`): 0 lỗi, 0 tải mới từ mạng (mọi ảnh cảnh là `own`), 34 ảnh tự vẽ xử lý mới = 25 lớp + 9 `guess_*`, vào `content/.images/` (cache, không commit).
- Kênh alpha đã đo bằng sharp: lớp có phần trong suốt từ 54% (bụi cây) tới 100% (vòng sóng, tia sét); 2 nền (`bg_lanes`, `bg_storm`) trong suốt 8–11% (vầng bên ngoài khung) là đúng; 9 `guess_*` trong suốt 0%, đúng như dự kiến. Kích thước lớp từ 48×48 tới 1440×1200.
- Dung lượng 34 file WebP trong cache: **324 KB** (lớp 1–29 KB, `guess_*` 8–15 KB mỗi ảnh). Trong gói, lớp alpha bỏ qua bước JPEG → WebP (giữ nguyên file), còn `guess_*` đi đường ảnh thường (cạnh dài 800/640/512 theo vai trò), nên gói không vượt con số này; số thật đo ở `build`.
- `images fetch` in thêm cảnh báo `image_small` cho 14 lớp nhỏ (marker_dot 48×48, moon_top 112×112, kid_back, caller_*, ice_*, hut_low, bush_low, pole_tall...). Đó là cảnh báo của luật ảnh thẻ (cạnh dài ≥ 600 px) và **không áp cho lớp cảnh**: lớp là hình giấy cắt đặt theo u, nhỏ là bình thường. Đề xuất cho pm/tester: bỏ qua `image_small` cho khoá `learn.scene.*` (dev có thể thêm miễn trừ vào `images/lessons.ts` nếu pm đồng ý; chưa làm vì đổi luật chung).

**`validate` sau fetch.** 3 chủ đề: 0 lỗi (he-mat-troi 19 cảnh báo, am-thanh-quanh-ta 16, thoi-tiet-va-thien-tai 18). **`scene_image_missing` vẫn còn ở `validate`, và đó là thiết kế**, không phải thiếu ảnh: `validate` đọc markdown, không đọc cache ảnh, `image.asset` chỉ được điền lúc `build` (`scene-rules.ts` dòng 76: validate = cảnh báo, build = lỗi). Chỉ `build` mới xác nhận hết thiếu ảnh; sẽ kiểm ở lần build đầu (nếu còn thì build exit 1 và liệt kê lớp). Mọi lớp và 9 ảnh `guess_*` đã có trong cache, và `same_as` của `caller_call_b`, `caller_hear_b` đã fetch xong không lỗi (trả lời Q5b: được).

**Trả lời Q4 (content-editor, ios-dev): có, pipeline đã sinh clip cho cả câu đoán lẫn lời giải thích.** `collectSpoken` (src/spoken.ts) lấy mọi `Spoken` trong block, và test `scene.test.ts` ("Spoken: lời đọc từng mốc...") kiểm các con trỏ dưới đây; `build` còn kiểm gói có hash EN + VI cho mọi mốc và `explanation_wrong`. Khoá TTS **không cần thêm**. Không đọc: `title`, `axis.label`, `cue.alt` (là Text).

Hợp đồng khoá audio cho ios-dev (đường dẫn trong `lesson.learn[i]`, `type == "motion_scene"`; mỗi nút là `{ en, vi, audio: { en, vi } }`, hash = asset `assets/<sha256>.m4a`):
| Chỗ | Con trỏ | Số clip mỗi tiếng/cảnh | Khi nào phát |
| --- | --- | --- | --- |
| Lời mốc | `cues[k].say` | 5–6 | khi vào mốc (chạy tự động hoặc bấm ▶/◀), phụ đề = `say` |
| Câu đoán | `predict.question` | 1 | khi tờ đoán hiện |
| Lựa chọn | `predict.options[j].label` | 3 | chạm lựa chọn, như nhãn lựa chọn khác |
| Giải thích đúng | `predict.explanation_correct` | 1 | sau khi bé chọn lựa chọn `correct: true` |
| Giải thích sai | `predict.explanation_wrong` | 1 | sau khi bé chọn lựa chọn khác; **chỉ phát một trong hai** |
Quy ước phát (đề xuất, ios-dev chốt với designer, theo Q4 ← designer): tờ giải thích đọc `explanation_*` ngay khi hiện; nếu bé tới mốc cuối thì đọc `say` mốc cuối rồi mới tới giải thích (nối hai clip), nút nghe lại đọc lại giải thích. Tổng: 11–12 `Spoken` mỗi cảnh, 34 cho ba cảnh, mỗi chuỗi có EN và VI = 68 clip.

**Số clip còn phải sinh (đo bằng `import` vào thư mục tạm rồi so cache `content/.audio`, chưa chạy tts).** 34 chuỗi Spoken của cảnh (04: 12, 07: 11, 02: 11), 1488 ký tự EN, 1530 ký tự VI; trong cache chưa có 32 chuỗi EN và 32 VI (2 chuỗi trùng chữ với clip cũ). Ngoài cảnh, các bài 04, 07, 02 (và 08) mà content-editor sửa chữ ở vòng 2 (`age_words_en`, q5 `explanation_*` của bài 04, câu 08...) cũng sẽ có vài clip mới; `tts` tự phát hiện, không cần liệt kê. Ước lượng thời gian theo báo cáo `report-am-thanh-quanh-ta-03*.json`: EN khoảng 0,9 s/clip (109 clip, 93 s) → 32 clip cảnh + vài clip bài khoảng **1 phút mỗi chủ đề**; VI có tự kiểm ASR khoảng 10 s/clip (106 clip, 1065 s) → khoảng **6 phút mỗi chủ đề**, tối đa 3 chủ đề ≈ 20 phút cả hai tiếng nếu chạy tuần tự (VI có thể lâu hơn nếu nhiều cờ đổi seed). Dung lượng clip: m4a mono 64 kbps ≈ 8 KB/giây; 68 clip × ~3 s ≈ **1,6 MB** thêm, cộng ảnh ≤ 0,3 MB → gói tăng ước **~1,9 MB** cho ba chủ đề (số thật đo ở build).

**Lệnh chuẩn bị sẵn (CHƯA CHẠY; phiên chính báo khi ios-dev xong build/test).** Từ gốc repo, một chủ đề một lượt (không chạy song song):
```
for t in he-mat-troi am-thanh-quanh-ta thoi-tiet-va-thien-tai; do
  npm --prefix tools/content-cli run refresh -- content/discoverer/$t --synth
done
```
`refresh` = import → tts en → tts vi → chép vào `content/.build/tts/discoverer/<chủ đề>` (SK-176). Rồi build theo lệnh `refresh` in ở cuối (cờ `--min-app-version 0.5.0`, `--images content/images --image-cache content/.images`); ghi dung lượng gói trước/sau vào đây. `images fetch` đã xong nên không cần chạy lại. Nghe thử VI: các clip còn cờ ASR xem `content/.audio/report-*-vi.json`, phân loại bằng `asr-flags`.

- `check-pack` không đổi: clip và ảnh của cảnh là asset thường (test build trong `tools/content-cli/test/scene.test.ts` kiểm gói có hash EN + VI của mọi mốc).

### 6. Vòng 3 của dev (20-21/12): TTS, build, đo gói

**Lệnh đã chạy** (từ gốc repo; script chạy nền ở `/private/tmp/claude-501/s/950871985066/scratchpad/run.sh` và `build.sh`):
```
for t in he-mat-troi am-thanh-quanh-ta thoi-tiet-va-thien-tai; do
  npm --prefix tools/content-cli run refresh -- content/discoverer/$t --synth      # tuần tự, một tiến trình TTS VI
done
node tools/content-cli/src/cli.ts build $(find content/.build/tts -mindepth 3 -name '*.json' | LC_ALL=C sort) \
  --out content/.build/pack --require-lang en,vi --min-app-version 0.4.0 --images content/images --image-cache content/.images
sh tools/content-cli/scripts/check-pack.sh content/.build/pack
```
Trước khi chạy: không có `run-vi.sh`, tts hay khoá `.run-vi.lock` nào đang chạy.

**TTS.** Log `content/.build/logs/sk188-refresh.log`. 0 lỗi, không cờ ASR còn lại cho clip mới. Cảnh báo `[loanword]` ở bài 03 `typhoon`/`hurricane` có từ trước, ngoài cảnh.
| Chủ đề | Clip EN mới | Clip VI mới | EN | VI (gồm tự kiểm ASR) | Tổng chủ đề |
| --- | --- | --- | --- | --- | --- |
| he-mat-troi | 13 | 13 | 19,8 s | 3 phút 28,9 s | 3 phút 51 s (23:51:41 → 23:55:32) |
| am-thanh-quanh-ta | 9 | 9 | 11,3 s | 51,0 s | 1 phút 05 s |
| thoi-tiet-va-thien-tai | 11 | 11 | 13,4 s | 3 phút 07,7 s | 3 phút 23 s |
Tổng 33 clip EN + 33 clip VI mới (66 clip) trong 8 phút 20 s. Số clip mới nhiều hơn 32/chủ đề dự tính vì dùng lại clip cũ trùng chữ; mọi Spoken của cảnh (12 + 11 + 11 = 34 chuỗi) đã có EN và VI. Cờ ASR: lượt tự kiểm đầu cắm 3 clip mỗi ở he-mat-troi ("Trăng non...", "Bóng Trái Đất che trăng", "Mây che mất một phần trăng") và thoi-tiet ("Gió tung những hạt băng lên xuống.", "Sét đánh vào cột cao...", "Lửa trong đám mây"); thử thêm 4 seed thì cả 6 clip giữ biến thể 1 và sạch (`flags: []`; "sét" nghe thành "xét" là cặp nhầm quen loại q). am-thanh-quanh-ta không có cờ. Cả 33 clip VI mới có `flags: []` trong `content/.audio/report-*-vi.json`. Mục "cờ" còn lại của báo cáo (20, 93, 42 dòng: k 0, q 73 + 16 + 27, m 4 + 20 + 15) là clip cũ của chủ đề, không đổi so với trước và không thuộc cảnh.

**Build.** Log `content/.build/logs/sk188-build.log` (49 s, exit 0). 34 chủ đề, 239 bài, 54 753 asset (audio EN 24 270, VI 24 696, ảnh 5 787), gói `content/.build/pack`. 3 chủ đề `min_app_version` 0.5.0 (`thoi-tiet-va-thien-tai`, `he-mat-troi`, `am-thanh-quanh-ta`), 31 chủ đề 0.4.0 (xem quyết định 44). Version của 3 chủ đề: `he-mat-troi` `9fe1641e3816`, `am-thanh-quanh-ta` `72e8c736a6fe`, `thoi-tiet-va-thien-tai` `4e5f0454d696`.
- `scene_image_missing`: **0** (cả `build` lẫn log).
- Kiểm bằng script riêng (đọc gói, `sharp`): cả 3 cảnh `block min_app_version` 0.5.0; mọi lớp `kind: image` có file `.webp` trong gói và **có kênh alpha** (9/9, 8/8, 10/10); chín ảnh `guess_*` có ảnh trong gói; mọi Spoken của 5 loại (mốc 6 + 5 + 5, câu đoán 1, nhãn lựa chọn 3, giải thích đúng 1, giải thích sai 1 mỗi cảnh) có clip EN và VI, file có thật, `kind: audio`, đúng `lang`.

**Dung lượng** (trước = gói build ngày 17/12 lưu ở `/private/tmp/claude-501/s/950871985066/scratchpad/manifest-before.json`, tính bằng tổng asset mà pack.json của chủ đề trỏ tới, cộng pack.json):
| Chủ đề | pack.json trước → sau | Asset trước → sau | Tăng |
| --- | --- | --- | --- |
| he-mat-troi | 591 330 → 616 326 B | 14 457 754 (1 925) → 14 768 224 B (1 961) | +335 K (+36 asset) |
| am-thanh-quanh-ta | 468 238 → 488 350 B | 15 291 902 (1 714) → 15 493 457 B (1 743) | +221 K (+29 asset) |
| thoi-tiet-va-thien-tai | 481 484 → 500 702 B | 12 593 507 (1 715) → 12 852 844 B (1 750) | +279 K (+35 asset) |
Ba chủ đề tăng khoảng **0,84 MB** (≤ 3 MB, đạt). Cả gói: 492 468 975 B (54 691 file) → 493 336 731 B (54 789 file), +0,87 MB gồm cả manifest. Lưu ý: gói trước là bản 17/12, nên số tăng gồm cả vài clip của chữ bài do content-editor sửa sau đó, không chỉ cảnh.

**check-pack.** Log `content/.build/logs/sk188-check-pack.log`; **exit 0** (00:30 → 01:03, ~33 phút vì hai lần chạy dở bị bỏ; một lượt đầy đủ ~20 phút): sha256 + size 54 787 file khớp manifest, ảnh 5 787 hash khớp, EN 24 270 / VI 24 696 clip khớp, không `brief`, không thiếu file, trần ảnh 0 lỗi sau khi sửa quyết định 43. Sau sửa `check-pack.sh`, `build.test.ts` + `split.test.ts` + `usage.test.ts` 56/56 xanh (`sk188-npm-test-after-checkpack.log`).

**npm test.** Log `content/.build/logs/sk188-npm-test.log`. `packages/content-schema`: 239/239 xanh. `tools/content-cli`: 895/895 xanh (sau khi thêm 1 test `usage.test.ts`; trước khi sửa `check-pack.sh`); bước `test:audio` 17/20, **3 đỏ có từ trước ngoài SK-188** (`audio-opus.test.ts`: "mẫu 1/2/3 vi: cùng PCM giải mã" so MD5 giải mã `ffmpeg` với mẫu `docs/audio-samples/*-opus16.ogg`; SK-188 không đụng mã audio; nhiều khả năng bản `ffmpeg`/opus trên máy khác bản lúc SK-119 và SK-185 ghi "20" xanh). Cần tester/pm quyết: cập nhật mẫu hay ghim bản `ffmpeg`.
### 7. Vòng 2 của dev (21/12): lớp nhãn `kind: label` (hợp đồng cho ios-dev, content-editor, tester)

Tester vòng 1 góp ý cảnh trăng thiếu nhãn "From above · Nhìn từ trên" và "We see · Bé thấy". Phiên chính (thay pm) chốt loại lớp thứ ba. Chưa build gói.

**Hợp đồng JSON** (một phần tử của `layers[]`, cùng mảng với lớp ảnh và hình):

```
{ "key", "kind": "label", "label": { "en", "vi" }, "x", "y", "anchor": "leading" | "center", "tone": "light" | "dark", "opacity"? }
```

- `x`, `y` tính bằng u trong khung của cảnh (mặc định 360 × 300); `anchor` quyết định `x` là mép trái chữ (`leading`) hay tâm chữ (`center`). `opacity` 0..1, mặc định 1.
- Không có `image`, `shape`, `w`, `h`, `color`, `dark_color`, `rotation`, `scale`, `angle`, `radius`, `fill`, `orbit`, `orbit_angle`, `thickness`, `dots`, `dot_size`: schema từ chối (Ajv và zod cùng báo đúng con trỏ). Lớp ảnh và lớp hình giờ cần `w`, `h` do schema kiểm theo `kind` (trước đây bắt buộc ở mọi lớp).
- Track chỉ được `x`, `y`, `opacity` (`SCENE_PROPS.label`); `rotation`, `scale` và mọi prop khác trên nhãn báo `scene_track_prop_invalid`.
- Nhãn là Text hiển thị, không TTS: không thêm khoá nói, không vào `collectSpoken`, không cần audio hay `--require-assets`. Không có ảnh nên không vào pipeline ảnh. Màu chữ do `tone` chọn (token do ios-dev), không có color riêng.
- Vẽ theo thứ tự mảng như mọi lớp; đặt nhãn sau cùng trong mảng để nằm trên hình.
- Trần: `layers` tối đa **16** trong schema (12 lớp hình + 4 nhãn; `scene_layer_count` kiểm 12 lớp không phải nhãn, `scene_label_count` kiểm 4 nhãn). Nhãn không tính vào 12 (phiên chính chốt 21/12, vì bài 07 có 11 lớp hình + 2 nhãn = 13).
- **Quy ước vị trí và vẽ (ios-dev, quyết định 47; `content/TEMPLATE.md` đã ghi):** `(x, y)` là đường cơ sở của dòng EN; dòng VI nằm thấp hơn dòng EN 12 u; `anchor: center` canh giữa từng dòng riêng (EN và VI mỗi dòng tâm tại `x`), `leading` canh mép trái cả hai dòng tại `x`. Tác giả đặt `y` theo đường cơ sở EN, không theo hộp chữ.
- Gói đã build trước đó vẫn đọc được: chỉ cảnh nào có nhãn mới có `kind: label`; bản app chưa biết `label` phải bỏ qua lớp lạ và ghi analytics, không crash. Cảnh dùng nhãn nên giữ `min_app_version` của ios-dev khi renderer nhãn vào app.

**Markdown** (cú pháp lớp hiện có, `#### layer <key>`):

```
#### layer lbl_above
kind: label
label.en: From above
label.vi: Nhìn từ trên
x: 14
y: 24
anchor: leading
tone: light
opacity: 0.9       (tuỳ chọn)
```

**Mã lỗi mới** (đều lỗi, có test ở `tools/content-cli/test/scene.test.ts` và `packages/content-schema/test/scene.test.mjs`):

| Mã | Khi nào | Nơi báo |
| --- | --- | --- |
| `scene_label_lang_missing` | nhãn thiếu `label.en` hoặc `label.vi` (báo ở dòng nhãn) | converter markdown (như `scene_lang_missing`, không nằm trong `ISSUE_LEVELS`) |
| `scene_label_too_long` | EN > 16 ký tự hoặc > 3 từ; VI > 20 ký tự | validate |
| `scene_label_count` | quá 4 nhãn một cảnh | validate |
| `scene_layer_count` | quá 12 lớp không phải nhãn | validate |

Hằng số nằm ở `SCENE_LABEL_MAX_*`, `SCENE_MAX_LAYERS` trong `tools/content-cli/src/validate/scene-rules.ts` (cố định trong code, chưa đưa vào `rules.json` để khỏi đụng vùng content-editor).

**Quyết định đã ghi (dev):**
1. Trần 16 cho schema, trần từng loại cho validate: schema chỉ chặn hình dạng, luật nội dung ở content-cli (cùng cách `cue_count`).
2. Nhãn không có `w`, `h`: app đo chữ, và ép `w/h` cho chữ sẽ lệch khi VI dài hơn EN. Đổi lại giới hạn ký tự chặt (16/20).
3. `anchor`, `tone` bắt buộc: không mặc định ngầm để content-editor phải chủ động chọn nền sáng hay tối.
4. Không cho track `rotation`/`scale`: chữ nghiêng hoặc to nhỏ giữa cảnh khó đọc với bé; kiểm bằng `scene_track_prop_invalid`.

**Đối chiếu với mẫu `### scene` trong `content/TEMPLATE.md` (content-editor, đã đọc, không sửa file):** đúng hợp đồng ở: `kind: label`, `label.en|vi`, `x`, `y`, `anchor`, `tone`, ≤ 4 nhãn, EN ≤ 16 ký tự và ≤ 3 từ, VI ≤ 20 ký tự, nhãn đặt sau cùng, không tiếng đọc. Khác hoặc thiếu (content-editor chỉnh):
- Ghi chú `x:` nói "đường cơ sở dòng EN, dòng VI nằm dưới 12 u". Hợp đồng dev không ấn định điều này: `(x, y)` là điểm neo của nhãn và cách xếp hai ngôn ngữ do renderer của ios-dev quyết. Nên chỉ ghi "(x, y) = điểm neo trong khung 360 × 300, theo u", hoặc xin ios-dev xác nhận quy ước rồi mới giữ câu đó.
- Thiếu dòng `opacity:` (tuỳ chọn, 0..1).
- Dòng `prop:` của `#### track` chưa nói nhãn chỉ có `x`, `y`, `opacity`.
- Ghi chú về trần lớp: nhãn không tính vào 12 lớp hình (tối đa 12 hình + 4 nhãn).
- Đoạn "theo ghi chú dev trong ticket SK-188 nếu khác" có thể bỏ, mục này là ghi chú đó.

**Việc cho lần build phát hành (chưa chạy lượt này):**
- `pack-split/bundle` và `remote` phải build lại bằng `content-cli build --split` trước khi phát hành (pm chốt qua phiên chính). Content-editor thêm nhãn vào bài 04 và 07 rồi phiên chính báo dev build lại; gói trong máy tester hiện chưa có nhãn.
- Trước khi build: `content-cli validate` ba bài có cảnh, kỳ vọng không lỗi nhãn.

**Cho tester và pm:** ba test đỏ `npm run test:audio` (`test/audio-opus.test.ts`, so MD5 PCM) có từ trước SK-188; tester đã xác nhận trên HEAD sạch. Tách ra ticket riêng, không chặn SK-188; pm mở ticket. Lượt này `npm test` content-cli chạy 900/900 với phần không phải audio-opus (`test:audio` không chạy lại), content-schema 240/240.

## Thảo luận
- **Q1 → designer, ios-dev:** Cảnh nên nằm ở đâu trong luồng bài? pm đề xuất **(a)** một trang trong Học, đứng sau ô mà nó giải thích (`after_group`), dùng chung thanh trang và luật mở trang. Phương án khác: **(b)** gắn vào chính thẻ Học đó (thẻ có cảnh thay ảnh); **(c)** một bước mới giữa Học và Chơi. pm nghiêng về (a) vì không đổi vòng lặp bài học và không đổi bố cục thẻ Học đang có. (b) làm thẻ Học quá dày, mà bản rà mục 3.9 đã chê Học Discoverer dày. (c) thêm một bước cho mọi bài có cảnh và đụng tới thanh tiến trình bài. Mỗi bên trả lời: chọn phương án nào, ảnh hưởng tới `Discoverer-Learn` và tới code bước Học ra sao, iPad có khác không.
- **Q2 → dev, ios-dev, designer:** Ba hình nguyên thuỷ `lit_disc`, `wave_ring`, `glow_dots` có đủ không, hay cảnh sét cần lớp hình tia sét riêng? Hình nguyên thuỷ lấy màu theo khoá token nào?
- **Q3 → content-editor:** Trần lời đọc mỗi mốc, mặc định EN ≤ 60 / VI ≤ 70 ký tự và ≤ 10 từ EN, có đủ để nói một ý ở mỗi mốc không? Mỗi cảnh 3–6 mốc có hợp không?
- **Q1 ← designer (20/12):** chọn **(a)**. Lý do: (1) thẻ Học hiện là lưới ô 2 cột + thẻ câu chính + từ mới đã kín 844 pt (xem `Discoverer-Learn`), nhét cảnh vào (b) thì mất hoặc ô, hoặc cảnh; (2) cảnh cần cả chiều ngang 350 pt cho hai ô sơ đồ, thanh kéo và ba nút, đó là một màn riêng; (3) (c) thêm một bước cho mọi bài làm thanh bốn bước thành năm, đụng nhãn "Khởi động, Học, Chơi, Quiz" ở mọi màn. Ảnh hưởng tới `Discoverer-Learn`: không đổi gì; chỉ thanh trang của Học thêm một chấm ("Trang 3/5") và nhãn "Học" vẫn là bước hiện tại. Ảnh hưởng tới code: bước Học thêm một loại trang; câu đoán và nút sang trang theo luật chung (nút khoá tới khi trả lời và tới mốc cuối). iPad: bố cục hai cột như mục "Spec hình", không khác về luồng. Thêm: chọn đáp án câu đoán xong thì **thẻ câu hỏi thu thành một dải "Em đoán"** để cảnh có chỗ; không đoán lại sau khi đã chọn.
- **Q2 ← designer (20/12):** ba hình nguyên thuỷ **đủ**, với ba điều kiện ghi ở Quyết định 25. Tia sét **cần lớp ảnh riêng**: tia ngoằn ngoèo có độ dày và bóng giấy là chính hình giấy cắt; nếu vẽ bằng nguyên thuỷ thì app phải có tập điểm gấp khúc và độ dày, lại thêm một hình nữa mà chỉ cảnh sét dùng. Hai lớp `bolt_halo`, `bolt` xuất hiện một lần, không chớp. Màu: `lit_disc` `giay` + `cham_deep`; `wave_ring` `vang_hoe` (đi ra) và `cham` (vọng); `glow_dots` `vang_hoe` (lõi `vang_hoe_light`). → **dev, ios-dev**: `wave_ring` hiện chưa có trường chỉ hướng cung; đề nghị dùng `angle` (độ, 0 = sang phải, ngược chiều kim đồng hồ) và cung cố định ±16° (hai dải, cách 9 u). `glow_dots` cần rải điểm xác định (cùng kết quả hai nền tảng): đề xuất mỗi điểm cách nhau ≥ 11 u trong hộp `w × h`, thứ tự hiện cố định; bản xem trước của designer dùng LCG seed 77 trong `scenes.mjs` nhưng dev chốt thuật toán thật.
- **Q3 ← content-editor (20/12):** Trần **đủ**, giữ nguyên EN ≤ 60 / VI ≤ 70 ký tự, EN ≤ 10 từ. Mười sáu mốc của ba cảnh (6 + 5 + 5) đều nằm trong trần: EN dài nhất 51 ký tự, 10 từ (cảnh trăng, mốc lưỡi liềm và bán nguyệt); VI dài nhất khoảng 57 ký tự. Lý do giữ: ở 10 từ, mỗi mốc chứa được đúng "tên (pha, vách, sét) + một ý"; nới hơn thì mốc thành hai ý, trái luật một ý một câu và K6. Không nên hạ thấp hơn: dưới 8 từ không còn chỗ cho tên pha đi kèm ý ("Half Moon. Now we see more of the lit half." đã đúng 10 từ). **Số mốc 3–6 hợp**: trăng 6 (đủ vòng, vì pha khuyết dần cần mốc riêng, designer đã chia theo pha), tiếng vọng 5, sét 5. Hai đề nghị nhỏ: (1) trần VI có thể nới lên 75 nếu sau này mốc có tên dài ("Lại là trăng bán nguyệt." đã 24 ký tự), chưa cần cho ba cảnh này; (2) trần chữ chỉ tính `say`; lời giải thích sau cảnh dài hơn (2 đến 4 câu, tối đa khoảng 28 từ EN, ở bản "chưa đúng") và không có trần máy; **→ designer, ios-dev**: cần chỗ cho tối đa 4 câu ngắn ở dải giải thích (artboard `done` hiện chỉ tính phụ đề mốc cuối).
- **Q4 → dev:** mốc cuối (`t` = `max`) có phụ đề riêng (`say` của cue cuối) và lời giải thích câu đoán (`predict.explanation_*`) hiện cùng lúc. Clip đọc `explanation` do `tts` sinh từ `predict.explanation_correct/wrong` (hai clip EN, hai clip VI mỗi cảnh) hay chỉ đọc `say`? Bài viết theo cách đọc cả hai (`say` rồi giải thích). Nếu app chỉ đọc `say`, lời giải thích chỉ được đọc khi bé chạm nghe lại.
- **Q4 ← dev (20/12):** pipeline đã sinh clip EN + VI cho `cue.say`, `predict.question`, `predict.options[].label`, `predict.explanation_correct` và `predict.explanation_wrong` (không cần thêm khoá TTS; test `scene.test.ts` kiểm). Bé đọc chữ còn chậm thì câu đoán và lời giải thích đã có tiếng. Việc app phát clip nào, khi nào là ở ios-dev; bảng hợp đồng ở mục 5 của "Hợp đồng motion_scene".
- **Q5 → dev:** (a) `scene_image_missing` hiện cảnh báo vì 25 ảnh lớp và 9 ảnh lựa chọn chưa có file; `scene_option_image_missing` đã hết vì mỗi lựa chọn có `image.*`. (b) Lớp `caller_call_b`, `caller_hear_b` viết "Dùng lại hình `caller_call_a`" và entry `same_as` trong file chọn ảnh; xin dev xác nhận `same_as` giữa hai lớp của cùng cảnh được. (c) `glow_dots` có "lõi `vang_hoe_light`" theo spec của designer, nhưng markdown chưa có trường lõi; tôi không viết (không phải chữ). (d) Tôi **không chạy được `validate`** trong phiên này (không có công cụ chạy lệnh), nên chưa có kết quả máy; xem mục "Lời cảnh" bên dưới.
- **Q6 → pm, tester:** bài 08 nói "Không dạy: vì sao không tháng nào cũng có nhật thực, nguyệt thực" (08:23, 08:198 "không giải thích vì sao"). Câu mới ở `04:532` ("đi hơi lệch, nên thường không vào bóng Trái Đất") là một lý do ngắn cho đúng điều đó; nó **khớp** 08 (thẻ Chơi "Not every month", ví dụ "not every month do all three line up", q5 "Mặt Trăng lệch sang một bên"), không trái. Nhưng chữ "Không dạy" của 08 nay cần sửa thành "chỉ nói 'đi hơi lệch' như bài 04; không dạy độ nghiêng quỹ đạo" để tester không bắt nhầm. Tôi **không sửa 08** vì ticket chỉ giao `04:532`; pm cho phép thì tôi sửa một dòng ghi chú.
- **Q7 → pm, designer (an toàn G3, cảnh tiếng vọng):** xem ghi chú đầu `### scene` của bài 07: bài chọn sói và tiếng vỗ tay để không rủ bé hét trong hang hay trên núi, hình mới là một bạn nhỏ khum tay gọi gần vách đá. Chữ không rủ bé làm theo, nhưng pm cần chốt giữ hình bạn nhỏ hay đổi về sói.
- **Q8 → designer:** (a) lời ba lựa chọn câu đoán của mỗi cảnh ở mục "Lời cảnh" bên dưới (bạn cần để vẽ hình lựa chọn); (b) cảnh trăng: lựa chọn đúng và hai lựa chọn sai cách nhau về ý (bóng, nửa sáng, mây), nên ba hình phải khác nhau rõ khi thu nhỏ 56 pt; (c) cảnh sét: lựa chọn "Fire in the cloud" vẽ ngọn lửa trong bụng mây, **không** vẽ tia sét ở ba lựa chọn (tia sét chỉ có ở mốc cuối).
- **Q4 ← designer (20/12):** phần giao diện: tờ giải thích đủ chỗ cho cả `say` mốc cuối lẫn lời giải thích; nếu dev chốt app đọc hai clip nối nhau thì phụ đề mốc cuối vẫn hiện ở dải nhãn, còn tờ giải thích đứng trên cùng. Nút nghe lại nằm ở tờ giải thích, đọc lại lời giải thích.
- **Q5(c) ← designer (20/12):** lõi `vang_hoe_light` của `glow_dots` là phần dev đã ghi trong hợp đồng (quầng `0,95 dot_size` mờ 0,45 và lõi `dot_size/2`, lõi màu `vang_hoe_light`); không có trường dữ liệu, không cần markdown.
- **Q7 ← phiên chính (20/12, thay pm), designer thực hiện:** giữ bạn nhỏ, bạn vỗ tay, không khum tay gọi (quyết định 28). Hình đã vẽ lại; cảnh `caller_call` không còn há miệng. content-editor chỉnh `alt` của mốc `c_call` nếu có nhắc "gọi" thành "vỗ tay".
- **Q8 ← designer (20/12):** (a) đã dùng đúng lời lựa chọn ở mục "Lời cảnh"; (b) ba hình trăng khác nhau rõ ở 56 pt (xem artboard, trạng thái `predict`); (c) cả ba lựa chọn của cảnh sét không có tia sét: `guess_fire` ngọn lửa giấy ba lớp trong bụng mây (không phải lửa dưới mây), `guess_rain` màn mưa xiên, `guess_ice` hạt băng thoi giấy sáng và chấm vàng hoè; chi tiết ở quyết định 29.

## Lời cảnh (content-editor, 20/12)

**Vòng 2 (content-editor, 20/12):** (1) `age_words_en` sửa xong: bài 07 `predict.explanation_correct/wrong` EN "A far wall is a longer trip. Its echo comes back later." / VI "Vách xa thì đường đi dài hơn. Nên tiếng vọng về muộn hơn."; bài 04 q5 `explanation_correct` "The Moon's path is a little off. It usually misses Earth's shadow." / "Mặt Trăng đi hơi lệch. Nên thường không vào bóng Trái Đất." (2) G3 chốt bạn nhỏ vỗ tay: bài 07 đổi `axis.label` ("Time after the clap · Thời gian sau tiếng vỗ tay"), `alt` của lớp `caller_call_a/b` ("A child clapping hands"), `image.brief` của `caller_call_a` (hai tay vỗ trước ngực, miệng ngậm), `say`/`alt` mốc `c_call` và `c_near_hit`. Tên lớp `caller_call_*` giữ (khớp spec và file SVG), chỉ chữ đổi. (3) Bài 08 dòng "Không dạy" ghi bài chỉ nhắc "đi hơi lệch" như bài 04. Cần phiên chính chạy lại validate 3 chủ đề. Câu hỏi mở cho designer: `predict` lựa chọn `guess_*` brief còn nói "bạn nhỏ", đã hợp vỗ tay.

Trạng thái: **nháp do AI soạn, chưa duyệt.** Ba cảnh đã viết thành khối `### scene` trong `## Học`, giữa `### explore` và `### new_words`, ở: `content/discoverer/he-mat-troi/04-mat-trang-trang-tron-trang-khuyet.md`, `content/discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md`, `content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md`. Layer, track, kf chép đúng từ `design/illustrations/motion-scene/<cảnh>/spec.json` (số y nguyên, không đổi); chữ (title, axis.label, predict, cue say và alt, image.brief và image.alt của lớp và lựa chọn) là phần của content-editor. Khoá ảnh `learn.scene.<lớp>` và `learn.scene.guess_*` đã đăng ký trong `content/images/discoverer/<chủ đề>/<bài>.json` (mục `own`, file `.webp` cho lớp, `.jpg` cho lựa chọn; file chưa có, designer xuất). Cue key đặt `c_…` vì khoá phải duy nhất trong cả bài (storm: lớp `cloud` và mốc `cloud` sẽ trùng).

### Lời đọc theo mốc (`say` EN · VI; hình ở mốc theo `state` của designer)

**Tuần trăng** (`he-mat-troi/04`; không "âm lịch", không "rằm", không số ngày; chỉ bốn tên pha)
| Mốc | `t` | EN | VI |
| --- | --- | --- | --- |
| `c_new` | 0 | New Moon. Its lit half faces away from us. | Trăng non. Nửa sáng của trăng quay đi, ta không thấy. |
| `c_crescent` | 4,51 | Crescent Moon. A thin part of the lit half shows. | Trăng lưỡi liềm. Ta thấy một phần mảnh của nửa sáng. |
| `c_half` | 7,38 | Half Moon. Now we see more of the lit half. | Trăng bán nguyệt. Ta thấy thêm nhiều phần của nửa sáng. |
| `c_full` | 14,75 | Full Moon. We see all of the lit half. | Trăng tròn. Ta thấy trọn nửa sáng của trăng. |
| `c_half_waning` | 22,13 | Half Moon again. Less of the lit half shows. | Lại là trăng bán nguyệt. Phần sáng ta thấy ít dần. |
| `c_new_again` | 29,5 | Back to the start. One trip takes about a month. | Trăng về chỗ cũ. Một vòng mất khoảng một tháng. |

**Tiếng vọng** (`am-thanh-quanh-ta/07`; không số, không "giây", không tốc độ)
| Mốc | `t` | EN | VI |
| --- | --- | --- | --- |
| `c_call` | 0 | Two calls start together, near wall and far wall. | Hai tiếng gọi cùng bắt đầu, một vách gần và một vách xa. |
| `c_near_hit` | 2,57 | The upper call hits the near wall. | Tiếng gọi ở làn trên chạm vách gần. |
| `c_near_back` | 5,14 | The near wall's echo comes back first. | Tiếng vọng từ vách gần về tới trước. |
| `c_far_wait` | 7,8 | The far echo is still on its way. | Tiếng vọng từ vách xa vẫn đang trên đường về. |
| `c_far_back` | 10 | A far wall makes the echo come back later. | Vách càng xa thì tiếng vọng càng về muộn. |

**Sét** (`thoi-tiet-va-thien-tai/02`; không sấm, không "chớp trước", không đếm giây)
| Mốc | `t` | EN | VI |
| --- | --- | --- | --- |
| `c_cloud` | 0 | Look inside a tall, dark storm cloud. | Em nhìn vào bên trong đám mây giông cao và tối. |
| `c_ice_toss` | 3 | Wind tosses bits of ice up and down. | Gió tung những hạt băng lên xuống. |
| `c_bump` | 6 | The ice bumps together and makes electricity. | Hạt băng va vào nhau và tạo ra điện. |
| `c_charged` | 9 | More and more electricity builds up in the cloud. | Điện dồn lại trong mây ngày càng nhiều. |
| `c_strike` | 11 | Lightning hits the tall pole, closest to the cloud. | Sét đánh vào cột cao, nơi gần đám mây nhất. |

`alt` (VoiceOver) của từng mốc nằm trong khối `#### cue` của file bài; mỗi `alt` tả trạng thái hình ở mốc (vị trí trăng, phần sáng bên nào; làn nào có vòng sóng; nhóm băng ở đâu, chấm sáng, tia xuống cột), 1–3 câu ngắn, EN và VI.

### Câu đoán (lời hai bản giải thích dùng khi bé đoán đúng · chưa đúng)

**Tuần trăng.** Hỏi: *Why does the Moon change shape?* · Vì sao trăng đổi hình?
- Lựa chọn 1 (sai, quan niệm `moon_phases_earth_shadow`): *Earth's shadow covers it* · Bóng Trái Đất che trăng. Hình: Trái Đất bên trái, dải bóng chàm phủ lên Mặt Trăng bên phải.
- Lựa chọn 2 (**đúng**): *We see more or less of its lit half* · Ta thấy nửa sáng lúc nhiều, lúc ít. Hình: Mặt Trăng nửa sáng nửa tối.
- Lựa chọn 3 (sai): *Clouds hide part of it* · Mây che mất một phần trăng. Hình: dải mây xám che phần dưới Mặt Trăng.
- Đúng: *Yes! The Sun always lights half of the Moon. We see more or less of that half.* · Đúng rồi! Mặt Trời luôn chiếu sáng một nửa Mặt Trăng. Ta thấy nửa sáng đó lúc nhiều, lúc ít.
- Chưa đúng: *Not quite, and that is fine. Watch it again. A shadow or a cloud is not the reason. We see more or less of the lit half.* · Chưa đúng, không sao. Mình xem lại nhé. Không phải bóng hay mây đâu. Ta thấy nửa sáng của trăng lúc nhiều, lúc ít.

**Tiếng vọng.** Hỏi: *Which wall's echo comes back first?* · Tiếng vọng từ vách nào về trước?
- Lựa chọn 1 (**đúng**): *The near wall* · Vách gần. Hình: bạn nhỏ đứng gần vách đá, hai vòng cung vàng hoe ngắn.
- Lựa chọn 2 (sai): *The far wall* · Vách xa. Hình: cùng cảnh, vách đá phai xanh ở xa, khoảng cách dài.
- Lựa chọn 3 (sai, ý "tiếng đi nhanh nên không khác gì"): *Both together* · Cả hai cùng lúc. Hình: hai vách, hai bạn nhỏ cùng đưa tay lên tai, hai vòng chàm chạm tai cùng lúc.
- Đúng: *Yes! A far wall means a longer trip, so its echo comes back later.* · Đúng rồi! Vách xa thì đường đi dài hơn, nên tiếng vọng về muộn hơn.
- Chưa đúng: *Not quite, and that is fine. Watch it again. A far wall means a longer trip, so its echo comes back later.* · Chưa đúng, không sao. Mình xem lại nhé. Vách xa thì đường đi dài hơn, nên tiếng vọng về muộn hơn.

**Sét.** Hỏi: *What makes lightning in a storm cloud?* · Cái gì tạo ra sét trong đám mây giông?
- Lựa chọn 1 (sai, "lửa trời"): *Fire in the cloud* · Lửa trong đám mây. Hình: đám mây giông có ngọn lửa giấy trong bụng, không tia sét.
- Lựa chọn 2 (**đúng**): *Bits of ice bumping* · Hạt băng va vào nhau. Hình: hai nhóm hạt băng giấy sáng va nhau trong mây, vài chấm vàng hoè.
- Lựa chọn 3 (sai): *Heavy rain falling* · Mưa to rơi xuống. Hình: mây giông với màn mưa xiên dưới chân mây, không tia sét.
- Đúng: *Yes! Bits of ice bump and make electricity. Then a giant spark hits the tall pole.* · Đúng rồi! Hạt băng va vào nhau và tạo ra điện. Rồi một tia lửa điện khổng lồ đánh vào cột cao.
- Chưa đúng: *Not quite, and that is fine. Watch it again. Bits of ice bump and make electricity, not fire.* · Chưa đúng, không sao. Mình xem lại nhé. Hạt băng va vào nhau tạo ra điện, không phải lửa.

### Quyết định đã ghi (content-editor, 20/12)
1. **Mỗi cảnh một câu đoán về ý chính của cảnh, có một lựa chọn là quan niệm sai quen của bài.** Trăng: bóng Trái Đất (`moon_phases_earth_shadow`). Sét: lửa (liên quan q5). Vọng: "cả hai cùng lúc". Lý do: câu đoán mà cả ba lựa chọn đều khó nghĩ ra thì bé chọn bừa, không học được gì; một lựa chọn "bé có thể nghĩ thật" làm câu đoán đáng chọn.
2. **Một bản giải thích sai chung cho mọi lựa chọn sai, mở bằng "không sao, mình xem lại nhé", không nêu lựa chọn bé đã chọn.** Lý do: schema chỉ có một `explanation_wrong`; không có X, không "sai"; câu "Watch it again" nhắc bé còn nút ◀ và thanh kéo để xem lại.
3. **Câu đoán cảnh sét hỏi cơ chế (băng va nhau), không hỏi "sét đánh vào đâu".** Lý do: hỏi "đánh vào đâu" thì lựa chọn đúng là vật cao nhất, bé đoán đúng không cần nghĩ; câu về cơ chế là điều bé chưa thấy. Vật cao vẫn có ở mốc cuối và trong lời giải thích. Cột, nhà thấp, bụi thấp giữ như designer (khác ba lựa chọn q3).
4. **Cảnh trăng: pha là "ta thấy nhiều hay ít nửa sáng", mốc sau mốc: thấy mất, thấy một phần mảnh, thêm nhiều phần, trọn, ít dần.** Không có bóng Trái Đất trong lời đọc nào; chữ "bóng" chỉ ở lựa chọn câu đoán và lời giải thích khi đoán chưa đúng, để gạt đúng quan niệm sai (và là từ đời thường như q6). Không "âm lịch", "rằm", số ngày; trục chỉ "Một vòng, khoảng một tháng".
5. **Cảnh trăng 6 mốc theo pha, không thêm "trăng lưỡi liềm" cho pha khuyết dần.** Designer giữ 6 mốc (đúng trần); pha khuyết dần chỉ dùng "bán nguyệt" nên mốc 5 là "Half Moon again", không thêm tên pha thứ năm.
6. **Cảnh sét: "electricity", không "charge"; chấm sáng chỉ ở `alt`.** "Charge" là từ chưa dạy (K14 ≤ 3). Lời đọc chỉ nói "điện", khớp ô Ice inside; chấm sáng là cách vẽ, không phải thứ nhìn thấy thật trong mây.
7. **Cảnh sét không nhắc "tia lửa" ở mốc loé, nói thẳng "Sét đánh vào cột cao, nơi gần đám mây nhất".** Lý do: ý "vật cao gần mây hơn" là ví dụ ba ô Tall things và là chỗ dựa của q3, q6; mốc cuối giữ đúng một ý. Chữ "hay" · "often" nằm ở ô Học, không cần ở cảnh vì chỉ có một lần đánh.
8. **Giải thích khi đoán đúng của sét nối hai nửa cảnh ("băng va nhau, tạo điện; rồi tia lửa đánh vào cột cao").** Lý do: cảnh dài 5 mốc, một câu giải thích hai vế để bé nhớ cả hai ý đã xem.
9. **`04:532` thêm câu "đi hơi lệch, nên thường không vào bóng Trái Đất" (VI: "Mặt Trăng đi hơi lệch, nên thường không vào bóng Trái Đất").** Lý do ở ghi chú ngay dưới dòng đó và Q6. Không đổi `explanation_wrong` của q5 và không sửa quiz khác.
10. **Cue key `c_…`; layer image key theo luật `learn.scene.<lớp>` (khối `### scene` có key `scene`).** Lý do: khoá duy nhất cả bài; khoá ảnh sinh từ chuỗi key trên đường dẫn tới ảnh.
11. **`id:` để trống ở ba khối `### scene`.** Phiên chính chạy `ids`.
12. **Đoạn TEMPLATE:** đã chép vào `content/TEMPLATE.md` mục C (sau `### card`, trước `### new_words`), có luật chữ của cảnh. Dev chưa ghi đoạn nào vào ticket (không có trong bản tôi đọc), nên tôi viết theo fixture `tools/content-cli/test/fixtures/scene/` và `convert.ts`. Dev rà lại tên trường nếu parser đổi.

### Việc thêm sau tin của dev (20/12 chiều)
- `run_seconds` đã thêm vào mọi mốc từ mốc 2: trăng 3, 2, 4, 4, 4; vọng 2,6, 2,6, 2,7, 2,2; sét 3, 3, 3, 2 (đều ≤ 4 s). Mốc đầu bỏ. Đã thêm `run_seconds` vào đoạn TEMPLATE.
- Trần `say` ghi vào `content/rules.json › discoverer.authoring.scene` (60 / 70 / 10 từ, 3–6 mốc, đúng chốt Q3).
- Mục `own` trong ba file chọn ảnh đã đổi sang `.svg`. **CHƯA làm được:** chép 24 file SVG từ `design/illustrations/motion-scene/<cảnh>/svg/` vào `content/images/own/<chủ đề>/<slug bài>.learn.scene.<lớp>.svg` (lớp tiếng vọng `caller_call_a` lấy `caller_call.svg`, `caller_hear_a` lấy `caller_hear.svg`), và **chưa chạy `ids`** cho 3 file: phiên này không có công cụ chạy lệnh. `id:` ở ba khối `### scene` đang để trống (`md_id_missing`) cho tới khi ai đó chạy `npm --prefix tools/content-cli run ids -- <file>`.
- Không có lớp chữ nhãn; mọi chữ nằm trong `say` và `alt`.

### Kết quả `validate`
Chưa chạy: phiên này không có công cụ chạy lệnh. Đã soát tay: (1) đủ `en`/`vi` ở mọi chuỗi trong cảnh; (2) 6 + 5 + 5 mốc (trong 3–6), `t` tăng dần, nằm trong `[min, max]`; (3) trần: mọi `say` EN ≤ 51 ký tự và ≤ 10 từ, VI ≤ 57 ký tự; (4) mỗi cảnh đúng một lựa chọn `correct: true`, mọi lựa chọn có `image.*`; (5) `after_group` là `explore_moon_orbit`, `explore_cave`, `explore_tall`, đều có trong `### explore` của bài; (6) track trỏ lớp có thật, mỗi (lớp, prop) một track, kf tăng dần, opacity chỉ tăng một lần mỗi track; (7) khoá duy nhất trong bài (cue `c_…`). Người chạy `npm --prefix tools/content-cli run validate -- content/discoverer/he-mat-troi content/discoverer/am-thanh-quanh-ta content/discoverer/thoi-tiet-va-thien-tai` và báo lỗi về content-editor; cảnh báo `scene_image_missing` (34 ảnh) là của designer và dev, không phải lỗi chữ.

- **Trả lời Q2 (dev, 20/12) → pm, designer, ios-dev:** Ba hình nguyên thuỷ **đủ** cho ba cảnh; **không** thêm hình tia sét. `lit_disc` cho cảnh trăng (cả hình nhìn từ trên xuống lẫn "Bé nhìn lên trời thấy"), `wave_ring` cho tiếng gọi và tiếng vọng, `glow_dots` cho điện tích tích dần. Tia sét là một **lớp ảnh giấy cắt** do designer vẽ, có track `opacity` kiểu `hold` để loé (tối đa 3 lần sáng lên mỗi track, `scene_flash_rate`). Lý do: tia sét là hình có dáng riêng, không tính được từ vài tham số, nên vẽ sẵn thì đúng style E hơn là app vẽ đường gấp khúc. Màu hình nguyên thuỷ lấy theo khoá `color.palette` của `tokens.json` (`giay`, `cham_deep`, `vang_hoe`, `vang_hoe_light`…, danh sách đầy đủ ở enum `SceneColor`), app tra token theo chế độ sáng/tối, không có hex trong nội dung. Hình mới (nếu cảnh sau này cần) thêm vào danh sách ở `scene-rules.ts` kèm bản app mới, schema không đổi. **Hai câu hỏi dev cần designer và ios-dev trả lời:** (1) cảnh có cần **nhãn chữ trên khung** (tên "Mặt Trời · Sun", "Trái Đất · Earth", "Bé nhìn lên trời thấy") không? Schema hiện **chưa có lớp chữ**; nếu cần, dev thêm `kind: label` với `text: Text` (song ngữ, đúng cỡ chữ Dynamic Type) ở một vòng sau, chứ không vẽ chữ vào ảnh (hỏng song ngữ và VoiceOver). → designer, ios-dev. (2) Mỗi đoạn giữa hai mốc chạy 3 s đều theo `t` có hợp với cả ba cảnh không (trăng 7 ngày/3 s, tiếng vọng 0,5 s)? Nếu cảnh cần nhịp khác nhau thì dùng `cue.run_seconds` (quyết định 23). → ios-dev.

### Vòng 2b (content-editor, 21/12, nháp AI): màu vòng vọng và nhãn trên cảnh

Đã chép theo "Sửa vòng 2 (designer, 21/12)":
- Bài 07 (`am-thanh-quanh-ta/07-...`): `ring_back_a` và `ring_back_b` `color: cham` → `color: giay`; `alt` mốc `far_wait` (EN "the pale echo", VI "tiếng vọng màu kem"); ghi chú `>` của cảnh nói vòng kem. Các thẻ `guess_*`, `explore_own`, Chơi capstone giữ chàm (không đổi).
- Nhãn (`kind: label`, `tone: light`, đặt sau cùng danh sách lớp): bài 04 `lbl_above` (From above / Nhìn từ trên, 14, 24, leading) và `lbl_we_see` (We see / Bé thấy, 210, 24, leading); bài 07 `lbl_near` (Near wall / Vách gần, 150, 24, center) và `lbl_far` (Far wall / Vách xa, 270, 170, center). Cảnh sét không nhãn.
- Độ dài: EN 9, 6, 9, 8 ký tự (≤ 16), ≤ 3 từ; VI 12, 8, 9, 8 ký tự (≤ 20).
- `content/TEMPLATE.md` mục `### scene`: thêm một lớp mẫu `kind: label` (dev chưa ghi đoạn đề xuất vào ticket lúc tôi đọc nên tôi tự viết ngắn; dev đối chiếu và sửa nếu khác).
- Từ: "wall" và "Vách" đã có trong bài 07 (Học `cliff`, ô "The near wall/The far wall"); không phải từ vựng mới, không vi phạm "không dạy". Bài 04: "above", "see" là từ thường; "Nhìn từ trên" và "Bé thấy" khớp mục tiêu "Bé nhìn lên trời thấy".
- **Cần xác nhận → dev, pm:** mục `layer` trong TEMPLATE ghi "mỗi cảnh ≤ 12 lớp". Bài 07 nay có 11 lớp hình + 2 nhãn = 13; bài 04 có 10 + 2 = 12. Nếu nhãn tính vào trần 12 thì bài 07 vượt: hoặc nhãn không tính, hoặc nâng trần, hoặc designer gộp lớp (ví dụ bỏ `caller_hear_b` dùng lại). Chưa chạy `ids`/`validate` (phiên không có Bash); phiên chính chạy.

## ios-dev (20/12): renderer, trang cảnh, test

### Đã làm
- Model `MotionScene` (Codable viết tay theo hợp đồng) trong `ContentModel`; `LearnBlock.motionScene`. Cảnh `version` > 1, không có mốc, trục rỗng, mốc không tăng hoặc ngoài trục, ít hơn 2 lựa chọn → block lạ, bỏ qua, ghi `skipped` (B4.2), bài vẫn chơi.
- Engine thuần (`SceneEngine.swift`, `ScenePlayback.swift`, chạy `swift test` trên macOS): nội suy (`linear`, `ease_in`, `ease_out`, `ease_in_out`, `hold`, ease theo `frames[k]` như hợp đồng), `orbit`, chọn mốc theo `t`, `run_seconds` từng đoạn, hình học `lit_disc` (diện tích sáng = (1 − cos e)/2, kiểm bằng shoelace), `wave_ring` (±16°, hai dải cách 9 u, mép ngoài ở `radius`), `glow_dots` (LCG seed 77, ra đúng 3 điểm của dev tới 1e-6), máy trạng thái phát (chạy, dừng, kéo, ◀ ▶, Bước kế, chờ lời đọc, debounce 0,4 s).
- Trang cảnh `ScenePage` trong Học, ngay sau trang của `after_group`; thanh bước không đổi (unit test so `phases`). iPad hai cột theo ghi chú designer, kiểm bằng `ScenePageLayout` (7 cỡ cửa sổ, không mở simulator iPad).
- Bản 0.5.0: `MARKETING_VERSION` 0.4.0 → 0.5.0 (`Config/Base.xcconfig`), `InfoPlistTests` theo. Số 0.5.0 của dev (quyết định 17) **khớp**: app 0.4.0 gặp chủ đề có `min_app_version` 0.5.0 thì `ContentPack` từ chối (`appTooOld`), app 0.5.0 mở được.
- Fixture `apps/ios/TestContent/discoverer/fixture-discoverer-scene` (3 bài 04, 07, 02 với id riêng `…000188 01/02/03`) và 34 ảnh WebP alpha trong `TestContent/assets/` (SVG của designer, 3x pt, tên = sha256), sinh bằng `node apps/ios/scripts/make-scene-fixture.mjs` (gọi `content-cli import` vào thư mục tạm, không `tts`, không `build`). `-SKContentFolder` nay đọc cả ảnh trong `assets/` của thư mục (debug).

### Quyết định đã ghi (ios-dev)
32. *(ios-dev, 20/12)* Engine cảnh nằm trong target `ContentModel` (thuần, không I/O), không tạo target mới. Lý do: không phải sửa `project.yml` và scheme, test chạy bằng `swift test` trên Mac.
33. *(ios-dev, 20/12)* **Q1: đồng ý (a).** Trang cảnh là một `Page` mới của sách tranh Học (`ExplorerLearnStep.Page.scene`), sau trang của nhóm `after_group`; vuốt và mũi tên dùng chung; trên thanh trang là một ô màu chàm. Cảnh có `after_group` không có trong bài, hoặc bài Explorer, thì không có trang (log). Không đổi `Discoverer-Learn`, không đổi thanh bước.
34. *(ios-dev, 20/12)* **Mũi tên sang trang** của trang cảnh là mũi tên Học hiện có (`ExplorerNextButton`) với lý do khoá riêng: ổ khoá thay loa, VoiceOver "Locked / Đang khoá", gợi ý "Pick a guess and watch the scene to the end first". Mở khi đã đoán **và** đã tới mốc cuối (chạy, kéo hoặc ▶ đều tính); đã tới một lần thì quay lại trang vẫn mở. `-SKLearnGateOff` (cờ debug của SK-070) tắt cả khoá này, để các UI test cũ đi qua Học không vướng.
35. *(ios-dev, 20/12)* **Câu đoán chỉ trong bộ nhớ** (`LessonSession.sceneGuesses`, `scenesFinished`), không vào `AttemptProgress`, không lưu, không gửi; một lần chọn, không đoán lại (designer Q1). Unit test: đoán đúng, đoán sai, không đoán cho cùng sao, XP, điểm, `progress` và `record`.
36. *(ios-dev, 20/12)* **Giải thích theo spec designer "trạng thái giải thích"**: ở mốc cuối (đã đoán) thẻ "Em đoán" biến mất, tờ giải thích thay tờ phụ đề: dòng "You guessed: <lựa chọn>" kèm triện (đúng: triện lá tre `ChoiceMark.correct`; chưa đúng: mảnh gấp góc "Not quite", không X, không rung), rồi lời giải thích EN 15 đậm, VI 13. Rời mốc cuối thì về bố cục đang chạy. Khung cảnh co theo chỗ còn lại (không cố định 300 × 250, tối thiểu 180 pt cao); không đủ chỗ (chữ lớn) thì cả trang cuộn, mũi tên vẫn ở thanh dưới. Lời `say` của mốc cuối **không in** ở trạng thái này (chỉ đọc, và có trong `alt` cho VoiceOver), theo đo đạc 844 pt của designer.
37. *(ios-dev, 20/12)* **Lời đọc (trả lời Q4 phần app):** mở trang (chưa đoán) đọc câu hỏi; chọn xong thì cảnh tự chạy (Giảm chuyển động tắt) và mỗi mốc tới thì đọc `say` của mốc; cảnh dừng ở mốc tới khi lời đọc xong và ít nhất 1,2 s. Mốc cuối khi đã đoán đọc `say` rồi lời giải thích (một utterance `learn.scene.<key>.cue.<cue>`, nối clip). Nút loa ở phụ đề và ở tờ giải thích đọc lại đúng utterance đó. Kéo nhanh: lời đang đọc dừng khi tay rời vùng mốc, chỉ mốc tay dừng lại 0,4 s mới được đọc. Không có clip (fixture, VI chưa chốt giọng) hoặc VoiceOver đang bật: không phát, cảnh vẫn đứng ở mốc một thời gian đọc ước tính (0,35 s/từ, 1,5–5 s). Phát qua `SpeechPlayer` chung, nên cờ tắt tiếng SK-113 và `voice_mode` của hồ sơ áp dụng như mọi chỗ.
38. *(ios-dev, 20/12)* **Q2 phần app:** ba hình nguyên thuỷ đủ, vẽ trong một `Canvas` SwiftUI, màu tra token theo khoá `SceneColor` (khoá lạ vẽ giấy lõm, không hex). `wave_ring` vẽ theo hợp đồng dev (mép ngoài ở `radius`, bề dày vào trong, hai dải cùng độ mờ); bản xem trước của designer canh giữa dải và làm mờ dải thứ hai: → designer xem lại khi có ảnh chụp. `glow_dots`: quầng màu `color` mờ 0,45 bán kính `0,95 dot_size`, lõi `vang_hoe_light` bán kính `dot_size/2`. `shape` lạ: chỉ bỏ lớp đó (log), cảnh vẫn chạy.
39. *(ios-dev, 20/12)* **Nhãn chữ trên khung (câu hỏi dev):** chưa cần `kind: label` cho ba cảnh này; mọi chữ nằm trong `say`, `alt`, `axis.label`. **`run_seconds`:** đủ, app kẹp 1–4 s, mặc định 3 s; tốc độ = độ dài đoạn / số giây.
40. *(ios-dev, 20/12)* **Bộ đếm "n/N"** ở hàng nhãn trục giữ như artboard (đếm mốc, không phải số của trục; VoiceOver đọc "Moment 4 of 6 / Mốc 4 trên 6"). → designer, pm: xác nhận không trái K16 (không số ngày).
41. *(ios-dev, 20/12)* **VoiceOver:** khung cảnh là một phần tử `adjustable`, nhãn = `title` của cảnh, giá trị = `alt` của mốc hiện tại; vuốt lên/xuống = ▶/◀. Thanh kéo cũng `adjustable` (nhãn = `axis.label`, cùng giá trị) để bé dùng VoiceOver không phải tìm cảnh. Nhãn theo chế độ ngôn ngữ (Cả hai: EN rồi VI, SK-093).
42. *(phiên chính thay pm duyệt, dev làm, 20/12 tối)* **`image_small` miễn cho lớp cảnh.** `imageUsageWarnings` (`tools/content-cli/src/images/usage.ts`) bỏ qua mọi ảnh có con trỏ `/learn/N/layers/J/image` (khoá `learn.<cảnh>.<lớp>`): lớp giấy cắt đặt theo u nên không áp luật cạnh dài >= 600 px của ảnh thẻ. Ảnh lựa chọn câu đoán (`/learn/N/predict/options/J/image`, khoá `learn.scene.guess_*`) vẫn theo luật. Test mới ở `tools/content-cli/test/usage.test.ts` ("lớp motion_scene được miễn, lựa chọn câu đoán thì không"). Ảnh hưởng: chỉ bớt cảnh báo của `images fetch`/`images check`/`validate`, không đổi gói.
43. *(dev, 21/12)* **`check-pack.sh` có trần 1440 cho `/learn/*/layers/*/image`.** Script cũ coi vai trò lạ là 800 nên đánh lỗi 27 lớp 1440 × 1200 (`cạnh dài ... > trần vai trò 800`); sai ở script, không phải ở gói (lớp là WebP alpha, SVG rasterize 2 px mỗi u, cạnh dài <= 1440 đúng quyết định 18). Đã thêm dòng trần 1440 vào `tools/content-cli/scripts/check-pack.sh` (khớp cả `/learn/*/layers/*/image` và `/lessons/*/learn/*/layers/*/image`: đường dẫn trong pack.json có tiền tố `/lessons/*`; các trần cũ không khớp tiền tố đó nên rơi về 800, có từ trước, chỉ kiểm cận trên 800).
44. *(dev, 21/12)* **Cờ build: `--min-app-version 0.4.0`, không phải 0.5.0.** `--min-app-version` nâng sàn của MỌI chủ đề (lần build đầu với 0.5.0 làm cả 34 chủ đề thành 0.5.0, log `content/.build/logs/sk188-build-attempt1-min050.log`, đã bỏ). Block `motion_scene` đã mang `min_app_version: 0.5.0` nên chỉ 3 chủ đề có cảnh lên 0.5.0 (31 chủ đề giữ 0.4.0). Lệnh build của cảnh từ nay dùng `--min-app-version 0.4.0`.

### Chưa chắc / cần người khác
- → **tester:** XCUITest trên iOS không gửi được thao tác `increment` của phần tử `adjustable` (chỉ có trên macOS). UI test kiểm phần tử là `adjustable` (XCUI liệt kê là slider), nhãn và giá trị theo mốc qua ◀ ▶; vuốt lên/xuống bằng VoiceOver thật cần kiểm tay (Accessibility Inspector hoặc VoiceOver trên simulator).
- → **tester:** chưa chạy UI test nào trên simulator (phiên chính giao chỉ `swift test` + `build-for-testing`), nên chưa có ảnh chụp; năm test `SK188…` và ảnh `sk188-*` chờ lượt của tester (iPhone 16, tắt tiếng).
- → **dev:** khi `build` gói thật, cảnh của bài 04/07/02 sẽ có `asset` và clip; trang cảnh chạy với gói như với fixture, không cần sửa app. Chủ đề có cảnh phải build với `min_app_version` 0.5.0 như quyết định 17.
- → **designer:** ảnh lớp đang là SVG @2x rasterise 3x pt cho fixture; gói thật dùng đường ảnh alpha của dev (quyết định 18). Cần ảnh chụp trang cảnh trên iPhone 16 và iPad để so với artboard (`wave_ring`, độ nét lớp trên iPad 560 pt).
- → **content-editor:** không cần đổi gì. Lời giải thích dài nhất (bản "chưa đúng" của trăng, 24 từ EN) vừa tờ giải thích ở cỡ chữ mặc định theo tính toán; nếu dài hơn thì trang cuộn.

## Tester (21/12): kết quả kiểm

**Kết luận: FAIL (vòng 1).** Một lỗi chặn (vuốt thanh kéo làm sang trang), ba lỗi, bốn góp ý. Chưa commit gì.

### Lệnh và số liệu
| Việc | Kết quả |
| --- | --- |
| `packages/content-schema`: `npm test` | 239/239 xanh |
| `tools/content-cli`: `node --test $(ls test/*.test.ts \| grep -v audio-opus)` | 895/895 xanh |
| `test:audio` (`audio-opus.test.ts`) chạy trên worktree sạch HEAD `4a10bd3` (đã xoá) | 17/20, 3 đỏ giống hệt: lỗi có từ trước SK-188, không do ticket này |
| `SKKIT_PORTABLE=1 swift test` (`apps/ios/Packages/SKKit`) | 296 test, **4 lỗi** cùng một test: `ContentPackTests.builtPackEveryLessonDecodes` (3) và `builtPackOpens` (1) (lỗi 4 dưới đây). Đổi tạm `appVersion` thành `0.5.0` rồi chạy lại `ContentPackTests`: 16/16 xanh (đã `git checkout` file test, không để lại gì); bài thật của 3 chủ đề decode đủ, không `skipped` |
| `validate` 3 mẫu hỏng trên bản chép ở scratchpad (bài 04) | `scene_cue_not_increasing` (04:518, mốc 3 `t` = 8 sau mốc 2 `t` = 10), `scene_layer_missing` (04:391 và 04:419, lớp `moon_x`), `scene_t_out_of_range` (04:542, `t` = 31), `scene_after_group_missing` (04:249), `scene_say_too_long` (04:504, 11 từ; ca 61 ký tự do `scene.test.ts` kiểm). Bản gốc: 0 lỗi, 19 cảnh báo (`scene_image_missing`, theo thiết kế) |
| Gói thật `content/.build/pack` (đọc bằng script) | 3 chủ đề `min_app_version` 0.5.0; cảnh ở đúng bài (04/07/02), 6/5/5 mốc, mọi lớp ảnh và 95 mục ảnh + clip EN/VI của cảnh có file và `lang` đúng. `check-pack` exit 0 theo log của dev (`sk188-check-pack.log`), **tester không chạy lại** (≈20 phút). Dung lượng +0,84 MB theo dev, không đo lại |
| `xcodebuild test` iPhone 16 (`3E0435D8…`, iOS 18.3), `SK_MUTE_AUDIO=1`, `SK_SHOT_DIR`, log `apps/ios/build/sk188-tester.log` | 8 test: **4 đạt** (`LessonUITests/testGoldenPathAllRight` Discoverer, `SK101ScientistUITests/testReadThenLaterThenOpenQuestion` Scientist, `SK161ExplorerE1UITests/testAnimalsLesson6BasketsToReward` Explorer, `SK188…/testSK188NextLocksUntilGuessAndEnd`), **4 đỏ** (`testSK188PredictThenScrub`, `testSK188ReduceMotionNoAutoplay`, `testSK188VoiceOverAdjustable`, `testSK188FitsAndLargeText`) |
| Lượt thứ hai (test mới của tester, không phải chạy lại): `SK188RealPackScenesUITests` mở 3 bài thật bằng `SK_CONTENT_PACK=content/.build/pack` | 4/4 xanh: bài 04, 07, 02 tới mốc cuối bằng ▶ có tờ giải thích; bài 07 chạy tự động (Giảm chuyển động tắt). Log `apps/ios/build/sk188-tester-real.log` |
| `grep "A2Lesson.next: the result sheet"` trong hai log | 0 dòng |
| `vm.swapusage` trước lượt UI | used 12 008 MB / 13 312 MB; trước lượt thứ hai 14 138 / 15 360 MB (máy gần cạn bộ nhớ, build chậm nhưng không lỗi) |
| Simulator | chỉ boot iPhone 16 `3E0435D8…`, đã `shutdown` (0 máy đang bật). Không có công cụ `control` nên **không bấm VOLUME_DOWN**; im lặng nhờ `SK_MUTE_AUDIO=1` |

### Bảng tiêu chí
| # | Tiêu chí | Kết quả |
| --- | --- | --- |
| 1 | Validate bắt cảnh hỏng | **Đạt.** Xem bảng trên; 3 bài thật 0 lỗi `scene_*` |
| 2 | Ba cảnh có trong gói | **Đạt** (check-pack và dung lượng theo số của dev) |
| 3 | Bài 04 trên iPhone 16 | **Không đạt.** UI test đỏ ở bước kéo thanh (lỗi chặn 1). Các bước trước đó chạy đúng: trang cảnh ngay sau ô "Quanh Trái Đất", câu đoán trước, cảnh chưa mở, chọn xong thì tự chạy, nút sang trang khoá tới mốc cuối, giải thích mở nút (ảnh `sk188-01-predict`, `sk188-05-explained-right`) |
| 4 | Hai cảnh còn lại chơi trọn | **Đạt** (UI trên gói thật + `everyPilotSceneRunsToItsEnd`) |
| 5 | Giảm chuyển động | **Đạt một phần.** `t` vẫn 0 sau 3 s, nút "Next step", bước tới mốc 2: đạt. "Kéo thanh vẫn đổi hình": không kiểm được vì lỗi chặn 1. Khung tĩnh = trạng thái mốc: unit test đạt. Tia sét: `hold` 0,2 s, một lần, `scene_flash_rate` bảo vệ |
| 6 | VoiceOver | **Chưa kiểm xong.** `testSK188VoiceOverAdjustable` đỏ (lỗi 3). `performAccessibilityAudit` ở cỡ chữ mặc định không có vấn đề (không in dòng `SK188 audit`). Vuốt tăng/giảm bằng VoiceOver thật: **chưa kiểm** (không có công cụ) |
| 7 | Câu đoán không ảnh hưởng điểm | **Đạt** (`guessChangesNothingOfTheAttempt`: progress, record giống nhau với đoán đúng/sai/không đoán; `submit_attempts` không đổi) |
| 8 | Vừa màn hình | **Không đạt** ở trạng thái đang chạy (lỗi 2). Trạng thái câu đoán và giải thích vừa 844 pt, nút ở trong màn hình (UI test cỡ chữ mặc định xanh, ảnh `sk188-06-fit-default`). iPad: `ipadLayoutFits` 7 cỡ cửa sổ xanh (không có simulator iPad) |
| 9 | Luật nội dung | **Đạt** (xem "Nội dung" dưới) |
| 10 | Test xanh | **Không đạt**: `swift test` đỏ 4 (lỗi 4), 4 UI test SK188 đỏ |
| 11 | Không thêm thư viện | **Đạt.** `project.yml`, `Package.resolved`, `package.json` không đổi; `.xcodeproj` không nằm trong git |
| 12 | Tài liệu | **Đạt.** `content/TEMPLATE.md:796` có `### scene`; `technical-plan.md` B4.2 có `motion_scene`; Quyết định có danh sách hình nguyên thuỷ và vị trí cảnh |

### Lỗi
**Lỗi chặn**
1. **Kéo thanh kéo làm sang trang.** (ios-dev)
   - Tái hiện: bài 04 → trang cảnh → chọn một ý → kéo ngón tay trên thanh kéo sang phải hơn 40 pt (chạy cả hai chế độ chuyển động).
   - Mong đợi: `t` đổi, vẫn ở trang cảnh.
   - Thực tế: về trang trước (Page 3 of 6, ô "Around Earth"). Kéo sang trái thì sang trang sau khi nút đã mở. Cứu hình: `apps/ios/build/sk188-tester.xcresult` (ảnh chụp lỗi của `testSK188PredictThenScrub` và `testSK188ReduceMotionNoAutoplay`).
   - Nguyên nhân: `ExplorerLearnStep.swift:~114` và `:~207` gắn `.simultaneousGesture(DragGesture(minimumDistance: 40))` cho cả trang; `SceneSlider` (`ScenePage.swift:~599`) có `DragGesture(minimumDistance: 0)` riêng nên cả hai cùng chạy. Kéo sang phải = `.back`, không bao giờ bị giữ. Đây là thao tác chính của cảnh.
   - Gợi ý: trang cảnh không bật vuốt đổi trang, hoặc thanh kéo dùng `highPriorityGesture`; thêm UI test kéo thanh rồi kiểm vẫn ở `lesson.scene.page`.

**Lỗi**
2. **Phụ đề bị cắt ở trạng thái đang chạy trên iPhone 16 (844 pt).** (ios-dev, có thể cần designer xem lại bố cục)
   - Tái hiện: gói thật, hồ sơ Song ngữ, bài 04/07/02 → chọn một ý → bất kỳ mốc 1 đến N−1.
   - Mong đợi: thẻ phụ đề (EN 17 + VI 14 + nút nghe) hiện đủ, trang vừa 844 pt (artboard: dư ~18 pt).
   - Thực tế: chỉ còn mép rách của thẻ phụ đề (~12 pt), không đọc được chữ; khung cảnh cao ~274 pt chiếm chỗ. Cả ba cảnh. Ảnh: `shots2/sk188-real-moon-04-cue4.png`, `sk188-real-echo-04-cue4.png`, `sk188-real-echo-run-1.png`.
   - Nghi nguyên nhân: `ViewThatFits(in: .vertical)` chọn bản có `flexibleScene` vì chiều cao lý tưởng của `GeometryReader` là `minHeight` 180, rồi cảnh nở tới `maxHeight` và đẩy phụ đề ra ngoài. UI test của ios-dev chỉ kiểm trạng thái giải thích nên không bắt được.
3. **Thanh kéo bắt cả cú vuốt dọc.** (ios-dev)
   - Tái hiện: cỡ chữ XXXL (trang cuộn) → mốc cuối → vuốt lên bắt đầu từ giữa màn.
   - Thực tế: ngón chạm vào hàng thanh kéo nên `t` nhảy tới vị trí x của ngón (14,99, mốc 4), tờ giải thích mất, trang không cuộn (`testSK188FitsAndLargeText` đỏ ở dòng 155; ảnh chụp lỗi trong xcresult). Nguyên nhân: `SceneSlider` dùng `DragGesture(minimumDistance: 0)` chỉ đọc `x`, không phân biệt vuốt dọc.
   - Phần test: `app.swipeUp()` bắt đầu giữa màn nên cũng nên đổi điểm bắt đầu.
4. **`swift test` đỏ vì số phiên bản 0.4.0 cứng.** (ios-dev; file `Tests/ContentKitTests/ContentPackTests.swift` dòng 70, 134, 162 và `Tests/LessonPlayerTests/ArrangeFitTests.swift:191`)
   - Tái hiện: máy có `content/.build/pack` mới (0.5.0), `SKKIT_PORTABLE=1 swift test`.
   - Thực tế: 4 lỗi "needs app 0.5.0, this is 0.4.0" cho 3 chủ đề. ios-dev báo 296 xanh vì gói chưa build lúc đó. Đổi sang `"0.5.0"` thì 16/16 xanh.
   - `ArrangeFitTests:191` chưa lỗi vì dùng gói khác nhưng cùng cứng 0.4.0.
5. **`testSK188VoiceOverAdjustable` đỏ.** (ios-dev; có thể là test sai hoặc trợ năng thiếu)
   - Thực tế: XCUI thấy khung cảnh là `Image` (có `isImage`) và thanh kéo là `Other`, không phải `Slider`; `app.sliders["lesson.scene.canvas"]` không có. Hierarchy: `Image … identifier 'lesson.scene.canvas' … value: The Moon is right …`.
   - Chưa chứng minh được phần tử có đặc tính `adjustable` hay không. Cần Accessibility Inspector hoặc VoiceOver thật; ticket ghi nhãn đúng (nhãn = tên cảnh, giá trị = `alt`) nhưng không chắc vuốt lên/xuống hoạt động.

**Góp ý**
6. (designer, ios-dev) Artboard có hai nhãn "Nhìn từ trên · From above" và "Bé thấy · We see" trên hai tờ của cảnh trăng; app không có (quyết định 39: không dùng `kind: label`). Bé không biết hai ô là gì. Mục tiêu ticket ghi "Bé nhìn lên trời thấy".
7. (designer) `wave_ring` vẽ đúng hợp đồng (hai cung cách 9 u, cung ±16°, nằm dưới vách, ảnh `sk188-real-echo-02-cue2.png`, `…-run-1.png`), vàng hoè rõ. Vọng màu chàm ở cảnh xa (`sk188-real-echo-04-cue4.png`) nhạt, gần như chìm vào đồi xanh xám ở làn dưới: nên tăng độ mờ hoặc đổi nền đồi.
8. (ios-dev, pm) Bộ đếm "n/N" ở hàng nhãn trục (quyết định 40) không phải số ngày, không trái K16; để pm xác nhận. `pack-split/bundle` và `pack-split/remote` vẫn là bản 0.4.0 không có cảnh: app nhúng và bản tải về chưa có cảnh cho tới khi dev chạy lại `build --split` (không phải lỗi ticket, nhưng cần ghi vào phát hành).
9. (dev) 3 chủ đề có cảnh ghi 0.5.0 nên app 0.4.0 sẽ từ chối cả chủ đề, không chỉ bỏ trang cảnh (khớp quyết định 17, có chủ ý; ghi để pm biết khi phát hành).

### Nội dung (đọc 3 cảnh)
- Trăng: không "âm lịch", "rằm", số ngày; chỉ 4 tên pha (pha khuyết dần dùng "bán nguyệt"); không có bóng Trái Đất gây ra pha trong lời đọc. Chữ "bóng" chỉ ở lựa chọn sai và lời giải thích khi đoán chưa đúng. Hình học đúng: trăng đi ngược chiều kim đồng hồ, sáng bên phải khi tròn dần (mốc 2, 3), bên trái khi khuyết dần (mốc 5), trăng tròn đi hơi cao hơn đường nối. `04:532` có ý "hơi lệch", khớp bài 08 (dòng "Không dạy" đã sửa).
- Tiếng vọng: không số; đường đi dài hơn nên vọng về muộn đúng (mốc 5,14 vọng gần, 10 vọng xa); bạn nhỏ vỗ tay (không khum tay gọi); không tốc độ âm thanh.
- Sét: không sấm, không "thấy chớp trước", không đếm giây; hạt băng va nhau tạo điện, tia đánh cột cao nhất. Lời nói chắc "Lightning hits the tall pole" trong khi bài ghi "thường" (chọn có chủ ý, quyết định 7).
- Câu đoán sai không X, không rung; mở bằng "không sao".

### Ảnh (iPhone 16, thư mục `/private/tmp/claude-501/s/950871985066/scratchpad/`)
- Fixture: `shots/sk188-01-predict.png`, `shots/sk188-05-explained-right.png`, `shots/sk188-06-fit-default.png` (tờ giải thích "chưa đúng").
- Gói thật: `shots2/sk188-real-{moon,echo,storm}-0N-cueN.png`, `shots2/sk188-real-echo-run-{0..3}.png`, `shots2/sk188-real-*-00-predict.png`.
- So với artboard `scene-done.png`: bố cục tờ giải thích khớp; thiếu hai nhãn tờ (góp ý 6).

### Chưa kiểm
VoiceOver vuốt tăng/giảm (không có công cụ); iPad (không có simulator iPad, chỉ test bố cục); `check-pack` chạy lại; VOLUME_DOWN (không có công cụ `control`, đã dùng cờ tắt tiếng); Android.

### Việc cho vòng sau
ios-dev sửa lỗi 1 đến 5, thêm UI test: kéo thanh rồi vẫn ở trang cảnh; phụ đề hiện đủ ở trạng thái đang chạy trên 844 pt; test dùng gói thật bài 04/07/02. Tester chạy lại một lượt các test SK188 sau khi sửa. Test mới của tester: `apps/ios/ScienceKidsUITests/SK188RealPackScenesUITests.swift` (đã chạy xanh).

## ios-dev vòng 2 (21/12): sửa 5 lỗi của tester, lớp nhãn

### Đã sửa
1. **(chặn) Kéo thanh làm sang trang.** Trang cảnh không nhận vuốt đổi trang, cả hai hướng (`.back` cũng khoá): cử chỉ vuốt của sách Học gắn `including: .subviews` khi trang hiện là cảnh, nên chỉ cử chỉ của thanh kéo chạy; `swipeAction(onScene: true)` trả `.stay` (unit test `scenePageDoesNotTurnOnASwipe`). Trang cảnh đổi bằng ◀ ▶ của thanh dưới. iPhone và iPad như nhau.
2. **Phụ đề bị cắt khi đang chạy.** Nguyên nhân đúng như tester nghi, cộng một điều: phụ đề thật dài 2 dòng EN + 2 dòng VI (designer tính 1 + 1), nên bố cục cũ không vừa và `ViewThatFits` rơi về bản cuộn, cảnh ở cỡ đầy (≈ 274 pt), phụ đề nằm dưới mép. Thay bằng `SceneColumnLayout` (Layout tự viết): mọi mảnh (dải đoán, hàng trục, thanh kéo, ba nút, phụ đề hoặc tờ giải thích) lấy chiều cao của mình trước, cảnh lấy phần còn lại, kẹp trong `[180 pt, chiều cao ở cỡ đầy ngang]`; chiều cao lý tưởng (khi `ViewThatFits` đo, hoặc trong `ScrollView`) tính cảnh ở 180, nên chỉ cuộn khi ngay cả 180 cũng không vừa (chữ lớn). Số học ở `SceneColumnMath` có unit test. Trên iPhone 16: trăng mốc 2 cảnh cao ≈ 190 pt, tiếng vọng và sét ≈ 213 pt, phụ đề trọn, trên thanh mũi tên.
3. **Thanh kéo bắt cú vuốt dọc.** `SceneSlider` dùng `simultaneousGesture(DragGesture(minimumDistance: 0))` với khoá hướng: 6 pt đầu quyết định (`SliderDrag.direction`); ngang thì ngón kéo thanh, dọc (kể cả chéo 45°) thì bỏ qua để trang cuộn; chạm không di chuyển thì thả ở đâu thanh tới đó. Unit test `sliderTakesOnlyASidewaysDrag`; UI test XXXL vuốt lên bắt đầu ngay trên thanh, `t` không đổi.
4. **`swift test` đỏ vì 0.4.0 viết cứng.** `MarketingVersion.current` (một file mỗi target test `ContentKitTests`, `LessonPlayerTests`) đọc `MARKETING_VERSION` từ `apps/ios/Config/Base.xcconfig` (nguồn duy nhất, Info.plist cũng lấy từ đây); `ContentPackTests` dòng 70, 134, 162 và `ArrangeFitTests:191` dùng nó. `InfoPlistTests` (target app) vẫn so `"0.5.0"` có chủ ý: đó là test chốt số phiên bản.
5. **VoiceOver adjustable.** Khung cảnh và thanh kéo dùng `.accessibilityRepresentation { Slider(…, step: 1) }` theo số mốc: VoiceOver đọc "điều chỉnh được", XCUI thấy `Slider` (không còn `Image`, không còn `Other`); nhãn, giá trị (`alt` của mốc), định danh như cũ. Tăng/giảm một bậc = ▶/◀; đặt giá trị xa hơn một bậc thì nhảy tới mốc đó (`SceneDriver.jump(toCue:)`).

### Lớp nhãn `kind: label`
- Model: `SceneLayer.Kind.label`, trường `label`, `anchor`, `tone`; lớp nhãn không cần `w`, `h` (lớp ảnh, hình vẫn bắt buộc). `anchor`, `tone` lạ thì về `leading`, `light`. Track `x`, `y`, `opacity` áp như mọi lớp.
- Vẽ trong cùng `Canvas`, theo spec designer "Nhãn trên cảnh": Be Vietnam Pro 11 u (theo khung, nhân cùng hệ số với hình), EN 700, VI 600; `(x, y)` là đường cơ sở dòng EN, dòng VI có đường cơ sở thấp hơn 12 u; `leading` = `x` là mép trái, `center` = `x` là giữa dòng (mỗi dòng canh riêng). `light`: EN `giay`, VI `giay_lom`; `dark`: EN `than_tre`, VI `chu_phu`.
- Ngôn ngữ như phụ đề: hồ sơ chỉ EN thì một dòng EN; Song ngữ hai dòng.
- Fixture: bài trăng có `lbl_above` (14, 24) và `lbl_we_see` (210, 24), `leading`, `light`, đúng khoá và toạ độ content-editor ghi; `make-scene-fixture.mjs` chỉ thêm khi bài chưa có nhãn nào.

### Quyết định đã ghi (ios-dev vòng 2)
45. *(ios-dev, 21/12)* **Trang cảnh không vuốt đổi trang**, chỉ ◀ ▶. Lý do: thanh kéo và khung cảnh là thao tác ngang chính của trang; nhường từng cú vuốt theo vùng chạm thì bé chạm lệch thanh 5 pt là mất trang.
46. *(ios-dev, 21/12)* **Cảnh co trước, chữ không co.** Ở cỡ chữ mặc định trang luôn vừa nhờ cảnh co tới 180 pt; dưới 180 thì cả trang cuộn, cảnh ở 180 (bản cuộn không phóng cảnh lại cỡ đầy, để phụ đề gần mép nhất có thể).
47. *(ios-dev, 21/12)* **Nhãn theo spec designer chứ không theo câu "VI nhỏ hơn" của hợp đồng phiên chính:** cùng 11 u, VI phân biệt bằng độ đậm 600 và màu nhạt hơn (đúng artboard). 11 u là số của canvas (không có token 11; `caption_s` là 12), ghi như `ScenePageMetrics`. EN `#F6EBC4` của artboard không phải token, dùng `giay` gần nhất.
48. *(ios-dev, 21/12)* **Nhãn không co theo Dynamic Type.** Lý do: nhãn là một phần của hình, đặt theo u cạnh các mảnh giấy; phóng theo cỡ chữ hệ thống thì đè lên trăng, vách, sóng (designer đã kiểm khoảng trống ở cỡ 11 u). Bé cần chữ lớn vẫn có tên ô qua VoiceOver (mục dưới) và phụ đề vẫn theo Dynamic Type.
49. *(ios-dev, 21/12)* **VoiceOver đọc nhãn trong tên khung cảnh**, sau tên cảnh: "The Moon in a month. From above. We see" (Song ngữ đọc EN rồi VI). Không đọc từng nhãn thành phần tử riêng, không đọc thành tiếng. Lý do: `alt` của mốc nói "bên trái Trái Đất", "bầu trời", nhưng không nói hai ô là gì; tên khung là chỗ ổn định (giá trị đổi theo mốc).
50. *(ios-dev, 21/12)* **Phiên bản app trong test đọc từ `Base.xcconfig`**, không viết số. Lý do: lỗi 4.

### Kết quả (iPhone 16 `3E0435D8…`, iOS 18.3, `SK_MUTE_AUDIO=1`, VOLUME_DOWN ×20 sau khi máy boot, một lượt)
| Việc | Kết quả |
| --- | --- |
| `SKKIT_PORTABLE=1 swift test` (gói thật `content/.build/pack` 0.5.0 có mặt) | **297/297 xanh** (có `builtPackEveryLessonDecodes`, `builtPackOpens`, test mới `labelLayerDecodes`) |
| `xcodebuild build-for-testing` app, `generic/platform=iOS Simulator` | xanh (`apps/ios/build/sk188-r2-bft.log`) |
| `build-for-testing` scheme `SKKit-Package` (iOS) | xanh ở lượt trước khi đổi cỡ chữ nhãn; hai lượt sau đó Xcode lỗi nội bộ lúc nạp workspace (`INTERNAL ERROR … DVTCoreDevice deviceSupportsBuildable`, không phải lỗi biên dịch); mã `LessonPlayer` sau lần đổi cuối đã biên dịch trong build app |
| `xcodebuild test-without-building -only-testing:ScienceKidsUITests/SK188MotionSceneUITests` | **6/6 xanh**, 304 s (`apps/ios/build/sk188-r2-iosdev.log`, `sk188-r2-iosdev.xcresult`): `PredictThenScrub` (kéo phải 0,1 → 0,9 và kéo trái, vẫn ở trang cảnh), `ReduceMotionNoAutoplay`, `VoiceOverAdjustable` (`app.sliders`, tên có nhãn, không còn `Image`), `NextLocksUntilGuessAndEnd`, `FitsAndLargeText` (XXXL vuốt dọc trên thanh), mới `SubtitleFitsWhileRunning` (3 cảnh × mọi mốc trừ mốc cuối: phụ đề trọn trong màn và trên mũi tên, cảnh ≥ 180) |
| Simulator | chỉ iPhone 16 `3E0435D8…`; đã tắt (0 máy bật) |

Ảnh: `/private/tmp/claude-501/s/950871985066/scratchpad/shots-r2/` (`sk188-07-running-{moon,echo,storm}.png` = trạng thái đang chạy mốc 2, `sk188-06-fit-{default,xxxl}.png`, `sk188-01…05`). Ảnh chụp trước lần đổi cỡ nhãn cuối (12 u → 11 u, VI `giay_lom_deep` → `giay_lom`), nên nhãn trong ảnh to hơn 1 u so với bản hiện tại.

### Cho tester (vòng 2)
- Chạy lượt chính thức: `SK188MotionSceneUITests` (6) và `SK188RealPackScenesUITests` (4, gói thật: bài 04 hiện chưa có nhãn trong gói cho tới khi dev build lại với markdown có `kind: label`).
- Unit test mới trong `LessonPlayerTests/MotionSceneSessionTests` (`sceneColumnGivesTheSceneTheRoomLeft`, `sliderTakesOnlyASidewaysDrag`, `scenePageDoesNotTurnOnASwipe`) đã biên dịch nhưng **chưa chạy** (chỉ chạy được trên simulator; lượt này chỉ được chạy UI test SK188).
- Kiểm tay còn lại: VoiceOver thật vuốt lên/xuống trên khung cảnh và thanh; iPad (chưa có simulator iPad; nhãn phóng theo khung tới ~560 pt).
- `xcodebuild` scheme `SKKit-Package` đang lỗi nội bộ trên máy này (xem bảng); nếu tester cũng gặp thì chạy `LessonPlayerTests` qua workspace của app hoặc khởi động lại Xcode/CoreDevice.

### → dev
- Nhãn quy ước `(x, y)` = đường cơ sở dòng EN (theo designer), dòng VI thấp hơn 12 u; `center` canh giữa từng dòng. Ghi giúp vào hợp đồng mục 7 để content-editor bỏ câu hỏi ở "Đối chiếu với mẫu".
- App bỏ qua `anchor`/`tone` lạ (về mặc định) và lớp `kind` lạ; lớp nhãn không cần `w`, `h`. Trần 16 lớp của schema không ảnh hưởng app.

## Tester vòng 2 (21/12): kết quả kiểm

**Kết luận: PASS có điều kiện (vòng 2).** Không còn lỗi chặn. 5 lỗi vòng 1 đã sửa và kiểm đạt. Còn 2 lỗi (một lỗi hiển thị trên đường chính của cảnh trăng, một test sai) và 3 góp ý. Điều kiện để pm đóng: sửa lỗi A và B bên dưới; không cần vòng 3 đầy đủ, chỉ chạy lại `SK188RealPackScenesUITests/testMoonRealScene` và `MotionSceneSessionTests`. Chưa commit gì.

### Lệnh và số liệu
| Việc | Kết quả |
| --- | --- |
| `packages/content-schema`: `npm test` | 240/240 xanh |
| `tools/content-cli`: `node --test $(ls test/*.test.ts \| grep -v audio-opus)` | 900/900 xanh |
| `test:audio` (`audio-opus.test.ts`) | **17/20, 3 đỏ** (mẫu 1, 2, 3 vi: MD5 PCM khác opus16 của Duy), giống hệt vòng 1 và giống HEAD sạch. Dev báo 20/20: **chập chờn theo máy hoặc phiên bản codec**, có từ trước SK-188; ghi nhận cả hai, không chặn ticket |
| `SKKIT_PORTABLE=1 swift test` | **297/297 xanh** (có `builtPackEveryLessonDecodes`, `builtPackOpens`); lỗi 4 vòng 1 đã hết |
| `xcodebuild test` iPhone 16 `3E0435D8…` iOS 18.3, `SK_MUTE_AUDIO=1`, `SK_SHOT_DIR`; log `apps/ios/build/sk188-tester-r2.log` | **13/13 xanh**, 697 s: `SK188MotionSceneUITests` 6/6 (kéo thanh vẫn ở trang cảnh, Giảm chuyển động, VoiceOver `Slider`, nút khoá, XXXL, phụ đề đang chạy), `SK188RealPackScenesUITests` 4/4 (gói thật), `LessonUITests/testGoldenPathAllRight` (Discoverer), `SK101ScientistUITests/testReadThenLaterThenOpenQuestion`, `SK161ExplorerE1UITests/testAnimalsLesson6BasketsToReward` |
| `MotionSceneSessionTests` (SKKit, chạy qua scheme app, `-only-testing:LessonPlayerTests/MotionSceneSessionTests`; log `sk188-tester-r2-unit.log`) | 15 test: **14 đạt, 1 đỏ** `guessChangesNothingOfTheAttempt` (lỗi B). Ba test mới của vòng 2 (`sceneColumnGivesTheSceneTheRoomLeft`, `sliderTakesOnlyASidewaysDrag`, `scenePageDoesNotTurnOnASwipe`) đạt. Chú ý: `-only-testing:ScienceKidsTests/MotionSceneSessionTests` chạy 0 test (sai target); scheme `SKKit-Package` vẫn lỗi nội bộ Xcode (`DVTCoreDevice`, exit 134) |
| `grep "A2Lesson.next: the result sheet"` | 0 dòng |
| `vm.swapusage` trước lượt UI | used 13 184 / 14 336 MB (sát trần, không lỗi) |
| Simulator | chỉ iPhone 16 `3E0435D8…`, đã `shutdown` (0 máy bật). Không có công cụ `control` nên không bấm VOLUME_DOWN; im lặng nhờ `SK_MUTE_AUDIO=1` |

### Kiểm vòng 1 đã sửa
| Lỗi vòng 1 | Kết quả vòng 2 |
| --- | --- |
| 1 (chặn) vuốt thanh sang trang | **Đạt.** `testSK188PredictThenScrub` kéo phải và trái vẫn ở `lesson.scene.page`. Review: `ExplorerLearnStep.swift` cả hai đường (iPhone, iPad) dùng `simultaneousGesture(..., including: swipes(on:current:) ? .all : .subviews)`; trang không phải cảnh dùng `.all` = hành vi cũ của `simultaneousGesture`, nên vuốt ở trang Học thường không đổi. Có kiểm: 3 UI test Học Explorer/Discoverer/Scientist xanh, `swipeAction` giữ nguyên với `onScene = false` (tham số mặc định). Không có UI test nào vuốt đổi trang ở trang Học thường sau trang cảnh: góp ý 3 |
| 2 phụ đề bị cắt | **Đạt** ở trạng thái đang chạy: `testSK188SubtitleFitsWhileRunning` xanh, ảnh `sk188-real-{moon,echo,storm}-03-cue3.png` phụ đề EN + VI + nút nghe trọn trên thanh mũi tên. Nhưng **trạng thái giải thích** vẫn cắt chữ (lỗi A) |
| 3 thanh kéo bắt vuốt dọc | **Đạt.** `testSK188FitsAndLargeText` xanh (XXXL, vuốt lên bắt đầu trên thanh, `t` không đổi); `sliderTakesOnlyASidewaysDrag` đạt |
| 4 `swift test` đỏ vì 0.4.0 | **Đạt.** 297/297 |
| 5 VoiceOver `adjustable` | **Đạt trên XCUI** (`app.sliders["lesson.scene.canvas"]`); VoiceOver thật chưa kiểm |
| Góp ý nhãn | **Đạt.** Ảnh: "From above / Nhìn từ trên", "We see / Bé thấy" trên hai tờ trăng; "Near wall / Vách gần", "Far wall / Vách xa" ở tiếng vọng; không đè trăng, Trái Đất, người, vách. Gói thật có 4 nhãn (2 chủ đề) |
| Góp ý màu vọng | **Đạt.** Vòng kem (`giay`) rõ trên đồi chàm ở `sk188-real-echo-04-cue4.png` |

### Bảng 12 tiêu chí
| # | Tiêu chí | Kết quả |
| --- | --- | --- |
| 1 | Validate bắt cảnh hỏng | **Đạt** (900 + 240 xanh; mẫu hỏng vòng 1 giữ nguyên; thêm kiểm nhãn trong schema và `scene_label_count`) |
| 2 | Ba cảnh có trong gói | **Đạt** (gói phẳng có `kind: label` ở bài 04 và 07; `check-pack` exit 0 theo dev, tester không chạy lại, ≈20 phút) |
| 3 | Bài 04 trên iPhone 16 | **Đạt.** `PredictThenScrub` xanh trọn: đoán, tự chạy, kéo tới giữa thấy trăng tròn, kéo về mốc 1, tới cuối có giải thích, nút mở |
| 4 | Hai cảnh còn lại chơi trọn | **Đạt** (UI gói thật bài 07 và 02) |
| 5 | Giảm chuyển động | **Đạt.** `t` = 0 sau 3 s, "Next step", kéo thanh đổi hình và phụ đề; tia sét `hold` 0,2 s |
| 6 | VoiceOver | **Đạt một phần.** Phần tử `Slider` có nhãn (tên cảnh + nhãn trên cảnh) và giá trị; audit không báo lỗi. Vuốt tăng/giảm bằng VoiceOver thật: **chưa kiểm** |
| 7 | Câu đoán không ảnh hưởng điểm | **Đạt về sao, XP, điểm, record và "không có `guess_` trong tiến độ"** (các `#expect` khác của `guessChangesNothingOfTheAttempt` đạt). Test đỏ vì lỗi B (lỗi của test, không phải của sản phẩm) |
| 8 | Vừa màn hình | **Không đạt một phần.** Câu đoán, đang chạy, XXXL đạt. Giải thích sau khi đoán **chưa đúng** ở cảnh trăng bị cắt chữ VI (lỗi A). iPad: chỉ test bố cục, không có simulator iPad: **chưa kiểm thật** |
| 9 | Luật nội dung | **Đạt** (đọc lại 3 cảnh và lời nhãn: nhãn "Nhìn từ trên / Bé thấy", "Vách gần / Vách xa" không có số, không "âm lịch", không sấm) |
| 10 | Test xanh | **Gần đạt.** npm 240 + 900, swift 297, UI 13/13; `MotionSceneSessionTests` đỏ 1 (lỗi B); `test:audio` 17/20 có từ trước |
| 11 | Không thêm thư viện | **Đạt** (diff vòng 2 không đụng `project.yml`, `Package.resolved`, `package.json`) |
| 12 | Tài liệu | **Đạt** (`content/TEMPLATE.md` có `### scene`; mục 7 hợp đồng nhãn của dev) |

### Lỗi
**Lỗi chặn:** không.

**Lỗi**
- **A. Tờ giải thích bị cắt chữ khi đoán chưa đúng ở cảnh trăng (844 pt).** (ios-dev; hoặc content-editor rút lời)
  - Tái hiện: gói thật `content/.build/pack`, hồ sơ Song ngữ, bài 04 `he-mat-troi` → trang cảnh → chọn "Earth's shadow covers it" → ▶ tới mốc 6.
  - Mong đợi: tờ giải thích hiện trọn EN + VI, trang vừa 844 pt (tiêu chí 8).
  - Thực tế: câu VI dừng giữa chừng ở "Ta thấy nửa sáng của trăng lúc nhiều, lúc…" (EN 4 dòng + VI 4 dòng), phần còn lại bị cắt, tờ không cuộn, cảnh đã ở mức nhỏ nhất (~170-180 pt). Ảnh: `/private/tmp/claude-501/s/950871985066/scratchpad/shots-r2t/sk188-real-moon-06-cue6.png`.
  - Nguyên nhân: `ScenePage.explanationSheet` (`ScenePage.swift:340`) cao theo nội dung nhưng `SceneColumnLayout` đã hết chỗ để co cảnh thêm; test vòng 2 (`SubtitleFitsWhileRunning`) bỏ mốc cuối nên không bắt; test vòng 1 chỉ kiểm giải thích trên fixture ngắn. Cảnh tiếng vọng và sét chỉ kiểm khi đoán đúng/ chưa kiểm khi đoán sai (`pickWrong: false`): cần chạy thêm.
  - Gợi ý: cho tờ giải thích cuộn trong phần của nó, hoặc để cảnh co dưới 180 pt ở mốc cuối khi tờ giải thích dài, hoặc content-editor rút `explanation_wrong` của cảnh trăng; thêm một test đoán sai cả ba cảnh ở mốc cuối kiểm khung tờ nằm trong màn.
- **B. `MotionSceneSessionTests.guessChangesNothingOfTheAttempt` đỏ, test sai.** (ios-dev; `Packages/SKKit/Tests/LessonPlayerTests/MotionSceneSessionTests.swift:149`)
  - Tái hiện: `xcodebuild test … -only-testing:LessonPlayerTests/MotionSceneSessionTests`.
  - Mong đợi: xanh. Thực tế: `Expectation failed: (Set(encodedProgress).count → 3) == 1`.
  - Nguyên nhân: `session(_:)` (dòng 29-36) tạo `childId: UUID()` mỗi lần và `AttemptProgress.attemptId = UUID()` (`AttemptStore.swift`), nên ba bản mã hoá `progress` luôn khác nhau theo id, bất kể câu đoán. Các `#expect` còn lại của test (không có `guess_` trong tiến độ, sao, XP, điểm, record giống nhau) đạt.
  - Gợi ý: so sánh sau khi gán `attemptId`, `childId`, `startedAt`, `updatedAt` cố định (hoặc truyền `childId` chung cho cả ba phiên và đặt lại `attemptId`).

**Góp ý**
1. (designer, ios-dev) `wave_ring` ở cảnh tiếng vọng vẽ lòi ra dưới mép dưới của tờ "Far wall" (hai gạch vàng/xám nhỏ dưới khung ở `sk188-real-echo-03-cue3.png` ~(845, 1155) và `sk188-real-echo-05-cue5.png` ~(320, 1105)): canvas không cắt theo khung cảnh. Nên `clipShape` theo khung hoặc sửa toạ độ vòng.
2. (pm) `test:audio` 17/20 (tester, hai vòng) và 20/20 (dev): lệch theo máy; đề nghị dev ghi phiên bản `opusenc` trong log để biết nguyên nhân (nghi bản codec khác), không thuộc SK-188.
3. (ios-dev) Thêm một UI test vuốt đổi trang ở trang Học thường liền sau trang cảnh (kiểm cờ `including` trở lại `.all`), hiện chỉ kiểm bằng đọc diff và các test không vuốt.

### Chưa kiểm
VoiceOver thật vuốt tăng/giảm (không có công cụ); iPad (không có simulator iPad; chỉ test bố cục `ipadLayoutFits` xanh); `check-pack` chạy lại; VOLUME_DOWN (không có công cụ `control`; dùng cờ tắt tiếng); Android; đoán chưa đúng ở cảnh tiếng vọng và sét trên gói thật.

### Ảnh (iPhone 16)
`/private/tmp/claude-501/s/950871985066/scratchpad/shots-r2t/`: `sk188-real-moon-03-cue3.png` (giữa), `sk188-real-moon-06-cue6.png` (cuối, đoán sai, lỗi A), `sk188-real-echo-03-cue3.png`, `sk188-real-echo-04-cue4.png` (vòng kem trên đồi), `sk188-real-echo-05-cue5.png` (cuối, đúng), `sk188-real-storm-03-cue3.png`; còn lại cùng thư mục (`sk188-real-*-0N-cueN.png`, `sk188-0N-*.png`).

## ios-dev vòng 3 (21/12): lỗi A, lỗi B, góp ý 1 (wave_ring)

### Đã sửa
- **A. Tờ giải thích bị cắt chữ** (`ScenePage.swift`, `phoneSceneBody`, `showExplanation`). Nguyên nhân cụ thể: trang đã ở bản cuộn (cảnh 180 pt), nhưng tờ giải thích hiện ở cuối nội dung, dưới mép khung, và trang không tự cuộn nên bé chỉ thấy tới "…lúc nhiều, lúc". Sửa: bản cuộn bọc `ScrollViewReader`; khi tờ giải thích hiện (hoặc trang chuyển sang bản cuộn lúc tờ đã có), trang tự cuộn tới tờ (`scrollTo(anchor: .top)`, 80 ms sau khi tờ được đặt, hoạt ảnh `slide`, tắt khi Giảm chuyển động). Tờ ngắn hơn khung thì cuộn dừng ở cuối nội dung, cả tờ hiện; tờ dài hơn khung (XXXL) thì hiện từ dòng đầu, phần còn lại cuộn tay. Không cắt chữ, không thu chữ, cảnh không co dưới 180 pt.
- **B. `guessChangesNothingOfTheAttempt`**: so sánh bản tiến độ sau khi gán `attemptId`, `childId` cố định và `startedAt`, `updatedAt` = `.distantPast`; phần ý nghĩa giữ nguyên (không `guess_` trong tiến độ và record, sao, XP, điểm giống nhau).
- **C. `wave_ring` lòi khỏi tờ** (`MotionSceneCanvas.swift`, `SceneSheet`). Đo trên ảnh vòng 2: mẩu vòng nằm trong khung 360 × 300 u nhưng ngoài tờ giấy (dưới mép tờ "Far wall" ở 292–295 u, và ở khe 146–154 u giữa hai tờ), nên chỉ cắt theo khung không đủ. Làm cả hai: (1) `Canvas` cắt theo khung, góc bo 6 u như tờ (`rx = 6` trong SVG của designer); (2) vòng sóng chỉ vẽ trên phần giấy của tờ: lớp đầu của cảnh là ảnh phủ cả khung (`bg_lanes`, `bg_panels`, `bg_storm`) thì dùng alpha của ảnh đó (ngưỡng 0,9, bỏ bóng) làm mặt nạ cho lớp `wave_ring` (`GraphicsContext.clipToLayer` + `alphaThreshold`). Ảnh tờ chưa nạp hoặc cảnh không có ảnh tờ thì vòng chỉ bị cắt theo khung.

### Test mới
- `SK188MotionSceneUITests.testSK188WrongGuessExplanationReadable`: 3 cảnh fixture, chọn lựa chọn sai có chữ EN dài nhất, tới mốc cuối, kiểm có dấu "Not quite", câu EN và VI của `explanation_wrong`, và khung câu giải thích nằm trọn trong cửa sổ, trong trang cảnh (khung nhìn của bản cuộn) và trên thanh mũi tên; chưa trọn thì vuốt lên trên tờ tối đa 3 lần rồi kiểm lại (`explanationReadable`, dùng chung cho test gói thật).
- `SK188RealPackScenesUITests`: thêm `testEchoRealSceneWrong`, `testStormRealSceneWrong`; lượt đoán sai chọn lựa chọn sai dài nhất (bài 04 đúng là "Earth's shadow covers it" như tester tái hiện); mọi lượt `play` (cả đúng lẫn sai) kiểm `explanationReadable` ở mốc cuối và chụp `sk188-real-<tag>-last-readable`.
- `MotionSceneSessionTests.sheetsArePictureOverTheWholeFrame`: 3 fixture có ảnh tờ ở lớp đầu; bỏ lớp đó thì `SceneSheet.index` = `nil`.

### Quyết định đã ghi (ios-dev vòng 3)
51. *(ios-dev, 21/12)* **Tờ giải thích không vừa thì cả trang cuộn và tự cuộn tới tờ**, không cuộn riêng trong tờ. Lý do: cuộn lồng trong một trang đã cuộn dễ kẹt ngón bé; tự cuộn thì bé đọc được cả câu mà không phải biết là trang cuộn. Đổi lại, khi cuộn phần trên của cảnh (≈ 25 pt ở bài 04 gói thật, gồm hai nhãn "From above", "We see") đi ra khỏi khung; kéo trang xuống là thấy lại.
52. *(ios-dev, 21/12)* **Vòng sóng cắt theo giấy của tờ, không theo toạ độ.** Lý do: app không biết toạ độ từng tờ (schema không có), còn ảnh tờ là lớp đầu phủ khung ở cả 3 cảnh của designer; quy ước "lớp đầu là ảnh phủ cả khung, canh giữa = tờ" ghi ở `SceneSheet`. Chỉ áp cho `wave_ring` (lớp hay lan ra ngoài); `glow_dots`, `lit_disc`, ảnh, nhãn không đổi.

### Kết quả (iPhone 16 `3E0435D8…`, iOS 18.3, `SK_MUTE_AUDIO=1`, VOLUME_DOWN ×20 sau khi máy boot, một lượt)
| Việc | Kết quả |
| --- | --- |
| `SKKIT_PORTABLE=1 swift test` | **297/297 xanh** |
| `xcodebuild build-for-testing` app, `generic/platform=iOS Simulator` | **TEST BUILD SUCCEEDED** (`apps/ios/build/sk188-r3-bft.log`) |
| `xcodebuild test-without-building` (một lệnh): `SK188MotionSceneUITests`, `SK188RealPackScenesUITests` (gói thật `content/.build/pack` qua `SK_CONTENT_PACK` của test), `LessonPlayerTests/MotionSceneSessionTests` | **UI 13/13 xanh** (620 s; fixture 7/7 gồm test mới, gói thật 6/6 gồm 2 lượt đoán sai mới) và **unit 16/16 xanh** (`guessChangesNothingOfTheAttempt` đạt, `sheetsArePictureOverTheWholeFrame` mới đạt). Log `apps/ios/build/sk188-r3-iosdev.log`, `sk188-r3-iosdev.xcresult`. **TEST EXECUTE SUCCEEDED** |
| Simulator | chỉ iPhone 16 `3E0435D8…`; đã `shutdown` (0 máy bật) |

Ảnh: `/private/tmp/claude-501/s/950871985066/scratchpad/shots-r3/`
- Gói thật, mốc cuối khi đoán sai: `sk188-real-moon-last-readable.png` (bài 04, "Earth's shadow covers it": trang đã tự cuộn, câu VI trọn tới "lúc ít."), `sk188-real-echo-wrong-last-readable.png`, `sk188-real-storm-wrong-last-readable.png`.
- Fixture, mốc cuối khi đoán sai: `sk188-08-explained-wrong-{moon,echo,storm}.png`.
- Vòng sóng sau khi cắt: `sk188-real-echo-03-cue3.png`, `sk188-real-echo-05-cue5.png` (không còn mẩu vòng dưới tờ "Far wall" hay ở khe giữa hai tờ).

### Cho tester (vòng 3)
- Đường tự cuộn chỉ chạy ở gói thật: fixture không có audio nên tờ không có nút nghe, chữ trải rộng hơn và bài trăng fixture vừa màn không cần cuộn (ảnh `sk188-08-explained-wrong-moon.png`). Test fixture vẫn kiểm tờ trọn trong khung nhìn; test gói thật `testMoonRealScene` là test bắt đúng lỗi A.
- Chưa kiểm: iPad (không có simulator iPad), VoiceOver thật, góp ý 3 (UI test vuốt đổi trang ở trang Học liền sau trang cảnh) chưa làm vì ngoài 3 việc của vòng này.

## Tester vòng 3 (21/12): chốt nghiệm thu

**Kết luận: PASS (vòng 3).** Lỗi A, B và góp ý 1 đã sửa và kiểm đạt. Không còn lỗi chặn, không còn lỗi. Chưa commit gì (pm/phiên chính commit theo nhịp ticket). Không chạy lại simulator theo chỉ định; số liệu UI lấy từ log và xcresult của ios-dev.

### Số liệu
| Việc | Kết quả |
| --- | --- |
| `SKKIT_PORTABLE=1 swift test` (tester chạy) | **297/297 xanh** |
| `apps/ios/build/sk188-r3-iosdev.xcresult` (`xcresulttool get test-results summary`) | `Passed`, 0 failed, 0 skipped; 29 test = UI 13 + unit 16 (thiết bị iPhone 16 `3E0435D8…`, iOS 18.3.1) |
| Log `sk188-r3-iosdev.log` | `SK188MotionSceneUITests` 7/7, `SK188RealPackScenesUITests` 6/6, tổng UI 13/13, `TEST EXECUTE SUCCEEDED`. Lưu ý: dòng cuối của log hiện "LessonPlayerTests 0 tests" vì unit chạy trong cùng lượt qua scheme app; xcresult mới là nguồn: có `MotionSceneSessionTests` 16 test |
| Có trong xcresult | `testMoonRealScene`, `testEchoRealSceneWrong`, `testStormRealSceneWrong`, `testSK188WrongGuessExplanationReadable`, `guessChangesNothingOfTheAttempt`, `sheetsArePictureOverTheWholeFrame` |
| `grep -c "A2Lesson.next: the result sheet"` trong log | 0 |

### Review diff (file mới chưa theo dõi nên đọc trực tiếp, không có `git diff`)
- **Tự cuộn và Giảm chuyển động (`ScenePage.swift:212-232`)**: `withAnimation(MotionPolicy.animation(..., reduced:))`, mà `MotionPolicy.animation` trả `nil` khi `reduced` (`MotionPolicy.swift:14`). Vậy khi Giảm chuyển động bật, trang vẫn nhảy tới tờ giải thích (cần, để bé đọc được) nhưng **không có hoạt ảnh**. Đúng ý. Không có UI test bật Giảm chuyển động cùng đoán sai; thấp rủi ro, góp ý 2.
- **Mặt nạ `wave_ring` (`MotionSceneCanvas.swift:31-50`, `SceneSheet`)**: chỉ bật khi `SceneSheet.index` tìm ra lớp đầu là ảnh phủ khung và canh giữa (sai số 0,5 u), và ảnh đã nạp. Lớp đầu không phải ảnh phủ khung thì `index = nil` → không mặt nạ, vòng chỉ bị cắt theo khung (test `sheetsArePictureOverTheWholeFrame` kiểm đúng nhánh này). Ảnh chưa nạp → cũng rơi về vẽ thường, không lỗi. Hai điểm lưu ý nhỏ, không chặn: (a) mặt nạ dùng trạng thái lớp đầu theo `t`; nếu về sau tác giả cho lớp đầu mờ dần hoặc dịch chuyển, vòng sóng sẽ mờ theo (có chủ đích hoặc không); (b) ảnh tờ phủ khung mà nền đặc 100% (không có khe) thì mặt nạ không cắt gì, an toàn. Hợp đồng "lớp đầu là ảnh phủ khung" mới nằm trong comment code, chưa vào hợp đồng `motion_scene` của dev (góp ý 1).
- **Test B (`MotionSceneSessionTests.swift:140-165`)**: vẫn kiểm đúng ý. Chỉ cố định `attemptId`, `childId`, `startedAt`, `updatedAt`, vẫn mã hoá cả tiến độ của 3 phiên (đoán đúng, đoán sai, bỏ qua) rồi `Set(...).count == 1`; còn giữ `!contains("guess_")` trong tiến độ và record, và so sao, XP, điểm bằng nhau. Nếu câu đoán lọt vào tiến độ thì tập sẽ có > 1 phần tử, test sẽ bắt. Không bị làm yếu.
- Test mới `testSK188WrongGuessExplanationReadable` và hai test gói thật đoán sai kiểm khung tờ nằm trọn trong cửa sổ, trang cảnh và thanh mũi tên, có vuốt tối đa 3 lần; kiểm có câu EN + VI của `explanation_wrong`. Đúng với lỗi A.

### Ảnh (`shots-r3/`)
- `sk188-real-moon-last-readable.png`: bài trăng, đoán "Earth's shadow covers it", mốc cuối: tờ đọc trọn, EN 4 dòng và VI 4 dòng tới "…lúc ít." Nút nghe EN và VI đủ. Đạt.
- `sk188-real-echo-wrong-last-readable.png`: đọc trọn EN 3 dòng + VI 3 dòng. Đạt.
- `sk188-real-storm-wrong-last-readable.png`: đọc trọn. Đạt.
- Vòng sóng: `sk188-real-echo-03-cue3.png`, `sk188-real-echo-05-cue5.png`: không còn mẩu vòng dưới tờ "Far wall" hay ở khe giữa hai tờ; vòng nằm trong tờ. Đạt.
- Ghi nhận như ios-dev báo (quyết định 51): ở ảnh trăng, hai nhãn "From above" và "We see" cuộn khỏi khung khi trang tự cuộn tới tờ giải thích; vẫn nhìn thấy hai tờ cảnh nhưng thiếu nhãn. Chấp nhận (kéo trang xuống thấy lại), nhưng nhãn là một phần của hiểu hình: góp ý 3.

### Bảng 12 tiêu chí
Tiêu chí 8 (vừa màn hình) nay **đạt** trên iPhone 16 ở cả 3 cảnh đoán đúng/sai ở mốc cuối; tiêu chí 7 (câu đoán không ảnh hưởng điểm) **đạt** đầy đủ, test B xanh; tiêu chí 10 (test xanh) **đạt**, trừ `test:audio` 17/20 có từ trước. Các tiêu chí còn lại giữ như vòng 2.

### Lỗi
Lỗi chặn: không. Lỗi: không.

### Góp ý không chặn (pm đưa sang việc sau)
1. (dev, designer) Ghi hợp đồng "lớp đầu là ảnh phủ cả khung, canh giữa = giấy của tờ; `wave_ring` bị cắt theo alpha ảnh này" vào hợp đồng `motion_scene` và vào spec của designer, vì app không biết toạ độ từng tờ; cảnh mới không theo quy ước sẽ mất mặt nạ mà không báo. Cân nhắc cho validate cảnh có `wave_ring` mà lớp đầu không phải ảnh phủ khung (cảnh báo).
2. (ios-dev) Thêm UI test đoán sai + Giảm chuyển động bật ở mốc cuối (kiểm tờ vẫn cuộn tới, không hoạt ảnh).
3. (designer, ios-dev) Nhãn trên cảnh trăng cuộn khỏi khung ở mốc đoán sai trên màn 844 pt. Cân nhắc: rút `explanation_wrong` của content-editor, hoặc ghim phần cảnh khi tờ giải thích dài, hoặc chấp nhận.
4. (ios-dev) Góp ý 3 vòng 2 còn mở: UI test vuốt đổi trang ở trang Học thường liền sau trang cảnh (kiểm cờ `including` trở lại `.all`).
5. (dev) `test:audio` 17/20 (tester) và 20/20 (dev) lệch theo máy; ghi phiên bản `opusenc` trong log. Có từ trước SK-188.
6. (ios-dev) Scheme `SKKit-Package` lỗi nội bộ Xcode (`DVTCoreDevice`, exit 134); `-only-testing:ScienceKidsTests/MotionSceneSessionTests` chạy 0 test (đúng là `LessonPlayerTests/...`); ghi vào hướng dẫn chạy test.

### Chưa kiểm
VoiceOver thật vuốt tăng/giảm trên thanh kéo; iPad (không có simulator iPad, chỉ test bố cục `ipadLayoutFits`); Android; `check-pack` chạy lại (dev báo exit 0); VOLUME_DOWN (tester không có công cụ `control`; ios-dev báo đã bấm ×20); khi Giảm chuyển động bật cùng đoán sai.


## Nghiệm thu (phiên chính thay pm, 21/12)

Tester qua 3 vòng: vòng 1 FAIL (kéo thanh lật trang, phụ đề bị cắt, thanh bắt vuốt dọc, số 0.4.0 viết cứng, VoiceOver), vòng 2 PASS có điều kiện (tờ giải thích đoán sai bị cắt, test B sai cách so), vòng 3 PASS. Số cuối: content-schema 240/240, content-cli 900/900, `swift test` 297/297, iPhone 16 UI 13/13 + `MotionSceneSessionTests` 16/16, gói phẳng `content/.build/pack` build lại 21/12, check-pack exit 0.

Việc còn lại không chặn chuyển sang [SK-189](SK-189-motion-scene-followups.md): quy ước mặt nạ `wave_ring` vào hợp đồng, UI test đoán sai + Giảm chuyển động, nhãn trăng bị cuộn khỏi khung khi tờ giải thích dài, UI test vuốt trang Học sau trang cảnh, `test:audio` lệch theo máy, ghi chú scheme `SKKit-Package`/`-only-testing`, kiểm tay VoiceOver và iPad, build `--split` trước phát hành. Playtest với trẻ thật: đề xuất ở `cho-duy.md` mục 5 (Duy sắp xếp).
