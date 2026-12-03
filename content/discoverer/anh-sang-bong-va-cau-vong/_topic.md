---
id: eaf759a1-cf60-49ed-94b3-ce06e3ff44ae
slug: anh-sang-bong-va-cau-vong
age_group: discoverer
order: 12
strand: energy_forces
level: 3
difficulty:
  abstraction: 2
  prior_knowledge: 2
  misconception: 3
  vocabulary: 2
  science_skill: 2
prerequisites: [he-mat-troi, cay-song-the-nao]
is_free: false
oak_unit_ref: introduction-to-light-and-shadows
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Light, shadows and rainbows
vi: Ánh sáng, bóng và cầu vồng
> Giữ đúng tên ở `content/syllabus.json` (key `introduction-to-light-and-shadows`, Discoverer số mười hai). `id` để trống: dev chạy `ids` rồi gắn `topic_id` vào danh mục (như SK-095). `oak_unit_ref` là trường nội bộ, không hiện cho bé.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026.

## Câu hỏi lớn
en: How does light help us see, make shadows and rainbows?
vi: Ánh sáng giúp ta nhìn thấy, tạo ra bóng và cầu vồng thế nào?
> Mười từ EN. Ba vế ứng với ba chặng: "nhìn thấy" (bài 1, 2: cần ánh sáng, nguồn sáng), "bóng" (bài 3 tới 6: ánh sáng đi thẳng, vật chắn sáng, bóng hình thành, bóng đổi theo giờ), "cầu vồng" (bài 7, 8: ánh sáng hắt lại, ánh sáng nhiều màu). Bài 8 ghép cả chủ đề vào một chuỗi từ Mặt Trời tới mắt em.

## Misconceptions

### see_in_total_dark
id: c629be05-f1fa-4399-9b62-b1655c05b304
statement.en: Owls can see in total darkness.
statement.vi: Cú nhìn thấy được trong bóng tối hoàn toàn.
correction.en: Eyes need some light. Owls see well in dim light.
correction.vi: Mắt cần có chút ánh sáng. Cú nhìn rõ khi trời tối mờ.
> [CẦN KIỂM] Trẻ hay nghĩ con vật đêm (cú, mèo) "nhìn trong bóng tối", và nghĩ mắt quen dần thì thấy được trong tối đen (nghiên cứu về hiểu biết của trẻ về ánh sáng và sự nhìn, ví dụ Osborne và cộng sự 1990, dự án SPACE; biên tập nhớ, chưa tra lại). Nguồn khoa học: Encyclopaedia Britannica, "Owl: vision"; Cornell Lab of Ornithology, "How owls see at night".
note: Bài một (*Cần ánh sáng để nhìn thấy*): ý chính hai; ô `explore_dim`, `explore_dark`; câu q6 gắn key (Na chưa đúng: "Owls hunt at night. So owls see in total darkness."), `explanation_correct` đúng chữ `correction`. Bài hai câu w1 hỏi lại (đáp án Đúng, không gắn key). Nháp AI 03/12/2026.

### shiny_means_light_source
id: dcaa5dfa-dfe3-49f5-880d-2b2f40efd6f6
statement.en: Anything that shines brightly makes its own light.
statement.vi: Thứ gì sáng lấp lánh cũng tự phát ra ánh sáng.
correction.en: Many bright things only bounce light from the Sun.
correction.vi: Nhiều thứ trông sáng chỉ hắt lại ánh sáng của Mặt Trời.
> Khác key về Mặt Trăng của *Hệ Mặt Trời* bài 4 (Mặt Trăng không tự phát sáng): key này nói chung cho mọi vật lấp lánh (tuyết, mặt nước, bọ cánh cứng), Mặt Trăng chỉ là ví dụ nhắc lại.
> [CẦN KIỂM] Trẻ gộp "sáng" với "phát sáng" (dự án SPACE về ánh sáng; chưa tra lại). Nguồn khoa học: Institute of Physics, "Light sources and reflection" (tài liệu dạy tiểu học); BBC Bitesize KS2 "Light sources".
note: Bài hai (*Nguồn sáng trong tự nhiên*): ý chính một, ba; câu q6 gắn key (Na chưa đúng: "Snow sparkles brightly in the sun. So snow makes light."). Nháp AI 03/12/2026.

### light_goes_round_corners
id: e39783ac-e2b7-4694-831a-463de7ebe643
statement.en: Light can bend around corners.
statement.vi: Ánh sáng có thể vòng qua góc.
correction.en: Light travels in straight lines. It cannot turn corners.
correction.vi: Ánh sáng đi theo đường thẳng. Ánh sáng không rẽ qua góc được.
> Mức biết: không nói khúc xạ, nhiễu xạ. Ánh sáng đổi hướng khi đi vào nước, giọt mưa (bài 8 chỉ nói "giọt mưa tách ánh sáng", không gọi là "bẻ cong").
> [CẦN KIỂM] Nguồn khoa học: Institute of Physics, "Light travels in straight lines"; Science Learning Hub (University of Waikato), "Light and sight".
note: Bài ba (*Ánh sáng đi theo đường thẳng*): ý chính một, hai; câu q6 gắn key, **Na nói đúng** ("Light goes straight. So the tree hides the owl.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Bài bốn câu w1 hỏi lại. Nháp AI 03/12/2026.

### opaque_means_dark
id: 0d81522b-910c-4cfe-b563-c43163f328b5
statement.en: Only dark things block light.
statement.vi: Chỉ những vật màu tối mới chắn ánh sáng.
correction.en: Opaque things block light, whatever their colour.
correction.vi: Vật chắn sáng thì chắn ánh sáng, dù có màu gì.
> [CẦN KIỂM] Trẻ gắn "chắn sáng" với màu tối, "cho ánh sáng qua" với màu nhạt (dự án SPACE; chưa tra lại). Ví dụ trong bài là vách đá phấn trắng, không dùng tuyết (khối tuyết dày vẫn cho một ít ánh sáng qua, dễ cãi). Nguồn khoa học: BBC Bitesize KS2 "Transparent, translucent and opaque"; Institute of Physics.
note: Bài bốn (*Vật nào cho ánh sáng đi qua?*): ý chính ba; câu q6 gắn key (Na chưa đúng: "Chalk cliffs are white. So light passes right through them."). Nháp AI 03/12/2026.

### shadow_without_light
id: e1dd71c9-df82-465f-8caf-9b933379fca6
statement.en: Things have shadows even in total darkness.
statement.vi: Trong bóng tối hoàn toàn, mọi vật vẫn có bóng.
correction.en: Shadows need light. No light means no shadow.
correction.vi: Bóng cần có ánh sáng. Không có ánh sáng thì không có bóng.
> [CẦN KIỂM] Trẻ coi bóng là "một phần" của vật, luôn đi theo vật, có cả khi tối (nghiên cứu về khái niệm bóng của trẻ, ví dụ Feher và Rice 1988; chưa tra lại). Nguồn khoa học: Institute of Physics, "Shadows"; BBC Bitesize KS2 "How are shadows formed?".
note: Bài năm (*Bóng từ đâu ra?*): ý chính một; câu q6 gắn key (Na chưa đúng: "Bats live in dark caves. They have shadows there, too."). Bài sáu câu w1 ôn bài năm (không gắn key). Nháp AI 03/12/2026.

### shadow_longest_at_noon
id: c3c19e6d-16bd-43cd-8dfd-e6ca2be151cd
statement.en: Shadows are longest at noon, when the Sun is strong.
statement.vi: Buổi trưa nắng gắt nhất nên bóng dài nhất.
correction.en: At noon the Sun is high, so shadows are shortest.
correction.vi: Buổi trưa Mặt Trời lên cao nên bóng ngắn nhất.
> [CẦN KIỂM] Trẻ nối "nắng mạnh" với "bóng to" (nghiên cứu về bóng và vị trí Mặt Trời ở tiểu học; chưa tra lại). Nguồn khoa học: Royal Museums Greenwich, "Shadows and the Sun"; NASA Space Place, "Make a sundial".
note: Bài sáu (*Bóng đổi theo giờ*): ý chính ba; câu q6 gắn key, **Na nói đúng** ("At noon the Sun is high. So my shadow is short.", đáp án Đúng). Bài bảy câu w1 hỏi lại. Nháp AI 03/12/2026.

### only_shiny_things_reflect
id: 80093c39-543e-4d97-97fa-0e636f9a9948
statement.en: Only shiny things reflect light.
statement.vi: Chỉ vật bóng loáng mới phản chiếu ánh sáng.
correction.en: Everything we see reflects light. Smooth things show clear pictures.
correction.vi: Mọi vật ta nhìn thấy đều hắt lại ánh sáng. Vật nhẵn cho hình rõ.
> Nối bài một ý chính ba (ánh sáng hắt lại từ mọi vật vào mắt). [CẦN KIỂM] Quan niệm "chỉ gương, nước mới phản chiếu" (dự án SPACE; chưa tra lại). Nguồn khoa học: Institute of Physics, "Reflection"; Science Learning Hub, "Reflection of light".
note: Bài bảy (*Mặt hồ, gương và ánh sáng phản chiếu*): ý chính một; câu q6 gắn key (Na chưa đúng: "Bark is rough, not shiny. So it reflects no light."). Nháp AI 03/12/2026.

### sunlight_is_one_colour
id: 24d52890-89e3-4e59-a99c-d71e1386f4a9
statement.en: Sunlight is just one colour, white.
statement.vi: Ánh nắng chỉ có một màu trắng.
correction.en: Sunlight is a mix of many colours.
correction.vi: Ánh nắng là hỗn hợp của nhiều màu.
> [CẦN KIỂM] Trẻ nghĩ màu cầu vồng "có sẵn trong giọt mưa" hay "do mây sơn lên" (biên tập nhớ, chưa tra nghiên cứu cụ thể). Nguồn khoa học: NASA Space Place, "What causes a rainbow?"; UK Met Office, "How are rainbows formed?".
note: Bài tám (*Cầu vồng: ánh sáng có nhiều màu*): ý chính một; câu q6 gắn key (Na chưa đúng: "Sunlight looks white. So it has just one colour."). Nháp AI 03/12/2026.

## Lộ trình

> SK-096 (content-editor 03/12, nháp AI). Mọi dạng Chơi đã có renderer (giỏ, `arrange_board` `row`/`axis`/`stack`/`cycle`), theo Quyết định PM 03/12: không `table`, `tree`, `groups`. Bậc 1 · 1 · 2 · 2 · 2 · 3 · 3 · 4 (không giảm). Dãy Chơi: axis · giỏ · stack · giỏ · axis · cycle · giỏ · row. Hai bài liền nhau không cùng dạng; cả chủ đề năm dạng (`sort_into_groups`, `arrange_board/axis`, `/stack`, `/cycle`, `/row`). Câu 6 mọi bài là `true_false` lời Na.
> Dãy format Quiz q1 tới q4 (q5, q6 mọi bài `true_false`), sửa 03/12 sau validate để không hai bài liền nhau trùng dãy: 1 SC·FB·MC·OS · 2 SC·FB·MC·SC · 3 **FB**·FB·MC·SC · 4 SC·FB·MC·SC · 5 SC·FB·MC·OS · 6 **FB**·FB·MC·OS · 7 SC·FB·MC·OS · 8 **TF**·FB·MC·OS (SC `single_choice`, FB `fill_blank_bank`, MC `multi_choice`, OS `order_sequence`, TF `true_false`). DOK giữ 1·1·2·2·2·3.

### 01-can-anh-sang-de-nhin-thay
thinking_tool: spectrum
play: arrange_board/axis
q5: true_false
q6: true_false
tier: 1
> Chơi: trục "Very dark → Very bright", bốn ô, ô mốc đầu (đêm không trăng), ba thẻ ảnh chụp (đêm trăng, bình minh, trưa nắng). Bậc 1: nhìn độ sáng của ảnh là xếp được.

### 02-nguon-sang-trong-tu-nhien
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> Chơi: hai giỏ "Makes light" · "Bounces light"; sáu thẻ (đom đóm, tia sét, dung nham · bọ cánh cứng óng ánh, đỉnh núi tuyết, giọt sương lấp lánh). Thẻ gần ranh giới là giọt sương, bọ óng ánh (trông như phát sáng).

### 03-anh-sang-di-theo-duong-thang
thinking_tool: layer
play: arrange_board/stack
q5: true_false
q6: true_false
tier: 2
> Chơi: bốn tầng rừng từ trên xuống (ngọn cây đầy nắng → lá lốm đốm nắng → dương xỉ trong bóng râm → mặt đất tối), không nhãn tầng, không ô mốc, nền giấy cắt lát cắt rừng mưa. Bậc 2: bé nối "ánh sáng đi thẳng từ trên xuống, mỗi lớp lá chắn bớt".

### 04-vat-nao-cho-anh-sang-di-qua
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 2
> Chơi: ba giỏ Transparent · Translucent · Opaque; sáu thẻ, hai mỗi giỏ (băng trong, cánh chuồn chuồn · lá mỏng ngược nắng, sương mù trong rừng · mai rùa, thân cây). Bậc 2: thẻ gần ranh giới là sương mù, cánh chuồn chuồn.

### 05-bong-tu-dau-ra
thinking_tool: spectrum
play: arrange_board/axis
q5: true_false
q6: true_false
tier: 2
> Chơi: trục "Small shadow → Big shadow", bốn ô, ô mốc đầu (bướm đêm đậu trên vách), ba thẻ giấy cắt cùng cảnh: bướm đêm ở ba khoảng cách tới đèn pin; thẻ **không vẽ bóng**, bé suy từ khoảng cách (ý chính ba).

### 06-bong-doi-theo-gio
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: true_false
q6: true_false
tier: 3
> Chơi: vòng một ngày bốn ô, ô mốc buổi sáng (Mặt Trời thấp, bóng dài); bốn nhãn mũi tên "Sun climbs high" · "Sun sinks low" · "Sun sets" · "Sun rises" (bậc 3). Nền và thẻ giấy cắt cùng một cái cây.

### 07-mat-ho-guong-va-anh-sang-phan-chieu
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 3
> Chơi: hai giỏ "Clear reflection" · "No clear reflection"; sáu thẻ (vũng nước lặng, ao có diệc, mặt băng nhẵn · hồ gợn sóng gió, vỏ cây, cát đồi). Bậc 3: thẻ hồ gợn sóng là nước nhưng không cho hình rõ; bé phải nghĩ theo "nhẵn và lặng", không theo "có nước".

### 08-cau-vong-anh-sang-co-nhieu-mau
thinking_tool: causal_chain
play: arrange_board/row
q5: true_false
q6: true_false
tier: 4
capstone: true
> Chơi (capstone, bậc 4): ráp chuỗi lớn sáu ô từ Mặt Trời tới mắt em, ô mốc đầu "Sun behind the rabbit", năm thẻ bé đặt, không nhãn mũi tên: ánh sáng đi thẳng → vào giọt mưa → tách màu → dội lại → em thấy cầu vồng. Mỗi thẻ là ý của một bài trước (nguồn sáng bài 2, đi thẳng bài 3, trong suốt bài 4, hắt lại bài 1 và 7, nhìn thấy bài 1).

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-096, ngày 03/12/2026. File này là bản kế hoạch chung cho cả tám bài.
> Mọi dòng `id:` để trống. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 8 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Tiến độ (03/12)

| Bài | File | Trạng thái |
| --- | --- | --- |
| 1 | `01-can-anh-sang-de-nhin-thay.md` | soạn xong, chờ `ids`, `validate` (Chơi `axis`) |
| 2 | `02-nguon-sang-trong-tu-nhien.md` | soạn xong, chờ `ids`, `validate` (Chơi giỏ) |
| 3 | `03-anh-sang-di-theo-duong-thang.md` | soạn xong, chờ `ids`, `validate` (Chơi `stack`) |
| 4 | `04-vat-nao-cho-anh-sang-di-qua.md` | soạn xong, chờ `ids`, `validate` (Chơi ba giỏ) |
| 5 | `05-bong-tu-dau-ra.md` | soạn xong, chờ `ids`, `validate` (Chơi `axis`) |
| 6 | `06-bong-doi-theo-gio.md` | soạn xong, chờ `ids`, `validate` (Chơi `cycle` có nhãn mũi tên) |
| 7 | `07-mat-ho-guong-va-anh-sang-phan-chieu.md` | soạn xong, chờ `ids`, `validate` (Chơi giỏ) |
| 8 | `08-cau-vong-anh-sang-co-nhieu-mau.md` | soạn xong, chờ `ids`, `validate` (Chơi `row` sáu ô, capstone) |

### Nguồn

- SK-096 (PM 03/12, chế độ tự chạy). Khuôn: `content/discoverer/cay-song-the-nao/` (SK-095, qua validate 0 lỗi và tester) và các lỗi đã sửa ở SK-095.
- Danh mục: `content/syllabus.json` key `introduction-to-light-and-shadows` (#12, tám bài, `source.kind: oak`, Oak Y3 unit thứ sáu). Tên EN, VI tám bài lấy đúng từng chữ ở đó.
- Bản rà Discoverer 20/11 (`docs/discoverer-review-2026-11-20.md`): mục 1 (G1–G5); mục "#12": đạt cả tám bài, bài 6 tên "Bóng đổi theo giờ", đồng hồ mặt trời chỉ làm ví dụ (ở đây: từ `extra` và một `fact`); bảng nối Explorer → Discoverer (E10/1, E10/3 → #12/2, #12/6).
- Ghi chép Oak unit *Introduction to light and shadows* chưa có ở `docs/oak/`: mục tiêu từng bài lấy theo tên lesson Oak trong `syllabus.json` (light-and-seeing, light-sources, opaque-transparent-and-translucent, making-shadows, shadow-size plan/do/review, reflected-light plan/do-and-review) và kiến thức chung của chương trình Y3. Không chép câu chữ, hình, ví dụ, câu quiz của Oak.
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (G1–G5, Hình, luật khung ảnh, Chơi Discoverer, `arrange_board`), SK-076 (`fact`: một câu, tối đa mười từ EN, tối đa một con số, hai nguồn).
- Mức **biết** (cái gì, thế nào): không "refraction", "khúc xạ", "spectrum" làm từ core, "wavelength", "bước sóng", "photon" (mục Chữ cấm).

### Bảng map bài → lesson Oak

| Bài app | Lesson Oak (`syllabus.json`) | Bắt buộc | Ghi chú |
| --- | --- | --- | --- |
| 1 Cần ánh sáng để nhìn thấy | `light-and-seeing` | có | Ý "ánh sáng hắt từ vật vào mắt" ở mức biết |
| 2 Nguồn sáng trong tự nhiên | `light-sources` | có | Chỉ nguồn sáng tự nhiên (G1, G2): Mặt Trời, sét, đom đóm, sinh vật biển, dung nham; không đèn, nến |
| 3 Ánh sáng đi theo đường thẳng | (không) | mở rộng | Bằng chứng nhìn thấy: tia nắng, kẽ lá, không nhìn qua góc được |
| 4 Vật nào cho ánh sáng đi qua? | `opaque-transparent-and-translucent` | có | Vật tự nhiên: băng, cánh chuồn chuồn, lá, sương mù, đá, mai rùa |
| 5 Bóng từ đâu ra? | `making-shadows` | có | Ý "gần nguồn sáng thì bóng to" của nhóm lesson shadow-size đưa vào đây (ý chính ba, Chơi) |
| 6 Bóng đổi theo giờ | `shadow-size-plan`, `-do`, `-review` | có | Góc tự nhiên: bóng đổi theo vị trí Mặt Trời trong ngày; không đo đạc bằng dụng cụ |
| 7 Mặt hồ, gương và ánh sáng phản chiếu | `reflected-light-plan`, `-do-and-review` | có | Mặt hồ là ví dụ chính; gương là một ô (tên bài có "gương") |
| 8 Cầu vồng: ánh sáng có nhiều màu | (không) | mở rộng | Bài ôn cuối, capstone |

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A2 · B2 · C3 · D2 · E2 = mười một điểm, Mức 3.** Khớp `level: 3` của danh mục.

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 2 | Bóng, tia nắng, cầu vồng, mặt hồ phản chiếu thấy được; "ánh sáng đi vào mắt", "tách màu" không thấy được nhưng có bằng chứng nhìn thấy (tia nắng thẳng, lăng kính). Không mô hình tia, không bước sóng. |
| B. Kiến thức nền | 2 | Explorer *Bầu trời ngày và đêm* (ngày sáng, đêm tối, Mặt Trời mọc lặn); Discoverer *Hệ Mặt Trời* (Trái Đất tự quay, Mặt Trăng sáng nhờ Mặt Trời, nhật thực), *Đại dương* bài 5 (biển sâu tối, con vật phát sáng). Mỗi chỗ nối một câu ở ô Học hay Khởi động. |
| C. Misconception | 3 | Nhiều quan niệm bền đã được ghi nhận: thấy trong tối đen, bóng có cả khi tối, bóng dài nhất buổi trưa, ánh nắng chỉ một màu. |
| D. Tải từ vựng EN | 2 | Ba từ `core` mỗi bài; ba từ dài (transparent, translucent, opaque) dồn ở bài 4, có giỏ mang đúng tên. |
| E. Kỹ năng khoa học | 2 | So sánh, phân loại, xếp thứ tự; bài 5 nối "đổi một thứ" (khoảng cách) với kết quả (cỡ bóng), không tự thiết kế đo đạc. |

- `prerequisites: [he-mat-troi, cay-song-the-nao]`: Mặt Trăng sáng nhờ Mặt Trời, Trái Đất tự quay (bài 2, 6); lá đón nắng, thử nghiệm công bằng (bài 1, 5).

### Kế hoạch tám bài

Tên EN · VI khớp từng chữ danh mục. `stage`: bài 1 `opener`, bài 2–7 `core`, bài 8 `review` (capstone).

| Bài · file | Tên EN · VI | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- |
| 1 · `01-can-anh-sang-de-nhin-thay.md` | We need light to see · Cần ánh sáng để nhìn thấy | Cần ánh sáng để nhìn · cú thấy khi tối mờ, tối đen thì không ai thấy · ánh sáng hắt từ vật vào mắt | `see_in_total_dark` · chưa đúng | dim, darkness, bounce · pupil | `tarsier_card` |
| 2 · `02-nguon-sang-trong-tu-nhien.md` | Natural light sources · Nguồn sáng trong tự nhiên: Mặt Trời, tia sét, đom đóm | Nguồn sáng tự phát sáng, như Mặt Trời · sét, đom đóm, con vật biển cũng phát sáng · nhiều thứ sáng chỉ hắt lại ánh sáng | `shiny_means_light_source` · chưa đúng | light source, glow, sparkle · lava | `glowworm_card` |
| 3 · `03-anh-sang-di-theo-duong-thang.md` | Light travels in straight lines · Ánh sáng đi theo đường thẳng | Tia nắng thẳng · ánh sáng không rẽ qua góc · lá chắn ánh sáng nên đất rừng tối | `light_goes_round_corners` · **đúng** | straight, block, sunbeam · ray | `sun_dapples_card` |
| 4 · `04-vat-nao-cho-anh-sang-di-qua.md` | What lets light through? · Vật nào cho ánh sáng đi qua? | Trong suốt · trong mờ · chắn sáng | `opaque_means_dark` · chưa đúng | transparent, translucent, opaque · blurry | `glass_frog_card` |
| 5 · `05-bong-tu-dau-ra.md` | Where do shadows come from? · Bóng từ đâu ra? | Bóng hình thành khi vật chắn ánh sáng · bóng có đường viền của vật · gần nguồn sáng thì bóng to | `shadow_without_light` · chưa đúng | shadow, outline, cast · shade | `black_heron_card` |
| 6 · `06-bong-doi-theo-gio.md` | Shadows change during the day · Bóng đổi theo giờ | Mặt Trời như đi ngang trời · Mặt Trời thấp thì bóng dài · Mặt Trời cao thì bóng ngắn | `shadow_longest_at_noon` · **đúng** | noon, length, opposite · sundial | `zero_shadow_day_card` |
| 7 · `07-mat-ho-guong-va-anh-sang-phan-chieu.md` | Reflections in water and mirrors · Mặt hồ, gương và ánh sáng phản chiếu | Mọi vật hắt lại ánh sáng · nước lặng cho hình rõ như gương · sóng gợn, mặt sần làm hình vỡ | `only_shiny_things_reflect` · chưa đúng | reflect, mirror, smooth · ripple | `salt_flat_mirror_card` |
| 8 · `08-cau-vong-anh-sang-co-nhieu-mau.md` | Rainbows: light has many colours · Cầu vồng: ánh sáng có nhiều màu | Ánh nắng là hỗn hợp nhiều màu · giọt mưa tách màu, ta thấy cầu vồng · màu cầu vồng luôn cùng thứ tự | `sunlight_is_one_colour` · chưa đúng | rainbow, mix, split · prism | `moonbow_card` (**`rare`**) |

- **Na nói đúng:** bài 3 và bài 6 (hai bài, không liền nhau, như #11).
- Thẻ `rare`: chỉ bài 8 (capstone).
- Từ `core` "bounce" (bài 1) dùng lại trong chữ bài 2, 7, 8, không làm từ mới lần hai. "rainbow" là từ đời thường ở Explorer (thẻ `rainbow_card` *Thời tiết và các mùa*), bài 8 lấy làm từ `core` vì là tên ý chính.

### Luật chung cho cả tám bài

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba; câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba lựa chọn; `order_sequence` bốn tới năm thẻ.
- Khởi động hai tới ba câu, DOK một, mỗi câu có `recall_from.kind: lesson`, trỏ bài Discoverer; không bài nào có ba câu cùng một format, bài hai câu thì hai format.
- Câu EN tối đa mười từ ở mọi chỗ (câu chính, ví dụ, gợi ý, giải thích, `feedback`, lời nhắn, câu ví dụ từ vựng, `fact`, `objective`, `alt`). `hint` tối đa mười từ và không chứa chữ đáp án.
- Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`; câu `true_false` có `feedback_true` hay `feedback_false`.
- Mọi ô `explore_groups` có `fact` (SK-076): một câu, tối đa mười từ EN, tối đa một con số, không nói lại ý sửa của câu q6; dòng `> [CẦN KIỂM]` có hai nguồn (chưa mở thì ghi "chưa mở", tester mở).
- Mọi câu, lựa chọn, thẻ từ, thẻ xếp thứ tự, giỏ, thẻ Chơi có `image.brief` + `alt.en` + `alt.vi`; ảnh chụp có "Từ khoá tìm ảnh (EN)".
- Ý chính: câu chính của ô Học dùng đúng nguyên câu ý chính.
- G5: mỗi ý có ví dụ ở nhiều nơi trên thế giới (đom đóm, cực quang để ngoài; sa mạc, rừng mưa, cánh đồng muối Bolivia, thác nước); ví dụ gần bé (đom đóm, ruộng, ao có cò) đứng cạnh, không là ví dụ duy nhất.

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ các bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| ánh sáng | light | ánh sáng | |
| ánh nắng | sunlight | ánh nắng; ánh sáng Mặt Trời | Như #11 |
| Mặt Trời | the Sun | Mặt Trời | Viết hoa |
| Mặt Trăng | the Moon | Mặt Trăng; trăng | Viết hoa "Moon" |
| tối mờ | dim | tối mờ; mờ | Từ `core` bài 1 |
| bóng tối hoàn toàn | total darkness | bóng tối hoàn toàn; tối đen | Từ `core` bài 1 `darkness` |
| hắt lại | bounce; bounce off | hắt lại; dội lại | Từ `core` bài 1. Bài 7 thêm "reflect" · "phản chiếu" |
| nguồn sáng | light source | nguồn sáng | Từ `core` bài 2 |
| phát sáng | glow; make light | phát sáng; tự phát sáng | |
| đi thẳng | travel in straight lines | đi theo đường thẳng | |
| chắn | block | chắn; chặn | Từ `core` bài 3 |
| tia nắng | sunbeam | tia nắng | Từ `core` bài 3 |
| trong suốt · trong mờ · chắn sáng | transparent · translucent · opaque | trong suốt · trong mờ · chắn sáng | Từ `core` bài 4. [CẦN KIỂM] tên SGK Việt Nam: "vật trong suốt", "vật trong mờ" (có sách gọi "vật mờ"), "vật chắn sáng" (có sách gọi "vật cản sáng", "vật không trong suốt") |
| bóng | shadow | bóng | Từ `core` bài 5. Không "bóng đen", không "bóng ma" |
| đường viền | outline | đường viền; hình dáng bên ngoài | Từ `core` bài 5 |
| đổ bóng | cast | đổ (bóng) | Từ `core` bài 5 |
| buổi trưa | noon | buổi trưa; giữa trưa | Từ `core` bài 6 |
| phản chiếu | reflect; reflection | phản chiếu; hình phản chiếu | Từ `core` bài 7 |
| gương | mirror | gương | Từ `core` bài 7; gương nguyên, không gương vỡ |
| nhẵn | smooth | nhẵn; phẳng lặng (mặt nước) | Từ `core` bài 7 |
| sóng gợn | ripple | sóng gợn | `extra` bài 7 |
| cầu vồng | rainbow | cầu vồng | Từ `core` bài 8 |
| hỗn hợp · tách | mix · split | hỗn hợp · tách | Từ `core` bài 8 |
| lăng kính | prism | lăng kính | `extra` bài 8 |
| đèn pin | torch | đèn pin | Chỉ trong bài 5 (Chơi, câu q5); "torch" theo chính tả Anh |

### Ranh giới với các nhóm khác

| Ý | Đã dạy ở đâu | #12 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Ban ngày sáng, ban đêm tối; Mặt Trời mọc, lên cao, lặn | Explorer *Bầu trời ngày và đêm* bài 2, 3 (không nói "bóng") | Bài 1 ô đầu, bài 6 ô đầu nhắc một câu; bài 6 dạy **bóng** đổi theo vị trí Mặt Trời | |
| Không nhìn thẳng Mặt Trời | Explorer *Bầu trời ngày và đêm* bài 1 | Bài 2 ví dụ ô Mặt Trời, bài 8 (quay lưng về Mặt Trời mới thấy cầu vồng) | |
| Mắt để nhìn | Explorer *Cơ thể của em* bài 4, 5; Discoverer *Não bộ và giác quan* bài 3 | Bài 1: ánh sáng vào mắt thì mới thấy (mức biết, "lỗ nhỏ" là `extra` pupil) | Cấu tạo mắt, thấu kính: không dạy |
| Mặt Trăng không tự phát sáng | Discoverer *Hệ Mặt Trời* bài 4 | Bài 2 nhắc ở Khởi động w3 và ví dụ ô "Bounced light"; ý mới là mọi vật lấp lánh | |
| Trái Đất tự quay nên có ngày đêm | Discoverer *Hệ Mặt Trời* bài 1 | Bài 6 Khởi động w2; bài 6 chỉ nói "Mặt Trời **như** đi ngang trời" | Vì sao bóng khác nhau theo mùa, vĩ độ: Scientist #3 *Trái Đất chuyển động* |
| Nhật thực, bóng Trái Đất | Discoverer *Hệ Mặt Trời* bài 8 (bóng là từ đời thường) | Bài 3 Khởi động w2; thẻ thưởng bài 3 (đốm nắng lưỡi liềm khi nhật thực) | Bóng Trái Đất tròn làm bằng chứng Trái Đất tròn: Scientist #1 bài 1 |
| Biển sâu tối, con vật phát sáng | Discoverer *Đại dương* bài 5 | Bài 1 Khởi động w3; bài 2 câu q5 (nối lại, không dạy lại) | |
| Sét là tia lửa điện | Discoverer *Thời tiết và thiên tai* bài 2 | Bài 2: sét là một **nguồn sáng** | Điện: không dạy |
| Cầu vồng thấy khi vừa mưa vừa nắng | Explorer *Thời tiết và các mùa* (thẻ `rainbow_card`) | Bài 8: vì sao, ánh nắng nhiều màu, thứ tự màu | Bước sóng, khúc xạ: không dạy ở app (ngoài Scientist hiện có) |
| Màu của sao, năm ánh sáng | — | Không | Scientist #2 |
| Lá đón ánh nắng làm thức ăn | Discoverer *Cây sống thế nào?* bài 3 | Bài 1 Khởi động w2; bài 3 ý ba (lá chắn ánh sáng) | |

### Chữ cấm trong chữ bé nghe

EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú:
- mức hiểu, để sau: "refraction", "refract", "khúc xạ", "wavelength", "bước sóng", "photon", "spectrum" (chỉ được trong `fact` nếu cần, hiện không dùng), "quang phổ", "retina", "võng mạc", "lens", "thấu kính", "angle of incidence", "góc tới";
- G3, an toàn: "laser", "candle", "nến", "fire", "lửa", "flame", "broken mirror", "gương vỡ", "glass" khi nói đồ thuỷ tinh bé cầm (lăng kính chỉ trong ảnh, không rủ bé cầm); không câu nào bảo bé nhìn Mặt Trời, nhìn qua lăng kính về phía Mặt Trời, chiếu đèn vào mắt;
- pháp lý (SK-058): "map", "bản đồ".
- "Torch" · "đèn pin" chỉ ở bài 5 (Chơi, câu q5) và luôn chiếu vào vách, không chiếu vào mắt.

### An toàn (G3)

- Không ô "Cùng người lớn" bắt buộc; không `home_experiment` (Discoverer không có block này).
- Mặt Trời: bài 2 ô "Our Sun" có ví dụ "never look straight at the Sun" · "không bao giờ nhìn thẳng vào Mặt Trời"; bài 6 nói vị trí Mặt Trời qua bóng, không bảo bé nhìn lên tìm Mặt Trời; bài 8 dạy "quay lưng về Mặt Trời mới thấy cầu vồng".
- Không laser, không nến, lửa, không gương vỡ; đèn pin chỉ chiếu vào vách đá (bài 5). Dung nham (bài 2) chỉ là ảnh xa, không rủ đến gần.
- Con vật: không rủ bắt đom đóm, chạm sứa, bắt ếch thuỷ tinh; dơi, cú chỉ ngắm qua ảnh.

### Quy ước hình

1. **Ảnh thật trước.** CC0, PD, PDM, CC BY có ghi công; loại BY-SA, NC, ND, ảnh AI, Pinterest, rawpixel. Mở trang gốc từng ảnh. Ảnh dài phơi sáng đom đóm, ảnh sét, ảnh cầu vồng: chỉ ảnh chụp thật, không ghép, không chỉnh màu mạnh.
2. **Hình vẽ là giấy cắt style E** (như SK-095): lớp giấy chồng, không nét viền, không gradient, màu từ design tokens; brief mở đầu `[hình vẽ]`. **Không mũi tên, không chữ, không số.** Đường đi của ánh sáng: dải giấy mảnh vàng hoe, thẳng, **không có đầu mũi tên**; hay chuỗi khung cùng cảnh có một chấm sáng vàng hoe đổi chỗ (như chấm nước của #11).
3. **Một câu, một kiểu hình.** Không trộn ảnh chụp với giấy cắt trong một câu, một kệ, một bảng Chơi.
4. **Luật ảnh 1–12** của `content/TEMPLATE.md`: cạnh dài từ sáu trăm điểm ảnh; một ảnh tối đa ba chỗ trong một bài; không vừa là lựa chọn câu này vừa là thẻ câu khác trong Quiz; một ảnh hiện một lần trong lượt Khởi động + Quiz; **không người làm chủ thể, không bàn tay** (cả bàn tay cầm lăng kính, cầm đèn pin); không vật có nhãn, chữ; ảnh đúng khoa học (đom đóm là đom đóm thật, không phải đèn; cầu vồng thật thứ tự đỏ ở ngoài, tím ở trong; bóng ngả đúng phía, ngược với nắng); `alt` khớp ảnh thật.
5. **Không dùng:** ảnh Mặt Trời chói trắng giữa khung (chỉ Mặt Trời sát chân trời hay sau mây); ảnh bóng người, bóng tay làm hình con vật; ảnh đèn điện, đèn đường, đèn lồng (G2, không phải tự nhiên); ảnh gương trong nhà tắm, gương có khung chữ; ảnh vệ tinh, bản đồ.

**Danh sách hình giấy cắt** (chi tiết brief ở mục Ghi chú cho hoạ sĩ từng bài):

| Bài | Key | Nội dung |
| --- | --- | --- |
| 1 | `explore_bounce`, câu q4 và bốn thẻ `q4_sun`, `q4_flower`, `q4_bounce`, `q4_eye` | Cùng cảnh: Mặt Trời ở góc, một bông hoa đỏ, một con ếch to ở bên phải nhìn bông hoa; chấm sáng vàng hoe đổi chỗ (ở Mặt Trời, trên cánh hoa, giữa hoa và mắt ếch, trong mắt ếch) |
| 3 | nền Chơi `arrange.background_image` (5:6) | Lát cắt rừng mưa bốn tầng, nắng từ trên |
| 3 | câu q4 và ba lựa chọn `q4_front`, `q4_behind`, `q4_log` | Cú trên cành, tảng đá; chuột ở trước đá, sau đá, trong khúc gỗ rỗng |
| 4 | câu q4 (`single_choice`) và ba lựa chọn `q4_ice`, `q4_leaf`, `q4_shell` | Mặt Trời, một dải nắng thẳng xuống nền đất; một vật nằm trên dải nắng (băng trong, lá mỏng, vỏ ốc dày); **không vẽ vệt dưới đất**, không đèn pin |
| 5 | `explore_closer`; Chơi bốn thẻ `arrange_wall`, `arrange_near_wall`, `arrange_middle`, `arrange_torch` | Đèn pin trên tảng đá chiếu vào vách hang; một con bướm đêm ở bốn khoảng cách (thẻ không vẽ bóng) |
| 5 | câu q4 và bốn thẻ `q4_sunny`, `q4_cloud`, `q4_patch`, `q4_gone` | Một cánh đồng, đám mây trôi qua, vệt bóng mây |
| 5 | hình câu q5 | Con ếch ngồi sát trước đèn pin trên tảng đá, quay lưng về đèn, không vẽ bóng |
| 6 | (bổ sung) | Thẻ Đêm của Chơi: cây không có bóng, đêm không trăng |
| 6 | `explore_path`, `explore_sides`; nền Chơi (5:6) và bốn thẻ `arrange_morning`, `arrange_noon`, `arrange_evening`, `arrange_night`; câu q4 và bốn thẻ `q4_early`, `q4_mid`, `q4_noon`, `q4_late` | Cùng một cái cây giữa đồng; Mặt Trời ở các vị trí; bóng dài, ngắn, ngả hai phía |
| 7 | câu q4 và bốn thẻ `q4_still`, `q4_duck`, `q4_broken`, `q4_calm` | Cùng mặt hồ có cây bên bờ; vịt bay tới, đáp nước, sóng gợn làm vỡ hình, nước lặng lại |
| 8 | Chơi sáu thẻ `arrange_sun`, `arrange_straight`, `arrange_enter`, `arrange_split`, `arrange_bounce`, `arrange_eyes` | Chuỗi cầu vồng: Mặt Trời sau lưng một con thỏ (người xem không là người), màn mưa phía trước, phóng to một giọt mưa, dải màu, cầu vồng |

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" năm tới mười bài trước; "rất xa" hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #11 có bảy mươi sáu bài đang chơi, nên bài n của chủ đề này là bài thứ 76 + n. Vị trí: *Hệ Mặt Trời* 38 tới 45 (bài 1 là 38, bài 4 là 41, bài 8 là 45); *Đại dương* 46 tới 53 (bài 5 là 50); *Nước đổi dạng* 54 tới 60 (bài 6 là 59); *Sông, hồ* 61 tới 67; *Cây sống thế nào?* 68 tới 76 (bài 3 là 70, bài 4 là 71, bài 9 là 76).

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 (77) | `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` (hôm trước), TF "Water lilies have floating leaves to reach the sunlight." · Đúng | `cay-song-the-nao/la-lam-thuc-an-cho-cay` (bảy bài), SC "What do green leaves spread out to catch?" · ánh nắng | `dai-duong/bien-sau-toi-tam` (hai mươi bảy bài, rất xa), TF "Deep down in the sea, it is very dark." · Đúng |
| 2 (78) | bài 1 (hôm trước), TF "In total darkness, no eyes can see." · Đúng | `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (bảy bài), SC "Which bean plant grew in the dark box?" · cây vàng nhợt | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (ba mươi bảy bài, rất xa), TF "The Moon makes its own light." · Sai |
| 3 (79) | bài 2 (hôm trước), TF "A firefly makes its own light." · Đúng | `he-mat-troi/nhat-thuc-va-nguyet-thuc` (ba mươi bốn bài, rất xa), SC "In a solar eclipse, what blocks the Sun?" · Mặt Trăng | — |
| 4 (80) | bài 3 (hôm trước), TF "Light travels in straight lines." · Đúng | `nuoc-doi-dang/suong-may-va-giot-nuoc` (hai mươi mốt bài, rất xa), SC "What is fog made of?" · giọt nước nhỏ | — |
| 5 (81) | bài 4 (hôm trước), SC "Which one is opaque?" · thân cây (mai rùa để cho câu q3) | `cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao` (mười bài), TF "A fair test changes only one thing." · Đúng | — |
| 6 (82) | bài 5 (hôm trước), SC "Which moth makes the biggest shadow?" · bướm gần đèn | `he-mat-troi/trai-dat-tu-quay-ngay-va-dem` (bốn mươi bốn bài, rất xa), TF "Earth spins, so the Sun seems to cross the sky." · Đúng | — |
| 7 (83) | bài 6 (hôm trước), TF "At noon, shadows are shortest." · Đúng | bài 2 (năm bài), SC "Which one makes its own light?" · đom đóm | — |
| 8 (84) | bài 7 (hôm trước), TF "A calm lake can show a clear reflection." · Đúng | bài 3 (năm bài), SC "How does sunlight travel?" · đường thẳng | — |

- Bài 1, 2 ba câu (đủ ba mốc); bài 3–8 hai câu, hai format. Mọi câu trỏ bài Discoverer.
- Bài 5 w2 cách mười bài (mép trên mốc "khoảng một tuần"), chọn vì bài 5 Chơi dựa vào ý "đổi một thứ".

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w1 "Water lilies have floating leaves to reach the sunlight." | Đúng |
| 1 | w3 "Deep down in the sea, it is very dark." | Đúng |
| 1 | q5 "We see the Moon because sunlight bounces off it." | Đúng |
| 1 | q6 `see_in_total_dark` "Owls hunt at night. So owls see in total darkness." | Sai |
| 2 | w1 "In total darkness, no eyes can see." | Đúng |
| 2 | w3 "The Moon makes its own light." | Sai |
| 2 | q5 "Deep sea animals can glow where sunlight never reaches." | Đúng |
| 2 | q6 `shiny_means_light_source` "Snow sparkles brightly in the sun. So snow makes light." | Sai |
| 3 | w1 "A firefly makes its own light." | Đúng |
| 3 | q5 "A cave turns a corner. Sunlight shines past the bend." | Sai |
| 3 | q6 `light_goes_round_corners` "Light goes straight. So the tree hides the owl." | **Đúng** |
| 4 | w1 "Light travels in straight lines." | Đúng |
| 4 | q5 "Muddy water blocks more light than clear water." | Đúng |
| 4 | q6 `opaque_means_dark` "Chalk cliffs are white. So light passes right through them." | Sai |
| 5 | w2 "A fair test changes only one thing." | Đúng |
| 5 | q5 "A frog sits right by a torch. Its shadow is small." | Sai |
| 5 | q6 `shadow_without_light` "Bats live in dark caves. They have shadows there, too." | Sai |
| 6 | w2 "Earth spins, so the Sun seems to cross the sky." | Đúng |
| 6 | q5 "In the morning, a shadow points toward the Sun." | Sai |
| 6 | q6 `shadow_longest_at_noon` "At noon the Sun is high. So my shadow is short." | **Đúng** |
| 7 | w1 "At noon, shadows are shortest." | Đúng |
| 7 | q5 "A heron's reflection comes from light bouncing off water." | Đúng |
| 7 | q6 `only_shiny_things_reflect` "Bark is rough, not shiny. So it reflects no light." | Sai |
| 8 | w1 "A calm lake can show a clear reflection." | Đúng |
| 8 | q5 "To see a rainbow, you face the Sun." | Sai |
| 8 | q6 `sunlight_is_one_colour` "Sunlight looks white. So it has just one colour." | Sai |

- Cả chủ đề: hai mươi sáu câu, mười bốn Đúng, mười hai Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047).

### `multi_choice`: số đáp án đúng (SK-047)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Where could you see nothing at all?" (sâu trong hang; sai: đêm trăng, bình minh, trưa nắng) | một |
| 2 | q3 "Which of these make their own light?" (nấm phát sáng, sóng biển phát sáng; sai: vỏ ốc óng ánh, cột băng lấp lánh) | hai |
| 3 | q3 "Which pictures show light going in straight lines?" (tia nắng qua mây, tia nắng dưới nước, tia nắng vào hang; sai: vỏ ốc xoắn) | ba |
| 4 | q3 "Which let some light through, but look blurry?" (cánh hoa ngược nắng, sương mù; sai: băng trong, mai rùa) | hai |
| 5 | q3 "Which one makes the darkest shadow?" (mai rùa; sai: cột băng, lá mỏng, sương mù) | một |
| 6 | q3 "Which show the Sun is low in the sky?" (bò bóng dài, cây bóng dài trên tuyết, trời hoàng hôn; sai: tảng đá bóng ngắn) | ba |
| 7 | q3 "Which surfaces could show your face clearly?" (vũng nước lặng, mặt băng nhẵn; sai: hồ có gió, đồi cát) | hai |
| 8 | q3 "Where could you see a rainbow?" (bụi nước thác có nắng; sai: hang tối, sa mạc khô, đêm không trăng) | một |

- Phân bổ: một đáp án ba câu, hai đáp án ba câu, ba đáp án hai câu; không số nào quá một nửa (`multi_choice_correct_spread`).

### Thẻ thưởng (bộ mới `set: light_colour`)

Key `light_colour`, tên "Light and colour cards" · "Thẻ ánh sáng và màu sắc" (theo mẫu "… cards" · "Thẻ …" của Quyết định PM SK-096). ios-dev thêm khoá `collectible.set.light_colour`. Key thẻ không trùng thẻ đã có (grep `^### \w+_card$` cả `content/`, 03/12).

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? EN · VI |
| --- | --- | --- | --- | --- |
| 1 | `tarsier_card` Tarsier · Khỉ lùn | common | Giant night eyes · Đôi mắt đêm khổng lồ | Each tarsier eye is as big as its brain. · Mỗi con mắt của khỉ lùn to bằng cả bộ não của nó. |
| 2 | `glowworm_card` Glowworm · Ấu trùng phát sáng | common | Stars on a cave roof · Sao trên trần hang | In some caves, glowworms make the roof look starry. · Trong vài hang động, ấu trùng phát sáng làm trần hang trông như trời sao. |
| 3 | `sun_dapples_card` Sun dapples · Đốm nắng | common | Light through tiny gaps · Nắng lọt qua kẽ lá | During an eclipse, sun spots under trees become crescents. · Khi có nhật thực, đốm nắng dưới tán cây thành hình lưỡi liềm. |
| 4 | `glass_frog_card` Glass frog · Ếch thuỷ tinh | common | See-through belly · Bụng trong suốt | From below, you can see a glass frog's heart beat. · Nhìn từ dưới lên, em thấy được tim ếch thuỷ tinh đang đập. |
| 5 | `black_heron_card` Black heron · Diệc đen | common | Makes its own shade · Tự che bóng râm | It spreads its wings like an umbrella to spot fish. · Nó xoè cánh như chiếc ô để dễ nhìn thấy cá. |
| 6 | `zero_shadow_day_card` Zero shadow day · Ngày không bóng | common | Sun right overhead · Mặt Trời ngay đỉnh đầu | Near the equator, some noons have almost no shadows. · Gần xích đạo, có những buổi trưa gần như không có bóng. |
| 7 | `salt_flat_mirror_card` Salar de Uyuni · Cánh đồng muối Uyuni | common | A mirror after rain · Tấm gương sau mưa | After rain, this salt flat mirrors the whole sky. · Sau mưa, cánh đồng muối này phản chiếu cả bầu trời. |
| 8 | `moonbow_card` Moonbow · Cầu vồng đêm trăng | **rare** | A rainbow at night · Cầu vồng ban đêm | Bright moonlight on waterfall spray can make a pale rainbow. · Ánh trăng sáng chiếu vào bụi nước thác có thể tạo ra cầu vồng nhạt. |

- Tên VI "khỉ lùn", "ấu trùng phát sáng", "ếch thuỷ tinh", "cầu vồng đêm trăng", "ngày không bóng" là biên tập đặt hay theo tên hay gặp, [CẦN KIỂM] tên quen dùng.

### Còn mở

1. *(dev)* Chạy `ids` (file này trước, rồi bài 1 tới 8), gắn `topic_id` và tám `lesson_id` vào `content/syllabus.json` key `introduction-to-light-and-shadows`, rồi `validate --min-app-version 0.3.0 --topic-summary`. Tám bài chưa qua máy lần nào.
2. *(ios-dev)* Bộ thẻ mới `light_colour`: khoá `collectible.set.light_colour`, EN "Light and colour cards", VI "Thẻ ánh sáng và màu sắc".
3. *(chuyên môn, Duy)* `[CẦN KIỂM]` của cả chủ đề; nguồn `fact` chưa mở (tester mở). Chỗ cần xem kỹ: chuỗi đơn giản hoá của cầu vồng (bài 8: vào giọt → tách màu → dội lại → ra mắt); "sương mù là vật trong mờ" (bài 4); bóng của bướm đêm theo khoảng cách (bài 5); ngày không bóng gần xích đạo (bài 6).
4. *(designer)* Ảnh khó tìm hợp giấy phép, xem từng bài và mục Thảo luận của SK-096.
