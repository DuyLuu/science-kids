# SK-156 · Lô 9 Scientist: viết lại #9 *Trái Đất đang nóng lên* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (10/12; pm nghiệm thu; commit `d0fc8f2`; ô `run-vi.sh` phiên chính nhận 10/12) · Ngày: 2026-12-10 · Phụ trách: content-editor (I: bài 01–04 + phần chung `_topic.md`; J: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn:
- `docs/learning-philosophy.md` mục 6: rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn 6.2.
- `content/scientist/trai-dat-dang-nong-len/_topic.md`: Câu hỏi lớn, Misconceptions, Lộ trình (có "Điều tích cực mỗi bài"), Ranh giới, An toàn, Quy ước hình, Thẻ thưởng, Lệch Oak, Chấm Mức.
- Oak unit *Energy and climate change* (`climate-change-and-sustainability-non-statutory`, tám lesson không bắt buộc), cộng lesson 13 của unit *Changing circuits* cho bài 07; đối chiếu `syllabus.md` mục 5 (#9, thứ tự học 9, Mức 5, 8 bài) và mục "Lệch Oak" của `_topic.md`.
- `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127).
- `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist); `docs/audit/sk-125-ra-mau-scientist.md` B6: chính là bài 02 của chủ đề này, chấm mẫu 07/12, trượt 11 K.
- SK-154 (lô 8: luật soạn, bài học quy trình); SK-151, SK-143 (luật nội dung nhạy cảm); SK-110 (soạn gốc chủ đề, "Luật riêng"); SK-150, SK-153 (máy đếm K14 theo `order`).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 8 bài *Trái Đất đang nóng lên* là hiểu, và đọc xong **không sợ**. Mỗi bài có câu hỏi trục, mở bằng thứ quen, nói ý trước rồi mới đặt tên. Các ý khó thấy có so sánh đời thường đúng khoa học:
- than, dầu, khí là sinh vật cổ bị chôn; đốt chúng thì thải khí các-bô-níc;
- khí nhà kính giữ nhiệt như chiếc chăn: không có thì Trái Đất quá lạnh, có quá nhiều thì Trái Đất ấm dần;
- đồ thị đường vẫn đi lên dù có năm tụt xuống;
- băng trên đất liền tan làm nước biển dâng, băng biển tan thì hầu như không;
- sinh vật dời chỗ hoặc đổi thời điểm; san hô bị tẩy trắng vẫn còn sống và hồi phục được;
- nắng, gió, dòng nước mang năng lượng không bao giờ cạn;
- rừng, biển và đất giữ các-bon.

Mỗi bài kết bằng một điều tích cực. Quiz hỏi điều vừa giải thích; lời giải thích nói vì sao và đúng dữ kiện.

## Danh sách bài (8; thứ tự học)

| Bài | File | EN · VI | Oak | Người |
| --- | --- | --- | --- | --- |
| 01 | `01-nhien-lieu-hoa-thach` | Fossil fuels: coal, oil and gas · Nhiên liệu hoá thạch: than, dầu, khí | `fossil-fuels-non-statutory` (+ ý khói của `reducing-air-pollution-non-statutory`) | I |
| 02 | `02-khi-nha-kinh` | Greenhouse gases trap heat · Khí nhà kính giữ nhiệt | `what-carbon-is-non-statutory` | I |
| 03 | `03-bang-tan-nuoc-bien-dang` | Melting ice, rising seas · Băng tan, nước biển dâng | Mới (thí nghiệm băng nổi tan) | I |
| 04 | `04-sinh-vat-khi-trai-dat-nong-len` | Living things in a warming world · Sinh vật khi Trái Đất nóng lên | Mới | I |
| 05 | `05-nang-luong-tu-anh-nang` | Energy from sunlight · Năng lượng từ ánh nắng | `the-sun-as-an-energy-source-non-statutory` | J |
| 06 | `06-nang-luong-tu-gio` | Energy from the wind · Năng lượng từ gió | `the-wind-as-an-energy-source-non-statutory` | J |
| 07 | `07-nang-luong-tu-dong-nuoc` | Energy from moving water · Năng lượng từ dòng nước | `water-as-an-energy-source-non-statutory`; `sustainable-sources-of-electricity-non-statutory` (*Changing circuits* L13) | J |
| 08 | `08-rung-va-bien-giu-carbon` | Forests and oceans store carbon · Rừng và biển giữ khí các-bon | `carbon-capture-non-statutory` (phần tự nhiên), `reducing-our-carbon-footprint-non-statutory` (một ô) | J |

**Thứ tự học:** chủ đề có `order: 9`, là chủ đề cuối của Scientist.
- "Đã học" gồm **mọi chủ đề Scientist có `order` 1–8**, theo mã chủ đề là #1, #2, #3, #4, #7, #8, #5, #6. Cả tám đã viết lại ở lô 1–8. Sau đó tính các bài trước trong chủ đề này.
- Không tính Explorer, Discoverer.

## Phạm vi
- Viết lại 8 bài trên và `_topic.md`, chia việc:
  - **I:** phần chung (Câu hỏi lớn nếu cần, Ranh giới › Trong chủ đề, **An toàn** theo luật nhạy cảm dưới đây, Quy ước hình, Chấm Mức nếu đổi tải từ); misconception và `## Lộ trình` của bài 01–04.
  - **J:** misconception và `## Lộ trình` của bài 05–08.
  - Đọc lại file ngay trước mỗi lần sửa và chỉ sửa khối của mình. Muốn đổi phần chung thì ghi vào Thảo luận.
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 02 bắt đầu từ bảng B6 của bản rà mẫu.
- Bài 08 là capstone: đoạn cuối và Câu hỏi mở trả lời lại Câu hỏi lớn; vòng các-bon nối cả chủ đề.
- Thí nghiệm bài 03 ("Melting floating ice") và bài 07 ("Water from higher up"): giữ, chỉ đổi chữ theo rubric và mục An toàn thí nghiệm của `_topic.md`.
- **Chữ cấm, tên gọi thống nhất:** chủ đề chưa có bảng "Tên gọi thống nhất". I lập bảng trong `_topic.md`, gồm:
  - các-bô-níc / các-bon;
  - nhiên liệu hoá thạch;
  - khí nhà kính;
  - băng biển / băng trên đất liền;
  - tẩy trắng;
  - năng lượng không cạn: dùng một tên, không lẫn "tái tạo" với "sạch".
  
  Bảng có cột "chữ ASR dễ nghe sai", vì máy hay nghe "các-bon/các-bô-níc" thành "carbon", "ghềnh" thành "gành", "sóng" thành "sống". Danh sách chữ cấm ở mục "Luật nội dung nhạy cảm" chép vào `_topic.md` thành mục "Chữ cấm trong chữ bé nghe".
- **Trần K14 = 4** mỗi bài (Scientist).
- **Nợ mang vào (đã mở, của chủ đề này):**
  - `autopilot.md` A5: `trai-dat-dang-nong-len/03` K14 máy **5**. Bài 03 vượt từ khi lô 7 làm `sea ice`, `glaciers` thành từ mới ở đây (SK-151). Cách xử: dạy bằng lời thường hoặc bỏ khỏi bài.
  - `06` K14 máy **6**, vượt trần (SK-154 dev pha A, như HEAD).
  - `01` máy ghi **5** ở cùng bảng nhưng không đánh dấu vượt: dev pha A đo lại trên HEAD `9f58114` và báo rõ.
  - Bảng B6 của bản rà mẫu (bài 02): trượt K1, K2, K3, K5, K6, K7, K11, K12, K13, K15, K16. Có sẵn chỗ tốt nên giữ: so sánh "tấm chăn", câu nối "So these gases are not simply bad".
  - `cho-duy.md` mục 8: 113 clip VI của SK-110 còn cờ. Clip sẽ sinh lại; content-editor đổi đồng nghĩa sớm những chữ máy hay nghe sai.
  - `cho-duy.md` mục 9: các `[CẦN KIỂM]` số liệu của SK-110 (hơn 1 độ; các-bô-níc 2 → 3 phần; rừng và biển hút khoảng một nửa; nước biển dâng khoảng 20 cm; 90 phút nắng; đầm lầy than bùn khoảng 3 %). Mỗi số phải theo luật số liệu dưới đây.
  - `cho-duy.md`: ảnh đầm lầy Lahemaa (Openverse/Flickr, ghi CC BY 2.0) và ảnh thẻ rêu than bùn ("iNaturalist user (no rights reserved)") chưa mở trang gốc. Designer mở trang gốc nếu được. Không mở được thì thay bằng ảnh CC0/PD đã mở được trang gốc, hoặc để nguyên nợ ở `cho-duy.md`.
- **Ảnh: chữ đổi, ảnh giữ.** Chỉ làm ảnh mới khi:
  - lựa chọn Quiz bị thay (K10, K11);
  - thẻ Chơi hay `order_sequence` đổi;
  - đoạn đổi hẳn chủ thể.
  
  Brief ghi trong bài và liệt kê ở Thảo luận (→ designer). Chỉ dùng CC0/PD/CC BY (không BY-SA) hoặc giấy cắt style E; không AI. Theo "Quy ước hình" của `_topic.md`:
  - không bản đồ, không quả địa cầu có châu lục thật;
  - không người, không tay;
  - không logo, không nhãn hiệu trên tua-bin, tấm pin, đập;
  - không cảnh nhà ngập, không con vật chết, gầy hay mắc kẹt.
  
  Ảnh hay thẻ từ của thuật ngữ bị bỏ thì gỡ, sau khi grep `same_as` chéo bài, chéo chủ đề.
- **Pipeline chung với SK-157** (một lần build):
  - dev: `ids` → `validate` → `validate --key-points` → `terms` → đếm ký tự đoạn → `tts` EN → `tts` VI (chạy trên **đầu ra `tts` EN**, tách phiên) → `build` (phẳng + `--split`) → `publish --dry-run` → `check-pack` (phẳng + remote) → `check-bundle`;
  - ios-dev sửa test phụ thuộc chữ bài và test fit;
  - tester kiểm, một lượt iPhone 16 chung, rồi commit.

## Ngoài phạm vi
- Chủ đề khác (Scientist #1–#8, Discoverer). Bài chủ đề khác dùng thuật ngữ bị bỏ thì ghi Thảo luận.
- Đổi thứ tự, tên, số bài. Đổi `format`/DOK, trừ khi bài dựng lại cần (ghi lý do). Đổi dạng Chơi. Đổi cờ `sensitive`, luật app.
- Publish R2, production. Xác nhận giấy phép ảnh cần người mở trình duyệt: để ở `cho-duy.md`.

## Luật nội dung nhạy cảm (bắt buộc; tester đọc cả 8 bài, khối misconception và `fact` thẻ thưởng theo mục này)

**1. Không gây sợ, không gây lo âu về khí hậu.**
- Nói sự thật bằng mốc lớn, ở thì hiện tại hoặc quá khứ. Không dự báo tương lai, cả bằng số lẫn bằng cảnh ("sẽ chìm", "sẽ biến mất", "quá muộn").
- Không dùng "thảm hoạ", "khủng hoảng", "tận thế". Không nói "tuyệt chủng" cho ngày nay.
- Không cảnh hay hình: nhà ngập, người lội nước, con vật chết, gầy yếu, mắc kẹt (kể cả gấu trên tảng băng nhỏ).
- Đoạn nào nói điều xấu thì có câu đỡ ngay trong bài (điều tích cực ở mục Lộ trình `_topic.md`).
- Quiz và Câu hỏi mở không hỏi bé lo gì, sợ gì, "điều tồi tệ nào sẽ xảy ra".
- Không giao cho bé trách nhiệm "cứu Trái Đất".

**2. Không đổ lỗi cho trẻ hay gia đình.**
- Chủ ngữ là "people / con người" nói chung, hoặc chính quá trình ("burning coal, oil and gas").
- Không "you", "your family", "nhà em", "bố mẹ em" làm nguồn khí. Không ví dụ xe nhà, máy lạnh nhà em là thủ phạm.
- Không "lỗi của…", "blame", "guilty". Không đo dấu chân các-bon của bé hay của gia đình.

**3. Không chính trị.**
- Không tên nước, đảng, chính phủ, chính trị gia, công ty, nhãn hiệu. Không hiệp định, hội nghị (Paris, COP), biểu tình hay nhân vật hoạt động.
- **Đổi so với `_topic.md` hiện hành:** nơi thấp nói theo địa lý: châu thổ sông lớn, đảo san hô thấp, bờ biển thấp. **Bỏ tên nước** (Băng-la-đét, Hà Lan).
- Tên vùng tự nhiên được giữ: Grin-len và Nam Cực (nói là khối băng, đảo, lục địa), châu thổ Mê Kông, đảo Thái Bình Dương. Theo G5, châu thổ Mê Kông luôn đứng cạnh một nơi khác.
- Không so nguồn năng lượng "tốt / xấu" theo kiểu tranh luận. Mặt trái của đập (bài 07) nói trung tính, như SK-110.

**4. Số liệu.**
- Chỉ dùng mốc lớn. K16: mỗi đoạn tối đa một số, số phải có mốc bé hình dung được. Nhiệt độ âm có mốc (tủ đá) hoặc bỏ (bản rà mẫu, mục 12).
- Mỗi số về khí hậu (nhiệt độ, khí các-bô-níc, mực nước biển, băng, san hô, năng lượng nắng) có một dòng `> [CẦN KIỂM]` dẫn nguồn **IPCC (AR6), NASA, NOAA hoặc Met Office**: tên trang hoặc báo cáo; chưa mở thì ghi "chưa mở".
- Số đang dẫn nguồn khác (EIA, FAO, NSIDC…): đổi sang một trong bốn nguồn trên, hoặc bỏ số.
- Không dự báo bằng số. Bản VI viết số bằng chữ.

**5. Kết bài bằng hy vọng; hành động trong tầm tay.**
- Đoạn cuối hoặc Câu hỏi mở của mỗi bài có một điều tích cực, ví dụ:
  - thiên nhiên tự che chắn bờ;
  - con người đã đo được, hiểu được;
  - nắng, gió, nước không cạn;
  - rừng, biển giữ các-bon.
- Hành động bé làm được **chỉ ở ô cuối bài 08**, đúng như `_topic.md`:
  - một hoặc hai câu, dạng mời ("We can…", "Em có thể…"), việc nhỏ gắn với tự nhiên (trồng, chăm cây; giữ chỗ cho cây cỏ, chim; dùng vừa đủ);
  - không là ý chính, Quiz không hỏi, không có chữ "phải";
  - không thành bài lối sống, bài an toàn hay bài nghề (G1–G5).

**6. Ranh giới với Scientist #6 (bài 04).**
- Không Lamarck: không "con vật muốn / cố dời đi", không "tiến hoá kịp".
- Sinh vật dời chỗ hoặc đổi thời điểm trong một đời người. Thích nghi qua nhiều thế hệ đã dạy ở #6, không dạy lại.

**7. Grep chữ cấm.** Áp cho chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú.
- EN: "catastrophe", "disaster", "crisis", "emergency", "doom", "too late", "die out", "extinct", "drown", "blame", "fault", "guilty", "your family", "government", "politician", "Paris", "Bangladesh", "Netherlands", "China", "America", "United States", "India".
- VI: "thảm hoạ", "thảm họa", "khủng hoảng", "tận thế", "quá muộn", "tuyệt chủng", "chết đuối", "đổ lỗi", "lỗi của", "gia đình em", "bố mẹ em", "chính phủ", "chính trị", "đảng", "hiệp định", "Băng-la-đét", "Hà Lan", "Trung Quốc", "Mỹ", "Ấn Độ".
- Chỗ còn lại đọc từng chỗ. Chỉ giữ ở câu phủ định hoặc lời Na sai, có lý do, và pm nhận.

## Luật soạn (bắt buộc; chi tiết ở SK-154 mục "Luật soạn", SK-151)

**`id:` và `version`**
- Giữ `id:` của bài, khối, câu, lựa chọn còn dùng. Khối mới để `id:` trống; dev chạy `ids`.
- `version` (SK-047): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng. Chỉ đổi chữ cùng nghĩa thì **giữ**. Khối `read` viết lại chữ cùng ý thì giữ.
- Mỗi khối **chỉ HEAD + 1** trong cả lô, dù sửa nhiều vòng.

**Trần K14 và các bài dễ vượt**
- K14: đếm theo thứ tự học ở mục "Danh sách bài". Từ SK-150, máy đếm cả chữ không in đậm; content-editor vẫn tự đếm tay trước khi giao.
- Đọc trước khi soạn; các bài dễ vượt trần:
  - 01: fossil fuel, peat, carbon dioxide, non-renewable, plankton;
  - 03: sea ice, meltwater, low-lying, salt marsh, glacier;
  - 06: gust, soar, uneven, trade wind, wind turbine;
  - 07: rapids, swell, tidal, dam;
  - 08: carbon sink, seagrass, release, restore, peat bog.
- Cách giảm trước khi xin pm nhận:
  - từ không cần cho ý chính thì nói bằng lời thường, không in đậm, không có khối từ vựng;
  - hạ từ core về dưới 3;
  - dùng không in đậm các từ đã học ở chủ đề trước (Ranh giới `_topic.md`: `climate`, `average`, `absorb`, `atmosphere`, `ice age`, `sea level`, `coral`, `algae`, `plankton`, `habitat`…).
- Tên sinh vật cụ thể có ảnh, không phải core, Quiz không hỏi như khái niệm: pm nhận ở mức bài, sau dev pha A.

**Thuật ngữ dựa vào nhau.** Bỏ hay dời một từ thì ghi Thảo luận (I ↔ J) và báo dev chạy lại `terms` cả nhóm Scientist so với HEAD.

**Trần Scientist**
- K14 ≤ 4; từ core 3–5.
- Câu EN soạn ≤ 12 từ; câu 13–15 từ phải có dòng `>` ghi lý do.
- Đoạn đọc 3–5 đoạn; cả bài 150–250 từ.
- Mỗi đoạn EN ≤ 260 và VI ≤ 260 ký tự; soạn ≤ 245; **EN ≤ 235 khi bản VI ≥ 235**.
- K15: mỗi đoạn ≤ 3 câu sự kiện mới và ≥ 1 câu đỡ.

**Giải thích, gợi ý, `feedback`**
- Mỗi câu EN ≤ 15 từ (`age_words_en`); gợi ý trong trần `hint_too_long`.
- Không gọi vật theo vị trí trong hình (`hint_names_position`). **Đếm từ** trước khi giao.

**Câu hỏi trục**
- Ghi `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; bản VI cũng là câu hỏi.
- **Đoạn cuối trả lời câu trục.**
- Có ≥ 1 câu hỏi dẫn trong đoạn đọc (không tính `stop.question`) hoặc có mạch kể.

**Ghép ý chính**
- Câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó. Soạn ý chính sau khi có câu đầu đoạn.
- `validate --key-points` báo 0 `key_point_picture`; tránh hoà điểm giữa hai đoạn.
- Đổi ô ghép thì ghi → ios-dev.

**Chữ VI và lệnh miễn**
- `text.vi:` không có `**`.
- Dòng `>` mở bằng `K<số>:` là lệnh miễn cảnh báo máy (SK-135); chỉ dùng khi thật muốn miễn, có lý do. Ưu tiên sửa chữ.

**Bài học lô 1–8 (tester vẫn bắt dù tự chấm 0/16)**
- K3: mọi từ in đậm đứng **sau** câu tả ý, kể cả ở câu đầu đoạn.
- K8: ý chính có ≤ 1 thuật ngữ mới, đứng sau phần tả. Không "X is called Y", không "X is <thuật ngữ>" làm phần chính.
- K10: Quiz, Khởi động, thẻ Chơi, lựa chọn đúng **và cả lựa chọn sai**, `feedback`, gợi ý chỉ dùng điều đoạn đọc **của bài này** đã nói (Khởi động: bài được trỏ). Mỗi câu có dòng `> dựa trên đoạn <n>`.
- Feedback và giải thích đúng dữ kiện của câu và của hình.
- K5: đọc riêng đoạn cuối rồi đọc câu trục.
- K13: có "vì / nên" hoặc so sánh, không chép câu chính.
- K11: không "only / always / every single" làm lộ đáp án; ≤ 2 câu "định nghĩa → tên" mỗi lượt.
- K4: gợi ý không lộ đáp án.
- Tên riêng nước ngoài trong chữ VI phiên âm có gạch nối.

**Câu Khởi động trỏ bài khác.** Soát mọi `recall_from` xem còn hỏi đúng điều bài kia **nay** dạy không; không đúng thì đổi (tăng `version`):
- 01 w1 → *Lịch sử Trái Đất* 03;
- 01 w2 → Discoverer *Cây sống thế nào?* 03 (**đang viết lại ở SK-157**: I đối chiếu chữ cuối của K);
- 02 w1 → *Khí hậu* 02;
- 03 w1 → Discoverer *Nước đổi dạng* 07;
- 03 w2 → *Lịch sử Trái Đất* 05;
- 04 w1 → Discoverer *Đại dương* 04;
- 04 w2 → *Khí hậu* 07;
- 06 w1 → *Khí hậu* 04;
- 07 w1 → Discoverer *Sông hồ* 06 (lô 8 đã đổi chữ);
- 07 w2 → *Hệ Mặt Trời và trọng lực* 05;
- 08 w2 → Discoverer *Đại dương* 08;
- 08 w3 → Discoverer *Bảo vệ thiên nhiên* 06.

**So sánh mới và tự chấm**
- Mỗi so sánh mới có một dòng `> [CẦN KIỂM]`.
- Tự chấm: ghi `> K1–K16 (SK-156, <ngày>): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>)` dưới `## Ý chính`.
- Ghi dòng `> Soát K3, K5, K8, K10, K13` từng bài trước khi giao.

**Giữ nguyên:** G1–G5 (bài tự nhiên; ví dụ chung của thế giới, Việt Nam chỉ đứng cạnh), thứ tự Oak và mục "Lệch Oak", An toàn thí nghiệm, song ngữ cùng ý, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và có `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 cả 8 bài trước TTS**, soi riêng K3, K8, K10 (đáp án, lựa chọn, feedback có trong đoạn đọc) và feedback đúng dữ kiện.
  - Không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
  - **Tester dán bảng chấm rubric vòng 2 vào Thảo luận** (mục "tester rubric vòng 2"): 8 bài × K1–K16, Đạt/Trượt, mỗi ô trượt có `file:dòng`, cuối có kết luận. Thiếu bảng này thì pm không tick ô.
  - (pm 10/12) grep: 8/8 bài có `> Câu hỏi trục:` và dòng `> K1–K16 (SK-156, …)`. Tester vòng 1 chấm đủ 8 bài (bảng `### tester rubric vòng 1`, K trượt từng bài kèm `file:dòng`); nặng ở 02 (K5 biên), 03 (K10, K4 q5), 05 (K10, K11 q3), 06 (K4, dữ kiện p3, K10 Chơi/q4). Vòng 2 chấm lại bốn bài đó, đọc lướt 01, 04, 07, 08: **ĐẠT**, 0 trượt nặng (bảng `### tester rubric vòng 2`). Bảng vòng 2 kẻ theo bài (kết quả, `file:dòng`, kết luận), không kẻ lưới đủ 8 × 16 ô; pm nhận vì bảng vòng 1 đã liệt kê K trượt từng bài và vòng 2 ghi từng chỗ đã sửa. Lỗi nhẹ còn lại (cần hình) ghi nợ A5.
- [x] **Luật nội dung nhạy cảm:** tester đọc cả 8 bài, khối misconception và `fact` thẻ thưởng theo 7 mục trên, rồi dán vào Thảo luận:
  - bảng "điều tích cực" từng bài, có `file:dòng`;
  - chữ ô cuối bài 08;
  - kết quả grep chữ cấm, từng chỗ còn lại kèm lý do giữ.
  
  Yêu cầu: 0 tên nước, 0 dự báo tương lai, 0 câu đổ lỗi cho bé hay gia đình trong chữ bé đọc, nghe.
  - (pm 10/12) Tester vòng 1 dán bảng "điều tích cực" 8 bài có `file:dòng`, chữ ô cuối bài 08 (`08:224`), kết quả grep chữ cấm (0 hit; tên vùng còn lại đúng Quyết định); vòng 2 đọc lại sau sửa: không thêm chữ cấm, tên nước, dự báo, đổ lỗi. Dev A2 mục 6 grep lại: 0 hit; "We can" chỉ ở ô cuối 08.
- [x] **Số liệu:** dev pha A liệt kê bảng "số → `file:dòng` → nguồn" của mọi số trong chữ bé đọc. Yêu cầu:
  - mọi số khí hậu có `> [CẦN KIỂM]` dẫn IPCC, NASA, NOAA hoặc Met Office;
  - 0 số không nguồn, 0 dự báo bằng số;
  - K16 mỗi đoạn ≤ 1 số.
  - (pm 10/12) Dev pha A **không lập bảng** (chỉ ghi "mỗi đoạn tối đa một số"); pm lập bảng ở mục "pm nghiệm thu" bằng grep chữ bé đọc, đối chiếu từng dòng `> [CẦN KIỂM]`. Hai số khí hậu ("about half" `02:203`, `08:215`) dẫn IPCC AR6 WG1 chương 5 và NASA Earth Observatory (`02:209`, `08:221`, chưa mở). Các số khác đều có dòng nguồn. 0 dự báo bằng số (`06:74` "a few hundred years" là câu Sai của Khởi động, lời giải thích nói ngược lại: pm nhận). K16 mỗi đoạn ≤ 1 số (dev A2 mục 6).
- [x] `content-cli terms content/scientist/trai-dat-dang-nong-len` (bản sau SK-150, SK-153):
  - không bài nào K14 máy > 4, hoặc phần vượt là từ pm nhận có lý do; **nợ `03` (5) và `06` (6) về ≤ 4**;
  - bảng trước (HEAD `9f58114`) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`;
  - `terms` cả nhóm Scientist: không bài ngoài lô tăng K14 (hoặc pm nhận).
  - (pm 10/12) HEAD 5·3·5·2·1·6·3·3 → A2, A3 4·3·4·1·2·4·3·3 (trong chủ đề `topic` = `group`). Nợ 03, 06 về 4; 01 = 4 (`coal` vào `non-concept-words-en.txt`). Ngoài lô, chế độ mặc định: 0 bài Scientist đổi. Chỉ ở `--unbold group`: `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5 (do khối ôn `habitat`, `coral` ở 04); phiên chính nhận 10/12, nợ A5.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ghi ở Thảo luận; `rubric_axis_question` = 0.
  - `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
  - (pm 10/12) A3: 0 lỗi, 624 cảnh báo toàn kho; 0 `key_point_picture`, không hoà (gap thấp nhất 1 ở 02 ý 1, 03 ý 1). Chủ đề (không tính `_topic`) HEAD 47 → 10 cảnh báo (dev A2 mục 1): `axis` 8 → 0, `lead_sentence` 14 → 1 (`08:224`, có từ HEAD), `sentence_length` 6 → 0, `read_paragraph_chars` 5 → 0, `number_density` 3 → 0, `term_ceiling` 2 → 0; còn `md_needs_check` 8 và `experiment_material_count` 07 (có từ HEAD). `age_words_en`, `hint_*` = 0 ở mọi pha. Lệnh miễn: 7 dòng (`01:34` K8, `01:133` K16, `02:34` K8, `02:133` K16, `03:35` K8, `03:134` K16, `04:131` K16), dòng nào cũng có lý do, pm nhận. `02:133` còn chép "hai quả bóng, ba quả bóng" cũ (hình nay vẽ 2 và 7 bóng): nợ, xem mục "pm nghiệm thu".
- [x] **Dev A3 ghi rõ từng dòng đỏ lần đầu:** mỗi chỗ ghi `file:dòng`, mã lỗi/cảnh báo, ai sửa, kết quả chạy lại. Không chấp nhận chỉ ghi "N chỗ đã sửa"; pm phải đối chiếu được từng dòng.
  - (pm 10/12) pm đối chiếu từng dòng đỏ lần đầu qua dev A → A2 → A3 (bảng ở mục "pm nghiệm thu"): mỗi dòng có `file:dòng`, mã, người sửa, kết quả chạy lại. A3 không còn dòng đỏ.
- [x] **Ký tự đoạn đếm lại sau mỗi vòng sửa chữ, trước TTS:** mọi đoạn EN ≤ 260, VI ≤ 260; bảng các đoạn > 235 đặt ở Thảo luận.
  - (pm 10/12) Đếm ở dev A (sau I/J vòng 1), A2 (sau vòng 2, bảng đủ 40 đoạn; bắt `01` p2 VI 248) và A3 (sau khi phiên chính rút `01` p2). Đoạn VI > 235 sau A3: 244 (`01` p2), 241 (`03` p1), 240 (`01` p5), 238 (`02` p2); EN các đoạn đó 216, 231, 228, 218. Mọi đoạn ≤ 245; 0 đoạn EN > 235 khi VI ≥ 235.
- [x] Không `id:` cũ nào bị đổi hay xoá, trừ khối bỏ có lý do ghi ở Quyết định (`git diff -U0 | grep '^[-+]id:'`). `version` không khối nào > HEAD + 1.
  - (pm 10/12) Dev A2 mục 5, A3. `-id`: 6 khối bỏ có lý do (01 `non_renewable`, 03 `meltwater`, 04 `heatwave`, `timing`, 05 `run_out`, 06 `gust`). `+id`: 5 (01 `swamp`, 03 `sea_level`, `ice_age`, 04 `coral`, `habitat`). `version` tăng đúng 1 ở 01 `new_words`, 02 w1, q5, 03 `new_words`, q5, 04 `new_words`, 05 q3, chỗ nào cũng có lý do. 0 khối > HEAD + 1.
- [x] Ảnh mới (nếu có): đúng giấy phép, có credit, không AI, đúng Quy ước hình.
  - `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt.
  - Không khoá mồ côi, không con trỏ chết.
  - Hai ảnh nợ (Lahemaa, rêu than bùn): đã xác nhận trang gốc, đã thay, hoặc còn ghi ở `cho-duy.md`.
  - (pm 10/12) 6 hình giấy cắt tự vẽ (`lo9.mjs`, `lo9b.mjs`: 01 q2, 02 `q5_ozone`, 02 `read_p4`, 04 `q3_algae`, `q3_forest`, 05 `q3_swim`), không ảnh ngoài, không AI, đúng Quy ước hình. Gỡ 8 khoá mồ côi sau grep `same_as` (0 con trỏ tới). `images check` 0 lệch khung, 0 `image_small`, 0 `image_reused`; 0 thiếu, 0 mồ côi, 0 `same_as` chết. Hai ảnh nợ chưa mở được trang gốc, vẫn ở `cho-duy.md` mục 8. **Nợ mới:** hình `read_p4` vẽ 2 bóng → 7 bóng, phóng đại mức tăng thật (khoảng 280 → 420 phần triệu, gấp 1,5): ghi A5 và `cho-duy.md` mục 9.
- [x] **Một bản `run-vi.sh` duy nhất cho cả lô (SK-156 + SK-157):**
  - Trước khi khởi động, người chạy kiểm `pgrep -fl run-vi.sh` và `pgrep -fl 'content-cli|cli.ts'` đều rỗng.
  - Người chạy ghi một dòng vào Thảo luận **ticket này**: `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>`.
  - Người khác không chạy `run-vi.sh` hay `tts` VI khi dòng đó chưa có "xong <giờ>".
  - Xong thì người chạy ghi giờ kết thúc và số clip.
  - Thảo luận không có hai dòng khởi động chồng giờ.
  - (pm 10/12) **Chưa tick: thiếu bằng chứng.** Có: một lần khởi động của dev pha A3 lúc 06:19:05 (`L9run/progress.txt` dòng `vi-start dev A3 lô 9`), `pgrep -f run-vi.sh` rỗng trước đó, kết thúc `VIDONE` 08:25:42, số clip VI 193 + 74, Thảo luận không có dòng khởi động thứ hai. Thiếu: (1) PID; (2) kết quả `pgrep -fl 'content-cli|cli.ts'` (A3 chỉ ghi `pgrep xcodebuild`); (3) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi **trước** khi chạy (A3 ghi sau khi xong). Thực chất chỉ một bản chạy; pm đề nghị nhận nếu phiên chính xác nhận lúc 06:19 không có tiến trình `content-cli`/`cli.ts` nào khác.
  - (phiên chính 10/12) **Nhận.** Phiên chính không khởi động `tts`/`run-vi.sh` nào trong lô 9 (luật lô 8). Lúc 06:19 tiến trình `content-cli` duy nhất là lượt EN của chính dev A3: `progress.txt` ghi EN Discoverer xong 06:19:02, rồi `vi-start` 06:19:05. Cả `progress.txt` chỉ có **một** dòng `vi-start`. Ba thiếu sót thủ tục (PID, `pgrep -fl 'content-cli|cli.ts'`, dòng ghi tên trước khi chạy) không làm chạy trùng; pm đã đưa thành tiêu chí bắt buộc ở SK-158/SK-159.
- [x] `tts` EN + VI (VI trên đầu ra EN, tách phiên), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Clip VI mới có cờ ASR: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 113 clip của SK-110 phần đã sinh lại.
  - (pm 10/12) Dev A3: EN 196 / VI 193 clip mới, TTS VI 6 838 s (xong 08:13:04). Gói phẳng `5d6310d0fd43`, tách `66e95ee210cd`, chủ đề version `177ad19f75e3`; sáu bước exit 0, không publish thật. Cờ: 40 `asr` + 1 `long_pause`. pm đã cộng vào `cho-duy.md` mục 8 (dòng "lô 9") và ghi chú dòng 113 clip SK-110: tổng cờ cả chủ đề nay **109** (41 clip mới + 68 clip cũ dùng lại).
- [x] Test iOS phụ thuộc chữ bài xanh:
  - `KeyPointPicturesTests` (dòng `trai-dat-dang-nong-len/*` trong `QuizWaveOneTests.swift`), `SK110ScientistTopic9UITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `green_planet`), và test khác grep được (slug, khoá chủ đề, khoá lựa chọn đổi).
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô.
  - **Đo fit mọi đoạn bật VI** của 8 bài; thẻ không tràn hàng nút.
  - Swap < 0,5 GB lúc tới lượt thì ghi nợ "chưa chạy simulator" vào ticket và `cho-duy.md`, rồi commit phần nội dung khi tester đạt phần không cần simulator.
  - (pm 10/12) Tester lượt simulator 10/12, iPhone 16 `3E0435D8`, tắt tiếng: build xanh, **140/140 đạt**. `KeyPointPicturesTests` xanh (khớp reference-engine), `SK110ScientistTopic9UITests` 5/5 (bài 02 viết lại tới Thưởng có Tổng kết; bài 03, 07, 08), `ContentPackTests`, `InfoPlistTests` (`green_planet`) xanh. Fit **40/40** đoạn bật VI (`testEveryParagraphWithVIFits`), SK116 Scientist 8 bảng đạt. Swap trống ≥ 1,1 GB suốt lượt, không nợ simulator.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `docs/cho-duy.md` mục 9.
  - (pm 10/12) Danh sách ở mục "pm nghiệm thu" dưới đây; `cho-duy.md` mục 9 dòng "lô 9".
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-156`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (`d0fc8f2`, 10/12; phiên chính tick sau khi commit.)

## Phụ thuộc
- SK-157 (lô D9, Discoverer #11) chạy song song: một lần build, một lượt simulator chung. Bài 01 w2 trỏ vào bài 03 của SK-157: chốt chữ SK-157 bài 03 trước khi I chốt w2.
- SK-150, SK-153 (máy đếm) đã done. Dev đo "số trước" trên bản chép HEAD `9f58114` bằng máy hiện hành.
- TTS chạy tuần tự (không hai `tts` cùng lúc). Không chạy `build`/`tts` khi ios-dev đang build hay test.
- `run-vi.sh` chưa có khoá chống chạy trùng (nợ A5, đề xuất dev ở `progress-2026-12-10.md`). Tới khi có khoá, luật ghi tên ở tiêu chí trên là cách chặn duy nhất.
- `git status` sạch lúc mở lô (HEAD `9f58114`).

## Quyết định đã ghi
- (pm 10/12) **Hai content-editor:** I làm bài 01–04 + phần chung `_topic.md`, J làm bài 05–08. Cách chia giống người A/B lúc soạn gốc (SK-110) và E/F của lô 8.
- (pm 10/12) **Tester chấm lại đủ K1–K16 cả 8 bài trước TTS.** Lý do: chủ đề nhạy cảm, Mức 5; bản rà mẫu B6 (bài 02) trượt 11 K; lô 7, lô 8 Scientist tự chấm 0 mà tester vẫn bắt được lỗi nặng.
- (pm 10/12) **Bỏ tên nước khỏi chữ bé đọc** (sửa mục An toàn, Lộ trình bài 03, Quy ước hình của `_topic.md`). Lý do: luật lô 9 "không chính trị, không nêu tên nước"; tên nước đặt cạnh "nước biển dâng" dễ thành "nước đó sẽ chìm", trái luật không doạ. Tên vùng tự nhiên (Grin-len, Nam Cực, châu thổ Mê Kông, đảo Thái Bình Dương) giữ, vì là địa lý, không phải chủ thể chính trị.
- (pm 10/12) **Hành động trong tầm tay chỉ ở ô cuối bài 08**, giữ quyết định SK-110. Các bài khác kết bằng điều tích cực. Lý do: G3 (không bài lối sống), không giao trách nhiệm cho bé.
- (pm 10/12) **Số liệu khí hậu chỉ dẫn IPCC, NASA, NOAA, Met Office.** Nguồn khác chỉ dùng cho ý không phải số (misconception, lịch sử khoa học).
- (pm 10/12, chép SK-154) Từ đời thường không gọi tên khái niệm mà máy đếm vì là nhãn ô/thẻ: không tính K14; dev thêm vào `non-concept-words-en.txt` sau khi pm nhận từng từ. Tên sinh vật cụ thể: nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (phiên chính 10/12) Trả lời I: (1) `coal` là từ đời thường, không tính K14; dev thêm vào `non-concept-words-en.txt` ở pha A. (2) 02 w1 `version` 2: đồng ý. (3) 02 q5: bỏ lựa chọn ozone, thay bằng "mặt đất thôi không toả nhiệt" theo đoạn một; hình mới → designer, `version` q5 = 2. (4) 04 q5 (sâu non, chim non): nhận.
- (pm 10/12) `age_words_en` / `hint_too_long` / `hint_names_position` mới là lỗi do lô sinh ra: sửa hết trước TTS, không miễn.
- (pm 10/12, lúc nghiệm thu) **Nhận "about half"** ở `02:203` và `08:215`. Lý do: đúng luật số liệu của ticket (một số mỗi đoạn, mốc "một nửa" bé hình dung được, nguồn IPCC AR6 WG1 chương 5 và NASA Earth Observatory); tester vòng 2 thấy đúng khoa học. Đưa lên đầu `cho-duy.md` mục 9. Chuyên môn không nhận thì đổi "a big part" · "một phần lớn" ở hai đoạn và ý chính liên quan (sinh lại clip, không đổi hình).
- (pm 10/12, trả lời I câu 6) Ghi chú Chơi bài 03 (`03:290`) giữ nguồn NSIDC, USGS. Lý do: số "năm mươi tám mét" chỉ ở dòng `>`; luật bốn nguồn áp cho số trong chữ bé đọc. Chuyên môn xem ở `cho-duy.md` mục 9.
- (pm 10/12, trả lời câu hỏi của J) Mặt trái của đập (`07:231`) dẫn USGS: nhận, vì không phải số khí hậu.
- (pm 10/12) Nhận 7 lệnh miễn `> K8:`, `> K16:` ở bài 01–04 (đều ghi lý do; xem ô `validate`).
- (pm 10/12) Thẻ rêu than bùn bài 08 (`08:754`, "giữ nhiều các-bon hơn mọi khu rừng"): giữ, chờ chuyên môn. Không xác nhận được bằng IPCC hay NASA thì đổi `fact` thành "giữ các-bon hàng nghìn năm" (J đề xuất).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 9f58114)
(dev 10/12) Chỉ lệnh đọc (`terms`, `validate --min-app-version 0.4.0 --key-points`, `images check`, `import --out` ra scratchpad); không `tts`, `build`, `images fetch`, không sửa `content/`, không đụng `apps/ios`. `pgrep xcodebuild` rỗng. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/L9/` (`terms-trai-dat-dang-nong-len-{topic,group}.txt`, `validate-trai-dat-dang-nong-len.txt`, `images-trai-dat-dang-nong-len.txt`, `json/`). Chủ đề: *Trái Đất đang nóng lên*, 8 bài, Scientist #9.

**1. K14 máy (`terms`, trần 4; chế độ mặc định = `--unbold group`, cùng số): đúng, `/01` = 5, `/03` = 5, `/06` = 6**
| Bài | K14 | Từ |
| --- | --- | --- |
| 01 | **5 (!)** | fossil fuels, coal, carbon dioxide, peat, non-renewable |
| 02 | 3 | greenhouse gases, line graph, global warming |
| 03 | **5 (!)** | sea ice, low-lying, glaciers, meltwater, salt marshes |
| 04 | 2 | heatwave, bleach |
| 05 | 1 | solar panels |
| 06 | **6 (!)** | unevenly, soar, gust, trade winds, wind turbines, uneven |
| 07 | 3 | rapids, dam, pebbles tumble |
| 08 | 3 | carbon sinks, seagrass, restore |
3 bài vượt trần (01, 03, 06). Scientist toàn kho có 8 bài vượt trần (mặc định), gồm 3 bài này. Ghi chú: 06 đếm `unevenly` (in đậm) và `uneven` (khối từ vựng) là hai từ; `terms` chỉ gộp gốc theo `same-root-en.txt` (thêm cặp `uneven unevenly` sẽ còn 5). `pebbles tumble` (07) là nhãn thẻ Chơi.

**2. `validate`: 0 lỗi, 50 cảnh báo** (HEAD của chủ đề chưa đo). Theo mã: `rubric_lead_sentence` 15 · `md_needs_check` 9 (8 bài + `_topic`) · `rubric_axis_question` 8 (mọi bài) · `rubric_sentence_length` 6 · `read_paragraph_chars` 5 · `rubric_term_ceiling` 3 · `rubric_number_density` 3 · `experiment_material_count` 1. **0** `age_words_en`, `alt_words_en`, `hint_*`, `key_point_picture`, `image_*`, `md_bad_value`, `md_ref_unknown`.
| Bài | cảnh báo (mã ×số) |
| --- | --- |
| 01 | axis, lead ×4, term_ceiling |
| 02 | axis, lead ×3, number_density (`:154` eighteen, fifteen), read_paragraph_chars (`:195` p5 VI 275) |
| 03 | axis, lead ×2, number_density (`:185` twenty, 1900), term_ceiling |
| 04 | axis, sentence_length (`:138` p1 13 từ), lead ×2 |
| 05 | axis, sentence_length (`:160` p5 15 từ), lead, number_density (`:160` billions, ninety) |
| 06 | axis, sentence_length (`:143` p3 14 từ), lead, read_paragraph_chars (`:152` p4 VI 270), term_ceiling |
| 07 | axis, sentence_length ×2 (`:212` p4 14, `:221` p5 13), read_paragraph_chars ×2 (`:221` p5 EN 284, `:222` p5 VI 267), experiment_material_count (`:309`, 5 món) |
| 08 | axis, lead ×2, read_paragraph_chars (`:212` p4 EN 271), sentence_length (`:212` p4 13) |

**3. Ký tự mỗi đoạn Đọc (trần 260, soạn ≤ 245, EN ≤ 235 khi VI ≥ 235; EN/VI, dòng có thể không khớp `read_paragraph_chars` của máy vì máy lấy trần 270 EN, 265 VI)**
| Bài | p1 | p2 | p3 | p4 | p5 | > 260 | 246–260 | EN > 235 khi VI ≥ 235 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | 191/200 | 246/251 | 242/239 | **268**/257 | 233/255 | 1 (p4) | 2 (p2, p5) | 3 (p2, p3, p4) |
| 02 | 196/207 | 224/229 | 260/229 | 239/234 | 250/**275** | 1 (p5) | 1 (p3) | 1 (p5) |
| 03 | 223/240 | 244/257 | 240/222 | 246/245 | 258/**265** | 1 (p5) | 2 (p2, p4) | 3 (p2, p4, p5) |
| 04 | 219/218 | 226/240 | 244/244 | **262**/251 | **269**/253 | 2 (p4, p5) | 0 | 3 (p3, p4, p5) |
| 05 | 225/222 | **263**/231 | **264**/247 | 249/225 | 252/**265** | 3 (p2, p3, p5) | 1 (p4) | 2 (p3, p5) |
| 06 | 207/236 | 211/204 | **270**/260 | **270**/**270** | 228/214 | 2 (p3, p4) | 0 | 2 (p3, p4) |
| 07 | 254/247 | 231/215 | 258/227 | 223/257 | **284**/267 | 1 (p5) | 3 (p1, p3, p4) | 2 (p1, p5) |
| 08 | 233/204 | 248/242 | 244/232 | **271**/257 | 213/242 | 1 (p4) | 1 (p2) | 2 (p2, p4) |
Tổng: **12 đoạn > 260**, 10 đoạn 246–260, 18 đoạn vi phạm "EN ≤ 235 khi VI ≥ 235". Nặng nhất: **07 p5 (EN 284)**, 08 p4 (271), 06 p3 và p4 (270). Bài 06 p4 là 270/270 (cả hai ngôn ngữ).

**4. Câu EN dài nhất (Scientist: 12 từ; đếm từ gạch nối là một)**
| Bài | dài nhất | số câu > 12 | vị trí |
| --- | --- | --- | --- |
| 01 | 14 | 2 | p2 (14), p3 (13) |
| 02 | 13 | 1 | p4 |
| 03 | 14 | 1 | p2 |
| 04 | 13 | 3 | p1, p2, p5 |
| 05 | **15** | 1 | p5 |
| 06 | 14 | 1 | p3 |
| 07 | 14 | 2 | p4 (14), p5 (13) |
| 08 | 13 | 1 | p4 |
12 câu > 12 từ; máy chỉ báo 6 (`rubric_sentence_length`: 04 p1, 05 p5, 06 p3, 07 p4, p5, 08 p4); 6 câu còn lại (01 p2 và p3, 02 p4, 03 p2, 04 p2 và p5) nằm ở đoạn có dòng `>` ghi "câu dài nhất N từ", nên máy coi là có lý do. K6 trần cứng 15: **05 p5 đúng 15**, không vượt.

**5. Ghép ý chính (`--key-points`; không `key_point_picture`, không hoà, gap = điểm ô chọn − ô cao kế): khớp `QuizWaveOneTests.swift` 863–870, không đổi dòng nào**
| Bài | ô ghép | gap | test |
| --- | --- | --- | --- |
| 01 | [2,3,4] | 5, 7, 6 | khớp |
| 02 | [2,3,4] | 3, 3, 8 | khớp |
| 03 | [2,3,4] | 2, 5, 6 | khớp |
| 04 | [2,3,4] | 6, 4, 7 | khớp |
| 05 | [1,2,5] | 3, 4, 2 | khớp |
| 06 | [1,3,5] | 3, 7, 5 | khớp |
| 07 | [1,2,5] | 3, 7, 5 | khớp |
| 08 | [1,2,4] | 5, 3, 6 | khớp |
Gap thấp nhất 2 (03 ý 1, 05 ý 3). Pack 8c007520b447 (06/12) đã pin các dòng này; chữ viết lại không làm đổi.

**6. Khối từ vựng (`id` 8 ký tự đầu, `key`)**
01 fossil_fuel `fb19d723`, peat `a6f6e749`, carbon_dioxide `eb5c5879`, non_renewable `435e1d02` · 02 greenhouse_gas `4fee3451`, trap `24ad5657`, global_warming `f6cc3d2d`, line_graph `97ecd44a` · 03 sea_ice `f1478992`, meltwater `752eb917`, low_lying `40a733a8`, salt_marsh `5388a70a` · 04 heatwave `e1300338`, bleach `35e68fca`, range `7c240d04`, timing `beb73af0` · 05 bask `b18f4d82`, run_out `f723b51e`, renewable `9cb4f481`, solar `9c78ad00`, solar_panel `e38a74fe` · 06 gust `30cd8975`, soar `a1a7d92b`, uneven `c4da4939`, trade_wind `07909b67`, wind_turbine `fa2be19d` · 07 rapids `b4ddd6e3`, swell `d906cf3f`, tidal `cbb4fd6d`, dam `31d4c9e3` · 08 carbon_sink `5abe2ca5`, seagrass `c0bae17d`, release `dd3cd32c`, restore `00b92e17`. Mọi khối đã có `id` (0 id trống). Không phải mọi thuật ngữ K14 có khối từ vựng: `coal`, `glaciers`, `pebbles tumble`, `wind turbines` tính qua nhãn ô hoặc thẻ Chơi.

**7. `images check`:** 8 file chọn ảnh · lệch khung **0** · `image_small` **0** · `image_reused` **0**.

**8. `[CẦN KIỂM]` (số "còn N dòng" của máy):** 01 **9** · 02 **6** · 03 **10** · 04 **10** · 05 **9** · 06 **9** · 07 **10** · 08 **11** · `_topic` 9. Tổng 8 bài: 74 dòng.

**Nặng nhất:** K14 (3 bài vượt, 06 có 6), ký tự đoạn (12 đoạn > 260; 07 p5 EN 284), 15 cảnh báo `rubric_lead_sentence`, 8 `rubric_axis_question` (không bài nào có dòng `> Câu hỏi trục`).

### content-editor J (10/12)
(content-editor J, bài 05–08; chỉ sửa 4 file bài; không chạy lệnh, mọi số là đếm tay, dev chạy lại.) Draft AI, chưa duyệt.

**Tóm tắt từng bài** (viết lại chữ cả 5 đoạn Đọc + dòng Ý chính, thêm `> Câu hỏi trục`, dòng tự chấm, dòng `> Soát`, khối `> dựa trên đoạn`)
- **05 Nắng:** nắng ấm vì mang năng lượng → cây cất trong đường → chuỗi thức ăn → phơi nắng → nắng đến mãi, sinh vật dùng mãi được. Trục: "Can living things keep using the Sun's energy?". Bỏ số "chín mươi phút", "hàng tỉ năm" và câu "Almost every food chain".
- **06 Gió:** gió làm được việc → sinh vật cưỡi gió → đất trống nóng nhanh hơn nước nên khí ấm bốc lên → gió mậu dịch → Mặt Trời cứ tạo gió nên gió không cạn. Trục: "Can the wind run out?". Bỏ câu thuyền buồm, "Today… no smoke".
- **07 Dòng nước:** nước nhanh đẩy vật to → nắng nâng, trọng lực kéo → sóng do gió → triều do Mặt Trăng → mưa làm đầy sông; đập là một câu, mặt trái trung tính. Trục: "Where does the energy of moving water come from?". Bỏ "river in flood", "thousands of kilometres", "crash and wear away rock", "Tides are renewable too".
- **08 Rừng và biển (capstone):** cây → biển → đất, đầm lầy, cỏ biển → vòng các-bon → kho các-bon lớn lại được. Trục: "Can nature's carbon stores grow again?". Ô cuối bài (hai câu "We can…") là chỗ duy nhất có hành động bé làm; không Quiz, không câu mở nào hỏi.

**K14 tự đếm (bold + khối từ vựng, từ chưa học ở bài 01–04 và order 1–8):** 05 = 4 (bask, renewable, solar, solar panel; máy trước đếm 1) · 06 = 4 (uneven, soar, trade wind, wind turbine; trước 6) · 07 = 4 (rapids, swell, tidal, dam; máy trước 3) · 08 = 4 (carbon sink, seagrass, release, restore; trước 3). Chưa có bài nào vượt 4 theo đếm tay; nợ 06 (6) đã xử. Nợ 03 là của I.

**Khối bỏ hoặc thêm (không `id:` mới nào thêm; id cũ bỏ):**
- Bỏ khối từ vựng `run_out` (id `f723b51e`) ở 05: ví dụ cũ "will run out" là dự báo, và hạ K14. Bỏ khỏi `term_keys` và `**run out**`; `run out` còn là chữ thường.
- Bỏ khối từ vựng `gust` (id `30cd8975`) ở 06: K14 từ 6 xuống 4. Đoạn một không còn từ in đậm.
- `**unevenly**{uneven}` ở 06 đổi thành `**uneven**` (máy đếm hai dạng thành hai từ).
- Không thêm khối nào. `version` không tăng ở đâu (chỉ đổi chữ cùng nghĩa; 06 w2 đổi "will run out" → "can run out", đáp án Sai giữ). Đã bỏ số khỏi `fact` thẻ `peat_moss` (ba phần trăm → "một phần nhỏ"); cùng nghĩa, giữ `version`.
- Đã đổi feedback của 05 q2 (nấm, dê, bướm) và q5_none cho khớp đoạn đọc (K10); không đổi đáp án hay lựa chọn.

**Ký tự đoạn (EN/VI, đếm tay):** 05: 201/190, 197/195, 215/205, 212/200, 191/200 · 06: 181/205, 171/170, 214/215, 214/215, 192/190 · 07: 198/215, 205/205, 227/230, 180/210, 215/215 · 08: 227/200, 202/200, 223/215, 231/235, 217/215. Đoạn > 235 EN: 08 p4 (231, EN ≤ 235 nên đạt; chỉ cần VI giữ ≤ 245). Câu EN ≤ 12 từ (đếm tay); 05 p5 hết câu 15 từ.

**Hình cần mới / đổi** (→ designer; chữ đổi, ảnh giữ)
- 05: ảnh/hình khối `run_out` (cục than 4:3) không còn dùng (khối bỏ). `read_p5` ảnh cừu giữ.
- 06: hình `q6` mà từ `gust` mượn không còn dùng chỗ thứ hai; `read_p4` có thuyền buồm nhỏ trong brief nhưng chữ không nhắc, giữ cũng được hoặc bỏ thuyền.
- `content/images/scientist/trai-dat-dang-nong-len/nang-luong-tu-gio.json` và `nang-luong-tu-anh-nang.json` còn khoá `gust`, `run_out` → dev gỡ sau khi grep `same_as` (không có chỗ khác dùng, theo grep của tôi chỉ hai file này, `_topic.md`, `variants.json`).
- Không khoá hình mới.

**`[CẦN KIỂM]` mới (cho pm cộng `cho-duy.md` mục 9):**
1. 05 p5: bỏ số; nguồn còn NASA "Sun: Facts".
2. 06: ý "gió mậu dịch" giữ nguồn NOAA Ocean Service, Met Office; không số.
3. 07 p5 (đập, mặt trái): nguồn USGS (ngoài bốn nguồn vì không phải số khí hậu); xin pm nhận.
4. 08 p2: "một phần tư" nằm ở dòng `>`, không ở chữ; nguồn NOAA, NASA, IPCC AR6 WG1 ch.5.
5. 08 p4: "about half" (số duy nhất của đoạn): NASA, IPCC AR6 WG1 ch.5; bỏ Global Carbon Project.
6. 08 thẻ `peat_moss`: "giữ nhiều các-bon hơn mọi khu rừng": IPCC SRCCL 2019 (chưa mở); nếu không xác nhận thì pm đổi `fact`.
7. 08 p5: "rừng, cỏ biển hồi phục": NOAA, IPCC AR6 WG2; bỏ UNEP và Global Mangrove Alliance.
8. Số "tám phút" (05 p1) giữ nguồn NASA Space Place.

**Câu hỏi và chỗ chưa xong (đừng coi là đạt khi tester chấm)**
- → tester, pm: 06 q5 (lựa chọn đúng "gió biển mạnh nhất vào chiều nắng") và 07 q5 ("dốc làm nước nhanh hơn") dùng chi tiết đoạn đọc chưa nói thẳng; một số lựa chọn sai (06 q4 ké, xoài, vỏ đậu; 06 Chơi thẻ "cool air sinks"; 05 q6 "khoáng chất") cũng ngoài đoạn. Tôi đã ghi "chưa chắc" ở khối `> dựa trên đoạn` của từng bài. Cần quyết: đổi lựa chọn (tăng `version`, cần hình mới) hay thêm một câu vào đoạn (hết chỗ ký tự). Đề nghị đổi lựa chọn đúng của 06 q5 sang "Wind starts where the Sun heats the ground".
- Khối `> dựa trên đoạn` gộp một chỗ dưới `## Quiz` mỗi bài, không từng câu; nếu tester muốn từng câu thì báo, tôi tách.
- → content-editor I: `_topic.md` còn nhắc `gust`, `run_out` (Lộ trình, từ vựng?) và "Điều tích cực mỗi bài" của 05, 06, 08. Cần đổi: 05 "chín mươi phút nắng" → "nắng đến mỗi ngày, không cạn"; 06 "gió không cạn" giữ; 08 giữ. Ô cuối 08: chữ hành động của tôi ở bài 08 đoạn năm; I nhớ ghi vào mục An toàn/Lộ trình.
- → content-editor I: 08 w1 trỏ bài 02 ("since 1800", "two parts → three") là số của bài 02; nếu I đổi số ở bài 02 thì sửa w1. 08 chữ ý "forests and oceans take back about half" đồng bộ với bài 02 đoạn năm.
- Chữ ASR dễ nghe sai mới: "ghềnh" (07, gần "gành"), "sóng lừng", "tua-bin", "các-bon/các-bô-níc". Đổi đồng nghĩa nếu ASR vẫn sai sau khi sinh lại.
- 08 mục tiêu: dòng "Điều tích cực" (Mục tiêu) còn dán "khoảng một nửa" có nguồn như trên.

### content-editor J vòng 2 (10/12)
Sửa theo tester vòng 1; chỉ Edit, không đụng `image.*`/`id:`.
1. 05 q3: "sleep" → "swim" (lựa chọn đổi, `version` 1 → 2); feedback hide, dig dùng chữ đoạn bốn. → designer: vẽ lại ảnh thẻ `q3_swim` (cá sấu bơi dưới nước mát, trời mây).
2. 05 thẻ sequoia: bỏ số "mười cá voi xanh", còn "một trong những sinh vật lớn nhất".
3. 06 p3: "Warm air is lighter, and high up it cools and sinks" (EN ~227 ký tự, câu ≤ 12 từ; VI tương ứng).
4. 06 p4: bỏ "As Earth spins", thêm so sánh "like rivers of air" (K14 không đổi); có [CẦN KIỂM] mới (NOAA, Met Office).
5. 06 thẻ Chơi: feedback "Cool air sinks", "Air cools up high" khớp p3.
6. 06 hint q4: bỏ "fluffy", hướng nghĩ "light enough for moving air to lift".
7. 08 "about half": giữ; dòng `> [CẦN KIỂM]` p4 đã dẫn NASA Earth Observatory và IPCC AR6 WG1 ch.5. Nếu pm không nhận nguồn thì đổi "a lot".
8. Nhẹ: 08 sample "must" → "can". Chưa sửa (cần đổi lựa chọn/thứ tự, tăng `version` hoặc phá ghép ý chính): 07 p5 đảo thứ tự, 07 q3 puddle/current, 07 q5_same, 08 q5 bog, 08 thêm so sánh nước có ga.

**"We can" (J, 10/12):** 06 đoạn một đổi "We cannot see wind, but we can see its work" thành "Wind is invisible, but people see its work" (EN/VI, 9 từ, độ dài giảm). Grep 05–08: "we can" chỉ còn ở ô cuối 08 đoạn năm; "chúng ta có thể" không có.

**08 w1 (J, 10/12):** I đã bỏ "1800" khỏi bài 02; đổi prompt, `explanation_correct` và feedback `w1_same` thành "so với ngày xưa", chỉ dựa 02 đoạn bốn ("much more … than long ago"). Chỉ đổi chữ, giữ `version`, đáp án, lựa chọn. → designer: alt/brief hình `read_p4` bài 02 ("hai bóng, ba bóng") còn ở w1; I/designer đối chiếu.

**Sửa K10 theo lệnh phiên chính (10/12, J):** `> dựa trên đoạn` nay là một dòng ngay dưới từng câu quiz (khối gộp đã bỏ). Không đổi đáp án, lựa chọn, `version`, hình.
- Cách 1 (đổi chữ, giữ hình và đáp án): 06 q5 (nhãn đúng, hai explanation, feedback "cloudy" đổi sang "Wind starts where the Sun heats the ground"; hình cỏ biển rạp vẫn dùng được, designer có thể xem alt) · 06 q4 (feedback ké, xoài, vỏ đậu) · 05 q4 (feedback cuội, đinh), q6 (explanation_wrong, feedback_true bỏ "chất khoáng").
- Cách 2 (thêm vế vào đoạn): 06 đoạn ba "Warm air gets lighter, cools and sinks" (cho thẻ Chơi "cools/sinks"; EN 215) và feedback thẻ `arrange_rise` · 07 đoạn hai "Steeper slopes make it rush faster" thay "That falling water carries energy" (cho q5; EN 205).
- Cách 3: không dùng.
- Còn lại chưa động: 05 q3 (lựa chọn sai "shade, mud"), 05 q5_rock/q5_dark, 06 Chơi thẻ "Air cools up high" chỉ gián tiếp từ đoạn ba.

### content-editor I (10/12)
(content-editor I, bài 01–04 và phần chung `_topic.md`; không chạy lệnh, mọi số là đếm tay, dev chạy lại.) Draft AI, chưa duyệt. Đã làm: viết lại chữ cả 5 đoạn Đọc, dòng Ý chính, `> Câu hỏi trục`, dòng tự chấm K1–K16, dòng `> Soát`, `> qN: dựa trên` từng câu; bảng "Tên gọi thống nhất" và mục "Chữ cấm trong chữ bé nghe" trong `_topic.md`; bỏ tên nước và số khỏi chữ bé đọc.

**Tóm tắt từng bài**
- **01 Nhiên liệu hoá thạch:** nhiên liệu là sinh vật chết rất lâu (câu hỏi dẫn: năng lượng từ đâu) → than từ cây đầm lầy → dầu, khí từ sinh vật biển → đốt thì ra nhiệt, khói, khí các-bô-níc, cây xưa lấy khí này từ không khí → trả lời trục: năng lượng đầu tiên từ nắng ("pin Mặt Trời sạc"), nắng quay lại mỗi ngày còn nhiên liệu đốt nhanh hơn lúc hình thành. Trục: "Where did the energy in coal, oil and gas first come from?". Bỏ `non-renewable`; bỏ số khỏi đoạn.
- **02 Khí nhà kính:** nắng sưởi đất, đất toả nhiệt lên (con đường trưa nắng) → khí như tấm chăn giữ nhiệt → không có chăn thì lạnh như tủ đá, vấn đề là khi quá nhiều → đốt nhiên liệu thêm khí, Trái Đất ấm dần → đồ thị đường (đường lên dù lắc lư), rừng và biển hút khoảng một nửa khí thêm vào. Trục: "How do gases in the air change how warm Earth is?". Bỏ âm mười tám, mười lăm, "1800", "1900", "hơn một độ" khỏi đoạn.
- **03 Băng tan:** đá viên nổi trong ly → băng biển và băng trên đất → băng trên đất tan thì nước ra biển, biển dâng (thời băng hà ngược lại) → băng nổi tan, mực nước giữ nguyên (như đá viên trong ly) → nơi chỉ cao hơn mặt biển một chút chịu trước → thiên nhiên che chắn bờ, bùn bồi lên thì bờ cao dần. Trục: "How does melting ice change the sea, and what helps coasts?". Bỏ tên nước, "twenty centimetres", "1900", vệ tinh.
- **04 Sinh vật:** mỗi loài sống tốt trong một mức ấm (câu hỏi dẫn) → biển nóng quá lâu thì san hô trắng, vẫn sống → vùng sống dời về nơi mát → hoa, côn trùng ra sớm, bạn đồng hành lỡ nhau → trả lời trục: có chỗ để đi, nơi được bảo vệ, san hô hồi phục. Trục: "How do living things cope when their home gets warmer?". Bỏ "just over one degree", `heatwave`, `timing`.

**K14 đếm tay** (bold + khối từ vựng + nhãn thẻ Chơi, từ chưa học ở order 1–8 và bài trước): 01 = **4** (fossil fuels, coal, carbon dioxide, peat; trước 5) · 02 = **3** (greenhouse gases, line graph, global warming) · 03 = **4** (sea ice, glaciers, low-lying, salt marsh; trước 5) · 04 = **2** (bleach, range; trước 2). Chưa bài nào vượt 4. Nợ A5 (03) và 01 xử xong theo đếm tay.

**Khối bỏ hoặc thêm**
- Bỏ khối từ vựng: 01 `non_renewable` (`435e1d02-8403-4b3f-bac6-b701de20e1dc`); 03 `meltwater` (`752eb917-1487-4e8e-b0a7-b9957e6e1e6f`); 04 `heatwave` (`e1300338-8030-47fd-a07f-0c39e6f1e18c`), `timing` (`beb73af0-d37f-4142-bb7c-049da2537764`). Lý do: K14 (01, 03), K8 và từ thường (04).
- Thêm (id trống, dev chạy `ids`): 01 hai từ `swamp`, `plankton` (tier `extra`, không tính K14 core); 04 q3 hai thẻ sai mới `q3_algae`, `q3_forest` (thay `q3_timing`, `q3_heatwave`).
- `version` tăng: 01 `new_words` 1 → 2; 03 `new_words` 1 → 2; 04 `new_words` 1 → 2; 02 w1 1 → 2 (đổi câu hỏi). Khối khác giữ `version` (chỉ đổi chữ cùng nghĩa, kể cả 03 q6 statement "will rise" → "rises").
- Bỏ khối bold `{key}`: 01 `non-renewable`; 03 `meltwater`; 04 `heatwave`, `timing`. `bleaching` ở 04 và 03 `low-lying` có `{key}` đúng.

**Ký tự đoạn (EN/VI, đếm tay)** (EN ≤ 235 khi VI ≥ 235; không đoạn nào > 245)
- 01: 185/190, 212/230, 208/215, 183/200, 230/242 · 02: 171/165, 218/238, 182/195, 184/212, 234/235 · 03: 231/233, 182/191, 216/234, 218/242, 206/209 · 04: 200/210, 183/200, 204/215, 215/225, 232/235. VI là ước lượng; đoạn VI ≥ 235 (01 p5 242, 03 p4 242) có EN ≤ 235; **VI > 235 cần dev đếm lại** (01 p5, 02 p2, 03 p4).
- Câu EN ≤ 12 từ mọi nơi (đếm tay); không câu 13 từ nào.

**Hình cần mới hoặc đổi** (→ designer)
- 01 q2: hình câu hỏi đổi thành đầm lầy ướt (câu mới "In a wet swamp, dead plants pile up in the mud"); brief và alt đã sửa.
- 03: `read_p2` giữ ảnh, đổi alt (bỏ `meltwater`); từ `meltwater` không còn nên gỡ chỗ dùng thứ ba của ảnh. Thêm sau `read_p1`: không cần hình mới (hình `iceTwoPlaces` vẫn đúng).
- 04: thêm hai thẻ giấy cắt q3 (`algae`: chấm tảo xanh trôi trong nước; `forest`: mảng rừng xanh nhỏ); gỡ hình từ `heatwave` (mặt trời cam trên biển) và chỗ dùng của `timing`; hình câu hỏi mở (5:2) còn dòng sông, chữ không nhắc sông nữa (giữ hoặc bỏ sông tuỳ designer).
- 02 ice_core fact đổi chữ, ảnh giữ.
- `content/images/scientist/trai-dat-dang-nong-len/nhien-lieu-hoa-thach.json`, `bang-tan-nuoc-bien-dang.json`, `sinh-vat-khi-trai-dat-nong-len.json` có thể còn khoá hình của `non_renewable`, `meltwater`, `heatwave`, `timing` → dev gỡ sau khi grep `same_as` chéo bài.

**`[CẦN KIỂM]` mới** (pm cộng `cho-duy.md` mục 9)
1. 01 p5: so sánh "than như pin Mặt Trời đã sạc" (cây hứng nắng, than giữ năng lượng); nguồn chưa mở NASA, Met Office.
2. 02 p3: "lạnh như tủ đá" cho Trái Đất không có khí nhà kính (số gốc âm mười tám độ C, trong dòng `>`); nguồn NASA, Met Office, IPCC AR6 WG1 FAQ 7.1.
3. 02 p4, p5: "much more than long ago", "about half" (rừng, biển hút); nguồn NASA, NOAA, IPCC AR6 WG1 chương 5; bỏ Global Carbon Project.
4. 02 thẻ `ice_core`: `fact` nay "trước khi có con người" (bọt khí cổ nhất khoảng tám trăm nghìn năm, người hiện đại khoảng ba trăm nghìn năm); nguồn NOAA NCEI, IPCC AR6 WG1 chương 2.
5. 03 p3: đá nổi trong ly (nguyên lý Ác-si-mét), "hardly" vì nước ngọt/mặn khác chút; nguồn NASA Climate Kids, NOAA.
6. 03 p4: số hai mươi xăng-ti-mét chuyển hẳn sang dòng `>`; nguồn NOAA, NASA, IPCC AR6 WG1 chương 9; bỏ NSIDC, USGS khỏi nguồn cuối (còn ở dòng Chơi, xem câu hỏi dưới).
7. 04 p1: số hơn một độ chuyển sang dòng `>`; nguồn IPCC AR6 WG1, NASA (bỏ WMO).
8. `_topic.md`: misconception `fossil_fuels_from_dinosaurs` và `all_melting_ice_raises_sea` đổi nguồn sang NASA, NOAA, Met Office (bỏ EIA, NSIDC).

**Câu hỏi → pm**
1. `coal` vẫn tính K14 ở bài 01 (máy). Tôi đếm 4 kể cả `coal`. Nếu máy đếm thêm từ nào (ví dụ `swamp`, `plankton` tier extra) thì pm báo; `coal` có nên vào `non-concept-words-en.txt` không?
2. Bài 05 của J dạy `renewable`; bài 01 đã bỏ `non-renewable`. Nếu J cần đối lập, dùng chữ thường "burn faster than they form" như bài 01.
3. 08 w1 (J) trỏ bài 02 ("since 1800", "two parts → three") nhưng bài 02 không còn các số đó; **J phải đổi w1 của 08** theo "forests and oceans soak up about half the extra gas" (02 p5).
4. 02 w1 (Khởi động, `version` 2): đổi "absorbs" thành "bounces back the least" vì Khí hậu 02 không dạy `absorb`; đáp án vẫn đất sẫm. Pm xác nhận có đồng ý tăng `version`.
5. 02 q5: lựa chọn sai "ozone" và `_topic.md` mục Misconceptions (bác ý ô-dôn ở `feedback`) nằm ngoài đoạn đọc; giữ theo `_topic.md` hay bỏ lựa chọn (cần đổi `version`, hình mới)?
6. 03 Chơi: ghi chú còn nguồn USGS, NSIDC cho số "năm mươi tám mét" (chỉ ở dòng `>`, chữ bé không có số); pm cho giữ hay đổi sang NASA, NOAA?
7. 04 q5 (sâu non và chim non) dùng cặp loài chữ đoạn không nói trực tiếp; tôi ghi trong `dựa trên` là "tình huống mới, đề bài tự cho dữ kiện, áp nguyên lý đoạn bốn". Tester quyết: chấp nhận hay đổi sang cặp ong và hoa (đã có trong đoạn, nhưng thành DOK 2)?
8. `terms` cần chạy lại cả nhóm Scientist (so với HEAD) vì tôi bỏ `non-renewable`, `meltwater`, `heatwave`, `timing`.
9. Chưa làm: kiểm lại từng chữ Khởi động w1, w2 của 03, 04 (không đổi, trỏ bài còn nguyên); Chơi của 01, 02, 03, 04 giữ (chỉ đổi prompt 03). Dev quét `fit85` cho prompt Chơi mới của 03.

### dev pha A (10/12)
(dev, so với HEAD `9f58114`; chỉ lệnh đọc; hai chỗ sửa đã làm: `ids` cho chủ đề này (2 id mới ở 01: `swamp` `003dfb02`, `plankton` `2523f73a`) và thêm `coal` vào `tools/content-cli/data/non-concept-words-en.txt`. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/A9/`; JSON import lấy từ bản sao scratch có 3 khối từ vựng giả, vì repo không import được, xem lỗi 1.)

**LỖI (chặn build): `validate` 2 lỗi schema, `import` không ghi gì → I**
- `03:737` `/vocab`: cần ≥ 4 từ, đang có 3 (sau khi bỏ `meltwater`).
- `04:637` `/vocab`: cần ≥ 4 từ, đang có 2 (sau khi bỏ `heatwave`, `timing`).
→ **I** thêm khối từ vựng cho đủ 4. Chú ý K14: thêm một từ mới (kể cả `extra`) ở 03 đưa K14 lên 5 (thử với một khối giả: 5 > 4). Chọn từ đã học ở order 1–8 hoặc từ thường; đừng khôi phục `meltwater`.

**Cảnh báo toàn kho:** 2 lỗi, 633 cảnh báo (HEAD 683, 0 lỗi). Chủ đề lô này (không tính 03, 04 vì bị chặn ở schema): HEAD 82 → còn `md_needs_check` 9+1 và 0 cảnh báo rubric. Chạy trên bản sao (đã thêm khối giả để qua schema) còn: `rubric_lead_sentence` ×2: **01 `:152` p2** ("Long ago, giant ferns and trees fell into swamp mud", từ `swamp`, **I**) và **08 `:224` p5** ("Carbon sinks can grow again", **J**); `experiment_material_count` 07 (5 món, nợ HEAD, **J**). Hết: axis (8), sentence_length (6), read_paragraph_chars (5), number_density (3).
- Do lô gây ra, ngoài chủ đề: `rubric_term_ceiling` mới ở **Discoverer *Bảo vệ thiên nhiên* 02** (xem SK-157, do L).
- Có từ HEAD (không do lô): 0 ở chủ đề này.

**K14 (`terms`, mặc định `--unbold topic` và `--unbold group`, cùng số ở chủ đề này; trần 4):** 01 **4** (fossil fuels, swamp, peat, carbon dioxide; HEAD 4) · 02 3 · 03 **4** (sea ice, glaciers, low-lying, salt marsh; HEAD 5; không tính khối giả) · 04 1 (bleaching) · 05 2 (renewable, solar panels) · 06 **4** (soar, uneven, trade winds, wind turbines; HEAD 6) · 07 3 · 08 3. Không bài nào > 4.
- Ngoài lô bị đổi số: **Scientist *Đa dạng sự sống* 02: 4 → 5 (VƯỢT trần 4) chỉ ở `--unbold group`** (vertebrate, amphibians, warm-blooded, bottlenose dolphin, **plankton**). Nguyên nhân: khối từ vựng `plankton` (tier `extra`) mới ở 01 đang in đậm/vocab trong nhóm, nên bài 02 kia dùng `plankton` không in đậm bị tính. → **I**: bỏ khối `plankton` (còn `swamp`), hoặc báo pm. Chế độ mặc định (`topic`) không đổi.

**Ký tự đoạn Đọc (EN/VI):** 01 185/193 212/234 208/209 183/186 228/240 · 02 171/165 218/238 182/188 184/215 233/233 · 03 **231/250** 182/204 216/220 218/222 206/203 · 04 200/208 180/197 202/193 215/216 231/224 · 05 201/184 197/184 215/193 212/187 190/204 · 06 181/214 167/156 215/204 214/212 192/173 · 07 198/197 207/194 228/225 181/198 214/217 · 08 226/199 202/210 224/206 229/227 218/232.
- ≤ 245: **1 đoạn vi phạm: 03 p1 VI 250** (EN 231). → **I** rút VI ≥ 5 ký tự (không đổi nghĩa). Máy không báo (trần 265).
- EN > 235 khi VI ≥ 235: **0**.

**Câu dài nhất (đếm từ gạch nối là một):** đoạn Đọc EN ≤ **12** mọi bài (01 12, 02 12, 03 11, 04 12, 05 12, 06 11, 07 12, 08 12): đạt. Giải thích, feedback, hint EN ≤ **15** (dài nhất 15 ở 02, 03, 07, 08): đạt, không câu > 15.

**`version`:** không khối nào vượt HEAD + 1, không khối nào giảm. Tăng: 01 `new_words` 1→2, 03 `new_words` 1→2, 04 `new_words` 1→2, 02 w1 1→2 (đúng ghi chú của I) và **02 q5 1→2 (I chưa ghi lý do)** → I ghi lý do (nếu vì lựa chọn "ozone" thì ghi, tester cần biết vì đổi `version` phải có hình/đáp án mới).
**`-id`/`+id`:** `-` 01 `non_renewable` `435e1d02`, 03 `meltwater` `752eb917`, 04 `heatwave` `e1300338`, `timing` `beb73af0`, 05 `run_out` `f723b51e`, 06 `gust` `30cd8975`: khớp đúng lý do của I và J. `+` 01 `swamp`, `plankton`. Thẻ mới q3 `q3_algae`, `q3_forest` không có `id` (đúng). Không `id` cũ nào khác bị đổi.

**Chữ cấm (đọc theo `_topic.md` mục "Chữ cấm" + luật SK-156, bỏ dòng `>`, `image.brief`, `note`, Ghi chú):** 0 chữ cấm EN/VI (catastrophe, disaster, die out, thảm hoạ, tên nước…, "sẽ chìm", "sẽ biến mất"). Số: mỗi đoạn tối đa một (02 p5 "one half"; 05 p1 "eight minutes"; 08 p4 "half"). "We can" ngoài ô cuối 08: **06 p1 `:108` "…but we can see its work"** → **J** (đổi sang "its work is easy to see", hoặc pm cho giữ vì không phải hành động bé làm). 08 `:224` "We can" là ô cuối, được phép.

**Ghép ý chính (`--key-points`; chạy trên bản sao):** ô ghép 01–04 [2,3,4], 05 [1,2,5], 06 [1,3,5], 07 [1,2,5], 08 [1,2,4]: **khớp** `QuizWaveOneTests.swift` 863–870, không đổi dòng nào. 0 `key_point_picture`, không hoà. gap thấp: 02 ý 1 = **1**, 03 ý 1 = **1** (HEAD 3 và 2), 01 ý 2, ý 3 = 2, 06 ý 1 = 2.

**`images check`:** 17 file (cả hai chủ đề), lệch khung 0, `image_small` 0, `image_reused` 0; 03, 04 "chưa kiểm" (markdown chưa hợp lệ, xem lỗi 1). **Khoá mồ côi** (có trong `content/images/scientist/trai-dat-dang-nong-len/*.json`, không còn ô nào) → **designer**: 01 `vocab.non_renewable` · 03 `vocab.meltwater` · 04 `q3.q3_timing`, `q3.q3_heatwave`, `vocab.heatwave`, `vocab.timing` · 05 `vocab.run_out` · 06 `vocab.gust` (khoá `gust` đúng như J đoán; không `same_as` nào trỏ tới, đã grep). **Khoá thiếu hình:** 01 `vocab.swamp`, `vocab.plankton` · 04 `q3.q3_algae`, `q3.q3_forest` (+ khối từ vựng I sẽ thêm ở 03, 04). Chưa thấy khoá nào cho `ozone` ở 02 q5 là mồ côi (02: 47/47 khớp).

### content-editor I vòng 1b (10/12)
Sửa theo dev pha A (chỉ chữ; không đụng `image.*` của khối cũ, `same_as`, `id:` cũ). Draft AI.
- **03 thêm 2 khối từ ôn `extra`** (id trống): `sea_level` (mực nước biển) và `ice_age` (thời kỳ băng hà), bài gốc Scientist *Lịch sử Trái Đất* bài 5 (`thoi-ky-bang-ha`, id `fe9f1222`, `d01e8210`, tier core, đã grep). Hình dùng lại `read_think_same`, `read_p1` (designer gắn khoá). `term_keys` 5 từ; từ đã học không tính K14 (còn 4).
- **04 thêm 2 khối từ ôn `extra`** (id trống): `coral` (Discoverer *Đại dương* bài 4, `ran-san-ho`, id `bd34803f`) và `habitat` (Discoverer *Bảo vệ thiên nhiên* bài 4, `con-nguoi-thay-doi-noi-song`, id `9362e7c6`). Hình dùng lại `read_p2`, `read_p5`. `term_keys`: bleach, range, coral, habitat. `new_words` giữ version 2.
- **03 p1 VI** rút 250 → khoảng 240 ký tự (bỏ "khổng lồ", đổi "rộng lớn"); EN không đổi.
- **01:** bỏ khối `plankton` (id `2523f73a`), trong bài là chữ thường; còn `swamp` (K14 máy 4). Đoạn hai câu đầu viết lại không dùng `swamp`: "Long ago, giant ferns and trees fell into wet mud." (`swamp` xuống câu hai, không in đậm). Ghép ý chính 01 ý 1 ↔ đoạn 2 vẫn chung long, ago, mud.
- **02 q5:** thêm dòng `>` lý do tăng `version` (ozone → mặt đất ngừng toả nhiệt, hình mới).
- → designer: khoá `vocab.plankton` ở 01 thành mồ côi, gỡ; thêm hình khối `sea_level`, `ice_age` (03), `coral`, `habitat` (04).

### content-editor I vòng 2 (10/12)
Sửa theo tester vòng 1. Chỉ chữ; không đụng `image.*`, `id:`.
- **02 K5:** câu trục thêm vế "and how can we see it?" (VI "và làm sao ta thấy được?") để đoạn năm (đồ thị đường) trả lời; ý chính, ghép đoạn giữ. q4 `instruction` "Pick the right answer" (một đáp án đúng), giải thích bỏ "Only". `ice_core` fact: "from long before modern people". "about half" giữ (`[CẦN KIỂM]` NASA, IPCC AR6 WG1 chương 5 có ở dòng `>` đoạn năm).
- **03 q5 (K10, K4):** viết lại p4 nói thẳng "Warm water also takes up more room. In a thermometer, warm liquid rises the same way." (so sánh nhiệt kế, EN khoảng 207 ký tự); bỏ câu ví dụ Mê Kông, đảo Thái Bình Dương. q5 `version` 2: đổi chữ "space" → "room" (đáp án, hình giữ). `[CẦN KIỂM]` nhiệt kế/giãn nở: NOAA, NASA, IPCC (chưa mở). p1 bỏ dấu `;`. **Chưa làm:** thay lựa chọn sai `q5_fish` ("More fish swam…", K11) vì cần hình mới → pm/designer quyết.
- **04:** bỏ "only" ở feedback thẻ "Algae move back in", "must" → "can" (p1, hint EN/VI). **Chưa làm** (cần hình): thẻ "Algae move back in" → "Coral turns colourful again", `q4_fur` → "Plants moving to flat, hot land", `q1_float`, `q3_wing`.
- **01 (nhẹ):** giữ; câu "People burn…" ở p5 giữ vì Câu hỏi mở dựa vào đó (K10). q5 hai lựa chọn vô lý cần hình mới, chưa làm.

### designer (10/12)
(designer, lô 9; chỉ sửa `content/images/**`, `design/illustrations/**` và các dòng `image.*` trong md; không sửa chữ bài.)

**Đã vẽ (giấy cắt style E, mã `design/illustrations/trai-dat-dang-nong-len/lo9.mjs`, 5 hình, ra `content/images/own/trai-dat-dang-nong-len/`):**
- `01 q2`: đầm lầy ướt, ba thân cây chết, lá nằm trong nước nông, lớp bùn nâu dày có mẩu lá (thay hình rêu cũ). Không rêu.
- `02 q5.q5_ozone` (lựa chọn "The ground stopped giving off heat"): đường đất phẳng dưới nắng, trời trong, không có gì bốc lên. Giữ khoá, đổi hình, `title` đổi.
- `02 read_p4` (J báo): hình cũ hai bóng và ba bóng không khớp đoạn bốn hiện tại ("much more … than long ago"). Vẽ lại: hộp trái hai bóng, hộp phải bảy bóng. Đã sửa brief và alt EN/VI ở `02-khi-nha-kinh.md:195-197` ("few balls … many"). Hình này `08` w1 mượn, khớp chữ "so với ngày xưa".
- `04 q3.q3_algae`, `q3.q3_forest`: hai thẻ vuông cùng bộ `q3_range` (chấm tảo xanh trong nước; mảng rừng thông nhỏ).
- Nguồn và giấy phép: tự vẽ, không ảnh ngoài, không AI. Đúng "Quy ước hình": không bản đồ, không người, không logo, không cảnh nhà ngập, không con vật.

**Dùng lại (`same_as` trong cùng bài, đúng brief của I):** `01 vocab.swamp` → `learn.read.read_p2`; `03 vocab.sea_level` → `learn.read.read_think_same`; `03 vocab.ice_age` → `learn.read.read_p1`; `04 vocab.coral` → `learn.read.read_p2`; `04 vocab.habitat` → `learn.read.read_p5`. (Phiên chính muốn trỏ về bài gốc; brief trong bài đã ghi "Dùng lại" hình cùng bài và chữ alt khớp, nên giữ cách này, 0 hình mới. Muốn đổi thì I sửa brief.)

**Đã gỡ khoá (grep `same_as` chéo bài, chéo chủ đề: 0 con trỏ tới):** `01 vocab.non_renewable`; `03 vocab.meltwater`; `04 q3.q3_timing`, `q3.q3_heatwave`, `vocab.heatwave`, `vocab.timing`; `05 vocab.run_out`; `06 vocab.gust`. `01 vocab.plankton`: chưa từng có trong file chọn ảnh, nên không có gì để gỡ. Đã xoá 4 jpg và svg mồ côi (`run_out`, `q3_heatwave`, `q3_timing`, `vocab.heatwave`).
- Hai ảnh nợ Lahemaa và rêu than bùn: chưa mở được trang gốc ở phiên này (không có trình duyệt), vẫn nợ ở `cho-duy.md`.
- `04` hình câu hỏi mở (5:2) vẫn có dòng sông, giữ.

**Kết quả:** `images check` hai chủ đề (17 file): 0 lệch khung, 0 `image_small`, 0 `image_reused`; Scientist không còn "chưa kiểm". Chênh khoá chữ ↔ file chọn ảnh, tính trên bản import có id giả cho các khối thiếu `id` (03, 04): **0 thiếu, 0 mồ côi, 0 `same_as` chết** ở cả 8 bài. `validate` toàn kho: 2 lỗi `md_id_missing` (03 `:775`, `:786`; 04 `:664`, `:675`), là việc của dev chạy `ids`, không phải của hình.
- Tệp đã đổi: `content/images/scientist/trai-dat-dang-nong-len/{nhien-lieu-hoa-thach,khi-nha-kinh,bang-tan-nuoc-bien-dang,sinh-vat-khi-trai-dat-nong-len,nang-luong-tu-anh-nang,nang-luong-tu-gio}.json` (số `0.0`, `1.0` trong crop bị JSON.stringify viết `0`, `1`: không đổi nghĩa).

### tester rubric vòng 1 (10/12)
(tester; chỉ đọc 8 bài + `_topic.md` theo bản đang có lúc chấm; không chạy simulator, không sửa `content/`. Không bắt lại lỗi đã có tên người sửa ở `### dev pha A`: từ ôn bài 03/04, `plankton`, `wild`, châu Phi. Dòng = số dòng file bài hiện tại. Đã chạy grep chữ cấm trên chữ bé đọc, nghe; dưới đây là kết quả.)

**Bảng chấm** (K nặng: K1 K3 K4 K5 K8 K10 K14; "nhẹ" = sửa từng câu)
| Bài | Trượt | Mức | file:dòng · trích | Đề xuất | Người |
| --- | --- | --- | --- | --- | --- |
| 01 | K2, K10, K11, Chơi (nhẹ) | nhẹ | `01:201` p5 ba ý (nguồn năng lượng; đốt nhanh hơn; nắng gió nước quay lại). `01:372,381` q2 feedback "clay/ash" ngoài đoạn. `01:530,540` q5 "ferns grow inside coal", "someone drew leaves" vô lý (K11). `01:273,291` thẻ "soft brown coal/hard shiny coal" chưa có trong đoạn. | Giữ. Có thể bỏ câu "People burn…" khỏi p5 hoặc dời sang Câu hỏi mở; thay hai lựa chọn q5 bằng ý bé có thể nghĩ thật ("coal is made from rocks"). | I |
| 02 | **K5 (biên)**, K2, K15, K11, fact | **nặng (sửa 1 dòng)** | `02:127` câu trục "How do gases… change how warm Earth is?" nhưng đoạn cuối `02:202` mở câu hỏi mới ("How can we see Earth warming?") rồi sang đồ thị và "forests and oceans soak up half": đoạn cuối không trả lời câu trục (câu trả lời nằm ở p4 `:193`). p5 hai ý + 4 câu sự kiện. `02:447,456` q4 "Pick all" nhưng chỉ 1 đáp án, giải thích "Only one is right". `02:685` ice_core "before any person lived": bọt khí cổ nhất ~800 nghìn năm, hominin đã có. | Đổi câu trục thành "…, and how do we know?" (VI tương ứng), hoặc dời p4 xuống cuối. q4 đổi chỉ dẫn thành "Pick the right answer". fact đổi "before modern people lived". | I |
| 03 | **K10 + K4 (q5)**, K2, K11 | **nặng** | `03:193` p4 gánh hai ý (vùng thấp; nước ấm nở) và `03:194` "Warmer water also takes up a little more space." là câu cuối nhắc qua, không so sánh. `03:618–635` q5 (DOK3) lấy đúng câu này làm đáp án: vi phạm K10 "chi tiết nhắc qua không làm đáp án" và K4 (nước nở khi ấm, không so sánh). `03:655` q5_fish "More fish swam in the sea" vô lý (K11). `03:145` p1 câu 2 vế dùng `;`. | Tách: bỏ tên "Mekong Delta…" khỏi p4 để lấy chỗ viết "Warm water takes up more room, like the liquid rising in a thermometer" (+ `[CẦN KIỂM]`), hoặc đổi q5 sang hỏi điều p3 đã dạy. Thay q5_fish bằng "The land itself sank" hay ý tương tự bé từng nghe. | I |
| 04 | K10, K11 (nhẹ) | nhẹ | `04:294,300` Chơi thẻ "Algae move back in", feedback "come back **only** when the sea is cool": đoạn p5 `:201` chỉ nói san hô hồi phục, không nói tảo quay lại. `04:501–507` q4_fur "Every animal growing thicker fur" ngoài đoạn, có "Every" và nghe như Lamarck. `04:350–360` q1_float, `04:445` q3_wing lấp chỗ. `04:142` p1 "they **must** cope, move or change habits"; hint `04:616` "Where **must** living things go". | Bỏ "only" ở feedback; thẻ "Algae move back in" đổi thành "Coral turns colourful again". q4_fur đổi thành "Plants moving to flat, hot land". "must" đổi "can". | I |
| 05 | **K10 + K11 (q3)**, K2, K10 (q5), fact | **nặng** | `05:359` q3 "crocodiles {1} in the sun to warm their bodies" + `05:395–400` "sleep": một cá sấu ngủ dưới nắng cũng ấm lên, đáp án mơ hồ; feedback "Hiding in the shade", "cool mud" `:380,389` ngoài đoạn (p4 chỉ có "warm rocks"). `05:493` q5_rock "Cave rock… holds no stored sunlight energy" mâu thuẫn p4 `:155` ("warm rocks" nhận nhiệt Mặt Trời). `05:503` q5_dark lấp chỗ. `05:420–436` q4 đáp án than dựa vào w1, không phải đoạn. `05:109` p1 ba ý (nắng ấm; tám phút; không có nắng thì tối). `05:650` fact "heavier than ten blue whales": `[CẦN KIỂM]` dùng ước tính cũ ~1.900 tấn (`05:655`); số NPS hiện hành thấp hơn, chưa chắc hơn mười cá voi xanh. | q3: đổi "sleep/hide/dig" thành động từ rõ sai theo p4 ("swim", "run"), feedback chỉ dựa "warm rocks, bodies warm up". q5_rock/dark: feedback dùng p3 ("animals get energy by eating"). fact: "heavier than many blue whales" hoặc bỏ số. | J |
| 06 | **K4**, **dữ kiện p3**, **K10 (Chơi, q4)**, K12, K15 | **nặng** | `06:154` p4 "As Earth spins, these flows turn into steady trade winds": ý trừu tượng, không so sánh và không dòng `>` "không có so sánh an toàn". `06:146` p3 "Warm air gets lighter, cools and sinks": thiếu "high up", bé đọc thành "khí ấm thì chìm" (sai); VI `:147` tương tự. Thẻ Chơi `06:252` "Air cools up high" + feedback "Air high in the sky is cold" và `:218` "Cool air sinks": đoạn không nói "up high" (K10). `06:419` hint q4 "light and fluffy" lộ nhãn đáp án `06:429` "Fluffy dandelion seeds" (SK-047). `06:437–459` q4 feedback burr, xoài, đậu ngoài đoạn p2. `06:146` p3 bốn câu sự kiện (K15). | p3: "Warm air is lighter, so it rises. High up, it cools and sinks again." (sửa luôn thẻ Chơi). p4 bỏ "As Earth spins…" hoặc thêm `> không có so sánh an toàn` (K4). Hint q4: "Which seed is light enough for air to lift?" không lặp nhãn. | J |
| 07 | K2, K10 (nhẹ), K11 | nhẹ | `07:224` p5 hai ý (vòng nước không dừng; đập) và đoạn kết bằng mặt trái đập ("the river below changes"), câu hy vọng nằm đầu đoạn. `07:562–575` q3 "current", "puddle" ngoài đoạn; `07:535` "far-off storm" ngoài đoạn. `07:689` q5_same "water is water" vô lý. `07:215` "energy comes from the Moon, not the Sun" giản lược (Mặt Trời cũng góp), nên `[CẦN KIỂM]` ghi rõ. | Đảo thứ tự p5: đập trước, "Rain refills rivers… never stops" cuối. Thay "puddle/current" bằng "ripple/wave" đã học. | J |
| 08 | K4 (biên), K1, K2/K15, K10 (nhẹ), nhạy cảm (góp ý), fact | nhẹ | `08:215` p4 mở bằng ý trừu tượng "Carbon keeps moving…", năm câu, ba ý (lá hút/nhả; than; đốt; nửa). Không so sánh cho "các-bon bị khoá" (chỉ ẩn dụ "locked"). `08:441` kelp, `08:603` "millions of years" (feedback) ngoài đoạn. `08:569` q5 "People drain a peat bog…" kịch bản xấu, đáp án là các-bon bay ra: trái tinh thần "không hỏi điều tồi tệ". `08:675` sample "living things **must** move or change". `08:748` fact "more carbon than all the world's forests": `[CẦN KIỂM]` IPCC SRCCL chưa mở; so sánh sinh khối hay cả đất chưa rõ. | q5 đổi sang chiều tích cực ("A bog is kept wet. Why does that keep carbon in?"). Thêm một so sánh (nước có ga cho biển hút khí). fact: "twice as much as all forests' trees" kèm nguồn đã mở, hoặc bỏ so sánh. "must" → "can". | J |

**Kết luận từng bài:** ĐẠT (nhẹ): 01, 04, 07, 08. CẦN SỬA (có lỗi nặng, mỗi bài sửa gọn): 02 (K5 biên, 1 dòng), 03 (K10/K4 q5), 05 (q3), 06 (K4, p3, Chơi, q4).
**SK-156: KHÔNG ĐẠT vòng 1.** Không thấy lỗi K3 (mọi từ in đậm đứng sau câu tả ý), K8 (ý chính ≤ 1 thuật ngữ), K14 (≤ 4 theo máy dev pha A); K1 chỉ nhẹ ở 08 p4. Không lỗi nhạy cảm nặng.

**Luật nhạy cảm (đọc cả 8 bài, `_topic.md` Chữ cấm, misconception, `fact` thẻ thưởng)**
- Grep chữ cấm EN + VI (bỏ dòng `>`, `image.brief`, `note`): **0 hit**. Tên nước 0 (còn "Greenland, Antarctica, Mekong Delta, Pacific islands": tên vùng, pm đã nhận; "Sundarbans" ở thẻ `03` không phải tên nước). Dự báo tương lai: 0 (các "will/sẽ" chỉ ở câu hỏi dự đoán thí nghiệm, Dừng lại nghĩ, và "Earth would be…" phản thực ở `02:162`). Đổ lỗi: 0 ("you/your" chỉ ở `05:109` "your skin", `02:646` ví dụ chăn: không phải nguồn khí). "Em/We can": chỉ ở ô cuối 08.
- Số trong chữ bé đọc: `02:202` "about half", `08:215` "about half" (số khí hậu, có `[CẦN KIỂM]` NASA/IPCC, một số mỗi đoạn, có mốc), `05:109` "eight minutes", `07:215` "twice a day", thẻ: "ten-storey", "ten blue whales", "three metres" (`05:650`, `06:652`, `07:823`). Theo luật ticket (một số mỗi đoạn, có mốc, có nguồn) là đạt. **Nếu pm hiểu chặt "số khí hậu chỉ ở dòng ghi chú" thì `02:202` và `08:215` phải bỏ "about half" hoặc đổi "a big part".** Xin pm quyết.
- Giọng hy vọng: mỗi bài có câu tích cực (bảng dưới). Bài 03 p2 `:154` ("land ice is shrinking, so that water is returning") và 04 p2 ("hungry") có câu đỡ ở đoạn sau cùng bài.

**Bảng "điều tích cực"**
| Bài | file:dòng | Câu |
| --- | --- | --- |
| 01 | `01:201` | "But sunlight, wind and moving water come back daily." |
| 02 | `02:202` | "Luckily, forests and oceans soak up about half the extra gas." |
| 03 | `03:202` | "Mud builds up, so some shores grow higher." (cạnh: rừng ngập mặn, bãi lầy làm dịu sóng) |
| 04 | `04:200` | "Strips of forest… let animals reach cooler spots… many bleached corals recover." |
| 05 | `05:164` | "Living things can keep using its energy." |
| 06 | `06:163` | "The Sun keeps making wind, so wind does not run out." |
| 07 | `07:224` | "Rain refills rivers, because the water cycle never stops." (kết đoạn bằng mặt trái đập, xem dòng 07 ở bảng) |
| 08 | `08:224` | "Carbon sinks can grow again." |

**Chữ ô cuối bài 08** (`08:224`, `:225`): EN "We can help in small ways, too. We can plant a seed and care for the plants near us." · VI "Em cũng có thể giúp bằng những việc nhỏ. Em có thể gieo một hạt giống và chăm cây quanh mình." Đạt: hai câu dạng mời, việc nhỏ gắn cây, không "phải", không phải ý chính, Quiz không hỏi (grep "plant a seed" ngoài `08:224` = 0). Chỉ nên cân nhắc: nằm trong đoạn chung với "Seagrass comes back when the water stays clean", chưa tách thành ô riêng; chấp nhận.

**Hai việc pm quyết:** (1) `02:202`, `08:215` "about half" (trên). (2) `05:650` thẻ sequoia: dùng số nào, nguồn nào.
**Chưa kiểm:** TTS/ASR, fit, simulator (không nằm trong lượt này).

### designer vòng 2 (10/12)
- `05 q3.q3_swim`: vẽ giấy cắt style E (`design/illustrations/trai-dat-dang-nong-len/lo9b.mjs`, tự vẽ, không AI): cùng con cá sấu bơi dưới nước mát, trời mây xám, không nắng lên lưng. Đã sửa brief và alt ở `05-nang-luong-tu-anh-nang.md`. Gỡ `q3.q3_sleep` (xoá jpg, svg).
- `images check` hai chủ đề: 0 lệch khung, 0 `image_small`, 0 `image_reused`; chênh khoá chữ ↔ file chọn ảnh 0 thiếu, 0 mồ côi, 0 `same_as` chết. `validate` toàn kho: 0 lỗi (đã có id), 0 `image_reuse_target_missing` do lô này.

### tester rubric vòng 2 (10/12)
(tester; chỉ đọc, không sửa `content/`; chấm lại 02, 03, 05, 06 và đọc lướt 01, 04, 07, 08. Dòng = số dòng file bài hiện tại. Không simulator; TTS/ASR chưa kiểm.)

| Bài | Kết quả | file:dòng · trích | Đề xuất |
| --- | --- | --- | --- |
| 01 | ĐẠT (nhẹ, phiên chính nhận) | q5 hai lựa chọn vô lý còn nguyên (cần hình) | Giữ |
| 02 | ĐẠT | `02:127` câu trục nay "…, and how can we see it?"; `02:202` đoạn năm mở "How can we see Earth warming?" rồi đồ thị: trả lời được (K5 xong). `02:448` q4 "Pick the right answer." + giải thích "One answer is right" khớp một đáp án. `02:685` fact "from long before modern people": đúng (bọt khí cổ nhất ~800 nghìn năm). "about half" (`02:202`): có `> [CẦN KIỂM]` NASA, IPCC AR6 WG1 ch.5; khoa học đúng (đất liền + đại dương hút gần một nửa) | Giữ; pm nhận nguồn "about half" |
| 03 | ĐẠT | `03:193` p4 "Warm water also takes up more room. In a thermometer, warm liquid rises the same way.": đúng khoa học (nước giãn nở nhiệt), so sánh nhiệt kế quen, q5 `03:614` dựa đúng câu này (K10 xong, K4 xong). Hình `lowCoast` vẫn khớp chữ. Nhẹ: p4 vẫn hai ý (vùng thấp + nước nở) nhưng mỗi ý có câu đỡ; `q5_fish` (`~03:655`) vô lý, phiên chính nhận | Giữ |
| 04 | ĐẠT (nhẹ, phiên chính nhận) | thẻ "Algae move back in", `q4_fur` còn nguyên (cần hình) | Giữ |
| 05 | ĐẠT | `05:359` q3 nay bank bask/hide/dig/swim; hint "cold animal… morning sun"; feedback chỉ dùng "the Sun's heat" của đoạn bốn: đáp án một nghĩa (K10 xong). Nhẹ: "crocodiles swim in the sun" vẫn có thể bị bé cãi (cá sấu bơi dưới nắng cũng ấm), nhưng feedback "cool water" và hint dẫn đúng; ảnh `q3_swim` còn nợ designer (dòng `image.*` còn là cá sấu ngủ). `05:651` sequoia fact bỏ số cá voi: đúng; "wood built from air" là cách nói quen, có `[CẦN KIỂM]` NPS | Giữ; designer vẽ lại ảnh `q3_swim` |
| 06 | ĐẠT | `06:146` p3 "Warm air is lighter, and high up it cools and sinks. Cooler air flows in…": đúng (khí ấm nhẹ, bốc lên, nguội trên cao thì chìm), thẻ Chơi `06:218,252` khớp. `06:154` p4 bỏ "As Earth spins", "like rivers of air" đúng cho gió mậu dịch (khí mát chảy về xích đạo; không sai kiến thức), K14 không đổi. Hint q4 `06:419` hết "fluffy". Nhẹ: `06:423` explanation_wrong còn "Their fluffy tops catch the wind" (sau khi trả lời, chấp nhận); p3 câu "sinks" chưa nói chìm ở đâu, bé ổn | Giữ |
| 07 | ĐẠT (nhẹ, phiên chính nhận) | p5 thứ tự, q3, q5_same còn nguyên | Giữ |
| 08 | ĐẠT | `08:215` "Forests and oceans take back about half." giữ, `08:221` có nguồn NASA, IPCC; đúng khoa học. Ô cuối `08:224` hai câu "We can…" vẫn đạt. `08:748` peat fact (IUCN, "more than all forests") quen thuộc và đúng; q5 bog còn nguyên (nhận) | Giữ |

Luật nhạy cảm đọc lại sau sửa: không thêm chữ cấm, không tên nước mới, không dự báo, không đổ lỗi.

**Kết luận SK-156: ĐẠT vòng 2.** Nợ nhẹ ghi cho sau: ảnh `q3_swim` (05), `q5_fish`, hai lựa chọn 01 q5, thẻ 04 (đều cần hình).

### dev pha A2 (10/12; Scientist #9; chỉ lệnh đọc + `ids`; chưa `tts`, chưa `build`, không đụng `apps/ios`; HEAD `9f58114`)
(dev) `pgrep xcodebuild` rỗng. `ids`: 0 id mới (không còn `id:` trống). So HEAD dùng bản `git archive HEAD content`. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/A10/`.
**1. `validate --min-app-version 0.4.0 --key-points` toàn kho: 0 lỗi, 625 cảnh báo (HEAD 683).** Hai lỗi schema ở `03`, `04` (`/vocab` thiếu từ) đã hết. Chủ đề này (không tính `_topic`): HEAD 47 → **10**: `md_needs_check` 8, `rubric_lead_sentence` 1 (`08:224` "Carbon sinks can grow again", **có từ HEAD** `08:221`), `experiment_material_count` 1 (`07:313`, 5 món, **có từ HEAD**). Hết: axis (8), sentence_length (6), read_paragraph_chars (5), number_density (3), term_ceiling (2), lead_sentence 14 → 1. **Do lô sinh ra: 0** (ngoài `[CẦN KIỂM]`). **Ngoài lô mới phát sinh: 1** = `rubric_term_ceiling` Discoverer *Bảo vệ thiên nhiên* 02 (xem SK-157, **chưa xong**).
**2. K14 máy (`terms`; `topic` = `group` ở chủ đề này; trần 4):** 01 **4** (fossil fuels, swamp, peat, carbon dioxide) · 02 3 · 03 **4** (sea ice, glaciers `label`, low-lying, salt marsh; HEAD 5) · 04 **1** (bleaching; HEAD 2) · 05 2 · 06 **4** (soar, uneven, trade winds, wind turbines; HEAD 6) · 07 3 (rapids, dam, pebbles tumble `label`) · 08 3. Không bài vượt trần.
- **Khối ôn có tính là từ mới không? KHÔNG.** `sea_level`, `ice_age` (03): đã có ở Scientist *Lịch sử Trái Đất* 05 (order 7 < 9), máy ghi "đã thấy". `coral`, `habitat` (04): đã có ở Scientist *Đa dạng sự sống* 01 (alt) và 08 (nhãn), order 6 < 9. `range`, `trap` cũng "đã thấy". Vậy **K14 máy 03 = 4, 04 = 1**; nếu tính cả từ ôn thì tay 03 = 6, 04 = 3, nhưng máy và rubric chỉ đo từ mới.
- **Ngoài lô đổi số:** `--unbold topic`: chỉ *Bảo vệ thiên nhiên* 02 (3 → **4**, `wild`; trần 3, **vượt**). `--unbold group` thêm hai bài Scientist: `vong-doi-va-sinh-san/08` 6 → **7** (thêm `habitat`: nay là khối từ vựng ở `04` order 9, bài 08 Vòng đời order 5 dùng không in đậm; đã 6, vượt trần 4 từ HEAD) và `da-dang-su-song/06` 4 → **5** (thêm `corals`, do khối `coral` ở `04`; vượt trần 4, **mới**). → **pm nhận hay I bỏ khối `coral`/`habitat` ở 04** (mất ôn, đổi lại hết hai bài ngoài lô vượt trần ở chế độ `group`).
**3. Ký tự đoạn Đọc (EN/VI, code point):** 01 185/193 · **216/248 (!)** · 208/209 · 183/186 · 228/240; 02 171/165 · 218/238 · 182/188 · 184/215 · 233/233; 03 231/241 · 182/204 · 216/220 · 206/216 · 206/203; 04 199/210 · 180/197 · 202/193 · 215/216 · 231/224; 05 201/184 · 197/184 · 215/193 · 212/187 · 190/204; 06 180/212 · 167/156 · 228/220 · 215/222 · 192/173; 07 198/197 · 207/194 · 228/225 · 181/198 · 214/217; 08 226/199 · 202/210 · 224/206 · 229/227 · 218/232.
- **LỖI: `01` đoạn 2 VI 248 > 245** (EN 216). Do viết lại đầu đoạn bỏ `swamp` (I vòng 1b), VI dài thêm. → **I** rút VI ≥ 4 ký tự (không đổi nghĩa). `03` p1 VI 250 → 241: đạt. EN > 235 khi VI ≥ 235: 0 (sát: 02 p5 233/233, 01 p5 228/240, 03 p1 231/241: EN ≤ 235 đạt).
**4. Câu dài nhất (từ gạch nối là một):** đoạn Đọc EN ≤ **12** mọi bài (đạt). Giải thích, feedback, hint, gợi ý EN ≤ **15** (15 ở 02, 03, 07, 08): đạt, không câu > 15.
**5. `version` / `id`:** không khối nào vượt HEAD + 1, không khối nào giảm. Tăng 1 → 2: 01 new_words; 02 w1, q5; 03 new_words, q5; 04 new_words; 05 q3. Lý do đều đã ghi trong ticket (02 q5: ozone; 03 q5: space → room; 05 q3: sleep → swim, `:406`, `05:400`). `-id`: 01 `non_renewable` `435e1d02`; 03 `meltwater` `752eb917`; 04 `heatwave` `e1300338`, `timing` `beb73af0`; 05 `run_out` `f723b51e`; 06 `gust` `30cd8975`: khớp lý do. `+id`: 01 `swamp` `003dfb02`; 03 `sea_level` `06cb47bc`, `ice_age` `e068c572`; 04 `coral` `c1516d43`, `habitat` `ed0f30ab`. `plankton` đã bỏ (không còn id).
**6. Chữ cấm (chữ bé đọc, nghe; bỏ dòng `>`, `image.brief`, `note`, từ mục Ghi chú):** 0 hit EN và VI cho: catastrophe, disaster, crisis, emergency, doom, too late, die out, extinct, drown, blame, fault, guilty, government, Paris, Bangladesh, Netherlands, China, America, United States, India, thảm hoạ, khủng hoảng, tận thế, quá muộn, tuyệt chủng, chết đuối, đổ lỗi, chính phủ, Hà Lan, Trung Quốc, Mỹ, Ấn Độ, "sẽ chìm", "sẽ biến mất", "nhà em". **Không tên nước nào** (còn: Grin-len, Nam Cực = vùng tự nhiên, `03` thẻ `arrange_greenland`/`arrange_antarctic`, `02` fact "Antarctic ice": cho phép). **"We can": chỉ ở ô cuối `08` p5 `:224`** (đúng luật); `06` p1 hết "we can see" (nay không còn). "We cannot see" ở `02:146` là phủ định về khí, không phải hành động bé làm. "you/your" chỉ ở câu hỏi, gợi ý, ví dụ thân mật (`01:140, 269`, `02` p-explanation, `07:418`...), không phải "you" làm nguồn khí. Số: mỗi đoạn ≤ 1.
**7. Ghép ý chính (`--key-points`):** ô ghép 01–04 [2,3,4]; 05 [1,2,5]; 06 [1,3,5]; 07 [1,2,5]; 08 [1,2,4]. **Khớp đủ 8 dòng `QuizWaveOneTests.swift:863–870`, ios-dev không phải đổi dòng nào.** 0 `key_point_picture`, không hoà. **Gap thấp nhất = 1:** 02 ý 1 (ô 2 điểm 4, ô 3 điểm 3), 03 ý 1 (ô 2 điểm 4, ô 3 điểm 3). Gap 2: 01 cả ba ý, 06 ý 1, 02 ý 2, 03 ý 2. Không hoà.
**8. `images check` (cả hai chủ đề, 17 file):** lệch khung 0 · `image_small` 0 · `image_reused` 0. Khoá chữ ↔ file chọn ảnh (tính trên JSON import hiện tại): **0 thiếu, 0 mồ côi** cả 8 bài (48/47/58/49/43/44/58/54 khoá).
**Cần làm:** (a) **I** `01` p2 VI ≤ 245. (b) pm: nhận hay bỏ khối `coral`/`habitat` ở 04 (chế độ `group`, hai bài Scientist ngoài lô thêm 1). (c) `sea_level`, `ice_age`, `coral`, `habitat` không tính K14, không cần quyết thêm.

### phiên chính sau dev pha A2 (10/12)
- Tester rubric vòng 2 ĐẠT cả hai ticket (bảng ở `### tester rubric vòng 2 (10/12)`).
- Quyết định:
  - `wild` thêm vào `tools/content-cli/data/non-concept-words-en.txt`. Lý do: tính từ đời thường "hoang dã", không gọi tên khái niệm (cùng kiểu `coal`). *Bảo vệ thiên nhiên* 02 về K14 3, đúng trần.
  - Nhận khối ôn `coral`, `habitat` (Scientist 04) và `sea_level`, `ice_age` (03). Chế độ mặc định không đổi bài nào ngoài lô. Chỉ ở `--unbold group`: `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5. Ghi nợ A5 cùng nợ `drought` lô 8, soát khi viết lại các chủ đề đó.
  - Scientist 01 đoạn 2 VI 248 → 244 (bỏ chữ "một"), phiên chính sửa.
  - "fluffy" ở Scientist 06 `explanation_wrong` q4: tester nhận, vì chữ này hiện sau khi trả lời, giữ nguyên.
- Chỉ **dev pha A3** được chạy `run-vi.sh` (bài học lô 8). Phiên chính không khởi động TTS.

### ios-dev 10/12 (test lô 9)
(ios-dev 10/12; chung SK-156 + SK-157. Chỉ sửa `apps/ios`, chỉ code: **chưa build, chưa chạy test, không simulator** vì dev đang `tts`/`build`. Không `content/`. Không commit.)

**Ghép ý chính đối chiếu:** script lô 8 `/private/tmp/claude-501/s/235946646309/scratchpad/ios-lo8/kp.mjs` với `packages/content-schema/test-vectors/tools/reference-engine.mjs` trên md hiện tại, 17 bài: khớp đủ bảng dev A2 của hai ticket. Scientist 01–04 [2,3,4] · 05 [1,2,5] · 06 [1,3,5] · 07 [1,2,5] · 08 [1,2,4] (gap thấp nhất 1: 02 ý 1, 03 ý 1). Discoverer 01, 02 [2,3,5] · 03 [2,3,4] · 04 [1,3,4] · 05 [1,2,4] · 06 [2,3,4] · 07 [1,2,4] · 08, 09 [2,3,4] (gap thấp nhất 2). Cả 17 bài lệch 1-2-3 nên cả 17 có dòng (luật bảng; `moved == table.count` tăng 1 cùng bảng).

**File đổi (3)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`KeyPointPicturesTests.table`): **thêm** `"cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 4]`; 8 dòng Scientist #9 và 8 dòng Discoverer #11 khác giữ; chú thích SK-156, SK-157 (ô yếu).
- `apps/ios/ScienceKidsUITests/SK110ScientistTopic9UITests.swift`: chú thích SK-156 (khoá đổi; 3 test cũ đọc lại với md: bài 3 "Melting floating ice", 4 món, `axis`; bài 7 "Water from higher up"; bài 8 `cycle`: **khớp, không sửa**). **Mới** `testLesson2RewrittenToReward` (bài 02 mẫu B6, bảng `row`, q5 lựa chọn mới, `checkRecap: true`, ảnh `sk156-l2-*`); **mới** `testEveryParagraphWithVIFits` (8 × 5 = 40 đoạn, tóm tắt `sk156-fit-summary`).
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: **mới** `testPlantsLesson6RowToReward` (bài 06, 4 ô Học, bảng `row` 5 chỗ, q5 `arrange_board`, Tổng kết đối chiếu gói: không `nectar`, không `hive`; ảnh `sk157-p6-*`), `testEveryPlantsLessonOpensItsPlay` (9 bài).

**Grep lại `apps/ios` (test, app; bỏ `TestContent`, `.build`):** `non_renewable`, `meltwater`, `heatwave`, `timing`, `gust`, `run_out`, `plankton`, `taproot`, `q2_petals`, `explore_store`, `q5_sand`, `nectar`, `hive`, `q3_sugarcane`, `q3_sleep`, `q3_heatwave`, `q3_timing`, ozone, slug 17 bài: **0 chỗ gắn**. `SK095PlantsUITests` (bản đồ 9 bài, bài 1 rổ, bài 9 `axis` 5 chỗ) đọc gói, Chơi không đổi khoá: giữ. `ContentPackTests:98–99, 125–126` (9 và 8 bài), `SyllabusTests:126`, `InfoPlistTests`: `collectibleSetNames` có `plant_life` "Plant life cards"/"Thẻ sự sống của cây", `collectibleSetNamesScientistLate` có `green_planet` "Green planet cards"/"Thẻ hành tinh xanh"; md dùng đúng hai bộ (8 thẻ `green_planet`, 11 dòng `plant_life`), khoá thẻ thưởng không đổi: **không sửa**.

**Lệnh cho tester (một lượt chung SK-156 + SK-157, chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev đã `tts` + `build` xong (phẳng + `--split`), `pgrep -fl "content-cli|cli.ts|run-vi.sh"` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk156-157-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở 3 file trên thì trả ios-dev. Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=climate-change-and-sustainability-non-statutory,what-plants-do-and-what-they-need \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk156-157.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/SeededOrderTests \
  -only-testing:LessonPlayerTests/OrderLockTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ContentKitTests/JourneySegmentTests \
  -only-testing:ContentModelTests/SyllabusTests \
  -only-testing:ScienceKidsTests/OnboardingModelTests \
  -only-testing:ScienceKidsTests/AppModelTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/ContentTextTests \
  -only-testing:ScienceKidsTests/ArtTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  -only-testing:ScienceKidsUITests/SK110ScientistTopic9UITests \
  -only-testing:ScienceKidsUITests/SK095PlantsUITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testPlantsLesson6RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryPlantsLessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  2>&1 | tee build/sk156-157.log
```
Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

*Thời lượng ước:* build 1–5 phút; unit ~5 phút; SK110 5 test ~13 phút (bản đồ ~40 s, bài 3 thí nghiệm ~150 s, bài 8 ~100 s, bài 2 ~110 s, 40 đoạn ~290 s); SK095 3 test ~5 phút; SK117 2 test ~4 phút (bài 6 ~100 s, mở Chơi 9 bài); SK116 2 test ~5 phút (8 bảng Scientist, 5 bảng Discoverer). **Tổng ≈ 35 phút.** Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `ContentPackTests`, `InfoPlistTests`, `SK110…/testLesson2RewrittenToReward`, `SK110…/testEveryParagraphWithVIFits`, `SK117…/testPlantsLesson6RowToReward`, `SK117…/testEveryPlantsLessonOpensItsPlay`.

### dev pha A3 + TTS + build (10/12)
- Người chạy: dev pha A3 (phiên con của phiên chính), HEAD `9f58114`, số liệu và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/L9run/`. Không commit, không publish thật, không sửa `content/*.md`, không đụng `apps/ios`.
- **A3 chặn: đạt.** `ids` 0 id mới. `validate content --min-app-version 0.4.0 --key-points`: 0 lỗi, 624 cảnh báo toàn kho. Cảnh báo ở hai chủ đề lô 9 còn lại là nợ HEAD, không do lô: `md_needs_check` (mọi bài), Scientist 07 `experiment_material_count` (5 món), Scientist 08 `:224` `rubric_lead_sentence`, Discoverer 04 `:502` và 06 `:481` `arrange_layout_mismatch` (pm ghi nợ A5). `terms`: Scientist tối đa 4/4 (01, 03, 06 = 4), Discoverer tối đa 3/3, cả `--unbold topic` và `group`; cả hai chế độ cùng số. *Bảo vệ thiên nhiên* 02 K14 về 3 sau `wild`; 01, 04, 06 của chủ đề đó vượt trần có từ trước lô (chỉ đổi dòng `image.brief`). Ký tự đoạn Scientist: lớn nhất VI 244 (01 p2), 241 (03 p1), 240 (01 p5), 238 (02 p2); EN các đoạn đó 216, 231, 228, 218 (đều ≤ 235 khi VI ≥ 235). Discoverer: không đoạn nào > 235. `version` khối ≤ HEAD + 1: 0 vi phạm (Scientist 01:1, 02:2, 03:2, 04:1, 05:1; Discoverer 01:2, 03:1, 06:1 khối tăng).
- `pgrep xcodebuild` rỗng trước TTS và trước build. Swap: đầu lượt used 13 828 MB / free 1 531 MB; sau VI used 12 508 MB / free 804 MB (total 13 312 MB).
- `run-vi.sh` chỉ một bản, do dev pha A3 khởi động lúc 06:19:05 (`pgrep -f run-vi.sh` rỗng trước đó); `nohup … & disown`, tiến độ `L9run/progress.txt`, kết thúc `VIDONE` lúc 08:25:42, không `FAIL`.
- `import` exit 0 · `images fetch` exit 0 (hai chủ đề).
- `tools/content-cli/tts-vi/variants.json`: +1 846 dòng, 0 dòng xoá (135 823 → 137 669). `tools/content-cli/data/non-concept-words-en.txt` +2 dòng (do phiên chính, không phải build).
- Build toàn kho (273 file JSON, `--min-app-version 0.4.0 --require-lang en,vi`): gói phẳng `content_version` **5d6310d0fd43**; gói tách **66e95ee210cd**. Ảnh 5 641 (`CHECK_PACK_IMAGE_COUNT`). Exit code: `build` phẳng 0 · `build --split` 0 · `publish --dry-run` 0 · `check-pack` phẳng 0 · `check-pack` remote 0 · `check-bundle` 0. Không publish thật.
- Clip EN: 196 mới / 748 dùng lại (944 duy nhất). Clip VI: 193 mới / 750 dùng lại (943 duy nhất). Thời gian VI: 6 838 s (xong 08:13:04).
- Cờ ASR clip VI mới: **40 `asr` + 1 `long_pause`** (chữ đầy đủ trong `content/.audio/report-trai-dat-dang-nong-len-01_02_03_04_05_06_07_08-vi.json`; danh sách `L9run/flags.txt`). Theo bài: 01 ×6 (`learn/0/paragraphs/1`, `paragraphs/3`, `quiz/2/explanation_wrong`, `quiz/3/explanation_correct`, `quiz/3/explanation_wrong`, `quiz/3/options/2/feedback`) · 02 ×11 (`key_points/2`, `warmup/1/explanation_wrong`, `learn paragraphs/0,1,3`, `quiz/3/explanation_correct`, `quiz/3/explanation_wrong`, `quiz/4/prompt`, `quiz/4/explanation_wrong`, `quiz/4/options/1/feedback`, `quiz/4/options/3/feedback`) · 03 ×4 (`key_points/2`, `learn paragraphs/0`, `quiz/2/explanation_wrong`, `quiz/3/explanation_correct`) · 04 ×1 **`long_pause`** (`learn/0/paragraphs/1`, "Khi biển nóng quá lâu, san hô có thể chuyển sang màu trắng…") · 05 ×2 (`quiz/3/options/2/feedback` "Hòn cuội…", `reward/collectible/fact` cây cự sam) · 06 ×7 (`learn paragraphs/0,1,2`, `quiz/3/options/1/feedback`, `quiz/4/explanation_correct`, `quiz/4/explanation_wrong`, `quiz/4/options/0/label`) · 07 ×2 (`learn paragraphs/0,1`) · 08 ×8 (`key_points/0,2`, `warmup/0/prompt`, `warmup/0/explanation_correct`, `learn paragraphs/0,1,4`, `open_response/sample_answer`). Chung: phần lớn do "các-bô-níc" / "các-bon" máy nghe thành "carbon"; cần tai người nghe lại.
- Mã gói chủ đề (phẳng và tách giống nhau): `trai-dat-dang-nong-len` pack.json 616,2 KB · version **177ad19f75e3**.

### tester lượt simulator (10/12)
(tester 10/12; một lượt chung SK-156 + SK-157; iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không máy khác; không sửa code, không commit.)

- **Kết luận phần test iOS: ĐẠT.** 0 hỏng, 0 chập chờn, không chạy lại lần nào.
- **Lệnh:** đúng như mục `ios-dev 10/12 (test lô 9)`, từ `apps/ios`: `xcodebuild build-for-testing` (log `apps/ios/build/sk156-157-build.log`, `** TEST BUILD SUCCEEDED **`, exit 0, 16 s, 3 file test của ios-dev biên dịch sạch) rồi `TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK116_TOPICS=climate-change-and-sustainability-non-statutory,what-plants-do-and-what-they-need xcodebuild test-without-building ...` đủ 26 `-only-testing`. Trước chạy `pgrep` rỗng (không xcodebuild/content-cli/run-vi). Simulator đã boot sẵn (phiên chính hạ âm lượng); sau lượt đã `xcrun simctl shutdown 3E0435D8-...` (trạng thái Shutdown).
- **Swap (free / total 13 312 MB):** trước build 1 457 MB; trước test 1 146 MB; sau test 1 722 MB. Đều ≥ 0,5 GB.
- **Thời lượng:** test 09:26:28 → 09:50:49, `Testing started completed` 1 453,6 s (≈ 24 phút 14 s; ước 35 phút). Kết thúc `** TEST EXECUTE SUCCEEDED **`.
- **Log:** `apps/ios/build/sk156-157.log` · xcresult `apps/ios/build/sk156-157.xcresult`.

| Lớp | Chạy | Đạt | Hỏng | Ghi chú |
| --- | --- | --- | --- | --- |
| LessonPlayerTests (9 suite: KeyPointPictures, Recap, SeededOrder, OrderLock, PlayPack, WordFitLayout, PackVoice, ArrangeFit, ArrangePack) | 43 | 43 | 0 | `KeyPointPicturesTests` 0,45 s: bảng `table` mới có `hoa-va-su-thu-phan` khớp reference-engine |
| ContentKitTests (ContentPack, LessonCovers, JourneySegment) | 29 | 29 | 0 | ContentPackTests 51,7 s (9 và 8 bài, gói phẳng) |
| ContentModelTests (Syllabus) | 6 | 6 | 0 | |
| ScienceKidsTests (OnboardingModel, AppModel, BundledContent, ContentText, Art, InfoPlist, MaterialIcon) | 50 | 50 | 0 | InfoPlistTests: bộ thẻ `green_planet`, `plant_life` đạt |
| UI: SK095PlantsUITests | 3 | 3 | 0 | bài 1 rổ 98 s, bài 9 bảng 95 s, mở 9 bài 27 s |
| UI: SK110ScientistTopic9UITests | 5 | 5 | 0 | 632 s; gồm `testLesson2RewrittenToReward` (mới) và `testEveryParagraphWithVIFits` (mới, 40 đoạn, 281 s) |
| UI: SK116ArrangeLabelsUITests (`testEveryScientistBoard` 8 bảng 241 s; `testEveryDiscovererBoard` 5 bảng 134 s) | 2 | 2 | 0 | |
| UI: SK117DiscovererPlayUITests (`testPlantsLesson6RowToReward` 92 s; `testEveryPlantsLessonOpensItsPlay` 45 s) | 2 | 2 | 0 | |
| **Tổng** | **140** (128 unit + 12 UI) | **140** | **0** | |

- **Test hỏng:** không có. Không có lỗi nội dung, lỗi test, hay lỗi môi trường để chuyển ai.
- **Chưa kiểm (ngoài phạm vi lượt):** máy khác iPhone 16, iPad, VoiceOver; nghe thử clip VI mới (cờ ASR chờ Duy, `cho-duy.md` mục 8).

**Tiêu chí nghiệm thu phần test iOS đã kiểm (không tự tick, để pm):**
- Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests`, `SK110ScientistTopic9UITests`, `ContentPackTests`, `InfoPlistTests` (`green_planet`) xanh; chơi trọn một bài (bài 02 `testLesson2RewrittenToReward`, bài 03, 07, 08 qua SK110) trên iPhone 16 tắt tiếng: đạt.
- Đo fit mọi đoạn bật VI của 8 bài: `testEveryParagraphWithVIFits` (8 × 5 = 40 đoạn) đạt, thẻ không tràn hàng nút.
- Swap ≥ 0,5 GB lúc tới lượt, không phát sinh nợ "chưa chạy simulator".
- Gói dùng để test là gói build `5d6310d0fd43` (phẳng) / `66e95ee210cd` (tách) của dev A3; các tiêu chí rubric, số liệu, TTS, build, commit không thuộc lượt này.

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 14 tiêu chí: **12/14 tick**. Chưa tick: ô `run-vi.sh` (thiếu PID, thiếu kết quả `pgrep -fl 'content-cli|cli.ts'`, dòng ghi tên viết sau khi chạy; chi tiết trong ô) và ô commit (phiên chính tick sau khi commit `d0fc8f2`). Trạng thái `done` theo lệnh phiên chính; ô `run-vi.sh` chờ phiên chính xác nhận.

**Đối chiếu dòng đỏ lần đầu (dev A → A2 → A3)**
| Lần đầu ở | `file:dòng` · mã | Người sửa | Kết quả chạy lại |
| --- | --- | --- | --- |
| dev A | `03:737`, `04:637` `/vocab` dưới 4 từ (lỗi schema, chặn `import`) | I vòng 1b: khối ôn `sea_level`, `ice_age` (03); `coral`, `habitat` (04) | A2: 0 lỗi |
| dev A | `01:152` `rubric_lead_sentence` (`swamp` ở câu đầu đoạn 2) | I vòng 1b | A2: hết |
| dev A | `08:224` `rubric_lead_sentence`; `07` `experiment_material_count` (5 món) | không sửa: có từ HEAD | nợ A5 |
| dev A | ngoài lô `da-dang-su-song/02` K14 `group` 4 → 5 (`plankton`) | I vòng 1b bỏ khối `plankton` | A2: hết |
| dev A | `03` p1 VI 250 > 245 | I vòng 1b | A2: 241 |
| dev A | `06:108` p1 "we can see" ngoài ô cuối 08 | J | A2: hết |
| dev A | `02` q5 `version` 2 chưa ghi lý do | I vòng 1b | A2: có lý do (ozone) |
| dev A | khoá ảnh mồ côi | designer gỡ 8 khoá sau grep `same_as` | A2, A3: 0 mồ côi, 0 thiếu |
| A2 | `01` p2 VI 248 > 245 | phiên chính (bỏ chữ "một") | A3: 244 |
| A2 | ngoài lô `--unbold group`: `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5 | phiên chính nhận | nợ A5 |
| A2 | ngoài lô `bao-ve-thien-nhien/02` K14 4 (`wild`, do SK-157) | phiên chính: `wild` vào `non-concept-words-en.txt` | A3: 3 |

**Bảng số trong chữ bé đọc** (pm lập 10/12, thay phần dev pha A chưa làm; grep các trường `.en` bé đọc, nghe của 8 bài)
| Số | `file:dòng` | Loại | Nguồn (dòng `> [CẦN KIỂM]`) |
| --- | --- | --- | --- |
| "about half" (rừng, biển hút phần khí thêm vào) | `02:203` | khí hậu | `02:209` IPCC AR6 WG1 ch.5; NASA Earth Observatory (chưa mở) |
| "about half" | `08:215` | khí hậu | `08:221` NASA Earth Observatory; IPCC AR6 WG1 ch.5 (chưa mở) |
| "about eight minutes" (ánh nắng tới Trái Đất) | `05:109` | thiên văn | `05:114` NASA Space Place |
| "twice a day" (thuỷ triều) | `07:215` | | `07:221` NOAA Ocean Service |
| "ten-storey building" (thẻ cây vảy) | `01:683` | | `01:688` NHM London; UCMP Berkeley |
| "more than three metres" (sải cánh hải âu lớn) | `06:652` | | `06:657` Britannica; British Antarctic Survey |
| "more than three metres" (cá hồi nhảy thác) | `07:823` | | `07:828` NOAA Fisheries |
| ba viên đá, nửa giờ; hai vốc gạo, mười và bốn mươi xăng-ti-mét | `03:325`, `:360`, `:381`; `07:353`, `:395`, `:416` | số đo thí nghiệm | không cần nguồn |
| "a few hundred years" | `06:74` | câu Sai của Khởi động; lời giải thích nói ánh nắng không cạn | không phải dự báo, pm nhận |

Các số khí hậu khác (âm mười tám độ C, 280 → hơn 420 phần triệu, hơn một độ, hai mươi xăng-ti-mét, một phần tư, năm mươi tám mét) chỉ còn ở dòng `>`.

**Nợ mới (ghi `autopilot.md` A5)**
- **Hình `02` `read_p4` (mẫu `airJars`, designer vẽ lại 10/12) phóng đại.** Hộp trái 2 bóng, hộp phải 7 bóng, tức gấp 3,5 lần; khí các-bô-níc thật tăng khoảng 280 → hơn 420 phần triệu, chỉ gấp khoảng 1,5. Bé dễ hiểu là khí tăng nhiều hơn thật. Ba dòng `>` (`02:133`, `02:199`, `02:200`) và ghi chú `02:721` còn ghi "hai quả bóng, ba quả bóng". Hướng sửa: designer vẽ lại theo tỉ lệ 2 : 3 (hoặc 4 : 6) mà vẫn thấy rõ "nhiều hơn"; content-editor sửa các dòng `>`. Bài 08 w1 mượn hình này. Không chặn commit: chữ bé đọc đúng ("much more … than long ago") và không có số.
- Lỗi nhẹ tester và phiên chính đã nhận, cần hình mới mới sửa được:
  - 01 q5 hai lựa chọn vô lý (`01:530`, `:540`); 01 thẻ Chơi "Soft brown coal", "Hard shiny coal" chưa có trong đoạn (`01:273`, `:291`);
  - 03 `q5_fish` (K11);
  - 04 thẻ Chơi "Algae move back in", `q4_fur` ("Every animal growing thicker fur", `04:505`, nghe như Lamarck), `q1_float`, `q3_wing` lấp chỗ;
  - 07 đoạn 5 kết bằng mặt trái của đập; q3 "current/puddle"; `q5_same`;
  - 08 q5 kịch bản tháo nước đầm lầy than bùn (nên đổi sang chiều tích cực); chưa thêm so sánh nước có ga;
  - 06 "fluffy" trong `explanation_wrong` (nhận, không sửa).
  
  Ưu tiên `04` `q4_fur` và `08` q5 vì chạm luật nhạy cảm.
- Ghép ý chính gap 1 ở 02 ý 1, 03 ý 1 (không hoà, test xanh): soát lại khi sửa chữ hai đoạn đó.

**`[CẦN KIỂM]` mới của lô** (so bản chép HEAD `L9run/head/`; 83 → 89 lần cờ cả chủ đề; dòng cũ chỉ đổi nguồn không kể):
- **`02` p5 và `08` p4 "about half"**: rừng và biển hút khoảng một nửa phần khí thêm vào (IPCC AR6 WG1 ch.5; NASA Earth Observatory). Đúng nghĩa: đất liền (rừng, đất, cỏ) và đại dương hút khoảng một nửa lượng khí con người thải thêm **mỗi năm**, nửa kia ở lại không khí. Rủi ro hiểu sai: "rừng và biển lo được một nửa nên không sao", "một nửa khí đang có trong không khí bị hút", hoặc chỉ rừng làm việc này. Không nhận thì đổi "a big part" · "một phần lớn".
- `01` p5 so sánh **than "như pin Mặt Trời đã sạc"** (NASA, Met Office, chưa mở).
- `02` p3 **không có khí nhà kính thì Trái Đất "lạnh như tủ đá"** (âm mười tám độ C chỉ ở dòng `>`; NASA, Met Office, IPCC AR6 FAQ 7.1). `02` p4 "much more … than long ago" kèm hình 2 → 7 bóng (nợ trên). Thẻ lõi băng "from long before modern people" (bọt khí cổ nhất khoảng 800 nghìn năm; NOAA NCEI, IPCC AR6 ch.2).
- `03` p3 băng nổi tan thì mực nước "hardly" đổi (NASA Climate Kids, NOAA). `03` p4 **nước ấm chiếm chỗ hơn, như chất lỏng trong nhiệt kế dâng lên**; số hai mươi xăng-ti-mét chỉ ở dòng `>`. `03` Chơi "năm mươi tám mét" chỉ ở dòng `>`, giữ NSIDC, USGS (`03:290`, pm nhận).
- `04` p1 "hơn một độ" chuyển sang dòng `>` (IPCC AR6, NASA).
- `05` p1 "about eight minutes" (NASA). `05` thẻ cự sam: bỏ "nặng hơn mười cá voi xanh", còn "gỗ phần lớn làm từ không khí" (NPS).
- `06` p3 **khí ấm nhẹ, lên cao thì nguội và chìm** (giản lược vòng đối lưu). `06` p4 gió mậu dịch **"như những dòng sông không khí"** (không nói lực Cô-ri-ô-lít; NOAA, Met Office). `06` q5 gió biển mạnh nhất vào chiều nắng (NOAA NWS, Met Office).
- `07` p3 năng lượng thuỷ triều "đến từ Mặt Trăng, không phải Mặt Trời" (giản lược; Mặt Trời góp phần nhỏ). `07` p5 mặt trái của đập dẫn USGS (`07:231`, pm nhận).
- `08` p2 "khoảng một phần tư" chỉ ở dòng `>`. `08` p5 rừng, cỏ biển hồi phục (NOAA, IPCC AR6 WG2). **Thẻ rêu than bùn "giữ nhiều các-bon hơn mọi khu rừng"** (`08:754`, IPCC SRCCL, chưa mở).
- `_topic.md`: misconception đổi nguồn sang NASA, NOAA, Met Office (bỏ NSIDC).
