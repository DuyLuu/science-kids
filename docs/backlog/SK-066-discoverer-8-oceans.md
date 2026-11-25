# SK-066 · Soạn Discoverer #8 *Đại dương* (Oceans, 8 bài); kèm dọn nhỏ sau SK-065 và năm luật hình vào `TEMPLATE.md`

Trạng thái: done (Duy commit cceed3a, 24/11. Trước đó PM nghiệm thu 31/32 tiêu chí, xem "Nghiệm thu PM" cuối ticket. Còn mở không thuộc ticket: nghe clip VI, `[CẦN KIỂM]`, xem `docs/tasks.md` mục 5) · Ngày: 2026-11-23 (PM nghiệm thu 24/11) · Phụ trách: content-editor (`_topic.md`, 8 bài, F1–F3, G) · designer (ảnh, hình giấy cắt) · phiên chính (danh mục, chạy lệnh `content-cli`, chạy thử) · ios-dev (test đếm, khoá bộ thẻ mới) · Tester: tester
Nguồn:
- Duy 22/11: "làm đi, ko cần confirm thêm". Duy 23/11 commit SK-065 (`edcae64`) và chọn "Commit, làm #8". Chế độ auto: câu còn mở PM chốt theo khuyến nghị, ghi ở "Quyết định đã ghi".
- `content/syllabus.json` key `new-oceans` (#8, 8 bài, `earth_sky`, `level: 2` tạm, `source.kind: new`). Tên 8 bài trong danh mục đã là tên sau bản rà (SK-062 đã sửa), không phải đổi.
- [Bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md): mục 1 (G1–G5), mục 4 phần #8 (thay bài 1, 7, 8), mục 7 (danh sách chốt), mục 8 (nguyên tắc kế thừa; 8.1 "#8/4, #8/5 đào sâu"; 8.2 câu 3 "đại dương: #1/2 kể tên, #8/1 nói đáy biển"; 8.4 G5 "biển lấy ví dụ khắp các châu lục"; 8.5).
- `syllabus.md` mục 3, 4; `syllabus-progression.md` mục 3, 6, 7.
- Explorer đã dạy (mức thấy): `content/explorer/nui-song-va-bien/` (#9, nhất là bài 1 *Đất liền và biển*, bài 5 *Bãi biển, đảo và vịnh*); `content/explorer/noi-song-tren-trai-dat/05-bien-va-dai-duong.md` (#4 bài 5); `content/explorer/goi-ten-va-nhom-dong-vat/08-oc-bach-tuoc-va-con-vat-bien.md` (#1 bài 8); `content/explorer/chuoi-thuc-an/` (#3).
- Discoverer đã dạy: *Bề mặt Trái Đất* bài 1 *Đất và nước trên Trái Đất* (nước phủ phần lớn bề mặt), bài 2 *Các châu lục và đại dương* (đại dương là vùng nước mặn rất rộng, năm đại dương), bài 4 *Núi lửa*, bài 5 *Động đất và sóng thần*; *Hô hấp* bài 1, 4 (cá voi thở bằng phổi, cá thở bằng mang); *Đá và đất* bài 6 (sóng bào mòn bờ), bài 13 (vỏ dưới đáy biển mỏng hơn, từ `ocean_floor`); *Hệ Mặt Trời* bài 4 (Mặt Trăng đi quanh Trái Đất; thuỷ triều để dành cho #8 bài 3).
- Khuôn: [SK-065](SK-065-discoverer-7-solar-system.md) (mục A–J; Quyết định 1–3 nét giấy cắt; "Nghiệm thu PM" mục 3 dọn nhỏ, mục 4 Quyết định PM 1–2; "Sửa sau chạy thử iPhone 16" về khung ảnh); [SK-058](SK-058-explorer-9-mountains-rivers-seas.md) (luật pháp lý tên biển, đảo).
- `content/TEMPLATE.md`; `content/rules.json` (`discoverer.authoring`); chính sách hình (ảnh thật CC0, PD, CC BY; không AI tạo sinh, không Pinterest; mọi câu, mọi lựa chọn có hình; hình không có chữ).

## Mục tiêu

Bé Discoverer 7–9 tuổi biết đáy biển có hình dạng gì, vì sao nước biển mặn, sóng và thuỷ triều từ đâu ra, san hô là con vật xây rạn, biển sâu tối và có con vật tự phát sáng, cá voi và rùa biển đi xa thế nào, sinh vật vùng triều sống ra sao khi nước lên xuống, và sinh vật phù du tí hon nuôi cả đại dương. Tám bài chơi trọn được trong app, có hình, có tiếng EN và VI; #8 trên bản đồ hết "Sắp có".

## Phạm vi / Ngoài phạm vi

### A. Chủ đề: thư mục, danh mục, khung

| Mục | Giá trị |
| --- | --- |
| Topic key | `new-oceans` (không đổi key, số, `strand`, `source`) |
| Thư mục | `content/discoverer/dai-duong/` |
| File chọn ảnh | `content/images/discoverer/dai-duong/<slug bài>.json`; hình tự vẽ ở `content/images/own/dai-duong/`; script vẽ ở `design/illustrations/dai-duong/` |
| Icon | `Topic-new-oceans` đã có (SK-062, đuôi cá voi sửa lượt 2 ngày 22/11), không vẽ lại |
| Bộ thẻ thưởng | Bộ mới `set: ocean`, "Ocean cards" · "Thẻ đại dương" (Quyết định 6) |
| Bản đồ | Chặng 2 của Discoverer (SK-064: 5 · 5 · 4), không đổi |

| `order` | File | Tên EN · VI (khớp từng chữ danh mục) | `stage` gợi ý |
| --- | --- | --- | --- |
| 1 | `01-day-bien-co-gi.md` | The ocean floor · Đáy biển có gì: thềm, vực sâu, núi ngầm | `opener` |
| 2 | `02-vi-sao-nuoc-bien-man.md` | Why is the sea salty? · Vì sao nước biển mặn? | `core` |
| 3 | `03-song-va-thuy-trieu.md` | Waves and tides · Sóng và thuỷ triều | `core` |
| 4 | `04-ran-san-ho.md` | Coral reefs · Rạn san hô | `core` |
| 5 | `05-bien-sau-toi-tam.md` | The dark deep sea · Biển sâu tối tăm và những con vật lạ | `core` |
| 6 | `06-ca-voi-va-rua-bien-di-xa.md` | Whales and turtles travel far · Cá voi và rùa biển đi xa | `core` |
| 7 | `07-bo-bien-va-vung-trieu.md` | Seashores and tide pools · Bờ biển và vùng triều: cua, ốc, sao biển | `core` |
| 8 | `08-sinh-vat-phu-du.md` | Plankton: tiny ocean life · Sinh vật phù du: những sinh vật tí hon nuôi cả đại dương | `review` |

- Số đầu tên file bằng `order`; phần sau `nn-` trùng `slug`. Slug đã rút gọn (bài 1, 5, 7, 8 bỏ phần sau dấu hai chấm). content-editor được đổi slug, ghi lại vào ticket trước khi phiên chính chạy `ids`.
- Tên bài: **không đề xuất đổi.** Danh mục đã khớp bản rà 20/11 mục 7. EN bài 7 "tide pools" (vũng triều) hẹp hơn VI "vùng triều"; giữ, vì vũng triều là chỗ bé nhìn thấy được, còn "vùng triều" là khung của bài (Quyết định 2).
- `_topic.md`: `age_group: discoverer`, `order: 8`, `strand: earth_sky`, `is_free: false`, `sensitive: false`, `archived: false`, `ai_draft: true`, không `oak_unit_ref`; `prerequisites` gợi ý `[be-mat-trai-dat, he-mat-troi]`. `level` và `difficulty` content-editor chấm theo rubric (PM ước A3 · B2 · C2 · D2 · E2 = 11 điểm, Mức 3; Quyết định 11).
- Các mục của `_topic.md` như `he-mat-troi/_topic.md`: Misconceptions (8 key, mục B), kế hoạch bài, Ranh giới (mục C), An toàn (mục D), Quy ước hình (mục E, liệt kê **từng** hình giấy cắt), Tên gọi thống nhất, bảng Khởi động, bảng Đúng/Sai, bảng ghép ý chính với ô Học, thẻ thưởng, Còn mở.
- Câu hỏi lớn gợi ý: "What is under the waves, and who lives there?" · "Dưới những con sóng có gì, và ai sống ở đó?"

### B. Tám bài (content-editor)

**Luật chung cho cả tám bài**
1. **Mức biết** (thế nào, ở đâu), không mức hiểu (vì sao sâu: trọng lực, mảng kiến tạo, áp suất, quang hợp). Mỗi bài 3 ý chính, đi từ cụ thể tới trừu tượng.
2. **Kế thừa, không giả định bé đã học** (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu ý Explorer hoặc Discoverer ghi ở từng bài, rồi đào sâu. Khởi động **không** trỏ bài Explorer bằng `recall_from.lesson`; ý Explorer, nếu hỏi, dùng `recall_from.kind: prior_knowledge`. Khởi động được trỏ bài Discoverer đã soạn (#1–#7).
3. **Không dạy lại tên năm đại dương** (*Bề mặt Trái Đất* bài 2). Tên đại dương chỉ dùng trong ví dụ.
4. **Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`):
   - mức hiểu, để Scientist: "gravity", "trọng lực", "lực hấp dẫn"; "tectonic", "mảng kiến tạo"; "pressure", "áp suất" (nói "nước đè rất nặng"); "photosynthesis", "quang hợp"; "bioluminescence", "phát quang sinh học" (nói "tự phát sáng", "glow"); "adaptation" làm từ `core`;
   - để chủ đề Discoverer sau: "evaporate", "evaporation", "bay hơi" (#9 bài 5); "ruộng muối", "salt farm" (#9 bài 5, G2); "echolocation", "định vị bằng tiếng vang", "sonar", "whale song", "tiếng hát cá voi" (#13 bài 3, 6); "food web", "lưới thức ăn" (#14 bài 1);
   - con người và việc con người làm (G2): "diver", "thợ lặn"; "submarine", "tàu ngầm", "submersible", "tàu lặn"; tên tàu, tên người, tên cơ quan (NOAA, NASA, USGS); "aquarium", "thuỷ cung"; "tide table", "lịch thuỷ triều"; "fishing", "đánh bắt", "lưới cá";
   - ô nhiễm và nguy cơ (để #14, Scientist #9): "plastic", "nhựa", "rác", "trash", "pollution", "ô nhiễm", "oil", "dầu loang", "endangered", "nguy cấp", "bleaching", "tẩy trắng", "climate change", "biến đổi khí hậu", "sea level rise", "nước biển dâng";
   - pháp lý (luật SK-058): "Biển Đông", "East Sea", "South China Sea", "Hoàng Sa", "Trường Sa", "Paracel", "Spratly", "map", "bản đồ". Biển gần Việt Nam chỉ gọi "biển" · "the sea";
   - thuỷ triều: "twice a day", "hai lần mỗi ngày", "two high tides" (Quyết định 3);
   - truyện kể: "mermaid", "nàng tiên cá", "sea monster", "thuỷ quái", "Long Vương", "Kraken".
5. **Luật Discoverer** (`content/rules.json`, TEMPLATE): Quiz 6 câu, DOK 2·3·1 (hai câu DOK 1, ba câu DOK 2, một câu DOK 3), câu 1 DOK 1, ít nhất 3 format, đúng một câu misconception (câu 6 lời Na), `single_choice` 3–4 lựa chọn, `order_sequence` 3–5 thẻ; Khởi động 2–3 câu, không DOK 3; **ba mốc `recall_from` ("hôm trước", "khoảng một tuần", "rất xa") đủ theo cả chủ đề** (SK-065 Quyết định PM 1); câu EN tối đa 10 từ; từ vựng 3–4 từ `core`, tổng 4–8 từ; đạt SK-044 (`feedback`, `hint`, giải thích) và SK-047 (app xáo thẻ, `hint` không lộ đáp án, `multi_choice_correct_spread`, câu Từ mới dùng từ `core` của bài). Màn Học mục tiêu ≤ 30 từ EN; bài có ô "Cùng người lớn" được vượt (SK-065 Quyết định PM 2).
6. **Ý chính phải chung ≥ 2 từ EN với câu chính của ô Học tương ứng** (sau khi bỏ từ ≤ 2 chữ cái, từ dừng, cắt đuôi theo `KeyPointPictures.match` trong `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`), vì màn Tổng kết ghép ảnh cho ý chính theo từ (lỗi bài 7 của SK-065). content-editor ghi bảng ghép vào `_topic.md` như `nui-song-va-bien/_topic.md` mục "Ghép ý chính với ô Học".
7. **Key misconception** không trùng key Discoverer đã có, kể cả bài lưu kho: `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng. Key ở dưới là gợi ý; đổi key thì ghi lý do. Cũng tránh key Explorer gần nghĩa (`sea_same_everywhere`, `islands_float`, `starfish_is_fish`, `water_animals_are_fish`).
8. **Số liệu:** chữ cho trẻ ưu tiên so sánh ("sâu hơn cả ngọn núi cao nhất"), ít số. Mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
9. **G5:** biển, bờ, rạn san hô lấy ví dụ khắp các châu lục. Ví dụ Việt Nam (rạn san hô Nha Trang, Côn Đảo; rùa xanh đẻ trứng ở Côn Đảo; bờ đá miền Trung) đứng cạnh ví dụ nơi khác, không là ví dụ duy nhất của một ý. Đảo Việt Nam chỉ lấy đảo ven bờ (luật SK-058).
10. **Con vật là con vật thật:** không nhân hoá (không "cá voi buồn", "rùa mẹ nhớ nhà"), không cảnh ăn thịt có máu.

**Bài 1 · Đáy biển có gì: thềm, vực sâu, núi ngầm** (`opener`)
- Ô đầu nhắc lại: nước phủ phần lớn bề mặt Trái Đất, đại dương là vùng nước mặn rất rộng (*Bề mặt Trái Đất* bài 1, 2); hòn đảo đứng trên đáy biển (Explorer #9 bài 5). Không dạy lại.
- Ý chính:
  1. Gần bờ, đáy biển nông và thoai thoải. Đó là thềm lục địa.
  2. Xa bờ, đáy biển có những vực rất sâu, sâu hơn cả ngọn núi cao nhất.
  3. Đáy biển cũng có núi: núi ngầm. Có núi nhô lên khỏi mặt nước thành đảo.
- Ô Học gợi ý: phần lớn đáy biển sâu là đồng bằng rộng, phẳng; nhiều núi ngầm là núi lửa dưới biển (nối *Bề mặt Trái Đất* bài 4, một câu); hình mặt cắt "không đúng tỉ lệ: vẽ cao lên cho dễ nhìn".
- Ví dụ (G5): vực sâu nhất ở Thái Bình Dương; đảo núi lửa ở Hawaii, Iceland; đảo Lý Sơn là đảo núi lửa (đã có ở #1 bài 4).
- Không dạy: vì sao có vực, núi ngầm, sống núi giữa đại dương (mảng kiến tạo: Scientist "Trái Đất chuyển động"); người ta đo đáy biển thế nào (sonar, tàu: G2, #13); vỏ dưới đáy biển mỏng hơn (*Đá và đất* bài 13; nhắc được một câu).
- Từ vựng gợi ý: `core` shelf, trench, seamount (hoặc "underwater mountain", content-editor chọn dạng dễ đọc hơn); `extra` ocean floor (đã là từ của *Đá và đất* bài 13, chỉ nhắc), plain.
- Misconception chính: `ocean_floor_is_flat`: "The bottom of the ocean is flat and sandy everywhere." (Sai).
- Câu "Em nghĩ sao?" (`think_first`) gợi ý: "Is the ocean floor flat, like a floor?" · "Đáy biển có phẳng như sàn nhà không?". Bài 8 hỏi lại ở Khởi động.
- Hình: sơ đồ giấy cắt mặt cắt đáy biển (mục E); ảnh núi ngầm, san hô trên núi ngầm (NOAA); ảnh đảo núi lửa nhìn từ biển.
- `[CẦN KIỂM]`: vực Ma-ri-a-na sâu khoảng 11 km, đỉnh Ê-vơ-rét khoảng 8,8 km; thềm lục địa sâu khoảng 200 m; phần lớn núi ngầm là núi lửa.

**Bài 2 · Vì sao nước biển mặn?** (`core`)
- Ô đầu nhắc lại: nước biển mặn, nước sông, hồ, nước mưa là nước ngọt (Explorer #4 bài 5; *Bề mặt Trái Đất* bài 2).
- Ý chính:
  1. Nước biển có muối hoà tan trong đó, nên nếm thấy mặn.
  2. Mưa và sông chảy qua đất đá, mang theo một chút muối ra biển.
  3. Muối ở lại trong biển. Qua rất, rất lâu, biển mặn dần.
- Ô Học gợi ý: bằng chứng thấy được: vũng nước biển trên đá khô đi, để lại lớp muối trắng; ở biển rất mặn, muối đọng thành tảng trên bờ. Nói "nước khô đi, muối ở lại", **không** dùng chữ "bay hơi" (Quyết định 4). Một câu: nước sông cũng có chút muối, ít quá nên ta không nếm thấy.
- Ví dụ (G5): có biển mặn hơn, có biển nhạt hơn (Biển Chết rất mặn; biển gần cửa sông lớn nhạt hơn); muối biển trong bữa ăn ở nhiều nước.
- Không dạy: bay hơi, ngưng tụ, vòng tuần hoàn nước (#9 bài 5, 6; #10 bài 6); ruộng muối (G2, #9 bài 5); nổi hay chìm trong nước mặn (bản rà 8.5); uống nước biển (an toàn, không làm câu); muối từ miệng phun dưới đáy biển (chỉ dòng `>` nếu cần).
- Từ vựng gợi ý: `core` salt, salty, dissolve; `extra` fresh water, crystal.
- Misconception chính: `sea_animals_make_salt`: "Sea animals make the sea salty." (Sai). Đúng: muối từ đất đá, sông mang ra. `[CẦN KIỂM]` nguồn quan niệm; content-editor được đổi key khác có nguồn tốt hơn, ghi lý do.
- `[CẦN KIỂM]`: nước biển trung bình khoảng 35 g muối mỗi lít; nguồn muối chính là đất đá bị mưa bào mòn; Biển Chết mặn khoảng gấp chín lần.

**Bài 3 · Sóng và thuỷ triều** (`core`)
- Ô đầu nhắc lại: Mặt Trăng đi quanh Trái Đất (*Hệ Mặt Trời* bài 4); sóng biển to khi có bão (*Thời tiết và thiên tai* bài 3); sóng thần khác sóng thường (*Bề mặt Trái Đất* bài 5). Mỗi ý một câu, không dạy lại.
- Ý chính:
  1. Gió thổi trên mặt biển tạo ra sóng. Gió càng mạnh, sóng càng to.
  2. Mỗi ngày nước biển dâng lên rồi rút xuống. Đó là thuỷ triều.
  3. Thuỷ triều có là nhờ Mặt Trăng kéo nước biển.
- **Cách nói thuỷ triều (Quyết định 3):** "The Moon pulls on the sea." · "Mặt Trăng kéo nước biển." Không "gravity", "trọng lực", "lực hấp dẫn"; không nói số lần triều mỗi ngày; không giải thích vì sao nước dâng cả phía bên kia Trái Đất; không nói vai trò Mặt Trời, triều cường, triều kém. Câu bé nghe chỉ là "nước lên, nước xuống mỗi ngày".
- Ô Học gợi ý: triều xuống lộ ra bãi cát, bãi đá; triều lên phủ kín lại; có nơi nước chênh rất nhiều, có nơi chênh ít.
- Ví dụ (G5): vịnh Fundy ở Ca-na-đa nước lên xuống rất nhiều; bãi biển Việt Nam lúc triều xuống lộ bãi cát rộng; Pháp có hòn đảo đi bộ ra được lúc triều xuống.
- Không dạy: trọng lực (Scientist "Hệ Mặt Trời và trọng lực"); sóng thần (đã có ở #1 bài 5, chỉ nhắc); sóng bào mòn bờ đá (*Đá và đất* bài 6, nhắc một câu được); bão (#5 bài 3).
- Ô "Cùng người lớn": mục D.
- Từ vựng gợi ý: `core` wave, tide, high tide, low tide; `extra` wind.
- Misconception chính: `tide_made_by_wind`: "Wind pushes the sea up the beach at high tide." (Sai). Khác key `tsunami_from_wind` của #1 bài 5.
- `[CẦN KIỂM]`: vịnh Fundy chênh khoảng 15–16 m; Vịnh Bắc Bộ phần lớn mỗi ngày một lần triều, nhiều nơi khác hai lần (lý do của luật không nói số lần); Mont-Saint-Michel nối bờ lúc triều thấp.

**Bài 4 · Rạn san hô** (`core`)
- Ô đầu nhắc lại: rạn san hô ở vùng biển ấm, có rất nhiều cá (Explorer #4 bài 5).
- Ý chính:
  1. San hô là những con vật tí hon sống thành đàn rất đông.
  2. Chúng xây quanh mình một bộ khung cứng như đá. Rất nhiều khung chồng lên nhau thành rạn.
  3. Rạn san hô là nhà của rất nhiều loài: cá, rùa, tôm, ốc.
- Ô Học gợi ý: san hô cần nước ấm, nông, trong và có nắng; rạn lớn lên rất chậm, mất rất nhiều năm; bên trong san hô có tảo tí hon dùng ánh nắng làm thức ăn (một câu, không "quang hợp"; nối bài 8).
- Ví dụ (G5): rạn san hô lớn nhất ở ngoài khơi Ô-xtrây-li-a; rạn ở biển Ca-ri-bê, Biển Đỏ; rạn ở Nha Trang, Côn Đảo.
- Không dạy: san hô bị hại, tẩy trắng, nước ấm lên (#14 bài 4, Scientist #9); phân loại (polyp thuộc nhóm nào: Scientist #8); san hô sinh sản.
- Từ vựng gợi ý: `core` coral, reef, polyp (hoặc "tiny animal" nếu content-editor thấy "polyp" khó); `extra` skeleton, algae.
- Misconception chính: `coral_is_a_plant`: "Coral is a plant that grows on rocks." (Sai).
- `[CẦN KIỂM]`: rạn san hô Great Barrier dài hơn 2.000 km; rạn lớn chỉ vài cm mỗi năm; san hô tạo rạn sống ở nước ấm, nông.

**Bài 5 · Biển sâu tối tăm và những con vật lạ** (`core`)
- Ô đầu nhắc lại: biển sâu tối và lạnh (Explorer #4 bài 5); đáy biển có vực rất sâu (bài 1).
- Ý chính:
  1. Ánh nắng chỉ chiếu xuống lớp nước gần mặt biển. Càng xuống sâu càng tối.
  2. Dưới biển sâu, nước rất lạnh và đè rất nặng.
  3. Nhiều con vật biển sâu tự phát sáng để tìm mồi hay tìm nhau.
- Ô Học gợi ý: dưới sâu không có cây, không có tảo vì không có nắng; con vật ăn thức ăn rơi từ trên xuống (nối bài 8); cá có đèn trên đầu, mực, sứa phát sáng; có con vật mắt rất to, có con không có mắt.
- Ví dụ (G5): con vật biển sâu ở mọi đại dương; không gắn với một nước.
- Không dạy: vì sao ánh sáng không xuống được (#12, Scientist); áp suất bằng số; tàu lặn, người lặn (G2; ảnh do tàu chụp thì được, mục E); "nguồn sáng" như một khái niệm (#12 bài 2; ở đây "phát sáng" là từ đời thường).
- Từ vựng gợi ý: `core` deep sea, dark, glow; `extra` anglerfish, sunlight.
- Misconception chính: `plants_grow_in_deep_sea`: "Plants grow on the dark deep-sea floor." (Sai). Đúng: không có nắng thì cây, tảo không sống được.
- `[CẦN KIỂM]`: ánh sáng đủ cho tảo chỉ tới khoảng 200 m; dưới khoảng 1.000 m gần như tối hẳn; tỉ lệ con vật biển sâu tự phát sáng (nếu dùng).

**Bài 6 · Cá voi và rùa biển đi xa** (`core`)
- Ô đầu nhắc lại: cá voi là động vật có vú, ngoi lên để thở (*Hô hấp* bài 1; Explorer #1); rùa biển con bò ra biển (Explorer #9 bài 5 Khởi động). Không dạy lại thở, không dạy lại "cá voi không phải cá".
- Ý chính:
  1. Có con vật biển mỗi năm đi rất xa rồi quay lại. Đó là di cư.
  2. Cá voi lưng gù bơi từ biển lạnh nhiều thức ăn tới biển ấm để sinh con.
  3. Rùa biển sống ngoài biển. Rùa mẹ về bãi biển để đẻ trứng.
- Ô Học gợi ý: rùa mẹ thường về đúng vùng bãi biển nơi nó nở ra; cá voi con lớn ở biển ấm rồi theo mẹ về biển lạnh; "nhà khoa học vẫn đang tìm hiểu chúng tìm đường thế nào" (một câu, không từ trường).
- Ví dụ (G5): cá voi lưng gù đi giữa vùng biển gần Nam Cực và biển ấm gần Ô-xtrây-li-a, hay giữa A-lát-xca và Ha-oai; rùa xanh đẻ trứng ở Côn Đảo, Cô-xta Ri-ca, Ô-xtrây-li-a.
- Không dạy: cách tìm đường, từ trường (mức hiểu); tiếng cá voi (#13 bài 3); thở (#3); vòng đời rùa chi tiết (Explorer #8, Scientist #7); săn bắt, nguy cấp (#14 bài 5); thiết bị theo dõi (G2). "Di cư" lần đầu dạy ở đây; #10 bài 4 (chim di cư dừng chân) dùng lại.
- Từ vựng gợi ý: `core` migrate (hoặc migration), journey, nest; `extra` humpback whale, sea turtle.
- Misconception chính: `sea_turtles_live_on_beach`: "Sea turtles live on the beach." (Sai). Đúng: rùa sống ngoài biển, chỉ rùa mẹ lên bờ đẻ trứng.
- Quiz gợi ý: `order_sequence` hành trình rùa (rùa mẹ lên bờ → đẻ trứng → rùa con nở → bò ra biển), thẻ ảnh thật vuông hay dọc.
- `[CẦN KIỂM]`: quãng đường di cư cá voi lưng gù (khoảng 8.000 km một chiều, một số đàn); rùa mẹ về vùng nơi nó nở; rùa xanh đẻ trứng ở Côn Đảo.

**Bài 7 · Bờ biển và vùng triều: cua, ốc, sao biển** (`core`)
- Ô đầu nhắc lại: bãi cát, bãi đá (Explorer #9 bài 5); ốc, sao biển (Explorer #1 bài 8); nước lên xuống mỗi ngày (bài 3).
- Ý chính:
  1. Vùng triều là dải bờ lúc ngập nước, lúc khô.
  2. Con vật ở đây phải chịu được sóng đập và lúc khô.
  3. Ốc đóng vỏ, sao biển bám chặt đá, cua trốn vào khe.
- Ô Học gợi ý: vũng triều giữ lại nước khi triều xuống, là nhà nhỏ của nhiều con vật; hàu, hà bám chặt đá; ốc mượn hồn đổi vỏ khi lớn.
- Ví dụ (G5): bờ đá ở nhiều châu lục (bờ biển Bắc Mỹ, châu Âu, Nam Phi); bờ đá miền Trung Việt Nam.
- Không dạy: rừng ngập mặn, cây đước (Explorer #4 bài 4; #11 bài 9); cấu tạo thân sao biển (Explorer #1 bài 8); `starfish_is_fish` (Explorer); sóng thần, bão.
- Ô "Cùng người lớn": mục D.
- Từ vựng gợi ý: `core` shore, tide pool, shell, cling; `extra` hermit crab, barnacle.
- Misconception chính: `tide_pool_animals_are_stuck`: "Animals in a tide pool are lost and need rescuing." (Sai). Đúng: vũng triều là nhà của chúng; nước sẽ lên lại. Câu Na không rủ bé bắt hay thả con vật.
- `[CẦN KIỂM]`: ốc đóng nắp giữ nước khi triều xuống; sao biển bám bằng rất nhiều chân ống nhỏ.

**Bài 8 · Sinh vật phù du: những sinh vật tí hon nuôi cả đại dương** (`review`)
- Ô đầu nhắc lại: chuỗi thức ăn bắt đầu từ cây (Explorer #3, ý chung); con vật biển sâu ăn thức ăn rơi xuống (bài 5); san hô có tảo tí hon (bài 4).
- Ý chính:
  1. Sinh vật phù du là những sinh vật tí hon trôi theo nước biển.
  2. Có loại giống cây tí hon, dùng ánh nắng làm thức ăn. Có loại là con vật tí hon.
  3. Rất nhiều con vật biển ăn phù du, kể cả cá voi to nhất.
- Ô Học gợi ý: phù du nhỏ quá, phải phóng to mới thấy (ảnh phóng to, `alt` và câu ô nói "phóng to rất nhiều lần"); phù du là bước đầu của chuỗi thức ăn ở biển; ban đêm có nơi sóng biển sáng xanh vì phù du phát sáng (nối bài 5).
- Ví dụ (G5): cá voi xanh ăn tôm tí hon ở biển gần Nam Cực; biển phát sáng ở nhiều nơi (Man-đi-vơ, Pu-éc-tô Ri-cô, Việt Nam).
- Khởi động ôn trộn bài 1–7 và hỏi lại câu "Em nghĩ sao?" của bài 1.
- Không dạy: quang hợp, ô-xy (để #11 bài 3; nếu content-editor muốn câu "phù du làm ra nhiều khí ô-xy ta thở" thì chỉ ở dòng `>`, không vào chữ bé nghe); lưới thức ăn (#14 bài 1); tảo nở hoa, thuỷ triều đỏ (ô nhiễm, #14); tên khoa học từng loài.
- Từ vựng gợi ý: `core` plankton, drift, tiny, food chain; `extra` krill.
- Misconception chính: `big_animals_eat_big_food`: "The biggest whale must eat big fish." (Sai).
- Quiz gợi ý: `order_sequence` chuỗi thức ăn biển (phù du → tôm tí hon → cá nhỏ → cá lớn), thẻ ảnh, **không mũi tên** (Explorer #3 có key `arrow_means_eats`).
- `[CẦN KIỂM]`: cá voi xanh ăn nhuyễn thể (krill), mỗi ngày nhiều tấn; phù du thực vật làm ra khoảng một nửa ô-xy (chỉ ở `>`); biển phát sáng do tảo đơn bào.

**Thẻ thưởng** (`set: ocean`, tám thẻ, gợi ý):

| Bài | Key · tên EN · VI | `rarity` gợi ý | Ghi chú |
| --- | --- | --- | --- |
| 1 | `seamount_card` Seamount · Núi ngầm | common | Ảnh NOAA núi ngầm có san hô |
| 2 | `sea_salt_card` Sea salt · Muối biển | common | Ảnh muối đọng tự nhiên trên đá, không ruộng muối |
| 3 | `big_wave_card` Big wave · Sóng lớn | common | Không người lướt sóng |
| 4 | `brain_coral_card` Brain coral · San hô não | common | |
| 5 | `anglerfish_card` Anglerfish · Cá lồng đèn | common | Explorer #4 bài 5 cố ý chưa dùng con này |
| 6 | `humpback_whale_card` Humpback whale · Cá voi lưng gù | common | Không dùng key `whale` (đã có ở bộ `breathing`) |
| 7 | `hermit_crab_card` Hermit crab · Ốc mượn hồn | common | |
| 8 | `glowing_sea_card` Glowing sea · Biển phát sáng | rare | Thẻ bài cuối là đích, như `total_eclipse_card` |

Key `_card` không trùng key nào đã có (grep 23/11: không có key nào ở trên; `sea_turtle_card`, `octopus_card` đã có ở Explorer nên không làm thẻ rùa, bạch tuộc). content-editor được đổi thẻ, ghi lý do.

### C. Ranh giới với các nhóm khác

| Ý | Đã dạy ở đâu | Discoverer #8 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Đất và nước, đại dương | *Bề mặt Trái Đất* bài 1, 2 (nước phủ phần lớn; năm đại dương, nước mặn) | Nhắc một câu; bài 1 nói đáy biển | Tên đại dương không dạy lại |
| Bãi biển, đảo, vịnh | Explorer #9 bài 5 (đảo đứng trên đáy biển) | Bài 1: núi ngầm nhô lên thành đảo; bài 7: sinh vật vùng triều | |
| Núi lửa, sóng thần | *Bề mặt Trái Đất* bài 4, 5 | Bài 1: núi ngầm là núi lửa (một câu); bài 3: sóng do gió, khác sóng thần (một câu) | Mảng kiến tạo, sống núi: Scientist "Trái Đất chuyển động" |
| Vỏ dưới đáy biển | *Đá và đất* bài 13 (`ocean_floor`) | Bài 1 nhắc một câu | |
| Biển mặn | Explorer #4 bài 5, *Bề mặt Trái Đất* bài 2 | Bài 2: vì sao mặn | Bay hơi, ruộng muối: #9 bài 5; vòng tuần hoàn nước: #10 bài 6 |
| Thuỷ triều | *Hệ Mặt Trời* bài 4 để dành | Bài 3: nước lên xuống mỗi ngày, Mặt Trăng kéo nước biển | Trọng lực, hai lần triều: Scientist |
| Sóng | #5 bài 3 (sóng to khi bão); *Đá và đất* bài 6 (sóng bào mòn) | Bài 3: gió làm ra sóng | |
| Rạn san hô, biển sâu | Explorer #4 bài 5 (ấm, nhiều cá; tối, lạnh) | Bài 4: san hô là con vật xây rạn; bài 5: phát sáng, không cây (bản rà 8.1) | San hô bị hại: #14 bài 4, Scientist #9; phân loại: Scientist #8; nguồn sáng: #12 bài 2 |
| Cá voi, rùa biển | *Hô hấp* bài 1, 4 (thở); Explorer #1, #4, #9 | Bài 6: di cư | Tiếng cá voi: #13 bài 3; cá heo định vị: #13 bài 6; loài nguy cấp: #14 bài 5; vòng đời: Scientist #7 |
| Cua, ốc, sao biển | Explorer #1 bài 8 (thân mềm, da gai) | Bài 7: sống khi nước lên xuống | Rừng ngập mặn, đước: Explorer #4 bài 4, #11 bài 9 |
| Chuỗi thức ăn | Explorer #3 | Bài 8: chuỗi ở biển bắt đầu từ phù du | Lưới thức ăn: #14 bài 1; quang hợp: #11 bài 3 |
| Ô nhiễm biển, rác nhựa, đánh bắt | Không | **Không có ở #8, kể cả ô Học** | #14 bài 4 (bản rà 20/11 mục 4, #8 bài 8 cũ) |
| Di cư | Không | Bài 6 dạy từ "migrate" lần đầu | #10 bài 4 dùng lại (chim di cư) |

Danh mục Scientist chưa chốt (bản rà 18/11 mục 4.3); tên Scientist trong bảng theo lộ trình 18/11.

### D. An toàn (G3): chỉ ở ô "Cùng người lớn", không thành bài, không thành câu quiz

- **Bài 3:** chỉ xuống nước khi có người lớn; sóng có thể kéo người ra xa; nước triều lên rất nhanh, đi ra bãi lúc triều xuống phải để ý đường về. Câu gợi ý: "Go into the sea only with a grown-up." · "Chỉ xuống biển khi có người lớn đi cùng."
- **Bài 7:** đi trên bờ đá cùng người lớn, đá trơn; không chạm sứa, kể cả sứa nằm trên cát; nhìn con vật rồi để nguyên chỗ cũ. Câu gợi ý: "Look at tide pool animals, but leave them there." · "Ngắm con vật ở vũng triều, rồi để chúng ở lại."
- Không câu Khởi động, Quiz nào hỏi về an toàn (G3, như SK-065 Quyết định 9). Câu Na bài 7 (`tide_pool_animals_are_stuck`) nói về nơi sống của con vật, không phải lời dặn.
- Hình ô "Cùng người lớn": giấy cắt, bạn nhỏ và người lớn vẽ từ phía sau; không vẽ trẻ một mình dưới nước.
- `[CẦN KIỂM]`: sứa chết dạt bờ vẫn có thể đốt (chỉ ở dòng `>`).

### E. Hình (designer)

**Nguồn ảnh**
- Ảnh thật trước; vẽ chỉ khi không có ảnh hợp lệ, hoặc khi hình là sơ đồ mà ảnh không chụp được (mặt cắt đáy biển, lớp sáng tối theo độ sâu, vùng triều lúc ngập và lúc khô nếu không có cặp ảnh cùng chỗ).
- Giấy phép nhận: CC0, PD, PDM, CC BY có ghi công. Loại: BY-SA, NC, ND; ảnh AI tạo sinh; Pinterest; **rawpixel** (chặn bot, không xác minh được trang gốc; luật rút từ SK-065). Mở trang gốc từng ảnh.
- **NOAA** (Photo Library, Ocean Exploration, Fisheries, Sanctuaries, Ocean Service) thường là PD. Đọc dòng credit ở trang gốc: loại ảnh credit người hay tổ chức ngoài NOAA ("Courtesy of…", tên cá nhân, trường, viện), trừ khi trang ghi PD hay CC BY. Ảnh từ đối tác của NOAA Ocean Exploration (ví dụ Schmidt Ocean Institute thường CC BY-NC-SA, MBARI giữ bản quyền) loại, trừ khi trang gốc ghi giấy phép nhận được.
- **USGS:** PD khi credit USGS; credit ngoài USGS thì đọc giấy phép riêng. **NASA** (Earth Observatory: ảnh vệ tinh tảo nở, sóng, bờ biển): PD, như luật NASA của SK-065; không ảnh vệ tinh thấy vùng Đông Nam Á. **U.S. Fish and Wildlife Service, NPS:** PD khi credit đúng cơ quan.
- Hình dựng từ dữ liệu thật (mô hình địa hình đáy biển) không phải AI tạo sinh; nhưng **không dùng bản đồ, bản đồ địa hình đáy biển** có vùng Đông Nam Á, và không dùng hình có thang màu, chữ, số (Quyết định 10). Ưu tiên sơ đồ giấy cắt cho bài 1.
- Khung ảnh từ video tàu lặn (ROV) của NOAA: loại hay cắt bỏ dải chữ, giờ, toạ độ in trên ảnh và **hai chấm laser đỏ** đo cỡ; cánh tay máy, đèn tàu không ở giữa hình.

**Không dùng**
- Người lặn, tàu lặn, tàu thuyền làm chủ thể; người cầm, chạm con vật (cầm sao biển ra khỏi nước, cưỡi rùa, chạm san hô); trẻ một mình dưới nước.
- Con vật nuôi nhốt (bể thuỷ cung, show cá heo), con vật chết, mắc lưới, dạt bờ; cảnh ăn mồi có máu.
- Rác, nhựa, dầu, san hô trắng bệch (tẩy trắng); ruộng muối (bài 2).
- Bản đồ, quả địa cầu, ảnh vệ tinh thấy vùng Đông Nam Á, kể cả ở mép; nét bờ biển Việt Nam; ảnh có tên "Biển Đông", "South China Sea", "Hoàng Sa", "Trường Sa", "Paracel", "Spratly" trong tiêu đề hay mô tả (luật SK-058).
- Hình có chữ, số, nhãn, logo, watermark, thang đo.

**Nét hình vẽ (kế thừa SK-065 Quyết định 1–3)**
- Mọi hình vẽ mới là **giấy cắt style E**: lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-066)".
- Trong một câu quiz và trên một kệ Chơi chỉ một kiểu hình. Đáp án đúng không là hình vẽ duy nhất giữa các ảnh chụp, và ngược lại.
- **Không mũi tên**, không chữ, không số. Đường đi (di cư, chuỗi thức ăn) thể hiện bằng dải đường đi khép kín hay mở, nhiều vị trí mờ dần, chuỗi khung (SK-065 mục E).
- **Trái Đất trong sơ đồ** (nếu cần, ví dụ bài 3 Mặt Trăng và Trái Đất): theo SK-065 Quyết định 3, quả cầu biển xanh, mảng đất không giống châu lục thật. **Không vẽ "bọc nước phồng"** quanh Trái Đất (Quyết định 3).
- **Bộ mảnh dùng lại** từ `design/illustrations/he-mat-troi/` (`kit.mjs`, `lib.mjs`: Mặt Trăng, Trái Đất, nền đêm). Dựng thêm bộ mảnh biển: mặt nước có sóng, các lớp nước từ gỉ đồng tới chàm, đáy cát, đá, san hô giấy, con vật giấy cắt đơn giản (không mặt người).
- Hình vẽ dự kiến (designer ghi đủ danh sách vào ticket và `_topic.md`):
  - bài 1: mặt cắt đáy biển (bờ → thềm → dốc → đồng bằng sâu → vực; một núi ngầm, một núi nhô thành đảo), kéo cao cho dễ nhìn;
  - bài 3: cùng một bờ biển lúc triều cao và triều thấp (chuỗi khung), **chỉ khi** không có cặp ảnh thật cùng chỗ hợp lệ;
  - bài 5: các lớp nước từ sáng tới tối theo độ sâu, vẽ dọc để vừa khung trang Học;
  - bài 6: biển lạnh và biển ấm nối bằng dải đường đi, cá voi ở ba vị trí mờ dần (không bản đồ, không đất liền thật);
  - bài 7: mặt cắt bờ đá lúc ngập và lúc khô;
  - ô "Cùng người lớn" bài 3, 7.
- **Xem mẫu trước:** vẽ hai mẫu (bài 1 mặt cắt đáy biển, bài 5 các lớp sáng tối), gửi phiên chính xem, rồi mới vẽ hết.

**Khung ảnh (luật rút từ SK-065, áp cho ảnh và hình vẽ)**
1. **Hình ghép ở ô Học phải vừa khung dọc 0,8–0,89:1** của trang Học (iPhone 16). Hình ghép ngang hay vuông: đặt mọi chủ thể trong vùng an toàn giữa khoảng 80 % bề ngang (với khung 1024: x 157–867), xem thử ở khung 0,8 và 0,89 trước khi giao.
2. **Thẻ `order_sequence` không trỏ `same_as` tới hình ghép ngang** (thẻ dọc khoảng 0,72:1). Cần cùng ảnh thì tách mục riêng, cắt dọc quanh chủ thể.
3. **Hình câu hỏi không lộ đáp án qua `alt`** (content-editor viết `alt`, designer báo khi ảnh buộc `alt` phải nói tên đáp án). Hình câu hỏi bị ẩn ở Discoverer khi mọi lựa chọn có hình, nhưng `alt` vẫn có trong gói.
4. Chủ thể không chạm mép khung ở mọi khung cắt mà ảnh được dùng (ô Học, câu hỏi, thẻ từ 4:3, món Chơi, thẻ thưởng vuông).
- `images fetch` 0 lỗi, 0 dòng "Ảnh lệch khung".

### F. Việc kèm: dọn nhỏ sau SK-065 (content-editor; làm chung lượt `tts`)

Nguồn: SK-065 "Nghiệm thu PM" mục 3.
- **F1.** `he-mat-troi/_topic.md` mục "Còn mở": đánh dấu xong câu 1 (`level: 4`), câu 3 (`explore_size` kiểu cung), câu 4 (gom bảng bài 5–8); bỏ chữ "phiên chính gom vào bảng này" ở dòng 151; sửa dòng tả `q1_moon` (dòng 297) thành hình ghép đệm nền đen 1,6:1.
- **F2.** `tray_lantern` ở bài 3 và bài 4 của #7: nhãn "Glowing paper lanterns" → "Glowing paper lantern" · "Đèn lồng giấy đang sáng". Phiên chính chạy lại `tts`.
- **F3.** #5 bài 2 `q1_tall`: `alt` "A very tall storm cloud" không khớp khung 5:2 (khung bỏ đỉnh tháp mây); sửa `alt` cho đúng phần thấy trong khung.
- Ngoài phạm vi F: ghi công `Mars_23_aug_2003_hubble` trong màn Nguồn hình (tester kiểm ở mục J).

### G. content-editor ghi luật mới vào `content/TEMPLATE.md`

Thêm vào đoạn **Hình** (hoặc đoạn luật Discoverer) năm luật rút từ SK-065, để chủ đề #9–#14 không phải đọc lại ticket:
1. hình ghép ở ô Học vừa khung dọc 0,8–0,89:1, chủ thể trong vùng an toàn;
2. thẻ `order_sequence` không trỏ `same_as` tới hình ghép ngang;
3. `alt` của hình câu hỏi không lộ đáp án;
4. ý chính chung ≥ 2 từ EN với câu chính của ô Học tương ứng (màn Tổng kết);
5. không dùng nguồn rawpixel.

### H. Phiên chính

1. Sau khi content-editor chốt slug: `ids` theo thứ tự `_topic.md`, bài 1 … bài 8 (Khởi động trỏ bài trước).
2. Sửa `content/syllabus.json`, khối `new-oceans`: gắn `topic_id` và 8 `lesson_id`; `level` theo `_topic.md` (danh mục đang ghi 2). Tên bài không đổi. Nhóm khác không đổi.
3. `node tools/content-cli/src/cli.ts validate content` → 0 lỗi; gửi dòng lỗi cho content-editor tới khi sạch. Dự kiến 109 → 117 bài có `lesson_id`.
4. `images fetch` cho `content/images/discoverer/dai-duong`, và các file F3 (`thoi-tiet-va-thien-tai`) nếu `alt` đổi kéo theo khung.
5. `tts --lang en`, `tts --lang vi`: 8 bài mới, chuỗi đổi ở F1–F3.
6. `build`, `check-pack`.
7. Sau khi ios-dev sửa test: chạy thử **một lần** trên simulator **iPhone 16** (không iPhone 16 Pro, không mở máy khác, không chạy lặp). Gợi ý chơi bài 3 (sơ đồ, ảnh triều, ô "Cùng người lớn") hoặc bài 1. Xem màn Tổng kết: mỗi ý chính có ảnh đúng ý. Ảnh chụp ghi vào ticket.

### I. ios-dev (chỉ test và một khoá chuỗi)

- Test đếm theo gói (ios-dev grep lại, kể cả dạng `count ==`, mảng số; số mới lấy từ gói thật, không tính tay):
  - `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift` (109 khay; dự kiến 117; thêm kiểm `dai-duong` có 8 khay);
  - `Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift` (88 kho từ);
  - `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` (thêm kiểm #8: `topic_id`, 8 bài đủ `lesson_id`; #1–#8 có 53 `lesson_id`);
  - `ScienceKidsTests/OnboardingTests.swift` (`packLessonsTakeTheirSlots`: `[5, 5, 4, 4, 5, 14, 8, 8]`, 53 bài chơi được);
  - `ScienceKidsUITests/SK047FlowUITests.swift` (`testSK062RunThrough`: "Sắp có" từ #9; 45 → 53);
  - `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`designerTableOnThePack`: thêm dòng các bài #8 lệch 1-2-3, chạy bộ ghép của app trên gói như SK-065).
- Thêm khoá `collectible.set.ocean` vào `Localizable.xcstrings`: EN "Ocean cards", VI "Thẻ đại dương"; `InfoPlistTests.collectibleSetNames` thêm `ocean`.
- Báo lại các dòng bảng ghép ý chính "yếu" của #8 cho content-editor (như bài 7 #7).

### J. Tester

- Rà chữ 8 bài theo khuôn SK-065 (script `chk*.py`, `ban.py`, `kpp2.py`, `reuse.py`): luật chung mục B, chữ cấm (luật 4), ranh giới mục C, an toàn mục D, bảng ghép ý chính (luật 6).
- **Chạy lại `chk.py` và `ban.py` trên chữ đã sửa sau tester lượt 2 của SK-065** (bài 7 ý chính 1, nhãn "Dish", `alt` bài 6 q1) cùng lượt này (SK-065 "Nghiệm thu PM" mục 2).
- Bảng G1–G5 cho 8 bài.
- Rà ảnh: giấy phép, credit NOAA và đối tác, luật hình mục E, khung (luật khung 1–4), ảnh có vùng Đông Nam Á, chấm laser và chữ trên khung ROV; lấy mẫu mở lại trang gốc.
- Kiểm ghi công `Mars_23_aug_2003_hubble` trong màn Nguồn hình chép đủ "NASA, ESA, and The Hubble Heritage Team" (SK-065 mục 3; đọc từ gói hoặc chụp màn khi phiên chính chạy thử).
- Đối chiếu `[CẦN KIỂM]` với một nguồn mở (NOAA Ocean Service, NOAA Ocean Exploration, USGS) và ghi kết quả; đọc chuyên môn vẫn chờ.
- Kiểm F1–F3, G.

### Ngoài phạm vi

- Soạn #9–#14. Mỗi chủ đề một ticket.
- Đổi danh mục, lộ trình Scientist (chờ Duy).
- Hình động (sóng chạy, nước triều lên xuống): app chỉ hiện hình tĩnh.
- Vẽ lại hình của #1–#7.
- File hình cũ không dùng của SK-063 (vẫn chờ Duy ở `docs/tasks.md` mục 5).
- Đọc chuyên môn `[CẦN KIỂM]`; Duy nghe clip VI.

## Tiêu chí nghiệm thu

### content-editor
- [x] `content/discoverer/dai-duong/` có `_topic.md` và 8 bài đủ các mục TEMPLATE; tên EN · VI khớp từng chữ danh mục; `order` 1–8 khớp số đầu tên file; `stage` theo mục A.
- [x] Mỗi bài có 3 ý chính đúng ý ở mục B (được sửa chữ, không đổi ý); ô Học đầu nhắc lại ý ghi ở bài đó; Khởi động không trỏ bài Explorer.
- [x] Mỗi bài đạt luật chung 5: Quiz 6 câu, DOK 2·3·1, câu 1 DOK 1, ≥ 3 format, đúng 1 câu misconception; Khởi động 2–3 câu, không DOK 3; **cả chủ đề** đủ ba mốc `recall_from`; mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`, mọi lựa chọn sai có `feedback`.
- [x] Mọi câu Khởi động, Quiz và mọi `#### option`, `#### bank`, `#### item` có `image.brief`, `image.alt.en`, `image.alt.vi`: `validate` báo 0 `image_missing` ở `dai-duong`.
- [x] Grep chữ cấm (luật chung 4) trên chữ bé nghe của 8 bài → 0 dòng, hoặc mỗi dòng có lý do giữ ở dòng `>`. Riêng bài 3: 0 chỗ "gravity", "trọng lực", "lực hấp dẫn", "twice a day", "hai lần mỗi ngày", "two high tides".
- [x] Bảng ghép ý chính với ô Học có trong `_topic.md`; mọi ý chính chung ≥ 2 từ EN với ô của nó (luật chung 6), hoặc ghi lý do ở dòng yếu.
- [x] Câu an toàn chỉ ở ô "Cùng người lớn" bài 3 và bài 7; không câu Khởi động, Quiz nào hỏi về an toàn.
- [x] G1–G5: tên bài, Mục tiêu, ý chính không có tên người, nước, nghề, dụng cụ, cơ quan; mọi ví dụ Việt Nam đứng cạnh ví dụ nơi khác; 0 chữ ô nhiễm, rác, nguy cấp.
- [x] `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng; 8 key khai báo ở `_topic.md`.
- [x] Mọi số liệu, khẳng định chưa chắc có dòng `> [CẦN KIỂM]`; chữ cho trẻ ưu tiên so sánh.
- [x] `_topic.md` có Ranh giới, An toàn, Quy ước hình (từng hình giấy cắt), Tên gọi thống nhất, `level`, `difficulty` đã chấm.
- [x] F1–F3 xong; `content/TEMPLATE.md` có năm luật ở mục G.

### designer
- [x] 8 file chọn ảnh ở `content/images/discoverer/dai-duong/`, 0 khoá thiếu, 0 chỗ trống. Ảnh chỉ CC0, PD, PDM, CC BY có ghi công; 0 BY-SA, NC, ND, AI tạo sinh, Pinterest, rawpixel; đã mở trang gốc; ảnh NOAA, USGS, NASA có credit đúng cơ quan (không phải đối tác, bên thứ ba).
- [x] Mọi hình không có chữ, số, nhãn, logo, watermark, chấm laser, dải dữ liệu ROV.
- [x] Mọi hình vẽ mới là giấy cắt style E, đúng mục E: không mũi tên; một câu, một kệ một kiểu hình; đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp và ngược lại; không bản đồ; không "bọc nước phồng". Có danh sách trong ticket và `_topic.md`.
- [x] Không ảnh thấy vùng Đông Nam Á; không ảnh người chạm con vật, con vật nuôi nhốt, chết, rác.
- [x] Hình ghép ở ô Học xem ở khung 0,8 và 0,89 không mất chủ thể; không thẻ `order_sequence` nào trỏ hình ghép ngang. Ghi khung đã xem vào ticket.
- [x] Hai mẫu (bài 1, bài 5) đã qua phiên chính trước khi vẽ hết (ghi ngày, đường dẫn ảnh vào ticket).
- [x] `images fetch` cho `dai-duong`: 0 lỗi, 0 dòng "Ảnh lệch khung".

### phiên chính
- [x] `content/syllabus.json`: `new-oceans` có `topic_id` khớp `_topic.md`, 8 `lesson_id` khớp 8 file, `level` khớp `_topic.md`; các khối khác không đổi một byte (`git diff -U0` so với `edcae64`).
- [x] `validate content`: 0 lỗi; dòng tổng "3 nhóm, 40 chủ đề, 317 bài"; số bài có `lesson_id` là 117 (109 + 8). Dán lệnh và dòng tổng vào ticket.
- [x] `tts` EN và VI cho mọi chuỗi mới, đổi; `build` exit 0; `check-pack` OK.
- [x] Chạy thử một lần trên iPhone 16: bản đồ Discoverer, #8 không còn "Sắp có"; chơi trọn ít nhất một bài #8 tới màn Thưởng, thẻ vào bộ "Thẻ đại dương" · "Ocean cards"; màn Tổng kết mỗi ý chính có ảnh đúng ý. Ảnh chụp, đường dẫn ghi vào ticket.

### ios-dev
- [x] Các test đếm ở mục I đã sửa theo gói mới; grep lại không còn số cũ (trừ chú thích lịch sử).
- [x] Khoá `collectible.set.ocean` có trong `Localizable.xcstrings`; `InfoPlistTests` xanh.
- [x] Unit test xanh trên iPhone 16, chạy một lần; UI test có số đếm chạy riêng một lần.

### tester
- [x] Rà chữ và rà ảnh theo mục J; lượt cuối 0 lỗi chặn.
- [x] `chk.py`, `ban.py` chạy lại trên chữ sửa sau lượt 2 của SK-065: 0 lỗi.
- [x] Bảng G1–G5 cho 8 bài có trong ticket.
- [x] Danh sách `[CẦN KIỂM]` có kết quả đối chiếu một nguồn mở.
- [x] F1–F3, G đạt; ghi công Hubble trong màn Nguồn hình đã kiểm. *(24/11: manifest có đủ "NASA, ESA, and The Hubble Heritage Team (STScI/AURA)"; màn "Image credits" in nguyên chuỗi `credit.author` (`ImageCreditsScreen.swift:181`). Danh sách 1.634 mục nên không cuộn tay tới mục Mars.)*

### pm (đóng ticket)
- [x] Tick từng tiêu chí kèm bằng chứng; cập nhật `syllabus.md` mục 4 (#8 đã soạn; Discoverer 53/97 bài), `docs/tasks.md`, `docs/backlog/README.md`, `technical-plan.md`, `prd.md` nếu có số bài đã soạn; trạng thái `review`.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- SK-065 (nét giấy cắt, bộ mảnh `he-mat-troi`, luật khung): Duy đã commit 23/11 (`edcae64`).
- content-editor và designer bắt đầu song song ngay: tên, thứ tự, slug đã có ở mục A. Designer dựng bộ mảnh biển và tìm ảnh thật trước; hình theo brief đợi `.md`.
- SK-056 (`images fetch` tải thumbnail Commons): không chặn; gặp HTTP 429 thì chạy lại hay lấy bản nguồn khác.
- Không chặn mốc pilot 16/1/2027: #8 ngoài pilot (6 chủ đề đầu).

**Quyết định đã ghi** (PM chốt 23/11 theo chế độ auto. Duy 22/11: "làm đi, ko cần confirm thêm"; Duy 23/11 chọn "Commit, làm #8".)
1. **Thư mục `content/discoverer/dai-duong/`**, tên file theo bảng mục A; topic key `new-oceans` giữ.
2. **Tên 8 bài giữ như danh mục.** SK-062 đã đổi tên theo bản rà 20/11; không có tên cũ nào còn sót. EN bài 7 "Seashores and tide pools" giữ dù hẹp hơn VI "vùng triều".
3. **Thuỷ triều ở mức biết:** câu chuẩn "The Moon pulls on the sea." · "Mặt Trăng kéo nước biển." Không "gravity", "trọng lực", "lực hấp dẫn" (để Scientist). Không nói số lần triều mỗi ngày: Vịnh Bắc Bộ phần lớn một lần, nhiều nơi khác hai lần, nên câu "mỗi ngày nước lên, nước xuống" đúng ở mọi nơi. Không vẽ "bọc nước phồng" quanh Trái Đất, vì hình đó kéo theo câu hỏi "vì sao phía bên kia cũng dâng" (mức hiểu). Không nói vai trò Mặt Trời. Lý do: "kéo" là chữ bé hiểu ngay, nối được với bài 4 của #7; nói số lần thì phải giải thích, và có thể sai với biển Việt Nam.
4. **Bài 2 không dùng "bay hơi", không ruộng muối.** Bằng chứng muối là cảnh tự nhiên: vũng nước biển khô để lại muối trên đá. Nói "nước khô đi, muối ở lại". Lý do: bay hơi là bài 5 của #9 (đứng sau #8); ruộng muối là ví dụ của #9 bài 5 và là việc con người làm (G2).
5. **Nét hình vẽ:** giấy cắt style E, không mũi tên, như SK-065 Quyết định 1–3; dùng lại bộ mảnh `design/illustrations/he-mat-troi/`. Duy chưa nói đổi khi commit SK-065.
6. **Bộ thẻ mới `set: ocean`** ("Ocean cards" · "Thẻ đại dương"), như mỗi chủ đề Discoverer khác một bộ; key thẻ không trùng (`whale` đã có ở bộ `breathing`, nên thẻ bài 6 là `humpback_whale_card`).
7. **Ô nhiễm, rác nhựa, đánh bắt, loài nguy cấp, san hô bị hại: không có ở #8, kể cả ô Học.** Bản rà 20/11 gộp ô nhiễm về #14; Explorer #9 cũng đã loại. Không có câu cầu nối sang #14.
8. **An toàn chỉ ở ô "Cùng người lớn"** bài 3 (sóng, nước lên nhanh) và bài 7 (đá trơn, sứa, để con vật ở lại); không câu quiz (G3).
9. **Thở, tiếng cá voi, cá heo định vị không dạy lại ở bài 6** (đã có ở #3; để dành #13 bài 3, 6). "Di cư" lần đầu dạy ở #8 bài 6; #10 bài 4 dùng lại.
10. **Đáy biển vẽ bằng sơ đồ mặt cắt giấy cắt, không bản đồ.** Bản đồ địa hình đáy biển dễ có vùng Đông Nam Á và thang màu có số; bài 1 chỉ cần hình dạng (thềm, vực, núi ngầm).
11. **`level`:** content-editor chấm; PM ước A3 (đáy biển, thuỷ triều, phù du đều không thấy trực tiếp) · B2 · C2 · D2 · E2 = 11, Mức 3. Danh mục đang ghi 2 tạm; chấm ra khác thì đổi cả `_topic.md` và danh mục ở bước H2. Thứ tự chủ đề không đổi (SK-065 Quyết định 12).
12. **Thứ tự 8 bài giữ như danh mục;** bài 8 phù du là bài ôn (`review`), vì phù du nối bài 4 (tảo trong san hô), bài 5 (thức ăn rơi xuống, phát sáng) và bài 6 (cá voi ăn gì).
13. **Quang hợp không dạy ở bài 4, 8:** được một câu "dùng ánh nắng làm thức ăn, như cây" ở ô Học hay ý chính bài 8, không từ "photosynthesis", "quang hợp" (để #11 bài 3). Câu ô-xy chỉ ở dòng `>`.
14. **Việc kèm F, G làm trong ticket này:** dọn nhỏ SK-065 mục 3 và đưa năm luật khung, ghép, nguồn của SK-065 vào `TEMPLATE.md`, để từ #9 không phải đọc lại ticket.

**Câu hỏi còn mở** (không chặn)
1. *(Duy, nếu muốn đổi)* Quyết định 3 (cách nói thuỷ triều) và Quyết định 7 (không câu cầu nối sang ô nhiễm). Đổi trước khi content-editor soạn bài 3 thì đỡ sửa.
2. *(chuyên môn, Duy)* `[CẦN KIỂM]` của 8 bài; nghe clip VI, nhất là tên riêng mới (Ma-ri-a-na, Ê-vơ-rét, Fundy, Ô-xtrây-li-a, Ca-ri-bê, A-lát-xca, Ha-oai, Cô-xta Ri-ca, Man-đi-vơ), "phù du", "lưng gù", "ốc mượn hồn".
3. *(Duy)* Lộ trình Scientist chưa chốt; ranh giới thuỷ triều, mảng kiến tạo ghi theo lộ trình 18/11.
4. *(content-editor)* Key `sea_animals_make_salt` (bài 2) chưa có nguồn quan niệm; content-editor được thay key khác có nguồn, ghi lý do.

## Ghi chú content-editor (bài 5–8)

23/11, content-editor (biên tập viên thứ hai), nháp AI, chưa duyệt. Chưa chạy lệnh nào (`validate`, `ids`, `tts` do phiên chính chạy). Bốn file mới, mọi dòng `id:` để trống, `ai_draft: true`:
- `content/discoverer/dai-duong/05-bien-sau-toi-tam.md`
- `content/discoverer/dai-duong/06-ca-voi-va-rua-bien-di-xa.md`
- `content/discoverer/dai-duong/07-bo-bien-va-vung-trieu.md`
- `content/discoverer/dai-duong/08-sinh-vat-phu-du.md`

Không sửa `_topic.md`, bài 1–4, `TEMPLATE.md`, phần F. Slug giữ đúng mục A (không đổi slug nào). Đã đọc `_topic.md` và bài 1–4 lúc chốt (23/11): mọi key hình, slug bài 1–4 mà bài 5–8 trỏ tới đều có thật, `alt` chép đúng.

### 1. Quyết định tự chốt (ticket không nói) và lý do

1. **Ý chính rút chữ, không đổi ý.** Bài 5 ý ba: vế "tìm nhau" nằm ở ví dụ bốn ô Phát sáng (câu ý chính tối đa mười từ). Bài 7 ý một: "vùng triều là dải bờ lúc ngập, lúc khô" viết bằng động từ ("Tides cover the rocky shore, then leave it dry."), tên "Tide zone" · "Vùng triều" nằm ở nhãn ô. Mỗi ý chính trùng nguyên câu chính của ô Học tương ứng (luật chung 6).
2. **Từ vựng lệch gợi ý:**
   - bài 5: `core` deep sea, **sunlight**, glow (bỏ "dark": từ Starters, bé đã biết; "sunlight" là chìa khoá của ý một và ô Không có cây); `extra` anglerfish, **seaweed**;
   - bài 6: `extra` **hatch** thay "sea turtle" (Explorer đã dạy; "hatch" cần cho câu q4);
   - bài 7: đúng gợi ý (bốn `core`, hai `extra`);
   - bài 8: bỏ "tiny" khỏi từ vựng (từ thường gặp, ba `core` đủ ngân sách); thêm `extra` **magnify** · "phóng to".
3. **Bài 7 câu q6: Na nói đúng** ("These animals are not lost. The pool is their home.", đáp án Đúng), theo gợi ý `_topic.md` (một câu q6 Na đúng để bé không đoán "Na luôn sai"). Bé còn giữ ý "con vật bị kẹt, cần cứu" sẽ chọn "Na chưa đúng", nên câu vẫn bắt `tide_pool_animals_are_stuck`. Lời Na không rủ bắt hay thả con vật.
4. **Bài 7 không hỏi lại "Mặt Trăng kéo nước biển"** ở Khởi động, vì bài 4 w1 đã hỏi đúng câu đó; câu w2 ôn bài 2 (nước khô đi, muối ở lại).
5. **Bài 8 không có mốc "rất xa"**: ba câu ôn trong chủ đề (bài 7, 1, 4), theo "ôn trộn bài 1–7" (như #7 bài 8). Cả chủ đề vẫn đủ ba mốc. Câu w3 bài 8 cách bài 4 bốn bài (không thuộc mốc nào), chọn vì nối thẳng ô Học đầu (tảo trong san hô).
6. **Tên gọi theo `_topic.md`:** "nước Úc" (không "Ô-xtrây-li-a" như câu hỏi mở 2 của ticket); "ocean floor" trong chữ bé nghe ("sea floor" chỉ ở `alt` dùng lại); "triều lên", "triều xuống". Krill gọi là **"tôm tí hon"** (không "nhuyễn thể": tiếng Việt thường ngày dùng chữ đó cho ốc, trai, mực).
7. **Cả bốn bài: mọi câu Khởi động, Quiz và mọi kệ Chơi là ảnh chụp** (ảnh phóng to tính là ảnh chụp). Hình giấy cắt chỉ ở ô Học (bốn hình, mục 2). Không mũi tên ở đâu cả.
8. **Kệ Chơi mỗi bài ba nhóm `required`, khay ba chỗ** (app báo thành công ngay khi mỗi nhóm `required` có một món, nên một nhóm thì chơi một chạm là xong). Bài 5 nhóm "Thức ăn từ trên xuống" chỉ có một món (tuyết biển).
9. **`explanation_correct` của câu q6 đúng chữ `correction`** ở bài 5, 6, 7. Bài 8 lệch có chủ ý: `correction.en` hiện tại quá mười từ (mục 3).
10. **Ảnh cá lồng đèn còn sống rất hiếm:** không vẽ giấy cắt cho món kệ (kệ phải một kiểu hình); phương án thay ghi ở dòng `>` dưới `tray_anglerfish` bài 5. Thẻ `anglerfish_card` được dùng chung ảnh với món kệ (cắt khác) nếu chỉ có một ảnh hợp lệ.

### 2. Dòng cho `_topic.md` (phiên chính hoặc biên tập viên bài 1–4 gom vào đúng bảng)

**Bảng Kế hoạch tám bài, sửa bốn dòng 5–8** (cột ý chính giữ; bỏ chữ "(gợi ý)"):

| Bài | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- |
| 5 | `plants_grow_in_deep_sea` · chưa đúng | deep sea, sunlight, glow · anglerfish, seaweed | `anglerfish_card` |
| 6 | `sea_turtles_live_on_beach` · chưa đúng | migrate, journey, nest · humpback whale, hatch | `humpback_whale_card` |
| 7 | `tide_pool_animals_are_stuck` · **đúng** | shore, tide pool, shell, cling · hermit crab, barnacle | `hermit_crab_card` |
| 8 | `big_animals_eat_big_food` · chưa đúng | plankton, drift, food chain · krill, magnify | `glowing_sea_card` |

**Danh sách hình giấy cắt, thay ba dòng 5, 6, 7 và thêm dòng 8:**

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 5 | `explore_light` | **Sơ đồ mẫu thứ hai** (SK-066 mục E): khung dọc, cột nước từ mặt biển xuống sâu; tia nắng giấy vàng hoè ngắn dần rồi tắt; các lớp nước gỉ đồng sáng, xanh lam, chàm, chàm sẫm gần đen; lớp trên có rong và đàn cá nhỏ, lớp giữa một con mực nhạt, lớp đáy chỉ một chấm sáng của cá lồng đèn | phương án thay của câu q4 bài 5 nếu không có ảnh `q4_dim` (ba thẻ cắt dọc từ bộ mảnh này) |
| 6 | `explore_migrate` | Khung dọc, nhìn nghiêng từ trên xuống mặt biển: nửa trên biển lạnh (chàm nhạt, băng trôi, chấm hồng là thức ăn), nửa dưới biển ấm (gỉ đồng sáng, đảo tròn không giống nơi thật); dải đường đi kem nhạt cong nối hai vùng; ba cá voi lưng gù mờ dần theo chiều lạnh tới ấm, bản rõ nhất có cá voi con. Không bản đồ, đất liền thật | từ `migrate` |
| 7 | `explore_zone` | Khung dọc, chuỗi hai khung xếp trên dưới, cùng một mặt cắt bờ đá có một tảng đá nhọn làm mốc: trên là triều lên (nước gỉ đồng phủ kín); dưới là triều xuống (đá lộ ra phủ rong, hõm đá còn vũng nước có sao biển, ốc). Không vẽ Mặt Trăng | — |
| 7 | `explore_safe` | Ô Cùng người lớn: người lớn (áo gỉ đồng) và bạn nhỏ (áo đỏ son) ngồi xổm cạnh vũng triều trên đá khô, vẽ từ phía sau, chỉ nhìn, không chạm nước hay con vật; biển lặng ở xa | — |
| 8 | — | Không có hình vẽ mới. Ô `explore_two_kinds` là hình ghép hai ảnh phóng to (`tray_green` trên, `tray_copepod` dưới), khung dọc | — |

- Bài 5 tới 8 thêm **bốn** hình giấy cắt. Cộng bài 1 tới 4 theo bảng hiện có.

**Bảng Ghép ý chính với ô Học, bốn dòng** (tính tay theo `KeyPointPictures.match`, nhãn cộng câu chính; mỗi ý chính trùng nguyên câu chính ô của nó):

| Bài | Ý 1 → ô (điểm) | Ý 2 → ô (điểm) | Ý 3 → ô (điểm) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 5 | Light fades (sunlight, reach, top, sea, deeper, water, darker = 7) | Cold, heavy (deep, down, water, cold, press, hard = 6) | Glowing animals (deep, sea, animal, glow, find, food = 6) | Far below, No plants |
| 6 | Migration (sea, animal, swim, far, year, return, migrat = 7) | Humpback whales (humpback, whale, feed, cold, sea, swim, warm, baby = 8) | Sea turtles (sea, turtl, liv, mother, com, beach, lay, egg = 8) | Air breathers, Baby turtles |
| 7 | Tide zone (tid, cover, rocky, shor, leav, dry = 6) | A tough home (shor, animal, must, surviv, big, wav, dry = 7) | Holding on (snail, shut, tight, starfish, cling, crab, hid, crack = 8) | Tides, Tide pools, With grown-ups |
| 8 | Tiny drifters (plankton, tiny, liv, thing, drift, sea = 6) | Two kinds (tiny, plant, using, sunlight, food, other, animal = 7) | Food for many (sea, animal, eat, plankton, even, biggest, whale = 7) | Food chains, Glowing waves |

- Dòng "yếu" gần nhất: bài 5 ý 3 chung hai từ với ô Far below (deep, sea), bài 6 ý 3 chung ba từ với ô Air breathers, bài 8 ý 2 chung hai từ với ô Food chains (food, plant); ô đúng của mỗi ý đều sáu điểm trở lên, xếp trước. ios-dev chạy bộ ghép của app trên gói (mục I) để xác nhận.

**Bảng Khởi động, bốn dòng** (bài 5 tới 8 là bài thứ năm mươi tới năm mươi ba):

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 5 | bài 4 (hôm trước), SC "Where do coral reefs grow best?" · biển ấm và nông ✓; biển có băng; dòng sông | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (chín bài, khoảng một tuần), TF "The Moon makes its own light." · Sai | `nao-bo-va-giac-quan/giac-quan-cua-con-vat` (ba mươi hai bài, rất xa), TF "Owls see well when there is very little light." · Đúng |
| 6 | bài 5 (hôm trước), FBB "No plants grow in the deep sea. There is no {1}." · sunlight ✓; sand; salt | `ho-hap/moi-loai-tho-mot-kieu` (ba mươi bảy bài, rất xa), TF "A whale comes up to breathe air." · Đúng | bài 1 (năm bài, khoảng một tuần), TF "The deepest sea is deeper than the tallest mountain." · Đúng |
| 7 | bài 6 (hôm trước), SC "Where do mother sea turtles lay their eggs?" · bãi cát ✓; biển sâu; rạn san hô | bài 2 (năm bài, khoảng một tuần), TF "When sea water dries on a rock, salt is left." · Đúng | `da-va-dat/da-bi-bao-mon-theo-thoi-gian` (hai mươi ba bài, rất xa), TF "Waves slowly wear away rocks on the shore." · Đúng |
| 8 | bài 7 (hôm trước), SC "Which animal moves into empty shells as it grows?" · ốc mượn hồn ✓; sao biển; con hà | bài 1 (bảy bài, khoảng một tuần), TF "The ocean floor has deep trenches and tall mountains." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 4 (bốn bài), TF "Coral is a plant that grows on rocks." · Sai |

- Bài 5, 6, 7 mỗi bài đủ ba mốc; bài 8 chỉ ôn trong chủ đề (quyết định 5 ở trên). Không câu nào trỏ bài Explorer; ý Explorer nằm ở ô Học đầu.
- Bài được ôn dạy đúng ý câu ôn (đã đọc file 23/11): bài 4 ô Warm seas; *Hệ Mặt Trời* bài 4 ý một; *Não bộ và giác quan* bài 4 ô `explore_night` (đúng nguyên câu); bài 5 ô Không có cây; *Hô hấp* bài 4 ô `explore_all`; bài 1 ý chính hai ("could hold the tallest mountain"); bài 6 ý chính ba; bài 2 ô Dried up; *Đá và đất* bài 6 ví dụ "waves wash the shore"; bài 7 ô Vũng triều; bài 1 ý chính ba và câu "Em nghĩ sao?"; bài 4 `coral_is_a_plant` (đúng chữ `statement`).

**Bảng Đáp án Đúng/Sai, mười hai dòng:**

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 5 | w2 "The Moon makes its own light." | Sai |
| 5 | w3 "Owls see well when there is very little light." | Đúng |
| 5 | q6 `plants_grow_in_deep_sea` "Plants love water. So the deep sea must be full of plants." | Sai |
| 6 | w2 "A whale comes up to breathe air." | Đúng |
| 6 | w3 "The deepest sea is deeper than the tallest mountain." | Đúng |
| 6 | q6 `sea_turtles_live_on_beach` "I saw sea turtles on the beach. They must live there." | Sai |
| 7 | w2 "When sea water dries on a rock, salt is left." | Đúng |
| 7 | w3 "Waves slowly wear away rocks on the shore." | Đúng |
| 7 | q6 `tide_pool_animals_are_stuck` "These animals are not lost. The pool is their home." | **Đúng** |
| 8 | w2 "The ocean floor has deep trenches and tall mountains." | Đúng |
| 8 | w3 "Coral is a plant that grows on rocks." | Sai |
| 8 | q6 `big_animals_eat_big_food` "The blue whale is the biggest animal. It must eat big fish." | Sai |

- Bài 5 tới 8: mười hai câu, bảy Đúng, năm Sai. Cả chủ đề: hai mươi tám câu, mười bốn Đúng, mười bốn Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được.

**Bảng `multi_choice`, bốn dòng:**

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 5 | q3 "Which ones make their own light?" | hai |
| 6 | q3 "Which one comes onto the beach only to lay eggs?" | một |
| 7 | q3 "Which ones could you find in a tide pool?" | ba |
| 8 | q3 "Which ones eat plankton?" | ba |

- Cả chủ đề tám câu: một đáp án hai câu (bài 3, 6), hai đáp án ba câu (bài 2, 4, 5), ba đáp án ba câu (bài 1, 7, 8). Không số nào quá một nửa.
- Format khác ở bài 5 tới 8: `order_sequence` bài 5 q4 (ba thẻ, nước từ sáng tới tối), bài 6 q4 (bốn thẻ, hành trình rùa), bài 8 q4 (bốn thẻ, chuỗi thức ăn biển, không mũi tên). Câu Từ mới (`fill_blank_bank` q2): `deep_sea`, `nest`, `shell`, `drift`.

**Bảng Thẻ thưởng, bốn dòng:**

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 5 | `anglerfish_card` Anglerfish · Cá lồng đèn | common | A light in the dark · Ngọn đèn trong bóng tối | Its little light is made by tiny living things. · Chiếc đèn nhỏ của nó do những sinh vật tí hon sống bên trong tạo ra. | ảnh mới, cá lồng đèn sống chụp dưới biển (NOAA) |
| 6 | `humpback_whale_card` Humpback whale · Cá voi lưng gù | common | Long flippers · Vây ngực dài | Its front flippers can be a third of its body. · Đôi vây ngực của nó dài tới một phần ba thân mình. | ảnh mới, cá voi dang vây ngực dài (NOAA) |
| 7 | `hermit_crab_card` Hermit crab · Ốc mượn hồn | common | Borrowed home · Nhà đi mượn | Sometimes hermit crabs line up by size to swap shells. · Có khi ốc mượn hồn xếp hàng theo cỡ để đổi vỏ cho nhau. | ảnh mới, ốc mượn hồn bò trên cát ướt |
| 8 | `glowing_sea_card` Glowing sea · Biển phát sáng | rare | Night sparkles · Ánh sáng đêm | Each spark is one tiny living thing, flashing when touched. · Mỗi đốm sáng là một sinh vật tí hon, loé lên khi bị chạm vào. | ảnh mới, bờ biển đêm sóng sáng xanh |

- Bốn key đúng gợi ý ticket, không trùng key `_card` nào (`_topic.md` đã grep 23/11).

**Bảng Hình dùng chung, thêm (gốc ở bài 5 tới 7, bài sau dùng lại):**

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `explore_far_below` · bài 5 | Nhìn xuống nước biển xanh thẳm | Looking down into deep blue water · Nhìn xuống làn nước biển xanh thẳm |
| `q4_bright` · bài 5 | Tia nắng dưới mặt biển | Sunbeams shining down into blue water · Tia nắng chiếu xuống làn nước xanh |
| `q3_silver_fish` · bài 5 | Đàn cá vảy bạc lấp lánh | Silver fish flashing in the sunlight · Đàn cá vảy bạc lấp lánh dưới nắng |
| `tray_anglerfish` · bài 5 | Cá lồng đèn sống | A dark fish with a small light on its head · Con cá sẫm màu có đốm sáng nhỏ trên đầu |
| `explore_humpback` · bài 6 | Cá voi lưng gù mẹ và con | A big whale and a baby whale swimming · Cá voi mẹ và cá voi con bơi cạnh nhau |
| `q1_food` · bài 6 | Đàn tôm tí hon (krill) | A swarm of tiny pink shrimp · Một đàn tôm tí hon màu hồng |
| `tray_nest`, `tray_tracks`, `w1_sand` · bài 6 | Tổ trứng rùa; vệt rùa bò; cát chụp gần | Round white eggs in a hole in the sand · Những quả trứng tròn trắng trong hố cát; Turtle tracks across a sandy beach · Vết rùa bò ngang bãi cát; Grains of sand up close · Những hạt cát chụp gần |
| `explore_pool`, `tray_starfish`, `tray_hermit`, `tray_barnacles` · bài 7 | Vũng triều (không có ốc mượn hồn); sao biển; ốc mượn hồn; hà | A rocky pool full of sea life · Vũng nước giữa đá đầy sinh vật biển; A starfish holding on to a wet rock · Con sao biển bám trên tảng đá ướt; A hermit crab tucked inside a shell · Ốc mượn hồn thu mình trong vỏ ốc; Many small white barnacles on a rock · Rất nhiều con hà trắng nhỏ bám trên đá |

**Bảng Tên gọi, thêm:**

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| biển sâu | deep sea | biển sâu | Từ `core` bài 5; viết không gạch nối trong chữ bé nghe |
| ánh nắng | sunlight | ánh nắng | Từ `core` bài 5 |
| tự phát sáng | glow; make their own light | tự phát sáng; phát sáng | Từ `core` bài 5. Không "bioluminescence", "phát quang sinh học" |
| nước đè nặng | presses hard | đè rất nặng | Không "pressure", "áp suất" |
| cá lồng đèn | anglerfish | cá lồng đèn | Từ `extra` bài 5 |
| rong biển · tảo | seaweed · algae | rong biển · tảo | `seaweed` là từ `extra` bài 5 |
| hải sâm | sea cucumber | hải sâm | Bài 5 |
| di cư · hành trình | migrate; migration · journey | di cư · hành trình | Từ `core` bài 6 |
| tổ · nở | nest · hatch | tổ · nở | `nest` `core`, `hatch` `extra` bài 6 |
| cá voi lưng gù · cá voi con | humpback whale · calf | cá voi lưng gù · cá voi con | "calf" chỉ ở ví dụ ô Học |
| rùa mẹ · rùa con | mother turtle · baby turtle | rùa mẹ · rùa con | Không nhân hoá |
| bờ biển · vùng triều · vũng triều | shore · tide zone · tide pool | bờ biển · vùng triều · vũng triều | `shore`, `tide_pool` là từ `core` bài 7; "tide zone" chỉ là nhãn ô. Nghe thử "vùng triều", "vũng triều" |
| vỏ · bám chặt | shell · cling | vỏ · bám chặt | Từ `core` bài 7 |
| ốc mượn hồn · con hà · vẹm · hải quỳ | hermit crab · barnacle · mussels · sea anemone | ốc mượn hồn · con hà · vẹm · hải quỳ | Bài 7 |
| sinh vật phù du | plankton | sinh vật phù du; phù du | Từ `core` bài 8 |
| trôi | drift | trôi; trôi theo nước | Từ `core` bài 8 |
| chuỗi thức ăn | food chain | chuỗi thức ăn | Từ `core` bài 8. Không "food web", "lưới thức ăn" |
| tôm tí hon | krill | tôm tí hon | Từ `extra` bài 8; không "nhuyễn thể" |
| phóng to | magnify; magnified | phóng to | Từ `extra` bài 8; không "kính hiển vi" trong chữ bé nghe |

### 3. Đề xuất sửa `_topic.md` (biên tập viên bài 1–4 hoặc phiên chính; tôi không sửa file đó)

1. **`big_animals_eat_big_food`: `correction.en`** "The biggest whale eats tiny animals, lots and lots of them." có **mười một** từ (note của key ghi mười), quá luật. Đề xuất: "The biggest whale eats huge amounts of tiny krill." (chín từ) · "Cá voi to nhất ăn rất rất nhiều tôm tí hon." Đây là `explanation_correct` câu q6 bài 8.
2. **`note` của bốn key bài 5 tới 8** (thay chữ "biên tập viên bài 5–8 điền"):
   - `plants_grow_in_deep_sea`: "Bài năm (*Biển sâu tối tăm*): ô `explore_no_plants` (câu chính gần đúng chữ `correction`); kệ Chơi (nhóm `limit` Cần ánh nắng: rong, cỏ biển, rạn san hô); câu q1 (lựa chọn sai "đầy rong"); câu q6 gắn key (Na chưa đúng: "Plants love water. So the deep sea must be full of plants."), `explanation_correct` đúng chữ `correction`. Bài sáu w1 ôn lại."
   - `sea_turtles_live_on_beach`: "Bài sáu (*Cá voi và rùa biển đi xa*): ý chính ba; ô `explore_turtle`; câu q3 (con nào chỉ lên bãi để đẻ trứng); câu q6 gắn key (Na chưa đúng: "I saw sea turtles on the beach. They must live there."), `explanation_correct` đúng chữ `correction`. Bài bảy w1 ôn lại."
   - `tide_pool_animals_are_stuck`: "Bài bảy (*Bờ biển và vùng triều*): ô `explore_pool` (ví dụ bốn: biển sẽ quay lại); câu q6 gắn key, **Na nói đúng** ("These animals are not lost. The pool is their home.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`."
   - `big_animals_eat_big_food`: "Bài tám (*Sinh vật phù du*): ý chính ba; ô `explore_eaters`; câu q3 (cá voi lưng gù, cá nhỏ, hà ăn phù du); câu q6 gắn key (Na chưa đúng: "The blue whale is the biggest animal. It must eat big fish."), `explanation_correct` theo `correction` đề xuất ở mục 1."
3. **Ranh giới:** dòng "Biển sâu", "Cá voi, rùa biển", "Cua, ốc, sao biển", "Chuỗi thức ăn" thay chữ "(biên tập viên bài 5–8)" bằng: bài 5 ánh sáng nhạt dần, lạnh và đè nặng, tự phát sáng, không có cây; bài 6 di cư (cá voi lưng gù, rùa biển); bài 7 vùng triều, ba cách giữ mình, vũng triều; bài 8 hai loại phù du, chuỗi thức ăn biển bắt đầu từ phù du.
4. **Còn mở 8** của `_topic.md` xong khi gom các bảng ở mục 2.

### 4. Phụ thuộc vào bài 1–4 (key hình, slug)

- `recall_from.lesson` trỏ `dai-duong/day-bien-co-gi`, `dai-duong/vi-sao-nuoc-bien-man`, `dai-duong/ran-san-ho` và bài 5, 6, 7: chạy `ids` đúng thứ tự `_topic.md`, bài 1 … bài 8.
- Hình dùng lại từ bài 1 tới 3: `tray_shallows`, `tray_seagrass`, `tray_deep_mud` (bài 1), `explore_dried` (bài 2), `explore_wind`, `tray_low_rocks`, `tray_low_tide` (bài 3). Đã đối chiếu file 23/11: key có thật, `alt` chép đúng, từ khoá chép từ brief gốc. `validate` không kiểm hình dùng lại ở bài khác, nên nếu bài 1 tới 3 đổi key thì phiên chính grep lại.
- Bài 7 `explore_pool` cần ảnh **không có ốc mượn hồn** (bài 8 w1 dùng làm hình câu hỏi cho câu hỏi về ốc mượn hồn); đã ghi trong brief.

### 5. Còn chưa chắc

1. **Ảnh khó tìm:** cá lồng đèn còn sống chụp dưới biển (`tray_anglerfish`, `anglerfish_card`; phương án thay ở dòng `>`); `q4_dim` bài 5 (nước tầng giữa phải tối rõ hơn `q4_bright`; phương án thay: cả câu q4 sang giấy cắt); `q3_squid` bài 5 (ảnh mực đom đóm hay có người, lưới ở cảng: loại); ảnh "tự phát sáng" phải là ánh sáng của con vật, không phải đèn tàu chiếu vào; `q2_ocean_floor` (*Vỏ Trái Đất*) dùng cho ô Không có cây phải không có rong, san hô xanh.
2. **Số từ EN màn Học:** bài 5 khoảng ba mươi tư, bài 6 khoảng ba mươi chín, bài 7 khoảng bốn mươi (có ô Cùng người lớn), bài 8 khoảng bốn mươi. Quá ba mươi như #7 (SK-065 Quyết định PM 2); mỗi câu vẫn tối đa mười từ. Cách rút ghi ở Ghi chú cho dev từng bài.
3. **Chuỗi thức ăn bài 8 câu q4** (phù du, tôm tí hon, cá nhỏ, cá ngừ) theo gợi ý ticket; chuyên môn xác nhận cá nhỏ ăn krill hay nên thay thẻ hai bằng giáp xác chân chèo.
4. **Nòng nọc làm bẫy "sống ở nước ngọt"** ở kệ bài 7: có vài loài ếch chịu được nước lợ (ếch cua ở Việt Nam); ảnh là nòng nọc ao nước ngọt, nhãn chỉ nói "Tadpoles".
5. **`[CẦN KIỂM]` cần chuyên môn nhất:** ánh nắng đủ cho tảo tới khoảng hai trăm mét, gần tối hẳn dưới một nghìn mét; nước biển sâu hai tới bốn độ C; tỉ lệ con vật biển sâu tự phát sáng; đèn cá lồng đèn do vi khuẩn cộng sinh; "tuyết biển" và hải sâm ăn chất lắng; quãng đường cá voi lưng gù (khoảng tám nghìn ki-lô-mét mỗi chiều), cá voi con sinh ở biển ấm, hành trình một tới hai tháng; vây ngực dài một phần ba thân; rùa cái về vùng bãi nơi nó nở, rùa xanh đẻ ở Côn Đảo, Cô-xta Ri-ca, nước Úc; ốc đóng vảy miệng giữ nước; chân ống sao biển như giác hút; hà gắn cố định suốt đời, duỗi chân vớt phù du; "chuỗi đổi vỏ" của ốc mượn hồn; sứa chết vẫn đốt; krill là phù du động vật; cá voi xanh ăn nhiều tấn krill mỗi ngày; biển phát sáng do tảo giáp, đã thấy ở Man-đi-vơ, Pu-éc-tô Ri-cô, Việt Nam; phù du thực vật làm ra khoảng một nửa ô-xy (chỉ ở dòng `>`).
6. **Nghe clip VI:** "cá lồng đèn", "hải sâm", "tảo", "lưng gù", "A-lát-xca", "Ha-oai", "Cô-xta Ri-ca", "Côn Đảo", "ốc mượn hồn", "hải quỳ", "vùng triều" và "vũng triều" (đứng gần nhau), "phù du", "tôm tí hon", "Man-đi-vơ", "Pu-éc-tô Ri-cô".

## Ghi chú content-editor (bài 1–4, _topic, F, G)

Ngày 23/11/2026, content-editor thứ nhất. Mọi file là **nháp AI** (`ai_draft: true`), mọi dòng `id:` để trống. Chưa chạy `ids`, `validate` (agent không chạy lệnh); chờ phiên chính gửi dòng lỗi.

### 1. File đã viết, đã sửa

| File | Việc |
| --- | --- |
| `content/discoverer/dai-duong/_topic.md` | Mới. Đủ tám key misconception (bốn key bài 5–8 soạn sẵn `statement`, `correction`, `note`, biên tập viên bài 5–8 được sửa), chấm Mức, kế hoạch tám bài, Tên gọi, Ranh giới, chữ cấm, An toàn, Quy ước hình (từng hình giấy cắt bài 1–4), Hình dùng chung, Ghép ý chính, Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, Còn mở. Dòng bài 5–8 của các bảng để trống có chủ ý |
| `content/discoverer/dai-duong/01-day-bien-co-gi.md` | Mới, `opener` |
| `content/discoverer/dai-duong/02-vi-sao-nuoc-bien-man.md` | Mới, `core` |
| `content/discoverer/dai-duong/03-song-va-thuy-trieu.md` | Mới, `core`, có ô "Cùng người lớn" |
| `content/discoverer/dai-duong/04-ran-san-ho.md` | Mới, `core` |
| `content/TEMPLATE.md` | Mục G: đoạn mới "Khung ảnh, ghép ý chính, nguồn ảnh" (năm luật) ngay sau gạch "Khó tìm ảnh thật" của đoạn **Hình**; thêm #8 *Đại dương* vào danh sách chủ đề đã cho phép giấy cắt |
| `content/discoverer/he-mat-troi/_topic.md` | F1: "Còn mở" câu 1, 3, 4 đánh dấu xong (viết lại nội dung đã làm); câu dưới bảng Kế hoạch bỏ "phiên chính gom vào bảng này"; dòng `q1_moon` ở bảng Hình dùng chung tả hình ghép đệm nền đen 1,6:1 |
| `content/discoverer/he-mat-troi/03-mat-troi-la-ngoi-sao-gan-ta-nhat.md`, `04-mat-trang-trang-tron-trang-khuyet.md` | F2: `tray_lantern` số ít (nhãn, `alt`; brief bài 3) |
| `content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md` | F3: `alt` của `q1_tall` theo khung 5:2 |

Slug bài 1–4 giữ đúng bảng mục A (không đổi). Tên EN · VI khớp từng chữ `content/syllabus.json`.

### 2. Chuỗi bé nghe đã đổi ở #5, #7 (phiên chính chạy lại `tts`)

| File · key | Trường | Cũ | Mới |
| --- | --- | --- | --- |
| `he-mat-troi/03` · `tray_lantern` | `label.en` | Glowing paper lanterns | Glowing paper lantern |
| | `label.vi` | Đèn lồng giấy sáng rực | Đèn lồng giấy đang sáng |
| | `image.alt.en` | Round paper lanterns glowing at night | A round paper lantern glowing at night |
| | `image.alt.vi` | Đèn lồng giấy tròn sáng ban đêm | Chiếc đèn lồng giấy tròn sáng ban đêm |
| `he-mat-troi/04` · `tray_lantern` | bốn trường trên | như bài 3 | như bài 3 |
| `thoi-tiet-va-thien-tai/02` · `q1_tall` | `image.alt.en` | A very tall storm cloud | A dark storm cloud pouring rain |
| | `image.alt.vi` | Đám mây giông cao vút | Đám mây giông tối sẫm đang trút mưa |

- `label` chắc chắn có tiếng; `alt` chỉ chạy lại nếu pipeline sinh tiếng cho `alt`.
- F3: nhãn "a tall, dark cloud" giữ (khung vẫn còn phần dưới thân tháp mây); brief giữ "Dùng lại hình `explore_cloud`" (file chọn ảnh đã có mục cắt riêng `q1.q1_tall`), nên `images fetch` cho F3 không cần chạy lại.
- F2: ngoài nhãn, `alt` cũng số nhiều nên đổi luôn (lỗi "nhãn không khớp ảnh thật" tester hay bắt). Brief bài 3 đổi theo ảnh đã chọn (một đèn).

### 3. `level` và key

- **`level: 3`** (A3 · B2 · C2 · D2 · E2 = mười một), khớp ước lượng PM. Phiên chính đổi `new-oceans` `level: 2` → `3` ở bước H2. Lý do từng ô và sai số (B3 thì Mức 4) ở `_topic.md`.
- `prerequisites: [be-mat-trai-dat, he-mat-troi]`.
- **Key misconception thực dùng:** `ocean_floor_is_flat` (bài 1), `sea_animals_make_salt` (bài 2), `tide_made_by_wind` (bài 3), `coral_is_a_plant` (bài 4); khai báo sẵn cho bài 5–8: `plants_grow_in_deep_sea`, `sea_turtles_live_on_beach`, `tide_pool_animals_are_stuck`, `big_animals_eat_big_food`. Grep 23/11: không trùng key nào trong `content/`.
- **Key thẻ thưởng:** `seamount_card`, `sea_salt_card`, `big_wave_card`, `brain_coral_card` (bài 1–4, `set: ocean`, `common`). Không trùng.
- **Từ `core`:** bài 1 shelf, trench, seamount; bài 2 salt, salty, dissolve; bài 3 wave, tide, high tide, low tide; bài 4 coral, reef, polyp.

### 4. Quyết định content-editor tự chốt (ticket không nói)

1. **Giữ key `sea_animals_make_salt`** (câu hỏi mở 4): không tìm được key khác có nguồn tốt hơn; key khớp món bẫy kệ Chơi và câu q3, q6 bài 2. Dòng `[CẦN KIỂM]` ghi rõ chưa có nguồn nghiên cứu.
2. **Bài 1 dùng "seamount"**, không "underwater mountain": một từ, ghép từ hai phần bé biết; "undersea mountain" chỉ ở nhãn, `alt`.
3. **Bài 4 dùng "polyp" làm từ `core`**, VI viết "pô-líp" để giọng VI đọc đúng (nghe thử). `skeleton` dịch "bộ khung", không "bộ xương" (*Khủng long* dùng nghĩa bộ xương).
4. **"ocean floor" dịch "đáy biển"** cả chủ đề (*Vỏ Trái Đất* dịch "đáy đại dương"); ở bài 1 chỉ là từ `extra`.
5. **Bài 1 không có câu Khởi động "hôm trước"**: bài liền trước là *Nhật thực và nguyệt thực*, không nối được với đáy biển. Ba mốc của chủ đề đã đủ ở bài 1–4 (bảng ở `_topic.md`).
6. **Bài 2 câu q1 không dùng ảnh mưa** (dùng hồ), để "mưa là nước ngọt" và "mưa mang muối ra biển" (câu q3) không thành hai đáp án trái nhau.
7. **Bài 3: Mont-Saint-Michel chỉ ở dòng `>`** (cảnh có công trình người xây, G2); ví dụ G5 là Ca-na-đa cạnh Việt Nam.
8. **Bài 4 câu q5 hỏi "most likely"**: biển sâu lạnh cũng có san hô xây rạn, nên không khẳng định "san hô chỉ sống ở nước ấm". Không câu Đúng/Sai nào nói "san hô không sống ở nước lạnh".
9. **`multi_choice` bài 1–4:** ba, hai, một, hai đáp án đúng (bài 1, 2, 3, 4). Bài 5–8 nên có một câu một đáp án, một câu ba đáp án, tối đa hai câu hai đáp án.
10. **Đúng/Sai bài 1–4:** mười sáu câu, bảy Đúng, chín Sai; bốn câu q6 đều "Na chưa đúng". Đề nghị biên tập viên bài 5–8 cho một câu q6 Na nói đúng (như #7 bài 7).
11. **Mục G** đặt ngay cuối đoạn **Hình** của `TEMPLATE.md` (sau "Khó tìm ảnh thật", trước đoạn **Quiz**), để người đọc phần hình gặp luôn.

### 5. Hình (cho designer)

- **Giấy cắt style E bài 1–4 (sáu, cộng một dự phòng):** bài 1 `explore_trench` (**sơ đồ mẫu mặt cắt đáy biển**, khung dọc khoảng 0,85:1), `q4` (mặt biển nhìn ngang, không thấy đáy), `q4_shelf`, `q4_plain`, `q4_trench` (thẻ dọc khoảng 0,72:1, dựng riêng, không `same_as` tới sơ đồ); bài 3 `explore_grown_up`; dự phòng bài 3 `explore_tide` (chỉ khi không có cặp ảnh triều cùng chỗ hợp lệ). Từ `trench` dùng `q4_trench` (cắt riêng bản 4:3 nếu lệch khung).
- **Hình ghép từ ảnh (hai):** bài 2 `explore_fresh_salty` (biển trên, hồ dưới), bài 3 `explore_tide` (cặp `tray_high_tide` trên, `tray_low_tide` dưới). Cả hai xếp trên dưới cho vừa khung dọc.
- **Ảnh mới:** bài 1 bảy, bài 2 tám, bài 3 mười một, bài 4 mười ba (đã tính thẻ thưởng); danh sách ở "Ghi chú cho hoạ sĩ" từng bài. Ảnh biển sâu NOAA (bài 1): cắt chữ, giờ, toạ độ, chấm laser; loại ảnh đối tác.
- Cặp ảnh triều bài 3 (`tray_high_tide`, `tray_low_tide`) phải **cùng một chỗ, cùng góc chụp**.

### 6. `[CẦN KIỂM]` bài 1–4 (chép từ dòng `>` trong bài)

- **Bài 1:** vực Ma-ri-a-na sâu khoảng mười một nghìn mét, Ê-vơ-rét khoảng tám nghìn tám trăm năm mươi mét (đặt vào vực còn khoảng hai nghìn mét nước); thềm lục địa sâu tới khoảng một trăm năm mươi tới hai trăm mét; phần lớn núi ngầm là núi lửa; đồng bằng biển thẳm chiếm phần lớn đáy sâu; đại dương phủ khoảng bảy mươi mốt phần trăm bề mặt; hàng chục nghìn núi ngầm; Surtsey nhô lên năm 1963, Ha-oai là đỉnh núi lửa mọc từ đáy biển, Lý Sơn do núi lửa; san hô đen biển sâu sống hơn bốn nghìn năm (thẻ); nguồn của `ocean_floor_is_flat`.
- **Bài 2:** nước biển khoảng ba mươi lăm gam muối mỗi lít; nguồn muối chính là đất đá bị mưa bào mòn (một phần từ miệng phun dưới đáy biển); độ mặn nay gần như không đổi; khoảng chín mươi bảy phần trăm nước Trái Đất là nước mặn; nước mưa hơi chua; Biển Chết là hồ nước mặn, mặn khoảng chín tới mười lần; nước sông khô đi để lại cặn khoáng; tinh thể muối hình lập phương; USGS: trải hết muối biển lên đất liền dày hơn một trăm sáu mươi mét (thẻ); nguồn của `sea_animals_make_salt`.
- **Bài 3:** phần lớn sóng biển do gió; thuỷ triều do Mặt Trăng và một phần Mặt Trời; phần lớn Vịnh Bắc Bộ mỗi ngày một lần triều; vịnh Fundy chênh khoảng mười lăm tới mười sáu mét; dòng rút, nước triều lên nhanh (ô Cùng người lớn); sóng lừng đi hàng nghìn ki-lô-mét (thẻ); nguồn của `tide_made_by_wind`.
- **Bài 4:** san hô tạo rạn là động vật, tập đoàn nhiều pô-líp; rạn lớn vài mi-li-mét tới vài xăng-ti-mét mỗi năm; nước khoảng hai mươi tới ba mươi độ, thường nông dưới năm mươi mét; san hô nước lạnh ở biển sâu cũng xây rạn; pô-líp bắt thức ăn ban đêm, một khối hàng nghìn tới hàng triệu pô-líp; Great Barrier dài hơn hai nghìn ki-lô-mét, phần đang sống khoảng sáu tới tám nghìn năm; rạn Nha Trang, Côn Đảo được bảo vệ; cỏ biển là thực vật có hoa; cá vẹt tạo cát (chỉ ở `>`); san hô não sống vài trăm năm, có khối tới chín trăm năm (thẻ); nguồn của `coral_is_a_plant`.

### 7. Chỗ chưa chắc

- **Ghép ý chính** tính tay theo `KeyPointPictures.match`; mọi ý chính bài 1–4 chung ít nhất ba từ với ô của mình và hơn ô cùng thứ tự (bảng ở `_topic.md`). Nhờ ios-dev chạy bộ ghép trên gói thật (mục I) để chắc.
- **Số từ EN màn Học** bài 1–4 khoảng ba mươi bốn tới ba mươi tám (quá ba mươi), như #7 (SK-065 Quyết định PM 2). Bài 3 có ô "Cùng người lớn".
- **Câu EN đã đếm tay** (≤ mười từ mỗi câu, kể cả nhãn, lời nhắn, ví dụ). `validate` sẽ báo `age_words_en` nếu sót.
- **Ảnh khó tìm:** cặp ảnh triều cùng chỗ (bài 3); một pô-líp đơn lẻ (bài 4 `q2_polyp`); muối đọng trên hõm đá tự nhiên (bài 2 `explore_dried`, thẻ). Nếu thiếu, designer ghi lệch; chữ bé nghe không đổi chỉ để dễ tìm ảnh.
- **Bài 4 ví dụ "Côn Đảo"**: ticket cho phép (mục B bài 4); Côn Đảo cách bờ xa hơn Lý Sơn, nếu PM áp luật "đảo ven bờ" chặt thì bỏ "Con Dao", giữ "Nha Trang".
- **Câu "Em nghĩ sao?"** bài 1 vẫn là đề xuất schema v1.1 (Ghi chú cho dev bài 1); bài 8 hỏi lại bằng câu Khởi động thường.
- **Thứ tự chạy `ids`:** `_topic.md`, rồi bài 1, 2, 3, 4 (Khởi động bài 2, 3, 4 trỏ bài liền trước), rồi bài 5–8.

## Ghi chú designer (đợt 1: mẫu)

23/11, designer. Đợt này chỉ dựng hai sơ đồ mẫu theo mục E "Xem mẫu trước": bài 1 `explore_trench` và bài 5 `explore_light`. Phiên chính có nhắc mẫu thuỷ triều bài 3, nhưng ticket ghi bài 5, nên làm theo ticket. Sơ đồ triều bài 3 (`explore_tide`) chỉ vẽ khi không có cặp ảnh thật cùng chỗ; nếu phải vẽ thì không "bọc nước phồng", không Mặt Trời. Chưa ghi gì vào `content/`, chưa có ảnh trong `content/images/own/dai-duong/`. File repo đã đổi: `design/illustrations/dai-duong/` (mới) và mục này.

**1. Bộ mảnh biển** (`design/illustrations/dai-duong/sea.mjs`)

Bộ mảnh dùng `r2`, `rng`, `blob`, `poly`, `mix`, `g`, `path`, `circle` từ `../he-mat-troi/lib.mjs`. Không sửa `lib.mjs` và `kit.mjs` của #7. Hai mẫu không cần Mặt Trăng, Trái Đất nên chưa gọi `kit.mjs`; bài 3 sẽ gọi `moon`, `earth` từ đó. Lib #7 thiếu token `nau_dat`, nên `sea.mjs` có `T` riêng bổ sung từ `tokens.json`.

| Mảnh | Hàm | Lớp giấy, màu |
| --- | --- | --- |
| Lớp nước | `waterBands` | mỗi lớp là một tờ giấy phủ từ mép trên xuống đáy khung, mép gợn nhẹ, tờ sẫm đè tờ sáng. Bảy màu `SEA.water`: `gi_dong` pha `giay` (55 %, 30 %), `gi_dong`, `gi_dong` pha `cham` 60 % (xanh lam), `cham`, `cham_deep`, `cham_deep` pha `than_tre` 50 % (gần đen) |
| Mặt nước | `surfaceStrip` (mặt cắt), `waveSurface` (sóng) | dải `gi_dong` mảnh. Sóng là hai hàng ngọn tròn lệch nửa bước (sau `gi_dong`, trước cùng màu lớp nước đầu) |
| Đáy biển | `seabed`, `mountainPts` | bốn lớp chạy theo mặt cắt: lớp mặt (cát `vang_hoe_light` pha `giay_lom_deep` ở bờ và thềm; bùn nâu xám ở đáy sâu), thân `nau_dat`, hai vỉa `nau_dat` pha `muc_bong` (22 %, 50 %). Phần nổi phủ cỏ như đất #7. `mountainPts` cho núi sườn lõm, đỉnh nhọn hoặc tròn |
| Bờ | `hill`, `tree` | đồi vòm hai lớp, cây tán tròn hai lớp, màu đất xanh của #7 |
| Tia nắng | `sunShafts` | dải `vang_hoe_light` xiên nhẹ, mỗi tia ba đoạn giấy trong mờ (55 → 33 → 17 %) rồi tắt. Không gradient |
| Sinh vật | `seaweedClump`, `fish`, `fishSchool`, `squid`, `anglerGlow` | rong mơ vàng nâu xoè nhiều hướng, có phao tròn. Cá nhỏ giấy sáng. Mực nhạt (`giay_lom` pha chút `do_son`), vây thoi, tám tay, hai tua. Cá lồng đèn: thân chỉ sáng hơn nền một chút; chấm `vang_hoe` có hai quầng giấy trong mờ. Không con nào có mắt hay mặt |

Bóng giấy nướng sẵn có hai bộ lọc. Trên nền kem dùng bóng nâu mực `#2A1A08` (như các hình *Đá và đất*). Mảnh nằm trong nước sẫm dùng `paperDeep`, bóng mực đen như #7. Grep SVG mẫu: 0 `stroke`, 0 gradient, 0 `<text>`, 0 `<marker>`; không số, không mũi tên.

**2. Hai mẫu** (JPEG 1024×768, q90; SVG cùng tên bên cạnh)

Chạy từ gốc repo: `node design/illustrations/dai-duong/samples.mjs --out <thư mục>`.
- Bài 1 `explore_trench`: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/samples/bai1-explore_trench-mat-cat-day-bien.jpg`.
  - Thứ tự từ trái sang phải: đất liền (đồi xanh, bãi cát), thềm nông trong nước gỉ đồng sáng, mép thềm dốc, đồng bằng sâu phẳng, núi ngầm đỉnh nhọn (dưới mặt nước khoảng 110 px), đảo núi lửa có ba cây, vực hẹp. Đáy vực cách mép dưới khoảng 52 px, vì luật chủ thể không chạm mép.
  - Nước càng sâu càng sẫm, nên thềm nằm trong nước sáng, đồng bằng trong nước chàm, đáy vực trong nước gần đen.
  - Không người, không tàu, không con vật, không bản đồ.
- Bài 5 `explore_light`: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/samples/bai5-explore_light-lop-sang-toi.jpg`.
  - Dải trời kem, mặt nước có sóng giấy, sáu tia nắng ngắn dần và mờ dần, tắt trong lớp gỉ đồng, trước lớp xanh lam.
  - Lớp trên có rong mơ nổi và đàn bảy cá nhỏ. Lớp giữa (xanh lam) có một con mực nhạt. Lớp dưới cùng chỉ có chấm sáng của cá lồng đèn; thân cá gần như chìm vào nền.
- Tờ kiểm khung: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/samples/kiem-khung-mau.jpg`.
  - Mỗi hàng là một mẫu: ảnh nguyên 4:3 có vạch các khung (đỏ 0,8, vàng 0,89, trắng vuông, xanh 5:2), rồi bốn khung cắt giữa, lấp khung như app (`ContentPicture`, aspect fill).
  - Trong hai mẫu đã thử hai bản rong (bản rủ xuống nhìn như mũi nhọn chỉ xuống) và ba bản mực (bản dọc vây nhọn nhìn như mũi tên; bản vây tròn có dáng không hợp cho trẻ). Đã bỏ các bản đó, giữ rong xoè nhiều hướng và mực nằm chéo, vây thoi như mực thật.

**3. Kết quả kiểm khung**
- **Dọc 0,8 và 0,89 (ô Học):** cả hai mẫu giữ đủ chủ thể. Mọi chủ thể đặt trong x 210–800; khung 0,8 giữ x 205–819.
  - Mặt cắt: đồi nhỏ cách mép trái khoảng 7 px, vách phải của vực cách mép phải khoảng 21 px. Vừa đủ, nhưng sát.
  - Bên trái x 205 chỉ là đất liền kéo dài; bên phải x 819 là đáy phẳng kéo dài.
- **Vuông:** cả hai đọc tốt, còn rộng hơn khung dọc.
- **5:2:** cả hai **mất** phần quan trọng, vì sơ đồ dọc không thể vừa cả khung 0,8 lẫn 5:2.
  - Mặt cắt mất trời, ngọn đảo có cây và đáy vực.
  - Lớp sáng tối mất mặt nước, rong và chấm sáng cá lồng đèn.
  - Brief không dùng hai hình này ở khung 5:2 hay 4:3. Bài nào cần thì phải cắt riêng bản mới; không trỏ `same_as` tới hai sơ đồ này.
- **Đề xuất khi vẽ hết (phiên chính chốt):** xuất bản giao cho ô Học ở **1024×1024**, như #7 `render.mjs`, chứ không 4:3.
  - Ở khung 0,8, ảnh 4:3 bỏ 40 % bề ngang; ảnh vuông chỉ bỏ 20 %.
  - Bề ngang còn lại tăng từ khoảng 614 lên 819 px, nên đồng bằng sâu rộng hơn hẳn. Hiện đoạn đồng bằng dài nhất chỉ khoảng 90 px.

**4. Chỗ không có mũi tên mà vẫn khó đọc (phiên chính, PM xem)**
1. **Bài 1, "đồng bằng rộng, phẳng" (ví dụ 1 ô Vực sâu) đọc yếu nhất.** Khung 4:3 cắt dọc chỉ còn chỗ cho ba đoạn phẳng ngắn giữa các núi. Bé dễ thấy đáy biển toàn núi và vực, ngược với ý "phần lớn đáy sâu là đồng bằng". Không thêm mũi tên; sửa bằng khung vuông (mục 3) và kéo đồng bằng rộng gấp đôi.
2. **Bài 1, núi ngầm và đảo khác nhau chỉ ở chỗ đỉnh có nhô khỏi mặt nước hay không.** Đảo có cỏ, cây nên phân biệt được. Nhưng nếu không có câu nói, bé có thể chỉ thấy "hai ngọn núi". Ô Học riêng (`explore_seamount`, `explore_volcano_island`) là ảnh thật nên đỡ được.
3. **Bài 1, "xa bờ" chỉ đọc từ thứ tự trái sang phải.** Không có gì cho thấy khoảng cách. Câu q4 xếp thứ tự dùng ba thẻ riêng, nên không phụ thuộc vào sơ đồ này.
4. **Bài 5, các lớp màu là dải tách rời.** Bé có thể nghĩ biển thật có sọc. Sơ đồ chỉ nói được "càng sâu càng tối" nhờ màu sẫm dần; câu "Nước càng sâu càng tối" và ví dụ 4 ("biển thật sâu hơn hình vẽ này rất nhiều") phải đi kèm. Bậc màu liền mạch hơn thì cần gradient, mà style E cấm, nên giữ dải.
5. **Bài 5, ánh nắng "đi xuống" chỉ đọc qua tia xiên và tia tắt dần.** Đọc được không cần mũi tên. Nhưng ý "nắng chỉ tới lớp trên" phụ thuộc vào chỗ tia tắt: tia dài nhất dừng ở lớp gỉ đồng sẫm, trước lớp xanh lam có con mực.
6. **Bài 5, chấm sáng ở đáy có thể không được nhận ra là một con cá.** Brief muốn thân chìm vào nền; ở khung 0,8 trên máy, lõi chấm khoảng 9 pt, quầng khoảng 30 pt, thân rất mờ. Ý "con vật tự phát sáng" đã có ở ô `explore_glow` bằng ảnh thật, nên giữ đúng brief.

**Còn chưa chắc**
- Màu lớp nước đầu (`gi_dong` pha `giay` 55 %) hơi xám trên màn sáng. Nếu muốn "gỉ đồng sáng" tươi hơn thì giảm còn 45 %; cần xem trên máy.
- Mặt cắt có phần đất nâu chiếm khoảng nửa dưới khung. Đây là cách vẽ mặt cắt như hình `vo-trai-dat` của *Đá và đất*, nhưng nước chiếm ít chỗ. Nếu phiên chính thấy nặng thì hạ đáy khung, tức kéo đất ra ngoài khung, ở bản vuông.

## Ghi chú designer (đợt 2: ảnh bài 1–4, giấy cắt cả tám bài)

23/11, designer. Phiên chính duyệt hai mẫu đợt 1. Đã sửa theo góp ý:
- khổ ô Học 1024×1024;
- `explore_trench`: đồng bằng sâu rộng gấp đôi, đáy hạ thấp, đảo giữ cây;
- `explore_light`: đầu mực bo tròn, lớp nước trên pha giấy 45 %.

**File repo đã đổi**
- `design/illustrations/dai-duong/`: `sea.mjs` (thêm người nhìn từ sau, đá, sao biển, ốc, cá voi nhìn ngang, băng trôi, đảo tròn, dải đường đi), `render.mjs` (mới, mọi hình giấy cắt), `compose.mjs` (mới, hình ghép bài 2), `svg/` (SVG từng hình).
- `content/images/own/dai-duong/`: 17 JPEG giấy cắt (bên dưới).
- `content/images/composed/dai-duong/vi-sao-nuoc-bien-man.learn.explore.explore_fresh_salty.jpg`.
- `content/images/discoverer/dai-duong/`: `day-bien-co-gi.json`, `vi-sao-nuoc-bien-man.json`, `song-va-thuy-trieu.json`, `ran-san-ho.json` (mới).
- `content/discoverer/dai-duong/_topic.md`: bảng "Danh sách hình giấy cắt" và luật 5 ở mục Quy ước hình.
- Mục này.

**1. Hình giấy cắt** (`node design/illustrations/dai-duong/render.mjs --repo`; JPEG ở `content/images/own/dai-duong/`)

| Bài | File (`<slug>.<khoá>.jpg`) | Khổ | Ghi chú |
| --- | --- | --- | --- |
| 1 | `day-bien-co-gi.learn.explore.explore_trench` | 1024² | mặt cắt đáy biển; vực cách mép khung 0,8 khoảng 35 px |
| 1 | `day-bien-co-gi.q4` | 1024×768 | mặt biển nhìn ngang, không thấy đáy |
| 1 | `day-bien-co-gi.q4.q4_shelf`, `.q4_plain`, `.q4_trench` | 768×1024 | ba thẻ xếp, cắt riêng, không `same_as` |
| 1 | `day-bien-co-gi.vocab.trench` | 1024×768 | bản 4:3 riêng cho thẻ từ (brief cho phép) |
| 2 | `vi-sao-nuoc-bien-man.q2.q2_freeze`, `.q2_dissolve`, `.q2_burn` | 1024² | **lệch brief**, xem mục 3 |
| 2 | `vi-sao-nuoc-bien-man.q2` | 1024×768 | hình câu hỏi q2 (thêm theo phiên chính 23/11): cốc nước trong, không muối, thìa, đá, lửa; cùng cốc, mặt bàn với ba thẻ. Mục `q2` trong `vi-sao-nuoc-bien-man.json` đổi từ `same_as tray_shallows` sang `own`; `images fetch` riêng file này 0 lỗi, 0 lệch khung |
| 3 | `song-va-thuy-trieu.learn.explore.explore_tide` | 1024² | **phương án dự phòng của brief**, xem mục 3 |
| 3 | `song-va-thuy-trieu.learn.explore.explore_grown_up` | 1024² | người lớn và bạn nhỏ nắm tay trên cát khô, vẽ từ sau |
| 5 | `bien-sau-toi-tam.learn.explore.explore_light` | 1024² | các lớp sáng tối |
| 6 | `ca-voi-va-rua-bien-di-xa.learn.explore.explore_migrate` | 1024² | biển lạnh, biển ấm, dải đường đi, ba cá voi mờ dần (vẽ nhìn ngang: bản nhìn từ trên xuống trông như tên lửa, đã bỏ) |
| 6 | `ca-voi-va-rua-bien-di-xa.vocab.migrate` | 1024×768 | bản 4:3 riêng cho thẻ từ `migrate` (thẻ từ Discoverer 4:3; bản vuông cắt 4:3 mất băng trôi và đảo) |
| 7 | `bo-bien-va-vung-trieu.learn.explore.explore_zone` | 1024² | hai khung cùng bờ đá, tảng đá nhọn làm mốc, ngọn nhô khỏi nước cả lúc triều lên |
| 7 | `bo-bien-va-vung-trieu.learn.explore.explore_safe` | 1024² | người lớn và bạn nhỏ ngồi xổm cạnh vũng triều, tay trên đầu gối |

**Cho designer bài 5–8:** thêm các mục `own` sau vào file chọn ảnh, `method: "drawn"`:
- `bien-sau-toi-tam.json`: khoá `learn.explore.explore_light`, file `content/images/own/dai-duong/bien-sau-toi-tam.learn.explore.explore_light.jpg`.
- `ca-voi-va-rua-bien-di-xa.json`: khoá `learn.explore.explore_migrate`, file `…/ca-voi-va-rua-bien-di-xa.learn.explore.explore_migrate.jpg`. Khoá `vocab.migrate` ghi `own` tới `…/ca-voi-va-rua-bien-di-xa.vocab.migrate.jpg`, không `same_as`.
- `bo-bien-va-vung-trieu.json`: khoá `learn.explore.explore_zone` và `learn.explore.explore_safe`, file `…/bo-bien-va-vung-trieu.learn.explore.explore_zone.jpg`, `…/bo-bien-va-vung-trieu.learn.explore.explore_safe.jpg`.

Mọi hình đã kiểm: không `stroke`, không gradient, không `<text>`, không mũi tên. Không vẽ "bọc nước phồng", không vẽ Mặt Trời hay Mặt Trăng trong hình triều. Ô Học xem ở khung 0,8: chủ thể không chạm mép (tờ kiểm ở mục 4).

**2. Ảnh bài 1–4** (4 file chọn ảnh, 177 khoá; khoá dùng lại theo brief giữ `same_as`)

`images fetch` bốn file: **0 lỗi, 0 dòng "Ảnh lệch khung"**, 65 ảnh khác nhau.
- Hình ghép `explore_fresh_salty` (bài 2): đại dương trên, hồ dưới.
- Mọi ảnh Flickr đã mở trang gốc bằng script, đối chiếu đường dẫn giấy phép (CC BY 2.0, CC0): khớp hết.
- Ảnh NOAA đã đọc dòng credit:
  - `explore_seamount` (expl1220, Ring of Fire 2002): không có dòng credit đối tác.
  - `tray_seagrass` (sanc0209): photographer là người của khu bảo tồn NOAA.
  - `seamount_card`: credit "NOAA DeepCAST I Expedition".
  - `tray_reef_fish` (reef4436): Julie Bedford, NOAA PA.
  - `q4_reef` (line1501): Sean Linehan, NOAA NGS.
- Ảnh NOAA đã loại:
  - expl1147: "courtesy of Brooke et al, NOAA-OE, HBOI", có đối tác.
  - line5109: là rừng tảo bẹ Alaska, không phải rạn.
- Không ảnh rawpixel (Openverse trả về nhiều, đã loại). Không ảnh thấy vùng Đông Nam Á từ trên cao.

**3. Lệch brief (designer tự chốt theo chế độ auto)**
1. **Bài 2 q2: cả ba thẻ thành giấy cắt.** Không tìm được ảnh chụp "muối đang tan trong cốc nước" có giấy phép nhận được. Đã tìm trên Commons và Openverse với 6 cụm từ, và thử Category trên Commons. Nếu chỉ vẽ thẻ đáp án thì vi phạm luật "đáp án đúng không là hình vẽ duy nhất", nên vẽ cả ba thẻ.
   - Thẻ `q2_freeze` không dùng ảnh `q1_ice` nữa.
   - Từ `dissolve` theo `q2_dissolve`.
   - Hình câu hỏi `q2` nay cũng là giấy cắt (cốc nước trong, 4:3), nên cả câu một kiểu hình. Thẻ `q2_freeze` đã đối chiếu brief mới ("mấy viên nước đá trong cốc", cốc giữa khung vuông): khớp.
   - **content-editor:** đổi brief ba thẻ sang `[hình vẽ] Giấy cắt style E (SK-066)` cho khớp.
2. **Bài 3 `explore_tide` là giấy cắt** (phương án dự phòng của brief). Lý do loại các cặp ảnh:
   - cặp Hall's Harbour có thuyền làm chủ thể;
   - các ảnh Hopewell Rocks khác góc, khác mùa;
   - không có cặp nào khác cùng chỗ.
   - `tray_high_tide`, `tray_low_tide` là hai ảnh Hopewell Rocks (cùng nơi, khác góc). Ảnh triều lên có tuyết rơi lấm tấm.
3. **Từ `trench` bài 1 và từ `migrate` bài 6** dùng bản 4:3 vẽ riêng (`own`), không `same_as` (brief bài 1 cho phép cắt riêng).
4. **Năm thẻ ba lựa chọn (5:2) dùng ảnh vuông của chủ đề khác:** `w2_salty`, `q1_sea` (`tray_deep_ocean`), `q1_wind` (bài 3), `w1_wind` (bài 4) (`q3_wind`), `q5_icy` (`tray_iceberg`).
   - Đã chép mục nguồn vào file của bài, thêm `crop` 5:2. Không sửa mục gốc, vì chỗ khác dùng bản vuông.
5. **`tray_deep_mud`:** ảnh Ifremer (BIOZAIRE 2, CC BY 4.0 trên Commons), không phải NOAA. Ảnh NOAA tìm được hoặc có credit đối tác, hoặc không thấy đáy bùn.
6. **`q2_pebble` (bài 4):** `same_as` `w1_stone` của `ho-hap/vi-sao-ta-phai-tho` (hòn cuội CC0), như các bài *Đá và đất*. Không có ảnh một viên sỏi xám trên nền trơn hợp lệ.
7. **`tray_high_shore`:** không có ảnh hợp lệ "nước lên sát hàng cây".
   - Dùng ảnh Dennis Beach (Ca-na-đa) lúc triều lên: sóng sát bờ rong và đá.
   - Ảnh Phu-ket chọn lúc đầu đã bỏ, vì trang Flickr gốc 404, không kiểm được giấy phép.
8. **`explore_volcano_island`:** Surtsey đang phun năm 1963 (NOAA NGDC, Commons ghi phạm vi công cộng, credit Howell Williams).
   - Đã cắt bỏ mép cánh máy bay đỏ ở bên trái.
   - Ở khung 0,8, cột hơi nước chiếm nhiều chỗ; nón đảo ở phần dưới bên phải.

**4. Tờ xem nhanh và kiểm khung** (scratchpad, không vào repo)
- Bài 1–4, mỗi khoá một ô, ảnh đã xử lý theo `same_as`:
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/xem-nhanh-day-bien-co-gi.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/xem-nhanh-vi-sao-nuoc-bien-man.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/xem-nhanh-song-va-thuy-trieu.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/xem-nhanh-ran-san-ho.jpg`
- Giấy cắt bài 5–8: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/xem-nhanh-giay-cat-bai5-8.jpg`
- Khung dọc 0,8 (cắt giữa như app):
  - mọi ô Học bài 1–4 và bài 5–8: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/kiem-khung-doc-0-8-o-hoc.jpg`
  - riêng các hình giấy cắt: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/kiem-khung-doc-0-8-giay-cat.jpg`

**Còn chưa chắc**
- `explore_trench`: núi ngầm và đảo vẫn mảnh như cột, vì kéo cao. Đây là đánh đổi để đồng bằng rộng gấp đôi trong khung dọc.
- `tray_fish_school` đã cắt viền đen của ảnh gốc. Ảnh tối hơn các món khác của kệ.
- Một số khoá dùng lại từ chủ đề khác do content-editor chọn, không phải designer. Ví dụ `q1_rock` bài 4 dùng `tray_shore_rocks` của bài *Núi lửa*, có thuyền nhỏ ở xa. Nếu muốn đổi thì sửa ở bài gốc.

## Ghi chú designer (bài 5–8)

23/11, designer (agent, bài 5–8). Phiên chính đổi phân công giữa chừng: tôi chỉ chọn ảnh chụp; giấy cắt của cả tám bài do designer bài 1–4 vẽ, tôi nối mục `own`. Không vẽ hình nào, nên không có `design/illustrations/dai-duong/bai5-8.mjs`. Không sửa `_topic.md`: bảng "Danh sách hình giấy cắt" đã có đủ dòng bài 5–8 (designer bài 1–4 ghi).

**File repo đã đổi**
- `content/images/discoverer/dai-duong/bien-sau-toi-tam.json`, `ca-voi-va-rua-bien-di-xa.json`, `bo-bien-va-vung-trieu.json`, `sinh-vat-phu-du.json` (mới; 47, 46, 49, 48 khoá).
- `content/images/composed/dai-duong/sinh-vat-phu-du.learn.explore.explore_two_kinds.jpg` (mới, hình ghép hai ảnh phóng to).
- Mục này.

**1. Mục `own` đã nối** (`method: "drawn"`, `title` = `alt.en`, file của designer bài 1–4):
- bài 5 `learn.explore.explore_light`; bài 6 `learn.explore.explore_migrate` và `vocab.migrate` (mục `own` riêng, không `same_as`); bài 7 `learn.explore.explore_zone`, `learn.explore.explore_safe`.
- Không còn chỗ `[hình vẽ]` nào ở bài 5–8 ngoài năm hình trên (grep 23/11: bài 5 một, bài 6 một, bài 7 hai, bài 8 không).

**2. Cá lồng đèn, mực phát sáng: không có ảnh hợp lệ, đã thay (phiên chính chốt 23/11)**

Đã tìm (Commons, Openverse, 23/11):
- Cá lồng đèn: Lophiiformes, Ceratioidei, Melanocetus, Gigantactis, Himantolophus, Oneirodes, Linophryne, "Okeanos Explorer anglerfish", "anglerfish lure deep sea". Chỉ có mẫu vật chết (khay, lọ, boong tàu), tranh cổ, hình bài báo. Ảnh sống duy nhất hợp lệ là cá vây chân *Lophiodes* (NOAA Okeanos, PD) nằm trên đáy: không có đốm sáng, nên dùng ở câu "con nào tự phát sáng" là sai.
- Mực: ảnh mực đom đóm là món ăn, hàng ở chợ, mẻ lưới; mực ma cà rồng NOAA (sống, PD) không thấy ánh sáng.

Phiên chính chốt đề xuất của designer; content-editor đổi khoá trong `.md`, designer sửa file chọn ảnh cho khớp, xoá khoá cũ:

| Bài | Khoá cũ | Khoá mới | Ảnh |
| --- | --- | --- | --- |
| 5 | `tray.tray_anglerfish` | `tray.tray_hatchetfish` | `https://commons.wikimedia.org/wiki/File:Hatchetfish_bioluminescence.jpg` (HulloThere, CC BY 4.0): cá rìu biển sâu phát ánh xanh ở bụng; crop vuông. `title` giữ tên nguồn "Hatchetfish bioluminescence" (CC BY bắt buộc), không phải `alt` |
| 5 | `q3.q3_anglerfish` | `q3.q3_hatchetfish` | `same_as` `tray.tray_hatchetfish` (vuông vào thẻ 4:5) |
| 5 | `q3.q3_squid` | `q3.q3_jelly` | `same_as` `learn.explore.explore_glow` (crop 0,85:1, vừa thẻ 4:5) |
| 5 | `vocab.anglerfish` | `vocab.hatchetfish` | `same_as` `tray.tray_hatchetfish` (vuông vào thẻ từ vựng 4:3, lệch ×1,33, dưới ngưỡng 1,6) |
| 5 | `reward.anglerfish_card` | `reward.dumbo_octopus_card` | `https://commons.wikimedia.org/wiki/File:Grimpoteuthis_bathynectes.jpg` (NOAA Okeanos Explorer EX1402, PD): bạch tuộc Dumbo sống bơi trong nước tối, khác góc `explore_cold`; crop vuông quanh con vật |
| 7 | `q3.q3_anglerfish` | `q3.q3_dumbo` | `same_as` `learn.explore.explore_cold` ở bài `dai-duong/bien-sau-toi-tam` |

- Ảnh cá rìu hơi mờ (chụp trong tối); ánh sáng là của chính con cá.
- Sau khi content-editor sửa, `images search --cache-only` bài 5, 7: mọi khoá của bốn bài có mục chọn ảnh, không khoá thừa, mọi `same_as` trỏ đúng.

**3. Lệch brief (designer tự chốt theo chế độ auto)**
1. **`explore_glow` (sứa tự phát sáng):** ảnh NOAA Photo Library expl2285 (Lost City 2005), trang ghi "a lone bioluminescent jellyfish", PD. Credit chung "IFE, URI-IAO, UW, Lost City Science Party; NOAA/OAR/OER": có trường đối tác cùng NOAA, nhưng Commons và NOAA Photo Library ghi PD nên nhận (luật 2 của `_topic.md`); Duy loại thì không còn ảnh sứa tự phát sáng nào. Khung video, con sứa nhỏ: crop chặt chỉ còn khoảng 227×267 px sau `fetch`, nên ở ô Học ảnh mềm. Ảnh khác đều loại: Bathocyroe ("Photo courtesy of Marsh Youngbluth"), sứa lược của Shane Anderson (có chữ ký trên ảnh, ánh đèn chiếu chứ không tự phát sáng), sứa trong bể thuỷ cung, sứa vải trang trí.
2. **`explore_far_below`** là ảnh Ifremer chụp ngước lên mặt nước (nắng ở trên, nước sẫm dần xuống dưới), không phải nhìn xuống. **content-editor:** `alt` "Looking down into deep blue water" nên đổi, gợi ý "Sunlight fading into deep blue water" · "Nắng nhạt dần trong làn nước xanh thẳm" (sửa cả các chỗ dùng lại: bài 5 q1, q3; bài 6 w3; bài 8 q4; bảng Hình dùng chung).
3. **`explore_no_plants` (bài 5), `q5_floor` (bài 8) và `w1` (bài 6)** không dùng `q2_ocean_floor` của *Vỏ Trái Đất*: ảnh đó có san hô, bọt biển màu cam, dễ đọc thành "cây". Dùng `tray_deep_mud` bài 1 (hải sâm trên đáy bùn trơn): `explore_no_plants`, `w1` bài 6 `same_as` thẳng (hình câu `w1` bị app ẩn vì cả ba thẻ từ có hình, nên không cần crop riêng); `q5_floor` chép mục nguồn, crop 5:2. content-editor đã sửa brief, `alt` theo.
4. **`q4_bright`, `q4_dim`** là hai vùng cắt của cùng một ảnh Ifremer (Bretagne): sáng là vùng nắng toả ngay dưới mặt nước, mờ là vùng nước sâu hơn nơi tia nắng nhạt dần; không có cá (brief cho phép). Độ sáng trung bình đo được: 42, 21; thẻ `q4_black` (sứa phát sáng, nền xanh đen) 14. Ảnh loạt khác (Ifremer 913) tối hơn cả `q4_black` nên đã bỏ. **content-editor:** `alt` của `q4_dim` có "with a small fish", ảnh không có cá.
5. **`tray_snow`:** ảnh NOAA tuyết biển nước xanh sáng, không tối như brief.
6. **`explore_drift`** chỉ có krill và giáp xác chân chèo (NOAA fis01016), không có tảo silic. Ảnh tảo silic trộn của NOAA (corp2365) loại vì credit giáo sư Stony Brook.
7. **`tray_copepod`, `q2_fin`** là con vật nước ngọt (giáp xác chân chèo ở ao Estonia; vây cá sheefish ở sông Alaska). Hình chỉ để thấy hình dạng con vật, cái vây; nhãn không nói nơi sống.
8. **`tray_snail`:** ốc tegula lật ngửa trong vũng triều, thấy nắp miệng vỏ đóng kín; không phải ốc nằm trên đá khô như brief.
9. **`tray_nest`:** trang USFWS ghi đây là hố trứng rùa dời chỗ; ảnh chỉ thấy trứng trong hố cát, không tay, không hộp.
10. **`tray_starfish` (sao biển cam, kệ, q3, từ `cling`) và `q1_cling` (sao biển tím, thẻ 5:2 ở q1, q5 bài 7 và w1 bài 8)** là hai ảnh khác nhau: con sao biển cam bị mất cánh ở khung 5:2. Cùng `alt`.
11. **`explore_tough`:** sóng đập đá sẫm, không thấy rõ vẹm, hà.
12. **`q1_float`:** ảnh NOAA dải rong mơ 600×800, crop 5:2 chỉ còn 600×240 px.
13. **`explore_glow_sea`, `glowing_sea_card`:** hai ảnh phơi sáng lâu của cùng tác giả, cùng đảo Norderney, khác góc; ánh cam mờ ở chân trời là đèn rất xa.
14. **`explore_humpback`:** credit NOAA HIHWNMS, không in số giấy phép trên ảnh; đã loại ảnh có in số giấy phép NOAA trên ảnh và ảnh có logo "Ocean Inspiration".
15. **`tray_mussels`:** ảnh NOAA line7059 loại vì credit "Courtesy of Dr. Sophie McCoy"; dùng ảnh CC BY 2.0.
16. **Thẻ 5:2 có mục riêng** (chép nguồn, crop 5:2) khi ảnh gốc vuông hay dọc: bài 5 `w1_river`, `q1_warm`, `q1_cold_dark`, `q1_seaweed`, `q5_turtle`, `q5_clownfish`; bài 6 `q1_food`, `q1_babies`, `q1_eggs`, `q3_turtle`, `q3_dolphin`, `q5_deep`, `q5_here`; bài 7 `q1_cling`, `q4_crack`, `q5_snail`; bài 8 `w1_hermit`, `w1_barnacles`, `q1_sand`, `q1_plankton`, `q5_floor`, `q5_top`. Thẻ `order_sequence` không trỏ hình ghép nào.
17. **`tray_reef`, `q2_reef`, `q1_warm` (bài 5; bài 7 `w1_reef` trỏ tới)** đổi từ ảnh sea fans PNG của *Hô hấp* sang `tray_reef_fish` bài 4 (NOAA reef4436, CC BY 2.0, rạn nông có nắng): Commons trả HTTP 429 liên tục với file PNG đó. `q1_warm` chép mục nguồn, crop 5:2.
18. **Chép từ Explorer** (same_as không sang nhóm tuổi khác): `q3_ice`, `explore_river`, `explore_deep`, `explore_sandy`, `tray_clownfish`, `tray_turtles`, `explore_sahara`, `explore_cave`, `tray_dolphin`, `tray_carp`, `explore_tadpoles`, `explore_rocky`; mục nào cần khung khác thì đổi `crop`, ghi ở `note`.

**4. Nguồn, giấy phép, trang gốc** (mỗi ảnh nguồn một dòng; khoá `same_as` trong bài không ghi lại; "(chép)" là mục chép từ bài khác, xem `note`). Mọi trang gốc đã mở qua API Commons (giấy phép, tác giả, dòng credit, mô tả) và xem ảnh.

**Bài 5** (`bien-sau-toi-tam.json`)

| Khoá | Ảnh | Tác giả · giấy phép | Trang gốc |
| --- | --- | --- | --- |
| `w1.w1_icy` | Arctic ice (chép) | Patrick Kelley · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Arctic_ice.jpg |
| `w1.w1_river` | Song Lo @Nam TpHaGiang'2005 (chép) | BacLuong at Vietnamese Wikipedia · Public domain | https://commons.wikimedia.org/wiki/File:Song_Lo_@Nam_TpHaGiang%272005.jpg |
| `explore_far_below` | Soleil à travers un paysage sous-marin de Bretagne (Ifremer 00378-48922 - 912) | Olivier Dugornay · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Soleil_%C3%A0_travers_un_paysage_sous-marin_de_Bretagne_(Ifremer_00378-48922_-_912).jpg |
| `explore_cold` | Dumbo-hires (cropped) | NOAA Okeanos Explorer · Public domain | https://commons.wikimedia.org/wiki/File:Dumbo-hires_(cropped).jpg |
| `explore_glow` | Expl2285 - Flickr - NOAA Photo Library | IFE, URI-IAO, UW, Lost City Science Party; NOAA/OAR/OER; The Lost City 2005 Expedition. · Public domain | https://commons.wikimedia.org/wiki/File:Expl2285_-_Flickr_-_NOAA_Photo_Library.jpg |
| `tray.tray_kelp`, `q1.q1_seaweed` | MBNMS - kelp forest (28127778655) | National Marine Sanctuaries · Public domain | https://commons.wikimedia.org/wiki/File:MBNMS_-_kelp_forest_(28127778655).jpg |
| `tray.tray_hatchetfish` | Hatchetfish bioluminescence | HulloThere · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Hatchetfish_bioluminescence.jpg |
| `tray.tray_snow` | Marine snow | NOAA National Ocean Service · Public domain | https://commons.wikimedia.org/wiki/File:Marine_snow.jpg |
| `q1.q1_warm` | reef4436 (chép) | NOAA Photo Library · CC BY 2.0 | https://www.flickr.com/photos/51647007@N08/5015135610 |
| `q1.q1_cold_dark`, `q2.q2_deep_sea` | Bathykorus bouilloni (chép) | Kevin Raskoff · Public domain | https://commons.wikimedia.org/wiki/File:Bathykorus_bouilloni.jpg |
| `q2.q2_beach` | Qui Nhon Beach (chép) | Loi Nguyen Duc · CC BY 2.0 | https://www.flickr.com/photos/85675121@N04/7848767300 |
| `q3.q3_silver_fish` | Silver fish flashing in the sunlight | NMFS/Southwest Fisheries Science Center · Public domain | https://commons.wikimedia.org/wiki/File:Jack_mackerel_school.jpg |
| `q4.q4_bright`, `q4.q4_dim` | Soleil à travers un paysage sous-marin de Bretagne (Ifremer 00378-48922 - 910) | Olivier Dugornay · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Soleil_%C3%A0_travers_un_paysage_sous-marin_de_Bretagne_(Ifremer_00378-48922_-_910).jpg |
| `q5.q5_turtle` | Chelonia mydas (green sea turtle) (San Salvador Island, Bahamas) 6 (15561499144) | James St. John · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Chelonia_mydas_(green_sea_turtle)_(San_Salvador_Island,_Bahamas)_6_(15561499144).jpg |
| `q5.q5_clownfish` | Clownfish in an anemone (chép) | Janderk · Public domain | https://commons.wikimedia.org/wiki/File:Common_clownfish.jpg |
| `reward.dumbo_octopus_card` | A pale octopus swimming with ear-like fins | NOAA Okeanos Explorer · Public domain | https://commons.wikimedia.org/wiki/File:Grimpoteuthis_bathynectes.jpg |

**Bài 6** (`ca-voi-va-rua-bien-di-xa.json`)

| Khoá | Ảnh | Tác giả · giấy phép | Trang gốc |
| --- | --- | --- | --- |
| `w1.w1_sand` | Sand close up - Flickr - S. Rae | S. Rae from Scotland, UK · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Sand_close_up_-_Flickr_-_S._Rae.jpg |
| `explore_humpback`, `q1.q1_babies` | A big whale and a baby whale swimming | National Marine Sanctuaries · Public domain | https://commons.wikimedia.org/wiki/File:HIHWNMS_--_Whale_And_Calf_(35991441536).jpg |
| `explore_babies`, `q4.q4_to_sea` | Loggerhead sea turtle hatchlings caretta caretta (chép) | U.S. Fish and Wildlife Service · Public domain | https://commons.wikimedia.org/wiki/File:Loggerhead_sea_turtle_hatchlings_caretta_caretta.jpg |
| `tray.tray_desert` | Erg chebbi sunrise (chép) | JanSuchy · Public domain | https://commons.wikimedia.org/wiki/File:Erg_chebbi_sunrise.jpg |
| `tray.tray_tail` | A whale tail rising from a cold, grey sea | Forest Service Alaska Region, USDA · Public domain | https://commons.wikimedia.org/wiki/File:Humpback_Whale_Tail_Dive_Tongass_HEH_19b_(52502029662).jpg |
| `tray.tray_nest`, `q1.q1_eggs` | Round white eggs in a hole in the sand | Hillebrand Steve, U.S. Fish and Wildlife Service · Public domain | https://commons.wikimedia.org/wiki/File:View_of_loggerhead_sea_turtle_eggs_being_relocated_into_a_new_nesting_cavity.jpg |
| `tray.tray_icy_sea` | Arctic ice (chép) | Patrick Kelley · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Arctic_ice.jpg |
| `tray.tray_tracks` | Turtle tracks across a sandy beach | U. S. Fish and Wildlife Service - Northeast Region · Public domain | https://commons.wikimedia.org/wiki/File:Sea_turtle_crawl_(5343670110).jpg |
| `q1.q1_food` | A swarm of tiny pink shrimp | Jamie Hall · Public domain | https://commons.wikimedia.org/wiki/File:Krill_swarm.jpg |
| `q2.q2_cave` | Phongnhakebang2 (chép) | Genghiskhanviet · Public domain | https://commons.wikimedia.org/wiki/File:Phongnhakebang2.jpg |
| `q3.q3_crab` | Ocypode cursor 1 | Gideon Pisanty ( Gidip ) גדעון פיזנטי · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ocypode_cursor_1.jpg |
| `q3.q3_turtle` | Sea Turtle in Apo Island (chép) | Anna Varona · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Sea_Turtle_in_Apo_Island.jpg |
| `q3.q3_dolphin` | A dolphin jumping out of the sea (chép) | NOAA Photo Library · Public domain | https://commons.wikimedia.org/wiki/File:Anim1069_-_Flickr_-_NOAA_Photo_Library.jpg |
| `q4.q4_hatch`, `vocab.hatch` | Emergence de bébés tortues vertes (Chelonia mydas) (Ifremer 00568-67964) | Jerome Bourjea · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Emergence_de_b%C3%A9b%C3%A9s_tortues_vertes_(Chelonia_mydas)_(Ifremer_00568-67964).jpg |
| `q4.q4_mother`, `q6` | Green sea turtle laying eggs (4202525004) | Peter Wilton · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Green_sea_turtle_laying_eggs_(4202525004).jpg |
| `q5.q5_deep` | Pacific Ocean - panoramio - ---=XEON=--- (1) (chép) | ---=XEON=--- · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Pacific_Ocean_-_panoramio_-_---%3DXEON%3D---_(1).jpg |
| `q5.q5_here` | Qui Nhon Beach (chép) | Loi Nguyen Duc · CC BY 2.0 | https://www.flickr.com/photos/85675121@N04/7848767300 |
| `reward.humpback_whale_card` | A whale with very long white flippers | National Marine Sanctuaries · Public domain | https://commons.wikimedia.org/wiki/File:HIHWNMS_humpback_whale_(48771144812)_(cropped).jpg |

**Bài 7** (`bo-bien-va-vung-trieu.json`)

| Khoá | Ảnh | Tác giả · giấy phép | Trang gốc |
| --- | --- | --- | --- |
| `w3` | Boulders Beach, South Africa (chép) | jeffgreenca · CC0 1.0 | https://commons.wikimedia.org/wiki/File:Boulders_Beach,_South_Africa.jpg |
| `explore_tough` | Waves crashing onto dark rocks | Bonnie Moreland from Oregon, United States · Public domain | https://commons.wikimedia.org/wiki/File:King_tides_and_big_waves,_Shore_Acres,_Oregon_coast_-_Flickr_-_Bonnie_Moreland_(free_images).jpg |
| `explore_hold` | Starfish and snails clinging to a wet rock | NPS · Public domain | https://commons.wikimedia.org/wiki/File:The_ochre_sea_star,_Pisaster_ochraceus,_has_many_color_forms_and_is_a_slow-moving_predator_of_mussels_and_barnacles_when_the_(ed8bf508-155d-4519-3ee3-c2795c11b2ea).jpg |
| `explore_pool` | A rocky pool full of sea life | NOAA Photo Library · Public domain | https://commons.wikimedia.org/wiki/File:Tidal_pool_at_San_Simeon_Point_with_purple_starfish_and_green_sea_anemones_(19590418240).jpg |
| `tray.tray_crab`, `q4.q4_crack` | Crab standing in rock crevice (Niue) | Pseudopanax at English Wikipedia · Public domain | https://commons.wikimedia.org/wiki/File:Crab_standing_in_rock_crevice_(Niue).jpg |
| `tray.tray_carp` | A carp swimming (chép) | Роман АлексеевичЕ · CC0 1.0 | https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D0%BF.jpg |
| `tray.tray_starfish` | Pisaster ochraceus (2806825367) | Ed Bierman from CA, usa · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Pisaster_ochraceus_(2806825367).jpg |
| `tray.tray_mussels` | California Mussels 002 | Sharon Mollerus · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:California_Mussels_002.jpg |
| `tray.tray_hermit` | Pagurus longicarpus 431566839 | Tyler Ekholm · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Pagurus_longicarpus_431566839.jpg |
| `tray.tray_tadpoles` | Tadpoles-338633 (chép) | Huskyherz · CC0 1.0 | https://commons.wikimedia.org/wiki/File:Tadpoles-338633.jpg |
| `tray.tray_snail`, `q5.q5_snail` | Tegula eiseni-basal | peterwchen · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Tegula_eiseni-basal.jpg |
| `tray.tray_barnacles` | Acorn Barnacles | NPS · Public domain | https://commons.wikimedia.org/wiki/File:Acorn_Barnacles_(a536691ceef1440ea0e9dd8b7b034417).jpg |
| `q1.q1_swim` | Oligocottus maculosus 317361085 | Guerric Haché · CC0 1.0 | https://commons.wikimedia.org/wiki/File:Oligocottus_maculosus_317361085.jpg |
| `q1.q1_cling` | A starfish holding on to a wet rock | NPS photo · Public domain | https://commons.wikimedia.org/wiki/File:Pisaster_ochraceus,_Purple_Sea_Star_(8dc9a97e-a715-e773-e385-ab0d8b7699c3).jpg |
| `q1.q1_float` | Loose seaweed floating on the water | Unknown author · Public domain | https://commons.wikimedia.org/wiki/File:Lines_of_sargassum_Sargasso_Sea.jpg |
| `q2.q2_fin` | A fish's fin spread open | USFWSAlaska · Public domain | https://commons.wikimedia.org/wiki/File:Selawik_River_sheefish_(8027389073).jpg |
| `q3.q3_anemone` | Anthopleura xanthogrammica (giant green anemone) (tidal pool at Yaquina Head, Oregon, USA) 7 | James St. John · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Anthopleura_xanthogrammica_(giant_green_anemone)_(tidal_pool_at_Yaquina_Head,_Oregon,_USA)_7.jpg |
| `q4.q4_top` | The bare, sunny top of a rock | Z3lvs · CC0 1.0 | https://commons.wikimedia.org/wiki/File:Pink_granite_boulder_shore,_surf_and_open_sea_at_Ringing_Beach,_Black_Brook_Cove,_Cape_Breton_Highlands_National_Park,_Nova_Scotia.jpg |
| `reward.hermit_crab_card` | Hermit Crab (Pagurus samuelis) (3108615732) | Jerry Kirkhart from Los Osos, Calif. · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Hermit_Crab_(Pagurus_samuelis)_(3108615732).jpg |

**Bài 8** (`sinh-vat-phu-du.json`)

| Khoá | Ảnh | Tác giả · giấy phép | Trang gốc |
| --- | --- | --- | --- |
| `w1.w1_hermit` | Pagurus longicarpus 431566839 | Tyler Ekholm · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Pagurus_longicarpus_431566839.jpg |
| `w1.w1_barnacles` | Many small white barnacles on a rock | NPS · Public domain | https://commons.wikimedia.org/wiki/File:Acorn_Barnacles_(a536691ceef1440ea0e9dd8b7b034417).jpg |
| `explore_drift`, `q1.q1_plankton` | Fis01016 (28136522286) | NOAA Photo Library · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Fis01016_(28136522286).jpg |
| `explore_eaters`, `q6` | A huge blue whale at the top of the sea | NOAA Fisheries/Lisa Conger · Public domain | https://commons.wikimedia.org/wiki/File:Blue-whale.jpg |
| `explore_glow_sea` | Meeresleuchten auf Norderney 01 | Stephan Sprinz · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Meeresleuchten_auf_Norderney_01.jpg |
| `tray.tray_diatoms` | Tiny glassy shapes, magnified many times | Nicholas Wedige · Public domain | https://commons.wikimedia.org/wiki/File:Back_to_the_basics.png |
| `tray.tray_grass` | Thick green grass in the sun | blmcalifornia · Public domain | https://commons.wikimedia.org/wiki/File:Flocking_Back_to_the_Hills_of_Cronan_Ranch_(41210199325).jpg |
| `tray.tray_krill` | A swarm of tiny pink shrimp | Jamie Hall · Public domain | https://commons.wikimedia.org/wiki/File:Krill_swarm.jpg |
| `tray.tray_copepod` | Aerjalgne (Copepoda) | Janek Lass · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Aerjalgne_(Copepoda).jpg |
| `tray.tray_green` | CSIRO ScienceImage 7595 Dunaliella | CSIRO, CSIRO · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_7595_Dunaliella.jpg |
| `q1.q1_sand` | Sand close up - Flickr - S. Rae | S. Rae from Scotland, UK · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Sand_close_up_-_Flickr_-_S._Rae.jpg |
| `q2.q2_fly` | Mewa, flight | Zalasem1 · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Mewa,_flight.jpg |
| `q2.q2_dig` | Ocypode madagascariensis | gailhampshire from Cradley, Malvern, U.K · CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ocypode_madagascariensis.jpg |
| `q4.q4_tuna` | A big tuna swimming in blue water | OAR/National Undersea Research Program (NURP) · Public domain | https://commons.wikimedia.org/wiki/File:Yellowfin_tuna_nurp.jpg |
| `q5.q5_floor` | Campagne BIOZAIRE 2 - Holothurie rampante blanche (Ifremer 00557-66904) (chép) | null · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Campagne_BIOZAIRE_2_-_Holothurie_rampante_blanche_(Ifremer_00557-66904).jpg |
| `q5.q5_top` | Soleil à travers un paysage sous-marin de Bretagne (Ifremer 00378-48922 - 913) | Olivier Dugornay · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Soleil_%C3%A0_travers_un_paysage_sous-marin_de_Bretagne_(Ifremer_00378-48922_-_913).jpg |
| `reward.glowing_sea_card` | Meeresleuchten am Strand Norderneys 02 | Stephan Sprinz · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Meeresleuchten_am_Strand_Norderneys_02.jpg |

**5. Kiểm khung**
- Tờ xem nhanh (scratchpad, không vào repo): mỗi khoá một ô, cắt giữa theo khung app: ô Học ở cả 0,8 và 0,89; kệ 1:1; thẻ ba lựa chọn 5:2; thẻ bốn lựa chọn 4:5; thẻ xếp 0,72; thẻ từ 1:1; từ vựng 4:3; thưởng 1:1; hình câu Đúng/Sai 3:2. Ô đỏ là khoá chưa có ảnh (mục 2). Hình câu hỏi của câu có thẻ hình bị app ẩn nên không vẽ.
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-bien-sau-toi-tam.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-ca-voi-va-rua-bien-di-xa.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-bo-bien-va-vung-trieu.jpg`
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-sinh-vat-phu-du.jpg`
- Hình ghép `explore_two_kinds` 870×1024 (0,85:1): phù du xanh trên, giáp xác chân chèo dưới nằm trọn (nền đen kéo ra hai bên), dải giấy điệp 28 px giữa; ở khung 0,8 và 0,89 không mất chủ thể.
- Không thẻ `order_sequence` nào trỏ hình ghép. Các thẻ xếp (bài 5 q4, bài 6 q4, bài 8 q4) là ảnh dọc 0,72–0,85 hoặc ảnh vuông.

**6. `images fetch`** (từng file, lượt cuối 23/11 sau khi đổi khoá cá rìu, bạch tuộc Dumbo, `q3_jelly`, `q3_dumbo`, bài 6 `w1`)
- **0 lỗi giấy phép, 0 dòng "Ảnh lệch khung"** ở cả bốn file; mọi `same_as` (cả sang bài khác) hợp lệ.
- Bài 6: exit 0, đủ ảnh.
- Bài 5, 7, 8 còn **5 ảnh `KHÔNG DÙNG` chỉ vì HTTP 429** của upload.wikimedia.org (Commons chặn theo đợt; cùng IP với các phiên khác; mỗi ảnh thử lại 3 lần × 120 s): bài 5 `reward.dumbo_octopus_card`; bài 7 `learn.explore.explore_hold`, `tray.tray_snail`, `q5.q5_snail`; bài 8 `q2.q2_dig`. Giấy phép năm ảnh này đã kiểm qua API Commons lúc chọn. **Phiên chính:** chạy lại `images fetch` cho ba file đó khi Commons hết chặn; không cần sửa file.
- "Kiểm tay" hai ảnh Openverse/Flickr: Qui Nhon Beach (chép từ Explorer, designer SK-058 đã mở trang 19/11) và reef4436 (trang Flickr ghi CC BY 2.0, đã mở 23/11).
- Cảnh báo tên tác giả: Openverse ghi "Nguyen Duc Loi", mục Explorer ghi "Loi Nguyen Duc" (giữ như mục gốc).

**Còn chưa chắc**
- `explore_glow` mềm ở ô Học (mục 3.1). Nếu Duy muốn ô này nét, phương án: đổi con vật của ô thành cá rìu biển sâu (cũng mờ) hoặc dùng sơ đồ giấy cắt cho ô đó (ô Học không bị luật một kiểu hình của câu, kệ).
- Dòng credit `explore_glow` có trường đối tác cùng NOAA (mục 3.1).
- Ảnh cá rìu biển sâu (`tray_hatchetfish`) hơi mờ ở ô kệ và thẻ 4:5.

## Tester vòng 1

23/11/2026, tester. Vòng này **không kiểm gói, không chạy app** (Commons 429, còn 5 ảnh chưa vào cache; phiên chính dặn). Không sửa `.md`, JSON, ảnh nào; chỉ ghi vào mục này.

Script và log ở scratchpad `…/scratchpad/sk066-tester/`: `chk.py` (cấu trúc quiz, DOK, từ vựng, số từ EN), `ban.py` (chữ cấm mục B luật 4), `kp.py` (bộ ghép ý chính của app, dịch từ `KeyPointPictures.match`), `img.py` (khoá md ↔ JSON, `same_as`, một câu một kiểu hình, hình câu hỏi trùng lựa chọn), `leak.py` (`alt` câu hỏi lộ đáp án), `api.sh` (Commons API).

### Đã chạy, đạt

| Kiểm | Lệnh | Kết quả |
| --- | --- | --- |
| `validate` | `node tools/content-cli/src/cli.ts validate content` | `147 file markdown (19 topic, 128 bài) · 0 lỗi · 136 cảnh báo · syllabus (3 nhóm, 40 chủ đề, 317 bài; 117 bài có lesson_id)`. `dai-duong`: 11 cảnh báo, **toàn bộ** là `md_needs_check`, 0 mã khác |
| Quiz 8 bài | `chk.py` | 0 lỗi. Mỗi bài DOK đúng dãy **1·1·2·2·2·3**, câu 1 DOK 1, ≥ 3 format, đúng 1 câu misconception và luôn là **q6 `speaker: na`**; số lựa chọn trong khoảng; đủ `hint`, `explanation_correct`, `explanation_wrong`, `feedback` lựa chọn sai, `feedback_true/false`; từ vựng 3–4 `core`, tổng 4–8 |
| Câu EN ≤ 10 từ | `chk.py` | 0 câu quá 10 từ trên chữ bé nghe (bỏ dòng `>`, `brief`, `alt`) |
| Khởi động | `chk.py` + tính giãn cách theo `syllabus.json` | 8 bài × 3 câu, DOK 1, **mọi câu có `recall_from`**; không câu nào trỏ bài Explorer. Giãn cách (số bài cách): hôm trước = 1 (bài 2–8); một tuần = 7, 9, 9, 5, 5, 7 (bài 3, 4, 5, 6, 7, 8) và 10 (bài 1 w1); rất xa = 44, 45, 27, 32, 37, 23 → **cả chủ đề đủ ba mốc** |
| Chữ cấm | `ban.py` (72 mẫu của mục B luật 4) | 0 chỗ thật. Bài 3: 0 "gravity", "trọng lực", "lực hấp dẫn", "twice a day", "hai lần mỗi ngày", "two high tides"; thuỷ triều nói đúng "The Moon pulls on the sea." · "Mặt Trăng kéo nước biển." (ý chính 3, ô `explore_moon`, q3, q6) |
| Ghép ý chính | `kp.py` chạy đúng thuật toán `LessonRecap.swift` | 24/24 ý chính ghép đúng ô của nó, điểm 4–8; ô đứng cùng thứ tự luôn thấp điểm hơn. Không dòng nào "yếu" (≥ 2 từ) |
| Key misconception | `grep -h '^misconception:' content/discoverer/*/*.md \| sort \| uniq -d` | rỗng |
| `multi_choice` | đếm tay + `validate` | 3/5, 2/5, 1/4, 2/4, 2/4, 1/3, 3/4, 3/4 — không số nào quá một nửa số câu; `multi_choice_correct_spread` (mức `error`) không báo |
| An toàn (G3) | grep | chỉ ở `explore_grown_up` (bài 3) và `explore_safe` (bài 7); 0 câu Khởi động, Quiz nào hỏi an toàn |
| Khoá hình | `img.py` | 0 khoá md thiếu mục JSON, 0 khoá JSON thừa, 0 `same_as` gãy, 0 vòng lặp |
| Một câu, một kệ, một kiểu hình | `img.py` | Đạt. Chỗ duy nhất "lệch" máy báo là `q1_moon` (hình ghép ảnh trăng đệm nền đen của #7) đứng cạnh ảnh chụp — vẫn là ảnh chụp, không phải hình vẽ |
| Hình câu hỏi trùng lựa chọn | `img.py` | 0 chỗ |
| `alt` câu hỏi lộ đáp án | `leak.py` | 0 chỗ (một dòng trùng từ "deep" ở bài 5 q3 là ngẫu nhiên) |
| Đổi khoá 23/11 | grep | **0 sót**: không còn khoá `tray_anglerfish`, `q3_anglerfish`, `vocab.anglerfish`, `anglerfish_card`, `q3_squid` ở `.md`, JSON, `_topic.md`. "Cá lồng đèn" chỉ còn ở `05:216–217` (ví dụ 1 ô Phát sáng), bảng Tên gọi và các dòng `>` — đúng yêu cầu |
| Giấy cắt style E | `grep` 18 SVG `design/illustrations/dai-duong/svg/` | 0 `stroke=`, 0 `<text>`, 0 `linearGradient`/`radialGradient`, 0 `<marker>`. 18 SVG ↔ 18 JPEG ở `content/images/own/dai-duong/` khớp tên từng file. Không hình nào vẽ Trái Đất, bản đồ, bờ biển thật |
| Giấy phép | đọc 123 mục có `license` ở 8 file chọn ảnh | CC BY 2.0 ×48, Public domain ×43, CC BY 4.0 ×18, CC0 1.0 ×8, CC BY 3.0 ×6. **0 BY-SA, 0 NC, 0 ND, 0 rawpixel.** Chỉ một mục có credit đối tác: `explore_glow` |
| Mẫu mở lại trang gốc (API Commons / Flickr) | `api.sh` | `Expl2285` (explore_glow): PD, hạng mục **PD US NOAA**, credit "NOAA Photo Library" Flickr → **nhận được** theo luật 2 của `_topic.md`; `Hatchetfish bioluminescence`: CC BY 4.0, own work; `Fis01016` (`explore_drift`): CC BY 2.0, ảnh của Dr. Jeff Napp **NOAA/NMFS/AFSC** (người của NOAA, không phải đối tác ngoài) → nhận được; `Back to the basics` (`tray_diatoms`): ảnh kính hiển vi đồng tiêu thật, PD-author-FlickrPDM → **không phải hình vẽ**, không phá luật một kiểu hình; `Common clownfish` (`q5_clownfish`): PD-user, hạng mục "Underwater organisms at the Great Barrier Reef" → **không phải cá nuôi bể**; `Krill swarm`: PD US NOAA. Flickr reef4436 (`tray_reef_fish`, `q1_warm`): trang trả `license 4` = **CC BY 2.0** |
| SK-065 chạy lại | `sk065-tester/chk.py`, `sk065-tester/ban.py` trên `content/discoverer/he-mat-troi` | **0 lỗi cấu trúc, 0 chữ cấm** |
| F1 | đọc `he-mat-troi/_topic.md` | Còn mở 1, 3, 4 đã đánh dấu *(xong 23/11)*; không còn chuỗi "phiên chính gom vào bảng này"; dòng `q1_moon` đã tả hình ghép đệm nền đen 1,6:1 |
| F2 | đọc bài 3, 4 của #7 | `tray_lantern` số ít ở cả `label.en`, `label.vi`, `alt.en`, `alt.vi`, brief bài 3 |
| F3 | đọc `thoi-tiet-va-thien-tai/02` | `q1_tall` `alt` mới "A dark storm cloud pouring rain" · "Đám mây giông tối sẫm đang trút mưa" |
| Mục G | đọc `content/TEMPLATE.md` | Có đoạn "Khung ảnh, ghép ý chính, nguồn ảnh" đủ **năm** luật, đặt cuối đoạn **Hình**; danh sách chủ đề cho phép giấy cắt đã thêm "Discoverer #8 *Đại dương* (SK-066)" |
| Ghi công Hubble | `content/.build/pack/catalog/v1/manifest.json` | `credit.author` = **"NASA, ESA, and The Hubble Heritage Team (STScI/AURA)"**, đủ chữ. Màn "Nguồn hình" trên máy **chưa kiểm** (vòng này không chạy app) |

### Lỗi chặn

1. **chặn · `content/discoverer/dai-duong/05-bien-sau-toi-tam.md:560–566` (thẻ `q4_dim`) và `content/images/discoverer/dai-duong/bien-sau-toi-tam.json` `q4.q4_dim`** — thẻ "nước xanh thẫm, mờ tối ở tầng giữa" lại **thấy mặt biển và Mặt Trời**. Tái hiện: mở `content/.images/5b9d47c4d30d….jpg` (640×889, là bản đã xử lý của `q4_dim`): một phần ba trên là quầng nắng chói xuyên mặt nước. Cùng ảnh gốc (Ifremer 00378-48922-910) với `q4_bright`, chỉ khác vùng cắt. Mong đợi: brief ghi "không thấy mặt nước, không thấy đáy"; thẻ giữa của câu xếp thứ tự phải đọc ra "tầng nước giữa". Thực tế: thẻ dạy ngược ý chính một (nắng chỉ tới lớp trên), và `alt` "Dim, dark blue water" · "Làn nước xanh thẫm, mờ tối" bỏ sót Mặt Trời nên VoiceOver tả sai ảnh. Đề xuất: cắt lại `q4_dim` lấy vùng nước giữa không có quầng nắng (ảnh gốc còn phần dưới), hoặc theo phương án thay đã ghi trong bài (cả câu q4 sang giấy cắt, ba thẻ cắt dọc từ bộ mảnh `explore_light`).
2. **chặn · `content/images/own/dai-duong/bo-bien-va-vung-trieu.learn.explore.explore_safe.jpg` (ô `explore_safe`, `07-bo-bien-va-vung-trieu.md:241–254`)** — hình giấy cắt vẽ **bãi cát phẳng**, vũng nước nằm trên cát, chỉ có hai hòn đá nhạt ở xa. Tái hiện: mở file JPEG trên. Mong đợi (brief dòng 247 và bốn ví dụ của chính ô: "go onto the rocks only with a grown-up", "wet rocks are very slippery"): người lớn và bạn nhỏ ngồi xổm **trên bờ đá khô**, vũng triều trong hõm đá. Thực tế: ô an toàn duy nhất của bài minh hoạ ngược chữ của nó; bé nhìn hình sẽ hiểu vũng triều nằm trên cát. Đề xuất: designer vẽ lại nền thành mặt đá (dùng lại mảnh đá của `explore_zone`), vũng nước nằm trong hõm đá.
3. **chặn · `content/images/discoverer/dai-duong/bien-sau-toi-tam.json` `learn.explore.explore_glow`** — ảnh sau khi cắt chỉ **227×267 px**, mà được dùng ở **năm** chỗ của bài 5: ô Học `explore_glow`, món kệ `tray_glow_jelly`, lựa chọn `q3.q3_jelly`, thẻ xếp `q4.q4_black`, từ vựng `vocab.glow`. Tái hiện: `sips -g pixelWidth -g pixelHeight content/.images/2ecc68e633e0….jpg` → 227×267; `grep` `same_as` trong file JSON cho năm khoá trên. Mong đợi: ảnh đủ nét ở ô Học (ô Học xuất 1024, iPhone 16 hiện khoảng 1170 px thật) — chính pipeline đặt ngưỡng `MIN_EDGE = 600` cho ảnh nguồn (`tools/content-cli/src/images/sources.ts:12`). Thực tế: ảnh phóng lên 4–5 lần ở ô Học, lại là ảnh của **ý chính ba** nên còn hiện ở màn Tổng kết. Đề xuất (Duy hoặc PM chốt, designer đã nêu hai phương án ở "Còn chưa chắc"): (a) ô Học `explore_glow` dùng sơ đồ giấy cắt, giữ ảnh sứa cho thẻ nhỏ; hoặc (b) nới vùng cắt quanh con sứa để ảnh ra ít nhất 600 px cạnh dài, chấp nhận nền tối rộng hơn; và không dùng cùng một ảnh cho cả `q3.q3_jelly` lẫn `q4.q4_black`.

### Nên sửa

4. **nên sửa · brief "Dùng lại hình `explore_reef`" không còn khớp ảnh thật, 4 chỗ** — `05-bien-sau-toi-tam.md:347` (`tray_reef`), `:396` (`q1_warm`), `:445` (`q2_reef`), `07-bo-bien-va-vung-trieu.md:81` (`w1_reef`). Tái hiện: `img.py`; brief ghi "Dùng lại hình `explore_reef` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`" (ảnh `Sea_fans_coral_reef_Pagan_2022.png`), JSON trỏ `tray_reef_fish` của bài 4 (`5015135610_baf5917cfd_b.jpg`, NOAA reef4436). Mong đợi: brief và mục chọn ảnh chỉ cùng một ảnh (TEMPLATE, đoạn **Dùng lại hình**). Đề xuất: content-editor đổi brief thành "Dùng lại hình `tray_reef_fish` ở bài `dai-duong/ran-san-ho`" và chép lại dòng từ khoá; ghi lý do đổi (Commons 429 với file PNG) ở dòng `>`.
5. **nên sửa · brief "Dùng lại hình `tray_starfish`" không khớp ảnh thật, 3 chỗ** — `07-bo-bien-va-vung-trieu.md:422` (`q1_cling`), `:624` (`q5_starfish`), `08-sinh-vat-phu-du.md:64` (`w1_starfish`). JSON dùng ảnh **sao biển tím** (`Pisaster_ochraceus,_Purple_Sea_Star…`), brief trỏ ảnh **sao biển cam** (`Pisaster_ochraceus_(2806825367)`). Hệ quả thêm: trong cùng bài 7, q3 hiện con sao biển cam còn q1, q5 hiện con tím, hai ảnh dùng chung một `alt` "A starfish holding on to a wet rock"; bé dễ hiểu là hai con khác loài. Đề xuất: brief ghi rõ "ảnh khác, cắt riêng bản 5:2" (như designer đã ghi ở ticket mục 3.10), hoặc thống nhất một con cho cả bài.
6. **nên sửa · `08-sinh-vat-phu-du.md:612` (`q5_top`)** — brief "Dùng lại hình `q4_bright` ở bài `dai-duong/bien-sau-toi-tam`" nhưng JSON dùng khung **913** của loạt Ifremer, không phải **910** của `q4_bright`. Ảnh thật vẫn đúng ý (nắng xuyên mặt biển) nên chỉ là lệch brief. Đề xuất: brief ghi "ảnh khác cùng loạt, cắt 5:2".
7. **nên sửa · brief "Dùng lại hình …" nhưng JSON là bản vẽ riêng** — `01-day-bien-co-gi.md:651` (`vocab.trench` → bản 4:3 `day-bien-co-gi.vocab.trench.jpg`, brief chỉ ghi "Dùng lại hình `q4_trench`."), `06-ca-voi-va-rua-bien-di-xa.md:645` (`vocab.migrate` → `ca-voi-va-rua-bien-di-xa.vocab.migrate.jpg`, brief "Dùng lại hình `explore_migrate`."). TEMPLATE luật 2 của đoạn mới đòi brief ghi "cắt riêng bản 4:3". Đề xuất: thêm chữ đó vào hai brief.
8. **nên sửa · `05-bien-sau-toi-tam.md:344–345` (`tray_snow`)** — `alt` "Tiny white bits sinking through dark water" · "…chìm dần trong **nước tối**", ảnh thật là **nước xanh sáng** (`content/.images/c9e356d36803….jpg`, 720×720), và các vệt trắng toả ra từ tâm khung (khung quay tiến tới) nên không đọc ra "chìm xuống". Đề xuất: sửa `alt` thành nước xanh sáng; nếu muốn giữ ý "chìm", tìm ảnh khác hoặc đổi nhãn.
9. **nên sửa · `content/images/own/dai-duong/ca-voi-va-rua-bien-di-xa.learn.explore.explore_migrate.jpg`** — hình nhìn **từ trên cao xuống mặt biển** nhưng có một **Mặt Trời giấy có tia nằm trong mặt nước** ở góc dưới phải (SVG: tâm 862,894, tia xa nhất x = 910). Bé sẽ đọc ra "một vật tròn vàng nổi trên biển". Brief dòng 175 có xin "mặt trời giấy nhỏ ở góc" nên đây là lỗi brief + hình. Thêm: ở khung dọc 0,8 (giữ x 102–922) tia Mặt Trời chỉ cách mép phải **11 px**, sát hơn luật khung 4. Đề xuất: bỏ Mặt Trời, thể hiện "biển ấm" bằng màu nước và đảo; hoặc dời vào trong x ≤ 880.
10. **nên sửa · `05-bien-sau-toi-tam.md` câu q3 (dòng 470–520)** — hai đáp án **đúng** `q3_hatchetfish` và `q3_jelly` là hai vệt sáng xanh rất giống nhau trên nền đen (xem `preview-bien-sau-toi-tam.jpg`, hàng thẻ 4:5), hai đáp án sai là Mặt Trăng sáng trắng và đàn cá bạc. Bé chọn được bằng "hai ô tối xanh" mà không cần hiểu. Thêm nữa, chỉ hai `alt` đúng có chữ "glowing" ("A small fish glowing blue in the dark", "A small jellyfish glowing in dark water") → VoiceOver đọc thẳng đáp án. Đề xuất: đổi một trong hai đáp án đúng sang con vật phát sáng trông khác hẳn (ví dụ `explore_glow_sea` của bài 8, hoặc bạch tuộc Dumbo không hợp), và bỏ chữ "glowing" khỏi `alt` của hai lựa chọn đúng (tả hình dạng, màu nền thay vì hành động phát sáng).
11. **nên sửa · `07-bo-bien-va-vung-trieu.md:192` (`explore_tough`, dùng lại ở q1)** — ảnh duy nhất **đen trắng** của cả chủ đề (King tides, Shore Acres, Bonnie Moreland). Brief đòi thấy "vẹm đen và hà trắng" phủ đá, ảnh không thấy (designer đã ghi lệch ở mục 3.11). Đề xuất: tìm ảnh màu sóng đập bờ đá có vẹm, hà; nếu giữ, sửa brief và ghi lý do dùng ảnh đen trắng.
12. **nên sửa · `01-day-bien-co-gi.md` thẻ thưởng `seamount_card`** — ảnh là "Squat Lobsters on Black Coral" (một cây san hô đen trên đá, hai con tôm): **không thấy núi ngầm** nào, trong khi tên thẻ là "Seamount · Núi ngầm". `alt` "A tall deep-sea coral on a seamount" khẳng định "on a seamount" mà hình không cho thấy. Đề xuất: đổi ảnh sang một sườn núi ngầm (như `explore_seamount`, cắt khác), hoặc đổi tên thẻ sang "San hô biển sâu" và sửa `fact` theo.
13. **nên sửa · `03-song-va-thuy-trieu.md` cặp `tray_high_tide` / `tray_low_tide` (và `q5_high`, `q5_low`, `vocab.high_tide`, `vocab.low_tide`)** — hai ảnh Hopewell Rocks khác mùa: ảnh triều lên **xám, có tuyết rơi lấm tấm**, ảnh triều xuống **nắng, đá đỏ, trời xanh**. Tái hiện: `review/xem-nhanh-song-va-thuy-trieu.jpg`. Bé phân nhóm "Triều lên / Triều xuống" bằng thời tiết, không bằng mực nước; các chấm tuyết còn dễ đọc thành mưa trong một bài nói về gió và sóng. Đề xuất: tìm cặp cùng mùa, hoặc dùng hình giấy cắt `explore_tide` (đã có, hai khung cùng cảnh) cho cả cặp kệ và câu q5.
14. **nên sửa · `04-ran-san-ho.md` từ vựng `algae`** — `same_as learn.explore.explore_warm` (ảnh rạn san hô nắng), `alt` "A sunny reef in clear, shallow water". Thẻ dạy từ "algae · tảo" mà không thấy tảo. Đề xuất: dùng ảnh tảo phóng to (bài 8 đã có `tray_green`, `tray_diatoms`) hoặc đổi từ `extra`.

### Góp ý

- `explore_trench` (bài 1): đất nâu chiếm hơn nửa khung; "đồng bằng sâu rộng, phẳng" chỉ còn một dải ngắn giữa hai mũi nhọn, nên bé dễ đọc ra "đáy biển toàn núi và vực" — ngược ô Vực sâu. Núi ngầm và đảo mảnh như cột. Designer đã ghi là đánh đổi; PM xem có cần kéo rộng đồng bằng thêm lần nữa không.
- `q1_rain` bài 3 (thẻ 5:2, dùng lại của *Núi lửa*): chủ thể trong khung là **căn nhà gỗ**, mưa rất khó thấy ở cỡ thẻ; đứng cạnh "gió" và "Mặt Trăng" thì lựa chọn "mưa" không đọc được bằng hình.
- `q1_rock` bài 4 (dùng lại `tray_shore_rocks` của *Núi lửa*): có **vài chiếc thuyền** ở xa trên mặt nước. Không phải chủ thể nên chưa phạm luật, nhưng #8 đã cấm tàu thuyền làm chủ thể; nếu đổi thì sửa ở bài gốc.
- `w1_moon` bài 4: đáp án **đúng** là ô duy nhất nền đen (hình ghép đệm nền đen) giữa hai ảnh màu — bé có thể chọn theo "ô khác hẳn". Ở bài 3 q1 thì chính ô đó lại là đáp án **sai**, nên không thành quy luật; chỉ lưu ý.
- `explore_safe` và `explore_grown_up`: gần nửa khung trên là nền trống (trời kem), chủ thể dồn xuống đáy khung; ở khung 0,8 vẫn đọc được nhưng loãng.
- `explore_light` (bài 5): các tia nắng là những dải giấy mờ chạy thẳng đứng, ở cỡ ô Học trông gần như **cột dọc**; xem thử trên máy khi chạy được.
- `tray_hatchetfish` (bài 5, dùng ở kệ, q3, từ `hatchetfish`): ảnh 717×717 nhưng là vệt sáng xanh nhoè, **không nhận ra là con cá**. Thẻ từ vựng dạy chữ "hatchetfish · cá rìu" bằng một vệt sáng.
- `q1_bubbles` bài 8: nhãn "air bubbles · bọt khí" trên ảnh bọt khí xanh rất đẹp nhưng bắt mắt hơn hẳn hai ô còn lại (cát, phù du); xem có hút chọn sai không khi chạy thử.
- `nước biển dâng`: 9 dòng ở bài 3, 4 trùng chuỗi cấm "sea level rise · nước biển dâng", nhưng ngữ cảnh đều là "nước biển dâng lên rồi rút xuống" (triều). **Không phải lỗi**; ghi lại để lần sau grep tự động không báo nhầm.
- `06-ca-voi-va-rua-bien-di-xa.md:221–222` "scientists still study…" · "các nhà khoa học vẫn đang tìm hiểu…": đúng gợi ý ticket mục B bài 6, nhưng là tên nghề (G2). PM xác nhận giữ.
- Thẻ `q4_black` (bài 5) và lựa chọn `q3_jelly` dùng **cùng một ảnh** trong cùng một bài quiz: khi chữa xong lỗi chặn 3 thì tách luôn hai chỗ này.

### Chưa kiểm vòng này

- **Gói và app:** `build`, `check-pack`, chạy thử iPhone 16, màn Tổng kết, màn Nguồn hình trên máy, bộ thẻ "Thẻ đại dương" (Commons 429, phiên chính dặn không chạy).
- **Năm ảnh chưa vào cache vì 429:** bài 5 `reward.dumbo_octopus_card`; bài 7 `learn.explore.explore_hold`, `tray.tray_snail`, `q5.q5_snail`; bài 8 `q2.q2_dig` → chưa xem được ở khung thật, chưa đối chiếu `alt`.
- **Đối chiếu `[CẦN KIỂM]`** với nguồn mở (NOAA Ocean Service, NOAA Ocean Exploration, USGS) và **bảng G1–G5 đầy đủ cho 8 bài**: để vòng 2 (vòng này chỉ rà G2, G5 bằng grep: 7 ví dụ Việt Nam, cả 7 đều đứng cạnh ví dụ nơi khác — Lý Sơn cạnh Ha-oai, Ai-xơ-len; bãi biển Việt Nam cạnh Ca-na-đa; Nha Trang, Côn Đảo cạnh Ô-xtrây-li-a, Ca-ri-bê, Biển Đỏ; Côn Đảo cạnh Cô-xta Ri-ca, nước Úc; miền Trung cạnh Bắc Mỹ, châu Âu, Nam Phi; Việt Nam cạnh Man-đi-vơ, Pu-éc-tô Ri-cô).
- **Mở trang gốc từng ảnh:** vòng này mở **6 trang mẫu** (ưu tiên các ảnh designer ghi "chưa chắc") trên tổng 123 mục có giấy phép; 429 nên không dồn yêu cầu.

## Designer sửa vòng 1

23/11, designer, theo "Tester vòng 1" lỗi 2, 3, 9, 12, 13, 14. Khoá giữ nguyên.

**Chạy lại:**
- Hình vẽ: `node design/illustrations/dai-duong/render.mjs --repo`.
- `images fetch` từng file `day-bien-co-gi.json`, `vi-sao-nuoc-bien-man.json`, `song-va-thuy-trieu.json`, `ran-san-ho.json`: mỗi file 0 lỗi, 0 lệch khung.
- Không sửa file chọn ảnh bài 5–8.

**Kiểm khung:** tờ kiểm khung dọc 0,8 cho ba hình vẽ lại ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/review/kiem-khung-doc-0-8-sua-vong1.jpg`.

| Lỗi | Khoá · file | Đã làm | Nguồn · giấy phép | `alt` đề xuất (content-editor chép vào md) |
| --- | --- | --- | --- | --- |
| 2 | bài 7 `explore_safe` · `content/images/own/dai-duong/bo-bien-va-vung-trieu.learn.explore.explore_safe.jpg` | Vẽ lại nền là **bờ đá**, bỏ bãi cát. Sát mép nước là dải đá ướt sẫm có rong (trơn). Gần người xem là các phiến đá khô sáng góc cạnh. Vũng triều nằm trong hõm đá, có sao biển và ốc. Trời thu hẹp. Vẫn giữ hai người ngồi xổm quay lưng như brief dòng 247. Lệnh phiên chính ghi "Không người"; tôi hiểu là không ai dưới nước, vì brief và ý chính của ô cần hai người. Nếu muốn bỏ người thì báo. | giấy cắt, Science Kids | giữ nghĩa, thêm "đá": "A grown-up and child by a tide pool on the rocks" · "Người lớn và bạn nhỏ ngắm vũng triều trên bờ đá" |
| 3 | bài 5 `explore_glow` · **file mới** `content/images/own/dai-duong/bien-sau-toi-tam.learn.explore.explore_glow.jpg` (1024×1024) | Giấy cắt: nền nước chàm gần đen (hai lớp). Một con cá nhỏ thân dẹt có hàng tám đốm sáng xanh nhạt dọc bụng. Một con sứa dù trong mờ, vành có đốm sáng vàng hoè, xúc tu mảnh. Thêm hai đốm sáng xa và chấm sáng li ti. Không chữ, mũi tên, gradient, viền. Chủ thể trong x 150–880. **Designer bài 5–8** nối mục `own` cho khoá `learn.explore.explore_glow`. Các khoá đang `same_as` ảnh sứa cũ (`tray_glow_jelly`, `q3_jelly`, `q4_black`, `vocab.glow`) phải tách sang ảnh chụp riêng, vì kệ và câu hỏi phải một kiểu hình. | giấy cắt, Science Kids | "Deep-sea animals with glowing spots in the dark" · "Con vật biển sâu có đốm sáng trong bóng tối". Brief mới: `[hình vẽ] Giấy cắt style E (SK-066)…` như mô tả bên trái |
| 9 | bài 6 `explore_migrate` và `vocab.migrate` · `ca-voi-va-rua-bien-di-xa.learn.explore.explore_migrate.jpg`, `ca-voi-va-rua-bien-di-xa.vocab.migrate.jpg` | Bỏ Mặt Trời có tia. Biển ấm chỉ còn màu nước gỉ đồng sáng và đảo tròn. Dời điểm đầu dải đường đi vào trong. Ở khung 0,8 mọi chủ thể cách mép ≥ 35 px. | giấy cắt, Science Kids | giữ "Whales swimming from a cold sea to a warm sea"; content-editor bỏ "mặt trời giấy nhỏ ở góc" khỏi brief dòng 175 |
| 12 | bài 1 `reward.seamount_card` | Đổi ảnh. Ảnh mới thấy rõ sườn đá sẫm của núi ngầm, phủ vườn san hô biển sâu (quạt biển hồng, san hô tre), nền tối. Ảnh không có chữ, chấm laser hay cánh tay máy. Khác ảnh `explore_seamount`. | Commons "Coral garden Sibelius Seamount", NOAA Office of Ocean Exploration and Research (Okeanos Explorer ex1708), **Public domain** | "Deep-sea corals on the rocky side of a seamount" · "San hô biển sâu trên sườn đá của núi ngầm"; `fact` giữ nguyên |
| 13 | bài 3 `tray.tray_high_tide` (cả `q5_high`, `vocab.high_tide`, bài 4 `w1` qua `same_as`) | Đổi ảnh. Hopewell Rocks mùa hè lúc triều lên: nước nâu đỏ bao quanh chân các cột đá có cây. Cắt bỏ lan can gỗ góc phải dưới (`crop` left 0,12, width 0,6). | Commons "Hopewell, NB, Canada - panoramio", rokker, **CC BY 3.0** | "Sea water all around tall rocks at high tide" · "Nước biển dâng quanh các cột đá lúc triều lên" |
| 13 | bài 3 `tray.tray_low_tide` (cả `q2_tide`, `q5_low`, `vocab.low_tide`) | Đổi ảnh. Cũng Hopewell Rocks mùa hè, lúc triều xuống: các cột đá có cây đứng trên đáy biển lộ ra, gờ đá phủ rong, mép nước lùi xa. Hai ảnh cùng nơi, cùng mùa, cây xanh như nhau, chỉ khác mực nước. Trời triều xuống hơi xám hơn. | Commons "Flowerpot sea stacks and the Bay of Fundy at low tide, Hopewell Rocks…", Z3lvs, **CC0** | "Wet sea floor around tall rocks at low tide" · "Đáy biển ướt lộ ra quanh các cột đá lúc triều xuống" |
| 14 | bài 4 `vocab.algae` | `same_as` `tray.tray_green` của bài `dai-duong/sinh-vat-phu-du`: tảo xanh tí hon phóng to. Thay `same_as explore_warm`. | CSIRO (Dunaliella), CC BY (theo mục của bài 8) | "Tiny green algae, magnified many times" · "Tảo xanh tí hon, phóng to nhiều lần"; brief: "Dùng lại hình `tray_green` ở bài `dai-duong/sinh-vat-phu-du`." |

**Ghi chú**
- `tray_high_tide` sau cắt còn 768×501 px: bản Commons tải về rộng 1280, cắt 60 %. Ảnh vẫn trên ngưỡng hiển thị của kệ và thẻ, nhưng cạnh ngắn dưới 600.
- Mục `explore_tide` (ô Học, giấy cắt hai khung) giữ nguyên. Giờ cặp ảnh kệ và cặp hình ô Học đều chỉ khác mực nước.

## Designer sửa vòng 1 (bài 5–8)

23/11, designer (agent, bài 5–8), theo "Tester vòng 1" lỗi 1, 3, 11 và lệnh phiên chính. Chỉ sửa file chọn ảnh, không sửa `.md`.

**File đã đổi:** `content/images/discoverer/dai-duong/bien-sau-toi-tam.json`, `bo-bien-va-vung-trieu.json`.

| Lỗi | Khoá | Trước | Sau | Nguồn · giấy phép | `alt` đề xuất |
| --- | --- | --- | --- | --- | --- |
| 1 (chặn) | bài 5 `q4.q4_dim` | Ifremer 910, vùng còn thấy mặt nước và Mặt Trời | Ifremer 907 (cùng loạt Bretagne, ảnh khác), crop dọc 0,72 ở mép trái phía dưới: nước xanh thẫm tối dần, chỉ còn tia nắng nhạt toả từ góc trên phải; không mặt nước, không Mặt Trời, không cá | `https://commons.wikimedia.org/wiki/File:Soleil_%C3%A0_travers_un_paysage_sous-marin_de_Bretagne_(Ifremer_00378-48922_-_907).jpg` · Olivier Dugornay · CC BY 4.0 | "Dim, dark blue water" · "Làn nước xanh thẫm, mờ tối" (bỏ "with a small fish": ảnh không có cá) |
| 3 (chặn) | bài 5 `learn.explore.explore_glow` | ảnh sứa NOAA expl2285 (227×267 px) | mục `own`, `method: "drawn"`, file `content/images/own/dai-duong/bien-sau-toi-tam.learn.explore.explore_glow.jpg` (designer bài 1–4 vẽ), `title` = `alt.en` hiện tại "A small fish and a jellyfish with glowing spots" | Science Kids | giữ `alt` của content-editor |
| 3 | bài 5 `tray.tray_glow_jelly` | `same_as` `explore_glow` | mục nguồn ảnh sứa NOAA expl2285 (crop cũ), chỉ dùng ở ô nhỏ | `https://commons.wikimedia.org/wiki/File:Expl2285_-_Flickr_-_NOAA_Photo_Library.jpg` · NOAA/OAR/OER (Lost City 2005) · Public domain | giữ |
| 3 | bài 5 `q3.q3_jelly`, `q4.q4_black` | `same_as` `explore_glow` | `same_as` `tray.tray_glow_jelly` | như trên | giữ |
| 3 | bài 5 `vocab.glow` | `same_as` `explore_glow` | giữ `same_as` `learn.explore.explore_glow`, nay trỏ tới hình vẽ (thẻ từ 4:3 lấy giữa hình vuông) | Science Kids | giữ |
| 11 | bài 7 `learn.explore.explore_tough` (q1 dùng lại, hình câu bị ẩn) | ảnh đen trắng "King tides and big waves, Shore Acres" | ảnh **màu** "King Tides, Oregon" cùng tác giả: sóng trắng đập tảng đá sẫm, trời xanh; crop 0,85:1 bỏ vách đá có lan can ở mép phải; không người, không thuyền | `https://commons.wikimedia.org/wiki/File:King_Tides,_Oregon_-_Flickr_-_Bonnie_Moreland_(free_images).jpg` · Bonnie Moreland · Public domain | giữ "Waves crashing onto dark rocks" · "Sóng đập vào những tảng đá sẫm màu" |

- Lỗi 11, phần "thấy vẹm, hà": không tìm được ảnh màu có cả sóng đập và vẹm, hà bám với giấy phép nhận được (Commons: "Mytilus californianus", "rocky intertidal waves", "mussels barnacles rocks", "wave rocks Oregon coast"; chỉ có ảnh vẹm cận cảnh không có sóng, hoặc sóng không thấy vẹm). Vẹm, hà đã có ở kệ (`tray_mussels`, `tray_barnacles`).
- Độ sáng trung bình ba thẻ câu q4 bài 5 (thang 0–255, đo trên bản cắt): `q4_bright` 42, `q4_dim` 21, `q4_black` 14.
- Tờ xem nhanh dựng lại: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-bien-sau-toi-tam.jpg`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066/preview-bo-bien-va-vung-trieu.jpg`.

**`images fetch`** (từng file, sau khi sửa)
- 0 lỗi giấy phép, 0 dòng "Ảnh lệch khung" ở cả bốn file. Đã vào cache: `q4_dim` mới (576×800), `explore_tough` mới (726×854), `explore_glow` hình vẽ (1024×1024).
- Bài 6: exit 0.
- Bài 5, 7, 8: còn đúng năm ảnh `KHÔNG DÙNG` vì HTTP 429 của upload.wikimedia.org như lượt trước: bài 5 `reward.dumbo_octopus_card`; bài 7 `learn.explore.explore_hold`, `tray.tray_snail`, `q5.q5_snail`; bài 8 `q2.q2_dig`. Phiên chính chạy lại `images fetch` cho ba file này khi Commons hết chặn; không cần sửa file.

**Sửa thêm (phiên chính, sau khi `content-cli` tải bản 960 px cho ảnh gốc rộng 961–1280 px)**

| Khoá | Trước | Sau | Nguồn · giấy phép | Kích thước sau `fetch` | `alt` đề xuất |
| --- | --- | --- | --- | --- | --- |
| bài 7 `learn.explore.explore_hold` | ảnh NPS 900×625 (cắt 0,85 còn khoảng 531×625; Commons chặn tải bản gốc) | ảnh NOAA fish4613: hai sao biển cam và tím bám chặt trên đá ướt có vỏ hà nhỏ, vùng Bodega Bay; không tay người. Crop 0,85:1, sao biển cam ở giữa, sao biển tím ở mép trái | `https://commons.wikimedia.org/wiki/File:Pisaster_ochraceus_(9787123101).jpg` · Dr. Dwayne Meadows, NOAA/NMFS (NOAA Photo Library) · CC BY 2.0; gốc 3320×2199 | 721×848 | giữ "Starfish and snails clinging to a wet rock"; ốc trong ảnh rất nhỏ, có thể đổi thành "Starfish clinging to a wet rock" · "Sao biển bám chặt trên tảng đá ướt" |
| bài 5 `reward.dumbo_octopus_card` | `Grimpoteuthis_bathynectes.jpg` (gốc 1280×720, cắt vuông còn 405 px) | ảnh NOAA Okeanos Explorer Mar22-1-hires: bạch tuộc Dumbo sống bơi bằng hai vây trên đáy biển sâu; con khác, dáng khác `explore_cold`; không chữ, không chấm laser, không tay máy. Crop vuông quanh con vật; trên đầu có vài vết xước nhỏ (trang gốc ghi con vật bị thương ở tay) | `https://commons.wikimedia.org/wiki/File:Mar22-1-hires.jpg` · NOAA Okeanos Explorer · Public domain; gốc 1920×1080 | 720×720 | "An octopus with two fins, swimming above the sea floor" · "Con bạch tuộc có hai chiếc vây đang bơi trên đáy biển" (ảnh thấy đáy biển sáng, không phải "dark water") |

- `images fetch` bài 5, bài 7: exit 0, 0 lỗi, 0 dòng "Ảnh lệch khung". Bài 6 exit 0 từ lượt trước; bài 8 `q2_dig` phiên chính đã tải được.
- Phương án khác cho thẻ Dumbo nếu Duy muốn nền nước tối đúng `alt` cũ: crop vuông từ `Dumbo-hires.jpg` (1920×1080, PD), nhưng là cùng con, cùng dáng với ô Học `explore_cold`.

## Tester vòng 2

23/11/2026, tester. Vòng này kiểm **gói đã build** (`content/.build/pack`), file chọn ảnh, `.md`, log pipeline và diff của dev. **Không chạy simulator** (ios-dev đang dùng iPhone 16; luật 1 máy của Duy 29/10). Không sửa `content/`, JSON, ảnh hay code; chỉ ghi vào mục này.

Script và dữ liệu vòng này: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-tester2/` (`pack.py`, `pack2.py` đếm hình và audio trong gói, `dump.py` đổ bảng 367 chỗ dùng hình + credit, `shape.mjs` chạy `selectionShapeWarnings` ngoại tuyến, `tts.py` lọc log tự kiểm TTS, thư mục `img/` ảnh đã mở, thư mục `nghe-thu/` 63 clip VI). Chạy lại `chk.py`, `ban.py`, `leak.py`, `img.py`, `kp.py` của vòng 1.

### Đã chạy, đạt

| Kiểm | Lệnh | Kết quả |
| --- | --- | --- |
| `validate` | `node tools/content-cli/src/cli.ts validate content` | `147 file markdown (19 topic, 128 bài) · 0 lỗi · 136 cảnh báo`. 9 file `dai-duong`: **chỉ** `md_needs_check`, 0 mã khác |
| Hình trong gói | `pack.py` trên `topics/00724845…/dd6c985f1db9/pack.json` | **367 nút `image`, 367 có `asset`, 0 thiếu**; 178 asset khác nhau, mọi asset có file trong `assets/` và có `credit` trong manifest; **0 hình thiếu `alt.en` hay `alt.vi`** |
| Audio EN/VI | `pack2.py` (so nhóm chuỗi với gói `he-mat-troi`) | Mọi chuỗi bé nghe đều có `audio.en` + `audio.vi`, hash có file, `lang` đúng. Nhóm duy nhất không có audio là `image.alt`, `warmup.recall_from.note`, `topic.misconceptions.*` — **giống hệt gói `he-mat-troi`** (app không đọc các chỗ đó) |
| Ghép ý chính | `kp.py` (thuật toán `LessonRecap.match`) | **24/24 ý chính ghép đúng ô Học của nó**, điểm 4–8, ô khác luôn thấp điểm hơn; 0 dòng yếu |
| Cấu trúc quiz, chữ cấm, `alt` lộ đáp án | `chk.py`, `ban.py`, `leak.py` | 0 lỗi cấu trúc; chữ cấm chỉ 9 dòng "nước biển dâng" đúng ngữ cảnh triều (như vòng 1); `leak.py` 1 dòng trùng từ "deep" ngẫu nhiên (như vòng 1) |
| Khoá, chữ cũ | grep `content/` + gói | **0 chỗ** còn `q3_squid`, `tray_anglerfish`, `q3_anglerfish`, `anglerfish_card`, "Wide wet sand"/"wide wet sand" trong chữ bé đọc. "anglerfish · cá lồng đèn" còn **đúng 1 chỗ** (ví dụ 1 ô `explore_glow`, cố ý) và các dòng `>` ghi chú. Nhãn q5 bài 3 là "wet sea floor" · "đáy biển ướt lộ ra", khớp ảnh mới |
| Khung ảnh | `shape.mjs` (`selectionShapeWarnings` trên 8 file chọn ảnh, cache thật) | **0 hình lệch khung, 0 hình thiếu cache**. `fetch-sk066.log`: 0 `KHÔNG DÙNG`, 0 lỗi, 30 dòng lệch khung đều thuộc chủ đề khác |
| Giấy phép ảnh mới | Commons API (4 trang gốc) | `Mar22-1-hires` **PD**, Artist "NOAA Okeanos Explorer"; `Coral garden Sibelius Seamount` **PD**, NOAA OER; `Hopewell, NB, Canada - panoramio` **CC BY 3.0**, rokker; `Pisaster ochraceus (9787123101)` **CC BY 2.0**, NOAA Photo Library — khớp từng chữ với `credit` trong manifest. Ảnh CC BY đều giữ nguyên `title` của nguồn (luật `checkTitle`, `fetch.ts:97`); chỉ ảnh PD, CC0 mới đặt tên mô tả |
| Giấy cắt style E | grep 18 SVG `design/illustrations/dai-duong/svg/` | 0 `stroke=`, 0 `<text>`, 0 gradient, 0 `<marker>`; 18 SVG ↔ 18 JPEG `content/images/own/dai-duong/` cùng tên |
| Thẻ thưởng | gói | 8 thẻ, `set: ocean`, 7 `common` + `glowing_sea_card` `rare` |
| Bộ test pipeline | `cd tools/content-cli && npm test` | **417 pass, 0 fail** (sau sửa `fetch.ts`, `sources.ts`) |

### Mười bốn lỗi vòng 1

| # | Mức vòng 1 | Trạng thái vòng 2 | Bằng chứng |
| --- | --- | --- | --- |
| 1 | chặn `q4_dim` | **Đã sửa, đúng** | `assets/e1b478b8401c…jpg` 576×800 (Ifremer 907): nước xanh thẫm tối dần, tia nắng nhạt từ góc trên phải, **không mặt nước, không Mặt Trời, không cá**; `alt` "Dim, dark blue water" khớp; tỉ lệ 0,72 đúng brief |
| 2 | chặn `explore_safe` | **Đã sửa, đúng** | `assets/761aafa0bbb1…jpg`: nền là phiến đá, vũng triều trong hõm đá có sao biển và ốc, dải đá ướt sẫm có rong sát mép nước, hai người ngồi xổm trên đá khô quay lưng; `alt` mới khớp. Giữ hai người là **đúng mục D** của ticket ("bạn nhỏ và người lớn vẽ từ phía sau"), câu "Không người" của phiên chính nên hiểu là không ai dưới nước |
| 3 | chặn `explore_glow` | **Đã sửa phần chặn**, còn phần nhỏ | Ô Học nay là hình vẽ 1024×1024 (`assets/44555754383b…`). **Còn:** ảnh sứa NOAA 227×267 vẫn dùng ở 3 chỗ và `q3_jelly` vẫn trùng ảnh `q4_black` → xem "Nên sửa" 2 |
| 4 | nên sửa, brief `explore_reef` | **Đã sửa** | 4 brief nay ghi "Dùng lại hình `tray_reef_fish` ở bài `dai-duong/ran-san-ho`" + dòng `>` lý do; gói xác nhận 4 chỗ dùng đúng asset `bd7125b07bf4…` / bản cắt 5:2 `b23926c5e8aa…` |
| 5 | nên sửa, sao biển cam/tím | **Đã sửa** | `q1_cling`, `q5_starfish`, `w1_starfish` `alt` nay nói rõ "A purple starfish…" · "sao biển màu tím…", `tray_starfish` nói "An orange starfish…"; brief `q1_cling` ghi "ảnh khác `tray_starfish` (con cam), cắt riêng bản 5:2" |
| 6 | nên sửa, `q5_top` | **Đã sửa** | brief ghi rõ khung 913 cùng loạt; gói: `q5_top` dùng file Ifremer **913**, `q4_bright` dùng 910 |
| 7 | nên sửa, brief "Dùng lại" mà là bản vẽ riêng | **Đã sửa 2/3** | `01:658` và `06:645` nay ghi "(cắt riêng bản 4:3 cho thẻ từ)". **Phát sinh chỗ thứ ba**: brief `explore_glow` bài 5 ghi "Từ `glow` dùng lại (cắt riêng bản 4:3)" nhưng JSON là `vocab.glow: {same_as: learn.explore.explore_glow}` → xem "Nên sửa" 5 |
| 8 | nên sửa, `alt` `tray_snow` | **Đã sửa** | `alt` nay "Tiny white bits floating in blue water" · "…lơ lửng trong nước xanh"; ảnh đúng là nước xanh sáng |
| 9 | nên sửa, Mặt Trời trong `explore_migrate` | **Đã sửa** | `assets/40d655cb0623…` (ô Học) và `5524ccf47197…` (thẻ từ 4:3): không còn Mặt Trời, biển ấm chỉ còn màu nước và đảo tròn; brief dòng 175 đã bỏ "mặt trời giấy nhỏ ở góc" và ghi lý do |
| 10 | nên sửa, q3 bài 5 | **Mới sửa `alt`, chưa sửa ảnh** | `alt` hai đáp án đúng đã bỏ chữ "glowing" ("A tiny fish in dark water", "A small jellyfish in dark water"). Nhưng hai ảnh vẫn là **hai vệt sáng xanh trên nền đen rất giống nhau** → xem "Nên sửa" 1 |
| 11 | nên sửa, `explore_tough` đen trắng | **Đã sửa** | `assets/71ff424c0e98…` 726×854: ảnh màu, sóng trắng đập tảng đá sẫm, trời xanh, không người, không lan can. Phần "thấy vẹm, hà" designer đã ghi không tìm được ảnh hợp lệ; vẹm, hà vẫn có ở kệ |
| 12 | nên sửa, `seamount_card` | **Đã sửa** | Ảnh mới "Coral garden Sibelius Seamount" (PD, NOAA OER): sườn đá sẫm phủ quạt biển hồng, san hô tre. Lưu ý khung vuông → "Nên sửa" 6 |
| 13 | nên sửa, cặp thuỷ triều khác mùa | **Đã sửa phần tuyết** | Cả hai ảnh Hopewell Rocks mùa hè, cây xanh; khác nhau ở mực nước. Hai điểm mới → "Nên sửa" 3 và "Góp ý" |
| 14 | nên sửa, `vocab.algae` | **Đã sửa** | `vocab.algae` nay là `tray_green` (CSIRO Dunaliella, CC BY 3.0, 832×832), `alt` "Tiny green algae, magnified many times". Một vệt đen mảnh ở mép trên → "Nên sửa" 4 |

### Ảnh đổi sau vòng 1 (mở từng ảnh trong gói)

- `explore_hold` (bài 7, NOAA fish4613, CC BY 2.0, 721×848): sao biển cam cận cảnh trên đá có hà, một con tím ở mép trái, **không có tay người**; `alt` "Starfish clinging to a wet rock" khớp. Đạt.
- `dumbo_octopus_card` (bài 5, `Mar22-1-hires`, PD, 720×720): bạch tuộc Dumbo sống, hai vây rõ, bơi trên đáy biển sáng; `alt` mới khớp. **Vết xước: một đường mảnh sẫm phân nhánh trên áo và một tay sẫm màu hơn; không máu, không vết thương hở; ở cỡ thẻ vuông gần như không nhận ra.** Đánh giá: **ổn cho thẻ thưởng trẻ em**; nếu Duy muốn sạch hẳn thì dùng phương án `Dumbo-hires` (cùng con với ô Học `explore_cold`).
- `tray_snail`, `q5_snail`, `q2_dig` (ba ảnh trước bị 429) nay đã vào gói, không lỗi khung, `alt` khớp — trừ một điểm nhỏ ở "Nên sửa" 7.

### Lỗi chặn

**Không có.** Ba lỗi chặn vòng 1 đã sửa đúng; không phát sinh lỗi chặn mới trong gói.

### Nên sửa

1. **nên sửa · bài 5 câu q3, hai lựa chọn đúng vẫn gần như một** — `q3_hatchetfish` (`assets/7fc47821d57b…`, 717×717) và `q3_jelly` (`assets/2ecc68e633e0…`, 227×267) đều là **vệt sáng xanh nhoè trên nền đen**. Tái hiện: mở hai file trên (bản chép ở `…/sk066-tester2/img/13-tray_hatchetfish.jpg`, `12-tray_glow_jelly.jpg`). Mong đợi: hai đáp án đúng khác nhau rõ về hình dạng, bé phải hiểu mới chọn được. Thực tế: bé chọn được bằng "hai ô xanh nhoè". Phần `alt` của lỗi 10 đã sửa; phần ảnh chưa. Đề xuất như vòng 1: đổi một trong hai sang con vật phát sáng trông khác hẳn (ví dụ `explore_glow_sea` của bài 8).
2. **nên sửa · bài 5, ảnh sứa NOAA 227×267 dùng ở ba chỗ và trùng trong một bài quiz** — `tray.tray_glow_jelly`, `q3.q3_jelly`, `q4.q4_black` cùng `assets/2ecc68e633e0…` (227×267). Tái hiện: `sips -g pixelWidth -g pixelHeight` trên file đó; `grep same_as content/images/discoverer/dai-duong/bien-sau-toi-tam.json`. Mong đợi: ảnh nguồn ≥ 600 px cạnh dài (ngưỡng `MIN_EDGE` của chính pipeline, `tools/content-cli/src/images/sources.ts:12`), và một ảnh không vừa là đáp án đúng của q3 vừa là thẻ xếp của q4 trong cùng bài. Thực tế: thẻ xếp `q4_black` (thẻ dọc, cỡ lớn hơn ô kệ) phóng ảnh 227 px lên 2–3 lần. Đề xuất: nới vùng cắt quanh con sứa (ảnh gốc Expl2285 còn nền), và tách `q4_black` sang ảnh nước tối khác.
3. **nên sửa (nhẹ) · bài 3, ảnh triều xuống có người** — `tray_low_tide` / `q5_low` / `q2_tide` (`assets/649a851735b6…`, 1024×766): trên nền đáy biển lộ ra có **ít nhất bốn người tí hon đang đi** (rõ nhất quanh x≈600–650, y≈590 và x≈240, y≈595). Tái hiện: mở file trên, phóng vùng giữa dưới. Mong đợi: mục E "Không dùng" cấm người làm chủ thể; vòng 1 đã ghi nhắc tương tự với thuyền ở `q1_rock`. Thực tế: người không phải chủ thể nên chưa phạm luật, nhưng bài này có ô an toàn dặn "để ý nước triều đang lên lại", ảnh lại cho thấy người đi xa ngoài bãi. Đề xuất: cắt bỏ dải có người, hoặc đổi ảnh.
4. **nên sửa (nhẹ) · bài 4 `vocab.algae`: viền đen mảnh ở mép trên** — `assets/d257dd47e18e…` (832×832) còn 2–3 hàng điểm ảnh sẫm, đứt quãng chạy dọc nửa phải mép trên (sót của dải tối trong ảnh gốc CSIRO). Tái hiện: `sips -c 40 220 --cropOffset 0 612` rồi phóng to (bản chép `…/sk066-tester2/img/a-tr2.png`). Mong đợi: luật khung 4, chủ thể và nền sạch ở mọi khung cắt. Thực tế: thẻ từ 4:3 sẽ có một vạch sẫm ở cạnh trên. Đề xuất: cắt thêm khoảng 0,01 chiều cao phía trên.
5. **nên sửa (nhẹ) · bài 5, brief `explore_glow` không khớp JSON** — brief (dòng cuối `05-bien-sau-toi-tam.md` mục `explore_glow`) ghi "Từ `glow` dùng lại (cắt riêng bản 4:3)", nhưng `content/images/discoverer/dai-duong/bien-sau-toi-tam.json` ghi `"vocab.glow": {"same_as": "learn.explore.explore_glow"}`. Tái hiện: hai dòng trên; gói cho thấy `vocab.glow` là ảnh 1024×1024. Hệ quả: thẻ từ 4:3 cắt giữa hình vuông làm **cắt mất đầu xúc tu con sứa** (SVG vẽ xúc tu tới y = 910/1024, khung 4:3 cắt giữa dừng ở y = 896) — lệch luật khung 4. Đề xuất: hoặc bỏ cụm "cắt riêng bản 4:3" khỏi brief, hoặc designer thêm file `own` 4:3 như đã làm cho `vocab.trench`, `vocab.migrate`.
6. **nên sửa (nhẹ) · bài 1 `seamount_card` là ảnh 16:9 trong khung thẻ vuông** — ảnh 1024×576, khung `reward` là `1:1` (`tools/content-cli/image-slots.json`), lệch ×1,78 (dưới ngưỡng 2,2 nên không bị cảnh báo). Tái hiện: cắt vuông giữa (`sips -c 576 576 --cropOffset 0 224`), xem `…/sk066-tester2/img/seamount-square.png`: còn đọc ra sườn đá phủ san hô, nhưng mất gần nửa bề ngang (quạt biển hồng bị cắt). Đề xuất: đặt `crop` vuông trong file chọn ảnh để designer chủ động chọn phần giữ.
7. **nên sửa (nhẹ) · bài 7 `tray_snail` / `q5_snail`: `alt` nói "đóng kín" mà ảnh chưa kín** — `alt` "A sea snail with its shell door closed" · "Con ốc biển đóng kín nắp vỏ", ảnh (`assets/4b375633c669…`) chụp mặt đáy con ốc Tegula: nắp vỏ nằm trong miệng vỏ nhưng còn một khe tối hở ở mép phải, và chụp từ dưới lên nên khó đọc là "đang đóng nắp". Tái hiện: mở file trên. Đề xuất: đổi `alt` thành "A sea snail pulled into its shell" hoặc tìm ảnh nắp đóng kín hẳn (ý chính ba bài 7 là "ốc đóng vỏ").

### Góp ý

- Cặp thuỷ triều bài 3 tuy cùng nơi, cùng mùa nhưng **khác góc chụp**: ảnh triều lên là cận cảnh vài cột đá, khung bị cành thông che gần một phần ba bên trái và dưới; ảnh triều xuống là toàn cảnh vách đá. Bé vẫn phân nhóm được bằng mực nước, nhưng không phải "cùng một khung hình, chỉ khác nước" như mục tiêu lỗi 13.
- `tray_high_tide` sau cắt còn 768×501 (cạnh ngắn 501 < `MIN_EDGE` 600); ở ô kệ vuông thực tế chỉ còn 501×501. Designer đã ghi nhận.
- `explore_glow` (hình vẽ): hai lớp nước nối nhau bằng **một đường ngang thẳng tắp** giữa khung (y≈545/1024); ở cỡ ô Học có thể đọc thành mặt phân cách. Cân nhắc làm mép lớp dưới hơi lượn như các hình biển khác.
- `explore_safe`: các phiến đá vẽ đều cạnh, mạch rõ như sân lát đá; ở cỡ nhỏ có thể đọc là sân gạch chứ không phải bờ đá tự nhiên.
- Các góp ý vòng 1 chưa xử lý vẫn còn (ghi lại để PM quyết, không chặn): `explore_trench` nhiều đất nâu; `q1_rain` bài 3 chủ thể là căn nhà; `q1_rock` bài 4 có thuyền ở xa; `w1_moon` bài 4 là ô nền đen duy nhất; `tray_hatchetfish` không nhận ra là con cá; `q1_bubbles` bài 8 bắt mắt hơn hai ô kia.
- `explore_cold` (ô Học bài 5) và `tray_dumbo` là cùng ảnh `Dumbo-hires`; thẻ thưởng nay là con khác (`Mar22-1-hires`), nên bé thấy hai con Dumbo khác dáng — hợp lý, không phải lỗi.

### Tự kiểm TTS VI — danh sách nghe thử cho Duy

`tts-sk066d.log`: 1001 clip tự kiểm, **85 clip còn bị máy đánh dấu** sau khi đổi seed. Lọc bằng `tts.py` (so chữ gốc với hai lần máy nghe): **62 clip máy nghe sai đúng vào từ khoá khoa học hoặc từ vựng của bài**. 62 clip đó cộng 1 clip nghi bị cắt đã chép sẵn ra `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-tester2/nghe-thu/` (tên file có từ khoá; `00-danh-sach.txt` ghi đủ chữ gốc, chữ máy nghe, bài và đường dẫn clip trong `content/.audio`).

Thứ tự ưu tiên nghe:

| # | Từ khoá | Máy nghe thành | Số clip | Bài | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | **thềm (lục địa)** | "thêm", "thèm" | 7 | 1 | Gồm **tên bài** và thẻ từ "Thềm lục địa" — sai là bé học sai từ `core` |
| 2 | **san hô** | "sang hô", "sang hồ", "sàng hô" | 10 | 1, 4, 8 | Từ `core` bài 4, xuất hiện khắp chủ đề |
| 3 | **sóng** | "sống" | 12 | 2, 3, 5, 6, 7, 8 | Nặng nhất ở clip một từ ("Sóng", "sóng", "Sóng lớn", "sóng nhỏ", "Sóng đang vỡ") vì không có ngữ cảnh |
| 4 | **rạn** | "rạng" | 5 | 4 | "rạn san hô" là tên bài 4 |
| 5 | **pô-líp** | "cô líp", "hô líp" | 2 | 4 | Các clip khác máy ghi "polyp" (chỉ là cách ghi của máy, không phải đọc sai) |
| 6 | **cá rìu** | "cá rượu" | 1 | 5 | "Cá rìu phát sáng màu xanh dọc phần bụng." |
| 7 | **Dumbo** | "đâm bô", "đơm bô" | 3 | 5, 7 | `_topic.md:215` đã dự phòng: nếu máy đọc sai thì viết "Đăm-bô" |
| 8 | **rong biển** | "rồng biển" | 3 | 5 | Nghe thành "rồng" (con rồng) |
| 9 | **tảo** | "tạo" | 2 | 4, 8 | |
| 10 | **triều** | "chiều" | 2 | 3, 7 | "triều lên và triều xuống" → "chiều lên…" |
| 11 | **tí hon** | "tí hòn" | 6 | 6, 8 | Hay gặp ở "tôm tí hon", "phù du giống cây tí hon" |
| 12 | **vảy (bạc)** | "vẫy bạc" | 4 | 5, 8 | |
| 13 | **ngoi lên** | "ngồi lên", "ngòi lên" | 3 | 6 | "Cá voi ngồi lên mặt nước để thở" |
| 14 | **cá ngừ** | "cá ngự" | 2 | 8 | |
| 15 | thẫm · đọng · hàu · chồng · to xác | "thẳm/thẩm", "động", "hầu", "trồng", "to sát" | 7 | 2, 4, 5, 7, 8 | Mức thấp |
| 16 | clip một từ "bay" | máy chỉ nghe "b" | 1 | 8 (`08:448`) | Clip dài 1,0 s; nghe xem có bị cắt đầu không |

**"phù du" máy nghe đúng ở mọi clip** — không cần nghe lại. 23 clip còn lại trong 85 là sai thanh ở từ thường (ví dụ "sưởi ấm" → "sửi ấm", "tối om" → "tối ôm"), liệt kê ở cuối `00-danh-sach.txt`.

### Review diff của dev (`tools/content-cli/src/images/fetch.ts`, `sources.ts`)

Đổi: thêm `COMMONS_SMALL_THUMB_WIDTH = 960` và hàm trong `runImagesFetch` là `commonsCachedUrl(title, file)` — khi `commonsDownloadUrl` trả về URL ảnh gốc (ảnh JPEG/PNG/WebP rộng ≤ 1280) **và** ảnh gốc rộng hơn 960, gọi thêm một lần `imageinfo` với `iiurlwidth=960` rồi tải bản 960 px.

- **Logic đúng cho đường Commons.** Ảnh rộng 961–1280 nay lấy bản 960 (URL `/960px-…` nằm trong cache của Wikimedia, không bị 429); ảnh > 1280 vẫn lấy bản 1280; ảnh ≤ 960 và ảnh không phải JPEG/PNG/WebP giữ nguyên đường cũ. `commonsDownloadUrl(small, 960)` nhận `small.width` là **bề rộng ảnh gốc** (imageinfo luôn trả bề rộng gốc), nên so sánh `> 960` vẫn đúng và trả `thumb_url`. Không có đường nào trả về `undefined`; thiếu `thumburl` thì rơi về URL gốc như cũ.
- **Ảnh đã cache không bị ảnh hưởng:** khoá cache (`imageCacheKey`, `selection.ts:363`) là `file_url + crop + PROCESS`, không có URL tải, và vòng lặp bỏ qua job đã có credit khớp (`fetch.ts:292`). Kiểm thực tế: `content/.images/index.json` có **đúng 4 mục** `downloaded_url` chứa `/960px-` (`Tegula_eiseni-basal` ×2 crop, `Ocypode_madagascariensis`, `Grimpoteuthis_bathynectes` — mục cuối nay không còn dùng). Lưu ý: chạy lại với `--force` sẽ **tải lại ở 960 px những ảnh trước đây tải nguyên gốc 961–1280**, đổi `sha256` → đổi asset trong gói. Nên ghi câu này vào ghi chú lệnh.
- **nên sửa (dev) · đường Openverse chưa được vá** — `fetch.ts:282` vẫn `downloadUrl = commonsDownloadUrl(file)` khi ảnh Openverse trỏ về cùng file trên Commons; ảnh gốc rộng 961–1280 ở đường này vẫn tải bản gốc và vẫn dính 429. Trong `dai-duong` có nhiều mục `Openverse/Flickr` (ví dụ `explore_seamount`, `tray_reef_fish`), nên trường hợp này có thật. Đề xuất: dùng chung `commonsCachedUrl(title, file)` ở cả hai chỗ.
- **góp ý · ảnh gốc ≤ 960 vẫn tải URL gốc**, tức vẫn còn cửa 429 (đúng là hành vi cũ, nhưng dòng chú thích mới "an original no wider than COMMONS_THUMB_WIDTH…" dễ làm người đọc tưởng đã phủ hết). Có thể hạ tiếp xuống bậc chuẩn 800 px cho ảnh rộng 801–960, hoặc sửa chú thích cho khớp code.
- **góp ý · mỗi ảnh thuộc nhóm này tốn thêm một lượt gọi API** (sau khi đã kiểm giấy phép). Không vượt hạn mức nào vì đi qua `polite`, nhưng nên ghi vào chú thích hàm.

**Có nên thêm unit test không: nên, và hiện đang thiếu.** `npm test` **417 pass, 0 fail**, nhưng **không test nào chạy vào nhánh mới**: fixture Commons trong `tools/content-cli/test/images.test.ts` chỉ có ảnh 4608 px, 1280 px và PNG 800 px, nên khẳng định ở `images.test.ts:1492` ("mọi lượt gọi api.php đều `iiurlwidth=1280`") vẫn đúng một cách tình cờ. Đề xuất cho dev (tester không sửa code sản phẩm):
1. Thêm một fixture Commons rộng **1200 px** (JPEG) vào bộ test `images fetch` và khẳng định: có **hai** lượt `commonsFileInfoUrl` cho file đó, lượt thứ hai `iiurlwidth=960`, và `downloaded_url` là bản `960px-`.
2. Thêm ca biên: 960 px (không gọi lần hai), 1281 px (vẫn 1280), TIFF 1000 px (vẫn `thumburl` 1280), và trường hợp lượt thứ hai không trả `thumburl` (rơi về URL gốc).
3. Để test thuần được, tách phần quyết định ra `sources.ts` (ví dụ `commonsThumbWidthFor(file): number | undefined`) rồi `fetch.ts` chỉ gọi API theo kết quả; hàm thuần này test được cạnh `commonsDownloadUrl` ở `images.test.ts:917`.
4. Sửa khẳng định ở `images.test.ts:1492` thành "mọi lượt gọi api.php dùng `iiurlwidth` 1280 hoặc 960" sau khi thêm fixture.

### Chưa kiểm vòng này

- **Trên máy:** chạy thử iPhone 16 (ios-dev đang dùng máy; luật 1 máy), màn Tổng kết, màn Nguồn hình, bộ thẻ "Thẻ đại dương", VoiceOver, vùng chạm, giảm chuyển động. Các nhận xét khung ảnh ở trên là tính toán trên file, chưa xem trên máy.
- **Nghe thật 63 clip VI** trong danh sách trên (việc của Duy) và nghe clip EN.
- **Đối chiếu `[CẦN KIỂM]`** (82 dòng trong 9 file) với nguồn chuyên môn — vẫn để người duyệt chuyên môn.
- **Mở trang gốc toàn bộ 123 mục ảnh:** vòng này mở thêm 4 trang (các ảnh đổi sau vòng 1); phần còn lại dựa vào bước kiểm giấy phép của `images fetch` (0 lỗi) và 6 trang đã mở ở vòng 1.

## Designer sửa vòng 2

23/11, designer, theo "Tester vòng 2" lỗi nên sửa 4, 5, 6. Chỉ sửa crop và thêm một bản 4:3, không đổi ảnh. `images fetch` từng file đã sửa (`day-bien-co-gi.json`, `ran-san-ho.json`, `bien-sau-toi-tam.json`, `sinh-vat-phu-du.json`): mỗi file 0 lỗi, 0 lệch khung.

- **Lỗi 4 (`vocab.algae` bài 4):** dải sẫm nằm ở chính ảnh gốc `tray_green`, nên cũng hiện ở kệ bài 8. Đã sửa crop của `tray.tray_green` trong `sinh-vat-phu-du.json` thành `{left 0,183, top 0,012, width 0,634, height 0,976}`: vẫn vuông, bỏ các hàng điểm ảnh sẫm ở mép trên. Bản xử lý mới 812×812 (`a2aa8ebb1e92…`). `vocab.algae` vẫn `same_as` nên theo luôn. Hình ghép `explore_two_kinds` của bài 8 giữ file cũ, vì ô trên cắt giữa theo bề ngang, dải sẫm nằm ngoài ô.
- **Lỗi 5 (`vocab.glow` bài 5):** thêm bản 4:3 cắt riêng `content/images/own/dai-duong/bien-sau-toi-tam.vocab.glow.jpg` (1024×768): cá rìu trên trái, sứa bên phải, xúc tu dừng ở y ≈ 620, không chạm mép. Trong `bien-sau-toi-tam.json`, `vocab.glow` đổi từ `same_as` sang `own`; brief "cắt riêng bản 4:3" nay khớp. Ô Học `explore_glow` dựng lại cùng hàm nên các chấm li ti dời chút ít, con vật không đổi.
- **Lỗi 6 (`seamount_card` bài 1):** thêm `crop` vuông `{left 0,22, top 0, width 0,5625, height 1}`, giữ quạt biển hồng và sườn đá phủ san hô. Bản xử lý 720×720.

## Dev sửa sau vòng 2 (`tools/content-cli`)

23/11, dev, theo "Review diff của dev" của tester vòng 2.

- **Quyết định:** phần chọn bề rộng tải tách ra hàm thuần `commonsSmallThumbWidthFor(file): number | undefined` trong `src/images/sources.ts`, đặt cạnh `commonsDownloadUrl`. Hàm trả `960` (`COMMONS_SMALL_THUMB_WIDTH`) khi `commonsDownloadUrl(file)` sẽ trả URL ảnh gốc và ảnh gốc rộng hơn 960; các trường hợp khác trả `undefined`. `fetch.ts` chỉ gọi lượt `imageinfo` thứ hai với `iiurlwidth=960` khi hàm trả số.
- **Đường Openverse đã vá** (nên sửa của tester): ảnh Openverse trỏ về cùng file trên Commons nay đi qua cùng hàm, nên ảnh gốc rộng 961–1280 cũng tải bản `960px-`.
- **Test** `test/images.test.ts`:
  - Test thuần cho hàm mới: 1200 JPEG, 1280 PNG, 961 WebP, thiếu `thumburl` → 960; 960, 800, 1281, TIFF 1000 → `undefined`.
  - Một test tích hợp `images fetch` gồm các ảnh Mid 1200, Edge 960, Wide 1281, `Map.tif` 1000, Bare 1100 không có `thumburl`, và Openverse → Commons 1200.
  - Khẳng định cũ ở dòng ~1492 sửa thành "`iiurlwidth` 1280 hoặc 960".
  - Fixture `lakePage` đổi sang ảnh 800×600.
  - `npm test`: **419 pass, 0 fail** (trước 417); typecheck sạch.
- **Chưa làm** (góp ý của tester, không chặn):
  - Ảnh gốc ≤ 960 px vẫn tải URL gốc, nên vẫn có thể dính 429.
  - Chạy `images fetch --force` sẽ tải lại ở 960 px những ảnh trước đây tải nguyên gốc 961–1280, làm đổi `sha256` của các asset đó.

## Tester vòng 3

24/11/2026, tester. Phạm vi hẹp: hai tiêu chí tester còn thiếu — **bảng G1–G5 cho 8 bài** và **đối chiếu `[CẦN KIỂM]` với một nguồn mở**. Không chạy simulator, không sửa `content/`, không sửa code, không xoá dòng `[CẦN KIỂM]`. Trang tải về và script ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-tester3/` (`urls*.txt` danh sách URL, `pages/` HTML gốc, `txt/` bản chữ, `totext.py`, `cankiem.txt` 82 dòng grep).

**Kết luận: 0 lỗi chặn.** G1–G5: 8/8 bài đạt cả năm ô. `[CẦN KIỂM]`: 4 dòng **lệch**, tất cả đều nằm ở dòng `>` của biên tập, **không dòng nào vào chữ bé nghe**, nên là "nên sửa", không chặn.

### 1. Bảng G1–G5 (tiêu chí ở `docs/discoverer-review-2026-11-20.md` mục 1)

Cách chấm: G1 chủ đề là một phần của tự nhiên; G2 tên bài · Mục tiêu · ý chính không xoay quanh người, nghề, dụng cụ, thang đo, địa danh hay nước; G3 không phải bài an toàn, sức khoẻ, lối sống, công dụng đồ vật; G4 mỗi ý dạy một lần trong nhóm; G5 mọi ví dụ Việt Nam đứng cạnh ví dụ nơi khác, không là ví dụ duy nhất của một ý.

| Bài | G1 | G2 | G3 | G4 | G5 | Ví dụ Việt Nam đứng cạnh |
| --- | --- | --- | --- | --- | --- | --- |
| 1 `01-day-bien-co-gi.md` | đạt | đạt | đạt | đạt | đạt | `01:248` "đảo Lý Sơn" cạnh `01:246` "Ha-oai và Ai-xơ-len" trong cùng ô `explore_volcano_island` |
| 2 `02-vi-sao-nuoc-bien-man.md` | đạt | đạt | đạt | đạt | đạt | `02:182` "sông A-ma-dôn và sông Mê Công" (Mê Công đứng cạnh A-ma-dôn trong cùng một ví dụ); không ví dụ VN đơn lẻ nào khác |
| 3 `03-song-va-thuy-trieu.md` | đạt | đạt | đạt | đạt | đạt | `03:186` "bãi biển Việt Nam" cạnh `03:184` "ở Ca-na-đa, có vịnh nước dâng lên rất, rất cao" trong cùng ô `explore_tide` |
| 4 `04-ran-san-ho.md` | đạt | đạt | đạt | đạt | đạt | `04:232` "Nha Trang, Côn Đảo" cạnh `04:230` "gần nước Úc, biển Ca-ri-bê, Biển Đỏ" trong cùng ô `explore_reef_home` |
| 5 `05-bien-sau-toi-tam.md` | đạt | đạt | đạt | đạt | đạt | không có ví dụ Việt Nam (đúng ticket mục B bài 5: "không gắn với một nước") |
| 6 `06-ca-voi-va-rua-bien-di-xa.md` | đạt | đạt | đạt | đạt | đạt | `06:220` "Cô-xta Ri-ca, nước Úc và Côn Đảo của Việt Nam" — ba nơi trong cùng một ví dụ |
| 7 `07-bo-bien-va-vung-trieu.md` | đạt | đạt | đạt | đạt | đạt | `07:184` "Bắc Mỹ, châu Âu, Nam Phi và miền Trung Việt Nam" — bốn nơi trong cùng một ví dụ |
| 8 `08-sinh-vat-phu-du.md` | đạt | đạt | đạt | đạt | đạt | `08:237` "Man-đi-vơ, Pu-éc-tô Ri-cô và Việt Nam" — ba nơi trong cùng một ví dụ |

**0 ô không đạt**, nên không có dòng `file:dòng` nào phải ghi ở cột lỗi.

Cách kiểm đã chạy:
- G2: đọc `## Tiêu đề`, `## Mục tiêu`, `## Ý chính` của cả 8 bài (grep dòng `en:`, `vi:`, `N.en:`, `N.vi:` trong khoảng từ `## Tiêu đề` tới `## Khởi động`). Không tên người, nghề, cơ quan, dụng cụ, thang đo, nước hay địa danh nào. Tên loài ("humpback whales" ở ý chính 2 bài 6, "polyps" ở ý chính 1 bài 4) là tên sinh vật, không phải địa danh hay nghề, nên không vi phạm G2.
- G3: chỉ hai ô an toàn, đúng hai bài ticket nêu — `03-song-va-thuy-trieu.md:209` (`explore_grown_up`) và `07-bo-bien-va-vung-trieu.md:242` (`explore_safe`). Không bài nào có Mục tiêu hay ý chính về an toàn, sức khoẻ, lối sống.
- G4: ô `explore_tides` của bài 7 (`07:153`) nhắc lại thuỷ triều của bài 3 nhưng dòng `>` ngay dưới ghi rõ "Nhắc lại, không dạy lại", và ý chính 1 của bài 7 dạy khái niệm mới (vùng triều, ô `explore_zone` `07:170`). Khởi động `w1` bài 5 (`05:43`) ôn ô "Biển ấm" của bài 4 bằng `recall_from.lesson`, đúng dạng ôn, không phải dạy lại. Tảo tí hon trong san hô (bài 4) và phù du thực vật (bài 8) là hai mức khác nhau, đúng ranh giới mục C.
- G5: grep toàn bộ từ khoá Việt Nam ("Việt Nam", "Lý Sơn", "Côn Đảo", "Nha Trang", "miền Trung", "Phú Quốc", "Quan Lạn", "Hạ Long", "Vịnh Bắc Bộ", "Cô Tô", "Cát Bà", "Vietnam") trên 9 file; 6 chỗ ở chữ bé nghe, cả 6 đều có ví dụ nơi khác đứng cùng ô hoặc cùng câu (bảng trên). Các chỗ còn lại chỉ ở `image.brief` ("Từ khoá tìm ảnh (EN): … Vietnam", ảnh dùng lại của bài Explorer/Discoverer cũ), ở dòng `>` của biên tập, hoặc ở `_topic.md` mục Tên gọi — không phải ví dụ trong chữ bé nghe.

**Góp ý (không phải lỗi G5):** bốn ảnh dùng lại là ảnh Việt Nam và là hình **duy nhất** của ô hay món kệ chứa nó — `explore_land` (`01:94`, "hills tea plantation Vietnam village"), `tray_river` (`02:100`, `02:340`, `02:381`, `02:539`, `02:564`), `explore_sandy` (`05:469`, `06:470`, `06:590`, `07:77`, `07:587`, `08:609`). G5 chỉ nói về ví dụ chữ nên không tính là không đạt, nhưng nếu muốn hình cũng "khắp các châu lục" thì đây là chỗ đổi.

### 2. Đối chiếu `[CẦN KIỂM]`

`grep -n "\[CẦN KIỂM\]" content/discoverer/dai-duong/*.md` trả **82 dòng** (khớp số vòng 2). Trong đó **4 dòng là ghi chú quy trình hoặc dòng trỏ, không có khẳng định mới**: `_topic.md:162` (nhắc luật), `_topic.md:436` (nhắc thẻ), `_topic.md:446` (giao việc cho chuyên môn), `04-ran-san-ho.md:573` (dòng `>` của câu q5 trỏ tới dòng `[CẦN KIỂM]` của ô Biển ấm). Còn **78 dòng khẳng định**.

Kết quả: **36 khớp · 19 khớp một phần · 4 lệch · 19 chưa đối chiếu.**

Nguồn đã mở (tải bằng `curl`, HTTP 200): `oceanservice.noaa.gov/facts/` (oceandepth, oceanwater, seamounts, whysalty, riversnotsalty, vents, wavesinocean, roguewaves, ripcurrent, tides, moon-tide, tidefrequency, highesttide, highestpoint, thermocline, coldocean, pressure, light_travel, biolum, marinesnow, plankton, phyto, ocean-oxygen, coral, coralmadeof, coralwaters, most_coral, threecorals, gbrlargeststructure, brain-coral, oldest-living-animal, sand, underwaterplants, seacuke, barnacles, starfish, tide-pool, intertidal-zone, jellyfish, pelagic, hawaii, volcanoes, drinksw); `oceanexplorer.noaa.gov` (education/bioluminescence, expedition-feature/19biolum-background-midnight-zone); `fisheries.noaa.gov` (humpback-whale, blue-whale, green-turtle, deep-sea-coral-habitat).

**`usgs.gov` không tải được:** mọi URL USGS thử đều trả HTTP 403/405 cho `curl` (`www.usgs.gov/special-topics/water-science-school/science/why-ocean-salty`, `www.usgs.gov/faqs/why-ocean-salty`, `water.usgs.gov/edu/whyoceansalty.html`). Nên dòng `02-vi-sao-nuoc-bien-man.md:685`, vốn trích đích danh "Theo USGS", **chưa đối chiếu được** ở vòng này.

#### 2.1 Bốn dòng lệch

| Dòng | Khẳng định trong file | Nguồn | Nguồn nói gì |
| --- | --- | --- | --- |
| `01-day-bien-co-gi.md:234` | "ước tính có **hàng chục nghìn** núi ngầm" | https://oceanservice.noaa.gov/facts/seamounts.html | "the number of seamounts that are at least 1,000 meters high is thought to be **greater than 100,000**" — hơn **một trăm nghìn**, tức hàng trăm nghìn. (Vế "cao từ khoảng một nghìn mét trở lên so với đáy" thì khớp đúng: "must have a vertical relief of at least 1,000 meters".) |
| `05-bien-sau-toi-tam.md:33` | "Phần lớn con vật ở vùng nước sâu, tối có thể tự phát sáng (**số hay nêu khoảng ba phần tư**)" | https://oceanexplorer.noaa.gov/education/bioluminescence/ | "It has been estimated that **90%** of the animals living in the pelagic zone (water column) are bioluminescent" — 90 %, không phải ~75 %. Trang cũng ghi số liệu cho đáy biển sâu ("benthos") thì "sparse". |
| `06-ca-voi-va-rua-bien-di-xa.md:244` | "rùa xanh mất nhiều năm (**hai mươi năm** hay hơn) mới trưởng thành" | https://www.fisheries.noaa.gov/species/green-turtle | "**Female green turtles reach maturity at 25 to 35 years**" — mốc nguồn cao hơn; nên viết "hai mươi lăm tới ba mươi lăm năm" hoặc "vài chục năm". |
| `04-ran-san-ho.md:174` | "Ở biển sâu lạnh cũng có san hô **xây được rạn** (không cần nắng)" | https://www.fisheries.noaa.gov/national/habitat-conservation/deep-sea-coral-habitat | Vế "không cần nắng" khớp ("they don't require sunlight as a source of nutrition"). Vế "xây được rạn" lệch với chữ của nguồn: "**Instead of forming rock-like reefs**, these cold-water corals form groves of tree, feather, column, or fan shapes". Đề xuất đổi thành "cũng có san hô sống ở biển sâu lạnh, không cần nắng". |

Cả bốn dòng đều là dòng `>` của biên tập. Grep lại chữ bé nghe: không chỗ nào có "hàng chục nghìn", "ba phần tư", "hai mươi năm", hay câu "san hô biển sâu xây rạn". Nên **không chặn**; xếp "nên sửa" cho content-editor, hoặc để người duyệt chuyên môn xử cùng lượt.

#### 2.2 Bảng đầy đủ 78 dòng

Viết tắt nguồn: `OS/<trang>` = `https://oceanservice.noaa.gov/facts/<trang>.html`; `OE/biolum` = `https://oceanexplorer.noaa.gov/education/bioluminescence/`; `OE/midnight` = `https://oceanexplorer.noaa.gov/expedition-feature/19biolum-background-midnight-zone/`; `NF/<loài>` = `https://www.fisheries.noaa.gov/species/<loài>`; `NF/deepcoral` = `https://www.fisheries.noaa.gov/national/habitat-conservation/deep-sea-coral-habitat`.

| Dòng | Khẳng định (rút gọn) | Nguồn | Kết quả |
| --- | --- | --- | --- |
| `01:35` | Ma-ri-a-na ~11.000 m; Ê-vơ-rét ~8.850 m; còn ~2.000 m nước; thềm ~150–200 m; phần lớn núi ngầm là núi lửa | `OS/oceandepth` (Challenger Deep ~10.935 m), `OS/highestpoint` (Everest 8.848 m), `OS/seamounts` ("Most seamounts are remnants of extinct volcanoes"), `OS/pelagic` (vùng nắng trên thềm ~655 ft ≈ 200 m) | khớp |
| `01:174` | Đại dương phủ ~71 % bề mặt | `OS/oceanwater` ("more than 70 percent") | khớp |
| `01:194` | Thềm sâu ~150–200 m ở mép; có nơi rộng hàng trăm km; vùng thềm nhiều sinh vật nhất | `OS/pelagic` | khớp một phần — độ sâu khớp gián tiếp; "rộng hàng trăm km" và "nhiều sinh vật nhất" không có trên nguồn đã mở |
| `01:214` | Ma-ri-a-na ~11.000 m, Ê-vơ-rét ~8.850 m; đồng bằng biển thẳm ~3–6 nghìn m chiếm phần lớn đáy sâu | `OS/oceandepth`, `OS/highestpoint`, `OS/light_travel` (abyssopelagic 4.000–6.000 m), `OS/marinesnow` ("About three-quarters of the deep ocean floor is covered in this… ooze") | khớp một phần — hai số đầu khớp; khoảng "3–6 nghìn m" là định nghĩa địa hình, trang NOAA đã mở chỉ chia vùng nước 4.000–6.000 m |
| `01:234` | Núi ngầm cao ≥ ~1.000 m; đỉnh không nhô khỏi mặt nước; ước tính hàng chục nghìn | `OS/seamounts` | **lệch** — nguồn nói hơn 100.000 (mục 2.1) |
| `01:254` | Ha-oai là đỉnh núi lửa từ đáy Thái Bình Dương; Surtsey nhô lên 1963; Lý Sơn do núi lửa; không phải đảo nào cũng là núi lửa | `OS/hawaii` ("hot spot… string of islands"), `OS/threecorals` (đảo san hô, atoll) | khớp một phần — Ha-oai và "không phải đảo nào cũng là núi lửa" khớp; Surtsey 1963 và Lý Sơn không tìm thấy trên nguồn đã mở |
| `01:603` | Đặt Ê-vơ-rét vào đáy Ma-ri-a-na còn ~2.000 m nước | `OS/oceandepth` + `OS/highestpoint` (10.935 − 8.848 = 2.087 m) | khớp |
| `01:714` | San hô đen biển sâu sống hơn 4.000 năm | `OS/oldest-living-animal` ("some corals can live for up to 5,000 years"), `NF/deepcoral` ("some specimens found to be thousands of years old") | khớp |
| `02:35` | Nguồn muối chính là đất đá bị mưa bào mòn, sông mang ra; một phần từ miệng phun; nay vào/ra gần cân bằng; ~35 g muối mỗi lít | `OS/whysalty` ("Rocks on land are the major source"; "hydrothermal fluids… from vents"; "average salinity is about 35 parts per thousand"), `OS/riversnotsalty` ("balanced salt input and output") | khớp — lưu ý đơn vị: nguồn nói 35 **phần nghìn theo khối lượng** (≈ 35,9 g mỗi lít), chữ ghi "mỗi lít" lệch ~2,5 % |
| `02:147` | ~97 % nước Trái Đất là nước mặn | `OS/oceanwater` ("about 97 percent of the Earth's water can be found in our ocean") | khớp |
| `02:184` | Nước mưa hơi chua, hoà tan khoáng trong đất đá; sông mang ra biển | `OS/whysalty` ("Rainwater… is slightly acidic, so it erodes rocks… carried away to streams and rivers") | khớp |
| `02:204` | Biển Chết là hồ mặn không thông ra biển, mặn gấp 9–10 lần; biển gần cửa sông nhạt hơn | `OS/whysalty` (độ mặn đổi theo mưa, bốc hơi) | chưa đối chiếu — không trang NOAA/USGS nào mở được nói về Biển Chết; vế "cửa sông nhạt hơn" chỉ khớp gián tiếp |
| `02:224` | Nước sông khô để lại cặn khoáng rất mỏng (có muối) | — | chưa đối chiếu |
| `02:577` | Như `02:224` | — | chưa đối chiếu |
| `02:668` | Tinh thể muối ăn (NaCl) dạng khối lập phương | — | chưa đối chiếu (usgs.gov chặn `curl`) |
| `02:685` | "Theo USGS": lấy hết muối trải lên đất liền thì lớp muối dày hơn 160 m ≈ nhà 40 tầng | — | chưa đối chiếu — usgs.gov trả 403/405; trang `OS/whysalty` hiện **không** còn câu này. Dòng trích đích danh USGS nên cần kiểm trước khi phát hành |
| `03:35` | Phần lớn sóng do gió; thuỷ triều do Mặt Trăng và một phần Mặt Trời; có nơi ngày một lần triều (Vịnh Bắc Bộ), nơi hai lần | `OS/wavesinocean` ("Waves are most commonly caused by wind"), `OS/tides` ("forces exerted by the moon and sun"), `OS/tidefrequency` | khớp một phần — hai vế đầu khớp; `OS/tidefrequency` chỉ nói "two low tides and two high tides every lunar day", không nhắc triều ngày một lần; phần Vịnh Bắc Bộ không có trên nguồn mở |
| `03:188` | Vịnh Fundy chênh ~15–16 m; Mont-Saint-Michel nối bờ lúc triều thấp | `OS/highesttide` | khớp một phần — nguồn xác nhận Fundy là nơi triều cao nhất thế giới nhưng **không nêu số** (chỉ nêu Anchorage ~30 ft); Mont-Saint-Michel không tìm thấy |
| `03:227` | Dòng rút kéo người bơi ra xa; triều lên có thể nhanh hơn người đi bộ ở bãi bằng | `OS/ripcurrent` ("up to eight feet per second… faster than an Olympic swimmer") | khớp một phần — vế dòng rút khớp; vế "nhanh hơn người đi bộ" không tìm thấy |
| `03:707` | Sóng lừng từ bão gần Nam Cực đi hàng nghìn km qua Thái Bình Dương | `OS/wavesinocean` ("if not obstructed… they have the potential to travel across an entire ocean basin") | khớp (ở mức ý chung); nguồn không nói riêng về bão gần Nam Cực |
| `04:35` | San hô tạo rạn là động vật; tập đoàn nhiều pô-líp; pô-líp tiết khung đá vôi; rạn lớn vài mm tới vài cm mỗi năm | `OS/coral`, `OS/coralmadeof` ("massive corals… 0.5 to 2 centimeters per year… some species as much as 4.5 centimeters") | khớp |
| `04:174` | San hô rạn ở ~20–30 °C, nông (<50 m), trong; biển sâu lạnh cũng có san hô xây rạn, không cần nắng | `OS/coralwaters` ("cannot tolerate below 18 °C… optimally 23–29 °C"), `NF/deepcoral` | **lệch** ở vế "xây được rạn" (mục 2.1); khoảng nhiệt khớp xấp xỉ; mốc "<50 m" không có trên nguồn đã mở |
| `04:194` | Pô-líp xoè xúc tu bắt phù du ban đêm; một khối có hàng nghìn tới hàng triệu pô-líp | `OS/coral` ("hundreds to thousands of tiny coral creatures called polyps"), `OS/coralmadeof` ("colonies consist of millions of polyps") | khớp một phần — số pô-líp khớp; "ban đêm" không tìm thấy (nguồn chỉ nói "capture their food from the water") |
| `04:214` | Phần sống của Great Barrier hình thành 6–8 nghìn năm qua; san hô khối vài mm/năm, san hô nhánh vài cm | `OS/coralmadeof` | khớp một phần — tốc độ lớn khớp; tuổi 6–8 nghìn năm không có trên `OS/gbrlargeststructure` |
| `04:234` | Great Barrier dài hơn 2.000 km, là rạn lớn nhất; Nha Trang, Côn Đảo có rạn được bảo vệ | `OS/gbrlargeststructure` ("Stretching for 1,429 miles" ≈ 2.300 km; "largest coral reef system in the world") | khớp một phần — vế Great Barrier khớp; Nha Trang, Côn Đảo không có trên nguồn mở |
| `04:345` | Cá vẹt gặm san hô, thải ra cát trắng | `OS/sand` ("white-sand beaches of Hawaii… come from the poop of parrotfish… hundreds of pounds of white sand each year") | khớp |
| `04:395` | Cỏ biển là thực vật **có hoa**, có rễ, thân, lá | `OS/underwaterplants` (chỉ nói "submerged aquatic vegetation", "seagrasses") | chưa đối chiếu — không trang mở nào nói "flowering plant" |
| `04:712` | San hô não sống vài trăm năm, có khối tới 900 năm | `OS/brain-coral` ("can grow six feet tall and live for up to 900 years") | khớp |
| `05:33` | Nắng đủ cho tảo tới ~200 m; dưới ~1.000 m tối hẳn; nước sâu ~2–4 °C; phần lớn con vật biển sâu phát sáng (~3/4) | `OS/light_travel` ("rarely any significant light beyond 200 meters"; "aphotic zone… below 1,000 meters"), `OS/thermocline`, `OE/biolum` | **lệch** ở số phát sáng (mục 2.1); hai mốc độ sâu khớp **chính xác**; nhiệt độ chỉ khớp một phần (`OS/thermocline` nói dưới ~4.000 m là "near freezing", không nêu 2–4 °C) |
| `05:62` | San hô rạn cần nước ấm, nông, trong, có nắng, và là nước biển mặn | `OS/coralwaters` ("require very saline water ranging from 32 to 42 parts per thousand"; "water must also be clear… light") | khớp |
| `05:137` | Mắt to giúp cú nhìn trong ánh sáng yếu | — | chưa đối chiếu (ngoài phạm vi nguồn biển) |
| `05:187` | Dòng trỏ: 200 m, 1.000 m | `OS/light_travel` | khớp |
| `05:205` | Nước sâu ~2–4 °C; ngăn mát ~4 °C; càng sâu nước đè càng nặng; nhiều con vật biển sâu thân mềm, nhiều nước | `OS/pressure` ("For every 33 feet you go down, the pressure increases by one atmosphere"), `OS/thermocline`, `OS/jellyfish` ("jellyfish are about 95 percent water") | khớp một phần — vế áp suất và thân nhiều nước khớp; nhiệt độ như `05:33` |
| `05:226` | Đốm sáng trên đầu cá lồng đèn (con cái) dụ mồi; nhiều con vật biển sâu chớp sáng để nhận ra bạn cùng loài | `OE/midnight` ("Adult female anglerfishes of most species possess a lure (termed the 'esca')"), `OS/biolum` ("communication between members of the same species") | khớp |
| `05:244` | "Tuyết biển" là mẩu xác sinh vật, phân, chất nhầy chìm dần; nguồn thức ăn chính của nhiều con vật đáy sâu | `OS/marinesnow` ("includes fecal matter…"; "provides food for many deep-sea creatures") | khớp |
| `05:322` | Cá rìu biển sâu sống ~200–1.000 m; đốm sáng dọc bụng giúp lẫn vào ánh sáng mờ từ trên | `OS/light_travel` (infographic đặt "hatchet fish" ở vùng 200–1.000 m), `OE/midnight` (hatchetfishes trong nhóm cá thích nghi vùng sâu) | khớp một phần — độ sâu khớp; cơ chế "lẫn vào ánh sáng từ trên" không có trên nguồn đã mở |
| `05:520` | Ảnh `tray_glow_jelly` (NOAA, Lost City 2005) là sứa biển sâu tự phát sáng | — | chưa đối chiếu ở vòng này (kiểm trang gốc ảnh đã làm ở vòng 2, phần designer) |
| `05:590` | Hải sâm biển sâu ăn chất hữu cơ lắng trong bùn; rùa xanh trưởng thành gặm cỏ biển | `OS/seacuke` ("scavengers, moving along the seafloor and feeding on tiny particles"), `NF/green-turtle` ("primarily herbivores, eating mostly seagrasses and algae") | khớp |
| `05:699` | Dòng trỏ: đốm phát sáng dọc bụng cá rìu | như `05:322` | khớp một phần |
| `05:726` | Bạch tuộc Dumbo sống ~1.000–4.000 m, có con sâu hơn 7.000 m; bơi bằng vẫy hai vây | trang NOAA OE mở được (`multimedia/daily-image-media-20211217`) chỉ là chú thích ảnh | chưa đối chiếu — `oceanservice.noaa.gov/facts/dumbo-octopus.html` trả 404 |
| `06:33` | Cá voi lưng gù một số đàn đi ~8.000 km mỗi chiều (Nam Cực ↔ Úc; A-lát-xca ↔ Ha-oai); con sinh ở biển ấm; rùa cái về vùng bãi nơi nó nở; rùa đực gần như không lên bờ | `NF/humpback-whale` ("Some populations swim **5,000 miles**" = 8.047 km; "migrate from Alaska to Hawaiʻi"; "Seven populations… in the Southern Hemisphere, all of which feed in Antarctic or sub-Antarctic waters"; "winter mating and calving areas in tropical waters"), `NF/green-turtle` ("usually return to a beach in the general area where they hatched") | khớp một phần — mọi số và tuyến đường khớp; vế "rùa đực gần như không lên bờ" chỉ suy ra gián tiếp ("Adult **female** sea turtles return to land to lay their eggs") |
| `06:136` | Ma-ri-a-na ~11 km; Ê-vơ-rét ~8,8 km | `OS/oceandepth`, `OS/highestpoint` | khớp |
| `06:204` | Cá voi con lớn ở biển ấm rồi theo mẹ về biển lạnh | `NF/humpback-whale` ("Calves stay near their mothers for up to 1 year before weaning… more likely to be found in the same feeding and breeding areas as their mothers") | khớp |
| `06:224` | Rùa xanh đẻ trứng ở Côn Đảo, Cô-xta Ri-ca (Tortuguero), nước Úc | `NF/green-turtle` ("Tortuguero on the Caribbean coast of Costa Rica—30,000 females"; "Raine Island on the Great Barrier Reef in Australia") | khớp một phần — Cô-xta Ri-ca và Úc khớp; Côn Đảo không có (nguồn chỉ nói "nest in over 80 countries") |
| `06:244` | Rùa con bò về phía chân trời sáng hơn; rùa xanh ~20 năm hay hơn mới trưởng thành | `NF/green-turtle` ("crawl towards the brightest horizon"; "reach maturity at 25 to 35 years") | **lệch** ở tuổi trưởng thành (mục 2.1); vế chân trời sáng khớp **chính xác** |
| `06:434` | Rùa mẹ lấp cát lên tổ trước khi về biển | `OS/turtle-hatch` (tả đào tổ, đẻ, rồi "slowly drags herself back to the ocean") | chưa đối chiếu — nguồn không nhắc việc lấp cát |
| `06:490` | Cua cát đào hang, sống trên bãi cát, ra khỏi hang hằng ngày (thường về đêm) | — | chưa đối chiếu |
| `06:659` | Chuyến di cư một chiều ~1–2 tháng | `NF/humpback-whale` ("complete the 3,000 mile trip in as few as 28 days") | khớp |
| `06:707` | Vây ngực cá voi lưng gù dài tới ~1/3 thân, dài nhất trong các loài cá voi | `NF/humpback-whale` (chỉ nói "long pectoral fins", "Megaptera = big-winged") | chưa đối chiếu — nguồn không nêu tỉ lệ |
| `07:33` | Ốc vùng triều đóng nắp giữ nước; sao biển bám bằng nhiều chân ống; cua trốn khe đá tránh khô, tránh chim | `OS/intertidal-zone` ("close themselves up in their shells to remain moist and ward off predators"; "a large variety of shorebirds"), `OS/starfish` ("15,000 tube feet") | khớp |
| `07:137` | Sóng bào mòn bờ đá thành sỏi, cát qua thời gian dài | `OS/sand` ("they further erode from the constant action of waves and tides") | khớp |
| `07:203` | Hà, hàu gắn chặt cả đời vào đá; con vật vùng triều chịu sóng đập và phơi khô | `OS/barnacles`, `OS/tide-pool` ("must endure hours exposed to the sun…"; "the pounding of crashing waves") | khớp |
| `07:240` | Ốc mượn hồn đổi sang vỏ ốc rỗng to hơn khi lớn | `OS/intertidal-zone` ("Empty shells are recycled and reused by animals such as hermit crabs") | khớp một phần — việc dùng lại vỏ rỗng khớp; "to hơn khi lớn" không nói |
| `07:261` | Sứa chết dạt bờ vẫn có thể đốt; triều lên có thể rất nhanh ở bãi rộng, thoải | `OS/jellyfish` (chỉ nói sứa đốt bằng xúc tu, không nói sứa chết) | chưa đối chiếu — **ưu tiên cho người duyệt**, vì đây là câu trong ô an toàn "Cùng người lớn" bài 7 |
| `07:354` | Vẹm khép chặt vỏ giữ nước khi triều xuống | `OS/intertidal-zone` (mussels trong nhóm "close themselves up in their shells to remain moist") | khớp |
| `07:371` | Nòng nọc phần lớn loài ếch không sống được trong nước mặn | — | chưa đối chiếu |
| `07:412` | Chân ống sao biển bám vào đá như giác hút | `OS/starfish` ("move by using tiny tube feet… Tube feet also help sea stars hold their prey") | khớp một phần — chân ống khớp; "giác hút bám đá" không nói |
| `07:561` | Cua vùng triều trốn trong khe đá, dưới tảng đá tránh khô, nóng, chim | `OS/intertidal-zone`, `OS/tide-pool` ("predators such as wading birds"; "If you peek under a rock, put it back") | khớp một phần (suy ra gián tiếp) |
| `07:737` | Hà trưởng thành gắn cố định một chỗ suốt đời | `OS/barnacles` ("secrete a fast-curing cement… among the most powerful natural glues known"; "hard calcium plates that completely encase them") | khớp |
| `07:751` | "Chuỗi đổi vỏ" ở ốc mượn hồn | — | chưa đối chiếu |
| `08:24` | Phù du thực vật làm ra ~một nửa khí ô-xy Trái Đất | `OS/ocean-oxygen` ("roughly half of the oxygen production on Earth comes from the ocean. The majority of this production is from oceanic plankton") | khớp |
| `08:34` | Phù du gồm phù du thực vật (tảo đơn bào, tảo silic) và phù du động vật (giáp xác chân chèo, krill, ấu trùng cua, cá); cá voi xanh ăn chủ yếu krill, mỗi ngày nhiều tấn | `OS/plankton`, `OS/phyto` ("two main classes… dinoflagellates and diatoms"), `NF/blue-whale` ("Some of the biggest individuals may eat up to **6 tons of krill a day**") | khớp |
| `08:205` | Ấu trùng cua và cá con được tính là phù du động vật | `OS/plankton` ("Zooplankton include… the young of larger invertebrates and fish") | khớp |
| `08:225` | Cá voi xanh to nhất từng có; ăn chủ yếu krill ở biển lạnh, mỗi ngày nhiều tấn; nghêu, sò lọc phù du | `NF/blue-whale` ("the largest animals ever to live on our planet"; "spend summers feeding in polar waters"), `OS/phyto` ("provide food for a wide range of sea creatures including shrimp, snails, and jellyfish") | khớp |
| `08:243` | Biển phát sáng do tảo giáp loé sáng khi nước bị khuấy; thấy ở Man-đi-vơ, Pu-éc-tô Ri-cô, một số vùng biển VN | `OS/phyto` (tảo giáp là một trong hai lớp phù du thực vật chính) | chưa đối chiếu — không trang mở nào nói tảo giáp gây biển phát sáng, cũng không nêu địa điểm |
| `08:312` | Cá voi lưng gù ăn krill và cá nhỏ thành đàn | `NF/humpback-whale` ("feed on shrimp-like crustaceans (krill) and small fish") | khớp |
| `08:337` | Krill được tính là phù du động vật | `OS/plankton` ("Zooplankton include microscopic animals (krill, sea snails, pelagic worms…)") | khớp |
| `08:370` | Đàn cá nhỏ (cá cơm, cá trích) ăn phù du | `OS/pelagic` (anchovies, sardines là "forage fish"), `OS/plankton` | khớp một phần — nguồn không nói thẳng "ăn phù du" |
| `08:490` | Hà duỗi chân như chiếc lược để vớt phù du; cá voi lưng gù ăn krill và cá nhỏ; cá cơm, cá trích ăn phù du | `OS/barnacles` ("feed through feather-like appendages called cirri… they comb the water for microscopic organisms"), `NF/humpback-whale`, `OS/pelagic` | khớp một phần — hai vế đầu khớp; vế cá cơm, cá trích như `08:370` |
| `08:544` | Chuỗi thức ăn biển: phù du thực vật → krill/giáp xác chân chèo → cá nhỏ → cá lớn (cá ngừ) | `OS/plankton` ("Most zooplankton eat phytoplankton, and most are… eaten by larger animals"), `OS/phyto`, `OS/pelagic` | khớp |
| `08:727` | Mỗi đốm sáng xanh là một tế bào tảo giáp loé sáng khi nước bị khuấy | — | chưa đối chiếu (như `08:243`) |
| `_topic:39` | Trẻ hay hình dung đáy biển phẳng như đáy bể bơi | — | chưa đối chiếu (quan niệm, cần tài liệu giáo dục) |
| `_topic:48` | Chưa có nghiên cứu ghi nhận "cá làm biển mặn"; nguồn muối chính là đất đá, sông mang ra | `OS/whysalty` | khớp một phần — phần khoa học khớp; phần quan niệm không kiểm được |
| `_topic:57` | Gió bão làm nước dâng thêm (nước dâng do bão); thuỷ triều hằng ngày do Mặt Trăng và một phần Mặt Trời | `OS/wavesinocean` ("storm surge"), `OS/tides` | khớp |
| `_topic:66` | "San hô là cây" là quan niệm hay gặp; san hô tạo rạn là động vật ngành Thích ty bào | `OS/coral` ("Corals are sessile animals… It's no wonder that many people think corals are plants!"), `OS/jellyfish` ("members of the phylum Cnidaria, which includes… corals") | khớp |
| `_topic:75` | Ánh sáng đủ cho tảo chỉ xuống tới ~200 m | `OS/light_travel` | khớp |
| `_topic:84` | Rùa đực gần như không bao giờ lên bờ sau khi nở; rùa cái lên bờ đẻ trứng | `NF/green-turtle` | khớp một phần — vế rùa cái khớp; vế rùa đực chỉ suy ra gián tiếp |
| `_topic:102` | Cá voi xanh ăn chủ yếu krill, mỗi ngày nhiều tấn | `NF/blue-whale` ("up to 6 tons of krill a day") | khớp |

#### 2.3 Việc còn lại của người duyệt chuyên môn

Không dòng `[CẦN KIỂM]` nào bị xoá. 19 dòng "chưa đối chiếu" cần nguồn ngoài NOAA, trong đó ưu tiên theo thứ tự:
1. `02:685` — trích đích danh "Theo USGS" mà usgs.gov chặn `curl`; phải mở bằng trình duyệt.
2. `07:261` — câu an toàn (sứa chết vẫn đốt, triều lên nhanh) trong ô "Cùng người lớn".
3. `02:204` (Biển Chết gấp 9–10 lần), `04:214` (tuổi rạn Great Barrier), `05:726` (độ sâu bạch tuộc Dumbo), `06:707` (vây ngực 1/3 thân), `08:243` · `08:727` (biển phát sáng) — đều là số liệu.
4. Các địa danh Việt Nam trong `04:234`, `06:224`, `08:243` cần nguồn trong nước.

## Phiên chính: đóng gói lại, test, chạy thử (24/11)

- **Đóng gói lại sau "Designer sửa vòng 2"** (`final066.sh`):
  - `tts` dai-duong: 1.001 clip VI tự kiểm, 85 clip còn bị máy đánh dấu (như vòng 2).
  - `images fetch`: exit 0; 30 dòng lệch khung đều thuộc chủ đề khác.
  - `build`: exit 0.
  - `check-pack`: **OK**, 2.247 ảnh kiểm, 0 lỗi, 0 file audio thiếu.
  - Kiểm trong gói: `tray_green` 812×812 (crop mới), `seamount_card` 720×720 (crop vuông), `vocab.glow` 1024×768 (bản 4:3 riêng).
- **Lượt test đầu của ios-dev bị treo:**
  - Ngày 23/11 lúc 22:18, `xcodebuild test` build xong nhưng không cài được app (CoreSimulator báo "Invalid device state", "server died") và đứng im tới 12:45 hôm sau.
  - Phiên chính dừng lượt đó, khởi động lại đúng máy iPhone 16 (`3E0435D8…`), rồi chạy **một lần**, có hẹn giờ tự dừng 40 phút. Script: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/pipeline/test066.sh`.
- **Kết quả test:**
  - `xcodebuild test … -skip-testing:ScienceKidsUITests`: **TEST SUCCEEDED**, 445/445 pass, 0 fail, 0 skip (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-unit.xcresult`).
  - `TEST_RUNNER_SK_SHOT_DIR=… -only-testing:ScienceKidsUITests/SK047FlowUITests/testSK062RunThrough`: **TEST SUCCEEDED**, 1 test, 263 s. Log: "stop 8 new-oceans: Đại dương. Mức 3, đã xong 0 trên 8 bài"; #9–#14 "Sắp có".
- **Chạy thử trên iPhone 16, bài 5 *Biển sâu tối tăm*, tới màn Thưởng:**
  - Bản đồ: #8 *Đại dương*, Level 3 · 0/8 bài, có icon.
  - Khởi động: 3/3 câu.
  - Học: 6 thẻ. `explore_glow` là hình giấy cắt mới; đường ngang giữa hai lớp nước có thấy nhưng mờ.
  - Từ vựng: thẻ "Glow" dùng bản 4:3, không cắt mất xúc tu.
  - Kệ: đủ 3 nhóm.
  - Quiz: 6/6. Câu 4 dùng ảnh `q4_dim` mới, không có Mặt Trời.
  - Tổng kết: 3 ý chính khớp đúng ảnh thẻ Học.
  - Thưởng: +90 sao, thẻ mới "Dumbo octopus".
  - Tab Thẻ: "Ocean cards · Đại dương" 1/8, thẻ ở ô bài 5; tổng 2/53 thẻ; dòng "6 more topics are coming soon".
  - Ảnh chụp: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-run/` (`1-ban-do.png` … `8-bo-the-ocean.png`).
- **Thấy trên máy, không chặn (ghi cho Duy):**
  - Ảnh sứa NOAA 227 px dùng ở nhiều chỗ bài 5: thẻ từ "Deep sea", đáp án câu 1, câu 2.
  - Trên kệ, hai ô phát sáng xanh (cá rìu, sứa) trông gần giống nhau.
  - Thẻ thưởng Dumbo ở cỡ lớn thấy rõ vết xước sẫm trên đầu. Phương án thay: `Dumbo-hires`, như tester vòng 2 đã nêu.

## Sửa sau tester vòng 3 (phiên chính, 24/11)

Bốn dòng `>` lệch nguồn đã sửa theo số NOAA. Các dòng này không phải chữ bé nghe và không có trong gói (grep gói: 0), nên không chạy lại `tts`, `build`. Sau khi sửa, `validate` vẫn 0 lỗi.

| Dòng | Trước | Sau |
| --- | --- | --- |
| `01-day-bien-co-gi.md:234` | "hàng chục nghìn" núi ngầm | hơn một trăm nghìn (NOAA Ocean Service) |
| `05-bien-sau-toi-tam.md:33` | "ba phần tư" con vật phát sáng | khoảng 90% ở vùng nước khơi (NOAA Ocean Exploration) |
| `06-ca-voi-va-rua-bien-di-xa.md:244` | rùa xanh "hai mươi năm hay hơn" | rùa cái 25 tới 35 năm (NOAA Fisheries) |
| `04-ran-san-ho.md:174` | san hô biển sâu "xây được rạn" | phần lớn không xây rạn đá, mọc thành bụi, rừng (NOAA Fisheries) |

Các dòng `[CẦN KIỂM]` giữ nguyên. Người duyệt chuyên môn xoá dòng sau khi kiểm.

## Nghiệm thu PM (24/11, phiên chính theo chế độ auto)

**32/32 tiêu chí đạt** (24/11 đóng tiêu chí Hubble, xem dòng tester). Trạng thái `review`, chờ Duy review và commit.

1. **Bằng chứng theo nhóm tiêu chí:**
   - **content-editor:** `validate` 0 lỗi, 9 file `dai-duong` chỉ có cảnh báo `md_needs_check`. Tester vòng 1–2 (`chk.py`, `ban.py`, `kp.py`): quiz DOK 1·1·2·2·2·3, 24/24 ý chính ghép đúng ô. Bài 3 không có chữ cấm về thuỷ triều (grep lại 24/11: 0). `misconception` trùng: 0. G1–G5: 8/8 bài đạt (tester vòng 3). F1–F3 và `TEMPLATE.md` mục G đạt (tester vòng 1).
   - **designer:** giấy phép ảnh mới đã mở trang gốc (tester vòng 2). 18 SVG không nét viền, không chữ, không gradient. `images fetch` `dai-duong` 0 lệch khung. Hai mẫu (bài 1, bài 5) xem ở "Ghi chú designer (đợt 1: mẫu)". Không có ảnh bản đồ hay ảnh vệ tinh; ba ảnh dùng lại chụp mặt đất ở Việt Nam không phạm luật mục E (luật này chỉ cấm bản đồ, quả địa cầu, ảnh vệ tinh).
   - **phiên chính:**
     - `syllabus.json`: `git diff -U0 edcae64` chỉ nằm trong khối `new-oceans` (dòng 1508–1603): `level` 2 → 3, `topic_id`, 8 `lesson_id`.
     - `validate`: "3 nhóm, 40 chủ đề, 317 bài; 117 bài có lesson_id".
     - Đóng gói và chạy thử: xem mục trên.
   - **ios-dev:** các test đếm đã sửa (117 khay, 106 kho từ, 53 `lesson_id`, `[5,5,4,4,5,14,8,8]`, 8 dòng bảng ghép `[2, 3, 4]`). Khoá `collectible.set.ocean` có. Unit 445/445; `testSK062RunThrough` xanh.
   - **tester:**
     - Vòng 1: 3 lỗi chặn, đã sửa. Vòng 2: 0 lỗi chặn. Vòng 3: 0 lỗi chặn.
     - `chk.py`, `ban.py` trên SK-065: 0 lỗi.
     - `[CẦN KIỂM]` (78 khẳng định): 36 khớp, 19 khớp một phần, 4 lệch (đã sửa), 19 chưa đối chiếu.
     - **Chưa đạt trọn:** ghi công Hubble mới kiểm trong manifest, chữ đủ. Trên máy, màn "Image credits" có 1.550 mục xếp theo chữ cái; lượt chạy này chưa cuộn tới mục Mars.
2. **Dev, `tools/content-cli`:** tải bản 960 px cho ảnh Commons và Openverse→Commons rộng 961–1280 px. 419 test pass. Xem "Dev sửa sau vòng 2".
3. **Còn cho Duy (không chặn):**
   1. Nghe 62 clip VI máy nghe sai từ khoá, danh sách ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk066-tester2/nghe-thu/00-danh-sach.txt`. Ưu tiên: thềm, san hô, sóng, rạn, pô-líp, cá rìu, Dumbo.
   2. `[CẦN KIỂM]`: 19 dòng chưa đối chiếu được, liệt kê ở "Tester vòng 3". Dòng nặng nhất là `02:685` (trích USGS, usgs.gov chặn `curl`).
   3. Ảnh PM đã nhận, chưa sửa: hai ô phát sáng giống nhau ở bài 5 (kệ, q3); ảnh sứa 227 px dùng ở nhiều chỗ; vết xước trên thẻ Dumbo; người tí hon trong ảnh triều xuống bài 3; `tray_high_tide` 768×501.
   4. Commit: chưa commit. Thay đổi gồm SK-066 và lượt dọn F1–F3 sau SK-065.

