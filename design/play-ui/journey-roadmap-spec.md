# Bản đồ hành trình · spec cho ios-dev

Designer · 10/11/2026 · Nguồn: góp ý của Duy 10/11 ("phần road map xấu quá, phải nhìn như road map, mỗi đầu mục sẽ có 1 icon khác nhau"; "đã hoàn thành phần Khủng long… nhưng không có dấu hiệu gì là đã xong"), SK-030 (không khoá), model `JourneyStop` / `JourneyProgress` của ios-dev (10/11).

**Trạng thái:** Duy chọn A, triện lá tre, sao trung bình, "Chặng *n*" không ghi Year (10/11, SK-034); chia chặng đều 4–5 chủ đề (22/11, SK-064, mục 2). Canvas chưa publish. Màn `Discoverer-Home.dc.html` cũ (còn ổ khoá) giữ nguyên trên canvas.

## 1. Artboard

| File (design/play-ui/project) | Khung | Nội dung |
| --- | --- | --- |
| `Discoverer-Home-Roadmap.dc.html` | 390×844, cuộn được | Phương án A · đường quanh co (đề xuất) |
| `Discoverer-Home-Roadmap-B.dc.html` | 390×844, cuộn được | Phương án B · đường mòn sát trái |
| `Discoverer-Home-Roadmap-Full.dc.html` | 390×2628 | A, cả trang cuộn, 14 chủ đề, 3 chặng; vùng bản đồ 2058 |
| `Discoverer-Home-Roadmap-B-Full.dc.html` | 390×2028 | B, cả trang cuộn; vùng bản đồ 1458 |
| `Topic-Icons.dc.html` | 1440×2050 | 33 icon chủ đề, 6 trạng thái chặng, phương án màu triện |

Tình huống vẽ trên artboard (danh mục 22/11 sau SK-062, nội dung thật sau SK-063): chủ đề 1 *Bề mặt Trái Đất* đang học 3/5 (thẻ Học tiếp, bài 4 *Núi lửa*), chủ đề 2 *Khủng long* đã xong 5/5, chủ đề 3–6 chưa học, có bài đã soạn (*Hô hấp* Mức 3 · 0/4 bài, *Não bộ và giác quan* Mức 3 · 0/4 bài, *Thời tiết và thiên tai* Mức 2 · 0/5 bài, *Đá và đất* Mức 3 · 0/14 bài), chủ đề 7–14 "Sắp có". Ba cột mốc: "Chặng 1" "1/5 xong", "Chặng 2" "0/5 xong", "Chặng 3" "0/4 xong"; cờ đích "14 chủ đề · 1 đã xong".

Phần trên bản đồ giữ như app hiện nay: header, thẻ Học tiếp, dòng "Hành trình Year 3 · 14 chủ đề · 2 đã bắt đầu", ba chip nhóm tuổi (SK-030). Thẻ Học tiếp đổi hình minh hoạ: đĩa `TopicPlate` giữ nguyên, ở giữa là icon chủ đề (mục 8) thay cho `TopicGlyph` theo mạch.

*(Lịch sử)* 10/11–21/11 bốn artboard vẽ 17 chủ đề, 3 chặng theo năm Oak (A cao 3000, B 2286). 22/11 (SK-064) vẽ lại theo danh mục SK-062 và luật chặng mới ở mục 2; không còn *Ăn uống lành mạnh* (đã lưu kho ở SK-062). `Topic-Icons.dc.html` đã theo danh mục mới; mẫu "Chưa học" ở đó là *Đá và đất* (Mức 3 · 0/14 bài).

## 2. Dữ liệu

Đã có trong `JourneyStop`: `state` (`done`, `inProgress(done:total:)`, `notStarted`, `comingSoon`), `isCurrent`, `lessonStates`, `doneCount`, `playableCount`, `topic.key`, `topic.level`. Không cần thêm trạng thái.

Cần thêm:

1. **Năm Oak của chủ đề**: `Syllabus.TopicEntry.source.year` (`null` với chủ đề `new-…`), trong app là `JourneyTopic.oakYear: Int?`; chủ đề chỉ có trong nội dung (không có trong danh mục) lấy `nil`. Là dữ liệu danh mục, **không còn dùng để chia chặng** (SK-064).
2. **Sao của chủ đề** (chỉ để hiện, không phải luật mới ở server): lấy từ `lessonStates` các bài `.done(stars:)`. Số sao = làm tròn xuống trung bình sao các bài, 0–3 (Duy 10/11, SK-034).
3. **Chặng** (tính trong app, thuần, dễ test; Duy chốt 22/11 theo PM, SK-064; Android làm theo đúng luật này). Từ đây "chặng" là một nhóm chủ đề có cột mốc; mục 3–7 gọi mỗi chủ đề trên đường là "chặng" theo nghĩa điểm dừng (đĩa).
   - *N* = số chủ đề trên hành trình của nhóm (mọi `JourneyStop`, kể cả chủ đề chỉ có trong nội dung). *N* = 0: không có chặng.
   - Số chặng *k* = ⌈*N* / 5⌉: tối đa 5 chủ đề một chặng, ít chặng nhất có thể.
   - Chia đều: mỗi chặng ⌊*N* / *k*⌋ chủ đề; phần dư *r* = *N* mod *k* cộng cho *r* chặng **đầu**, mỗi chặng thêm 1. Các chặng chênh nhau tối đa 1, chặng trước không nhỏ hơn chặng sau.
   - Giữ thứ tự hành trình. Không nhìn `oakYear`, mạch, mức hay trạng thái của chủ đề. Đánh số 1…*k*; mỗi chặng biết `stopRange`, `doneCount` (số chủ đề `state == .done`) và `topicCount`.
   - Nhãn cột mốc: "Chặng *n*" và "*x*/*y* xong" (mục 6, 12); không ghi năm Oak hay năm học.

   | *N* | Chặng | *N* | Chặng |
   | --- | --- | --- | --- |
   | 0 | không có | 10 | 5 · 5 (**Explorer**) |
   | 1–5 | *N* (một chặng) | 11 | 4 · 4 · 3 |
   | 6 | 3 · 3 | 12 | 4 · 4 · 4 |
   | 7 | 4 · 3 | 13 | 5 · 4 · 4 |
   | 8 | 4 · 4 | 14 | 5 · 5 · 4 (**Discoverer**) |
   | 9 | 5 · 4 (**Scientist**, từ SK-100) | 15 | 5 · 5 · 5 |
   | | | 16 | 4 · 4 · 4 · 4 (Scientist cũ, trước SK-100) |
   | | | 17 | 5 · 4 · 4 · 4 |

   Kết quả với danh mục 02/12 (33 chủ đề, sau SK-100; Explorer, Discoverer như 22/11):

   | Nhóm | *N* | Chặng | `stopRange` | `topicCount` |
   | --- | --- | --- | --- | --- |
   | Discoverer | 14 | 3 | `[0..<5, 5..<10, 10..<14]` | `[5, 5, 4]` |
   | Explorer | 10 | 2 | `[0..<5, 5..<10]` | `[5, 5]` |
   | Scientist | 9 | 2 | `[0..<5, 5..<9]` | `[5, 4]` |

   Discoverer: Chặng 1 #1–#5 (*Bề mặt Trái Đất* … *Thời tiết và thiên tai*), Chặng 2 #6–#10 (*Đá và đất*, *Hệ Mặt Trời*, *Đại dương*, *Nước đổi dạng*, *Sông, hồ và vòng tuần hoàn nước*), Chặng 3 #11–#14 (*Cây sống thế nào?* … *Bảo vệ thiên nhiên*). Explorer: Chặng 1 #1–#5, Chặng 2 #6–#10 (#4 *Những nơi sống trên Trái Đất* không còn là chặng riêng, SK-064 Quyết định 6). Scientist (SK-100): Chặng 1 #1–#5 (*Hệ Mặt Trời và trọng lực* … *Vòng đời và sinh sản*, Mức 4), Chặng 2 #6–#9 (*Đa dạng sự sống* … *Trái Đất đang nóng lên*).

   *(Lịch sử)* 10/11–22/11 app gom các chủ đề liền nhau cùng năm Oak thành một chặng (Discoverer 17 chủ đề: 1–5, 6–11, 12–17; sau SK-062 ra 7 chặng `[5, 1, 2, 1, 1, 2, 2]`, Explorer 6 chặng, Scientist 3). Duy bỏ chữ Year ở cột mốc từ 10/11 (SK-034); 22/11 chọn chia đều (SK-062 câu hỏi 1, phương án B; SK-064).

## 3. Trạng thái một chặng

Kích thước cho A; B trong ngoặc. Bóng là token `shadow.*`, màu là `color.role.*` (bảng màu ở `packages/design-tokens/tokens.json`).

| Trạng thái | Khi nào (`JourneyStop`) | Đĩa | Mảnh lót / vòng | Icon | Dấu | Dòng trạng thái |
| --- | --- | --- | --- | --- | --- | --- |
| Đã xong | `state == .done` | 64 (56), `surface_paper` | `shadow.offset_correct` (mảnh lá tre lệch 5, 6) | 44 (40), đủ màu | Triện 28×28, `feedback_correct`, bo `radius.tag`, xoay −8°, góc dưới phải lệch ra (−9, −8), bóng `shadow.stamp`, dấu tích `PaperIcon.check` 17 màu `text_on_accent` | 3 sao 13pt (đầy `state_current`, rỗng `giay_lom_deep`), cách 2, rồi `home.journey.done` "Đã xong · 5/5 bài", `caption_s` đậm 700, màu **`text_primary`** |
| Đang học, thẻ Học tiếp | `isCurrent` | 80 (68), `surface_paper` | `shadow.offset_accent` (mảnh vàng hoè) + vòng bài (mục 4) | 48 (41) | Avatar của bé, mục 5 | `home.journey.learning` "Đang học · 3/5 bài", `caption_s` 700, `text_accent` |
| Đang học, chủ đề khác | `state == .inProgress`, không `isCurrent` | 64 (56), `surface_paper` | `shadow.paper_3` + vòng bài rộng 6, không mảnh lót | 40 (36) | không | `home.journey.learning`, `caption_s`, `text_secondary` |
| Chưa học | `state == .notStarted` | 64 (56), `surface_paper` | `shadow.paper_3` | 44 (40), đủ màu | không | `home.journey.level` "Mức 2 · 0/2 bài" hoặc `home.journey.new`, `caption_s`, `text_secondary` |
| Sắp có | `state == .comingSoon` | 64 (56), `surface_inactive` | `shadow.paper_2` | 44 (40), `.grayscale(1).opacity(0.42)` | không | `home.journey.soon` "Sắp có", `caption_s`, `text_secondary`; tên chủ đề cũng `text_secondary` |

Tên chủ đề: `typography.item_title` (Be Vietnam Pro 16/700), `text_primary` (Sắp có: `text_secondary`). Khoảng cách tên – dòng trạng thái: 2.

**Sửa so với bản đang chạy:** chữ "Đã xong" đang tô `text_correct` (lá tre). Lá tre trên nền điệp chỉ đạt 4,19:1, dưới mức 4,5:1 cho chữ 12pt. Đổi chữ sang `text_primary`; màu lá tre chỉ nằm ở triện và mảnh lót.

Không khoá: mọi chặng là một nút mở màn Chủ đề, kể cả Sắp có.

## 4. Vòng bài của chặng đang học

Vẽ trong khung vuông bằng đĩa (80 ở A). Mỗi bài **đã soạn** là một mảnh hình quạt khuyên (annular sector, tô kín, không stroke):

- bán kính ngoài = đĩa / 2, bán kính trong = ngoài − 7 (chặng "đang học, chủ đề khác": − 6);
- mảnh thứ i (0…n−1) chạy từ góc −90° + i·360°/n + 3,5° tới −90° + (i+1)·360°/n − 3,5° (khe 7° giữa hai mảnh), theo chiều kim đồng hồ từ đỉnh;
- màu theo `lessonStates`: `.done` → `feedback_correct`; bài `JourneyStop.next` → `state_current`; còn lại → `surface_inactive` (không bóng). Bài đang dở (`.inProgress`) cũng là `state_current` nếu nó là `next`;
- mảnh màu có bóng `shadow.paper_1`;
- n lớn (chủ đề tới 19 bài): giữ khe 7° tới n = 12; n > 12 thì khe 4°.

Ô vuông tiến độ ở thẻ Học tiếp dùng đúng ba màu này (đã như vậy ở `LessonSquares`).

## 5. Avatar "em đang ở đây"

Chỉ ở chặng `isCurrent`. Đĩa giấy 40, `surface_paper`, bóng `shadow.paper_2`, trong là `AvatarArt` 34 của hồ sơ. Đặt ở góc trên của đĩa chặng, phía mép màn: chặng bên trái lệch (−14, −30) so với góc trên trái của đĩa; chặng bên phải lệch (+14, −30) so với góc trên phải. Trang trí, ẩn với VoiceOver. Hiện bằng `motion.preset.pop` một lần trong lượt hiện.

## 6. Bố cục phương án A · đường quanh co

Bản đồ tràn hết bề rộng màn (W = 390 trên iPhone, không trừ lề 20 của khung). Toạ độ là tâm đĩa, đơn vị pt, gốc ở mép trên vùng bản đồ.

- Cột: chặng thứ k trên toàn bản đồ (đếm từ 0, không đếm cột mốc) nằm trái nếu k chẵn, phải nếu k lẻ. Trái x = 70, phải x = W − 70.
- Cột mốc và cờ đích nằm giữa: x = W / 2.
- Trục y: cột mốc chặng 1 ở y = 34. Chặng đầu sau cột mốc: +96. Giữa hai chặng: +124. Từ chặng cuối của một chặng lớn tới cột mốc kế: +104. Cờ đích: chặng cuối +110. Chiều cao vùng bản đồ: cờ +54. Ví dụ Discoverer 14 chủ đề, 3 chặng 5 · 5 · 4, W = 390: 34 + (592 + 592 + 468) + 2 × 104 + 110 + 54 = **2058** (một chặng 5 chủ đề = 96 + 4 × 124 = 592; 4 chủ đề = 468); cột mốc ở y = 34, 730, 1426, cờ ở 2004.
- Dynamic Type: bước dọc giữa hai chặng = max(124, chiều cao hàng chữ cao hơn trong hai hàng + 46). Từ `accessibility1` trở lên dùng bố cục B (một bên, chữ rộng hơn).
- Chữ của chặng bên trái nằm bên phải đĩa, canh trái; chặng bên phải có chữ bên trái đĩa, **canh phải**. Khe đĩa – chữ 14. Bề rộng chữ: trái W − 20 − (x + r + 14); phải (x − r − 14) − 20. Với W = 390, đĩa 64: 254.
- Cả hàng (đĩa + chữ) là một `Button`, cao tối thiểu 64, `buttonStyle(.paperPress)`, định danh giữ `home.topic.<key>`.

**Con đường.** Một `Path` đi qua lần lượt các điểm: cột mốc 1, các chặng, cột mốc 2, …, cờ đích. Mỗi đoạn từ P0 = (x0, y0) tới P1 = (x1, y1) là một cubic có tiếp tuyến dọc ở hai đầu, nên đường rời đĩa và vào đĩa theo chiều thẳng đứng, không cắt qua chữ:

```swift
var road = Path()
road.move(to: points[0])
for (a, b) in zip(points, points.dropFirst()) {
    let dy = b.y - a.y
    road.addCurve(to: b,
                  control1: CGPoint(x: a.x, y: a.y + 0.52 * dy),
                  control2: CGPoint(x: b.x, y: b.y - 0.52 * dy))
}
// Dải giấy: một dải đặc rộng 24, không có viền.
road.stroke(Tokens.Role.surfacePaper, style: StrokeStyle(lineWidth: 24, lineCap: .round))
    .paperDropShadow(Tokens.Shadow.paper2)
```

Đây là dải giấy (stroke rộng tạo thành một băng đặc), không phải nét viền quanh hình. Canvas thêm mép rách bằng filter `paperE`; app bỏ mép rách, giữ bóng. Đường vẽ dưới cùng, đĩa và chữ đè lên. Màu đường **không** đổi theo tiến độ: không khoá nên bé có thể xong chặng 9 trước chặng 1, "đoạn đã đi" không có nghĩa.

Gợi ý dựng: một hàm thuần `JourneyMapGeometry.layout(items:width:rowHeights:) -> [CGPoint]` trả tâm từng mục; một `Layout` tuỳ biến đặt các hàng theo tâm đó, và `Path` của đường dùng cùng mảng điểm. Hàm thuần này test được bằng unit test (bước dọc, cột trái/phải, điểm cờ).

**Cột mốc (cột cây số).** Hình 34×46 tâm ở điểm của nó, chân chạm y + 17: thân giấy `surface_paper` (bo 2 ở đáy), mũ bán nguyệt `action_primary` (đỏ son) bán kính 14 và một dải 2 dưới nó, số chặng `typography.number` (Phudu 18/700, canvas vẽ 17/900) màu `text_primary` ở giữa thân, bóng đất là elip 30×7 `giay_lom_deep` dưới chân. Chữ bên phải, bắt đầu ở x = W/2 + 27: dòng 1 "Chặng 2" (`typography.number`, `home.journey.segment`), dòng 2 "0/5 xong" (`caption_s` 700, `text_secondary`, `home.journey.segment_done`). Cả khối là header với VoiceOver (mục 10).

**Cờ đích.** Cột `nau_dat` 4×50, cờ đuôi nheo `action_primary` 30×20, núm `state_current`. Chữ bên phải ở x = W/2 + 45: "Về đích" + "14 chủ đề · 1 đã xong".

**Cảnh bên đường (tuỳ chọn, làm sau cũng được).** Dưới mỗi chặng (trừ chặng ngay trước một cột mốc), ở x = 44 (chặng trái) hoặc W − 44 (chặng phải), y = tâm + 74, đặt một mảnh cảnh nhỏ ~60×24 theo vòng: đồi, ao, bụi cây, ruộng. Chỉ dùng tông giấy lõm (`surface_inactive`, `surface_sunken`, `giay_lom_deep`; ao màu tự nhiên `#CFDCD8`), không có chữ, ẩn với VoiceOver. Mục đích: cho ra cảm giác bản đồ mà không giành mắt với các chặng. Nếu làm, xuất thành 4 SVG nhỏ từ `gen` của designer (xin designer).

## 7. Bố cục phương án B · đường mòn sát trái

- Đĩa 56 (chặng Học tiếp 68). Tâm x xen kẽ 52 / 66 để đường hơi lượn; cột mốc và cờ ở x = 59.
- Trục y: cột mốc 1 ở 26; chặng đầu +70; giữa hai chặng +86 (+94 nếu một trong hai là chặng Học tiếp); chặng cuối tới cột mốc kế +74; cờ +76; cao vùng bản đồ = cờ + 44.
- Chữ luôn bên phải, bắt đầu ở x = 104, rộng W − 124, canh trái. Cột mốc và cờ: chữ một dòng ở x = 104 ("Chặng 2" rồi "0/5 xong" cùng hàng).
- Đường: như A, rộng 20, k = 0,5.
- Không có cảnh bên đường.

B gọn (vùng bản đồ 1458 pt cho 14 chủ đề, 3 chặng; A 2058), tên dài đọc dễ hơn, hợp Dynamic Type lớn và thanh bên iPad; A ra dáng bản đồ hơn, đúng ý "phải nhìn như road map". Duy chọn A (10/11); B dùng từ `accessibility1` (mục 6).

## 8. Icon chủ đề

**File.** `design/icons/topics/<key>.svg`, key theo `content/syllabus.json`. Khung 64×64, chỉ dùng `path`, `circle`, `ellipse`, `rect`, `g fill`, `transform` (rotate, translate), `fill-rule="evenodd"`. Không filter, không `opacity`, không text, không gradient, không clipPath, không `use`, không stroke, nên CoreSVG của Xcode và trình nhập VectorDrawable của Android đều đọc được. Mỗi file 2–4 màu giấy cộng chi tiết nhỏ (mắt, khe). Các ngoại lệ và ghi chú màu có chủ đích: khối băng của `introduction-to-states-of-matter-and-changing-states` là 3 sắc của một mảnh; mắt và vân là chi tiết. `new-habitats-around-the-world` ghép hai nơi sống nên có 6 màu giấy (mặt trời, xương rồng, biển, đồi cát, tảng băng, chim cánh cụt); mặt trước tảng băng, vân cát, mỏ, chân, mắt là chi tiết. `new-weather-and-seasons` có 4 màu giấy (vàng hoè cho mặt trời và lá, mây, cành nâu, hoa đào hồng); mây là 2 sắc của một mảnh (`#E2D4B4` trên, `#D7C8A5` lớp dưới lệch xuống); nhuỵ hoa, gân lá là chi tiết. `new-mountains-rivers-and-seas` có 4 màu giấy (núi gỉ đồng 2 sắc `#3B6E6A` mặt sáng / `#2F5B57` mặt khuất, đồng lúa vàng hoè, sông và biển chàm); luống lúa `#B97F16`, bọt sóng giấy sáng, thuyền (thân nâu đất, buồm đỏ son) là chi tiết. `new-sky-day-and-night` có 5 màu giấy vì ghép ngày và đêm (trời ngày `#CFDCD8`, trời đêm chàm, Mặt Trời và sao vàng hoè, trăng `#F0C873`, đồi gỉ đồng); hai nửa trời là hai mảnh tách nhau 2 pt. Từ SK-062 (22/11): `new-solar-system` có 4 họ màu giấy (quỹ đạo `#C9B993`; vàng hoè cho Mặt Trời và sao Thổ, thân `#F0C873`, vành `#B97F16`; hành tinh đỏ son; hành tinh chàm); vành sao Thổ là hai mảnh, nửa sau nằm dưới thân, nửa trước đè lên thân, xoay bằng `rotate`; dải trên thân sao Thổ là chi tiết. `new-oceans` có 4 màu giấy (mặt biển gỉ đồng, biển sâu chàm với đáy gồ ghề `#24395A`, cá voi `#CFDCD8`, san hô đỏ son); rong `#2F5B57`; bọt sóng, bụng cá voi `#9FBDB8`, mắt và bọt khí là chi tiết. `new-rivers-and-lakes` có 4 màu giấy (đồi và vách đá gỉ đồng 2 sắc; mây 2 sắc như `new-weather-and-seasons`; nước chàm cho mưa, sông, hồ; thác `#CFDCD8`); bóng hồ `#24395A`, bọt và gợn nước là chi tiết. `introduction-to-light-and-shadows` có cầu vồng bốn dải bằng bốn màu token (đỏ son, vàng hoè, gỉ đồng, chàm), nên cả icon 6 màu giấy; cái bóng là dáng người ngả trên mặt đất, liền một mảng (thân, cổ, đầu chồng lên nhau), toạ độ tính sẵn (không dùng `matrix`). `introduction-to-sound`: chim đỏ son 2 sắc (thân `#A93A27`, cánh và đuôi `#6E2216`), ngực `#C9B993` và mắt là chi tiết. `living-things-and-the-environment`: hươu 2 sắc (thân `#D9A066`; chân, tai, đuôi `#B97F16`); đốm lông và mắt là chi tiết.

Màu ngoài bảng token (màu tự nhiên dịu, trộn từ token): `#D98A76` hồng (não, hoa đào; đỏ son 45% + giấy 55%), `#CFDCD8` băng/thuỷ tinh (giấy 70% + gỉ đồng 30%; từ SK-062 cả cá voi của `new-oceans` và thác của `new-rivers-and-lakes`), `#9FBDB8`, `#7EA39E` (hai mặt khối băng; `#CFDCD8` và `#9FBDB8` cũng là mặt trên và mặt trước tảng băng của `new-habitats-around-the-world`, `#9FBDB8` là bụng cá voi), `#D9A066` da tay (đã có trên canvas: quả trứng; từ SK-062 cả thân hươu của `living-things-and-the-environment`), `#D7C8A5` (lớp dưới của mây, mặt đá), `#3D352B` (mặt khuất của đá). `#A26E28` (khối gỗ) không còn icon nào dùng (kiểm 22/11).

**Nhập vào app.**

1. Mỗi icon một image set trong `Assets.xcassets/Art/Topics/` (thư mục không bật Provides Namespace): `Topic-<key>.imageset/Topic-<key>.svg` + `Contents.json` như `ArtTopicBowl`:

   ```json
   {
     "images": [{ "filename": "Topic-new-dinosaurs.svg", "idiom": "universal" }],
     "info": { "author": "xcode", "version": 1 },
     "properties": { "preserves-vector-representation": true }
   }
   ```

   Trong Xcode: Attributes inspector → Resizing → **Preserve Vector Data** bật, Scales: **Single Scale**. Không cần PNG.
2. Chép bằng một vòng lặp, chạy lại khi designer sửa icon:

   ```sh
   for f in design/icons/topics/*.svg; do
     k=$(basename "$f" .svg); d="apps/ios/ScienceKids/Resources/Assets.xcassets/Art/Topics/Topic-$k.imageset"
     mkdir -p "$d" && cp "$f" "$d/Topic-$k.svg"
     printf '{\n  "images" : [ { "filename" : "Topic-%s.svg", "idiom" : "universal" } ],\n  "info" : { "author" : "xcode", "version" : 1 },\n  "properties" : { "preserves-vector-representation" : true }\n}\n' "$k" > "$d/Contents.json"
   done
   ```
3. `TopicGlyph` nhận thêm `key`: có asset `Topic-<key>` thì vẽ `Image("Topic-\(key)").resizable().scaledToFit()` với `.paperDropShadow(Tokens.Shadow.paper1)` (như `ArtTopicBowl`); không có (chủ đề chỉ có trong nội dung) thì giữ glyph theo mạch hiện nay. `TopicPlate` (thẻ Học tiếp, hero màn Chủ đề) dùng cùng icon, cỡ 0,53 × đĩa.
4. Icon luôn là trang trí (`accessibilityHidden`); hàng hoặc nút bao ngoài mang nhãn.

Về sau (GĐ 2) có thể chuyển icon vào content pack (`topic.icon`), nhưng hôm nay key danh mục đủ để tra, không cần đổi schema.

**Danh sách 33 icon** (đã vẽ đủ cả ba nhóm; 02/12 SK-100: Scientist 16 → 9 chủ đề, thêm `new-stars-and-the-universe`, `new-moving-earth`, `new-climates-of-the-world`, `new-earth-history-and-life`, bỏ 11 icon (file chuyển sang `_retired/`); 16/11 thêm `new-habitats-around-the-world` cho SK-048; 17/11 SK-050 thêm `new-weather-and-seasons`, bỏ hai icon `seasonal-changes-*`, file cũ chuyển sang `design/icons/topics/_retired/`; 18/11 SK-051 bỏ `growing-plants` (chủ đề gộp vào #7 *Cây quanh em*), file chuyển sang `_retired/`; 19/11 SK-057 bỏ `everyday-materials`, `uses-of-everyday-materials`, `healthy-me` (file chuyển sang `_retired/`, không nhóm nào khác dùng), thêm `new-mountains-rivers-and-seas`, `new-water-around-us`, `new-sky-day-and-night`; *Lớn lên* thành Explorer #8; 19/11 SK-061 bỏ `new-water-around-us` (Duy: nước để Discoverer đào sâu), file chuyển sang `_retired/`, *Bầu trời ngày và đêm* thành Explorer #10; 22/11 SK-062: Discoverer 17 → 14 chủ đề, bỏ sáu icon `introduction-to-the-human-skeleton-and-muscles`, `simple-forces-including-magnets`, `healthy-eating`, `introduction-to-the-human-digestive-system`, `simple-electrical-circuits`, `more-about-food-chains` (file chuyển sang `_retired/`, Explorer và Scientist không dùng key nào trong sáu key này), thêm `new-solar-system`, `new-oceans`, `new-rivers-and-lakes`, vẽ lại bốn icon giữ key nhưng đổi tên chủ đề):

**Discoverer** (14, thứ tự theo `content/syllabus.json` từ SK-062)

| # | key = tên file | Chủ đề | Hình |
| --- | --- | --- | --- |
| 1 | `new-earth-surface` | Bề mặt Trái Đất: núi lửa, động đất, đại dương | núi lửa trên đảo giữa biển |
| 2 | `new-dinosaurs` | Khủng long và Trái Đất thời xa xưa | khủng long cổ dài |
| 3 | `new-breathing` | Hô hấp | hai lá phổi |
| 4 | `new-brain` | Não bộ và giác quan | não nhìn nghiêng |
| 5 | `new-weather` | Thời tiết và thiên tai (Weather and natural hazards; SK-062 bỏ "ở Việt Nam" khỏi tên) | mây giông, sét, mưa (giữ icon: không có hình hay chữ nào gợi Việt Nam; giông và sét nay là bài 2) |
| 6 | `rocks-and-soils` | Đá và đất | đá góc cạnh trên lớp đất |
| 7 | `new-solar-system` | Hệ Mặt Trời (The Solar System; SK-062) | Mặt Trời nửa vòng ở mép trái, hai quỹ đạo giấy, hành tinh đỏ son, hành tinh chàm, sao Thổ có vành (khác `earth-sun-and-moon`: không quả địa cầu, không châu lục, không Mặt Trăng; khác `new-sky-day-and-night`: nhìn từ ngoài vũ trụ, không bầu trời; khác `new-space`: không tên lửa) |
| 8 | `new-oceans` | Đại dương (Oceans; SK-062) | lát cắt biển: mặt nước gỉ đồng có sóng, biển sâu chàm, cá voi (đuôi cong lên, hai thuỳ nằm ngang để không đọc thành con cá), rong và san hô đỏ son trên đáy (khác `new-water-air`: không gió, không sóng cuộn; khác `new-mountains-rivers-and-seas`, `new-earth-surface`, `new-habitats-around-the-world`: nhìn dưới nước, không đất liền, không thuyền, không băng; không bản đồ, không quả địa cầu, không bờ biển) |
| 9 | `introduction-to-states-of-matter-and-changing-states` | Nước đổi dạng: rắn, lỏng, khí (Water changes; SK-062, tên cũ *Các thể của vật chất*) | đá lạnh, giọt nước, hơi nước (giữ icon: đúng ba dạng của nước) |
| 10 | `new-rivers-and-lakes` | Sông, hồ và vòng tuần hoàn nước (Rivers, lakes and the water cycle; SK-062) | mây rơi mưa xuống đồi, sông trên vách đá đổ thành thác xuống hồ (khác `new-mountains-rivers-and-seas`: không núi nhọn, không đồng lúa, không biển, không thuyền; khác `new-weather`: mây sáng nhỏ, không sét; khác #9: không khối băng, không hơi nước) |
| 11 | `what-plants-do-and-what-they-need` | Cây sống thế nào? (How plants live; SK-062, tên cũ *Cây làm gì và cần gì*) | cây non có nụ hoa, lát cắt đất thấy rễ và giọt nước, nắng (vẽ lại 22/11: bỏ chậu để thấy rễ hút nước) |
| 12 | `introduction-to-light-and-shadows` | Ánh sáng, bóng và cầu vồng (Light, shadows and rainbows; SK-062, tên cũ *Ánh sáng và bóng tối*) | nắng, cầu vồng bốn dải, em bé và cái bóng ngả theo dáng người, đầu và thân bóng liền một mảng (vẽ lại 22/11: thêm cầu vồng) |
| 13 | `introduction-to-sound` | Âm thanh quanh ta (Sounds in nature; SK-062, tên cũ *Âm thanh*) | chim nhỏ đậu cành há mỏ hót, sóng âm toả ra (vẽ lại 22/11: bỏ trống trường; âm thanh trong tự nhiên, không nhạc cụ, không loa) |
| 14 | `living-things-and-the-environment` | Bảo vệ thiên nhiên (Caring for nature; SK-062, tên cũ *Sinh vật và môi trường*) | hươu sao đứng dưới gốc cây (vẽ lại 22/11: con vật hoang dã và nơi sống của nó; bỏ đồi và sông cho khỏi trùng #10 và Explorer #9) |

Đã nghỉ ở SK-062 (file trong `_retired/`): `introduction-to-the-human-skeleton-and-muscles` (xương + bắp cơ), `simple-forces-including-magnets` (nam châm chữ U), `healthy-eating` (bát cơm và đôi đũa), `introduction-to-the-human-digestive-system` (thực quản, dạ dày, ruột), `simple-electrical-circuits` (pin nối bóng đèn), `more-about-food-chains` (cá lớn đuổi cá nhỏ). Bản cũ của bốn icon vẽ lại không giữ file; xem trong git (`3d00eeb`).

**Explorer** (10, thứ tự theo `content/syllabus.json`)

| # | key = tên file | Chủ đề | Hình |
| --- | --- | --- | --- |
| 1 | `naming-and-grouping-animals` | Gọi tên và nhóm động vật | gà trống Đông Hồ |
| 2 | `living-things-and-where-they-live` | Sinh vật sống ở đâu? | ếch trên lá súng |
| 3 | `introduction-to-food-chains` | Chuỗi thức ăn | sâu ăn lá |
| 4 | `new-habitats-around-the-world` | Những nơi sống trên Trái Đất | nơi lạnh, nơi nóng: chim cánh cụt trên tảng băng giữa biển, xương rồng trên đồi cát dưới mặt trời (SK-048; không bản đồ, không quả địa cầu) |
| 5 | `new-weather-and-seasons` | Thời tiết và các mùa | nắng sau mây, cành đào nở hoa, một chiếc lá vàng rơi (SK-050; khác `new-weather`: không mây giông, sét, mưa) |
| 6 | `human-body-parts` | Cơ thể của em | bàn tay |
| 7 | `identifying-plants-and-their-basic-parts` | Cây quanh em (Plants around us; từ SK-051 gộp cả *Trồng cây*) | cây ăn quả |
| 8 | `new-life` | Lớn lên (Life cycles; từ SK-053, tên cũ *Sự sống mới*; #8 từ SK-057) | tổ chim, trứng, chim non (giữ icon cũ, hợp tên mới) |
| 9 | `new-mountains-rivers-and-seas` | Núi, sông và biển (Mountains, rivers and seas) | hai đỉnh núi nhọn, sông uốn qua đồng lúa vàng ra biển, thuyền buồm đỏ (SK-057; khác `new-earth-surface`: không núi lửa; khác `living-things-and-the-environment`: núi nhọn chứ không đồi tròn, không cây, không mặt trời; không bản đồ, không bờ biển thật) |
| 10 | `new-sky-day-and-night` | Bầu trời ngày và đêm (The sky by day and night) | bầu trời tròn cắt đôi: nửa ngày xanh nhạt có Mặt Trời, nửa đêm chàm có trăng khuyết và sao, đồi phía dưới (SK-057; khác `earth-sun-and-moon`: không quả địa cầu, nhìn từ mặt đất lên) |

**Scientist** (9, thứ tự học theo `content/syllabus.json` từ SK-100)

| # | key = tên file | Chủ đề | Hình |
| --- | --- | --- | --- |
| 1 | `earth-sun-and-moon` | Hệ Mặt Trời và trọng lực | Mặt Trời, Trái Đất, Mặt Trăng (giữ icon: chủ đề vẫn là Trái Đất, Mặt Trời, Mặt Trăng; Discoverer `new-solar-system` đã có hình các hành tinh) |
| 2 | `new-stars-and-the-universe` | Các vì sao và vũ trụ (SK-100) | thiên hà xoắn ốc nhìn nghiêng trên nền đêm chàm bầu dục, hai cánh tay giấy sáng, lõi vàng, ba sao bốn cánh (khác `new-solar-system`: không hành tinh, không quỹ đạo; khác `earth-sun-and-moon`, `new-sky-day-and-night`: không Mặt Trời, Trái Đất, trăng, đồi) |
| 3 | `new-moving-earth` | Trái Đất chuyển động (SK-100) | lát cắt vỏ Trái Đất: hai mảng đá nâu trên lớp đá nóng đỏ son, hai mũi tên vàng hoè đẩy vào nhau, núi gỉ đồng có tuyết nhô lên chỗ gặp, đá nóng lộ ở khe (khác `new-earth-surface`: không núi lửa, không biển; khác `rocks-and-soils`: không hòn đá rời) |
| 4 | `new-climates-of-the-world` | Khí hậu trên Trái Đất (SK-100) | quả cầu không châu lục chia dải: hai cực sáng, dải lạnh, ôn đới gỉ đồng, dải khô vàng hoè, rừng nhiệt đới xanh đậm ở xích đạo; Mặt Trời góc trái (khác `earth-sun-and-moon`: không châu lục, không Mặt Trăng; khác `new-habitats-around-the-world`: không con vật, không cây) |
| 5 | `reproduction-and-life-cycles-animals` | Vòng đời và sinh sản | bướm (giữ icon) |
| 6 | `why-we-group-and-classify-living-things` | Đa dạng sự sống: phân loại sinh vật | kính lúp soi bọ rùa (giữ icon) |
| 7 | `new-earth-history-and-life` | Lịch sử Trái Đất và sự sống (SK-100) | lát cắt năm lớp đá ngang, càng sâu càng sẫm; cúc đá ở lớp giữa, xương cá ở lớp dưới, lá dương xỉ in ở lớp trên; cỏ và một cây trên cùng (khác `rocks-and-soils`: không hòn đá góc cạnh; khác `new-dinosaurs`: không khủng long; khác #3: lớp nằm ngang, không mảng, không núi) |
| 8 | `evolution-and-inheritance` | Di truyền và thích nghi | chuỗi xoắn ADN (giữ icon) |
| 9 | `climate-change-and-sustainability-non-statutory` | Trái Đất đang nóng lên | tua bin gió trên đồi, nắng (giữ icon: nửa sau chủ đề là năng lượng nắng, gió, nước) |

Đã nghỉ ở SK-100 (file trong `_retired/`, không nhóm nào dùng key): `new-water-air` (sóng nước + gió), `new-space` (tên lửa), `new-fungi` (nấm), `properties-changes-and-separating-materials` (bình tam giác có bọt), `forces-including-simple-machines` (bánh răng), `reproduction-and-life-cycles-plants` (ong và hoa), `human-development` (bé, thiếu niên, người lớn), `the-human-circulatory-system` (tim và mạch máu), `changing-circuits` (bóng sáng + công tắc), `keeping-healthy` (tạ tay và quả táo), `light-and-how-it-travels` (đèn pin chiếu tia sáng).

## 9. Chuyển động

- Lượt hiện (`reveal(order:)`) cho những gì nằm trong màn đầu: header 0, thẻ 1, tiêu đề 2, chip 3, rồi các mục bản đồ theo thứ tự đọc (cột mốc, chặng). Độ trễ của bản đồ bắt đầu 140 ms, mỗi mục +70 ms, chặn ở 420 ms, nên xong trong khoảng 0,5 s. Mục ở dưới màn đầu hiện ngay khi cuộn tới, không chạy lại lượt hiện.
- Triện "Đã xong" đóng bằng `motion.preset.stamp` **chỉ lần đầu** Home thấy chủ đề đó đã xong (vừa học xong quay về); app nhớ tập key đã thấy xong. Các lần sau triện đứng yên. Canvas cho triện đóng mỗi lần mở để minh hoạ.
- Avatar: `pop` một lần.
- Không có chuyển động lặp trên bản đồ. Chuyển động lặp duy nhất của màn vẫn là `nudge` trên nút chơi của thẻ Học tiếp.
- Bấm một hàng: `press`.
- Bật giảm chuyển động: tắt hết, hiện trạng thái cuối.
- Không tự cuộn bản đồ khi mở Home (thẻ Học tiếp đã ở trên cùng).

## 10. Trợ năng

- Mỗi chặng một nút, nhãn = tên chủ đề + trạng thái, ví dụ "Khủng long và Trái Đất thời xa xưa. Đã xong, 5 trên 5 bài, 3 sao"; "Bề mặt Trái Đất: núi lửa, động đất, đại dương. Đang học, đã xong 3 trên 5 bài"; "Hô hấp. Mức 3, đã xong 0 trên 4 bài"; "Hệ Mặt Trời. Sắp có".
- Cột mốc: `.isHeader`, nhãn như app (`home.journey.segment_a11y`) "Chặng 2, đã xong 0 trên 5 chủ đề", để VoiceOver nhảy theo heading.
- Đường, cảnh, avatar, icon, sao: ẩn.
- Thứ tự đọc từ trên xuống, không theo cột trái/phải: đặt các hàng trong cây view theo đúng thứ tự hành trình (hoặc `accessibilitySortPriority` giảm dần theo chỉ số).
- Tương phản: mọi chữ ≥ 4,5:1 trên nền điệp (chữ chính 13,8:1, chữ phụ 7,8:1, đỏ son 5,1:1). Không dùng lá tre cho chữ.
- Vùng chạm: cả hàng, cao ≥ 64 (A) / 56 (B); đĩa không nhỏ hơn 56.

## 11. iPad (regular width)

Chưa dựng artboard; ghi chú ở canvas (`discovererRoadmapIpad`).

- Giữ khung Trang chủ iPad bố cục A (thanh bên `layout.home_sidebar_a` 340 + cột nội dung).
- Nếu Duy chọn **A**: bản đồ chuyển sang cột nội dung, dưới thẻ Học tiếp (phần dưới cột này hiện đang trống). Bề rộng bản đồ tối đa 600 canh giữa; chặng trái x = 70, phải x = W − 70; chữ rộng tối đa 300. Thanh bên giữ 4 tab và thêm danh sách các chặng ("Chặng 1 · 1/5 xong"…); chạm một chặng thì cuộn bản đồ tới cột mốc đó.
- Nếu Duy chọn **B**: đường mòn vừa đúng thanh bên 340, giữ hành trình trong thanh bên như hiện nay, chỉ đổi cách vẽ.
- Vùng chạm không co. Split View hẹp (compact) dùng bố cục iPhone.

## 12. Chuỗi của bản đồ

Đã có trong `Localizable.xcstrings` từ SK-034 (bảng đối chiếu 22/11, SK-064: không key `home.journey.segment*` nào nhắc tới năm, cả VI lẫn EN). Chuỗi trạng thái chủ đề (`done`, `learning`, `level`, `new`, `soon` và bản `_a11y`) xem file chuỗi.

| Key | VI | EN |
| --- | --- | --- |
| `home.journey.segment %lld` | Chặng %lld | Stage %lld |
| `home.journey.segment_done %lld %lld` | %1$lld/%2$lld xong | %1$lld/%2$lld done |
| `home.journey.segment_a11y %lld %lld %lld` | Chặng %1$lld, đã xong %2$lld trên %3$lld chủ đề | Stage %1$lld, %2$lld of %3$lld topics done |
| `home.journey.finish` | Về đích | Finish |
| `home.journey.finish_done %lld` | %lld đã xong | %lld done |
| `home.journey.stars_a11y %lld` | %lld sao | %lld star / %lld stars (plural) |

Dòng dưới cờ đích ghép `home.journey.count %lld` ("%lld chủ đề", EN plural "%lld topic(s)") + " · " + `finish_done`: "14 chủ đề · 1 đã xong". *(Lịch sử)* Bản 10/11 đề xuất thêm `segment_year_done` (dòng "Year 3 · 0/6 xong") và `segment_a11y` bốn tham số có Year; không vào app vì Duy bỏ Year (SK-034).

## 13. Câu hỏi cho Duy

1. **A hay B?** Designer đề xuất A (ra dáng bản đồ, đúng góp ý), B dự phòng cho chữ lớn và thanh bên iPad.
2. **Màu "Đã xong".** Đề xuất lá tre (mảnh lót + triện có tích), như ô bài đã xong ios-dev làm 10/11: trên bản đồ đỏ son đã mang nghĩa "học tiếp / bấm vào đây" (chữ Đang học, nút chơi), triện đỏ son ở chặng xong sẽ tranh với chặng đang học. Phương án đỏ son (như lịch chuỗi ngày, đúng luật cũ "đỏ son cho triện đánh dấu") vẽ ở `Topic-Icons`. Nếu chọn lá tre, đề xuất thêm vai token `color.role.state_done → la_tre` để luật "lá tre chỉ để báo đúng" mở rộng có tên.
3. **Sao của chủ đề.** Ba sao theo trung bình làm tròn xuống (đề xuất, dễ nhìn), hay ghi tổng "14/15 sao", hay bỏ sao ở hành trình.
4. **Tên chặng.** Đã chốt 22/11 (Duy, theo PM): chia đều 4–5 chủ đề một chặng, nhãn "Chặng *n*", không ghi năm, áp cả ba nhóm; luật ở mục 2 ý 3, SK-064. *(Lịch sử: 10/11 Duy bỏ chữ năm ở cột mốc, SK-034; 22/11 hỏi lại ở SK-062 câu hỏi 1 vì luật năm Oak ra 7 chặng cho Discoverer.)*
5. **Cảnh bên đường** (đồi, ao, ruộng): giữ hay bỏ.
6. **Màu tự nhiên ngoài token** trong icon (hồng của não và hoa đào, xanh băng, da tay và lông hươu): chấp nhận hay ép về token (não sẽ thành vàng nhạt, khó nhận ra).
7. Tên chủ đề 1 dài nên thẻ Học tiếp cao 3 dòng (đã ghi ở SK-031: tên đang chờ Duy chốt).
