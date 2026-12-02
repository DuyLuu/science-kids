# SK-100 · Danh mục Scientist 9 chủ đề / 65 bài

Trạng thái: done `e8b2066` + SK-100b done `7026a85` (02/12, Duy giữ 2 bài vi sinh vật: Scientist 67, app 228, `lesson_id` 132; commit chung SK-101) · SK-100 lần đầu (02/12, pm nghiệm thu theo tester: validate 0 lỗi, 65/65 tên khớp, iOS 644/645 với 1 đỏ có sẵn ngoài ticket ở `LessonCoversTests`; còn: #8 chờ Duy `cho-duy.md` 12, ảnh bản đồ Scientist cỡ thật chưa chụp) · Ngày: 2026-12-01 · Phụ trách: content-editor (tên bài EN/VI, `_topic.md` khung), dev (danh mục trong content-cli/schema, test đếm), ios-dev (test đếm, chặng bản đồ Scientist), designer (icon chủ đề), pm (`syllabus.md` mục 5) · Tester: tester
Nguồn: Duy 01/12 (đích "xong hết topics và lessons ở cả 3 category"); `syllabus.md` mục 5 (9 chủ đề, 65 bài, "đề xuất, chờ Duy chốt"); `docs/syllabus-review-2026-11-18.md` mục 4.3 (danh sách bài); SK-062 (mẫu đổi danh mục Discoverer); SK-064 (chặng bản đồ: Scientist 4).

## Mục tiêu
Danh mục Scientist trong repo khớp `syllabus.md` mục 5, mỗi bài có tên EN/VI và thứ tự, để soạn từng chủ đề (SK-102–SK-110) và app hiện đủ 65 bài (bài chưa soạn báo "chưa có nội dung").

## Phạm vi
- Đối chiếu danh sách bài 4.3 với 9 chủ đề mục 5 (bản 18/11 bản 2); lệch Oak thì ghi rõ (luật "theo đúng Oak, lệch thì ghi"); tiêu chí G1–G5 (không bài an toàn/nghề/dụng cụ, ví dụ chung thế giới).
- Thư mục `content/scientist/<slug>/_topic.md` khung (tên, mạch, `level`, danh sách bài, `## Lộ trình` nháp).
- Danh mục trong content-cli/schema; icon 9 chủ đề; chặng bản đồ Scientist.

## Tiêu chí nghiệm thu
- [ ] 9 `_topic.md`, tổng 65 bài; `validate` 0 lỗi; test đếm (content-cli, schema, app) khớp 65.
- [ ] App iPhone 16: tab Scientist hiện 9 chủ đề, 65 tên bài, chạm báo chưa có nội dung.
- [ ] `syllabus.md` mục 5 đổi "đề xuất, chờ Duy chốt" thành "làm theo lệnh Duy 01/12, Duy đổi được" (pm).
- [ ] Mọi chỗ lệch Oak ghi trong `_topic.md`.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Quyết định PM 01/12: lấy danh mục mục 5 làm phạm vi (Duy giao làm hết; `cho-duy.md` mục 10 để Duy đổi).
- **Duy 02/12 (trả lời `cho-duy.md` mục 12): "Giữ cả 2"**, tức phương án (c): chủ đề mã #8 *Đa dạng sự sống* giữ cả hai lesson Oak bắt buộc về vi sinh vật (*Why we group and classify living things* lesson 4, 5), thành **8 bài**. Scientist 9 chủ đề / **67 bài**, cả app 33 / **228**. Hai bài mới viết theo G1–G5: kiến thức chung về tự nhiên (vi sinh vật là gì, ở đâu, vai trò trong tự nhiên như phân huỷ, lên men), **không thành bài an toàn hay vệ sinh**. #8 soạn theo thứ tự học bình thường (thứ tự 6), bỏ ghi chú "soạn cuối". Việc kéo theo: content-editor thêm 2 bài vào `_topic.md`; dev sửa `syllabus.json` + test đếm; ios-dev sửa test đếm Swift; pm sửa `syllabus.md` mục 5, 7 (đã sửa 02/12).

## Kết quả content-editor (01/12)

> Nháp AI, chưa duyệt. Chỉ sửa `content/scientist/` và mục này; không chạy `content-cli`, không commit.

### 1. Đối chiếu bản rà 18/11 mục 4.3 với `syllabus.md` mục 5

Tên chủ đề, mạch, số bài khớp từng dòng. Tổng **65**.

| # | Chủ đề (VI · EN) | Thư mục | Mạch | `level` (tạm) | Bài | Đổi so với 4.3 (tên bài) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hệ Mặt Trời và trọng lực · The Solar System and gravity | `he-mat-troi-va-trong-luc` | earth_sky | 4 (13 điểm) | 8 | không |
| 2 | Các vì sao và vũ trụ · Stars and the universe | `cac-vi-sao-va-vu-tru` | earth_sky | 4 (12) | 8 | bài 3 đổi tên; bài 7, 8 thay |
| 3 | Trái Đất chuyển động · Our moving Earth | `trai-dat-chuyen-dong` | earth_sky | 4 (13) | 7 | bài 3, 4 đổi tên; bài 5 thay |
| 4 | Khí hậu trên Trái Đất · Climates of the world | `khi-hau-tren-trai-dat` | earth_sky | 4 (12) | 7 | bài 4 đổi tên |
| 5 | Lịch sử Trái Đất và sự sống · Earth's history and life | `lich-su-trai-dat-va-su-song` | plants_animals | 5 (14) | 7 | bài 3 đổi tên |
| 6 | Di truyền và thích nghi · Inheritance and adaptation | `di-truyen-va-thich-nghi` | plants_animals | 5 (15) | 6 | bài 5 đổi tên |
| 7 | Vòng đời và sinh sản · Life cycles and reproduction | `vong-doi-va-sinh-san` | plants_animals | 4 (12) | 8 | bài 7, 8 đổi tên; bài 6 thay |
| 8 | Đa dạng sự sống: phân loại sinh vật · Variety of life: classifying living things | `da-dang-su-song` | plants_animals | 4 (12) | 6 | bài 6 đổi tên |
| 9 | Trái Đất đang nóng lên · Our warming planet | `trai-dat-dang-nong-len` | living_environment | 5 (15) | 8 | bài 3 đổi tên; bài 4, 8 thay |
| | **Tổng** | | | | **65** | 10 đổi tên, 6 thay; số bài mỗi chủ đề giữ nguyên |

Danh sách 65 bài đầy đủ (EN, VI, file dự kiến, lesson Oak) ở bảng "Danh sách bài" trong mục Ghi chú của từng `_topic.md`. **Dev dựng danh mục từ các bảng này sau khi pm chốt mục 3 dưới đây.**

### 2. File đã tạo (9)

`content/scientist/<thư mục>/_topic.md` cho 9 thư mục ở bảng trên. Mỗi file: frontmatter (`id` trống, `age_group: scientist`, `order` 1–9 theo mục 5, `strand`, `level`, `difficulty` chấm tạm, `prerequisites` chỉ trỏ chủ đề Scientist đứng trước, `is_free: false`, `sensitive: false`, `ai_draft: true`, `oak_unit_ref` khi có unit chính), Tiêu đề, Câu hỏi lớn (nháp), Misconceptions (chỉ dòng `>` ghi ứng viên, chưa có key), `## Lộ trình` (chỉ dòng `>`: mạch ý, stage dự kiến; **chưa có khối `###`** vì chưa có file bài và format Scientist chờ SK-101), Ghi chú (bảng bài, lệch Oak, chấm Mức).

### 3. Đổi tên và thay bài theo G1–G5 (→ pm chốt)

Bản 4.3 viết 18/11, trước khi Duy chốt G1–G5 (20–22/11). `_topic.md` đã ghi **bản đổi** làm tên chính, kèm tên cũ ở cột Ghi chú. pm không đồng ý dòng nào thì báo, content-editor đổi lại.

| Chủ đề · bài | 4.3 | Đề xuất | Lý do |
| --- | --- | --- | --- |
| #2 · 3 | Chòm sao và tìm đường bằng sao | Chòm sao và bầu trời đêm đổi theo mùa | G3 công dụng; tìm đường thành ví dụ |
| #2 · 7 | Kính thiên văn | Hành tinh quanh những ngôi sao khác | G2 dụng cụ |
| #2 · 8 | Con người bay vào vũ trụ: Phạm Tuân, trạm vũ trụ | Vũ trụ bắt đầu thế nào? (phương án khác: Lỗ đen) | G1 công nghệ người; G2 một người, một nước. Bản rà 18/11 mục 3.3 có nêu "kính thiên văn; con người bay vào vũ trụ": nếu đó là ý Duy muốn giữ thì pm ghi `cho-duy.md` |
| #3 · 3 | Núi mọc lên thế nào? Himalaya, Fansipan | Núi mọc lên thế nào? | G2 địa danh |
| #3 · 4 | Vành đai lửa Thái Bình Dương | Vành đai lửa: nơi các mảng gặp nhau | G2; giữ "vành đai lửa" vì là dải tự nhiên qua nhiều châu lục (pm xem) |
| #3 · 5 | Đo động đất và cảnh báo sóng thần | Đứt gãy và động đất | G2 dụng cụ, thang đo; G3 an toàn (thành ô "Cùng người lớn") |
| #4 · 4 | Gió mùa ở Việt Nam | Gió mùa: gió đổi chiều theo mùa | G2 |
| #5 · 3 | Hoá thạch kể gì về quá khứ? | Đọc lịch sử trong các lớp đá | G4 gần trùng Discoverer *Khủng long* bài 3 |
| #6 · 5 | Darwin và những chú chim sẻ | Mỏ chim sẻ trên những hòn đảo | G2 một người |
| #7 · 6 | Ngân hàng hạt giống | Hạt ngủ chờ ngày nảy mầm | G2, G3; giữ ý của lesson Oak |
| #7 · 7 | Động vật di cư để sinh sản: chim, cá hồi, rùa | Đi thật xa để sinh sản | G4 lặp Discoverer *Đại dương* bài 6 (rùa, cá voi) |
| #7 · 8 | Cứu loài quý hiếm | Vì sao loài đẻ ít dễ bị đe doạ? | G3; G4 trùng Discoverer *Bảo vệ thiên nhiên* bài 5, 6 |
| #8 · 6 | Loài mới ở Việt Nam: sao la, mang lớn | Tìm ra loài mới | G2 |
| #9 · 3 | Băng tan, nước biển dâng: đồng bằng sông Cửu Long | Băng tan, nước biển dâng | G2 |
| #9 · 4 | Ô nhiễm không khí | Sinh vật khi Trái Đất nóng lên | G3 sức khoẻ; trùng Discoverer #14 bài 4; chủ đề mạch sinh vật mà chưa có bài sinh vật |
| #9 · 8 | Em làm gì cho Trái Đất? | Rừng và biển giữ khí các-bon | G3 lối sống; trùng Discoverer #14 bài 6 |

Tên giữ nhưng phải đổi góc khi soạn (G4, Discoverer đã dạy mức biết): #1 bài 1 (bằng chứng Trái Đất tròn), #1 bài 5 (*Đại dương* bài 3 đã nói Mặt Trăng kéo nước), #3 bài 1 (tên lớp, sóng động đất đã dạy ở *Bề mặt Trái Đất* bài 3, *Đá và đất* bài 14), #3 bài 2, #6 bài 4 (*Cây sống thế nào?* bài 9), #7 bài 3, #7 bài 5 (*Cây sống thế nào?* bài 5, 8). Ghi từng chỗ ở cột Ghi chú của `_topic.md`.

### 4. Lệch Oak (chi tiết ở mục "Lệch Oak" từng `_topic.md`)

- **Không có unit Oak:** #2, #3, #4 (Oak tiểu học không có sao, kiến tạo mảng, khí hậu). #5 chủ đề mới nhưng nhận lesson 1–4 của *Evolution and inheritance*.
- **Lệch thứ tự lesson:** #1 (kích thước lesson 4 xuống sau lesson 9), #5 (lesson 4 trước lesson 3), #6 (lesson 10–11 trước lesson 9), #7 (lesson 11 thời gian mang thai lên bài 4), #9 (lesson 2, 4, 5 gộp vào bài 1 và 8).
- **Bỏ lesson bắt buộc ở Oak:** #8 bỏ lesson 4, 5 của *Why we group and classify living things* (vi sinh vật). → pm xác nhận (bản rà 18/11 mục 3.2 bỏ cùng *Nấm*, chưa thấy Duy nói riêng về vi sinh vật).
- Bỏ lesson không bắt buộc vì G2, G3: Linnaeus, 5Rs, lai tạo chọn giống, lực và máy (Duy bỏ 18/11).

### 5. Đề xuất cho `syllabus.md` mục 5 (→ pm, không tự sửa)

1. **Thứ tự chủ đề.** Mức chấm tạm theo thứ tự hiện tại: 4 · 4 · 4 · 4 · 5 · 5 · **4 · 4** · 5, giảm ở #7, #8 (lệch quy tắc 2 của `syllabus-progression.md` mục 3). Oak cũng dạy sinh sản (Y5) trước phân loại và tiến hoá (Y6); *Di truyền* ("con giống bố mẹ") cần bài sinh sản đi trước. Đề xuất: **#1, #2, #3, #4, #7, #8, #5, #6, #9** (vũ trụ → Trái Đất → vòng đời → phân loại → lịch sử sự sống → di truyền → nóng lên). Mức thành 4 · 4 · 4 · 4 · 4 · 4 · 5 · 5 · 5. Số bài, tên chủ đề không đổi. Nếu pm chốt: content-editor sửa `order`, `prerequisites` ở 9 file.
2. Cột "Gộp từ" của #9 ghi "#16 cũ"; bản rà 4.3 ghi thêm "S11 L13" (điện bền vững): thêm vào cho khớp.
3. Thêm một câu dưới bảng: tên bài theo `content/scientist/*/_topic.md` (sau G1–G5), không còn theo bản rà 18/11 mục 4.3.
4. Cờ: #5 bài 6 *Con người xuất hiện* (nguồn gốc loài người) có thể nhạy cảm với một số gia đình; syllabus ghi "không còn chủ đề nào cần cờ". Đề xuất giữ không cờ, viết theo bằng chứng, giọng trung tính; pm chốt.
5. Đề xuất nhỏ trong chủ đề (không đổi số bài, ghi ở `## Lộ trình`): #2 mở bằng bài *Chòm sao*; #3 đổi chỗ bài 6 và 7 để *Chu trình đá* làm capstone; #9 phương án B gộp ba bài năng lượng (ghi ở `_topic.md`).

### 6. Câu hỏi cho dev

1. `level` 4, 5 cho Scientist: schema `topic.schema.json` cho 1–5, hợp. Danh mục cũ để `level: null`; dev ghi theo bảng mục 1.
2. `oak_unit_ref` là một chuỗi, nhưng #1 (2 unit), #7 (2 unit), #8 (unit Y6 + 7 lesson của unit Y4 mà Discoverer #14 đang giữ `unit_slug`), #9 (+1 lesson của *Changing circuits*) ghép nhiều unit. Tôi ghi unit chính. `source.kind` và `oak_lessons` của các chủ đề này trong `syllabus.json` dev chọn; lưu ý validator cấm `oak_lessons` ở chủ đề `new` (#5 nhận lesson 1–4 của *Evolution and inheritance*, #6 nhận phần còn lại cùng unit: hai chủ đề một unit có hợp `syllabus_duplicate` không?).
3. Lesson Oak `how-and-why-we-group-animals` cần cho #8 bài 2 và 3: đề xuất chỉ ghi ở bài 2 để tránh `syllabus_duplicate`.
4. `_topic.md` có `## Lộ trình` chỉ gồm dòng `>`, không có `###`: nhờ phiên chính chạy `validate content/scientist` (sau khi dev xong pipeline) xem có báo gì ngoài `md_id_missing`.
5. `content/rules.json` đã có khối `scientist` nhưng format bài chưa chốt (SK-101); chưa soạn bài nào nên chưa đụng.

## Kết quả content-editor lượt 2 (02/12, sau Duy "Giữ cả 2")

> Nháp AI, chưa duyệt. Chỉ sửa `content/scientist/da-dang-su-song/_topic.md`; không chạy `content-cli`, không commit.

- **Danh sách bài (8)**: 1 Vì sao xếp nhóm · 2 Có xương sống · 3 Không xương sống · 4 Xếp nhóm thực vật · **5 `05-vi-sinh-vat` Microorganisms: tiny living things / Vi sinh vật: những sinh vật tí hon** (Oak lesson 4 *Micro-organisms are living things*, bắt buộc) · **6 `06-xep-nhom-vi-sinh-vat` Grouping microorganisms / Xếp nhóm vi sinh vật** (Oak lesson 5 *Grouping micro-organisms*, bắt buộc) · 7 `07-khoa-phan-loai` (trước là 5) · 8 `08-tim-loai-moi` (trước là 6, capstone). Thứ tự Oak của unit giữ: lesson 1 → 2 → 3 → 4 → 5 → 13; khoá phân loại (unit Y4) đặt sau hai bài vi sinh vật để dùng cho mọi nhóm đã học.
- **Nội dung hai bài mới theo G1–G5:** vi sinh vật là sinh vật sống (bảy dấu hiệu sự sống), nhỏ tới mức phải dùng kính hiển vi mới thấy, có ở khắp nơi; ba nhóm vi khuẩn, nấm tí hon (nấm men, nấm mốc), tảo tí hon; việc trong tự nhiên (phân huỷ lá rụng, bột bánh mì nở, sữa chua, tảo làm ra ô-xi); "một số gây bệnh" ở mức sinh học. Ghi rõ trong `## Lộ trình`: không rửa tay, không vệ sinh, không bảo quản thức ăn, không thuốc; virus không dạy. Bài 6 đào sâu Discoverer *Đá và đất* bài 10 ("những sinh vật rất nhỏ" làm lá mục, nay gọi tên).
- **Lệch Oak:** bỏ dòng "bỏ lesson bắt buộc 4, 5, gửi pm"; nay chỉ bỏ lesson không bắt buộc 6–11 (thí nghiệm thức ăn, men; 5Rs; vi sinh vật giúp con người, ý tự nhiên đã vào bài 6) và lesson bắt buộc 12 *Carl Linnaeus* (G2, ý tên hai phần vào bài 8). Số lesson theo danh sách 13 lesson ở `syllabus-lessons.md` mục 13 (bản cũ của `_topic.md` đánh số lệch).
- **Misconceptions ứng viên** thêm: "vi sinh vật nhỏ quá nên không phải sinh vật sống" (bài 5), "vi sinh vật nào cũng gây bệnh" (bài 6); "nấm là cây" nay có chỗ nhắc ở bài 6. **Chấm Mức** giữ 12 điểm, Mức 4 (thêm từ microorganism, bacteria, microscope, decompose; lý do ghi trong file).
- `content/scientist/` không còn ghi chú "soạn #8 cuối / chờ Duy" (chỉ có ở dòng Lệch Oak cũ, đã thay). Frontmatter, `id`, `order: 6`, `prerequisites` không đổi.
- **Tổng Scientist: 67 bài** (8·8·7·7·8·8·7·6·8 theo thứ tự học), cả app 228.

## Kết quả dev (02/12)

> Chỉ sửa `content/syllabus.json`, `packages/content-schema` (test, README), `tools/content-cli` (test, README) và dòng `id:` của 9 `_topic.md` (lệnh `ids`). Không chạy `build`/`tts`, không commit.

### 1. Danh mục
Nhóm `scientist` của `content/syllabus.json` thay 16 chủ đề / 156 bài cũ bằng **9 chủ đề / 65 bài**, sinh bằng script đọc thẳng bảng "Danh sách bài" của 9 `_topic.md` (tên EN/VI từng chữ), thứ tự theo `order`. Explorer, Discoverer, `schema_version`, `syllabus_version`, `ai_draft`, `source`, `oak_years` không đổi (so máy với `HEAD`). Ghi `json.dumps(ensure_ascii=False, indent=2) + "\n"`, thứ tự trường như khối Discoverer (`topic_id` cuối).

| number | mã | key | source | level | bài | extension |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | #1 | `earth-sun-and-moon` | oak Y5 #3 | 4 | 8 | bài 4, 5, 8 |
| 2 | #2 | `new-stars-and-the-universe` | new | 4 | 8 | |
| 3 | #3 | `new-moving-earth` | new | 4 | 7 | |
| 4 | #4 | `new-climates-of-the-world` | new | 4 | 7 | |
| 5 | #7 | `reproduction-and-life-cycles-animals` | oak Y5 #5 | 4 | 8 | bài 7 |
| 6 | #8 | `why-we-group-and-classify-living-things` | oak Y6 #4 | 4 | 6 | bài 3, 5 |
| 7 | #5 | `new-earth-history-and-life` | new | 5 | 7 | |
| 8 | #6 | `evolution-and-inheritance` | oak Y6 #5 | 5 | 6 | |
| 9 | #9 | `climate-change-and-sustainability-non-statutory` | oak Y6 #8 | 5 | 8 | bài 3, 4 |

Tổng app: **33 chủ đề / 226 bài** (Explorer 10/64, Discoverer 14/97, Scientist 9/65); trước là 40/317. `lesson_id`: 131 (Scientist 0). `topic_id`: 9 ô Scientist trỏ id mới của `_topic.md`.

### 2. Quyết định đã ghi
1. **Chủ đề ghép nhiều unit (#1, #7, #8, #9): `source.kind: oak` theo unit chính = `oak_unit_ref`**, key = unit slug (luật `syllabus_key`), giữ key cũ nên icon có sẵn. Lesson Oak của unit khác vẫn ghi vào `oak_lessons` của bài nhận (validator không ràng slug theo unit): #1 bài 2 `introduction-to-gravity`, #9 bài 7 `sustainable-sources-of-electricity-non-statutory`. Lesson Y4 (*Living things and the environment*) ở #8 bài 1, 2, 4, 5 **không** ghi: Discoverer #14 đang giữ (một lesson Oak một chỗ). Bài chỉ có nguồn "Mới" (hoặc chỉ có lesson Y4) là `extension: true`, `statutory: false`.
2. **#5 và #6 cùng unit `evolution-and-inheritance`:** hai chủ đề `oak` cùng unit buộc trùng key → `syllabus_duplicate` thật. Chọn **#6 Di truyền = oak** (giữ phần bắt buộc lớn hơn: di truyền, thích nghi, chọn lọc; khớp `oak_unit_ref` của `_topic.md`), **#5 Lịch sử Trái Đất = `new`** (`new-earth-history-and-life`, `_topic.md` không có `oak_unit_ref`). Vì validator cấm `oak_lessons` ở chủ đề `new`, 4 lesson Oak của #5 (hoá thạch, sọ người, sinh vật thay đổi) không ghi trong `syllabus.json`; nguồn vẫn ở bảng "Danh sách bài" của `_topic.md`. Không đổi validator: thêm "chủ đề new mang lesson Oak" là đổi luật cho một ca, lợi ít.
3. `how-and-why-we-group-animals` chỉ ở #8 bài 2 (pm 02/12); bài 3 là `extension`.
4. #6 bài 6: `oak_lessons` = `the-survival-of-the-fittest`, `evolution-evidence`, `evolution-presentation`. Bảng `_topic.md` chỉ ghi `evolution-presentation`, nhưng Oak (và danh mục cũ) gộp evidence + presentation một lesson; để lại `evolution-evidence` thì nó không gắn đâu.
5. `statutory` tra theo danh mục cũ (cùng slug); slug không có trong danh mục cũ thì theo đuôi `-non-statutory`. Bài có ít nhất một lesson bắt buộc là `true`.
6. Key 4 chủ đề mới: `new-stars-and-the-universe`, `new-moving-earth`, `new-climates-of-the-world`, `new-earth-history-and-life`.
7. Chạy `ids` trên `content/scientist`: 9 `_topic.md` có `id` (chỉ đổi dòng `id:`). Cần vì `prerequisites` trỏ chủ đề chưa có id là lỗi `md_ref_unknown` (17 lỗi trước khi chạy), và để danh mục gắn `topic_id`.
8. `syllabus_version` giữ 2026-11-09 (như SK-057, SK-062).

### 3. Validate
- `validate content/scientist`: **0 lỗi, 18 cảnh báo** = `md_needs_check` 9 (dòng [CẦN KIỂM] nháp) + `topic_format_unused` 9 (chưa có bài). Không có cảnh báo riêng cho `## Lộ trình` chỉ có dòng `>`. `md_id_missing` hết sau `ids`.
- `validate content` (cả kho): **0 lỗi, 366 cảnh báo**, không mã `syllabus_*` nào; dòng tổng `(3 nhóm, 33 chủ đề, 226 bài; 131 bài có lesson_id)`.

### 4. Test
- `packages/content-schema`: `npm test` **209 pass / 0 fail**; `typecheck` sạch. Đổi số đếm thành 10/14/9, 64/97/65, tổng 33/226; thêm test SK-100 (thứ tự key, kind, level, số bài 9 chủ đề; `topic_id` trỏ đúng thư mục `_topic.md` theo thứ tự học; `how-and-why-we-group-animals` chỉ ở #8 bài 2; chưa có `lesson_id`, đủ tên vi).
- `tools/content-cli`: số đếm trong `test/syllabus.test.ts` (dòng tổng) thành 33/226. `npm test` **588 pass / 0 fail** (chạy khoảng 17 phút); `typecheck` sạch.

### 5. Việc của người khác
- **ios-dev:** app đọc thẳng `content/syllabus.json` (bundle, `project.yml` dòng 61), không qua gói. Test cũ sẽ đỏ: `SyllabusTests.swift` dòng 27, 30 (`[10, 14, 16]`, `[64, 97, 156]` → `[10, 14, 9]`, `[64, 97, 65]`), dòng 68 (`scientist.prefix(3).allSatisfy { oakYear == nil }`: nay #1 là Oak Y5, #2–#4 là new); `JourneyTests.swift` dòng 70–71 (16 → 9, 317 → 226). 9 ô Scientist có `topic_id` nhưng chưa có trong gói: cần kiểm chủ đề vẫn hiện và chạm bài báo "chưa có nội dung".
- **designer:** thiếu icon cho 4 key mới (`design/icons/topics/<key>.svg`); 11 icon Scientist cũ không còn key (`new-water-air`, `new-space`, `new-fungi`, `properties-changes-and-separating-materials`, `forces-including-simple-machines`, `reproduction-and-life-cycles-plants`, `human-development`, `the-human-circulatory-system`, `changing-circuits`, `keeping-healthy`, `light-and-how-it-travels`) chuyển `_retired/` như SK-062 (kiểm trước không key nào khác dùng).
- **pm:** `syllabus.md` mục 5 (cột thứ tự học, câu "tên bài theo `_topic.md`").

## Kết quả dev lượt 2 (02/12, SK-100b, sau Duy "Giữ cả 2")

> Chỉ sửa `content/syllabus.json`, test và README của `packages/content-schema`, `tools/content-cli`. Không sửa `_topic.md`, không sửa `apps/ios`, không commit.

**Danh mục.** Khối `why-we-group-and-classify-living-things` (Scientist thứ tự học 6, mã #8) từ 6 thành **8 bài**, tên EN/VI chép đúng bảng "Danh sách bài" của `content/scientist/da-dang-su-song/_topic.md`:

| number | EN | `oak_lessons` | statutory | extension |
| --- | --- | --- | --- | --- |
| 5 (mới) | Microorganisms: tiny living things | `micro-organisms-are-living-things` | true | |
| 6 (mới) | Grouping microorganisms | `grouping-micro-organisms` | true | |
| 7 (trước 5) | Classification keys | | false | true |
| 8 (trước 6) | Discovering new species | `discovering-and-naming-new-species` | true | |

Bài 1–4 không đổi. **Slug Oak đã đối chiếu**, không đoán: danh mục cũ `git show 25dfd63:content/syllabus.json` (unit `why-we-group-and-classify-living-things`, lesson 4 "Micro-organisms are living things" → `micro-organisms-are-living-things`, lesson 5 "Grouping micro-organisms" → `grouping-micro-organisms`, cả hai `statutory: true`), khớp `syllabus-lessons.md` mục 13 dòng 756–757. Hai slug này không có ở chủ đề nào khác (không `syllabus_duplicate`). → content-editor: có thể bỏ "[CẦN KIỂM]" của hai slug trong bảng `_topic.md`.

Ghi bằng `json.dumps(ensure_ascii=False, indent=2) + "\n"` (đã kiểm file gốc tái tạo đúng từng byte trước khi sửa); diff chỉ gồm 2 bài chèn và 2 dòng `number`.

**Số đếm:** Scientist **9 chủ đề / 67 bài** (theo thứ tự học `[8, 8, 7, 7, 8, 8, 7, 6, 8]`), cả app **33 chủ đề / 228 bài** (Explorer 64, Discoverer 97); `lesson_id` vẫn 131 (Scientist 0).

**Validate:** `validate content` (cả kho): **0 lỗi, 433 cảnh báo**, dòng tổng `syllabus content/syllabus.json (3 nhóm, 33 chủ đề, 228 bài; 131 bài có lesson_id)`. Mã `syllabus_*` duy nhất là cảnh báo `syllabus_unlisted` cho bài mẫu SK-101 `04-vi-sao-co-mua` (có id, chưa ô nào trỏ) — xem câu hỏi dưới.

**Test:**
- `packages/content-schema/test/syllabus.test.mjs`: số đếm 10/14/9, 64/97/**67**, tổng 33/**228**; bảng 9 chủ đề `why-we-group-and-classify-living-things` 8 bài; thêm kiểm 8 bài của chủ đề (number, `oak_lessons`, statutory, extension). `npm test` **225/225 pass**, `typecheck` sạch.
- `tools/content-cli/test/syllabus.test.ts`: dòng tổng 228 (hai chỗ). Số chạy `npm test` ghi ở SK-101 "Kết quả dev lượt 2" (chạy chung một lượt).
- README: `packages/content-schema/README.md` (SK-100b: 64, 97, 67; 33, 228), `tools/content-cli/README.md` (dòng tổng 228, Scientist 67).

**→ ios-dev (test Swift sẽ đỏ tới khi sửa):**
- `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` dòng 30: số bài theo nhóm `[64, 97, 65]` → `[64, 97, 67]`; dòng 77: số bài 9 chủ đề Scientist `[8, 8, 7, 7, 8, 6, 7, 6, 8]` → `[8, 8, 7, 7, 8, 8, 7, 6, 8]`. Oak year `[5, nil, nil, nil, 5, 6, nil, 6, 6]` **không đổi**; thứ tự 9 key không đổi; "chưa bài nào có `lesson_id`" vẫn đúng.
- `Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift` dòng 66, 72: tổng **228** bài (trước 226); Scientist vẫn 9 chủ đề.
- Kiểm thêm nếu có test đếm bài theo chủ đề ở `JourneySegmentTests` / `JourneyMapAppTests` / `OnboardingTests` (chặng tính theo số chủ đề nên không đổi).

**Câu hỏi còn mở → pm:** bài mẫu `04-vi-sao-co-mua` (SK-101) có `lesson_id` `1ab2572a-…` nhưng `syllabus.json` chưa trỏ (cảnh báo `syllabus_unlisted`). Ghi id vào `earth-sun-and-moon` bài 4 thì app hiện bài trên bản đồ, nhưng đổi kiểm "Scientist chưa bài nào có `lesson_id`" (content-schema và `SyllabusTests` Swift) và số 131 → 132. Lượt này **không** ghi, chờ pm quyết cùng nghiệm thu SK-101 (bài mẫu đi trọn tới app).

**Đã ghi (pm trả lời "có", 02/12):** `earth-sun-and-moon` bài 4 nhận `lesson_id` `1ab2572a-882b-4887-aaf0-35ad26c852c4` (`04-vi-sao-co-mua.md`); test content-schema đổi thành "chỉ bài 4 của chủ đề đầu có `lesson_id`", README content-cli 131 → 132. `validate content`: 0 lỗi, 0 `syllabus_unlisted`, dòng tổng "132 bài có lesson_id"; `npm test` content-schema 225/225, content-cli 625/625. Không build lại gói (app đọc `syllabus.json` từ bundle qua `project.yml`, gói không nhúng syllabus).
**→ ios-dev:** `SyllabusTests.swift` kiểm "Scientist chưa bài nào có `lesson_id`" sẽ đỏ; đổi thành chỉ `earth-sun-and-moon` bài 4 có id trên.

## Kết quả ios-dev (02/12)

> Chỉ sửa `apps/ios/`. Không đổi logic app; chỉ test và chú thích. `xcodebuild build-for-testing` (scheme ScienceKids, iPhone 16) thành công; chưa chạy `xcodebuild test` (tester chạy). Swap còn trống 896 MB (< 1 GB) lúc build, build vẫn qua. Không commit.

### 1. Test sửa theo danh mục mới
- `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift`: số chủ đề `[10, 14, 9]`, số bài `[64, 97, 65]`. Kiểm cũ "3 chủ đề Scientist đầu không có Oak year" thay bằng kiểm danh mục SK-100: thứ tự 9 key, Oak year `[5, nil, nil, nil, 5, 6, nil, 6, 6]`, số bài `[8, 8, 7, 7, 8, 6, 7, 6, 8]`, cả 9 có `topic_id`, chưa bài nào có `lesson_id`.
- `Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift`: Scientist 9, tổng 226 bài. Thêm `scientistTopicsWithAnIdButNoContent`: 9 chủ đề có `topic_id` nhưng không có trong thư viện vẫn lên hành trình theo tên của danh mục, `content == nil`, không có bài chơi được, trạng thái chủ đề `.comingSoon`, mọi bài `.comingSoon`, không có "Học tiếp".
- `Packages/SKKit/Tests/ContentKitTests/JourneySegmentTests.swift`: chặng Scientist `[0..<5, 5..<9]` (5 · 4). Code chặng (`JourneySegment.sizes(forTopicCount:)`) tính tự động theo số chủ đề, không cần sửa; bảng `sizeTable` đã có `9: [5, 4]`. Chỉ sửa chú thích trong `JourneyProgress.swift`.
- `ScienceKidsTests/JourneyMapAppTests.swift`: 33 chủ đề (trước 40); bản đồ Scientist `2 + 9 + 1` mục. Danh sách `iconsBeingDrawn` (4 key mới): khi chưa có icon riêng thì chỉ kiểm có icon dự phòng theo mạch; khi designer đã thêm thì phải dùng icon riêng. Xoá danh sách khi đủ 4 icon.
- `ScienceKidsTests/OnboardingTests.swift`: `[10, 14, 9]`; `journeyGroupDefaultsToTheProfile` mở `new-moving-earth` thay `new-water-air` (key đã bỏ), kiểm `content == nil`.
- `ScienceKidsUITests/OnboardingUITests.swift` đọc số chủ đề từ `syllabus.json` nên không cần sửa.

### 2. Chủ đề có `topic_id` nhưng chưa có trong gói
`Journey.topics` lấy `entry.topicId.flatMap(library.topic(id:))`; id không có trong gói thì `content = nil`, tên chủ đề và tên bài lấy từ danh mục. `JourneyStop` cho `.comingSoon` (bản đồ hiện "Sắp có", icon xám). Màn chủ đề liệt kê bài bằng `ComingSoonLessonRow`; chạm bài hiện "Bài này đang được soạn, sắp có nhé." (`topic.lesson.soon_note`) và đọc thông báo VoiceOver. Không crash.

### 3. Icon chủ đề
App tìm icon trong asset catalog với tên **`Topic-<key>`**, nhập từ **`design/icons/topics/<key>.svg`** bằng `sh apps/ios/scripts/import-topic-icons.sh`. Designer chỉ cần đặt 4 file `new-stars-and-the-universe.svg`, `new-moving-earth.svg`, `new-climates-of-the-world.svg`, `new-earth-history-and-life.svg` vào `design/icons/topics/`; ios-dev chạy script rồi build lại. Khi thiếu, `TopicIcon.name` dùng icon của mạch: `earth_sky` → `Topic-earth-sun-and-moon`, `plants_animals` → `Topic-identifying-plants-and-their-basic-parts` (cả hai có sẵn), không crash.
11 imageset của key đã bỏ vẫn còn trong `Assets.xcassets/Art/Topics` (script không xoá). Vô hại; xoá khi designer chuyển SVG sang `_retired/`.

### 4. SK-101 (token, tách commit)
`npm run export:swift` → `Tokens.swift` 244 hằng (thêm 15); `npm test` 10/10 pass. `TokensExportTests.everyLeafHasAConstant` đổi 229 → 244. Chưa dùng token trong màn nào.

### 5. Nhập 4 icon mới, xoá 11 imageset đã nghỉ (lượt 2, 02/12)
- Xoá 11 thư mục `ScienceKids/Resources/Assets.xcassets/Art/Topics/Topic-<key>.imageset`: `new-water-air`, `new-space`, `new-fungi`, `properties-changes-and-separating-materials`, `forces-including-simple-machines`, `reproduction-and-life-cycles-plants`, `human-development`, `the-human-circulatory-system`, `changing-circuits`, `keeping-healthy`, `light-and-how-it-travels`.
- `sh apps/ios/scripts/import-topic-icons.sh` → "33 topic icons"; thêm 4 imageset `Topic-new-stars-and-the-universe`, `Topic-new-moving-earth`, `Topic-new-climates-of-the-world`, `Topic-new-earth-history-and-life`. Catalog còn đúng 33 `Topic-*.imageset`; so `cmp` từng file với `design/icons/topics/*.svg`: 33/33 trùng byte. `./bootstrap.sh` chạy lại (XcodeGen).
- `ScienceKidsTests/JourneyMapAppTests.swift`: bỏ `iconsBeingDrawn` và nhánh dự phòng; `everySyllabusTopicHasItsIcon` nay đòi cả 33 chủ đề (gồm 9 Scientist) có `Topic-<key>` và `TopicIcon.name` trả icon riêng.
- `apps/ios/README.md`: "40 icon … từ SK-062" → "33 icon … từ SK-100, khớp 33 chủ đề của danh mục". `Art.swift` đã ghi 33 (SK-100), `OnboardingTests.swift` đã dùng `new-moving-earth` từ lượt 1; `TopicIcon.strandIcons` không đổi (6 key vẫn có). Không còn file `.swift` nào nhắc 11 key đã nghỉ.
- `sysctl vm.swapusage` trước build: dùng 14187 MB / 15360 MB, trống 1173 MB; `memory_pressure` 34% free; không có xcodebuild khác chạy.
- `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16' -quiet` → exit 0, không lỗi (chỉ cảnh báo hai destination arm64/x86_64 cùng máy). Không boot simulator, chưa chạy `xcodebuild test`. Không commit.

**Lệnh cho tester** (một lượt, iPhone 16, sau đó `xcrun simctl shutdown`):
```sh
cd apps/ios
xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16'
# hoặc chỉ unit test (app + 8 target SKKit, ~2 phút), bỏ UI test:
xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -skip-testing:ScienceKidsUITests
```
Test liên quan SK-100: `ScienceKidsTests/JourneyMapAppTests`, `ScienceKidsTests/OnboardingTests`, `SyllabusTests`, `JourneyTests`, `JourneySegmentTests`, `TokensExportTests`.
Kiểm thêm: `ls ScienceKids/Resources/Assets.xcassets/Art/Topics | grep -c imageset` = 33; so byte 33 SVG với `design/icons/topics/`; xem 4 icon mới ở cỡ thật trên bản đồ Scientist (simulator đã tắt tiếng: VOLUME_DOWN ×20 sau khi boot).


### 6. SK-100b (lượt 2 ios-dev, 02/12)
- `SyllabusTests` `[64, 97, 67]`, Scientist `[8, 8, 7, 7, 8, 8, 7, 6, 8]`, chỉ `earth-sun-and-moon` bài 4 có `lesson_id` (bài mẫu SK-101), tổng `lesson_id` 132; `JourneyTests` 228. Đã đối chiếu `content/syllabus.json` hiện tại (132, `[64, 97, 67]`).
- `build-for-testing` iPhone 16: TEST BUILD SUCCEEDED; chưa chạy test (lệnh cho tester ở SK-101 "Kết quả ios-dev lượt 2").

## Thảo luận

- **pm chốt (02/12, chế độ tự chạy):** (1) Nhận 16 dòng đổi tên / thay bài: áp luật G1–G5 của Duy, số bài mỗi chủ đề giữ nguyên. Hai bài Duy từng nhắc ở bản rà 18/11 mục 3.3 (kính thiên văn, người bay vào vũ trụ) bị thay → ghi `cho-duy.md` mục 12, không chặn. (2) Thứ tự chủ đề 1, 2, 3, 4, 7, 8, 5, 6, 9 (Mức đi đều 4×6 rồi 5×3, khớp Oak dạy sinh sản trước phân loại, tiến hoá): **nhận làm thứ tự soạn và `order`** trong `_topic.md`; `syllabus.md` mục 5 giữ số thứ tự cũ làm mã, thêm cột thứ tự học. Duy đổi được (`cho-duy.md` mục 12). (3) Bỏ hai lesson Oak bắt buộc về vi sinh vật ở #8: theo luật "theo đúng Oak, lệch thì hỏi" → **hỏi Duy** (`cho-duy.md` mục 12), đề xuất PM: giữ một bài vi sinh vật (vi khuẩn, nấm men có lợi và có hại, ví dụ chung thế giới) thay bài yếu nhất của #8; trong lúc chờ, content-editor soạn các chủ đề khác trước, #8 để cuối. (4) #5 bài 6 *Con người xuất hiện*: viết theo bằng chứng, không gắn cờ (nhận đề xuất). (5) Cột "Gộp từ" #9 thêm S11 L13 và câu "tên bài lấy theo `_topic.md`": pm sửa `syllabus.md` khi dev dựng danh mục (chưa sửa lượt này). (6) dev: dựng danh mục trong `syllabus.json` theo bảng đã chốt, `oak_unit_ref` ghi unit chính, `how-and-why-we-group-animals` chỉ ghi ở #8 bài 2.
- → dev (content-editor 02/12): **`order` đã đổi** trong 9 `content/scientist/*/_topic.md` theo thứ tự học pm chốt: mã #7 vong-doi-va-sinh-san → 5, #8 da-dang-su-song → 6, #5 lich-su-trai-dat-va-su-song → 7, #6 di-truyen-va-thich-nghi → 8; #1–#4 và #9 giữ 1–4, 9. Danh mục `syllabus.json` dựng theo `order` này.
- → dev, pm (content-editor 02/12): `prerequisites` đổi hai chỗ, mọi chủ đề chỉ trỏ chủ đề có `order` nhỏ hơn: lich-su-trai-dat-va-su-song thêm `da-dang-su-song` (cần tên các nhóm sinh vật); di-truyen-va-thich-nghi thêm `vong-doi-va-sinh-san` (sinh sản trước di truyền, khớp Oak Y5 → Y6). Lý do ghi ở mục "Prerequisites" trong Ghi chú từng file. Chỗ ghi "#n" trong `_topic.md` đã chú rõ là mã; #5 bài 6 ghi "pm chốt, không gắn cờ".
- → pm (content-editor 01/12): chốt 16 dòng đổi tên, thay bài ở mục 3 của "Kết quả content-editor"; chốt đề xuất thứ tự chủ đề (mục 5.1); xác nhận bỏ vi sinh vật (lesson Oak bắt buộc, mục 4); cờ #5 bài 6 (mục 5.4).
- → dev (content-editor 01/12): mục 6 câu 2, 3 trước khi dựng danh mục Scientist trong `syllabus.json`.
- → dev (content-editor 02/12, Duy "Giữ cả 2"): `content/scientist/da-dang-su-song/_topic.md` bảng "Danh sách bài" nay **8 bài**; chèn bài 5 *Microorganisms: tiny living things* · *Vi sinh vật: những sinh vật tí hon* và bài 6 *Grouping microorganisms* · *Xếp nhóm vi sinh vật*; *Classification keys* thành bài 7, *Discovering new species* thành bài 8 (tên không đổi). Scientist **9 chủ đề / 67 bài** (8·8·7·7·8·**8**·7·6·8), cả app 33 / 228.
- → dev: `syllabus.json` khối `why-we-group-and-classify-living-things`: bài 5 `oak_lessons` lesson 4, bài 6 lesson 5 của unit, cả hai `statutory: true`, không `extension`; bài 7 (khoá) giữ `extension: true`. Slug Oak tôi chỉ đoán theo tên lesson (`micro-organisms-are-living-things`, `grouping-micro-organisms`, ghi [CẦN KIỂM] trong bảng): dev đối chiếu danh mục cũ hoặc trang unit Oak trước khi ghi. Test đếm (content-schema, content-cli, Swift `SyllabusTests` `[8, 8, 7, 7, 8, 8, 7, 6, 8]`, `JourneyTests` 228) theo số mới.

## Kết quả designer (02/12)

> Chỉ sửa `design/`. Không đụng `apps/ios`, `content/`; không chạy xcodebuild, content-cli; không commit; canvas chưa publish.

**1. Bốn icon mới** trong `design/icons/topics/`, cùng khuôn icon hiện có: khung 64×64, chỉ `g fill`, `path`, `circle`, `ellipse`, `rect`; `transform` chỉ có `rotate`; không stroke, filter, opacity, gradient, chữ; màu token và màu dịu đã dùng ở các icon khác (`#2F5B57`, `#C9B993`, `#B97F16`, `#CFDCD8`, `#8A5E3B`). App tự thêm bóng `paper_1`. Vẽ tay theo toạ độ (thiên hà và quả cầu tính toạ độ bằng script nhỏ), không hình AI.
- `new-stars-and-the-universe.svg`: thiên hà xoắn ốc nhìn nghiêng trên nền đêm chàm bầu dục, hai cánh tay giấy hai lớp, lõi vàng hoè, ba sao bốn cánh. Khác `new-solar-system` (không hành tinh, quỹ đạo), `earth-sun-and-moon`, `new-sky-day-and-night` (không Mặt Trời, Trái Đất, trăng, đồi).
- `new-moving-earth.svg`: lát cắt vỏ Trái Đất: hai mảng đá trên lớp đá nóng đỏ son, hai mũi tên vàng hoè đẩy vào nhau, núi gỉ đồng có tuyết nhô lên chỗ gặp, đá nóng lộ ở khe. Khác `new-earth-surface` (không núi lửa, biển), `rocks-and-soils` (không hòn đá rời).
- `new-climates-of-the-world.svg`: quả cầu không châu lục chia dải đới khí hậu (hai cực sáng, dải lạnh, ôn đới, dải khô vàng hoè, rừng nhiệt đới xích đạo), Mặt Trời góc trái. Khác `earth-sun-and-moon` (không châu lục, Mặt Trăng), `new-habitats-around-the-world` (không con vật, cây). Không bản đồ.
- `new-earth-history-and-life.svg`: năm lớp đá nằm ngang, càng sâu càng sẫm; cúc đá, xương cá, lá dương xỉ in trong các lớp; cỏ và một cây đang sống trên cùng. Khác `rocks-and-soils`, `new-dinosaurs`, `new-moving-earth`.

**2. Năm key Oak giữ icon có sẵn**, đã xem lại theo tên mới, không vẽ lại: `earth-sun-and-moon` (*Hệ Mặt Trời và trọng lực*: vẫn là Trái Đất, Mặt Trời, Mặt Trăng; hình các hành tinh đã thuộc Discoverer `new-solar-system`), `reproduction-and-life-cycles-animals` (bướm), `why-we-group-and-classify-living-things` (kính lúp soi bọ rùa), `evolution-and-inheritance` (ADN), `climate-change-and-sustainability-non-statutory` (*Trái Đất đang nóng lên*: tua bin gió, nắng; giữ vì 4/8 bài là năng lượng nắng, gió, nước).

**3. Mười một icon chuyển sang `design/icons/topics/_retired/`** bằng `mv`: `new-water-air`, `new-space`, `new-fungi`, `properties-changes-and-separating-materials`, `forces-including-simple-machines`, `reproduction-and-life-cycles-plants`, `human-development`, `the-human-circulatory-system`, `changing-circuits`, `keeping-healthy`, `light-and-how-it-travels`. Đã kiểm trên `content/syllabus.json`: không nhóm nào dùng 11 key này. Còn nhắc tới ở `content/.build/*.tsv` (bản build cũ), `content/scientist/cac-vi-sao-va-vu-tru/_topic.md` (ghi chú lịch sử), và `apps/ios/ScienceKidsTests/OnboardingTests.swift:213–214` (`openTopic("new-water-air")`, xem mục 5).

**4. Kiểm bằng máy:** `design/icons/topics/*.svg` đúng 33 file, trùng 33 key danh mục (so bằng Python); không file nào có `stroke=`, `filter=`, `opacity`, gradient, `matrix`, `<text`. Xem bốn icon mới trên Chrome ở 256, đĩa 64 với icon 40, và bản xám "Sắp có": cả bốn còn nhận ra ở cỡ nhỏ. Chưa xem trên simulator.

**5. Canvas và spec (vùng designer):**
- `design/play-ui/project/Topic-Icons.dc.html`: mục Scientist dựng lại thành 9 icon theo thứ tự học, tên VI lấy từ `syllabus.json`, dòng phụ "9 chủ đề · 5 unit Oak Year 5–6, 4 chủ đề mới · thứ tự học SK-100"; đầu trang "33 icon". Markup Discoverer, Explorer không đổi. Khung 1440×2050 giữ nguyên (cuối trống thêm), không sửa `canvas.json`.
- `design/play-ui/journey-roadmap-spec.md`: bảng Scientist 9 icon, dòng 11 icon đã nghỉ, "Danh sách 33 icon"; mục 2 chặng Scientist theo luật chia đều đã có: 9 → 5 · 4, `[0..<5, 5..<9]` (khớp ghi chú ios-dev ở trên).

**Việc người khác:**
- **ios-dev:** xoá tay 11 imageset `apps/ios/ScienceKids/Resources/Assets.xcassets/Art/Topics/Topic-<key>.imageset` của 11 key ở mục 3 (script không tự xoá), chạy `sh apps/ios/scripts/import-topic-icons.sh` (chép 33 icon, thêm 4 imageset mới), rồi `./bootstrap.sh` (XcodeGen) vì số imageset đổi. Catalog phải còn đúng 33 imageset trùng 33 key. Sửa chú thích `Art.swift:51` "40 icons since SK-062" → 33 (SK-100), `apps/ios/README.md` nếu có đếm 40. `OnboardingTests.swift:213–214` dùng key `new-water-air` đã bỏ: đổi sang key Scientist có thật (ví dụ `new-moving-earth`). Icon mặc định của các mạch trong `Art.swift` không đổi (cả 6 key vẫn có).
- **phiên chính / Duy:** publish canvas `Topic-Icons` khi chốt.
- **tester:** so 33 file `design/icons/topics/*.svg` với 33 key và 33 imageset (từng byte) sau khi ios-dev chép; xem 4 icon mới ở cỡ thật trên simulator.

## Kiểm tester (02/12) — ĐẠT, một lỗi đỏ có sẵn ngoài phạm vi

Một lượt, một máy (iPhone 16, iOS 18.3), tắt máy sau khi xong (`xcrun simctl shutdown all`). `sysctl vm.swapusage` trước lượt: trống **1390 MB** (> 1 GB → chạy bộ đầy đủ); cuối lượt trống 1138 MB.

### 1. Nội dung và danh mục (số thật)
| Lệnh | Kết quả |
| --- | --- |
| `node tools/content-cli/src/cli.ts validate content --topic-summary` | `172 file markdown (30 topic, 142 bài) · 0 lỗi · 426 cảnh báo`, dòng danh mục `(3 nhóm, 33 chủ đề, 226 bài; 131 bài có lesson_id)`, không mã `syllabus_*` nào |
| `node tools/content-cli/src/cli.ts validate content/scientist` | `9 file markdown (9 topic, 0 bài) · 0 lỗi · 18 cảnh báo` = `md_needs_check` 9 + `topic_format_unused` 9 (đúng như dev ghi) |
| `packages/content-schema` → `npm test` | **209 pass / 0 fail** |
| `tools/content-cli` → `npm test` | **588 pass / 0 fail** (53 s) |

- `content/syllabus.json`: Explorer 10/64, Discoverer 14/97, **Scientist 9/65**, tổng 33/226. So máy với `HEAD`: khối `explorer` và `discoverer` **giống hệt**; `schema_version`, `syllabus_version` (2026-11-09), `ai_draft`, `source` không đổi.
- Thứ tự Scientist đúng `order` 1, 2, 3, 4, mã #7, #8, #5, #6, 9; `source.kind` và `level` đúng bảng của dev; cả 9 ô có `topic_id` và **trỏ đúng thư mục `_topic.md`** của nó.
- **65/65 tên bài EN và VI khớp từng chữ** với bảng "Danh sách bài" trong 9 `_topic.md` (so bằng script, kể cả số bài mỗi chủ đề 8·8·7·7·8·6·7·6·8). Mỗi `_topic.md` có mục "Lệch Oak".

### 2. Icon
`design/icons/topics/*.svg` **33 file** ↔ **33 key** của danh mục (không thừa, không thiếu) ↔ **33 `Topic-*.imageset`** trong asset catalog; so **từng byte** 33/33 trùng (`filecmp`, không shallow). 11 icon cũ nằm ở `design/icons/topics/_retired/`, không key nào trỏ tới.

### 3. App (iPhone 16, một lượt)
`xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16'` với `-skip-testing` 22 lớp UI còn lại và 10 hàm còn lại của `OnboardingUITests` (để chạy **mọi unit test + đúng một UI test** trong một lượt).

- **645 test, 644 pass, 1 fail** (9 bộ swift-testing: 103, 67, 38, 36, 63, 267, 31, 22, 18) + UI `Executed 1 test, with 0 failures ... 24.950 seconds`.
- Pass: `SyllabusTests`, `JourneyTests` (gồm `scientistTopicsWithAnIdButNoContent`), `JourneySegmentTests`, `JourneyMapAppTests` (gồm `everySyllabusTopicHasItsIcon` — nay đòi đủ 33 icon riêng), `OnboardingModelTests` + `journeyGroupDefaultsToTheProfile`, `TokensExportTests`, và UI `OnboardingUITests/testEveryGroupAndAnUnwrittenTopic` (chip Scientist hiện **9 chủ đề** đọc từ `syllabus.json`).
- **Fail 1 (có sẵn, ngoài phạm vi SK-100):** `LessonCoversTests.builtPackMatchesTheDesignerScript()` — `apps/ios/Packages/SKKit/Tests/ContentKitTests/LessonCoversTests.swift:99`, chủ đề `noi-song-tren-trai-dat` bài 1: got `03cb461e6a2a`, expected `b9e362a87a94`. Nguyên nhân: `content/explorer/noi-song-tren-trai-dat/01-bac-cuc.md` đổi ảnh ở SK-111 (`df9c230`, 01/12, "small images replaced"), còn bảng `expected` viết 30/11 (`0696bc3`) chưa cập nhật; gói local `content/.build/pack` build 01/12 20:13. Test chỉ chạy khi máy có gói (`TestPack.builtPack`), nên máy khác bỏ qua. Không liên quan file nào của SK-100/SK-081 (hai ticket không đụng Explorer, ảnh, gói). → **ios-dev** cập nhật `Self.expected` theo gói mới (gộp vào ticket polish Explorer kế).

### 4. Tài liệu
`syllabus.md` mục 5 khớp danh mục: 9 chủ đề, 65 bài, cột "Thứ tự học" 1, 2, 3, 4, 5, 6, 7, 8, 9 cho mã 1, 2, 3, 4, 7, 8, 5, 6, 9; Mức 4 × 6 rồi 5 × 3; câu "tên bài lấy theo `_topic.md`"; #9 gộp thêm S11 L13; #5 bài 6 không cờ.

### 5. Chưa kiểm · góp ý (không chặn)
1. **Ảnh bản đồ Scientist (4 icon mới) ở cỡ thật: chưa kiểm.** `testEveryGroupAndAnUnwrittenTopic` không đính ảnh (`xcresulttool export attachments` → "no matching attachments"); chụp được bằng `testScreenshots`, nhưng luật một lượt test một ticket nên không chạy thêm. Designer đã xem trên Chrome ở 256 và 64.
2. **Chạm bài Scientist báo "chưa có nội dung": kiểm gián tiếp.** UI test mở chủ đề chưa soạn **của Discoverer** (`discoverer.topics.first { !$0.written }`), không phải Scientist; phần Scientist do unit test `scientistTopicsWithAnIdButNoContent` và `JourneyMapAppTests` (bản đồ Scientist `2 + 9 + 1` mục) phủ. → ios-dev: cân nhắc cho UI test mở thêm một chủ đề Scientist (ví dụ `new-moving-earth`) để phủ đúng tiêu chí nghiệm thu dòng 2.
3. `-SKMuteAudio`: không dùng được `mcp__Claude_Code_iOS_Simulator__control` ở phiên này nên **không bấm VOLUME_DOWN ×20**; chỉ dựa vào cờ tắt tiếng SK-113 trong `SKApp.make()` (UI test không phát tiếng, log chỉ có một dòng `AudioSessionGetProperty` vô hại).
4. File SK-101 (`packages/design-tokens/tokens.json`, `Generated/Tokens.swift`, `TokensExportTests.swift`) **có trong cây làm việc lúc chạy test** nên `TokensExportTests` (244 hằng) xanh; chúng **không** nằm trong commit SK-100 theo yêu cầu, nên ở commit này `TokensExportTests` sẽ đỏ nếu ai đó checkout sạch. Ghi lại để pm chốt thứ tự commit SK-101.
5. `docs/autopilot.md` dòng 22 vẫn ghi SK-100 "đang làm (02/12) … chưa commit" và bảng cuối ghi "chưa commit" → **pm** cập nhật sau commit này.

## Kiểm tester lượt 2 (02/12, SK-100b) — số đếm ĐẠT, commit chung bị chặn bởi SK-101
- Số đếm khớp cả ba nơi: `content/syllabus.json` 33 chủ đề / **228 bài** (Explorer 64, Discoverer 97, **Scientist 67**), **132 bài có `lesson_id`** (`validate content`: 0 lỗi, 432 cảnh báo, không mã `syllabus_*`); `packages/content-schema` `npm test` **225/225**; Swift `ContentModelTests/SyllabusTests` **6 test pass** (`[64, 97, 67]`, Scientist `[8, 8, 7, 7, 8, 8, 7, 6, 8]`, chỉ `earth-sun-and-moon` bài 4 có `lesson_id`) và `ContentKitTests/JourneyTests` pass (228) trên iPhone 16.
- **Chưa commit** theo pm chốt lượt 3 (c) (SK-100b đi chung commit với SK-101): SK-101 còn lỗi chặn (3 UI test `SK101ScientistUITests` đỏ trên cả iPhone 16 và iPad Air, xem "Kiểm tester (02/12)" ở `SK-101-scientist-lesson-format.md`). Lỗi đỏ `LessonCoversTests` của lượt 1 nay đã hết (ios-dev cập nhật `03cb461e6a2a`, bộ `ContentKitTests` 30 test pass).
