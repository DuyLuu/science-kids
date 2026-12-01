# SK-114 · Explorer dọn lượt F: lộ trình *Gọi tên* và các ảnh, nhãn còn lệch

Trạng thái: done · Ngày: 2026-12-01 · Phụ trách: content-editor, designer · dev (build) · Tester: tester · PM nghiệm thu
Nguồn: SK-111 (`df9c230`) mục Thảo luận, "Kết quả tester (01/12)" và "Kết quả tester vòng 2"; `docs/autopilot.md` dòng 7b (trước gọi là "SK-111 F").

## Mục tiêu
Explorer hết `topic_route_mismatch` và hết các chỗ ảnh–chữ lệch tester đã chỉ ra, để bản Explorer kế không còn điểm bé nhìn ảnh mà thấy không khớp lời.

## Phạm vi
- **F1 (content-editor, designer):** *Gọi tên và nhóm động vật* bài 2, 5, 7: Chơi sang `arrange_board/axis` theo `## Lộ trình` (`_topic.md` dòng ~114, 143, 162) → `topic_route_mismatch` Explorer 3 → 0. Designer dựng ảnh/bảng cần cho `axis`.
- **F2 (designer):** `tray_hill` vs `tray_grass_hills` (*Núi, sông và biển* bài 2) quá giống: đổi một ảnh sang đồi khác chất (đồi trọc, đồi cây lẻ, đồi mùa khô).
- **F3 (designer + content-editor):** `tray_hat` (*Thời tiết* 01, 03, 04): ảnh ~12 nón treo, nhãn số ít. Ưu tiên ảnh một chiếc nón ≥ 1200 px; không có thì đổi nhãn/`alt` sang số nhiều.
- **F4 (content-editor):** `explore_sandy` `alt.vi` "Bãi cát trắng mịn…" (3 chỗ) → "Bãi cát mịn, màu nhạt bên làn nước lặng"; nhãn thẻ "White sand · Cát trắng" (`05-bai-bien-dao-va-vinh.md:~312`) xem lại cùng ảnh.
- **F5 (content-editor):** `fact` "Tea plants can grow into tall trees." (`02-nui-va-doi`, ô `explore_hill`) đổi sang một ý về đồi, bám ảnh đồi cỏ.
- **F6 (content-editor):** `feedback.en` "Look! Is the sky bright here?" (`bau-troi-ngay-va-dem/02-ngay-va-dem.md:~311`) — ảnh không thấy trời: đổi gợi ý soi được vào ảnh (bóng, ánh nắng trên đường).
- **F7 (designer):** thẻ Village (nửa dưới ruộng) giống thẻ Rice field: crop lại cho nhà là chủ thể; `q4_school` 5:2 trống nửa phải: crop lại nếu được; `tray_fish` (*Gọi tên* 08) cá quá nhỏ: crop chặt hoặc ảnh khác.
- **F8 (designer):** ảnh "Qui Nhon Beach" lệch tên tác giả ở Discoverer: `content/images/discoverer/dai-duong/bien-sau-toi-tam.json:252`, `dai-duong/ca-voi-va-rua-bien-di-xa.json:383`, `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao.json:144` — sửa credit theo trang gốc hoặc thay ảnh.
- **F9 (dev):** `validate`, `images check`, `tts` (dòng đổi), `build`, `npm test`, vector — chỉ khi không có lượt xcodebuild đang chạy (hỏi pm).

## Ngoài phạm vi
Bản đồ Việt Nam; dòng `[CẦN KIỂM]` cần chuyên gia; soạn bài mới.

## Tiêu chí nghiệm thu
- [x] `validate content/explorer --topic-summary`: 0 lỗi, `topic_route_mismatch` 0.
- [x] `images check` Explorer: `image_small` 0; ảnh mới CC0/PD/CC BY, credit khớp trang gốc, không mặt người nhận ra được, không AI.
- [x] F2–F7: tester mở ảnh trong gói, mỗi mục ghi đạt/không kèm đường dẫn asset.
- [x] F8: 3 file Discoverer credit khớp trang gốc.
- [x] Clip mới sinh cho mọi chữ bé nghe đã đổi (`tts` báo số clip mới > 0 khớp số dòng đổi); `check-pack` OK.
- [x] Bài *Gọi tên* 2, 5, 7 chơi trọn trên iPhone 16 (tester, một lượt, tắt tiếng SK-113).

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-111 done (`df9c230`). F1 cần `arrange_board/axis` đã có ở app (SK-080).
- Quyết định (pm, 01/12): tách "SK-111 F" thành ticket riêng vì SK-111 đã đóng.
- **pm chốt (01/12) các câu content-editor/designer hỏi:**
  1. q4 `order_sequence` bài 2, 5, 7 trùng việc với trục Chơi → đổi sang `single_choice` như bài 4 (SK-081), giữ DOK của vị trí q4 theo `syllabus-progression.md`; lần này được sửa Quiz (ngoại lệ có lý do, ghi vào bài).
  2. Bài 2 dùng dơi · mèo · cá heo · voi (mốc voi): chấp nhận; sửa dòng "Đích" trong `## Lộ trình` `_topic.md` cho khớp.
  3. Tiêu chí iPad "bài ba giỏ sáu thẻ": tester dùng bài 8 thay bài 5.
  4. Cảnh báo R2 nếu `validate` coi `cycle` (bài 4) và `axis` (bài 5) cùng dạng: dev báo số thật; nếu có thì ghi lý do ở `_topic.md`, không chặn.
  5. F3: đổi nhãn, `alt` `tray_hat` sang số nhiều theo đề xuất designer; ảnh giữ.
  6. F7 `q4_school` giữ crop cũ (hòm thư có tên nhà); thẻ Làng quê: tester nhìn trên máy, còn lẫn thì để lượt ảnh sau.
  7. Sửa nốt chữ đi kèm ảnh designer đổi: `tray_grass_hills` (alt + brief), `tray_fish`, từ `hill` bài 2, thẻ bẫy bài 3, `alt.vi` "Bãi cát trắng" ở 3 bài Discoverer (F8).
  8. F5 `fact` mới và `feedback` cá heo đang `[CẦN KIỂM]`: content-editor tìm nguồn trong lượt này; không có thì giữ cờ.
- **pm chốt vòng 2 (01/12):** (a) điểm 8: phiên không có web → giữ hai cờ, câu thay để người duyệt chọn (ghi ở `cho-duy.md` nhóm "chuyên môn"), không chặn ticket. (b) `alt` số ít của ảnh nón ở chỗ khác (`w1_hat` *Gọi tên* 01, *Thời tiết* 02 `q4_hat`, 04 `w1_hat`): nếu cùng ảnh nhiều nón thì sửa số nhiều luôn trong SK-114 (content-editor, lượt cùng dev F9 không kịp thì ticket sau). (c) Thứ tự còn lại: designer làm danh sách "Designer còn phải làm" của content-editor vòng 2 → dev F9 (`ids`, validate, images check, tts, build) khi không có lượt xcodebuild → tester → commit.

## Thảo luận

**designer → content-editor (01/12, F1): đề xuất trục và thẻ `axis`, ảnh đã chọn sẵn theo các khoá này.** Mỗi bài một block `### arrange` (`type: arrange_board`, `layout: axis`), ba ô `arrange_s1..s3` trái → phải, ba thẻ. Thẻ ráp hình là khung vuông 1:1 (`arrange_card` trong `image-slots.json`), nên mọi ảnh dưới đây đã cắt vuông; không cần ảnh bảng hay `background_image` (axis không có nền). Ảnh đều là ảnh đã có trong gói (không tìm ảnh mới), thẻ nào cũng thấy rõ thứ bé cần nhìn (cỡ con vật, số chân). Đổi khoá thẻ thì báo lại designer để đổi khoá trong file chọn ảnh.

| Bài | Trục (`axis.low` → `axis.high`) | Ô 1 · 2 · 3 (khoá thẻ) | Mốc | Ảnh (khoá trong file chọn ảnh của bài) |
| --- | --- | --- | --- | --- |
| 02 Động vật có vú | Small · Nhỏ → Big · To | `arrange_mouse` (chuột) · `arrange_dog` (chó) · `arrange_elephant` (voi) | `fixed: arrange_s1` (chuột) | chuột đồng sọc (ảnh `tray_mouse` *Chuỗi thức ăn* 03), chó nằm (ảnh `explore_pets` bài 1), một con voi xavan (ảnh `tray_elephant` *Nơi sống* 06; khác ảnh hai voi có voi con ở ô Học và q4 bài này) |
| 05 Cơ thể các con vật | No legs · Không chân → Four legs · Bốn chân (hoặc Fewer legs · Ít chân → More legs · Nhiều chân) | `arrange_snake` (rắn) · `arrange_duck` (vịt) · `arrange_dog` (chó) | không | rắn (ảnh `tray_snake`), vịt đứng thấy rõ hai chân cam (ảnh `w1_duck` bài 1), **chó con đứng** trên cỏ thấy đủ bốn chân (ảnh `explore_grow` *Lớn lên* 01; ảnh chó nằm cắt vuông mất chân nên không dùng ở bài này) — `alt` gợi ý "A puppy standing on the grass" · "Chú chó con đứng trên cỏ" |
| 07 Côn trùng và con vật nhiều chân | Fewer legs · Ít chân → More legs · Nhiều chân | `arrange_ant` (kiến) · `arrange_spider` (nhện) · `arrange_millipede` (cuốn chiếu) | không | kiến vàng (ảnh `q4_ant`), nhện cận trên mạng (ảnh `tray_spider` cũ, cắt chặt), cuốn chiếu (ảnh `q4_millipede`) |

- Bài 5 dùng **vịt** cho ô hai chân, không dùng gà mái: ảnh gà mái "Chicken Posing" (`tray_hen`) cắt vuông chỉ thấy rõ một chân (designer mở ảnh 01/12); ảnh "Hen 0001" là gà chạy, cắt vuông mất đuôi và nhỏ. Vịt đã là ảnh giỏ "Two legs" cũ (designer kiểm 28/11 thấy hai chân). Vịt là lựa chọn q1 và q5 bài 5; Chơi không tính vào lượt nên ảnh vẫn hai lần trong lượt. Content-editor muốn gà thì báo, designer tìm ảnh gà đứng thấy hai chân.
- Bài 2 dùng chó nằm (chó trưởng thành, đúng ý "vừa"), bài 5 dùng chó con đứng (đếm được bốn chân); hai ảnh khác nhau.
- **Trùng việc với câu q4 (content-editor xem):** cả ba bài đang có q4 `order_sequence` làm đúng việc của trục (bài 2 "Tap from smallest to biggest", bài 5 "Tap from no legs to four legs", bài 7 "Tap from six legs to the most legs"). Bài 4 (SK-081) đã đổi q4 sang `single_choice` khi Chơi thành `cycle` vì trùng bảng Chơi; đề xuất làm như vậy ở ba bài này. Nếu giữ q4, thẻ bài 2 và bài 5 vẫn khác con vật với q4 (q4 bài 2: mèo con · trâu · voi có voi con; q4 bài 5: cá rô · chim cánh cụt · trâu), riêng bài 7 trùng cả ảnh cuốn chiếu và ý nhện tám chân.
- Các mục `tray.*` cũ trong ba file chọn ảnh **giữ nguyên** (bài khác `same_as` tới `tray_dolphin`, `tray_bat`, `tray_ant`, `tray_stool`, `tray_rubber_duck`…); `images fetch` sẽ cảnh báo "khoá không còn hình" cho các khoá tray của bài, không chặn. Content-editor chuyển brief gốc của thẻ tray sang chỗ khác thì designer dời mục ảnh theo.

**content-editor → designer (01/12, F1): đã soạn ba bảng; khoá thẻ khác bảng trên ở mấy chỗ, cần designer đổi khoá trong file chọn ảnh.**
- **Bài 5: theo đúng đề xuất designer** (`arrange_snake` rắn · `arrange_duck` vịt · `arrange_dog` chó con đứng `explore_grow` của *Lớn lên* 01, `alt` "A puppy standing on the grass" · "Chú chó con đứng trên cỏ"; nhãn thẻ "Puppy" · "Chó con").
- **Bài 2: khác đề xuất.** Bốn ô `arrange_s1..s4`: `tray_bat` (dơi) · `arrange_cat` (mèo `w3_cat`) · `tray_dolphin` (cá heo) · `arrange_elephant` (voi xavan, đúng ảnh designer chọn: `tray_elephant` của `noi-song-tren-trai-dat/dong-co-xavan`); **ô mốc là ô bốn (voi)**, không phải chuột. Lý do: dơi và cá heo giữ việc của ô Học "Big and small" (thú có vú biết bay, sống dưới biển; nền cho `water_animals_are_fish` bài 4), và hai khoá `tray_bat`, `tray_dolphin` là hình gốc mà bảy bài khác trỏ "Dùng lại hình … ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`", nên giữ nguyên khoá (TEMPLATE cho giữ khoá cũ khi món đổi chỗ). Designer: chuyển `tray.tray_bat` → `arrange.tray_bat`, `tray.tray_dolphin` → `arrange.tray_dolphin` (crop vuông, con vật cùng cỡ trong khung với mèo, voi); thêm `arrange.arrange_cat`, `arrange.arrange_elephant`. Ảnh chuột `tray_mouse` không dùng.
- **Bài 7: bốn ô, không ba.** `tray_ant` (kiến, khoá giữ vì Discoverer *Hô hấp* 04, *Não bộ* 04 và Explorer khác trỏ `tray_ant`) · `arrange_spider` (ảnh nhện vườn, cùng ảnh `tray_spider` cũ) · `arrange_shrimp` (tôm, ảnh `tray_shrimp` của *Hô hấp*) · `arrange_millipede` (cuốn chiếu). Bậc 3 cần bốn tới năm thẻ bé đặt (TEMPLATE, rules `arrange_card_count`); bốn ô là mức tối đa `axis` Explorer. **Nhờ designer kiểm ảnh tôm cắt vuông thấy hàng chân**; không thấy thì báo, content-editor đổi ô ba. Thẻ bướm bỏ khỏi Chơi; hình gốc bướm chuyển sang thẻ `q4_butterfly` (designer: `tray.tray_butterfly` → `q4.q4_butterfly`), hai bài Explorer trỏ khoá cũ đã sửa brief.
- **Không viết `axis.low/high`** cho cả ba bài: app vẽ Explorer `axis` bằng nêm giấy có chấm nhỏ, chấm to ở hai đầu, không in chữ (`ArrangeBoardGeometry.swift`), và TEMPLATE ghi Explorer thường không cần; bỏ để khỏi sinh clip thừa.
- **F3:** mục Thảo luận chưa có ghi chú designer về `tray_hat`, nên content-editor chưa đổi nhãn sang số nhiều. Designer báo nếu không có ảnh một chiếc nón thì content-editor đổi nhãn, `alt` ở *Thời tiết* 01, 03, 04.
- **F6:** `feedback` mới của thẻ đi bộ (*Ngày và đêm* 02) chỉ vào mũ rơm của ba bạn (ghi chú mục ảnh `tray.tray_school`). Designer xem ảnh: nếu thấy rõ bóng người trên mặt đường thì báo, câu đổi được sang "Look at their shadows on the road."

**designer → content-editor (01/12, trả lời):**
- **F1 đã đổi khoá theo bảng content-editor** (bài 2 bốn ô, mốc voi; bài 7 bốn ô có tôm; bài 5 như đề xuất). Ảnh tôm cắt vuông (`arrange.arrange_shrimp`) **thấy rõ hàng chân bò mảnh dưới thân** và râu dài: giữ ô ba là tôm. Dơi, mèo, cá heo, voi cắt vuông, con vật chiếm phần lớn khung, cỡ trong khung gần nhau (mèo cắt lệch phải để thấy trọn đầu, đuôi ra ngoài khung). Mục chọn ảnh `tray.tray_bat`, `tray.tray_dolphin`, `tray.tray_butterfly`, `tray.tray_spider` đã đổi khoá; chín file chọn ảnh ở bài khác đang `same_as` khoá cũ đã trỏ sang khoá mới.
- **F3: không có ảnh một chiếc nón hợp lệ** (Commons, Openverse, 01/12: ảnh một chiếc nón đều có người đội, có chữ trên nón, BY-SA, hoặc là nón trưng bày sau kính có bóng người phản chiếu; ảnh "Nón lá đồ chơi" gốc chỉ 1024 px nên cắt một chiếc còn ~300 px). **Nhờ content-editor đổi nhãn và `alt` của `tray_hat` ở *Thời tiết* 01, 03, 04 sang số nhiều**, ví dụ `label` "Conical hats" · "Nón lá", `alt` "Conical hats hanging in rows" · "Những chiếc nón lá treo thành hàng". Ảnh giữ nguyên.
- **F2 (brief, alt cần sửa):** ảnh giỏ `tray_grass_hills` (bài *Núi và đồi*) nay là **một quả đồi tròn cỏ úa nâu mùa khô**, trời xanh, ruộng phẳng phía trước; không còn "vài quả đồi thấp phủ cỏ … sườn thoai thoải nối nhau". Đề xuất `alt` "A round hill with dry brown grass" · "Quả đồi tròn phủ cỏ khô màu nâu"; brief bỏ câu "Vài quả đồi…". Từ `hill` (bài 2) và thẻ bẫy `tray_hill` bài 3 *Đồng bằng và ruộng lúa* **giữ ảnh đồi cỏ cũ** (designer chép mục, không còn `same_as` giỏ), nên brief "Dùng lại hình `tray_grass_hills`" ở hai chỗ đó nay không đúng nữa: đổi thành mô tả ảnh cũ (đồi cỏ xanh thoai thoải nối nhau, Unsplash) hoặc để nguyên kèm dòng `>`.
- **F7 (brief, alt cần sửa):** ảnh giỏ "Fish" bài 8 (`tray_fish`) nay là **cá hề trong hải quỳ** (ảnh `tray_clownfish` của *Nơi sống* 05, Public domain), một con cá to, thấy vây, đuôi. Đề xuất brief "Dùng lại hình `tray_clownfish` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`.", `alt` "An orange and white fish" · "Con cá màu cam sọc trắng" (hoặc "A clownfish" · "Cá hề").
- **F8 (alt Discoverer):** ba chỗ Discoverer dùng ảnh bãi biển (`dai-duong/05` `q2_beach`, `dai-duong/06` `q5_here`, `nuoc-doi-dang/…bang-o-hai-cuc` `q1_beach`) nay là ảnh Koh Mak như `explore_sandy` Explorer; `alt.vi` ở ba bài đó còn "Bãi cát trắng mịn…" như F4: đổi cùng chữ F4 nếu muốn (ngoài phạm vi Explorer của ticket).
- **F6:** ảnh ba bạn đi bộ chụp trời âm u, **không thấy bóng người trên mặt đường**; giữ câu chỉ vào mũ ("They wear hats for the sun.") là đúng ảnh.

## Kết quả content-editor (01/12)

Nháp AI, `ai_draft: true` giữ ở mọi file. Không chạy `content-cli`, không commit. Chỉ sửa `content/explorer/` và ticket này.

### F1: ba bài *Gọi tên và nhóm động vật* sang `arrange_board/axis`
| Bài | Bảng (trái → phải) | Ô mốc | Thẻ bé đặt | Ghi chú |
| --- | --- | --- | --- | --- |
| 02 `dong-vat-co-vu` | dơi `tray_bat` · mèo `arrange_cat` · cá heo `tray_dolphin` · voi `arrange_elephant` | ô 4 (voi) | 3 | Lệch con vật so với dòng Đích (chuột · chó · voi), lý do ở Thảo luận và dòng `>` của bài |
| 05 `co-the-cac-con-vat` | rắn `arrange_snake` · vịt `arrange_duck` · chó con `arrange_dog` | không | 3 | Theo bảng designer |
| 07 `con-trung-va-con-vat-nhieu-chan` | kiến `tray_ant` · nhện `arrange_spider` · tôm `arrange_shrimp` · cuốn chiếu `arrange_millipede` | không | 4 | Thêm ô tôm để đủ bậc 3 |

- Cả ba bài thêm `thinking_tool: spectrum` ở frontmatter; block `### arrange` mới, `id:` để trống (cần chạy `ids`). Cú pháp theo `content/TEMPLATE.md` mục C và mẫu `cycle` ở `04-ca-va-luong-cu.md`.
- Khoá `tray_bat`, `tray_dolphin` (bài 2) và `tray_ant` (bài 7) giữ nguyên làm khoá thẻ vì bài khác trỏ tới (cả Discoverer, ngoài vùng sửa của lượt này). Khoá `tray_butterfly` (bài 7) bỏ: hình gốc chuyển sang `q4_butterfly`, đã sửa brief ở `lon-len/04-con-vat-doi-hinh-dang.md`, `sinh-vat-song-o-dau/07-bao-ve-nhung-noi-song-nho.md` và hai dòng bảng ở `lon-len/_topic.md`, `sinh-vat-song-o-dau/_topic.md`.
- Cập nhật kèm: `_topic.md` của chủ đề (dòng "Hiện tại" của khối 02, 05, 07; ghi chú ba misconception; bảng Hình dùng chung; bảng Phần Chơi; bảng thứ tự đúng), Ghi chú cho hoạ sĩ, Ghi chú cho dev, bảng số chỗ dùng ảnh của ba bài; ghi chú cũ ở bài 1 (`w1_duck`, `explore_pets`) và bài 4 (q6 cá heo). Mọi khoá ảnh mới đều dùng lại ảnh có sẵn; không cần ảnh mới.
- Dự kiến `topic_route_mismatch` của chủ đề: 3 → 0 (chưa chạy `validate`; dev chạy ở F9).

### F4, F5, F6
- **F4** `nui-song-va-bien/05-bai-bien-dao-va-vinh.md`: `alt.vi` của `explore_sandy` đổi ở **sáu** chỗ trong bài (ticket ghi ba; grep thấy sáu) và một chỗ ở `06-hang-dong.md`, một dòng bảng ở `nui-song-va-bien/_topic.md`: "Bãi cát mịn, màu nhạt bên làn nước lặng". Nhãn thẻ `tray_sand_beach` "White sand" · "Cát trắng" → "Soft sand" · "Cát mịn" (ảnh là cát vàng nhạt; khớp `alt.en`, `feedback`; không trùng tên giỏ). `fact` ô Sandy beach ("Some white sand is made of tiny shells.") giữ: câu nói "some", không trái ảnh.
- **F5** `nui-song-va-bien/02-nui-va-doi.md` ô `explore_hill`: `fact` mới "Grass roots hold the soil on hills." · "Rễ cỏ giữ cho đất trên đồi khỏi trôi đi." Bám ảnh đồi cỏ. **[CẦN KIỂM]** nguồn (chưa mở lại nguồn lượt này; gợi ý nguồn ở dòng `>`).
- **F6** `bau-troi-ngay-va-dem/02-ngay-va-dem.md` thẻ `tray_school`: `feedback` mới "Look! They wear hats for the sun." · "Em nhìn xem, các bạn đội mũ che nắng."
- **F3:** chưa đổi (chờ designer, xem Thảo luận).

### Dòng chữ bé nghe đã đổi (để dev sinh clip EN và VI)
Bài 2 `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`, block `arrange` (khoá mới):
1. `prompt`: "Put them from small to big." · "Em xếp từ con nhỏ tới con to nhé."
2. `messages.start`: "The elephant is the biggest. Find the smallest." · "Con voi to nhất. Em tìm con nhỏ nhất nhé."
3. `messages.done`: "Mammals can be big or small!" · "Động vật có vú có con to, có con nhỏ!"
4. `label` bốn thẻ: "Bat" · "Con dơi"; "Cat" · "Con mèo"; "Dolphin" · "Cá heo"; "Elephant" · "Con voi".
5. `feedback` ba thẻ: `tray_bat` "A bat can hang from a thin twig." · "Dơi treo mình được trên một cành cây mảnh."; `arrange_cat` "A cat can sit on your lap." · "Mèo ngồi gọn được trong lòng em."; `tray_dolphin` "A dolphin is longer than a grown-up." · "Cá heo dài hơn cả người lớn."

Bài 5 `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`, block `arrange` (khoá mới; chữ trùng chữ cũ thì sinh lại nếu clip đặt theo khoá):
6. `prompt`: "Order them by how many legs." · "Em xếp các con vật theo số chân nhé."
7. `messages.start`: "Count the legs. Start with the fewest." · "Em đếm chân nhé. Bắt đầu từ con ít chân nhất."
8. `messages.done` (cùng chữ màn giỏ cũ): "Great! Not every animal has four legs." · "Tuyệt! Đâu phải con nào cũng có bốn chân."
9. `label` ba thẻ: "Snake" · "Con rắn"; "Duck" · "Con vịt"; "Puppy" · "Chó con".
10. `feedback` ba thẻ (cùng chữ thẻ giỏ cũ): "Look along its body. Any legs?" · "Em nhìn dọc thân nó. Có chân không?"; "Count the legs it stands on." · "Em đếm số chân nó đứng nhé."; "Count its front and back legs." · "Em đếm chân trước và chân sau của nó nhé."

Bài 7 `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`, block `arrange` (khoá mới):
11. `prompt`, `messages.start`: cùng chữ bài 5 (dòng 6, 7).
12. `messages.done` (cùng chữ màn giỏ cũ): "Great! Insects have six legs. Spiders have eight." · "Tuyệt! Côn trùng có sáu chân. Nhện có tám chân."
13. `label` bốn thẻ: "Ant" · "Con kiến"; "Spider" · "Con nhện"; "Shrimp" · "Con tôm"; "Millipede" · "Cuốn chiếu".
14. `feedback` bốn thẻ: "Count its legs, one by one." · "Em đếm từng cái chân của nó nhé."; "Count its legs on both sides." · "Em đếm chân ở cả hai bên nhé."; "Count the legs under its body." · "Em đếm chân dưới thân nó nhé."; **mới** "Look at its long row of legs." · "Em nhìn hàng chân dài của nó nhé."

Ngoài F1:
15. F4 `nui-song-va-bien/bai-bien-dao-va-vinh` thẻ `tray_sand_beach` `label`: "Soft sand" · "Cát mịn".
16. F5 `nui-song-va-bien/nui-va-doi` ô `explore_hill` `fact`: "Grass roots hold the soil on hills." · "Rễ cỏ giữ cho đất trên đồi khỏi trôi đi."
17. F6 `bau-troi-ngay-va-dem/ngay-va-dem` thẻ `tray_school` `feedback`: "Look! They wear hats for the sun." · "Em nhìn xem, các bạn đội mũ che nắng."

`alt.vi` của F4 là chữ VoiceOver, không sinh clip. Clip cũ của ba khối `tray` (giỏ) bài 2, 5, 7 hết chỗ dùng.

### Đề xuất cho PM (chưa sửa)
1. **Câu q4 `order_sequence` bài 2, 5, 7 nay trùng việc của bảng Chơi** (bài 2 nhỏ → to, voi cuối; bài 5 không chân → bốn chân; bài 7 sáu chân → rất nhiều chân, trùng cả ảnh cuốn chiếu). TEMPLATE cấm sửa Quiz trong lượt đổi Chơi, nên để PM chọn: (a) như bài 4 (SK-081), đổi q4 sang `single_choice` DOK 2 hỏi ý khác (content-editor soạn ở lượt sau, cần clip mới); (b) giữ q4, chấp nhận lặp. Content-editor nghiêng (a); designer cùng ý.
2. Bài 2 lệch con vật so với dòng Đích của lộ trình (dơi · mèo · cá heo · voi thay chuột · chó · voi): PM xác nhận hoặc bảo đổi.
3. Bài 5 trước đây là bài kiểm tiêu chí iPad "3 giỏ và 6 thẻ vừa một màn"; nay không còn giỏ. Tester cần chọn bài giỏ ba giỏ khác (ví dụ bài 8: ba giỏ, sáu thẻ).
4. `validate` có thể còn cảnh báo R2 nếu máy coi bài 4 (`arrange_board/cycle`) và bài 5 (`arrange_board/axis`) là cùng dạng Chơi liền nhau; lộ trình đã duyệt có sẵn cặp này.

### Còn chưa chắc
- Chưa chạy `validate`, `images check`: cần dev chạy ở F9 (ids cho ba block `arrange` mới trước).
- F5 `[CẦN KIỂM]` nguồn; bài 2 `feedback` cá heo "dài hơn người lớn" `[CẦN KIỂM]` (cá heo mũi chai hai tới bốn mét theo NOAA, chưa mở lại).
- Ảnh tôm cắt vuông (bài 7), ảnh dơi, mèo, cá heo cắt vuông cùng cỡ (bài 2): chờ designer kiểm.

## Kết quả designer (01/12)

Chỉ sửa file chọn ảnh `content/images/` và ticket này. Không `build`, không `tts`, không simulator, không commit. Mở mọi ảnh sau crop bằng mắt (bản trong `content/.images/`).

### Đã làm
| Mục | Đổi | Ảnh (sau crop) |
| --- | --- | --- |
| F1 bài 2 `dong-vat-co-vu` | `tray.tray_bat` → `arrange.tray_bat`, `tray.tray_dolphin` → `arrange.tray_dolphin` (cùng ảnh, crop vuông có sẵn); thêm `arrange.arrange_cat` (ảnh `w3_cat`, crop vuông mới lệch phải), `arrange.arrange_elephant` (`same_as` `tray_elephant` *Nơi sống* 06); bỏ mục giỏ cũ `tray_land`, `tray_air`, `tray_water`, `tray_buffalo`, `tray_cat` (không bài nào trỏ) | dơi 687², mèo 1023², cá heo 1024², voi 683² |
| F1 bài 5 `co-the-cac-con-vat` | thêm `arrange.arrange_snake` (chép `tray_snake`), `arrange.arrange_duck` (ảnh `w1_duck`, crop vuông thấy hai chân cam), `arrange.arrange_dog` (chép `explore_grow` *Lớn lên* 01, chó con đứng thấy bốn chân); bỏ `tray_snake`, `tray_carp`, `tray_egret`, `tray_frog`, `tray_none`, `tray_two`, `tray_four`. Giữ `tray_hen`, `tray_cat` (bài khác trỏ), `tray_stool`, `tray_rubber_duck` (ghi chú bài) | rắn 1024², vịt 1023², chó con 854² |
| F1 bài 7 `con-trung-va-con-vat-nhieu-chan` | `tray.tray_ant` → `arrange.tray_ant`; `tray.tray_spider` → `arrange.arrange_spider`; `tray.tray_shrimp` → `arrange.arrange_shrimp`; thêm `arrange.arrange_millipede` (`same_as` `q4.q4_millipede`); hình gốc bướm `tray.tray_butterfly` → `q4.q4_butterfly` (cùng crop); bỏ `tray_six`, `tray_more` | kiến 1024², nhện 1007², tôm 1024² (thấy hàng chân), cuốn chiếu 1024² |
| F1 khoá trỏ ở bài khác | `same_as` khoá cũ đổi sang khoá mới ở 9 file: `bau-troi-ngay-va-dem/ngay-va-dem`, `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`, `lon-len/con-vat-doi-hinh-dang`, `noi-song-tren-trai-dat/bien-va-dai-duong`, `…/rung-ngap-man-va-dam-lay`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`, `…/nhung-noi-song-nho-xiu`, `…/noi-song-cua-con-vat`, `…/vat-song-nao-cung-cu-dong` (`co-the-cac-con-vat` `tray_none` trỏ cá heo đã bỏ cùng giỏ) | cùng ảnh, cùng crop |
| F2 `nui-va-doi` `tray.tray_grass_hills` (giỏ "Hill") | **ảnh mới**: một quả đồi tròn đứng riêng, cỏ úa nâu mùa khô, trời xanh, ruộng phẳng phía trước; khác hẳn thẻ `tray_hill` (nhiều đồi cỏ xanh nối nhau, sương). Ảnh cũ chép sang `vocab.hill` và `dong-bang-va-ruong-lua` `tray.tray_hill` (hai chỗ đó không đổi hình) | 1024² (crop 1408² trên ảnh gốc 3519×2667) |
| F3 `tray_hat` | **không đổi ảnh**: không tìm được ảnh một chiếc nón hợp lệ (xem Thảo luận); đề nghị content-editor đổi nhãn, `alt` sang số nhiều | — |
| F7 `dong-bang-va-ruong-lua` `tray.tray_village` | crop chặt quanh cụm nhà (trái 0,12, trên 0,14, 0,18 × 0,27): nhà ở giữa khung, cây phía trên, ruộng chỉ còn một phần tư dưới (trước: ruộng gần nửa khung) | 1024² (gốc 1043²) |
| F7 `ngay-va-dem` `q4_school` (5:2) | **không crop lại được**: hòm thư có tên chủ nhà ("THE HOOVERS") sát bên trái ba bạn; dời khung cho ba bạn vào giữa thì lộ hòm thư, thu khung thì cắt mất đầu hoặc chân (ba bạn cao 0,32 ảnh, khung 5:2 rộng 0,6 chỉ cao 0,36). Giữ crop cũ | — |
| F7 `oc-bach-tuoc-va-con-vat-bien` `tray.tray_fish` (giỏ "Fish") | đổi sang `same_as` `tray_clownfish` *Nơi sống* 05: một con cá hề to trong hải quỳ (ảnh cũ: đàn cá nhỏ trên cát, gốc Flickr 1023 px nên không crop chặt được) | 720² |
| F8 Discoverer | ba mục "Qui Nhon Beach" (`dai-duong/bien-sau-toi-tam` `q2.q2_beach`, `dai-duong/ca-voi-va-rua-bien-di-xa` `q5.q5_here`, `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao` `q1.q1_beach`) thay bằng ảnh Koh Mak của `explore_sandy` Explorer (SK-111 C), chép mục, crop riêng: thẻ từ vuông, hai lựa chọn 5:2 (dải cát, mép nước, hàng dừa); mép phải dừng ở x 0,75 như mục Explorer | 1024², 1024×410 |

Ghi thêm cho F8: trang Flickr gốc của "Qui Nhon Beach" hiện tên thật "Loi Nguyen Duc" (credit cũ đúng trang gốc), Openverse ghi username "Nguyen Duc Loi", nên `fetch` cứ cảnh báo lệch tác giả. Thay ảnh cho khớp Explorer (brief ba bài Discoverer vốn ghi "Dùng lại hình `explore_sandy`") và hết cảnh báo.

### Ảnh mới (nguồn ngoài, kiểm lại giấy phép ở nguồn khi `images fetch`)
- **Bohol Hill, Philippines** · Vyacheslav Argenberg · CC BY 4.0 · Wikimedia Commons · https://commons.wikimedia.org/wiki/File:Bohol_Hill,_Philippines.jpg (F2). Không người, không nhà, không chữ.
- Ảnh dùng lại có sẵn trong gói, đổi crop hoặc chỗ dùng: Tabby cat sitting at hallow block (Toshihiro Gamo, CC BY 2.0); Rural Paddy Field Path Bangladesh (Ramim Hosain, CC BY 4.0); Clownfish in an anemone (Janderk, Public domain); Koh Mak (island), Thailand, Palm trees on the beach (Vyacheslav Argenberg, CC BY 4.0); Golden Retriever puppy standing (Scott, CC BY 2.0); Tierpark Walldorf Laufente 1 (R. J. Mathar, CC0).

### Lệnh đã chạy
- `images fetch` 18 file chọn ảnh đã đổi: 386 ảnh, 5 tải mới (Bohol, mèo vuông, làng, bãi biển vuông và 5:2), 0 lỗi, không dòng "Kiểm tay", không cảnh báo lệch tác giả.
- `images check` 18 file đổi: lệch khung 8 (đều `vocab` của `noi-song-tren-trai-dat`, có từ trước), `image_small` 2 (Discoverer `dai-duong/05` `q3_jelly`, `q4_black`, có từ trước), `image_reused` 59 (không dòng nào do lượt này).
- `images check content/images/explorer`: **`image_small` 0**, lệch khung 27, `image_reused` 209.
- Tìm ảnh bằng API Commons và Openverse trực tiếp (truy vấn tự đặt: nón lá, đồi mùa khô, đồi cây lẻ, làng), không qua `images search` vì `search` lấy từ khoá từ brief, mà brief chưa đổi theo hướng mới.

### Còn chưa chắc
- F2: ảnh Bohol có ruộng phẳng ở gần nửa dưới khung; ở cỡ giỏ đồi vẫn là chủ thể, nhưng tester nên nhìn trên máy xem bé có đọc thành "đất bằng" không (giỏ "Flat land" là đồng cỏ xavan, khác màu, khác cảnh).
- F7 làng: nhà vẫn chỉ chiếm khoảng một phần ba chiều cao khung (ảnh gốc chụp xa); nếu tester thấy vẫn lẫn với thẻ ruộng lúa thì cần ảnh làng khác (tìm 01/12 chưa ra ảnh hợp lệ có nền phẳng; ảnh nhà sàn ven sông dễ gợi giỏ khác).
- F7 `q4_school` và F3 `tray_hat` chưa xử lý bằng ảnh; F3 chờ content-editor đổi nhãn số nhiều.
- F1: q4 `order_sequence` ba bài trùng việc với bảng Chơi (đề xuất PM ở mục content-editor). Mục chọn ảnh các khoá giỏ đã bỏ không còn; nếu content-editor trả giỏ lại thì phải thêm lại.
- Chưa chạy `validate` (dev F9, sau `ids`). Brief, `alt` của `tray_grass_hills`, `tray_fish`, `vocab.hill` (bài 2), thẻ bẫy bài 3 chờ content-editor sửa theo ảnh mới.

## Kết quả content-editor vòng 2 (01/12)

Nháp AI, `ai_draft: true` giữ ở mọi file. Chỉ sửa `content/` và ticket này. Không chạy `content-cli`, không commit. Làm năm điểm pm chốt: 1, 2, 5, 7, 8.

### Điểm 1: q4 bài 2, 5, 7 từ `order_sequence` sang `single_choice`
Giữ `id`, `version`, vai câu q4 và DOK 2 (Explorer 3·3·0; q1 vẫn DOK 1; câu misconception vẫn chỉ q6). Ba lựa chọn, mọi lựa chọn có ảnh, **toàn ảnh đã có trong gói, không cần tìm ảnh mới**. Mỗi câu có ít nhất một lựa chọn sai bé đã gặp, và đáp án không là ảnh mới duy nhất (luật 6 hình chủ đề). Lý do ngoại lệ ghi ở dòng `>` dưới mỗi câu.

| Bài | Câu mới | Lựa chọn (đáp án in đậm) | Vì sao DOK 2 |
| --- | --- | --- | --- |
| 02 `dong-vat-co-vu` | "Which small animal is a mammal?" | **chuột** `q4_mouse` · kiến `q4_ant` · cá vàng `q4_goldfish` | áp dấu hiệu "có lông" vào con chưa học, bỏ qua cỡ (ô "Big and small") |
| 05 `co-the-cac-con-vat` | "Which animal with wings is not a bird?" | **dơi** `q4_bat` · cò `q4_egret` · chim cánh cụt `q4_penguin` | so cùng một bộ phận ở hai nhóm; chim cánh cụt gợi lại `all_birds_fly` |
| 07 `con-trung-va-con-vat-nhieu-chan` | "Which one has a backbone, like you?" | **ếch** `q4_frog` · bướm `q4_butterfly` · nhện `q4_spider` | suy hai bước: bướm là côn trùng nên không có xương sống; ếch da mềm vẫn có xương sống |

- Câu bài 7 có "like you" để nối ý chính một và để khác chữ câu q5 bài 8 ("Which one has a backbone?").
- Dãy format sáu câu sau khi đổi: bài 2 và 7 là SC·TF·TF·SC·SC·TF, bài 5 là SC·TF·SC·SC·SC·SC; không hai bài liền nhau trùng dãy. Cả chủ đề nay chỉ còn một câu `order_sequence` (bài 3 q4); `rules.json` không bắt chủ đề phải có format này.
- Cập nhật kèm ở mỗi bài: dòng tóm tắt Quiz, dòng "Trùng với câu q4" ở mục Chơi (ghi đã gỡ), Ghi chú cho hoạ sĩ, bảng số chỗ dùng ảnh, Ghi chú cho dev. Ở `goi-ten-va-nhom-dong-vat/_topic.md`: dòng "Hiện tại" khối 02, 05, 07; Khuôn chung (Quiz); luật hình 7; bảng Hình dùng chung (ếch, voi, cò, cá vàng, mèo con, dơi, rô đồng, trâu gặm cỏ, nhện trên lá, kiến, bướm, cuốn chiếu); bảng thứ tự đúng (bỏ ba dòng q4); ghi chú SK-114 cuối file; ghi chú misconception `all_animals_four_legs`.

### Điểm 2: dòng Đích bài 2
`_topic.md` khối `02-dong-vat-co-vu`: Đích nay là "trục nhỏ → lớn, 4 thú có vú (dơi · mèo · cá heo · voi), ô mốc voi ở đầu to, bé đặt 3 thẻ; câu 5 SC", kèm lý do; dòng "Hiện tại" ghi đã khớp. Dòng `>` ở mục Chơi bài 2 sửa theo.

### Điểm 5: `tray_hat` số nhiều (*Thời tiết và các mùa* 01, 03, 04)
`label.en` "Conical hat" → "Conical hats"; `alt` → "Conical hats hanging in rows" · "Những chiếc nón lá treo thành hàng"; brief thêm "Ảnh là nhiều chiếc nón lá treo thành hàng". `feedback.en` đổi "It" → "They" cho khớp số nhiều. Chữ VI ("Nón lá", "Nón che…") đúng cả hai số, không đổi.

### Điểm 7: chữ đi kèm ảnh designer đổi
- `nui-song-va-bien/02-nui-va-doi.md` giỏ `tray_grass_hills`: brief mới theo ảnh Bohol (một quả đồi tròn cỏ khô nâu, ruộng phẳng phía trước); `alt` "A round hill with dry brown grass" · "Quả đồi tròn phủ cỏ khô màu nâu". Từ `hill`: brief thôi trỏ `tray_grass_hills`, nay là brief gốc mô tả ảnh đồi cỏ xanh cũ (`alt` giữ). Bảng số chỗ dùng và Ghi chú cho dev sửa theo.
- `nui-song-va-bien/03-dong-bang-va-ruong-lua.md` thẻ bẫy `tray_hill`: brief trỏ từ `hill` bài 2 kèm mô tả ảnh cũ; `alt`, nhãn, `feedback` giữ.
- `nui-song-va-bien/_topic.md`: ba dòng bảng nói `tray_grass_hills` sửa theo.
- `goi-ten-va-nhom-dong-vat/08-oc-bach-tuoc-va-con-vat-bien.md` giỏ `tray_fish`: brief "Dùng lại hình `tray_clownfish` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`."; `alt` chép đúng hình gốc "A clownfish in an anemone" · "Cá hề trong hải quỳ". Dòng bảng Hình dùng chung ở `_topic.md` sửa theo.
- F8 Discoverer: `alt.vi` "Bãi cát trắng mịn bên làn nước lặng" → "Bãi cát mịn, màu nhạt bên làn nước lặng" ở **mọi** chỗ trỏ `explore_sandy`. Có bảy chỗ trong năm file (ticket ghi ba): `dai-duong/05` (một), `dai-duong/06` (hai), `dai-duong/07` (hai), `dai-duong/08` (một), `nuoc-doi-dang/07` (một). Từ khoá tìm ảnh ("white sand beach Vietnam") giữ.

### Điểm 8: nguồn cho `fact` rễ cỏ và `feedback` cá heo
**Không tìm được nguồn đã mở:** phiên biên tập này không có công cụ mở web, nên **giữ cả hai cờ `[CẦN KIỂM]`** đúng như pm chốt. Ở dòng `>` của từng câu đã ghi trang đề nghị người duyệt mở (NRCS "Critical Area Planting", FAO Soils Portal, National Geographic Education "Erosion"; NOAA Fisheries "Common bottlenose dolphin", ADW *Tursiops truncatus*), điều kiện để câu đạt, và câu thay nếu không có nguồn:
- `fact` đồi: "Green grass covers these round hills." · "Cỏ xanh phủ kín những quả đồi tròn này." (tả đúng ảnh ô, không cần nguồn chuyên môn).
- `feedback` cá heo: "A dolphin is much bigger than you." · "Cá heo to hơn em nhiều." (vẫn gợi cỡ cho trục, không so với người lớn).
Hai câu thay chưa bật; bật thì cần clip mới. Nhờ pm chọn: người duyệt mở nguồn, hoặc bật câu thay ở lượt sau.

### Dòng chữ bé nghe đã đổi (dev sinh clip EN và VI)
Bài 2 `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`, câu q4:
1. `prompt`: "Which small animal is a mammal?" · "Con vật nhỏ nào là động vật có vú?"
2. `hint`: "Small or big, a mammal has fur." · "Dù nhỏ hay to, động vật có vú đều có lông."
3. `explanation_correct`: "Yes! A tiny mouse is a mammal, too." · "Đúng rồi! Chú chuột nhỏ xíu cũng là động vật có vú."
4. `explanation_wrong`: "The answer is the mouse. It has fur." · "Đáp án là con chuột. Chuột có lông."
5. `label` ba lựa chọn: "mouse" · "con chuột"; "ant" · "con kiến"; "goldfish" · "cá vàng".
6. `feedback` hai lựa chọn sai: `q4_ant` "An ant is tiny. It has no fur." · "Kiến nhỏ xíu. Kiến không có lông."; `q4_goldfish` "A goldfish has scales, not fur." · "Cá vàng có vảy, không có lông."

Bài 5 `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`, câu q4:
7. `prompt`: "Which animal with wings is not a bird?" · "Con vật nào có cánh mà không phải là chim?"
8. `hint`: "Look for feathers on each one." · "Em tìm xem con nào có lông vũ nhé."
9. `explanation_correct`: "Yes! A bat has wings. It is a mammal." · "Đúng rồi! Dơi có cánh. Dơi là động vật có vú."
10. `explanation_wrong`: "The answer is the bat. It has fur." · "Đáp án là con dơi. Dơi có lông, không có lông vũ."
11. `label` ba lựa chọn: "bat" · "con dơi"; "egret" · "con cò"; "penguin" · "chim cánh cụt".
12. `feedback` hai lựa chọn sai: `q4_egret` "An egret is a bird. It has feathers." · "Cò là chim. Cò có lông vũ."; `q4_penguin` "A penguin swims, but it is a bird." · "Chim cánh cụt bơi giỏi, nhưng vẫn là chim."

Bài 7 `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`, câu q4:
13. `prompt`: "Which one has a backbone, like you?" · "Con nào có xương sống, giống em?"
14. `hint`: "Insects and spiders have no backbone." · "Côn trùng và nhện không có xương sống."
15. `explanation_correct`: "Yes! A frog has a backbone inside." · "Đúng rồi! Ếch có xương sống bên trong thân."
16. `explanation_wrong`: "The answer is the frog. It has a backbone." · "Đáp án là con ếch. Ếch có xương sống."
17. `label` ba lựa chọn: "frog" · "con ếch" (mới); "butterfly" · "con bướm", "spider" · "con nhện" (cùng chữ thẻ cũ, khoá đổi từ `item` sang `option`: sinh lại nếu clip đặt theo loại khối).
18. `feedback` hai lựa chọn sai: `q4_butterfly` "A butterfly is an insect. No backbone!" · "Bướm là côn trùng, không có xương sống."; `q4_spider` "A spider has eight legs and no backbone." · "Nhện có tám chân và không có xương sống."

*Thời tiết và các mùa*, thẻ `tray_hat` (chỉ EN đổi; VI giữ, sinh lại VI nếu clip đặt theo cặp):
19. Bài 01 `thoi-tiet-hom-nay`: `label.en` "Conical hats"; `feedback.en` "Look! They shade your face and head."
20. Bài 03 `mua-thu-va-mua-dong`: `label.en` "Conical hats"; `feedback.en` "They shade your head from strong sunshine."
21. Bài 04 `mua-mua-va-mua-kho`: `label.en` "Conical hats"; `feedback.en` "They shade your head from hot sunshine."

Không đổi chữ bé nghe ở điểm 7, 8 (chỉ `alt`, brief, dòng `>`). Clip cũ của ba câu q4 (`order_sequence`) hết chỗ dùng. Tổng: mỗi câu q4 có chín cặp EN·VI (`prompt`, `hint`, hai `explanation`, ba `label`, hai `feedback`), ba câu là hai mươi bảy cặp; cộng sáu dòng EN ở `tray_hat`.

### Việc designer (khoá ảnh mới, đều là ảnh có sẵn, không tìm ảnh ngoài)
Các khoá lựa chọn mới cần mục ảnh crop khung ba lựa chọn 5:2, con vật cùng cỡ trong khung:
- Bài 2 (`dong-vat-co-vu.json`): thêm `q4.q4_mouse` (ảnh `w2` của `chuoi-thuc-an/chuoi-thuc-an-la-gi`), `q4.q4_ant` (ảnh kiến `tray_ant` bài 7), `q4.q4_goldfish` (ảnh `tray_goldfish` bài 1); bỏ `q4.q4_kitten`, `q4.q4_buffalo`, `q4.q4_elephant`. **Trước khi bỏ `q4.q4_elephant`:** hai mục `tray.tray_elephant` ở `con-vat-an-gi.json` và `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu.json` đang `same_as` mục này.
- Bài 5 (`co-the-cac-con-vat.json`): thêm `q4.q4_bat` (ảnh dơi treo `tray_bat` bài 2, cắt 5:2 phải thấy cánh da; không thấy thì dùng ảnh dơi `q5_bat` bài 2 và báo content-editor sửa `alt`), `q4.q4_egret` (ảnh cò bay `tray_egret` *Hô hấp*); đổi crop `q4.q4_penguin` 1:1 → 5:2; bỏ `q4.q4_perch`, `q4.q4_buffalo`. **Trước khi bỏ `q4.q4_buffalo`:** `tray.tray_buffalo` ở `nhung-noi-song-nho-xiu.json` đang `same_as` mục này.
- Bài 7 (`con-trung-va-con-vat-nhieu-chan.json`): thêm `q4.q4_frog` (ảnh ếch `q4_frog` *Khủng long*, như câu w3); đổi crop `q4.q4_butterfly`, `q4.q4_spider` 1:1 → 5:2; bỏ `q4.q4_millipede`. **Trước khi đổi, bỏ:** (1) `q4.q4_butterfly` là gốc `same_as` của sáu mục bài khác đang dùng crop 1:1 (`lon-len/con-vat-doi-hinh-dang` ba mục, `lon-len/vong-doi-cua-cay`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`, `bau-troi-ngay-va-dem/ngay-va-dem`): tách crop 1:1 ra trước; (2) `arrange.arrange_millipede` đang `same_as` `q4.q4_millipede`: chép mục sang.
- Không cần việc ảnh nào cho điểm 2, 5, 7, 8 (đã xong ở lượt designer).

### Còn chưa chắc
- Chưa chạy `validate`, `images check`, `tts` (dev F9). Cần chạy sau khi designer thêm sáu mục lựa chọn mới và đổi ba crop.
- Hai cờ `[CẦN KIỂM]` điểm 8 còn nguyên (lý do ở trên).
- Ảnh `w1_hat` còn ở chỗ khác với `alt` số ít ("A conical hat"): hình gốc `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1_hat`, *Thời tiết* bài 2 `q4_hat`, bài 4 `w1_hat` (theo bảng `thoi-tiet-va-cac-mua/_topic.md`). Ngoài điểm 5 nên chưa sửa; nếu crop ở đó cũng thấy nhiều nón thì nhờ pm giao sửa ở lượt sau.
- Tester nên xem trên máy: dơi treo ở khung 5:2 (bài 5 q4) có thấy cánh không; ảnh Bohol ở giỏ "Hill" có bị đọc thành đất bằng không (designer đã nêu).

## Kết quả designer vòng 2 (01/12)

Chỉ sửa file chọn ảnh `content/images/explorer/` và ticket này (cộng ghi chốt T18 ở SK-112). Không `build`, `tts`, simulator, commit. Toàn ảnh đã có trong gói, không tìm ảnh ngoài. Mở mọi ảnh sau crop bằng mắt (bản trong `content/.images/`).

### Trỏ lại trước khi bỏ khoá
| Khoá bỏ / đổi | Chỗ đang trỏ | Xử lý |
| --- | --- | --- |
| bài 2 `q4.q4_elephant` | `goi-ten-va-nhom-dong-vat/con-vat-an-gi` `tray.tray_elephant` | chép nguyên mục (cùng ảnh voi dưới nước, cùng crop vuông) thành hình gốc ở đó |
| bài 2 `q4.q4_elephant`, bài 5 `q4.q4_buffalo` | `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu` `tray.tray_elephant`, `tray.tray_buffalo` | **bỏ hai mục**: hai khoá này không còn trong markdown bài đó (giỏ đã đổi từ trước), không bài nào trỏ tới |
| bài 7 `q4.q4_butterfly` (1:1 → 5:2) | `lon-len/con-vat-doi-hinh-dang` `tray.tray_butterfly`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho` `learn.explore.explore_flowers` | crop vuông cũ chép thành mục gốc ở `lon-len/con-vat-doi-hinh-dang` `tray.tray_butterfly`; `explore_flowers` trỏ sang đó. Hai chỗ khác ở `lon-len/con-vat-doi-hinh-dang` (`reward.butterfly_card`, phần ghép của `explore_butterfly`) và `vong-doi-cua-cay`, `ngay-va-dem` trỏ `q4_butterfly` **của `lon-len`** (ảnh bướm cải khác), không bị ảnh hưởng: ticket ghi sáu chỗ, thực tế chỉ hai chỗ trỏ bài 7 |
| bài 7 `q4.q4_millipede` | `arrange.arrange_millipede` (cùng file) | chép nguyên mục sang |
| bài 7 `q4.q4_ant` (khoá cũ, không còn trong markdown) | `arrange.tray_ant` (cùng file), `nhung-noi-song-nho-xiu` `tray.tray_ant` | mục ảnh chuyển vào `arrange.tray_ant` (hình gốc kiến như markdown ghi), `nhung-noi-song-nho-xiu` trỏ `arrange.tray_ant`; bỏ `q4.q4_ant` |

### Khoá lựa chọn q4 (khung ba lựa chọn 5:2)
| Bài | Khoá | Ảnh (crop 5:2 đã có trong gói, `same_as`) |
| --- | --- | --- |
| 02 | `q4_mouse` | chuột đồng sọc, `chuoi-thuc-an/moi-loai-mot-vai` `q1.q1_mouse` (cùng ảnh `w2` *Chuỗi thức ăn là gì*), 1024 × 410 |
| 02 | `q4_ant` | kiến vàng, bài 7 `q1.q1_ant`, 1024 × 409 |
| 02 | `q4_goldfish` | cá vàng đầu lân, `con-vat-nuoi-trong-nha` `q6.q6_goldfish`, 1024 × 410 |
| 02 | bỏ `q4_kitten`, `q4_buffalo`, `q4_elephant` | — |
| 05 | `q4_bat` | **ảnh dơi khác brief**: dơi quả Seychelles đang bay, dang rộng cánh da, bài 2 `q5.q5_bat`, 1000 × 400. Ảnh `tray_bat` (dơi treo) là ảnh dọc, cánh khép quanh thân: khung 5:2 chỉ lấy được một dải ngang 0,27 chiều cao, không thấy cánh, không thấy cả con |
| 05 | `q4_egret` | cò trắng đang bay, bài 2 `q5.q5_egret` (cùng ảnh ô Học "Wings" bài này), 1024 × 410 |
| 05 | `q4_penguin` | 1:1 → 5:2: `chim-va-bo-sat` `q6.q6_penguin`, 1024 × 410. Con chim cao 0,56 ảnh, khung 5:2 tối đa 0,53: mép trên sát đỉnh đầu, mỏ, mắt, hai chân đủ |
| 05 | bỏ `q4_perch`, `q4_buffalo` | — |
| 07 | `q4_frog` | ếch nhìn thẳng (cùng ảnh `w3` bài này), `ca-va-luong-cu` `q1.q1_frog`, 1024 × 410 |
| 07 | `q4_butterfly` | 1:1 → 5:2, crop mới trái 0, trên 0,15, 0,967 × 0,58: bướm vua dang cánh trên hoa cúc ngũ sắc, cả hai cánh và râu trong khung, 1024 × 409 |
| 07 | `q4_spider` | 1:1 → 5:2, crop mới trái 0, trên 0,19, 1 × 0,6: nhện linh miêu trên lá, thân giữa khung, đủ tám chân; mút hai chân trước và hai chân sau chạm mép (con nhện cao 0,74 ảnh), 1024 × 410 |
| 07 | bỏ `q4_millipede` | — |

Cỡ con vật trong khung: chuột, kiến, cá vàng chiếm ~50–70 % bề ngang, gần đều; dơi, cò, chim cánh cụt to gần hết khung, bướm và nhện nhỏ hơn một chút (nhện chân dài, thân nhỏ), ếch là mặt cận. Không có ảnh nào cùng ảnh khác cỡ hơn mức đó trong gói.

### Việc content-editor (chữ đi theo ảnh)
- Bài 5 `q4_bat`: brief "Dùng lại hình `q5_bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`.", `alt` đề nghị "A bat flying with open wings" · "Con dơi đang bay, dang rộng cánh". Cùng ảnh này, bài 2 `q5_bat` và từ `bat` đang để brief `tray_bat` và `alt` "A bat hanging from a branch" từ SK-043 (13/11, designer đổi ảnh vì ảnh dơi treo sai hướng khung): sửa cùng lượt cho đúng ảnh.
- Brief bài 2 `q4_mouse`, `q4_ant`, `q4_goldfish`, bài 5 `q4_egret`, bài 7 `q4_frog` đúng ảnh (cùng hình gốc, khác crop); không cần sửa.

### Lệnh đã chạy
- `images fetch` 7 file đổi (`dong-vat-co-vu`, `co-the-cac-con-vat`, `con-trung-va-con-vat-nhieu-chan`, `con-vat-an-gi`, `nhung-noi-song-nho-xiu`, `lon-len/con-vat-doi-hinh-dang`, `bao-ve-nhung-noi-song-nho`): 172 ảnh, 2 tải mới (bướm, nhện 5:2), 0 lỗi, không cảnh báo giấy phép hay tác giả.
- `images check` 7 file đổi: **lệch khung 0, `image_small` 0**, `image_reused` 14 (đều ở `lon-len/04` và `sinh-vat-song-o-dau/06`, `/07`, có từ trước; ba bài *Gọi tên* 02, 05, 07 không dòng nào).
- `images check content/images/explorer`: **`image_small` 0**, lệch khung 27 (như vòng 1), `image_reused` 208 (vòng 1: 209).

### Còn chưa chắc
- Chưa chạy `validate` (dev F9). `validate` có thể cảnh báo brief bài 5 `q4_bat` chưa khớp ảnh (chờ content-editor).
- Nhện 5:2 chạm mép trên dưới ở mút chân; câu hỏi về xương sống, không đếm chân, nên chấp nhận. Chim cánh cụt sát mép trên như ở *Chim và bò sát* q6.
- iPad: thẻ lựa chọn Explorer hiện chỉ cao ảnh ~124 trong ô 220 × 270 (SK-112 T18); chốt đổi ô sang cột thẻ 5:2 ghi ở SK-112 Thảo luận, các crop trên đã theo 5:2 nên không phải crop lại.

## Kết quả content-editor vòng 3 (01/12)

Nháp AI, `ai_draft: true` giữ. Chỉ sửa `content/explorer/` và ticket này. Không chạy `content-cli`, không simulator, không commit. File chọn ảnh chỉ đọc.

### 1. Dơi: ảnh nào ở khoá nào (đối chiếu file chọn ảnh)
- **Dơi quả Seychelles đang bay, dang cánh** (Yulia Kolosova, CC BY 4.0): `dong-vat-co-vu` `q5.q5_bat`, `vocab.bat`; `co-the-cac-con-vat` `q4.q4_bat` (`same_as` `q5.q5_bat`); **thêm hai chỗ ticket chưa nêu, chép cùng ảnh từ SK-043**: `chim-va-bo-sat` `q6.q6_bat`, `con-trung-va-con-vat-nhieu-chan` `w2`. Cả năm chỗ markdown đều còn ghi "Dùng lại hình `tray_bat`" và `alt` "A bat hanging from a branch": đã sửa hết.
- **Dơi quả đầu xám treo trên cành** (CazzJj, CC0): `dong-vat-co-vu` `arrange.tray_bat`, `reward.bat_card`; `bau-troi-ngay-va-dem/ngay-va-dem` `tray.tray_bat_item` (`same_as`), `vocab.awake` (chép mục). `alt` "treo" ở các chỗ này **đúng ảnh, giữ**.

| File:dòng | Đổi |
| --- | --- |
| `goi-ten-va-nhom-dong-vat/02-dong-vat-co-vu.md:472-475` (option `q5_bat`) | brief thành hình gốc dơi bay (`[ảnh]`, từ khoá "fruit bat flying open wings"); `alt` "A bat flying with open wings" · "Con dơi đang bay, dang rộng cánh"; dòng `>` mới |
| `02-dong-vat-co-vu.md:554-557` (từ `bat`) | brief "Dùng lại hình `q5_bat`."; `alt` như trên; dòng `>` |
| `02-dong-vat-co-vu.md:608` (bảng số chỗ dùng) | dòng ảnh dơi thứ hai ghi rõ `q5_bat` dơi bay, cùng ảnh ở bài 3, 5, 7 |
| `05-co-the-cac-con-vat.md:433-436` (option `q4_bat`) | brief "Dùng lại hình `q5_bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`." (đúng chữ designer đề nghị); `alt` như trên; dòng `>` |
| `05-co-the-cac-con-vat.md:639, 650` | Ghi chú hoạ sĩ q4 và bảng số chỗ dùng: `q5_bat` dơi bay thay `tray_bat` dơi treo |
| `03-chim-va-bo-sat.md:545-548` (option `q6_bat`) | brief trỏ `q5_bat`; `alt` như trên; dòng `>` |
| `03-chim-va-bo-sat.md:654` (Ghi chú hoạ sĩ q6) | thêm ghi chú: ảnh thật là dơi đang bay, không phải đứng yên như ý cũ (xem Chưa chắc) |
| `07-con-trung-va-con-vat-nhieu-chan.md:92-94, 105, 646` (câu w2) | brief trỏ `q5_bat`; `alt` như trên; dòng `>`; dòng "Dùng lại" |
| `goi-ten-va-nhom-dong-vat/_topic.md:321-322` (bảng Hình dùng chung) | tách hai dòng: `tray_bat` dơi treo (thẻ Chơi, thẻ thưởng, *Ngày và đêm*) và `q5_bat` dơi bay (bài 2 q5 + từ `bat`, bài 3 q6, bài 5 q4, bài 7 w2) |

### 2. Nón: mở ảnh thật
Mục `w1.w1_hat` (*Gọi tên* 01) là ảnh "Nón lá đồ chơi" (terence from Singapore, CC BY 2.0), cùng ảnh gốc với `tray_hat`. Content-editor mở bản cắt 5:2 trong `content/.images/` (`757056346c….jpg`, 993×397, tra qua `content/.images/index.json`): **khoảng mười hai chiếc nón treo trên dây đỏ, nền tối**. Vậy mọi chỗ `same_as` `w1_hat` là ảnh nhiều nón: *Thời tiết* 02 `q4_hat`, 04 `w1_hat`, và **thêm 06 `mua-lai-ve` `q1_hat`** (ticket chưa nêu). Đổi `alt` cả bốn chỗ sang "Conical hats hanging in rows" · "Những chiếc nón lá treo thành hàng"; brief thêm "Ảnh là nhiều chiếc nón lá treo thành hàng".

| File:dòng | Đổi |
| --- | --- |
| `goi-ten-va-nhom-dong-vat/01-con-vat-nuoi-trong-nha.md:82-90` (option `w1_hat`) | brief tả đúng ảnh; `alt` số nhiều; **`label` và `feedback` cũng đổi số nhiều** (thẻ là một nhóm đồ vật trong câu "Which one is an animal?"); dòng `>` |
| `01-con-vat-nuoi-trong-nha.md:638` | Ghi chú hoạ sĩ: "nón lá trên ghế tre" → ảnh thật nhiều nón |
| `thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he.md:472-475` (option `q4_hat`, đáp án) | brief, `alt` số nhiều; dòng `>`. **Nhãn giữ "conical hat"**: câu "What do you need on summer days?" trả lời bằng một món đồ, hai lựa chọn kia số ít |
| `thoi-tiet-va-cac-mua/04-mua-mua-va-mua-kho.md:69-72` (option `w1_hat`) | brief, `alt` số nhiều; dòng `>`. Nhãn, `feedback` giữ số ít (câu "Which one keeps you warm…?") |
| `thoi-tiet-va-cac-mua/06-mua-lai-ve.md:352-355` (option `q1_hat`) | brief, `alt` số nhiều; dòng `>`. Nhãn, `feedback` giữ số ít (câu "Which one do you wear on cold days?") |
| `thoi-tiet-va-cac-mua/_topic.md:449` (bảng Hình dùng chung) | mô tả ảnh, `alt` mới, luật nhãn; sửa cột chỗ dùng bài 6 (`q1_hat`, không phải `tray_hat`) |

Discoverer `nao-bo-va-giac-quan/04` `alt` "A conical hat" là hình vẽ một chiếc nón riêng (designer vẽ 10/11), đúng ảnh, không đổi.

### Dòng chữ bé NGHE đã đổi (dev sinh clip EN và VI)
`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`, câu w1, lựa chọn `w1_hat`:
1. `label`: "conical hat" · "chiếc nón lá" → **"conical hats" · "nón lá"**
2. `feedback` (lựa chọn sai): "A hat cannot walk or eat." · "Chiếc nón không tự đi, không tự ăn được." → **"Hats cannot walk or eat." · "Nón lá không tự đi, không tự ăn được."**

Chỉ hai cặp EN·VI này. **Mọi chỗ khác chỉ đổi `alt` và brief: `alt` là chữ VoiceOver, không có clip**; brief, dòng `>` không ai nghe.

### Còn chưa chắc
- *Chim và bò sát* q6 (câu misconception `all_birds_fly`): Ghi chú hoạ sĩ cũ muốn cả ba con đứng yên; ảnh thật từ SK-043 là dơi **đang bay**. Content-editor giữ ảnh (tư thế không lộ đáp án chim cánh cụt, chỉ làm bẫy mạnh hơn), đã ghi ở dòng `>`. Designer hoặc pm muốn đúng ý cũ thì cần ảnh dơi treo ngang 5:2 mới (ảnh `tray_bat` dọc, không cắt được).
- Bài 2 câu q5: đáp án "fur" có ảnh dơi đang bay dang cánh, lựa chọn sai "wings" có ảnh cò bay. Ảnh dơi khoe cánh hơn lông; tester nhìn trên máy xem bé có bị kéo sang "wings" vì ảnh không (từ SK-043 đã vậy, không do lượt này).
- Nhãn nón số ít ở ba câu *Thời tiết* (ảnh nhiều nón): chọn giữ vì nghĩa câu; nếu pm muốn đồng bộ số nhiều thì cần đổi `label`, `feedback`, `explanation` (thêm clip).
- Chưa chạy `validate`, `images check` (dev F9). Brief `q5_bat` bài 2 nay là `[ảnh]` (hình gốc), các chỗ khác "Dùng lại hình `q5_bat`": khớp mục chọn ảnh, nhưng chỉ `validate` mới xác nhận.

## Kết quả dev F9 (01/12)

Chế độ tự chạy, không có lượt xcodebuild. Mọi lệnh từ `tools/content-cli`. Không publish, không DB, không simulator, không commit. Không sửa chữ trong `content/` (chỉ ba dòng `id:` do `ids` sinh). Log ở thư mục tạm của phiên (`scratchpad/sk114f9/`).

1. **`ids ../../content/explorer ../../content/discoverer`:** 163 file, **3 id mới** đúng ba block `### arrange` để trống: `02-dong-vat-co-vu.md:237`, `05-co-the-cac-con-vat.md:234`, `07-con-trung-va-con-vat-nhieu-chan.md:281`. Block Chơi ba bài vì thế có id mới (khác id block giỏ cũ); app không lưu tiến độ theo id block Chơi nên không ảnh hưởng bản đang chạy.
2. **`validate ../../content/explorer --topic-summary --min-app-version 0.3.0`:** exit 0 · 74 file (10 topic, 64 bài) · **0 lỗi · 168 cảnh báo** (SK-111 E: 171) · **`topic_route_mismatch` 0** (trước 3): `md_needs_check` 74, `topic_play_repeat` 38, `key_point_picture` 33, `topic_play_variety` 9, `age_words_en` 7, `hint_too_long` 4, `alt_words_en` 3.
   - *Gọi tên*: "Chơi lộ trình: giỏ1 · axis · giỏ1 · cycle · axis · giỏ1 · axis · giỏ1 → 3 dạng", bậc 1·1·2·2·2·3·3·4, **cảnh báo cấp chủ đề 0**: máy **không** coi `cycle` (bài 4) và `axis` (bài 5) cùng dạng, nên **R2 = 0**, không cần ghi lý do ở `_topic.md`.
   - Cảnh báo ở ba bài sửa: chỉ `md_needs_check` (cờ đã biết) và hai dòng có từ trước: bài 2 `/quiz/4/explanation_correct/en` 9 từ (q5, không đổi lượt này), bài 5 `/quiz/2/hint/en` 9 từ (q3, không đổi).
   - Toàn `content` (163 file): 0 lỗi · 332 cảnh báo (trước 335) · `topic_route_mismatch` 9 → 6 (6 còn lại đều Discoverer, có từ trước).
3. **`validate` Discoverer** 5 bài đổi `alt.vi` (F8: `dai-duong/05`, `06`, `07`, `08`, `nuoc-doi-dang/07`): exit 0 · **0 lỗi** · 15 cảnh báo (`md_needs_check` 7, `play_legacy_tray` 5, `alt_words_en` 2, `hint_reveals_answer` 1), không dòng nào do lượt này.
4. **`images check ../../content/images/explorer`:** exit 0 · 64 file · **`image_small` 0** · lệch khung 27 · `image_reused` 208 (`places_in_lesson` 154, `option_and_card` 29, `twice_in_run` 25). **3 file Discoverer F8:** lệch khung 0 · `image_small` 2 (`dai-duong/05` `q3_jelly`, `q4_black`, có từ trước, không phải ảnh bãi biển) · `image_reused` 8.
5. **`import` + `tts --lang en --no-review` + `tts --lang vi --no-review`** cho 8 chủ đề có file đổi (Explorer *Bầu trời*, *Gọi tên*, *Lớn lên*, *Núi sông biển*, *Sinh vật sống ở đâu*, *Thời tiết*; Discoverer *Đại dương*, *Nước đổi dạng*): mọi lượt exit 0, chuẩn hoá EN 0 cảnh báo.
   - **Clip mới: EN 35, VI 30** (cache `content/.audio`: en 17704 → 17739, vi 17712 → 17742). Theo chủ đề: *Gọi tên* EN 28 · VI 27; *Thời tiết* EN 4 · VI 0; *Núi sông biển* EN 2 · VI 2; *Bầu trời* EN 1 · VI 1; bốn chủ đề còn lại 0.
   - **Đối chiếu dòng đổi** (so chuỗi Spoken khác nhau giữa JSON của HEAD và bản hiện tại, 8 chủ đề): thêm **37 chuỗi EN, 32 chuỗi VI**; 35 EN + 30 VI sinh mới, 2 EN + 2 VI đã có clip từ bài khác ("mouse" · "con chuột", "The answer is the bat. It has fur." · "Đáp án là con dơi. Dơi có lông, không có lông vũ."). Khớp danh sách content-editor: ba câu q4 (27 cặp, trừ chữ trùng bài khác hoặc trùng nhau như "bat"/"egret" nhãn đã có), F1 phần Chơi (chữ mới; nhãn và `feedback` cùng chữ thẻ giỏ cũ thì dùng lại clip, vì cache theo chữ, không theo khoá), `tray_hat` 4 dòng EN khác nhau ("Conical hats" chung ba bài + ba `feedback`; VI không đổi nên 0 clip VI), `w1_hat` vòng 3 (EN "conical hats", "Hats cannot walk or eat.", VI "Nón lá không tự đi…"; VI "nón lá" đã có clip), F4 "Soft sand" · "Cát mịn", F5 `fact` rễ cỏ, F6 `feedback` mũ. Mọi chuỗi mới đều có clip (build không báo thiếu).
   - VI tự kiểm: một clip mới còn cờ máy nghe: **"Cá vàng có vảy, không có lông."** (máy nghe "vẫy"; 5 seed đã thử). Tester nghe trong app ở bài 2 q4, lựa chọn cá vàng; sai thì `--pin-variant` hoặc content-editor đổi câu. `tts-vi/variants.json` thêm mục chọn seed cho các clip mới (file theo dõi git, cần commit cùng ticket).
6. **`build <163 file tts> --min-app-version 0.3.0`:** exit 0 · **`content_version f5e36eb59c87`** (trước `674f5b5283b2`) · 21 chủ đề, 142 bài · asset 29623 (audio vi 13782, en 13428, ảnh 2413: 101 hình ghép, 669 hình tự vẽ) cho 5452 Image · 58 Image chưa có ảnh (Discoverer, như cũ) · gói 914,6 MB · 895 cảnh báo (`image_reused` 379, `image_small` 48, `key_point_picture` 42, `alt_words_en` 20, `hint_too_long` 9, `age_words_en` 8, `hint_reveals_answer` 3, `arrange_layout_mismatch` 1, còn lại lệch khung và `ai_draft`).
   - So manifest `674f5b5283b2`: **6 chủ đề đổi version**: `goi-ten-va-nhom-dong-vat` → `190cf21cca13`, `thoi-tiet-va-cac-mua` → `b9ea255433c2`, `nui-song-va-bien` → `5e3c176c0a40`, `bau-troi-ngay-va-dem` → `32cfe3ca0a3b`, Discoverer `dai-duong` → `9887b1c87d94`, `nuoc-doi-dang` → `92a5e4db12da`. *Lớn lên*, *Sinh vật sống ở đâu* giữ version (chỉ brief đổi, brief bị bỏ khỏi gói).
   - Audio +65 / −66 (65 = 35 EN + 30 VI mới; bỏ clip của ba khối giỏ và ba câu q4 cũ). Ảnh +7 / −11: thêm Bohol Hill (F2), làng crop mới (F7), mèo vuông, bướm 5:2, nhện 5:2, Koh Mak vuông và 5:2 (F8). Manifest **không còn "Qui Nhon"**.
7. **`sh tools/content-cli/scripts/check-pack.sh content/.build/pack`** (từ gốc repo, ~14 phút): **exit 0 · OK**. 29644 file thật khớp manifest (21 pack.json + 29623 asset), không thừa thiếu; tên asset = sha256; 21/21 pack.json `"brief"` = 0, audio thiếu file 0; `assets/` 29623 = 27210 audio + 2413 ảnh; en 13428 / vi 13782 khớp manifest; **2413 ảnh kiểm JPEG, metadata, kích thước, credit, giấy phép (101 hình ghép kiểm cả `parts`, 669 hình tự vẽ) · lỗi 0**.
8. **Test:** content-cli `npm test` **588/588 pass** (80 suite) · content-schema `npm test` **208/208** · `check-vectors` OK 10 file, 221 case, tình huống bắt buộc 111/111 · `run-reference` **221/221**.

**File trong git đổi bởi lượt này:** ba file bài (`id:`) ở `content/explorer/goi-ten-va-nhom-dong-vat/` 02, 05, 07; `tools/content-cli/tts-vi/variants.json`; ticket này. Sản phẩm ngoài git (không commit): `content/.build/{json,tts,pack}`, `content/.audio`.

**Cho ios-dev:** gói nhúng mới `f5e36eb59c87` ở `content/.build/pack`, cùng `min_app_version` 0.3.0, không đổi định dạng gói hay RPC.

**Còn chưa chắc:** clip VI "Cá vàng có vảy…" còn cờ máy nghe (ở trên); hai cờ `[CẦN KIỂM]` F5 và cá heo vẫn còn (đã biết, không chặn).

## Kết quả tester (01/12, lượt 3)

Một lượt, một máy (iPhone 16 `3E0435D8`, iOS 18.3), app tắt tiếng SK-113. Không sửa file sản phẩm; chỉ sửa ticket này và dòng Trạng thái. Lệnh chạy từ gốc repo và `tools/content-cli`; UI test viết riêng trong thư mục tạm của phiên (bản chép `apps/ios` + `-derivedDataPath` riêng, **không đụng `apps/ios` trong repo**, vì ios-dev đang `build-for-testing` SK-112 song song).

### Tiêu chí

| # | Tiêu chí | Kết quả |
| --- | --- | --- |
| 1 | `validate content/explorer --topic-summary --min-app-version 0.3.0` | **đạt** · exit 0 · 74 file (10 topic, 64 bài) · **0 lỗi · 168 cảnh báo** · **`topic_route_mismatch` 0**; *Gọi tên* "giỏ1 · axis · giỏ1 · cycle · axis · giỏ1 · axis · giỏ1 → 3 dạng", bậc 1·1·2·2·2·3·3·4, **cảnh báo cấp chủ đề 0** (R2 không nổ). Khớp số dev F9 |
| 2 | `images check content/images/explorer` | **đạt** · 64 file · **`image_small` 0** · lệch khung 27 · `image_reused` 208. Ảnh mới đều CC BY 4.0, credit khớp trang gốc (tra API Commons 01/12): Bohol Hill → Artist "Vyacheslav Argenberg", CC BY 4.0; Koh Mak → "Vyacheslav Argenberg", CC BY 4.0. Không mặt nhận ra được, không ảnh AI |
| 3 | F2–F7 mở ảnh trong gói | **đạt** (bảng dưới) |
| 4 | F8 credit 3 file Discoverer | **đạt** · ba chỗ nay dùng ảnh Koh Mak như `explore_sandy`; manifest **không còn chuỗi "Qui Nhon"** (grep = 0), credit khớp trang Commons |
| 5 | Clip mới + `check-pack` | **đạt** · `check-pack.sh content/.build/pack` chạy lại từ gốc repo: **exit 0 · OK** (29644 file khớp manifest, tên asset = sha256, 21/21 `"brief"` = 0, audio thiếu file 0, en 13428 / vi 13782, **2413 ảnh kiểm JPEG + metadata + credit + giấy phép, lỗi 0**). Gói là `f5e36eb59c87`. Rà riêng: **5452 Image trong gói đều có `alt.en` + `alt.vi`; 40054 chuỗi hiển thị đều có `vi`** (0 thiếu). `tts-vi/variants.json` +154 dòng, là các clip VI mới của lượt này |
| 6 | *Gọi tên* 2, 5, 7 chơi trọn trên iPhone 16 | **đạt** (chi tiết dưới) |

### F2–F7 (ảnh trong gói `f5e36eb59c87`, đường dẫn `content/.build/pack/assets/<sha>.jpg`)

| Mục | Kết quả | Asset |
| --- | --- | --- |
| F2 giỏ "Hill" `tray_grass_hills` (*Núi và đồi*) | **đạt** · một quả đồi tròn cỏ khô nâu, trời xanh, đồi là chủ thể; khác hẳn thẻ `tray_hill`/từ `hill` (đồi cỏ xanh thoai thoải). Phóng to thấy rõ cỏ khô nâu + bụi xanh lác đác → `alt` "cỏ khô màu nâu" đúng ảnh. So với giỏ "Flat land" (xavan vàng, phẳng) cũng khác hẳn màu và cảnh: **không lẫn** (điều designer lo) | `06d5beff0f8a…` (giỏ), `75dfd54962c6…` (thẻ đồi xanh) |
| F3 `tray_hat` | **đạt** · ảnh ~12 nón lá treo trên dây đỏ; nhãn nay "Conical hats · Nón lá", `alt` "Conical hats hanging in rows · Những chiếc nón lá treo thành hàng", `feedback` "They shade…" số nhiều → khớp ảnh | `2391e19f221d…` |
| F4 `explore_sandy` | **đạt** · cát vàng nhạt, nước lặng, hàng dừa; `alt` "Soft, pale sand by calm water · Bãi cát mịn, màu nhạt bên làn nước lặng", nhãn thẻ "Soft sand · Cát mịn" → hết chỗ "trắng" trái ảnh | `c0415b29a9f3…` |
| F5 `fact` ô `explore_hill` | **đạt** · "Grass roots hold the soil on hills. · Rễ cỏ giữ cho đất trên đồi khỏi trôi đi." bám đúng ảnh đồi cỏ xanh của ô. Cờ `[CẦN KIỂM]` còn, pm đã chốt không chặn | `75dfd54962c6…` |
| F6 `feedback` thẻ `tray_school` (*Ngày và đêm*) | **đạt** · ảnh ba bạn đi bộ nhìn từ sau, **thấy rõ mũ rơm**, không thấy mặt; "Look! They wear hats for the sun." soi được vào ảnh. Trời đúng là âm u, không có bóng trên đường → giữ câu về mũ là đúng | `8870278395a1…` |
| F7a thẻ Làng quê `tray_village` | **đạt (vừa đủ)** · cụm nhà mái tôn giữa khung, cây phía trên, ruộng còn ~1/4 dưới; so cạnh thẻ Ruộng lúa (toàn khung là lúa xanh) **không còn lẫn**. Nhà vẫn chỉ cao ~1/3 khung: nếu còn lượt ảnh sau thì nên tìm ảnh làng chụp gần hơn | `8027822a7a90…` (làng), `a6332f82bac8…` (ruộng) |
| F7b `q4_school` 5:2 | **không đổi, chấp nhận theo pm điểm 6** · nửa phải vẫn là mặt đường trống; hòm thư có tên nhà nằm ngoài khung (đúng lý do designer nêu) | `d15472976e3c…` |
| F7c giỏ "Fish" `tray_fish` (*Gọi tên* 08) | **đạt** · một con cá hề to trong hải quỳ, thấy rõ vây và đuôi; `alt` "A clownfish in an anemone · Cá hề trong hải quỳ" | `4ce9cfb0c383…` |
| F8 ảnh bãi biển Discoverer | **đạt** · thẻ vuông `q2_beach` và hai lựa chọn 5:2 `q5_here`, `q1_beach` đều là Koh Mak, `alt.vi` "Bãi cát mịn, màu nhạt…" (7 chỗ / 5 file, `git diff content/discoverer` chỉ có đúng dòng `alt.vi` này) | `f3248e349cb8…` (1024²), `afc46cac7c0c…` (1024×410) |

### Ảnh q4 mới và dơi bay

- **Dơi bay ở khung 5:2 (bài 5 `q4_bat`): đạt.** Trên máy, lựa chọn dơi hiện **trọn con dơi đang bay, hai cánh da dang rộng hết bề ngang khung**, nền trời xanh. `alt` "A bat flying with open wings · Con dơi đang bay, dang rộng cánh" đúng ảnh. Asset `76bb69e95f8a…` (1000×400).
- Ba câu q4 mới đều `single_choice`, **3 lựa chọn, lựa chọn nào cũng có ảnh 5:2**, prompt song ngữ, ô đếm câu hiện "câu 4 / 6": bài 2 chuột · kiến · cá vàng; bài 5 chim cánh cụt · cò · dơi; bài 7 nhện · bướm · ếch (thứ tự trên màn là thứ tự app xáo).
- DOK sau khi đổi: cả ba bài **1·1·1·2·2·2** (Explorer 3·3·0), q1 vẫn DOK 1, **đúng một câu misconception** và vẫn ở q6 (`people_not_animals`, `all_animals_four_legs`, `bugs_not_animals`).

### Một lượt iPhone 16 (`3E0435D8`), 01/12 20:40–20:45

UI test mới `SK114NamingAxisUITests` (3 ca, mỗi bài một ca), đọc bài, ô, thẻ, đáp án **từ gói**, app tắt tiếng qua `SKApp.make()`. Chạy **một lần**, không chạy lại.

- **Cả ba bài chơi trọn**: Khởi động → Học → bảng `axis` → 6 câu Quiz → Tổng kết (2 trang) → **Thưởng có sao** (`lesson.reward.stars`).
- Bảng `axis` dựng đúng nội dung: bài 2 **4 ô, ô 4 (voi) là ô mốc đã đặt sẵn**, bé đặt 3 thẻ (dơi · mèo · cá heo); bài 5 **3 ô, không ô mốc**, 3 thẻ (rắn · vịt · chó con); bài 7 **4 ô, không ô mốc**, 4 thẻ (kiến · nhện · tôm · cuốn chiếu). Explorer `axis` **không có nút kiểm** (đúng SK-080), nêm giấy hai đầu chấm nhỏ → chấm to, không in chữ trục.
- `lesson.play.completed` = `false` trước khi chơi, `true` sau mũi tên → Chơi được tính.
- Ảnh thẻ Chơi và ảnh lựa chọn q4 đều hiện, không ô trống.
- **Một lỗi duy nhất trong lượt là lỗi của chính test tester viết**, không phải lỗi app: dòng in nhật ký đọc `lesson.reward.xp`, mà màn Thưởng Explorer không có ô XP đó (Discoverer mới có) → `Failed to get matching snapshot` ở `SK114NamingAxisUITests.swift:87`, cả ba ca báo đỏ **sau khi** mọi khẳng định về app đã qua. Log: `scratchpad/sk114-test.log` (`Executed 3 tests, with 3 failures`), ảnh màn: `scratchpad/shots/sk114-{2,5,7}-0{1,2}-*.png`.
- Chưa kiểm: iPad (SK-112 đang làm), máy thật, VoiceOver.
- Không bấm được VOLUME_DOWN cho máy mới (phiên này không có tool điều khiển simulator); tiếng tắt bằng cờ SK-113 `SK_MUTE_AUDIO` nên lượt chạy vẫn im. Đã `simctl shutdown` máy sau khi xong.

### Việc cho người nghe (máy nghe không thay được)

- Clip VI **"Cá vàng có vảy, không có lông."** (*Gọi tên* 02, q4, lựa chọn cá vàng) còn cờ `asr`: máy nghe ra "cá vàng có **vẫy** không có lông" ở cả 5 seed (`tools/content-cli/tts-vi/variants.json`, engine `d1b64b46cfb15d05`). Tester không nghe được tiếng trong lượt chạy agent → **nhờ người nghe thử trong app**; sai thì `tts --pin-variant` hoặc content-editor đổi câu. Cùng engine đã có một clip y hệt kiểu này từ 17/11 ("Cá vàng có vảy trơn và có vây.", cũng cờ `asr`) đang nằm trong gói, nên đây là chuyện giọng đọc chữ "vảy", không phải lỗi mới của lượt này.

### Góp ý (không chặn, cho lượt ảnh sau)

1. **Thẻ tôm bài 7** (`3ab83581d834…`): ở cỡ thẻ trên iPhone con tôm đọc được, nhưng **hàng chân mảnh và trong suốt rất khó đếm**, lại có hai ống nhựa đen của bể cá chiếm góc phải và **đuôi tôm bị cắt ở mép phải**. Việc của ô là "xếp theo số chân" → nên tìm ảnh tôm nền sạch, trọn con. → designer
2. **Lựa chọn dơi bài 5 q4**: ảnh là dơi **ngược sáng, gần như bóng đen**, không thấy lông; mà `explanation_wrong` nói "The answer is the bat. It has fur." và `hint` bảo "Look for feathers on each one." Bé soi ảnh sẽ không thấy lông. Cân nhắc đổi `explanation_wrong` sang ý "có cánh da, không có lông vũ". → content-editor
3. **Lựa chọn nhện bài 7 q4** (`60f6e4a85fba…`): nhện linh miêu nhạt màu trên lá xanh, ở khung 5:2 thân rất nhỏ; bé khó nhận ra là con nhện. → designer
4. Ảnh chó con bài 5 có **chân của một con chó khác lọt vào góc trên trái**; không sai nhưng hơi nhiễu khi việc của ô là đếm chân. → designer
