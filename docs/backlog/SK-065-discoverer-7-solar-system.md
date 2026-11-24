# SK-065 · Soạn Discoverer #7 *Hệ Mặt Trời* (The Solar System, 8 bài); kèm lượt sửa nhỏ #5 bài 2, #6 bài 14

Trạng thái: done (23/11: Duy commit `edcae64` và chọn "Commit, làm #8". Trước đó PM nghiệm thu 30/31 tiêu chí, xem "Nghiệm thu PM" cuối ticket. Còn mở không thuộc ticket: `[CẦN KIỂM]`, clip VI, mở #5 bài 2 trên máy, theo dõi ở `docs/tasks.md` mục 5; dọn nhỏ mục 3 và lượt `chk.py`, `ban.py` chuyển sang SK-066 mục F, J) · Ngày: 2026-11-23 · Phụ trách: content-editor (`_topic.md`, 8 bài, sửa TEMPLATE, #6 bài 14) · designer (ảnh, hình giấy cắt, ảnh mây #5 bài 2) · phiên chính (danh mục, chạy lệnh `content-cli`, chạy thử) · ios-dev (test đếm, khoá bộ thẻ mới) · Tester: tester
Nguồn:
- Duy 22/11: "làm đi, ko cần confirm thêm"; Duy 23/11, sau khi commit SK-062, SK-063, SK-064 (`2a13db4`): "ok làm tiếp đi". Chế độ auto: câu còn mở PM chốt theo khuyến nghị, ghi ở "Quyết định đã ghi".
- `content/syllabus.json` key `new-solar-system` (#7, 8 bài, `earth_sky`, `level: 3` tạm, `source.kind: new`).
- [Bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md): mục 1 (G1–G5), mục 4 (#7), mục 7, mục 8 (nguyên tắc kế thừa, 8.3, 8.4). [Bản rà 18/11](../syllabus-review-2026-11-18.md): mục 3.3 (vũ trụ ba nhóm, ba mức), 4.2 (#7), 4.3 (Scientist #1, #2; chưa chốt).
- `syllabus.md` mục 4 (ghi chú #7); `syllabus-progression.md` mục 3, 6, 7.
- [SK-061](SK-061-explorer-10-sky-day-and-night.md) và `content/explorer/bau-troi-ngay-va-dem/` (Explorer #10, mức thấy).
- Khuôn: [SK-038](SK-038-discoverer-5-weather.md), [SK-039](SK-039-discoverer-6-rocks-soils.md); [SK-063](SK-063-discoverer-pilot-generic-fixes.md) (mục E luật hình, "Nghiệm thu PM" câu 1 nét hình vẽ và câu 6 ảnh mây, Quyết định PM 5); [SK-058](SK-058-explorer-9-mountains-rivers-seas.md) (luật giấy cắt).
- `content/TEMPLATE.md`; `content/rules.json` (`discoverer.authoring`); chính sách hình (ảnh thật CC0, PD, CC BY; không AI tạo sinh, không Pinterest; mọi câu, mọi lựa chọn có hình; hình không có chữ).

## Mục tiêu

Bé Discoverer 7–9 tuổi biết Trái Đất là một quả cầu tự quay và đi quanh Mặt Trời, Mặt Trời là một ngôi sao, vì sao trăng đổi hình, hệ Mặt Trời có những hành tinh nào, sao chổi, sao băng, thiên thạch, nhật thực, nguyệt thực là gì. Tám bài chơi trọn được trong app, có hình, có tiếng EN và VI; #7 trên bản đồ hết "Sắp có".

## Phạm vi / Ngoài phạm vi

### A. Chủ đề: thư mục, danh mục, khung

| Mục | Giá trị |
| --- | --- |
| Topic key | `new-solar-system` (không đổi key, số, `strand`, `source`) |
| Thư mục | `content/discoverer/he-mat-troi/` |
| File chọn ảnh | `content/images/discoverer/he-mat-troi/<slug bài>.json`; hình tự vẽ ở `content/images/own/he-mat-troi/` |
| Icon | `Topic-new-solar-system` đã có (SK-062), không vẽ lại |
| Bộ thẻ thưởng | Bộ mới `set: solar_system`, "Solar System cards" · "Thẻ hệ Mặt Trời" (Quyết định 6) |
| Bản đồ | Chặng 2 của Discoverer (SK-064), không đổi |

| `order` | File | Tên EN · VI (khớp từng chữ danh mục) | `stage` gợi ý |
| --- | --- | --- | --- |
| 1 | `01-trai-dat-tu-quay-ngay-va-dem.md` | Earth spins: day and night · Trái Đất tự quay: ngày và đêm | `opener` |
| 2 | `02-trai-dat-quay-quanh-mat-troi-mot-nam.md` | Earth orbits the Sun: a year · Trái Đất quay quanh Mặt Trời: một năm | `core` |
| 3 | `03-mat-troi-la-ngoi-sao-gan-ta-nhat.md` | The Sun is our nearest star · Mặt Trời là ngôi sao gần ta nhất | `core` |
| 4 | `04-mat-trang-trang-tron-trang-khuyet.md` | The Moon: full and crescent · Mặt Trăng: trăng tròn, trăng khuyết | `core` |
| 5 | `05-cac-hanh-tinh-da.md` | The rocky planets · Các hành tinh đá | `core` |
| 6 | `06-cac-hanh-tinh-khong-lo.md` | The giant planets · Các hành tinh khổng lồ | `core` |
| 7 | `07-sao-choi-thien-thach-va-sao-bang.md` | **Comets, meteorites and shooting stars** · Sao chổi, thiên thạch và sao băng *(EN đổi 23/11, Quyết định 5)* | `core` |
| 8 | `08-nhat-thuc-va-nguyet-thuc.md` | Solar and lunar eclipses · Nhật thực và nguyệt thực | `review` |

- Số đầu tên file bằng `order`; phần sau `nn-` trùng `slug`. content-editor được rút slug nếu thấy dài, ghi lại vào ticket trước khi phiên chính chạy `ids`.
- `_topic.md`: `age_group: discoverer`, `order: 7`, `strand: earth_sky`, `is_free: false`, `sensitive: false`, `archived: false`, `ai_draft: true`, không `oak_unit_ref`; `prerequisites` gợi ý `be-mat-trai-dat`. `level` và `difficulty` content-editor chấm theo rubric `syllabus-progression.md` mục 3 (PM ước A3 · B2 · C3 · D2 · E2 = 12 điểm, tức Mức 4; Quyết định 12).
- Các mục của `_topic.md` như `da-va-dat/_topic.md`: Misconceptions (8 key ở mục B), kế hoạch bài, Ranh giới (mục C), An toàn (mục D), Quy ước hình (mục E, liệt kê **từng** hình giấy cắt), bảng Khởi động, bảng Đúng/Sai, thẻ thưởng, Còn mở.
- Câu hỏi lớn gợi ý: "Where is Earth in space? What moves around what?" · "Trái Đất ở đâu trong vũ trụ? Cái gì quay quanh cái gì?"

### B. Tám bài (content-editor)

**Luật chung cho cả tám bài**
1. **Mức biết** (thế nào, ở đâu), không mức hiểu (vì sao sâu: trọng lực, trục nghiêng). Mỗi bài 3 ý chính, đi từ cụ thể tới trừu tượng.
2. **Kế thừa Explorer, không giả định bé đã học** (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu ý Explorer ghi ở từng bài, rồi đào sâu. Khởi động **không** trỏ bài Explorer bằng `recall_from.lesson` (bé có thể chưa học); ý Explorer, nếu hỏi, dùng `recall_from.kind: prior_knowledge`.
3. **Hình không đúng tỉ lệ.** Mọi hình đặt Mặt Trời, Trái Đất, Mặt Trăng, hành tinh cạnh nhau là mô hình. Bài 2, 3, 5 và 8 có ít nhất một câu ở ô Học nói thật ra chúng to hơn và xa nhau hơn rất nhiều (sửa ý sai phụ "các hành tinh ở sát nhau").
4. **"Bóng" là từ đời thường** ở bài 4 và bài 8 (bé đã thấy bóng mình dưới nắng). Không dạy bóng hình thành thế nào, không làm từ vựng `core`: Discoverer #12 bài 5 vẫn là lần đầu app dạy bóng (`syllabus.md` mục 4).
5. **Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`):
   - mức hiểu, để Scientist: "gravity", "trọng lực"; "axis", "trục"; "tilt", "nghiêng" (nói về mùa); "galaxy", "thiên hà", "Ngân Hà"; "constellation", "chòm sao"; "light-year", "năm ánh sáng"; "telescope", "kính thiên văn";
   - người, việc con người làm (G2): "astronaut", "phi hành gia", "nhà du hành"; "rocket", "tên lửa"; "space station", "trạm vũ trụ"; tên người, tên chương trình bay, tên cơ quan (NASA, ESA); "calendar", "lịch âm", "âm lịch"; "time zone", "múi giờ";
   - thuỷ triều: "tide", "thuỷ triều" (để Discoverer #8 bài 3 và Scientist);
   - mê tín, truyện kể: tử vi, chiêm tinh, ước khi thấy sao băng, chú Cuội, Hằng Nga, "Thiên Cẩu ăn trăng", nhật thực là điềm báo.
6. **Luật Discoverer** (`content/rules.json`, TEMPLATE): Quiz 6 câu, DOK 2·3·1 (hai câu DOK 1, ba câu DOK 2, một câu DOK 3), câu 1 DOK 1, ít nhất 3 format, đúng một câu misconception (câu 6 lời Na), `single_choice` 3–4 lựa chọn, `order_sequence` 3–5 thẻ; Khởi động 2–3 câu, không DOK 3, `recall_from` đủ mốc "hôm trước", "khoảng một tuần", "rất xa"; câu EN tối đa 10 từ; từ vựng 3–4 từ `core`, tổng 4–8 từ; đạt SK-044 (`feedback`, `hint`, giải thích) và SK-047 (app xáo thẻ, `hint` không lộ đáp án, `multi_choice_correct_spread`, câu Từ mới dùng từ `core` của bài). Cả 6 format đều hiện được ở Discoverer (`format-renderers.ts`).
7. **Key misconception** không trùng key Discoverer đã có, kể cả bài lưu kho: `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng. Key ở bảng dưới là gợi ý; đổi key thì ghi lý do.
8. **Số liệu:** chữ cho trẻ ưu tiên so sánh ("khoảng một trăm Trái Đất xếp hàng"), ít số. Mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
9. **G5:** ví dụ Việt Nam (trăng rằm Trung thu, Sao Mai, ngày ở Việt Nam là đêm ở nơi khác) đứng cạnh ví dụ nơi khác, không là ví dụ duy nhất của một ý.
10. **Tên hành tinh VI:** Sao Thuỷ, Sao Kim, Trái Đất, Sao Hoả, Sao Mộc, Sao Thổ, Sao Thiên Vương, Sao Hải Vương; Diêm Vương. Tên hành tinh là từ vựng `extra`; quiz nhận ra hành tinh bằng hình, không hỏi đánh vần tên.

**Bài 1 · Trái Đất tự quay: ngày và đêm** (`opener`)
- Ô đầu nhắc lại: ban ngày có Mặt Trời, ban đêm trời tối; Mặt Trời mọc rồi lặn (Explorer #10 bài 2, 3). Trái Đất tròn như quả bóng, quả địa cầu là mô hình: *Bề mặt Trái Đất* bài 1 đã dạy, chỉ nhắc một câu, không dạy lại, không dùng key `earth_mostly_land`.
- Ý chính:
  1. Trái Đất là một quả cầu khổng lồ trong vũ trụ. Nó to quá nên mặt đất quanh em trông phẳng.
  2. Trái Đất tự quay; mỗi vòng là một ngày và một đêm.
  3. Nửa quay về phía Mặt Trời là ban ngày, nửa kia là ban đêm. Vì Trái Đất quay, ta thấy Mặt Trời mọc rồi lặn.
- Ví dụ (G5): khi ở Việt Nam là ban ngày, ở nơi bên kia Trái Đất (châu Mỹ) đang là đêm.
- Không dạy: trục quay, chiều quay; giờ, đồng hồ, múi giờ; người xưa nghĩ Trái Đất phẳng (Scientist "Hệ Mặt Trời và trọng lực" bài 1, 7); bóng đổi theo giờ (Discoverer #12 bài 6). Được một câu "Mặt Trời mọc ở phía đông, lặn ở phía tây"; không la bàn, không tìm hướng.
- Từ vựng gợi ý: `core` space, spin, sphere; `extra` east, west.
- Misconception chính: `sun_moves_around_earth`: "The Sun goes around Earth every day." (Sai). Đúng: Trái Đất tự quay nên ta thấy Mặt Trời như đi qua bầu trời.
- Câu "Em nghĩ sao?" (`think_first`) gợi ý: "When it is day here, is it day everywhere?" · "Khi ở đây là ban ngày, mọi nơi trên Trái Đất có đều là ban ngày không?". Bài 8 hỏi lại ở Khởi động.
- Hình: ảnh Trái Đất từ vũ trụ (mục E); sơ đồ giấy cắt ngày và đêm theo chuỗi khung, có dấu "chỗ em đứng" (mục E, Quyết định 2).

**Bài 2 · Trái Đất quay quanh Mặt Trời: một năm** (`core`)
- Ô đầu nhắc lại: một năm có mười hai tháng, các mùa trở lại mỗi năm (Explorer #5 bài 5; bản rà 20/11 mục 8.3).
- Ý chính:
  1. Trái Đất đi một vòng quanh Mặt Trời. Đường đi đó là quỹ đạo.
  2. Đi trọn một vòng mất một năm, khoảng ba trăm sáu mươi lăm ngày.
  3. Mặt Trời ở giữa; Trái Đất và các hành tinh khác đều đi quanh Mặt Trời. Cả nhóm gọi là hệ Mặt Trời.
- Ô Học phải có: cùng một lúc, nửa phía bắc Trái Đất là mùa hè thì nửa phía nam là mùa đông, ví dụ hai nơi ở hai châu lục (bằng chứng cho câu Na, G5). Chỉ nêu điều đó, không giải thích vì sao.
- Không dạy: vì sao có mùa, trục nghiêng (Scientist "Hệ Mặt Trời và trọng lực" bài 4); trọng lực giữ Trái Đất trên quỹ đạo (cùng chủ đề, bài 3); năm nhuận, lịch (G2); tên từng hành tinh (bài 5, 6).
- Từ vựng gợi ý: `core` orbit, year, Solar System; `extra` season.
- Misconception chính: `seasons_from_distance`: "Summer is hot because Earth is closer to the Sun." (Sai). Chỉ bác bằng bằng chứng hai nửa Trái Đất trái mùa cùng lúc; không nói trục nghiêng. `[CẦN KIỂM]` khoảng cách Trái Đất tới Mặt Trời đổi rất ít trong năm; Trái Đất gần Mặt Trời nhất vào đầu tháng Một.
- Hình: sơ đồ giấy cắt quỹ đạo (dải quỹ đạo, Trái Đất ở ba, bốn vị trí mờ dần); ảnh mùa hè, mùa đông ở hai nơi.

**Bài 3 · Mặt Trời là ngôi sao gần ta nhất** (`core`)
- Ô đầu nhắc lại: Mặt Trời cho ánh sáng và hơi ấm; các vì sao trông nhỏ vì ở rất xa (Explorer #10 bài 1, 5).
- Ý chính:
  1. Mặt Trời là một ngôi sao: một quả cầu khí rất nóng, tự phát sáng.
  2. Các ngôi sao khác cũng là những mặt trời, nhưng ở xa hơn rất nhiều nên trông nhỏ và mờ.
  3. Mặt Trời to hơn Trái Đất rất nhiều: khoảng một trăm Trái Đất xếp thành hàng mới bằng bề ngang Mặt Trời.
- Không dạy: sao sinh ra và chết đi, màu sao, chòm sao, Ngân Hà, năm ánh sáng, kính thiên văn (Scientist "Các vì sao và vũ trụ"); kích thước, khoảng cách bằng số đo (Scientist "Hệ Mặt Trời và trọng lực" bài 6); Mặt Trời cháy thế nào; "nguồn sáng" như một khái niệm, đom đóm, tia sét (Discoverer #12 bài 2).
- Ô "Cùng người lớn": an toàn mắt (mục D).
- Từ vựng gợi ý: `core` star, gas, huge; `extra` sunlight.
- Misconception chính: `sun_not_a_star`: "The Sun is not a star. Stars are tiny." (Sai).
- Hình: ảnh Mặt Trời chụp từ vũ trụ được dùng ở bài này (Quyết định 7); ảnh trời sao; sơ đồ giấy cắt so cỡ (cung Mặt Trời lớn ở mép khung, Trái Đất là chấm nhỏ).
- `[CẦN KIỂM]`: bề ngang Mặt Trời khoảng 109 lần Trái Đất; ánh sáng Mặt Trời tới Trái Đất mất khoảng 8 phút (nếu dùng).

**Bài 4 · Mặt Trăng: trăng tròn, trăng khuyết** (`core`)
- Ô đầu nhắc lại: trăng có hôm tròn, có hôm khuyết, có hôm thấy cả ban ngày (Explorer #10 bài 4).
- Ý chính:
  1. Mặt Trăng không tự phát sáng; nó sáng nhờ ánh Mặt Trời chiếu vào.
  2. Mặt Trăng đi một vòng quanh Trái Đất mất khoảng một tháng.
  3. Lúc nào Mặt Trăng cũng có một nửa được chiếu sáng. Khi nó đi quanh Trái Đất, ta thấy phần sáng đó nhiều hay ít, nên trăng khuyết dần rồi lại tròn.
- Ô Học thêm (bản rà 20/11 mục 4, #7; ý nhận từ *Nhà địa chất làm gì?* cũ): Mặt Trăng là quả cầu đá, có nhiều hố, không có không khí. Người ta đã mang đá Mặt Trăng về Trái Đất; nhà khoa học nghiên cứu đá đó và thấy những vùng tối trên Mặt Trăng là đá từ dung nham nguội từ rất lâu (nối Discoverer #6 bài 4). Một ô, không làm ý chính; không tên người, không tên chương trình bay.
- Ví dụ: trăng rằm Trung thu chỉ là ví dụ trong ô Học, đứng cạnh một ví dụ ngắm trăng tròn ở nơi khác (G5).
- Không dạy: lịch âm, ngày rằm theo lịch (G2); tên đủ tám pha (chỉ dùng trăng non, trăng lưỡi liềm, trăng bán nguyệt, trăng tròn); thuỷ triều (Discoverer #8 bài 3, Scientist); trọng lực; "phản chiếu" như một khái niệm (Discoverer #12 bài 7; ở đây nói "ánh Mặt Trời chiếu vào"); vì sao ta luôn thấy một mặt của trăng.
- Từ vựng gợi ý: `core` new moon, half moon, crater; `extra` phase, moon rock. "Crater" dạy ở đây, bài 5 và bài 7 dùng lại.
- Misconception chính: `moon_phases_earth_shadow`: "The Moon looks thin because Earth's shadow covers it." (Sai). Bài 8 nối lại: nguyệt thực mới là bóng Trái Đất, và hiếm.
- Hình: ảnh trăng thật nhiều hình dạng (hợp câu `order_sequence`); sơ đồ giấy cắt Mặt Trăng ở bốn tới tám vị trí quanh Trái Đất, nửa sáng luôn quay về phía Mặt Trời; có thể dùng thí nghiệm quả bóng và ngọn đèn trong phòng tối (giấy cắt, người vẽ từ phía sau).
- `[CẦN KIỂM]`: khoảng 29,5 ngày từ trăng tròn tới trăng tròn; đá vùng tối là đá ba-dan.

**Bài 5 · Các hành tinh đá** (`core`)
- Ô đầu nhắc lại: Trái Đất đi quanh Mặt Trời, trong hệ Mặt Trời (bài 2). Explorer không có ý này.
- Ý chính:
  1. Hệ Mặt Trời có tám hành tinh. Hành tinh là quả cầu lớn đi quanh Mặt Trời, không tự phát sáng.
  2. Bốn hành tinh gần Mặt Trời nhất là hành tinh đá: Sao Thuỷ, Sao Kim, Trái Đất, Sao Hoả.
  3. Trong các hành tinh, chỉ Trái Đất có nước lỏng trên mặt và có sự sống mà ta biết.
- Ô Học gợi ý: Sao Thuỷ gần Mặt Trời nhất, đầy hố; Sao Kim phủ mây dày, nóng nhất; Sao Hoả đỏ vì đất đá có gỉ sắt; Sao Mai, Sao Hôm thật ra là Sao Kim (tiếng Anh cũng gọi "morning star", G5).
- Không dạy: Sao Hoả có sự sống không (Scientist "Hệ Mặt Trời và trọng lực" bài 8); trọng lực; tàu, xe tự hành làm chủ một ô (G2; ảnh mặt Sao Hoả do tàu chụp thì được); số đo khoảng cách, nhiệt độ trong chữ bé nghe.
- Từ vựng gợi ý: `core` planet, rocky; thêm một hoặc hai từ `core` content-editor chọn; `extra` Mercury, Venus, Mars.
- Misconception chính: `venus_is_a_star`: "The bright Morning Star is a real star." (Sai: đó là Sao Kim, một hành tinh, sáng nhờ Mặt Trời).
- `[CẦN KIỂM]`: Sao Kim nóng nhất dù không gần Mặt Trời nhất; màu đỏ của Sao Hoả do ô-xít sắt.

**Bài 6 · Các hành tinh khổng lồ** (`core`)
- Ô đầu nhắc lại: tám hành tinh, bốn hành tinh đá (bài 5).
- Ý chính:
  1. Bốn hành tinh xa Mặt Trời là Sao Mộc, Sao Thổ, Sao Thiên Vương, Sao Hải Vương. Cả bốn to hơn Trái Đất rất nhiều.
  2. Chúng chủ yếu là khí và chất lỏng, không có mặt đất để đứng.
  3. Sao Mộc to nhất, có một cơn bão to hơn cả Trái Đất; Sao Thổ có vành đai rộng làm bằng băng và đá.
- Ô Học gợi ý: càng xa Mặt Trời càng lạnh; Diêm Vương nay là hành tinh lùn, nhỏ hơn cả Mặt Trăng.
- Không dạy: mặt trăng của từng hành tinh (chỉ một câu "Sao Mộc có rất nhiều mặt trăng"); trọng lực; tàu thăm dò làm chủ một ô; số đo.
- Từ vựng gợi ý: `core` giant, ring, dwarf planet; `extra` Jupiter, Saturn, Uranus, Neptune.
- Misconception chính: `pluto_is_a_planet`: "There are nine planets. Pluto is the ninth." (Sai).
- Quiz gợi ý: `order_sequence` xếp hành tinh từ gần tới xa Mặt Trời (3–5 thẻ ảnh); `picture_bar_chart` so cỡ hay số mặt trăng (tên cột dưới cột, không chữ số trong ảnh).
- `[CẦN KIỂM]`: Vết Đỏ Lớn hiện rộng hơn Trái Đất; cả bốn hành tinh khổng lồ đều có vành; Diêm Vương được xếp lại thành hành tinh lùn năm 2006 (chữ cho trẻ không cần năm).

**Bài 7 · Sao chổi, thiên thạch và sao băng** (`core`)
- Ô đầu nhắc lại: đêm trời quang thấy sao lấp lánh (Explorer #10 bài 5); hành tinh đi quanh Mặt Trời (bài 5, 6).
- Ý chính:
  1. Sao chổi là khối băng lẫn bụi đá đi quanh Mặt Trời. Khi tới gần Mặt Trời, nó có cái đuôi sáng rất dài.
  2. Sao băng không phải là sao. Đó là một hòn đá nhỏ từ vũ trụ lao vào không khí, nóng lên và cháy sáng thành một vệt.
  3. Hòn đá nào không cháy hết, rơi xuống mặt đất, gọi là thiên thạch. Thiên thạch lớn có thể tạo ra một cái hố.
- Ví dụ (G5): hố thiên thạch giữa sa mạc ở Mỹ; khối thiên thạch sắt lớn nằm ở Na-mi-bi-a; mưa sao băng nhìn thấy ở nhiều nơi trên Trái Đất.
- Không dạy: va chạm làm khủng long biến mất (đã có ở *Khủng long* bài 5; ô Học hay Khởi động được gọi lại một câu, không dạy lại); tiểu hành tinh chi tiết; ước khi thấy sao băng.
- Từ vựng gợi ý: `core` comet, shooting star, meteorite; `extra` tail, meteor.
- Misconception chính: `shooting_star_is_a_star`: "A shooting star is a star falling down." (Sai).
- `[CẦN KIỂM]`: cách dùng "thiên thạch" trong tiếng Việt (đá đang bay trong vũ trụ và đá đã rơi xuống); đuôi sao chổi luôn hướng ra xa Mặt Trời (nếu dùng); tuổi, cỡ hố thiên thạch ở Mỹ.

**Bài 8 · Nhật thực và nguyệt thực** (`review`)
- Ô đầu nhắc lại: Mặt Trăng đi quanh Trái Đất và sáng nhờ Mặt Trời (bài 4); Mặt Trời to hơn rất nhiều nhưng ở rất xa (bài 3).
- Ý chính:
  1. Nhật thực: Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, che Mặt Trời; ban ngày trời tối đi một lúc.
  2. Nguyệt thực: Trái Đất ở giữa, bóng Trái Đất phủ lên Mặt Trăng; trăng tối lại, có khi đỏ sẫm. Nguyệt thực chỉ có vào đêm trăng tròn.
  3. Mặt Trăng nhỏ hơn Mặt Trời rất nhiều, nhưng che vừa Mặt Trời vì nó ở gần ta hơn rất nhiều.
- Ô "Cùng người lớn": xem nhật thực (mục D).
- Khởi động ôn trộn bài 1–7 và hỏi lại câu "Em nghĩ sao?" của bài 1.
- Không dạy: vì sao không tháng nào cũng có nhật thực, nguyệt thực (chỉ nói "hiếm, không tháng nào cũng có"); tính ngày nhật thực; bóng hình thành thế nào (Discoverer #12 bài 5); truyện dân gian, điềm báo.
- Từ vựng gợi ý: `core` eclipse, solar eclipse, lunar eclipse, block; `extra` shadow (từ đời thường, luật chung 4).
- Misconception chính: `moon_too_small_to_block_sun`: "The Moon is too small to hide the Sun." (Sai). Bằng chứng quen: một ngón tay giơ gần mắt che được cả ngọn đèn xa.
- Hình: ảnh nhật thực, nguyệt thực thật; sơ đồ giấy cắt ba vật thẳng hàng; thí nghiệm ngón tay che đèn.
- `[CẦN KIỂM]`: Mặt Trời to hơn Mặt Trăng khoảng 400 lần và xa hơn khoảng 400 lần; nhật thực toàn phần ở một chỗ chỉ kéo dài vài phút; trăng đỏ khi nguyệt thực.

**Thẻ thưởng** (`set: solar_system`, tám thẻ, gợi ý): Trái Đất từ vũ trụ, Mặt Trời, Trăng tròn, Sao Hoả, Sao Thổ, Sao chổi, Hố thiên thạch, Nhật thực toàn phần. Key `_card` không trùng key Discoverer đã có.

### C. Ranh giới với các nhóm khác

| Ý | Explorer #10 (thấy) | Discoverer #7 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Trái Đất tròn | Không dạy (SK-061 chuyển lên đây) | Bài 1: quả cầu khổng lồ trong vũ trụ; nhắc *Bề mặt Trái Đất* bài 1 (quả địa cầu là mô hình), không dạy lại | Scientist "Hệ Mặt Trời và trọng lực" bài 1: người xưa biết Trái Đất tròn thế nào |
| Ngày và đêm, Mặt Trời mọc lặn | Bài 2, 3: phân biệt, gọi tên | Bài 1: Trái Đất tự quay nên có ngày đêm, nơi khác đang đêm | Bóng đổi theo giờ: Discoverer #12 bài 6 |
| Năm, mùa | Explorer #5: mùa, mười hai tháng | Bài 2: một vòng là một năm; bác "mùa do gần xa" bằng bằng chứng | Vì sao có mùa (trục nghiêng): Scientist bài 4 |
| Mặt Trời, các sao | Bài 1, 5: ánh sáng, hơi ấm; sao rất xa | Bài 3: Mặt Trời là một ngôi sao, to hơn Trái Đất rất nhiều | Sao sinh ra, màu sao, chòm sao, Ngân Hà, năm ánh sáng, kính thiên văn: Scientist "Các vì sao và vũ trụ"; số đo kích thước: Scientist bài 6 |
| Mặt Trăng | Bài 4: tròn, khuyết, thấy ban ngày | Bài 4: sáng nhờ Mặt Trời, đi quanh Trái Đất, vì sao đổi hình; quả cầu đá có hố | Thuỷ triều: Discoverer #8 bài 3, Scientist bài 5. "Phản chiếu": Discoverer #12 bài 7 |
| Hành tinh | Không (chữ cấm ở Explorer) | Bài 5, 6: tám hành tinh, đá và khổng lồ; Sao Kim không phải sao; Diêm Vương là hành tinh lùn | Trọng lực giữ hành tinh: Scientist bài 3; Sao Hoả có sự sống không: bài 8; mô hình người xưa: bài 7 |
| Sao chổi, sao băng, thiên thạch | Không | Bài 7 | Khủng long biến mất: Discoverer #2 bài 5 |
| Nhật thực, nguyệt thực | Không | Bài 8: vị trí ba vật | Vì sao hiếm (quỹ đạo nghiêng): không dạy |
| Bóng | Không | Từ đời thường ở bài 4, 8 | Dạy bóng: Discoverer #12 bài 5–6 |
| Con người bay vào vũ trụ | Không | Một câu "người ta mang đá Mặt Trăng về" ở bài 4 | Scientist "Các vì sao và vũ trụ" bài 8 |

Tên Scientist trong bảng theo lộ trình 18/11 (bản rà mục 4.3), **chưa chốt**. Danh mục hiện hành vẫn là bản 17/11 và còn trùng #7: `new-space` bài 1 *The Sun is a star*; `earth-sun-and-moon` bài 6, 7, 8, 9, 11, 12. Không chặn ticket này vì Scientist chưa soạn; sửa khi Duy chốt lộ trình Scientist (Câu hỏi còn mở 2).

### D. An toàn (G3): chỉ ở ô "Cùng người lớn", không thành bài, không thành câu quiz

- **Bài 3:** không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm; không nhìn Mặt Trời qua ống nhòm, kính lúp. Câu gợi ý: "Never look straight at the Sun, even with sunglasses." · "Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm."
- **Bài 8:** xem nhật thực chỉ bằng kính xem nhật thực chuyên dụng và có người lớn đi cùng; kính râm không đủ; có thể xem qua hộp lỗ kim chiếu hình lên tờ giấy. Nguyệt thực xem bằng mắt thường được, đi cùng người lớn vì là ban đêm.
- Không câu Khởi động, Quiz nào hỏi về an toàn (khác Explorer #10 bài 1, nơi Duy nêu đích danh ý an toàn mắt; Discoverer theo G3 như SK-063).
- Hình ô "Cùng người lớn": giấy cắt, bạn nhỏ và người lớn vẽ từ phía sau; không vẽ ai nhìn thẳng lên Mặt Trời không có kính.
- `[CẦN KIỂM]`: kính xem nhật thực đạt chuẩn ISO 12312-2 (chỉ ghi ở dòng `>`, chữ cho trẻ nói "kính chuyên dụng").

### E. Hình (designer)

**Nguồn ảnh**
- Ảnh thật trước; vẽ chỉ khi không có ảnh hợp lệ, hoặc khi hình là sơ đồ mô hình mà ảnh không chụp được (vị trí Mặt Trời, Trái Đất, Mặt Trăng; quỹ đạo; vì sao trăng đổi hình; nhật thực, nguyệt thực nhìn từ ngoài).
- Giấy phép nhận: CC0, PD, PDM, CC BY có ghi công. Loại: BY-SA, NC, ND; ảnh AI tạo sinh; Pinterest. Mở trang gốc từng ảnh.
- **NASA:** ảnh do NASA làm thường là public domain. Phải đọc dòng credit ở trang gốc: loại ảnh của bên thứ ba đăng lại (credit ghi tên người, hãng, trường không thuộc NASA), ảnh JunoCam do người ngoài xử lý chỉ nhận khi trang gốc ghi PD hay CC BY. Không ảnh có logo, huy hiệu, chữ.
- **ESA:** chỉ nhận ảnh ghi đúng CC BY (thường là ESA/Hubble, ESA/Webb, CC BY 4.0). Ảnh ESA thông thường mang **CC BY-SA 3.0 IGO**: loại. ESO (CC BY 4.0) nhận. JAXA, cơ quan khác: chỉ nhận khi trang gốc ghi PD hay CC BY.
- Tranh minh hoạ "artist's concept" của NASA (người vẽ, không phải AI) được nhận như `[tranh]` khi PD, không chữ, không gây hiểu sai; tranh xếp hành tinh sát nhau chỉ dùng ở ô có câu "không đúng tỉ lệ".
- Hình dựng từ dữ liệu thật của NASA (vd mô phỏng pha trăng của NASA SVS) không phải AI tạo sinh; được dùng, ghi rõ trong ghi công.

**Không dùng**
- Ảnh Trái Đất, quả địa cầu thấy vùng Đông Nam Á, kể cả ở mép (luật 9/11); bản đồ, nét bờ biển Việt Nam.
- Ảnh người nhìn thẳng Mặt Trời; ảnh nhật thực có người thì người đeo kính chuyên dụng, nhìn từ phía sau, không lộ mặt.
- Phi hành gia, cờ trên Mặt Trăng, tên lửa, trạm vũ trụ (ranh giới mục C); chòm sao có nối nét hay có chữ.
- Hình có chữ, số, nhãn tên hành tinh, watermark.

**Nét hình vẽ (Quyết định 1–3)**
- Mọi hình vẽ mới của #7 là **giấy cắt style E**: lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Không dùng hình vẽ nét cũ (màu chuyển nhẹ, bóng mềm) của chủ đề khác trong #7. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-065)".
- Trong một câu quiz và trên một kệ Chơi chỉ một kiểu hình (cùng ảnh chụp hoặc cùng giấy cắt). Đáp án đúng không là hình vẽ duy nhất giữa các ảnh chụp, và ngược lại. Ô Học khác ô được khác kiểu.
- **Không mũi tên**, không chữ, không số.
- **Trái Đất trong sơ đồ** (ngoại lệ cho #7 của dòng TEMPLATE "không vẽ hình Trái Đất từ vũ trụ"): quả cầu biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng. Không châu lục thật, không bản đồ, không bờ biển.
- **Quy ước sáng tối** chung cho mọi sơ đồ (bài 1, 4, 8): nửa được Mặt Trời chiếu tô giấy sáng, nửa kia tô chàm sẫm; Mặt Trời luôn là cung lớn ở mép khung (gợi ý to hơn rất nhiều, như icon `Topic-new-solar-system`), không vẽ mặt người lên Mặt Trời, Mặt Trăng.
- **Cách cho thấy chuyển động khi không có mũi tên:**
  1. *Dải quỹ đạo:* một dải giấy mảnh màu nhạt khép kín quanh Mặt Trời (hay quanh Trái Đất, cho Mặt Trăng). Đó là đường đi, không có đầu mũi tên.
  2. *Nhiều vị trí trên một hình:* cùng một vật vẽ ở ba, bốn chỗ dọc dải quỹ đạo, bản đi trước mờ hơn (giấy trong mờ), bản cuối rõ nhất. Dùng cho bài 2 (Trái Đất quanh Mặt Trời), bài 4 (Mặt Trăng quanh Trái Đất).
  3. *Chuỗi khung:* hai tới bốn hình cùng khung, chỉ khác vị trí hay góc quay, như ba cảnh sáng, trưa, chiều của Explorer #10 bài 3. Dùng cho Trái Đất tự quay (bài 1) và cho thẻ `order_sequence`.
  4. *Dấu "chỗ em đứng":* một chấm hay mái nhà nhỏ màu vàng hoè trên Trái Đất (không vẽ người), để bé theo nó đi từ nửa sáng sang nửa tối.
  - Chiều quay, chiều đi không phải ý của mức biết; không câu nào hỏi chiều.
  - Ô nào designer thấy vẫn không đọc được nếu thiếu mũi tên: ghi lệch vào ticket kèm ảnh, PM quyết; không tự thêm mũi tên.
- **Bộ mảnh dùng chung:** dựng trước bộ mảnh giấy cắt (cung Mặt Trời, Trái Đất, Mặt Trăng, dải quỹ đạo, nửa sáng và nửa tối, dấu chỗ em đứng, nền vũ trụ chàm sẫm có vài chấm sao) để mọi sơ đồ cùng nét. Script vẽ của SK-063 nằm ở scratchpad phiên cũ, không ở repo; mất thì dựng lại.
- **Xem mẫu trước:** vẽ hai sơ đồ mẫu (bài 1 ngày và đêm, bài 4 trăng đổi hình), gửi phiên chính xem, rồi mới vẽ hết.
- Ghi từng hình giấy cắt vào ticket (mục "Ghi chú designer") và mục Quy ước hình của `he-mat-troi/_topic.md`.
- `images fetch` 0 lỗi, 0 lệch khung.

### F. Việc kèm: lượt sửa nhỏ Discoverer sau SK-063 (làm chung lượt `tts`)

Nguồn: SK-063 "Nghiệm thu PM", Quyết định PM 5 và Còn mở cho Duy câu 6; `docs/tasks.md` mục 4 cũ.

**F1. #5 bài 2 *Giông, sấm và sét*, ô Học "Storm clouds" (designer).** Câu "Thunderstorm clouds are very tall and dark." (cũng là ý chính 1) đang đi với ảnh mây đe trắng trên trời xanh. Theo phương án (a) PM đề xuất ở SK-063: **đổi ảnh, giữ chữ**.
- Sửa mục `learn.explore.explore_cloud` trong `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json`; giữ khoá. Ảnh mới: mây giông (vũ tích) cao như tháp, **chân mây sẫm thấy rõ**, có thể thấy màn mưa dưới chân; không tia sét (khác `tray_cloud_flash`); khác rõ mây cuộn thấp `tray_dark_base` cùng kệ; không người, không nhà gần, không chữ. Brief trong `.md` đã đúng ý này, không cần sửa.
- Ảnh mới hiện ở mọi chỗ `same_as`: bài 2 (ô Học, món kệ `tray_tall_cloud`, q1 đáp án, q2 hình câu hỏi, từ `thunderstorm`), bài 3 `mua-mua-bao` (w1 hình câu hỏi, thẻ `q2_thunderstorm`). Xem đủ các khung cắt.
- `alt` "A very tall storm cloud" giữ được; content-editor đổi `alt` nếu thấy cần (không phải chữ bé nghe qua `tts`).

**F2. #6 bài 14 *Xuống tới lõi Trái Đất*, ý chính 2 (content-editor).** Hiện hai câu, 15 từ EN: "The inner core is solid metal. It is nearly as hot as the Sun's surface." Rút còn **một câu** EN tối đa 10 từ và một câu VI tương ứng. Giữ ý "kim loại rắn"; giữ "bề mặt Mặt Trời", không rút thành "Mặt Trời". Không vừa 10 từ thì ý "nóng gần bằng bề mặt Mặt Trời" ở lại ô Học (kiểm ô Học đã có câu này chưa), ý chính chỉ còn "kim loại rắn". Sửa dòng `>` ngay dưới (dòng 34) cho khớp. Phiên chính chạy `tts` EN, VI cho hai chuỗi này.

### G. content-editor sửa `content/TEMPLATE.md`

Đoạn "Hình vẽ giấy cắt style E cho hình nội dung" và câu "không dùng giấy cắt cho hình nội dung, trừ chỗ Duy cho phép theo chủ đề" ở đoạn **Hình** sửa theo Quyết định 1–3: hình vẽ mới từ Discoverer #7 trở đi là giấy cắt style E; thêm #7 vào danh sách chỗ đã cho phép; ghi luật không mũi tên; ghi ngoại lệ Trái Đất trong sơ đồ #7. Việc này gộp dòng "TEMPLATE.md còn ghi cấm hình giấy cắt" ở `docs/tasks.md` mục 4 cũ.

### H. Phiên chính

1. Sau khi content-editor chốt slug: `ids` theo thứ tự `_topic.md`, bài 1 … bài 8 (Khởi động trỏ bài trước).
2. Sửa `content/syllabus.json`, khối `new-solar-system`: tên EN bài 7 thành "Comets, meteorites and shooting stars" (Quyết định 5); gắn `topic_id` và 8 `lesson_id`; `level` theo `_topic.md` nếu content-editor chấm khác 3. Nhóm khác không đổi.
3. `node tools/content-cli/src/cli.ts validate content` → 0 lỗi; gửi dòng lỗi cho content-editor tới khi sạch.
4. `images fetch` cho `content/images/discoverer/he-mat-troi` và `content/images/discoverer/thoi-tiet-va-thien-tai`.
5. `tts --lang en`, `tts --lang vi`: 8 bài mới, ý chính 2 #6 bài 14.
6. `build`, `check-pack`.
7. Sau khi ios-dev sửa test: chạy thử **một lần** trên simulator **iPhone 16** (không iPhone 16 Pro, không mở máy khác, không chạy lặp). Gợi ý chơi bài 4, vì có cả ảnh trăng thật và sơ đồ giấy cắt. Ảnh chụp ghi vào ticket.

### I. ios-dev (chỉ test và một khoá chuỗi)

- Test đếm theo gói, grep 22/11 (ios-dev grep lại, kể cả dạng `count ==`, mảng số):
  - `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift:51, 76` (101 khay, 37 Discoverer);
  - `Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift:280`;
  - `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift:77`;
  - `ScienceKidsTests/OnboardingTests.swift:410–430` (37 bài của #1–#6; thêm kiểm #7 có 8 bài chơi được nếu hợp);
  - `ScienceKidsUITests/SK047FlowUITests.swift:238, 303` (37 bài chơi được; "#7–#14" sắp có thành "#8–#14");
  - `designerTableOnThePack` (53 dòng ở SK-063) và test khác đọc gói.
- Số mới lấy từ gói thật, không tính tay (dự kiến Discoverer 45 bài chơi được, 109 khay).
- Thêm khoá `collectible.set.solar_system` vào `Localizable.xcstrings`: EN "Solar System cards", VI "Thẻ hệ Mặt Trời"; `InfoPlistTests.collectibleSetNames` thêm `solar_system`.

### J. Tester

- Rà chữ 8 bài theo khuôn SK-058, SK-063 (script `chk*.py`, `kpp2.py`, `reuse.py`): luật chung mục B, chữ cấm (luật 5), ranh giới mục C, an toàn mục D.
- Bảng G1–G5 cho 8 bài.
- Rà ảnh: giấy phép, luật hình mục E, ảnh Trái Đất (Đông Nam Á), ảnh Mặt Trời, ảnh nhật thực có người; lấy mẫu mở lại trang gốc.
- Đối chiếu `[CẦN KIỂM]` với một nguồn mở (NASA Science, NASA Space Place) và ghi kết quả; đọc chuyên môn vẫn chờ.
- Kiểm việc kèm F1, F2.

### Ngoài phạm vi

- Soạn #8–#14. Mỗi chủ đề một ticket.
- Đổi danh mục, lộ trình Scientist (chờ Duy).
- Hình động trong app (quỹ đạo quay, trăng đổi hình chạy): app chỉ hiện hình tĩnh; để giai đoạn sau nếu Duy muốn.
- Vẽ lại hình vẽ nét cũ của #1–#6 (Quyết định 1).
- File hình cũ không dùng của SK-063 (vẫn chờ Duy ở `docs/tasks.md` mục 5).
- Đọc chuyên môn `[CẦN KIỂM]`; Duy nghe clip VI.

## Tiêu chí nghiệm thu

### content-editor
- [x] `content/discoverer/he-mat-troi/` có `_topic.md` và 8 bài đủ các mục TEMPLATE; tên EN · VI khớp từng chữ danh mục (bài 7 theo tên EN mới); `order` 1–8 khớp số đầu tên file. *Bằng chứng: tester lượt 1 "Ghi nhận" (danh mục, tên, `order`, `stage`); `validate` 0 lỗi.*
- [x] Mỗi bài có 3 ý chính đúng ý ở mục B (được sửa chữ, không đổi ý); ô Học đầu nhắc lại ý Explorer ghi ở bài đó; Khởi động không trỏ bài Explorer. *Bằng chứng: tester lượt 1 (`recall_from` không trỏ Explorer, ý Explorer qua `prior_knowledge`); ghi chú hai content-editor. Bài 7 ý chính 1 sửa sau tester lượt 2 thành "A comet of ice and dust grows a long tail." (10 từ); vế "gần Mặt Trời" nằm ở ô Sao chổi (`examples.2`) và ví dụ từ `tail`, nên không mất ý.*
- [x] Mỗi bài đạt luật chung 6: Quiz 6 câu, DOK 2·3·1, câu 1 DOK 1, ≥ 3 format, đúng 1 câu misconception; Khởi động 2–3 câu, không DOK 3, đủ ba mốc; mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`, mọi lựa chọn sai có `feedback`. *Bằng chứng: `chk.py` của tester lượt 1, lượt 2: 0 lỗi. "Đủ ba mốc" PM chốt đọc theo cả chủ đề (Quyết định PM 1 ở "Nghiệm thu PM").*
- [x] Mọi câu Khởi động, Quiz và mọi `#### option`, `#### bank`, `#### item` có `image.brief`, `image.alt.en`, `image.alt.vi`: `validate` báo 0 `image_missing` ở `he-mat-troi`. *Bằng chứng: `validate` lượt cuối của phiên chính 0 lỗi.*
- [x] Grep chữ cấm (luật chung 5) trên chữ bé nghe của 8 bài (bỏ dòng `>`, `image.brief`, `note`) → 0 dòng, hoặc mỗi dòng có lý do giữ ở dòng `>`. *Bằng chứng: `ban.py` tester lượt 2: 0 dòng. Chữ sửa sau lượt 2 (bài 7 ý chính 1, nhãn "Dish", `alt` bài 6 q1) không có chữ cấm (PM đọc 23/11).*
- [x] Câu an toàn chỉ ở ô "Cùng người lớn" bài 3 và bài 8; không câu Khởi động, Quiz nào hỏi về an toàn. *Bằng chứng: tester lượt 1.*
- [x] G1–G5: tên bài, Mục tiêu, ý chính không có tên người, nước, nghề, dụng cụ, chương trình bay, cơ quan; mọi ví dụ Việt Nam đứng cạnh ví dụ nơi khác. *Bằng chứng: bảng G1–G5 tester lượt 1, 8/8 đạt. Ghi nhận: "scientists", "Museums" ở bài 7 nằm ngoài ba chỗ G2 chặn, giữ.*
- [x] `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng; 8 key khai báo ở `_topic.md`. *Bằng chứng: tester lượt 1, lượt 2.*
- [x] Mọi số liệu, khẳng định chưa chắc có dòng `> [CẦN KIỂM]`; chữ cho trẻ ưu tiên so sánh. *Bằng chứng: 100 chỗ `[CẦN KIỂM]` trong `he-mat-troi` (grep 23/11); tester đối chiếu nguồn mở. Ngoại lệ có chủ ý: số trong cột biểu đồ bài 6 q5 (PM nhận, Quyết định PM 4).*
- [x] `_topic.md` có Ranh giới, An toàn, Quy ước hình (từng hình giấy cắt), `level`, `difficulty` đã chấm. *Bằng chứng: `level: 4` (A3 · B2 · C3 · D2 · E2 = 12); bảng bài 5–8 đã gom (Kế hoạch, Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, hình giấy cắt). Việc dọn nhỏ còn lại ở "Nghiệm thu PM" mục 3, không chặn.*
- [x] `content/TEMPLATE.md` đoạn giấy cắt sửa như mục G. *Bằng chứng: tester lượt 1 "G — đạt".*
- [x] F2: #6 bài 14 ý chính 2 còn một câu mỗi tiếng, EN ≤ 10 từ, giữ "bề mặt Mặt Trời" nếu còn ý nóng; dòng `>` sửa theo. *Bằng chứng: tester lượt 1 "F2 — đạt"; clip `tts` mới có trong gói (`build` dừng nếu thiếu clip).*

### designer
- [x] 8 file chọn ảnh ở `content/images/discoverer/he-mat-troi/`, 0 khoá thiếu, 0 chỗ trống. Ảnh chỉ CC0, PD, PDM, CC BY có ghi công; 0 BY-SA (kể cả CC BY-SA 3.0 IGO của ESA), NC, ND; 0 ảnh AI tạo sinh, Pinterest; đã mở trang gốc (ảnh NASA: credit không phải bên thứ ba). *Bằng chứng: tester lượt 2: 89 mục (PD 33 · CC0 23 · CC BY 2.0 20 · CC BY 4.0 11 · CC BY 3.0 2), 0 BY-SA, NC, ND, AI, Pinterest, rawpixel; 26 trang Commons và 11 trang Flickr mở lại tận nguồn; C1 (ảnh "All rights reserved") đã đóng. Chưa mở lại được: 2 trang StockSnap (HTTP 403), phiên chính đã xác nhận StockSnap là CC0 từ trước.*
- [x] Mọi hình không có chữ, số, nhãn, logo, watermark. *Bằng chứng: C2 đóng ở tester lượt 2. C3 (logo CIRA trên `earth_from_space_card`) sửa sau lượt 2, **tester chưa kiểm lại**; PM tự kiểm 23/11: mục có `crop` {0,03 · 0,11 · 0,94 · 0,785}, ảnh đã xử lý `content/.images/cb6b2ab5….jpg` 711×714 chỉ còn đĩa Trái Đất trên nền đen, không chữ, không logo; `manifest.json` của gói trỏ ảnh mới, không còn sha cũ `da714657…`.*
- [x] Mọi hình vẽ mới là giấy cắt style E, đúng mục E: không mũi tên; một câu, một kệ một kiểu hình; đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp và ngược lại; Trái Đất trong sơ đồ không châu lục thật, bản đồ, bờ biển; cùng quy ước sáng tối. Có danh sách trong ticket và `_topic.md`. *Bằng chứng: tester lượt 1, lượt 2 (`kind.py`, grep SVG 0 `stroke`, gradient, `<text>`, mũi tên). `q4_huge_sun` vẽ lại sau lượt 2, **tester chưa kiểm lại**; PM xem ảnh 23/11: cung Mặt Trời nhô từ mép dưới, chấm Trái Đất phía trên, khác bố cục `explore_size`, không chữ, không mũi tên.*
- [x] Ảnh Trái Đất không thấy vùng Đông Nam Á kể cả ở mép; không ảnh người nhìn thẳng Mặt Trời. *Bằng chứng: tester lượt 1, lượt 2; ảnh GOES sau khi cắt vẫn quay về châu Mỹ (PM xem).*
- [x] Hai sơ đồ mẫu đã qua phiên chính trước khi vẽ hết (ghi ngày, đường dẫn ảnh vào ticket). *Bằng chứng: "Ghi chú designer (đợt 1)" và "Phiên chính xem mẫu (23/11)".*
- [x] F1: `explore_cloud` là ảnh mới (chân mây sẫm, thân cao, không tia sét), có ghi công, giấy phép; đã xem đủ khung ở mọi chỗ dùng lại của bài 2 và bài 3; khác rõ `tray_dark_base`, `tray_cloud_flash` trên kệ. *Bằng chứng: tester lượt 1 "F1 — đạt".*
- [x] `images fetch` cho `he-mat-troi` và `thoi-tiet-va-thien-tai`: 0 lỗi, 0 dòng "Ảnh lệch khung". *Bằng chứng: lượt cuối của phiên chính, sau mọi lượt sửa: 0 lỗi, không ảnh lệch khung nào ở #7.*

### phiên chính
- [x] `content/syllabus.json`: bài 7 EN "Comets, meteorites and shooting stars"; `new-solar-system` có `topic_id` khớp `_topic.md`, 8 `lesson_id` khớp 8 file, `level` khớp `_topic.md`; các khối khác không đổi một byte. *Bằng chứng: `git diff -U0 content/syllabus.json` so với `2a13db4` (PM nhờ agent đọc, 23/11): 20 dòng thêm, 11 dòng bớt, mọi dòng đổi nằm trong khối `new-solar-system` (dòng 1412–1506): `level` 3 → 4, tên EN bài 7, 8 `lesson_id`, `topic_id` `6fb68f11-…`; ngoài khối không đổi.*
- [x] `validate content`: 0 lỗi; dòng tổng "3 nhóm, 40 chủ đề, 317 bài" và số bài có `lesson_id` bằng số trước lượt cộng 8 (dự kiến 101 → 109). Dán lệnh và dòng tổng vào ticket. *Bằng chứng: lệnh và dòng tổng ở tester lượt 1; lượt cuối của phiên chính 0 lỗi, 109 `lesson_id`.*
- [x] `tts` EN và VI cho mọi chuỗi mới, đổi; `build` exit 0 (build dừng nếu thiếu clip); `check-pack` OK. *Bằng chứng: lượt cuối sau mọi sửa: `build` OK, `check-pack` OK, 2.110 ảnh, 0 lỗi.*
- [ ] Chạy thử một lần trên iPhone 16: bản đồ Discoverer, #7 không còn "Sắp có"; chơi trọn ít nhất một bài #7 tới màn Thưởng, thẻ vào bộ "Thẻ hệ Mặt Trời" · "Solar System cards"; mở #5 bài 2 màn Học thấy ảnh mây mới. Ảnh chụp, đường dẫn ghi vào ticket. ***Đạt 3/4 phần, chưa tick.** Đạt: bản đồ, bài 4 tới Thưởng, tab Thẻ "Solar System Cards" 1/8 (ảnh 01–10 ở scratchpad phiên). **Chưa kiểm:** chưa mở #5 bài 2 trên máy; ảnh mây mới chỉ được kiểm qua gói (tester F1, `build`). Không chặn `review`: Duy mở #5 bài 2 lúc review.*

### ios-dev
- [x] Các test đếm ở mục I đã sửa theo gói mới; grep lại không còn số cũ (trừ chú thích lịch sử). *Bằng chứng: "Ghi chú ios-dev"; PM grep 23/11 `101`, `37`, `70` trong thư mục test: chỉ còn chú thích lịch sử.*
- [x] Khoá `collectible.set.solar_system` có trong `Localizable.xcstrings`; `InfoPlistTests` xanh. *Bằng chứng: "Ghi chú ios-dev"; unit 445/445.*
- [x] Unit test xanh trên iPhone 16, chạy một lần; UI test có số đếm chạy riêng một lần. *Bằng chứng: unit 445/445; `SK047FlowUITests/testSK062RunThrough` xanh; sau khi sửa dòng bảng bài 7 thành `[2, 3, 4]`, `LessonPlayerTests` 125/125.*

### tester
- [x] Rà chữ và rà ảnh theo mục J; lượt cuối 0 lỗi chặn. *Bằng chứng: lượt 1, lượt 2. Lượt 2 còn C3 và 3 mục "còn phải sửa"; cả bốn đã sửa sau lượt 2, **tester chưa chạy lượt 3**. PM nhận không cần lượt 3, lý do ở "Nghiệm thu PM" mục 2.*
- [x] Bảng G1–G5 cho 8 bài có trong ticket. *Bằng chứng: tester lượt 1.*
- [x] Danh sách `[CẦN KIỂM]` có kết quả đối chiếu một nguồn mở. *Bằng chứng: bảng đối chiếu NASA Science ở tester lượt 1. Chưa đối chiếu: Hoba, Meteor Crater, Halley, ISO 12312-2, Trái Đất gần Mặt Trời nhất đầu tháng Một; nguồn nghiên cứu cho các quan niệm sai bài 1–4. Để người duyệt chuyên môn.*
- [x] F1, F2 đạt. *Bằng chứng: tester lượt 1.*

### pm (đóng ticket)
- [x] Tick từng tiêu chí kèm bằng chứng; cập nhật `syllabus.md` mục 0 và mục 4 (#7 đã soạn; Discoverer 45/97 bài), `docs/tasks.md`, `docs/backlog/README.md`, `technical-plan.md`, `prd.md` nếu có số bài đã soạn; trạng thái `review`. *23/11, xem "Nghiệm thu PM".*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- SK-062 (danh mục, icon), SK-063 (luật hình, lượt sửa nhỏ), SK-064 (chặng): Duy đã commit 23/11 (`2a13db4`).
- content-editor và designer bắt đầu song song ngay: tên, thứ tự, slug đã có ở mục A. Designer dựng bộ mảnh và ảnh thật trước; hình theo brief đợi `.md`.
- SK-056 (`images fetch` tải thumbnail Commons): không chặn; gặp HTTP 429 thì lấy bản nguồn khác hay chờ SK-056.
- Không chặn mốc pilot 16/1/2027: #7 ngoài pilot (6 chủ đề đầu).

**Quyết định đã ghi** (PM chốt 23/11 theo chế độ auto. Duy 22/11: "làm đi, ko cần confirm thêm"; Duy 23/11: "ok làm tiếp đi". Câu hỏi nét hình vẽ là câu SK-063 để lại "khi mở #7".)
1. **Nét hình vẽ mới: giấy cắt style E**, cho #7 và các chủ đề Discoverer soạn sau (#8–#14), trừ khi ticket của chủ đề đó ghi khác. Hình vẽ cũ của #1–#6 giữ nguyên nét, không vẽ lại: 14 hình giấy cắt của #5 giữ; hình nét cũ của #1 bài 5, #6 bài 4, 7, 10 giữ (phương án (a) của SK-063 cho phần đã làm). Ảnh thật vẫn đứng trước hình vẽ. Lý do:
   - giấy cắt phẳng, khác hẳn ảnh chụp, nên bé nhận ra đó là mô hình. Điều này quan trọng ở #7, nơi mọi sơ đồ vũ trụ đều sai tỉ lệ; nét cũ có bóng mềm dễ bị đọc như ảnh thật;
   - cùng ngôn ngữ hình với app (style E) và với icon `Topic-new-solar-system`;
   - các hình vẽ mới gần đây đều là giấy cắt (Explorer #9 bài 1, Explorer #10 kệ bài 6, Discoverer #5 bài 2, 3, 5, #6 bài 12–14); nét cũ chỉ còn ở chỗ phải cùng nét với hình cũ trong một câu, một kệ;
   - #7 là chủ đề mới, không có hình cũ phải theo.
2. **Không mũi tên** trong hình giấy cắt (giữ luật SK-058, SK-063 và mọi brief hình vẽ hiện có). Chuyển động thể hiện bằng dải quỹ đạo, nhiều vị trí mờ dần, chuỗi khung, dấu "chỗ em đứng" (mục E). Lý do: mức biết không dạy chiều quay; mũi tên trong thẻ lựa chọn dễ thành dấu hiệu lộ đáp án; chuỗi khung là cách sách tranh vẫn dùng, khớp hướng Sách tranh (SK-043). Ô nào không đọc được thì designer ghi lệch, PM quyết.
3. **Trái Đất được vẽ trong sơ đồ #7** (ngoại lệ có giới hạn cho dòng TEMPLATE "không vẽ hình Trái Đất từ vũ trụ", vốn đặt ra để giữ ý Trái Đất tròn cho Discoverer #7): quả cầu biển xanh, mảng đất không giống châu lục thật, không bản đồ, bờ biển.
4. **Thư mục `content/discoverer/he-mat-troi/`**, tên file theo bảng mục A; topic key `new-solar-system` giữ.
5. **Tên EN bài 7 đổi** từ "Comets, meteors and shooting stars" thành **"Comets, meteorites and shooting stars"**: trong tiếng Anh "meteor" chính là "shooting star", nên tên cũ nói một vật hai lần; tên VI có "thiên thạch" (đá rơi xuống đất). Phiên chính sửa `content/syllabus.json`; PM ghi chú ở SK-062 bảng 1d.
6. **Bộ thẻ mới `set: solar_system`** ("Solar System cards" · "Thẻ hệ Mặt Trời"), như mỗi chủ đề Discoverer khác một bộ; không gộp vào bộ `sky` của Explorer.
7. **Ảnh Mặt Trời chụp từ vũ trụ** (vd NASA SDO, chụp qua kính lọc) được dùng ở bài 3 và bài 8. Explorer #10 cấm loại ảnh này vì bé 5–7 tuổi dễ nghĩ Mặt Trời trông như vậy khi nhìn bằng mắt. Ở Discoverer, đây là bằng chứng cho ý "quả cầu khí rất nóng". Điều kiện: `alt` hoặc câu ô Học nói đây là ảnh chụp từ vũ trụ bằng máy đặc biệt; bài có ô "Cùng người lớn" về an toàn mắt.
8. **"Bóng" là từ đời thường** ở bài 4, 8, không làm từ vựng `core`; Discoverer #12 bài 5 vẫn là bài đầu tiên dạy bóng (`syllabus.md` mục 4 không đổi).
9. **An toàn chỉ ở ô "Cùng người lớn"** bài 3, bài 8; không câu quiz (G3, như SK-063 Quyết định 4). Khác Explorer #10 bài 1, vì ở đó Duy nêu đích danh ý an toàn mắt.
10. **Trùng *Bề mặt Trái Đất* bài 1** (Trái Đất tròn, quả địa cầu là mô hình): bài 1 nhắc lại, không dạy lại; key `earth_mostly_land` không dùng lại.
11. **Ý "nhà khoa học nghiên cứu đá Mặt Trăng"** (bản rà 20/11 mục 4) là một ô Học của bài 4, nối Discoverer #6 bài 4; không làm ý chính, không tên người, không tên chương trình bay.
12. **`level`:** content-editor chấm theo rubric; PM ước 12 điểm (Mức 4). Chấm ra khác 3 thì đổi cả `_topic.md` và danh mục ở bước H2. Thứ tự chủ đề không đổi, vì lộ trình Discoverer 20/11 đi theo mạch kiến thức, không theo Mức (danh mục hiện đã có #2 Mức 4 đứng trước #5 Mức 2).
13. **Việc kèm F** làm trong ticket này: F1 theo phương án (a) PM đề xuất ở SK-063 (đổi ảnh, giữ chữ); F2 theo góp ý 1 của tester SK-063.
14. **Thứ tự 8 bài giữ như danh mục** (nhật thực cuối chủ đề, làm bài ôn ghép Mặt Trời, Trái Đất, Mặt Trăng của bài 1–4).

**Câu hỏi còn mở** (không chặn)
1. *(Duy, nếu muốn đổi)* Quyết định 1 (giấy cắt cho hình vẽ mới từ #7) và Quyết định 2 (không mũi tên). Đổi trước khi designer vẽ thì đỡ vẽ lại.
2. *(Duy)* Danh mục Scientist hiện hành còn trùng #7 (`new-space` bài 1, `earth-sun-and-moon` bài 6–9, 11, 12); sửa khi Duy chốt lộ trình Scientist (`docs/tasks.md` mục 4).
3. *(chuyên môn, Duy)* `[CẦN KIỂM]` của 8 bài; nghe clip VI, nhất là tên hành tinh, "Na-mi-bi-a", "Diêm Vương".

## Ghi chú designer (đợt 1: bộ mảnh, mẫu, F1)

23/11, designer. Tám bài chưa có `.md` nên đợt này theo mục E và ý bài 1, bài 4 ở mục B; chưa chọn ảnh cho bài, chưa ghi mục nào vào `content/images/discoverer/he-mat-troi/`. File repo đã đổi: `design/illustrations/he-mat-troi/` (mới), `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json` (F1), mục này.

**1. Bộ mảnh giấy cắt dùng chung**

Script ở `design/illustrations/he-mat-troi/`: `lib.mjs` (màu, bộ lọc giấy), `kit.mjs` (các mảnh), `samples.mjs` (dựng mẫu và bảng kiểm khung). Chạy từ gốc repo: `node design/illustrations/he-mat-troi/samples.mjs --out <thư mục>`. Bảng mảnh: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bo-manh.jpg`.

| Mảnh | Hàm | Lớp giấy, màu |
| --- | --- | --- |
| Nền vũ trụ | `doc`, `starField` | chàm sẫm `#1A2437` (`cham_deep` pha `than_tre`); sao bốn cánh `#F6EBC4` như trời đêm Explorer #10; chấm sao `giay_lom_deep` |
| Cung Mặt Trời | `sunArc` | tâm ngoài khung, thấy một cung lớn ở mép trái; vòng tia tam giác `vang_hoe` như icon `Topic-new-solar-system`; ba lớp tròn `vang_hoe`, `vang_hoe_light`, lõi `#F7DD94`; không mặt người |
| Trái Đất | `earth` | nhìn từ trên cực Bắc: viền biển sẫm `#2F5F80`, mặt biển `#467FA3`, năm mảng đất tròn méo hai lớp (`#4F7F3A` dưới, `#6E9A45` trên), bốn dải mây là chuỗi cụm tròn giấy sáng; `spin` xoay cả đất và mây; không châu lục thật, bản đồ, bờ biển |
| Nửa sáng, nửa tối | `nightHalf`, `moon` | ánh sáng song song từ phía Mặt Trời. Trái Đất: nửa sáng giữ màu thật, nửa tối phủ giấy chàm sẫm `#16223A` trong mờ 74 % (vẫn thấy mờ đất, mây bên dưới). Mặt Trăng: nửa sáng giấy `#EFE8D6`, nửa tối `cham` |
| Mặt Trăng | `moon` | đĩa `cham`, nửa đĩa giấy sáng, một vùng tối méo và một hố nhỏ đặt chéo xa nhau (bản thử ba hố tròn nhìn thành mặt người, đã bỏ); `opacity` < 1 là giấy trong mờ cho vị trí đi trước |
| Dải quỹ đạo | `orbitBand` | vòng tròn (hoặc elip khi nhìn nghiêng, cho bài 2) giấy `giay_lom` mờ 32 %, rộng 7–9 px trên khung 1024, tô kín, không nét, không đầu mũi tên |
| Dấu "chỗ em đứng" | `marker` | `house` (mặc định): nhà nhỏ đứng trên mép quả cầu, thân `vang_hoe`; mái thấp, ống khói, cửa, ô cửa `vang_hoe_deep`; chân nhà là một mảng đất; `dim` phủ giấy chàm 30 % khi nhà ở nửa tối, vẫn thấy vàng để bé theo. `dot`: chấm `vang_hoe` hai lớp |

Mọi lớp có bóng giấy nướng sẵn (bộ lọc `paperE`, `paperFlat`: mép giấy xé bằng displacement, đổ bóng mực sẫm `#06080D` vì nền tối). Grep SVG mẫu: 0 `stroke`, 0 gradient, 0 `<text>`, không số, không mũi tên. Mây không chạy theo vòng quanh tâm: bản đầu vẽ dải mây cong theo vòng, nhìn như vệt quay, đã đổi.

**2. Hai sơ đồ mẫu** (JPEG 1024×768 ở scratchpad, chưa vào `content/images/own/`)

- Bài 1, chuỗi ba khung cùng cảnh, nhìn từ trên xuống, Mặt Trời ở mép trái. Đất, mây và nhà xoay cùng nhau; nửa sáng, nửa tối đứng yên theo Mặt Trời. Thứ tự đúng chiều quay thật (ngược chiều kim đồng hồ nhìn từ cực Bắc), dù bài không dạy chiều.
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai1-ngay-dem-1-ngay.jpg`: nhà quay về phía Mặt Trời (ban ngày)
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai1-ngay-dem-2-chieu-toi.jpg`: nhà nằm trên đường ranh sáng tối (chiều tối)
  - `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai1-ngay-dem-3-dem.jpg`: nhà ở nửa tối (ban đêm)
  - Tờ xem cả chuỗi: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai1-chuoi-khung.jpg`. Biến thể dấu chấm: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai1-ngay-dem-1-ngay-cham.jpg`
- Bài 4: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai4-trang-doi-hinh.jpg`. Trái Đất ở giữa, dải quỹ đạo, Mặt Trăng ở tám vị trí, nửa sáng luôn quay về Mặt Trời. Vị trí đi trước mờ dần (24 % → 100 %); vị trí cuối, rõ nhất, là trăng tròn ở phía xa Mặt Trời. Biến thể bốn vị trí: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/bai4-trang-doi-hinh-4-vi-tri.jpg`.
- Bảng kiểm khung: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/kiem-khung-bai1.jpg`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/kiem-khung-bai4.jpg`. Mỗi hàng là một hình, cắt giữa như app: trang Học 0,85:1, ô kệ 1:1 (101 pt), thẻ 5:2, ô vuông lớn.

Kết quả kiểm khung:
- **Cắt vuông, cắt 5:2, trang Học:** cả bốn hình đều đọc được. Mọi thứ cần thấy nằm trong vùng giữa còn lại sau cả hai kiểu cắt (x 128–896, y 179–589). Cung Mặt Trời vẫn nhận ra nhờ vòng tia; ở trang Học chỉ còn mép cung. Khung "chiều tối" bài 1 có nhà ở đáy quả cầu, cách mép dưới khung 5:2 khoảng 14 px; muốn Trái Đất to hơn thì phải bỏ yêu cầu vừa khung 5:2.
- **Ô kệ 101 pt:** Trái Đất còn khoảng 40 pt, nhà khoảng 7 pt. Vẫn thấy rõ nửa sáng, nửa tối, nhưng nhà rất nhỏ. Hình dùng cho thẻ `order_sequence` hoặc món kệ nên xuất một bản vuông riêng: Trái Đất to hơn, chỉ còn mép Mặt Trời (như bản `.5x2` riêng ở SK-063).

**Chỗ thiếu mũi tên vẫn khó đọc (PM xem):**
1. **Nhà nằm ngang ở khung ngày và khung đêm.** Mái chĩa ra ngoài quả cầu, nên ở cỡ nhỏ nhà hơi giống một mũi tên (ở khung ngày, chĩa vào Mặt Trời). Đã hạ mái, thêm ống khói, cửa và mảng đất dưới chân để nhà ra dáng nhà hơn. Biến thể chấm vàng hoè không bị lỗi này, nhưng ít nghĩa "nhà em" hơn. Đề xuất giữ nhà; PM chốt. Không thêm mũi tên.
2. **Bài 1:** một khung đứng riêng chỉ cho thấy sáng, tối, không cho thấy "quay"; phải đi cả chuỗi khung. Cả chuỗi đọc được không cần mũi tên. Ô Học nào chỉ có chỗ cho một hình thì nên chọn khung ngày hoặc khung đêm, kèm câu nói Trái Đất quay.
3. **Bài 4, ý chính 3** ("ta thấy phần sáng nhiều hay ít nên trăng khuyết rồi lại tròn") **không đọc được từ góc nhìn trên xuống**, có mũi tên cũng vậy: bé cần một hình nhìn từ chỗ đứng trên Trái Đất. Sơ đồ chỉ đọc được hai ý: "lúc nào cũng một nửa sáng, quay về Mặt Trời" và "Mặt Trăng đi một vòng quanh Trái Đất". Đề xuất cho content-editor và designer đợt 2: đặt sơ đồ cạnh ảnh trăng thật nhiều hình dạng, hoặc thí nghiệm quả bóng và ngọn đèn (giấy cắt, bạn nhỏ vẽ từ phía sau). Không vẽ hình pha trăng ở vòng ngoài sơ đồ, vì dễ làm bé nghĩ Mặt Trăng trong vũ trụ có hình khuyết.
4. **Tám vị trí:** vị trí mờ nhất đứng sát vị trí rõ nhất (cuối vòng). Bản bốn vị trí cho thấy thứ tự rõ hơn, nhưng vòng bị hở. Đề xuất dùng bản tám vị trí cho ô Học, bản bốn cho câu hỏi nếu cần.

**3. F1: ảnh mây giông #5 bài 2**

- Ảnh mới: "Cloud Burst" của Richard N Horne, giấy phép CC BY 4.0, trên Wikimedia Commons. Trang gốc: https://commons.wikimedia.org/wiki/File:Cloud_Burst.jpg
  - Đã mở trang gốc 23/11 (API extmetadata): LicenseShortName CC BY 4.0, Artist Richard N Horne, Credit "Own work", mô tả "Intense localized precipitation from a cumulonimbus cloud.", không có Restrictions.
  - Nội dung ảnh: mây vũ tích trên biển lúc chiều tối. Thân mây cao như cái tháp, khối mây dưới tối sẫm, có màn mưa xám. Không có sét, người, tàu, nhà.
- Đã sửa `learn.explore.explore_cloud` trong `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json`:
  - đổi nguồn, giấy phép, `note`;
  - `crop` {left 0,17 · top 0,1 · width 0,66 · height 0,8}: giữ trọn đỉnh tháp và màn mưa, bỏ đám mây rời bên trái và phần lớn mặt biển;
  - giữ khoá; sáu chỗ `same_as` không đổi: bài 2 có `tray_tall_cloud`, `q1_tall`, `q2`, `vocab.thunderstorm`; bài 3 có `w1`, `q2_thunderstorm`. `alt` "A very tall storm cloud" vẫn đúng.
- Đã chạy `node tools/content-cli/src/cli.ts images fetch content/images/discoverer/thoi-tiet-va-thien-tai`. Kết quả: 7 file chọn ảnh, 59 ảnh, 1 tải mới, 0 lỗi, 0 dòng "Ảnh lệch khung". Ảnh sau xử lý 845×682 (1,24:1), `changes: cropped`.
- Xem khung (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/f1/final-frames.jpg`):
  - trang Học, ô kệ, thẻ từ có hình 1:1 (bài 3 `q2_thunderstorm`), thẻ Từ mới 4:3: thấy trọn tháp, chân mây tối và màn mưa;
  - thẻ 5:2 (bài 2 q1, ba lựa chọn): chỉ còn giữa thân tháp và mép trên khối mây tối. Vẫn đọc là mây cao, sẫm, nhưng không thấy đỉnh tháp và màn mưa;
  - trên kệ, ảnh khác rõ `tray_dark_base` (dải mây thềm thấp, dẹt) và `tray_cloud_flash` (ban đêm, sét trong mây).
- `content/.build/pack/catalog/v1/manifest.json` còn ghi ảnh cũ cho tới lần `build` sau (phiên chính).

## Phiên chính xem mẫu (23/11)

Duyệt hai sơ đồ mẫu và bộ mảnh; designer vẽ hết sau khi biên tập viên viết xong brief.
- **Bài 1, chuỗi ba khung:** giữ **nhà** làm dấu "chỗ em đứng" (theo đề xuất designer), không dùng chấm. Ba khung chỉ dùng cùng nhau (ô Học hoặc thẻ `order_sequence`), không để một khung đứng riêng làm hình "Trái Đất quay".
- **Bài 4:** bản **tám vị trí** cho ô Học (thấy đủ các hình trăng); bản bốn vị trí dùng khi ô nhỏ (kệ, thẻ 5:2). Ý "ta thấy phần sáng nhiều hay ít" dùng ảnh trăng thật nhiều hình dạng đặt cạnh sơ đồ, không cố nói bằng sơ đồ nhìn từ trên xuống.
- **Ô kệ và thẻ xếp:** xuất bản vuông riêng, Trái Đất to hơn; không ép hình 4:3 cắt vuông.
- **F1:** ảnh "Cloud Burst" đạt. Thẻ 5:2 ở bài 2 q1 nên dời khung cắt xuống để thấy chân mây sẫm và màn mưa (ý "sẫm" quan trọng hơn ý "cao" ở khung dẹt); designer sửa ở đợt 2.

## Ghi chú content-editor (bài 5–8)

23/11, content-editor (biên tập viên thứ hai), nháp AI, chưa duyệt. Chưa chạy lệnh nào (`validate`, `ids` do phiên chính chạy). Bốn file mới, mọi dòng `id:` để trống, `ai_draft: true`:
- `content/discoverer/he-mat-troi/05-cac-hanh-tinh-da.md`
- `content/discoverer/he-mat-troi/06-cac-hanh-tinh-khong-lo.md`
- `content/discoverer/he-mat-troi/07-sao-choi-thien-thach-va-sao-bang.md`
- `content/discoverer/he-mat-troi/08-nhat-thuc-va-nguyet-thuc.md`

Không sửa `_topic.md`, bài 1–4, `TEMPLATE.md`, #6 bài 14. Slug giữ đúng mục A (không rút).

### 1. Quyết định tự chốt (ticket không nói) và lý do

1. **Ý chính rút chữ, không đổi ý.** Mỗi ý chính tối đa mười từ EN (có ý là hai câu ngắn, cộng lại không quá mười). Phần bị rút nằm ở ô Học: bài 5 vế "quả cầu lớn" ở câu ví dụ từ `planet`; bài 7 "đi quanh Mặt Trời" ở ô Sao chổi; bài 8 "ban ngày trời tối", "chỉ vào đêm trăng tròn", "đỏ sẫm" ở ví dụ ô Nhật thực, Nguyệt thực.
2. **Từ vựng lệch gợi ý:**
   - bài 5: từ `core` thứ ba là `rust` · "gỉ sắt" (vật quen, giải thích màu Sao Hoả; câu Từ mới q2);
   - bài 7: `extra` "meteor" đổi thành `meteor_shower` · "mưa sao băng" ("meteor" chỉ là tên khác của "shooting star"; câu ví dụ VI không dịch được mà không chèn chữ Anh);
   - bài 8: bỏ `core` "eclipse" (tiếng Việt không có một từ chung cho nhật thực và nguyệt thực), còn ba `core` (solar eclipse, lunar eclipse, block); thêm `extra` `line_up` · "thẳng hàng".
3. **Không vẽ mô hình hệ Mặt Trời thứ hai.** Bài 5 (ô `explore_family`, từ `planet`) và bài 6 (ô `explore_giants`) dùng lại `explore_system` của bài 2. **Đề xuất cho designer:** khi vẽ `explore_system`, chấm Sao Mộc to nhất, chấm Sao Thổ thứ hai (brief bài 2 chỉ ghi "bốn chấm ngoài to hơn"), để hình khớp câu q1, q5 bài 6.
4. **Thẻ bài 7 là `comet_card`** (`_topic.md` Còn mở 4): sao chổi là vật mới nhất của bài, hình đẹp để sưu tầm; hố thiên thạch dễ thành thẻ về một địa danh (G2). Hố vẫn có ở ô Học `explore_crater`.
5. **Câu q6 bài 7 Na nói đúng** ("Shooting stars cannot be stars. Real stars are huge suns.", đáp án Đúng), vì `_topic.md` muốn bài 5–8 thêm câu Đúng và để bé không quen "Na luôn sai". Bé còn giữ ý sai vẫn chọn "Na chưa đúng", nên câu vẫn bắt `shooting_star_is_a_star` (như #6 bài 13 q6).
6. **Lời Na câu q6 bài 5, 6, 8 là tình huống hay lập luận, không chép nguyên `statement`** của `_topic.md`, để câu là DOK 3 (bắt lỗi lập luận); `explanation_correct` đứng một mình, bài 8 đúng chữ `correction`.
7. **Bài 8 không có mốc "rất xa":** ba câu Khởi động đều ôn trong chủ đề (bài 7, 1, 3), theo "ôn trộn bài 1–7" của mục B. Cả chủ đề vẫn đủ ba mốc.
8. **Bài 8 w2 hỏi lại câu "Em nghĩ sao?" của bài 1** bằng câu khẳng định đáp án **Đúng** ("When it is day here, it is night somewhere else."), dùng lại ảnh câu q5 bài 1, để khác câu q5 bài 1 (đáp án Sai).
9. **Bài 7 w2 không dùng câu "Earth goes around the Sun once a day."** (bài 3 w1 đã hỏi đúng câu đó); thay bằng `fill_blank_bank` ba từ của bài 1, 2 (spin, orbit, Solar System), cả câu là giấy cắt của bài 1, 2.
10. **Bài 6 câu q5 (`picture_bar_chart`) có số trong cột** (1, 11, 9, 4 Trái Đất xếp hàng): ngoại lệ có chủ ý của luật "ít số" (mục B luật 8), vì đọc biểu đồ cột là kỹ năng; số có `[CẦN KIỂM]`. Giá trị 11 lớn hơn 10 nên app vẽ cột liền, không khối đếm.
11. **`rarity: rare` cho `total_eclipse_card`** theo gợi ý `_topic.md`; PM đổi về `common` nếu muốn.
12. **Ảnh Mặt Trời chụp từ vũ trụ** chỉ ở bài 8 (w3 lựa chọn, q6 hình câu hỏi), theo Quyết định 7; bài 5, 6, 7 không dùng ảnh Mặt Trời.

### 2. Dòng cho `_topic.md` (phiên chính gom vào đúng bảng)

**Bảng Kế hoạch tám bài, sửa bốn dòng 5–8** (cột ý chính giữ; cột từ và thẻ):

| Bài | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- |
| 5 | `venus_is_a_star` · chưa đúng | planet, rocky, rust · Mercury, Venus, Mars | `mars_card` |
| 6 | `pluto_is_a_planet` · chưa đúng | giant, ring, dwarf planet · Jupiter, Saturn, Uranus, Neptune | `saturn_card` |
| 7 | `shooting_star_is_a_star` · **đúng** | comet, shooting star, meteorite · tail, meteor shower | `comet_card` |
| 8 | `moon_too_small_to_block_sun` · chưa đúng | solar eclipse, lunar eclipse, block · shadow, line up | `total_eclipse_card` |

**Bảng Khởi động, bốn dòng:**

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 5 | bài 4 (hôm trước), TF "The Moon shines by light from the Sun." · Đúng | `da-va-dat/vo-trai-dat` (sáu bài, khoảng một tuần), SC "Under soil and sea, what is Earth's crust?" · đá ✓; băng; nước | `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (bốn mươi mốt bài, rất xa), TF "Land covers most of Earth's surface." · Sai |
| 6 | bài 5 (hôm trước), TF "Venus is the hottest planet." · Đúng | `da-va-dat/xuong-toi-loi-trai-dat` (sáu bài, khoảng một tuần), SC "What is Earth's outer core most like?" · sắt nóng chảy đang rót ✓; quả cầu sắt đặc; đá hoa cương | `thoi-tiet-va-thien-tai/mua-mua-bao` (hai mươi hai bài, rất xa), SC "Which one has winds spinning around a calm eye?" · cơn bão nhìn từ vũ trụ ✓; mây vươn cao trên biển; đám mây mưa |
| 7 | bài 6 (hôm trước), SC "Which planet has the widest rings?" · Sao Thổ ✓; Sao Mộc; Sao Hoả | bài 2 (năm bài, khoảng một tuần), FBB "Earth's path around the Sun is its {1}." · orbit ✓; spin; Solar System | `khung-long/vi-sao-khung-long-bien-mat` (ba mươi tư bài, rất xa), TF "Long ago, a giant rock from space hit Earth." · Đúng |
| 8 | bài 7 (hôm trước), SC "Which one has a long, glowing tail?" · sao chổi ✓; sao băng; thiên thạch | bài 1 (bảy bài, khoảng một tuần), TF "When it is day here, it is night somewhere else." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 3 (năm bài, khoảng một tuần), SC "Which one is the biggest?" · Mặt Trời ✓; Trái Đất; Mặt Trăng |

- Bài 5, 6, 7 có đủ ba mốc; bài 8 chỉ ôn trong chủ đề (quyết định 7 ở trên).
- Bài được ôn dạy đúng ý câu ôn: bài 4 ý một (trăng sáng nhờ Mặt Trời); #6 bài 13 ý một (vỏ là đá); #1 bài 1 ý ba; bài 5 ô Sao Kim; #6 bài 14 ý một và món kệ `tray_molten_iron`; #5 bài 3 ý hai (mắt bão); bài 6 ô Sao Thổ; bài 2 ô Quỹ đạo; #2 bài 5 ý một; bài 7 ô Sao chổi; bài 1 câu q5; bài 3 ý ba.

**Bảng Đáp án Đúng/Sai, chín dòng:**

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 5 | w1 "The Moon shines by light from the Sun." | Đúng |
| 5 | w3 "Land covers most of Earth's surface." | Sai |
| 5 | q6 `venus_is_a_star` "That bright light at dawn must be a star." | Sai |
| 6 | w1 "Venus is the hottest planet." | Đúng |
| 6 | q6 `pluto_is_a_planet` "Pluto circles the Sun, so it is a planet." | Sai |
| 7 | w3 "Long ago, a giant rock from space hit Earth." | Đúng |
| 7 | q6 `shooting_star_is_a_star` "Shooting stars cannot be stars. Real stars are huge suns." | Đúng |
| 8 | w2 "When it is day here, it is night somewhere else." | Đúng |
| 8 | q6 `moon_too_small_to_block_sun` "The small Moon cannot cover the huge Sun." | Sai |

- Bài 5 tới 8: chín câu, năm Đúng, bốn Sai. Cả chủ đề: hai mươi tư câu, mười một Đúng, mười ba Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được.

**Bảng `multi_choice`, bốn dòng:**

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 5 | q3 "Which ones are rocky planets?" | ba |
| 6 | q3 "Which ones have solid ground?" | hai |
| 7 | q3 "Which one could you hold in your hand?" | một |
| 8 | q3 "Which pictures show an eclipse?" | hai |

- Cả chủ đề tám câu: một đáp án hai câu (bài 2, 7), hai đáp án bốn câu (bài 1, 4, 6, 8), ba đáp án hai câu (bài 3, 5). Không số nào quá một nửa (hai đáp án đúng bằng một nửa).
- Format khác: `order_sequence` bài 6 q4 (bốn thẻ, ấm tới lạnh), bài 7 q4 (ba thẻ, hành trình thiên thạch); `picture_bar_chart` bài 6 q5. Câu Từ mới (`fill_blank_bank` q2): `rust`, `ring`, `meteorite`, `lunar_eclipse`.

**Bảng Thẻ thưởng, bốn dòng:**

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 5 | `mars_card` Mars · Sao Hoả | common | The red planet · Hành tinh đỏ | Mars has the tallest volcano we know. It is far taller than Earth's highest mountain. · Sao Hoả có ngọn núi lửa cao nhất mà ta biết. Nó cao hơn núi cao nhất Trái Đất rất nhiều. | ảnh mới, núi lửa Olympus Mons nhìn từ trên cao (NASA Viking) |
| 6 | `saturn_card` Saturn · Sao Thổ | common | The ringed giant · Hành tinh có vành đai | Saturn is mostly light gas. In a giant bath, it would float! · Sao Thổ chủ yếu là khí nhẹ. Nếu có một bồn nước khổng lồ, nó sẽ nổi! | ảnh mới, Sao Thổ nhìn từ trên cao, bóng quả cầu trên vành đai (NASA Cassini) |
| 7 | `comet_card` Comet · Sao chổi | common | Icy visitor · Vị khách băng giá | Some comets come back again and again. One returns about every seventy-six years. · Có những sao chổi quay lại nhiều lần. Có một sao chổi cứ khoảng bảy mươi sáu năm lại ghé qua. | ảnh mới, sao chổi sáng trên cảnh đất (khác hai ảnh sao chổi của bài) |
| 8 | `total_eclipse_card` Total solar eclipse · Nhật thực toàn phần | rare | Day turns dark · Ngày bỗng tối | When the Sun is fully hidden, a white glow appears. It is the Sun's thin outer air. · Khi Mặt Trời bị che kín, một quầng sáng trắng hiện ra. Đó là lớp khí mỏng bên ngoài Mặt Trời. | ảnh mới, quầng sáng nhật thực toàn phần (NASA) |

- Bốn key không trùng thẻ nào trong `content/` (grep `^### \w+_card`, 23/11).

**Bảng Danh sách hình giấy cắt, thay dòng "5–8":**

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 5, 6 | — | Không có hình mới. Bài 5 ô `explore_family`, từ `planet`; bài 6 ô `explore_giants` dùng lại `explore_system` bài 2 | — |
| 7 | — | Không có hình mới. Câu w2 dùng lại `q1`, `explore_spin` (bài 1), `explore_orbit`, `explore_system` (bài 2) | — |
| 8 | `explore_solar` | Nhìn từ trên: cung Mặt Trời mép trái, Mặt Trăng giữa, Trái Đất phải, thẳng hàng; dải bóng chàm hẹp thuôn từ Mặt Trăng chạm một đốm tối trên nửa sáng Trái Đất; nhà nhỏ trong đốm tối | từ `line_up` |
| 8 | `explore_lunar` | Cùng bộ mảnh: cung Mặt Trời mép trái, Trái Đất giữa, dải bóng chàm thuôn sang phải, Mặt Trăng nằm trọn trong bóng tô đỏ nâu sẫm; nhà nhỏ ở nửa tối | — |
| 8 | `explore_near_far` | Qua vai một bạn nhỏ (từ phía sau) lúc chiều tối: ngón cái gần mắt che cột đèn ở xa, ánh đèn hé quanh mép ngón tay; không có Mặt Trời | từ `block` |
| 8 | `explore_safe` | Ô Cùng người lớn: người lớn và bạn nhỏ (từ phía sau) quay lưng về Mặt Trời, xem hình lưỡi liềm sáng hiện trên tờ giấy qua hộp lỗ kim; không ai ngẩng lên; Mặt Trời không có trong khung | — |
| 8 | `q4_solar`, `q4_lunar`, `q4_side` | Ba lựa chọn khung vuông, cùng bộ mảnh, Mặt Trời mép trái, không nhà: Mặt Trăng ở giữa (cố ý sai); Trái Đất ở giữa, trăng đỏ trong bóng (đúng); Trái Đất ở giữa, trăng ở phía trên ngoài bóng, bán nguyệt (cố ý sai) | — |

- Bài 5 tới 8 thêm **bảy** hình giấy cắt, cả bảy ở bài 8. Dải bóng là dải giấy thuôn dần, không có đầu nhọn như mũi tên.

**Bảng Hình dùng chung, thêm (gốc ở bài 5–7, bài sau dùng lại):**

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `explore_mercury` · bài 5 | Sao Thuỷ (MESSENGER) | A small grey planet covered in craters · Hành tinh nhỏ màu xám, đầy hố |
| `explore_venus` · bài 5 | Sao Kim phủ mây | A planet wrapped in thick, pale clouds · Hành tinh phủ kín mây dày, màu nhạt |
| `explore_mars` · bài 5 | Sao Hoả (Viking) | A red-orange planet · Hành tinh màu đỏ cam |
| `tray_jupiter` · bài 5 | Sao Mộc có Vết Đỏ Lớn | A huge striped planet with a red spot · Hành tinh rất lớn có sọc và một vết đỏ |
| `rocky` · bài 5 | Mặt đất đầy đá trên Sao Hoả | Red, rocky ground on Mars · Mặt đất đỏ đầy đá trên Sao Hoả |
| `q6` · bài 5 | Sao Kim lúc rạng sáng | A very bright dot in the dawn sky · Chấm sáng rực trên bầu trời rạng sáng |
| `explore_saturn` · bài 6 | Sao Thổ (Cassini) | A pale yellow planet with wide rings · Hành tinh vàng nhạt có vành đai rộng |
| `tray_uranus`, `tray_neptune` · bài 6 | Sao Thiên Vương, Sao Hải Vương (Voyager 2) | A smooth, pale blue planet · Hành tinh màu xanh lơ nhạt, mặt nhẵn; A deep blue planet with white clouds · Hành tinh xanh thẫm có mây trắng |
| `explore_pluto` · bài 6 | Diêm Vương (New Horizons) | A pale, icy world with a heart shape · Một thế giới băng giá có vùng hình trái tim |
| `explore_comet`, `explore_shooting_star`, `explore_meteorite` · bài 7 | Sao chổi, sao băng, thiên thạch trên băng | xem bài 7 |

**Bảng Tên gọi, thêm:**

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| hành tinh đá · bằng đá | rocky planet · rocky | hành tinh đá · bằng đá | Từ `core` bài 5 |
| gỉ sắt | rust | gỉ sắt | Từ `core` bài 5 |
| hành tinh khổng lồ | giant planet; giant | hành tinh khổng lồ; khổng lồ | Từ `core` bài 6 |
| vành đai | ring; rings | vành đai | Từ `core` bài 6 |
| hành tinh lùn | dwarf planet | hành tinh lùn | Từ `core` bài 6 |
| sao chổi · đuôi | comet · tail | sao chổi · đuôi | Bài 7 |
| sao băng · mưa sao băng | shooting star · meteor shower | sao băng · mưa sao băng | Không dùng "meteor" đứng một mình |
| thiên thạch | meteorite | thiên thạch | Chỉ đá đã rơi tới mặt đất; đá còn bay ngoài vũ trụ gọi "hòn đá từ vũ trụ", "đá vũ trụ". `[CẦN KIỂM]` cách dùng phổ thông rộng hơn |
| hố thiên thạch | crater (bài 7) | hố thiên thạch | "crater" · "hố" là từ `core` bài 4 |
| nhật thực · nguyệt thực | solar eclipse · lunar eclipse | nhật thực · nguyệt thực | Không có từ VI chung cho "eclipse"; câu VI nói "nhật thực hay nguyệt thực" |
| che khuất | block | che khuất; che | Từ `core` bài 8 |
| thẳng hàng | line up | thẳng hàng | Từ `extra` bài 8 |
| kính chuyên dụng | eclipse glasses | kính chuyên dụng | Chỉ ở ô Cùng người lớn bài 8 |

### 3. Đề xuất sửa `_topic.md` (biên tập viên bài 1–4 hoặc phiên chính; tôi không sửa file đó)

1. `venus_is_a_star`: `correction.en` "The Morning Star is Venus, a planet lit by the Sun." có mười một từ, quá luật mười. Đề xuất "The Morning Star is Venus, a planet lit by sunlight." (mười từ, đúng chữ `explanation_correct` câu q6 bài 5); VI giữ.
2. `note` của `venus_is_a_star`, `pluto_is_a_planet`, `moon_too_small_to_block_sun` ghi "câu q6 lời Na theo `statement` (Sai)": sửa thành lời Na thực dùng (bảng Đúng/Sai ở trên).
3. `note` của `shooting_star_is_a_star` ghi "(Sai)": câu q6 bài 7 nay là **Na đúng** (quyết định 5 ở trên).
4. Danh sách hình giấy cắt "Hai mươi bốn hình … ở bài 1 tới 4" cộng thêm bảy hình bài 8: chủ đề ba mươi mốt hình giấy cắt.

### 4. Phụ thuộc vào bài 1–4 (key hình, slug)

- Bài 5–8 dùng lại các key theo bảng Quy ước hình và Hình dùng chung của `_topic.md`. Đã đối chiếu file bài 1, 2, 3 (23/11): `q1`, `q5`, `q6`, `explore_spin` (bài 1), `explore_orbit`, `explore_system`, `q1_moon` (bài 2), `explore_star`, `explore_far_suns` (bài 3) có thật, `alt` chép đúng.
- **Bài 4 chưa có file** lúc bàn giao. Bài 6, 8 dùng `explore_moon_rock`, `explore_moon_orbit`, `explore_shapes`, `explore_sunlit` của bài 4 theo bảng `_topic.md`, `alt` chép từ bảng đó. Nếu bài 4 đặt key hay `alt` khác thì `validate` không bắt (dùng lại hình bài khác không được kiểm), nên phiên chính grep lại bốn key này sau khi bài 4 xong.
- `recall_from.lesson` trỏ bài 1, 2, 3, 4, 5, 6, 7 cùng chủ đề: chạy `ids` đúng thứ tự `_topic.md`, bài 1 … bài 8.

### 5. Còn chưa chắc

1. **Số từ EN màn Học** vượt ba mươi: bài 6 khoảng ba mươi hai, bài 7 khoảng ba mươi tư, bài 8 khoảng ba mươi chín (năm ô; bài 8 có ô Cùng người lớn bắt buộc). Cách rút ghi ở Ghi chú cho dev từng bài; PM chốt (như `_topic.md` Còn mở 5).
2. **Ảnh Sao Hải Vương:** ảnh Voyager 2 cũ tăng màu xanh; bản xử lý lại gần màu thật thì giống Sao Thiên Vương. Hai ảnh `tray_uranus`, `tray_neptune` phải khác rõ khi che nhãn (kệ bài 6).
3. **Bài 7 q4, thẻ "đá ngoài vũ trụ"** dùng ảnh thật một tiểu hành tinh (Bennu, Eros) để cả ba thẻ là ảnh chụp; tiểu hành tinh to hơn hòn đá thành sao băng rất nhiều. `[CẦN KIỂM]` chuyên môn.
4. **Bài 6 q1:** hình câu hỏi và lựa chọn sai `q1_earth` cùng là ảnh Trái Đất; phương án thay ghi ở dòng `>` của câu.
5. **Bài 6 q3:** hình câu hỏi là mặt đất Sao Hoả (gợi "mặt đất rắn"), có thể gợi lựa chọn Sao Hoả; phương án thay ghi ở dòng `>`.
6. **"Nóng nhất vì không khí dày giữ nhiệt"** (bài 5, 6): nói đơn giản, chạm mức hiểu một chút; không nói "nhà kính".
7. **Grep chữ cấm:** "Cuội" (chú Cuội) khớp với "hòn cuội" ở kệ bài 7 (món bẫy `tray_pebble`): không phải truyện chú Cuội, giữ.
8. **`[CẦN KIỂM]` cần chuyên môn nhất:** Sao Kim nóng nhất và lý do; màu đỏ Sao Hoả do ô-xít sắt; Olympus Mons; Vết Đỏ Lớn rộng hơn Trái Đất; cả bốn hành tinh khổng lồ có vành đai; Sao Thổ "nổi trên nước"; đường kính các hành tinh so với Trái Đất (biểu đồ bài 6); thứ tự nhiệt độ Sao Hoả, Sao Mộc, Sao Thổ, Sao Hải Vương; Diêm Vương nhỏ hơn Mặt Trăng; đuôi sao chổi hướng ra xa Mặt Trời; sao băng nhỏ hơn hạt cát, kéo dài khoảng một giây; thiên thạch Hoba; Meteor Crater; sao chổi Halley khoảng bảy mươi sáu năm; nhật thực toàn phần vài phút, chỉ lúc trăng non; nguyệt thực chỉ đêm trăng tròn, trăng đỏ; Mặt Trời to hơn và xa hơn Mặt Trăng khoảng bốn trăm lần; kính ISO 12312-2; cách dùng "thiên thạch".

## Ghi chú content-editor (bài 1–4, _topic, F2, G)

23/11, content-editor (biên tập viên thứ nhất), nháp AI, chưa duyệt. Chưa chạy lệnh nào (`validate`, `ids`, `tts` do phiên chính chạy). Mọi dòng `id:` mới để trống, `ai_draft: true`. Slug giữ đúng mục A (không rút).

**File đã viết, sửa**
- Mới: `content/discoverer/he-mat-troi/_topic.md`, `01-trai-dat-tu-quay-ngay-va-dem.md`, `02-trai-dat-quay-quanh-mat-troi-mot-nam.md`, `03-mat-troi-la-ngoi-sao-gan-ta-nhat.md`, `04-mat-trang-trang-tron-trang-khuyet.md`.
- F2: `content/discoverer/da-va-dat/14-xuong-toi-loi-trai-dat.md` ý chính 2 và dòng `>` ngay dưới.
- G: `content/TEMPLATE.md` đoạn **Hình** (câu mở đầu), đoạn "Hình vẽ giấy cắt style E cho hình nội dung", gạch đầu dòng `[hình vẽ]`.

**`level` và `difficulty`** (`_topic.md` mục "Frontmatter và chấm Mức"): A3 · B2 · C3 · D2 · E2 = mười hai điểm, **Mức 4**, khớp ước lượng PM (Quyết định 12). Nếu tính D3 hay E3 thì mười ba điểm, vẫn Mức 4. **Phiên chính đổi `level: 3` thành `level: 4`** ở `content/syllabus.json` (bước H2).

**Misconception:** tám key của mục B, giữ nguyên tên gợi ý (không key nào trùng key Discoverer đã có; grep 23/11 cả `content/discoverer/*/*.md` và `_topic.md`). Bài 1–4 gắn câu q6: `sun_moves_around_earth`, `seasons_from_distance`, `sun_not_a_star`, `moon_phases_earth_shadow`; bài 5–8 (đã soạn) gắn bốn key còn lại. Grep `^misconception:` trong `he-mat-troi`: tám dòng, tám key khác nhau.

**Khuôn chung bài 1–4**
- Học năm ô: ô đầu nhắc lại một câu ý Explorer (bài 1: E10/2, 3; bài 2: E5/5; bài 3: E10/1, 5; bài 4: E10/4), ba ô ứng ba ý chính, ô thứ năm là ô bằng chứng hoặc ô phụ (bài 1 "Như đang đi", bài 2 "Bắc và nam", bài 3 "Cùng người lớn", bài 4 "Đá Mặt Trăng"). Ghép ý chính với ô tính tay theo `KeyPointPictures.match`, ghi ở từng bài.
- Quiz: DOK 1, 1, 2, 2, 2, 3; bài 1, 3, 4 năm format, bài 2 bốn format; câu q6 lời Na, đúng một câu `misconception`. `multi_choice`: bài 1 hai đáp án, bài 2 một, bài 3 ba, bài 4 hai.
- Khởi động: không câu nào trỏ bài Explorer; ý Explorer hỏi bằng `prior_knowledge`. Ba mốc đủ trong bài 1–4: hôm trước (bài 1 trỏ #6 bài 14; bài 2, 3, 4 trỏ bài liền trước), khoảng một tuần (bài 4 w2, #6 bài 13), rất xa (bài 1 w2 *Đất và nước trên Trái Đất*; bài 3 w2 *Nắng, mưa, gió, mây*).
- Câu Đúng/Sai bài 1–4: sáu Đúng, chín Sai.
- An toàn chỉ ở ô "Cùng người lớn" bài 3; không câu Khởi động, Quiz nào hỏi an toàn. Ảnh Mặt Trời chụp từ vũ trụ (SDO) trong bài 1–4 chỉ ở bài 3 (Quyết định 7); ô `explore_star` và `alt` nói "chụp từ vũ trụ bằng máy đặc biệt". Bài 2, 4 dùng ảnh `q3_sun` của *Núi lửa* (chụp từ mặt đất) cho lựa chọn "Mặt Trời".

**Quyết định tự chốt (ticket không nói) và lý do**
1. **Bài 1, chuỗi khung bốn khung** (`explore_spin`, câu q4): thêm khung "vừa quay vào vùng sáng" (Mặt Trời mọc) vào trước chuỗi ba khung đã duyệt (ngày, chiều tối, đêm). Lý do: câu q4 xếp một vòng quay cần đủ bốn mốc; với ba thẻ và mốc đầu cho sẵn thì câu gần như không còn gì để xếp. Designer dựng thêm một khung từ bộ mảnh (nhà ở mép trên, chỗ ranh sáng tối). `explore_halves` là khung ngày đứng riêng ở ô "Hai nửa" (ô một hình nói về hai nửa, đúng gợi ý của designer; không dùng làm hình "Trái Đất quay").
2. **Bài 4 theo mẫu đã duyệt:** `explore_moon_orbit` là bản tám vị trí (ô Học); `explore_phases` đổi từ sơ đồ có hình pha ở vòng ngoài (bản nháp đầu) thành hình ghép ba ảnh trăng thật (lưỡi liềm, bán nguyệt, tròn), đúng cách phiên chính chốt cho ý "thấy phần sáng nhiều hay ít". Ba lựa chọn câu q5 dựng từ bản bốn vị trí. **`alt` của `explore_moon_orbit` đổi** thành "The Moon at eight places around Earth" · "Mặt Trăng ở tám chỗ quanh Trái Đất"; bài 8 dùng lại hình này ở hai chỗ (`08-nhat-thuc-va-nguyet-thuc.md`, quanh dòng 186 và 555) còn chép `alt` cũ "four places": **phiên chính hoặc biên tập viên bài 5–8 sửa** (tôi không sửa bài 5–8).
3. **Bài 2, `explore_orbit` nhìn thẳng từ trên, dải quỹ đạo gần tròn**, không dùng bản elip nhìn nghiêng mà bộ mảnh ghi "cho bài 2": elip dễ gợi ý sai "mùa do gần xa" (câu q6 của bài).
4. **Bài 2, `explore_system`:** chấm Sao Mộc to nhất, Sao Thổ to thứ hai (áp đề xuất của biên tập viên bài 5–8).
5. **Bài 2, thẻ `earth_and_moon_card`:** danh sách gợi ý của mục B không có thẻ cho bài 2 và có hai thẻ cho bài 7; bài 7 đã chọn sao chổi.
6. **Bài 3, từ `extra` `glow`** thay "sunlight" (*Khủng long* bài 5 đã có từ `sunlight`); câu "ánh sáng Mặt Trời đi khoảng tám phút" chuyển sang thẻ `our_star_card` (key này vì Explorer đã có `sun_card`).
7. **Bài 3, `explore_size`:** vẽ cả đĩa Mặt Trời với một hàng chấm Trái Đất ngang qua đường kính (dạy đúng câu "khoảng một trăm Trái Đất xếp hàng"); kiểu "cung Mặt Trời ở mép khung" của mục B dùng cho lựa chọn đúng câu q4. Hàng chấm không đọc rõ thì designer dùng kiểu cung, ghi lệch.
8. **Từ `core` đã gặp ở Discoverer với nghĩa khác:** `spin` (#5 bài 3, gió bão xoay tròn) và `crater` (*Núi lửa*, `extra`, miệng núi lửa). Giữ đúng gợi ý của mục B, ghi rõ nghĩa mới ở dòng `>`.
9. **Bài 1 không có chữ "giờ", "đồng hồ"** trong chữ bé nghe (mục B bài 1): câu w2 bỏ lựa chọn đồng hồ của bài gốc; ví dụ VI "không bao giờ ngừng quay" đổi thành "quay mãi, không lúc nào ngừng".
10. **Bài 4, thẻ `full_moon_card`** không gọi "Trăng Trung thu" (Explorer đã có `mid_autumn_moon_card`), không dùng chữ "rằm".
11. **`correction.en` của `moon_too_small_to_block_sun`** bản đầu của tôi có mười một từ ("The Moon is much closer, so it can cover the Sun."); nay "The Moon is much closer. So it can cover the Sun." (hai câu, năm và sáu từ). `08-nhat-thuc-va-nguyet-thuc.md` câu q6 `explanation_correct.en` (quanh dòng 662) còn chép bản cũ: **phiên chính hoặc biên tập viên bài 5–8 sửa** cho đúng chữ (VI không đổi).
12. **`_topic.md` đã áp bốn góp ý** ở mục "Ghi chú content-editor (bài 5–8)" phần 3: `correction.en` của `venus_is_a_star` (mười từ), `note` của bốn key bài 5–8 theo lời Na thực dùng (bài 7 Na nói đúng), số hình giấy cắt. **Chưa gom** các dòng bảng bài 5–8 (Kế hoạch, Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, hình giấy cắt, Hình dùng chung, Tên gọi): để phiên chính gom theo lời giao.

**Đổi nhãn theo ảnh designer tìm được (23/11, giữ khoá, giữ `id`):**
- Bài 1 `tray_sticker`: "Round sticker" · "Miếng dán tròn" thành "Push pin" · "Đinh ghim". Vẫn nhóm "Đánh dấu nhà em": cắm đinh ghim lên quả bóng, quả bưởi là đánh dấu chỗ em đứng trên mô hình.
- Bài 4 `tray_garden_lamp`: "Round garden lamp" · "Đèn vườn hình cầu" thành "Round lamp" · "Đèn hình cầu". Vẫn nhóm `limit` "Tự phát sáng", **với điều kiện ảnh cho thấy đèn đang bật**; đèn tắt thì designer đổi ảnh.
- Đã sửa brief, `alt`, ví dụ kiểm màn Chơi ở Ghi chú cho dev. Phiên chính chạy lại `tts` EN và VI cho hai nhãn.

**Theo tester lượt 1 (23/11, content-editor bài 1–4):**
- Mục 8: bài 1 `tray_toy_house` đổi "Tiny toy house" · "Ngôi nhà đồ chơi tí hon" thành "Toy house" · "Ngôi nhà đồ chơi"; brief, `alt` theo ảnh nhà búp bê. Giữ nhóm "Đánh dấu nhà em". Chạy lại `tts` cho nhãn.
- Mục 9: `_topic.md` bảng Thẻ thưởng, `fact` của `our_star_card` thống nhất theo bài 3 ("Sunlight takes about eight minutes to reach Earth.").
- Mục 10: bài 2 q5 thêm dòng `[CẦN KIỂM]` (khoảng 365 vòng theo Mặt Trời, 366 theo các vì sao). **Giữ câu**, vì câu khớp định nghĩa "một vòng là một ngày và một đêm" của bài 1 và có chữ "khoảng"; đổi sang "Earth spins once each day, all year long." thì câu thành nhớ lại (DOK 1), trùng giải thích. Câu không đổi chữ nên không tăng `version`.
- Mục 4 (`explore_seems`, sau khi designer thay ảnh): `alt` đổi thành "Pine trees and a snowy lake seen from a train" · "Rừng thông và hồ tuyết nhìn qua cửa sổ tàu", brief theo ảnh tĩnh. Câu chính và bốn ví dụ giữ: ý "hàng cây như đang chạy" nằm ở chữ ví dụ hai, ba.
- Bài 1 `tray_disc`: nhãn "Flying disc" · "Đĩa bay đồ chơi" thành "Plate" · "Cái đĩa", brief, `alt` theo ảnh đĩa sứ trắng; vẫn bẫy "tròn nhưng dẹt", lời nhắn `has_limited` không đổi. Chạy lại `tts` cho nhãn.
- **Đã sửa (phiên chính giao 23/11):** bài 1 `tray_ball`, `q2_sphere`, từ `sphere` (brief ảnh riêng, `alt` "A round black rubber ball" · "Quả bóng cao su đen tròn"); bài 1 `w2_globe` (`[sơ đồ ghép ảnh]`, `alt` "A metal globe with raised land" · "Quả địa cầu kim loại có đất nổi"); bài 3 `explore_size`, từ `huge` (`alt` "A huge Sun at the edge, and a tiny Earth" · "Mặt Trời khổng lồ ở mép hình, Trái Đất bé xíu"). Bài 3 câu q4: `hint` đổi sang "Think of Earths lined up across the Sun." (hàng chấm không còn trong hình), `feedback` của `q4_same` đổi thành "Earth is tiny next to the giant Sun." để không lặp `hint`. **Designer xem:** `q4_huge_sun` nay gần giống `explore_size`; nên đổi bố cục để đáp án không là hình bé đã thấy y nguyên.
- *(Ghi trước khi sửa)* **Còn lệch chữ sau lượt thay ảnh của designer:** bài 1 `tray_ball`, `q2_sphere`, từ `sphere` brief còn ghi "Dùng lại hình `w1_ball`" dù ảnh nay là bóng cao su đen riêng của #7; bài 1 `w2_globe` brief, `alt` còn tả quả địa cầu trên giá của #1; bài 3 `explore_size` brief và `alt` ("A row of tiny Earths across the huge Sun", cũng dùng ở từ `huge`) còn tả hàng một trăm chấm, nay đã vẽ kiểu cung.

**F2** (`14-xuong-toi-loi-trai-dat.md`): ý chính 2 nay là "At the very centre, the inner core is solid metal." (mười từ) · "Ở chính giữa, nhân trong là kim loại rắn." Ý "nóng gần bằng bề mặt Mặt Trời" không vừa mười từ cùng ý "kim loại rắn", nên ở lại ô Học: ví dụ hai ô `explore_inner` đã có sẵn câu "nearly as hot as the Sun's surface" · "nóng gần bằng bề mặt Mặt Trời". Dòng `>` dưới ý chính sửa theo; ghép ý chính với ô tính lại, không đổi. **Phiên chính chạy `tts` EN và VI** cho ý chính 2.

**G** (`content/TEMPLATE.md`): câu mở đầu đoạn **Hình** nay nói hình vẽ mới từ Discoverer #7 là giấy cắt style E; đoạn giấy cắt ghi Quyết định 1–3: ảnh thật đứng trước, từ #7 (cả #8–#14 trừ khi ticket ghi khác) hình vẽ mới là giấy cắt, hình nét cũ của #1–#6 giữ; danh sách chỗ đã dùng giấy cắt thêm Explorer *Bầu trời ngày và đêm*, Discoverer #5 bài 2, 3, 5 (theo Quyết định 1) và #7 cả chủ đề; luật không mũi tên và bốn cách thể hiện chuyển động; ngoại lệ Trái Đất trong sơ đồ #7. Gạch đầu dòng `[hình vẽ]` thêm "sơ đồ mô hình không chụp được" và "từ #7: giấy cắt style E". Gộp dòng "TEMPLATE.md còn ghi cấm hình giấy cắt" ở `docs/tasks.md` mục 4 cũ (PM gạch dòng đó).

**Đã kiểm bằng grep (23/11)**
- Chữ cấm (luật chung 5, cộng "giờ", "đồng hồ", "rằm", "phản chiếu") trên các dòng `*.en:`, `*.vi:` của bài 1–4: một dòng, là câu an toàn bắt buộc của mục D ở bài 3 ("Không bao giờ nhìn thẳng vào Mặt Trời…": "bao giờ", không phải "giờ"). "Bóng" chỉ ở câu q6 bài 4 (từ đời thường); "quả bóng" (cái bóng tròn) ở bài 1, 4 là từ khác.
- Thẻ thưởng: tám key `_card` của chủ đề không trùng key nào trong `content/`.
- Mọi câu EN tối đa mười từ (đếm tay; đã sửa ba câu bài 4 và một lời nhắn bài 2 quá mười).

**Còn chưa chắc**
1. `validate` chưa chạy: có thể còn lỗi cú pháp, số lựa chọn, thiếu trường; phiên chính gửi dòng lỗi, tôi sửa.
2. Số từ EN màn Học bài 1–4 khoảng ba mươi hai tới ba mươi sáu (năm ô), quá mức ba mươi như #5 bài 2 (`_topic.md` Còn mở 5).
3. Bài 2 dòng điều kiện màn Chơi dài (ba nhãn "…, mỗi năm một lần"); nếu tràn trên iPhone, đề xuất rút nhãn (Ghi chú cho dev bài 2).
4. Ảnh khó tìm: tuyết mùa đông ở nửa phía nam (bài 2, cho ô "Bắc và nam"); cửa sổ tàu nhoè không người, không logo (bài 1); mẫu đá Mặt Trăng của NASA thường có thẻ số (bài 4, cắt bỏ); bốn ảnh trăng câu q4 bài 4 cùng nền đen, cùng cỡ, sáng bên phải (ảnh lưỡi liềm `explore_shapes` có chân trời, cắt vuông).
5. `[CẦN KIỂM]` bài 1–4 (mỗi chỗ có dòng `>`): một vòng tự quay khoảng hai mươi bốn giờ; trưa Việt Nam là đêm ở châu Mỹ, trưa nước Úc là đêm ở châu Âu; ảnh GOES thấy đường ranh ngày đêm; năm khoảng ba trăm sáu mươi lăm ngày và một phần tư; quỹ đạo gần tròn, khoảng cách đổi khoảng ba phần trăm, gần nhất đầu tháng Một; tháng Bảy châu Âu, Nhật Bản, miền Bắc Việt Nam mùa hè, nước Úc mùa đông; mùa thu nước Úc tháng Ba tới tháng Năm; vòng gỗ mỗi năm (nhiều loài); phượng, ngỗng trời, cá hồi, mùa nước nổi, hoa bìm bìm, hoa anh đào theo năm hay theo ngày; tốc độ Trái Đất quanh Mặt Trời gấp khoảng một trăm lần máy bay; Mặt Trời là khí rất nóng, không mặt rắn, bề ngang khoảng một trăm lẻ chín lần Trái Đất; Mặt Trăng khoảng một phần tư Trái Đất; ánh sáng Mặt Trời tới Trái Đất khoảng tám phút hai mươi giây; an toàn mắt (kính râm, ống nhòm, kính lúp); ảnh SDO là ảnh qua kính lọc; tai lửa Mặt Trời; trăng tròn tới trăng tròn khoảng hai mươi chín ngày rưỡi; vùng tối trên trăng và vỏ đại dương là đá ba-dan; trăng gần như không có không khí, có băng ở đáy một số hố; phần lớn hố do va chạm, hố lớn rộng vài trăm ki-lô-mét; trăng tròn mọc ở phía đông lúc hoàng hôn; ánh Trái Đất trên phần tối của trăng; Hàn Quốc, Nhật Bản ngắm trăng tròn mùa thu; các quan niệm sai của bốn key bài 1–4 có trong nghiên cứu (nguồn chưa tra).

## Ghi chú designer (đợt 2: bài 5–8)

23/11, designer (agent, phần bài 5–8). File repo đã đổi:
- `content/images/discoverer/he-mat-troi/cac-hanh-tinh-da.json`, `cac-hanh-tinh-khong-lo.json`, `sao-choi-thien-thach-va-sao-bang.json`, `nhat-thuc-va-nguyet-thuc.json` (mới; mọi `image` của bài 5–8 có mục);
- `content/images/own/he-mat-troi/nhat-thuc-va-nguyet-thuc.*.jpg` (bảy hình giấy cắt, mới);
- `content/images/composed/he-mat-troi/cac-hanh-tinh-khong-lo.learn.explore.explore_no_ground.jpg` (hình ghép, mới);
- `design/illustrations/he-mat-troi/bai5-8.mjs` (script vẽ, mới; dùng `kit.mjs`, `lib.mjs`, không đổi API);
- `content/discoverer/he-mat-troi/_topic.md` (chỉ mục Quy ước hình: sáu dòng bài 8, dòng bài 5–6, đoạn dải bóng);
- mục này.

**1. Ảnh chụp mới chọn (mở trang gốc Commons từng ảnh; `images fetch` kiểm lại giấy phép ở nguồn)**

| Bài · khoá | Tên ở nguồn | Tác giả | Giấy phép | Trang gốc |
| --- | --- | --- | --- | --- |
| 5 · `learn.explore.explore_mercury` | Mercury in true color | NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of Washington | Public domain | https://commons.wikimedia.org/wiki/File:Mercury_in_true_color.jpg |
| 5 · `learn.explore.explore_venus` | Venus from Mariner 10 | NASA/JPL-Caltech | Public domain | https://commons.wikimedia.org/wiki/File:Venus_from_Mariner_10.jpg |
| 5 · `tray.tray_jupiter` | Jupiter by Cassini-Huygens | NASA/JPL/University of Arizona | Public domain | https://commons.wikimedia.org/wiki/File:Jupiter_by_Cassini-Huygens.jpg |
| 5 · `q2.q2_rust` | Some rusty nails in a beam | Ahmed Saad | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Some_rusty_nails_in_a_beam_(186566839).jpg |
| 5 · `q6` | Venus Over Dunes (39916414910) | Great Sand Dunes National Park and Preserve | Public domain | https://commons.wikimedia.org/wiki/File:Venus_Over_Dunes_(39916414910).jpg |
| 5 · `reward.mars_card` | Olympus Mons alt | Image by NASA , modifications by Seddon | Public domain | https://commons.wikimedia.org/wiki/File:Olympus_Mons_alt.jpg |
| 6 · `learn.explore.explore_saturn` | Saturn PIA06077 | NASA / JPL / Space Science Institute | Public domain | https://commons.wikimedia.org/wiki/File:Saturn_PIA06077.jpg |
| 6 · `learn.explore.explore_pluto` | Pluto in True Color - High-Res | NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute/Alex Parker | Public domain | https://commons.wikimedia.org/wiki/File:Pluto_in_True_Color_-_High-Res.jpg |
| 6 · `tray.tray_uranus` | Uranus2 | NASA/JPL-Caltech | Public domain | https://commons.wikimedia.org/wiki/File:Uranus2.jpg |
| 6 · `tray.tray_neptune` | Neptune Full | NASA | Public domain | https://commons.wikimedia.org/wiki/File:Neptune_Full.jpg |
| 6 · `q2.q2_rings` | PIA20506 Ring Details on Display | NASA/JPL-Caltech/Space Science Institute | Public domain | https://commons.wikimedia.org/wiki/File:PIA20506_Ring_Details_on_Display.jpg |
| 6 · `reward.saturn_card` | Top view of the rings of Saturn by Cassini - October 10, 2013 | NASA / JPL-Caltech / SSI / Cornell | Public domain | https://commons.wikimedia.org/wiki/File:Top_view_of_the_rings_of_Saturn_by_Cassini_-_October_10,_2013.jpg |
| 7 · `learn.explore.explore_comet` | Comet McNaught at Paranal | ESO/Sebastian Deiries | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Comet_McNaught_at_Paranal.jpg |
| 7 · `learn.explore.explore_shooting_star` | The Geminid Fireball (ann23043v) | Jianfeng Dai/IAU OAE | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:The_Geminid_Fireball_(ann23043v).jpg |
| 7 · `learn.explore.explore_meteorite` | Miller Range, Antarctica - Meteorite (1) | NASA/Cindy Evans | Public domain | https://commons.wikimedia.org/wiki/File:Miller_Range,_Antarctica_-_Meteorite_(1).jpg |
| 7 · `learn.explore.explore_crater` | Barringer Crater aerial photo by USGS | USGS/D. Roddy | Public domain | https://commons.wikimedia.org/wiki/File:Barringer_Crater_aerial_photo_by_USGS.jpg |
| 7 · `tray.tray_fireball` | Zdar nad Sazavou fireball (fireball zdar-cc) | Astronomical Institute of the Czech Academy of Sciences. | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Zdar_nad_Sazavou_fireball_(fireball_zdar-cc).jpg |
| 7 · `tray.tray_comet_two` | Comet Hale-Bopp Phot-mar14-hbs-2 | ESO/E. Slawik | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Comet_Hale-Bopp_Phot-mar14-hbs-2.jpg |
| 7 · `tray.tray_iron_meteorite` | Henbury meteorite | Steve Jurvetson | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Henbury_meteorite.png |
| 7 · `q4.q4_space` | Bennu mosaic OSIRIS-REx (square) | NASA/Goddard/University of Arizona | Public domain | https://commons.wikimedia.org/wiki/File:Bennu_mosaic_OSIRIS-REx_(square).png |
| 7 · `reward.comet_card` | Comet McNaught over the Atacama Desert | G. Hüdepohl/ESO | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Comet_McNaught_over_the_Atacama_Desert.jpg |
| 8 · `tray.tray_total_solar` | 2017 Total Solar Eclipse (NHQ201708210100) - square crop | Aubrey Gemignani | Public domain | https://commons.wikimedia.org/wiki/File:2017_Total_Solar_Eclipse_(NHQ201708210100)_-_square_crop.jpg |
| 8 · `tray.tray_lunar_red` | US Navy 041027-N-9500T-001 The moon turns red and orange during a total lunar eclipse | U.S. Navy photo by Photographer's Mate 2nd Class Scott Taylor | Public domain | https://commons.wikimedia.org/wiki/File:US_Navy_041027-N-9500T-001_The_moon_turns_red_and_orange_during_a_total_lunar_eclipse.jpg |
| 8 · `tray.tray_cloud_sun` | Sun rays beaming over clouds behind tree cover | Arc is Cool | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Sun_rays_beaming_over_clouds_behind_tree_cover.jpg |
| 8 · `tray.tray_lunar_partial` | Lunar Eclipse Partial (5837608448) | Farhan Perdana (Blek) from Jakarta, Indonesia | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Lunar_Eclipse_Partial_(5837608448).jpg |
| 8 · `tray.tray_solar_partial` | Partial Eclipse through solar filter (10657703813) | Matt Hecht | Public domain | https://commons.wikimedia.org/wiki/File:Partial_Eclipse_through_solar_filter_(10657703813).jpg |
| 8 · `vocab.shadow` | Schatten eines Baumes | Brataffe | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Schatten_eines_Baumes.jpg |
| 8 · `reward.total_eclipse_card` | 2024 Total Solar Eclipse (NHQ202404080102) | NASA Headquarters / NASA/Keegan Barber | Public domain | https://commons.wikimedia.org/wiki/File:2024_Total_Solar_Eclipse_(NHQ202404080102).jpg |
| 5 · `vocab.rocky` | Gusev Spirit 01 | NASA/JPL/Cornell | Public domain | https://commons.wikimedia.org/wiki/File:Gusev_Spirit_01.jpg |
| 5 · `learn.explore.explore_mars` | Mars 23 aug 2003 hubble | NASA, ESA, and The Hubble Heritage Team (STScI/AURA) | Public domain | https://commons.wikimedia.org/wiki/File:Mars_23_aug_2003_hubble.jpg |

- Ảnh dùng lại từ chủ đề khác trỏ bằng `same_as` + `lesson` như cũ. Ba ảnh Explorer (`bau-troi-ngay-va-dem/cac-vi-sao`: `explore_twinkle`, `tray_fireworks`, `explore_starry`) được chép nguyên mục vì `same_as` không sang nhóm tuổi khác.
- Hình bài 1–4 (`q1_moon`, `explore_system`, `explore_orbit`, `explore_spin`, `q1`, `q6` bài 1, `explore_star`, `explore_far_suns`, `explore_moon_orbit`, `explore_shapes`, `explore_sunlit`, `explore_moon_rock`) trỏ bằng `same_as` + `lesson`, không tải ảnh khác cho cùng khoá.
- **Một câu, một kệ, một kiểu hình:** đã soát. Bài 7 w2 (hình câu hỏi và ba thẻ) đều là giấy cắt bài 1–2; bài 8 q4 (hình câu hỏi `explore_moon_orbit` và ba lựa chọn) đều là giấy cắt; mọi câu, mọi kệ còn lại toàn ảnh chụp.
- **Sao Thiên Vương và Sao Hải Vương:** Uranus2 (xanh lơ nhạt, nhẵn) và Neptune Full (xanh thẫm có Vết Tối Lớn) khác rõ ở ô kệ 101 pt. Neptune Full là bản màu tăng cường của NASA; ghi chú ở `note`.
- **Ảnh Trái Đất:** chỉ có Blue Marble (Apollo 17, thấy châu Phi, không thấy Đông Nam Á), dùng lại từ `be-mat-trai-dat`.

**2. Chỗ lệch, ảnh đã loại**

1. **Không chọn được ảnh thiên thạch nằm trên băng hợp luật.** Ảnh "Miller Range, Antarctica - Meteorite (2)" đẹp nhất, nhưng bị loại: credit "image credit: Nina Lanza" là người ngoài NASA, và Flickr gốc (nasa2explore) ghi CC BY-NC 2.0, dù Commons ghi PD. Đã dùng "Meteorite (1)" (NASA/Cindy Evans, PD), cắt bỏ găng tay, thẻ số và thước đo. Mép trên hòn đá bị cắt một chút; ảnh sau xử lý chỉ 512×358, vì `fetch` lấy bản Commons rộng 1280 px rồi mới cắt. Trên trang Học ảnh sẽ hơi mềm.
2. **Ảnh có crop riêng của bài 5–8 cho cùng ảnh nguồn.** Các ảnh gốc vuông hoặc dọc dùng ở thẻ 5:2 sẽ lệch ×2,3–2,5, nên tôi chép mục, giữ nguyên nguồn, thêm crop 1,15–1,5:1. Các mục chép:
   - Blue Marble: `tray_earth` bài 5; bài 6, bài 8 trỏ về mục này;
   - `tray_iceberg`, `q1_ice`: bài 5;
   - `tray_iron_ball`, `tray_molten_iron`: bài 6;
   - `explore_star` của bài 3 (bài 8 `w3_sun`) và `explore_sunlit` của bài 4 (bài 8 `q5_half`). Nếu designer bài 3, 4 đặt crop ở mục gốc thì đổi hai mục này lại thành `same_as`.
3. **Ảnh hành tinh cắt 1,19:1** (Sao Thuỷ, Sao Kim, Sao Hoả, Sao Mộc), vì có dùng ở thẻ 5:2. Mép trên và dưới quả cầu bị cắt nhẹ; ở thẻ 5:2 app chỉ hiện dải giữa quả cầu.
4. **Ảnh Sao Kim lúc chạng vạng (`q6` bài 5, `q5_venus` bài 7):** Sao Kim chỉ là một chấm sáng. Ở thẻ 5:2 chấm rất nhỏ nhưng vẫn thấy. Ảnh không ghi là rạng sáng hay chạng vạng tối.
5. **Brief nói một đằng, ảnh một nẻo:**
   - `tray_comet_two` (Hale-Bopp, ESO): không có rặng cây ở mép dưới;
   - `tray_iron_meteorite` (Henbury): màu nâu gỉ cam, nền đen;
   - `q2_rings` (PIA20506): ảnh đen trắng. Đoạn cắt màu của PIA06175 chỉ còn 294 px nên đã bỏ.
6. **Sao Hoả:** bỏ ảnh ghép Viking vì màu vàng be không ra "đỏ cam" ở ô nhỏ. Thay bằng ảnh Hubble 2003, bản phát hành của NASA hubblesite (PD), không phải bản ESA/Hubble.
7. **Credit có đơn vị của sứ mệnh** (Johns Hopkins APL, University of Arizona, SwRI/Alex Parker, Cornell): đây là ảnh của sứ mệnh NASA, NASA phát hành và ghi PD, không phải ảnh bên thứ ba đăng lại. Tester nên xem lại theo luật mục E.
8. **Ba lựa chọn q4 bài 8 vẽ khung 5:2 (1000×400), không vuông như brief**, để khớp thẻ ba lựa chọn Discoverer và không lệch khung.

**3. Hình giấy cắt bài 8** (style E, bộ mảnh `kit.mjs`; 0 `stroke`, 0 gradient, 0 `<text>`, không số, không mũi tên)

| Khoá | Khung | Nội dung |
| --- | --- | --- |
| `explore_solar` | 1024×768 | Cung Mặt Trời mép trái; Mặt Trăng, Trái Đất thẳng hàng; dải bóng `#0A0F18` thuôn từ Mặt Trăng tới đốm tối trên nửa sáng; nhà vàng hoè (phủ chàm mờ) trong đốm, chếch lên để không thành hình mũi tên |
| `explore_lunar` | 1024×768 | Trái Đất giữa, dải bóng chạy ra mép phải, Mặt Trăng đỏ nâu trong bóng, nhà ở nửa tối |
| `explore_near_far` | 1024×768 | Qua vai bạn nhỏ lúc chiều tối, ngón cái che cột đèn cuối đường làng, quầng đèn hé quanh ngón |
| `explore_safe` | 1024×768 | Người lớn, bạn nhỏ từ phía sau, bóng đổ về phía trước; hộp lỗ kim quay về Mặt Trời; lưỡi liềm sáng trong bóng hộp trên tờ giấy; không ai nhìn trời, không Mặt Trời trong khung |
| `q4_solar` · `q4_lunar` · `q4_side` | 1000×400 | Cùng cung Mặt Trời, cùng cỡ vật, không nhà: Mặt Trăng giữa (sai); Trái Đất giữa, trăng đỏ trong bóng (đúng); trăng phía trên ngoài bóng, bán nguyệt (sai) |

Đã xem đủ khung (trang Học 0,85:1, ô 1:1, thẻ 5:2, thẻ từ 4:3, lưới 4:5). Hai sơ đồ ô Học được dời vào giữa để khung dọc 0,85:1 của trang Học không cắt Mặt Trăng.

**4. Còn chờ phiên chính**

- `images fetch` từng file 5–8 (23/11): bài 5 và bài 7 sạch (0 lỗi, 0 lệch khung). Bài 8 sạch, kể cả lần fetch lại sau khi vẽ lại hai sơ đồ. Bài 6 còn `q2_rings` bị HTTP 429 ở upload.wikimedia.org (SK-056); chạy lại `fetch` khi Commons hết chặn.
- Bài 5 (`w1`, `tray_moon`) và các bài khác trỏ `q1_moon` của bài 2: mục đó là hình ghép đang "chờ ghép" bên bài 1–4. `fetch` báo, không chặn.
- Lúc làm có lúc `trai-dat-quay-quanh-mat-troi-mot-nam.json` (bài 2) chưa hợp lệ (`q3_owl` trỏ same_as hai bước); lần chạy cuối đã hết.
- Kiểm tay trang Flickr: `explore_sunlit` (bài 4, CC0) và `explore_shapes` (bài 4, CC BY 2.0) do designer bài 1–4 chọn.

## Ghi chú designer (đợt 2: bài 1–4)

23/11, designer. Làm theo mục "Phiên chính xem mẫu (23/11)" và brief của bốn bài.

**File đã đổi**
- Mới: `content/images/discoverer/he-mat-troi/` bốn file chọn ảnh (`trai-dat-tu-quay-ngay-va-dem.json`, `trai-dat-quay-quanh-mat-troi-mot-nam.json`, `mat-troi-la-ngoi-sao-gan-ta-nhat.json`, `mat-trang-trang-tron-trang-khuyet.json`).
- Mới: `content/images/own/he-mat-troi/` 23 JPEG giấy cắt, `content/images/composed/he-mat-troi/` 5 hình ghép của bài 1–4.
- Mới: `design/illustrations/he-mat-troi/render.mjs` (vẽ lại cả bộ), `compose.mjs` (năm hình ghép), `svg/` (SVG từng hình).
- Sửa: `kit.mjs` (chỉ thêm hàm), `content/discoverer/he-mat-troi/_topic.md` (chỉ mục Quy ước hình, các dòng bài 1–4 của bảng "Danh sách hình giấy cắt" và câu đếm dưới bảng), `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json` (F1).
- Tờ xem nhanh mọi hình gốc bài 1–4: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065/samples/dot2-bai1-4-xem-nhanh.jpg`.

**Bộ mảnh (`kit.mjs`).** API cũ giữ nguyên. Chỉ thêm hai hàm:
- `sunDisc({cx, cy, r, rays})`: Mặt Trời trọn đĩa, cho sơ đồ có Mặt Trời ở giữa (bài 2, 3);
- `planet({cx, cy, r, color, deep, stripes, ring})`: chấm hành tinh hai lớp, tuỳ chọn sọc (Sao Mộc) và vành (Sao Thổ).

Tên file hình bài 1–4 cố định theo khoá (`<bài>.<khoá>.jpg`); bài 5–8 trỏ bằng `same_as` + `lesson` như bảng Hình dùng chung.

**Hình giấy cắt** (24 khoá, 23 file; chi tiết từng hình ở `_topic.md` mục Quy ước hình)

| Bài | Khoá | Khung |
| --- | --- | --- |
| 1 | `explore_spin` | 1:1: bốn khung vuông 2×2 trên nền điệp, lề ngoài rộng vì khung ô Học trên máy dọc 0,8–0,89 |
| 1 | `explore_halves` · `q4_into_light`, `q4_facing`, `q4_into_dark`, `q4_away` | 1:1, Trái Đất to, chỉ còn mép cung Mặt Trời. `q4_facing` là `same_as` của `explore_halves` (cùng khung) |
| 1 | `q1` · `q1_right`, `q1_far`, `q1_all` | 4:3 · 5:2 |
| 2 | `explore_orbit`, `explore_system` | 1:1. Hệ Mặt Trời: Sao Mộc to nhất, Sao Thổ có vành to thứ hai |
| 3 | `explore_size`, `explore_grown_up` | 1:1 |
| 3 | `q4` · `q4_same`, `q4_huge_sun`, `q4_big_earth` | 4:3 · 5:2 |
| 4 | `explore_moon_orbit` | 1:1, bản tám vị trí |
| 4 | `q5` · `q5_between`, `q5_far_side`, `q5_side` | 4:3 · 5:2 |
| 4 | `vocab.new_moon` | 4:3, thêm: bản 4:3 của `q5_between` (brief ghi dùng lại `q5_between`, nhưng ảnh 5:2 ở thẻ Từ mới 4:3 bị báo lệch khung) |

Đã kiểm: không mũi tên, không chữ, không số (grep SVG: 0 `stroke`, 0 gradient, 0 `<text>`); đối tượng chính nằm trong vùng còn lại khi cắt khung trang Học dọc.

**Hình ghép** (`compose.mjs`)
- Bài 2 `explore_opposite`: `q4_summer` (Crete, nửa bắc) cạnh `tray_snow` (bạch đàn tuyết ở Úc, nửa nam), hai ảnh dọc trên nền điệp.
- Bài 4 `explore_phases`: ba ảnh trăng thật trên nền chàm, cùng cỡ đĩa trăng (lưỡi liềm, bán nguyệt, tròn), cả ba của cùng một tác giả, CC0. **Lệch brief:** ô lưỡi liềm không dùng `explore_shapes`, vì trăng trong ảnh đó chỉ rộng vài chục điểm ảnh, phóng to ra ô thì nhoè. Thay bằng ảnh trăng lưỡi liềm 20% trên nền đen.
- Bài 2 `q1_moon`, **gốc trăng tròn của cả chủ đề**: ảnh trăng tròn đặt giữa khung 1,6:1 nền đen, đĩa trăng cao 60% khung. Cắt giữa ra 5:2, 1:1, 4:5 hay 4:3 đều còn trọn trăng, nên mọi `same_as` tới `q1_moon` (kể cả bài 5–8) không bị báo lệch khung.
- Bài 3 `q1_planet`: ảnh Trái Đất `vocab.surface` đặt giữa khung 5:2 nền đen. Bài 2, 4 `q1_earth` trỏ `same_as` vào hình này.
- Bài 1 `w2_globe`: ảnh quả địa cầu `explore_globe` đặt giữa khung 5:2 trên nền là chính ảnh đó làm nhoè.

**Ảnh thật.** Mọi ảnh đều là CC0, PD, PDM hoặc CC BY.
- Ảnh Commons: `images fetch` kiểm extmetadata ở nguồn.
- Ảnh Flickr qua Openverse: designer mở từng trang Flickr 23/11 và đọc nhãn giấy phép.
- Ảnh NASA, NOAA: credit không phải bên thứ ba.

| Bài | Khoá | Ảnh · tác giả · giấy phép |
| --- | --- | --- |
| 1 | `w2_plane` | [Hand with small airplane model against blue sky (52136482825)](https://commons.wikimedia.org/wiki/File:Hand_with_small_airplane_model_against_blue_sky_(52136482825).jpg) · Jernej Furman from Slovenia · CC BY 2.0 |
| 1 | `explore_rise` | [Baltic Sea sunrise - 16667379220](https://commons.wikimedia.org/wiki/File:Baltic_Sea_sunrise_-_16667379220.jpg) · J. Triepke · CC BY 2.0 |
| 1 | `explore_seems` | [On the seven ten to London Euston - Flickr - stevethesnapper](https://commons.wikimedia.org/wiki/File:On_the_seven_ten_to_London_Euston_-_Flickr_-_stevethesnapper.jpg) · steven powell · CC BY 2.0 |
| 1 | `tray_lamp` | [Retro desk lamp](https://commons.wikimedia.org/wiki/File:Retro_desk_lamp.jpg) · WANGYIFAN2024 · CC0 1.0 |
| 1 | `tray_disc` | [Branson, MO Frisbee Golf](https://commons.wikimedia.org/wiki/File:Branson,_MO_Frisbee_Golf.jpg) · Daniel Huizinga · CC BY 2.0 |
| 1 | `tray_ball` | [Red Inflatable Ball](https://commons.wikimedia.org/wiki/File:Red_Inflatable_Ball.jpg) · Miscellaneous contributor · CC0 1.0 |
| 1 | `tray_toy_house` | [Magda Mautner von Markhof, Puppenhaus2](https://commons.wikimedia.org/wiki/File:Magda_Mautner_von_Markhof,_Puppenhaus2.jpg) · Schiplagerheide · CC BY 4.0 |
| 1 | `tray_pomelo` | [A whole pomelo on a plate](https://www.flickr.com/photos/57873306@N00/54243520072) · Kim Siever · CC0 1.0 |
| 1 | `tray_torch` | [A flashlight switched on](https://commons.wikimedia.org/wiki/File:Leuchtende_Taschenlampe.jpg) · kaʁstn Disk / Cat · Public domain |
| 1 | `tray_sticker` | [A red push pin](https://commons.wikimedia.org/wiki/File:Red_pushpin_on_stack_of_dimensional_cards.jpg) · Slashme · CC0 1.0 |
| 1 | `q2_button` | [A flat wooden button](https://commons.wikimedia.org/wiki/File:Wooden_Button.jpg) · Northern-Virginia-Photographer · CC0 1.0 |
| 1 | `q3_night` | [The starry night sky casts celestial light onto a meadow framed by conifer trees at Cedar Breaks National Monument, Utah. (6bd9a8c7-155d-451f-6704-cdbe39baad12)](https://commons.wikimedia.org/wiki/File:The_starry_night_sky_casts_celestial_light_onto_a_meadow_framed_by_conifer_trees_at_Cedar_Breaks_National_Monument,_Utah._(6bd9a8c7-155d-451f-6704-cdbe39baad12).jpg) · NPS · Public domain |
| 1 | `q3_autumn` | [Green & Red](https://www.flickr.com/photos/10485077@N06/52508362933) · edenpictures · CC BY 2.0 |
| 1 | `q6` | [Sunset-over-the-wheat-field-featured](https://commons.wikimedia.org/wiki/File:Sunset-over-the-wheat-field-featured.jpg) · Dreamy Pixel · CC BY 4.0 |
| 1 | `spin` | [Spinning top](https://www.flickr.com/photos/55497864@N00/52660190716) · Brett Jordan · CC BY 2.0 |
| 1 | `earth_from_space_card` | [Earth from space, half in daylight and half in night](https://commons.wikimedia.org/wiki/File:The_Winter_Solstice_Through_NOAA%E2%80%99s_Newest_Eyes_in_Space_(NESDIS_2024-12-21_cira-rammb-slider---goes-19---full_disk---geocolor-opacity-100---20241221093020-3a).png) · NOAA · Public domain |
| 2 | `explore_year` | [Tree rings on a cut log](https://commons.wikimedia.org/wiki/File:Tree_rings,_black_and_white.jpg) · www.Pixel.la Free Stock Photos · CC0 1.0 |
| 2 | `tray_flame_tree` | [Flame tree mali](https://commons.wikimedia.org/wiki/File:Flame_tree_mali.jpg) · Robin Taylor from Bamako, Mali · CC BY 2.0 |
| 2 | `tray_geese` | [A sign of spring](https://www.flickr.com/photos/58411470@N00/54319031615) · kewl · CC BY 2.0 |
| 2 | `tray_snow` | [Snow Gums](https://www.flickr.com/photos/40883175@N06/52323730905) · blachswan · CC BY 2.0 |
| 2 | `tray_flood_season` | [Floresta inundada - panoramio (1)](https://commons.wikimedia.org/wiki/File:Floresta_inundada_-_panoramio_(1).jpg) · James Martins · CC BY 3.0 |
| 2 | `tray_salmon` | [Salmon jumping up a waterfall](https://commons.wikimedia.org/wiki/File:Salmon_attempting_to_jump_Brooks_Falls_(31799951538).jpg) · Katmai National Park and Preserve · Public domain |
| 2 | `tray_morning_glory` | [Ipomée pourpre, Ipomoea purpurea, Convolvulacées](https://www.flickr.com/photos/96064256@N04/52374157904) · olive.titus · CC BY 2.0 |
| 2 | `q1_moon` | [Full Perigee (not Super!) Moon on 1-1-18 (39442516491)](https://commons.wikimedia.org/wiki/File:Full_Perigee_(not_Super!)_Moon_on_1-1-18_(39442516491).jpg) · Stephen Rahn from Macon, GA, USA · CC0 1.0 |
| 2 | `q3_blossom` | [A cherry blossom tree in spring](https://www.flickr.com/photos/75126686@N00/54466078294) · Jodiepedia · CC0 1.0 |
| 2 | `q4_summer` | [A sunny summer beach on Crete](https://commons.wikimedia.org/wiki/File:Matala_beach_cliff_Crete_Greece.jpg) · Jebulon · CC0 1.0 |
| 2 | `earth_and_moon_card` | [Earth and the Moon from space](https://commons.wikimedia.org/wiki/File:Earth_%26_Moon_by_Galileo.jpg) · NASA/JPL · Public domain |
| 3 | `explore_light` | [Sunlight Through The Trees (Unsplash)](https://commons.wikimedia.org/wiki/File:Sunlight_Through_The_Trees_(Unsplash).jpg) · Darren Bockman bockman · CC0 1.0 |
| 3 | `explore_star` | [The Sun photographed from space](https://commons.wikimedia.org/wiki/File:Solar_Prominence_STEREO_Behind.jpg) · NASA images courtesy Solar Terrestrial Relations Observatory (STEREO) science team · Public domain |
| 3 | `explore_far_suns` | [Stars Great Smoky Mountains (Unsplash)](https://commons.wikimedia.org/wiki/File:Stars_Great_Smoky_Mountains_(Unsplash).jpg) · JD  Mason jmason · CC0 1.0 |
| 3 | `tray_street_lamps` | [Night street lights-other](https://commons.wikimedia.org/wiki/File:Night_street_lights-other.jpg) · photos8.com · CC BY 2.0 |
| 3 | `tray_stars_desert` | [Stars over desert dunes at night](https://commons.wikimedia.org/wiki/File:Desert_Skies_(Unsplash).jpg) · Jared Evans chromogenic · CC0 1.0 |
| 3 | `tray_lantern` | [A glowing paper lantern at night](https://commons.wikimedia.org/wiki/File:Blue_Tone_(Unsplash).jpg) · Vero Photoart verophotoart · CC0 1.0 |
| 3 | `q2_gas` | [Tormenta solar](https://commons.wikimedia.org/wiki/File:Tormenta_solar.jpg) · NASA/SDO AIA Team · Public domain |
| 3 | `our_star_card` | [The Sun with a huge loop of glowing gas](https://commons.wikimedia.org/wiki/File:Solar_prominence_from_STEREO_spacecraft_September_29,_2008.jpg) · NASA · Public domain |
| 4 | `explore_shapes` | [crescent moon sunset](https://www.flickr.com/photos/48380660@N04/51409933787) · bob_jenkins · CC BY 2.0 |
| 4 | `explore_sunlit` | [A first quarter Moon](https://www.flickr.com/photos/97839409@N00/52854958939) · StephenGA · CC0 1.0 |
| 4 | `explore_phases` | [A thin crescent Moon](https://www.flickr.com/photos/97839409@N00/52528433360) · StephenGA · CC0 1.0 |
| 4 | `explore_moon_rock` | [Dark lava plains next to cratered ground on the Moon](https://commons.wikimedia.org/wiki/File:Mare_Marginis_AS16-P-5676.jpg) · NASA · Public domain |
| 4 | `tray_full_sea` | [A full Moon over the sea](https://www.flickr.com/photos/192850685@N07/51142952479) · Poppy Thomas Hill · CC0 1.0 |
| 4 | `tray_half_day` | [028 Moon in Blue Sky (9022584780)](https://commons.wikimedia.org/wiki/File:028_Moon_in_Blue_Sky_(9022584780).jpg) · Photo Dharma from Sadao, Thailand · CC BY 2.0 |
| 4 | `tray_garden_lamp` | [A round glowing lamp](https://commons.wikimedia.org/wiki/File:Sphere_lamp.jpg) · Wilfredor · CC0 1.0 |
| 4 | `tray_crescent_dawn` | [Dawn...](https://www.flickr.com/photos/13497267@N04/52634352151) · pete. Taking a rest due to recent heart attack...S · CC BY 2.0 |
| 4 | `q4_gibbous` | [A Moon that is almost full](https://www.flickr.com/photos/97839409@N00/51596798817) · StephenGA · CC0 1.0 |
| 4 | `full_moon_card` | [A full Moon rising at dusk](https://stocksnap.io/photo/rising-full-CXWBTVSHPC) · Free Nature Stock · CC0 1.0 |

**Chỗ lệch brief và việc cho người khác**
1. **Cần content-editor đổi nhãn hai món kệ:**
   - bài 1 `tray_sticker` "Round sticker": không có ảnh hợp lệ miếng dán tròn trơn (ảnh tìm được đều có chữ, logo hoặc tay người). Đang dùng ảnh một chiếc đinh ghim đầu tròn đỏ (CC0). Đề xuất nhãn "Push pin" · "Đinh ghim", vẫn thuộc nhóm "Đánh dấu nhà em";
   - bài 4 `tray_garden_lamp` "Round garden lamp": dùng ảnh đèn hình cầu khảm kính đang sáng trên nền đen (CC0). Đề xuất nhãn "Round lamp" · "Đèn hình cầu".
2. **Ảnh khác brief, giữ ý:**
   - `explore_seems`: thấy cảnh nhoè thành vệt từ tàu đang chạy, không thấy khung cửa sổ;
   - `tray_full_sea`: trăng tròn trên biển nhưng chưa có vệt sáng trên sóng;
   - `q5` (bài 1): dùng lại ảnh ruộng lúa Việt Nam của *Khủng long* (`same_as`), không thấy trời;
   - `explore_far_suns`: ảnh trời sao Explorer, có dải Ngân Hà mờ.
3. **`explore_size`:** hàng một trăm chấm Trái Đất đọc được ở cỡ ô Học như một chuỗi hạt xanh, nhưng không nhận ra từng chấm. Chấm Trái Đất đứng riêng quá nhỏ để thấy trên nền tối, nên đặt trên một mẩu giấy sáng tròn. PM xem: giữ, hay đổi sang kiểu cung Mặt Trời như brief cho phép.
4. **Khung cắt riêng** (cùng ảnh, mục riêng, để không lệch khung):
   - bài 2 `q4_autumn` (5:2) và `vocab.season` (4:3), cùng ảnh `q3_autumn` của bài 1;
   - bài 1 `w2_plane` (5:2), từ `vocab.model` của *Bề mặt Trái Đất*;
   - bài 1 `tray_ball`: lấy ảnh nguồn của `w1_ball` *Bề mặt Trái Đất*, vì `w1_ball` là hình ghép 5:2. `q2_sphere`, `vocab.sphere` trỏ `same_as` vào đây.
5. **Bỏ ảnh rawpixel** (phiên chính 23/11: trang rawpixel chặn bằng bước kiểm bot, HTTP 403, không xác minh được giấy phép ở trang gốc). Đã thay cả năm ảnh, giữ khoá:
   - bài 1 `q3_night`: chép ảnh trời sao NPS (PD, Commons) của Explorer `cac-vi-sao` `explore_starry`. Ảnh này cũng hiện ở bài 2 `q1`, bài 3 `q3`, `q5`, bài 4 `w1`, `q3`, `q4`;
   - bài 1 `tray_toy_house`: nhà búp bê đồ chơi có mái và cây đồ chơi (Commons, CC BY 4.0). Khác brief: không phải nhà gỗ cỡ đầu ngón tay;
   - bài 1 `vocab.spin`: con quay kim loại trên đế (Flickr, trang gốc ghi CC BY 2.0). Khác brief: không phải con quay gỗ đang quay;
   - bài 3 `tray_stars_desert`: cùng ảnh cũ, nay lấy bản Commons "Desert Skies (Unsplash)", CC0. Bài 3 `q3_desert` dùng lại;
   - bài 3 `tray_lantern`: một đèn lồng giấy tròn đang sáng trên nền đêm, bản Commons "Blue Tone (Unsplash)", CC0. Khác brief: một đèn, không phải nhiều đèn. Bài 4 kệ Chơi dùng lại.

   Bài 5–8 không trỏ `same_as` tới năm khoá này (đã grep). Hai ảnh StockSnap giữ (phiên chính đã xác nhận StockSnap CC0). Ảnh trăng bán nguyệt chọn lúc đầu (Flickr, joka2000) nay ghi "All rights reserved" trên trang gốc nên đã bỏ. Sau khi thay: `images fetch` bài 3 và bài 4 0 lỗi, 0 lệch khung; bài 1 0 lệch khung, vẫn 1 lỗi 429 ở ảnh GOES (mục 8).
6. **Script của tôi đã ghi đè file bài 5–8 một lần (ngoài phạm vi). Phần đổi đã hoàn lại.**
   - Script dựng file chọn ảnh lượt đầu đọc và ghi lại mọi file trong `content/images/discoverer/he-mat-troi/`. Nó đã gỡ `same_as` nối tiếp và đổi trỏ trăng tròn, kể cả trong `cac-hanh-tinh-da.json`, `cac-hanh-tinh-khong-lo.json`, `nhat-thuc-va-nguyet-thuc.json`.
   - Đã hoàn lại chín chỗ `same_as` trăng tròn về `q1_moon`. File được ghi lại với thụt lề 2 dấu cách.
   - Script nay chỉ ghi bốn file bài 1–4. Designer bài 5–8 nên xem lại diff ba file trên.
7. **Cache dùng chung.** `content/.images/index.json` mất mục khi hai lượt `images fetch` (của tôi và của designer bài 5–8) chạy cùng lúc. Phiên chính chạy lại `images fetch` toàn bộ ở cuối là đủ.
8. **Commons trả HTTP 429 dày đặc chiều 23/11.** `images fetch` chậm, có lượt lỗi 429 (vd ảnh GOES `earth_from_space_card`). Chạy lại là qua.

**F1, sửa ở đợt 2.** Thẻ 5:2 câu q1 bài 2 không còn `same_as` `explore_cloud`. Nay là mục riêng `q1.q1_tall`: cùng ảnh "Cloud Burst", khung cắt ngang khoảng 2,35:1 lấy khối mây tối, chân mây và màn mưa; bỏ đỉnh tháp (theo ghi chú phiên chính: ý "sẫm" quan trọng hơn ý "cao" ở khung dẹt). `images fetch` cho `giong-sam-va-set.json`: 0 lỗi. Các chỗ khác vẫn dùng khung cũ.

**Kết quả `images fetch`** (từng file, lượt cuối): 
- `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam.json`: 19 ảnh, 0 lỗi, 0 lệch khung, 0 chờ ghép.
- `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat.json`: 17 ảnh, 0 lỗi, 0 lệch khung.
- `he-mat-troi/mat-trang-trang-tron-trang-khuyet.json`: 20 ảnh, 0 lỗi, 0 lệch khung, 0 chờ ghép.
- `he-mat-troi/trai-dat-tu-quay-ngay-va-dem.json`: 21/22 ảnh, 0 lệch khung, **1 lỗi**: `reward.earth_from_space_card` (ảnh GOES-19 Đông chí 2024, NOAA, PD). Lệnh tải ảnh gốc PNG nhận HTTP 429 ba lượt liền, dù tải tay cùng URL thì được. Mục chọn ảnh đã đúng; phiên chính chạy lại `images fetch` lúc Commons bớt tải.

Thêm: bảng Hình dùng chung của `_topic.md` vẫn ghi `q1_moon` là "trăng tròn rõ nét trên nền đen"; nay là hình ghép đệm nền đen 1,6:1, cùng ảnh (designer không sửa bảng đó vì ngoài mục Quy ước hình). Ảnh `explore_far_suns` thấy dải Ngân Hà mờ (brief: không rõ nét): PM xem.

## Tester (lượt 1)

23/11, tester. Không sửa file nội dung, file chọn ảnh hay ảnh nào. Script và tờ xem nhanh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065-tester/` (`chk.py` luật soạn, `ban.py` chữ cấm, `kind.py` kiểu hình, `view.py` xem chữ bé nghe, `sheetA/B/C.jpg` 83 ảnh thật, `own1/own2.jpg` 30 hình giấy cắt + 6 hình ghép).

**Lưu ý thao tác:** lúc dò tham số tôi lỡ chạy `node design/illustrations/he-mat-troi/bai5-8.mjs` một lần không có `--out`, nên bảy JPEG bài 8 ở `content/images/own/he-mat-troi/` được vẽ lại tại chỗ. Đã kiểm lại: render có `seed` cố định, bản vẽ ra thư mục khác **giống từng byte** với bản trong repo (`cmp` 7/7 giống), nên nội dung không đổi.

### Lỗi chặn (2)

**C1 — Ảnh "All rights reserved" lọt vào gói (designer).**
- File: `content/images/discoverer/he-mat-troi/nhat-thuc-va-nguyet-thuc.json:236–252`, khoá `q5.q5_half`.
- Mục ghi `"license": "CC0 1.0"`, `"author": "joka2000"`, `source_url` `https://www.flickr.com/photos/77585122@N00/55406719084`.
- Tái hiện: mở trang Flickr đó (23/11, HTTP 200). Khối `photo-license-info` trỏ `flickrhelp.com/.../Using-Flickr-images-shared-by-other-members`, `title="All rights reserved"`, chữ hiện ra là "All rights reserved". Đối chứng: ảnh StephenGA `.../97839409@N00/52854958939` cùng lúc trả `creativecommons.org/publicdomain/zero/1.0/deed.en`, "Public domain".
- Mong đợi: chỉ CC0, PD, PDM, CC BY. Thực tế: ảnh bản quyền đầy đủ.
- Đây đúng là ảnh designer bài 1–4 đã loại ("Ảnh trăng bán nguyệt chọn lúc đầu (Flickr, joka2000) nay ghi All rights reserved nên đã bỏ"); mục bài 8 chép từ bản **trước khi** bài 4 thay ảnh, `note` vẫn ghi "Chép mục mat-trang-trang-tron-trang-khuyet learn.explore.explore_sunlit (cùng ảnh, CC0)" nhưng URL đã khác.
- Đề xuất sửa: đổi `q5.q5_half` thành `same_as: learn.explore.explore_sunlit` + `lesson: he-mat-troi/mat-trang-trang-tron-trang-khuyet`, hoặc chép lại đúng mục đó (StephenGA, CC0, `.../52854958939`) rồi thêm `crop` 1,19:1. Sau đó chạy lại `images fetch` để cache nhả bản cũ.
- Đã soát cùng kiểu cho mọi mục "Chép mục …" khác của bài 5–8 và bài 1–4 (9 cặp): 8 cặp khớp URL gốc, chỉ cặp này lệch.

**C2 — Ảnh có chữ in, nhãn hiệu trên kệ Chơi và thẻ bài 1 (designer).** Tiêu chí "Mọi hình không có chữ, số, nhãn, logo, watermark" chưa tick được.
- `content/images/discoverer/he-mat-troi/trai-dat-tu-quay-ngay-va-dem.json:126` `tray.tray_ball` (*Red Inflatable Ball*): quả bóng có **logo chữ "Baden"**, một khối chữ in nhỏ và một nhãn dán trắng ở mép trên. Khoá này còn dùng lại ở `q2.q2_sphere` (dòng 244) và `vocab.sphere` (dòng 339), tức hiện ở ba màn. Ghi chú cho hoạ sĩ của bài 1 tự ghi "Không món nào là đồ có nhãn hiệu".
- `…trai-dat-tu-quay-ngay-va-dem.json:110` `tray.tray_disc` (*Branson, MO Frisbee Golf*): đĩa in **chữ thương hiệu** và nhiều màu loang, trong khi brief ghi "bằng nhựa **một màu** … không có logo, chữ".
- Mong đợi: không chữ, không logo. Thực tế: đọc được chữ ở cả hai ảnh (xem `…/sk065-tester/zoom3.jpg`).
- Đề xuất: đổi hai ảnh (bóng nhựa trơn một màu; đĩa nhựa trơn một màu). `tray_ball` lấy từ ảnh nguồn của `w1_ball` *Bề mặt Trái Đất*, nên nếu đổi thì PM quyết có đổi luôn ở chủ đề #1 hay chỉ ở #7 (ghi đề xuất, không sửa chéo vùng).
- Cùng loại, **PM quyết**: `w2.w2_globe` (hình ghép từ `explore_globe` của *Bề mặt Trái Đất*) là quả địa cầu **in đầy tên nước**. Quả địa cầu nào cũng có chữ, và cả câu w2 nói về quả địa cầu, nên đây có thể là ngoại lệ hợp lý; nếu PM nhận thì ghi ngoại lệ vào `TEMPLATE.md` để lần sau không bị bắt lại.

### Nên sửa (10)

1. **Bài 6 q3 lộ đáp án qua `alt` và qua hình** (content-editor + designer). `content/discoverer/he-mat-troi/06-cac-hanh-tinh-khong-lo.md:505–520`: câu "Which ones have solid ground?" có hai đáp án đúng (Mars, the Moon); hình câu hỏi dùng lại `rocky` (mặt đất Sao Hoả) và `image.alt.en` (dòng 515) là "**Red, rocky ground on Mars**". VoiceOver đọc thẳng tên một đáp án đúng trước khi bé chọn; `hint` "Think which ones are rocky, like Earth." cũng đẩy về Sao Hoả. Đề xuất: đổi hình câu hỏi sang một ảnh đất đá **không phải hành tinh nào trong lựa chọn** (vd `vocab.rocky` cắt sát, hoặc ảnh đá trên Trái Đất đã có ở #6 *Đá và đất*), và đổi `alt` bỏ chữ "Mars".
2. **Bài 6 q1 dùng chung một ảnh cho câu hỏi và một lựa chọn** (designer). `06-…md:410–450`: hình câu hỏi và lựa chọn sai `q1_earth` đều giải về cùng file `File:The_Earth_seen_from_Apollo_17.jpg`. Hai ô cạnh nhau là cùng một bức ảnh. Biên tập viên đã ngờ ("Còn chưa chắc 4") nhưng dòng `>` của câu **không** ghi phương án thay. Đề xuất: hình câu hỏi đổi sang nền sao trơn hoặc ảnh Sao Mộc đã cắt khác, giữ ba lựa chọn.
3. **Bài 6 q6 `hint` dạy tiêu chí sai** (content-editor). `06-…md:712`: "Think how big a planet must be." NASA (`science.nasa.gov/dwarf-planets/pluto/facts/`) ghi lý do xếp lại năm 2006 là "**because other objects might cross its orbit**", không phải vì nhỏ. Dòng `[CẦN KIỂM]` ở 722 đã nhận ra điều này nhưng `hint` vẫn nói cỡ. Đề xuất: đổi `hint` sang gợi ý không nêu tiêu chí, vd "Em nhớ lại ô cuối màn Học nói Diêm Vương thuộc nhóm nào nhé"; `explanation_correct` giữ nguyên (đang đúng, chỉ nêu kết luận).
4. **Bài 1 `explore_seems`: ảnh không khớp `alt` và không khớp ô** (designer, hoặc content-editor đổi `alt`). `…trai-dat-tu-quay-ngay-va-dem.json:78`; `01-…md:242–244`. Ảnh thật chỉ là **vệt màu xanh, vàng nhoè ngang**, không thấy khung cửa sổ tàu, không nhận ra hàng cây; `alt` là "Trees blurring past a moving train window". Bé 7–9 và người dùng VoiceOver nhận hai thứ khác nhau. Ô này là ô sửa misconception `sun_moves_around_earth`, nên hình phải đọc được. Đề xuất: tìm ảnh có khung cửa sổ tàu rõ nét + cảnh ngoài nhoè, hoặc đổi `alt` thành "Blurred streaks of green and gold" và sửa câu ví dụ.
5. **Bài 3 `tray_stars_desert` đọc như sa mạc ban ngày** (designer). `…mat-troi-la-ngoi-sao-gan-ta-nhat.json:85`, nhãn ở `03-…md:323` "Stars over the desert", nhóm "Far-away stars". Ảnh là cồn cát **sáng rực dưới ánh trăng**, trời xanh đậm với vài sao mờ. Ở ô kệ 101 pt thì cồn cát chiếm khung, sao gần như biến mất, nên món này không còn là bằng chứng "sao ở xa". Đề xuất: cắt lại nhấn bầu trời (bỏ bớt cồn cát), hoặc đổi sang một ảnh trời sao tối như `tray_starry`.
6. **Bài 3 `explore_size`: hàng một trăm Trái Đất thành một đường kẻ** (designer; chính là chỗ "PM xem"). `…mat-troi-la-ngoi-sao-gan-ta-nhat.json:45`. Xem `…/sk065-tester/z_size2.jpg`: ở cỡ gốc hàng chấm đã khó tách; thu về 101 pt thì thành **một đường kẻ thẳng xám vắt ngang đĩa Mặt Trời**, nhìn như một nét gạch (gần với thứ luật hình đang tránh), không nói được "một trăm Trái Đất". Chấm Trái Đất đối chiếu ở góc dưới phải nằm trên một mẩu giấy sáng nên trông như một mặt trăng nhỏ. Đề xuất: dùng kiểu "cung Mặt Trời ở mép khung + một chấm Trái Đất" mà mục B cho phép, hoặc giữ hàng chấm nhưng chỉ vẽ mười chấm to rõ cho ô Học.
7. **Bài 1 `tray_sticker`: ảnh nền rối, lệch brief** (designer). `…trai-dat-tu-quay-ngay-va-dem.json:187`. Brief (`01-…md:387`) ghi "đinh ghim đầu tròn màu đỏ **cắm trên tờ giấy**, chụp gần, **nền trơn**". Ảnh thật là đinh ghim **nằm** trên một chồng thẻ in đầy vạch đen và ô xám; ở ô kệ 101 pt đầu đinh chỉ còn một chấm đỏ nhỏ giữa nền vằn. Đề xuất: đổi ảnh (đinh ghim trên nền trơn) hoặc cắt sát đầu đinh.
8. **Bài 1 `tray_toy_house`: nhãn "tí hon" không khớp ảnh** (content-editor). `01-…md:344–345` "Tiny toy house" · "Ngôi nhà đồ chơi tí hon"; ảnh là **nhà búp bê hai tầng khá lớn** có hàng cây đồ chơi. Đề xuất: đổi nhãn thành "Toy house" · "Ngôi nhà đồ chơi" (giống cách đã làm với `tray_sticker`, `tray_garden_lamp`).
9. **`_topic.md` bảng Thẻ thưởng lệch bài 3** (content-editor). `_topic.md:394` ghi `fact` của `our_star_card` là "The Sun is heavier than all the planets put together."; `03-…md:692` dùng "Sunlight takes about eight minutes to reach Earth." Chọn một bản rồi sửa chỗ kia (câu trong bài hợp bài hơn, vì bài 3 có ý "ánh sáng đi tám phút").
10. **Bài 2 q5 thiếu dòng `[CẦN KIỂM]`** (content-editor). `02-…md:554` "Earth spins about three hundred and sixty-five times a year." đáp án **Đúng**. Đúng nếu đếm theo ngày Mặt Trời, nhưng so với các vì sao Trái Đất quay khoảng 366 vòng mỗi năm — đúng chỗ mà dòng `[CẦN KIỂM]` của bài 1 (`01-…md:34`) đã phân biệt. Chữ cho trẻ giữ được (có "about"), nhưng nên có dòng `>` ghi rõ để người duyệt chuyên môn thấy.

### Ghi nhận (đạt)

**Máy chạy, kết quả thật**

- `node tools/content-cli/src/cli.ts validate content` → **0 lỗi**, 127 cảnh báo, tất cả cảnh báo của `he-mat-troi` đều là `md_needs_check` (`[CẦN KIỂM]`). Dòng tổng: `138 file markdown (18 topic, 120 bài) · nhóm discoverer, explorer · 0 lỗi · 127 cảnh báo · … syllabus content/syllabus.json (3 nhóm, 40 chủ đề, 317 bài; **109 bài có lesson_id**)` — đúng 101 + 8.
- Luật soạn Discoverer (`chk.py`, đọc `content/rules.json`): **0 lỗi** trên 8 bài. Quiz 6 câu, DOK 2·3·1, câu 1 DOK 1, ≥ 3 format (bài 6 có 6; bài 1, 3, 4, 7 có 5; bài 2, 5, 8 có 4), đúng 1 câu `misconception`, số lựa chọn đúng khung, Khởi động 2–3 câu không DOK 3, mọi câu đủ `hint` + `explanation_correct` + `explanation_wrong`, mọi lựa chọn sai có `feedback`, câu Đúng/Sai có `feedback_*` của phía sai, từ vựng 3 `core` + 1–4 `extra` (tổng 4–7), **mọi câu EN ≤ 10 từ** (đếm theo câu, không theo dòng).
- Chữ cấm (`ban.py`, 40 mẫu EN + VI của luật chung 5, cộng "giờ", "đồng hồ", "rằm", "phản chiếu", "wish"; bỏ dòng `>`, `image.brief`, `note`): **0 dòng**. "hòn cuội" ở `tray_pebble` bài 7 không khớp "chú Cuội" vì đã lọc.
- `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` → **rỗng**; 8 key của #7 đều mới, 8 key khai ở `_topic.md`. `grep '^### \w*_card' content/ | sort | uniq -d` → **rỗng**.
- Danh mục: `content/syllabus.json` khối `new-solar-system` đã `level: 4`, `topic_id` khớp `_topic.md`, 8 `lesson_id` khớp 8 file, tên EN · VI khớp từng chữ với `## Tiêu đề` của 8 bài, bài 7 đã là "Comets, meteorites and shooting stars". `order` 1–8 khớp số đầu tên file; `stage` opener/core×6/review đúng mục A.
- Hình giấy cắt: 23 SVG bài 1–4 (`design/illustrations/he-mat-troi/svg/`) và 7 SVG bài 8 (dựng lại ra scratchpad bằng `--out`) → **0 `stroke`, 0 gradient, 0 `<text>`, 0 mũi tên**.
- Kiểu hình (`kind.py`, giải hết `same_as` nhiều bước và hình ghép): **mọi câu Khởi động, mọi câu Quiz và mọi kệ Chơi của 8 bài chỉ dùng một kiểu hình**; không câu nào có đáp án đúng là hình vẽ duy nhất giữa ảnh chụp (hay ngược lại). Mọi khoá `same_as` giải được, trừ lựa chọn của `picture_bar_chart` (bài 6 q5) vốn không cần hình.
- `recall_from` (tính khoảng cách thật theo thứ tự danh mục Discoverer, 45 bài có `lesson_id`): mọi câu trỏ đúng bài, khoảng cách khớp từng chữ với bảng Khởi động của `_topic.md` (1, 37, 1, 1, 21, 1, 5, 1, 6, 41, 1, 6, 22, 1, 5, 34, 1, 7, 5). Không câu nào trỏ bài Explorer; ý Explorer đều qua `prior_knowledge`.
- An toàn (mục D): chỉ ở ô `explore_grown_up` bài 3 và `explore_safe` bài 8. Không câu Khởi động, Quiz nào nhắc mắt, kính, an toàn.

**Giấy phép ảnh**

- 85 mục ảnh thật của #7 (36 mục còn lại là `own` hoặc `composed`): Public domain 32 · CC0 1.0 21 · CC BY 2.0 19 · CC BY 4.0 11 · CC BY 3.0 2. **0 BY-SA (kể cả CC BY-SA 3.0 IGO), 0 NC, 0 ND, 0 ảnh AI, 0 Pinterest.**
- Mở lại trang gốc 12 ảnh Commons bằng API `extmetadata` (một lượt gọi, `iiextmetadatafilter=LicenseShortName|Artist|Credit|Permission|Restrictions`): `Cloud_Burst` CC BY 4.0 · `Comet_McNaught_at_Paranal` CC BY 4.0 (ESO) · `The_Geminid_Fireball_(ann23043v)` CC BY 4.0 · `Henbury_meteorite` CC BY 2.0 · `Mars_23_aug_2003_hubble` PD · `Pluto_in_True_Color_-_High-Res` PD · `Some_rusty_nails_in_a_beam` CC BY 3.0 · `2024_Total_Solar_Eclipse_(NHQ202404080102)` PD · `Lunar_Eclipse_Partial_(5837608448)` CC BY 2.0 · `Schatten_eines_Baumes` CC BY 4.0 · `PIA20506_Ring_Details_on_Display` PD · `Neptune_Full` PD. Trường `Restrictions` rỗng ở cả 12.
- Mở lại 10 trang Flickr: 9 khớp (CC BY 2.0 hoặc CC0), 1 sai → **C1**.
- **Trang chặn, chưa kiểm được:** `stocksnap.io` trả **HTTP 403** (bước kiểm bot) cho `iceberg-ocean-SADCRYGJ8O`; không vượt. Hai mục StockSnap chưa mở lại được ở nguồn: `cac-hanh-tinh-da.json` `w2.w2_ice`, `mat-trang-trang-tron-trang-khuyet.json` `reward.full_moon_card` (phiên chính đã xác nhận StockSnap là CC0 từ trước).
- **Chưa kiểm được nội dung ảnh (chưa có trong `content/.images/`, đúng hai mục 429 ghi ở ticket):** `cac-hanh-tinh-khong-lo.json` `q2.q2_rings`, `trai-dat-tu-quay-ngay-va-dem.json` `reward.earth_from_space_card`. Kiểm sau khi phiên chính chạy xong `images fetch`.

**Luật hình mục E (xem 83 ảnh thật + 36 hình tự vẽ, hình ghép)**

- Không ảnh Trái Đất, quả địa cầu nào thấy Đông Nam Á: `tray_earth`/`q1_planet`/`q2`/`q3` dùng Blue Marble (châu Phi, bán đảo Ả Rập, Madagascar, Nam Cực); `earth_and_moon_card` quay về châu Mỹ (dãy Andes rõ); `w2_globe` quay về châu Mỹ. Đạt.
- Không ảnh người nhìn thẳng Mặt Trời; không phi hành gia, cờ trên Mặt Trăng, tên lửa, trạm vũ trụ; không chòm sao nối nét. `explore_grown_up` (bài 3) là hai người ngồi xem sách dưới gốc cây; `explore_safe` (bài 8) vẽ từ phía sau, không ai ngẩng lên, không có Mặt Trời trong khung. Đạt.
- Hình giấy cắt: Trái Đất là quả cầu biển xanh với mảng đất tròn méo, không châu lục thật, không bờ biển; quy ước sáng tối thống nhất (nửa quay về Mặt Trời sáng). `explore_moon_orbit` tám vị trí: **mọi Mặt Trăng đều có nửa sáng quay về Mặt Trời**, không vẽ hình pha ở vòng ngoài, đúng ghi chú đợt 1. `alt` đã là "The Moon at eight places around Earth" ở cả bài 4 và hai chỗ dùng lại ở bài 8 (Còn mở 2 của `_topic.md` đã xong).
- Mọi brief đều mở bằng nhãn hợp lệ hoặc "Dùng lại hình"; 30 brief `[hình vẽ]` đều ghi "Giấy cắt style E (SK-065)".

**Đối chiếu `[CẦN KIỂM]` với nguồn mở** (NASA Science, truy cập 23/11; ghi theo mức đúng / nên chỉnh / sai)

| Khẳng định | Nguồn | Kết quả |
| --- | --- | --- |
| Sao Kim là hành tinh nóng nhất dù xa hơn Sao Thuỷ, vì khí dày giữ nhiệt (bài 5 q1, bài 6 w1) | `science.nasa.gov/venus/venus-facts/`, `…/mercury/facts/` | **Đúng.** NASA: "It's the hottest planet"; Mercury page: "Mercury is not the hottest planet … that title belongs to nearby Venus, thanks to its dense atmosphere" |
| Sao Kim mặt đất khoảng 465 °C (dòng `>` bài 5, `05-…md:215`) | như trên | **Nên chỉnh.** NASA ghi 467 °C (872 °F). Chữ cho trẻ không có số nên không ảnh hưởng |
| Sao Thuỷ nhỏ nhất, gần nhất, gần như không có khí, ngày ~430 °C đêm ~−180 °C | `science.nasa.gov/mercury/facts/` | **Đúng** từng con số |
| Sao Hoả đỏ vì gỉ sắt (ý chính bài 5, q2) | `science.nasa.gov/mars/facts/` | **Đúng.** "iron minerals in the Martian dirt oxidize, or rust, causing the surface to look red" |
| Sao Hoả có núi lửa cao nhất, cao hơn núi cao nhất Trái Đất rất nhiều (`mars_card`) | như trên | **Đúng.** "the largest volcano in the solar system, Olympus Mons … dwarfs Earth's highest peak" |
| Olympus Mons cao khoảng 22 km (dòng `>`, `05-…md:759`) | như trên | **Nên chỉnh.** Trang NASA ghi "more than 25 miles (…40 km)"; con số tuỳ cách đo. Chữ cho trẻ không có số |
| Sao Mộc to nhất, rộng khoảng 11 Trái Đất; Vết Đỏ Lớn to hơn Trái Đất (bài 6 q1, q5, ô Sao Mộc) | `science.nasa.gov/jupiter/jupiter-facts/` | **Đúng.** "Jupiter is 11 times wider than Earth"; "a giant storm bigger than Earth" |
| Sao Thổ rộng khoảng 9 Trái Đất (cột biểu đồ q5) | `science.nasa.gov/saturn/facts/` | **Đúng.** "Saturn is 9 times wider than Earth" |
| Sao Thổ nhẹ hơn nước, "sẽ nổi" (`saturn_card`) | như trên | **Đúng.** "could float in a bathtub if such a colossal thing existed" |
| Cả bốn hành tinh khổng lồ đều có vành đai (bài 6 q2, ô Sao Thổ) | như trên | **Đúng.** "Saturn is not the only planet to have rings, but none are as spectacular" |
| Sao Hải Vương rộng khoảng 4 Trái Đất, là hành tinh xa nhất, nhỏ nhất trong bốn (bài 6 q5) | `science.nasa.gov/neptune/neptune-facts/` | **Đúng.** "about four times wider than Earth"; "the eighth and most distant planet" |
| Diêm Vương là hành tinh lùn từ 2006, nhỏ hơn Mặt Trăng (bài 6 ô Diêm Vương, q6) | `science.nasa.gov/dwarf-planets/pluto/facts/` | **Đúng về kết luận**, nhưng lý do NASA nêu là "because other objects might cross its orbit", **không** phải cỡ → xem "Nên sửa" mục 3 |
| Mặt Trời rộng khoảng 100 (109) lần Trái Đất (bài 3 ý chính 3, q4, bài 8 w3) | `science.nasa.gov/sun/facts/` | **Đúng.** "The Sun is about 100 times wider than Earth" |
| Ánh sáng Mặt Trời tới Trái Đất khoảng tám phút (`our_star_card`) | `science.nasa.gov/venus/venus-facts/` (so sánh) | **Đúng.** "about eight minutes for the Sun and Earth" |
| Mặt Trăng không tự phát sáng, lúc nào cũng được chiếu sáng một nửa (bài 4 ý chính 1, 3) | `science.nasa.gov/moon/moon-phases/` | **Đúng** từng chữ: "The Moon does not make its own light"; "The Moon is always half-lit by the Sun" |
| Trăng tròn tới trăng tròn khoảng một tháng (~29,5 ngày) | như trên | **Đúng.** "The cycle repeats about once a month (every 29.5 days)" |
| Trăng tròn mọc ở phía đông lúc Mặt Trời lặn (`full_moon_card`) | như trên | **Đúng.** "A full Moon rises at sunset" |
| Nguyệt thực chỉ vào đêm trăng tròn, trăng có khi đỏ (bài 8 ý chính 2, q5) | `science.nasa.gov/moon/eclipses/` | **Đúng.** "Lunar eclipses occur at the full Moon phase … sometimes turning the lunar surface a striking red" |
| Nhật thực chỉ vào lúc trăng non; toàn phần chỉ kéo dài vài phút; chỉ một dải hẹp thấy | như trên | **Đúng.** "Solar eclipses happen only at the new Moon phase"; "the total eclipse lasts for only minutes" |
| Mặt Trời to hơn Mặt Trăng ~400 lần và xa hơn ~400 lần (bài 8 ý chính 3, q6) | như trên | **Đúng** từng chữ: "its diameter is about 400 times the Moon's. But the Moon is roughly 400 times closer to Earth" |
| Sao chổi là khối băng lẫn bụi, gần Mặt Trời mọc đuôi, đuôi hướng ra xa Mặt Trời (bài 7 ô Sao chổi) | `science.nasa.gov/solar-system/comets/` | **Đúng.** "cosmic snowballs of frozen gases, rock and dust"; "a tail that stretches away from the Sun" |
| Phân biệt đá ngoài vũ trụ / sao băng / thiên thạch (bài 7 ba ý chính, q4) | `science.nasa.gov/solar-system/meteors-meteorites/` | **Đúng** từng bước: "METEOROIDS Still in space · METEORS In Earth's atmosphere · METEORITES On the ground"; "burn up … are called meteors" |
| Các quan niệm sai bài 1–4 có trong nghiên cứu (dòng `>` của `_topic.md`) | — | **Chưa tra được nguồn.** Các dòng đó tự ghi "biên tập nhớ, chưa tra"; để người duyệt chuyên môn |
| Thiên thạch Hoba (Na-mi-bi-a) lớn nhất; Meteor Crater ~1,2 km, ~50 nghìn năm; sao chổi Halley ~76 năm; kính ISO 12312-2; Trái Đất gần Mặt Trời nhất đầu tháng Một, khoảng cách đổi ~3 % | — | **Chưa đối chiếu nguồn mở trong lượt này** (các trang NASA tương ứng không nằm trong lượt tra). Đều là số liệu phổ thông, không thấy dấu hiệu sai; để người duyệt chuyên môn |

**Bảng G1–G5 (8 bài)**

| Bài | G1 tự nhiên | G2 không người, nghề, dụng cụ, địa danh ở tên, Mục tiêu, ý chính | G3 không bài an toàn | G4 không trùng ý trong nhóm | G5 ví dụ Việt Nam đứng cạnh ví dụ nơi khác | Kết |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Trái Đất tự quay | Đạt | Đạt | Đạt | Đạt (Trái Đất tròn chỉ nhắc một ví dụ ở `explore_ball`, không dùng `earth_mostly_land`) | Đạt ("trưa ở Việt Nam là đêm ở châu Mỹ" đứng cạnh "trưa ở nước Úc là đêm ở châu Âu") | **Đạt** |
| 2 Một năm | Đạt | Đạt | Đạt | Đạt (mùa là ý Explorer #5, ở đây chỉ nhắc lại một ô) | Đạt (ô "Bắc và nam": châu Âu, Nhật Bản, miền Bắc Việt Nam, nước Úc; kệ có phượng, mùa nước nổi đứng cạnh ngỗng trời, cá hồi, hoa anh đào) | **Đạt** |
| 3 Mặt Trời là ngôi sao | Đạt | Đạt (ô "Cùng người lớn" không nằm ở tên, Mục tiêu, ý chính) | Đạt (an toàn mắt gói trong một ô, không câu quiz nào hỏi) | Đạt | Đạt (không ví dụ Việt Nam riêng; ví dụ đèn đường, đèn lồng là chung) | **Đạt** |
| 4 Mặt Trăng | Đạt | Đạt (bỏ "lịch âm" khỏi tên đúng bản rà 20/11; không tên người, tên chương trình bay) | Đạt | Đạt (ý đá Mặt Trăng nhận từ #6 bài 15 cũ, nối #6 bài 4, không dạy lại dung nham) | Đạt ("trăng tròn Trung thu ở Việt Nam" đứng cạnh "Hàn Quốc và Nhật Bản cũng ngắm trăng tròn mùa thu") | **Đạt** |
| 5 Hành tinh đá | Đạt | Đạt | Đạt | Đạt | Đạt (Sao Mai, Sao Hôm đứng cạnh "morning star", "evening star" trong câu EN) | **Đạt** |
| 6 Hành tinh khổng lồ | Đạt | Đạt | Đạt | Đạt | Không có ví dụ Việt Nam; ví dụ đều chung | **Đạt** |
| 7 Sao chổi, thiên thạch, sao băng | Đạt | Đạt ở tên, Mục tiêu, ý chính. *Ghi nhận:* "scientists" ở w3 `explanation`, ô `explore_meteorite`, và "Museums keep many." ở q3 `explanation_correct` là người, nơi chốn — nằm ngoài ba chỗ G2 chặn, nhưng nên giảm bớt | Đạt | Đạt (va chạm làm khủng long biến mất chỉ gọi lại ở w3, không dạy lại) | Đạt (hố ở Mỹ, khối sắt ở Na-mi-bi-a, mưa sao băng "ở nhiều nơi"; không ví dụ Việt Nam nào đứng một mình) | **Đạt** |
| 8 Nhật thực, nguyệt thực | Đạt | Đạt | Đạt (an toàn gói trong ô "Cùng người lớn", không câu quiz nào hỏi) | Đạt (nối lại bài 4, không dạy lại pha trăng; "bóng" dùng như từ đời thường, không dạy bóng) | Không có ví dụ Việt Nam; ví dụ đều chung | **Đạt** |

**Khởi động: ba mốc theo từng bài** (tiêu chí nghiệm thu đang đọc là "mỗi bài đủ ba mốc"; `_topic.md` lại nói đủ theo cả chủ đề — **PM chốt cách đọc**)

| Bài | Mốc có | Thiếu |
| --- | --- | --- |
| 1 | hôm trước, rất xa, `prior_knowledge` | khoảng một tuần |
| 2 | hôm trước, `prior_knowledge` (chỉ 2 câu) | tuần, rất xa |
| 3 | hôm trước, rất xa, `prior_knowledge` | khoảng một tuần |
| 4 | hôm trước, tuần, `prior_knowledge` | rất xa |
| 5, 6, 7 | đủ ba mốc | — |
| 8 | hôm trước, tuần, tuần | rất xa (cố ý, Quyết định của biên tập viên: bài ôn chỉ ôn trong chủ đề) |

Tôi **không** tính đây là lỗi: trong 29 bài Discoverer có `lesson_id` trước #7, **chỉ một bài** (`da-va-dat/13-vo-trai-dat`) đủ ba mốc trong một bài; #7 có ba bài đủ, tốt hơn hẳn mặt bằng. Nhưng nên sửa chữ tiêu chí nghiệm thu cho khớp cách làm thật.

**F1 — đạt.** `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json`: `learn.explore.explore_cloud` nay là "Cloud Burst" (Richard N Horne, **CC BY 4.0**, đã mở lại trang Commons 23/11 — `LicenseShortName` CC BY 4.0, `Credit` "Own work", `Restrictions` rỗng), mây vũ tích thân cao, chân mây sẫm, có màn mưa, không sét, không người, không chữ; sáu chỗ `same_as` giữ nguyên. `q1.q1_tall` tách thành mục riêng cùng ảnh, crop ngang ~2,35:1 lấy chân mây sẫm và màn mưa đúng ghi chú phiên chính. Khác rõ `tray_dark_base` và `tray_cloud_flash` trên kệ. `alt` "A very tall storm cloud" vẫn đúng với khung ô Học; **góp ý nhỏ:** ở thẻ 5:2 của q1 (khung mới đã bỏ đỉnh tháp) chữ "very tall" trong `alt` không còn khớp những gì thấy — cân nhắc `alt` riêng cho `q1_tall`, vd "A dark, heavy storm cloud with rain below".

**F2 — đạt.** `content/discoverer/da-va-dat/14-xuong-toi-loi-trai-dat.md:30–31`: ý chính 2 nay "At the very centre, the inner core is solid metal." (**10 từ**) · "Ở chính giữa, nhân trong là kim loại rắn."; ý "nóng gần bằng bề mặt Mặt Trời" đã có sẵn ở ô Học `explore_inner` (`examples.2`, dòng 226–227), giữ đúng chữ "bề mặt Mặt Trời"; dòng `>` dưới ý chính đã sửa theo và ghi lại phép ghép ý chính với ô.

**G — đạt.** `content/TEMPLATE.md` đoạn **Hình**: câu mở đầu đã đổi, đoạn giấy cắt ghi đủ Quyết định 1 (từ #7 trở đi hình vẽ mới là giấy cắt, hình cũ #1–#6 giữ), Quyết định 2 (không mũi tên + bốn cách thể hiện chuyển động), Quyết định 3 (ngoại lệ Trái Đất trong sơ đồ #7); danh sách chỗ đã cho phép đã thêm Explorer *Bầu trời ngày và đêm*, Discoverer #5 bài 2, 3, 5 và cả chủ đề #7; gạch đầu dòng `[hình vẽ]` đã thêm "sơ đồ mô hình không chụp được" và "từ Discoverer #7: giấy cắt style E".

### Ý kiến cho các chỗ designer, biên tập viên ghi "PM xem" hay "tester nên soát"

1. **Credit đơn vị sứ mệnh NASA** (Johns Hopkins APL, University of Arizona, SwRI/Alex Parker, Cornell, Space Science Institute) — **đạt, không phải bên thứ ba.** API Commons trả `LicenseShortName: Public domain`, `Restrictions` rỗng, và `Credit` trỏ thẳng về thư viện ảnh của sứ mệnh NASA (vd `pluto.jhuapl.edu/Galleries/Featured-Images/…`). Đây là ảnh NASA phát hành, các đơn vị kia là đồng tác giả thiết bị, không phải người ngoài đăng lại. Một chỗ cần ghi credit đủ: `Mars_23_aug_2003_hubble` có `Artist` "NASA, **ESA**, and The Hubble Heritage Team (STScI/AURA)" nhưng Commons gắn PD theo bản phát hành hubblesite của STScI — đạt theo luật repo, miễn là dòng ghi công trong app chép đủ cả "ESA".
2. **`explore_size` bài 3 (hàng chấm hay kiểu cung)** — **đổi.** Xem "Nên sửa" mục 6: ở cỡ thật trong app hàng chấm thành một đường kẻ ngang, không truyền được ý và dễ bị đọc là nét vẽ. Kiểu "cung Mặt Trời ở mép + chấm Trái Đất" (mục B cho phép) an toàn hơn; nếu muốn giữ ý "một trăm" thì để nó ở câu chữ, không ở hình.
3. **Ảnh lệch brief** — ý kiến từng chỗ:
   - `tray_comet_two` (Hale-Bopp, không có rặng cây): **giữ**, rặng cây không mang ý nào; ảnh có hai đuôi đúng nhãn "Comet with two tails".
   - `tray_iron_meteorite` (Henbury, nâu gỉ cam nền đen): **giữ**, vẫn đọc là khối đá nặng; màu khác `explore_meteorite` nên hai món trên kệ không lẫn.
   - `q2_rings` (PIA20506 đen trắng): **chưa kiểm được** (ảnh chưa về cache do 429). Về nguyên tắc ảnh vành đai đen trắng vẫn nói được "vành đai", nhưng nó đứng chung kệ với `explore_saturn` màu — kiểm lại khi có ảnh.
   - `explore_seems` (không thấy khung cửa sổ tàu): **đổi** — xem "Nên sửa" mục 4, đây là chỗ lệch nặng nhất vì `alt` nói một đằng, ảnh một nẻo.
   - `tray_full_sea` (chưa có vệt sáng trên sóng): **giữ**, nhãn chỉ nói "Round Moon over the sea".
   - `q5` bài 1 (ruộng lúa, không thấy trời): **giữ**, câu hỏi nói về "ban ngày ở Việt Nam", ruộng nắng là đủ.
   - `explore_far_suns` (thấy dải Ngân Hà mờ): **giữ**. Chữ bé nghe không nhắc Ngân Hà, và ảnh đúng ý "rất nhiều mặt trời ở xa". Nếu PM muốn chặt thì cắt bớt phần dải sáng, không cần đổi ảnh.
   - `tray_toy_house` (nhà búp bê lớn, không "tí hon"): **đổi nhãn**, xem "Nên sửa" mục 8.
   - `vocab.spin` (con quay kim loại trên đế, không phải con quay gỗ đang quay): **giữ**, vẫn là con quay; câu ví dụ nói "spins like a top".
   - `tray_lantern` (một đèn, không phải nhiều đèn): **giữ**; nhưng nhãn bài 3 là "Glowing paper lanterns" (số nhiều) trong khi ảnh có **một** đèn — đề xuất content-editor đổi thành "Glowing paper lantern" · "Đèn lồng giấy đang sáng".
   - `q2_button` bài 1 (một lỗ, không phải bốn lỗ, màu nâu sẫm): **giữ được** nhưng hơi khó đọc là cúc áo; nếu tìm được cúc bốn lỗ nền trơn thì đổi.
   - `tray_lamp` bài 1 (nhiều đèn trong gương, không phải một đèn bàn): **giữ**, đèn đang bật, đọc được là đèn bàn.
   - `tray_pomelo` (bàn ăn có đồ phía sau, không phải nền trơn): **giữ**, quả bưởi vẫn là chủ thể rõ.
4. **Đinh ghim** (`tray_sticker`, bài 1) — **đổi ảnh**, xem "Nên sửa" mục 7. Nhãn "Push pin" · "Đinh ghim" thì hợp nhóm "Đánh dấu nhà em", không cần đổi chữ.
5. **Đèn hình cầu** (`tray_garden_lamp`, bài 4) — **đạt điều kiện phiên chính: đèn đang bật.** Ảnh là quả cầu khảm kính màu, thấy rõ ánh sáng hắt qua các mảnh kính, nền đen. Nhãn "Round lamp" · "Đèn hình cầu" hợp nhóm `limit` "Makes its own light". Góp ý nhỏ: ở ô kệ 101 pt ánh sáng khá tối, nếu tìm được đèn cầu sáng rõ hơn thì tốt hơn, nhưng không chặn.
6. **`q1_moon` ở bảng "Hình dùng chung" của `_topic.md`** vẫn tả "trăng tròn rõ nét trên nền đen" trong khi nay là hình ghép đệm nền 1,6:1: **sửa một dòng bảng** (content-editor hoặc PM), không ảnh hưởng gói.
7. **`rarity: rare` cho `total_eclipse_card`**: **giữ.** Cả bộ bảy thẻ `common` + một thẻ `rare` ở bài cuối là mô-típ đã dùng ở các bộ khác và cho bé một đích để chơi hết chủ đề.
8. **Số từ EN màn Học vượt 30** (bài 1–4 khoảng 32–36, bài 6–8 khoảng 32–39): **PM quyết**, tôi không coi là lỗi. Cả tám bài đều là năm ô, và bài 3, 8 có thêm ô "Cùng người lớn" bắt buộc; mỗi ô vẫn chỉ một câu ≤ 10 từ, nên tải trên một lần đọc không tăng. Nếu PM muốn ép 30 thì chỗ cắt rẻ nhất là nhãn ô (vd "With grown-ups" → "Safety") chứ không phải câu.
9. **Bài 7 q4 dùng ảnh tiểu hành tinh (Bennu) cho bước "đá ngoài vũ trụ"**: **chấp nhận được ở mức biết**, vì ba thẻ cần cùng là ảnh chụp và không có ảnh "hòn sỏi đang bay trong vũ trụ". Nhãn thẻ là "rock in space", không nói cỡ. Giữ dòng `[CẦN KIỂM]` để người duyệt chuyên môn xác nhận.
10. **Bài 5 món `tray_moon` ("The Moon") nằm trong nhóm `limit` "Not a rocky planet"**, trong khi `messages.has_limited` nói "That is not a rocky planet." — đúng chữ (Mặt Trăng bằng đá nhưng không phải hành tinh), và q3 có `feedback` giải thích rõ. **Giữ**, nhưng nếu PM thấy dễ gây nhầm thì đổi lời nhắn thành "That one is not a planet."

### Tóm tắt lượt 1

2 lỗi chặn · 10 nên sửa · phần còn lại đạt. Chưa kiểm được: 2 ảnh đang chờ `images fetch` (429), 2 trang StockSnap bị chặn bot, 5 dòng `[CẦN KIỂM]` số liệu không nằm trong lượt tra nguồn, và toàn bộ phần chạy thử simulator (phiên chính lo).

## Sửa sau tester (lượt 1) — designer bài 5–8

23/11, designer (agent, bài 5–8). Chỉ sửa `content/images/discoverer/he-mat-troi/nhat-thuc-va-nguyet-thuc.json` và `cac-hanh-tinh-khong-lo.json`.

- **C1 (chặn), bài 8 `q5.q5_half`:** bỏ bản chép ảnh joka2000 (Flickr 55406719084, nay "All rights reserved"). Mục mới chép đúng ảnh hiện tại của bài 4 `explore_sunlit`: StephenGA, CC0, https://www.flickr.com/photos/97839409@N00/52854958939. Tôi đã đối chiếu `source_url`, `file_url`, tác giả, giấy phép với mục gốc, và mở trang Flickr 23/11: CC0 1.0. Không dùng `same_as` được, vì ảnh gốc vuông mà thẻ ba lựa chọn là 5:2, lệch ×2,5. Mục mới thêm crop `{0, 0.2, 1, 0.6}`, tức 1,67:1 quanh trăng. `images fetch` bài 8: OK, 1024×614, 0 lỗi, 0 lệch khung.
- **Soát mọi mục "chép mục" của bài 5–8** (10 mục) với mục gốc hiện tại: chỉ `q5_half` lệch, đã sửa. Chín mục còn lại khớp `source_url`, `file_url`, tác giả, giấy phép: `w3_sun`, `tray_earth`, `w2_ice`, `q2_ice`, `w2_iron_ball`, `w2_molten_iron`, cùng ba mục chép từ Explorer.
- **Mục 1, bài 6 `q3`:** hình câu hỏi đổi từ `rocky` (mặt đất Sao Hoả) sang `same_as: explore_land`, `lesson: be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (đồi núi, làng quê), khớp brief và `alt` mới của biên tập viên. Đã xem đủ khung cắt: trang Học, 1:1, 5:2, 4:3, 4:5 đều thấy núi, đồi chè và cây.
- **Mục 2, bài 6 `q1`:** hình câu hỏi đổi từ Blue Marble (trùng ảnh lựa chọn `q1_earth`) sang `same_as: explore_far_suns`, `lesson: he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` (trời sao trên đồi tối). **Content-editor:** `image.brief` và `image.alt` của bài 6 q1 trong `.md` còn ghi `surface` và "Earth seen from space"; cần đổi theo, vd "Countless stars above dark hills" · "Vô số ngôi sao trên dãy đồi tối" (đúng `alt` của bài 3).
- Ghi chú: ở cả `q1` và `q3`, mọi lựa chọn đều có hình nên app Discoverer ẩn hình câu hỏi. Tôi vẫn đổi theo tester, vì chưa kiểm VoiceOver và màn "Nguồn hình" có còn dùng hình câu hỏi bị ẩn hay không (ios-dev xác nhận).
- **Còn mở:** `images fetch` bài 6 vẫn chỉ lỗi `q2_rings` (HTTP 429 ở upload.wikimedia.org, thử lại 3 lần). Mục khác của bài 6 OK. Phiên chính chạy lại trong lượt fetch toàn bộ.

## Sửa sau tester (lượt 1): designer bài 1–4

23/11, designer. Giữ mọi khoá; chỉ sửa mục chọn ảnh, `render.mjs`, `compose.mjs` và dòng `explore_size` trong mục Quy ước hình của `_topic.md`. Kệ bài 1 và bài 3 vẫn toàn ảnh chụp. Bài 5–8 không trỏ `same_as` tới các khoá đã đổi.

**C2: chữ, nhãn hiệu (chặn)**
- Bài 1 `tray_ball`: thay bằng [Slam ball with black rubber exterior](https://commons.wikimedia.org/wiki/File:Slam_ball_with_black_rubber_exterior.jpg) (Commons, CC0). Quả bóng cao su đen trơn có gân nổi trên cỏ, không chữ. `q2_sphere`, `vocab.sphere` tự theo.
- Bài 1 `tray_disc`: không tìm được ảnh đĩa bay trơn hợp lệ; mọi ảnh Commons, Flickr tìm được đều in chữ thương hiệu hoặc có người.
  - Thay bằng [Empty table setting plate fork knife](https://commons.wikimedia.org/wiki/File:Empty_table_setting_plate_fork_knife_(42585288225).jpg) (Commons, CC BY 2.0), cắt lấy cái đĩa sứ trắng trơn. Vẫn là món bẫy "tròn nhưng dẹt".
  - **Cần content-editor đổi nhãn** "Flying disc" · "Đĩa bay đồ chơi" thành "Plate" · "Cái đĩa", sửa `image.brief`, `alt` và lời nhắn `has_limited` nếu có nhắc đĩa bay.
- Bài 1 `w2_globe`: thay bằng quả địa cầu nổi bằng kim loại, không chữ ([Globe terrestre en relief pour aveugles](https://commons.wikimedia.org/wiki/File:Globe_terrestre_en_relief_pour_aveugles.jpg), Commons, public domain). Vẫn là hình ghép đệm khung 5:2 trên nền là chính ảnh đó làm nhoè.

**Nên sửa**
- Mục 4, bài 1 `explore_seems`: không có ảnh hợp lệ thấy cả cửa sổ tàu và cây nhoè vì chuyển động. Thay ảnh vệt màu bằng ảnh nhìn qua cửa kính tàu ra rừng thông và hồ tuyết, thấy vệt phản chiếu của kính ([From the train window](https://www.flickr.com/photos/194545230@N04/51988184629), Flickr, trang gốc ghi CC BY 2.0). Ảnh này khớp `alt` "cây ngoài cửa sổ tàu" hơn, nhưng là ảnh tĩnh.
  - **Đề xuất cho content-editor:** để ý "trông như đang chạy" nằm ở chữ của ô, hoặc đổi ô sang hình khác, vd ảnh cảnh từ tàu đang chạy nếu PM chấp nhận ảnh tĩnh.
- Mục 5, bài 3 `tray_stars_desert`: thay bằng [Dunes, Crestone Peaks and Stars on a Quarter Moon Night](https://commons.wikimedia.org/wiki/File:Dunes,_Crestone_Peaks_and_Stars_on_a_Quarter_Moon_Night_(16992313172).jpg) (Commons, CC BY 2.0). Trời đêm tối, sao rõ trên đồi cát, cắt gần vuông. `q3_desert` tự theo.
- Mục 6, bài 3 `explore_size`: vẽ lại theo kiểu cung như phiên chính quyết. Cung Mặt Trời rất lớn chiếm cả mép trái (cao hơn khung), một chấm Trái Đất nhỏ (bộ mảnh) trên nền vũ trụ bên phải; bỏ hàng một trăm chấm.
  - Khung cắt: mép cung ở x = 300 trên khung 1024, Trái Đất ở x = 720. Khung dọc của ô Học (cắt khoảng 10% mỗi bên) và thẻ Từ mới 4:3 (`huge`) đều còn cả cung lẫn chấm.
- Mục 7, bài 1 `tray_sticker`: không tìm được ảnh đinh ghim hợp lệ trên giấy hay nền trơn. Ảnh Commons, Flickr khác đều có hộp in chữ hoặc nhiều vật. Đã cắt sát quanh đinh ghim cũ, bỏ các vạch đen in trên thẻ; nền còn là mặt thẻ trắng.

**Lệnh:** đã chạy `images fetch` riêng cho `trai-dat-tu-quay-ngay-va-dem.json` và `mat-troi-la-ngoi-sao-gan-ta-nhat.json`. Bài 3: 0 lỗi, 0 lệch khung. Bài 1: 0 lệch khung, 21/22 ảnh. Còn 1 lỗi cũ: Commons trả HTTP 429 khi tải ảnh GOES của `reward.earth_from_space_card` (mục chọn ảnh đúng; phiên chính chạy lại toàn bộ là qua).

## Tester (lượt 2)

23/11, tester. Không sửa file nội dung hay ảnh. Script cũ chạy lại (`chk.py`, `ban.py`, `kind.py`) cộng hai script mới: `brief_vs_pick.py` (so brief "Dùng lại hình …" với ảnh mục chọn ảnh thật sự trỏ tới, giải hết `same_as` nhiều bước) và `leak.py` (hình câu hỏi trùng lựa chọn, `alt` hình câu hỏi chứa nhãn lựa chọn). Tờ xem nhanh lượt 2: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065-tester/sheetD.jpg` (17 ảnh mới, đổi), `sheetE.jpg` (`explore_size` + ba lựa chọn q4 + `w2_globe`), `z_goes2.jpg`, `z_globe3.jpg`, `z_r2.jpg`.

### Lỗi chặn (1 mới)

**C3 — Thẻ thưởng bài 1 có logo và chữ "CIRA" in trong ảnh (designer).**
- File: `content/images/discoverer/he-mat-troi/trai-dat-tu-quay-ngay-va-dem.json:362`, khoá `reward.earth_from_space_card`.
- `note` của mục ghi "**cắt bỏ logo CIRA ở góc dưới**", nhưng mục **không có trường `crop`**. `content/.images/index.json` cho ảnh này: `756×910`, `"changes": []` — tức không cắt gì.
- Tái hiện: mở ảnh đã xử lý (`content/.images/da71465724ad0f1b9fdf8dbcad75f71b4c5fc7f5549decb823b29d195003e539.jpg`), góc dưới phải có logo quả cầu + chữ **"CIRA"** và dòng chữ nhỏ **"Connecting Models and Observations"** (xem `…/sk065-tester/z_goes2.jpg`, khung dưới là góc phóng to).
- Mong đợi: "Mọi hình không có chữ, số, nhãn, logo, watermark". Thực tế: watermark + chữ trên **thẻ thưởng**, là hình bé xem to và giữ lại trong bộ sưu tập.
- Ảnh này **đã vào gói**: `content/.build/pack/assets/da71465724ad0f1b9fdf8dbcad75f71b4c5fc7f5549decb823b29d195003e539.jpg`, xuất hiện 2 lần trong `content/.build/pack/catalog/v1/manifest.json`. Lượt 1 chưa bắt được vì ảnh còn lỗi 429, chưa có trong cache.
- Đề xuất sửa: thêm `crop` cắt bỏ dải dưới có logo (ảnh gốc là đĩa Trái Đất giữa khung đen, cắt vuông quanh đĩa là đủ), rồi `images fetch` + `build` lại. Giấy phép đạt: đã mở trang Commons 23/11 — `LicenseShortName: Public domain`, `Artist: NOAA`, `Restrictions` rỗng.
- Phần khác của ảnh đạt: thấy châu Mỹ và Đại Tây Dương, **không thấy Đông Nam Á**; thấy rõ đường ranh ngày đêm, đúng `alt` và `fact` của thẻ.

### C1, C2 lượt 1: đã đóng

- **C1 đóng.** `nhat-thuc-va-nguyet-thuc.json` `q5.q5_half` nay là StephenGA, CC0, `flickr.com/photos/97839409@N00/52854958939`, crop 1,67:1. Mở lại trang Flickr 23/11 (lượt 1): "CC0 (Public Domain Dedication)". Chạy lại script so "Chép mục …" với mục gốc trên cả 8 bài: **0 chỗ lệch**.
- **C2 đóng** cả ba ảnh:
  - `tray.tray_ball` → *Slam ball with black rubber exterior* (Commons, **CC0**, JaredMcKenzie): bóng cao su đen có gân nổi trên cỏ, **không chữ, không logo, không nhãn dán**. `q2_sphere`, `vocab.sphere` theo cùng ảnh, nhãn và `alt` đã đổi.
  - `tray.tray_disc` → *Empty table setting plate fork knife* (Commons, **CC BY 2.0**, Stock Catalog), crop `{0.27, 0.02, 0.46, 0.96}` chỉ còn **cái đĩa sứ trắng trơn trên nền hồng**, không dao nĩa, không chữ. Nhãn đã đổi "Plate" · "Cái đĩa", brief và `alt` theo.
  - `w2.w2_globe` → *Globe terrestre en relief pour aveugles* (Commons, **Public domain**): quả địa cầu kim loại nổi, **không một chữ nào**, quay về phía Đại Tây Dương và châu Mỹ, không thấy Đông Nam Á. Hình ghép 1024×410 (5:2) đúng khung.

### 10 mục "nên sửa" lượt 1

| Mục | Trạng thái |
| --- | --- |
| 1. Bài 6 q3 `alt` lộ đáp án "Mars" | **Đóng.** Hình câu hỏi nay `same_as explore_land` (đồi núi, làng quê); `alt` "Hills, mountains and a village" · "Đồi, núi và làng quê". Script `leak.py`: **0 câu nào có `alt` hình câu hỏi chứa nhãn đáp án đúng** trên cả 8 bài |
| 2. Bài 6 q1 trùng ảnh câu hỏi và lựa chọn | **Đóng phần ảnh, chưa đóng phần chữ** — xem "Còn phải sửa" 1 |
| 3. Bài 6 q6 `hint` dạy tiêu chí sai | **Đóng.** `hint` nay "Think what else travels along Pluto's path." · "Em nghĩ xem còn những gì đi chung đường với Diêm Vương nhé."; ô `explore_pluto` ví dụ 4 đổi thành "many icy rocks share its path". Khớp đúng lý do NASA nêu ("because other objects might cross its orbit") |
| 4. Bài 1 `explore_seems` ảnh không khớp `alt` | **Đóng.** Ảnh mới *From the train window* (Flickr, **CC BY 2.0**, mở lại trang gốc 23/11): rừng thông và hồ đóng băng nhìn qua kính tàu, thấy vệt phản chiếu của kính. `alt` nay "Pine trees and a snowy lake seen from a train" — khớp ảnh. Góp ý còn lại ở mục "Góp ý" 1 |
| 5. Bài 3 `tray_stars_desert` đọc như ban ngày | **Đóng.** Ảnh mới *Dunes, Crestone Peaks and Stars on a Quarter Moon Night* (Commons, **CC BY 2.0**): trời đêm tối rõ, sao thấy được, cồn cát và dãy núi ở dưới. `q3_desert` theo |
| 6. Bài 3 `explore_size` hàng chấm thành đường kẻ | **Đóng.** Vẽ lại kiểu cung: cung Mặt Trời rất lớn chiếm mép trái, một chấm Trái Đất nhỏ bên phải; bỏ hàng một trăm chấm. SVG: 0 `stroke`, 0 gradient, 0 `<text>`, 0 mũi tên. `alt` nay "A huge Sun at the edge, and a tiny Earth"; `hint` câu q4 đổi theo; `feedback` của `q4_same` đổi để không lặp `hint`. Phát sinh một việc nhỏ ở "Còn phải sửa" 2 |
| 7. Bài 1 `tray_sticker` nền rối | **Đóng.** Cùng ảnh, crop `{0.31, 0.2, 0.3, 0.3}` chỉ còn đầu đinh đỏ và mũi kim trên mặt thẻ trắng trơn, không còn vạch in. Ảnh sau xử lý 384×256 — nhỏ nhưng đủ cho ô kệ 101 pt |
| 8. Bài 1 `tray_toy_house` nhãn "tí hon" | **Đóng.** "Toy house" · "Ngôi nhà đồ chơi"; brief, `alt` theo ảnh |
| 9. `_topic.md` `fact` của `our_star_card` lệch bài 3 | **Đóng.** `_topic.md:394` nay là "Sunlight takes about eight minutes to reach Earth." · "Ánh sáng Mặt Trời đi khoảng tám phút mới tới Trái Đất.", đúng chữ bài 3 |
| 10. Bài 2 q5 thiếu `[CẦN KIỂM]` | **Đóng.** Dòng `>` mới ghi rõ 365 vòng theo Mặt Trời và 366 vòng theo các vì sao, kèm lý do giữ câu. Giữ câu là lựa chọn hợp lý: câu có "about" · "khoảng" và bám đúng định nghĩa "một vòng là một ngày và một đêm" của bài 1 |

### Còn phải sửa (3)

1. **Bài 6 q1: `image.brief` và `image.alt` chưa đổi theo ảnh mới (content-editor).** `content/discoverer/he-mat-troi/06-cac-hanh-tinh-khong-lo.md:418–420` còn ghi:
   ```
   image.brief: Dùng lại hình `surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`…
   image.alt.en: Earth seen from space
   image.alt.vi: Trái Đất nhìn từ vũ trụ
   ```
   trong khi mục chọn ảnh đã là `same_as: explore_far_suns` (trời sao trên đồi tối). Designer đã ghi việc này ở "Sửa sau tester (lượt 1) — designer bài 5–8" nhưng chưa ai làm. Hai hệ quả: VoiceOver đọc "Earth seen from space" cho một ảnh trời sao; và `alt` vẫn gọi tên "Earth", là **một lựa chọn sai** của chính câu đó. Script `brief_vs_pick.py` chạy trên cả 8 bài: **đây là chỗ duy nhất brief và ảnh thật sự khác nhau** (4 chỗ còn lại chỉ là bản cắt khác hoặc khung ghép của cùng một ảnh). Đề xuất đúng như designer gợi ý: `alt` "Countless stars above dark hills" · "Vô số ngôi sao trên dãy đồi tối"; brief đổi thành "Dùng lại hình `explore_far_suns` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`".
2. **Bài 3 q4: đáp án đúng `q4_huge_sun` nay gần như là hình ô Học (designer).** `content/images/discoverer/he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat.json:203`. Sau khi `explore_size` đổi sang kiểu cung, hai hình cùng một bố cục (cung lớn ở mép trái + một chấm Trái Đất), chỉ khác khung 1:1 và 5:2 — xem `…/sk065-tester/sheetE.jpg`. Hai lựa chọn sai (`q4_same`, `q4_big_earth`) trông khác hẳn, nên bé nhận ra hình quen là chọn đúng mà không phải so cỡ. Chính content-editor đã ghi đề nghị này ở `03-…md:526` và chưa được làm. Đề xuất: đổi bố cục `q4_huge_sun` (Mặt Trời là đĩa trọn ở một bên, Trái Đất ở phía kia, cỡ khác `explore_size`), hoặc đổi `explore_size` sang góc nhìn khác.
3. **Bài 1: dòng `>` của câu q2 mâu thuẫn với nhãn món kệ mới (content-editor).** `01-trai-dat-tu-quay-ngay-va-dem.md:467` vẫn viết: "Không dùng thẻ **"plate" (cái đĩa)**: *Bề mặt Trái Đất* bài 5 dạy "plate" nghĩa là mảng vỏ Trái Đất." Cùng bài, món kệ `tray_disc` nay có nhãn **"Plate" · "Cái đĩa"** (dòng 329–330). Dòng `>` của `tray_disc` (dòng 335) có giải thích, nhưng dòng 467 thì chưa sửa nên tài liệu tự chống nhau. Đề xuất: hoặc sửa dòng 467, hoặc — gọn hơn — đổi nhãn EN món kệ thành **"Dish"** · "Cái đĩa" để không đụng nghĩa "plate" = mảng vỏ Trái Đất mà bé đã học ở Discoverer #1 bài 5; tiếng Việt không đổi.

### Góp ý (không chặn)

1. **`explore_seems` vẫn là ảnh tĩnh.** Ảnh mới khớp `alt` và đọc được là cảnh nhìn từ trên tàu, nhưng không cho thấy "hàng cây như đang chạy"; dấu hiệu "ở trên tàu" chỉ là mấy vệt phản chiếu mờ trên kính, bé 7–9 có thể không nhận ra. Ý "như đang chạy" nay hoàn toàn nằm ở chữ ví dụ hai, ba. Chấp nhận được (designer đã ghi là tìm không ra ảnh hợp lệ có cả khung cửa và cảnh nhoè). Nếu muốn chắc hơn: cắt rộng ra để lấy một phần khung cửa sổ, nếu ảnh gốc có.
2. **`w2_globe` là quả địa cầu kim loại xám.** Hết chữ, đúng luật, nhưng không còn màu xanh biển, xanh lá nên ít giống "mô hình Trái Đất" với bé nhỏ tuổi. Câu w2 vẫn làm việc được vì hai lựa chọn kia là máy bay và cái hộp. Nếu tìm được quả địa cầu màu không in chữ thì tốt hơn.
3. **`tray_sticker` 384×256.** Nhỏ nhất trong các ảnh của bài; ở ô kệ 101 pt trên máy @3x (303 px) là vừa đủ, ở iPad có thể hơi mềm. Nếu `images fetch` lấy được bản gốc rộng hơn trước khi cắt thì nên làm.
4. **Bài 6 q5 (`picture_bar_chart`)** vẫn dùng ảnh Trái Đất làm hình câu hỏi, và "Earth" là một lựa chọn **sai**. Đây là chủ ý (Trái Đất là đơn vị đo của biểu đồ, dòng `>` đã ghi) và là bẫy hợp lý, nên **giữ**; chỉ ghi lại để lượt sau không bắt nhầm.
5. **`tray_disc` → "Plate" trong nhóm `limit` "Không hợp mô hình".** Lời nhắn `has_limited` "That one is flat, has corners, or gives no light." vẫn đúng cho cái đĩa (dẹt). Đạt.

### Ghi nhận (chạy lại lượt 2)

- `node tools/content-cli/src/cli.ts validate content` → **0 lỗi**, 127 cảnh báo (đều là `[CẦN KIỂM]`); dòng tổng vẫn **109 bài có `lesson_id`**.
- Luật soạn Discoverer: **0 lỗi** trên 8 bài (quiz 6 câu, DOK 2·3·1, câu 1 DOK 1, ≥ 3 format, đúng 1 misconception, Khởi động 2–3 câu không DOK 3, đủ `hint`/`explanation_*`/`feedback`, mọi câu EN ≤ 10 từ).
- Chữ cấm: **0 dòng**. Key misconception và key `_card`: không trùng.
- **Một kiểu hình mỗi câu, mỗi kệ: vẫn đạt** sau lượt thay ảnh (kệ bài 1 và bài 3 vẫn toàn ảnh chụp; câu w2 bài 7 và q4 bài 8 vẫn toàn giấy cắt).
- **Hình câu hỏi trùng ảnh lựa chọn: 0 chỗ** trên cả 8 bài (lượt 1 có 1).
- **`alt` hình câu hỏi chứa nhãn đáp án đúng: 0 chỗ** (lượt 1 có 1).
- **brief so với ảnh thật: 1 chỗ lệch** (bài 6 q1, mục "Còn phải sửa" 1); 4 chỗ khác chỉ là bản cắt riêng hay khung ghép của cùng một ảnh, đúng cách designer đã ghi.
- Giấy phép: **89 mục có giấy phép** (tính cả phần của hình ghép) — Public domain 33 · CC0 1.0 23 · CC BY 2.0 20 · CC BY 4.0 11 · CC BY 3.0 2. **0 BY-SA, 0 NC, 0 ND, 0 rawpixel, 0 Pinterest, 0 ảnh AI.** (Chữ "rawpixel" chỉ còn trong `note` ghi lại việc đã thay.)
- Mở lại trang gốc trong lượt 2: **9 file Commons** (`Slam_ball_with_black_rubber_exterior` CC0 · `Empty_table_setting_plate_fork_knife` CC BY 2.0 · `Globe_terrestre_en_relief_pour_aveugles` PD · `Dunes, Crestone Peaks and Stars…` CC BY 2.0 · `Magda_Mautner_von_Markhof,_Puppenhaus2` CC BY 4.0 · `Blue_Tone_(Unsplash)` CC0 · `Desert_Skies_(Unsplash)` CC0 · `The_starry_night_sky…Cedar_Breaks` PD/NPS · `Red_pushpin_on_stack_of_dimensional_cards` CC0) cộng `The_Winter_Solstice…GOES-19` PD/NOAA, `Earth & Moon by Galileo` PD/NASA-JPL, `Solar_Prominence_STEREO_Behind` PD, `Mercury_in_true_color` PD, `Barringer_Crater_aerial_photo_by_USGS` PD; và **1 trang Flickr** (`194545230@N04/51988184629` → CC BY 2.0). Cộng cả hai lượt: **26 trang Commons + 11 trang Flickr** đã mở lại tận nguồn, không trang nào bị vượt bước kiểm bot.
- **Hai ảnh lượt 1 chưa kiểm được, nay đã có trong cache:**
  - `cac-hanh-tinh-khong-lo.json` `q2.q2_rings` (PIA20506, NASA/JPL-Caltech/SSI, PD): 1020×1020, vành đai Sao Thổ cận cảnh, đen trắng, **không chữ, không nhãn**. Đạt. Ảnh đen trắng đứng cùng kệ với `explore_saturn` màu nhưng ở câu q2 nó là thẻ ngân hàng từ, không cùng ô với ảnh màu nào — đạt luật một kiểu hình.
  - `trai-dat-tu-quay-ngay-va-dem.json` `reward.earth_from_space_card`: **không đạt** → C3.
- `design/illustrations/he-mat-troi/svg/` sau lượt vẽ lại: 0 `stroke`, 0 gradient, 0 `<text>`, 0 mũi tên (kiểm riêng `explore_size.svg` và cả thư mục).

### Tóm tắt lượt 2

**1 lỗi chặn mới (C3, logo CIRA trên thẻ thưởng bài 1) · 3 mục còn phải sửa · 5 góp ý.** C1 và C2 của lượt 1 đã đóng; 9/10 mục "nên sửa" đã đóng, mục 2 mới đóng phần ảnh. Chưa kiểm: phần chạy thử simulator (phiên chính lo); 5 dòng `[CẦN KIỂM]` số liệu ngoài lượt tra nguồn; hai trang StockSnap vẫn chặn bot (HTTP 403).

## Sửa sau tester (lượt 2): designer bài 1–4

23/11, designer.

1. **C3, bài 1 `reward.earth_from_space_card`:** thêm `crop` {left 0,03 · top 0,11 · width 0,94 · height 0,785}, cắt gần vuông quanh đĩa Trái Đất, bỏ dải đáy có logo và chữ CIRA. Đã sửa `note` cho khớp.
   - Ảnh sau xử lý 711×714, vừa khung thẻ thưởng 1:1.
   - Đã xem lại: không còn chữ, logo hay khung giờ nào.
   - `images fetch` cho `trai-dat-tu-quay-ngay-va-dem.json`: 0 lỗi. Ảnh GOES lần này tải được, nên lỗi 429 ghi ở các mục trước đã hết.
2. **Bài 3 `q4_huge_sun`** (lựa chọn đúng): vẽ lại với bố cục khác `explore_size`.
   - Cung Mặt Trời khổng lồ nhô lên từ mép dưới, chiếm cả bề ngang thẻ, có vòng tia; chấm Trái Đất bé xíu ở khoảng trời phía trên, gần giữa.
   - Vẫn đọc là "Mặt Trời khổng lồ, Trái Đất bé xíu".
   - Đã kiểm khung 5:2 (thẻ) và khung cắt vuông giữa thẻ: còn cả cung lẫn chấm.
   - Hai lựa chọn sai giữ nguyên.
   - `images fetch` cho `mat-troi-la-ngoi-sao-gan-ta-nhat.json`: 0 lỗi, 0 lệch khung.
   - File: `content/images/own/he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat.q4.q4_huge_sun.jpg`, script `design/illustrations/he-mat-troi/render.mjs` (hàm `q4Option`).

## Ghi chú ios-dev (mục I, 23/11)

**Số mới lấy từ đâu.** Đọc thẳng gói đã build `content/.build/pack` (manifest + `pack.json` từng chủ đề, bỏ chủ đề và bài `archived`/`sensitive` như `ContentPack` làm) và `content/syllabus.json`; không tính tay. Gói 23/11: Explorer 64 bài, Discoverer 45 bài chơi được (#1–#6: 37, #7 *Hệ Mặt Trời*: 8), 109 khay (`build_tray`), 44 câu `fill_blank_bank` ở Discoverer (#7 thêm 9). Syllabus: Discoverer 97 bài, 45 `lesson_id`; #7 `new-solar-system` có `topic_id` `6fb68f11-…` và 8 `lesson_id`.

**File đã sửa (chỉ `apps/ios/`)**
- `ScienceKids/Resources/Localizable.xcstrings`: khoá `collectible.set.solar_system` (EN "Solar System cards", VI "Thẻ hệ Mặt Trời").
- `ScienceKidsTests/InfoPlistTests.swift`: `collectibleSetNames` thêm `solar_system` (khoá và tên EN, VI).
- `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift`: 101 → 109 khay; thêm kiểm `he-mat-troi` có 8 khay (8 bài chơi được).
- `Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift`: 70 → 88 kho từ (44 `fill_blank_bank` × EN, VI); mọi từ của #7 vừa cột trên ba máy và Slide Over.
- `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift`: thêm kiểm #7 (`new-solar-system`, `topic_id`, 8 bài đủ `lesson_id`, tên EN bài 7 "Comets, meteorites and shooting stars"); #1–#7 có 45 `lesson_id`.
- `ScienceKidsTests/OnboardingTests.swift` (`packLessonsTakeTheirSlots`): #1–#7 `[5, 5, 4, 4, 5, 14, 8]`, 45 bài chơi được; #7 là `he-mat-troi`, 8 bài có nội dung.
- `ScienceKidsUITests/SK047FlowUITests.swift` (`testSK062RunThrough`): "Sắp có" từ #8; #1–#7 mọi bài chơi được, 37 → 45.
- `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (`designerTableOnThePack`): thêm 8 dòng của #7. Trước khi thêm, tôi chạy bộ ghép `KeyPointPictures` của app (chép nguyên hàm ra script trên Mac) trên mọi bài của gói: 61 bài lệch 1-2-3, khớp đúng 61 dòng của bảng sau khi thêm; các dòng cũ (kể cả #6 bài 14 sau F2) không đổi.

**Ghép ý chính với ô Học của #7 (màn Tổng kết)**: bài 1, 3, 4, 8 `[2, 3, 4]`; bài 2 `[2, 3, 5]`; bài 6 `[1, 4, 3]` — đúng. Bài 5 `[1, 2, 4]`: ý 2 ("bốn hành tinh gần Mặt Trời nhất là hành tinh đá") lấy ô "Mercury" (hành tinh gần nhất, cũng là hành tinh đá) — yếu nhưng không sai.
- **Đề xuất cho content-editor, bài 7 `sao-choi-thien-thach-va-sao-bang`:** ý chính 1 "Icy, dusty comets grow long tails near the Sun." chỉ chung một từ với ô `explore_comet` ("A comet is a ball of ice and dust."; `icy` ≠ `ice`, `dusty` ≠ `dust`), nên Tổng kết hiện ảnh ô 1 "Night sky" (trời sao trên đồi) cạnh ý về sao chổi, không phải ảnh sao chổi. Sửa một trong hai câu EN để chung ≥ 2 từ (sau khi bỏ từ ngắn, từ dừng), ví dụ câu ô: "A comet is a ball of ice and dust. Near the Sun, it grows a long tail." (chung `comet`, `grow`, `long`, `tail`, `near`, `sun`), hoặc ý chính dùng "ice and dust". Cần `tts` lại câu đổi. Sửa xong thì dòng bảng đổi `[1, 3, 4]` → `[2, 3, 4]` (ios-dev sửa test). Hiện bảng ghi `[1, 3, 4]` kèm chú thích "chưa đúng" để test xanh theo gói hiện tại.

**App có cần sửa gì khác cho #7 không:** không.
- Tab Thẻ: bộ thẻ gom theo `collectible.set` của gói; 8 thẻ #7 đều `set: solar_system`, tên bộ lấy khoá mới (thiếu khoá thì app hiện tên chung "Thẻ", không crash).
- Ảnh: app vẽ mọi `Image.asset` có trong gói theo sha256, không có danh sách theo chủ đề; màn "Nguồn hình" liệt kê **mọi** asset ảnh của manifest, nên ảnh của hình câu hỏi bị ẩn vẫn được ghi công.
- Trả lời designer (mục "Sửa sau tester lượt 1, bài 5–8"): ở Discoverer, khi mọi lựa chọn có hình, hình câu hỏi **không được vẽ** (`DiscovererQuestionStep.questionPictureHeight` trả `nil`), nên VoiceOver không đọc `alt` của nó; màn "Nguồn hình" vẫn ghi công ảnh đó (đọc từ manifest).
- Bản đồ: chặng theo số chủ đề (SK-064: 5 · 5 · 4), #7 nằm ở chặng 2; icon `Topic-new-solar-system` đã có từ SK-062 (`everySyllabusTopicHasItsIcon` xanh).
- Ghi nhận ngoài phạm vi: bộ `living_things` (Explorer #2) vẫn chưa có khoá, hiện "Thẻ" (đã nêu ở SK-046, SK-051).

**Kết quả test (iPhone 16, `3E0435D8-…`, mỗi lệnh chạy một lần; không đụng iPhone 16 Pro, không mở máy khác)**
- `./bootstrap.sh` rồi `xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -skip-testing:ScienceKidsUITests`: **TEST SUCCEEDED**. Tổng 445, pass 445, fail 0, skip 0 (ScienceKidsTests và 8 target SKKit: 97 · 61 · 28 · 19 · 55 · 125 · 20 · 22 · 18). Các test đã sửa đều chạy (gói có trên máy), không bị tắt.
- `TEST_RUNNER_SK_SHOT_DIR=<scratchpad> xcodebuild test … -only-testing:ScienceKidsUITests/SK047FlowUITests/testSK062RunThrough`: **TEST SUCCEEDED**, 1 test, 0 fail, 261 s. Log: "stop 7 new-solar-system: Hệ Mặt Trời. Mức 4, đã xong 0 trên 8 bài"; #8–#14 "Sắp có"; 3 cột mốc chặng (5 · 5 · 4); #6 bài 14 tới Thưởng "Đúng 6 trên 6 câu".
- Không fail nên không chạy lại test nào. UI test khác: **chưa chạy**. Simulator đã tắt sau lượt chạy.
- Chưa kiểm: máy khác (iPhone 16e, Pro Max, iPad) — chỉ qua unit test `WordFitLayoutTests` (ba máy và Slide Over); chơi trọn một bài #7 tới Thưởng và xem tab Thẻ để phiên chính chạy thử (mục H.7).

## Sửa sau chạy thử iPhone 16: hình ghép ô Học (designer bài 1–4)

23/11, designer. Lỗi: khung ảnh màn Học là khung dọc (0,8–0,89:1), cắt hai bên hình ghép vuông.

- **Bài 4 `explore_phases`:** ghép lại thành hai ô trên, một ô dưới: lưỡi liềm, bán nguyệt ở hàng trên, trăng tròn ở giữa hàng dưới (vẫn đọc theo thứ tự lưỡi liềm, nửa, tròn).
  - Ô 340 px (trước 300), mọi ô nằm trong vùng x, y 157–867 của khung 1024.
  - Đã kiểm khung cắt dọc 0,8 và 0,89 của ô Học, và khung 4:3 của thẻ Từ mới `vocab.phase` (`same_as` hình này): không còn ô nào bị cắt.
- **Bài 2 `explore_opposite`** (cùng kiểu lỗi, soát thêm): hai ảnh thu vào x 112–912 (mỗi ảnh 384×640, trước 452×700); đã kiểm khung dọc 0,8 và 0,89.
- `images fetch`: chạy riêng `mat-trang-trang-tron-trang-khuyet.json`, 0 lỗi. Chạy thêm `trai-dat-quay-quanh-mat-troi-mot-nam.json` vì file hình ghép bài 2 đổi (không chạy thì build báo "file sửa sau lần fetch"), 0 lỗi. Không có dòng lệch khung.
- **Soát các hình ghép khác của #7:**
  - bài 1–4: `q1_moon`, `q1_planet`, `w2_globe` không dùng ở ô Học. `q1_moon` có trăng giữa khung với lề đen rộng, nên khung dọc vẫn còn trọn trăng.
  - bài 5–8 chỉ có một hình ghép ở ô Học: bài 6 `explore_no_ground` (1024×860, hai hành tinh cạnh nhau). Cắt thử khung dọc 0,8 thì mất mép ngoài của cả Sao Thiên Vương lẫn Sao Hải Vương. **Đề xuất designer bài 5–8 thu hai hành tinh vào giữa** (vùng an toàn khoảng 80% bề ngang ở giữa).
- **Bài 4 q4 `order_sequence`, thẻ trăng tròn `q4_full`:** trước trỏ `same_as` tới hình ghép `q1_moon` 1,6:1, nên trong kho thẻ dọc khoảng 0,72:1 chỉ hiện thành dải đen nhỏ. Nay là mục riêng: cùng ảnh trăng tròn CC0, cắt dọc quanh đĩa trăng trên nền đen (738×1024, trăng chiếm khoảng 80% bề ngang). Lấp kín thẻ dọc; cắt vuông vẫn còn trọn trăng. `q1_moon` gốc không đổi.
- **Soát các câu `order_sequence` khác của bài 1–4:**
  - bài 1 q4: bốn khung giấy cắt vuông;
  - bài 3 q5: thẻ `q5_moon` cũng trỏ tới `q1_moon`, nay trỏ `same_as` sang `q4_full` của bài 4. `q5_earth`, `q5_sun`, `q5_mountain` là ảnh vuông hoặc gần vuông;
  - bài 4 q4: `q4_gibbous`, `q4_half` là ảnh vuông; `q4_crescent` (1,29:1) cắt dọc vẫn còn trăng.
  - Không còn thẻ xếp nào trỏ tới hình ghép ngang.
- `images fetch` cho bài 4 và bài 3: 0 lỗi, 0 lệch khung.

## Phiên chính: kiểm và chạy thử (mục H, 23/11)

- `validate content`: 0 lỗi, 109 bài có `lesson_id`. `content/syllabus.json`:
  - tên EN bài 7 là "Comets, meteorites and shooting stars";
  - `level: 4`;
  - đã gắn `topic_id` và 8 `lesson_id`.
- TTS EN và VI cho 8 bài và ý chính 2 của #6 bài 14. Sau mỗi lượt sửa chữ, đã chạy lại bài 1, 3, 4, 6, 7; clip cũ lấy từ cache.
- `images fetch` toàn bộ: 1.424 ảnh, 0 lỗi.
  - Hai ảnh Commons từng bị HTTP 429 (`q2_rings`, `earth_from_space_card`) đã tải được sau khi chạy lại.
- `build` và `check-pack`: OK, 2.108 ảnh, 0 lỗi.
- `LessonPlayerTests` chạy một lần trên iPhone 16 (sau khi sửa dòng bảng bài 7 thành `[2, 3, 4]`): 125/125 xanh.
- **Chạy thử một lần trên iPhone 16:**
  - Bản đồ: #7 *Hệ Mặt Trời* ở chặng 2, hiện "Level 4 · 0/8 lessons"; #8 trở đi vẫn "Sắp có".
  - Bài 4 *Mặt Trăng: trăng tròn, trăng khuyết* chơi trọn: Khởi động 3 câu, Học 6 ô (có sơ đồ tám vị trí), Chơi (xếp trăng vào ba nhóm), Quiz 6/6, Tổng kết, Thưởng (2 sao, +90, thẻ "Full Moon").
  - Tab Thẻ có bộ "Solar System Cards · Hệ Mặt Trời", 1/8.
  - Ảnh chụp ở thư mục scratchpad của phiên, không nằm trong repo: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk065-shots/` (01–10).
- **Lỗi thấy khi chạy thử, đã giao designer:**
  1. Ô Học "Lit half" (`explore_phases`): khung dọc cắt hai bên hình ghép. Đã ghép lại.
  2. Câu xếp q4: thẻ trăng tròn trỏ tới hình ghép ngang nên hiện nhỏ trong thẻ dọc. Đã tách thành mục riêng `q4_full`.
  3. Bài 6 `explore_no_ground`: cùng kiểu lỗi khung dọc. Đã giao designer bài 5–8.
  4. Bài 4 q6: trăng lưỡi liềm sát mép trên. Đã giao designer bài 1–4.
- Chưa kiểm: iPad, iPhone SE, VoiceOver. Bài 1–3 và 5–8 chưa chơi trên máy, chỉ kiểm qua gói và test.
- **Bài 4 q6, hình câu hỏi** (trước `same_as` `explore_shapes`): trăng lưỡi liềm chạm mép trên khung câu hỏi. Nay là mục riêng, cùng ảnh, cắt ngang khoảng 1,78:1 (614×346); trăng nằm trọn, có lề trên. `explore_shapes` gốc không đổi. `images fetch` cho bài 4: 0 lỗi, 0 lệch khung.
- **Sau chạy thử iPhone 16 (khung trang Học dọc 0,8–0,89:1), bài 6 `explore_no_ground`:** ghép lại hình Sao Thiên Vương cạnh Sao Hải Vương. Hai quả cầu nhỏ hơn, cùng cỡ, thu vào giữa: mép quả cầu nằm trong khoảng x 186–838 của khung 1024×860, trong vùng an toàn x 157–867. Đã xem ở khung 0,8, 0,89, 1:1 và 4:3: cả hai quả cầu đều còn trọn. Hình chỉ dùng ở ô Học này. `images fetch` bài 6: 0 lỗi, 0 lệch khung; `q2_rings` lần này cũng đã tải được, nên bài 6 hết chỗ còn mở.

## Nghiệm thu PM (23/11)

**Kết quả: 30/31 tiêu chí đạt. Trạng thái `review`, chờ Duy review và commit.** Tiêu chí chưa tick: phần "mở #5 bài 2 trên máy" của tiêu chí chạy thử (phiên chính). Tiêu chí này không chặn `review`.

### 1. Kết quả cuối, chạy sau mọi lượt sửa (phiên chính)

- `validate content`: 0 lỗi; 109 bài có `lesson_id` (101 + 8).
- `images fetch`: 0 lỗi; không ảnh lệch khung nào ở #7.
- `build` OK; `check-pack` OK, 2.110 ảnh, 0 lỗi.
- ios-dev: unit 445/445; `SK047FlowUITests/testSK062RunThrough` xanh. Sau khi phiên chính sửa dòng bảng bài 7 trong `QuizWaveOneTests` (`[1, 3, 4]` → `[2, 3, 4]`): `LessonPlayerTests` 125/125.
- Chạy thử iPhone 16:
  - bài 4 chơi trọn tới Thưởng;
  - tab Thẻ có bộ "Solar System Cards · Hệ Mặt Trời", 1/8;
  - 4 lỗi khung ảnh thấy khi chạy đã sửa: `explore_phases`, `q4_full`, `explore_no_ground` bài 6, hình câu hỏi q6 bài 4.
- `content/syllabus.json`: diff so với `2a13db4` chỉ nằm trong khối `new-solar-system`.

### 2. Các sửa sau tester lượt 2: tester chưa chạy lượt 3

| Mục | Sửa | Bằng chứng trong repo | PM đánh giá |
| --- | --- | --- | --- |
| C3, logo CIRA trên `earth_from_space_card` | Thêm `crop` cắt bỏ dải đáy | `trai-dat-tu-quay-ngay-va-dem.json` có `crop` và `note` mới. Ảnh đã xử lý `content/.images/cb6b2ab5….jpg` 711×714; PM mở ảnh: chỉ còn đĩa Trái Đất trên nền đen, không chữ, không logo, quay về châu Mỹ. `manifest.json` của gói trỏ ảnh mới, không còn sha cũ | Đã kiểm, đạt |
| Bài 6 q1, brief và `alt` | Theo ảnh trời sao | `06-cac-hanh-tinh-khong-lo.md:418–419` ghi "Dùng lại hình `explore_far_suns`…" và "Countless stars above dark hills"; dòng `>` 428 | Rủi ro thấp: chỉ đổi chữ `alt`. Hình câu hỏi bị ẩn ở Discoverer khi mọi lựa chọn có hình |
| Bài 3 `q4_huge_sun` | Vẽ bố cục khác `explore_size` | `content/images/own/he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat.q4.q4_huge_sun.jpg`. PM xem ảnh: cung Mặt Trời nhô từ mép dưới, chấm Trái Đất ở trên; không chữ, không mũi tên | Rủi ro thấp |
| Bài 1 nhãn "Dish" | "Plate" → "Dish", VI giữ "Cái đĩa" | `01-trai-dat-tu-quay-ngay-va-dem.md:329`; dòng `>` 335 và 467 nay khớp nhau | Rủi ro thấp |
| Bài 7 ý chính 1 | "A comet of ice and dust grows a long tail." · "Sao chổi bằng băng và bụi mọc ra một cái đuôi dài." Phiên chính chỉnh từ câu của content-editor | `07-sao-choi-thien-thach-va-sao-bang.md:26–27`, dòng `>` 32. Câu có 10 từ EN, không phải 9 (PM đếm lại), vẫn trong luật. Câu chung "comet", "ice", "dust" với câu ô Sao chổi. Vế "gần Mặt Trời" vẫn có ở ô Học (`examples.2`) và ví dụ từ `tail`. Dòng bảng test đã đổi thành `[2, 3, 4]` | Rủi ro thấp |

PM nhận không chạy tester lượt 3, vì ba lý do:
- Cả năm sửa đều nhỏ, mỗi sửa có bằng chứng file. C3 là lỗi chặn duy nhất, và PM đã tự mở ảnh kết quả.
- `validate`, `images fetch`, `build`, `check-pack` và test đều chạy sau mọi sửa, đều sạch. `build` dừng nếu thiếu clip, nên clip `tts` của chữ mới đã có.
- Không sửa nào đụng số câu, DOK, format hay đáp án.

Phần chưa qua script của tester: chữ mới chưa chạy `chk.py` và `ban.py`. PM đã đếm từ và đọc chữ cấm bằng tay. Nếu muốn chắc thì cho tester chạy lại hai script này cùng lượt rà #8.

### 3. Việc dọn nhỏ, không chặn (content-editor, gộp vào lượt sau)

- `he-mat-troi/_topic.md` mục "Còn mở":
  - câu 1 (`level: 4`), câu 3 (`explore_size` đã đổi sang kiểu cung) và câu 4 (gom bảng bài 5–8) đã xong nhưng vẫn ghi như chưa làm;
  - dòng 151 vẫn ghi "phiên chính gom vào bảng này".
- `_topic.md:297`, bảng Hình dùng chung: `q1_moon` vẫn tả "Trăng tròn rõ nét trên nền đen", trong khi hình nay là hình ghép đệm nền đen 1,6:1.
- `tray_lantern` ở bài 3 và bài 4 có nhãn số nhiều "Glowing paper lanterns", nhưng ảnh chỉ có một đèn (tester lượt 1). Đề xuất "Glowing paper lantern" · "Đèn lồng giấy đang sáng", chạy lại `tts`.
- F1 `q1_tall`: `alt` "A very tall storm cloud" không khớp khung 5:2 (khung này đã bỏ đỉnh tháp mây). Góp ý của tester lượt 1.
- Ghi công `Mars_23_aug_2003_hubble` trong app phải chép đủ "NASA, ESA, and The Hubble Heritage Team" (tester lượt 1). PM chưa kiểm màn Nguồn hình.

### 4. Quyết định PM (chế độ auto, 23/11) cho các chỗ agent ghi "PM xem"

1. **Ba mốc Khởi động tính theo cả chủ đề, không theo từng bài.** Bài ôn cuối chủ đề được chỉ ôn trong chủ đề. Lý do: trước #7, cả Discoverer chỉ có 1 bài đủ ba mốc trong một bài; #7 có 3 bài. Từ ticket #8, tiêu chí ghi "cả chủ đề đủ ba mốc".
2. **Màn Học 32–39 từ EN, quá mức 30: nhận**, như #5 bài 2. Mỗi ô vẫn chỉ một câu ≤ 10 từ; bài 3 và bài 8 có thêm ô "Cùng người lớn" bắt buộc.
3. **`total_eclipse_card` giữ `rarity: rare`**: thẻ bài cuối là đích để bé chơi hết chủ đề.
4. **Bài 6 q5 có số trong cột biểu đồ: nhận** (đọc biểu đồ là kỹ năng); dòng `[CẦN KIỂM]` giữ.
5. **Bài 7 q4 dùng ảnh tiểu hành tinh Bennu cho bước "đá ngoài vũ trụ": nhận** ở mức biết; dòng `[CẦN KIỂM]` giữ.
6. **Bài 5 `tray_moon`**: giữ lời nhắn "That is not a rocky planet.".
7. **Ảnh lệch brief: nhận theo ý kiến tester**; danh sách ở "Còn mở cho Duy" câu 4.
8. **`w2_globe`**: ảnh mới không còn chữ nên không cần ngoại lệ "quả địa cầu có chữ"; `TEMPLATE.md` không đổi.

### 5. Còn mở cho Duy

1. **`[CẦN KIỂM]` (chặn phát hành, không chặn commit).** #7 có 100 chỗ (grep 23/11). Tester đã đối chiếu NASA Science phần lớn số liệu; hai chỗ "nên chỉnh" chỉ nằm ở dòng `>`: Sao Kim 467 °C, Olympus Mons. Các mục chưa đối chiếu:
   - thiên thạch Hoba;
   - Meteor Crater (cỡ, tuổi);
   - sao chổi Halley khoảng 76 năm;
   - kính xem nhật thực ISO 12312-2;
   - Trái Đất gần Mặt Trời nhất đầu tháng Một, khoảng cách đổi khoảng 3 %;
   - cách dùng chữ "thiên thạch" (bài chọn nghĩa hẹp: đá đã rơi tới mặt đất);
   - nguồn nghiên cứu cho các quan niệm sai bài 1–4.
2. **Nghe clip VI (chặn phát hành)**, nhất là tên riêng mới:
   - tên hành tinh: Sao Thuỷ, Sao Kim, Sao Hoả, Sao Mộc, Sao Thổ, Sao Thiên Vương, Sao Hải Vương;
   - Diêm Vương, Na-mi-bi-a;
   - "bán nguyệt", "nhật thực", "nguyệt thực";
   - Sao Mai, Sao Hôm;
   - ý chính 2 của #6 bài 14, ý chính 1 mới của bài 7, nhãn "Cái đĩa".
3. **Nét giấy cắt PM đã chốt theo chế độ auto.** Duy muốn đổi thì nói trước khi vẽ #8.
   - Hình vẽ mới từ #7 là giấy cắt style E. #7 có 31 hình. Hình nét cũ của #1–#6 giữ (Quyết định 1).
   - Không mũi tên; chuyển động thể hiện bằng dải quỹ đạo, vị trí mờ dần, chuỗi khung (Quyết định 2).
   - Trái Đất được vẽ trong sơ đồ, với mảng đất không giống châu lục thật (Quyết định 3).
   - Dấu "chỗ em đứng" là ngôi nhà nhỏ, không phải chấm.
   - `explore_size` bài 3 vẽ kiểu cung Mặt Trời ở mép, bỏ hàng một trăm chấm.
   - Bài 4 không vẽ hình pha trăng; ý "thấy phần sáng nhiều hay ít" dùng hình ghép ảnh trăng thật.
4. **Ảnh lệch brief PM đã nhận** (đều đúng giấy phép, không chữ):
   - Bài 1:
     - `explore_seems`: ảnh tĩnh nhìn qua cửa kính tàu; ý "như đang chạy" chỉ nằm ở chữ;
     - `w2_globe`: quả địa cầu kim loại xám, không màu;
     - `tray_sticker`: đinh ghim, ảnh 384×256 hơi nhỏ trên iPad;
     - `tray_disc`: cái đĩa sứ thay đĩa bay;
     - `tray_toy_house`: nhà búp bê lớn;
     - `vocab.spin`: con quay kim loại đứng yên;
     - `q2_button`: cúc một lỗ;
     - `tray_lamp`, `tray_pomelo`: nền không trơn;
     - `q5`: ruộng lúa, không thấy trời.
   - Bài 3:
     - `explore_far_suns`: thấy dải Ngân Hà mờ; chữ bé nghe không nhắc Ngân Hà;
     - `tray_lantern`: ảnh một đèn.
   - Bài 4:
     - `tray_full_sea`: không có vệt sáng trên sóng;
     - `explore_phases`: ô lưỡi liềm dùng ảnh khác `explore_shapes`;
     - `tray_garden_lamp`: đèn hơi tối ở ô 101 pt.
   - Bài 6:
     - `q2_rings`: ảnh đen trắng;
     - `tray_neptune`: màu tăng cường.
   - Bài 7:
     - `tray_comet_two`: không có rặng cây;
     - `tray_iron_meteorite`: màu nâu gỉ, nền đen;
     - `explore_meteorite`: ảnh 512×358, hơi mềm ở trang Học.
5. **Kiểm trên máy.** Lúc review, mở #5 bài 2 màn Học xem ảnh mây mới; đây là phần duy nhất của tiêu chí chưa tick. Bài 1–3 và 5–8 chưa chơi trên máy. iPad, iPhone SE, VoiceOver chưa kiểm.
6. **Danh mục Scientist** còn trùng #7: `new-space` bài 1, `earth-sun-and-moon` bài 6–9, 11, 12 (Câu hỏi còn mở 2). Sửa khi Duy chốt lộ trình Scientist.
7. **Commit.** Các phần thuộc lượt này:
   - nội dung và ảnh: `content/discoverer/he-mat-troi/`, `content/images/{discoverer,own,composed}/he-mat-troi/`, `design/illustrations/he-mat-troi/`;
   - việc kèm F và G: `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json`, `content/discoverer/da-va-dat/14-xuong-toi-loi-trai-dat.md`, `content/TEMPLATE.md`;
   - danh mục và `tts`: `content/syllabus.json`, `tools/content-cli/tts-vi/variants.json`;
   - app: các file test và `Localizable.xcstrings` trong `apps/ios/`;
   - tài liệu: `docs/`, `syllabus.md`, `prd.md`, `technical-plan.md`.
   - `variants.json` đổi vì `tts` VI thêm mục cho các câu VI mới của #7; ví dụ dòng 7393 "Diêm Vương còn nhỏ hơn cả Mặt Trăng.", dòng 34382 "…nằm ở Na-mi-bi-a".
8. **Đề xuất chủ đề kế: Discoverer #8 *Đại dương*** (`new-oceans`, 8 bài, mạch Trái Đất & bầu trời). PM mở SK-066 khi Duy nói làm tiếp; theo chế độ auto thì mở ngay sau khi Duy commit SK-065. *(23/11: đã mở [SK-066](SK-066-discoverer-8-oceans.md); câu thuỷ triều chốt ở Quyết định 3 của SK-066.)*
   - Tám bài theo [bản rà 20/11](../discoverer-review-2026-11-20.md) mục 7:
     1. Đáy biển có gì: thềm, vực sâu, núi ngầm
     2. Vì sao nước biển mặn?
     3. Sóng và thuỷ triều
     4. Rạn san hô
     5. Biển sâu tối tăm và những con vật lạ
     6. Cá voi và rùa biển đi xa
     7. Bờ biển và vùng triều: cua, ốc, sao biển
     8. Sinh vật phù du
   - Ranh giới cần ghi:
     - kế thừa Explorer #9 *Núi, sông và biển* (mức thấy) và Discoverer #1 bài 2 (tên các đại dương): nhắc lại, không dạy lại;
     - bài 3 nhận ý thuỷ triều mà #7 đã để dành;
     - ô nhiễm biển để #14.
   - Câu PM sẽ chốt trong ticket: bài 3 nói "Mặt Trăng kéo nước biển" ở mức biết thế nào khi không dùng chữ "trọng lực".
   - Hình: ảnh thật cho sinh vật và bờ biển; sơ đồ mặt cắt đáy biển và thuỷ triều vẽ giấy cắt style E, không mũi tên (theo Quyết định 1–2).
   - Bộ thẻ mới, key không trùng bộ Explorer.
