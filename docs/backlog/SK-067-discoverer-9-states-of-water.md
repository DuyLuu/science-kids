# SK-067 · Soạn Discoverer #9 *Nước đổi dạng: rắn, lỏng, khí* (Water changes: solid, liquid, gas, 7 bài)

Trạng thái: done (Duy commit cceed3a, 24/11. Trước đó PM nghiệm thu 32/33 tiêu chí, xem "Nghiệm thu PM" cuối ticket. Còn mở không thuộc ticket: nghe clip VI, `[CẦN KIỂM]`, mục K của dev chuyển sang SK-068 mục K, xem `docs/tasks.md` mục 5) · Ngày: 2026-11-24 (PM nghiệm thu 24/11) · Phụ trách: content-editor (`_topic.md`, 7 bài, mục G) · designer (ảnh, hình giấy cắt) · phiên chính (ghi chép Oak, danh mục, chạy lệnh `content-cli`, chạy thử) · ios-dev (test đếm, khoá bộ thẻ mới) · dev (mục K, không chặn) · Tester: tester
Nguồn:
- Duy 24/11: "tiếp tục" sau khi SK-066 (#8 *Đại dương*) xong (SK-066 đang `review`, chưa commit). Chế độ auto (Duy 22/11 "làm đi, ko cần confirm thêm"): câu còn mở PM chốt theo khuyến nghị, ghi ở "Quyết định đã ghi"; câu thuộc Duy liệt kê ở "Câu hỏi còn mở", không chặn.
- `content/syllabus.json` key `introduction-to-states-of-matter-and-changing-states` (#9, 7 bài, `materials`, `level: 4`, `source.kind: oak`, `unit_slug` cùng tên, `year: 4`, `unit_index: 2`). Tên 7 bài đã là tên sau bản rà 20/11, không đổi.
- [Bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md): mục 1 (G1–G5); mục 4 phần "#10 Nước đổi dạng" (số cũ; bài 4, 5, 7 đổi góc); mục 7; mục 8 (8.2 câu 1: #9 đứng trước #10 để học bay hơi, ngưng tụ trước vòng tuần hoàn; 8.3 E4/1–2 → #9 bài 7; 8.4 G5; 8.5 "băng nổi" vào #9 bài 7).
- [Bản rà 18/11](../syllabus-review-2026-11-18.md) mục 4.2 "#10 Nước đổi dạng" (số cũ): bài app ↔ bài D13 của `syllabus-lessons.md`.
- `syllabus.md` mục 0 (luật 9/11), mục 2 "Ngoại lệ (Duy chốt 20/11)", mục 4; `syllabus-progression.md` mục 3 (rubric; chủ đề này từng chấm 13 điểm 3-2-3-3-2), 6, 7, 13.3 mục 4 (chủ đề nén mạnh, cần bảng map bài → lesson Oak); `syllabus-lessons.md` mục 13 (16 lesson Oak).
- Nội dung đã dạy, xem mục C.
- Khuôn: [SK-066](SK-066-discoverer-8-oceans.md) (mục A–J; Quyết định 1–14; bài học ở "Tester vòng 1–3", "Phiên chính: đóng gói lại, test, chạy thử", "Nghiệm thu PM"); [SK-065](SK-065-discoverer-7-solar-system.md).
- `content/TEMPLATE.md` (đoạn **Hình**, năm luật "Khung ảnh, ghép ý chính, nguồn ảnh"); `content/rules.json` (`discoverer.authoring`); chính sách hình (ảnh thật CC0, PD, PDM, CC BY; không AI tạo sinh, Pinterest, rawpixel; mọi câu, mọi lựa chọn có hình; hình không chữ, số).

## Mục tiêu

Bé Discoverer 7–9 tuổi phân biệt được vật rắn, chất lỏng, chất khí; biết không khí là chất khí có ở khắp nơi; biết băng tan thành nước, nước đóng băng, nước bay hơi thành hơi nước, hơi nước gặp lạnh thành giọt nước (sương, mây); biết nước đổi dạng khi nóng lên hay lạnh đi, với hai mốc không độ C và một trăm độ C; và biết băng ở hai cực, trên núi cao, tảng băng trôi nổi trên biển. Bảy bài chơi trọn được trong app, có hình, có tiếng EN và VI; #9 trên bản đồ hết "Sắp có".

## Phạm vi / Ngoài phạm vi

### A. Chủ đề: thư mục, danh mục, khung

| Mục | Giá trị |
| --- | --- |
| Topic key | `introduction-to-states-of-matter-and-changing-states` (không đổi key, số, `strand`, `source`) |
| Thư mục | `content/discoverer/nuoc-doi-dang/` |
| File chọn ảnh | `content/images/discoverer/nuoc-doi-dang/<slug bài>.json`; hình tự vẽ ở `content/images/own/nuoc-doi-dang/`; script vẽ ở `design/illustrations/nuoc-doi-dang/` |
| Icon | `Topic-introduction-to-states-of-matter-and-changing-states` đã có (khối đá lạnh, giọt nước, hơi nước; SK-062 giữ), không vẽ lại |
| Bộ thẻ thưởng | Bộ mới `set: water_states`, "Water and ice cards" · "Thẻ nước và băng" (Quyết định 9) |
| Bản đồ | Chặng 2 của Discoverer (SK-064: 5 · 5 · 4), không đổi |
| `oak_unit_ref` | `introduction-to-states-of-matter-and-changing-states` (trường nội bộ, như `da-va-dat`) |

| `order` | File | Tên EN · VI (khớp từng chữ danh mục) | `stage` gợi ý |
| --- | --- | --- | --- |
| 1 | `01-the-ran-long-va-khi.md` | Solids, liquids and gases · Thể rắn, lỏng và khí | `opener` |
| 2 | `02-khong-khi-o-quanh-ta.md` | Air is all around us · Không khí ở quanh ta | `core` |
| 3 | `03-bang-tan-nuoc-dong-bang.md` | Melting and freezing · Băng tan, nước đóng băng | `core` |
| 4 | `04-nong-len-lanh-di.md` | Heating and cooling water · Nóng lên, lạnh đi: nước đổi dạng khi nào? | `core` |
| 5 | `05-nuoc-bay-hoi.md` | Water evaporates · Nước bay hơi | `core` |
| 6 | `06-suong-may-va-giot-nuoc.md` | Dew, clouds and droplets · Sương, mây và giọt nước | `core` |
| 7 | `07-bang-o-hai-cuc-va-tren-nui-cao.md` | Ice at the poles and on mountains · Băng ở hai cực và trên núi cao | `review` |

- Số đầu tên file bằng `order`; phần sau `nn-` trùng `slug`. Bài 4 rút gọn slug (bỏ phần sau dấu hai chấm). content-editor được đổi slug, ghi vào ticket trước khi phiên chính chạy `ids`.
- Tên bài: **không đổi** (Quyết định 2).
- `_topic.md`: `age_group: discoverer`, `order: 9`, `strand: materials`, `is_free: false`, `sensitive: false`, `archived: false`, `ai_draft: true`, `oak_unit_ref` như bảng trên; `prerequisites` gợi ý `[thoi-tiet-va-thien-tai, dai-duong]`. `level`, `difficulty` content-editor chấm theo rubric (PM ước A2 · B2 · C3 · D2 · E3 = 12, Mức 4, khớp danh mục; Quyết định 11).
- Các mục của `_topic.md` như `dai-duong/_topic.md`: Misconceptions (7 key, mục B), kế hoạch bài, **bảng map bài app → lesson Oak** (mục A2), Ranh giới (mục C), An toàn (mục D), Quy ước hình (mục E, liệt kê **từng** hình giấy cắt), Tên gọi thống nhất (mục B luật 5), bảng Khởi động, bảng Đúng/Sai, bảng `multi_choice`, bảng ghép ý chính với ô Học, thẻ thưởng, Còn mở.
- Câu hỏi lớn gợi ý: "How can water be ice, water and air?" · "Vì sao nước có lúc là băng, có lúc là nước, có lúc bay vào không khí?"

### A2. Đối chiếu Oak (luật "theo Oak đúng nghĩa")

Unit Oak Y4 #2 có 16 lesson, 13 bắt buộc (`syllabus-lessons.md` mục 13, đọc 8/11). Danh mục #9 có 7 bài:

| Lesson Oak (thứ tự trên trang Oak) | Bắt buộc | Bài app #9 |
| --- | --- | --- |
| 1 Properties of solids, liquids and gases | có | 1 |
| 2 Comparing and grouping solids, liquids and gases | có | 1 |
| 3 Changing state: solid to liquid | có | 3 |
| 4 Changing state: liquid to solid | có | 3 |
| 5 Melting ice caps and glaciers | không | **7** (dời xuống cuối, đổi góc) |
| 6 Everyday examples of changing state: solids and liquids | không | 3 |
| 7 Thermometers and data loggers | có | 4 (chỉ nhiệt kế, một ô Học; bỏ data logger) |
| 8–10 Melting temperatures: plan · do and review · research | có | 4 |
| 11 Changing state: liquid to gas | có | 5 |
| 12 Changing state: gas to liquid | có | 6 |
| 13 Everyday examples of evaporation and condensation | không | 6 |
| 14 Evaporation and condensation in the water cycle | có | **không ở #9**: #10 *Sông, hồ* bài 6 |
| 15–16 Temperature and evaporation: plan · do and review | có | **5** (đứng trước lesson 12) |
| — (không có lesson Oak; lấy từ Scientist #1 cũ bài 3 *Không khí có gì?*) | — | **2** (`extension: true`) |

**Chỗ lệch Oak, tất cả đã có trong lộ trình Duy chốt 20/11** (`syllabus.md` mục 2, "Ngoại lệ (Duy chốt 20/11)": "các unit Oak còn lại được rút gọn, gộp và đổi tên"; bản rà 18/11 mục 4.2; danh mục SK-062):
1. **Gộp:** 15 lesson Oak vào 6 bài (bài 1, 3–7). Luật 9/11 ("1 bài app = 1 lesson Oak; thí nghiệm plan/do/review gộp một bài") cho 13 bài; tách 1:1 tuyệt đối là 16 bài.
2. **Thêm** bài 2 *Không khí ở quanh ta* (không có lesson Oak).
3. **Đổi thứ tự:** lesson 5 xuống bài 7; lesson 15–16 lên trước lesson 12.
4. **Chuyển** lesson 14 (bắt buộc, vòng tuần hoàn nước) sang #10 bài 6.
5. **Bỏ** phần data logger của lesson 7 (dụng cụ, G2).
6. Lưu ý về danh mục: bài 7 có `statutory: false` vì lesson 5 không bắt buộc; bài 7 **không** phải `extension`. Bài mở rộng duy nhất là bài 2.

**PM không đề xuất lệch mới.** Ticket này soạn đúng danh mục; muốn tách thêm bài thì là câu của Duy (Câu hỏi còn mở 1).

Ghi chép từng lesson Oak chưa có ở `docs/oak/` (khác `rocks-and-soils`). Phiên chính làm `docs/oak/introduction-to-states-of-matter-and-changing-states.md` theo khuôn `docs/oak/rocks-and-soils.md` (mục H bước 0); content-editor đọc file đó để lấy mục tiêu "I can…", từ khoá, misconception của Oak. Chỉ lấy ý, không chép câu chữ, hình, ví dụ, câu quiz của Oak.

### B. Bảy bài (content-editor)

**Luật chung cho cả bảy bài**
1. **Mức biết** (thế nào, khi nào), không mức hiểu. Không mô hình hạt. Mỗi bài 3 ý chính, đi từ cụ thể tới trừu tượng.
2. **Kế thừa, không giả định bé đã học** (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu ý Explorer hoặc Discoverer ghi ở từng bài, rồi đào sâu. Khởi động **không** trỏ bài Explorer bằng `recall_from.lesson`; ý Explorer nếu hỏi dùng `recall_from.kind: prior_knowledge`. Khởi động được trỏ bài Discoverer đã soạn (#1–#8; #8 chưa commit, xem Phụ thuộc).
3. **Ví dụ tự nhiên trước, đồ vật sau (G1, G3).** Ý chính và hình chính lấy hiện tượng tự nhiên (băng trên hồ, tuyết tan, vũng nước khô, sương trên lá, mây, dung nham nguội). Đồ vật quen (viên nước đá trong tủ lạnh, cốc nước lạnh, quần áo phơi, sô-cô-la) chỉ là ví dụ trong ô Học, không làm ý chính, không làm tên ô.
4. **Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`):
   - mức hiểu, để Scientist: "particle", "molecule", "atom", "phân tử", "nguyên tử", "hạt nhỏ chuyển động"; "melting point", "boiling point", "điểm nóng chảy", "điểm sôi" (nói "tan ở…", "sôi ở…"); "energy", "năng lượng nhiệt"; "pressure", "áp suất";
   - để #10: "water cycle", "vòng tuần hoàn", "precipitation". Bài 6 nói mây cho mưa một câu (nhắc #5 bài 1), không nối mưa → sông → biển → bay hơi thành vòng;
   - để Scientist #9, #14: "climate change", "biến đổi khí hậu", "global warming", "nóng lên toàn cầu", "sea level rise", "nước biển dâng", "pollution", "ô nhiễm", "endangered", "nguy cấp". Ngoại lệ duy nhất: một câu cầu nối ở bài 7 (Quyết định 6);
   - lẫn với tan chảy: "dissolve", "hoà tan" (đã là từ `core` của #8 bài 2); "đường tan", "muối tan" trong nước. Chỉ ở dòng `>` nếu cần;
   - "steam" (bé hiểu là làn trắng nhìn thấy; Quyết định 5);
   - an toàn, đồ nguy hiểm (G1, G3): "dry ice", "đá khô", "liquid nitrogen", "nitơ lỏng";
   - dụng cụ, người (G2): "data logger", "máy ghi dữ liệu"; tên người (không kể chuyện ông Celsius). "độ C" · "degrees Celsius" là đơn vị, được dùng theo Quyết định 4;
   - pháp lý (SK-058): "map", "bản đồ", "Biển Đông", "Hoàng Sa", "Trường Sa".
5. **Tên gọi thống nhất (ghi vào `_topic.md`):**
   - ice: "băng" khi nói tự nhiên (băng trên hồ, sông băng), "nước đá" khi nói viên đá tủ lạnh; **không** gọi "đá" trơn cho ice (trùng *Đá và đất*; như `thoi-tiet-va-thien-tai/_topic.md` mục Tên gọi);
   - melt: "tan" hoặc "tan chảy"; freeze: "đóng băng"; evaporate: "bay hơi"; condense: "ngưng tụ" (từ `extra`, chữ bé nghe chủ yếu nói "thành giọt nước");
   - gas: "chất khí" · "thể khí"; water vapour: "hơi nước", luôn đi kèm "không nhìn thấy được" lần đầu xuất hiện mỗi bài;
   - solid, liquid: "vật rắn" · "thể rắn", "chất lỏng" · "thể lỏng" (chọn một cặp, dùng cả bảy bài);
   - chính tả EN "vapour" hay "vapor": theo chính tả đang dùng trong app (grep `colour|color` ở `content/`), ghi ở mục Tên gọi.
6. **Luật Discoverer** (`content/rules.json`, TEMPLATE; như SK-066 luật chung 5): Quiz 6 câu, DOK 1·1·2·2·2·3, câu 1 DOK 1, ít nhất 3 format, đúng một câu misconception (câu 6 lời Na), `single_choice` 3–4 lựa chọn, `order_sequence` 3–5 thẻ; Khởi động 2–3 câu, không DOK 3; **ba mốc `recall_from` đủ theo cả chủ đề**; câu EN tối đa 10 từ; từ vựng 3–4 từ `core`, tổng 4–8; đạt SK-044 và SK-047. Màn Học ≤ 30 từ EN; bài có ô "Cùng người lớn" được vượt. Cả chủ đề có ít nhất một câu q6 Na nói đúng, để bé không đoán "Na luôn sai" (SK-066 bài 7).
7. **Ý chính chung ≥ 2 từ EN với câu chính của ô Học tương ứng** (TEMPLATE luật khung 4). Bảng ghép vào `_topic.md`.
8. **Key misconception** không trùng key Discoverer đã có, kể cả bài lưu kho: `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng; grep thêm `^### ` trong các `_topic.md` Discoverer và Explorer để tránh key gần nghĩa. Key `feel_tells_temperature` (`thoi-tiet-va-thien-tai/_topic.md`, chỉ bài lưu kho dùng) **không** dùng lại (Quyết định 10).
9. **Số liệu:** chữ cho trẻ ưu tiên so sánh. Mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`. Số độ C chỉ theo Quyết định 4.
10. **G5:** băng, tuyết, sương, mây, hồ khô, sông băng lấy ví dụ khắp các châu lục. Ví dụ Việt Nam (băng giá trên núi cao phía Bắc, sương mù sáng mùa đông, cánh đồng muối ven biển) đứng cạnh ví dụ nơi khác, không là ví dụ duy nhất của một ý.

**Bài 1 · Thể rắn, lỏng và khí** (`opener`; Oak 1, 2)
- Ô đầu nhắc lại: quanh ta có đá, nước, không khí (ý đời sống); mây gồm giọt nước li ti (*Thời tiết và thiên tai* bài 1), không dạy lại.
- Ý chính:
  1. Vật rắn giữ nguyên hình dạng: đá, gỗ, băng.
  2. Chất lỏng chảy được và lấy hình dạng chỗ chứa nó: nước, mật ong.
  3. Chất khí lan ra đầy chỗ chứa, thường không nhìn thấy: không khí, hơi nước.
- Ô Học gợi ý: phân nhóm vật tự nhiên (đá cuội, nước suối, bọt khí dưới nước); cát và muối đổ được nhưng mỗi hạt là vật rắn.
- Kệ Chơi: ba nhóm `required` Rắn · Lỏng · Khí.
- Từ vựng gợi ý: `core` solid, liquid, gas; `extra` shape, pour.
- Misconception chính: `pours_so_liquid`: "Sand can be poured, so sand is a liquid." (Sai).
- Câu "Em nghĩ sao?" (`think_first`) gợi ý: "Is sand a solid or a liquid?" · "Cát là vật rắn hay chất lỏng?". Bài 7 hỏi lại ở Khởi động.
- `[CẦN KIỂM]`: cách xếp mật ong, nhựa cây (chất lỏng sệt) cho trẻ.

**Bài 2 · Không khí ở quanh ta** (`core`; mở rộng, không có lesson Oak)
- Ô đầu nhắc lại: ta hít không khí vào phổi (*Hô hấp* bài 1, 2); gió là không khí chuyển động (*Thời tiết và thiên tai* bài 1). Mỗi ý một câu.
- Ý chính:
  1. Không khí là chất khí. Ta không nhìn thấy nhưng nó ở khắp nơi.
  2. Không khí chiếm chỗ: cái chai "rỗng" thật ra đầy không khí.
  3. Ta thấy được dấu vết không khí: bọt khí, gió làm cây lay.
- Ô Học gợi ý: bọt khí nổi lên trong ao, suối; cá, ếch thở ra bọt; đất khô có không khí (bọt khí sủi lên khi tưới nước, nối *Đá và đất* bài 8 "đất gồm những gì" nếu bài đó có ý này, content-editor kiểm).
- Không dạy: thành phần không khí (ô-xy, khí các-bô-níc: để #11, Scientist); hô hấp (#3); không khí nặng, áp suất; ô nhiễm không khí (#14).
- Từ vựng gợi ý: `core` air, bubble, invisible (hoặc "space" nếu content-editor thấy "invisible" khó); `extra` breeze.
- Misconception chính: `empty_bottle_has_nothing`: "An empty bottle has nothing inside it." (Sai).
- `[CẦN KIỂM]`: ý "đất có không khí" nếu dùng.

**Bài 3 · Băng tan, nước đóng băng** (`core`; Oak 3, 4, 6)
- Ô đầu nhắc lại: Bắc Cực, Nam Cực phủ băng (Explorer #4 bài 1, 2); núi lửa phun đá nóng chảy (*Bề mặt Trái Đất* bài 4). Không dạy lại.
- Ý chính:
  1. Băng gặp ấm thì tan thành nước. Đó là tan chảy.
  2. Nước gặp rất lạnh thì đóng băng thành băng.
  3. Băng và nước là cùng một thứ, chỉ đổi dạng.
- Ô Học gợi ý: tuyết tan thành suối mùa xuân; mặt hồ đóng băng mùa đông; cột băng rủ dưới mái đá; viên nước đá tan trong cốc (đồ vật, ví dụ); dung nham nguội thành đá cũng là chất lỏng thành vật rắn (một câu, nối #1, #6).
- Ví dụ (G5): hồ đóng băng ở Ca-na-đa, Nga; tuyết tan trên núi An-pơ; băng giá trên núi cao phía Bắc Việt Nam.
- Từ vựng gợi ý: `core` melt, freeze, ice; `extra` icicle, snow.
- Misconception chính: `ice_is_not_water`: "Ice and water are two different things." (Sai).
- Quiz gợi ý: `order_sequence` viên băng tan (ba thẻ, cùng cảnh, cùng ánh sáng; luật hình 7).
- `[CẦN KIỂM]`: băng giá ở Sa Pa, Mẫu Sơn (Explorer #5 bài 3 đã ghi); nước đóng băng nở ra (chỉ ở `>` nếu dùng, nối bài 7).

**Bài 4 · Nóng lên, lạnh đi: nước đổi dạng khi nào?** (`core`; Oak 7–10)
- Ô đầu nhắc lại: băng tan khi ấm, nước đóng băng khi lạnh (bài 3).
- Ý chính:
  1. Nước đóng băng và băng tan ở không độ C.
  2. Nước nóng lên rất nhiều thì sôi và sủi bọt, ở một trăm độ C.
  3. Mỗi chất tan ở một mức nóng riêng: sô-cô-la tan trong tay, đá cần rất nóng.
- Ô Học gợi ý: nhiệt kế cho biết nóng hay lạnh bao nhiêu (**một ô**, nhiệt kế là dụng cụ trong bài, không phải chủ đề; G2); băng to hay nhỏ đều tan ở cùng mức lạnh, băng to chỉ tan lâu hơn; dung nham là đá đã tan vì rất nóng (nối #1 bài 4, #6 bài 4).
- Ô "Cùng người lớn": mục D.
- Không dạy: data logger, đọc bảng số đo; thang Fahrenheit; nhiệt độ cơ thể; vì sao sôi (mức hiểu).
- Từ vựng gợi ý: `core` temperature, thermometer, boil; `extra` degree, heat.
- Misconception chính: `big_ice_melts_hotter`: "A big block of ice needs a hotter place to melt." (Sai). Đúng: to hay nhỏ đều tan ở cùng mức lạnh; băng to tan lâu hơn.
- Quiz gợi ý: DOK 3 kiểu thí nghiệm công bằng "Điều gì phải giữ nguyên?" (hai viên băng ở hai chỗ), câu hỏi không có lửa, bếp, nước sôi (G1).
- `[CẦN KIỂM]`: nước tinh khiết sôi ở khoảng một trăm độ C ở mực nước biển, thấp hơn trên núi cao (chỉ `>`); sô-cô-la tan khoảng ba mươi tới ba mươi lăm độ C (chỉ `>`, chữ bé nghe nói "tan trong tay ấm").

**Bài 5 · Nước bay hơi** (`core`; Oak 11, 15, 16)
- Ô đầu nhắc lại: vũng nước biển trên đá khô đi, muối ở lại (*Đại dương* bài 2; bài đó cố ý chưa dùng chữ "bay hơi", nay gọi tên).
- Ý chính:
  1. Nước có thể biến thành hơi nước bay vào không khí. Đó là bay hơi.
  2. Trời càng nắng, càng ấm, có gió, nước bay hơi càng nhanh.
  3. Hơi nước không nhìn thấy được, nhưng nước không mất đi.
- Ô Học gợi ý: vũng nước sau mưa khô dần; hồ, ao cạn mùa khô; quần áo phơi khô (đồ vật, ví dụ); cánh đồng muối tự nhiên và ruộng muối (ví dụ của bản rà 20/11, không làm ý chính).
- Ví dụ (G5): cánh đồng muối tự nhiên Uy-u-ni (Bô-li-vi-a); hồ cạn mùa khô ở châu Phi; ruộng muối ven biển Việt Nam (người làm, chỉ ví dụ, ảnh không thấy mặt người).
- Không dạy: vòng tuần hoàn (#10 bài 6); vì sao nhanh hơn khi nóng (mức hiểu); nước sôi bay hơi (bài 4 đã có, nhắc một câu được).
- Từ vựng gợi ý: `core` evaporate, water vapour, dry; `extra` puddle, salt flat.
- Misconception chính: `evaporated_water_is_gone`: "When a puddle dries up, the water is gone forever." (Sai). Không trùng key `sea_animals_make_salt` hay key nào của #8.
- Quiz gợi ý: DOK 3 thí nghiệm công bằng hai đĩa nước nắng và râm ("Điều gì phải giữ nguyên?"); không đun nóng (G1). `picture_bar_chart` chỉ dùng nếu ios-dev xác nhận app đã vẽ được (Câu hỏi còn mở 4); chưa thì dùng `single_choice` có ảnh.
- `[CẦN KIỂM]`: Salar de Uyuni là cánh đồng muối lớn nhất thế giới; hồ, ao cạn mùa khô là do bay hơi cộng thấm xuống đất (chữ bé nghe không nói "chỉ do bay hơi").

**Bài 6 · Sương, mây và giọt nước** (`core`; Oak 12, 13)
- Ô đầu nhắc lại: mây gồm rất nhiều giọt nước li ti, mưa rơi từ mây (*Thời tiết và thiên tai* bài 1); hà hơi vào kính lạnh thấy mờ (*Hô hấp* bài 1, nếu bài đó dạy ý này; content-editor kiểm); sáng sớm mùa đông có sương mù (Explorer #5 bài 3). Nước bay hơi thành hơi nước (bài 5).
- Ý chính:
  1. Hơi nước gặp chỗ lạnh thì thành giọt nước. Đó là ngưng tụ.
  2. Sáng sớm, giọt sương đọng trên lá và mạng nhện.
  3. Mây và sương mù là vô số giọt nước nhỏ từ hơi nước.
- Ô Học gợi ý: cốc nước lạnh có giọt nước bên ngoài (đồ vật, ví dụ); làn trắng trên nồi nước nóng là giọt nước nhỏ, hơi nước thật thì không nhìn thấy (Quyết định 5); sương mù trong thung lũng.
- Ví dụ (G5): sương mù ở thung lũng núi (châu Âu, Nam Mỹ), sương mù vịnh San Phran-xi-xcô; sương mù sáng mùa đông miền Bắc Việt Nam.
- Không dạy: vòng tuần hoàn, mưa hình thành chi tiết (#10 bài 6); sương giá (hơi nước thành băng ngay, mức hiểu; chỉ ở `>`); điểm sương.
- Từ vựng gợi ý: `core` condense, dew, droplet; `extra` fog, mist.
- Misconception chính: `cold_glass_leaks`: "Water on the outside of a cold glass leaked through." (Sai).
- `[CẦN KIỂM]`: mây có thể gồm giọt nước và tinh thể băng (đã có ở #5 `_topic.md`).

**Bài 7 · Băng ở hai cực và trên núi cao** (`review`; Oak 5)
- Ô đầu nhắc lại: Bắc Cực, Nam Cực rất lạnh, phủ băng (Explorer #4 bài 1, 2); đỉnh núi cao có tuyết (Explorer #9 bài 2); nước đóng băng (bài 3).
- Ý chính:
  1. Ở hai cực và trên núi rất cao, nước đóng thành băng và tuyết quanh năm.
  2. Sông băng là khối băng khổng lồ trượt rất chậm xuống núi.
  3. Băng nổi trên nước. Tảng băng trôi chỉ lộ một phần nhỏ.
- Ô Học gợi ý: tuyết nén lâu thành băng; sông băng chảy ra biển vỡ thành tảng băng trôi; phần lớn tảng băng nằm dưới nước; một câu cầu nối (Quyết định 6).
- Ví dụ (G5): sông băng ở A-lát-xca, dãy An-pơ, Hi-ma-lay-a, Pa-ta-gô-ni-a; tảng băng trôi quanh Nam Cực, Grin-len.
- Khởi động ôn trộn bài 1–6 và hỏi lại câu "Em nghĩ sao?" của bài 1.
- Không dạy: nguyên nhân băng tan nhanh, biến đổi khí hậu, nước biển dâng (Scientist #9); gấu Bắc Cực, chim cánh cụt khó sống (#14); sông bắt nguồn từ băng tan (để #10 bài 1; một câu "băng tan chảy thành suối" được).
- Từ vựng gợi ý: `core` glacier, iceberg, float; `extra` pole, snow.
- Misconception chính: `ice_sinks_in_water`: "Ice is a solid, so it must sink in water." (Sai).
- `[CẦN KIỂM]`: khoảng chín phần mười tảng băng nằm dưới nước (chữ bé nghe nói "phần lớn"); tảng băng trôi là nước ngọt từ sông băng.

**Thẻ thưởng** (`set: water_states`, bảy thẻ, gợi ý):

| Bài | Key · tên EN · VI | `rarity` gợi ý | Ghi chú |
| --- | --- | --- | --- |
| 1 | `snowflake_card` Snowflake · Bông tuyết | common | Ảnh chụp phóng to bông tuyết thật |
| 2 | `air_bubbles_card` Air bubbles · Bọt khí | common | Bọt khí dưới nước tự nhiên, không ly nước có ga |
| 3 | `icicle_card` Icicles · Cột băng rủ | common | |
| 4 | `frozen_waterfall_card` Frozen waterfall · Thác nước đóng băng | common | Không người leo băng |
| 5 | `salt_flat_card` Salt flat · Cánh đồng muối | common | Cánh đồng muối tự nhiên, không ruộng muối người làm |
| 6 | `dewdrops_card` Dewdrops · Giọt sương | common | Sương trên mạng nhện hay lá |
| 7 | `iceberg_card` Iceberg · Tảng băng trôi | rare | Thẻ bài cuối là đích, như `glowing_sea_card` |

content-editor grep `_card` trong `content/` trước khi chốt; trùng thì đổi, ghi lý do.

### C. Ranh giới với các nhóm khác

| Ý | Đã dạy ở đâu | Discoverer #9 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Băng, Bắc Cực, Nam Cực | Explorer #4 bài 1, 2 (thấy: băng, lạnh) | Bài 3: băng là nước đóng băng; bài 7: sông băng, tảng băng trôi, băng nổi | Băng tan vì khí hậu: Scientist #9 |
| Tuyết trên núi | Explorer #9 bài 2 | Bài 7: băng, tuyết quanh năm trên núi cao | Sông bắt nguồn từ đâu: #10 bài 1 |
| Mùa đông không tuyết, sương mù | Explorer #5 bài 3 (`winter_means_snow`) | Bài 6: sương mù là giọt nước | |
| Mây, mưa, hạt băng trong mây | *Thời tiết và thiên tai* bài 1 (mây là giọt nước), bài 2 (hạt băng) | Bài 6: mây hình thành từ hơi nước (`_topic.md` #5 để dành ý này cho #9) | Mưa trong vòng tuần hoàn: #10 bài 6 |
| Nhiệt kế | Bài lưu kho `do-thoi-tiet` (#5 cũ) | Bài 4: một ô Học (bản rà 20/11 chuyển ý này về đây) | |
| Gió, không khí | *Thời tiết và thiên tai* bài 1 (gió là không khí chuyển động); *Hô hấp* bài 1, 2 | Bài 2: không khí là chất khí, chiếm chỗ | Thành phần không khí: #11, Scientist |
| Đá nóng chảy | *Bề mặt Trái Đất* bài 4; *Đá và đất* bài 4 (đá từ dung nham nguội) | Bài 3, 4: một câu, tan chảy và đông đặc không chỉ ở nước | |
| Nước biển khô để lại muối | *Đại dương* bài 2 (cố ý chưa dùng "bay hơi") | Bài 5: gọi tên bay hơi | Hoà tan: không dạy lại |
| Vòng tuần hoàn nước | Không | **Không có ở #9** | #10 bài 6 (Oak lesson 14) |
| Biến đổi khí hậu, băng tan, nước biển dâng | Không | Một câu cầu nối ở bài 7 ô Học (Quyết định 6) | Scientist #9 |
| Nổi hay chìm | Không (bản rà 20/11 mục 8.5) | Chỉ "băng nổi trên nước" ở bài 7 | Không thành bài |

### D. An toàn (G3): chỉ ở ô "Cùng người lớn", không thành bài, không thành câu quiz

- **Bài 4 (bắt buộc):** chỉ người lớn đun nước; nước sôi và làn hơi trên nồi làm bỏng; không chạm ấm, nồi đang nóng. Câu gợi ý (không dùng "steam", luật 4): "Only grown-ups boil water. Hot mist can burn." · "Chỉ người lớn đun nước. Làn hơi nóng làm bỏng."
- **Bài 5, 6 (nếu có ví dụ nồi nước nóng):** cùng câu trên, một ô.
- Không câu Khởi động, Quiz nào hỏi về an toàn, đun nước, bếp, lửa (G1, G3; như SK-066 Quyết định 8). Thí nghiệm trong quiz chỉ dùng nắng, bóng râm, tủ lạnh, không khí ấm của phòng.
- Hình ô "Cùng người lớn": giấy cắt, người lớn và bạn nhỏ vẽ từ phía sau, bạn nhỏ đứng xa bếp; không vẽ trẻ cầm nồi, ấm.

### E. Hình (designer)

**Nguồn ảnh**
- Ảnh thật trước; vẽ chỉ khi không có ảnh hợp lệ, hoặc khi là sơ đồ ảnh không chụp được (ba thể trong ba chỗ chứa, nhiệt kế không số, tảng băng cắt ngang mặt nước, hơi nước không nhìn thấy).
- Giấy phép nhận: CC0, PD, PDM, CC BY có ghi công. Loại: BY-SA, NC, ND; ảnh AI tạo sinh; Pinterest; rawpixel. Mở trang gốc từng ảnh.
- Nguồn gợi ý: Wikimedia Commons; NOAA (băng biển, sương mù biển); USGS, NPS (sông băng A-lát-xca: PD khi credit đúng cơ quan); NASA (ảnh Nam Cực, Grin-len, không thấy vùng Đông Nam Á); U.S. Fish and Wildlife Service. Đọc dòng credit như SK-066 mục E.

**Luật ảnh rút từ SK-066** (content-editor ghi vào `TEMPLATE.md` ở mục G):
1. **Cạnh dài nguồn ≥ 600 px; không dùng ảnh nhỏ hơn** (ngưỡng `MIN_EDGE` của `tools/content-cli/src/images/sources.ts`). Ảnh sau khi cắt cũng phải ≥ 600 px cạnh dài (lỗi ảnh sứa 227 px của SK-066).
2. **Ảnh Commons rộng 961–1280 px nay tải bản 960 px** (dev, SK-066 "Dev sửa sau vòng 2"). Ảnh dùng ở ô Học, hay ở từ ba chỗ trở lên, chọn ảnh nguồn rộng hơn 1280 px hoặc chấp nhận bản 960; không dùng một ảnh nhỏ cho nhiều chỗ.
3. **Một ảnh không vừa là lựa chọn của câu này vừa là thẻ của câu khác trong cùng một bài quiz**; một ảnh dùng tối đa ba chỗ trong một bài.
4. **Hai đáp án đúng của một câu không được trông giống nhau** (màu, nền, bố cục), để bé phải hiểu mới chọn được; `alt` của các lựa chọn đúng không chung một chữ gọi tên đáp án (lỗi q3 bài 5 của SK-066).
5. **Cặp ảnh so sánh trước/sau** (băng trước và sau khi tan, đĩa nước nắng và râm, mặt hồ mùa hè và mùa đông) cùng cảnh, cùng góc, cùng mùa, cùng ánh sáng; không có thì dùng chuỗi khung giấy cắt (lỗi cặp triều Hopewell Rocks của SK-066).
6. Người ở nền ảnh: không người nhận ra mặt; không người tí hon đi giữa cảnh nếu bài có ô an toàn liên quan (SK-066 tester vòng 2 lỗi 3).

**Không dùng**
- Thang nhiệt độ có số, nhiệt kế đọc được số hay vạch, màn hình số, đồng hồ đo, biểu đồ có trục số (luật đề bài; Quyết định 4).
- Ấm, nồi, tủ lạnh có nhãn hiệu; bếp lửa cạnh trẻ; trẻ cầm nồi, ấm, đá khô.
- Ly nước có ga, chai nước có nhãn; đồ uống có đá kèm thương hiệu.
- Gấu Bắc Cực gầy, đứng trên mảnh băng vụn; ảnh "băng tan vì khí hậu" có ý xấu; người leo băng, trượt tuyết làm chủ thể.
- Bản đồ, quả địa cầu, ảnh vệ tinh thấy vùng Đông Nam Á (kể cả ở mép).
- Hình có chữ, số, nhãn, logo, watermark.

**Nét hình vẽ (kế thừa SK-065 Quyết định 1–3, SK-066 Quyết định 5)**
- Mọi hình vẽ mới là **giấy cắt style E**: lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-067)".
- Một câu quiz, một kệ Chơi chỉ một kiểu hình; đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp và ngược lại.
- **Không mũi tên, không chữ, không số.** Đổi dạng thể hiện bằng chuỗi khung (hai tới bốn khung cùng cảnh). Hơi nước không nhìn thấy: không vẽ làn khói cho "hơi nước"; làn trắng chỉ dùng khi ý là "giọt nước nhỏ" (Quyết định 5).
- Không mô hình hạt (chấm tròn xếp khít, chấm tròn bay tự do) cho ba thể (Quyết định 3).
- Bộ mảnh dùng lại: `design/illustrations/dai-duong/` (mặt nước, các lớp nước), `design/illustrations/he-mat-troi/` (`kit.mjs`, `lib.mjs`). Dựng thêm bộ mảnh băng: khối băng, cột băng, tuyết, giọt nước, mặt hồ đóng băng, núi tuyết.
- Hình vẽ dự kiến (designer ghi đủ danh sách vào ticket và `_topic.md`):
  - bài 1: ba chỗ chứa (khối đá giữ hình, nước lấy hình cái hõm đá, bọt khí lan đầy cái bình úp dưới nước) chỉ khi không có ảnh hợp lệ;
  - bài 3: chuỗi khung viên băng tan trên tảng đá nắng (ba khung) nếu không có loạt ảnh cùng cảnh;
  - bài 4: nhiệt kế giấy cắt hai khung (cột đỏ thấp cạnh băng, cột đỏ cao cạnh nắng), không vạch, không số; ô "Cùng người lớn";
  - bài 7: tảng băng trôi cắt ngang mặt nước (phần nhỏ trên, phần lớn dưới), vẽ khung dọc.
- **Xem mẫu trước:** vẽ hai mẫu (bài 4 nhiệt kế, bài 7 tảng băng), gửi phiên chính xem, rồi mới vẽ hết.

**Khung ảnh:** theo năm luật "Khung ảnh, ghép ý chính, nguồn ảnh" của `content/TEMPLATE.md` (khung dọc 0,8–0,89:1 cho ô Học; thẻ `order_sequence` không `same_as` hình ghép ngang; `alt` câu hỏi không lộ đáp án; chủ thể không chạm mép ở mọi khung). `images fetch` 0 lỗi, 0 dòng "Ảnh lệch khung" cho `nuoc-doi-dang`.

### F. (không dùng; giữ chữ cái theo khuôn SK-066)

### G. content-editor ghi luật ảnh mới vào `content/TEMPLATE.md`

Thêm vào cuối danh sách "Khung ảnh, ghép ý chính, nguồn ảnh" (sau luật 5) ba luật 6–8, rút từ SK-066:
6. ảnh nguồn và ảnh sau cắt ≥ 600 px cạnh dài; ảnh ở ô Học hay dùng từ ba chỗ trở lên không là ảnh nhỏ (mục E luật 1–2);
7. hai đáp án đúng không trông giống nhau; một ảnh không vừa là lựa chọn câu này vừa là thẻ câu khác trong cùng bài (mục E luật 3–4);
8. cặp ảnh so sánh cùng cảnh, cùng mùa, cùng ánh sáng; không có thì chuỗi khung giấy cắt (mục E luật 5).
Thêm "Discoverer #9 *Nước đổi dạng* (SK-067)" vào danh sách chủ đề được dùng giấy cắt cả chủ đề.

### H. Phiên chính

0. **Trước khi content-editor viết ý chính:** đọc trang unit Oak và 16 trang lesson, ghi `docs/oak/introduction-to-states-of-matter-and-changing-states.md` theo khuôn `docs/oak/rocks-and-soils.md` (mục tiêu, từ khoá, misconception, quiz Oak; viết lại bằng lời mình). Thứ tự lesson trên trang Oak khác `syllabus-lessons.md` mục 13 thì báo PM ngay (bảng A2 phải sửa).
1. Sau khi content-editor chốt slug: `ids` theo thứ tự `_topic.md`, bài 1 … bài 7.
2. Sửa `content/syllabus.json`, khối `introduction-to-states-of-matter-and-changing-states`: gắn `topic_id` và 7 `lesson_id`; `level` theo `_topic.md`. Tên bài, `oak_lessons`, `statutory`, `extension` không đổi. Nhóm khác không đổi.
3. `node tools/content-cli/src/cli.ts validate content` → 0 lỗi; dự kiến 117 → 124 bài có `lesson_id`.
4. `images fetch` cho `content/images/discoverer/nuoc-doi-dang`.
5. `tts --lang en`, `tts --lang vi` cho 7 bài.
6. `build`, `check-pack`.
7. Chạy thử **một lần** trên simulator **iPhone 16** (`3E0435D8…`; không iPhone 16 Pro, không mở máy khác, không chạy lặp). Gợi ý chơi bài 4 (nhiệt kế giấy cắt, ô "Cùng người lớn", câu thí nghiệm). Xem màn Tổng kết; cuộn màn "Nguồn hình" tới mục Mars (Hubble) để đóng tiêu chí còn treo của SK-066. Ảnh chụp ghi vào ticket.

**Luật chạy test (rút từ SK-066):** mọi `xcodebuild test` chạy **có hẹn giờ tự dừng** (unit 40 phút, một UI test 20 phút), chỉ trên đúng máy iPhone 16 ở trên. Treo hay báo "Invalid device state", "server died" thì dừng, khởi động lại đúng máy đó, chạy lại **một** lần, ghi vào ticket. Không để lượt test đứng qua đêm.

### I. ios-dev (chỉ test và một khoá chuỗi)

- Test đếm theo gói (grep lại, kể cả dạng `count ==`, mảng số; số mới lấy từ gói thật, không tính tay):
  - `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift` (117 khay; dự kiến 124; thêm kiểm `nuoc-doi-dang` có 7 khay);
  - `Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift` (106 kho từ; số mới từ gói);
  - `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` (thêm kiểm #9: `topic_id`, 7 bài đủ `lesson_id`; #1–#9 có 60 `lesson_id`);
  - `ScienceKidsTests/OnboardingTests.swift` (`packLessonsTakeTheirSlots`: `[5, 5, 4, 4, 5, 14, 8, 8, 7]`, 60 bài chơi được);
  - `ScienceKidsUITests/SK047FlowUITests.swift` (`testSK062RunThrough`: "Sắp có" từ #10; 53 → 60);
  - `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`designerTableOnThePack`: thêm dòng các bài #9, chạy bộ ghép của app trên gói).
- Thêm khoá `collectible.set.water_states` vào `Localizable.xcstrings`: EN "Water and ice cards", VI "Thẻ nước và băng"; `InfoPlistTests.collectibleSetNames` thêm `water_states`.
- Trả lời Câu hỏi còn mở 4 (app có vẽ `picture_bar_chart` chưa) trước khi content-editor soạn bài 5.
- Chạy test theo luật ở mục H. Báo lại dòng bảng ghép ý chính "yếu" của #9 cho content-editor.

### J. Tester

- **Vòng 1 làm đủ, không để vòng sau** (rút từ SK-066):
  - rà chữ 7 bài bằng script khuôn SK-066 (`chk.py`, `ban.py` với chữ cấm mục B luật 4, `kp.py`, `img.py`, `leak.py`): luật chung mục B, ranh giới mục C, an toàn mục D;
  - **đối chiếu `[CẦN KIỂM]` với một nguồn mở ngay ở vòng 1** (NOAA, NASA, NSIDC cho băng, sông băng, tảng băng; USGS Water Science School mở bằng trình duyệt nếu `curl` bị chặn, như SK-066 vòng 3); ghi bảng khớp, khớp một phần, lệch, chưa đối chiếu;
  - bảng G1–G5 cho 7 bài;
  - đối chiếu bảng A2 với `oak_lessons` trong danh mục và bảng map của `_topic.md`.
- Rà ảnh: giấy phép, credit cơ quan, luật ảnh mục E 1–6, khung, ảnh có số hay thang nhiệt độ, ảnh vùng Đông Nam Á; đo cạnh dài mọi ảnh trong gói của `nuoc-doi-dang` (`sips`), liệt kê ảnh < 600 px và ảnh dùng từ ba chỗ trở lên; lấy mẫu mở lại trang gốc.
- Hai đáp án đúng của mọi câu `multi_choice`: mở ảnh, báo cặp trông giống nhau.
- Lọc clip VI máy nghe sai từ khoá (như SK-066 vòng 2), ưu tiên "băng", "tan", "sôi", "sương", "ngưng tụ", "bay hơi", "độ C", "Uy-u-ni", "A-lát-xca".
- Không chạy simulator khi phiên chính hay ios-dev đang dùng máy (luật một máy).

### K. dev (nên làm, không chặn)

Thêm cảnh báo vào `images fetch` hoặc `check-pack` (`tools/content-cli`), để luật ảnh mục E 1–3 kiểm bằng máy:
- ảnh sau xử lý có cạnh dài < 600 px → cảnh báo `image_small` kèm khoá;
- một asset (cùng `sha256`) dùng từ ba chỗ trở lên trong một bài, hoặc vừa là lựa chọn câu này vừa là thẻ câu khác → cảnh báo `image_reused`.
Unit test cho hai cảnh báo; `npm test` xanh. Chạy trên `dai-duong` để có số thật (dự kiến bắt ảnh sứa 227 px).

### Ngoài phạm vi

- Soạn #10–#14. Mỗi chủ đề một ticket.
- Đổi danh mục, tách #9 thành nhiều bài hơn, lộ trình Scientist (chờ Duy).
- Hình động (băng tan dần, nước sôi): app chỉ hiện hình tĩnh.
- Ảnh SK-066 PM đã nhận (hai ô phát sáng, ảnh sứa, thẻ Dumbo): chờ Duy ở SK-066.
- Đọc chuyên môn `[CẦN KIỂM]`; Duy nghe clip VI.

## Tiêu chí nghiệm thu

### content-editor
- [x] `content/discoverer/nuoc-doi-dang/` có `_topic.md` và 7 bài đủ các mục TEMPLATE; tên EN · VI khớp từng chữ danh mục; `order` 1–7 khớp số đầu tên file; `stage` theo mục A; `oak_unit_ref` đúng.
- [x] `_topic.md` có bảng map bài app → lesson Oak khớp bảng A2 và `oak_lessons` của danh mục; mục tiêu "I can…" mỗi bài lấy theo lesson Oak tương ứng (bài 2 tự đặt).
- [x] Mỗi bài có 3 ý chính đúng ý mục B (được sửa chữ, không đổi ý); ô Học đầu nhắc lại ý ghi ở bài đó; Khởi động không trỏ bài Explorer.
- [x] Mỗi bài đạt luật chung 6; cả chủ đề đủ ba mốc `recall_from` và có ít nhất một câu q6 Na nói đúng.
- [x] `validate` báo 0 `image_missing` ở `nuoc-doi-dang`.
- [x] Grep chữ cấm (luật chung 4) trên chữ bé nghe → 0 dòng, trừ câu cầu nối bài 7 (Quyết định 6). 0 chỗ "water cycle", "vòng tuần hoàn", "particle", "phân tử", "steam", "hoà tan".
- [x] Số độ C chỉ có "không độ C" và "một trăm độ C", đúng chỗ Quyết định 4 cho phép; 0 câu quiz hỏi về đun nước, nước sôi.
- [x] Bảng ghép ý chính với ô Học có trong `_topic.md`; mọi ý chính chung ≥ 2 từ EN với ô của nó.
- [x] Câu an toàn chỉ ở ô "Cùng người lớn" (bài 4; bài 5, 6 nếu có); không câu Khởi động, Quiz nào hỏi an toàn.
- [x] G1–G5: tên bài, Mục tiêu, ý chính không có tên người, nước, nghề, dụng cụ; mọi ví dụ Việt Nam đứng cạnh ví dụ nơi khác; tên gọi thống nhất theo mục B luật 5 (0 chỗ "đá" trơn chỉ ice).
- [x] `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng; 7 key khai báo ở `_topic.md`.
- [x] Mọi số liệu, khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
- [x] `content/TEMPLATE.md` có ba luật 6–8 ở mục G và dòng "Discoverer #9 (SK-067)".

### designer
- [x] 7 file chọn ảnh ở `content/images/discoverer/nuoc-doi-dang/`, 0 khoá thiếu. Ảnh chỉ CC0, PD, PDM, CC BY có ghi công; đã mở trang gốc; credit cơ quan đúng.
- [x] 0 ảnh < 600 px cạnh dài (nguồn và sau cắt); không ảnh nào dùng quá ba chỗ trong một bài; không ảnh vừa là lựa chọn câu này vừa là thẻ câu khác.
- [x] Hai đáp án đúng của mọi câu không trông giống nhau; cặp ảnh so sánh cùng cảnh, cùng mùa, cùng ánh sáng (hoặc chuỗi khung giấy cắt).
- [x] Mọi hình không chữ, số, thang nhiệt độ, nhiệt kế đọc được số, nhãn hiệu, logo, watermark.
- [x] Hình vẽ mới là giấy cắt style E đúng mục E (không mũi tên, không mô hình hạt, không làn khói cho hơi nước); danh sách ở ticket và `_topic.md`.
- [x] Hai mẫu (bài 4, bài 7) qua phiên chính trước khi vẽ hết (ghi ngày, đường dẫn ảnh).
- [x] `images fetch` cho `nuoc-doi-dang`: 0 lỗi, 0 dòng "Ảnh lệch khung".

### phiên chính
- [x] `docs/oak/introduction-to-states-of-matter-and-changing-states.md` có trước khi content-editor viết ý chính.
- [x] `content/syllabus.json`: khối #9 có `topic_id`, 7 `lesson_id`, `level` khớp `_topic.md`; các khối khác không đổi một byte (`git diff -U0` chỉ trong khối #9).
- [x] `validate content`: 0 lỗi; "3 nhóm, 40 chủ đề, 317 bài"; 124 bài có `lesson_id`.
- [x] `tts` EN và VI; `build` exit 0; `check-pack` OK.
- [x] Chạy thử một lần trên iPhone 16: #9 không còn "Sắp có"; chơi trọn ít nhất một bài #9 tới màn Thưởng, thẻ vào bộ "Thẻ nước và băng" · "Water and ice cards"; màn Tổng kết mỗi ý chính có ảnh đúng ý; màn Nguồn hình có ghi công Hubble đủ chữ. Ảnh chụp ghi vào ticket.

### ios-dev
- [x] Các test đếm ở mục I đã sửa theo gói mới; grep lại không còn số cũ.
- [x] Khoá `collectible.set.water_states` có; `InfoPlistTests` xanh.
- [x] Unit test xanh trên iPhone 16, chạy một lần có hẹn giờ; UI test có số đếm chạy riêng một lần có hẹn giờ.

### tester
- [x] Vòng 1 có đủ: rà chữ, bảng G1–G5, đối chiếu `[CẦN KIỂM]`, đối chiếu bảng A2; lượt cuối 0 lỗi chặn.
- [x] Rà ảnh theo mục J, có danh sách cạnh dài và ảnh dùng nhiều chỗ.
- [x] Danh sách clip VI nghe thử cho Duy.

### dev (không chặn đóng ticket)
- [ ] Hai cảnh báo `image_small`, `image_reused` có test; `npm test` xanh; số thật trên `dai-duong` ghi vào ticket.

### pm (đóng ticket)
- [x] Tick từng tiêu chí kèm bằng chứng; cập nhật `syllabus.md` mục 0, 4 (#9 đã soạn; Discoverer 60/97), `docs/tasks.md`, `docs/backlog/README.md`, `technical-plan.md`, `prd.md` nếu có số bài đã soạn; trạng thái `review`.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- SK-066 (#8) đang `review`, chưa commit. #9 dựa trên file #8 trong cây làm việc (Khởi động trỏ `dai-duong/vi-sao-nuoc-bien-man`, bộ mảnh `design/illustrations/dai-duong/`, số đếm test 117). Duy đổi gì ở #8 trước khi commit thì phiên chính kiểm lại các chỗ trỏ.
- content-editor viết `_topic.md` và soạn khung song song với mục H bước 0; ý chính, quiz chốt sau khi có ghi chép Oak. Designer bắt đầu ngay: dựng bộ mảnh băng và tìm ảnh thật (sông băng, tảng băng, sương, cột băng); hình theo brief đợi `.md`.
- Không chặn mốc pilot 16/1/2027: #9 ngoài pilot.

**Quyết định đã ghi** (PM chốt 24/11 theo chế độ auto)
1. **Thư mục `content/discoverer/nuoc-doi-dang/`**, slug theo bảng mục A; topic key giữ.
2. **Tên 7 bài giữ như danh mục;** không đề xuất đổi. Bản rà 20/11 đã đổi bài 4, 5, 7.
3. **Không mô hình hạt.** Ba thể dạy bằng điều thấy được (giữ hình, chảy, lan đầy chỗ chứa). Lý do: Oak Y4 cũng chưa dạy hạt; mô hình hạt là mức hiểu (Scientist).
4. **Số độ C: chỉ hai mốc, viết bằng chữ.** "Không độ C" (băng tan, nước đóng băng) được vào ý chính, ô Học, quiz của bài 4 và Khởi động sau đó. "Một trăm độ C" (nước sôi) chỉ ở ý chính, ô Học bài 4, không thành câu quiz (G1: không hỏi về đun nước). Số khác (sô-cô-la, dung nham, nhiệt độ cơ thể) chỉ ở dòng `>`. Không thang nhiệt độ, không nhiệt kế có số trên hình. Lý do: đo nhiệt độ bằng độ C là mục tiêu bắt buộc của Oak Y4 cho unit này, bé 8–9 tuổi đọc được hai số tròn; giữ hai mốc thì đủ ý "nước đổi dạng khi nào" mà không thành bài về thang đo (G2), và không có số trên hình vì hình phải không chữ, số.
5. **"Hơi nước" là thứ không nhìn thấy; làn trắng trên nồi, sương mù, mây là giọt nước nhỏ.** Không dùng "steam" trong chữ bé nghe. Lý do: "hơi nước nhìn thấy được" là quan niệm sai phổ biến; nói đúng ngay từ bài 5, 6.
6. **Bài 7 giữ một câu cầu nối** "Ngày nay, băng ở nhiều nơi đang tan nhanh hơn trước" (ô Học, không ý chính, không quiz), không nói nguyên nhân, không chữ "biến đổi khí hậu", "nước biển dâng". Lý do: bản rà 20/11 Duy chốt (mục 4, "#10" cũ bài 7: "Một câu 'băng đang tan nhanh hơn' làm cầu nối sang Scientist #9"); khác SK-066 Quyết định 7 vì ở đây Duy đã ghi rõ.
7. **Tan chảy và hoà tan tách rời.** VI dùng "tan", "tan chảy" cho melt; không nói "đường tan", "muối tan" ở #9. "Nước đá" cho viên đá tủ lạnh, "băng" cho băng tự nhiên, không "đá" trơn.
8. **Bài 5 gọi tên "bay hơi" và nối lại #8 bài 2** (nước biển khô để lại muối). Ruộng muối chỉ là một ví dụ trong ô Học, đứng cạnh cánh đồng muối tự nhiên; thẻ thưởng là cánh đồng muối tự nhiên (G2).
9. **Bộ thẻ mới `set: water_states`**, "Water and ice cards" · "Thẻ nước và băng"; thẻ bài 7 `iceberg_card` là thẻ hiếm.
10. **Không dùng lại key `feel_tells_temperature`.** Key đó gắn với bài lưu kho của #5; bài 4 dùng `big_ice_melts_hotter`, đúng ý "nước đổi dạng khi nào" hơn.
11. **`level` 4 giữ** nếu content-editor chấm ra 12–13 điểm (PM ước A2 vì tan chảy thấy được qua thao tác, rubric ghi rõ; C3 vì bay hơi là quan niệm sai "cứng đầu"; E3 vì có thí nghiệm công bằng). Chấm ra khác thì đổi cả `_topic.md` và danh mục ở bước H2; thứ tự chủ đề không đổi.
12. **An toàn chỉ ở ô "Cùng người lớn" bài 4** (và bài 5, 6 nếu có ví dụ nồi nước nóng). Thí nghiệm trong quiz chỉ dùng nắng, bóng râm, tủ lạnh.
13. **Không lệch Oak mới.** Mọi chỗ lệch ở bảng A2 đã có trong lộ trình Duy chốt 20/11; ticket ghi lại cho rõ, không đổi danh mục.
14. **Luật rút từ SK-066 thành luật ticket:** ảnh ≥ 600 px; bản 960 px; không một ảnh nhỏ cho nhiều chỗ; hai đáp án đúng không giống nhau; cặp ảnh cùng cảnh; `xcodebuild test` có hẹn giờ, một máy iPhone 16; tester đối chiếu `[CẦN KIỂM]` ngay vòng 1. Ba luật ảnh vào `TEMPLATE.md` (mục G); hai luật ảnh vào máy (mục K, không chặn).

**Câu hỏi còn mở** (không chặn)
1. *(Duy)* #9 gộp 15 lesson Oak vào 6 bài, thêm 1 bài mở rộng (bảng A2). Theo luật 9/11 tách đủ là 13 bài; theo 1:1 tuyệt đối là 16. Lộ trình 20/11 Duy đã chốt 7 bài. **PM đề xuất giữ 7 bài**, vì trần 10 bài mỗi chủ đề và Discoverer đã chốt 97 bài. Duy muốn tách thì nói trước khi content-editor soạn.
2. *(Duy, nếu muốn đổi)* Quyết định 4 (hai mốc độ C) và Quyết định 6 (câu cầu nối băng tan). Đổi trước khi content-editor soạn bài 4, bài 7 thì đỡ sửa.
3. *(chuyên môn, Duy)* `[CẦN KIỂM]` của 7 bài; nghe clip VI (tên riêng mới: Uy-u-ni, Bô-li-vi-a, A-lát-xca, An-pơ, Hi-ma-lay-a, Pa-ta-gô-ni-a, Grin-len, San Phran-xi-xcô; "ngưng tụ", "độ C").
4. *(ios-dev)* App đã vẽ được `picture_bar_chart` chưa? Chưa thì bài 4, 5 không dùng format này (mặc định không dùng).
5. *(content-editor)* Key misconception ở mục B là gợi ý; đổi key thì ghi lý do và nguồn quan niệm.

## Ghi chú content-editor (bài 1–4, _topic, G)

*(nháp AI, content-editor thứ nhất, 24/11/2026)*

**File:** `content/discoverer/nuoc-doi-dang/_topic.md`, `01-the-ran-long-va-khi.md`, `02-khong-khi-o-quanh-ta.md`, `03-bang-tan-nuoc-dong-bang.md`, `04-nong-len-lanh-di.md`; `content/TEMPLATE.md` (mục G). Slug đúng bảng mục A, không đổi. Mọi dòng `id:` để trống. Mọi ô "bài 5–7 điền" của `_topic.md` để phiên chính gom từ mục "Ghi chú content-editor (bài 5–7)" bên dưới.

**Chưa chạy `validate`.** Phiên này không có công cụ chạy lệnh (chỉ đọc, ghi, tìm file). Đã tự rà theo mã của `tools/content-cli/src/validate/age-rules.ts` và schema `packages/content-schema/schema/block.schema.json`: DOK 1·1·2·2·2·3, câu 1 DOK 1, đúng một `misconception:` ở q6, ít nhất ba format (bài 1 bốn, bài 2–4 năm), `single_choice` ba lựa chọn, `multi_choice` bốn tới năm, `order_sequence` ba thẻ; mọi câu, mọi lựa chọn, thẻ từ, thẻ xếp thứ tự, món Chơi có `image.brief` + `alt.en` + `alt.vi`; brief `[ảnh]` có "Từ khoá tìm ảnh (EN)", brief dùng lại trỏ key có thật; `fill_blank_bank` ở Quiz dùng từ `core` của bài (solid, invisible, freezes, temperature); `term_keys` khớp key từ vựng; `messages.missing.*` khớp nhóm `required`; nhóm Học 5–6, ví dụ 1–4; từ vựng 4–5 từ, 3 `core`. Grep câu EN từ mười một từ trở lên trên bốn bài và `_topic.md`: 0 dòng. Grep chữ cấm luật chung 4 trên dòng `.en:`, `.vi:`: 0 dòng (đã sửa một `alt` "tảng đá khô" dễ trùng grep "đá khô"). Không chữ số, ký hiệu trong chuỗi VI. Phiên chính chạy `node tools/content-cli/src/cli.ts validate content/discoverer/nuoc-doi-dang` rồi gửi lại dòng lỗi (lỗi `md_id_missing`, `recall_from` trỏ bài chưa có id là việc của `ids`).

**Quyết định tự chốt**
1. **`level: 4`, A2 · B2 · C3 · D2 · E3 = mười hai**, khớp PM (Quyết định 11); danh mục không phải đổi `level`. Lý do từng ô ở `_topic.md`.
2. **Câu hỏi lớn EN** đổi từ "How can water be ice, water and air?" sang "How can water be solid, liquid and gas?": câu gợi ý nói nước "là không khí", dễ gieo ý sai hơi nước là không khí. Câu VI giữ gần nguyên gợi ý.
3. **Tên gọi** (bảng ở `_topic.md`): một cặp cho cả bảy bài "vật rắn · chất lỏng · chất khí" (một thứ) và "thể rắn · thể lỏng · thể khí" (dạng của nước), không "chất rắn"; "vapour" (chính tả Anh, như "colour", "centre" đang dùng); "băng" cho băng tự nhiên, "nước đá" cho viên đá tủ lạnh, "ngăn đông" thay "ngăn đá"; "không nhìn thấy được" thay "vô hình". Sửa dòng "ngưng tụ" cho khớp biên tập viên bài 5–7 (`condense` là từ `core` bài 6).
4. **Ý chính sửa chữ, không đổi ý:** bài 2 ý hai viết chung "chỗ trông như trống rỗng thật ra đầy không khí" (cái chai chỉ ở ví dụ ô Học và câu q6, luật chung 3); bài 4 ý ba "băng dễ tan, đá phải rất nóng" thay "sô-cô-la tan trong tay" (ý chính chỉ có vật tự nhiên; sô-cô-la ở ví dụ ô Học và lựa chọn sai câu q3).
5. **Bài 2 chọn từ `invisible`** (ticket cho chọn `invisible` hay `space`): `space` là từ `core` của *Trái Đất tự quay* với nghĩa "vũ trụ"; `invisible` dùng lại cho hơi nước ở bài 5, 6.
6. **Câu q6 bài 2 Na nói đúng** ("The bottle looks empty. But it is full of air."). Cả chủ đề có câu Na đúng ngay từ bài 2; bài 6 thêm một câu nữa (biên tập viên bài 5–7).
7. **`statement` của `big_ice_melts_hotter`** rút còn "Big ice needs a hotter place to melt." (câu gợi ý mười một từ). **`correction` của `cold_glass_leaks`** rút còn "Invisible water vapour forms drops on the cold glass." (bản đầu mười một từ); bài 6 đã dùng đúng bản này.
8. **Khởi động bài 1–4 trỏ toàn bài Discoverer** (không `prior_knowledge`), đủ ba mốc cho cả chủ đề: "hôm trước" bài 2, 3, 4; "khoảng một tuần" bài 1 w1 (*Sao chổi*, mười bài), bài 2 w2 (*Sóng và thuỷ triều*, bảy bài); "rất xa" bài 1 w2, bài 2 w3, bài 3 w2, bài 4 w3. Bài 1 không có câu "hôm trước" (bài liền trước là *Sinh vật phù du*).
9. **Không dùng lại hình vẽ nét cũ** (hình vẽ gần thực tế của #1–#6: `tray_sand` của *Đất gồm những gì*, `tray_shadow`, `tray_puddle`, `tray_wet_leaf`, `tray_bending`, `q2_smoke`, `q2_cotton` của *Nắng, mưa, gió, mây*) trong câu, kệ toàn ảnh chụp; thay bằng ảnh chụp mới hay ảnh chụp cũ khác. Câu w3 bài 1 dùng lại sơ đồ giấy cắt của *Xuống tới lõi Trái Đất* (một câu một kiểu hình).
10. **Ảnh nước sôi bài 4 là suối nước nóng tự nhiên** (NPS Yellowstone), không ảnh nồi, ấm (G1, G3). "Một trăm độ C" chỉ ở ý chính hai và ô Nước sôi; không câu quiz, khởi động nào hỏi đun nước, nước sôi. Câu q5, q6 bài 4 là thí nghiệm công bằng (hai viên băng ở chỗ nắng, chỗ râm), q6 gộp thí nghiệm không công bằng với quan niệm sai.
11. **Brief `explore_thermometer` bài 4 sửa theo mẫu designer đã dựng** (`mau.nhiet-ke.jpg`: hai khung cạnh nhau, đông và hè). Câu hỏi cho phiên chính ở dưới.
12. **Kệ Chơi bài 1 có nhóm `limit` "Chỉ là ánh sáng"** (cầu vồng, tia nắng): mọi kệ Discoverer đều có một nhóm `limit`; đây là thứ thấy được mà không phải vật rắn, chất lỏng, chất khí. Bài 3 viết "sáp ong" thay "sáp nến" (không gợi lửa).
13. **`multi_choice`:** bài 1 ba đáp án, bài 2 hai, bài 3 hai, bài 4 một. Cộng bài 5–7 (ba, hai, một): một đáp án hai câu, hai đáp án ba câu, ba đáp án hai câu; máy cho tối đa ba trong bảy câu. Đạt.
14. **Ảnh:** mỗi bài có bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ: không ảnh nào quá ba chỗ, không ảnh nào vừa là lựa chọn câu này vừa là thẻ câu khác; hai đáp án đúng của mỗi câu `multi_choice` khác màu, khác nền.

**Chỗ chưa chắc**
- Bài 4 kệ Chơi dùng "không độ C" ở nhãn nhóm ("Below zero" · "Dưới không độ C"), từ `degree` dùng "không độ C" ở câu ví dụ. Quyết định 4 chỉ liệt kê ý chính, ô Học, quiz, Khởi động. Biên tập giữ (cùng mốc, cùng bài); PM xác nhận hoặc bảo đổi nhãn thành "Freezing cold" · "Lạnh giá" (`_topic.md` Còn mở 3).
- Mẫu nhiệt kế xếp hai khung cạnh nhau; TEMPLATE luật khung 1 viết "ghép hai ảnh ở ô Học thì xếp trên dưới". Biên tập hiểu luật đó cho ghép hai ảnh chụp; phiên chính xác nhận (`_topic.md` Còn mở 2).
- Thẻ `air_bubbles_card`: bọt khí bám trên cây thuỷ sinh phần lớn là khí cây thải ra, không hẳn là "không khí"; `alt` chỉ nói "bubbles". Chuyên môn thấy không ổn thì đổi ảnh sang bọt khí nổi từ đáy suối.
- Ảnh suối nước nóng bài 4 sôi ở khoảng chín mươi ba độ C (độ cao), không phải một trăm; chữ cho trẻ chỉ nói "có suối nước nóng sôi sùng sục như thế". Người duyệt thấy dễ hiểu nhầm thì đổi sang giấy cắt nồi nước sôi (không người, không lửa to).
- Số từ EN trên màn Học khoảng ba mươi lăm tới bốn mươi lăm (bài 4 sáu ô, có ô Cùng người lớn).

**`[CẦN KIỂM]`** (nguồn mở gợi ý để tester đối chiếu vòng 1)
- `_topic.md`: `ice_is_not_water`, `big_ice_melts_hotter` chưa tra nguồn nghiên cứu ghi đích danh quan niệm; khoảng chín phần mười tảng băng trôi ở dưới nước (NOAA Ocean Service).
- Bài 1: mật ong là chất lỏng sệt; dung nham là đá nóng chảy ở thể lỏng (USGS Volcano Hazards); ánh sáng (cầu vồng, tia nắng) không phải vật rắn, chất lỏng, chất khí; phần lớn bông tuyết sáu nhánh hoặc sáu cạnh (NOAA SciJinks).
- Bài 2: không khí lượng nhỏ trông không màu, trời xanh do tán xạ (NASA Space Place, "Why is the sky blue?"); bọt trắng ở suối chảy xiết là bọt khí; tưới nước lên đất khô thấy bọt khí vì nước chiếm chỗ không khí; rễ cây cần không khí trong đất (USDA NRCS); nhện chuông lặn sống trong túi khí dưới nước.
- Bài 3: nước đọng trên đỉnh núi cao phía Bắc Việt Nam có thể đóng băng những đêm rét đậm; nước đóng băng nở ra (chỉ dòng `>`); cột băng dài ra khi nước nhỏ giọt đóng băng từng lớp (NOAA SciJinks hay NWS).
- Bài 4: nước tinh khiết đóng băng, tan ở không độ C, sôi khoảng một trăm độ C ở mực nước biển, thấp hơn trên núi (USGS Water Science School); nước mặn đóng băng thấp hơn không độ C; bọt nước sôi là hơi nước; suối nước nóng Yellowstone sôi khoảng chín mươi ba độ C (NPS); sô-cô-la tan khoảng ba mươi tới ba mươi lăm độ C, ba-dan tan khoảng một nghìn tới một nghìn hai trăm độ C; nhiều thác đóng băng vẫn có nước chảy phía sau lớp băng (NPS).

**Hình cho designer** (chi tiết ở brief và "Ghi chú cho hoạ sĩ" từng bài)
- **Ảnh mới cần tìm (ba mươi):**
  - Bài 1 (mười một): `explore_around` (suối núi, đá lớn, trời xanh), `explore_solid` (đá cuội đủ cỡ), `explore_gas` (bọt khí dưới nước, không phải nước có ga), `explore_three` (mảng băng trôi trên hồ đầu xuân), `tray_honey` (mật ong nhỏ giọt từ tổ, không lọ có nhãn), `tray_sand` (cát khô chảy xuống sườn đồi cát, ảnh chụp), `tray_rainbow`, `q3_waterfall`, `q3_ice` (tảng băng trên bãi cát đen), `q4` (hốc đá chưa có nước), thẻ `snowflake_card` (bông tuyết chụp phóng to).
  - Bài 2 (tám): `explore_breathe` (cá heo hoang dã ngoi lên thở), `explore_sky` (trời trong trên đồi xanh), `explore_signs` (suối chảy xiết sủi bọt trắng), `tray_still_lake` (hồ phẳng lặng như gương), `tray_raindrops` (giọt mưa trên lá to, ảnh chụp), `tray_seeds` (hạt bồ công anh bay), `q6` (chai thuỷ tinh rỗng, không nhãn), thẻ `air_bubbles_card`.
  - Bài 3 (bảy): `explore_melt` (tuyết tan thành suối), `explore_freeze` (hồ đóng băng, không người trượt băng), `tray_drip` (cột băng nhỏ giọt dưới nắng, rủ từ mỏm đá), `tray_frozen_puddle`, `q2` (ao cuối thu chưa đóng băng), `q3_snow` (tuyết trên cành thông), thẻ `icicle_card` (cột băng đứng yên, khác `tray_drip`).
  - Bài 4 (bốn): `explore_zero` (lớp băng mỏng ở mép nước), `explore_boil` (suối nước nóng sôi, NPS), `q3_chocolate` (không vỏ, không nhãn hiệu), thẻ `frozen_waterfall_card` (không người leo băng).
- **Hình giấy cắt style E (mười lăm):** bài 2 `explore_space` (hai khung: vỏ ốc trên cát, nước triều phủ, bọt khí thoát ra), hình câu `q4` và ba thẻ `q4_dry`, `q4_bubbles`, `q4_full`; bài 3 hình câu `q4` (tảng đá dưới nắng) và ba thẻ `q4_block`, `q4_smaller`, `q4_puddle` (chuỗi khung viên băng tan, cùng tảng đá, cùng nắng); bài 4 `explore_thermometer` (mẫu đã dựng), `explore_grown_up` (ô Cùng người lớn), ba thẻ `q4_icy`, `q4_sunny`, `q4_lava` (không nhiệt kế trên thẻ), hình câu `q6` (băng nhỏ ngoài nắng, băng to trong bóng râm). Bộ mảnh còn thiếu so với `ice.mjs`: vỏ ốc, bờ cát, sóng nhỏ (bài 2; dùng lại `design/illustrations/dai-duong/`), viên băng tan từng bước (bài 3), góc bếp, người lớn và bạn nhỏ từ phía sau (bài 4).
- Hình của bài 1–4 mà bài 5–7 dùng lại đều có ở `_topic.md` mục "Hình dùng chung" (key hình câu q6 bài 2 là `q6`).

**Khớp với mục "Cần khớp với bài 1–4" của biên tập viên bài 5–7**
1. Slug bài 1, 3, 4 đúng như bài 5–7 trỏ.
2. Bài 1 có nhắc hơi nước là chất khí không nhìn thấy được (ô Chất khí ví dụ hai, ô Ba dạng của nước ví dụ ba), nên câu w2 bài 6 ("Water vapour is a liquid." · Sai) ôn đúng ý bài 1. Câu "Em nghĩ sao?" bài 1 là "Is sand a solid or a liquid?"; câu w2 bài 7 khớp `correction` của `pours_so_liquid`.
3. Key hình bài 1–4 mà bài 5–7 dùng lại (`explore_zero`, `explore_freeze`, `explore_melt`, `explore_sky`, `tray_sand`, `q3_ice`, `tray_frozen_puddle`) có thật và `alt` khớp mục "Hình dùng chung".
4. Từ `extra` `snow` ở bài 3 và bài 7: giữ cả hai (key từ vựng chỉ phải duy nhất trong một bài).
5. Dòng "ngưng tụ" ở bảng Tên gọi đã sửa (xem Quyết định 3 ở trên).

**Mục G:** `content/TEMPLATE.md` thêm luật 6–8 vào đoạn "Khung ảnh, ghép ý chính, nguồn ảnh" (ảnh đủ lớn; một ảnh tối đa ba chỗ, không vừa là lựa chọn vừa là thẻ, hai đáp án đúng không giống nhau; cặp ảnh so sánh cùng cảnh hoặc chuỗi khung giấy cắt) và thêm "Discoverer #9 *Nước đổi dạng* (SK-067)" vào danh sách chủ đề được dùng giấy cắt cả chủ đề.

## Ghi chú content-editor (bài 5–7)

*(nháp AI, biên tập viên bài 5–7, 24/11/2026; phiên chính gom các dòng dưới vào `_topic.md`)*

**File:** `content/discoverer/nuoc-doi-dang/05-nuoc-bay-hoi.md`, `06-suong-may-va-giot-nuoc.md`, `07-bang-o-hai-cuc-va-tren-nui-cao.md`. Slug đúng bảng mục A, không đổi. Mọi dòng `id:` để trống. Đã khớp với `_topic.md` (có trong cây làm việc lúc cuối phiên): key misconception, key thẻ, tên gọi, `statement` và `correction` của ba key bài 5–7 (giữ nguyên chữ của `_topic.md`, câu q6 dùng đúng `correction` đó), key hình bài 1–4 ở mục "Hình dùng chung". Bài 1–4 chưa có file khi soạn; chỗ phụ thuộc ghi ở mục "Cần khớp với bài 1–4" dưới đây.

**Chưa chạy `validate`.** Phiên của biên tập viên bài 5–7 không có công cụ chạy lệnh (chỉ đọc, ghi file). Đã tự rà: số từ EN mỗi câu ≤ 10 (grep dòng `.en:` có từ mười một chữ trở lên: chỉ còn các dòng hai câu), không chữ số trong chuỗi VI, chữ cấm luật chung 4 (grep trên các dòng `.en:`, `.vi:`: 0 dòng), không "đá" trơn chỉ ice. Phiên chính chạy `node tools/content-cli/src/cli.ts validate content/discoverer/nuoc-doi-dang` và gửi lại dòng lỗi của ba file này.

**Quyết định tự chốt**
1. **Bài 5 câu q5 (thí nghiệm công bằng nắng và râm) chấm DOK 2**, không DOK 3: chỗ DOK 3 duy nhất là câu q6 lời Na (luật Discoverer). Bé chỉ áp luật "chỉ đổi một điều" vào ba cặp đĩa vẽ sẵn. Không đun nóng; không dùng `picture_bar_chart` (Câu hỏi còn mở 4, mặc định không dùng).
2. **Bài 6 ví dụ "làn trắng là giọt nước nhỏ" lấy hơi thở buổi sáng lạnh** (con ngựa thở ra làn trắng, ảnh chụp; nối *Hô hấp* bài 1), không lấy nồi nước nóng. Vì vậy bài 5, bài 6 **không có ô "Cùng người lớn"** (mục D: chỉ khi có ví dụ nồi nước nóng). Bài 5 không nhắc nước sôi.
3. **Câu q6 bài 6 Na nói đúng** ("These drops came from the air, not through the glass.", đáp án Đúng, gắn `cold_glass_leaks`). Bài 2 đã có một câu Na đúng (`_topic.md`), nên đây là câu thứ hai: bé không đoán được "Na luôn sai" hay "Na đúng một lần rồi thôi". Bé còn giữ ý "nước rỉ ra" sẽ chọn "Na chưa đúng".
4. **Khởi động bài 5, 6 mỗi bài đủ ba mốc**; bài 7 (bài ôn) chỉ ôn trong chủ đề (bài 6, 1, 3) và hỏi lại câu "Em nghĩ sao?" của bài 1, như *Đại dương* bài 8. *Đại dương* bài 2 cách bài 5 mười một bài (ngoài mốc khoảng một tuần), nên ý đó ở ô Học đầu, không làm câu Khởi động.
5. **Cân Đúng/Sai** (`_topic.md` đề nghị bài 5–7 nghiêng về Sai vì bài 1–4 có mười một Đúng, bảy Sai): bài 5 câu w3, q1; bài 6 câu w1, w2; bài 7 câu q5 viết thành câu đáp án Sai. Mười lăm câu `true_false` của bài 5–7: sáu Đúng, chín Sai; cả chủ đề ba mươi ba câu: mười bảy Đúng, mười sáu Sai.
6. **Câu cầu nối Quyết định 6** ở bài 7 là câu chính của ô `explore_melting_faster` (ô cuối, nhãn "Melting faster" · "Tan nhanh hơn"), một ví dụ "khi lớn hơn, em sẽ tìm hiểu vì sao"; không ý chính, không quiz, không nguyên nhân. Câu q5 bài 7 ("tảng băng trôi trong biển ấm không bao giờ tan", đáp án Sai) là ôn bài 3, không phải câu cầu nối.
7. **Tên gọi** theo bảng của `_topic.md`: "vật rắn", "chất lỏng", "chất khí" khi nói một thứ; "thể rắn", "thể lỏng" khi nói dạng của nước (bài 7 ví dụ "băng là nước ở thể rắn", phản hồi "giọt mưa là nước ở thể lỏng"); "vapour"; "nước đá" cho viên đá tủ lạnh, "băng" cho băng tự nhiên. Thêm (đề xuất đưa vào bảng Tên gọi): "ngưng tụ" xuất hiện ở ý chính một, ô Học và câu q2, q6 bài 6, còn lại nói "thành giọt nước"; "làn sương trắng" cho làn trắng hơi thở (như *Hô hấp* bài 1; không "làn hơi", để khỏi lẫn "hơi nước"); nhóm kệ bài 6 gọi "Giọt sương" để khỏi đứng sát "Sương mù"; "cánh đồng muối" (salt flat, tự nhiên) khác "ruộng muối" (người làm, chỉ một ví dụ bài 5); "sông băng" (glacier), "tảng băng trôi" (iceberg), "vùng cực" (pole), "băng giá" (frost trên núi cao Việt Nam).
8. **Thẻ thưởng** theo bảng `_topic.md`, key không đổi (grep `_card` ngày 24/11: chưa có): `salt_flat_card`, `dewdrops_card`, `iceberg_card` (`rare`). Phần còn trống của bảng thẻ ở `_topic.md`:

| Bài | Key | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- |
| 5 | `salt_flat_card` | Left by a lake · Hồ nước để lại | After rain, a salt flat can shine like a mirror. · Sau mưa, cánh đồng muối có thể sáng loáng như tấm gương. | ảnh mới Uy-u-ni (ưu tiên mùa mưa như gương; dự phòng ô lục giác), khác `explore_salt_flat` |
| 6 | `dewdrops_card` | Gift of a cool night · Quà của đêm mát | Most dew forms on clear, calm nights. · Sương đọng nhiều nhất vào những đêm trời quang, lặng gió. | ảnh mới, giọt sương cận cảnh (lá hay tơ nhện), khác `explore_dew` |
| 7 | `iceberg_card` | Floating giant · Khổng lồ nổi trên biển | An iceberg is fresh water, not salty like the sea. · Tảng băng trôi là nước ngọt, không mặn như nước biển. | ảnh mới, tảng băng trôi lớn, khác `tray_iceberg`, `explore_more_oceans` |

**Dòng cho `_topic.md`: Misconceptions** — giữ nguyên `statement`, `correction` đang có ở `_topic.md` (không sửa chữ); chỉ thay ba dòng `note` "bài 5–7 điền":

| Key | `note` |
| --- | --- |
| `evaporated_water_is_gone` | Bài năm (*Nước bay hơi*): ý chính ba, ô `explore_still_there`; câu q6 gắn key (Na chưa đúng: "I cannot see the water. So it is gone forever."), `explanation_correct` đúng chữ `correction`. Bài sáu câu w1 hỏi lại (không gắn key). Nháp AI 24/11/2026. |
| `cold_glass_leaks` | Bài sáu (*Sương, mây và giọt nước*): ý chính một, ví dụ hai ô `explore_condense`; câu q6 gắn key, **Na nói đúng** ("These drops came from the air, not through the glass.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Ví dụ ba ô `explore_dew` sửa quan niệm gần nghĩa "sương từ trong lá ra" (Oak lesson 12); bài bảy câu w1 hỏi lại. Nháp AI 24/11/2026. |
| `ice_sinks_in_water` | Bài bảy (*Băng ở hai cực và trên núi cao*): ý chính ba, ô `explore_iceberg` (ví dụ ba: băng mặt hồ nổi, cá sống bên dưới); câu q6 gắn key (Na chưa đúng: "Ice is a solid. So it must sink in water."), `explanation_correct` đúng chữ `correction`. Nổi, chìm không thành bài (mục C). Nháp AI 24/11/2026. |

- `[CẦN KIỂM]` nguồn quan niệm: `evaporated_water_is_gone` biên tập nhớ dự án SPACE (Anh, khoảng 1990, báo cáo "Evaporation and condensation") ghi trẻ tiểu học hay nói nước "biến mất", chưa tra lại; `ice_sinks_in_water` chưa tìm nguồn nghiên cứu ghi đích danh, giữ key của ticket vì lập luận "vật rắn thì chìm" hay gặp.

**Dòng cho `_topic.md`: các ô "bài 5–7 điền" khác**
- Bảng map Oak, cột Ghi chú: bài 5 "Gộp lesson 11, 15, 16. Mục tiêu theo lesson 11; thí nghiệm lesson 15–16 thành ví dụ một ô Nhanh hơn và câu q5 (hai đĩa nắng và râm, không đun nóng, DOK 2)"; bài 6 "Gộp lesson 12, 13. Mục tiêu theo lesson 12; ví dụ đời thường lesson 13 (cốc lạnh, gương, hơi thở) chỉ ở ví dụ ô Học, câu q2, q6"; bài 7 "Đổi góc: tả băng ở đâu, sông băng, tảng băng trôi, băng nổi; quan niệm Oak 'chỉ hai cực có băng quanh năm' sửa ở ví dụ ba ô Băng quanh năm; câu cầu nối là câu chính ô cuối `explore_melting_faster`".
- Tên gọi, dòng "bay hơi": "Từ `core` bài 5. Gọi tên lần đầu ở bài 5 (Quyết định 8); *Đại dương* bài 2 nói 'khô đi'". Dòng "ngưng tụ": "Bài 6: ý chính một, ô Ngưng tụ, câu q2, q6; chữ bé nghe còn lại nói 'thành giọt nước'".
- An toàn, dòng bài 5, 6: "Không có ô 'Cùng người lớn': bài 5 không nhắc nước sôi; bài 6 lấy làn trắng của hơi thở buổi sáng lạnh, không lấy nồi nước nóng".
- Ranh giới (thêm cho bài 5–7): vòng tuần hoàn không có ở #9 (bài 6 chỉ một câu "giọt nước trong mây lớn lên thì rơi thành mưa"); ruộng muối chỉ một ví dụ bài 5; sông bắt nguồn từ băng tan chỉ một câu bài 7 (ô Sông băng, ví dụ ba); nguyên nhân băng tan, nước biển dâng: Scientist #9.

**Dòng cho `_topic.md`: Kế hoạch bài**

| Bài · file | `stage` | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- |
| 5 · `05-nuoc-bay-hoi.md` | `core` | Nước bay hơi, thành hơi nước trong không khí · nắng, hơi ấm, gió làm bay hơi nhanh hơn · không thấy hơi nước nhưng nước vẫn còn | `evaporated_water_is_gone` · chưa đúng | evaporate, water vapour, dry · puddle, salt flat | `salt_flat_card` |
| 6 · `06-suong-may-va-giot-nuoc.md` | `core` | Hơi nước gặp lạnh thành giọt nước, gọi là ngưng tụ · sáng sớm sương đọng trên lá, mạng nhện · mây và sương mù là giọt nước nhỏ từ hơi nước | `cold_glass_leaks` · **đúng** | condense, dew, droplet · fog, mist | `dewdrops_card` |
| 7 · `07-bang-o-hai-cuc-va-tren-nui-cao.md` | `review` | Ở hai cực và núi cao băng còn quanh năm · sông băng là lớp băng dày trượt chậm xuống núi · băng nổi, phần lớn tảng băng trôi ở dưới nước | `ice_sinks_in_water` · chưa đúng | glacier, iceberg, float · pole, snow | `iceberg_card` (`rare`) |

**Dòng cho `_topic.md`: Ghép ý chính với ô Học** (tính tay theo `LessonRecap.swift`; mỗi ý chính trùng nguyên câu chính ô của nó)

| Bài | Ý 1 → ô (điểm) | Ý 2 → ô (điểm) | Ý 3 → ô (điểm) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 5 | Evaporating (evaporat, water, turn, vapour, air = 5) | Faster (faster, sun, warmth, wind, mak, water, evaporat = 7) | Still there (still, cannot, see, water, vapour = 5) | Salt left behind, Salt flats |
| 6 | Condensing (condens, water, vapour, meet, something, cold, turn, drop, say = 9) | Dew (early, morning, dew, form, leav, web = 6) | Clouds and fog (cloud, fog, tiny, droplet, mad, water, vapour = 7) | Into the air |
| 7 | Ice all year (ice, year, pol, high, mountain, stay = 6) | Glaciers (glacier, thick, ice, slid, slowly, downhill = 6) | Icebergs (ice, float, water, iceberg, hid, underwater = 6) | Frozen water, Melting faster |

- Dòng gần "yếu" nhất: bài 5 ý 1 chung hai từ với ô Still there (water, vapour); bài 6 ý 1 và ý 3 chung hai từ với ô Into the air (water, vapour); bài 7 ý 3 chung hai từ với ô Frozen water (ice, water). Ô đúng của mỗi ý năm điểm trở lên, xếp trước. ios-dev kiểm lại bằng bộ ghép của app (mục I).

**Dòng cho `_topic.md`: Khởi động (giãn cách)** (bài 5, 6, 7 là bài thứ năm mươi tám, năm mươi chín, sáu mươi của Discoverer)

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 5 | bài 4 (hôm trước), TF "Ice melts and water freezes at zero degrees Celsius." · Đúng | `dai-duong/bo-bien-va-vung-trieu` (sáu bài, khoảng một tuần), TF "At low tide, the sun dries the rocks." · Đúng | `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (ba mươi sáu bài, rất xa), TF "In a long drought, ponds and rivers stay full." · Sai |
| 6 | bài 5 (hôm trước), TF "When ponds dry up, their water is gone forever." · Sai | bài 1 (năm bài, khoảng một tuần), TF "Water vapour is a liquid." · Sai | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (bốn mươi bài, rất xa), TF "Clouds are made of tiny drops of water." · Đúng |
| 7 | bài 6 (hôm trước), TF "Dew comes out from inside the leaves." · Sai | bài 1 (sáu bài, khoảng một tuần), TF "Sand pours, but each grain of sand is solid." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 3 (bốn bài), TF "Ice and water are two different things." · Sai |

- Bài 5, 6 mỗi bài đủ ba mốc; cả chủ đề đủ ba mốc nhờ bài 5, 6 kể cả khi bài 1–4 thiếu một mốc.

**Dòng cho `_topic.md`: Đáp án Đúng/Sai** (bài 5–7: mười lăm câu, sáu Đúng, chín Sai; cả chủ đề mười bảy Đúng, mười sáu Sai)

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 5 | w1, w2 (ở bảng trên) | Đúng, Đúng |
| 5 | w3 | Sai |
| 5 | q1 "We can see water vapour, like a white cloud." | Sai |
| 5 | q6 `evaporated_water_is_gone` "I cannot see the water. So it is gone forever." | Sai |
| 6 | w1, w2 | Sai, Sai |
| 6 | w3 | Đúng |
| 6 | q5 "Fog and clouds are made of the same thing." | Đúng |
| 6 | q6 `cold_glass_leaks` "These drops came from the air, not through the glass." | **Đúng** |
| 7 | w1, w3 | Sai, Sai |
| 7 | w2 | Đúng |
| 7 | q5 "An iceberg in a warm sea stays frozen forever." | Sai |
| 7 | q6 `ice_sinks_in_water` "Ice is a solid. So it must sink in water." | Sai |

**Dòng cho `_topic.md`: `multi_choice`** (bài 5–7: một câu ba đáp án, một câu hai, một câu một. `_topic.md` đề xuất bài 5 một, bài 6 ba, bài 7 hai; biên tập giữ ba, hai, một vì cả chủ đề ra cùng tổng: một đáp án hai câu, hai đáp án ba câu, ba đáp án hai câu, không số nào quá ba trong bảy câu)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 5 | q3 "Which ones show water evaporating?" (vũng nước mùa khô, cánh đồng muối, bãi đá lúc triều xuống; sai: mưa, thác nước) | ba |
| 6 | q3 "Which ones are tiny water drops floating in air?" (mây, hơi thở trắng; sai: tuyết, dòng sông) | hai |
| 7 | q3 "Which ones are solids?" (tảng băng trôi; sai: nước biển, sương mù, mưa) | một |

**Dòng cho `_topic.md`: Quy ước hình, danh sách hình giấy cắt style E** (mười bảy hình mới, SK-067)

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 5 | `q4` | Hình câu hỏi q4, khung 4:3: dãy đồi khô nâu đất dưới Mặt Trời tròn vàng hoè, chân đồi đất phẳng màu cát, không hồ, không muối | — |
| 5 | `q4_lake`, `q4_shrink`, `q4_salt` | Ba thẻ dọc khoảng 0,72:1, cùng dãy đồi và Mặt Trời làm mốc: hồ nước mặn đầy (gỉ đồng); hồ co lại một nửa, vành muối trắng; mặt muối trắng phẳng có đường nứt nhạt. Vẽ vì không có loạt ảnh thật cùng một hồ (luật ảnh 5) | — |
| 5 | `q5` | Hình câu hỏi q5, khung 4:3: sân đất nửa nắng, nửa bóng râm của một cái cây; không đĩa, không người | — |
| 5 | `q5_same`, `q5_sizes`, `q5_amounts` | Ba lựa chọn 5:2, cùng nét, cùng nền kem: hai đĩa nông giống nhau, nước bằng nhau; một đĩa rộng và một cốc sâu; hai đĩa giống nhau, một đầy một vơi. Không vạch đo | — |
| 6 | `q4` | Hình câu hỏi q4, khung 4:3: mạng nhện giữa hai cành, không giọt, không Mặt Trời | — |
| 6 | `q4_dawn`, `q4_morning`, `q4_noon` | Ba thẻ dọc khoảng 0,72:1, cùng mạng nhện, cùng hai cành: đầy giọt sương, Mặt Trời vừa nhô, trời hồng nhạt; vài giọt, Mặt Trời giữa khung, trời vàng nhạt; khô, Mặt Trời cao, trời xanh sáng. Không vẽ làn trắng bốc lên (Quyết định 5) | — |
| 7 | `explore_iceberg` | **Mẫu thứ hai gửi phiên chính** (mục E; designer đã dựng bản mẫu `content/images/own/nuoc-doi-dang/mau.tang-bang-troi.jpg`, đổi tên thành `bang-o-hai-cuc-va-tren-nui-cao.explore_iceberg.jpg` khi duyệt): 1024×1024, chủ thể trong khung dọc 0,8 tới 0,89, tảng băng trôi cắt ngang mặt nước; mặt nước ở khoảng một phần ba từ trên; phần nổi nhỏ (trắng, đỉnh nhọn), phần chìm to hơn nhiều (xanh băng nhạt); nước gỉ đồng tới chàm sẫm; không thuyền, con vật | Bài 7 hình câu q5 |
| 7 | `q4` | Hình câu hỏi q4, khung 4:3: vịnh biển lạnh dưới dãy núi xám xanh, chưa có tuyết, băng | — |
| 7 | `q4_snow`, `q4_glacier`, `q4_iceberg` | Ba thẻ dọc khoảng 0,72:1, cùng vịnh, cùng dãy núi: đỉnh núi tuyết dày, tuyết rơi; dòng băng lấp thung lũng xuống tới mép biển; tảng băng trôi nổi trên biển chàm | — |

- Câu q4, q5 bài 5, câu q4 bài 6, câu q4 bài 7 toàn giấy cắt (một câu một kiểu hình); câu q5 bài 7 chỉ có hình câu hỏi (giấy cắt); mọi câu, mọi kệ khác của bài 5–7 toàn ảnh chụp.

**Ảnh mới cần tìm cho designer** (mười lăm; chi tiết ở brief và Ghi chú cho hoạ sĩ từng bài)
- Bài 5 (bốn): `explore_evaporate` (vũng nước khô dần, vệt ướt quanh mép), `explore_faster` (vũng nước mùa khô thảo nguyên châu Phi), `explore_salt_flat` (thung lũng Chết), `salt_flat_card` (Uy-u-ni).
- Bài 6 (bảy): `explore_condense` (ngựa hay bò thở ra làn trắng sáng giá lạnh), `explore_dew` (sương trên mạng nhện), `explore_fog` (sương mù thung lũng nhìn từ trên cao), `tray_dew_grass` (sương trên ngọn cỏ), `tray_sea_fog` (sương mù bờ biển đá, không cầu), `q2_condense` (cốc nước đá đọng giọt ngoài, không nhãn hiệu), `dewdrops_card` (giọt sương cận cảnh).
- Bài 7 (bốn): `explore_all_year` (mùa hè núi cao còn băng), `explore_glacier` (sông băng thung lũng), `explore_melting_faster` (suối chảy ra từ chân sông băng, ảnh trung tính), `iceberg_card` (tảng băng trôi lớn).
- **Dùng lại hình bài 1–4** (key ở `_topic.md` mục "Hình dùng chung"): bài 5 câu w1 `explore_zero` (bài 4), thẻ `q2_freeze` ← `explore_freeze`, thẻ `q2_melt` ← `explore_melt` (bài 3); bài 6 câu w2 `explore_sky` (bài 2), thẻ `q2_melt` ← `explore_melt` (bài 3); bài 7 câu w2 `tray_sand`, hình câu q6 `q3_ice` (bài 1), câu w3 `tray_frozen_puddle` (bài 3). Bài 1–4 đổi key những hình này thì sửa brief ở bài 5–7.
- Ba bài không có ảnh nào dùng quá ba chỗ, không ảnh nào vừa là lựa chọn câu này vừa là thẻ câu khác (luật ảnh 3); hai đáp án đúng của câu `multi_choice` trông khác nhau (luật ảnh 4).
- Đối chiếu "Ghi chú designer (đợt 1)": brief đã ghi ứng viên cho `salt_flat_card` (Uy-u-ni; ưu tiên ảnh mùa mưa như gương, không có thì ảnh ô lục giác), `explore_faster` (dự phòng: sông cạn Moonie, Ô-xtrây-li-a), `dewdrops_card` (sương trên tơ nhện), `explore_glacier` (La Perouse), `explore_iceberg` (mẫu `mau.tang-bang-troi.jpg`). Chưa có ứng viên: `explore_condense` (con vật thở ra làn trắng), `explore_all_year` (mùa hè núi còn băng), `explore_melting_faster`, `tray_sea_fog`. `q2_condense` chỉ có một ứng viên (`川越 水 (5071234910).jpg`); bài 6 dùng đúng một ảnh này ba chỗ (thẻ q2, hình câu q6, từ `condense`), không cần vẽ thêm.

**`[CẦN KIỂM]`** (nguồn mở để tester đối chiếu ở vòng 1)
- Bài 5: nước bay hơi ở mọi nhiệt độ, gió và nắng làm nhanh hơn (USGS Water Science School, "Evaporation and the Water Cycle"); hồ cạn mùa khô do bay hơi cộng thấm (chữ bé nghe nói "cạn dần"); Salar de Uyuni lớn nhất thế giới, khoảng mười nghìn ki-lô-mét vuông, soi bóng như gương sau mưa (NASA Earth Observatory); đĩa rộng khô nhanh hơn cốc sâu cùng lượng nước.
- Bài 6: sương mù là mây sát mặt đất (NOAA, National Weather Service, "Fog"); làn trắng hơi thở là giọt nước ngưng tụ (NOAA SciJinks); sương đọng nhiều nhất đêm trời quang, lặng gió (National Weather Service, "Dew"); mây có cả tinh thể băng (chữ bé nghe chỉ nói giọt nước); giọt mây lớn dần thì rơi thành mưa (mô tả đơn giản); tuyết là tinh thể băng; sương mù sáng mùa đông miền Bắc Việt Nam.
- Bài 7: khoảng chín phần mười tảng băng trôi ở dưới nước (NOAA Ocean Service); tuyết nén thành băng sông băng, sông băng trượt vài xăng-ti-mét tới vài mét mỗi ngày (NSIDC, "All About Glaciers"); tảng băng trôi là nước ngọt (NSIDC, "Icebergs"); lớp băng Grin-len, châu Nam Cực (NSIDC, "Ice Sheets"); băng giá Sa Pa, Mẫu Sơn tan trong ngày; câu cầu nối "băng ở nhiều nơi đang tan nhanh hơn trước" (NASA "Vital Signs: Ice Sheets", NSIDC).

**Cần khớp với bài 1–4** (bài 1–4 chưa có file khi soạn; phiên chính kiểm khi gom)
1. `recall_from.lesson` trỏ `nuoc-doi-dang/nong-len-lanh-di` (bài 5 w1), `nuoc-doi-dang/the-ran-long-va-khi` (bài 6 w2, bài 7 w2), `nuoc-doi-dang/bang-tan-nuoc-dong-bang` (bài 7 w3), đúng slug ở `_topic.md`. Chạy `ids` bài 1–4 trước bài 5–7.
2. Câu ôn dựa vào nội dung bài 1–4 ghi ở `_topic.md`: bài 4 ý chính một (không độ C); bài 1 ý chính ba (chất khí, có hơi nước theo ticket; `_topic.md` rút gọn chỉ ghi "không khí là chất khí không nhìn thấy": nếu bài 1 không nhắc hơi nước thì câu w2 bài 6 vẫn trả lời được nhờ bài 5, nhưng mốc "khoảng một tuần" yếu hơn); bài 1 câu "Em nghĩ sao?" về cát; `ice_is_not_water` (bài 7 w3 đúng chữ `statement`, `correction`).
3. Key hình bài 1–4 dùng lại (mục ảnh ở trên) lấy từ `_topic.md` mục "Hình dùng chung"; khi bài 1–4 có file, kiểm key và `alt` còn khớp.
4. Từ `extra` `snow` ở bài 7 trùng từ `extra` của bài 3 (`_topic.md` Kế hoạch bảy bài). Biên tập giữ cả hai (cùng từ, khác câu ví dụ, khác hình); máy báo trùng thì đổi từ bài 7 thành `frozen`.
5. Từ `core` `condense` ở bài 6 (gợi ý ticket); bảng Tên gọi của `_topic.md` ghi "ngưng tụ (từ `extra`)". Biên tập hiểu đó là chữ VI ít dùng trong chữ bé nghe, giữ `condense` là từ `core` (câu Từ mới q2 cần từ core); phiên chính sửa dòng Tên gọi cho rõ.

## Ghi chú designer (đợt 1: mẫu)

24/11, designer. Đợt này làm hai việc theo mục E: hai hình mẫu giấy cắt (bài 4 nhiệt kế, bài 7 tảng băng trôi) để phiên chính duyệt trước khi vẽ hết, và danh sách ứng viên ảnh thật cho 7 bài. Bài `.md` chưa có nên chưa có key hình: chưa tạo file chọn ảnh JSON, chưa sửa `content/discoverer/`, `_topic.md`.

**File repo đã đổi**
- `design/illustrations/nuoc-doi-dang/` (mới): `ice.mjs` (bộ mảnh băng), `samples.mjs` (hai mẫu và tờ kiểm khung), `svg/` (SVG từng hình).
- `content/images/own/nuoc-doi-dang/` (mới): `mau.nhiet-ke.jpg`, `mau.nhiet-ke-43.jpg`, `mau.tang-bang-troi.jpg`. Tên tạm, đổi thành `<slug>.<khoá>.jpg` khi bài có key. Ba file này chưa nằm trong file chọn ảnh nào, nên `images fetch` chưa đọc tới.
- Mục này.

Chạy lại từ gốc repo: `node design/illustrations/nuoc-doi-dang/samples.mjs --sheet <thư mục tờ kiểm khung>`.

**1. Bộ mảnh băng** (`design/illustrations/nuoc-doi-dang/ice.mjs`)

Dùng lại `g`, `path`, `circle`, `poly`, `blob`, `mix` của `../he-mat-troi/lib.mjs`; `seaDoc` (bóng nâu mực, `paperDeep`), `waterBands`, `surfaceStrip` của `../dai-duong/sea.mjs`; `sunArc` của `../he-mat-troi/kit.mjs`. Không sửa file của #7, #8. Mọi màu là token hay pha hai token (`ICE` trong file ghi pha gì).

| Mảnh | Hàm | Lớp giấy |
| --- | --- | --- |
| Nhiệt kế | `thermometer` | cọc gỗ, bảng gỗ hai lớp (nâu đất pha giấy lõm sẫm), ống giấy sáng có bầu, rãnh trống, cột và bầu đỏ son (lớp đỏ son sẫm lệch dưới), chấm sáng trên bầu. **Không vạch, không số.** `level` 0–1 là độ cao cột đỏ |
| Khối băng | `iceBlock` | ba mặt (trên, trước, bên) giấy sáng ngả chàm 10, 27, 42 %, vệt sáng; `puddle` tuỳ chọn cho vũng nước tan (chỉ dùng ở cảnh ấm) |
| Cây thông | `pine` | thân, ba tầng lá hai lớp; `snow` thêm mép tuyết trên mỗi tầng |
| Đá | `stone` | hai lớp; `snow` thêm mũ tuyết |
| Đồi xa | `farHills` | hai lớp vòm |
| Tảng băng trôi cắt ngang | `icebergTip`, `icebergUnder` | phần nổi và phần chìm, mỗi phần có các mặt khuất (facet) giấy chàm nhạt |

Bộ mảnh còn thiếu cho đợt sau (ticket mục E): cột băng rủ, giọt nước, núi tuyết, chuỗi khung viên băng tan (bài 3), ba chỗ chứa (bài 1, chỉ khi không có ảnh). Sẽ thêm vào `ice.mjs`, không đổi hàm đã có.

**2. Hai mẫu**

| Bài | File | Khổ | Nội dung |
| --- | --- | --- | --- |
| 4 | `content/images/own/nuoc-doi-dang/mau.nhiet-ke.jpg` | 1024² (ô Học) | hai khung dọc đứng cạnh nhau, cùng cảnh, cùng góc: đồi xa, hồ, cây thông, hòn đá, nhiệt kế cắm giữa. Khung trái mùa đông: tuyết phủ, hồ đóng băng, khối băng cạnh nhiệt kế, cột đỏ thấp (14 % rãnh). Khung phải mùa hè: cỏ xanh, hồ nước, Mặt Trời ở góc, khóm hoa vàng đúng chỗ khối băng, cột đỏ cao (86 %) |
| 4 | `content/images/own/nuoc-doi-dang/mau.nhiet-ke-43.jpg` | 1024×768 | cùng hai khung, co lại, cho thẻ từ `thermometer` nếu bài cần (ảnh chụp nhiệt kế thật hầu như đều có số, vạch) |
| 7 | `content/images/own/nuoc-doi-dang/mau.tang-bang-troi.jpg` | 1024² (ô Học) | tảng băng trôi cắt ngang mặt nước. Phần nổi hai đỉnh, giấy sáng. Phần chìm rộng và sâu gấp nhiều lần, có một gờ băng chìa ra bên trái, nhìn qua lớp nước: mỗi lớp nước chàm phủ lên băng một tờ giấy trong mờ cùng màu, nên băng càng sâu càng ngả chàm (không gradient). Xa xa hai tảng băng phẳng nhỏ. Phần nổi khoảng 1/7 diện tích cả tảng |

Lý do hai khung đứng cạnh nhau (không chồng trên dưới như `explore_tide` của #8): hai nhiệt kế đứng cùng một hàng, cùng độ cao, nên bé so được ngay cột đỏ thấp và cao. Hai khung là cùng một cảnh hai mùa, theo luật ảnh 5 (cặp so sánh cùng cảnh, cùng góc).

Grep SVG: 0 `stroke`, 0 gradient, 0 `<text>`, 0 `<marker>`. Không mũi tên, chữ, số; không mô hình hạt; không làn khói.

**3. Khung đã xem** (tờ kiểm khung ngoài repo: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk067/kiem-khung-mau.jpg`; mỗi hình một hàng: ảnh nguyên có vạch khung, rồi khung 0,8, 0,89, 4:3, 5:2 cắt giữa, lấp khung như app)
- **Dọc 0,8 và 0,89 (ô Học):** cả hai mẫu vuông giữ đủ chủ thể. Khung 0,8 giữ x 102–922.
  - Nhiệt kế: hai khung giấy nằm ở x 122–902, cách mép khung 0,8 khoảng 20 px mỗi bên. Không gì bị cắt.
  - Tảng băng: x 230–836 (gờ băng trái tới mép phải phần chìm), đáy 878; cách mép khung 0,8 hơn 80 px.
- **4:3:** cắt bản vuông thành 4:3 thì mất dải trên và dưới (giữ y 128–896). Tảng băng vẫn đủ (đỉnh 162, đáy 878), nên thẻ từ `iceberg` dùng được bản vuông nếu không có ảnh chụp. Nhiệt kế thì mất mép trên, mép dưới hai khung và Mặt Trời, nên thẻ từ dùng bản `-43` riêng.
- **5:2:** cả hai mất phần chính (nhiệt kế mất bầu; tảng băng mất phần nổi). Hai hình này không dùng cho thẻ lựa chọn 5:2.

**4. Chưa chắc, cần phiên chính xem**
1. Khối băng ở khung đông có thể bị đọc thành cái hộp xám. Đã cho ngả chàm rõ hơn tuyết, thêm vệt sáng. Nếu vẫn giống hộp, đổi thành mảng băng mép gồ ghề hay cột băng rủ dưới mỏm đá.
2. Khung đông không có vũng nước dưới khối băng, vì cột đỏ thấp là dưới không độ C, băng không tan. Khung hè không có băng, vì băng nằm ngoài nắng thì đã tan hết. Nếu bài muốn "băng tan khi ấm" trong cùng hình, cần khung thứ ba (khối băng nhỏ dần, có vũng nước); hình này chỉ dạy "nhiệt kế cho biết nóng hay lạnh".
3. Mặt Trời ở góc khung hè có tia tam giác như icon #7. Tia không có đầu nhọn chỉ vào nhiệt kế, nhưng nếu phiên chính thấy giống mũi tên thì bỏ tia, giữ đĩa.
4. Tảng băng: phần chìm là khối góc cạnh, không tròn. Tỉ lệ phần nổi khoảng 1/7 chứ không đúng 1/9 (chữ bé nghe nói "phần lớn", ticket bài 7 `[CẦN KIỂM]`). Muốn sát 1/9 thì hạ đỉnh khoảng 40 px.
5. Bảng gỗ nhiệt kế màu nâu đất pha giấy lõm sẫm; token `nau_dat` còn ghi "chờ Duy xác nhận" trong `tokens.json` (như #8 đã dùng).

**5. Ứng viên ảnh thật cho 7 bài** (24/11; chưa có file chọn ảnh JSON, chờ bài `.md` có key)

Cách tìm: API tìm kiếm Wikimedia Commons, lọc máy (chỉ CC0, PD, PDM, CC BY; loại BY-SA, NC, ND; bỏ ảnh có thể loại "AI-generated"; chỉ JPEG, PNG; cạnh dài ≥ 1280 px, nên không ảnh nào rơi vào bản 960 px), xem tờ thumbnail từng nhóm bằng mắt, rồi **mở trang gốc từng ứng viên** (wikitext trang `File:` trên Commons) để đọc mục giấy phép, tác giả, dòng nguồn. Ảnh Flickr đều có `FlickreviewR` passed. Đã loại: ảnh vệ tinh và quả địa cầu có chữ (băng biển Bắc Cực của NASA), bản đồ USGS, tranh vẽ cổ, ảnh có người là chủ thể (thổi bồ công anh, người leo núi), ảnh có watermark "500px", ảnh Pixabay tải lên sau 2019 (`Cumulus clouds in the sky.jpg`: giấy phép Pixabay không còn là CC0). Chưa mở ảnh gốc cỡ đầy đủ để soi chữ nhỏ, watermark; việc này làm khi chọn vào file JSON.

Ghi công cơ quan: ảnh NPS Alaska Region trên Flickr được Commons gắn **CC BY 2.0** (không phải PD như metadata API báo), ghi "National Park Service, Alaska Region". Ảnh NPS NPGallery, USGS, USFWS, NASA, USDA Forest Service là PD (hay CC0) theo template trên trang.

| Bài | File Commons | Giấy phép | Cỡ nguồn | Ghi chú |
| --- | --- | --- | --- | --- |
| 1 | `01912jfRiver Matictic Bakas Marks Carpio Angat Scenery Norzagaray Bulacanfvf 15.JPG` | PD-self (Judgefloro) | 4608×3456 | đá cuội dưới nước suối trong: vật rắn và chất lỏng cùng khung |
| 1 | `Fraser River Canada 2002.jpg` | CC0 (Pixabay, Commons xác nhận 10/1/2016) | 1712×1368 | bãi đá cuội ven sông; đạt luật Pixabay của phiên chính (trước 2019, CC0 trên Commons) |
| 1 | `Sand ripples, Dakhla Oasis, Egypt.jpg` | CC BY 4.0 (Vyacheslav Argenberg) | 3072×2048 | cát gợn (cát đổ được nhưng là vật rắn) |
| 1 | `Thar Desert, India, Sand dunes.jpg` | CC BY 4.0 (Vyacheslav Argenberg) | 3072×2048 | đụn cát |
| ~~1~~ | ~~`Sand Dune Ripples (Unsplash).jpg`~~ | ~~CC0 qua `{{Unsplash}}`~~ | 5184×3456 | **bỏ** (phiên chính 24/11): trang còn thể loại "Images from Unsplash (review needed)", chưa chắc CC0 |
| 1, 2 | `Oceanbubblecloud.jpg` | CC BY 2.0 (Duncan Rawlinson) | 2592×1944 | đám bọt khí dưới nước, nền xanh; chỉ dùng ở một bài |
| 1 thẻ | `Real snowflake - Flickr - Alexey Kljatov (6).jpg` | CC BY 4.0 (Alexey Kljatov) | 2048×1536 | `snowflake_card`, bông tuyết thật nền xanh |
| 1 thẻ | `Snowflake 2018-02-05 6819-26 - Flickr - Alexey Kljatov.jpg` | CC BY 2.0 (Alexey Kljatov) | 2145×1609 | dự phòng |
| 1 thẻ | `Snowflake macro (Unsplash).jpg` | CC0 qua `{{Unsplash}}` (Aaron Burden) | 3093×2320 | dự phòng; Wayback lưu trang Unsplash ngày 2/5/2017 (trước khi Unsplash bỏ CC0 tháng 6/2017), Commons gắn CC0: đạt luật phiên chính |
| 2 | `Пузыри воздуха в байкальском льду.jpg` | CC BY 4.0 (Anastasiia Starikova) | 6240×4160 | bọt khí đóng trong băng hồ Bai-can, nhìn từ trên; nối được bài 3 |
| 2 | `Frozen Methane Bubbles (11927906233).jpg` | CC BY 2.0 (U.S. Geological Survey) | 3264×2448 | bọt khí trong băng hồ; khí thật là mê-tan, chữ bé nghe chỉ nói "bọt khí" |
| 2 | `Frozen Bubble And Leaf (247508149).jpeg` | CC BY 3.0 (Faldrian, nhập từ 500px) | 1600×1067 | một bọt khí dưới lớp băng, cạnh lá khô |
| 2 | `Ice Eye Watching Star (210072813).jpeg` | CC0 (Emma Liang, nhập từ 500px) | 2048×1365 | bọt khí trong băng hồ Abraham ban đêm; tối, dự phòng |
| 2 | `Spruce in the snow (52828292663).jpg` | PD (USFWS Alaska) | 8192×5464 | cây vân sam trong gió tuyết; yếu cho ý "gió làm cây lay" |
| 3 | `Frozen expanse of Lake Louise.jpg` | CC0 (Rschroeder1985) | 3264×2448 | mặt hồ đóng băng ở Ca-na-đa, núi tuyết, không người |
| 3 | `Frozen-Lake-Echo.jpg` | PD-self (Murray Douglas) | 2200×1473 | hồ đóng băng, nắng chiều |
| 3 thẻ | `Icicles, rock and tress. (4e7fee8621074de29960067e72d86ff9).JPG` | PD (NPS, NPGallery) | 3072×2304 | cột băng rủ dưới mỏm đá; `icicle_card` |
| 3 | `Icicles and snow on orange rock (ed0221edbe5042cfbff69af58756eb21).JPG` | PD (NPS, NPGallery) | 3072×2304 | cột băng trên đá cam |
| 3 | `Icicles on rock (74fe5485f49b4e85a2ddaa1d27934f22).JPG` | PD (NPS, NPGallery) | 3072×2304 | cột băng dài trên vách đá |
| 3 | `Snow melting in Pirita.JPG` | PD-self (Dmitry G) | 3648×2736 | tuyết tan thành vũng nước trong rừng thông (E-xtô-ni-a) |
| 3 | `Melting snow - Norway.jpg` | CC BY 4.0 (Bouke ten Cate) | 2621×3332 | dòng nước tan chảy giữa tuyết, khung dọc |
| 3 | `Rock Creek - Flickr - treegrow.jpg`, `Rock Creek - Flickr - treegrow (4).jpg` | CC BY 2.0 (Katja Schulz) | 4000×3000 | suối chảy giữa bờ tuyết |
| 3 | `Icicle - with water drop (3239749615).jpg` | CC BY 2.0 (Serge Melki) | 1922×3652 | cột băng nhỏ giọt: băng đang tan |
| 3 | `2005icicle.jpg` | CC BY 2.5 (LethSquir; bản GFDL song song) | 3456×2304 | một cột băng có giọt nước ở đầu |
| 3 | `Spring is melting fast in Calgary (8649420397).jpg` | CC BY 2.0 (davebloggs007) | 1728×2592 | cột băng tan nhỏ giọt; trang có `Flickr-change-of-license` (Flickr đổi giấy phép sau, Commons giữ CC BY 2.0 đã kiểm 2018), dự phòng |
| 3 | `Icicles in winter, Norway, Lakselvbukt Church.jpg` | CC0 (Mramoeba) | 3024×4032 | cột băng dưới mái, nền núi tuyết; mái nhà là đồ vật, dự phòng |
| 4 thẻ | `Peričnik waterfall 2016.jpg` | CC BY 4.0 (Dreamy Pixel) | 8570×5192 | thác nước đóng băng (Xlô-ven-ni-a), không người; `frozen_waterfall_card` |
| 4 | `Molten Lava in Pahoehoe Skylight.jpg` | PD (USGS) | 2200×1466 | đá tan chảy đỏ trong vỏ dung nham nguội |
| 4 | `Kilauea-solidified-lava-in-toothpaste-shape.jpg` | PD (USGS) | 3024×4032 | dung nham đã nguội thành đá |
| 5 thẻ | `Bolivia - Salar de Uyuni 01.jpg` | CC BY 4.0 (P. Hughes) | 5873×3863 | cánh đồng muối Uy-u-ni, ô lục giác, không người; `salt_flat_card` |
| 5 | `Salt flats view Death Valley CA 2026-04-02 13-26-13 1.jpg` | CC BY 4.0 (G. Edward Johnson) | 8256×5504 | cánh đồng muối nhìn từ trên đồi |
| 5 | `SaltFlat Texas.jpg` | PD (Bertow) | 2080×1368 | cánh đồng muối phẳng, núi xa |
| 5 | `Salt evaporation ponds, Ston, Croatia.jpg` | CC BY 3.0 (Man; bản GFDL song song) | 2816×2112 | ruộng muối nhìn từ trên; có mái nhà làng ở góc |
| 5 | `Salt evaporation pond in Manaure.jpg` | CC0 (Anfecaro) | 4032×3024 | ruộng muối hồng (Cô-lôm-bi-a) |
| ~~5~~ | ~~`Phu Yen salt field 27-01-2018.jpg`~~ | CC BY 2.0 | 5960×3973 | **bỏ** (phiên chính 24/11, G2): người làm muối là chủ thể |
| 5 | `Large puddles on the Fallowfield Loop after overnight rain (8218678544).jpg` | CC BY 2.0 (Jake, Manchester) | 3648×2736 | vũng nước sau mưa trên lối đi có lá |
| 5 | `After the rain (6802227084).jpg` | CC BY 2.0 (mxmstryo) | 1824×1368 | vũng nước trên sân đất; có nhà, hàng rào, dự phòng |
| 5 | `Moonie River was just a puddle near 4086 Gundabloui Road in Collarenebri, New South Wales in April 2019.jpg` | CC0 (Cleary97) | 5120×3840 | sông cạn chỉ còn vũng (Ô-xtrây-li-a) |
| 5 | `Dry Cracked Mud (4957b8b2-f52c-43b0-acc2-ead42cf6f03b).jpg` | PD (NPS, Andrew Cattoir) | 5472×3648 | bùn khô nứt |
| 5 | `Cracked and dried mud at the beach.jpg` | PD (Jon Sullivan) | 1280×960 | bùn khô nứt, dự phòng |
| 6 | `Drops of Dew on Prairie Cordgrass (12757967783).jpg` | PD (USFWS) | 2498×1592 | giọt sương trên lá cỏ, nền xanh |
| 6 | `Starr-091108-9379-Brassica oleracea var botrytis-broccoli leaf with dew drops-Olinda-Maui (24358524894).jpg` | CC BY 3.0 US (Forest and Kim Starr) | 3648×2736 | sương trên lá bông cải (lá rau, gần đồ vật) |
| 6 | `Grass With Rain Drops (258758785).jpeg` | CC0 (Carola Hornbach, nhập từ 500px) | 2048×1370 | tên file nói giọt mưa; dùng cho "sương" thì không ghi chú thích là sương |
| 6 thẻ | `Dew on spiderweb 1 (6197250901).jpg` | CC BY 2.0 (Line Sabroe) | 4033×3024 | giọt sương trên tơ nhện cận cảnh; `dewdrops_card` |
| 6 | `SpiderWebWithDew.jpg` | CC BY 3.0 (Abhijitsmiles) | 3036×2552 | hai mạng nhện đọng sương |
| 6 | `Sheet weaver spider web.jpg` | CC BY 3.0 (Watchduck; bản GFDL song song) | 2341×1638 | mạng nhện phủ sương trong nắng sớm |
| 6 | `Dew covered spider web.jpg`, `… on grass.jpg`, `… above water.jpg` | PD (Rosendahl) | 1280×960 | ba ảnh mạng nhện đọng sương; nhỏ, không dùng ở ô Học (luật ảnh 2) |
| 6 | `Morning fog in Eglinton Valley with frost on the ground.jpg` | PD-self (Pseudopanax) | 4896×2880 | sương mù thung lũng Niu Di-lân, núi tuyết |
| 6 | `Morning fog in the Yellowstone River Valley (14563692904).jpg` | PD (NPS Yellowstone) | 5760×3840 | sương mù thung lũng, rừng thông |
| 6 | `Steam fog fills Lamar Valley on a -15°F morning (28134318649).jpg` | PD (NPS Yellowstone) | 8614×5743 | sương mù lạnh phủ thung lũng; ảnh không có chữ, tên file có số độ F |
| 6 | `Morning mist on the Connecticut River from the Bissell Bridge by Elias Friedman (elipongo).JPG` | PD-self (Elias Friedman) | 3072×2304 | màn sương trên mặt sông |
| 6 | `Morning mist over a river (51588317913).jpg` | CC0 (Ted Moravec) | 2700×1800 | sương sớm trên sông, đồi |
| 6 | `Morning Mist on the Stehekin River (68d7b323c9774a558661742d3f7b08fb).JPG` | PD (NPS) | 4062×2901 | sương trên sông chảy xiết |
| 6 | `The sky is beautiful with cumulus clouds.jpg` | CC0 (Nana Hemaa N.A) | 3200×1440 | mây tích trời xanh; khổ rất ngang, cắt dọc thì chỉ còn trời |
| 6 | `Cumulus clouds, a variety of low-level clouds, Torreblanca location, Spain.jpg` | CC BY 4.0 (Juan Emilio Prades Bel) | 5184×3888 | mây tích trên đồi |
| 6 | `川越 水 (5071234910).jpg` | CC BY 2.0 (ume-y) | 4912×3264 | cốc nước lạnh mờ hơi, có giọt nước bên ngoài; ứng viên duy nhất đạt cho "cốc lạnh đọng nước" |
| 6 | `Glass of water ouside.jpg` | CC0 (Kurt Kaiser) | 4608×3456 | cốc nước trên bàn ngoài trời; giọt bên ngoài khó thấy, yếu |
| 6 | `Ice cubes on water.jpg` | CC0 (Pixabay, Commons xác nhận 16/12/2018) | 2176×3264 | cốc nước đá; thấy băng nhiều hơn giọt đọng, yếu. Đạt luật Pixabay (trước 2019) |
| 7 | `Glacier Bay National Park Aerial Survey La Perouse Glacier-Alaska.jpg` | CC0 (USDA Forest Service, Alaska Region) | 4032×3024 | sông băng La Perouse trườn giữa núi, nhìn từ máy bay; rất hợp ý 2 |
| 7 | `Glacier Bay National Park Aerial Survey La Perouse Glacier-Alaska-RM-004 (52502029112).jpg` | CC0 và PD (USDA Forest Service) | 3719×2878 | cùng loạt, góc khác; không dùng cùng bài với ảnh trên |
| 7 | `Bear Glacier, Kenai Fjords National Park (6808652535).jpg` | CC BY 2.0 (National Park Service, Alaska Region) | 3072×2304 | sông băng chảy ra hồ có tảng băng nổi |
| 7 | `Holgate Glacier, Kenai Fjords National Park (6808652169).jpg` | CC BY 2.0 (National Park Service, Alaska Region) | 2144×1424 | mặt sông băng chạm biển, thác nước tan chảy |
| 7 | `Hubbard Glacier, Wrangell-St. Elias National Park & Preserve (6808651697).jpg` | CC BY 2.0 (National Park Service, Alaska Region) | 3008×2000 | sông băng đổ ra vịnh, núi tuyết |
| 7 | `Hubbard Glacier calving Alaska. (12027161386).jpg` | CC0 (Bernard Spragg) | 2400×1595 | sông băng vỡ ra biển; bụi băng tung trắng, có thể làm bé sợ, dự phòng |
| 7 | `Great Aletsch Glacier.jpg` | PD-self (Jo in Riederalp) | 2204×1543 | sông băng A-let-sơ (An-pơ) uốn giữa núi |
| 7 | `Fieschertal VS - Aletsch Glacier (27988505170).jpg` | CC BY 2.0 (Kecko) | 5200×3467 | sông băng A-let-sơ nhìn từ sườn núi |
| 7 | `Khumbu Glacier (GeoDIL number - 835).jpg` | CC0 (Dexter Perkins) | 2618×1743 | sông băng Khum-bu (Hi-ma-lay-a), khó đọc vì phủ đá vụn, dự phòng |
| 7 | `Glacial iceberg in Argentina.jpg` | CC BY 2.0 (IlyaHaykinson) | 1987×1490 | tảng băng trôi trên hồ sông băng Pa-ta-gô-ni-a, núi tuyết |
| 7 thẻ | `Iceberg Antarctica edit1.jpg` | CC BY 2.0 (Ben Stephenson; bản sửa của `Iceberg Antarctica.jpg`, cùng CC BY 2.0) | 3135×2298 | tảng băng trôi nhọn trên biển xám; `iceberg_card` |
| 7 | `Iceberg at Pleneau Island in Antarctica - 2013-01-14 B.jpg` | CC BY 2.0 (McKay Savage) | 2376×1584 | tảng băng xanh có sọc |
| 7 | `Iceberg, Greenland Sea (js)1.jpg` | CC BY 3.0 (Jerzy Strzelecki; bản GFDL song song) | 4568×2935 | tảng băng trôi biển Grin-len, ánh chiều |
| 7 | `Iceberg Near Antarctica.jpg` | CC BY 2.0 (owamux) | 3840×2160 | tảng băng nhỏ giữa biển xám, thấy rõ là nổi |
| 7 | `A view of Antarctica’s ice sheet and mountains.jpeg` | PD (NASA, Christy Hansen) | 2200×1650 | lớp băng Nam Cực và núi nhìn từ máy bay; không phải ảnh vệ tinh |
| 7 | `Arctic ice.jpg` | CC BY 2.0 (Patrick Kelley, qua Flickr USGS) | 4251×2823 | băng biển Bắc Cực vỡ thành mảng |
| 7 | `Snow-capped mountain range.jpg` | CC0 (Mshuang2) | 4413×3310 | dãy núi tuyết trời xanh |
| 7 | `Alps of Switzerland Matterhorn (23979169808).jpg` | CC BY 2.0 (kuhnmi) | 5752×3835 | đỉnh núi tuyết An-pơ |
| 7 | `Das Matterhorn, fotografiert von Sunnegga aus..jpg` | CC BY 4.0 (Daniel Reust) | 4000×2250 | núi tuyết có mây |
| 7 | `Matterhorn south and east face.jpg` | CC BY 2.0 (Giustino) | 2848×2136 | dự phòng |
| 7 | `Mountains in snow, Mountain lake, Chola Valley, Nepal, Himalayas.jpg` | CC BY 4.0 (Vyacheslav Argenberg) | 4032×2688 | núi tuyết Hi-ma-lay-a; có vài người leo núi tí hon ở giữa, cân nhắc luật ảnh 6 |
| 7 | `Snow and Ice on Kilimanjaro-1993.jpg` | PD (Landsat, USGS và NASA) | 2560×1920 | băng trên đỉnh Ki-li-man-gia-rô (châu Phi) nhìn nghiêng từ vệ tinh dựng 3D; không thấy Đông Nam Á; dự phòng cho ý "núi rất cao gần xích đạo vẫn có băng" |
| 7 | `Snow Capped Mountain Tsomiri Lake (168130977).jpeg` | CC BY 3.0 (Mahesh Gudladona, nhập từ 500px) | 2048×1356 | núi tuyết và hồ, dự phòng |

**Số ứng viên mỗi bài** (thẻ thưởng tính vào bài của thẻ; `Oceanbubblecloud.jpg` tính ở bài 1 và bài 2): bài 1: 9 · bài 2: 6 · bài 3: 13 · bài 4: 3 · bài 5: 11 · bài 6: 20 · bài 7: 23. Sau duyệt 24/11 bỏ hai ảnh: bài 1 còn 8, bài 5 còn 10.

**Chỗ còn thiếu (đề xuất cho đợt 2)**
- Bài 1: mật ong, nhựa cây chảy (chất lỏng sệt) chưa có ảnh đạt. Ba chỗ chứa vẽ giấy cắt nếu bài cần.
- Bài 2: "gió làm cây lay" chưa có ảnh đạt (kết quả toàn người thổi bồ công anh). Có thể dùng lại ảnh gió của *Thời tiết và thiên tai* bài 1 nếu khác bài; chai "rỗng" đầy không khí cần vẽ.
- Bài 3: chưa có loạt ảnh viên băng tan cùng cảnh: vẽ chuỗi ba khung giấy cắt (mục E). Chưa tìm ảnh băng giá núi cao phía Bắc Việt Nam (G5).
- Bài 4: chỉ ba ảnh. Nhiệt kế vẽ (mẫu ở trên). Sô-cô-la tan trong tay chưa tìm (đồ vật, chỉ là ví dụ). Ô "Cùng người lớn" vẽ.
- Bài 5: không có cặp vũng nước trước/sau cùng cảnh: vẽ chuỗi khung (luật ảnh 5). Thiếu hồ cạn mùa khô châu Phi.
- Bài 6: "cốc lạnh đọng nước" chỉ một ảnh đạt; nếu bài dùng ở quiz thì vẽ thêm. "Hơi nước" không có ảnh, đúng Quyết định 5 (không chụp được thứ không nhìn thấy).
- Bài 7: tảng băng cắt ngang mặt nước vẽ (mẫu ở trên); ảnh chụp tảng băng chỉ thấy phần nổi.

### Sửa sau duyệt mẫu (24/11)

Phiên chính duyệt hai mẫu, yêu cầu hai sửa; đã làm, cùng đường dẫn file (`node design/illustrations/nuoc-doi-dang/samples.mjs` chạy lại, ghi đè):
1. `mau.nhiet-ke.jpg` (và `mau.nhiet-ke-43.jpg`): khối băng khung đông vẽ lại. Mép bo tròn (hàm mới `roundPoly` trong `ice.mjs`), ba mặt xanh nhạt (giấy sáng pha "xanh băng" = chàm pha gỉ đồng 35 %: mặt trên 20 %, trước 42 %, bên 60 %), hai vệt sáng chéo trên mặt trước, một vệt sáng mép trên. Mặt hồ đóng băng cũng đổi sang xanh nhạt cùng gốc màu, vệt sáng giấy trắng. Giữ khối băng (không bỏ) để ý "cột đỏ thấp cạnh băng" của brief vẫn có vật ở tiền cảnh. Tia nắng giữ nguyên.
2. `mau.tang-bang-troi.jpg`: hạ đỉnh 40 px (162 → 202), cả phần nổi co theo chiều cao về mặt nước (hàm `lowerTip`), các mặt khuất co theo. Phần nổi nay khoảng 1/9 diện tích cả tảng.

Kiểm lại: SVG 0 `stroke`, gradient, `<text>`, `<marker>`. Tờ kiểm khung chạy lại: dọc 0,8 và 0,89 vẫn giữ đủ chủ thể.

Quyết định phiên chính ghi lại (24/11): ảnh ruộng muối Phú Yên không dùng (G2); ảnh Unsplash, Pixabay chỉ dùng khi xác nhận đăng trước 2019 và Commons gắn CC0 (kết quả ở bảng mục 5: giữ ba, bỏ `Sand Dune Ripples (Unsplash).jpg`); ghi công NPS Alaska Region theo trang gốc (CC BY 2.0); hình trước/sau cùng cảnh (viên băng tan bài 3, vũng nước khô dần bài 5) vẽ chuỗi khung giấy cắt.

Việc tiếp theo: chờ phiên chính báo 7 bài `.md` và `_topic.md` có key, rồi đổi tên `mau.*` theo `<slug>.<khoá>.jpg`, làm 7 file chọn ảnh, vẽ nốt các hình còn lại.

## Tester vòng 1 (chữ)

*(tester, 24/11/2026; chỉ phần chữ 7 bài + `_topic.md`. Ảnh để vòng sau theo yêu cầu. Không chạy simulator, không sửa `content/`, không commit.)*

Script dùng lại khuôn SK-066, đã chỉnh cho #9, ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk067-tester/`: `chk.py` (cấu trúc quiz), `ban.py` (chữ cấm mục B luật 4), `kp.py` (ghép ý chính, bản chép `KeyPointPictures.match`), `leak.py` + `leak2.py` (`alt` lộ đáp án, hai đáp án đúng tả cùng một thứ), `seq.py` + `warm.py` (giãn cách Khởi động), `degc.py` (chỗ dùng độ C), `da.py` ("đá" trơn), `q6.py` (q6 ↔ `_topic.md`), `mc.py` (cân Đúng/Sai, `multi_choice`), `dig.py` (chữ số trong chuỗi), `reuse.py` (tham chiếu hình dùng lại), `web/` (trang đã tải về để đối chiếu `[CẦN KIỂM]`).

### Đã chạy đạt

| Kiểm | Lệnh | Kết quả |
| --- | --- | --- |
| Cấu trúc quiz (6 câu, DOK 1·1·2·2·2·3 tăng dần, q1 DOK 1, ≥ 3 format, đúng 1 misconception ở q6 `speaker: na`, số lựa chọn theo `rules.json`, Khởi động 2–3 câu không DOK 3 và có `recall_from.kind`, đủ `hint` · `explanation_correct` · `explanation_wrong` · `feedback` cho lựa chọn sai và cho nhánh `true_false` còn lại, mọi câu/lựa chọn/thẻ có `image.brief` + `alt.en` + `alt.vi`, từ vựng 3 `core` / 4–5 tổng, câu EN ≤ 10 từ) | `python3 -I chk.py …/nuoc-doi-dang` | `OK: 0 loi cau truc` — 0 dòng |
| DOK · format từng bài | `sum.py` | 7/7 bài `DOK=112223`; format khác nhau: bài 1 bốn, bài 2–7 năm. q6 cả 7 bài có `misconception` + `speaker: na`. **Na nói đúng** ở bài 2 (`empty_bottle_has_nothing`, answer `true`) và bài 6 (`cold_glass_leaks`, answer `true`) → đạt luật "ít nhất một câu Na đúng" |
| Khởi động: không trỏ Explorer, đủ ba mốc | `warm.py` (dựng chuỗi 60 bài Discoverer đang chơi từ `_topic.md` + frontmatter) | 21/21 câu `recall_from.kind: lesson`, 0 câu trỏ chủ đề Explorer, 0 câu `prior_knowledge`. Mốc theo khoảng cách bài: **hôm trước (1 bài)** bài 2–7; **khoảng một tuần (5–10 bài)** bài 2 w2 (7), bài 3 w3 (2), bài 5 w2 (6), bài 6 w2 (5), bài 7 w2 (6) và w3 (4); **rất xa (≥ 17 bài)** bài 1 w1 (10) w2 (35) w3 (17), bài 2 w3 (44), bài 3 w2 (36), bài 4 w2 (17) w3 (38), bài 5 w3 (36), bài 6 w3 (40). Cả chủ đề đủ ba mốc; bài 5 và bài 6 mỗi bài đủ ba mốc |
| Chữ cấm mục B luật 4 (EN + VI, bỏ dòng `>`, `image.brief`, `note`, bảng) | `python3 -I ban.py` | `OK: 0 chu cam` — 0 dòng cho cả 46 mẫu: particle/molecule/atom/phân tử/nguyên tử, melting point/boiling point/điểm nóng chảy/điểm sôi, energy/năng lượng, pressure/áp suất, water cycle/vòng tuần hoàn/precipitation, climate change/biến đổi khí hậu/global warming/sea level rise/nước biển dâng/pollution/ô nhiễm/endangered/nguy cấp, dissolve/hoà tan/đường tan/muối tan, **steam**, dry ice/đá khô/liquid nitrogen, data logger, map/bản đồ/Biển Đông/Hoàng Sa/Trường Sa. "degrees Celsius" bỏ qua đúng theo Quyết định 4 |
| "một trăm độ C" đúng chỗ | `degc.py` | Chỉ 4 dòng, đều ở bài 4: ý chính 2 (`04:31–32`) và ô Học `explore_boil` (`04:194–195`). **0 câu quiz, 0 câu Khởi động** nhắc một trăm độ C hay đun nước |
| "đá" trơn chỉ ice | `da.py` | 109 chỗ có chữ "đá" trong chuỗi VI, **0 chỗ** dùng "đá" trơn cho ice: đều là đá tự nhiên (đá cuội, tảng đá, vách đá, đá nóng chảy, đá cẩm thạch), "nước đá" (viên đá tủ lạnh) hoặc "mưa đá" (tên gọi sẵn có của *Giông, sấm và sét*) |
| An toàn chỉ ở ô "Cùng người lớn" | grep `người lớn|đun|bếp|nồi|ấm|bỏng|burn|stove|kettle` trên chữ bé nghe | Chỉ ô `explore_grown_up` bài 4 (`04:229–242`), câu chính đúng chữ ticket mục D. Bài 5, 6 không có ô an toàn (đúng ghi chú biên tập: bài 6 lấy làn trắng hơi thở, không lấy nồi nước nóng). 0 câu Khởi động, 0 câu Quiz hỏi an toàn |
| Ghép ý chính ↔ ô Học (`LessonRecap.swift` → `KeyPointPictures.match`) | `python3 -I kp.py …/nuoc-doi-dang` | `--- 0 y chinh ghep yeu ---`. 21/21 ý chính ghép đúng ô của nó, điểm thấp nhất 4: bài 1 (4·5·5), bài 2 (4·7·5), bài 3 (5·5·6), bài 4 (7·6·4), bài 5 (5·7·5), bài 6 (9·6·7), bài 7 (6·6·6). Khớp từng số với bảng tính tay ở `_topic.md:327–330` và ở ghi chú biên tập bài 5–7 |
| `alt` không lộ đáp án; hai đáp án đúng không tả cùng một thứ | `leak.py`, `leak2.py` | `leak.py`: 0 dòng. `leak2.py`: 0 cặp đáp án đúng `multi_choice` có từ `alt` chung ≥ 2 (7/7 câu q3). Ba chỗ chung đúng một từ chung chung, không lộ đáp án: `02:364` ("clear"), `06:392` ("glass"), `07:379` ("mountains") — xem Góp ý 3 |
| q6 ↔ `_topic.md` | `q6.py` | 7/7 bài: `explanation_correct.en` và `.vi` **trùng từng chữ** `correction` của key ở `_topic.md`. (`statement` của q6 cố ý khác `statement` của `_topic.md` vì đó là lời Na; đúng ghi chú biên tập) |
| Key misconception | `grep -h '^misconception:' content/discoverer/*/*.md \| sort \| uniq -d` | Rỗng. 7 key của #9 đều khai ở `_topic.md` (`### pours_so_liquid` … `### ice_sinks_in_water`); không dùng lại `feel_tells_temperature` (đúng Quyết định 10) |
| Cân Đúng/Sai, `multi_choice_correct_spread` | `mc.py` | 33 câu `true_false`: 17 Đúng, 16 Sai. 7 câu `multi_choice` (mỗi bài một câu q3): số đáp án đúng 3·2·2·1·3·2·1 → phân bố {1: 2, 2: 3, 3: 2}, cao nhất 3 ≤ ngưỡng 3,5 (0,5 × 7). Đạt |
| Chữ số trong chuỗi | `dig.py` | 0 dòng có chữ số trong chuỗi EN hay VI (trừ chỗ trống `{1}`) |
| Tham chiếu hình dùng lại | `reuse.py` | 0 dòng hỏng: mọi "Dùng lại hình `X` ở bài `Y`" đều trỏ bài có thật và khoá có thật (kiểm trên cả `content/discoverer` và `content/explorer`) |
| Kệ Chơi | grep `^role: limit` | 7/7 bài có đúng một nhóm `limit` |
| `validate` | `node tools/content-cli/src/cli.ts validate content` | exit 0 · **0 lỗi** · 144 cảnh báo · "3 nhóm, 40 chủ đề, 317 bài; **124 bài có `lesson_id`**". Cảnh báo của `nuoc-doi-dang`: chỉ `md_needs_check` (8 file, 41 dòng `[CẦN KIỂM]`), **0 `image_missing`** |
| Bảng A2 ↔ danh mục ↔ `_topic.md` | đọc `content/syllabus.json` + `_topic.md:131–150` + `docs/oak/…` | Khớp hoàn toàn: bài 1 `[1, 2]` `statutory: true`; bài 2 `[]` `extension: true`; bài 3 `[3, 4, 6]`; bài 4 `[7, 8, 9, 10]`; bài 5 `[11, 15, 16]`; bài 6 `[12, 13]`; bài 7 `[5]` `statutory: false`, không `extension`; lesson 14 không ở #9. Ghi chép Oak ghi "không bắt buộc: chỉ 5, 6, 13" → 13/16 bắt buộc, đúng ticket. Mục tiêu "I can…" mỗi bài bám lesson Oak tương ứng (bài 1 ← lesson 2; bài 3 ← lesson 3, 4; bài 5 ← lesson 11; bài 6 ← lesson 12; bài 7 ← lesson 5 nhưng **đổi góc** theo Quyết định 6, đã ghi ở bảng map) |

### Lỗi chặn

Không có.

### Nên sửa

**1. `content/discoverer/nuoc-doi-dang/_topic.md` còn 24 ô "bài 5–7 điền" chưa gom** — `_topic.md:78, 87, 96, 114, 115, 116, 141, 142, 143, 178, 179, 180, 213, 214, 266, 291, 292, 331, 348, 378, 390, 405, 406, 407` (và mục Còn mở 1 ở `:414`).

- Tái hiện: `grep -n "bài 5–7 điền" content/discoverer/nuoc-doi-dang/_topic.md` → 27 dòng, trong đó 24 là ô bảng chưa điền (ba dòng còn lại — `:100`, `:278`, `:414` — là câu mô tả).
- Mong đợi: ticket mục H ghi "phiên chính gom các dòng dưới vào `_topic.md`"; tiêu chí nghiệm thu content-editor đòi "Bảng ghép ý chính với ô Học có trong `_topic.md`" và 7 key có `note`. Nội dung để gom đã có sẵn ở mục "Ghi chú content-editor (bài 5–7)" của ticket này.
- Thực tế: ba `note` misconception bài 5–7, bảng Kế hoạch bài dòng 5–7, bảng map Oak cột Ghi chú bài 5–7, bảng Tên gọi dòng "bay hơi"/"ngưng tụ", mục An toàn dòng bài 5–6, bảng hình giấy cắt, bảng Ghép ý chính dòng 5–7, bảng Khởi động dòng 5–7, bảng Đúng/Sai dòng 5–7, bảng `multi_choice` dòng 5–7, bảng thẻ thưởng cột `tag` và `fact` bài 5–7 — tất cả còn là chữ "bài 5–7 điền".
- Hệ quả thực tế hôm nay: người duyệt đọc `_topic.md:266` sẽ không biết **bài 5 và 6 cố ý không có ô "Cùng người lớn"**; đọc `_topic.md:405–407` sẽ thấy thẻ bài 5–7 chưa có `tag`/`fact`, trong khi 7 bài `.md` đã có đủ.
- Việc của phiên chính (vùng `content/` không phải của tester).

**2. Khi gom, bảng `multi_choice` ở `_topic.md:382–393` phải lấy số thật, không lấy số đề xuất** — `_topic.md:393` đề xuất "bài 5 một đáp án, bài 6 ba, bài 7 hai"; gói thật là **bài 5 ba, bài 6 hai, bài 7 một** (`mc.py`). Cả chủ đề vẫn đạt (`{1: 2, 2: 3, 3: 2}`, cao nhất 3 ≤ 3,5), nhưng nếu gom theo chữ đề xuất thì bảng sai so với gói.

**3. Ba dòng `[CẦN KIỂM]` ghi sai mục nguồn** (sửa chữ trong ngoặc, không đổi nội dung bài):

- `07-bang-o-hai-cuc-va-tren-nui-cao.md:36` và `_topic.md:95` ghi nguồn "NOAA Ocean Service, mục *How much of an iceberg is below the water?*". Trang đó nay **404** (`https://oceanservice.noaa.gov/facts/iceberg-water.html`); trang còn sống là `https://oceanservice.noaa.gov/facts/iceberg.html` và **không** có con số chín phần mười. NSIDC cũng đã bỏ trang iceberg (`/learn/parts-cryosphere/icebergs` → 404; mục lục `/learn/parts-cryosphere` chỉ còn glaciers, ice-sheets, ice-shelves, sea-ice, snow, frozen-ground). Cần đổi nguồn hoặc để Duy tra tay.
- `06-suong-may-va-giot-nuoc.md:38` ghi "Sương mù là mây ở sát mặt đất (NOAA, National Weather Service, mục *Fog*)". Trang `https://www.weather.gov/safety/fog` chỉ nói an toàn giao thông; từ điển NWS (`https://forecast.weather.gov/glossary.php?word=fog`) chỉ có advection fog, radiation fog, freezing fog, không có câu "fog is a cloud at ground level". Khẳng định đúng về chuyên môn nhưng **chưa đối chiếu được ở mục đã ghi**.
- `07-bang-o-hai-cuc-va-tren-nui-cao.md:190` ghi "vài xăng-ti-mét tới vài mét mỗi ngày (NSIDC, mục *How do glaciers move?*)". NSIDC (`/learn/parts-cryosphere/glaciers/science-glaciers`) chỉ nói sông băng "flow like slow rivers of ice" và **surge** mới "racing forward several meters per day"; không có dải tốc độ thường ngày. Nên bỏ con số hoặc đổi nguồn.

**4. Bài 4 dùng "không độ C" ngoài bốn chỗ Quyết định 4 liệt kê** — kệ Chơi `04:264, 268, 272, 276, 278, 282, 288` (nhãn nhóm "Below zero" · "Dưới không độ C", lời hướng dẫn, lời chúc) và ví dụ từ vựng `degree` `04:638–639`. Quyết định 4 chỉ cho ý chính, ô Học, quiz và Khởi động. Biên tập đã tự nêu ở `_topic.md` Còn mở 3; **PM chốt một câu** (giữ, hay đổi nhãn thành "Freezing cold" · "Lạnh giá"). Không chặn.

### Góp ý

1. **"Hơi nước" lần đầu trong bài chưa luôn kèm "không nhìn thấy được"** (Tên gọi, `_topic.md:215`). Bài 5: chỗ đầu là ý chính 1 `05:28–29` ("Nước biến thành hơi nước, bay vào không khí"), chữ "không nhìn thấy được" nằm ở ví dụ 1 ô `explore_evaporate` (`05:162`) và ý chính 3. Bài 6: chỗ đầu là Mục tiêu `06:20` và ý chính 1 `06:30`, chữ đó nằm ở ô `explore_into_air` (`06:140`). Biên tập đã ghi lý do ở dòng `>`; chữ EN thêm vào sẽ vượt mười từ. Đề nghị PM ghi rõ luật này tính theo **màn Học**, không tính Mục tiêu và Ý chính, để vòng sau khỏi đếm lại.
2. **Bài 1 w1 cách mười bài** (`he-mat-troi/sao-choi-thien-thach-va-sao-bang`), biên tập xếp vào mốc "khoảng một tuần" (`rules.json` cho năm tới mười bài). Đúng luật nhưng nằm sát mép; nếu `_topic.md:338` còn giữ mô tả "mười bài, khoảng một tuần" thì nên nói rõ là mép trên.
3. **Ba câu hình câu hỏi và hình đáp án đúng cùng một chủ thể** (không phải lỗi, để designer biết khi chọn ảnh): `06:392` q2 — hình câu hỏi "Ice in a glass", thẻ đúng `q2_condense` "Drops on the outside of a cold glass"; `07:379` q2 — hình câu hỏi "A range of high, snowy mountains", thẻ đúng `q2_glacier` "A wide band of ice between mountains"; `02:364` q1 — "clear" ở cả hai. Bé có thể ghép bằng ảnh thay vì bằng nghĩa. Biên tập đã ghi lý do ở dòng `>`; vòng ảnh nên xem lại hai cặp đầu.
4. **`01:88`** `feedback_true.vi` "Khói bốc lên từ lửa" nhắc tới lửa trong phản hồi Khởi động. Không phải câu hỏi về an toàn nên không phạm mục D, nhưng nếu muốn sạch hẳn thì đổi thành "Khói là thứ khác, không phải mây".
5. **Câu "Em nghĩ sao?" (`think_first`) của bài 1 vẫn chỉ là ghi chú** (`01:692`), chưa thành khối; bài 7 w2 đã hỏi lại đúng ý (`Sand pours, but each grain of sand is solid.` · Đúng). Khớp Còn mở 5, không chặn.

### Bảng G1–G5 (7 bài)

| Bài | G1 tự nhiên | G2 không người · nghề · dụng cụ · thang đo · địa danh ở tên bài, Mục tiêu, ý chính | G3 không phải bài an toàn, sức khoẻ, công dụng | G4 mỗi ý một lần | G5 ví dụ chung thế giới | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| 1 *Thể rắn, lỏng và khí* | Đạt (ba thể của vật chất) | Đạt (đá, gỗ, băng, nước, mật ong, không khí) | Đạt | Đạt (Explorer đã bỏ hai chủ đề vật liệu) | Đạt (không ví dụ Việt Nam; ví dụ chung) | **Đạt** |
| 2 *Không khí ở quanh ta* | Đạt | Đạt | Đạt (không hô hấp, chỉ một câu nhắc lại ở ô đầu) | Đạt (thành phần không khí để #11; hô hấp ở #3) | Đạt | **Đạt** |
| 3 *Băng tan, nước đóng băng* | Đạt | Đạt | Đạt | Đạt (ranh giới với Explorer #4, *Bề mặt Trái Đất* bài 4 ghi ở `_topic.md`) | Đạt — `03:228–230` Ca-na-đa và Nga đứng trước, Việt Nam là ví dụ hai | **Đạt** |
| 4 *Nóng lên, lạnh đi* | Đạt | **Đạt có điều kiện:** ý chính 1 và 2 (`04:29–32`) dùng mốc "không độ C" · "một trăm độ C", tức một thang đo; nhiệt kế (dụng cụ) chỉ một ô Học `explore_thermometer`, không ở tên bài, Mục tiêu, ý chính. Đây là ngoại lệ **Quyết định 4** và A2 (bỏ data logger), không phải lệch mới | Đạt — câu an toàn gom đúng một ô "Cùng người lớn" | Đạt | Đạt (không ví dụ Việt Nam) | **Đạt (theo Quyết định 4)** |
| 5 *Nước bay hơi* | Đạt | Đạt — ruộng muối và người làm muối chỉ ở ví dụ 3 ô Học (`05:224–225`), không ở tên bài, Mục tiêu, ý chính | Đạt (bài không nhắc nước sôi, không ô an toàn) | Đạt (vòng tuần hoàn để #10 bài 6; hoà tan không dạy lại) | Đạt — `05:220–225` Uy-u-ni (Bô-li-vi-a), Úc, Bắc Mỹ đứng trước Việt Nam | **Đạt** |
| 6 *Sương, mây và giọt nước* | Đạt | Đạt | Đạt | Đạt (một câu duy nhất về mưa `06:210`, không nối thành vòng) | Đạt — `06:206–208` An-pơ, An-đét đứng trước Việt Nam | **Đạt** |
| 7 *Băng ở hai cực và trên núi cao* | Đạt | Đạt ("hai cực", "núi cao" là loại nơi, không phải một địa danh hay một nước) | Đạt | Đạt (nguyên nhân băng tan, nước biển dâng để Scientist #9; nổi/chìm không thành bài) | Đạt — `07:164–168` Nam Cực, Grin-len đứng trước Việt Nam; ví dụ 4 là ví dụ so sánh | **Đạt** |

### Đối chiếu `[CẦN KIỂM]` (vòng 1, `curl` từ máy tester 24/11)

Hai nguồn trong danh sách ticket **không truy cập được bằng `curl`** từ máy này, nên nhiều dòng phải để "chưa đối chiếu":

- `www.usgs.gov` và `volcanoes.usgs.gov` trả **HTTP 405** cho mọi `GET` (thử ba User-Agent, có và không `--compressed`) → **toàn bộ USGS Water Science School và USGS Volcano Hazards chưa đối chiếu được**; như SK-066 vòng 3, phần này cần mở bằng trình duyệt.
- `scijinks.gov` **không phân giải DNS** (`Can't find scijinks.gov: No answer`) → các dòng ghi nguồn NOAA SciJinks chưa đối chiếu được; một dòng thay được bằng `noaa.gov`.

**Tổng: 0 lệch · 8 khớp · 6 khớp một phần · 19 chưa đối chiếu.**

| `file:dòng` | Khẳng định | URL đã tải | Kết quả |
| --- | --- | --- | --- |
| `01:35` | Mật ong là chất lỏng sệt, xếp vào chất lỏng | — | chưa đối chiếu |
| `01:184`, `01:553` | Dung nham là đá nóng chảy ở thể lỏng | `https://volcanoes.usgs.gov/vhp/lava_flows.html` (405) | chưa đối chiếu |
| `01:237` | Ánh sáng không phải vật rắn, chất lỏng hay chất khí | — | chưa đối chiếu |
| `01:662` | Phần lớn bông tuyết có sáu nhánh hoặc sáu cạnh | `https://www.noaa.gov/stories/how-do-snowflakes-form-science-behind-snow` | **khớp** — "the six arms of the snowflake"; "a six-sided snowflake"; "the six-sided shape is always maintained" |
| `02:189` | Trời xanh vì ánh nắng tán xạ trong không khí | `https://spaceplace.nasa.gov/blue-sky/en/` | **khớp** — "Blue light is scattered in all directions by the tiny molecules of air in Earth's atmosphere" |
| `02:227` | Bọt trắng ở suối chảy xiết là vô số bọt khí | — | chưa đối chiếu |
| `02:247`, `02:572` | Tưới nước lên đất khô thấy bọt khí; rễ cây cần không khí trong đất | — (USDA NRCS ngoài danh sách nguồn ticket; USGS 405) | chưa đối chiếu |
| `02:670` | Nhện chuông lặn sống trong túi khí dưới nước | — | chưa đối chiếu |
| `03:236` | Nước đọng trên đỉnh núi cao phía Bắc Việt Nam có thể đóng băng; nước đóng băng nở ra | — (không nguồn NOAA/NASA/NSIDC/USGS/Met Office nào nói về Việt Nam) | chưa đối chiếu |
| `03:696` | Cột băng dài ra khi nước nhỏ giọt đóng băng từng lớp | `https://scijinks.gov/…` (DNS hỏng) | chưa đối chiếu |
| `04:37`, `04:188` | Nước tinh khiết đóng băng, tan ở không độ C; sôi khoảng một trăm độ C ở mực nước biển, **thấp hơn trên núi cao**; nước mặn đóng băng thấp hơn | `https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm`; `https://www.usgs.gov/special-topics/water-science-school/…` (405) | **khớp một phần** — NPS ghi điểm sôi mặt đất ở Yellowstone là "199°F/93°C", xác nhận vế "thấp hơn trên cao"; hai mốc 0 °C và 100 °C chưa đối chiếu trực tiếp |
| `04:113` | Mặt Trời sưởi ấm mặt đất và không khí (chép ý của bài được ôn) | — (không phải khẳng định mới của #9) | chưa đối chiếu |
| `04:206` | Suối nước nóng Yellowstone sôi khoảng chín mươi ba độ C; bọt nước sôi là hơi nước; vài suối có khí khác thoát ra | `https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm` | **khớp một phần** — "the surface boiling point of water (199°F/93°C)" khớp đúng con số; "khí khác" khớp (trang nói hydrogen sulfide ở mudpot, fumarole); "bọt nước sôi là hơi nước" chưa đối chiếu |
| `04:226` | Sô-cô-la tan khoảng 30–35 °C; ba-dan tan khoảng 1 000–1 200 °C | — | chưa đối chiếu |
| `04:672` | Nhiều thác đóng băng vẫn có nước chảy phía sau lớp băng | — | chưa đối chiếu |
| `05:37` | Nước bay hơi ở mọi nhiệt độ; nắng, hơi ấm, gió làm nhanh hơn | `https://forecast.weather.gov/glossary.php?word=evaporation`; USGS (405) | **khớp một phần** — NWS định nghĩa bay hơi là "the process of a liquid changing into a vapor or gas"; vế "mọi nhiệt độ" và vai trò gió chưa đối chiếu |
| `05:189` | Hồ, vũng nước mùa khô cạn do bay hơi **cộng** thấm xuống đất | USGS (405) | chưa đối chiếu |
| `05:229`, `05:665` | Salar de Uyuni là cánh đồng muối lớn nhất thế giới, khoảng 10 000 km²; sau mưa mặt muối soi bóng như gương | `https://earthobservatory.nasa.gov/images/146119/salar-de-uyuni` (200 nhưng chỉ trả khung JS, không có chữ bài) | chưa đối chiếu |
| `05:528` | Đĩa rộng, nông khô nhanh hơn cốc sâu cùng lượng nước | — | chưa đối chiếu |
| `06:38` | Mây có thể gồm giọt nước và tinh thể băng; sương mù là mây sát mặt đất | `https://www.weather.gov/safety/fog`; `https://forecast.weather.gov/glossary.php?word=fog` | chưa đối chiếu — **mục nguồn ghi trong bài không chứa khẳng định này** (xem Nên sửa 3) |
| `06:172` | Làn trắng khi thở ra trời lạnh là hơi nước ngưng tụ | `https://scijinks.gov/breath/` (DNS hỏng); `https://www.noaa.gov/stories/why-you-can-see-your-breath-…` (404) | chưa đối chiếu |
| `06:192` | Sương đọng khi mặt lá, cỏ nguội đi ban đêm và hơi nước ngưng tụ | `https://forecast.weather.gov/glossary.php?word=dew` | **khớp** — "Dew: Moisture that has condensed on objects near the ground, whose temperatures have fallen below the dewpoint temperature" |
| `06:212` | Sương mù sáng mùa đông ở miền Bắc Việt Nam; giọt nước trong mây lớn dần rồi rơi thành mưa | — | chưa đối chiếu |
| `06:457` | Tuyết là tinh thể băng | `https://www.noaa.gov/stories/how-do-snowflakes-form-science-behind-snow` | **khớp** — "The ice crystals that make up snowflakes…" |
| `06:664` | Sương đọng nhiều nhất vào đêm trời quang, lặng gió | `https://forecast.weather.gov/glossary.php?word=fog` (mục Radiation Fog) | **khớp một phần** — cơ chế "outgoing longwave radiation cools the near-surface air below its dew point" khớp vế "đêm trời quang"; vế "lặng gió" chưa đối chiếu |
| `07:36` (a) | Sông băng hình thành khi tuyết dồn lại nhiều năm, bị nén thành băng, rồi trượt theo sức nặng của chính nó | `https://nsidc.org/learn/parts-cryosphere/glaciers` | **khớp** — "Fallen snow compresses over many years into large, thickened ice masses called glaciers. The force of gravity on the ice mass, along with its sheer weight causes glaciers to flow like slow rivers of ice" |
| `07:36` (b), `_topic.md:95` | Khoảng chín phần mười thể tích tảng băng trôi nằm dưới mặt nước | `https://oceanservice.noaa.gov/facts/iceberg-water.html` (404); `https://nsidc.org/learn/parts-cryosphere/icebergs` (404) | chưa đối chiếu — **nguồn ghi trong bài đã mất** (xem Nên sửa 3) |
| `07:170` | Grin-len và châu Nam Cực phủ lớp băng dày | `https://nsidc.org/learn/parts-cryosphere/glaciers` | **khớp** — "Earth has just two ice sheets, one covers most of Greenland… the other spans across the Antarctic continent… average about 2 kilometers (1 mile) thick". Vế băng giá núi cao Việt Nam: chưa đối chiếu |
| `07:190` | Phần lớn sông băng trượt vài xăng-ti-mét tới vài mét mỗi ngày, mắt không thấy | `https://nsidc.org/learn/parts-cryosphere/glaciers/science-glaciers` | **khớp một phần** — trang xác nhận sông băng chảy rất chậm, nhưng con số "several meters per day" chỉ nói về **surge**, không phải tốc độ thường (xem Nên sửa 3) |
| `07:210`, `07:652` | Tảng băng trôi vỡ ra từ sông băng hay thềm băng | `https://oceanservice.noaa.gov/facts/iceberg.html`; `https://nsidc.org/learn/cryosphere-glossary/iceberg` | **khớp** — NOAA: "ice that broke off from glaciers or shelf ice and is floating in open water"; NSIDC: "a piece of ice that has broken off from the end of a glacier that terminates in water" |
| `07:652` | Tảng băng trôi là nước ngọt, không mặn như nước biển | `https://science.nasa.gov/earth/explore/earth-indicators/ice-sheets/`; `https://nsidc.org/learn/parts-cryosphere/glaciers` | **khớp một phần** — "ice sheets atop Greenland and Antarctica store about two-thirds of all the fresh water on Earth"; "the Antarctic and Greenland Ice Sheets contain more than 99 percent of the freshwater ice on Earth"; suy ra được, chưa có câu nói thẳng về tảng băng trôi |
| `07:210` (b) | Ở Bắc Đại Tây Dương phần lớn tảng băng trôi từ Grin-len; cá sống dưới mặt hồ đóng băng | — | chưa đối chiếu |
| `07:224` | Băng ở nhiều nơi đang tan nhanh hơn trước | `https://science.nasa.gov/earth/explore/earth-indicators/ice-sheets/` | **khớp** — "Antarctica is losing ice mass at an average rate of about 135 billion tons per year, and Greenland is losing about 266 billion tons per year" |
| `_topic.md:58` | `ice_is_not_water`: trẻ coi băng và nước là hai chất khác nhau | — | chưa đối chiếu (nguồn nghiên cứu; biên tập đã ghi là chưa tra) |
| `_topic.md:68` | `big_ice_melts_hotter`: trẻ lẫn "tan lâu hơn" với "cần nóng hơn mới tan" | — | chưa đối chiếu (nguồn nghiên cứu) |

### Còn lại cho các vòng sau

- Rà ảnh (giấy phép, credit, cạnh dài ≥ 600 px, ảnh dùng từ ba chỗ, hai đáp án đúng nhìn giống nhau, ảnh có số hay thang nhiệt độ, ảnh vùng Đông Nam Á) — **chưa kiểm**, designer đang làm.
- Lọc clip VI máy nghe sai từ khoá — **chưa kiểm**, chưa chạy `tts`.
- Chạy thử simulator — **chưa kiểm** (luật một máy; phiên chính giữ máy iPhone 16).

## Ghi chú designer (đợt 2)

24/11, designer. Làm hết phần hình của 7 bài theo `.md` đã có id (285 khoá hình), theo ba điều phiên chính chốt 24/11 (ô Nước sôi bài 4 vẽ giấy cắt; `air_bubbles_card` không dùng bọt quanh cây thuỷ sinh; nhãn kệ và nhiệt kế hai khung cạnh nhau giữ). Không sửa `.md`; chỗ brief, `alt` cần đổi ghi ở mục 5.

**File repo đã đổi**
- `content/images/discoverer/nuoc-doi-dang/` (mới): 7 file chọn ảnh, mỗi bài đủ khoá (39, 42, 45, 40, 40, 40, 39).
- `content/images/own/nuoc-doi-dang/`: 34 hình giấy cắt tên thật `<slug>.<khoá>.jpg` (31 hình mới, 3 hình chép từ mẫu đã duyệt). Ba file mẫu `mau.*.jpg` vẫn còn; xoá được khi phiên chính xác nhận (không file chọn ảnh nào trỏ tới).
- `design/illustrations/nuoc-doi-dang/`: `parts.mjs` (mới: vỏ ốc, chuỗi bọt khí, cành, mạng nhện, đĩa, cốc, nồi thuỷ tinh nước sôi, núi lửa có dung nham, đồi khô, núi bên vịnh), `render.mjs` (mới: mọi hình đợt 2), `ice.mjs` (thêm `roundPoly`, tham số `round` của khối băng), `svg/` (SVG từng hình).
- Mục này.

Chạy lại hình: `node design/illustrations/nuoc-doi-dang/render.mjs --repo` (hai hình mẫu vẫn dựng bằng `samples.mjs`; `render.mjs --repo` chép chúng sang tên thật).

**1. Đếm**

| | Số khoá | Ghi chú |
| --- | --- | --- |
| Ảnh chụp mới chọn | 45 | bảng mục 3 |
| Hình giấy cắt (`own`) | 34 | bảng mục 2 |
| Dùng lại ảnh trong chủ đề hay bài khác (`same_as`) | 127 | |
| Chép mục gốc có crop riêng cho khung khác (`Cùng ảnh …`, `Chép mục …`) | 79 | khi dùng lại lệch khung quá ×1,45 so với khung mong muốn (ô Học 0,85, lựa chọn 5:2 hay 4:5, thẻ từ vựng 4:3…), hoặc mục gốc thuộc nhóm Explorer (`same_as` không sang nhóm khác được) |
| **Tổng** | **285** | 0 khoá thiếu |

Không ảnh nào dùng quá ba chỗ trong một bài (đếm theo `file_url` hay file hình vẽ, kể cả bản chép có crop riêng).

**2. Hình giấy cắt** (`content/images/own/nuoc-doi-dang/<slug>.<khoá>.jpg`; ô Học 1024², thẻ xếp 768×1024, hình câu 1024×768, lựa chọn 5:2 1280×512)

| Bài | Khoá | Nội dung |
| --- | --- | --- |
| 2 | `learn.explore.explore_space` | hai khung xếp trên dưới, cùng bờ cát, cùng vỏ ốc kem vân nâu: vỏ rỗng trên cát ướt; nước triều phủ, chuỗi bọt khí từ miệng vỏ lên mặt nước |
| 2 | `q4` (ẩn trong app), `q4.q4_dry`, `q4.q4_bubbles`, `q4.q4_full` | sóng nhỏ tràn lên cát; vỏ trên cát khô; vỏ dưới nước có bọt; vỏ dưới nước không bọt, miệng vỏ cùng màu nước |
| 3 | `q4` (ẩn), `q4.q4_block`, `q4.q4_smaller`, `q4.q4_puddle` | cùng tảng đá phẳng, cùng nắng (Mặt Trời ở góc): đá trống; khối băng cạnh sắc; băng nhỏ còn nửa, cạnh tròn, vũng nước quanh chân; chỉ còn vũng nước loang |
| 4 | `learn.explore.explore_thermometer` (và `q4` dùng lại) | mẫu đã duyệt (nhiệt kế hai khung cạnh nhau, đông và hè) |
| 4 | `vocab.thermometer` | bản 4:3 của mẫu (`own` riêng, không `same_as`) |
| 4 | `learn.explore.explore_boil` (và `vocab.boil` dùng lại) | **mới theo phiên chính 24/11**: nồi thuỷ tinh trên mặt bếp trơn, không thấy lửa; bọt to trồi từ đáy, mặt nước gồ lên, làn trắng mỏng phía trên (giọt nước nhỏ, Quyết định 5); không thang số. Chủ thể trong dải y 150–880 để thẻ từ 4:3 cắt vẫn đủ |
| 4 | `learn.explore.explore_grown_up` | góc bếp: người lớn áo gỉ đồng đứng trước bếp có ấm nước, bạn nhỏ áo đỏ son đứng xa ở ngưỡng cửa tiền cảnh trái; cả hai vẽ từ phía sau; không lửa, ấm không nhãn, làn hơi rất mỏng ở vòi |
| 4 | `q4.q4_icy`, `q4.q4_sunny`, `q4.q4_lava` | cùng bộ mảnh nhiệt kế: hồ đóng băng, đồi tuyết, thông phủ tuyết; đồng cỏ hoa vàng dưới Mặt Trời; núi lửa nâu sẫm có dòng dung nham đỏ son, cam, lõi vàng hoè (không lửa, khói). Không nhiệt kế trên thẻ |
| 4 | `q6` | khung 4:3: trái viên băng nhỏ trên đá dưới Mặt Trời; phải khối băng to trên đá trong bóng râm của cây |
| 5 | `q4` (ẩn), `q4.q4_lake`, `q4.q4_shrink`, `q4.q4_salt` | cùng dãy đồi khô, cùng Mặt Trời: lòng chảo trống; hồ đầy; hồ co nửa, vành muối trắng; mặt muối trắng có vết nứt nhạt |
| 5 | `q5` (ẩn) | sân đất nửa nắng, nửa bóng râm của một cái cây |
| 5 | `q5.q5_same`, `q5.q5_sizes`, `q5.q5_amounts` | 5:2 nền kem: hai đĩa giống hệt, nước bằng nhau; đĩa rộng cạnh cốc sâu; hai đĩa giống nhau, một đầy một vơi. Không vạch đo |
| 6 | `q4` (ẩn), `q4.q4_dawn`, `q4.q4_morning`, `q4.q4_noon` | cùng mạng nhện giữa hai cành: nền kem trơn; trời hồng nhạt, nửa Mặt Trời ở mép dưới, mạng đọng đầy giọt; trời vàng nhạt, Mặt Trời ở giữa mép phải, vài giọt; trời xanh, Mặt Trời cao, mạng khô. Không làn trắng bốc lên |
| 7 | `learn.explore.explore_iceberg` (và `q5` dùng lại) | mẫu đã duyệt (phần nổi khoảng 1/9) |
| 7 | `q4` (ẩn), `q4.q4_snow`, `q4.q4_glacier`, `q4.q4_iceberg` | cùng vịnh, cùng hai núi: núi xám chưa tuyết; mũ tuyết, tuyết rơi; dòng băng lấp thung lũng giữa hai vách đá xuống tới biển; tảng băng trôi trước, núi và dòng băng mờ phía sau |

Hình "(ẩn)" là hình câu hỏi app ẩn khi mọi thẻ của câu có hình (`image-slots.json`, Discoverer); vẫn vẽ vì `.md` có brief.

Mọi SVG: 0 `stroke`, 0 gradient, 0 `<text>`, 0 `<marker>`; không mũi tên, chữ, số, mô hình hạt. Sợi tơ nhện, vết nứt muối là dải giấy mảnh tô kín. Ô Học vuông giữ chủ thể trong x 120–904 (khung 0,8).

**3. Ảnh chụp mới** (đã mở trang gốc từng ảnh: wikitext trang `File:` trên Commons, đọc mục giấy phép; ảnh Flickr có `FlickreviewR` passed)

| Bài | Khoá | File Commons | Giấy phép (tác giả) | Cỡ nguồn |
| --- | --- | --- | --- | --- |
| 1 | `explore_around` | `Boulder Canyon Trail, looking back up trail towards Boulder Basin and Palamino Mountain (3299555180).jpg` | CC0 1.0 (Deborah Lee Soltesz from Flagstaff, AZ) | 3264×2448 |
| 1 | `explore_solid` | `Ganges river pebbles diff 16k (Amal Kumar via Poly Haven).png` | CC0 1.0 (Amal Kumar qua Poly Haven) | 16384×16384 |
| 1 | `explore_gas` | `Oceanbubblecloud.jpg` | CC BY 2.0 (Duncan Rawlinson at www.thelastminuteblog.com) | 2592×1944 |
| 1 | `explore_three` | `The Breaking Up of the Ice on the Teno River - 51260424877.jpg` | CC BY 2.0 (Ninara) | 5049×3366 |
| 1 | `tray.tray_honey` | `Honey dripper load.jpg` | CC0 1.0 (Matankic) | 3072×3850 |
| 1 | `tray.tray_rainbow` | `Elk Meadow off Squaw Pass Rd.JPG` | Public domain (Ace2209 ( talk )) | 1200×1600 |
| 1 | `tray.tray_sand` | `Sand Avalanche and Ripples (39428290505).jpg` | Public domain (Great Sand Dunes National Park and Preserve) | 3024×4032 |
| 1 | `q3.q3_waterfall` | `Whirinaki Forest Iconic Waterfall.jpg` | CC BY 2.0 (Graeme Churchard) | 2736×3648 |
| 1 | `q3.q3_ice` | `Diamond Beach - Flickr - great.escape.photos.jpg` | CC BY 2.0 (Nils H.) | 3659×3659 |
| 1 | `q4` | `Potholes in Jurassic sandstone (upper Ute Canyon overlook, Colorado National Monument, Colorado, USA) 1 (23626438359).jpg` | CC BY 2.0 (James St. John) | 4288×2848 |
| 1 | `reward.snowflake_card` | `Real snowflake - Flickr - Alexey Kljatov (6).jpg` | CC BY 4.0 (Alexey Kljatov) | 2048×1536 |
| 2 | `explore_breathe` | `Dusky Dolphin on the surface.jpg` | Public domain (Pseudopanax at English Wikipedia) | 4050×2700 |
| 2 | `explore_sky` | `Pangetkon, Shan Hills, Myanmar, Single tree in the field, blue sky, landscape in remote Myanmar.jpg` | CC BY 4.0 (Vyacheslav Argenberg) | 4000×2248 |
| 2 | `explore_signs` | `Cascades in Kleanza Creek Provincial Park.png` | CC0 1.0 (Extemporalist) | 4592×3448 |
| 2 | `tray.tray_still_lake` | `Mount Hood reflected in Mirror Lake, Oregon.jpg` | Public domain (Oregon's Mt. Hood Territory.) | 2048×1626 |
| 2 | `tray.tray_raindrops` | `Lotus Drop.jpg` | CC BY 4.0 (Daichungus) | 4032×3024 |
| 2 | `tray.tray_seeds` | `Borrowing the sky - Flickr - frankieleon.jpg` | CC BY 2.0 (frankieleon) | 1300×975 |
| 2 | `q6` | `The ocean through an empty glass bottle - Playa Blanca Izabal.jpg` | CC0 1.0 (Lucía García González) | 6000×4000 |
| 2 | `reward.air_bubbles_card` | `Пузыри воздуха в байкальском льду.jpg` | CC BY 4.0 (Anastasiia Starikova) | 6240×4160 |
| 3 | `explore_melt` | `Rock Creek - Flickr - treegrow (4).jpg` | CC BY 2.0 (Katja Schulz from Washington, D. C., USA) | 4000×3000 |
| 3 | `explore_freeze` | `Frozen Lake Superior shoreline (6264ee06-e64a-49e9-ac7f-0e8d9dc53694).JPG` | Public domain (NPS) | 4032×3024 |
| 3 | `tray.tray_drip` | `Icicle - with water drop (3239749615).jpg` | CC BY 2.0 (Serge Melki from Indianapolis, USA) | 1922×3652 |
| 3 | `tray.tray_frozen_puddle` | `Frozen puddle, Ehrenbach.jpg` | CC0 1.0 (Gerda Arendt) | 4000×3000 |
| 3 | `q2` | `Walden Pond, 2010.jpg` | CC BY 2.0 (ptwo from Allahabad, India) | 3008×2000 |
| 3 | `q3.q3_snow` | `PikiWiki Israel 34005 Pine branch in snow.JPG` | CC BY 2.5 (Dror Feitelson) | 4000×3000 |
| 3 | `reward.icicle_card` | `Icicles, rock and tress. (4e7fee8621074de29960067e72d86ff9).JPG` | Public domain (Steve Redman ( MORA )) | 3072×2304 |
| 4 | `explore_zero` | `Frozen alpine puddle (22280135126).jpg` | CC BY 2.0 (Ruth Hartnup from Vancouver, Canada) | 2405×3370 |
| 4 | `tray.tray_hot_spring` | `Geysers steam boiling Yellowstone.jpg` | Public domain (Jon Sullivan) | 1280×959 |
| 4 | `q3.q3_chocolate` | `Chocolaffe (216539497).jpeg` | CC BY 3.0 (Vanesa López) | 2048×1365 |
| 4 | `reward.frozen_waterfall_card` | `Peričnik waterfall 2016.jpg` | CC BY 4.0 (Dreamy Pixel) | 8570×5192 |
| 5 | `explore_evaporate` | `Single dandelion seed in the water and trees and a dramatic sky in the blurry background (51145067415).jpg` | CC BY 2.0 (Ivan Radic) | 2987×3988 |
| 5 | `explore_faster` | `Waterhole Okaukuejo Camp in Etosha National Park.jpg` | CC0 1.0 (Hka1987) | 4032×3024 |
| 5 | `explore_salt_flat` | `Badwater Basin - Flickr - Joe Parks.jpg` | CC BY 2.0 (Joe Parks from Berkeley, CA) | 4272×2848 |
| 5 | `reward.salt_flat_card` | `Salar de Uyuni-5 (53641294827).jpg` | CC BY 2.0 (Otávio Nogueira from Fortaleza, BR) | 4140×2763 |
| 6 | `explore_dew` | `SpiderWebWithDew.jpg` | CC BY 3.0 (Abhijitsmiles) | 3036×2552 |
| 6 | `explore_fog` | `Vallee-brouillard.jpg` | CC BY 3.0 (Thomas Bresson) | 4210×2750 |
| 6 | `tray.tray_dew_grass` | `Drops of Dew on Prairie Cordgrass (12757967783).jpg` | Public domain (USFWS Mountain-Prairie) | 2498×1592 |
| 6 | `tray.tray_sea_fog` | `Bering sea in mist foggy scenics.jpg` | Public domain (Sowls Art, U.S. Fish and Wildlife Service) | 2100×1412 |
| 6 | `q2.q2_condense` | `川越 水 (5071234910).jpg` | CC BY 2.0 (ume-y) | 4912×3264 |
| 6 | `reward.dewdrops_card` | `Dew on spiderweb 1 (6197250901).jpg` | CC BY 2.0 (Line Sabroe from Denmark) | 4033×3024 |
| 6 | `explore_condense` | `Bison breath on a cool morning (33792426748).jpg` | Public domain (Yellowstone National Park) | 8346×5564 |
| 7 | `explore_all_year` | `Glacier National Park Shooting Star 4283.jpg` | Public domain (National Park Service Digital Image Archives) | 3504×2336 |
| 7 | `explore_glacier` | `Glacier Bay National Park Aerial Survey La Perouse Glacier-Alaska.jpg` | CC0 1.0 (Forest Service Alaska Region, USDA) | 4032×3024 |
| 7 | `explore_melting_faster` | `Meltwater at the terminus of the Athabasca Glacier, Jasper National Park, Alberta, Canada.jpg` | CC BY 4.0 (Ethan Sahagun) | 5867×4024 |
| 7 | `reward.iceberg_card` | `Icebergs. Southern Ocean - Flickr - NOAA Photo Library.jpg` | Public domain (Lieutenant Elizabeth Crapo, NOAA Corps.) | 3008×2000 |

Chỗ ảnh lệch brief (đã ghi trong `note` của từng mục):
- bài 1 `tray_honey`: mật ong chảy từ que lấy mật xuống lọ trơn, không nhãn (không có ảnh hợp lệ mật nhỏ giọt từ tổ ong);
- bài 1 `explore_gas`: đám bọt khí ngoài biển, không phải suối hay hồ;
- bài 2 `tray_seeds`: cụm hạt bồ công anh to trên trời xanh, chỉ vài hạt rời (ảnh hạt bay tung đều có người thổi);
- bài 4 `q3_chocolate`: sô-cô-la xếp chồng trên tấm gỗ, cắt dọc còn thấy một phần cốc đen và bánh quy ở nền;
- bài 7 `explore_all_year`: khung dọc 0,85 lấy hoa dại mùa hè ở tiền cảnh, đỉnh núi còn băng mờ ở trên; ý "mùa hè và băng cùng khung" có nhưng băng nhỏ;
- bài 2 `explore_sky`: cánh đồng phẳng có một cây, không phải đồi;
- bài 3 `tray_drip`: đầu cột băng nhỏ giọt cận cảnh, không thấy mỏm đá; `explore_melt`: suối giữa hai bờ tuyết, không thấy núi; `q2` (hình câu ẩn): ao trời xanh, không xám;
- bài 5 `explore_salt_flat`: ảnh Joe Parks (CC BY 2.0), không phải NPS (ảnh NPS tìm được có biển chỉ dẫn, lối ván);
- bài 6 `explore_condense`: bò rừng bison, không phải ngựa (brief cho phép bò); có mặt đường ở nửa dưới.

**4. `images fetch`**

`node tools/content-cli/src/cli.ts images fetch content/images/discoverer/nuoc-doi-dang/<slug>.json` từng file, lượt cuối (24/11):

| Bài | Ảnh khác nhau | Lỗi | Dòng "lệch khung" |
| --- | --- | --- | --- |
| 1 `the-ran-long-va-khi` | 25 | 0 | 0 |
| 2 `khong-khi-o-quanh-ta` | 29 | 0 | 0 |
| 3 `bang-tan-nuoc-dong-bang` | 30 | 0 | 0 |
| 4 `nong-len-lanh-di` | 25 | 0 | 0 |
| 5 `nuoc-bay-hoi` | 25 | 0 | 0 |
| 6 `suong-may-va-giot-nuoc` | 27 | 0 | 0 |
| 7 `bang-o-hai-cuc-va-tren-nui-cao` | 25 | 0 | 0 |

- Lượt đầu bài 2 lỗi một ảnh: `q3.q3_pebble` (bản chép có crop riêng của `ho-hap/vi-sao-ta-phai-tho w1.w1_stone`, file gốc `Beach_pebble.jpg` 640×480 nên tải bản gốc, upload.wikimedia.org trả HTTP 429 ba lần). Đổi về `same_as` thẳng mục gốc (bản đã có trong cache; lệch khung ×1,67, dưới ngưỡng cảnh báo).
- **Cạnh dài sau xử lý: 0 ảnh dưới 600 px.** Ảnh dưới 700 px (đều là ảnh dùng lại của chủ đề khác, nguồn nhỏ): bài 1 `q2.q2_solid` 640×480, `q3.q3_sea` 548×685; bài 2 `q3.q3_pebble` 640×480; bài 3 `q3.q3_iceberg`, `vocab.ice` 639×640; bài 5 `tray.tray_cloudy` 684×684, `tray.tray_windy_sea` 685×685, `q3.q3_waterfall` 511×639; bài 6 `tray.tray_waterfall` 639×639, `q3.q3_cloud` 547×684, `q3.q3_snow` 546×683; bài 7 `q2.q2_iceberg`, `vocab.iceberg` 639×640, `q2.q2_waterfall` 639×639. Không ảnh nhỏ nào ở ô Học.
- Ảnh rộng 961–1280 px tải bản 960 px (vd `tray_rainbow`, `snowflake_card`, `tray_hot_spring`): bản sau cắt vẫn ≥ 719 px.
- Lượt đầu bài 1 in "Kiểm tay" cho `https://www.flickr.com/photos/32019135@N03/3375982065` (`dai-duong/song-va-thuy-trieu explore_wind`, nguồn Openverse/Flickr): người phát hành mở trang Flickr xác nhận CC BY 2.0.
- Đã xem tờ ảnh đã xử lý từng bài (mọi khoá, đúng crop app nhận). Sau khi xem đổi hai ảnh: `explore_melt` bài 3 (bản đầu `Melting snow - Norway.jpg` nhìn như tranh trắng đen, khó nhận ra) và `tray_seeds` bài 2 (bản đầu bồ công anh nằm ở góc, gần như toàn trời).

**5. Đề xuất sửa `.md` (content-editor; designer không sửa)**
1. Bài 4 `learn.explore.explore_boil` và `vocab.boil`: hình nay là nồi nước sôi giấy cắt (phiên chính 24/11), `alt` cũ "A hot spring bubbling hard" · "Suối nước nóng sủi bọt sùng sục" không còn đúng. Gợi ý: "Water boiling hard with big bubbles" · "Nước sôi sùng sục, bọt to". Brief đổi `[ảnh]` thành `[hình vẽ]`, bỏ dòng NPS Yellowstone.
2. Bài 4 `tray.tray_hot_spring`: brief "Dùng lại hình `explore_boil`" nay trỏ tới hình vẽ, mà kệ toàn ảnh chụp (một kệ một kiểu hình). Đã chọn ảnh chụp riêng `Geysers steam boiling Yellowstone.jpg` (PD); `alt` giữ được. Sửa brief thành `[ảnh]` suối nước nóng.
3. Bài 2 `reward.air_bubbles_card`: ảnh bọt khí trong băng hồ Bai-can (phiên chính 24/11). `alt` cũ "Silver bubbles on an underwater plant". Gợi ý: "Air bubbles trapped in clear lake ice" · "Bọt khí nằm trong lớp băng hồ"; sửa brief tương ứng. Thẻ `tag`, `fact` nếu nói về cây thuỷ sinh thì sửa luôn.
4. Bài 6 `learn.explore.explore_condense` (và `q3.q3_breath`, `vocab.mist` dùng lại): `alt` "A horse breathing out white mist…". Gợi ý: "A bison breathing out white mist on a cold morning" · "Con bò rừng thở ra làn trắng buổi sáng lạnh".
5. Bài 1 `tray.tray_honey` (và `q1.q1_honey`, `vocab.pour`, bài 3 `w3.w3_honey`): `alt` "Golden honey dripping from a honeycomb". Gợi ý: "Golden honey dripping into a jar" · "Mật ong vàng chảy xuống lọ".
6. Bài 2 `tray.tray_seeds` (và `q3.q3_seeds`, `vocab.breeze`): `alt` "Dandelion seeds blowing in the wind"; ảnh là cụm hạt sắp bay. Giữ được nếu biên tập thấy ổn; chặt hơn thì "Fluffy dandelion seeds ready to fly" · "Hạt bồ công anh sắp bay".

**6. Chưa chắc**
- Bài 3 `q3.q3_marble` dùng lại hình ghép `vocab.marble` của *Đá nào cũng hơn* (4:3) ở thẻ lựa chọn 4:5: lệch ×1,67, dưới ngưỡng cảnh báo 2,2 nhưng app cắt mất hai bên. Hình ghép không đặt crop được; muốn đẹp thì dùng ảnh khác.
- Ảnh dùng lại khác chủ đề nguồn Openverse/Flickr (vd `dai-duong/song-va-thuy-trieu explore_wind`, `tray_waterfall`) `images fetch` chỉ kiểm qua Openverse; người phát hành mở trang Flickr xác nhận (như SK-066).
- Hai đáp án đúng không giống nhau: đã soát bằng tờ ảnh từng bài, không thấy cặp trùng màu, nền; tester kiểm lại ở vòng 1.
- Hình giấy cắt chưa qua phiên chính (trừ hai mẫu). Chỗ dễ bị chê: dòng băng bài 7 (`q4_glacier`), góc bếp bài 4 (`explore_grown_up`), mạng nhện bài 6 (nan đều như hình học).
- Tester vòng 1 (chữ) góp ý 3 (hình câu hỏi và hình đáp án đúng cùng chủ thể: bài 6 q2, bài 7 q2, bài 2 q1): cả ba câu đều có thẻ hình ở mọi lựa chọn hay mọi thẻ từ, nên app **ẩn hình câu hỏi** (`image-slots.json`, Discoverer `hide_question_image_with_picture_choices`); bé không thấy hai ảnh cạnh nhau. Không đổi ảnh.
- **Đổi `air_bubbles_card` (bài 2), phiên chính 24/11:** bọt trong băng Bai-can phần lớn là khí mê-tan, nên thay bằng `Breaking Wave (20260886321).jpg` (U.S. Geological Survey, PD-USGS; Flickr ghi thêm CC BY 2.0), chụp dưới nước ở đảo san hô Kwajalein: sóng vỡ trên đầu tạo mây bọt khí trắng trong nước xanh, rạn san hô ở nửa dưới. Nguồn 1500×1125, sau cắt 1:1 là 960×960. `images fetch` `khong-khi-o-quanh-ta.json`: 0 lỗi, 0 lệch khung. Đề xuất `alt` ở mục 5 ý 3 thay bằng: "White air bubbles under a breaking wave" · "Bọt khí trắng dưới con sóng vỡ".

## Tester vòng 2 (ảnh, clip)

*(tester, 24/11/2026; chỉ phần ảnh trong gói và clip VI. Không sửa `content/`, `design/`, không chạy simulator (ios-dev giữ iPhone 16), không commit.)*

Script ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk067-tester2/`: `pack.py` (asset · alt · credit · audio), `shape2.py` (so khuôn audio với `dai-duong`), `imgdump.py` + `rows.json` (bảng 285 chỗ dùng ảnh, cỡ, credit, alt), `mix.py` (trộn kiểu hình, ảnh dùng ở hai câu), `mc2.py` (lựa chọn từng câu), `montall.py` → `all-1..5.png` (xem 172 ảnh khác nhau), `mont.py` → `explore-all.png`, `reward-all.png`, `zoom1..6.png` (xem gần), `lic.py` + `lic2.py` (Commons API), `tts67.py` (lọc clip VI). Gói đọc: `content/.build/pack/topics/34e5a4cd-bb21-403e-8de1-02d784cfc8c4/d2c41eb943f7/pack.json`.

### Đã chạy đạt

| Kiểm | Lệnh · cách làm | Kết quả |
| --- | --- | --- |
| Nút `image` đủ `asset` · `credit` · `alt` EN/VI | `python3 -I pack.py` | **285 chỗ dùng · 172 asset khác nhau** (39·42·45·40·40·40·39 theo bài, khớp mục 1 ghi chú designer). 0 thiếu `asset`, 0 asset không có file trong gói, 0 thiếu `alt.en`/`alt.vi`, 0 thiếu `credit`. 0 `alt` rỗng, 0 `alt` có chữ số |
| Audio EN/VI đủ, đúng khuôn SK-066 | `python3 -I shape2.py` (so từng nhóm đường dẫn với `dai-duong`) | **937 chuỗi có `audio` EN+VI**, 0 chuỗi thiếu file, 0 clip sai `lang`. Nhóm *không* có audio đúng bằng nhóm của `dai-duong`: 11 nhóm `image/alt` (278 chuỗi) và `topic/misconceptions[].statement`/`.correction` (14). Khác `dai-duong` chỉ ở tên nhóm kệ (`tray_melt_group`… thay `tray_coral_group`…), không phải thiếu |
| Luật ảnh E1 — cạnh dài ≥ 600 px | `imgdump.py` (đọc `width`/`height` trong `catalog/v1/manifest.json`, tức ảnh **sau** cắt) | **Cạnh dài nhỏ nhất 639 px → 0 ảnh dưới 600 px.** Đạt |
| Cạnh **ngắn** < 600 px (yêu cầu vòng 2) | `imgdump.py` | 36/285 chỗ. **29 chỗ là khung lựa chọn 5:2** (1024×410, 1024×409 — đúng khung Discoverer `choice_3`), 4 chỗ khung 4:5 (0,8), 3 chỗ còn lại là ảnh nguồn nhỏ: `q2.q2_solid`/`q3.q3_pebble` 640×480, `q2.q2_hard` 704×498, và `q1.q1_ice` 794×317 (xem Góp ý 1). Danh sách đầy đủ in ở đầu `imgdump.py` |
| Luật ảnh E3 — một ảnh ≤ 3 chỗ trong một bài | `imgdump.py` (đếm theo `sha256` **và** theo `source_url`, tức gộp cả bản chép có crop riêng) | **0 vi phạm** theo cả hai cách đếm. Khớp mục 1 ghi chú designer |
| Luật ảnh E4 — hai đáp án đúng không trông giống nhau | `mc2.py` liệt kê 7 câu `multi_choice` + 7 câu `single_choice`, mở ảnh từng cặp đúng (`all-1..5.png`, `zoom5.png`) | **0 cặp trùng màu · nền · bố cục.** Cặp gần nhất là L1 `q3` (`q3_sand` đụn cát vàng nhạt, `q3_pebbles` sỏi nhiều màu, `q3_ice` khối băng trên cát đen) — mở ảnh thấy khác rõ. L5 `q3` (hố nước nứt nẻ · đồng muối trắng · đá rong biển) và L2 `q3` (diều · hạt bồ công anh) cũng khác rõ |
| Luật ảnh E5 — cặp so sánh cùng cảnh | `mc2.py` + xem ảnh 6 câu `order_sequence` | **6/6 câu dùng chuỗi khung giấy cắt cùng cảnh** (vỏ ốc L2, tảng đá L3, nhiệt kế·cảnh L4, hồ muối L5, mạng nhện L6, vịnh L7). Không có cặp trước/sau bằng ảnh chụp hai cảnh khác nhau |
| Giấy phép · credit (mở trang gốc) | `lic.py`, `lic2.py` (Commons API `extmetadata`) + `curl` 4 trang Flickr | **18 trang gốc đã mở, 18/18 khớp credit trong gói** (yêu cầu ≥ 8): Breaking Wave (PD, USGS), Oceanbubblecloud (CC BY 2.0, Duncan Rawlinson), Real snowflake (CC BY 4.0, Alexey Kljatov), Pangetkon Shan Hills (CC BY 4.0, Vyacheslav Argenberg), Badwater Basin (CC BY 2.0, Joe Parks), Bison breath (PD, Yellowstone NP), La Perouse Glacier (CC0, Forest Service Alaska Region USDA), Peričnik waterfall (CC BY 4.0, Dreamy Pixel), 川越 水 (CC BY 2.0, ume-y), Icebergs Southern Ocean (PD, Lt. Elizabeth Crapo NOAA Corps), Gentoo Penguins (CC BY 2.0, owamux), Himalayas Cholatse (CC BY 4.0, Argenberg), Rice Field in Vietnam (CC BY 3.0, Gonzo Gooner), River and tourists boats (CC0, Quangpraha); Flickr: Qui Nhon Beach, Do These Look Like Ice Cubes?, Snow Gums, Halite in storm wave splash pool — cả bốn trả `creativecommons.org/licenses/by/2.0` |
| Giấy phép toàn bộ 172 asset | `rows.json` | CC BY 2.0 (88 chỗ) · CC0 1.0 (60) · Public domain (45) · Science Kids (38) · CC BY 3.0 (30) · CC BY 4.0 (15) · CC BY 2.5 (9). **0 BY-SA, 0 NC, 0 ND, 0 Pinterest, 0 rawpixel.** Nguồn: Wikimedia Commons 220, Science Kids 38, Openverse/Flickr 19, Openverse/StockSnap 7, composed 1 |
| Không bản đồ, quả địa cầu, ảnh vệ tinh thấy Đông Nam Á | xem 172 ảnh (`all-1..5.png`) + grep `map\|satellite\|globe\|bản đồ\|vệ tinh` trong `title` và `alt` | **0 ảnh.** Chỉ 1 ảnh chụp *từ máy bay* (`La Perouse Glacier`, A-lát-xca, dùng ở `explore_glacier` · `q2_glacier` · `glacier`) — ảnh chụp nghiêng, không phải bản đồ hay ảnh vệ tinh, không thấy Đông Nam Á |
| Không chữ, số, nhãn hiệu, logo, watermark | xem 172 ảnh | **0 ảnh.** Chai thuỷ tinh ở L2 `q6` không nhãn; cốc nước đá L4 `q3_ice`, L6 `q2_condense` không nhãn hiệu; nhiệt kế giấy cắt không vạch, không số |
| Giấy cắt: 0 `stroke`, `<text>`, gradient, marker | `grep -l` trên `design/illustrations/nuoc-doi-dang/svg/*.svg` | 37 file: **0 `stroke` · 0 `<text>` · 0 gradient · 0 `<marker>`**. 37/37 file có `<filter>` nhưng chỉ là bóng giấy (`feDropShadow`, id `paperCut`/`paperE`/`paperFlat`/`paperLift`/`paperDeep`) — đúng style E |
| Đếm SVG ↔ JPEG | so tên file | **34 SVG ↔ 34 JPEG, khớp 1:1**, 0 lệch tên. Ba file còn lại là mẫu `mau.nhiet-ke`, `mau.nhiet-ke-43`, `mau.tang-bang-troi` (chỉ SVG). Trong gói có 38 chỗ dùng hình vẽ / 35 hình vẽ khác nhau = 34 của chủ đề + 1 mượn (`w3` *Trái Đất cắt đôi*) |
| Vòng 1 góp ý 3: ba câu hình câu hỏi và đáp án đúng cùng chủ thể (`06:392`, `07:379`, `02:364`) | đọc `tools/content-cli/image-slots.json` (`discoverer.hide_question_image_with_picture_choices: true`) + `mc2.py` kiểm từng câu | **Không phải lỗi, đúng như designer trả lời.** Cả ba câu có hình ở *mọi* thẻ: L6 `q2` `fill_blank_bank` 3 thẻ đều có hình; L7 `q2` 3 thẻ đều có hình; L2 `q1` `single_choice` 3 lựa chọn đều có hình → app ẩn hình câu hỏi. Chỉ 15 câu `true_false` là còn hiện hình câu hỏi (xem Nên sửa 8) |
| Lọc clip VI | `python3 -I tts67.py` trên `tts-sk067d.log` | 45 clip máy đánh dấu → **29 clip sai từ khoá khoa học hoặc từ vựng** + 1 clip "ngắt quá 0,8 s"; đã chép **30 clip** kèm `00-danh-sach.txt` vào `…/sk067-tester2/nghe-thu/`. 16 clip còn lại chỉ là cách viết (`li ti` → "ly ti"), tên riêng máy tự chuẩn hoá (`Grin-len` → "greenland", `Hi-ma-lay-a` → "himalaya", `Ca-na-đa` → "canada") hoặc thanh điệu nhẹ (`cầu vồng` → "cầu vòng", `Na` → "nà", `nhé` → "nha") — ghi ở cuối `00-danh-sach.txt` |

### Lỗi chặn

**1. Thẻ thưởng bài 2 `air_bubbles_card` không thấy bọt khí: ảnh là một rạn san hô** — `content/discoverer/nuoc-doi-dang/02-khong-khi-o-quanh-ta.md:667–669`, `content/images/discoverer/nuoc-doi-dang/khong-khi-o-quanh-ta.json:419–433`, asset `assets/…` (`Breaking Wave (20260886321).jpg`, 960×960 sau cắt).

- Tái hiện: `python3 -I mont.py 'reward' reward-all.png` → ô thứ hai; hoặc mở thẳng ảnh đã cắt trong gói. Đối chiếu bản gốc 1500×1125 tải từ Commons (`…/sk067-tester2/dl/bw2.jpg`).
- Mong đợi: brief `02:667` "Mây bọt khí trắng dưới một con sóng vỡ… Thẻ vuông: **mây bọt ở nửa trên**"; `alt` "White air bubbles under a breaking wave" · "Bọt khí trắng dưới con sóng vỡ"; tên thẻ "Air bubbles · Bọt khí"; ghi chú `_topic.md:448` "ảnh bọt khí trắng dưới con sóng vỡ".
- Thực tế: nửa dưới khung (khoảng 45 % diện tích, nét nhất, tương phản nhất) là **rạn san hô cành**; nửa trên là một dải nước trắng đục mờ, không thấy bọt khí riêng lẻ nào. Bản gốc cũng vậy — không phải do cắt. Bé 7–9 tuổi mở thẻ "Bọt khí" sẽ thấy san hô, và chủ đề #8 *Đại dương* vừa dạy rạn san hô nên càng dễ lẫn. `alt` mô tả thứ không nhìn thấy được, VoiceOver đọc sai nội dung ảnh.
- Đề nghị: đổi ảnh thẻ (ví dụ ảnh bọt khí sủi trong nước trong, hoặc bọt từ đáy suối) rồi sửa `alt` cho khớp; nếu buộc giữ ảnh này thì đổi tên thẻ và `alt` thành "sóng vỡ trên rạn" — nhưng như vậy lệch ý bài 2.

### Nên sửa

**1. `alt` "green hills" · "những ngọn đồi xanh" cho một cánh đồng phẳng — 5 chỗ** — `02-khong-khi-o-quanh-ta.md:179–180` (ô Học `explore_sky`), `:396+` (`q1_air`), vocab `air`; `03-bang-tan-nuoc-dong-bang.md:79–80` (`w1_air`); `06-suong-may-va-giot-nuoc.md:81` (`w2`).

- Tái hiện: `zoom1.png` ô 1, hoặc mở asset của `L2 explore.explore_sky`.
- Mong đợi: brief `02:178` "trên những ngọn đồi cỏ xanh"; `alt` tả đúng ảnh.
- Thực tế: ảnh `Pangetkon, Shan Hills, Myanmar` là **cánh đồng cỏ phẳng tuyệt đối với một cái cây**, không có đồi nào trong khung. Designer đã ghi "lệch brief" ở mục 3 ghi chú đợt 2 nhưng **không** đề xuất sửa `alt` ở mục 5. `alt` sai ở cả 5 chỗ, VoiceOver đọc sai.
- Đề nghị: "A clear sky over a green field" · "Bầu trời trong trên cánh đồng xanh".

**2. Ảnh chim cánh cụt có ba du khách trong khung, và `alt` "vùng đất phủ băng" trong khi mặt đất là sỏi trần — 5 chỗ** — `03-bang-tan-nuoc-dong-bang.md:186–188` (ô Học `explore_poles`), `:389–390` (hình câu `q1`); `07-bang-o-hai-cuc-va-tren-nui-cao.md:140–141` (ô Học `explore_frozen`), `:284–285` (`tray_penguins`), vocab `pole`. Ảnh `Gentoo Penguins of Danco Island` (mượn từ `be-mat-trai-dat/cac-chau-luc-va-dai-duong tray_antarctica`).

- Tái hiện: `zoom1.png` ô 2; phóng to góc trên phải (`pengzoom.png`, lệnh `magick <asset> -crop 50%x40%+359+0 +repage -resize 1200x`).
- Mong đợi: luật ảnh mục E 6 (SK-066 tester vòng 2 lỗi 3) không để người tí hon đi giữa cảnh; `alt` khớp ảnh; câu chính `03:184` "Bắc Cực và Nam Cực phủ đầy băng".
- Thực tế: ở sườn dốc phía trên thấy rõ **ba người mặc áo khoác đỏ và đen, một người ngồi cầm máy ảnh, một ba lô xanh** đứng lẫn trong đàn chim. Mặt đất trong khung là **bãi sỏi trần**, băng chỉ còn ở núi xa; `alt` "Penguins on icy land" · "Chim cánh cụt trên vùng đất phủ băng" không khớp, mà đây lại là ô Học minh hoạ câu "hai cực phủ đầy băng".
- Lưu ý: ảnh mượn từ chủ đề đã soạn, nên sửa thì sửa cả chỗ gốc (câu hỏi của PM).

**3. Ảnh "cánh diều" lấy một bạn nhỏ làm chủ thể chính giữa khung — 2 chỗ** — `02-khong-khi-o-quanh-ta.md:323–324` (`tray_kite`), `:480–481` (`q3_kite`, **đáp án đúng** của câu q3). Ảnh mượn từ `ho-hap/vi-sao-ta-phai-tho`.

- Tái hiện: `zoom6.png` ô 1.
- Mong đợi: chính sách hình "không người là chủ thể".
- Thực tế: bạn nhỏ đứng chính giữa, chiếm khoảng một phần ba chiều cao khung (chụp từ sau lưng, không thấy mặt), con diều ở mép trên; còn một bạn nhỏ nữa ở xa. `alt` "A bird-shaped kite in the sky" không nhắc người. Brief `02:323` tự ghi "child flying kite field back view" nên đây là lệch chính sách có từ bài *Hô hấp*, không phải designer tự ý — **PM chốt** giữ hay đổi; đổi thì đổi cả `ho-hap`.

**4. L3 q3 trộn kiểu hình: một thẻ là hình cắt nền studio giữa bốn ảnh chụp thiên nhiên** — `03-bang-tan-nuoc-dong-bang.md:501–508` (`q3_marble`, nguồn `composed`).

- Tái hiện: `python3 -I mix.py` → dòng duy nhất `L3 q3 (multi_choice): kiểu lựa chọn trộn ['ANH', 'GHEP']`; xem `zoom6.png` ô 3.
- Mong đợi: mục E "Một câu quiz, một kệ Chơi chỉ một kiểu hình".
- Thực tế: `q3_iceberg`, `q3_snow`, `q3_shell` và hình câu hỏi là ảnh chụp ngoài trời; `q3_marble` là khối đá trắng **cắt rời trên nền trắng xám có bóng đổ** (hình ghép mượn `vocab.marble` của *Đá nào cũng hơn*). Nổi bật hẳn so với ba thẻ kia; bé có thể loại trừ bằng kiểu ảnh. Designer đã tự nêu ở mục 6 "Chưa chắc" (vì lệch khung ×1,67), nhưng vấn đề lớn hơn là kiểu hình.

**5. Kệ Chơi bài 6 có một ảnh đen trắng giữa bảy ảnh màu** — `06-suong-may-va-giot-nuoc.md:332–338` (`tray_peak_cloud`, mượn `da-va-dat/vo-trai-dat tray_clouds`).

- Tái hiện: `magick <asset> -resize 100x100! -colorspace sRGB -separate -evaluate-sequence max/min -format "%[fx:mean]"` → chênh lệch kênh màu **0,029**; các món khác cùng kệ: `tray_dew_grass` 0,324 · `tray_sea_fog` 0,436 · `tray_white_cloud` 0,318 · `tray_waterfall` 0,200. Xem `zoom2.png` ô 6.
- Mong đợi: "một kệ một kiểu hình" (chính designer đã đổi `explore_melt` bài 3 vì bản đầu "nhìn như tranh trắng đen").
- Thực tế: ảnh gần như đơn sắc hoàn toàn, lạc hẳn trên kệ màu.

**6. Thẻ thưởng bài 4 `frozen_waterfall_card`: thác vẫn đang chảy, `alt` nói đã đóng băng** — `04-nong-len-lanh-di.md:664, 670–671`; `_topic.md:450`.

- Tái hiện: `reward-all.png` ô 4, `zoom6.png` ô 2.
- Mong đợi: tên thẻ "Frozen waterfall · Thác nước đóng băng", `alt` "A waterfall frozen into ice" · "Thác nước đóng băng".
- Thực tế: ảnh `Peričnik waterfall 2016` có **một cột nước đang rơi rõ ràng ở giữa khung**, băng chỉ bám thành rèm hai bên vách. Bé thấy nước chảy mà thẻ nói "đóng băng" — ngược với ý bài 4. (`fact` của thẻ ở `_topic.md:450` "Phía sau lớp băng, có khi nước vẫn chảy róc rách" lại hợp ảnh, nên có thể chỉ cần đổi `alt` + tên thẻ thành "Thác phủ băng" · "An icy waterfall".)

**7. Thẻ `q4_noon` bài 6 nền xám, brief ghi "trời xanh sáng"** — `06-suong-may-va-giot-nuoc.md:518` và danh sách `:668`.

- Tái hiện: `zoom2.png` ô 3 (ba thẻ cạnh nhau: dawn hồng · morning vàng · noon **xám**).
- Mong đợi: brief "Mặt Trời tròn vàng hoè ở cao gần mép trên, **trời xanh sáng**; mạng nhện khô".
- Thực tế: nền thẻ buổi trưa là xám trung tính. Trời xám đọc ra "trời nhiều mây", làm yếu lời giải thích `06:509` "Nắng sưởi ấm mạng nhện, sương bay hơi dần". Ba thẻ kia đúng brief (dawn đầy giọt, morning vài giọt, noon khô — đã kiểm).

**8. Một ảnh hiện hai lần trong cùng một bài quiz (lựa chọn của câu này + hình câu `true_false` của câu khác)** — hai chỗ:

- `01-the-ran-long-va-khi.md` `q3.q3_sand` (đáp án đúng câu q3) và hình câu `q6` cùng là `Sand Avalanche and Ripples`; cả hai đều **hiện** (q6 là `true_false`, không có thẻ hình nên app không ẩn hình câu hỏi).
- `06-suong-may-va-giot-nuoc.md` `q2.q2_condense` (thẻ từ câu q2) và hình câu `q6` cùng là `川越 水` (cốc nước lạnh đọng giọt) — biên tập đã ghi ở `06:672`.
- Tái hiện: `python3 -I mix.py` mục "cùng asset dùng ở HAI câu quiz khác nhau trong cùng bài".
- Mong đợi: tiêu chí designer "không ảnh vừa là lựa chọn câu này vừa là thẻ câu khác" — đúng chữ thì không vi phạm (hình câu hỏi không phải "thẻ"), nhưng tinh thần luật E3 là bé không gặp lại cùng một ảnh trong một lượt quiz.
- (Hai chỗ còn lại — L1 `q1`+`q3`, L4 `q1`+`q3` — đều là hình câu hỏi bị ẩn, không ảnh hưởng.)

**9. `alt` "Heavy rain falling" · "Mưa to đang rơi" cho ảnh mà chủ thể là một căn nhà gỗ — 4 chỗ** — `04-nong-len-lanh-di.md` `q2_rain`; `05-nuoc-bay-hoi.md` `tray_rain`, `q3_rain`; `07-bang-o-hai-cuc-va-tren-nui-cao.md` `q3_rain`. Ảnh `Heavy rain in Kõrvemaa, Estonia (Fall 2024)`.

- Tái hiện: `all-3.png` ô "L4 q2_rain", `all-4.png` ô "L5 q3_rain".
- Thực tế: khung gần như kín bởi một **căn nhà gỗ** (có ống khói); mưa chỉ là vệt mảnh khó thấy ở cỡ thẻ lựa chọn. Ở L5 `q3` và L7 `q3` đây là **đáp án sai** cần bé nhận ra ngay là "mưa" — bé sẽ đọc ra "cái nhà".

### Góp ý

1. **`q1_ice` bài 1 nhỏ hơn hai lựa chọn cùng câu và chủ thể chạm cả bốn mép** — `01-the-ran-long-va-khi.md:398`: 794×317 so với `q1_log` và `q1_honey` 1024×410 (ảnh mượn `be-mat-trai-dat/nui-lua`, đã có crop 5:2 riêng). Cận cảnh đến mức khó đọc ra "nước đá trong cốc"; TEMPLATE luật khung 5 "chủ thể không chạm mép ở mọi khung". Cùng ảnh gốc còn ở `q3_ice` bài 4 (819×1024, đọc được) và hai hình câu hỏi bị ẩn (L6 `q2`, L7 `q1`).
2. **Ảnh StockSnap chỉ tải bản `img-thumbs/960w`** nên sau cắt vuông chỉ còn ~639 px, lại dùng nhiều chỗ: `Iceberg Ocean` 639×640 ở **4 chỗ** (L3 `q3_iceberg`, vocab `ice`, L7 `q2_iceberg`, vocab `iceberg`), `Waterfall Forest` 639×639 / 511×639 ở **3 chỗ** (L5 `q3_waterfall`, L6 `tray_waterfall`, L7 `q2_waterfall`). Đạt luật E1 nhưng ngược luật E2 ("không dùng một ảnh nhỏ cho nhiều chỗ"). Việc cho `dev` (như mục "Dev sửa sau vòng 2" của SK-066): `file_url` StockSnap nên lấy bản gốc thay vì thumbnail 960w. Cả ba chủ đề `da-va-dat`, `dai-duong`, `he-mat-troi` đang dùng chung mục này.
3. **Một ảnh ruộng lúa gió thổi dùng 10 chỗ trong chủ đề** (`WIND SWEPT PADDIES, SATYAVEDU AP`, 1024×768): L1 `tray_wind`·`q2_gas`·vocab `gas`, L2 `tray_rice_wind`·`q2_invisible`·vocab `invisible`, L4 `tray_rice`·`q2_wind`, L5 `tray_windy_field`·hình câu `q3`. Không bài nào quá 3 chỗ nên đạt luật, nhưng ảnh một cánh đồng lúa làm hình cho **hai từ vựng khác nhau** ("gas" và "invisible") thì khó đọc ra nghĩa. Kế đó: đụn cát 8 chỗ, `Rock Creek` 8 chỗ, `Oceanbubblecloud` 7 chỗ.
4. **Hai ô Học của hai bài khác nhau dùng chung một ảnh và chung luôn `alt`**: `05-nuoc-bay-hoi.md` `explore_evaporate` và `06-suong-may-va-giot-nuoc.md` `explore_into_air` đều là `Single dandelion seed…` (vũng nước trên lối đất), `alt` giống hệt từng chữ. Bé học bài 6 gặp lại đúng ô của bài 5.
5. **`explore_all_year` bài 7 (và `tray_summer_peaks`)**: ảnh gần như toàn hoa dại, đỉnh núi bị xoá mờ, băng gần như không thấy ở cỡ ô Học; `alt` "Green summer meadow below icy peaks" hứa nhiều hơn ảnh cho. Designer đã tự ghi "băng nhỏ" ở mục 3.
6. **`explore_soil` và hình câu `q5` bài 2 lấy bàn tay người làm chủ thể** (`Garden soil in a hand`, 2 chỗ). `alt` trung thực ("Garden soil in a hand" · "Nắm đất vườn trong lòng bàn tay") nên không phải lỗi `alt`, nhưng bàn tay chiếm gần nửa khung.
7. **`q3_river` bài 6 có đoàn thuyền chở khách** (`River and tourists boats, northern Vietnam`): phóng to thấy ít nhất 3–4 thuyền có người đội nón; `alt` "A river with a small boat". Người rất nhỏ, bài 6 không có ô an toàn nên chưa phạm luật E6, nhưng nên biết.
8. **`explore_solid` · `q3_pebbles` là ảnh texture lặp của Poly Haven** (`Ganges river pebbles diff 16k`, CC0, không phải AI): đẹp nhưng là mặt phẳng không có chiều sâu cảnh, nhìn như hoa văn hơn là bãi cuội thật.
9. **Hai thẻ `q5_same` và `q5_amounts` bài 5 rất giống nhau ở cỡ thẻ 5:2** (hai cái đĩa giống hệt, chỉ khác mực nước). Đó là chủ ý của câu thí nghiệm công bằng, nhưng ở cỡ thẻ thật mức nước chênh hơi ít; nếu test máy thấy bé hay chọn nhầm thì tăng chênh lệch.
10. **Ghi chú designer đợt 2 đã cũ ở một chỗ**: "Ba file mẫu `mau.*.jpg` vẫn còn" — `content/images/own/nuoc-doi-dang/` hiện chỉ có đúng 34 file tên thật, không còn `mau.*.jpg` (3 file `mau.*.svg` vẫn ở `design/illustrations/nuoc-doi-dang/svg/`, đúng).
11. **Clip VI**: `…/sk067-tester2/nghe-thu/` có **30 clip** cho Duy nghe, kèm `00-danh-sach.txt`. Nhóm theo lỗi máy nghe: `sương` → "xương" (3), `đọng` → "động" (8), `dung nham` → "dùng nham" (3), `nguội` → "ngủ/ngụy" (2), `sưởi` → "sửa/sửi" (3), `cuội` → "cụi/cùi" (9), `cát` → "các" (2), `gặp` → "gập" (1), `ngoi lên` → "ngôi lên" (1), `Uy-u-ni` → "ui uli" (1), `A-lát-xca`+`An-pơ` → "alak exia anpur" (1), clip một từ `mây` một lượt máy nghe ra rỗng (1), và 1 clip bị báo "ngắt quá 0,8 s" (`Đá rất nóng thì tan chảy…`). Nặng nhất là **"sương" → "xương"** và **"đọng" → "động"** vì cả hai là từ khoá bài 6 (`dew`, ngưng tụ) và xuất hiện trong lời giải thích quiz.

### Còn lại cho vòng sau

- Chạy thử trên máy (hình trong app, thứ tự thẻ, màn Nguồn hình) — **chưa kiểm**, luật một máy, ios-dev đang dùng iPhone 16.
- `[CẦN KIỂM]` còn 41 dòng (vòng 1 đã lập bảng; 19 dòng chưa đối chiếu được do USGS trả 405 và `scijinks.gov` hỏng DNS) — cần mở bằng trình duyệt.

## Designer sửa vòng 2

24/11, designer. Sửa theo "Tester vòng 2 (ảnh, clip)" và chín việc phiên chính chốt. Chỉ sửa file chọn ảnh và hình vẽ của `nuoc-doi-dang`; ảnh đang mượn chủ đề khác thì thay bằng mục riêng trong `nuoc-doi-dang`, không đụng file chủ đề khác. Không sửa `.md`.

**File đã đổi:** 7 file `content/images/discoverer/nuoc-doi-dang/*.json` (chỉ các khoá dưới đây; đã so với bản trước, không khoá nào khác đổi); `content/images/own/nuoc-doi-dang/khong-khi-o-quanh-ta.reward.air_bubbles_card.jpg` (mới), `suong-may-va-giot-nuoc.q4.q4_noon.jpg` (vẽ lại); `design/illustrations/nuoc-doi-dang/render.mjs` (thêm `bubblesCard`, đổi màu trời `noon`), SVG tương ứng.

| # | Việc | Khoá đổi | Ảnh mới (giấy phép) | Câu tả cho `alt` (EN · VI) |
| --- | --- | --- | --- | --- |
| 1 | Lỗi chặn `air_bubbles_card` | bài 2 `reward.air_bubbles_card` | **giấy cắt** (Science Kids): chùm bọt khí tròn nhỏ ở đáy, to dần khi nổi lên trong nước gỉ đồng trong, vệt nắng mờ từ trên. Tìm ảnh chụp 24/11 không có ảnh đạt (bọt kèm cây, người, bình lặn, viên sủi có chữ) | "Round air bubbles rising through clear water" · "Bọt khí tròn nổi lên trong làn nước trong" |
| 2 | Ảnh chim cánh cụt có du khách | bài 3 `learn.explore.explore_poles`, `q1` (ẩn); bài 7 `tray.tray_penguins`, `vocab.pole` | `Three Adélie penguins.jpg` (CC BY 4.0, John Hardin) | "Three penguins standing on snowy sea ice" · "Ba chú chim cánh cụt đứng trên băng biển phủ tuyết" |
| 2 | | bài 7 `learn.explore.explore_frozen` | `Corp2458 - Flickr - NOAA Photo Library.jpg` (PD, Michael Van Woert, NOAA) | "A penguin walking on snowy sea ice that stretches far away" · "Chú chim cánh cụt đi trên mặt băng biển phủ tuyết trải dài tít tắp" |
| 3 | Diều có bạn nhỏ là chủ thể | bài 2 `tray.tray_kite`, `q3.q3_kite` | `Sky, Cloud and Kite (10359735263).jpg` (CC BY 2.0, Yoshikazu TAKADA) | "A long string of kites flying high in a cloudy sky" · "Một chuỗi diều dài bay cao trên trời nhiều mây" |
| 4 | Hình ghép nền studio | bài 3 `q3.q3_marble` | `Tennessee-marble-boulder-tn1.jpg` (CC BY 3.0, Brian Stansberry) | "A big pink and white marble rock in the grass" · "Một tảng đá cẩm thạch hồng trắng nằm giữa cỏ" |
| 5 | Ảnh đen trắng trên kệ | bài 6 `tray.tray_peak_cloud` | `Ergaki, Peak Ptitsa, Peak Zvezdny, Mountain ridge in clouds, Sayan Mountains, Siberia, Russia.jpg` (CC BY 4.0, Vyacheslav Argenberg) | "White clouds wrapping a rocky mountain top" · "Mây trắng quấn quanh đỉnh núi đá" |
| 6 | Thác còn nước chảy | bài 4 `reward.frozen_waterfall_card` | `Frozen Zapata Falls (40406618631).jpg` (PD, NPS Great Sand Dunes) | "A waterfall frozen into blue and white ice" · "Thác nước đóng băng thành những cột băng xanh trắng" |
| 7 | Nền xám thẻ trưa | bài 6 `q4.q4_noon` | giấy cắt vẽ lại: nền giấy sáng ngả vàng nhạt (ấm), Mặt Trời cao gần mép trên, mạng khô; phân biệt với `q4_morning` (vàng đậm, Mặt Trời giữa mép phải, vài giọt) | `alt` cũ giữ được ("A dry web under a high sun") |
| 8 | Ảnh lặp trong một lượt quiz, bài 1 | bài 1 `q6` | `Avalanche Slope on Dunes (46116909755).jpg` (PD, NPS Great Sand Dunes); `q3_sand` giữ ảnh cũ | "Dry sand sliding down a steep dune in streaks" · "Cát khô trượt thành vệt xuống sườn đồi cát dốc" |
| 8 | Ảnh lặp, bài 6 | bài 6 `q2.q2_condense` (và `vocab.condense` dùng lại) | `Cold water (1733066814).jpg` (CC BY 2.0, くーさん); hình câu `q6` giữ ảnh cũ `川越 水` | "A glass of ice water, misty and dotted with drops outside" · "Cốc nước đá mờ hơi lạnh, giọt nước đọng bên ngoài" |
| 9 | Mưa có nhà gỗ làm chủ thể | bài 4 `q2.q2_rain`; bài 5 `tray.tray_rain`, `q3.q3_rain`; bài 7 `q3.q3_rain` | `Dirty Raindrops (56193806).jpeg` (CC BY 3.0, Mediopathin, nhập từ 500px) | "Raindrops falling into a puddle, making rings" · "Giọt mưa rơi xuống vũng nước thành những vòng tròn" |

- Đã mở trang gốc từng ảnh mới (wikitext trang `File:`): giấy phép như bảng. Loại một ứng viên diều `Single Line Kite in Sky - DPLA…` vì trang ghi `NoC-US` (chỉ hết bản quyền ở Mỹ, không phải CC0/PD toàn cầu).
- `images fetch` từng file: **0 lỗi, 0 dòng lệch khung** cả 7 file. Cạnh dài sau cắt của mọi ảnh mới ≥ 720 px (`q3_marble` 576×720, các ảnh khác 851–1024). Không ảnh nào dùng quá ba chỗ một bài (đếm theo nguồn, gồm bản chép có crop).
- Một kệ một kiểu hình: bài 5 kệ, bài 6 kệ, bài 7 kệ vẫn toàn ảnh chụp; câu bài 3 q3 nay toàn ảnh chụp ngoài trời. Thẻ thưởng `air_bubbles_card` là hình vẽ (thẻ đứng riêng, phiên chính cho phép).
- Việc cho content-editor: sửa `alt` các khoá trên theo cột cuối (nhất là `air_bubbles_card`, `explore_poles`/`explore_frozen`/`tray_penguins`/`pole`, `tray_kite`/`q3_kite`, `q3_marble`, `tray_peak_cloud`, `frozen_waterfall_card`, `q6` bài 1, `q2_condense` và `condense` bài 6, bốn chỗ `rain`); brief của các khoá trước đây "Dùng lại hình … ở bài khác" nay là ảnh riêng, nên sửa brief cho khớp. Ghi chú đợt 2 mục 6 về `q3_marble` không còn đúng (đã thay).

### Designer sửa sau chạy thử (24/11)

Phiên chính chạy thử iPhone 16, yêu cầu thay hai hình bài 2. Chỉ sửa `content/images/discoverer/nuoc-doi-dang/khong-khi-o-quanh-ta.json` (khoá `q5`, `q6`; đã so với bản trước, không khoá khác đổi), thêm `content/images/own/nuoc-doi-dang/khong-khi-o-quanh-ta.q6.jpg` và hàm `bottle43` trong `design/illustrations/nuoc-doi-dang/render.mjs`. Không sửa file của `da-va-dat`.

| Khoá | Trước | Sau | Câu tả cho `alt` (EN · VI) |
| --- | --- | --- | --- |
| bài 2 `q5` | mượn `da-va-dat/dat-gom-nhung-gi vocab.soil` (bàn tay chiếm gần hết khung) | mục riêng `Dry Cracked Mud (4957b8b2-f52c-43b0-acc2-ead42cf6f03b).jpg` (PD, Andrew Cattoir, NPS Lake Mead), cắt 4:3, 1024×768 | "Dry, cracked soil seen up close" · "Đất khô nứt nẻ nhìn gần" |
| bài 2 `q6` (và bài 3 `w1` dùng lại, hình câu ẩn) | `The ocean through an empty glass bottle…` (nhãn "SALU…" ở giữa thân chai, không cắt bỏ được) | **giấy cắt**: chai thuỷ tinh trong suốt, rỗng, không nắp, không nhãn, đứng trên phiến đá ngoài trời, cỏ và đồi xa; 1024×768 | "An empty, clear glass bottle on a rock outdoors" · "Chiếc chai thuỷ tinh trong, rỗng, đứng trên tảng đá ngoài trời" |

`images fetch` `khong-khi-o-quanh-ta.json` và `bang-tan-nuoc-dong-bang.json`: 0 lỗi, 0 lệch khung. SVG mới: 0 `stroke`, gradient, `<text>`, `<marker>`. Câu q6 bài 2 là `true_false` (không thẻ hình) nên hình vẽ không trộn kiểu với thẻ nào. Brief `q5`, `q6` bài 2 và `w1` bài 3 nên sửa cho khớp (content-editor).

## Phiên chính: danh mục, đóng gói, test, chạy thử (24/11)

- **Ghi chép Oak** `docs/oak/introduction-to-states-of-matter-and-changing-states.md` viết trước khi giao biên tập. Trang Oak xác nhận thứ tự 16 lesson. Chỉ lesson 5, 6, 13 không bắt buộc; bài 7 app (lesson 5) vì vậy không bắt buộc nhưng **không** phải `extension`.
- **`ids`:** 140 id mới trong 8 file. `syllabus.json` khối #9 có `topic_id` `34e5a4cd-…` và 7 `lesson_id`, sửa bằng JSON (file đúng định dạng `json.dumps(indent=2)`). `git diff` chỉ nằm trong khối #8 (SK-066, chưa commit) và #9.
- **`validate content`:** 0 lỗi; "3 nhóm, 40 chủ đề, 317 bài; 124 bài có lesson_id".
- **Đóng gói** (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/pipeline/final067.sh`), lượt cuối 17:59:
  - `tts`: 803 clip VI tự kiểm, 45 clip máy còn đánh dấu.
  - `images fetch`: 0 lỗi; 30 dòng lệch khung đều thuộc chủ đề khác.
  - `build`: exit 0.
  - `check-pack`: **OK**, 2.394 ảnh, 0 lỗi.
- **Test** (ios-dev, một lần, iPhone 16 `3E0435D8…`, có hẹn giờ):
  - unit 445/445;
  - `testSK062RunThrough` xanh: "stop 9 … Mức 4, đã xong 0 trên 7 bài", #10–#14 "Sắp có".
- **Chạy thử bài 2 *Không khí ở quanh ta* trên iPhone 16, tới màn Thưởng:**
  - Bản đồ: #9 Level 4 · 0/7, có icon.
  - Khởi động 3/3, Học 6 thẻ, kệ 2 nhóm, Quiz 6/6.
  - Tổng kết: 3 ý chính đúng ảnh.
  - Thưởng: +90 sao, thẻ "Air bubbles" (giấy cắt).
  - Tab Thẻ: "Water and ice cards · Nước đổi dạng" 1/7, "5 more topics are coming soon".
  - Ảnh chụp: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk067-run/` (9 ảnh).
- **Sửa sau chạy thử:**
  - q5 bài 2: ảnh bàn tay cầm đất đổi sang đất khô nứt (NPS, PD).
  - q6 bài 2 và w1 bài 3: ảnh chai có nhãn chữ "SALU…" đổi sang chai giấy cắt.
  - Sửa `alt` và brief; `validate` 0 lỗi; đóng gói lại, `check-pack` OK.
  - Ô Học `explore_soil` bài 2 vẫn là ảnh bàn tay cầm đất. PM nhận: chủ thể là nắm đất, không phải người.
- **Câu bé nghe sửa:** phản hồi `q3_marble` bài 3 "white rock" đổi thành "hard rock", để khớp ảnh đá hồng trắng.

## Nghiệm thu PM (24/11, phiên chính theo chế độ auto)

**32/33 tiêu chí đạt.** Trạng thái `review`, chờ Duy review và commit.

- **Chưa đạt (không chặn đóng):** dev chưa thêm cảnh báo `image_small`, `image_reused` vào `content-cli` (mục K). Để làm ở ticket sau.
- **Bằng chứng:**
  - Tester vòng 1 (chữ): 0 lỗi chặn.
  - Tester vòng 2 (ảnh, clip): 1 lỗi chặn (thẻ bọt khí), đã sửa bằng giấy cắt và kiểm trên máy.
  - 9 mục nên sửa đã làm hết (designer sửa vòng 2, biên tập viên sửa `alt`).
  - ios-dev: các test đếm đã sửa (124 khay, 122 kho từ, 60 `lesson_id`, `[5,5,4,4,5,14,8,8,7]`, 7 dòng ghép `[2,3,4]`/`[3,4,5]`, 0 dòng yếu); khoá `collectible.set.water_states`.
  - App đã vẽ được `picture_bar_chart` ở Discoverer (Câu hỏi còn mở 4).
- **PM đã chốt trong lượt này:**
  1. Giữ "không độ C" ở kệ và ví dụ từ của bài 4.
  2. Nhiệt kế hai khung đặt cạnh nhau.
  3. Bỏ ảnh suối nước nóng Yellowstone (sôi khoảng 93 độ C), thay bằng giấy cắt nồi nước sôi.
  4. Thẻ bọt khí không dùng ảnh bọt quanh cây (khí cây thải) hay bọt trong băng hồ Bai-can (phần lớn mê-tan); dùng giấy cắt.
  5. Ảnh Shan, Myanmar và ba ảnh Việt Nam chụp mặt đất không phạm luật Đông Nam Á, vì luật chỉ cấm bản đồ và ảnh vệ tinh.
- **Còn cho Duy (không chặn):**
  1. Nghe 30 clip VI ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk067-tester2/nghe-thu/00-danh-sach.txt`. Nặng nhất: "sương" → "xương", "đọng" → "động" (bài 6).
  2. `[CẦN KIỂM]`: 33 dòng trong bảng tester vòng 1 có 8 khớp, 6 khớp một phần, 0 lệch, 19 chưa đối chiếu (usgs.gov chặn `curl`).
  3. Câu hỏi còn mở của ticket: có tách #9 thành nhiều bài hơn theo Oak không (PM đề xuất giữ 7 bài); có giữ hai mốc độ C và câu cầu nối băng tan bài 7 không.
  4. Ảnh StockSnap tải bản thu nhỏ 960 px, nên sau khi cắt vuông chỉ còn khoảng 639 px. Lỗi này ảnh hưởng cả #6–#8; tester vòng 2 góp ý 2 đề xuất dev sửa ở ticket sau.
  5. Commit: chưa commit. Thay đổi gồm SK-066 và SK-067.

