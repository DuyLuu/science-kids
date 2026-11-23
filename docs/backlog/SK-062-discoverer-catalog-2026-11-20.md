# SK-062 · Danh mục Discoverer theo lộ trình 20/11: 17 → 14 chủ đề, 155 → 97 bài; lưu kho bài bỏ

Trạng thái: review (PM nghiệm thu 22/11; chờ Duy review, commit) · Ngày: 2026-11-20 (sửa 2026-11-22) · Phụ trách: dev (danh mục, luật `syllabus_unlisted`, test content-cli và content-schema) · content-editor (chỉ front matter: `archived`, `order`) · designer (3 icon mới, 6 icon lưu kho, spec bản đồ) · ios-dev (test đếm, chặng bản đồ, icon, test đang dựa vào `healthy-eating`) · phiên chính (đổi tên file, chạy lệnh) · Tester: tester
Nguồn: Duy 20/11 chốt [docs/discoverer-review-2026-11-20.md](../discoverer-review-2026-11-20.md) (mục 3 #6, mục 5, mục 6, mục 7: 14 chủ đề, 97 bài); Duy 22/11 chốt mục 8 của bản rà đó (8.1 đổi góc 5 bài, 8.2 đổi chỗ #9 và #10, 8.5 "Nổi hay chìm"); [docs/syllabus-review-2026-11-18.md](../syllabus-review-2026-11-18.md) mục 4.2 (nguồn lesson Oak của #7–#14, ký hiệu D·L theo danh mục bản 17/11); [SK-057](SK-057-explorer-catalog-earth-sky.md), [SK-061](SK-061-explorer-10-sky-day-and-night.md) (hai lần đổi danh mục trước, cùng khuôn); `content/syllabus.json` (Discoverer hiện là bản 17/11: 17 chủ đề, 155 bài, đếm lại 20/11); `packages/content-schema/scripts/lib/syllabus.mjs` (luật `syllabus_*`); `tools/content-cli/src/markdown/files.ts` (`contentIndex`), `convert.ts:976–982` (tên file `<nn>` phải bằng `order`); `apps/ios/Packages/SKKit/Sources/ContentKit/ContentLibrary.swift` (app bỏ qua nội dung `archived`); `design/play-ui/journey-roadmap-spec.md` mục 2, 8, 13 câu 4.

> **Chốt 20/11.** Duy chốt lộ trình Discoverer theo bản rà 20/11 (mục 6: câu 1–6). Ticket này chỉ đổi **danh mục** và **front matter** cho khớp. Chữ của 8 bài mới và 8 bài sửa ở #1–#6 làm ở [SK-063](SK-063-discoverer-pilot-generic-fixes.md). #7–#14 chưa soạn, mở ticket khi soạn. Scientist (bản rà 18/11 mục 4.3) vẫn chờ Duy, ticket này không đụng.

> **Sửa 22/11.** Duy chốt mục 8 của bản rà (8.1–8.6). Ticket đã sửa theo:
> - #9 và #10 đổi chỗ: #9 *Nước đổi dạng*, #10 *Sông, hồ và vòng tuần hoàn nước* (bảng 1a, 1d);
> - 5 bài đổi tên và đổi góc: #11 bài 4, 7, 9; #14 bài 1, 2 (bảng 1d, Quyết định 12);
> - "Nổi hay chìm" không thành bài; chỉ còn ý "băng nổi trên nước" ở #9 bài 7;
> - giữ luật chặng thì bản đồ Discoverer ra **7 chặng** (bước 6, câu hỏi 1); Duy 22/11 chốt (B), đổi luật ở [SK-064](SK-064-journey-stages-even-split.md): Discoverer 3 chặng 5 · 5 · 4.
>
> Vẫn 14 chủ đề, 97 bài; cả app 40 / 317.

## Mục tiêu

Danh mục `content/syllabus.json` và app khớp lộ trình Discoverer Duy chốt 20/11: 14 chủ đề, 97 bài, cả app 40 chủ đề, 317 bài. Chín bài đã soạn bị thay hoặc bỏ, và chủ đề *Ăn uống lành mạnh*, được lưu kho: app không hiện, `validate` không cảnh báo.

## Phạm vi / Ngoài phạm vi

### Phạm vi

**1. Danh mục (dev).** Chỉ nhóm `discoverer` của `content/syllabus.json`.

Luật chung:
- Explorer, Scientist không đổi một byte. `oak_years` [3, 4] giữ. `syllabus_version` giữ (như SK-057, SK-061). Ghi file như SK-057 (`json.dumps(ensure_ascii=False, indent=2) + "\n"`), thứ tự trường như khối có sẵn.
- Ký hiệu **D*n* L*m*** = Discoverer chủ đề *n*, bài *m* trong danh mục **hiện tại** (bản 17/11), giống ký hiệu bản rà 18/11. Dev tra slug lesson Oak từ đó.
- `statutory` của bài có `oak_lessons`: `true` nếu ít nhất một slug trong đó đang `statutory: true` ở danh mục hiện tại. Bài `extension` và bài của chủ đề mới: `false`.
- Bài `extension`: `oak_lessons: []`, `statutory: false`, `"extension": true`. Chủ đề mới: không có `extension`.
- Giữ `topic_id` của #1–#6. Giữ `lesson_id` đúng như bảng 1b, 1c. Ô bài mới không có `lesson_id`; phiên chính gắn ở SK-063 sau `ids`.

**1a. 14 chủ đề**

| # | `key` | Tên EN · VI | `strand` | `level` | `source` | Bài |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `new-earth-surface` | giữ | giữ | giữ (3) | new | 5, giữ nguyên |
| 2 | `new-dinosaurs` | giữ | giữ | giữ (4) | new | 5, giữ nguyên |
| 3 | `new-breathing` | giữ | giữ | giữ (3) | new | 4, bài 4 đổi (1b) |
| 4 | `new-brain` | giữ | giữ | giữ (3) | new | 4, bài 4 đổi (1b) |
| 5 | `new-weather` | **Weather and natural hazards · Thời tiết và thiên tai** | giữ | giữ (2) | new | 5, bài 2, 3, 5 đổi (1b) |
| 6 | `rocks-and-soils` | giữ | giữ | giữ (3) | oak Y3 #1 | 14, bảng 1c |
| 7 | **`new-solar-system`** | The Solar System · Hệ Mặt Trời | `earth_sky` | 3 (tạm) | new | 8 |
| 8 | **`new-oceans`** | Oceans · Đại dương | `earth_sky` | 2 (tạm) | new | 8 |
| 9 | `introduction-to-states-of-matter-and-changing-states` | **Water changes: solid, liquid, gas · Nước đổi dạng: rắn, lỏng, khí** | giữ (`materials`) | giữ (4) | oak Y4 #2 | 7 |
| 10 | **`new-rivers-and-lakes`** | Rivers, lakes and the water cycle · Sông, hồ và vòng tuần hoàn nước | `earth_sky` | 2 (tạm) | new | 7 |
| 11 | `what-plants-do-and-what-they-need` | **How plants live · Cây sống thế nào?** | giữ | giữ (3) | oak Y3 #5 | 9 |
| 12 | `introduction-to-light-and-shadows` | **Light, shadows and rainbows · Ánh sáng, bóng và cầu vồng** | giữ | giữ (3) | oak Y3 #6 | 8 |
| 13 | `introduction-to-sound` | **Sounds in nature · Âm thanh quanh ta** | giữ | giữ (3) | oak Y4 #4 | 7 |
| 14 | `living-things-and-the-environment` | **Caring for nature · Bảo vệ thiên nhiên** | giữ (`living_environment`) | giữ (4) | oak Y4 #5 | 6 |

Bỏ sáu khối: `introduction-to-the-human-skeleton-and-muscles` (8 bài), `simple-forces-including-magnets` (11), `healthy-eating` (10; có `topic_id` d3a514ef… và 2 `lesson_id`), `introduction-to-the-human-digestive-system` (7), `simple-electrical-circuits` (10), `more-about-food-chains` (9; slug lesson của nó chuyển vào #14).

**1b. #3, #4, #5: các ô đổi** (mọi ô khác của #1–#5 giữ nguyên từng byte)

| Ô | Tên EN · VI | `lesson_id` |
| --- | --- | --- |
| #3 bài 4 | Different ways animals breathe · Mỗi loài thở một kiểu: phổi, mang, da | bỏ (bài cũ `ho-hap/04-giu-phoi-khoe.md` lưu kho) |
| #4 bài 4 | Animal senses · Giác quan của con vật | bỏ (`nao-bo-va-giac-quan/04-ngu-du-giac-va-doi-mu-bao-hiem.md` lưu kho) |
| #5 bài 2 | Thunderstorms and lightning · Giông, sấm và sét | bỏ (`thoi-tiet-va-thien-tai/02-do-thoi-tiet.md` lưu kho) |
| #5 bài 3 | How typhoons form · Bão sinh ra thế nào? | **giữ** e2aea6b5… (`03-mua-mua-bao.md`, bài sửa) |
| #5 bài 5 | Landslides and flash floods · Sạt lở đất và lũ quét | bỏ (`05-an-toan-khi-co-bao-lu.md` lưu kho) |

**1c. #6 *Đá và đất*, 14 bài theo thứ tự mới** (bản rà 20/11 mục 3, #6)

| Bài | Tên EN · VI | `oak_lessons` | `statutory` | `extension` | `lesson_id` (file hiện tại) |
| --- | --- | --- | --- | --- | --- |
| 1 | Introduction to rocks · Làm quen với đá | `introduction-to-rocks` | true | | 868995c8… (`01-lam-quen-voi-da.md`) |
| 2 | The appearance of rocks · Nhìn kỹ các loại đá | `the-appearance-of-rocks` | true | | d2bd55a8… (`02-…`) |
| 3 | Physical properties of rocks: hardness · Đá nào cứng hơn? | `physical-properties-of-rocks-hardness` | true | | cc0fb575… (`03-…`) |
| 4 | How rocks are formed · Đá sinh ra thế nào? | `[]` | false | true | chưa có (bài mới) |
| 5 | Physical properties of rocks: permeability · Đá nào thấm nước? | `physical-properties-of-rocks-permeability` | true | | 9f99a248… (`05-…`) |
| 6 | Weathering and erosion of rocks · Đá bị bào mòn theo thời gian | `weathering-and-erosion-of-rocks` | true | | aa984cc1… (`07-…`) |
| 7 | How fossils are formed · Hoá thạch hình thành thế nào? | `how-fossils-are-formed`, `more-about-fossil-formation` | true | | 89838997… (`08-…`, bài gộp) |
| 8 | What soils are made from · Đất gồm những gì? | `what-soils-are-made-from` | true | | 0130d86c… (`11-…`) |
| 9 | Different types of soils · Các loại đất: cát, sét, phù sa, đất đỏ | `different-types-of-soils-non-statutory` | false | | 2b319744… (`12-…`) |
| 10 | Life in the soil · Sự sống trong đất | `healthy-soil-non-statutory-climate-change-and-sustainability` | false | | 09e29d9b… (`13-…`) |
| 11 | Soil permeability · Nước thấm qua đất nào nhanh hơn? | `soil-permeability-plan-non-statutory`, `soil-permeability-do-and-review-non-statutory` | false | | fb8425d6… (`14-…`) |
| 12 | What lies under the soil? · Dưới lớp đất là gì? | `[]` | false | true | chưa có |
| 13 | Earth's crust · Vỏ Trái Đất: lớp đá dưới chân em | `[]` | false | true | chưa có |
| 14 | Down to Earth's core · Xuống tới lõi Trái Đất | `[]` | false | true | chưa có |

Bốn slug Oak không còn ở đâu trong danh mục (lệch Oak, Duy chốt 20/11): `mohs-scale-of-hardness-non-statutory`, `everyday-uses-of-rocks` (bắt buộc), `mary-anning-non-statutory`, `how-geologists-work` (bắt buộc). Năm `lesson_id` rời #6: e234909f… (Mohs), bdaf000d… (*Đá dùng làm gì?*), 4ed9bcfd… (*Nhiều cách tạo thành hoá thạch*, gộp vào bài 7), 84f73031… (*Mary Anning*), c60a410e… (*Nhà địa chất làm gì?*).

**1d. #7–#14, 60 bài chưa soạn** (tên VI theo bản rà 20/11 mục 7, bản sửa 22/11; tên EN PM đặt, xem Quyết định 9)

| # | Bài | Tên EN · VI | `oak_lessons` (D·L) hoặc `extension` |
| --- | --- | --- | --- |
| 7 | 1 | Earth spins: day and night · Trái Đất tự quay: ngày và đêm | `[]` (chủ đề mới) |
| | 2 | Earth orbits the Sun: a year · Trái Đất quay quanh Mặt Trời: một năm | `[]` |
| | 3 | The Sun is our nearest star · Mặt Trời là ngôi sao gần ta nhất | `[]` |
| | 4 | The Moon: full and crescent · Mặt Trăng: trăng tròn, trăng khuyết | `[]` |
| | 5 | The rocky planets · Các hành tinh đá | `[]` |
| | 6 | The giant planets · Các hành tinh khổng lồ | `[]` |
| | 7 | Comets, meteors and shooting stars · Sao chổi, thiên thạch và sao băng *(23/11, SK-065 Quyết định 5: EN đổi thành "Comets, meteorites and shooting stars", vì "meteor" chính là "shooting star")* | `[]` |
| | 8 | Solar and lunar eclipses · Nhật thực và nguyệt thực | `[]` |
| 8 | 1 | The ocean floor · Đáy biển có gì: thềm, vực sâu, núi ngầm | `[]` (chủ đề mới) |
| | 2 | Why is the sea salty? · Vì sao nước biển mặn? | `[]` |
| | 3 | Waves and tides · Sóng và thuỷ triều | `[]` |
| | 4 | Coral reefs · Rạn san hô | `[]` |
| | 5 | The dark deep sea · Biển sâu tối tăm và những con vật lạ | `[]` |
| | 6 | Whales and turtles travel far · Cá voi và rùa biển đi xa | `[]` |
| | 7 | Seashores and tide pools · Bờ biển và vùng triều: cua, ốc, sao biển | `[]` |
| | 8 | Plankton: tiny ocean life · Sinh vật phù du: những sinh vật tí hon nuôi cả đại dương | `[]` |
| 9 | 1 | Solids, liquids and gases · Thể rắn, lỏng và khí | D13 L1, L2 |
| | 2 | Air is all around us · Không khí ở quanh ta | `extension` (ý từ Scientist `new-water-air` bài 3, chủ đề mới) |
| | 3 | Melting and freezing · Băng tan, nước đóng băng | D13 L3, L4, L6 |
| | 4 | Heating and cooling water · Nóng lên, lạnh đi: nước đổi dạng khi nào? | D13 L7, L8 |
| | 5 | Water evaporates · Nước bay hơi | D13 L9, L13 |
| | 6 | Dew, clouds and droplets · Sương, mây và giọt nước | D13 L10, L11 |
| | 7 | Ice at the poles and on mountains · Băng ở hai cực và trên núi cao | D13 L5 (22/11: thêm ý "băng nổi trên nước, tảng băng trôi", mục 8.5; không đổi tên) |
| 10 | 1 | Where do rivers begin? · Sông bắt đầu từ đâu? | `[]` (chủ đề mới) |
| | 2 | Waterfalls and canyons · Thác nước và hẻm núi | `[]` |
| | 3 | Rivers build land: deltas · Sông bồi đất: đồng bằng và châu thổ | `[]` |
| | 4 | Lakes, ponds and wetlands · Hồ, đầm và vùng ngập nước | `[]` |
| | 5 | Water under the ground · Nước ngầm: nước chảy dưới lòng đất | `[]` |
| | 6 | The water cycle · Vòng tuần hoàn của nước | `[]` (ý từ D13 L12; chủ đề mới nên không ghi slug) |
| | 7 | Life in rivers and lakes · Sinh vật ở sông và hồ: cá, ếch, chuồn chuồn | `[]` |
| 11 | 1 | Roots take up water · Rễ hút nước | D10 L4, L5 |
| | 2 | Water moves up the stem · Nước đi trong thân cây | D10 L6 |
| | 3 | Leaves make food · Lá làm thức ăn cho cây | D10 L3 |
| | 4 | **Testing what plants need · Thí nghiệm: cây thiếu một thứ thì sao?** *(22/11)* | D10 L1, L2, L7 (giữ; góc thí nghiệm đúng ý ba lesson này) |
| | 5 | Flowers and pollination · Hoa và sự thụ phấn | D10 L8, L9, L10 |
| | 6 | Bees and butterflies help flowers · Ong, bướm giúp hoa; vì sao chúng ít dần? | `extension` (ý từ Scientist #7 L4, L5) |
| | 7 | **How seeds travel · Hạt đi xa: nhờ gió, nước và con vật** *(22/11)* | D10 L11 (**bỏ L12** *Life cycle of a flowering plant*: bài không dạy vòng đời nữa) |
| | 8 | New plants from cuttings · Cây mới từ cành, từ củ | `extension` (ý từ Scientist #7 L1, L2, L9) |
| | 9 | **Plants adapted to hard places · Cây thích nghi với nơi khó** *(22/11)* | D10 L13 (giữ; *Comparing what plants need in different habitats* hợp góc thích nghi) |
| 12 | 1 | We need light to see · Cần ánh sáng để nhìn thấy | D11 L1 |
| | 2 | Natural light sources · Nguồn sáng trong tự nhiên: Mặt Trời, tia sét, đom đóm | D11 L2 |
| | 3 | Light travels in straight lines · Ánh sáng đi theo đường thẳng | `extension` (ý từ Scientist #15 L1) |
| | 4 | What lets light through? · Vật nào cho ánh sáng đi qua? | D11 L4 |
| | 5 | Where do shadows come from? · Bóng từ đâu ra? | D11 L5 |
| | 6 | Shadows change during the day · Bóng đổi theo giờ | D11 L6 |
| | 7 | Reflections in water and mirrors · Mặt hồ, gương và ánh sáng phản chiếu | D11 L7 |
| | 8 | Rainbows: light has many colours · Cầu vồng: ánh sáng có nhiều màu | `extension` |
| 13 | 1 | Sounds come from vibrations · Âm thanh sinh ra từ rung động | D15 L1 |
| | 2 | Sound travels to our ears · Âm thanh đi tới tai | D15 L2, L3 |
| | 3 | Sounds under water · Âm thanh dưới nước: cá voi gọi nhau | `extension` |
| | 4 | Loud and quiet, near and far · To và nhỏ, gần và xa: tiếng sấm | D15 L4, L5, L8 |
| | 5 | High and low sounds · Âm cao và âm thấp: tiếng chim, tiếng ếch | D15 L9, L10 |
| | 6 | Bats and dolphins use echoes · Dơi và cá heo "nhìn" bằng âm thanh | `extension` |
| | 7 | Echoes in caves and mountains · Tiếng vọng trong hang và trong núi | `extension` |
| 14 | 1 | **Food webs · Lưới thức ăn** *(22/11)* | D17 L1, L2, L3, **L5, L6** (L5 *Creating food chains*, L6 *Comparing different food chains* chuyển từ bài 2 sang: nối nhiều chuỗi thành lưới là ý của bài này) |
| | 2 | **Predators, prey and balance · Săn mồi và cân bằng tự nhiên** *(22/11)* | D17 L4 |
| | 3 | When a species disappears · Khi một loài biến mất | D17 L7, L8 |
| | 4 | People change habitats · Con người thay đổi nơi sống: rừng, sông, biển | D16 L11, L12 |
| | 5 | Living things in danger · Loài đang gặp nguy hiểm | D16 L13, L14, L15 |
| | 6 | Protecting nature · Giữ thiên nhiên: khu bảo tồn và trồng rừng | D16 L16, L17; D17 L9 |

Lesson Oak của các unit giữ lại mà không gắn vào bài nào: D10 L12 (22/11); D11 L3, L8; D13 L12; D15 L6, L7, L11; D16 L1–L10. Mỗi chủ đề Oak còn ít nhất một bài Oak. Có 12 bài `extension`: #6 bài 4, 12, 13, 14; #9 bài 2; #11 bài 6, 8; #12 bài 3, 8; #13 bài 3, 6, 7.

**1e. Số đếm sau khi đổi**

| | Chủ đề | Bài |
| --- | --- | --- |
| Explorer | 10 (6 Oak, 4 mới), không đổi | 64 |
| Discoverer | **14** (6 Oak, 8 mới) | 5 + 5 + 4 + 4 + 5 + 14 + 8 + 8 + 7 + 7 + 9 + 8 + 7 + 6 = **97** |
| Scientist | 16 (13 Oak, 3 mới), không đổi | 156 |
| **Cả app** | **40** (25 `kind: oak`, 15 `kind: new`) = 43 − 17 + 14 | 64 + 97 + 156 = **317** (= 375 − 155 + 97) |

`topic_id`: 16 (Explorer 10, Discoverer 6). `lesson_id`: 93 (Explorer 64, Discoverer 29 = 38 − 9 bài lưu kho). Sau SK-063: 101.

**2. Luật `validate` (dev).** Bài lưu kho vẫn nằm trong `content/` và có id, nên `syllabus_unlisted` sẽ báo 12 cảnh báo (9 bài, chủ đề *Ăn uống lành mạnh* và 2 bài của nó).
- `contentIndex` (`tools/content-cli/src/markdown/files.ts`) đọc thêm `archived` của chủ đề và bài.
- `syllabus_unlisted` bỏ qua chủ đề `archived: true`, bài `archived: true` và mọi bài trong chủ đề `archived: true`.
- Ô danh mục trỏ `topic_id` hoặc `lesson_id` của nội dung `archived: true` → lỗi (`syllabus_topic_ref`, `syllabus_lesson_ref`), vì app sẽ không hiện bài đó.
- Thêm test cho ba ý trên; sửa bảng mã ở README của content-schema và content-cli.

**3. Front matter (content-editor).** Chỉ front matter, không đụng chữ bé đọc hay nghe, không chạy lại `tts`.
- `archived: true` ở 12 file: `ho-hap/04-giu-phoi-khoe.md`; `nao-bo-va-giac-quan/04-ngu-du-giac-va-doi-mu-bao-hiem.md`; `thoi-tiet-va-thien-tai/02-do-thoi-tiet.md`, `05-an-toan-khi-co-bao-lu.md`; `da-va-dat/04-thang-do-cung-mohs.md`, `06-da-dung-lam-gi.md`, `09-nhieu-cach-tao-thanh-hoa-thach.md`, `10-mary-anning-nguoi-san-hoa-thach.md`, `15-nha-dia-chat-lam-gi.md`; `an-uong-lanh-manh/_topic.md`, `01-thuc-an-cho-ta-nhung-gi.md`, `02-mam-com-can-bang.md`. Tên file, `order`, `id` của bài lưu kho giữ nguyên.
- `order` của sáu bài #6 đổi chỗ: `07-da-bi-bao-mon-theo-thoi-gian` → 6, `08-hoa-thach-hinh-thanh-the-nao` → 7, `11-dat-gom-nhung-gi` → 8, `12-cac-loai-dat-o-viet-nam` → 9, `13-the-nao-la-dat-tot` → 10, `14-nuoc-tham-qua-dat-nao-nhanh-hon` → 11. Bài 1, 2, 3, 5 giữ.
- Ghi vào `da-va-dat/_topic.md` (ghi chú, không phải chữ bé nghe): bảng thứ tự mới và năm bài lưu kho, trỏ ticket này.

**4. Đổi tên file (phiên chính, sau bước 3).** Số đầu tên file phải bằng `order` (`md_filename`). Dùng `mv`, giữ slug:
`07-da-bi-bao-mon-theo-thoi-gian.md` → `06-…`; `08-hoa-thach-hinh-thanh-the-nao.md` → `07-…`; `11-dat-gom-nhung-gi.md` → `08-…`; `12-cac-loai-dat-o-viet-nam.md` → `09-…`; `13-the-nao-la-dat-tot.md` → `10-…`; `14-nuoc-tham-qua-dat-nao-nhanh-hon.md` → `11-…`. File chọn ảnh `content/images/discoverer/da-va-dat/<slug>.json` theo slug nên không đổi.

**5. Icon (designer).**
- Vẽ ba icon mới, cùng khuôn 43 icon hiện có (giấy cắt, không nét viền, màu từ token): `design/icons/topics/new-solar-system.svg`, `new-oceans.svg`, `new-rivers-and-lakes.svg`. Phải khác rõ `new-sky-day-and-night`, `earth-sun-and-moon`, `new-space`, `new-mountains-rivers-and-seas`, `new-habitats-around-the-world`, `new-earth-surface`, `new-water-air`, `introduction-to-states-of-matter-and-changing-states`. Không bản đồ, không quả địa cầu có châu lục, không nét bờ biển thật.
- Chuyển sáu icon sang `design/icons/topics/_retired/`: `introduction-to-the-human-skeleton-and-muscles`, `simple-forces-including-magnets`, `healthy-eating`, `introduction-to-the-human-digestive-system`, `simple-electrical-circuits`, `more-about-food-chains`. Kiểm trước: sáu key này không có ở Explorer, Scientist.
- Xem lại sáu icon giữ key nhưng đổi tên chủ đề: `new-weather` (không còn hình hay chữ gợi Việt Nam), `introduction-to-states-of-matter-and-changing-states`, `what-plants-do-and-what-they-need`, `introduction-to-light-and-shadows` (cầu vồng), `introduction-to-sound` (âm thanh tự nhiên, không nhạc cụ, loa), `living-things-and-the-environment` (*Bảo vệ thiên nhiên*). Vẽ lại icon nào không hợp tên mới; ghi lý do.
- `design/play-ui/project/Topic-Icons.dc.html`: Discoverer 14 icon theo thứ tự mới, tổng 40. `design/play-ui/journey-roadmap-spec.md`: mục 8 (Discoverer 14), mục 2 (chặng Discoverer theo câu trả lời của Duy ở câu 1, mặc định luật hiện hành), các chỗ đếm 43 icon.

**6. App (ios-dev), sau khi dev đổi danh mục và designer giao icon.** Đã grep 20/11; grep lại cả dạng `[10, 17, 16]`, `count == 17`, `3 + 17` (bài học từ SK-061).
- Đếm và năm Oak:
  - `Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift:27` `[10, 17, 16]` → `[10, 14, 16]`; `:28` `[64, 155, 156]` → `[64, 97, 156]` (chú thích SK-062); `:51` `oakYear` Discoverer → `[nil, nil, nil, nil, nil, 3, nil, nil, 4, nil, 3, 3, 4, 4]` (sửa 22/11: #9 *Nước đổi dạng* là Year 4, #10 *Sông, hồ* là `nil`).
  - `Packages/SKKit/Tests/ContentKitTests/JourneyTests.swift:35` 17 → 14; `:37` 375 → **317**.
  - `ScienceKidsTests/OnboardingTests.swift:298` `[10, 17, 16]` → `[10, 14, 16]`.
  - `ScienceKidsTests/JourneyMapAppTests.swift:18` 43 → **40**; `:48` `3 + 17 + 1` → `7 + 14 + 1` (= 22, nếu giữ luật chặng); `:49` `Array(0..<21)` → `Array(0..<22)`; `:50` 21 → 22; chú thích `:13`, `:41`.
- **Chặng bản đồ** (mặc định giữ `JourneySegment.of`, chờ Duy ở câu 1; tính lại 22/11 sau khi đổi chỗ #9 và #10): Discoverer ra **7 chặng**: 1–5 (mới) · 6 (Y3) · 7–8 (mới) · 9 (Y4) · 10 (mới) · 11–12 (Y3) · 13–14 (Y4). `JourneySegmentTests.swift:9–21`: `stopRange` `[0..<5, 5..<6, 6..<8, 8..<9, 9..<10, 10..<12, 12..<14]`, `oakYear` `[nil, 3, nil, 4, nil, 3, 4]`, `number` 1…7, `topicCount` `[5, 1, 2, 1, 1, 2, 2]`. Không đổi code chia chặng. *(22/11)* Duy chốt (B). Ticket này giao 7 chặng theo luật cũ; SK-064 đổi luật và sửa lại `JourneySegmentTests`, `JourneyMapAppTests` (Discoverer 3 chặng 5 · 5 · 4). Lần chạy gom đã chạy bản SK-064.
- **Test dựa vào `healthy-eating` trong danh mục thật** (chủ đề này ra khỏi danh mục): viết lại với chủ đề còn trong danh mục có bài đã soạn (đề xuất `rocks-and-soils`: 10 ô có `lesson_id`, 4 ô chưa), hoặc dùng danh mục tổng hợp trong test như `JourneyTests.swift:120`:
  - `SyllabusTests.swift:64`, `:70–72`; `JourneySegmentTests.swift:42`; `JourneyTests.swift:44–84`;
  - `ScienceKidsTests/OnboardingTests.swift:190–194`, `:250`, `:330`, `:342`, `:388`, `:403`; `JourneyProgressAppTests.swift:50`, `:70`, `:94`; `CollectionAppTests.swift:103`; `JourneyMapAppTests.swift:30–33` (icon mặc định của mạch);
  - UI test: `ScienceKidsUITests/LessonFixture.swift:40–45`, `OnboardingUITests.swift:104`, `:133`, `IPadLayoutUITests.swift:148`, `:161` (`home.topic.healthy-eating`). Bài thay đề xuất: *Đất và nước trên Trái Đất* (`new-earth-surface` bài 1), cùng bài PM đề xuất làm bài mẫu ở câu 2.
  - Fixture tổng hợp `packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh` giữ; chỉ đổi chỗ ghép fixture này với danh mục thật (topic_id d3a514ef…).
- `ScienceKids/Common/Art.swift:51` chú thích 43 → 40; `:62` icon mặc định mạch `humans_health` `healthy-eating` → `human-body-parts`; `:65` mạch `energy_forces` `simple-forces-including-magnets` → `introduction-to-light-and-shadows`. `apps/ios/README.md`: 43 icon → 40.
- Icon: xoá tay sáu imageset `Topic-<key>` đã lưu kho (script không tự xoá), chạy `sh apps/ios/scripts/import-topic-icons.sh`, rồi `xcodegen generate`. Catalog còn đúng 40 imageset.
- Grep lại trong `apps/ios`: `healthy-eating`, `17, 16`, `155`, `375`, `3 + 17`, `43` (chỗ đếm icon, chủ đề), `simple-forces`, `simple-electrical`, `human-skeleton`, `digestive`, `more-about-food-chains`. Chỉ còn fixture tổng hợp và chú thích lịch sử.

**7. Số đếm trong code (dev).**
- `tools/content-cli/test/syllabus.test.ts:95`, `:101`, `:109`: "43 chủ đề, 375 bài" → "40 chủ đề, 317 bài".
- `tools/content-cli/src/markdown/syllabus.ts:51` (chú thích dòng tổng); `tools/content-cli/README.md:348` (số chủ đề, số bài, số "bài có lesson_id" theo lần chạy thật); `:351` ví dụ dòng lỗi dùng `healthy-eating`: đổi sang chủ đề còn trong danh mục.
- `packages/content-schema/test/syllabus.test.mjs:309–320`: `["discoverer", 14, 97]`, tổng 40 chủ đề, 317 bài, tên test, chú thích SK-062 (giữ chú thích cũ làm lịch sử). Fixture tổng hợp trong file (`healthy-eating` ở dòng 75–80, 119…) giữ.
- Grep lại `375`, `17, 155`, `43 chủ đề`, `healthy-eating` trong `packages/`, `tools/`, `database/`, `scripts/`: chỉ còn fixture và chú thích lịch sử.

### Ngoài phạm vi

- Chữ của 8 bài mới, 8 bài sửa, `recall_from` trỏ về bài lưu kho, tên chủ đề #5 và tên bài trong markdown, ảnh, `tts`: SK-063. Trong lúc chờ, 6 bài còn chơi có câu Khởi động hỏi lại bài đã lưu kho; tên trong danh mục và tên trong markdown của #5 bài 3, #6 bài 9, 10 lệch nhau. Cả hai sửa ở SK-063.
- Soạn #7–#14. Lộ trình Scientist (chờ Duy): không đụng nhóm `scientist`, kể cả các lesson Scientist #7, #15 mà #11, #12 dùng ý.
- Đổi luật chia chặng bản đồ: [SK-064](SK-064-journey-stages-even-split.md) (Duy chọn B 22/11).
- Vẽ lại canvas `Discoverer-Home-Roadmap*.dc.html` (đang vẽ 17 chủ đề): làm ở SK-064.
- `syllabus-lessons.md` viết lại mục Discoverer (PM lượt sau). Database, RPC, gói nội dung: danh mục chưa vào server.
- "Nổi hay chìm": Duy chốt 22/11 không thành bài (bản rà 20/11 mục 8.5). Ý "băng nổi trên nước" nằm trong #9 bài 7, tên bài không đổi, nên danh mục không cần ô mới.

## Tiêu chí nghiệm thu

PM nghiệm thu 22/11. Bằng chứng ở "Ghi chú dev", "Ghi chú designer", "Ghi chú ios-dev" (Lượt 4) và "Tester rà lượt 1" bên dưới.

### dev
- [x] `content/syllabus.json` nhóm `discoverer` đúng 14 chủ đề theo thứ tự key ở bảng 1a, `number` 1…14; tên EN, VI, `strand`, `level`, `source` đúng từng chữ bảng 1a. *(Tester mục 2: so máy với bảng 1a–1d, khớp từng chữ.)*
- [x] Bài của #3–#6 đúng bảng 1b, 1c; bài #7–#14 đúng bảng 1d (tên, `oak_lessons` tra theo D·L, `statutory` theo luật chung, `extension`). Kiểm bằng máy, so với bảng. *(Tester mục 2: `oak_lessons` đúng 97 ô, `statutory` 0 sai, 12 ô `extension`, 76 slug rời danh mục khớp danh sách dưới bảng 1d.)*
- [x] Explorer, Scientist không đổi: diff chỉ chạm nhóm `discoverer`. `topic_id` #1–#6 và 29 `lesson_id` giữ đúng ô theo bảng. *(Tester mục 1, 3. Nay có 37 `lesson_id` Discoverer = 29 + 8 của SK-063.)*
- [x] Luật `validate` mục 2 có test; README hai gói cập nhật bảng mã. *(Ghi chú dev; tester mục 4 thử trên bản chép: lỗi `syllabus_lesson_ref`, `syllabus_topic_ref` đúng chỗ.)*
- [x] `node tools/content-cli/src/cli.ts validate content` (sau bước 3, 4): 0 lỗi, 0 cảnh báo `syllabus_*`, dòng tổng "3 nhóm, 40 chủ đề, 317 bài; 93 bài có lesson_id". `npm --prefix tools/content-cli test`, `npm --prefix packages/content-schema test` xanh. *(Tester mục 5: 0 lỗi, 0 dòng `syllabus_*`, dòng tổng "…; 101 bài có lesson_id", đúng số 1e sau SK-063; content-cli 417/417, content-schema 171/171. README content-cli và `syllabus.ts:51` đã sửa thành 101.)*

### content-editor
- [x] 12 file ở bước 3 có `archived: true`: `grep -l '^archived: true' content/discoverer/*/*.md | wc -l` → 12 (trước đó 0). Không file nào khác đổi `archived`. *(Tester mục 2: `grep -rl '^archived: true' content/` → 12, đúng 12 file.)*
- [x] Sáu bài #6 có `order` mới; `da-va-dat/_topic.md` có bảng thứ tự mới. Không dòng chữ bé nghe nào đổi (`git diff` chỉ chạm dòng `order:`, `archived:` và dòng ghi chú). *(Tester mục 2: `order` = số ô, tiền tố tên file = `order` ở cả 37 bài. Ý "chỉ đổi front matter" không kiểm riêng bằng `git diff` được nữa, vì SK-063 sửa chữ trên cùng file trước khi commit; phần chữ đổi đã rà ở SK-063.)*

### phiên chính
- [x] Sáu file #6 đổi tên đúng bước 4; `validate content` không có `md_filename`. *(Tester mục 2, 5.)*
- [x] `build`, `check-pack` OK với gói mới. *(Gói 22:10, phiên chính báo; ios-dev Lượt 4 nhúng gói này vào app.)*

### designer
- [x] `design/icons/topics/*.svg` đúng 40 file, trùng 40 key của danh mục (so bằng máy); sáu icon cũ ở `_retired/`. *(Tester mục 6.)*
- [x] Ba icon mới theo style E, khác rõ các icon gần nghĩa ở bước 5. Sáu icon giữ key đã xem lại, có ghi kết luận (giữ hay vẽ lại, vì sao). *(Ghi chú designer, bảng sáu icon; tester mục 6 xem 7 icon ở 320 px. Hai góp ý nhỏ của tester, không chặn: đuôi cá voi `new-oceans`, bóng hai mảnh ở `introduction-to-light-and-shadows`.)*
- [x] `Topic-Icons.dc.html` và `journey-roadmap-spec.md` khớp danh mục mới (Discoverer 14 icon, tổng 40). *(Đã sửa theo tester lỗi 2, 3: spec dòng 19 "14 chủ đề"; mẫu "Chưa học" *Đá và đất* "Mức 3 · 0/14 bài".)*

### ios-dev
- [x] Các test ở bước 6 đã sửa; grep lại không còn số cũ hay `healthy-eating` ngoài fixture tổng hợp. *(Ghi chú ios-dev; tester mục 7.)*
- [x] `JourneyMapAppTests.everySyllabusTopicHasItsIcon` xanh với 40 chủ đề; catalog có 40 imageset; icon mặc định của mọi mạch có trong catalog. *(Lượt 2: 40/40 `Topic-*` trùng từng byte; Lượt 4: unit xanh.)*
- [x] Unit test (`ContentModelTests`, `ContentKitTests`, `ScienceKidsTests` và các bộ khác) xanh trên simulator **iPhone 16**, một máy, chạy một lần. Không dùng iPhone 16 Pro. *(Lượt 4: 445 unit đạt, 0 đỏ, iPhone 16 iOS 18.3.1.)*
- [x] UI test đã sửa (`OnboardingUITests`, bài dùng `LessonFixture`) chạy một lần trên iPhone 16. `IPadLayoutUITests` chỉ sửa và build, không mở simulator iPad (luật một simulator); ghi "chưa chạy" trong ticket. *(Lượt 4: 34 UI, 0 đỏ, 4 skip; `testSevenTrayMessages` skip vì lỗi của test, sửa rồi chạy lại riêng 2/2 đạt. `IPadLayoutUITests` **chưa chạy**.)*
- [x] Chạy thử Trang chủ Discoverer: 14 chủ đề, số chặng đúng luật đang dùng; ~~#3, #4 có 3 bài chơi được và bài 4 "Coming soon"; #5 có bài 1, 3, 4 chơi được; #6 có 10 bài chơi được và bài 4, 12, 13, 14 "Coming soon"~~ *(sửa 22/11 theo tester lỗi 5: SK-063 đã soạn cả 8 ô đó)* #1–#6 đủ 37 bài chơi được, không ô "Coming soon"; #7–#14 "Coming soon"; không còn *Ăn uống lành mạnh*, *Bộ xương và cơ bắp*, *Lực và nam châm*, *Hệ tiêu hoá*, *Mạch điện đơn giản*. Chụp một ảnh bản đồ, ghi đường dẫn vào ticket. *(Lượt 4, `testSK062RunThrough`: "14 chủ đề", 3 chặng theo SK-064, 37 bài, ảnh `sk062-01`…`sk062-04` trong thư mục scratchpad `sk062-shots/`.)*

### tester
- [x] Đếm máy: `python3 -c "import json;d=json.load(open('content/syllabus.json'));print([(g['age_group'],len(g['topics']),sum(len(t['lessons']) for t in g['topics'])) for g in d['groups']])"` → `[('explorer', 10, 64), ('discoverer', 14, 97), ('scientist', 16, 156)]`. 25 chủ đề `kind: oak`, 15 `kind: new`; 12 bài `extension`; không slug Oak nào trùng; không ô nào trỏ tới nội dung `archived: true`. *(Tester mục 1.)*
- [x] So máy tên 97 bài Discoverer với bảng 1b, 1c, 1d. Chạy lại test content-cli, content-schema; đọc kết quả test iOS; xem ảnh bản đồ. *(Tester mục 2, 5, 7. Tester đọc diff iOS và tính tay, chưa đọc kết quả lần chạy gom; PM đã đọc kết quả Lượt 4: 479 test, 0 đỏ.)*

### pm (đóng ticket)
- [x] `syllabus.md`, `prd.md`, `technical-plan.md`, `docs/backlog/README.md`, `docs/tasks.md` khớp 40 / 317; ghi câu trả lời của Duy cho câu 1, 2. *(22/11: Quyết định 14, 15; `technical-plan.md` A5 và B8.1 đổi bài mẫu; dòng 71 sửa theo tester lỗi 1.)*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:**
- SK-057, SK-061 (review; đã commit ở `3d00eeb`, 20/11) cùng sửa `content/syllabus.json`, `SyllabusTests`, `JourneyTests`, `JourneySegmentTests`, `JourneyMapAppTests`, `OnboardingTests`. Làm tiếp trên nhánh hiện tại.
- Thứ tự: dev (bước 1, 2, 7), content-editor (bước 3) và designer (bước 5) làm song song → phiên chính (bước 4, chạy lệnh) → ios-dev (bước 6) → tester.
- SK-063 dùng tên bài, thứ tự và tên file của ticket này. content-editor, designer bắt đầu SK-063 song song được; `ids` cho 8 bài mới chờ ticket này xong phần danh mục.

**Quyết định đã ghi:**
1. *(Duy 20/11)* Lộ trình Discoverer theo bản rà 20/11 mục 7: 14 chủ đề, 97 bài. #5 bỏ "ở Việt Nam" khỏi tên. #14 gộp còn 6 bài. Tên các bài thay giữ như đề xuất (mục 6, câu 5, 6).
2. *(Duy 20/11)* #6 giữ một chủ đề 14 bài, ngoại lệ trần 10 bài. Ba chỗ lệch Oak ở bài bắt buộc thay bằng ba bài cấu tạo Trái Đất (12–14), đặt cuối chủ đề (mục 3, #6; mục 6, câu 3, 3b).
3. *(PM)* **Lưu kho và đổi `order` làm ở ticket này, không để SK-063.** Lý do: danh mục bỏ ô của 9 bài thì nội dung phải `archived` cùng lượt, nếu không app hiện bài mồ côi và `validate` cảnh báo. Đây chỉ là front matter, không cần `tts`. Bản rà 20/11 mục 5 xếp hai việc này cho content-editor trong đợt sửa; người làm không đổi, chỉ đổi ticket.
4. *(PM)* Bài lưu kho giữ nguyên file, tên, `order`, `id`; chỉ thêm `archived: true`. Bài sửa và bài gộp giữ `id`, `slug` (file chọn ảnh, `recall_from` và tiến độ của bé dựa vào hai thứ này); chỉ đổi số đầu tên file theo `order` và đổi `title` (ở SK-063). Bài gộp #6 bài 7 giữ id và file của bài 8 cũ.
5. *(PM)* `syllabus_unlisted` bỏ qua nội dung `archived: true`; ô trỏ tới nội dung archived là lỗi.
6. *(PM)* Chủ đề gộp từ unit Oak giữ key của một unit Discoverer (`source.kind: oak`). Lesson của unit Discoverer bị bỏ được ghi vào `oak_lessons` của bài nhận ý (#14 lấy slug của `more-about-food-chains`). Lesson của Scientist (#7, #15) **không** ghi, vì lộ trình Scientist chưa chốt và mỗi lesson Oak chỉ được gắn một chỗ (`syllabus_duplicate`); bài chỉ có ý Scientist ghi `extension`. Khi chốt Scientist thì xét lại. Ý lấy từ chủ đề mới (`new-water-air`) cũng là `extension`.
7. *(PM)* #14 dùng key `living-things-and-the-environment` (Y4 #5): tên *Bảo vệ thiên nhiên* gần unit này hơn, và icon mặc định mạch `living_environment` đang là key này.
8. *(PM)* Key ba chủ đề mới: `new-solar-system`, `new-oceans`, `new-rivers-and-lakes`. `level` tạm 3, 2, 2; content-editor chấm lại khi soạn theo `syllabus-progression.md` mục 3. Discoverer phải có `level` 1–5 (`JourneyTests` kiểm "every Discoverer topic has a level").
9. *(PM)* Tên EN của bài mới, bài đổi tên và #7–#14 do PM đặt, ngắn để vừa thẻ bản đồ. content-editor rà bảng 1b, 1c, 1d trước khi dev ghi, sửa thẳng vào bảng và ghi một dòng ở "Ghi chú content-editor". Tên VI lấy từng chữ bản rà 20/11 mục 7. Đổi tên sau chỉ là sửa danh mục.
10. *(PM)* Icon mặc định của mạch: `humans_health` → `human-body-parts`, `energy_forces` → `introduction-to-light-and-shadows`.
11. *(PM)* Chặng bản đồ: nếu Duy chưa trả lời câu 1 khi tới bước ios-dev thì giữ luật hiện hành (như SK-057), chỉ sửa test.
12. *(Duy 22/11, bản rà mục 8)* #9 *Nước đổi dạng* và #10 *Sông, hồ và vòng tuần hoàn nước* đổi chỗ (bài vòng tuần hoàn đứng sau bài bay hơi, ngưng tụ). Năm bài đổi tên và đổi góc: #11 bài 4 *Thí nghiệm: cây thiếu một thứ thì sao?*, bài 7 *Hạt đi xa: nhờ gió, nước và con vật*, bài 9 *Cây thích nghi với nơi khó*; #14 bài 1 *Lưới thức ăn*, bài 2 *Săn mồi và cân bằng tự nhiên*. "Nổi hay chìm" không thành bài.
13. *(PM 22/11)* `oak_lessons` của năm bài đổi góc: giữ, trừ hai chỗ. #11 bài 7 bỏ D10 L12 (*Life cycle of a flowering plant*), vì bài không dạy vòng đời nữa (Explorer #8 bài 5 đã dạy, Scientist #7 đào sâu). #14 bài 1 nhận D17 L5, L6 (*Creating food chains*, *Comparing different food chains*) từ bài 2, vì nối chuỗi thành lưới là ý của bài 1; bài 2 còn D17 L4 (*Predators and prey*). Tên EN của năm bài do PM đặt (bảng 1d).
14. *(Duy 22/11, "làm đi, không cần confirm thêm", chốt theo PM)* Câu hỏi 1: phương án (B), chia đều tối đa 5 chủ đề một chặng (k = ⌈N/5⌉, dư cho chặng đầu), nhãn "Chặng n", không Year, cả ba nhóm: Discoverer 3 chặng (5 · 5 · 4), Explorer 2 (5 · 5), Scientist 4 (4 · 4 · 4 · 4). Làm ở [SK-064](SK-064-journey-stages-even-split.md).
15. *(Duy 22/11, chốt theo PM)* Câu hỏi 2: bài mẫu chuẩn chất lượng là *Đất và nước trên Trái Đất* (Discoverer #1 bài 1, `new-earth-surface`, id 87429abc…), thay *Thức ăn cho ta những gì?* (lưu kho). Đã làm: UI test đọc bài này từ gói (`LessonFixture`, Ghi chú ios-dev Quyết định 3, 5); `technical-plan.md` A5 và B8.1 đã đổi (PM 22/11). Fixture `an-uong-lanh-manh` giữ (fixture tổng hợp).

**Câu hỏi còn mở (cho Duy):**
1. **Đã chốt 22/11: (B), SK-064 (Quyết định 14).** *(Phần dưới giữ làm lịch sử.)* **Chặng bản đồ Discoverer.** *(Tính lại 22/11, sau khi đổi chỗ #9 và #10.)* Giữ luật chia theo năm Oak thì bản đồ ra **7 chặng**: 1–5 (mới) · 6 *Đá và đất* (Year 3) · 7–8 (mới) · 9 *Nước đổi dạng* (Year 4) · 10 *Sông, hồ* (mới) · 11–12 (Year 3) · 13–14 (Year 4). Ba chặng chỉ có một chủ đề (#6, #9, #10), nhãn Year nhảy 3 → 4 → 3 → 4, xen chặng không có Year. Bản 20/11 (trước khi đổi chỗ) là 6 chặng. Ba cách:
   - (A) giữ luật. Không đổi code. Nhãn Year không còn ý nghĩa, vì thứ tự đã không theo Oak.
   - (B) chia đều, 4–5 chủ đề một chặng, nhãn "Chặng *n*", bỏ chữ Year. Discoverer 5 · 5 · 4; áp cả ba nhóm (Explorer 10 chủ đề thành 5 · 5). Sửa `JourneySegment`, chuỗi `home.journey.segment_year_done`, spec, test.
   - (C) ghi chặng tay trong danh mục (trường mới, có thể có tên chặng như "Vũ trụ", "Nước trên Trái Đất"). Sửa schema, `validate`, app, spec.

   **PM đề xuất (B)**, làm thành ticket riêng cho cả ba nhóm. Lộ trình mới không theo năm Oak, và spec mục 13 câu 4 đã lo bé Year 3 thấy chữ "Year 4". (C) đẹp hơn cho bé nhưng tốn hơn; để dành khi chốt Scientist. Trong lúc chờ, ticket này dùng (A).
2. **Đã chốt 22/11: *Đất và nước trên Trái Đất* (Quyết định 15).** *(Phần dưới giữ làm lịch sử.)* **Bài mẫu chuẩn chất lượng.** *Thức ăn cho ta những gì?* (technical-plan A5; phần prompt cố định ở B8.1) lưu kho khi ticket này xong. **PM đề xuất** đổi sang *Đất và nước trên Trái Đất* (Discoverer #1 bài 1): đạt ở bản rà 20/11, là bài ảnh thật đầu tiên Duy duyệt (SK-033). Dùng luôn bài này cho UI test và luồng vàng SK-019.
3. Tên EN PM đặt cho các bài (Quyết định 9): Duy xem khi review; không chặn.

## Ghi chú dev (22/11)

**Đã làm bước 1, 2, 7.** Chưa commit.

- **Danh mục.** Nhóm `discoverer` của `content/syllabus.json` sinh bằng script đọc thẳng bảng 1b, 1c, 1d của ticket này; `oak_lessons` và `statutory` tra từ danh mục ở `HEAD` (bản 17/11) theo ký hiệu D·L. Ghi bằng `json.dumps(ensure_ascii=False, indent=2) + "\n"` (file cũ ra đúng từng byte qua cách ghi này). Kiểm bằng máy, độc lập với script sinh: Explorer, Scientist, `schema_version`, `syllabus_version`, `ai_draft`, `source`, `oak_years` không đổi; mọi đoạn diff nằm trong khối `discoverer`; đếm `[('explorer', 10, 64), ('discoverer', 14, 97), ('scientist', 16, 156)]`, 25 `oak` / 15 `new`; 12 bài `extension` đúng 12 ô ở cuối bảng 1d; không slug Oak trùng; `statutory` đúng luật chung ở cả 97 ô; lesson Oak không gắn vào bài nào khớp danh sách dưới bảng 1d (D10 L12; D11 L3, L8; D13 L12; D15 L6, L7, L11; D16 L1–L10), không lesson Oak nào bị tách nửa; `topic_id` 16, `lesson_id` 93 (Discoverer 29), không ô nào còn 11 id bài lưu kho hay `topic_id` d3a514ef…; tên VI 97 bài trùng bản rà 20/11 mục 7, trừ #3 bài 2 (bản rà viết tắt "Đường đi của không khí", danh mục giữ tên đủ theo bảng 1b "giữ nguyên từng byte").
- **Số đếm 1e.** "Discoverer 29 = 38 − 9" lệch số trung gian: danh mục cũ có 40 `lesson_id` Discoverer (38 + 2 của `healthy-eating`), bỏ 11 (9 bài lưu kho + 2 bài *Ăn uống lành mạnh*) còn 29. Kết quả 29 / 93 vẫn đúng.
- **#14 bài 3** *Khi một loài biến mất*: `statutory: false`, vì cả D17 L7, L8 đều non-statutory (theo luật chung, không phải lỗi).
- **Luật `validate` (bước 2), cách hiểu đã chọn:**
  - Chỉ đúng chữ `archived: true` trong front matter mới tính; giá trị sai thì `validate` báo ở chính file đó như trước.
  - Bài lưu kho = bài có `archived: true`, hoặc bài của chủ đề `archived: true` (tra qua `topic_id`). `contentIndex` chỉ ghi cờ của từng file, `syllabus.mjs` tự tra chủ đề.
  - Ô trỏ `topic_id` tới chủ đề lưu kho: một lỗi `syllabus_topic_ref` ở `topic_id`. Các ô bài bên dưới không bị báo lại (như luật "topic_id sai thì báo một lần ở chủ đề" đã có).
  - Ô trỏ `lesson_id` tới bài lưu kho (chủ đề không lưu kho): `syllabus_lesson_ref`. Thông báo nêu file, chữ "đã lưu kho (archived: true)" và cách sửa.
  - `syllabus_unlisted` bỏ qua chủ đề lưu kho, bài lưu kho và mọi bài của chủ đề lưu kho.
  - Test: 5 ca đơn vị + 2 test thông báo/cảnh báo ở `packages/content-schema/test/syllabus.test.mjs`, 1 test file thật (không ô nào trỏ tới nội dung lưu kho); 4 test nối dây ở `tools/content-cli/test/syllabus.test.ts` (`contentIndex` đọc `archived`, CLI báo lỗi khi ô còn trỏ, không cảnh báo khi ô đã bỏ, chủ đề lưu kho). Đã thử: chạy các test mới với `syllabus.mjs` cũ thì 10 test đỏ, với bản mới thì xanh.
- **Hai chỗ ngoài danh sách bước 7, phải sửa để test xanh:**
  - `tools/content-cli/test/syllabus.test.ts`: bản chép dùng fixture markdown `an-uong-lanh-manh` (topic_id d3a514ef…), mà chủ đề này đã ra khỏi danh mục nên không ô nào còn trỏ tới fixture. Bản chép giờ gắn `topic_id` và `lesson_id` của fixture vào ô đầu tiên của nhóm cùng tuổi (Discoverer #1 bài 1). Fixture giữ nguyên.
  - `tools/content-cli/test/markdown.test.ts`: 3 test so `_topic.md` và bài 1 của `content/discoverer/an-uong-lanh-manh` với fixture từng byte, nên đỏ sau bước 3 (`archived: true`). Fixture giữ `archived: false` (bước 6: fixture tổng hợp giữ; test app cần bài hiện được). Test đọc `archived: true` của `content/` thành `false`, mọi dòng khác vẫn phải trùng. Ghi ở README content-cli mục Fixture. Khi Duy trả lời câu hỏi 2 (đổi bài mẫu) thì làm lại cả chuỗi fixture.
- **Còn mở, không chặn:** `validate content` vẫn in 65 cảnh báo `image_missing` / `image_brief_keywords` và `md_needs_check` của các bài lưu kho (nhất là 2 bài *Ăn uống lành mạnh*), vì luật markdown chưa bỏ qua nội dung lưu kho. Ticket chỉ yêu cầu 0 cảnh báo `syllabus_*`. Nếu muốn bớt nhiễu thì mở ticket nhỏ: luật "hoàn thiện" (ảnh, `[CẦN KIỂM]`) bỏ qua file `archived: true`.
- **Cho ios-dev:** không đổi định dạng gói nội dung hay RPC. App đọc thẳng `content/syllabus.json`, nên các test ở bước 6 đỏ cho tới khi sửa số (đã đổi: 14 / 97, tổng 40 / 317, 93 `lesson_id`).

## Ghi chú designer (22/11)

**Đã làm bước 5.** Chưa commit, canvas chưa publish. Không đụng `apps/ios`, `content/`.

- **Ba icon mới** trong `design/icons/topics/`, khung 64, chỉ `path`, `circle`, `ellipse`, `g fill`; `transform` chỉ có `rotate`; không stroke, filter, opacity, gradient:
  - `new-solar-system`: Mặt Trời nửa vòng ở mép trái, hai quỹ đạo giấy cong quanh nó, hành tinh đá đỏ son, hành tinh chàm, sao Thổ có vành. Khác `earth-sun-and-moon` (không quả địa cầu, không châu lục, không Mặt Trăng), `new-sky-day-and-night` (nhìn từ ngoài vũ trụ, không bầu trời, không đồi), `new-space` (không tên lửa).
  - `new-oceans`: lát cắt biển nhìn dưới nước: mặt nước gỉ đồng có sóng, biển sâu chàm, cá voi, rong và san hô đỏ son trên đáy gồ ghề. Khác `new-water-air` (không gió, không sóng cuộn); khác `new-mountains-rivers-and-seas`, `new-earth-surface`, `new-habitats-around-the-world` (không đất liền, không thuyền, không núi lửa, không băng). Không bản đồ, không quả địa cầu, không bờ biển.
  - `new-rivers-and-lakes`: mây sáng rơi mưa xuống đồi; sông chảy trên vách đá, đổ thành thác xuống hồ. Đủ vòng nước (mây, mưa, sông, thác, hồ) mà không cần mũi tên. Khác `new-mountains-rivers-and-seas` (không núi nhọn, đồng lúa, biển, thuyền), `new-weather` (mây sáng nhỏ, không sét), `introduction-to-states-of-matter-and-changing-states` (không khối băng, không hơi nước).
- **Sáu icon chuyển sang `design/icons/topics/_retired/`** bằng `mv` (không `git mv`): `introduction-to-the-human-skeleton-and-muscles`, `simple-forces-including-magnets`, `healthy-eating`, `introduction-to-the-human-digestive-system`, `simple-electrical-circuits`, `more-about-food-chains`. Đã kiểm trên `content/syllabus.json` (dev đã đổi danh mục): sáu key không có ở Explorer, Scientist, cũng không còn ở Discoverer.
- **Kiểm bằng máy:** `design/icons/topics/*.svg` có 40 file, trùng 40 key danh mục, không thừa không thiếu. Cả 40 file chỉ có thẻ `svg`, `g`, `path`, `circle`, `ellipse`, `rect`, không `stroke`, `filter`, `opacity`, `matrix`. Khung bao của bảy icon mới và vẽ lại nằm trong 0–64 (đo bằng Chrome).
- **Sáu icon giữ key, đổi tên chủ đề:**

  | Key | Tên mới | Kết luận | Vì sao |
  | --- | --- | --- | --- |
  | `new-weather` | Thời tiết và thiên tai | Giữ | Icon chỉ có mây giông, sét, mưa: không bản đồ, không chữ, không hình gợi Việt Nam. Chữ "ở Việt Nam" chỉ nằm ở nhãn tên trên canvas và spec, đã sửa. Bài 2 nay là *Giông, sấm và sét* nên hình càng hợp. Khác Explorer `new-weather-and-seasons` (nắng, hoa đào, lá vàng). |
  | `introduction-to-states-of-matter-and-changing-states` | Nước đổi dạng: rắn, lỏng, khí | Giữ | Khối đá lạnh, giọt nước, hơi nước là đúng ba dạng của nước. |
  | `what-plants-do-and-what-they-need` | Cây sống thế nào? | Vẽ lại | Bản cũ (cây trong chậu đỏ, nắng) chỉ nói "cây cần gì"; chậu che mất rễ, trong khi bài 1–3 của tên mới dạy rễ hút nước, nước đi trong thân, lá làm thức ăn. Bản mới: cây non có nụ hoa, lát cắt đất thấy rễ và giọt nước, nắng; bỏ chậu (đồ người làm). |
  | `introduction-to-light-and-shadows` | Ánh sáng, bóng và cầu vồng | Vẽ lại | Tên mới có cầu vồng (bài 8), bản cũ không có. Bản mới giữ nắng, em bé và cái bóng (bóng ngả theo dáng người thay cho thanh dài), thêm cầu vồng bốn dải bằng bốn màu token. |
  | `introduction-to-sound` | Âm thanh quanh ta | Vẽ lại | Bản cũ là trống trường: nhạc cụ, đồ người làm, trái ý "âm thanh trong tự nhiên". Bản mới: chim nhỏ đậu cành há mỏ hót, sóng âm toả ra; không nhạc cụ, không loa. |
  | `living-things-and-the-environment` | Bảo vệ thiên nhiên | Vẽ lại | Bản cũ (đồi, sông, cây, nắng) là phong cảnh chung, không nói tới sinh vật hay việc giữ gìn, và nay trùng ý sông với `new-rivers-and-lakes` và Explorer `new-mountains-rivers-and-seas`. Bản mới: hươu sao đứng dưới gốc cây, tức con vật hoang dã và nơi sống của nó; hợp với lưới thức ăn, loài gặp nguy hiểm, giữ rừng. Key này còn là icon mặc định của mạch `living_environment` (Quyết định 7), nên hình sinh vật hợp hơn hình phong cảnh. |

- **`design/play-ui/project/Topic-Icons.dc.html`:** Discoverer 14 icon theo thứ tự mới, tên VI lấy từ `content/syllabus.json`; dòng phụ "14 chủ đề · 6 unit Oak Year 3–4, 8 chủ đề mới · làm trước"; đầu trang ghi "40 icon". Mẫu trạng thái "Chưa học" đang dùng *Ăn uống lành mạnh* (đã lưu kho), đổi sang *Đá và đất* · "Mức 3 · 0/10 bài". 33 icon còn lại giữ nguyên markup từng byte (so bằng máy). Lưới Discoverer từ 3 hàng còn 2 hàng, cuối khung 1440×2050 trống thêm một hàng; giữ khung để khỏi sửa `canvas.json`.
- **`design/play-ui/journey-roadmap-spec.md`:**
  - mục 1: 40 icon; ghi chú bốn artboard `Discoverer-Home-Roadmap*` vẫn vẽ danh mục 17/11;
  - mục 2: Discoverer 7 chặng theo luật hiện hành, kèm `stopRange`, `oakYear`, trỏ câu hỏi 1;
  - mục 8: ghi chú màu của ba icon mới và bốn icon vẽ lại; màu ngoài token; "Danh sách 40 icon" thêm dòng lịch sử SK-062; bảng Discoverer 14; dòng sáu icon đã nghỉ;
  - mục 13: câu 4 trỏ câu hỏi 1 của ticket này; câu 6 bỏ chữ "ruột".
- **Cho ios-dev (bước 6):** xoá tay sáu imageset `Topic-<key>` đã nghỉ rồi chạy `import-topic-icons.sh`. Bốn icon vẽ lại giữ tên file nên script tự ghi đè.
- **Còn chưa chắc:**
  - Bảy icon mới và vẽ lại mới xem trên Chrome (đĩa 64 với icon 44, icon 40 không nền, bản xám "Sắp có"), chưa xem trên simulator. Ở bản xám, quỹ đạo của `new-solar-system` gần như mất, chỉ còn Mặt Trời và các hành tinh; vẫn nhận ra.
  - `living-things-and-the-environment`: ý "bảo vệ" chỉ ngầm qua con vật hoang dã và rừng. Đã thử hai hướng rồi bỏ: cây có rào tre (giống vườn nhà) và cây non trong rọ tre (rối ở 44 px). Nếu Duy muốn ý "giữ gìn" rõ hơn, hướng còn lại là đôi bàn tay nâng cây non, nhưng dễ thành hình clip-art và gần `human-body-parts` (bàn tay).
  - `introduction-to-light-and-shadows` có 6 màu giấy vì cầu vồng bốn dải, vượt luật 2–4 màu; đã ghi ngoại lệ ở spec mục 8.
  - `design/play-ui/project/canvas.json` vẫn ghi tiêu đề board "Icon chủ đề (45) và trạng thái chặng", số cũ từ trước SK-050. Không sửa vì luật không đổi tên màn; phiên chính sửa lúc publish nếu muốn.
  - Bốn artboard `Discoverer-Home-Roadmap*` còn vẽ 17 chủ đề: ngoài phạm vi, chờ câu hỏi 1.

**Lượt 2 (22/11), sửa theo "Tester rà lượt 1":**
- `design/icons/topics/new-oceans.svg`: đuôi cá voi cong lên, cuối là hai thuỳ nằm ngang có khe ở giữa (thay đuôi dọc như đuôi cá). San hô dời sang phải 4, xuống 1,6 cho khỏi chạm cuống đuôi. Bụng, vây, mắt dịch theo thân.
- `design/icons/topics/introduction-to-light-and-shadows.svg`: cái bóng thành một mảng liền. Thêm mảnh cổ chồng lên cả thân và đầu, cùng phép chiếu với thân. Nhóm màu và số màu không đổi.
- Hai file vẫn đạt: không `stroke`, `opacity`, `matrix`, khung bao trong 0–64 (đo bằng Chrome). Đã xem ở cỡ 44, 40 và bản xám "Sắp có".
- `Topic-Icons.dc.html`: thay markup hai icon trên (cả cỡ 44 và 40); mẫu "Chưa học" *Đá và đất* đổi "Mức 3 · 0/10 bài" thành "0/14 bài".
- `journey-roadmap-spec.md`:
  - mục 1: ví dụ "Hành trình Year 3 · 14 chủ đề · 2 đã bắt đầu"; ghi chú SK-062 sửa theo, mẫu "Chưa học" thành 0/14;
  - mục 6: cờ đích "14 chủ đề · 1 đã xong";
  - mục 8: tả lại đuôi cá voi và bóng liền mảng.
  - Hai chỗ "17 chủ đề" còn lại (dòng 13, 112) là kích thước và nội dung của artboard roadmap đang vẽ 17 chủ đề, nên giữ.
- **Chưa chạy `sh apps/ios/scripts/import-topic-icons.sh`:** hệ thống quyền chặn lệnh này trong phiên designer, vì nó ghi vào `apps/ios`. So byte bằng `cmp` (chỉ đọc): 40 imageset, 38 trùng `design/`; khác đúng hai file `Topic-new-oceans.svg`, `Topic-introduction-to-light-and-shadows.svg`. Phiên chính hoặc ios-dev chạy script một lần là trùng cả 40. Không cần `xcodegen`, vì không thêm hay bớt imageset.

## Ghi chú ios-dev (22/11)

**Đã làm bước 6.** Chưa commit. Chỉ build: `xcodebuild build-for-testing -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16'` → `** TEST BUILD SUCCEEDED **` (không boot simulator). Chưa chạy unit test, UI test: phiên chính gom một lần chạy trên iPhone 16 sau khi gói SK-063 build xong.

- **Số đếm, năm Oak, chặng** đúng bước 6: `SyllabusTests` `[10, 14, 16]`, `[64, 97, 156]`, `oakYear` Discoverer `[nil, nil, nil, nil, nil, 3, nil, nil, 4, nil, 3, 3, 4, 4]`; `JourneyTests` 14 / 317; `BundledContentTests.syllabusIsBundled` `[10, 14, 16]`; `JourneySegmentTests` 7 chặng, `stopRange` `[0..<5, 5..<6, 6..<8, 8..<9, 9..<10, 10..<12, 12..<14]`, `oakYear` `[nil, 3, nil, 4, nil, 3, 4]`, `topicCount` `[5, 1, 2, 1, 1, 2, 2]`; `JourneyMapAppTests` 40 chủ đề, 7 + 14 + 1 = 22 mục, cột mốc ở `[0, 6, 8, 11, 13, 15, 18]`, bản đồ 390 pt cao 2362 (spec 6: 34 + 1540 + 6 × 104 + 110 + 54; canvas 17 chủ đề là 2430). Không đổi code chia chặng (Quyết định 11).
- **Icon:** xoá tay 6 imageset `Topic-<key>` đã lưu kho, chạy `import-topic-icons.sh` (40 icon, 3 mới, 4 vẽ lại được ghi đè), `./bootstrap.sh` (XcodeGen). Catalog 40 imageset, trùng 40 key danh mục (so bằng máy). `Art.swift` icon mặc định mạch theo Quyết định 10: `humans_health` → `human-body-parts`, `energy_forces` → `introduction-to-light-and-shadows`; cả 6 icon mạch có trong catalog. README: 40 icon.
- **Grep lại** `apps/ios` (`healthy-eating`, `17, 16`, `155`, `375`, `3 + 17`, `43`, `simple-forces`, `simple-electrical`, `human-skeleton`, `digestive`, `more-about-food-chains`, `count == 17`, `0..<21`): còn 2 chỗ kiểm *vắng mặt* `healthy-eating` (`SyllabusTests`, `BundledContentTests.journeyOfTheBundle`), 1 chú thích lịch sử; `JourneyMapGeometryTests` 17 điểm dừng (số của canvas `Discoverer-Home-Roadmap-Full`, chưa vẽ lại, không gắn danh mục, giữ); `375` là bề rộng iPhone 16e; `43` là toạ độ hình.

**Quyết định của ios-dev:**
1. **Ghép fixture với danh mục thật bằng cách "cấy" vào #6.** Test cần một chủ đề đã soạn của danh mục mà không có gói (`JourneyTests.syllabusWithFixture()`, app `BundledContentTests.fixturesOnTheSyllabus()`) lấy `content/syllabus.json` rồi cho `rocks-and-soils` mang `topic_id` của fixture (d3a514ef…) và ô bài 2 mang `lesson_id` bài fixture (4b11eb40…); các ô khác giữ id thật (fixture không có nên là ô chưa soạn). Trên hành trình tên, mạch, mức của nội dung thắng (`Journey`), nên trong các test này #6 hiện "Ăn uống lành mạnh", `humans_health`, mức 2 (ghi trong chú thích). Fixture và code app không đổi.
2. **App không có gói:** fixture không còn trong danh mục nên là nội dung danh mục không liệt kê, hiện sau 14 chủ đề Discoverer (#15 `an-uong-lanh-manh`, không năm Oak nên thành chặng thứ 8, icon mạch `human-body-parts`). Đúng luật SK-030 "không giấu nội dung"; chỉ xảy ra với bản build không có gói. `JourneyTests.fixtureTopicIsNoLongerListed` và nhánh không gói của `journeyOfTheBundle` ghi lại hành vi này. Không đề xuất đổi.
3. **Bài mẫu của UI test đọc từ gói đã build.** `LessonFixture` đọc *Đất và nước trên Trái Đất* (id 87429abc…, `new-earth-surface` bài 1) từ `content/.build/pack/topics/*/*/pack.json` như `SK047FlowUITests.Pack`, vì bài này không có trong `packages/content-schema/fixtures`. Hệ quả: mọi UI test dùng `LessonFixture` (Lesson, Onboarding, IPadLayout, Audio, Sync) cần gói đã build; thiếu gói thì `setUp` báo "build the pack first". `OnboardingUITests` trước không cần gói, nay cần. Tên chủ đề, câu hỏi lớn, tên bài trong `OnboardingUITests` đọc từ gói, không viết trong test.
4. **Test gói đã build** (`ContentPackTests.builtPack*`, `PackVoiceTests`, app `packIsBundledAndOpens`, `packLessonsTakeTheirSlots`, `lessonPlaceOnTheJourney`) chuyển sang bài mẫu và #6 (bài gộp hoá thạch ở ô 7/14); gói tự dựng từ fixture (`TestPack.made`) giữ fixture (`ContentPackTests.Sample`). Thêm `builtPackShowsNoArchivedTopic`. `packMatchesTheFixtures` thay bằng `packIsWhatTheUITestsRead` (gói nhúng trong app cùng `content_version` với `content/.build/pack` mà UI test đọc).
5. **UI test theo dữ liệu bài mẫu:** `testSevenTrayMessages` viết lại cho khay 3 nhóm bắt buộc, sức chứa 3, nhóm giới hạn (bản cũ là khay 4 chỗ của mâm cơm), vẫn ra đủ 7 lời nhắn và ca T2; khay khác dạng thì test skip có lý do. Ô gợi ý sau lần sai đầu: bài mẫu có `feedback` ở lựa chọn sai nên kiểm `feedback` (`LessonFixture.Question.retryEN`, theo `LessonSpeech.feedback`), không còn `hint`. Câu nhiều lựa chọn tìm theo `format` (bài mẫu là q3, bài cũ q5): `IPadLayoutUITests.testRotationKeepsTheQuizState`, `LessonUITests.testScreenshots`. `AudioUITests.testBothPlaysEnglishThenVietnamesePerString` đếm số câu w1 tự đọc từ nội dung (w1 nay là single choice, 1 câu; bài cũ là điền từ, 2 câu). Chip nhóm vàng hoè được miễn tương phản đọc từ gói (`lowContrastGroupLabels`: "Lakes and ponds" / "Hồ và ao"), thay chữ "Carbohydrates".
6. **`QuizWaveOneTests.KeyPointPicturesTests.table`:** bỏ 8 dòng của bài đã lưu kho (ghi lại trong chú thích), vì `designerTableOnThePack` đếm `moved == table.count` trên thư viện, mà thư viện bỏ bài lưu kho. `SK047FlowUITests.testOneLessonOfEveryOtherDiscovererTopic` bỏ `thuc-an-cho-ta-nhung-gi`.
7. **Không gắn "ô nào chưa soạn" vào UI test:** `OnboardingUITests.testTopicListsEveryLessonNoneLocked` đọc ô đã soạn từ danh mục. (Lượt 2: SK-063 đã gắn đủ `lesson_id`, unit test nay kiểm #1–#6 đủ 37 bài, xem dưới.) #1 có đủ 5 bài nên ghi chú "đang soạn" của ô chưa soạn được kiểm ở `testEveryGroupAndAnUnwrittenTopic`; "Coming soon" (giao diện EN) kiểm trên chủ đề Discoverer chưa soạn đầu tiên.
8. `bootstrap.sh`: lời nhắc build gói khi thiếu gói không còn chỉ lệnh build gói từ fixture *Ăn uống lành mạnh* (gói đó nay chỉ có một chủ đề ngoài danh mục), trỏ tới "Đường đi đầy đủ" của README content-cli.

**Lần chạy gom:** xem lệnh ở "Lượt 2" bên dưới (thay đoạn lượt 1).

**Còn chưa chắc:**
- `designerTableOnThePack`: bài sửa và bài mới của SK-063 (#5 bài 3 `mua-mua-bao`, #6 bài 7 gộp, bài 9, 10 và 8 bài mới) có thể ghép ý chính với nhóm Học khác bảng; tester rà lại bảng khi gói SK-063 build (như 19/11).
- `SK047FlowUITests.testOrderSequenceLocksCardsInPlace` dựa vào q4 `order_sequence` 4 thẻ của `hoa-thach-hinh-thanh-the-nao` (bài gộp ở SK-063), `testChartQuestionShowsItsBars` dựa vào `nuoc-tham-qua-dat-nao-nhanh-hon`: nội dung đổi thì có thể đỏ vì nội dung.
- Audit trợ năng màn Chủ đề (`OnboardingUITests.testAccessibilityAudit`, `testCollectionTabsStartEmpty`) nay chạy trên *Bề mặt Trái Đất* (5 bài đã soạn), có thể lộ lỗi tương phản chưa có trong danh sách miễn trừ; luồng vàng, 4/6, khay chưa chạy trên bài mẫu.
- Duy: không cần key, Team ID hay migration cho bước này.

### Lượt 2 (22/11, sau gói SK-063 build lúc 21:12)

Sửa test cho khớp gói mới và mục "Tester rà lượt 1"; chép lại 2 icon designer vừa sửa. **Vẫn chưa chạy simulator.** `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,name=iPhone 16'` → `** TEST BUILD SUCCEEDED **`, log có `Content pack embedded from …/content/.build/pack (23658 files)` (gói 21:12 đã nhúng); không simulator nào boot.

- **`QuizWaveOneTests.designerTableOnThePack`:** chạy đúng hàm `KeyPointPictures.match` của app trên Mac (chép nguyên đoạn mã từ `LessonRecap.swift`, `swiftc`, không phải simulator) cho cả 101 bài của gói, như thư viện mở (bỏ bài lưu kho). 39 dòng SK-063 không đụng ra y như bảng cũ, nên cách chạy này tái tạo đúng engine. Bảng mới có 53 dòng, **trùng đúng 53 bài lệch 1, 2, 3 của gói** (so bằng máy):
  - đổi 4 dòng (bài sửa SK-063): `be-mat-trai-dat/cac-chau-luc-va-dai-duong` [1, 3, 5] → [1, 3, 2], `da-va-dat/lam-quen-voi-da` [1, 2, 4] → [1, 3, 4], `da-va-dat/hoa-thach-hinh-thanh-the-nao` [1, 2, 4] → [2, 3, 4], `thoi-tiet-va-thien-tai/mua-mua-bao` [1, 2, 4] → [2, 3, 4];
  - bỏ `da-va-dat/cac-loai-dat-o-viet-nam` (nay giữ 1, 2, 3);
  - thêm 5 bài mới: `da-va-dat/duoi-lop-dat-la-gi` [1, 2, 4], `vo-trai-dat` [2, 3, 4], `xuong-toi-loi-trai-dat` [2, 3, 4], `nao-bo-va-giac-quan/giac-quan-cua-con-vat` [1, 4, 3], `thoi-tiet-va-thien-tai/giong-sam-va-set` [1, 3, 4]. Ba bài mới còn lại (`da-sinh-ra-the-nao`, `moi-loai-tho-mot-kieu`, `sat-lo-dat-va-lu-quet`) giữ 1, 2, 3.
  - Đọc từng dòng với nhóm Học: đều hợp ý. Hai chỗ yếu nhưng không sai (ghi trong chú thích bảng): `cac-chau-luc-va-dai-duong` ý 3 "bảy châu lục và năm đại dương" lấy ô *More continents*; `giac-quan-cua-con-vat` ý 3 "giác quan giúp tìm thức ăn, giữ an toàn" không chung 2 chữ với nhóm nào, lấy ô còn lại *Night eyes*. Nếu content-editor muốn ảnh khác thì sửa chữ nhóm Học rồi chạy lại.
- **Số đếm theo gói mới:** `PlayTrayPackTests.everyPackTrayBalancesWithOneOfEachRequiredGroup` 104 → **101** khay (64 Explorer, 37 Discoverer; mọi khay vẫn cân bằng với một món mỗi nhóm bắt buộc, kiểm bằng máy trên gói); `WordFitLayoutTests.bankColumnsKeepEveryWordWhole` 80 → **70** kho từ (35 câu `fill_blank_bank` Discoverer × EN, VI).
- **`SK047FlowUITests`:** đối chiếu gói mới, không phải sửa. `hoa-thach-hinh-thanh-the-nao` q4 vẫn là `order_sequence` 4 thẻ, `answer` vẫn `[q4_snail, q4_decay, q4_layers, q4_found]` (cũng là `OrderLockTests.answer` và lần thử sai trong `secondTryRightScoresAsBefore`). `nuoc-tham-qua-dat-nao-nhanh-hon` q4 vẫn là `picture_bar_chart` 3 cột, đúng `q4_middle`. Các bài khác của file (`vi-sao-ta-phai-tho`, `tho-khi-chay-nhay`, `trai-dat-rat-lau-ve-truoc`, `nao-dieu-khien-co-the`, `nang-mua-gio-may`) đọc đáp án từ gói. `mythCardsOfTheTicketLessons` (`ho-hap/01`: câu Na, 4 từ, mục tiêu; `ho-hap/03` Na đúng) khớp gói mới. Chỉ sửa chú thích số file `da-va-dat` (08 → 07, 14 → 11).
- **Bỏ giả định "ô chưa soạn" ở #3–#6:** `SyllabusTests.rocksAndSoilsCarriesTheWrittenLessons` nay kiểm đủ 14 id của #6 (thêm 4 id SK-063: 8601f4fb…, ea2d0015…, 9c71e633…, a2e3e8a0…), số bài #1–#6 `[5, 5, 4, 4, 5, 14]`, và mọi ô #1–#6 có `lesson_id`. `BundledContentTests.packLessonsTakeTheirSlots` (khi có gói) kiểm #1–#6 không còn ô "Chưa có nội dung", đủ 37 bài chơi được, báo tên chủ đề và số bài thiếu nếu `build` bỏ bài nào. Grep `apps/ios` không còn test hay chú thích nào giả định ô chưa soạn ở #1–#6; ô "Coming soon" trong UI test lấy chủ đề chưa soạn đầu tiên của danh mục (nay là #7).
- **Icon:** chạy lại `import-topic-icons.sh` sau khi designer sửa `new-oceans.svg`, `introduction-to-light-and-shadows.svg`. So `cmp` từng byte: **40/40 `Topic-*` trùng `design/icons/topics/`**, 40 imageset; danh sách imageset không đổi nên không chạy `xcodegen`.

**Lệnh chạy gom (phiên chính), một lần, trên iPhone 16** (không dùng iPhone 16 Pro). Gói và app đã build đúng thứ tự (gói 21:12 rồi app); nếu gói build lại thì phải build lại app trước. Một lệnh cho cả unit test và các bộ UI cần chạy:

```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' \
  -skip-testing:ScienceKidsUITests/IPadLayoutUITests \
  -skip-testing:ScienceKidsUITests/SyncUITests \
  -skip-testing:ScienceKidsUITests/GalleryUITests \
  -skip-testing:ScienceKidsUITests/SK047ShotsUITests \
  -skip-testing:ScienceKidsUITests/SK061SkyRunUITests \
  -resultBundlePath /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/SK-062.xcresult
xcrun simctl shutdown "iPhone 16"
```

Lệnh trên chạy: `ScienceKidsTests` và 8 target SKKit (phần unit, giống `-skip-testing:ScienceKidsUITests`), cộng UI `OnboardingUITests`, `LessonUITests` (bắt buộc), `AudioUITests`, `SK047FlowUITests` (nên chạy). Bỏ: `IPadLayoutUITests` (chỉ build, luật một simulator), `SyncUITests` (ghi dữ liệu lên staging), `GalleryUITests`, `SK047ShotsUITests`, `SK061SkyRunUITests` (không liên quan SK-062, hai bộ sau chủ yếu chụp ảnh). Các test tự skip: `testScreenshots`, `testGalleryScreenshots` (khi không đặt `TEST_RUNNER_SK_SCREENSHOT_DIR`), `testGoldenPathWithSystemReduceMotion`, `testReplayDoesNothingWithSystemReduceMotion` (khi simulator không bật Reduce Motion). Nếu muốn tách hai lệnh: lệnh unit là lệnh trên thay năm dòng `-skip-testing:ScienceKidsUITests/…` bằng `-skip-testing:ScienceKidsUITests`; lệnh UI là `-only-testing:ScienceKidsUITests/OnboardingUITests -only-testing:ScienceKidsUITests/LessonUITests -only-testing:ScienceKidsUITests/AudioUITests -only-testing:ScienceKidsUITests/SK047FlowUITests`. Ảnh bản đồ Trang chủ Discoverer (tiêu chí cuối mục ios-dev) chụp trong lần chạy này.

**Rủi ro còn lại (lượt 2):**
- `WordFitLayoutTests.everyPackLabelFitsItsCard` đo mọi nhãn của gói bằng font thật; nhãn mới của SK-063 (8 bài mới, 4 bài sửa) chưa được đo, có thể có từ dài không vừa thẻ ở 0,5.
- `OnboardingUITests.testAccessibilityAudit`, `testCollectionTabsStartEmpty` lần đầu chạy trên màn Chủ đề *Bề mặt Trái Đất*; có thể lộ cặp màu chưa có trong danh sách miễn trừ.
- Luồng vàng, 4/6, khay 7 lời nhắn lần đầu chạy trên bài mẫu (đã đối chiếu dữ liệu, chưa chạy).

**Lượt 3 (22/11): SK-064 làm chung.** Duy chốt chặng theo (B) ([SK-064](SK-064-journey-stages-even-split.md)): các số chặng của bước 6 ở trên (7 chặng, `JourneyMapAppTests` 22 mục, cột mốc `[0, 6, 8, 11, 13, 15, 18]`, cao 2362) **không còn hiệu lực**; nay Discoverer 3 chặng 5 · 5 · 4, 18 mục, cột mốc `[0, 6, 12]`, cao 2058 (ghi chú ios-dev ở SK-064). Lệnh chạy gom ở "Lượt 2" **không đổi**: các test của SK-064 nằm trong `ContentKitTests`, `ScienceKidsTests` (đã gồm); `SK061SkyRunUITests` (sửa số chặng Explorer) chỉ chạy khi có `SK_SHOT_DIR`, vẫn bỏ khỏi lần chạy gom. Trước lần chạy, phiên chính build lại gói sau đợt sửa nội dung #1, #4, #5, #6 rồi nhờ ios-dev chạy lại `designerTableOnThePack` trên Mac (như lượt 2) và build lại app.

### Lượt 4 (22/11): chạy gom trên iPhone 16, gói 22:10

Gói build lại 22:10 (sửa theo tester SK-063). Gồm cả SK-064 (chặng 5 · 5 · 4).

- **Đối chiếu gói 22:10 trên Mac:** `designerTableOnThePack` chạy lại hàm của app trên 101 bài: bảng 53 dòng vẫn trùng đúng 53 bài lệch, không phải sửa. Số đếm theo gói không đổi: 101 khay (64 Explorer, 37 Discoverer), 70 kho từ (35 câu `fill_blank_bank`). `hoa-thach` q4, `nuoc-tham` q4, `ho-hap/01` như lượt 2.
- **Sửa nhãn VoiceOver** (Duy/phiên chính 22/11): bản đồ đọc "Cây sống thế nào?. Sắp có". Thêm `SpokenJoin` (`ScienceKids/Common/ScreenParts.swift`): sau tên thêm ". ", trừ khi tên đã kết thúc bằng `.`, `?`, `!`, `…` (kể cả có ngoặc, nháy đóng sau dấu) thì chỉ thêm dấu cách. Dùng cho nhãn chủ đề trên bản đồ (`JourneyMap.swift`). Cùng lỗi ở tab Huy hiệu (câu hỏi của mạch đều kết thúc bằng "?", app thêm ". "): sửa bằng `StrandText.afterQuestion` (dấu cách cho 6 mạch đã biết, ". " cho câu dự phòng "A science question"). Test: `JourneyMapAppTests.spokenNameTakesNoSecondMark`, `CollectionAppTests.strandQuestionsEndWithAQuestionMark` (đọc chuỗi EN, VI đã biên dịch). Chạy thật: nhãn bản đồ #11 là "Cây sống thế nào? Sắp có".
- **Chạy gom một lần** (lệnh ở "Lượt 2", `-resultBundlePath /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/SK-062-run1.xcresult`, log `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/test-run1.log`): `** TEST SUCCEEDED **`.
  - Unit (Swift Testing, 9 bundle: `ScienceKidsTests` và 8 target SKKit): 97 + 61 + 28 + 19 + 55 + 125 + 20 + 22 + 18 = **445 test đạt, 0 đỏ**. Các test cần gói đều chạy (không skip): `designerTableOnThePack`, `everyPackLabelFitsItsCard`, `bankColumnsKeepEveryWordWhole`, `everyPackTrayBalancesWithOneOfEachRequiredGroup`, `packIsWhatTheUITestsRead`, `packLessonsTakeTheirSlots` (đủ 37 bài #1–#6), `builtPackShowsNoArchivedTopic`, `mapItemsOfEachGroup` (SK-064), `stageSizesByTopicCount`.
  - UI (XCTest): **34 test, 0 đỏ, 4 skip**. `AudioUITests` 6/6 (1107 s), `LessonUITests` 10 (7 đạt, 3 skip), `OnboardingUITests` 11 (10 đạt, 1 skip), `SK047FlowUITests` 7/7 (936 s); tổng 2935 s. Skip đúng ý: `testGoldenPathWithSystemReduceMotion` (máy không bật Reduce Motion), hai `testScreenshots` (không đặt thư mục ảnh). Skip ngoài ý: `LessonUITests.testSevenTrayMessages` báo "group tray_seas has no item 2". **Lỗi của test** (tôi viết, lượt 1): lần chạm bị từ chối cuối cần món thứ hai của nhóm biển, mà khay bài mẫu chỉ có một ảnh biển. Đã sửa: lấy bất kỳ ảnh nào còn trên kệ.
- **Chạy lại riêng test đó một lần**, cùng bài chạy thử (`-resultBundlePath /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/SK-062-run2.xcresult`, log `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/test-run2.log`): **2/2 đạt**. `testSevenTrayMessages` (98 s) ra đủ 7 lời nhắn theo thứ tự prompt → missing.tray_rivers → missing.tray_lakes → balanced → balanced (T2) → missing.tray_seas → has_limited → full, rồi balanced và T2 lần nữa.
- **Chạy thử trên iPhone 16** (`SK047FlowUITests.testSK062RunThrough`, mới, chỉ chạy khi có `SK_SHOT_DIR`, 238 s; ảnh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk062-shots/`):
  - Trang chủ Discoverer: "14 chủ đề", 3 cột mốc "Chặng 1, đã xong 0 trên 5 chủ đề" / "… 0 trên 5" / "… 0 trên 4", không chữ Year. #1–#6 chơi được, #7–#14 "Sắp có", không còn *Ăn uống lành mạnh*. Đã mở cả 6 chủ đề: đủ **37** bài chơi được, không ô "Sắp có" nào. Ảnh `sk062-01-home-discoverer-top.png`, `sk062-02-home-discoverer-stage-2.png` (chặng 3, #9–#13), `sk062-03-home-discoverer-finish.png`, `sk062-04-topic-rocks-and-soils.png`.
  - Bài mới #3, #4, #5 (`moi-loai-tho-mot-kieu`, `giac-quan-cua-con-vat`, `giong-sam-va-set`, `sat-lo-dat-va-lu-quet`): Khởi động và Học có ảnh thật (đã xem từng ảnh; trên máy, mọi `image.asset` của 8 bài mới đều là ảnh có trong gói). Ảnh `sk062-06-<slug>-warmup.png`, `sk062-07-<slug>-learn.png`.
  - #6 bài 14 *Xuống tới lõi Trái Đất* chơi trọn tới Thưởng: "Đúng 6 trên 6 câu · Được 2 trên 3 sao", +90, thẻ *Inner core*. Ảnh `sk062-08-core-recap.png`, `sk062-09-core-reward.png`.
  - Explorer: 2 cột mốc ("Chặng 1 · 0/5 xong", chặng 2), "10 chủ đề". Ảnh `sk062-05-home-explorer.png`.
- Simulator iPhone 16 đã tắt (xcodebuild tự tắt sau lượt 2; `simctl list` không còn máy nào bật). Chỉ một máy được bật, không dùng iPhone 16 Pro. **`IPadLayoutUITests` chưa chạy** (luật một simulator).
- **`xcrun xcresulttool get test-results summary`:** run1 `Passed`, 479 test (445 unit + 34 UI), 475 đạt, 0 đỏ, 4 skip (ba test của `LessonUITests`: `testGoldenPathWithSystemReduceMotion`, `testScreenshots`, `testSevenTrayMessages`; và `OnboardingUITests.testScreenshots`); run2 `Passed`, 2/2. Máy: iPhone 16, iOS 18.3.1.
- **Lỗi còn lại:** không có test đỏ. Không lỗi nào do nội dung.

## Ghi chú dev (22/11, sửa thêm)

**Sửa thêm 22/11 (phiên chính báo): luật cấp chủ đề tính cả bài lưu kho.** Tái hiện: `validate content/discoverer/da-va-dat` báo `multi_choice_correct_spread` "10/19 câu có 2 đáp án đúng", trong đó có câu của 3 bài lưu kho. Chỉ tính 14 bài đang chơi thì 7/14, đúng bằng giới hạn 7, nên không còn lỗi.
- **Rà luật gộp nhiều bài** (`src/validate/age-rules.ts`, `src/markdown/check.ts`, `src/build/command.ts`, `packages/content-schema/scripts/lib/refs.mjs`): luật duy nhất gộp các bài của một chủ đề là `multi_choice_correct_spread`. Các luật cân Đúng/Sai, vị trí đáp án, bộ thẻ, mốc Khởi động chưa có trong code. Giờ luật này chỉ đếm bài đang chơi, bỏ bài `archived: true` và mọi bài của chủ đề `archived: true`. Thông báo cũng chỉ liệt kê bài đang chơi. `validate` và `build` dùng chung hàm `checkAgeRules` nên cả hai cùng đổi.
- **Giữ nguyên, có lý do:**
  - id trùng (`md_id_duplicate`, UUID trùng ở content-schema): bài lưu kho vẫn giữ id, id vẫn phải duy nhất.
  - `min_app_version` của chủ đề (dùng cho `format_not_rendered`) vẫn tính cả bài lưu kho, vì `build` vẫn đóng bài lưu kho vào gói (app bỏ qua) và lấy `min_app_version` của gói từ mọi bài.
  - Luật của từng bài (format, số lựa chọn, DOK, `age_image_required`, `age_words_en`, `vocab_item_uses_lesson_word`) vẫn chạy trên bài lưu kho, để bài còn đúng nếu có ngày bỏ `archived`.
- **Cảnh báo "hoàn thiện":** `image_missing`, `image_brief_keywords` (age-rules, cả `validate` lẫn `build`) và `md_needs_check` (markdown) không báo ở nội dung lưu kho, kể cả `_topic.md` của chủ đề lưu kho. Chỉ đúng chữ `archived: true` mới tính (`isArchived` trong `files.ts`, dùng chung với `contentIndex`).
- **Test:**
  - `test/age-rules.test.ts`: 2 test mới. Một test cho luật gộp: bỏ bài lưu kho, thông báo không nêu bài lưu kho, `archived: false` vẫn đếm, chủ đề lưu kho thì không kiểm. Một test cho cảnh báo hình: lưu kho thì hết cảnh báo hình, lỗi `age_first_item_dok` của bài lưu kho vẫn báo, `build` cũng vậy.
  - `test/markdown.test.ts`: 1 test mới: `md_needs_check` bỏ qua bài lưu kho và chủ đề lưu kho, lỗi `md_unknown_format` vẫn báo.
  - Đã thử chạy 3 test mới với code cũ: cả 3 đỏ.
  - Sửa test "README: lệnh cho biên tập…": test này cần dòng `md_needs_check` của bài 1 *Ăn uống lành mạnh*, mà bài đó đã lưu kho. Giờ test kiểm dòng tổng và kiểm không có đường dẫn tuyệt đối.
- README content-cli: thêm đoạn "Nội dung lưu kho" và ghi chú ở 4 dòng mã (`md_needs_check`, `image_missing`, `image_brief_keywords`, `multi_choice_correct_spread`).
- **Kết quả:**
  - `validate content`: exit 0, dòng tổng `validate: 129 file markdown (17 topic, 112 bài) · nhóm discoverer, explorer · 0 lỗi · 119 cảnh báo · … · syllabus content/syllabus.json (3 nhóm, 40 chủ đề, 317 bài; 101 bài có lesson_id)`. 119 cảnh báo là 117 `md_needs_check` của bài đang chơi và 2 `age_words_en`.
  - Test content-cli 417/417, content-schema 171/171; `tsc` hai gói sạch.

## Tester rà lượt 1 (22/11)

Chạy trên máy 22/11, sau khi phiên chính làm bước 3–4 và gắn 8 `lesson_id` của SK-063. **Không mở simulator**: phần iOS chỉ đọc diff và tính tay, phiên chính chạy gom.

### Đạt

**1. Đếm máy (tiêu chí tester).**
```
python3 -c "import json;d=json.load(open('content/syllabus.json'));print([(g['age_group'],len(g['topics']),sum(len(t['lessons']) for t in g['topics'])) for g in d['groups']])"
→ [('explorer', 10, 64), ('discoverer', 14, 97), ('scientist', 16, 156)]
```
- `kind`: 25 `oak` / 15 `new`.
- `extension`: Discoverer đúng 12 ô, đúng 12 ô ở cuối bảng 1d (#6/4, 12, 13, 14; #9/2; #11/6, 8; #12/3, 8; #13/3, 6, 7). Explorer giữ 5 ô `extension` cũ (không đổi so với `HEAD`).
- Slug Oak: 270 slug, **không slug nào trùng**.
- Ô trỏ nội dung `archived: true`: **không có ô nào** (quét cả `topic_id` và `lesson_id`, tính cả bài nằm trong chủ đề lưu kho).
- `topic_id` 16 (duy nhất), `lesson_id` 101 (duy nhất), Discoverer 37 = 29 + 8 của SK-063. Khớp 1e sau SK-063.
- Script của dev `sk062_verify.py` báo "PROBLEMS" ở 8 `lesson_id` "moved topic" và "id counts": đúng là 8 id mới của SK-063 (script so với `HEAD`, nơi chưa có id nào), **không phải lỗi**. Dòng VI #3/2 cũng là chỗ đã ghi ở Ghi chú dev.

**2. Tên 97 bài Discoverer.** So máy với bảng 1a, 1b, 1c, 1d và với `docs/discoverer-review-2026-11-20.md` mục 7 (bản 22/11): **khớp từng chữ**, kể cả #9/#10 đổi chỗ và 5 bài đổi tên ở #11 (bài 4, 7, 9), #14 (bài 1, 2). Chênh duy nhất là #3 bài 2 ("Đường đi của không khí: mũi, khí quản, phổi" so với bản rà viết tắt) — đúng luật "ô khác của #1–#5 giữ nguyên từng byte", đã ghi ở Ghi chú dev.
- `oak_lessons` tra lại từ `HEAD` theo ký hiệu D·L: **đúng cả 97 ô**, kể cả các ô một D·L mang nhiều slug (#11 bài 4 = D10 L1+L2+L7 → 5 slug; #14 bài 1 = D17 L1, L2, L3, L5, L6 → 6 slug vì L6 có 2 slug).
- 76 slug Oak Discoverer rời danh mục = slug của 5 unit bỏ + D6 (4 slug), D10 L12, D11 L3+L8, D13 L12, D15 L6+L7+L11, D16 L1–L10. **Khớp đúng danh sách dưới bảng 1d**, không slug nào bị tách nửa, không slug mới nào được bịa.
- `statutory`: đúng luật chung ở **cả 97 ô** (0 sai). Ô `extension`: `oak_lessons` rỗng và `statutory: false` ở cả 12 ô.
- Tên trong `## Tiêu đề` của markdown: **37/37 bài đã soạn và 6/6 `_topic.md` khớp danh mục cả `en` lẫn `vi`**; `order:` = số ô; tiền tố `<nn>` của tên file = `order` ở cả 37 bài (bước 4 đúng).
- 12 file `archived: true` đúng đúng 12 file bước 3, không thừa file nào (`grep -rl '^archived: true' content/` → 12).
- Không bài đang chơi nào còn `recall_from.lesson` trỏ bài lưu kho (SK-063 đã sửa).

**3. Explorer, Scientist.** So với `HEAD`: hai nhóm **giống hệt** (so JSON đã chuẩn hoá). `schema_version`, `syllabus_version`, `ai_draft`, `source` không đổi. File round-trip đúng `json.dumps(ensure_ascii=False, indent=2) + "\n"`.

**4. Luật `validate` mới** (thử trên bản chép ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/t_copy`, **không đụng file thật**):
- Nền bản chép: 0 lỗi.
- Gắn lại `lesson_id` 27d6d67a… (bài lưu kho `giu-phoi-khoe`) vào #3 bài 4 → **1 lỗi** `syllabus_lesson_ref` ở đúng pointer `/groups/1/topics/2/lessons/3/lesson_id`, thông báo nêu slug bài, đường dẫn file, chữ "đã lưu kho (archived: true)" và hai cách sửa. Kèm theo, `syllabus_unlisted` báo đúng bài `moi-loai-tho-mot-kieu` nay không ô nào trỏ tới.
- Gắn `topic_id` d3a514ef… (chủ đề lưu kho) vào #7 → **đúng 1 lỗi** `syllabus_topic_ref` ở `topic_id`, **không** báo lại ở các ô bài bên dưới.
- Bỏ `archived` ở `da-va-dat/04-thang-do-cung-mohs.md` → lỗi `multi_choice_correct_spread` **quay lại** ("8/15 câu … tối đa 7"), và danh sách câu có thêm bài vừa bỏ `archived`. Trả lại `archived: true` thì hết lỗi.
- `syllabus_unlisted` bỏ qua bài lưu kho, chủ đề lưu kho và bài của chủ đề lưu kho: nền 0 cảnh báo `syllabus_*`.

**5. Lệnh thật.**
```
node tools/content-cli/src/cli.ts validate content   → exit 0
validate: 129 file markdown (17 topic, 112 bài) · nhóm discoverer, explorer · 0 lỗi · 118 cảnh báo
  · syllabus content/syllabus.json (3 nhóm, 40 chủ đề, 317 bài; 101 bài có lesson_id)
cảnh báo: 117 md_needs_check + 1 age_words_en; 0 dòng syllabus_*
npm --prefix tools/content-cli test      → 417/417 pass, 0 fail
npm --prefix packages/content-schema test → 171/171 pass, 0 fail
```
(118 thay vì 119 như Ghi chú dev: một `age_words_en` đã hết sau các sửa SK-063 trong lúc chờ; không phải lỗi.)

**6. Icon.** `design/icons/topics/*.svg` **đúng 40 file, trùng đúng 40 key** danh mục (không thừa, không thiếu); sáu icon đã nghỉ nằm trong `_retired/` (thư mục đó nay 13 file, 7 từ các ticket trước). Asset catalog iOS **40 imageset `Topic-*`, trùng 40 key**, và **40/40 file SVG giống byte-for-byte** bản trong `design/`. Cả 40 file không có `stroke`, `filter`, `opacity`, `gradient`, `matrix(`, `style=` (chữ "filter" chỉ nằm trong comment "no filter"). Toạ độ của cả 40 file nằm trong 0–64. Màu ngoài token (`#CFDCD8`, `#9FBDB8`, `#D7C8A5`, `#D9A066`) đều đã ghi ở `journey-roadmap-spec.md` mục 8, dòng 118; số màu vượt 2–4 cũng đã ghi ngoại lệ. Sáu icon mặc định của mạch (`Art.swift`) đều có trong `design/` và trong catalog.
- Xem bảy icon mới/vẽ lại (render 320 px): `new-solar-system`, `new-oceans`, `new-rivers-and-lakes`, `what-plants-do-and-what-they-need`, `introduction-to-light-and-shadows`, `introduction-to-sound`, `living-things-and-the-environment` — đúng style E (mảng giấy phẳng, không viền), đọc được ý, khác rõ các icon gần nghĩa. Ảnh ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/t_icons/big/`.

**7. Diff iOS (đọc, chưa chạy).** Số đếm, `oakYear`, chặng, hình học bản đồ **tính tay lại đều khớp**:
- `SyllabusTests` `[10, 14, 16]` / `[64, 97, 156]`; `oakYear` Discoverer `[nil ×5, 3, nil, nil, 4, nil, 3, 3, 4, 4]` khớp `source.year` thật của danh mục.
- `JourneySegmentTests`: với `oakYear` trên, luật gộp chủ đề liền kề cùng năm cho đúng `[0..<5, 5..<6, 6..<8, 8..<9, 9..<10, 10..<12, 12..<14]`, `oakYear [nil, 3, nil, 4, nil, 3, 4]`, `topicCount [5, 1, 2, 1, 1, 2, 2]` — **7 chặng**, đúng.
- `JourneyMapAppTests`: 7 + 14 + 1 = 22 mục; cột mốc ở `[0, 6, 8, 11, 13, 15, 18]` đúng theo `topicCount`; chiều cao 34 + (592+96+220+96+96+220+220) + 6×104 + 110 + 54 = **2362**, đúng.
- `rocksAndSoilsCarriesTheWrittenLessons`: 10 `lesson_id` và `topic_id` bbfa4616… so với danh mục thật đều đúng ô.
- Grep lại `apps/ios`: chỉ còn fixture schema (`an-uong-lanh-manh`), chú thích lịch sử, `JourneyMapGeometryTests` 17 điểm dừng (số canvas, đã ghi lý do) và `375` là bề rộng iPhone 16e. Không còn số danh mục cũ.

**8. Tài liệu.** `syllabus.md` (mục 0, 4: #9 *Nước đổi dạng*, #10 *Sông, hồ*, tổng 97), `prd.md` (40 / 317, các số cũ đều đánh dấu lịch sử), `docs/backlog/README.md`, `docs/tasks.md`: khớp.

### Lỗi nên sửa (không chặn)

1. **`technical-plan.md:71`** *(pm)*: gạch đầu dòng SK-062 vẫn ghi "Giữ luật chia chặng thì bản đồ Discoverer ra **6 chặng**". Sau sửa 22/11 là **7 chặng** (dòng 3 của chính file này đã ghi 7). Một trong hai chỗ sai; sửa dòng 71 hoặc ghi rõ "6 chặng theo bản 20/11".
2. **`design/play-ui/journey-roadmap-spec.md:19`** *(designer)*: còn ví dụ chuỗi `Hành trình Year 3 · **17 chủ đề** · 2 đã bắt đầu`. Phải là 14.
3. **`design/play-ui/project/Topic-Icons.dc.html`** *(designer)*: mẫu trạng thái "Chưa học" ghi *Đá và đất* "Mức 3 · **0/10 bài**". Sau SK-063 chủ đề có đủ 14 bài đã soạn → `0/14`.
4. **`tools/content-cli/README.md:348`** và **`tools/content-cli/src/markdown/syllabus.ts:51`** *(dev)*: ví dụ dòng tổng còn "93 bài có lesson_id"; lần chạy thật in **101**. Sửa khi đóng SK-063 (hoặc ghi "93 trước SK-063").
5. **Tiêu chí ios-dev cuối mục nghiệm thu (dòng "Chạy thử Trang chủ Discoverer") đã lạc hậu** *(pm)*: viết "#3, #4 có 3 bài chơi được và bài 4 Coming soon; #5 có bài 1, 3, 4; #6 có 10 bài chơi được và bài 4, 12, 13, 14 Coming soon". SK-063 đã gắn `lesson_id` cho cả 8 ô đó, nên bây giờ **cả 37 ô của #1–#6 đều đã soạn**: #3 và #4 có 4 bài, #5 có 5 bài, #6 có 14 bài, không còn ô "Chưa có nội dung" trong #1–#6; "Coming soon" chỉ còn ở #7–#14. Sửa tiêu chí trước khi phiên chính chạy, nếu không người chạy sẽ báo sai.

### Rủi ro cho lần chạy iOS gom (phiên chính)

- **`QuizWaveOneTests.designerTableOnThePack`** (`QuizWaveOneTests.swift:682`, chốt `moved == Self.table.count` ở dòng 698 và so từng bài ở dòng 694): bảng mới bỏ 8 dòng bài lưu kho nhưng **chưa có dòng nào cho 8 bài mới và 4 bài sửa của SK-063**. Bài mới nào có ảnh ý chính bị ghép lệch sẽ làm đỏ **hai** chỗ cùng lúc. Phải rà lại bảng ngay sau khi gói SK-063 build xong (như 19/11) — đây là test dễ đỏ nhất.
- **Mọi UI test dùng `LessonFixture`** (`OnboardingUITests`, `LessonUITests`, `AudioUITests`, `IPadLayoutUITests`, `SyncUITests`) nay đọc bài mẫu `87429abc…` từ `content/.build/pack`. Chạy trên gói 20/11 (còn *Ăn uống lành mạnh*, chưa có bài SK-063) thì `setUp` đỏ hoặc nội dung lệch. **Phải build lại gói rồi build lại app trước khi chạy.**
- **`OnboardingUITests.testTopicListsEveryLessonNoneLocked`**: với mỗi ô danh mục có `lesson_id` nó đòi `topic.lesson.<n>` tồn tại. Gói phải chứa **đủ 37 bài** Discoverer; bài nào `build` bỏ (lỗi luật) sẽ thành `topic.lesson.soon.<n>` và test đỏ. Đọc log `build` trước khi kết luận lỗi app.
- **`SK047FlowUITests.testOrderSequenceLocksCardsInPlace`** (q4 `order_sequence` 4 thẻ của `hoa-thach-hinh-thanh-the-nao`, bài gộp SK-063) và **`testChartQuestionShowsItsBars`** (`nuoc-tham-qua-dat-nao-nhanh-hon`): đỏ vì nội dung chứ không vì code nếu SK-063 đổi dạng câu.
- **`OnboardingUITests.testAccessibilityAudit`, `testCollectionTabsStartEmpty`** lần đầu chạy trên *Bề mặt Trái Đất*; có thể lộ cặp màu chưa có trong danh sách miễn trừ.
- **`da-va-dat` đang sát trần `multi_choice_correct_spread`**: 7/14 câu 2 đáp án đúng, trần đúng bằng 7. SK-063 thêm **một** câu multi_choice 2 đáp án đúng nữa là `validate` và `build` đỏ ngay. Cần biết trước để không mất thời gian truy code.
- Bản build **không có gói** vẫn hiện *Ăn uống lành mạnh* thành Discoverer #15 (ios-dev Quyết định 2). Đúng luật SK-030; chỉ lưu ý khi ai đó chạy luồng vàng trên máy chưa build gói.

### Góp ý

- `content/discoverer/da-va-dat/` nay có **4 cặp file trùng số đầu** (`04-`, `06-`, `09-`, `10-`): bài đang chơi và bài lưu kho cùng `order`. Đúng Quyết định 4 và `validate` không báo, nhưng biên tập mở thư mục sẽ thấy hai bài "04", và `build` vẫn đóng bài lưu kho vào gói với `order` trùng. Nếu sau này thấy vướng, đề xuất ticket nhỏ: chuyển bài lưu kho sang thư mục con `_archived/` hoặc đổi tiền tố.
- `new-oceans`: đuôi cá voi đang vẽ dọc như đuôi cá, ở 44 px dễ đọc thành "con cá" chứ không phải cá voi. Cân nhắc đuôi ngang (hai thuỳ).
- `introduction-to-light-and-shadows`: cái bóng là hai mảnh rời (đầu tách khỏi thân); ở 44 px dễ đọc thành hai vật sẫm màu. Cân nhắc nối liền đầu với thân bóng.

## Nghiệm thu PM (22/11)

Đạt cả 20 tiêu chí (xem phần Tiêu chí nghiệm thu, mỗi dòng có bằng chứng); trạng thái `review`. Năm lỗi nên sửa của tester đã xử lý: `technical-plan.md` dòng 71 (7 chặng, nay thêm dòng chốt SK-064), spec dòng 19, `Topic-Icons.dc.html` "0/14 bài", README content-cli và `syllabus.ts:51` "101 bài có lesson_id", tiêu chí ios-dev "Chạy thử" viết lại theo thực tế.

**Chưa kiểm:** `IPadLayoutUITests` (luật một simulator), `SyncUITests` (ghi lên staging), `GalleryUITests`, `SK047ShotsUITests`, `SK061SkyRunUITests` (chỉ build). Tester chưa đọc kết quả lần chạy gom (PM đã đọc).

**Quyết định PM 22/11 cho góp ý của tester (không chặn):**
- Bốn cặp file trùng số đầu trong `content/discoverer/da-va-dat/` (bài đang chơi và bài lưu kho): giữ. Mở ticket nhỏ chuyển bài lưu kho sang `_archived/` khi biên tập thấy vướng.
- Hai icon (`new-oceans` đuôi cá voi, `introduction-to-light-and-shadows` bóng hai mảnh): designer sửa ở lượt icon sau; không chặn.

**Còn mở cho Duy**
1. Review, commit cùng SK-063, SK-064 (cùng file, chưa commit). Ảnh chạy thử ở scratchpad phiên `sk062-shots/`, có thể bị xoá.
2. Tên EN PM đặt cho các bài mới, bài đổi tên và #7–#14 (Quyết định 9; câu hỏi 3): xem khi review, không chặn.
3. Bản build **không** có gói vẫn hiện *Ăn uống lành mạnh* thành Discoverer #15 (ios-dev Quyết định 2, đúng luật SK-030 "không giấu nội dung"). Chỉ cần biết khi chạy thử máy chưa build gói.
4. Các mục nội dung (nét hình vẽ, `[CẦN KIỂM]`, clip VI, bản đồ `explore_vietnam`, file hình cũ, ảnh "Storm clouds") ở [SK-063](SK-063-discoverer-pilot-generic-fixes.md), "Nghiệm thu PM"; Explorer #4 hết chặng riêng ở [SK-064](SK-064-journey-stages-even-split.md).
